/* Anthocyan quiz engine v3 (shared by all lesson pages).
 * - Comprehension checks: hidden behind a Show button each; instant on-the-spot
 *   feedback once answered (existing graders keep working).
 * - Final test: hidden behind Start; sectional random sample (equal per section,
 *   constant length); countdown timer; feedback only after Submit/timeout.
 * - Open response: 2 random from a 20+ pool; rich inputs (write/equation/draw/
 *   upload); criteria shown for attempted items only; optional AI grade loop
 *   via the AI Hub 'grading' route; solutions only for displayed items.
 * Pool top-ups load from ../quiz_pools/<slug>.js (window.QUIZ_EXTRA /
 * window.OPEN_POOL). Works with any pool size; spec targets 300+/20+. */
(function () {
  'use strict';

  var PER_SECTION = 5;
  var SEC_PER_Q = 90;
  var OPEN_PER_ROUND = 2;
  var POOL_TIMEOUT_MS = 3500;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $all(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function esc(s) {
    if (window.AIHub) return window.AIHub.esc(s);
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function slug() {
    try {
      if (window.META && window.META.slug) return window.META.slug;
      if (window.CONTENT && window.CONTENT.slug) return window.CONTENT.slug;
    } catch (e) { /* ignore */ }
    return (location.pathname.split('/').pop() || 'lesson').replace(/\.html$/, '');
  }
  var __qeTypesetChain = Promise.resolve();
  function typeset(root) {
    __qeTypesetChain = __qeTypesetChain.then(function () {
      try {
        if (window.MathJax && window.MathJax.typesetPromise) {
          return window.MathJax.typesetPromise(root ? [root] : undefined).catch(function () { /* MathJax race: queued re-typeset below covers it */ });
        }
      } catch (e) { /* ignore */ }
      return null;
    }).catch(function () { return null; });
    return __qeTypesetChain;
  }
  /* Fallback grader (used only when the page has no inline checkAnswer). */
  function gradeAnswer(input, answer) {
    if (typeof window.checkAnswer === 'function') {
      try { return !!window.checkAnswer(input, answer); } catch (e) { /* fall through */ }
    }
    var raw = String(input || '').trim();
    if (!raw) return false;
    if (typeof answer === 'number') {
      var v = parseFloat(raw.replace(/[^0-9+\-.,eE]/g, '').replace(/,/g, '.'));
      if (!isFinite(v)) return false;
      if (answer === 0) return Math.abs(v) < 1e-9;
      return Math.abs(v - answer) / Math.abs(answer) <= 0.05;
    }
    if (Array.isArray(answer)) {
      var low = raw.toLowerCase();
      return answer.some(function (a) { return low.indexOf(String(a).toLowerCase()) !== -1; });
    }
    return raw.toLowerCase() === String(answer).toLowerCase();
  }
  function fmtClock(sec) {
    sec = Math.max(0, Math.ceil(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s;
  }

  function injectCSS() {
    if (document.getElementById('qe-style')) return;
    var st = document.createElement('style');
    st.id = 'qe-style';
    st.textContent = [
      '.qe-gate{border:1px dashed var(--line-2);border-radius:var(--radius-sm);padding:14px 16px;margin:10px 0;background:var(--surface-2);display:flex;align-items:center;gap:12px;flex-wrap:wrap}',
      '.qe-gate .qe-btn{flex:none}',
      '.qe-btn{display:inline-flex;align-items:center;gap:8px;padding:10px 20px;border-radius:999px;background:var(--accent-strong);color:#fff;font-weight:800;font-size:.86rem;border:0;cursor:pointer}',
      '.qe-btn:hover{filter:brightness(1.08)}',
      '.qe-btn.secondary{background:var(--surface-3);color:var(--ink);border:1px solid var(--line-2)}',
      '.qe-btn:disabled{opacity:.55;cursor:wait}',
      'html[data-theme="dark"] .qe-btn:not(.secondary){color:#171321}',
      '.qe-meta{font-size:.82rem;color:var(--muted)}',
      '.qe-hidden{display:none!important}',
      '.qe-timer{font-family:var(--font-mono);font-weight:700;font-size:1rem;padding:6px 14px;border-radius:999px;background:var(--surface-3);border:1px solid var(--line-2)}',
      '.qe-timer.low{background:var(--bad-soft);border-color:var(--bad);color:var(--bad)}',
      '.qe-testbar{display:flex;align-items:center;gap:12px;flex-wrap:wrap;margin:12px 0}',
      '.qe-sectag{display:inline-block;font-size:.66rem;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);margin-bottom:4px}',
      '.qe-open{border:1px solid var(--line);border-radius:var(--radius);background:var(--surface);padding:22px;margin-top:26px}',
      '.qe-open h2{font-size:1.3rem;letter-spacing:-.02em}',
      '.qe-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}',
      '.qe-tab{padding:7px 14px;border-radius:999px;border:1px solid var(--line-2);background:var(--surface-2);font-size:.8rem;font-weight:700;cursor:pointer;color:var(--muted)}',
      '.qe-tab[aria-pressed="true"]{background:var(--accent-soft);border-color:var(--accent-strong);color:var(--ink)}',
      '.qe-pane textarea,.qe-pane input[type=text]{width:100%;font:inherit;color:var(--ink);background:var(--surface-2);border:1px solid var(--line-2);border-radius:10px;padding:10px 12px}',
      '.qe-pane textarea{min-height:130px;resize:vertical}',
      '.qe-draw{border:1px solid var(--line-2);border-radius:10px;background:#fff;touch-action:none;display:block;max-width:100%}',
      '.qe-dtools{display:flex;gap:6px;flex-wrap:wrap;align-items:center;margin:8px 0}',
      '.qe-dtools button{padding:5px 10px;border-radius:8px;border:1px solid var(--line-2);background:var(--surface-2);font-size:.75rem;font-weight:700;cursor:pointer;color:var(--muted)}',
      '.qe-dtools button[aria-pressed="true"]{border-color:var(--accent-strong);color:var(--ink);background:var(--accent-soft)}',
      '.qe-sw{width:22px;height:22px;border-radius:50%;border:2px solid transparent;padding:0;cursor:pointer}',
      '.qe-sw[aria-pressed="true"]{border-color:var(--accent-strong)}',
      '.qe-thumbs{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}',
      '.qe-thumbs img{max-width:150px;max-height:110px;border-radius:8px;border:1px solid var(--line-2)}',
      '.qe-attachrow{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:8px}',
      '.qe-filebtn{display:inline-flex;align-items:center;gap:6px;padding:7px 12px;border-radius:9px;border:1px solid var(--line-2);background:var(--surface-2);font-size:.78rem;font-weight:700;cursor:pointer;color:var(--ink)}',
      '.qe-criteria{margin:12px 0 0;padding:12px 14px;border-left:3px solid var(--accent-strong);background:var(--surface-2);border-radius:0 10px 10px 0;font-size:.86rem}',
      '.qe-criteria li{margin:3px 0}',
      '.qe-grade{margin-top:10px;padding:12px 14px;border-radius:10px;background:var(--accent-softer);border:1px solid var(--line);font-size:.88rem}',
      '.qe-solution{margin-top:10px;padding:12px 14px;border-radius:10px;background:var(--ok-soft);border:1px solid var(--line);font-size:.88rem}',
      '.qe-upload-prev{max-width:220px;border-radius:10px;border:1px solid var(--line-2);margin-top:8px}',
      '@media (min-width:1024px){.toc-card{max-height:calc(100vh - 120px);display:flex;flex-direction:column}.toc-nav{overflow-y:auto;min-height:0;scrollbar-width:thin;scrollbar-color:var(--line-2) transparent;padding-right:4px}}',
      '.toc-nav::-webkit-scrollbar{width:6px}.toc-nav::-webkit-scrollbar-thumb{background:var(--line-2);border-radius:3px}',
      '.qe-ord{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}',
      '.qe-ord li{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid var(--line-2);border-radius:10px;background:var(--surface-2);font-size:.88rem}',
      '.qe-ord li[data-correct="true"]{border-color:var(--ok)}',
      '.qe-ord li[data-wrong="true"]{border-color:var(--bad)}',
      '.qe-ord .qe-mv{margin-left:auto;display:flex;gap:4px}',
      '.qe-ord .qe-mv button{width:26px;height:26px;border-radius:7px;border:1px solid var(--line-2);background:var(--surface);cursor:pointer;font-size:.75rem;line-height:1}',
      '.qe-ord .qe-pos{font-family:var(--font-mono);font-size:.75rem;color:var(--muted);min-width:18px}',
      '.qe-mt{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
      '.qe-mt button{display:block;width:100%;text-align:left;padding:8px 10px;margin:0 0 6px;border:1px solid var(--line-2);border-radius:10px;background:var(--surface-2);font-size:.85rem;cursor:pointer}',
      '.qe-mt button[data-sel="true"]{border-color:var(--accent-strong);box-shadow:0 0 0 2px var(--accent-soft)}',
      '.qe-mt button[data-paired]{border-color:var(--accent)}',
      '.qe-mt button[data-correct="true"]{border-color:var(--ok)}',
      '.qe-mt button[data-wrong="true"]{border-color:var(--bad)}',
      '.qe-mt .qe-pair{font-family:var(--font-mono);font-size:.72rem;color:var(--accent);margin-right:6px}',
      '.qe-rc-passage{padding:12px 14px;border:1px solid var(--line-2);border-radius:10px;background:var(--surface-2);font-size:.87rem;line-height:1.65;margin-bottom:10px;max-height:220px;overflow-y:auto}',
      '.qe-rc-sub{margin:10px 0 0}.qe-rc-sub p{font-weight:700;font-size:.85rem;margin:0 0 6px}',
      '.qe-voice{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:8px;border:1px solid var(--line-2);background:var(--surface-2);cursor:pointer;font-size:.8rem;flex:none}',
      '.qe-voice:hover{border-color:var(--accent-strong)}',
      '.qe-voice.rec{border-color:var(--bad);color:var(--bad);animation:qe-pulse 1s infinite}',
      '@keyframes qe-pulse{50%{opacity:.45}}',
      '.qe-qtools{display:flex;gap:6px;margin-left:auto}'
    ].join('\n');
    document.head.appendChild(st);
  }

  /* ---------------- pool loading ---------------- */
  var poolState = { settled: false, extra: [], open: [] };
  function loadPoolFile(done) {
    var finished = false;
    function fin() {
      if (finished) return;
      finished = true;
      poolState.settled = true;
      poolState.extra = Array.isArray(window.QUIZ_EXTRA) ? window.QUIZ_EXTRA : [];
      poolState.open = Array.isArray(window.OPEN_POOL) ? window.OPEN_POOL : [];
      if (done) done();
    }
    try {
      var s = document.createElement('script');
      s.src = '../quiz_pools/' + slug() + '.js';
      s.async = true;
      s.onload = fin;
      s.onerror = fin;
      document.head.appendChild(s);
      setTimeout(fin, POOL_TIMEOUT_MS);
    } catch (e) { fin(); }
  }
  function chapterCount() {
    var n = $all('section.chapter').length;
    return n > 0 ? n : 8;
  }
  function fullPool() {
    var base = [];
    try { base = Array.isArray(window.QUIZ) ? window.QUIZ.slice() : []; } catch (e) { base = []; }
    var n = chapterCount();
    base.forEach(function (q, i) {
      if (!q) return;
      if (q.section === undefined || q.section === null) q.section = 1 + (i % n);
    });
    var out = base.concat(poolState.extra.filter(Boolean));
    return out.filter(function (q) {
      if (!q || typeof q.q !== 'string') return false;
      if (q.t === 'mc') return Array.isArray(q.o) && q.o.length >= 2 && typeof q.a === 'number' && q.a >= 0 && q.a < q.o.length;
      if (q.t === 'ms') return Array.isArray(q.o) && q.o.length >= 3 && Array.isArray(q.a) && q.a.length >= 1 && q.a.length < q.o.length &&
        q.a.every(function (x) { return typeof x === 'number' && x >= 0 && x < q.o.length; });
      if (q.t === 'ord') return Array.isArray(q.items) && q.items.length >= 3 && Array.isArray(q.a) && q.a.length === q.items.length;
      if (q.t === 'mt') return Array.isArray(q.left) && q.left.length >= 2 && Array.isArray(q.right) && q.right.length >= 2 && Array.isArray(q.a) && q.a.length === q.left.length;
      if (q.t === 'rc') return typeof q.passage === 'string' && Array.isArray(q.qs) && q.qs.length >= 1 &&
        q.qs.every(function (s) { return s && Array.isArray(s.o) && s.o.length >= 2 && typeof s.a === 'number'; });
      return typeof q.a === 'number' || typeof q.a === 'string' || Array.isArray(q.a);
    });
  }

  /* ---------------- voice: read-aloud + dictation (guarded by API support) ---------------- */
  function canSpeak() {
    try { return 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window; } catch (e) { return false; }
  }
  function speak(text) {
    if (!canSpeak()) return false;
    try {
      speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(String(text || '').slice(0, 800));
      u.rate = 1;
      speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function canDictate() {
    try { return !!(window.SpeechRecognition || window.webkitSpeechRecognition); } catch (e) { return false; }
  }
  function dictate(input, btn) {
    if (!canDictate() || !input) return;
    try {
      var Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
      var rec = new Rec();
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      if (btn) btn.classList.add('rec');
      rec.onresult = function (ev) {
        var t = ev.results && ev.results[0] && ev.results[0][0] ? ev.results[0][0].transcript : '';
        if (t) {
          input.value = (input.value ? input.value + ' ' : '') + t;
          try { input.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) { /* ignore */ }
          input.focus();
        }
      };
      rec.onend = function () { if (btn) btn.classList.remove('rec'); };
      rec.onerror = function () { if (btn) btn.classList.remove('rec'); };
      rec.start();
    } catch (e) { if (btn) btn.classList.remove('rec'); }
  }
  function voiceBtn(kind, label) {
    return '<button type="button" class="qe-voice" data-voice="' + kind + '" title="' + esc(label) + '" aria-label="' + esc(label) + '">' +
      (kind === 'say' ? '&#128266;' : '&#127908;') + '</button>';
  }

  /* ---------------- comprehension checks: gate behind Show buttons ---------------- */
  function wireCheckFallback(el) {
    /* Only for pages with no inline check logic (new lessons): instant grading. */
    if (typeof window.checkAnswer === 'function') return;
    var form = el.querySelector('.check-form');
    var input = el.querySelector('.check-input');
    var feedback = el.querySelector('.check-feedback');
    var reveal = el.querySelector('.check-reveal');
    if (!form || !input || !feedback) return;
    var answer = el.getAttribute('data-answer');
    try { answer = JSON.parse(answer); } catch (e) { /* keep string */ }
    var attempts = 0;
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (!input.value || !input.value.trim()) return;
      attempts++;
      var ok = gradeAnswer(input.value, answer);
      el.setAttribute('data-state', ok ? 'correct' : 'wrong');
      feedback.className = 'check-feedback show ' + (ok ? 'ok' : (attempts >= 3 ? 'hint' : 'no'));
      if (ok) {
        feedback.textContent = 'Correct. That is exactly right.';
        input.disabled = true;
        if (reveal) reveal.style.display = 'none';
      } else if (attempts >= 3) {
        feedback.textContent = 'Answer: ' + (Array.isArray(answer) ? answer[0] : answer) + '. Re-read the chapter and try a similar problem.';
      } else {
        feedback.textContent = 'Not quite. Recheck the formula and the units, then try again.';
      }
    });
    if (reveal) reveal.addEventListener('click', function () {
      el.setAttribute('data-state', 'wrong');
      feedback.className = 'check-feedback show hint';
      feedback.textContent = 'Answer: ' + (Array.isArray(answer) ? answer[0] : answer) + '. Use the worked example as a model.';
      input.disabled = true;
      reveal.style.display = 'none';
    });
  }
  function gateChecks() {
    $all('.check[data-check]').forEach(function (el, i) {
      if (el.getAttribute('data-qe-gated')) return;
      el.setAttribute('data-qe-gated', '1');
      wireCheckFallback(el);
      var q = el.querySelector('.check-q');
      var form = el.querySelector('.check-form');
      if (!q || !form) return;
      var label = 'Show question ' + (i + 1);
      var wrap = document.createElement('div');
      wrap.className = 'qe-hidden';
      el.insertBefore(wrap, q);
      wrap.appendChild(q);
      wrap.appendChild(form);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'qe-btn secondary';
      btn.textContent = label;
      btn.addEventListener('click', function () {
        wrap.classList.remove('qe-hidden');
        btn.remove();
        var input = el.querySelector('.check-input');
        if (input) input.focus();
        typeset(el);
      });
      el.insertBefore(btn, wrap);
      /* voice tools on every check (works with any grader: it only fills/reads) */
      try {
        var tools = document.createElement('span');
        tools.className = 'qe-qtools';
        if (canSpeak()) {
          var sb = document.createElement('button');
          sb.type = 'button'; sb.className = 'qe-voice'; sb.title = 'Read question aloud';
          sb.innerHTML = '&#128266;';
          sb.addEventListener('click', function () {
            var qt = el.querySelector('.check-q');
            speak(qt ? qt.innerText || qt.textContent : '');
          });
          tools.appendChild(sb);
        }
        var ci = el.querySelector('.check-input');
        if (canDictate() && ci) {
          var mb = document.createElement('button');
          mb.type = 'button'; mb.className = 'qe-voice'; mb.title = 'Dictate your answer';
          mb.innerHTML = '&#127908;';
          mb.addEventListener('click', function () { dictate(ci, mb); });
          var frm = el.querySelector('.check-form');
          if (frm) frm.appendChild(mb); else tools.appendChild(mb);
        }
        var attB = document.createElement('button');
        attB.type = 'button'; attB.className = 'qe-voice'; attB.title = 'Attach a photo of your work (kept with your answer)';
        attB.innerHTML = '&#128247;';
        var attInput = document.createElement('input');
        attInput.type = 'file'; attInput.accept = 'image/*'; attInput.multiple = true; attInput.hidden = true;
        var attStrip = document.createElement('div');
        attStrip.className = 'qe-thumbs';
        attB.addEventListener('click', function () { attInput.click(); });
        attInput.addEventListener('change', function () {
          var files = Array.prototype.slice.call(attInput.files || []).slice(0, 3);
          var chain = Promise.resolve();
          files.forEach(function (f) {
            chain = chain.then(function () { return fileToDataURL(f, 800); }).then(function (url) {
              if (!url) return;
              var img = document.createElement('img');
              img.src = url; img.alt = f.name || 'attached work';
              attStrip.appendChild(img);
            });
          });
          attInput.value = '';
        });
        tools.appendChild(attB);
        el.appendChild(attInput);
        el.appendChild(attStrip);
        if (tools.children.length) {
          var qq = el.querySelector('.check-q');
          if (qq) qq.appendChild(tools);
        }
      } catch (e) { /* ignore */ }
    });
  }

  /* ---------------- final test: gated, timed, sectional, post-submit feedback ---------------- */
  var test = null;
  function storeKey() {
    try {
      if (typeof window.quizStoreKey === 'function') return window.quizStoreKey();
    } catch (e) { /* ignore */ }
    return 'anthocyan_quiz_' + slug();
  }
  function sampleTest(pool) {
    var bySection = {};
    pool.forEach(function (q) {
      var s = q.section === undefined || q.section === null ? 1 : q.section;
      (bySection[s] = bySection[s] || []).push(q);
    });
    var sections = Object.keys(bySection).sort(function (a, b) { return a - b; });
    var picked = [];
    sections.forEach(function (s) {
      shuffle(bySection[s]).slice(0, PER_SECTION).forEach(function (q) { picked.push(q); });
    });
    return { questions: shuffle(picked), sections: sections.length };
  }
  function renderGate(host, poolSize) {
    var secs = chapterCount();
    var total = Math.min(poolSize, PER_SECTION * secs);
    host.innerHTML = '<div class="qe-gate"><button type="button" class="qe-btn" id="qe-start" ' +
      (poolState.settled ? '' : 'disabled') + '>Start final test</button>' +
      '<span class="qe-meta" id="qe-meta">' +
      (poolState.settled
        ? esc(String(total)) + ' questions · ' + PER_SECTION + ' per chapter · ' + fmtClock(total * SEC_PER_Q) + ' on the clock · feedback after you submit'
        : 'Loading question pool…') + '</span></div>' +
      '<div id="qe-test"></div>';
    var start = document.getElementById('qe-start');
    if (start) start.addEventListener('click', startTest);
    var tools = document.querySelector('.quiz-toolbar');
    if (tools) tools.style.display = 'none';
  }
  function refreshGateMeta() {
    var meta = document.getElementById('qe-meta');
    var start = document.getElementById('qe-start');
    if (!meta) return;
    var pool = fullPool();
    var secs = chapterCount();
    var total = Math.min(pool.length, PER_SECTION * secs);
    meta.textContent = total + ' questions · ' + PER_SECTION + ' per chapter · ' + fmtClock(total * SEC_PER_Q) + ' on the clock · feedback after you submit';
    if (start) start.disabled = false;
  }
  function redrawOrd(card, i) {
    var order = test.ord[i] || [];
    var lis = $all('[data-ord] li', card);
    lis.forEach(function (li, k) {
      var pos = li.querySelector('.qe-pos');
      if (pos) pos.textContent = k + 1;
    });
  }
  function wireOrdCard(card, i) {
    var list = card.querySelector('[data-ord]');
    if (!list) return;
    $all('button[data-mv]', list).forEach(function (b) {
      b.addEventListener('click', function () {
        if (test.submitted) return;
        var li = b.closest('li');
        var lis = Array.prototype.slice.call(list.children);
        var k = lis.indexOf(li);
        var d = Number(b.getAttribute('data-mv'));
        var order = test.ord[i];
        var nk = k + d;
        if (nk < 0 || nk >= order.length) return;
        var t = order[k]; order[k] = order[nk]; order[nk] = t;
        if (d < 0) list.insertBefore(li, li.previousElementSibling);
        else list.insertBefore(li.nextElementSibling, li);
        redrawOrd(card, i);
      });
    });
    var dragLi = null;
    $all('li[draggable]', list).forEach(function (li) {
      li.addEventListener('dragstart', function () { dragLi = li; });
      li.addEventListener('dragover', function (ev) { ev.preventDefault(); });
      li.addEventListener('drop', function (ev) {
        ev.preventDefault();
        if (!dragLi || dragLi === li || test.submitted) return;
        var order = test.ord[i];
        var from = Array.prototype.indexOf.call(list.children, dragLi);
        var to = Array.prototype.indexOf.call(list.children, li);
        var moved = order.splice(from, 1)[0];
        order.splice(to, 0, moved);
        list.insertBefore(dragLi, to > from ? li.nextElementSibling : li);
        redrawOrd(card, i);
        dragLi = null;
      });
    });
  }
  function wireMtCard(card, i) {
    var box = card.querySelector('.qe-mt');
    if (!box) return;
    var st = test.mt[i];
    function refresh() {
      $all('[data-li]', box).forEach(function (b) {
        var li = Number(b.getAttribute('data-li'));
        b.setAttribute('data-sel', st.sel === li ? 'true' : 'false');
        if (st.pairs[li] !== undefined) b.setAttribute('data-paired', 'true');
        else b.removeAttribute('data-paired');
        var tag = b.querySelector('.qe-pair');
        if (st.pairs[li] !== undefined) {
          if (!tag) { tag = document.createElement('span'); tag.className = 'qe-pair'; b.insertBefore(tag, b.firstChild); }
          tag.textContent = '→' + String.fromCharCode(65 + st.pairs[li]);
        } else if (tag) tag.remove();
      });
      $all('[data-ri]', box).forEach(function (b) {
        var ri = Number(b.getAttribute('data-ri'));
        var used = Object.keys(st.pairs).some(function (k) { return st.pairs[k] === ri; });
        if (used) b.setAttribute('data-paired', 'true');
        else b.removeAttribute('data-paired');
      });
    }
    $all('[data-li]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        if (test.submitted) return;
        var li = Number(b.getAttribute('data-li'));
        st.sel = (st.sel === li) ? null : li;
        refresh();
      });
    });
    $all('[data-ri]', box).forEach(function (b) {
      b.addEventListener('click', function () {
        if (test.submitted || st.sel === null) return;
        var ri = Number(b.getAttribute('data-ri'));
        Object.keys(st.pairs).forEach(function (k) { if (st.pairs[k] === ri) delete st.pairs[k]; });
        st.pairs[st.sel] = ri;
        st.sel = null;
        refresh();
      });
    });
    refresh();
  }
  function startTest() {
    var pool = fullPool();
    if (!pool.length) return;
    var sample = sampleTest(pool);
    test = {
      questions: sample.questions,
      picks: {},
      values: {},
      ord: {},
      mt: {},
      rc: {},
      shuf: {},
      rcShuf: {},
      msPicks: {},
      left: sample.questions.length * SEC_PER_Q,
      timerId: null,
      submitted: false
    };
    var host = document.getElementById('qe-test');
    if (!host) return;
    var h = '<div class="qe-testbar"><span class="qe-timer" id="qe-timer">' + fmtClock(test.left) + '</span>' +
      '<span class="qe-meta">' + test.questions.length + ' questions · answer everything, then submit</span>' +
      '<span style="flex:1"></span><button type="button" class="qe-btn" id="qe-submit">Submit test</button></div>';
    h += '<div id="qe-qlist">';
    test.questions.forEach(function (q, i) {
      h += '<article class="quiz-q" data-qe="' + i + '"><div class="quiz-q-top"><span class="q-index">' + (i + 1) + '</span>' +
        '<div><span class="qe-sectag">Chapter ' + esc(String(q.section)) + '</span><div class="q-text">' + esc(q.q) + '</div></div>' +
        '<span class="qe-qtools">' + voiceBtn('say', 'Read question aloud') + '</span></div>' +
        '<div class="q-body">';
      if (q.t === 'mc' || q.t === 'ms') {
        /* Shuffle display order every attempt so data bias can never leak. */
        var order = shuffle(q.o.map(function (_, oi) { return oi; }));
        test.shuf[i] = order;
        h += '<div class="q-options" role="' + (q.t === 'ms' ? 'group' : 'radiogroup') + '">';
        order.forEach(function (oi, di) {
          h += '<button type="button" class="q-option" data-opt="' + di + '"><span class="q-letter">' +
            String.fromCharCode(65 + di) + '</span><span>' + esc(q.o[oi]) + '</span></button>';
        });
        h += '</div>';
        if (q.t === 'ms') {
          test.msPicks[i] = {};
          h += '<p class="qe-meta">Select ALL that apply (' + q.a.length + ' correct).</p>';
        }
      } else if (q.t === 'ord') {
        test.ord[i] = shuffle(q.items);
        h += '<ol class="qe-ord" data-ord>';
        test.ord[i].forEach(function (it, k) {
          h += '<li draggable="true" data-item="' + k + '"><span class="qe-pos">' + (k + 1) + '</span><span>' + esc(it) +
            '</span><span class="qe-mv"><button type="button" data-mv="-1" aria-label="Move up">▲</button><button type="button" data-mv="1" aria-label="Move down">▼</button></span></li>';
        });
        h += '</ol><p class="qe-meta">Put the steps in order (drag or use the arrows).</p>';
      } else if (q.t === 'mt') {
        test.mt[i] = { pairs: {}, sel: null };
        var rOrder = shuffle(q.right.map(function (_, ri) { return ri; }));
        test.mt[i].rOrder = rOrder;
        h += '<div class="qe-mt"><div data-mt-l>';
        q.left.forEach(function (L, li) {
          h += '<button type="button" data-li="' + li + '">' + esc(L) + '</button>';
        });
        h += '</div><div data-mt-r>';
        rOrder.forEach(function (ri) {
          h += '<button type="button" data-ri="' + ri + '">' + esc(q.right[ri]) + '</button>';
        });
        h += '</div></div><p class="qe-meta">Tap an item on the left, then its match on the right.</p>';
      } else if (q.t === 'rc') {
        test.rc[i] = {};
        test.rcShuf[i] = {};
        h += '<div class="qe-rc-passage">' + esc(q.passage) + '</div>';
        q.qs.forEach(function (sub, si) {
          var sord = shuffle(sub.o.map(function (_, oi) { return oi; }));
          test.rcShuf[i][si] = sord;
          h += '<div class="qe-rc-sub" data-sub="' + si + '"><p>' + esc(sub.q) + '</p><div class="q-options" role="radiogroup">';
          sord.forEach(function (oi, di) {
            h += '<button type="button" class="q-option" data-opt="' + di + '"><span class="q-letter">' +
              String.fromCharCode(65 + di) + '</span><span>' + esc(sub.o[oi]) + '</span></button>';
          });
          h += '</div></div>';
        });
      } else {
        h += '<div class="q-sa"><input type="text" placeholder="' + (typeof q.a === 'number' ? 'Enter a number' : 'Type your answer') +
          '" aria-label="Answer for question ' + (i + 1) + '">' + voiceBtn('mic', 'Dictate your answer') +
          '<button type="button" class="qe-voice" data-attach title="Attach a photo (kept with your answer)">&#128247;</button>' +
          '<input type="file" data-attach-input accept="image/*" multiple hidden></div><div class="qe-thumbs" data-attach-strip></div>';
      }
      h += '</div><div class="q-feedback" role="status"></div></article>';
    });
    h += '</div>';
    host.innerHTML = h;
    $all('#qe-qlist .quiz-q').forEach(function (card) {
      var i = Number(card.getAttribute('data-qe'));
      var q = test.questions[i];
      var say = card.querySelector('[data-voice="say"]');
      if (say) {
        if (!canSpeak()) say.style.display = 'none';
        else say.addEventListener('click', function () { speak(q.q); });
      }
      $all('.q-body > .q-options .q-option', card).forEach(function (b) {
        b.addEventListener('click', function () {
          if (test.submitted) return;
          var di = Number(b.getAttribute('data-opt'));
          if (q.t === 'ms') {
            test.msPicks[i][di] = !test.msPicks[i][di];
            if (test.msPicks[i][di]) b.setAttribute('data-picked', 'true');
            else b.removeAttribute('data-picked');
          } else {
            test.picks[i] = di;
            $all('.q-body > .q-options .q-option', card).forEach(function (x) { x.removeAttribute('data-picked'); });
            b.setAttribute('data-picked', 'true');
          }
        });
      });
      var inp = card.querySelector('.q-sa input');
      if (inp) {
        inp.addEventListener('input', function () { test.values[i] = inp.value; });
        var mic = card.querySelector('[data-voice="mic"]');
        if (mic) {
          if (!canDictate()) mic.style.display = 'none';
          else mic.addEventListener('click', function () { dictate(inp, mic); });
        }
        var ab = card.querySelector('[data-attach]');
        var ai = card.querySelector('[data-attach-input]');
        var strip = card.querySelector('[data-attach-strip]');
        if (ab && ai && strip) {
          ab.addEventListener('click', function () { if (!test.submitted) ai.click(); });
          ai.addEventListener('change', function () {
            var files = Array.prototype.slice.call(ai.files || []).slice(0, 3);
            var chain = Promise.resolve();
            files.forEach(function (f) {
              chain = chain.then(function () { return fileToDataURL(f, 800); }).then(function (url) {
                if (!url) return;
                var img = document.createElement('img');
                img.src = url; img.alt = f.name || 'attached work';
                strip.appendChild(img);
              });
            });
            ai.value = '';
          });
        }
      }
      wireOrdCard(card, i);
      wireMtCard(card, i);
      $all('.qe-rc-sub', card).forEach(function (sub) {
        var si = Number(sub.getAttribute('data-sub'));
        $all('.q-option', sub).forEach(function (b) {
          b.addEventListener('click', function () {
            if (test.submitted) return;
            test.rc[i][si] = Number(b.getAttribute('data-opt'));
            $all('.q-option', sub).forEach(function (x) { x.removeAttribute('data-picked'); });
            b.setAttribute('data-picked', 'true');
          });
        });
      });
    });
    document.getElementById('qe-submit').addEventListener('click', function () { submitTest(false); });
    var gate = document.getElementById('qe-start');
    if (gate) gate.disabled = true;
    test.timerId = setInterval(function () {
      test.left--;
      var t = document.getElementById('qe-timer');
      if (t) {
        t.textContent = fmtClock(test.left);
        if (test.left <= 60) t.classList.add('low');
      }
      if (test.left <= 0) submitTest(true);
    }, 1000);
    typeset(host);
    host.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  function submitTest(auto) {
    if (!test || test.submitted) return;
    test.submitted = true;
    if (test.timerId) clearInterval(test.timerId);
    var correct = 0, wrongTexts = [];
    test.questions.forEach(function (q, i) {
      var card = document.querySelector('.quiz-q[data-qe="' + i + '"]');
      var ok = false, given = '';
      if (q.t === 'mc') {
        var sh = test.shuf[i] || [];
        var pick = test.picks[i];
        given = (pick === undefined) ? '' : String.fromCharCode(65 + pick);
        ok = pick !== undefined && sh[pick] === q.a;
        $all('.q-option', card).forEach(function (b, di) {
          b.disabled = true;
          if (sh[di] === q.a) b.setAttribute('data-correct', 'true');
          if (di === pick && !ok) b.setAttribute('data-wrong', 'true');
          if (di === pick) b.setAttribute('data-picked', 'true');
        });
      } else if (q.t === 'ms') {
        var shm = test.shuf[i] || [];
        var sel = test.msPicks[i] || {};
        var selOrig = Object.keys(sel).filter(function (k) { return sel[k]; }).map(function (k) { return shm[Number(k)]; }).sort();
        var corr = q.a.slice().sort();
        ok = selOrig.length === corr.length && selOrig.every(function (v, k) { return v === corr[k]; });
        given = Object.keys(sel).filter(function (k) { return sel[k]; }).map(function (k) { return String.fromCharCode(65 + Number(k)); }).join(',') || '–';
        $all('.q-option', card).forEach(function (b, di) {
          b.disabled = true;
          var orig = shm[di];
          if (corr.indexOf(orig) !== -1) b.setAttribute('data-correct', 'true');
          if (sel[di] && corr.indexOf(orig) === -1) b.setAttribute('data-wrong', 'true');
          if (sel[di]) b.setAttribute('data-picked', 'true');
        });
      } else if (q.t === 'ord') {
        var order = test.ord[i] || [];
        ok = order.length === q.a.length && order.every(function (it, k) { return it === q.a[k]; });
        given = order.join(' › ');
        $all('button[data-mv]', card).forEach(function (b) { b.disabled = true; });
        $all('[data-ord] li', card).forEach(function (li, k) {
          li.removeAttribute('draggable');
          li.setAttribute(ok && order[k] === q.a[k] ? 'data-correct' : 'data-wrong', 'true');
        });
      } else if (q.t === 'mt') {
        var pairs = (test.mt[i] && test.mt[i].pairs) || {};
        ok = q.left.every(function (_, li) { return pairs[li] === q.a[li]; });
        given = Object.keys(pairs).map(function (li) { return q.left[li] + '=' + q.right[pairs[li]]; }).join('; ');
        $all('.qe-mt button', card).forEach(function (b) { b.disabled = true; });
        $all('[data-li]', card).forEach(function (b) {
          var li = Number(b.getAttribute('data-li'));
          b.setAttribute(pairs[li] === q.a[li] ? 'data-correct' : 'data-wrong', 'true');
        });
      } else if (q.t === 'rc') {
        var picks = test.rc[i] || {};
        var rshAll = test.rcShuf[i] || {};
        ok = q.qs.every(function (sub, si) {
          var rsh = rshAll[si] || [];
          return picks[si] !== undefined && rsh[picks[si]] === sub.a;
        });
        given = q.qs.map(function (sub, si) { return picks[si] === undefined ? '–' : String.fromCharCode(65 + picks[si]); }).join('');
        $all('.qe-rc-sub', card).forEach(function (sub, si) {
          var rsh = rshAll[si] || [];
          $all('.q-option', sub).forEach(function (b, di) {
            b.disabled = true;
            if (rsh[di] === q.qs[si].a) b.setAttribute('data-correct', 'true');
            if (di === picks[si] && rsh[di] !== q.qs[si].a) b.setAttribute('data-wrong', 'true');
          });
        });
      } else {
        given = (test.values[i] || '').trim();
        ok = gradeAnswer(given, q.a);
        var inp = card.querySelector('input');
        if (inp) { inp.value = given; inp.disabled = true; }
      }
      if (ok) correct++;
      else wrongTexts.push('Ch' + q.section + ': ' + String(q.q).slice(0, 100));
      card.setAttribute('data-state', ok ? 'correct' : 'wrong');
      var fb = card.querySelector('.q-feedback');
      fb.className = 'q-feedback show ' + (ok ? 'ok' : 'no');
      if (ok) fb.textContent = 'Correct.';
      else if (q.t === 'mc') {
        var shf = test.shuf[i] || [];
        fb.textContent = 'Correct answer: ' + String.fromCharCode(65 + shf.indexOf(q.a)) + '.';
      }
      else if (q.t === 'ms') {
        var shm2 = test.shuf[i] || [];
        fb.textContent = 'Correct: ' + q.a.map(function (oi) { return String.fromCharCode(65 + shm2.indexOf(oi)); }).join(', ') + '.';
      }
      else if (q.t === 'ord') fb.textContent = 'Correct order: ' + q.a.join(' › ') + '.';
      else if (q.t === 'mt') fb.textContent = 'Correct pairs: ' + q.left.map(function (L, li) { return L + ' = ' + q.right[q.a[li]]; }).join('; ') + '.';
      else if (q.t === 'rc') {
        var rshAll2 = test.rcShuf[i] || {};
        fb.textContent = 'Correct: ' + q.qs.map(function (sub, si) {
          var rsh = rshAll2[si] || [];
          return String.fromCharCode(65 + rsh.indexOf(sub.a));
        }).join(', ') + '.';
      }
      else fb.textContent = 'Accepted answer: ' + (Array.isArray(q.a) ? q.a[0] : q.a) + '.';
    });
    var total = test.questions.length;
    var pct = total ? Math.round(correct / total * 100) : 0;
    try {
      if (window.AIHub) window.AIHub.personal.recordQuiz(slug(), pct, wrongTexts.slice(0, 5));
    } catch (e) { /* ignore */ }
    try {
      var raw = null;
      try { raw = JSON.parse(localStorage.getItem(storeKey()) || 'null'); } catch (e2) { raw = null; }
      var best = Math.max((raw && raw.best) || 0, pct);
      localStorage.setItem(storeKey(), JSON.stringify({ answers: {}, best: best, attempts: ((raw && raw.attempts) || 0) + 1, lastPct: pct, when: new Date().toISOString().slice(0, 10) }));
    } catch (e) { /* ignore */ }
    try {
      if (typeof window.quizState === 'object' && window.quizState) {
        var map = {};
        test.questions.forEach(function (q, i) {
          var card = document.querySelector('.quiz-q[data-qe="' + i + '"]');
          map['t' + i] = { correct: card && card.getAttribute('data-state') === 'correct' };
        });
        window.quizState.answers = map;
        window.quizState.total = total;
      }
      if (typeof window.updateQuizScore === 'function') window.updateQuizScore();
    } catch (e) { /* ignore */ }
    var bar = document.querySelector('.qe-testbar .qe-meta');
    if (bar) bar.textContent = (auto ? 'Time up — auto-submitted. ' : '') + 'Score: ' + correct + '/' + total + ' (' + pct + '%). Retake reshuffles new questions.';
    var submit = document.getElementById('qe-submit');
    if (submit) {
      submit.textContent = 'Retake with new questions';
      submit.onclick = function () {
        test = null;
        var host = document.getElementById('quiz-list');
        if (host) renderGate(host, fullPool().length);
        typeset(host);
      };
    }
    typeset(document.getElementById('qe-test'));
  }
  function overrideRenderQuiz() {
    try {
      if (typeof window.renderQuiz !== 'function') return false;
      window.__qeOrigRender = window.renderQuiz;
      window.renderQuiz = function () {
        var host = document.getElementById('quiz-list');
        if (!host) return;
        renderGate(host, fullPool().length);
        loadPoolFile(refreshGateMeta);
      };
      return true;
    } catch (e) { return false; }
  }

  /* ---------------- open response: 2 from 20+, rich input, criteria, AI loop ---------------- */
  var openRound = null;
  function openSection() {
    var host = document.getElementById('qe-open');
    if (host) return host;
    var quiz = document.getElementById('quiz');
    if (!quiz || !quiz.parentElement) return null;
    host = document.createElement('section');
    host.className = 'qe-open';
    host.id = 'qe-open';
    quiz.parentElement.insertBefore(host, quiz.nextSibling);
    return host;
  }
  function renderOpenGate() {
    var host = openSection();
    if (!host) return;
    var n = poolState.open.length;
    if (!poolState.settled) {
      host.innerHTML = '<h2>Open response</h2><p class="qe-meta">Loading question pool…</p>';
      return;
    }
    if (n < 2) { host.style.display = 'none'; return; }
    host.style.display = '';
    host.innerHTML = '<h2>Open response</h2>' +
      '<p class="qe-meta">2 questions dealt from a pool of ' + n + '. Write, typeset, sketch or upload your work. ' +
      'Criteria appear after you submit — solutions only for the two you attempted.</p>' +
      '<div class="qe-gate"><button type="button" class="qe-btn" id="qe-open-start">Start open response</button>' +
      '<span class="qe-meta">untimed · revise and resubmit as often as you like</span></div>' +
      '<div id="qe-open-body"></div>';
    document.getElementById('qe-open-start').addEventListener('click', startOpenRound);
  }
  function startOpenRound() {
    var pool = poolState.open.filter(Boolean);
    if (pool.length < 2) return;
    openRound = {
      items: shuffle(pool).slice(0, OPEN_PER_ROUND).map(function (q, k) {
        return { q: q, k: k, attempts: 0, submitted: false, solutionViewed: false, ai: null };
      })
    };
    var body = document.getElementById('qe-open-body');
    if (!body) return;
    body.innerHTML = openRound.items.map(function (it) {
      return '<article class="quiz-q" data-open="' + it.k + '">' +
        '<div class="quiz-q-top"><span class="q-index">' + (it.k + 1) + '</span>' +
        '<div><span class="qe-sectag">Chapter ' + esc(String(it.q.section === undefined ? '–' : it.q.section)) + '</span>' +
        '<div class="q-text">' + esc(it.q.q) + '</div></div></div>' +
        '<div class="qe-tabs" role="tablist">' +
        '<button type="button" class="qe-tab" data-pane="write" aria-pressed="true">Write</button>' +
        '<button type="button" class="qe-tab" data-pane="equation" aria-pressed="false">Equation</button>' +
        '<button type="button" class="qe-tab" data-pane="draw" aria-pressed="false">Draw</button>' +
        '<button type="button" class="qe-tab" data-pane="upload" aria-pressed="false">Upload</button></div>' +
        '<div class="qe-pane" data-pane-body="write"><textarea placeholder="Explain your reasoning step by step…" aria-label="Written answer"></textarea><div class="qe-tabs">' + voiceBtn('mic', 'Dictate your answer') + '</div></div>' +
        '<div class="qe-pane qe-hidden" data-pane-body="equation"><textarea placeholder="LaTeX, e.g. $x = v_0 t$…" aria-label="Equation answer" rows="3"></textarea><div class="qe-eqprev qe-meta"></div></div>' +
        '<div class="qe-pane qe-hidden" data-pane-body="draw"><canvas class="qe-draw" width="520" height="300"></canvas>' +
        '<div class="qe-tabs"><button type="button" class="qe-tab" data-draw-clear>Clear sketch</button></div></div>' +
        '<div class="qe-pane qe-hidden" data-pane-body="upload"><div class="qe-attachrow">' +
        '<label class="qe-filebtn">Upload image<input type="file" accept="image/*" multiple hidden aria-label="Upload photo of work"></label>' +
        '<label class="qe-filebtn">Take photo<input type="file" accept="image/*" capture="environment" hidden aria-label="Take a photo"></label>' +
        '</div><p class="qe-meta">Up to 3 images (8 MB each). Kept with your answer, with or without AI.</p><div class="qe-upprev qe-thumbs"></div></div>' +
        '<div class="q-feedback" role="status"></div>' +
        '<div class="qe-out"></div>' +
        '<div class="qe-tabs"><button type="button" class="qe-btn" data-submit>Submit</button>' +
        '<button type="button" class="qe-btn secondary qe-hidden" data-revise>Revise &amp; resubmit</button>' +
        '<button type="button" class="qe-btn secondary qe-hidden" data-solution>View solution</button></div>' +
        '</article>';
    }).join('');
    $all('#qe-open-body .quiz-q').forEach(function (card) {
      var it = openRound.items[Number(card.getAttribute('data-open'))];
      $all('.qe-tab[data-pane]', card).forEach(function (tab) {
        tab.addEventListener('click', function () {
          $all('.qe-tab[data-pane]', card).forEach(function (t) { t.setAttribute('aria-pressed', 'false'); });
          tab.setAttribute('aria-pressed', 'true');
          var want = tab.getAttribute('data-pane');
          $all('.qe-pane', card).forEach(function (p) {
            p.classList.toggle('qe-hidden', p.getAttribute('data-pane-body') !== want);
          });
        });
      });
      var eq = card.querySelector('[data-pane-body="equation"] textarea');
      var eqPrev = card.querySelector('.qe-eqprev');
      if (eq && eqPrev) eq.addEventListener('input', function () {
        eqPrev.textContent = eq.value;
        typeset(eqPrev);
      });
      initDrawPad(card);
      card.__qeUploads = [];
      var upPrev = card.querySelector('.qe-upprev');
      $all('[data-pane-body="upload"] input[type="file"]', card).forEach(function (up) {
        up.addEventListener('change', function () {
          var files = Array.prototype.slice.call(up.files || []).slice(0, 3 - card.__qeUploads.length);
          if (!files.length) return;
          if (upPrev) upPrev.innerHTML = '<p class="qe-meta">Processing…</p>';
          var chain = Promise.resolve();
          files.forEach(function (f) {
            chain = chain.then(function () { return fileToDataURL(f, 1024); }).then(function (url) {
              if (url && card.__qeUploads.length < 3) card.__qeUploads.push({ name: f.name || 'photo', url: url });
            });
          });
          chain.then(function () { renderUploadThumbs(card); up.value = ''; });
        });
      });
      var wmic = card.querySelector('[data-pane-body="write"] [data-voice="mic"]');
      var wta = card.querySelector('[data-pane-body="write"] textarea');
      if (wmic) {
        if (!canDictate()) wmic.style.display = 'none';
        else wmic.addEventListener('click', function () { dictate(wta, wmic); });
      }
      card.querySelector('[data-submit]').addEventListener('click', function () { submitOpen(it, card, false); });
      card.querySelector('[data-revise]').addEventListener('click', function () { reviseOpen(it, card); });
      card.querySelector('[data-solution]').addEventListener('click', function () { viewSolution(it, card); });
    });
    typeset(body);
    body.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  /* Downscale an image file to a bounded JPEG data URL (for AI + keeping). */
  function fileToDataURL(file, maxSide) {
    return new Promise(function (resolve) {
      try {
        if (!file || file.size > 8 * 1024 * 1024) { resolve(''); return; }
        var img = new Image();
        img.onload = function () {
          try {
            var s = Math.min(1, (maxSide || 1024) / Math.max(img.width, img.height));
            var c = document.createElement('canvas');
            c.width = Math.max(1, Math.round(img.width * s));
            c.height = Math.max(1, Math.round(img.height * s));
            var g = c.getContext('2d');
            g.fillStyle = '#ffffff';
            g.fillRect(0, 0, c.width, c.height);
            g.drawImage(img, 0, 0, c.width, c.height);
            resolve(c.toDataURL('image/jpeg', 0.82));
          } catch (e) { resolve(''); }
          try { URL.revokeObjectURL(img.src); } catch (e2) { /* ignore */ }
        };
        img.onerror = function () { resolve(''); };
        img.src = URL.createObjectURL(file);
      } catch (e) { resolve(''); }
    });
  }
  /* Full sketch editor: pen, eraser, line, arrow, rectangle, circle, text,
     colors, sizes, undo, clear. State lives on the card. */
  function initDrawPad(card) {
    var cv = card.querySelector('.qe-draw');
    if (!cv) return;
    var ctx2d = cv.getContext('2d');
    var COLORS = ['#1e293b', '#dc2626', '#2563eb', '#16a34a', '#d97706', '#7c3aed'];
    var SIZES = [2, 4, 8];
    var st = { tool: 'pen', color: COLORS[0], size: 4, undo: [], hasInk: false };
    /* toolbar */
    var bar = document.createElement('div');
    bar.className = 'qe-dtools';
    var tools = [['pen', 'Pen'], ['eraser', 'Eraser'], ['line', 'Line'], ['arrow', 'Arrow'], ['rect', 'Rect'], ['circle', 'Circle'], ['text', 'Text']];
    tools.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = t[1];
      b.setAttribute('aria-pressed', t[0] === 'pen' ? 'true' : 'false');
      b.addEventListener('click', function () {
        st.tool = t[0];
        Array.prototype.forEach.call(bar.querySelectorAll('button[data-tool]'), function (x) {
          x.setAttribute('aria-pressed', x.getAttribute('data-tool') === st.tool ? 'true' : 'false');
        });
      });
      b.setAttribute('data-tool', t[0]);
      bar.appendChild(b);
    });
    COLORS.forEach(function (c, ci) {
      var s = document.createElement('button');
      s.type = 'button';
      s.className = 'qe-sw';
      s.style.background = c;
      s.title = 'Color ' + (ci + 1);
      s.setAttribute('aria-pressed', ci === 0 ? 'true' : 'false');
      s.addEventListener('click', function () {
        st.color = c;
        Array.prototype.forEach.call(bar.querySelectorAll('.qe-sw'), function (x) {
          x.setAttribute('aria-pressed', x === s ? 'true' : 'false');
        });
      });
      bar.appendChild(s);
    });
    SIZES.forEach(function (w, wi) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = ['S', 'M', 'L'][wi];
      b.title = 'Brush ' + w + 'px';
      b.setAttribute('aria-pressed', w === 4 ? 'true' : 'false');
      b.addEventListener('click', function () {
        st.size = w;
        Array.prototype.forEach.call(bar.querySelectorAll('button[data-size]'), function (x) {
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
      });
      b.setAttribute('data-size', String(w));
      bar.appendChild(b);
    });
    var undob = document.createElement('button');
    undob.type = 'button'; undob.textContent = 'Undo';
    undob.addEventListener('click', function () {
      var prev = st.undo.pop();
      if (!prev) return;
      var img = new Image();
      img.onload = function () {
        ctx2d.clearRect(0, 0, cv.width, cv.height);
        ctx2d.drawImage(img, 0, 0);
      };
      img.src = prev;
    });
    bar.appendChild(undob);
    cv.parentElement.insertBefore(bar, cv);
    function snap() {
      try {
        st.undo.push(cv.toDataURL('image/png'));
        if (st.undo.length > 25) st.undo.shift();
      } catch (e) { /* ignore */ }
    }
    function pos(ev) {
      var r = cv.getBoundingClientRect();
      var x = (ev.touches && ev.touches[0] ? ev.touches[0].clientX : ev.clientX) - r.left;
      var y = (ev.touches && ev.touches[0] ? ev.touches[0].clientY : ev.clientY) - r.top;
      return [x * cv.width / r.width, y * cv.height / r.height];
    }
    var drawing = false, start = null, base = null;
    function applyStyle(erase) {
      ctx2d.globalCompositeOperation = erase ? 'destination-out' : 'source-over';
      ctx2d.lineWidth = st.size;
      ctx2d.lineCap = 'round';
      ctx2d.lineJoin = 'round';
      ctx2d.strokeStyle = erase ? 'rgba(0,0,0,1)' : st.color;
      ctx2d.fillStyle = erase ? 'rgba(0,0,0,1)' : st.color;
    }
    function drawArrow(g, x0, y0, x1, y1) {
      var ang = Math.atan2(y1 - y0, x1 - x0);
      var hl = 10 + st.size * 1.5;
      g.beginPath();
      g.moveTo(x0, y0);
      g.lineTo(x1, y1);
      g.moveTo(x1, y1);
      g.lineTo(x1 - hl * Math.cos(ang - 0.42), y1 - hl * Math.sin(ang - 0.42));
      g.moveTo(x1, y1);
      g.lineTo(x1 - hl * Math.cos(ang + 0.42), y1 - hl * Math.sin(ang + 0.42));
      g.stroke();
    }
    function paintShape(g, x0, y0, x1, y1) {
      if (st.tool === 'line' || st.tool === 'arrow') {
        if (st.tool === 'arrow') drawArrow(g, x0, y0, x1, y1);
        else { g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); }
      } else if (st.tool === 'rect') {
        g.strokeRect(Math.min(x0, x1), Math.min(y0, y1), Math.abs(x1 - x0), Math.abs(y1 - y0));
      } else if (st.tool === 'circle') {
        g.beginPath();
        g.ellipse((x0 + x1) / 2, (y0 + y1) / 2, Math.abs(x1 - x0) / 2, Math.abs(y1 - y0) / 2, 0, 0, Math.PI * 2);
        g.stroke();
      }
    }
    function addTextAt(x, y) {
      var box = document.createElement('input');
      box.type = 'text';
      box.placeholder = 'Type, Enter to place';
      box.style.cssText = 'position:absolute;z-index:5;font:inherit;padding:4px 8px;border:1px solid var(--line-2);border-radius:8px;';
      var wrap = cv.parentElement;
      var prevPos = wrap.style.position;
      wrap.style.position = 'relative';
      var r = cv.getBoundingClientRect();
      var wr = wrap.getBoundingClientRect();
      box.style.left = (r.left - wr.left + x * r.width / cv.width) + 'px';
      box.style.top = (r.top - wr.top + y * r.height / cv.height) + 'px';
      wrap.appendChild(box);
      box.focus();
      function commit(commitIt) {
        if (commitIt && box.value.trim()) {
          snap();
          applyStyle(false);
          ctx2d.font = (14 + st.size * 2) + 'px sans-serif';
          ctx2d.fillText(box.value.trim(), x, y);
          st.hasInk = true;
        }
        box.remove();
        wrap.style.position = prevPos;
      }
      box.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') commit(true);
        if (ev.key === 'Escape') commit(false);
      });
      box.addEventListener('blur', function () { commit(true); });
    }
    cv.addEventListener('pointerdown', function (ev) {
      if (cv.style.pointerEvents === 'none') return;
      ev.preventDefault();
      var p = pos(ev);
      if (st.tool === 'text') { addTextAt(p[0], p[1]); return; }
      snap();
      drawing = true;
      start = p;
      if (st.tool !== 'pen' && st.tool !== 'eraser') {
        try { base = ctx2d.getImageData(0, 0, cv.width, cv.height); } catch (e) { base = null; }
      }
      try { cv.setPointerCapture(ev.pointerId); } catch (e) { /* ignore */ }
    });
    cv.addEventListener('pointermove', function (ev) {
      if (!drawing) return;
      var p = pos(ev);
      applyStyle(st.tool === 'eraser');
      if (st.tool === 'pen' || st.tool === 'eraser') {
        ctx2d.beginPath();
        ctx2d.moveTo(start[0], start[1]);
        ctx2d.lineTo(p[0], p[1]);
        ctx2d.stroke();
        start = p;
        st.hasInk = st.hasInk || st.tool === 'pen';
      } else if (base) {
        ctx2d.putImageData(base, 0, 0);
        paintShape(ctx2d, start[0], start[1], p[0], p[1]);
      }
      ctx2d.globalCompositeOperation = 'source-over';
    });
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (evn) {
      cv.addEventListener(evn, function () {
        if (drawing && st.tool !== 'pen' && st.tool !== 'eraser') st.hasInk = true;
        drawing = false;
        base = null;
      });
    });
    var clear = card.querySelector('[data-draw-clear]');
    if (clear) {
      clear.textContent = 'Clear canvas';
      clear.addEventListener('click', function () {
        snap();
        ctx2d.clearRect(0, 0, cv.width, cv.height);
        st.hasInk = false;
      });
    }
    card.__qeHasInk = function () { return st.hasInk; };
    card.__qeSketch = function () { return st.hasInk ? cv.toDataURL('image/jpeg', 0.85) : ''; };
  }
  function renderUploadThumbs(card) {
    var box = card.querySelector('.qe-upprev');
    if (!box) return;
    var ups = card.__qeUploads || [];
    if (!ups.length) { box.innerHTML = ''; return; }
    box.innerHTML = '';
    ups.forEach(function (u, k) {
      var wrap = document.createElement('span');
      wrap.style.cssText = 'position:relative;display:inline-block';
      var img = document.createElement('img');
      img.src = u.url;
      img.alt = u.name;
      wrap.appendChild(img);
      var x = document.createElement('button');
      x.type = 'button';
      x.textContent = '×';
      x.title = 'Remove';
      x.style.cssText = 'position:absolute;top:2px;right:2px;width:20px;height:20px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;cursor:pointer;font-size:12px;line-height:1';
      x.addEventListener('click', function () {
        card.__qeUploads.splice(k, 1);
        renderUploadThumbs(card);
      });
      wrap.appendChild(x);
      box.appendChild(wrap);
    });
  }
  function gatherOpenMedia(card) {
    var write = (card.querySelector('[data-pane-body="write"] textarea') || {}).value || '';
    var eq = (card.querySelector('[data-pane-body="equation"] textarea') || {}).value || '';
    var parts = [];
    var media = [];
    if (write.trim()) parts.push('Writing:\n' + write.trim());
    if (eq.trim()) parts.push('Equations:\n' + eq.trim());
    if (typeof card.__qeHasInk === 'function' && card.__qeHasInk()) {
      try {
        var sketch = card.__qeSketch();
        if (sketch) {
          media.push({ label: 'sketch', url: sketch });
          parts.push('[Sketch attached — see image]');
        }
      } catch (e) { /* ignore */ }
    }
    (card.__qeUploads || []).forEach(function (u, k) {
      media.push({ label: 'photo ' + (k + 1) + ' (' + u.name + ')', url: u.url });
      parts.push('[Photo ' + (k + 1) + ' attached: ' + u.name + ' — see image]');
    });
    return { text: parts.join('\n\n'), media: media, empty: !parts.length };
  }
  function keptMediaHTML(media) {
    if (!media || !media.length) return '';
    return '<div class="qe-thumbs">' + media.map(function (m) {
      return '<img src="' + m.url + '" alt="' + esc(m.label) + '" title="' + esc(m.label) + '">';
    }).join('') + '</div>';
  }
  function lockOpenInputs(card, lock) {
    $all('textarea', card).forEach(function (t) { t.disabled = lock; });
    $all('[data-pane-body="upload"] input', card).forEach(function (u) { u.disabled = lock; });
    $all('.qe-draw', card).forEach(function (cv) { cv.style.pointerEvents = lock ? 'none' : 'auto'; });
  }
  function criteriaHTML(it) {
    var q = it.q;
    var h = '<div class="qe-criteria"><b>How this is graded' + (q.maxScore ? ' (/' + q.maxScore + ')' : '') + ':</b><ul>';
    (q.criteria || []).forEach(function (c) { h += '<li>' + esc(c) + '</li>'; });
    h += '</ul>';
    if (q.steps && q.steps.length) {
      h += '<b>Expected steps:</b><ol>';
      q.steps.forEach(function (s) { h += '<li>' + esc(s) + '</li>'; });
      h += '</ol>';
    }
    if (q.components && q.components.length) {
      h += '<b>Answer components:</b><ul>';
      q.components.forEach(function (s) { h += '<li>' + esc(s) + '</li>'; });
      h += '</ul>';
    }
    return h + '</div>';
  }
  function submitOpen(it, card, isResubmit) {
    var got = gatherOpenMedia(card);
    it.keptMedia = got.media;
    var fb = card.querySelector('.q-feedback');
    if (got.empty && !isResubmit) {
      fb.className = 'q-feedback show no';
      fb.textContent = 'Add something first — a few sentences, an equation, a sketch, or a photo.';
      return;
    }
    it.attempts++;
    it.submitted = true;
    lockOpenInputs(card, true);
    var out = card.querySelector('.qe-out');
    out.innerHTML = criteriaHTML(it) + keptMediaHTML(got.media) + '<div class="qe-grade" data-grade></div>';
    card.querySelector('[data-submit]').classList.add('qe-hidden');
    card.querySelector('[data-revise]').classList.remove('qe-hidden');
    card.querySelector('[data-solution]').classList.remove('qe-hidden');
    fb.className = 'q-feedback show ok';
    fb.textContent = isResubmit ? 'Resubmitted (attempt ' + it.attempts + '). Compare against the criteria below.'
      : 'Submitted. Compare your work against the criteria below.';
    var gradeBox = out.querySelector('[data-grade]');
    var aiOK = false;
    try { aiOK = !!(window.AIHub && window.AIHub.resolve('grading')); } catch (e) { aiOK = false; }
    if (aiOK) {
      gradeBox.innerHTML = '<p class="qe-meta">AI grading…</p>';
      var hasImg = got.media && got.media.length > 0;
      var sys = 'You grade a student open response. ' +
        (hasImg ? 'Attached images show the student\'s sketch and/or photos of handwritten work — interpret them carefully as part of the answer. ' : '') +
        'Reply STRICT JSON only: {"score": number, "max": number, "met": ["criterion numbers met"], "missed": ["what is missing"], "questions": ["2-4 short questions to consider while revising"]}. Be fair, specific, and encouraging. Never reveal the full solution.';
      var user = 'Question: ' + it.q.q + '\nMax score: ' + (it.q.maxScore || 10) +
        '\nCriteria:\n' + (it.q.criteria || []).join('\n') +
        '\nExpected steps:\n' + ((it.q.steps || []).join('\n')) +
        '\nStudent answer (attempt ' + it.attempts + '):\n' + (got.text || '(blank revision — grade as-is)') +
        (it.ai && it.ai.missed ? '\nPreviously missed: ' + it.ai.missed.join('; ') : '');
      var atts = (got.media || []).slice(0, 4).map(function (m) {
        return { dataUrl: m.url, mime: 'image/jpeg', kind: 'image', description: 'student ' + m.label };
      });
      window.AIHub.complete('grading', { system: sys, user: user, maxTokens: 700, json: true, attachments: atts }).then(function (res) {
        var g = null;
        try {
          var m = String(res).match(/\{[\s\S]*\}/);
          g = m ? JSON.parse(m[0]) : null;
        } catch (e) { g = null; }
        if (!g || typeof g.score !== 'number') {
          gradeBox.innerHTML = '<p class="qe-meta">AI grade unavailable — use the criteria to self-check.</p>';
          return;
        }
        it.ai = g;
        gradeBox.innerHTML = '<b>AI grade: ' + esc(String(g.score)) + ' / ' + esc(String(g.max || it.q.maxScore || 10)) + '</b>' +
          (g.missed && g.missed.length ? '<br>To earn more: ' + esc(g.missed.join(' · ')) : '') +
          (g.questions && g.questions.length ? '<br><br><b>Questions to consider while revising:</b><ul>' +
            g.questions.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' : '');
      }).catch(function (e) {
        gradeBox.innerHTML = '<p class="qe-meta">AI grade failed (' + esc(String((e && e.message) || e).slice(0, 100)) + ') — use the criteria to self-check.</p>';
      });
    } else {
      gradeBox.innerHTML = '<p class="qe-meta">Self-grade with the criteria above. Route a model to “Open-response grading” in Workspace Settings → AI Hub for AI grades.</p>';
    }
    typeset(out);
  }
  function reviseOpen(it, card) {
    lockOpenInputs(card, false);
    card.querySelector('[data-revise]').classList.add('qe-hidden');
    var sub = card.querySelector('[data-submit]');
    sub.classList.remove('qe-hidden');
    sub.textContent = 'Resubmit (attempt ' + (it.attempts + 1) + ')';
    var ta = card.querySelector('[data-pane-body="write"] textarea');
    if (ta) ta.focus();
  }
  function viewSolution(it, card) {
    it.solutionViewed = true;
    var out = card.querySelector('.qe-out');
    var old = out.querySelector('.qe-solution');
    if (old) { old.remove(); return; }
    var div = document.createElement('div');
    div.className = 'qe-solution';
    div.innerHTML = '<b>Solution:</b><p>' + esc(it.q.solution || 'No written solution provided.') + '</p>';
    out.appendChild(div);
    typeset(div);
    div.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* Install the renderQuiz override IMMEDIATELY (parse time): the lesson's own
     initQuiz runs on DOMContentLoaded and must already see the override. */
  var renderOverridden = false;
  try { renderOverridden = overrideRenderQuiz(); } catch (e) { renderOverridden = false; }

  /* ---------------- boot ---------------- */
  function boot() {
    try { injectCSS(); } catch (e) { /* ignore */ }
    try { gateChecks(); } catch (e) { /* ignore */ }
    var hasQuizHost = !!document.getElementById('quiz-list');
    var overridden = renderOverridden;
    if (!overridden && hasQuizHost) {
      /* New lessons without inline quiz code: render the gate directly. */
      try {
        var host = document.getElementById('quiz-list');
        renderGate(host, fullPool().length);
        loadPoolFile(refreshGateMeta);
      } catch (e) { /* ignore */ }
    } else if (overridden) {
      /* Pool also needed for the open section even before the quiz renders. */
      loadPoolFile(function () { renderOpenGate(); });
    } else {
      loadPoolFile(function () { renderOpenGate(); });
    }
    /* Open section renders once the pool settles (or immediately if cached). */
    var tries = 0;
    var iv = setInterval(function () {
      tries++;
      if (poolState.settled || tries > 20) {
        clearInterval(iv);
        try { renderOpenGate(); } catch (e) { /* ignore */ }
      }
    }, 300);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.QUIZ_ENGINE = {
    version: '3.0', boot: boot, gateChecks: gateChecks,
    sampleTest: sampleTest, fullPool: fullPool
  };
})();
