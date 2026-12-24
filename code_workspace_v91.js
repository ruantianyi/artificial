/* code_workspace_v91.js — VS Code-like coding workspace tab for 9.1 ("Code WS").
 * Vanilla JS, dependency-free, safe to load from file://. Self-mounts one
 * topbar button (#tab-btn-codews) plus one section (#tab-codews) and touches
 * nothing else, so existing tabs keep working.
 *
 * Layout: left file explorer over the tools_v89 virtual-FS store
 * ('anthocyan_tools89_fs', same record shape), tabbed editor (textarea with
 * line numbers, Tab indent, Ctrl+S, keyword tint overlay), Run bar
 * (JS in a sandboxed iframe with captured console, HTML in a sandboxed
 * preview iframe, Python answers honestly that no in-browser runtime is
 * bundled), output console, and an AI ASSIST pane routed through
 * (a) AIHub cloud endpoints, (b) downloaded WebLLM via modelManager,
 * (c) an offline fallback explaining setup. AI replies get an Insert button
 * that drops generated code into the active editor.
 * Agent mode (toggle in the AI pane, off by default): when ON, the assistant
 * may propose multi-step tool actions in ```tool fences (JSON such as
 * {"tool":"fs_write","args":{"path":"a.js","content":"..."}}). Up to 6 steps
 * run in order via window.OmniToolsRun (tools_v89) with a local virtual-FS
 * fallback, each step + result is logged, file writes refresh the explorer
 * and open the written file, and execution stops on the first error. When
 * OFF, replies only insert on demand, exactly as before.
 * Self-mounts on any page with the workspace chrome (#top-nav-scroll /
 * #tab-sandbox when present; degrades gracefully without them), so it works
 * in both 9.1.html and 9.0.html. A #codews hash opens this tab on load.
 * Files + open tabs persist in localStorage. Never throws at load.
 */
