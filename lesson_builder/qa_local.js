/* QA: local model settings panel lists 25 models; download attempt behaves honestly. */
const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + String(e.message).slice(0, 200)));
  await page.goto('file:///C:/Users/ruant/OneDrive/Documents/Omnibot/8.1.html', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(3000);
  // Open settings via header gear
  await page.click('[title="Settings"]');
  await page.waitForTimeout(600);
  const panel = await page.evaluate(() => {
    const sel = document.getElementById('local-model');
    const eng = document.getElementById('ai-engine');
    return {
      hasPanel: !!sel && !!eng,
      options: sel ? sel.querySelectorAll('option').length : 0,
      groups: sel ? sel.querySelectorAll('optgroup').length : 0,
      catalog: window.LOCAL_MODELS ? Object.keys(window.LOCAL_MODELS).length : -1,
      mgr: !!window.modelManager,
      webgpu: !!navigator.gpu,
    };
  });
  console.log(JSON.stringify(panel));
  let fails = 0;
  if (!panel.hasPanel || panel.options < 25 || panel.catalog < 25 || !panel.mgr) { console.log('LOCAL-PANEL-FAIL'); fails++; }
  else console.log('LOCAL-PANEL-OK 25 models, manager ready, webgpu=' + panel.webgpu);
  // Attempt a tiny download; expect progress UI or honest error, never a hang/crash.
  await page.selectOption('#local-model', 'smol-360m');
  await page.click('button[onclick="downloadLocalModel()"]');
  await page.waitForTimeout(15000);
  const dl = await page.evaluate(() => ({
    status: (document.getElementById('local-model-status') || {}).textContent || '',
    bar: (document.getElementById('local-model-progress') || {}).style?.width || '',
    mgrState: window.modelManager ? window.modelManager.getState('smol-135m') : null,
  }));
  console.log(JSON.stringify(dl));
  const honest = /Downloading|Ready|error|WebGPU|%/.test(dl.status);
  if (!honest) { console.log('LOCAL-DOWNLOAD-FAIL'); fails++; }
  else console.log('LOCAL-DOWNLOAD-OK behaves honestly');
  await page.screenshot({ path: 'lesson_builder/qa/file/8.1-settings-local.png' });
  console.log('pageerrors: ' + errors.length + (errors.length ? ' :: ' + errors.slice(0, 5).join(' | ') : ''));
  await browser.close();
  if (fails || errors.length) process.exit(1);
  console.log('LOCAL QA ALL PASS');
})().catch((e) => { console.error('QA FAILED: ' + e.message); process.exit(2); });
