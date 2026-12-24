/* Anthocyan v8.9 chat tools: 30 new deterministic local tools for the
 * workspace chat, registered into the same registry the v8.8 agent tools
 * use in 8.9.html (window.OmniTools / window.OmniToolsRun, entries shaped
 * { name, icon, description, run(args, ctx) -> Promise<{summaryText, ...}> },
 * invoked by the model through ```tool fences or run directly from the
 * Tools panel). This file only APPENDS to that registry; it never replaces
 * the ten v8.8 tools and never edits their behaviour.
 *
 * Gate: registers only on pages whose <html data-app-version> is "8.9"
 * (the same attribute code_lab.js reads). With no document at all (Node
 * headless tests) registration proceeds against globalThis.
 *
 * Environment adapters, all guarded so every tool also runs headless in
 * Node with small stubs: localStorage (in-memory fallback), document /
 * window.open (browser only), navigator.clipboard (fallback store),
 * Blob/URL download (browser only), window.CodeLab snippet store
 * ('anthocyan_codelab', the exact shape code_lab.js reads/writes),
 * window.AIHub routes/personal (never credentials or API keys),
 * window.LessonEngineData catalogue (same shape the v8.8 tools read).
 *
 * Sandbox files, notes and reminders live under their own
 * 'anthocyan_tools89_*' localStorage keys. No network calls. */
