/* QA: offline rule routing (all rules) + end-to-end chat submits. */
const { chromium } = require('playwright');
const CASES = [
  ['convert 5 mi to km', 'UNIT_CONVERT'], ['100 F to C', 'UNIT_CONVERT'], ['2+2*3', 'CALCULATOR'],
  ['quadratic 1 -5 6', 'QUADRATIC'], ['factor 360', 'FACTOR'], ['is 97 prime', 'PRIME_CHECK'],
  ['gcd of 48 and 18', 'GCD_LCM'], ['roman for 2026', 'ROMAN'], ['det of [[1,2],[3,4]]', 'MATRIX2'],
  ['mean of 1,2,3,4,100', 'STATS'], ['20% of 250', 'PERCENT'], ['tip 85 18 split 3', 'PERCENT'],
  ['bmi 70 175', 'BMI'], ['mortgage 300000 6.5 30', 'MORTGAGE'], ['compound 1000 at 7% for 10', 'COMPOUND'],
  ['pv=nrt p=101325 v=1 n=40', 'IDEAL_GAS'], ['ohm v=12 r=4', 'OHMS_LAW'], ['suvat u=0 a=9.8 t=5', 'SUVAT'],
  ['morse hello world', 'MORSE'], ['caesar shift 3: attack', 'CAESAR'], ['binary hi', 'BINARY_TEXT'],
  ['fib 20', 'FIBONACCI'], ['factorial of 10', 'FACTORIAL_Q'], ['sum from 1 to 100', 'SUM_SERIES'],
  ['molar mass of H2SO4', 'MOLAR_MASS'], ['ph of 0.01 M HCl', 'PH_QUICK'], ['truth table xor', 'TRUTH_TABLE'],
  ['days until 2030-01-01', 'COUNTDOWN'], ['days between 2024-01-01 and 2024-12-31', 'DAYS_BETWEEN'],
  ['age born 2000-06-15', 'AGE_CALC'], ['calendar 2026 7', 'CALENDAR'],
  ['strong password 20', 'PASSWORD_GEN'], ['flip a coin 3', 'COIN_FLIP'], ['roll 2d6+1', 'DICE_ROLL'],
  ['choose pizza or sushi or tacos', 'CHOICE'],
  ['analyze: The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs!', 'TEXT_STATS'],
  ['quiz me fractions 4', 'MATH_DRILL'], ['pomodoro physics homework 50', 'POMODORO'],
  ['outline the causes of WWII', 'ESSAY_OUTLINE'], ['define entropy', 'DEFINE_TERM'],
  ['formula for kinetic energy', 'FORMULA_LOOKUP'], ['element Fe', 'ELEMENT_LOOKUP'],
  ['value of G', 'CONSTANT_LOOKUP'], ['capital of Japan', 'CAPITAL_LOOKUP'],
  ['word of the day', 'VOCAB_WORD'], ['tell me a joke', 'TELL_JOKE'], ['riddle me', 'TELL_RIDDLE'],
  ['give me a quote', 'MOTIVATE'], ['plot x^2-3 from -5 to 5', 'PLOT_FN'],
  ['hello there friend', null], ['meaning of life', null], ['2+2', 'CALCULATOR'],
];
const UI_SUBMITS = ['convert 5 mi to km', 'solve quadratic 1 -5 6', 'tell me a joke', 'element Au', 'mortgage 250000 7 30', 'plot sin(x)', 'passphrase', 'days until 2030-06-01'];
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', (e) => errors.push('pageerror: ' + String(e.message).slice(0, 200)));
  await page.goto('file:///C:/Users/ruant/OneDrive/Documents/Omnibot/8.3.html', { waitUntil: 'load', timeout: 60000 });
  await page.waitForTimeout(2500);
  const route = await page.evaluate((cases) => {
    const out = [];
    for (const [q, want] of cases) {
      let got = null;
      try {
        const hit = window.OFFLINE_BRAIN.matchOfflineRule(q);
        got = hit ? hit.rule.id : null;
      } catch (e) { got = 'THREW:' + e.message; }
      out.push({ q, want, got, ok: got === want });
    }
    return out;
  }, CASES);
  let fails = 0;
  for (const r of route) {
    if (!r.ok) { fails++; console.log(`ROUTE-MISS want=${r.want} got=${r.got} :: ${r.q.slice(0, 60)}`); }
  }
  console.log(`routing: ${route.length - fails}/${route.length} correct`);
  // End-to-end UI submits
  await page.click('#tab-btn-chat').catch(() => {});
  for (const q of UI_SUBMITS) {
    const before = await page.evaluate(() => document.querySelectorAll('#chat-messages > *').length);
    await page.click('#chat-input');
    await page.keyboard.type(q);
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1800);
    const after = await page.evaluate(() => {
      const kids = document.querySelectorAll('#chat-messages > *');
      const last = kids[kids.length - 1];
      return { n: kids.length, len: last ? last.textContent.length : 0 };
    });
    const ok = after.n > before && after.len > 20;
    if (!ok) fails++;
    console.log(`${ok ? 'UI-OK ' : 'UI-FAIL'} [${after.len} chars] ${q.slice(0, 50)}`);
  }
  await page.screenshot({ path: 'lesson_builder/qa/file/8.1-chat-offline.png' });
  console.log('pageerrors: ' + errors.length + (errors.length ? ' :: ' + errors.slice(0, 5).join(' | ') : ''));
  await browser.close();
  if (fails || errors.length) process.exit(1);
  console.log('OFFLINE QA ALL PASS');
})().catch((e) => { console.error('QA FAILED: ' + e.message); process.exit(2); });
