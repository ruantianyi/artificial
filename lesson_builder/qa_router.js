/* Router QA: stub document.cookie, verify index.html routing + marker setters. */
const { chromium } = require('playwright');
const ROOT = 'file:///C:/Users/ruant/OneDrive/Documents/Omnibot';
const STUB = (cookie) => `
Object.defineProperty(document, 'cookie', {
  configurable: true,
  get: () => ${JSON.stringify(cookie)},
  set: (v) => { window.__cookieSets = (window.__cookieSets || []); window.__cookieSets.push(String(v)); }
});`;
(async () => {
  const browser = await chromium.launch();
  const results = [];
  async function load(name, cookie, wait = 1500) {
    const ctx = await browser.newContext();
    await ctx.addInitScript(STUB(cookie));
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push('pageerror: ' + String(e.message).slice(0, 120)));
    await page.goto(ROOT + '/' + name, { waitUntil: 'load', timeout: 45000 }).catch((e) => errors.push('goto: ' + String(e.message).slice(0, 120)));
    await page.waitForTimeout(wait);
    const sets = await page.evaluate(() => window.__cookieSets || []).catch(() => ['eval-failed']);
    results.push({ name, cookie, url: page.url(), sets, errors });
    await ctx.close();
  }
  await load('index.html', '');
  await load('index.html', 'anthocyan_returning=1');
  await load('index.html', 'foo=bar; anthocyan_returning=1; baz=qux');
  await load('index.html', 'anthocyan_returning=10');
  await load('8.0.html', '');
  await load('lessons.html', '');
  await load('lessons/kinematics_one_dimensional.html', '');
  await load('about.html', '');
  await browser.close();
  for (const r of results) console.log(JSON.stringify(r));
})().catch((e) => { console.error('ROUTER QA FAILED: ' + e.message); process.exit(1); });
