'use strict';
/* Anthocyan AI — floating page-help widget (ai_help.js).
 * Self-injecting vanilla script: floating "?" button + "Ask about this page" panel.
 * Depends only on window.AIHub at runtime; renders nothing when AI is unavailable.
 * Works from http(s) and file:// (no fetches, no modules, no external assets). */
(function () {
  'use strict';

  var HELP_ROUTE = 'help';
  var WAIT_MS = 5000;
  var POLL_MS = 100;
  var MAX_CONTEXT_CHARS = 1500;
  var MAX_TOKENS = 400;
  var STYLE_ID = 'ah-style';
  var initialized = false;

  function localEsc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function escHtml(s) {
    try {
      if (window.AIHub && typeof window.AIHub.esc === 'function') {
        return window.AIHub.esc(s);
      }
    } catch (e) { /* fall through to local escaper */ }
    return localEsc(s);
  }

  function detectPageType() {
    var url = '';
    var path = '';
    var title = '';
    try { url = String(location.href || '').toLowerCase(); } catch (e) {}
    try { path = String(location.pathname || '').toLowerCase(); } catch (e) {}
    try { title = String(document.title || '').toLowerCase(); } catch (e) {}
    if (url.indexOf('lesson_builder') !== -1 || url.indexOf('builder') !== -1 ||
        url.indexOf('manual') !== -1 || path.indexOf('about.html') !== -1) {
      return 'manual';
    }
    if (/(^|\/)8\.[01]\.html/.test(path) || url.indexOf('workspace') !== -1 ||
        title.indexOf('workspace') !== -1) {
      return 'workspace';
    }
    if (path.indexOf('lessons.html') !== -1 || title.indexOf('lessons') !== -1 ||
        title.indexOf('library') !== -1) {
      return 'library';
    }
    if (url.indexOf('/lessons/') !== -1 || /(^|\/)[67]\.\d+\.html/.test(path) ||
        title.indexOf('lesson') !== -1) {
      return 'lesson';
    }
    return 'manual';
  }

  function suggestionsFor(type) {
    if (type === 'workspace') {
      return [
        'What can I do in this workspace?',
        'How do I run a lesson activity here?',
        'Where do my results get saved?'
      ];
    }
    if (type === 'library') {
      return [
        'How are the lessons organized?',
        'Where should I start?',
        'How do I open a lesson?'
      ];
    }
    if (type === 'lesson') {
      return [
        'What will I learn on this page?',
        'How do I complete this lesson?',
        'What should I try first here?'
      ];
    }
    return [
      'What is Anthocyan AI?',
      'How do I build a lesson?',
      'How does the AI help work?'
    ];
  }

  function buildPageContext() {
    var parts = [];
    try { parts.push('Title: ' + (document.title || '(untitled)')); } catch (e) {}
    try {
      var meta = document.querySelector('meta[name="description"]');
      if (meta && meta.getAttribute('content')) {
        parts.push('Description: ' + meta.getAttribute('content'));
      }
    } catch (e) {}
    try {
      var h1 = document.querySelector('h1');
      if (h1 && h1.textContent) {
        parts.push('Heading: ' + h1.textContent.trim().replace(/\s+/g, ' '));
      }
    } catch (e) {}
    try {
      var root = document.querySelector('main') ||
        document.querySelector('article') || document.body;
      var text = '';
      if (root) {
        text = root.innerText || root.textContent || '';
      }
      text = String(text).replace(/\s+/g, ' ').trim();
      if (text) {
        parts.push('Page text: ' + text.slice(0, MAX_CONTEXT_CHARS));
      }
    } catch (e) {}
    return parts.join('\n');
  }

  function systemPrompt() {
    return 'You are the concise Anthocyan AI site assistant inside a small help panel. ' +
      'Answer ONLY from the supplied visible page context plus general Anthocyan AI product knowledge. ' +
      'If the answer is not in the page context and is not general product knowledge, say so plainly instead of guessing. ' +
      'Use plain text with short lines. No markdown tables, no code fences, no emojis. Keep answers under 120 words.';
  }

  function cssText() {
    return [
      '.ah-fab{position:fixed;right:20px;bottom:20px;width:52px;height:52px;border-radius:50%;',
      'border:none;background:#4f46e5;color:#ffffff;font-size:24px;font-weight:700;line-height:1;cursor:pointer;',
      'box-shadow:0 4px 16px rgba(0,0,0,0.35);z-index:2147483646;display:flex;align-items:center;',
      'justify-content:center;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;}',
      '.ah-fab:hover{background:#4338ca;}',
      '.ah-fab.ah-hidden{display:none;}',
      '.ah-panel{position:fixed;right:16px;bottom:84px;width:340px;max-width:92vw;max-height:70vh;',
      'display:none;flex-direction:column;background:#111827;color:#f9fafb;border:1px solid #374151;',
      'border-radius:12px;box-shadow:0 8px 32px rgba(0,0,0,0.45);z-index:2147483647;overflow:hidden;',
      'font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;}',
      '.ah-panel.ah-open{display:flex;}',
      '.ah-header{display:flex;align-items:center;justify-content:space-between;padding:10px 12px;',
      'background:#1f2937;border-bottom:1px solid #374151;}',
      '.ah-title{font-size:14px;font-weight:600;color:#f9fafb;}',
      '.ah-close{background:transparent;border:none;color:#9ca3af;font-size:18px;cursor:pointer;',
      'line-height:1;padding:2px 6px;}',
      '.ah-close:hover{color:#ffffff;}',
      '.ah-body{padding:10px 12px;overflow-y:auto;min-height:120px;max-height:40vh;',
      'font-size:13px;line-height:1.5;color:#f9fafb;}',
      '.ah-body p{margin:0 0 8px;}',
      '.ah-q{color:#c7d2fe;font-weight:600;margin:10px 0 4px;font-size:13px;}',
      '.ah-a{color:#f9fafb;}',
      '.ah-suggest{display:flex;flex-direction:column;gap:6px;margin:8px 0;}',
      '.ah-sug-btn{background:#1f2937;color:#e5e7eb;border:1px solid #4b5563;border-radius:8px;',
      'padding:7px 9px;font-size:12.5px;text-align:left;cursor:pointer;}',
      '.ah-sug-btn:hover{background:#374151;}',
      '.ah-inputrow{display:flex;gap:6px;padding:10px 12px;border-top:1px solid #374151;background:#1f2937;}',
      '.ah-input{flex:1;min-width:0;background:#111827;color:#f9fafb;border:1px solid #4b5563;',
      'border-radius:8px;padding:8px;font-size:13px;}',
      '.ah-send{background:#4f46e5;color:#ffffff;border:none;border-radius:8px;padding:8px 12px;',
      'font-size:13px;font-weight:600;cursor:pointer;}',
      '.ah-send:hover{background:#4338ca;}',
      '.ah-send:disabled{opacity:0.6;cursor:default;}',
      '.ah-loading{color:#9ca3af;font-size:13px;margin:0 0 8px;}',
      '.ah-loading span{animation:ah-blink 1.2s infinite;display:inline-block;}',
      '.ah-loading span:nth-child(2){animation-delay:0.2s;}',
      '.ah-loading span:nth-child(3){animation-delay:0.4s;}',
      '@keyframes ah-blink{0%,100%{opacity:0.2;}50%{opacity:1;}}',
      '.ah-error{color:#fca5a5;font-size:13px;margin:0 0 8px;}',
      '@media (max-width:480px){.ah-panel{right:4vw;left:4vw;width:auto;bottom:80px;}}'
    ].join('\n');
  }

  function init() {
    if (initialized) { return; }
    initialized = true;

    if (!document.getElementById(STYLE_ID)) {
      var style = document.createElement('style');
      style.id = STYLE_ID;
      style.type = 'text/css';
      if (style.styleSheet) {
        style.styleSheet.cssText = cssText();
      } else {
        style.appendChild(document.createTextNode(cssText()));
      }
      (document.head || document.documentElement).appendChild(style);
    }

    var mount = document.body || document.documentElement;

    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'ah-fab ah-hidden';
    fab.setAttribute('aria-label', 'Ask about this page');
    fab.textContent = '?';
    mount.appendChild(fab);

    var panel = document.createElement('div');
    panel.className = 'ah-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Ask about this page');

    var header = document.createElement('div');
    header.className = 'ah-header';
    var title = document.createElement('span');
    title.className = 'ah-title';
    title.textContent = 'Ask about this page';
    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.className = 'ah-close';
    closeBtn.setAttribute('aria-label', 'Close help panel');
    closeBtn.textContent = '\u00d7';
    header.appendChild(title);
    header.appendChild(closeBtn);

    var body = document.createElement('div');
    body.className = 'ah-body';

    var inputRow = document.createElement('div');
    inputRow.className = 'ah-inputrow';
    var input = document.createElement('input');
    input.type = 'text';
    input.className = 'ah-input';
    input.setAttribute('placeholder', 'Type your question...');
    input.setAttribute('aria-label', 'Your question');
    var sendBtn = document.createElement('button');
    sendBtn.type = 'button';
    sendBtn.className = 'ah-send';
    sendBtn.textContent = 'Send';
    inputRow.appendChild(input);
    inputRow.appendChild(sendBtn);

    panel.appendChild(header);
    panel.appendChild(body);
    panel.appendChild(inputRow);
    mount.appendChild(panel);

    var openedOnce = false;
    var busy = false;

    function scrollBody() {
      try { body.scrollTop = body.scrollHeight; } catch (e) {}
    }

    function setBusy(on) {
      busy = on;
      input.disabled = on;
      sendBtn.disabled = on;
    }

    function showSuggestions() {
      var wrap = document.createElement('div');
      wrap.className = 'ah-suggest';
      var list = suggestionsFor(detectPageType());
      for (var i = 0; i < list.length; i++) {
        (function (q) {
          var b = document.createElement('button');
          b.type = 'button';
          b.className = 'ah-sug-btn';
          b.textContent = q;
          b.addEventListener('click', function () { sendQuestion(q); });
          wrap.appendChild(b);
        })(list[i]);
      }
      body.appendChild(wrap);
      scrollBody();
    }

    function clearSuggestions() {
      var s = body.querySelector('.ah-suggest');
      if (s && s.parentNode) { s.parentNode.removeChild(s); }
    }

    function appendQuestion(q) {
      var d = document.createElement('div');
      d.className = 'ah-q';
      d.textContent = q;
      body.appendChild(d);
    }

    function appendAnswer(text) {
      var paras = String(text).split(/\n\s*\n/);
      var any = false;
      for (var i = 0; i < paras.length; i++) {
        var t = paras[i].replace(/^\s+|\s+$/g, '');
        if (!t) { continue; }
        any = true;
        var p = document.createElement('p');
        p.className = 'ah-a';
        p.innerHTML = escHtml(t).replace(/\n/g, '<br>');
        body.appendChild(p);
      }
      if (!any) {
        var p2 = document.createElement('p');
        p2.className = 'ah-a';
        p2.textContent = '(Empty reply from AI.)';
        body.appendChild(p2);
      }
    }

    function appendError(err) {
      var msg = 'Unknown error';
      if (err) {
        if (err.message) { msg = err.message; }
        else { msg = String(err); }
      }
      var d = document.createElement('div');
      d.className = 'ah-error';
      d.textContent = 'AI error: ' + msg;
      body.appendChild(d);
    }

    function showLoading() {
      var d = document.createElement('div');
      d.className = 'ah-loading';
      d.appendChild(document.createTextNode('Thinking '));
      for (var i = 0; i < 3; i++) {
        var s = document.createElement('span');
        s.textContent = '.';
        d.appendChild(s);
      }
      body.appendChild(d);
      scrollBody();
      return d;
    }

    function removeLoader(d) {
      if (d && d.parentNode) { d.parentNode.removeChild(d); }
    }

    function sendQuestion(preset) {
      if (busy) { return; }
      var q = '';
      if (typeof preset === 'string') { q = preset; }
      else { q = input.value; }
      q = String(q || '').replace(/^\s+|\s+$/g, '');
      if (!q) { return; }
      input.value = '';
      clearSuggestions();
      appendQuestion(q);
      var loader = showLoading();
      setBusy(true);
      var userMsg = 'Page context:\n' + buildPageContext() + '\n\nQuestion: ' + q;
      var result;
      try {
        result = window.AIHub.complete(HELP_ROUTE, {
          system: systemPrompt(),
          user: userMsg,
          maxTokens: MAX_TOKENS
        });
      } catch (err) {
        result = null;
        removeLoader(loader);
        appendError(err);
        setBusy(false);
        scrollBody();
        return;
      }
      Promise.resolve(result).then(function (answer) {
        removeLoader(loader);
        appendAnswer(answer === null || answer === undefined ? '' : String(answer));
        setBusy(false);
        scrollBody();
      }, function (err) {
        removeLoader(loader);
        appendError(err);
        setBusy(false);
        scrollBody();
      });
    }

    function refreshVisibility() {
      var ok = false;
      try {
        ok = !!(window.AIHub && typeof window.AIHub.resolve === 'function' &&
          window.AIHub.resolve(HELP_ROUTE));
      } catch (e) {
        ok = false;
      }
      if (ok) {
        fab.classList.remove('ah-hidden');
      } else {
        fab.classList.add('ah-hidden');
        panel.classList.remove('ah-open');
      }
    }

    function togglePanel(force) {
      var open = panel.classList.contains('ah-open');
      var next = (typeof force === 'boolean') ? force : !open;
      if (next) {
        panel.classList.add('ah-open');
        if (!openedOnce) {
          openedOnce = true;
          showSuggestions();
        }
        try { input.focus(); } catch (e) {}
      } else {
        panel.classList.remove('ah-open');
        try { fab.focus(); } catch (e) {}
      }
    }

    fab.addEventListener('click', function () { togglePanel(); });
    closeBtn.addEventListener('click', function () { togglePanel(false); });
    sendBtn.addEventListener('click', function () { sendQuestion(); });
    input.addEventListener('keydown', function (ev) {
      if (ev && (ev.key === 'Enter' || ev.keyCode === 13)) {
        ev.preventDefault();
        sendQuestion();
      }
    });
    window.addEventListener('anthocyan:ai-routes', refreshVisibility);

    refreshVisibility();
  }

  function boot() {
    if (window.AIHub) {
      init();
      return;
    }
    var waited = 0;
    var timer = setInterval(function () {
      if (window.AIHub) {
        clearInterval(timer);
        init();
        return;
      }
      waited += POLL_MS;
      if (waited >= WAIT_MS) {
        clearInterval(timer);
      }
    }, POLL_MS);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
