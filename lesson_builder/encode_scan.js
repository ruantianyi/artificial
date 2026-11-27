/* Byte-level encoding scan: invalid UTF-8, suspect CJK (mojibake), control chars.
   Output is ASCII-safe (code points as U+XXXX). */
const fs = require('fs');
const path = require('path');
const SPECS = 'lesson_builder/specs';
const hex = (n) => 'U+' + n.toString(16).toUpperCase().padStart(4, '0');

const slugs = fs.readdirSync(SPECS).filter((s) => { try { return fs.statSync(path.join(SPECS, s)).isDirectory(); } catch { return false; } });
const globalCounts = {};
const slugHit = {};
for (const slug of slugs) {
  for (const f of ['content.json', 'figures.json', 'quiz.json']) {
    const p = path.join(SPECS, slug, f);
    if (!fs.existsSync(p)) continue;
    let buf, text;
    try { buf = fs.readFileSync(p); text = buf.toString('utf8'); }
    catch (e) { console.log(`READERR ${slug}/${f}: ${e.message}`); continue; }
    // Invalid UTF-8? roundtrip check
    if (!Buffer.from(text, 'utf8').equals(buf)) {
      console.log(`BADUTF8 ${slug}/${f}: invalid UTF-8 byte sequences present`);
    }
    let obj;
    try { obj = JSON.parse(text); } catch { console.log(`BADJSON ${slug}/${f}`); continue; }
    const walk = (v, jpath) => {
      if (typeof v === 'string') {
        for (const ch of v) {
          const cp = ch.codePointAt(0);
          if (cp < 128) continue;
          const isCJK = cp >= 0x4e00 && cp <= 0x9fff;
          const isCtrl = cp < 32 || (cp >= 0x7f && cp <= 0x9f) || cp === 0xfeff || cp === 0x200b;
          const isSus = isCJK || isCtrl || cp === 0xfffd || cp === 0x00a0;
          const key = hex(cp) + (isSus ? ' SUSPECT' : '');
          globalCounts[key] = (globalCounts[key] || 0) + 1;
          if (isSus) {
            slugHit[slug] = slugHit[slug] || {};
            const k = hex(cp);
            if (!slugHit[slug][k]) slugHit[slug][k] = { count: 0, where: f + ':' + jpath };
            slugHit[slug][k].count++;
          }
        }
      } else if (Array.isArray(v)) v.forEach((x, i) => walk(x, `${jpath}[${i}]`));
      else if (v && typeof v === 'object') Object.entries(v).forEach(([k, x]) => walk(x, `${jpath}.${k}`));
    };
    walk(obj, '$');
  }
}
console.log('--- global non-ASCII inventory (code point : count) ---');
Object.entries(globalCounts).sort((a, b) => b[1] - a[1]).forEach(([k, n]) => console.log(`${k} : ${n}`));
console.log('--- per-slug SUSPECT hits ---');
const slugs2 = Object.keys(slugHit).sort();
if (!slugs2.length) console.log('(none)');
slugs2.forEach((s) => {
  const items = Object.entries(slugHit[s]).map(([cp, v]) => `${cp}x${v.count}@${v.where}`).join(' ');
  console.log(`${s}: ${items}`);
});
