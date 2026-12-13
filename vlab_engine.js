/*
 * vlab_engine.js — Guided Virtual Lab engine (interactive type #1)
 * Anthocyan AI / Omnibot lesson pages. No network, no dependencies.
 *
 * Usage:
 *   <script src="vlab_engine.js"></script>
 *   VLabEngine.mount(document.getElementById('lab'), {
 *     title: 'Does light affect plant growth?',
 *     hypothesis: 'Plants grow taller with more light.',
 *     apparatus: { type: 'plant', caption: 'Adjust light and water.' },
 *     variables: [
 *       { id: 'light', label: 'Light', min: 0, max: 100, step: 5,
 *         value: 40, unit: '%', draggable: true },
 *       { id: 'water', label: 'Water', min: 0, max: 100, step: 5,
 *         value: 50, unit: '%' }
 *     ],
 *     steps: [
 *       { text: 'Set light above 60%.', check: function (v) { return v.light > 60; } },
 *       { text: 'Observe the plant height.' }
 *     ],
 *     measures: [
 *       { id: 'growth', label: 'Growth index', unit: 'cm',
 *         decimals: 1, formula: function (v) { return v.light * 0.1 + v.water * 0.05; } }
 *     ],
 *     conclusion: {
 *       question: 'What happens as light increases?',
 *       choices: ['Growth decreases', 'Growth increases', 'Nothing changes'],
 *       answer: 1,
 *       explanation: 'More light raises the growth index in this model.'
 *     },
 *     onValueChange: function (values) {},
 *     onConclusion: function (result) {}
 *   });
 *
 * Apparatus types: 'beaker' | 'circuit' | 'ramp' | 'plant' | 'generic'.
 * A custom draw callback may replace the built-ins:
 *   apparatus: { draw: function (ctx, w, h, values, helpers) { ... } }
 * Helpers passed to draw callbacks: { vars, clamp, frac, lerp, formatValue }.
 *
 * mount(el, config) returns a handle:
 *   { root, config, getValues, setValue, getMeasures, getState,
 *     completeCurrentStep, selectConclusion, checkConclusion,
 *     reset, destroy, redraw, version }
 *
 * Exposes window.VLabEngine = { mount, version } (exactly those keys).
 * All styling is injected once per document with the prefix class `vlab-`.
 */
