#!/usr/bin/env node
// Builds story pages, share images, app icons, sitemap and the service worker's precache list.
// Usage: node build.js            (everything)
//        node build.js --no-images (skip the Chrome screenshots)
const fs = require('fs');
const path = require('path');
const os = require('os');
const vm = require('vm');
const crypto = require('crypto');
const { execFileSync } = require('child_process');

const SITE = 'https://footnote.tellsiddh.com/';
const DIR = __dirname;
const CHROME = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght,SOFT,WONK@9..144,600,100,1&family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap">';

const read = f => fs.readFileSync(path.join(DIR, f), 'utf8');
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(DIR, f)), { recursive: true }); fs.writeFileSync(path.join(DIR, f), s); };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const ctx = { window: {} };
vm.runInNewContext(read('stories.js') + read('art.js') + read('figs.js'), ctx);
const S = ctx.window.STORIES, A = ctx.window.ART, F = ctx.window.FIGS;
const missing = S.flatMap(s => s.body.filter(p => typeof p !== 'string' && !F[p.fig]?.steps?.length).map(p => `${s.id}: ${p.fig}`));
if (missing.length) { console.error(`Missing figure: ${missing.join(', ')}`); process.exit(1); }
const bad = S.filter(s => isNaN(Date.parse(s.date)));
if (bad.length) { console.error(`Missing or invalid date: ${bad.map(s => s.id).join(', ')}`); process.exit(1); }
const day = d => new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
const words = t => t.replace(/\{\d+\}/g, '').split(/\s+/).filter(Boolean).length;
const slow = S.filter(s => s.min !== Math.ceil([...s.body.filter(p => typeof p === 'string'), ...s.notes].reduce((n, p) => n + words(p), 0) / 200));
if (slow.length) { console.error(`Wrong min (body + notes words / 200, rounded up): ${slow.map(s => s.id).join(', ')}`); process.exit(1); }

const index = read('index.html');
const head = index.match(/<!--meta-->[\s\S]*?<!--\/meta-->/)[0];

function meta({ title, desc, url, image, type }) {
  return `<!--meta-->
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${type}">
<meta property="og:site_name" content="Footnote">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<!--/meta-->`;
}

function article(s) {
  const prose = s.body.map(p => typeof p !== 'string'
    ? `<figure class="fig f-${p.fig}" data-step="0" style="--tile:${A[s.id].tile}"><div class="fig-art">${F[p.fig].svg}</div><figcaption>${F[p.fig].steps[0]}</figcaption></figure>`
    : `<p>${p.replace(/\{(\d+)\}/g, '<sup>$1</sup>')}</p>`).join('\n');
  return `<article class="story">
    <a class="back" href="browse/">← All stories</a>
    <div class="stage tile" style="--tile:${A[s.id].tile}">${A[s.id].svg}</div>
    <h1>${s.title}</h1>
    <p class="dek">${s.dek}</p>
    <p class="meta">${s.cat} · ${s.min} min read · <time datetime="${s.date}">${day(s.date)}</time></p>
    <div class="text">${prose}</div>
    <section class="notes"><h2>Notes</h2><ol>${s.notes.map(n => `<li>${n}</li>`).join('')}</ol>
    <h2>Sources</h2><ul>${s.src.map(x => `<li><a href="${x.u}">${x.t}</a></li>`).join('')}</ul></section>
  </article>`;
}

for (const s of S) {
  const url = `${SITE}s/${s.id}/`;
  const ld = { '@context': 'https://schema.org', '@type': 'Article', headline: s.title, description: s.dek, image: `${SITE}og/${s.id}.png`, url, datePublished: s.date, publisher: { '@type': 'Organization', name: 'Footnote' } };
  const html = index
    .replace('<head>', '<head>\n<base href="../../">')
    .replace(head, meta({ title: `${s.title} · Footnote`, desc: s.dek, url, image: `${SITE}og/${s.id}.png`, type: 'article' })
      + `\n<script type="application/ld+json">${JSON.stringify(ld)}</script>`)
    .replace('<body>', `<body data-story="${s.id}">`)
    .replace('<main id="app"></main>', `<main id="app">${article(s)}</main>`);
  write(`s/${s.id}/index.html`, html);
}

