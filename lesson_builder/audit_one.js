/* Per-lesson 8.1 spec check. Usage: node lesson_builder/audit_one.js <slug> [8.1|8.0]
   Read-only except process exit code. Mirrors the enforced subset of audit_specs.js,
   plus render-mirror word counting, SVG well-formedness, and sim-type checks. */
const fs = require('fs');
const path = require('path');
const slug = process.argv[2];
const ver = process.argv[3] || '8.1';
if (!slug) { console.error('usage: node lesson_builder/audit_one.js <slug> [8.1|8.0]'); process.exit(2); }
const E = ver === '8.1'
  ? { ch: 8, minis: [1, 3, 5, 7], figs: 8, quiz: 40, perD: 8, review: 10 }
  : { ch: 6, minis: [1, 3, 5], figs: 6, quiz: 25, perD: 5, review: 0 };
// Render-mirror word count: strip tags, $...$ math spans, \commands, then count tokens.
const words = (s) => {
  const t = String(s || '').replace(/<[^>]+>/g, ' ').replace(/\$[^$]*\$/g, ' ').replace(/\\[a-zA-Z]+/g, ' ');
  return (t.match(/[A-Za-z0-9°µΩπ][A-Za-z0-9'\-]*/g) || []).length;
};
const ALLOWED_ENGINES = new Set(('projectile forces oscillator rotation collision energy field circuit wave orbit gravity gas thermo fluid optics quantum relativity trig graph vector probability stats series chem bio cs timeline earth econ matrix art text').split(' '));
function svgWellFormed(svg) {
  const stack = [];
  const re = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*?)(\/?)>/g;
  let m;
  while ((m = re.exec(svg))) {
    const closing = m[1] === '/', tag = m[2].toLowerCase(), tail = m[3], selfclose = m[4] === '/';
    if (closing) {
      if (!stack.length || stack[stack.length - 1] !== tag) return 'mismatched </' + tag + '>';
      stack.pop();
    } else if (!selfclose && !/\/\s*$/.test(tail)) {
      stack.push(tag);
    }
  }
  return stack.length ? 'unclosed <' + stack[stack.length - 1] + '>' : null;
}
const dir = path.join('lesson_builder', 'specs', slug);
const v = [];
const need = ['content.json', 'figures.json', 'quiz.json'];
for (const f of need) if (!fs.existsSync(path.join(dir, f))) v.push('missing file: ' + f);
if (v.length) { console.log(v.join('\n')); process.exit(1); }
let content, figures, quiz;
try {
  content = JSON.parse(fs.readFileSync(path.join(dir, 'content.json'), 'utf8'));
  figures = JSON.parse(fs.readFileSync(path.join(dir, 'figures.json'), 'utf8'));
  quiz = JSON.parse(fs.readFileSync(path.join(dir, 'quiz.json'), 'utf8'));
} catch (e) { console.log('unreadable JSON: ' + e.message); process.exit(1); }
if (String(content.slug || '') !== slug) v.push(`content.slug=${content.slug} (want ${slug})`);
const chapters = content.chapters || [];
if (chapters.length !== E.ch) v.push(`chapters=${chapters.length} (want ${E.ch})`);
chapters.forEach((ch, i) => {
  const ps = ch.paragraphs || [];
  if (ps.length !== 3) v.push(`ch${i + 1}.paragraphs=${ps.length} (want 3)`);
  ps.forEach((p, j) => { const n = words(p); if (n < 45 || n > 110) v.push(`ch${i + 1}.p${j + 1}=${n} words (want 45-110)`); });
  if (!(ch.formula && ch.formula.tex)) v.push(`ch${i + 1} missing formula.tex`);
  if (!ch.example) v.push(`ch${i + 1} missing example`);
  if ((ch.checks || []).length !== 2) v.push(`ch${i + 1}.checks=${(ch.checks || []).length} (want 2)`);
  const wantMini = E.minis.includes(i);
  if (!!ch.miniSim !== wantMini) v.push(`ch${i + 1}.miniSim=${!!ch.miniSim} (want ${wantMini})`);
  if (ch.miniSim && (ch.miniSim.sliders || []).length !== 2) v.push(`ch${i + 1}.miniSim.sliders want 2`);
  if (ch.miniSim && !ALLOWED_ENGINES.has(ch.miniSim.type)) v.push(`ch${i + 1}.miniSim.type=${JSON.stringify(ch.miniSim.type)} unknown`);
});
if (content.sim) {
  if (!ALLOWED_ENGINES.has(content.sim.type)) v.push(`mainSim.type=${JSON.stringify(content.sim.type)} unknown`);
  const sl = (content.sim.sliders || []).length;
  if (sl < 2 || sl > 3) v.push(`mainSim.sliders=${sl} (want 2-3)`);
} else v.push('missing main sim');
const figs = Array.isArray(figures) ? figures : (figures.figures || []);
if (figs.length !== E.figs) v.push(`figures=${figs.length} (want ${E.figs})`);
const captions = new Set();
figs.forEach((f, i) => {
  const svg = f.svg || '';
  const wf = svgWellFormed(svg);
  if (wf) v.push(`fig${i + 1} malformed XML (${wf})`);
  if (!svg.startsWith('<svg')) v.push(`fig${i + 1} does not start with <svg`);
  if (!/viewBox=["']0 0 800 450["']/.test(svg)) v.push(`fig${i + 1} missing 800x450 viewBox`);
  if (!svg.trimEnd().endsWith('</svg>')) v.push(`fig${i + 1} does not end with </svg>`);
  if ((svg.match(/<text[\s>]/g) || []).length < 3) v.push(`fig${i + 1} fewer than 3 <text> labels`);
  if (/<script|foreignObject|javascript:|on\w+=/i.test(svg)) v.push(`fig${i + 1} unsafe SVG content`);
  if (f.caption !== undefined && typeof f.caption !== 'string') v.push(`fig${i + 1} caption is not a string`);
  else if (f.caption) captions.add(String(f.caption).trim().toLowerCase());
});
if (captions.size < figs.length) v.push(`duplicate figure captions (${captions.size}/${figs.length} unique)`);
const qs = quiz.quiz || [];
if (qs.length !== E.quiz) v.push(`quiz=${qs.length} (want ${E.quiz})`);
for (let d = 1; d <= 5; d++) {
  const n = qs.filter((q) => q.d === d).length;
  if (n !== E.perD) v.push(`quiz d${d}=${n} (want ${E.perD})`);
}
const rev = quiz.review || [];
if (rev.length !== E.review) v.push(`review=${rev.length} (want ${E.review})`);
let blob = JSON.stringify(content) + JSON.stringify(figs) + JSON.stringify(qs);
blob = blob.replace(/"placeholder"\s*:\s*"[^"]*"/g, '');
if (/placeholder|lorem ipsum|\[insert\]|\[TODO\]|TODO:/i.test(blob)) v.push('placeholder text found');
if (/<script/i.test(blob.replace(/"svg":/g, ''))) v.push('<script> outside SVG');
if (v.length) { console.log(slug + ' FAIL:\n' + v.join('\n')); process.exit(1); }
console.log(slug + ' PASS (' + ver + ')');