(function (root) {
  'use strict';

  var VERSION = '1.0.0';
  var mountCounter = 0;

  var VLAB_CSS = `
.vlab-root{box-sizing:border-box;font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#17202b;background:#ffffff;border:1px solid #c9d4e3;border-radius:14px;padding:18px;margin:12px 0;line-height:1.45;max-width:860px}
.vlab-root *,.vlab-root *::before,.vlab-root *::after{box-sizing:border-box}
.vlab-title{font-size:1.3rem;font-weight:700;margin:0 0 4px}
.vlab-subtitle{color:#4b5b70;margin:0 0 14px;font-size:.95rem}
.vlab-status{font-size:.9rem;color:#33475f;margin:0 0 14px}
.vlab-progress{height:8px;background:#dde6f2;border-radius:99px;overflow:hidden;margin:0 0 16px}
.vlab-progress-fill{height:100%;width:0;background:#2563eb;border-radius:99px;transition:width .25s ease}
.vlab-panel{border:1px solid #d7e1ee;border-radius:10px;padding:14px;margin:0 0 14px;background:#f8fbff}
.vlab-panel-title{font-size:1.02rem;font-weight:700;margin:0 0 4px}
.vlab-panel-hint{font-size:.88rem;color:#52657c;margin:0 0 10px}
.vlab-hypothesis-input{width:100%;min-height:64px;padding:9px;border:1px solid #aebfd6;border-radius:8px;font:inherit;background:#fff}
.vlab-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin-top:10px}
.vlab-btn{font:inherit;font-weight:600;padding:8px 16px;border-radius:8px;border:1px solid #1d4ed8;background:#2563eb;color:#fff;cursor:pointer}
.vlab-btn:hover:not(:disabled){background:#1d4ed8}
.vlab-btn:disabled{opacity:.45;cursor:not-allowed}
.vlab-btn-secondary{background:#fff;color:#1d4ed8}
.vlab-btn-secondary:hover:not(:disabled){background:#eaf1ff}
.vlab-btn:focus-visible,.vlab-root input:focus-visible,.vlab-root textarea:focus-visible,.vlab-drag-handle:focus-visible,.vlab-canvas:focus-visible{outline:3px solid #f59e0b;outline-offset:2px}
.vlab-feedback{margin:10px 0 0;font-size:.92rem;min-height:1.2em}
.vlab-feedback.is-correct{color:#11642c;font-weight:700}
.vlab-feedback.is-wrong{color:#9c1c1c;font-weight:700}
.vlab-feedback.is-neutral{color:#52657c}
.vlab-canvas-wrap{margin:0 0 10px}
.vlab-canvas{display:block;width:100%;height:auto;background:#eef5ff;border:1px solid #b8cadd;border-radius:10px;touch-action:none;cursor:ew-resize}
.vlab-canvas-caption{font-size:.88rem;color:#52657c;margin:8px 0 0}
.vlab-drag-track{position:relative;height:34px;margin:6px 0 12px;background:#dde6f2;border-radius:99px;touch-action:none}
.vlab-drag-hint{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:.8rem;color:#52657c;pointer-events:none}
.vlab-drag-handle{position:absolute;top:2px;width:30px;height:30px;margin-left:-15px;border-radius:50%;background:#2563eb;border:2px solid #fff;box-shadow:0 1px 4px rgba(15,35,70,.35);cursor:ew-resize;padding:0}
.vlab-control{margin:0 0 12px}
.vlab-control-label{display:block;font-weight:600;font-size:.95rem;margin:0 0 4px}
.vlab-control-row{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.vlab-slider{flex:1 1 200px;accent-color:#2563eb;height:28px}
.vlab-number{width:96px;padding:6px;border:1px solid #aebfd6;border-radius:7px;font:inherit;background:#fff}
.vlab-output{font-weight:700;min-width:76px}
.vlab-unit{color:#52657c;font-size:.88rem}
.vlab-steps{margin:0;padding-left:22px}
.vlab-step{margin:0 0 12px;padding:10px;border:1px solid #d7e1ee;border-radius:8px;background:#fff}
.vlab-step.is-current{border-color:#2563eb;box-shadow:0 0 0 2px #bcd2ff}
.vlab-step.is-done{opacity:.75;background:#edf7ef}
.vlab-step-title{font-weight:700;margin:0 0 2px}
.vlab-step-text{margin:0 0 2px}
.vlab-step-hint{font-size:.85rem;color:#52657c;margin:4px 0 0}
.vlab-step-btn{margin-top:6px}
.vlab-measures{width:100%;border-collapse:collapse;background:#fff}
.vlab-measures caption{text-align:left;font-weight:700;padding:0 0 8px}
.vlab-measures th,.vlab-measures td{border:1px solid #d7e1ee;padding:8px 10px;text-align:left}
.vlab-measures thead th{background:#e8f0fb}
.vlab-measure-value{font-weight:700;font-variant-numeric:tabular-nums}
.vlab-choices{border:0;margin:0;padding:0}
.vlab-choices legend{font-weight:700;margin:0 0 8px;padding:0}
.vlab-choice{display:flex;gap:9px;align-items:flex-start;padding:8px 10px;margin:0 0 8px;border:1px solid #d7e1ee;border-radius:8px;background:#fff;cursor:pointer}
.vlab-choice:has(input:checked){border-color:#2563eb;background:#eaf1ff}
.vlab-choice input{margin-top:3px;accent-color:#2563eb;width:18px;height:18px}
.vlab-empty{color:#52657c;font-size:.92rem;margin:0}
.vlab-sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (prefers-color-scheme:dark){
.vlab-root{background:#101826;color:#e8eef7;border-color:#2c3e59}
.vlab-subtitle,.vlab-status,.vlab-panel-hint,.vlab-canvas-caption,.vlab-step-hint,.vlab-empty,.vlab-unit{color:#a9bcd4}
.vlab-panel{background:#162134;border-color:#2c3e59}
.vlab-hypothesis-input,.vlab-number,.vlab-step,.vlab-choice,.vlab-measures{background:#101826;color:#e8eef7;border-color:#2c3e59}
.vlab-measures thead th{background:#1d2c46}
.vlab-progress{background:#243650}
.vlab-drag-track{background:#243650}
.vlab-canvas{background:#18304f;border-color:#33507a}
}
`;

  /* ---------------- small utilities ---------------- */

  function isFiniteNumber(n) {
    return typeof n === 'number' && isFinite(n);
  }

  function toNumber(v, fallback) {
    var n = typeof v === 'number' ? v : parseFloat(v);
    return isFiniteNumber(n) ? n : fallback;
  }

  function clamp(v, min, max) {
    if (v < min) return min;
    if (v > max) return max;
    return v;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function cloneValues(values) {
    var out = {};
    Object.keys(values).forEach(function (k) { out[k] = values[k]; });
    return out;
  }

  function decimalsForStep(step) {
    var s = String(step);
    var dot = s.indexOf('.');
    if (dot < 0) return 0;
    var exp = s.indexOf('e');
    var end = exp > dot ? exp : s.length;
    return end - dot - 1;
  }

  function snapToStep(varDef, value) {
    var v = clamp(toNumber(value, varDef.value), varDef.min, varDef.max);
    if (varDef.step > 0) {
      var steps = Math.round((v - varDef.min) / varDef.step);
      v = varDef.min + steps * varDef.step;
      v = parseFloat(v.toFixed(10));
    }
    return clamp(v, varDef.min, varDef.max);
  }

  function formatValue(varDef, value) {
    var dec = varDef.decimals;
    if (dec === null || dec === undefined) dec = decimalsForStep(varDef.step);
    var text = isFiniteNumber(value) ? value.toFixed(dec) : String(value);
    return text + (varDef.unit ? ' ' + varDef.unit : '');
  }

  function safeCall(fn, arg, fallback) {
    try {
      var r = fn(arg);
      return r === undefined ? fallback : r;
    } catch (err) {
      return fallback;
    }
  }

  function createEl(doc, tag, className, text, attrs) {
    var el = doc.createElement(tag);
    if (className) el.className = className;
    if (text !== null && text !== undefined) el.textContent = text;
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] !== null && attrs[k] !== undefined) el.setAttribute(k, String(attrs[k]));
      });
    }
    return el;
  }

  function append(parent, child) {
    parent.appendChild(child);
    return child;
  }

  function clearChildren(el) {
    while (el && el.firstChild && typeof el.removeChild === 'function') {
      el.removeChild(el.firstChild);
    }
  }

  function setDisabled(el, disabled) {
    el.disabled = !!disabled;
    el.setAttribute('aria-disabled', disabled ? 'true' : 'false');
  }

  function invokeCallback(config, name, args) {
    var fn = config ? config[name] : null;
    if (typeof fn !== 'function') return;
    try { fn.apply(null, args || []); } catch (err) { /* lesson callback must not break the lab */ }
  }

  function resolveDoc(el) {
    if (el && el.ownerDocument) return el.ownerDocument;
    if (root && root.document) return root.document;
    if (typeof document !== 'undefined') return document;
    return null;
  }

  function ensureStyles(doc) {
    if (!doc || doc.__vlabStylesInjected) return;
    doc.__vlabStylesInjected = true;
    var styleEl = doc.createElement('style');
    styleEl.setAttribute('type', 'text/css');
    styleEl.setAttribute('id', 'vlab-engine-style');
    styleEl.textContent = VLAB_CSS;
    var host = doc.head || doc.documentElement || doc.body;
    if (host && host.appendChild) host.appendChild(styleEl);
  }

  /* ---------------- config normalisation ---------------- */

  function normalizeVariable(raw, idx) {
    var v = (raw && typeof raw === 'object') ? raw : { label: String(raw || '') };
    var id = v.id || v.name || ('var' + (idx + 1));
    var min = toNumber(v.min, 0);
    var max = toNumber(v.max, 100);
    if (max <= min) max = min + 1;
    var step = toNumber(v.step, (max - min) / 100);
    if (!(step > 0)) step = 1;
    var supplied = v.value !== undefined ? v.value : (v.default !== undefined ? v.default : undefined);
    var fallback = supplied === undefined ? min + (max - min) / 2 : supplied;
    var def = {
      id: String(id),
      label: String(v.label || v.title || id),
      min: min,
      max: max,
      step: step,
      unit: v.unit ? String(v.unit) : '',
      decimals: (v.decimals === undefined || v.decimals === null) ? null : Math.max(0, Math.round(toNumber(v.decimals, 0))),
      slider: v.slider !== false && v.control !== 'number' && v.type !== 'number',
      draggable: v.draggable === true,
      hint: v.hint ? String(v.hint) : ''
    };
    def.value = snapToStep(def, fallback);
    def.defaultValue = def.value;
    if (v.draggable === undefined && idx === 0) def.draggable = true;
    return def;
  }

  function normalizeVariables(raw) {
    var list = Array.isArray(raw) ? raw : [];
    return list.map(function (v, i) { return normalizeVariable(v, i); });
  }

  function normalizeStep(raw, idx) {
    var s = (raw && typeof raw === 'object') ? raw : { text: String(raw || '') };
    var text = String(s.text || s.instruction || s.title || s.label || '');
    var title = (s.title && s.text) ? String(s.title) : '';
    var check = null;
    if (typeof s.check === 'function') check = s.check;
    else if (typeof s.condition === 'function') check = s.condition;
    else if (typeof s.when === 'function') check = s.when;
    else if (typeof s.test === 'function') check = s.test;
    else if (typeof s.requires === 'function') check = s.requires;
    return {
      id: String(s.id || ('step' + (idx + 1))),
      title: title,
      text: text,
      hint: s.hint ? String(s.hint) : '',
      blockedHint: s.blockedHint ? String(s.blockedHint) : 'Adjust the controls above until this step can be completed.',
      check: check
    };
  }

  function normalizeSteps(config) {
    var raw = config.steps || config.procedure || config.procedureSteps || [];
    var list = Array.isArray(raw) ? raw : [];
    return list.map(function (s, i) { return normalizeStep(s, i); });
  }

  function normalizeMeasure(raw, idx) {
    var m = (raw && typeof raw === 'object') ? raw : { label: String(raw || '') };
    var formula = null;
    if (typeof m.formula === 'function' || typeof m.formula === 'string') formula = m.formula;
    else if (typeof m.compute === 'function') formula = m.compute;
    else if (typeof m.fn === 'function') formula = m.fn;
    else if (typeof m.expression === 'string') formula = m.expression;
    return {
      id: String(m.id || m.name || ('measure' + (idx + 1))),
      label: String(m.label || m.title || m.id || ('Measure ' + (idx + 1))),
      unit: m.unit ? String(m.unit) : '',
      decimals: (m.decimals === undefined || m.decimals === null) ? 2 : Math.max(0, Math.round(toNumber(m.decimals, 2))),
      formula: formula,
      format: (typeof m.format === 'function') ? m.format : null,
      note: m.note ? String(m.note) : ''
    };
  }

  function normalizeMeasures(raw) {
    var list = Array.isArray(raw) ? raw : [];
    return list.map(function (m, i) { return normalizeMeasure(m, i); });
  }

  function normalizeChoice(raw, idx) {
    if (raw && typeof raw === 'object') {
      var text = raw.text || raw.label || raw.value || String(raw.id || '');
      return { id: String(raw.id || raw.value || ('choice' + (idx + 1))), text: String(text) };
    }
    return { id: 'choice' + (idx + 1), text: String(raw) };
  }

  function resolveAnswerIndex(conclusion, choices) {
    var ans = conclusion.answer;
    if (ans === undefined) ans = conclusion.correctIndex;
    if (ans === undefined) ans = conclusion.correct;
    if (ans === undefined) ans = conclusion.answerIndex;
    if (typeof ans === 'number' && isFinite(ans)) return clamp(Math.round(ans), 0, Math.max(0, choices.length - 1));
    if (typeof ans === 'string') {
      for (var i = 0; i < choices.length; i++) {
        if (choices[i].id === ans || choices[i].text === ans) return i;
      }
      var n = parseInt(ans, 10);
      if (!isNaN(n)) return clamp(n, 0, Math.max(0, choices.length - 1));
    }
    if (ans && typeof ans === 'object') {
      for (var j = 0; j < choices.length; j++) {
        if (choices[j].id === ans.id || choices[j].text === ans.text) return j;
      }
    }
    return 0;
  }

  function normalizeConclusion(raw) {
    var c = (raw && typeof raw === 'object') ? raw : {};
    var rawChoices = c.choices || c.options || c.answers || [];
    var choices = (Array.isArray(rawChoices) ? rawChoices : []).map(function (ch, i) { return normalizeChoice(ch, i); });
    return {
      question: String(c.question || c.prompt || ''),
      choices: choices,
      answerIndex: choices.length ? resolveAnswerIndex(c, choices) : -1,
      explanation: c.explanation ? String(c.explanation) : '',
      correctFeedback: String(c.correctFeedback || c.correctMessage || 'Correct — well done.'),
      wrongFeedback: String(c.wrongFeedback || c.wrongMessage || 'Not quite — try again.')
    };
  }

  function normalizeApparatus(config) {
    var a = (config.apparatus && typeof config.apparatus === 'object') ? config.apparatus : {};
    var type = String(a.type || config.apparatusType || config.type || 'generic').toLowerCase();
    var draw = null;
    if (typeof a.draw === 'function') draw = a.draw;
    else if (typeof config.drawApparatus === 'function') draw = config.drawApparatus;
    else if (typeof a.drawFn === 'function') draw = a.drawFn;
    return {
      type: type,
      draw: draw,
      caption: String(a.caption || config.apparatusCaption || ''),
      width: Math.round(toNumber(a.width, 640)),
      height: Math.round(toNumber(a.height, 360))
    };
  }

  function normalizeHypothesis(config) {
    var h = config.hypothesis;
    if (h && typeof h === 'object') {
      return {
        prompt: String(h.prompt || h.question || h.text || 'Write your hypothesis:'),
        placeholder: String(h.placeholder || 'I think that … because …'),
        initial: String(h.value || h.initial || '')
      };
    }
    if (typeof h === 'string' && h) {
      return { prompt: h, placeholder: 'I think that … because …', initial: '' };
    }
    if (typeof config.hypothesisPrompt === 'string') {
      return { prompt: config.hypothesisPrompt, placeholder: 'I think that … because …', initial: '' };
    }
    return { prompt: 'Write your hypothesis:', placeholder: 'I think that … because …', initial: '' };
  }

  function evaluateMeasure(measure, values) {
    var formula = measure.formula;
    if (formula === null || formula === undefined) return null;
    var snapshot = cloneValues(values);
    try {
      if (typeof formula === 'function') return formula(snapshot);
      if (typeof formula === 'string') {
        var trimmed = formula.trim();
        if (!trimmed) return null;
        var fn = new Function('v', 'values', 'return (' + trimmed + ');');
        return fn(snapshot, snapshot);
      }
    } catch (err) {
      return null;
    }
    return null;
  }

  function formatMeasure(measure, raw, values) {
    if (measure.format) {
      var formatted = safeCall(function (vals) { return measure.format(raw, vals); }, cloneValues(values), null);
      if (formatted !== null && formatted !== undefined) return String(formatted);
    }
    if (raw === null || raw === undefined) return '—';
    if (typeof raw === 'number') {
      if (!isFinite(raw)) return '—';
      return raw.toFixed(measure.decimals);
    }
    return String(raw);
  }

  function stepSatisfied(step, values) {
    if (!step.check) return true;
    var r = safeCall(step.check, cloneValues(values), false);
    return !!r;
  }

  function fractionOf(varDef, values) {
    if (!varDef) return 0;
    var span = varDef.max - varDef.min;
    if (!(span > 0)) return 0;
    return clamp((values[varDef.id] - varDef.min) / span, 0, 1);
  }

  /* ---------------- built-in apparatus drawings ---------------- */

  function primaryVar(vars, preferredIds) {
    var i;
    var id;
    for (i = 0; i < preferredIds.length; i++) {
      id = preferredIds[i];
      for (var j = 0; j < vars.length; j++) {
        if (vars[j].id === id) return vars[j];
      }
    }
    return vars.length ? vars[0] : null;
  }

  function averageFraction(vars, values) {
    if (!vars.length) return 0;
    var sum = 0;
    vars.forEach(function (v) { sum += fractionOf(v, values); });
    return sum / vars.length;
  }

  function findVar(vars, id) {
    for (var i = 0; i < vars.length; i++) {
      if (vars[i].id === id) return vars[i];
    }
    return null;
  }

  function drawBeaker(ctx, w, h, values, helpers) {
    var vars = helpers.vars;
    var v = primaryVar(vars, ['volume', 'amount', 'concentration', 'liquid']);
    var frac = fractionOf(v, values);
    var left = w * 0.30;
    var right = w * 0.70;
    var top = h * 0.16;
    var bottom = h * 0.86;
    var liquidTop = lerp(bottom, top + (bottom - top) * 0.18, frac);
    ctx.fillStyle = '#dff1ff';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#5aa9e6';
    ctx.fillRect(left + 6, liquidTop, right - left - 12, bottom - liquidTop - 4);
    ctx.strokeStyle = '#23415e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(left + 10, bottom);
    ctx.lineTo(right - 10, bottom);
    ctx.lineTo(right, top);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(35,65,94,.45)';
    ctx.lineWidth = 2;
    for (var i = 1; i <= 4; i++) {
      var y = lerp(top, bottom, i / 5);
      ctx.beginPath();
      ctx.moveTo(left + 14, y);
      ctx.lineTo(left + 34, y);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,255,255,.75)';
    for (var b = 0; b < 9; b++) {
      var bx = left + 20 + ((b * 53) % Math.max(1, Math.round(right - left - 40)));
      var by = liquidTop + 12 + ((b * 37) % Math.max(1, Math.round(bottom - liquidTop - 20)));
      if (by < bottom - 8) {
        ctx.beginPath();
        ctx.arc(bx, by, 3 + (b % 3) * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.fillStyle = '#17202b';
    ctx.font = '600 16px system-ui, sans-serif';
    ctx.fillText(v ? (v.label + ': ' + helpers.formatValue(v, values[v.id])) : 'Beaker', left, top - 12);
  }

  function drawCircuit(ctx, w, h, values, helpers) {
    var vars = helpers.vars;
    var v = primaryVar(vars, ['voltage', 'volts', 'current', 'brightness']);
    var frac = fractionOf(v, values);
    var x1 = w * 0.14;
    var x2 = w * 0.86;
    var y1 = h * 0.20;
    var y2 = h * 0.80;
    var cx = w * 0.50;
    var cy = h * 0.20;
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#23415e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1, y2);
    ctx.lineTo(x2, y2);
    ctx.lineTo(x2, y1);
    ctx.moveTo(x2, y1);
    ctx.lineTo(cx + 34, cy);
    ctx.moveTo(cx - 34, cy);
    ctx.lineTo(x1, y1);
    ctx.stroke();
    ctx.fillStyle = '#23415e';
    ctx.fillRect(x1 - 8, y1 - 22, 16, 44);
    ctx.fillStyle = '#c98a2e';
    ctx.fillRect(x1 + 12, y1 - 14, 10, 28);
    ctx.fillStyle = '#17202b';
    ctx.font = '600 15px system-ui, sans-serif';
    ctx.fillText('Battery', x1 - 26, y1 - 34);
    var glow = 30 + Math.round(frac * 70);
    ctx.fillStyle = 'rgba(255,214,64,.35)';
    ctx.beginPath();
    ctx.arc(cx, cy, glow, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = frac > 0.03 ? '#ffd64a' : '#dbe4ef';
    ctx.beginPath();
    ctx.arc(cx, cy, 30, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#23415e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, 30, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - 16, cy + 12);
    ctx.lineTo(cx + 16, cy - 12);
    ctx.stroke();
    ctx.fillStyle = '#17202b';
    ctx.font = '600 16px system-ui, sans-serif';
    ctx.fillText(v ? (v.label + ': ' + helpers.formatValue(v, values[v.id])) : 'Circuit', w * 0.36, h * 0.66);
  }

  function drawRamp(ctx, w, h, values, helpers) {
    var vars = helpers.vars;
    var v = primaryVar(vars, ['angle', 'height', 'incline', 'slope']);
    var frac = fractionOf(v, values);
    var groundY = h * 0.84;
    var x1 = w * 0.12;
    var x2 = w * 0.88;
    var topY = lerp(groundY - 14, h * 0.18, frac);
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#9db8d2';
    ctx.beginPath();
    ctx.moveTo(x1, groundY);
    ctx.lineTo(x2, groundY);
    ctx.lineTo(x2, topY);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#6b4632';
    ctx.fillRect(x1 - 18, groundY, x2 - x1 + 36, 10);
    ctx.strokeStyle = '#23415e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x1, groundY);
    ctx.lineTo(x2, topY);
    ctx.stroke();
    var t = 0.22 + frac * 0.35;
    var ballX = lerp(x1, x2, t);
    var ballY = lerp(groundY, topY, t) - 18;
    ctx.fillStyle = '#e05252';
    ctx.beginPath();
    ctx.arc(ballX, ballY, 17, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#7a1f1f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(ballX, ballY, 17, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#17202b';
    ctx.font = '600 16px system-ui, sans-serif';
    ctx.fillText(v ? (v.label + ': ' + helpers.formatValue(v, values[v.id])) : 'Ramp', x1, h * 0.12);
    ctx.font = '14px system-ui, sans-serif';
    ctx.fillText('Ball', ballX - 14, ballY - 26);
  }

  function drawPlant(ctx, w, h, values, helpers) {
    var vars = helpers.vars;
    var growth = averageFraction(vars, values);
    var lightVar = findVar(vars, 'light');
    var sunFrac = lightVar ? fractionOf(lightVar, values) : growth;
    var potTop = h * 0.78;
    var potBottom = h * 0.94;
    var potW = w * 0.34;
    var potX = w * 0.5 - potW / 2;
    var stemTop = lerp(potTop - 10, h * 0.16, Math.max(0.12, growth));
    var stemX = w * 0.5;
    ctx.fillStyle = '#dff3ff';
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = 'rgba(255,214,64,' + (0.25 + sunFrac * 0.65).toFixed(2) + ')';
    ctx.beginPath();
    ctx.arc(w * 0.82, h * 0.18, 24 + sunFrac * 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#c98a2e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(w * 0.82, h * 0.18, 24 + sunFrac * 16, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#7a4a21';
    ctx.fillRect(potX - 8, potTop, potW + 16, 12);
    ctx.fillStyle = '#b0612f';
    ctx.beginPath();
    ctx.moveTo(potX, potTop + 10);
    ctx.lineTo(potX + potW, potTop + 10);
    ctx.lineTo(potX + potW * 0.82, potBottom);
    ctx.lineTo(potX + potW * 0.18, potBottom);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#2e7d32';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(stemX, potTop);
    ctx.lineTo(stemX, stemTop);
    ctx.stroke();
    ctx.fillStyle = '#43a047';
    var leafCount = 2 + Math.round(growth * 4);
    for (var i = 0; i < leafCount; i++) {
      var ly = lerp(potTop - 14, stemTop + 16, leafCount > 1 ? i / (leafCount - 1) : 0);
      var side = i % 2 === 0 ? -1 : 1;
      var lw = 34 + growth * 30;
      ctx.beginPath();
      ctx.moveTo(stemX, ly);
      ctx.quadraticCurveTo(stemX + side * lw, ly - 14, stemX + side * (lw + 10), ly + 8);
      ctx.quadraticCurveTo(stemX + side * lw * 0.4, ly + 16, stemX, ly + 6);
      ctx.closePath();
      ctx.fill();
    }
    ctx.fillStyle = '#17202b';
    ctx.font = '600 16px system-ui, sans-serif';
    ctx.fillText('Plant height follows the controls', w * 0.08, h * 0.10);
  }

  function drawGeneric(ctx, w, h, values, helpers) {
    var vars = helpers.vars;
    ctx.fillStyle = '#eef5ff';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#8fb0d8';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, w - 20, h - 20);
    ctx.fillStyle = '#17202b';
    ctx.font = '600 16px system-ui, sans-serif';
    ctx.fillText('Virtual apparatus', 22, 34);
    var barX = 22;
    var barMaxW = Math.max(60, w - 260);
    vars.forEach(function (v, i) {
      var y = 64 + i * 34;
      if (y > h - 30) return;
      var frac = fractionOf(v, values);
      ctx.font = '14px system-ui, sans-serif';
      ctx.fillStyle = '#17202b';
      ctx.fillText(v.label, barX, y);
      ctx.fillStyle = '#d7e1ee';
      ctx.fillRect(barX, y + 6, barMaxW, 14);
      ctx.fillStyle = '#2563eb';
      ctx.fillRect(barX, y + 6, barMaxW * frac, 14);
      ctx.fillStyle = '#17202b';
      ctx.fillText(helpers.formatValue(v, values[v.id]), barX + barMaxW + 12, y + 18);
    });
    if (!vars.length) {
      ctx.font = '14px system-ui, sans-serif';
      ctx.fillText('No variables configured.', 22, 70);
    }
  }

  function drawBuiltin(type, ctx, w, h, values, helpers) {
    if (type === 'beaker') { drawBeaker(ctx, w, h, values, helpers); return; }
    if (type === 'circuit') { drawCircuit(ctx, w, h, values, helpers); return; }
    if (type === 'ramp') { drawRamp(ctx, w, h, values, helpers); return; }
    if (type === 'plant') { drawPlant(ctx, w, h, values, helpers); return; }
    drawGeneric(ctx, w, h, values, helpers);
  }

  /* ---------------- mount() ---------------- */

  function on(el, eventName, handler) {
    if (el && typeof el.addEventListener === 'function') el.addEventListener(eventName, handler);
  }

  function pointerFractionX(event, target, fallbackWidth) {
    var width = (target && typeof target.clientWidth === 'number' && target.clientWidth > 0)
      ? target.clientWidth
      : (fallbackWidth || 640);
    var x = null;
    if (event && typeof event.offsetX === 'number') x = event.offsetX;
    else if (event && typeof event.clientX === 'number' && target && typeof target.getBoundingClientRect === 'function') {
      var rect = null;
      try { rect = target.getBoundingClientRect(); } catch (err) { rect = null; }
      if (rect && typeof rect.left === 'number' && rect.width > 0) {
        x = ((event.clientX - rect.left) / rect.width) * width;
        return clamp(x / width, 0, 1);
      }
    }
    if (x === null || x === undefined) return null;
    return clamp(x / width, 0, 1);
  }

  function keyboardAdjust(varDef, event, applyValue) {
    var delta = 0;
    var key = event && event.key ? String(event.key) : '';
    var mult = (event && event.shiftKey) ? 10 : 1;
    if (key === 'ArrowRight' || key === 'ArrowUp') delta = varDef.step * mult;
    else if (key === 'ArrowLeft' || key === 'ArrowDown') delta = -varDef.step * mult;
    else if (key === 'Home') { applyValue(varDef.min); if (event.preventDefault) event.preventDefault(); return true; }
    else if (key === 'End') { applyValue(varDef.max); if (event.preventDefault) event.preventDefault(); return true; }
    else if (key === 'PageUp') delta = varDef.step * 10;
    else if (key === 'PageDown') delta = -varDef.step * 10;
    else return false;
    if (event.preventDefault) event.preventDefault();
    return applyValue(delta === 0 ? varDef.min : undefined, delta);
  }

  function mount(el, config) {
    if (!el || typeof el.appendChild !== 'function') {
      throw new TypeError('VLabEngine.mount requires a DOM element');
    }
    if (!config || typeof config !== 'object') {
      throw new TypeError('VLabEngine.mount requires a config object');
    }
    var doc = resolveDoc(el);
    if (!doc) throw new TypeError('VLabEngine.mount requires a document');
    ensureStyles(doc);
    mountCounter += 1;
    var uid = 'vlab' + mountCounter + '-';

    var variables = normalizeVariables(config.variables);
    var steps = normalizeSteps(config);
    var measures = normalizeMeasures(config.measures);
    var conclusion = normalizeConclusion(config.conclusion);
    var apparatus = normalizeApparatus(config);
    var hypothesisCfg = normalizeHypothesis(config);
    var title = String(config.title || 'Virtual Lab');
    var subtitle = config.subtitle ? String(config.subtitle) : '';

    var draggableVar = null;
    variables.forEach(function (v) { if (!draggableVar && v.draggable) draggableVar = v; });
    if (!draggableVar && variables.length) draggableVar = variables[0];

    var state = {
      values: {},
      hypothesis: hypothesisCfg.initial || '',
      stepsDone: steps.map(function () { return false; }),
      currentStep: 0,
      dragging: false,
      destroyed: false,
      lastMeasures: {},
      conclusion: { selected: -1, attempts: 0, correct: false, answered: false }
    };
    variables.forEach(function (v) { state.values[v.id] = v.defaultValue; });

    var refs = {
      controls: {},
      stepItems: [],
      measureValues: {},
      choiceInputs: [],
      canvas: null,
      dragTrack: null,
      dragHandle: null,
      hypothesisInput: null,
      hypothesisFeedback: null,
      conclusionFeedback: null,
      checkButton: null,
      retryButton: null,
      status: null,
      progressFill: null,
      progressBar: null,
      live: null
    };

    function announce(message) {
      if (refs.live) refs.live.textContent = message;
    }

    function findVariable(id) {
      for (var i = 0; i < variables.length; i++) {
        if (variables[i].id === id) return variables[i];
      }
      return null;
    }

    function computeMeasures() {
      var out = {};
      measures.forEach(function (m) { out[m.id] = evaluateMeasure(m, state.values); });
      state.lastMeasures = out;
      return out;
    }

    function updateMeasures() {
      var raw = computeMeasures();
      measures.forEach(function (m) {
        var cell = refs.measureValues[m.id];
        if (cell) cell.textContent = formatMeasure(m, raw[m.id], state.values);
      });
      return raw;
    }

    function redraw() {
      if (!refs.canvas) return;
      var ctx = null;
      try {
        if (typeof refs.canvas.getContext === 'function') ctx = refs.canvas.getContext('2d');
      } catch (err) { ctx = null; }
      if (!ctx) return;
      var w = toNumber(refs.canvas.width, apparatus.width) || apparatus.width;
      var h = toNumber(refs.canvas.height, apparatus.height) || apparatus.height;
      var snapshot = cloneValues(state.values);
      var helpers = {
        vars: variables,
        clamp: clamp,
        lerp: lerp,
        frac: function (varDef) { return fractionOf(varDef, snapshot); },
        fractionOf: function (varDef) { return fractionOf(varDef, snapshot); },
        formatValue: formatValue,
        findVar: function (id) { return findVar(variables, id); }
      };
      try {
        if (ctx.clearRect) ctx.clearRect(0, 0, w, h);
        if (apparatus.draw) apparatus.draw(ctx, w, h, snapshot, helpers);
        else drawBuiltin(apparatus.type, ctx, w, h, snapshot, helpers);
      } catch (err) {
        try { drawGeneric(ctx, w, h, snapshot, helpers); } catch (ignored) { /* canvas stub may be partial */ }
      }
      refs.canvas.setAttribute('aria-label',
        'Apparatus: ' + apparatus.type + '. ' +
        variables.map(function (v) { return v.label + ' ' + formatValue(v, snapshot[v.id]); }).join(', '));
    }

    function syncControls() {
      variables.forEach(function (v) {
        var c = refs.controls[v.id];
        if (!c) return;
        var val = state.values[v.id];
        if (c.slider) c.slider.value = String(val);
        if (c.number) c.number.value = String(val);
        if (c.output) c.output.textContent = formatValue(v, val);
        if (c.slider) c.slider.setAttribute('aria-valuetext', formatValue(v, val));
      });
      if (draggableVar && refs.dragHandle) {
        var frac = fractionOf(draggableVar, state.values);
        if (refs.dragHandle.style) refs.dragHandle.style.left = (frac * 100).toFixed(2) + '%';
        refs.dragHandle.setAttribute('aria-valuenow', String(state.values[draggableVar.id]));
        refs.dragHandle.setAttribute('aria-valuetext', formatValue(draggableVar, state.values[draggableVar.id]));
        refs.dragHandle.setAttribute('aria-label', 'Drag or use arrow keys: ' + draggableVar.label);
      }
    }

    function refreshAfterValueChange(changedId) {
      syncControls();
      updateMeasures();
      renderSteps();
      redraw();
      updateProgress();
      invokeCallback(config, 'onValueChange', [cloneValues(state.values), changedId]);
      invokeCallback(config, 'onMeasureChange', [cloneValues(state.lastMeasures), cloneValues(state.values)]);
    }

    function setValue(id, value) {
      if (state.destroyed) return false;
      var varDef = findVariable(String(id));
      if (!varDef) return false;
      var next = snapToStep(varDef, value);
      state.values[varDef.id] = next;
      refreshAfterValueChange(varDef.id);
      return true;
    }

    function setValueByFraction(varDef, frac) {
      if (!varDef) return false;
      var raw = lerp(varDef.min, varDef.max, clamp(toNumber(frac, 0), 0, 1));
      return setValue(varDef.id, raw);
    }

    function updateProgress() {
      var total = steps.length;
      var done = state.stepsDone.filter(function (d) { return d; }).length;
      var pct = total ? Math.round((done / total) * 100) : (state.conclusion.correct ? 100 : 0);
      if (refs.progressFill && refs.progressFill.style) refs.progressFill.style.width = pct + '%';
      if (refs.progressBar) {
        refs.progressBar.setAttribute('aria-valuenow', String(pct));
        refs.progressBar.setAttribute('aria-valuetext', pct + '% complete');
      }
      if (refs.status) {
        var text = total ? ('Procedure: step ' + Math.min(done + 1, total) + ' of ' + total +
          ' (' + done + ' completed)') : 'No procedure steps configured.';
        if (state.conclusion.correct) text += ' Conclusion answered correctly.';
        refs.status.textContent = text;
      }
      return pct;
    }

    function currentStepIndex() {
      for (var i = 0; i < steps.length; i++) {
        if (!state.stepsDone[i]) return i;
      }
      return steps.length;
    }

    function renderSteps() {
      var current = currentStepIndex();
      state.currentStep = current;
      refs.stepItems.forEach(function (item, idx) {
        var step = steps[idx];
        var done = !!state.stepsDone[idx];
        var isCurrent = idx === current;
        var satisfied = stepSatisfied(step, state.values);
        item.root.className = 'vlab-step' + (done ? ' is-done' : '') + (isCurrent ? ' is-current' : '');
        item.root.setAttribute('aria-current', isCurrent ? 'step' : 'false');
        item.num.textContent = done ? ('✓ ' + (idx + 1) + '.') : ((idx + 1) + '.');
        if (item.button) {
          item.button.textContent = done ? 'Completed' : 'Mark complete';
          setDisabled(item.button, done || !isCurrent || !satisfied);
          item.button.setAttribute('aria-label',
            done ? ('Step ' + (idx + 1) + ' completed') :
              ('Mark step ' + (idx + 1) + ' complete'));
        }
        if (item.blocked) {
          item.blocked.textContent = (!done && isCurrent && !satisfied) ? step.blockedHint : '';
        }
      });
      updateProgress();
    }

    function completeStepAt(idx) {
      if (state.destroyed) return false;
      if (idx < 0 || idx >= steps.length) return false;
      if (idx !== currentStepIndex()) return false;
      if (!stepSatisfied(steps[idx], state.values)) return false;
      state.stepsDone[idx] = true;
      renderSteps();
      var remaining = currentStepIndex();
      if (remaining >= steps.length) {
        announce('Procedure complete. Now answer the conclusion question.');
      } else {
        announce('Step ' + (idx + 1) + ' complete. Next: ' + steps[remaining].text);
      }
      invokeCallback(config, 'onStepComplete', [idx, steps[idx], cloneValues(state.values)]);
      if (remaining >= steps.length) {
        invokeCallback(config, 'onProcedureComplete', [cloneValues(state.values)]);
      }
      return true;
    }

    function completeCurrentStep() {
      return completeStepAt(currentStepIndex());
    }

    function setConclusionFeedback(kind, message) {
      if (!refs.conclusionFeedback) return;
      refs.conclusionFeedback.textContent = message;
      refs.conclusionFeedback.className = 'vlab-feedback' +
        (kind === 'correct' ? ' is-correct' : kind === 'wrong' ? ' is-wrong' : ' is-neutral');
      refs.conclusionFeedback.setAttribute('data-state', kind || 'neutral');
    }

    function selectConclusion(index) {
      if (state.destroyed) return false;
      if (state.conclusion.correct) return false;
      var n = Math.round(toNumber(index, -1));
      if (n < 0 || n >= conclusion.choices.length) return false;
      state.conclusion.selected = n;
      refs.choiceInputs.forEach(function (input, i) {
        input.checked = (i === n);
        if (input.setAttribute) input.setAttribute('aria-checked', i === n ? 'true' : 'false');
      });
      return true;
    }

    function checkConclusion() {
      if (state.destroyed) return { correct: false, attempts: state.conclusion.attempts };
      if (!conclusion.choices.length) {
        setConclusionFeedback('neutral', 'No conclusion question is configured for this lab.');
        return { correct: false, attempts: state.conclusion.attempts, noQuestion: true };
      }
      if (state.conclusion.correct) {
        return { correct: true, attempts: state.conclusion.attempts, selected: state.conclusion.selected };
      }
      if (state.conclusion.selected < 0) {
        setConclusionFeedback('neutral', 'Choose an answer first, then check.');
        announce('Choose an answer first.');
        return { correct: false, attempts: state.conclusion.attempts, noSelection: true };
      }
      state.conclusion.attempts += 1;
      state.conclusion.answered = true;
      var isCorrect = state.conclusion.selected === conclusion.answerIndex;
      if (isCorrect) {
        state.conclusion.correct = true;
        var msg = conclusion.correctFeedback;
        if (conclusion.explanation) msg += ' ' + conclusion.explanation;
        setConclusionFeedback('correct', msg);
        announce(msg);
        refs.choiceInputs.forEach(function (input) { setDisabled(input, true); });
        if (refs.checkButton) setDisabled(refs.checkButton, true);
        if (refs.retryButton) refs.retryButton.style.display = 'none';
      } else {
        setConclusionFeedback('wrong', conclusion.wrongFeedback + ' Try again.');
        announce(conclusion.wrongFeedback + ' Try again.');
        if (refs.retryButton) refs.retryButton.style.display = '';
      }
      updateProgress();
      var result = {
        correct: isCorrect,
        attempts: state.conclusion.attempts,
        selected: state.conclusion.selected,
        answerIndex: conclusion.answerIndex
      };
      invokeCallback(config, 'onConclusion', [result]);
      if (isCorrect) invokeCallback(config, 'onComplete', [result, cloneValues(state.values)]);
      return result;
    }

    function retryConclusion() {
      if (state.conclusion.correct) return false;
      state.conclusion.selected = -1;
      refs.choiceInputs.forEach(function (input) {
        input.checked = false;
        if (input.setAttribute) input.setAttribute('aria-checked', 'false');
      });
      setConclusionFeedback('neutral', 'Choose an answer, then check.');
      if (refs.retryButton) refs.retryButton.style.display = 'none';
      announce('Conclusion reset. Choose an answer and try again.');
      return true;
    }

    function getState() {
      var rawMeasures = {};
      measures.forEach(function (m) { rawMeasures[m.id] = state.lastMeasures[m.id]; });
      return {
        title: title,
        version: VERSION,
        values: cloneValues(state.values),
        measures: rawMeasures,
        hypothesis: state.hypothesis,
        currentStep: currentStepIndex(),
        completedSteps: steps.filter(function (s, i) { return state.stepsDone[i]; }).map(function (s) { return s.id; }),
        stepsDone: state.stepsDone.slice(),
        conclusion: {
          selected: state.conclusion.selected,
          answerIndex: conclusion.answerIndex,
          attempts: state.conclusion.attempts,
          correct: state.conclusion.correct,
          answered: state.conclusion.answered
        }
      };
    }

    function resetLab() {
      if (state.destroyed) return getState();
      variables.forEach(function (v) { state.values[v.id] = v.defaultValue; });
      state.hypothesis = hypothesisCfg.initial || '';
      if (refs.hypothesisInput) refs.hypothesisInput.value = state.hypothesis;
      if (refs.hypothesisFeedback) {
        refs.hypothesisFeedback.textContent = '';
        refs.hypothesisFeedback.className = 'vlab-feedback is-neutral';
      }
      state.stepsDone = steps.map(function () { return false; });
      state.conclusion = { selected: -1, attempts: 0, correct: false, answered: false };
      refs.choiceInputs.forEach(function (input) {
        input.checked = false;
        setDisabled(input, false);
        if (input.setAttribute) input.setAttribute('aria-checked', 'false');
      });
      if (refs.checkButton) setDisabled(refs.checkButton, false);
      if (refs.retryButton) refs.retryButton.style.display = 'none';
      setConclusionFeedback('neutral', '');
      syncControls();
      updateMeasures();
      renderSteps();
      redraw();
      updateProgress();
      announce('Lab reset.');
      invokeCallback(config, 'onReset', [cloneValues(state.values)]);
      return getState();
    }

    function destroyLab() {
      state.destroyed = true;
      state.dragging = false;
      if (rootEl.parentNode && typeof rootEl.parentNode.removeChild === 'function') {
        rootEl.parentNode.removeChild(rootEl);
      }
    }

    /* ---------------- build the DOM (in flow order) ---------------- */

    var rootEl = createEl(doc, 'section', 'vlab-root', null, {
      'aria-label': title,
      'data-vlab-version': VERSION
    });
    refs.live = createEl(doc, 'div', 'vlab-sr-only', '', {
      'aria-live': 'polite',
      'role': 'status'
    });
    append(rootEl, refs.live);

    append(rootEl, createEl(doc, 'h2', 'vlab-title', title));
    if (subtitle) append(rootEl, createEl(doc, 'p', 'vlab-subtitle', subtitle));

    refs.status = createEl(doc, 'p', 'vlab-status', '');
    append(rootEl, refs.status);
    refs.progressBar = createEl(doc, 'div', 'vlab-progress', null, {
      'role': 'progressbar',
      'aria-valuemin': '0',
      'aria-valuemax': '100',
      'aria-valuenow': '0',
      'aria-label': 'Lab progress'
    });
    refs.progressFill = createEl(doc, 'div', 'vlab-progress-fill', '');
    append(refs.progressBar, refs.progressFill);
    append(rootEl, refs.progressBar);

    /* 1 — hypothesis */
    var hypothesisPanel = createEl(doc, 'div', 'vlab-panel vlab-hypothesis');
    append(hypothesisPanel, createEl(doc, 'h3', 'vlab-panel-title', '1. Hypothesis'));
    var hypId = uid + 'hypothesis';
    var hypLabel = createEl(doc, 'label', 'vlab-control-label', hypothesisCfg.prompt, { 'for': hypId });
    hypLabel.htmlFor = hypId;
    append(hypothesisPanel, hypLabel);
    refs.hypothesisInput = createEl(doc, 'textarea', 'vlab-hypothesis-input', null, {
      'id': hypId,
      'rows': '3',
      'placeholder': hypothesisCfg.placeholder,
      'aria-label': hypothesisCfg.prompt
    });
    refs.hypothesisInput.value = state.hypothesis;
    on(refs.hypothesisInput, 'input', function () {
      state.hypothesis = refs.hypothesisInput.value || '';
    });
    on(refs.hypothesisInput, 'change', function () {
      state.hypothesis = refs.hypothesisInput.value || '';
    });
    append(hypothesisPanel, refs.hypothesisInput);
    refs.hypothesisFeedback = createEl(doc, 'p', 'vlab-feedback is-neutral', '', { 'role': 'status' });
    var hypRow = createEl(doc, 'div', 'vlab-row');
    var saveHypBtn = createEl(doc, 'button', 'vlab-btn', 'Save hypothesis', { 'type': 'button' });
    on(saveHypBtn, 'click', function () {
      state.hypothesis = (refs.hypothesisInput.value || '').trim();
      if (refs.hypothesisInput) refs.hypothesisInput.value = state.hypothesis;
      if (!state.hypothesis) {
        refs.hypothesisFeedback.textContent = 'Write a hypothesis first — what do you think will happen, and why?';
        refs.hypothesisFeedback.className = 'vlab-feedback is-neutral';
      } else {
        refs.hypothesisFeedback.textContent = 'Hypothesis saved. Now adjust the apparatus.';
        refs.hypothesisFeedback.className = 'vlab-feedback is-correct';
        announce('Hypothesis saved: ' + state.hypothesis);
      }
      invokeCallback(config, 'onHypothesis', [state.hypothesis]);
    });
    append(hypRow, saveHypBtn);
    append(hypothesisPanel, hypRow);
    append(hypothesisPanel, refs.hypothesisFeedback);
    append(rootEl, hypothesisPanel);

    /* 2 — apparatus canvas, drag surface and controls */
    var apparatusPanel = createEl(doc, 'div', 'vlab-panel vlab-apparatus-panel');
    append(apparatusPanel, createEl(doc, 'h3', 'vlab-panel-title', '2. Apparatus'));
    append(apparatusPanel, createEl(doc, 'p', 'vlab-panel-hint',
      'Change the controls. The apparatus, readings and procedure update live. ' +
      'You can drag across the picture, use the sliders, type a number, or use arrow keys.'));
    var canvasWrap = createEl(doc, 'div', 'vlab-canvas-wrap');
    var canvasId = uid + 'canvas';
    refs.canvas = createEl(doc, 'canvas', 'vlab-canvas', null, {
      'id': canvasId,
      'tabindex': '0',
      'role': 'img',
      'aria-label': 'Apparatus diagram'
    });
    refs.canvas.width = apparatus.width;
    refs.canvas.height = apparatus.height;
    if (refs.canvas.style) { refs.canvas.style.width = '100%'; refs.canvas.style.height = 'auto'; }
    refs.canvas.setAttribute('width', String(apparatus.width));
    refs.canvas.setAttribute('height', String(apparatus.height));
    append(canvasWrap, refs.canvas);
    append(apparatusPanel, canvasWrap);
    var captionText = apparatus.caption ||
      (draggableVar ? ('Drag horizontally to change ' + draggableVar.label.toLowerCase() + ', or use the controls below.') : '');
    if (captionText) append(apparatusPanel, createEl(doc, 'p', 'vlab-canvas-caption', captionText));

    if (draggableVar) {
      refs.dragTrack = createEl(doc, 'div', 'vlab-drag-track', null, {
        'aria-label': 'Drag to set ' + draggableVar.label
      });
      append(refs.dragTrack, createEl(doc, 'span', 'vlab-drag-hint',
        'Drag — ' + draggableVar.label + ' (' + formatValue(draggableVar, state.values[draggableVar.id]) + ')'));
      refs.dragHandle = createEl(doc, 'div', 'vlab-drag-handle', null, {
        'tabindex': '0',
        'role': 'slider',
        'aria-valuemin': String(draggableVar.min),
        'aria-valuemax': String(draggableVar.max),
        'aria-valuenow': String(state.values[draggableVar.id]),
        'aria-valuetext': formatValue(draggableVar, state.values[draggableVar.id]),
        'aria-label': 'Drag or use arrow keys: ' + draggableVar.label
      });
      append(refs.dragTrack, refs.dragHandle);
      append(apparatusPanel, refs.dragTrack);
    }

    var controlsBox = createEl(doc, 'div', 'vlab-controls');
    variables.forEach(function (varDef) {
      var box = createEl(doc, 'div', 'vlab-control');
      var controlId = uid + 'var-' + varDef.id;
      var labelEl = createEl(doc, 'label', 'vlab-control-label',
        varDef.label + (varDef.unit ? ' (' + varDef.unit + ')' : ''), { 'for': controlId });
      labelEl.htmlFor = controlId;
      append(box, labelEl);
      var row = createEl(doc, 'div', 'vlab-control-row');
      var entry = { def: varDef, slider: null, number: null, output: null };
      if (varDef.slider) {
        var slider = createEl(doc, 'input', 'vlab-slider', null, {
          'type': 'range',
          'id': controlId,
          'min': String(varDef.min),
          'max': String(varDef.max),
          'step': String(varDef.step),
          'aria-label': varDef.label,
          'aria-valuetext': formatValue(varDef, state.values[varDef.id])
        });
        slider.value = String(state.values[varDef.id]);
        (function (vd, sl) {
          on(sl, 'input', function () { setValue(vd.id, sl.value); });
          on(sl, 'change', function () { setValue(vd.id, sl.value); });
        })(varDef, slider);
        entry.slider = slider;
        append(row, slider);
      }
      var numberInput = createEl(doc, 'input', 'vlab-number', null, {
        'type': 'number',
        'min': String(varDef.min),
        'max': String(varDef.max),
        'step': String(varDef.step),
        'aria-label': varDef.label + ' value',
        'value': String(state.values[varDef.id])
      });
      numberInput.value = String(state.values[varDef.id]);
      (function (vd, ni) {
        on(ni, 'input', function () {
          var n = parseFloat(ni.value);
          if (isFinite(n)) setValue(vd.id, n);
        });
        on(ni, 'change', function () {
          var n2 = parseFloat(ni.value);
          if (isFinite(n2)) setValue(vd.id, n2);
        });
      })(varDef, numberInput);
      entry.number = numberInput;
      append(row, numberInput);
      entry.output = createEl(doc, 'output', 'vlab-output', formatValue(varDef, state.values[varDef.id]), {
        'aria-live': 'off'
      });
      append(row, entry.output);
      if (varDef.unit) append(row, createEl(doc, 'span', 'vlab-unit', varDef.unit));
      refs.controls[varDef.id] = entry;
      append(box, row);
      if (varDef.hint) append(box, createEl(doc, 'p', 'vlab-panel-hint', varDef.hint));
      append(controlsBox, box);
    });
    if (!variables.length) {
      append(controlsBox, createEl(doc, 'p', 'vlab-empty', 'No controls configured for this lab.'));
    }
    append(apparatusPanel, controlsBox);
    append(rootEl, apparatusPanel);

    /* 3 — stepwise procedure checklist */
    var procedurePanel = createEl(doc, 'div', 'vlab-panel vlab-procedure');
    append(procedurePanel, createEl(doc, 'h3', 'vlab-panel-title', '3. Procedure'));
    append(procedurePanel, createEl(doc, 'p', 'vlab-panel-hint',
      'Complete each step in order. A step unlocks when the readings allow it.'));
    if (steps.length) {
      var stepsList = createEl(doc, 'ol', 'vlab-steps');
      steps.forEach(function (step, idx) {
        var li = createEl(doc, 'li', 'vlab-step');
        var head = createEl(doc, 'div', 'vlab-row');
        var num = createEl(doc, 'span', 'vlab-step-num', (idx + 1) + '.');
        append(head, num);
        if (step.title) append(head, createEl(doc, 'span', 'vlab-step-title', step.title));
        append(li, head);
        append(li, createEl(doc, 'p', 'vlab-step-text', step.text));
        if (step.hint) append(li, createEl(doc, 'p', 'vlab-step-hint', step.hint));
        var blocked = createEl(doc, 'p', 'vlab-step-hint', '');
        append(li, blocked);
        var btn = createEl(doc, 'button', 'vlab-btn vlab-btn-secondary vlab-step-btn', 'Mark complete', {
          'type': 'button',
          'aria-label': 'Mark step ' + (idx + 1) + ' complete'
        });
        (function (stepIdx, buttonEl) {
          on(buttonEl, 'click', function () { completeStepAt(stepIdx); });
        })(idx, btn);
        append(li, btn);
        refs.stepItems.push({ root: li, num: num, button: btn, blocked: blocked, step: step });
        append(stepsList, li);
      });
      append(procedurePanel, stepsList);
    } else {
      append(procedurePanel, createEl(doc, 'p', 'vlab-empty', 'No procedure steps configured.'));
    }
    append(rootEl, procedurePanel);

    /* 4 — live measurements table */
    var measuresPanel = createEl(doc, 'div', 'vlab-panel vlab-measures-panel');
    append(measuresPanel, createEl(doc, 'h3', 'vlab-panel-title', '4. Measurements'));
    append(measuresPanel, createEl(doc, 'p', 'vlab-panel-hint',
      'Readings update live as you change the controls.'));
    if (measures.length) {
      var table = createEl(doc, 'table', 'vlab-measures');
      append(table, createEl(doc, 'caption', null, config.measuresCaption ? String(config.measuresCaption) : 'Live measurements'));
      var thead = createEl(doc, 'thead');
      var headRow = createEl(doc, 'tr');
      append(headRow, createEl(doc, 'th', null, 'Measure', { 'scope': 'col' }));
      append(headRow, createEl(doc, 'th', null, 'Value', { 'scope': 'col' }));
      append(headRow, createEl(doc, 'th', null, 'Unit', { 'scope': 'col' }));
      append(thead, headRow);
      append(table, thead);
      var tbody = createEl(doc, 'tbody');
      measures.forEach(function (m) {
        var tr = createEl(doc, 'tr');
        append(tr, createEl(doc, 'td', 'vlab-measure-name', m.label));
        var valueCell = createEl(doc, 'td', 'vlab-measure-value-cell');
        var valueSpan = createEl(doc, 'span', 'vlab-measure-value', '—');
        append(valueCell, valueSpan);
        append(tr, valueCell);
        append(tr, createEl(doc, 'td', 'vlab-measure-unit', m.unit || '—'));
        refs.measureValues[m.id] = valueSpan;
        append(tbody, tr);
        if (m.note) {
          var noteRow = createEl(doc, 'tr');
          var noteCell = createEl(doc, 'td', 'vlab-step-hint', m.note, { 'colspan': '3' });
          append(noteRow, noteCell);
          append(tbody, noteRow);
        }
      });
      append(table, tbody);
      append(measuresPanel, table);
    } else {
      append(measuresPanel, createEl(doc, 'p', 'vlab-empty', 'No measurements configured.'));
    }
    append(rootEl, measuresPanel);

    /* 5 — conclusion question with instant feedback and retry */
    var conclusionPanel = createEl(doc, 'div', 'vlab-panel vlab-conclusion-panel');
    append(conclusionPanel, createEl(doc, 'h3', 'vlab-panel-title', '5. Conclusion'));
    if (conclusion.choices.length) {
      append(conclusionPanel, createEl(doc, 'p', 'vlab-panel-hint',
        'Answer from your measurements. Feedback is instant — a wrong answer lets you retry.'));
      var fieldset = createEl(doc, 'fieldset', 'vlab-choices');
      append(fieldset, createEl(doc, 'legend', null, conclusion.question || 'What is your conclusion?'));
      conclusion.choices.forEach(function (choice, idx) {
        var choiceId = uid + 'choice-' + idx;
        var choiceLabel = createEl(doc, 'label', 'vlab-choice', null, { 'for': choiceId });
        choiceLabel.htmlFor = choiceId;
        var radio = createEl(doc, 'input', null, null, {
          'type': 'radio',
          'id': choiceId,
          'name': uid + 'conclusion',
          'value': choice.id,
          'aria-label': choice.text,
          'aria-checked': 'false'
        });
        radio.checked = false;
        (function (choiceIdx, radioEl) {
          on(radioEl, 'input', function () { selectConclusion(choiceIdx); });
          on(radioEl, 'change', function () { selectConclusion(choiceIdx); });
          on(radioEl, 'click', function () { selectConclusion(choiceIdx); });
        })(idx, radio);
        append(choiceLabel, radio);
        append(choiceLabel, createEl(doc, 'span', 'vlab-choice-text', choice.text));
        refs.choiceInputs.push(radio);
        append(fieldset, choiceLabel);
      });
      append(conclusionPanel, fieldset);
      refs.conclusionFeedback = createEl(doc, 'p', 'vlab-feedback is-neutral', '', {
        'role': 'status',
        'aria-live': 'polite',
        'data-state': 'neutral'
      });
      append(conclusionPanel, refs.conclusionFeedback);
      var conclusionRow = createEl(doc, 'div', 'vlab-row');
      refs.checkButton = createEl(doc, 'button', 'vlab-btn', 'Check answer', { 'type': 'button' });
      on(refs.checkButton, 'click', function () { checkConclusion(); });
      append(conclusionRow, refs.checkButton);
      refs.retryButton = createEl(doc, 'button', 'vlab-btn vlab-btn-secondary', 'Retry', { 'type': 'button' });
      if (refs.retryButton.style) refs.retryButton.style.display = 'none';
      on(refs.retryButton, 'click', function () { retryConclusion(); });
      append(conclusionRow, refs.retryButton);
      append(conclusionPanel, conclusionRow);
    } else {
      refs.conclusionFeedback = createEl(doc, 'p', 'vlab-feedback is-neutral',
        'No conclusion question configured.', { 'role': 'status' });
      append(conclusionPanel, refs.conclusionFeedback);
    }
    append(rootEl, conclusionPanel);

    var footerRow = createEl(doc, 'div', 'vlab-row');
    var resetButton = createEl(doc, 'button', 'vlab-btn vlab-btn-secondary', 'Reset lab', { 'type': 'button' });
    on(resetButton, 'click', function () { resetLab(); });
    append(footerRow, resetButton);
    append(footerRow, createEl(doc, 'span', 'vlab-panel-hint',
      'Reset restores the starting values and clears every step.'));
    append(rootEl, footerRow);

    /* ---------------- drag + keyboard wiring ---------------- */

    function applyKeyboardValue(varDef, absoluteOrUndefined, delta) {
      if (delta !== undefined && delta !== null) {
        return setValue(varDef.id, state.values[varDef.id] + delta);
      }
      return setValue(varDef.id, absoluteOrUndefined);
    }

    function bindDragSurface(target, logicalWidth) {
      if (!target || !draggableVar) return;
      function startDrag(event) {
        if (state.destroyed) return;
        var frac = pointerFractionX(event, target, logicalWidth || apparatus.width);
        if (frac === null) return;
        state.dragging = true;
        if (event && event.preventDefault) event.preventDefault();
        if (target.setPointerCapture && event && event.pointerId !== undefined) {
          try { target.setPointerCapture(event.pointerId); } catch (err) { /* optional */ }
        }
        setValueByFraction(draggableVar, frac);
      }
      function moveDrag(event) {
        if (!state.dragging || state.destroyed) return;
        var frac = pointerFractionX(event, target, logicalWidth || apparatus.width);
        if (frac !== null) setValueByFraction(draggableVar, frac);
      }
      function endDrag() { state.dragging = false; }
      on(target, 'pointerdown', startDrag);
      on(target, 'pointermove', moveDrag);
      on(target, 'pointerup', endDrag);
      on(target, 'pointercancel', endDrag);
      on(target, 'mousedown', startDrag);
      on(target, 'mousemove', moveDrag);
      on(target, 'mouseup', endDrag);
      on(target, 'mouseleave', endDrag);
      on(target, 'keydown', function (event) {
        if (!draggableVar || state.destroyed) return;
        keyboardAdjust(draggableVar, event, function (abs, delta) {
          return applyKeyboardValue(draggableVar, abs, delta);
        });
      });
    }

    bindDragSurface(refs.canvas, apparatus.width);
    if (refs.dragTrack) bindDragSurface(refs.dragTrack, apparatus.width);
    if (refs.dragHandle) {
      on(refs.dragHandle, 'keydown', function (event) {
        if (!draggableVar || state.destroyed) return;
        /* The handle sits inside the track, which has its own keydown
           handler; stop the bubble so one press adjusts exactly once. */
        if (event && typeof event.stopPropagation === 'function') event.stopPropagation();
        keyboardAdjust(draggableVar, event, function (abs, delta) {
          return applyKeyboardValue(draggableVar, abs, delta);
        });
      });
    }

    /* ---------------- first paint + handle ---------------- */

    syncControls();
    updateMeasures();
    renderSteps();
    redraw();
    updateProgress();
    el.appendChild(rootEl);

    var handle = {
      root: rootEl,
      container: el,
      config: config,
      version: VERSION,
      getValues: function () { return cloneValues(state.values); },
      setValue: setValue,
      setValueByFraction: function (id, frac) {
        var vd = findVariable(String(id)) || draggableVar;
        return setValueByFraction(vd, frac);
      },
      getMeasures: function () {
        var raw = updateMeasures();
        return cloneValues(raw);
      },
      getState: getState,
      completeCurrentStep: completeCurrentStep,
      completeStepAt: completeStepAt,
      selectConclusion: selectConclusion,
      checkConclusion: checkConclusion,
      retryConclusion: retryConclusion,
      reset: resetLab,
      destroy: destroyLab,
      redraw: redraw,
      elements: refs
    };
    return handle;
  }

  var api = { mount: mount, version: VERSION };
  if (root && typeof root === 'object') root.VLabEngine = api;
  if (typeof module !== 'undefined' && module && module.exports) module.exports = api;
  return api;
})(typeof window !== 'undefined' ? window : globalThis);







