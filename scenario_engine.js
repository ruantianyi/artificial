/*
 * ScenarioEngine - branching decision-scenario engine (interactive type #2).
 *
 * Framework for lessons in law, ethics, history, economics and similar
 * subjects where a learner must weigh competing values. A config describes
 * a directed graph of narrative nodes; each decision node offers 2-4
 * choices, each choice carries meter effects and a consequence passage,
 * and traversal ends at an ending node with a debrief and a timeline of
 * the decisions taken.
 *
 * Usage:
 *   ScenarioEngine.mount(hostElement, config);
 *   var handle = ScenarioEngine.mount(hostElement, config);
 *   handle.restart(); handle.undo(); handle.getState(); handle.destroy();
 *
 * Config shape:
 *   {
 *     title: "The Harbour Hearing",
 *     subtitle: "A lesson in judgment",
 *     allowUndo: true,
 *     meters: [
 *       { key: "justice", label: "Justice", icon: "⚖", min: 0, max: 10,
 *         start: 5, invert: false },
 *       { key: "cost", label: "Public cost", icon: "¤", min: 0, max: 10,
 *         start: 5, invert: true }
 *     ],
 *     startId: "start",
 *     nodes: {
 *       start: {
 *         title: "Court convenes",
 *         text: "Two long paragraphs\\n\\nof narrative.",
 *         scene: { type: "court", caption: "The harbour courtroom" },
 *         choices: [
 *           { label: "Hear the evidence", detail: "Slower, but fairer",
 *             next: "witness", consequence: "The room settles...",
 *             effects: { justice: 2, cost: -1 } }
 *         ],
 *         ending: { title: "Verdict", kind: "balanced",
 *                   summary: "Debrief text..." }
 *       }
 *     },
 *     debriefRules: [
 *       { meter: "justice", test: "gte", value: 8,
 *         label: "Justice was protected throughout.", tone: "positive" }
 *     ]
 *   }
 *
 * Meter semantics: `invert: true` means lower is better (cost, harm).
 * Effects are clamped to [min, max]; unknown meter keys are ignored.
 * Ending nodes are nodes with an `ending` object (or kind === "ending").
 */
(function (global) {
"use strict";

var VERSION = "1.0.0";
var STYLE_ID = "scen-engine-styles";
var lastStyleDoc = null;

var CSS_TEXT = `
.scen-root{
  --scen-accent:#6d5bff;
  --scen-accent2:#16a394;
  --scen-bg:#f5f7fc;
  --scen-panel:#ffffff;
  --scen-ink:#182233;
  --scen-muted:#5c6d84;
  --scen-line:#d8e0ee;
  --scen-good:#178a4c;
  --scen-bad:#cf3f3f;
  --scen-warn:#b97a08;
  --scen-chip-bg:#edf1f9;
  font-family:system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;
  background:var(--scen-bg);
  color:var(--scen-ink);
  border:1px solid var(--scen-line);
  border-radius:16px;
  padding:20px 22px;
  max-width:1020px;
  margin:0 auto;
  box-sizing:border-box;
  line-height:1.5;
}
.scen-root *{box-sizing:border-box}
.scen-root :focus-visible{
  outline:3px solid var(--scen-accent);
  outline-offset:2px;
  border-radius:6px;
}
@media (prefers-color-scheme: dark){
  .scen-root{
    --scen-bg:#0e1624;
    --scen-panel:#162134;
    --scen-ink:#e9eff8;
    --scen-muted:#a5b6cc;
    --scen-line:#2a3a56;
    --scen-chip-bg:#1d2b44;
    --scen-good:#3ecf82;
    --scen-bad:#ff7a6e;
    --scen-warn:#f2b544;
  }
}
.scen-error{
  border-color:var(--scen-bad);
  background:var(--scen-panel);
}
.scen-error h2{color:var(--scen-bad);margin:0 0 8px}
.scen-error ul{margin:0;padding-left:20px;color:var(--scen-muted)}
.scen-header{margin-bottom:14px}
.scen-eyebrow{
  display:block;
  font-size:12px;
  font-weight:700;
  letter-spacing:.12em;
  text-transform:uppercase;
  color:var(--scen-accent2);
  margin-bottom:2px;
}
.scen-title{
  margin:0;
  font-size:26px;
  line-height:1.2;
}
.scen-subtitle{
  margin:4px 0 0;
  color:var(--scen-muted);
  font-size:14px;
}
.scen-progress{margin-top:12px}
.scen-progress-label{
  display:flex;
  justify-content:space-between;
  gap:12px;
  font-size:13px;
  color:var(--scen-muted);
  margin-bottom:5px;
}
.scen-progress-track{
  height:10px;
  border-radius:999px;
  background:var(--scen-chip-bg);
  border:1px solid var(--scen-line);
  overflow:hidden;
}
.scen-progress-fill{
  height:100%;
  width:0%;
  background:linear-gradient(90deg,var(--scen-accent),var(--scen-accent2));
  transition:width .45s ease;
}
.scen-layout{
  display:flex;
  gap:16px;
  align-items:flex-start;
}
.scen-main{
  flex:1 1 auto;
  min-width:0;
  background:var(--scen-panel);
  border:1px solid var(--scen-line);
  border-radius:14px;
  padding:16px 18px 18px;
}
.scen-aside{
  flex:0 0 232px;
  background:var(--scen-panel);
  border:1px solid var(--scen-line);
  border-radius:14px;
  padding:14px 16px 16px;
}
.scen-aside h3{
  margin:0 0 10px;
  font-size:13px;
  letter-spacing:.08em;
  text-transform:uppercase;
  color:var(--scen-muted);
}
@media (max-width:760px){
  .scen-layout{flex-direction:column}
  .scen-aside{flex:1 1 auto;width:100%}
  .scen-root{padding:16px 14px}
}
.scen-scene-wrap{margin:0 0 12px}
.scen-scene{
  display:block;
  width:100%;
  height:auto;
  border-radius:10px;
  border:1px solid var(--scen-line);
  background:#bcd9ee;
}
.scen-scene-caption{
  margin:6px 2px 0;
  font-size:12.5px;
  color:var(--scen-muted);
  font-style:italic;
}
.scen-step-label{
  font-size:12px;
  font-weight:700;
  letter-spacing:.1em;
  text-transform:uppercase;
  color:var(--scen-accent);
  margin:0 0 4px;
}
.scen-node-title{
  margin:0 0 8px;
  font-size:21px;
  line-height:1.25;
}
.scen-node-text p{margin:0 0 10px}
.scen-node-text p:last-child{margin-bottom:0}
.scen-choices{
  display:flex;
  flex-direction:column;
  gap:10px;
  margin-top:16px;
}
.scen-choice{
  display:flex;
  gap:12px;
  align-items:flex-start;
  text-align:left;
  width:100%;
  padding:12px 14px;
  border-radius:12px;
  border:1.5px solid var(--scen-line);
  background:var(--scen-panel);
  color:var(--scen-ink);
  cursor:pointer;
  font:inherit;
  transition:border-color .15s ease,background .15s ease,transform .15s ease;
}
.scen-choice:hover{
  border-color:var(--scen-accent);
  transform:translateY(-1px);
}
.scen-choice-key{
  flex:0 0 auto;
  display:inline-flex;
  align-items:center;
  justify-content:center;
  width:26px;
  height:26px;
  border-radius:8px;
  background:var(--scen-accent);
  color:#fff;
  font-weight:700;
  font-size:13px;
  margin-top:1px;
}
.scen-choice-body{flex:1 1 auto;min-width:0}
.scen-choice-label{display:block;font-weight:700;font-size:15.5px}
.scen-choice-detail{
  display:block;
  color:var(--scen-muted);
  font-size:13.5px;
  margin-top:2px;
}
.scen-chip-row{
  display:flex;
  flex-wrap:wrap;
  gap:6px;
  margin-top:8px;
}
.scen-chip{
  display:inline-block;
  padding:2px 9px;
  border-radius:999px;
  background:var(--scen-chip-bg);
  border:1px solid var(--scen-line);
  font-size:12.5px;
  font-weight:600;
  color:var(--scen-muted);
}
.scen-chip-good{color:var(--scen-good);border-color:var(--scen-good)}
.scen-chip-bad{color:var(--scen-bad);border-color:var(--scen-bad)}
.scen-chip-flat{opacity:.75}
.scen-actions{
  display:flex;
  flex-wrap:wrap;
  gap:10px;
  margin-top:18px;
  align-items:center;
}
.scen-btn{
  font:inherit;
  font-weight:700;
  font-size:14.5px;
  padding:10px 18px;
  border-radius:999px;
  border:1.5px solid var(--scen-line);
  background:var(--scen-panel);
  color:var(--scen-ink);
  cursor:pointer;
  transition:border-color .15s ease,opacity .15s ease;
}
.scen-btn:hover{border-color:var(--scen-accent)}
.scen-btn-primary{
  background:linear-gradient(90deg,var(--scen-accent),var(--scen-accent2));
  border-color:transparent;
  color:#fff;
}
.scen-btn-ghost{background:transparent}
.scen-btn[disabled]{opacity:.45;cursor:not-allowed}
.scen-btn[disabled]:hover{border-color:var(--scen-line)}
.scen-consequence{
  margin-top:16px;
  border:1.5px solid var(--scen-accent2);
  border-radius:12px;
  padding:14px 16px;
  background:var(--scen-bg);
}
.scen-consequence h3{margin:0 0 6px;font-size:16px}
.scen-consequence p{margin:0 0 8px}
.scen-consequence p:last-of-type{margin-bottom:0}
.scen-meter{margin-bottom:13px}
.scen-meter:last-child{margin-bottom:2px}
.scen-meter-top{
  display:flex;
  align-items:baseline;
  gap:7px;
  font-size:13.5px;
}
.scen-meter-icon{font-size:14px}
.scen-meter-label{flex:1 1 auto;font-weight:600}
.scen-meter-value{font-weight:800;font-variant-numeric:tabular-nums}
.scen-meter-delta{font-size:12px;font-weight:800}
.scen-delta-good{color:var(--scen-good)}
.scen-delta-bad{color:var(--scen-bad)}
.scen-delta-flat{color:var(--scen-muted)}
.scen-meter-track{
  height:9px;
  border-radius:999px;
  background:var(--scen-chip-bg);
  border:1px solid var(--scen-line);
  overflow:hidden;
  margin-top:4px;
}
.scen-meter-fill{
  height:100%;
  width:0%;
  border-radius:999px;
  background:var(--scen-accent);
  transition:width .5s ease,background .3s ease;
}
.scen-meter-fill-good{background:var(--scen-good)}
.scen-meter-fill-mid{background:var(--scen-warn)}
.scen-meter-fill-bad{background:var(--scen-bad)}
.scen-meter-note{
  font-size:11.5px;
  color:var(--scen-muted);
  margin-top:3px;
}
.scen-badge{
  display:inline-block;
  padding:3px 12px;
  border-radius:999px;
  font-size:13px;
  font-weight:800;
  margin:0 0 8px;
  border:1.5px solid var(--scen-line);
  color:var(--scen-muted);
}
.scen-badge-positive{color:var(--scen-good);border-color:var(--scen-good)}
.scen-badge-neutral{color:var(--scen-warn);border-color:var(--scen-warn)}
.scen-badge-concern{color:var(--scen-bad);border-color:var(--scen-bad)}
.scen-debrief{
  margin-top:16px;
  border:1px solid var(--scen-line);
  border-radius:12px;
  padding:14px 16px;
  background:var(--scen-bg);
}
.scen-debrief h3{margin:0 0 8px;font-size:16px}
.scen-debrief-line{margin:0 0 8px;font-size:14.5px}
.scen-debrief-line:last-child{margin-bottom:0}
.scen-debrief-positive{color:var(--scen-good)}
.scen-debrief-concern{color:var(--scen-bad)}
.scen-debrief-neutral{color:var(--scen-muted)}
.scen-timeline{margin:8px 0 0;padding-left:22px}
.scen-timeline-item{margin-bottom:12px;font-size:14px}
.scen-timeline-item p{margin:3px 0 0;color:var(--scen-muted);font-size:13.5px}
.scen-timeline-choice{font-weight:700}
.scen-footer{
  margin-top:14px;
  font-size:12.5px;
  color:var(--scen-muted);
  border-top:1px solid var(--scen-line);
  padding-top:10px;
}
.scen-visually-hidden{
  position:absolute;
  width:1px;
  height:1px;
  overflow:hidden;
  clip:rect(0 0 0 0);
  white-space:nowrap;
}
@media (prefers-reduced-motion: reduce){
  .scen-progress-fill,.scen-meter-fill,.scen-choice{transition:none}
}
`;

/* ------------------------------------------------------------------ */
/* Small utilities                                                     */
/* ------------------------------------------------------------------ */

function clampNum(v, min, max) {
  if (v < min) return min;
  if (v > max) return max;
  return v;
}

function isFiniteNum(v) {
  return typeof v === "number" && isFinite(v);
}

function copyScores(scores) {
  var out = {};
  for (var k in scores) {
    if (Object.prototype.hasOwnProperty.call(scores, k)) out[k] = scores[k];
  }
  return out;
}

function formatDelta(n) {
  if (n > 0) return "+" + n;
  if (n < 0) return String(n);
  return "±0";
}

function defaultDocument() {
  if (typeof document !== "undefined" && document) return document;
  if (global && global.document) return global.document;
  return null;
}

function makeEl(doc, tag, className, text) {
  var node = doc.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = String(text);
  return node;
}

function clearEl(node) {
  node.innerHTML = "";
}

function textToParagraphs(doc, text) {
  var parts = [];
  if (Array.isArray(text)) {
    parts = text.map(function (t) { return String(t); });
  } else if (typeof text === "string" && text.length > 0) {
    parts = text.split(/\n\s*\n/).map(function (t) {
      return t.replace(/\s*\n\s*/g, " ").trim();
    }).filter(function (t) { return t.length > 0; });
  }
  if (parts.length === 0) parts = [""];
  return parts.map(function (t) {
    return makeEl(doc, "p", null, t);
  });
}

function safeFocus(node) {
  try {
    if (node && typeof node.focus === "function") node.focus();
  } catch (e) { /* focus is best-effort */ }
}

function ensureStyles(doc) {
  if (!doc || lastStyleDoc === doc) return;
  var styleEl = doc.createElement("style");
  styleEl.id = STYLE_ID;
  styleEl.setAttribute("id", STYLE_ID);
  styleEl.textContent = CSS_TEXT;
  var mountPoint = doc.head || doc.body || doc.documentElement;
  if (mountPoint && typeof mountPoint.appendChild === "function") {
    mountPoint.appendChild(styleEl);
    lastStyleDoc = doc;
  }
}

/* ------------------------------------------------------------------ */
/* Meter helpers                                                       */
/* ------------------------------------------------------------------ */

function metersByKey(meters) {
  var map = {};
  (meters || []).forEach(function (def) { map[def.key] = def; });
  return map;
}

/* Normalized position in [0,1]; higher always means "better". */
function goodness(def, value) {
  var range = def.max - def.min;
  if (!(range > 0)) return 0.5;
  var p = (value - def.min) / range;
  p = clampNum(p, 0, 1);
  return def.invert ? 1 - p : p;
}

function fillClassFor(def, value) {
  var g = goodness(def, value);
  if (g >= 0.62) return "scen-meter-fill scen-meter-fill-good";
  if (g >= 0.38) return "scen-meter-fill scen-meter-fill-mid";
  return "scen-meter-fill scen-meter-fill-bad";
}

/* Was a (non-zero) delta good, bad or flat for this meter? */
function deltaTone(def, delta) {
  if (!delta) return "flat";
  var good = def.invert ? delta < 0 : delta > 0;
  return good ? "good" : "bad";
}

function toneForGoodness(p) {
  if (p >= 0.72) return "positive";
  if (p >= 0.55) return "positive";
  if (p >= 0.45) return "neutral";
  if (p >= 0.28) return "concern";
  return "concern";
}

/* ------------------------------------------------------------------ */
/* Illustration canvas: simple scenes drawn per node                   */
/* ------------------------------------------------------------------ */

var SCENE_PALETTES = {
  court:    { skyTop: "#9db8d8", skyBot: "#e8eef6", ground: "#8a7a63", accent: "#b3543f", sun: "#f4d67c", ink: "#26313f" },
  market:   { skyTop: "#8ec9ee", skyBot: "#fdf3d8", ground: "#c9a876", accent: "#e76f51", sun: "#ffd166", ink: "#26313f" },
  street:   { skyTop: "#5a6b9e", skyBot: "#e8a06a", ground: "#5b5f6b", accent: "#f4d67c", sun: "#ffcf7d", ink: "#1d2433" },
  lab:      { skyTop: "#d7e5dd", skyBot: "#eef4ef", ground: "#7d8b84", accent: "#2a9d8f", sun: "#ffffff", ink: "#26313f" },
  office:   { skyTop: "#cfd9e6", skyBot: "#f2f4f8", ground: "#8a7a63", accent: "#3f6ea5", sun: "#ffffff", ink: "#26313f" },
  harbor:   { skyTop: "#8ec9ee", skyBot: "#eaf7ff", ground: "#2a7fa5", accent: "#e76f51", sun: "#ffd166", ink: "#26313f" },
  classroom:{ skyTop: "#dce8f2", skyBot: "#f7f3e3", ground: "#a9805a", accent: "#2a9d8f", sun: "#ffffff", ink: "#26313f" },
  forest:   { skyTop: "#a8d5e5", skyBot: "#eaf7e8", ground: "#5d9c59", accent: "#8a5a3b", sun: "#ffd166", ink: "#26313f" },
  abstract: { skyTop: "#6d5bff", skyBot: "#16a394", ground: "#26313f", accent: "#ffd166", sun: "#ffffff", ink: "#26313f" },
  "default":{ skyTop: "#8ec9ee", skyBot: "#eaf7ff", ground: "#7fb069", accent: "#e76f51", sun: "#ffd166", ink: "#26313f" }
};

function paletteFor(scene) {
  var type = (scene && scene.type) || "default";
  if (!SCENE_PALETTES[type]) type = "default";
  var base = SCENE_PALETTES[type];
  var out = {};
  var k;
  for (k in base) out[k] = base[k];
  var over = (scene && scene.palette) || {};
  for (k in over) {
    if (Object.prototype.hasOwnProperty.call(over, k)) out[k] = over[k];
  }
  return out;
}

/* Deterministic pseudo-random generator seeded from a string. */
function seededRand(seedText) {
  var s = 2166136261;
  var str = String(seedText || "scene");
  for (var i = 0; i < str.length; i++) {
    s ^= str.charCodeAt(i);
    s = Math.imul(s, 16777619);
  }
  return function () {
    s = Math.imul(s ^ (s >>> 15), 2246822519);
    s ^= s >>> 13;
    return ((s >>> 0) % 10000) / 10000;
  };
}

function ctxRect(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, w, h);
}

function ctxCircle(ctx, x, y, r, color) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function drawSky(ctx, w, h, pal) {
  var grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, pal.skyTop);
  grad.addColorStop(1, pal.skyBot);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}

