/* Anthocyan AI: UI patch boot loader. Runs in <head> before first paint so a
 * saved customization applies without flashing. Never throws (private-mode safe). */
(function () {
  'use strict';

  var KEY = 'anthocyan_ui_patch';
  var STYLE_ID = 'anthocyan-ui-patch';

  function readPatch() {
    try {
      var v = window.localStorage.getItem(KEY);
      return typeof v === 'string' ? v : '';
    } catch (e) {
      return '';
    }
  }

  function applyUIPatch(css) {
    try {
      var text = typeof css === 'string' ? css : '';
      var doc = document;
      var head = doc.head || doc.getElementsByTagName('head')[0] || doc.documentElement;
      if (!head) return;
      var el = doc.getElementById(STYLE_ID);
      if (!text) {
        if (el && el.parentNode) el.parentNode.removeChild(el);
        return;
      }
      if (!el) {
        el = doc.createElement('style');
        el.id = STYLE_ID;
        el.setAttribute('type', 'text/css');
        head.appendChild(el);
      }
      el.textContent = text;
    } catch (e) { /* never throw */ }
  }

  try {
    window.__applyUIPatch = applyUIPatch;
  } catch (e) { /* ignore */ }

  try {
    var saved = readPatch();
    if (saved) applyUIPatch(saved);
  } catch (e) { /* ignore */ }
})();

/* Anthocyan AI: collapsible top bar, site-wide. Pages that manage their own
 * chrome (data-chrome-collapse) are skipped. Never throws. */
