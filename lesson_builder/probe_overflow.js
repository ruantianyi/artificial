/* Find elements wider than the viewport (mobile overflow diagnosis). */
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  await page.goto('file:///C:/Users/ruant/OneDrive/Documents/Omnibot/lessons/gravitational_lensing.html', { waitUntil: 'load', timeout: 45000 });
  await page.waitForTimeout(1500);
  const wide = await page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const out = [];
    const els = document.querySelectorAll('body *');
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.width > vw + 1 && r.width < 5000) {
        let sel = el.tagName.toLowerCase();
        if (el.id) sel += '#' + el.id;
        else if (el.className && typeof el.className === 'string') sel += '.' + el.className.trim().split(/\s+/).slice(0, 3).join('.');
        out.push({ sel, w: Math.round(r.width), x: Math.round(r.x), text: (el.textContent || '').trim().slice(0, 80) });
        if (out.length >= 25) break;
      }
    }
    return { vw, count: out.length, wide: out };
  });
  console.log(JSON.stringify(wide, null, 2));
  await browser.close();
})().catch(e => { console.error('PROBE FAILED: ' + e.message); process.exit(1); });