function drawGround(ctx, w, h, pal, yFrac, color) {
  ctxRect(ctx, 0, h * (yFrac || 0.68), w, h, color || pal.ground);
}

function drawSun(ctx, x, y, r, color) {
  ctxCircle(ctx, x, y, r, color);
}

function drawCloud(ctx, x, y, s, color) {
  ctxCircle(ctx, x, y, 14 * s, color);
  ctxCircle(ctx, x + 16 * s, y + 3 * s, 11 * s, color);
  ctxCircle(ctx, x - 16 * s, y + 4 * s, 10 * s, color);
  ctxRect(ctx, x - 26 * s, y, 52 * s, 12 * s, color);
}

function drawBuilding(ctx, x, yBase, w, h, color, windowColor) {
  ctxRect(ctx, x, yBase - h, w, h, color);
  ctxRect(ctx, x - 3, yBase - h - 8, w + 6, 9, color);
  var cols = Math.max(1, Math.floor(w / 26));
  var rows = Math.max(1, Math.floor(h / 34));
  for (var c = 0; c < cols; c++) {
    for (var r = 0; r < rows; r++) {
      ctxRect(
        ctx,
        x + 8 + c * ((w - 16) / cols),
        yBase - h + 12 + r * ((h - 22) / rows),
        11, 14, windowColor
      );
    }
  }
}

function drawTree(ctx, x, yBase, s, trunkColor, leafColor) {
  ctxRect(ctx, x - 3 * s, yBase - 22 * s, 6 * s, 22 * s, trunkColor);
  ctxCircle(ctx, x, yBase - 34 * s, 17 * s, leafColor);
  ctxCircle(ctx, x - 13 * s, yBase - 24 * s, 11 * s, leafColor);
  ctxCircle(ctx, x + 13 * s, yBase - 24 * s, 11 * s, leafColor);
}

/* Simple standing figure. `raised` lifts one arm (speaking pose). */
function drawPerson(ctx, x, yBase, s, color, raised) {
  var hipY = yBase - 26 * s;
  var shoulderY = yBase - 52 * s;
  ctx.strokeStyle = color;
  ctx.lineWidth = 5 * s;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x, shoulderY);
  ctx.lineTo(x, hipY);
  ctx.moveTo(x, hipY);
  ctx.lineTo(x - 9 * s, yBase);
  ctx.moveTo(x, hipY);
  ctx.lineTo(x + 9 * s, yBase);
  if (raised) {
    ctx.moveTo(x, shoulderY + 4 * s);
    ctx.lineTo(x + 13 * s, shoulderY - 10 * s);
  } else {
    ctx.moveTo(x, shoulderY + 4 * s);
    ctx.lineTo(x - 11 * s, shoulderY + 16 * s);
  }
  ctx.moveTo(x, shoulderY + 4 * s);
  ctx.lineTo(x + 11 * s, shoulderY + 16 * s);
  ctx.stroke();
  ctxCircle(ctx, x, shoulderY - 10 * s, 8 * s, color);
}

function drawLamp(ctx, x, yBase, h, poleColor, glowColor) {
  ctxRect(ctx, x - 2, yBase - h, 4, h, poleColor);
  ctxCircle(ctx, x, yBase - h - 7, 8, glowColor);
  ctxCircle(ctx, x, yBase - h - 7, 15, "rgba(255,233,160,0.35)");
}

function drawCrate(ctx, x, yBase, s, color) {
  ctxRect(ctx, x, yBase - 20 * s, 26 * s, 20 * s, color);
  ctx.strokeStyle = "rgba(0,0,0,0.25)";
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x, yBase - 20 * s, 26 * s, 20 * s);
}

