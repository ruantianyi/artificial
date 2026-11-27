/* Inspect one nested mjx-container-in-assistive-mml case. */
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file:///C:/Users/ruant/OneDrive/Documents/Omnibot/lessons/gravitational_lensing.html', { waitUntil: 'load', timeout: 45000 });
  await page.waitForTimeout(2500);
  const info = await page.evaluate(() => {
    const all = Array.from(document.querySelectorAll('mjx-container'));
    const nested = all.filter((el) => el.closest('mjx-assistive-mml'));
    const sample = nested[0];
    const chain = [];
    if (sample) {
      let el = sample;
      for (let i = 0; i < 6 && el; i++, el = el.parentElement) {
        chain.push(el.tagName + (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''));
      }
    }
    return {
      total: all.length, nested: nested.length,
      chain,
      sampleHTML: sample ? sample.outerHTML.slice(0, 400) : null,
      parentHTML: sample ? sample.parentElement.outerHTML.slice(0, 400) : null,
    };
  });
  console.log(JSON.stringify(info, null, 2));
  await browser.close();
})().catch((e) => { console.error('PROBE FAILED: ' + e.message); process.exit(1); });
