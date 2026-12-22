{
const S = window.STORIES, A = window.ART;
const app = document.getElementById('app'), pop = document.getElementById('pop'), bar = document.getElementById('bar');
const root = document.documentElement, themeBtn = document.getElementById('theme');
let cur = -1, cat = 'All';

const card = s => `<a class="card" href="#${s.id}" data-cat="${s.cat}">
  <div class="tile" style="--tile:${A[s.id].tile}">${A[s.id].svg}</div>
  <span class="tag">${s.cat} · ${s.min} min</span>
  <h3>${s.title}</h3><p>${s.dek}</p></a>`;

function home() {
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

function story(s) {
  const i = S.indexOf(s), a = A[s.id];
  const next = [1, 2].map(d => S[(i + d) % S.length]);
  const text = s.body.map(p => `<p>${p.replace(/\{(\d+)\}/g, (_, n) =>
    `<button class="fn" type="button" data-n="${n}" aria-label="Note ${n}" aria-expanded="false">${n}</button>`)}</p>`).join('');
  app.innerHTML = `<article class="story">
    <a class="back" href="#">← All stories</a>
    <button class="stage tile" type="button" style="--tile:${a.tile}" aria-label="${a.hint}" aria-pressed="false">${a.svg}<span class="say">${a.hint}</span></button>
    <h1>${s.title}</h1>
    <p class="dek">${s.dek}</p>
    <p class="meta">${s.cat} · ${s.min} min read</p>
    <div class="text">${text}</div>
    <section class="notes"><h2>Notes</h2><ol>${s.notes.map(t => `<li>${t}</li>`).join('')}</ol></section>
  </article>
  <section class="more"><h2>Up next</h2><div class="grid">${next.map(card).join('')}</div></section>`;
}

function close() {
  pop.hidden = true;
  app.querySelectorAll('.fn[aria-expanded=true]').forEach(b => b.setAttribute('aria-expanded', false));
}

function open(b) {
  close();
  pop.textContent = S[cur].notes[b.dataset.n - 1];
  pop.hidden = false;
  b.setAttribute('aria-expanded', true);
  const r = b.getBoundingClientRect(), w = pop.offsetWidth;
  pop.style.left = Math.max(16, Math.min(r.left + r.width / 2 - w / 2, innerWidth - w - 16)) + scrollX + 'px';
  pop.style.top = r.bottom + scrollY + 10 + 'px';
}

function route() {
  close();
  const id = location.hash.slice(1);
  cur = S.findIndex(s => s.id === id);
  cur >= 0 ? story(S[cur]) : home();
  document.title = cur >= 0 ? `${S[cur].title} · Footnote` : 'Footnote';
  scrollTo(0, 0);
  progress();
}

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
  if (e.target.closest('#shuffle')) {
    const pick = S.filter((_, j) => j !== cur);
    location.hash = pick[Math.floor(Math.random() * pick.length)].id;
  }
});
document.addEventListener('click', e => { if (!pop.contains(e.target)) close(); });
themeBtn.addEventListener('click', () => setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));
addEventListener('resize', close);
addEventListener('scroll', progress, { passive: true });
addEventListener('keydown', e => {
  if (e.key === 'Escape') close();
  if (cur < 0 || e.metaKey || e.ctrlKey || e.altKey) return;
  const t = S[cur + (e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : NaN)];
  if (t) location.hash = t.id;
});
addEventListener('hashchange', route);
setTheme(root.dataset.theme);
route();
}
