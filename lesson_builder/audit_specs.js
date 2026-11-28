/* Spec quality audit v3: spec-version aware (8.0 and 8.1 long lessons).
   8.0: 6 chapters, minisims ch 2/4/6, 6 figures, 25 quiz (5/d), no review.
   8.1: 8 chapters, minisims ch 2/4/6/8, 8 figures, 40 quiz (8/d), 10 review. */
const fs = require('fs');
const path = require('path');
const SPECS = 'lesson_builder/specs';

const words = (s) => String(s || '').split(/\s+/).filter(Boolean).length;
const read = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));

const topics = {};
try {
  for (const t of JSON.parse(fs.readFileSync('lesson_builder/topics.json', 'utf8'))) topics[t.slug] = t;
} catch (e) { console.log('topics.json unreadable: ' + e.message); }
const exp = (slug) => {
  const v81 = topics[slug] && topics[slug].specVersion === '8.1';
  return v81
    ? { ch: 8, minis: [1, 3, 5, 7], figs: 8, quiz: 40, perD: 8, review: 10, sims: 5 }
    : { ch: 6, minis: [1, 3, 5], figs: 6, quiz: 25, perD: 5, review: 0, sims: 4 };
};

const slugs = fs.readdirSync(SPECS).filter((s) => fs.statSync(path.join(SPECS, s)).isDirectory());
const report = { lessons: [], violations: [], summary: {} };
let agg = { lessons: 0, words: 0, paragraphs: 0, figures: 0, sims: 0, quiz: 0, review: 0, checks: 0, examples: 0, formulas: 0 };

for (const slug of slugs) {
  const E = exp(slug);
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
  if (chapters.length !== E.ch) v.push(`chapters=${chapters.length} (want ${E.ch})`);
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
    const wantMini = E.minis.includes(i);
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
  const figs = Array.isArray(figures) ? figures : (figures.figures || []);
  if (figs.length !== E.figs) v.push(`figures=${figs.length} (want ${E.figs})`);
  const captions = new Set();
  figs.forEach((f, i) => {
    const svg = f.svg || '';
    if (!svg.startsWith('<svg')) v.push(`fig${i + 1} does not start with <svg`);
    if (!/viewBox=["']0 0 800 450["']/.test(svg)) v.push(`fig${i + 1} missing 800x450 viewBox`);
    if (!svg.trimEnd().endsWith('</svg>')) v.push(`fig${i + 1} does not end with </svg>`);
    const labels = (svg.match(/<text[\s>]/g) || []).length;
    if (labels < 3) v.push(`fig${i + 1} has ${labels} <text> labels (want >=3)`);
    if (/<script|foreignObject|javascript:|on\w+=/i.test(svg)) v.push(`fig${i + 1} unsafe SVG content`);
    if (f.caption !== undefined && typeof f.caption !== 'string') v.push(`fig${i + 1} caption is not a string`);
    else if (f.caption) captions.add(f.caption.trim().toLowerCase());
  });
  if (captions.size < figs.length) v.push(`duplicate figure captions (${captions.size}/${figs.length} unique)`);
  const qs = Array.isArray(quiz) ? quiz : (quiz.quiz || quiz.questions || []);
  if (qs.length !== E.quiz) v.push(`quiz=${qs.length} (want ${E.quiz})`);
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
  Object.entries(byD).forEach(([d, n]) => { if (n !== E.perD) v.push(`quiz.d${d}=${n} (want ${E.perD})`); });
  let reviewCount = 0;
  if (E.review) {
    const rv = (quiz && quiz.review) || [];
    reviewCount = Array.isArray(rv) ? rv.length : 0;
    if (reviewCount !== E.review) v.push(`review=${reviewCount} (want ${E.review})`);
    (Array.isArray(rv) ? rv : []).forEach((q, i) => {
      if ((q.t || 'sa') !== 'sa') v.push(`review${i + 1} must be short-answer`);
      if (!q.q || q.a === undefined) v.push(`review${i + 1} missing q/a`);
    });
  }
  const blob = JSON.stringify(content) + JSON.stringify(quiz);
  const blobNoMath = blob.replace(/\$[^$]*\$/g, '');
  if (/\blorem\b|\btodo\b|\btbd\b|\bxxx\b/i.test(blobNoMath)) v.push('placeholder text detected');
  if (blob.includes('\uFFFD')) v.push('mojibake U+FFFD detected');
  agg.lessons++; agg.words += w; agg.paragraphs += paras; agg.figures += figs.length;
  agg.sims += sims; agg.quiz += qs.length; agg.review += reviewCount; agg.checks += checks;
  agg.examples += examples; agg.formulas += formulas;
  const visuals = figs.length + sims + qs.length + reviewCount + checks + examples + formulas;
  report.lessons.push({ slug, words: w, paragraphs: paras, figures: figs.length, sims, quiz: qs.length, review: reviewCount, visuals, wordsPerVisual: +(w / Math.max(1, visuals)).toFixed(1) });
  v.forEach((issue) => report.violations.push({ slug, issue }));
}

const viz = agg.figures + agg.sims + agg.quiz + agg.review + agg.checks + agg.examples + agg.formulas;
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
