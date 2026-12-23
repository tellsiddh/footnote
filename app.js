{
const S = window.STORIES, A = window.ART, F = window.FIGS;
const $ = id => document.getElementById(id);
const app = $('app'), feed = $('feed'), pop = $('pop'), bar = $('bar'), toast = $('toast');
const root = document.documentElement, themeBtn = $('theme');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const I = {
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.6-4.6-9.4-9.4C1.2 7.4 3.6 4 7.1 4c2 0 3.4 1 4.9 2.9C13.5 5 14.9 4 16.9 4c3.5 0 5.9 3.4 4.5 7.1-1.8 4.8-9.4 9.4-9.4 9.4z"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
  flame: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.5 2.5c.6 3.4 5.5 5.6 5.5 11a6 6 0 0 1-12 0c0-2.6 1.4-4.6 2.8-5.8.1 1.8.9 3 2.1 3.4-.4-3.6-.1-6.2 1.6-8.6z"/></svg>',
  mark: '<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="16" fill="#ffd1dc"/><circle cx="32" cy="17" r="8" fill="#ff5a3c" stroke="#1d1b18" stroke-width="3"/><rect x="25" y="29" width="14" height="25" rx="7" fill="#fff" stroke="#1d1b18" stroke-width="3"/></svg>'
};
const page = document.body.dataset.story, forced = document.body.dataset.view;
const url = id => `s/${id}/`;
const day = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const native = !!window.Capacitor?.isNativePlatform?.();
const bundled = new Set(S.map(s => s.id));
const fresh = d => {
  if (!Array.isArray(d?.stories) || !d.stories.length || !d.stories.every(s => s?.id && Array.isArray(s.body) && d.art?.[s.id]?.svg)) return false;
  S.splice(0, S.length, ...d.stories);
  Object.assign(A, d.art);
  Object.assign(F, d.figs);
  figStyles();
  return true;
};
if (native) fresh(load('stories', null));
const go = id => {
  const s = S.find(x => x.id === id);
  if (native && !bundled.has(id)) openSheet(story(s, true));
  else location.href = url(id);
};
const abs = id => new URL(url(id), native ? 'https://footnote.tellsiddh.com/' : document.baseURI).href;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const standalone = native || matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const ios = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
let cur = -1, lastRound, installer;
let cat = (() => { try { return sessionStorage.getItem('cat') || 'All'; } catch { return 'All'; } })();
const liked = new Set(load('liked', []));
const quiz = load('quiz', {});
const seen = new Set(load('seen', []));
const read = id => seen.has(id) || id in quiz || liked.has(id);
const days = new Set(load('days', []));
const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const run = () => { let n = 0; const from = days.has(ago(0)) ? 0 : 1; while (days.has(ago(from + n))) n++; return n; };
let replay = false, ended = false;

function score() {
  const v = Object.values(quiz), el = $('score');
  el.hidden = !v.length;
  el.innerHTML = `<b>${v.filter(Boolean).length}</b>/${v.length} right`;
}

/* ---------- sync ---------- */
const API = 'https://footnote-api.tellsiddh.com';
const device = (async () => {
  if (native) try { return (await window.Capacitor.nativePromise('Keychain', 'deviceId', {})).id; } catch {}
  let id = load('device', null);
  if (!id) save('device', id = crypto.randomUUID());
  return id;
})();
let outbox = load('outbox', null) ?? [
  ...[...liked].map(id => ({ t: 'like', id, on: true })),
  ...Object.entries(quiz).map(([id, ok]) => ({ t: 'quiz', id, ok })),
  ...[...seen].map(id => ({ t: 'seen', id }))
];
let syncing = Promise.resolve();
let likes = {};
const fmt = n => !n ? '' : n < 1000 ? n : n < 1e6 ? +(n / 1e3).toFixed(n < 1e4 ? 1 : 0) + 'k' : +(n / 1e6).toFixed(1) + 'm';
const label = id => likes[id] ? `Like (${likes[id]} likes)` : 'Like';
function tally() {
  document.querySelectorAll('.like[data-id]').forEach(b => { b.querySelector('.n').textContent = fmt(likes[b.dataset.id]); b.setAttribute('aria-label', label(b.dataset.id)); });
}
async function counts() {
  try { likes = await (await fetch(API + '/counts')).json(); tally(); } catch {}
}

async function api(path, body = {}) {
  const r = await fetch(API + path, { method: 'POST', headers: { Authorization: 'Bearer ' + await device, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json();
  if (!r.ok) throw Object.assign(new Error(j.error), { status: r.status });
  return j;
}

function apply(s) {
  liked.clear(); s.liked.forEach(id => liked.add(id)); save('liked', s.liked);
  for (const k in quiz) delete quiz[k];
  Object.assign(quiz, s.quiz); save('quiz', quiz);
  if (s.seen) { seen.clear(); s.seen.forEach(id => seen.add(id)); save('seen', s.seen); }
  if (s.days) { days.clear(); s.days.forEach(d => days.add(d)); save('days', s.days); streak(); }
  document.querySelectorAll('.like[data-id]').forEach(b => b.setAttribute('aria-pressed', liked.has(b.dataset.id)));
  marks();
  score();
}

function streak() {
  const n = run(), el = $('streak'), done = days.has(ago(0));
  el.hidden = !n;
  el.classList.toggle('cold', !done);
  el.innerHTML = `${I.flame}<b>${n}</b>`;
  el.title = `${n}-day reading streak` + (done ? '' : '. Read a story today to keep it going.');
}

function today() {
  const d = ago(0);
  if (days.has(d)) return;
  days.add(d); save('days', [...days]);
  sync({ t: 'day', id: d });
  const n = run(), el = $('streak');
  streak();
  el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
  say(n === 1 ? 'Day one. Read one tomorrow to start a streak.' : `${n} days in a row. Your streak is safe for today.`, 2600);
  if ([3, 7, 14, 30, 50, 100, 365].includes(n)) { const r = el.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2); navigator.vibrate?.([12, 60, 12]); }
}

function view(id) {
  if (id) today();
  if (!id || seen.has(id)) return;
  seen.add(id); save('seen', [...seen]);
  sync({ t: 'seen', id });
  marks();
}

function marks() {
  document.querySelectorAll('.card[data-id]').forEach(c => c.classList.toggle('read', read(c.dataset.id)));
  if ($('grid')) filter();
}

function sync(op) {
  if (op) { outbox = outbox.filter(o => o.t !== op.t || o.id !== op.id); outbox.push(op); }
  save('outbox', outbox);
  return syncing = syncing.then(async () => {
    const sent = outbox.slice();
    try {
      const s = await api('/ops', { ops: sent });
      outbox = outbox.filter(o => !sent.includes(o)); save('outbox', outbox);
      if (!outbox.length) apply(s);
    } catch {}
  });
}

function syncSheet() {
  openSheet(`<h2 id="sheet-t">Sync your likes</h2>
    <p class="sub">Likes and quiz answers live on this device. To bring them to your other phone or computer, show a code here and type it in there.</p>
    <div class="pair"><button class="btn" type="button" id="pair-get">Show a code</button><p class="code" id="pair-code" hidden></p></div>
    <form class="pair" id="pair-join"><label for="pair-in">Got a code from your other device?</label>
      <div class="row"><input id="pair-in" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" maxlength="9" placeholder="ABCD-2345"><button class="btn ghost" type="submit">Link</button></div></form>
    <p class="fine"><button type="button" id="erase">Erase my data</button> · <a href="privacy/">Privacy</a></p>`);
}

async function pairGet(b) {
  b.disabled = true;
  try {
    await sync();
    const { code } = await api('/pair'), out = $('pair-code');
    out.innerHTML = `<b>${code.slice(0, 4)}-${code.slice(4)}</b><span>Type this on your other device. It works once, for 10 minutes.</span>`;
    out.hidden = false; b.remove();
  } catch { say('Couldn’t reach Footnote. Check your connection.', 2600); b.disabled = false; }
}

async function erase(b) {
  if (!confirm('Erase your likes and quiz answers from this device and from Footnote’s server? Devices you linked keep theirs.')) return;
  b.disabled = true;
  try {
    await syncing;
    outbox = []; save('outbox', outbox);
    apply(await api('/forget'));
    closeSheet(); counts(); say('Erased.');
  } catch { say('Couldn’t reach Footnote. Check your connection.', 2600); b.disabled = false; }
}

const hints = { idea: 'Why do pencils have erasers on top?', feedback: 'What should we fix, add or change?' };
function suggestSheet(id) {
  const s = S.find(x => x.id === id), kind = s ? 'feedback' : 'idea';
  openSheet(`<h2 id="sheet-t">Tell us something</h2>
    <p class="sub">Wondered about an everyday thing, or spotted something we got wrong? It goes straight to the person who writes Footnote.</p>
    <form class="suggest" id="suggest" data-story="${s ? s.id : ''}">
      <div class="kinds" role="radiogroup" aria-label="What is it?">${['idea', 'feedback'].map(k => `<label><input type="radio" name="kind" value="${k}"${k === kind ? ' checked' : ''}><span>${k === 'idea' ? 'Story idea' : 'Feedback'}</span></label>`).join('')}</div>
      <textarea id="sg-text" name="text" rows="5" maxlength="1000" placeholder="${hints[kind]}" aria-label="Your note"></textarea>
      <p class="fine">${s ? `About “${s.title}”. ` : ''}Leave out names and contact details: we don’t know who you are, and we can’t reply.</p>
      <button class="btn" type="submit">Send</button>
    </form>`);
  $('sg-text').focus({ preventScroll: true });
}

async function suggest(f) {
  const b = f.querySelector('[type=submit]'), text = $('sg-text').value.trim();
  if (text.length < 3) return $('sg-text').focus();
  b.disabled = true;
  try {
    await api('/feedback', { kind: f.kind.value, text, story: f.dataset.story || undefined });
    closeSheet(); say('Thanks. It’s in the inbox.', 2400);
    const r = b.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top);
  } catch (e) { say(e.status === 400 || e.status === 429 ? e.message : 'Couldn’t send. Check your connection and try again.', 3000); b.disabled = false; }
}

async function pairJoin(f) {
  const b = f.querySelector('button'), code = $('pair-in').value.trim();
  if (!code) return $('pair-in').focus();
  b.disabled = true;
  try {
    await sync();
    apply(await api('/join', { code }));
    closeSheet(); say('Linked. Your likes and answers are in sync.', 2600);
  } catch (e) { say(e.status === 404 ? e.message : 'Couldn’t reach Footnote. Check your connection.', 3000); b.disabled = false; }
}

/* ---------- feed ---------- */
const rail = s => `<div class="rail">
  <button class="like" type="button" data-id="${s.id}" aria-pressed="${liked.has(s.id)}" aria-label="${label(s.id)}">${I.heart}<span class="n" aria-hidden="true">${fmt(likes[s.id])}</span></button>
  <button class="share" type="button" data-id="${s.id}" aria-label="Share">${I.share}</button></div>`;

const verdict = s => s.id in quiz ? (quiz[s.id] ? 'You got this one right.' : 'This one caught you out.') : '';

const kinds = {
  hook: s => `<div class="sl hook${s.id in quiz ? ' done' : ''}" style="--tile:${A[s.id].tile}">
    <span class="pill">${s.cat}</span>
    <button class="art" type="button" aria-label="${A[s.id].hint}">${A[s.id].svg}</button>
    <div class="ask">
      <h2>${s.q}</h2>
      <div class="opts" role="group" aria-label="Pick an answer">${shuffle([s.a, ...s.w]).map(o => `<button class="opt" type="button" data-ok="${o === s.a}">${o}</button>`).join('')}</div>
      <button class="skip" type="button">Show me the answer</button>
    </div>
    <div class="reveal">
      <p class="verdict">${verdict(s)}</p>
      <h2>${s.title}</h2><p class="hdek">${s.dek}</p>
      <button class="btn read" type="button" data-id="${s.id}">Read the story · ${s.min} min</button>
    </div>${rail(s)}</div>`,
  install: () => `<div class="sl get">
    <div class="icon">${I.mark}</div>
    <p class="big">Put Footnote on your home screen.</p>
    <p class="sub">Full screen, works offline, one tap away.</p>
    <p class="how ios-only">In Safari, tap <b>Share</b> ${I.share} then <b>Add to Home Screen</b>.</p>
    <div class="row"><button class="btn add" type="button">Install</button><button class="skip nope" type="button">Not now</button></div></div>`,
  loop: () => `<div class="sl loop"><p class="big">That’s every footnote so far.</p><p class="sub">Going round again, shuffled.</p></div>`,
  done: () => `<div class="sl get"><p class="big">You’re all caught up.</p><p class="sub">That’s every footnote you haven’t read. New ones show up here first, so come back tomorrow to keep your streak going.</p>
    <div class="row"><a class="btn" href="browse/">See what you’ve read</a><button class="btn ghost again" type="button">Go round again</button></div>
    <button class="skip suggest-open" type="button">Wondering about something? Suggest a story</button></div>`
};
const slide = (k, s) => `<section class="slide k-${k}" ${s ? `data-id="${s.id}"` : ''}>${kinds[k](s)}</section>`;

function round() {
  const pool = replay ? S : S.filter(s => !read(s.id));
  if (!pool.length) { ended = true; return slide('done'); }
  const a = shuffle(pool);
  if (a[0] === lastRound && a.length > 1) a.push(a.shift());
  const first = !lastRound;
  lastRound = a.at(-1);
  const out = a.map(s => slide('hook', s));
  if (first && !standalone && !load('noinstall', false)) out.splice(Math.min(4, out.length), 0, slide('install'));
  if (!replay) ended = true;
  return out.join('') + slide(replay ? 'loop' : 'done');
}

const watch = new IntersectionObserver(es => es.forEach(e => {
  const art = e.target.querySelector('.art');
  e.target.classList.toggle('on', e.isIntersecting);
  if (e.isIntersecting) {
    if (art && !still) art.t = setTimeout(() => art.classList.add('play'), 400);
    const all = feed.querySelectorAll('.slide');
    if ([...all].indexOf(e.target) >= all.length - 4) grow();
  } else if (art) { clearTimeout(art.t); art.classList.remove('play'); }
}), { root: feed, threshold: .6 });

function grow() {
  if (ended) return;
  feed.insertAdjacentHTML('beforeend', round());
  feed.querySelectorAll('.slide:not([data-w])').forEach(s => { s.dataset.w = 1; watch.observe(s); });
}

function startFeed() {
  feed.innerHTML = '<p class="hintup" id="hintup">Swipe up</p><p class="keys"><kbd>↑</kbd> <kbd>↓</kbd> scroll<br><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> answer · <kbd>L</kbd> like</p>';
  grow();
  feed.addEventListener('scroll', () => $('hintup')?.remove(), { once: true, passive: true });
}

function answer(b) {
  const sl = b.closest('.sl'), id = sl.closest('.slide').dataset.id, s = S.find(x => x.id === id);
  if (sl.classList.contains('done') || sl.classList.contains('picked')) return;
  const skip = b.classList.contains('skip'), ok = b.dataset.ok === 'true';
  sl.classList.add('picked');
  view(id);
  sl.querySelectorAll('.opt').forEach(o => { o.disabled = true; if (o.dataset.ok === 'true') o.classList.add('right'); });
  if (!skip) {
    quiz[id] = ok; save('quiz', quiz); score(); sync({ t: 'quiz', id, ok });
    if (!ok) b.classList.add('wrong');
    if (ok) { const r = b.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2); navigator.vibrate?.(15); }
  }
  sl.querySelector('.verdict').textContent = skip ? '' : ok ? 'Right!' : `Not quite. It was: ${s.a}.`;
  setTimeout(() => sl.classList.add('done'), still || skip ? 0 : 900);
}

function confetti(x, y) {
  if (still) return;
  const c = ['#ff5a3c', '#ffd36b', '#5b7fd6', '#8cc56a', '#ff9ac1'];
  for (let i = 0; i < 18; i++) {
    const d = document.createElement('i'), a = Math.random() * Math.PI * 2, r = 60 + Math.random() * 90;
    d.className = 'bit';
    d.style.cssText = `left:${x}px;top:${y}px;background:${c[i % c.length]};--dx:${Math.cos(a) * r}px;--dy:${Math.sin(a) * r - 40}px;--r:${Math.random() * 540}deg`;
    document.body.append(d);
    setTimeout(() => d.remove(), 900);
  }
}

function like(id, on) {
  const was = liked.has(id);
  on ??= !was;
  on ? liked.add(id) : liked.delete(id);
  if (on !== was) { likes[id] = Math.max(0, (likes[id] || 0) + (on ? 1 : -1)); tally(); }
  save('liked', [...liked]);
  sync({ t: 'like', id, on });
  document.querySelectorAll(`.like[data-id="${id}"]`).forEach(b => b.setAttribute('aria-pressed', on));
  if (on) navigator.vibrate?.(12);
}

function burst(x, y) {
  const b = document.createElement('div');
  b.className = 'burst';
  b.innerHTML = I.heart;
  b.style.left = x + 'px'; b.style.top = y + 'px';
  document.body.append(b);
  setTimeout(() => b.remove(), 800);
}

function say(t, ms = 1800) {
  toast.textContent = t; toast.hidden = false;
  clearTimeout(say.t); say.t = setTimeout(() => toast.hidden = true, ms);
}

async function share(id) {
  const s = S.find(x => x.id === id), link = abs(id);
  try {
    if (navigator.share) return await navigator.share({ title: s.title, text: s.dek, url: link });
    await navigator.clipboard.writeText(link);
    say('Link copied');
  } catch (e) { if (e.name !== 'AbortError') say('Couldn’t share. Copy the address bar instead.'); }
}

let tap = { t: 0 };
feed.addEventListener('pointerup', e => {
  if (e.target.closest('.rail,a,button')) return;
  const now = Date.now(), s = e.target.closest('.slide[data-id]');
  if (s && now - tap.t < 320 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 40) {
    like(s.dataset.id, true); burst(e.clientX, e.clientY); tap.t = 0;
  } else tap = { t: now, x: e.clientX, y: e.clientY };
});
feed.addEventListener('click', e => {
  const t = e.target;
  const art = t.closest('.art'), opt = t.closest('.opt, .hook .skip'), rd = t.closest('.read');
  if (art) art.classList.toggle('play');
  if (opt) answer(opt);
  if (rd) { view(rd.dataset.id); openSheet(story(S.find(x => x.id === rd.dataset.id), true), rd.closest('.slide')); }
  if (t.closest('.again')) { replay = true; ended = false; const d = t.closest('.slide'); grow(); d.nextElementSibling?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); }
  if (t.closest('.like')) like(t.closest('.like').dataset.id);
  if (t.closest('.share')) share(t.closest('.share').dataset.id);
  if (t.closest('.add')) install();
  if (t.closest('.nope')) { save('noinstall', true); const s = t.closest('.slide'); s.nextElementSibling?.scrollIntoView({ behavior: still ? 'auto' : 'smooth' }); setTimeout(() => s.remove(), 600); }
});

