/* Anthocyan Data Explorer — interactive data-exploration lesson engine.
 * mount(el, config) builds filter controls, canvas charts (scatter/bar/line),
 * a live statistics panel, and guided challenges with instant checking.
 * All statistics are recomputed from the currently filtered subset only.
 * API: window.DataExplorer = { mount, version } (helpers under _internals,
 * non-enumerable, for headless tests). Config example:
 *   DataExplorer.mount(el, {
 *     title: 'Study hours vs score',
 *     dataset: { rows: [{hours:1, score:40, group:'A'}], x:'hours',
 *                y:'score', category:'group' },
 *     charts: [{type:'scatter', title:'Hours vs score'}],
 *     challenges: [{ prompt:'Filter group to A only. What is the mean of score?',
 *                    hint:'Use the group toggle, then read Mean.',
 *                    stat:'mean', field:'score', tolerance:0.5,
 *                    filter:{ categories:{ group:['A'] } } }]
 *   });
 */
(function (global) {
'use strict';

var VERSION = '1.0.0';
var CSS_ID = 'dx-style';
var MARKER = '__DX_APPEND_POINT__';

var PALETTE = ['#2563eb', '#dc2626', '#16a34a', '#9333ea',
               '#ea580c', '#0891b2', '#b45309', '#db2777'];
var AXIS_COLOR = '#64748b';
var GRID_COLOR = '#e2e8f0';
var TEXT_COLOR = '#334155';

function isFiniteNumber(v) {
  return typeof v === 'number' && isFinite(v);
}

function toNumber(v) {
  if (isFiniteNumber(v)) { return v; }
  if (typeof v === 'string' && v.trim() !== '') {
    var n = Number(v);
    if (isFinite(n)) { return n; }
  }
  return NaN;
}

function clamp(v, lo, hi) {
  if (v < lo) { return lo; }
  if (v > hi) { return hi; }
  return v;
}

function formatNumber(v, digits) {
  if (!isFiniteNumber(v)) { return '—'; }
  var d = (digits === undefined || digits === null) ? 2 : digits;
  return v.toFixed(d);
}

function formatTick(v) {
  if (!isFiniteNumber(v)) { return ''; }
  var r = Math.round(v);
  if (Math.abs(v - r) < 1e-9) { return String(r); }
  return String(Math.round(v * 100) / 100);
}

function medianOfSorted(sorted) {
  var n = sorted.length;
  if (n === 0) { return null; }
  var mid = Math.floor(n / 2);
  if (n % 2 === 1) { return sorted[mid]; }
  return (sorted[mid - 1] + sorted[mid]) / 2;
}

function valuesOf(rows, field) {
  var out = [];
  for (var i = 0; i < rows.length; i++) {
    var v = toNumber(rows[i] ? rows[i][field] : undefined);
    if (isFiniteNumber(v)) { out.push(v); }
  }
  return out;
}

function summarizeValues(values) {
  var n = values.length;
  if (n === 0) {
    return { n: 0, mean: null, min: null, max: null, median: null, sum: 0, stdev: null };
  }
  var sum = 0;
  var min = values[0];
  var max = values[0];
  for (var i = 0; i < n; i++) {
    sum += values[i];
    if (values[i] < min) { min = values[i]; }
    if (values[i] > max) { max = values[i]; }
  }
  var mean = sum / n;
  var sq = 0;
  for (var j = 0; j < n; j++) {
    var d = values[j] - mean;
    sq += d * d;
  }
  var sorted = values.slice().sort(function (a, b) { return a - b; });
  return {
    n: n, mean: mean, min: min, max: max,
    median: medianOfSorted(sorted), sum: sum,
    stdev: n > 1 ? Math.sqrt(sq / (n - 1)) : 0
  };
}

function computeStats(rows, fields) {
  var out = {};
  for (var i = 0; i < fields.length; i++) {
    out[fields[i]] = summarizeValues(valuesOf(rows, fields[i]));
  }
  return out;
}

function correlationOf(xs, ys) {
  var n = Math.min(xs.length, ys.length);
  if (n < 2) { return null; }
  var mx = 0;
  var my = 0;
  var i;
  for (i = 0; i < n; i++) { mx += xs[i]; my += ys[i]; }
  mx /= n; my /= n;
  var sxy = 0;
  var sxx = 0;
  var syy = 0;
  for (i = 0; i < n; i++) {
    var dx = xs[i] - mx;
    var dy = ys[i] - my;
    sxy += dx * dy;
    sxx += dx * dx;
    syy += dy * dy;
  }
  if (sxx === 0 || syy === 0) { return null; }
  return sxy / Math.sqrt(sxx * syy);
}

function pearsonCorrelation(rows, xField, yField) {
  var xs = [];
  var ys = [];
  for (var i = 0; i < rows.length; i++) {
    var xv = toNumber(rows[i] ? rows[i][xField] : undefined);
    var yv = toNumber(rows[i] ? rows[i][yField] : undefined);
    if (isFiniteNumber(xv) && isFiniteNumber(yv)) { xs.push(xv); ys.push(yv); }
  }
  return correlationOf(xs, ys);
}

function distinctValues(rows, field) {
  var seen = {};
  var order = [];
  for (var i = 0; i < rows.length; i++) {
    var raw = rows[i] ? rows[i][field] : undefined;
    if (raw === undefined || raw === null) { continue; }
    var key = String(raw);
    if (!Object.prototype.hasOwnProperty.call(seen, key)) {
      seen[key] = true;
      order.push(raw);
    }
  }
  return order;
}

function numericExtent(rows, field) {
  var vals = valuesOf(rows, field);
  if (vals.length === 0) { return { min: 0, max: 1 }; }
  var min = vals[0];
  var max = vals[0];
  for (var i = 1; i < vals.length; i++) {
    if (vals[i] < min) { min = vals[i]; }
    if (vals[i] > max) { max = vals[i]; }
  }
  if (min === max) { min -= 1; max += 1; }
  return { min: min, max: max };
}

function isNumericField(rows, field) {
  var total = 0;
  var numeric = 0;
  for (var i = 0; i < rows.length; i++) {
    if (!rows[i] || rows[i][field] === undefined || rows[i][field] === null) { continue; }
    total++;
    if (isFiniteNumber(toNumber(rows[i][field]))) { numeric++; }
  }
  return total > 0 && numeric / total >= 0.8;
}

function detectFields(rows) {
  var keys = [];
  var seen = {};
  for (var i = 0; i < rows.length; i++) {
    if (!rows[i]) { continue; }
    var ks = Object.keys(rows[i]);
    for (var j = 0; j < ks.length; j++) {
      if (!Object.prototype.hasOwnProperty.call(seen, ks[j])) {
        seen[ks[j]] = true;
        keys.push(ks[j]);
      }
    }
  }
  var numeric = [];
  var categorical = [];
  for (var k = 0; k < keys.length; k++) {
    if (isNumericField(rows, keys[k])) { numeric.push(keys[k]); }
    else { categorical.push(keys[k]); }
  }
  return { keys: keys, numeric: numeric, categorical: categorical };
}

function createInitialState(norm) {
  var ranges = {};
  var categories = {};
  var i;
  var def;
  for (i = 0; i < norm.filters.length; i++) {
    def = norm.filters[i];
    if (def.kind === 'range') {
      var ext = norm.extents[def.field] || numericExtent(norm.rows, def.field);
      ranges[def.field] = { min: ext.min, max: ext.max };
    } else {
      categories[def.field] = (norm.categories[def.field] || []).slice();
    }
  }
  if (norm.catField && !categories.hasOwnProperty(norm.catField)) {
    categories[norm.catField] = (norm.categories[norm.catField] || []).slice();
  }
  return { ranges: ranges, categories: categories };
}

function cloneState(state) {
  var ranges = {};
  var categories = {};
  var f;
  for (f in state.ranges) {
    if (Object.prototype.hasOwnProperty.call(state.ranges, f)) {
      ranges[f] = { min: state.ranges[f].min, max: state.ranges[f].max };
    }
  }
  for (f in state.categories) {
    if (Object.prototype.hasOwnProperty.call(state.categories, f)) {
      categories[f] = state.categories[f].slice();
    }
  }
  return { ranges: ranges, categories: categories };
}

function rowPasses(row, state) {
  var f;
  var v;
  for (f in state.ranges) {
    if (!Object.prototype.hasOwnProperty.call(state.ranges, f)) { continue; }
    v = toNumber(row ? row[f] : undefined);
    if (!isFiniteNumber(v)) { return false; }
    if (v < state.ranges[f].min || v > state.ranges[f].max) { return false; }
  }
  for (f in state.categories) {
    if (!Object.prototype.hasOwnProperty.call(state.categories, f)) { continue; }
    var allowed = state.categories[f];
    var key = String(row ? row[f] : undefined);
    var ok = false;
    for (var i = 0; i < allowed.length; i++) {
      if (String(allowed[i]) === key) { ok = true; break; }
    }
    if (!ok) { return false; }
  }
  return true;
}

function applyFilters(rows, state) {
  var out = [];
  for (var i = 0; i < rows.length; i++) {
    if (rowPasses(rows[i], state)) { out.push(rows[i]); }
  }
  return out;
}

function sameRowSet(a, b) {
  if (a.length !== b.length) { return false; }
  var set = {};
  var i;
  for (i = 0; i < a.length; i++) { set[String(i)] = a[i]; }
  var used = [];
  for (i = 0; i < a.length; i++) { used.push(false); }
  for (var j = 0; j < b.length; j++) {
    var found = false;
    for (var k = 0; k < a.length; k++) {
      if (!used[k] && a[k] === b[j]) { used[k] = true; found = true; break; }
    }
    if (!found) { return false; }
  }
  return true;
}

function expectToState(expect, norm) {
  var state = createInitialState(norm);
  if (!expect) { return state; }
  var ranges = expect.ranges || {};
  var cats = expect.categories || {};
  var f;
  for (f in ranges) {
    if (!Object.prototype.hasOwnProperty.call(ranges, f)) { continue; }
    var r = ranges[f];
    var lo;
    var hi;
    if (Array.isArray(r)) { lo = toNumber(r[0]); hi = toNumber(r[1]); }
    else { lo = toNumber(r.min); hi = toNumber(r.max); }
    var ext = norm.extents[f] || numericExtent(norm.rows, f);
    if (isFiniteNumber(lo)) { lo = clamp(lo, ext.min, ext.max); } else { lo = ext.min; }
    if (isFiniteNumber(hi)) { hi = clamp(hi, ext.min, ext.max); } else { hi = ext.max; }
    if (lo > hi) { var t = lo; lo = hi; hi = t; }
    state.ranges[f] = { min: lo, max: hi };
  }
  for (f in cats) {
    if (!Object.prototype.hasOwnProperty.call(cats, f)) { continue; }
    var list = cats[f];
    if (!Array.isArray(list)) { list = [list]; }
    state.categories[f] = list.slice();
    if (norm.filters) {
      var known = false;
      for (var i = 0; i < norm.filters.length; i++) {
        if (norm.filters[i].field === f) { known = true; break; }
      }
      if (!known && norm.categories[f]) {
        norm.filters.push({ kind: 'category', field: f, label: f });
      }
    }
  }
  return state;
}

function normalizeChart(def, norm) {
  var d = def || {};
  var type = String(d.type || 'scatter').toLowerCase();
  if (type !== 'scatter' && type !== 'bar' && type !== 'line') { type = 'scatter'; }
  return {
    type: type,
    title: d.title || '',
    xField: d.x || d.xField || norm.xField,
    yField: d.y || d.yField || norm.yField,
    catField: d.category || d.catField || norm.catField,
    aggregate: d.aggregate || 'mean',
    width: isFiniteNumber(toNumber(d.width)) ? toNumber(d.width) : 520,
    height: isFiniteNumber(toNumber(d.height)) ? toNumber(d.height) : 300
  };
}

function normalizeFilterDef(def, norm) {
  var kind = String(def.kind || def.type || '').toLowerCase();
  if (kind === 'range' || kind === 'slider' || kind === 'number') { kind = 'range'; }
  else if (kind === 'category' || kind === 'cat' || kind === 'toggle') { kind = 'category'; }
  else if (def.field && norm.categories[def.field] && !isNumericField(norm.rows, def.field)) {
    kind = 'category';
  } else { kind = 'range'; }
  return {
    kind: kind,
    field: def.field,
    label: def.label || def.field
  };
}

function normalizeChallenge(def, norm, index) {
  var d = def || {};
  var ask = d.ask || {};
  var type = String(d.type || '').toLowerCase();
  if (!type) {
    if (typeof d.check === 'function') { type = 'custom'; }
    else { type = 'stat'; }
  }
  var stat = String(d.stat || ask.stat || (type === 'custom' ? '' : 'mean')).toLowerCase();
  if (stat === 'corr') { stat = 'correlation'; }
  if (stat === 'count') { stat = 'n'; }
  return {
    id: d.id || ('challenge-' + (index + 1)),
    prompt: d.prompt || d.question || 'Explore the data.',
    hint: d.hint || '',
    type: type,
    stat: stat,
    field: d.field || ask.field || norm.yField,
    xField: d.x || d.xField || ask.x || ask.xField || norm.xField,
    yField: d.y || d.yField || ask.y || ask.yField || norm.yField,
    tolerance: d.tolerance !== undefined ? toNumber(d.tolerance) : null,
    filter: d.filter || d.expect || null,
    check: typeof d.check === 'function' ? d.check : null,
    answerField: d.answerField || d.field || ask.field || norm.yField
  };
}

function defaultTolerance(stat, target) {
  if (stat === 'correlation') { return 0.02; }
  if (stat === 'n') { return 0.5; }
  if (isFiniteNumber(target)) { return Math.max(0.05, Math.abs(target) * 0.02); }
  return 0.05;
}

function normalizeConfig(config) {
  if (!config || typeof config !== 'object') {
    throw new TypeError('DataExplorer.mount: config object required');
  }
  var ds = config.dataset || {};
  var rows = ds.rows || config.rows || null;
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new TypeError('DataExplorer.mount: config.dataset.rows must be a non-empty array');
  }
  var detected = detectFields(rows);
  var xField = ds.x || ds.xField || (detected.numeric[0] || detected.keys[0] || 'x');
  var yField = ds.y || ds.yField || (detected.numeric[1] || detected.numeric[0] || xField);
  var catField = ds.category || ds.catField || (detected.categorical[0] || null);
  var norm = {
    title: config.title || 'Data Explorer',
    subtitle: config.subtitle || '',
    rows: rows,
    xField: xField,
    yField: yField,
    catField: catField,
    charts: [],
    filters: [],
    statsFields: [],
    challenges: [],
    extents: {},
    categories: {}
  };
  var allNumeric = detected.numeric.slice();
  var planned = [xField, yField];
  for (var p = 0; p < planned.length; p++) {
    if (planned[p] && allNumeric.indexOf(planned[p]) === -1 &&
        isNumericField(rows, planned[p])) {
      allNumeric.push(planned[p]);
    }
  }
  for (var n = 0; n < allNumeric.length; n++) {
    norm.extents[allNumeric[n]] = numericExtent(rows, allNumeric[n]);
  }
  if (!norm.extents[xField]) { norm.extents[xField] = numericExtent(rows, xField); }
  if (!norm.extents[yField]) { norm.extents[yField] = numericExtent(rows, yField); }
  if (catField) { norm.categories[catField] = distinctValues(rows, catField); }
  for (var c = 0; c < detected.categorical.length; c++) {
    norm.categories[detected.categorical[c]] = distinctValues(rows, detected.categorical[c]);
  }
  var chartDefs = config.charts || (config.chart ? [config.chart] : [{ type: 'scatter' }]);
  if (!Array.isArray(chartDefs) || chartDefs.length === 0) { chartDefs = [{ type: 'scatter' }]; }
  for (var ci = 0; ci < chartDefs.length; ci++) {
    norm.charts.push(normalizeChart(chartDefs[ci], norm));
  }
  var filterDefs = config.filters || null;
  if (!filterDefs) {
    filterDefs = [];
    filterDefs.push({ kind: 'range', field: xField, label: xField });
    if (yField !== xField) {
      filterDefs.push({ kind: 'range', field: yField, label: yField });
    }
    if (catField) {
      filterDefs.push({ kind: 'category', field: catField, label: catField });
    }
  }
  for (var fi = 0; fi < filterDefs.length; fi++) {
    var fd = normalizeFilterDef(filterDefs[fi], norm);
    if (!fd.field) { continue; }
    if (!norm.extents[fd.field] && isNumericField(rows, fd.field)) {
      norm.extents[fd.field] = numericExtent(rows, fd.field);
    }
    if (!norm.categories[fd.field] && isNumericField(rows, fd.field) === false) {
      norm.categories[fd.field] = distinctValues(rows, fd.field);
    }
    norm.filters.push(fd);
  }
  var statsFields = config.statsFields ||
    (config.stats && config.stats.fields) || [xField, yField];
  if (!Array.isArray(statsFields) || statsFields.length === 0) {
    statsFields = [xField, yField];
  }
  var seenStats = {};
  for (var si = 0; si < statsFields.length; si++) {
    if (!seenStats[statsFields[si]]) {
      seenStats[statsFields[si]] = true;
      norm.statsFields.push(statsFields[si]);
    }
  }
  var challengeDefs = config.challenges || [];
  if (!Array.isArray(challengeDefs)) { challengeDefs = []; }
  for (var hi = 0; hi < challengeDefs.length; hi++) {
    norm.challenges.push(normalizeChallenge(challengeDefs[hi], norm, hi));
  }
  return norm;
}

function statValue(rows, norm, challenge) {
  var stat = challenge.stat;
  if (stat === 'correlation') {
    return pearsonCorrelation(rows, challenge.xField, challenge.yField);
  }
  if (stat === 'n' || stat === 'count') { return rows.length; }
  var summary = summarizeValues(valuesOf(rows, challenge.field));
  if (stat === 'mean') { return summary.mean; }
  if (stat === 'median') { return summary.median; }
  if (stat === 'min') { return summary.min; }
  if (stat === 'max') { return summary.max; }
  if (stat === 'sum') { return summary.n ? summary.sum : 0; }
  if (stat === 'stdev') { return summary.stdev; }
  return summary.mean;
}

function challengeTargetRows(challenge, norm) {
  if (!challenge.filter) { return norm.rows; }
  return applyFilters(norm.rows, expectToState(challenge.filter, norm));
}

var CSS_TEXT = [
  '.dx-root{font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;color:#0f172a;background:#f8fafc;border:1px solid #cbd5e1;border-radius:12px;padding:16px;max-width:1080px}',
  '.dx-header{margin-bottom:12px}',
  '.dx-title{margin:0 0 4px;font-size:20px;line-height:1.25}',
  '.dx-subtitle{margin:0;color:#475569;font-size:14px}',
  '.dx-layout{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap}',
  '.dx-controls{min-width:230px;flex:0 1 280px;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:12px}',
  '.dx-controls-title,.dx-panel-title{font-weight:700;font-size:14px;margin:0 0 10px;text-transform:uppercase;letter-spacing:.04em;color:#334155}',
  '.dx-control{border-top:1px solid #e2e8f0;padding:10px 0}',
  '.dx-control:first-of-type{border-top:none;padding-top:2px}',
  '.dx-control-label{font-weight:600;font-size:13px;margin-bottom:6px}',
  '.dx-range-row{display:flex;align-items:center;gap:8px;font-size:12px;color:#475569;margin:4px 0}',
  '.dx-range-row input[type=range]{flex:1;min-width:90px}',
  '.dx-range-out{min-width:52px;text-align:right;font-variant-numeric:tabular-nums;color:#0f172a}',
  '.dx-cat-row{display:flex;flex-wrap:wrap;gap:6px}',
  '.dx-toggle{border:1px solid #94a3b8;background:#f1f5f9;color:#334155;border-radius:999px;padding:4px 10px;font-size:12px;cursor:pointer}',
  '.dx-toggle.dx-on{background:#2563eb;border-color:#2563eb;color:#fff}',
  '.dx-btn{border:1px solid #2563eb;background:#2563eb;color:#fff;border-radius:8px;padding:6px 12px;font-size:13px;cursor:pointer}',
  '.dx-btn.dx-ghost{background:#fff;color:#2563eb}',
  '.dx-reset{margin-top:10px;width:100%}',
  '.dx-count{margin-top:10px;font-size:13px;color:#334155;font-variant-numeric:tabular-nums}',
  '.dx-main{flex:1 1 520px;min-width:300px}',
  '.dx-charts{display:flex;flex-direction:column;gap:14px}',
  '.dx-chart-card{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;overflow-x:auto}',
  '.dx-chart-title{font-weight:600;font-size:14px;margin:0 0 6px;color:#1e293b}',
  '.dx-chart-card canvas{max-width:100%;height:auto;display:block}',
  '.dx-stats{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:12px;margin-top:14px}',
  '.dx-stat-head,.dx-stat-row{display:grid;grid-template-columns:1.4fr .6fr 1fr 1fr 1fr 1fr;gap:8px;font-size:13px;padding:5px 0;border-bottom:1px solid #f1f5f9;font-variant-numeric:tabular-nums}',
  '.dx-stat-head{font-weight:700;color:#334155;border-bottom:1px solid #cbd5e1}',
  '.dx-stat-corr{font-size:13px;padding:8px 0 2px;color:#1e293b}',
  '.dx-empty{color:#b45309;font-size:13px;padding:8px 0}',
  '.dx-challenges{margin-top:14px;display:flex;flex-direction:column;gap:10px}',
  '.dx-challenge{background:#fff;border:1px solid #e2e8f0;border-left:5px solid #94a3b8;border-radius:10px;padding:12px}',
  '.dx-challenge.dx-pass{border-left-color:#16a34a}',
  '.dx-challenge.dx-fail{border-left-color:#dc2626}',
  '.dx-challenge-prompt{margin:0 0 8px;font-size:14px;line-height:1.45}',
  '.dx-answer-row{display:flex;gap:8px;align-items:center;margin:6px 0;flex-wrap:wrap}',
  '.dx-answer-input{border:1px solid #94a3b8;border-radius:8px;padding:6px 8px;font-size:14px;width:150px}',
  '.dx-challenge-actions{display:flex;gap:8px;flex-wrap:wrap;margin-top:6px}',
  '.dx-hint{margin:8px 0 0;font-size:13px;color:#92400e;background:#fef3c7;border-radius:8px;padding:8px 10px}',
  '.dx-feedback{margin:8px 0 0;font-size:13px;font-weight:600}',
  '.dx-feedback.dx-pass{color:#15803d}',
  '.dx-feedback.dx-fail{color:#b91c1c}',
  '.dx-feedback.dx-idle{color:#64748b;font-weight:400}',
  '@media(max-width:720px){.dx-controls{flex:1 1 100%}.dx-stat-head,.dx-stat-row{grid-template-columns:1.2fr .6fr 1fr 1fr;font-size:12px}}'
].join('\n');

function ensureCss() {
  if (typeof document === 'undefined' || !document || !document.head ||
      typeof document.createElement !== 'function') {
    return;
  }
  try {
    if (document.getElementById && document.getElementById(CSS_ID)) { return; }
    var style = document.createElement('style');
    style.id = CSS_ID;
    if (style.setAttribute) { style.setAttribute('id', CSS_ID); }
    style.textContent = CSS_TEXT;
    document.head.appendChild(style);
  } catch (e) { /* headless document without a head: skip styling */ }
}

function makeEl(tag, cls, text) {
  var node = document.createElement(tag);
  if (cls) { node.className = cls; }
  if (text !== undefined && text !== null) { node.textContent = String(text); }
  return node;
}

function clearEl(node) {
  node.textContent = '';
}

function on(node, eventName, handler) {
  if (node && typeof node.addEventListener === 'function') {
    node.addEventListener(eventName, handler);
  }
}

function setAttr(node, name, value) {
  if (node && typeof node.setAttribute === 'function') {
    node.setAttribute(name, String(value));
  }
}

function colorForCategory(value, categories) {
  var idx = 0;
  for (var i = 0; i < categories.length; i++) {
    if (String(categories[i]) === String(value)) { idx = i; break; }
  }
  return PALETTE[idx % PALETTE.length];
}

function chartGeom(def) {
  return {
    w: def.width, h: def.height,
    pl: 54, pr: 18, pt: 32, pb: 40
  };
}

function scaleLinear(domainMin, domainMax, rangeMin, rangeMax) {
  var span = domainMax - domainMin;
  if (!isFiniteNumber(span) || span === 0) { span = 1; }
  return function (v) {
    return rangeMin + ((v - domainMin) / span) * (rangeMax - rangeMin);
  };
}

function paddedExtent(ext, padFraction) {
  var span = ext.max - ext.min;
  if (!isFiniteNumber(span) || span === 0) { span = 1; }
  var pad = span * (padFraction === undefined ? 0.05 : padFraction);
  return { min: ext.min - pad, max: ext.max + pad };
}

function drawFrame(ctx, g, def, xExt, yExt) {
  var plotW = g.w - g.pl - g.pr;
  var plotH = g.h - g.pt - g.pb;
  var sx = scaleLinear(xExt.min, xExt.max, g.pl, g.pl + plotW);
  var sy = scaleLinear(yExt.min, yExt.max, g.pt + plotH, g.pt);
  ctx.fillStyle = '#ffffff';
  if (ctx.fillRect) { ctx.fillRect(0, 0, g.w, g.h); }
  ctx.font = '11px system-ui, sans-serif';
  ctx.strokeStyle = GRID_COLOR;
  ctx.fillStyle = TEXT_COLOR;
  ctx.lineWidth = 1;
  var i;
  var tick;
  var px;
  var py;
  ctx.textAlign = 'center';
  for (i = 0; i <= 4; i++) {
    tick = xExt.min + ((xExt.max - xExt.min) * i) / 4;
    px = sx(tick);
    if (ctx.beginPath) { ctx.beginPath(); }
    if (ctx.moveTo) { ctx.moveTo(px, g.pt); }
    if (ctx.lineTo) { ctx.lineTo(px, g.pt + plotH); }
    if (ctx.stroke) { ctx.stroke(); }
    if (ctx.fillText) { ctx.fillText(formatTick(tick), px, g.pt + plotH + 16); }
  }
  ctx.textAlign = 'right';
  for (i = 0; i <= 4; i++) {
    tick = yExt.min + ((yExt.max - yExt.min) * i) / 4;
    py = sy(tick);
    if (ctx.beginPath) { ctx.beginPath(); }
    if (ctx.moveTo) { ctx.moveTo(g.pl, py); }
    if (ctx.lineTo) { ctx.lineTo(g.pl + plotW, py); }
    if (ctx.stroke) { ctx.stroke(); }
    if (ctx.fillText) { ctx.fillText(formatTick(tick), g.pl - 6, py + 4); }
  }
  ctx.strokeStyle = AXIS_COLOR;
  if (ctx.beginPath) { ctx.beginPath(); }
  if (ctx.moveTo) { ctx.moveTo(g.pl, g.pt); }
  if (ctx.lineTo) { ctx.lineTo(g.pl, g.pt + plotH); }
  if (ctx.lineTo) { ctx.lineTo(g.pl + plotW, g.pt + plotH); }
  if (ctx.stroke) { ctx.stroke(); }
  ctx.fillStyle = TEXT_COLOR;
  ctx.textAlign = 'center';
  if (ctx.fillText) { ctx.fillText(def.xField, g.pl + plotW / 2, g.h - 6); }
  ctx.textAlign = 'left';
  if (ctx.fillText) { ctx.fillText(def.yField, g.pl, 14); }
  if (def.title && ctx.fillText) {
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(def.title, g.w / 2, 16);
    ctx.font = '11px system-ui, sans-serif';
  }
  return { sx: sx, sy: sy, plotW: plotW, plotH: plotH, left: g.pl, top: g.pt };
}

function drawLegend(ctx, g, def, categories) {
  if (!def.catField || !categories || categories.length === 0) { return; }
  ctx.font = '11px system-ui, sans-serif';
  ctx.textAlign = 'left';
  var x = g.pl;
  var y = g.h - 22;
  for (var i = 0; i < categories.length; i++) {
    var label = String(categories[i]);
    ctx.fillStyle = colorForCategory(categories[i], categories);
    if (ctx.fillRect) { ctx.fillRect(x, y - 8, 10, 10); }
    ctx.fillStyle = TEXT_COLOR;
    if (ctx.fillText) { ctx.fillText(label, x + 14, y + 2); }
    var w = 30 + label.length * 7;
    x += w;
    if (x > g.w - 90) { x = g.pl; y -= 14; }
  }
}

function drawEmptyNotice(ctx, g) {
  ctx.fillStyle = '#b45309';
  ctx.font = '13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  if (ctx.fillText) { ctx.fillText('No rows match the current filters', g.w / 2, g.h / 2); }
}

function drawScatter(ctx, rows, norm, def) {
  var g = chartGeom(def);
  var xExt = paddedExtent(norm.extents[def.xField] || numericExtent(norm.rows, def.xField));
  var yExt = paddedExtent(norm.extents[def.yField] || numericExtent(norm.rows, def.yField));
  var frame = drawFrame(ctx, g, def, xExt, yExt);
  if (rows.length === 0) { drawEmptyNotice(ctx, g); return; }
  var cats = def.catField ? (norm.categories[def.catField] || []) : [];
  for (var i = 0; i < rows.length; i++) {
    var xv = toNumber(rows[i][def.xField]);
    var yv = toNumber(rows[i][def.yField]);
    if (!isFiniteNumber(xv) || !isFiniteNumber(yv)) { continue; }
    ctx.fillStyle = def.catField
      ? colorForCategory(rows[i][def.catField], cats)
      : PALETTE[0];
    if (ctx.beginPath) { ctx.beginPath(); }
    if (ctx.arc) { ctx.arc(frame.sx(xv), frame.sy(yv), 3.5, 0, Math.PI * 2); }
    if (ctx.fill) { ctx.fill(); }
  }
  drawLegend(ctx, g, def, cats);
}

function aggregateBarData(rows, norm, def) {
  var cats = def.catField ? (norm.categories[def.catField] || []) : [];
  var out = [];
  var i;
  if (def.catField && cats.length > 0) {
    for (i = 0; i < cats.length; i++) {
      var subset = [];
      for (var j = 0; j < rows.length; j++) {
        if (String(rows[j][def.catField]) === String(cats[i])) { subset.push(rows[j]); }
      }
      out.push({ label: String(cats[i]), value: barValue(subset, def) });
    }
    return out;
  }
  var ext = norm.extents[def.xField] || numericExtent(norm.rows, def.xField);
  var bins = 8;
  var span = ext.max - ext.min;
  if (!isFiniteNumber(span) || span === 0) { span = 1; }
  for (i = 0; i < bins; i++) {
    var lo = ext.min + (span * i) / bins;
    var hi = ext.min + (span * (i + 1)) / bins;
    var bucket = [];
    for (var k = 0; k < rows.length; k++) {
      var xv = toNumber(rows[k][def.xField]);
      if (!isFiniteNumber(xv)) { continue; }
      var last = (i === bins - 1);
      if ((xv >= lo && xv < hi) || (last && xv === hi)) { bucket.push(rows[k]); }
    }
    out.push({ label: formatTick(lo) + '–' + formatTick(hi), value: barValue(bucket, def) });
  }
  return out;
}

function barValue(subset, def) {
  if (subset.length === 0) { return 0; }
  if (def.aggregate === 'count') { return subset.length; }
  var vals = valuesOf(subset, def.yField);
  if (vals.length === 0) { return 0; }
  var s = summarizeValues(vals);
  if (def.aggregate === 'sum') { return s.sum; }
  if (def.aggregate === 'median') { return s.median; }
  if (def.aggregate === 'min') { return s.min; }
  if (def.aggregate === 'max') { return s.max; }
  return s.mean;
}

function drawBar(ctx, rows, norm, def) {
  var g = chartGeom(def);
  var xExt = { min: 0, max: 1 };
  var yExt = norm.extents[def.yField] || numericExtent(norm.rows, def.yField);
  var data = aggregateBarData(rows, norm, def);
  var yMax = 0;
  var i;
  for (i = 0; i < data.length; i++) {
    if (isFiniteNumber(data[i].value) && data[i].value > yMax) { yMax = data[i].value; }
  }
  if (yMax <= 0) { yMax = 1; }
  yExt = { min: Math.min(0, yExt.min), max: yMax * 1.1 };
  var frame = drawFrame(ctx, g, def, xExt, yExt);
  if (rows.length === 0) { drawEmptyNotice(ctx, g); return; }
  var slot = frame.plotW / Math.max(1, data.length);
  var barW = Math.max(4, slot * 0.62);
  ctx.textAlign = 'center';
  for (i = 0; i < data.length; i++) {
    var v = data[i].value;
    if (!isFiniteNumber(v)) { v = 0; }
    var cx = frame.left + slot * i + slot / 2;
    var topY = frame.sy(v);
    var baseY = frame.sy(Math.max(0, yExt.min));
    ctx.fillStyle = PALETTE[i % PALETTE.length];
    if (ctx.fillRect) { ctx.fillRect(cx - barW / 2, topY, barW, Math.max(0, baseY - topY)); }
    ctx.fillStyle = TEXT_COLOR;
    if (ctx.fillText) { ctx.fillText(formatTick(v), cx, topY - 4); }
    if (ctx.fillText) { ctx.fillText(data[i].label, cx, frame.top + frame.plotH + 16); }
  }
}

function sortedByX(rows, xField) {
  return rows.slice().sort(function (a, b) {
    var av = toNumber(a[xField]);
    var bv = toNumber(b[xField]);
    if (!isFiniteNumber(av)) { av = 0; }
    if (!isFiniteNumber(bv)) { bv = 0; }
    return av - bv;
  });
}

function drawLine(ctx, rows, norm, def) {
  var g = chartGeom(def);
  var xExt = paddedExtent(norm.extents[def.xField] || numericExtent(norm.rows, def.xField));
  var yExt = paddedExtent(norm.extents[def.yField] || numericExtent(norm.rows, def.yField));
  var frame = drawFrame(ctx, g, def, xExt, yExt);
  if (rows.length === 0) { drawEmptyNotice(ctx, g); return; }
  var cats = def.catField ? (norm.categories[def.catField] || []) : [];
  var groups = [];
  if (def.catField && cats.length > 0) {
    for (var ci = 0; ci < cats.length; ci++) {
      var subset = [];
      for (var cj = 0; cj < rows.length; cj++) {
        if (String(rows[cj][def.catField]) === String(cats[ci])) { subset.push(rows[cj]); }
      }
      if (subset.length > 0) { groups.push({ label: cats[ci], rows: subset }); }
    }
  } else {
    groups.push({ label: null, rows: rows });
  }
  for (var gi = 0; gi < groups.length; gi++) {
    var ordered = sortedByX(groups[gi].rows, def.xField);
    ctx.strokeStyle = groups[gi].label === null
      ? PALETTE[0]
      : colorForCategory(groups[gi].label, cats);
    ctx.fillStyle = ctx.strokeStyle;
    ctx.lineWidth = 2;
    if (ctx.beginPath) { ctx.beginPath(); }
    var started = false;
    for (var i = 0; i < ordered.length; i++) {
      var xv = toNumber(ordered[i][def.xField]);
      var yv = toNumber(ordered[i][def.yField]);
      if (!isFiniteNumber(xv) || !isFiniteNumber(yv)) { continue; }
      var px = frame.sx(xv);
      var py = frame.sy(yv);
      if (!started) {
        if (ctx.moveTo) { ctx.moveTo(px, py); }
        started = true;
      } else if (ctx.lineTo) { ctx.lineTo(px, py); }
    }
    if (ctx.stroke) { ctx.stroke(); }
    ctx.lineWidth = 1;
    for (var pi = 0; pi < ordered.length; pi++) {
      var qx = toNumber(ordered[pi][def.xField]);
      var qy = toNumber(ordered[pi][def.yField]);
      if (!isFiniteNumber(qx) || !isFiniteNumber(qy)) { continue; }
      if (ctx.beginPath) { ctx.beginPath(); }
      if (ctx.arc) { ctx.arc(frame.sx(qx), frame.sy(qy), 2.5, 0, Math.PI * 2); }
      if (ctx.fill) { ctx.fill(); }
    }
  }
  drawLegend(ctx, g, def, cats);
}

function drawChart(ctx, rows, norm, def) {
  if (!ctx) { return; }
  if (def.type === 'bar') { drawBar(ctx, rows, norm, def); }
  else if (def.type === 'line') { drawLine(ctx, rows, norm, def); }
  else { drawScatter(ctx, rows, norm, def); }
}

function filterMatchesExpect(state, challenge, norm, filtered) {
  if (!challenge.filter) { return true; }
  var targetRows = challengeTargetRows(challenge, norm);
  return sameRowSet(filtered, targetRows);
}

function statLabel(challenge) {
  if (challenge.stat === 'correlation') {
    return 'correlation of ' + challenge.xField + ' and ' + challenge.yField;
  }
  if (challenge.stat === 'n') { return 'row count (n)'; }
  return challenge.stat + ' of ' + challenge.field;
}

function digitsForStat(stat) {
  return stat === 'correlation' ? 3 : 2;
}

function evaluateChallenge(challenge, ctx) {
  var norm = ctx.norm;
  var filtered = ctx.filtered;
  var stats = ctx.stats;
  var corr = ctx.correlation;
  if (challenge.type === 'custom' && challenge.check) {
    var customCtx = {
      rows: filtered, filteredRows: filtered, allRows: norm.rows,
      stats: stats, correlation: corr, state: ctx.state,
      config: ctx.config, norm: norm, challenge: challenge
    };
    var verdict;
    try { verdict = challenge.check(customCtx); } catch (e) { verdict = false; }
    if (verdict && typeof verdict === 'object') {
      return {
        status: verdict.pass ? 'pass' : 'fail',
        message: verdict.message || (verdict.pass ? 'Correct.' : 'Not yet.'),
        current: verdict.current !== undefined ? verdict.current : null,
        target: null
      };
    }
    return {
      status: verdict ? 'pass' : 'fail',
      message: verdict ? 'Correct.' : 'Not yet — adjust the filters and try again.',
      current: null, target: null
    };
  }
  var targetRows = challengeTargetRows(challenge, norm);
  var target = statValue(targetRows, norm, challenge);
  var current = statValue(filtered, norm, challenge);
  var tol = isFiniteNumber(challenge.tolerance)
    ? challenge.tolerance
    : defaultTolerance(challenge.stat, target);
  var digits = digitsForStat(challenge.stat);
  var label = statLabel(challenge);
  if (challenge.type === 'answer') {
    var typed = toNumber(ctx.answers ? ctx.answers[challenge.id] : undefined);
    if (!isFiniteNumber(typed)) {
      return {
        status: 'idle',
        message: 'Type your answer — it is checked instantly.',
        current: current, target: target
      };
    }
    var filterOkAnswer = filterMatchesExpect(ctx.state, challenge, norm, filtered);
    if (!filterOkAnswer) {
      return {
        status: 'fail',
        message: 'Not yet: apply the filter described first, then answer.',
        current: current, target: target
      };
    }
    if (isFiniteNumber(current) && Math.abs(typed - current) <= tol) {
      return {
        status: 'pass',
        message: 'Correct — ' + label + ' is ' + formatNumber(current, digits) + '.',
        current: current, target: target
      };
    }
    return {
      status: 'fail',
      message: 'Not quite. Read the live value in the statistics panel, then try again.',
      current: current, target: target
    };
  }
  var filterOk = filterMatchesExpect(ctx.state, challenge, norm, filtered);
  if (!filterOk) {
    return {
      status: 'fail',
      message: 'Not yet: apply the filter described in the question.',
      current: current, target: target
    };
  }
  if (isFiniteNumber(current) && isFiniteNumber(target) &&
      Math.abs(current - target) <= tol) {
    return {
      status: 'pass',
      message: 'Correct — ' + label + ' is ' + formatNumber(current, digits) + '.',
      current: current, target: target
    };
  }
  if (!isFiniteNumber(current)) {
    return {
      status: 'fail',
      message: 'Not yet: the current filter leaves no numeric values for ' + label + '.',
      current: current, target: target
    };
  }
  return {
    status: 'fail',
    message: 'Not yet: current ' + label + ' is ' + formatNumber(current, digits) + '.',
    current: current, target: target
  };
}

function resultForChallenge(challenge, ctx) {
  var r = evaluateChallenge(challenge, ctx);
  r.id = challenge.id;
  r.prompt = challenge.prompt;
  r.hint = challenge.hint;
  return r;
}

function mount(container, config) {
  if (!container || typeof container.appendChild !== 'function') {
    throw new TypeError('DataExplorer.mount: container element required');
  }
  if (typeof document === 'undefined' || !document ||
      typeof document.createElement !== 'function') {
    throw new TypeError('DataExplorer.mount: DOM document required');
  }
  var norm = normalizeConfig(config);
  ensureCss();
  var destroyed = false;
  var state = createInitialState(norm);
  var answers = {};
  var hintShown = {};
  var lastFiltered = [];
  var lastStats = {};
  var lastCorrelation = null;
  var lastResults = [];

  var root = makeEl('div', 'dx-root');
  setAttr(root, 'data-dx-version', VERSION);
  var header = makeEl('div', 'dx-header');
  header.appendChild(makeEl('h3', 'dx-title', norm.title));
  if (norm.subtitle) {
    header.appendChild(makeEl('p', 'dx-subtitle', norm.subtitle));
  }
  root.appendChild(header);

  var layout = makeEl('div', 'dx-layout');
  var controlsPanel = makeEl('section', 'dx-controls');
  setAttr(controlsPanel, 'aria-label', 'Data filters');
  controlsPanel.appendChild(makeEl('p', 'dx-controls-title', 'Filters'));
  var rangeRefs = {};
  var categoryRefs = {};

  function syncRangeOutputs(field) {
    var refs = rangeRefs[field];
    if (!refs) { return; }
    var range = state.ranges[field];
    if (!range) { return; }
    refs.minInput.value = String(range.min);
    refs.maxInput.value = String(range.max);
    refs.minOut.textContent = formatNumber(range.min, 2);
    refs.maxOut.textContent = formatNumber(range.max, 2);
  }

  function syncCategoryButtons(field) {
    var refs = categoryRefs[field];
    if (!refs) { return; }
    var selected = state.categories[field] || [];
    for (var i = 0; i < refs.length; i++) {
      var on = false;
      for (var j = 0; j < selected.length; j++) {
        if (String(selected[j]) === String(refs[i].value)) { on = true; break; }
      }
      refs[i].button.className = on ? 'dx-toggle dx-on' : 'dx-toggle';
      setAttr(refs[i].button, 'aria-pressed', on ? 'true' : 'false');
    }
  }

  function syncControls() {
    var f;
    for (f in rangeRefs) {
      if (Object.prototype.hasOwnProperty.call(rangeRefs, f)) { syncRangeOutputs(f); }
    }
    for (f in categoryRefs) {
      if (Object.prototype.hasOwnProperty.call(categoryRefs, f)) { syncCategoryButtons(f); }
    }
  }

  function buildRangeControl(def) {
    var block = makeEl('div', 'dx-control');
    block.appendChild(makeEl('div', 'dx-control-label', def.label));
    var ext = norm.extents[def.field] || numericExtent(norm.rows, def.field);
    var span = ext.max - ext.min;
    var step = span > 0 ? span / 100 : 1;
    var minRow = makeEl('div', 'dx-range-row');
    var minLabel = makeEl('span', null, 'Min');
    var minInput = makeEl('input');
    minInput.type = 'range';
    setAttr(minInput, 'min', ext.min);
    setAttr(minInput, 'max', ext.max);
    setAttr(minInput, 'step', step);
    setAttr(minInput, 'aria-label', def.label + ' minimum');
    minInput.value = String(ext.min);
    var minOut = makeEl('output', 'dx-range-out', formatNumber(ext.min, 2));
    minRow.appendChild(minLabel);
    minRow.appendChild(minInput);
    minRow.appendChild(minOut);
    block.appendChild(minRow);
    var maxRow = makeEl('div', 'dx-range-row');
    var maxLabel = makeEl('span', null, 'Max');
    var maxInput = makeEl('input');
    maxInput.type = 'range';
    setAttr(maxInput, 'min', ext.min);
    setAttr(maxInput, 'max', ext.max);
    setAttr(maxInput, 'step', step);
    setAttr(maxInput, 'aria-label', def.label + ' maximum');
    maxInput.value = String(ext.max);
    var maxOut = makeEl('output', 'dx-range-out', formatNumber(ext.max, 2));
    maxRow.appendChild(maxLabel);
    maxRow.appendChild(maxInput);
    maxRow.appendChild(maxOut);
    block.appendChild(maxRow);
    rangeRefs[def.field] = {
      minInput: minInput, maxInput: maxInput,
      minOut: minOut, maxOut: maxOut
    };
    on(minInput, 'input', function () {
      var v = toNumber(minInput.value);
      if (isFiniteNumber(v)) { setRange(def.field, v, state.ranges[def.field].max); }
    });
    on(maxInput, 'input', function () {
      var v2 = toNumber(maxInput.value);
      if (isFiniteNumber(v2)) { setRange(def.field, state.ranges[def.field].min, v2); }
    });
    on(minInput, 'change', function () {
      var v = toNumber(minInput.value);
      if (isFiniteNumber(v)) { setRange(def.field, v, state.ranges[def.field].max); }
    });
    on(maxInput, 'change', function () {
      var v2 = toNumber(maxInput.value);
      if (isFiniteNumber(v2)) { setRange(def.field, state.ranges[def.field].min, v2); }
    });
    return block;
  }

  function buildCategoryControl(def) {
    var block = makeEl('div', 'dx-control');
    block.appendChild(makeEl('div', 'dx-control-label', def.label));
    var row = makeEl('div', 'dx-cat-row');
    var values = norm.categories[def.field] || distinctValues(norm.rows, def.field);
    var refs = [];
    for (var i = 0; i < values.length; i++) {
      (function (value) {
        var btn = makeEl('button', 'dx-toggle dx-on', String(value));
        btn.type = 'button';
        setAttr(btn, 'aria-pressed', 'true');
        setAttr(btn, 'data-value', String(value));
        on(btn, 'click', function () { toggleCategory(def.field, value); });
        refs.push({ value: value, button: btn });
        row.appendChild(btn);
      })(values[i]);
    }
    categoryRefs[def.field] = refs;
    block.appendChild(row);
    return block;
  }

  for (var fi = 0; fi < norm.filters.length; fi++) {
    if (norm.filters[fi].kind === 'range') {
      controlsPanel.appendChild(buildRangeControl(norm.filters[fi]));
    } else {
      controlsPanel.appendChild(buildCategoryControl(norm.filters[fi]));
    }
  }
  var resetButton = makeEl('button', 'dx-btn dx-ghost dx-reset', 'Reset filters');
  resetButton.type = 'button';
  on(resetButton, 'click', function () { resetFilters(); });
  controlsPanel.appendChild(resetButton);
  var countEl = makeEl('div', 'dx-count', '');
  setAttr(countEl, 'aria-live', 'polite');
  controlsPanel.appendChild(countEl);
  layout.appendChild(controlsPanel);

  var main = makeEl('div', 'dx-main');
  var chartsWrap = makeEl('div', 'dx-charts');
  var chartRefs = [];
  for (var ci2 = 0; ci2 < norm.charts.length; ci2++) {
    var cdef = norm.charts[ci2];
    var card = makeEl('div', 'dx-chart-card');
    var ctitle = cdef.title || (cdef.yField + ' by ' + cdef.xField);
    card.appendChild(makeEl('p', 'dx-chart-title', ctitle));
    var canvas = makeEl('canvas');
    canvas.width = cdef.width;
    canvas.height = cdef.height;
    setAttr(canvas, 'width', cdef.width);
    setAttr(canvas, 'height', cdef.height);
    setAttr(canvas, 'aria-label', ctitle);
    card.appendChild(canvas);
    chartsWrap.appendChild(card);
    var ctx2 = null;
    try {
      ctx2 = typeof canvas.getContext === 'function' ? canvas.getContext('2d') : null;
    } catch (e2) { ctx2 = null; }
    chartRefs.push({ def: cdef, canvas: canvas, ctx: ctx2, card: card });
  }
  main.appendChild(chartsWrap);

  var statsPanel = makeEl('section', 'dx-stats');
  statsPanel.appendChild(makeEl('p', 'dx-panel-title', 'Live statistics'));
  var statsBody = makeEl('div', 'dx-stats-body');
  statsPanel.appendChild(statsBody);
  main.appendChild(statsPanel);

  var challengeRefs = [];
  var challengesPanel = null;
  if (norm.challenges.length > 0) {
    challengesPanel = makeEl('section', 'dx-challenges');
    challengesPanel.appendChild(makeEl('p', 'dx-panel-title', 'Challenges'));
    for (var hi2 = 0; hi2 < norm.challenges.length; hi2++) {
      challengeRefs.push(buildChallengeCard(norm.challenges[hi2], hi2));
    }
    main.appendChild(challengesPanel);
  }
  layout.appendChild(main);
  root.appendChild(layout);
  container.appendChild(root);

  function buildChallengeCard(challenge, index) {
    var cardEl = makeEl('div', 'dx-challenge dx-idle');
    cardEl.appendChild(makeEl('p', 'dx-challenge-prompt', challenge.prompt));
    var answerInput = null;
    if (challenge.type === 'answer') {
      var rowEl = makeEl('div', 'dx-answer-row');
      rowEl.appendChild(makeEl('label', null, 'Your answer:'));
      answerInput = makeEl('input', 'dx-answer-input');
      answerInput.type = 'text';
      setAttr(answerInput, 'inputmode', 'decimal');
      setAttr(answerInput, 'aria-label', 'Challenge answer');
      (function (input, ch) {
        on(input, 'input', function () {
          answers[ch.id] = input.value;
          checkChallenges();
        });
        on(input, 'change', function () {
          answers[ch.id] = input.value;
          checkChallenges();
        });
      })(answerInput, challenge);
      rowEl.appendChild(answerInput);
      cardEl.appendChild(rowEl);
    }
    var actions = makeEl('div', 'dx-challenge-actions');
    var hintBtn = makeEl('button', 'dx-btn dx-ghost', 'Show hint');
    hintBtn.type = 'button';
    var hintEl = makeEl('p', 'dx-hint', challenge.hint || 'No hint available.');
    hintEl.style.display = 'none';
    (function (btn, hintNode, ch, idx) {
      on(btn, 'click', function () {
        hintShown[ch.id] = !hintShown[ch.id];
        hintNode.style.display = hintShown[ch.id] ? '' : 'none';
        btn.textContent = hintShown[ch.id] ? 'Hide hint' : 'Show hint';
      });
      void idx;
    })(hintBtn, hintEl, challenge, index);
    actions.appendChild(hintBtn);
    if (challenge.filter) {
      var applyBtn = makeEl('button', 'dx-btn dx-ghost', 'Apply suggested filter');
      applyBtn.type = 'button';
      (function (idx2) {
        on(applyBtn, 'click', function () { applyChallengeFilter(idx2); });
      })(index);
      actions.appendChild(applyBtn);
    }
    cardEl.appendChild(actions);
    cardEl.appendChild(hintEl);
    var feedback = makeEl('p', 'dx-feedback dx-idle', '');
    setAttr(feedback, 'aria-live', 'polite');
    cardEl.appendChild(feedback);
    if (challengesPanel) { challengesPanel.appendChild(cardEl); }
    return {
      challenge: challenge, index: index, card: cardEl,
      feedback: feedback, hintEl: hintEl, hintButton: hintBtn,
      answerInput: answerInput
    };
  }

  function renderStats(filtered) {
    lastStats = computeStats(filtered, norm.statsFields);
    lastCorrelation = pearsonCorrelation(filtered, norm.xField, norm.yField);
    clearEl(statsBody);
    if (filtered.length === 0) {
      statsBody.appendChild(makeEl('div', 'dx-empty',
        'No rows match the current filters. Widen a range or re-enable a category.'));
      return;
    }
    var head = makeEl('div', 'dx-stat-head');
    var heads = ['Field', 'n', 'Mean', 'Min', 'Max', 'Median'];
    for (var h = 0; h < heads.length; h++) {
      head.appendChild(makeEl('span', null, heads[h]));
    }
    statsBody.appendChild(head);
    for (var i = 0; i < norm.statsFields.length; i++) {
      var field = norm.statsFields[i];
      var s = lastStats[field];
      var row = makeEl('div', 'dx-stat-row');
      row.appendChild(makeEl('span', null, field));
      row.appendChild(makeEl('span', null, String(s.n)));
      row.appendChild(makeEl('span', null, formatNumber(s.mean, 2)));
      row.appendChild(makeEl('span', null, formatNumber(s.min, 2)));
      row.appendChild(makeEl('span', null, formatNumber(s.max, 2)));
      row.appendChild(makeEl('span', null, formatNumber(s.median, 2)));
      statsBody.appendChild(row);
    }
    var corrText = 'Correlation (' + norm.xField + ', ' + norm.yField + '): ' +
      (lastCorrelation === null ? '—' : formatNumber(lastCorrelation, 3));
    statsBody.appendChild(makeEl('div', 'dx-stat-corr', corrText));
  }

  function challengeContext() {
    return {
      norm: norm, state: state, filtered: lastFiltered,
      stats: lastStats, correlation: lastCorrelation,
      answers: answers, config: config
    };
  }

  function checkChallenges() {
    if (destroyed) { return lastResults; }
    var ctx = challengeContext();
    lastResults = [];
    for (var i = 0; i < norm.challenges.length; i++) {
      var result = resultForChallenge(norm.challenges[i], ctx);
      lastResults.push(result);
      var ref = challengeRefs[i];
      if (ref) {
        ref.feedback.textContent = result.message;
        ref.feedback.className = 'dx-feedback dx-' + result.status;
        ref.card.className = 'dx-challenge dx-' + result.status;
      }
    }
    return lastResults;
  }

  function refresh() {
    if (destroyed) { return; }
    lastFiltered = applyFilters(norm.rows, state);
    for (var i = 0; i < chartRefs.length; i++) {
      if (chartRefs[i].ctx) {
        if (chartRefs[i].ctx.clearRect) {
          chartRefs[i].ctx.clearRect(0, 0, chartRefs[i].def.width, chartRefs[i].def.height);
        }
        drawChart(chartRefs[i].ctx, lastFiltered, norm, chartRefs[i].def);
      }
    }
    renderStats(lastFiltered);
    countEl.textContent = 'Showing ' + lastFiltered.length + ' of ' + norm.rows.length + ' rows';
    checkChallenges();
  }

  function getRange(field) {
    var r = state.ranges[field];
    if (!r) { return null; }
    return { min: r.min, max: r.max };
  }

  function setRange(field, minValue, maxValue) {
    if (destroyed) { return getRange(field); }
    var ext = norm.extents[field] || numericExtent(norm.rows, field);
    var lo = toNumber(minValue);
    var hi = toNumber(maxValue);
    if (!isFiniteNumber(lo)) { lo = ext.min; }
    if (!isFiniteNumber(hi)) { hi = ext.max; }
    lo = clamp(lo, ext.min, ext.max);
    hi = clamp(hi, ext.min, ext.max);
    if (lo > hi) { var tmp = lo; lo = hi; hi = tmp; }
    state.ranges[field] = { min: lo, max: hi };
    syncRangeOutputs(field);
    refresh();
    return getRange(field);
  }

  function toggleCategory(field, value) {
    if (destroyed) { return (state.categories[field] || []).slice(); }
    var list = (state.categories[field] || []).slice();
    var idx = -1;
    for (var i = 0; i < list.length; i++) {
      if (String(list[i]) === String(value)) { idx = i; break; }
    }
    if (idx >= 0) { list.splice(idx, 1); } else { list.push(value); }
    state.categories[field] = list;
    syncCategoryButtons(field);
    refresh();
    return list.slice();
  }

  function setCategories(field, values) {
    if (destroyed) { return (state.categories[field] || []).slice(); }
    var list = Array.isArray(values) ? values.slice() : [values];
    state.categories[field] = list;
    syncCategoryButtons(field);
    refresh();
    return list.slice();
  }

  function resetFilters() {
    if (destroyed) { return; }
    state = createInitialState(norm);
    for (var id in answers) {
      if (Object.prototype.hasOwnProperty.call(answers, id)) { answers[id] = ''; }
    }
    for (var ri = 0; ri < challengeRefs.length; ri++) {
      if (challengeRefs[ri].answerInput) {
        challengeRefs[ri].answerInput.value = '';
      }
    }
    syncControls();
    refresh();
  }

  function applyChallengeFilter(index) {
    var challenge = norm.challenges[index];
    if (!challenge || !challenge.filter) { return null; }
    state = expectToState(challenge.filter, norm);
    syncControls();
    refresh();
    return cloneState(state);
  }

  function setAnswer(index, value) {
    var challenge = norm.challenges[index];
    if (!challenge) { return null; }
    answers[challenge.id] = (value === undefined || value === null) ? '' : String(value);
    var ref = challengeRefs[index];
    if (ref && ref.answerInput) { ref.answerInput.value = answers[challenge.id]; }
    checkChallenges();
    return lastResults[index] || null;
  }

  function destroy() {
    if (destroyed) { return; }
    destroyed = true;
    try {
      if (container && typeof container.removeChild === 'function') {
        container.removeChild(root);
      }
    } catch (e) { /* already detached */ }
  }

  var instance = {
    version: VERSION,
    el: container,
    root: root,
    config: config,
    normalized: norm,
    charts: chartRefs,
    challenges: norm.challenges,
    controls: { ranges: rangeRefs, categories: categoryRefs },
    refresh: refresh,
    destroy: destroy,
    isDestroyed: function () { return destroyed; },
    getState: function () { return cloneState(state); },
    getFilteredRows: function () { return lastFiltered.slice(); },
    getRows: function () { return lastFiltered.slice(); },
    getStats: function () {
      var out = {};
      for (var f in lastStats) {
        if (Object.prototype.hasOwnProperty.call(lastStats, f)) {
          var s = lastStats[f];
          out[f] = {
            n: s.n, mean: s.mean, min: s.min, max: s.max,
            median: s.median, sum: s.sum, stdev: s.stdev
          };
        }
      }
      return out;
    },
    getCorrelation: function () { return lastCorrelation; },
    getRange: getRange,
    setRange: setRange,
    toggleCategory: toggleCategory,
    setCategories: setCategories,
    getCategories: function (field) {
      return (state.categories[field] || []).slice();
    },
    reset: resetFilters,
    resetFilters: resetFilters,
    applyChallengeFilter: applyChallengeFilter,
    setAnswer: setAnswer,
    checkChallenges: function () {
      return checkChallenges().map(function (r) {
        return {
          id: r.id, status: r.status, message: r.message,
          current: r.current, target: r.target,
          prompt: r.prompt, hint: r.hint
        };
      });
    }
  };

  syncControls();
  refresh();
  return instance;
}

var api = { mount: mount, version: VERSION };
Object.defineProperty(api, '_internals', {
  value: {
    computeStats: computeStats,
    summarizeValues: summarizeValues,
    pearsonCorrelation: pearsonCorrelation,
    correlationOf: correlationOf,
    applyFilters: applyFilters,
    createInitialState: createInitialState,
    normalizeConfig: normalizeConfig,
    expectToState: expectToState,
    distinctValues: distinctValues,
    numericExtent: numericExtent,
    valuesOf: valuesOf
  },
  enumerable: false
});
global.DataExplorer = api;
if (typeof module !== 'undefined' && module.exports) {
  module.exports = api;
}
})(typeof window !== 'undefined' ? window : globalThis);
