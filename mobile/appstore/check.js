// Checks listing.md against App Store Connect's character limits and the screenshots' size: node mobile/appstore/check.js
const fs = require('fs'), path = require('path');
const md = fs.readFileSync(path.join(__dirname, 'listing.md'), 'utf8');
const row = k => md.match(new RegExp(`^\\| ${k} \\| (.+) \\|$`, 'm'))[1];
const block = k => md.match(new RegExp(`\\*\\*${k}\\*\\*\\s+\`\`\`\\n([\\s\\S]*?)\\n\`\`\``))[1];
const limits = [['Name', row('Name'), 30], ['Subtitle', row('Subtitle'), 30], ['Promotional text', block('Promotional text'), 170],
  ['Description', block('Description'), 4000], ['Keywords', block('Keywords'), 100], ['Review notes', block('Notes'), 4000]];
let bad = 0;
for (const [k, v, max] of limits) { const n = [...v].length; console.log(`${n > max ? 'TOO LONG' : 'ok      '} ${k}: ${n}/${max}`); bad += n > max; }
const kw = block('Keywords').split(','), dup = kw.filter(w => (row('Name') + ' ' + row('Subtitle')).toLowerCase().includes(w));
if (kw.some(w => w !== w.trim()) || dup.length) { console.log('Keywords: no spaces after commas, and skip words already in the name or subtitle:', dup.join(', ')); bad++; }
for (const f of fs.readdirSync(path.join(__dirname, 'screenshots'))) {
  const b = fs.readFileSync(path.join(__dirname, 'screenshots', f)), w = b.readUInt32BE(16), h = b.readUInt32BE(20);
  const ok = w === 1320 && h === 2868;
  console.log(`${ok ? 'ok      ' : 'WRONG   '} ${f}: ${w}x${h}`); bad += !ok;
}
process.exit(bad ? 1 : 0);
