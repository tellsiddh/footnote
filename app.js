{
const S = window.STORIES, A = window.ART;
const $ = id => document.getElementById(id);
const app = $('app'), feed = $('feed'), pop = $('pop'), bar = $('bar'), toast = $('toast'), seenEl = $('seen');
const root = document.documentElement, themeBtn = $('theme');
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const I = {
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.6-4.6-9.4-9.4C1.2 7.4 3.6 4 7.1 4c2 0 3.4 1 4.9 2.9C13.5 5 14.9 4 16.9 4c3.5 0 5.9 3.4 4.5 7.1-1.8 4.8-9.4 9.4-9.4 9.4z"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>'
};
let cur = -1, cat = 'All', prev = '', lastRound;
const liked = new Set(load('liked', []));
let seen = load('seen', 0);
seenEl.textContent = seen;

/* ---------- feed ---------- */
const rail = s => `<div class="rail">
  <button class="like" type="button" data-id="${s.id}" aria-pressed="${liked.has(s.id)}" aria-label="Like">${I.heart}</button>
  <button class="share" type="button" data-id="${s.id}" aria-label="Share">${I.share}</button></div>`;

const kinds = {
  hook: s => `<div class="sl hook" style="--tile:${A[s.id].tile}">
    <span class="pill">${s.cat}</span>
    <button class="art" type="button" aria-label="${A[s.id].hint}">${A[s.id].svg}</button>
    <h2>${s.title}</h2><p class="hdek">${s.dek}</p>
    <button class="btn read" type="button" data-id="${s.id}">Read the story · ${s.min} min</button>${rail(s)}</div>`,
  loop: () => `<div class="sl loop"><p class="big">That’s every footnote so far.</p><p class="sub">Going round again, shuffled. New stories show up here first.</p></div>`
};
const slide = (k, s) => `<section class="slide" ${s ? `data-id="${s.id}"` : ''}>${kinds[k](s)}</section>`;

function round() {
  const a = [...S];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; }
  if (a[0] === lastRound) a.push(a.shift());
  lastRound = a.at(-1);
  return a.map(s => slide('hook', s)).join('') + slide('loop');
}

const watch = new IntersectionObserver(es => es.forEach(e => {
  const art = e.target.querySelector('.art');
  e.target.classList.toggle('on', e.isIntersecting);
  if (e.isIntersecting) {
    if (!e.target.dataset.seen) { e.target.dataset.seen = 1; seenEl.textContent = ++seen; save('seen', seen); }
    if (art && !still) art.t = setTimeout(() => art.classList.add('play'), 400);
    const all = feed.querySelectorAll('.slide');
    if (e.target === all[all.length - 4]) grow();
  } else if (art) { clearTimeout(art.t); art.classList.remove('play'); }
}), { root: feed, threshold: .6 });

function grow() {
  feed.insertAdjacentHTML('beforeend', round());
  feed.querySelectorAll('.slide:not([data-w])').forEach(s => { s.dataset.w = 1; watch.observe(s); });
}

function startFeed() {
  feed.innerHTML = '<p class="hintup" id="hintup">Swipe up</p><p class="keys"><kbd>↑</kbd> <kbd>↓</kbd> scroll<br><kbd>L</kbd> like · double-click to like</p>';
  grow();
  feed.addEventListener('scroll', () => $('hintup')?.remove(), { once: true, passive: true });
}

