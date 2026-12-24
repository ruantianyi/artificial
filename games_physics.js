/* Anthocyan AI 8.1 physics pack: sled, cannon, orbit, wrecking, marble, pendulum,
   buoyancy, catapult, grapple, avalanche, seesaw, jetpack. Requires games_arcade.js. */
(function () {
  'use strict';
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.lineTo(x + w - r, y); c.arcTo(x + w, y, x + w, y + r, r);
    c.lineTo(x + w, y + h - r); c.arcTo(x + w, y + h, x + w - r, y + h, r);
    c.lineTo(x + r, y + h); c.arcTo(x, y + h, x, y + h - r, r);
    c.lineTo(x, y + r); c.arcTo(x, y, x + r, y, r); c.closePath();
  }
  function circle(c, x, y, r) { c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); }
  function star(c, x, y, r) {
    c.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, rad = i % 2 ? r * 0.45 : r;
      const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
  }
  function over(c, W, H, title, sub) {
    c.fillStyle = 'rgba(2,6,23,0.62)'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
    c.fillText(title, W / 2, H / 2 - 8);
    if (sub) { c.font = '14px system-ui'; c.fillText(sub, W / 2, H / 2 + 20); }
    c.textAlign = 'left';
  }
  function hint(c, P, text, W) {
    c.fillStyle = P.muted; c.font = '11px system-ui'; c.textAlign = 'center';
    c.fillText(text, W / 2, 16); c.textAlign = 'left';
  }
  function keyName(key) { return key.length === 1 ? key.toLowerCase() : key; }

  // ---- ULTRA shared: particles, sfx, mute, level hooks ----
  let AC = null, MUTED = !(window.GamesAudio && window.GamesAudio.sfxEnabled());
