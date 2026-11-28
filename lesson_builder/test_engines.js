/* Engine test harness: render each new engine+mode headlessly, assert no errors + non-blank canvas. */
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, 'qa', 'engines');
fs.mkdirSync(OUT, { recursive: true });

const CASES = [
  ['chem', 'titration', {}], ['chem', 'kinetics', {}],
  ['bio', 'logistic', {}], ['bio', 'predator', {}], ['bio', 'epidemic', {}],
  ['cs', 'sorting', {}], ['cs', 'gates', {}], ['cs', 'search', {}],
  ['timeline', 'scrub', { events: [{ y: 1776, label: 'Independence' }, { y: 1861, label: 'Civil War' }, { y: 1914, label: 'WWI' }, { y: 1945, label: 'WWII ends' }, { y: 1969, label: 'Moon landing' }, { y: 1989, label: 'Berlin Wall falls' }] }],
  ['earth', 'seasons', {}], ['earth', 'climate', {}],
  ['econ', 'supplydemand', {}], ['econ', 'growth', {}],
  ['matrix', 'transform', {}],
  ['art', 'color', {}], ['art', 'gradient', {}],
  ['text', 'words', { words: [{ w: 'freedom', n: 42 }, { w: 'people', n: 38 }, { w: 'nation', n: 31 }, { w: 'liberty', n: 27 }, { w: 'justice', n: 22 }, { w: 'power', n: 19 }, { w: 'history', n: 15 }, { w: 'future', n: 12 }] }],
];

const CORE = fs.readFileSync(path.join(__dirname, 'core.js'), 'utf8');
const CSS = fs.readFileSync(path.join(__dirname, 'core.css'), 'utf8');

function pageFor(type, mode, config) {
  const data = {
    meta: { slug: 't', title: 't' },
    content: {
      sim: { type, title: 'T', description: 'D', config: Object.assign({ mode }, config), sliders: [] },
      chapters: [],
    },
    quiz: [],
  };
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><style>${CSS}</style></head><body>` +
    `<div style="max-width:900px;margin:20px auto"><div class="sim-block"><div data-sim-mount="main"></div></div></div>` +
    `<script id="lesson-data" type="application/json">${JSON.stringify(data)}</script>` +
    `<script>${CORE}</script></body></html>`;
}

(async () => {
  const browser = await chromium.launch();
  let pass = 0, fail = 0;
  for (const [type, mode, config] of CASES) {
    const name = `${type}_${mode}`;
    const file = path.join(OUT, name + '.html');
    fs.writeFileSync(file, pageFor(type, mode, config));
    const page = await browser.newPage({ viewport: { width: 900, height: 640 } });
    const errors = [];
    page.on('pageerror', (e) => errors.push(String(e.message).slice(0, 200)));
    page.on('console', (m) => { if (m.type() === 'error') errors.push('console: ' + m.text().slice(0, 200)); });
    await page.goto('file:///' + file.replace(/\\/g, '/'), { waitUntil: 'load', timeout: 30000 }).catch((e) => errors.push('goto: ' + e.message));
    await page.waitForTimeout(1200);
    const stats = await page.evaluate(() => {
      const c = document.querySelector('canvas');
      if (!c) return { canvas: false };
      const x = c.getContext('2d');
      const d = x.getImageData(0, 0, Math.min(c.width, 120), Math.min(c.height, 120)).data;
      let sum = 0, sum2 = 0, n = 0;
      for (let i = 0; i < d.length; i += 16) { const v = d[i] + d[i + 1] + d[i + 2]; sum += v; sum2 += v * v; n++; }
      const mean = sum / n;
      return { canvas: true, variance: Math.round(sum2 / n - mean * mean), w: c.width, h: c.height };
    }).catch((e) => ({ canvas: 'err:' + e.message }));
    const shot = path.join(OUT, name + '.png');
    const canvas = await page.$('canvas');
    if (canvas) await canvas.screenshot({ path: shot });
    const metrics = await page.evaluate(() => document.querySelectorAll('.sim-metrics .metric, .sim-metrics div').length).catch(() => -1);
    const ok = errors.length === 0 && stats.canvas === true && (stats.variance || 0) > 50;
    if (ok) pass++; else fail++;
    console.log(`${ok ? 'PASS' : 'FAIL'} ${name} errors=${errors.length} variance=${stats.variance} metrics=${metrics}` +
      (errors.length ? ' :: ' + errors.join(' | ') : ''));
    await page.close();
  }
  await browser.close();
  console.log(`engines: ${pass} pass, ${fail} fail`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error('HARNESS FAILED: ' + e.message); process.exit(2); });
