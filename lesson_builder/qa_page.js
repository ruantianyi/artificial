/* QA harness for Anthocyan AI v8 lesson pages.
 *
 * Usage (playwright resolved from the npx cache):
 *   NODE_PATH=<...>/node_modules node lesson_builder/qa_page.js lessons/angular_momentum.html
 */
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const fileArg = process.argv[2];
if (!fileArg) {
  console.error('usage: node qa_page.js <lesson.html>');
  process.exit(2);
}
const filePath = path.resolve(fileArg);
const outDir = path.resolve('lesson_builder/qa');
fs.mkdirSync(outDir, { recursive: true });

function contrast(rgb1, rgb2) {
  const lum = (c) => {
    const [r, g, b] = c.map((v) => {
      v /= 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const l1 = lum(rgb1), l2 = lum(rgb2);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function parseColor(s) {
  const m = String(s).match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  return m[1].split(',').slice(0, 3).map((n) => parseFloat(n));
}

(async () => {
  const browser = await chromium.launch();
  const results = { file: filePath, errors: [], warnings: [], checks: {}, screenshots: [] };

  for (const [name, viewport] of Object.entries({
    desktop: { width: 1440, height: 960 },
    mobile: { width: 390, height: 844 },
  })) {
    const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
    const page = await context.newPage();
    const consoleErrors = [];
    page.on('pageerror', (err) => consoleErrors.push('pageerror: ' + err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push('console: ' + msg.text());
    });
    await page.goto('file:///' + filePath.replace(/\\/g, '/'), { waitUntil: 'load' });
    await page.waitForTimeout(2200);
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
    });

    const info = await page.evaluate(() => {
      const q = (s) => document.querySelector(s);
      const all = (s) => Array.from(document.querySelectorAll(s));
      const css = (el, prop) => el ? getComputedStyle(el).getPropertyValue(prop).trim() : null;
      const canvasInfo = all('canvas').map((c) => {
        let variance = -1;
        try {
          const ctx = c.getContext('2d');
          const d = ctx.getImageData(0, 0, Math.min(c.width, 80), Math.min(c.height, 80)).data;
          let min = 255, max = 0;
          for (let i = 0; i < d.length; i += 4) { min = Math.min(min, d[i]); max = Math.max(max, d[i]); }
          variance = max - min;
        } catch (e) {}
        return { w: c.width, h: c.height, variance };
      });
      return {
        theme: document.documentElement.getAttribute('data-theme'),
        bodyBg: css(document.body, 'background-color'),
        bodyColor: css(document.body, 'color'),
        cardBg: css(q('.chapter'), 'background-color'),
        cardColor: css(q('.chapter'), 'color'),
        mutedColor: css(q('.prose p'), 'color'),
        heroTitle: q('.hero-title') ? q('.hero-title').innerText.trim() : null,
        chapters: all('.chapter').length,
        figures: all('.figure-card').length,
        sims: all('[data-sim-mount]').length,
        canvases: canvasInfo,
        checks: all('.check').length,
        quizQuestions: all('.quiz-q').length,
        quizPlaceholders: all('.q-sa').length,
        tocLinks: all('.toc-nav a').length,
        mathjax: !!(window.MathJax && window.MathJax.startup),
        horizontalOverflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        loading: all('.sim-stage').length,
        emptyProse: all('.prose p').filter((p) => !p.textContent.trim()).length,
      };
    });
    info.contrastBody = (() => {
      const a = parseColor(info.bodyBg), b = parseColor(info.bodyColor);
      return a && b ? +contrast(a, b).toFixed(2) : null;
    })();
    info.contrastCard = (() => {
      const a = parseColor(info.cardBg), b = parseColor(info.cardColor);
      return a && b ? +contrast(a, b).toFixed(2) : null;
    })();

    for (const theme of ['light', 'dark']) {
      await page.evaluate((t) => {
        const btn = document.querySelector('.theme-toggle');
        const current = document.documentElement.getAttribute('data-theme');
        if (current !== t && btn) btn.click();
        else document.documentElement.setAttribute('data-theme', t);
      }, theme);
      await page.waitForTimeout(450);
      const themeInfo = await page.evaluate(() => {
        const q = (s) => document.querySelector(s);
        const css = (el, prop) => el ? getComputedStyle(el).getPropertyValue(prop).trim() : null;
        return {
          theme: document.documentElement.getAttribute('data-theme'),
          bodyBg: css(document.body, 'background-color'),
          bodyColor: css(document.body, 'color'),
          cardBg: css(q('.chapter'), 'background-color'),
          cardColor: css(q('.chapter'), 'color'),
          textColor: css(q('.prose p'), 'color'),
          mutedColor: css(q('.chapter-head .eyebrow'), 'color'),
          inputBg: css(q('.q-option'), 'background-color'),
          inputColor: css(q('.q-option'), 'color'),
          simBg: css(q('.sim-stage'), 'background-color'),
          figBg: css(q('.figure-svg'), 'background-color'),
          stored: (() => { try { return localStorage.getItem('anthocyan_theme'); } catch (e) { return null; } })(),
        };
      });
      themeInfo.contrastBody = (() => {
        const a = parseColor(themeInfo.bodyBg), b = parseColor(themeInfo.bodyColor);
        return a && b ? +contrast(a, b).toFixed(2) : null;
      })();
      themeInfo.contrastCard = (() => {
        const a = parseColor(themeInfo.cardBg), b = parseColor(themeInfo.cardColor);
        return a && b ? +contrast(a, b).toFixed(2) : null;
      })();
      themeInfo.contrastText = (() => {
        const a = parseColor(themeInfo.cardBg), b = parseColor(themeInfo.textColor);
        return a && b ? +contrast(a, b).toFixed(2) : null;
      })();
      results.checks[name + '-' + theme] = themeInfo;
      const shot = path.join(outDir, path.basename(filePath, '.html') + '-' + name + '-' + theme + '.png');
      await page.screenshot({ path: shot, fullPage: false });
      results.screenshots.push(shot);
    }

    // Theme persistence: set dark, reload, confirm it survives.
    await page.evaluate(() => { try { localStorage.setItem('anthocyan_theme', 'dark'); } catch (e) {} });
    await page.reload({ waitUntil: 'load' });
    await page.waitForTimeout(900);
    const persisted = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
    results.checks[name + '-persistence'] = { persisted, expected: 'dark' };

    results.checks[name + '-page'] = info;
    if (consoleErrors.length) results.errors.push(...consoleErrors.map((e) => name + ': ' + e));

    // Quick scroll-through to trigger scrollspy / lazy work and collect new errors.
    await page.evaluate(async () => {
      const h = document.body.scrollHeight;
      for (let y = 0; y < h; y += 800) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 90)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(700);
    if (consoleErrors.length) results.errors.push(...consoleErrors.map((e) => name + '-after-scroll: ' + e));
    await context.close();
  }

  await browser.close();
  const uniqueErrors = [...new Set(results.errors)];
  results.errors = uniqueErrors;
  fs.writeFileSync(path.join(outDir, path.basename(filePath, '.html') + '-qa.json'), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
})().catch((err) => { console.error(err); process.exit(1); });
