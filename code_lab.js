/* Anthocyan Code Lab: in-browser JavaScript / Python / Web playground.
 * Self-injects a card into <section id="tab-sandbox"> on DOMContentLoaded.
 * Vanilla JS, no dependencies, works from file://. Python runs on Pyodide,
 * loaded lazily from CDN only when the Python tab first runs. Optional AI
 * actions (Explain / Debug / Improve) use window.AIHub when a 'code' route
 * resolves, and stay hidden otherwise. */
(function () {
'use strict';

var STORE_KEY = 'anthocyan_codelab';
var PYODIDE_URL = 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js';
var AI_WATCH_MS = 5000;
var AI_POLL_MS = 250;

/* Starter templates per language. The first of each list is the default. */
var TEMPLATES = {
  js: [
    {
      name: 'Hello console',
      code: "// JavaScript runs in-page, right here in your browser.\n" +
        "console.log('Hello from the Code Lab!');\n" +
        "const numbers = [1, 2, 3, 4, 5];\n" +
        "const doubled = numbers.map(function (n) { return n * 2; });\n" +
        "console.log('doubled:', doubled);\n"
    },
    {
      name: 'Functions + return',
      code: "function factorial(n) {\n" +
        "  if (n <= 1) { return 1; }\n" +
        "  return n * factorial(n - 1);\n" +
        "}\n" +
        "for (let i = 0; i <= 6; i++) {\n" +
        "  console.log(i + '! = ' + factorial(i));\n" +
        "}\n" +
        "return 'done: 6! = ' + factorial(6);\n"
    },
    {
      name: 'Errors demo',
      code: "console.log('This script throws on purpose.');\n" +
        "console.warn('Warnings and errors are captured below.');\n" +
        "try {\n" +
        "  JSON.parse('{oops}');\n" +
        "} catch (e) {\n" +
        "  console.error('Caught:', e.message);\n" +
        "}\n" +
        "throw new Error('Boom: uncaught error demo (see line number).');\n"
    }
  ],
  py: [
    {
      name: 'Hello',
      code: 'print("Hello from Python (Pyodide)!")\n' +
        "for i in range(1, 6):\n" +
        '    print("count:", i)\n'
    },
    {
      name: 'Functions',
      code: "def fibonacci(n):\n" +
        "    a, b = 0, 1\n" +
        "    for _ in range(n):\n" +
        "        yield a\n" +
        "        a, b = b, a + b\n" +
        "\n" +
        "print(list(fibonacci(10)))\n" +
        "print(\"sum:\", sum(fibonacci(10)))\n"
    },
    {
      name: 'Stdlib demo',
      code: "import math\n" +
        "from collections import Counter\n" +
        "\n" +
        'words = "the quick brown fox jumps over the lazy dog the fox".split()\n' +
        "print(Counter(words).most_common(3))\n" +
        'print("sqrt(2) =", math.sqrt(2))\n' +
        'print("pi =", math.pi)\n'
    }
  ],
  web: [
    {
      name: 'Hello page',
      code: "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        '<meta charset="utf-8">\n' +
        "<style>\n" +
        "  body { font-family: system-ui, sans-serif; background: #f1f5f9; color: #0f172a; padding: 24px; }\n" +
        "  .card { background: #fff; border-radius: 12px; padding: 20px; max-width: 440px; box-shadow: 0 4px 16px rgba(0,0,0,.08); }\n" +
        "  button { background: #4f46e5; color: #fff; border: 0; border-radius: 8px; padding: 8px 14px; cursor: pointer; }\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        '  <div class="card">\n' +
        "    <h1>Hello from the Web tab</h1>\n" +
        "    <p>This page renders inside a sandboxed preview. Scripts can run, but the page stays isolated.</p>\n" +
        '    <button onclick="document.getElementById(\'msg\').textContent = \'Clicked at \' + new Date().toLocaleTimeString()">Click me</button>\n' +
        '    <p id="msg"></p>\n' +
        "  </div>\n" +
        "</body>\n" +
        "</html>\n"
    },
    {
      name: 'Styled list',
      code: "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        '<meta charset="utf-8">\n' +
        "<style>\n" +
        "  body { font-family: system-ui, sans-serif; background: #0f172a; color: #e2e8f0; padding: 24px; }\n" +
        "  li { background: #1e293b; margin: 6px 0; padding: 8px 12px; border-radius: 8px; list-style: none; }\n" +
        "  ul { padding: 0; max-width: 320px; }\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        "  <h2>Study checklist</h2>\n" +
        "  <ul>\n" +
        "    <li>Read the lesson</li>\n" +
        "    <li>Try the examples</li>\n" +
        "    <li>Take the quiz</li>\n" +
        "  </ul>\n" +
        "</body>\n" +
        "</html>\n"
    },
    {
      name: 'Counter',
      code: "<!DOCTYPE html>\n" +
        "<html>\n" +
        "<head>\n" +
        '<meta charset="utf-8">\n' +
        "<style>\n" +
        "  body { font-family: system-ui, sans-serif; text-align: center; padding-top: 40px; }\n" +
        "  #n { font-size: 48px; font-weight: bold; }\n" +
        "  button { font-size: 18px; margin: 4px; padding: 6px 16px; cursor: pointer; }\n" +
        "</style>\n" +
        "</head>\n" +
        "<body>\n" +
        '  <div id="n">0</div>\n' +
        "  <button onclick=\"bump(1)\">+1</button>\n" +
        "  <button onclick=\"bump(-1)\">-1</button>\n" +
        "  <script>\n" +
        "    var count = 0;\n" +
        "    function bump(d) { count += d; document.getElementById('n').textContent = count; }\n" +
        "  <\/script>\n" +
        "</body>\n" +
        "</html>\n"
    }
  ]
};

var LANG_LABEL = { js: 'JavaScript', py: 'Python', web: 'Web (HTML)' };

var state = {
  lang: 'js',
  buf: { js: TEMPLATES.js[0].code, py: TEMPLATES.py[0].code, web: TEMPLATES.web[0].code },
  py: { status: 'idle', pyodide: null, pending: null },
  aiFence: '',
  mounted: false
};

var refs = {
  editor: null, output: null, preview: null, previewWrap: null,
  templates: null, snippets: null, snippetName: null,
  aiWrap: null, aiOut: null, aiPanel: null, aiApply: null,
  agentWrap: null, agentTask: null, agentRounds: null, agentRun: null, agentStop: null, agentLog: null,
  tabBtns: {}
};

/* ---------- small helpers ---------- */

function escLocal(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    if (c === '&') { return '&amp;'; }
    if (c === '<') { return '&lt;'; }
    if (c === '>') { return '&gt;'; }
    if (c === '"') { return '&quot;'; }
    return '&#39;';
  });
}

