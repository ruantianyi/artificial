/* Anthocyan AI feature_chooser_v90.js — v9.0 only (loaded by 9.0.html;
 * inert on every other version, including 8.9).
 * Per-feature [AI model | No AI] chooser for Compose, the Math solver NL
 * tab, Chat Bot, and the Rephraser. Default is "AI model" for every
 * feature, which preserves today's behavior: each feature keeps using the
 * same AIHub route / legacy-key path it already uses. "No AI" forces the
 * existing offline engine for that feature. Choices persist under their
 * own localStorage key and are synced between each pane control and the
 * "Feature AI" section in Settings. Humanize mode in the Rephraser is
 * always offline (existing rule): its chooser is disabled there.
 * This file never reimplements an engine; it only gates the existing
 * AI call paths (AIHub.complete, processQueryOnGemini, routeChatMessage)
 * and, for the solver NL tab only, prefers the existing offline NL
 * solver (solveComplexMathAndPhysics / offline_nlmath path) when AI is
 * off or no engine is configured. */
(function () {
  'use strict';
  var ROOT = typeof window !== 'undefined' ? window : globalThis;
  var VERSION = '9.0';
  var STORAGE_KEY = 'anthocyan_feature_chooser_v90';
  var HINT_TEXT = 'No AI model set for this feature — pick one in Settings';
  var HUMANIZE_NOTE = 'Humanize mode is always offline (No AI).';

  function appVersion() {
    try {
      var de = ROOT.document && ROOT.document.documentElement;
      return de && typeof de.getAttribute === 'function' ? de.getAttribute('data-app-version') : null;
    } catch (e) { return null; }
  }
  if (appVersion() !== VERSION) return;
  if (ROOT.FeatureChooserV90) return; /* double-load guard */

  /* chooser id == AIHub feature id for all four features */
  var FEATURES = [
    { id: 'compose', label: 'Compose AI', settingsLabel: 'Compose (smart writing)' },
    { id: 'solver', label: 'Math solver AI', settingsLabel: 'Math solver (NL tab)' },
    { id: 'chat', label: 'Chat AI', settingsLabel: 'Chat Bot' },
    { id: 'rephrase', label: 'Rephraser AI', settingsLabel: 'Rephraser (rephrase modes only)' }
  ];
  var KNOWN = { compose: 1, solver: 1, chat: 1, rephrase: 1 };

  function storage() {
    try {
      if (typeof localStorage !== 'undefined' && localStorage) return localStorage;
    } catch (e) { /* ignore */ }
    try { return ROOT.localStorage || null; } catch (e) { return null; }
  }
  function lsGet(k, fb) {
    var s = storage();
    try { var v = s ? s.getItem(k) : null; return (v === null || v === undefined) ? fb : v; }
    catch (e) { return fb; }
  }
  function lsSet(k, v) {
    var s = storage();
    try { if (s) s.setItem(k, v); } catch (e) { /* private mode */ }
  }

  function loadState() {
    var st = { compose: 'ai', solver: 'ai', chat: 'ai', rephrase: 'ai' };
    try {
      var raw = lsGet(STORAGE_KEY, '');
      if (!raw) return st;
      var p = JSON.parse(raw);
      if (p && typeof p === 'object') {
        FEATURES.forEach(function (f) {
          if (p[f.id] === 'off' || p[f.id] === 'ai') st[f.id] = p[f.id];
        });
      }
    } catch (e) { /* corrupt state falls back to defaults */ }
    return st;
  }
  var state = loadState();
  function saveState() { lsSet(STORAGE_KEY, JSON.stringify(state)); }

  function getMode(id) { return KNOWN[id] ? (state[id] === 'off' ? 'off' : 'ai') : 'ai'; }
  function humanizeOn() {
    try {
      var sel = ROOT.document && ROOT.document.getElementById('rephrase-mode');
      if (!sel) return true; /* no mode select: page treats it as humanize */
      return sel.value === 'humanize';
    } catch (e) { return true; }
  }
  function effectiveMode(id) {
    if (id === 'rephrase' && humanizeOn()) return 'off';
    return getMode(id);
  }
  function isAI(id) { return effectiveMode(id) === 'ai'; }

  function legacyKey() {
    try { return String(lsGet('omni_api_key', '') || '').trim(); } catch (e) { return ''; }
  }
  function hasModel(hubId) {
    try {
      var H = ROOT.AIHub;
      if (H && typeof H.resolve === 'function' && H.resolve(hubId)) return true;
    } catch (e) { /* ignore */ }
    /* The solver's legacy single-key path (omni_api_key) is today's AI
     * path when no hub route is set, so it counts as configured there.
     * Chat and Rephraser only ever used hub routes. */
    if (hubId === 'solver' && legacyKey()) return true;
    return false;
  }
  function onlineNow() {
    /* Mirrors checkAPIConnection(): legacy key, a chat route, or any
     * resolved hub route makes the page consider an engine available. */
    try {
      if (legacyKey()) return true;
      var H = ROOT.AIHub;
      if (!H) return false;
      if (typeof H.resolve === 'function' && H.resolve('chat')) return true;
      if (typeof H.anyResolved === 'function' && H.anyResolved()) return true;
      return false;
    } catch (e) { return false; }
  }

  /* ---- enforcement wraps (existing AI paths only) ---- */
  function installCompleteWrap() {
    var H = ROOT.AIHub;
    if (!H || typeof H.complete !== 'function' || H.complete.__fcV90) return !!H;
    var orig = H.complete;
    var wrapped = async function (feature, opts) {
      if (KNOWN[feature] && effectiveMode(feature) === 'off') throw new Error('NO_AI');
      return orig.call(this, feature, opts);
    };
    wrapped.__fcV90 = true;
    H.complete = wrapped;
    return true;
  }
  function installProcessQueryWrap() {
    var orig = ROOT.processQueryOnGemini;
    if (typeof orig !== 'function' || orig.__fcV90) return typeof orig === 'function';
    var wrapped = async function () {
      var feature = arguments[2];
      if (feature && KNOWN[feature] && effectiveMode(feature) === 'off') throw new Error('NO_AI');
      return orig.apply(this, arguments);
    };
    wrapped.__fcV90 = true;
    ROOT.processQueryOnGemini = wrapped;
    return true;
  }
  function installRouteChatWrap() {
    var orig = ROOT.routeChatMessage;
    if (typeof orig !== 'function' || orig.__fcV90) return typeof orig === 'function';
    var wrapped = async function () {
      if (effectiveMode('chat') === 'off') throw new Error('NO_AI');
      return orig.apply(this, arguments);
    };
    wrapped.__fcV90 = true;
    ROOT.routeChatMessage = wrapped;
    return true;
  }
  function naturalInputText() {
    try {
      if (typeof ROOT.extractEditorContent === 'function') {
        return ROOT.extractEditorContent('natural-nlp-input');
      }
    } catch (e) { /* fall through */ }
    var el = ROOT.document && ROOT.document.getElementById('natural-nlp-input');
    return el ? (el.innerText || el.textContent || '') : '';
  }
  function tryOfflineNL(text) {
    try {
      if (typeof ROOT.solveComplexMathAndPhysics !== 'function') return null;
      var html = ROOT.solveComplexMathAndPhysics(text);
      if (typeof html === 'string' && html.trim()) return html;
    } catch (e) { /* ignore */ }
    return null;
  }
  function installCalculateWrap() {
    var orig = ROOT.calculateMetrics;
    if (typeof orig !== 'function' || orig.__fcV90) return typeof orig === 'function';
    var wrapped = async function () {
      try {
        var sel = ROOT.document && ROOT.document.getElementById('solver-module');
        if (sel && sel.value === 'natural' &&
            (effectiveMode('solver') === 'off' || !onlineNow())) {
          var html = tryOfflineNL(naturalInputText());
          if (html) {
            var paper = ROOT.document.getElementById('solver-paper');
            if (paper) paper.innerHTML = html;
            if (ROOT.MathJax) { try { ROOT.MathJax.typesetPromise(); } catch (e) { /* ignore */ } }
            return;
          }
        }
      } catch (e) { /* fall through to the original path */ }
      return orig.apply(this, arguments);
    };
    wrapped.__fcV90 = true;
    ROOT.calculateMetrics = wrapped;
    return true;
  }
  function defineSolveNaturalNLP() {
    /* The NL tab's "Process Problem" button calls solveNaturalNLP(),
     * which no loaded script defines (8.9 included). Provide it by
     * delegating to the existing solver-module path. */
    if (typeof ROOT.solveNaturalNLP === 'function') return true;
    ROOT.solveNaturalNLP = function () {
      try {
        var sel = ROOT.document && ROOT.document.getElementById('solver-module');
        if (sel) sel.value = 'natural';
        if (typeof ROOT.switchSolverModule === 'function') ROOT.switchSolverModule();
      } catch (e) { /* ignore */ }
      if (typeof ROOT.calculateMetrics === 'function') return ROOT.calculateMetrics();
      return null;
    };
    return true;
  }
  function installWraps() {
    installCompleteWrap();
    installProcessQueryWrap();
    installRouteChatWrap();
    installCalculateWrap();
    defineSolveNaturalNLP();
  }

  /* ---- pane controls ---- */
  var BTN_BASE = 'px-2.5 py-1 text-[11px] font-bold transition ';
  var BTN_ON = 'bg-indigo-600 text-white ';
  var BTN_OFF = 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 ';
  var BTN_DISABLED = 'opacity-50 pointer-events-none ';

  function segmentedHtml(f, idPrefix) {
    return '<span class="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden shrink-0" role="group" aria-label="' +
      f.label + '">' +
      '<button type="button" data-fc-set="ai" data-fc-feature="' + f.id + '" data-fc-scope="' + idPrefix +
        '" class="' + BTN_BASE + BTN_OFF + '" aria-pressed="false">AI model</button>' +
      '<button type="button" data-fc-set="off" data-fc-feature="' + f.id + '" data-fc-scope="' + idPrefix +
        '" class="' + BTN_BASE + BTN_OFF + '" aria-pressed="false">No AI</button>' +
      '</span>';
  }
  function controlHtml(f) {
    return '<div class="flex flex-wrap items-center gap-2 bg-slate-50/70 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2" data-fc-control="' + f.id + '">' +
      '<span class="text-[11px] font-bold text-slate-800 dark:text-slate-100">' + f.label + '</span>' +
      segmentedHtml(f, 'pane') +
      '<span data-fc-note class="hidden text-[11px] font-semibold text-slate-600 dark:text-slate-300">' + HUMANIZE_NOTE + '</span>' +
      '<p data-fc-hint class="hidden w-full text-[11px] text-amber-700 dark:text-amber-400">' + HINT_TEXT + '</p>' +
      '</div>';
  }
  function ensureHost(f) {
    var doc = ROOT.document;
    if (!doc || typeof doc.querySelector !== 'function') return null;
    var host = doc.querySelector('[data-fc-host="' + f.id + '"]');
    if (host) return host;
    host = doc.createElement('div');
    host.setAttribute('data-fc-host', f.id);
    try {
      if (f.id === 'compose') {
        var cf = doc.getElementById('composer-form');
        if (cf) cf.insertBefore(host, cf.firstChild);
      } else if (f.id === 'chat') {
        var chf = doc.getElementById('chat-form');
        if (chf) chf.insertBefore(host, chf.firstChild);
      } else if (f.id === 'solver') {
        var sf = doc.getElementById('solver-form-main');
        if (sf) sf.insertBefore(host, sf.firstChild);
      } else if (f.id === 'rephrase') {
        var row = doc.getElementById('humanizer-pro-row');
        if (row && row.parentNode) row.parentNode.insertBefore(host, row);
      }
    } catch (e) { /* ignore */ }
    return host.parentNode ? host : null;
  }
  function syncControl(control, f) {
    if (!control) return;
    var mode = getMode(f.id);
    var forced = (f.id === 'rephrase' && humanizeOn());
    var eff = forced ? 'off' : mode;
    var btns = control.querySelectorAll ? control.querySelectorAll('[data-fc-set]') : [];
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var on = b.getAttribute('data-fc-set') === eff;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.className = BTN_BASE + (on ? BTN_ON : BTN_OFF) + (forced ? BTN_DISABLED : '');
      if (forced) b.setAttribute('disabled', 'disabled');
      else b.removeAttribute('disabled');
    }
    if (control.style) control.style.opacity = forced ? '0.6' : '';
    var hint = control.querySelector ? control.querySelector('[data-fc-hint]') : null;
    if (hint) {
      var showHint = (!forced && mode === 'ai' && !hasModel(f.id));
      hint.classList.toggle('hidden', !showHint);
    }
    var note = control.querySelector ? control.querySelector('[data-fc-note]') : null;
    if (note) note.classList.toggle('hidden', !forced);
  }
  function syncFeature(id) {
    var f = null;
    FEATURES.forEach(function (x) { if (x.id === id) f = x; });
    if (!f) return;
    try {
      var doc = ROOT.document;
      if (!doc || typeof doc.querySelectorAll !== 'function') return;
      doc.querySelectorAll('[data-fc-control="' + id + '"]').forEach(function (c) { syncControl(c, f); });
      doc.querySelectorAll('[data-fc-row="' + id + '"]').forEach(function (c) { syncControl(c, f); });
    } catch (e) { /* ignore */ }
  }
  function syncAll() {
    FEATURES.forEach(function (f) { syncFeature(f.id); });
  }
  function buildPanes() {
    FEATURES.forEach(function (f) {
      try {
        var host = ensureHost(f);
        if (!host) return;
        if (!host.querySelector('[data-fc-control="' + f.id + '"]')) {
          host.innerHTML = controlHtml(f);
        }
      } catch (e) { /* ignore */ }
    });
    syncAll();
  }
  function setMode(id, mode) {
    if (!KNOWN[id]) return getMode(id);
    state[id] = (mode === 'off') ? 'off' : 'ai';
    saveState();
    syncFeature(id);
    return getMode(id);
  }

  /* ---- Settings section (injected into #ai-hub-settings) ---- */
  function settingsHtml() {
    var h = '<h3 class="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2 mt-2">' +
      '<i class="fa-solid fa-sliders text-indigo-600 dark:text-indigo-400"></i>Feature AI</h3>' +
      '<p class="text-[10px] text-slate-700 dark:text-slate-200">Per-feature AI model or offline choice. "No AI" always uses the offline engine, even when a key exists. Synced with each pane.</p>' +
      '<div class="space-y-1.5">';
    FEATURES.forEach(function (f) {
      h += '<div class="flex items-center gap-2" data-fc-row="' + f.id + '">' +
        '<div class="min-w-0 flex-grow"><p class="text-xs font-semibold text-slate-800 dark:text-slate-100 leading-tight">' + f.settingsLabel + '</p></div>' +
        segmentedHtml(f, 'settings') +
        '<span data-fc-note class="hidden text-[10px] font-semibold text-slate-600 dark:text-slate-300">' + HUMANIZE_NOTE + '</span>' +
        '<p data-fc-hint class="hidden w-full text-[10px] text-amber-700 dark:text-amber-400">' + HINT_TEXT + '</p>' +
        '</div>';
    });
    h += '</div>';
    return h;
  }
  function injectSettings() {
    try {
      var doc = ROOT.document;
      var host = doc && typeof doc.getElementById === 'function' ? doc.getElementById('ai-hub-settings') : null;
      if (!host) return false;
      if (typeof host.querySelector === 'function' && host.querySelector('[data-fc90-settings]')) {
        syncAll();
        return true;
      }
      var section = doc.createElement('div');
      section.setAttribute('data-fc90-settings', '1');
      section.innerHTML = settingsHtml();
      var wrap = host.firstElementChild || host;
      wrap.appendChild(section);
      syncAll();
      return true;
    } catch (e) { return false; }
  }
  function watchSettings() {
    try {
      var doc = ROOT.document;
      var host = doc && typeof doc.getElementById === 'function' ? doc.getElementById('ai-hub-settings') : null;
      if (!host || typeof ROOT.MutationObserver !== 'function') return;
      if (host.__fc90Watch) return;
      host.__fc90Watch = true;
      var mo = new ROOT.MutationObserver(function () { injectSettings(); });
      mo.observe(host, { childList: true });
    } catch (e) { /* ignore */ }
  }
  function wrapToggleSettings() {
    try {
      if (typeof ROOT.toggleSettings !== 'function') return;
      if (ROOT.toggleSettings.__fcV90 || ROOT.__fc90ToggleWrapped) return;
      ROOT.__fc90ToggleWrapped = true;
      var orig = ROOT.toggleSettings;
      var wrapped = function () {
        var r = orig.apply(this, arguments);
        try { injectSettings(); } catch (e) { /* ignore */ }
        return r;
      };
      wrapped.__fcV90 = true;
      ROOT.toggleSettings = wrapped;
    } catch (e) { /* ignore */ }
  }

  /* ---- events ---- */
  function wireEvents() {
    if (ROOT.__fc90Events) return;
    ROOT.__fc90Events = true;
    var doc = ROOT.document;
    if (doc && typeof doc.addEventListener === 'function') {
      doc.addEventListener('click', function (ev) {
        var t = ev.target;
        var b = (t && typeof t.closest === 'function') ? t.closest('[data-fc-set]') : null;
        if (!b) return;
        if (b.getAttribute('disabled') !== null) return;
        setMode(b.getAttribute('data-fc-feature'), b.getAttribute('data-fc-set'));
      });
      doc.addEventListener('change', function (ev) {
        var t = ev.target;
        if (t && (t.id === 'rephrase-mode' || t.id === 'humanize-toggle')) syncFeature('rephrase');
      });
    }
    if (typeof ROOT.addEventListener === 'function') {
      ROOT.addEventListener('anthocyan:ai-routes', function () {
        try { injectSettings(); } catch (e) { /* ignore */ }
        try { syncAll(); } catch (e) { /* ignore */ }
      });
    }
  }

  function init() {
    try { installWraps(); } catch (e) { /* ignore */ }
    try { buildPanes(); } catch (e) { /* ignore */ }
    try { wireEvents(); } catch (e) { /* ignore */ }
    try { wrapToggleSettings(); } catch (e) { /* ignore */ }
    try { watchSettings(); } catch (e) { /* ignore */ }
    try { injectSettings(); } catch (e) { /* ignore */ }
    try { syncAll(); } catch (e) { /* ignore */ }
  }

  ROOT.FeatureChooserV90 = {
    version: VERSION,
    storageKey: STORAGE_KEY,
    features: FEATURES.map(function (f) { return f.id; }),
    get: getMode,
    set: setMode,
    effective: effectiveMode,
    isAI: isAI,
    hasModel: hasModel,
    state: function () {
      return { compose: state.compose, solver: state.solver, chat: state.chat, rephrase: state.rephrase };
    },
    refresh: syncAll,
    injectSettings: injectSettings
  };

  init();
  try {
    if (ROOT.document && ROOT.document.readyState === 'loading' &&
        typeof ROOT.document.addEventListener === 'function') {
      ROOT.document.addEventListener('DOMContentLoaded', init);
    }
  } catch (e) { /* ignore */ }
  /* Everything above loads before this file, but retry briefly so a
   * late-defined page function still gets wrapped. */
  if (typeof setInterval === 'function') {
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      init();
      var H = ROOT.AIHub;
      var done = !!(H && H.complete && H.complete.__fcV90 &&
        typeof ROOT.processQueryOnGemini === 'function' && ROOT.processQueryOnGemini.__fcV90 &&
        typeof ROOT.routeChatMessage === 'function' && ROOT.routeChatMessage.__fcV90 &&
        typeof ROOT.calculateMetrics === 'function' && ROOT.calculateMetrics.__fcV90);
      if (done || tries >= 40) clearInterval(timer);
    }, 250);
  }
})();
