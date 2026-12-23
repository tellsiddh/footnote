const ORIGINS = ['https://footnote.tellsiddh.com', 'capacitor://localhost', 'http://localhost:8000'];
const STORY = /^[a-z0-9-]{1,40}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
const ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const CODE_TTL = 10 * 60 * 1000;
const COUNTS_TTL = 60;
const SCHEMA = [
  'CREATE TABLE IF NOT EXISTS devices (token TEXT PRIMARY KEY, user TEXT NOT NULL)',
  'CREATE INDEX IF NOT EXISTS devices_user ON devices (user)',
  'CREATE TABLE IF NOT EXISTS likes (user TEXT NOT NULL, story TEXT NOT NULL, PRIMARY KEY (user, story))',
  'CREATE TABLE IF NOT EXISTS answers (user TEXT NOT NULL, story TEXT NOT NULL, ok INTEGER NOT NULL, PRIMARY KEY (user, story))',
  'CREATE TABLE IF NOT EXISTS seen (user TEXT NOT NULL, story TEXT NOT NULL, PRIMARY KEY (user, story))',
  'CREATE TABLE IF NOT EXISTS days (user TEXT NOT NULL, day TEXT NOT NULL, PRIMARY KEY (user, day))',
  'CREATE TABLE IF NOT EXISTS feedback (id INTEGER PRIMARY KEY, user TEXT NOT NULL, kind TEXT NOT NULL, story TEXT, text TEXT NOT NULL, at TEXT NOT NULL)',
  'CREATE INDEX IF NOT EXISTS feedback_user ON feedback (user, at)',
  'CREATE TABLE IF NOT EXISTS codes (code TEXT PRIMARY KEY, user TEXT NOT NULL, exp INTEGER NOT NULL)',
  'CREATE TABLE IF NOT EXISTS counts (story TEXT PRIMARY KEY, n INTEGER NOT NULL)',
  'CREATE TRIGGER IF NOT EXISTS likes_add AFTER INSERT ON likes BEGIN INSERT INTO counts (story, n) VALUES (NEW.story, 1) ON CONFLICT (story) DO UPDATE SET n = n + 1; END',
  'CREATE TRIGGER IF NOT EXISTS likes_del AFTER DELETE ON likes BEGIN UPDATE counts SET n = n - 1 WHERE story = OLD.story; END'
];

let ready;
const fail = (status, message) => Object.assign(new Error(message), { status });

async function hash(s) {
  const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join('');
}

async function state(db, user) {
  const [l, a, v, d] = await db.batch([
    db.prepare('SELECT story FROM likes WHERE user = ?').bind(user),
    db.prepare('SELECT story, ok FROM answers WHERE user = ?').bind(user),
    db.prepare('SELECT story FROM seen WHERE user = ?').bind(user),
    db.prepare('SELECT day FROM days WHERE user = ? ORDER BY day DESC LIMIT 400').bind(user)
  ]);
  return { liked: l.results.map(r => r.story), quiz: Object.fromEntries(a.results.map(r => [r.story, !!r.ok])), seen: v.results.map(r => r.story), days: d.results.map(r => r.day) };
}

async function counts(req, db) {
  const cache = globalThis.caches?.default, hit = await cache?.match(req.url);
  if (hit) return hit.json();
  const { results } = await db.prepare('SELECT story, n FROM counts WHERE n > 0').all();
  const out = Object.fromEntries(results.map(r => [r.story, r.n]));
  await cache?.put(req.url, Response.json(out, { headers: { 'Cache-Control': `public, max-age=${COUNTS_TTL}` } }));
  return out;
}

