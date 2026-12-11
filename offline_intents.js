/* Anthocyan offline intent engine: merges intent shards (A/B/C/...) into one
 * matcher and routes them before the legacy engines. Wraps (never breaks)
 * classifyChatIntent and generateAIResponse. Shard files define
 * window.INTENT_SHARD_X = [{ name, patterns: [regexSource...], replies: [...] }]. */
(function () {
  'use strict';

  function collectShards() {
    const out = [];
    const seen = new Set();
    ['A', 'B', 'C', 'D', 'E', 'F'].forEach(k => {
      const arr = window['INTENT_SHARD_' + k];
      if (!Array.isArray(arr)) return;
      arr.forEach(e => {
        if (!e || typeof e.name !== 'string' || seen.has(e.name)) return;
        seen.add(e.name);
        const pats = (Array.isArray(e.patterns) ? e.patterns : []).map(p => {
          try { return new RegExp(p, 'i'); } catch (err) { return null; }
        }).filter(Boolean);
        const replies = (Array.isArray(e.replies) ? e.replies : []).filter(r => typeof r === 'string' && r.trim());
        if (pats.length && replies.length) out.push({ name: e.name, pats: pats, replies: replies });
      });
    });
    return out;
  }

  let TABLE = [];
  function refresh() {
    try { TABLE = collectShards(); } catch (e) { TABLE = []; }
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
    for (const e of TABLE) {
      for (const re of e.pats) {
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
    version: '1.0'
  };
})();
