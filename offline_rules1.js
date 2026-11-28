/* Anthocyan AI 8.1 offline rules A: conversion, math, solvers, ciphers. Appends to OFFLINE_RULES. */
(function () {
  'use strict';
  window.OFFLINE_RULES = window.OFFLINE_RULES || [];
  const B = () => window.OFFLINE_BRAIN;
  const C = () => window.OFFLINE_CALC;
  const R = [];
  const hasMath = () => (typeof window.math !== 'undefined' && window.math.evaluate && window.math.compile);

  R.push({ id: 'UNIT_CONVERT', test: (norm) => {
    const m = norm.match(/(-?[\d.]+)\s*([a-z°\/²³μΩ]+)\s*(?:to|in|=|as)\s*([a-z°\/²³μΩ]+)/) ||
      norm.match(/convert\s+(-?[\d.]+)\s*([a-z°\/²³μΩ]+)\s*(?:to|in)?\s*([a-z°\/²³μΩ]+)?/);
    if (!m) return null;
    const r = C().convert(parseFloat(m[1]), m[2], m[3]);
    return r ? { v: parseFloat(m[1]), r: r } : null;
  }, run: (d) => B().card('Unit converter', B().kv([
    ['Input', B().fmtN(d.v) + ' ' + d.r.from], ['Result', '<b>' + B().fmtN(d.r.value) + ' ' + d.r.to + '</b>'], ['Category', d.r.cat]]) + '<p class="text-xs opacity-70">Data units are binary (1 KB = 1024 B).</p>', 'ruler') });

  R.push({ id: 'CALCULATOR', test: (norm, raw) => {
    if (!hasMath()) return null;
    const t = raw.trim();
    if (!/^[\d\s+\-*/^().%!]+$/.test(t) || !/\d/.test(t) || !/[+\-*/^%!()]/.test(t) || t.length < 2) return null;
    try { const v = window.math.evaluate(t); return (typeof v === 'number' && isFinite(v)) ? { v: v, expr: t } : null; }
    catch (e) { return null; }
  }, run: (d) => B().card('Calculator', '<p class="text-lg font-mono">' + B().esc(d.expr) + ' = <b>' + B().fmtN(d.v) + '</b></p>', 'calculator') });

  R.push({ id: 'QUADRATIC', test: (norm) => {
    let m = norm.match(/(-?\d+\.?\d*)\s*x\^2\s*([+-])\s*(\d+\.?\d*)\s*x\s*([+-])\s*(\d+\.?\d*)\s*=\s*0/);
    if (m) return { a: parseFloat(m[1]), b: parseFloat(m[2] + m[3]), c: parseFloat(m[4] + m[5]) };
    m = norm.match(/quadratic\s+(-?[\d.]+)[,\s]+(-?[\d.]+)[,\s]+(-?[\d.]+)/);
    if (m) return { a: parseFloat(m[1]), b: parseFloat(m[2]), c: parseFloat(m[3]) };
    return null;
  }, run: (d) => {
    const s = C().solveQuadratic(d.a, d.b, d.c);
    if (!s) return null;
    const rows = [['Discriminant', 'b²−4ac = ' + B().fmtN(s.disc)], ['Type', s.kind]];
    s.roots.forEach((r, i) => rows.push(['x' + (i + 1), typeof r === 'number' ? B().fmtN(r) : B().esc(r)]));
    if (s.vertex) rows.push(['Vertex', '(' + B().fmtN(s.vertex[0]) + ', ' + B().fmtN(s.vertex[1]) + ')']);
    return B().card('Quadratic solver', B().table(['Quantity', 'Value'], rows), 'superscript');
  } });

  R.push({ id: 'FACTOR', test: (norm) => {
    const m = norm.match(/(?:factor(?:ize|ise)?|prime factors? of)\s+(\d{1,12})/);
    if (!m) return null;
    const f = C().factorize(parseInt(m[1], 10));
    return f ? { n: parseInt(m[1], 10), f: f } : null;
  }, run: (d) => B().card('Prime factorization',
    '<p class="font-mono">' + d.n + ' = ' + d.f.map(p => p[0] + (p[1] > 1 ? '<sup>' + p[1] + '</sup>' : '')).join(' × ') + '</p>' +
    (d.f.length === 1 && d.f[0][1] === 1 ? '<p>' + d.n + ' is prime.</p>' : ''), 'hashtag') });

  R.push({ id: 'PRIME_CHECK', test: (norm) => {
    const m = norm.match(/(?:is\s+)?(\d{1,12})\s+prime/);
    return m ? { n: parseInt(m[1], 10) } : null;
  }, run: (d) => B().card('Primality test', '<p><b>' + d.n + '</b> is ' + (C().isPrime(d.n) ? '<b>prime</b>.' : 'composite: ' + C().factorize(d.n).map(p => p[0] + (p[1] > 1 ? '<sup>' + p[1] + '</sup>' : '')).join(' × ')) + '</p>', 'hashtag') });

  R.push({ id: 'GCD_LCM', test: (norm) => {
    const m = norm.match(/(gcd|lcm)(?:\(|\s+of\s+|\s+)(-?\d+)[,\s]+(?:and\s+)?(-?\d+)/);
    return m ? { op: m[1], a: parseInt(m[2], 10), b: parseInt(m[3], 10) } : null;
  }, run: (d) => B().card(d.op.toUpperCase() + ' calculator',
    '<p>' + d.op + '(' + d.a + ', ' + d.b + ') = <b>' + (d.op === 'gcd' ? C().gcd(d.a, d.b) : C().lcm(d.a, d.b)) + '</b></p>', 'calculator') });

  R.push({ id: 'ROMAN', test: (norm) => {
    let m = norm.match(/roman(?: numeral)?(?: for)?\s+(\d{1,4})/);
    if (m) { const r = C().romanise(parseInt(m[1], 10)); return r ? { dir: 'to', n: m[1], r: r } : null; }
    m = norm.match(/roman\s+([ivxlcdm]{1,12})/);
    if (m) { const n = C().deromanise(m[1]); return n ? { dir: 'from', n: n, r: m[1].toUpperCase() } : null; }
    return null;
  }, run: (d) => B().card('Roman numerals', d.dir === 'to'
    ? '<p>' + d.n + ' = <b>' + d.r + '</b></p>' : '<p>' + d.r + ' = <b>' + d.n + '</b></p>', 'hashtag') });

  R.push({ id: 'MATRIX2', test: (norm) => {
    const m = norm.match(/\[\[([^\]]+)\],\s*\[([^\]]+)\]\]/);
    if (!m) return null;
    const nums = (m[1] + ',' + m[2]).split(',').map(Number);
    if (nums.length !== 4 || !nums.every(isFinite)) return null;
    return { m: nums };
  }, run: (d) => {
    const r = C().matrix2(d.m[0], d.m[1], d.m[2], d.m[3]);
    const rows = [['Determinant', B().fmtN(r.det)], ['Trace', B().fmtN(r.trace)],
      ['Inverse', r.inv ? '[[' + r.inv[0].map(x => B().fmtN(x)).join(', ') + '], [' + r.inv[1].map(x => B().fmtN(x)).join(', ') + ']]' : 'none (singular)'],
      ['Eigenvalues', r.eigen.map(String).join(', ')]];
    return B().card('2×2 matrix analysis', B().table(['Quantity', 'Value'], rows), 'table-cells');
  } });

  R.push({ id: 'STATS', test: (norm) => {
    const m = norm.match(/(?:mean|median|average|std|stats|describe|stdev)(?:\s+of)?\s+([\d.,\s\-+]+)/);
    if (!m) return null;
    const nums = m[1].split(/[,\s]+/).filter(Boolean).map(Number).filter(isFinite);
    return nums.length >= 2 ? { s: C().statsDescribe(nums) } : null;
  }, run: (d) => {
    const s = d.s;
    return B().card('Descriptive statistics', B().table(['Stat', 'Value'], [
      ['n', s.n], ['Mean', B().fmtN(s.mean)], ['Median', B().fmtN(s.median)],
      ['Mode', s.modes.length ? s.modes.join(', ') : '—'], ['Std dev', B().fmtN(s.sd)],
      ['Min / Max', B().fmtN(s.min) + ' / ' + B().fmtN(s.max)], ['Q1 / Q3', B().fmtN(s.q1) + ' / ' + B().fmtN(s.q3)]]), 'chart-simple');
  } });

  R.push({ id: 'PERCENT', test: (norm) => {
    let m = norm.match(/(-?[\d.]+)\s*%\s*of\s+(-?[\d.]+)/);
    if (m) return { kind: 'of', p: parseFloat(m[1]), v: parseFloat(m[2]) };
    m = norm.match(/tip\s+(-?[\d.]+)(?:\s+(-?[\d.]+))?(?:\s+split\s+(\d+))?/);
    if (m) return { kind: 'tip', bill: parseFloat(m[1]), pct: m[2] ? parseFloat(m[2]) : 15, n: m[3] ? parseInt(m[3], 10) : 1 };
    m = norm.match(/discount\s+(-?[\d.]+)\s+(-?[\d.]+)/);
    if (m) return { kind: 'off', price: parseFloat(m[1]), pct: parseFloat(m[2]) };
    m = norm.match(/split\s+(-?[\d.]+)\s+(?:among|between|by)?\s*(\d+)/);
    if (m) return { kind: 'split', bill: parseFloat(m[1]), n: parseInt(m[2], 10) };
    return null;
  }, run: (d) => {
    if (d.kind === 'of') return B().card('Percentage', '<p>' + d.p + '% of ' + B().fmtN(d.v) + ' = <b>' + B().fmtN(d.v * d.p / 100) + '</b></p>', 'percent');
    if (d.kind === 'tip') {
      const tip = d.bill * d.pct / 100, tot = d.bill + tip;
      return B().card('Tip calculator', B().kv([['Bill', B().fmtN(d.bill)], ['Tip (' + d.pct + '%)', B().fmtN(tip)], ['Total', '<b>' + B().fmtN(tot) + '</b>'], ['Each (' + d.n + ')', B().fmtN(tot / d.n)]]), 'percent');
    }
    if (d.kind === 'off') return B().card('Discount', '<p>' + B().fmtN(d.price) + ' − ' + d.pct + '% = <b>' + B().fmtN(d.price * (1 - d.pct / 100)) + '</b> (save ' + B().fmtN(d.price * d.pct / 100) + ')</p>', 'percent');
    return B().card('Split bill', '<p>' + B().fmtN(d.bill) + ' ÷ ' + d.n + ' = <b>' + B().fmtN(d.bill / d.n) + '</b> each</p>', 'percent');
  } });

  R.push({ id: 'BMI', test: (norm) => {
    const m = norm.match(/bmi\s+(-?[\d.]+)\s*(?:kg)?\s*,?\s*(-?[\d.]+)\s*(?:cm)?/);
    if (!m) return null;
    const bmi = parseFloat(m[1]) / Math.pow(parseFloat(m[2]) / 100, 2);
    const cat = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy' : bmi < 30 ? 'Overweight' : 'Obese';
    return { bmi: bmi, cat: cat };
  }, run: (d) => B().card('BMI', '<p>BMI = <b>' + B().fmtN(d.bmi, 3) + '</b> (' + d.cat + '). Screening tool only — not a diagnosis.</p>', 'heart-pulse') });

  R.push({ id: 'MORTGAGE', test: (norm) => {
    const m = norm.match(/(?:mortgage|loan)\s+(-?[\d.]+)\s+(-?[\d.]+)\s+(-?[\d.]+)/);
    if (!m) return null;
    const r = C().mortgage(parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3]));
    return r ? { r: r, p: m[1], rate: m[2], y: m[3] } : null;
  }, run: (d) => B().card('Loan calculator', B().kv([
    ['Monthly payment', '<b>' + B().fmtN(d.r.monthly, 8) + '</b>'], ['Total paid', B().fmtN(d.r.total, 10)],
    ['Total interest', B().fmtN(d.r.interest, 10)]]) +
    '<p class="text-xs opacity-70">Principal ' + d.p + ' at ' + d.rate + '% over ' + d.y + ' years, monthly.</p>', 'building') });

  R.push({ id: 'COMPOUND', test: (norm) => {
    const m = norm.match(/(?:compound|invest|grow)\s+(-?[\d.]+)(?:\s+at)?\s+(-?[\d.]+)\s*(?:%|percent)?\s*(?:for\s+)?(-?[\d.]+)?/);
    if (!m) return null;
    const r = C().compound(parseFloat(m[1]), parseFloat(m[2]), m[3] ? parseFloat(m[3]) : 10);
    return { r: r, p: m[1], rate: m[2], y: m[3] || 10 };
  }, run: (d) => B().card('Compound growth', B().kv([
    ['Future value', '<b>' + B().fmtN(d.r.fv, 10) + '</b>'], ['Interest earned', B().fmtN(d.r.interest, 10)],
    ['Doubling time', d.r.doubleYears ? '~' + B().fmtN(d.r.doubleYears, 4) + ' yr (rule of 72)' : '—']]) +
    '<p class="text-xs opacity-70">Monthly compounding.</p>', 'chart-line') });

  R.push({ id: 'IDEAL_GAS', test: (norm, raw) => {
    if (!/pv\s*=\s*nrt|ideal gas/.test(norm)) return null;
    const kv = B().parseKV(raw);
    const g = {};
    if (kv.p !== undefined) g.p = kv.p * (B().unitOf(raw, 'p', [['kpa', 1000], ['pa', 1], ['atm', 101325], ['mmhg', 133.322], ['bar', 100000]]) || 1);
    if (kv.v !== undefined) g.v = kv.v * (B().unitOf(raw, 'v', [['l', 0.001], ['ml', 1e-6], ['m3', 1]]) || 1);
    if (kv.n !== undefined) g.n = kv.n;
    if (kv.t !== undefined) g.t = /c\b/i.test(raw) && !/k\b/i.test(raw) ? kv.t + 273.15 : kv.t;
    const full = { p: g.p ?? null, v: g.v ?? null, n: g.n ?? null, t: g.t ?? null };
    const known = Object.values(full).filter(x => x !== null).length;
    if (known !== 3) return null;
    const r = C().idealGas(full);
    return r ? { r: r } : null;
  }, run: (d) => {
    const v = d.r.values, u = { p: 'Pa', v: 'm³', n: 'mol', t: 'K' };
    const rows = Object.keys(v).map(k => [(k === d.r.solved ? '★ ' : '') + k, B().fmtN(v[k]) + ' ' + u[k]]);
    return B().card('Ideal gas law', '<p>Via <b>' + B().esc(d.r.steps[0]) + '</b> (SI units).</p>' + B().table(['Qty', 'Value'], rows), 'flask');
  } });

  R.push({ id: 'OHMS_LAW', test: (norm, raw) => {
    if (!/ohm|v\s*=\s*ir|circuits? /.test(norm) && !/^[vri]\s*=/.test(norm)) return null;
    const kv = B().parseKV(raw);
    const g = { v: kv.v ?? kv.voltage ?? null, i: kv.i ?? kv.current ?? kv.a ?? null, r: kv.r ?? kv.resistance ?? kv.ohm ?? null };
    if (Object.values(g).filter(x => x !== null).length !== 2) return null;
    const r = C().ohms(g);
    return r ? { r: r } : null;
  }, run: (d) => {
    const v = d.r.values;
    return B().card("Ohm's law (V = IR)", B().kv([['V', B().fmtN(v.v) + ' V'], ['I', B().fmtN(v.i) + ' A'], ['R', B().fmtN(v.r) + ' Ω']]), 'bolt');
  } });

  R.push({ id: 'SUVAT', test: (norm, raw) => {
    if (!/suvat|kinematic/.test(norm)) return null;
    const kv = B().parseKV(raw);
    const g = { s: kv.s ?? null, u: kv.u ?? null, v: kv.v ?? null, a: kv.a ?? null, t: kv.t ?? null };
    if (Object.values(g).filter(x => x !== null).length < 3) return null;
    const r = C().suvat(g);
    return r ? { r: r } : null;
  }, run: (d) => {
    const v = d.r.values, u = { s: 'm', u: 'm/s', v: 'm/s', a: 'm/s²', t: 's' };
    return B().card('SUVAT solver', B().table(['Qty', 'Value'], Object.keys(v).map(k => [k, B().fmtN(v[k]) + ' ' + u[k]])) +
      '<p class="text-xs opacity-70">Used: ' + d.r.steps.map(B().esc).join(' → ') + '</p>', 'rocket');
  } });

  R.push({ id: 'MORSE', test: (norm, raw) => {
    const m = raw.match(/morse(?: code)?[:\s]+([\s\S]+)/i);
    if (!m) return null;
    const body = m[1].trim();
    if (/^[.\-\s/]+$/.test(body)) { const d = C().morseDec(body); return d ? { dir: 'dec', out: d } : null; }
    return { dir: 'enc', out: C().morseEnc(body) };
  }, run: (d) => B().card('Morse code', '<p class="font-mono break-words">' + B().esc(d.out) + '</p>', 'tower-broadcast') });

  R.push({ id: 'CAESAR', test: (norm, raw) => {
    let m = raw.match(/(?:caesar|rot)\s*(?:shift\s*)?(\d+)\s*[:\s]+([\s\S]+)/i);
    if (m) return { shift: parseInt(m[1], 10), text: m[2].trim(), dir: 1 };
    m = raw.match(/rot13\s*[:\s]+([\s\S]+)/i);
    if (m) return { shift: 13, text: m[1].trim(), dir: 1 };
    m = raw.match(/decode\s+caesar\s*(\d+)\s*[:\s]+([\s\S]+)/i);
    if (m) return { shift: -parseInt(m[1], 10), text: m[2].trim(), dir: -1 };
    return null;
  }, run: (d) => B().card('Caesar cipher (shift ' + Math.abs(d.shift) + ')', '<p class="font-mono break-words">' + B().esc(C().caesar(d.text, d.shift)) + '</p>', 'lock') });

  R.push({ id: 'BINARY_TEXT', test: (norm, raw) => {
    const m = raw.match(/binary\s*[:\s]+([\s\S]+)/i);
    if (!m) return null;
    const body = m[1].trim();
    if (/^[01\s]+$/.test(body)) { const d = C().binDec(body); return d ? { out: d } : null; }
    return { out: C().binEnc(body) };
  }, run: (d) => B().card('Binary text', '<p class="font-mono break-words">' + B().esc(d.out) + '</p>', 'microchip') });

  R.push({ id: 'FIBONACCI', test: (norm) => {
    const m = norm.match(/fib(?:onacci)?\s+(\d{1,3})/);
    if (!m) return null;
    const n = parseInt(m[1], 10);
    if (n > 80) return null;
    let a = 0, b = 1;
    for (let i = 0; i < n; i++) { const t = a + b; a = b; b = t; }
    return { n: n, f: a };
  }, run: (d) => B().card('Fibonacci', '<p>F(' + d.n + ') = <b>' + d.f.toLocaleString('en-US') + '</b></p>', 'hashtag') });

  R.push({ id: 'FACTORIAL_Q', test: (norm) => {
    const m = norm.match(/factorial(?: of)?\s+(\d{1,3})/);
    if (!m || !hasMath()) return null;
    const n = parseInt(m[1], 10);
    if (n > 170) return null;
    try { return { n: n, f: window.math.factorial(n) }; } catch (e) { return null; }
  }, run: (d) => B().card('Factorial', '<p>' + d.n + '! = <b>' + B().fmtN(d.f) + '</b></p>', 'hashtag') });

  R.push({ id: 'SUM_SERIES', test: (norm) => {
    const m = norm.match(/sum(?: from)?\s+(-?\d+)\s+to\s+(-?\d+)/);
    if (!m) return null;
    const a = parseInt(m[1], 10), b = parseInt(m[2], 10);
    if (Math.abs(b - a) > 1e7) return null;
    const n = Math.abs(b - a) + 1, s = n * (a + b) / 2;
    return { a: a, b: b, s: s };
  }, run: (d) => B().card('Arithmetic sum', '<p>Σ from ' + d.a + ' to ' + d.b + ' = <b>' + B().fmtN(d.s) + '</b></p><p class="text-xs opacity-70">n(a+b)/2</p>', 'sigma') });

  R.push({ id: 'MOLAR_MASS', test: (norm, raw) => {
    const m = String(raw || '').match(/molar mass of\s+([A-Za-z0-9()]+)/i) || String(raw || '').match(/(?:molecular weight|mw) of\s+([A-Za-z0-9()]+)/i);
    if (!m) return null;
    const bySym = {};
    window.OFFLINE_DATA.ELEMENTS.forEach(e => { bySym[e[1]] = e[3]; });
    const parts = m[1].match(/([A-Za-z][a-z]?)(\d*)/g);
    if (!parts) return null;
    let mass = 0;
    const pretty = [];
    for (const p of parts) {
      const mm = p.match(/([A-Za-z][a-z]?)(\d*)/);
      const sym = mm[1].charAt(0).toUpperCase() + mm[1].slice(1).toLowerCase();
      if (!bySym[sym]) return null;
      mass += bySym[sym] * (mm[2] ? parseInt(mm[2], 10) : 1);
      pretty.push(sym + (mm[2] || ''));
    }
    return { f: pretty.join(''), mass: mass };
  }, run: (d) => B().card('Molar mass', '<p>M(' + B().esc(d.f) + ') ≈ <b>' + B().fmtN(d.mass, 6) + ' g/mol</b></p>', 'flask') });

  R.push({ id: 'PH_QUICK', test: (norm) => {
    const m = norm.match(/ph of\s+(-?[\d.eE+-]+)\s*m?\s+(hcl|naoh|hno3|koh|h2so4)/);
    if (!m) return null;
    const c = parseFloat(m[1]), strong = m[2];
    if (!(c > 0)) return null;
    const acidic = (strong === 'hcl' || strong === 'hno3');
    const ph = acidic ? -Math.log10(c) : 14 + Math.log10(c);
    return { c: c, s: strong.toUpperCase(), ph: ph };
  }, run: (d) => B().card('pH estimate (strong acid/base)', '<p>pH of ' + d.c + ' M ' + d.s + ' ≈ <b>' + B().fmtN(d.ph, 4) + '</b></p>', 'vial') });

  R.push({ id: 'TRUTH_TABLE', test: (norm) => {
    const m = norm.match(/truth table(?: for)?\s+(and|or|xor|nand|nor|not|xnor)/);
    if (!m) return null;
    const g = m[1].toUpperCase();
    const ops = { AND: (a, b) => a & b, OR: (a, b) => a | b, XOR: (a, b) => a ^ b, NAND: (a, b) => (a & b) ^ 1, NOR: (a, b) => (a | b) ^ 1, XNOR: (a, b) => (a ^ b) ^ 1, NOT: (a) => a ^ 1 };
    const rows = [];
    if (g === 'NOT') { for (let a = 0; a < 2; a++) rows.push([a, ops.NOT(a)]); }
    else { for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) rows.push([a, b, ops[g](a, b)]); }
    return { g: g, rows: rows };
  }, run: (d) => B().card('Truth table: ' + d.g, B().table(d.g === 'NOT' ? ['A', 'out'] : ['A', 'B', 'out'], d.rows.map(r => r.map(String))), 'toggle-on') });

  window.OFFLINE_RULES = window.OFFLINE_RULES.concat(R);
})();
