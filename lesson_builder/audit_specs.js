/* Spec quality audit v2: counts, visuals-vs-text, SVG shape, placeholders, quiz shape.
   Real schema: quiz.json = {"quiz":[{t,d,q,o?,a}]}\n   Render (render.py) remains the authority for engine/slider-key validity. */
const fs = require('fs');
const path = require('path');
const SPECS = 'lesson_builder/specs';

const words = (s) => String(s || '').split(/\s+/).filter(Boolean).length;
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

const slugs = fs.readdirSync(SPECS).filter((s) => fs.statSync(path.join(SPECS, s)).isDirectory());
const report = { lessons: [], violations: [], summary: {} };
let agg = { lessons: 0, words: 0, paragraphs: 0, figures: 0, sims: 0, quiz: 0, checks: 0, examples: 0, formulas: 0 };

for (const slug of slugs) {
  const dir = path.join(SPECS, slug);
  const need = ['content.json', 'figures.json', 'quiz.json'];
  const missing = need.filter((f) => !fs.existsSync(path.join(dir, f)));
  if (missing.length) { report.violations.push({ slug, issue: 'incomplete spec, missing: ' + missing.join(',') }); continue; }
  let content, figures, quiz;
  try {
    content = read(path.join(dir, 'content.json'));
    figures = read(path.join(dir, 'figures.json'));
    quiz = read(path.join(dir, 'quiz.json'));
  } catch (e) { report.violations.push({ slug, issue: 'unreadable JSON (possibly mid-write): ' + e.message }); continue; }
  const v = [];
  const chapters = content.chapters || [];
  if (chapters.length !== 6) v.push(`chapters=${chapters.length} (want 6)`);
  let w = 0, paras = 0, sims = 0, checks = 0, examples = 0, formulas = 0;
  chapters.forEach((ch, i) => {
    const ps = ch.paragraphs || [];
    paras += ps.length;
    if (ps.length !== 3) v.push(`ch${i + 1}.paragraphs=${ps.length} (want 3)`);
    ps.forEach((p, j) => {
      const n = words(p);
      w += n;
      if (n < 40 || n > 120) v.push(`ch${i + 1}.p${j + 1}=${n} words (want 45-110)`);
    });
    if (ch.formula && ch.formula.tex) formulas++; else v.push(`ch${i + 1} missing formula.tex`);
    if (ch.example) examples++; else v.push(`ch${i + 1} missing example`);
    const chChecks = ch.checks || [];
    checks += chChecks.length;
    if (chChecks.length !== 2) v.push(`ch${i + 1}.checks=${chChecks.length} (want 2)`);
    const wantMini = (i === 1 || i === 3 || i === 5);
    if (!!ch.miniSim !== wantMini) v.push(`ch${i + 1}.miniSim=${!!ch.miniSim} (want ${wantMini})`);
    if (ch.miniSim) {
      sims++;
      const sl = ch.miniSim.sliders || [];
      if (sl.length !== 2) v.push(`ch${i + 1}.miniSim.sliders=${sl.length} (want 2)`);
    }
  });
  if (content.sim) {
    sims++;
    const sl = (content.sim.sliders || []).length;
    if (sl < 2 || sl > 3) v.push(`mainSim.sliders=${sl} (want 2-3)`);
  } else v.push('missing main sim');
  // Figures
  const figs = Array.isArray(figures) ? figures : (figures.figures || []);
  if (figs.length !== 6) v.push(`figures=${figs.length} (want 6)`);
  const captions = new Set();
  figs.forEach((f, i) => {
    const svg = f.svg || '';
    if (!svg.startsWith('<svg')) v.push(`fig${i + 1} does not start with <svg`);
    if (!/viewBox=["']0 0 800 450["']/.test(svg)) v.push(`fig${i + 1} missing 800x450 viewBox`);
    if (!svg.trimEnd().endsWith('</svg>')) v.push(`fig${i + 1} does not end with </svg>`);
    const labels = (svg.match(/<text[\s>]/g) || []).length;
    if (labels < 3) v.push(`fig${i + 1} has ${labels} <text> labels (want >=3)`);
    if (/<script|foreignObject|javascript:|on\w+=/i.test(svg)) v.push(`fig${i + 1} unsafe SVG content`);
    if (f.caption) captions.add(f.caption.trim().toLowerCase());
  });
  if (captions.size < figs.length) v.push(`duplicate figure captions (${captions.size}/${figs.length} unique)`);
  // Quiz: {t,d,q,o?,a}
  const qs = Array.isArray(quiz) ? quiz : (quiz.quiz || quiz.questions || []);
  if (qs.length !== 25) v.push(`quiz=${qs.length} (want 25)`);
  const byD = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  qs.forEach((q, i) => {
    const t = q.t || q.type, d = q.d !== undefined ? q.d : parseInt(String(q.difficulty || '').replace('d', ''), 10);
    if (byD[d] === undefined) v.push(`q${i + 1} bad difficulty ${JSON.stringify(q.d !== undefined ? q.d : q.difficulty)}`);
    else byD[d]++;
    const opts = q.o || q.options;
    if (t === 'mc') {
      if (!Array.isArray(opts) || opts.length !== 4) v.push(`q${i + 1} mc options!=4`);
      else if (new Set(opts.map(String)).size !== 4) v.push(`q${i + 1} mc options not distinct`);
      if (!Number.isInteger(q.a) || q.a < 0 || q.a > 3) v.push(`q${i + 1} mc answer index bad`);
    } else if (t !== 'sa') v.push(`q${i + 1} bad type ${JSON.stringify(t)}`);
  });
  Object.entries(byD).forEach(([d, n]) => { if (n !== 5) v.push(`quiz.d${d}=${n} (want 5)`); });
  // Placeholders / mojibake ("fill in the blank" is legitimate, excluded)
  const blob = JSON.stringify(content) + JSON.stringify(quiz);
  if (/\blorem\b|\btodo\b|\btbd\b|\bxxx\b/i.test(blob)) v.push('placeholder text detected');
  if (blob.includes('\uFFFD')) v.push('mojibake U+FFFD detected');
  agg.lessons++; agg.words += w; agg.paragraphs += paras; agg.figures += figs.length;
  agg.sims += sims; agg.quiz += qs.length; agg.checks += checks;
  agg.examples += examples; agg.formulas += formulas;
  const visuals = figs.length + sims + qs.length + checks + examples + formulas;
  report.lessons.push({ slug, words: w, paragraphs: paras, figures: figs.length, sims, quiz: qs.length, visuals, wordsPerVisual: +(w / Math.max(1, visuals)).toFixed(1) });
  v.forEach((issue) => report.violations.push({ slug, issue }));
}

const viz = agg.figures + agg.sims + agg.quiz + agg.checks + agg.examples + agg.formulas;
report.summary = {
  specDirs: slugs.length, audited: agg.lessons,
  totals: { ...agg, visuals: viz },
  avgWordsPerLesson: Math.round(agg.words / Math.max(1, agg.lessons)),
  avgVisualsPerLesson: +(viz / Math.max(1, agg.lessons)).toFixed(1),
  avgWordsPerVisual: +(agg.words / Math.max(1, viz)).toFixed(1),
  violationCount: report.violations.length,
};
fs.mkdirSync('lesson_builder/qa', { recursive: true });
fs.writeFileSync('lesson_builder/qa/spec_audit.json', JSON.stringify(report, null, 2));
console.log(JSON.stringify(report.summary, null, 2));
const bySlug = {};
report.violations.forEach(({ slug, issue }) => { (bySlug[slug] = bySlug[slug] || []).push(issue); });
Object.entries(bySlug).forEach(([s, issues]) => console.log(`VIOL ${s}: ${issues.join('; ')}`));
