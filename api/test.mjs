// Runs the Worker against an in-memory SQLite stand-in for D1: node api/test.mjs
import assert from 'node:assert/strict';
import { DatabaseSync } from 'node:sqlite';
import worker from './worker.js';

const sql = new DatabaseSync(':memory:');
const stmt = (q, args = []) => ({
  bind: (...a) => stmt(q, a),
  first: async col => { const r = sql.prepare(q).get(...args); return r ? (col ? r[col] : r) : null; },
  all: async () => ({ results: sql.prepare(q).all(...args) }),
  run: async () => sql.prepare(q).run(...args)
});
const DB = {
  exec: async q => sql.exec(q),
  prepare: q => stmt(q),
  batch: async list => {
    sql.exec('BEGIN');
    try { const out = []; for (const s of list) out.push(await s.all()); sql.exec('COMMIT'); return out; }
    catch (e) { sql.exec('ROLLBACK'); throw e; }
  }
};

const counts = async () => (await worker.fetch(new Request('https://api.test/counts'), { DB })).json();

const call = async (device, path, body) => {
  const res = await worker.fetch(new Request('https://api.test' + path, {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + device, Origin: 'capacitor://localhost' },
    body: JSON.stringify(body || {})
  }), { DB });
  assert.equal(res.headers.get('Access-Control-Allow-Origin'), 'capacitor://localhost');
  return { status: res.status, ...(await res.json()) };
};

const phone = crypto.randomUUID(), laptop = crypto.randomUUID();
let s = await call(phone, '/ops', { ops: [{ t: 'like', id: 'pen-cap', on: true }, { t: 'quiz', id: 'tittle', ok: true }, { t: 'like', id: 'DROP TABLE', on: true }] });
assert.deepEqual(s.liked, ['pen-cap']);
assert.deepEqual(s.quiz, { tittle: true });

await call(laptop, '/ops', { ops: [{ t: 'like', id: 'velcro', on: true }, { t: 'quiz', id: 'tittle', ok: false }, { t: 'seen', id: 'slinky' }] });

const { code } = await call(phone, '/pair');
assert.match(code, /^[A-Z2-9]{8}$/);
s = await call(laptop, '/join', { code: code.slice(0, 4) + '-' + code.slice(4).toLowerCase() });
assert.deepEqual(s.liked.sort(), ['pen-cap', 'velcro']);
assert.deepEqual(s.quiz, { tittle: true }, 'the code owner’s answer wins');
assert.deepEqual(s.seen, ['slinky'], 'read stories merge when linking');

assert.equal((await call(laptop, '/join', { code })).status, 404, 'codes work once');

await call(laptop, '/ops', { ops: [{ t: 'like', id: 'pen-cap', on: false }] });
assert.deepEqual((await call(phone, '/ops')).liked, ['velcro'], 'an unlike on one device reaches the other');

assert.equal((await call('short', '/ops')).status, 401);
assert.equal(sql.prepare('SELECT COUNT(*) n FROM likes').get().n, 1, 'the joining device’s old rows are gone');
await call(crypto.randomUUID(), '/ops', { ops: [{ t: 'like', id: 'velcro', on: true }, { t: 'like', id: 'velcro', on: true }] });
assert.deepEqual(await counts(), { velcro: 2 }, 'linked devices count once, repeats count once, unlikes come off');
const solo = crypto.randomUUID();
await call(solo, '/ops', { ops: [{ t: 'like', id: 'slinky', on: true }] });
assert.deepEqual(await call(solo, '/forget'), { status: 200, liked: [], quiz: {} });
assert.equal((await counts()).slinky, undefined, 'erasing the last device removes its likes');
await call(laptop, '/forget');
assert.deepEqual((await call(phone, '/ops')).liked, ['velcro'], 'erasing one linked device keeps the other’s data');
console.log('ok');