(function () {
  'use strict';
  var KEY = 'anthocyan_topbar';
  function stored() {
    try { return window.localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function store(v) {
    try { window.localStorage.setItem(KEY, v); } catch (e) {}
  }
  function init() {
    try {
      var header = document.querySelector('header.site-header, header#workspace-topbar, body > header, header');
      if (!header || header.hasAttribute('data-chrome-collapse')) return;
      if (document.getElementById('anthocyan-topbar-toggle')) return;
      var css = 'html.topbar-collapsed header.site-header,html.topbar-collapsed body>header,html.topbar-collapsed header#workspace-topbar{display:none!important;}'
        + '#anthocyan-topbar-toggle,#anthocyan-topbar-reopen{position:fixed;z-index:9999;cursor:pointer;border-radius:9999px;font-family:inherit;}'
        + '#anthocyan-topbar-toggle{top:76px;right:12px;width:30px;height:30px;background:rgba(15,23,42,.82);color:#fff;border:1px solid rgba(255,255,255,.25);font-size:13px;line-height:1;}'
        + '#anthocyan-topbar-reopen{top:10px;left:50%;transform:translateX(-50%);padding:6px 16px;background:rgba(15,23,42,.88);color:#fff;border:1px solid rgba(255,255,255,.25);font-size:12px;font-weight:700;display:none;}'
        + 'html.topbar-collapsed #anthocyan-topbar-toggle{display:none;}'
        + 'html.topbar-collapsed #anthocyan-topbar-reopen{display:block;}';
      var st = document.createElement('style');
      st.id = 'anthocyan-topbar-css';
      st.textContent = css;
      (document.head || document.documentElement).appendChild(st);
      var root = document.documentElement;
      function set(closed) {
        try {
          if (closed) root.classList.add('topbar-collapsed');
          else root.classList.remove('topbar-collapsed');
          store(closed ? 'closed' : 'open');
          var t = document.getElementById('anthocyan-topbar-toggle');
          if (t) t.setAttribute('aria-label', closed ? 'Expand top bar' : 'Collapse top bar');
        } catch (e) {}
      }
      var toggle = document.createElement('button');
      toggle.id = 'anthocyan-topbar-toggle';
      toggle.title = 'Collapse top bar';
      toggle.setAttribute('aria-label', 'Collapse top bar');
      toggle.textContent = '^';
      toggle.addEventListener('click', function () { set(true); });
      var reopen = document.createElement('button');
      reopen.id = 'anthocyan-topbar-reopen';
      reopen.title = 'Expand top bar';
      reopen.setAttribute('aria-label', 'Expand top bar');
      reopen.textContent = 'v Menu';
      reopen.addEventListener('click', function () { set(false); });
      document.body.appendChild(toggle);
      document.body.appendChild(reopen);
      if (stored() === 'closed') set(true);
    } catch (e) { /* never throw */ }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* Anthocyan AI: equation auto-fit. Scales wide MathJax to its box width so
 * long math never needs a horizontal scrollbar (page scrolls vertically
 * only). Idempotent: safe to run alongside any other math hooks. Never throws. */
(function () {
  'use strict';
  function fit() {
    var nodes;
    try { nodes = document.querySelectorAll('mjx-container'); } catch (e) { return; }
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.closest && el.closest('mjx-assistive-mml')) continue;
      try {
        if (el.classList) el.classList.remove('math-scroll');
        var pct = 100;
        for (var k = 0; k < 3; k++) {
          el.style.fontSize = pct === 100 ? '' : pct.toFixed(1) + '%';
          var sw = el.scrollWidth, cw = el.clientWidth;
          if (!(cw > 0 && sw > cw + 2)) break;
          pct = Math.max(50, Math.floor(pct * cw / sw * 10) / 10);
          if (pct === 50) {
            el.style.fontSize = '50%';
            break;
          }
        }
        el.style.fontSize = pct === 100 ? '' : pct.toFixed(1) + '%';
      } catch (e) {}
    }
  }
  var armed = false;
  function arm() {
    if (armed) return;
    armed = true;
    try {
      var t = null;
      window.addEventListener('resize', function () {
        if (t) clearTimeout(t);
        t = setTimeout(fit, 200);
      });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { fit(); }).catch(function () {});
      }
      setTimeout(fit, 1200);
      setTimeout(fit, 3000);
    } catch (e) {}
  }
  function boot() {
    arm();
    try {
      /* Never typeset while MathJax startup is pending: a poll-fired
       * typesetPromise racing MathJax's own startup typeset reuses stale
       * text-node offsets and throws IndexSizeError in splitText. Wait for
       * BOTH typesetPromise and startup.promise (a seeded startup.promise
       * alone may be a placeholder resolved before the CDN bundle loads,
       * so typesetPromise must also exist), then chain this typeset onto
       * startup completion. Any rejection/throw is swallowed. */
      var chained = false;
      function chainOnStartup() {
        if (chained) return;
        chained = true;
        try {
          var mj = window.MathJax;
          var start = mj.startup.promise.then(function () {
            try {
              var p = mj.typesetPromise();
              if (p && typeof p.then === 'function') {
                p.then(function () { fit(); }).catch(function () {});
              } else fit();
            } catch (e) { try { fit(); } catch (e2) {} }
          });
          if (start && typeof start.catch === 'function') start.catch(function () {});
        } catch (e) {}
      }
      function ready() {
        try {
          var mj = window.MathJax;
          return !!(mj && mj.typesetPromise && mj.startup && mj.startup.promise);
        } catch (e) { return false; }
      }
      if (ready()) chainOnStartup();
      else {
        var n = 0;
        var timer = setInterval(function () {
          n++;
          if (ready()) {
            clearInterval(timer);
            chainOnStartup();
          } else if (n > 40) {
            clearInterval(timer);
            /* Startup never appeared but a typeset API does (MathJax
             * without a startup phase): last-resort typeset, guarded. */
            try {
              var mj2 = window.MathJax;
              if (mj2 && mj2.typesetPromise && !mj2.startup) {
                var p2 = mj2.typesetPromise();
                if (p2 && typeof p2.then === 'function') {
                  p2.then(function () { fit(); }).catch(function () {});
                } else fit();
              }
            } catch (e) {}
          }
        }, 250);
      }
    } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

/* Anthocyan AI: sim Reset really resets. Sim runtimes restart their internal
 * clock/state but leave sliders where the user dragged them, so on
 * parameter-driven engines Reset looked inert. Record each range's initial
 * value as it appears and restore it (with input events) when Reset is hit. */
(function () {
  'use strict';
  var specSliders = null;
  var specTried = false;
  var rangeCount = 0;
  function getSpecs() {
    if (specTried) return specSliders;
    specTried = true;
    try {
      var el = document.getElementById('lesson-data');
      if (!el) return null;
      var d = JSON.parse(el.textContent || '{}');
      var list = [];
      function push(sim) { if (sim && sim.sliders) sim.sliders.forEach(function (s) { list.push(s); }); }
      if (d.content) {
        push(d.content.sim);
        (d.content.chapters || []).forEach(function (c) { if (c && c.miniSim) push(c.miniSim); });
      }
      specSliders = list.length ? list : null;
    } catch (e) {}
    return specSliders;
  }
  function record(root) {
    var ranges = [];
    try {
      if (root && root.nodeType === 1) {
        if (root.tagName === 'INPUT' && root.type === 'range') ranges.push(root);
        if (root.querySelectorAll) {
          var found = root.querySelectorAll('input[type="range"]');
          for (var i = 0; i < found.length; i++) ranges.push(found[i]);
        }
      }
    } catch (e) {}
    for (var j = 0; j < ranges.length; j++) {
      var el = ranges[j];
      if (el.dataset && el.dataset.anthInit === undefined) {
        var idx = rangeCount++;
        el.dataset.anthIdx = String(idx);
        /* Repair the runtime's string-compare min/max clobber from the spec. */
        try {
          var specs = getSpecs();
          var sp = specs && specs[idx];
          if (sp) {
            if (sp.max !== undefined && String(el.max) !== String(sp.max)) el.max = sp.max;
            if (sp.min !== undefined && String(el.min) !== String(sp.min)) el.min = sp.min;
            if (sp.step !== undefined && String(el.step) !== String(sp.step)) el.step = sp.step;
            if (sp.value !== undefined) el.value = sp.value;
          }
        } catch (e) {}
        try { el.dataset.anthInit = String(el.value); } catch (e) {}
      }
    }
  }
  function scanAll() {
    try {
      var all = document.querySelectorAll('input[type="range"]');
      for (var i = 0; i < all.length; i++) record(all[i]);
    } catch (e) {}
  }
  try {
    document.addEventListener('click', function (ev) {
      var btn = null;
      try { btn = ev.target && ev.target.closest ? ev.target.closest('button') : null; } catch (e) {}
      if (!btn) return;
      var isReset = false;
      try {
        isReset = btn.classList.contains('sim-btn') || (btn.id || '').indexOf('reset') >= 0;
      } catch (e) {}
      if (!isReset) return;
      var label = '';
      try { label = (btn.textContent || '').trim(); } catch (e) {}
      if (label !== 'Reset') return;
      var box = null;
      try { box = btn.closest('.sim-block'); } catch (e) {}
      if (!box) return;
      var ranges = box.querySelectorAll('input[type="range"]');
      for (var i = 0; i < ranges.length; i++) {
        var el = ranges[i];
        var init = (el.dataset && el.dataset.anthInit !== undefined) ? el.dataset.anthInit : el.defaultValue;
        if (init === undefined || init === null || init === '') continue;
        try {
          el.value = init;
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        } catch (e) {}
      }
    }, true);
  } catch (e) {}
  function arm() {
    scanAll();
    try {
      var mo = new MutationObserver(function (muts) {
        for (var i = 0; i < muts.length; i++) {
          var adds = muts[i].addedNodes;
          for (var j = 0; j < adds.length; j++) record(adds[j]);
        }
      });
      if (document.body) mo.observe(document.body, { childList: true, subtree: true });
    } catch (e) {}
    try { window.addEventListener('load', scanAll); } catch (e) {}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arm);
  else arm();
})();

/* Anthocyan AI: quiz bridge. Some lesson runtimes keep their QUIZ array
 * IIFE-local, leaving the shared quiz engine with an empty test. Publish the
 * lesson-data quiz on window.QUIZ when the page has not done so itself. */
(function () {
  'use strict';
  function bridge() {
    try {
      if (Array.isArray(window.QUIZ) && window.QUIZ.length) return true;
      var el = document.getElementById('lesson-data');
      if (!el) return false;
      var d = JSON.parse(el.textContent || '{}');
      if (d && Array.isArray(d.quiz) && d.quiz.length) { window.QUIZ = d.quiz; return true; }
    } catch (e) {}
    return false;
  }
  function arm() {
    if (bridge()) return;
    var n = 0;
    var t = setInterval(function () { n++; if (bridge() || n > 20) clearInterval(t); }, 250);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arm);
  else arm();
})();
