/* Anthocyan AI 8.1 offline generators: passwords, drills, dates, text stats, calendars, choices. */
(function () {
  'use strict';
  function rand(n) {
    if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
      const a = new Uint32Array(1);
      crypto.getRandomValues(a);
      return a[0] % n;
    }
    return Math.floor(Math.random() * n);
  }
  function pick(arr) { return arr[rand(arr.length)]; }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = rand(i + 1);
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  const MEM_WORDS = ['amber', 'bison', 'cinder', 'drift', 'ember', 'fjord', 'glacier', 'harbor', 'island', 'jungle', 'kayak', 'lagoon', 'meadow', 'north', 'ocean', 'prairie', 'quartz', 'river', 'summit', 'tundra', 'unity', 'valley', 'willow', 'xenon', 'yacht', 'zephyr', 'acorn', 'birch', 'clover', 'dune', 'elm', 'fern'];
  function genPassword(len, memorable) {
    len = Math.max(4, Math.min(64, Math.round(len) || 16));
    if (memorable) {
      const words = [];
      for (let i = 0; i < 4; i++) words.push(pick(MEM_WORDS));
      return words.join('-') + '-' + (10 + rand(90));
    }
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%&*?';
    let out = '';
    for (let i = 0; i < len; i++) out += chars[rand(chars.length)];
    return out;
  }
  function flipCoin(n) {
    n = Math.max(1, Math.min(20, Math.round(n) || 1));
    const out = [];
    for (let i = 0; i < n; i++) out.push(Math.random() < 0.5 ? 'Heads' : 'Tails');
    return out;
  }
  function rollDice(spec) {
    const m = String(spec || '1d6').trim().match(/^(\d{1,2})d(\d{1,4})([+-]\d{1,4})?$/i);
    if (!m) return null;
    const n = Math.min(50, Math.max(1, parseInt(m[1], 10)));
    const sides = Math.min(1000, Math.max(2, parseInt(m[2], 10)));
    const mod = m[3] ? parseInt(m[3], 10) : 0;
    const rolls = [];
    for (let i = 0; i < n; i++) rolls.push(1 + rand(sides));
    return { rolls: rolls, mod: mod, total: rolls.reduce((s, x) => s + x, 0) + mod, spec: n + 'd' + sides + (mod ? (mod > 0 ? '+' + mod : mod) : '') };
  }
  function chooseOne(options) {
    const opts = String(options || '').split(/,| or /i).map(s => s.trim()).filter(Boolean);
    if (opts.length < 2) return null;
    return { options: opts, pick: pick(opts) };
  }

  function parseDate(s) {
    const m = String(s || '').trim().match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (!m) return null;
    const d = new Date(parseInt(m[1], 10), parseInt(m[2], 10) - 1, parseInt(m[3], 10));
    return isNaN(d.getTime()) ? null : d;
  }
  function daysBetween(a, b) {
    const d1 = parseDate(a), d2 = parseDate(b);
    if (!d1 || !d2) return null;
    return Math.round((d2 - d1) / 86400000);
  }
  function countdownTo(dateStr) {
    const d = parseDate(dateStr);
    if (!d) return null;
    const ms = d.getTime() - Date.now();
    const days = Math.floor(ms / 86400000);
    return { days: days, past: ms < 0, date: d };
  }
  function ageOn(bornStr, onStr) {
    const b = parseDate(bornStr);
    if (!b) return null;
    const o = onStr ? parseDate(onStr) : new Date();
    if (!o || o < b) return null;
    let y = o.getFullYear() - b.getFullYear();
    let m = o.getMonth() - b.getMonth();
    let d = o.getDate() - b.getDate();
    if (d < 0) { m--; d += new Date(o.getFullYear(), o.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    return { years: y, months: m, days: d };
  }
  function monthCalendar(y, m) {
    y = Math.round(y); m = Math.round(m);
    if (!(y >= 1900 && y <= 2100) || !(m >= 1 && m <= 12)) return null;
    const first = new Date(y, m - 1, 1).getDay();
    const dim = new Date(y, m, 0).getDate();
    const weeks = [];
    let week = [null, null, null, null, null, null, null];
    let dow = first;
    for (let d = 1; d <= dim; d++) {
      week[dow] = d;
      dow++;
      if (dow === 7) { weeks.push(week); week = [null, null, null, null, null, null, null]; dow = 0; }
    }
    if (week.some(x => x !== null)) weeks.push(week);
    return { year: y, month: m, weeks: weeks };
  }

  function textStats(text) {
    const t = String(text || '');
    const chars = t.length;
    const charsNoSpace = t.replace(/\s/g, '').length;
    const words = (t.toLowerCase().match(/[a-z0-9'’\-]+/g) || []);
    const sentences = (t.match(/[^.!?]+[.!?]+/g) || []).length;
    const paragraphs = t.split(/\n+/).filter(s => s.trim()).length;
    const freq = {};
    words.forEach(w => { if (w.length > 2) freq[w] = (freq[w] || 0) + 1; });
    const top = Object.keys(freq).sort((a, b) => freq[b] - freq[a]).slice(0, 5).map(w => [w, freq[w]]);
    return { words: words.length, chars: chars, charsNoSpace: charsNoSpace, sentences: sentences, paragraphs: paragraphs, readingMin: words.length / 200, top: top };
  }

  function genDrill(kind, n) {
    n = Math.max(3, Math.min(10, Math.round(n) || 5));
    const out = [];
    const ri = (a, b) => a + rand(b - a + 1);
    for (let i = 0; i < n; i++) {
      if (kind === 'multiply') {
        const a = ri(2, 12), b = ri(2, 12);
        out.push({ q: a + ' × ' + b + ' = ?', a: a * b });
      } else if (kind === 'fraction') {
        const d = ri(2, 9), k = ri(1, 9);
        out.push({ q: 'Simplify ' + (d * k) + '/' + d + ' to lowest terms.', a: k + '/1 = ' + k });
      } else if (kind === 'percent') {
        const p = [10, 15, 20, 25, 50, 75][ri(0, 5)], v = ri(2, 40) * 10;
        out.push({ q: 'What is ' + p + '% of ' + v + '?', a: v * p / 100 });
      } else if (kind === 'squares') {
        const a = ri(2, 25);
        out.push({ q: a + '² = ?', a: a * a });
      } else {
        const a = ri(1, 50), b = ri(1, 50);
        out.push({ q: a + ' + ' + b + ' = ?', a: a + b });
      }
    }
    return out;
  }

  function pomodoroPlan(task, mins) {
    mins = Math.max(15, Math.min(480, Math.round(mins) || 60));
    const blocks = [];
    let left = mins, n = 0;
    while (left > 0) {
      n++;
      const work = Math.min(25, left);
      blocks.push({ n: n, work: work, rest: (left - work > 0) ? (n % 4 === 0 ? 15 : 5) : 0 });
      left -= work;
    }
    return { task: task, total: mins, blocks: blocks };
  }

  function essayOutline(topic) {
    const t = String(topic || 'your topic').trim();
    return [
      'Hook + thesis: state your position on ' + t + ' in one arguable sentence.',
      'Background: define key terms and why ' + t + ' matters now.',
      'Argument 1: strongest evidence with a concrete example.',
      'Argument 2: second pillar with data or expert support.',
      'Counterargument + rebuttal: steelman the opposition, then answer it.',
      'Conclusion: restate thesis in light of evidence; end with implications.'
    ];
  }

  window.OFFLINE_MAKE = {
    rand: rand, pick: pick, shuffle: shuffle, genPassword: genPassword,
    flipCoin: flipCoin, rollDice: rollDice, chooseOne: chooseOne,
    parseDate: parseDate, daysBetween: daysBetween, countdownTo: countdownTo,
    ageOn: ageOn, monthCalendar: monthCalendar, textStats: textStats,
    genDrill: genDrill, pomodoroPlan: pomodoroPlan, essayOutline: essayOutline
  };
})();