function like(id, on) {
  on ??= !liked.has(id);
  on ? liked.add(id) : liked.delete(id);
  save('liked', [...liked]);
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

function say(t) {
  toast.textContent = t; toast.hidden = false;
  clearTimeout(say.t); say.t = setTimeout(() => toast.hidden = true, 1800);
}

async function share(id) {
  const s = S.find(x => x.id === id), url = location.href.split('#')[0] + '#' + id;
  try {
    if (navigator.share) return await navigator.share({ title: s.title, url });
    await navigator.clipboard.writeText(url);
    say('Link copied');
  } catch (e) { if (e.name !== 'AbortError') say('Couldn’t share. Copy the address bar instead.'); }
}

let tap = { t: 0 };
feed.addEventListener('pointerup', e => {
  if (e.target.closest('.rail,a,.btn')) return;
  const now = Date.now(), s = e.target.closest('.slide[data-id]');
  if (s && now - tap.t < 320 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 40) {
    like(s.dataset.id, true); burst(e.clientX, e.clientY); tap.t = 0;
  } else tap = { t: now, x: e.clientX, y: e.clientY };
});
feed.addEventListener('click', e => {
  const art = e.target.closest('.art'), l = e.target.closest('.like'), sh = e.target.closest('.share'), rd = e.target.closest('.read');
  if (art) art.classList.toggle('play');
  if (rd) openSheet(rd.dataset.id, rd.closest('.slide'));
  if (l) like(l.dataset.id);
  if (sh) share(sh.dataset.id);
});

/* ---------- reading sheet ---------- */
const sheet = $('sheet'), scrim = $('scrim');
let from;
function openSheet(id, slideEl) {
  const s = S.find(x => x.id === id);
  from = slideEl;
  sheet.innerHTML = `<div class="grab" aria-hidden="true"></div>
    <button class="x" type="button" id="sheet-x" aria-label="Close">×</button>
    <p class="meta">${s.cat} · ${s.min} min read</p>
    <h2 id="sheet-t">${s.title}</h2><p class="dek">${s.dek}</p>
    <div class="text">${prose(s)}</div>${notes(s)}
    <div class="sheet-end"><button class="btn" type="button" id="sheet-next">Next story ↓</button><a class="back" href="#${s.id}">Open as a page</a></div>`;
  sheet.hidden = scrim.hidden = false;
  sheet.scrollTop = 0;
  requestAnimationFrame(() => document.body.classList.add('reading'));
  $('sheet-x').focus({ preventScroll: true });
}
function closeSheet() {
  if (sheet.hidden) return;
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
  if (e.target.closest('#sheet-next')) { closeSheet(); const n = from?.nextElementSibling; if (n) feed.scrollTo({ top: n.offsetTop, behavior: still ? 'auto' : 'smooth' }); }
});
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
const card = s => `<a class="card" href="#${s.id}" data-cat="${s.cat}">
  <div class="tile" style="--tile:${A[s.id].tile}">${A[s.id].svg}</div>
  <span class="tag">${s.cat} · ${s.min} min</span>
  <h3>${s.title}</h3><p>${s.dek}</p></a>`;

function browse() {
  const cats = ['All', ...new Set(S.map(s => s.cat))];
  app.innerHTML = `
  <section class="hero">
    <h1>Every <span class="squig">little<svg viewBox="0 0 200 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 12q12-10 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0"/></svg></span> thing has a footnote.</h1>
    <p>Short, true stories behind the details you pass every day. Poke the pictures, they move.</p>
    <button class="btn" id="shuffle" type="button">Surprise me
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4"/></svg></button>
  </section>
  <div class="chips" role="group" aria-label="Filter by topic">${cats.map(c => `<button type="button" aria-pressed="${c === cat}">${c}</button>`).join('')}</div>
  <div class="grid" id="grid">${S.map(card).join('')}</div>`;
  filter();
}

function filter() {
  app.querySelectorAll('#grid .card').forEach(c => c.hidden = cat !== 'All' && c.dataset.cat !== cat);
  app.querySelectorAll('.chips button').forEach(b => b.setAttribute('aria-pressed', b.textContent === cat));
}

const prose = s => s.body.map(p => `<p>${p.replace(/\{(\d+)\}/g, (_, n) =>
  `<button class="fn" type="button" data-id="${s.id}" data-n="${n}" aria-label="Note ${n}" aria-expanded="false">${n}</button>`)}</p>`).join('');
