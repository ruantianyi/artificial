const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = 'http://127.0.0.1:8777';
const OUT = path.join(__dirname, 'qa', 'workspace');
fs.mkdirSync(OUT, { recursive: true });

(async () => {
  const browser = await chromium.launch();
  const report = { pages: [] };

  for (const pageName of ['8.0.html', 'about.html', 'lessons.html']) {
    for (const viewport of [{ name: 'desktop', width: 1440, height: 900 }, { name: 'mobile', width: 390, height: 844 }]) {
      for (const theme of ['light', 'dark']) {
        const ctx = await browser.newContext({ viewport, colorScheme: theme });
        const page = await ctx.newPage();
        const errors = [];
        page.on('pageerror', e => errors.push('pageerror: ' + e.message));
        page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text()); });
        await page.goto(BASE + '/' + pageName, { waitUntil: 'networkidle', timeout: 60000 }).catch(e => errors.push('goto: ' + e.message));
        await page.waitForTimeout(1200);

        // Force theme via the shared key, then reload to check persistence.
        await page.evaluate(t => {
          try { localStorage.setItem('anthocyan_theme', t); } catch (e) {}
          const stored = localStorage.getItem('anthocyan_theme');
          const isDark = document.documentElement.classList.contains('dark');
          if ((t === 'dark') !== isDark) {
            document.documentElement.classList.toggle('dark', t === 'dark');
            document.documentElement.setAttribute('data-theme', t);
            document.documentElement.style.colorScheme = t;
          }
          return stored;
        }, theme);
        await page.waitForTimeout(250);

        const info = await page.evaluate(() => {
          const root = document.documentElement;
          const body = document.body;
          return {
            theme: root.getAttribute('data-theme'),
            darkClass: root.classList.contains('dark'),
            scrollW: Math.max(body.scrollWidth, root.scrollWidth),
            clientW: root.clientWidth,
            bg: getComputedStyle(body).backgroundColor,
            text: getComputedStyle(body).color,
            title: document.title
          };
        });

        const shot = `${pageName.replace('.html', '')}-${viewport.name}-${theme}.png`;
        await page.screenshot({ path: path.join(OUT, shot), fullPage: false });
        report.pages.push({ page: pageName, viewport: viewport.name, theme, info, errors, shot });
        await ctx.close();
      }
    }
  }

  // Theme persistence + toggle check on 8.0
  {
    const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(BASE + '/8.0.html', { waitUntil: 'networkidle' });
    await page.evaluate(() => { try { localStorage.removeItem('anthocyan_theme'); } catch (e) {} });
    await page.reload({ waitUntil: 'networkidle' });
    const first = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    await page.click('#theme-toggle-btn');
    const second = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    await page.reload({ waitUntil: 'networkidle' });
    const third = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    await page.click('[title="Settings"]');
    await page.waitForTimeout(300);
    const settings = await page.evaluate(() => {
      const m = document.getElementById('settings-modal');
      return { open: !!m && !m.classList.contains('hidden'), height: m ? m.querySelector(':scope > div').getBoundingClientRect().height : 0 };
    });
    await page.screenshot({ path: path.join(OUT, '8.0-settings.png') });
    report.theme = { first, second, third, settings, errors };
    await ctx.close();
  }

  await browser.close();
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
})();
