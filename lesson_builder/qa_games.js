/* QA: launch all 10 arcade games, play briefly, assert no errors + canvas draws. */
const { chromium } = require('playwright');
const GAMES = ['snake', 'breakout', 'pong', 'merge2048', 'mines', 'memory', 'reaction', 'typing', 'aim', 'tower'];
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + String(e.message).slice(0, 160)));
  await page.goto('file:///C:/Users/ruant/OneDrive/Documents/Omnibot/8.1.html', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(2500);
  await page.click('#tab-btn-game');
  await page.waitForTimeout(400);
  const ids = await page.evaluate(() => (window.ARCADE ? window.ARCADE.gameIds() : []));
  console.log('registered: ' + ids.length + ' [' + ids.join(',') + ']');
  let fails = 0;
  if (ids.length !== 10) { console.log('GAME-COUNT-FAIL'); fails++; }
  for (let i = 0; i < GAMES.length; i++) {
    const id = GAMES[i];
    try {
      await page.click('#arcade-picker > button:nth-child(' + (i + 1) + ')');
      await page.waitForTimeout(900);
      await page.evaluate(() => { document.getElementById('arcade-arena').scrollIntoView({ block: 'center' }); });
      await page.waitForTimeout(500);
      // play a little
      await page.keyboard.press('ArrowRight');
      await page.keyboard.press('ArrowUp');
      await page.keyboard.press(' ');
      const box = await page.evaluate(() => {
        const a = document.querySelector('#arcade-arena');
        return a ? a.getBoundingClientRect().toJSON() : null;
      });
      if (box) {
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        await page.waitForTimeout(300);
      }
      if (id === 'typing') {
        await page.click('#tp-input');
        await page.keyboard.type('the quick brown fox jumps over', { delay: 20 });
        await page.waitForTimeout(300);
      }
      if (id === 'merge2048') {
        for (const k of ['ArrowUp', 'ArrowLeft', 'ArrowDown', 'ArrowRight']) { await page.keyboard.press(k); await page.waitForTimeout(120); }
      }
      if (id === 'reaction') {
        await page.waitForTimeout(4200);
        const b2 = await page.evaluate(() => document.querySelector('#arcade-arena').getBoundingClientRect().toJSON());
        await page.mouse.click(b2.x + b2.width / 2, b2.y + b2.height / 2);
        await page.waitForTimeout(300);
      }
      const state = await page.evaluate(() => {
        const hud = (document.getElementById('arcade-hud') || {}).textContent || '';
        const c = document.querySelector('#arcade-arena canvas');
        let variance = -1;
        if (c) {
          const x = c.getContext('2d');
          const d = x.getImageData(0, 0, c.width, c.height).data;
          let sum = 0, sum2 = 0, n = 0;
          for (let k = 0; k < d.length; k += 64) { const v = d[k] + d[k + 1] + d[k + 2]; sum += v; sum2 += v * v; n++; }
          const mean = sum / n;
          variance = Math.round(sum2 / n - mean * mean);
        }
        return { hudLen: hud.length, canvas: !!c, variance: variance };
      });
      const ok = state.hudLen > 10 && (state.canvas ? state.variance > 50 : true);
      if (!ok) fails++;
      console.log(`${ok ? 'GAME-OK  ' : 'GAME-FAIL'} ${id} hud=${state.hudLen} canvas=${state.canvas} var=${state.variance}`);
      await page.screenshot({ path: 'lesson_builder/qa/file/arcade-' + id + '.png' });
    } catch (e) {
      fails++;
      console.log('GAME-FAIL ' + id + ' threw: ' + e.message.slice(0, 120));
    }
  }
  console.log('pageerrors: ' + errors.length + (errors.length ? ' :: ' + errors.slice(0, 6).join(' | ') : ''));
  await browser.close();
  if (fails || errors.length) process.exit(1);
  console.log('GAMES QA ALL PASS');
})().catch((e) => { console.error('QA FAILED: ' + e.message); process.exit(2); });
