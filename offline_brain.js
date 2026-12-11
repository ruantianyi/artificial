/* Anthocyan AI 8.1 offline brain: render helpers, rule dispatcher, chat router. */
(function () {
  'use strict';

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function fmtN(x, p) {
    if (x === null || x === undefined || !isFinite(x)) return '—';
    const a = Math.abs(x);
    if (a !== 0 && (a >= 1e12 || a < 1e-6)) return x.toExponential(4);
    return String(Number(x.toPrecision(p || 8)));
  }
  const ICON_FIX = { sigma: 'square-root-variable', cake: 'cake-candles' };
  function card(title, bodyHtml, icon) {
    icon = ICON_FIX[icon] || icon || 'sparkles';
    return '<div class="no-humanize space-y-2">' +
      '<p class="text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1.5 text-xs"><i class="fa-solid fa-' + icon + '"></i> ' + esc(title) + '</p>' +
      '<div class="bg-white/60 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 text-xs leading-relaxed space-y-2">' + bodyHtml + '</div></div>';
  }
  function table(heads, rows) {
    let h = '<div class="overflow-x-auto"><table class="w-full text-xs"><thead><tr>';
    heads.forEach(x => { h += '<th class="text-left font-bold uppercase tracking-wider opacity-70 pb-1 pr-3">' + esc(x) + '</th>'; });
    h += '</tr></thead><tbody>';
    rows.forEach(r => {
      h += '<tr class="border-t border-slate-200 dark:border-slate-800">';
      r.forEach(c => { h += '<td class="py-1 pr-3">' + c + '</td>'; });
      h += '</tr>';
    });
    return h + '</tbody></table></div>';
  }
  function kv(pairs) {
    return pairs.map(p => '<div class="flex justify-between gap-3"><span class="opacity-70">' + esc(p[0]) + '</span><span class="font-mono text-right">' + p[1] + '</span></div>').join('');
  }
  function parseKV(raw) {
    const out = {};
    const re = /([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(-?[\d.]+(?:e-?\d+)?)/g;
    let m;
    while ((m = re.exec(String(raw || '')))) out[m[1].toLowerCase()] = parseFloat(m[2]);
    return out;
  }
  function unitOf(raw, varName, tableArr) {
    const m = String(raw || '').match(new RegExp(varName + '\\s*=\\s*-?[\\d.]+\\s*([a-zA-Z/%²μΩ]+)', 'i'));
    if (!m) return null;
    const u = m[1].toLowerCase();
    for (const [name, f] of tableArr) { if (name.toLowerCase() === u) return f; }
    return null;
  }
  function svgPlot(expr, a, b) {
    try {
      if (typeof window.math === 'undefined') return '';
      const code = window.math.parse(expr);
      const fn = code.compile();
      const N = 140, pts = [];
      let ymin = Infinity, ymax = -Infinity;
      for (let i = 0; i <= N; i++) {
        const x = a + (b - a) * i / N;
        let y;
        try { y = fn.evaluate({ x: x }); } catch (e) { y = NaN; }
        if (typeof y !== 'number' || !isFinite(y)) { pts.push(null); continue; }
        pts.push([x, y]);
        if (y < ymin) ymin = y;
        if (y > ymax) ymax = y;
      }
      if (!isFinite(ymin) || !isFinite(ymax)) return '';
      if (ymax === ymin) { ymax += 1; ymin -= 1; }
      const pad = (ymax - ymin) * 0.12;
      ymin -= pad; ymax += pad;
      const W = 560, H = 200, L = 44, Rr = 12, T = 10, Bo = 26;
      const X = x => L + (x - a) / (b - a) * (W - L - Rr);
      const Y = y => T + (1 - (y - ymin) / (ymax - ymin)) * (H - T - Bo);
      let s = '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" role="img" style="background:rgba(128,128,128,0.06);border-radius:8px">';
      for (let g = 0; g <= 4; g++) {
        const yv = ymin + (ymax - ymin) * g / 4;
        s += '<line x1="' + L + '" y1="' + Y(yv).toFixed(1) + '" x2="' + (W - Rr) + '" y2="' + Y(yv).toFixed(1) + '" stroke="currentColor" opacity="0.12"/>';
        s += '<text x="' + (L - 5) + '" y="' + (Y(yv) + 3).toFixed(1) + '" text-anchor="end" font-size="9" fill="currentColor" opacity="0.6">' + fmtN(yv, 4) + '</text>';
      }
      if (a <= 0 && 0 <= b) s += '<line x1="' + X(0).toFixed(1) + '" y1="' + T + '" x2="' + X(0).toFixed(1) + '" y2="' + (H - Bo) + '" stroke="currentColor" opacity="0.35"/>';
      if (ymin <= 0 && 0 <= ymax) s += '<line x1="' + L + '" y1="' + Y(0).toFixed(1) + '" x2="' + (W - Rr) + '" y2="' + Y(0).toFixed(1) + '" stroke="currentColor" opacity="0.35"/>';
      let d = '', pen = false;
      pts.forEach(p => {
        if (!p) { pen = false; return; }
        d += (pen ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1) + ' ';
        pen = true;
      });
      s += '<path d="' + d + '" fill="none" stroke="#0d9488" stroke-width="2"/>';
      s += '<text x="' + L + '" y="' + (H - 8) + '" font-size="9" fill="currentColor" opacity="0.6">' + fmtN(a, 4) + '</text>';
      s += '<text x="' + (W - Rr) + '" y="' + (H - 8) + '" text-anchor="end" font-size="9" fill="currentColor" opacity="0.6">' + fmtN(b, 4) + '</text>';
      return s + '</svg>';
    } catch (e) { return ''; }
  }

  function matchOfflineRule(input) {
    const rules = window.OFFLINE_RULES || [];
    const norm = String(input || '').toLowerCase().trim();
    const raw = String(input || '');
    for (const rule of rules) {
      try {
        const m = rule.test(norm, raw);
        if (m) return { rule: rule, m: m };
      } catch (e) { /* next rule */ }
    }
    return null;
  }
  function runOfflineRule(hit, input) {
    return hit.rule.run(hit.m, String(input || ''));
  }

  function fmtPlain(text) {
    return '<div class="no-humanize whitespace-pre-wrap bg-white/60 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100 text-xs leading-relaxed">' +
      esc(text).replace(/\n/g, '<br>') + '</div>';
  }
  function banner(kind, html) {
    const color = kind === 'local' ? 'teal' : kind === 'cloud' ? 'indigo' : 'amber';
    return `<div class="no-humanize mb-2 px-3 py-1.5 bg-${color}-500/10 border border-${color}-500/20 text-${color}-600 dark:text-${color}-400 text-[10px] rounded-lg uppercase tracking-wider font-bold">${html}</div>`;
  }

  async function routeChatMessage(text, intent, attachments) {
    /* AI Hub route wins when the user wired one up for chat. */
    if (window.AIHub) {
      try {
        const cred = window.AIHub.resolve('chat');
        if (cred) {
          const out = await window.AIHub.complete('chat', {
            system: 'You are Anthocyan AI, a highly advanced educational assistant. The user may be under 18: stay academic, safe, clean and sophisticated. Use LaTeX ($...$, $$...$$) for equations. Be deep and thorough with no fluff.',
            user: text, attachments: attachments || [], maxTokens: 2048
          });
          if (out && out.trim()) {
            return banner(cred.kind === 'local' ? 'local' : 'cloud', (cred.kind === 'local' ? '⚡ ' : '☁ ') + esc(cred.label)) + fmtPlain(out);
          }
        }
      } catch (e) { /* fall through to legacy engines */ }
    }
    const eng = (typeof aiEngine !== 'undefined') ? aiEngine : 'auto';
    const wantLocal = eng === 'local' || eng === 'auto';
    const wantCloud = eng === 'cloud' || eng === 'auto';
    const hasKey = (typeof apiKey !== 'undefined') && !!apiKey;
    if (wantLocal && typeof runLocalChat === 'function' && window.modelManager) {
      try {
        const out = await runLocalChat(text);
        if (out && out.trim()) return banner('local', '⚡ Local model') + fmtPlain(out);
      } catch (e) {
        if (eng === 'local') {
          const msg = (e && e.message === 'NO_LOCAL_MODEL')
            ? 'No local model downloaded yet. <button onclick="toggleSettings()" class="underline font-semibold">Open Settings → Local AI Models</button>, pick a model, and press Download (sizes shown; tiny models start under 1 GB).'
            : 'Local engine error: ' + esc((e && e.message) || e);
          return banner('local', '⚡ Local model') + fmtPlain('') + '<div class="no-humanize text-xs opacity-80">' + msg + '</div>';
        }
      }
    } else if (eng === 'local') {
      return banner('local', '⚡ Local model') + '<div class="no-humanize text-xs opacity-80">Local engine unavailable in this browser (needs WebGPU + the model download). <button onclick="toggleSettings()" class="underline font-semibold">Open Settings</button> to check.</div>';
    }
    if (wantCloud && hasKey && typeof processQueryOnGemini === 'function') {
      try {
        const out = await processQueryOnGemini(text);
        if (out && out.trim()) {
          const who = (typeof providerDef === 'function' ? providerDef(apiProvider).label : apiProvider) + ' · ' + ((typeof activeModel === 'function' && activeModel()) || 'model');
          return banner('cloud', '☁ ' + esc(who)) + fmtPlain(out);
        }
      } catch (e) { /* fall through to offline */ }
    }
    let prefix = '';
    if (eng === 'cloud' && !hasKey) {
      prefix = banner('warn', 'No API key — add one in Settings for cloud answers. Showing offline result instead.');
    }
    return prefix + window.generateAIResponse(text);
  }

  window.OFFLINE_BRAIN = {
    esc: esc, fmtN: fmtN, card: card, table: table, kv: kv,
    parseKV: parseKV, unitOf: unitOf, svgPlot: svgPlot,
    matchOfflineRule: matchOfflineRule, runOfflineRule: runOfflineRule,
    routeChatMessage: routeChatMessage
  };

  if (!window.__offlineWrapped81 && typeof window.classifyChatIntent === 'function' && typeof window.generateAIResponse === 'function') {
    window.__offlineWrapped81 = true;
    const origClassify = window.classifyChatIntent;
    window.classifyChatIntent = function (input) {
      try {
        const hit = matchOfflineRule(input);
        if (hit) return 'OFFLINE_' + hit.rule.id;
      } catch (e) { /* fall through */ }
      return origClassify(input);
    };
    const origGen = window.generateAIResponse;
    window.generateAIResponse = function (input) {
      try {
        const hit = matchOfflineRule(input);
        if (hit) {
          try {
            const html = runOfflineRule(hit, input);
            if (html) return html;
          } catch (e) { /* fall through to original */ }
        }
      } catch (e) { /* fall through */ }
      return origGen(input);
    };
    window.routeChatMessage = routeChatMessage;
  }
})();
