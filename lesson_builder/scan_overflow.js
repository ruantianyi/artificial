/* Scan all rendered NEW lessons at mobile width: page overflow + overflowing math count. */
const { chromium } = require('playwright');
const fs = require('fs');
const specs = fs.readdirSync('lesson_builder/specs').filter((s) => {
  try { return fs.statSync('lesson_builder/specs/' + s).isDirectory() && fs.existsSync('lessons/' + s + '.html'); }
  catch { return false; }
});
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  console.log('pages: ' + specs.length);
  for (const slug of specs) {
    const page = await ctx.newPage();
    await page.goto('file:///C:/Users/ruant/OneDrive/Documents/Omnibot/lessons/' + slug + '.html', { waitUntil: 'load', timeout: 45000 }).catch(() => {});
    await page.waitForTimeout(2000);
    const m = await page.evaluate(() => {
      const root = document.documentElement, body = document.body;
      const vw = root.clientWidth;
      let wide = 0;
      document.querySelectorAll('mjx-container').forEach((el) => {
        if (el.scrollWidth > el.clientWidth + 2) wide++;
      });
      return { overflow: Math.max(body.scrollWidth, root.scrollWidth) - vw, wideMath: wide };
    }).catch(() => ({ overflow: -1, wideMath: -1 }));
    console.log(`${slug} overflow=${m.overflow} wideMath=${m.wideMath}`);
    await page.close();
  }
  await browser.close();
})().catch((e) => { console.error('SCAN FAILED: ' + e.message); process.exit(1); });
