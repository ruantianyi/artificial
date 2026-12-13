/* Anthocyan AI humanize_toggle_v89.js — v8.9 only (gated on
 * data-app-version === '8.9'; inert on every other version).
 * Settings toggle "Auto humanize all AI outputs", DEFAULT OFF.
 * When ON, every model output returned through AIHub.complete() — the
 * single completion path in ai_hub.js used by chat, rephrase, search,
 * helper, solver, etc. — passes through HumanizerPro.humanize() before
 * the caller displays it. When OFF (default) the wrapper returns the
 * original string untouched: zero behavior change.
 * Excluded even when ON: 'agent' (output is tool-fence JSON the caller
 * parses), 'customizer' (output is CSS), and opts.json calls.
 * Storage: localStorage 'anthocyan_humanize_all' ('1'/'0'), following
 * the anthocyan_* convention in ai_hub.js. */
(function () {
  'use strict';
  var ROOT = typeof window !== 'undefined' ? window : globalThis;
  var VERSION = '8.9';
  var STORAGE_KEY = 'anthocyan_humanize_all';
  var SKIP_FEATURES = { agent: 1, customizer: 1 };

  function appVersion() {
    try {
      var de = ROOT.document && ROOT.document.documentElement;
      return de && typeof de.getAttribute === 'function' ? de.getAttribute('data-app-version') : null;
    } catch (e) { return null; }
  }
  if (appVersion() !== VERSION) return;
  if (ROOT.HumanizeToggleV89) return; /* double-load guard */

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
  function toast(m) { if (typeof ROOT.showToast === 'function') ROOT.showToast(m); }

  function isEnabled() { return lsGet(STORAGE_KEY, '0') === '1'; }
  function setEnabled(on) {
    lsSet(STORAGE_KEY, on ? '1' : '0');
    syncToggle();
    return isEnabled();
  }

  /* The output path: identity unless the toggle is ON and the feature
   * produces display prose. Humanizer failures fall back to the raw text. */
  function transform(text, feature, opts) {
    if (!isEnabled()) return text;
    if (SKIP_FEATURES[feature]) return text;
    if (opts && opts.json) return text;
    var hp = ROOT.HumanizerPro;
    if (!hp || typeof hp.humanize !== 'function') return text;
    if (typeof text !== 'string' || !text.trim()) return text;
    try {
      var out = hp.humanize(text, { level: 'balanced', style: 'casual' });
      return (typeof out === 'string' && out) ? out : text;
    } catch (e) { return text; }
  }

  function installHook() {
    var H = ROOT.AIHub;
    if (!H || typeof H.complete !== 'function') return false;
    if (H.complete.__humanizeV89) return true;
    var orig = H.complete;
    var wrapped = async function (feature, opts) {
      var out = await orig.call(this, feature, opts);
      return transform(out, feature, opts);
    };
    wrapped.__humanizeV89 = true;
    H.complete = wrapped;
    return true;
  }

  /* ---- settings row, built like the toggle rows in ai_settings.js ---- */
  function rowHtml() {
    var on = isEnabled();
    return '<h3 class="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2 mt-2">' +
      '<i class="fa-solid fa-feather text-teal-600 dark:text-teal-400"></i>Output style</h3>' +
      '<p class="text-[10px] text-slate-700 dark:text-slate-200">Run every AI answer through the humanizer before it is shown. Off by default; tool-calling (agent) and interface-customizer outputs are never rewritten because they are machine-read.</p>' +
      '<div class="flex items-center gap-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2">' +
      '<label class="relative inline-flex items-center cursor-pointer shrink-0">' +
      '<input type="checkbox" data-ah-humanize-all class="sr-only peer"' + (on ? ' checked' : '') + '>' +
      '<div class="w-8 h-[18px] bg-slate-250 dark:bg-slate-700 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[\'\'] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3.5 after:w-3.5 after:transition-all peer-checked:bg-teal-500"></div></label>' +
      '<div class="min-w-0 flex-grow"><p class="text-xs font-bold text-slate-800 dark:text-slate-100">Auto humanize all AI outputs</p>' +
      '<p class="text-[10px] text-slate-700 dark:text-slate-200">Applies to chat and other AI replies. Takes effect immediately; stored only in this browser.</p></div></div>';
  }
  function syncToggle() {
    try {
      var host = ROOT.document && typeof ROOT.document.getElementById === 'function'
        ? ROOT.document.getElementById('ai-hub-settings') : null;
      var cb = host && typeof host.querySelector === 'function'
        ? host.querySelector('input[data-ah-humanize-all]') : null;
      if (cb) cb.checked = isEnabled();
    } catch (e) { /* ignore */ }
  }
  function injectRow() {
    try {
      var doc = ROOT.document;
      var host = doc && typeof doc.getElementById === 'function' ? doc.getElementById('ai-hub-settings') : null;
      if (!host) return false;
      if (typeof host.querySelector === 'function' && host.querySelector('[data-ah-humanize-section]')) return true;
      var section = doc.createElement('div');
      section.setAttribute('data-ah-humanize-section', '1');
      section.innerHTML = rowHtml();
      /* ai_settings.js renders a .space-y-3 wrap inside the host; append
       * there when present so spacing matches, else append to the host. */
      var wrap = host.firstElementChild || host;
      wrap.appendChild(section);
      var cb = typeof section.querySelector === 'function'
        ? section.querySelector('input[data-ah-humanize-all]') : null;
      if (cb && typeof cb.addEventListener === 'function') {
        cb.addEventListener('change', function () {
          setEnabled(cb.checked);
          toast(cb.checked ? 'Auto humanize on.' : 'Auto humanize off.');
        });
      }
      return true;
    } catch (e) { return false; }
  }
  /* Re-inject after every ai_settings.js re-render (it rebuilds the host
   * on each Settings open and on 'anthocyan:ai-routes'). */
  function watchSettings() {
    try {
      var doc = ROOT.document;
      var host = doc && typeof doc.getElementById === 'function' ? doc.getElementById('ai-hub-settings') : null;
      if (!host || typeof ROOT.MutationObserver !== 'function') return;
      if (host.__humanizeWatch) return;
      host.__humanizeWatch = true;
      var mo = new ROOT.MutationObserver(function () { injectRow(); });
      mo.observe(host, { childList: true });
    } catch (e) { /* ignore */ }
  }
  /* Same wrap ai_settings.js uses: render fresh on toggle, then add the row. */
  function wrapToggleSettings() {
    try {
      if (typeof ROOT.toggleSettings !== 'function') return;
      if (ROOT.toggleSettings.__humanizeV89 || ROOT.__humanizeToggleWrapped) return;
      ROOT.__humanizeToggleWrapped = true;
      var orig = ROOT.toggleSettings;
      var wrapped = function () {
        var r = orig.apply(this, arguments);
        try { injectRow(); } catch (e) { /* ignore */ }
        return r;
      };
      wrapped.__humanizeV89 = true;
      ROOT.toggleSettings = wrapped;
    } catch (e) { /* ignore */ }
  }

  function init() {
    installHook();
    wrapToggleSettings();
    watchSettings();
    injectRow();
  }

  ROOT.HumanizeToggleV89 = {
    version: VERSION,
    storageKey: STORAGE_KEY,
    isEnabled: isEnabled,
    setEnabled: setEnabled,
    transform: transform,
    installHook: installHook,
    injectRow: injectRow,
    renderRowHtml: rowHtml
  };

  init();
  try {
    if (ROOT.document && ROOT.document.readyState === 'loading' &&
        typeof ROOT.document.addEventListener === 'function') {
      ROOT.document.addEventListener('DOMContentLoaded', init);
    }
  } catch (e) { /* ignore */ }
  /* ai_hub.js / humanizer_pro.js may load after this file: retry briefly. */
  if (typeof setInterval === 'function') {
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      init();
      var H = ROOT.AIHub;
      var done = !!(H && H.complete && H.complete.__humanizeV89);
      if (done || tries >= 40) clearInterval(timer);
    }, 250);
  }
})();
