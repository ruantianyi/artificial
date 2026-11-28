/* Anthocyan AI 8.1 offline rules B: dates, study tools, knowledge lookups, plots, fun. */
(function () {
  'use strict';
  window.OFFLINE_RULES = window.OFFLINE_RULES || [];
  const B = () => window.OFFLINE_BRAIN;
  const M = () => window.OFFLINE_MAKE;
  const W = () => window.OFFLINE_WORDS;
  const R = [];
  const hasMath = () => (typeof window.math !== 'undefined' && window.math.evaluate && window.math.compile);

  R.push({ id: 'COUNTDOWN', test: (norm) => {
    const m = norm.match(/(?:days until|countdown to|how long until)\s+(\d{4}-\d{1,2}-\d{1,2})/);
    if (!m) return null;
    const r = M().countdownTo(m[1]);
    return r ? { r: r } : null;
  }, run: (d) => B().card('Countdown', d.r.past
    ? '<p>' + d.r.date.toDateString() + ' was <b>' + Math.abs(d.r.days) + ' days ago</b>.</p>'
    : '<p><b>' + d.r.days + ' days</b> until ' + d.r.date.toDateString() + '.</p>', 'calendar') });

  R.push({ id: 'DAYS_BETWEEN', test: (norm) => {
    const m = norm.match(/days between\s+(\d{4}-\d{1,2}-\d{1,2})\s+(?:and|to)\s+(\d{4}-\d{1,2}-\d{1,2})/);
    if (!m) return null;
    const n = M().daysBetween(m[1], m[2]);
    return n === null ? null : { n: n, a: m[1], b: m[2] };
  }, run: (d) => B().card('Days between', '<p>' + d.a + ' → ' + d.b + ' = <b>' + d.n + ' days</b> (≈' + B().fmtN(d.n / 7, 4) + ' weeks).</p>', 'calendar') });

  R.push({ id: 'AGE_CALC', test: (norm) => {
    const m = norm.match(/(?:age|how old)(?: if)?(?: born)?\s+(\d{4}-\d{1,2}-\d{1,2})(?:\s+(?:on|at)\s+(\d{4}-\d{1,2}-\d{1,2}))?/);
    if (!m) return null;
    const r = M().ageOn(m[1], m[2] || null);
    return r ? { r: r } : null;
  }, run: (d) => B().card('Age calculator', '<p><b>' + d.r.years + ' years, ' + d.r.months + ' months, ' + d.r.days + ' days</b> old.</p>', 'cake') });

  R.push({ id: 'CALENDAR', test: (norm) => {
    const m = norm.match(/calendar(?:\s+(\d{4})\s+(\d{1,2}))?/);
    if (!m || !/calendar/.test(norm)) return null;
    const now = new Date();
    const r = M().monthCalendar(m[1] ? parseInt(m[1], 10) : now.getFullYear(), m[2] ? parseInt(m[2], 10) : now.getMonth() + 1);
    return r ? { r: r } : null;
  }, run: (d) => {
    const names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const rows = d.r.weeks.map(w => w.map(x => x === null ? '' : String(x)));
    return B().card(names[d.r.month - 1] + ' ' + d.r.year, B().table(['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'], rows), 'calendar');
  } });

  R.push({ id: 'PASSWORD_GEN', test: (norm) => {
    if (!/password|passphrase/.test(norm)) return null;
    const m = norm.match(/(\d{1,2})\s*(?:char|digit|long)/);
    const memorable = /phrase|memorable|words/.test(norm);
    return { len: m ? parseInt(m[1], 10) : 16, memorable: memorable };
  }, run: (d) => {
    let html = '';
    for (let i = 0; i < 3; i++) html += '<p class="font-mono break-all">' + B().esc(M().genPassword(d.len, d.memorable)) + '</p>';
    return B().card(d.memorable ? 'Memorable passphrases' : 'Secure passwords', html + '<p class="text-xs opacity-70">Generated locally — never leaves your browser.</p>', 'key');
  } });

  R.push({ id: 'COIN_FLIP', test: (norm) => {
    const m = norm.match(/flip(?: a)? coin(?:\s+(\d{1,2}))?/);
    return m ? { n: m[1] ? parseInt(m[1], 10) : 1 } : null;
  }, run: (d) => B().card('Coin flip', '<p class="text-xl">' + M().flipCoin(d.n).join(' · ') + '</p>', 'coins') });

  R.push({ id: 'DICE_ROLL', test: (norm) => {
    const m = norm.match(/roll(?: a)?(?: dice| die)?\s*(\d{1,2}d\d{1,4}(?:[+-]\d{1,4})?)?/);
    if (!m || !/roll|dice|d\d/.test(norm)) return null;
    const r = M().rollDice(m[1] || '1d6');
    return r ? { r: r } : null;
  }, run: (d) => B().card('Dice (' + d.r.spec + ')', '<p>Rolls: <b>' + d.r.rolls.join(', ') + '</b></p><p>Total: <b class="text-xl">' + d.r.total + '</b></p>', 'dice') });

  R.push({ id: 'CHOICE', test: (norm, raw) => {
    const m = raw.match(/(?:choose|pick)(?: between)?\s+(.+)/i);
    if (!m) return null;
    const r = M().chooseOne(m[1]);
    return r ? { r: r } : null;
  }, run: (d) => B().card('Decision', '<p>Options: ' + d.r.options.map(B().esc).join(' · ') + '</p><p>Pick: <b class="text-xl">' + B().esc(d.r.pick) + '</b></p>', 'shuffle') });

  R.push({ id: 'TEXT_STATS', test: (norm, raw) => {
    const m = raw.match(/(?:analyze|stats|word count)(?: of|:)?\s+([\s\S]{20,})/i);
    if (!m) return null;
    return { s: M().textStats(m[1]) };
  }, run: (d) => B().card('Text statistics', B().kv([
    ['Words', d.s.words], ['Characters', d.s.chars + ' (' + d.s.charsNoSpace + ' no spaces)'],
    ['Sentences', d.s.sentences], ['Paragraphs', d.s.paragraphs],
    ['Reading time', '~' + Math.max(1, Math.round(d.s.readingMin)) + ' min'],
    ['Top words', d.s.top.map(t => t[0] + '×' + t[1]).join(', ') || '—']]), 'file-lines') });

  R.push({ id: 'MATH_DRILL', test: (norm) => {
    if (!/(quiz me|drill|practice|test me)/.test(norm)) return null;
    let kind = ['multiply', 'fraction', 'percent', 'squares', 'add'][Math.floor(Math.random() * 5)];
    if (/multipl/.test(norm)) kind = 'multiply';
    else if (/fraction/.test(norm)) kind = 'fraction';
    else if (/percent/.test(norm)) kind = 'percent';
    else if (/square/.test(norm)) kind = 'squares';
    else if (/add/.test(norm)) kind = 'add';
    const m = norm.match(/(\d+)\s*(?:questions|problems|q\b)/);
    return { drill: M().genDrill(kind, m ? parseInt(m[1], 10) : 5), kind: kind };
  }, run: (d) => B().card('Arithmetic drill (' + d.kind + ')', d.drill.map((q, i) =>
    '<p>' + (i + 1) + '. ' + B().esc(q.q) + ' <details class="inline"><summary class="inline cursor-pointer text-indigo-500">answer</summary> <b>' + B().esc(String(q.a)) + '</b></details></p>'
  ).join(''), 'graduation-cap') });

  R.push({ id: 'POMODORO', test: (norm, raw) => {
    const m = raw.match(/pomodoro(?: for)?\s*(.*?)(?:\s+(\d+)\s*(?:min|m))?\s*$/i) || norm.match(/study plan(?: for)?\s*(.*)/);
    if (!m && !/pomodoro/.test(norm)) return null;
    const task = (m && m[1] && m[1].trim()) || 'Study session';
    const mins = (m && m[2]) ? parseInt(m[2], 10) : 60;
    return { p: M().pomodoroPlan(task, mins) };
  }, run: (d) => B().card('Pomodoro plan: ' + B().esc(d.p.task),
    B().table(['Block', 'Focus', 'Break'], d.p.blocks.map(b => ['#' + b.n, b.work + ' min', b.rest ? b.rest + ' min' : 'done'])) +
    '<p class="text-xs opacity-70">' + d.p.total + ' minutes total. Work first, then rest.</p>', 'clock') });

  R.push({ id: 'ESSAY_OUTLINE', test: (norm, raw) => {
    const m = raw.match(/outline(?: for| of| on)?\s+(.+)/i);
    if (!m) return null;
    return { steps: M().essayOutline(m[1]) };
  }, run: (d) => B().card('Essay outline', '<ol class="list-decimal ml-5 space-y-1">' + d.steps.map(s => '<li>' + B().esc(s) + '</li>').join('') + '</ol>', 'list-ol') });

  R.push({ id: 'DEFINE_TERM', test: (norm) => {
    const m = norm.match(/^(?:define|definition of|what is|what's|meaning of|explain)\s+(.+?)[?!.\s]*$/);
    if (!m) return null;
    const key = m[1].toLowerCase().trim().replace(/^(a|an|the)\s+/, '').replace(/[\s-]+/g, '_');
    const def = W().GLOSSARY[key] || W().GLOSSARY[m[1].toLowerCase().trim()];
    return def ? { term: m[1].trim(), def: def } : null;
  }, run: (d) => B().card('Definition: ' + B().esc(d.term), '<p>' + B().esc(d.def) + '</p>', 'book') });

  R.push({ id: 'FORMULA_LOOKUP', test: (norm) => {
    const m = norm.match(/formula (?:for|of)\s+(.+)/);
    if (!m) return null;
    const q = m[1].toLowerCase().trim().split(/\s+/);
    let best = null, bestScore = 0;
    W().FORMULAS.forEach(f => {
      const name = f[0].toLowerCase();
      const score = q.filter(w => w.length > 2 && name.includes(w)).length;
      if (score > bestScore) { bestScore = score; best = f; }
    });
    return bestScore > 0 ? { f: best } : null;
  }, run: (d) => B().card(d.f[0], '<p class="text-lg">$' + d.f[1] + '$</p><p class="text-xs opacity-70">' + B().esc(d.f[2]) + '</p>', 'sigma') });

  R.push({ id: 'ELEMENT_LOOKUP', test: (norm) => {
    const m = norm.match(/(?:element|atomic mass of|mass of|about)\s+([a-z0-9]+)\s*$/) || norm.match(/^([a-z]{1,2})\s+element$/);
    if (!m) return null;
    const q = m[1].trim().toLowerCase();
    const el = window.OFFLINE_DATA.ELEMENTS.find(e =>
      e[1].toLowerCase() === q || e[2].toLowerCase() === q || String(e[0]) === q);
    return el ? { el: el } : null;
  }, run: (d) => B().card(d.el[2] + ' (' + d.el[1] + ')', B().kv([
    ['Atomic number', d.el[0]], ['Symbol', d.el[1]], ['Atomic mass', d.el[3] + ' u']]), 'atom') });

  R.push({ id: 'CONSTANT_LOOKUP', test: (norm) => {
    if (/^(physical )?constants?$/.test(norm.trim())) return { all: true };
    const m = norm.match(/(?:value|constant)(?: of)?\s+(.+)/);
    if (!m) return null;
    const q = m[1].toLowerCase().trim();
    const hit = window.OFFLINE_DATA.CONSTANTS.find(c =>
      c[0].toLowerCase().includes(q) || c[1].toLowerCase() === q || q.includes(c[1].toLowerCase()));
    return hit ? { c: hit } : null;
  }, run: (d) => {
    if (d.all) return B().card('Physical constants', B().table(['Constant', 'Value'],
      window.OFFLINE_DATA.CONSTANTS.map(c => [c[0] + ' (' + c[1] + ')', B().fmtN(c[2]) + ' ' + c[3]])), 'flask');
    return B().card(d.c[0], '<p><b>' + B().fmtN(d.c[2]) + ' ' + d.c[3] + '</b> (' + d.c[1] + ')</p>', 'flask');
  } });

  R.push({ id: 'CAPITAL_LOOKUP', test: (norm) => {
    const m = norm.match(/capital of\s+(.+?)[?!.\s]*$/);
    if (!m) return null;
    const key = m[1].toLowerCase().trim().replace(/\s+/g, ' ');
    const caps = W().CAPITALS;
    const hit = caps[key] || caps[key.replace(/\s+/g, '_')];
    return hit ? { country: m[1].trim(), cap: hit } : null;
  }, run: (d) => B().card('Capital', '<p>The capital of <b>' + B().esc(d.country) + '</b> is <b>' + B().esc(d.cap) + '</b>.</p>', 'flag') });

  R.push({ id: 'VOCAB_WORD', test: (norm) => {
    if (!/(word of the day|new word|\bvocab\b|vocabulary)/.test(norm)) return null;
    const v = W().VOCAB[Math.floor(Math.random() * W().VOCAB.length)];
    return { v: v };
  }, run: (d) => B().card('Word of the day', '<p><b>' + d.v[0] + '</b> <i>(' + d.v[1] + ')</i> — ' + B().esc(d.v[2]) + '</p>', 'language') });

  let lastJoke = -1;
  R.push({ id: 'TELL_JOKE', test: (norm) => {
    if (!/\bjoke\b|\bpun\b/.test(norm)) return null;
    const arr = W().JOKES;
    let i = Math.floor(Math.random() * arr.length);
    if (i === lastJoke) i = (i + 1) % arr.length;
    lastJoke = i;
    return { j: arr[i] };
  }, run: (d) => B().card('Joke', '<p>' + B().esc(d.j) + '</p>', 'face-laugh') });

  R.push({ id: 'TELL_RIDDLE', test: (norm) => {
    if (!/\briddle\b/.test(norm)) return null;
    const r = W().RIDDLES[Math.floor(Math.random() * W().RIDDLES.length)];
    return { r: r };
  }, run: (d) => B().card('Riddle', '<p>' + B().esc(d.r[0]) + '</p><details><summary class="cursor-pointer text-indigo-500 text-sm">Reveal answer</summary><p><b>' + B().esc(d.r[1].join(' / ')) + '</b></p></details>', 'puzzle-piece') });

  R.push({ id: 'MOTIVATE', test: (norm) => {
    if (!/(quote|motivat|inspir|wisdom)/.test(norm)) return null;
    const q = W().QUOTES[Math.floor(Math.random() * W().QUOTES.length)];
    return { q: q };
  }, run: (d) => B().card('Quote', '<p class="italic">“' + B().esc(d.q[0]) + '”</p><p class="text-sm opacity-70">— ' + B().esc(d.q[1]) + '</p>', 'quote-left') });

  R.push({ id: 'PLOT_FN', test: (norm, raw) => {
    if (typeof window.math === 'undefined') return null;
    const m = raw.match(/(?:plot|graph)\s+([a-z0-9x\s+\-*/^().]+?)(?:\s+from\s+(-?[\d.]+)\s+to\s+(-?[\d.]+))?\s*$/i);
    if (!m || !/[x()]/.test(m[1])) return null;
    try {
      const code = window.math.parse(m[1].replace(/\^/g, '^'));
      code.compile().evaluate({ x: 0 });
      return { expr: m[1].trim(), a: m[2] !== undefined ? parseFloat(m[2]) : -10, b: m[3] !== undefined ? parseFloat(m[3]) : 10 };
    } catch (e) { return null; }
  }, run: (d) => B().card('Plot: y = ' + B().esc(d.expr), B().svgPlot(d.expr, d.a, d.b), 'chart-line') });

  window.OFFLINE_RULES = window.OFFLINE_RULES.concat(R);
})();
