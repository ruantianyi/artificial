/* Anthocyan lesson builder v9.1 — full lesson studio.
 * Additive companion to builder.html: structured editor (meta/chapters/sim/
 * checks/quiz settings), .html upload (parse into model OR keep as template),
 * skeleton-convention lesson generation, 300+20 quiz-pool generation,
 * catalogue card snippet, srcdoc preview, localStorage drafts.
 * Depends on nothing except the builder.html shell; never touches the
 * pre-existing builder closure (it keeps its own model + UI). */
(function () {
'use strict';
if (window.__builderV91) return;
window.__builderV91 = true;

function $(id) { return document.getElementById(id); }
function esc(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;')
    .replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function slugify(s) {
  return String(s || 'lesson').toLowerCase().replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '').slice(0, 60) || 'lesson';
}
function hashSeed(s) {
  var h = 2166136261;
  s = String(s || 'seed');
  for (var i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
function mulberry32(seed) {
  var a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function pick(rng, arr) { return arr[Math.floor(rng() * arr.length)]; }
function num(rng, lo, hi, dec) {
  var v = lo + rng() * (hi - lo);
  var m = Math.pow(10, dec || 0);
  return Math.round(v * m) / m;
}
function download(name, text, mime) {
  var blob = new Blob([text], { type: mime || 'text/html' });
  var a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 600);
}

/* ------------------------------------------------------------------ *
 * Sim registry. paint(ctx,W,H,a,b,t,P,dark) draws one frame;
 * metrics(a,b,P) returns [m1text, m2text]. Painters are serialized
 * verbatim into the generated lesson via fn.toString(), so they must
 * be self-contained (no closures, no builder state).
 * ------------------------------------------------------------------ */
function paintPendulum(c, W, H, a, b, t, P, dark) {
  var g = P.g, L = a, th0 = b * Math.PI / 180;
  var w = Math.sqrt(g / L), th = th0 * Math.cos(w * t);
  var px = W / 2, py = H * 0.16, s = H * 0.36;
  c.strokeStyle = dark ? '#334155' : '#cbd5e1';
  c.lineWidth = 2;
  c.beginPath(); c.moveTo(20, py); c.lineTo(W - 20, py); c.stroke();
  var bx = px + s * L * Math.sin(th), by = py + s * L * Math.cos(th);
  c.strokeStyle = dark ? '#5eead4' : '#0d9488';
  c.lineWidth = 4;
  c.beginPath(); c.moveTo(px, py); c.lineTo(bx, by); c.stroke();
  c.fillStyle = dark ? '#2dd4bf' : '#0f766e';
  c.beginPath(); c.arc(bx, by, 14, 0, 6.2832); c.fill();
  c.fillStyle = dark ? '#94a3b8' : '#64748b';
  c.font = '12px sans-serif';
  c.fillText('L=' + L.toFixed(2) + 'm  th=' + (th * 180 / Math.PI).toFixed(1) + 'deg', 20, H - 18);
}
function metricsPendulum(a, b, P) {
  var w = Math.sqrt(P.g / a);
  var T = 2 * Math.PI / w;
  var vmax = (b * Math.PI / 180) * w * a;
  return [T.toFixed(2) + ' s period', vmax.toFixed(2) + ' m/s max'];
}
function paintProjectile(c, W, H, a, b, t, P, dark) {
  var g = P.g, v = a, th = b * Math.PI / 180;
  var vx = v * Math.cos(th), vy = v * Math.sin(th);
  var T = 2 * vy / g, R = vx * T, Hmax = vy * vy / (2 * g);
  var s = Math.min((W - 80) / Math.max(R, 1), (H - 120) / Math.max(Hmax, 1));
  var ox = 40, gy = H - 50;
  c.strokeStyle = dark ? '#334155' : '#cbd5e1';
  c.lineWidth = 2;
  c.beginPath(); c.moveTo(20, gy); c.lineTo(W - 20, gy); c.stroke();
  c.strokeStyle = dark ? '#5eead4' : '#0d9488';
  c.lineWidth = 3;
  c.beginPath();
  for (var i = 0; i <= 60; i++) {
    var tt = T * i / 60;
    var x = ox + vx * tt * s, y = gy - (vy * tt - 0.5 * g * tt * tt) * s;
    if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
  }
  c.stroke();
  var tc = t % (T + 0.8);
  if (tc > T) tc = T;
  var dx = ox + vx * tc * s, dy = gy - (vy * tc - 0.5 * g * tc * tc) * s;
  c.fillStyle = dark ? '#2dd4bf' : '#0f766e';
  c.beginPath(); c.arc(dx, dy, 9, 0, 6.2832); c.fill();
  c.fillStyle = dark ? '#94a3b8' : '#64748b';
  c.font = '12px sans-serif';
  c.fillText('R=' + R.toFixed(1) + 'm  H=' + Hmax.toFixed(1) + 'm', 20, H - 18);
}
function metricsProjectile(a, b, P) {
  var th = b * Math.PI / 180, vx = a * Math.cos(th), vy = a * Math.sin(th);
  var R = vx * (2 * vy / P.g), Hmax = vy * vy / (2 * P.g);
  return [R.toFixed(1) + ' m range', Hmax.toFixed(1) + ' m apex'];
}
function paintCircuit(c, W, H, a, b, t, P, dark) {
  var tau = a * b * 1e-6, V0 = P.v0, span = Math.max(5 * tau, 0.001);
  var tc = t % (span * 1.2);
  var ox = 50, ow = W - 90, oy = 30, oh = H - 110;
  c.strokeStyle = dark ? '#334155' : '#cbd5e1';
  c.lineWidth = 2;
  c.strokeRect(ox, oy, ow, oh);
  c.strokeStyle = dark ? '#5eead4' : '#0d9488';
  c.lineWidth = 3;
  c.beginPath();
  for (var i = 0; i <= 80; i++) {
    var tt = span * i / 80;
    var v = V0 * (1 - Math.exp(-tt / tau));
    var x = ox + ow * i / 80, y = oy + oh - (v / V0) * oh;
    if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
  }
  c.stroke();
  var vc = V0 * (1 - Math.exp(-tc / tau));
  var dx = ox + ow * tc / (span * 1.2), dy = oy + oh - (vc / V0) * oh;
  c.fillStyle = dark ? '#2dd4bf' : '#0f766e';
  c.beginPath(); c.arc(dx, dy, 8, 0, 6.2832); c.fill();
  c.fillStyle = dark ? '#94a3b8' : '#64748b';
  c.font = '12px sans-serif';
  c.fillText('tau=' + tau.toFixed(3) + 's  Vc=' + vc.toFixed(2) + 'V', 20, H - 18);
}
function metricsCircuit(a, b, P) {
  var tau = a * b * 1e-6;
  return [tau.toFixed(3) + ' s time constant', (4.605 * tau).toFixed(2) + ' s to 99%'];
}
function paintWave(c, W, H, a, b, t, P, dark) {
  var f = a, A = b, v = P.v, lam = v / f;
  var mid = H / 2, amp = (H / 2 - 40) * A;
  c.strokeStyle = dark ? '#334155' : '#cbd5e1';
  c.lineWidth = 1;
  c.beginPath(); c.moveTo(20, mid); c.lineTo(W - 20, mid); c.stroke();
  c.lineWidth = 3;
  var speeds = [0.6, 1];
  var cols = [dark ? '#5eead4' : '#0d9488', dark ? '#a5b4fc' : '#4f46e5'];
  for (var k = 0; k < 2; k++) {
    c.strokeStyle = cols[k];
    c.beginPath();
    for (var i = 0; i <= 120; i++) {
      var x = 20 + (W - 40) * i / 120;
      var ph = (i / 120) * 4 * Math.PI - t * f * speeds[k];
      var y = mid - amp * Math.sin(ph) * (k === 0 ? 1 : 0.55);
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.stroke();
  }
  c.fillStyle = dark ? '#94a3b8' : '#64748b';
  c.font = '12px sans-serif';
  c.fillText('f=' + f.toFixed(1) + 'Hz  lambda=' + lam.toFixed(2) + 'm', 20, H - 18);
}
function metricsWave(a, b, P) {
  var lam = P.v / a;
  return [lam.toFixed(2) + ' m wavelength', (P.v).toFixed(0) + ' m/s wave speed'];
}
function paintGraph(c, W, H, a, b, t, P, dark) {
  var ox = W / 2, oy = H / 2, s = Math.min(W, H) / 12;
  c.strokeStyle = dark ? '#334155' : '#cbd5e1';
  c.lineWidth = 1;
  c.beginPath(); c.moveTo(20, oy); c.lineTo(W - 20, oy); c.stroke();
  c.beginPath(); c.moveTo(ox, 15); c.lineTo(ox, H - 35); c.stroke();
  c.strokeStyle = dark ? '#5eead4' : '#0d9488';
  c.lineWidth = 3;
  c.beginPath();
  for (var i = 0; i <= 140; i++) {
    var x = -6 + 12 * i / 140;
    var y = a * x * x + b * x + (P.c || 0);
    var px = ox + x * s, py = oy - y * s;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.stroke();
  var xv = a !== 0 ? -b / (2 * a) : 0;
  var yv = a * xv * xv + b * xv + (P.c || 0);
  c.fillStyle = dark ? '#2dd4bf' : '#0f766e';
  c.beginPath(); c.arc(ox + xv * s, oy - yv * s, 7, 0, 6.2832); c.fill();
  c.fillStyle = dark ? '#94a3b8' : '#64748b';
  c.font = '12px sans-serif';
  c.fillText('y=' + a + 'x^2+' + b + 'x  vertex=(' + xv.toFixed(2) + ',' + yv.toFixed(2) + ')', 20, H - 18);
}
function metricsGraph(a, b, P) {
  if (!a) return ['line: slope ' + b, 'root x=' + (-(P.c || 0) / (b || 1)).toFixed(2)];
  var xv = -b / (2 * a), yv = a * xv * xv + b * xv + (P.c || 0);
  var d = b * b - 4 * a * (P.c || 0);
  return ['vertex (' + xv.toFixed(2) + ', ' + yv.toFixed(2) + ')',
    d >= 0 ? 'roots real (D=' + d.toFixed(2) + ')' : 'no real roots'];
}

/* Slider/param presets per sim type. `fixed` constants ship into the lesson. */
var SIMS = {
  pendulum: { label: 'Pendulum (oscillation)', simTitle: 'Pendulum lab',
    blurb: 'Change the string length and release angle, then watch the period respond.',
    a: { label: 'Length L (m)', min: 0.3, max: 2, step: 0.05, def: 1 },
    b: { label: 'Release angle (deg)', min: 5, max: 60, step: 1, def: 25 },
    fixed: { g: 9.81 }, paint: paintPendulum, metrics: metricsPendulum },
  projectile: { label: 'Projectile (range)', simTitle: 'Projectile range lab',
    blurb: 'Sweep launch speed and angle to map range against apex height.',
    a: { label: 'Launch speed (m/s)', min: 5, max: 50, step: 1, def: 20 },
    b: { label: 'Launch angle (deg)', min: 10, max: 80, step: 1, def: 45 },
    fixed: { g: 9.81 }, paint: paintProjectile, metrics: metricsProjectile },
  circuit: { label: 'Circuit (RC charging)', simTitle: 'RC charging lab',
    blurb: 'Vary resistance and capacitance and watch the charging curve stretch.',
    a: { label: 'Resistance R (ohm)', min: 10, max: 1000, step: 10, def: 220 },
    b: { label: 'Capacitance C (uF)', min: 10, max: 1000, step: 10, def: 470 },
    fixed: { v0: 9 }, paint: paintCircuit, metrics: metricsCircuit },
  wave: { label: 'Wave (sine)', simTitle: 'Wave lab',
    blurb: 'Tune frequency and amplitude and read off the wavelength.',
    a: { label: 'Frequency f (Hz)', min: 1, max: 20, step: 0.5, def: 4 },
    b: { label: 'Amplitude (rel)', min: 0.2, max: 1, step: 0.05, def: 0.8 },
    fixed: { v: 10 }, paint: paintWave, metrics: metricsWave },
  graph: { label: 'Graph (quadratic)', simTitle: 'Function plotter',
    blurb: 'Move coefficients a and b and track the vertex of y = ax^2 + bx.',
    a: { label: 'Coefficient a', min: -2, max: 2, step: 0.1, def: 1 },
    b: { label: 'Coefficient b', min: -5, max: 5, step: 0.25, def: 0 },
    fixed: { c: 0 }, paint: paintGraph, metrics: metricsGraph }
};
var SIM_KEYS = ['pendulum', 'projectile', 'circuit', 'wave', 'graph'];

/* ------------------------------------------------------------------ *
 * Model + drafts.
 * ------------------------------------------------------------------ */
var LS_KEY = 'anthocyan_builder_v91';
function blankChapter(i) {
  return { heading: 'Chapter ' + (i + 1),
    body: 'Paragraph 1 for chapter ' + (i + 1) + '.\n\nParagraph 2 with the key derivation.',
    formulaLabel: 'KEY RELATION', formulaTex: 'y = mx + c',
    formulaNote: 'One-line variable legend.',
    exTitle: 'Worked example', exProblem: 'Problem statement with numbers.',
    exSteps: 'Step 1.\nStep 2.\nStep 3.', exSolution: 'Final boxed answer.',
    figCaption: 'Caption for figure ' + (i + 1) + '.1.' };
}
function blankModel() {
  return { title: '', subject: 'Physics', category: 'Mechanics', minutes: 60,
    hook: '', chapters: [blankChapter(0), blankChapter(1), blankChapter(2)],
    sim: { type: 'pendulum', minis: true,
      a: { label: 'Length L (m)', min: 0.3, max: 2, step: 0.05, def: 1 },
      b: { label: 'Release angle (deg)', min: 5, max: 60, step: 1, def: 25 } },
    checks: [], quiz: { poolSize: 300, openCount: 20, perSection: 5, secPerQ: 90, seed: '' },
    template: '', templateName: '' };
}
function sampleModel() {
  var m = blankModel();
  m.title = 'Pendulum Motion: Why Period Depends on Length';
  m.subject = 'Physics';
  m.category = 'Mechanics';
  m.minutes = 45;
  m.hook = 'Swing a pendulum, time it, and predict how the period changes when you shorten the string. By the end you will measure g from a stopwatch and a ruler.';
  m.chapters = [
    { heading: 'What sets the swing?',
      body: 'A pendulum is a mass on a string that swings under gravity. For small release angles the motion repeats with a steady period that depends on length and gravity, not on the mass or the exact release angle.\n\nThat independence is why pendulum clocks keep time: the bob weight can change a little without changing the tick. What does change the tick is the string length — longer strings swing more slowly.',
      formulaLabel: 'PERIOD', formulaTex: 'T = 2\\pi\\sqrt{L/g}',
      formulaNote: 'T period (s), L length (m), g = 9.81 m/s^2.',
      exTitle: 'Timing a 1 m pendulum', exProblem: 'A pendulum has length L = 1.00 m. Find its period.',
      exSteps: 'Write T = 2*pi*sqrt(L/g).\nSubstitute L = 1.00 and g = 9.81: sqrt(1.00/9.81) = 0.319 s.\nMultiply by 2*pi.',
      exSolution: 'T = 2.01 s', figCaption: 'Figure 1.1 Period grows with the square root of length.' },
    { heading: 'Measuring g with a stopwatch',
      body: 'Time ten full swings and divide by ten. Averaging shrinks human reaction error and gives a period precise enough to solve for gravity.\n\nRearranging the period formula gives g = 4*pi^2*L/T^2, so one length and one careful timing run yield a lab value for g you can compare with 9.81 m/s^2.',
      formulaLabel: 'GRAVITY FROM TIMING', formulaTex: 'g = 4\\pi^2 L / T^2',
      formulaNote: 'Same symbols as before; T is the mean period.',
      exTitle: 'Finding g from 20 swings', exProblem: 'A 0.80 m pendulum completes 20 swings in 35.9 s. Find g.',
      exSteps: 'Period T = 35.9 / 20 = 1.795 s.\nWrite g = 4*pi^2*L/T^2.\nSubstitute L = 0.80 and T = 1.795.',
      exSolution: 'g = 9.79 m/s^2', figCaption: 'Figure 2.1 Ten-swing averaging tames stopwatch error.' }
  ];
  m.sim = { type: 'pendulum', minis: true,
    a: { label: 'Length L (m)', min: 0.3, max: 2, step: 0.05, def: 1 },
    b: { label: 'Release angle (deg)', min: 5, max: 60, step: 1, def: 25 } };
  m.checks = autoChecks(m.chapters.map(function (c) {
    return { heading: c.heading, body: c.body, exTitle: c.exTitle,
      exProblem: c.exProblem, exSolution: c.exSolution };
  }));
  return m;
}
function refreshEmptyState() {
  var empty = $('v91-empty');
  if (!empty) return;
  var title = $('v91-title') ? ($('v91-title').value || '').trim() : '';
  empty.style.display = title ? 'none' : '';
}
function loadStore() {
  try {
    var raw = localStorage.getItem(LS_KEY);
    if (raw) { var o = JSON.parse(raw); if (o && typeof o === 'object') return o; }
  } catch (e) {}
  return { drafts: {}, last: null };
}
function saveStore(s) {
  try { localStorage.setItem(LS_KEY, JSON.stringify(s)); } catch (e) {}
}
function collectModel() {
  var m = {
    title: ($('v91-title').value || '').trim(),
    subject: $('v91-subject').value,
    category: ($('v91-category').value || '').trim() || 'General',
    minutes: Math.max(5, parseInt($('v91-minutes').value, 10) || 60),
    hook: ($('v91-hook').value || '').trim(),
    chapters: [], sim: null, checks: [], quiz: null, template: model.template,
    templateName: model.templateName
  };
  $('v91-chapters').querySelectorAll('.ed-chapter').forEach(function (box) {
    m.chapters.push({
      heading: box.querySelector('.c-head').value.trim() || 'Chapter',
      body: box.querySelector('.c-body').value,
      formulaLabel: box.querySelector('.c-flabel').value.trim(),
      formulaTex: box.querySelector('.c-ftex').value.trim(),
      formulaNote: box.querySelector('.c-fnote').value.trim(),
      exTitle: box.querySelector('.c-extitle').value.trim(),
      exProblem: box.querySelector('.c-exprob').value.trim(),
      exSteps: box.querySelector('.c-exsteps').value,
      exSolution: box.querySelector('.c-exsol').value.trim(),
      figCaption: box.querySelector('.c-figcap').value.trim()
    });
  });
  var st = SIMS[$('v91-simtype').value] ? $('v91-simtype').value : 'pendulum';
  function slider(prefix, preset) {
    function numOf(id, fb) {
      var v = parseFloat($(id).value);
      return isFinite(v) ? v : fb;
    }
    return { label: $(prefix + '-label').value.trim() || preset.label,
      min: numOf(prefix + '-min', preset.min), max: numOf(prefix + '-max', preset.max),
      step: numOf(prefix + '-step', preset.step), def: numOf(prefix + '-def', preset.def) };
  }
  m.sim = { type: st, minis: $('v91-minis').checked,
    a: slider('v91-sa', SIMS[st].a), b: slider('v91-sb', SIMS[st].b) };
  $('v91-checks').querySelectorAll('.ed-q').forEach(function (box, i) {
    m.checks.push({ ch: Math.floor(i / 2),
      q: box.querySelector('.k-q').value, a: box.querySelector('.k-a').value });
  });
  m.quiz = { poolSize: parseInt($('v91-pool').value, 10) || 300,
    openCount: parseInt($('v91-open').value, 10) || 20,
    perSection: parseInt($('v91-persec').value, 10) || 5,
    secPerQ: parseInt($('v91-secperq').value, 10) || 90,
    seed: ($('v91-seed').value || '').trim() };
  return m;
}
var model = blankModel();

/* ------------------------------------------------------------------ *
 * UI shell (injected; the pre-existing builder markup is untouched).
 * ------------------------------------------------------------------ */
function simOptions(sel) {
  return SIM_KEYS.map(function (k) {
    return '<option value="' + k + '"' + (k === sel ? ' selected' : '') + '>' +
      esc(SIMS[k].label) + '</option>';
  }).join('');
}
function buildShell() {
  var mount = $('v91-mount');
  var anchor = mount || $('editor-card');
  if (!anchor || $('v91-card')) return false;
  var sec = document.createElement('section');
  sec.className = 'builder-card';
  sec.id = 'v91-card';
  sec.setAttribute('aria-labelledby', 'v91-title-h');
  sec.setAttribute('data-studio-primary', '1');
  sec.innerHTML =
    '<h2 id="v91-title-h" style="margin-top:0">Lesson studio <span class="hint" style="font-weight:400;font-size:.85rem">v9.1 · primary builder</span></h2>' +
    '<p class="export-note">Work top to bottom: 1 Basics → 2 Chapters → 3 Sim → 4 Checks &amp; Quiz → 5 Import → 6 Generate &amp; Preview. The bar below stays put while you work.</p>' +
    '<div class="v91-actionbar" id="v91-actionbar"><span class="v91-actionbar-label">Studio</span>' +
    '<button class="btn btn-ghost" type="button" id="v91-save">Save draft</button>' +
    '<button class="btn btn-primary" type="button" id="v91-preview-btn">Preview</button>' +
    '<button class="btn btn-ghost" type="button" id="v91-dl-lesson" disabled>Download lesson</button>' +
    '<button class="btn btn-ghost" type="button" id="v91-dl-pool" disabled>Download pool</button>' +
    '<span class="ai-status" id="v91-status" role="status"></span></div>' +
    '<div id="v91-empty"><p><strong>Start here:</strong> give the lesson a title in step 1, or load the sample to see a filled-in studio.</p>' +
    '<button class="btn btn-primary" type="button" id="v91-load-sample">Load sample lesson</button></div>' +
    '<section class="v91-step" data-step="1" data-step-name="basics"><h3>1 · Basics</h3>' +
    '<div class="builder-grid">' +
    '<div class="field full"><label for="v91-title">Lesson title</label>' +
    '<input type="text" id="v91-title" autocomplete="off" placeholder="e.g. Pendulum Motion and Timekeeping"></div>' +
    '<div class="field"><label for="v91-subject">Subject</label>' +
    '<select id="v91-subject"><option>Physics</option><option>Mathematics</option><option>Chemistry</option><option>Biology</option><option>Computing</option><option>History</option><option>Other</option></select></div>' +
    '<div class="field"><label for="v91-category">Category</label>' +
    '<input type="text" id="v91-category" value="Mechanics" autocomplete="off"></div>' +
    '<div class="field"><label for="v91-minutes">Minutes</label>' +
    '<input type="number" id="v91-minutes" min="5" max="600" step="5" value="60"></div>' +
    '<div class="field full"><label for="v91-hook">Hook <span class="hint">(2-3 sentences, hero subtitle)</span></label>' +
    '<textarea id="v91-hook" rows="2" placeholder="What the learner will be able to do."></textarea></div>' +
    '</div></section>' +
    '<section class="v91-step" data-step="2" data-step-name="chapters"><h3>2 · Chapters</h3>' +
    '<div id="v91-chapters"></div>' +
    '<button class="btn btn-ghost" type="button" id="v91-add-ch">+ Add chapter</button></section>' +
    '<section class="v91-step" data-step="3" data-step-name="sim"><h3>3 · Sim</h3>' +
    '<div class="builder-grid"><div class="field"><label for="v91-simtype">Sim type</label>' +
    '<select id="v91-simtype">' + simOptions('pendulum') + '</select></div>' +
    '<div class="field"><label class="ed-opt" style="flex-direction:row;align-items:center;gap:.5rem">' +
    '<input type="checkbox" id="v91-minis" checked> Add a mini lab to each chapter</label></div>' +
    '<div class="field full"><label>Slider A</label>' +
    '<span style="display:flex;gap:.5rem;flex-wrap:wrap">' +
    '<input type="text" id="v91-sa-label" style="flex:2;min-width:10rem" aria-label="Slider A label">' +
    '<input type="number" id="v91-sa-min" step="any" style="flex:1;min-width:4rem" aria-label="Slider A min">' +
    '<input type="number" id="v91-sa-max" step="any" style="flex:1;min-width:4rem" aria-label="Slider A max">' +
    '<input type="number" id="v91-sa-step" step="any" style="flex:1;min-width:4rem" aria-label="Slider A step">' +
    '<input type="number" id="v91-sa-def" step="any" style="flex:1;min-width:4rem" aria-label="Slider A default"></span>' +
    '<span class="hint">label · min · max · step · default</span></div>' +
    '<div class="field full"><label>Slider B</label>' +
    '<span style="display:flex;gap:.5rem;flex-wrap:wrap">' +
    '<input type="text" id="v91-sb-label" style="flex:2;min-width:10rem" aria-label="Slider B label">' +
    '<input type="number" id="v91-sb-min" step="any" style="flex:1;min-width:4rem" aria-label="Slider B min">' +
    '<input type="number" id="v91-sb-max" step="any" style="flex:1;min-width:4rem" aria-label="Slider B max">' +
    '<input type="number" id="v91-sb-step" step="any" style="flex:1;min-width:4rem" aria-label="Slider B step">' +
    '<input type="number" id="v91-sb-def" step="any" style="flex:1;min-width:4rem" aria-label="Slider B default"></span>' +
    '<span class="hint">label · min · max · step · default</span></div>' +
    '</div><p class="export-note" id="v91-siminfo"></p></section>' +
    '<section class="v91-step" data-step="4" data-step-name="checks-quiz"><h3>4 · Checks &amp; Quiz <span class="hint" style="font-weight:400">(checks 2 per chapter, auto-built from chapter text)</span></h3>' +
    '<div id="v91-checks"></div>' +
    '<div class="builder-actions"><button class="btn btn-ghost" type="button" id="v91-autochecks">Regenerate checks from chapters</button></div>' +
    '<h4 style="margin:1rem 0 .4rem">Quiz settings</h4>' +
    '<div class="builder-grid">' +
    '<div class="field"><label for="v91-pool">Pool questions <span class="hint">(300+ target)</span></label><input type="number" id="v91-pool" min="12" max="2000" step="1" value="300"></div>' +
    '<div class="field"><label for="v91-open">Open-response items <span class="hint">(20+ target)</span></label><input type="number" id="v91-open" min="0" max="200" step="1" value="20"></div>' +
    '<div class="field"><label for="v91-persec">Sampled per chapter</label><input type="number" id="v91-persec" min="1" max="20" step="1" value="5"></div>' +
    '<div class="field"><label for="v91-secperq">Seconds per question</label><input type="number" id="v91-secperq" min="15" max="600" step="5" value="90"></div>' +
    '<div class="field full"><label for="v91-seed">Pool seed <span class="hint">(blank = derived from title; same seed = same pool)</span></label><input type="text" id="v91-seed" autocomplete="off" placeholder="optional"></div>' +
    '</div></section>' +
    '<section class="v91-step" data-step="5" data-step-name="import"><h3>5 · Import (HTML upload)</h3>' +
    '<div class="builder-actions" style="margin-top:0">' +
    '<label class="btn btn-ghost" for="v91-file" style="cursor:pointer">Upload lesson .html…</label>' +
    '<input type="file" id="v91-file" accept=".html,.htm,text/html" hidden>' +
    '<label class="ed-opt" style="flex-direction:row;align-items:center;gap:.5rem;font-weight:400">' +
    '<input type="checkbox" id="v91-astemplate"> Keep upload as generation template</label>' +
    '<span class="ai-status" id="v91-upstatus" role="status"></span></div>' +
    '<p class="export-note">Parsed uploads fill the editor above (title, chapters, sim presence, checks). “Keep as template” instead reuses the uploaded file verbatim for download, with title/meta swapped — the pool, card and preview still come from the editor model.</p></section>' +
    '<section class="v91-step" data-step="6" data-step-name="generate-preview"><h3>6 · Generate &amp; Preview</h3>' +
    '<div class="builder-actions" style="margin-top:0" id="v91-drafts-row">' +
    '<span style="font-weight:600">Drafts</span>' +
    '<select id="v91-drafts" aria-label="Saved drafts" style="font:inherit;padding:.55rem .8rem;border-radius:.6rem;border:1px solid var(--border,#cbd5e1)"></select>' +
    '<button class="btn btn-ghost" type="button" id="v91-load">Load</button>' +
    '<button class="btn btn-ghost" type="button" id="v91-del">Delete</button></div>' +
    '<div class="builder-actions" style="margin-top:.5rem">' +
    '<button class="btn btn-primary" type="button" id="v91-generate">Generate lesson + pool + card</button>' +
    '<button class="btn btn-ghost" type="button" id="v91-copy-card" disabled>Copy catalogue card</button></div>' +
    '<div class="field full" style="margin-top:1rem"><label for="v91-card-out">Catalogue card <span class="hint">(paste into #lesson-grid in lessons.html — see instructions below)</span></label>' +
    '<textarea id="v91-card-out" rows="6" readonly spellcheck="false"></textarea></div>' +
    '<p class="export-note" id="v91-append">Append instructions appear here after generation.</p>' +
    '<h4 style="margin:1rem 0 .4rem">Live preview</h4>' +
    '<div id="v91-preview-host"><div class="preview-empty" id="v91-preview-empty">Generate to render the lesson here in a sandboxed frame.</div></div></section>';
  sec.setAttribute('data-mount', mount ? 'top' : 'after-editor-card');
  if (mount) mount.appendChild(sec);
  else anchor.parentNode.insertBefore(sec, anchor.nextSibling);
  return true;
}

function chapterBox(c, i) {
  var d = document.createElement('div');
  d.className = 'ed-chapter';
  d.innerHTML =
    '<div class="ed-row"><label><span class="ed-ch-num">Chapter ' + (i + 1) + '</span> heading' +
    '<input type="text" class="c-head" value="' + esc(c.heading) + '"></label>' +
    '<span class="ed-tools"><button type="button" class="btn btn-ghost c-up">Move up</button>' +
    '<button type="button" class="btn btn-ghost c-down">Move down</button>' +
    '<button type="button" class="btn btn-ghost c-remove">Remove</button></span></div>' +
    '<label>Body <span class="hint">(blank line between paragraphs)</span>' +
    '<textarea class="c-body" rows="4">' + esc(c.body) + '</textarea></label>' +
    '<div class="builder-grid">' +
    '<div class="field"><label>Formula label<input type="text" class="c-flabel" value="' + esc(c.formulaLabel) + '"></label></div>' +
    '<div class="field"><label>Formula (TeX)<input type="text" class="c-ftex" value="' + esc(c.formulaTex) + '"></label></div>' +
    '<div class="field full"><label>Formula note<input type="text" class="c-fnote" value="' + esc(c.formulaNote) + '"></label></div>' +
    '<div class="field"><label>Example title<input type="text" class="c-extitle" value="' + esc(c.exTitle) + '"></label></div>' +
    '<div class="field"><label>Figure caption<input type="text" class="c-figcap" value="' + esc(c.figCaption) + '"></label></div>' +
    '<div class="field full"><label>Example problem<textarea class="c-exprob" rows="2">' + esc(c.exProblem) + '</textarea></label></div>' +
    '<div class="field full"><label>Example steps <span class="hint">(one per line)</span><textarea class="c-exsteps" rows="3">' + esc(c.exSteps) + '</textarea></label></div>' +
    '<div class="field full"><label>Example solution<input type="text" class="c-exsol" value="' + esc(c.exSolution) + '"></label></div>' +
    '</div>';
  return d;
}
function fillChapters(list) {
  var host = $('v91-chapters');
  host.innerHTML = '';
  list.forEach(function (c, i) { host.appendChild(chapterBox(c, i)); });
  renumberChapters();
}
function renumberChapters() {
  $('v91-chapters').querySelectorAll('.ed-chapter').forEach(function (box, i) {
    var n = box.querySelector('.ed-ch-num');
    if (n) n.textContent = 'Chapter ' + (i + 1);
  });
}
function fillMeta(m) {
  $('v91-title').value = m.title || '';
  $('v91-subject').value = m.subject || 'Physics';
  $('v91-category').value = m.category || '';
  $('v91-minutes').value = m.minutes || 60;
  $('v91-hook').value = m.hook || '';
}
function fillSim(s) {
  var st = SIMS[s.type] ? s.type : 'pendulum';
  $('v91-simtype').value = st;
  $('v91-minis').checked = !!s.minis;
  syncSimFields(st, s);
}
function syncSimFields(st, s) {
  var preset = SIMS[st], cur = s || {};
  function set(prefix, p, fb) {
    $(prefix + '-label').value = (p && p.label) || fb.label;
    $(prefix + '-min').value = (p && isFinite(p.min)) ? p.min : fb.min;
    $(prefix + '-max').value = (p && isFinite(p.max)) ? p.max : fb.max;
    $(prefix + '-step').value = (p && isFinite(p.step)) ? p.step : fb.step;
    $(prefix + '-def').value = (p && isFinite(p.def)) ? p.def : fb.def;
  }
  set('v91-sa', cur.a, preset.a);
  set('v91-sb', cur.b, preset.b);
  $('v91-siminfo').textContent = preset.simTitle + ' · fixed constants ' +
    Object.keys(preset.fixed).map(function (k) { return k + '=' + preset.fixed[k]; }).join(', ') +
    ' · sliders drive canvas #sim-main.';
}
function checkBox(k, i) {
  var d = document.createElement('div');
  d.className = 'ed-q';
  d.innerHTML = '<label><span class="ed-q-num">Check ' + (i + 1) +
    ' (chapter ' + (k.ch + 1) + ')</span>' +
    '<input type="text" class="k-q" value="' + esc(k.q) + '"></label>' +
    '<label>Accepted answer <span class="hint">(number, or ["keyword","alt"])</span>' +
    '<input type="text" class="k-a" value="' + esc(k.a) + '"></label>';
  return d;
}
function fillChecks(list) {
  var host = $('v91-checks');
  host.innerHTML = '';
  list.forEach(function (k, i) { host.appendChild(checkBox(k, i)); });
}
/* First number in text, for numeric check answers. */
function firstNumber(s) {
  var m = String(s || '').match(/-?\d+(?:\.\d+)?/);
  return m ? m[0] : '';
}
/* ------------------------------------------------------------------ *
 * HTML upload: DOMParser -> model, or kept verbatim as a template.
 * Reads skeleton shapes (.hero-title/h1, .hero-sub, .badge.*,
 * section.chapter with .prose/.formula-card/.example-card/.check),
 * plus finished-lesson shapes (.hero-main, .sim-mount/.sim-block canvas,
 * .quiz-q data-answer). Canvas/sim presence seeds the sim picker guess.
 * ------------------------------------------------------------------ */
function textOf(root, sel) {
  var el = root.querySelector(sel);
  return el ? el.textContent.trim() : '';
}
function guessSimType(fullText, hasCanvas) {
  var t = String(fullText || '').toLowerCase();
  if (/pendulum|oscillat|swing|shm|simple harmonic/.test(t)) return 'pendulum';
  if (/projectile|range|launch|trajector/.test(t)) return 'projectile';
  if (/circuit|resistor|capacitor|inductor|rc\b|reactance|impedance|voltage/.test(t)) return 'circuit';
  if (/wave|frequency|sine|wavelength|interference/.test(t)) return 'wave';
  if (/graph|function|parabol|quadratic|derivative|plot/.test(t)) return 'graph';
  return hasCanvas ? 'wave' : 'pendulum';
}
function parseUpload(htmlText) {
  var doc = new DOMParser().parseFromString(htmlText, 'text/html');
  var title = textOf(doc, '.hero-main') || textOf(doc, '.hero-title') ||
    textOf(doc, 'h1') ||
    (doc.querySelector('title') || { textContent: '' }).textContent.replace(/\s*[·|].*$/, '').trim();
  if (!title) return null;
  var subject = textOf(doc, '.badge.subject') || 'Physics';
  var category = textOf(doc, '.badge.category') || 'General';
  var hook = textOf(doc, '.hero-sub') || textOf(doc, '.intro') || '';
  var minMatch = (doc.body ? doc.body.textContent : '').match(/~?\s*(\d+)\s*min/);
  var chapters = [];
  var secs = doc.querySelectorAll('section.chapter, section.ch, div.chapter');
  secs.forEach(function (sec) {
    var h2 = sec.querySelector('h2');
    var heading = h2 ? h2.textContent.replace(/^\s*(chapter\s+\w+\s*:?)/i, '').trim() : 'Chapter';
    var paras = [];
    sec.querySelectorAll('.prose p, p').forEach(function (p) {
      if (p.closest && p.closest('.example-card, .example, .checks, .check')) return;
      var t = p.textContent.trim();
      if (t) paras.push(t);
    });
    var ex = sec.querySelector('.example-card, .example');
    var prob = '', sol = '', steps = '', exTitle = 'Worked example';
    if (ex) {
      var ps = ex.querySelectorAll('p');
      ps.forEach(function (p) {
        var t = p.textContent.trim();
        if (/^problem\.?/i.test(t)) prob = t.replace(/^problem\.?\s*/i, '');
        else if (/^solution\.?/i.test(t)) sol = t.replace(/^solution\.?\s*/i, '');
      });
      var lis = ex.querySelectorAll('ol li, ul li');
      steps = Array.prototype.map.call(lis, function (li) { return li.textContent.trim(); })
        .filter(Boolean).join('\n');
      var res = ex.querySelector('.example-result');
      if (res && !sol) sol = res.textContent.trim();
      var ht = ex.querySelector('h3');
      if (ht) exTitle = ht.textContent.trim();
    }
    var checks = [];
    sec.querySelectorAll('.check[data-check], [data-check]').forEach(function (ck) {
      var q = '';
      var qq = ck.querySelector('.check-q');
      if (qq) {
        q = qq.textContent.replace(/^\s*\d+\s*/, '').trim();
      }
      checks.push({ q: q || 'Check question', a: ck.getAttribute('data-answer') || '' });
    });
    chapters.push({ heading: heading || 'Chapter', body: paras.join('\n\n'),
      formulaLabel: textOf(sec, '.formula-label'),
      formulaTex: textOf(sec, '.formula-tex').replace(/\$\$/g, ''),
      formulaNote: textOf(sec, '.formula-note'),
      exTitle: exTitle, exProblem: prob, exSteps: steps, exSolution: sol,
      figCaption: textOf(sec, 'figcaption'),
      _checks: checks });
  });
  if (!chapters.length) return null;
  var hasCanvas = !!doc.querySelector('canvas, .sim-mount, .sim-stage');
  var quiz = [];
  var qm = htmlText.match(/window\.QUIZ\s*=\s*(\[[\s\S]*?\])\s*;/);
  if (qm) {
    try {
      var arr = JSON.parse(qm[1]);
      if (Array.isArray(arr)) quiz = arr.slice(0, 64);
    } catch (e) { /* inline quiz not JSON-clean; checks carry the quiz instead */ }
  }
  return { title: title.slice(0, 140), subject: subject, category: category,
    hook: hook, minutes: minMatch ? parseInt(minMatch[1], 10) : 60,
    chapters: chapters, hasCanvas: hasCanvas, simGuess: guessSimType(doc.body ? doc.body.textContent : '', hasCanvas),
    inlineQuiz: quiz };
}
function applyParsed(p) {
  var m = blankModel();
  m.title = p.title;
  m.subject = p.subject;
  m.category = p.category;
  m.hook = p.hook;
  m.minutes = p.minutes;
  m.chapters = p.chapters.map(function (c, i) {
    var b = blankChapter(i);
    Object.keys(b).forEach(function (k) { if (c[k] !== undefined) b[k] = c[k]; });
    if (!b.body) b.body = 'Imported paragraph pending edit.';
    return b;
  });
  m.sim.type = p.simGuess || 'pendulum';
  var preset = SIMS[m.sim.type];
  m.sim.a = { label: preset.a.label, min: preset.a.min, max: preset.a.max, step: preset.a.step, def: preset.a.def };
  m.sim.b = { label: preset.b.label, min: preset.b.min, max: preset.b.max, step: preset.b.step, def: preset.b.def };
  m.checks = [];
  p.chapters.forEach(function (c, ci) {
    (c._checks || []).slice(0, 2).forEach(function (k) {
      m.checks.push({ ch: ci, q: k.q, a: k.a });
    });
  });
  if (!m.checks.length) {
    m.checks = autoChecks(m.chapters.map(function (c) {
      return { heading: c.heading, body: c.body, exTitle: c.exTitle,
        exProblem: c.exProblem, exSolution: c.exSolution };
    }));
  }
  setModel(m);
  var nCh = p.chapters.length, nQ = p.chapters.reduce(function (n, c) {
    return n + (c._checks || []).length;
  }, 0);
  setUpStatus('Parsed: ' + nCh + ' chapters, ' + nQ + ' checks' +
    (p.hasCanvas ? ', sim canvas found (type → ' + m.sim.type + ')' : ', no sim canvas') +
    (p.inlineQuiz.length ? ', inline quiz (' + p.inlineQuiz.length + ')' : '') + '.');
}

function setStatus(t) { var el = $('v91-status'); if (el) el.textContent = t; }
function setUpStatus(t) { var el = $('v91-upstatus'); if (el) el.textContent = t; }
function setModel(m) {
  model = m;
  fillMeta(m);
  fillChapters(m.chapters);
  fillSim(m.sim);
  fillChecks(m.checks.length ? m.checks : autoChecks(m.chapters.map(function (c) {
    return { heading: c.heading, body: c.body, exTitle: c.exTitle,
      exProblem: c.exProblem, exSolution: c.exSolution };
  })));
  $('v91-pool').value = (m.quiz && m.quiz.poolSize) || 300;
  $('v91-open').value = (m.quiz && m.quiz.openCount) || 20;
  $('v91-persec').value = (m.quiz && m.quiz.perSection) || 5;
  $('v91-secperq').value = (m.quiz && m.quiz.secPerQ) || 90;
  $('v91-seed').value = (m.quiz && m.quiz.seed) || '';
  refreshEmptyState();
}

/* ------------------------------------------------------------------ *
 * GENERATE — lesson .html (lesson_skeleton.html conventions), pool .js
 * (quiz_pools conventions: window.QUIZ_EXTRA 300+ / window.OPEN_POOL 20+),
 * catalogue card (lessons.html .lesson-card pattern).
 * ------------------------------------------------------------------ */
var SUBJECT_TONES = { Physics: '#0ea5e9', Mathematics: '#8b5cf6', Chemistry: '#22c55e',
  Biology: '#84cc16', Computing: '#f59e0b', History: '#ef4444', Other: '#64748b' };
function parasOf(body) {
  return String(body || '').split(/\n\s*\n/).map(function (x) { return x.trim(); })
    .filter(Boolean);
}
function checkAnswerAttr(a) {
  var s = String(a == null ? '' : a).trim();
  if (/^\[.*\]$/.test(s)) return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
  return esc(s);
}
function checkBlock(k, n) {
  var isKw = /^\[.*\]$/.test(String(k.a).trim());
  return '<div class="check" data-check data-answer="' + checkAnswerAttr(k.a) + '">' +
    '<div class="check-q"><span class="check-num">' + n + '</span><span>' + esc(k.q) + '</span></div>' +
    '<form class="check-form" autocomplete="off">' +
    '<input class="check-input" type="text" placeholder="' + (isKw ? 'Enter a keyword' : 'Enter a number') + '" aria-label="Answer for check ' + n + '">' +
    '<button class="check-btn" type="submit">Check</button>' +
    '<button class="check-reveal" type="button">Show answer</button></form>' +
    '<div class="check-feedback" role="status"></div></div>';
}
/* Small topic SVG per chapter: grid + curve shaped by sim type. */
function figureSVG(ch, i, simType) {
  var pts = [];
  for (var k = 0; k <= 40; k++) {
    var x = 90 + 620 * k / 40, y;
    if (simType === 'wave') y = 250 - 110 * Math.sin(k / 40 * 6.2832 * 2);
    else if (simType === 'projectile' || simType === 'graph') y = 380 - 260 * Math.sin(k / 40 * Math.PI);
    else if (simType === 'circuit') y = 350 - 240 * (1 - Math.exp(-3 * k / 40));
    else y = 250 - 110 * Math.cos(k / 40 * 6.2832 * 2);
    pts.push(x.toFixed(0) + ',' + y.toFixed(0));
  }
  var kw = (ch.body.match(/[A-Z][a-z]{4,}/) || ['key idea'])[0];
  return '<svg role="img" aria-label="' + esc(ch.figCaption || ch.heading) +
    '" viewBox="0 0 800 450" xmlns="http://www.w3.org/2000/svg">' +
    '<rect width="800" height="450" fill="#ffffff"/>' +
    '<defs><pattern id="g' + i + '" width="40" height="40" patternUnits="userSpaceOnUse">' +
    '<path d="M40 0H0V40" fill="none" stroke="#e2e8f0" stroke-width="1"/></pattern></defs>' +
    '<rect width="800" height="450" fill="url(#g' + i + ')"/>' +
    '<text x="400" y="52" font-family="Inter,sans-serif" font-size="20" fill="#0f172a" text-anchor="middle">' +
    esc(ch.heading) + '</text>' +
    '<polyline points="' + pts.join(' ') + '" fill="none" stroke="#0d9488" stroke-width="4"/>' +
    '<text x="400" y="412" font-family="Inter,sans-serif" font-size="14" fill="#64748b" text-anchor="middle">' +
    esc(kw) + ' · see worked example</text></svg>';
}
function chapterHTML(ch, i, simType, checks) {
  var n = i + 1, h = '';
  h += '<section class="chapter" id="chapter-' + n + '"><div class="chapter-head">' +
    '<div class="chapter-num">' + (n < 10 ? '0' + n : n) + '</div><div>' +
    '<div class="eyebrow">Chapter ' + (['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight'][i] || ('part ' + n)) + '</div>' +
    '<h2>' + esc(ch.heading) + '</h2></div></div><div class="prose">';
  parasOf(ch.body).forEach(function (p) { h += '<p>' + esc(p) + '</p>'; });
  h += '</div>';
  if (ch.formulaTex) {
    h += '<div class="formula-card"><div class="formula-label">' + esc(ch.formulaLabel || 'KEY RELATION') +
      '</div><div class="formula-tex">$$' + esc(ch.formulaTex) + '$$</div>' +
      '<div class="formula-note">' + esc(ch.formulaNote || '') + '</div></div>';
  }
  h += '<figure class="figure-card"><div class="figure-svg">' + figureSVG(ch, n, simType) +
    '</div><figcaption><span class="fig-num">Figure ' + n + '.1</span> ' + esc(ch.figCaption || '') + '</figcaption></figure>';
  var steps = String(ch.exSteps || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean);
  h += '<div class="example-card"><div class="example-top"><span class="example-label">Worked example</span>' +
    '<h3>' + esc(ch.exTitle || 'Worked example') + '</h3></div>' +
    '<div class="example-problem">' + esc(ch.exProblem) + '</div>';
  if (steps.length) {
    h += '<ol class="example-steps">' + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>';
  }
  h += '<div class="example-result">' + esc(ch.exSolution) + '</div></div>';
  if (checks.length) {
    h += '<div class="checks"><div class="checks-title">Check your understanding</div>';
    checks.forEach(function (k, j) { h += checkBlock(k, j + 1); });
    h += '</div>';
  }
  h += '</section>';
  return h;
}
/* Heuristic checks: numeric (from example solution) + keyword (from body). */
function autoChecks(chapters) {
  var out = [];
  chapters.forEach(function (c, ci) {
    var n = firstNumber(c.exSolution) || firstNumber(c.exProblem) || firstNumber(c.body);
    var words = String(c.body).toLowerCase().match(/[a-z][a-z\-]{3,}/g) || [];
    var stop = { that: 1, with: 1, from: 1, this: 1, paragraph: 1, chapter: 1, derivation: 1, statement: 1 };
    var kw = '';
    for (var i = 0; i < words.length; i++) {
      if (!stop[words[i]]) { kw = words[i]; break; }
    }
    out.push({ ch: ci, q: 'Compute the headline number in “' + c.exTitle + '”.', a: n || '42' });
    out.push({ ch: ci, q: 'Name the key idea of “' + c.heading + '”.', a: kw ? '["' + kw + '"]' : '["idea"]' });
  });
  return out;
}

/* Skeleton chrome for the simulator: sliders sim-a/sim-b drive canvas
 * #sim-main; metrics sim-m1/sim-m2; pause/reset. Mini labs reuse the
 * same painter with chapter-seeded fixed params and no sliders. */
function simScript(m) {
  var st = m.sim.type, preset = SIMS[st];
  var paint = preset.paint.toString();
  var metrics = preset.metrics.toString();
  var cfg = { fixed: preset.fixed,
    a: { min: m.sim.a.min, max: m.sim.a.max, def: m.sim.a.def },
    b: { min: m.sim.b.min, max: m.sim.b.max, def: m.sim.b.def } };
  var miniCfg = [];
  if (m.sim.minis) {
    m.chapters.forEach(function (ch, i) {
      function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
      miniCfg.push({ a: clamp(cfg.a.def * (1 + 0.06 * (i + 1)), cfg.a.min, cfg.a.max),
        b: clamp(cfg.b.def * (1 - 0.04 * (i + 1)), cfg.b.min, cfg.b.max), t: i * 1.7 });
    });
  }
  var lines = [];
  lines.push('(function () {');
  lines.push('  "use strict";');
  lines.push('  var CFG = ' + JSON.stringify(cfg) + ';');
  lines.push('  var MINIS = ' + JSON.stringify(miniCfg) + ';');
  lines.push('  var SIM_PAINT = ' + paint + ';');
  lines.push('  var SIM_METRICS = ' + metrics + ';');
  lines.push('  function drawInto(cv, a, b, t) {');
  lines.push('    if (!cv) return;');
  lines.push('    var c = cv.getContext("2d"), W = cv.width, H = cv.height;');
  lines.push('    var root = document.documentElement;');
  lines.push('    var dark = root.getAttribute("data-theme") === "dark";');
  lines.push('    c.fillStyle = dark ? "#0a1322" : "#ffffff";');
  lines.push('    c.fillRect(0, 0, W, H);');
  lines.push('    SIM_PAINT(c, W, H, a, b, t, CFG.fixed, dark);');
  lines.push('  }');
  lines.push('  var running = true, t = 0;');
  lines.push('  function paint() {');
  lines.push('    var cv = document.getElementById("sim-main");');
  lines.push('    if (!cv) return;');
  lines.push('    var a = Number(document.getElementById("sim-a").value);');
  lines.push('    var b = Number(document.getElementById("sim-b").value);');
  lines.push('    document.getElementById("sim-a-v").textContent = a;');
  lines.push('    document.getElementById("sim-b-v").textContent = b;');
  lines.push('    drawInto(cv, a, b, t);');
  lines.push('    try {');
  lines.push('      var mm = SIM_METRICS(a, b, CFG.fixed);');
  lines.push('      document.getElementById("sim-m1").textContent = mm[0];');
  lines.push('      document.getElementById("sim-m2").textContent = mm[1];');
  lines.push('    } catch (e) {}');
  lines.push('    MINIS.forEach(function (mcfg, i) {');
  lines.push('      drawInto(document.getElementById("sim-mini-" + i), mcfg.a, mcfg.b, t + mcfg.t);');
  lines.push('    });');
  lines.push('  }');
  lines.push('  function loop() { if (running) { t += 0.016; paint(); } requestAnimationFrame(loop); }');
  lines.push('  document.getElementById("sim-pause").addEventListener("click", function (e) {');
  lines.push('    running = !running;');
  lines.push('    e.target.textContent = running ? "Pause" : "Resume";');
  lines.push('  });');
  lines.push('  document.getElementById("sim-reset").addEventListener("click", function () { t = 0; paint(); });');
  lines.push('  paint();');
  lines.push('  loop();');
  lines.push('})();');
  return lines.join('\n');
}
function miniSimHTML(m) {
  if (!m.sim.minis) return '';
  return m.chapters.map(function (ch, i) {
    return '<div class="sim-block mini"><div class="sim-head"><div>' +
      '<div class="eyebrow">Try it</div><h3>Mini lab: ' + esc(ch.heading) + '</h3>' +
      '<p>Watch the idea move. Tune the main lab above to feel the parameters.</p>' +
      '</div><span class="sim-live">Live</span></div>' +
      '<div class="sim-stage"><canvas id="sim-mini-' + i + '" width="800" height="300" ' +
      'style="width:100%;height:auto;display:block"></canvas></div></div>';
  }).join('');
}
function tocHTML(m) {
  var h = '<a href="#simulator">Interactive simulator</a>';
  m.chapters.forEach(function (ch, i) {
    h += '<a href="#chapter-' + (i + 1) + '">' + esc(ch.heading) + '</a>';
  });
  return h + '<a href="#review">Review</a><a href="#quiz">Final test</a>';
}
/* Inline QUIZ base (2 per chapter): one mc + one sa drawn from the checks. */
function inlineQuiz(m) {
  var out = [];
  m.chapters.forEach(function (ch, ci) {
    var mine = m.checks.filter(function (k) { return k.ch === ci; });
    var kwRow = null, numRow = null;
    mine.forEach(function (k) {
      if (/^\[.*\]$/.test(String(k.a).trim())) { if (!kwRow) kwRow = k; }
      else if (!isNaN(parseFloat(k.a))) { if (!numRow) numRow = k; }
    });
    var kw = 'idea';
    try { var arr = JSON.parse((kwRow ? kwRow.a : '["idea"]')); if (arr[0]) kw = String(arr[0]); } catch (e) {}
    var distract = ['the opposite relation', 'a constant value', 'no measurable effect'];
    var opts = distract.slice();
    var at = ci % 4;
    opts.splice(at, 0, kw);
    out.push({ q: 'Which term is central to “' + ch.heading + '”?',
      o: opts, a: at, section: ci + 1, d: 1, t: 'mc' });
    if (numRow) {
      out.push({ q: numRow.q, a: parseFloat(numRow.a), section: ci + 1, d: 2, t: 'sa' });
    } else {
      out.push({ q: (kwRow ? kwRow.q : 'Name the key idea of “' + ch.heading + '”.'),
        a: kw, section: ci + 1, d: 2, t: 'sa' });
    }
  });
  return out;
}
function buildLesson(m) {
  var slug = slugify(m.title);
  var preset = SIMS[m.sim.type] || SIMS.pendulum;
  var nCh = m.chapters.length, hook = m.hook || 'A hands-on lesson on ' + m.title + '.';
  var chaptersHTML = m.chapters.map(function (ch, i) {
    return chapterHTML(ch, i, m.sim.type,
      m.checks.filter(function (k) { return k.ch === i; }));
  }).join('\n');
  var reviewHTML = m.chapters.map(function (ch, i) {
    var first = m.checks.filter(function (k) { return k.ch === i; })[0];
    if (!first) return '';
    return checkBlock({ q: first.q, a: first.a }, i + 1);
  }).join('\n');
  var base = inlineQuiz(m);
  var h = '<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    '<title>' + esc(m.title) + ' · Anthocyan AI Lessons</title>\n' +
    '<meta name="description" content="' + esc(hook) + '">\n' +
    '<meta name="theme-color" content="#0d9488">\n' +
    '<link rel="icon" type="image/png" href="../logo.png">\n' +
    '<link rel="apple-touch-icon" href="../logo.png">\n' +
    '<script>(function(){try{var t=localStorage.getItem("anthocyan_theme");' +
    'if(t!=="dark"&&t!=="light"){t="dark";}document.documentElement.setAttribute("data-theme",t);}' +
    'catch(e){document.documentElement.setAttribute("data-theme","dark");}})();<\/script>\n' +
    '<script src="../ui_patch_loader.js"><\/script>\n' +
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n' +
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
    '<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">\n' +
    '<link rel="stylesheet" href="../lesson_builder/core.css">\n' +
    '<script>window.MathJax={tex:{inlineMath:[["$","$"],["\\(","\\)"]]},displayMath:[["$$","$$"],["\\[","\\]"]]}};<\/script>\n' +
    '<script id="MathJax-script" async src="https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-chtml.js"><\/script>\n' +
    '<script>window.META=' + JSON.stringify({ slug: slug, title: m.title,
      subject: m.subject, category: m.category, minutes: m.minutes,
      chapters: nCh, sims: m.sim.minis ? nCh + 1 : 1,
      perSection: m.quiz.perSection, secPerQ: m.quiz.secPerQ }) + ';<\/script>\n' +
    '<script>window.QUIZ=' + JSON.stringify(base) + ';<\/script>\n' +
    '<script src="../quiz_pools/' + slug + '.js"><\/script>\n' +
    '</head>\n<body>\n' +
    '<a class="skip-link" href="#main">Skip to content</a>\n' +
    '<header class="site-header"><div class="header-inner">' +
    '<a class="brand" href="../about.html" aria-label="Anthocyan AI home">' +
    '<span class="brand-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.2 20 6.7v9L12 21.8 4 15.7v-9L12 2.2Z"/><path d="M12 6.6 16 9v5l-4 2.4L8 14V9l4-2.4Z"/></svg></span>' +
    '<span>Anthocyan<span class="brand-ai">AI</span></span></a>' +
    '<nav class="header-nav" aria-label="Primary"><a href="../about.html">Home</a>' +
    '<a class="mobile-keep" href="../lessons.html">Lessons</a>' +
    '<a href="../8.7.html">Workspace</a><a href="../builder.html">Builder</a>' +
    '<a href="../manual.html">Manual</a></nav><span class="version-pill">v8.2</span>' +
    '<button class="theme-toggle" type="button" aria-label="Switch to light mode" aria-pressed="true"></button>' +
    '</div></header>\n' +
    '<main id="main"><div class="reading-progress"><span id="rp"></span></div>\n' +
    '<section class="hero lesson-hero"><div class="hero-inner">\n' +
    '<nav class="breadcrumb" aria-label="Breadcrumb"><a href="../about.html">Home</a>' +
    '<span class="sep">/</span><a href="../lessons.html">Lessons</a>' +
    '<span class="sep">/</span><span class="current">' + esc(m.title) + '</span></nav>\n' +
    '<div class="hero-badges"><span class="badge subject">' + esc(m.subject) + '</span>' +
    '<span class="badge category">' + esc(m.category) + '</span>' +
    '<span class="badge interactive">' + (m.sim.minis ? nCh + 1 : 1) + ' simulations</span></div>\n' +
    '<h1 class="hero-title">' + esc(m.title) + '</h1>\n' +
    '<p class="hero-sub">' + esc(hook) + '</p>\n' +
    '<div class="library-stats"><span class="library-stat"><b>~' + m.minutes + ' min</b> estimated</span>' +
    '<span class="library-stat"><b>' + nCh + '</b> chapters</span>' +
    '<span class="library-stat"><b>' + (m.sim.minis ? nCh + 1 : 1) + '</b> simulations</span></div>\n' +
    '<div class="hero-actions"><a class="btn btn-primary" href="#simulator">Try the simulator</a>' +
    '<a class="btn btn-ghost" href="#quiz">Skip to the test</a></div>\n' +
    '</div></section>\n' +
    '<section class="sim-block" id="simulator"><div class="sim-head"><div>' +
    '<div class="eyebrow">Interactive lab</div><h3>' + esc(preset.simTitle) + '</h3>' +
    '<p>' + esc(preset.blurb) + '</p></div><span class="sim-live">Live</span></div>\n' +
    '<div class="sim-stage"><canvas id="sim-main" width="800" height="420" ' +
    'style="width:100%;height:auto;display:block"></canvas></div>\n' +
    '<div class="sim-controls">\n' +
    '<label>' + esc(m.sim.a.label) + ' <input type="range" id="sim-a" min="' + m.sim.a.min +
    '" max="' + m.sim.a.max + '" step="' + m.sim.a.step + '" value="' + m.sim.a.def + '"><b id="sim-a-v">' +
    m.sim.a.def + '</b></label>\n' +
    '<label>' + esc(m.sim.b.label) + ' <input type="range" id="sim-b" min="' + m.sim.b.min +
    '" max="' + m.sim.b.max + '" step="' + m.sim.b.step + '" value="' + m.sim.b.def + '"><b id="sim-b-v">' +
    m.sim.b.def + '</b></label>\n' +
    '</div>\n<div class="sim-metrics"><span>Metric one <b id="sim-m1">–</b></span>' +
    '<span>Metric two <b id="sim-m2">–</b></span></div>\n' +
    '<div class="sim-actions"><button type="button" class="btn btn-ghost" id="sim-pause">Pause</button>' +
    '<button type="button" class="btn btn-ghost" id="sim-reset">Reset</button></div>\n' +
    '</section>\n' +
    '<div class="lesson-layout"><aside class="toc"><b>On this page</b>' +
    '<nav id="toc-nav">' + tocHTML(m) + '</nav></aside>\n<div class="lesson-body">\n' +
    chaptersHTML + '\n' + miniSimHTML(m) + '\n' +
    '<section class="review-section" id="review"><div class="checks-title">Review questions</div>' +
    '<p class="review-lede">One per chapter. Answer from memory, then check.</p>\n' +
    reviewHTML + '\n</section>\n' +
    '<section class="quiz-section" id="quiz"><div class="quiz-header"><div>' +
    '<div class="eyebrow">Assessment</div><h2>Final test</h2>' +
    '<p>Sampled across every chapter under time. Feedback arrives after you submit.</p>' +
    '</div></div><div id="quiz-list"></div></section>\n' +
    '</div></div>\n</main>\n' +
    '<footer class="site-footer"><div class="footer-inner">' +
    '<nav class="footer-links" aria-label="Footer"><a href="../about.html">Home</a>' +
    '<a href="../lessons.html">Lesson library</a><a href="../builder.html">Builder</a>' +
    '<a href="../manual.html">Manual</a></nav>' +
    '<p class="footer-note">Anthocyan AI · generated with the v9.1 lesson studio.</p>' +
    '</div></footer>\n' +
    '<script>\n' + themeTocScript() + '\n' + simScript(m) + '\n<\/script>\n' +
    '<script src="../ai_hub.js"><\/script>\n' +
    '<script src="../quiz_engine.js"><\/script>\n' +
    '<script src="../ai_lesson.js"><\/script>\n' +
    '<script src="../ai_help.js"><\/script>\n' +
    '</body>\n</html>\n';
  return { slug: slug, html: h };
}
/* Theme toggle + reading progress + toc spy (minimal), per skeleton. */
function themeTocScript() {
  return [
    "(function () {",
    "  'use strict';",
    "  var root = document.documentElement;",
    "  document.querySelectorAll('.theme-toggle').forEach(function (b) {",
    "    function sync() {",
    "      var dark = root.getAttribute('data-theme') === 'dark';",
    "      b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');",
    "      b.setAttribute('aria-pressed', dark ? 'true' : 'false');",
    "    }",
    "    sync();",
    "    b.addEventListener('click', function () {",
    "      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';",
    "      root.setAttribute('data-theme', next);",
    "      try { localStorage.setItem('anthocyan_theme', next); } catch (e) {}",
    "      sync();",
    "    });",
    "  });",
    "  var rp = document.getElementById('rp');",
    "  addEventListener('scroll', function () {",
    "    if (!rp) return;",
    "    var h = document.body.scrollHeight - innerHeight;",
    "    rp.style.width = (h > 0 ? (scrollY / h * 100) : 0) + '%';",
    "  }, { passive: true });",
    "})();"
  ].join("\n");
}
/* Template mode: reuse the uploaded file verbatim, swapping title/meta. */
function buildFromTemplate(m) {
  var t = m.template, title = m.title || 'Untitled lesson';
  t = t.replace(/<title>[\s\S]*?<\/title>/i, '<title>' + esc(title) + ' · Anthocyan AI Lessons</title>');
  t = t.replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i,
    '$1' + esc(m.hook || title).replace(/"/g, '&quot;') + '$2');
  return { slug: slugify(title), html: t };
}
/* Distinctive keywords per chapter for pool distractors. */
function chapterKeywords(ch, cap) {
  var words = String(ch.body + ' ' + ch.heading).toLowerCase().match(/[a-z][a-z\-]{3,}/g) || [];
  var stop = { that: 1, with: 1, from: 1, this: 1, chapter: 1, paragraph: 1,
    derivation: 1, statement: 1, example: 1, worked: 1, solution: 1, problem: 1,
    using: 1, between: 1, through: 1, their: 1, there: 1, which: 1, these: 1 };
  var seen = {}, out = [];
  for (var i = 0; i < words.length && out.length < (cap || 6); i++) {
    var w = words[i];
    if (!stop[w] && !seen[w]) { seen[w] = 1; out.push(w); }
  }
  return out;
}
/* Sim-flavoured numeric item with a computed answer. */
function simNumeric(rng, simType, fixed) {
  if (simType === 'pendulum') {
    var L = num(rng, 0.3, 2, 2), T = 2 * Math.PI * Math.sqrt(L / fixed.g);
    if (rng() < 0.5) return { q: 'A pendulum has length $' + L + '\\,\\mathrm{m}$. Its period in s? (Use ' + T.toFixed(2) + '.)', a: +T.toFixed(2) };
    var L2 = num(rng, 0.3, 2, 2);
    return { q: 'A pendulum of length $' + L + '\\,\\mathrm{m}$ is shortened to $' + L2 + '\\,\\mathrm{m}$. The new period in s? (Use ' + (2 * Math.PI * Math.sqrt(L2 / fixed.g)).toFixed(2) + '.)', a: +(2 * Math.PI * Math.sqrt(L2 / fixed.g)).toFixed(2) };
  }
  if (simType === 'projectile') {
    var v = num(rng, 10, 40, 0), th = num(rng, 20, 70, 0);
    var r = th * Math.PI / 180, R = v * v * Math.sin(2 * r) / fixed.g;
    return { q: 'A projectile launches at $' + v + '\\,\\mathrm{m/s}$ and $' + th + '^\\circ$. Its range in m? (Use ' + R.toFixed(1) + '.)', a: +R.toFixed(1) };
  }
  if (simType === 'circuit') {
    var Rr = num(rng, 50, 900, 0), Cc = num(rng, 50, 900, 0), tau = Rr * Cc * 1e-6;
    return { q: 'An RC circuit has $R = ' + Rr + '\\,\\Omega$ and $C = ' + Cc + '\\,\\mu\\mathrm{F}$. The time constant in s? (Use ' + tau.toFixed(3) + '.)', a: +tau.toFixed(3) };
  }
  if (simType === 'wave') {
    var f = num(rng, 1, 20, 1);
    var lam = fixed.v / f;
    if (rng() < 0.5) return { q: 'A wave travels at $' + fixed.v + '\\,\\mathrm{m/s}$ with frequency $' + f + '\\,\\mathrm{Hz}$. Its wavelength in m? (Use ' + lam.toFixed(2) + '.)', a: +lam.toFixed(2) };
    return { q: 'A wave has wavelength $' + lam.toFixed(2) + '\\,\\mathrm{m}$ and speed $' + fixed.v + '\\,\\mathrm{m/s}$. Its frequency in Hz? (Use ' + f + '.)', a: f };
  }
  var aa = num(rng, -2, 2, 1) || 1, bb = num(rng, -5, 5, 1);
  var xv = -bb / (2 * aa);
  return { q: 'For $y = ' + aa + 'x^2 + ' + bb + 'x$, the vertex x-coordinate? (Use ' + xv.toFixed(2) + '.)', a: +xv.toFixed(2) };
}
function shuffleIn(rng, arr) {
  for (var i = arr.length - 1; i > 0; i--) {
    var j = Math.floor(rng() * (i + 1)), t = arr[i];
    arr[i] = arr[j]; arr[j] = t;
  }
  return arr;
}
/* Pool: poolSize mc/sa entries + openCount open entries, deterministic. */
function buildPool(m, slug) {
  var seedSrc = (m.quiz.seed || m.title || 'lesson') + '::' + slug;
  var rng = mulberry32(hashSeed(seedSrc));
  var nCh = m.chapters.length;
  var kws = m.chapters.map(function (ch) { return chapterKeywords(ch, 6); });
  var fixed = (SIMS[m.sim.type] || SIMS.pendulum).fixed;
  var items = [], guard = 0;
  var ci = 0;
  while (items.length < m.quiz.poolSize && guard < m.quiz.poolSize * 4 + 40) {
    guard++;
    ci = items.length % nCh;
    var ch = m.chapters[ci], sec = ci + 1;
    var d = (items.length % 5) + 1;
    var kind = items.length % 6;
    var kw = kws[ci][0] || 'idea';
    if (kind === 0) {
      var others = [];
      kws.forEach(function (k, j) { if (j !== ci && k[0]) others.push(k[0]); });
      while (others.length < 3) others.push('constant value', 'no measurable effect', 'the opposite relation');
      var opts = shuffleIn(rng, [kw, others[0], others[1], others[2]]);
      items.push({ q: 'In “' + ch.heading + '”, which term is central?', o: opts, a: opts.indexOf(kw), section: sec, d: d, t: 'mc' });
    } else if (kind === 1) {
      var sn = simNumeric(rng, m.sim.type, fixed);
      items.push({ q: sn.q, a: sn.a, section: sec, d: d, t: 'sa' });
    } else if (kind === 2) {
      var rel = pick(rng, ['linear', 'square', 'inverse']);
      var X = num(rng, 2, 20, 0);
      var ans, opts2;
      if (rel === 'linear') { ans = 2 * X; opts2 = [2 * X, 4 * X, X / 2, X]; }
      else if (rel === 'square') { ans = 4 * X; opts2 = [2 * X, 4 * X, X / 2, X]; }
      else { ans = X / 2; opts2 = [2 * X, X / 2, 4 * X, X]; }
      opts2 = shuffleIn(rng, opts2.map(function (v) { return v + ''; }));
      items.push({ q: 'A ' + rel + ' quantity reads ' + X + ' units, then its input doubles. The new reading?', o: opts2, a: opts2.indexOf(ans + ''), section: sec, d: d, t: 'mc' });
    } else if (kind === 3) {
      items.push({ q: 'State the key term for: ' + ch.exTitle + ' in “' + ch.heading + '”.', a: kw, section: sec, d: d, t: 'sa' });
    } else if (kind === 4) {
      var n0 = parseFloat(firstNumber(ch.exSolution));
      if (isFinite(n0)) {
        var dev = [+(n0 * 2).toFixed(2), +(n0 / 2).toFixed(2), +(n0 + 1).toFixed(2)];
        var o4 = shuffleIn(rng, [n0 + '', dev[0] + '', dev[1] + '', dev[2] + '']);
        items.push({ q: 'In the worked example “' + ch.exTitle + '”, the final value is?', o: o4, a: o4.indexOf(n0 + ''), section: sec, d: d, t: 'mc' });
      } else {
        items.push({ q: 'Which best describes the worked example “' + ch.exTitle + '”?', o: shuffleIn(rng, ['it applies “' + ch.heading + '” step by step', 'it restates the chapter title', 'it lists unrelated facts', 'it asks an unanswered question']), a: 0, section: sec, d: d, t: 'mc' });
        items[items.length - 1].a = items[items.length - 1].o.indexOf('it applies “' + ch.heading + '” step by step');
      }
    } else {
      var ftex = ch.formulaTex || 'y = mx + c';
      var fo = shuffleIn(rng, [ftex, 'y = m/x + c', 'y = mx^2 - c', 'y = m + x/c']);
      items.push({ q: 'Which is the key relation of chapter ' + sec + '?', o: fo, a: fo.indexOf(ftex), section: sec, d: d, t: 'mc' });
    }
  }
  items = items.slice(0, m.quiz.poolSize);
  var open = [];
  for (var oi = 0; oi < m.quiz.openCount; oi++) {
    var cj = oi % nCh, chj = m.chapters[cj];
    var anchor = parseFloat(firstNumber(chj.exSolution));
    if (isFinite(anchor) && oi % 2 === 0) {
      open.push({ section: cj + 1,
        q: 'Using “' + chj.heading + '”, reproduce the worked example “' + chj.exTitle + '” from scratch and verify the result ' + anchor + '. Then change one input and predict the new outcome.',
        maxScore: 10,
        steps: ['State the governing relation', 'Substitute the given inputs', 'Verify ' + anchor + ' with full working', 'Change one input and predict the shift'],
        components: ['Relation', 'Substitution', 'Verification', 'Prediction'],
        criteria: ['Correct relation stated (3 pts)', 'Substitution shown (2 pts)', 'Result ' + anchor + ' verified (3 pts)', 'Sensible prediction for the changed input (2 pts)'],
        solution: 'Model answer: apply ' + (chj.formulaTex || 'the key relation') + ' to the example inputs to recover ' + anchor + ', then propagate the changed input through the same steps.' });
    } else {
      var kwj = (kws[cj][0] || 'the key idea');
      open.push({ section: cj + 1,
        q: 'Explain ' + kwj + ' from “' + chj.heading + '” in your own words and apply it to a new situation of your choice.',
        maxScore: 10,
        steps: ['Define ' + kwj + ' precisely', 'Link it to the chapter relation', 'Construct a fresh example', 'Solve the example'],
        components: ['Definition', 'Link to relation', 'New example', 'Solution'],
        criteria: ['Correct definition (3 pts)', 'Relation ' + (chj.formulaTex || 'stated') + ' linked (2 pts)', 'Fresh example is valid (2 pts)', 'Example solved correctly (3 pts)'],
        solution: 'Model answer: define ' + kwj + ', connect it to ' + (chj.formulaTex || 'the key relation') + ', then work a new instance end to end.' });
    }
  }
  var L = [];
  L.push('window.QUIZ_EXTRA = window.QUIZ_EXTRA || [];');
  L.push('window.QUIZ_EXTRA.push(');
  L.push(items.map(function (e) { return JSON.stringify(e); }).join(',\n') + '\n);');
  L.push('window.OPEN_POOL = window.OPEN_POOL || [];');
  L.push('window.OPEN_POOL.push(');
  L.push(open.map(function (e) { return JSON.stringify(e); }).join(',\n') + '\n);');
  return { js: L.join('\n'), mc: items.length, openCount: open.length };
}
function buildCard(m, slug, poolMc, poolOpen) {
  var tone = SUBJECT_TONES[m.subject] || SUBJECT_TONES.Other;
  var hook = m.hook || ('A hands-on lesson on ' + m.title + '.');
  var nCh = m.chapters.length, nSim = m.sim.minis ? nCh + 1 : 1;
  var search = (m.title + ' ' + hook + ' ' + m.subject + ' ' + m.category).toLowerCase()
    .replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 160);
  return '<article class="lesson-card" data-title="' + esc(m.title) + '" data-subject="' + esc(m.subject) +
    '" data-category="' + esc(m.category) + '" data-minutes="' + m.minutes + '" data-search="' + esc(search) + '">' +
    '<a href="lessons/' + slug + '.html">' +
    '<div class="lesson-card-top">' +
    '<span class="lesson-icon" style="--tone:' + tone + '"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></svg></span>' +
    '<span class="lesson-kind">' + esc(m.subject) + '<b>' + esc(m.category) + '</b></span>' +
    '<span class="lesson-min"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg> ' + m.minutes + ' min</span></div>' +
    '<h3>' + esc(m.title) + '</h3><p>' + esc(hook) + '</p>' +
    '<div class="lesson-card-meta">' +
    '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z"/></svg> ' + nCh + ' chapters</span>' +
    '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6M10 3v6.5L4.6 18a2 2 0 0 0 1.7 3h11.4a2 2 0 0 0 1.7-3L14 9.5V3"/><path d="M7.5 15h9"/></svg> ' + nSim + ' sims</span>' +
    '<span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></svg> ' + (poolMc + poolOpen) + ' questions</span></div>' +
    '<span class="lesson-open">Open lesson <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>' +
    '</a></article>';
}
/* ------------------------------------------------------------------ *
 * Generate action, drafts, wiring.
 * ------------------------------------------------------------------ */
var generated = null;
function doGenerate() {
  var m = collectModel();
  model = m;
  if (!m.title) { setStatus('Give the lesson a title first.'); $('v91-title').focus(); return; }
  if (!m.chapters.length) { setStatus('Add at least one chapter first.'); return; }
  var lesson;
  if (m.template && $('v91-astemplate').checked) {
    lesson = buildFromTemplate(m);
    setStatus('Generated from your uploaded template (title/meta swapped).');
  } else {
    lesson = buildLesson(m);
    setStatus('Generated from the editor model.');
  }
  var pool = buildPool(m, lesson.slug);
  var card = buildCard(m, lesson.slug, pool.mc, pool.openCount);
  generated = { slug: lesson.slug, html: lesson.html, pool: pool.js,
    card: card, mc: pool.mc, openCount: pool.openCount, fromTemplate: !!(m.template && $('v91-astemplate').checked) };
  $('v91-card-out').value = card;
  var host = $('v91-preview-host');
  host.innerHTML = '';
  var fr = document.createElement('iframe');
  fr.setAttribute('sandbox', 'allow-scripts');
  fr.setAttribute('title', 'Generated lesson preview');
  fr.style.cssText = 'width:100%;height:640px;border:1px solid var(--border,#e2e8f0);border-radius:1rem;background:#fff';
  host.appendChild(fr);
  fr.srcdoc = lesson.html;
  $('v91-dl-lesson').disabled = false;
  $('v91-dl-pool').disabled = false;
  $('v91-copy-card').disabled = false;
  $('v91-append').textContent = 'To publish: 1) save the lesson as lessons/' + lesson.slug +
    '.html. 2) save the pool as quiz_pools/' + lesson.slug + '.js (' + pool.mc + ' QUIZ_EXTRA + ' +
    pool.openCount + ' OPEN_POOL). 3) in lessons.html paste the card above as the first child of #lesson-grid, then bump the hero lesson/simulation/question counts. ' +
    (generated.fromTemplate ? 'Note: the lesson file came from your uploaded template; the pool and card came from the editor model.' : 'The lesson already wires window.META, window.QUIZ, ../quiz_pools/' + lesson.slug + '.js, quiz_engine, ai_lesson, ai_hub and ai_help.');
  setStatus('Done: lesson (' + lesson.html.length + ' chars), pool (' + pool.mc + '+' +
    pool.openCount + '), card. Preview below.' +
    (generated.fromTemplate ? ' Lesson source: uploaded template.' : ''));
  try {
    var s = loadStore();
    s.last = m;
    saveStore(s);
  } catch (e) {}
}
function refreshDraftSelect() {
  var sel = $('v91-drafts'), s = loadStore();
  sel.innerHTML = '';
  var names = Object.keys(s.drafts);
  if (!names.length) {
    var o = document.createElement('option');
    o.value = ''; o.textContent = '(no saved drafts)';
    sel.appendChild(o);
    return;
  }
  names.forEach(function (n) {
    var o = document.createElement('option');
    o.value = n; o.textContent = n;
    sel.appendChild(o);
  });
}
function wire() {
  if (!buildShell()) return;
  fillMeta(model);
  fillChapters(model.chapters);
  fillSim(model.sim);
  fillChecks(autoChecks(model.chapters.map(function (c) {
    return { heading: c.heading, body: c.body, exTitle: c.exTitle,
      exProblem: c.exProblem, exSolution: c.exSolution };
  })));
  refreshDraftSelect();
  refreshEmptyState();
  $('v91-title').addEventListener('input', refreshEmptyState);
  $('v91-load-sample').addEventListener('click', function () {
    setModel(sampleModel());
    setStatus('Sample lesson loaded — edit it, then Generate.');
    $('v91-title').focus();
  });
  $('v91-preview-btn').addEventListener('click', function () {
    doGenerate();
    var host = $('v91-preview-host');
    if (host && generated) host.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  $('v91-add-ch').addEventListener('click', function () {
    collectModelInto();
    model.chapters.push(blankChapter(model.chapters.length));
    fillChapters(model.chapters);
  });
  $('v91-chapters').addEventListener('click', function (e) {
    var btn = e.target.closest ? e.target.closest('button') : null;
    if (!btn) return;
    var box = btn.closest ? btn.closest('.ed-chapter') : null;
    if (!box) return;
    var host = $('v91-chapters');
    if (btn.classList.contains('c-remove')) { host.removeChild(box); }
    else if (btn.classList.contains('c-up') && box.previousElementSibling) {
      host.insertBefore(box, box.previousElementSibling);
    } else if (btn.classList.contains('c-down') && box.nextElementSibling) {
      host.insertBefore(box.nextElementSibling, box);
    } else return;
    renumberChapters();
  });
  $('v91-simtype').addEventListener('change', function () {
    syncSimFields($('v91-simtype').value, null);
  });
  $('v91-autochecks').addEventListener('click', function () {
    var m = collectModel();
    model = m;
    if (!m.chapters.length) { setStatus('Add a chapter first.'); return; }
    fillChecks(autoChecks(m.chapters.map(function (c) {
      return { heading: c.heading, body: c.body, exTitle: c.exTitle,
        exProblem: c.exProblem, exSolution: c.exSolution };
    })));
    setStatus('Checks regenerated — edit them freely before generating.');
  });
  $('v91-file').addEventListener('change', function () {
    var f = this.files && this.files[0];
    if (!f) return;
    if (!/\.html?$/i.test(f.name)) { setUpStatus('Please choose an .html file.'); this.value = ''; return; }
    var rd = new FileReader();
    rd.onload = function () {
      var text = String(rd.result || '');
      if ($('v91-astemplate').checked) {
        if (text.length > 1500000) { setUpStatus('File is over ~1.5MB; template kept anyway, but drafts will not store it.'); }
        model.template = text;
        model.templateName = f.name;
        var p = parseUpload(text);
        if (p) { applyParsed(p); model.template = text; model.templateName = f.name; }
        setUpStatus('Kept “' + f.name + '” as the generation template (' + text.length + ' chars).' +
          (p ? ' Also parsed ' + p.chapters.length + ' chapters into the editor.' : ' Shape not recognized — editor untouched; generation uses the file verbatim.'));
      } else {
        var q = parseUpload(text);
        if (!q) { setUpStatus('Could not find lesson chapters in “' + f.name + '”. Try “Keep as template”.'); return; }
        applyParsed(q);
      }
    };
    rd.readAsText(f);
    this.value = '';
  });
  $('v91-save').addEventListener('click', function () {
    var m = collectModel();
    model = m;
    var name = window.prompt('Draft name:', m.title || 'untitled lesson');
    if (!name) return;
    name = name.trim().slice(0, 80) || 'untitled';
    var s = loadStore();
    var slim = m;
    if ((m.template || '').length > 400000) {
      slim = collectModel();
      slim.template = '';
      slim.templateName = (m.templateName || '') + ' (too large to store)';
      setStatus('Saved “' + name + '” (template file itself was too large for localStorage — re-upload it when needed).');
    } else {
      setStatus('Saved draft “' + name + '”.');
    }
    s.drafts[name] = slim;
    s.last = null;
    saveStore(s);
    refreshDraftSelect();
    $('v91-drafts').value = name;
  });
  $('v91-load').addEventListener('click', function () {
    var name = $('v91-drafts').value;
    if (!name) { setStatus('No draft selected.'); return; }
    var s = loadStore();
    var m = s.drafts[name];
    if (!m) { setStatus('Draft not found.'); return; }
    setModel(m);
    setStatus('Loaded draft “' + name + '”.');
  });
  $('v91-del').addEventListener('click', function () {
    var name = $('v91-drafts').value;
    if (!name) { setStatus('No draft selected.'); return; }
    var s = loadStore();
    delete s.drafts[name];
    saveStore(s);
    refreshDraftSelect();
    setStatus('Deleted draft “' + name + '”.');
  });
  $('v91-generate').addEventListener('click', doGenerate);
  $('v91-dl-lesson').addEventListener('click', function () {
    if (!generated) return;
    download(generated.slug + '.html', generated.html, 'text/html');
  });
  $('v91-dl-pool').addEventListener('click', function () {
    if (!generated) return;
    download(generated.slug + '.js', generated.pool, 'text/javascript');
  });
  $('v91-copy-card').addEventListener('click', function () {
    if (!generated) return;
    var done = function () { setStatus('Card copied — paste it into #lesson-grid in lessons.html.'); };
    var fail = function () { setStatus('Copy failed — select the card text manually (Ctrl+A, Ctrl+C).'); };
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(generated.card).then(done, fail);
      } else {
        $('v91-card-out').select();
        if (document.execCommand('copy')) done(); else fail();
      }
    } catch (e) { fail(); }
  });
}
function collectModelInto() {
  model = collectModel();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', wire);
} else {
  wire();
}
})();