function escHtml(s) {
  try {
    if (window.AIHub && typeof window.AIHub.esc === 'function') {
      return window.AIHub.esc(s);
    }
  } catch (e) { /* fall through to local escape */ }
  return escLocal(s);
}

function fmtVal(v) {
  if (typeof v === 'string') { return v; }
  if (typeof v === 'undefined') { return 'undefined'; }
  if (typeof v === 'function') { return '[function ' + (v.name || 'anonymous') + ']'; }
  if (typeof v === 'symbol') { return String(v); }
  try {
    var j = JSON.stringify(v);
    return (typeof j === 'undefined') ? String(v) : j;
  } catch (e) {
    return String(v);
  }
}

function printRaw(text) {
  if (!refs.output) { return; }
  var t = String(text);
  if (t && t.charAt(t.length - 1) !== '\n') { t += '\n'; }
  refs.output.appendChild(document.createTextNode(t));
  refs.output.scrollTop = refs.output.scrollHeight;
}

function printLine(text) {
  printRaw(String(text) + '\n');
}

function headerLine(text) {
  printRaw('=== ' + text + ' ===\n');
}

function clearOutput() {
  if (refs.output) { refs.output.textContent = ''; }
}

/* Best-effort line info for errors thrown by compiled code. */
function lineInfo(e) {
  if (!e) { return ''; }
  if (typeof e.lineNumber === 'number') { return ' (line ' + e.lineNumber + ')'; }
  if (e.stack) {
    var m = /<anonymous>:(\d+)(?::(\d+))?/.exec(e.stack) ||
      /Function:(\d+)(?::(\d+))?/.exec(e.stack);
    if (m) { return ' (line ' + m[1] + (m[2] ? ', column ' + m[2] : '') + ')'; }
  }
  return '';
}

/* ---------- snippet storage (localStorage 'anthocyan_codelab') ---------- */

function loadSnippets() {
  try {
    var raw = localStorage.getItem(STORE_KEY);
    if (!raw) { return {}; }
    var data = JSON.parse(raw);
    return (data && typeof data === 'object') ? data : {};
  } catch (e) { return {}; }
}

function storeSnippets(data) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); }
  catch (e) { /* private mode: snippets stay in memory only */ }
}

function refreshSnippetSelect(keepName) {
  if (!refs.snippets) { return; }
  var data = loadSnippets();
  var names = Object.keys(data).sort();
  refs.snippets.textContent = '';
  var head = document.createElement('option');
  head.value = '';
  head.textContent = names.length ? 'Saved snippets (choose to load)' : 'No saved snippets yet';
  refs.snippets.appendChild(head);
  names.forEach(function (n) {
    var o = document.createElement('option');
    o.value = n;
    o.textContent = n + ' [' + (LANG_LABEL[data[n].lang] || data[n].lang) + ']';
    refs.snippets.appendChild(o);
  });
  refs.snippets.value = keepName || '';
}

/* ---------- card construction ---------- */

