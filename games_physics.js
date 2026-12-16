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

  // ------------------------------- SLOPESLED -------------------------------
  ARCADE.register('slopesled', {
    name: 'Slope Sled', icon: '🛷', desc: 'Ride gravity downhill, grab stars',
    init(api) {
      const W = 560, H = 360, TRACK = 3400;
      const v = api.makeCanvas(W, H);
      const terr = (x) => 190 + x * 0.16 + Math.sin(x * 0.008) * 38 + Math.sin(x * 0.023) * 13;
      const slope = (x) => Math.atan((terr(x + 8) - terr(x - 8)) / 16);
      let stars = [], rocks = [], sled, score, health, overGame, won, finishX, keys = {}, distScore = 0;
      function reset() {
        sled = { x: 70, y: terr(70) - 12, vx: 120, vy: 0, speed: 120, air: false, bounce: 0 };
        stars = []; rocks = [];
        for (let x = 320; x < TRACK - 160; x += 150 + Math.random() * 90) {
          if (Math.random() < 0.62) stars.push({ x: x, y: terr(x) - 34 - Math.random() * 30, got: false });
          else rocks.push({ x: x, y: terr(x) - 9, hit: false });
        }
        score = 0; health = 3; overGame = false; won = false; finishX = TRACK - 90; keys = {}; distScore = 0;
        hud();
      }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Stars <b>' + stars.filter(s => s.got).length + '</b> · Hull <b>' + health + '</b></span>' +
            (overGame ? '<span class="font-bold">' + (won ? 'You win!' : 'Game over') + '</span>' : '') }));
      }
      reset();
      const held = (k) => keys[k];
      return {
        onKey(key, down) {
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (down && (key === ' ' || k === 'w' || key === 'ArrowUp') && !sled.air && !overGame) {
            sled.vy = -300; sled.vx = Math.max(sled.vx, sled.speed * Math.cos(slope(sled.x)));
            sled.air = true;
          }
        },
        step(dt) {
          if (overGame) return;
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
              if (sled.vy > 430) { sled.bounce = 0.25; }
            }
          }
          if (sled.bounce > 0) sled.bounce -= dt;
          sled.x = clamp(sled.x, 30, TRACK - 20);
          stars.forEach(s => {
            if (!s.got && Math.hypot(sled.x - s.x, sled.y - 8 - s.y) < 26) { s.got = true; score += 50; hud(); }
          });
          rocks.forEach(r => {
            if (!r.hit && Math.hypot(sled.x - r.x, sled.y - 6 - r.y) < 24) {
              r.hit = true; health--; score = Math.max(0, score - 30);
              if (!sled.air) sled.speed *= 0.35; else sled.vx *= 0.4;
              hud();
              if (health <= 0) { overGame = true; hud(); }
            }
          });
          const ds = Math.floor(sled.x / 18);
          if (ds > distScore) { score += ds - distScore; distScore = ds; if (ds % 18 === 0) hud(); }
          if (sled.x >= finishX) { won = true; overGame = true; score += 200 + health * 100; hud(); }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const camX = clamp(sled.x - 150, 0, TRACK - W);
          const camY = clamp(sled.y - 225, -40, terr(TRACK) - H + 120);
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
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
          c.save(); c.translate(sx, sy); c.rotate(sled.air ? clamp(sled.vy / 1400, -0.4, 0.5) : slope(sled.x));
          c.fillStyle = P.rose; rr(c, -22, -4, 44, 8, 4); c.fill();
          c.fillStyle = P.ink; circle(c, 2, -14, 7); c.fill(); // rider head
          c.strokeStyle = P.ink; c.lineWidth = 4; c.beginPath(); c.moveTo(2, -8); c.lineTo(-6, 0); c.stroke(); c.lineWidth = 1;
          c.restore();
          if (sled.bounce > 0) { c.fillStyle = P.amber; c.font = 'bold 13px system-ui'; c.textAlign = 'center'; c.fillText('Big landing!', sx, sy - 34); c.textAlign = 'left'; }
          hint(c, P, '→/D tuck · hold ↓/S or ←/A brake · ↑/W or Space hop', W);
          if (overGame) over(c, W, H, won ? 'You win!' : 'Game over', won ? 'Finish bonus banked. Restart to ride again.' : 'Restart to ride again.');
        }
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
      let angle = 46, power = 360, wind = 20, shots = 6, score = 0, overGame = false, won = false;
      let ball = null, targets = [], keys = {}, trail = [], msg = '', msgT = 0;
      const cannon = { x: 62, y: groundY(62) };
      function newWind() { wind = Math.round((Math.random() * 110 - 55)); }
      function newTargets() {
        targets = [];
        [255, 370, 478].forEach((x, i) => targets.push({ x: x + Math.random() * 24 - 12, r: 17 - i * 1.5, alive: true, bob: Math.random() * 6 }));
      }
      function reset() {
        angle = 46; power = 360; shots = 6; score = 0; overGame = false; won = false;
        ball = null; trail = []; keys = {}; newWind(); newTargets(); hud();
      }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Shots <b>' + shots + '</b> · Wind <b>' + (wind === 0 ? 'calm' : (wind > 0 ? '→' : '←') + ' ' + Math.abs(wind)) + '</b></span>' +
            (overGame ? '<span class="font-bold">' + (won ? 'You win!' : 'Game over') + '</span>' : '') }));
      }
      reset();
      function fire() {
        if (overGame || ball || shots <= 0) return;
        const a = angle * Math.PI / 180;
        const mx = cannon.x + Math.cos(a) * 34, my = cannon.y - 16 - Math.sin(a) * 34;
        ball = { x: mx, y: my, vx: Math.cos(a) * power, vy: -Math.sin(a) * power };
        shots--; trail = [{ x: mx, y: my }]; hud();
      }
      const onMove = (e) => {
        const p = api.pointerPos(e, v.canvas, W, H);
        const dx = p.x - cannon.x, dy = (cannon.y - 16) - p.y;
        if (dx > 8) {
          angle = clamp(Math.atan2(dy, dx) * 180 / Math.PI, 10, 82);
          power = clamp(Math.hypot(dx, dy) * 1.9, 180, 540);
        }
      };
      const onDown = (e) => { onMove(e); fire(); };
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerdown', onDown);
      return {
        onKey(key, down) { keys[keyName(key)] = down; keys[key] = down; },
        step(dt) {
          if (msgT > 0) msgT -= dt;
          if (overGame) return;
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
            for (const t of targets) {
              if (t.alive && Math.hypot(ball.x - t.x, ball.y - (groundY(t.x) - 24)) < t.r + 6) {
                const d = Math.hypot(ball.x - t.x, ball.y - (groundY(t.x) - 24));
                t.alive = false; score += d < 7 ? 150 : 100; msg = d < 7 ? 'Bullseye!' : 'Hit!'; msgT = 1.4;
                ball = null; hud(); break;
              }
            }
            if (ball && (ball.y > groundY(ball.x) - 2 || ball.x > W + 20 || ball.x < -20)) {
              msg = 'Miss'; msgT = 0.9; ball = null;
            }
          }
          if (!ball) {
            newWind();
            if (targets.every(t => !t.alive)) { won = true; overGame = true; score += shots * 40; }
            else if (shots <= 0) overGame = true;
            hud();
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.panel; c.beginPath(); c.moveTo(0, H);
          for (let x = 0; x <= W; x += 14) c.lineTo(x, groundY(x));
          c.lineTo(W, H); c.closePath(); c.fill();
          c.strokeStyle = P.line; c.beginPath();
          for (let x = 0; x <= W; x += 14) { const y = groundY(x); x ? c.lineTo(x, y) : c.moveTo(x, y); }
          c.stroke();
          targets.forEach(t => {
            if (!t.alive) return;
            const ty = groundY(t.x) - 24;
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
          hint(c, P, '↑↓ angle · ←→ power · Space fire — or aim with pointer and click', W);
          if (overGame) over(c, W, H, won ? 'You win!' : 'Game over', won ? 'All targets down with ' + shots + ' shots left.' : 'Restart to try the arc again.');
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
      const CX = 290, CY = 182, RING = 108, MU = 2360000;
      let moon, flying, attempts, score, overGame, won, aimAng, aimSpd, keys = {}, trail = [], dragging = false, dragP = null, msg = '', msgT = 0;
      function moonStart() {
        const a = -2.25;
        return { x: CX + Math.cos(a) * 178, y: CY + Math.sin(a) * 178, vx: 0, vy: 0, prevAng: Math.atan2(Math.sin(a), Math.cos(a)), swept: 0, hold: 0, t: 0 };
      }
      function resetMoon() { moon = moonStart(); flying = false; trail = []; aimAng = 0.5; aimSpd = Math.sqrt(MU / RING); }
      function reset() {
        attempts = 3; score = 0; overGame = false; won = false; keys = {}; msg = ''; msgT = 0;
        resetMoon(); hud();
      }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Moons <b>' + attempts + '</b></span>' + (overGame ? '<span class="font-bold">' + (won ? 'You win!' : 'Game over') + '</span>' : '') }));
      }
      reset();
      function endAttempt(ok, why) {
        flying = false; msg = why; msgT = 1.8;
        if (ok) { won = true; overGame = true; score += 150; }
        attempts--;
        if (!ok && attempts <= 0) overGame = true;
        hud();
        if (!overGame) resetMoon();
      }
      function launch(ang, spd) {
        if (flying || overGame || attempts <= 0) return;
        // Small dead-center error keeps it a game: no auto-fail, gravity does the work.
        moon.vx = Math.cos(ang) * spd; moon.vy = Math.sin(ang) * spd;
        moon.prevAng = Math.atan2(moon.y - CY, moon.x - CX);
        flying = true;
      }
      const onDown = (e) => {
        if (flying || overGame) return;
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
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (!down) return;
          if (key === ' ') { if (!flying) launch(aimAng, aimSpd); }
        },
        step(dt) {
          if (msgT > 0) msgT -= dt;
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
          const d = Math.hypot(moon.x - CX, moon.y - CY);
          const ang = Math.atan2(moon.y - CY, moon.x - CX);
          let da = ang - moon.prevAng;
          while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI;
          moon.prevAng = ang;
          if (Math.abs(d - RING) < 17) { moon.hold += dt; moon.swept += Math.abs(da); } else moon.hold = Math.max(0, moon.hold - dt * 0.5);
          const circ = Math.abs(aimSpd - Math.sqrt(MU / RING));
          if (moon.hold > 1.1 && moon.swept > 1.9) { score += Math.max(60, 180 - Math.round(circ)); endAttempt(true, 'Orbit linked!'); return; }
          if (d < 46) { endAttempt(false, 'Crashed into the planet'); return; }
          if (d > 520 || moon.t > 26) { endAttempt(false, d > 520 ? 'Drifted away' : 'Out of time'); }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = document.documentElement.classList.contains('dark') ? '#020617' : '#e0f2fe'; c.fillRect(0, 0, W, H);
          c.fillStyle = P.faint;
          for (let i = 0; i < 40; i++) c.fillRect((i * 137) % W, (i * 89) % H, 2, 2);
          const vg = Math.sqrt(MU / RING);
          c.strokeStyle = P.ok; c.lineWidth = 2; c.setLineDash([8, 7]);
          circle(c, CX, CY, RING); c.stroke(); c.setLineDash([]);
          c.strokeStyle = P.ok; c.globalAlpha = 0.35; circle(c, CX, CY, RING - 17); c.stroke(); circle(c, CX, CY, RING + 17); c.stroke(); c.globalAlpha = 1; c.lineWidth = 1;
          const pg = c.createRadialGradient(CX - 12, CY - 14, 6, CX, CY, 42);
          pg.addColorStop(0, P.sky); pg.addColorStop(1, P.indigo);
          c.fillStyle = pg; circle(c, CX, CY, 38); c.fill();
          c.fillStyle = P.grid; circle(c, CX - 12, CY - 8, 6); c.fill(); circle(c, CX + 14, CY + 10, 8); c.fill(); circle(c, CX + 4, CY - 18, 4); c.fill();
          if (trail.length > 1) {
            c.strokeStyle = P.amber; c.beginPath();
            trail.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.stroke();
          }
          c.fillStyle = '#e2e8f0'; circle(c, moon.x, moon.y, 11); c.fill();
          c.fillStyle = P.muted; circle(c, moon.x - 3, moon.y - 2, 3); c.fill(); circle(c, moon.x + 4, moon.y + 3, 2); c.fill();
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
          hint(c, P, '←→ aim · ↑↓ speed · Space launch — or drag back from the moon and release', W);
          if (overGame) over(c, W, H, won ? 'Orbit linked!' : 'Out of moons', won ? 'A stable ring at last.' : 'Restart and bend the shot into the ring.');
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
      let supports, blocks, cuts, score, overGame, won, fallen, sawX, settleT, keys = {};
      function sup(x, y, w, h) { return { x: x, y: y, w: w, h: h, alive: true, flash: 0 }; }
      function blk(x, y, w, h, color, gold) {
        return { x: x, y: y, w: w, h: h, color: color, gold: !!gold, vx: 0, vy: 0, angle: 0, va: 0,
          oy: y, falling: false, counted: false, settled: false };
      }
      function reset() {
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
        cuts = 6; score = 0; overGame = false; won = false; fallen = 0; sawX = 258; settleT = 0; keys = {};
        hud();
      }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Cuts <b>' + cuts + '</b> · Fallen <b>' + fallen + '</b></span>' +
            (overGame ? '<span class="font-bold">' + (won ? 'You win!' : 'Game over') + '</span>' : '') }));
      }
      reset();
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
        if (best) { best.alive = false; best.flash = 0.3; cuts--; hud(); }
      }
      let pointerDown = false;
      const onDown = (e) => { pointerDown = true; const p = api.pointerPos(e, v.canvas, W, H); sawX = p.x; cutAt(p.x, p.y); };
      const onMove = (e) => { const p = api.pointerPos(e, v.canvas, W, H); sawX = p.x; if (pointerDown) cutAt(p.x, p.y); };
      const onUp = () => { pointerDown = false; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      return {
        onKey(key, down) {
          const k = keyName(key); keys[k] = down; keys[key] = down;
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
                    b.falling = false; b.settled = false; b.vy = 0; b.vx = 0;
                    b.angle *= 0.35; b.va = 0;
                    if (Math.abs(b.y - b.oy) > 3) b.settled = true;
                  }
                }
                const moved = b.y - b.oy;
                if (!b.counted && (moved > 18 || Math.abs(b.angle) > 0.3)) {
                  b.counted = true; fallen++; score += 25;
                  if (b.gold && b.y + b.h >= GY - 2) score += 175;
                  hud();
                }
              }
            }
          }
          if (blocks[2].gold && blocks[2].y + blocks[2].h >= GY - 2 && blocks[2].counted) {
            won = true; overGame = true; score += cuts * 20; hud(); return;
          }
          if (cuts <= 0 && !anyFalling) {
            settleT += dt;
            if (settleT > 1.2) { overGame = true; hud(); }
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
            c.save(); c.translate(b.x + b.w / 2, b.y + b.h / 2); c.rotate(b.angle);
            c.fillStyle = b.gold ? P.amber : b.color;
            rr(c, -b.w / 2, -b.h / 2, b.w, b.h, 3); c.fill();
            c.fillStyle = 'rgba(0,0,0,0.22)';
            c.fillRect(-b.w / 2 + 4, 0, b.w - 8, 2);
            if (b.gold) { c.fillStyle = '#78350f'; c.font = 'bold 13px system-ui'; c.textAlign = 'center'; c.fillText('★', 0, 5); c.textAlign = 'left'; }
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
          hint(c, P, 'Click or drag across a dashed post to cut it · ←→ move saw, Space cut', W);
          if (overGame) over(c, W, H, won ? 'Gold down!' : 'Out of cuts', won ? 'The prize hit the dirt. Restart for a new tower.' : 'Restart and cut smarter.');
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
      const walls = [
        { x: 24, y: 24, w: 512, h: 14 }, { x: 24, y: 322, w: 512, h: 14 },
        { x: 24, y: 24, w: 14, h: 312 }, { x: 522, y: 24, w: 14, h: 312 },
        { x: 24, y: 110, w: 336, h: 14 },
        { x: 38, y: 185, w: 362, h: 14 },
        { x: 24, y: 260, w: 358, h: 14 },
        { x: 300, y: 38, w: 14, h: 46 },
        { x: 320, y: 138, w: 14, h: 22 },
        { x: 170, y: 199, w: 14, h: 30 },
        { x: 430, y: 199, w: 14, h: 30 }
      ];
      // fix middle wall: spans from x=200 to right edge, gap on the left
      walls[5] = { x: 200, y: 185, w: 336, h: 14 };
      let ball, score, overGame, won, elapsed, bumps, keys = {}, tiltPtr = null;
      const goal = { x: 492, y: 296, r: 20 };
      function reset() {
        ball = { x: 62, y: 62, vx: 0, vy: 0, r: 10 };
        score = 0; overGame = false; won = false; elapsed = 0; bumps = 0; keys = {}; tiltPtr = null;
        hud();
      }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Time <b>' + elapsed.toFixed(1) + 's</b> · Bumps <b>' + bumps + '</b></span>' +
            (overGame ? '<span class="font-bold">' + (won ? 'You win!' : 'Game over') + '</span>' : '') }));
      }
      reset();
      function collide() {
        for (const w of walls) {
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
            if (Math.abs(vn) > 90) bumps++;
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
        onKey(key, down) { const k = keyName(key); keys[k] = down; keys[key] = down; },
        step(dt) {
          if (overGame) return;
          elapsed += dt;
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
          if (Math.hypot(ball.x - goal.x, ball.y - goal.y) < goal.r) {
            won = true; overGame = true;
            score = Math.max(120, Math.round(950 - elapsed * 11 - bumps * 3));
            hud();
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
          c.fillStyle = P.panel;
          walls.forEach(w => { rr(c, w.x, w.y, w.w, w.h, 4); c.fill(); });
          c.strokeStyle = P.line;
          walls.forEach(w => { rr(c, w.x, w.y, w.w, w.h, 4); c.stroke(); });
          const mg = c.createRadialGradient(ball.x - 3, ball.y - 4, 2, ball.x, ball.y, ball.r);
          mg.addColorStop(0, '#fff'); mg.addColorStop(0.4, P.rose); mg.addColorStop(1, P.bad);
          c.fillStyle = mg; circle(c, ball.x, ball.y, ball.r); c.fill();
          if (tiltPtr && !overGame) {
            c.strokeStyle = P.amber; c.setLineDash([4, 4]); c.beginPath();
            c.moveTo(ball.x, ball.y); c.lineTo(tiltPtr.x, tiltPtr.y); c.stroke(); c.setLineDash([]);
          }
          hint(c, P, 'Arrows or WASD tilt the world — or hold the pointer toward a wall to roll that way', W);
          if (overGame && won) over(c, W, H, 'Goal!', 'Rolled home in ' + elapsed.toFixed(1) + 's with ' + bumps + ' bumps.');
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
      let theta, omega, phase, ball, pball, balls, hits, score, overGame, won, target, msg, msgT, keys = {};
      function newTarget() { target = { x: 392 + Math.random() * 44, y: 292, down: false, rot: 0, vx: 0 }; }
      function swingReset() {
        theta = -0.92; omega = 0; phase = 'swing'; pball = null;
      }
      function reset() {
        balls = 5; hits = 0; score = 0; overGame = false; won = false; msg = ''; msgT = 0; keys = {};
        ball = null; newTarget(); swingReset(); hud();
      }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Balls <b>' + balls + '</b> · Hits <b>' + hits + '</b></span>' +
            (overGame ? '<span class="font-bold">' + (hits >= 2 ? 'You win!' : hits + ' hit' + (hits === 1 ? '' : 's')) + '</span>' : '') }));
      }
      reset();
      function ballPos() { return { x: PIV.x + Math.sin(theta) * LEN, y: PIV.y + Math.cos(theta) * LEN }; }
      function release() {
        if (overGame || phase !== 'swing') return;
        const p = ballPos();
        ball = { x: p.x, y: p.y, vx: Math.cos(theta) * omega * LEN, vy: -Math.sin(theta) * omega * LEN, r: 11 };
        phase = 'fly'; balls--; hud();
      }
      const onDown = () => release();
      v.canvas.addEventListener('pointerdown', onDown);
      return {
        onKey(key, down) {
          const k = keyName(key); keys[k] = down;
          if (down && key === ' ') release();
        },
        step(dt) {
          if (msgT > 0) msgT -= dt;
          if (overGame) return;
          if (phase === 'swing') {
            const sub = 3;
            for (let i = 0; i < sub; i++) {
              omega += -(920 / LEN) * Math.sin(theta) * dt / sub;
              omega *= Math.exp(-0.02 * dt / sub);
              theta += omega * dt / sub;
            }
          } else if (phase === 'fly' && ball) {
            ball.vy += 920 * dt; ball.x += ball.vx * dt; ball.y += ball.vy * dt;
            const ty = target.y - 14;
            if (!target.down && Math.hypot(ball.x - target.x, ball.y - ty) < 30) {
              target.down = true; target.vx = ball.vx * 0.35; hits++;
              score += 100 + balls * 15; msg = 'Bullseye smashed!'; msgT = 1.8;
              ball.vx *= -0.25; ball.vy = -Math.abs(ball.vy) * 0.2;
              hud();
            }
            if (ball.y > 322) {
              ball.y = 322;
              if (Math.abs(ball.vy) > 140) { ball.vy = -ball.vy * 0.38; ball.vx *= 0.7; }
              else {
                // shot spent
                phase = 'spent'; pball = { x: ball.x, y: ball.y };
                if (!target.down) { msg = 'Missed it'; msgT = 1.2; }
                ball = null;
                setTimeout(() => {
                  if (overGame) return;
                  if (target.down) newTarget();
                  if (balls <= 0) { won = hits >= 2; overGame = true; hud(); }
                  else swingReset();
                }, 650);
              }
            }
            if (ball.x < -30 || ball.x > W + 30) {
              phase = 'spent'; ball = null;
              if (!target.down) { msg = 'Missed it'; msgT = 1.2; }
              setTimeout(() => {
                if (overGame) return;
                if (target.down) newTarget();
                if (balls <= 0) { won = hits >= 2; overGame = true; hud(); }
                else swingReset();
              }, 650);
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
          if (phase === 'swing') {
            const p = ballPos();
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
          hint(c, P, 'Space or click to release at just the right moment', W);
          if (overGame) over(c, W, H, won ? 'You win!' : 'Out of balls', won ? hits + ' targets smashed. Restart for a fresh frame.' : 'Restart and time the bottom of the swing.');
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
      let sub, buoy, band, bandV, bubbles, score, timeLeft, overGame, holdT, keys = {}, ptr = null, spawnT = 0;
      function reset() {
        sub = { x: 150, y: 200, vx: 0, vy: 0, r: 15 };
        buoy = 0.54; band = 190; bandV = 26; bubbles = [];
        score = 0; timeLeft = 45; overGame = false; holdT = 0; keys = {}; ptr = null; spawnT = 0;
        hud();
      }
      function hud() {
        api.setHud(api.hudLine({ score: Math.floor(score), best: api.saveBest(Math.floor(score)),
          extra: '<span>Time <b>' + Math.ceil(timeLeft) + 's</b> · Lift <b>' + Math.round(buoy * 100) + '%</b></span>' +
            (overGame ? '<span class="font-bold">Time up</span>' : '') }));
      }
      reset();
      const onDown = (e) => { ptr = api.pointerPos(e, v.canvas, W, H); };
      const onMove = (e) => { if (ptr || e.buttons) ptr = api.pointerPos(e, v.canvas, W, H); };
      const onUp = () => { ptr = null; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      return {
        onKey(key, down) { const k = keyName(key); keys[k] = down; keys[key] = down; },
        step(dt) {
          if (overGame) return;
          timeLeft -= dt;
          if (timeLeft <= 0) { overGame = true; hud(); return; }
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
          sub.x = clamp(sub.x + sub.vx * dt, 40, W - 40);
          sub.y += sub.vy * dt;
          if (sub.y < 66) { sub.y = 66; sub.vy = Math.abs(sub.vy) * 0.3; }
          if (sub.y > 322) { sub.y = 322; sub.vy = -Math.abs(sub.vy) * 0.3; }
          if (Math.abs(sub.y - band) < 24) {
            holdT += dt; score += dt * 26;
          } else holdT = Math.max(0, holdT - dt);
          spawnT -= dt;
          if (spawnT <= 0) { spawnT = 0.7 + Math.random() * 0.8; bubbles.push({ x: 30 + Math.random() * (W - 60), y: 340, r: 5 + Math.random() * 6, ph: Math.random() * 6 }); }
          for (let i = bubbles.length - 1; i >= 0; i--) {
            const b = bubbles[i];
            b.y -= (34 + b.r * 5) * dt; b.x += Math.sin(b.y * 0.05 + b.ph) * 22 * dt;
            if (Math.hypot(b.x - sub.x, b.y - sub.y) < b.r + 16) {
              score += 15; bubbles.splice(i, 1); hud(); continue;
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
          c.fillStyle = P.amber; rr(c, -26, -11, 52, 22, 11); c.fill();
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
          hint(c, P, 'Hold ↑/Space to pump lift, ↓ to vent — hover in the green band, pop bubbles', W);
          if (overGame) over(c, W, H, 'Time up', 'Score ' + Math.floor(score) + '. Restart to dive again.');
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
      let angle, power, shots, level, score, overGame, won, blocks, rock, armT, keys = {}, msg, msgT;
      const BW = 34, BH = 24;
      function buildWall(lv) {
        blocks = [];
        const cols = Math.min(4, 2 + lv), rows = Math.min(6, 3 + lv);
        const wx = 400 - (cols - 3) * 8;
        for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
          const hp = (r === 3 && c === 1 && lv >= 2) ? 2 : 1;
          blocks.push({ x: wx + c * (BW + 2), y: GY - (rows - r) * (BH + 2), w: BW, h: BH, hp: hp, maxhp: hp });
        }
        // crown flag block position for flavor
        blocks.push({ x: wx + (cols - 1) * (BW + 2), y: GY - (rows + 1) * (BH + 2) + 6, w: BW, h: BH, hp: 1, maxhp: 1, flag: true });
      }
      function reset() {
        angle = 52; power = 380; shots = 6; level = 1; score = 0; overGame = false; won = false;
        rock = null; armT = 0; keys = {}; msg = ''; msgT = 0;
        buildWall(1); hud();
      }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Level <b>' + level + '</b> · Rocks <b>' + shots + '</b></span>' +
            (overGame ? '<span class="font-bold">' + (level >= 3 ? 'You win!' : 'Siege over') + '</span>' : '') }));
      }
      reset();
      function launchPos() {
        const a = angle * Math.PI / 180, px = 92, py = GY - 46;
        return { x: px + Math.cos(a) * 52, y: py - Math.sin(a) * 52, px: px, py: py, a: a };
      }
      function fire() {
        if (overGame || rock || shots <= 0) return;
        const L = launchPos();
        rock = { x: L.x, y: L.y, vx: Math.cos(L.a) * power, vy: -Math.sin(L.a) * power, r: 10 };
        shots--; armT = 0.22; hud();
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
      const onDown = (e) => { onMove(e); fire(); };
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerdown', onDown);
      return {
        onKey(key, down) { const k = keyName(key); keys[k] = down; keys[key] = down; },
        step(dt) {
          if (msgT > 0) msgT -= dt;
          if (armT > 0) armT -= dt;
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
            rock.x += rock.vx * dt / sub; rock.y += rock.vy * dt / sub;
            for (let j = blocks.length - 1; j >= 0; j--) {
              const b = blocks[j];
              if (rock.x > b.x - rock.r && rock.x < b.x + b.w + rock.r && rock.y > b.y - rock.r && rock.y < b.y + b.h + rock.r) {
                b.hp--; score += 20;
                if (b.hp <= 0) { blocks.splice(j, 1); score += 30; if (b.flag) score += 60; }
                msg = 'Crash!'; msgT = 0.9; rock = null; hud(); break;
              }
            }
            if (rock && (rock.y > GY - 6 || rock.x > W + 24)) {
              msg = 'Into the dirt'; msgT = 0.9; rock = null;
            }
          }
          if (!rock) {
            if (blocks.length === 0) {
              score += 200 + shots * 25;
              if (level >= 3) { won = true; overGame = true; }
              else { level++; shots = 6; buildWall(level); msg = 'Level ' + level; msgT = 1.5; }
              hud();
            } else if (shots <= 0) { overGame = true; hud(); }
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
              vy += 660 * t; x += vx * t; y += vy * t;
              if (y > GY) break;
              circle(c, x, y, 2.5); c.fill();
            }
          }
          // castle
          blocks.forEach(b => {
            c.fillStyle = document.documentElement.classList.contains('dark') ? '#64748b' : '#94a3b8';
            rr(c, b.x, b.y, b.w, b.h, 3); c.fill();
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
          hint(c, P, '←→ arm angle · ↑↓ power · Space loose · pointer aims, click fires', W);
          if (overGame) over(c, W, H, won ? 'Castle fallen!' : 'Siege over', won ? 'Three walls rubble. Restart for a new siege.' : 'Restart and flatten level ' + level + '.');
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
      const plats = [
        { x: -40, w: 420, y: 288 }, { x: 470, w: 330, y: 252 }, { x: 900, w: 300, y: 292 },
        { x: 1290, w: 340, y: 244 }, { x: 1730, w: 300, y: 288 }, { x: 2130, w: 520, y: 258 }
      ];
      const anchors = [
        { x: 430, y: 96 }, { x: 850, y: 76 }, { x: 1230, y: 100 }, { x: 1660, y: 80 }, { x: 2060, y: 98 }
      ];
      let hero, grapple, lives, score, overGame, won, camX, keys = {}, flagsHit, respawn;
      function reset() {
        hero = { x: 60, y: 250, vx: 0, vy: 0, w: 26, h: 32, grounded: false };
        grapple = null; lives = 3; score = 0; overGame = false; won = false;
        camX = 0; keys = {}; flagsHit = {}; respawn = { x: 60, y: 250 };
        hud();
      }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Lives <b>' + lives + '</b> · ' + Math.round(clamp(hero.x / COURSE, 0, 1) * 100) + '%</span>' +
            (overGame ? '<span class="font-bold">' + (won ? 'You win!' : 'Game over') + '</span>' : '') }));
      }
      reset();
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
        if (best) grapple = { ax: best.x, ay: best.y, len: Math.max(45, bd) };
      }
      const onDown = (e) => { e.preventDefault(); tryAttach(); };
      v.canvas.addEventListener('pointerdown', onDown);
      let spaceHeld = false;
      return {
        onKey(key, down) {
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (key === ' ' && down && !spaceHeld) {
            spaceHeld = true;
            if (hero.grounded) { hero.vy = -560; hero.grounded = false; if (grapple) grapple = null; }
            else tryAttach();
          }
          if (!down && key === ' ') spaceHeld = false;
          if (down && (k === 'e' || k === 'f')) tryAttach();
        },
        step(dt) {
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
          if (hero.y > 420) {
            lives--; grapple = null;
            if (lives <= 0) { overGame = true; hud(); return; }
            hero.x = respawn.x; hero.y = respawn.y; hero.vx = 120; hero.vy = 0;
            hud(); return;
          }
          if (hero.x >= COURSE - 60) {
            won = true; overGame = true; score += 300 + lives * 100; hud(); return;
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
          c.fillStyle = P.rose; rr(c, sx - 13, hero.y - 14, 26, 30, 8); c.fill();
          c.fillStyle = '#fcd9b8'; circle(c, sx, hero.y - 20, 8); c.fill();
          c.fillStyle = P.ink; c.fillRect(sx - 8, hero.y - 28, 16, 5);
          c.fillStyle = P.sky; c.beginPath();
          c.moveTo(sx - 10, hero.y - 8); c.lineTo(sx - 24 - Math.abs(hero.vx) * 0.03, hero.y + 6); c.lineTo(sx - 8, hero.y + 12); c.closePath(); c.fill();
          hint(c, P, '←→ run · Space jump, then Space again mid-air to grapple & release', W);
          if (overGame) over(c, W, H, won ? 'Course cleared!' : 'Down you go', won ? 'Swinger supreme.' : 'Restart and mind the lava.');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
      };
    }
  });
  // ------------------------------- AVALANCHE -------------------------------
  ARCADE.register('avalanche', {
    name: 'Avalanche', icon: '⛄', desc: 'Roll down smashing snowmen',
    init(api) {
      const W = 520, H = 360, FINISH = 4200;
      const v = api.makeCanvas(W, H);
      let ball, items, score, lives, overGame, won, started, keys = {}, invuln, smashed, sparkles;
      function reset() {
        ball = { x: W / 2, y: 60, vx: 0, speed: 130, r: 14 };
        items = [];
        let y = 320;
        while (y < FINISH - 120) {
          const tree = Math.random() < 0.45;
          items.push({ x: 44 + Math.random() * (W - 88), y: y, type: tree ? 'tree' : 'snow', done: false, seed: Math.random() * 6 });
          if (Math.random() < 0.4) items.push({ x: 44 + Math.random() * (W - 88), y: y + 50 + Math.random() * 40, type: Math.random() < 0.5 ? 'tree' : 'snow', done: false, seed: Math.random() * 6 });
          y += 170 + Math.random() * 130;
        }
        score = 0; lives = 3; overGame = false; won = false; started = false; keys = {}; invuln = 0; smashed = 0; sparkles = [];
        hud();
      }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Lives <b>' + lives + '</b> · Snowmen <b>' + smashed + '</b> · ' + Math.round(clamp(ball.y / FINISH, 0, 1) * 100) + '%</span>' +
            (overGame ? '<span class="font-bold">' + (won ? 'You win!' : 'Game over') + '</span>' : '') }));
      }
      reset();
      const onDown = (e) => {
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
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (key === ' ' && down && !spaceHeld) { spaceHeld = true; if (!started && !overGame) { started = true; hud(); } }
          if (!down && key === ' ') spaceHeld = false;
        },
        step(dt) {
          if (overGame || !started) return;
          if (invuln > 0) invuln -= dt;
          ball.speed = clamp(ball.speed + 26 * dt, 130, 430);
          if (keys.ArrowLeft || keys.a) ball.vx -= 1150 * dt;
          if (keys.ArrowRight || keys.d) ball.vx += 1150 * dt;
          ball.vx *= Math.exp(-2.4 * dt);
          ball.vx = clamp(ball.vx, -430, 430);
          ball.x = clamp(ball.x + ball.vx * dt, ball.r + 4, W - ball.r - 4);
          ball.y += ball.speed * dt;
          sparkles.forEach(s => { s.y -= 120 * dt; s.life -= dt; });
          sparkles = sparkles.filter(s => s.life > 0);
          for (const it of items) {
            if (it.done || Math.abs(it.y - ball.y) > 60) continue;
            const d = Math.hypot(ball.x - it.x, ball.y - it.y);
            if (it.type === 'snow' && d < ball.r + 17) {
              it.done = true; smashed++; score += 50;
              ball.r = clamp(ball.r + 2.2, 14, 27);
              for (let i = 0; i < 6; i++) sparkles.push({ x: it.x + (Math.random() - 0.5) * 24, y: it.y + (Math.random() - 0.5) * 24, life: 0.45 });
              hud();
            } else if (it.type === 'tree' && d < ball.r + 15 && invuln <= 0) {
              it.done = true; lives--; invuln = 1.1;
              ball.speed *= 0.45; ball.r = clamp(ball.r - 4, 11, 27);
              score = Math.max(0, score - 25);
              hud();
              if (lives <= 0) { overGame = true; hud(); return; }
            }
          }
          score = Math.max(score, Math.floor(ball.y / 8) + smashed * 50);
          if (ball.y >= FINISH) { won = true; overGame = true; score += lives * 120; hud(); }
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
          c.fillText('FINISH', W / 2 - 22, FINISH - camY - 14);
          c.globalAlpha = 0.9; c.fillStyle = P.ok; c.fillRect(14, FINISH - camY - 8, W - 28, 6); c.globalAlpha = 1;
          items.forEach(it => {
            const sy = it.y - camY;
            if (sy < -60 || sy > H + 60 || it.done) return;
            if (it.type === 'tree') {
              c.fillStyle = '#92400e'; c.fillRect(it.x - 3, sy + 8, 6, 12);
              c.fillStyle = document.documentElement.classList.contains('dark') ? '#166534' : '#15803d';
              c.beginPath(); c.moveTo(it.x, sy - 30); c.lineTo(it.x - 17, sy + 2); c.lineTo(it.x + 17, sy + 2); c.closePath(); c.fill();
              c.beginPath(); c.moveTo(it.x, sy - 14); c.lineTo(it.x - 21, sy + 16); c.lineTo(it.x + 21, sy + 16); c.closePath(); c.fill();
            } else {
              c.fillStyle = document.documentElement.classList.contains('dark') ? '#cbd5e1' : '#f1f5f9';
              circle(c, it.x, sy + 8, 13); c.fill(); circle(c, it.x, sy - 10, 9); c.fill();
              c.fillStyle = P.ink; circle(c, it.x - 3, sy - 12, 1.6); c.fill(); circle(c, it.x + 3, sy - 12, 1.6); c.fill();
              c.fillStyle = '#f97316'; c.beginPath(); c.moveTo(it.x, sy - 9); c.lineTo(it.x + 9, sy - 7); c.lineTo(it.x, sy - 5); c.closePath(); c.fill();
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
          hint(c, P, '←→ / WASD steer · smash snowmen to grow · dodge the pines', W);
          if (overGame) over(c, W, H, won ? 'Bottom reached!' : 'Buried!', won ? 'A clean run to the valley floor.' : 'Restart and pick a softer line.');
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
      let level, angle, omega, weights, inv, selected, cursorD, score, overGame, won, holdT, timeLeft, keys = {}, msg, msgT;
      const LEVELS = [
        { crateMass: 6, crateDist: -125, time: 75 },
        { crateMass: 8, crateDist: -125, time: 75 },
        { crateMass: 9, crateDist: 118, time: 90 }
      ];
      function crateTorque() { const L = LEVELS[level - 1]; return L.crateMass * L.crateDist; }
      function playerTorque() { return weights.reduce((s, w) => s + w.mass * w.dist, 0); }
      function totalTorque() { return crateTorque() + playerTorque(); }
      function loadLevel(lv) {
        level = lv; angle = -0.14; omega = 0; weights = [];
        inv = { 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 };
        selected = 4; cursorD = 110; holdT = 0; timeLeft = LEVELS[lv - 1].time;
        hud();
      }
      function reset() { score = 0; overGame = false; won = false; keys = {}; msg = ''; msgT = 0; loadLevel(1); }
      function hud() {
        const tq = Math.round(totalTorque());
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Level <b>' + level + '</b> · Torque <b>' + (tq > 0 ? '+' : '') + tq + '</b> · ' + Math.ceil(timeLeft) + 's</span>' +
            (overGame ? '<span class="font-bold">' + (won ? 'You win!' : 'Out of time') + '</span>' : '') }));
      }
      reset();
      function place(dist) {
        if (overGame || inv[selected] <= 0) return;
        dist = clamp(Math.round(dist / 4) * 4, -165, 165);
        weights.push({ dist: dist, mass: selected });
        inv[selected]--; hud();
      }
      function removeNear(dist) {
        let bi = -1, bd = 26;
        weights.forEach((w, i) => { const d = Math.abs(w.dist - dist); if (d < bd) { bd = d; bi = i; } });
        if (bi >= 0) { inv[weights[bi].mass]++; weights.splice(bi, 1); hud(); return true; }
        return false;
      }
      function beamPointToDist(px, py) {
        const vx = px - PIV.x, vy = py - PIV.y;
        return vx * Math.cos(angle) + vy * Math.sin(angle);
      }
      const onDown = (e) => {
        if (overGame) return;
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
          const k = keyName(key); keys[k] = down; keys[key] = down;
          if (!down) return;
          if (k >= '1' && k <= '5') { const m = parseInt(k, 10); if (inv[m] > 0) { selected = m; hud(); } }
          if (key === ' ') place(cursorD);
          if (k === 'x' || key === 'Backspace') removeNear(cursorD);
        },
        step(dt) {
          if (msgT > 0) msgT -= dt;
          if (overGame) return;
          timeLeft -= dt;
          if (timeLeft <= 0) { overGame = true; hud(); return; }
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
          inertia += LEVELS[level - 1].crateMass * LEVELS[level - 1].crateDist * LEVELS[level - 1].crateDist * 0.22;
          const alpha = clamp(tq * 0.0042, -1.5, 1.5) - omega * 1.9 - angle * 2.2; // slight self-centering at the pivot
          omega += alpha * dt; angle += omega * dt;
          const LIM = 0.36;
          if (angle > LIM) { angle = LIM; omega = Math.min(0, omega); }
          if (angle < -LIM) { angle = -LIM; omega = Math.max(0, omega); }
          const balanced = Math.abs(tq) < 48 && Math.abs(angle) < 0.075 && Math.abs(omega) < 0.12;
          if (balanced) {
            holdT += dt;
            if (holdT >= 1.5) {
              score += 130 + Math.round(timeLeft) * 2 + Object.values(inv).reduce((a, b) => a + b, 0) * 6;
              if (level >= 3) { won = true; overGame = true; hud(); return; }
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
          const L = LEVELS[level - 1];
          c.save(); c.translate(PIV.x, PIV.y); c.rotate(angle);
          c.fillStyle = '#92400e'; rr(c, -185, -7, 370, 14, 5); c.fill();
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
            c.fillText('Balancing… ' + Math.round(holdT / 1.5 * 100) + '%', 230, 46);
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
          hint(c, P, '←→ slide cursor · 1–5 pick weight · Space place · X remove — click the beam too', W);
          if (overGame) over(c, W, H, won ? 'Perfectly balanced!' : 'Out of time', won ? 'Three beams, three balances.' : 'Restart and chase the level beam.');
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
      let p, fuel, lives, score, overGame, won, rings, pickups, rocks, keys = {}, ptr = null, camX, elapsed, hurtT;
      function reset() {
        p = { x: 70, y: 200, vx: 0, vy: 0, r: 13 };
        fuel = 100; lives = 3; score = 0; overGame = false; won = false;
        keys = {}; ptr = null; camX = 0; elapsed = 0; hurtT = 0;
        rings = [];
        for (let i = 0; i < 9; i++) {
          rings.push({ x: 300 + i * 290, y: 95 + ((i * 67) % 165), r: 30, got: false });
        }
        pickups = [];
        for (let i = 0; i < 8; i++) pickups.push({ x: 440 + i * 320, y: 90 + ((i * 83 + 40) % 180), got: false });
        rocks = [];
        for (let i = 0; i < 7; i++) rocks.push({ x: 580 + i * 340, y: 80 + ((i * 97 + 30) % 200), r: 17 });
        hud();
      }
      function hud() {
        const got = rings.filter(r => r.got).length;
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score),
          extra: '<span>Fuel <b>' + Math.max(0, Math.round(fuel)) + '%</b> · Rings <b>' + got + '/' + rings.length + '</b> · Lives <b>' + lives + '</b></span>' +
            (overGame ? '<span class="font-bold">' + (won ? 'You win!' : 'Game over') + '</span>' : '') }));
      }
      reset();
      function respawn() {
        const gotRings = rings.filter(r => r.got);
        const last = gotRings.length ? gotRings[gotRings.length - 1] : null;
        p.x = last ? last.x + 60 : 70; p.y = last ? last.y : 200;
        p.vx = 60; p.vy = 0; fuel = Math.max(fuel, 45);
      }
      const onDown = (e) => { ptr = api.pointerPos(e, v.canvas, W, H); };
      const onMove = (e) => { if (ptr || e.buttons) ptr = api.pointerPos(e, v.canvas, W, H); };
      const onUp = () => { ptr = null; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      return {
        onKey(key, down) { const k = keyName(key); keys[k] = down; keys[key] = down; },
        step(dt) {
          if (overGame) return;
          elapsed += dt;
          if (hurtT > 0) hurtT -= dt;
          const thrustKey = keys[' '] || keys.ArrowUp || keys.w;
          const thrust = thrustKey || (ptr && ptr.y < p.y - 10);
          if (thrust && fuel > 0) {
            p.vy -= 1750 * dt; fuel = Math.max(0, fuel - 30 * dt);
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
              lives--; hurtT = 1.2; hud();
              if (lives <= 0) { overGame = true; hud(); return; }
              respawn(); camX = clamp(p.x - 170, 0, COURSE - W); return;
            }
            p.y = H - 34; p.vy = -Math.abs(p.vy) * 0.25;
          }
          // rings: crossing the ring plane inside its mouth
          rings.forEach(rg => {
            if (rg.got) return;
            if (prevX < rg.x && p.x >= rg.x && Math.abs(p.y - rg.y) < rg.r) {
              rg.got = true; score += 100; hud();
            } else if (Math.hypot(p.x - rg.x, p.y - rg.y) < rg.r * 0.8) {
              // drifted through off-plane: still credit if centered
              rg.got = true; score += 100; hud();
            }
          });
          pickups.forEach(pk => {
            if (!pk.got && Math.hypot(p.x - pk.x, p.y - pk.y) < 30) {
              pk.got = true; fuel = clamp(fuel + 48, 0, 100); score += 25; hud();
            }
          });
          if (hurtT <= 0) {
            for (const rk of rocks) {
              if (Math.hypot(p.x - rk.x, p.y - rk.y) < p.r + rk.r) {
                lives--; hurtT = 1.4; p.vx = -220; p.vy = -160; hud();
                if (lives <= 0) { overGame = true; hud(); return; }
                break;
              }
            }
          }
          if (p.x >= COURSE - 80) {
            const allRings = rings.every(r => r.got);
            won = allRings; overGame = true;
            score += (allRings ? 300 : 0) + lives * 80 + Math.round(fuel);
            hud(); return;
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
            c.fillStyle = P.rose; rr(c, sx - 11, p.y - 16, 22, 26, 8); c.fill();
            c.fillStyle = '#fcd9b8'; circle(c, sx, p.y - 20, 8); c.fill();
            c.fillStyle = P.sky; c.fillRect(sx - 8, p.y - 29, 16, 6);
            c.fillStyle = P.muted; c.fillRect(sx - 14, p.y - 8, 5, 14); c.fillRect(sx + 9, p.y - 8, 5, 14);
            c.fillStyle = P.ink; c.fillRect(sx - 4, p.y + 8, 8, 7);
          }
          // fuel gauge
          c.fillStyle = P.panel; rr(c, 12, H - 44, 150, 14, 7); c.fill();
          c.fillStyle = fuel < 22 ? P.bad : P.sky; c.fillRect(15, H - 41, 144 * clamp(fuel / 100, 0, 1), 8);
          c.fillStyle = P.ink; c.font = 'bold 11px system-ui'; c.fillText('FUEL ' + Math.max(0, Math.round(fuel)) + '%', 170, H - 32);
          hint(c, P, 'Hold Space/↑ to thrust · ←→ steer · thread the rings, grab ⛽ cans', W);
          if (overGame) over(c, W, H, won ? 'All rings!' : 'Course over', won ? 'Clean flight, full tour.' : 'Restart and chase the rings — gentle landings only.');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });
})();