window.addEventListener('gamesaudiochange', function (e) { MUTED = !(e.detail && e.detail.sfx); });
  function sfx(kind) {
    if (MUTED) return;
    try {
      const Wnd = window.AudioContext || window.webkitAudioContext;
      if (!Wnd) return;
      if (!AC) AC = new Wnd();
      if (AC.state === 'suspended') { const rp = AC.resume(); if (rp && rp.catch) rp.catch(() => { /* ignore */ }); }
      const t = AC.currentTime;
      const P = { launch: [200, 540, .14, 'triangle', .10], hit: [160, 60, .09, 'square', .12], collect: [660, 990, .12, 'sine', .10], win: [523, 784, .32, 'triangle', .12], lose: [220, 85, .3, 'sawtooth', .08], thud: [95, 45, .13, 'sine', .16], pop: [320, 560, .08, 'triangle', .10], splash: [380, 720, .16, 'sine', .07] };
      const p = P[kind] || P.pop;
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = p[3]; o.frequency.setValueAtTime(p[0], t);
      o.frequency.exponentialRampToValueAtTime(Math.max(30, p[1]), t + p[2]);
      g.gain.setValueAtTime(p[4], t); g.gain.exponentialRampToValueAtTime(.001, t + p[2]);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + p[2] + .03);
      if (kind === 'win') {
        const o2 = AC.createOscillator(), g2 = AC.createGain();
        o2.type = 'sine'; o2.frequency.setValueAtTime(880, t + .09);
        o2.frequency.exponentialRampToValueAtTime(1318, t + .4);
        g2.gain.setValueAtTime(.09, t + .09); g2.gain.exponentialRampToValueAtTime(.001, t + .45);
        o2.connect(g2); g2.connect(AC.destination); o2.start(t + .09); o2.stop(t + .5);
      }
    } catch (e) { /* audio optional */ }
  }
  function muteKey(key, down) { if (down && (key === 'm' || key === 'M')) { MUTED = !MUTED; return true; } return false; }
  function burst(parts, x, y, col, n, sp) {
    n = n || 10; sp = sp || 160;
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = sp * (.25 + Math.random() * .75); parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - sp * .15, life: .35 + Math.random() * .5, t: 0, col: col, sz: 1.5 + Math.random() * 2.5 }); }
    if (parts.length > 420) parts.splice(0, parts.length - 420);
  }
  function puff(parts, x, y, col, sz) { parts.push({ x: x, y: y, vx: (Math.random() - .5) * 30, vy: (Math.random() - .5) * 30, life: .3 + Math.random() * .3, t: 0, col: col, sz: sz || 2 }); if (parts.length > 420) parts.splice(0, parts.length - 420); }
  function stepParts(parts, dt, grav) { for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.t += dt; if (p.t >= p.life) { parts.splice(i, 1); continue; } p.vy += (grav || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt; } }
  function drawParts(c, parts, ox, oy) { ox = ox || 0; oy = oy || 0; for (const p of parts) { c.globalAlpha = 1 - p.t / p.life; c.fillStyle = p.col; circle(c, p.x - ox, p.y - oy, p.sz); c.fill(); } c.globalAlpha = 1; }
  function gridDots(c, P, W, H, ox, oy) { c.fillStyle = P.grid; const sx = ((ox || 0) % 36 + 36) % 36, sy = ((oy || 0) % 36 + 36) % 36; for (let x = -sx; x < W; x += 36) for (let y = -sy; y < H; y += 36) c.fillRect(x, y, 2, 2); }
  function exposeHook(advance, info) { try { window.__ultraAdvance = advance; window.__ultraInfo = info; } catch (e) { /* ignore */ } }

  // ------------------------------- SLOPESLED -------------------------------
  ARCADE.register('slopesled', {
    name: 'Slope Sled', icon: '🛷', desc: 'Ride gravity downhill, grab stars',
    init(api) {
      const W = 560, H = 360, TRACK = 3400;
      const v = api.makeCanvas(W, H);
      const terr = (x) => 190 + x * 0.16 + Math.sin(x * 0.008) * 38 + Math.sin(x * 0.023) * 13;
      const slope = (x) => Math.atan((terr(x + 8) - terr(x - 8)) / 16);
      let stars = [], rocks = [], sled, score, health, overGame, won, finishX, keys = {}, distScore = 0, level = 1, lvScore = 0, lvHealth = 3, timeLeft = 60, gates = [], parts = [], trackLen = TRACK;
      function buildLevel() {
        trackLen = TRACK + (level - 1) * 650;
        sled = { x: 70, y: terr(70) - 12, vx: 120, vy: 0, speed: 120 + (level - 1) * 15, air: false, bounce: 0 };
        stars = []; rocks = []; gates = []; parts = [];
        const rockP = Math.min(0.55, 0.30 + level * 0.04);
        for (let x = 320; x < trackLen - 160; x += Math.max(105, 175 - level * 8) + Math.random() * 90) {
          const r = Math.random();
          if (r < 0.55) stars.push({ x: x, y: terr(x) - 34 - Math.random() * 30, got: false });
          else if (r < 0.55 + rockP) rocks.push({ x: x, y: terr(x) - 9, hit: false });
        }
        for (let i = 1; i <= 3; i++) { const gx = trackLen * (0.22 + i * 0.19); gates.push({ x: gx, y: terr(gx) - 42, got: false }); }
        overGame = false; won = false; finishX = trackLen - 90; keys = {}; distScore = 0;
        timeLeft = 36 + level * 5;
      }
      function reset() { level = 1; score = 0; lvScore = 0; health = 3; lvHealth = 3; buildLevel(); hud(); }
      function retryLevel() { score = lvScore; health = lvHealth; buildLevel(); hud(); }
      function nextLevel(bonus) { score += bonus; level++; lvScore = score; lvHealth = Math.min(4, health + 1); health = lvHealth; buildLevel(); sfx('win'); hud(); }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Level <b>' + level + '</b> · Time <b>' + Math.max(0, Math.ceil(timeLeft)) + 's</b> · Gates <b>' + gates.filter(g => g.got).length + '/' + gates.length + '</b> · Stars <b>' + stars.filter(s => s.got).length + '</b> · Hull <b>' + health + '</b></span>' +
            (overGame ? '<span class="font-bold">Game over</span>' : '') }));
      }
      reset();
      const held = (k) => keys[k];
      const onPtr = () => { if (overGame) { retryLevel(); return; } if (!sled.air) { sled.vy = -300; sled.air = true; sfx('pop'); } };
      v.canvas.addEventListener('pointerdown', onPtr);
      exposeHook(() => { if (!overGame) nextLevel(200 + health * 100); }, () => ({ slug: 'slopesled', level: level, score: score, over: overGame }));
      return {
        onKey(key, down) {
          if (muteKey(key, down)) return;
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (down && overGame && (k === 'r' || key === 'Enter')) { retryLevel(); return; }
          if (down && (key === ' ' || k === 'w' || key === 'ArrowUp') && !sled.air && !overGame) {
            sled.vy = -300; sled.vx = Math.max(sled.vx, sled.speed * Math.cos(slope(sled.x)));
            sled.air = true; sfx('pop');
          }
        },
        step(dt) {
          if (overGame) return;
          stepParts(parts, dt, 520);
          timeLeft -= dt;
          if (timeLeft <= 0) { timeLeft = 0; overGame = true; sfx('lose'); hud(); return; }
          const brake = held('ArrowDown') || held('s') || held('ArrowLeft') || held('a');
          const tuck = held('ArrowRight') || held('d') || held(' ');
          if (!sled.air) {
            const a = slope(sled.x);
            sled.speed += (920 * Math.sin(a) + (tuck ? 190 : 0) - (brake ? 560 : 0)) * dt;
            sled.speed = clamp(sled.speed, brake ? 0 : 45, 620);
            if (brake) sled.speed = Math.max(0, sled.speed - 480 * dt);
            const ahead = slope(sled.x + 26), curv = ahead - a;
            if (sled.speed > 300 && curv < -0.10) { // crest: launch off the lip
              sled.air = true; sled.vx = sled.speed * Math.cos(a); sled.vy = sled.speed * Math.sin(a);
            } else {
              sled.x += sled.speed * Math.cos(a) * dt;
              sled.y = terr(sled.x) - 12;
              if (Math.random() < 0.55) puff(parts, sled.x - 16, sled.y + 8, '#7dd3fc', 2.4);
            }
          }
          if (sled.air) {
            sled.vy += 980 * dt; sled.x += sled.vx * dt; sled.y += sled.vy * dt;
            if (tuck) sled.vx += 120 * dt;
            if (brake) sled.vx = Math.max(40, sled.vx - 300 * dt);
            const gy = terr(sled.x) - 12;
            if (sled.y >= gy && sled.vy > -60) {
              sled.y = gy; sled.air = false;
              sled.speed = clamp(Math.hypot(sled.vx, sled.vy), 60, 620);
              if (sled.vy > 430) { sled.bounce = 0.25; burst(parts, sled.x, sled.y + 8, '#bae6fd', 12, 150); sfx('thud'); }
            }
          }
          if (sled.bounce > 0) sled.bounce -= dt;
          sled.x = clamp(sled.x, 30, trackLen - 20);
          stars.forEach(s => {
            if (!s.got && Math.hypot(sled.x - s.x, sled.y - 8 - s.y) < 26) { s.got = true; score += 50; burst(parts, s.x, s.y, '#fbbf24', 10, 130); sfx('collect'); hud(); }
          });
          gates.forEach(gt => {
            if (!gt.got && Math.hypot(sled.x - gt.x, sled.y - 8 - gt.y) < 34) { gt.got = true; timeLeft += 5; score += 40; burst(parts, gt.x, gt.y, '#4ade80', 14, 160); sfx('collect'); hud(); }
          });
          rocks.forEach(r => {
            if (!r.hit && Math.hypot(sled.x - r.x, sled.y - 6 - r.y) < 24) {
              r.hit = true; health--; score = Math.max(0, score - 30);
              burst(parts, r.x, r.y, '#94a3b8', 12, 170); sfx('hit');
              if (!sled.air) sled.speed *= 0.35; else sled.vx *= 0.4;
              hud();
              if (health <= 0) { overGame = true; sfx('lose'); hud(); }
            }
          });
          const ds = Math.floor(sled.x / 18);
          if (ds > distScore) { score += ds - distScore; distScore = ds; if (ds % 18 === 0) hud(); }
          if (!overGame && sled.x >= finishX) { nextLevel(200 + health * 100 + Math.round(timeLeft) * 2); }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const camX = clamp(sled.x - 150, 0, Math.max(0, trackLen - W));
          const camY = clamp(sled.y - 225, -40, terr(trackLen) - H + 120);
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          gridDots(c, P, W, H, camX * 0.4, camY * 0.4);
          c.fillStyle = P.grid;
          for (let i = 0; i < 6; i++) { // far peaks
            const mx = ((i * 190 - camX * 0.25) % (W + 220) + W + 220) % (W + 220) - 110;
            c.beginPath(); c.moveTo(mx, 150); c.lineTo(mx + 80, 60 + (i % 3) * 22); c.lineTo(mx + 170, 150); c.closePath(); c.fill();
          }
          c.beginPath(); c.moveTo(-10, H + 10);
          for (let sx = -10; sx <= W + 10; sx += 12) c.lineTo(sx, terr(camX + sx) - camY);
          c.lineTo(W + 10, H + 10); c.closePath();
          const grad = c.createLinearGradient(0, 120, 0, H);
          grad.addColorStop(0, document.documentElement.classList.contains('dark') ? '#e2e8f0' : '#ffffff');
          grad.addColorStop(1, P.sky);
          c.fillStyle = grad; c.fill();
          c.strokeStyle = P.accent; c.lineWidth = 2; c.beginPath();
          for (let sx = 0; sx <= W; sx += 12) { const y = terr(camX + sx) - camY; sx ? c.lineTo(sx, y) : c.moveTo(sx, y); }
          c.stroke(); c.lineWidth = 1;
          for (let tx = Math.floor(camX / 170) * 170; tx < camX + W + 170; tx += 170) { // pines
            if (tx % 340 === 0) continue;
            const sx = tx - camX, sy = terr(tx) - camY;
            c.fillStyle = P.ok; c.beginPath();
            c.moveTo(sx, sy - 44); c.lineTo(sx - 14, sy - 12); c.lineTo(sx + 14, sy - 12); c.closePath(); c.fill();
            c.fillRect(sx - 2, sy - 12, 4, 12);
          }
          gates.forEach(gt => { if (gt.got || gt.x < camX - 40 || gt.x > camX + W + 40) return; const gx = gt.x - camX, gy = gt.y - camY; c.strokeStyle = P.ok; c.lineWidth = 3; circle(c, gx, gy, 17); c.stroke(); c.lineWidth = 1; c.fillStyle = P.ok; c.font = 'bold 10px system-ui'; c.textAlign = 'center'; c.fillText('+5s', gx, gy + 3); c.textAlign = 'left'; });
          stars.forEach(s => { if (!s.got && s.x > camX - 30 && s.x < camX + W + 30) { c.fillStyle = P.amber; star(c, s.x - camX, s.y - camY, 10); c.fill(); } });
          rocks.forEach(r => {
            if (r.x < camX - 30 || r.x > camX + W + 30) return;
            c.fillStyle = r.hit ? P.faint : P.muted;
            c.beginPath(); const rx = r.x - camX, ry = r.y - camY;
            c.moveTo(rx - 12, ry + 8); c.lineTo(rx - 6, ry - 8); c.lineTo(rx + 5, ry - 12); c.lineTo(rx + 12, ry + 4); c.lineTo(rx + 8, ry + 8); c.closePath(); c.fill();
          });
          c.fillStyle = P.bad; c.fillRect(finishX - camX - 3, terr(finishX) - camY - 58, 4, 58);
          c.fillStyle = P.amber; c.fillRect(finishX - camX + 1, terr(finishX) - camY - 58, 20, 12);
          const sx = sled.x - camX, sy = sled.y - camY + 10;
          c.fillStyle = 'rgba(2,6,23,0.18)'; c.beginPath(); c.ellipse(sx, terr(sled.x) - camY + 4, 24, 6, 0, 0, 6.283); c.fill();
          c.save(); c.translate(sx, sy); c.rotate(sled.air ? clamp(sled.vy / 1400, -0.4, 0.5) : slope(sled.x));
          const sq = sled.bounce > 0 ? clamp(1 - sled.bounce * 0.7, 0.78, 1) : 1; c.scale(1 + (1 - sq) * 0.7, sq);
          c.fillStyle = P.rose; rr(c, -22, -4, 44, 8, 4); c.fill();
          c.fillStyle = P.ink; circle(c, 2, -14, 7); c.fill(); // rider head
          c.strokeStyle = P.ink; c.lineWidth = 4; c.beginPath(); c.moveTo(2, -8); c.lineTo(-6, 0); c.stroke(); c.lineWidth = 1;
          c.restore();
          if (sled.bounce > 0) { c.fillStyle = P.amber; c.font = 'bold 13px system-ui'; c.textAlign = 'center'; c.fillText('Big landing!', sx, sy - 34); c.textAlign = 'left'; }
          drawParts(c, parts, camX, camY);
          if (timeLeft < 10 && !overGame) { c.fillStyle = P.bad; c.font = 'bold 14px system-ui'; c.textAlign = 'center'; c.fillText('⏱ ' + Math.ceil(timeLeft) + 's — hit a green gate!', sx, 40); c.textAlign = 'left'; }
          hint(c, P, '→/D tuck · hold ↓/S or ←/A brake · ↑/W or Space hop · green gates +5s', W);
          if (overGame) over(c, W, H, 'Game over', 'Press R or click to retry level ' + level + ' — banked score kept.');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onPtr); }
      };
    }
  });
  // ------------------------------- CANNONARC -------------------------------
  ARCADE.register('cannonarc', {
    name: 'Cannon Arc', icon: '🎯', desc: 'Arc shells through the wind',
    init(api) {
      const W = 560, H = 360;
      const v = api.makeCanvas(W, H);
      const groundY = (x) => 322 - 26 * Math.sin(x * 0.012) - Math.max(0, (x - 330)) * 0.06;
      let angle = 46, power = 360, wind = 20, shots = 6, score = 0, overGame = false, won = false, level = 1, lvScore = 0, parts = [];
      let ball = null, targets = [], barrels = [], keys = {}, trail = [], msg = '', msgT = 0;
      const cannon = { x: 62, y: groundY(62) };
      function newWind() { wind = Math.round((Math.random() * 110 - 55) * (1 + (level - 1) * 0.15)); }
      function buildLevel() {
        targets = []; barrels = [];
        const n = Math.min(5, 2 + level);
        const spd = level >= 2 ? 20 + level * 7 : 0;
        for (let i = 0; i < n; i++) {
          const bx = 230 + i * (270 / Math.max(1, n - 1)) + Math.random() * 20 - 10;
          targets.push({ x: bx, lo: bx - 42, hi: bx + 42, vx: spd ? spd * (Math.random() < 0.5 ? -1 : 1) : 0, r: 17 - (i % 3) * 1.5, alive: true, bob: Math.random() * 6 });
        }
        const nb = Math.min(3, level);
        for (let i = 0; i < nb; i++) barrels.push({ x: 210 + Math.random() * 300, alive: true });
        shots = 5 + Math.min(3, level); overGame = false; won = false; ball = null; trail = []; parts = []; keys = {};
        newWind();
      }
      function reset() { level = 1; score = 0; lvScore = 0; angle = 46; power = 360; msg = ''; msgT = 0; buildLevel(); hud(); }
      function retryLevel() { score = lvScore; angle = 46; power = 360; buildLevel(); hud(); }
      function nextLevel(bonus) { score += bonus; level++; lvScore = score; buildLevel(); sfx('win'); hud(); }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Level <b>' + level + '</b> · Shots <b>' + shots + '</b> · Wind <b>' + (wind === 0 ? 'calm' : (wind > 0 ? '→' : '←') + ' ' + Math.abs(wind)) + '</b></span>' +
            (overGame ? '<span class="font-bold">Game over</span>' : '') }));
      }
      reset();
      exposeHook(() => { if (!overGame) nextLevel(200 + shots * 40); }, () => ({ slug: 'cannonarc', level: level, score: score, over: overGame }));
      function fire() {
        if (overGame || ball || shots <= 0) return;
        const a = angle * Math.PI / 180;
        const mx = cannon.x + Math.cos(a) * 34, my = cannon.y - 16 - Math.sin(a) * 34;
        ball = { x: mx, y: my, vx: Math.cos(a) * power, vy: -Math.sin(a) * power };
        shots--; trail = [{ x: mx, y: my }]; burst(parts, mx, my, '#fbbf24', 8, 120); sfx('launch'); hud();
      }
      const onMove = (e) => {
        const p = api.pointerPos(e, v.canvas, W, H);
        const dx = p.x - cannon.x, dy = (cannon.y - 16) - p.y;
        if (dx > 8) {
          angle = clamp(Math.atan2(dy, dx) * 180 / Math.PI, 10, 82);
          power = clamp(Math.hypot(dx, dy) * 1.9, 180, 540);
        }
      };
      const onDown = (e) => { if (overGame) { retryLevel(); return; } onMove(e); fire(); };
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerdown', onDown);
      return {
        onKey(key, down) {
          if (muteKey(key, down)) return;
          keys[keyName(key)] = down; keys[key] = down;
          if (down && overGame && keyName(key) === 'r') retryLevel();
        },
        step(dt) {
          if (msgT > 0) msgT -= dt;
          stepParts(parts, dt, 300);
          if (overGame) return;
          targets.forEach(t => { if (t.alive && t.vx) { t.x += t.vx * dt; if (t.x < t.lo || t.x > t.hi) { t.vx *= -1; t.x = clamp(t.x, t.lo, t.hi); } } });
          if (keys.ArrowUp || keys.w) angle = clamp(angle + 42 * dt, 10, 82);
          if (keys.ArrowDown || keys.s) angle = clamp(angle - 42 * dt, 10, 82);
          if (keys.ArrowRight || keys.d) power = clamp(power + 260 * dt, 180, 540);
          if (keys.ArrowLeft || keys.a) power = clamp(power - 260 * dt, 180, 540);
          if (keys[' '] && !ball && !this._sp) { this._sp = true; fire(); }
          if (!keys[' ']) this._sp = false;
          if (!ball) return;
          const sub = 3;
          for (let i = 0; i < sub && ball; i++) {
            ball.vx += wind * dt / sub; ball.vy += 340 * dt / sub;
            ball.x += ball.vx * dt / sub; ball.y += ball.vy * dt / sub;
            trail.push({ x: ball.x, y: ball.y }); if (trail.length > 90) trail.shift();
            puff(parts, ball.x, ball.y, '#fbbf24', 2);
            for (const b of barrels) {
              if (b.alive && Math.hypot(ball.x - b.x, ball.y - (groundY(b.x) - 14)) < 20) {
                b.alive = false; burst(parts, b.x, groundY(b.x) - 14, '#f97316', 26, 260); burst(parts, b.x, groundY(b.x) - 14, '#ef4444', 16, 180); sfx('thud');
                targets.forEach(t => { if (t.alive && Math.abs(t.x - b.x) < 105) { t.alive = false; score += 120; burst(parts, t.x, groundY(t.x) - 24, '#ef4444', 10, 150); } });
                msg = 'BOOM! Barrel down!'; msgT = 1.6; ball = null; hud(); break;
              }
            }
            if (!ball) break;
            for (const t of targets) {
              if (t.alive && Math.hypot(ball.x - t.x, ball.y - (groundY(t.x) - 24)) < t.r + 6) {
                const d = Math.hypot(ball.x - t.x, ball.y - (groundY(t.x) - 24));
                t.alive = false; score += d < 7 ? 150 : 100; msg = d < 7 ? 'Bullseye!' : 'Hit!'; msgT = 1.4;
                burst(parts, t.x, groundY(t.x) - 24, '#ef4444', 14, 170); sfx(d < 7 ? 'collect' : 'hit');
                ball = null; hud(); break;
              }
            }
            if (ball && (ball.y > groundY(ball.x) - 2 || ball.x > W + 20 || ball.x < -20)) {
              msg = 'Miss'; msgT = 0.9; ball = null;
            }
          }
          if (!ball) {
            if (targets.every(t => !t.alive)) { nextLevel(200 + shots * 40); return; }
            newWind();
            if (shots <= 0) { overGame = true; sfx('lose'); }
            hud();
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const skg = c.createLinearGradient(0, 0, 0, H);
          skg.addColorStop(0, document.documentElement.classList.contains('dark') ? '#1e293b' : '#e0f2fe'); skg.addColorStop(1, P.bg);
          c.fillStyle = skg; c.fillRect(0, 0, W, H);
          gridDots(c, P, W, H, wind * 2, 0);
          c.fillStyle = P.panel; c.beginPath(); c.moveTo(0, H);
          for (let x = 0; x <= W; x += 14) c.lineTo(x, groundY(x));
          c.lineTo(W, H); c.closePath(); c.fill();
          c.strokeStyle = P.line; c.beginPath();
          for (let x = 0; x <= W; x += 14) { const y = groundY(x); x ? c.lineTo(x, y) : c.moveTo(x, y); }
          c.stroke();
          barrels.forEach(b => {
            if (!b.alive) return;
            const by = groundY(b.x);
            c.fillStyle = 'rgba(2,6,23,0.18)'; c.beginPath(); c.ellipse(b.x, by + 2, 16, 4, 0, 0, 6.283); c.fill();
            const bg2 = c.createLinearGradient(b.x - 11, by - 28, b.x + 11, by);
            bg2.addColorStop(0, '#f87171'); bg2.addColorStop(1, '#b91c1c');
            c.fillStyle = bg2; rr(c, b.x - 11, by - 28, 22, 28, 4); c.fill();
            c.fillStyle = '#fff'; c.font = 'bold 9px system-ui'; c.textAlign = 'center'; c.fillText('TNT', b.x, by - 12); c.textAlign = 'left';
          });
          targets.forEach(t => {
            if (!t.alive) return;
            const ty = groundY(t.x) - 24;
            c.fillStyle = 'rgba(2,6,23,0.15)'; c.beginPath(); c.ellipse(t.x, groundY(t.x) + 2, t.r + 4, 4, 0, 0, 6.283); c.fill();
            c.fillStyle = P.muted; c.fillRect(t.x - 3, ty + 10, 6, groundY(t.x) - ty - 10);
            circle(c, t.x, ty, t.r); c.fillStyle = '#fff'; c.fill();
            circle(c, t.x, ty, t.r * 0.66); c.fillStyle = P.bad; c.fill();
            circle(c, t.x, ty, t.r * 0.34); c.fillStyle = '#fff'; c.fill();
            circle(c, t.x, ty, 3); c.fillStyle = P.bad; c.fill();
          });
          // cannon
          c.fillStyle = P.ink; circle(c, cannon.x - 14, cannon.y - 2, 9); c.fill(); circle(c, cannon.x + 14, cannon.y - 2, 9); c.fill();
          c.fillStyle = P.muted; rr(c, cannon.x - 24, cannon.y - 18, 48, 14, 5); c.fill();
          c.save(); c.translate(cannon.x, cannon.y - 16); c.rotate(-angle * Math.PI / 180);
          c.fillStyle = P.ink; rr(c, 0, -6, 38, 12, 5); c.fill(); c.restore();
          circle(c, cannon.x, cannon.y - 16, 9); c.fillStyle = P.accent; c.fill();
          if (trail.length > 1) {
            c.fillStyle = P.amber;
            trail.forEach((p, i) => { if (i % 3 === 0) { circle(c, p.x, p.y, 2); c.fill(); } });
          }
          if (ball) { c.fillStyle = P.ink; circle(c, ball.x, ball.y, 6); c.fill(); }
          c.fillStyle = P.ink; c.font = 'bold 13px ui-monospace, monospace';
          c.fillText('∠ ' + Math.round(angle) + '°   ⚡ ' + Math.round(power), 14, 34);
          c.fillStyle = wind > 0 ? P.sky : (wind < 0 ? P.rose : P.muted);
          c.font = 'bold 15px system-ui';
          c.fillText(wind === 0 ? 'Wind calm' : ('Wind ' + (wind > 0 ? '▶▶' : '◀◀') + ' ' + Math.abs(wind)), 14, 56);
          if (msgT > 0) { c.fillStyle = P.amber; c.font = 'bold 20px system-ui'; c.textAlign = 'center'; c.fillText(msg, W / 2, 54); c.textAlign = 'left'; }
          drawParts(c, parts);
          hint(c, P, '↑↓ angle · ←→ power · Space fire — or aim with pointer and click · barrels go BOOM', W);
          if (overGame) over(c, W, H, 'Game over', 'Press R or click to retry level ' + level + ' — banked score kept.');
        },
        destroy() { v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerdown', onDown); }
      };
    }
  });

  // ------------------------------- ORBITLINK -------------------------------
  ARCADE.register('orbitlink', {
    name: 'Orbit Link', icon: '🛰️', desc: 'Slingshot a moon into the ring',
    init(api) {
      const W = 560, H = 360;
      const v = api.makeCanvas(W, H);
      const CX = 290, CY = 182, MU = 2360000;
      let moon, flying, attempts, score, overGame, won, aimAng, aimSpd, keys = {}, trail = [], dragging = false, dragP = null, msg = '', msgT = 0, level = 1, lvScore = 0, ringR = 108, need = 1, linked = 0, parts = [];
      function moonStart() {
        const a = -2.25;
        return { x: CX + Math.cos(a) * 178, y: CY + Math.sin(a) * 178, vx: 0, vy: 0, prevAng: Math.atan2(Math.sin(a), Math.cos(a)), swept: 0, hold: 0, t: 0 };
      }
      function resetMoon() { moon = moonStart(); flying = false; trail = []; aimAng = 0.5; aimSpd = Math.sqrt(MU / ringR); }
      function buildLevel() { ringR = Math.max(76, 108 - (level - 1) * 8); need = Math.min(3, level); linked = 0; attempts = 3; parts = []; resetMoon(); }
      function reset() {
        level = 1; score = 0; lvScore = 0; overGame = false; won = false; keys = {}; msg = ''; msgT = 0;
        buildLevel(); hud();
      }
      function retryLevel() { score = lvScore; overGame = false; buildLevel(); hud(); }
      function nextLevel(bonus) { score += bonus; level++; lvScore = score; buildLevel(); sfx('win'); hud(); }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Level <b>' + level + '</b> · Moons <b>' + attempts + '</b> · Linked <b>' + linked + '/' + need + '</b></span>' + (overGame ? '<span class="font-bold">Game over</span>' : '') }));
      }
      reset();
      exposeHook(() => { if (!overGame) nextLevel(200); }, () => ({ slug: 'orbitlink', level: level, score: score, over: overGame }));
      function endAttempt(ok, why) {
        flying = false; msg = why; msgT = 1.8;
        if (ok) {
          linked++; score += 150;
          burst(parts, moon.x, moon.y, '#4ade80', 18, 160); sfx('collect');
          if (linked >= need) { nextLevel(0); return; }
          hud(); resetMoon(); return;
        }
        attempts--;
        burst(parts, moon.x, moon.y, '#f87171', 14, 150); sfx('hit');
        if (attempts <= 0) { overGame = true; sfx('lose'); }
        hud();
        if (!overGame) resetMoon();
      }
      function launch(ang, spd) {
        if (flying || overGame || attempts <= 0) return;
        // Small dead-center error keeps it a game: no auto-fail, gravity does the work.
        moon.vx = Math.cos(ang) * spd; moon.vy = Math.sin(ang) * spd;
        moon.prevAng = Math.atan2(moon.y - CY, moon.x - CX);
        flying = true;
        burst(parts, moon.x, moon.y, '#fbbf24', 8, 110); sfx('launch');
      }
      const onDown = (e) => {
        if (overGame) { retryLevel(); return; }
        if (flying) return;
        dragging = true; dragP = api.pointerPos(e, v.canvas, W, H);
      };
      const onMove = (e) => {
        if (!dragging || flying) return;
        const p = api.pointerPos(e, v.canvas, W, H); dragP = p;
        const dx = moon.x - p.x, dy = moon.y - p.y;
        if (Math.hypot(dx, dy) > 12) { aimAng = Math.atan2(dy, dx); aimSpd = clamp(Math.hypot(dx, dy) * 2.4, 90, 230); }
      };
      const onUp = (e) => {
        if (!dragging) return; dragging = false; onMove(e);
        if (!flying && !overGame) launch(aimAng, aimSpd);
      };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      return {
        onKey(key, down) {
          if (muteKey(key, down)) return;
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (!down) return;
          if (overGame && k === 'r') { retryLevel(); return; }
          if (key === ' ') { if (!flying) launch(aimAng, aimSpd); }
        },
        step(dt) {
          if (msgT > 0) msgT -= dt;
          stepParts(parts, dt, 0);
          if (overGame) return;
          if (!flying) {
            if (keys.ArrowLeft || keys.a) aimAng -= 1.7 * dt;
            if (keys.ArrowRight || keys.d) aimAng += 1.7 * dt;
            if (keys.ArrowUp || keys.w) aimSpd = clamp(aimSpd + 90 * dt, 80, 240);
            if (keys.ArrowDown || keys.s) aimSpd = clamp(aimSpd - 90 * dt, 80, 240);
            return;
          }
          const sub = 4;
          for (let i = 0; i < sub; i++) {
            const dx = CX - moon.x, dy = CY - moon.y, d = Math.max(10, Math.hypot(dx, dy));
            const g = MU / (d * d);
            moon.vx += (dx / d) * g * dt / sub; moon.vy += (dy / d) * g * dt / sub;
            moon.x += moon.vx * dt / sub; moon.y += moon.vy * dt / sub;
          }
          moon.t += dt;
          trail.push({ x: moon.x, y: moon.y }); if (trail.length > 220) trail.shift();
          if (Math.random() < 0.6) puff(parts, moon.x, moon.y, '#fbbf24', 2);
          const d = Math.hypot(moon.x - CX, moon.y - CY);
          const ang = Math.atan2(moon.y - CY, moon.x - CX);
          let da = ang - moon.prevAng;
          while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
          moon.prevAng = ang;
          if (Math.abs(d - ringR) < 17) { moon.hold += dt; moon.swept += Math.abs(da); } else moon.hold = Math.max(0, moon.hold - dt * 0.5);
          const circ = Math.abs(aimSpd - Math.sqrt(MU / ringR));
          if (moon.hold > 1.1 && moon.swept > 1.9) { score += Math.max(60, 180 - Math.round(circ)); endAttempt(true, 'Orbit linked!'); return; }
          if (d < 46) { endAttempt(false, 'Crashed into the planet'); return; }
          if (d > 520 || moon.t > 26) { endAttempt(false, d > 520 ? 'Drifted away' : 'Out of time'); }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = document.documentElement.classList.contains('dark') ? '#020617' : '#e0f2fe'; c.fillRect(0, 0, W, H);
          c.fillStyle = P.faint;
          for (let i = 0; i < 40; i++) c.fillRect((i * 137) % W, (i * 89) % H, 2, 2);
          const vg = Math.sqrt(MU / ringR);
          c.strokeStyle = P.ok; c.lineWidth = 2; c.setLineDash([8, 7]);
          circle(c, CX, CY, ringR); c.stroke(); c.setLineDash([]);
          c.strokeStyle = P.ok; c.globalAlpha = 0.35; circle(c, CX, CY, ringR - 17); c.stroke(); circle(c, CX, CY, ringR + 17); c.stroke(); c.globalAlpha = 1; c.lineWidth = 1;
          const pg = c.createRadialGradient(CX - 12, CY - 14, 6, CX, CY, 42);
          pg.addColorStop(0, P.sky); pg.addColorStop(1, P.indigo);
          c.fillStyle = pg; circle(c, CX, CY, 38); c.fill();
          c.fillStyle = P.grid; circle(c, CX - 12, CY - 8, 6); c.fill(); circle(c, CX + 14, CY + 10, 8); c.fill(); circle(c, CX + 4, CY - 18, 4); c.fill();
          if (trail.length > 1) {
            c.strokeStyle = P.amber; c.beginPath();
            trail.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.stroke();
          }
          const mg2 = c.createRadialGradient(moon.x - 4, moon.y - 4, 2, moon.x, moon.y, 12);
          mg2.addColorStop(0, '#fff'); mg2.addColorStop(1, '#94a3b8');
          c.fillStyle = mg2; circle(c, moon.x, moon.y, 11); c.fill();
          c.fillStyle = P.muted;
          const ra = moon.t * 1.5;
          circle(c, moon.x + Math.cos(ra) * 4 - 2, moon.y + Math.sin(ra) * 4 - 1, 3); c.fill(); circle(c, moon.x + Math.cos(ra + 2.4) * 5, moon.y + Math.sin(ra + 2.4) * 5, 2); c.fill();
          if (!flying && !overGame) {
            c.strokeStyle = P.amber; c.lineWidth = 2; c.setLineDash([5, 5]); c.beginPath();
            c.moveTo(moon.x, moon.y); c.lineTo(moon.x + Math.cos(aimAng) * 46, moon.y + Math.sin(aimAng) * 46); c.stroke(); c.setLineDash([]);
            const ex = moon.x + Math.cos(aimAng) * 46, ey = moon.y + Math.sin(aimAng) * 46;
            c.fillStyle = P.amber; c.beginPath();
            c.moveTo(ex, ey); c.lineTo(ex - Math.cos(aimAng - 0.42) * 11, ey - Math.sin(aimAng - 0.42) * 11);
            c.lineTo(ex - Math.cos(aimAng + 0.42) * 11, ey - Math.sin(aimAng + 0.42) * 11); c.closePath(); c.fill();
            c.lineWidth = 1;
            c.fillStyle = P.ink; c.font = '12px ui-monospace, monospace';
            c.fillText('speed ' + Math.round(aimSpd) + ' / orbit ' + Math.round(vg), 12, H - 30);
            if (dragP && dragging) { c.strokeStyle = P.rose; c.beginPath(); c.moveTo(moon.x, moon.y); c.lineTo(dragP.x, dragP.y); c.stroke(); }
          }
          if (msgT > 0) { c.fillStyle = P.amber; c.font = 'bold 19px system-ui'; c.textAlign = 'center'; c.fillText(msg, W / 2, 34); c.textAlign = 'left'; }
          drawParts(c, parts);
          hint(c, P, '←→ aim · ↑↓ speed · Space launch — or drag back from the moon and release', W);
          if (overGame) over(c, W, H, 'Out of moons', 'Press R or click to retry level ' + level + ' — banked score kept.');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });
  // ------------------------------- WRECKPILE -------------------------------
  ARCADE.register('wreckpile', {
    name: 'Wreck Pile', icon: '🏗️', desc: 'Cut supports, topple the tower',
    init(api) {
      const W = 560, H = 360, GY = 320;
      const v = api.makeCanvas(W, H);
      // supports: vertical wood posts. blocks: planks resting on posts/other planks.
      let supports, blocks, cuts, score, overGame, won, fallen, sawX, settleT, keys = {}, level = 1, lvScore = 0, parts = [], msg = '', msgT = 0;
      function sup(x, y, w, h) { return { x: x, y: y, w: w, h: h, alive: true, flash: 0 }; }
      function blk(x, y, w, h, color, gold, tnt) {
        return { x: x, y: y, w: w, h: h, color: color, gold: !!gold, tnt: !!tnt, exploded: false, vx: 0, vy: 0, angle: 0, va: 0,
          oy: y, falling: false, counted: false, settled: false };
      }
      function buildLevel() {
        supports = [
          sup(252, 278, 12, 42), sup(318, 278, 12, 42),      // bottom pair under plank A
          sup(262, 214, 12, 42), sup(308, 214, 12, 42),      // middle pair on plank A
          sup(292, 150, 12, 42),                              // single post on plank B
          sup(386, 278, 12, 42), sup(430, 278, 12, 42),      // side stack posts
          sup(404, 214, 12, 42)                               // side stack top post (stands on side plank)
        ];
        blocks = [
          blk(235, 256, 120, 22, '#b45309'),                  // A
          blk(245, 192, 110, 22, '#92400e'),                  // B
          blk(262, 128, 64, 22, '#d97706', true),             // gold prize
          blk(365, 256, 100, 22, '#b45309'),                  // side plank
          blk(382, 192, 66, 22, '#92400e')                    // side top block on the side top post
        ];
        if (level >= 2) blocks.push(blk(398, 158, 36, 34, '#dc2626', false, true));
        if (level >= 3) { blocks.push(blk(256, 106, 76, 22, '#92400e')); supports.push(sup(286, 64, 12, 42)); }
        if (level >= 4) blocks.push(blk(274, 42, 40, 22, '#b45309'));
        cuts = Math.max(3, 7 - level); overGame = false; won = false; fallen = 0; sawX = 258; settleT = 0; keys = {}; parts = [];
      }
      function reset() { level = 1; score = 0; lvScore = 0; msg = ''; msgT = 0; buildLevel(); hud(); }
      function retryLevel() { score = lvScore; buildLevel(); hud(); }
      function nextLevel(bonus) { score += bonus; level++; lvScore = score; buildLevel(); msg = 'Level ' + level + '!'; msgT = 1.8; sfx('win'); hud(); }
      function explodeAt(x, y) {
        burst(parts, x, y, '#f97316', 28, 280); burst(parts, x, y, '#ef4444', 16, 190); sfx('thud');
        supports.forEach(s => { if (s.alive && Math.hypot(s.x + s.w / 2 - x, s.y + s.h / 2 - y) < 118) { s.alive = false; score += 15; } });
        blocks.forEach(b => {
          const cx = b.x + b.w / 2, cy = b.y + b.h / 2;
          if (Math.hypot(cx - x, cy - y) < 118 && !b.falling) { b.falling = true; b.settled = false; b.vy = -190; b.vx = clamp((cx - x) * 1.4, -170, 170); b.va = (Math.random() - 0.5) * 1.2; }
        });
        hud();
      }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Level <b>' + level + '</b> · Cuts <b>' + cuts + '</b> · Fallen <b>' + fallen + '</b></span>' +
            (overGame ? '<span class="font-bold">Game over</span>' : '') }));
      }
      reset();
      exposeHook(() => { if (!overGame) nextLevel(200); }, () => ({ slug: 'wreckpile', level: level, score: score, over: overGame }));
      function isSupported(b) {
        const bottom = b.y + b.h;
        const overlaps = (sx, sw) => Math.min(b.x + b.w, sx + sw) - Math.max(b.x, sx) > Math.min(b.w, sw) * 0.35;
        for (const s of supports) if (s.alive && Math.abs(s.y - bottom) < 3 && overlaps(s.x, s.w)) return s;
        for (const o of blocks) {
          if (o === b || o.falling) continue;
          if (Math.abs(o.y - bottom) < 3 && overlaps(o.x, o.w)) return o;
        }
        // resting on the ground counts as supported
        if (Math.abs(GY - bottom) < 3) return 'ground';
        return null;
      }
      function surfaceBelow(b) {
        let surf = GY;
        const overlaps = (sx, sw) => Math.min(b.x + b.w, sx + sw) - Math.max(b.x, sx) > 4;
        for (const s of supports) if (s.alive && s.y >= b.y + b.h - 2 && overlaps(s.x, s.w)) surf = Math.min(surf, s.y);
        for (const o of blocks) {
          if (o === b || o.falling) continue;
          if (o.y >= b.y + b.h - 6 && overlaps(o.x, o.w)) surf = Math.min(surf, o.y);
        }
        return surf;
      }
      function cutAt(px, py) {
        if (overGame || cuts <= 0) return;
        let best = null, bd = 1e9;
        for (const s of supports) {
          if (!s.alive) continue;
          const cx = s.x + s.w / 2, cy = s.y + s.h / 2;
          const inside = px >= s.x - 8 && px <= s.x + s.w + 8 && py >= s.y - 6 && py <= s.y + s.h + 6;
          const d = Math.hypot(px - cx, py - cy);
          if (inside && d < bd) { bd = d; best = s; }
        }
        if (best) { best.alive = false; best.flash = 0.3; cuts--; burst(parts, best.x + best.w / 2, best.y + best.h / 2, '#d97706', 10, 140); sfx('hit'); hud(); }
      }
      let pointerDown = false;
      const onDown = (e) => { if (overGame) { retryLevel(); return; } pointerDown = true; const p = api.pointerPos(e, v.canvas, W, H); sawX = p.x; cutAt(p.x, p.y); };
      const onMove = (e) => { const p = api.pointerPos(e, v.canvas, W, H); sawX = p.x; if (pointerDown) cutAt(p.x, p.y); };
      const onUp = () => { pointerDown = false; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      return {
        onKey(key, down) {
          if (muteKey(key, down)) return;
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (down && overGame && k === 'r') { retryLevel(); return; }
          if (down && key === ' ') {
            let best = null, bd = 1e9;
            for (const s of supports) {
              if (!s.alive) continue;
              const d = Math.abs((s.x + s.w / 2) - sawX);
              if (d < bd) { bd = d; best = s; }
            }
            if (best) cutAt(best.x + best.w / 2, best.y + best.h / 2);
          }
        },
        step(dt) {
          if (msgT > 0) msgT -= dt;
          stepParts(parts, dt, 620);
          if (overGame) return;
          if (keys.ArrowLeft || keys.a) sawX = clamp(sawX - 320 * dt, 30, W - 30);
          if (keys.ArrowRight || keys.d) sawX = clamp(sawX + 320 * dt, 30, W - 30);
          supports.forEach(s => { if (s.flash > 0) s.flash -= dt; });
          // posts break away when the block under them falls, so cuts cascade
          for (const s of supports) {
            if (!s.alive) continue;
            const bottom = s.y + s.h;
            const ok = Math.abs(GY - bottom) < 3 || blocks.some(b => !b.falling &&
              Math.abs(b.y - bottom) < 5 &&
              Math.min(s.x + s.w, b.x + b.w) - Math.max(s.x, b.x) > 4);
            if (!ok) s.alive = false;
          }
          let anyFalling = false;
          // repeat passes so stacks cascade within a frame
          for (let pass = 0; pass < 2; pass++) {
            for (const b of blocks) {
              if (b.settled) continue;
              const sup = isSupported(b);
              if (!sup) {
                if (!b.falling) {
                  b.falling = true; b.vy = 0;
                  const dir = (b.x + b.w / 2) - 290;
                  b.vx = clamp(dir * 0.55, -70, 70);
                  b.va = clamp(dir * 0.004, -0.5, 0.5) || (Math.random() - 0.5) * 0.3;
                }
              }
              if (b.falling) {
                anyFalling = true;
                b.vy += 950 * dt; b.x += b.vx * dt; b.y += b.vy * dt;
                b.angle = clamp(b.angle + b.va * dt, -0.6, 0.6);
                b.vx *= (1 - 0.4 * dt);
                const surf = surfaceBelow(b);
                if (b.y + b.h >= surf) {
                  b.y = surf - b.h;
                  if (b.vy > 260 && surf === GY) { b.vy = -b.vy * 0.25; }
                  else {
                    if (b.vy > 220) { burst(parts, b.x + b.w / 2, b.y + b.h, '#b8a888', 8, 110); sfx('thud'); }
                    b.falling = false; b.settled = false; b.vy = 0; b.vx = 0;
                    b.angle *= 0.35; b.va = 0;
                    if (Math.abs(b.y - b.oy) > 3) b.settled = true;
                    if (b.tnt && !b.exploded) { b.exploded = true; explodeAt(b.x + b.w / 2, b.y + b.h / 2); }
                  }
                }
                const moved = b.y - b.oy;
                if (!b.counted && (moved > 18 || Math.abs(b.angle) > 0.3)) {
                  b.counted = true; fallen++; score += 25;
                  if (b.gold && b.y + b.h >= GY - 2) { score += 175; burst(parts, b.x + b.w / 2, b.y + b.h / 2, '#fbbf24', 16, 160); sfx('collect'); }
                  hud();
                }
              }
            }
          }
          if (blocks[2].gold && blocks[2].y + blocks[2].h >= GY - 2 && blocks[2].counted) {
            nextLevel(200 + cuts * 20); return;
          }
          if (cuts <= 0 && !anyFalling) {
            settleT += dt;
            if (settleT > 1.2) { overGame = true; sfx('lose'); hud(); }
          } else settleT = 0;
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = document.documentElement.classList.contains('dark') ? '#14532d' : '#22c55e';
          c.fillRect(0, GY, W, H - GY);
          c.fillStyle = P.muted; c.fillRect(0, GY, W, 4);
          supports.forEach(s => {
            if (!s.alive) return;
            c.fillStyle = s.flash > 0 ? P.amber : '#a16207';
            c.fillRect(s.x, s.y, s.w, s.h);
            c.fillStyle = 'rgba(0,0,0,0.25)'; c.fillRect(s.x + 2, s.y, 2, s.h); c.fillRect(s.x + s.w - 4, s.y, 2, s.h);
            c.strokeStyle = P.rose; c.setLineDash([3, 3]);
            c.strokeRect(s.x - 3, s.y - 2, s.w + 6, s.h + 4); c.setLineDash([]);
          });
          blocks.forEach(b => {
            const sh = clamp(1 - (GY - (b.y + b.h)) / 320, 0.25, 1);
            c.fillStyle = 'rgba(2,6,23,0.16)'; c.beginPath(); c.ellipse(b.x + b.w / 2, GY + 6, b.w * 0.45 * sh, 5, 0, 0, 6.283); c.fill();
          });
          blocks.forEach(b => {
            c.save(); c.translate(b.x + b.w / 2, b.y + b.h / 2); c.rotate(b.angle);
            const wg = c.createLinearGradient(0, -b.h / 2, 0, b.h / 2);
            wg.addColorStop(0, b.gold ? '#fbbf24' : b.color); wg.addColorStop(1, b.gold ? '#b45309' : '#78350f');
            if (b.tnt) { wg.addColorStop(0, '#f87171'); wg.addColorStop(1, '#991b1b'); }
            c.fillStyle = wg;
            rr(c, -b.w / 2, -b.h / 2, b.w, b.h, 3); c.fill();
            c.fillStyle = 'rgba(0,0,0,0.22)';
            c.fillRect(-b.w / 2 + 4, 0, b.w - 8, 2);
            if (b.gold) { c.fillStyle = '#78350f'; c.font = 'bold 13px system-ui'; c.textAlign = 'center'; c.fillText('★', 0, 5); c.textAlign = 'left'; }
            if (b.tnt) { c.fillStyle = '#fff'; c.font = 'bold 10px system-ui'; c.textAlign = 'center'; c.fillText(b.exploded ? '💥' : 'TNT', 0, 4); c.textAlign = 'left'; }
            c.restore();
          });
          // saw cursor
          let bestS = null, bd = 1e9;
          for (const s of supports) { if (s.alive) { const d = Math.abs(s.x + s.w / 2 - sawX); if (d < bd) { bd = d; bestS = s; } } }
          if (bestS) {
            c.fillStyle = P.ink; c.font = '15px system-ui'; c.textAlign = 'center';
            c.fillText('🪚', bestS.x + bestS.w / 2, bestS.y - 8); c.textAlign = 'left';
          }
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui';
          c.fillText('Cuts left: ' + cuts, 12, 22);
          drawParts(c, parts);
          if (msgT > 0) { c.fillStyle = P.amber; c.font = 'bold 20px system-ui'; c.textAlign = 'center'; c.fillText(msg, W / 2, 52); c.textAlign = 'left'; }
          hint(c, P, 'Click or drag across a dashed post to cut it · ←→ move saw, Space cut · drop the TNT!', W);
          if (overGame) over(c, W, H, 'Out of cuts', 'Press R or click to retry level ' + level + ' — banked score kept.');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });

  // ------------------------------- MARBLELAB -------------------------------
  ARCADE.register('marblelab', {
    name: 'Marble Lab', icon: '🔮', desc: 'Tilt gravity, roll to the goal',
    init(api) {
      const W = 560, H = 360;
      const v = api.makeCanvas(W, H);
      let walls = [], ball, score, overGame, won, elapsed, bumps, keys = {}, tiltPtr = null, level = 1, lvScore = 0, goal = { x: 492, y: 296, r: 20 }, switches = [], gatesState = [], parts = [], msg = '', msgT = 0, lastBumpSfx = -9;
      function buildLevel() {
        walls = [
          { x: 24, y: 24, w: 512, h: 14 }, { x: 24, y: 322, w: 512, h: 14 },
          { x: 24, y: 24, w: 14, h: 312 }, { x: 522, y: 24, w: 14, h: 312 },
          { x: 24, y: 110, w: 336, h: 14 },
          { x: 200, y: 185, w: 336, h: 14 },
          { x: 24, y: 260, w: 358, h: 14 },
          { x: 300, y: 38, w: 14, h: 46 },
          { x: 320, y: 138, w: 14, h: 22 },
          { x: 170, y: 199, w: 14, h: 30 },
          { x: 430, y: 199, w: 14, h: 30 }
        ];
        const pool = [
          { x: 430, y: 38, w: 14, h: 44 },
          { x: 330, y: 199, w: 14, h: 36 },
          { x: 150, y: 274, w: 14, h: 24 },
          { x: 240, y: 124, w: 14, h: 32 }
        ];
        for (let i = 0; i < Math.min(pool.length, level - 1); i++) walls.push(pool[i]);
        gatesState = [{ cur: 0, target: 0 }];
        walls.push({ x: 460, y: 274, w: 14, h: 48, gate: 0 });
        switches = [{ x: 70, y: 300, gate: 0, cool: 0 }];
        if (level >= 2) {
          gatesState.push({ cur: 0, target: 0 });
          walls.push({ x: 440, y: 38, w: 14, h: 72, gate: 1 });
          switches.push({ x: 398, y: 64, gate: 1, cool: 0 });
        }
        goal = { x: 492, y: 296, r: Math.max(15, 20 - (level - 1)) };
        ball = { x: 62, y: 62, vx: 0, vy: 0, r: 10 };
        overGame = false; won = false; elapsed = 0; bumps = 0; keys = {}; tiltPtr = null; parts = []; lastBumpSfx = -9;
      }
      function reset() { level = 1; score = 0; lvScore = 0; msg = ''; msgT = 0; buildLevel(); hud(); }
      function retryLevel() { score = lvScore; buildLevel(); hud(); }
      function nextLevel(bonus) { score += bonus; level++; lvScore = score; buildLevel(); msg = 'Level ' + level + '!'; msgT = 1.8; sfx('win'); hud(); }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Level <b>' + level + '</b> · Time <b>' + elapsed.toFixed(1) + 's</b> · Bumps <b>' + bumps + '</b></span>' }));
      }
      reset();
      exposeHook(() => nextLevel(150), () => ({ slug: 'marblelab', level: level, score: score, over: overGame }));
      function collide() {
        for (const w of walls) {
          if (w.gate !== undefined && gatesState[w.gate].cur > 0.5) continue;
          const nx = clamp(ball.x, w.x, w.x + w.w), ny = clamp(ball.y, w.y, w.y + w.h);
          let dx = ball.x - nx, dy = ball.y - ny;
          const d2 = dx * dx + dy * dy;
          if (d2 >= ball.r * ball.r) continue;
          let d = Math.sqrt(d2);
          if (d < 0.001) { dx = 0; dy = -1; d = 1; }
          const ux = dx / d, uy = dy / d;
          ball.x = nx + ux * ball.r; ball.y = ny + uy * ball.r;
          const vn = ball.vx * ux + ball.vy * uy;
          if (vn < 0) {
            ball.vx -= (1.35) * vn * ux; ball.vy -= (1.35) * vn * uy;
            if (Math.abs(vn) > 90) {
              bumps++;
              if (elapsed - lastBumpSfx > 0.18) { lastBumpSfx = elapsed; sfx('pop'); burst(parts, nx, ny, '#94a3b8', 5, 110); }
            }
          }
        }
        ball.x = clamp(ball.x, 38, W - 38); ball.y = clamp(ball.y, 38, H - 38);
      }
      const onDown = (e) => { tiltPtr = api.pointerPos(e, v.canvas, W, H); };
      const onMove = (e) => { if (tiltPtr || e.buttons) tiltPtr = api.pointerPos(e, v.canvas, W, H); };
      const onUp = () => { tiltPtr = null; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      return {
        onKey(key, down) {
          if (muteKey(key, down)) return;
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (down && k === 'r') retryLevel();
        },
        step(dt) {
          if (msgT > 0) msgT -= dt;
          stepParts(parts, dt, 0);
          elapsed += dt;
          gatesState.forEach(g => { g.cur += (g.target - g.cur) * Math.min(1, dt * 5); });
          switches.forEach(sw => { if (sw.cool > 0) sw.cool -= dt; });
          let gx = 0, gy = 0;
          if (keys.ArrowLeft || keys.a) gx -= 780;
          if (keys.ArrowRight || keys.d) gx += 780;
          if (keys.ArrowUp || keys.w) gy -= 780;
          if (keys.ArrowDown || keys.s) gy += 780;
          if (tiltPtr) {
            const dx = tiltPtr.x - ball.x, dy = tiltPtr.y - ball.y, d = Math.hypot(dx, dy);
            if (d > 14) { const s = 780; gx = dx / d * s; gy = dy / d * s; }
          }
          const sub = 3;
          for (let i = 0; i < sub; i++) {
            ball.vx += gx * dt / sub; ball.vy += gy * dt / sub;
            const damp = Math.exp(-1.1 * dt / sub);
            ball.vx *= damp; ball.vy *= damp;
            ball.x += ball.vx * dt / sub; ball.y += ball.vy * dt / sub;
            collide();
          }
          if (Math.hypot(ball.vx, ball.vy) > 70 && Math.random() < 0.7) puff(parts, ball.x - ball.vx * 0.03, ball.y - ball.vy * 0.03, '#fb7185', 2);
          switches.forEach(sw => {
            if (sw.cool <= 0 && gatesState[sw.gate].target === 0 && Math.hypot(ball.x - sw.x, ball.y - sw.y) < 22) {
              gatesState[sw.gate].target = 1; sw.cool = 1;
              burst(parts, sw.x, sw.y, '#fbbf24', 12, 140); sfx('collect');
              msg = 'Gate open!'; msgT = 1.2; hud();
            }
          });
          if (Math.hypot(ball.x - goal.x, ball.y - goal.y) < goal.r) {
            burst(parts, goal.x, goal.y, '#4ade80', 22, 190);
            nextLevel(Math.max(120, Math.round(950 - elapsed * 11 - bumps * 3)));
          } else if (Math.floor(elapsed * 10) % 5 === 0) hud();
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.grid;
          for (let x = 38; x < W - 24; x += 36) for (let y = 38; y < H - 24; y += 36) c.fillRect(x, y, 2, 2);
          const pulse = 1 + Math.sin(elapsed * 4) * 0.12;
          c.strokeStyle = P.ok; c.lineWidth = 3; circle(c, goal.x, goal.y, goal.r * pulse); c.stroke();
          c.fillStyle = P.ok; star(c, goal.x, goal.y, 11); c.fill(); c.lineWidth = 1;
          walls.forEach(w => {
            if (w.gate !== undefined) {
              const cur = gatesState[w.gate].cur, hh = w.h * (1 - cur);
              if (hh < 2) return;
              const wg2 = c.createLinearGradient(w.x, w.y, w.x, w.y + hh);
              wg2.addColorStop(0, '#fbbf24'); wg2.addColorStop(1, '#d97706');
              c.fillStyle = wg2; rr(c, w.x, w.y - cur * w.h, w.w, hh, 4); c.fill();
              c.strokeStyle = P.line; rr(c, w.x, w.y - cur * w.h, w.w, hh, 4); c.stroke();
              return;
            }
            const wg3 = c.createLinearGradient(w.x, w.y, w.x, w.y + w.h);
            wg3.addColorStop(0, P.panel); wg3.addColorStop(1, P.line);
            c.fillStyle = wg3; rr(c, w.x, w.y, w.w, w.h, 4); c.fill();
            c.strokeStyle = P.line; rr(c, w.x, w.y, w.w, w.h, 4); c.stroke();
          });
          switches.forEach(sw => {
            const on = gatesState[sw.gate].target === 1;
            c.fillStyle = on ? P.ok : P.amber; circle(c, sw.x, sw.y, 11); c.fill();
            c.fillStyle = '#fff'; c.font = 'bold 12px system-ui'; c.textAlign = 'center';
            c.fillText(on ? '✓' : '⚡', sw.x, sw.y + 4); c.textAlign = 'left';
          });
          c.fillStyle = 'rgba(2,6,23,0.18)'; c.beginPath(); c.ellipse(ball.x + ball.vx * 0.03, ball.y + ball.r * 0.75, ball.r, 4, 0, 0, 6.283); c.fill();
          const mg = c.createRadialGradient(ball.x - 3, ball.y - 4, 2, ball.x, ball.y, ball.r);
          mg.addColorStop(0, '#fff'); mg.addColorStop(0.4, P.rose); mg.addColorStop(1, P.bad);
          c.fillStyle = mg; circle(c, ball.x, ball.y, ball.r); c.fill();
          if (tiltPtr && !overGame) {
            c.strokeStyle = P.amber; c.setLineDash([4, 4]); c.beginPath();
            c.moveTo(ball.x, ball.y); c.lineTo(tiltPtr.x, tiltPtr.y); c.stroke(); c.setLineDash([]);
          }
          drawParts(c, parts);
          if (msgT > 0) { c.fillStyle = P.amber; c.font = 'bold 18px system-ui'; c.textAlign = 'center'; c.fillText(msg, W / 2, 52); c.textAlign = 'left'; }
          hint(c, P, 'Arrows or WASD tilt — hold pointer to roll · hit ⚡ pads to raise gates · R restarts level', W);
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });
  // ------------------------------- PENDULUMDROP -------------------------------
  ARCADE.register('pendulumdrop', {
    name: 'Pendulum Drop', icon: '🕰️', desc: 'Release the swing, smash the target',
    init(api) {
      const W = 560, H = 360;
      const v = api.makeCanvas(W, H);
      const PIV = { x: 240, y: 36 }, LEN = 188;
      let theta, omega, phase, ball, pball, balls, hits, score, overGame, won, target, msg, msgT, keys = {}, level = 1, lvScore = 0, need = 2, grav = 920, waitT = 0, bonus = null, parts = [];
      function newTarget() { target = { x: 392 + Math.random() * (30 + level * 5), y: 292, down: false, rot: 0, vx: 0 }; }
      function maybeBonus() {
        if (Math.random() < 0.5) bonus = { x: 300 + Math.random() * 160, y: 170 + Math.random() * 80, got: false };
        else bonus = null;
      }
      function swingReset() {
        theta = -0.92; omega = 0; phase = 'swing'; pball = null; bonus = null;
      }
      function buildLevel() {
        hits = 0; balls = 5; need = 1 + level; grav = 920 * (1 + (level - 1) * 0.14);
        ball = null; parts = []; overGame = false; won = false; keys = {};
        newTarget(); swingReset();
      }
      function reset() { level = 1; score = 0; lvScore = 0; msg = ''; msgT = 0; buildLevel(); hud(); }
      function retryLevel() { score = lvScore; buildLevel(); hud(); }
      function nextLevel(bonusPts) { score += bonusPts; level++; lvScore = score; buildLevel(); msg = 'Level ' + level + '!'; msgT = 1.8; sfx('win'); hud(); }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Level <b>' + level + '</b> · Balls <b>' + balls + '</b> · Hits <b>' + hits + '/' + need + '</b></span>' +
            (overGame ? '<span class="font-bold">Out of balls</span>' : '') }));
      }
      reset();
      exposeHook(() => { if (!overGame) nextLevel(150); }, () => ({ slug: 'pendulumdrop', level: level, score: score, over: overGame }));
      function ballPos() { return { x: PIV.x + Math.sin(theta) * LEN, y: PIV.y + Math.cos(theta) * LEN }; }
      function release() {
        if (overGame || phase !== 'swing') return;
        const p = ballPos();
        ball = { x: p.x, y: p.y, vx: Math.cos(theta) * omega * LEN, vy: -Math.sin(theta) * omega * LEN, r: 11 };
        phase = 'fly'; balls--; burst(parts, p.x, p.y, '#fb7185', 6, 90); sfx('launch'); hud();
      }
      const onDown = () => { if (overGame) { retryLevel(); return; } release(); };
      v.canvas.addEventListener('pointerdown', onDown);
      return {
        onKey(key, down) {
          if (muteKey(key, down)) return;
          const k = keyName(key); keys[k] = down;
          if (down && overGame && k === 'r') { retryLevel(); return; }
          if (down && key === ' ') { if (overGame) retryLevel(); else release(); }
        },
        step(dt) {
          if (msgT > 0) msgT -= dt;
          stepParts(parts, dt, 500);
          if (overGame) return;
          if (phase === 'wait') {
            waitT -= dt;
            if (waitT <= 0) {
              if (hits >= need) { nextLevel(150 + balls * 25); }
              else if (balls <= 0) { overGame = true; sfx('lose'); hud(); }
              else { if (target.down) newTarget(); swingReset(); maybeBonus(); }
            }
          }
          if (phase === 'swing') {
            const sub = 3;
            for (let i = 0; i < sub; i++) {
              omega += -(grav / LEN) * Math.sin(theta) * dt / sub;
              omega *= Math.exp(-0.02 * dt / sub);
              theta += omega * dt / sub;
            }
          } else if (phase === 'fly' && ball) {
            ball.vy += grav * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt;
            puff(parts, ball.x, ball.y, '#fb7185', 2.2);
            if (bonus && !bonus.got && Math.hypot(ball.x - bonus.x, ball.y - bonus.y) < 27) {
              bonus.got = true; score += 75; burst(parts, bonus.x, bonus.y, '#fbbf24', 16, 170); sfx('collect'); msg = 'Bonus star! +75'; msgT = 1.4; hud();
            }
            const ty = target.y - 14;
            if (!target.down && Math.hypot(ball.x - target.x, ball.y - ty) < 30) {
              target.down = true; target.vx = ball.vx * 0.35; hits++;
              score += 100 + balls * 15; msg = 'Bullseye smashed!'; msgT = 1.8;
              burst(parts, target.x, ty, '#ef4444', 20, 210); sfx('hit');
              ball.vx *= -0.25; ball.vy = -Math.abs(ball.vy) * 0.2;
              hud();
            }
            if (ball.y > 322) {
              ball.y = 322;
              if (Math.abs(ball.vy) > 140) { ball.vy = -ball.vy * 0.38; ball.vx *= 0.7; }
              else {
                // shot spent
                phase = 'wait'; waitT = 0.65; pball = { x: ball.x, y: ball.y };
                burst(parts, ball.x, ball.y, '#fb7185', 8, 120); sfx('thud');
                if (!target.down) { msg = 'Missed it'; msgT = 1.2; }
                ball = null;
              }
            }
            if (ball.x < -30 || ball.x > W + 30) {
              phase = 'wait'; waitT = 0.65; ball = null;
              if (!target.down) { msg = 'Missed it'; msgT = 1.2; }
            }
          }
          if (target.down && target.rot < 1.4) { target.rot += dt * 1.6; target.x += target.vx * dt; target.vx *= 0.96; }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.panel; c.fillRect(0, 326, W, H - 326);
          c.fillStyle = P.muted; c.fillRect(0, 326, W, 3);
          // frame
          c.strokeStyle = P.ink; c.lineWidth = 6;
          c.beginPath(); c.moveTo(PIV.x - 150, 326); c.lineTo(PIV.x, 20); c.lineTo(PIV.x + 150, 326); c.stroke();
          c.lineWidth = 2; c.beginPath(); c.moveTo(PIV.x - 150, 326); c.lineTo(PIV.x + 150, 326); c.stroke(); c.lineWidth = 1;
          circle(c, PIV.x, PIV.y, 7); c.fillStyle = P.ink; c.fill();
          // crate + target
          c.fillStyle = '#a16207'; c.fillRect(target.x - 26, 300, 52, 26);
          c.fillStyle = 'rgba(0,0,0,0.2)'; c.fillRect(target.x - 26, 300, 52, 4);
          c.save(); c.translate(target.x, 300); c.rotate(target.rot);
          c.fillStyle = P.bad; rr(c, -9, -34, 18, 34, 4); c.fill();
          c.fillStyle = '#fff'; c.fillRect(-9, -26, 18, 6); c.fillRect(-9, -14, 18, 6);
          c.restore();
          if (bonus && !bonus.got) {
            const bs = 1 + Math.sin(bonus.x * 0.1 + bonus.y) * 0.15;
            c.fillStyle = P.amber; star(c, bonus.x, bonus.y, 13 * bs); c.fill();
            c.fillStyle = P.ink; c.font = 'bold 9px system-ui'; c.textAlign = 'center'; c.fillText('+75', bonus.x, bonus.y + 3); c.textAlign = 'left';
          }
          if (phase === 'swing') {
            const p = ballPos();
            for (let k = 3; k >= 1; k--) {
              const th2 = theta - omega * 0.055 * k;
              const gx2 = PIV.x + Math.sin(th2) * LEN, gy2 = PIV.y + Math.cos(th2) * LEN;
              c.globalAlpha = 0.16 / k + 0.1; c.fillStyle = P.rose; circle(c, gx2, gy2, 11); c.fill(); c.globalAlpha = 1;
            }
            c.strokeStyle = P.muted; c.lineWidth = 2; c.beginPath(); c.moveTo(PIV.x, PIV.y); c.lineTo(p.x, p.y); c.stroke(); c.lineWidth = 1;
            const bg = c.createRadialGradient(p.x - 4, p.y - 4, 2, p.x, p.y, 12);
            bg.addColorStop(0, '#fff'); bg.addColorStop(1, P.rose);
            c.fillStyle = bg; circle(c, p.x, p.y, 11); c.fill();
          } else if (ball) {
            c.fillStyle = P.rose; circle(c, ball.x, ball.y, 11); c.fill();
          } else if (pball) {
            c.fillStyle = P.rose; circle(c, pball.x, pball.y, 11); c.fill();
          }
          // lowest-point marker
          c.strokeStyle = P.line; c.setLineDash([3, 4]); c.beginPath();
          c.moveTo(PIV.x + LEN, PIV.y); c.lineTo(PIV.x + LEN, 326); c.stroke(); c.setLineDash([]);
          if (msgT > 0) { c.fillStyle = P.amber; c.font = 'bold 19px system-ui'; c.textAlign = 'center'; c.fillText(msg, W / 2, 52); c.textAlign = 'left'; }
          drawParts(c, parts);
          hint(c, P, 'Space or click to release at just the right moment · grab gold stars', W);
          if (overGame) over(c, W, H, 'Out of balls', 'Press R or click to retry level ' + level + ' — banked score kept.');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
      };
    }
  });

  // ------------------------------- BUOYANCYBOP -------------------------------
  ARCADE.register('buoyancybop', {
    name: 'Buoyancy Bop', icon: '🫧', desc: 'Pump lift, hover in the band',
    init(api) {
      const W = 520, H = 360;
      const v = api.makeCanvas(W, H);
      let sub, buoy, band, bandV, bubbles, score, timeLeft, overGame, holdT, keys = {}, ptr = null, spawnT = 0, level = 1, lvScore = 0, currents = [], holdGoal = 13, totalHold = 0, parts = [], msg = '', msgT = 0, tNow = 0;
      function buildLevel() {
        sub = { x: 150, y: 200, vx: 0, vy: 0, r: 15 };
        buoy = 0.54; band = 190; bandV = 26 * (1 + (level - 1) * 0.35); bubbles = [];
        timeLeft = 45; overGame = false; holdT = 0; totalHold = 0; holdGoal = 10 + level * 3;
        keys = {}; ptr = null; spawnT = 0; parts = [];
        currents = [];
        const nc = Math.min(3, level);
        for (let i = 0; i < nc; i++) { const y0 = 92 + i * 68 + Math.random() * 18; currents.push({ y0: y0, y1: y0 + 44, dir: i % 2 ? -1 : 1, power: 240 + level * 45 }); }
      }
      function reset() { level = 1; score = 0; lvScore = 0; msg = ''; msgT = 0; buildLevel(); hud(); }
      function retryLevel() { score = lvScore; buildLevel(); hud(); }
      function nextLevel(bonus) { score += bonus; level++; lvScore = score; buildLevel(); msg = 'Level ' + level + '!'; msgT = 1.8; sfx('win'); hud(); }
      function hud() {
        api.setHud(api.hudLine({ score: Math.floor(score), best: api.saveBest(Math.floor(score)),
          extra: '<span>Level <b>' + level + '</b> · Time <b>' + Math.ceil(timeLeft) + 's</b> · Hold <b>' + totalHold.toFixed(0) + '/' + holdGoal + 's</b> · Lift <b>' + Math.round(buoy * 100) + '%</b></span>' +
            (overGame ? '<span class="font-bold">Time up</span>' : '') }));
      }
      reset();
      exposeHook(() => { if (!overGame) nextLevel(250); }, () => ({ slug: 'buoyancybop', level: level, score: Math.floor(score), over: overGame }));
      const onDown = (e) => { if (overGame) { retryLevel(); return; } ptr = api.pointerPos(e, v.canvas, W, H); };
      const onMove = (e) => { if (ptr || e.buttons) ptr = api.pointerPos(e, v.canvas, W, H); };
      const onUp = () => { ptr = null; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      return {
        onKey(key, down) {
          if (muteKey(key, down)) return;
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (down && k === 'r') retryLevel();
        },
        step(dt) {
          if (msgT > 0) msgT -= dt;
          stepParts(parts, dt, -160);
          tNow += dt;
          if (overGame) return;
          timeLeft -= dt;
          if (timeLeft <= 0) { timeLeft = 0; overGame = true; sfx('lose'); hud(); return; }
          band += bandV * dt;
          if (band < 110 || band > 290) bandV *= -1;
          band = clamp(band, 105, 295);
          let pump = 0;
          if (keys.ArrowUp || keys.w || keys[' ']) pump += 1;
          if (keys.ArrowDown || keys.s) pump -= 1;
          if (ptr) pump += ptr.y < sub.y ? 1 : -1;
          buoy = clamp(buoy + pump * 1.5 * dt, 0, 1);
          buoy += (0.54 - buoy) * 0.12 * dt; // slow leak toward neutral
          const lift = buoy * 1250 - 660; // px/s^2 net
          sub.vy += -lift * dt;
          sub.vy *= Math.exp(-1.3 * dt);
          if (ptr) sub.vx += clamp((ptr.x - sub.x) * 3, -500, 500) * dt;
          if (keys.ArrowLeft || keys.a) sub.vx -= 700 * dt;
          if (keys.ArrowRight || keys.d) sub.vx += 700 * dt;
          sub.vx *= Math.exp(-2.2 * dt);
          currents.forEach(cz => {
            if (sub.y > cz.y0 && sub.y < cz.y1) {
              sub.vx += cz.dir * cz.power * dt;
              if (Math.random() < 0.3) puff(parts, sub.x - cz.dir * 30, sub.y + (Math.random() - 0.5) * 20, '#bae6fd', 2);
            }
          });
          if (Math.random() < 0.55) puff(parts, sub.x - 28, sub.y + 4, '#e0f2fe', 2.2);
          sub.x = clamp(sub.x + sub.vx * dt, 40, W - 40);
          sub.y += sub.vy * dt;
          if (sub.y < 66) { if (sub.vy < -240) { burst(parts, sub.x, 66, '#7dd3fc', 8, 130); sfx('thud'); } sub.y = 66; sub.vy = Math.abs(sub.vy) * 0.3; }
          if (sub.y > 322) { if (sub.vy > 240) { burst(parts, sub.x, 322, '#7dd3fc', 8, 130); sfx('thud'); } sub.y = 322; sub.vy = -Math.abs(sub.vy) * 0.3; }
          if (Math.abs(sub.y - band) < 24) {
            holdT += dt; totalHold += dt; score += dt * 26;
            if (totalHold >= holdGoal) { nextLevel(250 + Math.round(timeLeft) * 3); return; }
          } else holdT = Math.max(0, holdT - dt);
          spawnT -= dt;
          if (spawnT <= 0) { spawnT = 0.7 + Math.random() * 0.8; bubbles.push({ x: 30 + Math.random() * (W - 60), y: 340, r: 5 + Math.random() * 6, ph: Math.random() * 6 }); }
          for (let i = bubbles.length - 1; i >= 0; i--) {
            const b = bubbles[i];
            b.y -= (34 + b.r * 5) * dt; b.x += Math.sin(b.y * 0.05 + b.ph) * 22 * dt;
            if (Math.hypot(b.x - sub.x, b.y - sub.y) < b.r + 16) {
              score += 15; burst(parts, b.x, b.y, '#e0f2fe', 7, 110); sfx('splash'); bubbles.splice(i, 1); hud(); continue;
            }
            if (b.y < 52) bubbles.splice(i, 1);
          }
          if (Math.floor(score) % 7 === 0) hud();
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const wg = c.createLinearGradient(0, 0, 0, H);
          wg.addColorStop(0, document.documentElement.classList.contains('dark') ? '#0c2d4d' : '#bae6fd');
          wg.addColorStop(1, document.documentElement.classList.contains('dark') ? '#082032' : '#7dd3fc');
          c.fillStyle = wg; c.fillRect(0, 0, W, H);
          c.strokeStyle = document.documentElement.classList.contains('dark') ? '#e0f2fe' : '#0369a1'; c.lineWidth = 2;
          c.beginPath();
          for (let x = 0; x <= W; x += 10) { const y = 48 + Math.sin(x * 0.05 + score) * 3; x ? c.lineTo(x, y) : c.moveTo(x, y); }
          c.stroke(); c.lineWidth = 1;
          currents.forEach(cz => {
            c.fillStyle = 'rgba(56,189,248,0.13)'; c.fillRect(0, cz.y0, W, cz.y1 - cz.y0);
            c.strokeStyle = 'rgba(56,189,248,0.55)'; c.lineWidth = 2;
            for (let ax = ((tNow * 70 * cz.dir) % 56 + 56) % 56 - 56; ax < W; ax += 56) {
              const ay = (cz.y0 + cz.y1) / 2;
              c.beginPath(); c.moveTo(ax, ay - 7); c.lineTo(ax + cz.dir * 12, ay); c.lineTo(ax, ay + 7); c.stroke();
            }
            c.lineWidth = 1;
          });
          // target band
          c.fillStyle = 'rgba(74,222,128,0.22)'; c.fillRect(0, band - 24, W, 48);
          c.strokeStyle = P.ok; c.setLineDash([7, 6]);
          c.beginPath(); c.moveTo(0, band - 24); c.lineTo(W, band - 24); c.moveTo(0, band + 24); c.lineTo(W, band + 24); c.stroke(); c.setLineDash([]);
          c.fillStyle = P.ok; c.font = 'bold 11px system-ui'; c.fillText('HOVER BAND', 10, band - 30);
          bubbles.forEach(b => {
            c.strokeStyle = 'rgba(255,255,255,0.85)'; circle(c, b.x, b.y, b.r); c.stroke();
            circle(c, b.x - 2, b.y - 2, b.r * 0.3); c.fillStyle = 'rgba(255,255,255,0.7)'; c.fill();
          });
          // submarine
          c.save(); c.translate(sub.x, sub.y); c.rotate(clamp(sub.vy / 900, -0.25, 0.25));
          c.scale(1 + Math.abs(sub.vx) * 0.0004, 1 - Math.abs(sub.vy) * 0.0002);
          const sbg = c.createLinearGradient(0, -11, 0, 11);
          sbg.addColorStop(0, '#fcd34d'); sbg.addColorStop(1, '#d97706');
          c.fillStyle = sbg; rr(c, -26, -11, 52, 22, 11); c.fill();
          c.fillRect(-8, -19, 18, 10);
          c.fillStyle = '#e0f2fe'; circle(c, 12, 0, 6); c.fill(); circle(c, -2, 0, 5); c.fill();
          c.fillStyle = P.bad;
          c.beginPath(); c.moveTo(-26, 0); c.lineTo(-38, -10); c.lineTo(-38, 10); c.closePath(); c.fill();
          c.restore();
          // lift gauge
          c.fillStyle = P.panel; rr(c, W - 34, 70, 14, 180, 6); c.fill();
          c.fillStyle = P.sky; const fh = buoy * 168; c.fillRect(W - 31, 70 + 180 - fh - 6, 8, fh);
          c.fillStyle = P.line; c.fillRect(W - 34, 70 + 82, 14, 2);
          c.fillStyle = P.ink; c.font = '10px system-ui'; c.fillText('LIFT', W - 36, 64);
          if (Math.abs(sub.y - band) < 24) {
            c.fillStyle = P.ok; c.font = 'bold 14px system-ui'; c.textAlign = 'center';
            c.fillText('In the band +' + Math.round(holdT * 10), sub.x, sub.y - 30); c.textAlign = 'left';
          }
          drawParts(c, parts);
          if (msgT > 0) { c.fillStyle = P.amber; c.font = 'bold 19px system-ui'; c.textAlign = 'center'; c.fillText(msg, W / 2, 52); c.textAlign = 'left'; }
          hint(c, P, 'Hold ↑/Space to pump lift, ↓ to vent — hover in the green band · ride the blue currents', W);
          if (overGame) over(c, W, H, 'Time up', 'Press R or click to retry level ' + level + ' — banked score kept.');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });
  // ------------------------------- CATAPULTSIEGE -------------------------------
  ARCADE.register('catapultsiege', {
    name: 'Catapult Siege', icon: '🏰', desc: 'Hurl rocks through the castle wall',
    init(api) {
      const W = 560, H = 360, GY = 318;
      const v = api.makeCanvas(W, H);
      let angle, power, shots, level, score, overGame, won, blocks, rock, armT, keys = {}, msg, msgT, lvScore = 0, windC = 0, parts = [];
      const BW = 34, BH = 24;
      function buildWall(lv) {
        blocks = [];
        const cols = Math.min(5, 2 + lv), rows = Math.min(7, 3 + lv);
        const wx = 400 - (cols - 3) * 8;
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          const hp = (lv >= 2 && (r + c) % 3 === 0) ? 2 : 1;
          blocks.push({ x: wx + c * (BW + 2), y: GY - (rows - r) * (BH + 2), w: BW, h: BH, hp: hp, maxhp: hp });
        }
        // crown flag block position for flavor
        blocks.push({ x: wx + (cols - 1) * (BW + 2), y: GY - (rows + 1) * (BH + 2) + 6, w: BW, h: BH, hp: 1, maxhp: 1, flag: true });
      }
      function newWindC() { windC = Math.round((Math.random() * 2 - 1) * (26 + level * 14)); }
      function buildLevel() {
        buildWall(level);
        const armored = blocks.filter(b => b.maxhp > 1).length;
        shots = 5 + Math.min(4, level) + Math.floor(armored * 0.6);
        rock = null; parts = []; overGame = false; won = false; keys = {};
        newWindC();
      }
      function reset() {
        angle = 52; power = 380; level = 1; score = 0; lvScore = 0; armT = 0; msg = ''; msgT = 0;
        buildLevel(); hud();
      }
      function retryLevel() { score = lvScore; buildLevel(); hud(); }
      function nextLevel(bonus) { score += bonus; level++; lvScore = score; buildLevel(); msg = 'Level ' + level + '!'; msgT = 1.5; sfx('win'); hud(); }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Level <b>' + level + '</b> · Rocks <b>' + shots + '</b> · Wind <b>' + (windC === 0 ? 'calm' : (windC > 0 ? '→' : '←') + ' ' + Math.abs(windC)) + '</b></span>' +
            (overGame ? '<span class="font-bold">Siege over</span>' : '') }));
      }
      reset();
      exposeHook(() => { if (!overGame) nextLevel(200 + shots * 25); }, () => ({ slug: 'catapultsiege', level: level, score: score, over: overGame }));
      function launchPos() {
        const a = angle * Math.PI / 180, px = 92, py = GY - 46;
        return { x: px + Math.cos(a) * 52, y: py - Math.sin(a) * 52, px: px, py: py, a: a };
      }
      function fire() {
        if (overGame || rock || shots <= 0) return;
        const L = launchPos();
        rock = { x: L.x, y: L.y, vx: Math.cos(L.a) * power, vy: -Math.sin(L.a) * power, r: 10 };
        shots--; armT = 0.22; burst(parts, L.x, L.y, '#d6d3d1', 8, 120); sfx('launch'); hud();
      }
      const onMove = (e) => {
        if (rock) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        const dx = p.x - 92, dy = (GY - 46) - p.y;
        if (dx > 10) {
          angle = clamp(Math.atan2(dy, dx) * 180 / Math.PI, 28, 74);
          power = clamp(Math.hypot(dx, dy) * 1.85, 240, 540);
        }
      };
      const onDown = (e) => { if (overGame) { retryLevel(); return; } onMove(e); fire(); };
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerdown', onDown);
      return {
        onKey(key, down) {
          if (muteKey(key, down)) return;
          keys[keyName(key)] = down; keys[key] = down;
          if (down && overGame && keyName(key) === 'r') retryLevel();
        },
        step(dt) {
          if (msgT > 0) msgT -= dt;
          if (armT > 0) armT -= dt;
          stepParts(parts, dt, 420);
          if (overGame) return;
          if (keys.ArrowLeft || keys.a) angle = clamp(angle - 36 * dt, 28, 74);
          if (keys.ArrowRight || keys.d) angle = clamp(angle + 36 * dt, 28, 74);
          if (keys.ArrowUp || keys.w) power = clamp(power + 280 * dt, 240, 540);
          if (keys.ArrowDown || keys.s) power = clamp(power - 280 * dt, 240, 540);
          if (keys[' '] && !rock && !this._sp) { this._sp = true; fire(); }
          if (!keys[' ']) this._sp = false;
          if (!rock) return;
          const sub = 4;
          for (let i = 0; i < sub && rock; i++) {
            rock.vy += 660 * dt / sub;
            rock.vx += windC * dt / sub;
            rock.x += rock.vx * dt / sub; rock.y += rock.vy * dt / sub;
            puff(parts, rock.x, rock.y, '#d6d3d1', 2);
            for (let j = blocks.length - 1; j >= 0; j--) {
              const b = blocks[j];
              if (rock.x > b.x - rock.r && rock.x < b.x + b.w + rock.r && rock.y > b.y - rock.r && rock.y < b.y + b.h + rock.r) {
                b.hp--; score += 20;
                if (b.hp <= 0) {
                  blocks.splice(j, 1); score += 30; if (b.flag) score += 60;
                  burst(parts, b.x + b.w / 2, b.y + b.h / 2, '#a8a29e', 16, 200);
                  burst(parts, b.x + b.w / 2, b.y + b.h / 2, '#fbbf24', 8, 140); sfx('thud');
                  msg = b.maxhp > 1 ? 'Armored block down!' : 'Crash! Smash!';
                } else {
                  burst(parts, rock.x, rock.y, '#fbbf24', 9, 150); sfx('hit');
                  msg = 'Cracked armor!'; score += 10;
                }
                msgT = 0.9; rock = null; hud(); break;
              }
            }
            if (rock && (rock.y > GY - 6 || rock.x > W + 24)) {
              burst(parts, clamp(rock.x, 0, W), GY - 4, '#a8a29e', 10, 140); sfx('thud');
              msg = 'Into the dirt'; msgT = 0.9; rock = null;
            }
          }
          if (!rock) {
            if (blocks.length === 0) { nextLevel(200 + shots * 25); return; }
            else if (shots <= 0) { overGame = true; sfx('lose'); hud(); }
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.panel; c.fillRect(0, GY, W, H - GY);
          c.fillStyle = P.muted; c.fillRect(0, GY, W, 3);
          // dotted preview
          if (!rock && !overGame) {
            const L = launchPos();
            let vx = Math.cos(L.a) * power, vy = -Math.sin(L.a) * power, x = L.x, y = L.y;
            c.fillStyle = P.amber;
            for (let i = 0; i < 16; i++) {
              const t = 0.09;
              vy += 660 * t; vx += windC * t; x += vx * t; y += vy * t;
              if (y > GY) break;
              circle(c, x, y, 2.5); c.fill();
            }
          }
          // castle
          blocks.forEach(b => {
            const bg3 = c.createLinearGradient(b.x, b.y, b.x, b.y + b.h);
            if (b.maxhp > 1) { bg3.addColorStop(0, '#78716c'); bg3.addColorStop(1, '#44403c'); }
            else { bg3.addColorStop(0, document.documentElement.classList.contains('dark') ? '#64748b' : '#94a3b8'); bg3.addColorStop(1, document.documentElement.classList.contains('dark') ? '#475569' : '#64748b'); }
            c.fillStyle = bg3;
            rr(c, b.x, b.y, b.w, b.h, 3); c.fill();
            if (b.maxhp > 1) {
              c.fillStyle = '#fbbf24';
              for (let i = 0; i < b.hp; i++) c.fillRect(b.x + 5 + i * 9, b.y + 4, 6, 4);
            }
            if (b.hp < b.maxhp) { c.strokeStyle = P.bad; c.beginPath(); c.moveTo(b.x + 6, b.y + 4); c.lineTo(b.x + 16, b.y + 12); c.lineTo(b.x + 10, b.y + 20); c.stroke(); }
            if (b.flag) { c.fillStyle = P.rose; c.fillRect(b.x + b.w / 2 - 2, b.y - 16, 3, 16); c.beginPath(); c.moveTo(b.x + b.w / 2 + 1, b.y - 16); c.lineTo(b.x + b.w / 2 + 16, b.y - 11); c.lineTo(b.x + b.w / 2 + 1, b.y - 6); c.closePath(); c.fill(); }
          });
          // catapult
          const px = 92, py = GY - 46;
          c.strokeStyle = '#92400e'; c.lineWidth = 7;
          c.beginPath(); c.moveTo(px - 34, GY); c.lineTo(px, py); c.lineTo(px + 34, GY); c.stroke();
          c.beginPath(); c.moveTo(px - 30, GY - 20); c.lineTo(px + 30, GY - 20); c.stroke(); c.lineWidth = 1;
          c.fillStyle = P.ink; circle(c, px - 30, GY - 4, 10); c.fill(); circle(c, px + 30, GY - 4, 10); c.fill();
          const armA = (angle * Math.PI / 180) + (armT > 0 ? 0.5 : 0);
          c.strokeStyle = '#78350f'; c.lineWidth = 6; c.beginPath();
          c.moveTo(px, py); c.lineTo(px + Math.cos(armA) * 52, py - Math.sin(armA) * 52); c.stroke(); c.lineWidth = 1;
          const tipx = px + Math.cos(armA) * 52, tipy = py - Math.sin(armA) * 52;
          c.strokeStyle = P.muted; c.beginPath();
          c.moveTo(tipx - 8, tipy); c.lineTo(tipx + 8, tipy); c.moveTo(tipx, tipy); c.lineTo(tipx, tipy - 8); c.stroke();
          if (!rock && !overGame) { c.fillStyle = P.muted; circle(c, tipx, tipy - 4, 8); c.fill(); }
          if (rock) { c.fillStyle = P.muted; circle(c, rock.x, rock.y, rock.r); c.fill(); c.fillStyle = P.line; circle(c, rock.x - 3, rock.y - 3, 3); c.fill(); }
          c.fillStyle = P.ink; c.font = 'bold 12px ui-monospace, monospace';
          c.fillText('∠ ' + Math.round(angle) + '°  ⚡ ' + Math.round(power) + '  ·  rocks ' + shots, 12, 24);
          if (msgT > 0) { c.fillStyle = P.amber; c.font = 'bold 19px system-ui'; c.textAlign = 'center'; c.fillText(msg, W / 2, 44); c.textAlign = 'left'; }
          drawParts(c, parts);
          if (windC !== 0) {
            c.strokeStyle = P.sky; c.lineWidth = 2;
            for (let i = 0; i < 4; i++) {
              const wy = 60 + i * 26, wx = ((i * 173 + Math.abs(windC)) % (W + 60)) - 30;
              c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + Math.sign(windC) * (16 + Math.abs(windC) * 0.25), wy); c.stroke();
            }
            c.lineWidth = 1;
          }
          hint(c, P, '←→ arm angle · ↑↓ power · Space loose · aim accounts for wind', W);
          if (overGame) over(c, W, H, 'Siege over', 'Press R or click to retry level ' + level + ' — banked score kept.');
        },
        destroy() { v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerdown', onDown); }
      };
    }
  });

  // ------------------------------- GRAPPLEWING -------------------------------
  ARCADE.register('grapplewing', {
    name: 'Grapple Wing', icon: '🪝', desc: 'Swing the gaps on a rope',
    init(api) {
      const W = 560, H = 360, COURSE = 2600;
      const v = api.makeCanvas(W, H);
      let plats = [], anchors = [], checkpoints = [];
      let hero, grapple, lives, score, overGame, won, camX, keys = {}, flagsHit, respawn, level = 1, lvScore = 0, lvLives = 3, parts = [];
      function buildLevel() {
        plats = []; anchors = []; checkpoints = [];
        let x = -40, y = 288;
        plats.push({ x: x, w: 420, y: y }); x += 420;
        const gapBase = 72 + (level - 1) * 16;
        while (x < COURSE - 520) {
          const gap = gapBase + Math.random() * 46;
          const pw = Math.max(210, 300 - (level - 1) * 18) + Math.random() * 70;
          const nx = x + gap, ny = clamp(y + (Math.random() - 0.5) * 96, 232, 302);
          plats.push({ x: nx, w: pw, y: ny });
          const ax = nx - gap / 2;
          anchors.push({ x: ax, y: ny - 158 - Math.random() * 30 });
          checkpoints.push({ x: ax, y: ny - 62, hit: false });
          x = nx + pw; y = ny;
        }
        plats.push({ x: x, w: COURSE - x + 80, y: y });
        hero = { x: 60, y: 250, vx: 0, vy: 0, w: 26, h: 32, grounded: false };
        grapple = null; overGame = false; won = false;
        camX = 0; keys = {}; flagsHit = {}; respawn = { x: 60, y: 250 }; parts = [];
      }
      function reset() { level = 1; score = 0; lvScore = 0; lives = 3; lvLives = 3; buildLevel(); hud(); }
      function retryLevel() { score = lvScore; lives = lvLives; buildLevel(); hud(); }
      function nextLevel(bonus) { score += bonus; level++; lvScore = score; lives = Math.min(3, lives + 1); lvLives = lives; buildLevel(); sfx('win'); hud(); }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Level <b>' + level + '</b> · Lives <b>' + lives + '</b> · ⚑ <b>' + checkpoints.filter(c => c.hit).length + '/' + checkpoints.length + '</b> · ' + Math.round(clamp(hero.x / COURSE, 0, 1) * 100) + '%</span>' +
            (overGame ? '<span class="font-bold">Game over</span>' : '') }));
      }
      reset();
      exposeHook(() => { if (!overGame) nextLevel(300 + lives * 100); }, () => ({ slug: 'grapplewing', level: level, score: score, over: overGame }));
      function tryAttach() {
        if (grapple) { grapple = null; return; }
        let best = null, bd = 1e9;
        for (const a of anchors) {
          const dx = a.x - hero.x, dy = a.y - hero.y;
          if (dx < -50 || dx > 230 || dy > -30) continue;
          const d = Math.hypot(dx, dy);
          if (d > 200) continue;
          if (d < bd) { bd = d; best = a; }
        }
        if (best) { grapple = { ax: best.x, ay: best.y, len: Math.max(45, bd) }; burst(parts, best.x, best.y, '#fbbf24', 6, 90); sfx('pop'); }
      }
      const onDown = (e) => { e.preventDefault(); if (overGame) { retryLevel(); return; } tryAttach(); };
      v.canvas.addEventListener('pointerdown', onDown);
      let spaceHeld = false;
      return {
        onKey(key, down) {
          if (muteKey(key, down)) return;
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (down && overGame && k === 'r') { retryLevel(); return; }
          if (key === ' ' && down && !spaceHeld) {
            spaceHeld = true;
            if (hero.grounded) { hero.vy = -560; hero.grounded = false; burst(parts, hero.x, hero.y + 16, '#e2e8f0', 6, 110); sfx('launch'); if (grapple) grapple = null; }
            else tryAttach();
          }
          if (!down && key === ' ') spaceHeld = false;
          if (down && (k === 'e' || k === 'f')) tryAttach();
        },
        step(dt) {
          stepParts(parts, dt, 500);
          if (overGame) return;
          const left = keys.ArrowLeft || keys.a, right = keys.ArrowRight || keys.d;
          const accel = hero.grounded ? 1500 : 900;
          if (left) hero.vx -= accel * dt;
          if (right) hero.vx += accel * dt;
          if (!left && !right && hero.grounded) hero.vx *= Math.exp(-6 * dt);
          hero.vx = clamp(hero.vx, -320, 340);
          hero.vy += 1250 * dt;
          hero.vy = Math.min(hero.vy, 900);
          const prevBottom = hero.y + hero.h / 2;
          hero.x += hero.vx * dt; hero.y += hero.vy * dt;
          hero.x = clamp(hero.x, 24, COURSE);
          // rope constraint: pin hero to circle around anchor, kill radial velocity
          if (grapple) {
            let dx = hero.x - grapple.ax, dy = hero.y - grapple.ay;
            let d = Math.hypot(dx, dy) || 0.001;
            if (d !== grapple.len) {
              hero.x = grapple.ax + dx / d * grapple.len;
              hero.y = grapple.ay + dy / d * grapple.len;
              const vr = (hero.vx * dx + hero.vy * dy) / d;
              hero.vx -= vr * dx / d; hero.vy -= vr * dy / d;
            }
          }
          hero.grounded = false;
          for (const p of plats) {
            const overlapX = hero.x + hero.w / 2 > p.x && hero.x - hero.w / 2 < p.x + p.w;
            if (!overlapX) continue;
            const bottom = hero.y + hero.h / 2;
            if (hero.vy >= 0 && prevBottom <= p.y + 14 && bottom >= p.y) {
              hero.y = p.y - hero.h / 2; hero.vy = 0; hero.grounded = true;
              if (grapple && hero.vy === 0) grapple = null;
              const key = Math.round(p.x);
              if (!flagsHit[key]) {
                flagsHit[key] = true; score += 40;
                respawn = { x: p.x + 50, y: p.y - 40 };
                hud();
              }
            }
          }
          if (Math.hypot(hero.vx, hero.vy) > 260 && Math.random() < 0.7) puff(parts, hero.x, hero.y, '#fb7185', 2.2);
          checkpoints.forEach(cp => {
            if (!cp.hit && Math.hypot(hero.x - cp.x, hero.y - cp.y) < 28) {
              cp.hit = true; score += 60; respawn = { x: cp.x, y: cp.y };
              burst(parts, cp.x, cp.y, '#4ade80', 14, 160); sfx('collect'); hud();
            }
          });
          if (hero.y > 420) {
            lives--; grapple = null;
            burst(parts, clamp(hero.x, 0, COURSE), 400, '#f97316', 12, 150);
            if (lives <= 0) { overGame = true; sfx('lose'); hud(); return; }
            hero.x = respawn.x; hero.y = respawn.y; hero.vx = 120; hero.vy = 0;
            sfx('pop'); hud(); return;
          }
          if (hero.x >= COURSE - 60) {
            nextLevel(300 + lives * 100); return;
          }
          camX = clamp(hero.x - 180, 0, COURSE - W);
          hud();
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.grid;
          for (let i = 0; i < 5; i++) {
            const mx = ((i * 230 - camX * 0.3) % (W + 260) + W + 260) % (W + 260) - 130;
            c.beginPath(); c.moveTo(mx, 210); c.lineTo(mx + 90, 120 + (i % 2) * 26); c.lineTo(mx + 190, 210); c.closePath(); c.fill();
          }
          c.fillStyle = document.documentElement.classList.contains('dark') ? '#7f1d1d' : '#dc2626';
          c.fillRect(0, 336, W, H - 336);
          c.fillStyle = 'rgba(255,255,255,0.25)';
          for (let x = 0; x < W; x += 34) c.fillRect(x + ((camX * 0) % 34), 344, 16, 4);
          plats.forEach(p => {
            const sx = p.x - camX;
            if (sx + p.w < -20 || sx > W + 20) return;
            c.fillStyle = P.panel; rr(c, sx, p.y, p.w, 18, 5); c.fill();
            c.fillStyle = P.ok; c.fillRect(sx, p.y, p.w, 5);
          });
          checkpoints.forEach(cp => {
            const sx = cp.x - camX;
            if (sx < -30 || sx > W + 30) return;
            c.strokeStyle = cp.hit ? P.ok : P.amber; c.lineWidth = 3;
            circle(c, sx, cp.y, 13); c.stroke(); c.lineWidth = 1;
            c.fillStyle = cp.hit ? P.ok : P.amber;
            c.beginPath(); c.moveTo(sx, cp.y - 13); c.lineTo(sx + 10, cp.y - 8); c.lineTo(sx, cp.y - 3); c.closePath(); c.fill();
          });
          anchors.forEach(a => {
            const sx = a.x - camX;
            if (sx < -30 || sx > W + 30) return;
            c.fillStyle = P.muted; c.fillRect(sx - 3, a.y - 26, 6, 26);
            circle(c, sx, a.y, 6); c.fillStyle = P.amber; c.fill();
            c.strokeStyle = P.line; circle(c, sx, a.y, 10); c.stroke();
          });
          c.fillStyle = P.rose;
          c.fillRect(COURSE - 60 - camX, 150, 4, 108);
          c.beginPath(); c.moveTo(COURSE - 56 - camX, 150); c.lineTo(COURSE - 26 - camX, 160); c.lineTo(COURSE - 56 - camX, 170); c.closePath(); c.fill();
          if (grapple) {
            c.strokeStyle = P.ink; c.lineWidth = 2; c.beginPath();
            c.moveTo(grapple.ax - camX, grapple.ay); c.lineTo(hero.x - camX, hero.y - 6); c.stroke(); c.lineWidth = 1;
          }
          const sx = hero.x - camX;
          c.fillStyle = 'rgba(2,6,23,0.16)'; c.beginPath(); c.ellipse(sx, hero.y + 18, 15, 4, 0, 0, 6.283); c.fill();
          c.save(); c.translate(sx, hero.y); c.scale(1 + Math.abs(hero.vy) * 0.00025, 1 - Math.abs(hero.vy) * 0.00018); c.rotate(clamp(hero.vx * 0.0006, -0.18, 0.18));
          const hbg = c.createLinearGradient(0, -14, 0, 16);
          hbg.addColorStop(0, '#fb7185'); hbg.addColorStop(1, '#e11d48');
          c.fillStyle = hbg; rr(c, -13, -14, 26, 30, 8); c.fill();
          c.fillStyle = '#fcd9b8'; circle(c, 0, -20, 8); c.fill();
          c.fillStyle = P.ink; c.fillRect(-8, -28, 16, 5);
          c.restore();
          c.fillStyle = P.sky; c.beginPath();
          c.moveTo(sx - 10, hero.y - 8); c.lineTo(sx - 24 - Math.abs(hero.vx) * 0.03, hero.y + 6); c.lineTo(sx - 8, hero.y + 12); c.closePath(); c.fill();
          drawParts(c, parts, camX, 0);
          hint(c, P, '←→ run · Space jump, then Space again to grapple · flags are mid-gap checkpoints', W);
          if (overGame) over(c, W, H, 'Down you go', 'Press R or click to retry level ' + level + ' — banked score kept.');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
      };
    }
  });
  // ------------------------------- AVALANCHE -------------------------------
  ARCADE.register('avalanche', {
    name: 'Avalanche', icon: '⛄', desc: 'Roll down smashing snowmen',
    init(api) {
      const W = 520, H = 360;
      const v = api.makeCanvas(W, H);
      let ball, items, score, lives, overGame, won, started, keys = {}, invuln, smashed, sparkles, finishY = 4200, level = 1, lvScore = 0, lvLives = 3, bonusAccum = 0, gustT = 0, gustDir = 1, gustNext = 4, parts = [];
      function buildLevel() {
        finishY = 4200 + (level - 1) * 900;
        ball = { x: W / 2, y: 60, vx: 0, speed: 130 + (level - 1) * 12, r: 14 };
        items = [];
        let y = 320;
        {
          while (y < finishY - 120) {
            const roll = Math.random();
            const type = roll < 0.05 ? 'big' : (roll < 0.47 ? 'tree' : 'snow');
            items.push({ x: 44 + Math.random() * (W - 88), y: y, type: type, done: false, seed: Math.random() * 6 });
            if (Math.random() < 0.4) items.push({ x: 44 + Math.random() * (W - 88), y: y + 50 + Math.random() * 40, type: Math.random() < 0.5 ? 'tree' : 'snow', done: false, seed: Math.random() * 6 });
            y += Math.max(120, 170 - level * 8) + Math.random() * 130;
          }
        }
        overGame = false; won = false; started = false; keys = {}; invuln = 0; smashed = 0; sparkles = []; bonusAccum = 0; parts = [];
        gustT = 0; gustNext = 3.5 + Math.random() * 2;
      }
      function reset() { level = 1; score = 0; lvScore = 0; lives = 3; lvLives = 3; buildLevel(); hud(); }
      function retryLevel() { score = lvScore; lives = lvLives; buildLevel(); hud(); }
      function nextLevel(bonus) { score += bonus; level++; lvScore = score; lives = Math.min(3, lives + 1); lvLives = lives; buildLevel(); sfx('win'); hud(); }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Level <b>' + level + '</b> · Lives <b>' + lives + '</b> · Snowmen <b>' + smashed + '</b> · ' + Math.round(clamp(ball.y / finishY, 0, 1) * 100) + '%</span>' +
            (overGame ? '<span class="font-bold">Game over</span>' : '') }));
      }
      reset();
      exposeHook(() => { if (!overGame) nextLevel(lives * 120); }, () => ({ slug: 'avalanche', level: level, score: score, over: overGame }));
      const onDown = (e) => {
        if (overGame) { retryLevel(); return; }
        if (!started) { started = true; hud(); return; }
        const p = api.pointerPos(e, v.canvas, W, H); ball.vx += clamp((p.x - ball.x) * 4, -520, 520);
      };
      const onMove = (e) => {
        if (!started || overGame || !e.buttons) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        ball.vx += clamp((p.x - ball.x) * 5, -560, 560) * 0.35;
      };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      let spaceHeld = false;
      return {
        onKey(key, down) {
          if (muteKey(key, down)) return;
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (down && overGame && k === 'r') { retryLevel(); return; }
          if (key === ' ' && down && !spaceHeld) { spaceHeld = true; if (overGame) retryLevel(); else if (!started) { started = true; hud(); } }
          if (!down && key === ' ') spaceHeld = false;
        },
        step(dt) {
          if (overGame || !started) return;
          if (invuln > 0) invuln -= dt;
          stepParts(parts, dt, 260);
          gustNext -= dt;
          if (gustNext <= 0 && gustT <= 0) { gustT = 1.7; gustDir = Math.random() < 0.5 ? -1 : 1; gustNext = Math.max(2.2, 4.5 - level * 0.25) + Math.random() * 2.5; sfx('splash'); }
          if (gustT > 0) {
            gustT -= dt;
            ball.vx += gustDir * 560 * dt;
            for (let i = 0; i < 2; i++) puff(parts, ball.x - gustDir * 120 + Math.random() * 240, ball.y - 90 + Math.random() * 180, '#e0f2fe', 2);
          }
          ball.speed = clamp(ball.speed + 26 * dt, 130, 430);
          if (keys.ArrowLeft || keys.a) ball.vx -= 1150 * dt;
          if (keys.ArrowRight || keys.d) ball.vx += 1150 * dt;
          ball.vx *= Math.exp(-2.4 * dt);
          ball.vx = clamp(ball.vx, -470, 470);
          ball.x = clamp(ball.x + ball.vx * dt, ball.r + 4, W - ball.r - 4);
          ball.y += ball.speed * dt;
          sparkles.forEach(s => { s.y -= 120 * dt; s.life -= dt; });
          sparkles = sparkles.filter(s => s.life > 0);
          for (const it of items) {
            if (it.done || Math.abs(it.y - ball.y) > 60) continue;
            const d = Math.hypot(ball.x - it.x, ball.y - it.y);
            if ((it.type === 'snow' || it.type === 'big') && d < ball.r + (it.type === 'big' ? 26 : 17)) {
              it.done = true; smashed++;
              if (it.type === 'big') { bonusAccum += 200; ball.r = clamp(ball.r + 4, 14, 30); }
              else ball.r = clamp(ball.r + 2.2, 14, 27);
              burst(parts, it.x, it.y, '#f1f5f9', it.type === 'big' ? 22 : 12, 180); sfx(it.type === 'big' ? 'collect' : 'pop');
              for (let i = 0; i < 6; i++) sparkles.push({ x: it.x + (Math.random() - 0.5) * 24, y: it.y + (Math.random() - 0.5) * 24, life: 0.45 });
              hud();
            } else if (it.type === 'tree' && d < ball.r + 15 && invuln <= 0) {
              it.done = true; lives--; invuln = 1.1;
              ball.speed *= 0.45; ball.r = clamp(ball.r - 4, 11, 27);
              bonusAccum -= 25;
              burst(parts, it.x, it.y, '#16a34a', 14, 190); sfx('thud');
              hud();
              if (lives <= 0) { overGame = true; sfx('lose'); hud(); return; }
            }
          }
          score = Math.max(lvScore, lvScore + Math.floor(ball.y / 8) + smashed * 50 + bonusAccum);
          if (ball.y >= finishY) { nextLevel(lives * 120 + 200); }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const camY = ball.y - 140;
          c.fillStyle = document.documentElement.classList.contains('dark') ? '#e2e8f0' : '#ffffff'; c.fillRect(0, 0, W, H);
          c.fillStyle = P.grid;
          const off = -(camY % 90);
          for (let y = off; y < H; y += 90) { c.fillRect(18, y, 5, 44); c.fillRect(W - 23, y + 36, 5, 44); }
          c.strokeStyle = P.line; c.beginPath(); c.moveTo(14, 0); c.lineTo(14, H); c.moveTo(W - 14, 0); c.lineTo(W - 14, H); c.stroke();
          c.fillStyle = P.sky; c.font = 'bold 11px system-ui';
          c.fillText('FINISH', W / 2 - 22, finishY - camY - 14);
          c.globalAlpha = 0.9; c.fillStyle = P.ok; c.fillRect(14, finishY - camY - 8, W - 28, 6); c.globalAlpha = 1;
          items.forEach(it => {
            const sy = it.y - camY;
            if (sy < -60 || sy > H + 60 || it.done) return;
            if (it.type === 'tree') {
              c.fillStyle = '#92400e'; c.fillRect(it.x - 3, sy + 8, 6, 12);
              c.fillStyle = document.documentElement.classList.contains('dark') ? '#166534' : '#15803d';
              c.beginPath(); c.moveTo(it.x, sy - 30); c.lineTo(it.x - 17, sy + 2); c.lineTo(it.x + 17, sy + 2); c.closePath(); c.fill();
              c.beginPath(); c.moveTo(it.x, sy - 14); c.lineTo(it.x - 21, sy + 16); c.lineTo(it.x + 21, sy + 16); c.closePath(); c.fill();
            } else {
              const big = it.type === 'big';
              const sc = big ? 1.9 : 1;
              c.fillStyle = document.documentElement.classList.contains('dark') ? '#cbd5e1' : '#f1f5f9';
              if (big) { c.fillStyle = 'rgba(2,6,23,0.15)'; c.beginPath(); c.ellipse(it.x, sy + 24, 26, 6, 0, 0, 6.283); c.fill(); c.fillStyle = document.documentElement.classList.contains('dark') ? '#e2e8f0' : '#ffffff'; }
              circle(c, it.x, sy + 8 * sc, 13 * sc); c.fill(); circle(c, it.x, sy - 10 * sc, 9 * sc); c.fill();
              c.fillStyle = P.ink; circle(c, it.x - 3 * sc, sy - 12 * sc, 1.6 * sc); c.fill(); circle(c, it.x + 3 * sc, sy - 12 * sc, 1.6 * sc); c.fill();
              c.fillStyle = '#f97316'; c.beginPath(); c.moveTo(it.x, sy - 9 * sc); c.lineTo(it.x + 9 * sc, sy - 7 * sc); c.lineTo(it.x, sy - 5 * sc); c.closePath(); c.fill();
              if (big) {
                c.fillStyle = P.rose; c.fillRect(it.x - 9, sy - 34, 18, 7); c.fillRect(it.x - 6, sy - 42, 12, 9);
                c.fillStyle = P.amber; c.font = 'bold 10px system-ui'; c.textAlign = 'center'; c.fillText('+200', it.x, sy - 46); c.textAlign = 'left';
              }
            }
          });
          sparkles.forEach(s => { c.fillStyle = P.amber; star(c, s.x, s.y - camY, 6); c.fill(); });
          const sy = ball.y - camY;
          if (!(invuln > 0 && Math.floor(invuln * 10) % 2 === 0)) {
            const bg = c.createRadialGradient(ball.x - 5, sy - 6, 3, ball.x, sy, ball.r);
            bg.addColorStop(0, '#fff'); bg.addColorStop(1, P.sky);
            c.fillStyle = bg; circle(c, ball.x, sy, ball.r); c.fill();
            c.strokeStyle = P.muted; c.beginPath();
            const rot = ball.y / ball.r;
            c.moveTo(ball.x - Math.cos(rot) * ball.r, sy - Math.sin(rot) * ball.r);
            c.lineTo(ball.x + Math.cos(rot) * ball.r, sy + Math.sin(rot) * ball.r); c.stroke();
          }
          for (let i = 0; i < 5; i++) { // powder wake
            const wy = sy - 16 - i * 13, wx = ball.x + Math.sin(ball.y * 0.02 + i * 1.7) * ball.r * 0.8;
            c.fillStyle = 'rgba(203,213,225,0.55)'; circle(c, wx, wy, ball.r * (0.55 - i * 0.06)); c.fill();
          }
          if (!started) {
            c.fillStyle = 'rgba(2,6,23,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 22px system-ui'; c.textAlign = 'center';
            c.fillText('Ready to rumble?', W / 2, H / 2 - 12);
            c.font = '14px system-ui'; c.fillText('Press Space or click to trigger the avalanche', W / 2, H / 2 + 14); c.textAlign = 'left';
          }
          drawParts(c, parts, 0, camY);
          if (gustT > 0) {
            c.strokeStyle = P.sky; c.lineWidth = 2;
            for (let i = 0; i < 6; i++) {
              const wy = ((i * 67 + ball.y * 1.5) % (H + 40)) - 20;
              const wx = ((i * 131 + ball.y * 3 * gustDir) % (W + 90) + W + 90) % (W + 90) - 45;
              c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + gustDir * 26, wy); c.stroke();
            }
            c.lineWidth = 1;
            c.fillStyle = P.sky; c.font = 'bold 13px system-ui'; c.textAlign = 'center';
            c.fillText(gustDir > 0 ? '💨 gust →' : '← gust 💨', W / 2, 34); c.textAlign = 'left';
          }
          hint(c, P, '←→ / WASD steer · smash snowmen to grow · dodge pines and gusts', W);
          if (overGame) over(c, W, H, 'Buried!', 'Press R or click to retry level ' + level + ' — banked score kept.');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove); }
      };
    }
  });

  // ------------------------------- SEESAWBALANCE -------------------------------
  ARCADE.register('seesawbalance', {
    name: 'Seesaw Balance', icon: '⚖️', desc: 'Stack weights until the beam sits level',
    init(api) {
      const W = 560, H = 360, GY = 322;
      const v = api.makeCanvas(W, H);
      const PIV = { x: 280, y: 238 };
      let level, angle, omega, weights, inv, selected, cursorD, score, overGame, won, holdT, timeLeft, keys = {}, msg, msgT, lvScore = 0, holdNeed = 1.5, parts = [];
      function levelCfg(lv) {
        if (lv === 1) return { crateMass: 6, crateDist: -125, time: 75 };
        if (lv === 2) return { crateMass: 8, crateDist: -125, time: 75 };
        if (lv === 3) return { crateMass: 9, crateDist: 118, time: 90 };
        return {
          crateMass: Math.min(15, 6 + lv),
          crateDist: (lv % 2 === 0 ? -1 : 1) * (112 + (lv % 3) * 9),
          time: Math.min(120, 68 + lv * 4)
        };
      }
      function crateTorque() { const L = levelCfg(level); return L.crateMass * L.crateDist; }
      function playerTorque() { return weights.reduce((s, w) => s + w.mass * w.dist, 0); }
      function totalTorque() { return crateTorque() + playerTorque(); }
      function loadLevel(lv) {
        level = lv; angle = -0.14; omega = 0; weights = [];
        inv = { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 };
        selected = 4; cursorD = 110; holdT = 0; timeLeft = levelCfg(lv).time;
        holdNeed = Math.min(3.2, 1.5 + (lv - 1) * 0.35);
        hud();
      }
      function reset() { score = 0; lvScore = 0; overGame = false; won = false; keys = {}; msg = ''; msgT = 0; parts = []; loadLevel(1); }
      function retryLevel() { score = lvScore; overGame = false; loadLevel(level); }
      function hud() {
        const tq = Math.round(totalTorque());
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Level <b>' + level + '</b> · Torque <b>' + (tq > 0 ? '+' : '') + tq + '</b> · Hold <b>' + holdNeed.toFixed(1) + 's</b> · ' + Math.ceil(timeLeft) + 's</span>' +
            (overGame ? '<span class="font-bold">Out of time</span>' : '') }));
      }
      reset();
      exposeHook(() => { if (!overGame) { score += 150; lvScore = score; loadLevel(level + 1); sfx('win'); } }, () => ({ slug: 'seesawbalance', level: level, score: score, over: overGame }));
      function beamScreen(dist) { return { x: PIV.x + Math.cos(angle) * dist - Math.sin(angle) * -24, y: PIV.y + Math.sin(angle) * dist + Math.cos(angle) * -24 }; }
      function place(dist) {
        if (overGame || inv[selected] <= 0) return;
        dist = clamp(Math.round(dist / 4) * 4, -165, 165);
        weights.push({ dist: dist, mass: selected });
        inv[selected]--;
        const bp = beamScreen(dist);
        burst(parts, bp.x, bp.y, '#38bdf8', 8, 120); sfx('thud');
        hud();
      }
      function removeNear(dist) {
        let bi = -1, bd = 26;
        weights.forEach((w, i) => { const d = Math.abs(w.dist - dist); if (d < bd) { bd = d; bi = i; } });
        if (bi >= 0) {
          const bp = beamScreen(weights[bi].dist);
          burst(parts, bp.x, bp.y, '#38bdf8', 6, 100); sfx('pop');
          inv[weights[bi].mass]++; weights.splice(bi, 1); hud(); return true;
        }
        return false;
      }
      function beamPointToDist(px, py) {
        const vx = px - PIV.x, vy = py - PIV.y;
        return vx * Math.cos(angle) + vy * Math.sin(angle);
      }
      const onDown = (e) => {
        if (overGame) { retryLevel(); return; }
        const p = api.pointerPos(e, v.canvas, W, H);
        // palette clicks (bottom row of boxes)
        if (p.y > H - 52) {
          const idx = Math.floor((p.x - 120) / 56);
          const m = idx + 1;
          if (m >= 1 && m <= 5 && inv[m] > 0) { selected = m; hud(); }
          return;
        }
        const d = beamPointToDist(p.x, p.y);
        if (Math.abs(d) <= 175 && Math.abs(p.y - PIV.y) < 110) {
          if (!removeNear(d)) place(d);
        }
      };
      v.canvas.addEventListener('pointerdown', onDown);
      return {
        onKey(key, down) {
          if (muteKey(key, down)) return;
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (!down) return;
          if (overGame && k === 'r') { retryLevel(); return; }
          if (k >= '1' && k <= '5') { const m = parseInt(k, 10); if (inv[m] > 0) { selected = m; hud(); } }
          if (key === ' ') place(cursorD);
          if (k === 'x' || key === 'Backspace') removeNear(cursorD);
        },
        step(dt) {
          if (msgT > 0) msgT -= dt;
          stepParts(parts, dt, 500);
          if (overGame) return;
          timeLeft -= dt;
          if (timeLeft <= 0) { timeLeft = 0; overGame = true; sfx('lose'); hud(); return; }
          if (keys.ArrowLeft || keys.a) cursorD = clamp(cursorD - 170 * dt, -165, 165);
          if (keys.ArrowRight || keys.d) cursorD = clamp(cursorD + 170 * dt, -165, 165);
          if (keys.ArrowUp || keys.w) { if (!this._su) { selected = clamp(selected + 1, 1, 5); if (inv[selected] <= 0) selected = clamp(selected - 1, 1, 5); this._su = true; hud(); } }
          else this._su = false;
          if (keys.ArrowDown || keys.s) { if (!this._sd) { selected = clamp(selected - 1, 1, 5); if (inv[selected] <= 0) selected = clamp(selected + 1, 1, 5); this._sd = true; hud(); } }
          else this._sd = false;
          // weights slide downhill when the beam is steep
          if (Math.abs(angle) > 0.26) {
            for (const w of weights) w.dist = clamp(w.dist + Math.sign(angle) * angle * 55 * dt, -168, 168);
          }
          const tq = totalTorque();
          let inertia = 2600;
          for (const w of weights) inertia += w.mass * w.dist * w.dist * 0.22;
          inertia += levelCfg(level).crateMass * levelCfg(level).crateDist * levelCfg(level).crateDist * 0.22;
          const alpha = clamp(tq * 0.0042, -1.5, 1.5) - omega * 1.9 - angle * 2.2; // slight self-centering at the pivot
          omega += alpha * dt; angle += omega * dt;
          const LIM = 0.36;
          if (angle > LIM) { angle = LIM; omega = Math.min(0, omega); }
          if (angle < -LIM) { angle = -LIM; omega = Math.max(0, omega); }
          const balanced = Math.abs(tq) < 48 && Math.abs(angle) < 0.075 && Math.abs(omega) < 0.12;
          if (balanced) {
            holdT += dt;
            if (Math.random() < 0.35) puff(parts, PIV.x + (Math.random() - 0.5) * 160, PIV.y - 14, '#4ade80', 2);
            if (holdT >= holdNeed) {
              score += 130 + Math.round(timeLeft) * 2 + Object.values(inv).reduce((a, b) => a + b, 0) * 6;
              lvScore = score;
              burst(parts, PIV.x, PIV.y - 30, '#4ade80', 22, 190); sfx('win');
              msg = 'Level ' + (level + 1) + '!'; msgT = 1.6;
              loadLevel(level + 1); return;
            }
          } else holdT = Math.max(0, holdT - dt * 1.5);
          if (Math.random() < dt * 2) hud();
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.panel; c.fillRect(0, GY, W, H - GY);
          c.fillStyle = P.muted; c.fillRect(0, GY, W, 3);
          // fulcrum
          c.fillStyle = P.muted; c.beginPath();
          c.moveTo(PIV.x - 52, GY); c.lineTo(PIV.x, PIV.y + 6); c.lineTo(PIV.x + 52, GY); c.closePath(); c.fill();
          c.fillStyle = P.ink; circle(c, PIV.x, PIV.y, 7); c.fill();
          // level line target
          c.strokeStyle = P.ok; c.setLineDash([6, 6]); c.beginPath();
          c.moveTo(PIV.x - 190, PIV.y); c.lineTo(PIV.x + 190, PIV.y); c.stroke(); c.setLineDash([]);
          const L = levelCfg(level);
          c.save(); c.translate(PIV.x, PIV.y); c.rotate(angle);
          const bwg = c.createLinearGradient(0, -7, 0, 7);
          bwg.addColorStop(0, '#b45309'); bwg.addColorStop(1, '#78350f');
          c.fillStyle = bwg; rr(c, -185, -7, 370, 14, 5); c.fill();
          c.fillStyle = 'rgba(0,0,0,0.25)';
          for (let x = -170; x <= 170; x += 34) c.fillRect(x, -7, 3, 14);
          // fixed crate
          c.fillStyle = P.rose;
          const cw = 34 + L.crateMass * 3;
          rr(c, L.crateDist - cw / 2, -7 - 30, cw, 30, 4); c.fill();
          c.fillStyle = '#fff'; c.font = 'bold 11px system-ui'; c.textAlign = 'center';
          c.fillText(String(L.crateMass), L.crateDist, -18);
          // placed weights
          weights.forEach(w => {
            const s = 17 + w.mass * 3.4;
            c.fillStyle = P.sky; rr(c, w.dist - s / 2, -7 - s, s, s, 4); c.fill();
            c.fillStyle = '#fff'; c.font = 'bold 12px system-ui'; c.textAlign = 'center';
            c.fillText(String(w.mass), w.dist, -7 - s / 2 + 4);
          });
          // cursor marker
          c.fillStyle = P.amber; c.beginPath();
          c.moveTo(cursorD, -30); c.lineTo(cursorD - 7, -44); c.lineTo(cursorD + 7, -44); c.closePath(); c.fill();
          c.textAlign = 'left';
          c.restore();
          // torque meter
          const tq = Math.round(totalTorque());
          const mx0 = 30, mw = 180;
          c.fillStyle = P.panel; rr(c, mx0, 18, mw, 16, 8); c.fill();
          c.fillStyle = P.line; c.fillRect(mx0 + mw / 2 - 1, 18, 2, 16);
          const span = 1400;
          const cxm = clamp(tq / span, -1, 1);
          c.fillStyle = Math.abs(tq) < 48 ? P.ok : P.amber;
          circle(c, mx0 + mw / 2 + cxm * (mw / 2 - 6), 26, 6); c.fill();
          c.fillStyle = P.ink; c.font = 'bold 11px ui-monospace, monospace';
          c.fillText('torque ' + (tq > 0 ? '+' : '') + tq, mx0, 50);
          if (holdT > 0.05) {
            c.fillStyle = P.ok; c.font = 'bold 14px system-ui';
            c.fillText('Balancing… ' + Math.round(holdT / holdNeed * 100) + '%', 230, 46);
          }
          if (msgT > 0) { c.fillStyle = P.amber; c.font = 'bold 20px system-ui'; c.textAlign = 'center'; c.fillText(msg, W / 2, 52); c.textAlign = 'left'; }
          // palette
          c.font = 'bold 12px system-ui';
          for (let m = 1; m <= 5; m++) {
            const bx = 120 + (m - 1) * 56, by = H - 50;
            c.fillStyle = inv[m] <= 0 ? P.faint : (selected === m ? P.amber : P.sky);
            rr(c, bx, by, 48, 36, 7); c.fill();
            c.fillStyle = '#fff'; c.textAlign = 'center';
            c.fillText(inv[m] > 0 ? String(m) : '×', bx + 24, by + 23);
            c.textAlign = 'left';
          }
          c.fillStyle = P.muted; c.font = '11px system-ui';
          c.fillText('weights 1–5', 34, H - 28);
          drawParts(c, parts);
          hint(c, P, '←→ slide cursor · 1–5 pick weight · Space place · X remove — click the beam too', W);
          if (overGame) over(c, W, H, 'Out of time', 'Press R or click to retry level ' + level + ' — banked score kept.');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
      };
    }
  });
  // ------------------------------- JETPACKFUEL -------------------------------
  ARCADE.register('jetpackfuel', {
    name: 'Jetpack Fuel', icon: '🚀', desc: 'Burn fuel through every ring',
    init(api) {
      const W = 560, H = 360, COURSE = 2850;
      const v = api.makeCanvas(W, H);
      let p, fuel, lives, score, overGame, won, rings, pickups, rocks, repairs, keys = {}, ptr = null, camX, elapsed, hurtT, level = 1, lvScore = 0, lvLives = 3, parts = [], gustT = 0, gustDir = 1, gustNext = 5;
      function buildLevel() {
        p = { x: 70, y: 200, vx: 0, vy: 0, r: 13 };
        fuel = 100; overGame = false; won = false;
        keys = {}; ptr = null; camX = 0; hurtT = 0; parts = [];
        gustT = 0; gustNext = 4 + Math.random() * 2;
        rings = [];
        const nR = Math.min(14, 8 + level), rsp = (COURSE - 420) / nR;
        for (let i = 0; i < nR; i++) {
          rings.push({ x: 300 + i * rsp, y: 95 + ((i * 67 + level * 37) % 165), r: 30, got: false });
        }
        pickups = [];
        for (let i = 0; i < 8; i++) pickups.push({ x: 440 + i * 320, y: 90 + ((i * 83 + 40 + level * 23) % 180), got: false });
        repairs = [];
        for (let i = 0; i < 2; i++) repairs.push({ x: 760 + i * 820 + level * 55, y: 110 + ((i * 91 + level * 31) % 150), got: false });
        rocks = [];
        const nK = Math.min(16, 6 + level * 2);
        for (let i = 0; i < nK; i++) rocks.push({ x: 580 + i * ((COURSE - 700) / nK) + ((i * 53 + level * 29) % 90), y: 80 + ((i * 97 + 30 + level * 41) % 200), r: 17 });
      }
      function reset() { level = 1; score = 0; lvScore = 0; lives = 3; lvLives = 3; elapsed = 0; buildLevel(); hud(); }
      function retryLevel() { score = lvScore; lives = lvLives; buildLevel(); hud(); }
      function nextLevel(bonus) { score += bonus; level++; lvScore = score; lvLives = lives; buildLevel(); sfx('win'); hud(); }
      function hud() {
        const got = rings.filter(r => r.got).length;
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Level <b>' + level + '</b> · Fuel <b>' + Math.max(0, Math.round(fuel)) + '%</b> · Rings <b>' + got + '/' + rings.length + '</b> · Lives <b>' + lives + '</b></span>' +
            (overGame ? '<span class="font-bold">Game over</span>' : '') }));
      }
      reset();
      exposeHook(() => { if (!overGame) nextLevel(300 + lives * 80); }, () => ({ slug: 'jetpackfuel', level: level, score: score, over: overGame }));
      function respawn() {
        const gotRings = rings.filter(r => r.got);
        const last = gotRings.length ? gotRings[gotRings.length - 1] : null;
        p.x = last ? last.x + 60 : 70; p.y = last ? last.y : 200;
        p.vx = 60; p.vy = 0; fuel = Math.max(fuel, 45);
      }
      const onDown = (e) => { if (overGame) { retryLevel(); return; } ptr = api.pointerPos(e, v.canvas, W, H); };
      const onMove = (e) => { if (ptr || e.buttons) ptr = api.pointerPos(e, v.canvas, W, H); };
      const onUp = () => { ptr = null; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      return {
        onKey(key, down) {
          if (muteKey(key, down)) return;
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (down && overGame && keyName(key) === 'r') retryLevel();
        },
        step(dt) {
          stepParts(parts, dt, 300);
          if (overGame) return;
          elapsed += dt;
          if (hurtT > 0) hurtT -= dt;
          gustNext -= dt;
          if (gustNext <= 0 && gustT <= 0) { gustT = 1.8; gustDir = Math.random() < 0.5 ? -1 : 1; gustNext = Math.max(2.5, 5.5 - level * 0.3) + Math.random() * 2.5; sfx('splash'); }
          const thrustKey = keys[' '] || keys.ArrowUp || keys.w;
          const thrust = thrustKey || (ptr && ptr.y < p.y - 10);
          if (thrust && fuel > 0) {
            p.vy -= 1750 * dt; fuel = Math.max(0, fuel - 30 * dt);
            puff(parts, p.x - 2, p.y + 13, '#f97316', 2.6);
            puff(parts, p.x + 3, p.y + 13, '#fde047', 2);
          }
          if (gustT > 0) {
            gustT -= dt;
            p.vx += gustDir * 520 * dt;
            if (Math.random() < 0.5) puff(parts, p.x - gustDir * 90, p.y + (Math.random() - 0.5) * 120, '#bae6fd', 2);
          }
          fuel = Math.max(0, fuel - 1.6 * dt); // idle hover burn
          p.vy += 640 * dt;
          p.vy *= Math.exp(-0.55 * dt);
          if (keys.ArrowLeft || keys.a) p.vx -= 1000 * dt;
          if (keys.ArrowRight || keys.d) p.vx += 1000 * dt;
          if (ptr) p.vx += clamp((ptr.x - (p.x - camX)) * 4 - p.vx * 0.6, -700, 700) * dt;
          p.vx *= Math.exp(-0.9 * dt);
          p.vx = clamp(p.vx, -300, 360); p.vy = clamp(p.vy, -430, 560);
          const prevX = p.x;
          p.x += p.vx * dt; p.y += p.vy * dt;
          p.x = clamp(p.x, 26, COURSE);
          // ceiling
          if (p.y < 30) { p.y = 30; p.vy = Math.abs(p.vy) * 0.35; }
          // ground: soft-ish landing vs crash
          if (p.y > H - 34) {
            if (p.vy > 380 && hurtT <= 0) {
              lives--; hurtT = 1.2;
              burst(parts, p.x, H - 30, '#f97316', 16, 190); sfx('thud'); hud();
              if (lives <= 0) { overGame = true; sfx('lose'); hud(); return; }
              respawn(); camX = clamp(p.x - 170, 0, COURSE - W); return;
            }
            p.y = H - 34; p.vy = -Math.abs(p.vy) * 0.25;
          }
          // rings: crossing the ring plane inside its mouth
          rings.forEach(rg => {
            if (rg.got) return;
            if (prevX < rg.x && p.x >= rg.x && Math.abs(p.y - rg.y) < rg.r) {
              rg.got = true; score += 100; burst(parts, rg.x, rg.y, '#fbbf24', 16, 170); sfx('collect'); hud();
            } else if (Math.hypot(p.x - rg.x, p.y - rg.y) < rg.r * 0.8) {
              // drifted through off-plane: still credit if centered
              rg.got = true; score += 100; burst(parts, rg.x, rg.y, '#fbbf24', 16, 170); sfx('collect'); hud();
            }
          });
          pickups.forEach(pk => {
            if (!pk.got && Math.hypot(p.x - pk.x, p.y - pk.y) < 30) {
              pk.got = true; fuel = clamp(fuel + 48, 0, 100); score += 25;
              burst(parts, pk.x, pk.y, '#f87171', 12, 150); sfx('splash'); hud();
            }
          });
          repairs.forEach(rp => {
            if (!rp.got && Math.hypot(p.x - rp.x, p.y - rp.y) < 30) {
              rp.got = true; lives = Math.min(5, lives + 1); score += 60;
              burst(parts, rp.x, rp.y, '#4ade80', 16, 170); sfx('collect'); hud();
            }
          });
          if (hurtT <= 0) {
            for (const rk of rocks) {
              if (Math.hypot(p.x - rk.x, p.y - rk.y) < p.r + rk.r) {
                lives--; hurtT = 1.4; p.vx = -220; p.vy = -160;
                burst(parts, rk.x, rk.y, '#f97316', 16, 200); sfx('hit'); hud();
                if (lives <= 0) { overGame = true; sfx('lose'); hud(); return; }
                break;
              }
            }
          }
          if (p.x >= COURSE - 80) {
            const allRings = rings.every(r => r.got);
            nextLevel((allRings ? 300 : 0) + lives * 80 + Math.round(fuel));
            return;
          }
          camX = clamp(p.x - 170, 0, COURSE - W);
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.grid;
          for (let i = 0; i < 5; i++) { // parallax ridges
            const mx = ((i * 240 - camX * 0.35) % (W + 280) + W + 280) % (W + 280) - 140;
            c.beginPath(); c.moveTo(mx, 300); c.lineTo(mx + 100, 190 + (i % 3) * 24); c.lineTo(mx + 210, 300); c.closePath(); c.fill();
          }
          // ground + ceiling strips
          c.fillStyle = P.panel; c.fillRect(0, H - 22, W, 22); c.fillRect(0, 0, W, 10);
          c.fillStyle = P.muted; c.fillRect(0, H - 24, W, 3); c.fillRect(0, 10, W, 3);
          // finish gate
          const fx = COURSE - 80 - camX;
          c.fillStyle = P.amber; c.fillRect(fx, 60, 5, H - 84);
          c.beginPath(); c.moveTo(fx, 60); c.lineTo(fx + 26, 70); c.lineTo(fx, 82); c.closePath(); c.fill();
          // rocks
          rocks.forEach(rk => {
            const sx = rk.x - camX, sy = rk.y;
            if (sx < -40 || sx > W + 40) return;
            c.fillStyle = P.muted; circle(c, sx, sy, rk.r); c.fill();
            c.fillStyle = P.faint; circle(c, sx - 5, sy - 4, 5); c.fill(); circle(c, sx + 6, sy + 5, 4); c.fill();
          });
          // pickups
          pickups.forEach(pk => {
            if (pk.got) return;
            const sx = pk.x - camX, sy = pk.y + Math.sin(elapsed * 2 + pk.x) * 4;
            if (sx < -30 || sx > W + 30) return;
            c.fillStyle = P.bad; rr(c, sx - 9, sy - 12, 18, 24, 4); c.fill();
            c.fillStyle = '#fff'; c.font = 'bold 12px system-ui'; c.textAlign = 'center'; c.fillText('⛽', sx, sy + 3); c.textAlign = 'left';
          });
          repairs.forEach(rp => {
            if (rp.got) return;
            const sx = rp.x - camX, sy = rp.y + Math.sin(elapsed * 2.4 + rp.x) * 4;
            if (sx < -30 || sx > W + 30) return;
            c.fillStyle = '#16a34a'; circle(c, sx, sy, 13); c.fill();
            c.fillStyle = '#fff'; c.font = 'bold 14px system-ui'; c.textAlign = 'center'; c.fillText('✚', sx, sy + 5); c.textAlign = 'left';
            c.strokeStyle = P.ok; circle(c, sx, sy, 17); c.stroke();
          });
          // rings + next hint
          const next = rings.find(r => !r.got);
          rings.forEach(rg => {
            const sx = rg.x - camX;
            if (sx < -50 || sx > W + 50) return;
            c.strokeStyle = rg.got ? P.ok : P.amber; c.lineWidth = 5;
            circle(c, sx, rg.y, rg.r); c.stroke(); c.lineWidth = 1;
            if (rg === next) {
              c.fillStyle = P.amber; c.font = 'bold 16px system-ui'; c.textAlign = 'center';
              c.fillText('▼', sx, rg.y - rg.r - 10); c.textAlign = 'left';
            }
          });
          // pilot
          const sx = p.x - camX, thrusting = (keys[' '] || keys.ArrowUp || keys.w || (ptr && ptr.y < p.y - 10)) && fuel > 0;
          if (!(hurtT > 0 && Math.floor(elapsed * 9) % 2 === 0)) {
            if (thrusting) {
              const fl = 16 + Math.random() * 14;
              c.fillStyle = '#f97316'; c.beginPath();
              c.moveTo(sx - 6, p.y + 10); c.lineTo(sx + 6, p.y + 10); c.lineTo(sx, p.y + 10 + fl); c.closePath(); c.fill();
              c.fillStyle = '#fde047'; c.beginPath();
              c.moveTo(sx - 3, p.y + 10); c.lineTo(sx + 3, p.y + 10); c.lineTo(sx, p.y + 10 + fl * 0.55); c.closePath(); c.fill();
            }
            c.save(); c.translate(sx, p.y); c.scale(1 + Math.abs(p.vy) * 0.0003, 1 - Math.abs(p.vy) * 0.00022); c.rotate(clamp(p.vx * 0.0005, -0.15, 0.15));
            const pbg = c.createLinearGradient(0, -16, 0, 10);
            pbg.addColorStop(0, '#fb7185'); pbg.addColorStop(1, '#be123c');
            c.fillStyle = pbg; rr(c, -11, -16, 22, 26, 8); c.fill();
            c.fillStyle = '#fcd9b8'; circle(c, 0, -20, 8); c.fill();
            c.fillStyle = P.sky; c.fillRect(-8, -29, 16, 6);
            c.fillStyle = P.muted; c.fillRect(-14, -8, 5, 14); c.fillRect(9, -8, 5, 14);
            c.fillStyle = P.ink; c.fillRect(-4, 8, 8, 7);
            c.restore();
          }
          // fuel gauge
          c.fillStyle = P.panel; rr(c, 12, H - 44, 150, 14, 7); c.fill();
          c.fillStyle = fuel < 22 ? P.bad : P.sky; c.fillRect(15, H - 41, 144 * clamp(fuel / 100, 0, 1), 8);
          c.fillStyle = P.ink; c.font = 'bold 11px system-ui'; c.fillText('FUEL ' + Math.max(0, Math.round(fuel)) + '%', 170, H - 32);
          drawParts(c, parts, camX, 0);
          if (gustT > 0) {
            c.strokeStyle = P.sky; c.lineWidth = 2;
            for (let i = 0; i < 5; i++) {
              const wy = 50 + i * 55, wx = ((i * 149 + elapsed * 220 * gustDir) % (W + 80) + W + 80) % (W + 80) - 40;
              c.beginPath(); c.moveTo(wx, wy); c.lineTo(wx + gustDir * 30, wy); c.stroke();
            }
            c.lineWidth = 1;
            c.fillStyle = P.sky; c.font = 'bold 12px system-ui'; c.textAlign = 'center';
            c.fillText(gustDir > 0 ? '💨 gust →' : '← gust 💨', W / 2, 36); c.textAlign = 'left';
          }
          hint(c, P, 'Hold Space/↑ to thrust · ←→ steer · rings ⛽ fuel ✚ repairs · mind gusts', W);
          if (overGame) over(c, W, H, 'Course over', 'Press R or click to retry level ' + level + ' — banked score kept.');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });
})();
