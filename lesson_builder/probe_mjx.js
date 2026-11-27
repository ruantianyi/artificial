/* Diagnose why the mjx-container containment rule does not apply. */
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto('file:///C:/Users/ruant/OneDrive/Documents/Omnibot/lessons/gravitational_lensing.html', { waitUntil: 'load', timeout: 45000 });
  await page.waitForTimeout(2500);
  const diag = await page.evaluate(() => {
    const all = Array.from(document.querySelectorAll('mjx-container'));
    const wide = all.find((el) => el.getBoundingClientRect().width > 391);
    if (!wide) return { found: false, count: all.length };
    const cs = getComputedStyle(wide);
    return {
      found: true, count: all.length,
      rectW: Math.round(wide.getBoundingClientRect().width),
      display: cs.display, maxWidth: cs.maxWidth, minWidth: cs.minWidth,
      overflowX: cs.overflowX, overflowY: cs.overflowY,
      inlineStyle: wide.getAttribute('style'),
      jax: wide.getAttribute('jax'), tagName: wide.tagName,
      parentTag: wide.parentElement.tagName, parentClass: wide.parentElement.className,
      parentW: Math.round(wide.parentElement.getBoundingClientRect().width),
    };
  });
  console.log(JSON.stringify(diag, null, 2));
  await browser.close();
})().catch((e) => { console.error('PROBE FAILED: ' + e.message); process.exit(1); });
