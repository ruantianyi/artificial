/* Anthocyan AI: manifest-driven AI figure swap.
 *
 * Static lesson figures stay as inline SVG/HTML by default. When
 * assets/ai-figures/manifest.json maps a figure key to an existing PNG,
 * the matching <figure data-ai-figure="key"> swaps its artwork to that PNG.
 *
 * Safety rules (never break the lesson):
 *  - No manifest entry for a figure -> no fetch attempt, no <img>, HTML stays.
 *  - Entry must name a .png file, otherwise it is ignored.
 *  - The PNG is preloaded with `new Image()`; the swap happens only inside
 *    the onload handler, so a missing/slow file can never show a broken icon.
 *  - onerror or an 8s timeout -> the original HTML figure stays untouched.
 *  - Manifest fetch failure (file://, 404, offline) -> silent no-op.
 *  - Never throws: every failure path is swallowed; the lesson renders.
 */
(function () {
  'use strict';

  var TIMEOUT_MS = 8000;
  var PNG_RE = /\.png$/i;

  function figuresRoot() {
    try {
      var cs = document.currentScript;
      if (cs && cs.src) return new URL('assets/ai-figures/', new URL(cs.src, document.baseURI)).href;
    } catch (e) { /* fall through */ }
    try {
      return new URL('../assets/ai-figures/', document.baseURI).href;
    } catch (e) { return null; }
  }

  function fetchManifest(url) {
    var ctrl = null;
    var timer = null;
    try {
      if (typeof AbortController !== 'undefined') {
        ctrl = new AbortController();
        timer = setTimeout(function () { try { ctrl.abort(); } catch (e) {} }, TIMEOUT_MS);
      }
      var p = fetch(url, { signal: ctrl ? ctrl.signal : undefined });
      return p.then(function (r) {
        if (timer) clearTimeout(timer);
        if (!r || !r.ok) return null;
        return r.json().catch(function () { return null; });
      }).catch(function () {
        if (timer) clearTimeout(timer);
        return null;
      });
    } catch (e) {
      if (timer) clearTimeout(timer);
      return Promise.resolve(null);
    }
  }

  function swapFigure(fig, imgUrl) {
    try {
      if (!fig || fig.getAttribute('data-ai-swapped') === '1') return;
      var holder = fig.querySelector('.figure-svg') || fig;
      var cap = fig.querySelector('figcaption');
      var label = cap ? cap.textContent.replace(/\s+/g, ' ').trim().slice(0, 160) : '';
      var svg = holder.querySelector('svg');
      if (svg && svg.getAttribute('aria-label')) label = svg.getAttribute('aria-label').slice(0, 160);
      var img = document.createElement('img');
      img.setAttribute('src', imgUrl);
      img.setAttribute('alt', label || 'Lesson figure');
      img.setAttribute('loading', 'lazy');
      img.setAttribute('decoding', 'async');
      img.style.width = '100%';
      img.style.height = 'auto';
      img.style.display = 'block';
      holder.textContent = '';
      holder.appendChild(img);
      fig.setAttribute('data-ai-swapped', '1');
    } catch (e) { /* keep original figure */ }
  }

  function attemptSwap(fig, imgUrl) {
    var done = false;
    var timer = setTimeout(function () {
      if (!done) { done = true; } // timeout: HTML figure stays; late load ignored
    }, TIMEOUT_MS);
    var probe;
    try {
      probe = new Image();
    } catch (e) { clearTimeout(timer); return; }
    probe.onload = function () {
      if (done) return;
      done = true;
      clearTimeout(timer);
      swapFigure(fig, imgUrl);
    };
    probe.onerror = function () {
      if (done) return;
      done = true; // error: HTML figure stays
      clearTimeout(timer);
    };
    try {
      probe.src = imgUrl;
    } catch (e) { done = true; clearTimeout(timer); }
  }

  function run(manifest) {
    try {
      if (!manifest || typeof manifest !== 'object') return;
      var map = manifest.figures || {};
      if (typeof map !== 'object') return;
      var root = figuresRoot();
      if (!root) return;
      var figs = document.querySelectorAll('figure[data-ai-figure]');
      Array.prototype.forEach.call(figs, function (fig) {
        try {
          if (fig.getAttribute('data-ai-swapped') === '1') return;
          var key = fig.getAttribute('data-ai-figure');
          if (!key || !Object.prototype.hasOwnProperty.call(map, key)) return; // no entry: no attempt
          var file = map[key];
          // Basename-only .png: blocks path traversal and non-PNG entries.
          if (typeof file !== 'string' || !PNG_RE.test(file)) return;
          if (file.indexOf('..') !== -1 || file.indexOf('/') !== -1 || file.indexOf('\\') !== -1) return;
          attemptSwap(fig, new URL(file, root).href);
        } catch (e) { /* per-figure failure stays silent */ }
      });
    } catch (e) { /* never throw */ }
  }

  function boot() {
    try {
      var root = figuresRoot();
      if (!root) return;
      var manifestUrl = new URL('manifest.json', root).href;
      if (!window.fetch) return; // no fetch (very old browser): HTML stays
      fetchManifest(manifestUrl).then(function (m) { if (m) run(m); });
    } catch (e) { /* silent */ }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  try {
    window.__figureSwap = { rescan: function (manifest) { run(manifest); } };
  } catch (e) {}
})();