/* ---------- install ---------- */
addEventListener('beforeinstallprompt', e => { e.preventDefault(); if (standalone) return; installer = e; document.body.classList.add('can-install'); });
addEventListener('appinstalled', () => { installer = null; document.body.classList.remove('can-install'); say('Installed. Footnote is on your home screen.', 2600); });
if (ios && !standalone) document.body.classList.add('ios');
async function install() {
  if (installer) { installer.prompt(); await installer.userChoice; installer = null; document.body.classList.remove('can-install'); return; }
  openSheet(`<h2 id="sheet-t">Add Footnote to your home screen</h2>
    <ol class="steps"><li>Open this page in <b>Safari</b>.</li><li>Tap <b>Share</b> ${I.share} in the toolbar.</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li></ol>
    <p class="sub">It opens full screen, like an app, and the stories you’ve read work offline.</p>`);
}

/* ---------- reading sheet ---------- */
const sheet = $('sheet'), scrim = $('scrim');
let from;
function openSheet(html, slideEl) {
  from = slideEl;
  sheet.innerHTML = `<div class="grab" aria-hidden="true"></div><button class="x" type="button" id="sheet-x" aria-label="Close">×</button>${html}`;
  sheet.hidden = scrim.hidden = false;
  sheet.scrollTop = 0;
  requestAnimationFrame(() => document.body.classList.add('reading'));
  $('sheet-x').focus({ preventScroll: true });
  figs(sheet);
}
function closeSheet() {
  if (sheet.hidden) return;
  if ($('pair-code')) sync();
  close();
  document.body.classList.remove('reading');
  sheet.style.transform = '';
  setTimeout(() => { sheet.hidden = scrim.hidden = true; }, still ? 0 : 280);
  from?.querySelector('.read')?.focus({ preventScroll: true });
}
sheet.addEventListener('click', e => {
  const fn = e.target.closest('.fn');
  if (fn) { e.stopPropagation(); fn.getAttribute('aria-expanded') === 'true' ? close() : open(fn); }
  if (e.target.closest('#sheet-x')) closeSheet();
  if (e.target.closest('#pair-get')) pairGet(e.target.closest('#pair-get'));
  if (e.target.closest('#erase')) erase(e.target.closest('#erase'));
  const kind = e.target.closest('.kinds input');
  if (kind) $('sg-text').placeholder = hints[kind.value];
  if (e.target.closest('#sheet-next')) { closeSheet(); const n = from?.nextElementSibling; if (n) feed.scrollTo({ top: n.offsetTop, behavior: still ? 'auto' : 'smooth' }); }
});
sheet.addEventListener('submit', e => { e.preventDefault(); e.target.id === 'suggest' ? suggest(e.target) : pairJoin(e.target); });
document.addEventListener('click', e => { const b = e.target.closest('.suggest-open'); if (b) suggestSheet(b.dataset.id); });
sheet.addEventListener('scroll', close, { passive: true });
scrim.addEventListener('click', closeSheet);
let drag;
sheet.addEventListener('pointerdown', e => { if (sheet.scrollTop <= 0 && e.pointerType !== 'mouse') drag = { y: e.clientY, dy: 0 }; });
sheet.addEventListener('pointermove', e => {
  if (!drag) return;
  drag.dy = Math.max(0, e.clientY - drag.y);
  if (sheet.scrollTop <= 0) sheet.style.transform = `translateY(${drag.dy}px)`;
});
addEventListener('pointerup', () => { if (!drag) return; drag.dy > 90 ? closeSheet() : sheet.style.transform = ''; drag = null; });