(function () {
  'use strict';

  var root = (typeof window !== 'undefined') ? window :
    (typeof globalThis !== 'undefined' ? globalThis : this);

  function gateOpen() {
    try {
      var doc = root.document;
      if (!doc || !doc.documentElement || typeof doc.documentElement.getAttribute !== 'function') return true;
      var v = doc.documentElement.getAttribute('data-app-version');
      if (v === null || v === undefined) return true;
      return String(v) === '8.9' || parseFloat(v) >= 9;
    } catch (e) { return true; }
  }
  if (!gateOpen()) {
    root.__omni89 = { version: '8.9', gated: true, count: 0, names: [] };
    if (typeof module !== 'undefined' && module.exports) module.exports = { gated: true, tools: [] };
    return;
  }

  /* ---- storage (localStorage with in-memory fallback) ---- */
  var memStore = {};
  var ls = null;
  try { ls = root.localStorage || null; } catch (e) { ls = null; }
  function lsGet(k, fb) {
    try {
      if (ls && typeof ls.getItem === 'function') {
        var v = ls.getItem(k);
        return (v === null || v === undefined) ? fb : v;
      }
    } catch (e) { /* fall through to memory */ }
    return Object.prototype.hasOwnProperty.call(memStore, k) ? memStore[k] : fb;
  }
  function lsSet(k, v) {
    try {
      if (ls && typeof ls.setItem === 'function') { ls.setItem(k, v); return; }
    } catch (e) { /* fall through to memory */ }
    memStore[k] = String(v);
  }
  function readJSON(k, fb) {
    var v = lsGet(k, null);
    if (v === null || v === undefined || v === '') return fb;
    try { return JSON.parse(v); } catch (e) { return fb; }
  }
  function writeJSON(k, obj) { lsSet(k, JSON.stringify(obj)); }

  var FS_KEY = 'anthocyan_tools89_fs';
  var NOTES_KEY = 'anthocyan_tools89_notes';
  var REMIND_KEY = 'anthocyan_tools89_reminders';
  var CLIP_KEY = 'anthocyan_tools89_clipboard';
  var CODELAB_KEY = 'anthocyan_codelab';

  /* ---- small helpers (same shapes as the v8.8 tools) ---- */
  function esc(s) {
    if (root.AIHub && typeof root.AIHub.esc === 'function') return root.AIHub.esc(s);
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function byteLen(s) {
    var str = String(s === null || s === undefined ? '' : s);
    try {
      if (typeof TextEncoder !== 'undefined') return new TextEncoder().encode(str).length;
    } catch (e) { /* fall through */ }
    try { return decodeURIComponent(encodeURIComponent(str)).length; } catch (e) { return str.length; }
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function fmtNum(n) {
    if (typeof n !== 'number' || !isFinite(n)) return String(n);
    var r = parseFloat(n.toPrecision(10));
    return String(r);
  }
  function nowISO() { return new Date().toISOString(); }
  function parseDateInput(v) {
    var s = String(v === null || v === undefined ? '' : v).trim();
    if (!s) return null;
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3]);
    var d = new Date(s);
    return isNaN(d.getTime()) ? null : d;
  }
  function dateOnlyISO(d) {
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }
  function cleanPath(p) {
    var s = String(p === null || p === undefined ? '' : p).trim().replace(/\\/g, '/');
    while (s.indexOf('/') === 0) s = s.slice(1);
    if (!s) throw new Error('A file path is needed, e.g. {"path":"notes/todo.txt"}.');
    var segs = s.split('/');
    for (var i = 0; i < segs.length; i++) {
      if (segs[i] === '..') throw new Error('Sandbox paths may not contain "..": "' + p + '".');
      if (segs[i] === '' || segs[i] === '.') segs.splice(i, 1), i--;
    }
    if (!segs.length) throw new Error('A file path is needed, e.g. {"path":"notes/todo.txt"}.');
    return segs.join('/');
  }
  function prettySlug(slug) {
    return String(slug || '').replace(/_/g, ' ')
      .replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  /* ---- sandbox files (virtual workspace in localStorage) ---- */
  function fsLoad() {
    var d = readJSON(FS_KEY, {});
    return (d && typeof d === 'object' && !Array.isArray(d)) ? d : {};
  }
  function fsSave(d) { writeJSON(FS_KEY, d); }
  async function toolFsWrite(args) {
    var path = cleanPath(args && (args.path || args.name));
    var content = (args && (args.content !== undefined ? args.content :
      (args.text !== undefined ? args.text : args.data)));
    if (content === undefined || content === null) {
      throw new Error('fs_write needs content, e.g. {"path":"notes/todo.txt","content":"buy milk"}.');
    }
    content = String(content);
    var files = fsLoad();
    var existed = Object.prototype.hasOwnProperty.call(files, path);
    var rec = { content: content, bytes: byteLen(content), updated: nowISO() };
    files[path] = rec;
    fsSave(files);
    return {
      path: path, bytes: rec.bytes, updated: rec.updated, overwritten: existed,
      summaryText: (existed ? 'Overwrote' : 'Wrote') + ' sandbox file "' + path + '" (' +
        rec.bytes + ' bytes). Read it back with fs_read.'
    };
  }
  async function toolFsRead(args) {
    var path = cleanPath(args && (args.path || args.name));
    var files = fsLoad();
    var rec = files[path];
    if (!rec) throw new Error('No sandbox file at "' + path + '". Run fs_list to see what exists.');
    var content = String(rec.content || '');
    var shown = content.slice(0, 4000);
    return {
      path: path, content: content, bytes: rec.bytes || byteLen(content), updated: rec.updated || null,
      summaryText: shown + (content.length > 4000 ? '\n…[truncated in card; full text returned in the result]' : '')
    };
  }
  async function toolFsList() {
    var files = fsLoad();
    var list = Object.keys(files).sort().map(function (p) {
      return { path: p, bytes: files[p].bytes || byteLen(files[p].content || ''), updated: files[p].updated || null };
    });
    var lines = list.length
      ? list.map(function (f) { return '  ' + f.path + '  (' + f.bytes + ' bytes' + (f.updated ? ', updated ' + f.updated : '') + ')'; })
      : ['  (sandbox is empty — write a file with fs_write)'];
    return { count: list.length, files: list, summaryText: 'Sandbox files (' + list.length + '):\n' + lines.join('\n') };
  }
  async function toolFsDelete(args) {
    var path = cleanPath(args && (args.path || args.name));
    var files = fsLoad();
    if (!Object.prototype.hasOwnProperty.call(files, path)) {
      throw new Error('No sandbox file at "' + path + '" to delete. Run fs_list to see what exists.');
    }
    delete files[path];
    fsSave(files);
    return {
      path: path, deleted: true, remaining: Object.keys(files).length,
      summaryText: 'Deleted sandbox file "' + path + '". ' + Object.keys(files).length + ' file(s) remain.'
    };
  }
  async function toolFsSearch(args) {
    var query = String((args && (args.query || args.text || args.q)) || '').trim();
    if (!query) throw new Error('fs_search needs a query, e.g. {"query":"milk"}.');
    var needle = query.toLowerCase();
    var files = fsLoad();
    var hits = [];
    Object.keys(files).sort().forEach(function (p) {
      var content = String(files[p].content || '');
      var low = content.toLowerCase();
      var count = 0, idx = low.indexOf(needle), snippets = [];
      while (idx !== -1) {
        count++;
        if (snippets.length < 3) {
          var a = Math.max(0, idx - 60), b = Math.min(content.length, idx + query.length + 90);
          snippets.push((a > 0 ? '…' : '') + content.slice(a, b).replace(/\s+/g, ' ').trim() + (b < content.length ? '…' : ''));
        }
        idx = low.indexOf(needle, idx + Math.max(1, query.length));
      }
      if (count) hits.push({ path: p, count: count, snippets: snippets });
    });
    var lines = hits.length
      ? hits.map(function (h) { return '  ' + h.path + ' (' + h.count + ' match' + (h.count === 1 ? '' : 'es') + ')' + h.snippets.map(function (s) { return '\n    ' + s; }).join(''); })
      : ['No sandbox file contains "' + query + '".'];
    return { query: query, count: hits.length, hits: hits, summaryText: 'Search "' + query + '" in sandbox files:\n' + lines.join('\n') };
  }

  /* ---- Code Lab snippets (shared 'anthocyan_codelab' store) ---- */
  function snippetLoad() {
    var d = readJSON(CODELAB_KEY, {});
    return (d && typeof d === 'object' && !Array.isArray(d)) ? d : {};
  }
  async function toolSnippetSave(args) {
    var name = String((args && (args.name || args.title)) || '').trim();
    var code = (args && args.code !== undefined ? args.code :
      (args && args.text !== undefined ? args.text : ''));
    var lang = String((args && args.lang) || 'js').toLowerCase();
    if (!name) throw new Error('snippet_save needs a name, e.g. {"name":"hello","code":"console.log(1)","lang":"js"}.');
    if (lang !== 'js' && lang !== 'py' && lang !== 'web') {
      throw new Error('snippet_save lang must be "js", "py" or "web" (got "' + lang + '").');
    }
    code = String(code === null || code === undefined ? '' : code);
    var data = snippetLoad();
    var existed = Object.prototype.hasOwnProperty.call(data, name);
    data[name] = { lang: lang, code: code, saved: nowISO() };
    writeJSON(CODELAB_KEY, data);
    return {
      name: name, lang: lang, bytes: byteLen(code), overwritten: existed,
      summaryText: (existed ? 'Updated' : 'Saved') + ' Code Lab snippet "' + name + '" (' + lang +
        ', ' + byteLen(code) + ' bytes). It now appears in the Code Lab Snippets menu.'
    };
  }
  async function toolSnippetList() {
    var data = snippetLoad();
    var list = Object.keys(data).sort().map(function (n) {
      var s = data[n] || {};
      return { name: n, lang: s.lang || 'js', saved: s.saved || null, bytes: byteLen(s.code || '') };
    });
    var lines = list.length
      ? list.map(function (s) { return '  ' + s.name + ' [' + s.lang + ']' + (s.saved ? ' saved ' + s.saved : '') + ' (' + s.bytes + ' bytes)'; })
      : ['  (no saved Code Lab snippets yet — save one with snippet_save)'];
    return { count: list.length, snippets: list, summaryText: 'Code Lab snippets (' + list.length + '):\n' + lines.join('\n') };
  }

  /* ---- eval_js: run a JS snippet, capture console output ---- */
  function fmtVal(v) {
    if (typeof v === 'string') return v;
    if (typeof v === 'undefined') return 'undefined';
    if (typeof v === 'function') return '[function ' + (v.name || 'anonymous') + ']';
    if (typeof v === 'symbol') return String(v);
    try {
      var j = JSON.stringify(v);
      return (typeof j === 'undefined') ? String(v) : j;
    } catch (e) { return String(v); }
  }
  async function toolEvalJs(args) {
    var code = String((args && args.code !== undefined ? args.code : (args && args.text)) || '');
    if (!code.trim()) throw new Error('eval_js needs code to run, e.g. {"code":"console.log(1+2)"}.');
    var lines = [];
    function cap(level) {
      return function () {
        var parts = [];
        for (var i = 0; i < arguments.length; i++) parts.push(fmtVal(arguments[i]));
        var line = (level === 'log' ? '' : level + ': ') + parts.join(' ');
        if (lines.join('\n').length < 8000) lines.push(line);
      };
    }
    var fakeConsole = { log: cap('log'), info: cap('info'), warn: cap('warn'), error: cap('error'), debug: cap('debug') };
    var ret, err = null;
    try {
      var fn = new Function('console', '"use strict";\n' + code);
      ret = fn(fakeConsole);
      if (ret && typeof ret.then === 'function') ret = await ret;
    } catch (e) { err = e; }
    if (err) {
      return {
        output: lines, error: String(err && err.message || err),
        summaryText: 'JS error: ' + String(err && err.message || err) +
          (lines.length ? '\nOutput before the error:\n' + lines.join('\n') : '')
      };
    }
    var retText = (typeof ret === 'undefined') ? null : fmtVal(ret);
    return {
      output: lines, returnValue: retText,
      summaryText: (lines.length ? lines.join('\n') : '(no console output)') +
        (retText !== null ? '\nreturn: ' + retText : '')
    };
  }

  /* ---- convert_units ---- */
  var UNIT_TABLES = {
    length: { base: 'm', units: { mm: 0.001, cm: 0.01, m: 1, km: 1000, in: 0.0254, ft: 0.3048, yd: 0.9144, mi: 1609.344 } },
    mass: { base: 'kg', units: { g: 0.001, kg: 1, t: 1000, oz: 0.028349523125, lb: 0.45359237 } },
    time: { base: 's', units: { ms: 0.001, s: 1, sec: 1, min: 60, h: 3600, hr: 3600, d: 86400, wk: 604800 } },
    data: { base: 'B', units: { b: 1, kb: 1000, mb: 1e6, gb: 1e9, tb: 1e12, kib: 1024, mib: 1048576, gib: 1073741824, tib: 1099511627776 } }
  };
  var UNIT_ALIASES = {
    millimeter: 'mm', millimeters: 'mm', centimetre: 'cm', centimetres: 'cm', centimeter: 'cm', centimeters: 'cm',
    metre: 'm', metres: 'm', meter: 'm', meters: 'm', kilometre: 'km', kilometres: 'km', kilometer: 'km', kilometers: 'km',
    inch: 'in', inches: 'in', foot: 'ft', feet: 'ft', yard: 'yd', yards: 'yd', mile: 'mi', miles: 'mi',
    gram: 'g', grams: 'g', kilogram: 'kg', kilograms: 'kg', tonne: 't', tonnes: 't', ton: 't', tons: 't',
    ounce: 'oz', ounces: 'oz', pound: 'lb', pounds: 'lb', lbs: 'lb',
    millisecond: 'ms', milliseconds: 'ms', second: 's', seconds: 's', minute: 'min', minutes: 'min',
    hour: 'h', hours: 'h', day: 'd', days: 'd', week: 'wk', weeks: 'wk',
    byte: 'b', bytes: 'b', kilobyte: 'kb', kilobytes: 'kb', megabyte: 'mb', megabytes: 'mb',
    gigabyte: 'gb', gigabytes: 'gb', terabyte: 'tb', terabytes: 'tb'
  };
  function normUnit(u) {
    var s = String(u === null || u === undefined ? '' : u).trim().toLowerCase();
    return UNIT_ALIASES[s] || s;
  }
  function findUnit(u) {
    var s = normUnit(u);
    if (s === 'c' || s === '°c' || s === 'celsius' || s === 'centigrade') return { category: 'temperature', unit: 'c' };
    if (s === 'f' || s === '°f' || s === 'fahrenheit') return { category: 'temperature', unit: 'f' };
    if (s === 'k' || s === 'kelvin') return { category: 'temperature', unit: 'k' };
    var cats = Object.keys(UNIT_TABLES);
    for (var i = 0; i < cats.length; i++) {
      if (Object.prototype.hasOwnProperty.call(UNIT_TABLES[cats[i]].units, s)) {
        return { category: cats[i], unit: s };
      }
    }
    return null;
  }
  function toCelsius(v, unit) {
    if (unit === 'f') return (v - 32) * 5 / 9;
    if (unit === 'k') return v - 273.15;
    return v;
  }
  function fromCelsius(c, unit) {
    if (unit === 'f') return c * 9 / 5 + 32;
    if (unit === 'k') return c + 273.15;
    return c;
  }
  async function toolConvertUnits(args) {
    var value = Number(args && args.value);
    var fromRaw = String((args && (args.from || args.unit)) || '').trim();
    var toRaw = String((args && args.to) || '').trim();
    if (!(args && args.value !== undefined && args.value !== '' && isFinite(value))) {
      throw new Error('convert_units needs a numeric value, e.g. {"value":2.5,"from":"km","to":"mi"}.');
    }
    if (!fromRaw || !toRaw) throw new Error('convert_units needs from and to units, e.g. {"value":100,"from":"c","to":"f"}.');
    var f = findUnit(fromRaw), t = findUnit(toRaw);
    if (!f) throw new Error('Unknown unit "' + fromRaw + '". Try length (mm cm m km in ft yd mi), mass (g kg lb oz t), time (ms s min h d wk), data (B KB MB GB TB) or temperature (c f k).');
    if (!t) throw new Error('Unknown unit "' + toRaw + '". Try length (mm cm m km in ft yd mi), mass (g kg lb oz t), time (ms s min h d wk), data (B KB MB GB TB) or temperature (c f k).');
    if (f.category !== t.category) {
      throw new Error('Cannot convert ' + f.category + ' to ' + t.category + ' — units must be in the same category.');
    }
    var result;
    if (f.category === 'temperature') {
      result = fromCelsius(toCelsius(value, f.unit), t.unit);
    } else {
      var tbl = UNIT_TABLES[f.category].units;
      result = value * tbl[f.unit] / tbl[t.unit];
    }
    return {
      value: value, from: f.unit, to: t.unit, category: f.category, result: parseFloat(result.toPrecision(10)),
      summaryText: fmtNum(value) + ' ' + f.unit + ' = ' + fmtNum(result) + ' ' + t.unit + ' (' + f.category + ')'
    };
  }

  /* ---- date tools ---- */
  function intArg(args, keys, fb) {
    for (var i = 0; i < keys.length; i++) {
      if (args && args[keys[i]] !== undefined && args[keys[i]] !== null && args[keys[i]] !== '') {
        var n = parseInt(args[keys[i]], 10);
        return isNaN(n) ? fb : n;
      }
    }
    return fb;
  }
  async function toolDateAdd(args) {
    var baseRaw = (args && (args.date || args.from)) || null;
    var base = baseRaw ? parseDateInput(baseRaw) : new Date();
    if (!base) throw new Error('date_add could not parse date "' + baseRaw + '". Use YYYY-MM-DD, e.g. {"date":"2026-01-15","days":3}.');
    var years = intArg(args, ['years', 'year'], 0);
    var months = intArg(args, ['months', 'month'], 0);
    var weeks = intArg(args, ['weeks', 'week'], 0);
    var days = intArg(args, ['days', 'day'], 0);
    if (!years && !months && !weeks && !days) {
      throw new Error('date_add needs days, weeks, months or years, e.g. {"date":"2026-01-15","days":3}.');
    }
    var d = new Date(base.getTime());
    if (years) d.setFullYear(d.getFullYear() + years);
    if (months) d.setMonth(d.getMonth() + months);
    var dayDelta = days + weeks * 7;
    if (dayDelta) d.setDate(d.getDate() + dayDelta);
    var parts = [];
    if (years) parts.push(years + ' year(s)');
    if (months) parts.push(months + ' month(s)');
    if (weeks) parts.push(weeks + ' week(s)');
    if (days) parts.push(days + ' day(s)');
    var timePart = (baseRaw && String(baseRaw).indexOf('T') !== -1) ? 'T' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds()) : '';
    return {
      from: dateOnlyISO(base), to: dateOnlyISO(d), delta: parts.join(', '),
      summaryText: dateOnlyISO(base) + ' + ' + parts.join(', ') + ' = ' + dateOnlyISO(d) + timePart
    };
  }
  async function toolDateDiff(args) {
    var fromRaw = (args && (args.from || args.start || args.date1)) || '';
    var toRaw = (args && (args.to || args.end || args.date2)) || '';
    var a = parseDateInput(fromRaw), b = parseDateInput(toRaw);
    if (!a || !b) {
      throw new Error('date_diff needs two dates, e.g. {"from":"2026-01-01","to":"2026-02-15"}.');
    }
    var ms = b.getTime() - a.getTime();
    var daysFloat = ms / 86400000;
    var days = Math.round(daysFloat);
    var wholeWeeks = Math.trunc(days / 7);
    var extraDays = days - wholeWeeks * 7;
    var hours = Math.round((daysFloat - Math.trunc(daysFloat)) * 24 * 10) / 10;
    return {
      from: dateOnlyISO(a), to: dateOnlyISO(b), days: days, weeks: wholeWeeks, extraDays: extraDays,
      summaryText: dateOnlyISO(a) + ' → ' + dateOnlyISO(b) + ' = ' + days + ' day(s)' +
        ' (' + wholeWeeks + ' week(s) + ' + extraDays + ' day(s)' +
        (Math.abs(hours) >= 0.05 ? ', ' + fmtNum(hours) + 'h remainder' : '') + ')'
    };
  }
  async function toolNowInfo() {
    var d = new Date();
    var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var info = {
      iso: d.toISOString(), date: dateOnlyISO(d),
      time: pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds()),
      weekday: days[d.getDay()],
      unixSeconds: Math.floor(d.getTime() / 1000), unixMs: d.getTime(),
      utcOffsetMinutes: -d.getTimezoneOffset()
    };
    info.summaryText = 'Now: ' + info.weekday + ' ' + info.date + ' ' + info.time +
      ' (UTC' + (info.utcOffsetMinutes >= 0 ? '+' : '') + info.utcOffsetMinutes + ' min)' +
      '\nISO: ' + info.iso + '\nUnix: ' + info.unixSeconds + 's (' + info.unixMs + 'ms)';
    return info;
  }

  /* ---- timers + stopwatch (in-memory; timers do not survive a reload) ---- */
  var timers = {};
  var timerSeq = 0;
  var stopwatch = { running: false, startStamp: 0, elapsedMs: 0, laps: [] };
  function fmtDuration(ms) {
    var total = Math.max(0, Math.floor(ms));
    var m = Math.floor(total / 60000);
    var s = Math.floor((total % 60000) / 1000);
    var cs = Math.floor((total % 1000) / 10);
    return m + ':' + pad2(s) + '.' + pad2(cs);
  }
  function fireTimer(id) {
    var t = timers[id];
    if (!t || t.fired) return;
    t.fired = true;
    try {
      if (typeof root.dispatchEvent === 'function' && typeof CustomEvent !== 'undefined') {
        root.dispatchEvent(new CustomEvent('anthocyan:tools89-timer', { detail: { id: id, label: t.label, seconds: t.seconds } }));
      }
    } catch (e) { /* headless: state record is the evidence */ }
    try {
      if (root.document && typeof root.showToast === 'function') root.showToast('⏰ ' + (t.label || 'Timer done'));
    } catch (e) { /* ignore */ }
  }
  async function toolTimerStart(args) {
    var seconds = Number(args && (args.seconds !== undefined ? args.seconds :
      (args && args.minutes !== undefined ? Number(args.minutes) * 60 : NaN)));
    if (!(isFinite(seconds) && seconds > 0)) {
      throw new Error('timer_start needs seconds (or minutes), e.g. {"seconds":120,"label":"tea"}.');
    }
    if (seconds > 86400) throw new Error('timer_start maximum is 86400 seconds (24h).');
    var label = String((args && (args.label || args.name)) || 'Timer').slice(0, 80);
    var id = 'timer-' + (++timerSeq);
    var rec = {
      id: id, label: label, seconds: seconds,
      startedAt: nowISO(), firesAt: new Date(Date.now() + seconds * 1000).toISOString(),
      fired: false, handle: null
    };
    if (typeof setTimeout === 'function') {
      rec.handle = setTimeout(function () { fireTimer(id); }, Math.min(seconds * 1000, 2147483647));
      if (rec.handle && typeof rec.handle.unref === 'function') rec.handle.unref();
    }
    timers[id] = rec;
    return {
      id: id, label: label, seconds: seconds, firesAt: rec.firesAt,
      summaryText: 'Timer ' + id + ' started: "' + label + '" for ' + fmtNum(seconds) +
        's — due at ' + rec.firesAt + '. Cancel it with timer_cancel {"id":"' + id + '"}.'
    };
  }
  async function toolTimerCancel(args) {
    var id = String((args && args.id) || '').trim();
    if (!id) throw new Error('timer_cancel needs an id, e.g. {"id":"timer-1"}.');
    var rec = timers[id];
    if (!rec) {
      throw new Error('No timer "' + id + '". Active/recent timers: ' +
        (Object.keys(timers).join(', ') || '(none)') + '.');
    }
    if (rec.handle && typeof clearTimeout === 'function') clearTimeout(rec.handle);
    delete timers[id];
    return {
      id: id, label: rec.label, cancelled: true, fired: !!rec.fired,
      summaryText: 'Cancelled timer ' + id + ' ("' + rec.label + '").'
    };
  }
  function stopwatchElapsed() {
    return stopwatch.running ? stopwatch.elapsedMs + (Date.now() - stopwatch.startStamp) : stopwatch.elapsedMs;
  }
  async function toolStopwatch(args) {
    var action = String((args && (args.action || args.op)) || 'status').toLowerCase();
    if (action === 'run') action = 'start';
    var lines = [];
    if (action === 'start') {
      if (stopwatch.running) throw new Error('Stopwatch is already running (elapsed ' + fmtDuration(stopwatchElapsed()) + '). Use lap, stop or reset.');
      stopwatch.running = true;
      stopwatch.startStamp = Date.now();
      lines.push('Stopwatch started.');
    } else if (action === 'lap') {
      if (!stopwatch.running) throw new Error('Stopwatch is not running — start it first with {"action":"start"}.');
      var el = stopwatchElapsed();
      var prev = stopwatch.laps.length ? stopwatch.laps[stopwatch.laps.length - 1].totalMs : 0;
      stopwatch.laps.push({ n: stopwatch.laps.length + 1, totalMs: el, splitMs: el - prev });
      lines.push('Lap ' + stopwatch.laps.length + ': ' + fmtDuration(el) + ' (split ' + fmtDuration(el - prev) + ').');
    } else if (action === 'stop') {
      if (!stopwatch.running) throw new Error('Stopwatch is not running — nothing to stop.');
      stopwatch.elapsedMs = stopwatchElapsed();
      stopwatch.running = false;
      lines.push('Stopwatch stopped at ' + fmtDuration(stopwatch.elapsedMs) + '.');
    } else if (action === 'reset') {
      stopwatch.running = false;
      stopwatch.startStamp = 0;
      stopwatch.elapsedMs = 0;
      stopwatch.laps = [];
      lines.push('Stopwatch reset to 0:00.00.');
    } else if (action !== 'status') {
      throw new Error('stopwatch_control action must be start, lap, stop, reset or status (got "' + action + '").');
    }
    var elapsed = stopwatchElapsed();
    if (action === 'status') lines.push('Stopwatch ' + (stopwatch.running ? 'running' : 'stopped') + ' at ' + fmtDuration(elapsed) + '.');
    if (stopwatch.laps.length) {
      lines.push(stopwatch.laps.map(function (l) {
        return '  Lap ' + l.n + ': ' + fmtDuration(l.totalMs) + ' (split ' + fmtDuration(l.splitMs) + ')';
      }).join('\n'));
    }
    return {
      action: action, running: stopwatch.running, elapsedMs: elapsed,
      elapsedText: fmtDuration(elapsed),
      laps: stopwatch.laps.map(function (l) { return { n: l.n, totalMs: l.totalMs, splitMs: l.splitMs, text: fmtDuration(l.totalMs) }; }),
      summaryText: lines.join('\n')
    };
  }

  /* ---- notes + reminders (localStorage) ---- */
  function notesLoad() {
    var d = readJSON(NOTES_KEY, []);
    return Array.isArray(d) ? d : [];
  }
  async function toolNoteAdd(args) {
    var text = String((args && (args.text || args.note)) || '').trim().slice(0, 2000);
    if (!text) throw new Error('note_add needs text, e.g. {"text":"revise acids on Friday"}.');
    var notes = notesLoad();
    var rec = { id: 'note-' + Date.now().toString(36) + '-' + (notes.length + 1), text: text, created: nowISO() };
    notes.push(rec);
    writeJSON(NOTES_KEY, notes);
    return {
      id: rec.id, text: text, created: rec.created, count: notes.length,
      summaryText: 'Note saved (' + rec.id + '): "' + text + '" — ' + notes.length + ' note(s) stored.'
    };
  }
  async function toolNoteList() {
    var notes = notesLoad();
    var lines = notes.length
      ? notes.map(function (n, i) { return (i + 1) + '. [' + n.id + '] ' + n.text + '  (saved ' + n.created + ')'; })
      : ['No saved notes yet. Add one with note_add {"text":"..."}.'];
    return { count: notes.length, notes: notes, summaryText: 'Saved notes (' + notes.length + '):\n' + lines.join('\n') };
  }
  async function toolNoteDelete(args) {
    var id = String((args && args.id) || '').trim();
    var notes = notesLoad();
    if (!id) throw new Error('note_delete needs an id (see note_list), e.g. {"id":"note-…-1"}.');
    var at = -1;
    for (var i = 0; i < notes.length; i++) if (notes[i].id === id) { at = i; break; }
    if (at === -1) throw new Error('No note with id "' + id + '". Saved ids: ' + (notes.map(function (n) { return n.id; }).join(', ') || '(none)') + '.');
    var gone = notes.splice(at, 1)[0];
    writeJSON(NOTES_KEY, notes);
    return {
      id: id, text: gone.text, remaining: notes.length,
      summaryText: 'Deleted note ' + id + ' ("' + gone.text + '"). ' + notes.length + ' note(s) remain.'
    };
  }
  function remindersLoad() {
    var d = readJSON(REMIND_KEY, []);
    return Array.isArray(d) ? d : [];
  }
  async function toolReminderAdd(args) {
    var text = String((args && (args.text || args.label)) || '').trim().slice(0, 300);
    if (!text) throw new Error('reminder_add needs text, e.g. {"text":"submit homework","inMinutes":60}.');
    var due = null;
    if (args && args.at) {
      var parsed = parseDateInput(args.at);
      if (!parsed) throw new Error('reminder_add could not parse "at" ("' + args.at + '"). Use an ISO date/time, e.g. "2026-12-24T09:00".');
      due = parsed;
    } else if (args && (args.inMinutes !== undefined || args.minutes !== undefined || args.inSeconds !== undefined)) {
      var mins = Number(args.inMinutes !== undefined ? args.inMinutes :
        (args.minutes !== undefined ? args.minutes : 0));
      var secs = Number(args.inSeconds || 0);
      if (!(isFinite(mins) || isFinite(secs))) throw new Error('reminder_add inMinutes/minutes must be a number.');
      due = new Date(Date.now() + (mins * 60 + secs) * 1000);
    } else {
      throw new Error('reminder_add needs when it is due: {"at":"2026-12-24T09:00"} or {"inMinutes":60}.');
    }
    var list = remindersLoad();
    var rec = {
      id: 'rem-' + Date.now().toString(36) + '-' + (list.length + 1),
      text: text, due: due.toISOString(), created: nowISO(), done: false
    };
    list.push(rec);
    writeJSON(REMIND_KEY, list);
    return {
      id: rec.id, text: text, due: rec.due, done: false,
      summaryText: 'Reminder set (' + rec.id + '): "' + text + '" due ' + rec.due + '.'
    };
  }
  async function toolReminderList(args) {
    var list = remindersLoad();
    if (args && args.action === 'done' && args.id) {
      var found = false;
      list.forEach(function (r) { if (r.id === args.id) { r.done = true; found = true; } });
      if (!found) throw new Error('No reminder with id "' + args.id + '". Run reminder_list without action to see ids.');
      writeJSON(REMIND_KEY, list);
    }
    var now = Date.now();
    var sorted = list.slice().sort(function (a, b) { return String(a.due).localeCompare(String(b.due)); });
    var pending = sorted.filter(function (r) { return !r.done; });
    var dueNow = pending.filter(function (r) { return new Date(r.due).getTime() <= now; });
    var lines = sorted.length
      ? sorted.map(function (r) {
          var mark = r.done ? '✓ done' : (new Date(r.due).getTime() <= now ? '⏰ DUE' : '•');
          return '  ' + mark + ' [' + r.id + '] ' + r.text + '  (due ' + r.due + ')';
        })
      : ['No reminders saved. Add one with reminder_add {"text":"...","inMinutes":60}.'];
    return {
      count: sorted.length, pending: pending.length, dueNow: dueNow.length,
      reminders: sorted.map(function (r) {
        return { id: r.id, text: r.text, due: r.due, done: !!r.done, overdue: !r.done && new Date(r.due).getTime() <= now };
      }),
      summaryText: 'Reminders (' + sorted.length + ', ' + pending.length + ' pending, ' +
        dueNow.length + ' due now):\n' + lines.join('\n')
    };
  }

  /* ---- settings (theme + AI routes + personal; NEVER credentials) ---- */
  function domIsDark() {
    try {
      var de = root.document && root.document.documentElement;
      if (de && de.classList && typeof de.classList.contains === 'function') return de.classList.contains('dark');
    } catch (e) { /* ignore */ }
    return null;
  }
  function themeInfo() {
    var stored = lsGet('anthocyan_theme', null);
    var lightMode = lsGet('omni_light_mode', null);
    var dark = domIsDark();
    var effective = (stored === 'dark' || stored === 'light') ? stored :
      (dark === null ? (lightMode === 'false' ? 'dark' : (lightMode === 'true' ? 'light' : null)) :
        (dark ? 'dark' : 'light'));
    return { theme: effective, stored: stored, omni_light_mode: lightMode, domDark: dark };
  }
  function routesInfo() {
    try {
      if (root.AIHub && Array.isArray(root.AIHub.FEATURES) && typeof root.AIHub.getRoute === 'function') {
        var out = {};
        root.AIHub.FEATURES.forEach(function (f) { out[f.id] = root.AIHub.getRoute(f.id); });
        return out;
      }
    } catch (e) { /* fall through to raw store */ }
    var raw = readJSON('anthocyan_ai_routes', {});
    return (raw && typeof raw === 'object') ? raw : {};
  }
  function personalInfo() {
    try {
      if (root.AIHub && root.AIHub.personal && typeof root.AIHub.personal.summary === 'function') {
        return root.AIHub.personal.summary();
      }
    } catch (e) { /* fall through */ }
    try {
      if (root.AIHub && root.AIHub.personal && typeof root.AIHub.personal.get === 'function') {
        var p = root.AIHub.personal.get() || {};
        var lines = [];
        var slugs = Object.keys(p.quiz || {});
        if (slugs.length) lines.push('Quiz history: ' + slugs.map(function (s) {
          return s + ' (best ' + ((p.quiz[s] || {}).best || 0) + '%)';
        }).join('; '));
        if ((p.struggles || []).length) lines.push('Struggles: ' + p.struggles.join(', '));
        if (p.notes) lines.push('Notes: ' + String(p.notes).slice(0, 400));
        return lines.join('\n');
      }
    } catch (e) { /* fall through */ }
    return '';
  }
  async function toolSettingsGet(args) {
    var key = String((args && (args.key || args.setting)) || 'theme').toLowerCase().trim();
    if (key === 'keys' || key === 'api' || key === 'apikey' || key === 'credentials' ||
        key === 'credential' || key === 'token' || key === 'tokens' || key === 'secrets') {
      throw new Error('settings_get never returns API keys, tokens or credentials. Ask for "theme", "routes" or "personal" instead.');
    }
    if (key === 'theme') {
      var th = themeInfo();
      return {
        key: 'theme', theme: th.theme, stored: th.stored, omni_light_mode: th.omni_light_mode, domDark: th.domDark,
        summaryText: 'Theme: ' + (th.theme || '(not set)') +
          ' (stored anthocyan_theme=' + (th.stored || '—') + ', omni_light_mode=' + (th.omni_light_mode || '—') +
          ', page dark class=' + (th.domDark === null ? 'n/a' : String(th.domDark)) + ').' +
          ' Change it with settings_set_theme.'
      };
    }
    if (key === 'routes') {
      var r = routesInfo();
      var feats = Object.keys(r);
      var lines = feats.length
        ? feats.map(function (f) { return '  ' + f + ': ' + r[f]; })
        : ['  (no AI routes set)'];
      return {
        key: 'routes', routes: r,
        summaryText: 'AI feature routes (credential ids only, never keys):\n' + lines.join('\n')
      };
    }
    if (key === 'personal') {
      var s = personalInfo();
      return {
        key: 'personal', summary: s,
        summaryText: s ? 'Personal intelligence on this device:\n' + s : 'No personal intelligence saved yet (quiz history, struggles and notes are empty).'
      };
    }
    if (key === 'all') {
      var th2 = themeInfo(), r2 = routesInfo(), s2 = personalInfo();
      return {
        key: 'all', theme: th2.theme, routes: r2,
        summaryText: 'Theme: ' + (th2.theme || '(not set)') +
          '\nAI routes: ' + (Object.keys(r2).length ? Object.keys(r2).map(function (f) { return f + '=' + r2[f]; }).join('; ') : '(none)') +
          '\nPersonal: ' + (s2 ? s2.slice(0, 600) : '(empty)')
      };
    }
    throw new Error('Unknown settings key "' + key + '". Allowed: "theme", "routes", "personal", "all".');
  }
  async function toolSettingsSetTheme(args) {
    var theme = String((args && (args.theme || args.mode || args.value)) || '').toLowerCase().trim();
    if (theme !== 'light' && theme !== 'dark') {
      throw new Error('settings_set_theme needs {"theme":"light"} or {"theme":"dark"}.');
    }
    lsSet('anthocyan_theme', theme);
    lsSet('omni_light_mode', theme === 'dark' ? 'false' : 'true');
    var domApplied = false;
    try {
      var de = root.document && root.document.documentElement;
      if (de && de.classList) {
        if (theme === 'dark') {
          if (typeof de.classList.add === 'function') { de.classList.add('dark'); domApplied = true; }
        } else {
          if (typeof de.classList.remove === 'function') { de.classList.remove('dark'); domApplied = true; }
        }
      }
    } catch (e) { domApplied = false; }
    return {
      theme: theme, persisted: { anthocyan_theme: theme, omni_light_mode: theme === 'dark' ? 'false' : 'true' },
      domApplied: domApplied,
      summaryText: 'Theme set to ' + theme + ' and saved (anthocyan_theme="' + theme +
        '", omni_light_mode="' + (theme === 'dark' ? 'false' : 'true') + '")' +
        (domApplied ? '. Page updated now.' : ' — it applies on the next page load; this environment has no live page to restyle.')
    };
  }

  /* ---- text tools ---- */
  async function toolTextStats(args) {
    var text = String((args && args.text) || '');
    if (!text.trim()) throw new Error('text_stats needs text, e.g. {"text":"...your paragraph..."}.');
    var words = text.match(/\S+/g) || [];
    var tokens = text.toLowerCase().match(/[a-z0-9]+(?:'[a-z]+)?/g) || [];
    var sentences = (text.replace(/\s+/g, ' ').trim().match(/[^.!?]+[.!?]+["”]?|[^.!?]+$/g) || []).filter(function (x) { return x.trim(); });
    var paragraphs = text.split(/\n\s*\n/).filter(function (x) { return x.trim(); });
    var lines = text.split(/\r?\n/);
    var freq = {};
    tokens.forEach(function (w) { freq[w] = (freq[w] || 0) + 1; });
    var top = Object.keys(freq).sort(function (a, b) { return freq[b] - freq[a] || a.localeCompare(b); })
      .slice(0, 5).map(function (w) { return w + ' (' + freq[w] + ')'; });
    var charsNoSpaces = text.replace(/\s/g, '').length;
    var readingMinutes = Math.round((words.length / 200) * 10) / 10;
    return {
      words: words.length, characters: text.length, charactersNoSpaces: charsNoSpaces,
      sentences: sentences.length, paragraphs: paragraphs.length, lines: lines.length,
      uniqueWords: Object.keys(freq).length, readingMinutes: readingMinutes,
      topWords: top,
      summaryText: 'Words: ' + words.length + ' · Characters: ' + text.length + ' (' + charsNoSpaces + ' without spaces)' +
        '\nSentences: ' + sentences.length + ' · Paragraphs: ' + paragraphs.length + ' · Lines: ' + lines.length +
        '\nUnique words: ' + Object.keys(freq).length + ' · Reading time: ≈' + readingMinutes + ' min (200 wpm)' +
        '\nTop words: ' + (top.length ? top.join(', ') : '(none)')
    };
  }
  async function toolTextTransform(args) {
    var text = String((args && args.text) || '');
    var op = String((args && (args.op || args.operation || args.mode)) || '').toLowerCase().trim();
    if (!text) throw new Error('text_transform needs text, e.g. {"text":"hello world","op":"title"}.');
    var out;
    if (op === 'uppercase' || op === 'upper') out = text.toUpperCase();
    else if (op === 'lowercase' || op === 'lower') out = text.toLowerCase();
    else if (op === 'title') {
      out = text.toLowerCase().replace(/(^|\s)(\S)/g, function (m, sp, c) { return sp + c.toUpperCase(); });
    } else if (op === 'sentence') {
      out = text.replace(/\s+/g, ' ').trim().toLowerCase()
        .replace(/(^\s*[a-z])/, function (c) { return c.toUpperCase(); })
        .replace(/([.!?]\s+)([a-z])/g, function (m, sp, c) { return sp + c.toUpperCase(); });
    } else if (op === 'reverse') out = text.split('').reverse().join('');
    else if (op === 'slugify' || op === 'slug') {
      out = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    } else if (op === 'clean') out = text.replace(/\s+/g, ' ').trim();
    else {
      throw new Error('text_transform op must be uppercase, lowercase, title, sentence, reverse, slugify or clean (got "' + op + '").');
    }
    return { op: op, text: out, summaryText: out };
  }
  async function toolTextReplace(args) {
    var text = String((args && args.text) || '');
    var find = String((args && (args.find || args.search || args.from)) || '');
    var replacement = String((args && (args.replacement !== undefined ? args.replacement :
      (args.replace !== undefined ? args.replace : (args.to || '')))));
    var all = !(args && args.all === false);
    var caseSensitive = !!(args && args.caseSensitive);
    if (!find) throw new Error('text_replace needs a find string, e.g. {"text":"...","find":"cat","replacement":"dog"}.');
    var hay = caseSensitive ? text : text.toLowerCase();
    var needle = caseSensitive ? find : find.toLowerCase();
    var count = 0, at = hay.indexOf(needle);
    var out = '';
    while (at !== -1) {
      count++;
      out += text.slice(0, at) + replacement;
      text = text.slice(at + find.length);
      hay = caseSensitive ? text : text.toLowerCase();
      if (!all) break;
      at = hay.indexOf(needle);
    }
    out += text;
    return {
      find: find, replacement: replacement, count: count, replaced: count,
      text: out,
      summaryText: out + '\n\n(' + count + ' replacement(s) of "' + find + '" → "' + replacement + '")'
    };
  }

  /* ---- clipboard, download, open URL ---- */
  async function toolClipboardCopy(args) {
    var text = String((args && args.text !== undefined ? args.text : (args && args.value)) || '');
    if (!text) throw new Error('clipboard_copy needs text, e.g. {"text":"..."}.');
    var via = null;
    try {
      var nav = root.navigator;
      if (nav && nav.clipboard && typeof nav.clipboard.writeText === 'function') {
        await nav.clipboard.writeText(text);
        via = 'clipboard';
      }
    } catch (e) { via = null; }
    if (!via) {
      lsSet(CLIP_KEY, text);
      via = 'localStorage fallback (key anthocyan_tools89_clipboard)';
    }
    return {
      copied: true, via: via, chars: text.length,
      summaryText: 'Copied ' + text.length + ' character(s) via ' + via + '.' +
        (text.length <= 120 ? '' : ' Preview: "' + text.slice(0, 120) + '…"')
    };
  }
  function safeFilename(name) {
    var s = String(name || 'anthocyan-download.txt').trim().replace(/\\/g, '/');
    var parts = s.split('/');
    s = (parts[parts.length - 1] || '').replace(/[^A-Za-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '');
    return s || 'anthocyan-download.txt';
  }
  async function toolDownloadText(args) {
    var text = String((args && args.text !== undefined ? args.text : (args && args.content)) || '');
    if (!text) throw new Error('download_text needs text, e.g. {"filename":"notes.txt","text":"..."}.');
    var filename = safeFilename(args && (args.filename || args.name));
    var mime = 'text/plain;charset=utf-8';
    var bytes = byteLen(text);
    var downloaded = false, prepared = false;
    try {
      if (root.document && typeof Blob !== 'undefined' && root.URL && typeof root.URL.createObjectURL === 'function' &&
          typeof root.document.createElement === 'function') {
        var blob = new Blob([text], { type: mime });
        bytes = (typeof blob.size === 'number') ? blob.size : bytes;
        var url = root.URL.createObjectURL(blob);
        var a = root.document.createElement('a');
        a.href = url;
        a.download = filename;
        a.style.display = 'none';
        (root.document.body || root.document.documentElement).appendChild(a);
        a.click();
        a.remove();
        if (typeof root.URL.revokeObjectURL === 'function') {
          setTimeout(function () { try { root.URL.revokeObjectURL(url); } catch (e) { /* ignore */ } }, 4000);
        }
        downloaded = true;
      }
    } catch (e) { downloaded = false; }
    if (!downloaded) prepared = true;
    return {
      filename: filename, mime: mime, bytes: bytes, text: text,
      downloaded: downloaded, prepared: prepared,
      summaryText: downloaded
        ? 'Download started: "' + filename + '" (' + bytes + ' bytes).'
        : 'Prepared download "' + filename + '" (' + bytes + ' bytes) — no browser download is available in this environment, so the text is returned in the result for the caller to save.'
    };
  }
  async function toolOpenUrl(args) {
    var url = String((args && (args.url || args.link)) || '').trim();
    if (!url) throw new Error('open_url needs a url, e.g. {"url":"lessons/kinematics.html"} or {"url":"https://example.org"}.');
    var scheme = /^([a-z][a-z0-9+.-]*):/i.exec(url);
    if (scheme) {
      var sch = scheme[1].toLowerCase();
      if (sch !== 'http' && sch !== 'https') {
        throw new Error('open_url only opens http/https or relative links (refused scheme "' + sch + ':").');
      }
    }
    var opened = false;
    try {
      if (typeof root.open === 'function') {
        var w = root.open(url, '_blank', 'noopener');
        opened = !!w;
      }
    } catch (e) { opened = false; }
    return {
      url: url, opened: opened,
      links: [{ label: 'Open: ' + url, url: url }],
      summaryText: opened
        ? 'Opened ' + url + ' in a new tab.'
        : 'Could not open a new tab here (popup blocked or headless). Use this link: ' + url
    };
  }

  /* ---- lesson_browse: catalogue by subject/category (sync catalogue) ---- */
  function catalogSyncData() {
    var d = root.LessonEngineData;
    if (!d || !d.lessons) return null;
    return d;
  }
  async function toolLessonBrowse(args) {
    var d = catalogSyncData();
    if (!d) {
      throw new Error('Lesson catalogue is not loaded on this page (window.LessonEngineData missing). ' +
        'On the workspace it loads via lessons_engine_data.js; headless callers must stub it. ' +
        'Use search_lessons from the v8.8 tools for keyword search once loaded.');
    }
    var subjectQ = String((args && (args.subject || args.subj)) || '').trim().toLowerCase();
    var categoryQ = String((args && (args.category || args.cat)) || '').trim().toLowerCase();
    var limit = parseInt((args && args.limit) || 20, 10);
    if (!(limit >= 1)) limit = 20;
    limit = Math.min(limit, 100);
    var subjects = d.subjects || [];
    var categories = d.categories || [];
    function subjectName(i) { return (subjects[i] || '') + ''; }
    function categoryName(i) {
      var c = categories[i];
      return c ? String((c && c.n) || c) : '';
    }
    var matched = [];
    var totalMatching = 0;
    Object.keys(d.lessons).sort().forEach(function (slug) {
      var e = d.lessons[slug] || [];
      var subj = subjectName(e[0]), cat = categoryName(e[1]);
      if (subjectQ && subj.toLowerCase().indexOf(subjectQ) === -1 &&
          String(e[0]) !== subjectQ) return;
      if (categoryQ && cat.toLowerCase().indexOf(categoryQ) === -1 &&
          String(e[1]) !== categoryQ) return;
      totalMatching++;
      if (matched.length < limit) {
        matched.push({
          slug: slug, title: prettySlug(slug), subject: subj, category: cat,
          minutes: (typeof e[2] === 'number' ? e[2] : null),
          url: 'lessons/' + slug + '.html'
        });
      }
    });
    var filterNote = [
      subjectQ ? 'subject "' + subjectQ + '"' : null,
      categoryQ ? 'category "' + categoryQ + '"' : null
    ].filter(Boolean).join(', ');
    var lines = matched.length
      ? matched.map(function (h, i) {
          return (i + 1) + '. ' + h.title + ' — ' + [h.subject, h.category].filter(Boolean).join(' · ') +
            (h.minutes ? ' · ≈' + h.minutes + ' min' : '') + ' — lessons/' + h.slug + '.html';
        })
      : ['No lessons matched ' + (filterNote ? filterNote + '.' : 'the catalogue.')];
    if (totalMatching > matched.length) lines.push('… and ' + (totalMatching - matched.length) + ' more (raise limit to see them).');
    return {
      count: matched.length, total: totalMatching,
      subjectFilter: subjectQ || null, categoryFilter: categoryQ || null,
      lessons: matched,
      links: matched.slice(0, 8).map(function (h) { return { label: 'Open: ' + h.title, url: h.url, slug: h.slug }; }),
      summaryText: 'Lessons' + (filterNote ? ' (' + filterNote + ')' : ' (whole catalogue)') + ': showing ' +
        matched.length + ' of ' + totalMatching + '.\n' + lines.join('\n')
    };
  }

  /* ---- calculate: safe arithmetic (recursive descent, no eval) ---- */
  function calcTokens(expr) {
    var toks = [], i = 0;
    while (i < expr.length) {
      var ch = expr[i];
      if (ch === ' ' || ch === '\t') { i++; continue; }
      if (/[0-9.]/.test(ch)) {
        var m = /^\d*\.?\d+(?:e[+-]?\d+)?/i.exec(expr.slice(i));
        if (!m) throw new Error('calculate: bad number at "' + expr.slice(i, i + 8) + '".');
        toks.push({ t: 'num', v: parseFloat(m[0]) });
        i += m[0].length;
        continue;
      }
      if (/[a-zA-Z_]/.test(ch)) {
        var w = /^[a-zA-Z_][a-zA-Z0-9_]*/.exec(expr.slice(i))[0];
        toks.push({ t: 'ident', v: w.toLowerCase() });
        i += w.length;
        continue;
      }
      if ('+-*/%^(),'.indexOf(ch) !== -1) { toks.push({ t: ch, v: ch }); i++; continue; }
      throw new Error('calculate: unexpected character "' + ch + '" in expression.');
    }
    return toks;
  }
  function calcEval(expr) {
    var toks = calcTokens(expr);
    var pos = 0;
    function peek() { return toks[pos] || null; }
    function eat(t) {
      var tok = toks[pos];
      if (!tok || tok.t !== t) throw new Error('calculate: expected "' + (t || '') + '" in expression.');
      pos++;
      return tok;
    }
    function parseExpr() {
      var v = parseTerm();
      while (peek() && (peek().t === '+' || peek().t === '-')) {
        var op = toks[pos++].t;
        var rhs = parseTerm();
        v = (op === '+') ? v + rhs : v - rhs;
      }
      return v;
    }
    function parseTerm() {
      var v = parseFactor();
      while (peek() && (peek().t === '*' || peek().t === '/' || peek().t === '%')) {
        var op = toks[pos++].t;
        var rhs = parseFactor();
        if (op === '*') v = v * rhs;
        else if (op === '/') {
          if (rhs === 0) throw new Error('calculate: division by zero.');
          v = v / rhs;
        } else {
          if (rhs === 0) throw new Error('calculate: modulo by zero.');
          v = v % rhs;
        }
      }
      return v;
    }
    function parseFactor() {
      var base = parseUnary();
      if (peek() && peek().t === '^') {
        pos++;
        var exp = parseFactor();
        return Math.pow(base, exp);
      }
      return base;
    }
    function parseUnary() {
      if (peek() && peek().t === '-') { pos++; return -parseUnary(); }
      if (peek() && peek().t === '+') { pos++; return parseUnary(); }
      return parsePrimary();
    }
    function parsePrimary() {
      var tok = peek();
      if (!tok) throw new Error('calculate: expression ends unexpectedly.');
      if (tok.t === 'num') { pos++; return tok.v; }
      if (tok.t === '(') {
        pos++;
        var v = parseExpr();
        eat(')');
        return v;
      }
      if (tok.t === 'ident') {
        var name = tok.v;
        pos++;
        if (name === 'pi') return Math.PI;
        if (name === 'e') return Math.E;
        if (!peek() || peek().t !== '(') throw new Error('calculate: unknown name "' + name + '".');
        pos++;
        var fnArgs = [];
        if (!(peek() && peek().t === ')')) {
          fnArgs.push(parseExpr());
          while (peek() && peek().t === ',') { pos++; fnArgs.push(parseExpr()); }
        }
        eat(')');
        if (name === 'sqrt') return Math.sqrt(needArgs(fnArgs, name, 1)[0]);
        if (name === 'abs') return Math.abs(needArgs(fnArgs, name, 1)[0]);
        if (name === 'floor') return Math.floor(needArgs(fnArgs, name, 1)[0]);
        if (name === 'ceil') return Math.ceil(needArgs(fnArgs, name, 1)[0]);
        if (name === 'round') return Math.round(needArgs(fnArgs, name, 1)[0]);
        if (name === 'pow') { var p = needArgs(fnArgs, name, 2); return Math.pow(p[0], p[1]); }
        if (name === 'min') return Math.min.apply(null, needArgs(fnArgs, name, 1));
        if (name === 'max') return Math.max.apply(null, needArgs(fnArgs, name, 1));
        throw new Error('calculate: unknown function "' + name + '". Try sqrt, abs, floor, ceil, round, pow, min, max.');
      }
      throw new Error('calculate: unexpected "' + tok.v + '" in expression.');
    }
    function needArgs(a, name, min) {
      if (a.length < min) throw new Error('calculate: ' + name + ' needs at least ' + min + ' argument(s).');
      return a;
    }
    var value = parseExpr();
    if (pos !== toks.length) throw new Error('calculate: trailing/extra input in expression.');
    return value;
  }
  async function toolCalculate(args) {
    var expr = String((args && (args.expr || args.expression || args.calc)) || '').trim();
    if (!expr) throw new Error('calculate needs an expression, e.g. {"expr":"(3+4)*2^3/7"}.');
    if (expr.length > 500) throw new Error('calculate: expression too long (max 500 characters).');
    var value = calcEval(expr);
    if (typeof value !== 'number' || isNaN(value)) throw new Error('calculate: result is not a number (' + value + ').');
    var rounded = Math.abs(value - Math.round(value)) < 1e-10 ? Math.round(value) : parseFloat(value.toPrecision(10));
    return {
      expr: expr, result: rounded,
      summaryText: expr + ' = ' + fmtNum(rounded)
    };
  }

  /* ---- registry (same entry shape as the v8.8 TOOLS array) ---- */
  var TOOLS89 = [
    { name: 'fs_write', icon: '💾', description: 'Write a sandbox file (virtual workspace). Args: {"path":"notes/todo.txt","content":"..."}.', run: toolFsWrite },
    { name: 'fs_read', icon: '📄', description: 'Read a sandbox file back. Args: {"path":"notes/todo.txt"}.', run: toolFsRead },
    { name: 'fs_list', icon: '🗂️', description: 'List sandbox files with sizes. Args: {}.', run: toolFsList },
    { name: 'fs_delete', icon: '🗑️', description: 'Delete a sandbox file. Args: {"path":"notes/todo.txt"}.', run: toolFsDelete },
    { name: 'fs_search', icon: '🔍', description: 'Search text across all sandbox files. Args: {"query":"milk"}.', run: toolFsSearch },
    { name: 'eval_js', icon: '▶️', description: 'Run a JavaScript snippet and capture console output. Args: {"code":"console.log(1+2)"}.', run: toolEvalJs },
    { name: 'snippet_save', icon: '📌', description: 'Save a Code Lab snippet (appears in the Code Lab menu). Args: {"name":"hello","code":"...","lang":"js"}.', run: toolSnippetSave },
    { name: 'snippet_list', icon: '📋', description: 'List saved Code Lab snippets. Args: {}.', run: toolSnippetList },
    { name: 'convert_units', icon: '🔄', description: 'Convert units (length, mass, time, data, temperature). Args: {"value":2.5,"from":"km","to":"mi"}.', run: toolConvertUnits },
    { name: 'date_add', icon: '📅', description: 'Add days/weeks/months/years to a date. Args: {"date":"2026-01-15","days":3}.', run: toolDateAdd },
    { name: 'date_diff', icon: '📆', description: 'Days between two dates. Args: {"from":"2026-01-01","to":"2026-02-15"}.', run: toolDateDiff },
    { name: 'now_info', icon: '🕐', description: 'Current date, time, weekday and unix time. Args: {}.', run: toolNowInfo },
    { name: 'timer_start', icon: '⏱️', description: 'Start a countdown timer. Args: {"seconds":120,"label":"tea"}.', run: toolTimerStart },
    { name: 'timer_cancel', icon: '⏹️', description: 'Cancel a timer by id. Args: {"id":"timer-1"}.', run: toolTimerCancel },
    { name: 'stopwatch_control', icon: '⏲️', description: 'Stopwatch start/lap/stop/reset/status. Args: {"action":"start"}.', run: toolStopwatch },
    { name: 'note_add', icon: '📝', description: 'Save a note on this device. Args: {"text":"revise acids Friday"}.', run: toolNoteAdd },
    { name: 'note_list', icon: '🗒️', description: 'List saved notes with ids. Args: {}.', run: toolNoteList },
    { name: 'note_delete', icon: '❌', description: 'Delete a note by id. Args: {"id":"note-…-1"}.', run: toolNoteDelete },
    { name: 'reminder_add', icon: '🔔', description: 'Set a reminder. Args: {"text":"submit homework","inMinutes":60} or {"text":"...","at":"2026-12-24T09:00"}.', run: toolReminderAdd },
    { name: 'reminder_list', icon: '🔔', description: 'List reminders and mark one done. Args: {} or {"action":"done","id":"rem-…-1"}.', run: toolReminderList },
    { name: 'settings_get', icon: '⚙️', description: 'Read theme, AI routes or personal summary (never API keys). Args: {"key":"theme"|"routes"|"personal"|"all"}.', run: toolSettingsGet },
    { name: 'settings_set_theme', icon: '🌗', description: 'Set light/dark theme and persist it. Args: {"theme":"dark"}.', run: toolSettingsSetTheme },
    { name: 'text_stats', icon: '📊', description: 'Word/character/sentence counts, reading time, top words. Args: {"text":"..."}.', run: toolTextStats },
    { name: 'text_transform', icon: '🔡', description: 'Upper/lower/title/sentence/reverse/slugify/clean text. Args: {"text":"...","op":"title"}.', run: toolTextTransform },
    { name: 'text_replace', icon: '🔁', description: 'Literal find-and-replace in text. Args: {"text":"...","find":"cat","replacement":"dog"}.', run: toolTextReplace },
    { name: 'clipboard_copy', icon: '📋', description: 'Copy text to the clipboard (fallback store headless). Args: {"text":"..."}.', run: toolClipboardCopy },
    { name: 'download_text', icon: '⬇️', description: 'Download text as a file. Args: {"filename":"notes.txt","text":"..."}.', run: toolDownloadText },
    { name: 'open_url', icon: '🌐', description: 'Open an http/https or relative URL in a new tab. Args: {"url":"lessons/kinematics.html"}.', run: toolOpenUrl },
    { name: 'lesson_browse', icon: '📚', description: 'Browse the lesson catalogue by subject/category. Args: {"subject":"Physics","limit":20}.', run: toolLessonBrowse },
    { name: 'calculate', icon: '🧮', description: 'Safe arithmetic: + - * / % ^ ( ) and sqrt/abs/min/max/pow. Args: {"expr":"(3+4)*2^3"}.', run: toolCalculate }
  ];
  function findTool89(name) {
    for (var i = 0; i < TOOLS89.length; i++) if (TOOLS89[i].name === name) return TOOLS89[i];
    return null;
  }

  /* ---- result cards in chat (mirrors the v8.8 card; DOM-guarded) ---- */
  function appendToolCard89(name, args, result, error) {
    var doc = root.document;
    if (!doc || typeof doc.getElementById !== 'function' || typeof doc.createElement !== 'function') return;
    var host = doc.getElementById('chat-messages');
    if (!host) return;
    var outer = doc.createElement('div');
    outer.className = 'flex gap-3 max-w-[92%] w-full';
    var card = doc.createElement('div');
    card.className = 'w-full rounded-xl border p-3 text-xs leading-relaxed shadow-sm ' +
      (error
        ? 'bg-rose-50/70 dark:bg-rose-950/30 border-rose-200 dark:border-rose-900 text-rose-900 dark:text-rose-100'
        : 'bg-indigo-50/60 dark:bg-indigo-950/40 border-indigo-200 dark:border-indigo-900 text-slate-800 dark:text-slate-100');
    var title = doc.createElement('div');
    title.className = 'font-bold mb-1.5';
    title.textContent = (error ? '⚠️ Tool failed: ' : '🔧 Tool: ') + name +
      (args && Object.keys(args).length ? '  ' + JSON.stringify(args).slice(0, 140) : '');
    card.appendChild(title);
    if (error) {
      var eb = doc.createElement('div');
      eb.style.whiteSpace = 'pre-wrap';
      eb.textContent = String(error);
      card.appendChild(eb);
    } else {
      var body = doc.createElement('div');
      body.style.whiteSpace = 'pre-wrap';
      body.textContent = (result && result.summaryText) || JSON.stringify(result, null, 2).slice(0, 2500);
      card.appendChild(body);
      if (result && Array.isArray(result.links) && result.links.length) {
        var lr = doc.createElement('div');
        lr.className = 'flex flex-wrap gap-1.5 mt-2';
        result.links.forEach(function (l) {
          var a = doc.createElement('a');
          a.href = l.url; a.target = '_blank'; a.rel = 'noopener';
          a.className = 'px-2 py-1 rounded-lg bg-emerald-500/15 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 font-semibold hover:bg-emerald-500/25 transition';
          a.textContent = l.label || l.url;
          lr.appendChild(a);
        });
        card.appendChild(lr);
      }
    }
    outer.appendChild(card);
    host.appendChild(outer);
    host.scrollTop = host.scrollHeight;
  }
  async function runTool89(name, args, ctx) {
    var tool = findTool89(name);
    if (!tool) {
      var msg = 'Unknown tool "' + name + '". Known v8.9 tools: ' + TOOLS89.map(function (t) { return t.name; }).join(', ') + '.';
      appendToolCard89(name, args, null, msg);
      return { name: name, ok: false, error: msg };
    }
    try {
      var result = await tool.run(args || {}, ctx || {});
      appendToolCard89(name, args || {}, result, null);
      return { name: name, ok: true, args: args || {}, result: result };
    } catch (e) {
      var em = (e && e.message) || String(e);
      appendToolCard89(name, args || {}, null, em);
      return { name: name, ok: false, args: args || {}, error: em };
    }
  }

  /* ---- registration into the shared registry ---- */
  var added = 0;
  if (Array.isArray(root.OmniTools)) {
    TOOLS89.forEach(function (t) {
      var exists = false;
      for (var i = 0; i < root.OmniTools.length; i++) {
        if (root.OmniTools[i] && root.OmniTools[i].name === t.name) { exists = true; break; }
      }
      if (!exists) { root.OmniTools.push(t); added++; }
    });
  }
  root.OmniTools89 = TOOLS89;
  var prevOmniRun = (typeof root.OmniToolsRun === 'function') ? root.OmniToolsRun : null;
  root.OmniToolsRun = function (name, args) {
    if (findTool89(name)) return runTool89(name, args || {}, { source: 'api89' });
    if (prevOmniRun) return prevOmniRun(name, args);
    return runTool89(name, args || {}, { source: 'api89' });
  };
  root.OmniToolsRun89 = function (name, args) { return runTool89(name, args || {}, { source: 'api' }); };
  root.__omni89 = {
    version: '8.9', gated: false, count: TOOLS89.length, addedToOmniTools: added,
    names: TOOLS89.map(function (t) { return t.name; }),
    findTool: findTool89, runTool: runTool89
  };
  try {
    if (typeof root.dispatchEvent === 'function' && typeof CustomEvent !== 'undefined') {
      root.dispatchEvent(new CustomEvent('anthocyan:tools89', {
        detail: { version: '8.9', count: TOOLS89.length, names: root.__omni89.names }
      }));
    }
  } catch (e) { /* ignore */ }

  /* ---- Tools panel buttons (appended; v8.8 panel stays untouched) ---- */
  function buildPanel89() {
    var doc = root.document;
    if (!doc || typeof doc.getElementById !== 'function') return;
    var host = doc.getElementById('omnitools-buttons');
    if (!host) return;
    try { if (host.getAttribute('data-built89') === '1') return; } catch (e) { /* ignore */ }
    try { host.setAttribute('data-built89', '1'); } catch (e) { /* ignore */ }
    TOOLS89.forEach(function (t) {
      var b = doc.createElement('button');
      b.type = 'button';
      b.className = 'omni89-tool-btn shrink-0 px-2.5 py-1.5 text-[11px] font-semibold rounded-lg border border-indigo-300/60 dark:border-indigo-800 bg-indigo-500/10 hover:bg-indigo-500/25 text-indigo-700 dark:text-indigo-200 transition';
      try { b.setAttribute('data-tool89', t.name); } catch (e) { /* ignore */ }
      b.title = t.description;
      b.textContent = t.icon + ' ' + t.name.replace(/_/g, ' ');
      b.addEventListener('click', async function () {
        var input = doc.getElementById('omnitools-arg');
        var raw = input ? String(input.value || '').trim() : '';
        var parsed = {};
        if (raw) {
          try {
            var j = JSON.parse(raw);
            if (j && typeof j === 'object') parsed = j;
          } catch (e) {
            parsed = { text: raw, query: raw, path: raw, name: raw, slug: raw, topic: raw, goal: raw, url: raw, term: raw, code: raw, expr: raw };
          }
        }
        var res = await runTool89(t.name, parsed, { source: 'tools-panel89' });
        var last = doc.getElementById('omnitools-last');
        if (last) {
          last.textContent = res.ok
            ? '✓ ' + t.name + ' done — result card posted in chat above.'
            : '⚠️ ' + t.name + ' failed: ' + res.error;
        }
        var chatHost = doc.getElementById('chat-messages');
        if (chatHost) chatHost.scrollTop = chatHost.scrollHeight;
      });
      host.appendChild(b);
    });
  }
  try {
    var docNow = root.document;
    if (docNow && typeof docNow.addEventListener === 'function') {
      if (docNow.readyState === 'loading') docNow.addEventListener('DOMContentLoaded', buildPanel89);
      else buildPanel89();
    }
  } catch (e) { /* headless: no panel */ }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { version: '8.9', tools: TOOLS89, findTool: findTool89, runTool: runTool89 };
  }
})();