for (const v of ['feed', 'browse']) {
  write(`${v}/index.html`, index
    .replace('<head>', '<head>\n<base href="../">')
    .replace('<link rel="canonical" href="https://footnote.tellsiddh.com/">', `<link rel="canonical" href="${SITE}${v}/">`)
    .replace('<meta property="og:url" content="https://footnote.tellsiddh.com/">', `<meta property="og:url" content="${SITE}${v}/">`)
    .replace('<body>', `<body data-view="${v}">`));
}

const policy = `<article class="story policy">
    <h1>Privacy</h1>
    <p class="dek">Footnote doesn’t ask who you are. Here is everything it keeps.</p>
    <p class="meta">Last updated 22 December 2026</p>
    <div class="text">
    <h2>What’s stored</h2>
    <p>The first time you open Footnote, your device makes a random ID. The iOS app keeps it in your iPhone’s Keychain, and the website keeps it in your browser’s storage. Footnote sends that ID to its server along with the stories you like, your quiz answers, which stories you’ve read and the days you read them (for your streak). That lets your likes follow you to devices you link, and lets each story show how many people liked it. The server stores a scrambled (hashed) form of the ID, never the ID itself.</p>
    <p>If you send a story idea or feedback, Footnote keeps what you write, linked to that same random ID, so it can be read. Please leave out names and contact details. There’s no way to reply.</p>
    <h2>What isn’t</h2>
    <p>No name, email, account, password, location, contacts or photos. No ads, no analytics and no tracking across other apps or websites. Nothing is sold or shared.</p>
    <h2>Who can see it</h2>
    <p>Like counts are public totals only. Nobody can see who liked what. Sync codes are shown only on your screen, work once and expire after 10 minutes.</p>
    <p>The server and database run on Cloudflare. Like any web server, it sees your IP address when your device connects and may keep short-lived request logs to keep the service running.</p>
    <h2>Deleting your data</h2>
    <p>Tap the sync button (the circular arrows at the top), then <b>Erase my data</b>. That removes this device from Footnote’s server and clears your likes, answers, reading history, streak and anything you sent us from it. If you linked other devices, they keep their copy until you erase them too. Deleting the app removes the copy on your phone, but not the one on the server, so erase first.</p>
    <h2>Changes</h2>
    <p>If this changes, this page changes with it, and the date above moves.</p>
    </div>
  </article>`;
write('privacy/index.html', index
  .replace('<head>', '<head>\n<base href="../">')
  .replace(head, meta({ title: 'Privacy · Footnote', desc: 'What Footnote stores, and how to erase it.', url: `${SITE}privacy/`, image: `${SITE}og/default.png`, type: 'website' }))
  .replace('<body>', '<body data-view="privacy">')
  .replace('<main id="app"></main>', `<main id="app">${policy}</main>`));

const newest = [...S].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
write('rss.xml', `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>Footnote</title>
  <link>${SITE}</link>
  <description>Short, true stories behind the details you pass every day.</description>
  <language>en</language>
  <atom:link href="${SITE}rss.xml" rel="self" type="application/rss+xml"/>
  <lastBuildDate>${new Date(newest[0].date).toUTCString()}</lastBuildDate>
${newest.map(s => `  <item>
    <title>${esc(s.title)}</title>
    <link>${SITE}s/${s.id}/</link>
    <guid isPermaLink="true">${SITE}s/${s.id}/</guid>
    <pubDate>${new Date(s.date).toUTCString()}</pubDate>
    <category>${esc(s.cat)}</category>
    <description>${esc(s.dek)}</description>
    <enclosure url="${SITE}og/${s.id}.png" length="${fs.existsSync(path.join(DIR, `og/${s.id}.png`)) ? fs.statSync(path.join(DIR, `og/${s.id}.png`)).size : 0}" type="image/png"/>
  </item>`).join('\n')}
</channel>
</rss>
`);