/* ---------- browse + story ---------- */
const card = s => `<a class="card${read(s.id) ? ' read' : ''}" href="${url(s.id)}" data-id="${s.id}" data-cat="${s.cat}">
  <div class="tile" style="--tile:${A[s.id].tile}">${A[s.id].svg}</div>
  <span class="tag">${s.cat} · ${s.min} min</span>
  <h3>${s.title}</h3><p>${s.dek}</p></a>`;

function browse() {
  const cats = ['All', ...new Set(S.map(s => s.cat)), 'Read'];
  app.innerHTML = `
  <section class="hero">
    <h1>Every <span class="squig">little<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12q12-10 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0"/></svg></span> thing has a footnote.</h1>
    <p>Short, true stories behind the details you pass every day. Poke the pictures, they move.</p>
    <div class="row">
      <button class="btn" id="shuffle" type="button">Surprise me
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4"/></svg></button>
      <button class="btn ghost add install-only" type="button">Install the app</button>
    </div>
  </section>
  <div class="chips" role="group" aria-label="Filter by topic">${cats.map(c => `<button type="button" aria-pressed="${c === cat}">${c}</button>`).join('')}</div>
  <div class="grid" id="grid">${S.map(card).join('')}</div>`;
  filter();
}

function filter() {
  if (cat !== 'Read' && !S.some(s => s.cat === cat)) cat = 'All';
  app.querySelectorAll('#grid .card').forEach(c => c.hidden = cat === 'Read' ? !c.classList.contains('read') : cat !== 'All' && c.dataset.cat !== cat);
  const g = $('grid'), none = cat === 'Read' && !g.querySelector('.card.read');
  g.dataset.empty = none ? 'Nothing read yet. Answer a quiz or open a story and it shows up here.' : '';
  app.querySelectorAll('.chips button').forEach(b => b.setAttribute('aria-pressed', b.textContent === cat));
  try { sessionStorage.setItem('cat', cat); } catch {}
}

