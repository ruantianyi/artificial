/* 8.1 full verification: EVERY lesson in a real browser — render, sims, checks, quiz, theme. */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const ROOT = 'C:\\Users\\ruant\\OneDrive\\Documents\\Projects\\Omnibot';
const OUT = path.join(ROOT, 'lesson_builder', 'qa', 'full');
fs.mkdirSync(OUT, { recursive: true });
let topics = JSON.parse(fs.readFileSync(path.join(ROOT, 'lesson_builder', 'topics.json'), 'utf8'))
  .filter((t) => !t.legacy);
if (process.env.QAFILTER) {
  const want = new Set(process.env.QAFILTER.split(','));
  topics = topics.filter((t) => want.has(t.slug));
}
const PARALLEL = 8;

function pxHash(pixels, stride) {
  let h = 0;
  for (let i = 0; i < pixels.length; i += stride) h = ((h * 31) + pixels[i]) | 0;
  return h;
}

async function verifyOne(browser, topic, idx) {
  const t0 = Date.now();
  const slug = topic.slug;
  const v81 = topic.specVersion === '8.1';
  const fails = [];
  const page = await browser.newPage({ viewport: { width: 1366, height: 900 } });
  page.on('pageerror', (e) => fails.push('pageerror: ' + String(e.message).slice(0, 120)));
  try {
    await page.goto('file:///' + ROOT.replace(/\\/g, '/') + '/lessons/' + slug + '.html', { waitUntil: 'load', timeout: 45000 });
    await page.waitForTimeout(1000);
    // Site CSS uses scroll-behavior:smooth; instant jumps keep screenshots honest.
    await page.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; });
    const struct = await page.evaluate(() => {
      const root = document.documentElement, body = document.body;
      const d = JSON.parse(document.getElementById('lesson-data').textContent);
      return {
        theme: root.getAttribute('data-theme'),
        overflow: Math.max(body.scrollWidth, root.scrollWidth) - root.clientWidth,
        quiz: (d.quiz || []).length,
        chapters: (d.content.chapters || []).length,
        minis: (d.content.chapters || []).filter((c) => c.miniSim).length,
        canvases: document.querySelectorAll('canvas').length,
        sliders: document.querySelectorAll('[data-sim-mount] input[type="range"]').length,
        review: !!document.getElementById('review'),
      };
    });
    if (!struct.theme) fails.push('no data-theme');
    if (struct.overflow !== 0) fails.push('overflow=' + struct.overflow);
    if (struct.quiz !== (v81 ? 40 : 25)) fails.push('quiz=' + struct.quiz);
    if (struct.chapters !== (v81 ? 8 : 6)) fails.push('chapters=' + struct.chapters);
    if (struct.minis !== (v81 ? 4 : 3)) fails.push('minis=' + struct.minis);
    if (v81 && !struct.review) fails.push('review section missing');
    if (struct.canvases < (v81 ? 5 : 4)) fails.push('canvases=' + struct.canvases);
    // Sim interaction: main sim renders + reacts to its first slider.
    await page.evaluate(() => { document.querySelector('[data-sim-mount="main"]').scrollIntoView({ block: 'center' }); });
    await page.waitForTimeout(400);
    const sim = await page.evaluate(() => {
      const mount = document.querySelector('[data-sim-mount="main"]');
      const c = mount ? mount.querySelector('canvas') : null;
      if (!c) return { ok: false, why: 'no canvas' };
      const shot = () => {
        const x = c.getContext('2d');
        const d = x.getImageData(0, 0, c.width, c.height).data;
        let sum = 0, sum2 = 0, n = 0;
        for (let i = 0; i < d.length; i += 64) { const v = d[i] + d[i + 1] + d[i + 2]; sum += v; sum2 += v * v; n++; }
        return { h: 0, variance: Math.round(sum2 / n - (sum / n) * (sum / n)) };
      };
      const before = shot();
      if (before.variance < 50) return { ok: false, why: 'blank canvas' };
      const range = mount.querySelector('input[type="range"]');
      if (!range) return { ok: false, why: 'no slider' };
      const out = mount.querySelector('output');
      const outBefore = out ? out.textContent : '';
      const rlo = parseFloat(range.min), rhi = parseFloat(range.max), rcur = parseFloat(range.value);
      range.value = String((isFinite(rcur) && isFinite(rhi) && rcur >= rhi) ? rlo : rhi);
      range.dispatchEvent(new Event('input', { bubbles: true }));
      const after = shot();
      const outAfter = out ? out.textContent : '';
      const changed = after.variance !== before.variance || outBefore !== outAfter;
      return { ok: changed, why: changed ? '' : 'no reaction to slider', variance: before.variance };
    });
    if (!sim.ok) fails.push('sim: ' + sim.why);
    // Check interaction: wrong then right on the first check.
    const chk = await page.evaluate(() => {
      const el = document.querySelector('.check[data-check]');
      if (!el) return { ok: false, why: 'no check found' };
      const answer = JSON.parse(el.getAttribute('data-answer'));
      const input = el.querySelector('.check-input');
      const btn = el.querySelector('.check-btn');
      const fire = (val) => {
        input.value = val;
        btn.click();
        return { state: el.getAttribute('data-state'), fb: (el.querySelector('.check-feedback') || {}).textContent || '' };
      };
      const wrongVal = typeof answer === 'number' ? String(answer + Math.abs(answer) + 9999) : 'zzz_nope_zzz';
      const w = fire(wrongVal);
      if (w.state !== 'wrong') return { ok: false, why: 'wrong answer not rejected' };
      const rightVal = Array.isArray(answer) ? answer[0] : String(answer);
      const r = fire(rightVal);
      if (r.state !== 'correct' || !/Correct/.test(r.fb)) return { ok: false, why: 'right answer not accepted' };
      return { ok: true };
    });
    if (!chk.ok) fails.push('check: ' + chk.why);
    // Quiz interaction: answer the first rendered question correctly.
    const quiz = await page.evaluate(() => {
      const card = document.querySelector('.quiz-q');
      if (!card) return { ok: false, why: 'no quiz card' };
      const idx = parseInt(card.getAttribute('data-q'), 10);
      const d = JSON.parse(document.getElementById('lesson-data').textContent);
      const q = (d.quiz || [])[idx];
      if (!q) return { ok: false, why: 'q missing in data' };
      card.scrollIntoView({ block: 'center' });
      if (q.t === 'mc') {
        const btn = card.querySelector('.q-option[data-opt="' + q.a + '"]');
        if (!btn) return { ok: false, why: 'mc option missing' };
        btn.click();
      } else {
        const inp = card.querySelector('.q-sa input');
        const btn = card.querySelector('.q-check');
        if (!inp || !btn) return { ok: false, why: 'sa controls missing' };
        inp.value = Array.isArray(q.a) ? q.a[0] : String(q.a);
        btn.click();
      }
      const st = card.getAttribute('data-state');
      return st === 'correct' ? { ok: true } : { ok: false, why: 'state=' + st };
    });
    if (!quiz.ok) fails.push('quiz: ' + quiz.why);
    // Review section (same .check card markup as chapter checks): wrong then right.
    const review = await page.evaluate(() => {
      const el = document.querySelector('#review .check[data-check]');
      if (!el) return { ok: false, why: 'no review check found' };
      const answer = JSON.parse(el.getAttribute('data-answer'));
      const input = el.querySelector('.check-input');
      const btn = el.querySelector('.check-btn');
      if (!input || !btn) return { ok: false, why: 'review controls missing' };
      el.scrollIntoView({ block: 'center' });
      input.value = typeof answer === 'number' ? String(answer + Math.abs(answer) + 9999) : 'zzz_nope_zzz';
      btn.click();
      if (el.getAttribute('data-state') !== 'wrong') return { ok: false, why: 'wrong answer not rejected' };
      input.value = Array.isArray(answer) ? answer[0] : String(answer);
      btn.click();
      const st = el.getAttribute('data-state');
      const fb = (el.querySelector('.check-feedback') || {}).textContent || '';
      return st === 'correct' && /Correct/.test(fb) ? { ok: true } : { ok: false, why: 'right answer not accepted' };
    });
    if (!review.ok) fails.push('review: ' + review.why);
    // Theme toggle both ways.
    const theme = await page.evaluate(() => {
      const btn = document.querySelector('.theme-toggle');
      if (!btn) return { ok: false };
      const before = document.documentElement.getAttribute('data-theme');
      btn.click();
      const mid = document.documentElement.getAttribute('data-theme');
      btn.click();
      const after = document.documentElement.getAttribute('data-theme');
      return { ok: before !== mid && after === before };
    });
    if (!theme.ok) fails.push('theme toggle broken');
    if (fails.length || idx % 25 === 0) {
      await page.screenshot({ path: path.join(OUT, (fails.length ? 'FAIL-' : 'spot-') + slug + '.png') });
    }
  } catch (e) {
    fails.push('threw: ' + String(e.message).slice(0, 150));
    try { await page.screenshot({ path: path.join(OUT, 'FAIL-' + slug + '.png') }); } catch (e2) { /* ignore */ }
  }
  await page.close();
  return { slug: slug, ok: fails.length === 0, fails: fails, secs: +((Date.now() - t0) / 1000).toFixed(1) };
}