async function handle(req, db) {
  ready ??= db.batch(SCHEMA.map(q => db.prepare(q))).catch(e => { ready = null; throw e; });
  await ready;
  if (req.method === 'GET' && new URL(req.url).pathname === '/counts') return counts(req, db);
  if (req.method !== 'POST') throw fail(405, 'POST only');
  const token = (req.headers.get('Authorization') || '').replace(/^Bearer /, '');
  if (!/^[A-Za-z0-9-]{16,64}$/.test(token)) throw fail(401, 'Missing device id');

  const dev = await hash(token), body = await req.json().catch(() => ({}));
  const who = db.prepare('SELECT user FROM devices WHERE token = ?').bind(dev);
  let user = await who.first('user');
  if (!user) {
    await db.prepare('INSERT OR IGNORE INTO devices (token, user) VALUES (?, ?)').bind(dev, crypto.randomUUID()).run();
    user = await who.first('user');
  }

  switch (new URL(req.url).pathname) {
    case '/ops': {
      const ops = (Array.isArray(body.ops) ? body.ops : []).slice(0, 500).filter(o => STORY.test(o?.id));
      const stmts = ops.flatMap(o =>
        o.t === 'like' ? [o.on
          ? db.prepare('INSERT OR IGNORE INTO likes (user, story) VALUES (?, ?)').bind(user, o.id)
          : db.prepare('DELETE FROM likes WHERE user = ? AND story = ?').bind(user, o.id)]
        : o.t === 'quiz' ? [db.prepare('INSERT OR IGNORE INTO answers (user, story, ok) VALUES (?, ?, ?)').bind(user, o.id, o.ok ? 1 : 0)]
        : o.t === 'seen' ? [db.prepare('INSERT OR IGNORE INTO seen (user, story) VALUES (?, ?)').bind(user, o.id)]
        : o.t === 'day' && DAY.test(o.id) ? [db.prepare('INSERT OR IGNORE INTO days (user, day) VALUES (?, ?)').bind(user, o.id)]
        : []);
      if (stmts.length) await db.batch(stmts);
      return state(db, user);
    }
    case '/pair': {
      const now = Date.now(), code = Array.from(crypto.getRandomValues(new Uint8Array(8)), b => ABC[b & 31]).join('');
      await db.batch([
        db.prepare('DELETE FROM codes WHERE exp < ? OR user = ?').bind(now, user),
        db.prepare('INSERT INTO codes (code, user, exp) VALUES (?, ?, ?)').bind(code, user, now + CODE_TTL)
      ]);
      return { code, exp: now + CODE_TTL };
    }
    case '/join': {
      const code = String(body.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
      const to = await db.prepare('DELETE FROM codes WHERE code = ? AND exp > ? RETURNING user').bind(code, Date.now()).first('user');
      if (!to) throw fail(404, 'That code didn’t work. Codes last 10 minutes and work once.');
      if (to !== user) await db.batch([
        'INSERT OR IGNORE INTO likes (user, story) SELECT ?1, story FROM likes WHERE user = ?2',
        'INSERT OR IGNORE INTO answers (user, story, ok) SELECT ?1, story, ok FROM answers WHERE user = ?2',
        'INSERT OR IGNORE INTO seen (user, story) SELECT ?1, story FROM seen WHERE user = ?2',
        'INSERT OR IGNORE INTO days (user, day) SELECT ?1, day FROM days WHERE user = ?2',
        'UPDATE devices SET user = ?1 WHERE user = ?2',
        'DELETE FROM likes WHERE user = ?2',
        'DELETE FROM answers WHERE user = ?2',
        'DELETE FROM seen WHERE user = ?2',
        'DELETE FROM days WHERE user = ?2',
        'UPDATE feedback SET user = ?1 WHERE user = ?2',
        'DELETE FROM codes WHERE user = ?2'
      ].map(q => db.prepare(q).bind(to, user)));
      return state(db, to);
    }
    case '/feedback': {
      const text = String(body.text ?? '').trim();
      if (text.length < 3 || text.length > 1000) throw fail(400, 'Write between 3 and 1,000 characters.');
      const recent = await db.prepare("SELECT COUNT(*) n FROM feedback WHERE user = ? AND at > datetime('now', '-1 day')").bind(user).first('n');
      if (recent >= 20) throw fail(429, 'That’s a lot of notes for one day. Try again tomorrow.');
      await db.prepare("INSERT INTO feedback (user, kind, story, text, at) VALUES (?, ?, ?, ?, datetime('now'))")
        .bind(user, body.kind === 'feedback' ? 'feedback' : 'idea', STORY.test(body.story ?? '') ? body.story : null, text).run();
      return { ok: true };
    }
    case '/forget': {
      await db.batch([
        db.prepare('DELETE FROM devices WHERE token = ?').bind(dev),
        ...['likes', 'answers', 'seen', 'days', 'feedback', 'codes'].map(t =>
          db.prepare(`DELETE FROM ${t} WHERE user = ?1 AND NOT EXISTS (SELECT 1 FROM devices WHERE user = ?1)`).bind(user))
      ]);
      return { liked: [], quiz: {} };
    }
  }
  throw fail(404, 'Not found');
}

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin');
    const headers = ORIGINS.includes(origin) ? {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'GET, POST',
      'Access-Control-Max-Age': '86400',
      Vary: 'Origin'
    } : { Vary: 'Origin' };
    if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    try {
      const cached = req.method === 'GET' ? { 'Cache-Control': `public, max-age=${COUNTS_TTL}` } : {};
      return Response.json(await handle(req, env.DB), { headers: { ...headers, ...cached } });
    } catch (e) {
      if (!e.status) console.error(e);
      return Response.json({ error: e.status ? e.message : 'Something went wrong' }, { status: e.status || 500, headers });
    }
  }
};