var APPVER87 = document.documentElement ? document.documentElement.getAttribute('data-app-version') : null;
var IS87 = /8\.\d+\.html($|[?#])/.test(window.location.href) || (APPVER87 && APPVER87.indexOf('8.') === 0);
var AGENT_HTML =
  '<div id="codelab-agent" class="mt-3 border border-indigo-200 dark:border-indigo-900 rounded-xl p-3 bg-indigo-50/50 dark:bg-indigo-950/30" style="display:none">' +
  '<div class="text-xs font-semibold text-slate-700 dark:text-slate-200 flex items-center gap-2"><i class="fa-solid fa-robot text-indigo-600 dark:text-indigo-400"></i> Agentic coding <span class="font-normal text-slate-500 dark:text-slate-400">(v' + (APPVER87 || '8.x') + ' — uses the model routed for “Agentic coding” in Settings)</span></div>' +
  '<p class="text-[11px] text-slate-600 dark:text-slate-300 mt-1">Describe a coding task. The agent plans, edits the editor, runs the code, reads the output, and iterates up to the round limit. Every edit lands in the editor first, where you can read it before running again.</p>' +
  '<textarea id="codelab-agent-task" rows="2" placeholder="e.g. Write a function that returns the first n prime numbers and prints them" class="mt-2 w-full text-xs bg-white/80 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 text-slate-800 dark:text-slate-100" aria-label="Agent task"></textarea>' +
  '<div class="flex flex-wrap items-center gap-2 mt-2">' +
  '<label class="text-[11px] text-slate-600 dark:text-slate-300">Rounds <select id="codelab-agent-rounds" class="ml-1 text-xs bg-white/80 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-lg px-1.5 py-1 text-slate-800 dark:text-slate-100"><option>2</option><option selected>3</option><option>4</option><option>5</option></select></label>' +
  '<button type="button" id="codelab-agent-run" class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition">Run agent</button>' +
  '<button type="button" id="codelab-agent-stop" class="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:opacity-80 transition" disabled>Stop</button>' +
  '</div>' +
  '<pre id="codelab-agent-log" aria-live="polite" class="font-mono text-[11px] whitespace-pre-wrap max-h-56 overflow-y-auto bg-white/80 dark:bg-slate-950/80 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-xl p-3 mt-2"></pre>' +
  '</div>';
var AGENT_HTML_INJECT = IS87 ? AGENT_HTML : '';

var CARD_HTML =
  '<div class="bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 ' +
  'border border-slate-200/60 dark:border-slate-800/60 rounded-2xl p-5">' +
  '<div class="flex flex-wrap items-center justify-between gap-2 mb-3">' +
  '<h3 class="text-base font-bold text-slate-800 dark:text-slate-100 flex items-center gap-2">' +
  '<i class="fa-solid fa-code text-indigo-600 dark:text-indigo-400"></i> Code Lab</h3>' +
  '<div class="flex gap-1.5" role="tablist" aria-label="Language">' +
  '<button type="button" id="codelab-tab-js" role="tab">JavaScript</button>' +
  '<button type="button" id="codelab-tab-py" role="tab">Python</button>' +
  '<button type="button" id="codelab-tab-web" role="tab">Web</button>' +
  '</div></div>' +
  '<p class="text-xs text-slate-600 dark:text-slate-300 mb-3">Write code, press Run, and see the result. ' +
  'JavaScript runs in-page, Python runs on Pyodide (loads once, on first Python run), ' +
  'and Web renders into a sandboxed preview.</p>' +
  '<div class="grid md:grid-cols-2 gap-3 mb-3">' +
  '<label class="block text-xs font-semibold text-slate-700 dark:text-slate-200">Templates' +
  '<select id="codelab-templates" class="mt-1 w-full text-xs bg-white/80 dark:bg-slate-950/80 ' +
  'border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 ' +
  'text-slate-800 dark:text-slate-100"></select></label>' +
  '<label class="block text-xs font-semibold text-slate-700 dark:text-slate-200">Snippets' +
  '<select id="codelab-snippets" class="mt-1 w-full text-xs bg-white/80 dark:bg-slate-950/80 ' +
  'border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 ' +
  'text-slate-800 dark:text-slate-100"></select></label>' +
  '</div>' +
  '<textarea id="codelab-editor" rows="12" spellcheck="false" ' +
  'class="w-full font-mono text-xs leading-relaxed bg-white/80 dark:bg-slate-950/80 ' +
  'text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 ' +
  'rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-indigo-500/50" ' +
  'aria-label="Code editor"></textarea>' +
  '<div class="flex flex-wrap items-center gap-2 mt-3">' +
  '<button type="button" id="codelab-run" class="px-4 py-1.5 text-xs font-semibold rounded-lg ' +
  'bg-indigo-600 text-white hover:bg-indigo-500 transition">Run</button>' +
  '<button type="button" id="codelab-clear" class="px-3 py-1.5 text-xs font-semibold rounded-lg ' +
  'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:opacity-80 transition">Clear</button>' +
  '<input type="text" id="codelab-snippet-name" maxlength="60" placeholder="Snippet name" ' +
  'class="flex-1 min-w-[120px] text-xs bg-white/80 dark:bg-slate-950/80 ' +
  'border border-slate-200 dark:border-slate-800 rounded-lg px-2 py-1.5 ' +
  'text-slate-800 dark:text-slate-100" aria-label="Snippet name">' +
  '<button type="button" id="codelab-save" class="px-3 py-1.5 text-xs font-semibold rounded-lg ' +
  'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:opacity-80 transition">' +
  'Save snippet</button>' +
  '<button type="button" id="codelab-delete" class="px-3 py-1.5 text-xs font-semibold rounded-lg ' +
  'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:opacity-80 transition">' +
  'Delete</button>' +
  '</div>' +
  '<div id="codelab-ai" class="flex flex-wrap items-center gap-2 mt-2" style="display:none">' +
  '<span class="text-xs font-semibold text-slate-700 dark:text-slate-200">AI:</span>' +
  '<button type="button" id="codelab-ai-explain" class="px-3 py-1.5 text-xs font-semibold rounded-lg ' +
  'bg-violet-600 text-white hover:bg-violet-500 transition">Explain</button>' +
  '<button type="button" id="codelab-ai-debug" class="px-3 py-1.5 text-xs font-semibold rounded-lg ' +
  'bg-violet-600 text-white hover:bg-violet-500 transition">Debug</button>' +
  '<button type="button" id="codelab-ai-improve" class="px-3 py-1.5 text-xs font-semibold rounded-lg ' +
  'bg-violet-600 text-white hover:bg-violet-500 transition">Improve</button>' +
  '</div>' +
  '<div id="codelab-ai-panel" class="mt-3" style="display:none">' +
  '<div class="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">AI result</div>' +
  '<pre id="codelab-ai-out" class="font-mono text-xs whitespace-pre-wrap max-h-56 overflow-y-auto ' +
  'bg-white/80 dark:bg-slate-950/80 text-slate-800 dark:text-slate-100 ' +
  'border border-slate-200 dark:border-slate-800 rounded-xl p-3"></pre>' +
  '<button type="button" id="codelab-ai-apply" style="display:none" class="mt-2 px-3 py-1.5 text-xs ' +
  'font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-500 transition">' +
  'Apply to editor</button>' +
  '</div>' +
  AGENT_HTML_INJECT +
  '<div class="text-xs font-semibold text-slate-700 dark:text-slate-200 mt-3 mb-1">Output</div>' +
  '<pre id="codelab-output" aria-live="polite" class="font-mono text-xs whitespace-pre-wrap ' +
  'min-h-[96px] max-h-64 overflow-y-auto bg-white/80 dark:bg-slate-950/80 ' +
  'text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-xl p-3"></pre>' +
  '<div id="codelab-preview-wrap" class="mt-3" style="display:none">' +
  '<div class="text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1">Preview (sandboxed)</div>' +
  '<iframe id="codelab-preview" sandbox="allow-scripts" title="Web preview" ' +
  'class="w-full h-64 bg-white border border-slate-200 dark:border-slate-800 rounded-xl"></iframe>' +
  '</div></div>';

var TAB_ACTIVE = 'px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white transition';
var TAB_IDLE = 'px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-200 dark:bg-slate-800 ' +
  'text-slate-700 dark:text-slate-200 hover:opacity-80 transition';

function paintTabs() {
  ['js', 'py', 'web'].forEach(function (k) {
    var b = refs.tabBtns[k];
    if (!b) { return; }
    b.className = (k === state.lang) ? TAB_ACTIVE : TAB_IDLE;
    b.setAttribute('aria-selected', k === state.lang ? 'true' : 'false');
  });
}

function refreshTemplateSelect() {
  if (!refs.templates) { return; }
  refs.templates.textContent = '';
  TEMPLATES[state.lang].forEach(function (t, i) {
    var o = document.createElement('option');
    o.value = String(i);
    o.textContent = t.name;
    refs.templates.appendChild(o);
  });
  refs.templates.value = '0';
}

function switchLang(lang) {
  if (!TEMPLATES[lang]) { return; }
  if (refs.editor) { state.buf[state.lang] = refs.editor.value; }
  state.lang = lang;
  if (refs.editor) { refs.editor.value = state.buf[lang]; }
  paintTabs();
  refreshTemplateSelect();
  if (refs.previewWrap) {
    refs.previewWrap.style.display = (lang === 'web') ? '' : 'none';
  }
  updateAI();
}

function applyTemplate(index) {
  var list = TEMPLATES[state.lang];
  var t = list[index];
  if (!t || !refs.editor) { return; }
  refs.editor.value = t.code;
  state.buf[state.lang] = t.code;
  printLine('Template loaded: ' + t.name + ' (' + LANG_LABEL[state.lang] + '). Press Run.');
}

/* ---------- runners ---------- */

function runCode() {
  if (!refs.editor) { return; }
  state.buf[state.lang] = refs.editor.value;
  updateAI();
  if (state.lang === 'js') { runJS(refs.editor.value); }
  else if (state.lang === 'py') { runPython(refs.editor.value); }
  else { runWeb(refs.editor.value); }
}

function runJS(code) {
  clearOutput();
  headerLine('JavaScript - running in-page (in your browser, no server)');
  var fake = {};
  ['log', 'info', 'warn', 'error', 'debug'].forEach(function (level) {
    fake[level] = function () {
      var parts = [];
      for (var i = 0; i < arguments.length; i++) { parts.push(fmtVal(arguments[i])); }
      printLine((level === 'log' ? '' : '[' + level + '] ') + parts.join(' '));
    };
  });
  var started = Date.now();
  try {
    var fn = new Function('console', code);
    var ret = fn(fake);
    if (typeof ret !== 'undefined') { printLine('[return] ' + fmtVal(ret)); }
    printLine('Finished in ' + (Date.now() - started) + ' ms.');
  } catch (e) {
    var label = (e && e.name ? e.name + ': ' : '') +
      (e && typeof e.message !== 'undefined' ? e.message : String(e));
    printLine('ERROR: ' + label + lineInfo(e));
  }
}

function runPython(code) {
  if (state.py.status === 'ready' && state.py.pyodide) {
    execPython(code);
    return;
  }
  if (state.py.status === 'loading') {
    printLine('Python runtime is still loading - wait a moment, then press Run again.');
    return;
  }
  /* Lazy load: Pyodide is fetched only here, never on page open. */
  clearOutput();
  headerLine('Python - Pyodide (WebAssembly) in your browser');
  state.py.status = 'loading';
  state.py.pending = code;
  printLine('Loading Python runtime from CDN (first Python run only, about 10 MB)...');
  var s = document.createElement('script');
  s.src = PYODIDE_URL;
  s.async = true;
  s.onload = initPyodide;
  s.onerror = function () {
    state.py.status = 'failed';
    state.py.pending = null;
    printLine('ERROR: Could not download the Python runtime from the CDN.');
    printLine('Check your internet connection and press Run to retry.');
  };
  document.head.appendChild(s);
}

function initPyodide() {
  printLine('Download complete. Starting the Python interpreter...');
  var loader = window.loadPyodide;
  if (typeof loader !== 'function') {
    state.py.status = 'failed';
    state.py.pending = null;
    printLine('ERROR: The runtime script loaded but did not provide loadPyodide.');
    return;
  }
  loader().then(function (py) {
    state.py.pyodide = py;
    state.py.status = 'ready';
    printLine('Python ready.');
    if (state.py.pending !== null) {
      var code = state.py.pending;
      state.py.pending = null;
      execPython(code);
    }
  }, function (err) {
    state.py.status = 'failed';
    state.py.pending = null;
    printLine('ERROR: Failed to start Python: ' +
      (err && err.message ? err.message : String(err)));
  });
}

function execPython(code) {
  clearOutput();
  headerLine('Python - Pyodide (WebAssembly) in your browser');
  var py = state.py.pyodide;
  var outChunks = [];
  var errChunks = [];
  try {
    py.setStdout({ batched: function (t) { outChunks.push(String(t)); } });
    py.setStderr({ batched: function (t) { errChunks.push(String(t)); } });
  } catch (e) { /* keep going; output hooks are best-effort */ }
  printLine('Running...');
  var started = Date.now();
  py.runPythonAsync(code).then(function (result) {
    dumpPythonOutput(outChunks, errChunks);
    if (typeof result !== 'undefined') {
      var text = result;
      if (typeof text !== 'string') {
        try { text = py.globals.get('repr')(result); }
        catch (e2) { text = fmtVal(result); }
      }
      printLine('[return] ' + text);
    }
    printLine('Finished in ' + (Date.now() - started) + ' ms.');
  }, function (e) {
    dumpPythonOutput(outChunks, errChunks);
    var msg = (e && e.message) ? e.message : String(e);
    printLine('ERROR:\n' + msg);
  });
}

function dumpPythonOutput(outChunks, errChunks) {
  var out = outChunks.join('').replace(/\n+$/, '');
  var err = errChunks.join('').replace(/\n+$/, '');
  if (out) { printRaw(out + '\n'); }
  if (err) { printRaw('[stderr]\n' + err + '\n'); }
  if (!out && !err) { printLine('(no output)'); }
}

function runWeb(code) {
  clearOutput();
  headerLine('Web - rendered into the sandboxed preview below (isolated iframe)');
  if (refs.preview) { refs.preview.srcdoc = code; }
  printLine('Rendered ' + code.length + ' characters into the preview.');
}

function clearAll() {
  clearOutput();
  if (refs.preview) { refs.preview.srcdoc = ''; }
  printLine('Cleared.');
}

/* ---------- AI actions (window.AIHub, hidden unless a route resolves) ---------- */

function aiAvailable() {
  try {
    if (!window.AIHub || typeof window.AIHub.resolve !== 'function') { return false; }
    return window.AIHub.resolve('code') !== null &&
      typeof window.AIHub.resolve('code') !== 'undefined';
  } catch (e) { return false; }
}

function updateAI() {
  if (!refs.aiWrap) { return; }
  var show = aiAvailable();
  refs.aiWrap.style.display = show ? '' : 'none';
  if (!show && refs.aiPanel) {
    refs.aiPanel.style.display = 'none';
    if (refs.aiApply) { refs.aiApply.style.display = 'none'; }
  }
  if (refs.agentWrap) {
    refs.agentWrap.style.display = (IS87 && agentAvailable()) ? '' : 'none';
  }
}

/* Retry window.AIHub for 5s after mount, then settle without AI buttons. */
function startAiWatch() {
  var waited = 0;
  updateAI();
  var timer = setInterval(function () {
    updateAI();
    waited += AI_POLL_MS;
    if ((window.AIHub && typeof window.AIHub.resolve === 'function') || waited >= AI_WATCH_MS) {
      clearInterval(timer);
      updateAI();
    }
  }, AI_POLL_MS);
  window.addEventListener('anthocyan:ai-routes', updateAI);
}

var AI_JOBS = {
  explain: {
    goal: 'explain',
    maxTokens: 600,
    system: 'You are a concise code tutor inside the Anthocyan Code Lab. ' +
      'Explain what the given code does in a few short sentences, then list at most ' +
      '5 one-line bullet notes about the key ideas. No code output unless a tiny ' +
      'snippet clarifies something. Keep it brief.'
  },
  debug: {
    goal: 'debug',
    maxTokens: 1200,
    system: 'You are a debugging assistant inside the Anthocyan Code Lab. ' +
      'Find the bug in the given code and return ONLY the corrected full code in a ' +
      'single fenced code block, followed by a note of at most 3 lines describing ' +
      'the fix. No extra prose before the code block.'
  },
  improve: {
    goal: 'improve',
    maxTokens: 1200,
    system: 'You are a code review assistant inside the Anthocyan Code Lab. ' +
      'Improve the given code (clarity, style, small efficiency wins, edge cases) and ' +
      'return ONLY the improved full code in a single fenced code block, followed by ' +
      'short bullet notes describing each change. No extra prose before the code block.'
  }
};

function aiAsk(kind) {
  var job = AI_JOBS[kind];
  if (!job || !refs.editor) { return; }
  var hub = window.AIHub;
  if (!aiAvailable() || !hub || typeof hub.complete !== 'function') {
    aiStatus('AI is unavailable: no Code Lab route is configured.');
    return;
  }
  var code = refs.editor.value;
  state.buf[state.lang] = code;
  if (!code.trim()) {
    aiStatus('The editor is empty - write or load some code first.');
    return;
  }
  var language = LANG_LABEL[state.lang];
  var user = 'Language: ' + language + '\nGoal: ' + job.goal + '\n\n' +
    '```\n' + code + '\n```';
  aiStatus('Thinking...', true);
  hub.complete('code', {
    system: job.system,
    user: user,
    maxTokens: job.maxTokens,
    language: language,
    code: code,
    goal: job.goal
  }).then(function (text) {
    renderAiResult(kind, String(text || ''));
  }, function (err) {
    aiStatus('AI request failed: ' + (err && err.message ? err.message : String(err)));
  });
}

function aiStatus(text, busy) {
  if (!refs.aiPanel || !refs.aiOut) { return; }
  refs.aiPanel.style.display = '';
  refs.aiOut.textContent = text;
  if (refs.aiApply) { refs.aiApply.style.display = 'none'; }
  setAiButtonsDisabled(!!busy);
}

function setAiButtonsDisabled(disabled) {
  ['codelab-ai-explain', 'codelab-ai-debug', 'codelab-ai-improve'].forEach(function (id) {
    var b = document.getElementById(id);
    if (b) { b.disabled = disabled; b.classList.toggle('opacity-50', disabled); }
  });
}

/* Extract the first fenced code block from an AI answer. */
function parseFence(text) {
  var m = /```(?:[A-Za-z0-9_+-]+)?\r?\n([\s\S]*?)```/.exec(text) ||
    /```([\s\S]*?)```/.exec(text);
  if (!m) { return ''; }
  return m[1].replace(/^\n+/, '').replace(/\s+$/, '');
}

function renderAiResult(kind, text) {
  setAiButtonsDisabled(false);
  if (!refs.aiPanel || !refs.aiOut) { return; }
  refs.aiPanel.style.display = '';
  if (!text.trim()) {
    refs.aiOut.textContent = '(empty AI response)';
    if (refs.aiApply) { refs.aiApply.style.display = 'none'; }
    return;
  }
  refs.aiOut.innerHTML = escHtml(text);
  state.aiFence = parseFence(text);
  var canApply = (kind === 'debug' || kind === 'improve') && !!state.aiFence;
  if (refs.aiApply) { refs.aiApply.style.display = canApply ? '' : 'none'; }
}

function applyAiFence() {
  if (!state.aiFence || !refs.editor) { return; }
  refs.editor.value = state.aiFence;
  state.buf[state.lang] = state.aiFence;
  printLine('AI code applied to the editor (' + LANG_LABEL[state.lang] + '). Press Run.');
}

/* ---------- agentic coding (v8.7; routed via the 'agent' AI feature) ---------- */

var agentState = { running: false, stop: false };

function agentAvailable() {
  try {
    if (!window.AIHub || typeof window.AIHub.resolve !== 'function') { return false; }
    var r = window.AIHub.resolve('agent');
    return r !== null && typeof r !== 'undefined';
  } catch (e) { return false; }
}

function agentLog(text) {
  if (!refs.agentLog) { return; }
  refs.agentLog.textContent += String(text) + '\n';
  refs.agentLog.scrollTop = refs.agentLog.scrollHeight;
}

function setAgentButtons(busy) {
  if (refs.agentRun) { refs.agentRun.disabled = !!busy; refs.agentRun.classList.toggle('opacity-50', !!busy); }
  if (refs.agentStop) { refs.agentStop.disabled = !busy; }
}

function stopAgentTask() {
  if (agentState.running) {
    agentState.stop = true;
    agentLog('Stop requested — the current step finishes, then the agent halts.');
  }
}

function captureRunJS(code) {
  var lines = [];
  var fake = {};
  ['log', 'info', 'warn', 'error', 'debug'].forEach(function (level) {
    fake[level] = function () {
      var parts = [];
      for (var i = 0; i < arguments.length; i++) { parts.push(fmtVal(arguments[i])); }
      lines.push((level === 'log' ? '' : '[' + level + '] ') + parts.join(' '));
    };
  });
  try {
    var ret = new Function('console', code)(fake);
    if (typeof ret !== 'undefined') { lines.push('[return] ' + fmtVal(ret)); }
  } catch (e) {
    lines.push('ERROR: ' + ((e && e.name ? e.name + ': ' : '') +
      (e && typeof e.message !== 'undefined' ? e.message : String(e))) + lineInfo(e));
  }
  return lines.join('\n');
}

function captureRunPY(code) {
  return new Promise(function (resolve) {
    if (state.py.status !== 'ready' || !state.py.pyodide) {
      resolve('(Python runtime not ready yet — press Run once to load it, then run the agent again)');
      return;
    }
    var py = state.py.pyodide;
    var out = [];
    var err = [];
    try {
      py.setStdout({ batched: function (t) { out.push(String(t)); } });
      py.setStderr({ batched: function (t) { err.push(String(t)); } });
    } catch (e) { /* keep going; hooks are best-effort */ }
    py.runPythonAsync(code).then(function (result) {
      var txt = out.join('');
      if (err.length) { txt += '[stderr]\n' + err.join(''); }
      if (typeof result !== 'undefined') { txt += '\n[return] ' + fmtVal(result); }
      resolve(txt || '(no output)');
    }, function (e) {
      resolve('ERROR: ' + (e && e.message ? e.message : String(e)));
    });
  });
}

function captureRun(code) {
  if (state.lang === 'js') { return Promise.resolve(captureRunJS(code)); }
  if (state.lang === 'py') { return captureRunPY(code); }
  if (refs.preview) { refs.preview.srcdoc = code; }
  return Promise.resolve('(web page rendered into the preview above)');
}

function runAgentTask() {
  if (agentState.running || !refs.editor) { return; }
  var task = refs.agentTask ? refs.agentTask.value.trim() : '';
  if (!task) { agentLog('Describe a coding task first.'); return; }
  var hub = window.AIHub;
  if (!hub || typeof hub.complete !== 'function' || !agentAvailable()) {
    agentLog('No model is routed for Agentic coding yet. Open Settings (gear icon) and choose a key or local model for “Agentic coding”, then try again.');
    return;
  }
  var rounds = refs.agentRounds ? (parseInt(refs.agentRounds.value, 10) || 3) : 3;
  if (rounds < 1) { rounds = 1; }
  if (rounds > 5) { rounds = 5; }
  agentState.running = true;
  agentState.stop = false;
  setAgentButtons(true);
  var langLabel = LANG_LABEL[state.lang];
  var lastOutput = '';
  var round = 0;
  agentLog('— Agent started (' + langLabel + ', up to ' + rounds + ' rounds): ' + task);
  function finish(msg) {
    agentState.running = false;
    setAgentButtons(false);
    agentLog('— ' + msg);
  }
  function step() {
    if (agentState.stop) { finish('Stopped by you. The editor keeps the last applied code.'); return; }
    round += 1;
    var code = refs.editor.value;
    var user = 'Task: ' + task + '\nRound ' + round + ' of ' + rounds + '.\nLanguage: ' + langLabel +
      '\nCurrent code:\n```\n' + code + '\n```';
    if (lastOutput) { user += '\n\nOutput from running the previous version:\n' + lastOutput.slice(0, 3000); }
    agentLog('Round ' + round + ': asking the model…');
    hub.complete('agent', {
      system: 'You are an autonomous coding agent inside the Anthocyan Code Lab, a beginner-friendly in-browser editor. ' +
        'Reply in exactly this shape: (1) one or two short sentences stating your plan for this round; ' +
        '(2) the COMPLETE updated program in a single fenced code block (the full file, not a diff); ' +
        '(3) if and only if the task is now fully satisfied, end with a line containing only DONE. ' +
        'Your code is executed after every round and its output is shown to you next round, so make it run cleanly and print useful console output. ' +
        'Write correct, self-contained code for the stated language. No prose before the plan.',
      user: user,
      maxTokens: 2000,
      language: langLabel,
      goal: 'agent'
    }).then(function (text) {
      text = String(text || '');
      var plan = text.split('```')[0].replace(/\s+/g, ' ').trim();
      var fence = parseFence(text);
      if (plan) { agentLog('Plan: ' + (plan.length > 320 ? plan.slice(0, 320) + '…' : plan)); }
      if (!fence) { agentLog('The model returned no code block — stopping.'); finish('No code returned; editor unchanged this round.'); return; }
      refs.editor.value = fence;
      state.buf[state.lang] = fence;
      agentLog('Applied updated code (' + fence.length + ' chars). Running it…');
      printLine('[agent] round ' + round + ': applied model code, running…');
      captureRun(fence).then(function (out) {
        lastOutput = String(out || '');
        agentLog(lastOutput ? ('Output:\n' + lastOutput.slice(0, 1800)) : 'Output: (nothing)');
        if (/^\s*DONE\s*$/m.test(text)) { finish('Model reports the task is DONE. Press Run to try it yourself.'); return; }
        if (round >= rounds) { finish('Round limit reached. Review the editor, run it, or start again with more rounds.'); return; }
        step();
      }, function (err) {
        lastOutput = 'run error: ' + (err && err.message ? err.message : String(err));
        agentLog(lastOutput);
        if (round >= rounds) { finish('Round limit reached after a run error.'); return; }
        step();
      });
    }, function (err) {
      agentLog('Model request failed: ' + (err && err.message ? err.message : String(err)));
      finish('Model request failed — check the model routed for Agentic coding in Settings.');
    });
  }
  step();
}

/* ---------- snippet actions ---------- */

function saveSnippet() {
  if (!refs.editor) { return; }
  var name = refs.snippetName ? refs.snippetName.value.trim() : '';
  var data = loadSnippets();
  if (!name) {
    var i = 1;
    while (data['snippet ' + i]) { i++; }
    name = 'snippet ' + i;
  }
  data[name] = {
    lang: state.lang,
    code: refs.editor.value,
    saved: new Date().toISOString()
  };
  storeSnippets(data);
  refreshSnippetSelect(name);
  if (refs.snippetName) { refs.snippetName.value = ''; }
  printLine('Snippet saved: ' + name + ' (' + LANG_LABEL[state.lang] + ').');
}

function loadSnippet(name) {
  if (!name) { return; }
  var data = loadSnippets();
  var s = data[name];
  if (!s || typeof s.code !== 'string') { return; }
  if (s.lang && TEMPLATES[s.lang] && s.lang !== state.lang) { switchLang(s.lang); }
  refs.editor.value = s.code;
  state.buf[state.lang] = s.code;
  printLine('Snippet loaded: ' + name + '. Press Run.');
}

function deleteSnippet() {
  if (!refs.snippets) { return; }
  var name = refs.snippets.value;
  if (!name) {
    printLine('Nothing to delete: pick a saved snippet first.');
    return;
  }
  var data = loadSnippets();
  delete data[name];
  storeSnippets(data);
  refreshSnippetSelect('');
  printLine('Snippet deleted: ' + name + '.');
}

/* ---------- mount & boot ---------- */

function wire(id, event, handler) {
  var node = document.getElementById(id);
  if (node) { node.addEventListener(event, handler); }
  return node;
}

function mount() {
  if (state.mounted) { return true; }
  var host = document.getElementById('tab-sandbox');
  if (!host) { return false; }
  if (document.getElementById('codelab-card')) { state.mounted = true; return true; }

  var wrap = document.createElement('div');
  wrap.id = 'codelab-card';
  wrap.className = 'w-full lg:col-span-12';
  wrap.innerHTML = CARD_HTML;
  host.appendChild(wrap);

  refs.editor = document.getElementById('codelab-editor');
  refs.output = document.getElementById('codelab-output');
  refs.preview = document.getElementById('codelab-preview');
  refs.previewWrap = document.getElementById('codelab-preview-wrap');
  refs.templates = document.getElementById('codelab-templates');
  refs.snippets = document.getElementById('codelab-snippets');
  refs.snippetName = document.getElementById('codelab-snippet-name');
  refs.aiWrap = document.getElementById('codelab-ai');
  refs.aiOut = document.getElementById('codelab-ai-out');
  refs.aiPanel = document.getElementById('codelab-ai-panel');
  refs.aiApply = document.getElementById('codelab-ai-apply');
  refs.agentWrap = document.getElementById('codelab-agent');
  refs.agentTask = document.getElementById('codelab-agent-task');
  refs.agentRounds = document.getElementById('codelab-agent-rounds');
  refs.agentRun = document.getElementById('codelab-agent-run');
  refs.agentStop = document.getElementById('codelab-agent-stop');
  refs.agentLog = document.getElementById('codelab-agent-log');
  refs.tabBtns = {
    js: document.getElementById('codelab-tab-js'),
    py: document.getElementById('codelab-tab-py'),
    web: document.getElementById('codelab-tab-web')
  };

  refs.editor.value = state.buf.js;
  paintTabs();
  refreshTemplateSelect();
  refreshSnippetSelect('');
  printLine('Welcome to the Code Lab. Pick a language, then press Run.');

  wire('codelab-tab-js', 'click', function () { switchLang('js'); });
  wire('codelab-tab-py', 'click', function () { switchLang('py'); });
  wire('codelab-tab-web', 'click', function () { switchLang('web'); });
  wire('codelab-run', 'click', runCode);
  wire('codelab-clear', 'click', clearAll);
  wire('codelab-save', 'click', saveSnippet);
  wire('codelab-delete', 'click', deleteSnippet);
  wire('codelab-ai-explain', 'click', function () { aiAsk('explain'); });
  wire('codelab-ai-debug', 'click', function () { aiAsk('debug'); });
  wire('codelab-ai-improve', 'click', function () { aiAsk('improve'); });
  wire('codelab-ai-apply', 'click', applyAiFence);
  wire('codelab-agent-run', 'click', runAgentTask);
  wire('codelab-agent-stop', 'click', stopAgentTask);
  if (refs.editor) {
    refs.editor.addEventListener('input', function () { state.buf[state.lang] = refs.editor.value; });
  }
  if (refs.templates) {
    refs.templates.addEventListener('change', function () {
      applyTemplate(parseInt(refs.templates.value, 10) || 0);
    });
  }
  if (refs.snippets) {
    refs.snippets.addEventListener('change', function () { loadSnippet(refs.snippets.value); });
  }

  state.mounted = true;
  startAiWatch();
  return true;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mount);
} else {
  mount();
}

window.CodeLab = {
  version: '1.0.0',
  mount: mount,
  run: runCode,
  setLanguage: switchLang
};

})();