function figStyles() {
  let el = $('figcss');
  if (!el) { el = document.createElement('style'); el.id = 'figcss'; document.head.append(el); }
  el.textContent = Object.values(F).map(f => f.css || '').join('\n');
}
const figure = (s, name) => {
  const f = F[name];
  if (!f) return '';
  return `<figure class="fig f-${name}" data-step="0" style="--tile:${A[s.id].tile}">
    <button class="fig-art" type="button" aria-label="Show the next step">${f.svg}<span class="fig-tap" aria-hidden="true">Tap ›</span></button>
    <figcaption aria-live="polite"><span class="fig-n">1/${f.steps.length}</span> <span class="fig-cap">${f.steps[0]}</span></figcaption></figure>`;
};
function step(fig, to) {
  const f = F[[...fig.classList].find(c => c.startsWith('f-')).slice(2)], n = f.steps.length;
  const i = to ?? (+fig.dataset.step + 1) % n;
  fig.dataset.step = i;
  fig.querySelector('.fig-n').textContent = `${i + 1}/${n}`;
  fig.querySelector('.fig-cap').textContent = f.steps[i];
}
const figWatch = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  figWatch.unobserve(e.target);
  if (!still && e.target.dataset.step === '0') setTimeout(() => e.target.dataset.step === '0' && !e.target.dataset.tapped && step(e.target, 1), 700);
}), { threshold: .7 });
const figs = el => el.querySelectorAll('.fig').forEach(f => figWatch.observe(f));
document.addEventListener('click', e => {
  const b = e.target.closest('.fig-art');
  if (!b) return;
  const fig = b.closest('.fig');
  fig.dataset.tapped = 1;
  step(fig);
});

