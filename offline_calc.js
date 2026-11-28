/* Anthocyan AI 8.1 offline compute: converters, solvers, ciphers, calculators. Pure functions. */
(function () {
  'use strict';
  function D() { return window.OFFLINE_DATA; }

  function normUnit(u) {
    if (!u) return null;
    let s = String(u).trim();
    const low = s.toLowerCase();
    if (low === 'c' || low === 'celsius' || low === '°c' || low === 'degc') return { unit: 'C', cat: 'temp' };
    if (low === 'f' || low === 'fahrenheit' || low === '°f') return { unit: 'F', cat: 'temp' };
    if (low === 'k' || low === 'kelvin') return { unit: 'K', cat: 'temp' };
    const cats = D().UNITS;
    for (const cat in cats) { if (Object.prototype.hasOwnProperty.call(cats[cat], s)) return { unit: s, cat: cat }; }
    const alias = D().UNIT_ALIASES[low] || D().UNIT_ALIASES[s];
    if (alias) {
      for (const cat in cats) { if (Object.prototype.hasOwnProperty.call(cats[cat], alias)) return { unit: alias, cat: cat }; }
    }
    for (const cat in cats) {
      for (const k in cats[cat]) { if (k.toLowerCase() === low) return { unit: k, cat: cat }; }
    }
    return null;
  }
  function water0r() { return {}; }
  function tempConvert(v, from, to) {
    let c;
    if (from === 'C') c = v; else if (from === 'F') c = (v - 32) * 5 / 9; else if (from === 'K') c = v - 273.15; else return null;
    if (to === 'C') return c; if (to === 'F') return c * 9 / 5 + 32; if (to === 'K') return c + 273.15;
    return null;
  }
  function convert(v, fromU, toU) {
    if (!isFinite(v)) return null;
    const a = normUnit(fromU), b = normUnit(toU);
    if (!a || !b) return null;
    if (a.cat === 'temp' || b.cat === 'temp') {
      if (a.cat !== 'temp' || b.cat !== 'temp') return null;
      return { value: tempConvert(v, a.unit, b.unit), from: a.unit, to: b.unit, cat: 'temp' };
    }
    if (a.cat !== b.cat) return null;
    const t = D().UNITS[a.cat];
    return { value: v * t[a.unit] / t[b.unit], from: a.unit, to: b.unit, cat: a.cat };
  }

  function isPrime(n) {
    n = Math.floor(Math.abs(n));
    if (n < 2) return false;
    if (n === 2 || n === 3) return true;
    if (n % 2 === 0 || n % 3 === 0) return false;
    for (let i = 5; i * i <= n; i += 6) { if (n % i === 0 || n % (i + 2) === 0) return false; }
    return true;
  }
  function factorize(n) {
    n = Math.floor(Math.abs(n));
    if (n < 2 || n > 1e12) return null;
    const out = [];
    let r = n;
    for (let p = 2; p * p <= r; p += (p === 2 ? 1 : 2)) {
      if (r % p !== 0) continue;
      let e = 0;
      while (r % p === 0) { r /= p; e++; }
      out.push([p, e]);
    }
    if (r > 1) out.push([r, 1]);
    return out;
  }
  function gcd(a, b) {
    a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b));
    while (b) { const t = a % b; a = b; b = t; }
    return a;
  }
  function lcm(a, b) {
    a = Math.abs(Math.round(a)); b = Math.abs(Math.round(b));
    if (!a || !b) return 0;
    return Math.abs(a * b) / gcd(a, b);
  }
  function solveQuadratic(a, b, c) {
    if (![a, b, c].every(isFinite)) return null;
    if (a === 0) {
      if (b === 0) return null;
      return { kind: 'linear', roots: [-c / b], disc: null, vertex: null };
    }
    const disc = b * b - 4 * a * c;
    const vx = -b / (2 * a);
    if (disc > 0) return { kind: 'real', disc: disc, roots: [(-b + Math.sqrt(disc)) / (2 * a), (-b - Math.sqrt(disc)) / (2 * a)], vertex: [vx, a * vx * vx + b * vx + c] };
    if (disc === 0) return { kind: 'double', disc: 0, roots: [vx], vertex: [vx, a * vx * vx + b * vx + c] };
    const re = -b / (2 * a), im = Math.sqrt(-disc) / (2 * a);
    return { kind: 'complex', disc: disc, roots: [re + ' + ' + Math.abs(im) + 'i', re + ' − ' + Math.abs(im) + 'i'], vertex: [vx, a * vx * vx + b * vx + c] };
  }
  function matrix2(a, b, c, d) {
    if (![a, b, c, d].every(isFinite)) return null;
    const det = a * d - b * c, tr = a + d;
    let inv = null;
    if (det !== 0) inv = [[d / det, -b / det], [-c / det, a / det]];
    const disc = tr * tr - 4 * det;
    let eigen;
    if (disc >= 0) eigen = [(tr + Math.sqrt(disc)) / 2, (tr - Math.sqrt(disc)) / 2];
    else eigen = [tr / 2 + ' + ' + (Math.sqrt(-disc) / 2) + 'i', tr / 2 + ' − ' + (Math.sqrt(-disc) / 2) + 'i'];
    return { det: det, trace: tr, inv: inv, eigen: eigen };
  }
  function statsDescribe(arr) {
    const xs = arr.filter(isFinite).slice().sort((x, y) => x - y);
    if (!xs.length) return null;
    const n = xs.length;
    const mean = xs.reduce((s, x) => s + x, 0) / n;
    const median = n % 2 ? xs[(n - 1) / 2] : (xs[n / 2 - 1] + xs[n / 2]) / 2;
    const freq = {};
    xs.forEach(x => { freq[x] = (freq[x] || 0) + 1; });
    let mf = 0; const modes = [];
    for (const k in freq) { if (freq[k] > mf) mf = freq[k]; }
    for (const k in freq) { if (freq[k] === mf && mf > 1) modes.push(parseFloat(k)); }
    const variance = xs.reduce((s, x) => s + (x - mean) * (x - mean), 0) / n;
    const q = p => xs[Math.min(n - 1, Math.max(0, Math.floor(p * (n - 1))))];
    return { n: n, mean: mean, median: median, modes: modes, variance: variance, sd: Math.sqrt(variance), min: xs[0], max: xs[n - 1], q1: q(0.25), q3: q(0.75) };
  }

  const ROMAN = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
  function romanise(n) {
    n = Math.floor(n);
    if (n < 1 || n > 3999) return null;
    let out = '';
    for (const [v, s] of ROMAN) { while (n >= v) { out += s; n -= v; } }
    return out;
  }
  function deromanise(s) {
    s = String(s || '').toUpperCase().trim();
    if (!/^[IVXLCDM]+$/.test(s)) return null;
    const V = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
    let total = 0;
    for (let i = 0; i < s.length; i++) {
      const v = V[s[i]], nx = V[s[i + 1]] || 0;
      total += v < nx ? -v : v;
    }
    return romanise(total) === s ? total : null;
  }
  const MORSE = { A: '.-', B: '-...', C: '-.-.', D: '-..', E: '.', F: '..-.', G: '--.', H: '....', I: '..', J: '.---', K: '-.-', L: '.-..', M: '--', N: '-.', O: '---', P: '.--.', Q: '--.-', R: '.-.', S: '...', T: '-', U: '..-', V: '...-', W: '.--', X: '-..-', Y: '-.--', Z: '--..', 0: '-----', 1: '.----', 2: '..---', 3: '...--', 4: '....-', 5: '.....', 6: '-....', 7: '--...', 8: '---..', 9: '----.' };
  function morseEnc(text) {
    return String(text || '').toUpperCase().split('').map(ch => {
      if (ch === ' ') return '/';
      return MORSE[ch] || null;
    }).filter(x => x !== null).join(' ');
  }
  function morseDec(code) {
    const rev = {};
    for (const k in MORSE) rev[MORSE[k]] = k;
    const parts = String(code || '').trim().split(/\s+/);
    if (!parts.length || !parts.every(p => p === '/' || /^[.\-]+$/.test(p))) return null;
    return parts.map(p => (p === '/' ? ' ' : (rev[p] || '�'))).join('');
  }
  function caesar(text, shift) {
    shift = ((Math.round(shift) % 26) + 26) % 26;
    return String(text || '').split('').map(ch => {
      const c = ch.charCodeAt(0);
      if (c >= 65 && c <= 90) return String.fromCharCode(65 + (c - 65 + shift) % 26);
      if (c >= 97 && c <= 122) return String.fromCharCode(97 + (c - 97 + shift) % 26);
      return ch;
    }).join('');
  }
  function binEnc(text) {
    return String(text || '').split('').map(ch => ch.charCodeAt(0).toString(2).padStart(8, '0')).join(' ');
  }
  function binDec(code) {
    const parts = String(code || '').trim().split(/\s+/);
    if (!parts.length || !parts.every(p => /^[01]{1,16}$/.test(p))) return null;
    return parts.map(p => String.fromCharCode(parseInt(p, 2))).join('');
  }

  function mortgage(p, annualPct, years) {
    if (!(p > 0) || !(annualPct >= 0) || !(years > 0)) return null;
    const r = annualPct / 100 / 12, n = Math.round(years * 12);
    const m = r === 0 ? p / n : p * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    let bal = p, paid = 0;
    const yearly = [];
    for (let y = 1; y <= years; y++) {
      for (let k = 0; k < 12 && bal > 0; k++) {
        const interest = bal * r;
        const princ = Math.min(bal, m - interest);
        bal -= princ; paid += princ + interest;
      }
      yearly.push([y, Math.max(0, bal)]);
      if (bal <= 0) break;
    }
    return { monthly: m, total: paid, interest: paid - p, yearly: yearly };
  }
  function compound(p, pct, years, nper) {
    if (!(p >= 0) || !(years >= 0)) return null;
    nper = nper || 12;
    const fv = p * Math.pow(1 + pct / 100 / nper, nper * years);
    return { fv: fv, interest: fv - p, doubleYears: pct > 0 ? 72 / pct : null };
  }
  function idealGas(given) {
    // given: {p,v,n,t} SI units, exactly one null
    const R = 8.314462618;
    const keys = ['p', 'v', 'n', 't'].filter(k => given[k] === null || given[k] === undefined);
    if (keys.length !== 1) return null;
    const g = Object.assign({}, given), steps = [];
    const k = keys[0];
    if (k === 'p') { g.p = g.n * R * g.t / g.v; steps.push('p = nRT/V'); }
    else if (k === 'v') { g.v = g.n * R * g.t / g.p; steps.push('V = nRT/p'); }
    else if (k === 'n') { g.n = g.p * g.v / (R * g.t); steps.push('n = pV/RT'); }
    else { g.t = g.p * g.v / (g.n * R); steps.push('T = pV/nR'); }
    if (![g.p, g.v, g.n, g.t].every(x => isFinite(x) && x > 0)) return null;
    return { solved: k, values: g, steps: steps };
  }
  function ohms(given) {
    const keys = ['v', 'i', 'r'].filter(k => given[k] === null || given[k] === undefined);
    if (keys.length !== 1) return null;
    const g = Object.assign({}, given), k = keys[0];
    if (k === 'v') g.v = g.i * g.r;
    else if (k === 'i') { if (!g.r) return null; g.i = g.v / g.r; }
    else { if (!g.i) return null; g.r = g.v / g.i; }
    if (![g.v, g.i, g.r].every(isFinite)) return null;
    return { solved: k, values: g };
  }
  function suvat(given) {
    // given subset of {s,u,v,a,t}; iterate SUVAT equations to closure
    const g = { s: null, u: null, v: null, a: null, t: null };
    for (const k in g) { if (given[k] !== null && given[k] !== undefined && isFinite(given[k])) g[k] = given[k]; }
    const steps = [];
    for (let round = 0; round < 6; round++) {
      let changed = false;
      const set = (k, val, why) => {
        if (g[k] === null && isFinite(val)) { g[k] = val; steps.push(why); changed = true; }
      };
      const { s, u, v, a, t } = g;
      if (v === null && u !== null && a !== null && t !== null) set('v', u + a * t, 'v = u + at');
      if (s === null && u !== null && t !== null && a !== null) set('s', u * t + 0.5 * a * t * t, 's = ut + ½at²');
      if (s === null && v !== null && t !== null && a !== null) set('s', v * t - 0.5 * a * t * t, 's = vt − ½at²');
      if (s === null && u !== null && v !== null && t !== null) set('s', (u + v) / 2 * t, 's = ½(u+v)t');
      if (v === null && u !== null && a !== null && s !== null) {
        const d = u * u + 2 * a * s;
        if (d >= 0) set('v', (u >= 0 ? 1 : -1) * Math.sqrt(d), 'v² = u² + 2as');
      }
      if (u === null && v !== null && a !== null && t !== null) set('u', v - a * t, 'u = v − at');
      if (a === null && v !== null && u !== null && t !== null && t !== 0) set('a', (v - u) / t, 'a = (v−u)/t');
      if (t === null && v !== null && u !== null && a !== null && a !== 0) set('t', (v - u) / a, 't = (v−u)/a');
      if (!changed) break;
    }
    if (Object.values(g).some(x => x === null)) return null;
    return { values: g, steps: steps };
  }

  window.OFFLINE_CALC = {
    normUnit: normUnit, convert: convert, tempConvert: tempConvert,
    isPrime: isPrime, factorize: factorize, gcd: gcd, lcm: lcm,
    solveQuadratic: solveQuadratic, matrix2: matrix2, statsDescribe: statsDescribe,
    romanise: romanise, deromanise: deromanise, morseEnc: morseEnc, morseDec: morseDec,
    caesar: caesar, binEnc: binEnc, binDec: binDec, mortgage: mortgage, compound: compound,
    idealGas: idealGas, ohms: ohms, suvat: suvat
  };
})();