(async () => {
  const browser = await chromium.launch();
  const results = new Array(topics.length);
  let cursor = 0, done = 0;
  async function worker() {
    while (cursor < topics.length) {
      const i = cursor++;
      try {
        results[i] = await verifyOne(browser, topics[i], i);
      } catch (e) {
        results[i] = { slug: topics[i].slug, ok: false, fails: ['worker threw: ' + e.message], secs: 0 };
      }
      done++;
      if (done % 25 === 0 || done === topics.length) console.log(`progress ${done}/${topics.length}`);
    }
  }
  const t0 = Date.now();
  await Promise.all(Array.from({ length: PARALLEL }, worker));
  await browser.close();
  const bad = results.filter((r) => !r.ok);
  const over = results.filter((r) => r.secs > 120);
  fs.writeFileSync(path.join(OUT, 'results.json'), JSON.stringify({ total: results.length, pass: results.length - bad.length, bad: bad }, null, 1));
  console.log(`LESSONS: ${results.length - bad.length}/${results.length} pass in ${Math.round((Date.now() - t0) / 1000)}s`);
  console.log('over-120s pages: ' + over.length);
  bad.slice(0, 20).forEach((r) => console.log(`FAIL ${r.slug}: ${r.fails.join('; ')}`));
  process.exit(bad.length ? 1 : 0);
})().catch((e) => { console.error('SWEEP FAILED: ' + e.message); process.exit(2); });
