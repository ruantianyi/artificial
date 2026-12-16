/* Anthocyan AI Hub: one credential store + per-feature model routing for the whole
 * site. Cloud keys and downloaded local models are registered once and can be
 * used by any AI feature; each feature picks its own credential (or off).
 * AI UI stays hidden (non-intrusive) wherever no route resolves. */
(function () {
  'use strict';

  const KEYS_KEY = 'anthocyan_ai_keys';
  const ROUTES_KEY = 'anthocyan_ai_routes';
  const LOCAL_TOGGLE_KEY = 'anthocyan_ai_local_toggle';
  const PERSONAL_KEY = 'anthocyan_personal';
  const UI_PATCH_KEY = 'anthocyan_ui_patch';
  const FORM_URL = 'https://forms.gle/UQoUdVZFrzYK3BBj8';

  const FEATURES = [
    { id: 'chat', name: 'Study chat', desc: 'Cloud/local answers inside the workspace chat.' },
    { id: 'rephrase', name: 'AI rephraser', desc: 'AI polish pass in the Rephraser (humanize off only).' },
    { id: 'compose', name: 'Compose assist', desc: 'Outlines and spin-ups for the Compose engine.' },
    { id: 'solver', name: 'Solver explain', desc: 'Step-by-step explanations of solved problems.' },
    { id: 'code', name: 'Code lab', desc: 'Explain, debug and improve code.' },
    { id: 'agent', name: 'Agentic coding', desc: 'Multi-step tasks in the Code Lab: plan, edit, run, iterate (v8.7 workspace).' },
    { id: 'sandbox', name: 'Sandbox assist', desc: 'Dataset insights and model advice.' },
    { id: 'search', name: 'Lesson search', desc: 'AI mode + overview on the library page.' },
    { id: 'helper', name: 'Lesson helper', desc: 'Ask-about-this-lesson side panel.' },
    { id: 'builder', name: 'Lesson builder', desc: 'Draft new lessons from a topic.' },
    { id: 'editor', name: 'Lesson editor', desc: 'Simplify / expand / quiz-me on selections.' },
    { id: 'customizer', name: 'UI customizer', desc: 'Restyle the interface from a prompt.' },
    { id: 'grading', name: 'Open-response grading', desc: 'AI grades on lesson open responses with feedback.' },
    { id: 'manual', name: 'Manual finder', desc: 'Answer questions about the manual.' },
    { id: 'help', name: 'Help everywhere', desc: 'Floating help widget on every page.' }
  ];
  const PERSONAL_FEATURES = { chat: 1, search: 1, helper: 1, builder: 1, editor: 1, manual: 1, help: 1 };

  const PROVIDERS = {
    gemini: { label: 'Google Gemini', type: 'gemini', list: 'gemini', keyUrl: 'https://aistudio.google.com/apikey' },
    openai: { label: 'OpenAI', type: 'openai', list: 'openai', base: 'https://api.openai.com/v1', keyUrl: 'https://platform.openai.com/api-keys' },
    anthropic: { label: 'Anthropic', type: 'anthropic', list: null, keyUrl: 'https://console.anthropic.com/' },
    groq: { label: 'Groq', type: 'openai', list: 'openai', base: 'https://api.groq.com/openai/v1', keyUrl: 'https://console.groq.com/keys' },
    deepseek: { label: 'DeepSeek', type: 'openai', list: 'openai', base: 'https://api.deepseek.com', keyUrl: 'https://platform.deepseek.com/' },
    mistral: { label: 'Mistral AI', type: 'openai', list: 'openai', base: 'https://api.mistral.ai/v1', keyUrl: 'https://console.mistral.ai/' },
    xai: { label: 'xAI', type: 'openai', list: 'openai', base: 'https://api.x.ai/v1', keyUrl: 'https://console.x.ai/' },
    together: { label: 'Together AI', type: 'openai', list: 'openai', base: 'https://api.together.xyz/v1', keyUrl: 'https://api.together.xyz/' },
    fireworks: { label: 'Fireworks AI', type: 'openai', list: 'openai', base: 'https://api.fireworks.ai/inference/v1', keyUrl: 'https://fireworks.ai/' },
    openrouter: { label: 'OpenRouter', type: 'openai', list: 'openai', base: 'https://openrouter.ai/api/v1', keyUrl: 'https://openrouter.ai/keys', extraHeaders: { 'HTTP-Referer': 'https://anthocyan-ai.local', 'X-Title': 'Anthocyan AI' } },
    custom: { label: 'Custom endpoint', type: 'openai', list: 'openai', base: '', keyUrl: '' }
  };

  function lsGet(k, fb) {
    try {
      const v = localStorage.getItem(k);
      return v === null || v === undefined ? fb : v;
    } catch (e) { return fb; }
  }
  function lsSet(k, v) {
    try { localStorage.setItem(k, v); } catch (e) { /* private mode */ }
  }
  function lsDel(k) {
    try { localStorage.removeItem(k); } catch (e) { /* ignore */ }
  }
  function readJSON(k, fb) {
    try {
      const v = lsGet(k, null);
      if (!v) return fb;
      return JSON.parse(v);
    } catch (e) { return fb; }
  }

  /* ---- legacy single-key sync (idempotent; runs on every load) ---- */
  function emitKeysChanged() {
    try { window.dispatchEvent(new CustomEvent('anthocyan-keys-changed')); } catch (e) { /* ignore */ }
  }
  function removeLegacyMirror() {
    lsDel('omni_api_key');
    lsDel('omni_api_provider');
    lsDel('omni_api_model');
    lsDel('omni_api_model_custom');
    lsDel('omni_api_endpoint');
  }
  function addCloudKeyRecord(rec) {
    const list = cloudKeys();
    rec.id = 'key-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
    rec.enabled = true;
    if (!Array.isArray(rec.models) || !rec.models.length) {
      rec.models = (rec.model || '').trim() ? [rec.model.trim()] : [];
    }
    rec.model = rec.models[0] || '';
    list.push(rec);
    saveCloudKeys(list);
    emitKeysChanged();
    return rec;
  }
  function removeRoutesForIds(ids) {
    if (!ids || !ids.length) return;
    const r = routes();
    let changed = false;
    Object.keys(r || {}).forEach(f => {
      const v = r[f];
      if (ids.some(id => v === id || (typeof v === 'string' && v.indexOf(id + '##') === 0))) {
        delete r[f];
        changed = true;
      }
    });
    if (changed) saveRoutes(r);
  }
  function clearKeyByValue(keyValue) {
    let removed = 0;
    if (keyValue) {
      const keys = cloudKeys();
      const gone = keys.filter(k => k.key === keyValue);
      removed = gone.length;
      if (removed) {
        saveCloudKeys(keys.filter(k => k.key !== keyValue));
        removeRoutesForIds(gone.map(k => k.id));
        if (lsGet('omni_api_key', '') === keyValue) removeLegacyMirror();
      }
    }
    emitKeysChanged();
    return removed;
  }
  function syncFromLegacy() {
    const key = lsGet('omni_api_key', '');
    if (!key || !String(key).trim()) return false;
    if (cloudKeys().some(k => k.key === key)) return false;
    const legacyModel = lsGet('omni_api_model_custom', '') || lsGet('omni_api_model', '');
    const rec = addCloudKeyRecord({
      provider: lsGet('omni_api_provider', 'gemini') || 'gemini',
      label: 'Primary key',
      key: key,
      model: legacyModel,
      models: legacyModel ? [legacyModel] : [],
      endpoint: lsGet('omni_api_endpoint', '')
    });
    // Default-route every feature that has no explicit route yet, so a key
    // saved through the legacy Settings works in hub features immediately.
    // Explicit user choices (including 'off') are never clobbered.
    try {
      const r = routes();
      let changed = false;
      FEATURES.forEach(function (f) { if (!(f.id in r)) { r[f.id] = rec.id; changed = true; } });
      if (changed) saveRoutes(r);
    } catch (e) { /* ignore */ }
    return true;
  }
  syncFromLegacy();

  function cloudKeys() { return readJSON(KEYS_KEY, []); }
  function saveCloudKeys(list) { lsSet(KEYS_KEY, JSON.stringify(list)); emitRoutes(); }
  function localToggles() { return readJSON(LOCAL_TOGGLE_KEY, {}); }
  function localState() {
    if (window.modelManager && window.modelManager.state) return window.modelManager.state;
    return readJSON('anthocyan_local_models_state', {});
  }
  function localCatalog() {
    return window.LOCAL_MODELS || {};
  }
  function downloadedLocals() {
    const st = localState(), cat = localCatalog(), tog = localToggles();
    const out = [];
    for (const k in cat) {
      if (st[k] && st[k].status === 'downloaded') {
        out.push({
          id: 'local:' + k, kind: 'local', modelKey: k,
          label: (cat[k].name || k) + ' (on-device)',
          detail: cat[k].size || '',
          enabled: tog[k] !== false,
          ready: !!(window.modelManager && typeof window.modelManager.generateText === 'function')
        });
      }
    }
    return out;
  }
  function listCredentials() {
    const out = cloudKeys().map(k => {
      const prov = PROVIDERS[k.provider] || { label: k.provider || 'Unknown provider' };
      return {
        id: k.id, kind: 'cloud', provider: k.provider,
        label: (k.label || prov.label || k.provider) + ' · ' + (prov.label || ''),
        detail: (k.model || 'default model'),
        enabled: k.enabled !== false,
        ready: !!(k.key && k.key.trim())
      };
    });
    return out.concat(downloadedLocals());
  }
  function findCredential(id) {
    return listCredentials().find(c => c.id === id) || null;
  }
  function modelsFor(keyRec) {
    const arr = Array.isArray(keyRec.models) ? keyRec.models.filter(m => m && m.trim()) : [];
    if (arr.length) return arr;
    if ((keyRec.model || '').trim()) return [keyRec.model.trim()];
    return [''];
  }
  /* Routable endpoints: one per enabled model on each ready credential. */
  function listEndpoints() {
    const out = [];
    cloudKeys().forEach(k => {
      if (k.enabled === false) return;
      if (!k.key || !k.key.trim()) return;
      const prov = PROVIDERS[k.provider] || {};
      modelsFor(k).forEach((m, i) => {
        out.push({
          id: k.id + '##' + i, credId: k.id, kind: 'cloud', provider: k.provider,
          model: m, enabled: true, ready: true,
          label: (k.label || prov.label || k.provider) + ' · ' + (m || 'default model'),
          detail: prov.label || ''
        });
      });
    });
    downloadedLocals().forEach(c => {
      if (!c.enabled || !c.ready) return;
      out.push({
        id: c.id, credId: c.id, kind: 'local', modelKey: c.modelKey,
        enabled: true, ready: true, label: c.label, detail: c.detail || 'on-device'
      });
    });
    return out;
  }
  async function listModelsLive(provider, key, endpoint) {
    const def = PROVIDERS[provider] || {};
    if (!def.list) throw new Error((def.label || provider) + ' has no list endpoint — search the catalog instead.');
    if (def.list === 'gemini') {
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models?key=' + encodeURIComponent(key));
      if (!res.ok) throw new Error('List failed (' + res.status + '). Check the key.');
      const data = await res.json();
      return (data.models || []).map(m => String(m.name || '').replace(/^models\//, '')).filter(Boolean).slice(0, 200);
    }
    const base = provider === 'custom' ? String(endpoint || '').trim().replace(/\/+$/, '') : (def.base || '');
    if (!base) throw new Error('Custom endpoint URL is empty.');
    const headers = { 'Authorization': 'Bearer ' + key };
    if (def.extraHeaders) Object.assign(headers, def.extraHeaders);
    const res = await fetch(base + '/models', { headers: headers });
    if (!res.ok) throw new Error('List failed (' + res.status + '). The key may be wrong or the browser blocked (CORS).');
    const data = await res.json();
    return (data.data || []).map(m => m.id).filter(Boolean).sort().slice(0, 200);
  }
  function cloudKeyById(id) {
    return cloudKeys().find(k => k.id === id) || null;
  }

  /* ---- per-feature routes ---- */
  function routes() { return readJSON(ROUTES_KEY, {}); }
  function saveRoutes(r) { lsSet(ROUTES_KEY, JSON.stringify(r)); emitRoutes(); }
  function getRoute(f) {
    const r = routes();
    return (r && r[f]) || 'off';
  }
  function setRoute(f, credId) {
    const r = routes();
    r[f] = credId;
    saveRoutes(r);
  }
  function emitRoutes() {
    try { window.dispatchEvent(new CustomEvent('anthocyan:ai-routes')); } catch (e) { /* ignore */ }
    try { applyVisibility(document); } catch (e) { /* ignore */ }
  }
  function defaultRouteFor() {
    const eps = listEndpoints();
    const cloud = eps.find(c => c.kind === 'cloud');
    if (cloud) return cloud.id;
    if (eps.length) return eps[0].id;
    return 'off';
  }
  function resolve(f) {
    const id = getRoute(f);
    if (!id || id === 'off') return null;
    const eps = listEndpoints();
    let hit = eps.find(c => c.id === id);
    if (!hit) {
      /* Backward compat: old routes stored a bare credential id. */
      hit = eps.find(c => c.credId === id) || null;
    }
    return hit;
  }
  function anyResolved() {
    return FEATURES.some(f => !!resolve(f.id));
  }

  /* ---- personal intelligence ---- */
  function personalGet() {
    const p = readJSON(PERSONAL_KEY, null);
    if (p && typeof p === 'object') {
      p.quiz = p.quiz || {}; p.struggles = p.struggles || [];
      p.notes = p.notes || ''; p.updated = p.updated || null;
      return p;
    }
    return { quiz: {}, struggles: [], notes: '', updated: null };
  }
  function personalSave(p) {
    p.updated = new Date().toISOString();
    lsSet(PERSONAL_KEY, JSON.stringify(p));
  }
  function recordQuiz(slug, pct, wrong) {
    try {
      const p = personalGet();
      const key = String(slug || 'unknown').slice(0, 80);
      const prev = p.quiz[key] || { best: 0, attempts: 0, last: null, wrong: [] };
      prev.best = Math.max(prev.best || 0, Math.round(pct));
      prev.attempts = (prev.attempts || 0) + 1;
      prev.last = new Date().toISOString().slice(0, 10);
      const seen = new Set(prev.wrong || []);
      (wrong || []).slice(0, 5).forEach(w => {
        const t = String(w || '').slice(0, 120);
        if (t) seen.add(t);
      });
      prev.wrong = Array.from(seen).slice(-8);
      p.quiz[key] = prev;
      personalSave(p);
    } catch (e) { /* ignore */ }
  }
  function personalSummary() {
    const p = personalGet();
    const slugs = Object.keys(p.quiz);
    if (!slugs.length && !p.struggles.length && !p.notes) return '';
    const weak = slugs
      .map(s => ({ s: s, best: p.quiz[s].best || 0, attempts: p.quiz[s].attempts || 0 }))
      .sort((a, b) => a.best - b.best).slice(0, 6)
      .map(x => x.s + ' (best ' + x.best + '%, ' + x.attempts + ' tries)');
    const lines = [];
    if (weak.length) lines.push('Quiz history (weakest first): ' + weak.join('; '));
    const wrong = [];
    slugs.forEach(s => (p.quiz[s].wrong || []).slice(-2).forEach(w => wrong.push('[' + s + '] ' + w)));
    if (wrong.length) lines.push('Missed recently: ' + wrong.slice(-6).join(' | '));
    if (p.struggles.length) lines.push('Self-reported struggles: ' + p.struggles.slice(0, 8).join(', '));
    if (p.notes) lines.push('Learner notes: ' + String(p.notes).slice(0, 400));
    return lines.join('\n').slice(0, 1500);
  }
  const PERSONAL_PREAMBLE = 'Personal intelligence about the learner (saved on their device). ' +
    'You MAY use it when it genuinely helps the query — e.g. recommendations, difficulty tuning, ' +
    'follow-ups, encouragement. Decide yourself whether this query needs it; if not, ignore it ' +
    'completely and never mention it. Never recite raw scores unless directly relevant.';
  function systemWithPersonal(base, feature) {
    if (!PERSONAL_FEATURES[feature]) return base;
    const s = personalSummary();
    if (!s) return base;
    return base + '\n\n' + PERSONAL_PREAMBLE + '\n' + s;
  }

  /* ---- completion ---- */
  function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
  function dataUrlParts(dataUrl) {
    const m = String(dataUrl || '').match(/^data:([^;,]+)?(;base64)?,(.*)$/s);
    if (!m) return null;
    return { mime: m[1] || 'image/jpeg', base64: m[2] ? m[3] : null, raw: m[3], isBase64: !!m[2] };
  }
  async function fetchRetry(url, options, tries) {
    let delay = 900, lastErr = null;
    for (let i = 0; i < (tries || 3); i++) {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (e) { /* ignore */ } }, 30000) : null;
      try {
        const opts = Object.assign({}, options || {});
        if (ctrl) opts.signal = ctrl.signal;
        const res = await fetch(url, opts);
        if (timer) clearTimeout(timer);
        if (res.ok) return await res.json();
        const txt = await res.text().catch(() => '');
        if (res.status >= 400 && res.status < 500 && res.status !== 429) {
          throw new Error('Request failed (' + res.status + '): ' + txt.slice(0, 200));
        }
        lastErr = new Error('Server busy (' + res.status + '), retrying…');
      } catch (e) {
        if (timer) clearTimeout(timer);
        if (e.message && e.message.indexOf('Request failed') === 0) throw e;
        lastErr = (e && e.name === 'AbortError')
          ? new Error('Request timed out after 30 seconds.')
          : e;
      }
      await sleep(delay);
      delay *= 2;
    }
    throw lastErr || new Error('Request failed.');
  }
  function activeModelFor(keyRec, override) {
    if ((override || '').trim()) return override.trim();
    if ((keyRec.model || '').trim()) return keyRec.model.trim();
    const first = modelsFor(keyRec)[0];
    if (first) return first;
    const ms = { gemini: 'gemini-2.5-flash', openai: 'gpt-4o-mini', anthropic: 'claude-3-5-haiku-20241022' };
    return ms[keyRec.provider] || 'default';
  }
  async function cloudComplete(keyRec, system, user, opts) {
    opts = opts || {};
    const def = PROVIDERS[keyRec.provider] || PROVIDERS.gemini;
    const type = def.type || 'openai';
    const model = activeModelFor(keyRec, opts.model);
    const atts = (opts.attachments || []).filter(a => a && a.dataUrl).slice(0, 4);
    const headers = { 'Content-Type': 'application/json' };
    let url = '', payload = {}, out = '';
    if (type === 'gemini') {
      url = 'https://generativelanguage.googleapis.com/v1beta/models/' + encodeURIComponent(model) + ':generateContent?key=' + encodeURIComponent(keyRec.key);
      const parts = [{ text: user }];
      atts.forEach(a => {
        const p = dataUrlParts(a.dataUrl);
        if (p && p.base64) parts.push({ inline_data: { mime_type: p.mime, data: p.base64 } });
      });
      payload = { contents: [{ parts: parts }], systemInstruction: { parts: [{ text: system }] } };
      if (opts.maxTokens) payload.generationConfig = { maxOutputTokens: opts.maxTokens };
      const data = await fetchRetry(url, { method: 'POST', headers: headers, body: JSON.stringify(payload) });
      out = (((data.candidates || [])[0] || {}).content || {}).parts || [];
      out = out.map(p => p.text || '').join('');
    } else if (type === 'anthropic') {
      url = 'https://api.anthropic.com/v1/messages';
      headers['x-api-key'] = keyRec.key;
      headers['anthropic-version'] = '2023-06-01';
      headers['anthropic-dangerous-direct-browser-access'] = 'true';
      const content = [{ type: 'text', text: user }];
      atts.forEach(a => {
        const p = dataUrlParts(a.dataUrl);
        if (p && p.base64 && /^(image\/(jpeg|png|gif|webp)|application\/pdf)$/.test(p.mime)) {
          if (p.mime === 'application/pdf') content.push({ type: 'document', source: { type: 'base64', media_type: p.mime, data: p.base64 } });
          else content.push({ type: 'image', source: { type: 'base64', media_type: p.mime, data: p.base64 } });
        }
      });
      payload = { model: model, max_tokens: opts.maxTokens || 1024, system: system, messages: [{ role: 'user', content: content }] };
      const data = await fetchRetry(url, { method: 'POST', headers: headers, body: JSON.stringify(payload) });
      out = (data.content || []).filter(b => b && b.type === 'text').map(b => b.text).join('\n');
    } else {
      const base = keyRec.provider === 'custom' ? String(keyRec.endpoint || '').trim().replace(/\/+$/, '') : (def.base || '');
      if (!base) throw new Error('Custom endpoint URL is empty. Set it on this key in Settings.');
      url = base + '/chat/completions';
      headers['Authorization'] = 'Bearer ' + keyRec.key;
      if (def.extraHeaders) Object.assign(headers, def.extraHeaders);
      const userContent = [{ type: 'text', text: user }];
      atts.forEach(a => {
        if (/^data:image\//.test(a.dataUrl)) userContent.push({ type: 'image_url', image_url: { url: a.dataUrl } });
      });
      payload = { model: model, messages: [{ role: 'system', content: system }, { role: 'user', content: userContent.length > 1 ? userContent : user }] };
      if (opts.maxTokens) payload.max_tokens = opts.maxTokens;
      let data;
      try {
        data = await fetchRetry(url, { method: 'POST', headers: headers, body: JSON.stringify(payload) });
      } catch (e) {
        if (e instanceof TypeError || (e && e.name === 'TypeError')) {
          throw new Error('Browser/CORS blocked — api.openai.com does not allow direct browser calls; use Gemini/Anthropic, a CORS-enabled endpoint, or a local model. (' + ((e && e.message) || e) + ')');
        }
        throw e;
      }
      out = (((data.choices || [])[0] || {}).message || {}).content || '';
    }
    out = String(out || '').trim();
    if (!out) throw new Error('The model returned an empty response.');
    return out;
  }
  async function localComplete(cred, system, user, opts) {
    const mm = window.modelManager;
    if (!mm || typeof mm.generateText !== 'function') throw new Error('Local engine is only available on the Workspace page.');
    let text = user;
    const atts = (opts.attachments || []).filter(a => a && (a.description || a.dataUrl));
    if (atts.length) {
      const notes = atts.map((a, i) => '[' + (i + 1) + '] ' + (a.description || (a.kind + ' attached'))).join('\n');
      text = '[Attached media — describe/answer from these notes, vision unavailable on-device]\n' + notes + '\n\n' + user;
    }
    return await mm.generateText(cred.modelKey, [
      { role: 'system', content: system },
      { role: 'user', content: text }
    ]);
  }
  async function complete(feature, opts) {
    opts = opts || {};
    const cred = resolve(feature);
    if (!cred) throw new Error('NO_AI');
    const system = systemWithPersonal(String(opts.system || 'You are Anthocyan AI, a concise educational assistant.'), feature);
    let user = String(opts.user || '');
    if (user.length > 12000) user = user.slice(0, 12000) + '\n…[truncated]';
    if (opts.json) user += '\n\nReply with STRICT JSON only. No markdown fences, no commentary.';
    if (cred.kind === 'local') return await localComplete(cred, system, user, opts);
    const rec = cloudKeyById(cred.credId || cred.id);
    if (!rec || !rec.key) throw new Error('NO_AI');
    opts.model = cred.model;
    return await cloudComplete(rec, system, user, opts);
  }

  /* ---- UI patch ---- */
  function uiPatchGet() { return lsGet(UI_PATCH_KEY, ''); }
  function uiPatchSet(css) {
    if (css) lsSet(UI_PATCH_KEY, String(css));
    else lsDel(UI_PATCH_KEY);
    try { if (typeof window.__applyUIPatch === 'function') window.__applyUIPatch(String(css || '')); } catch (e) { /* ignore */ }
  }
  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---- non-intrusive visibility ---- */
  function applyVisibility(root) {
    root = root || document;
    try {
      root.querySelectorAll('[data-ai-feature]').forEach(el => {
        /* The workspace owns #rephrase-ai-row: it shows only in non-humanize
         * rephrase modes (see syncRephraseAI in 8.3.html), never by route alone. */
        if (el.id === 'rephrase-ai-row') return;
        const f = el.getAttribute('data-ai-feature');
        el.style.display = resolve(f) ? '' : 'none';
      });
      root.querySelectorAll('[data-ai-any]').forEach(el => {
        el.style.display = anyResolved() ? '' : 'none';
      });
    } catch (e) { /* ignore */ }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => applyVisibility(document));
  } else {
    applyVisibility(document);
  }

  window.AIHub = {
    version: '1.0',
    FORM_URL: FORM_URL, FEATURES: FEATURES, PROVIDERS: PROVIDERS,
    listCredentials: listCredentials, findCredential: findCredential,
    listEndpoints: listEndpoints, listModelsLive: listModelsLive,
    cloudKeys: cloudKeys, saveCloudKeys: saveCloudKeys,
    addCloudKey: function (rec) { return addCloudKeyRecord(rec); },
    removeCloudKey: function (id) {
      const rec = cloudKeyById(id);
      const val = rec ? rec.key : null;
      saveCloudKeys(cloudKeys().filter(k => k.id !== id));
      removeRoutesForIds([id]);
      if (val && lsGet('omni_api_key', '') === val) removeLegacyMirror();
      emitKeysChanged();
    },
    syncFromLegacy: syncFromLegacy,
    clearKeyByValue: clearKeyByValue,
    setCredentialEnabled: function (id, on) {
      if (String(id).indexOf('local:') === 0) {
        const tog = localToggles();
        tog[String(id).slice(6)] = !!on;
        lsSet(LOCAL_TOGGLE_KEY, JSON.stringify(tog));
        emitRoutes();
        return;
      }
      const list = cloudKeys();
      const k = list.find(x => x.id === id);
      if (k) { k.enabled = !!on; saveCloudKeys(list); }
    },
    getRoute: getRoute, setRoute: setRoute, clearRoute: function (f) {
      const r = routes();
      if (r && Object.prototype.hasOwnProperty.call(r, f)) {
        delete r[f];
        saveRoutes(r);
      }
    }, resolve: resolve,
    defaultRouteFor: defaultRouteFor, anyResolved: anyResolved,
    complete: complete,
    personal: {
      get: personalGet,
      save: function (p) { personalSave(p || personalGet()); },
      recordQuiz: recordQuiz,
      clear: function () { lsDel(PERSONAL_KEY); },
      summary: personalSummary
    },
    uiPatch: { get: uiPatchGet, set: uiPatchSet, clear: function () { uiPatchSet(''); } },
    applyVisibility: applyVisibility, esc: esc
  };
})();