write('stories.json', JSON.stringify({ stories: S, art: A, figs: F }));

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[SITE, `${SITE}browse/`, `${SITE}privacy/`, ...S.map(s => `${SITE}s/${s.id}/`)].map(u => `  <url><loc>${u}</loc></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);

/* images */
function shot(file, w, h, body, transparent) {
  const tmp = path.join(os.tmpdir(), `footnote-shot-${process.pid}.html`);
  fs.writeFileSync(tmp, `<!DOCTYPE html><html><head><meta charset="utf-8">${FONTS}<style>
    html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:${transparent ? 'transparent' : '#fbf8f3'}}
    *{box-sizing:border-box}svg{display:block}
    h1{font:600 64px/1.05 Fraunces,Georgia,serif;font-variation-settings:"SOFT" 100,"WONK" 1;letter-spacing:-.015em;margin:0;color:#1d1b18}
    p{font:400 28px/1.4 "DM Sans",system-ui,sans-serif;color:#4a453f;margin:0}
    .logo{font:600 34px/1 Fraunces,Georgia,serif;font-variation-settings:"SOFT" 100,"WONK" 1;color:#1d1b18;display:flex;gap:4px;align-items:flex-start}
    .logo i{width:13px;height:13px;border-radius:50%;background:#ff5a3c}
  </style></head><body>${body}</body></html>`);
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=6000',
    `--window-size=${w},${h}`, ...(transparent ? ['--default-background-color=00000000'] : []),
    `--screenshot=${path.join(DIR, file)}`, `file://${tmp}`], { stdio: 'ignore' });
  fs.unlinkSync(tmp);
  console.log('  ' + file);
}

if (!process.argv.includes('--no-images')) {
  if (!fs.existsSync(CHROME)) { console.error(`Chrome not found at ${CHROME}. Set CHROME=/path/to/chrome or pass --no-images.`); process.exit(1); }
  fs.mkdirSync(path.join(DIR, 'og'), { recursive: true });
  fs.mkdirSync(path.join(DIR, 'icons'), { recursive: true });
  const icon = read('icons/icon.svg');
  const glyph = icon.replace(/<rect width="64" height="64" rx="16" fill="#ffd1dc"\/>/, '');
  const square = (size, scale) => `<div style="width:${size}px;height:${size}px;background:#ffd1dc;display:grid;place-items:center"><div style="width:${size * scale}px;height:${size * scale}px">${glyph.replace('<svg ', '<svg width="100%" height="100%" ')}</div></div>`;
  console.log('icons');
  shot('icons/icon-192.png', 192, 192, icon.replace('<svg ', '<svg width="192" height="192" '), true);
  shot('icons/icon-512.png', 512, 512, icon.replace('<svg ', '<svg width="512" height="512" '), true);
  shot('icons/maskable-512.png', 512, 512, square(512, .72));
  shot('icons/apple-touch-icon.png', 180, 180, square(180, .9));

  console.log('share images');
  const pick = ['command-key', 'bubble-wrap', 'pen-cap', 'hollywood-sign'];
  shot('og/default.png', 1200, 630, `<div style="display:flex;height:630px;padding:60px;gap:48px;align-items:center">
    <div style="flex:1;display:flex;flex-direction:column;gap:28px">
      <div class="logo">footnote<i></i></div>
      <h1 style="font-size:76px">Every little thing has a footnote.</h1>
      <p>Short, true stories behind the details you pass every day.</p></div>
    <div style="display:grid;grid-template-columns:repeat(2,230px);gap:20px">${pick.map(id => `<div style="background:${A[id].tile};border-radius:28px;height:230px;display:grid;place-items:center;padding:14px">${A[id].svg}</div>`).join('')}</div></div>`);
  for (const s of S) shot(`og/${s.id}.png`, 1200, 630, `<div style="display:flex;height:630px;background:${A[s.id].tile}">
    <div style="width:560px;display:grid;place-items:center;padding:40px">${A[s.id].svg.replace('<svg ', '<svg width="480" ')}</div>
    <div style="flex:1;display:flex;flex-direction:column;justify-content:center;gap:26px;padding:60px 64px 60px 0">
      <div class="logo">footnote<i></i></div>
      <h1>${s.title}</h1><p>${s.dek}</p></div></div>`);
}

/* service worker: precache every page and bump the version whenever content changes */
const assets = ['./', 'style.css', 'app.js', 'stories.js', 'art.js', 'figs.js', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'feed/', 'browse/', 'privacy/', ...S.map(s => `s/${s.id}/`)];
const files = ['index.html', 'style.css', 'app.js', 'stories.js', 'art.js', 'figs.js', 'manifest.webmanifest', 'feed/index.html', 'browse/index.html', 'privacy/index.html', ...S.map(s => `s/${s.id}/index.html`)];
const version = crypto.createHash('sha1').update(files.map(read).join('')).digest('hex').slice(0, 10);
write('sw.js', read('sw.js')
  .replace(/const VERSION = .*;/, `const VERSION = '${version}';`)
  .replace(/const PRECACHE = .*;/, `const PRECACHE = ${JSON.stringify(assets)};`));
console.log(`built ${S.length} story pages, sitemap, sw ${version}`);
