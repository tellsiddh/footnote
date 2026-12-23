// Copies the built site (run `node build.js` at the repo root first) into www/ for Capacitor.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..'), www = path.join(__dirname, 'www');
const keep = ['index.html', 'style.css', 'app.js', 'stories.js', 'art.js', 'figs.js', 'manifest.webmanifest', 'icons', 'feed', 'browse', 'privacy', 's'];
fs.rmSync(www, { recursive: true, force: true });
for (const f of keep) fs.cpSync(path.join(root, f), path.join(www, f), { recursive: true });