/* Main scene dispatcher. Returns true when something was drawn. */
function drawScene(canvas, scene, seedText) {
  if (!canvas || typeof canvas.getContext !== "function") return false;
  var ctx;
  try {
    ctx = canvas.getContext("2d");
  } catch (e) {
    return false;
  }
  if (!ctx) return false;
  var w = canvas.width || 640;
  var h = canvas.height || 360;
  var pal = paletteFor(scene);
  var type = (scene && scene.type) || "default";
  var rand = seededRand(seedText || type);
  var groundY = h * 0.78;

  if (type === "court") {
    ctxRect(ctx, 0, 0, w, h, pal.skyBot);
    ctxRect(ctx, 0, 0, w, h * 0.16, "#c7d3e6");
    /* columns */
    for (var i = 0; i < 5; i++) {
      var cx = 50 + i * ((w - 100) / 4);
      ctxRect(ctx, cx - 11, 36, 22, groundY - 36, "#e9edf4");
      ctxRect(ctx, cx - 15, 30, 30, 10, "#d3dbe9");
      ctxRect(ctx, cx - 15, groundY - 12, 30, 12, "#d3dbe9");
    }
    ctxRect(ctx, 24, 18, w - 48, 14, "#aebbd2");
    /* bench */
    ctxRect(ctx, w * 0.30, groundY - 62, w * 0.40, 16, "#6b4a2f");
    ctxRect(ctx, w * 0.30 + 10, groundY - 46, 14, 46, "#553a24");
    ctxRect(ctx, w * 0.70 - 24, groundY - 46, 14, 46, "#553a24");
    /* judge: head and robe behind bench */
    ctxCircle(ctx, w / 2, groundY - 96, 17, "#e8b98d");
    ctx.beginPath();
    ctx.moveTo(w / 2 - 34, groundY - 46);
    ctx.lineTo(w / 2, groundY - 88);
    ctx.lineTo(w / 2 + 34, groundY - 46);
    ctx.closePath();
    ctx.fillStyle = pal.ink;
    ctx.fill();
    /* scales of justice on the bench */
    var sx = w * 0.385;
    var syTop = groundY - 62;
    ctx.strokeStyle = pal.accent;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx, syTop);
    ctx.lineTo(sx, syTop - 62);
    ctx.moveTo(sx - 34, syTop - 56);
    ctx.lineTo(sx + 34, syTop - 56);
    ctx.stroke();
    ctxCircle(ctx, sx, syTop - 66, 5, pal.accent);
    ctxCircle(ctx, sx - 34, syTop - 42, 12, pal.accent);
    ctxCircle(ctx, sx + 34, syTop - 42, 12, pal.accent);
    /* gavel block */
    ctxRect(ctx, w * 0.60, groundY - 72, 34, 8, "#8a5a3b");
    ctxRect(ctx, w * 0.60 + 6, groundY - 84, 22, 10, "#5d3d24");
    /* floor */
    ctxRect(ctx, 0, groundY, w, h - groundY, pal.ground);
    drawPerson(ctx, w * 0.16, groundY + 34, 1.05, pal.ink, true);
    drawPerson(ctx, w * 0.84, groundY + 34, 1.05, "#3f6ea5", false);
    return true;
  }

  if (type === "market") {
    drawSky(ctx, w, h, pal);
    drawSun(ctx, w * 0.85, 52, 30, pal.sun);
    drawCloud(ctx, w * 0.18, 46, 1, "rgba(255,255,255,0.9)");
    drawGround(ctx, w, h, pal, 0.72);
    var stallColors = ["#e76f51", "#2a9d8f", "#f4a261"];
    for (var sIdx = 0; sIdx < 3; sIdx++) {
      var sx2 = w * (0.10 + sIdx * 0.30);
      var sw = w * 0.24;
      var baseY = h * 0.86;
      ctxRect(ctx, sx2, baseY - 74, 7, 74, "#6b4a2f");
      ctxRect(ctx, sx2 + sw - 7, baseY - 74, 7, 74, "#6b4a2f");
      /* striped awning */
      for (var stripe = 0; stripe < 6; stripe++) {
        ctxRect(ctx, sx2 - 8 + stripe * ((sw + 16) / 6), baseY - 92,
          (sw + 16) / 6, 20, stripe % 2 ? "#ffffff" : stallColors[sIdx]);
      }
      /* counter and produce */
      ctxRect(ctx, sx2 - 4, baseY - 34, sw + 8, 34, "#8a5a3b");
      for (var fruit = 0; fruit < 5; fruit++) {
        ctxCircle(ctx, sx2 + 14 + fruit * ((sw - 20) / 4), baseY - 42,
          8, ["#e63946", "#f4d35e", "#7fb069", "#f4845f", "#e63946"][fruit]);
      }
    }
    /* bunting across the top */
    ctx.strokeStyle = "rgba(38,49,63,0.7)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 84);
    ctx.quadraticCurveTo(w / 2, 128, w, 84);
    ctx.stroke();
    for (var b = 0; b < 9; b++) {
      var bx = w * (0.06 + b * 0.11);
      var by = 84 + Math.sin((b / 8) * Math.PI) * 26;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + 18, by + 2);
      ctx.lineTo(bx + 9, by + 18);
      ctx.closePath();
      ctx.fillStyle = ["#e76f51", "#ffd166", "#2a9d8f", "#6d5bff"][b % 4];
      ctx.fill();
    }
    drawCrate(ctx, w * 0.44, h * 0.94, 1, "#a9805a");
    drawPerson(ctx, w * 0.38, h * 0.96, 1.0, pal.ink, true);
    drawPerson(ctx, w * 0.62, h * 0.96, 1.0, "#7a4a63", false);
    return true;
  }

  if (type === "street") {
    drawSky(ctx, w, h, pal);
    drawSun(ctx, w * 0.12, 64, 34, pal.sun);
    drawGround(ctx, w, h, pal, 0.70, "#4a4f5c");
    /* back row buildings */
    drawBuilding(ctx, w * 0.02, h * 0.70, w * 0.20, h * 0.34, "#8d99b8", "#ffe9a0");
    drawBuilding(ctx, w * 0.24, h * 0.70, w * 0.17, h * 0.44, "#6d7ea6", "#ffe9a0");
    drawBuilding(ctx, w * 0.60, h * 0.70, w * 0.18, h * 0.38, "#7d8db3", "#ffe9a0");
    drawBuilding(ctx, w * 0.80, h * 0.70, w * 0.19, h * 0.30, "#93a2c4", "#ffe9a0");
    /* shopfront with warm window */
    ctxRect(ctx, w * 0.42, h * 0.44, w * 0.16, h * 0.26, "#a86a4a");
    ctxRect(ctx, w * 0.435, h * 0.50, w * 0.09, h * 0.13, "#ffd98a");
    ctxRect(ctx, w * 0.415, h * 0.415, w * 0.19, 12, "#7a4a2f");
    /* road with dashed centre line */
    ctxRect(ctx, 0, h * 0.70, w, h * 0.30, "#3c404c");
    ctx.fillStyle = "#e8e4d8";
    for (var d = 0; d < 8; d++) {
      ctx.fillRect(w * (0.03 + d * 0.125), h * 0.845, w * 0.06, 6);
    }
    drawLamp(ctx, w * 0.20, h * 0.86, 92, "#232833", "#ffdf8a");
    drawLamp(ctx, w * 0.52, h * 0.86, 92, "#232833", "#ffdf8a");
    drawLamp(ctx, w * 0.84, h * 0.86, 92, "#232833", "#ffdf8a");
    drawPerson(ctx, w * 0.30, h * 0.90, 1.0, "#e8e4d8", false);
    drawPerson(ctx, w * 0.68, h * 0.92, 1.05, "#f4d67c", true);
    void rand;
    return true;
  }

  if (type === "lab") {
    ctxRect(ctx, 0, 0, w, h, pal.skyBot);
    ctxRect(ctx, 0, 0, w, h * 0.30, pal.skyTop);
    /* window with panes */
    ctxRect(ctx, w * 0.62, 30, w * 0.30, 110, "#ffffff");
    ctxRect(ctx, w * 0.632, 40, w * 0.13, 90, "#bfe0f2");
    ctxRect(ctx, w * 0.772, 40, w * 0.13, 90, "#bfe0f2");
    /* shelves with bottles */
    ctxRect(ctx, w * 0.06, 92, w * 0.34, 8, "#6b4a2f");
    var bottleColors = ["#2a9d8f", "#e76f51", "#6d5bff", "#f4d35e", "#3f6ea5"];
    for (var bi = 0; bi < 5; bi++) {
      var bx2 = w * 0.075 + bi * w * 0.062;
      ctxRect(ctx, bx2, 58 - (bi % 2) * 8, 18, 34 + (bi % 2) * 8, bottleColors[bi]);
      ctxRect(ctx, bx2 + 5, 50 - (bi % 2) * 8, 8, 10, "#e9edf4");
    }
    /* bench */
    ctxRect(ctx, w * 0.08, groundY - 30, w * 0.84, 14, "#55707e");
    ctxRect(ctx, w * 0.10, groundY - 16, 12, 60, "#40565f");
    ctxRect(ctx, w * 0.88, groundY - 16, 12, 60, "#40565f");
    /* flasks on the bench */
    function flask(fx, scale, liquid) {
      var fy = groundY - 30;
      ctx.beginPath();
      ctx.moveTo(fx - 20 * scale, fy);
      ctx.lineTo(fx - 7 * scale, fy - 30 * scale);
      ctx.lineTo(fx - 7 * scale, fy - 44 * scale);
      ctx.lineTo(fx + 7 * scale, fy - 44 * scale);
      ctx.lineTo(fx + 7 * scale, fy - 30 * scale);
      ctx.lineTo(fx + 20 * scale, fy);
      ctx.closePath();
      ctx.fillStyle = "rgba(220,240,248,0.85)";
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(fx - 14 * scale, fy - 4);
      ctx.lineTo(fx + 14 * scale, fy - 4);
      ctx.lineTo(fx + 8 * scale, fy - 22 * scale);
      ctx.lineTo(fx - 8 * scale, fy - 22 * scale);
      ctx.closePath();
      ctx.fillStyle = liquid;
      ctx.fill();
      ctxCircle(ctx, fx - 5 * scale, fy - 34 * scale, 3.5, liquid);
      ctxCircle(ctx, fx + 4 * scale, fy - 40 * scale, 2.5, liquid);
    }
    flask(w * 0.30, 1.0, "#2a9d8f");
    flask(w * 0.47, 0.8, "#e76f51");
    flask(w * 0.62, 1.15, "#6d5bff");
    /* floor and standing figure with clipboard */
    ctxRect(ctx, 0, groundY + 28, w, h - groundY - 28, pal.ground);
    drawPerson(ctx, w * 0.80, groundY + 66, 1.05, pal.ink, true);
    ctxRect(ctx, w * 0.80 + 14, groundY + 2, 20, 28, "#ffffff");
    return true;
  }

  if (type === "office") {
    ctxRect(ctx, 0, 0, w, h, pal.skyBot);
    /* large window with blinds */
    ctxRect(ctx, w * 0.06, 30, w * 0.34, h * 0.44, "#ffffff");
    ctxRect(ctx, w * 0.072, 40, w * 0.316, h * 0.44 - 20, "#bfe0f2");
    ctx.fillStyle = "rgba(255,255,255,0.65)";
    for (var bl = 0; bl < 5; bl++) {
      ctx.fillRect(w * 0.072, 48 + bl * 22, w * 0.316, 9);
    }
    /* wall chart with bars */
    ctxRect(ctx, w * 0.52, 36, w * 0.40, h * 0.36, "#ffffff");
    ctx.strokeStyle = "#9db0c9";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(w * 0.555, h * 0.34);
    ctx.lineTo(w * 0.555, h * 0.12);
    ctx.moveTo(w * 0.555, h * 0.34);
    ctx.lineTo(w * 0.885, h * 0.34);
    ctx.stroke();
    var barHeights = [0.10, 0.16, 0.13, 0.20, 0.17];
    for (var bar = 0; bar < 5; bar++) {
      ctxRect(ctx, w * (0.585 + bar * 0.062), h * 0.34 - barHeights[bar] * h,
        w * 0.04, barHeights[bar] * h, pal.accent);
    }
    /* desk, lamp and papers */
    ctxRect(ctx, w * 0.20, groundY - 24, w * 0.60, 14, "#6b4a2f");
    ctxRect(ctx, w * 0.23, groundY - 10, 12, 56, "#4f3720");
    ctxRect(ctx, w * 0.75, groundY - 10, 12, 56, "#4f3720");
    ctxRect(ctx, w * 0.36, groundY - 34, 44, 10, "#ffffff");
    ctxRect(ctx, w * 0.40, groundY - 40, 36, 6, "#dbe5f2");
    ctxRect(ctx, w * 0.675, groundY - 24, 5, 26, pal.ink);
    ctx.beginPath();
    ctx.moveTo(w * 0.66, groundY - 24);
    ctx.lineTo(w * 0.70, groundY - 24);
    ctx.lineTo(w * 0.69, groundY - 40);
    ctx.closePath();
    ctx.fillStyle = "#ffd166";
    ctx.fill();
    /* seated figure */
    ctxCircle(ctx, w * 0.52, groundY - 62, 14, "#e8b98d");
    ctxRect(ctx, w * 0.52 - 20, groundY - 48, 40, 30, pal.ink);
    ctxRect(ctx, 0, groundY + 30, w, h - groundY - 30, pal.ground);
    drawPerson(ctx, w * 0.14, groundY + 64, 1.0, "#3f6ea5", true);
    drawCrate(ctx, w * 0.86, groundY + 58, 1.1, "#a9805a");
    return true;
  }

  if (type === "harbor") {
    drawSky(ctx, w, h, pal);
    drawSun(ctx, w * 0.14, 56, 32, pal.sun);
    drawCloud(ctx, w * 0.55, 44, 1.1, "rgba(255,255,255,0.9)");
    drawCloud(ctx, w * 0.82, 70, 0.8, "rgba(255,255,255,0.85)");
    /* distant headland */
    ctx.beginPath();
    ctx.moveTo(0, h * 0.52);
    ctx.lineTo(w * 0.22, h * 0.40);
    ctx.lineTo(w * 0.38, h * 0.52);
    ctx.closePath();
    ctx.fillStyle = "#7fa8b8";
    ctx.fill();
    /* sea */
    ctxRect(ctx, 0, h * 0.52, w, h * 0.48, pal.ground);
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 3;
    for (var wave = 0; wave < 4; wave++) {
      var wy = h * (0.62 + wave * 0.09);
      for (var seg = 0; seg < 5; seg++) {
        ctx.beginPath();
        ctx.arc(w * (0.08 + seg * 0.19) + wave * 18, wy, 16, Math.PI, Math.PI * 2);
        ctx.stroke();
      }
    }
    /* boat: hull, mast, sail */
    var boatX = w * 0.30;
    var boatY = h * 0.66;
    ctx.beginPath();
    ctx.moveTo(boatX - 70, boatY);
    ctx.lineTo(boatX + 70, boatY);
    ctx.lineTo(boatX + 46, boatY + 30);
    ctx.lineTo(boatX - 46, boatY + 30);
    ctx.closePath();
    ctx.fillStyle = "#8a4a2f";
    ctx.fill();
    ctxRect(ctx, boatX - 3, boatY - 108, 6, 108, "#6b4a2f");
    ctx.beginPath();
    ctx.moveTo(boatX + 6, boatY - 102);
    ctx.lineTo(boatX + 6, boatY - 16);
    ctx.lineTo(boatX + 58, boatY - 16);
    ctx.closePath();
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(boatX - 6, boatY - 96);
    ctx.lineTo(boatX - 6, boatY - 16);
    ctx.lineTo(boatX - 46, boatY - 16);
    ctx.closePath();
    ctx.fillStyle = pal.accent;
    ctx.fill();
    /* crane on the quay */
    var quayY = h * 0.92;
    ctxRect(ctx, w * 0.74, quayY - 120, 10, 120, "#40565f");
    ctxRect(ctx, w * 0.74 - 6, quayY - 128, 84, 10, "#40565f");
    ctx.strokeStyle = "#40565f";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(w * 0.74 + 6, quayY - 126);
    ctx.lineTo(w * 0.74 + 72, quayY - 66);
    ctx.stroke();
    ctxRect(ctx, w * 0.74 + 60, quayY - 68, 22, 18, "#a9805a");
    ctxRect(ctx, 0, quayY, w, h - quayY, "#8a7a63");
    drawCrate(ctx, w * 0.60, quayY + 22, 1.1, "#a9805a");
    drawCrate(ctx, w * 0.665, quayY + 22, 0.9, "#8a5a3b");
    /* gulls */
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.5;
    for (var gull = 0; gull < 3; gull++) {
      var gx = w * (0.55 + gull * 0.13);
      var gy = 78 + gull * 22;
      ctx.beginPath();
      ctx.arc(gx - 9, gy, 9, Math.PI * 1.15, Math.PI * 1.85);
      ctx.arc(gx + 9, gy, 9, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
    return true;
  }

  if (type === "classroom") {
    ctxRect(ctx, 0, 0, w, h, pal.skyBot);
    ctxRect(ctx, 0, 0, w, h * 0.62, pal.skyTop);
    /* board with chalk lines */
    ctxRect(ctx, w * 0.10, 36, w * 0.46, h * 0.36, "#33503f");
    ctxRect(ctx, w * 0.10 - 5, 31, w * 0.46 + 10, 8, "#8a5a3b");
    ctx.strokeStyle = "rgba(255,255,255,0.8)";
    ctx.lineWidth = 3;
    for (var chalk = 0; chalk < 4; chalk++) {
      var cy = 66 + chalk * 26;
      ctx.beginPath();
      ctx.moveTo(w * 0.14, cy);
      ctx.lineTo(w * 0.14 + w * (0.30 - chalk * 0.04) * (0.7 + rand() * 0.3), cy);
      ctx.stroke();
    }
    /* globe on a stand */
    ctxCircle(ctx, w * 0.72, 92, 34, "#7fb6d9");
    ctx.beginPath();
    ctx.arc(w * 0.72, 92, 34, Math.PI * 0.15, Math.PI * 0.75);
    ctx.strokeStyle = "#4d7a52";
    ctx.lineWidth = 9;
    ctx.stroke();
    ctxRect(ctx, w * 0.72 - 3, 126, 6, 34, "#6b4a2f");
    ctxRect(ctx, w * 0.72 - 20, 160, 40, 7, "#6b4a2f");
    /* desks with seated pupils (heads) */
    ctxRect(ctx, 0, groundY, w, h - groundY, pal.ground);
    var pupilColors = ["#e8b98d", "#c98d5f", "#8d5a3b", "#e8c9a8"];
    for (var desk = 0; desk < 4; desk++) {
      var dx = w * (0.14 + desk * 0.22);
      var dy = groundY + 34 + (desk % 2) * 22;
      ctxRect(ctx, dx - 30, dy - 8, 60, 10, "#a9805a");
      ctxRect(ctx, dx - 24, dy + 2, 8, 26, "#8a5a3b");
      ctxRect(ctx, dx + 16, dy + 2, 8, 26, "#8a5a3b");
      ctxCircle(ctx, dx, dy - 26, 12, pupilColors[desk]);
      ctxRect(ctx, dx - 13, dy - 14, 26, 12, ["#b3543f", "#3f6ea5", "#2a9d8f", "#6d5bff"][desk]);
    }
    /* teacher pointing at the board */
    drawPerson(ctx, w * 0.60, groundY + 26, 1.1, pal.ink, true);
    return true;
  }

  if (type === "forest") {
    drawSky(ctx, w, h, pal);
    drawSun(ctx, w * 0.80, 54, 30, pal.sun);
    drawCloud(ctx, w * 0.22, 48, 1, "rgba(255,255,255,0.9)");
    /* layered hills */
    ctx.beginPath();
    ctx.moveTo(0, h * 0.58);
    ctx.quadraticCurveTo(w * 0.30, h * 0.40, w * 0.55, h * 0.56);
    ctx.quadraticCurveTo(w * 0.78, h * 0.68, w, h * 0.54);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fillStyle = "#8fbf7a";
    ctx.fill();
    drawGround(ctx, w, h, pal, 0.66, "#5d9c59");
    /* winding path */
    ctx.beginPath();
    ctx.moveTo(w * 0.46, h);
    ctx.quadraticCurveTo(w * 0.52, h * 0.82, w * 0.55, h * 0.66);
    ctx.lineTo(w * 0.63, h * 0.66);
    ctx.quadraticCurveTo(w * 0.60, h * 0.82, w * 0.58, h);
    ctx.closePath();
    ctx.fillStyle = "#d9c49a";
    ctx.fill();
    /* trees at varied depths */
    var treeSpots = [
      [0.08, 0.72, 1.25], [0.20, 0.70, 0.95], [0.33, 0.74, 1.4],
      [0.72, 0.71, 1.1], [0.85, 0.74, 1.45], [0.94, 0.70, 0.9],
      [0.44, 0.68, 0.8], [0.64, 0.69, 0.85]
    ];
    for (var ti = 0; ti < treeSpots.length; ti++) {
      var tspot = treeSpots[ti];
      drawTree(ctx, w * tspot[0], h * tspot[1] + 40, tspot[2],
        "#6b4a2f", ti % 2 ? "#3e7d46" : "#4d8f57");
    }
    /* mushrooms and ferns */
    ctxCircle(ctx, w * 0.38, h * 0.90, 9, "#e63946");
    ctxRect(ctx, w * 0.38 - 3, h * 0.90, 6, 10, "#f2e8d8");
    ctxCircle(ctx, w * 0.66, h * 0.93, 7, "#f4845f");
    ctxRect(ctx, w * 0.66 - 2, h * 0.93, 4, 8, "#f2e8d8");
    /* birds */
    ctx.strokeStyle = pal.ink;
    ctx.lineWidth = 2.5;
    for (var bird = 0; bird < 3; bird++) {
      var bx3 = w * (0.30 + bird * 0.16);
      var by3 = 66 + bird * 18;
      ctx.beginPath();
      ctx.arc(bx3 - 10, by3, 10, Math.PI * 1.15, Math.PI * 1.85);
      ctx.arc(bx3 + 10, by3, 10, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    }
    drawPerson(ctx, w * 0.57, h * 0.97, 0.95, pal.ink, false);
    return true;
  }

  if (type === "abstract") {
    drawSky(ctx, w, h, pal);
    var colors = [pal.accent, pal.sun, "#ffffff", pal.ink, "#ff8fab"];
    for (var ring = 0; ring < 6; ring++) {
      var rr = 26 + ring * 34 + rand() * 10;
      ctx.beginPath();
      ctx.arc(w * (0.30 + rand() * 0.4), h * (0.35 + rand() * 0.3), rr,
        rand() * 2, rand() * 2 + 3.6);
      ctx.strokeStyle = colors[ring % colors.length];
      ctx.lineWidth = 10 - ring;
      ctx.stroke();
    }
    for (var dot = 0; dot < 14; dot++) {
      ctxCircle(ctx, rand() * w, rand() * h, 3 + rand() * 6,
        colors[Math.floor(rand() * colors.length)]);
    }
    /* rising steps motif */
    ctxRect(ctx, w * 0.62, h * 0.78, w * 0.10, 14, "#ffffff");
    ctxRect(ctx, w * 0.72, h * 0.70, w * 0.10, 14, "#ffffff");
    ctxRect(ctx, w * 0.82, h * 0.62, w * 0.10, 14, pal.accent);
    ctxCircle(ctx, w * 0.87, h * 0.52, 12, pal.sun);
    return true;
  }

  /* default scene: hills, sun, path, trees */
  drawSky(ctx, w, h, pal);
  drawSun(ctx, w * 0.85, 54, 30, pal.sun);
  drawCloud(ctx, w * 0.20, 50, 1, "rgba(255,255,255,0.92)");
  drawCloud(ctx, w * 0.55, 76, 0.7, "rgba(255,255,255,0.8)");
  ctx.beginPath();
  ctx.moveTo(0, h * 0.66);
  ctx.quadraticCurveTo(w * 0.35, h * 0.48, w * 0.62, h * 0.64);
  ctx.quadraticCurveTo(w * 0.82, h * 0.72, w, h * 0.62);
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fillStyle = "#93c47d";
  ctx.fill();
  drawGround(ctx, w, h, pal, 0.72);
  ctx.beginPath();
  ctx.moveTo(w * 0.44, h);
  ctx.lineTo(w * 0.54, h * 0.72);
  ctx.lineTo(w * 0.60, h * 0.72);
  ctx.lineTo(w * 0.56, h);
  ctx.closePath();
  ctx.fillStyle = "#d9c49a";
  ctx.fill();
  drawTree(ctx, w * 0.16, h * 0.86, 1.3, "#6b4a2f", "#3e7d46");
  drawTree(ctx, w * 0.28, h * 0.82, 0.9, "#6b4a2f", "#4d8f57");
  drawTree(ctx, w * 0.78, h * 0.84, 1.15, "#6b4a2f", "#3e7d46");
  drawTree(ctx, w * 0.90, h * 0.88, 1.4, "#6b4a2f", "#4d8f57");
  drawPerson(ctx, w * 0.52, h * 0.96, 0.95, pal.ink, true);
  return true;
}

/* ------------------------------------------------------------------ */
/* Config validation and normalization                                 */
/* ------------------------------------------------------------------ */

function isEndingNode(node) {
  if (!node) return false;
  return Boolean(node.ending) || node.kind === "ending" || node.isEnding === true;
}

function nodeTitleOf(nodes, id) {
  var node = nodes && nodes[id];
  if (!node) return id;
  if (node.title) return String(node.title);
  if (node.ending && node.ending.title) return String(node.ending.title);
  return String(id);
}

function normalizeMeters(rawMeters, errors, warnings) {
  var list = [];
  if (!rawMeters) {
    warnings.push("No meters configured; scores will not be tracked.");
    return list;
  }
  if (!Array.isArray(rawMeters)) {
    if (typeof rawMeters === "object") {
      Object.keys(rawMeters).forEach(function (key) {
        var def = rawMeters[key] || {};
        list.push({
          key: key,
          label: def.label || key,
          icon: def.icon || "",
          min: isFiniteNum(def.min) ? def.min : 0,
          max: isFiniteNum(def.max) ? def.max : 10,
          start: isFiniteNum(def.start) ? def.start : undefined,
          invert: Boolean(def.invert),
          note: def.note || ""
        });
      });
    } else {
      errors.push("config.meters must be an array or an object map.");
      return list;
    }
  } else {
    rawMeters.forEach(function (def, idx) {
      if (!def || typeof def !== "object" || !def.key) {
        errors.push("meters[" + idx + "] is missing a key.");
        return;
      }
      list.push({
        key: String(def.key),
        label: def.label ? String(def.label) : String(def.key),
        icon: def.icon ? String(def.icon) : "",
        min: isFiniteNum(def.min) ? def.min : 0,
        max: isFiniteNum(def.max) ? def.max : 10,
        start: isFiniteNum(def.start) ? def.start : undefined,
        invert: Boolean(def.invert),
        note: def.note ? String(def.note) : ""
      });
    });
  }
  var seen = {};
  list.forEach(function (def) {
    if (seen[def.key]) errors.push("Duplicate meter key: " + def.key);
    seen[def.key] = true;
    if (!(def.max > def.min)) {
      errors.push("Meter " + def.key + " needs max > min.");
      def.max = def.min + 10;
    }
    if (def.start === undefined) def.start = def.min;
    def.start = clampNum(def.start, def.min, def.max);
  });
  return list;
}

function normalizeConfig(raw) {
  var errors = [];
  var warnings = [];
  var cfg = {
    title: "Scenario",
    subtitle: "",
    allowUndo: true,
    meters: [],
    startId: null,
    nodes: {},
    nodeOrder: [],
    debriefRules: []
  };
  if (!raw || typeof raw !== "object") {
    errors.push("ScenarioEngine.mount requires a config object.");
    return { cfg: cfg, errors: errors, warnings: warnings };
  }
  if (raw.title) cfg.title = String(raw.title);
  if (raw.subtitle) cfg.subtitle = String(raw.subtitle);
  cfg.allowUndo = raw.allowUndo !== false;
  cfg.meters = normalizeMeters(raw.meters, errors, warnings);
  var meterMap = metersByKey(cfg.meters);

  if (!raw.nodes || typeof raw.nodes !== "object" || Array.isArray(raw.nodes)) {
    errors.push("config.nodes must be an object keyed by node id.");
    return { cfg: cfg, errors: errors, warnings: warnings };
  }
  cfg.nodeOrder = Object.keys(raw.nodes);
  if (cfg.nodeOrder.length === 0) {
    errors.push("config.nodes must contain at least one node.");
    return { cfg: cfg, errors: errors, warnings: warnings };
  }
  cfg.startId = raw.startId ? String(raw.startId) : cfg.nodeOrder[0];
  if (!raw.nodes[cfg.startId]) {
    errors.push("startId \"" + cfg.startId + "\" does not match any node.");
    cfg.startId = cfg.nodeOrder[0];
  }

  cfg.nodeOrder.forEach(function (id) {
    var src = raw.nodes[id] || {};
    var node = {
      id: id,
      title: src.title ? String(src.title) : id,
      text: Array.isArray(src.text) ? src.text.join("\n\n") : String(src.text || ""),
      scene: (src.scene && typeof src.scene === "object")
        ? {
            type: src.scene.type ? String(src.scene.type) : "default",
            caption: src.scene.caption ? String(src.scene.caption) : "",
            palette: src.scene.palette || null
          }
        : null,
      choices: [],
      ending: null
    };
    if (isEndingNode(src)) {
      var endSrc = (src.ending && typeof src.ending === "object") ? src.ending : {};
      node.ending = {
        title: endSrc.title ? String(endSrc.title) : node.title,
        kind: endSrc.kind ? String(endSrc.kind) : "neutral",
        summary: endSrc.summary ? String(endSrc.summary) : node.text
      };
      node.title = node.ending.title || node.title;
      if (Array.isArray(src.choices) && src.choices.length > 0) {
        warnings.push("Ending node \"" + id + "\" declares choices; they are ignored.");
      }
    } else {
      var rawChoices = Array.isArray(src.choices) ? src.choices : [];
      if (rawChoices.length === 0) {
        errors.push("Node \"" + id + "\" has no choices and is not marked as an ending.");
      }
      if (rawChoices.length > 4) {
        warnings.push("Node \"" + id + "\" has " + rawChoices.length +
          " choices; lessons should offer 2-4.");
      }
      rawChoices.forEach(function (ch, cIdx) {
        var choice = {
          label: (ch && ch.label) ? String(ch.label) : "Choice " + (cIdx + 1),
          detail: (ch && ch.detail) ? String(ch.detail) : "",
          next: (ch && ch.next) ? String(ch.next) : null,
          consequence: (ch && ch.consequence) ? String(ch.consequence) : "",
          effects: {}
        };
        if (!choice.next) {
          errors.push("Node \"" + id + "\" choice \"" + choice.label +
            "\" is missing its next node.");
        } else if (!raw.nodes[choice.next]) {
          errors.push("Node \"" + id + "\" choice \"" + choice.label +
            "\" points to missing node \"" + choice.next + "\".");
        }
        var eff = (ch && ch.effects && typeof ch.effects === "object") ? ch.effects : {};
        Object.keys(eff).forEach(function (mKey) {
          if (!meterMap[mKey]) {
            warnings.push("Node \"" + id + "\" choice \"" + choice.label +
              "\" affects unknown meter \"" + mKey + "\"; ignored.");
            return;
          }
          if (!isFiniteNum(eff[mKey])) {
            warnings.push("Node \"" + id + "\" choice \"" + choice.label +
              "\" has a non-numeric effect for \"" + mKey + "\"; ignored.");
            return;
          }
          choice.effects[mKey] = eff[mKey];
        });
        node.choices.push(choice);
      });
    }
    cfg.nodes[id] = node;
  });

  if (Array.isArray(raw.debriefRules)) {
    raw.debriefRules.forEach(function (rule) {
      if (!rule || typeof rule !== "object" || !rule.meter) return;
      cfg.debriefRules.push({
        meter: String(rule.meter),
        test: rule.test ? String(rule.test) : "gte",
        value: isFiniteNum(rule.value) ? rule.value : 0,
        label: rule.label ? String(rule.label) : "",
        tone: rule.tone ? String(rule.tone) : "neutral"
      });
    });
  }
  return { cfg: cfg, errors: errors, warnings: warnings };
}

/* Breadth-first reachability from the start node. */
function computeReachable(nodes, startId) {
  var seen = {};
  var order = [];
  var queue = [];
  if (nodes && nodes[startId]) queue.push(startId);
  while (queue.length > 0) {
    var id = queue.shift();
    if (seen[id]) continue;
    seen[id] = true;
    order.push(id);
    var node = nodes[id];
    (node.choices || []).forEach(function (ch) {
      if (nodes[ch.next] && !seen[ch.next]) queue.push(ch.next);
    });
  }
  return { set: seen, order: order };
}

function totalDecisionCount(nodes, startId) {
  var reach = computeReachable(nodes, startId);
  var count = 0;
  reach.order.forEach(function (id) {
    if (!isEndingNode(nodes[id])) count += 1;
  });
  return count;
}

/* ------------------------------------------------------------------ */
/* Built-in demonstration scenario: "The Harbour Hearing"              */
/* A law and civic-ethics lesson used when mount() gets no config.     */
/* ------------------------------------------------------------------ */

var DEMO_CONFIG = {
  title: "The Harbour Hearing",
  subtitle: "A branching lesson in law, costs and care for others",
  allowUndo: true,
  meters: [
    { key: "justice", label: "Justice", icon: "⚖", min: 0, max: 10, start: 5, invert: false,
      note: "Higher means a fairer outcome for everyone." },
    { key: "trust", label: "Public trust", icon: "♥", min: 0, max: 10, start: 5, invert: false,
      note: "Higher means people still believe in the court." },
    { key: "cost", label: "Public cost", icon: "¤", min: 0, max: 10, start: 4, invert: true,
      note: "Higher means more money spent tying up the quay." },
    { key: "harm", label: "Harm", icon: "⚠", min: 0, max: 10, start: 3, invert: true,
      note: "Higher means more people hurt by the dispute or the remedy." }
  ],
  startId: "start",
  nodes: {
    start: {
      title: "The court convenes",
      text: "A storm has torn the harbour master’s chain, and two fishing families now claim the same berth. The courtroom is full: every stallholder on the quay has come to hear how you will judge.\n\nYou have one afternoon. Whatever you do first will shape what everyone expects from you — and whether they still trust the court tomorrow.",
      scene: { type: "court", caption: "The harbour courtroom on the morning of the hearing." },
      choices: [
        {
          label: "Open with the evidence",
          detail: "Read the chain survey and the berth register aloud.",
          next: "witness",
          consequence: "The room quiets as the torn links are passed from hand to hand. Facts first steadies tempers, though the youngest fisher keeps glancing at the door.",
          effects: { justice: 2, trust: 1 }
        },
        {
          label: "Listen to the harbour families first",
          detail: "Hear how each household actually earns its living.",
          next: "market",
          consequence: "Stories take time, and the afternoon shrinks. But you learn what no register records: who eats only if the boats go out at dawn.",
          effects: { justice: 1, trust: 2, cost: 1 }
        },
        {
          label: "Press for a quick verdict",
          detail: "Decide now and let the quay reopen today.",
          next: "budget",
          consequence: "A fast ruling reopens the harbour before nightfall. A murmur follows you out — relief, but also doubt about whether anyone was truly heard.",
          effects: { justice: -2, cost: -1, harm: 1 }
        }
      ]
    },
    witness: {
      title: "The youngest witness",
      text: "The harbour register was kept by Tomas, the ferryman’s son, who is barely seventeen. His handwriting shows the berth was promised twice — but Tomas now refuses to look at either family, and his older brother is waiting outside with crossed arms.\n\nThe court looks to you. How Tomas is treated will decide whether he tells the whole story, or only the safe part of it.",
      scene: { type: "court", caption: "A young witness, and a courtroom holding its breath." },
      choices: [
        {
          label: "Protect the young witness",
          detail: "Clear the public benches and hear Tomas in quiet.",
          next: "shelter",
          consequence: "Away from the crowd, Tomas breathes again — and admits the second promise was made in exchange for a winter loan. The truth costs him nothing more today.",
          effects: { justice: 2, harm: -2, trust: 1 }
        },
        {
          label: "Challenge the inconsistencies firmly",
          detail: "Put the two entries side by side and press hard.",
          next: "budget",
          consequence: "Under pressure Tomas confirms the double promise, then flees the room in tears. The facts are established, and the corridor is already whispering about how.",
          effects: { justice: 1, trust: -2, harm: 2 }
        }
      ]
    },
    market: {
      title: "Voices on the quay",
      text: "On the quay, stallholders are stacking crates because no boat knows where to tie up. Prices are rising by the hour, and old Marta, who sells salt fish, tells you plainly: “Your court may be fair, judge, but my grandchildren eat from what the tide brings in.”\n\nEvery hour of delay is felt in someone’s kitchen.",
      scene: { type: "market", caption: "Stalls idle while the berth dispute waits." },
      choices: [
        {
          label: "Call a town meeting in the schoolroom",
          detail: "Let every household affected speak before you rule.",
          next: "classroom",
          consequence: "The schoolroom fills with fishermen, stallholders and grandmothers. The hearing will take longer — but for the first time, everyone argues about the same facts.",
          effects: { justice: 2, trust: 2, cost: 1 }
        },
        {
          label: "Fund relief stalls from the harbour chest",
          detail: "Pay for food and rope while the case continues.",
          next: "harbor",
          consequence: "Crates reopen and prices settle. The chest is lighter by evening, and Marta’s grandchildren eat — relief bought with public money.",
          effects: { trust: 2, cost: 2, harm: -1 }
        },
        {
          label: "Freeze prices by decree until judgment",
          detail: "Order the old prices held whatever the tide does.",
          next: "budget",
          consequence: "Prices hold on paper, but stalls quietly close rather than sell at a loss. The decree is obeyed in the square and broken in the alleys.",
          effects: { justice: -1, trust: -1, harm: 2 }
        }
      ]
    },
    shelter: {
      title: "An escort home at dusk",
      text: "Tomas walks home between the court usher and his furious brother. The lane passes the very berth at the centre of the dispute, where both families are mending nets and watching.\n\nOne wrong word on that lane could turn a courtroom problem into a harbour feud.",
      scene: { type: "street", caption: "Dusk on the lane past the disputed berth." },
      choices: [
        {
          label: "Escort Tomas home safely yourself",
          detail: "Walk the lane with him and speak to both families.",
          next: "harbor",
          consequence: "Your presence slows tempers on the lane. Tomas sleeps at home, and both families have seen the judge walk the same muddy path they walk.",
          effects: { trust: 2, harm: -2, justice: 1 }
        },
        {
          label: "Keep Tomas working at the court office",
          detail: "Safe indoors, but away from his family and work.",
          next: "budget",
          consequence: "Tomas is safe, and completes the register copy. By nightly lantern, though, his brother has told the quay the court has taken the boy hostage.",
          effects: { harm: 1, cost: 1, trust: -1 }
        }
      ]
    },
    classroom: {
      title: "The town meeting",
      text: "The schoolroom smells of chalk and wet wool. Fishermen, net-menders, stallholders and both claimant families crowd between the desks.\n\nEveryone wants the berth. Almost everyone, you notice, also wants an end to the quarrel — they have shared this quay for forty years and intend to share it for forty more.",
      scene: { type: "classroom", caption: "The whole harbour town in one schoolroom." },
      choices: [
        {
          label: "Propose shared weeks at the berth",
          detail: "Alternate weeks so both families fish and mend.",
          next: "harbor",
          consequence: "Nets are divided by the week, not by blood. It is untidy, impractical on paper — and the room, surprisingly, applauds.",
          effects: { justice: 1, trust: 2, harm: -1 }
        },
        {
          label: "Ask the meeting to name the fairest rule",
          detail: "Let the town draft the principle; you will apply it.",
          next: "ledger",
          consequence: "For an hour the schoolroom argues like a parliament. What emerges is stricter and kinder than anything you had drafted alone.",
          effects: { justice: 3, trust: 1, cost: 1 }
        }
      ]
    },
    harbor: {
      title: "Berths, boats and bids",
      text: "The facts are now clear: one berth was promised twice, the chain is broken, and Tomas was pressured by a loan. What remains is the remedy — who ties up, who pays for the chain, and who eats this winter.\n\nTwo plans lie on your desk, each with honest supporters in the room.",
      scene: { type: "harbor", caption: "Boats waiting for a berth they can trust." },
      choices: [
        {
          label: "Share the wharf and split the repair bill",
          detail: "Both families contribute; the chest covers the rest.",
          next: "ledger",
          consequence: "Shared weeks begin at dawn tomorrow. The repair bill stings both households equally — which, the harbour master notes, is exactly why neither trusts it less.",
          effects: { justice: 2, trust: 1, cost: 1 }
        },
        {
          label: "Auction the berth to the highest bidder",
          detail: "The money mends the chain and fills the chest.",
          next: "budget",
          consequence: "Bidding is brisk and the chain will be mended well. One family’s boat does not bid at all, and simply turns away from the quay.",
          effects: { justice: -2, cost: -2, harm: 2, trust: -1 }
        }
      ]
    },
    budget: {
      title: "The harbour chest",
      text: "The clerk opens the harbour chest — literally. The coins inside must cover chain repairs, relief already paid out, and the court’s own costs, with winter coming and storms behind it.\n\nA judgment that cannot be paid for will be obeyed on paper and ignored on the water.",
      scene: { type: "office", caption: "The clerk’s office: every coin already promised twice." },
      choices: [
        {
          label: "Adopt the balanced repair plan",
          detail: "Slower repairs, shared fairly, chest kept solvent.",
          next: "end_balanced",
          consequence: "The plan is modest and entirely funded. Nobody cheers, but by spring the chain holds and the chest still opens.",
          effects: { justice: 1, cost: -1, trust: 1 }
        },
        {
          label: "Cut corners to save money now",
          detail: "Thinner chain, deferred repairs, a quicker reopening.",
          next: "end_harsh",
          consequence: "The harbour reopens within the week and the chest looks healthy. The new chain is noticeably thinner than the old one.",
          effects: { cost: -3, harm: 2, justice: -1, trust: -1 }
        }
      ]
    },
    ledger: {
      title: "Publishing the accounts",
      text: "The last decision is about light, not money. The harbour master asks — politely, in front of everyone — whether the hearing accounts will be published, or kept in the office until spring.\n\n“People will read what they want into silence,” he says. He is not wrong.",
      scene: { type: "office", caption: "The ledger that everyone on the quay has an opinion about." },
      choices: [
        {
          label: "Publish every account the same evening",
          detail: "Coins, loans and errors alike, pinned on the board.",
          next: "end_balanced",
          consequence: "By lantern light the quay reads itself into the ledger. There are complaints — about specific numbers, which is exactly what honest accounts are for.",
          effects: { justice: 2, trust: 2 }
        },
        {
          label: "Delay publication until spring",
          detail: "Keep the figures in the office for now.",
          next: "end_lenient",
          consequence: "The harbour settles into an uneasy calm. On the quay, the story goes, the chest must be hiding something — and no one can prove otherwise.",
          effects: { trust: -2, cost: -1, justice: -1 }
        }
      ]
    },
    end_balanced: {
      title: "A fair harbour",
      text: "Shared weeks, a mended chain, and accounts pinned where everyone can read them.",
      scene: { type: "harbor", caption: "The harbour at work again, under a shared sky." },
      ending: {
        title: "Ending: A Fair Harbour",
        kind: "balanced",
        summary: "Both families fish, the chain holds, and the ledger is public. The judgment was not the fastest or the cheapest — it was the one the whole quay could live beside. Notice which of your choices protected people without hiding the costs: that pairing is what made the fairness durable."
      }
    },
    end_harsh: {
      title: "Order at any price",
      text: "The harbour reopened quickly and cheaply. The chain is thin, the chest is full, and one family no longer ties up here.",
      scene: { type: "street", caption: "An empty berth at dusk." },
      ending: {
        title: "Ending: Order at Any Price",
        kind: "harsh",
        summary: "Speed and savings were bought with someone else’s livelihood. The court was obeyed, but obedience achieved by pressure is rented, not owned — it must be paid for again every season. Revisit the moments where a slower, more careful step was available before the hurry took over."
      }
    },
    end_lenient: {
      title: "Peace without justice",
      text: "No one is fighting on the quay. No one is quite satisfied either, and no one can say what the harbour paid for its calm.",
      scene: { type: "forest", caption: "Calm water, under unsettled questions." },
      ending: {
        title: "Ending: Peace Without Justice",
        kind: "lenient",
        summary: "The quarrel stopped, but the double promise was never openly repaired and the accounts stayed shut. Peace purchased by silence tends to send its bill later, with interest. Compare your path with a fairer one: which single decision, changed, would have let the truth out sooner?"
      }
    }
  },
  debriefRules: [
    { meter: "justice", test: "gte", value: 8, label: "Justice: you consistently chose the fair hearing over the fast one.", tone: "positive" },
    { meter: "justice", test: "lte", value: 3, label: "Justice: several choices traded fairness for speed or quiet.", tone: "concern" },
    { meter: "trust", test: "gte", value: 8, label: "Trust: people left believing the court more than when they arrived.", tone: "positive" },
    { meter: "trust", test: "lte", value: 3, label: "Trust: the court’s standing fell — silence and pressure were noticed.", tone: "concern" },
    { meter: "cost", test: "gte", value: 8, label: "Cost: the harbour chest was stretched hard; check what the remedy cost.", tone: "concern" },
    { meter: "cost", test: "lte", value: 2, label: "Cost: you kept the remedy affordable without starving it.", tone: "positive" },
    { meter: "harm", test: "gte", value: 8, label: "Harm: real people were hurt by the process, not only by the storm.", tone: "concern" },
    { meter: "harm", test: "lte", value: 2, label: "Harm: you kept the human cost low throughout.", tone: "positive" }
  ]
};

/* ------------------------------------------------------------------ */
/* Debrief interpretation                                              */
/* ------------------------------------------------------------------ */

function ruleMatches(rule, value) {
  if (rule.test === "lte") return value <= rule.value;
  if (rule.test === "eq") return value === rule.value;
  if (rule.test === "lt") return value < rule.value;
  if (rule.test === "gt") return value > rule.value;
  return value >= rule.value; /* gte is the default */
}

function autoDebriefLine(def, value) {
  var g = goodness(def, value);
  var tone = toneForGoodness(g);
  var phrase;
  if (g >= 0.72) phrase = "a strong record";
  else if (g >= 0.55) phrase = "a positive record";
  else if (g >= 0.45) phrase = "a mixed record";
  else if (g >= 0.28) phrase = "a concerning record";
  else phrase = "a poor record";
  return {
    meter: def.key,
    label: def.label,
    value: value,
    tone: tone,
    text: def.label + ": " + value + " — " + phrase +
      (def.invert ? " (lower is better)" : " (higher is better)") + "."
  };
}

/*
 * Build debrief lines for an ending. Config rules win per meter: every
 * matching rule becomes a line, and a meter with no matching rule falls
 * back to its automatic interpretation line.
 */
function debriefLines(cfg, scores) {
  var lines = [];
  var covered = {};
  (cfg.debriefRules || []).forEach(function (rule) {
    if (!Object.prototype.hasOwnProperty.call(scores, rule.meter)) return;
    if (ruleMatches(rule, scores[rule.meter])) {
      covered[rule.meter] = true;
      lines.push({
        meter: rule.meter,
        label: rule.meter,
        value: scores[rule.meter],
        tone: rule.tone || "neutral",
        text: rule.label
      });
    }
  });
  cfg.meters.forEach(function (def) {
    if (covered[def.key]) return;
    lines.push(autoDebriefLine(def, scores[def.key]));
  });
  return lines;
}

function averageGoodness(cfg, scores) {
  if (cfg.meters.length === 0) return 0.5;
  var sum = 0;
  cfg.meters.forEach(function (def) {
    sum += goodness(def, scores[def.key]);
  });
  return sum / cfg.meters.length;
}

/* ------------------------------------------------------------------ */
/* Engine instance                                                     */
/* ------------------------------------------------------------------ */

function createInstance(hostEl, cfg) {
  var doc = (hostEl && hostEl.ownerDocument) || defaultDocument();
  var meterMap = metersByKey(cfg.meters);
  var totalDecisions = totalDecisionCount(cfg.nodes, cfg.startId);

  var state = {
    currentId: cfg.startId,
    phase: "node",          /* "node" | "consequence" | "ending" */
    scores: {},
    history: [],            /* snapshots enabling undo */
    log: [],                /* timeline entries */
    lastDeltas: {},         /* deltas from the most recent choice */
    visited: {},            /* decision-node ids entered */
    pendingNext: null,
    pendingChoice: null,
    destroyed: false
  };

  var ui = {
    root: null,
    progressLabelLeft: null,
    progressLabelRight: null,
    progressBar: null,
    metersBox: null,
    content: null,
    focusables: []          /* buttons in visual order for arrow keys */
  };

  function resetScores() {
    var fresh = {};
    cfg.meters.forEach(function (def) { fresh[def.key] = def.start; });
    return fresh;
  }

  function resetState() {
    state.currentId = cfg.startId;
    state.phase = "node";
    state.scores = resetScores();
    state.history = [];
    state.log = [];
    state.lastDeltas = {};
    state.visited = {};
    state.pendingNext = null;
    state.pendingChoice = null;
    var startNode = cfg.nodes[cfg.startId];
    if (startNode && !isEndingNode(startNode)) state.visited[cfg.startId] = true;
  }

  function currentNode() {
    return cfg.nodes[state.currentId];
  }

  function buildShell() {
    var root = makeEl(doc, "div", "scen-root");
    root.setAttribute("role", "region");
    root.setAttribute("aria-label", cfg.title);
    root.setAttribute("tabindex", "0");

    var header = makeEl(doc, "div", "scen-header");
    var eyebrow = makeEl(doc, "span", "scen-eyebrow", "Decision scenario");
    var title = makeEl(doc, "h1", "scen-title", cfg.title);
    title.setAttribute("tabindex", "-1");
    header.appendChild(eyebrow);
    header.appendChild(title);
    if (cfg.subtitle) {
      header.appendChild(makeEl(doc, "p", "scen-subtitle", cfg.subtitle));
    }

    var progress = makeEl(doc, "div", "scen-progress");
    var progressLabels = makeEl(doc, "div", "scen-progress-label");
    ui.progressLabelLeft = makeEl(doc, "span", null, "");
    ui.progressLabelRight = makeEl(doc, "span", null, "");
    progressLabels.appendChild(ui.progressLabelLeft);
    progressLabels.appendChild(ui.progressLabelRight);
    var track = makeEl(doc, "div", "scen-progress-track");
    track.setAttribute("role", "progressbar");
    track.setAttribute("aria-label", "Scenario progress");
    ui.progressBar = makeEl(doc, "div", "scen-progress-fill");
    track.appendChild(ui.progressBar);
    ui.progressTrack = track;
    progress.appendChild(progressLabels);
    progress.appendChild(track);
    header.appendChild(progress);
    root.appendChild(header);

    var layout = makeEl(doc, "div", "scen-layout");
    ui.content = makeEl(doc, "div", "scen-main");
    ui.content.setAttribute("aria-live", "off");
    layout.appendChild(ui.content);

    var aside = makeEl(doc, "aside", "scen-aside");
    aside.appendChild(makeEl(doc, "h3", null, "Values & costs"));
    ui.metersBox = makeEl(doc, "div", "scen-meters");
    ui.metersBox.setAttribute("aria-label", "Running values");
    aside.appendChild(ui.metersBox);
    layout.appendChild(aside);
    root.appendChild(layout);

    var footer = makeEl(doc, "p", "scen-footer",
      "Keyboard: 1–4 choose · ↑ ↓ move between choices · U undo · " +
      "R restart at the ending · Tab and Enter always work.");
    root.appendChild(footer);

    ui.root = root;
    root.addEventListener("keydown", onKeyDown);
    return root;
  }

  function renderProgress() {
    var visitedCount = Object.keys(state.visited).length;
    var pct = totalDecisions > 0
      ? Math.round((visitedCount / totalDecisions) * 100)
      : (state.phase === "ending" ? 100 : 0);
    if (state.phase === "ending") pct = 100;
    ui.progressBar.style.width = pct + "%";
    ui.progressTrack.setAttribute("aria-valuemin", "0");
    ui.progressTrack.setAttribute("aria-valuemax", "100");
    ui.progressTrack.setAttribute("aria-valuenow", String(pct));
    ui.progressLabelLeft.textContent =
      "Decisions explored: " + visitedCount + " of " + totalDecisions;
    ui.progressLabelRight.textContent =
      state.phase === "ending"
        ? "Outcome reached"
        : "Decision " + (state.log.length + 1) + " of about " + totalDecisions;
  }

  function renderMeters() {
    clearEl(ui.metersBox);
    cfg.meters.forEach(function (def) {
      var value = state.scores[def.key];
      var row = makeEl(doc, "div", "scen-meter");
      row.setAttribute("role", "meter");
      row.setAttribute("aria-label", def.label);
      row.setAttribute("aria-valuemin", String(def.min));
      row.setAttribute("aria-valuemax", String(def.max));
      row.setAttribute("aria-valuenow", String(value));
      row.setAttribute("aria-valuetext",
        def.label + " " + value + " of " + def.min + " to " + def.max);

      var top = makeEl(doc, "div", "scen-meter-top");
      if (def.icon) {
        top.appendChild(makeEl(doc, "span", "scen-meter-icon", def.icon));
      }
      top.appendChild(makeEl(doc, "span", "scen-meter-label", def.label));
      var delta = state.lastDeltas[def.key] || 0;
      if (delta !== 0) {
        var tone = deltaTone(def, delta);
        var arrow = tone === "good" ? "▲" : "▼";
        var deltaEl = makeEl(doc, "span",
          "scen-meter-delta scen-delta-" + tone,
          arrow + formatDelta(delta));
        deltaEl.setAttribute("aria-label",
          (tone === "good" ? "improved by " : "worsened by ") +
          Math.abs(delta));
        top.appendChild(deltaEl);
      }
      top.appendChild(makeEl(doc, "span", "scen-meter-value", String(value)));
      row.appendChild(top);

      var track = makeEl(doc, "div", "scen-meter-track");
      var fill = makeEl(doc, "div", fillClassFor(def, value));
      var range = def.max - def.min;
      var pctFill = range > 0
        ? clampNum(((value - def.min) / range) * 100, 0, 100)
        : 50;
      fill.style.width = pctFill + "%";
      track.appendChild(fill);
      row.appendChild(track);
      if (def.note) {
        row.appendChild(makeEl(doc, "div", "scen-meter-note", def.note));
      }
      ui.metersBox.appendChild(row);
    });
    if (cfg.meters.length === 0) {
      ui.metersBox.appendChild(
        makeEl(doc, "p", "scen-meter-note", "No values tracked in this scenario."));
    }
  }

  function renderChrome() {
    renderProgress();
    renderMeters();
  }

  function buildSceneBlock(node) {
    var wrap = makeEl(doc, "figure", "scen-scene-wrap");
    wrap.style.margin = "0 0 12px";
    var canvas = doc.createElement("canvas");
    canvas.className = "scen-scene";
    canvas.width = 640;
    canvas.height = 360;
    var sceneLabel = (node.scene && node.scene.caption) ||
      nodeTitleOf(cfg.nodes, state.currentId);
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", "Illustration: " + sceneLabel);
    wrap.appendChild(canvas);
    if (node.scene && node.scene.caption) {
      wrap.appendChild(makeEl(doc, "figcaption", "scen-scene-caption",
        node.scene.caption));
    }
    /* Draw after the canvas exists; drawing is size-based, not layout-based. */
    try {
      drawScene(canvas, node.scene, state.currentId + ":" + node.title);
    } catch (e) { /* illustration is decorative; absence must not break play */ }
    return wrap;
  }

  function buildEffectsChips(effects, useActual) {
    var row = makeEl(doc, "span", "scen-chip-row");
    var keys = cfg.meters.map(function (def) { return def.key; })
      .filter(function (k) {
        return Object.prototype.hasOwnProperty.call(effects, k);
      });
    keys.forEach(function (key) {
      var def = meterMap[key];
      var delta = effects[key];
      var tone = deltaTone(def, delta);
      var cls = "scen-chip scen-chip-" + tone;
      var text = def.label + " " + formatDelta(delta);
      var chip = makeEl(doc, "span", cls, text);
      row.appendChild(chip);
    });
    return row;
  }

  function buildUndoButton() {
    var btn = makeEl(doc, "button", "scen-btn scen-btn-ghost scen-undo",
      "← Undo last decision");
    btn.setAttribute("type", "button");
    if (state.history.length === 0) {
      btn.setAttribute("disabled", "disabled");
      btn.disabled = true;
    }
    btn.addEventListener("click", function () { undo(); });
    return btn;
  }

  function renderNode(focusFirst) {
    var node = currentNode();
    clearEl(ui.content);
    ui.focusables = [];

    ui.content.appendChild(buildSceneBlock(node));

    var stepLabel = makeEl(doc, "p", "scen-step-label",
      "Decision " + (state.log.length + 1));
    ui.content.appendChild(stepLabel);

    var heading = makeEl(doc, "h2", "scen-node-title", node.title);
    heading.setAttribute("tabindex", "-1");
    ui.content.appendChild(heading);

    var textBox = makeEl(doc, "div", "scen-node-text");
    textToParagraphs(doc, node.text).forEach(function (p) {
      textBox.appendChild(p);
    });
    ui.content.appendChild(textBox);

    var choicesBox = makeEl(doc, "div", "scen-choices");
    choicesBox.setAttribute("role", "group");
    choicesBox.setAttribute("aria-label", "Choices");
    (node.choices || []).forEach(function (choice, idx) {
      var btn = makeEl(doc, "button", "scen-choice");
      btn.setAttribute("type", "button");
      btn.setAttribute("aria-keyshortcuts", String(idx + 1));
      var keyBadge = makeEl(doc, "span", "scen-choice-key", String(idx + 1));
      keyBadge.setAttribute("aria-hidden", "true");
      btn.appendChild(keyBadge);
      var body = makeEl(doc, "span", "scen-choice-body");
      body.appendChild(makeEl(doc, "span", "scen-choice-label", choice.label));
      if (choice.detail) {
        body.appendChild(makeEl(doc, "span", "scen-choice-detail", choice.detail));
      }
      if (Object.keys(choice.effects).length > 0) {
        body.appendChild(buildEffectsChips(choice.effects, false));
      }
      btn.appendChild(body);
      (function (choiceIndex) {
        btn.addEventListener("click", function () { choose(choiceIndex); });
      })(idx);
      choicesBox.appendChild(btn);
      ui.focusables.push(btn);
    });
    ui.content.appendChild(choicesBox);

    if (cfg.allowUndo) {
      var actions = makeEl(doc, "div", "scen-actions");
      var undoBtn = buildUndoButton();
      actions.appendChild(undoBtn);
      ui.content.appendChild(actions);
      ui.focusables.push(undoBtn);
    }

    renderChrome();
    if (focusFirst && ui.focusables.length > 0) safeFocus(ui.focusables[0]);
  }

  function choose(index) {
    if (state.destroyed || state.phase !== "node") return false;
    var node = currentNode();
    if (!node || !node.choices || !node.choices[index]) return false;
    var choice = node.choices[index];
    if (!cfg.nodes[choice.next]) return false;

    /* Snapshot everything undo must restore. */
    state.history.push({
      fromId: state.currentId,
      choiceIndex: index,
      label: choice.label,
      scoresBefore: copyScores(state.scores),
      logLengthBefore: state.log.length,
      visitedBefore: copyScores(state.visited)
    });

    /* Apply effects with clamping; record the deltas actually applied. */
    var applied = {};
    state.lastDeltas = {};
    cfg.meters.forEach(function (def) {
      if (!Object.prototype.hasOwnProperty.call(choice.effects, def.key)) return;
      var requested = choice.effects[def.key];
      var before = state.scores[def.key];
      var after = clampNum(before + requested, def.min, def.max);
      state.scores[def.key] = after;
      applied[def.key] = after - before;
      state.lastDeltas[def.key] = after - before;
    });

    state.log.push({
      step: state.log.length + 1,
      fromId: state.currentId,
      fromTitle: node.title,
      choiceLabel: choice.label,
      nextId: choice.next,
      effects: applied,
      consequence: choice.consequence || ""
    });

    state.pendingChoice = choice;
    state.pendingNext = choice.next;
    state.phase = "consequence";
    renderConsequence(true);
    return true;
  }

  function renderConsequence(focusFirst) {
    var node = currentNode();
    var choice = state.pendingChoice;
    var nextNode = cfg.nodes[state.pendingNext];
    clearEl(ui.content);
    ui.focusables = [];

    ui.content.appendChild(buildSceneBlock(node));
    var stepLabel = makeEl(doc, "p", "scen-step-label",
      "Decision " + state.log.length + " made");
    ui.content.appendChild(stepLabel);
    var heading = makeEl(doc, "h2", "scen-node-title", node.title);
    heading.setAttribute("tabindex", "-1");
    ui.content.appendChild(heading);
    var textBox = makeEl(doc, "div", "scen-node-text");
    textToParagraphs(doc, node.text).forEach(function (p) {
      textBox.appendChild(p);
    });
    ui.content.appendChild(textBox);

    var panel = makeEl(doc, "div", "scen-consequence");
    panel.setAttribute("role", "status");
    panel.setAttribute("aria-live", "polite");
    panel.appendChild(makeEl(doc, "h3", null, "Consequence"));
    var chosenLine = makeEl(doc, "p", null,
      "You chose: “" + (choice ? choice.label : "") + "”");
    chosenLine.style.fontWeight = "700";
    panel.appendChild(chosenLine);
    if (choice && choice.consequence) {
      textToParagraphs(doc, choice.consequence).forEach(function (p) {
        panel.appendChild(p);
      });
    }
    var lastEntry = state.log[state.log.length - 1];
    if (lastEntry && Object.keys(lastEntry.effects).length > 0) {
      var effectsTitle = makeEl(doc, "p", null, "Effect on your values:");
      panel.appendChild(effectsTitle);
      panel.appendChild(buildEffectsChips(lastEntry.effects, true));
    }
    ui.content.appendChild(panel);

    var actions = makeEl(doc, "div", "scen-actions");
    var continueLabel = nextNode && isEndingNode(nextNode)
      ? "See the outcome →"
      : "Continue →";
    var continueBtn = makeEl(doc, "button",
      "scen-btn scen-btn-primary scen-continue", continueLabel);
    continueBtn.setAttribute("type", "button");
    continueBtn.addEventListener("click", function () { continueNext(); });
    actions.appendChild(continueBtn);
    ui.focusables.push(continueBtn);
    if (cfg.allowUndo) {
      var undoBtn = buildUndoButton();
      actions.appendChild(undoBtn);
      ui.focusables.push(undoBtn);
    }
    ui.content.appendChild(actions);

    renderChrome();
    if (focusFirst) safeFocus(continueBtn);
  }

  function continueNext() {
    if (state.destroyed || state.phase !== "consequence") return false;
    var nextId = state.pendingNext;
    if (!nextId || !cfg.nodes[nextId]) return false;
    state.currentId = nextId;
    state.pendingNext = null;
    state.pendingChoice = null;
    state.lastDeltas = {};
    var node = currentNode();
    if (isEndingNode(node)) {
      state.phase = "ending";
      renderEnding(true);
    } else {
      state.phase = "node";
      state.visited[nextId] = true;
      renderNode(true);
    }
    return true;
  }

  /*
   * Undo the most recent decision. Works from the consequence panel, the
   * next node and the ending screen: scores, timeline and visited set are
   * restored to the snapshot taken when the choice was made.
   */
  function undo() {
    if (state.destroyed || !cfg.allowUndo) return false;
    if (state.history.length === 0) return false;
    var entry = state.history.pop();
    state.scores = copyScores(entry.scoresBefore);
    state.log.length = entry.logLengthBefore;
    state.visited = copyScores(entry.visitedBefore);
    state.currentId = entry.fromId;
    state.pendingNext = null;
    state.pendingChoice = null;
    state.lastDeltas = {};
    state.phase = "node";
    renderNode(true);
    return true;
  }

  function restart() {
    if (state.destroyed) return false;
    resetState();
    renderNode(true);
    return true;
  }

  function renderEnding(focusFirst) {
    var node = currentNode();
    var ending = node.ending || { title: node.title, kind: "neutral", summary: node.text };
    clearEl(ui.content);
    ui.focusables = [];

    ui.content.appendChild(buildSceneBlock(node));

    var avg = averageGoodness(cfg, state.scores);
    var badgeTone = "neutral";
    var badgeText = "Outcome reached";
    if (ending.kind === "balanced" || ending.kind === "positive") {
      badgeTone = "positive";
      badgeText = "Constructive outcome";
    } else if (ending.kind === "harsh" || ending.kind === "lenient") {
      badgeTone = "concern";
      badgeText = "Costly outcome";
    } else if (avg >= 0.62) {
      badgeTone = "positive";
      badgeText = "Constructive outcome";
    } else if (avg < 0.4) {
      badgeTone = "concern";
      badgeText = "Costly outcome";
    }
    var badge = makeEl(doc, "span", "scen-badge scen-badge-" + badgeTone, badgeText);
    ui.content.appendChild(badge);

    var heading = makeEl(doc, "h2", "scen-node-title", ending.title);
    heading.setAttribute("tabindex", "-1");
    ui.content.appendChild(heading);

    var summaryBox = makeEl(doc, "div", "scen-node-text");
    textToParagraphs(doc, ending.summary).forEach(function (p) {
      summaryBox.appendChild(p);
    });
    ui.content.appendChild(summaryBox);

    /* Debrief: one interpreted line per meter (rules first, then auto). */
    var debrief = makeEl(doc, "div", "scen-debrief");
    debrief.setAttribute("aria-label", "Debrief");
    debrief.appendChild(makeEl(doc, "h3", null,
      "Debrief — your values at the end"));
    debriefLines(cfg, state.scores).forEach(function (line) {
      var p = makeEl(doc, "p", "scen-debrief-line scen-debrief-" + line.tone);
      var startsWithLabel =
        line.text.toLowerCase().indexOf(String(line.label).toLowerCase()) === 0;
      if (!startsWithLabel) {
        p.appendChild(makeEl(doc, "strong", null,
          line.label + " (" + line.value + "): "));
      }
      p.appendChild(doc.createTextNode(line.text));
      debrief.appendChild(p);
    });
    var decisionsLine = makeEl(doc, "p", "scen-debrief-line scen-debrief-neutral",
      "You took " + state.log.length + " decision" +
      (state.log.length === 1 ? "" : "s") +
      " across " + totalDecisions + " decision points in this scenario.");
    debrief.appendChild(decisionsLine);
    ui.content.appendChild(debrief);

    /* Timeline of decisions. */
    var timelineWrap = makeEl(doc, "div", "scen-debrief");
    timelineWrap.appendChild(makeEl(doc, "h3", null, "Timeline of your decisions"));
    if (state.log.length === 0) {
      timelineWrap.appendChild(makeEl(doc, "p", "scen-debrief-line",
        "No decisions were recorded."));
    } else {
      var list = makeEl(doc, "ol", "scen-timeline");
      state.log.forEach(function (entry) {
        var item = makeEl(doc, "li", "scen-timeline-item");
        var head = makeEl(doc, "span", null,
          entry.fromTitle + " — ");
        head.appendChild(makeEl(doc, "span",
          "scen-timeline-choice", "“" + entry.choiceLabel + "”"));
        item.appendChild(head);
        if (Object.keys(entry.effects).length > 0) {
          item.appendChild(buildEffectsChips(entry.effects, true));
        }
        if (entry.consequence) {
          item.appendChild(makeEl(doc, "p", null, entry.consequence));
        }
        list.appendChild(item);
      });
      timelineWrap.appendChild(list);
    }
    ui.content.appendChild(timelineWrap);

    var actions = makeEl(doc, "div", "scen-actions");
    var restartBtn = makeEl(doc, "button",
      "scen-btn scen-btn-primary scen-restart", "↺ Restart scenario");
    restartBtn.setAttribute("type", "button");
    restartBtn.addEventListener("click", function () { restart(); });
    actions.appendChild(restartBtn);
    ui.focusables.push(restartBtn);
    if (cfg.allowUndo && state.history.length > 0) {
      var undoBtn = buildUndoButton();
      actions.appendChild(undoBtn);
      ui.focusables.push(undoBtn);
    }
    ui.content.appendChild(actions);

    renderChrome();
    if (focusFirst) safeFocus(restartBtn);
  }

  function onKeyDown(event) {
    if (state.destroyed || !event) return;
    var key = event.key || "";
    var targetTag = (event.target && event.target.tagName)
      ? String(event.target.tagName).toUpperCase()
      : "";
    var onButton = targetTag === "BUTTON";

    if (key === "ArrowDown" || key === "ArrowUp") {
      if (ui.focusables.length === 0) return;
      if (typeof event.preventDefault === "function") event.preventDefault();
      var active = doc.activeElement;
      var idx = ui.focusables.indexOf(active);
      var nextIdx;
      if (key === "ArrowDown") {
        nextIdx = idx < 0 ? 0 : (idx + 1) % ui.focusables.length;
      } else {
        nextIdx = idx < 0
          ? ui.focusables.length - 1
          : (idx - 1 + ui.focusables.length) % ui.focusables.length;
      }
      safeFocus(ui.focusables[nextIdx]);
      return;
    }

    if (state.phase === "node" && /^[1-9]$/.test(key)) {
      var pick = parseInt(key, 10) - 1;
      var node = currentNode();
      if (node && node.choices && node.choices[pick]) {
        if (typeof event.preventDefault === "function") event.preventDefault();
        choose(pick);
      }
      return;
    }

    if (state.phase === "consequence" && key === "Enter" && !onButton) {
      if (typeof event.preventDefault === "function") {
        event.preventDefault();
      }
      continueNext();
      return;
    }

    if ((key === "u" || key === "U") && !onButton) {
      if (cfg.allowUndo && state.history.length > 0) {
        if (typeof event.preventDefault === "function") {
          event.preventDefault();
        }
        undo();
      }
      return;
    }

    if ((key === "r" || key === "R") && state.phase === "ending" && !onButton) {
      if (typeof event.preventDefault === "function") {
        event.preventDefault();
      }
      restart();
    }
  }

  function getState() {
    return {
      nodeId: state.currentId,
      phase: state.phase,
      scores: copyScores(state.scores),
      decisions: state.log.length,
      historyLength: state.history.length,
      visited: Object.keys(state.visited),
      totalDecisions: totalDecisions,
      ending: state.phase === "ending" ? state.currentId : null,
      timeline: state.log.map(function (entry) {
        return {
          step: entry.step,
          fromId: entry.fromId,
          fromTitle: entry.fromTitle,
          choiceLabel: entry.choiceLabel,
          nextId: entry.nextId,
          effects: copyScores(entry.effects),
          consequence: entry.consequence
        };
      })
    };
  }

  function destroy() {
    if (state.destroyed) return;
    state.destroyed = true;
    if (ui.root && typeof ui.root.removeEventListener === "function") {
      ui.root.removeEventListener("keydown", onKeyDown);
    }
  }

  /* Build the shell, reset state and show the first node. */
  resetState();
  var rootEl = buildShell();
  if (isEndingNode(currentNode())) {
    state.phase = "ending";
    renderEnding(false);
  } else {
    renderNode(false);
  }

  return {
    version: VERSION,
    root: rootEl,
    restart: restart,
    undo: undo,
    choose: choose,
    continueNext: continueNext,
    getState: getState,
    destroy: destroy,
    config: cfg
  };
}

/* ------------------------------------------------------------------ */
/* Public API                                                          */
/* ------------------------------------------------------------------ */

function renderErrorPanel(hostEl, doc, errors, warnings) {
  clearEl(hostEl);
  var panel = makeEl(doc, "div", "scen-root scen-error");
  panel.setAttribute("role", "alert");
  panel.appendChild(makeEl(doc, "h2", null, "Scenario could not start"));
  var intro = makeEl(doc, "p", null,
    "The scenario configuration has problems that must be fixed first:");
  panel.appendChild(intro);
  var list = makeEl(doc, "ul", null);
  errors.forEach(function (msg) {
    list.appendChild(makeEl(doc, "li", null, msg));
  });
  warnings.forEach(function (msg) {
    list.appendChild(makeEl(doc, "li", null, msg));
  });
  panel.appendChild(list);
  hostEl.appendChild(panel);
  return panel;
}

function mount(hostEl, config) {
  if (!hostEl || typeof hostEl.appendChild !== "function") {
    throw new TypeError(
      "ScenarioEngine.mount(hostEl, config): hostEl must be a DOM element.");
  }
  var doc = hostEl.ownerDocument || defaultDocument();
  if (!doc) {
    throw new TypeError("ScenarioEngine.mount: no document is available.");
  }
  ensureStyles(doc);

  var rawConfig = (config === undefined || config === null)
    ? DEMO_CONFIG
    : config;
  var normalized = normalizeConfig(rawConfig);

  if (normalized.errors.length > 0) {
    renderErrorPanel(hostEl, doc, normalized.errors, normalized.warnings);
    try {
      if (typeof console !== "undefined" && console.error) {
        console.error("ScenarioEngine: invalid config:",
          normalized.errors.join("; "));
      }
    } catch (e) { /* logging is best-effort */ }
    var failedState = {
      nodeId: null,
      phase: "error",
      scores: {},
      decisions: 0,
      historyLength: 0,
      visited: [],
      totalDecisions: 0,
      ending: null,
      timeline: [],
      error: normalized.errors.slice()
    };
    return {
      version: VERSION,
      root: hostEl.children && hostEl.children[0] ? hostEl.children[0] : null,
      error: normalized.errors.slice(),
      warnings: normalized.warnings.slice(),
      restart: function () { return false; },
      undo: function () { return false; },
      choose: function () { return false; },
      continueNext: function () { return false; },
      getState: function () {
        var copy = {};
        Object.keys(failedState).forEach(function (k) {
          copy[k] = failedState[k];
        });
        copy.error = failedState.error.slice();
        return copy;
      },
      destroy: function () { clearEl(hostEl); },
      config: normalized.cfg
    };
  }

  if (normalized.warnings.length > 0) {
    try {
      if (typeof console !== "undefined" && console.warn) {
        console.warn("ScenarioEngine: config warnings:",
          normalized.warnings.join("; "));
      }
    } catch (e) { /* logging is best-effort */ }
  }

  clearEl(hostEl);
  var instance = createInstance(hostEl, normalized.cfg);
  hostEl.appendChild(instance.root);
  return instance;
}

var api = {
  mount: mount,
  version: VERSION
};

if (global) {
  global.ScenarioEngine = api;
}

if (typeof module !== "undefined" && module.exports) {
  module.exports = {
    mount: mount,
    version: VERSION,
    demoConfig: DEMO_CONFIG,
    _internals: {
      normalizeConfig: normalizeConfig,
      computeReachable: computeReachable,
      totalDecisionCount: totalDecisionCount,
      debriefLines: debriefLines,
      goodness: goodness,
      isEndingNode: isEndingNode,
      drawScene: drawScene
    }
  };
}

})(typeof window !== "undefined" ? window : globalThis);
