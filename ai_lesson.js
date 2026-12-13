'use strict';
/* Anthocyan AI — lesson-page AI module (ai_lesson.js).
 * Self-injecting floating toolbar for lessons/*.html. Vanilla JS, no deps,
 * file:// safe. Works without window.AIHub (non-AI parts only). */
(function () {
  if (window.__anthocyanLessonAI || !document || !document.body) return;

  var SLUG = (function () {
    try {
      var base = String(location.pathname || '').split('/').pop() || '';
      base = base.replace(/\.html?$/i, '').trim();
      if (base) return base.slice(0, 80);
    } catch (e) { /* ignore */ }
    try {
      var m = document.querySelector('#lesson-data');
      if (m) {
        var meta = JSON.parse(m.textContent || '{}').meta || {};
        if (meta.slug) return String(meta.slug).slice(0, 80);
      }
    } catch (e2) { /* ignore */ }
    return 'lesson';
  })();

  var hub = null;          /* resolved window.AIHub once usable */
  var hubWaitDone = false; /* true after the 5s wait window ends */
  var lastRecordSig = '';  /* quiz record dedupe signature */
  var busy = false;        /* an AI call is in flight */

  function $(sel, root) {
    try { return (root || document).querySelector(sel); }
    catch (e) { return null; }
  }
  function $all(sel, root) {
    try { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
    catch (e) { return []; }
  }
  function text(el) {
    try { return ((el && (el.innerText || el.textContent)) || '').replace(/\s+/g, ' ').trim(); }
    catch (e) { return ''; }
  }
  function esc(s) {
    try {
      if (hub && typeof hub.esc === 'function') return hub.esc(String(s));
    } catch (e) { /* fall through */ }
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------------- AIHub wait + feature visibility ---------------- */

  function hubUsable(h) {
    return !!(h && typeof h.resolve === 'function' && typeof h.complete === 'function');
  }
  function featureOn(feature) {
    try {
      if (!hubUsable(hub)) return false;
      return !!hub.resolve(feature);
    } catch (e) { return false; }
  }
  function waitForHub() {
    var waited = 0;
    var timer = setInterval(function () {
      try {
        if (hubUsable(window.AIHub)) {
          hub = window.AIHub;
          clearInterval(timer);
          hubWaitDone = true;
          refreshVisibility();
          maybeRecordQuiz();
          return;
        }
      } catch (e) { /* keep waiting */ }
      waited += 100;
      if (waited >= 5000) {
        clearInterval(timer);
        hubWaitDone = true;
        refreshVisibility();
      }
    }, 100);
  }
  function refreshVisibility() {
    try {
      var helperOn = featureOn('helper');
      var editorOn = featureOn('editor');
      $all('[data-ai-feature]').forEach(function (btn) {
        var f = btn.getAttribute('data-ai-feature');
        var show = (f === 'helper' && helperOn) || (f === 'editor' && editorOn);
        btn.style.display = show ? '' : 'none';
      });
    } catch (e) { /* never break the page */ }
  }
  try {
    window.addEventListener('anthocyan:ai-routes', function () {
      try {
        if (hubUsable(window.AIHub)) hub = window.AIHub;
        refreshVisibility();
      } catch (e) { /* ignore */ }
    });
  } catch (e) { /* ignore */ }

  function aiComplete(feature, system, user, maxTokens) {
    return new Promise(function (resolvePromise) {
      var done = function (v) { resolvePromise(v); };
      try {
        if (!hubUsable(hub)) { done(''); return; }
        var out = hub.complete(feature, { system: system, user: user, maxTokens: maxTokens });
        Promise.resolve(out).then(function (r) {
          try {
            if (typeof r === 'string') { done(r); return; }
            if (r && typeof r === 'object') {
              done(String(r.text || r.answer || r.content || r.message || ''));
              return;
            }
            done('');
          } catch (e) { done(''); }
        }, function () { done(''); });
      } catch (e) { done(''); }
    });
  }

  /* ---------------- lesson context helpers ---------------- */

  function lessonRoot() {
    return $('article.lesson') || $('main') || document.body;
  }
  function lessonSections() {
    var root = lessonRoot();
    var secs = $all('section[id]', root);
    if (!secs.length) secs = $all('section', root);
    return secs;
  }
  function viewportHeadings() {
    var out = [];
    try {
      var vh = window.innerHeight || 800;
      $all('article.lesson section h2, main section h2, article.lesson h2').forEach(function (h) {
        try {
          var r = h.getBoundingClientRect();
          if (r.bottom > 0 && r.top < vh) {
            var t = text(h);
            if (t && out.indexOf(t) < 0) out.push(t);
          }
        } catch (e) { /* skip */ }
      });
    } catch (e) { /* ignore */ }
    return out.slice(0, 6);
  }
  function articleText(maxChars) {
    try {
      var root = lessonRoot();
      var clone = root.cloneNode(true);
      $all('#ai-lesson-root, script, style, noscript', clone).forEach(function (n) {
        try { n.parentNode.removeChild(n); } catch (e) { /* ignore */ }
      });
      var t = ((clone.innerText || clone.textContent) || '').replace(/\s+/g, ' ').trim();
      return t.slice(0, maxChars || 2000);
    } catch (e) { return ''; }
  }
  function currentSection() {
    var secs = lessonSections().filter(function (s) {
      try { return !s.classList.contains('quiz-section') && s.id !== 'quiz'; }
      catch (e) { return true; }
    });
    if (!secs.length) secs = lessonSections();
    if (!secs.length) return null;
    var y = 0;
    try { y = (window.scrollY || window.pageYOffset || 0) + 140; } catch (e) { /* ignore */ }
    var best = secs[0];
    secs.forEach(function (s) {
      try { if (s.offsetTop <= y) best = s; } catch (e) { /* ignore */ }
    });
    return best;
  }
  function sectionHeading(sec) {
    var h = sec ? $('h1, h2, h3', sec) : null;
    return h ? text(h) : 'This section';
  }

  /* ---------------- quiz stats + recording ---------------- */

  function parsePair(s) {
    var m = String(s || '').match(/(\d+)\s*\/\s*(\d+)/);
    if (m) return { a: parseInt(m[1], 10), b: parseInt(m[2], 10) };
    return null;
  }
  function quizStats() {
    try {
      var cards = $all('.quiz-q');
      var total = cards.length;
      var correct = 0;
      var answered = 0;
      var wrong = [];
      var ring = parsePair(text($('.score-ring b')));
      if (ring) { correct = ring.a; total = ring.b || total; }
      var spanM = String(text($('.score-text span'))).match(/(\d+)\s+of\s+(\d+)\s+answered/);
      if (spanM) {
        answered = parseInt(spanM[1], 10);
        total = parseInt(spanM[2], 10) || total;
      }
      if (!spanM || !ring) {
        answered = 0; correct = 0;
        cards.forEach(function (c) {
          var st = c.getAttribute('data-state');
          if (st === 'correct') { answered++; correct++; }
          else if (st === 'wrong') { answered++; }
        });
        if (!total) total = cards.length;
      }
      cards.forEach(function (c) {
        if (c.getAttribute('data-state') !== 'wrong') return;
        if (wrong.length >= 5) return;
        var q = text($('.q-text', c)) || text(c).slice(0, 120);
        if (q) wrong.push(q.slice(0, 120));
      });
      var summaryShown = false;
      try {
        var sum = document.getElementById('quiz-summary');
        summaryShown = !!(sum && sum.classList.contains('show'));
      } catch (e) { /* ignore */ }
      return {
        total: total, answered: answered, correct: correct, wrong: wrong,
        attempted: answered > 0,
        complete: total > 0 && answered >= total
      };
    } catch (e) { return null; }
  }
  function maybeRecordQuiz() {
    try {
      var st = quizStats();
      if (!st || !st.complete) return;
      var sig = st.total + '/' + st.answered + '/' + st.correct;
      if (sig === lastRecordSig) return;
      if (!hub || !hub.personal || typeof hub.personal.recordQuiz !== 'function') return;
      lastRecordSig = sig;
      var pct = st.total ? (st.correct / st.total) * 100 : 0;
      hub.personal.recordQuiz(SLUG, pct, st.wrong.slice(0, 5));
    } catch (e) { /* never throw if quiz markup differs */ }
  }
  function watchQuiz() {
    try {
      var targets = [];
      ['quiz-list', 'quiz-summary'].forEach(function (id) {
        try {
          var el = document.getElementById(id);
          if (el) targets.push(el);
        } catch (e) { /* ignore */ }
      });
      var score = $('.quiz-score');
      if (score) targets.push(score);
      if (!targets.length) targets.push(document.body);
      if (typeof MutationObserver === 'function') {
        var deb = null;
        var obs = new MutationObserver(function () {
          if (deb) return;
          deb = setTimeout(function () {
            deb = null;
            maybeRecordQuiz();
          }, 400);
        });
        targets.forEach(function (t) {
          try {
            obs.observe(t, {
              childList: true, subtree: true,
              characterData: true, attributes: true,
              attributeFilter: ['data-state', 'class']
            });
          } catch (e) { /* ignore */ }
        });
      }
    } catch (e) { /* ignore */ }
    try { setInterval(maybeRecordQuiz, 2500); } catch (e) { /* ignore */ }
    try { setTimeout(maybeRecordQuiz, 1500); } catch (e) { /* ignore */ }
  }

  /* ---------------- styles + toolbar DOM ---------------- */

  var CSS = [
    '#ai-lesson-root{position:fixed;right:18px;bottom:18px;z-index:150;font-family:inherit;}',
    '#ai-lesson-fab{width:52px;height:52px;border-radius:50%;border:1px solid var(--line,#e1e7f0);',
    'background:linear-gradient(135deg,#0d9488,#0f766e);color:#fff;font-weight:800;font-size:1rem;',
    'box-shadow:var(--shadow-md,0 18px 40px -24px rgba(10,18,32,.28));cursor:pointer;}',
    ':root[data-theme="dark"] #ai-lesson-fab{background:linear-gradient(135deg,#5eead4,#2dd4bf);color:#04211d;}',
    '#ai-lesson-menu{position:absolute;right:0;bottom:62px;min-width:190px;padding:8px;border-radius:14px;',
    'background:var(--surface,#fff);border:1px solid var(--line,#e1e7f0);',
    'box-shadow:var(--shadow-md,0 18px 40px -24px rgba(10,18,32,.28));display:flex;flex-direction:column;gap:2px;}',
    '#ai-lesson-menu button{text-align:left;padding:9px 12px;border-radius:9px;font-size:.86rem;font-weight:600;',
    'color:var(--ink-2,#263549);background:transparent;border:0;cursor:pointer;}',
    '#ai-lesson-menu button:hover{background:var(--surface-3,#eef2f8);color:var(--ink,#0a1220);}',
    '#ai-lesson-panel{position:absolute;right:0;bottom:62px;width:min(360px,calc(100vw - 48px));max-height:min(480px,calc(100vh - 140px));',
    'display:flex;flex-direction:column;border-radius:16px;background:var(--surface,#fff);',
    'border:1px solid var(--line,#e1e7f0);box-shadow:var(--shadow-lg,0 42px 90px -42px rgba(10,18,32,.34));overflow:hidden;}',
    '#ai-lesson-menu[hidden],#ai-lesson-panel[hidden]{display:none;}',
    '.ail-panel-head{display:flex;align-items:center;gap:8px;padding:11px 14px;border-bottom:1px solid var(--line,#e1e7f0);',
    'background:var(--surface-2,#f8fafc);font-size:.85rem;font-weight:800;color:var(--ink,#0a1220);}',
    '.ail-panel-head button{margin-left:auto;width:28px;height:28px;border-radius:8px;border:1px solid var(--line,#e1e7f0);',
    'background:var(--surface,#fff);color:var(--muted,#566579);cursor:pointer;font-weight:700;}',
    '.ail-panel-body{padding:12px 14px;overflow:auto;color:var(--ink-2,#263549);font-size:.88rem;line-height:1.6;}',
    '.ail-panel-body p{margin:0 0 .7em;}',
    '.ail-panel-body details{margin:.5em 0;border:1px solid var(--line,#e1e7f0);border-radius:10px;padding:8px 10px;',
    'background:var(--surface-2,#f8fafc);}',
    '.ail-panel-body summary{cursor:pointer;font-weight:700;color:var(--ink,#0a1220);}',
    '.ail-row{display:flex;gap:8px;margin-top:10px;}',
    '#ai-lesson-input{flex:1;min-height:38px;padding:8px 10px;border-radius:10px;border:1px solid var(--line-2,#cbd5e4);',
    'background:var(--surface,#fff);color:var(--ink,#0a1220);font-size:.86rem;resize:vertical;}',
    '#ai-lesson-send{padding:8px 14px;border-radius:10px;border:0;font-weight:700;font-size:.85rem;cursor:pointer;',
    'background:linear-gradient(135deg,#0d9488,#0f766e);color:#fff;align-self:flex-end;}',
    ':root[data-theme="dark"] #ai-lesson-send{background:linear-gradient(135deg,#5eead4,#2dd4bf);color:#04211d;}',
    '#ai-lesson-send:disabled{opacity:.55;cursor:default;}',
    '.ail-note{padding:9px 11px;border-radius:10px;background:var(--accent-soft,rgba(13,148,136,.1));',
    'color:var(--accent-ink,#115e59);font-size:.83rem;margin-bottom:8px;}',
    '.ail-flash-head{font-weight:800;color:var(--ink,#0a1220);margin-bottom:6px;}',
    '#ai-lesson-toast{position:fixed;left:50%;bottom:26px;transform:translateX(-50%);max-width:min(440px,calc(100vw - 40px));',
    'padding:10px 16px;border-radius:12px;background:var(--ink,#0a1220);color:var(--bg,#f3f5fa);',
    'font-size:.85rem;font-weight:600;box-shadow:var(--shadow-md,0 18px 40px -24px rgba(10,18,32,.28));z-index:160;}'
  ].join('\n');

  var elMenu, elPanel, elPanelTitle, elAskView, elResultView, elInput, elAnswer, elResult, elSend, elToast;
  var toastTimer = null;

  function buildUI() {
    var style = document.createElement('style');
    style.id = 'ai-lesson-style';
    style.textContent = CSS;
    document.head.appendChild(style);

    var root = document.createElement('div');
    root.id = 'ai-lesson-root';

    var fab = document.createElement('button');
    fab.id = 'ai-lesson-fab';
    fab.type = 'button';
    fab.textContent = 'AI';
    fab.setAttribute('aria-label', 'Lesson AI tools');
    fab.setAttribute('title', 'Lesson AI tools');
    root.appendChild(fab);

    elMenu = document.createElement('div');
    elMenu.id = 'ai-lesson-menu';
    elMenu.hidden = true;
    elMenu.setAttribute('role', 'menu');
    var items = [
      { label: 'Ask about this lesson', feat: 'helper', run: openAsk },
      { label: 'Simplify selection', feat: 'editor', run: function () { rewriteSelection('simplify'); } },
      { label: 'Expand selection', feat: 'editor', run: function () { rewriteSelection('expand'); } },
      { label: 'Quiz me on this section', feat: 'editor', run: quizMe },
      { label: 'Download lesson', feat: null, run: downloadLesson },
      { label: 'Contribute a fix', feat: null, run: contribute }
    ];
    items.forEach(function (it) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = it.label;
      b.setAttribute('role', 'menuitem');
      if (it.feat) b.setAttribute('data-ai-feature', it.feat);
      b.addEventListener('click', function () {
        elMenu.hidden = true;
        elPanel.hidden = true;
        it.run();
      });
      elMenu.appendChild(b);
    });
    root.appendChild(elMenu);

    elPanel = document.createElement('div');
    elPanel.id = 'ai-lesson-panel';
    elPanel.hidden = true;
    elPanel.setAttribute('role', 'dialog');
    elPanel.setAttribute('aria-label', 'Lesson AI panel');
    var head = document.createElement('div');
    head.className = 'ail-panel-head';
    elPanelTitle = document.createElement('span');
    elPanelTitle.textContent = 'Lesson AI';
    head.appendChild(elPanelTitle);
    var close = document.createElement('button');
    close.type = 'button';
    close.textContent = 'X';
    close.setAttribute('aria-label', 'Close panel');
    close.addEventListener('click', function () { elPanel.hidden = true; });
    head.appendChild(close);
    elPanel.appendChild(head);

    var body = document.createElement('div');
    body.className = 'ail-panel-body';

    elAskView = document.createElement('div');
    elAnswer = document.createElement('div');
    var hint = document.createElement('div');
    hint.className = 'ail-note';
    hint.textContent = 'Ask about this lesson. Answers come only from the lesson text.';
    elAnswer.appendChild(hint);
    elAskView.appendChild(elAnswer);
    var row = document.createElement('div');
    row.className = 'ail-row';
    elInput = document.createElement('textarea');
    elInput.id = 'ai-lesson-input';
    elInput.rows = 2;
    elInput.placeholder = 'Type your question...';
    elInput.setAttribute('aria-label', 'Your question');
    row.appendChild(elInput);
    elSend = document.createElement('button');
    elSend.id = 'ai-lesson-send';
    elSend.type = 'button';
    elSend.textContent = 'Ask';
    elSend.addEventListener('click', sendAsk);
    row.appendChild(elSend);
    elInput.addEventListener('keydown', function (ev) {
      if ((ev.key === 'Enter' && !ev.shiftKey) || ev.keyCode === 13 && !ev.shiftKey) {
        ev.preventDefault();
        sendAsk();
      }
    });
    elAskView.appendChild(row);
    elAskView.hidden = true;
    body.appendChild(elAskView);

    elResultView = document.createElement('div');
    elResult = document.createElement('div');
    elResultView.appendChild(elResult);
    elResultView.hidden = true;
    body.appendChild(elResultView);

    elPanel.appendChild(body);
    root.appendChild(elPanel);
    document.body.appendChild(root);

    elToast = document.createElement('div');
    elToast.id = 'ai-lesson-toast';
    elToast.hidden = true;
    elToast.setAttribute('role', 'status');
    document.body.appendChild(elToast);

    fab.addEventListener('click', function () {
      var opening = elMenu.hidden;
      elMenu.hidden = !opening;
      if (!opening) elPanel.hidden = true;
    });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' || ev.keyCode === 27) {
        elMenu.hidden = true;
        elPanel.hidden = true;
      }
    });
  }

  function toast(msg) {
    try {
      elToast.textContent = String(msg);
      elToast.hidden = false;
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(function () { elToast.hidden = true; }, 3200);
    } catch (e) { /* ignore */ }
  }
  function showPanel(title, view) {
    try {
      elPanelTitle.textContent = title;
      elAskView.hidden = view !== 'ask';
      elResultView.hidden = view !== 'result';
      elPanel.hidden = false;
    } catch (e) { /* ignore */ }
  }
  function para(parent, s) {
    var p = document.createElement('p');
    p.textContent = s;
    parent.appendChild(p);
  }
  function renderParagraphs(parent, s) {
    var parts = String(s || '').split(/\n\s*\n|\n/).map(function (x) { return x.trim(); })
      .filter(function (x) { return !!x; });
    if (!parts.length) para(parent, 'No answer was returned. Please try again.');
    parts.forEach(function (x) { para(parent, x); });
  }
  function clearEl(el) {
    while (el && el.firstChild) el.removeChild(el.firstChild);
  }

  /* ---------------- Ask ---------------- */

  function askContext() {
    var bits = [];
    try { bits.push('Page title: ' + (document.title || SLUG)); } catch (e) { /* ignore */ }
    try {
      var h1 = text($('h1'));
      if (h1) bits.push('Main heading: ' + h1);
    } catch (e) { /* ignore */ }
    var heads = viewportHeadings();
    if (heads.length) bits.push('Sections in view: ' + heads.join(' | '));
    var art = articleText(2000);
    if (art) bits.push('Lesson text: ' + art);
    try {
      var st = quizStats();
      if (st && st.attempted) bits.push('Last quiz score: ' + st.correct + ' of ' + st.total + ' correct.');
    } catch (e) { /* ignore */ }
    return bits.join('\n');
  }
  function openAsk() {
    showPanel('Ask about this lesson', 'ask');
    try { elInput.focus(); } catch (e) { /* ignore */ }
  }
  function sendAsk() {
    if (busy) return;
    var q = '';
    try { q = (elInput.value || '').trim(); } catch (e) { /* ignore */ }
    if (!q) { toast('Type a question first.'); return; }
    if (!featureOn('helper')) { toast('The lesson helper is not enabled.'); return; }
    busy = true;
    try { elSend.disabled = true; } catch (e) { /* ignore */ }
    clearEl(elAnswer);
    para(elAnswer, 'Thinking...');
    var system = 'You are a concise tutor for this lesson. Answer ONLY from the lesson ' +
      'context below, using plain language a beginner can follow. If the context does ' +
      'not cover the question, say so briefly instead of guessing. End your answer ' +
      'with exactly one follow-up question for the learner.';
    aiComplete('helper', system, 'Lesson context:\n' + askContext() + '\n\nQuestion: ' + q, 600)
      .then(function (out) {
        busy = false;
        try { elSend.disabled = false; } catch (e) { /* ignore */ }
        clearEl(elAnswer);
        if (out) renderParagraphs(elAnswer, out);
        else para(elAnswer, 'The AI helper did not respond. Check your AI setup and try again.');
      });
  }

  /* ---------------- Simplify / Expand ---------------- */

  function getSelectionText() {
    try {
      var s = window.getSelection ? String(window.getSelection() || '') : '';
      return s.replace(/\s+/g, ' ').trim();
    } catch (e) { return ''; }
  }
  function rewriteSelection(mode) {
    var sel = getSelectionText();
    if (sel.length < 20) {
      showPanel(mode === 'simplify' ? 'Simplify' : 'Expand', 'result');
      clearEl(elResult);
      var n = document.createElement('div');
      n.className = 'ail-note';
      n.textContent = 'Select at least 20 characters of lesson text first, then try again.';
      elResult.appendChild(n);
      return;
    }
    if (!featureOn('editor')) { toast('The lesson editor is not enabled.'); return; }
    if (busy) return;
    busy = true;
    showPanel(mode === 'simplify' ? 'Simplified' : 'Expanded', 'result');
    clearEl(elResult);
    para(elResult, 'Working...');
    var system = mode === 'simplify'
      ? 'You are a concise tutor. Rewrite the given passage in plain, simple language ' +
        'without changing its meaning. Use short sentences. Reply with only the rewritten text.'
      : 'You are a concise tutor. Expand the given passage with one clarifying example ' +
        'and one extra detail, staying faithful to the lesson context. Reply with only ' +
        'the expanded text.';
    var user = 'Lesson: ' + (document.title || SLUG) + '\nPassage: ' + sel.slice(0, 1500);
    aiComplete('editor', system, user, 500).then(function (out) {
      busy = false;
      clearEl(elResult);
      if (out) renderParagraphs(elResult, out);
      else para(elResult, 'The AI editor did not respond. Check your AI setup and try again.');
    });
  }

  /* ---------------- Quiz me ---------------- */

  function parseQA(out) {
    var pairs = [];
    var lines = String(out || '').split('\n');
    var q = '';
    lines.forEach(function (ln) {
      var t = ln.trim();
      if (/^Q\d*\s*:/i.test(t)) {
        if (q) pairs.push({ q: q, a: '' });
        q = t.replace(/^Q\d*\s*:/i, '').trim();
      } else if (/^A\d*\s*:/i.test(t)) {
        var a = t.replace(/^A\d*\s*:/i, '').trim();
        if (q) { pairs.push({ q: q, a: a }); q = ''; }
      }
    });
    if (q) pairs.push({ q: q, a: '' });
    return pairs.filter(function (p) { return p.q; }).slice(0, 3);
  }
  function renderQA(pairs) {
    clearEl(elResult);
    var head = document.createElement('div');
    head.className = 'ail-flash-head';
    head.textContent = 'Quiz me: 3 questions (open each answer to check yourself)';
    elResult.appendChild(head);
    pairs.forEach(function (p, i) {
      var d = document.createElement('details');
      var s = document.createElement('summary');
      s.textContent = (i + 1) + '. ' + p.q;
      d.appendChild(s);
      var a = document.createElement('p');
      a.textContent = p.a || 'No answer was returned for this question.';
      d.appendChild(a);
      elResult.appendChild(d);
    });
  }
  function flashcardFallback(sec) {
    clearEl(elResult);
    var head = document.createElement('div');
    head.className = 'ail-flash-head';
    head.textContent = 'Offline flashcards: key terms in "' + sectionHeading(sec) + '"';
    elResult.appendChild(head);
    var terms = [];
    try {
      $all('b, strong', sec).forEach(function (b) {
        var t = text(b);
        if (t.length >= 2 && t.length <= 60 && terms.indexOf(t) < 0) terms.push(t);
      });
    } catch (e) { /* ignore */ }
    terms = terms.slice(0, 6);
    if (!terms.length) {
      para(elResult, 'No bold terms were found in this section, and the AI quiz is unavailable offline.');
      return;
    }
    var body = '';
    try { body = text(sec); } catch (e) { /* ignore */ }
    var sentences = body.match(/[^.!?]+[.!?]/g) || [body];
    terms.forEach(function (t) {
      var hit = '';
      for (var i = 0; i < sentences.length; i++) {
        if (sentences[i].indexOf(t) >= 0) { hit = sentences[i].trim(); break; }
      }
      var d = document.createElement('details');
      var s = document.createElement('summary');
      s.textContent = 'What does "' + t + '" mean here?';
      d.appendChild(s);
      var a = document.createElement('p');
      a.textContent = (hit || 'See how "' + t + '" is used in this section.').slice(0, 300);
      d.appendChild(a);
      elResult.appendChild(d);
    });
  }
  function quizMe() {
    var sec = currentSection();
    showPanel('Quiz me', 'result');
    clearEl(elResult);
    if (!sec) {
      para(elResult, 'Could not find a lesson section. Scroll to a chapter and try again.');
      return;
    }
    if (!featureOn('editor')) { flashcardFallback(sec); return; }
    if (busy) return;
    busy = true;
    para(elResult, 'Writing 3 questions...');
    var body = '';
    try { body = text(sec).slice(0, 2500); } catch (e) { /* ignore */ }
    var system = 'You are a concise tutor. Using ONLY the section text below, write exactly ' +
      '3 short quiz questions about it. Format each exactly as two lines, "Q: <question>" ' +
      'then "A: <answer>", with a blank line between pairs. No other text.';
    aiComplete('editor', system, 'Section: ' + sectionHeading(sec) + '\n' + body, 500)
      .then(function (out) {
        busy = false;
        var pairs = parseQA(out);
        if (pairs.length) renderQA(pairs);
        else flashcardFallback(sec);
      });
  }

  /* ---------------- Download + Contribute ---------------- */

  function downloadLesson() {
    try {
      var clone = document.documentElement.cloneNode(true);
      $all('#ai-lesson-root, #ai-lesson-style, #ai-lesson-toast', clone).forEach(function (n) {
        try { n.parentNode.removeChild(n); } catch (e) { /* ignore */ }
      });
      var html = '<!DOCTYPE html>\n' + clone.outerHTML;
      var blob = new Blob([html], { type: 'text/html' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = SLUG + '.html';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        try { URL.revokeObjectURL(a.href); } catch (e) { /* ignore */ }
        try { a.parentNode.removeChild(a); } catch (e2) { /* ignore */ }
      }, 600);
      toast('Lesson downloaded as ' + SLUG + '.html.');
    } catch (e) {
      toast('Download failed in this browser.');
    }
  }
  function formURL() {
    try {
      if (hub && typeof hub.FORM_URL === 'string' && hub.FORM_URL) return hub.FORM_URL;
      if (window.AIHub && typeof window.AIHub.FORM_URL === 'string' && window.AIHub.FORM_URL) {
        return window.AIHub.FORM_URL;
      }
    } catch (e) { /* ignore */ }
    return '';
  }
  function contribute() {
    var url = formURL();
    if (!url) {
      toast('The contribution form link is unavailable (AI hub not loaded).');
      return;
    }
    try { window.open(url, '_blank', 'noopener'); } catch (e) { /* ignore */ }
    showPanel('Contribute a fix', 'result');
    clearEl(elResult);
    var n = document.createElement('div');
    n.className = 'ail-note';
    n.textContent = 'The contribution form opened in a new tab. Please attach the lesson file ' +
      'you downloaded (' + SLUG + '.html) so your fix can be matched to this lesson.';
    elResult.appendChild(n);
    para(elResult, 'Tip: use "Download lesson" first if you have not saved the file yet.');
  }

  /* ---------------- boot ---------------- */

  try { buildUI(); } catch (e) { return; }
  refreshVisibility();
  waitForHub();
  watchQuiz();

  window.LessonAI = {
    version: '1.0.0',
    slug: SLUG,
    ask: openAsk,
    simplify: function () { rewriteSelection('simplify'); },
    expand: function () { rewriteSelection('expand'); },
    quizMe: quizMe,
    download: downloadLesson,
    contribute: contribute,
    quizStats: quizStats
  };
  window.__anthocyanLessonAI = true;
})();
