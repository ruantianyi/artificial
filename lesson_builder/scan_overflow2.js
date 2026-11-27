/* Refined scan: only VISIBLE in-flow math, threshold +20px; also count nested-in-assistive. */
const { chromium } = require('playwright');
const fs = require('fs');
const specs = fs.readdirSync('lesson_builder/specs').filter((s) => {
  try { return fs.statSync('lesson_builder/specs/' + s).isDirectory() && fs.existsSync('lessons/' + s + '.html'); }
  catch { return false; }
});
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  let totalWide = 0, totalNested = 0, worst = [];
  for (const slug of specs) {
    const page = await ctx.newPage();
    await page.goto('file:///C:/Users/ruant/OneDrive/Documents/Omnibot/lessons/' + slug + '.html', { waitUntil: 'load', timeout: 45000 }).catch(() => {});
    await page.waitForTimeout(2000);
    const m = await page.evaluate(() => {
      const root = document.documentElement, body = document.body;
      let wide = [], nested = 0;
      document.querySelectorAll('mjx-container').forEach((el) => {
        if (el.closest('mjx-assistive-mml')) { nested++; return; }
        if (el.scrollWidth > el.clientWidth + 20) {
          wide.push({ over: Math.round(el.scrollWidth - el.clientWidth), text: (el.textContent || '').slice(0, 60) });
        }
      });
      return { overflow: Math.max(body.scrollWidth, root.scrollWidth) - root.clientWidth, wide, nested };
    }).catch(() => ({ overflow: -1, wide: [], nested: -1 }));
    totalWide += m.wide.length; totalNested += Math.max(0, m.nested);
    if (m.wide.length) { console.log(`${slug} overflow=${m.overflow} TRULY_WIDE=${m.wide.length} nested=${m.nested}`); worst.push(slug); }
  }
  console.log(`TOTAL truly-wide equations: ${totalWide} across ${worst.length} lessons; nested-in-assistive: ${totalNested}`);
  await browser.close();
})().catch((e) => { console.error('SCAN FAILED: ' + e.message); process.exit(1); });
