/* QA: humanizer styles + rephrase modes + tell removal + score badge. */
const { chromium } = require('playwright');
const INPUT = 'It is important to note that we need to delve into the robust tapestry of ideas to leverage synergy. This crucial landscape is very dynamic and multifaceted in nature. The results demonstrate a comprehensive solution that will help foster innovation.';
const TELLS = ['delve', 'tapestry', 'leverage', 'synergy', 'crucial', 'landscape', 'dynamic', 'multifaceted', 'robust', 'demonstrate', 'comprehensive', 'foster'];
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + String(e.message).slice(0, 200)));
  await page.goto('file:///C:/Users/ruant/OneDrive/Documents/Omnibot/8.3.html', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(2500);
  await page.click('#tab-btn-humanizer');
  await page.waitForTimeout(400);
  let fails = 0;
  async function run(style, mode) {
    await page.selectOption('#humanizer-style-select', style);
    await page.selectOption('#rephrase-mode', mode);
    await page.fill('#humanizer-input', INPUT);
    await page.click('text=Rewrite Text');
    await page.waitForTimeout(700);
    return page.evaluate(() => ({
      out: (document.getElementById('humanizer-output') || {}).innerText || '',
      badge: !!(document.getElementById('human-score-badge')),
      compare: !!(document.getElementById('humanize-compare')),
    }));
  }
  for (const style of ['casual', 'academic', 'creative', 'lyrical', 'formal', 'concise', 'persuasive', 'journalistic', 'technical', 'vivid']) {
    const r = await run(style, 'humanize');
    const left = TELLS.filter(t => r.out.toLowerCase().includes(t));
    const ok = r.out.length > 60 && r.badge && r.compare;
    if (!ok) fails++;
    console.log(`${ok ? 'STYLE-OK ' : 'STYLE-FAIL'} ${style} len=${r.out.length} badge=${r.badge} compare=${r.compare} tellsLeft=[${left.join(',')}]`);
  }
  for (const mode of ['fluency', 'shorten', 'expand', 'formal', 'simple']) {
    const r = await run('casual', mode);
    const ok = r.out.length > 40 && r.badge;
    if (!ok) fails++;
    console.log(`${ok ? 'MODE-OK  ' : 'MODE-FAIL '} ${mode} len=${r.out.length}`);
  }
  const sample = await page.evaluate(() => (document.getElementById('humanizer-output') || {}).innerText || '');
  console.log('--- sample output (simple) ---');
  console.log(sample.slice(0, 600));
  console.log('pageerrors: ' + errors.length + (errors.length ? ' :: ' + errors.slice(0, 5).join(' | ') : ''));
  await browser.close();
  if (fails || errors.length) process.exit(1);
  console.log('HUMANIZER QA ALL PASS');
})().catch((e) => { console.error('QA FAILED: ' + e.message); process.exit(2); });
