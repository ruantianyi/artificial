/* File-based QA (no local server): theme, overflow, errors, screenshots. */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const ROOT = 'C:\\Users\\ruant\\OneDrive\\Documents\\Omnibot';
const OUT = path.join(__dirname, 'qa', 'file');
fs.mkdirSync(OUT, { recursive: true });

const SHIM = (seed) => `
try {
  const store = Object.assign({}, ${JSON.stringify(seed || {})});
  const fake = {
    getItem: (k) => (k in store ? store[k] : null),
    setItem: (k, v) => { store[k] = String(v); },
    removeItem: (k) => { delete store[k]; },
    clear: () => { for (const k of Object.keys(store)) delete store[k]; },
    key: (i) => Object.keys(store)[i] || null,
    get length() { return Object.keys(store).length; }
  };
  Object.defineProperty(window, 'localStorage', { value: fake, configurable: true });
  Object.defineProperty(window, 'sessionStorage', { value: fake, configurable: true });
} catch (e) {}
`;

const PAGES = [
  { name: '8.0.html', toggle: '#theme-toggle-btn' },
  { name: 'about.html', toggle: '.theme-toggle' },
  { name: 'lessons.html', toggle: '.theme-toggle' },
  { name: 'lessons/kinematics_one_dimensional.html', toggle: '.theme-toggle' },
  { name: 'lessons/gravitational_lensing.html', toggle: '.theme-toggle' },
];

(async () => {
  const browser = await chromium.launch();
  const report = { pages: [], toggles: [] };

  for (const pg of PAGES) {
    const url = 'file:///' + ROOT.replace(/\\/g, '/') + '/' + pg.name;
    for (const vp of [{ name: 'desktop', width: 1440, height: 900 }, { name: 'mobile', width: 390, height: 844 }]) {
      for (const theme of ['light', 'dark']) {
        const ctx = await browser.newContext({ viewport: vp, colorScheme: theme });
        await ctx.addInitScript(SHIM({ anthocyan_theme: theme, omni_light_mode: theme === 'light' ? '1' : '0' }));
        const page = await ctx.newPage();
        const errors = [];
        page.on('pageerror', e => errors.push('pageerror: ' + String(e.message).slice(0, 300)));
        page.on('console', m => { if (m.type() === 'error') errors.push('console: ' + m.text().slice(0, 300)); });
        await page.goto(url, { waitUntil: 'load', timeout: 45000 }).catch(e => errors.push('goto: ' + e.message));
        await page.waitForTimeout(1800);
        const info = await page.evaluate(() => {
          const root = document.documentElement, body = document.body;
          const cs = body ? getComputedStyle(body) : null;
          return {
            theme: root.getAttribute('data-theme'),
            darkClass: root.classList.contains('dark'),
            scrollW: Math.max(body.scrollWidth, root.scrollWidth),
            clientW: root.clientWidth,
            overflow: Math.max(body.scrollWidth, root.scrollWidth) - root.clientWidth,
            bg: cs ? cs.backgroundColor : null,
            text: cs ? cs.color : null,
            title: document.title,
            canvases: document.querySelectorAll('canvas').length,
            stored: (() => { try { return localStorage.getItem('anthocyan_theme'); } catch (e) { return 'ERR'; } })()
          };
        });
        const shot = pg.name.replace(/[\\/]/g, '_').replace('.html', '') + '-' + vp.name + '-' + theme + '.png';
        await page.screenshot({ path: path.join(OUT, shot), fullPage: false });
        report.pages.push({ page: pg.name, viewport: vp.name, theme, info, errors, shot });
        await ctx.close();
      }
    }
    // Toggle wiring test (desktop): click toggle, theme must flip and persist to storage.
    {
      const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
      await ctx.addInitScript(SHIM({}));
      const page = await ctx.newPage();
      const errors = [];
      page.on('pageerror', e => errors.push('pageerror: ' + String(e.message).slice(0, 300)));
      await page.goto(url, { waitUntil: 'load', timeout: 45000 }).catch(e => errors.push('goto: ' + e.message));
      await page.waitForTimeout(1200);
      const before = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
      const clicked = await page.evaluate((sel) => {
        const b = document.querySelector(sel);
        if (!b) return 'missing';
        b.click();
        return 'clicked';
      }, pg.toggle);
      await page.waitForTimeout(400);
      const after = await page.evaluate(() => ({
        theme: document.documentElement.getAttribute('data-theme'),
        stored: (() => { try { return localStorage.getItem('anthocyan_theme'); } catch (e) { return 'ERR'; } })()
      }));
      report.toggles.push({ page: pg.name, before, clicked, after, errors });
      await ctx.close();
    }
  }

  await browser.close();
  fs.writeFileSync(path.join(OUT, 'report.json'), JSON.stringify(report, null, 2));
  // Compact console summary
  for (const r of report.pages) {
    console.log(`${r.page} ${r.viewport} ${r.theme}: theme=${r.info.theme} dark=${r.info.darkClass} overflow=${r.info.overflow}px bg=${r.info.bg} errors=${r.errors.length}` + (r.errors.length ? ' :: ' + r.errors.join(' | ') : ''));
  }
  for (const t of report.toggles) {
    console.log(`TOGGLE ${t.page}: ${t.before} -> click=${t.clicked} -> ${JSON.stringify(t.after)} errors=${t.errors.length}` + (t.errors.length ? ' :: ' + t.errors.join(' | ') : ''));
  }
})().catch(e => { console.error('QA FAILED: ' + e.message); process.exit(1); });
