/* Verify page-level overflow + capture an example card for clip inspection. */
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto('file:///C:/Users/ruant/OneDrive/Documents/Omnibot/lessons/gravitational_lensing.html', { waitUntil: 'load', timeout: 45000 });
  await page.waitForTimeout(2500);
  const metrics = await page.evaluate(() => {
    const root = document.documentElement, body = document.body;
    return {
      scrollW: Math.max(body.scrollWidth, root.scrollWidth),
      clientW: root.clientWidth,
      overflow: Math.max(body.scrollWidth, root.scrollWidth) - root.clientWidth,
    };
  });
  console.log(JSON.stringify(metrics));
  const card = page.locator('.example-card').first();
  await card.screenshot({ path: 'lesson_builder/qa/file/lensing-example-mobile.png' });
  await browser.close();
})().catch((e) => { console.error('VERIFY FAILED: ' + e.message); process.exit(1); });
