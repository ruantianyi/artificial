/* Anthocyan AI 8.9 - LLM Sandbox chat for #tab-sandbox.
 * NEW file; load after ai_hub.js (and ideally after sandbox_plus.js).
 * Gates on <html data-app-version="8.9">: inert on every other version.
 * Integrates, never replaces: model list/routes/credentials come from
 * window.AIHub (ai_hub.js), on-device generation from
 * window.modelManager.generateText (8.9 inline manager, streaming), and
 * tool calls from window.OmniToolsRun (the v8.8 agent-tools block).
 * Persists its own prefs/thread; "Save this model to Settings as offline
 * model" writes the SAME keys the Settings UI uses (see saveModelToSettings). */
(function () {
  'use strict';

  var VERSION = '8.9.0';
  var APP_VERSION = '8.9';
  var PREFS_KEY = 'anthocyan_sandbox89_prefs';
  var CHAT_KEY = 'anthocyan_sandbox89_chat';
  var ROUTES_KEY = 'anthocyan_ai_routes';        /* owned by ai_hub.js */
  var KEYS_KEY = 'anthocyan_ai_keys';            /* owned by ai_hub.js */
  var LOCAL_TOGGLE_KEY = 'anthocyan_ai_local_toggle'; /* owned by ai_hub.js */
  var MAX_TOOL_STEPS = 4;
  var MAX_HISTORY_MSGS = 24;
  var CHAT_CAP = 60;
  var DEFAULT_SYSTEM = 'You are Anthocyan AI, a helpful assistant inside the Anthocyan study app. Answer clearly and concisely. Use markdown when it helps.';

  var root = (typeof window !== 'undefined') ? window : globalThis;
  var appVersion = null;
  try {
    if (typeof document !== 'undefined' && document.documentElement) {
      appVersion = document.documentElement.getAttribute('data-app-version');
    }
  } catch (e) { /* headless */ }
  var GATED_ON = !appVersion || appVersion === APP_VERSION; /* Node tests: no document */

  /* ---------- storage (real localStorage when present, memory otherwise) ---------- */
  var memStore = {};
  function defaultStorage() {
    try {
      if (typeof localStorage !== 'undefined' && localStorage) {
        return {
          get: function (k) { try { return localStorage.getItem(k); } catch (e) { return memStore[k] || null; } },
          set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) { memStore[k] = v; } },
          del: function (k) { try { localStorage.removeItem(k); } catch (e) { delete memStore[k]; } }
        };
      }
    } catch (e) { /* fall through */ }
    return {
      get: function (k) { return Object.prototype.hasOwnProperty.call(memStore, k) ? memStore[k] : null; },
      set: function (k, v) { memStore[k] = String(v); },
      del: function (k) { delete memStore[k]; }
    };
  }
  function storageOf(s) { return s && typeof s.get === 'function' ? s : defaultStorage(); }
  function readJSON(storage, key, fb) {
    try {
      var raw = storageOf(storage).get(key);
      if (!raw) return fb;
      var v = JSON.parse(raw);
      return (v === null || v === undefined) ? fb : v;
    } catch (e) { return fb; }
  }
  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function toast(msg) {
    try {
      if (typeof root.showToast === 'function') { root.showToast(msg); return; }
    } catch (e) { /* ignore */ }
  }

  /* ---------- prefs (toggles + temperature + system + chosen model) ---------- */
  function defaultPrefs() {
    return {
      autoPunct: true,     /* Auto-punctuation ON by default */
      formatting: true,    /* rich markdown ON by default */
      tools: true,         /* tool usage ON by default (no-ops without OmniTools) */
      temperature: 0.7,
      system: DEFAULT_SYSTEM,
      modelId: ''          /* AIHub endpoint id, e.g. "key-abc##0" or "local:medium-text" */
    };
  }
  function clampTemp(t) {
    var n = parseFloat(t);
    if (!isFinite(n)) return 0.7;
    return Math.min(2, Math.max(0, Math.round(n * 10) / 10));
  }
  function loadPrefs(storage) {
    var p = readJSON(storage, PREFS_KEY, {});
    var d = defaultPrefs();
    if (!p || typeof p !== 'object') return d;
    return {
      autoPunct: p.autoPunct !== false,
      formatting: p.formatting !== false,
      tools: p.tools !== false,
      temperature: clampTemp(p.temperature === undefined ? d.temperature : p.temperature),
      system: (typeof p.system === 'string' && p.system.trim()) ? p.system : d.system,
      modelId: typeof p.modelId === 'string' ? p.modelId : ''
    };
  }
  function savePrefs(storage, prefs) {
    var p = {
      autoPunct: !!(prefs && prefs.autoPunct),
      formatting: !!(prefs && prefs.formatting),
      tools: !!(prefs && prefs.tools),
      temperature: clampTemp(prefs && prefs.temperature),
      system: String((prefs && prefs.system) || DEFAULT_SYSTEM),
      modelId: String((prefs && prefs.modelId) || '')
    };
    storageOf(storage).set(PREFS_KEY, JSON.stringify(p));
    return p;
  }

  /* ---------- auto-punctuation fixer (never touches fenced code) ---------- */
  var ABBR = ('e.g i.e etc vs dr mr mrs ms prof approx fig no st al').split(' ');
  function fixSegment(seg) {
    if (!seg) return seg;
    var out = seg
      .replace(/[ \t]+([,.;:!?])/g, '$1')              /* "word ." -> "word." */
      .replace(/([.!?])[ \t]{2,}/g, '$1 ')             /* double space after sentence end */
      .replace(/\bi\b/g, 'I');                          /* standalone i -> I */
    out = out.replace(/(^|[.!?]\s+|\n\s*)([a-z])/g, function (m, pre, ch, offset, whole) {
      if (pre && /[.!?]\s+$/.test(pre)) {
        var before = whole.slice(0, offset).replace(/\s+$/, '');
        var wordM = before.match(/([A-Za-z]+(?:\.[A-Za-z]+)*)$/);
        var word = wordM ? wordM[1].toLowerCase() : '';
        if (ABBR.indexOf(word) !== -1) return pre + ch; /* "e.g. the" stays lower */
      }
      return pre + ch.toUpperCase();
    });
    var trailM = out.match(/\s+$/);
    var trail = trailM ? trailM[0] : '';
    var trimmed = trail ? out.slice(0, out.length - trail.length) : out;
    if (trimmed) {
      var last = trimmed.charAt(trimmed.length - 1);
      if (last === ',' || last === ';' || last === ':') trimmed = trimmed.slice(0, -1) + '.';
      else if (/[A-Za-z0-9"'`)\]}]/.test(last)) trimmed += '.';
      out = trimmed + trail;
    }
    return out;
  }
  function fixPunctuation(text) {
    var s = String(text === null || text === undefined ? '' : text);
    if (!s.trim()) return s;
    var parts = s.split(/(```[\s\S]*?(?:```|$))/g);
    return parts.map(function (part) {
      return part.indexOf('```') === 0 ? part : fixSegment(part);
    }).join('');
  }

  /* ---------- rendering: plain vs rich markdown (always escape first) ---------- */
  function plainTextHtml(text) {
    return esc(text).replace(/\n/g, '<br>');
  }
  function inlineMd(escaped) {
    var s = escaped
      .replace(/`([^`\n]+)`/g, '<code class="sb89-code">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^\w])\*([^*\n]+)\*/g, '$1<em>$2</em>')
      .replace(/(^|[^\w])_([^_\n]+)_/g, '$1<em>$2</em>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    return s;
  }
  function markdownLite(text) {
    var src = String(text === null || text === undefined ? '' : text).replace(/\r\n/g, '\n');
    var lines = src.split('\n');
    var html = '', para = [], list = null, inFence = false, fenceBuf = [];
    function flushPara() {
      if (para.length) { html += '<p>' + para.map(inlineMd).join('<br>') + '</p>'; para = []; }
    }
    function closeList() {
      if (list) { html += '</' + list + '>'; list = null; }
    }
    function flushAll() { flushPara(); closeList(); }
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (/^\s*```/.test(line)) {
        if (inFence) { html += '<pre class="sb89-pre"><code>' + esc(fenceBuf.join('\n')) + '</code></pre>'; fenceBuf = []; inFence = false; }
        else { flushAll(); inFence = true; }
        continue;
      }
      if (inFence) { fenceBuf.push(line); continue; }
      var h = line.match(/^(#{1,4})\s+(.*)$/);
      if (h) { flushAll(); var lvl = h[1].length + 2; html += '<h' + lvl + ' class="sb89-h">' + inlineMd(esc(h[2])) + '</h' + lvl + '>'; continue; }
      if (/^\s*(-{3,}|_{3,}|\*{3,})\s*$/.test(line)) { flushAll(); html += '<hr>'; continue; }
      var bq = line.match(/^>\s?(.*)$/);
      if (bq) { flushAll(); html += '<blockquote>' + inlineMd(esc(bq[1])) + '</blockquote>'; continue; }
      var ul = line.match(/^\s*[-*+]\s+(.*)$/);
      var ol = line.match(/^\s*\d+[.)]\s+(.*)$/);
      if (ul || ol) {
        flushPara();
        var want = ul ? 'ul' : 'ol';
        if (list !== want) { closeList(); html += '<' + want + ' class="sb89-list">'; list = want; }
        html += '<li>' + inlineMd(esc((ul || ol)[1])) + '</li>';
        continue;
      }
      if (!line.trim()) { flushAll(); continue; }
      closeList();
      para.push(esc(line));
    }
    if (inFence) html += '<pre class="sb89-pre"><code>' + esc(fenceBuf.join('\n')) + '</code></pre>';
    flushAll();
    return html;
  }
  function renderAssistantText(text, formattingOn) {
    return formattingOn ? markdownLite(text) : plainTextHtml(text);
  }

  /* ---------- streaming helpers ---------- */
  function revealTokens(text) {
    var parts = String(text || '').match(/\s+|[^\s]+/g);
    return parts && parts.length ? parts : [String(text || '')];
  }
  function parseSSEDataLine(line) {
    var s = String(line || '').trim();
    if (s.indexOf('data:') !== 0) return null;
    var data = s.slice(5).trim();
    if (!data || data === '[DONE]') return null;
    try {
      var j = JSON.parse(data);
      var piece = '';
      var ch = j.choices && j.choices[0];
      if (ch && ch.delta && typeof ch.delta.content === 'string') piece = ch.delta.content;
      else if (ch && ch.text) piece = ch.text;
      if (!piece && j.candidates && j.candidates[0] && j.candidates[0].content && j.candidates[0].content.parts) {
        piece = j.candidates[0].content.parts.map(function (p) { return p.text || ''; }).join('');
      }
      return piece || null;
    } catch (e) { return null; }
  }

  /* ---------- provider payload builders (mirror ai_hub.js shapes, add messages+temperature) ---------- */
  function openAIMessages(messages) {
    return messages.map(function (m) {
      return { role: m.role, content: String(m.content || '') };
    });
  }
  function buildCloudRequest(providerDef, rec, endpointModel, messages, temperature) {
    var type = (providerDef && providerDef.type) || 'openai';
    var model = String(endpointModel || (rec && rec.model) || '').trim();
    if (!model) model = { gemini: 'gemini-2.5-flash', openai: 'gpt-4o-mini', anthropic: 'claude-3-5-haiku-20241022' }[rec && rec.provider] || 'default';
    var sys = '';
    var rest = [];
    messages.forEach(function (m) { if (m.role === 'system') sys += (sys ? '\n\n' : '') + m.content; else rest.push(m); });
    if (type === 'gemini') {
      return {
        kind: 'gemini', model: model, stream: false,
        url: 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(rec.key),
        headers: { 'Content-Type': 'application/json' },
        body: {
          contents: rest.map(function (m) { return { role: m.role === 'assistant' ? 'model' : 'user', parts: [{ text: String(m.content || '') }] }; }),
          systemInstruction: { parts: [{ text: sys }] },
          generationConfig: { temperature: temperature, maxOutputTokens: 2048 }
        }
      };
    }
    if (type === 'anthropic') {
      return {
        kind: 'anthropic', model: model, stream: false,
        url: 'https://api.anthropic.com/v1/messages',
        headers: {
          'Content-Type': 'application/json', 'x-api-key': rec.key,
          'anthropic-version': '2023-06-01', 'anthropic-dangerous-direct-browser-access': 'true'
        },
        body: {
          model: model, max_tokens: 2048, temperature: temperature, system: sys,
          messages: rest.map(function (m) { return { role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.content || '') }; })
        }
      };
    }
    var base = rec.provider === 'custom' ? String(rec.endpoint || '').trim().replace(/\/+$/, '') : ((providerDef && providerDef.base) || '');
    var headers = { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + rec.key };
    var extra = (providerDef && providerDef.extraHeaders) || null;
    if (extra) Object.keys(extra).forEach(function (k) { headers[k] = extra[k]; });
    return {
      kind: 'openai', model: model, stream: true, base: base,
      url: base + '/chat/completions', headers: headers,
      body: { model: model, messages: openAIMessages(messages), temperature: temperature, max_tokens: 2048, stream: true }
    };
  }
  function extractNonStreamText(kind, data) {
    if (!data) return '';
    if (kind === 'gemini') {
      var parts = (((data.candidates || [])[0] || {}).content || {}).parts || [];
      return parts.map(function (p) { return p.text || ''; }).join('');
    }
    if (kind === 'anthropic') {
      return (data.content || []).filter(function (b) { return b && b.type === 'text'; }).map(function (b) { return b.text; }).join('\n');
    }
    return String((((data.choices || [])[0] || {}).message || {}).content || '');
  }

  /* ---------- tool protocol (same ```tool fence as the v8.8 agent block) ---------- */
  var TOOL_FENCE_RE = /```tool[ \t]*\r?\n?([\s\S]*?)```/g;
  function parseToolCalls(text) {
    var calls = [], errors = [];
    var re = new RegExp(TOOL_FENCE_RE.source, 'g');
    var m;
    while ((m = re.exec(String(text || '')))) {
      var raw = m[1].trim();
      try {
        var obj = JSON.parse(raw);
        var nm = obj.name || obj.tool;
        if (!nm) { errors.push('tool fence without a name: ' + raw.slice(0, 120)); continue; }
        calls.push({ name: String(nm), args: obj.args || obj.parameters || obj.input || {} });
      } catch (e) {
        errors.push('could not parse tool fence as JSON (' + ((e && e.message) || e) + '): ' + raw.slice(0, 160));
      }
    }
    return { calls: calls, errors: errors };
  }
  function stripToolFences(text) {
    return String(text || '').replace(new RegExp(TOOL_FENCE_RE.source, 'g'), '').trim();
  }
  function knownTools(hubTools) {
    var list = hubTools || root.OmniTools || null;
    if (!list || typeof list.length !== 'number') return [];
    var out = [];
    for (var i = 0; i < list.length; i++) {
      if (list[i] && list[i].name) out.push({ name: String(list[i].name), description: String(list[i].description || '') });
    }
    return out;
  }
  function toolSystemPrompt(tools) {
    if (!tools || !tools.length) return '';
    return '\n\nYou have local tools. Available tools:\n' +
      tools.map(function (t) { return '- ' + t.name + ': ' + t.description; }).join('\n') +
      '\n\nTo use a tool, reply with a fenced block and nothing else in that block:\n' +
      '```tool\n{"name":"search_lessons","args":{"query":"thermodynamics"}}\n```\n' +
      'You may include several tool fences. Tool results will be given back to you as [Tool results]; ' +
      'base your answer on them and do not invent results. When no tool is needed, answer normally without any ```tool fence.';
  }

  /* ---------- endpoints (AIHub is the source of truth) ---------- */
  function hub() {
    try { return (root.AIHub && typeof root.AIHub.listEndpoints === 'function') ? root.AIHub : null; }
    catch (e) { return null; }
  }
  function listEndpointsSafe() {
    var h = hub();
    if (!h) return [];
    try { return h.listEndpoints() || []; } catch (e) { return []; }
  }
  function findEndpoint(id) {
    var eps = listEndpointsSafe();
    for (var i = 0; i < eps.length; i++) if (eps[i].id === id) return eps[i];
    return null;
  }
  function pickInitialEndpoint(prefs) {
    var h = hub();
    var eps = listEndpointsSafe();
    if (!eps.length) return null;
    var tryIds = [];
    if (prefs && prefs.modelId) tryIds.push(prefs.modelId);
    try { var r = h && h.getRoute ? h.getRoute('sandbox') : ''; if (r && r !== 'off') tryIds.push(r); } catch (e) { /* ignore */ }
    var localKey = '';
    try { localKey = defaultStorage().get('omni_local_model') || ''; } catch (e) { /* ignore */ }
    if (localKey) tryIds.push('local:' + localKey);
    for (var i = 0; i < tryIds.length; i++) {
      for (var j = 0; j < eps.length; j++) if (eps[j].id === tryIds[i]) return eps[j];
      for (var k = 0; k < eps.length; k++) if (eps[k].credId === tryIds[i]) return eps[k];
    }
    return eps[0];
  }

  /* ---------- "Save this model to Settings as offline model" ----------
   * Writes ONLY the keys the existing Settings surfaces already read:
   *  - local endpoint:  omni_local_model (Settings #local-model select),
   *                     anthocyan_ai_routes.sandbox = "local:<key>" (AIHub.setRoute),
   *                     anthocyan_ai_local_toggle[<key>] = true (AIHub.setCredentialEnabled)
   *  - cloud endpoint:  anthocyan_ai_keys[cred].models += model (AIHub.saveCloudKeys),
   *                     anthocyan_ai_routes.sandbox = endpoint id (AIHub.setRoute),
   *                     credential enabled, plus legacy omni_api_* mirrors
   *                     (omni_api_key/provider/model_custom/endpoint, as ai_settings.js writes).
   * Returns {ok, message, writes:[storage keys touched]}. No endpoint -> ok:false, no writes. */
  function saveModelToSettings(storage, hubImpl, endpoint) {
    var store = storageOf(storage);
    var h = hubImpl || hub();
    var writes = [];
    function put(k, v) { store.set(k, v); writes.push(k); }
    if (!endpoint || !endpoint.id) {
      return { ok: false, writes: writes, message: 'No model selected. Pick a model above, add an API key in Settings → AI Hub, or download an on-device model first.' };
    }
    if (!h) {
      return { ok: false, writes: writes, message: 'AI Hub is not loaded on this page, so the model cannot be saved to Settings.' };
    }
    if (endpoint.kind === 'local' && endpoint.modelKey) {
      put('omni_local_model', String(endpoint.modelKey));
      try { h.setCredentialEnabled('local:' + endpoint.modelKey, true); writes.push(LOCAL_TOGGLE_KEY); } catch (e) { /* ignore */ }
      try { h.setRoute('sandbox', 'local:' + endpoint.modelKey); writes.push(ROUTES_KEY); } catch (e) { /* ignore */ }
      try {
        if (typeof document !== 'undefined') {
          var sel = document.getElementById('local-model');
          if (sel) sel.value = String(endpoint.modelKey);
        }
      } catch (e) { /* ignore */ }
      return { ok: true, writes: writes, message: 'Saved "' + (endpoint.label || endpoint.modelKey) + '" as your offline model in Settings (sandbox route + on-device model). It is now selectable wherever Settings models are offered.' };
    }
    /* cloud */
    var credId = endpoint.credId || endpoint.id;
    var modelName = String(endpoint.model || '').trim();
    var rec = null;
    try {
      var keys = (typeof h.cloudKeys === 'function') ? h.cloudKeys() : [];
      rec = null;
      for (var i = 0; i < keys.length; i++) if (keys[i].id === credId) rec = keys[i];
      if (rec && modelName) {
        rec.models = Array.isArray(rec.models) ? rec.models.slice() : [];
        if (rec.models.indexOf(modelName) === -1) rec.models.push(modelName);
        if (!rec.model) rec.model = modelName;
        if (typeof h.saveCloudKeys === 'function') h.saveCloudKeys(keys);
        writes.push(KEYS_KEY);
      }
    } catch (e) { /* ignore */ }
    try { h.setCredentialEnabled(credId, true); writes.push(KEYS_KEY); } catch (e) { /* ignore */ }
    try { h.setRoute('sandbox', endpoint.id); writes.push(ROUTES_KEY); } catch (e) { /* ignore */ }
    if (rec) {
      put('omni_api_key', String(rec.key || ''));
      put('omni_api_provider', String(rec.provider || ''));
      if (modelName) put('omni_api_model_custom', modelName);
      if (rec.endpoint) put('omni_api_endpoint', String(rec.endpoint));
    }
    return { ok: true, writes: writes, message: 'Saved "' + (endpoint.label || modelName || endpoint.id) + '" to Settings and routed Sandbox Assist to it. Open Settings → AI Hub to manage it alongside your other models.' };
  }

  /* ---------- chat history persistence ---------- */
  function loadChat(storage) {
    var arr = readJSON(storage, CHAT_KEY, []);
    if (!Array.isArray(arr)) return [];
    return arr.filter(function (m) { return m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string'; })
      .map(function (m) { return { role: m.role, text: m.text.slice(0, 8000) }; })
      .slice(-CHAT_CAP);
  }
  function saveChat(storage, msgs) {
    var clean = (msgs || []).filter(function (m) { return m && (m.role === 'user' || m.role === 'assistant') && typeof m.text === 'string' && m.text.trim(); })
      .map(function (m) { return { role: m.role, text: m.text.slice(0, 8000) }; })
      .slice(-CHAT_CAP);
    storageOf(storage).set(CHAT_KEY, JSON.stringify(clean));
    return clean;
  }
  function buildMessages(prefs, history, toolsOn, toolsList) {
    var sys = String((prefs && prefs.system) || DEFAULT_SYSTEM);
    if (toolsOn) sys += toolSystemPrompt(toolsList || []);
    var msgs = [{ role: 'system', content: sys }];
    (history || []).slice(-MAX_HISTORY_MSGS).forEach(function (m) {
      msgs.push({ role: m.role === 'assistant' ? 'assistant' : 'user', content: String(m.text || '') });
    });
    return msgs;
  }
  var EMPTY_STATE_HINT = 'No AI model is available yet. Add an API key in Settings → AI Hub (any provider works here), or download an on-device model under Settings → Local AI Models, then press Refresh. Your messages stay on this device until a model is connected.';

  /* ---------- transport: cloud (SSE when possible) + local (WebLLM stream) ---------- */
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function aborted(signal) { return !!(signal && signal.aborted); }
  async function revealProgressively(text, onToken, signal) {
    var toks = revealTokens(text);
    for (var i = 0; i < toks.length; i++) {
      if (aborted(signal)) break;
      onToken(toks[i]);
      await sleep(16);
    }
    return text;
  }
  async function completeCloud(endpoint, messages, temperature, onToken, signal) {
    var h = hub();
    if (!h) throw new Error('AI Hub is not loaded on this page.');
    var keys = (typeof h.cloudKeys === 'function') ? h.cloudKeys() : [];
    var rec = null;
    for (var i = 0; i < keys.length; i++) if (keys[i].id === (endpoint.credId || endpoint.id)) rec = keys[i];
    if (!rec || !rec.key) throw new Error('NO_AI');
    var def = (h.PROVIDERS && h.PROVIDERS[rec.provider]) || {};
    var req = buildCloudRequest(def, rec, endpoint.model, messages, temperature);
    if (!req.url || req.url.indexOf('http') !== 0) throw new Error('No endpoint URL configured for this key. Set it in Settings → AI Hub.');
    var fetchImpl = (typeof fetch !== 'undefined') ? fetch : (root.fetch ? root.fetch.bind(root) : null);
    if (!fetchImpl) throw new Error('fetch is unavailable in this browser.');
    var res = await fetchImpl(req.url, { method: 'POST', headers: req.headers, body: JSON.stringify(req.body), signal: signal });
    if (!res.ok) {
      var txt = '';
      try { txt = await res.text(); } catch (e) { /* ignore */ }
      throw new Error('Request failed (' + res.status + '): ' + String(txt || '').slice(0, 200));
    }
    if (req.stream && res.body && typeof res.body.getReader === 'function') {
      var reader = res.body.getReader();
      var decoder = new TextDecoder();
      var buf = '', full = '';
      for (;;) {
        if (aborted(signal)) { try { reader.cancel(); } catch (e) { /* ignore */ } break; }
        var chunk = await reader.read();
        if (chunk.done) break;
        buf += decoder.decode(chunk.value, { stream: true });
        var lines = buf.split('\n');
        buf = lines.pop() || '';
        for (var li = 0; li < lines.length; li++) {
          var piece = parseSSEDataLine(lines[li]);
          if (piece) { full += piece; onToken(piece); }
        }
      }
      if (buf.trim()) { var tail = parseSSEDataLine(buf); if (tail) { full += tail; onToken(tail); } }
      return full;
    }
    var data = await res.json();
    var text = String(extractNonStreamText(req.kind, data) || '').trim();
    if (!text) throw new Error('The model returned an empty response.');
    return revealProgressively(text, onToken, signal);
  }
  async function completeLocal(endpoint, messages, onToken, signal) {
    var mm = root.modelManager;
    if (mm && typeof mm.generateText === 'function' && endpoint.modelKey) {
      var cancelled = function () { return aborted(signal); };
      var out = await mm.generateText(endpoint.modelKey, messages, function (piece) {
        if (!cancelled()) onToken(piece || '');
      });
      return String(out || '');
    }
    /* Fallback (older manager module): route through AIHub's single-turn complete. */
    var h = hub();
    if (!h || typeof h.complete !== 'function') throw new Error('Local engine is only available on the Workspace page (needs WebGPU + a downloaded model).');
    try { h.setRoute('sandbox', endpoint.id); } catch (e) { /* ignore */ }
    var sys = '', userParts = [];
    messages.forEach(function (m) {
      if (m.role === 'system') sys += (sys ? '\n\n' : '') + m.content;
      else userParts.push((m.role === 'assistant' ? 'Assistant' : 'User') + ': ' + m.content);
    });
    var text = await h.complete('sandbox', { system: sys || DEFAULT_SYSTEM, user: userParts.join('\n\n'), maxTokens: 2048 });
    return revealProgressively(String(text || ''), onToken, signal);
  }
  async function completeModel(endpoint, messages, prefs, onToken, signal) {
    var temperature = clampTemp(prefs && prefs.temperature);
    if (endpoint.kind === 'local') return completeLocal(endpoint, messages, onToken, signal);
    return completeCloud(endpoint, messages, temperature, onToken, signal);
  }
  async function runSandboxTool(name, args) {
    if (typeof root.OmniToolsRun === 'function') return root.OmniToolsRun(name, args || {});
    var tools = root.OmniTools || [];
    for (var i = 0; i < tools.length; i++) {
      if (tools[i] && tools[i].name === name && typeof tools[i].run === 'function') {
        var r = await tools[i].run(args || {}, { source: 'sandbox89' });
        return { name: name, ok: true, args: args || {}, result: r };
      }
    }
    return { name: name, ok: false, args: args || {}, error: 'Unknown tool "' + name + '".' };
  }
  function toolResultText(res) {
    if (!res) return '(no result)';
    if (res.ok === false) return 'Error: ' + (res.error || 'tool failed');
    var r = res.result;
    if (r && typeof r.summaryText === 'string') return r.summaryText;
    try { return JSON.stringify(r === undefined ? res : r).slice(0, 2500); }
    catch (e) { return String(r); }
  }

  /* ---------- browser UI (only on 8.9, only inside #tab-sandbox) ---------- */
  var ui = null; /* {prefs, history, busy, abortCtrl, els} */
  var STYLE_TEXT = [
    '#sb89-panel .sb89-thread{max-height:420px;overflow-y:auto}',
    '#sb89-panel .sb89-bubble{border-radius:12px;padding:10px 12px;font-size:13px;line-height:1.55;word-wrap:break-word}',
    '#sb89-panel .sb89-user{background:rgba(99,102,241,.14);border:1px solid rgba(99,102,241,.35);margin-left:auto;max-width:88%}',
    '#sb89-panel .sb89-asst{background:rgba(255,255,255,.7);border:1px solid rgba(148,163,184,.35);max-width:92%}',
    '#sb89-panel .sb89-tool{background:rgba(16,185,129,.08);border:1px solid rgba(16,185,129,.35);max-width:92%;font-size:12px}',
    '#sb89-panel .sb89-err{background:rgba(244,63,94,.08);border:1px solid rgba(244,63,94,.4);color:#e11d48;max-width:92%}',
    '#sb89-panel .sb89-streamingbody{white-space:pre-wrap}',
    '#sb89-panel .sb89-caret{display:inline-block;width:7px;height:13px;background:#6366f1;vertical-align:-2px;margin-left:2px;animation:sb89blink 1s steps(1) infinite}',
    '@keyframes sb89blink{50%{opacity:0}}',
    '#sb89-panel .sb89-pre{background:#0f172a;color:#e2e8f0;border-radius:8px;padding:10px;overflow-x:auto;font-size:12px}',
    '#sb89-panel .sb89-code{background:rgba(100,116,139,.25);border-radius:4px;padding:0 4px;font-size:12px}',
    '#sb89-panel .sb89-list{list-style:disc;padding-left:20px;margin:6px 0}',
    '#sb89-panel .sb89-h{font-weight:700;margin:8px 0 4px}',
    '#sb89-panel p{margin:4px 0}'
  ].join('\n');

  function elOf(id) { try { return document.getElementById(id); } catch (e) { return null; } }
  function renderAssistant(raw) {
    var txt = ui.prefs.autoPunct ? fixPunctuation(raw) : String(raw || '');
    return renderAssistantText(txt, ui.prefs.formatting);
  }
  function scrollThread() {
    var t = ui && ui.els.thread;
    if (t) t.scrollTop = t.scrollHeight;
  }
  function appendUserBubble(text) {
    var wrap = document.createElement('div');
    wrap.className = 'flex w-full';
    var b = document.createElement('div');
    b.className = 'sb89-bubble sb89-user text-slate-800 dark:text-slate-100';
    b.style.whiteSpace = 'pre-wrap';
    b.textContent = text;
    wrap.appendChild(b);
    ui.els.thread.appendChild(wrap);
    scrollThread();
    return wrap;
  }
  function appendAssistantBubble() {
    var wrap = document.createElement('div');
    wrap.className = 'flex w-full';
    var b = document.createElement('div');
    b.className = 'sb89-bubble sb89-asst text-slate-800 dark:text-slate-100';
    var body = document.createElement('div');
    body.className = 'sb89-streamingbody';
    var caret = document.createElement('span');
    caret.className = 'sb89-caret';
    b.appendChild(body);
    b.appendChild(caret);
    wrap.appendChild(b);
    ui.els.thread.appendChild(wrap);
    scrollThread();
    return { wrap: wrap, bubble: b, body: body, caret: caret };
  }
  function appendToolCard(call, res) {
    var wrap = document.createElement('div');
    wrap.className = 'flex w-full';
    var b = document.createElement('div');
    b.className = 'sb89-bubble sb89-tool text-slate-800 dark:text-slate-100';
    var title = document.createElement('div');
    title.style.fontWeight = '700';
    title.textContent = (res && res.ok === false ? '⚠️ Tool failed: ' : '🔧 Tool: ') + call.name +
      (call.args && Object.keys(call.args).length ? '  ' + JSON.stringify(call.args).slice(0, 140) : '');
    var pre = document.createElement('div');
    pre.style.whiteSpace = 'pre-wrap';
    pre.textContent = toolResultText(res).slice(0, 2500);
    b.appendChild(title);
    b.appendChild(pre);
    wrap.appendChild(b);
    ui.els.thread.appendChild(wrap);
    scrollThread();
  }
  function renderThread() {
    if (!ui) return;
    ui.els.thread.innerHTML = '';
    ui.history.forEach(function (m) {
      if (m.role === 'user') appendUserBubble(m.text);
      else {
        var a = appendAssistantBubble();
        a.caret.remove();
        a.body.innerHTML = renderAssistant(m.text);
      }
    });
    scrollThread();
  }
  function setBusy(on) {
    ui.busy = on;
    if (ui.els.sendBtn) ui.els.sendBtn.disabled = on;
    if (ui.els.stopBtn) ui.els.stopBtn.style.display = on ? '' : 'none';
    if (ui.els.input) ui.els.input.placeholder = on ? 'Model is replying… (Esc to stop)' : 'Message the sandbox model… (Enter to send, Shift+Enter for a new line)';
  }
  function persistPrefs() { ui.prefs = savePrefs(defaultStorage(), ui.prefs); }
  function syncToggleLabels() {
    if (!ui) return;
    ui.els.tempVal.textContent = Number(ui.prefs.temperature).toFixed(1);
    ui.els.toolState.textContent = (ui.prefs.tools && knownTools().length)
      ? knownTools().length + ' tools available via OmniTools'
      : (ui.prefs.tools ? 'on — no tools found on this page yet' : 'off — replies never call tools');
  }
  function refreshModels() {
    if (!ui) return;
    var eps = listEndpointsSafe();
    var sel = ui.els.modelSel;
    var keep = sel.value || ui.prefs.modelId || '';
    sel.innerHTML = '';
    if (!eps.length) {
      var o = document.createElement('option');
      o.value = '';
      o.textContent = 'No model available — add a key or download a local model';
      sel.appendChild(o);
      sel.disabled = true;
      ui.els.emptyHint.style.display = '';
      ui.els.saveBtn.disabled = true;
      return;
    }
    sel.disabled = false;
    ui.els.emptyHint.style.display = 'none';
    ui.els.saveBtn.disabled = false;
    eps.forEach(function (ep) {
      var o = document.createElement('option');
      o.value = ep.id;
      o.textContent = ep.label || ep.id;
      sel.appendChild(o);
    });
    var pick = findEndpoint(keep) || pickInitialEndpoint(ui.prefs);
    if (pick) sel.value = pick.id;
  }
  async function sendCurrent() {
    if (!ui || ui.busy) return;
    var text = (ui.els.input.value || '').trim();
    if (!text) return;
    ui.els.input.value = '';
    ui.history.push({ role: 'user', text: text });
    saveChat(defaultStorage(), ui.history);
    appendUserBubble(text);
    var endpoint = findEndpoint(ui.els.modelSel.value) || pickInitialEndpoint(ui.prefs);
    var a = appendAssistantBubble();
    setBusy(true);
    var ctrl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
    ui.abortCtrl = ctrl;
    var signal = ctrl ? ctrl.signal : null;
    var accum = '';
    var toolsList = knownTools();
    var toolsOn = !!(ui.prefs.tools && toolsList.length && (typeof root.OmniToolsRun === 'function' || root.OmniTools));
    try {
      if (!endpoint) {
        a.caret.remove();
        a.bubble.classList.add('sb89-err');
        a.body.textContent = EMPTY_STATE_HINT;
        toast('No AI model available — open Settings → AI Hub to add a key or download a local model.');
        return;
      }
      var messages = buildMessages(ui.prefs, ui.history, toolsOn, toolsList);
      var finalRaw = '';
      for (var step = 0; step <= MAX_TOOL_STEPS; step++) {
        accum = '';
        a.body.textContent = '';
        var wantCancel = function () { return !!(signal && signal.aborted); };
        var raw = await completeModel(endpoint, messages, ui.prefs, function (piece) {
          if (wantCancel()) return;
          accum += piece;
          a.body.textContent = accum;
          scrollThread();
        }, signal);
        if (wantCancel()) { finalRaw = accum || '(stopped)'; break; }
        var parsed = toolsOn ? parseToolCalls(raw) : { calls: [], errors: [] };
        if (!parsed.calls.length && !parsed.errors.length) { finalRaw = toolsOn ? (stripToolFences(raw) || raw) : raw; break; }
        if (step === MAX_TOOL_STEPS) { finalRaw = (stripToolFences(raw) || raw) + '\n\n(Tool step limit reached — showing the last model reply.)'; break; }
        var results = [];
        for (var i = 0; i < parsed.calls.length; i++) {
          var res = null;
          try { res = await runSandboxTool(parsed.calls[i].name, parsed.calls[i].args); }
          catch (e) { res = { name: parsed.calls[i].name, ok: false, error: String((e && e.message) || e) }; }
          appendToolCard(parsed.calls[i], res);
          results.push(res);
        }
        parsed.errors.forEach(function (er) { results.push({ name: '(parse)', ok: false, error: er }); });
        messages.push({ role: 'assistant', content: raw });
        messages.push({
          role: 'user',
          content: '[Tool results — use these, do not invent]\n' + JSON.stringify(results).slice(0, 6000) +
            '\n\nContinue the task. If another tool is needed, reply with another ```tool fence. Otherwise give the final answer now, without any tool fence.'
        });
        a.body.textContent = '…';
      }
      a.caret.remove();
      var finalText = String(finalRaw || '').trim() || '(empty response)';
      a.body.innerHTML = renderAssistant(finalText);
      ui.history.push({ role: 'assistant', text: finalText });
      ui.history = saveChat(defaultStorage(), ui.history);
    } catch (err) {
      a.caret.remove();
      a.bubble.classList.add('sb89-err');
      var msg = (err && err.message) ? err.message : 'Request failed.';
      if (msg === 'NO_AI') msg = EMPTY_STATE_HINT;
      a.body.textContent = (signal && signal.aborted) ? '(stopped) ' + (accum || '') : msg;
      if (accum && !(signal && signal.aborted)) {
        /* keep partial reply visible in thread history */
        ui.history.push({ role: 'assistant', text: accum });
        ui.history = saveChat(defaultStorage(), ui.history);
      }
    } finally {
      ui.abortCtrl = null;
      setBusy(false);
      scrollThread();
      try { ui.els.input.focus(); } catch (e) { /* ignore */ }
    }
  }

  function panelHTML(prefs0) {
    var p0 = prefs0 || defaultPrefs();
    var toggleRow = function (id, label, sub, checked) {
      return '<label class="flex items-start gap-2 cursor-pointer select-none">' +
        '<input type="checkbox" id="' + id + '" class="mt-0.5 accent-indigo-600" ' + (checked ? 'checked' : '') + '>' +
        '<span><span class="block text-xs font-semibold text-slate-800 dark:text-slate-100">' + label + '</span>' +
        '<span class="block text-[10px] text-slate-500 dark:text-slate-400">' + sub + '</span></span></label>';
    };
    return '' +
    '<div class="flex flex-wrap items-start justify-between gap-3">' +
      '<div><h3 class="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">' +
      '<i class="fa-solid fa-comments text-indigo-600 dark:text-indigo-400"></i> LLM Sandbox Chat</h3>' +
      '<p class="text-xs text-slate-600 dark:text-slate-300 mt-1">Full chat with any AI Hub model — cloud keys stream live; downloaded on-device models stream from WebLLM. Nothing here touches the training cards above.</p></div>' +
      '<button id="sb89-clear" type="button" class="px-3 py-1.5 text-[11px] font-bold rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-rose-500 transition">Clear chat</button>' +
    '</div>' +
    '<div class="mt-3 grid grid-cols-1 lg:grid-cols-12 gap-3">' +
      '<div class="lg:col-span-8 space-y-2">' +
        '<label class="block text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400">Model' +
        '<span class="normal-case font-normal"> (from AI Hub — cloud keys + downloaded on-device models)</span></label>' +
        '<div class="flex gap-2">' +
          '<select id="sb89-model" class="flex-grow min-w-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-2 text-xs text-slate-800 dark:text-slate-100"></select>' +
          '<button id="sb89-refresh" type="button" class="px-3 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-bold rounded-lg transition shrink-0">Refresh</button>' +
        '</div>' +
        '<div id="sb89-empty" class="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-xs text-slate-700 dark:text-slate-200" style="display:none">' +
          '<p>' + esc(EMPTY_STATE_HINT) + '</p>' +
          '<button id="sb89-open-settings" type="button" class="mt-2 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-[11px] font-bold rounded-lg transition">Open Settings → AI Hub</button>' +
        '</div>' +
        '<button id="sb89-save-model" type="button" class="w-full py-2 bg-emerald-600/15 hover:bg-emerald-600/30 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-xs font-bold rounded-lg transition">Save this model to Settings as offline model</button>' +
        '<div id="sb89-thread" class="sb89-thread space-y-2 p-2 bg-white/50 dark:bg-slate-950/50 border border-slate-200/60 dark:border-slate-800/60 rounded-xl"></div>' +
        '<div class="flex gap-2 items-end">' +
          '<textarea id="sb89-input" rows="2" placeholder="Message the sandbox model…" class="flex-grow min-w-0 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-800 dark:text-slate-100 placeholder:text-slate-500 resize-y"></textarea>' +
          '<button id="sb89-stop" type="button" style="display:none" class="px-4 py-2.5 bg-rose-600/15 hover:bg-rose-600/30 text-rose-600 dark:text-rose-300 text-xs font-bold rounded-lg border border-rose-500/30 transition shrink-0">Stop</button>' +
          '<button id="sb89-send" type="button" class="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-lg transition shrink-0">Send</button>' +
        '</div>' +
      '</div>' +
      '<div class="lg:col-span-4 space-y-3">' +
        '<div class="p-3 bg-white/60 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3">' +
          toggleRow('sb89-auto-punct', 'Auto-punctuation', 'Capitalises sentences, fixes spacing, adds missing final punctuation (code blocks untouched).', p0.autoPunct) +
          toggleRow('sb89-formatting', 'Formatting (rich markdown)', 'Render headings, lists, code and links. Off shows the raw reply as plain text.', p0.formatting) +
          toggleRow('sb89-tools', 'Tool usage', '<span id="sb89-tool-state">Tools let the model search lessons, explain terms, quiz you and more.</span>', p0.tools) +
        '</div>' +
        '<div class="p-3 bg-white/60 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl space-y-2">' +
          '<label class="block text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400">Temperature ' +
          '<span id="sb89-temp-val" class="font-mono text-slate-800 dark:text-slate-100 normal-case">0.7</span></label>' +
          '<input type="range" id="sb89-temp" min="0" max="2" step="0.1" value="0.7" class="w-full accent-indigo-600">' +
          '<p class="text-[10px] text-slate-500 dark:text-slate-400">0 = focused, 2 = wild. Sent to cloud models; on-device models use their own sampling.</p>' +
          '<label class="block text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 pt-1">System prompt</label>' +
          '<textarea id="sb89-system" rows="4" class="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-2 text-xs text-slate-800 dark:text-slate-100 resize-y"></textarea>' +
        '</div>' +
      '</div>' +
    '</div>';
  }
  function wirePanel(panel, prefs0) {
    ui = {
      prefs: prefs0 || loadPrefs(defaultStorage()),
      history: loadChat(defaultStorage()),
      busy: false,
      abortCtrl: null,
      els: {
        thread: panel.querySelector('#sb89-thread'),
        input: panel.querySelector('#sb89-input'),
        sendBtn: panel.querySelector('#sb89-send'),
        stopBtn: panel.querySelector('#sb89-stop'),
        modelSel: panel.querySelector('#sb89-model'),
        saveBtn: panel.querySelector('#sb89-save-model'),
        emptyHint: panel.querySelector('#sb89-empty'),
        tempVal: panel.querySelector('#sb89-temp-val'),
        toolState: panel.querySelector('#sb89-tool-state')
      }
    };
    var temp = panel.querySelector('#sb89-temp');
    temp.value = String(ui.prefs.temperature);
    panel.querySelector('#sb89-system').value = ui.prefs.system;
    syncToggleLabels();
    refreshModels();
    renderThread();

    ui.els.modelSel.addEventListener('change', function () {
      ui.prefs.modelId = ui.els.modelSel.value;
      persistPrefs();
      var h = hub();
      if (h && ui.prefs.modelId) { try { h.setRoute('sandbox', ui.prefs.modelId); } catch (e) { /* ignore */ } }
    });
    panel.querySelector('#sb89-refresh').addEventListener('click', function () { refreshModels(); syncToggleLabels(); toast('Sandbox model list refreshed.'); });
    ui.els.saveBtn.addEventListener('click', function () {
      var ep = findEndpoint(ui.els.modelSel.value) || pickInitialEndpoint(ui.prefs);
      var res = saveModelToSettings(defaultStorage(), hub(), ep);
      if (res.ok && ep) { ui.prefs.modelId = ep.id; persistPrefs(); }
      toast(res.message);
      refreshModels();
    });
    var os = panel.querySelector('#sb89-open-settings');
    if (os) os.addEventListener('click', function () {
      try { if (typeof root.toggleSettings === 'function') root.toggleSettings(); } catch (e) { /* ignore */ }
    });
    panel.querySelector('#sb89-clear').addEventListener('click', function () {
      if (ui.busy) return;
      ui.history = [];
      saveChat(defaultStorage(), ui.history);
      renderThread();
    });
    panel.querySelector('#sb89-auto-punct').addEventListener('change', function () {
      ui.prefs.autoPunct = !!this.checked; persistPrefs(); renderThread();
    });
    panel.querySelector('#sb89-formatting').addEventListener('change', function () {
      ui.prefs.formatting = !!this.checked; persistPrefs(); renderThread();
    });
    panel.querySelector('#sb89-tools').addEventListener('change', function () {
      ui.prefs.tools = !!this.checked; persistPrefs(); syncToggleLabels();
      toast(ui.prefs.tools ? 'Tool usage on — the model may call local tools; their cards appear here.' : 'Tool usage off — replies are plain chat, no tool calls.');
    });
    temp.addEventListener('input', function () {
      ui.prefs.temperature = clampTemp(parseFloat(temp.value));
      ui.els.tempVal.textContent = Number(ui.prefs.temperature).toFixed(1);
      persistPrefs();
    });
    var sysEl = panel.querySelector('#sb89-system');
    sysEl.addEventListener('change', function () {
      ui.prefs.system = sysEl.value.trim() ? sysEl.value : DEFAULT_SYSTEM;
      sysEl.value = ui.prefs.system;
      persistPrefs();
    });
    ui.els.sendBtn.addEventListener('click', sendCurrent);
    ui.els.stopBtn.addEventListener('click', function () {
      if (ui.abortCtrl) { try { ui.abortCtrl.abort(); } catch (e) { /* ignore */ } }
    });
    ui.els.input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter' && !ev.shiftKey) { ev.preventDefault(); sendCurrent(); }
      else if (ev.key === 'Escape' && ui.busy && ui.abortCtrl) { try { ui.abortCtrl.abort(); } catch (e) { /* ignore */ } }
    });
    try { root.addEventListener('anthocyan:ai-routes', function () { refreshModels(); syncToggleLabels(); }); } catch (e) { /* ignore */ }
  }
  function mount() {
    if (elOf('sb89-panel')) return true;
    var host = elOf('tab-sandbox');
    if (!host) return false;
    if (!elOf('sb89-style')) {
      var st = document.createElement('style');
      st.id = 'sb89-style';
      st.textContent = STYLE_TEXT;
      (document.head || document.documentElement).appendChild(st);
    }
    var panel = document.createElement('section');
    panel.id = 'sb89-panel';
    panel.className = 'lg:col-span-12 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-5 mt-2';
    host.appendChild(panel);
    /* innerHTML is our own static template (user text only ever enters via textContent/value) */
    panel.innerHTML = '';
    var prefs0 = loadPrefs(defaultStorage());
    var tmp = document.createElement('div');
    tmp.innerHTML = panelHTML(prefs0);
    while (tmp.firstChild) panel.appendChild(tmp.firstChild);
    wirePanel(panel, prefs0);
    return true;
  }
  function init() {
    if (!GATED_ON) return;
    if (typeof document === 'undefined') return;
    var tries = 0;
    var attempt = function () {
      try { if (mount()) return; } catch (e) { /* retry below */ }
      tries++;
      if (tries < 40) setTimeout(attempt, 300);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attempt);
    else attempt();
  }

  /* ---------- exports (browser global + Node tests) ---------- */
  var api = {
    version: VERSION,
    gatedOn: GATED_ON,
    appVersion: appVersion,
    PREFS_KEY: PREFS_KEY,
    CHAT_KEY: CHAT_KEY,
    KEYS: { routes: ROUTES_KEY, keys: KEYS_KEY, localToggle: LOCAL_TOGGLE_KEY, localModel: 'omni_local_model' },
    EMPTY_STATE_HINT: EMPTY_STATE_HINT,
    DEFAULT_SYSTEM: DEFAULT_SYSTEM,
    defaultPrefs: defaultPrefs,
    loadPrefs: loadPrefs,
    savePrefs: savePrefs,
    clampTemp: clampTemp,
    fixPunctuation: fixPunctuation,
    markdownLite: markdownLite,
    plainTextHtml: plainTextHtml,
    renderAssistantText: renderAssistantText,
    parseSSEDataLine: parseSSEDataLine,
    revealTokens: revealTokens,
    buildCloudRequest: buildCloudRequest,
    extractNonStreamText: extractNonStreamText,
    parseToolCalls: parseToolCalls,
    stripToolFences: stripToolFences,
    toolSystemPrompt: toolSystemPrompt,
    knownTools: knownTools,
    saveModelToSettings: saveModelToSettings,
    loadChat: loadChat,
    saveChat: saveChat,
    buildMessages: buildMessages,
    pickInitialEndpoint: pickInitialEndpoint,
    mount: function () { return GATED_ON ? mount() : false; },
    refresh: function () { refreshModels(); syncToggleLabels(); renderThread(); },
    state: function () { return ui ? { prefs: ui.prefs, history: ui.history.slice(), busy: ui.busy } : null; }
  };
  try { root.Sandbox89 = api; } catch (e) { /* ignore */ }
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  init();
})();
