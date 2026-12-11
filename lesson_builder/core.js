/* ==========================================================================
   Anthocyan AI — Lesson runtime v8
   Canvas simulation engines, theme control, checks, quiz, scrollspy.
   No external dependencies (MathJax is loaded separately and optional).
   ========================================================================== */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------
     Small utilities
     --------------------------------------------------------------------- */
  var root = document.documentElement;
  var reduceMotion = false;
  try { reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}

  function cssVar(name) {
    return getComputedStyle(root).getPropertyValue(name).trim();
  }
  var PALETTE = {};
  function refreshPalette() {
    PALETTE = {
      bg: cssVar('--canvas-bg') || '#ffffff',
      grid: cssVar('--canvas-grid') || '#e6ecf5',
      ink: cssVar('--canvas-ink') || '#0f172a',
      muted: cssVar('--canvas-muted') || '#64748b',
      accent: cssVar('--accent-strong') || '#0d9488',
      indigo: cssVar('--indigo') || '#4f46e5',
      amber: cssVar('--amber') || '#d97706',
      rose: cssVar('--rose') || '#e11d48',
      sky: cssVar('--sky') || '#0ea5e9',
      violet: cssVar('--violet') || '#7c3aed',
      ok: cssVar('--ok') || '#15803d',
      bad: cssVar('--bad') || '#b91c1c',
      panel: cssVar('--surface-2') || '#f8fafc',
      line: cssVar('--line') || '#e2e8f0'
    };
  }
  refreshPalette();

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function deg(d) { return d * Math.PI / 180; }
  function rad(r) { return r * 180 / Math.PI; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function isNum(v) { return typeof v === 'number' && isFinite(v); }

  var SUPS = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻', '+': '⁺' };
  function sup(s) { return String(s).split('').map(function (c) { return SUPS[c] || c; }).join(''); }
  function fmt(v, d) {
    if (!isNum(v)) return '—';
    var a = Math.abs(v);
    if (a !== 0 && (a < 0.01 || a >= 100000)) {
      var ex = v.toExponential(2).split('e');
      var e = parseInt(ex[1], 10);
      return ex[0] + '×10' + sup(e);
    }
    if (d === undefined) d = (a >= 100) ? 1 : (a >= 10 ? 2 : 3);
    return parseFloat(v.toFixed(d)).toString();
  }
  function pct(v) { return fmt(v * 100, 1) + '%'; }
  function signed(v, d) { return (v >= 0 ? '+' : '') + fmt(v, d); }

  /* deterministic pseudo-random for particle systems */
  function hash(n) {
    var x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  function erf(x) {
    var s = x < 0 ? -1 : 1; x = Math.abs(x);
    var t = 1 / (1 + 0.3275911 * x);
    var y = 1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x);
    return s * y;
  }
  function normalCdf(z) { return 0.5 * (1 + erf(z / Math.SQRT2)); }

  /* ---------------------------------------------------------------------
     Canvas drawing helpers
     --------------------------------------------------------------------- */
  function clear(s) {
    s.ctx.setTransform(s.dpr, 0, 0, s.dpr, 0, 0);
    s.ctx.clearRect(0, 0, s.w, s.h);
    s.ctx.fillStyle = PALETTE.bg;
    s.ctx.fillRect(0, 0, s.w, s.h);
  }
  function grid(s, step) {
    step = step || 38;
    var e = s.ctx;
    e.strokeStyle = PALETTE.grid;
    e.lineWidth = 1;
    e.beginPath();
    for (var x = step; x < s.w; x += step) { e.moveTo(Math.round(x) + 0.5, 0); e.lineTo(Math.round(x) + 0.5, s.h); }
    for (var y = step; y < s.h; y += step) { e.moveTo(0, Math.round(y) + 0.5); e.lineTo(s.w, Math.round(y) + 0.5); }
    e.stroke();
  }
  function line(s, x1, y1, x2, y2, color, lw, dash) {
    var e = s.ctx;
    e.save();
    e.strokeStyle = color || PALETTE.ink;
    e.lineWidth = lw || 1.5;
    e.lineCap = 'round';
    if (dash) e.setLineDash(dash);
    e.beginPath(); e.moveTo(x1, y1); e.lineTo(x2, y2); e.stroke();
    e.restore();
  }
  function poly(s, pts, color, lw, dash) {
    if (!pts.length) return;
    var e = s.ctx;
    e.save();
    e.strokeStyle = color || PALETTE.ink;
    e.lineWidth = lw || 2;
    e.lineJoin = 'round';
    e.lineCap = 'round';
    if (dash) e.setLineDash(dash);
    e.beginPath(); e.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) e.lineTo(pts[i][0], pts[i][1]);
    e.stroke();
    e.restore();
  }
  function fillPoly(s, pts, color) {
    if (!pts.length) return;
    var e = s.ctx;
    e.save(); e.fillStyle = color;
    e.beginPath(); e.moveTo(pts[0][0], pts[0][1]);
    for (var i = 1; i < pts.length; i++) e.lineTo(pts[i][0], pts[i][1]);
    e.closePath(); e.fill(); e.restore();
  }
  function circle(s, x, y, r, fill, stroke, lw) {
    var e = s.ctx;
    e.beginPath(); e.arc(x, y, Math.max(0.5, r), 0, Math.PI * 2);
    if (fill) { e.fillStyle = fill; e.fill(); }
    if (stroke) { e.strokeStyle = stroke; e.lineWidth = lw || 2; e.stroke(); }
  }
  function rect(s, x, y, w, h, fill, stroke, lw, radius) {
    var e = s.ctx;
    var r = Math.min(radius || 0, Math.abs(w) / 2, Math.abs(h) / 2);
    e.beginPath();
    if (e.roundRect) {
      e.roundRect(x, y, w, h, r);
    } else {
      e.moveTo(x + r, y);
      e.lineTo(x + w - r, y); e.quadraticCurveTo(x + w, y, x + w, y + r);
      e.lineTo(x + w, y + h - r); e.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
      e.lineTo(x + r, y + h); e.quadraticCurveTo(x, y + h, x, y + h - r);
      e.lineTo(x, y + r); e.quadraticCurveTo(x, y, x + r, y);
    }
    if (fill) { e.fillStyle = fill; e.fill(); }
    if (stroke) { e.strokeStyle = stroke; e.lineWidth = lw || 1.5; e.stroke(); }
  }
  function text(s, str, x, y, color, size, align, weight, baseline) {
    var e = s.ctx;
    e.save();
    e.fillStyle = color || PALETTE.ink;
    e.font = (weight || 600) + ' ' + (size || 12) + 'px "Plus Jakarta Sans", system-ui, -apple-system, sans-serif';
    e.textAlign = align || 'left';
    e.textBaseline = baseline || 'middle';
    e.fillText(String(str), x, y);
    e.restore();
  }
  function arrow(s, x1, y1, x2, y2, color, lw, head) {
    var e = s.ctx;
    var ang = Math.atan2(y2 - y1, x2 - x1);
    var hd = head || 8;
    lw = lw || 2;
    e.save();
    e.strokeStyle = color || PALETTE.ink; e.fillStyle = color || PALETTE.ink;
    e.lineWidth = lw; e.lineCap = 'round';
    e.beginPath(); e.moveTo(x1, y1); e.lineTo(x2 - Math.cos(ang) * hd * 0.55, y2 - Math.sin(ang) * hd * 0.55); e.stroke();
    e.beginPath();
    e.moveTo(x2, y2);
    e.lineTo(x2 - Math.cos(ang - 0.42) * hd, y2 - Math.sin(ang - 0.42) * hd);
    e.lineTo(x2 - Math.cos(ang + 0.42) * hd, y2 - Math.sin(ang + 0.42) * hd);
    e.closePath(); e.fill();
    e.restore();
  }
  function bracketH(s, x1, x2, y, labelTxt, color) {
    var c = color || PALETTE.muted;
    line(s, x1, y, x2, y, c, 1);
    line(s, x1, y - 4, x1, y + 4, c, 1);
    line(s, x2, y - 4, x2, y + 4, c, 1);
    text(s, labelTxt, (x1 + x2) / 2, y - 9, c, 11, 'center', 600);
  }
  function dot(s, x, y, r, color, glow) {
    if (glow) {
      var g = s.ctx.createRadialGradient(x, y, 0, x, y, r * 3.4);
      g.addColorStop(0, color); g.addColorStop(1, 'rgba(0,0,0,0)');
      s.ctx.fillStyle = g;
      s.ctx.globalAlpha = 0.35;
      s.ctx.beginPath(); s.ctx.arc(x, y, r * 3.4, 0, Math.PI * 2); s.ctx.fill();
      s.ctx.globalAlpha = 1;
    }
    circle(s, x, y, r, color);
  }
  function metric(l, v) { return { l: l, v: v }; }
  function trimLabel(t, n) { t = String(t); return t.length > n ? t.slice(0, n - 1) + '…' : t; }

  /* ---------------------------------------------------------------------
     Simulation engines
     Each engine: defaults, optional resetOnChange, reset(s), step(s, dt), draw(s), metrics(s)
     s.p = params, s.cfg = config, s.t = elapsed seconds, s.state = mutable
     --------------------------------------------------------------------- */
  var ENGINES = {};

  /* ============================ PROJECTILE ============================ */
  ENGINES.projectile = {
    defaults: { v0: 25, angle: 45, g: 9.81, height: 0 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, g = Math.max(0.5, p.g), v0 = Math.max(0.1, p.v0);
      var ang = deg(clamp(p.angle, 1, 89));
      var h0 = Math.max(0, p.height || 0);
      var vx = v0 * Math.cos(ang), vy = v0 * Math.sin(ang);
      var tf = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * g * h0))) / g;
      var R = vx * tf;
      var H = h0 + vy * vy / (2 * g);
      var xmax = Math.max(R * 1.18, 4), ymax = Math.max(H * 1.3, 4);
      var ox = 58, oy = h - 44;
      var sc = Math.min((w - 92) / xmax, (h - 84) / ymax);
      sc = Math.max(1, sc);

      grid(s, 38);
      // ground
      line(s, 0, oy, w, oy, P.line, 1.5);
      // launch platform
      if (h0 > 0.05) {
        rect(s, ox - 10, oy - h0 * sc, 14, h0 * sc, P.line, null, 0, 3);
      }
      // axes
      arrow(s, ox, oy, Math.min(w - 16, ox + R * sc + 18), oy, P.muted, 1.4, 7);
      arrow(s, ox, oy, ox, 18, P.muted, 1.4, 7);
      text(s, 'x (m)', Math.min(w - 22, ox + R * sc + 24), oy + 16, P.muted, 11, 'left');
      text(s, 'y (m)', ox - 10, 24, P.muted, 11, 'right');

      // world tick marks
      var stepM = Math.max(1, Math.round(xmax / 5));
      for (var tx = stepM; tx * sc < w - ox - 30; tx += stepM) {
        line(s, ox + tx * sc, oy, ox + tx * sc, oy + 4, P.faint || P.muted, 1);
        text(s, tx + '', ox + tx * sc, oy + 15, P.muted, 10, 'center');
      }
      for (var ty = stepM; ty * sc < oy - 26; ty += stepM) {
        line(s, ox - 4, oy - ty * sc, ox, oy - ty * sc, P.muted, 1);
        text(s, ty + '', ox - 8, oy - ty * sc, P.muted, 10, 'right');
      }

      // ghost trajectories for range mode
      if (s.cfg.mode === 'range') {
        [15, 30, 45, 60, 75].forEach(function (a) {
          var ar = deg(a), vxr = v0 * Math.cos(ar), vyr = v0 * Math.sin(ar);
          var tfr = (vyr + Math.sqrt(Math.max(0, vyr * vyr + 2 * g * h0))) / g;
          var pts = [];
          for (var i = 0; i <= 60; i++) {
            var tt = tfr * i / 60;
            pts.push([ox + vxr * tt * sc, oy - (h0 + vyr * tt - 0.5 * g * tt * tt) * sc]);
          }
          poly(s, pts, a === Math.round(p.angle) ? P.accent : P.muted, a === Math.round(p.angle) ? 2 : 1.2, a === Math.round(p.angle) ? null : [4, 5]);
          if (a === 45 || a === 60 || a === 30) {
            text(s, a + '°', ox + vxr * tfr * sc - 12, oy - 12, P.muted, 10, 'center');
          }
        });
      }

      // main trajectory
      var path = [];
      for (var k = 0; k <= 100; k++) {
        var t = tf * k / 100;
        path.push([ox + vx * t * sc, oy - (h0 + vy * t - 0.5 * g * t * t) * sc]);
      }
      if (s.cfg.mode !== 'range') {
        var area = path.concat([[ox, oy], [ox, oy]]);
        fillPoly(s, area, 'rgba(13,148,136,0.05)');
      }
      poly(s, path, P.accent, 2.6);

      // apex marker
      if (H > 0.1) {
        var ax = ox + vx * (vy / g) * sc;
        var ay = oy - H * sc;
        line(s, ax, oy, ax, ay, P.muted, 1, [3, 4]);
        text(s, 'apex ' + fmt(H, 1) + ' m', clamp(ax + 6, 8, w - 90), ay - 10, P.muted, 10, 'left');
        circle(s, ax, ay, 2.5, P.muted);
      }

      // range bracket
      if (R > 0.05) {
        bracketH(s, ox, ox + R * sc, oy + 30, 'R = ' + fmt(R, 1) + ' m', P.accent);
      }

      // moving projectile
      var tt = s.t % (tf + 1.15);
      if (tt <= tf) {
        var px = ox + vx * tt * sc;
        var py = oy - (h0 + vy * tt - 0.5 * g * tt * tt) * sc;
        // velocity components
        var vvx = vx, vvy = vy - g * tt;
        var vscale = 20 / Math.max(v0, 1);
        arrow(s, px, py, px + vvx * vscale, py, P.sky, 1.6, 6);
        arrow(s, px, py, px, py - vvy * vscale, P.amber, 1.6, 6);
        line(s, px, py, px + vvx * vscale, py - vvy * vscale, P.rose, 1.2, [3, 3]);
        dot(s, px, py, 6.5, P.rose, true);
        if (s.cfg.mode === 'relative') {
          text(s, 'vₓ constant = ' + fmt(vvx, 1) + ' m/s', clamp(px + 35, 8, w - 140), py - 18, P.sky, 10, 'left');
          text(s, 'vᵧ changes', clamp(px + 35, 8, w - 120), py + 2, P.amber, 10, 'left');
        }
      } else {
        dot(s, ox + R * sc, oy, 6.5, P.rose);
      }
    },
    metrics: function (s) {
      var p = s.p, g = Math.max(0.5, p.g), v0 = Math.max(0.1, p.v0);
      var ang = deg(clamp(p.angle, 1, 89)), h0 = Math.max(0, p.height || 0);
      var vx = v0 * Math.cos(ang), vy = v0 * Math.sin(ang);
      var tf = (vy + Math.sqrt(Math.max(0, vy * vy + 2 * g * h0))) / g;
      var tt = s.t % (tf + 1.15);
      var speed = tt <= tf ? Math.sqrt(vx * vx + Math.pow(vy - g * tt, 2)) : 0;
      return [
        metric('Range', fmt(vx * tf, 1) + ' m'),
        metric('Max height', fmt(h0 + vy * vy / (2 * g), 1) + ' m'),
        metric('Flight time', fmt(tf, 2) + ' s'),
        metric('Current speed', fmt(speed, 1) + ' m/s')
      ];
    }
  };

  /* ============================== FORCES ============================== */
  ENGINES.forces = {
    defaults: { mass: 10, angle: 30, mu: 0.2, applied: 0 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p;
      var m = Math.max(0.1, p.mass), th = deg(clamp(p.angle, 1, 80));
      var mu = clamp(p.mu, 0, 1.5), Fa = p.applied || 0;
      var g = 9.81, mg = m * g;
      var N = mg * Math.cos(th);
      var drive = Fa - mg * Math.sin(th);
      var fricMax = mu * N;
      var moving = Math.abs(drive) > fricMax;
      var fric = moving ? fricMax * Math.sign(drive) : drive;
      var net = drive - fric;
      var a = net / m;

      grid(s, 38);

      if (s.cfg.mode === 'elastic') {
        // tensile bar + stress-strain curve
        var load = Math.max(0, mg + Fa);
        var area = 1e-4; // m^2
        var stress = load / area; // Pa
        var E = 200e9;
        var strain = stress / E;
        var barY = h * 0.36;
        var barW = Math.min(w * 0.55, 330);
        var barX = 50;
        rect(s, barX, barY - 18, barW, 36, P.accent, null, 0, 4);
        arrow(s, barX - 28, barY, barX - 2, barY, P.rose, 2.5, 9);
        arrow(s, barX + barW + 28, barY, barX + barW + 2, barY, P.rose, 2.5, 9);
        text(s, 'load ' + fmt(load, 0) + ' N', barX, barY - 30, P.ink, 11, 'left');
        text(s, 'A = 1.0 cm²', barX, barY + 30, P.muted, 10, 'left');
        line(s, barX, barY - 26, barX, barY - 10, P.rose, 2);
        line(s, barX + barW, barY - 26, barX + barW, barY - 10, P.rose, 2);

        // inset stress-strain
        var bx = 48, by = h - 46, bw = w - 96, bh = h * 0.32;
        line(s, bx, by, bx + bw, by, P.muted, 1.3);
        line(s, bx, by, bx, by - bh, P.muted, 1.3);
        text(s, 'strain ε', bx + bw, by + 16, P.muted, 10, 'right');
        text(s, 'stress σ', bx, by - bh - 12, P.muted, 10, 'left');
        var maxStrain = 0.012, maxStress = 1.2e9;
        var pts = [[bx, by]];
        for (var i = 1; i <= 50; i++) {
          var st = maxStrain * i / 50;
          var sg = Math.min(st * E, maxStress);
          pts.push([bx + (st / maxStrain) * bw, by - (sg / maxStress) * bh]);
        }
        poly(s, pts, P.indigo, 2);
        var opx = bx + clamp(strain / maxStrain, 0, 1) * bw;
        var opy = by - clamp(stress / maxStress, 0, 1) * bh;
        line(s, opx, by, opx, opy, P.amber, 1, [3, 3]);
        line(s, bx, opy, opx, opy, P.amber, 1, [3, 3]);
        circle(s, opx, opy, 4, P.amber);
        text(s, 'σ = ' + fmt(stress / 1e6, 2) + ' MPa', clamp(opx + 8, bx, bx + bw - 100), clamp(opy - 12, by - bh + 10, by - 10), P.amber, 10, 'left');
        text(s, 'E = 200 GPa', bx + bw - 8, by - bh + 12, P.muted, 10, 'right');
        return;
      }

      // incline geometry
      var baseY = h - 50;
      var maxRise = h - 120;
      var run = w - 120;
      var rise = Math.min(run * Math.tan(th), maxRise);
      var usedRun = rise / Math.tan(th);
      var x0 = 60, y0 = baseY;
      var x1 = x0 + usedRun, y1 = baseY - rise;
      fillPoly(s, [[x0, y0], [x1, y1], [x1, y0]], 'rgba(100,116,139,0.09)');
      line(s, x0, y0, x1, y1, P.muted, 2.5);
      line(s, x0, y0, x1, y0, P.muted, 1.5);
      // angle arc
      var arcR = Math.min(52, usedRun * 0.3);
      e.beginPath(); e.arc(x0, y0, arcR, -th, 0); e.strokeStyle = P.amber; e.lineWidth = 1.5; e.stroke();
      text(s, fmt(p.angle, 0) + '°', x0 + arcR + 12, y0 - arcR * 0.32, P.amber, 11, 'left');

      var t = 0.55;
      var bx = lerp(x0, x1, t), by = lerp(y0, y1, t);
      var nx = Math.sin(th), ny = -Math.cos(th); // normal direction (up-left-ish)
      var ux = Math.cos(th), uy = -Math.sin(th); // up-slope
      var blockSize = 40;
      e.save();
      e.translate(bx, by);
      e.rotate(-th);
      rect(s, -blockSize / 2, -blockSize, blockSize, blockSize, 'rgba(79,70,229,0.14)', P.indigo, 2, 3);
      e.restore();
      text(s, 'm = ' + fmt(m, 1) + ' kg', bx, by - blockSize / 2 - 12, P.indigo, 11, 'center', 700);

      var maxF = Math.max(mg + Math.abs(Fa), N, 1);
      var L = function (f) { return 14 + 62 * Math.min(1, Math.abs(f) / maxF); };
      // weight
      arrow(s, bx, by, bx, by + L(mg), P.rose, 2.2, 8);
      text(s, 'mg', bx + 10, by + L(mg) * 0.7, P.rose, 10, 'left');
      // normal
      arrow(s, bx, by, bx + nx * L(N), by + ny * L(N), P.sky, 2.2, 8);
      text(s, 'N', bx + nx * L(N) + 8, by + ny * L(N), P.sky, 10, 'left');
      // friction (along slope, opposite drive)
      if (Math.abs(fric) > 0.01) {
        var fd = fric > 0 ? -1 : 1;
        arrow(s, bx, by, bx + fd * ux * L(fric), by + fd * uy * L(fric), P.amber, 2.2, 8);
        text(s, 'f', bx + fd * ux * L(fric) + 6, by + fd * uy * L(fric) - 8, P.amber, 10, 'left');
      }
      // applied
      if (Math.abs(Fa) > 0.01) {
        var ad = Fa >= 0 ? 1 : -1;
        arrow(s, bx, by, bx + ad * ux * L(Fa), by + ad * uy * L(Fa), P.violet, 2.2, 8);
        text(s, 'Fₐ', bx + ad * ux * L(Fa) + 6, by + ad * uy * L(Fa) - 8, P.violet, 10, 'left');
      }
      text(s, moving ? 'sliding · a = ' + fmt(a, 2) + ' m/s²' : 'static · equilibrium', 14, 22, moving ? P.amber : P.ok, 11, 'left', 700);
    },
    metrics: function (s) {
      var p = s.p;
      var m = Math.max(0.1, p.mass), th = deg(clamp(p.angle, 1, 80));
      var mu = clamp(p.mu, 0, 1.5), Fa = p.applied || 0;
      var mg = m * 9.81, N = mg * Math.cos(th);
      var drive = Fa - mg * Math.sin(th);
      var fricMax = mu * N;
      var moving = Math.abs(drive) > fricMax;
      var fric = moving ? fricMax * Math.sign(drive) : drive;
      var a = (drive - fric) / m;
      if (s.cfg.mode === 'elastic') {
        var load = Math.max(0, mg + Fa);
        var stress = load / 1e-4;
        return [
          metric('Load', fmt(load, 0) + ' N'),
          metric('Stress', fmt(stress / 1e6, 2) + ' MPa'),
          metric('Strain', fmt(stress / 200e9, 4)),
          metric('Elongation', fmt(stress / 200e9 * 1, 4) + ' m')
        ];
      }
      return [
        metric('Weight', fmt(mg, 1) + ' N'),
        metric('Normal', fmt(N, 1) + ' N'),
        metric('Friction', fmt(fric, 1) + ' N'),
        metric('Acceleration', fmt(a, 2) + ' m/s²')
      ];
    }
  };

  /* ============================ OSCILLATOR ============================ */
  ENGINES.oscillator = {
    defaults: { amplitude: 1, frequency: 0.5, damping: 0.05, length: 1 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, A = Math.max(0.02, p.amplitude);
      var mode = s.cfg.mode || 'spring';
      var damping = clamp(p.damping, 0, 0.6);

      grid(s, 38);

      if (mode === 'pendulum') {
        var Lm = Math.max(0.1, p.length);
        var px = clamp(70 + Lm * 90, 80, Math.min(h * 0.66, 300));
        var wp = Math.sqrt(9.81 / Lm);
        var gamma = damping * 0.7;
        var thMax = clamp(A * 0.32, 0.06, 0.85);
        var theta = thMax * Math.exp(-gamma * s.t) * Math.cos(wp * s.t);
        var ox = w / 2, oy = 54;
        var bx = ox + Math.sin(theta) * px, by = oy + Math.cos(theta) * px;
        line(s, ox - 30, oy, ox + 30, oy, P.muted, 4);
        line(s, ox, oy, bx, by, P.ink, 2);
        circle(s, bx, by, 15, P.indigo);
        circle(s, bx - 4, by - 4, 3, 'rgba(255,255,255,0.55)');
        // arc
        e.beginPath(); e.arc(ox, oy, px, Math.PI / 2 - Math.abs(theta), Math.PI / 2 + Math.abs(theta));
        e.strokeStyle = P.accent; e.lineWidth = 1.2; e.setLineDash([3, 4]); e.stroke(); e.setLineDash([]);
        line(s, ox, oy, ox, oy + px, P.muted, 1, [3, 5]);
        text(s, 'θ = ' + fmt(rad(theta), 1) + '°', ox + 12, oy + px * 0.55, P.accent, 11, 'left');
        text(s, 'L = ' + fmt(Lm, 2) + ' m', ox + 12, oy + px * 0.7, P.muted, 10, 'left');
        var T = 2 * Math.PI * Math.sqrt(Lm / 9.81);
        text(s, 'T = ' + fmt(T, 2) + ' s', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      // spring (horizontal)
      var f = Math.max(0.02, p.frequency);
      var om = 2 * Math.PI * f;
      var gammaS = damping * om;
      var x = A * Math.exp(-gammaS * s.t) * Math.cos(om * s.t);
      var wallX = 54, eqX = Math.min(w * 0.56, w - 170);
      var scale = Math.min(120, (w * 0.22) / Math.max(A, 0.4));
      var massX = eqX + x * scale;
      var y0 = h * 0.42;
      // wall
      rect(s, wallX - 12, y0 - 64, 12, 128, P.muted, null, 0, 3);
      for (var i = 0; i < 8; i++) {
        line(s, wallX - 12, y0 - 64 + i * 16, wallX - 18, y0 - 56 + i * 16, P.muted, 1.2);
      }
      // spring coils
      var coils = 12, xA = wallX, xB = massX - 24;
      var midY = y0;
      e.save();
      e.strokeStyle = P.accent; e.lineWidth = 2; e.lineJoin = 'round';
      e.beginPath(); e.moveTo(xA, midY);
      for (var c = 1; c < coils; c++) {
        var tt = c / coils;
        e.lineTo(lerp(xA, xB, tt), midY + (c % 2 === 0 ? -14 : 14));
      }
      e.lineTo(xB, midY); e.stroke();
      e.restore();
      // equilibrium marker
      line(s, eqX, y0 - 74, eqX, y0 + 54, P.muted, 1, [3, 5]);
      text(s, 'equilibrium', eqX, y0 - 82, P.muted, 10, 'center');
      // mass
      rect(s, massX - 24, y0 - 26, 48, 52, 'rgba(79,70,229,0.16)', P.indigo, 2, 4);
      text(s, 'm', massX, y0, P.indigo, 13, 'center', 700);
      // displacement bracket
      line(s, massX, y0 + 42, massX, y0 + 58, P.amber, 1.2);
      line(s, eqX, y0 + 58, massX, y0 + 58, P.amber, 1.2);
      line(s, eqX, y0 + 42, eqX, y0 + 58, P.amber, 1.2);
      text(s, 'x = ' + fmt(x, 2) + ' m', (massX + eqX) / 2, y0 + 70, P.amber, 10, 'center');
      // velocity arrow
      var v = -A * om * Math.exp(-gammaS * s.t) * Math.sin(om * s.t);
      arrow(s, massX, y0 - 44, massX + clamp(v * 12, -60, 60), y0 - 44, P.sky, 1.8, 6);
      text(s, 'v', massX + clamp(v * 12, -60, 60) + 6, y0 - 52, P.sky, 10, 'left');

      if (mode === 'energy') {
        var m = 1, k = om * om * m;
        var KE = 0.5 * m * v * v, PE = 0.5 * k * x * x;
        var maxE = Math.max(0.5 * k * A * A, 0.001);
        var bx2 = w - 74, baseY = h - 48, barH = h * 0.46;
        line(s, bx2 - 34, baseY, bx2 + 34, baseY, P.muted, 1.2);
        var bars = [
          ['KE', KE, P.sky], ['PE', PE, P.indigo], ['E', KE + PE, P.accent]
        ];
        bars.forEach(function (b, bi) {
          var hgt = clamp(b[1] / maxE, 0, 1) * barH;
          rect(s, bx2 - 30 + bi * 25, baseY - hgt, 16, hgt, b[2], null, 0, 3);
          text(s, b[0], bx2 - 22 + bi * 25, baseY + 14, P.muted, 9, 'center');
        });
        text(s, 'energy', bx2, baseY - barH - 14, P.muted, 10, 'center');
      }

      var T2 = 1 / f;
      text(s, 'T = ' + fmt(T2, 2) + ' s  ·  ω = ' + fmt(om, 2) + ' rad/s', 14, 22, P.accent, 11, 'left', 700);
    },
    metrics: function (s) {
      var p = s.p, A = Math.max(0.02, p.amplitude);
      var mode = s.cfg.mode || 'spring';
      if (mode === 'pendulum') {
        var Lm = Math.max(0.1, p.length);
        var T = 2 * Math.PI * Math.sqrt(Lm / 9.81);
        var thMax = clamp(A * 0.32, 0.06, 0.85);
        var theta = thMax * Math.exp(-clamp(p.damping, 0, 0.6) * 0.7 * s.t) * Math.cos(Math.sqrt(9.81 / Lm) * s.t);
        return [
          metric('Period', fmt(T, 2) + ' s'),
          metric('Frequency', fmt(1 / T, 2) + ' Hz'),
          metric('Angle', fmt(rad(theta), 1) + '°'),
          metric('Length', fmt(Lm, 2) + ' m')
        ];
      }
      var f = Math.max(0.02, p.frequency), om = 2 * Math.PI * f;
      var d = clamp(p.damping, 0, 0.6);
      var x = A * Math.exp(-d * om * s.t) * Math.cos(om * s.t);
      var v = -A * om * Math.exp(-d * om * s.t) * Math.sin(om * s.t);
      var k = om * om;
      return [
        metric('Period', fmt(1 / f, 2) + ' s'),
        metric('Position', fmt(x, 2) + ' m'),
        metric('Speed', fmt(Math.abs(v), 2) + ' m/s'),
        metric('Total energy', fmt(0.5 * k * (x * x + v * v / (om * om)), 2) + ' J')
      ];
    }
  };

  /* ============================= ROTATION ============================= */
  ENGINES.rotation = {
    defaults: { torque: 2, inertia: 0.5, radius: 0.5, omega0: 0 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p;
      var tau = p.torque, I = Math.max(0.01, p.inertia);
      var omega0 = p.omega0 || 0;
      var mode = s.cfg.mode || 'disk';
      grid(s, 38);

      if (mode === 'rolling') {
        var th = deg(22);
        var yb = h - 52;
        var x0 = 60, x1 = w - 60;
        var rise = (x1 - x0) * Math.tan(th);
        line(s, x0, yb, x1, yb - rise, P.muted, 2.5);
        var Rpx = clamp(p.radius * 90, 22, 56);
        var m = 1;
        var a = 9.81 * Math.sin(th) / (1 + I / (m * p.radius * p.radius));
        var runLen = Math.hypot(x1 - x0, rise);
        var dist = 0.5 * a * Math.pow(s.t % 4, 2);
        var frac = clamp(dist / Math.max(runLen / 90, 0.01), 0, 1);
        var cx = lerp(x0 + 40, x1 - 40, frac);
        var cy = lerp(yb - 40 * Math.tan(th), yb - rise + 40 * Math.tan(th), frac) - Rpx / Math.cos(th);
        // position on incline: use param along slope
        var sx = lerp(x0 + 30, x1 - 30, frac);
        var sy = lerp(yb - 30 * Math.tan(th), yb - rise + 30 * Math.tan(th), frac) - Rpx / Math.cos(th);
        var ang = -(dist / Math.max(p.radius, 0.05));
        e.save(); e.translate(sx, sy); e.rotate(-th);
        circle(s, 0, 0, Rpx, 'rgba(79,70,229,0.14)', P.indigo, 2.5);
        e.save(); e.rotate(ang);
        line(s, 0, 0, Rpx * 0.75, 0, P.indigo, 2.4);
        circle(s, Rpx * 0.75, 0, 3.5, P.indigo);
        e.restore();
        e.restore();
        arrow(s, sx - 30, sy + Rpx + 8, sx + 34, sy + Rpx + 8, P.accent, 2, 7);
        text(s, 'v = ' + fmt(a * (s.t % 4), 1) + ' m/s', sx + 40, sy + Rpx + 8, P.accent, 10, 'left');
        text(s, 'rolling without slipping', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      var cx = w / 2, cy = h / 2 + 12;
      var R = Math.min(w, h) * (mode === 'skater' ? 0.2 : 0.29);
      R = Math.min(R, 132);

      if (mode === 'skater') {
        // angular momentum is conserved: L = I0 * omega0 (use I slider directly)
        var L = Math.max(I * omega0, 0.4);
        var omega = L / I;
        var ang2 = omega * s.t;
        var armLen = clamp(30 + I * 55, 32, 88);
        circle(s, cx, cy, 30, 'rgba(79,70,229,0.14)', P.indigo, 2.5);
        e.save(); e.translate(cx, cy); e.rotate(ang2);
        line(s, -armLen, 0, armLen, 0, P.indigo, 5);
        circle(s, -armLen, 0, 8, P.amber);
        circle(s, armLen, 0, 8, P.amber);
        line(s, 0, -6, 0, -24, P.accent, 2);
        e.restore();
        circle(s, cx, cy, 12, 'rgba(79,70,229,0.25)', P.indigo, 2);
        // rotation arc
        e.beginPath(); e.arc(cx, cy, R * 0.86, -0.4, 0.9);
        e.strokeStyle = P.accent; e.lineWidth = 1.8; e.stroke();
        arrow(s, cx + R * 0.86 * Math.cos(0.9), cy + R * 0.86 * Math.sin(0.9),
          cx + R * 0.86 * Math.cos(1.0), cy + R * 0.86 * Math.sin(1.0), P.accent, 1.8, 7);
        text(s, 'ω = ' + fmt(omega, 2) + ' rad/s', cx, cy + R * 0.86 + 26, P.accent, 11, 'center', 700);
        text(s, 'I = ' + fmt(I, 2) + ' kg·m²', cx, cy - R * 0.86 - 20, P.muted, 10, 'center');
        text(s, 'arms out: larger I, slower ω', 14, 22, P.ink, 11, 'left', 600);
        return;
      }

      // disk
      var alpha = tau / I;
      var omega = omega0 + alpha * s.t;
      var theta = omega0 * s.t + 0.5 * alpha * s.t * s.t;
      circle(s, cx, cy, R, 'rgba(79,70,229,0.08)', P.indigo, 2.5);
      circle(s, cx, cy, R * 0.62, null, 'rgba(100,116,139,0.35)', 1, [4, 5]);
      for (var k = 0; k < 8; k++) {
        var aa = theta + k * Math.PI / 4;
        line(s, cx + Math.cos(aa) * 8, cy + Math.sin(aa) * 8, cx + Math.cos(aa) * R * 0.9, cy + Math.sin(aa) * R * 0.9, 'rgba(100,116,139,0.45)', 1.5);
      }
      circle(s, cx, cy, 9, P.accent);
      // rim marker
      var mx = cx + Math.cos(theta) * R * 0.92, my = cy + Math.sin(theta) * R * 0.92;
      dot(s, mx, my, 6, P.amber, true);
      // torque arc
      e.beginPath(); e.arc(cx, cy, R + 14, -0.6, 0.8);
      e.strokeStyle = P.rose; e.lineWidth = 2.2; e.stroke();
      arrow(s, cx + (R + 14) * Math.cos(0.8), cy + (R + 14) * Math.sin(0.8),
        cx + (R + 14) * Math.cos(0.94), cy + (R + 14) * Math.sin(0.94), P.rose, 2.2, 8);
      text(s, 'τ = ' + fmt(tau, 1) + ' N·m', cx, cy - R - 22, P.rose, 11, 'center', 700);
      text(s, 'ω = ' + fmt(omega, 2) + ' rad/s', cx, cy + R + 22, P.accent, 11, 'center', 700);
      text(s, 'α = ' + fmt(alpha, 2) + ' rad/s²', cx, cy + R + 40, P.muted, 10, 'center');
    },
    metrics: function (s) {
      var p = s.p, I = Math.max(0.01, p.inertia), tau = p.torque;
      var mode = s.cfg.mode || 'disk';
      if (mode === 'skater') {
        var L = Math.max(I * (p.omega0 || 0), I * 0.4);
        return [
          metric('Angular momentum', fmt(L, 2) + ' kg·m²/s'),
          metric('Inertia', fmt(I, 2) + ' kg·m²'),
          metric('Angular speed', fmt(L / I, 2) + ' rad/s'),
          metric('Rotational KE', fmt(0.5 * L * L / I, 2) + ' J')
        ];
      }
      if (mode === 'rolling') {
        var a = 9.81 * Math.sin(deg(22)) / (1 + I / (1 * p.radius * p.radius));
        var tt = s.t % 4;
        return [
          metric('Acceleration', fmt(a, 2) + ' m/s²'),
          metric('Speed', fmt(a * tt, 2) + ' m/s'),
          metric('Angular accel', fmt(a / Math.max(p.radius, 0.05), 2) + ' rad/s²'),
          metric('Rolling KE', fmt(0.5 * Math.pow(a * tt, 2) * (1 + I / (p.radius * p.radius)), 1) + ' J')
        ];
      }
      var alpha = tau / I, omega = (p.omega0 || 0) + alpha * s.t;
      return [
        metric('Angular accel', fmt(alpha, 2) + ' rad/s²'),
        metric('Angular speed', fmt(omega, 2) + ' rad/s'),
        metric('Angular momentum', fmt(I * omega, 2) + ' kg·m²/s'),
        metric('Rotational KE', fmt(0.5 * I * omega * omega, 1) + ' J')
      ];
    }
  };

  /* ============================ COLLISION ============================= */
  ENGINES.collision = {
    defaults: { m1: 2, m2: 3, v1: 4, restitution: 0.6 },
    resetOnChange: true,
    reset: function (s) {
      var mode = s.cfg.mode || 'collision';
      if (mode === 'rocket') {
        s.state = { t: 0 };
      } else {
        s.state = { x1: mode === 'recoil' ? 4.7 : 2.2, x2: mode === 'recoil' ? 5.3 : 7.2, v1: mode === 'recoil' ? 0 : s.p.v1, v2: 0, done: false, hit: 0, timer: 0 };
      }
    },
    step: function (s, dt) {
      var mode = s.cfg.mode || 'collision';
      var st = s.state; if (!st) { ENGINES.collision.reset(s); st = s.state; }
      var p = s.p;
      if (mode === 'rocket') {
        st.t += dt;
        return;
      }
      if (mode === 'recoil') {
        st.timer += dt;
        if (!st.done && st.timer > 0.55) {
          var m1 = Math.max(0.1, p.m1), m2 = Math.max(0.1, p.m2);
          var rel = Math.max(0.1, p.v1);
          st.v1 = -rel * m2 / (m1 + m2);
          st.v2 = rel * m1 / (m1 + m2);
          st.done = true; st.hit = 1;
        }
      }
      st.x1 += st.v1 * dt * 0.55;
      st.x2 += st.v2 * dt * 0.55;
      // wall reflection
      [1, 2].forEach(function (i) {
        if (st['x' + i] < 0.45) { st['x' + i] = 0.45; st['v' + i] = Math.abs(st['v' + i]) * 0.92; }
        if (st['x' + i] > 9.55) { st['x' + i] = 9.55; st['v' + i] = -Math.abs(st['v' + i]) * 0.92; }
      });
      if (mode === 'collision') {
        var half = 0.42;
        if (st.x1 + half >= st.x2 - half && st.v1 > st.v2) {
          var m1 = Math.max(0.1, p.m1), m2 = Math.max(0.1, p.m2);
          var eRest = clamp(p.restitution, 0, 1);
          var u1 = st.v1, u2 = st.v2;
          st.v1 = ((m1 - eRest * m2) * u1 + (1 + eRest) * m2 * u2) / (m1 + m2);
          st.v2 = ((m2 - eRest * m1) * u2 + (1 + eRest) * m1 * u1) / (m1 + m2);
          st.x1 = st.x2 - 2 * half - 0.01;
          st.hit = 1;
        }
      }
      st.timer += dt;
      if (st.timer > 11) { ENGINES.collision.reset(s); }
    },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, st = s.state || {};
      var mode = s.cfg.mode || 'collision';
      grid(s, 38);
      var trackY = h * 0.58;
      var left = 34, right = w - 34;
      line(s, left, trackY + 28, right, trackY + 28, P.muted, 2);

      if (mode === 'rocket') {
        var ve = Math.max(10, p.v1);
        var m0 = Math.max(0.2, p.m1 + p.m2);
        var burn = 6;
        var tt = clamp(st.t || 0, 0, burn);
        var mdot = Math.max(0.001, p.m2 / burn);
        var mass = Math.max(0.01, m0 - mdot * tt);
        var dv = ve * Math.log(m0 / mass);
        var x = left + ((right - left) * 0.78) * (tt / burn);
        var y = h * 0.34;
        // exhaust
        for (var i = 0; i < 12; i++) {
          var ph = ((s.t * 2.4 + i * 0.37) % 1);
          var ex = x - 46 - ph * 70;
          var ey = y + 8 + Math.sin(i * 2.1) * 10 * ph;
          circle(s, ex, ey, 3 + 3 * (1 - ph), 'rgba(217,119,6,' + (0.5 * (1 - ph)).toFixed(2) + ')');
        }
        // rocket body
        e.save(); e.translate(x, y);
        e.beginPath(); e.moveTo(0, -34); e.lineTo(15, -8); e.lineTo(15, 26); e.lineTo(-15, 26); e.lineTo(-15, -8); e.closePath();
        e.fillStyle = 'rgba(79,70,229,0.16)'; e.fill();
        e.strokeStyle = P.indigo; e.lineWidth = 2.4; e.stroke();
        e.beginPath(); e.moveTo(-15, 16); e.lineTo(-28, 30); e.lineTo(-15, 30); e.closePath(); e.fillStyle = P.indigo; e.fill();
        e.beginPath(); e.moveTo(15, 16); e.lineTo(28, 30); e.lineTo(15, 30); e.closePath(); e.fill();
        circle(s, 0, -4, 4, P.sky);
        e.restore();
        arrow(s, x, y + 40, x, y + 40 + Math.min(70, dv / 60), P.accent, 2.4, 8);
        text(s, 'Δv = ' + fmt(dv, 0) + ' m/s', x + 8, y + 50 + Math.min(70, dv / 60) * 0.5, P.accent, 11, 'left');
        text(s, 'exhaust ' + fmt(ve, 0) + ' m/s', x - 50, y + 62, P.amber, 10, 'right');
        text(s, 'm(t) = ' + fmt(mass, 1) + ' kg', x, y - 48, P.muted, 10, 'center');
        text(s, 'Tsiolkovsky rocket equation', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      var m1 = Math.max(0.1, p.m1), m2 = Math.max(0.1, p.m2);
      var scale = (right - left) / 10;
      var sz1 = clamp(26 + m1 * 4, 30, 62), sz2 = clamp(26 + m2 * 4, 30, 62);
      var x1 = left + (st.x1 || 0) * scale, x2 = left + (st.x2 || 0) * scale;
      var y1 = trackY - sz1 / 2, y2 = trackY - sz2 / 2;

      // blocks
      rect(s, x1 - sz1 / 2, trackY - sz1, sz1, sz1, 'rgba(79,70,229,0.14)', P.indigo, 2.4, 5);
      rect(s, x2 - sz2 / 2, trackY - sz2, sz2, sz2, 'rgba(217,119,6,0.14)', P.amber, 2.4, 5);
      text(s, 'm₁ ' + fmt(m1, 1), x1, trackY - sz1 / 2, P.indigo, 10, 'center', 700);
      text(s, 'm₂ ' + fmt(m2, 1), x2, trackY - sz2 / 2, P.amber, 10, 'center', 700);

      var vs = 34;
      if (st.v1) arrow(s, x1, trackY - sz1 - 10, x1 + clamp(st.v1 * vs, -80, 80), trackY - sz1 - 10, P.sky, 2, 7);
      if (st.v2) arrow(s, x2, trackY - sz2 - 10, x2 + clamp(st.v2 * vs, -80, 80), trackY - sz2 - 10, P.rose, 2, 7);
      text(s, 'v₁ = ' + fmt(st.v1 || 0, 2) + ' m/s', clamp(x1, 60, w - 90), trackY + 42, P.sky, 10, 'center');
      text(s, 'v₂ = ' + fmt(st.v2 || 0, 2) + ' m/s', clamp(x2, 60, w - 90), trackY + 42, P.rose, 10, 'center');

      if (mode === 'recoil' && st.done) {
        for (var f = 0; f < 8; f++) {
          var ang = (f / 8) * Math.PI * 2;
          line(s, (x1 + x2) / 2, trackY - 24, (x1 + x2) / 2 + Math.cos(ang) * 24, trackY - 24 + Math.sin(ang) * 24, P.amber, 1, [2, 3]);
        }
      }
      text(s, mode === 'recoil' ? 'momentum is conserved during the separation' : 'frictionless track · momentum conserved', 14, 22, P.accent, 11, 'left', 700);
      text(s, 'wall', 12, trackY + 30, P.muted, 9, 'left');
      text(s, 'wall', w - 12, trackY + 30, P.muted, 9, 'right');
    },
    metrics: function (s) {
      var p = s.p, st = s.state || {};
      var mode = s.cfg.mode || 'collision';
      var m1 = Math.max(0.1, p.m1), m2 = Math.max(0.1, p.m2);
      if (mode === 'rocket') {
        var ve = Math.max(10, p.v1), m0 = m1 + m2, burn = 6;
        var tt = clamp(st.t || 0, 0, burn);
        var mass = Math.max(0.01, m0 - (m2 / burn) * tt);
        var dv = ve * Math.log(m0 / mass);
        return [
          metric('Thrust', fmt((m2 / burn) * ve, 0) + ' N'),
          metric('Current mass', fmt(mass, 1) + ' kg'),
          metric('Δv so far', fmt(dv, 0) + ' m/s'),
          metric('Final Δv', fmt(ve * Math.log(m0 / m1), 0) + ' m/s')
        ];
      }
      var u1 = mode === 'recoil' ? 0 : p.v1;
      var before = 0.5 * m1 * u1 * u1;
      var v1 = st.v1 || 0, v2 = st.v2 || 0;
      var after = 0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2;
      return [
        metric('Momentum', fmt(m1 * v1 + m2 * v2, 2) + ' kg·m/s'),
        metric('v₁', fmt(v1, 2) + ' m/s'),
        metric('v₂', fmt(v2, 2) + ' m/s'),
        metric('Energy lost', fmt(Math.max(0, before - after), 1) + ' J')
      ];
    }
  };

  /* ============================== ENERGY ============================= */
  ENGINES.energy = {
    defaults: { mass: 5, height: 5, mu: 0.1, springK: 200 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, m = Math.max(0.1, p.mass), H = Math.max(0.1, p.height);
      var mode = s.cfg.mode || 'ramp';
      grid(s, 38);

      if (mode === 'spring') {
        var k = Math.max(1, p.springK);
        var A = Math.sqrt(2 * m * 9.81 * H / k);
        var om = Math.sqrt(k / m);
        var x = A * Math.cos(om * s.t);
        var wallX = 60, eqX = w * 0.56;
        var scale = Math.min(160, (w * 0.3) / Math.max(A, 0.05));
        var massX = eqX + x * scale;
        var y0 = h * 0.45;
        rect(s, wallX - 12, y0 - 60, 12, 120, P.muted, null, 0, 3);
        e.save(); e.strokeStyle = P.accent; e.lineWidth = 2; e.beginPath(); e.moveTo(wallX, y0);
        for (var c = 1; c < 14; c++) e.lineTo(lerp(wallX, massX - 24, c / 14), y0 + (c % 2 ? -15 : 15));
        e.lineTo(massX - 24, y0); e.stroke(); e.restore();
        line(s, eqX, y0 - 70, eqX, y0 + 52, P.muted, 1, [3, 5]);
        rect(s, massX - 24, y0 - 25, 48, 50, 'rgba(79,70,229,0.16)', P.indigo, 2, 4);
        text(s, 'm', massX, y0, P.indigo, 13, 'center', 700);
        line(s, eqX, y0 + 46, massX, y0 + 46, P.amber, 1.2);
        text(s, 'x = ' + fmt(x, 2) + ' m', (eqX + massX) / 2, y0 + 58, P.amber, 10, 'center');
        // energy bars
        var KE = 0.5 * m * Math.pow(-A * om * Math.sin(om * s.t), 2);
        var PE = 0.5 * k * x * x;
        var maxE = Math.max(0.5 * k * A * A, 0.001);
        var bx2 = w - 80, baseY = h - 44, barH = h * 0.44;
        line(s, bx2 - 36, baseY, bx2 + 36, baseY, P.muted, 1.2);
        [['KE', KE, P.sky], ['PE', PE, P.indigo], ['E', KE + PE, P.accent]].forEach(function (b, bi) {
          var hgt = clamp(b[1] / maxE, 0, 1) * barH;
          rect(s, bx2 - 32 + bi * 26, baseY - hgt, 16, hgt, b[2], null, 0, 3);
          text(s, b[0], bx2 - 24 + bi * 26, baseY + 14, P.muted, 9, 'center');
        });
        text(s, 'spring energy exchange', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      if (mode === 'power') {
        var vLift = 1.0;
        var tLift = (s.t % 5);
        var lift = Math.min(H, vLift * tLift);
        var baseY = h - 48;
        var topY = baseY - H * Math.min(30, (h - 140) / Math.max(H, 1));
        var yPos = baseY - lift * Math.min(30, (h - 140) / Math.max(H, 1));
        // mast
        line(s, w * 0.38, baseY, w * 0.38, topY - 20, P.muted, 3);
        line(s, w * 0.38, topY - 20, w * 0.62, topY - 20, P.muted, 3);
        // rope
        line(s, w * 0.62, topY - 20, w * 0.62, yPos, P.muted, 1.5);
        rect(s, w * 0.62 - 28, yPos, 56, 34, 'rgba(79,70,229,0.16)', P.indigo, 2, 4);
        text(s, 'm', w * 0.62, yPos + 17, P.indigo, 12, 'center', 700);
        arrow(s, w * 0.62, yPos + 17, w * 0.62, yPos - 26, P.accent, 2, 8);
        var power = m * 9.81 * vLift;
        var work = power * tLift;
        text(s, 'P = Fv = ' + fmt(power, 0) + ' W', 14, 22, P.accent, 11, 'left', 700);
        text(s, 'work after ' + fmt(tLift, 1) + ' s: ' + fmt(work, 0) + ' J', 14, 40, P.muted, 10, 'left');
        return;
      }

      // ramp
      var th = deg(30);
      var L = H / Math.sin(th);
      var a = 9.81 * (Math.sin(th) - clamp(p.mu, 0, 1.2) * Math.cos(th));
      if (a < 0) a = 0;
      var T = a > 0 ? Math.sqrt(2 * L / a) : 0;
      var tt = s.t % (T + 1.4);
      var dist = a > 0 ? 0.5 * a * Math.min(tt, T) * Math.min(tt, T) : 0;
      var baseY = h - 46, x0 = 50, x1 = w - 50;
      var run = x1 - x0;
      var risePx = Math.min(h - 120, run * Math.tan(th));
      var usedRun = risePx / Math.tan(th);
      var X1 = x0 + usedRun;
      fillPoly(s, [[x0, baseY], [X1, baseY - risePx], [X1, baseY]], 'rgba(100,116,139,0.09)');
      line(s, x0, baseY, X1, baseY - risePx, P.muted, 2.5);
      line(s, x0, baseY, X1, baseY, P.muted, 1.5);
      var frac = L > 0 ? clamp(dist / L, 0, 1) : 0;
      var bx = lerp(x0 + 34, X1 - 20, frac);
      var by = lerp(baseY - 34 * Math.tan(th), baseY - risePx + 34 * Math.tan(th), frac) - 20;
      e.save(); e.translate(bx, by); e.rotate(-th);
      rect(s, -20, -20, 40, 40, 'rgba(79,70,229,0.16)', P.indigo, 2, 4);
      e.restore();
      // height marker
      line(s, x0 + 16, baseY, x0 + 16, baseY - risePx, P.amber, 1, [3, 4]);
      text(s, 'H = ' + fmt(H, 1) + ' m', x0 + 22, baseY - risePx * 0.5, P.amber, 10, 'left');
      // speed
      var speed = a * Math.min(tt, T);
      text(s, 'v = ' + fmt(speed, 2) + ' m/s', clamp(bx + 26, 20, w - 100), by - 20, P.accent, 11, 'left', 700);
      text(s, 'θ = 30°', x0 + 56, baseY - 8, P.muted, 10, 'left');
      text(s, a > 0 ? 'sliding: ' + fmt(a, 2) + ' m/s²' : 'friction holds the block', 14, 22, a > 0 ? P.accent : P.amber, 11, 'left', 700);
    },
    metrics: function (s) {
      var p = s.p, m = Math.max(0.1, p.mass), H = Math.max(0.1, p.height);
      var mode = s.cfg.mode || 'ramp';
      if (mode === 'spring') {
        var k = Math.max(1, p.springK);
        var A = Math.sqrt(2 * m * 9.81 * H / k);
        var om = Math.sqrt(k / m);
        var vmax = A * om;
        return [
          metric('Max compression', fmt(A, 3) + ' m'),
          metric('Max speed', fmt(vmax, 2) + ' m/s'),
          metric('Angular freq', fmt(om, 2) + ' rad/s'),
          metric('Stored energy', fmt(0.5 * k * A * A, 0) + ' J')
        ];
      }
      if (mode === 'power') {
        var power = m * 9.81;
        return [
          metric('Force', fmt(m * 9.81, 0) + ' N'),
          metric('Power', fmt(power, 0) + ' W'),
          metric('Work (5 s)', fmt(power * 5, 0) + ' J'),
          metric('Lift height', fmt(H, 1) + ' m')
        ];
      }
      var a = 9.81 * (Math.sin(deg(30)) - clamp(p.mu, 0, 1.2) * Math.cos(deg(30)));
      var L = H / Math.sin(deg(30));
      var v = a > 0 ? Math.sqrt(2 * a * L) : 0;
      return [
        metric('Slope length', fmt(L, 2) + ' m'),
        metric('Acceleration', fmt(Math.max(0, a), 2) + ' m/s²'),
        metric('Speed at bottom', fmt(v, 2) + ' m/s'),
        metric('Friction loss', fmt(m * 9.81 * H * clamp(p.mu, 0, 1.2) / Math.tan(deg(30)), 0) + ' J')
      ];
    }
  };

  /* =============================== FIELD ============================== */
  ENGINES.field = {
    defaults: { q1: 4, q2: -2, distance: 2, speed: 2e5 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, mode = s.cfg.mode || 'electric';
      grid(s, 38);

      if (mode === 'gravity') {
        var m1 = Math.max(0.1, Math.abs(p.q1)), m2 = Math.max(0.1, Math.abs(p.q2));
        var d = clamp(p.distance, 0.5, 10);
        var cx = w / 2, cy = h / 2;
        var sep = Math.min(w * 0.5, 120 + d * 24);
        var x1 = cx - sep / 2, x2 = cx + sep / 2;
        var r1 = 12 + Math.cbrt(m1) * 6, r2 = 12 + Math.cbrt(m2) * 6;
        circle(s, x1, cy, r1, 'rgba(79,70,229,0.2)', P.indigo, 2.5);
        circle(s, x2, cy, r2, 'rgba(217,119,6,0.2)', P.amber, 2.5);
        text(s, 'm₁ = ' + fmt(m1, 1) + ' kg', x1, cy + r1 + 16, P.indigo, 10, 'center');
        text(s, 'm₂ = ' + fmt(m2, 1) + ' kg', x2, cy + r2 + 16, P.amber, 10, 'center');
        var F = 6.674e-11 * m1 * m2 / (d * d);
        arrow(s, x1, cy - r1 - 4, x1 + Math.min(80, 20 + F * 1e9), cy - r1 - 4, P.rose, 2, 7);
        arrow(s, x2, cy - r2 - 4, x2 - Math.min(80, 20 + F * 1e9), cy - r2 - 4, P.rose, 2, 7);
        line(s, x1, cy + Math.max(r1, r2) + 34, x2, cy + Math.max(r1, r2) + 34, P.muted, 1.2);
        text(s, 'r = ' + fmt(d, 2) + ' m', cx, cy + Math.max(r1, r2) + 46, P.muted, 10, 'center');
        text(s, 'F = Gm₁m₂/r² = ' + fmt(F, 2) + ' N', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      if (mode === 'magnetic') {
        var q = Math.max(0.1, Math.abs(p.q1));
        var B = Math.max(0.05, Math.abs(p.q2));
        var v = Math.max(1e4, p.speed);
        // dots for field out of page
        for (var gx = 40; gx < w - 20; gx += 46) {
          for (var gy = 40; gy < h - 20; gy += 46) {
            circle(s, gx, gy, 2.2, P.muted);
            circle(s, gx, gy, 6.5, null, 'rgba(100,116,139,0.22)', 1);
          }
        }
        var cx = w / 2, cy = h / 2;
        var R = Math.min(w, h) * 0.27;
        circle(s, cx, cy, R, null, P.indigo, 1.4, [5, 6]);
        var ang = s.t * 0.9 + 0.3;
        var px = cx + Math.cos(ang) * R, py = cy + Math.sin(ang) * R;
        dot(s, px, py, 7, P.rose, true);
        // velocity tangent
        arrow(s, px, py, px - Math.sin(ang) * 44, py + Math.cos(ang) * 44, P.sky, 2, 7);
        // force toward center
        arrow(s, px, py, px - Math.cos(ang) * 38, py - Math.sin(ang) * 38, P.amber, 2, 7);
        text(s, 'v', px - Math.sin(ang) * 54, py + Math.cos(ang) * 54, P.sky, 11, 'center', 700);
        text(s, 'F', px - Math.cos(ang) * 48, py - Math.sin(ang) * 48, P.amber, 11, 'center', 700);
        text(s, 'B out of page', cx, cy - R - 18, P.muted, 10, 'center');
        text(s, 'r = mv/(qB) = ' + fmt(p.speed / (q * B) * 1.67e-27 / (1.6e-19), 4) + ' m', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      // electric field
      var q1 = p.q1, q2 = p.q2;
      var d2 = clamp(p.distance, 0.2, 10);
      var cx2 = w / 2;
      var sep2 = Math.min(w * 0.58, 90 + d2 * 45);
      var c1x = cx2 - sep2 / 2, c2x = cx2 + sep2 / 2;
      var cy2 = h / 2;
      // field arrows
      for (var fx = 34; fx < w - 20; fx += 42) {
        for (var fy = 30; fy < h - 20; fy += 42) {
          var dx1 = fx - c1x, dy1 = fy - cy2, dx2 = fx - c2x, dy2 = fy - cy2;
          var r1s = Math.max(24, Math.hypot(dx1, dy1)), r2s = Math.max(24, Math.hypot(dx2, dy2));
          var ex = q1 * dx1 / (r1s * r1s * r1s) + q2 * dx2 / (r2s * r2s * r2s);
          var ey = q1 * dy1 / (r1s * r1s * r1s) + q2 * dy2 / (r2s * r2s * r2s);
          var mag = Math.hypot(ex, ey);
          if (mag > 1e-6) {
            var ux = ex / mag, uy = ey / mag;
            var len = clamp(10 + Math.log(1 + mag * 100) * 2, 9, 20);
            e.save(); e.globalAlpha = clamp(0.25 + mag * 12, 0.25, 0.75);
            line(s, fx - ux * len / 2, fy - uy * len / 2, fx + ux * len / 2, fy + uy * len / 2, P.sky, 1.4);
            arrow(s, fx + ux * len / 2 - ux * 3, fy + uy * len / 2 - uy * 3, fx + ux * len / 2, fy + uy * len / 2, P.sky, 1.4, 4);
            e.restore();
          }
        }
      }
      var rq1 = 16 + Math.sqrt(Math.abs(q1)) * 2.2, rq2 = 16 + Math.sqrt(Math.abs(q2)) * 2.2;
      circle(s, c1x, cy2, rq1, q1 >= 0 ? 'rgba(225,29,72,0.16)' : 'rgba(14,165,233,0.16)', q1 >= 0 ? P.rose : P.sky, 2.5);
      circle(s, c2x, cy2, rq2, q2 >= 0 ? 'rgba(225,29,72,0.16)' : 'rgba(14,165,233,0.16)', q2 >= 0 ? P.rose : P.sky, 2.5);
      text(s, (q1 >= 0 ? '+' : '−') + fmt(Math.abs(q1), 1) + ' nC', c1x, cy2, q1 >= 0 ? P.rose : P.sky, 12, 'center', 800);
      text(s, (q2 >= 0 ? '+' : '−') + fmt(Math.abs(q2), 1) + ' nC', c2x, cy2, q2 >= 0 ? P.rose : P.sky, 12, 'center', 800);
      line(s, c1x, cy2 + Math.max(rq1, rq2) + 26, c2x, cy2 + Math.max(rq1, rq2) + 26, P.muted, 1.2);
      text(s, 'r = ' + fmt(d2, 2) + ' m', cx2, cy2 + Math.max(rq1, rq2) + 38, P.muted, 10, 'center');
      var Fq = 8.99e9 * Math.abs(q1 * q2) * 1e-18 / (d2 * d2);
      text(s, '|F| = ' + fmt(Fq, 2) + ' N', 14, 22, P.accent, 11, 'left', 700);
      text(s, 'field lines point away from positive charge', w - 14, h - 14, P.muted, 10, 'right');
    },
    metrics: function (s) {
      var p = s.p, mode = s.cfg.mode || 'electric';
      if (mode === 'gravity') {
        var m1 = Math.max(0.1, Math.abs(p.q1)), m2 = Math.max(0.1, Math.abs(p.q2));
        var d = clamp(p.distance, 0.5, 10);
        var F = 6.674e-11 * m1 * m2 / (d * d);
        return [
          metric('Force', fmt(F, 2) + ' N'),
          metric('Field at m₂', fmt(6.674e-11 * m1 / (d * d), 2) + ' N/kg'),
          metric('Potential', fmt(-6.674e-11 * m1 / d, 2) + ' J/kg'),
          metric('Separation', fmt(d, 2) + ' m')
        ];
      }
      if (mode === 'magnetic') {
        var q = Math.max(0.1, Math.abs(p.q1)), B = Math.max(0.05, Math.abs(p.q2));
        var v = Math.max(1e4, p.speed);
        var r = 1.67e-27 * v / (q * 1.6e-19 * B);
        return [
          metric('Radius', fmt(r, 4) + ' m'),
          metric('Period', fmt(2 * Math.PI * r / v, 6) + ' s'),
          metric('Force', fmt(q * 1.6e-19 * v * B, 2) + ' N'),
          metric('Cyclotron f', fmt(v / (2 * Math.PI * r), 2) + ' Hz')
        ];
      }
      var q1 = p.q1, q2 = p.q2, d = clamp(p.distance, 0.2, 10);
      var F = 8.99e9 * Math.abs(q1 * q2) * 1e-18 / (d * d);
      var E = 8.99e9 * Math.abs(q1) * 1e-9 / (d * d);
      return [
        metric('Force', fmt(F, 2) + ' N'),
        metric('Field of q₁', fmt(E, 2) + ' N/C'),
        metric('Potential energy', fmt(8.99e9 * q1 * q2 * 1e-18 / d, 2) + ' J'),
        metric('Separation', fmt(d, 2) + ' m')
      ];
    }
  };

  /* ============================== CIRCUIT ============================= */
  ENGINES.circuit = {
    defaults: { voltage: 12, resistance: 10, capacitance: 100, frequency: 50 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, mode = s.cfg.mode || 'dc';
      var V = Math.max(0.1, p.voltage), R = Math.max(0.1, p.resistance);
      var C = Math.max(1, p.capacitance) * 1e-6;
      var f = clamp(p.frequency, 0.1, 1000), om = 2 * Math.PI * f;
      grid(s, 38);

      var x0 = w * 0.22, x1 = w * 0.78, yT = h * 0.3, yB = h * 0.7;

      function wire(x1_, y1_, x2_, y2_) { line(s, x1_, y1_, x2_, y2_, P.muted, 3); }
      function battery() {
        var bx = w / 2, by = yB;
        line(s, bx - 16, by - 20, bx - 16, by + 20, P.ink, 4);
        line(s, bx + 16, by - 11, bx + 16, by + 11, P.ink, 2.5);
        text(s, '+', bx - 26, by - 26, P.rose, 12, 'center', 800);
        text(s, '−', bx + 26, by + 26, P.sky, 12, 'center', 800);
        text(s, 'V = ' + fmt(V, 1) + ' V', bx, by + 34, P.muted, 10, 'center');
      }
      function resistor(cx, cy, label) {
        rect(s, cx - 36, cy - 13, 72, 26, P.bg, P.ink, 2, 3);
        text(s, label, cx, cy - 24, P.muted, 10, 'center');
      }
      function capacitor(cx, cy, label) {
        line(s, cx - 6, cy - 18, cx - 6, cy + 18, P.ink, 3);
        line(s, cx + 6, cy - 18, cx + 6, cy + 18, P.ink, 3);
        text(s, label, cx, cy - 27, P.muted, 10, 'center');
      }
      function lamp(cx, cy) { circle(s, cx, cy, 15, 'rgba(217,119,6,0.2)', P.amber, 2); }

      // frame
      wire(x0, yT, x1, yT);
      wire(x1, yT, x1, yB);
      wire(x1, yB, x0, yB);
      wire(x0, yB, x0, yT);
      battery();

      if (mode === 'rc' || mode === 'ac') {
        capacitor(w / 2, yT, 'C = ' + fmt(p.capacitance, 0) + ' µF');
        resistor(x0 + (w * 0.26), yT, 'R = ' + fmt(R, 0) + ' Ω');
      } else {
        resistor(w / 2, yT, 'R = ' + fmt(R, 0) + ' Ω');
      }

      if (mode === 'dc') {
        var I = V / R, Pw = V * V / R;
        // animated current dots
        var path = [[x0, yT], [x1, yT], [x1, yB], [x0, yB], [x0, yT]];
        var per = 2 * (x1 - x0) + 2 * (yB - yT);
        for (var k = 0; k < 16; k++) {
          var pos = ((s.t * 60 + k * per / 16) % per);
          var pt = pointOnPath(path, pos);
          circle(s, pt[0], pt[1], 3, P.accent);
        }
        text(s, 'I = ' + fmt(I, 2) + ' A', w / 2, h * 0.52, P.accent, 14, 'center', 800);
        text(s, 'P = ' + fmt(Pw, 1) + ' W', w / 2, h * 0.52 + 20, P.muted, 11, 'center');
        text(s, 'Ohm’s law: I = V / R', 14, 22, P.accent, 11, 'left', 700);
      }

      if (mode === 'rc') {
        var tau = R * C;
        var tCyc = s.t % (5 * tau);
        var Vc = V * (1 - Math.exp(-tCyc / tau));
        var Ic = (V / R) * Math.exp(-tCyc / tau);
        // inset curve
        var gx = w * 0.46, gy = h * 0.5, gw = w * 0.44, gh = h * 0.34;
        line(s, gx, gy + gh, gx + gw, gy + gh, P.muted, 1.2);
        line(s, gx, gy + gh, gx, gy, P.muted, 1.2);
        text(s, 'time (5τ)', gx + gw, gy + gh + 16, P.muted, 9, 'right');
        text(s, 'Vᶜ', gx - 6, gy - 4, P.muted, 9, 'right');
        var pts = [];
        for (var i2 = 0; i2 <= 60; i2++) {
          var tt2 = 5 * tau * i2 / 60;
          pts.push([gx + (i2 / 60) * gw, gy + gh - (1 - Math.exp(-tt2 / tau)) * gh]);
        }
        poly(s, pts, P.accent, 2);
        var dotx = gx + (tCyc / (5 * tau)) * gw;
        var doty = gy + gh - (Vc / V) * gh;
        line(s, dotx, gy + gh, dotx, doty, P.amber, 1, [3, 3]);
        circle(s, dotx, doty, 4.5, P.amber);
        text(s, 'Vᶜ = ' + fmt(Vc, 2) + ' V', w / 2 - 20, h * 0.47, P.amber, 13, 'center', 800);
        text(s, 'τ = RC = ' + fmt(tau * 1000, 2) + ' ms', 14, 22, P.accent, 11, 'left', 700);
        text(s, 'I(0) = ' + fmt(Ic, 3) + ' A', 14, 40, P.muted, 10, 'left');
      }

      if (mode === 'ac') {
        var Xc = 1 / (om * C);
        var Z = Math.hypot(R, Xc);
        var Im = V / Z;
        var phi = Math.atan2(-Xc, R);
        var gx2 = w * 0.46, gy2 = h * 0.46, gw2 = w * 0.44, gh2 = h * 0.36;
        line(s, gx2, gy2 + gh2 / 2, gx2 + gw2, gy2 + gh2 / 2, P.muted, 1.2);
        line(s, gx2, gy2 + gh2, gx2, gy2, P.muted, 1.2);
        var pv = [], pi = [];
        for (var j = 0; j <= 120; j++) {
          var ph = j / 120 * 4 * Math.PI;
          pv.push([gx2 + (j / 120) * gw2, gy2 + gh2 / 2 - Math.sin(ph) * gh2 * 0.4]);
          pi.push([gx2 + (j / 120) * gw2, gy2 + gh2 / 2 - Math.sin(ph + phi) * gh2 * 0.36]);
        }
        poly(s, pv, P.accent, 1.8);
        poly(s, pi, P.rose, 1.8, [5, 4]);
        text(s, 'V', gx2 + gw2 + 6, gy2 + 8, P.accent, 10, 'left');
        text(s, 'I', gx2 + gw2 + 6, gy2 + 24, P.rose, 10, 'left');
        text(s, 'Z = ' + fmt(Z, 1) + ' Ω', w / 2 - 20, h * 0.42, P.ink, 13, 'center', 800);
        text(s, 'I = ' + fmt(Im, 3) + ' A  ·  φ = ' + fmt(rad(phi), 1) + '°', w / 2 - 20, h * 0.42 + 18, P.muted, 10, 'center');
        text(s, 'AC impedance: Z = √(R² + Xᶜ²)', 14, 22, P.accent, 11, 'left', 700);
      }

      if (mode === 'induction') {
        // coil
        var cx3 = w * 0.46, cy3 = h * 0.5;
        for (var c2 = 0; c2 < 7; c2++) {
          e.beginPath(); e.arc(cx3 - 60 + c2 * 20, cy3, 15, -Math.PI / 2, Math.PI / 2);
          e.strokeStyle = P.accent; e.lineWidth = 2.4; e.stroke();
        }
        var mx = cx3 - 60 + ((Math.sin(om * 0.4 * s.t) + 1) / 2) * 120;
        rect(s, mx - 16, cy3 - 70, 32, 26, P.rose, null, 0, 3);
        rect(s, mx - 16, cy3 - 44, 32, 12, P.sky, null, 0, 2);
        text(s, 'N', mx, cy3 - 57, '#fff', 11, 'center', 800);
        text(s, 'S', mx, cy3 - 38, '#fff', 11, 'center', 800);
        arrow(s, mx, cy3 - 84, mx, cy3 - 96, P.muted, 1.5, 6);
        var L2 = 0.02, A2 = 0.01, N2 = 100;
        var emfPeak = N2 * 1 * A2 * om;
        text(s, 'ε = ' + fmt(emfPeak * Math.abs(Math.cos(om * s.t)), 2) + ' V', w / 2, h * 0.84, P.amber, 13, 'center', 800);
        text(s, 'Faraday: ε = −N dΦ/dt', 14, 22, P.accent, 11, 'left', 700);
      }
    },
    metrics: function (s) {
      var p = s.p, mode = s.cfg.mode || 'dc';
      var V = Math.max(0.1, p.voltage), R = Math.max(0.1, p.resistance);
      var C = Math.max(1, p.capacitance) * 1e-6;
      var f = clamp(p.frequency, 0.1, 1000), om = 2 * Math.PI * f;
      if (mode === 'rc') {
        var tau = R * C, tCyc = s.t % (5 * tau);
        return [
          metric('Time constant', fmt(tau * 1000, 2) + ' ms'),
          metric('V capacitor', fmt(V * (1 - Math.exp(-tCyc / tau)), 2) + ' V'),
          metric('V resistor', fmt(V * Math.exp(-tCyc / tau), 2) + ' V'),
          metric('Final charge', fmt(C * V * 1e6, 1) + ' µC')
        ];
      }
      if (mode === 'ac') {
        var Xc = 1 / (om * C);
        var Z = Math.hypot(R, Xc);
        return [
          metric('Reactance', fmt(Xc, 1) + ' Ω'),
          metric('Impedance', fmt(Z, 1) + ' Ω'),
          metric('RMS current', fmt(V / Z / Math.SQRT2, 3) + ' A'),
          metric('Phase', fmt(-rad(Math.atan2(Xc, R)), 1) + '°')
        ];
      }
      if (mode === 'induction') {
        return [
          metric('Peak EMF', fmt(100 * 0.01 * om, 1) + ' V'),
          metric('Frequency', fmt(f, 1) + ' Hz'),
          metric('Flux', fmt(1 * 0.01, 3) + ' Wb'),
          metric('Turns', '100')
        ];
      }
      return [
        metric('Current', fmt(V / R, 2) + ' A'),
        metric('Power', fmt(V * V / R, 1) + ' W'),
        metric('Voltage', fmt(V, 1) + ' V'),
        metric('Resistance', fmt(R, 1) + ' Ω')
      ];
    }
  };

  function pointOnPath(path, d) {
    for (var i = 0; i < path.length - 1; i++) {
      var a = path[i], b = path[i + 1];
      var len = Math.hypot(b[0] - a[0], b[1] - a[1]);
      if (d <= len) {
        var t = len ? d / len : 0;
        return [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
      }
      d -= len;
    }
    return path[path.length - 1];
  }

  /* =============================== WAVE =============================== */
  ENGINES.wave = {
    defaults: { amplitude: 1, frequency: 1, wavelength: 2, phase: 0 },
    reset: function (s) { s.state = { fronts: [] }; },
    resetOnChange: true,
    step: function (s, dt) {
      var p = s.p;
      if (s.cfg.mode === 'doppler') {
        var st = s.state;
        if (!st.fronts) st.fronts = [];
        st.last = (st.last || 0) + dt;
        var f = Math.max(0.1, p.frequency);
        if (st.last > 1 / f) {
          st.last = 0;
          var travel = Math.min(150, s.w * 0.2);
          st.fronts.push({ t: s.t, x: Math.sin(s.t * 0.7) * travel });
        }
        if (st.fronts.length > 30) st.fronts.shift();
      }
    },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, A = clamp(p.amplitude, 0.05, 4);
      var f = Math.max(0.02, p.frequency), lam = Math.max(0.05, p.wavelength);
      var ph = deg(p.phase || 0);
      var mode = s.cfg.mode || 'travel';
      var v = f * lam;
      var om = 2 * Math.PI * f;
      var k = 2 * Math.PI / lam;
      var midY = h / 2;
      var x0 = 40, x1 = w - 34;
      var Apx = Math.min(h * 0.3, 76) * clamp(A / 2, 0.15, 1.4);
      grid(s, 38);

      function waveY(x) {
        var xw = ((x - x0) / (x1 - x0)) * (4 * lam);
        return midY - Apx * Math.sin(k * xw - om * s.t + ph);
      }

      if (mode === 'standing') {
        var span = 2 * lam;
        var xs;
        var nodes = [];
        for (var i = 0; i <= 200; i++) {
          xs = x0 + (x1 - x0) * i / 200;
          var xw2 = ((xs - x0) / (x1 - x0)) * span;
          var yy = midY - Apx * Math.sin(k * xw2) * Math.cos(om * s.t + ph);
          if (i === 0) e.beginPath(), e.moveTo(xs, yy); else e.lineTo(xs, yy);
        }
        e.strokeStyle = P.accent; e.lineWidth = 2.4; e.stroke();
        // envelope
        for (var sgn = -1; sgn <= 1; sgn += 2) {
          e.beginPath();
          for (var j = 0; j <= 200; j++) {
            var xj = x0 + (x1 - x0) * j / 200;
            var xwj = ((xj - x0) / (x1 - x0)) * span;
            var yj = midY - sgn * Apx * Math.abs(Math.sin(k * xwj));
            if (j === 0) e.moveTo(xj, yj); else e.lineTo(xj, yj);
          }
          e.strokeStyle = P.line; e.lineWidth = 1.2; e.setLineDash([4, 5]); e.stroke(); e.setLineDash([]);
        }
        for (var m = 0; m <= 4; m++) {
          var nx = x0 + (x1 - x0) * m / 4;
          circle(s, nx, midY, 3, P.rose);
          if (m < 4) text(s, 'node', nx, midY + 20, P.rose, 9, 'center');
        }
        line(s, x0, midY, x1, midY, P.muted, 1);
        text(s, 'standing wave · nodes fixed', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      if (mode === 'beat') {
        var f2 = f * 1.14;
        var om2 = 2 * Math.PI * f2;
        e.beginPath();
        for (var bi = 0; bi <= 240; bi++) {
          var bx = x0 + (x1 - x0) * bi / 240;
          var bxw = ((bx - x0) / (x1 - x0)) * (4 * lam);
          var by = midY - Apx * 0.65 * (Math.sin(k * bxw - om * s.t + ph) + Math.sin(k * bxw * (f2 / f) - om2 * s.t + ph));
          if (bi === 0) e.moveTo(bx, by); else e.lineTo(bx, by);
        }
        e.strokeStyle = P.accent; e.lineWidth = 2; e.stroke();
        line(s, x0, midY, x1, midY, P.muted, 1);
        var beatF = Math.abs(f2 - f);
        text(s, 'beat frequency = ' + fmt(beatF, 2) + ' Hz', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      if (mode === 'doppler') {
        var cx = w / 2, cy = h / 2 + 16;
        var vs = 0.38 * v;
        var st = s.state || {};
        if (!st.fronts) { st.fronts = []; s.state = st; }
        var sourceX = cx + Math.sin(s.t * 0.7) * Math.min(150, w * 0.2);
        // wavefronts
        st.fronts.forEach(function (fr) {
          var age = s.t - fr.t;
          if (age < 0) return;
          var rad = age * v * 26;
          if (rad < 1 || rad > w) return;
          e.beginPath(); e.arc(cx + (fr.x || 0), cy, rad, 0, Math.PI * 2);
          e.strokeStyle = 'rgba(13,148,136,' + clamp(0.45 - age * 0.06, 0.05, 0.45).toFixed(2) + ')';
          e.lineWidth = 1.5; e.stroke();
        });
        // source
        var sx2 = cx + Math.sin(s.t * 0.7) * Math.min(150, w * 0.2);
        circle(s, sx2, cy, 10, P.amber, null, 0);
        text(s, 'source', sx2, cy - 20, P.amber, 10, 'center');
        line(s, x0, cy, x1, cy, 'rgba(100,116,139,0.4)', 1, [4, 5]);
        text(s, 'compressed wavefronts ahead', w * 0.74, cy - 110, P.muted, 10, 'center');
        text(s, 'stretched behind', w * 0.24, cy + 110, P.muted, 10, 'center');
        text(s, 'Doppler shift', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      if (mode === 'em') {
        var midY2 = h * 0.52;
        // E wave vertical
        e.beginPath();
        for (var i2 = 0; i2 <= 220; i2++) {
          var xx = x0 + (x1 - x0) * i2 / 220;
          var xw3 = ((xx - x0) / (x1 - x0)) * (4 * lam);
          var ey = midY2 - Apx * Math.sin(k * xw3 - om * s.t + ph) * 0.85;
          if (i2 === 0) e.moveTo(xx, ey); else e.lineTo(xx, ey);
        }
        e.strokeStyle = P.rose; e.lineWidth = 2.4; e.stroke();
        // B wave, perspective offset
        e.beginPath();
        for (var i3 = 0; i3 <= 220; i3++) {
          var xx2 = x0 + (x1 - x0) * i3 / 220;
          var xw4 = ((xx2 - x0) / (x1 - x0)) * (4 * lam);
          var by2 = midY2 - Apx * Math.sin(k * xw4 - om * s.t + ph) * 0.55;
          var bx2 = xx2 + Apx * Math.sin(k * xw4 - om * s.t + ph) * 0.25;
          if (i3 === 0) e.moveTo(bx2, by2); else e.lineTo(bx2, by2);
        }
        e.strokeStyle = P.sky; e.lineWidth = 2.2; e.stroke();
        // vertical E field vectors
        for (var vx2 = x0 + 30; vx2 < x1; vx2 += 58) {
          var xwv = ((vx2 - x0) / (x1 - x0)) * (4 * lam);
          var val = Math.sin(k * xwv - om * s.t + ph);
          line(s, vx2, midY2, vx2, midY2 - val * Apx * 0.85, 'rgba(225,29,72,0.5)', 1.2);
        }
        line(s, x0, midY2, x1, midY2, P.muted, 1);
        arrow(s, x1 - 80, midY2 + Apx + 26, x1 - 12, midY2 + Apx + 26, P.accent, 2, 7);
        text(s, 'propagation', x1 - 46, midY2 + Apx + 40, P.accent, 10, 'center');
        text(s, 'E', x1 + 2, midY2 - Apx - 4, P.rose, 11, 'left', 800);
        text(s, 'B', x1 - 10, midY2 + Apx * 0.6, P.sky, 11, 'left', 800);
        text(s, 'electromagnetic wave', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      // travel
      e.beginPath();
      for (var i4 = 0; i4 <= 300; i4++) {
        var x4 = x0 + (x1 - x0) * i4 / 300;
        var xw5 = ((x4 - x0) / (x1 - x0)) * (4 * lam);
        var y4 = midY - Apx * Math.sin(k * xw5 - om * s.t + ph);
        if (i4 === 0) e.moveTo(x4, y4); else e.lineTo(x4, y4);
      }
      e.strokeStyle = P.accent; e.lineWidth = 2.6; e.stroke();
      line(s, x0, midY, x1, midY, P.muted, 1);
      // amplitude bracket
      line(s, x0 + 8, midY, x0 + 8, midY - Apx, P.amber, 1.2);
      text(s, 'A', x0 + 14, midY - Apx / 2, P.amber, 10, 'left');
      // wavelength bracket
      var lamPx = (x1 - x0) / 4;
      bracketH(s, x0 + 30, x0 + 30 + lamPx, midY + Apx + 26, 'λ = ' + fmt(lam, 2) + ' m', P.indigo);
      arrow(s, x0 + 20, midY - Apx - 18, x0 + 78, midY - Apx - 18, P.muted, 1.6, 6);
      text(s, 'direction', x0 + 84, midY - Apx - 18, P.muted, 9, 'left');
    },
    metrics: function (s) {
      var p = s.p, f = Math.max(0.02, p.frequency), lam = Math.max(0.05, p.wavelength);
      var v = f * lam;
      var mode = s.cfg.mode || 'travel';
      if (mode === 'doppler') {
        return [
          metric('Wave speed', fmt(v, 2) + ' m/s'),
          metric('Observed (ahead)', fmt(f * v / (v - 0.38 * v), 2) + ' Hz'),
          metric('Observed (behind)', fmt(f * v / (v + 0.38 * v), 2) + ' Hz'),
          metric('Wavelength', fmt(lam, 2) + ' m')
        ];
      }
      if (mode === 'em') {
        return [
          metric('Speed', 'c = 3.00×10⁸ m/s'),
          metric('Frequency', fmt(f * 1e8, 1) + ' Hz'),
          metric('Wavelength', fmt(3e8 / (f * 1e8), 3) + ' m'),
          metric('E/B ratio', '3.00×10⁸')
        ];
      }
      return [
        metric('Wave speed', fmt(v, 2) + ' m/s'),
        metric('Period', fmt(1 / f, 2) + ' s'),
        metric('Angular freq', fmt(2 * Math.PI * f, 2) + ' rad/s'),
        metric('Wave number', fmt(2 * Math.PI / lam, 2) + ' rad/m')
      ];
    }
  };

  /* =============================== ORBIT ============================== */
  ENGINES.orbit = {
    defaults: { altitude: 400, eccentricity: 0.2, centralMass: 1, speedFactor: 1 },
    resetOnChange: true,
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, mode = s.cfg.mode || 'orbit';
      var M = Math.max(0.05, p.centralMass);
      var mu = 398600.4418 * M;
      var bodyR = 6371 * Math.cbrt(M);
      grid(s, 38);

      if (mode === 'galaxy') {
        var cx = w / 2, cy = h / 2, Rg = Math.min(w, h) * 0.4;
        // spiral stars
        for (var i = 0; i < 260; i++) {
          var rr = Math.pow(hash(i * 3.1), 0.62) * Rg;
          var arm = i % 2 === 0 ? 0 : Math.PI;
          var ang = arm + rr / Rg * 3.2 + hash(i * 7.7) * 0.8 + s.t * 0.06 / (0.3 + rr / Rg);
          var x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr * 0.9;
          circle(s, x, y, 1.2 + hash(i) * 1.3, i % 3 === 0 ? P.sky : P.amber);
        }
        circle(s, cx, cy, 16, 'rgba(217,119,6,0.3)', P.amber, 2);
        text(s, 'flat rotation curve', cx, cy - Rg - 16, P.muted, 10, 'center');
        return;
      }

      if (mode === 'transfer') {
        var alt = Math.max(100, p.altitude);
        var r1 = bodyR + alt;
        var r2 = r1 * 2.2;
        var aT = (r1 + r2) / 2;
        var eT = (r2 - r1) / (r1 + r2);
        var maxR = r2 * 1.12;
        var sc = Math.min((w - 80), (h - 80)) / (2 * maxR);
        var cx2 = w / 2, cy2 = h / 2;
        var Rb = Math.max(9, bodyR * sc);
        circle(s, cx2, cy2, Rb, 'rgba(14,165,233,0.25)', P.sky, 1.5);
        circle(s, cx2, cy2, r1 * sc, null, P.muted, 1.4, [4, 5]);
        circle(s, cx2, cy2, r2 * sc, null, P.muted, 1.4, [4, 5]);
        // transfer ellipse from r1 to r2
        e.beginPath();
        for (var j = 0; j <= 120; j++) {
          var nu = Math.PI * j / 120;
          var rj = aT * (1 - eT * eT) / (1 + eT * Math.cos(nu));
          var xj = cx2 + rj * sc * Math.cos(nu), yj = cy2 - rj * sc * Math.sin(nu);
          if (j === 0) e.moveTo(xj, yj); else e.lineTo(xj, yj);
        }
        e.strokeStyle = P.accent; e.lineWidth = 2.2; e.stroke();
        var prog = (s.t % 48) / 48;
        var nu2 = Math.PI * prog;
        var rp = aT * (1 - eT * eT) / (1 + eT * Math.cos(nu2));
        dot(s, cx2 + rp * sc * Math.cos(nu2), cy2 - rp * sc * Math.sin(nu2), 5, P.rose);
        text(s, 'parking orbit', cx2 + r1 * sc + 6, cy2 - 6, P.muted, 9, 'left');
        text(s, 'target orbit', cx2 + r2 * sc + 6, cy2 - 6, P.muted, 9, 'left');
        text(s, 'Hohmann transfer', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      // elliptical orbit with focus at center
      var alt2 = Math.max(100, p.altitude);
      var a = bodyR + alt2;
      var ecc = clamp(p.eccentricity, 0, 0.85);
      var T = 2 * Math.PI * Math.sqrt(Math.pow(a, 3) / mu);
      var n = 2 * Math.PI / T;
      var tt = s.t * Math.max(0.05, p.speedFactor);
      var Mm = n * tt;
      var Ecc = Mm;
      for (var it = 0; it < 6; it++) Ecc = Ecc - (Ecc - ecc * Math.sin(Ecc) - Mm) / (1 - ecc * Math.cos(Ecc));
      var nu = 2 * Math.atan2(Math.sqrt(1 + ecc) * Math.sin(Ecc / 2), Math.sqrt(1 - ecc) * Math.cos(Ecc / 2));
      var r = a * (1 - ecc * Math.cos(Ecc));
      var maxR = a * (1 + ecc);
      var sc2 = Math.min((w - 80), (h - 80)) / (2 * Math.max(maxR, bodyR * 2.2));
      var ox = w / 2, oy = h / 2;
      var Rb2 = Math.max(10, bodyR * sc2);
      // body
      var bg = e.createRadialGradient(ox - Rb2 * 0.3, oy - Rb2 * 0.3, 0, ox, oy, Rb2);
      bg.addColorStop(0, '#38bdf8'); bg.addColorStop(1, '#0c4a6e');
      circle(s, ox, oy, Rb2, bg);
      // orbit ellipse
      e.save();
      e.translate(ox + a * ecc * sc2, oy);
      e.beginPath();
      e.ellipse(0, 0, a * sc2, a * Math.sqrt(1 - ecc * ecc) * sc2, 0, 0, Math.PI * 2);
      e.strokeStyle = 'rgba(79,70,229,0.65)'; e.lineWidth = 1.6; e.setLineDash([5, 5]); e.stroke(); e.setLineDash([]);
      e.restore();
      // satellite
      var sx = ox + r * sc2 * Math.cos(nu), sy = oy - r * sc2 * Math.sin(nu);
      circle(s, sx, sy, 6, P.rose);
      // velocity direction
      var pOrb = a * (1 - ecc * ecc);
      var vx = -Math.sqrt(mu / pOrb) * Math.sin(nu);
      var vy = Math.sqrt(mu / pOrb) * (ecc + Math.cos(nu));
      var vmag = Math.hypot(vx, vy);
      arrow(s, sx, sy, sx + vx / vmag * 40, sy - vy / vmag * 40, P.accent, 2, 7);
      text(s, 'v', sx + vx / vmag * 48, sy - vy / vmag * 48, P.accent, 10, 'center', 700);
      // periapsis / apoapsis
      var rp = a * (1 - ecc), ra = a * (1 + ecc);
      circle(s, ox + rp * sc2, oy, 3, P.amber);
      circle(s, ox - ra * sc2, oy, 3, P.sky);
      text(s, 'periapsis', ox + rp * sc2, oy + 16, P.amber, 9, 'center');
      text(s, 'apoapsis', ox - ra * sc2, oy + 16, P.sky, 9, 'center');
      text(s, 'Kepler orbit · focus at the central body', 14, 22, P.accent, 11, 'left', 700);
    },
    metrics: function (s) {
      var p = s.p, M = Math.max(0.05, p.centralMass);
      var mu = 398600.4418 * M, bodyR = 6371 * Math.cbrt(M);
      var mode = s.cfg.mode || 'orbit';
      if (mode === 'galaxy') {
        var v = 200 * clamp(p.speedFactor, 0.1, 3);
        var R = 10; // kpc
        var enclosed = v * v * R * 3.086e19 / 6.674e-11; // kg
        return [
          metric('Rotation speed', fmt(v, 0) + ' km/s'),
          metric('Enclosed mass', fmt(enclosed / 1.989e30, 2) + '×10¹⁰ M☉'),
          metric('Keplerian v at 10 kpc', fmt(Math.sqrt(6.674e-11 * enclosed / (10 * 3.086e19)) / 1000, 0) + ' km/s'),
          metric('Scale', fmt(p.centralMass, 2) + ' halo units')
        ];
      }
      if (mode === 'transfer') {
        var r1 = bodyR + Math.max(100, p.altitude), r2 = r1 * 2.2;
        var dv1 = Math.sqrt(mu / r1) * (Math.sqrt(2 * r2 / (r1 + r2)) - 1);
        var dv2 = Math.sqrt(mu / r2) * (1 - Math.sqrt(2 * r1 / (r1 + r2)));
        var tT = Math.PI * Math.sqrt(Math.pow((r1 + r2) / 2, 3) / mu);
        return [
          metric('Δv burn 1', fmt(dv1, 0) + ' m/s'),
          metric('Δv burn 2', fmt(dv2, 0) + ' m/s'),
          metric('Total Δv', fmt(dv1 + dv2, 0) + ' m/s'),
          metric('Transfer time', fmt(tT / 3600, 1) + ' h')
        ];
      }
      var a = bodyR + Math.max(100, p.altitude);
      var ecc = clamp(p.eccentricity, 0, 0.85);
      var T = 2 * Math.PI * Math.sqrt(Math.pow(a, 3) / mu);
      var tt = s.t * Math.max(0.05, p.speedFactor);
      var Mm = 2 * Math.PI * (tt / T);
      var Ecc = Mm;
      for (var it = 0; it < 5; it++) Ecc = Ecc - (Ecc - ecc * Math.sin(Ecc) - Mm) / (1 - ecc * Math.cos(Ecc));
      var r = a * (1 - ecc * Math.cos(Ecc));
      var v = Math.sqrt(mu * (2 / r - 1 / a));
      return [
        metric('Semi-major axis', fmt(a, 0) + ' km'),
        metric('Period', fmt(T / 60, 1) + ' min'),
        metric('Current speed', fmt(v, 2) + ' km/s'),
        metric('Escape speed', fmt(Math.sqrt(2 * mu / r), 2) + ' km/s')
      ];
    }
  };

  /* ============================== GRAVITY ============================= */
  ENGINES.gravity = {
    defaults: { mass: 1, radius: 10, energy: -1, angularMomentum: 1 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, M = Math.max(0.05, p.mass), mode = s.cfg.mode || 'well';
      var G = 1.32712440018e20 * M; // m^3/s^2
      var Rs = 2 * G / 8.987551787e16 / 1000; // km
      grid(s, 38);

      if (mode === 'blackhole') {
        var cx = w / 2, cy = h / 2;
        var scale = Math.min(w, h) * 0.34 / Math.max(Rs, 1);
        var Rdraw = clamp(Rs * scale * 0.35, 16, 60);
        // accretion disk
        for (var i = 0; i < 5; i++) {
          e.save(); e.translate(cx, cy);
          e.beginPath(); e.ellipse(0, 0, Rdraw * (1.8 + i * 0.55), Rdraw * (0.42 + i * 0.12), -0.12, 0, Math.PI * 2);
          e.strokeStyle = 'rgba(217,119,6,' + (0.5 - i * 0.08).toFixed(2) + ')';
          e.lineWidth = i === 0 ? 3 : 1.6; e.stroke(); e.restore();
        }
        // photon sphere / ISCO
        circle(s, cx, cy, Rdraw * 1.5, null, P.amber, 1.2, [4, 4]);
        circle(s, cx, cy, Rdraw * 3, null, P.sky, 1.2, [2, 5]);
        circle(s, cx, cy, Rdraw, '#000000', '#000000', 0);
        circle(s, cx, cy, Rdraw, 'rgba(0,0,0,1)', P.violet, 1.5);
        text(s, 'event horizon', cx, cy - Rdraw - 12, P.violet, 10, 'center');
        text(s, 'photon sphere 1.5 Rₛ', cx + Rdraw * 1.5 + 8, cy - 8, P.amber, 9, 'left');
        text(s, 'ISCO 3 Rₛ', cx + Rdraw * 3 + 8, cy + 10, P.sky, 9, 'left');
        var mdot = 0.45;
        var ang = s.t * 1.3;
        for (var k = 0; k < 3; k++) {
          var aa = ang + k * Math.PI * 2 / 3;
          var rad = Rdraw * (2.4 - 0.4 * Math.sin(s.t * 0.7 + k));
          circle(s, cx + Math.cos(aa) * rad, cy + Math.sin(aa) * rad * 0.55, 2.6, P.rose);
        }
        text(s, 'M = ' + fmt(M, 1) + ' M☉  ·  Rₛ = ' + fmt(Rs, 1) + ' km', 14, 22, P.violet, 11, 'left', 700);
        return;
      }

      // effective potential well
      var L = Math.max(0.05, p.angularMomentum);
      var E = Math.min(-0.02, p.energy);
      var rMin = 0.6, rMax = 10;
      var veff = function (r) { return -1 / r + (L * L) / (2 * r * r); };
      var box = { x: 56, y: 34, w: w - 80, h: h - 82 };
      line(s, box.x, box.y + box.h, box.x + box.w, box.y + box.h, P.muted, 1.3);
      line(s, box.x, box.y, box.x, box.y + box.h, P.muted, 1.3);
      text(s, 'r', box.x + box.w, box.y + box.h + 16, P.muted, 10, 'right');
      text(s, 'Vₑff', box.x - 6, box.y - 4, P.muted, 10, 'right');
      var vmax = 0.8, vmin = -1.8;
      var X = function (r) { return box.x + (r - rMin) / (rMax - rMin) * box.w; };
      var Y = function (v) { return box.y + box.h - (v - vmin) / (vmax - vmin) * box.h; };
      // curve
      var pts = [];
      for (var j = 0; j <= 200; j++) {
        var rr = rMin + (rMax - rMin) * j / 200;
        var vv = veff(rr);
        if (vv < vmin - 0.5) continue;
        pts.push([X(rr), Y(clamp(vv, vmin, vmax))]);
      }
      poly(s, pts, P.indigo, 2.4);
      // energy line
      line(s, box.x, Y(E), box.x + box.w, Y(E), P.amber, 1.4, [6, 4]);
      text(s, 'E = ' + fmt(E, 2), box.x + box.w - 4, Y(E) - 10, P.amber, 10, 'right');
      // turning points
      var roots = [];
      for (var j2 = 0; j2 < 300; j2++) {
        var r1 = rMin + (rMax - rMin) * j2 / 300, r2 = rMin + (rMax - rMin) * (j2 + 1) / 300;
        var f1 = veff(r1) - E, f2 = veff(r2) - E;
        if (f1 * f2 < 0) roots.push((r1 + r2) / 2);
      }
      var ballR = roots.length >= 2 ? roots[0] : 1.2;
      var ballR2 = roots.length >= 2 ? roots[1] : 3;
      var phase = (Math.sin(s.t * 0.9) + 1) / 2;
      var rNow = lerp(ballR, ballR2, phase);
      var bx = X(rNow), by = Y(veff(rNow));
      circle(s, bx, by, 6, P.rose);
      if (roots.length >= 2) {
        circle(s, X(roots[0]), Y(E), 3, P.amber);
        circle(s, X(roots[1]), Y(E), 3, P.amber);
        text(s, 'turning points', X((roots[0] + roots[1]) / 2), Y(E) - 16, P.muted, 9, 'center');
      }
      text(s, 'effective potential: gravity + angular momentum barrier', 14, 22, P.accent, 11, 'left', 700);
    },
    metrics: function (s) {
      var p = s.p, M = Math.max(0.05, p.mass);
      var G = 1.32712440018e20 * M;
      var Rs = 2 * G / 8.987551787e16 / 1000;
      var T = 6.169e-8 / M;
      return [
        metric('Schwarzschild R', fmt(Rs, 1) + ' km'),
        metric('Photon sphere', fmt(1.5 * Rs, 1) + ' km'),
        metric('ISCO', fmt(3 * Rs, 1) + ' km'),
        metric('Hawking temp', fmt(T, 3) + ' K')
      ];
    }
  };

  /* ================================ GAS =============================== */
  ENGINES.gas = {
    defaults: { temperature: 300, volume: 10, particles: 120, moles: 1 },
    resetOnChange: true,
    reset: function (s) {
      var n = Math.round(clamp(s.p.particles, 10, 300));
      var arr = [];
      for (var i = 0; i < n; i++) {
        arr.push({
          x: hash(i * 1.7 + 0.3),
          y: hash(i * 3.3 + 1.1),
          vx: (hash(i * 5.1 + 2.2) - 0.5) * 2,
          vy: (hash(i * 7.9 + 4.4) - 0.5) * 2,
          m: 0.7 + hash(i * 9.3) * 0.6
        });
      }
      s.state = { particles: arr };
    },
    step: function (s, dt) {
      var st = s.state;
      if (!st.particles) { ENGINES.gas.reset(s); st = s.state; }
      var speed = 0.9 * Math.sqrt(Math.max(20, s.p.temperature) / 300) * 140;
      st.particles.forEach(function (q) {
        q.x += q.vx * speed * dt;
        q.y += q.vy * speed * dt;
        if (q.x < 0.02) { q.x = 0.02; q.vx = Math.abs(q.vx); }
        if (q.x > 0.98) { q.x = 0.98; q.vx = -Math.abs(q.vx); }
        if (q.y < 0.02) { q.y = 0.02; q.vy = Math.abs(q.vy); }
        if (q.y > 0.98) { q.y = 0.98; q.vy = -Math.abs(q.vy); }
      });
    },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, mode = s.cfg.mode || 'kinetic';
      var st = s.state || {};
      grid(s, 38);
      if (mode === 'atmosphere') {
        var T = Math.max(20, p.temperature);
        var H = 8.314 * T / (0.02897 * 9.81) / 1000; // km
        var cx = w / 2, cy = h + h * 0.18, R = h * 0.72;
        var g2 = e.createLinearGradient(0, 0, 0, h);
        g2.addColorStop(0, 'rgba(14,165,233,0.02)');
        g2.addColorStop(1, 'rgba(14,165,233,0.18)');
        e.fillStyle = g2; e.fillRect(0, 0, w, h);
        var pts = [];
        for (var i = 0; i <= 80; i++) {
          var th = Math.PI * i / 80;
          pts.push([cx - Math.cos(th) * R, cy - Math.sin(th) * R]);
        }
        fillPoly(s, pts.concat([[w, h], [0, h]]), 'rgba(100,116,139,0.18)');
        // density curve inset
        var gx = 50, gy = h - 54, gw = w * 0.38, gh = h * 0.3;
        line(s, gx, gy, gx + gw, gy, P.muted, 1.1);
        line(s, gx, gy, gx, gy - gh, P.muted, 1.1);
        var dp = [];
        for (var j = 0; j <= 60; j++) {
          var z = j / 60 * 5 * H;
          dp.push([gx + (j / 60) * gw, gy - Math.exp(-z / H) * gh]);
        }
        poly(s, dp, P.accent, 2);
        text(s, 'altitude', gx + gw, gy + 15, P.muted, 9, 'right');
        text(s, 'density', gx - 6, gy - gh, P.muted, 9, 'right');
        text(s, 'H = ' + fmt(H, 2) + ' km', gx + 6, gy - gh + 12, P.accent, 10, 'left', 700);
        // particles in atmosphere
        var n = st.particles ? Math.min(st.particles.length, 70) : 30;
        for (var k = 0; k < n; k++) {
          var q = st.particles[k];
          var ang = q.x * Math.PI;
          var alt = q.y * 4 * H / 100; // fraction of R
          var rad = R + Math.min(alt, 0.5) * R;
          var px = cx - Math.cos(ang) * rad, py = cy - Math.sin(ang) * rad;
          if (py < h) circle(s, px, py, 2.2, 'rgba(13,148,136,0.65)');
        }
        text(s, 'planetary atmosphere · scale height', 14, 22, P.accent, 11, 'left', 700);
        return;
      }
      // kinetic box
      var bx = 44, by = 40, bw = w - 88, bh = h - 94;
      rect(s, bx, by, bw, bh, 'rgba(100,116,139,0.05)', P.line, 1.5, 10);
      var particles = st.particles || [];
      var speedScale = Math.sqrt(Math.max(20, p.temperature) / 300);
      particles.forEach(function (q) {
        var px = bx + q.x * bw, py = by + q.y * bh;
        var sp = Math.hypot(q.vx, q.vy);
        circle(s, px, py, 2.6 + q.m * 1.4, sp > 0.72 ? P.amber : (sp > 0.4 ? P.accent : P.sky));
      });
      // wall pressure arrows
      for (var a2 = 0; a2 < 5; a2++) {
        var yy = by + bh * (a2 + 0.5) / 5;
        arrow(s, bx, yy, bx - 16, yy, P.rose, 1.4, 5);
        arrow(s, bx + bw, yy, bx + bw + 16, yy, P.rose, 1.4, 5);
      }
      text(s, 'T = ' + fmt(p.temperature, 0) + ' K  ·  V = ' + fmt(p.volume, 1) + ' L', 14, 22, P.accent, 11, 'left', 700);
      text(s, 'molecular motion → pressure', 14, h - 20, P.muted, 10, 'left');
    },
    metrics: function (s) {
      var p = s.p, T = Math.max(20, p.temperature), V = Math.max(0.1, p.volume) / 1000;
      var n = Math.max(0.01, p.moles);
      var vrms = Math.sqrt(3 * 8.314 * T / 0.02897);
      var pressure = n * 8.314 * T / V;
      if ((s.cfg.mode || 'kinetic') === 'atmosphere') {
        var H = 8.314 * T / (0.02897 * 9.81);
        var vEsc = 11200;
        var frac = 1 - Math.pow(normalCdf(vEsc / vrms), 3);
        return [
          metric('Scale height', fmt(H / 1000, 2) + ' km'),
          metric('v rms', fmt(vrms, 0) + ' m/s'),
          metric('Escape speed', '11.2 km/s'),
          metric('Escape fraction', fmt(Math.max(0, frac) * 100, 3) + '%')
        ];
      }
      return [
        metric('v rms', fmt(vrms, 0) + ' m/s'),
        metric('Pressure', fmt(pressure / 1000, 2) + ' kPa'),
        metric('Mean KE', fmt(1.5 * 1.381e-23 * T, 3) + ' J'),
        metric('Moles', fmt(n, 2) + ' mol')
      ];
    }
  };

  /* =============================== THERMO ============================= */
  ENGINES.thermo = {
    defaults: { Th: 600, Tc: 300, ratio: 8, entropy: 1 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, mode = s.cfg.mode || 'carnot';
      var Th = Math.max(p.Tc + 10, p.Th), Tc = Math.max(1, p.Tc);
      var eta = 1 - Tc / Th;
      grid(s, 38);

      if (mode === 'pv') {
        var gamma = 1.4;
        var ratio = clamp(p.ratio, 1.5, 20);
        var T1 = Tc, V1 = 1, P1 = 1;
        var V2 = V1 / ratio, P2 = P1 * Math.pow(ratio, gamma);
        var T2 = T1 * Math.pow(ratio, gamma - 1);
        var T3 = Math.max(Th, T2 + 1);
        var P3 = P2 * T3 / T2;
        var V4 = V1, P4 = P3 / Math.pow(ratio, gamma);
        var T4 = T3 / Math.pow(ratio, gamma - 1);
        var maxP = P3 * 1.12, maxV = V1 * 1.15;
        var bx = 58, by = 36, bw = w - 92, bh = h - 92;
        var X = function (v) { return bx + (v - 0.7 * V2) / (maxV - 0.7 * V2) * bw; };
        var Y = function (pr) { return by + bh - pr / maxP * bh; };
        line(s, bx, by + bh, bx + bw, by + bh, P.muted, 1.3);
        line(s, bx, by + bh, bx, by, P.muted, 1.3);
        text(s, 'V', bx + bw, by + bh + 16, P.muted, 10, 'right');
        text(s, 'P', bx - 6, by - 4, P.muted, 10, 'right');
        // compression 1-2 (adiabatic)
        var c1 = [];
        for (var i = 0; i <= 40; i++) {
          var vv = lerp(V1, V2, i / 40);
          c1.push([X(vv), Y(P1 * Math.pow(V1 / vv, gamma))]);
        }
        poly(s, c1, P.sky, 2);
        // 2-3 isochoric
        var c2 = [[X(V2), Y(P2)], [X(V2), Y(P3)]];
        poly(s, c2, P.rose, 2);
        // 3-4 expansion
        var c3 = [];
        for (var j = 0; j <= 40; j++) {
          var vv2 = lerp(V2, V1, j / 40);
          c3.push([X(vv2), Y(P3 * Math.pow(V2 / vv2, gamma))]);
        }
        poly(s, c3, P.accent, 2);
        // 4-1 isochoric
        poly(s, [[X(V1), Y(P4)], [X(V1), Y(P1)]], P.amber, 2);
        circle(s, X(V2), Y(P2), 4, P.indigo);
        circle(s, X(V2), Y(P3), 4, P.indigo);
        circle(s, X(V1), Y(P4), 4, P.indigo);
        circle(s, X(V1), Y(P1), 4, P.indigo);
        text(s, '1', X(V1) + 6, Y(P1) + 10, P.muted, 9, 'left');
        text(s, '2', X(V2) - 10, Y(P2) + 10, P.muted, 9, 'right');
        text(s, '3', X(V2) - 10, Y(P3) - 8, P.muted, 9, 'right');
        text(s, '4', X(V1) + 6, Y(P4) - 8, P.muted, 9, 'left');
        var etaOtto = 1 - 1 / Math.pow(ratio, gamma - 1);
        text(s, 'η = 1 − 1/r^γ⁻¹ = ' + pct(etaOtto), 14, 22, P.accent, 11, 'left', 700);
        text(s, 'r = ' + fmt(ratio, 1), 14, 40, P.muted, 10, 'left');
        return;
      }

      // Carnot engine
      var cx = w / 2, cy = h / 2;
      var resH = { x: cx - 130, y: 46, w: 260, h: 46 };
      var resC = { x: cx - 130, y: h - 92, w: 260, h: 46 };
      rect(s, resH.x, resH.y, resH.w, resH.h, 'rgba(225,29,72,0.12)', P.rose, 1.5, 10);
      rect(s, resC.x, resC.y, resC.w, resC.h, 'rgba(14,165,233,0.12)', P.sky, 1.5, 10);
      text(s, 'HOT RESERVOIR  ' + fmt(Th, 0) + ' K', cx, resH.y + 23, P.rose, 11, 'center', 800);
      text(s, 'COLD RESERVOIR  ' + fmt(Tc, 0) + ' K', cx, resC.y + 23, P.sky, 11, 'center', 800);
      var engY = cy - 44, engW = 150, engH = 88;
      rect(s, cx - engW / 2, engY, engW, engH, 'rgba(79,70,229,0.1)', P.indigo, 2, 12);
      text(s, 'HEAT ENGINE', cx, engY + 26, P.indigo, 11, 'center', 800);
      text(s, 'η = ' + pct(eta), cx, engY + 46, P.accent, 13, 'center', 800);
      // piston
      var piston = 10 + Math.sin(s.t * 2) * 6;
      rect(s, cx - 34, engY + 62, 68, 14, P.muted, null, 2, 3);
      line(s, cx, engY + 62, cx, engY + 58 + piston, P.muted, 3);
      // arrows
      arrow(s, cx - 80, resH.y + resH.h + 10, cx - 80, engY - 6, P.rose, 2.2, 8);
      text(s, 'Qₕ', cx - 98, (resH.y + resH.h + engY) / 2, P.rose, 11, 'center', 700);
      arrow(s, cx + 80, engY + engH + 6, cx + 80, resC.y - 10, P.sky, 2.2, 8);
      text(s, 'Qᶜ', cx + 98, (resC.y + engY + engH) / 2, P.sky, 11, 'center', 700);
      arrow(s, cx + engW / 2 + 10, engY + engH / 2, cx + engW / 2 + 62, engY + engH / 2, P.accent, 2.2, 8);
      text(s, 'W', cx + engW / 2 + 36, engY + engH / 2 - 14, P.accent, 11, 'center', 700);
      // T-S inset
      var dS = clamp(p.entropy, 0.1, 4);
      var gx = w * 0.62, gy = h * 0.42, gw = w * 0.3, gh = h * 0.3;
      if (w > 560) {
        line(s, gx, gy + gh, gx + gw, gy + gh, P.muted, 1.1);
        line(s, gx, gy + gh, gx, gy, P.muted, 1.1);
        rect(s, gx + gw * 0.25, gy + gh * (1 - Th / (Th + 80)), gw * 0.5, gh * (Th - Tc) / (Th + 80), 'rgba(13,148,136,0.12)', P.accent, 1.5, 2);
        text(s, 'S', gx + gw, gy + gh + 14, P.muted, 9, 'right');
        text(s, 'T', gx - 5, gy - 4, P.muted, 9, 'right');
        text(s, 'W', gx + gw * 0.5, gy + gh * (1 - Th / (Th + 80)) + gh * (Th - Tc) / (Th + 80) * 0.55, P.accent, 10, 'center', 700);
      }
      text(s, 'Carnot efficiency η = 1 − Tᶜ/Tₕ', 14, 22, P.accent, 11, 'left', 700);
    },
    metrics: function (s) {
      var p = s.p, Th = Math.max(p.Tc + 10, p.Th), Tc = Math.max(1, p.Tc);
      var eta = 1 - Tc / Th;
      if ((s.cfg.mode || 'carnot') === 'pv') {
        var gamma = 1.4, ratio = clamp(p.ratio, 1.5, 20);
        var etaOtto = 1 - 1 / Math.pow(ratio, gamma - 1);
        return [
          metric('Compression ratio', fmt(ratio, 1)),
          metric('Efficiency', pct(etaOtto)),
          metric('T hot', fmt(Math.max(Th, Tc * Math.pow(ratio, gamma - 1)), 0) + ' K'),
          metric('T cold', fmt(Tc, 0) + ' K')
        ];
      }
      var dS = clamp(p.entropy, 0.1, 4);
      var Qh = Th * dS, Qc = Tc * dS;
      return [
        metric('Efficiency', pct(eta)),
        metric('Q hot', fmt(Qh, 0) + ' kJ'),
        metric('Q cold', fmt(Qc, 0) + ' kJ'),
        metric('Work', fmt(Qh - Qc, 0) + ' kJ')
      ];
    }
  };

  /* =============================== FLUID ============================== */
  ENGINES.fluid = {
    defaults: { speed: 2, areaRatio: 0.5, density: 1000, depth: 2 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, mode = s.cfg.mode || 'pipe';
      var rho = Math.max(1, p.density);
      grid(s, 38);

      if (mode === 'buoyancy') {
        var waterY = h * 0.32;
        var tank = { x: w * 0.2, y: waterY, w: w * 0.6, h: h * 0.58 };
        rect(s, tank.x, waterY, tank.w, tank.h, 'rgba(14,165,233,0.13)', P.sky, 1.5, 12);
        line(s, tank.x, waterY, tank.x + tank.w, waterY, P.sky, 1.5);
        var objRho = clamp(rho, 50, 2000);
        var frac = clamp(objRho / 1000, 0, 1);
        var bw = Math.min(120, tank.w * 0.3), bh = bw * 0.7;
        var floating = objRho < 1000;
        var by = floating ? waterY - bh * (1 - frac) : tank.y + tank.h - bh - 12;
        var bx = tank.x + tank.w / 2 - bw / 2;
        // submerged portion overlay
        if (floating) {
          rect(s, bx, waterY - 2, bw, Math.min(bh, bh * frac + 2), 'rgba(79,70,229,0.42)', P.indigo, 2, 4);
          rect(s, bx, by, bw, Math.max(0, waterY - by), 'rgba(79,70,229,0.18)', P.indigo, 2, 4);
        } else {
          rect(s, bx, by, bw, bh, 'rgba(79,70,229,0.18)', P.indigo, 2, 4);
        }
        text(s, 'ρ = ' + fmt(objRho, 0) + ' kg/m³', bx + bw / 2, by - 12, P.indigo, 10, 'center', 700);
        var W = objRho * bw * bh * 1e-6 * 9.81;
        var Fb = 1000 * (floating ? frac * bw * bh * 1e-6 : bw * bh * 1e-6) * 9.81;
        var cx = bx + bw / 2, cy = by + bh / 2;
        arrow(s, cx, cy, cx, cy + 60, P.rose, 2.2, 8);
        text(s, 'W', cx + 8, cy + 50, P.rose, 10, 'left');
        arrow(s, cx, cy, cx, cy - 60, P.accent, 2.2, 8);
        text(s, 'Fᵇ', cx + 8, cy - 50, P.accent, 10, 'left');
        text(s, floating ? 'floating: Fᵇ = W' : 'sinks: W > Fᵇ', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      if (mode === 'viscous') {
        var D = 0.05, mu2 = 0.001;
        var vAvg = Math.max(0.01, p.speed);
        var Re = rho * vAvg * D / mu2;
        var y0 = h * 0.32, y1 = h * 0.75;
        var x0 = 60, x1 = w - 60;
        line(s, x0, y0, x1, y0, P.muted, 2);
        line(s, x0, y1, x1, y1, P.muted, 2);
        var cy = (y0 + y1) / 2, R = (y1 - y0) / 2;
        for (var k = 0; k <= 10; k++) {
          var yy = y0 + (y1 - y0) * k / 10;
          var u = 1 - Math.pow((yy - cy) / R, 2);
          var len = u * Math.min(160, w * 0.25);
          line(s, x0 + 30, yy, x0 + 30 + len, yy, P.accent, 1.4);
          if (k % 2 === 0) arrow(s, x0 + 20, yy, x0 + 30 + len, yy, P.accent, 1.4, 5);
        }
        text(s, 'parabolic velocity profile', (x0 + x1) / 2, y0 - 14, P.muted, 10, 'center');
        text(s, 'Re = ' + fmt(Re, 0) + (Re < 2300 ? '  · laminar' : '  · turbulent'), 14, 22, Re < 2300 ? P.accent : P.amber, 11, 'left', 700);
        text(s, 'no-slip at the walls', 14, h - 18, P.muted, 10, 'left');
        return;
      }

      // pipe / bernoulli
      var v1 = Math.max(0.01, p.speed);
      var ar = clamp(p.areaRatio, 0.15, 1.5);
      var v2 = v1 / ar;
      var pAtm = 101325;
      var p1 = pAtm + rho * 9.81 * Math.max(0, p.depth);
      var p2 = p1 + 0.5 * rho * (v1 * v1 - v2 * v2);
      var cy2 = h * 0.5;
      var r1 = clamp(h * 0.16, 26, 62);
      var r2 = clamp(r1 * Math.sqrt(ar), 18, 80);
      var xa = 60, xb = w - 60, xm = w * 0.52;
      // pipe walls
      e.beginPath();
      e.moveTo(xa, cy2 - r1);
      e.lineTo(xm, cy2 - r1);
      e.lineTo(xm + 36, cy2 - r2);
      e.lineTo(xb, cy2 - r2);
      e.moveTo(xa, cy2 + r1);
      e.lineTo(xm, cy2 + r1);
      e.lineTo(xm + 36, cy2 + r2);
      e.lineTo(xb, cy2 + r2);
      e.strokeStyle = P.line; e.lineWidth = 2.4; e.stroke();
      // fill
      e.beginPath();
      e.moveTo(xa, cy2 - r1); e.lineTo(xm, cy2 - r1); e.lineTo(xm + 36, cy2 - r2); e.lineTo(xb, cy2 - r2);
      e.lineTo(xb, cy2 + r2); e.lineTo(xm + 36, cy2 + r2); e.lineTo(xm, cy2 + r1); e.lineTo(xa, cy2 + r1); e.closePath();
      e.fillStyle = 'rgba(14,165,233,0.13)'; e.fill();
      // streamlines
      var nL = 5;
      for (var l = 0; l < nL; l++) {
        var off = -0.8 + 1.6 * l / (nL - 1);
        var yA = cy2 + off * r1, yB = cy2 + off * r2;
        line(s, xa + 8, yA, xm, yA, 'rgba(14,165,233,0.45)', 1, [5, 5]);
        line(s, xm, yA, xm + 36, yB, 'rgba(14,165,233,0.45)', 1, [5, 5]);
        line(s, xm + 36, yB, xb - 8, yB, 'rgba(14,165,233,0.45)', 1, [5, 5]);
      }
      // speed arrows
      arrow(s, xa + 20, cy2 - r1 + 12, xa + 20 + Math.min(80, v1 * 14), cy2 - r1 + 12, P.accent, 2, 7);
      text(s, 'v₁ = ' + fmt(v1, 2) + ' m/s', xa + 24, cy2 - r1 + 28, P.accent, 10, 'left');
      arrow(s, xm + 50, cy2 - r2 + 12, xm + 50 + Math.min(100, v2 * 14), cy2 - r2 + 12, P.rose, 2, 7);
      text(s, 'v₂ = ' + fmt(v2, 2) + ' m/s', xm + 54, cy2 - r2 + 28, P.rose, 10, 'left');
      // pressure columns
      var h1 = clamp((p1 - pAtm) / (rho * 9.81) * 26, 0, h * 0.3);
      var h2 = clamp((p2 - pAtm) / (rho * 9.81) * 26, 0.01, h * 0.36);
      line(s, xa + 16, cy2 - r1, xa + 16, cy2 - r1 - h1, P.sky, 3);
      text(s, 'p₁', xa + 22, cy2 - r1 - h1 - 10, P.sky, 10, 'left');
      line(s, xb - 24, cy2 - r2, xb - 24, cy2 - r2 - h2, P.sky, 3);
      text(s, 'p₂', xb - 30, cy2 - r2 - h2 - 10, P.sky, 10, 'right');
      text(s, 'continuity + Bernoulli', 14, 22, P.accent, 11, 'left', 700);
    },
    metrics: function (s) {
      var p = s.p, rho = Math.max(1, p.density);
      var mode = s.cfg.mode || 'pipe';
      if (mode === 'buoyancy') {
        var objRho = clamp(p.density, 50, 2000);
        var frac = clamp(objRho / 1000, 0, 1);
        return [
          metric('Object density', fmt(objRho, 0) + ' kg/m³'),
          metric('Submerged', fmt(frac * 100, 1) + '%'),
          metric('Buoyant force', fmt(1000 * frac * 0.01 * 9.81, 2) + ' N / 10 L'),
          metric('State', objRho < 1000 ? 'floats' : 'sinks')
        ];
      }
      if (mode === 'viscous') {
        var Re = rho * Math.max(0.01, p.speed) * 0.05 / 0.001;
        return [
          metric('Reynolds number', fmt(Re, 0)),
          metric('Regime', Re < 2300 ? 'laminar' : 'turbulent'),
          metric('Viscosity', '1.0 mPa·s'),
          metric('Pipe diameter', '5 cm')
        ];
      }
      var v1 = Math.max(0.01, p.speed), ar = clamp(p.areaRatio, 0.15, 1.5);
      var v2 = v1 / ar, p1 = 101325 + rho * 9.81 * Math.max(0, p.depth);
      var p2 = p1 + 0.5 * rho * (v1 * v1 - v2 * v2);
      return [
        metric('v₂', fmt(v2, 2) + ' m/s'),
        metric('p₂', fmt(p2 / 1000, 1) + ' kPa'),
        metric('Flow rate', fmt(0.01 * v1, 3) + ' m³/s'),
        metric('Area ratio', fmt(ar, 2))
      ];
    }
  };

  /* =============================== OPTICS ============================= */
  ENGINES.optics = {
    defaults: { objectDistance: 30, focalLength: 10, index: 1.5, slitSpacing: 2 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, mode = s.cfg.mode || 'lens';
      grid(s, 38);

      if (mode === 'refraction') {
        var yI = h * 0.55;
        var n1 = 1, n2 = Math.max(1.01, p.index);
        var th1 = deg(clamp(p.objectDistance, 5, 80));
        var sinT2 = Math.sin(th1) / n2;
        var tir = sinT2 > 1;
        var th2 = tir ? Math.PI / 2 : Math.asin(sinT2);
        var x0 = w / 2, y0 = yI;
        line(s, 20, yI, w - 20, yI, P.muted, 1.5, [4, 5]);
        line(s, x0, 30, x0, h - 30, P.muted, 1.2, [3, 4]);
        text(s, 'n₁ = 1.00', 24, yI - 10, P.muted, 10, 'left');
        text(s, 'n₂ = ' + fmt(n2, 2), 24, yI + 16, P.muted, 10, 'left');
        // incident
        var Lr = Math.min(h * 0.38, 200);
        var ix = x0 - Math.sin(th1) * Lr, iy = y0 - Math.cos(th1) * Lr;
        arrow(s, ix, iy, x0, y0, P.accent, 2.4, 9);
        text(s, 'θ₁ = ' + fmt(rad(th1), 0) + '°', x0 - 40, y0 - Math.min(70, Lr * 0.4), P.accent, 10, 'right', 700);
        // normal
        line(s, x0, y0 - 60, x0, y0 + 60, P.muted, 1, [3, 3]);
        // reflected
        arrow(s, x0, y0, x0 + Math.sin(th1) * Lr * 0.7, y0 - Math.cos(th1) * Lr * 0.7, P.sky, 1.4, 7);
        // refracted
        if (!tir) {
          var rx = x0 + Math.sin(th2) * Lr, ry = y0 + Math.cos(th2) * Lr;
          arrow(s, x0, y0, rx, ry, P.rose, 2.4, 9);
          text(s, 'θ₂ = ' + fmt(rad(th2), 1) + '°', x0 + 14, y0 + 30, P.rose, 10, 'left');
        } else {
          text(s, 'total internal reflection', x0 + 12, y0 + 32, P.rose, 11, 'left', 700);
        }
        var crit = Math.asin(1 / n2);
        text(s, 'Snell’s law: n₁ sinθ₁ = n₂ sinθ₂', 14, 22, P.accent, 11, 'left', 700);
        text(s, 'critical angle ' + fmt(rad(crit), 1) + '°', 14, 40, P.muted, 10, 'left');
        return;
      }

      if (mode === 'grating') {
        var d = Math.max(0.2, p.slitSpacing) * 1e-6;
        var lam = 550e-9;
        var maxM = Math.floor(d / lam);
        var left = 70, grateX = w * 0.4, screenX = w - 70;
        var midY = h / 2;
        line(s, left, midY, grateX, midY, P.muted, 1, [4, 4]);
        // grating
        line(s, grateX, 50, grateX, h - 50, P.ink, 3);
        for (var i = 0; i < 9; i++) line(s, grateX, 60 + i * (h - 120) / 8, grateX + 12, 60 + i * (h - 120) / 8, P.ink, 1.5);
        text(s, 'grating', grateX, 34, P.muted, 10, 'center');
        // screen
        line(s, screenX, 40, screenX, h - 40, P.line, 4);
        text(s, 'screen', screenX, h - 26, P.muted, 10, 'center');
        var Lscr = screenX - grateX;
        var spots = [];
        for (var m = -Math.min(maxM, 5); m <= Math.min(maxM, 5); m++) {
          var sinA = m * lam / d;
          if (Math.abs(sinA) > 1) continue;
          var yy = midY + Math.tan(Math.asin(sinA)) * Lscr * 0.85;
          if (yy < 30 || yy > h - 30) continue;
          var alpha = m === 0 ? 1 : 0.35 + 0.4 * (1 - Math.abs(m) / (maxM + 1));
          e.strokeStyle = 'rgba(13,148,136,' + alpha.toFixed(2) + ')';
          e.lineWidth = m === 0 ? 2.2 : 1.4;
          e.beginPath(); e.moveTo(grateX + 8, midY); e.lineTo(screenX, yy); e.stroke();
          circle(s, screenX, yy, m === 0 ? 5 : 4, 'rgba(13,148,136,' + alpha.toFixed(2) + ')');
          spots.push(m);
          if (Math.abs(m) <= 2) text(s, 'm=' + m, screenX - 14, yy, P.muted, 9, 'right');
        }
        text(s, 'd sinθ = mλ', 14, 22, P.accent, 11, 'left', 700);
        text(s, 'λ = 550 nm  ·  d = ' + fmt(p.slitSpacing, 2) + ' µm', 14, 40, P.muted, 10, 'left');
        return;
      }

      if (mode === 'thinfilm') {
        var t = Math.max(50, p.objectDistance) * 1e-9;
        var nf = Math.max(1.01, p.index);
        var lam2 = 550e-9;
        var opd = 2 * nf * t;
        var mm = opd / lam2;
        var y0f = h * 0.3, y1f = h * 0.62;
        rect(s, 40, y0f, w - 80, y1f - y0f, 'rgba(14,165,233,0.1)', P.sky, 1.2, 2);
        rect(s, 40, y0f, w - 80, 3, P.accent, null, 0, 0);
        text(s, 'air n = 1', 48, y0f - 16, P.muted, 10, 'left');
        text(s, 'film n = ' + fmt(nf, 2) + '  ·  t = ' + fmt(p.objectDistance, 0) + ' nm', 48, (y0f + y1f) / 2, P.ink, 10, 'left');
        text(s, 'substrate', 48, y1f + 18, P.muted, 10, 'left');
        var xr = w * 0.52;
        arrow(s, xr - 120, 60, xr, y0f - 4, P.amber, 2, 8);
        arrow(s, xr, y0f + 4, xr + 110, 90, P.accent, 1.6, 7);
        arrow(s, xr, y1f - 4, xr - 100, y1f + 50, P.rose, 1.6, 7);
        text(s, 'ray 1', xr + 80, 76, P.accent, 10, 'left');
        text(s, 'ray 2', xr - 90, y1f + 58, P.rose, 10, 'right');
        var ph = opd / lam2 - Math.floor(opd / lam2);
        var hue = Math.round(ph * 360);
        rect(s, w - 150, h - 100, 90, 60, 'hsl(' + hue + ',70%,55%)', null, 0, 6);
        text(s, 'Δ = 2nt = ' + fmt(opd * 1e9, 1) + ' nm', 14, 22, P.accent, 11, 'left', 700);
        text(s, 'order = ' + fmt(mm, 2), 14, 40, P.muted, 10, 'left');
        return;
      }

      // lens / mirror
      var doCm = Math.max(1, p.objectDistance), fcm = Math.max(1, p.focalLength);
      var isMirror = mode === 'mirror';
      var lensX = w / 2;
      var axisY = h / 2;
      var maxDist = Math.max(doCm, fcm * 2.6, 30);
      var sc = Math.min((w * 0.34) / maxDist, 2.2);
      var xObj = lensX - doCm * sc;
      var inv = 1 / fcm - 1 / doCm;
      var di = Math.abs(inv) < 1e-6 ? Infinity : 1 / inv;
      var mag = isFinite(di) ? -di / doCm : Infinity;
      var hObj = 44;
      // axis
      line(s, 20, axisY, w - 20, axisY, P.muted, 1, [4, 5]);
      // lens/mirror
      if (isMirror) {
        e.beginPath(); e.arc(lensX + 160, axisY, 160, Math.PI * 0.72, Math.PI * 1.28);
        e.strokeStyle = P.indigo; e.lineWidth = 3; e.stroke();
        text(s, 'mirror', lensX + 14, axisY - 110, P.indigo, 10, 'left');
      } else {
        e.beginPath();
        e.moveTo(lensX, axisY - 90);
        e.quadraticCurveTo(lensX + 18, axisY, lensX, axisY + 90);
        e.quadraticCurveTo(lensX - 18, axisY, lensX, axisY - 90);
        e.fillStyle = 'rgba(79,70,229,0.12)'; e.fill();
        e.strokeStyle = P.indigo; e.lineWidth = 2; e.stroke();
      }
      // focal points
      [-1, 1].forEach(function (sgn) {
        circle(s, lensX + sgn * fcm * sc, axisY, 3, P.amber);
        text(s, isMirror ? 'F' : 'F' + (sgn < 0 ? '₁' : '₂'), lensX + sgn * fcm * sc, axisY + 14, P.amber, 10, 'center');
      });
      // object arrow
      arrow(s, xObj, axisY, xObj, axisY - hObj, P.accent, 2.4, 8);
      text(s, 'object', xObj, axisY + 16, P.accent, 10, 'center');
      // rays
      var topY = axisY - hObj;
      line(s, xObj, topY, lensX, topY, P.sky, 1.4);
      // parallel ray to lens then through focus
      if (isFinite(di)) {
        var ix = lensX + di * sc;
        var iy = axisY - hObj * mag;
        var maxX = w - 26;
        // ray through lens then focus
        var slope = (axisY - topY) / ((lensX + fcm * sc) - lensX);
        var endX = clamp(ix, 30, maxX);
        if (di < 0) {
          line(s, lensX, topY, lensX + fcm * sc, axisY, P.sky, 1.2, [5, 4]);
          line(s, lensX, topY, xObj, topY, P.sky, 1.4);
        } else {
          var extX = maxX;
          var t2 = (extX - lensX) / (fcm * sc);
          var extY = topY + (axisY - topY) * t2;
          line(s, lensX, topY, extX, extY, P.sky, 1.2);
        }
        // center ray
        var cSlope = (topY - axisY) / (xObj - lensX);
        line(s, xObj, topY, lensX, axisY, P.sky, 1.2);
        line(s, lensX, axisY, lensX + (axisY - topY) / Math.max(0.001, -cSlope), axisY + (axisY - topY), P.sky, 1.2);
        // image
        if (ix > 20 && ix < w - 20 && isFinite(iy)) {
          arrow(s, ix, axisY, ix, iy, P.rose, 2, 7);
          text(s, 'image', ix, axisY + (iy >= axisY ? 16 : -16), P.rose, 10, 'center');
          text(s, 'm = ' + fmt(mag, 2), ix, axisY + 30, P.rose, 9, 'center');
        }
      }
      text(s, isMirror ? 'mirror equation: 1/f = 1/dₒ + 1/dᵢ' : 'thin lens: 1/f = 1/dₒ + 1/dᵢ', 14, 22, P.accent, 11, 'left', 700);
      text(s, 'dₒ = ' + fmt(doCm, 1) + ' cm  ·  f = ' + fmt(fcm, 1) + ' cm', 14, 40, P.muted, 10, 'left');
    },
    metrics: function (s) {
      var p = s.p, mode = s.cfg.mode || 'lens';
      if (mode === 'refraction') {
        var n2 = Math.max(1.01, p.index);
        var th1 = deg(clamp(p.objectDistance, 5, 80));
        var tir = Math.sin(th1) > n2;
        var th2 = tir ? NaN : rad(Math.asin(Math.sin(th1) / n2));
        return [
          metric('Angle of incidence', fmt(rad(th1), 1) + '°'),
          metric('Angle of refraction', tir ? 'TIR' : fmt(th2, 1) + '°'),
          metric('Critical angle', fmt(rad(Math.asin(1 / n2)), 1) + '°'),
          metric('Speed in medium', fmt(2.998e8 / n2, 0) + ' m/s')
        ];
      }
      if (mode === 'grating') {
        var d = Math.max(0.2, p.slitSpacing) * 1e-6, lam = 550e-9;
        var maxM = Math.floor(d / lam);
        var th1g = Math.asin(clamp(lam / d, 0, 1));
        return [
          metric('Slit spacing', fmt(p.slitSpacing, 2) + ' µm'),
          metric('First-order angle', fmt(rad(th1g), 1) + '°'),
          metric('Max order', fmt(maxM, 0)),
          metric('Lines / mm', fmt(1 / (p.slitSpacing * 1000), 1))
        ];
      }
      if (mode === 'thinfilm') {
        var t2 = Math.max(50, p.objectDistance) * 1e-9, nf = Math.max(1.01, p.index);
        var opd = 2 * nf * t2, lam2 = 550e-9;
        var m2 = opd / lam2;
        return [
          metric('Optical path', fmt(opd * 1e9, 1) + ' nm'),
          metric('Order', fmt(m2, 2)),
          metric('Constructive λ', fmt(2 * nf * t2 / Math.max(1, Math.round(m2)) * 1e9, 0) + ' nm'),
          metric('Film index', fmt(nf, 2))
        ];
      }
      var doCm = Math.max(1, p.objectDistance), fcm = Math.max(1, p.focalLength);
      var inv = 1 / fcm - 1 / doCm;
      var di = Math.abs(inv) < 1e-6 ? Infinity : 1 / inv;
      var mag = isFinite(di) ? -di / doCm : Infinity;
      return [
        metric('Image distance', isFinite(di) ? fmt(di, 1) + ' cm' : '∞'),
        metric('Magnification', isFinite(mag) ? fmt(mag, 2) + '×' : '∞'),
        metric('Image type', di > 0 ? 'real' : (isFinite(di) ? 'virtual' : 'none')),
        metric('Focal length', fmt(fcm, 1) + ' cm')
      ];
    }
  };

  /* =============================== QUANTUM ============================ */
  ENGINES.quantum = {
    defaults: { n: 1, wellWidth: 2, barrierHeight: 5, photonEnergy: 3 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, mode = s.cfg.mode || 'levels';
      grid(s, 38);

      if (mode === 'box') {
        var Lnm = Math.max(0.5, p.wellWidth);
        var n = clamp(Math.round(p.n), 1, 6);
        var E = n * n * 0.376 / (Lnm * Lnm); // eV, electron in infinite well
        var bx = 70, bw = w - 140, by = 54, bh = h - 120;
        line(s, bx, by, bx, by + bh, P.ink, 3);
        line(s, bx + bw, by, bx + bw, by + bh, P.ink, 3);
        line(s, bx, by + bh, bx + bw, by + bh, P.muted, 1.5);
        var midY = by + bh * 0.55;
        // psi
        e.beginPath();
        for (var i = 0; i <= 200; i++) {
          var xx = bx + bw * i / 200;
          var psi = Math.sin(n * Math.PI * i / 200) * Math.cos(2 * Math.PI * 0.6 * s.t);
          var yy = midY - psi * bh * 0.26;
          if (i === 0) e.moveTo(xx, yy); else e.lineTo(xx, yy);
        }
        e.strokeStyle = P.accent; e.lineWidth = 2.4; e.stroke();
        // probability density
        e.beginPath();
        for (var j = 0; j <= 200; j++) {
          var xx2 = bx + bw * j / 200;
          var pr = Math.pow(Math.sin(n * Math.PI * j / 200), 2);
          var yy2 = by + bh - pr * bh * 0.3;
          if (j === 0) e.moveTo(xx2, yy2); else e.lineTo(xx2, yy2);
        }
        e.strokeStyle = P.indigo; e.lineWidth = 1.5; e.setLineDash([4, 4]); e.stroke(); e.setLineDash([]);
        line(s, bx, midY, bx + bw, midY, P.muted, 1, [3, 4]);
        text(s, 'L = ' + fmt(Lnm, 2) + ' nm', bx + bw / 2, by + bh + 22, P.muted, 10, 'center');
        text(s, 'n = ' + n + '  ·  Eₙ = ' + fmt(E, 3) + ' eV', 14, 22, P.accent, 11, 'left', 700);
        text(s, 'solid: ψ(x)   ·   dashed: |ψ|²', 14, 40, P.muted, 10, 'left');
        return;
      }

      if (mode === 'tunnel') {
        var a = Math.max(0.1, p.wellWidth); // barrier width nm
        var Vb = Math.max(0.1, p.barrierHeight); // eV
        var En = Math.max(0.1, p.photonEnergy); // eV
        var bx0 = w * 0.24, bx1 = w * 0.68;
        var midY2 = h / 2;
        var kappa = En < Vb ? 5.123 * Math.sqrt(Vb - En) : 0.01;
        var T = En < Vb ? Math.exp(-2 * (kappa / a) * 1) : 1; // a already actual width? kappa per nm, width a nm
        T = En < Vb ? Math.exp(-2 * kappa * a) : 1;
        // barrier
        var bh2 = Math.min(h * 0.6, 60 + Vb * 9);
        rect(s, bx0, midY2 - bh2 / 2, bx1 - bx0, bh2, 'rgba(225,29,72,0.08)', P.rose, 1.5, 4);
        line(s, 30, midY2, w - 30, midY2, P.muted, 1, [4, 5]);
        text(s, 'barrier V = ' + fmt(Vb, 1) + ' eV', (bx0 + bx1) / 2, midY2 - bh2 / 2 - 12, P.rose, 10, 'center');
        // wave
        var k = Math.sqrt(Math.max(0.01, En)) * 1.1;
        e.beginPath();
        for (var q = 0; q <= 280; q++) {
          var xx3 = 30 + (w - 60) * q / 280;
          var amp = 1, y3;
          if (xx3 < bx0) {
            y3 = midY2 - amp * 34 * Math.sin((xx3 - 30) * 0.12 - s.t * 4);
          } else if (xx3 < bx1) {
            var frac2 = (xx3 - bx0) / (bx1 - bx0);
            amp = Math.exp(-kappa * a * frac2);
            y3 = midY2 - amp * 34 * Math.sin((bx0 - 30) * 0.12 - s.t * 4);
          } else {
            var frac3 = (xx3 - bx1) / (w - 60 - bx1);
            amp = Math.exp(-kappa * a);
            y3 = midY2 - amp * 34 * Math.sin((bx0 - 30) * 0.12 - s.t * 4 + frac3 * 2);
          }
          if (q === 0) e.moveTo(xx3, y3); else e.lineTo(xx3, y3);
        }
        e.strokeStyle = P.accent; e.lineWidth = 2.2; e.stroke();
        text(s, 'E = ' + fmt(En, 2) + ' eV', bx0 - 8, midY2 + 46, P.amber, 10, 'right');
        text(s, 'T ≈ ' + (T > 1e-4 ? fmt(T * 100, 2) + '%' : fmt(T, 2)), 14, 22, P.accent, 11, 'left', 700);
        text(s, 'κ = ' + fmt(kappa, 2) + ' nm⁻¹', 14, 40, P.muted, 10, 'left');
        return;
      }

      if (mode === 'photoelectric') {
        var phi = Math.max(0.5, p.barrierHeight);
        var Eph = Math.max(0.1, p.photonEnergy);
        var KE = Math.max(0, Eph - phi);
        var plateX = w * 0.66, plateY = h * 0.28, plateH = h * 0.44;
        rect(s, plateX, plateY, 26, plateH, 'rgba(100,116,139,0.22)', P.muted, 2, 4);
        text(s, 'metal', plateX + 13, plateY - 14, P.muted, 10, 'center');
        // photons
        for (var ph2 = 0; ph2 < 4; ph2++) {
          var frac4 = ((s.t * 0.5 + ph2 * 0.25) % 1);
          var px2 = lerp(60, plateX, frac4);
          var py2 = plateY + 40 + ph2 * 34;
          var col = Eph > 3.1 ? P.violet : (Eph > 2.2 ? P.sky : P.rose);
          line(s, px2 - 10, py2, px2 + 10, py2, col, 2.4);
          arrow(s, px2 + 4, py2, px2 + 12, py2, col, 2.4, 6);
          line(s, px2 - 8, py2 - 7, px2 + 6, py2 + 7, col, 1.2);
        }
        // electrons
        if (KE > 0) {
          for (var el = 0; el < 5; el++) {
            var fr = ((s.t * 0.8 + el * 0.2) % 1);
            var ex = plateX + 26 + fr * (w * 0.24);
            var ey = plateY + 60 + el * 40 - Math.sin(fr * Math.PI) * 30;
            circle(s, ex, ey, 4, P.accent);
            line(s, ex - 2, ey - 2, ex + 2, ey + 2, P.bg, 1);
          }
        }
        text(s, 'Eᵖʰ = ' + fmt(Eph, 2) + ' eV  ·  φ = ' + fmt(phi, 2) + ' eV', 14, 22, P.accent, 11, 'left', 700);
        text(s, KE > 0 ? 'electrons emitted: KEₘₐₓ = ' + fmt(KE, 2) + ' eV' : 'below threshold: no emission', 14, 40, KE > 0 ? P.ok : P.rose, 10, 'left', 600);
        return;
      }

      // levels
      var n2 = clamp(Math.round(p.n), 1, 6);
      var levels = [];
      for (var i2 = 1; i2 <= 6; i2++) levels.push(-13.6 / (i2 * i2));
      var minE = -13.6, maxE = -0.3;
      var lx = 90, lw = w - 200;
      var mapY = function (E2) { return 50 + (1 - (E2 - minE) / (maxE - minE)) * (h - 130); };
      for (var i3 = 0; i3 < 6; i3++) {
        var E3 = levels[i3];
        var yy3 = mapY(E3);
        var active = (i3 + 1) === n2;
        line(s, lx, yy3, lx + lw, yy3, active ? P.accent : P.line, active ? 3 : 1.5);
        text(s, 'n=' + (i3 + 1), lx - 12, yy3, active ? P.accent : P.muted, 10, 'right', active ? 800 : 600);
        text(s, fmt(E3, 2) + ' eV', lx + lw + 10, yy3, active ? P.accent : P.muted, 9, 'left');
      }
      // transition n -> 1
      var En2 = levels[n2 - 1];
      var dE = En2 - levels[0];
      var yTop = mapY(En2), yBot = mapY(levels[0]);
      var xa2 = lx + lw * 0.62;
      arrow(s, xa2, yBot, xa2, yTop, P.amber, 2.2, 8);
      var lam3 = 1240 / Math.abs(dE);
      text(s, 'ΔE = ' + fmt(Math.abs(dE), 2) + ' eV', xa2 + 10, (yTop + yBot) / 2, P.amber, 10, 'left');
      text(s, 'λ = ' + fmt(lam3, 1) + ' nm', xa2 + 10, (yTop + yBot) / 2 + 16, P.muted, 10, 'left');
      text(s, 'Eₙ = −13.6/n² eV', 14, 22, P.accent, 11, 'left', 700);
    },
    metrics: function (s) {
      var p = s.p, mode = s.cfg.mode || 'levels';
      if (mode === 'box') {
        var L = Math.max(0.5, p.wellWidth), n = clamp(Math.round(p.n), 1, 6);
        var E = n * n * 0.376 / (L * L);
        return [
          metric('Energy Eₙ', fmt(E, 3) + ' eV'),
          metric('Quantum number', n + ''),
          metric('Well width', fmt(L, 2) + ' nm'),
          metric('Nodes inside', (n - 1) + '')
        ];
      }
      if (mode === 'tunnel') {
        var a = Math.max(0.1, p.wellWidth), Vb = Math.max(0.1, p.barrierHeight), En = Math.max(0.1, p.photonEnergy);
        var kappa = En < Vb ? 5.123 * Math.sqrt(Vb - En) : 0.01;
        var T = En < Vb ? Math.exp(-2 * kappa * a) : 1;
        return [
          metric('Transmission', T > 1e-4 ? fmt(T * 100, 3) + '%' : fmt(T, 2)),
          metric('Decay constant', fmt(kappa, 2) + ' nm⁻¹'),
          metric('Barrier width', fmt(a, 2) + ' nm'),
          metric('Barrier height', fmt(Vb, 1) + ' eV')
        ];
      }
      if (mode === 'photoelectric') {
        var phi = Math.max(0.5, p.barrierHeight), Eph = Math.max(0.1, p.photonEnergy);
        var KE = Math.max(0, Eph - phi);
        return [
          metric('Photon energy', fmt(Eph, 2) + ' eV'),
          metric('Work function', fmt(phi, 2) + ' eV'),
          metric('Max KE', fmt(KE, 2) + ' eV'),
          metric('Stopping potential', fmt(KE, 2) + ' V')
        ];
      }
      var n2 = clamp(Math.round(p.n), 1, 6);
      var En2 = -13.6 / (n2 * n2);
      var dE = En2 + 13.6;
      return [
        metric('Energy level', fmt(En2, 2) + ' eV'),
        metric('Transition ΔE', fmt(dE, 2) + ' eV'),
        metric('Photon wavelength', fmt(1240 / Math.max(dE, 0.01), 1) + ' nm'),
        metric('Quantum number', n2 + '')
      ];
    }
  };

  /* ============================= RELATIVITY =========================== */
  ENGINES.relativity = {
    defaults: { beta: 0.5, distance: 10, time: 10, mass: 1 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, beta = clamp(p.beta, 0.01, 0.995);
      var gamma = 1 / Math.sqrt(1 - beta * beta);
      var mode = s.cfg.mode || 'clock';
      grid(s, 38);

      if (mode === 'clock') {
        var c1x = w * 0.28, c2x = w * 0.72, top = h * 0.22, bot = h * 0.66;
        function clock(cx, progress) {
          line(s, cx - 36, top, cx + 36, top, P.ink, 3);
          line(s, cx - 36, bot, cx + 36, bot, P.ink, 3);
          line(s, cx - 36, top, cx - 36, bot, P.muted, 1, [3, 4]);
          line(s, cx + 36, top, cx + 36, bot, P.muted, 1, [3, 4]);
          var frac = progress % 2;
          var y = frac < 1 ? lerp(bot, top, frac) : lerp(top, bot, frac - 1);
          // diagonal path for moving clock (light travels longer)
          circle(s, cx, y, 5, P.amber, null, 0);
        }
        clock(c1x, s.t * 1.2);
        // moving clock: path
        var travel = w * 0.12;
        var mx = c2x + Math.sin(s.t * 0.8) * travel;
        var ph = (s.t * 1.2 / gamma) % 2;
        var y2 = ph < 1 ? lerp(bot, top, ph) : lerp(top, bot, ph - 1);
        line(s, mx - 36, top, mx + 36, top, P.ink, 3);
        line(s, mx - 36, bot, mx + 36, bot, P.ink, 3);
        line(s, mx, top, mx, bot, P.muted, 1, [3, 4]);
        circle(s, mx, y2, 5, P.sky, null, 0);
        // zigzag trail
        var pts = [];
        for (var i = 0; i < 14; i++) {
          var tt = s.t - i * 0.08;
          var mx2 = c2x + Math.sin(tt * 0.8) * travel;
          var ph2 = (tt * 1.2 / gamma) % 2;
          var yy = ph2 < 1 ? lerp(bot, top, ph2) : lerp(top, bot, ph2 - 1);
          pts.push([mx2, yy]);
        }
        poly(s, pts, 'rgba(14,165,233,0.45)', 1.4);
        text(s, 'rest clock', c1x, bot + 26, P.muted, 10, 'center');
        text(s, 'moving clock (γ = ' + fmt(gamma, 2) + ')', c2x, bot + 26, P.muted, 10, 'center');
        text(s, 'moving clocks tick slower by 1/γ = ' + fmt(1 / gamma, 3), 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      if (mode === 'length') {
        var Lrest = Math.max(1, p.distance);
        var Lcon = Lrest * gamma ? Lrest / gamma : Lrest;
        Lcon = Lrest / gamma;
        var scale = Math.min((w - 130) / Lrest, 12);
        var y0 = h * 0.34, y1 = h * 0.58;
        rect(s, 70, y0, Lrest * scale, 42, 'rgba(100,116,139,0.08)', P.muted, 1.2, 4);
        rect(s, 70, y1, Lcon * scale, 42, 'rgba(79,70,229,0.14)', P.indigo, 1.6, 4);
        text(s, 'rest length ' + fmt(Lrest, 1) + ' ly', 74, y0 - 12, P.muted, 10, 'left');
        text(s, 'contracted ' + fmt(Lcon, 2) + ' ly', 74, y1 - 12, P.indigo, 10, 'left');
        bracketH(s, 70, 70 + Lrest * scale, y0 + 58, 'L₀', P.muted);
        bracketH(s, 70, 70 + Lcon * scale, y1 + 58, 'L = L₀/γ', P.indigo);
        // ship
        var shipX = 70 + Lcon * scale * 0.5;
        text(s, 'moving frame β = ' + fmt(beta, 2), 70, h - 24, P.accent, 10, 'left');
        return;
      }

      if (mode === 'energy') {
        var m = Math.max(0.001, p.mass);
        var c2 = 8.987551787e16;
        var rest = m * c2;
        var total = gamma * rest;
        var ke = total - rest;
        var maxE = total;
        var bx = 60, by = h * 0.3, bw = w - 120, bh = 38;
        rect(s, bx, by, bw, bh, 'rgba(79,70,229,0.13)', P.indigo, 1.5, 6);
        rect(s, bx, by, bw * rest / maxE, bh, P.indigo, null, 0, 6);
        text(s, 'rest energy mc²', bx + 8, by + bh / 2, P.bg, 10, 'left', 700);
        rect(s, bx + bw * rest / maxE, by + bh + 10, bw * ke / maxE, bh, 'rgba(13,148,136,0.2)', P.accent, 1.5, 6);
        text(s, 'kinetic energy ' + fmt(ke / rest * 100, 1) + '%', bx + bw * rest / maxE + 8, by + bh + 10 + bh / 2, P.accent, 10, 'left');
        text(s, 'E = γmc² = ' + fmt(total / 1e19, 3) + '×10¹⁹ J', 14, 22, P.accent, 11, 'left', 700);
        text(s, 'β = ' + fmt(beta, 3) + '  ·  γ = ' + fmt(gamma, 2), 14, 40, P.muted, 10, 'left');
        return;
      }

      // spacetime
      var ox = w * 0.58, oy = h * 0.66, sc = Math.min(w, h) * 0.3;
      line(s, ox - sc * 1.5, oy, ox + sc * 1.5, oy, P.muted, 1.4);
      line(s, ox, oy + sc, ox, oy - sc * 1.3, P.muted, 1.4);
      text(s, 'x', ox + sc * 1.5, oy + 16, P.muted, 10, 'right');
      text(s, 'ct', ox - 12, oy - sc * 1.3, P.muted, 10, 'right');
      // light cone
      line(s, ox - sc, oy - sc, ox + sc, oy + sc, P.amber, 1.4, [4, 4]);
      line(s, ox + sc, oy - sc, ox - sc, oy + sc, P.amber, 1.4, [4, 4]);
      text(s, 'light cone', ox + sc * 0.7, oy - sc * 0.7, P.amber, 9, 'left');
      // moving worldline
      var ax = ox + sc * (0.15 + beta * 0.6);
      var ay = oy - sc * (0.15 / Math.max(beta, 0.05));
      // clamp
      ay = clamp(ay, oy - sc * 1.15, oy - 20);
      line(s, ox, oy, clamp(ax, ox + 20, ox + sc), ay, P.indigo, 2);
      circle(s, clamp(ax, ox + 20, ox + sc), ay, 4, P.indigo);
      text(s, 'worldline', clamp(ax, ox + 20, ox + sc) + 8, ay - 6, P.indigo, 9, 'left');
      // simultaneity line
      line(s, ox, oy - sc * 0.5, ox + sc * 0.5 * beta, oy - sc * 0.5 + sc * 0.5 * beta * beta, P.accent, 1.2, [3, 4]);
      text(s, 'intervals: s² = c²t² − x²', 14, 22, P.accent, 11, 'left', 700);
    },
    metrics: function (s) {
      var p = s.p, beta = clamp(p.beta, 0.01, 0.995);
      var gamma = 1 / Math.sqrt(1 - beta * beta);
      var mode = s.cfg.mode || 'clock';
      if (mode === 'energy') {
        var m = Math.max(0.001, p.mass);
        var rest = m * 8.987551787e16;
        return [
          metric('Lorentz factor', fmt(gamma, 3)),
          metric('Rest energy', fmt(rest / 1e16, 3) + '×10¹⁶ J'),
          metric('Kinetic energy', fmt((gamma - 1) * rest / 1e16, 3) + '×10¹⁶ J'),
          metric('Total energy', fmt(gamma * rest / 1e16, 3) + '×10¹⁶ J')
        ];
      }
      if (mode === 'length') {
        var L = Math.max(1, p.distance);
        return [
          metric('Lorentz factor', fmt(gamma, 3)),
          metric('Rest length', fmt(L, 1) + ' ly'),
          metric('Contracted length', fmt(L / gamma, 3) + ' ly'),
          metric('Time to travel', fmt(L / beta, 2) + ' yr (rest frame)')
        ];
      }
      if (mode === 'spacetime') {
        var ct = Math.max(1, p.time);
        var x = beta * ct;
        var s2 = ct * ct - x * x;
        return [
          metric('Lorentz factor', fmt(gamma, 3)),
          metric('Interval s²', fmt(s2, 2) + ' ly²'),
          metric('Proper time', fmt(s2 > 0 ? Math.sqrt(s2) : 0, 2) + ' yr'),
          metric('Rapidity', fmt(Math.atanh(beta), 3))
        ];
      }
      var t = Math.max(1, p.time);
      return [
        metric('Lorentz factor', fmt(gamma, 3)),
        metric('Proper time', fmt(t / gamma, 2) + ' yr'),
        metric('Dilated time', fmt(t, 2) + ' yr'),
        metric('Time lost', fmt(t - t / gamma, 2) + ' yr')
      ];
    }
  };

  /* ================================ TRIG ============================== */
  ENGINES.trig = {
    defaults: { amplitude: 1, frequency: 1, phase: 0, angle: 30 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, A = clamp(p.amplitude, 0.1, 3), f = Math.max(0.1, p.frequency);
      var ph = deg(p.phase || 0), angle = deg(p.angle || 0);
      var mode = s.cfg.mode || 'unitcircle';
      grid(s, 38);

      if (mode === 'graph') {
        var bx = 58, by = 34, bw = w - 100, bh = h - 94;
        var xr = 4 * Math.PI;
        var X = function (x) { return bx + x / xr * bw; };
        var Y = function (y) { return by + bh / 2 - y / 3 * (bh / 2); };
        line(s, bx, by + bh / 2, bx + bw, by + bh / 2, P.muted, 1.3);
        line(s, bx, by + bh, bx, by, P.muted, 1.3);
        // pi ticks
        [1, 2, 3, 4].forEach(function (k) {
          var x = k * Math.PI;
          line(s, X(x), by + bh / 2 - 4, X(x), by + bh / 2 + 4, P.muted, 1);
          text(s, k + 'π', X(x), by + bh / 2 + 16, P.muted, 9, 'center');
        });
        var pts = [];
        for (var i = 0; i <= 300; i++) {
          var xx = xr * i / 300;
          var yy = A * Math.sin(2 * Math.PI * f * xx / (2 * Math.PI) + ph);
          pts.push([X(xx), Y(yy)]);
        }
        poly(s, pts, P.accent, 2.4);
        line(s, bx, Y(A), bx + bw, Y(A), P.amber, 1, [4, 5]);
        line(s, bx, Y(-A), bx + bw, Y(-A), P.amber, 1, [4, 5]);
        text(s, 'A = ' + fmt(A, 2), bx + 6, Y(A) - 8, P.amber, 10, 'left');
        bracketH(s, X(0), X(1 / f), Y(-A) - 14, 'period = ' + fmt(1 / f, 2), P.indigo);
        text(s, 'y = A sin(2πfx + φ)', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      var cx = w * 0.32, cy = h / 2, R = Math.min(w * 0.26, h * 0.34, 120);
      circle(s, cx, cy, R, null, P.line, 1.6);
      line(s, cx - R - 20, cy, cx + R + 20, cy, P.muted, 1);
      line(s, cx, cy - R - 20, cx, cy + R + 20, P.muted, 1);
      var x = Math.cos(angle) * R, y = -Math.sin(angle) * R;
      line(s, cx, cy, cx + x, cy + y, P.accent, 2.2);
      // cos projection
      line(s, cx + x, cy + y, cx + x, cy, P.sky, 2, [4, 3]);
      line(s, cx, cy, cx + x, cy, P.sky, 4);
      // sin projection
      line(s, cx + x, cy + y, cx, cy + y, P.amber, 2, [4, 3]);
      line(s, cx, cy, cx, cy + y, P.amber, 4);
      dot(s, cx + x, cy + y, 5, P.indigo, true);
      text(s, 'cos θ', cx + x / 2, cy + 14, P.sky, 10, 'center', 700);
      text(s, 'sin θ', cx - 18, cy + y / 2, P.amber, 10, 'right', 700);
      text(s, 'θ = ' + fmt(p.angle, 0) + '°', cx + x * 0.38, cy + y * 0.38 - 12, P.accent, 10, 'center');
      // sine graph mini
      var gx = w * 0.6, gy = h * 0.24, gw = w * 0.34, gh = h * 0.5;
      if (w > 520) {
        line(s, gx, gy + gh / 2, gx + gw, gy + gh / 2, P.muted, 1.2);
        line(s, gx, gy + gh, gx, gy, P.muted, 1.2);
        var pts2 = [];
        for (var j = 0; j <= 120; j++) {
          var th = j / 120 * 2 * Math.PI;
          pts2.push([gx + j / 120 * gw, gy + gh / 2 - Math.sin(th) * gh * 0.4]);
        }
        poly(s, pts2, P.accent, 1.8);
        var mx = gx + (angle / (2 * Math.PI)) * gw;
        var my = gy + gh / 2 - Math.sin(angle) * gh * 0.4;
        circle(s, mx, my, 4, P.rose);
        text(s, 'sin', gx + gw - 8, gy + 8, P.muted, 9, 'right');
      }
      text(s, 'unit circle: (cosθ, sinθ)', 14, 22, P.accent, 11, 'left', 700);
    },
    metrics: function (s) {
      var p = s.p, a = deg(p.angle || 0);
      return [
        metric('sin θ', fmt(Math.sin(a), 4)),
        metric('cos θ', fmt(Math.cos(a), 4)),
        metric('tan θ', fmt(Math.tan(a), 3)),
        metric('Amplitude', fmt(p.amplitude, 2))
      ];
    }
  };

  /* =============================== GRAPH ============================== */
  ENGINES.graph = {
    defaults: { a: 1, b: 0, c: 0, x0: 1 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, mode = s.cfg.mode || 'quadratic';
      var a = p.a, b = p.b, c = p.c, x0 = p.x0;
      var f;
      if (mode === 'quadratic') f = function (x) { return a * x * x + b * x + c; };
      else if (mode === 'cubic') f = function (x) { return a * x * x * x + b * x * x + c * x; };
      else if (mode === 'exp') f = function (x) { return a * Math.exp(b * x) + c; };
      else if (mode === 'log') f = function (x) { return a * Math.log(Math.abs(b * x) + 1) + c; };
      else if (mode === 'sin') f = function (x) { return a * Math.sin(b * x + c); };
      else if (mode === 'rational') f = function (x) { return Math.abs(x - b) < 1e-4 ? NaN : a / (x - b) + c; };
      else f = function (x) { return a * x * x + b * x + c; };
      var xmin = -10, xmax = 10;
      var box = { x: 54, y: 30, w: w - 84, h: h - 84 };
      var samples = [];
      for (var i = 0; i <= 400; i++) {
        var xx = xmin + (xmax - xmin) * i / 400;
        var yy = f(xx);
        if (isFinite(yy) && Math.abs(yy) < 1e6) samples.push([xx, yy]);
      }
      var ys = samples.map(function (q) { return q[1]; });
      var ymin = Math.min.apply(null, ys), ymax = Math.max.apply(null, ys);
      if (!isFinite(ymin) || !isFinite(ymax) || ymax - ymin < 1e-6) { ymin -= 2; ymax += 2; }
      var pad = (ymax - ymin) * 0.12;
      ymin -= pad; ymax += pad;
      var X = function (x) { return box.x + (x - xmin) / (xmax - xmin) * box.w; };
      var Y = function (y) { return box.y + box.h - (y - ymin) / (ymax - ymin) * box.h; };
      // grid
      for (var gx = Math.ceil(xmin); gx <= xmax; gx++) {
        if (X(gx) - X(gx - 1) < 34) { continue; }
        line(s, X(gx), box.y, X(gx), box.y + box.h, P.grid, 1);
        text(s, gx, X(gx), Y(0) + 14, P.muted, 9, 'center');
      }
      // axes
      line(s, box.x, Y(0), box.x + box.w, Y(0), P.muted, 1.3);
      line(s, X(0), box.y, X(0), box.y + box.h, P.muted, 1.3);
      text(s, 'x', box.x + box.w, Y(0) + 14, P.muted, 10, 'right');
      text(s, 'y', X(0) - 8, box.y, P.muted, 10, 'right');
      // curve with breaks
      e.beginPath();
      var started = false;
      samples.forEach(function (q2) {
        var px = X(q2[0]), py = Y(q2[1]);
        if (py < box.y - 20 || py > box.y + box.h + 20) { started = false; return; }
        if (!started) { e.moveTo(px, py); started = true; } else e.lineTo(px, py);
      });
      e.strokeStyle = P.indigo; e.lineWidth = 2.4; e.stroke();
      // x0 marker
      var fx = f(x0), hnum = 1e-4;
      var deriv = (f(x0 + hnum) - f(x0 - hnum)) / (2 * hnum);
      if (isFinite(fx)) {
        var px2 = X(x0), py2 = Y(fx);
        circle(s, px2, py2, 5, P.rose);
        line(s, px2, Y(0), px2, py2, P.rose, 1, [3, 3]);
        text(s, 'x₀ = ' + fmt(x0, 2), px2, Y(0) + 28, P.rose, 9, 'center');
        if (mode === 'derivative') {
          var tx1 = xmin, tx2 = xmax;
          var y1 = fx + deriv * (tx1 - x0), y2 = fx + deriv * (tx2 - x0);
          line(s, X(tx1), Y(y1), X(tx2), Y(y2), P.amber, 1.6);
          text(s, "slope = " + fmt(deriv, 3), 14, 40, P.amber, 10, 'left');
        }
        if (mode === 'integral') {
          // shade 0..x0
          var lo = Math.min(0, x0), hi = Math.max(0, x0);
          e.beginPath();
          e.moveTo(X(lo), Y(0));
          for (var j2 = 0; j2 <= 100; j2++) {
            var xx2 = lo + (hi - lo) * j2 / 100;
            e.lineTo(X(xx2), Y(f(xx2)));
          }
          e.lineTo(X(hi), Y(0)); e.closePath();
          e.fillStyle = 'rgba(13,148,136,0.16)'; e.fill();
          e.strokeStyle = P.accent; e.lineWidth = 1; e.stroke();
        }
      }
      text(s, mode.charAt(0).toUpperCase() + mode.slice(1) + ' function', 14, 22, P.accent, 11, 'left', 700);
      text(s, 'f(x₀) = ' + fmt(fx, 3) + '  ·  f′(x₀) = ' + fmt(deriv, 3), w - 14, 22, P.muted, 10, 'right');
    },
    metrics: function (s) {
      var p = s.p, mode = s.cfg.mode || 'quadratic';
      var a = p.a, b = p.b, c = p.c, x0 = p.x0;
      var f, d;
      if (mode === 'quadratic') { f = function (x) { return a * x * x + b * x + c; }; d = function (x) { return 2 * a * x + b; }; }
      else if (mode === 'cubic') { f = function (x) { return a * x * x * x + b * x * x + c * x; }; d = function (x) { return 3 * a * x * x + 2 * b * x + c; }; }
      else if (mode === 'exp') { f = function (x) { return a * Math.exp(b * x) + c; }; d = function (x) { return a * b * Math.exp(b * x); }; }
      else if (mode === 'log') { f = function (x) { return a * Math.log(Math.abs(b * x) + 1) + c; }; d = function (x) { return a * b / (Math.abs(b * x) + 1); }; }
      else if (mode === 'sin') { f = function (x) { return a * Math.sin(b * x + c); }; d = function (x) { return a * b * Math.cos(b * x + c); }; }
      else if (mode === 'rational') { f = function (x) { return a / (x - b) + c; }; d = function (x) { return -a / Math.pow(x - b, 2); }; }
      else { f = function (x) { return a * x * x + b * x + c; }; d = function (x) { return 2 * a * x + b; }; }
      // Simpson integral 0..x0
      var lo = Math.min(0, x0), hi = Math.max(0, x0), n = 200, sum = 0;
      if (hi > lo) {
        var hStep = (hi - lo) / n;
        for (var i = 0; i <= n; i++) {
          var x = lo + i * hStep;
          var val = f(x);
          if (!isFinite(val)) continue;
          sum += val * (i === 0 || i === n ? 1 : (i % 2 ? 4 : 2));
        }
        sum *= hStep / 3;
      }
      return [
        metric('f(x₀)', fmt(f(x0), 3)),
        metric("f′(x₀)", fmt(d(x0), 3)),
        metric('∫ from 0 to x₀', fmt(sum, 3)),
        metric('x₀', fmt(x0, 2))
      ];
    }
  };

  /* =============================== VECTOR ============================= */
  ENGINES.vector = {
    defaults: { ax: 3, ay: 2, bx: 1, by: 4 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, ax = p.ax, ay = p.ay, bx = p.bx, by = p.by;
      var mode = s.cfg.mode || 'vectors';
      var maxC = Math.max(Math.abs(ax), Math.abs(ay), Math.abs(bx), Math.abs(by), 1);
      var cx = w / 2, cy = h / 2, sc = Math.min(w, h) * 0.3 / maxC;
      grid(s, 38);
      // axes
      arrow(s, cx - w * 0.4, cy, cx + w * 0.4, cy, P.muted, 1.2, 6);
      arrow(s, cx, cy + h * 0.4, cx, cy - h * 0.4, P.muted, 1.2, 6);
      text(s, 'x', cx + w * 0.4, cy + 14, P.muted, 10, 'right');
      text(s, 'y', cx + 12, cy - h * 0.4, P.muted, 10, 'left');
      // a
      arrow(s, cx, cy, cx + ax * sc, cy - ay * sc, P.accent, 3, 9);
      text(s, 'a', cx + ax * sc + 8, cy - ay * sc - 8, P.accent, 12, 'left', 800);
      // b
      arrow(s, cx, cy, cx + bx * sc, cy - by * sc, P.indigo, 3, 9);
      text(s, 'b', cx + bx * sc + 8, cy - by * sc - 8, P.indigo, 12, 'left', 800);
      if (mode === 'vectors') {
        // sum
        var sx = ax + bx, sy = ay + by;
        line(s, cx + ax * sc, cy - ay * sc, cx + sx * sc, cy - sy * sc, 'rgba(217,119,6,0.6)', 1.4, [5, 4]);
        line(s, cx + bx * sc, cy - by * sc, cx + sx * sc, cy - sy * sc, 'rgba(217,119,6,0.6)', 1.4, [5, 4]);
        arrow(s, cx, cy, cx + sx * sc, cy - sy * sc, P.amber, 2.2, 8);
        text(s, 'a + b', cx + sx * sc + 8, cy - sy * sc + 14, P.amber, 10, 'left', 700);
        // angle
        var angA = Math.atan2(ay, ax), angB = Math.atan2(by, bx);
        e.beginPath(); e.arc(cx, cy, 44, -Math.max(angA, angB), -Math.min(angA, angB));
        e.strokeStyle = P.rose; e.lineWidth = 1.4; e.stroke();
      } else {
        // transform: rotate a by 90, reflect
        var rx = -ay, ry = ax;
        arrow(s, cx, cy, cx + rx * sc, cy - ry * sc, P.amber, 2.2, 8);
        text(s, 'R₉₀ a', cx + rx * sc + 8, cy - ry * sc + 12, P.amber, 10, 'left', 700);
        var fx = ax, fy = -ay;
        arrow(s, cx, cy, cx + fx * sc, cy - fy * sc, P.rose, 1.8, 7);
        text(s, 'reflection', cx + fx * sc + 8, cy - fy * sc + 16, P.rose, 10, 'left', 700);
      }
      text(s, mode === 'vectors' ? 'vector addition and angle' : 'linear transformations', 14, 22, P.accent, 11, 'left', 700);
    },
    metrics: function (s) {
      var p = s.p, ax = p.ax, ay = p.ay, bx = p.bx, by = p.by;
      var magA = Math.hypot(ax, ay), magB = Math.hypot(bx, by);
      var dot = ax * bx + ay * by;
      var cross = ax * by - ay * bx;
      var ang = Math.acos(clamp(dot / Math.max(1e-9, magA * magB), -1, 1));
      return [
        metric('|a|', fmt(magA, 2)),
        metric('|b|', fmt(magB, 2)),
        metric('a · b', fmt(dot, 2)),
        metric('angle', fmt(rad(ang), 1) + '°')
      ];
    }
  };

  /* ============================ PROBABILITY =========================== */
  ENGINES.probability = {
    defaults: { n: 10, p: 0.5, mean: 0, sd: 1 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, mode = s.cfg.mode || 'binomial';
      grid(s, 38);
      var box = { x: 54, y: 34, w: w - 84, h: h - 92 };
      var X = function (v, lo, hi) { return box.x + (v - lo) / (hi - lo) * box.w; };

      if (mode === 'normal') {
        var mean = p.mean, sd = Math.max(0.1, p.sd);
        var lo = mean - 4 * sd, hi = mean + 4 * sd;
        var ymax = 1 / (sd * Math.sqrt(2 * Math.PI));
        var Y = function (v) { return box.y + box.h - v / ymax * box.h; };
        // shaded bands
        [[-1, 1, 'rgba(13,148,136,0.18)'], [-2, -1, 'rgba(79,70,229,0.1)'], [1, 2, 'rgba(79,70,229,0.1)']].forEach(function (band) {
          e.beginPath();
          e.moveTo(X(mean + band[0] * sd, lo, hi), box.y + box.h);
          for (var i = 0; i <= 60; i++) {
            var xx = mean + (band[0] + (band[1] - band[0]) * i / 60) * sd;
            var yy = Math.exp(-0.5 * Math.pow((xx - mean) / sd, 2)) / (sd * Math.sqrt(2 * Math.PI));
            e.lineTo(X(xx, lo, hi), Y(yy));
          }
          e.lineTo(X(mean + band[1] * sd, lo, hi), box.y + box.h);
          e.closePath(); e.fillStyle = band[2]; e.fill();
        });
        // curve
        e.beginPath();
        for (var j = 0; j <= 200; j++) {
          var xx2 = lo + (hi - lo) * j / 200;
          var yy2 = Math.exp(-0.5 * Math.pow((xx2 - mean) / sd, 2)) / (sd * Math.sqrt(2 * Math.PI));
          if (j === 0) e.moveTo(X(xx2, lo, hi), Y(yy2)); else e.lineTo(X(xx2, lo, hi), Y(yy2));
        }
        e.strokeStyle = P.accent; e.lineWidth = 2.6; e.stroke();
        line(s, box.x, box.y + box.h, box.x + box.w, box.y + box.h, P.muted, 1.3);
        line(s, X(mean, lo, hi), box.y + box.h, X(mean, lo, hi), box.y, P.muted, 1, [3, 4]);
        text(s, 'μ = ' + fmt(mean, 1), X(mean, lo, hi), box.y + 14, P.muted, 10, 'center');
        text(s, '68.3% within ±1σ', 14, 22, P.accent, 11, 'left', 700);
        return;
      }

      var n = clamp(Math.round(p.n), 1, 40);
      var pr = clamp(p.p, 0.01, 0.99);
      var meanB = n * pr, sdB = Math.sqrt(n * pr * (1 - pr));
      var lo2 = -0.5, hi2 = n + 0.5;
      var pmf = [];
      var ymax2 = 0;
      for (var k = 0; k <= n; k++) {
        var logC = 0;
        for (var i2 = 1; i2 <= k; i2++) logC += Math.log(n - k + i2) - Math.log(i2);
        var v = Math.exp(logC + k * Math.log(pr) + (n - k) * Math.log(1 - pr));
        pmf.push(v); if (v > ymax2) ymax2 = v;
      }
      ymax2 = Math.max(ymax2, 0.001) * 1.12;
      var Y2 = function (v) { return box.y + box.h - v / ymax2 * box.h; };
      line(s, box.x, box.y + box.h, box.x + box.w, box.y + box.h, P.muted, 1.3);
      var bw = box.w / (n + 1);
      pmf.forEach(function (v, k2) {
        var x = X(k2, lo2, hi2) - bw * 0.34;
        var hgt = box.y + box.h - Y2(v);
        var col = Math.abs(k2 - meanB) <= sdB ? P.accent : P.indigo;
        rect(s, x, Y2(v), bw * 0.68, hgt, col, null, 0, 2);
        if (n <= 20 || k2 % 2 === 0) text(s, k2, X(k2, lo2, hi2), box.y + box.h + 14, P.muted, 9, 'center');
      });
      text(s, 'μ = ' + fmt(meanB, 2) + '  ·  σ = ' + fmt(sdB, 2), 14, 22, P.accent, 11, 'left', 700);
    },
    metrics: function (s) {
      var p = s.p, mode = s.cfg.mode || 'binomial';
      if (mode === 'normal') {
        var mean = p.mean, sd = Math.max(0.1, p.sd);
        return [
          metric('Mean', fmt(mean, 2)),
          metric('Std deviation', fmt(sd, 2)),
          metric('P(|X-μ|<σ)', '68.3%'),
          metric('P(|X-μ|<2σ)', '95.4%')
        ];
      }
      var n = clamp(Math.round(p.n), 1, 40), pr = clamp(p.p, 0.01, 0.99);
      var meanB = n * pr, varB = n * pr * (1 - pr);
      return [
        metric('Mean', fmt(meanB, 2)),
        metric('Variance', fmt(varB, 2)),
        metric('Std deviation', fmt(Math.sqrt(varB), 2)),
        metric('Trials', n + '')
      ];
    }
  };

  /* =============================== STATS ============================== */
  ENGINES.stats = {
    defaults: { slope: 1.2, intercept: 2, noise: 0.5, n: 20 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, n = clamp(Math.round(p.n), 3, 60);
      var slope = p.slope, intercept = p.intercept, noise = Math.max(0, p.noise);
      var pts = [];
      for (var i = 0; i < n; i++) {
        var x = 0.5 + 9.5 * i / (n - 1);
        var y = intercept + slope * x + noise * (Math.sin(i * 12.9898 + 4.1) * Math.cos(i * 4.7 + slope) * 2.2);
        pts.push([x, y]);
      }
      var sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;
      pts.forEach(function (q) { sumX += q[0]; sumY += q[1]; sumXY += q[0] * q[1]; sumXX += q[0] * q[0]; });
      var slopeFit = (n * sumXY - sumX * sumY) / Math.max(1e-9, n * sumXX - sumX * sumX);
      var intFit = (sumY - slopeFit * sumX) / n;
      var meanY = sumY / n;
      var ssTot = 0, ssRes = 0;
      pts.forEach(function (q) {
        var pred = slopeFit * q[0] + intFit;
        ssTot += Math.pow(q[1] - meanY, 2);
        ssRes += Math.pow(q[1] - pred, 2);
      });
      var r2 = 1 - ssRes / Math.max(1e-9, ssTot);
      var ys = pts.map(function (q) { return q[1]; });
      var ymin = Math.min.apply(null, ys), ymax = Math.max.apply(null, ys);
      var pad = (ymax - ymin) * 0.15 + 0.5; ymin -= pad; ymax += pad;
      var box = { x: 54, y: 30, w: w - 80, h: h - 86 };
      var X = function (x) { return box.x + (x - 0) / 10 * box.w; };
      var Y = function (y) { return box.y + box.h - (y - ymin) / (ymax - ymin) * box.h; };
      line(s, box.x, box.y + box.h, box.x + box.w, box.y + box.h, P.muted, 1.3);
      line(s, box.x, box.y, box.x, box.y + box.h, P.muted, 1.3);
      text(s, 'x', box.x + box.w, box.y + box.h + 16, P.muted, 10, 'right');
      text(s, 'y', box.x - 6, box.y - 4, P.muted, 10, 'right');
      // regression line
      var y1 = slopeFit * 0 + intFit, y2 = slopeFit * 10 + intFit;
      line(s, X(0), Y(y1), X(10), Y(y2), P.indigo, 2);
      // points + residuals
      pts.forEach(function (q) {
        var pred = slopeFit * q[0] + intFit;
        line(s, X(q[0]), Y(q[1]), X(q[0]), Y(pred), 'rgba(225,29,72,0.35)', 1, [2, 3]);
        circle(s, X(q[0]), Y(q[1]), 3.6, P.rose);
      });
      text(s, 'y = ' + fmt(slopeFit, 2) + 'x + ' + fmt(intFit, 2), 14, 22, P.accent, 11, 'left', 700);
      text(s, 'R² = ' + fmt(r2, 3), w - 14, 22, P.muted, 10, 'right');
    },
    metrics: function (s) {
      var p = s.p, n = clamp(Math.round(p.n), 3, 60), noise = Math.max(0, p.noise);
      var pts = [];
      for (var i = 0; i < n; i++) {
        var x = 0.5 + 9.5 * i / (n - 1);
        pts.push([x, p.intercept + p.slope * x + noise * (Math.sin(i * 12.9898 + 4.1) * Math.cos(i * 4.7 + p.slope) * 2.2)]);
      }
      var sx = 0, sy = 0, sxy = 0, sxx = 0;
      pts.forEach(function (q) { sx += q[0]; sy += q[1]; sxy += q[0] * q[1]; sxx += q[0] * q[0]; });
      var m = (n * sxy - sx * sy) / Math.max(1e-9, n * sxx - sx * sx);
      var b = (sy - m * sx) / n;
      var my = sy / n, tot = 0, res = 0;
      pts.forEach(function (q) { tot += Math.pow(q[1] - my, 2); res += Math.pow(q[1] - (m * q[0] + b), 2); });
      return [
        metric('Fitted slope', fmt(m, 3)),
        metric('Fitted intercept', fmt(b, 2)),
        metric('R²', fmt(1 - res / Math.max(1e-9, tot), 3)),
        metric('Points', n + '')
      ];
    }
  };

  /* =============================== SERIES ============================= */
  ENGINES.series = {
    defaults: { n: 10, r: 0.5, x: 0.5 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var e = s.ctx, w = s.w, h = s.h, P = PALETTE;
      var p = s.p, mode = s.cfg.mode || 'geometric';
      var n = clamp(Math.round(p.n), 1, 30), r = p.r;
      grid(s, 38);
      var box = { x: 56, y: 32, w: w - 90, h: h - 92 };
      var X = function (k, kmax) { return box.x + k / kmax * box.w; };

      if (mode === 'taylor') {
        var x0 = clamp(p.x, -3, 3);
        var terms = clamp(Math.round(n), 1, 15);
        function taylor(x) {
          var sum = 0;
          for (var k = 0; k < terms; k++) {
            var deg = 2 * k + 1;
            var term = Math.pow(-1, k) * Math.pow(x, deg) / factorial(deg);
            sum += term;
          }
          return sum;
        }
        var lo = -Math.PI, hi = Math.PI;
        var Y = function (v) { return box.y + box.h / 2 - v / 2.2 * (box.h / 2); };
        line(s, box.x, Y(0), box.x + box.w, Y(0), P.muted, 1.2);
        line(s, box.x + box.w / 2, box.y, box.x + box.w / 2, box.y + box.h, P.muted, 1.2);
        // sin
        e.beginPath();
        for (var i = 0; i <= 200; i++) {
          var xx = lo + (hi - lo) * i / 200;
          var y = Math.sin(xx);
          if (i === 0) e.moveTo(box.x + (xx - lo) / (hi - lo) * box.w, Y(y)); else e.lineTo(box.x + (xx - lo) / (hi - lo) * box.w, Y(y));
        }
        e.strokeStyle = P.muted; e.lineWidth = 1.5; e.setLineDash([4, 4]); e.stroke(); e.setLineDash([]);
        // taylor
        e.beginPath();
        for (var j = 0; j <= 200; j++) {
          var xx2 = lo + (hi - lo) * j / 200;
          var y2 = taylor(xx2);
          var py = Y(clamp(y2, -3, 3));
          if (j === 0) e.moveTo(box.x + (xx2 - lo) / (hi - lo) * box.w, py); else e.lineTo(box.x + (xx2 - lo) / (hi - lo) * box.w, py);
        }
        e.strokeStyle = P.accent; e.lineWidth = 2.4; e.stroke();
        text(s, 'sin x (dashed) vs Taylor polynomial n = ' + terms, 14, 22, P.accent, 11, 'left', 700);
        text(s, 'at x = ' + fmt(x0, 2) + ': P = ' + fmt(taylor(x0), 4) + '  ·  error = ' + fmt(Math.abs(taylor(x0) - Math.sin(x0)), 4), 14, 40, P.muted, 10, 'left');
        return;
      }

      var a0 = clamp(p.x, 0.1, 5);
      var S = 0, partials = [0];
      for (var k2 = 1; k2 <= n; k2++) {
        S += a0 * Math.pow(r, k2 - 1);
        partials.push(S);
      }
      var limit = Math.abs(r) < 1 ? a0 / (1 - r) : NaN;
      var ymax = Math.max.apply(null, partials.concat([limit || 0])) * 1.12 || 1;
      var ymin = Math.min(0, Math.min.apply(null, partials));
      var Y2 = function (v) { return box.y + box.h - (v - ymin) / (ymax - ymin) * box.h; };
      line(s, box.x, box.y + box.h, box.x + box.w, box.y + box.h, P.muted, 1.3);
      line(s, box.x, Y2(0), box.x, box.y, P.muted, 1.3);
      if (isFinite(limit)) {
        line(s, box.x, Y2(limit), box.x + box.w, Y2(limit), P.amber, 1.2, [5, 4]);
        text(s, 'limit = ' + fmt(limit, 3), box.x + box.w - 4, Y2(limit) - 10, P.amber, 10, 'right');
      }
      // bars
      var bw = box.w / Math.max(n, 1) * 0.62;
      partials.slice(1).forEach(function (v, k3) {
        var x = X(k3 + 0.5, n) - bw / 2;
        rect(s, x, Y2(v), bw, box.y + box.h - Y2(v), P.accent, null, 0, 2);
      });
      // line
      var pts = partials.map(function (v, k4) { return [X(k4 + 0.5, n), Y2(v)]; });
      poly(s, pts, P.indigo, 2);
      text(s, 'Sₙ = ' + fmt(S, 4) + '  ·  r = ' + fmt(r, 2), 14, 22, P.accent, 11, 'left', 700);
      text(s, Math.abs(r) < 1 ? 'converges' : 'diverges', 14, 40, Math.abs(r) < 1 ? P.ok : P.rose, 10, 'left', 600);
    },
    metrics: function (s) {
      var p = s.p, n = clamp(Math.round(p.n), 1, 30), r = p.r, mode = s.cfg.mode || 'geometric';
      if (mode === 'taylor') {
        var x0 = clamp(p.x, -3, 3), terms = clamp(Math.round(n), 1, 15);
        var sum = 0;
        for (var k = 0; k < terms; k++) sum += Math.pow(-1, k) * Math.pow(x0, 2 * k + 1) / factorial(2 * k + 1);
        return [
          metric('Polynomial value', fmt(sum, 4)),
          metric('sin(x)', fmt(Math.sin(x0), 4)),
          metric('Error', fmt(Math.abs(sum - Math.sin(x0)), 4)),
          metric('Terms', terms + '')
        ];
      }
      var a0 = clamp(p.x, 0.1, 5), S = 0;
      for (var k2 = 1; k2 <= n; k2++) S += a0 * Math.pow(r, k2 - 1);
      return [
        metric('Partial sum', fmt(S, 3)),
        metric('Limit', Math.abs(r) < 1 ? fmt(a0 / (1 - r), 3) : '—'),
        metric('Ratio r', fmt(r, 2)),
        metric('Terms', n + '')
      ];
    }
  };

  /* ================================ CHEM ================================ */
  ENGINES.chem = {
    defaults: { concentration: 0.1, temperature: 25, volume: 25, rate: 1 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var w = s.w, h = s.h, P = PALETTE, p = s.p;
      var mode = s.cfg.mode || 'titration';
      var Cb = clamp(p.concentration, 0.005, 2);
      var T = clamp(p.temperature, 0, 100);
      var Va = clamp(p.volume, 5, 100);
      var rate = clamp(p.rate, 0.1, 5);
      var pKw = 14.0 - 0.03 * (T - 25);
      grid(s, 38);
      var ox = 56, oy = h - 46, pw = w - 84, ph = h - 92;
      line(s, ox, oy, ox + pw, oy, P.muted, 1.2);
      line(s, ox, oy, ox, oy - ph, P.muted, 1.2);
      if (mode === 'kinetics') {
        var A0 = Cb, TMAX = 10;
        var kT = 1 + 0.04 * (T - 25);
        var k1 = rate * kT, k0 = A0 / 8 * kT, k2 = rate / Math.max(A0, 1e-6) * kT;
        var X = function (t) { return ox + t / TMAX * pw; };
        var Y = function (c) { return oy - clamp(c / (A0 * 1.15), 0, 1.1) * ph; };
        text(s, 'time (min)', ox + pw, oy + 16, P.muted, 10, 'right');
        text(s, '[A] (M)', ox - 8, oy - ph - 4, P.muted, 10, 'right');
        var curves = [
          { name: 'zero order', color: P.sky, fn: function (t) { return Math.max(0, A0 - k0 * t); } },
          { name: 'first order', color: P.accent, fn: function (t) { return A0 * Math.exp(-k1 * t); } },
          { name: 'second order', color: P.amber, fn: function (t) { return A0 / (1 + A0 * k2 * t); } }
        ];
        curves.forEach(function (c) {
          var pts = [];
          for (var i = 0; i <= 80; i++) { var t = TMAX * i / 80; pts.push([X(t), Y(c.fn(t))]); }
          poly(s, pts, c.color, 2.2);
        });
        var tn = (s.t * 1.2) % TMAX;
        curves.forEach(function (c) { dot(s, X(tn), Y(c.fn(tn)), 4, c.color, true); });
        curves.forEach(function (c, i) {
          var lx = ox + 12 + i * 118;
          line(s, lx, oy - ph + 12, lx + 18, oy - ph + 12, c.color, 2.4);
          text(s, c.name, lx + 22, oy - ph + 12, P.muted, 10, 'left');
        });
      } else {
        var Ca = 0.1, Veq = Ca * Va / Cb;
        var xmax = Math.max(50, Veq * 1.25);
        var X2 = function (v) { return ox + v / xmax * pw; };
        var Y2 = function (phv) { return oy - clamp(phv / 14, 0, 1) * ph; };
        text(s, 'titrant (mL NaOH)', ox + pw, oy + 16, P.muted, 10, 'right');
        text(s, 'pH', ox - 8, oy - ph - 4, P.muted, 10, 'right');
        var phOf = function (V) {
          if (Math.abs(V - Veq) < 0.02) return pKw / 2;
          if (V < Veq) return -Math.log10(Math.max(1e-12, (Ca * Va - Cb * V) / (Va + V)));
          return pKw + Math.log10(Math.max(1e-12, (Cb * V - Ca * Va) / (Va + V)));
        };
        var pts2 = [];
        for (var j = 0; j <= 140; j++) { var Vv = xmax * j / 140; pts2.push([X2(Vv), Y2(phOf(Vv))]); }
        poly(s, pts2, P.accent, 2.4);
        if (Veq <= xmax) {
          line(s, X2(Veq), oy, X2(Veq), oy - ph, P.rose, 1.2, [4, 4]);
          text(s, 'eq ' + fmt(Veq, 1) + ' mL', clamp(X2(Veq) + 6, 8, w - 90), oy - ph + 12, P.rose, 10, 'left');
          dot(s, X2(Veq), Y2(pKw / 2), 4.5, P.rose, true);
        }
        var Vn = (s.t * rate * 3) % (xmax * 1.02);
        dot(s, X2(Vn), Y2(phOf(Vn)), 5.5, P.indigo, true);
        text(s, 'pH ' + fmt(phOf(Vn), 2), clamp(X2(Vn) + 10, 8, w - 80), Y2(phOf(Vn)) - 12, P.indigo, 11, 'left', 700);
      }
    },
    metrics: function (s) {
      var p = s.p, mode = s.cfg.mode || 'titration';
      var Cb = clamp(p.concentration, 0.005, 2), T = clamp(p.temperature, 0, 100);
      var Va = clamp(p.volume, 5, 100), rate = clamp(p.rate, 0.1, 5);
      if (mode === 'kinetics') {
        var k1 = rate * (1 + 0.04 * (T - 25));
        return [
          metric('First-order k', fmt(k1, 3) + ' /min'),
          metric('Half-life', fmt(Math.LN2 / Math.max(k1, 1e-6), 2) + ' min'),
          metric('Total amount', fmt(Cb * Va, 2) + ' mmol'),
          metric('Temperature', fmt(T, 0) + ' °C')
        ];
      }
      var Veq = 0.1 * Va / Cb;
      return [
        metric('Equivalence', fmt(Veq, 1) + ' mL'),
        metric('Analyte', fmt(0.1 * Va, 1) + ' mmol HCl'),
        metric('pKw', fmt(14.0 - 0.03 * (T - 25), 2)),
        metric('Titrant', fmt(Cb, 3) + ' M NaOH')
      ];
    }
  };

  /* ================================ BIO ================================= */
  ENGINES.bio = {
    defaults: { growthRate: 0.5, capacity: 1000, initial: 50, predation: 0.02 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var w = s.w, h = s.h, P = PALETTE, p = s.p;
      var mode = s.cfg.mode || 'logistic';
      var r = clamp(p.growthRate, 0.01, 2), K = clamp(p.capacity, 50, 10000);
      var N0 = clamp(p.initial, 1, K), b = clamp(p.predation, 0, 0.2);
      grid(s, 38);
      var ox = 58, oy = h - 46, pw = w - 88, ph = h - 92;
      line(s, ox, oy, ox + pw, oy, P.muted, 1.2);
      line(s, ox, oy, ox, oy - ph, P.muted, 1.2);
      text(s, 'time', ox + pw, oy + 16, P.muted, 10, 'right');
      if (mode === 'logistic') {
        var TMAX = 30, A = (K - N0) / Math.max(N0, 1e-6);
        var N = function (t) { return K / (1 + A * Math.exp(-r * t)); };
        var X = function (t) { return ox + t / TMAX * pw; };
        var Y = function (v) { return oy - clamp(v / (K * 1.15), 0, 1.1) * ph; };
        line(s, ox, Y(K), ox + pw, Y(K), P.rose, 1.2, [5, 4]);
        text(s, 'carrying capacity K', ox + pw - 4, Y(K) - 9, P.rose, 10, 'right');
        var pts = [];
        for (var i = 0; i <= 100; i++) { var t = TMAX * i / 100; pts.push([X(t), Y(N(t))]); }
        poly(s, pts, P.accent, 2.4);
        var tn = (s.t * 1.5) % TMAX;
        dot(s, X(tn), Y(N(tn)), 5.5, P.accent, true);
        text(s, 'N = ' + fmt(N(tn), 0), clamp(X(tn) + 10, 8, w - 90), Y(N(tn)) - 12, P.ink, 11, 'left', 700);
      } else if (mode === 'predator') {
        var T2 = 60, dt = 0.1, m = 0.4, e = 0.12;
        var xs = [N0], ys = [Math.max(4, N0 * 0.12)], yMax = 1;
        for (var k = 0; k * dt < T2; k++) {
          var x = xs[xs.length - 1], y = ys[ys.length - 1];
          xs.push(Math.max(0, x + (r * x * (1 - x / K) - b * x * y) * dt));
          ys.push(Math.max(0, y + (-m * y + e * b * x * y) * dt));
          yMax = Math.max(yMax, ys[ys.length - 1]);
        }
        var X2 = function (t) { return ox + t / T2 * pw; };
        var Yx = function (v) { return oy - clamp(v / (K * 1.1), 0, 1.05) * ph; };
        var Yy = function (v) { return oy - clamp(v / (yMax * 1.1), 0, 1.05) * ph; };
        var px = [], py = [];
        for (var j = 0; j < xs.length; j += 4) { px.push([X2(j * dt), Yx(xs[j])]); py.push([X2(j * dt), Yy(ys[j])]); }
        poly(s, px, P.accent, 2.2);
        poly(s, py, P.rose, 2.2);
        var tn2 = (s.t * 2.5) % T2, id = clamp(Math.round(tn2 / dt), 0, xs.length - 1);
        dot(s, X2(tn2), Yx(xs[id]), 4.5, P.accent, true);
        dot(s, X2(tn2), Yy(ys[id]), 4.5, P.rose, true);
        text(s, 'prey ' + fmt(xs[id], 0), ox + 10, oy - ph + 12, P.accent, 11, 'left', 700);
        text(s, 'predators ' + fmt(ys[id], 0), ox + 10, oy - ph + 28, P.rose, 11, 'left', 700);
      } else {
        var N = K, I0 = clamp(N0, 1, N * 0.5), beta = r, gamma = 0.15, T3 = 100, dt3 = 0.2;
        var S = N - I0, I = I0, R = 0, iMax = I0;
        var sCurve = [[0, S]], iCurve = [[0, I]], rCurve = [[0, R]];
        for (var t3 = dt3; t3 <= T3; t3 += dt3) {
          var inf = beta * S * I / N, rec = gamma * I;
          S -= inf * dt3; I += (inf - rec) * dt3; R += rec * dt3;
          iMax = Math.max(iMax, I);
          sCurve.push([t3, S]); iCurve.push([t3, I]); rCurve.push([t3, R]);
        }
        var X3 = function (t) { return ox + t / T3 * pw; };
        var Y3 = function (v) { return oy - clamp(v / N, 0, 1) * ph; };
        var toPts = function (c) { return c.filter(function (_, q) { return q % 4 === 0; }).map(function (pt) { return [X3(pt[0]), Y3(pt[1])]; }); };
        poly(s, toPts(sCurve), P.sky, 2.2);
        poly(s, toPts(iCurve), P.rose, 2.4);
        poly(s, toPts(rCurve), P.ok, 2.2);
        var tn3 = (s.t * 4) % T3, iq = clamp(Math.round(tn3 / dt3), 0, iCurve.length - 1);
        dot(s, X3(tn3), Y3(iCurve[iq][1]), 5, P.rose, true);
        text(s, 'S', ox + pw - 8, Y3(sCurve[sCurve.length - 1][1]) - 8, P.sky, 11, 'right', 700);
        text(s, 'I', ox + pw - 8, Y3(iCurve[iCurve.length - 1][1]) - 8, P.rose, 11, 'right', 700);
        text(s, 'R', ox + pw - 8, Y3(rCurve[rCurve.length - 1][1]) - 8, P.ok, 11, 'right', 700);
      }
    },
    metrics: function (s) {
      var p = s.p, mode = s.cfg.mode || 'logistic';
      var r = clamp(p.growthRate, 0.01, 2), K = clamp(p.capacity, 50, 10000);
      var N0 = clamp(p.initial, 1, K);
      if (mode === 'predator') {
        return [
          metric('Prey growth r', fmt(r, 2)),
          metric('Predation rate', fmt(clamp(p.predation, 0, 0.2), 3)),
          metric('Prey capacity', fmt(K, 0)),
          metric('Initial prey', fmt(N0, 0))
        ];
      }
      if (mode === 'epidemic') {
        return [
          metric('R0', fmt(r / 0.15, 2)),
          metric('Population', fmt(K, 0)),
          metric('Initial cases', fmt(Math.min(N0, K * 0.5), 0)),
          metric('Recovery rate', '0.15 /day')
        ];
      }
      return [
        metric('Growth rate', fmt(r, 2) + ' /t'),
        metric('Capacity K', fmt(K, 0)),
        metric('Doubling (early)', fmt(Math.LN2 / r, 1) + ' t'),
        metric('Initial N', fmt(N0, 0))
      ];
    }
  };

  /* ================================ CS ================================== */
  ENGINES.cs = {
    defaults: { n: 16, speed: 5, a: 1, b: 0 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var w = s.w, h = s.h, P = PALETTE, p = s.p;
      var mode = s.cfg.mode || 'sorting';
      var n = clamp(Math.round(p.n), 4, 32);
      var speed = clamp(p.speed, 1, 10);
      grid(s, 38);
      var ox = 46, oy = h - 46, pw = w - 76, ph = h - 100;
      if (mode === 'gates') {
        var A = p.a >= 0.5 ? 1 : 0, B = p.b >= 0.5 ? 1 : 0;
        var gates = [
          { name: 'AND', out: A & B }, { name: 'OR', out: A | B }, { name: 'XOR', out: A ^ B },
          { name: 'NAND', out: (A & B) ^ 1 }, { name: 'NOR', out: (A | B) ^ 1 }
        ];
        text(s, 'A = ' + A + '    B = ' + B, ox, 34, P.ink, 13, 'left', 700);
        gates.forEach(function (g, i) {
          var y = 66 + i * Math.min(64, (h - 130) / 5);
          rect(s, ox, y, pw, 46, P.panel, P.line, 1, 8);
          text(s, g.name, ox + 14, y + 23, P.ink, 13, 'left', 700);
          text(s, A + ' , ' + B + '  →  ' + g.out, ox + 110, y + 23, P.muted, 12, 'left');
          circle(s, ox + pw - 30, y + 23, 10, g.out ? P.ok : P.bad);
          dot(s, ox + pw - 30, y + 23, 5, g.out ? P.ok : P.bad, !!g.out);
        });
      } else if (mode === 'search') {
        var seed = 7, arr = [];
        for (var i = 0; i < n; i++) { seed = (seed * 1103515245 + 12345) % 2147483648; arr.push(5 + seed % 90); }
        arr.sort(function (x, y) { return x - y; });
        var target = Math.round((n - 1) * 0.7), tv = arr[target];
        var lin = [], lo = 0, hi = n - 1, bin = [];
        for (var l = 0; l <= target; l++) lin.push(l);
        while (lo <= hi) { var mid = (lo + hi) >> 1; bin.push(mid); if (mid === target) break; if (mid < target) lo = mid + 1; else hi = mid - 1; }
        var steps = Math.max(lin.length, bin.length);
        var step = Math.floor(s.t * speed) % (steps + 12);
        var bw = pw / n;
        for (var b2 = 0; b2 < n; b2++) {
          var bh = arr[b2] / 100 * ph;
          var col = P.line;
          if (b2 === lin[Math.min(step, lin.length - 1)]) col = P.sky;
          if (b2 === bin[Math.min(step, bin.length - 1)]) col = (b2 === lin[Math.min(step, lin.length - 1)]) ? P.violet : P.amber;
          if (step >= steps && b2 === target) col = P.ok;
          rect(s, ox + b2 * bw + 1, oy - bh, bw - 2, bh, col, null, 0, 2);
        }
        line(s, ox, oy, ox + pw, oy, P.muted, 1.2);
        text(s, 'target ' + tv, ox + target * bw + bw / 2, oy + 15, P.ok, 11, 'center', 700);
        text(s, 'linear scans →  binary halves →', ox + 6, 30, P.muted, 11, 'left');
        text(s, 'linear probes: ' + lin.length + '   binary probes: ' + bin.length, ox + 6, 48, P.ink, 11, 'left', 700);
      } else {
        var st = s.state;
        if (!st.snaps || st.sn !== n) {
          var sd = 7, base = [];
          for (var k = 0; k < n; k++) { sd = (sd * 1103515245 + 12345) % 2147483648; base.push(5 + sd % 90); }
          var arr2 = base.slice(), snaps = [{ arr: base.slice(), i: -1, j: -1, pass: 0 }], swaps = 0;
          for (var ps = 0; ps < n - 1; ps++) {
            for (var q = 0; q < n - 1 - ps; q++) {
              if (arr2[q] > arr2[q + 1]) { var tmp = arr2[q]; arr2[q] = arr2[q + 1]; arr2[q + 1] = tmp; swaps++; }
              snaps.push({ arr: arr2.slice(), i: q, j: q + 1, pass: ps });
            }
          }
          st.snaps = snaps; st.sn = n; st.swaps = swaps;
        }
        var fr = Math.floor(s.t * speed * 2) % (st.snaps.length + 20);
        var cur = st.snaps[Math.min(fr, st.snaps.length - 1)];
        var bw2 = pw / n;
        for (var b3 = 0; b3 < n; b3++) {
          var bh2 = cur.arr[b3] / 100 * ph;
          var c = P.indigo;
          if (b3 >= n - 1 - cur.pass && cur.pass > 0) c = P.ok;
          if (b3 === cur.i || b3 === cur.j) c = P.rose;
          rect(s, ox + b3 * bw2 + 1, oy - bh2, bw2 - 2, bh2, c, null, 0, 2);
        }
        line(s, ox, oy, ox + pw, oy, P.muted, 1.2);
        text(s, 'bubble sort: comparing pair in red, sorted tail in green', ox + 6, 30, P.muted, 11, 'left');
        text(s, 'step ' + Math.min(fr + 1, st.snaps.length) + ' / ' + st.snaps.length, ox + 6, 48, P.ink, 11, 'left', 700);
      }
    },
    metrics: function (s) {
      var p = s.p, mode = s.cfg.mode || 'sorting';
      var n = clamp(Math.round(p.n), 4, 32);
      if (mode === 'gates') {
        var A = p.a >= 0.5 ? 1 : 0, B = p.b >= 0.5 ? 1 : 0;
        return [metric('AND', '' + (A & B)), metric('OR', '' + (A | B)), metric('XOR', '' + (A ^ B)), metric('Inputs', A + ', ' + B)];
      }
      if (mode === 'search') {
        return [
          metric('Array size', '' + n),
          metric('Linear worst case', '' + n),
          metric('Binary worst case', '' + Math.ceil(Math.log2(n + 1))),
          metric('Target rank', Math.round((n - 1) * 0.7 + 1) + ' / ' + n)
        ];
      }
      return [
        metric('Array size', '' + n),
        metric('Comparisons', '' + (n * (n - 1) / 2)),
        metric('Total swaps', '' + ((s.state && s.state.swaps) || 0)),
        metric('Complexity', 'O(n²)')
      ];
    }
  };

  /* ============================== TIMELINE ============================== */
  ENGINES.timeline = {
    defaults: { year: 1900, span: 100, zoom: 1 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var w = s.w, h = s.h, P = PALETTE, p = s.p;
      var cursor = p.year, span = clamp(p.span, 5, 3000);
      var zoom = clamp(p.zoom, 0.5, 8);
      var evts = (s.cfg.events || []).filter(function (e) { return e && isFinite(e.y); });
      if (!evts.length) {
        evts = [];
        for (var c = 1500; c <= 2000; c += 100) evts.push({ y: c, label: '' + c });
      }
      evts = evts.slice().sort(function (a, b) { return a.y - b.y; });
      var half = Math.max(1, span / (2 * zoom));
      var lo = cursor - half, hi = cursor + half;
      var ox = 46, midY = Math.round(h * 0.52), pw = w - 92;
      var X = function (y) { return ox + (y - lo) / (hi - lo) * pw; };
      grid(s, 38);
      line(s, ox - 10, midY, ox + pw + 10, midY, P.muted, 2);
      var stepY = Math.pow(10, Math.floor(Math.log10((hi - lo) / 5)));
      var mults = [1, 2, 2.5, 5, 10];
      for (var m = 0; m < mults.length; m++) {
        if ((hi - lo) / (stepY * mults[m]) <= 7) { stepY *= mults[m]; break; }
      }
      for (var ty = Math.ceil(lo / stepY) * stepY; ty <= hi; ty += stepY) {
        line(s, X(ty), midY - 5, X(ty), midY + 5, P.muted, 1.2);
        text(s, '' + Math.round(ty), X(ty), midY + 20, P.muted, 10, 'center');
      }
      var shown = 0, nearest = null, nearestD = 1e18;
      evts.forEach(function (e2, i) {
        var d = Math.abs(e2.y - cursor);
        if (d < nearestD) { nearestD = d; nearest = e2; }
        if (e2.y < lo || e2.y > hi) return;
        shown++;
        var up = i % 2 === 0;
        var ex = X(e2.y), ey = up ? midY - 58 : midY + 58;
        line(s, ex, midY, ex, ey, P.accent, 1.4);
        dot(s, ex, midY, d < half / 8 ? 6 : 4, d < half / 8 ? P.rose : P.accent, d < half / 8);
        text(s, trimLabel(e2.label || ('' + Math.round(e2.y)), 26), clamp(ex, 70, w - 70), up ? ey - 12 : ey + 12, P.ink, 11, 'center', 700);
        text(s, '' + Math.round(e2.y), clamp(ex, 70, w - 70), up ? ey + 3 : ey - 3, P.muted, 10, 'center');
      });
      line(s, X(cursor), 26, X(cursor), h - 26, P.rose, 1.6, [5, 4]);
      text(s, '◀ ' + Math.round(cursor) + ' ▶', clamp(X(cursor), 80, w - 80), 18, P.rose, 11, 'center', 700);
      if (nearest) {
        text(s, 'nearest: ' + trimLabel(nearest.label || '', 34) + ' (' + Math.round(nearest.y) + ')',
          w / 2, h - 16, P.muted, 11, 'center');
      }
      s.state.shown = shown; s.state.nearest = nearest;
    },
    metrics: function (s) {
      var p = s.p;
      var evts = (s.cfg.events || []).length;
      var st = s.state || {};
      return [
        metric('Cursor', '' + Math.round(p.year)),
        metric('Events in view', '' + (st.shown || 0) + ' / ' + evts),
        metric('Nearest', st.nearest ? Math.round(st.nearest.y) + '' : '—'),
        metric('Zoom', fmt(clamp(p.zoom, 0.5, 8), 1) + '×')
      ];
    }
  };

  /* ================================ EARTH =============================== */
  ENGINES.earth = {
    defaults: { latitude: 40, tilt: 23.4, day: 172, co2: 420 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var w = s.w, h = s.h, P = PALETTE, p = s.p;
      var mode = s.cfg.mode || 'seasons';
      var lat = clamp(p.latitude, -66, 66), tilt = clamp(p.tilt, 0, 45);
      var day = clamp(Math.round(p.day), 1, 365), co2 = clamp(p.co2, 280, 800);
      grid(s, 38);
      var ox = 56, oy = h - 46, pw = w - 84, ph = h - 96;
      line(s, ox, oy, ox + pw, oy, P.muted, 1.2);
      line(s, ox, oy, ox, oy - ph, P.muted, 1.2);
      if (mode === 'climate') {
        var S = 1.5;
        var dT = function (c) { return S * Math.log(c / 280) / Math.LN2; };
        var X = function (c) { return ox + (c - 280) / (800 - 280) * pw; };
        var Y = function (t) { return oy - clamp(t / 2.5, 0, 1.05) * ph; };
        text(s, 'CO₂ (ppm)', ox + pw, oy + 16, P.muted, 10, 'right');
        text(s, 'ΔT (°C)', ox - 8, oy - ph - 4, P.muted, 10, 'right');
        [1, 1.5, 2].forEach(function (t) {
          line(s, ox, Y(t), ox + pw, Y(t), P.line, 1, [4, 4]);
          text(s, '+' + t + '°', ox + pw - 4, Y(t) - 8, P.muted, 10, 'right');
        });
        var pts = [];
        for (var i = 0; i <= 100; i++) { var c = 280 + (800 - 280) * i / 100; pts.push([X(c), Y(dT(c))]); }
        poly(s, pts, P.rose, 2.4);
        var zonal = dT(co2) * (1 + Math.abs(lat) / 90 * 1.5);
        dot(s, X(co2), Y(dT(co2)), 5.5, P.rose, true);
        text(s, '+' + fmt(dT(co2), 2) + ' °C global', clamp(X(co2) + 10, 8, w - 130), Y(dT(co2)) - 14, P.ink, 11, 'left', 700);
        text(s, 'zonal ≈ +' + fmt(zonal, 2) + ' °C at ' + fmt(lat, 0) + '°', clamp(X(co2) + 10, 8, w - 170), Y(dT(co2)) + 4, P.muted, 11, 'left');
      } else {
        var dec = function (d) { return -tilt * Math.cos(2 * Math.PI * (d + 10) / 365); };
        var hours = function (d) {
          var dd = dec(d) * Math.PI / 180, la = lat * Math.PI / 180;
          var cH = -Math.tan(la) * Math.tan(dd);
          if (cH <= -1) return 24;
          if (cH >= 1) return 0;
          return 2 * Math.acos(cH) * 180 / Math.PI / 15;
        };
        var X2 = function (d) { return ox + (d - 1) / 364 * pw; };
        var Y2 = function (hh) { return oy - clamp(hh / 24, 0, 1) * ph; };
        text(s, 'month', ox + pw, oy + 16, P.muted, 10, 'right');
        text(s, 'daylight (h)', ox - 8, oy - ph - 4, P.muted, 10, 'right');
        line(s, ox, Y2(12), ox + pw, Y2(12), P.line, 1, [4, 4]);
        var months = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
        for (var m2 = 0; m2 < 12; m2++) {
          var dx = ox + (m2 + 0.5) / 12 * pw;
          text(s, months[m2], dx, oy + 15, P.muted, 9, 'center');
        }
        var pts2 = [];
        for (var d2 = 1; d2 <= 365; d2 += 2) pts2.push([X2(d2), Y2(hours(d2))]);
        poly(s, pts2, P.amber, 2.4);
        dot(s, X2(day), Y2(hours(day)), 5.5, P.amber, true);
        text(s, fmt(hours(day), 1) + ' h of daylight', clamp(X2(day) + 10, 8, w - 140), Y2(hours(day)) - 12, P.ink, 11, 'left', 700);
        text(s, 'declination ' + fmt(dec(day), 1) + '°', clamp(X2(day) + 10, 8, w - 140), Y2(hours(day)) + 5, P.muted, 11, 'left');
      }
    },
    metrics: function (s) {
      var p = s.p, mode = s.cfg.mode || 'seasons';
      var lat = clamp(p.latitude, -66, 66), tilt = clamp(p.tilt, 0, 45);
      var day = clamp(Math.round(p.day), 1, 365), co2 = clamp(p.co2, 280, 800);
      if (mode === 'climate') {
        var g = 1.5 * Math.log(co2 / 280) / Math.LN2;
        return [
          metric('Global ΔT', '+' + fmt(g, 2) + ' °C'),
          metric('Zonal ΔT', '+' + fmt(g * (1 + Math.abs(lat) / 90 * 1.5), 2) + ' °C'),
          metric('CO₂', fmt(co2, 0) + ' ppm'),
          metric('Latitude', fmt(lat, 0) + '°')
        ];
      }
      var dd = -tilt * Math.cos(2 * Math.PI * (day + 10) / 365) * Math.PI / 180;
      var cH = -Math.tan(lat * Math.PI / 180) * Math.tan(dd);
      var hrs = cH <= -1 ? 24 : (cH >= 1 ? 0 : 2 * Math.acos(cH) * 180 / Math.PI / 15);
      return [
        metric('Daylight', fmt(hrs, 1) + ' h'),
        metric('Declination', fmt(dd * 180 / Math.PI, 1) + '°'),
        metric('Latitude', fmt(lat, 0) + '°'),
        metric('Axial tilt', fmt(tilt, 1) + '°')
      ];
    }
  };

  /* ================================ ECON ================================ */
  ENGINES.econ = {
    defaults: { supply: 50, demand: 50, rate: 5, years: 10 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var w = s.w, h = s.h, P = PALETTE, p = s.p;
      var mode = s.cfg.mode || 'supplydemand';
      grid(s, 38);
      var ox = 56, oy = h - 46, pw = w - 84, ph = h - 92;
      line(s, ox, oy, ox + pw, oy, P.muted, 1.2);
      line(s, ox, oy, ox, oy - ph, P.muted, 1.2);
      if (mode === 'growth') {
        var r = clamp(p.rate, 0, 20) / 100, yrs = clamp(Math.round(p.years), 1, 50), P0 = 1000;
        var FV = function (rr, t) { return P0 * Math.pow(1 + rr, t); };
        var top = FV(Math.max(r + 0.02, 0.001), yrs) * 1.1;
        var X = function (t) { return ox + t / yrs * pw; };
        var Y = function (v) { return oy - clamp(v / top, 0, 1.05) * ph; };
        text(s, 'years', ox + pw, oy + 16, P.muted, 10, 'right');
        text(s, 'value ($)', ox - 8, oy - ph - 4, P.muted, 10, 'right');
        [[Math.max(r - 0.02, 0), P.muted, '−2%'], [r, P.accent, null], [r + 0.02, P.sky, '+2%']].forEach(function (c) {
          var pts = [];
          for (var i = 0; i <= 60; i++) { var t = yrs * i / 60; pts.push([X(t), Y(FV(c[0], t))]); }
          poly(s, pts, c[1], c[2] ? 1.4 : 2.6, c[2] ? [4, 4] : null);
          if (c[2]) text(s, c[2], X(yrs) - 4, Y(FV(c[0], yrs)) - 8, c[1], 10, 'right');
        });
        var tn = (s.t * 1.5) % (yrs + 2);
        dot(s, X(Math.min(tn, yrs)), Y(FV(r, Math.min(tn, yrs))), 5, P.accent, true);
        text(s, '$' + fmt(FV(r, yrs), 0) + ' after ' + yrs + ' yr', ox + 10, oy - ph + 14, P.ink, 11, 'left', 700);
      } else {
        var Sd = (clamp(p.demand, 0, 100) - 50) * 0.15, Ss = (clamp(p.supply, 0, 100) - 50) * 0.1;
        var Pd = function (q) { return 22 - 0.18 * q + Sd; };
        var Ps = function (q) { return 2 + 0.12 * q - Ss; };
        var Qe = (20 + Sd + Ss) / 0.3, Pe = 22 - 0.18 * Qe + Sd;
        Qe = clamp(Qe, 0, 100); Pe = clamp(Pe, 0, 30);
        var X2 = function (q) { return ox + q / 100 * pw; };
        var Y2 = function (pr) { return oy - clamp(pr / 30, 0, 1.05) * ph; };
        text(s, 'quantity', ox + pw, oy + 16, P.muted, 10, 'right');
        text(s, 'price', ox - 8, oy - ph - 4, P.muted, 10, 'right');
        var pd = [], ps = [];
        for (var q = 0; q <= 100; q += 2) { pd.push([X2(q), Y2(Pd(q))]); ps.push([X2(q), Y2(Ps(q))]); }
        poly(s, pd, P.indigo, 2.4);
        poly(s, ps, P.amber, 2.4);
        text(s, 'demand', X2(6), Y2(Pd(6)) - 10, P.indigo, 11, 'left', 700);
        text(s, 'supply', X2(94), Y2(Ps(94)) - 10, P.amber, 11, 'right', 700);
        line(s, X2(Qe), oy, X2(Qe), Y2(Pe), P.muted, 1, [3, 4]);
        line(s, ox, Y2(Pe), X2(Qe), Y2(Pe), P.muted, 1, [3, 4]);
        var pulse = 4.5 + Math.sin(s.t * 3) * 1.2;
        dot(s, X2(Qe), Y2(Pe), pulse, P.rose, true);
        text(s, 'E (' + fmt(Qe, 0) + ', $' + fmt(Pe, 2) + ')', clamp(X2(Qe) + 10, 8, w - 120), Y2(Pe) - 12, P.ink, 11, 'left', 700);
      }
    },
    metrics: function (s) {
      var p = s.p, mode = s.cfg.mode || 'supplydemand';
      if (mode === 'growth') {
        var r = clamp(p.rate, 0, 20) / 100, yrs = clamp(Math.round(p.years), 1, 50);
        var fv = 1000 * Math.pow(1 + r, yrs);
        return [
          metric('Future value', '$' + fmt(fv, 0)),
          metric('Interest earned', '$' + fmt(fv - 1000, 0)),
          metric('Doubling time', r > 0 ? fmt(72 / (r * 100), 1) + ' yr' : '—'),
          metric('Rate', fmt(r * 100, 1) + '%')
        ];
      }
      var Sd = (clamp(p.demand, 0, 100) - 50) * 0.15, Ss = (clamp(p.supply, 0, 100) - 50) * 0.1;
      var Qe = clamp((20 + Sd + Ss) / 0.3, 0, 100), Pe = clamp(22 - 0.18 * Qe + Sd, 0, 30);
      return [
        metric('Eq. price', '$' + fmt(Pe, 2)),
        metric('Eq. quantity', fmt(Qe, 0)),
        metric('Demand shift', fmt(Sd, 1)),
        metric('Supply shift', fmt(Ss, 1))
      ];
    }
  };

  /* ================================ MATRIX ============================== */
  ENGINES.matrix = {
    defaults: { a: 1, b: 0.5, c: 0, d: 1 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var w = s.w, h = s.h, P = PALETTE, p = s.p;
      var a = p.a, b = p.b, c = p.c, d = p.d;
      var det = a * d - b * c;
      grid(s, 38);
      var cx = 56 + (w - 112) / 2, cy = 40 + (h - 120) / 2;
      var sc = Math.min((w - 112) / 5.4, (h - 120) / 5.4);
      var X = function (x) { return cx + x * sc; };
      var Y = function (y) { return cy - y * sc; };
      line(s, 40, cy, w - 40, cy, P.muted, 1.2);
      line(s, cx, 30, cx, h - 50, P.muted, 1.2);
      var T = function (x, y) { return [X(a * x + b * y), Y(c * x + d * y)]; };
      for (var g = -2; g <= 2; g++) {
        var h1 = T(g, -2.4), h2 = T(g, 2.4), v1 = T(-2.4, g), v2 = T(2.4, g);
        line(s, h1[0], h1[1], h2[0], h2[1], 'rgba(13,148,136,0.28)', 1);
        line(s, v1[0], v1[1], v2[0], v2[1], 'rgba(13,148,136,0.28)', 1);
      }
      var sq = [T(0, 0), T(1, 0), T(1, 1), T(0, 1)];
      fillPoly(s, sq, det >= 0 ? 'rgba(79,70,229,0.16)' : 'rgba(225,29,72,0.16)');
      poly(s, sq.concat([sq[0]]), det >= 0 ? P.indigo : P.rose, 2.4);
      rect(s, X(0) - 3, Y(1) - 3, 6, 6, P.muted, null, 0, 1);
      var e1 = T(1, 0), e2 = T(0, 1), o = T(0, 0);
      arrow(s, o[0], o[1], e1[0], e1[1], P.sky, 2.4, 8);
      arrow(s, o[0], o[1], e2[0], e2[1], P.amber, 2.4, 8);
      text(s, 'e₁→(' + fmt(a, 1) + ',' + fmt(c, 1) + ')', clamp(e1[0] + 8, 8, w - 120), e1[1] - 8, P.sky, 11, 'left', 700);
      text(s, 'e₂→(' + fmt(b, 1) + ',' + fmt(d, 1) + ')', clamp(e2[0] + 8, 8, w - 120), e2[1] + 14, P.amber, 11, 'left', 700);
      text(s, 'det = ' + fmt(det, 2), cx - (w - 112) / 2 + 8, 44, P.ink, 12, 'left', 700);
      text(s, det > 0.01 ? 'preserves orientation' : (det < -0.01 ? 'reverses orientation' : 'collapses space'),
        cx - (w - 112) / 2 + 8, 60, P.muted, 11, 'left');
    },
    metrics: function (s) {
      var p = s.p, det = p.a * p.d - p.b * p.c;
      return [
        metric('Determinant', fmt(det, 2)),
        metric('Area scale', fmt(Math.abs(det), 2) + '×'),
        metric('Trace', fmt(p.a + p.d, 2)),
        metric('Orientation', det > 0.01 ? 'preserved' : (det < -0.01 ? 'reversed' : 'collapsed'))
      ];
    }
  };

  /* ================================= ART ================================ */
  ENGINES.art = {
    defaults: { hue: 160, saturation: 70, light: 50, mix: 50 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var w = s.w, h = s.h, P = PALETTE, p = s.p;
      var mode = s.cfg.mode || 'color';
      var H = ((Math.round(p.hue) % 360) + 360) % 360;
      var S = clamp(p.saturation, 0, 100), L = clamp(p.light, 0, 100);
      var mix = clamp(p.mix, 0, 100) / 100;
      var hsl = function (hh, ss, ll) { return 'hsl(' + ((((Math.round(hh) % 360) + 360) % 360)) + ',' + clamp(Math.round(ss), 0, 100) + '%,' + clamp(Math.round(ll), 0, 100) + '%)'; };
      var hex = function (hh, ss, ll) {
        ss /= 100; ll /= 100;
        var k = function (n2) { return (n2 + hh / 30) % 12; };
        var a2 = ss * Math.min(ll, 1 - ll);
        var f = function (n2) { return ll - a2 * Math.max(-1, Math.min(k(n2) - 3, 9 - k(n2), 1)); };
        var to = function (x) { var v2 = Math.round(255 * x).toString(16); return v2.length < 2 ? '0' + v2 : v2; };
        return '#' + to(f(0)) + to(f(8)) + to(f(4));
      };
      grid(s, 38);
      var ox = 46, pw = w - 92;
      if (mode === 'gradient') {
        var H2 = (H + 120) % 360;
        var gy = 70, gh = 90;
        for (var i = 0; i <= 60; i++) {
          var t = i / 60;
          var hh = H + (H2 - H + 360) % 360 * t * (t <= 1 ? 1 : 1);
          hh = H + (((H2 - H + 360) % 360 + 360) % 360 > 180 ? -((360 - ((H2 - H + 360) % 360)) * t) : (((H2 - H + 360) % 360) * t));
          rect(s, ox + t * pw, gy, pw / 60 + 1, gh, hsl(hh, S, L), null, 0, 0);
        }
        rect(s, ox, gy, pw, gh, null, P.line, 1, 6);
        var mx = ox + mix * pw;
        line(s, mx, gy - 8, mx, gy + gh + 8, P.ink, 2);
        dot(s, mx, gy + gh / 2, 7, '#ffffff', false);
        circle(s, mx, gy + gh / 2, 7, P.ink);
        var mh = H + ((((H2 - H + 360) % 360 + 360) % 360 > 180) ? -(360 - ((H2 - H + 360) % 360)) * mix : (((H2 - H + 360) % 360)) * mix);
        text(s, 'mix ' + Math.round(mix * 100) + '% → ' + hex(mh, S, L), clamp(mx, 90, w - 90), gy + gh + 26, P.ink, 12, 'center', 700);
        text(s, hex(H, S, L), ox + 4, gy + gh / 2, '#ffffff', 11, 'left', 700);
        text(s, hex(H2, S, L), ox + pw - 4, gy + gh / 2, '#ffffff', 11, 'right', 700);
      } else {
        var sw = Math.min(200, pw * 0.32), sy = 46, sh = h - 170;
        rect(s, ox, sy, sw, sh, hsl(H, S, L), P.line, 1, 10);
        text(s, hex(H, S, L), ox + sw / 2, sy + sh + 20, P.ink, 12, 'center', 700);
        var harm = [
          { name: 'complement', h: H + 180 }, { name: 'analog −30', h: H - 30 },
          { name: 'analog +30', h: H + 30 }, { name: 'triadic', h: H + 120 }
        ];
        var bx = ox + sw + 26, bw = (pw - sw - 26 - 3 * 12) / 4;
        harm.forEach(function (hh2, i) {
          var x = bx + i * (bw + 12);
          rect(s, x, sy, bw, sh, hsl(hh2.h, S, L), P.line, 1, 10);
          text(s, hh2.name, x + bw / 2, sy + sh + 20, P.muted, 10, 'center');
        });
      }
    },
    metrics: function (s) {
      var p = s.p, mode = s.cfg.mode || 'color';
      var H = ((Math.round(p.hue) % 360) + 360) % 360;
      var S = clamp(p.saturation, 0, 100), L = clamp(p.light, 0, 100);
      var hex = function (hh, ss, ll) {
        ss /= 100; ll /= 100;
        var k = function (n2) { return (n2 + hh / 30) % 12; };
        var a2 = ss * Math.min(ll, 1 - ll);
        var f = function (n2) { return ll - a2 * Math.max(-1, Math.min(k(n2) - 3, 9 - k(n2), 1)); };
        var to = function (x) { var v2 = Math.round(255 * x).toString(16); return v2.length < 2 ? '0' + v2 : v2; };
        return '#' + to(f(0)) + to(f(8)) + to(f(4));
      };
      if (mode === 'gradient') {
        var H2 = (H + 120) % 360, mix = clamp(p.mix, 0, 100) / 100;
        var span = ((H2 - H + 360) % 360); if (span > 180) span -= 360;
        return [
          metric('From', hex(H, S, L)), metric('To', hex(H2, S, L)),
          metric('Mixed', hex(H + span * mix, S, L)), metric('Mix', Math.round(mix * 100) + '%')
        ];
      }
      return [
        metric('Base', hex(H, S, L)),
        metric('Complement', hex(H + 180, S, L)),
        metric('HSL', H + '°, ' + S + '%, ' + L + '%'),
        metric('Mode', 'harmonies')
      ];
    }
  };

  /* ================================ TEXT ================================ */
  ENGINES.text = {
    defaults: { topN: 10, minLen: 4, chapter: 1, sort: 0 },
    reset: function (s) { s.state = {}; },
    draw: function (s) {
      var w = s.w, h = s.h, P = PALETTE, p = s.p;
      var topN = clamp(Math.round(p.topN), 3, 20);
      var minLen = clamp(Math.round(p.minLen), 1, 12);
      var chIdx = clamp(Math.round(p.chapter), 1, 12) - 1;
      var alpha = p.sort >= 0.5;
      var data = s.cfg.words || [];
      if (s.cfg.chapters && s.cfg.chapters[chIdx]) data = s.cfg.chapters[chIdx];
      if (!data.length) {
        data = [
          { w: 'light', n: 42 }, { w: 'time', n: 38 }, { w: 'world', n: 31 },
          { w: 'story', n: 27 }, { w: 'night', n: 22 }, { w: 'heart', n: 19 },
          { w: 'journey', n: 15 }, { w: 'shadow', n: 12 }, { w: 'voice', n: 9 }, { w: 'dream', n: 7 }
        ];
      }
      var rows = data.filter(function (r) { return r && r.w && String(r.w).length >= minLen; });
      rows = rows.slice().sort(function (a, b) { return alpha ? String(a.w).localeCompare(String(b.w)) : (b.n - a.n); });
      rows = rows.slice(0, topN);
      var maxN = 1;
      rows.forEach(function (r) { maxN = Math.max(maxN, r.n || 0); });
      grid(s, 38);
      var ox = 150, pw = w - 190, top = 34, rh = Math.min(30, (h - 90) / Math.max(rows.length, 1));
      text(s, alpha ? 'alphabetical' : 'most frequent first', w - 46, 20, P.muted, 10, 'right');
      if (!rows.length) {
        text(s, 'no words pass the filter — lower the minimum length', w / 2, h / 2, P.muted, 12, 'center');
        return;
      }
      rows.forEach(function (r, i) {
        var y = top + i * rh;
        var bw = clamp((r.n || 0) / maxN, 0, 1) * pw;
        if (i === 0) bw *= 1 + 0.02 * Math.sin(s.t * 2.5);
        text(s, trimLabel(String(r.w), 20), ox - 10, y + rh / 2, P.ink, 12, 'right', 700);
        rect(s, ox, y + 3, Math.max(2, bw), rh - 8, i % 2 ? P.indigo : P.accent, null, 0, 4);
        text(s, '' + (r.n || 0), ox + Math.max(2, bw) + 8, y + rh / 2, P.muted, 11, 'left');
      });
    },
    metrics: function (s) {
      var p = s.p;
      var chIdx = clamp(Math.round(p.chapter), 1, 12) - 1;
      var data = s.cfg.words || [];
      if (s.cfg.chapters && s.cfg.chapters[chIdx]) data = s.cfg.chapters[chIdx];
      var total = 0, top = null;
      data.forEach(function (r) {
        if (!r || !r.w) return;
        total += (r.n || 0);
        if (!top || (r.n || 0) > top.n) top = { w: r.w, n: r.n || 0 };
      });
      return [
        metric('Distinct words', '' + data.length),
        metric('Total tokens', '' + total),
        metric('Top word', top ? trimLabel(String(top.w), 16) + ' (' + top.n + ')' : '—'),
        metric('Min length', '' + clamp(Math.round(p.minLen), 1, 12))
      ];
    }
  };

  function factorial(n) {
    var r = 1;
    for (var i = 2; i <= n; i++) r *= i;
    return r;
  }

  /* =====================================================================
     Simulator UI
     ===================================================================== */
  var sims = [];
  var DATA = null;
  try {
    DATA = JSON.parse(document.getElementById('lesson-data').textContent);
  } catch (e) { DATA = null; }
  var CONTENT = DATA && DATA.content ? DATA.content : null;
  var QUIZ = (DATA && DATA.quiz) || [];
  var META = (DATA && DATA.meta) || {};

  function Sim(mount, spec, mini) {
    this.mount = mount;
    this.spec = spec || {};
    this.mini = !!mini;
    this.type = ENGINES[this.spec.type] ? this.spec.type : 'graph';
    this.engine = ENGINES[this.type];
    this.cfg = this.spec.config || {};
    this.p = {};
    var defaults = this.engine.defaults || {};
    for (var k in defaults) if (Object.prototype.hasOwnProperty.call(defaults, k)) this.p[k] = defaults[k];
    (this.spec.sliders || []).forEach(function (sl) {
      if (sl && sl.key && isNum(Number(sl.value))) this.p[sl.key] = Number(sl.value);
    }, this);
    this.sliders = (this.spec.sliders || []).filter(function (sl) { return sl && sl.key && this.p.hasOwnProperty(sl.key); }, this);
    this.t = 0;
    this.speed = 1;
    this.paused = false;
    this.visible = false;
    this.dirty = true;
    this.dpr = Math.min(2, window.devicePixelRatio || 1);
    this.metricTimer = 0;
    this.build();
    this.resize();
    if (this.engine.reset) this.engine.reset(this);
    this.draw();
    this.updateMetrics();
    var self = this;
    if ('IntersectionObserver' in window) {
      this.io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { self.visible = en.isIntersecting; if (en.isIntersecting) self.dirty = true; });
      }, { rootMargin: '80px 0px', threshold: 0.01 });
      this.io.observe(this.mount);
    } else {
      this.visible = true;
    }
    if ('ResizeObserver' in window) {
      this.ro = new ResizeObserver(function () { self.resize(); self.draw(); });
      this.ro.observe(this.canvas);
    } else {
      window.addEventListener('resize', function () { self.resize(); self.draw(); });
    }
    sims.push(this);
  }

  Sim.prototype.build = function () {
    var self = this;
    var stage = document.createElement('div');
    stage.className = 'sim-stage' + (this.mini ? ' sim-stage-mini' : '');
    var canvas = document.createElement('canvas');
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', (this.spec.title || 'Interactive simulation') + ' — animated canvas');
    var tag = document.createElement('div');
    tag.className = 'sim-tag';
    tag.textContent = 'live canvas';
    var paused = document.createElement('div');
    paused.className = 'sim-paused';
    paused.innerHTML = '<span>Paused</span>';
    stage.appendChild(canvas);
    stage.appendChild(tag);
    stage.appendChild(paused);

    var controls = document.createElement('div');
    controls.className = 'sim-controls';
    this.outputs = {};
    this.ranges = {};
    this.sliders.forEach(function (sl, idx) {
      var label = document.createElement('label');
      label.className = 'sim-control';
      var head = document.createElement('span');
      head.className = 'sim-control-head';
      var name = document.createElement('span');
      name.textContent = sl.label || sl.key;
      var out = document.createElement('output');
      out.textContent = formatSlider(self.p[sl.key], sl) + (sl.unit ? ' ' + sl.unit : '');
      head.appendChild(name); head.appendChild(out);
      var input = document.createElement('input');
      input.type = 'range';
      input.min = isNum(Number(sl.min)) ? sl.min : 0;
      input.max = isNum(Number(sl.max)) ? sl.max : 100;
      input.step = isNum(Number(sl.step)) ? sl.step : 0.01;
      input.value = self.p[sl.key];
      input.setAttribute('aria-label', sl.label || sl.key);
      if (input.max <= input.min) input.max = Number(input.min) + 1;
      input.addEventListener('input', function () {
        var v = parseFloat(input.value);
        self.p[sl.key] = v;
        out.textContent = formatSlider(v, sl) + (sl.unit ? ' ' + sl.unit : '');
        if (self.engine.resetOnChange && self.engine.reset) self.engine.reset(self);
        self.dirty = true;
        self.draw();
        self.updateMetrics();
      });
      label.appendChild(head);
      label.appendChild(input);
      controls.appendChild(label);
      self.outputs[sl.key] = out;
      self.ranges[sl.key] = input;
    });

    var metrics = document.createElement('div');
    metrics.className = 'sim-metrics';
    var actions = document.createElement('div');
    actions.className = 'sim-actions';
    var play = document.createElement('button');
    play.type = 'button'; play.className = 'sim-btn';
    play.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 4H6v16h4zM18 4h-4v16h4z"/></svg><span>Pause</span>';
    play.addEventListener('click', function () {
      self.paused = !self.paused;
      stage.classList.toggle('is-paused', self.paused);
      play.innerHTML = self.paused
        ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 5l11 7-11 7z"/></svg><span>Play</span>'
        : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 4H6v16h4zM18 4h-4v16h4z"/></svg><span>Pause</span>';
      self.dirty = true;
    });
    var reset = document.createElement('button');
    reset.type = 'button'; reset.className = 'sim-btn';
    reset.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg><span>Reset</span>';
    reset.addEventListener('click', function () {
      self.t = 0;
      if (self.engine.reset) self.engine.reset(self);
      self.dirty = true; self.draw(); self.updateMetrics();
    });
    var speed = document.createElement('button');
    speed.type = 'button'; speed.className = 'sim-btn';
    speed.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>1×</span>';
    speed.addEventListener('click', function () {
      self.speed = self.speed === 1 ? 0.5 : (self.speed === 0.5 ? 2 : 1);
      speed.querySelector('span').textContent = self.speed + '×';
      speed.dataset.active = self.speed !== 1 ? 'true' : 'false';
    });
    var hint = document.createElement('span');
    hint.className = 'sim-hint';
    hint.textContent = 'Drag the sliders · live physics';
    actions.appendChild(play);
    actions.appendChild(reset);
    actions.appendChild(speed);
    actions.appendChild(hint);

    this.mount.appendChild(stage);
    this.mount.appendChild(controls);
    this.mount.appendChild(metrics);
    this.mount.appendChild(actions);
    this.stage = stage;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.metricsEl = metrics;
  };

  function formatSlider(v, sl) {
    var step = Number(sl.step) || 0.01;
    var dec = step >= 1 ? 0 : (step >= 0.1 ? 1 : (step >= 0.01 ? 2 : 3));
    return parseFloat(Number(v).toFixed(dec)).toString();
  }

  Sim.prototype.resize = function () {
    if (!this.canvas) return;
    var rect = this.canvas.getBoundingClientRect();
    var w = Math.max(200, Math.round(rect.width));
    var h = Math.max(140, Math.round(rect.height));
    this.w = w; this.h = h;
    if (this.canvas.width !== Math.round(w * this.dpr) || this.canvas.height !== Math.round(h * this.dpr)) {
      this.canvas.width = Math.round(w * this.dpr);
      this.canvas.height = Math.round(h * this.dpr);
    }
    this.dirty = true;
  };

  Sim.prototype.draw = function () {
    if (!this.ctx || !this.w) return;
    try {
      clear(this);
      this.engine.draw(this);
    } catch (err) {
      this.errored = true;
      try {
        clear(this);
        text(this, 'Simulation could not render.', 20, 30, PALETTE.bad, 13, 'left', 700);
        text(this, String(err && err.message || err).slice(0, 90), 20, 50, PALETTE.muted, 10, 'left');
      } catch (e2) {}
      console.error('Simulation error (' + this.type + '):', err);
    }
  };

  Sim.prototype.updateMetrics = function () {
    if (!this.metricsEl) return;
    var items;
    try { items = this.engine.metrics(this) || []; } catch (e) { items = []; }
    var html = items.slice(0, 4).map(function (it) {
      return '<div class="metric"><span class="metric-label">' + escapeHtml(trimLabel(it.l, 26)) + '</span><span class="metric-value">' + escapeHtml(it.v) + '</span></div>';
    }).join('');
    if (this.metricsEl.innerHTML !== html) this.metricsEl.innerHTML = html;
  };

  Sim.prototype.frame = function (dt) {
    if (!this.w) return;
    if (this.visible && !this.paused) {
      this.t += dt * this.speed;
      if (this.engine.step) {
        try { this.engine.step(this, dt * this.speed); } catch (e) { console.error(e); }
      }
      this.dirty = true;
    }
    if (this.visible && this.dirty) {
      this.draw();
      this.dirty = false;
    }
    this.metricTimer += dt;
    if (this.visible && this.metricTimer > 0.15) {
      this.metricTimer = 0;
      this.updateMetrics();
    }
  };

  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function initSims() {
    if (!CONTENT) return;
    var mainMount = document.querySelector('[data-sim-mount="main"]');
    if (mainMount && CONTENT.sim) new Sim(mainMount, CONTENT.sim, false);
    (CONTENT.chapters || []).forEach(function (ch, i) {
      if (!ch.miniSim) return;
      var m = document.querySelector('[data-sim-mount="mini-' + (i + 1) + '"]');
      if (m) new Sim(m, ch.miniSim, true);
    });
  }

  function animationLoop() {
    var last = 0;
    function tick(ts) {
      if (!last) last = ts;
      var dt = Math.min(0.05, (ts - last) / 1000);
      last = ts;
      if (!document.hidden) {
        for (var i = 0; i < sims.length; i++) sims[i].frame(dt);
      }
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* ---------------------------------------------------------------------
     Theme
     --------------------------------------------------------------------- */
  function setTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (persist !== false) {
      try { localStorage.setItem('anthocyan_theme', theme); } catch (e) {}
    }
    document.querySelectorAll('.theme-toggle').forEach(function (b) {
      b.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      b.setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    });
    refreshPalette();
    sims.forEach(function (s) { s.dirty = true; s.draw(); });
  }

  function initTheme() {
    var current = root.getAttribute('data-theme');
    if (current !== 'dark' && current !== 'light') {
      var stored = null;
      try { stored = localStorage.getItem('anthocyan_theme'); } catch (e) {}
      if (stored === 'dark' || stored === 'light') current = stored;
      else {
        try { current = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; } catch (e) { current = 'light'; }
      }
      root.setAttribute('data-theme', current);
    }
    setTheme(current, false);
    document.querySelectorAll('.theme-toggle').forEach(function (b) {
      b.addEventListener('click', function () {
        setTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
      });
    });
  }

  /* ---------------------------------------------------------------------
     Checks
     --------------------------------------------------------------------- */
  function normalizeText(t) {
    return String(t || '').toLowerCase().trim()
      .replace(/[.,;:!?"'()[\]{}]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function checkAnswer(input, answer) {
    var raw = String(input || '').trim();
    if (answer === null || answer === undefined) return false;
    if (typeof answer === 'number') {
      var v = parseFloat(raw.replace(/[^0-9+\-.,eE]/g, '').replace(/,/g, '.'));
      if (!isFinite(v)) return false;
      var tol = Math.max(Math.abs(answer) * 0.05, 0.01);
      return Math.abs(v - answer) <= tol;
    }
    var accepted = Array.isArray(answer) ? answer : [answer];
    var norm = normalizeText(raw);
    if (!norm) return false;
    return accepted.some(function (a) {
      var an = normalizeText(a);
      if (!an) return false;
      return norm === an || (an.length >= 3 && norm.indexOf(an) !== -1);
    });
  }

  function initChecks() {
    document.querySelectorAll('[data-check]').forEach(function (el) {
      var answer;
      try { answer = JSON.parse(el.getAttribute('data-answer')); } catch (e) { return; }
      var form = el.querySelector('.check-form');
      var input = el.querySelector('.check-input');
      var feedback = el.querySelector('.check-feedback');
      var reveal = el.querySelector('.check-reveal');
      var attempts = 0;
      if (!form || !input || !feedback) return;
      function submit(ev) {
        if (ev) ev.preventDefault();
        if (!input.value || !input.value.trim()) return;
        attempts++;
        var ok = checkAnswer(input.value, answer);
        el.setAttribute('data-state', ok ? 'correct' : 'wrong');
        feedback.className = 'check-feedback show ' + (ok ? 'ok' : 'no');
        if (ok) {
          feedback.textContent = 'Correct. That is exactly right.';
          input.disabled = true;
          if (reveal) reveal.style.display = 'none';
        } else if (attempts >= 3) {
          feedback.className = 'check-feedback show hint';
          feedback.textContent = 'Answer: ' + (Array.isArray(answer) ? answer[0] : answer) + '. Re-read the chapter and try a similar problem.';
        } else {
          feedback.textContent = 'Not quite. Recheck the formula and the units, then try again.';
        }
      }
      form.addEventListener('submit', submit);
      if (reveal) {
        reveal.addEventListener('click', function () {
          el.setAttribute('data-state', 'wrong');
          feedback.className = 'check-feedback show hint';
          feedback.textContent = 'Answer: ' + (Array.isArray(answer) ? answer[0] : answer) + '. Use the worked example as a model.';
          input.disabled = true;
          reveal.style.display = 'none';
        });
      }
    });
  }

  /* ---------------------------------------------------------------------
     Quiz
     --------------------------------------------------------------------- */
  var quizState = { answers: {}, total: 0 };

  function quizStoreKey() {
    return 'anthocyan_quiz_' + (META.slug || (CONTENT && CONTENT.slug) || location.pathname.split('/').pop().replace(/\.html$/, ''));
  }

  function loadQuizState() {
    try {
      var raw = localStorage.getItem(quizStoreKey());
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object' && parsed.answers) return parsed;
      }
    } catch (e) {}
    return { answers: {} };
  }

  function saveQuizState() {
    try { localStorage.setItem(quizStoreKey(), JSON.stringify(quizState)); } catch (e) {}
  }

  function validQuiz() {
    return QUIZ.filter(function (q) {
      if (!q || !q.q) return false;
      if (q.t === 'mc') return Array.isArray(q.o) && q.o.length >= 2 && typeof q.a === 'number' && q.a >= 0 && q.a < q.o.length;
      return typeof q.a === 'number' || typeof q.a === 'string' || Array.isArray(q.a);
    });
  }

  function renderQuiz() {
    var host = document.getElementById('quiz-list');
    if (!host) return;
    var questions = validQuiz();
    quizState.total = questions.length;
    if (!questions.length) { host.innerHTML = '<p class="quiz-empty">Quiz data is not available for this lesson.</p>'; return; }
    var groups = { 1: [], 2: [], 3: [], 4: [], 5: [] };
    questions.forEach(function (q, i) { q._index = i; (groups[q.d] || groups[1]).push(q); });
    var levelNames = { 1: 'Recall & definitions', 2: 'One-step application', 3: 'Multi-step problems', 4: 'Conceptual traps', 5: 'Synthesis & edge cases' };
    var html = '';
    Object.keys(groups).forEach(function (d) {
      var arr = groups[d];
      if (!arr.length) return;
      html += '<section class="quiz-group" data-level="' + d + '">';
      html += '<div class="quiz-group-head"><span class="quiz-level">Level ' + d + '</span><h3>' + levelNames[d] + '</h3><span class="rule"></span><span class="count">' + arr.length + ' questions</span></div>';
      arr.forEach(function (q) {
        html += '<article class="quiz-q" data-q="' + q._index + '" data-level="' + d + '">';
        html += '<div class="quiz-q-top"><span class="q-index">' + (q._index + 1) + '</span><div class="q-text"></div></div>';
        html += '<div class="q-body"></div>';
        html += '<div class="q-feedback" role="status"></div>';
        html += '</article>';
      });
      html += '</section>';
    });
    host.innerHTML = html;
    // fill text + controls safely
    questions.forEach(function (q) {
      var card = host.querySelector('.quiz-q[data-q="' + q._index + '"]');
      if (!card) return;
      card.querySelector('.q-text').textContent = q.q;
      var body = card.querySelector('.q-body');
      if (q.t === 'mc') {
        var opts = document.createElement('div'); opts.className = 'q-options';
        q.o.forEach(function (opt, oi) {
          var b = document.createElement('button');
          b.type = 'button'; b.className = 'q-option'; b.dataset.opt = oi;
          var letter = document.createElement('span'); letter.className = 'q-letter'; letter.textContent = String.fromCharCode(65 + oi);
          var span = document.createElement('span'); span.textContent = opt;
          b.appendChild(letter); b.appendChild(span);
          b.addEventListener('click', function () { answerMc(card, q, oi, opts); });
          opts.appendChild(b);
        });
        body.appendChild(opts);
      } else {
        var wrap = document.createElement('div'); wrap.className = 'q-sa';
        var inp = document.createElement('input');
        inp.type = 'text'; inp.inputMode = typeof q.a === 'number' ? 'decimal' : 'text';
        inp.placeholder = typeof q.a === 'number' ? 'Enter a number' : 'Type your answer';
        inp.setAttribute('aria-label', 'Answer for question ' + (q._index + 1));
        var btn = document.createElement('button');
        btn.type = 'button'; btn.className = 'q-check'; btn.textContent = 'Check';
        btn.addEventListener('click', function () { answerSa(card, q, inp, btn); });
        inp.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') { ev.preventDefault(); answerSa(card, q, inp, btn); } });
        wrap.appendChild(inp); wrap.appendChild(btn);
        body.appendChild(wrap);
      }
    });
    restoreQuizAnswers();
    updateQuizScore();
    typeset();
  }

  function answerMc(card, q, pick, opts) {
    if (card.getAttribute('data-state')) return;
    var correct = pick === q.a;
    card.setAttribute('data-state', correct ? 'correct' : 'wrong');
    opts.querySelectorAll('.q-option').forEach(function (b, i) {
      b.disabled = true;
      if (i === q.a) b.setAttribute('data-correct', 'true');
      if (i === pick && !correct) b.setAttribute('data-wrong', 'true');
      if (i === pick) b.setAttribute('data-picked', 'true');
    });
    var fb = card.querySelector('.q-feedback');
    fb.className = 'q-feedback show ' + (correct ? 'ok' : 'no');
    fb.textContent = correct ? 'Correct.' : 'Not quite. The correct answer is ' + String.fromCharCode(65 + q.a) + '.';
    quizState.answers[q._index] = { type: 'mc', pick: pick, correct: correct };
    saveQuizState(); updateQuizScore();
  }

  function answerSa(card, q, inp, btn) {
    if (card.getAttribute('data-state')) return;
    if (!inp.value.trim()) { inp.focus(); return; }
    var correct = checkAnswer(inp.value, q.a);
    card.setAttribute('data-state', correct ? 'correct' : 'wrong');
    inp.disabled = true; btn.disabled = true;
    var fb = card.querySelector('.q-feedback');
    fb.className = 'q-feedback show ' + (correct ? 'ok' : 'no');
    fb.textContent = correct ? 'Correct.' : 'Not quite. Accepted answer: ' + (Array.isArray(q.a) ? q.a[0] : q.a) + '.';
    quizState.answers[q._index] = { type: 'sa', value: inp.value, correct: correct };
    saveQuizState(); updateQuizScore();
  }

  function restoreQuizAnswers() {
    var stored = loadQuizState();
    quizState.answers = stored.answers || {};
    var questions = validQuiz();
    questions.forEach(function (q) {
      var a = quizState.answers[q._index];
      if (!a) return;
      var card = document.querySelector('.quiz-q[data-q="' + q._index + '"]');
      if (!card) return;
      if (q.t === 'mc') {
        card.setAttribute('data-state', a.correct ? 'correct' : 'wrong');
        var opts = card.querySelectorAll('.q-option');
        opts.forEach(function (b, i) {
          b.disabled = true;
          if (i === q.a) b.setAttribute('data-correct', 'true');
          if (i === a.pick && !a.correct) b.setAttribute('data-wrong', 'true');
          if (i === a.pick) b.setAttribute('data-picked', 'true');
        });
        var fb = card.querySelector('.q-feedback');
        fb.className = 'q-feedback show ' + (a.correct ? 'ok' : 'no');
        fb.textContent = a.correct ? 'Correct.' : 'Not quite. The correct answer is ' + String.fromCharCode(65 + q.a) + '.';
      } else {
        card.setAttribute('data-state', a.correct ? 'correct' : 'wrong');
        var input = card.querySelector('input'), btn = card.querySelector('.q-check');
        if (input) { input.value = a.value || ''; input.disabled = true; }
        if (btn) btn.disabled = true;
        var fb2 = card.querySelector('.q-feedback');
        fb2.className = 'q-feedback show ' + (a.correct ? 'ok' : 'no');
        fb2.textContent = a.correct ? 'Correct.' : 'Not quite. Accepted answer: ' + (Array.isArray(q.a) ? q.a[0] : q.a) + '.';
      }
    });
  }

  function updateQuizScore() {
    var total = quizState.total || validQuiz().length;
    var answered = Object.keys(quizState.answers).length;
    var correct = 0;
    Object.keys(quizState.answers).forEach(function (k) { if (quizState.answers[k].correct) correct++; });
    var ring = document.querySelector('.score-ring .ring-fg');
    if (ring) ring.style.strokeDashoffset = String(138.2 * (1 - (total ? correct / total : 0)));
    var b = document.querySelector('.score-ring b');
    if (b) b.textContent = correct + '/' + total;
    var txt = document.querySelector('.score-text b');
    if (txt) txt.textContent = correct + ' correct';
    var span = document.querySelector('.score-text span');
    if (span) span.textContent = answered + ' of ' + total + ' answered';
    var summary = document.getElementById('quiz-summary');
    if (summary) {
      summary.classList.toggle('show', answered >= total && total > 0);
      var sc = summary.querySelector('.summary-score');
      if (sc) sc.textContent = correct + ' / ' + total;
      var head = summary.querySelector('h3');
      var msg = summary.querySelector('p');
      var ratio = total ? correct / total : 0;
      if (head) head.textContent = ratio >= 0.9 ? 'Outstanding mastery' : ratio >= 0.75 ? 'Strong understanding' : ratio >= 0.5 ? 'Solid start' : 'Keep building';
      if (msg) msg.textContent = ratio >= 0.9 ? 'You can apply this material fluently. Move on to the next lesson or revisit the simulations to explore edge cases.' : ratio >= 0.75 ? 'You have the core ideas. Review the questions you missed and rerun the simulator with extreme parameters.' : ratio >= 0.5 ? 'The foundations are there. Re-read the chapters where you missed questions and work the examples again.' : 'Return to the chapter summaries and worked examples, then retry the quiz. The simulations are designed for exactly this.';
    }
  }

  function initQuiz() {
    renderQuiz();
    var filters = document.querySelectorAll('.quiz-filter');
    filters.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filters.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        btn.setAttribute('aria-pressed', 'true');
        var lvl = btn.getAttribute('data-level');
        document.querySelectorAll('.quiz-group').forEach(function (g) {
          g.style.display = (lvl === 'all' || g.getAttribute('data-level') === lvl) ? '' : 'none';
        });
      });
    });
    var reset = document.getElementById('quiz-reset');
    if (reset) {
      reset.addEventListener('click', function () {
        quizState.answers = {};
        try { localStorage.removeItem(quizStoreKey()); } catch (e) {}
        renderQuiz();
      });
    }
  }

  /* ---------------------------------------------------------------------
     MathJax
     --------------------------------------------------------------------- */
  var mathMarksArmed = false;

  /* Auto-fit equations to their box width so long math never needs a
     horizontal scrollbar: shrink font just enough to fit (floor 50%), so the
     page scrolls vertically only. Runs after typeset, fonts and resize. */
  function markOverflowingMath() {
    var run = function () {
      var nodes;
      try { nodes = document.querySelectorAll('mjx-container'); } catch (e) { return; }
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (el.closest && el.closest('mjx-assistive-mml')) continue;
        try {
          el.style.fontSize = '';
          var sw = el.scrollWidth, cw = el.clientWidth;
          if (cw > 0 && sw > cw + 8) {
            var scale = Math.max(0.5, cw / sw);
            el.style.fontSize = (scale * 100).toFixed(1) + '%';
          }
        } catch (e) {}
        if (el.classList) el.classList.toggle('math-scroll', false);
      }
    };
    /* Measure synchronously: layout is readable right after typeset, and this
       must also work where rAF never fires (background tabs, prerender). */
    try { run(); } catch (e) {}
    if (!mathMarksArmed) {
      mathMarksArmed = true;
      try {
        if (document.fonts && document.fonts.ready) {
          document.fonts.ready.then(function () { markOverflowingMath(); }).catch(function () {});
        }
      } catch (e) {}
      var resizeTimer = null;
      window.addEventListener('resize', function () {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(markOverflowingMath, 200);
      });
    }
  }

  function typeset() {
    if (!window.MathJax || !window.MathJax.typesetPromise) return;
    try {
      window.MathJax.typesetPromise().then(
        function () { markOverflowingMath(); },
        function () {}
      );
    } catch (e) {}
  }

  /* ---------------------------------------------------------------------
     TOC, progress, theme-aware redraw
     --------------------------------------------------------------------- */
  function initTOC() {
    var links = Array.prototype.slice.call(document.querySelectorAll('.toc-nav a[href^="#"]'));
    if (!links.length) return;
    var sections = links.map(function (a) {
      var id = a.getAttribute('href').slice(1);
      return { link: a, el: document.getElementById(id) };
    }).filter(function (o) { return o.el; });
    var tocBar = document.querySelector('.toc-bar span');
    var tocCount = document.querySelector('.toc-progress-label b');
    var readBar = document.querySelector('.reading-progress span');
    function onScroll() {
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      var p = clamp(scrollTop / docH, 0, 1);
      if (readBar) readBar.style.width = (p * 100).toFixed(1) + '%';
      if (tocBar) tocBar.style.width = (p * 100).toFixed(1) + '%';
      if (tocCount) tocCount.textContent = Math.round(p * 100) + '%';
      var active = sections[0];
      for (var i = 0; i < sections.length; i++) {
        var r = sections[i].el.getBoundingClientRect();
        if (r.top <= window.innerHeight * 0.38) active = sections[i];
      }
      sections.forEach(function (o) { o.link.classList.toggle('active', o === active); });
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  function initThemeListener() {
    window.addEventListener('anthocyan:theme', function () {
      sims.forEach(function (s) { s.dirty = true; s.draw(); });
    });
  }

  /* ---------------------------------------------------------------------
     Boot
     --------------------------------------------------------------------- */
  function boot() {
    initTheme();
    initThemeListener();
    initSims();
    animationLoop();
    initChecks();
    initQuiz();
    initTOC();
    // MathJax may load after us
    if (window.MathJax && window.MathJax.startup && window.MathJax.startup.promise) {
      window.MathJax.startup.promise.then(typeset).catch(function () {});
    } else {
      var tries = 0;
      var timer = setInterval(function () {
        tries++;
        if (window.MathJax && window.MathJax.typesetPromise) { typeset(); clearInterval(timer); }
        else if (tries > 80) clearInterval(timer);
      }, 250);
    }
    // pause sims when tab hidden automatically via loop check
    window.addEventListener('beforeprint', function () { sims.forEach(function (s) { s.paused = true; s.dirty = true; }); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  // mark this browser as returning (lesson use; root URL opens the workspace next time)
  try { document.cookie = 'anthocyan_returning=1; max-age=31536000; path=/; SameSite=Lax'; } catch (e) {}

  // expose a tiny API for debugging / QA
  window.AnthocyanLesson = { setTheme: function (t) { setTheme(t); }, sims: sims, engines: ENGINES, data: DATA };
})();