const prose = s => s.body.map(p => typeof p !== 'string' ? figure(s, p.fig) : `<p>${p.replace(/\{(\d+)\}/g, (_, n) =>
  `<button class="fn" type="button" data-id="${s.id}" data-n="${n}" aria-label="Note ${n}" aria-expanded="false">${n}</button>`)}</p>`).join('');
const notes = s => `<section class="notes">
  <h2>Notes</h2><ol>${s.notes.map(t => `<li>${t}</li>`).join('')}</ol>
  <h2>Sources</h2><ul>${s.src.map(x => `<li><a href="${x.u}" target="_blank" rel="noopener">${x.t}</a></li>`).join('')}</ul></section>`;

function story(s, inSheet) {
  if (inSheet) return `<p class="meta">${s.cat} · ${s.min} min read · <time datetime="${s.date}">${day(s.date)}</time></p>
    <h2 id="sheet-t">${s.title}</h2><p class="dek">${s.dek}</p>
    <div class="text">${prose(s)}</div>${notes(s)}
    <div class="sheet-end"><button class="btn" type="button" id="sheet-next">Next story ↓</button>${native && !bundled.has(s.id) ? '' : `<a class="back" href="${url(s.id)}">Open as a page</a>`}</div>
    <p class="fine"><button class="suggest-open" type="button" data-id="${s.id}">Spotted a mistake? Have an idea?</button></p>`;
  const i = S.indexOf(s), a = A[s.id];
  const order = [...S.slice(i + 1), ...S.slice(0, i)];
  const next = [...order.filter(x => !read(x.id)), ...order.filter(x => read(x.id))].slice(0, 2);
  app.innerHTML = `<article class="story">
    <a class="back" id="back" href="browse/">← All stories</a>
    <button class="stage tile" type="button" style="--tile:${a.tile}" aria-label="${a.hint}" aria-pressed="false">${a.svg}<span class="say">${a.hint}</span></button>
    <h1>${s.title}</h1>
    <p class="dek">${s.dek}</p>
    <p class="meta">${s.cat} · ${s.min} min read · <time datetime="${s.date}">${day(s.date)}</time></p>
    <div class="text">${prose(s)}</div>
    ${notes(s)}
    <div class="tip"><button class="btn ghost share" type="button" data-id="${s.id}">Share this story</button><button class="btn ghost suggest-open" type="button" data-id="${s.id}">Spotted a mistake? Have an idea?</button></div>
  </article>
  <section class="more"><h2>Up next</h2><div class="grid">${next.map(card).join('')}</div></section>`;
  figs(app);
}

