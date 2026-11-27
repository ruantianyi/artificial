/* Verify mml-drop + scroll-hint: nesting gone, marks applied, overflow 0. */
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + String(e.message).slice(0, 150)));
  await page.goto('file:///C:/Users/ruant/OneDrive/Documents/Omnibot/lessons/gravitational_lensing.html', { waitUntil: 'load', timeout: 45000 });
  await page.waitForTimeout(3000);
  const m = await page.evaluate(() => {
    const root = document.documentElement, body = document.body;
    const all = Array.from(document.querySelectorAll('mjx-container'));
    return {
      total: all.length,
      nested: all.filter((el) => el.closest('mjx-assistive-mml')).length,
      marked: all.filter((el) => el.classList && el.classList.contains('math-scroll')).length,
      overflow: Math.max(body.scrollWidth, root.scrollWidth) - root.clientWidth,
      bundle: (document.querySelector('script[src*=\"mathjax\"]') || {}).src || null,
    };
  });
  console.log(JSON.stringify(m));
  console.log('errors: ' + JSON.stringify(errors));
  await page.locator('.example-card').first().screenshot({ path: 'lesson_builder/qa/file/lensing-example-mobile2.png' });
  await browser.close();
})().catch((e) => { console.error('VERIFY FAILED: ' + e.message); process.exit(1); });
