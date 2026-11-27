const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  for (const scheme of ['light', 'dark']) {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: scheme });
    const page = await ctx.newPage();
    await page.goto('http://127.0.0.1:8777/8.0.html', { waitUntil: 'networkidle' });
    await page.waitForTimeout(800);
    const data = await page.evaluate(() => {
      const btn = document.getElementById('theme-toggle-btn');
      const icon = document.getElementById('theme-toggle-icon');
      const bs = getComputedStyle(btn), is = getComputedStyle(icon);
      const r = btn.getBoundingClientRect();
      return {
        cls: document.documentElement.className,
        dataTheme: document.documentElement.getAttribute('data-theme'),
        iconClass: icon.className,
        iconColor: is.color, iconFont: is.fontFamily, iconSize: is.fontSize,
        iconOpacity: is.opacity, iconDisplay: is.display,
        btnRect: { x: r.x, y: r.y, w: r.width, h: r.height },
        btnDisplay: bs.display, btnColor: bs.color, iconHTML: icon.outerHTML,
        fontLoaded: document.fonts.check('900 14px "Font Awesome 6 Free"')
      };
    });
    console.log(scheme, JSON.stringify(data, null, 2));
    if (scheme === 'dark') {
      await page.click('[title="Settings"]');
      await page.waitForTimeout(400);
      const modal = await page.evaluate(() => {
        const m = document.getElementById('settings-modal');
        const box = m.querySelector(':scope > div');
        const cs = getComputedStyle(box);
        const ok = Array.from(box.querySelectorAll('button')).find(b => b.textContent.trim() === 'OK');
        const r = ok ? ok.getBoundingClientRect() : null;
        const mr = box.getBoundingClientRect();
        return { modalBg: cs.backgroundColor, box: { x: mr.x, y: mr.y, w: mr.width, h: mr.height }, okRect: r ? { x: r.x, y: r.y, w: r.width, h: r.height } : null };
      });
      console.log('modal', JSON.stringify(modal, null, 2));
      await page.screenshot({ path: 'lesson_builder/qa/workspace/8.0-settings-dark.png' });
    }
    await ctx.close();
  }
  await browser.close();
})();
