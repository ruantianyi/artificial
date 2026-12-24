/* Omnibot 9.x physics XL pack: 200 data-driven physics games across 20 archetypes
   (launch, stack, seesaw, deflect, orbit, tune, circuit, pendulum, buoy, spring,
   magnet, optic, dodge, demo, siege, marble, grapple, jetpack, gears, domino).
   Requires games_arcade.js (window.ARCADE). Exposes window.PHYSXL for probing. */
(function () {
'use strict';
function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
function rnd(a, b) { return a + Math.random() * (b - a); }
function mulberry(seed) {
  let t = (seed * 2654435761) % 4294967296;
  return function () {
    t += 0x6D2B79F5;
    let z = Math.imul(t ^ (t >>> 15), t | 1);
    z ^= z + Math.imul(z ^ (z >>> 7), z | 61);
    return ((z ^ (z >>> 14)) >>> 0) / 4294967296;
  };
}
function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.arcTo(x + w, y, x + w, y + r, r);
  c.lineTo(x + w, y + h - r); c.arcTo(x + w, y + h, x + w - r, y + h, r);
  c.lineTo(x + r, y + h); c.arcTo(x, y + h, x, y + h - r, r);
  c.lineTo(x, y + r); c.arcTo(x, y, x + r, y, r); c.closePath();
}
function circ(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); }
function starP(c, x, y, r) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
}
function overBox(c, W, H, title, sub) {
  c.fillStyle = 'rgba(2,6,23,0.62)'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
  c.fillText(title, W / 2, H / 2 - 8);
  if (sub) { c.font = '14px system-ui'; c.fillText(sub, W / 2, H / 2 + 20); }
  c.textAlign = 'left';
}
function hintBar(c, P, text, W) {
  c.fillStyle = P.muted; c.font = '11px system-ui'; c.textAlign = 'center';
  c.fillText(text, W / 2, 15); c.textAlign = 'left';
}
function starsTxt(n) { let s = ''; for (let i = 0; i < 3; i++) s += i < n ? '★' : '☆'; return s; }
// ---- guarded synth SFX (M mutes) ----
let XLAC = null, XLMUT = !(window.GamesAudio && window.GamesAudio.sfxEnabled());
window.addEventListener('gamesaudiochange', function (e) { XLMUT = !(e.detail && e.detail.sfx); });
function xsfx(kind) {
  if (XLMUT) return;
  try {
    const Wnd = window.AudioContext || window.webkitAudioContext;
    if (!Wnd) return;
    if (!XLAC) XLAC = new Wnd();
    if (XLAC.state === 'suspended') { const rp = XLAC.resume(); if (rp && rp.catch) rp.catch(() => {}); }
    const t = XLAC.currentTime;
    const P = {
      launch: [200, 540, 0.14, 'triangle', 0.10], hit: [160, 60, 0.09, 'square', 0.12],
      collect: [660, 990, 0.12, 'sine', 0.10], win: [523, 784, 0.32, 'triangle', 0.12],
      lose: [220, 85, 0.3, 'sawtooth', 0.08], thud: [95, 45, 0.13, 'sine', 0.16],
      pop: [320, 560, 0.08, 'triangle', 0.10], splash: [380, 720, 0.16, 'sine', 0.07],
      zap: [900, 180, 0.12, 'sawtooth', 0.07], hum: [140, 220, 0.2, 'sine', 0.06]
    };
    const p = P[kind] || P.pop;
    const o = XLAC.createOscillator(), g = XLAC.createGain();
    o.type = p[3]; o.frequency.setValueAtTime(p[0], t);
    o.frequency.exponentialRampToValueAtTime(Math.max(30, p[1]), t + p[2]);
    g.gain.setValueAtTime(p[4], t); g.gain.exponentialRampToValueAtTime(0.001, t + p[2]);
    o.connect(g); g.connect(XLAC.destination); o.start(t); o.stop(t + p[2] + 0.03);
    if (kind === 'win') {
      const o2 = XLAC.createOscillator(), g2 = XLAC.createGain();
      o2.type = 'sine'; o2.frequency.setValueAtTime(880, t + 0.09);
      o2.frequency.exponentialRampToValueAtTime(1318, t + 0.4);
      g2.gain.setValueAtTime(0.09, t + 0.09); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
      o2.connect(g2); g2.connect(XLAC.destination); o2.start(t + 0.09); o2.stop(t + 0.5);
    }
  } catch (e) { /* audio optional */ }
}
function xmute(key, down) { if (down && (key === 'm' || key === 'M')) { XLMUT = !XLMUT; return true; } return false; }
// ---- particles ----
function burst(parts, x, y, col, n, sp) {
  n = n || 10; sp = sp || 160;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * 6.283, s = sp * (0.25 + Math.random() * 0.75);
    parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - sp * 0.15, life: 0.35 + Math.random() * 0.5, t: 0, col: col, sz: 1.5 + Math.random() * 2.5 });
  }
  if (parts.length > 420) parts.splice(0, parts.length - 420);
}
function stepP(parts, dt, grav) {
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]; p.t += dt;
    if (p.t >= p.life) { parts.splice(i, 1); continue; }
    p.vy += (grav || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
  }
}
function drawP(c, parts) {
  for (const p of parts) { c.globalAlpha = 1 - p.t / p.life; c.fillStyle = p.col; circ(c, p.x, p.y, p.sz); c.fill(); }
  c.globalAlpha = 1;
}
// ---- shared 5-level scaffold ----
function newG() { return { level: 1, score: 0, lv: 0, over: false, won: false, parts: [], stars: 0, rebuild: null }; }
function hudNow(api, G, extra) {
  api.setHud(api.hudLine({ score: G.score, best: api.saveBest(G.score), extra: extra }));
}
function lvTag(G) { return '<span>Level <b>' + G.level + '/5</b></span>'; }
function winLevel(api, G, bonus) {
  G.score += bonus; xsfx('win');
  if (G.level >= 5) { G.won = true; G.stars = G.score >= 2600 ? 3 : (G.score >= 1300 ? 2 : 1); }
  else { G.level++; G.lv = G.score; if (G.rebuild) G.rebuild(); }
}
function loseLevel(G) { G.over = true; xsfx('lose'); }
function retryLevel(G) { G.score = G.lv; G.over = false; if (G.rebuild) G.rebuild(); }
function endSub(G, extra) {
  if (G.won) return ' · <span class="font-bold">' + starsTxt(G.stars) + ' COMPLETE!</span>';
  if (G.over) return ' · <span class="font-bold">failed — R retries</span>';
  return extra || '';
}
// ================== 1. AIM-LAUNCH ==================
function mkLaunch(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed);
  const grav = 620 + (D.seed % 5) * 90;
  let ang, pow, balls, tgts, shots, wind;
  function build() {
    ang = -0.72; pow = 430; balls = [];
    wind = ((D.seed % 7) - 3) * 26 + (G.level - 1) * 9;
    const n = 2 + G.level;
    tgts = [];
    for (let i = 0; i < n; i++) {
      tgts.push({ x: 300 + R() * 220, y: 90 + R() * 190, vx: (G.level >= 2 && R() < 0.6 ? (R() < 0.5 ? -1 : 1) * (14 + G.level * 7) : 0), hit: false, r: 13 });
    }
    shots = 4 + G.level;
    hud();
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Shots <b>' + shots + '</b></span><span>Targets <b>' + tgts.filter(function (x) { return x.hit; }).length + '/' + tgts.length + '</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function fire() {
    if (G.over || G.won || shots <= 0) return;
    shots--;
    balls.push({ x: 44, y: H - 52, vx: Math.cos(ang) * pow, vy: Math.sin(ang) * pow });
    xsfx('launch'); hud();
  }
  function onDown(e) {
    if (G.over) { retryLevel(G); hud(); return; }
    if (G.won) return;
    const p = api.pointerPos(e, v.canvas, W, H);
    ang = clamp(Math.atan2(p.y - (H - 52), p.x - 44), -1.5, -0.08);
    pow = clamp(Math.hypot(p.x - 44, p.y - (H - 52)) * 2.2, 200, 640);
    fire();
  }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (G.over || G.won) return;
      if (key === 'ArrowUp') ang = clamp(ang - 0.05, -1.5, -0.08);
      else if (key === 'ArrowDown') ang = clamp(ang + 0.05, -1.5, -0.08);
      else if (key === 'ArrowRight') pow = clamp(pow + 20, 200, 640);
      else if (key === 'ArrowLeft') pow = clamp(pow - 20, 200, 640);
      else if (key === ' ') fire();
    },
    step(dt) {
      stepP(G.parts, dt, 500);
      if (G.over || G.won) return;
      tgts.forEach(function (g) { if (g.vx) { g.x += g.vx * dt; if (g.x < 280 || g.x > 540) g.vx *= -1; } });
      for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i];
        b.vy += grav * dt; b.vx += wind * dt;
        b.x += b.vx * dt; b.y += b.vy * dt;
        let dead = b.y > H - 14 || b.x > W + 20 || b.x < -20;
        tgts.forEach(function (g) {
          if (!g.hit && !dead && Math.hypot(b.x - g.x, b.y - g.y) < g.r + 5) {
            g.hit = true; dead = true; G.score += 100;
            burst(G.parts, g.x, g.y, D.tint, 14, 170); xsfx('hit'); hud();
          }
        });
        if (dead) { if (b.y > H - 14 && b.y < H + 30) { burst(G.parts, b.x, H - 14, '#94a3b8', 6, 90); xsfx('thud'); } balls.splice(i, 1); }
      }
      if (tgts.every(function (g) { return g.hit; })) { winLevel(api, G, 150 + shots * 50); hud(); return; }
      if (shots <= 0 && balls.length === 0) { loseLevel(G); hud(); }
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      c.fillStyle = P.faint;
      for (let gx = 0; gx < W; gx += 36) for (let gy = 0; gy < H; gy += 36) c.fillRect(gx, gy, 2, 2);
      c.fillStyle = P.panel; c.fillRect(0, H - 14, W, 14);
      c.fillStyle = P.muted;
      for (let i = 1; i <= 8; i++) {
        const tt = i * 0.16, px = 44 + Math.cos(ang) * pow * tt, py = (H - 52) + Math.sin(ang) * pow * tt + 0.5 * grav * tt * tt;
        if (py < H - 14 && px < W) { circ(c, px, py, 2); c.fill(); }
      }
      tgts.forEach(function (g) {
        if (!g.hit) { c.fillStyle = D.tint; circ(c, g.x, g.y, g.r); c.fill(); c.fillStyle = '#fff'; circ(c, g.x, g.y, g.r * 0.45); c.fill(); }
      });
      balls.forEach(function (b) { c.fillStyle = P.ink; circ(c, b.x, b.y, 5); c.fill(); });
      c.save(); c.translate(44, H - 52); c.rotate(ang);
      c.fillStyle = P.ink; rr(c, -8, -7, 44, 14, 6); c.fill();
      c.restore();
      c.fillStyle = P.ink; circ(c, 44, H - 52, 11); c.fill();
      c.fillStyle = P.sky; c.font = 'bold 11px system-ui';
      c.fillText('pow ' + Math.round(pow) + '  wind ' + (wind >= 0 ? '+' : '') + Math.round(wind), 90, H - 26);
      drawP(c, G.parts);
      hintBar(c, P, 'Arrows aim/power · Space/click fires · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Out of shots', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Artillery mastered!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 2. DROP-STACK ==================
function mkStack(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 7);
  const platY = H - 30;
  let crane, cur, tower, lives, need, bw, keys;
  function newBlock() {
    const w = Math.max(34, (bw - tower.length * (2 + (D.seed % 3))) * (0.92 + R() * 0.16));
    return { x: crane.x, y: 40, w: w, h: 20, vy: 0, falling: false };
  }
  function build() {
    tower = []; lives = 3; keys = {};
    crane = { x: W / 2, dir: 1 };
    bw = 84 - (D.seed % 3) * 6;
    need = 4 + G.level;
    cur = newBlock(); cur.x = crane.x;
    hud();
  }
  function topY() { return tower.length ? tower[tower.length - 1].y - tower[tower.length - 1].h : platY; }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Stacked <b>' + tower.length + '/' + need + '</b></span><span>Lives <b>' + lives + '</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function drop() {
    if (G.over || G.won || cur.falling) return;
    cur.falling = true; cur.vy = 30; xsfx('pop');
  }
  function onDown() {
    if (G.over) { retryLevel(G); hud(); return; }
    if (!G.won) drop();
  }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      const k = key.length === 1 ? key.toLowerCase() : key;
      keys[k] = down; keys[key] = down;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (key === ' ' && !G.over && !G.won) drop();
    },
    step(dt) {
      stepP(G.parts, dt, 420);
      if (G.over || G.won) return;
      const sp = 90 + G.level * 22 + (D.seed % 4) * 8;
      crane.x += crane.dir * sp * dt;
      if (crane.x < 50) { crane.x = 50; crane.dir = 1; }
      if (crane.x > W - 50) { crane.x = W - 50; crane.dir = -1; }
      if ((keys.ArrowLeft || keys.a) && !cur.falling) crane.x = clamp(crane.x - 200 * dt, 40, W - 40);
      if ((keys.ArrowRight || keys.d) && !cur.falling) crane.x = clamp(crane.x + 200 * dt, 40, W - 40);
      if (!cur.falling) { cur.x = crane.x; return; }
      cur.vy += 900 * dt; cur.y += cur.vy * dt;
      const ty = topY();
      if (cur.y + cur.h / 2 >= ty) {
        cur.y = ty - cur.h / 2;
        const below = tower.length ? tower[tower.length - 1] : { x: W / 2, w: 220 };
        const off = Math.abs(cur.x - below.x);
        if (off <= (cur.w + below.w) / 2 * 0.72) {
          tower.push({ x: cur.x + (below.x - cur.x) * 0.06, w: cur.w, h: cur.h, y: ty });
          G.score += 50 + G.level * 10;
          burst(G.parts, cur.x, ty - 10, D.tint, 8, 110); xsfx('thud');
          if (tower.length >= need) { winLevel(api, G, 120 + lives * 60); hud(); return; }
          cur = newBlock();
        } else {
          lives--; burst(G.parts, cur.x, ty, '#f87171', 12, 150); xsfx('hit');
          if (lives <= 0) { loseLevel(G); }
          else cur = newBlock();
        }
        hud();
      }
      if (cur.y > H + 40) { lives--; if (lives <= 0) loseLevel(G); else cur = newBlock(); hud(); }
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      c.fillStyle = P.panel; c.fillRect(W / 2 - 110, platY, 220, 12);
      c.fillStyle = P.muted; c.fillRect(0, 24, W, 2);
      c.fillStyle = P.ink; c.fillRect(crane.x - 3, 24, 6, 22);
      c.strokeStyle = P.ink; c.lineWidth = 2;
      c.beginPath(); c.moveTo(crane.x, 46); c.lineTo(cur.x, cur.y - cur.h / 2); c.stroke(); c.lineWidth = 1;
      tower.forEach(function (b, i) {
        c.fillStyle = i % 2 ? D.tint : P.sky; rr(c, b.x - b.w / 2, b.y - b.h, b.w, b.h, 4); c.fill();
        c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(b.x - b.w / 2 + 3, b.y - b.h + 3, b.w - 6, 3);
      });
      if (!G.won) { c.fillStyle = D.tint; rr(c, cur.x - cur.w / 2, cur.y - cur.h / 2, cur.w, cur.h, 4); c.fill(); }
      c.fillStyle = P.sky; c.font = 'bold 11px system-ui';
      c.fillText('need ' + need + ' · wobble drops cost a life', 12, H - 10);
      drawP(c, G.parts);
      hintBar(c, P, 'A/D nudge crane · Space/click drops · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Tower toppled', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Master builder!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 3. SEESAW BALANCE ==================
function mkSeesaw(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 21);
  let a, av, weights, cursor, stock, holdT, timeLeft, gustT, gust, spawnT, keys;
  function build() {
    a = (R() < 0.5 ? -1 : 1) * 0.14; av = 0;
    weights = [{ side: -1, d: 2.0 + R(), m: 2 }, { side: 1, d: 1.2 + R() * 0.8, m: 2 }];
    cursor = { side: 1, d: 1.6 };
    stock = 2 + G.level; holdT = 0; timeLeft = 55 + G.level * 5;
    gustT = 0; gust = 0; spawnT = 7; keys = {};
    hud();
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Hold <b>' + holdT.toFixed(1) + '/4s</b></span><span>Weights <b>' + stock + '</b></span><span>Time <b>' + Math.ceil(timeLeft) + 's</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function onDown(e) {
    if (G.over) { retryLevel(G); hud(); return; }
    if (G.won) return;
    const p = api.pointerPos(e, v.canvas, W, H);
    cursor.side = p.x < W / 2 ? -1 : 1;
    cursor.d = clamp(Math.abs(p.x - W / 2) / 90, 0.4, 2.6);
  }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      const k = key.length === 1 ? key.toLowerCase() : key;
      keys[k] = down; keys[key] = down;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (G.over || G.won) return;
      if (key === ' ') {
        if (stock > 0) {
          stock--; weights.push({ side: cursor.side, d: cursor.d, m: 1.5 });
          G.score += 10; xsfx('pop'); hud();
        }
      }
    },
    step(dt) {
      stepP(G.parts, dt, 300);
      if (G.over || G.won) return;
      timeLeft -= dt;
      if (timeLeft <= 0) { timeLeft = 0; loseLevel(G); hud(); return; }
      if (keys.ArrowLeft || keys.a) cursor = { side: -1, d: clamp(cursor.side === -1 ? cursor.d + 2.4 * dt : 0.6, 0.4, 2.6) };
      if (keys.ArrowRight || keys.d) cursor = { side: 1, d: clamp(cursor.side === 1 ? cursor.d + 2.4 * dt : 0.6, 0.4, 2.6) };
      gustT -= dt;
      if (gustT <= 0) { gustT = 2.5 + R() * 3 - G.level * 0.2; gust = (R() - 0.5) * (0.5 + G.level * 0.22); }
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = Math.max(3.2, 8 - G.level);
        weights.push({ side: R() < 0.5 ? -1 : 1, d: 0.8 + R() * 1.6, m: 1 + R() });
        xsfx('thud'); hud();
      }
      let torque = 0;
      weights.forEach(function (w) { torque += w.side * w.d * w.m; });
      av += (torque * 0.055 + gust * 0.4) * dt * 3 - av * 1.4 * dt;
      a += av * dt;
      if (Math.abs(a) < 0.06) {
        holdT += dt;
        if (Math.random() < 0.3) { const px = W / 2 + (R() - 0.5) * 200; burst(G.parts, px, 150, '#4ade80', 1, 40); }
        if (holdT >= 4) { winLevel(api, G, 200 + Math.round(timeLeft) * 3 + stock * 40); hud(); return; }
      } else holdT = Math.max(0, holdT - dt * 2);
      if (Math.abs(a) > 0.55) { loseLevel(G); hud(); return; }
      if (Math.floor(timeLeft * 2) !== Math.floor((timeLeft + dt) * 2)) hud();
    },
    draw() {
      const P = api.themeInk(), c = v.ctx, cx = W / 2, cy = 220;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      c.fillStyle = P.panel; c.fillRect(0, 300, W, H - 300);
      c.fillStyle = P.ink;
      c.beginPath(); c.moveTo(cx - 24, 300); c.lineTo(cx + 24, 300); c.lineTo(cx, 252); c.closePath(); c.fill();
      c.save(); c.translate(cx, cy); c.rotate(a);
      c.fillStyle = D.tint; rr(c, -190, -9, 380, 18, 8); c.fill();
      for (let i = -2; i <= 2; i++) { c.fillStyle = P.muted; c.fillRect(i * 76 - 1, -22, 2, 12); }
      weights.forEach(function (w) {
        const wx = w.side * w.d * 76, s = 10 + w.m * 7;
        c.fillStyle = w.side < 0 ? P.sky : P.amber;
        rr(c, wx - s / 2, 9 - s, s, s, 3); c.fill();
      });
      const qx = cursor.side * cursor.d * 76;
      c.fillStyle = '#4ade80'; c.globalAlpha = 0.8; circ(c, qx, -16, 7); c.fill(); c.globalAlpha = 1;
      c.restore();
      c.fillStyle = Math.abs(a) < 0.06 ? '#4ade80' : P.bad;
      c.font = 'bold 13px system-ui'; c.textAlign = 'center';
      c.fillText('tilt ' + (a >= 0 ? '+' : '') + a.toFixed(2) + ' rad — hold near zero!', cx, 60);
      c.textAlign = 'left';
      c.fillStyle = P.panel; rr(c, cx - 110, 70, 220, 10, 5); c.fill();
      c.fillStyle = '#4ade80'; c.fillRect(cx - 108, 72, 216 * clamp(holdT / 4, 0, 1), 6);
      drawP(c, G.parts);
      hintBar(c, P, 'A/D move drop point · Space drops weight · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, timeLeft <= 0 ? 'Time up' : 'Beam capsized!', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Perfect balance!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 4. DEFLECT ==================
function mkDeflect(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 33);
  let paddle, orbs, gate, goals, lives, need, spawnT, keys, timeLeft;
  function build() {
    paddle = { x: W / 2, w: 86 - G.level * 5 };
    orbs = []; gate = { x: W / 2, w: 120 };
    need = 4 + G.level; goals = 0; lives = 3;
    spawnT = 0.5; keys = {}; timeLeft = 70;
    hud();
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Goals <b>' + goals + '/' + need + '</b></span><span>Lives <b>' + lives + '</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function onMove(e) {
    if (G.over || G.won) return;
    paddle.x = clamp(api.pointerPos(e, v.canvas, W, H).x, paddle.w / 2, W - paddle.w / 2);
  }
  function onDown() { if (G.over) { retryLevel(G); hud(); } }
  v.canvas.addEventListener('pointermove', onMove);
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      const k = key.length === 1 ? key.toLowerCase() : key;
      keys[k] = down; keys[key] = down;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); }
    },
    step(dt) {
      stepP(G.parts, dt, 300);
      if (G.over || G.won) return;
      timeLeft -= dt;
      if (timeLeft <= 0) { loseLevel(G); hud(); return; }
      const ps = 330;
      if (keys.ArrowLeft || keys.a) paddle.x = clamp(paddle.x - ps * dt, paddle.w / 2, W - paddle.w / 2);
      if (keys.ArrowRight || keys.d) paddle.x = clamp(paddle.x + ps * dt, paddle.w / 2, W - paddle.w / 2);
      gate.x += Math.sin(timeLeft * (0.5 + G.level * 0.12)) * 90 * dt;
      gate.x = clamp(gate.x, gate.w / 2, W - gate.w / 2);
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = Math.max(0.55, 1.5 - G.level * 0.14);
        orbs.push({ x: 30 + R() * (W - 60), y: -12, vx: (R() - 0.5) * (60 + G.level * 22), vy: 120 + G.level * 26 + R() * 60 });
      }
      for (let i = orbs.length - 1; i >= 0; i--) {
        const o = orbs[i];
        o.x += o.vx * dt; o.y += o.vy * dt;
        if (o.x < 8) { o.x = 8; o.vx *= -1; }
        if (o.x > W - 8) { o.x = W - 8; o.vx *= -1; }
        if (o.vy > 0 && o.y > H - 46 && o.y < H - 26 && Math.abs(o.x - paddle.x) < paddle.w / 2 + 7) {
          o.vy = -(300 + G.level * 40); o.vx += (o.x - paddle.x) * 6;
          o.y = H - 48; xsfx('pop');
        }
        if (o.y < 26) {
          orbs.splice(i, 1);
          if (Math.abs(o.x - gate.x) < gate.w / 2) {
            goals++; G.score += 100; burst(G.parts, o.x, 30, D.tint, 12, 140); xsfx('collect');
            if (goals >= need) { winLevel(api, G, 150 + lives * 60); }
            hud();
          }
          continue;
        }
        if (o.y > H + 14) {
          orbs.splice(i, 1); lives--; xsfx('hit');
          burst(G.parts, o.x, H - 10, '#f87171', 10, 130);
          if (lives <= 0) loseLevel(G);
          hud();
        }
      }
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      c.fillStyle = '#4ade80'; c.globalAlpha = 0.25; c.fillRect(gate.x - gate.w / 2, 0, gate.w, 24); c.globalAlpha = 1;
      c.fillStyle = '#4ade80'; c.fillRect(gate.x - gate.w / 2, 22, gate.w, 4);
      c.fillStyle = P.bad; c.fillRect(0, H - 8, W, 8);
      orbs.forEach(function (o) { c.fillStyle = D.tint; circ(c, o.x, o.y, 7); c.fill(); c.fillStyle = '#fff'; circ(c, o.x - 2, o.y - 2, 2.5); c.fill(); });
      c.fillStyle = P.ink; rr(c, paddle.x - paddle.w / 2, H - 40, paddle.w, 12, 6); c.fill();
      c.fillStyle = D.tint; c.fillRect(paddle.x - paddle.w / 2, H - 40, paddle.w, 4);
      drawP(c, G.parts);
      hintBar(c, P, 'A/D or mouse moves paddle · bounce orbs up through the green gate · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Too many dropped', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Deflection ace!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 5. ORBIT CAPTURE ==================
function mkOrbit(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const cx = W / 2 + 60, cy = H / 2, pr = 22;
  const mu = 2600000 + G.level * 0 + (D.seed % 5) * 260000;
  let phase, vel, ship, trail, attempts, capT, need, timeLeft, keys, launched;
  const Rb = 108 + (D.seed % 4) * 8;
  function build() {
    phase = { ang: 2.6, sp: 165 + (D.seed % 3) * 12 };
    ship = { x: 70, y: H / 2 + 40, vx: 0, vy: 0 };
    trail = []; attempts = 3; capT = 0; launched = false;
    timeLeft = 70; keys = {};
    hud();
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Capture <b>' + capT.toFixed(1) + '/3s</b></span><span>Tries <b>' + attempts + '</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function launch() {
    if (launched || G.over || G.won) return;
    ship.vx = Math.cos(phase.ang) * phase.sp;
    ship.vy = Math.sin(phase.ang) * phase.sp;
    launched = true; trail = []; xsfx('launch');
  }
  function fail(msg) {
    attempts--; xsfx('hit'); burst(G.parts, ship.x, ship.y, '#f87171', 14, 170);
    if (attempts <= 0) { loseLevel(G); hud(); return; }
    launched = false; capT = 0; ship = { x: 70, y: H / 2 + 40, vx: 0, vy: 0 }; trail = []; hud();
  }
  function onDown(e) {
    if (G.over) { retryLevel(G); hud(); return; }
    if (G.won || launched) return;
    const p = api.pointerPos(e, v.canvas, W, H);
    const dx = p.x - ship.x, dy = p.y - ship.y;
    phase.sp = clamp(Math.hypot(dx, dy) * 1.6, 60, 300);
    phase.ang = Math.atan2(dy, dx);
    launch();
  }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      const k = key.length === 1 ? key.toLowerCase() : key;
      keys[k] = down; keys[key] = down;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (G.over || G.won || launched) return;
      if (key === ' ') launch();
    },
    step(dt) {
      stepP(G.parts, dt, 0);
      if (!G.over && !G.won && !launched) {
        if (keys.ArrowLeft || keys.a) phase.ang -= 1.6 * dt;
        if (keys.ArrowRight || keys.d) phase.ang += 1.6 * dt;
        if (keys.ArrowUp || keys.w) phase.sp = clamp(phase.sp + 120 * dt, 60, 300);
        if (keys.ArrowDown || keys.s) phase.sp = clamp(phase.sp - 120 * dt, 60, 300);
      }
      if (G.over || G.won || !launched) return;
      timeLeft -= dt;
      if (timeLeft <= 0) { loseLevel(G); hud(); return; }
      const dx = ship.x - cx, dy = ship.y - cy;
      const r = Math.max(24, Math.hypot(dx, dy));
      const f = (mu + G.level * 160000) / (r * r);
      ship.vx += -dx / r * f * dt; ship.vy += -dy / r * f * dt;
      ship.x += ship.vx * dt; ship.y += ship.vy * dt;
      trail.push({ x: ship.x, y: ship.y });
      if (trail.length > 160) trail.shift();
      const d = Math.hypot(ship.x - cx, ship.y - cy);
      if (d < pr + 6) { fail('crash'); return; }
      if (ship.x < -70 || ship.x > W + 70 || ship.y < -70 || ship.y > H + 70) { fail('escape'); return; }
      if (Math.abs(d - Rb) < 15 && Math.hypot(ship.vx, ship.vy) < 260) {
        capT += dt;
        if (Math.random() < 0.5) burst(G.parts, ship.x, ship.y, D.tint, 1, 30);
        if (capT >= 3) {
          G.score += 250; winLevel(api, G, 150 + attempts * 80);
          hud(); return;
        }
        if (Math.floor(capT * 5) !== Math.floor((capT - dt) * 5)) hud();
      } else capT = Math.max(0, capT - dt * 1.5);
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      c.strokeStyle = D.tint; c.lineWidth = 2; c.globalAlpha = 0.7;
      circ(c, cx, cy, Rb); c.stroke(); c.globalAlpha = 1; c.lineWidth = 1;
      c.fillStyle = P.amber; circ(c, cx, cy, pr); c.fill();
      c.fillStyle = '#fff'; circ(c, cx - 6, cy - 6, 7); c.fill();
      c.strokeStyle = P.muted; c.globalAlpha = 0.6;
      trail.forEach(function (p) { c.fillStyle = P.sky; c.fillRect(p.x, p.y, 2, 2); });
      c.globalAlpha = 1;
      if (!launched && !G.won) {
        c.strokeStyle = D.tint; c.lineWidth = 2;
        c.beginPath(); c.moveTo(ship.x, ship.y);
        c.lineTo(ship.x + Math.cos(phase.ang) * phase.sp * 0.5, ship.y + Math.sin(phase.ang) * phase.sp * 0.5); c.stroke(); c.lineWidth = 1;
        c.fillStyle = P.ink; c.font = 'bold 11px system-ui';
        c.fillText('speed ' + Math.round(phase.sp), ship.x - 20, ship.y - 14);
      }
      c.fillStyle = P.sky;
      c.save(); c.translate(ship.x, ship.y); c.rotate(Math.atan2(ship.vy, ship.vx) || 0);
      c.beginPath(); c.moveTo(10, 0); c.lineTo(-6, -6); c.lineTo(-6, 6); c.closePath(); c.fill();
      c.restore();
      drawP(c, G.parts);
      hintBar(c, P, 'Arrows set slingshot vector · Space/click launches · park inside the ring · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Probe lost', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Orbit captured!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 6. WAVE-TUNE ==================
function mkTune(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 41);
  let tgt, cur, charge, timeLeft, keys;
  function build() {
    tgt = { f: 1.5 + R() * 2 + G.level * 0.4, a: 30 + R() * 40, ph: R() * 6.28 };
    cur = { f: 2, a: 40, ph: 0 };
    charge = 0; timeLeft = 60 + G.level * 6; keys = {};
    hud();
  }
  function err() {
    const df = (cur.f - tgt.f) / 4, da = (cur.a - tgt.a) / 70, dp = Math.atan2(Math.sin(cur.ph - tgt.ph), Math.cos(cur.ph - tgt.ph)) / 3.14;
    return Math.sqrt(df * df + da * da + dp * dp) / 1.74;
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Error <b>' + Math.round(err() * 100) + '%</b></span><span>Lock <b>' + Math.round(clamp(charge / 2, 0, 1) * 100) + '%</b></span><span>Time <b>' + Math.ceil(timeLeft) + 's</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function onDown() { if (G.over) { retryLevel(G); hud(); } }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      const k = key.length === 1 ? key.toLowerCase() : key;
      keys[k] = down; keys[key] = down;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
    },
    step(dt) {
      stepP(G.parts, dt, 200);
      if (G.over || G.won) return;
      timeLeft -= dt;
      if (timeLeft <= 0) { timeLeft = 0; loseLevel(G); hud(); return; }
      const r = (keys.Shift ? 0.25 : 1);
      if (keys.q) cur.f = clamp(cur.f - 1.4 * r * dt, 0.5, 7);
      if (keys.a) cur.f = clamp(cur.f + 1.4 * r * dt, 0.5, 7);
      if (keys.w) cur.a = clamp(cur.a + 26 * r * dt, 8, 90);
      if (keys.s) cur.a = clamp(cur.a - 26 * r * dt, 8, 90);
      if (keys.e) cur.ph += 2.2 * r * dt;
      if (keys.d) cur.ph -= 2.2 * r * dt;
      const e = err();
      if (e < 0.09) {
        charge += dt;
        if (Math.random() < 0.4) burst(G.parts, 60 + R() * 440, 180, D.tint, 1, 40);
        if (charge >= 2) { winLevel(api, G, 220 + Math.round(timeLeft) * 3); hud(); return; }
      } else charge = Math.max(0, charge - dt * 1.5);
      hud();
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      function wave(p, col, ghost) {
        c.strokeStyle = col; c.lineWidth = ghost ? 3 : 2; c.globalAlpha = ghost ? 0.45 : 1;
        c.beginPath();
        for (let x = 20; x <= W - 20; x += 4) {
          const y = 190 + Math.sin(x / 60 * p.f + p.ph) * p.a;
          if (x === 20) c.moveTo(x, y); else c.lineTo(x, y);
        }
        c.stroke(); c.globalAlpha = 1; c.lineWidth = 1;
      }
      wave(tgt, P.muted, true); wave(cur, D.tint, false);
      const e = err();
      c.fillStyle = e < 0.09 ? '#4ade80' : P.amber; c.font = 'bold 13px system-ui'; c.textAlign = 'center';
      c.fillText(e < 0.09 ? 'LOCKING… hold it!' : 'match the grey ghost wave', W / 2, 60);
      c.textAlign = 'left';
      c.fillStyle = P.panel; rr(c, W / 2 - 110, 280, 220, 12, 6); c.fill();
      c.fillStyle = D.tint; c.fillRect(W / 2 - 108, 282, 216 * clamp(1 - e, 0, 1), 8);
      drawP(c, G.parts);
      hintBar(c, P, 'Q/A freq · W/S amp · E/D phase (Shift=fine) · hold error < 9% · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Signal lost', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Frequency locked!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 7. CIRCUIT-BUILD ==================
function mkCircuit(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 53);
  const GW = 7, GH = 5, ox = 130, oy = 70, cs = 42;
  // piece: bitmask N=1 E=2 S=4 W=8. types: 3=I-h,5=I-v,6=NE,12=ES,9=NW,10=WN? use set below
  const TYPES = [3, 5, 6, 12, 9, 10, 11, 14];
  let grid, cur, timeLeft, rots, loads, src;
  function rot(m) { return ((m << 1) | (m >> 3)) & 15; }
  function build() {
    src = { x: 0, y: 2 };
    const nl = Math.min(3, 1 + Math.ceil(G.level / 2));
    loads = [];
    for (let i = 0; i < nl; i++) loads.push({ x: GW - 1, y: [0, 2, 4][i] });
    grid = [];
    for (let y = 0; y < GH; y++) { grid.push([]); for (let x = 0; x < GW; x++) grid[y].push(TYPES[Math.floor(R() * TYPES.length)]); }
    grid[src.y][src.x] = 2;
    loads.forEach(function (L) { grid[L.y][L.x] = 8; });
    cur = { x: 3, y: 2 };
    timeLeft = 80 + G.level * 8; rots = 0;
    hud();
  }
  function powered() {
    const seen = {};
    const q = [[src.x, src.y]];
    seen[src.x + ',' + src.y] = 1;
    const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], B = [1, 2, 4, 8], OP = [4, 8, 1, 2];
    while (q.length) {
      const n = q.pop(), x = n[0], y = n[1], m = grid[y][x];
      for (let d = 0; d < 4; d++) {
        if (!(m & B[d])) continue;
        const nx = x + DX[d], ny = y + DY[d];
        if (nx < 0 || ny < 0 || nx >= GW || ny >= GH) continue;
        if (!(grid[ny][nx] & OP[d])) continue;
        const k = nx + ',' + ny;
        if (!seen[k]) { seen[k] = 1; q.push([nx, ny]); }
      }
    }
    return seen;
  }
  function hud() {
    const n = powered();
    const lit = loads.filter(function (L) { return n[L.x + ',' + L.y]; }).length;
    hudNow(api, G, lvTag(G) + '<span>Lit <b>' + lit + '/' + loads.length + '</b></span><span>Rotations <b>' + rots + '</b></span><span>Time <b>' + Math.ceil(timeLeft) + 's</b></span>' + endSub(G, ''));
  }
  G.rebuild = build; build();
  function onDown(e) {
    if (G.over) { retryLevel(G); hud(); return; }
    if (G.won) return;
    const p = api.pointerPos(e, v.canvas, W, H);
    const x = Math.round((p.x - ox) / cs), y = Math.round((p.y - oy) / cs);
    if (x >= 0 && y >= 0 && x < GW && y < GH) { cur = { x: x, y: y }; rotate(); }
  }
  function rotate() {
    if (G.over || G.won) return;
    if (!((cur.x === src.x && cur.y === src.y) || loads.some(function (L) { return L.x === cur.x && L.y === cur.y; }))) {
      grid[cur.y][cur.x] = rot(grid[cur.y][cur.x]);
      rots++; xsfx('pop');
    }
    const n = powered();
    if (loads.every(function (L) { return n[L.x + ',' + L.y]; })) {
      G.score += 150; burst(G.parts, ox + GW * cs, oy + 2 * cs, '#fde047', 20, 180); xsfx('win');
      winLevel(api, G, 150 + Math.round(timeLeft) * 2 + Math.max(0, 60 - rots * 3));
    }
    hud();
  }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (G.over || G.won) return;
      if (key === 'ArrowLeft') cur.x = clamp(cur.x - 1, 0, GW - 1);
      else if (key === 'ArrowRight') cur.x = clamp(cur.x + 1, 0, GW - 1);
      else if (key === 'ArrowUp') cur.y = clamp(cur.y - 1, 0, GH - 1);
      else if (key === 'ArrowDown') cur.y = clamp(cur.y + 1, 0, GH - 1);
      else if (key === ' ') rotate();
    },
    step(dt) {
      stepP(G.parts, dt, 0);
      if (G.over || G.won) return;
      timeLeft -= dt;
      if (timeLeft <= 0) { timeLeft = 0; loseLevel(G); hud(); return; }
      if (Math.floor(timeLeft) !== Math.floor(timeLeft + dt)) hud();
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      const n = powered();
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      const DX = [0, 1, 0, -1], DY = [-1, 0, 1, 0], B = [1, 2, 4, 8];
      for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
        const px = ox + x * cs, py = oy + y * cs, m = grid[y][x];
        const on = n[x + ',' + y];
        c.fillStyle = on ? 'rgba(253,224,71,.16)' : P.panel;
        rr(c, px - 19, py - 19, 38, 38, 7); c.fill();
        c.strokeStyle = on ? '#fde047' : P.muted; c.lineWidth = on ? 5 : 4;
        c.beginPath();
        for (let d = 0; d < 4; d++) {
          if (m & B[d]) { c.moveTo(px, py); c.lineTo(px + DX[d] * 19, py + DY[d] * 19); }
        }
        c.stroke(); c.lineWidth = 1;
        c.fillStyle = on ? '#fde047' : P.muted; circ(c, px, py, 4); c.fill();
        if (x === cur.x && y === cur.y) { c.strokeStyle = D.tint; c.lineWidth = 2; rr(c, px - 21, py - 21, 42, 42, 8); c.stroke(); c.lineWidth = 1; }
      }
      c.fillStyle = P.sky; c.font = 'bold 12px system-ui'; c.textAlign = 'center';
      c.fillText('⚡', ox - 34, oy + 2 * cs + 5);
      loads.forEach(function (L) {
        const lit = n[L.x + ',' + L.y];
        c.fillStyle = lit ? '#fde047' : P.muted;
        starP(c, ox + L.x * cs + 34, oy + L.y * cs, 11); c.fill();
      });
      c.textAlign = 'left';
      drawP(c, G.parts);
      hintBar(c, P, 'Arrows move cursor · Space/click rotates wire · light every star · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Breaker tripped', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Grid online!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 8. PENDULUM ==================
function mkPendulum(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 67);
  const px = W / 2 - 60, py = 60, L = 190;
  let th, held, ball, tgt, throws, quota, scored, wind, tt;
  function build() {
    th = -0.9; tt = 0; held = true; ball = null;
    tgt = { x: 330 + R() * 170, w: 54 - G.level * 4 };
    throws = 5; scored = 0;
    quota = 220 + G.level * 90;
    wind = ((D.seed % 7) - 3) * 20;
    hud();
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Points <b>' + scored + '/' + quota + '</b></span><span>Throws <b>' + throws + '</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function release() {
    if (!held || G.over || G.won) return;
    if (throws <= 0) return;
    throws--;
    const w = 2.1 + G.level * 0.14;
    const om = w * 0.9 * Math.cos(tt * w);
    const vx = om * L * Math.cos(th), vy = -om * L * Math.sin(th);
    ball = { x: px + L * Math.sin(th), y: py + L * Math.cos(th), vx: vx, vy: vy };
    held = false; xsfx('launch'); hud();
  }
  function onDown() {
    if (G.over) { retryLevel(G); hud(); return; }
    if (!G.won) release();
  }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (key === ' ' && !G.over && !G.won) release();
    },
    step(dt) {
      stepP(G.parts, dt, 700);
      if (G.over || G.won) return;
      const w = 2.1 + G.level * 0.14;
      if (held) { tt += dt; th = 0.95 * Math.sin(tt * w); }
      else if (ball) {
        ball.vy += 900 * dt; ball.vx += wind * dt;
        ball.x += ball.vx * dt; ball.y += ball.vy * dt;
        if (ball.y >= H - 20) {
          const d = Math.abs(ball.x - tgt.x);
          let pts = 0;
          if (d < tgt.w * 0.2) pts = 150; else if (d < tgt.w * 0.5) pts = 100; else if (d < tgt.w) pts = 60; else if (d < tgt.w * 1.8) pts = 25;
          if (pts > 0) {
            scored += pts; G.score += pts;
            burst(G.parts, ball.x, H - 20, D.tint, 12, 150); xsfx(pts >= 100 ? 'collect' : 'thud');
          } else xsfx('thud');
          ball = null;
          if (scored >= quota) { winLevel(api, G, 150 + throws * 60); hud(); return; }
          if (throws <= 0) { loseLevel(G); hud(); return; }
          held = true; th = -0.9; hud();
        }
        if (ball && (ball.x < -20 || ball.x > W + 20)) {
          ball = null;
          if (throws <= 0) { loseLevel(G); hud(); return; }
          held = true; th = -0.9; hud();
        }
      }
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      c.fillStyle = P.panel; c.fillRect(0, H - 14, W, 14);
      const bx = px + L * Math.sin(th), by = py + L * Math.cos(th);
      c.fillStyle = D.tint;
      for (let i = -2; i <= 2; i++) { const tx = tgt.x + i * tgt.w * 0.2; circ(c, tx, H - 20, 3); c.fill(); }
      c.strokeStyle = D.tint; c.lineWidth = 3;
      c.beginPath(); c.moveTo(tgt.x - tgt.w, H - 14); c.lineTo(tgt.x - tgt.w, H - 34); c.moveTo(tgt.x + tgt.w, H - 14); c.lineTo(tgt.x + tgt.w, H - 34); c.stroke(); c.lineWidth = 1;
      c.strokeStyle = P.ink; c.lineWidth = 3;
      c.beginPath(); c.moveTo(px, py); c.lineTo(held ? bx : px, held ? by : py); c.stroke(); c.lineWidth = 1;
      c.fillStyle = P.ink; circ(c, px, py, 8); c.fill();
      if (held) { c.fillStyle = P.amber; circ(c, bx, by, 9); c.fill(); }
      if (ball) { c.fillStyle = P.amber; circ(c, ball.x, ball.y, 7); c.fill(); }
      c.fillStyle = P.sky; c.font = 'bold 11px system-ui';
      c.fillText('quota ' + scored + '/' + quota + ' · wind ' + wind, 12, H - 22);
      drawP(c, G.parts);
      hintBar(c, P, 'Space/click releases at the right instant · inner rings pay more · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Out of throws', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Bullseye timing!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 9. BUOYANCY ==================
function mkBuoy(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 79);
  let sub, vy, pump, band, charge, rings, hull, timeLeft, keys, cur, tt, ptrPump;
  function build() {
    sub = { x: 130 }; vy = 0; pump = false; ptrPump = false;
    band = { y: H / 2, h: 110 - G.level * 8 };
    charge = 0; hull = 3; timeLeft = 60 + G.level * 5; keys = {}; cur = 40 + (D.seed % 4) * 22; tt = 0;
    rings = [];
    for (let i = 0; i < 4 + G.level; i++) rings.push({ x: 90 + R() * 400, y: 70 + R() * 220, got: false, ph: R() * 6 });
    hud();
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Charge <b>' + Math.round(clamp(charge / 6, 0, 1) * 100) + '%</b></span><span>Hull <b>' + hull + '</b></span><span>Time <b>' + Math.ceil(timeLeft) + 's</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function onDown(down) {
    return function (e) {
      if (e && e.preventDefault) e.preventDefault();
      if (down && G.over) { retryLevel(G); hud(); return; }
      if (!G.over && !G.won) { ptrPump = down; if (down) xsfx('hum'); }
    };
  }
  const d1 = onDown(true), d2 = onDown(false);
  v.canvas.addEventListener('pointerdown', d1);
  v.canvas.addEventListener('pointerup', d2);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      const k = key.length === 1 ? key.toLowerCase() : key;
      keys[k] = down; keys[key] = down;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (key === ' ' && !G.over && !G.won) pump = true;
    },
    step(dt) {
      pump = !!(keys[' '] || ptrPump);
      stepP(G.parts, dt, -60);
      if (G.over || G.won) return;
      tt += dt; timeLeft -= dt;
      if (timeLeft <= 0) { loseLevel(G); hud(); return; }
      if (keys.ArrowLeft || keys.a) sub.x = clamp(sub.x - 200 * dt, 30, W - 30);
      if (keys.ArrowRight || keys.d) sub.x = clamp(sub.x + 200 * dt, 30, W - 30);
      const lift = pump ? -(560 + G.level * 20) : 0;
      vy += (600 + lift) * dt;
      vy += Math.sin(tt * 1.7) * cur * dt;
      vy *= (1 - 0.9 * dt);
      sub.y = clamp((sub.y === undefined ? H / 2 : sub.y) + vy * dt, 24, H - 20);
      if (sub.y <= 24 || sub.y >= H - 20) {
        if (Math.abs(vy) > 220) {
          hull--; burst(G.parts, sub.x, sub.y, '#f87171', 10, 140); xsfx('hit');
          if (hull <= 0) { loseLevel(G); hud(); return; }
          hud();
        }
        vy *= -0.4;
      }
      band.y = H / 2 + Math.sin(tt * 0.7) * 40;
      if (Math.abs(sub.y - band.y) < band.h / 2) {
        charge += dt;
        if (Math.random() < 0.3) burst(G.parts, sub.x + 14, sub.y, '#7dd3fc', 1, 30);
        if (charge >= 6) { winLevel(api, G, 200 + hull * 70 + Math.round(timeLeft) * 2); hud(); return; }
        if (Math.floor(charge * 4) !== Math.floor((charge - dt) * 4)) hud();
      }
      rings.forEach(function (r) {
        if (!r.got && Math.hypot(sub.x - r.x, sub.y - (r.y + Math.sin(tt * 2 + r.ph) * 8)) < 24) {
          r.got = true; G.score += 60; charge = Math.min(6, charge + 0.8);
          burst(G.parts, r.x, r.y, '#fbbf24', 12, 140); xsfx('collect'); hud();
        }
      });
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      const wg = c.createLinearGradient(0, 0, 0, H);
      wg.addColorStop(0, P.sky); wg.addColorStop(1, P.bg);
      c.fillStyle = wg; c.fillRect(0, 0, W, H);
      c.fillStyle = 'rgba(74,222,128,.18)'; c.fillRect(0, band.y - band.h / 2, W, band.h);
      c.strokeStyle = '#4ade80'; c.setLineDash([6, 6]);
      c.beginPath(); c.moveTo(0, band.y - band.h / 2); c.lineTo(W, band.y - band.h / 2); c.stroke();
      c.beginPath(); c.moveTo(0, band.y + band.h / 2); c.lineTo(W, band.y + band.h / 2); c.stroke();
      c.setLineDash([]);
      rings.forEach(function (r) {
        if (!r.got) { const ry = r.y + Math.sin(tt * 2 + r.ph) * 8; c.strokeStyle = '#fbbf24'; c.lineWidth = 3; circ(c, r.x, ry, 9); c.stroke(); c.lineWidth = 1; }
      });
      const sy = sub.y === undefined ? H / 2 : sub.y;
      if (pump) { for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(255,255,255,.5)'; circ(c, sub.x - 8 + i * 5, sy + 16 + ((tt * 90 + i * 9) % 26), 2.5); c.fill(); } }
      c.fillStyle = D.tint; rr(c, sub.x - 20, sy - 10, 40, 20, 9); c.fill();
      c.fillStyle = P.ink; c.fillRect(sub.x - 4, sy - 18, 8, 8);
      c.fillStyle = P.panel; rr(c, 12, H - 40, 130, 12, 6); c.fill();
      c.fillStyle = '#4ade80'; c.fillRect(14, H - 38, 126 * clamp(charge / 6, 0, 1), 8);
      drawP(c, G.parts);
      hintBar(c, P, 'Hold Space/touch to pump lift · A/D steers · hover inside the green band · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Hull breached', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Perfect trim!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', d1); v.canvas.removeEventListener('pointerup', d2); }
  };
}
// ================== 10. SPRING SHOT ==================
function mkSpring(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 91);
  let k, comp, proj, tgt, shots, hits, need, heat, timeLeft;
  function build() {
    k = 60; comp = 40; proj = null; heat = 0;
    tgt = { x: 330 + R() * 170, w: 30 - Math.min(12, G.level * 2) };
    shots = 6; hits = 0; need = 2 + Math.ceil(G.level / 2);
    timeLeft = 75;
    hud();
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Hits <b>' + hits + '/' + need + '</b></span><span>Shots <b>' + shots + '</b></span><span>Heat <b>' + Math.round(heat) + '%</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function fire() {
    if (G.over || G.won || proj || shots <= 0 || heat >= 100) return;
    shots--;
    const v0 = Math.sqrt(k * 14 * (comp / 60)) * 3.1;
    proj = { x: 70, y: H - 60, vx: Math.cos(-0.7) * v0, vy: Math.sin(-0.7) * v0 };
    heat = clamp(heat + comp * 0.9, 0, 100);
    xsfx('launch'); hud();
  }
  function onDown() {
    if (G.over) { retryLevel(G); hud(); return; }
    if (!G.won) fire();
  }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (G.over || G.won) return;
      if (key === 'ArrowUp') k = clamp(k + 6, 30, 130);
      else if (key === 'ArrowDown') k = clamp(k - 6, 30, 130);
      else if (key === 'ArrowRight') comp = clamp(comp + 5, 15, 80);
      else if (key === 'ArrowLeft') comp = clamp(comp - 5, 15, 80);
      else if (key === ' ') fire();
    },
    step(dt) {
      stepP(G.parts, dt, 500);
      if (G.over || G.won) return;
      heat = Math.max(0, heat - 14 * dt);
      timeLeft -= dt;
      if (timeLeft <= 0) { loseLevel(G); hud(); return; }
      if (proj) {
        proj.vy += 880 * dt;
        proj.x += proj.vx * dt; proj.y += proj.vy * dt;
        if (proj.y >= H - 16) {
          if (Math.abs(proj.x - tgt.x) < tgt.w) {
            hits++; G.score += 120;
            burst(G.parts, proj.x, H - 16, D.tint, 14, 160); xsfx('collect');
            if (hits >= need) { winLevel(api, G, 160 + shots * 55); hud(); return; }
          } else { burst(G.parts, proj.x, H - 16, '#94a3b8', 6, 90); xsfx('thud'); }
          proj = null; hud();
        } else if (proj.x > W + 20) {
          proj = null; xsfx('thud'); hud();
        }
      }
      if (shots <= 0 && !proj && hits < need) { loseLevel(G); hud(); }
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      c.fillStyle = P.panel; c.fillRect(0, H - 16, W, 16);
      c.fillStyle = D.tint; c.fillRect(tgt.x - tgt.w, H - 30, tgt.w * 2, 14);
      c.fillStyle = '#fff'; c.fillRect(tgt.x - tgt.w * 0.4, H - 30, tgt.w * 0.8, 14);
      const coils = 6, cw = comp * 1.4;
      c.strokeStyle = P.ink; c.lineWidth = 3;
      c.beginPath();
      for (let i = 0; i <= coils * 2; i++) {
        const x = 30 + (cw / (coils * 2)) * i, y = (H - 60) + (i % 2 ? -12 : 12);
        if (i === 0) c.moveTo(30, H - 60); else c.lineTo(x, y);
      }
      c.stroke(); c.lineWidth = 1;
      c.fillStyle = P.amber; rr(c, 30 + cw - 8, H - 72, 16, 24, 4); c.fill();
      if (proj) { c.fillStyle = P.ink; circ(c, proj.x, proj.y, 6); c.fill(); }
      c.fillStyle = P.ink; c.font = 'bold 11px system-ui';
      c.fillText('stiffness k=' + k + '   pull=' + comp + (heat >= 100 ? '   OVERHEAT — venting…' : ''), 200, H - 24);
      c.fillStyle = P.panel; rr(c, 200, 40, 160, 12, 6); c.fill();
      c.fillStyle = heat > 70 ? P.bad : P.amber; c.fillRect(202, 42, 156 * clamp(heat / 100, 0, 1), 8);
      drawP(c, G.parts);
      hintBar(c, P, 'Up/Down stiffness · Left/Right pull · Space/click fires · mind the heat · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Spring sprung', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Spring calibrated!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 11. MAGNETISM ==================
function mkMagnet(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 103);
  let ship, mags, spikes, goal, pol, hull, stars, timeLeft, keys;
  function build() {
    ship = { x: 60, y: H - 60, vx: 0, vy: 0 };
    mags = [];
    const nm = 3 + Math.min(3, G.level);
    for (let i = 0; i < nm; i++) mags.push({ x: 120 + R() * 380, y: 60 + R() * 240, pol: R() < 0.5 ? 1 : -1, s: 90000 + G.level * 15000 });
    spikes = [];
    for (let i = 0; i < 2 + G.level; i++) spikes.push({ x: 120 + R() * 380, y: 60 + R() * 240, hit: false });
    goal = { x: 480 + R() * 40, y: 50 + R() * 60 };
    pol = 1; hull = 3; timeLeft = 70 + G.level * 5; keys = {}; stars = 0;
    hud();
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Polarity <b>' + (pol > 0 ? 'N+' : 'S−') + '</b></span><span>Hull <b>' + hull + '</b></span><span>Time <b>' + Math.ceil(timeLeft) + 's</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function onDown() {
    if (G.over) { retryLevel(G); hud(); return; }
    if (!G.over && !G.won) { pol *= -1; xsfx('zap'); hud(); }
  }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      const k = key.length === 1 ? key.toLowerCase() : key;
      keys[k] = down; keys[key] = down;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (key === ' ' && !G.over && !G.won) { pol *= -1; xsfx('zap'); hud(); }
    },
    step(dt) {
      stepP(G.parts, dt, 0);
      if (G.over || G.won) return;
      timeLeft -= dt;
      if (timeLeft <= 0) { loseLevel(G); hud(); return; }
      const th = 300;
      if (keys.ArrowLeft || keys.a) ship.vx -= th * dt;
      if (keys.ArrowRight || keys.d) ship.vx += th * dt;
      if (keys.ArrowUp || keys.w) ship.vy -= th * dt;
      if (keys.ArrowDown || keys.s) ship.vy += th * dt;
      mags.forEach(function (m) {
        const dx = ship.x - m.x, dy = ship.y - m.y;
        const r = Math.max(30, Math.hypot(dx, dy));
        const f = Math.min(900, m.s / (r * r)) * (m.pol === pol ? 1 : -1);
        ship.vx += dx / r * f * dt; ship.vy += dy / r * f * dt;
      });
      ship.vx *= (1 - 0.7 * dt); ship.vy *= (1 - 0.7 * dt);
      ship.x = clamp(ship.x + ship.vx * dt, 14, W - 14);
      ship.y = clamp(ship.y + ship.vy * dt, 30, H - 14);
      spikes.forEach(function (s) {
        if (!s.hit && Math.hypot(ship.x - s.x, ship.y - s.y) < 20) {
          s.hit = true; hull--; G.score = Math.max(0, G.score - 40);
          burst(G.parts, s.x, s.y, '#f87171', 12, 150); xsfx('hit');
          if (hull <= 0) { loseLevel(G); hud(); return; }
          hud();
        }
      });
      if (Math.hypot(ship.x - goal.x, ship.y - goal.y) < 26) {
        winLevel(api, G, 220 + hull * 70 + Math.round(timeLeft) * 2); hud(); return;
      }
      if (Math.floor(timeLeft * 2) !== Math.floor((timeLeft + dt) * 2)) hud();
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      mags.forEach(function (m) {
        c.strokeStyle = m.pol > 0 ? '#f87171' : P.sky; c.globalAlpha = 0.35;
        for (let i = 1; i <= 3; i++) { circ(c, m.x, m.y, i * 18); c.stroke(); }
        c.globalAlpha = 1;
        c.fillStyle = m.pol > 0 ? '#f87171' : P.sky;
        circ(c, m.x, m.y, 13); c.fill();
        c.fillStyle = '#fff'; c.font = 'bold 12px system-ui'; c.textAlign = 'center';
        c.fillText(m.pol > 0 ? 'N' : 'S', m.x, m.y + 4); c.textAlign = 'left';
      });
      spikes.forEach(function (s) {
        if (!s.hit) {
          c.fillStyle = P.bad;
          c.beginPath(); c.moveTo(s.x, s.y - 10); c.lineTo(s.x + 9, s.y + 8); c.lineTo(s.x - 9, s.y + 8); c.closePath(); c.fill();
        }
      });
      c.fillStyle = '#4ade80'; starP(c, goal.x, goal.y, 14); c.fill();
      c.fillStyle = pol > 0 ? '#f87171' : P.sky;
      c.save(); c.translate(ship.x, ship.y); c.rotate(Math.atan2(ship.vy, ship.vx) || 0);
      c.beginPath(); c.moveTo(11, 0); c.lineTo(-7, -7); c.lineTo(-7, 7); c.closePath(); c.fill();
      c.restore();
      c.fillStyle = '#fff'; circ(c, ship.x - 2, ship.y - 2, 2); c.fill();
      drawP(c, G.parts);
      hintBar(c, P, 'Arrows/WASD thrust · Space/click flips polarity · same repels, opposites attract · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Hull shredded', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Field mastered!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 12. OPTICS ==================
function mkOptic(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 115);
  let mirrors, sel, sensor, blocks, dwell, timeLeft;
  function build() {
    mirrors = [
      { x: 220 + R() * 60, y: 120 + R() * 60, a: 0.6 + R() * 0.6, len: 64 },
      { x: 360 + R() * 60, y: 170 + R() * 60, a: -0.5 - R() * 0.6, len: 64 }
    ];
    if (G.level >= 3) mirrors.push({ x: 280 + R() * 80, y: 90 + R() * 40, a: R() * 3, len: 56 });
    sensor = { x: 500 + R() * 30, y: 90 + R() * 200 };
    blocks = [];
    for (let i = 0; i < 1 + G.level; i++) blocks.push({ x: 180 + R() * 260, y: 80 + R() * 200, w: 14 + R() * 20, h: 14 + R() * 20 });
    sel = 0; dwell = 0; timeLeft = 85 + G.level * 6;
    hud();
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Dwell <b>' + dwell.toFixed(1) + '/1.5s</b></span><span>Mirror <b>' + (sel + 1) + '/' + mirrors.length + '</b></span><span>Time <b>' + Math.ceil(timeLeft) + 's</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function trace() {
    const pts = [{ x: 20, y: 180 }];
    let dx = 1, dy = 0;
    for (let b = 0; b < 8; b++) {
      const o = pts[pts.length - 1];
      let best = null;
      mirrors.forEach(function (m) {
        const mx = Math.cos(m.a), my = Math.sin(m.a);
        const denom = dx * (-my) - dy * mx;
        if (Math.abs(denom) < 1e-6) return;
        const ox = m.x - o.x, oy = m.y - o.y;
        const t = (ox * (-my) - oy * mx) / denom;
        const u = (dx * oy - dy * ox) / denom;
        if (t > 4 && Math.abs(u) < m.len / 2) {
          if (!best || t < best.t) best = { t: t, m: m };
        }
      });
      let wall = null;
      if (dx > 0) wall = (W + 10 - o.x) / dx;
      else if (dx < 0) wall = (10 - o.x) / dx;
      else wall = 1e9;
      if (dy > 0) wall = Math.min(wall, (H + 10 - o.y) / dy);
      else if (dy < 0) wall = Math.min(wall, (10 - o.y) / dy);
      let bhit = null;
      blocks.forEach(function (bl) {
        if (dx !== 0) {
          [bl.x - bl.w / 2, bl.x + bl.w / 2].forEach(function (ex) {
            const t = (ex - o.x) / dx;
            if (t > 4) { const y = o.y + dy * t; if (y > bl.y - bl.h / 2 && y < bl.y + bl.h / 2 && (!bhit || t < bhit)) bhit = t; }
          });
        }
        if (dy !== 0) {
          [bl.y - bl.h / 2, bl.y + bl.h / 2].forEach(function (ey) {
            const t = (ey - o.y) / dy;
            if (t > 4) { const x = o.x + dx * t; if (x > bl.x - bl.w / 2 && x < bl.x + bl.w / 2 && (!bhit || t < bhit)) bhit = t; }
          });
        }
      });
      if (best && best.t < wall && (!bhit || best.t < bhit)) {
        const hx = o.x + dx * best.t, hy = o.y + dy * best.t;
        pts.push({ x: hx, y: hy });
        const nx = -Math.sin(best.m.a), ny = Math.cos(best.m.a);
        let s = 1;
        if (dx * nx + dy * ny > 0) { s = -1; }
        const nnx = nx * s, nny = ny * s;
        const d = dx * nnx + dy * nny;
        dx = dx - 2 * d * nnx; dy = dy - 2 * d * nny;
        const l = Math.hypot(dx, dy); dx /= l; dy /= l;
      } else if (bhit && bhit < wall) {
        pts.push({ x: o.x + dx * bhit, y: o.y + dy * bhit });
        break;
      } else {
        pts.push({ x: o.x + dx * wall, y: o.y + dy * wall });
        break;
      }
    }
    return pts;
  }
  function onDown(e) {
    if (G.over) { retryLevel(G); hud(); return; }
    if (G.won) return;
    const p = api.pointerPos(e, v.canvas, W, H);
    let bi = 0, bd = 1e9;
    mirrors.forEach(function (m, i) { const d = Math.hypot(p.x - m.x, p.y - m.y); if (d < bd) { bd = d; bi = i; } });
    if (bd < 70) { sel = bi; mirrors[sel].a = Math.atan2(p.y - mirrors[sel].y, p.x - mirrors[sel].x); }
  }
  function onMove(e) {
    if (G.over || G.won || !e.buttons) return;
    const p = api.pointerPos(e, v.canvas, W, H);
    mirrors[sel].a = Math.atan2(p.y - mirrors[sel].y, p.x - mirrors[sel].x);
  }
  v.canvas.addEventListener('pointerdown', onDown);
  v.canvas.addEventListener('pointermove', onMove);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (G.over || G.won) return;
      if (key === 'Tab' || key === '1' || key === '2' || key === '3') { sel = (sel + 1) % mirrors.length; hud(); }
      else if (key === 'ArrowLeft') mirrors[sel].a -= 0.07;
      else if (key === 'ArrowRight') mirrors[sel].a += 0.07;
    },
    step(dt) {
      stepP(G.parts, dt, 0);
      if (G.over || G.won) return;
      timeLeft -= dt;
      if (timeLeft <= 0) { loseLevel(G); hud(); return; }
      const pts = trace();
      let hitS = false;
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i], b = pts[i + 1];
        const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1;
        const t = clamp(((sensor.x - a.x) * dx + (sensor.y - a.y) * dy) / (L * L), 0, 1);
        if (Math.hypot(sensor.x - (a.x + dx * t), sensor.y - (a.y + dy * t)) < 16) { hitS = true; break; }
      }
      if (hitS) {
        dwell += dt;
        if (Math.random() < 0.5) burst(G.parts, sensor.x, sensor.y, '#fde047', 2, 60);
        if (dwell >= 1.5) { winLevel(api, G, 240 + Math.round(timeLeft) * 3); hud(); return; }
        if (Math.floor(dwell * 4) !== Math.floor((dwell - dt) * 4)) hud();
      } else dwell = Math.max(0, dwell - dt * 2);
      if (Math.floor(timeLeft) !== Math.floor(timeLeft + dt)) hud();
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      blocks.forEach(function (bl) { c.fillStyle = P.panel; rr(c, bl.x - bl.w / 2, bl.y - bl.h / 2, bl.w, bl.h, 4); c.fill(); });
      const pts = trace();
      c.strokeStyle = '#f87171'; c.lineWidth = 2; c.globalAlpha = 0.9;
      c.beginPath(); c.moveTo(pts[0].x, pts[0].y);
      pts.slice(1).forEach(function (p) { c.lineTo(p.x, p.y); });
      c.stroke(); c.globalAlpha = 1; c.lineWidth = 1;
      c.fillStyle = '#f87171'; circ(c, 20, 180, 6); c.fill();
      mirrors.forEach(function (m, i) {
        const mx = Math.cos(m.a) * m.len / 2, my = Math.sin(m.a) * m.len / 2;
        c.strokeStyle = i === sel ? D.tint : P.sky; c.lineWidth = i === sel ? 6 : 5;
        c.beginPath(); c.moveTo(m.x - mx, m.y - my); c.lineTo(m.x + mx, m.y + my); c.stroke(); c.lineWidth = 1;
        c.fillStyle = P.ink; circ(c, m.x, m.y, 4); c.fill();
      });
      c.fillStyle = dwell > 0 ? '#4ade80' : P.muted;
      starP(c, sensor.x, sensor.y, 13); c.fill();
      c.fillStyle = P.ink; c.font = 'bold 11px system-ui';
      c.fillText('Tab selects mirror · drag/←→ rotates', 200, H - 12);
      drawP(c, G.parts);
      hintBar(c, P, 'Guide the red beam into the sensor and hold 1.5s · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Lamp burned out', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Beam aligned!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove); }
  };
}
// ================== 13. RING DODGE ==================
function mkDodge(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 127);
  const cx = W / 2, cy = H / 2 + 10, rings = [66, 102, 138];
  let ang, ring, debris, stars, hits, timeLeft, need, keys, spawnT;
  function build() {
    ang = 0; ring = 1; debris = []; stars = [];
    hits = 3; timeLeft = 26 + G.level * 5; keys = {}; spawnT = 0.4;
    for (let i = 0; i < 3 + G.level; i++) stars.push({ a: R() * 6.28, r: i % 3, got: false });
    hud();
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Survive <b>' + Math.ceil(timeLeft) + 's</b></span><span>Hits <b>' + hits + '</b></span><span>Stars <b>' + stars.filter(function (s) { return s.got; }).length + '/' + stars.length + '</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function onDown(e) {
    if (G.over) { retryLevel(G); hud(); return; }
    if (G.won) return;
    const p = api.pointerPos(e, v.canvas, W, H);
    ring = Math.abs(p.y - cy) < 30 && p.x < cx ? ring : (p.y < cy ? Math.max(0, ring - 1) : Math.min(2, ring + 1));
    xsfx('pop');
  }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      const k = key.length === 1 ? key.toLowerCase() : key;
      keys[k] = down; keys[key] = down;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (G.over || G.won) return;
      if (key === 'ArrowUp' || key === 'w') { ring = Math.max(0, ring - 1); xsfx('pop'); }
      if (key === 'ArrowDown' || key === 's') { ring = Math.min(2, ring + 1); xsfx('pop'); }
    },
    step(dt) {
      stepP(G.parts, dt, 0);
      if (G.over || G.won) return;
      ang += (1.5 + G.level * 0.22) * dt;
      timeLeft -= dt;
      if (timeLeft <= 0) {
        const bonus = stars.every(function (s) { return s.got; }) ? 200 : stars.filter(function (s) { return s.got; }).length * 40;
        G.score += bonus; winLevel(api, G, 180 + hits * 60); hud(); return;
      }
      spawnT -= dt;
      if (spawnT <= 0) {
        spawnT = Math.max(0.35, 1.05 - G.level * 0.1);
        debris.push({ a: ang + 3.14 + R() * 0.8, r: Math.floor(R() * 3), w: -(0.9 + R() * 0.7 + G.level * 0.1) });
      }
      const sx = cx + Math.cos(ang) * rings[ring], sy = cy + Math.sin(ang) * rings[ring];
      debris.forEach(function (d) {
        d.a += d.w * dt;
        const dx = cx + Math.cos(d.a) * rings[d.r], dy = cy + Math.sin(d.a) * rings[d.r];
        if (d.r === ring && Math.hypot(sx - dx, sy - dy) < 20) {
          d.dead = true; hits--;
          burst(G.parts, sx, sy, '#f87171', 12, 150); xsfx('hit');
          if (hits <= 0) { loseLevel(G); }
          hud();
        }
        if (Math.abs(d.a - ang) > 9) d.dead = true;
      });
      debris = debris.filter(function (d) { return !d.dead; });
      stars.forEach(function (s) {
        if (!s.got) {
          s.a += 0.25 * dt;
          const gx = cx + Math.cos(s.a) * rings[s.r], gy = cy + Math.sin(s.a) * rings[s.r];
          if (Math.hypot(sx - gx, sy - gy) < 22) {
            s.got = true; G.score += 40;
            burst(G.parts, gx, gy, '#fbbf24', 10, 120); xsfx('collect'); hud();
          }
        }
      });
      if (Math.floor(timeLeft * 2) !== Math.floor((timeLeft + dt) * 2)) hud();
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      rings.forEach(function (r, i) {
        c.strokeStyle = i === ring ? D.tint : P.faint; c.lineWidth = i === ring ? 3 : 1;
        circ(c, cx, cy, r); c.stroke(); c.lineWidth = 1;
      });
      c.fillStyle = P.amber; circ(c, cx, cy, 18); c.fill();
      stars.forEach(function (s) {
        if (!s.got) {
          const gx = cx + Math.cos(s.a) * rings[s.r], gy = cy + Math.sin(s.a) * rings[s.r];
          c.fillStyle = '#fbbf24'; starP(c, gx, gy, 8); c.fill();
        }
      });
      debris.forEach(function (d) {
        const dx = cx + Math.cos(d.a) * rings[d.r], dy = cy + Math.sin(d.a) * rings[d.r];
        c.fillStyle = P.bad; circ(c, dx, dy, 9); c.fill();
      });
      const sx = cx + Math.cos(ang) * rings[ring], sy = cy + Math.sin(ang) * rings[ring];
      c.fillStyle = P.sky; circ(c, sx, sy, 9); c.fill();
      c.fillStyle = '#fff'; circ(c, sx - 2, sy - 2, 3); c.fill();
      drawP(c, G.parts);
      hintBar(c, P, 'Up/Down or tap top/bottom half switches ring · outlive the clock · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Orbit decayed', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Clean orbit!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 14. DEMOLITION ==================
function mkDemo(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 139);
  const gy = H - 16;
  let ang, pow, balls, blocks, shots, quota;
  function build() {
    ang = -0.5; pow = 460; balls = [];
    blocks = [];
    const cols = 3 + Math.min(2, Math.ceil(G.level / 2)), rows = 3 + Math.min(3, G.level);
    const bw = 46, bh = 20, bx = 400;
    for (let r = 0; r < rows; r++) for (let q = 0; q < cols; q++) {
      blocks.push({ x: bx + q * (bw + 2), y: gy - bh / 2 - r * bh, w: bw, h: bh, vx: 0, vy: 0, dead: false, settled: true });
    }
    shots = 5 + G.level;
    quota = Math.floor(blocks.length * (0.55 + G.level * 0.05));
    hud();
  }
  function hud() {
    const rub = blocks.filter(function (b) { return b.dead; }).length;
    hudNow(api, G, lvTag(G) + '<span>Rubble <b>' + rub + '/' + quota + '</b></span><span>Shots <b>' + shots + '</b></span>' + endSub(G, ''));
  }
  G.rebuild = build; build();
  function fire() {
    if (G.over || G.won || shots <= 0) return;
    shots--;
    balls.push({ x: 40, y: gy - 30, vx: Math.cos(ang) * pow, vy: Math.sin(ang) * pow });
    xsfx('launch'); hud();
  }
  function support(b) {
    if (b.y + b.h / 2 >= gy - 1) return true;
    return blocks.some(function (o) {
      return !o.dead && o !== b && Math.abs(o.y - (b.y + b.h)) < 6 && Math.abs(o.x - b.x) < (o.w + b.w) / 2 * 0.4;
    });
  }
  function onDown(e) {
    if (G.over) { retryLevel(G); hud(); return; }
    if (G.won) return;
    const p = api.pointerPos(e, v.canvas, W, H);
    ang = clamp(Math.atan2(p.y - (gy - 30), p.x - 40), -1.4, -0.1);
    fire();
  }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (G.over || G.won) return;
      if (key === 'ArrowUp') ang = clamp(ang - 0.05, -1.4, -0.1);
      else if (key === 'ArrowDown') ang = clamp(ang + 0.05, -1.4, -0.1);
      else if (key === 'ArrowRight') pow = clamp(pow + 20, 250, 700);
      else if (key === 'ArrowLeft') pow = clamp(pow - 20, 250, 700);
      else if (key === ' ') fire();
    },
    step(dt) {
      stepP(G.parts, dt, 900);
      if (G.over || G.won) return;
      for (let i = balls.length - 1; i >= 0; i--) {
        const b = balls[i];
        b.vy += 900 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
        blocks.forEach(function (bl) {
          if (!bl.dead && Math.abs(b.x - bl.x) < bl.w / 2 + 5 && Math.abs(b.y - bl.y) < bl.h / 2 + 5) {
            bl.vx += b.vx * 0.35; bl.vy += b.vy * 0.3 - 60; bl.settled = false;
            b.vx *= 0.3; b.vy *= 0.3;
            burst(G.parts, b.x, b.y, D.tint, 6, 120); xsfx('hit');
          }
        });
        if (b.y > gy - 4 || b.x > W + 20) balls.splice(i, 1);
      }
      blocks.forEach(function (bl) {
        if (bl.dead) return;
        if (!bl.settled || !support(bl)) {
          bl.settled = false;
          bl.vy += 900 * dt; bl.x += bl.vx * dt; bl.y += bl.vy * dt;
          bl.vx *= (1 - 0.4 * dt);
          if (bl.y + bl.h / 2 >= gy) { bl.dead = true; G.score += 40; burst(G.parts, bl.x, gy, '#94a3b8', 10, 140); xsfx('thud'); }
          if (bl.x < -30 || bl.x > W + 30) { bl.dead = true; G.score += 40; xsfx('thud'); }
        }
      });
      const rub = blocks.filter(function (b) { return b.dead; }).length;
      if (rub >= quota) { winLevel(api, G, 160 + shots * 55); hud(); return; }
      if (shots <= 0 && balls.length === 0 && blocks.every(function (b) { return b.dead || b.settled; })) { loseLevel(G); hud(); return; }
      if (Math.random() < 0.06) hud();
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      c.fillStyle = P.panel; c.fillRect(0, gy, W, H - gy);
      c.fillStyle = P.muted; c.fillRect(300, gy - 90, 8, 90);
      blocks.forEach(function (bl) {
        if (bl.dead) return;
        c.fillStyle = bl.settled ? D.tint : P.amber;
        rr(c, bl.x - bl.w / 2, bl.y - bl.h / 2, bl.w, bl.h, 3); c.fill();
      });
      balls.forEach(function (b) { c.fillStyle = P.ink; circ(c, b.x, b.y, 6); c.fill(); });
      c.save(); c.translate(40, gy - 30); c.rotate(ang);
      c.fillStyle = P.ink; rr(c, -8, -6, 40, 12, 5); c.fill();
      c.restore();
      drawP(c, G.parts);
      hintBar(c, P, 'Arrows aim/power · Space/click fires · topple rubble past quota · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Structure stands', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Demolished!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 15. SIEGE ==================
function mkSiege(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 151);
  const gy = H - 16, wallX = 380;
  let ang, pow, rocks, tgts, wall, shots, wind;
  function build() {
    ang = -0.85; pow = 470; rocks = [];
    tgts = [];
    const n = 2 + G.level;
    for (let i = 0; i < n; i++) tgts.push({ x: 420 + R() * 110, y: gy - 20 - R() * 60, hit: false, w: 22, h: 40 });
    wall = { hp: 3 + G.level, max: 3 + G.level };
    shots = 7 + G.level;
    wind = ((D.seed % 7) - 3) * 22;
    hud();
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Rocks <b>' + shots + '</b></span><span>Targets <b>' + tgts.filter(function (x) { return x.hit; }).length + '/' + tgts.length + '</b></span><span>Wall <b>' + wall.hp + '</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function fire() {
    if (G.over || G.won || shots <= 0) return;
    shots--;
    rocks.push({ x: 50, y: gy - 46, vx: Math.cos(ang) * pow, vy: Math.sin(ang) * pow });
    xsfx('launch'); hud();
  }
  function onDown(e) {
    if (G.over) { retryLevel(G); hud(); return; }
    if (G.won) return;
    const p = api.pointerPos(e, v.canvas, W, H);
    ang = clamp(Math.atan2(p.y - (gy - 46), p.x - 50), -1.5, -0.15);
    fire();
  }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (G.over || G.won) return;
      if (key === 'ArrowUp') ang = clamp(ang - 0.05, -1.5, -0.15);
      else if (key === 'ArrowDown') ang = clamp(ang + 0.05, -1.5, -0.15);
      else if (key === 'ArrowRight') pow = clamp(pow + 20, 250, 680);
      else if (key === 'ArrowLeft') pow = clamp(pow - 20, 250, 680);
      else if (key === ' ') fire();
    },
    step(dt) {
      stepP(G.parts, dt, 900);
      if (G.over || G.won) return;
      for (let i = rocks.length - 1; i >= 0; i--) {
        const b = rocks[i];
        b.vy += 900 * dt; b.vx += wind * dt;
        b.x += b.vx * dt; b.y += b.vy * dt;
        let dead = false;
        if (wall.hp > 0 && b.x > wallX - 8 && b.x < wallX + 8 && b.y > gy - 150 && b.y < gy) {
          wall.hp--; dead = true;
          burst(G.parts, wallX, b.y, '#94a3b8', 12, 150); xsfx('hit'); hud();
        }
        tgts.forEach(function (t) {
          if (!t.hit && !dead && Math.abs(b.x - t.x) < t.w / 2 + 5 && b.y > t.y - t.h && b.y < t.y + 8) {
            t.hit = true; dead = true; G.score += 120;
            burst(G.parts, t.x, t.y - 20, D.tint, 16, 180); xsfx('collect'); hud();
          }
        });
        if (b.y >= gy - 4) { dead = true; burst(G.parts, b.x, gy - 4, '#94a3b8', 5, 80); }
        if (b.x > W + 20) dead = true;
        if (dead) rocks.splice(i, 1);
      }
      if (tgts.every(function (t) { return t.hit; })) { winLevel(api, G, 180 + shots * 55 + wall.hp * 20); hud(); return; }
      if (shots <= 0 && rocks.length === 0) { loseLevel(G); hud(); }
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      c.fillStyle = P.panel; c.fillRect(0, gy, W, H - gy);
      tgts.forEach(function (t) {
        if (t.hit) return;
        c.fillStyle = D.tint; rr(c, t.x - t.w / 2, t.y - t.h, t.w, t.h, 3); c.fill();
        c.fillStyle = P.bad; c.fillRect(t.x - 3, t.y - t.h - 12, 6, 12);
      });
      if (wall.hp > 0) {
        const wh = 150, frac = wall.hp / wall.max;
        c.fillStyle = P.muted; c.fillRect(wallX - 8, gy - wh, 16, wh);
        c.fillStyle = frac > 0.5 ? P.sky : (frac > 0.25 ? P.amber : P.bad);
        c.fillRect(wallX - 8, gy - wh, 16, wh);
        c.fillStyle = P.ink; c.font = 'bold 11px system-ui'; c.textAlign = 'center';
        c.fillText(wall.hp, wallX, gy - wh - 6); c.textAlign = 'left';
      }
      rocks.forEach(function (b) { c.fillStyle = P.ink; circ(c, b.x, b.y, 6); c.fill(); });
      c.save(); c.translate(50, gy - 46); c.rotate(ang);
      c.fillStyle = '#92400e'; rr(c, -6, -5, 42, 10, 4); c.fill();
      c.restore();
      c.fillStyle = '#92400e'; c.fillRect(42, gy - 46, 16, 46);
      drawP(c, G.parts);
      hintBar(c, P, 'Arc over the wall · breach it or lob past it · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Castle holds', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Castle stormed!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 16. MARBLE MAZE ==================
function mkMarble(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 163);
  let ball, tilt, walls, holes, goal, lives, timeLeft, keys;
  function build() {
    ball = { x: 40, y: 60, vx: 0, vy: 0 };
    tilt = { x: 0, y: 0 };
    walls = [];
    for (let i = 0; i < 9 + G.level; i++) {
      const horiz = R() < 0.5;
      walls.push({ x: 90 + R() * 400, y: 60 + R() * 240, w: horiz ? 60 + R() * 90 : 10, h: horiz ? 10 : 60 + R() * 70 });
    }
    holes = [];
    for (let i = 0; i < 2 + G.level; i++) holes.push({ x: 120 + R() * 380, y: 70 + R() * 220 });
    goal = { x: 500, y: 300 };
    lives = 3; timeLeft = 55 + G.level * 10; keys = {};
    hud();
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Lives <b>' + lives + '</b></span><span>Time <b>' + Math.ceil(timeLeft) + 's</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function onDown() { if (G.over) { retryLevel(G); hud(); } }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      const k = key.length === 1 ? key.toLowerCase() : key;
      keys[k] = down; keys[key] = down;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
    },
    step(dt) {
      stepP(G.parts, dt, 0);
      if (G.over || G.won) return;
      timeLeft -= dt;
      if (timeLeft <= 0) { loseLevel(G); hud(); return; }
      const T = 480;
      tilt.x = (keys.ArrowRight || keys.d ? 1 : 0) - (keys.ArrowLeft || keys.a ? 1 : 0);
      tilt.y = (keys.ArrowDown || keys.s ? 1 : 0) - (keys.ArrowUp || keys.w ? 1 : 0);
      ball.vx += tilt.x * T * dt; ball.vy += tilt.y * T * dt;
      ball.vx *= (1 - 0.9 * dt); ball.vy *= (1 - 0.9 * dt);
      ball.x += ball.vx * dt; ball.y += ball.vy * dt;
      if (ball.x < 34) { ball.x = 34; ball.vx *= -0.6; }
      if (ball.x > W - 14) { ball.x = W - 14; ball.vx *= -0.6; }
      if (ball.y < 30) { ball.y = 30; ball.vy *= -0.6; }
      if (ball.y > H - 14) { ball.y = H - 14; ball.vy *= -0.6; }
      walls.forEach(function (wl) {
        const cx = clamp(ball.x, wl.x - wl.w / 2, wl.x + wl.w / 2), cy = clamp(ball.y, wl.y - wl.h / 2, wl.y + wl.h / 2);
        const dx = ball.x - cx, dy = ball.y - cy, d = Math.hypot(dx, dy);
        if (d < 9 && d > 0.01) {
          ball.x = cx + dx / d * 9; ball.y = cy + dy / d * 9;
          const vn = (ball.vx * dx + ball.vy * dy) / d;
          if (vn < 0) { ball.vx -= 1.6 * vn * dx / d; ball.vy -= 1.6 * vn * dy / d; xsfx('thud'); }
        }
      });
      let fell = false;
      holes.forEach(function (h) { if (Math.hypot(ball.x - h.x, ball.y - h.y) < 12) fell = true; });
      if (fell) {
        lives--; burst(G.parts, ball.x, ball.y, P_ink(), 12, 120); xsfx('hit');
        ball = { x: 40, y: 60, vx: 0, vy: 0 };
        if (lives <= 0) { loseLevel(G); hud(); return; }
        hud();
      }
      if (Math.hypot(ball.x - goal.x, ball.y - goal.y) < 20) {
        winLevel(api, G, 220 + lives * 60 + Math.round(timeLeft) * 2); hud(); return;
      }
      if (Math.floor(timeLeft * 2) !== Math.floor((timeLeft + dt) * 2)) hud();
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      walls.forEach(function (wl) { c.fillStyle = P.panel; rr(c, wl.x - wl.w / 2, wl.y - wl.h / 2, wl.w, wl.h, 4); c.fill(); });
      holes.forEach(function (h) { c.fillStyle = '#020617'; circ(c, h.x, h.y, 12); c.fill(); });
      c.fillStyle = '#4ade80'; circ(c, goal.x, goal.y, 14); c.fill();
      c.fillStyle = '#fff'; circ(c, goal.x, goal.y, 6); c.fill();
      c.fillStyle = D.tint; circ(c, ball.x, ball.y, 9); c.fill();
      c.fillStyle = 'rgba(255,255,255,.6)'; circ(c, ball.x - 3, ball.y - 3, 3); c.fill();
      c.fillStyle = P.ink; c.font = 'bold 11px system-ui';
      c.fillText('tilt ' + (tilt.x || tilt.y ? (tilt.x + ',' + tilt.y) : '—'), 12, H - 10);
      drawP(c, G.parts);
      hintBar(c, P, 'Arrows/WASD tilts gravity · roll to green, shun black holes · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Marble lost', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Maze cleared!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
  function P_ink() { return '#94a3b8'; }
}
// ================== 17. GRAPPLE SWING ==================
function mkGrapple(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 173);
  let px, py, vx, vy, rope, anchors, segs, cam, lives, timeLeft, keys, finished, trackLen;
  function build() {
    trackLen = 1500 + G.level * 260;
    px = 60; py = H - 60; vx = 150; vy = 0; rope = null;
    anchors = [];
    for (let x = 260; x < trackLen - 100; x += 190 + R() * 70) anchors.push({ x: x, y: 50 + R() * 70 });
    segs = [];
    for (let x = 0; x < trackLen; x += 90) {
      const gap = R() < 0.14 + G.level * 0.015;
      segs.push({ x: x, gap: gap });
    }
    segs[0].gap = false; segs[1].gap = false;
    cam = 0; lives = 3; timeLeft = 75; keys = {}; finished = false;
    hud();
  }
  function groundAt(x) {
    const s = segs[Math.floor(x / 90)];
    return !s || s.gap ? -1 : H - 40;
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Dist <b>' + Math.max(0, Math.min(100, Math.round(px / trackLen * 100))) + '%</b></span><span>Lives <b>' + lives + '</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function attach() {
    if (rope || G.over || G.won) return;
    let best = null, bd = 1e9;
    anchors.forEach(function (a) {
      const d = Math.hypot(a.x - px, a.y - py);
      if (d < 200 && d < bd && a.y < py - 20) { bd = d; best = a; }
    });
    if (best) { rope = { a: best, len: bd }; xsfx('pop'); }
  }
  function onDown(down) {
    return function (e) {
      if (e && e.preventDefault) e.preventDefault();
      if (down && G.over) { retryLevel(G); hud(); return; }
      if (G.over || G.won) return;
      if (down) attach(); else rope = null;
    };
  }
  const d1 = onDown(true), d2 = onDown(false);
  v.canvas.addEventListener('pointerdown', d1);
  v.canvas.addEventListener('pointerup', d2);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      const k = key.length === 1 ? key.toLowerCase() : key;
      keys[k] = down; keys[key] = down;
      if (!down) { if (key === ' ') rope = null; return; }
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (key === ' ' && !G.over && !G.won) attach();
    },
    step(dt) {
      stepP(G.parts, dt, 600);
      if (G.over || G.won) return;
      timeLeft -= dt;
      if (timeLeft <= 0) { loseLevel(G); hud(); return; }
      vx += 26 * dt;
      vx = clamp(vx, 90, 320 + G.level * 14);
      vy += 900 * dt;
      if (rope) {
        const dx = px - rope.a.x, dy = py - rope.a.y;
        const d = Math.max(20, Math.hypot(dx, dy));
        const nx = dx / d, ny = dy / d;
        const vr = vx * nx + vy * ny;
        if (d > rope.len) {
          vx -= vr * nx; vy -= vr * ny;
          px = rope.a.x + nx * rope.len; py = rope.a.y + ny * rope.len;
        }
        vx += 140 * dt * (ny > 0 ? 1 : -0.3);
      }
      px += vx * dt; py += vy * dt;
      const g = groundAt(px);
      if (g > 0 && py >= g - 10) {
        py = g - 10;
        if (vy > 460) {
          lives--; burst(G.parts, px, py, '#f87171', 10, 140); xsfx('hit');
          if (lives <= 0) { loseLevel(G); hud(); return; }
          hud();
        }
        vy = 0; vx = Math.max(vx, 150);
        if (Math.random() < 0.25) burst(G.parts, px - 8, py + 8, '#94a3b8', 1, 40);
      }
      if (py > H + 40 || px > trackLen + 30) {
        if (px >= trackLen) {
          winLevel(api, G, 230 + lives * 70); hud(); return;
        }
        lives--; burst(G.parts, px, H - 20, '#f87171', 12, 150); xsfx('hit');
        if (lives <= 0) { loseLevel(G); hud(); return; }
        px = Math.max(60, px - 160); py = H - 120; vx = 150; vy = 0; rope = null; hud();
      }
      cam = clamp(px - 150, 0, Math.max(0, trackLen - W));
      if (Math.floor(px / 100) !== Math.floor((px - vx * dt) / 100)) { G.score += 4; hud(); }
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      c.fillStyle = P.panel;
      segs.forEach(function (s) {
        if (!s.gap && s.x > cam - 100 && s.x < cam + W + 100) c.fillRect(s.x - cam, H - 40, 90, H);
      });
      c.fillStyle = P.ink;
      anchors.forEach(function (a) {
        if (a.x > cam - 40 && a.x < cam + W + 40) { circ(c, a.x - cam, a.y, 7); c.fill(); }
      });
      c.fillStyle = '#4ade80'; c.fillRect(trackLen - cam - 12, H - 120, 24, 80);
      if (rope) {
        c.strokeStyle = D.tint; c.lineWidth = 2;
        c.beginPath(); c.moveTo(px - cam, py); c.lineTo(rope.a.x - cam, rope.a.y); c.stroke(); c.lineWidth = 1;
      }
      c.fillStyle = D.tint; circ(c, px - cam, py, 11); c.fill();
      c.fillStyle = '#fff'; circ(c, px - cam - 3, py - 3, 3); c.fill();
      drawP(c, G.parts);
      hintBar(c, P, 'Hold Space/touch to hook the sky · release to fling · cross the green gate · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Wing clipped', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Canyon crossed!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', d1); v.canvas.removeEventListener('pointerup', d2); }
  };
  function ptrIsDown() { return false; }
}
// ================== 18. JETPACK ==================
function mkJetpack(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 181);
  let y, vy, thrust, fuel, rings, next, hull, dist, speed, tt, keys, ptrT;
  function build() {
    y = H / 2; vy = 0; thrust = false; ptrT = false; fuel = 100;
    rings = [];
    const n = 5 + G.level;
    for (let i = 0; i < n; i++) rings.push({ x: 420 + i * 300, y: 80 + R() * 200, got: false });
    next = 0; hull = 3; dist = 0; tt = 0; keys = {};
    speed = 170 + G.level * 18 + (D.seed % 3) * 10;
    hud();
  }
  function ceilY(x) { return 44 + Math.sin((x + 200) * 0.006) * 34 + Math.sin(x * 0.017) * 12; }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Rings <b>' + next + '/' + rings.length + '</b></span><span>Hull <b>' + hull + '</b></span><span>Fuel <b>' + Math.round(fuel) + '%</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function onDown(down) {
    return function (e) {
      if (e && e.preventDefault) e.preventDefault();
      if (down && G.over) { retryLevel(G); hud(); return; }
      if (!G.over && !G.won) { ptrT = down; if (down) xsfx('hum'); }
    };
  }
  const d1 = onDown(true), d2 = onDown(false);
  v.canvas.addEventListener('pointerdown', d1);
  v.canvas.addEventListener('pointerup', d2);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      const k = key.length === 1 ? key.toLowerCase() : key;
      keys[k] = down; keys[key] = down;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
    },
    step(dt) {
      thrust = !!(keys[' '] || ptrT);
      stepP(G.parts, dt, 300);
      if (G.over || G.won) return;
      tt += dt; dist += speed * dt;
      vy += 780 * dt;
      if (thrust && fuel > 0) { vy -= 1250 * dt; fuel -= 13 * dt; if (Math.random() < 0.6) burst(G.parts, 108, y + 12, '#fb923c', 2, 90); }
      else fuel = Math.min(100, fuel + 4 * dt);
      vy = clamp(vy, -320, 360);
      y += vy * dt;
      const px = 130, cy = ceilY(dist + px), fl = H - 40 - Math.sin((dist + px) * 0.008) * 26;
      if (y < cy + 10 || y > fl - 10) {
        if (Math.abs(vy) > 200) {
          hull--; burst(G.parts, px, y, '#f87171', 10, 140); xsfx('hit');
          if (hull <= 0 || fuel <= 0) { loseLevel(G); hud(); return; }
          hud();
        }
        y = clamp(y, cy + 10, fl - 10); vy *= -0.4;
      }
      const r = rings[next];
      if (r) {
        const rx = r.x - dist;
        if (Math.abs(rx - px) < 26 && Math.abs(r.y - y) < 30) {
          r.got = true; next++; G.score += 90; fuel = Math.min(100, fuel + 22);
          burst(G.parts, px, y, '#4ade80', 12, 140); xsfx('collect'); hud();
          if (next >= rings.length) { winLevel(api, G, 200 + hull * 60 + Math.round(fuel)); hud(); return; }
        }
        if (rx < px - 60) {
          next++; xsfx('thud');
          if (next >= rings.length) { loseLevel(G); hud(); return; }
          hud();
        }
      }
      if (fuel <= 0 && !thrust) { fuel = 0; }
      if (fuel <= 0 && y >= H - 60) { loseLevel(G); hud(); return; }
      if (Math.floor(dist / 60) !== Math.floor((dist - speed * dt) / 60)) { G.score += 2; if (Math.floor(dist / 180) === dist / 180) hud(); }
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      c.fillStyle = P.panel;
      c.beginPath(); c.moveTo(0, 0);
      for (let x = 0; x <= W; x += 10) c.lineTo(x, ceilY(dist + x));
      c.lineTo(W, 0); c.closePath(); c.fill();
      c.beginPath(); c.moveTo(0, H);
      for (let x = 0; x <= W; x += 10) c.lineTo(x, H - 40 - Math.sin((dist + x) * 0.008) * 26);
      c.lineTo(W, H); c.closePath(); c.fill();
      rings.forEach(function (r, i) {
        if (i < next) return;
        const rx = r.x - dist;
        if (rx < -30 || rx > W + 30) return;
        c.strokeStyle = i === next ? '#4ade80' : P.muted; c.lineWidth = i === next ? 4 : 2;
        circ(c, rx, r.y, 20); c.stroke(); c.lineWidth = 1;
      });
      const px = 130;
      if (thrust && fuel > 0) {
        c.fillStyle = '#fb923c';
        c.beginPath(); c.moveTo(px - 8, y + 10); c.lineTo(px + 8, y + 10); c.lineTo(px, y + 26 + Math.random() * 12); c.closePath(); c.fill();
      }
      c.fillStyle = D.tint; rr(c, px - 10, y - 10, 20, 20, 6); c.fill();
      c.fillStyle = '#fff'; circ(c, px + 4, y - 2, 3); c.fill();
      c.fillStyle = P.panel; rr(c, 12, H - 30, 120, 12, 6); c.fill();
      c.fillStyle = fuel < 25 ? P.bad : P.sky; c.fillRect(14, H - 28, 116 * clamp(fuel / 100, 0, 1), 8);
      drawP(c, G.parts);
      hintBar(c, P, 'Hold Space/touch for thrust · thread green rings in order · rings refuel · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Out of sky', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Sky courier!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', d1); v.canvas.removeEventListener('pointerup', d2); }
  };
}
// ================== 19. GEAR TRAIN ==================
function mkGears(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 191);
  const OPTS = [12, 16, 20, 24, 30, 36];
  let sel, driven, input, target, tries, locked, animT;
  function build() {
    sel = 0; tries = 3; locked = false; animT = 0;
    input = 48 + (D.seed % 4) * 12;
    driven = [0, 0, 0].map(function () { return Math.floor(R() * OPTS.length); });
    const ratio = 0.5 + R() * 2.2;
    target = Math.round(input * ratio / 2) * 2;
    hud();
  }
  function out() { let r = input; for (let i = 0; i < 3; i++) r = r * [18, 22, 26][i] / OPTS[driven[i]]; return r; }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Output <b>' + out().toFixed(1) + '</b> / target <b>' + target + '</b></span><span>Tries <b>' + tries + '</b></span>' + endSub(G, '')); }
  G.rebuild = build; build();
  function submit() {
    if (G.over || G.won || locked) return;
    const e = Math.abs(out() - target) / target;
    if (e <= 0.03 + (D.seed % 2) * 0.005) {
      locked = true; G.score += 200;
      winLevel(api, G, 200 + tries * 60 + Math.max(0, Math.round(80 - e * 2000)));
    } else {
      tries--; xsfx('lose'); burst(G.parts, W / 2, H / 2, '#f87171', 12, 140);
      if (tries <= 0) loseLevel(G);
    }
    hud();
  }
  function onDown(e) {
    if (G.over) { retryLevel(G); hud(); return; }
    if (G.won) return;
    const p = api.pointerPos(e, v.canvas, W, H);
    const i = Math.floor((p.x - 90) / 130);
    if (i >= 0 && i < 3) { sel = i; driven[sel] = (driven[sel] + 1) % OPTS.length; xsfx('pop'); hud(); }
  }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (G.over || G.won) return;
      if (key === '1' || key === '2' || key === '3') { sel = +key - 1; hud(); }
      else if (key === 'ArrowLeft' || key === 'ArrowUp') { driven[sel] = (driven[sel] + OPTS.length - 1) % OPTS.length; xsfx('pop'); hud(); }
      else if (key === 'ArrowRight' || key === 'ArrowDown') { driven[sel] = (driven[sel] + 1) % OPTS.length; xsfx('pop'); hud(); }
      else if (key === ' ') submit();
    },
    step(dt) {
      stepP(G.parts, dt, 0);
      if (G.over || G.won) return;
      animT += dt;
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      let rpm = input;
      for (let i = 0; i < 3; i++) {
        const gx = 150 + i * 130, gy = 190;
        const teeth = OPTS[driven[i]], rad = 16 + teeth * 0.9;
        rpm = rpm * [18, 22, 26][i] / teeth;
        c.fillStyle = i === sel ? D.tint : P.panel;
        circ(c, gx, gy, rad); c.fill();
        c.strokeStyle = P.ink; c.lineWidth = 2;
        for (let t = 0; t < teeth; t++) {
          const a = t / teeth * 6.283 + animT * rpm * 0.05 * (i % 2 ? -1 : 1);
          c.beginPath();
          c.moveTo(gx + Math.cos(a) * rad, gy + Math.sin(a) * rad);
          c.lineTo(gx + Math.cos(a) * (rad + 6), gy + Math.sin(a) * (rad + 6));
          c.stroke();
        }
        c.lineWidth = 1;
        c.fillStyle = P.ink; circ(c, gx, gy, 6); c.fill();
        c.fillStyle = P.ink; c.font = 'bold 11px system-ui'; c.textAlign = 'center';
        c.fillText([18, 22, 26][i] + '→' + teeth, gx, gy + rad + 20);
        c.fillStyle = P.sky; c.fillText(rpm.toFixed(0) + ' rpm', gx, gy - rad - 8);
        c.textAlign = 'left';
      }
      const e = Math.abs(out() - target) / target;
      c.fillStyle = e <= 0.035 ? '#4ade80' : P.amber; c.font = 'bold 14px system-ui'; c.textAlign = 'center';
      c.fillText('target ' + target + ' rpm · off by ' + (e * 100).toFixed(1) + '%', W / 2, 60);
      c.textAlign = 'left';
      drawP(c, G.parts);
      hintBar(c, P, '1/2/3 selects shaft · ←/→ changes teeth · Space locks the train · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Gearbox stripped', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Ratio perfect!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== 20. DOMINO RUN ==================
function mkDomino(api, D) {
  const W = 560, H = 360, v = api.makeCanvas(W, H);
  const G = newG();
  const R = mulberry(D.seed + 199);
  const gy = H - 30;
  let doms, sel, pushes, falling, fallT, failMsg;
  function build() {
    const n = 6 + G.level;
    doms = [];
    let x = 90;
    for (let i = 0; i < n; i++) {
      const gap = 26 + R() * (20 + G.level * 7) + (D.seed % 3) * 4;
      doms.push({ x: x, gap: gap, adj: 0, down: false, fa: 0 });
      x += gap;
    }
    const scale = (W - 140) / (x - 90 + 30);
    doms.forEach(function (d) { d.x = 70 + (d.x - 90) * scale; d.gap *= scale; });
    sel = 1 + Math.floor(R() * (n - 2));
    falling = false; fallT = 0; pushes = 3; failMsg = '';
    hud();
  }
  function hud() { hudNow(api, G, lvTag(G) + '<span>Pushes <b>' + pushes + '</b></span><span>Domino <b>' + (sel + 1) + '/' + doms.length + '</b></span>' + endSub(G, failMsg)); }
  G.rebuild = build; build();
  function push() {
    if (falling || G.over || G.won || pushes <= 0) return;
    pushes--; falling = true; fallT = 0;
    doms.forEach(function (d) { d.down = false; d.fa = 0; });
    xsfx('launch');
  }
  function onDown(e) {
    if (G.over) { retryLevel(G); hud(); return; }
    if (G.won || falling) return;
    const p = api.pointerPos(e, v.canvas, W, H);
    let bi = 0, bd = 1e9;
    doms.forEach(function (d, i) { const dd = Math.abs(p.x - d.x); if (dd < bd) { bd = dd; bi = i; } });
    sel = bi; hud();
  }
  v.canvas.addEventListener('pointerdown', onDown);
  return {
    onKey(key, down) {
      if (xmute(key, down)) return;
      if (!down) return;
      if ((key === 'r' || key === 'R' || key === 'Enter') && (G.over || G.won)) { retryLevel(G); hud(); return; }
      if (G.over || G.won || falling) return;
      if (key === 'ArrowLeft') { sel = Math.max(0, sel - 1); hud(); }
      else if (key === 'ArrowRight') { sel = Math.min(doms.length - 1, sel + 1); hud(); }
      else if (key === 'ArrowUp') { const d = doms[sel]; d.adj = clamp(d.adj + 3, -10, 10); hud(); }
      else if (key === 'ArrowDown') { const d = doms[sel]; d.adj = clamp(d.adj - 3, -10, 10); hud(); }
      else if (key === ' ') push();
    },
    step(dt) {
      stepP(G.parts, dt, 700);
      if (G.over || G.won) return;
      if (!falling) return;
      fallT += dt;
      const reach = 34 + (D.seed % 3) * 3;
      let allDown = true;
      for (let i = 0; i < doms.length; i++) {
        const d = doms[i];
        const prev = i === 0 ? { down: true, fa: 1 } : doms[i - 1];
        if (!d.down) {
          if (prev.down && prev.fa > 0.45) {
            const gapEff = d.gap - (d.adj || 0);
            if (gapEff <= reach) { d.down = true; }
          }
          if (!d.down) { if (prev.down && prev.fa >= 1) break; allDown = false; }
        }
        if (d.down && d.fa < 1) d.fa = Math.min(1, d.fa + dt * 2.4);
        if (!d.down) allDown = false;
      }
      if (doms[doms.length - 1].down && doms[doms.length - 1].fa >= 1) {
        falling = false;
        G.score += 200; burst(G.parts, doms[doms.length - 1].x, gy - 40, D.tint, 20, 180);
        winLevel(api, G, 200 + pushes * 70); hud(); return;
      }
      if (fallT > 6) {
        falling = false;
        if (pushes <= 0) { failMsg = ''; loseLevel(G); }
        else { failMsg = ''; xsfx('thud'); }
        hud();
      }
    },
    draw() {
      const P = api.themeInk(), c = v.ctx;
      c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
      c.fillStyle = P.panel; c.fillRect(0, gy, W, H - gy);
      doms.forEach(function (d, i) {
        const h = 64, w = 12;
        const lean = d.down ? d.fa * 1.25 : 0;
        c.save(); c.translate(d.x, gy); c.rotate(lean);
        c.fillStyle = d.down ? P.sky : D.tint;
        rr(c, -w / 2, -h, w, h, 3); c.fill();
        c.fillStyle = 'rgba(255,255,255,.5)';
        c.fillRect(-w / 2 + 2, -h + 6, w - 4, 2);
        c.fillRect(-w / 2 + 2, -h / 2, w - 4, 2);
        c.restore();
        if (i === sel && !falling) { c.fillStyle = '#4ade80'; circ(c, d.x, gy - h - 12, 5); c.fill(); }
      });
      c.fillStyle = P.ink; c.font = 'bold 11px system-ui';
      c.fillText('green dot: selected · ↑/↓ nudges it ±10px to close gaps', 12, H - 10);
      drawP(c, G.parts);
      hintBar(c, P, '←/→ selects · ↑/↓ nudges gap · Space pushes the run · R retries · M mutes', W);
      if (G.over) overBox(c, W, H, 'Chain stalled', 'Press R or click to retry level ' + G.level);
      if (G.won) overBox(c, W, H, starsTxt(G.stars) + ' Perfect cascade!', 'Score ' + G.score);
    },
    destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
  };
}
// ================== CATALOGUE: 200 DATA-DRIVEN DEFS ==================
const ARCH = [
{ key: 'launch', mk: mkLaunch, desc: 'Arc shells through shifting wind to smash every target. Arrows aim, Space fires.',
  V: [['Ember Cannonade','🧨','#f97316'],['Frost Mortar','❄️','#7dd3fc'],['Storm Howitzer','🌩️','#a78bfa'],['Desert Archer','🏜️','#fbbf24'],['Tidal Bombard','🌊','#38bdf8'],['Volcano Volley','🌋','#ef4444'],['Glacier Guns','🧊','#bae6fd'],['Thunder Tubes','⛈️','#818cf8'],['Solar Shells','☀️','#fde047'],['Midnight Missile','🌙','#c4b5fd']] },
{ key: 'stack', mk: mkStack, desc: 'Drop the swinging crate and stack sky-high without toppling. A/D nudges, Space drops.',
  V: [['Timber Tower','🪵','#b45309'],['Neon Stack','💠','#22d3ee'],['Candy Columns','🍬','#f472b6'],['Granite Rise','🪨','#94a3b8'],['Bamboo Build','🎋','#4ade80'],['Ice Blocks','🧊','#7dd3fc'],['Brick Bastion','🧱','#ef4444'],['Card Castle','🃏','#fbbf24'],['Coral Stack','🪸','#fb7185'],['Steel Spire','🏗️','#64748b']] },
{ key: 'seesaw', mk: mkSeesaw, desc: 'Drop counterweights to hold the beam level against gusts and saboteurs. A/D aims, Space drops.',
  V: [['Playground Pivot','🛝','#fbbf24'],['Harbor Crane','⚓','#38bdf8'],['Circus Beam','🎪','#f472b6'],['Desert Scale','🏜️','#f59e0b'],['Glacier Teeter','🧊','#7dd3fc'],['Volcano Lever','🌋','#ef4444'],['Forest Plank','🌲','#4ade80'],['Clockwork Beam','⚙️','#94a3b8'],['Lunar Balance','🌙','#c4b5fd'],['Pirate Plank','🏴‍☠️','#0ea5e9']] },
{ key: 'deflect', mk: mkDeflect, desc: 'Bounce falling orbs up through the moving green gate. A/D or mouse steers the paddle.',
  V: [['Storm Shield','⛈️','#38bdf8'],['Mirror Guard','🪞','#7dd3fc'],['Fire Wall','🔥','#f97316'],['Kelp Curtain','🌊','#4ade80'],['Prism Patrol','🔷','#818cf8'],['Sand Screen','🏜️','#fbbf24'],['Iron Dome','🛡️','#94a3b8'],['Aurora Aegis','🌌','#a78bfa'],['Bubble Barrier','🫧','#bae6fd'],['Ember Screen','✨','#fbbf24']] },
{ key: 'orbit', mk: mkOrbit, desc: 'Slingshot a probe into the glowing ring and hold orbit for 3 seconds. Arrows aim, Space launches.',
  V: [['Moon Snare','🌙','#c4b5fd'],['Comet Catch','☄️','#fb923c'],['Reef Orbit','🪸','#2dd4bf'],['Solar Lasso','☀️','#fde047'],['Frost Ring','❄️','#bae6fd'],['Storm Halo','🌩️','#818cf8'],['Ember Ellipse','🔥','#ef4444'],['Tide Lock','🌊','#38bdf8'],['Star Shepherd','✨','#fbbf24'],['Void Tether','🕳️','#64748b']] },
{ key: 'tune', mk: mkTune, desc: 'Match the ghost wave and hold the lock: Q/A frequency, W/S amplitude, E/D phase.',
  V: [['Radio Bloom','📻','#4ade80'],['Synth Search','🎛️','#a78bfa'],['Whale Song','🐋','#38bdf8'],['Crystal Hum','💎','#7dd3fc'],['Storm Static','⛈️','#94a3b8'],['Solar Flare','☀️','#fbbf24'],['Deep Drone','🌊','#0ea5e9'],['Ember Echo','🔥','#f97316'],['Glass Chime','🔔','#fde047'],['Night Signal','🌙','#818cf8']] },
{ key: 'circuit', mk: mkCircuit, desc: 'Rotate wires to carry power from ⚡ to every star. Arrows move, Space rotates.',
  V: [['Copper Grid','🟧','#f59e0b'],['Neon Board','💡','#fde047'],['Harbor Lights','⚓','#38bdf8'],['Solar Array','☀️','#fbbf24'],['Frost Wiring','❄️','#7dd3fc'],['Jungle Juice','🌴','#4ade80'],['Volcano Volts','🌋','#ef4444'],['Clockwork Current','⚙️','#94a3b8'],['Aurora Arc','🌌','#a78bfa'],['Ember Lines','🔥','#fb923c']] },
{ key: 'pendulum', mk: mkPendulum, desc: 'Release the swinging weight to beat the points quota. Space drops; inner rings pay more.',
  V: [['Clock Tower','🕰️','#fbbf24'],['Wrecking Rhythm','🏗️','#f97316'],['Tide Swing','🌊','#38bdf8'],['Vine Drop','🌿','#4ade80'],['Meteor Drop','☄️','#ef4444'],['Lantern Sway','🏮','#fde047'],['Glacier Calve','🧊','#bae6fd'],['Storm Drop','⛈️','#818cf8'],['Trapeze Act','🎪','#f472b6'],['Bell Toll','🔔','#94a3b8']] },
{ key: 'buoy', mk: mkBuoy, desc: 'Pump lift to hover inside the green band and charge it full. Space/touch pumps, A/D steers.',
  V: [['Harbor Hover','⚓','#38bdf8'],['Kelp Float','🌊','#4ade80'],['Iceberg Trim','🧊','#bae6fd'],['Lava Lamp','🌋','#f97316'],['Cloud Nine','☁️','#7dd3fc'],['Swamp Skim','🐊','#65a30d'],['Pearl Diver','🦪','#f472b6'],['Storm Surge','⛈️','#0ea5e9'],['Hot-Air Hold','🎈','#fb7185'],['Abyss Drift','🌑','#64748b']] },
{ key: 'spring', mk: mkSpring, desc: 'Tune stiffness and pull, then land quota shots in the zone. Watch the heat meter.',
  V: [['Coil Canyon','🌀','#f97316'],['Pogo Peak','🦘','#4ade80'],['Mattress Launch','🛏️','#818cf8'],['Trampoline Pro','🤸','#f472b6'],['Piston Punch','🔧','#94a3b8'],['Slinky Shot','🪀','#38bdf8'],['Catapult Coil','🏹','#fbbf24'],['Jackhammer Jump','🔨','#f59e0b'],['Bungee Blast','🪢','#0ea5e9'],['Mousetrap Spring','🪤','#a78bfa']] },
{ key: 'magnet', mk: mkMagnet, desc: 'Flip polarity to ride repulsion and attraction to the star. Space flips; same repels.',
  V: [['Polar Drift','🧲','#ef4444'],['Scrap Sorter','♻️','#4ade80'],['Compass Rose','🧭','#fbbf24'],['Railgun Run','🚄','#818cf8'],['Lodestone Lab','🪨','#94a3b8'],['Aurora Poles','🌌','#a78bfa'],['Junkyard Pull','🏗️','#f97316'],['Ion Storm','⛈️','#0ea5e9'],['Horseshoe Haven','🐴','#f59e0b'],['Maglev Mile','🚝','#7dd3fc']] },
{ key: 'optic', mk: mkOptic, desc: 'Rotate mirrors to pin the red beam on the sensor for 1.5s. Tab selects, arrows rotate.',
  V: [['Lighthouse Keeper','🔦','#fde047'],['Laser Gallery','🔴','#ef4444'],['Prism Palace','💎','#7dd3fc'],['Solar Focus','☀️','#fbbf24'],['Disco Mirrors','🪩','#f472b6'],['Periscope Deep','🌊','#38bdf8'],['Crystal Caves','💠','#22d3ee'],['Signal Tower','🗼','#94a3b8'],['Firefly Beams','✨','#a3e635'],['Eclipse Line','🌑','#64748b']] },
{ key: 'dodge', mk: mkDodge, desc: 'Ride the rings and outlive the debris storm. Up/Down switches rings.',
  V: [['Asteroid Weave','☄️','#fb923c'],['Reef Rings','🪸','#2dd4bf'],['Saturn Sprint','🪐','#fbbf24'],['Storm Swirl','🌀','#38bdf8'],['Ember Orbit','🔥','#ef4444'],['Frost Circuit','❄️','#bae6fd'],['Neon Loop','💠','#22d3ee'],['Tide Ring','🌊','#0ea5e9'],['Halo Run','😇','#fde047'],['Vortex Trial','🌪️','#818cf8']] },
{ key: 'demo', mk: mkDemo, desc: 'Hurl wrecking balls and topple the tower past the rubble quota. Arrows aim, Space fires.',
  V: [['Wrecking Crew','🏗️','#f97316'],['Brick Breaker','🧱','#ef4444'],['Glass House','🪟','#7dd3fc'],['Castle Cracker','🏰','#fbbf24'],['Quake Zone','🌋','#b45309'],['Ice Palace','🧊','#bae6fd'],['Sandcastle Smash','🏖️','#f59e0b'],['Tower Tumble','🗼','#94a3b8'],['Card House','🃏','#f472b6'],['Meteor Mash','☄️','#fb923c']] },
{ key: 'siege', mk: mkSiege, desc: 'Lob rocks over the wall to smash every castle target. Arrows aim, Space fires.',
  V: [['Castle Storm','🏰','#fbbf24'],['Fort Frost','❄️','#bae6fd'],['Sand Siege','🏜️','#f59e0b'],['Pirate Blockade','🏴‍☠️','#0ea5e9'],['Volcano Vault','🌋','#ef4444'],['Sky Bastion','☁️','#7dd3fc'],['Jungle Fort','🌴','#4ade80'],['Iron Keep','⚔️','#94a3b8'],['Coral Castle','🪸','#fb7185'],['Moon Base','🌙','#c4b5fd']] },
{ key: 'marble', mk: mkMarble, desc: 'Tilt gravity to roll home without falling in. Arrows/WASD tilt, shun black holes.',
  V: [['Marble Run','🔮','#818cf8'],['Labyrinth Lite','🌀','#38bdf8'],['Cheese Chase','🧀','#fde047'],['Ant Farm','🐜','#b45309'],['Ice Slide','🧊','#bae6fd'],['Lava Tubes','🌋','#ef4444'],['Garden Maze','🌷','#f472b6'],['Circuit Board','🔌','#4ade80'],['Cloud Roll','☁️','#7dd3fc'],['Dungeon Roll','🏚️','#94a3b8']] },
{ key: 'grapple', mk: mkGrapple, desc: 'Hook sky anchors and swing the canyon to the green gate. Hold Space to hook, release to fling.',
  V: [['Canyon Swing','🪝','#f97316'],['Vine Voyage','🌿','#4ade80'],['Sky Hook','☁️','#38bdf8'],['Pirate Rigging','🏴‍☠️','#0ea5e9'],['Spider Line','🕷️','#94a3b8'],['Crane Cross','🏗️','#fbbf24'],['Jungle Jaunt','🐒','#65a30d'],['Frost Rope','❄️','#bae6fd'],['Lighthouse Leap','🔦','#fde047'],['Storm Lines','⛈️','#818cf8']] },
{ key: 'jetpack', mk: mkJetpack, desc: 'Thread the green rings in order; rings refuel. Hold Space/touch to thrust.',
  V: [['Sky Courier','🚀','#38bdf8'],['Comet Commute','☄️','#fb923c'],['Cloud Hopper','☁️','#7dd3fc'],['Storm Rider','⛈️','#818cf8'],['Ember Ascent','🔥','#ef4444'],['Lunar Lift','🌙','#c4b5fd'],['Saucer Run','🛸','#4ade80'],['Frost Flight','❄️','#bae6fd'],['Solar Soar','☀️','#fde047'],['Night Jet','🌌','#0ea5e9']] },
{ key: 'gears', mk: mkGears, desc: 'Pick driven gears to hit the target RPM within tolerance. 1/2/3 selects, arrows change, Space locks.',
  V: [['Clockwork Rise','⚙️','#94a3b8'],['Mill Wheel','🌾','#f59e0b'],['Bike Shop','🚲','#38bdf8'],['Turbine Hall','🌪️','#0ea5e9'],['Robot Joints','🤖','#a78bfa'],['Music Box','🎵','#f472b6'],['Drawbridge Duty','🌉','#f97316'],['Printing Press','🖨️','#64748b'],['Windmill Way','🌬️','#7dd3fc'],['Gearworks Guru','🏭','#fbbf24']] },
{ key: 'domino', mk: mkDomino, desc: 'Nudge dominoes to close gaps, then push the perfect cascade. Arrows select/nudge, Space pushes.',
  V: [['Domino Alley','🎲','#f472b6'],['Tile Tumble','🀄','#ef4444'],['Book Fall','📚','#f59e0b'],['Card Cascade','🃏','#fbbf24'],['Brick Run','🧱','#b45309'],['Ice Tiles','🧊','#bae6fd'],['Cookie Topple','🍪','#d97706'],['Stone Steps','🪨','#94a3b8'],['Neon Run','💠','#22d3ee'],['Thunder Chain','⛈️','#818cf8']] }
];
const CAT = [];
ARCH.forEach(function (A, ai) {
  A.V.forEach(function (row, vi) {
    const seed = ai * 131 + vi * 17 + 5;
    const num = vi < 9 ? '0' + (vi + 1) : '' + (vi + 1);
    CAT.push({
      slug: 'xl_' + A.key + '_' + num, name: row[0], icon: row[1], tint: row[2],
      arch: A.key, mk: A.mk, seed: seed,
      desc: A.desc + ' ' + row[0] + ' tuning: wind, gravity and pace vary by variant.'
    });
  });
});
if (typeof window !== 'undefined' && window.ARCADE && window.ARCADE.register) {
  CAT.forEach(function (d) {
    window.ARCADE.register(d.slug, {
      name: d.name, icon: d.icon, desc: d.desc,
      init: function (api) { return d.mk(api, d); }
    });
  });
}
try {
  const add = CAT.map(function (d) { return { slug: d.slug, title: d.name, description: d.desc, tags: ['arcade', 'physics', 'xl', d.arch] }; });
  if (typeof window !== 'undefined') {
    if (!Array.isArray(window.GamesLibrary)) window.GamesLibrary = add;
    else {
      const seen = {};
      window.GamesLibrary.forEach(function (g) { seen[g.slug || g.id] = 1; });
      add.forEach(function (g) { if (!seen[g.slug]) window.GamesLibrary.push(g); });
    }
  }
} catch (e) { /* library optional */ }
if (typeof window !== 'undefined') {
  window.PHYSXL = { count: CAT.length, defs: CAT, arches: ARCH.map(function (a) { return a.key; }) };
}
})();
