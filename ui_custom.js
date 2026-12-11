/* Anthocyan AI: AI UI customizer.
 * The user describes a look in words; this module drafts theme-safe CSS via
 * the central AI hub (window.AIHub) and can preview, save, download, or
 * share that CSS. Plain script, no dependencies, file:// safe.
 */
(function () {
  'use strict';

  var PREVIEW_ID = 'anthocyan-ui-preview';
  var PATCH_KEY = 'anthocyan_ui_patch';
  var PATCH_STYLE_ID = 'anthocyan-ui-patch';
  var HUB_WAIT_MS = 5000;
  var POLL_STEP_MS = 100;
  var PROMPT_MAX = 800;
  var FORM_FALLBACK = 'https://forms.gle/UQoUdVZFrzYK3BBj8';

  var SYSTEM_PROMPT = [
    'You restyle the Anthocyan AI study site with custom CSS.',
    'Reply with ONLY a CSS block: raw CSS text, no markdown fences, no explanations, no HTML.',
    'Rules:',
    '- Keep selectors :root-safe: only override custom properties on :root, never wipe base styles.',
    '- Never hide, remove, or collapse navigation, main content, buttons, inputs, or text (no display:none or visibility:hidden on app chrome or content).',
    '- Keep both light and dark themes usable: scope theme-specific rules with [data-theme="light"] / [data-theme="dark"] selectors or .dark descendant selectors where needed, and keep contrast readable in both.',
    '- Prefer overriding theme variables (--bg, --surface, --ink, --accent) and small component tweaks over large rewrites.',
    '- The CSS must parse as a standalone stylesheet.'
  ].join('\n');

  function hub() {
    try {
      return window.AIHub || null;
    } catch (e) {
      return null;
    }
  }

  /* Resolve the central hub, waiting up to timeoutMs for late-loading scripts. */
  function waitForHub(timeoutMs) {
    var h = hub();
    if (h) return Promise.resolve(h);
    var limit = typeof timeoutMs === 'number' ? timeoutMs : HUB_WAIT_MS;
    return new Promise(function (resolve) {
      var waited = 0;
      var timer = window.setInterval(function () {
        var found = hub();
        waited += POLL_STEP_MS;
        if (found || waited >= limit) {
          window.clearInterval(timer);
          resolve(found);
        }
      }, POLL_STEP_MS);
    });
  }

  function getThemeFacts() {
    var facts = [];
    try {
      var root = document.documentElement;
      var theme = root.getAttribute('data-theme') || '(none)';
      facts.push('data-theme="' + theme + '"');
      var dark = false;
      try { dark = root.classList.contains('dark'); } catch (e) { dark = false; }
      facts.push('.dark class ' + (dark ? 'present' : 'absent'));
      var cs = null;
      try { cs = window.getComputedStyle(root); } catch (e) { cs = null; }
      var names = ['--bg', '--surface', '--ink', '--accent'];
      for (var i = 0; i < names.length; i++) {
        var val = '';
        if (cs) {
          try { val = cs.getPropertyValue(names[i]).trim(); } catch (e) { val = ''; }
        }
        facts.push(names[i] + ': ' + (val || '(unset)'));
      }
    } catch (e) {
      facts.push('(theme facts unavailable)');
    }
    return facts.join('; ');
  }

  function stripFences(reply) {
    var text = typeof reply === 'string' ? reply : '';
    text = text.replace(/```[a-zA-Z0-9_-]*\s*/g, '').replace(/```/g, '');
    return text.trim();
  }

  /* Validate by parsing in a temporary <style>: it is attached only long
   * enough to read cssRules synchronously (no paint happens), then removed. */
  function validateCSS(css) {
    var text = typeof css === 'string' ? css.trim() : '';
    if (!text) throw new Error('AI returned invalid CSS');
    var host = document.head || document.documentElement;
    var style = document.createElement('style');
    style.setAttribute('type', 'text/css');
    style.textContent = text;
    host.appendChild(style);
    var ok = false;
    try {
      var sheet = style.sheet;
      ok = !!(sheet && sheet.cssRules && sheet.cssRules.length > 0);
    } catch (e) {
      ok = false;
    }
    if (style.parentNode) style.parentNode.removeChild(style);
    if (!ok) throw new Error('AI returned invalid CSS');
    return text;
  }

  function generate(prompt) {
    return waitForHub(HUB_WAIT_MS).then(function (h) {
      if (!h) throw new Error('AI hub not available');
      var route = null;
      try {
        route = typeof h.resolve === 'function' ? h.resolve('customizer') : null;
      } catch (e) {
        route = null;
      }
      if (!route) throw new Error('UI customizer has no AI route configured');
      var capped = (typeof prompt === 'string' ? prompt : '').slice(0, PROMPT_MAX);
      if (!capped.trim()) throw new Error('Describe the look you want first');
      var user = 'Live theme facts: ' + getThemeFacts() + '\nUser request: ' + capped;
      return h.complete('customizer', { system: SYSTEM_PROMPT, user: user, maxTokens: 1500 });
    }).then(function (reply) {
      var text = typeof reply === 'string' ? reply : '';
      if (!text && reply && typeof reply === 'object') {
        text = reply.text || reply.content || '';
      }
      return validateCSS(stripFences(text));
    });
  }

  function preview(css) {
    var text = typeof css === 'string' ? css : '';
    var existing = document.getElementById(PREVIEW_ID);
    if (!text.trim()) {
      if (existing && existing.parentNode) existing.parentNode.removeChild(existing);
      return '';
    }
    if (!existing) {
      var host = document.head || document.documentElement;
      existing = document.createElement('style');
      existing.id = PREVIEW_ID;
      existing.setAttribute('type', 'text/css');
      host.appendChild(existing);
    }
    existing.textContent = text;
    return text;
  }

  function previewContent() {
    try {
      var el = document.getElementById(PREVIEW_ID);
      return el ? (el.textContent || '') : '';
    } catch (e) {
      return '';
    }
  }

  function applyPatch(css) {
    var text = typeof css === 'string' ? css : '';
    var h = hub();
    var saved = false;
    if (h && h.uiPatch && typeof h.uiPatch.set === 'function') {
      try {
        h.uiPatch.set(text);
        saved = true;
      } catch (e) {
        saved = false;
      }
    }
    if (!saved) {
      try {
        if (text) window.localStorage.setItem(PATCH_KEY, text);
        else window.localStorage.removeItem(PATCH_KEY);
      } catch (e) { /* private mode */ }
    }
    try {
      if (typeof window.__applyUIPatch === 'function') window.__applyUIPatch(text);
    } catch (e) { /* loader may be absent */ }
    preview('');
    return text;
  }

  function current() {
    var h = hub();
    if (h && h.uiPatch && typeof h.uiPatch.get === 'function') {
      try {
        var v = h.uiPatch.get();
        if (typeof v === 'string') return v;
      } catch (e) { /* fall through to local fallbacks */ }
    }
    try {
      var saved = window.localStorage.getItem(PATCH_KEY);
      if (typeof saved === 'string') return saved;
    } catch (e) { /* ignore */ }
    try {
      var el = document.getElementById(PATCH_STYLE_ID);
      if (el) return el.textContent || '';
    } catch (e) { /* ignore */ }
    return '';
  }

  function download() {
    var css = previewContent() || current();
    if (!css || !css.trim()) throw new Error('No custom CSS to download yet');
    var blob = new Blob([css], { type: 'text/css' });
    var url = URL.createObjectURL(blob);
    try {
      var a = document.createElement('a');
      a.href = url;
      a.download = 'anthocyan-ui.css';
      if (document.body) document.body.appendChild(a);
      a.click();
      if (a.parentNode) a.parentNode.removeChild(a);
    } finally {
      window.setTimeout(function () {
        try { URL.revokeObjectURL(url); } catch (e) { /* ignore */ }
      }, 1000);
    }
    return true;
  }

  function shareURL() {
    var h = hub();
    var url = (h && h.FORM_URL) || FORM_FALLBACK;
    try {
      window.open(url, '_blank', 'noopener');
    } catch (e) { /* popup blocked */ }
    return url;
  }

  function resolveContainer(c) {
    if (!c) return null;
    if (typeof c === 'string') {
      var byId = document.getElementById(c.charAt(0) === '#' ? c.slice(1) : c);
      if (byId) return byId;
      try {
        return document.querySelector(c);
      } catch (e) {
        return null;
      }
    }
    if (c.nodeType === 1) return c;
    return null;
  }

  function mk(tag, className, text) {
    var el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  function styleButton(btn, primary) {
    btn.type = 'button';
    btn.className = primary
      ? 'rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50'
      : 'rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800';
  }

  function renderSettingsPanel(containerEl) {
    var host = resolveContainer(containerEl);
    if (!host) throw new Error('UI customizer panel needs a container element');
    while (host.firstChild) host.removeChild(host.firstChild);

    var lastCSS = '';

    var wrap = mk('section', 'space-y-3 rounded-xl border border-slate-300 bg-white p-4 shadow-sm dark:border-slate-700 dark:bg-slate-900');
    wrap.setAttribute('aria-label', 'UI customizer');

    wrap.appendChild(mk('h3', 'text-base font-semibold text-slate-900 dark:text-slate-100', 'UI customizer'));
    wrap.appendChild(mk('p', 'text-sm text-slate-600 dark:text-slate-300', 'Describe a look; AI drafts theme-safe CSS you can preview, apply, download, or share.'));

    var note = mk('div', 'rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-800 dark:border-amber-600 dark:bg-amber-950 dark:text-amber-200', 'AI styling is off: no model is routed to the UI customizer. Pick one in AI settings to enable this panel.');
    note.hidden = true;
    wrap.appendChild(note);

    var label = mk('label', 'block text-sm font-medium text-slate-700 dark:text-slate-200', 'Style prompt');
    var promptEl = mk('textarea', 'mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:border-indigo-500 focus:outline-none disabled:opacity-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:placeholder-slate-500');
    promptEl.rows = 3;
    promptEl.maxLength = PROMPT_MAX;
    promptEl.placeholder = 'e.g. Warm paper theme, amber accents, rounded cards and larger headings';
    label.appendChild(promptEl);
    wrap.appendChild(label);

    var genBtn = mk('button', '', 'Generate style');
    styleButton(genBtn, true);
    wrap.appendChild(genBtn);

    var status = mk('div', 'text-sm text-slate-600 dark:text-slate-300', '');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('role', 'status');
    wrap.appendChild(status);

    var detailsEl = mk('details', 'rounded-lg border border-slate-200 dark:border-slate-700');
    var summaryEl = mk('summary', 'cursor-pointer px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200', 'Preview CSS');
    var preEl = mk('pre', 'max-h-64 overflow-auto whitespace-pre-wrap break-words border-t border-slate-200 bg-slate-950 p-3 text-xs text-slate-100 dark:border-slate-700', '(no CSS generated yet)');
    detailsEl.appendChild(summaryEl);
    detailsEl.appendChild(preEl);
    wrap.appendChild(detailsEl);

    var row = mk('div', 'flex flex-wrap gap-2');
    var applyBtn = mk('button', '', 'Apply');
    var revertBtn = mk('button', '', 'Revert');
    var downloadBtn = mk('button', '', 'Download .css');
    var shareBtn = mk('button', '', 'Share via form');
    styleButton(applyBtn, false);
    styleButton(revertBtn, false);
    styleButton(downloadBtn, false);
    styleButton(shareBtn, false);
    row.appendChild(applyBtn);
    row.appendChild(revertBtn);
    row.appendChild(downloadBtn);
    row.appendChild(shareBtn);
    wrap.appendChild(row);

    host.appendChild(wrap);

    function setStatus(msg, isError) {
      status.textContent = msg || '';
      status.className = isError
        ? 'text-sm text-red-600 dark:text-red-400'
        : 'text-sm text-slate-600 dark:text-slate-300';
    }

    function refreshRoute() {
      var cred = null;
      var h = hub();
      if (h && typeof h.resolve === 'function') {
        try { cred = h.resolve('customizer'); } catch (e) { cred = null; }
      }
      var enabled = !!cred;
      note.hidden = enabled;
      promptEl.disabled = !enabled;
      genBtn.disabled = !enabled;
      applyBtn.disabled = !enabled;
    }

    genBtn.addEventListener('click', function () {
      if (genBtn.disabled) return;
      setStatus('Generating CSS...', false);
      genBtn.disabled = true;
      generate(promptEl.value).then(function (css) {
        lastCSS = css;
        preEl.textContent = css;
        detailsEl.open = true;
        preview(css);
        setStatus('Previewing generated CSS. Apply to keep it, or Revert to discard.', false);
      }).catch(function (err) {
        setStatus(err && err.message ? err.message : 'Generation failed', true);
      }).then(function () {
        refreshRoute();
      });
    });

    applyBtn.addEventListener('click', function () {
      if (applyBtn.disabled) return;
      try {
        var css = lastCSS || previewContent();
        if (!css || !css.trim()) {
          setStatus('Nothing to apply yet: generate a style first.', true);
          return;
        }
        applyPatch(css);
        lastCSS = css;
        setStatus('Custom style applied and saved.', false);
      } catch (err) {
        setStatus(err && err.message ? err.message : 'Apply failed', true);
      }
    });

    revertBtn.addEventListener('click', function () {
      try {
        var hadPreview = !!document.getElementById(PREVIEW_ID);
        preview('');
        lastCSS = '';
        preEl.textContent = '(no CSS generated yet)';
        detailsEl.open = false;
        var saved = current();
        if (hadPreview) {
          if (typeof window.__applyUIPatch === 'function') {
            try { window.__applyUIPatch(saved); } catch (e) { /* ignore */ }
          }
          setStatus(saved ? 'Preview discarded; saved style restored.' : 'Preview discarded.', false);
        } else if (saved) {
          var h = hub();
          if (h && h.uiPatch && typeof h.uiPatch.clear === 'function') {
            try { h.uiPatch.clear(); } catch (e) { /* ignore */ }
          } else {
            try { window.localStorage.removeItem(PATCH_KEY); } catch (e) { /* ignore */ }
          }
          if (typeof window.__applyUIPatch === 'function') {
            try { window.__applyUIPatch(''); } catch (e) { /* ignore */ }
          }
          setStatus('Saved customization cleared; default theme restored.', false);
        } else {
          setStatus('Nothing to revert.', false);
        }
      } catch (err) {
        setStatus(err && err.message ? err.message : 'Revert failed', true);
      }
    });

    downloadBtn.addEventListener('click', function () {
      try {
        download();
        setStatus('Downloaded anthocyan-ui.css.', false);
      } catch (err) {
        setStatus(err && err.message ? err.message : 'Download failed', true);
      }
    });

    shareBtn.addEventListener('click', function () {
      try {
        shareURL();
        setStatus('Feedback form opened in a new tab. Paste your CSS there to share it.', false);
      } catch (err) {
        setStatus(err && err.message ? err.message : 'Could not open the form', true);
      }
    });

    function onRoutes() { refreshRoute(); }
    window.addEventListener('anthocyan:ai-routes', onRoutes);
    document.addEventListener('anthocyan:ai-routes', onRoutes);

    refreshRoute();
    waitForHub(HUB_WAIT_MS).then(function () { refreshRoute(); });

    return wrap;
  }

  window.UICustom = {
    renderSettingsPanel: renderSettingsPanel,
    generate: generate,
    preview: preview,
    apply: applyPatch,
    current: current,
    download: download,
    shareURL: shareURL
  };
})();