(function () {
  'use strict';

  if (window.__codews91_mounted) { return; }
  window.__codews91_mounted = true;

  /* ---------- constants ---------- */

  var VFS_KEY = 'anthocyan_tools89_fs';   /* tools_v89 virtual-FS store */
  var BACKUP_KEY = 'anthocyan_codews_files'; /* plain-map backup of same files */
  var STATE_KEY = 'anthocyan_codews_state';  /* open tabs + active file */
  var LOCAL_STATE_KEY = 'anthocyan_local_models_state';
  var RUN_TIMEOUT_MS = 8000;

  /* ---------- tiny safe storage ---------- */

  function lsGet(key) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) { return null; }
      return JSON.parse(raw);
    } catch (e) { return null; }
  }

  function lsSet(key, val) {
    try { window.localStorage.setItem(key, JSON.stringify(val)); }
    catch (e) { /* private mode: keep everything in memory */ }
  }

  function byteLen(s) {
    try { return unescape(encodeURIComponent(String(s))).length; }
    catch (e) { return String(s).length; }
  }

  function nowISO() {
    try { return new Date().toISOString(); } catch (e) { return ''; }
  }

  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ---------- virtual FS (reuse tools_v89 store, backup fallback) ---------- */

  function cleanPath(p) {
    var s = String(p === null || p === undefined ? '' : p).replace(/\\/g, '/');
    while (s.indexOf('/') === 0) { s = s.slice(1); }
    var segs = [];
    s.split('/').forEach(function (part) {
      if (part === '' || part === '.') { return; }
      if (part === '..') { throw new Error('Paths may not contain "..".'); }
      segs.push(part);
    });
    if (!segs.length) { throw new Error('A file path is needed, e.g. "hello.js".'); }
    return segs.join('/');
  }

  function seeds() {
    return {
      'hello.js': "// Code WS seed file — press Run to execute.\n" +
        "console.log('Hello from the Code workspace!');\n" +
        "const squares = [1, 2, 3, 4, 5].map(function (n) { return n * n; });\n" +
        "console.log('squares:', squares);\n",
      'index.html': "<!DOCTYPE html>\n<html>\n<head>\n<meta charset=\"utf-8\">\n" +
        "<style>\n  body { font-family: system-ui, sans-serif; padding: 24px; }\n" +
        "  button { padding: 8px 14px; cursor: pointer; }\n</style>\n</head>\n<body>\n" +
        "  <h1>Code WS preview</h1>\n" +
        "  <p>Press Run to render this file in the sandboxed preview.</p>\n" +
        "  <button onclick=\"document.getElementById('m').textContent = 'Clicked!'\">Click me</button>\n" +
        "  <p id=\"m\"></p>\n</body>\n</html>\n",
      'demo.py': "# Python has no in-browser runtime bundled with this workspace,\n" +
        "# so .py files show an honest note instead of running.\n" +
        "# (The Sandbox tab's Code Lab can run Python via Pyodide when online.)\n" +
        'print("Hello from Python")\n' +
        "for i in range(1, 6):\n" +
        '    print("count:", i)\n',
      'README.md': "# Code WS\n\nLeft: files. Center: editor (Tab indents, Ctrl+S saves).\n" +
        "Run executes JavaScript in a sandbox, renders HTML in a preview,\n" +
        "and explains Python honestly. Ask AI ASSIST for help; use Insert\n" +
        "to drop its code into the editor.\n"
    };
  }

  /* Plain map: path -> content string. */
  function loadFiles() {
    var files = {};
    var vfs = lsGet(VFS_KEY);
    if (vfs && typeof vfs === 'object' && !Array.isArray(vfs)) {
      Object.keys(vfs).forEach(function (p) {
        var rec = vfs[p];
        if (rec && typeof rec.content === 'string') { files[p] = rec.content; }
        else if (typeof rec === 'string') { files[p] = rec; }
      });
    }
    if (!Object.keys(files).length) {
      var bak = lsGet(BACKUP_KEY);
      if (bak && typeof bak === 'object' && !Array.isArray(bak)) {
        Object.keys(bak).forEach(function (p) {
          if (typeof bak[p] === 'string') { files[p] = bak[p]; }
        });
      }
    }
    if (!Object.keys(files).length) {
      files = seeds();
      persistFiles(files);
    }
    return files;
  }

  function persistFiles(files) {
    var vfs = {}, plain = {};
    Object.keys(files).forEach(function (p) {
      var c = String(files[p]);
      vfs[p] = { content: c, bytes: byteLen(c), updated: nowISO() };
      plain[p] = c;
    });
    lsSet(VFS_KEY, vfs);
    lsSet(BACKUP_KEY, plain);
  }

  function loadState() {
    var s = lsGet(STATE_KEY);
    if (s && typeof s === 'object' && !Array.isArray(s)) { return s; }
    return {};
  }

  function saveState(s) { lsSet(STATE_KEY, s || {}); }

  /* ---------- language + tokenizer tint ---------- */

  function langOf(path) {
    var p = String(path || '').toLowerCase();
    if (/\.html?$/.test(p)) { return 'html'; }
    if (/\.py$/.test(p)) { return 'py'; }
    if (/\.css$/.test(p)) { return 'css'; }
    if (/\.json$/.test(p)) { return 'json'; }
    if (/\.md$/.test(p) || /\.txt$/.test(p)) { return 'text'; }
    return 'js';
  }

  var JS_KW = ('break case catch class const continue debugger default delete do else export ' +
    'extends false finally for function if import in instanceof let new null return ' +
    'super switch this throw true try typeof var void while with yield async await ' +
    'static get set of').split(' ');
  var PY_KW = ('False None True and as assert async await break class continue def del elif ' +
    'else except finally for from global if import in is lambda nonlocal not or pass ' +
    'raise return try while with yield print').split(' ');

  function isWordCh(c) { return /[A-Za-z0-9_$]/.test(c); }

  /* Char-scanner shared by JS/Python/CSS/JSON: comments, strings, numbers,
     keywords get spans; everything else is escaped verbatim. */
  function hlCode(src, lang) {
    var kws = {};
    var pys = (lang === 'py');
    var list = pys ? PY_KW : JS_KW;
    for (var i = 0; i < list.length; i++) { kws[list[i]] = 1; }
    var hashComment = pys || lang === 'css';
    var out = '', n = src.length, j = 0;
    while (j < n) {
      var c = src.charAt(j);
      var two = src.substr(j, 2);
      /* line comments */
      if (two === '//' && !pys) {
        var e1 = src.indexOf('\n', j); if (e1 === -1) { e1 = n; }
        out += '<span class="cws-t-com">' + esc(src.slice(j, e1)) + '</span>';
        j = e1; continue;
      }
      if (c === '#' && hashComment && lang !== 'css') {
        var e2 = src.indexOf('\n', j); if (e2 === -1) { e2 = n; }
        out += '<span class="cws-t-com">' + esc(src.slice(j, e2)) + '</span>';
        j = e2; continue;
      }
      /* block comments */
      if (two === '/*') {
        var e3 = src.indexOf('*/', j + 2); e3 = (e3 === -1) ? n : e3 + 2;
        out += '<span class="cws-t-com">' + esc(src.slice(j, e3)) + '</span>';
        j = e3; continue;
      }
      /* strings */
      if (c === '"' || c === "'" || c === '`') {
        var k = j + 1, q = c;
        while (k < n) {
          var ch = src.charAt(k);
          if (ch === '\\') { k += 2; continue; }
          if (ch === q) { k++; break; }
          if (q !== '`' && ch === '\n') { break; }
          k++;
        }
        out += '<span class="cws-t-str">' + esc(src.slice(j, k)) + '</span>';
        j = k; continue;
      }
      /* numbers */
      if (/[0-9]/.test(c) && (j === 0 || !isWordCh(src.charAt(j - 1)))) {
        var m = /^[0-9][0-9A-Za-z_.]*/.exec(src.slice(j));
        out += '<span class="cws-t-num">' + esc(m[0]) + '</span>';
        j += m[0].length; continue;
      }
      /* identifiers / keywords */
      if (/[A-Za-z_$]/.test(c)) {
        var m2 = /^[A-Za-z0-9_$]+/.exec(src.slice(j));
        var word = m2[0];
        out += kws[word]
          ? '<span class="cws-t-kw">' + esc(word) + '</span>'
          : esc(word);
        j += word.length; continue;
      }
      out += esc(c); j++;
    }
    return out;
  }

  function hlHTML(src) {
    var out = '', n = src.length, j = 0;
    while (j < n) {
      if (src.substr(j, 4) === '<!--') {
        var e = src.indexOf('-->', j + 4); e = (e === -1) ? n : e + 3;
        out += '<span class="cws-t-com">' + esc(src.slice(j, e)) + '</span>';
        j = e; continue;
      }
      if (src.charAt(j) === '<') {
        var e2 = src.indexOf('>', j + 1); e2 = (e2 === -1) ? n : e2 + 1;
        out += '<span class="cws-t-tag">' + esc(src.slice(j, e2)) + '</span>';
        j = e2; continue;
      }
      out += esc(src.charAt(j)); j++;
    }
    return out;
  }

  function highlight(src, lang) {
    if (lang === 'html') { return hlHTML(src); }
    if (lang === 'text') { return esc(src); }
    return hlCode(src, lang);
  }

  /* ---------- session state ---------- */

  var files = loadFiles();
  var savedState = loadState();
  var openTabs = Array.isArray(savedState.open)
    ? savedState.open.filter(function (p) { return typeof files[p] === 'string'; })
    : [];
  if (!openTabs.length) {
    var preferred = ['hello.js', 'index.html', 'demo.py'];
    openTabs = preferred.filter(function (p) { return typeof files[p] === 'string'; });
    Object.keys(files).sort().forEach(function (p) {
      if (openTabs.length < 3 && openTabs.indexOf(p) === -1) { openTabs.push(p); }
    });
    if (!openTabs.length) { openTabs = ['hello.js']; files['hello.js'] = files['hello.js'] || ''; }
  }
  var activePath = (typeof savedState.active === 'string' && typeof files[savedState.active] === 'string')
    ? savedState.active : openTabs[0];
  var dirty = {}; /* path -> edited but unsaved content */

  function persistTabs() { saveState({ open: openTabs, active: activePath }); }

  function currentContent(path) {
    if (typeof dirty[path] === 'string') { return dirty[path]; }
    return typeof files[path] === 'string' ? files[path] : '';
  }

  var el = {}; /* mounted element refs */

  /* ---------- styles (one <style> block, cws- prefix everywhere) ---------- */

  var CSS =
    '#tab-codews .cws-card{background:rgba(255,255,255,.7);border:1px solid #e2e8f0;border-radius:12px;}' +
    '.dark #tab-codews .cws-card{background:rgba(15,23,42,.55);border-color:#1e293b;}' +
    '#tab-codews .cws-file{display:flex;align-items:center;gap:6px;width:100%;text-align:left;' +
    'border:1px solid transparent;border-radius:8px;padding:5px 8px;font-size:12px;cursor:pointer;' +
    'color:#334155;background:transparent;}' +
    '.dark #tab-codews .cws-file{color:#cbd5e1;}' +
    '#tab-codews .cws-file:hover{background:#f1f5f9;}' +
    '.dark #tab-codews .cws-file:hover{background:#1e293b;}' +
    '#tab-codews .cws-file.on{background:#e0e7ff;border-color:#c7d2fe;font-weight:700;color:#1e1b4b;}' +
    '.dark #tab-codews .cws-file.on{background:#312e81;border-color:#4f46e5;color:#e0e7ff;}' +
    '#tab-codews .cws-tab{display:inline-flex;align-items:center;gap:6px;border:1px solid #cbd5e1;' +
    'border-radius:8px 8px 0 0;padding:4px 8px;font-size:12px;cursor:pointer;background:#f8fafc;color:#334155;}' +
    '.dark #tab-codews .cws-tab{background:#0f172a;color:#cbd5e1;border-color:#334155;}' +
    '#tab-codews .cws-tab.on{background:#fff;font-weight:700;border-bottom-color:#fff;}' +
    '.dark #tab-codews .cws-tab.on{background:#020617;border-bottom-color:#020617;color:#fff;}' +
    '#tab-codews .cws-edscroll{position:relative;flex:1;min-height:280px;display:flex;}' +
    '#tab-codews .cws-gutter{width:44px;flex:none;overflow:hidden;text-align:right;' +
    'font:12px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;' +
    'padding:12px 8px 12px 0;color:#94a3b8;background:rgba(148,163,184,.08);' +
    'border-right:1px solid #e2e8f0;white-space:pre;user-select:none;}' +
    '.dark #tab-codews .cws-gutter{border-color:#1e293b;}' +
    '#tab-codews .cws-edwrap{position:relative;flex:1;min-width:0;}' +
    '#tab-codews .cws-hl,#tab-codews .cws-ed{margin:0;padding:12px;border:0;' +
    'font:12px/1.6 ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;' +
    'white-space:pre;tab-size:2;letter-spacing:0;}' +
    '#tab-codews .cws-hl{position:absolute;inset:0;overflow:hidden;pointer-events:none;color:#0f172a;}' +
    '.dark #tab-codews .cws-hl{color:#e2e8f0;}' +
    '#tab-codews .cws-ed{position:absolute;inset:0;width:100%;height:100%;overflow:auto;' +
    'background:transparent;color:transparent;caret-color:#4f46e5;resize:none;outline:none;}' +
    '#tab-codews .cws-ed:focus{box-shadow:inset 0 0 0 2px rgba(99,102,241,.35);}' +
    '#tab-codews .cws-t-kw{color:#7c3aed;font-weight:700;}' +
    '#tab-codews .cws-t-str{color:#047857;}' +
    '#tab-codews .cws-t-num{color:#b45309;}' +
    '#tab-codews .cws-t-com{color:#64748b;font-style:italic;}' +
    '#tab-codews .cws-t-tag{color:#2563eb;}' +
    '#tab-codews .cws-btn{border:1px solid #cbd5e1;border-radius:8px;padding:4px 12px;' +
    'font-size:12px;font-weight:700;cursor:pointer;background:#fff;color:#334155;}' +
    '.dark #tab-codews .cws-btn{background:#0f172a;color:#e2e8f0;border-color:#334155;}' +
    '#tab-codews .cws-btn.primary{background:#4f46e5;border-color:#4f46e5;color:#fff;}' +
    '#tab-codews .cws-btn.danger{color:#b91c1c;}' +
    '#tab-codews .cws-ai-msg{border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px;' +
    'font-size:12px;line-height:1.5;background:rgba(255,255,255,.7);white-space:pre-wrap;word-break:break-word;}' +
    '.dark #tab-codews .cws-ai-msg{border-color:#334155;background:rgba(2,6,23,.6);color:#e2e8f0;}' +
    '#tab-codews .cws-agent-row{display:flex;align-items:flex-start;gap:8px;border:1px solid #c7d2fe;' +
    'border-radius:8px;padding:7px 9px;background:rgba(99,102,241,.08);}' +
    '.dark #tab-codews .cws-agent-row{border-color:#3730a3;background:rgba(49,46,129,.35);}' +
    '#tab-codews .cws-agent-row input{margin-top:2px;accent-color:#4f46e5;}' +
    '#tab-codews .cws-step{border-left:3px solid #4f46e5;}' +
    '#tab-codews .cws-step.err{border-left-color:#dc2626;}';

  /* ---------- skeleton ---------- */

  function sectionHTML() {
    return '' +
    '<div class="lg:col-span-3 cws-card p-3 flex flex-col gap-2" style="min-height:420px">' +
      '<div class="flex items-center justify-between">' +
        '<h3 class="font-bold text-sm text-slate-800 dark:text-slate-100">Explorer</h3>' +
        '<button type="button" id="cws-refresh" class="cws-btn" title="Re-read the virtual FS">Refresh</button>' +
      '</div>' +
      '<div class="flex gap-2">' +
        '<input id="cws-newname" placeholder="new-file.js" maxlength="120" class="flex-1 min-w-0 text-xs border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-1.5 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100">' +
        '<button type="button" id="cws-new" class="cws-btn primary">+ New</button>' +
      '</div>' +
      '<div id="cws-files" class="flex flex-col gap-1 overflow-y-auto" style="max-height:46vh"></div>' +
      '<p class="text-[11px] text-slate-500 dark:text-slate-400">Shared with the Sandbox virtual FS (fs_write / fs_read / fs_list see the same files).</p>' +
    '</div>' +
    '<div class="lg:col-span-5 cws-card p-3 flex flex-col gap-2" style="min-height:420px">' +
      '<div class="flex items-center justify-between flex-wrap gap-2">' +
        '<h3 class="font-bold text-sm text-slate-800 dark:text-slate-100">Editor <span id="cws-lang" class="text-[11px] font-normal text-slate-500"></span></h3>' +
        '<div class="flex gap-2">' +
          '<button type="button" id="cws-run" class="cws-btn primary">Run (Ctrl+Enter)</button>' +
          '<button type="button" id="cws-save" class="cws-btn" title="Save (Ctrl+S)">Save</button>' +
          '<button type="button" id="cws-clear" class="cws-btn">Clear output</button>' +
        '</div>' +
      '</div>' +
      '<div id="cws-tabs" class="flex flex-wrap gap-1"></div>' +
      '<div class="cws-edscroll border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden bg-white dark:bg-slate-950">' +
        '<div id="cws-gutter" class="cws-gutter" aria-hidden="true">1</div>' +
        '<div class="cws-edwrap">' +
          '<pre id="cws-hl" class="cws-hl" aria-hidden="true"></pre>' +
          '<textarea id="cws-ed" class="cws-ed" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Code editor"></textarea>' +
        '</div>' +
      '</div>' +
      '<div class="text-xs font-bold text-slate-700 dark:text-slate-200">Output</div>' +
      '<pre id="cws-out" aria-live="polite" class="font-mono text-xs whitespace-pre-wrap max-h-56 overflow-y-auto bg-white/80 dark:bg-slate-950/80 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-xl p-3" style="min-height:96px">Press Run to execute the active file.</pre>' +
      '<div id="cws-prevwrap" style="display:none">' +
        '<div class="text-xs font-bold text-slate-700 dark:text-slate-200 mb-1">Preview (sandboxed)</div>' +
        '<iframe id="cws-prev" sandbox="allow-scripts" title="HTML preview" class="w-full h-64 bg-white border border-slate-200 dark:border-slate-800 rounded-xl"></iframe>' +
      '</div>' +
    '</div>' +
    '<div class="lg:col-span-4 cws-card p-3 flex flex-col gap-2" style="min-height:420px">' +
      '<div class="flex items-center justify-between">' +
        '<h3 class="font-bold text-sm text-slate-800 dark:text-slate-100">AI ASSIST</h3>' +
        '<button type="button" id="cws-ai-status" class="cws-btn" title="Re-check AI routes">Check route</button>' +
      '</div>' +
      '<div id="cws-route" class="text-[11px] text-slate-500 dark:text-slate-400">Checking AI routes…</div>' +
      '<label class="cws-agent-row" for="cws-agent">' +
        '<input type="checkbox" id="cws-agent">' +
        '<span class="text-[11px] leading-snug text-slate-600 dark:text-slate-300"><b>Agent mode</b> — let the assistant run multi-step tool actions (fs_write / fs_read / fs_list / eval_js, up to 6 steps, stops on error). Off: replies only insert when you press Insert.</span>' +
      '</label>' +
      '<div id="cws-ailog" class="flex flex-col gap-2 overflow-y-auto" style="max-height:44vh"></div>' +
      '<div class="flex gap-2 mt-auto">' +
        '<input id="cws-aiin" placeholder="Ask about the active file…" class="flex-1 min-w-0 text-xs border border-slate-300 dark:border-slate-700 rounded-lg px-2 py-2 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-100">' +
        '<button type="button" id="cws-aisend" class="cws-btn primary">Send</button>' +
      '</div>' +
    '</div>';
  }

  function mount() {
    if (document.getElementById('tab-codews')) { return; }
    var style = document.createElement('style');
    style.id = 'cws-style';
    style.textContent = CSS;
    document.head.appendChild(style);

    /* Topbar button right after Sandbox so switchTab('codews') just works. */
    var nav = document.getElementById('top-nav-scroll');
    var anchor = document.getElementById('tab-btn-sandbox');
    if (nav) {
      var btn = document.createElement('button');
      btn.id = 'tab-btn-codews';
      btn.type = 'button';
      btn.title = 'VS Code-like coding workspace';
      btn.className = anchor ? anchor.className :
        'tab-btn flex items-center gap-2 px-3 py-1.5 text-xs font-semibold rounded-lg shrink-0';
      btn.innerHTML = '<i class="fa-solid fa-laptop-code text-emerald-500 dark:text-emerald-400"></i> Code WS';
      btn.addEventListener('click', function () {
        if (typeof window.switchTab === 'function') { window.switchTab('codews'); }
      });
      if (anchor && anchor.parentNode === nav) { nav.insertBefore(btn, anchor.nextSibling); }
      else { nav.appendChild(btn); }
    }

    /* Section right after the sandbox tab. */
    var sec = document.createElement('section');
    sec.id = 'tab-codews';
    sec.className = 'tab-content hidden w-full flex-col lg:grid lg:grid-cols-12 gap-3 flex-grow scroll-mt-24 mb-2 pb-2';
    sec.innerHTML = sectionHTML();
    var sandbox = document.getElementById('tab-sandbox');
    if (sandbox && sandbox.parentNode) { sandbox.parentNode.insertBefore(sec, sandbox.nextSibling); }
    else { document.body.appendChild(sec); }

    el.files = document.getElementById('cws-files');
    el.tabs = document.getElementById('cws-tabs');
    el.ed = document.getElementById('cws-ed');
    el.hl = document.getElementById('cws-hl');
    el.gutter = document.getElementById('cws-gutter');
    el.out = document.getElementById('cws-out');
    el.lang = document.getElementById('cws-lang');
    el.prevw = document.getElementById('cws-prevwrap');
    el.prev = document.getElementById('cws-prev');
    el.ailog = document.getElementById('cws-ailog');
    el.aiin = document.getElementById('cws-aiin');
    el.route = document.getElementById('cws-route');

    wireEditor();
    wireFiles();
    wireRun();
    wireAI();
    renderFiles();
    openFile(activePath);
    refreshRoute();
    /* Deep link: 9.1.html#codews (or 9.0.html#codews) opens this tab. */
    var openFromHash = function () {
      try {
        if (window.location && window.location.hash === '#codews' &&
            typeof window.switchTab === 'function') { window.switchTab('codews'); }
      } catch (e) { /* hash is a nicety only */ }
    };
    openFromHash();
    try { window.addEventListener('hashchange', openFromHash); } catch (e) { /* ignore */ }
  }

  /* ---------- editor ---------- */

  function syncHighlight() {
    if (!el.ed) { return; }
    var lang = langOf(activePath);
    var code = el.ed.value;
    /* Trailing newline keeps the highlight layer the same height as the
       textarea so the last line never clips. */
    el.hl.innerHTML = highlight(code, lang) + '\n';
    var lines = code.split('\n').length;
    var g = '';
    for (var i = 1; i <= lines; i++) { g += (i === 1 ? '' : '\n') + i; }
    el.gutter.textContent = g;
    syncScroll();
  }

  function syncScroll() {
    if (!el.ed) { return; }
    el.hl.scrollTop = el.ed.scrollTop;
    el.hl.scrollLeft = el.ed.scrollLeft;
    el.gutter.scrollTop = el.ed.scrollTop;
  }

  function markDirty() {
    if (!activePath) { return; }
    dirty[activePath] = el.ed.value;
    renderTabs();
  }

  function saveActive() {
    if (!activePath) { return; }
    files[activePath] = el.ed.value;
    delete dirty[activePath];
    persistFiles(files);
    renderFiles();
    renderTabs();
    printLine('Saved "' + activePath + '" (' + byteLen(files[activePath]) + ' bytes).');
  }

  function openFile(path) {
    if (typeof files[path] !== 'string') { return; }
    activePath = path;
    if (openTabs.indexOf(path) === -1) { openTabs.push(path); }
    el.ed.value = currentContent(path);
    el.lang.textContent = '· ' + langOf(path).toUpperCase() + (typeof dirty[path] === 'string' ? ' · unsaved' : '');
    syncHighlight();
    el.ed.scrollTop = 0;
    renderFiles();
    renderTabs();
    persistTabs();
  }

  function closeTab(path) {
    var i = openTabs.indexOf(path);
    if (i === -1) { return; }
    if (typeof dirty[path] === 'string') {
      try {
        if (!window.confirm('Close "' + path + '" without saving?')) { return; }
      } catch (e) { return; }
      delete dirty[path];
    }
    openTabs.splice(i, 1);
    if (!openTabs.length) {
      var rest = Object.keys(files).sort();
      if (!rest.length) { return; }
      openTabs.push(rest[0]);
    }
    if (activePath === path) { activePath = openTabs[Math.max(0, i - 1)] || openTabs[0]; }
    el.ed.value = currentContent(activePath);
    syncHighlight();
    renderFiles();
    renderTabs();
    persistTabs();
  }

  function renderTabs() {
    if (!el.tabs) { return; }
    el.tabs.textContent = '';
    openTabs.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cws-tab' + (p === activePath ? ' on' : '');
      var label = document.createElement('span');
      label.textContent = (typeof dirty[p] === 'string' ? '● ' : '') + p;
      b.appendChild(label);
      b.title = p;
      b.addEventListener('click', function () { openFile(p); });
      var x = document.createElement('span');
      x.textContent = '×';
      x.title = 'Close';
      x.style.cssText = 'font-weight:700;padding:0 2px;';
      x.addEventListener('click', function (ev) { ev.stopPropagation(); closeTab(p); });
      b.appendChild(x);
      el.tabs.appendChild(b);
    });
    if (el.lang) {
      el.lang.textContent = activePath
        ? '· ' + langOf(activePath).toUpperCase() + (typeof dirty[activePath] === 'string' ? ' · unsaved' : '')
        : '';
    }
  }

  function wireEditor() {
    el.ed.addEventListener('input', function () { markDirty(); syncHighlight(); });
    el.ed.addEventListener('scroll', syncScroll);
    el.ed.addEventListener('keydown', function (e) {
      if (e.key === 'Tab' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        var s = el.ed.selectionStart, t = el.ed.selectionEnd;
        el.ed.value = el.ed.value.slice(0, s) + '  ' + el.ed.value.slice(t);
        el.ed.selectionStart = el.ed.selectionEnd = s + 2;
        markDirty(); syncHighlight();
      } else if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.key === 'S')) {
        e.preventDefault();
        saveActive();
      } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        runActive();
      }
    });
    document.getElementById('cws-save').addEventListener('click', saveActive);
    document.getElementById('cws-clear').addEventListener('click', function () {
      el.out.textContent = '';
      if (el.prevw) { el.prevw.style.display = 'none'; }
    });
  }

  /* ---------- explorer ---------- */

  function renderFiles() {
    if (!el.files) { return; }
    el.files.textContent = '';
    Object.keys(files).sort().forEach(function (p) {
      var row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;gap:4px;';
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cws-file' + (p === activePath ? ' on' : '');
      b.title = p + ' (' + byteLen(files[p]) + ' bytes)';
      var icon = document.createElement('span');
      icon.textContent = langOf(p) === 'html' ? '🌐' : langOf(p) === 'py' ? '🐍' : langOf(p) === 'text' ? '📝' : '📄';
      b.appendChild(icon);
      var nm = document.createElement('span');
      nm.style.cssText = 'flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;';
      nm.textContent = (typeof dirty[p] === 'string' ? '● ' : '') + p;
      b.appendChild(nm);
      b.addEventListener('click', function () { openFile(p); });
      row.appendChild(b);
      var del = document.createElement('button');
      del.type = 'button';
      del.className = 'cws-btn danger';
      del.textContent = 'Del';
      del.title = 'Delete ' + p;
      del.addEventListener('click', function () { deleteFile(p); });
      row.appendChild(del);
      el.files.appendChild(row);
    });
  }

  function deleteFile(p) {
    try {
      if (!window.confirm('Delete "' + p + '"?')) { return; }
    } catch (e) { return; }
    delete files[p];
    delete dirty[p];
    var i = openTabs.indexOf(p);
    if (i !== -1) { openTabs.splice(i, 1); }
    if (!Object.keys(files).length) { files['hello.js'] = seeds()['hello.js']; }
    if (!openTabs.length) { openTabs.push(Object.keys(files).sort()[0]); }
    if (activePath === p || typeof files[activePath] !== 'string') { activePath = openTabs[0]; }
    persistFiles(files);
    el.ed.value = currentContent(activePath);
    syncHighlight();
    renderFiles();
    renderTabs();
    persistTabs();
    printLine('Deleted "' + p + '".');
  }

  function wireFiles() {
    document.getElementById('cws-new').addEventListener('click', function () {
      var input = document.getElementById('cws-newname');
      var name;
      try { name = cleanPath(input.value); }
      catch (e) { printLine('ERROR: ' + e.message); return; }
      if (typeof files[name] === 'string') { openFile(name); return; }
      files[name] = '';
      persistFiles(files);
      input.value = '';
      renderFiles();
      openFile(name);
      printLine('Created "' + name + '".');
    });
    document.getElementById('cws-refresh').addEventListener('click', function () {
      var fresh = loadFiles();
      Object.keys(dirty).forEach(function (p) { delete dirty[p]; });
      files = fresh;
      openTabs = openTabs.filter(function (p) { return typeof files[p] === 'string'; });
      if (!openTabs.length) { openTabs = Object.keys(files).sort().slice(0, 3); }
      if (typeof files[activePath] !== 'string') { activePath = openTabs[0]; }
      el.ed.value = currentContent(activePath);
      syncHighlight();
      renderFiles();
      renderTabs();
      persistTabs();
      printLine('Explorer refreshed: ' + Object.keys(files).length + ' file(s).');
    });
  }

  /* ---------- output + runners ---------- */

  function printRaw(text) {
    var t = String(text);
    if (t && t.charAt(t.length - 1) !== '\n') { t += '\n'; }
    el.out.appendChild(document.createTextNode(t));
    el.out.scrollTop = el.out.scrollHeight;
  }

  function printLine(text) { printRaw(String(text) + '\n'); }

  function runActive() {
    if (!activePath) { return; }
    var code = el.ed.value;
    var lang = langOf(activePath);
    if (el.prevw) { el.prevw.style.display = 'none'; }
    if (lang === 'html') { runHTML(code); return; }
    if (lang === 'py') { runPythonNote(); return; }
    if (lang === 'js') { runJS(code); return; }
    el.out.textContent = '';
    printLine('No runner for ".' + lang + '" — showing file as text:');
    printLine(code.slice(0, 4000));
  }

  function runHTML(code) {
    el.out.textContent = '';
    printLine('Rendering HTML in the sandboxed preview below (scripts allowed, isolated).');
    try {
      el.prev.srcdoc = code;
      el.prevw.style.display = '';
    } catch (e) {
      printLine('ERROR: preview failed: ' + (e && e.message ? e.message : String(e)));
    }
  }

  function runPythonNote() {
    el.out.textContent = '';
    printLine('Python cannot run here: this workspace bundles no Python runtime,');
    printLine('and nothing is downloaded without asking. Options:');
    printLine('  1. The Sandbox tab Code Lab runs Python via Pyodide when online.');
    printLine('  2. Ask AI ASSIST to explain or translate the file to JavaScript.');
  }

  /* JavaScript runs inside a fresh sandbox="allow-scripts" iframe per run.
     No allow-same-origin: the guest cannot touch this page, localStorage,
     or the network beyond what plain scripts allow; it only postMessages
     captured console lines back. "</script" is escaped so user code cannot
     break out of the runner script block. */
  function runJS(code) {
    el.out.textContent = '';
    printLine('=== JavaScript (sandboxed iframe) ===');
    var token = 'cws' + Date.now() + Math.floor(Math.random() * 1e6);
    var safe = String(code).replace(/<\/script/gi, '<\\/script');
    var runner = '(function(){\n' +
      'var TOKEN=' + JSON.stringify(token) + ';\n' +
      'function send(type,text){try{parent.postMessage({cws:TOKEN,type:type,text:String(text)},"*");}catch(e){}}\n' +
      'var __c={};\n' +
      '["log","info","warn","error","debug"].forEach(function(lv){\n' +
      '  __c[lv]=function(){var a=[].map.call(arguments,function(x){\n' +
      '    try{return typeof x==="string"?x:JSON.stringify(x);}catch(e){return String(x);}});\n' +
      '    send("line",(lv==="log"?"":"["+lv+"] ")+a.join(" "));};\n' +
      '});\n' +
      'window.addEventListener("error",function(e){send("line","ERROR: "+(e.message||e.error||"unknown error"));});\n' +
      'send("started","");\n' +
      'try{\n' +
      '  var __fn=new Function("console",' + JSON.stringify(safe) + ');\n' +
      '  var __t0=Date.now();\n' +
      '  var __r=__fn(__c);\n' +
      '  if(typeof __r!=="undefined"){try{send("line","[return] "+(typeof __r==="string"?__r:JSON.stringify(__r)));}catch(e){send("line","[return] "+String(__r));}}\n' +
      '  send("done","Finished in "+(Date.now()-__t0)+" ms.");\n' +
      '}catch(e){send("done","ERROR: "+(e&&e.name?e.name+": ":"")+(e&&e.message!==undefined?e.message:String(e)));}\n' +
      '})();';

    var frame = document.createElement('iframe');
    frame.setAttribute('sandbox', 'allow-scripts');
    frame.setAttribute('title', 'JS sandbox runner');
    frame.style.display = 'none';
    var finished = false;
    var timer = null;

    function cleanup() {
      finished = true;
      if (timer) { try { clearTimeout(timer); } catch (e) {} }
      try { window.removeEventListener('message', onMsg); } catch (e) {}
      try { if (frame.parentNode) { frame.parentNode.removeChild(frame); } } catch (e) {}
    }

    function onMsg(ev) {
      var d = ev && ev.data;
      if (!d || d.cws !== token || finished) { return; }
      if (ev.source !== frame.contentWindow) { return; }
      if (d.type === 'line') { printLine(d.text); }
      else if (d.type === 'done') { printLine(d.text); cleanup(); }
    }
    window.addEventListener('message', onMsg);
    document.body.appendChild(frame);
    timer = setTimeout(function () {
      if (!finished) { printLine('ERROR: timed out after ' + RUN_TIMEOUT_MS + ' ms (infinite loop?).'); cleanup(); }
    }, RUN_TIMEOUT_MS);
    try {
      frame.srcdoc = '<!DOCTYPE html><html><body><script>' + runner + '<\/script></body></html>';
    } catch (e) {
      printLine('ERROR: could not start the sandbox: ' + (e && e.message ? e.message : String(e)));
      cleanup();
    }
  }

  function wireRun() {
    document.getElementById('cws-run').addEventListener('click', runActive);
  }

  /* ---------- AI ASSIST (cloud -> on-device -> offline fallback) ---------- */

  function cloudEndpoints() {
    try {
      if (window.AIHub && typeof window.AIHub.listEndpoints === 'function') {
        return (window.AIHub.listEndpoints() || []).filter(function (e) { return e && e.kind === 'cloud'; });
      }
    } catch (e) { /* ignore */ }
    return [];
  }

  function codeRoute() {
    try {
      if (window.AIHub && typeof window.AIHub.resolve === 'function') {
        return window.AIHub.resolve('code') || window.AIHub.resolve('chat') || null;
      }
    } catch (e) { /* ignore */ }
    return null;
  }

  function downloadedLocals() {
    var out = [];
    try {
      var catalog = window.LOCAL_MODELS || {};
      var st = lsGet(LOCAL_STATE_KEY);
      if (!st && window.modelManager && window.modelManager.state) { st = window.modelManager.state; }
      st = st || {};
      Object.keys(catalog).forEach(function (key) {
        var entry = catalog[key] || {};
        if (entry.type !== 'text' && entry.type !== 'coder') { return; }
        if (st[key] && st[key].status === 'downloaded') {
          out.push({ key: key, name: entry.name || key });
        }
      });
    } catch (e) { /* ignore */ }
    return out;
  }

  function refreshRoute() {
    if (!el.route) { return; }
    var clouds = cloudEndpoints();
    var locals = downloadedLocals();
    var route = codeRoute();
    var parts = [];
    if (route && route.kind === 'cloud') {
      parts.push('Cloud ready (' + (route.label || route.id) + '). Replies come from your Settings route.');
    } else if (clouds.length) {
      parts.push('Cloud key saved but no Code-lab route — set one in Settings, or use on-device below.');
    } else {
      parts.push('No cloud endpoint.');
    }
    parts.push(locals.length
      ? 'On-device ready: ' + locals.map(function (m) { return m.name; }).join(', ') + '.'
      : 'No on-device model downloaded.');
    el.route.textContent = 'Route: ' + parts.join(' ');
  }

  function aiMsg(who, text, withInsert) {
    var d = document.createElement('div');
    d.className = 'cws-ai-msg';
    var head = document.createElement('div');
    head.style.cssText = 'font-weight:700;font-size:11px;margin-bottom:4px;color:#475569;';
    head.textContent = who;
    d.appendChild(head);
    var body = document.createElement('div');
    body.textContent = text;
    d.appendChild(body);
    if (withInsert) {
      var row = document.createElement('div');
      row.style.cssText = 'margin-top:6px;display:flex;gap:6px;';
      var ins = document.createElement('button');
      ins.type = 'button';
      ins.className = 'cws-btn primary';
      ins.textContent = 'Insert into editor';
      ins.addEventListener('click', function () { insertIntoEditor(text); });
      row.appendChild(ins);
      d.appendChild(row);
    }
    el.ailog.appendChild(d);
    el.ailog.scrollTop = el.ailog.scrollHeight;
    return body;
  }

  function extractCode(text) {
    var m = /```(?:\w+)?\n([\s\S]*?)```/.exec(String(text));
    return m ? m[1].replace(/\n$/, '') : String(text);
  }

  function insertIntoEditor(text) {
    if (!el.ed) { return; }
    var snippet = extractCode(text);
    var s = el.ed.selectionStart || 0, t = (el.ed.selectionEnd === undefined) ? s : el.ed.selectionEnd;
    el.ed.value = el.ed.value.slice(0, s) + snippet + el.ed.value.slice(t);
    el.ed.selectionStart = el.ed.selectionEnd = s + snippet.length;
    el.ed.focus();
    markDirty(); syncHighlight();
    printLine('Inserted AI suggestion into "' + activePath + '" (unsaved — Ctrl+S to save).');
  }

  /* ---------- Agent mode (multi-step tool actions, opt-in) ---------- */

  var AGENT_KEY = 'anthocyan_codews_agent';
  var MAX_AGENT_STEPS = 6;
  var AGENT_TOOLS = { fs_write: 1, fs_read: 1, fs_list: 1, eval_js: 1 };

  function agentOn() {
    var c = document.getElementById('cws-agent');
    if (c) { return !!c.checked; }
    try { return lsGet(AGENT_KEY) === '1'; } catch (e) { return false; }
  }

  function addInsertButton(wrap, text) {
    if (!wrap || wrap.querySelector('.cws-btn')) { return; }
    var row = document.createElement('div');
    row.style.cssText = 'margin-top:6px;';
    var ins = document.createElement('button');
    ins.type = 'button';
    ins.className = 'cws-btn primary';
    ins.textContent = 'Insert into editor';
    ins.addEventListener('click', function () { insertIntoEditor(text); });
    row.appendChild(ins);
    wrap.appendChild(row);
  }

  /* Parse ```tool fences, each holding JSON {"tool":"fs_write","args":{...}}.
     Unknown tools and unparsable fences are reported, never executed. */
  function parseAgentSteps(text) {
    var steps = [], bad = [];
    var re = /```tool[^\n]*\n([\s\S]*?)```/g, m;
    while ((m = re.exec(String(text))) !== null) {
      var raw = String(m[1] || '').trim();
      try {
        var obj = JSON.parse(raw);
        var name = obj && (obj.tool || obj.name);
        var args = (obj && obj.args && typeof obj.args === 'object') ? obj.args : {};
        if (!name || !AGENT_TOOLS[name]) { bad.push('Skipped unsupported tool: ' + String(name || '(missing)')); continue; }
        steps.push({ tool: name, args: args });
      } catch (e) { bad.push('Skipped unparsable tool fence: ' + (e && e.message ? e.message : String(e))); }
    }
    return { steps: steps.slice(0, MAX_AGENT_STEPS), total: steps.length, bad: bad };
  }

  function resultText(res) {
    if (res === null || res === undefined) { return '(no result)'; }
    if (typeof res === 'string') { return res.slice(0, 2000); }
    if (res.summaryText) { return String(res.summaryText).slice(0, 2000); }
    try { return JSON.stringify(res, null, 2).slice(0, 2000); }
    catch (e) { return String(res); }
  }

  /* Local fallback when tools_v89 (window.OmniToolsRun) is not loaded:
     fs_* act on this workspace's own virtual-FS view; eval_js captures
     console output from a Function, mirroring tools_v89's eval_js. */
  function runAgentToolLocal(name, args) {
    args = args || {};
    if (name === 'fs_list') {
      var names = Object.keys(files).sort();
      return Promise.resolve({ ok: true, text: 'Files (' + names.length + '):\n' +
        names.map(function (p) { return '  ' + p + ' (' + byteLen(files[p]) + ' bytes)'; }).join('\n') });
    }
    if (name === 'fs_read') {
      var rp; try { rp = cleanPath(args.path || args.name); } catch (e) { return Promise.resolve({ ok: false, text: e.message }); }
      if (typeof files[rp] !== 'string') { return Promise.resolve({ ok: false, text: 'No file at "' + rp + '".' }); }
      return Promise.resolve({ ok: true, text: String(files[rp]).slice(0, 4000) });
    }
    if (name === 'fs_write') {
      var wp; try { wp = cleanPath(args.path || args.name); } catch (e2) { return Promise.resolve({ ok: false, text: e2.message }); }
      if (args.content === undefined || args.content === null) { return Promise.resolve({ ok: false, text: 'fs_write needs content.' }); }
      files[wp] = String(args.content);
      delete dirty[wp];
      persistFiles(files);
      return Promise.resolve({ ok: true, text: 'Wrote "' + wp + '" (' + byteLen(files[wp]) + ' bytes).' });
    }
    if (name === 'eval_js') {
      var code = String(args.code !== undefined ? args.code : (args.text || ''));
      if (!code.trim()) { return Promise.resolve({ ok: false, text: 'eval_js needs code.' }); }
      var lines = [];
      var fake = {};
      ['log', 'info', 'warn', 'error', 'debug'].forEach(function (lv) {
        fake[lv] = function () {
          var parts = [];
          for (var i = 0; i < arguments.length; i++) {
            try { parts.push(typeof arguments[i] === 'string' ? arguments[i] : JSON.stringify(arguments[i])); }
            catch (e) { parts.push(String(arguments[i])); }
          }
          lines.push((lv === 'log' ? '' : lv + ': ') + parts.join(' '));
        };
      });
      try {
        var ret = new Function('console', '"use strict";\n' + code)(fake);
        if (ret && typeof ret.then === 'function') {
          return ret.then(function (v) {
            return { ok: true, text: (lines.join('\n') || '(no console output)') + (typeof v === 'undefined' ? '' : '\nreturn: ' + String(v)) };
          }, function (e) { return { ok: false, text: String((e && e.message) || e) }; });
        }
        return Promise.resolve({ ok: true, text: (lines.join('\n') || '(no console output)') + (typeof ret === 'undefined' ? '' : '\nreturn: ' + String(ret)) });
      } catch (e3) { return Promise.resolve({ ok: false, text: String((e3 && e3.message) || e3) }); }
    }
    return Promise.resolve({ ok: false, text: 'Unsupported tool "' + name + '".' });
  }

  function runAgentTool(name, args) {
    if (typeof window.OmniToolsRun === 'function') {
      return Promise.resolve()
        .then(function () { return window.OmniToolsRun(name, args || {}); })
        .then(function (res) {
          if (res && typeof res.ok === 'boolean') {
            return res.ok ? { ok: true, text: resultText(res.result !== undefined ? res.result : res) }
                          : { ok: false, text: String(res.error || 'Tool failed.') };
          }
          if (res && res.error && !res.result) { return { ok: false, text: String(res.error) }; }
          return { ok: true, text: resultText(res) };
        })
        .catch(function (e) { return { ok: false, text: String((e && e.message) || e) }; });
    }
    return runAgentToolLocal(name, args);
  }

  /* After a tool touches the shared store, mirror it into the explorer and
     open the affected file so the user sees the change in a tab. */
  function syncAfterWrite(path) {
    files = loadFiles();
    if (path) { delete dirty[path]; }
    renderFiles();
    if (path && typeof files[path] === 'string') { openFile(path); }
    else { renderTabs(); }
  }

  function executeAgentSteps(parsed) {
    var chain = Promise.resolve();
    parsed.bad.forEach(function (b) { aiMsg('Agent · skipped', b, false); });
    if (parsed.total > MAX_AGENT_STEPS) {
      aiMsg('Agent · note', 'Proposed ' + parsed.total + ' steps; running only the first ' + MAX_AGENT_STEPS + '.', false);
    }
    parsed.steps.forEach(function (step, idx) {
      chain = chain.then(function (state) {
        if (state && state.stopped) { return state; }
        var body = aiMsg('Agent step ' + (idx + 1) + '/' + parsed.steps.length + ' · ' + step.tool,
          JSON.stringify(step.args).slice(0, 600) + '\nRunning…', false);
        if (body && body.parentNode) { body.parentNode.classList.add('cws-step'); }
        return runAgentTool(step.tool, step.args).then(function (res) {
          if (body) { body.textContent = JSON.stringify(step.args).slice(0, 600) + '\n' + (res.ok ? 'Result: ' : 'ERROR: ') + res.text; }
          if (body && body.parentNode && !res.ok) { body.parentNode.classList.add('err'); }
          printLine('[agent] ' + step.tool + ' → ' + (res.ok ? 'ok' : 'ERROR: ' + res.text));
          if (!res.ok) {
            aiMsg('Agent · stopped', 'Stopping after step ' + (idx + 1) + ' (' + step.tool + ') failed. Remaining steps were not run.', false);
            return { stopped: true };
          }
          if (step.tool === 'fs_write') { syncAfterWrite(step.args.path || step.args.name); }
          if (step.tool === 'fs_list' || step.tool === 'fs_read') { files = loadFiles(); renderFiles(); }
          return {};
        });
      });
    });
    return chain.then(function (state) {
      if (state && state.stopped) { return; }
      aiMsg('Agent · done', 'Finished. Review the steps above; files changed by fs_write are open in tabs (Ctrl+S is not needed — tool writes are already saved to the virtual FS).', false);
    });
  }

  /* Full-text completion for agent mode, reusing the same cloud → on-device
     routing as manual mode. Resolves null when no route is available. */
  function getAIText(prompt, context, system) {
    var route = codeRoute();
    function viaLocal() {
      var locals = downloadedLocals();
      if (!window.modelManager || typeof window.modelManager.generateText !== 'function' || !locals.length) {
        return Promise.resolve(null);
      }
      var pick = null, i;
      for (i = 0; i < locals.length; i++) { if (/coder/i.test(locals[i].name)) { pick = locals[i]; break; } }
      pick = pick || locals[0];
      var acc = '';
      return window.modelManager.generateText(pick.key, [
        { role: 'system', content: system },
        { role: 'user', content: prompt + '\n\n' + context }
      ], function (piece) { acc += String(piece || ''); })
        .then(function (out) { return String(out || acc || '') || null; })
        .catch(function () { return acc || null; });
    }
    if (window.AIHub && typeof window.AIHub.complete === 'function' && route) {
      return window.AIHub.complete('code', { user: prompt + '\n\n' + context, system: system })
        .then(function (out) { return String(out || '') || null; })
        .catch(function (e) {
          var msg = String((e && e.message) || e);
          if (msg === 'NO_AI' || /route|key|credential/i.test(msg)) { return viaLocal(); }
          return viaLocal().then(function (t) { return t || ('AI failed: ' + msg); });
        });
    }
    return viaLocal();
  }

  function sendAIAgent(prompt, context) {
    var system = 'You are an autonomous coding agent inside a browser IDE. ' +
      'Work in small steps. To act, emit one ```tool fence per step containing JSON ' +
      '{"tool":"fs_write","args":{"path":"file.js","content":"..."}} — allowed tools: ' +
      'fs_write {path,content}, fs_read {path}, fs_list {}, eval_js {code}. ' +
      'Use at most ' + MAX_AGENT_STEPS + ' steps, in order. Explain briefly outside the fences. ' +
      'Put any final code also in a normal fenced block.';
    var card = aiMsg('Agent', '…', false);
    getAIText(prompt, context, system).then(function (out) {
      if (!out) { card.textContent = offlineFallback(prompt); return; }
      card.textContent = String(out);
      var parsed = parseAgentSteps(out);
      if (!parsed.steps.length && !parsed.bad.length) {
        card.textContent += '\n\n(No tool steps proposed — nothing was executed. Press Insert to use the code manually.)';
        addInsertButton(card.parentNode, String(out));
        return;
      }
      executeAgentSteps(parsed);
    }).catch(function (e) {
      card.textContent = 'Agent failed: ' + String((e && e.message) || e) + '\n\n' + offlineFallback(prompt);
    });
  }

  function offlineFallback(prompt) {
    void prompt;
    return 'No AI route is available right now, so here is how to switch me on:\n' +
      '1. Cloud: open Settings, add an API key, and set a route for "Code lab".\n' +
      '2. On-device: on this page, download a WebLLM model (e.g. Qwen2.5-Coder 0.5B)\n' +
      '   and the assistant will use it with no key and no network.\n' +
      '3. Meanwhile the Sandbox tab Playground can already answer questions\n' +
      '   with trained, Hugging Face, or tool-backed models.';
  }

  function sendAI() {
    var prompt = String(el.aiin.value || '').trim();
    if (!prompt) { return; }
    el.aiin.value = '';
    aiMsg('You', prompt, false);
    var context = activePath
      ? '// active file: ' + activePath + ' (' + langOf(activePath) + ')\n' + currentContent(activePath).slice(0, 4000)
      : '(no file open)';
    var system = 'You are a concise coding assistant inside a browser IDE. ' +
      'Help with the user request about the active file. Put code in one fenced block.';
    if (agentOn()) { sendAIAgent(prompt, context); return; }
    var route = codeRoute();

    /* (a) AIHub route (cloud or local, per the user's Settings). */
    if (window.AIHub && typeof window.AIHub.complete === 'function' && route) {
      var card = aiMsg((route.kind === 'local' ? 'On-device · ' : 'Cloud · ') + (route.label || route.id), '…', false);
      window.AIHub.complete('code', { user: prompt + '\n\n' + context, system: system })
        .then(function (out) {
          card.textContent = String(out || '(empty response)');
          var wrap = card.parentNode;
          if (wrap && !wrap.querySelector('.cws-btn')) {
            var row = document.createElement('div');
            row.style.cssText = 'margin-top:6px;';
            var ins = document.createElement('button');
            ins.type = 'button';
            ins.className = 'cws-btn primary';
            ins.textContent = 'Insert into editor';
            (function (txt) {
              ins.addEventListener('click', function () { insertIntoEditor(txt); });
            })(String(out || ''));
            row.appendChild(ins);
            wrap.appendChild(row);
          }
        })
        .catch(function (e) {
          var msg = String((e && e.message) || e);
          if (msg === 'NO_AI' || /route|key|credential/i.test(msg)) {
            card.textContent = 'Cloud route failed (' + msg + ') — trying on-device…';
            sendAILocal(prompt, context, system, card);
          } else {
            card.textContent = 'AI failed: ' + msg;
          }
        });
      return;
    }
    /* (b) downloaded WebLLM via modelManager, direct. */
    sendAILocal(prompt, context, system, null);
  }

  function sendAILocal(prompt, context, system, card) {
    var locals = downloadedLocals();
    if (!window.modelManager || typeof window.modelManager.generateText !== 'function' || !locals.length) {
      aiMsg('Offline fallback', offlineFallback(prompt), false);
      if (card) { card.textContent += '\n(No on-device model downloaded either.)'; }
      return;
    }
    var pick = null, i;
    for (i = 0; i < locals.length; i++) {
      if (/coder/i.test(locals[i].name)) { pick = locals[i]; break; }
    }
    pick = pick || locals[0];
    var stream = card || aiMsg('On-device · ' + pick.name, '…', false);
    window.modelManager.generateText(pick.key, [
      { role: 'system', content: system },
      { role: 'user', content: prompt + '\n\n' + context }
    ], function (piece) {
      stream.textContent = (stream.textContent === '…' ? '' : stream.textContent) + String(piece || '');
    }).then(function (out) {
      stream.textContent = String(out || '(empty response)');
      var wrap = stream.parentNode;
      if (wrap && !wrap.querySelector('.cws-btn')) {
        var ins = document.createElement('button');
        ins.type = 'button';
        ins.className = 'cws-btn primary';
        ins.textContent = 'Insert into editor';
        (function (txt) {
          ins.addEventListener('click', function () { insertIntoEditor(txt); });
        })(String(out || ''));
        var row = document.createElement('div');
        row.style.cssText = 'margin-top:6px;';
        row.appendChild(ins);
        wrap.appendChild(row);
      }
    }).catch(function (e) {
      stream.textContent = 'On-device generation failed: ' + String((e && e.message) || e) +
        '\n\n' + offlineFallback(prompt);
    });
  }

  function wireAI() {
    var agentBox = document.getElementById('cws-agent');
    if (agentBox) {
      try { agentBox.checked = lsGet(AGENT_KEY) === '1'; } catch (e) { agentBox.checked = false; }
      agentBox.addEventListener('change', function () {
        lsSet(AGENT_KEY, agentBox.checked ? '1' : '0');
        aiMsg('Agent mode', agentBox.checked
          ? 'Agent mode ON — the assistant may run up to ' + MAX_AGENT_STEPS + ' tool steps per reply (fs_write / fs_read / fs_list / eval_js) and stops on the first error.'
          : 'Agent mode OFF — replies only insert when you press Insert.', false);
      });
    }
    document.getElementById('cws-aisend').addEventListener('click', sendAI);
    el.aiin.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAI(); }
    });
    document.getElementById('cws-ai-status').addEventListener('click', function () {
      refreshRoute();
      aiMsg('Route', el.route.textContent, false);
    });
  }

  /* ---------- boot (never throws) ---------- */

  try {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', mount);
    } else {
      mount();
    }
  } catch (e) { /* workspace is optional; the page must keep working */ }

})();
