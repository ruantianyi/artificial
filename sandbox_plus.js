/* Anthocyan AI 8.1 - Sandbox Plus: numeric + text upgrades for #tab-sandbox.
 * Plain script, vanilla JS, no dependencies, file:// safe.
 * Wraps (never replaces) the page originals trainRegressionMetrics,
 * computeLinearRegression, trainMarkovText and synthesizeMarkovSentence,
 * so all original behavior still runs before the extras update. */
'use strict';
(function () {
  var VERSION = '8.1.0';
  var AI_RETRY_MS = 5000;
  var AI_POLL_MS = 200;
  var SUMMARY_CAP = 1500;
  var KMEANS_ITERS = 50;
  var CLUSTER_COLORS = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#06b6d4'];

  var state = {
    lastRawText: '',
    markovOrder: 2,
    temperature: 1.0,
    clusterView: false,
    clusterK: 3
  };

  /* ---------- tiny helpers ---------- */
  function $(id) {
    try { return document.getElementById(id); } catch (e) { return null; }
  }
  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function fmt(n, digits) {
    if (typeof n !== 'number' || !isFinite(n)) return 'n/a';
    return n.toFixed(digits === undefined ? 4 : digits);
  }
  function toast(msg) {
    try {
      if (typeof window !== 'undefined' && typeof window.showToast === 'function') {
        window.showToast(msg); return;
      }
    } catch (e) { /* fall through */ }
    try {
      if (typeof showToast === 'function') showToast(msg);
    } catch (e2) { /* page without toasts */ }
  }
  function persist() {
    try {
      if (typeof window !== 'undefined' && typeof window.saveState === 'function') window.saveState();
    } catch (e) { /* ignore */ }
  }

  /* The page declares `let regressionDataset` / `let trainedMarkovChain` at
   * top level, so they are readable by bare name from any later classic
   * script (but are NOT window properties). Every access stays guarded. */
  function getDataset() {
    try {
      if (typeof regressionDataset !== 'undefined' && regressionDataset && regressionDataset.length !== undefined) {
        var out = [];
        for (var i = 0; i < regressionDataset.length; i++) {
          var p = regressionDataset[i];
          if (p && isFinite(p.x) && isFinite(p.y)) out.push({ x: Number(p.x), y: Number(p.y) });
        }
        return out;
      }
    } catch (e) { /* page without numeric sandbox */ }
    return [];
  }
  function getChain() {
    try {
      if (typeof trainedMarkovChain !== 'undefined' && trainedMarkovChain) return trainedMarkovChain;
    } catch (e) { /* ignore */ }
    return null;
  }
  function setChain(chain) {
    try {
      if (typeof trainedMarkovChain === 'undefined') return false;
      trainedMarkovChain = chain;
      return true;
    } catch (e) { return false; }
  }
  function lastFit() {
    var m = 0, c = 0;
    try {
      if (typeof window.lastSlope === 'number' && isFinite(window.lastSlope)) m = window.lastSlope;
      if (typeof window.lastIntercept === 'number' && isFinite(window.lastIntercept)) c = window.lastIntercept;
    } catch (e) { /* ignore */ }
    return { slope: m, intercept: c };
  }

  /* ---------- statistics ---------- */
  function mean(a) {
    var s = 0;
    for (var i = 0; i < a.length; i++) s += a[i];
    return a.length ? s / a.length : NaN;
  }
  function median(a) {
    if (!a.length) return NaN;
    var s = a.slice().sort(function (x, y) { return x - y; });
    var m = Math.floor(s.length / 2);
    return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
  }
  function sd(a, m) {
    if (!a.length) return NaN;
    var s = 0;
    for (var i = 0; i < a.length; i++) s += (a[i] - m) * (a[i] - m);
    return Math.sqrt(s / a.length);
  }
  function colStats(vals) {
    var mn = Infinity, mx = -Infinity;
    for (var i = 0; i < vals.length; i++) {
      if (vals[i] < mn) mn = vals[i];
      if (vals[i] > mx) mx = vals[i];
    }
    var m = mean(vals);
    return { n: vals.length, min: mn, max: mx, mean: m, median: median(vals), sd: sd(vals, m) };
  }
  function pearson(xs, ys) {
    var n = xs.length;
    if (!n) return NaN;
    var mx = mean(xs), my = mean(ys), cov = 0, vx = 0, vy = 0;
    for (var i = 0; i < n; i++) {
      cov += (xs[i] - mx) * (ys[i] - my);
      vx += (xs[i] - mx) * (xs[i] - mx);
      vy += (ys[i] - my) * (ys[i] - my);
    }
    if (vx <= 0 || vy <= 0) return 0;
    return cov / Math.sqrt(vx * vy);
  }
  function linearFit(pts) {
    var n = pts.length, sx = 0, sy = 0, sxy = 0, sxx = 0, syy = 0, i;
    for (i = 0; i < n; i++) {
      sx += pts[i].x; sy += pts[i].y;
      sxy += pts[i].x * pts[i].y; sxx += pts[i].x * pts[i].x; syy += pts[i].y * pts[i].y;
    }
    var denom = n * sxx - sx * sx;
    var slope = denom !== 0 ? (n * sxy - sx * sy) / denom : 0;
    var intercept = n ? (sy - slope * sx) / n : 0;
    var rDen = Math.sqrt((n * sxx - sx * sx) * (n * syy - sy * sy));
    var r = rDen !== 0 ? (n * sxy - sx * sy) / rDen : 0;
    var my = n ? sy / n : 0, ssRes = 0, ssTot = 0;
    for (i = 0; i < n; i++) {
      var pr = slope * pts[i].x + intercept;
      ssRes += (pts[i].y - pr) * (pts[i].y - pr);
      ssTot += (pts[i].y - my) * (pts[i].y - my);
    }
    return {
      n: n, slope: slope, intercept: intercept, r: r,
      r2: ssTot > 0 ? 1 - ssRes / ssTot : NaN,
      rmse: n ? Math.sqrt(ssRes / n) : NaN
    };
  }
  function splitEval(pts) {
    if (pts.length < 5) return null;
    var sh = pts.slice(), i, j, t;
    for (i = sh.length - 1; i > 0; i--) {
      j = Math.floor(Math.random() * (i + 1));
      t = sh[i]; sh[i] = sh[j]; sh[j] = t;
    }
    var cut = Math.floor(sh.length * 0.8);
    if (cut < 1) cut = 1;
    if (cut >= sh.length) cut = sh.length - 1;
    var fit = linearFit(sh.slice(0, cut));
    var test = sh.slice(cut), tm = 0, k;
    for (k = 0; k < test.length; k++) tm += test[k].y;
    tm /= test.length;
    var ssRes = 0, ssTot = 0;
    for (k = 0; k < test.length; k++) {
      var pr = fit.slope * test[k].x + fit.intercept;
      ssRes += (test[k].y - pr) * (test[k].y - pr);
      ssTot += (test[k].y - tm) * (test[k].y - tm);
    }
    return {
      trainN: cut, testN: test.length,
      testRMSE: Math.sqrt(ssRes / test.length),
      testR2: ssTot > 0 ? 1 - ssRes / ssTot : NaN
    };
  }

  /* ---------- profiler + quality rendering ---------- */
  function statRow(label, sx, sy) {
    return '<tr class="border-t border-slate-200 dark:border-slate-800">' +
      '<td class="py-1 pr-2 text-slate-700 dark:text-slate-300">' + label + '</td>' +
      '<td class="py-1 pr-2 text-right font-mono text-slate-800 dark:text-slate-100">' + fmt(sx) + '</td>' +
      '<td class="py-1 text-right font-mono text-slate-800 dark:text-slate-100">' + fmt(sy) + '</td></tr>';
  }
  function renderProfiler() {
    var box = $('sp-profiler');
    if (!box) return;
    var ds = getDataset();
    if (ds.length < 2) {
      box.innerHTML = '<p class="text-xs text-slate-500 dark:text-slate-400 italic">' +
        'Train numeric data (upload a .csv/.json or inject the sample set) to see the profile.</p>';
      return;
    }
    var xs = [], ys = [], i;
    for (i = 0; i < ds.length; i++) { xs.push(ds[i].x); ys.push(ds[i].y); }
    var sx = colStats(xs), sy = colStats(ys);
    var fit = linearFit(ds);
    var split = splitEval(ds);
    var h = '<table class="w-full text-xs border-collapse">' +
      '<thead><tr class="text-left">' +
      '<th class="pb-1 font-semibold text-slate-500 dark:text-slate-400">stat (n=' + ds.length + ')</th>' +
      '<th class="pb-1 text-right font-semibold text-slate-500 dark:text-slate-400">x</th>' +
      '<th class="pb-1 text-right font-semibold text-slate-500 dark:text-slate-400">y</th>' +
      '</tr></thead><tbody>' +
      statRow('min', sx.min, sy.min) + statRow('max', sx.max, sy.max) +
      statRow('mean', sx.mean, sy.mean) + statRow('median', sx.median, sy.median) +
      statRow('sd', sx.sd, sy.sd) + '</tbody></table>' +
      '<div class="mt-2 space-y-1 text-xs font-mono">' +
      '<div class="flex justify-between"><span class="text-slate-700 dark:text-slate-300">Pearson r:</span>' +
      '<span class="text-slate-800 dark:text-white">' + fmt(fit.r) + '</span></div>' +
      '<div class="flex justify-between"><span class="text-slate-700 dark:text-slate-300">R-squared:</span>' +
      '<span class="text-slate-800 dark:text-white">' + fmt(fit.r2) + '</span></div>' +
      '<div class="flex justify-between"><span class="text-slate-700 dark:text-slate-300">RMSE (full fit):</span>' +
      '<span class="text-slate-800 dark:text-white">' + fmt(fit.rmse) + '</span></div>';
    if (split) {
      h += '<div class="flex justify-between"><span class="text-slate-700 dark:text-slate-300">80/20 split (train ' +
        split.trainN + ' / test ' + split.testN + ') test RMSE:</span>' +
        '<span class="text-emerald-600 dark:text-emerald-400 font-bold">' + fmt(split.testRMSE) + '</span></div>' +
        '<div class="flex justify-between"><span class="text-slate-700 dark:text-slate-300">80/20 split test R2:</span>' +
        '<span class="text-emerald-600 dark:text-emerald-400 font-bold">' + fmt(split.testR2) + '</span></div>';
    } else {
      h += '<p class="text-slate-500 dark:text-slate-400 italic font-sans">Need 5+ points for the 80/20 train/test split.</p>';
    }
    box.innerHTML = h + '</div>';
  }

  /* ---------- predictions CSV ---------- */
  function downloadCSV() {
    var ds = getDataset();
    if (!ds.length) { toast('No numeric data to export yet.'); return; }
    var f = lastFit();
    var lines = ['x,y_actual,y_pred_linear'];
    for (var i = 0; i < ds.length; i++) {
      lines.push(ds[i].x + ',' + ds[i].y + ',' + (f.slope * ds[i].x + f.intercept));
    }
    try {
      var blob = new Blob([lines.join('\n')], { type: 'text/csv' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'sandbox_predictions.csv';
      document.body.appendChild(a);
      a.click();
      setTimeout(function () {
        try { URL.revokeObjectURL(a.href); } catch (e) { /* ignore */ }
        try { a.remove(); } catch (e2) { /* ignore */ }
      }, 600);
      toast('Predictions CSV downloaded (' + ds.length + ' rows).');
    } catch (e) {
      toast('CSV download failed in this browser.');
    }
  }

  /* ---------- k-means (k-means++ init, 50 iters) ---------- */
  function dist2(a, b) {
    var dx = a.x - b.x, dy = a.y - b.y;
    return dx * dx + dy * dy;
  }
  function kmeans(pts, k) {
    k = Math.max(2, Math.min(k, pts.length, CLUSTER_COLORS.length));
    var centroids = [pts[Math.floor(Math.random() * pts.length)]];
    while (centroids.length < k) {
      var d2 = [], sum = 0, i, c;
      for (i = 0; i < pts.length; i++) {
        var best = Infinity;
        for (c = 0; c < centroids.length; c++) {
          var d = dist2(pts[i], centroids[c]);
          if (d < best) best = d;
        }
        d2.push(best); sum += best;
      }
      var pick = Math.random() * sum, acc = 0, chosen = pts.length - 1;
      for (i = 0; i < pts.length; i++) {
        acc += d2[i];
        if (acc >= pick) { chosen = i; break; }
      }
      centroids.push(pts[chosen]);
    }
    centroids = centroids.map(function (p) { return { x: p.x, y: p.y }; });
    var assign = [], it, i, c;
    for (i = 0; i < pts.length; i++) assign.push(0);
    for (it = 0; it < KMEANS_ITERS; it++) {
      var moved = false;
      for (i = 0; i < pts.length; i++) {
        var bi = 0, bd = dist2(pts[i], centroids[0]);
        for (c = 1; c < k; c++) {
          var d = dist2(pts[i], centroids[c]);
          if (d < bd) { bd = d; bi = c; }
        }
        if (assign[i] !== bi) { assign[i] = bi; moved = true; }
      }
      var sx = [], sy = [], cnt = [];
      for (c = 0; c < k; c++) { sx.push(0); sy.push(0); cnt.push(0); }
      for (i = 0; i < pts.length; i++) {
        sx[assign[i]] += pts[i].x; sy[assign[i]] += pts[i].y; cnt[assign[i]]++;
      }
      for (c = 0; c < k; c++) {
        if (cnt[c] > 0) {
          centroids[c].x = sx[c] / cnt[c];
          centroids[c].y = sy[c] / cnt[c];
        } else {
          centroids[c] = { x: pts[Math.floor(Math.random() * pts.length)].x, y: pts[Math.floor(Math.random() * pts.length)].y };
        }
      }
      if (!moved) break;
    }
    return { assign: assign, centroids: centroids, k: k };
  }
  function drawClusters() {
    var canvas = $('regression-canvas');
    if (!canvas) return;
    var ds = getDataset();
    if (ds.length < 2) return;
    var res = kmeans(ds, state.clusterK);
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = 400;
    canvas.height = 220;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, i;
    for (i = 0; i < ds.length; i++) {
      if (ds[i].x < minX) minX = ds[i].x;
      if (ds[i].x > maxX) maxX = ds[i].x;
      if (ds[i].y < minY) minY = ds[i].y;
      if (ds[i].y > maxY) maxY = ds[i].y;
    }
    if (minX === maxX) { minX -= 5; maxX += 5; }
    if (minY === maxY) { minY -= 5; maxY += 5; }
    var pad = 30;
    function mapX(v) { return pad + ((v - minX) / (maxX - minX)) * (canvas.width - 2 * pad); }
    function mapY(v) { return canvas.height - pad - ((v - minY) / (maxY - minY)) * (canvas.height - 2 * pad); }
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, pad);
    ctx.lineTo(pad, canvas.height - pad);
    ctx.lineTo(canvas.width - pad, canvas.height - pad);
    ctx.stroke();
    for (i = 0; i < ds.length; i++) {
      ctx.fillStyle = CLUSTER_COLORS[res.assign[i] % CLUSTER_COLORS.length];
      ctx.beginPath();
      ctx.arc(mapX(ds[i].x), mapY(ds[i].y), 4, 0, Math.PI * 2);
      ctx.fill();
    }
    for (var c = 0; c < res.k; c++) {
      var cx = mapX(res.centroids[c].x), cy = mapY(res.centroids[c].y);
      ctx.fillStyle = CLUSTER_COLORS[c % CLUSTER_COLORS.length];
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(cx - 4, cy); ctx.lineTo(cx + 4, cy);
      ctx.moveTo(cx, cy - 4); ctx.lineTo(cx, cy + 4);
      ctx.stroke();
    }
    ctx.font = '10px monospace';
    for (c = 0; c < res.k; c++) {
      ctx.fillStyle = CLUSTER_COLORS[c % CLUSTER_COLORS.length];
      ctx.fillRect(canvas.width - pad - 34, 10 + c * 14, 9, 9);
      ctx.fillStyle = '#64748b';
      ctx.fillText('C' + (c + 1), canvas.width - pad - 22, 18 + c * 14);
    }
  }
  function restoreTrendline() {
    try {
      if (typeof window.drawRegressionPlot === 'function') {
        var f = lastFit();
        window.drawRegressionPlot(f.slope, f.intercept);
      }
    } catch (e) { /* ignore */ }
  }

  /* ---------- Markov text upgrades ---------- */
  function cleanWords(raw) {
    return String(raw || '')
      .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"']/g, '')
      .toLowerCase().split(/\s+/).filter(function (w) { return w.length > 0; });
  }
  function buildChain(words, order) {
    var chain = {};
    for (var i = 0; i + order < words.length; i++) {
      var key = words.slice(i, i + order).join(' ');
      var next = words[i + order];
      if (!chain[key]) chain[key] = [];
      chain[key].push(next);
    }
    return chain;
  }
  function wordFreq(words) {
    var freq = {}, i;
    for (i = 0; i < words.length; i++) freq[words[i]] = (freq[words[i]] || 0) + 1;
    var arr = [];
    for (var w in freq) {
      if (Object.prototype.hasOwnProperty.call(freq, w)) arr.push([w, freq[w]]);
    }
    arr.sort(function (a, b) { return b[1] - a[1]; });
    return arr;
  }
  /* Temperature as weighted sampling over choice frequencies: p(w)^(1/T)
   * renormalized. Low T favors frequent continuations, high T flattens. */
  function temperedPick(choices, temp) {
    var freq = {}, i;
    for (i = 0; i < choices.length; i++) freq[choices[i]] = (freq[choices[i]] || 0) + 1;
    var words = Object.keys(freq);
    var t = Math.min(1.5, Math.max(0.3, temp || 1));
    var weights = [], sum = 0;
    for (i = 0; i < words.length; i++) {
      var w = Math.pow(freq[words[i]] / choices.length, 1 / t);
      weights.push(w); sum += w;
    }
    var r = Math.random() * sum;
    for (i = 0; i < words.length; i++) {
      r -= weights[i];
      if (r <= 0) return words[i];
    }
    return words[words.length - 1];
  }
  function prettify(words) {
    var s = words.join(' ');
    s = s.replace(/(^\s*|[.!?]\s+)([a-z])/g, function (m, p1, p2) { return p1 + p2.toUpperCase(); });
    if (s && !/[.!?]$/.test(s)) s += '.';
    return s;
  }
  /* Order-aware, temperature-aware synthesis used when order != 2 or T != 1.
   * Otherwise the wrapped original synthesizeMarkovSentence still runs. */
  function synthesizeCustom() {
    var chain = getChain();
    var keys = chain ? Object.keys(chain) : [];
    var textEl = $('markov-sample-text');
    if (!keys.length) {
      if (textEl) textEl.innerText = "No text trained. Upload a .txt file or click 'Local Text Corpus' to learn transitions!";
      return;
    }
    var order = state.markovOrder;
    var current = null;
    var seedEl = $('markov-seed');
    if (seedEl && seedEl.value && seedEl.value.trim().length > 0) {
      var seed = seedEl.value.trim().toLowerCase();
      var cands = keys.filter(function (k) { return k === seed || k.indexOf(seed + ' ') === 0; });
      if (cands.length) current = cands[Math.floor(Math.random() * cands.length)];
    }
    if (!current) current = keys[Math.floor(Math.random() * keys.length)];
    var result = current.split(' ');
    for (var i = 0; i < 40; i++) {
      var stateKey = result.slice(Math.max(0, result.length - order)).join(' ');
      var choices = chain[stateKey];
      if (!choices || !choices.length) break;
      result.push(temperedPick(choices, state.temperature));
    }
    if (textEl) textEl.innerText = prettify(result);
  }
  function renderFreq() {
    var box = $('sp-wordfreq');
    if (!box) return;
    if (!state.lastRawText) {
      box.innerHTML = '<p class="text-xs text-slate-500 dark:text-slate-400 italic">Top words appear after training a text.</p>';
      return;
    }
    var top = wordFreq(cleanWords(state.lastRawText)).slice(0, 12);
    if (!top.length) {
      box.innerHTML = '<p class="text-xs text-slate-500 dark:text-slate-400 italic">No words counted yet.</p>';
      return;
    }
    var max = top[0][1] || 1, h = '';
    for (var i = 0; i < top.length; i++) {
      var pct = Math.round((top[i][1] / max) * 100);
      h += '<div class="flex items-center gap-2 text-xs">' +
        '<span class="w-24 truncate text-slate-700 dark:text-slate-300">' + esc(top[i][0]) + '</span>' +
        '<span class="flex-1 h-1.5 rounded bg-slate-200 dark:bg-slate-800 overflow-hidden">' +
        '<span class="block h-full bg-indigo-500/70" style="width:' + pct + '%"></span></span>' +
        '<span class="w-8 text-right font-mono text-slate-800 dark:text-slate-100">' + top[i][1] + '</span></div>';
    }
    box.innerHTML = '<span class="block text-[10px] uppercase font-bold tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">Top 12 words</span>' + h;
  }
  function setOrder(n) {
    n = Math.max(1, Math.min(3, n));
    state.markovOrder = n;
    var sel = $('sp-markov-order');
    if (sel) sel.value = String(n);
    if (!state.lastRawText) { toast('Train a text file first, then change the order.'); return; }
    var words = cleanWords(state.lastRawText);
    if (words.length <= n + 1) { toast('Text too short for order ' + n + '.'); return; }
    if (setChain(buildChain(words, n))) {
      persist();
      renderFreq();
      toast('Markov chain rebuilt (order ' + n + ').');
    }
  }
  function setTemperature(t) {
    t = Math.min(1.5, Math.max(0.3, t));
    state.temperature = t;
    var label = $('sp-temp-val');
    if (label) label.innerText = t.toFixed(1);
  }
  function afterText(rawText) {
    if (typeof rawText === 'string' && rawText.length) state.lastRawText = rawText;
    /* The original always builds an order-2 chain; rebuild when needed. */
    if (state.markovOrder !== 2 && state.lastRawText) {
      var words = cleanWords(state.lastRawText);
      if (words.length > state.markovOrder + 1) {
        if (setChain(buildChain(words, state.markovOrder))) persist();
      }
    }
    renderFreq();
  }
  function afterNumeric() {
    renderProfiler();
    if (state.clusterView) {
      if (getDataset().length >= 2) drawClusters();
    }
  }

  /* ---------- injected UI ---------- */
  function closestCard(el) {
    var n = el;
    while (n && n !== document.body) {
      if (n.classList && n.classList.contains('rounded-xl')) return n;
      n = n.parentElement;
    }
    return null;
  }
  function injectNumericUI() {
    if ($('sp-numeric-card')) return;
    var slopeEl = $('reg-stat-slope');
    if (!slopeEl) return;
    var card = closestCard(slopeEl);
    var grid = card && card.parentElement ? card.parentElement : null;
    if (!grid || !grid.parentElement) return;
    var wrap = document.createElement('div');
    wrap.id = 'sp-numeric-card';
    wrap.className = 'mt-4 p-4 bg-white/80 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl';
    wrap.innerHTML =
      '<span class="text-[10px] uppercase font-bold tracking-wider text-slate-700 dark:text-slate-200">Dataset profiler + model quality</span>' +
      '<div id="sp-profiler" class="mt-2"></div>' +
      '<div class="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">' +
      '<label class="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-medium cursor-pointer">' +
      '<input type="checkbox" id="sp-cluster-toggle" class="accent-indigo-600"> Cluster view</label>' +
      '<label class="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-medium">k=' +
      '<select id="sp-cluster-k" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded px-1.5 py-1 text-xs text-slate-800 dark:text-slate-100">' +
      '<option value="2">2</option><option value="3" selected>3</option><option value="4">4</option><option value="5">5</option>' +
      '</select></label>' +
      '<button id="sp-csv-btn" class="px-3 py-1.5 bg-emerald-600/20 hover:bg-emerald-600/40 text-emerald-600 dark:text-emerald-300 text-xs border border-emerald-500/30 rounded-lg transition font-medium">Download predictions CSV</button>' +
      '</div>';
    grid.parentElement.insertBefore(wrap, grid.nextSibling);
    var toggle = $('sp-cluster-toggle');
    if (toggle) {
      toggle.addEventListener('change', function () {
        state.clusterView = !!toggle.checked;
        if (state.clusterView) {
          if (getDataset().length >= 2) drawClusters();
          else { toast('Train numeric data first to see clusters.'); toggle.checked = false; state.clusterView = false; }
        } else restoreTrendline();
      });
    }
    var ksel = $('sp-cluster-k');
    if (ksel) {
      ksel.addEventListener('change', function () {
        state.clusterK = Math.max(2, Math.min(5, parseInt(ksel.value, 10) || 3));
        if (state.clusterView && getDataset().length >= 2) drawClusters();
      });
    }
    var csv = $('sp-csv-btn');
    if (csv) csv.addEventListener('click', downloadCSV);
  }
  function injectTextUI() {
    var seedEl = $('markov-seed');
    if (seedEl && seedEl.parentElement && !$('sp-text-controls')) {
      var row = seedEl.parentElement;
      var ctl = document.createElement('div');
      ctl.id = 'sp-text-controls';
      ctl.className = 'mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs';
      ctl.innerHTML =
        '<label class="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-medium">Markov order ' +
        '<select id="sp-markov-order" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded px-1.5 py-1 text-xs text-slate-800 dark:text-slate-100">' +
        '<option value="1">1</option><option value="2" selected>2</option><option value="3">3</option>' +
        '</select></label>' +
        '<label class="flex items-center gap-1.5 text-slate-700 dark:text-slate-300 font-medium">Temperature ' +
        '<input type="range" id="sp-temp" min="0.3" max="1.5" step="0.1" value="1" class="w-24 accent-indigo-600">' +
        '<span id="sp-temp-val" class="font-mono text-slate-800 dark:text-slate-100 w-6">1.0</span></label>';
      row.parentElement.insertBefore(ctl, row.nextSibling);
      var orderSel = $('sp-markov-order');
      if (orderSel) orderSel.addEventListener('change', function () { setOrder(parseInt(orderSel.value, 10) || 2); });
      var temp = $('sp-temp');
      if (temp) temp.addEventListener('input', function () { setTemperature(parseFloat(temp.value) || 1); });
    }
    var textEl = $('markov-sample-text');
    if (textEl && textEl.parentElement && !$('sp-wordfreq')) {
      var freq = document.createElement('div');
      freq.id = 'sp-wordfreq';
      freq.className = 'mt-2 p-3 bg-white/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 rounded-xl space-y-1';
      textEl.parentElement.insertBefore(freq, textEl.nextSibling);
    }
  }

  /* ---------- AI panel (hidden unless AIHub resolves 'sandbox') ---------- */
  function aiCred() {
    try {
      if (typeof window !== 'undefined' && window.AIHub && typeof window.AIHub.resolve === 'function') {
        return window.AIHub.resolve('sandbox');
      }
    } catch (e) { /* ignore */ }
    return null;
  }
  function refreshAIVisibility() {
    var card = $('sp-ai-card');
    if (!card) return;
    if (aiCred()) card.classList.remove('hidden');
    else card.classList.add('hidden');
  }
  function datasetSummary() {
    var parts = [];
    var ds = getDataset();
    if (ds.length) {
      var fit = linearFit(ds);
      parts.push('numeric points n=' + ds.length);
      parts.push('slope=' + fmt(fit.slope) + ' intercept=' + fmt(fit.intercept) +
        ' r=' + fmt(fit.r) + ' R2=' + fmt(fit.r2) + ' RMSE=' + fmt(fit.rmse));
      var rows = [];
      for (var i = 0; i < Math.min(5, ds.length); i++) rows.push('(' + ds[i].x + ',' + ds[i].y + ')');
      parts.push('first rows: ' + rows.join(' '));
    } else {
      parts.push('no numeric dataset loaded');
    }
    if (state.lastRawText) {
      var top = wordFreq(cleanWords(state.lastRawText)).slice(0, 10).map(function (e) { return e[0] + ':' + e[1]; });
      parts.push('top words: ' + (top.join(', ') || 'none'));
    } else {
      parts.push('no text corpus trained');
    }
    return parts.join('\n').slice(0, SUMMARY_CAP);
  }
  function aiAsk(mode) {
    var hub = (typeof window !== 'undefined') ? window.AIHub : null;
    if (!hub || typeof hub.complete !== 'function' || !aiCred()) {
      toast('Sandbox AI route is unavailable.');
      return;
    }
    var ans = $('sp-ai-answer');
    var summary = datasetSummary();
    var system = 'You are Anthocyan AI, a friendly statistics tutor inside an offline-first study app. ' +
      'Answer briefly in plain text, no markdown tables, under 180 words.';
    var user = mode === 'explain'
      ? 'Explain what this small dataset shows and how good the linear fit is:\n' + summary
      : 'Suggest one concrete next experiment for this small dataset (what data to add or try next, and why):\n' + summary;
    if (ans) ans.innerHTML = '<p class="text-xs text-slate-500 dark:text-slate-400 italic">Thinking...</p>';
    hub.complete('sandbox', { system: system, user: user }).then(function (txt) {
      var box = $('sp-ai-answer');
      if (!box) return;
      var escFn = (hub && typeof hub.esc === 'function') ? hub.esc : esc;
      box.innerHTML = '<div class="p-2 bg-white/50 dark:bg-slate-900/50 border border-slate-200/50 dark:border-slate-800/50 rounded-xl ' +
        'text-xs text-slate-800 dark:text-slate-100 leading-relaxed whitespace-pre-wrap">' +
        escFn(String(txt === null || txt === undefined ? '' : txt).slice(0, 4000)) + '</div>';
    }).catch(function (err) {
      var box = $('sp-ai-answer');
      var msg = err && err.message ? err.message : 'AI request failed.';
      if (box) box.innerHTML = '<p class="text-xs text-rose-500 dark:text-rose-400">' + esc(msg) + '</p>';
    });
  }
  function injectAIUI() {
    if ($('sp-ai-card')) return;
    var host = null;
    var numeric = $('sp-numeric-card');
    if (numeric && numeric.parentElement) host = numeric.parentElement;
    if (!host) {
      var slopeEl = $('reg-stat-slope');
      var card = slopeEl ? closestCard(slopeEl) : null;
      if (card && card.parentElement) host = card.parentElement;
    }
    if (!host) return;
    var panel = document.createElement('div');
    panel.id = 'sp-ai-card';
    panel.className = 'hidden mt-4 p-4 bg-white/80 dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 rounded-xl';
    panel.innerHTML =
      '<span class="text-[10px] uppercase font-bold tracking-wider text-slate-700 dark:text-slate-200">AI dataset assist</span>' +
      '<div class="mt-2 flex flex-wrap gap-2">' +
      '<button id="sp-ai-explain" class="px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-600 dark:text-indigo-300 text-xs border border-indigo-500/30 rounded-lg transition font-medium">Explain this dataset</button>' +
      '<button id="sp-ai-next" class="px-3 py-1.5 bg-indigo-600/20 hover:bg-indigo-600/40 text-indigo-600 dark:text-indigo-300 text-xs border border-indigo-500/30 rounded-lg transition font-medium">Suggest next experiment</button>' +
      '</div><div id="sp-ai-answer" class="mt-2"></div>';
    if (numeric && numeric.parentElement === host) host.insertBefore(panel, numeric.nextSibling);
    else host.appendChild(panel);
    var b1 = $('sp-ai-explain');
    if (b1) b1.addEventListener('click', function () { aiAsk('explain'); });
    var b2 = $('sp-ai-next');
    if (b2) b2.addEventListener('click', function () { aiAsk('suggest'); });
  }
  function waitForAI() {
    refreshAIVisibility();
    var waited = 0;
    var timer = setInterval(function () {
      waited += AI_POLL_MS;
      var present = false;
      try { present = !!(typeof window !== 'undefined' && window.AIHub && typeof window.AIHub.resolve === 'function'); } catch (e) { /* ignore */ }
      if (present || waited >= AI_RETRY_MS) {
        try { clearInterval(timer); } catch (e) { /* ignore */ }
        refreshAIVisibility();
      }
    }, AI_POLL_MS);
    try { window.addEventListener('anthocyan:ai-routes', refreshAIVisibility); } catch (e) { /* ignore */ }
  }

  /* ---------- wrap originals (originals always run first) ---------- */
  function wrapAll() {
    try {
      if (typeof window === 'undefined') return;
      if (window.__sandboxPlusWrapped) return;
      if (typeof window.trainRegressionMetrics === 'function' && !window.trainRegressionMetrics.__spWrapped) {
        var origTRM = window.trainRegressionMetrics;
        var w1 = function () {
          var r = origTRM.apply(this, arguments);
          try { afterNumeric(); } catch (e) { /* never break originals */ }
          return r;
        };
        w1.__spWrapped = true;
        window.trainRegressionMetrics = w1;
      }
      if (typeof window.computeLinearRegression === 'function' && !window.computeLinearRegression.__spWrapped) {
        var origCLR = window.computeLinearRegression;
        var w2 = function () {
          var r = origCLR.apply(this, arguments);
          try { afterNumeric(); } catch (e) { /* never break originals */ }
          return r;
        };
        w2.__spWrapped = true;
        window.computeLinearRegression = w2;
      }
      if (typeof window.trainMarkovText === 'function' && !window.trainMarkovText.__spWrapped) {
        var origTMT = window.trainMarkovText;
        var w3 = function (rawText) {
          var r = origTMT.apply(this, arguments);
          try { afterText(rawText); } catch (e) { /* never break originals */ }
          return r;
        };
        w3.__spWrapped = true;
        window.trainMarkovText = w3;
      }
      if (typeof window.synthesizeMarkovSentence === 'function' && !window.synthesizeMarkovSentence.__spWrapped) {
        var origSMS = window.synthesizeMarkovSentence;
        var w4 = function () {
          if (state.markovOrder === 2 && state.temperature === 1) {
            return origSMS.apply(this, arguments);
          }
          try { synthesizeCustom(); } catch (e) { return origSMS.apply(this, arguments); }
        };
        w4.__spWrapped = true;
        window.synthesizeMarkovSentence = w4;
      }
      window.__sandboxPlusWrapped = true;
    } catch (e) { /* page without sandbox globals */ }
  }

  /* ---------- init ---------- */
  function sandboxPresent() {
    return !!($('tab-sandbox') || $('regression-canvas') || $('markov-sample-text') || $('reg-stat-slope'));
  }
  function init() {
    if (!sandboxPresent()) return;
    wrapAll();
    try { injectNumericUI(); } catch (e) { /* ignore */ }
    try { injectTextUI(); } catch (e) { /* ignore */ }
    try { injectAIUI(); } catch (e) { /* ignore */ }
    try { afterNumeric(); } catch (e) { /* ignore */ }
    try { renderFreq(); } catch (e) { /* ignore */ }
    try { waitForAI(); } catch (e) { /* ignore */ }
  }
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
  }

  if (typeof window !== 'undefined') {
    window.SandboxPlus = {
      version: VERSION,
      refresh: function () {
        try { afterNumeric(); } catch (e) { /* ignore */ }
        try { renderFreq(); } catch (e2) { /* ignore */ }
        try { refreshAIVisibility(); } catch (e3) { /* ignore */ }
      },
      setOrder: setOrder,
      setTemperature: setTemperature,
      setClusterK: function (k) {
        state.clusterK = Math.max(2, Math.min(5, k));
        var s = $('sp-cluster-k');
        if (s) s.value = String(state.clusterK);
        if (state.clusterView && getDataset().length >= 2) drawClusters();
      },
      setClusterView: function (on) {
        state.clusterView = !!on;
        var t = $('sp-cluster-toggle');
        if (t) t.checked = state.clusterView;
        if (state.clusterView) { if (getDataset().length >= 2) drawClusters(); }
        else restoreTrendline();
      },
      downloadCSV: downloadCSV,
      summary: datasetSummary,
      state: state
    };
  }
})();
