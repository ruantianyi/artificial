/* Anthocyan offline intent engine: merges intent shards (A/B/C/...) into one
 * matcher and routes them before the legacy engines. Wraps (never breaks)
 * classifyChatIntent and generateAIResponse. Shard files define
 * window.INTENT_SHARD_X = [{ name, patterns: [regexSource...], replies: [...] }]. */
(function () {
  'use strict';

  const compiledCache = new Map();
  // Required literal words at the start of a pattern (up to 3): a pattern
  // can only match input containing all of them, so they form a safe
  // candidate key. Regexes compile lazily on first candidate test, which
  // keeps refresh cheap when deferred shards arrive one by one.
  function splitTop(inner) {
    const parts = [];
    let depth = 0, cur = '';
    for (let i = 0; i < inner.length; i++) {
      const c = inner.charAt(i);
      if (c === '\\') { cur += c + (inner.charAt(i + 1) || ''); i++; continue; }
      if (c === '(') depth++;
      if (c === ')') depth--;
      if (c === '|' && depth === 0) { parts.push(cur); cur = ''; continue; }
      cur += c;
    }
    parts.push(cur);
    return parts;
  }
  function closeParen(s, open) {
    let depth = 0;
    for (let i = open; i < s.length; i++) {
      const c = s.charAt(i);
      if (c === '\\') { i++; continue; }
      if (c === '(') depth++;
      else if (c === ')') { depth--; if (!depth) return i; }
    }
    return -1;
  }
  // All literal word sequences (up to 6 words) a pattern can start with,
  // expanding simple alternation groups. One branch with no words means
  // the pattern has no required literal prefix and must always be scanned.
  function seqBranches(src, budget) {
    const out = [];
    function rec(s, pos, words) {
      if (out.length > 24) return;
      if (words.length >= budget || pos >= s.length) { out.push(words); return; }
      if (s.indexOf('\\b', pos) === pos) { rec(s, pos + 2, words); return; }
      if (s.indexOf('\\s+', pos) === pos || s.indexOf('\\s*', pos) === pos) { rec(s, pos + 3, words); return; }
      if (s.charAt(pos) === ' ') { rec(s, pos + 1, words); return; }
      if (s.charAt(pos) === '^' && pos === 0) { rec(s, pos + 1, words); return; }
      if (s.charAt(pos) === '\\' && /[^A-Za-z]/.test(s.charAt(pos + 1) || '')) { rec(s, pos + 2, words); return; }
      if (s.charAt(pos) === '\\' && /[dw]/.test(s.charAt(pos + 1) || '')) {
        let np = pos + 2;
        if (/[+*?]/.test(s.charAt(np))) np++;
        rec(s, np, words); return;
      }
      if (s.charAt(pos) === '[') {
        const cb = s.indexOf(']', pos);
        if (cb > pos) { let np = cb + 1; if (/[+*?]/.test(s.charAt(np))) np++; rec(s, np, words); return; }
        out.push(words); return;
      }
      if (/["'“”‘’\-\/:;@#$%&]/.test(s.charAt(pos))) { rec(s, pos + 1, words); return; }
      if (s.charAt(pos) === '(') {
        const close = closeParen(s, pos);
        if (close < 0) { out.push(words); return; }
        const q = s.charAt(close + 1);
        const after = close + 1 + ((q === '?' || q === '*' || q === '+') ? 1 : 0);
        const inner = s.slice(pos + 1, close).replace(/^\?:/, '');
        splitTop(inner).forEach(alt => {
          seqBranches(alt, budget - words.length).forEach(ab => rec(s, after, words.concat(ab)));
        });
        if (q === '?' || q === '*') rec(s, after, words);
        return;
      }
      const m = s.slice(pos).match(/^[A-Za-z0-9][A-Za-z0-9'_-]*/);
      if (m) { rec(s, pos + m[0].length, words.concat([m[0].toLowerCase()])); return; }
      out.push(words);
    }
    rec(String(src || ''), 0, []);
    return out;
  }
  function compileEntry(e) {
    if (compiledCache.has(e.name)) return compiledCache.get(e.name);
    const rawPats = (Array.isArray(e.patterns) ? e.patterns : []).filter(p => typeof p === 'string' && p);
    const replies = (Array.isArray(e.replies) ? e.replies : []).filter(r => typeof r === 'string' && r.trim());
    if (!rawPats.length || !replies.length) { compiledCache.set(e.name, null); return null; }
    const keys = [];
    let always = false;
    rawPats.forEach(p => {
      seqBranches(p, 6).forEach(w => {
        if (!w.length) always = true; else keys.push(w.join(' '));
      });
    });
    const entry = { name: e.name, pats: rawPats, compiled: rawPats.map(() => null), replies: replies, keys: Array.from(new Set(keys)), always: always };
    compiledCache.set(e.name, entry);
    return entry;
  }
  function collectShards() {
    const out = [];
    const seen = new Set();
    ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M', 'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z'].forEach(k => {
      const arr = window['INTENT_SHARD_' + k];
      if (!Array.isArray(arr)) return;
      arr.forEach(e => {
        if (!e || typeof e.name !== 'string' || seen.has(e.name)) return;
        seen.add(e.name);
        const entry = compileEntry(e);
        if (entry) out.push(entry);
      });
    });
    return out;
  }

  let TABLE = [];
  let BUCKETS = new Map();
  let ALWAYS = [];
  function refresh() {
    try {
      TABLE = collectShards();
      BUCKETS = new Map(); ALWAYS = [];
      TABLE.forEach((e, idx) => {
        e.idx = idx;
        if (e.always || !e.keys.length) { ALWAYS.push(e); return; }
        e.keys.forEach(k => {
          if (!BUCKETS.has(k)) BUCKETS.set(k, { words: k.split(' '), list: [] });
          BUCKETS.get(k).list.push(e);
        });
      });
    } catch (e) { TABLE = []; BUCKETS = new Map(); ALWAYS = []; }
  }
  refresh();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', refresh);
  } else {
    setTimeout(refresh, 0);
  }
  window.addEventListener('anthocyan:intents-updated', refresh);

  const lastUsed = {};
  function matchIntent(text) {
    const t = String(text || '');
    if (!t.trim()) return null;
    // Candidate set: entries whose first literal word appears in the input,
    // plus entries with no extractable head (always scanned). Sorted by
    // original table order, so first-match precedence is unchanged.
    const lower = t.toLowerCase();
    const cand = new Set(ALWAYS);
    BUCKETS.forEach(b => {
      for (const w of b.words) { if (lower.indexOf(w) === -1) return; }
      b.list.forEach(e => cand.add(e));
    });
    const ordered = Array.from(cand).sort((a, b) => a.idx - b.idx);
    for (const e of ordered) {
      for (let i = 0; i < e.pats.length; i++) {
        let re = e.compiled[i];
        if (re === null) {
          try { re = new RegExp(e.pats[i], 'i'); } catch (err) { re = false; }
          e.compiled[i] = re;
        }
        if (!re) continue;
        let hit = false;
        try { re.lastIndex = 0; hit = re.test(t); } catch (err) { hit = false; }
        if (hit) return e;
      }
    }
    return null;
  }
  function pickReply(e) {
    const n = e.replies.length;
    if (n === 1) return e.replies[0];
    let i = Math.floor(Math.random() * n);
    if (lastUsed[e.name] === i) i = (i + 1) % n;
    lastUsed[e.name] = i;
    return e.replies[i];
  }
  function fillPlaceholders(s) {
    try {
      const now = new Date();
      return String(s)
        .replace(/\{\{TIME\}\}/g, now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }))
        .replace(/\{\{DATE\}\}/g, now.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
    } catch (e) { return s; }
  }

  try {
    if (typeof window.classifyChatIntent === 'function' && !window.__intentsClassifyWrapped) {
      window.__intentsClassifyWrapped = true;
      const prevClassify = window.classifyChatIntent;
      window.classifyChatIntent = function (input) {
        try {
          const hit = matchIntent(input);
          if (hit) return hit.name;
        } catch (e) { /* fall through */ }
        return prevClassify(input);
      };
    }
  } catch (e) { /* ignore */ }

  try {
    if (typeof window.generateAIResponse === 'function' && !window.__intentsGenWrapped) {
      window.__intentsGenWrapped = true;
      const prevGen = window.generateAIResponse;
      window.generateAIResponse = function (input) {
        try {
          const hit = matchIntent(input);
          if (hit) {
            const color = 'text-teal-600 dark:text-teal-400';
            return `<div class="space-y-2 no-humanize"><p class="${color} font-semibold flex items-center gap-1.5 text-xs"><i class="fa-solid fa-wand-magic-sparkles"></i> Anthocyan AI</p><div class="text-xs text-slate-900 dark:text-slate-200 leading-relaxed">${fillPlaceholders(pickReply(hit)).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</div></div>`;
          }
        } catch (e) { /* fall through */ }
        return prevGen(input);
      };
    }
  } catch (e) { /* ignore */ }

  window.OFFLINE_INTENTS = {
    refresh: refresh,
    count: () => TABLE.length,
    match: (t) => { const h = matchIntent(t); return h ? h.name : null; },
    indexStats: () => {
      const byPrefix = {};
      ALWAYS.forEach(e => { const p = e.name.split('_').slice(0, 2).join('_'); byPrefix[p] = (byPrefix[p] || 0) + 1; });
      return { entries: TABLE.length, buckets: BUCKETS.size, always: ALWAYS.length, alwaysByPrefix: byPrefix };
    },
    version: '1.1'
  };
})();
