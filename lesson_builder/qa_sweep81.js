/* 8.1 browser sweep: stratified lesson sample (2/subject) + key pages. Fast by design. */
const { chromium } = require('playwright');
const fs = require('fs');
const topics = JSON.parse(fs.readFileSync('lesson_builder/topics.json', 'utf8'));
const bySubject = {};
for (const t of topics) {
  if (t.legacy) continue;
  (bySubject[t.subject] = bySubject[t.subject] || []).push(t);
}
const sample = [];
for (const [subj, list] of Object.entries(bySubject)) {
  sample.push(list[0].slug);
  if (list.length > 2) sample.push(list[Math.floor(list.length / 2)].slug);
}
console.log('sample size: ' + sample.length + ' lessons across ' + Object.keys(bySubject).length + ' subjects');
(async () => {
  const browser = await chromium.launch();
  let fails = 0;
  const errors = [];
  async function check(url, kind, slug) {
    const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });
    const page = await ctx.newPage();
    page.on('pageerror', (e) => errors.push(slug + ': ' + String(e.message).slice(0, 150)));
    await page.goto(url, { waitUntil: 'load', timeout: 45000 }).catch((e) => errors.push(slug + ' goto: ' + e.message.slice(0, 100)));
    await page.waitForTimeout(1300);
    const m = await page.evaluate(() => {
      const root = document.documentElement, body = document.body;
      const ld = document.getElementById('lesson-data');
      let quiz = -1, ch = -1, minis = -1;
      try {
        if (ld) {
          const d = JSON.parse(ld.textContent);
          quiz = (d.quiz || []).length;
          ch = (d.content.chapters || []).length;
          minis = (d.content.chapters || []).filter((c) => c.miniSim).length;
        }
      } catch (e) { /* ignore */ }
      return {
        theme: root.getAttribute('data-theme'),
        overflow: Math.max(body.scrollWidth, root.scrollWidth) - root.clientWidth,
        quiz: quiz, chapters: ch, minis: minis,
        review: !!document.getElementById('review'),
        sims: document.querySelectorAll('canvas').length,
      };
    }).catch(() => ({ theme: '?', overflow: -999 }));
    await ctx.close();
    return m;
  }
  for (const slug of sample) {
    const topic = topics.find((t) => t.slug === slug);
    const v81 = topic.specVersion === '8.1';
    const m = await check('file:///C:/Users/ruant/OneDrive/Documents/Omnibot/lessons/' + slug + '.html', 'lesson', slug);
    const ok = m.theme && m.overflow === 0 && m.quiz === (v81 ? 40 : 25) &&
      m.chapters === (v81 ? 8 : 6) && m.minis === (v81 ? 4 : 3) && (v81 ? m.review : true) && m.sims >= 1;
    if (!ok) { fails++; console.log(`PAGE-FAIL ${slug}: ${JSON.stringify(m)}`); }
  }
  for (const [name, url] of [['about', 'about.html'], ['lessons', 'lessons.html'], ['8.3', '8.3.html'], ['index', 'index.html']]) {
    const m = await check('file:///C:/Users/ruant/OneDrive/Documents/Omnibot/' + url, 'page', name);
    const ok = m.theme && m.overflow === 0;
    if (!ok) { fails++; console.log(`PAGE-FAIL ${name}: ${JSON.stringify(m)}`); }
    else console.log(`PAGE-OK ${name} theme=${m.theme} overflow=${m.overflow}`);
  }
  console.log('pageerrors: ' + errors.length + (errors.length ? '\n' + errors.slice(0, 10).join('\n') : ''));
  await browser.close();
  if (fails || errors.length) { console.log('SWEEP FAILS: ' + fails); process.exit(1); }
  console.log('BROWSER SWEEP ALL PASS');
})().catch((e) => { console.error('SWEEP FAILED: ' + e.message); process.exit(2); });
