/* Anthocyan AI 8.1 superior humanizer engine + rephrase modes. Wraps (never breaks) originals. */
(function () {
  'use strict';
  const D = () => window.HUMANIZER_DATA;
  const SENT_RE = /(?:[^.!?]|\.(?=\d))+[.!?]+/g;

  function splitSents(para) {
    return (String(para || '').match(SENT_RE) || [para]).map(s => s.trim()).filter(Boolean);
  }
  function cap(s) {
    const i = s.search(/[A-Za-z]/);
    return i < 0 ? s : s.slice(0, i) + s[i].toUpperCase() + s.slice(i + 1);
  }
  function lowerFirst(s) {
    const m = s.match(/^([A-Za-z]+)/);
    if (!m) return s;
    const w = m[1];
    if (w === 'I' || /^[A-Z]{2,}$/.test(w)) return s;
    return w.charAt(0).toLowerCase() + w.slice(1) + s.slice(w.length);
  }
  function applyMap(text, map, p) {
    const keys = Object.keys(map).sort((a, b) => b.length - a.length);
    for (const k of keys) {
      if (Math.random() > p) continue;
      const re = new RegExp('\\b' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'gi');
      text = text.replace(re, (m) => {
        const r = map[k];
        return /^[A-Z]/.test(m) ? cap(r) : r;
      });
    }
    return text;
  }
  function deTell(text, p) { return applyMap(text, D().TELLS, p === undefined ? 0.95 : p); }

  function contractions(text, dir) {
    for (const [full, short] of D().CONTRACTIONS) {
      const from = dir === 'short' ? full : short;
      const to = dir === 'short' ? short : full;
      const re = new RegExp('\\b' + from.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'gi');
      text = text.replace(re, (m) => (/^[A-Z]/.test(m) ? cap(to) : to));
    }
    return text;
  }
  function fillerCut(text) {
    for (const rule of D().FILLERS) {
      const idx = rule.indexOf('|');
      const pat = rule.slice(0, idx), rep = rule.slice(idx + 1);
      text = text.replace(new RegExp('\\b' + pat.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), rep);
    }
    return text;
  }
  function cleanup(text) {
    return text.replace(/\s+/g, ' ').replace(/\s,/g, ',').replace(/\s\./g, '.')
      .replace(/,,+/g, ',').replace(/\.\.+/g, '.').replace(/\s+([!?;:])/g, '$1')
      .replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').trim();
  }
  function burstify(sentences, intensity) {
    const out = [];
    let i = 0;
    while (i < sentences.length) {
      const cur = sentences[i], nxt = sentences[i + 1];
      const cw = cur.split(/\s+/).length;
      if (nxt && cw < 9 && Math.random() < 0.5 * intensity) {
        const joint = Math.random() < 0.5 ? ', and ' : '; ';
        out.push(cleanup(cur.replace(/[.!?]+$/, '') + joint + lowerFirst(nxt)));
        i += 2;
        continue;
      }
      if (cw > 30 && Math.random() < 0.6 * intensity) {
        const m = cur.match(/^(.{60,}?)\s+(and|but|because|since|while|which|who|where)\s+(.{15,})$/i);
        if (m) {
          out.push(cleanup(m[1] + '.'));
          out.push(cap(cleanup(m[2] + ' ' + m[3])));
          i++;
          continue;
        }
      }
      out.push(cur);
      i++;
    }
    return out;
  }
  function hookify(sentences, style, p, paraIdx) {
    const pool = (D().TRANSITIONS[style] || D().TRANSITIONS.casual);
    const used = {};
    return sentences.map((s, si) => {
      if (Math.random() > p) return s;
      const low = s.toLowerCase();
      for (const arr of Object.values(D().TRANSITIONS)) {
        for (const t of arr) { if (low.startsWith(t.trim().toLowerCase().split(' ')[0] + ' ') && low.length < 400) { /* fallthrough check below */ } }
      }
      const first = (low.match(/^[a-z']+/) || [''])[0];
      const taken = ['you', 'honestly', 'frankly', 'essentially', 'furthermore', 'consequently', 'moreover', 'however', 'meanwhile', 'specifically', 'picture', 'consider', 'meanwhile', 'softly', 'without'];
      if (taken.includes(first)) return s;
      let h = pool[Math.floor(Math.random() * pool.length)];
      if (used[h]) return s;
      used[h] = true;
      if (paraIdx > 0 && si === 0 && Math.random() < 0.5) return s;
      return h + lowerFirst(s);
    });
  }

  const CONFIDENT = { might: 'will', perhaps: 'clearly', possibly: 'likely', 'could be': 'is', seems: 'is', 'might be': 'is', maybe: 'certainly', fairly: '', quite: '', rather: '' };
  const PIPES = {
    casual: { tell: 1, syn: 0.22, contract: 'short', burst: 0.5, trans: 'casual', hookP: 0.14 },
    academic: { tell: 1, syn: 0.12, contract: 'full', burst: 0.15, trans: 'academic', hookP: 0.1 },
    creative: { tell: 1, syn: 0.35, contract: null, burst: 0.7, trans: 'creative', hookP: 0.16 },
    lyrical: { tell: 1, syn: 0.3, contract: null, burst: 0.6, trans: 'lyrical', hookP: 0.14 },
    formal: { tell: 1, syn: 0.1, contract: 'full', formalize: 1, burst: 0.1, trans: 'formal', hookP: 0.08 },
    concise: { tell: 1, syn: 0.08, contract: null, filler: 1, burst: 0.3, trans: 'concise', hookP: 0.06 },
    persuasive: { tell: 1, syn: 0.2, contract: 'short', confident: 1, burst: 0.4, trans: 'persuasive', hookP: 0.15 },
    journalistic: { tell: 1, syn: 0.12, contract: null, burst: 0.35, trans: 'journalistic', hookP: 0.12 },
    technical: { tell: 1, syn: 0.05, contract: 'full', burst: 0.05, trans: 'technical', hookP: 0.05 },
    vivid: { tell: 1, syn: 0.4, contract: null, burst: 0.8, trans: 'creative', hookP: 0.16 }
  };
  function runPipeline(text, pipe) {
    let paras = String(text || '').split(/\n+/).map(s => s.trim()).filter(Boolean);
    if (pipe.tell) paras = paras.map(p => deTell(p, pipe.tell === 1 ? 0.95 : 0.6));
    if (pipe.filler) paras = paras.map(fillerCut);
    if (pipe.formalize) paras = paras.map(p => applyMap(p, D().FORMALIZE, 0.9));
    if (pipe.confident) paras = paras.map(p => applyMap(p, CONFIDENT, 0.8));
    paras = paras.map(p => applyMap(p, D().SYN, pipe.syn || 0));
    if (pipe.contract) paras = paras.map(p => contractions(p, pipe.contract));
    paras = paras.map(p => burstify(splitSents(p), pipe.burst || 0));
    paras = paras.map((ss, i) => hookify(ss, pipe.trans, pipe.hookP || 0, i).map(cap).join(' '));
    return paras.map(cleanup).filter(Boolean).join('\n\n');
  }
  function run(text, style) {
    const pipe = PIPES[style] || PIPES.casual;
    return runPipeline(text, pipe);
  }

  function countTells(text) {
    const low = ' ' + String(text || '').toLowerCase() + ' ';
    let n = 0;
    for (const k of Object.keys(D().TELLS)) {
      const re = new RegExp('\\b' + k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'g');
      const m = low.match(re);
      if (m) n += m.length;
    }
    return n;
  }
  function humanScore(original, rewritten) {
    try {
      const sents = splitSents(rewritten);
      const lens = sents.map(s => s.split(/\s+/).length).filter(n => n > 0);
      const mean = lens.reduce((a, b) => a + b, 0) / Math.max(1, lens.length);
      const variance = lens.reduce((a, b) => a + (b - mean) * (b - mean), 0) / Math.max(1, lens.length);
      const burst = mean ? Math.sqrt(variance) / mean : 0;
      const words = String(rewritten || '').toLowerCase().match(/[a-z']+/g) || [];
      const diversity = words.length ? (new Set(words).size / words.length) : 0;
      const tells = countTells(rewritten);
      const tellDensity = words.length ? tells / words.length : 0;
      let score = 0;
      score += Math.max(0, 30 - Math.abs(burst - 0.6) * 40);
      score += Math.max(0, Math.min(25, (diversity - 0.3) * 100));
      score += Math.max(0, 25 - tellDensity * 900);
      score += (mean >= 10 && mean <= 26) ? 20 : Math.max(0, 20 - Math.abs(mean - 18));
      score = Math.max(2, Math.min(99, Math.round(score)));
      const label = score >= 85 ? 'Human' : score >= 65 ? 'Natural' : score >= 40 ? 'Mixed' : 'Robotic';
      const removed = Math.max(0, countTells(original) - tells);
      return { score: score, label: label, removed: removed };
    } catch (e) { return { score: 50, label: 'Mixed', removed: 0 }; }
  }

  const MODES = {
    fluency(text) {
      let t = String(text || '');
      t = t.replace(/([a-zA-Z]+)\s+\1\b/g, '$1');
      t = t.replace(/([.!?])\s*([a-z])/g, (m, p, c) => p + ' ' + c.toUpperCase());
      t = cleanup(t);
      return t.charAt(0).toUpperCase() + t.slice(1);
    },
    shorten(text) {
      let t = fillerCut(String(text || ''));
      t = t.replace(/\([^()]{0,60}\)/g, '');
      return cleanup(t);
    },
    expand(text) {
      let t = contractions(String(text || ''), 'full');
      t = t.replace(/\be\.g\./gi, 'for example,').replace(/\bi\.e\./gi, 'that is,')
        .replace(/&/g, 'and').replace(/\bw\/\b/g, 'with').replace(/\bw\/o\b/g, 'without');
      const paras = t.split(/\n+/).map(s => s.trim()).filter(Boolean);
      const conn = ['In other words, ', 'To put it another way, ', 'What this means is that '];
      return paras.map((p, i) => (i > 0 && Math.random() < 0.5 ? conn[i % conn.length] + lowerFirst(p) : p)).map(cleanup).join('\n\n');
    },
    formal(text) {
      let t = applyMap(String(text || ''), D().FORMALIZE, 0.95);
      t = contractions(t, 'full');
      return cleanup(t);
    },
    simple(text) {
      let t = applyMap(String(text || ''), D().SIMPLIFY, 0.9);
      const sents = splitSents(t);
      const out = [];
      for (const s of sents) {
        if (s.split(/\s+/).length > 26) {
          const m = s.match(/^(.{40,}?)\s+(and|but|because|so|then)\s+(.{15,})$/i);
          if (m) { out.push(cleanup(m[1] + '.')); out.push(cap(cleanup(m[2] + ' ' + m[3]))); continue; }
        }
        out.push(s);
      }
      return cleanup(out.join(' '));
    }
  };

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }
  function decorateOutput() {
    const outEl = document.getElementById('humanizer-output');
    const inEl = document.getElementById('humanizer-input');
    if (!outEl || !inEl) return;
    const orig = inEl.value || '';
    const made = outEl.innerText || '';
    if (!orig.trim() || !made.trim() || made.includes('Humanized prose')) return;
    const sc = humanScore(orig, made);
    const color = sc.score >= 85 ? 'emerald' : sc.score >= 65 ? 'teal' : sc.score >= 40 ? 'amber' : 'rose';
    const copyBtn = outEl.parentElement ? outEl.parentElement.querySelector('button[onclick="copyHumanizedToClipboard()"]') : null;
    if (copyBtn && copyBtn.parentElement && !document.getElementById('human-score-badge')) {
      copyBtn.parentElement.insertAdjacentHTML('afterbegin',
        '<span id="human-score-badge" class="text-xs font-bold text-' + color + '-600 dark:text-' + color + '-400 bg-' + color + '-500/10 border border-' + color + '-500/20 px-3 py-1.5 rounded-lg">Human score ' + sc.score + ' · ' + sc.label + (sc.removed ? ' · ' + sc.removed + ' AI-tells removed' : '') + '</span>');
    } else {
      const old = document.getElementById('human-score-badge');
      if (old) old.outerHTML = '<span id="human-score-badge" class="text-xs font-bold text-' + color + '-600 dark:text-' + color + '-400 bg-' + color + '-500/10 border border-' + color + '-500/20 px-3 py-1.5 rounded-lg">Human score ' + sc.score + ' · ' + sc.label + (sc.removed ? ' · ' + sc.removed + ' AI-tells removed' : '') + '</span>';
    }
    let cmp = document.getElementById('humanize-compare');
    if (!cmp) {
      cmp = document.createElement('details');
      cmp.id = 'humanize-compare';
      cmp.className = 'text-xs text-slate-700 dark:text-slate-200 mt-2';
      outEl.insertAdjacentElement('afterend', cmp);
    }
    cmp.innerHTML = '<summary class="cursor-pointer font-semibold">Compare with original</summary><p class="whitespace-pre-wrap opacity-80 mt-1">' + esc(orig.slice(0, 3000)) + '</p>';
  }

  window.HUMANIZER = { run: run, runPipeline: runPipeline, score: humanScore, modes: MODES, decorate: decorateOutput, countTells: countTells };

  if (!window.__humanizerWrapped81 && typeof window.humanizeText === 'function') {
    window.__humanizerWrapped81 = true;
    const origHumanize = window.humanizeText;
    window.humanizeText = function (text, style, allowHooks) {
      try {
        if (!text || String(text).length < 2) return origHumanize(text, style, allowHooks);
        return run(text, style || 'casual');
      } catch (e) {
        try { return origHumanize(text, style, allowHooks); } catch (e2) { return text; }
      }
    };
    if (typeof window.runHumanizerUI === 'function') {
      const origUI = window.runHumanizerUI;
      window.runHumanizerUI = async function () {
        const modeSel = document.getElementById('rephrase-mode');
        const mode = modeSel ? modeSel.value : 'humanize';
        if (mode && mode !== 'humanize' && MODES[mode]) {
          const inputVal = (document.getElementById('humanizer-input') || {}).value || '';
          if (!inputVal.trim()) {
            if (typeof showToast === 'function') showToast('Please enter text inside the input box.');
            return;
          }
          const outputEl = document.getElementById('humanizer-output');
          const result = MODES[mode](deTell(inputVal));
          if (outputEl) {
            outputEl.innerHTML = '<div class="text-slate-900 dark:text-slate-300 whitespace-pre-wrap">' + esc(result) + '</div>';
            if (typeof saveGeneratedDocument === 'function') {
              try { saveGeneratedDocument('Rephrased [' + mode + '] - ' + inputVal.substring(0, 30), outputEl.innerHTML, 'Rephrase'); } catch (e) { /* ignore */ }
            }
          }
          if (typeof showToast === 'function') showToast('Text rephrased (' + mode + ')!');
          try { decorateOutput(); } catch (e) { /* ignore */ }
          return;
        }
        await origUI();
        try { decorateOutput(); } catch (e) { /* ignore */ }
      };
    }
  }
})();