const notes = s => `<section class="notes"><h2>Notes</h2><ol>${s.notes.map(t => `<li>${t}</li>`).join('')}</ol></section>`;

function story(s, back) {
  const i = S.indexOf(s), a = A[s.id];
  const next = [1, 2].map(d => S[(i + d) % S.length]);
  app.innerHTML = `<article class="story">
    <a class="back" href="#${back}">← ${back === 'feed' ? 'Back to the feed' : 'All stories'}</a>
    <button class="stage tile" type="button" style="--tile:${a.tile}" aria-label="${a.hint}" aria-pressed="false">${a.svg}<span class="say">${a.hint}</span></button>
    <h1>${s.title}</h1>
    <p class="dek">${s.dek}</p>
    <p class="meta">${s.cat} · ${s.min} min read</p>
    <div class="text">${prose(s)}</div>
    ${notes(s)}
  </article>
  <section class="more"><h2>Up next</h2><div class="grid">${next.map(card).join('')}</div></section>`;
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
const home = id => id === 'feed' || (!id && !wide.matches) ? 'feed' : 'browse';

function route() {
  close(); closeSheet();
  const id = location.hash.slice(1), back = prev;
  prev = id;
  cur = S.findIndex(s => s.id === id);
  const v = cur >= 0 ? 'story' : home(id);
  document.body.classList.toggle('feeding', v === 'feed');
  feed.hidden = v !== 'feed';
  document.querySelectorAll('.top nav a').forEach(a => a.toggleAttribute('aria-current', a.dataset.r === v));
  if (v === 'feed') { app.innerHTML = ''; if (!feed.firstChild) startFeed(); }
  else { v === 'story' ? story(S[cur], home(back)) : browse(); scrollTo(0, 0); }
  document.title = cur >= 0 ? `${S[cur].title} · Footnote` : 'Footnote';
  progress();
}
wide.addEventListener('change', () => { if (!location.hash.slice(1)) route(); });

function progress() {
  const h = root.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${cur >= 0 && h > 0 ? scrollY / h : 0})`;
}

function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.setAttribute('aria-pressed', t === 'dark');
  try { localStorage.setItem('theme', t); } catch {}
}

app.addEventListener('click', e => {
  const fn = e.target.closest('.fn'), stage = e.target.closest('.stage'), chip = e.target.closest('.chips button');
  if (fn) { e.stopPropagation(); fn.getAttribute('aria-expanded') === 'true' ? close() : open(fn); }
  if (stage) { const on = stage.classList.toggle('play'); stage.setAttribute('aria-pressed', on); }
  if (chip) { cat = chip.textContent; filter(); }
  if (e.target.closest('#shuffle')) location.hash = S[Math.random() * S.length | 0].id;
});
document.addEventListener('click', e => { if (!pop.contains(e.target)) close(); });
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
addEventListener('resize', close);
addEventListener('scroll', progress, { passive: true });
addEventListener('keydown', e => {
  if (e.key === 'Escape') { close(); closeSheet(); }
  if (!sheet.hidden) return;
  if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  if (!feed.hidden) {
    const d = { ArrowDown: 1, j: 1, PageDown: 1, ' ': 1, ArrowUp: -1, k: -1, PageUp: -1 }[e.key];
    if (d) { e.preventDefault(); feed.scrollBy({ top: d * feed.clientHeight, behavior: still ? 'auto' : 'smooth' }); }
    if (e.key === 'l') { const s = [...feed.querySelectorAll('.slide[data-id]')].find(x => Math.abs(x.offsetTop - feed.scrollTop) < 10); if (s) like(s.dataset.id); }
    return;
  }
  if (cur < 0) return;
  const t = S[cur + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : NaN)];
  if (t) location.hash = t.id;
});
addEventListener('hashchange', route);
setTheme(root.dataset.theme);
route();
}
