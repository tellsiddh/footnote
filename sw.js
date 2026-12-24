// build.js rewrites the next two lines
const VERSION = '0611252b97';
const PRECACHE = ["./","style.css","app.js","stories.js","art.js","figs.js","manifest.webmanifest","icons/icon.svg","icons/icon-192.png","icons/icon-512.png","feed/","browse/","privacy/","s/command-key/","s/round-windows/","s/pen-cap/","s/watch-pocket/","s/tittle/","s/save-icon/","s/golf-dimples/","s/window-hole/","s/at-sign/","s/ykk-zipper/","s/bubble-wrap/","s/power-symbol/","s/ok-word/","s/velcro/","s/post-it/","s/corn-flakes/","s/hollywood-sign/","s/slinky/","s/barcode/","s/super-soaker/","s/computer-bug/","s/microwave/","s/popsicle/","s/chocolate-chip-cookie/","s/tennis-ball/","s/stop-sign/","s/bluetooth/","s/ketchup/","s/bullet-train/","s/play-doh/","s/upside-down-light/","s/smiley/","s/bendy-straw/","s/referee-cards/","s/penny-black/","s/tactile-paving/","s/letter-case/","s/granny-smith/"];

const CACHE = 'footnote-' + VERSION;
const FONTS = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('footnote-') && k !== CACHE && k !== 'footnote-fonts').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

const keep = (cache, req, res) => { if (res.ok || res.type === 'opaque') caches.open(cache).then(c => c.put(req, res.clone())); return res; };

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  if (FONTS.test(req.url)) {
    e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => keep('footnote-fonts', req, res))));
    return;
  }
  if (new URL(req.url).origin !== location.origin) return;
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(res => keep(CACHE, req, res))
      .catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('./'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => keep(CACHE, req, res)).catch(() => hit);
    return hit || net;
  }));
});