function close() {
  pop.hidden = true;
  document.querySelectorAll('.fn[aria-expanded=true]').forEach(b => b.setAttribute('aria-expanded', false));
}

function open(b) {
  close();
  pop.textContent = S.find(s => s.id === b.dataset.id).notes[b.dataset.n - 1];
  pop.hidden = false;
  b.setAttribute('aria-expanded', true);
  const r = b.getBoundingClientRect(), w = pop.offsetWidth;
  pop.style.left = Math.max(16, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 16)) + scrollX + 'px';
  pop.style.top = r.bottom + scrollY + 10 + 'px';
}

/* ---------- routing ---------- */
const wide = matchMedia('(min-width: 900px)');

function route() {
  close(); closeSheet();
  cur = S.findIndex(s => s.id === page);
  const v = page ? 'story' : forced || (wide.matches ? 'browse' : 'feed');
  document.body.classList.toggle('feeding', v === 'feed');
  feed.hidden = v !== 'feed';
  document.querySelectorAll('.top nav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.r === v));
  if (v === 'feed') { app.innerHTML = ''; if (!feed.firstChild) startFeed(); }
  else if (v === 'story') { view(page); story(S[cur]); }
  else if (v === 'browse') browse();
  progress();
}
if (!page && !forced) wide.addEventListener('change', route);

function progress() {
  const h = root.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${cur >= 0 && h > 0 ? scrollY / h : 0})`;
}

function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.setAttribute('aria-pressed', t === 'dark');
  document.querySelector('meta[name=theme-color]')?.setAttribute('content', t === 'dark' ? '#17161b' : '#fbf8f3');
  try { localStorage.setItem('theme', t); } catch {}
}

app.addEventListener('click', e => {
  const t = e.target, fn = t.closest('.fn'), stage = t.closest('.stage'), chip = t.closest('.chips button');
  if (fn) { e.stopPropagation(); fn.getAttribute('aria-expanded') === 'true' ? close() : open(fn); }
  if (stage) { const on = stage.classList.toggle('play'); stage.setAttribute('aria-pressed', on); }
  if (chip) { cat = chip.textContent; filter(); }
  if (t.closest('#shuffle')) go(S[Math.random() * S.length | 0].id);
  const c = t.closest('a.card');
  if (c && native && !bundled.has(c.dataset.id)) { e.preventDefault(); go(c.dataset.id); }
  if (t.closest('.add')) install();
  if (t.closest('.share')) share(t.closest('.share').dataset.id);
  if (t.closest('#back') && document.referrer.startsWith(location.origin) && history.length > 1) { e.preventDefault(); history.back(); }
});
document.addEventListener('click', e => { if (!pop.contains(e.target)) close(); });
$('sync').addEventListener('click', syncSheet);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { sync(); counts(); streak(); } });
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
addEventListener('resize', close);
addEventListener('scroll', progress, { passive: true });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { close(); closeSheet(); }
  if (!sheet.hidden) return;
  if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if (!feed.hidden) {
    const d = { ArrowDown: 1, j: 1, PageDown: 1, ' ': 1, ArrowUp: -1, k: -1, PageUp: -1 }[e.key];
    if (d) { e.preventDefault(); feed.scrollBy({ top: d * feed.clientHeight, behavior: still ? 'auto' : 'smooth' }); return; }
    const on = feed.querySelector('.slide.on');
    if (e.key === 'l' && on?.dataset.id) like(on.dataset.id);
    if (/^[123]$/.test(e.key)) { const o = on?.querySelectorAll('.opt')[e.key - 1]; if (o) answer(o); }
    return;
  }
  if (cur < 0) return;
  const t = S[cur + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : NaN)];
  if (t) go(t.id);
});
setTheme(root.dataset.theme);
figStyles();
streak();
score();
route();
sync();
counts();
if (native) fetch('https://footnote.tellsiddh.com/stories.json', { cache: 'no-cache' })
  .then(r => r.json()).then(d => { if (fresh(d)) { save('stories', d); if ($('grid')) browse(); } }).catch(() => {});
if (!native && 'serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('sw.js');
}
