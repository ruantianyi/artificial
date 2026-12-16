/* Anthocyan AI broad arcade pack: sports, racing, rhythm, timing, strategy-lite, casual.
   Requires games_arcade.js. 14 games: hoopshot, golfputt, bowlingpins, rhythmreel,
   stacktower, whackpro, pinballmini, racingslalom, fisherdrift, snowballduel,
   gardendefense, skydive, trainswitch, beehive. */
(function () {
  'use strict';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const dist = (x1, y1, x2, y2) => Math.hypot(x2 - x1, y2 - y1);
  function overlay(c, W, H, title, sub) {
    c.fillStyle = 'rgba(0,0,0,0.48)'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
    c.fillText(title, W / 2, H / 2 - 6);
    if (sub) { c.font = '14px system-ui'; c.fillText(sub, W / 2, H / 2 + 22); }
  }
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
  }

  // ------------------------------- HOOPSHOT -------------------------------
  ARCADE.register('hoopshot', {
    name: 'Hoop Shot', icon: '🏀', desc: 'Drag to arc shots, build a streak',
    init(api) {
      const W = 480, H = 360;
      const v = api.makeCanvas(W, H);
      const START = { x: 68, y: 302 };
      let ball, hoopX, angle, power, dragging, dragP, shots, score, streak, made, over, scoredThisShot;
      function resetShot() {
        ball = { x: START.x, y: START.y, vx: 0, vy: 0, flying: false, r: 12 };
        hoopX = Math.floor(rnd(330, 415)); scoredThisShot = false; dragging = false;
      }
      function reset() { score = 0; streak = 0; made = 0; shots = 0; over = false; angle = 55; power = 0.62; resetShot(); hud(); }
      function hud(extra) {
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>Shots <b>' + shots + '/10</b></span><span>Streak <b>' + streak + '</b></span><span>Made <b>' + made + '</b></span>' + (extra || (over ? '<span class="font-bold">Final — Restart for more</span>' : ''))
        }));
      }
      function launchVel() { const a = angle * Math.PI / 180, sp = 180 + power * 430; return { vx: Math.cos(a) * sp, vy: -Math.sin(a) * sp }; }
      function shoot() {
        if (over || ball.flying) return;
        const vel = launchVel(); ball.vx = vel.vx; ball.vy = vel.vy; ball.flying = true; dragging = false; hud();
      }
      function resolveShot() {
        shots++; ball.flying = false;
        if (!scoredThisShot) streak = 0;
        resetShot();
        if (shots >= 10) { over = true; }
        hud();
      }
      function onDown(e) {
        if (over) return;
        const p = api.pointerPos(e, v.canvas, W, H); dragging = true; dragP = p;
      }
      function onMove(e) {
        if (!dragging || ball.flying) return;
        const p = api.pointerPos(e, v.canvas, W, H); dragP = p;
        const dx = p.x - START.x, dy = START.y - p.y;
        if (Math.hypot(dx, dy) > 12) {
          angle = clamp(Math.atan2(dy, dx) * 180 / Math.PI, 8, 85);
          power = clamp(Math.hypot(dx, dy) / 260, 0.05, 1);
        }
      }
      function onUp(e) {
        if (!dragging) return; dragging = false;
        if (!ball.flying && !over && power > 0.12) shoot();
      }
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      reset();
      return {
        onKey(key, down) {
          if (!down || over) return;
          if (key === 'ArrowUp' || key === 'w') angle = clamp(angle + 2, 8, 85);
          else if (key === 'ArrowDown' || key === 's') angle = clamp(angle - 2, 8, 85);
          else if (key === 'ArrowRight' || key === 'd') power = clamp(power + 0.04, 0.05, 1);
          else if (key === 'ArrowLeft' || key === 'a') power = clamp(power - 0.04, 0.05, 1);
          else if (key === ' ') shoot();
        },
        step(dt) {
          if (over || !ball.flying) return;
          const rimY = 138, rimL = hoopX, rimR = hoopX + 46;
          for (let s = 0; s < 3; s++) {
            const h = dt / 3, prevY = ball.y;
            ball.vy += 980 * h; ball.x += ball.vx * h; ball.y += ball.vy * h;
            // backboard (vertical board right of rim)
            if (ball.x + ball.r > hoopX + 50 && ball.x < hoopX + 58 && ball.y > rimY - 42 && ball.y < rimY + 4 && ball.vx > 0) { ball.x = hoopX + 50 - ball.r; ball.vx *= -0.55; }
            // rim ends
            [rimL, rimR].forEach(rx => {
              if (dist(ball.x, ball.y, rx, rimY) < ball.r + 4) {
                const a = Math.atan2(ball.y - rimY, ball.x - rx);
                ball.vx = Math.abs(ball.vx) * 0.4 + Math.cos(a) * 60; ball.vy = Math.sin(a) * 80 - 30;
                ball.x += Math.cos(a) * 4; ball.y += Math.sin(a) * 4;
              }
            });
            // score: crossing rim plane downward inside rim
            if (!scoredThisShot && ball.vy > 40 && prevY < rimY && ball.y >= rimY && ball.x > rimL + 4 && ball.x < rimR - 4) {
              scoredThisShot = true; streak++; made++;
              score += 20 + streak * 10;
            }
            if (ball.y > H - ball.r - 2) { ball.y = H - ball.r - 2; ball.vy *= -0.45; ball.vx *= 0.7; if (Math.abs(ball.vy) < 60) { resolveShot(); return; } }
            if (ball.x > W + 30 || ball.x < -30) { resolveShot(); return; }
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.grid; c.fillRect(0, H - 16, W, 16);
          // trajectory preview
          if (!ball.flying && !over) {
            const vel = launchVel(); let px = START.x, py = START.y, pvx = vel.vx, pvy = vel.vy;
            c.fillStyle = P.accent;
            for (let i = 0; i < 26; i++) { const h = 0.045; pvy += 980 * h; px += pvx * h; py += pvy * h; if (i % 2 === 0) { c.beginPath(); c.arc(px, py, 2.4, 0, 7); c.fill(); } }
          }
          // hoop
          const rimY = 138;
          c.strokeStyle = P.muted; c.lineWidth = 4;
          c.beginPath(); c.moveTo(hoopX + 54, rimY - 44); c.lineTo(hoopX + 54, 60); c.stroke();
          c.fillStyle = P.panel; c.strokeStyle = P.line; c.lineWidth = 1;
          rr(c, hoopX + 42, rimY - 46, 14, 48, 3); c.fill(); c.stroke();
          c.strokeStyle = '#f97316'; c.lineWidth = 4;
          c.beginPath(); c.moveTo(hoopX, rimY); c.lineTo(hoopX + 46, rimY); c.stroke();
          c.strokeStyle = P.faint; c.lineWidth = 1.5;
          for (let i = 0; i <= 4; i++) { const x = hoopX + i * 11.5; c.beginPath(); c.moveTo(x, rimY); c.lineTo(hoopX + 23 + (i - 2) * 3, rimY + 18); c.stroke(); }
          // player + ball
          c.font = '24px system-ui'; c.textAlign = 'center';
          c.fillText('🧍', START.x, START.y + 34);
          c.fillStyle = P.accent;
          c.beginPath(); c.arc(ball.x, ball.y, ball.r, 0, 7); c.fill();
          c.strokeStyle = P.bg; c.lineWidth = 1.5;
          c.beginPath(); c.arc(ball.x, ball.y, ball.r, 0, 7); c.stroke();
          c.beginPath(); c.moveTo(ball.x - ball.r, ball.y); c.lineTo(ball.x + ball.r, ball.y); c.stroke();
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText('Angle ' + Math.round(angle) + '°  Power ' + Math.round(power * 100) + '%', 10, 20);
          c.fillStyle = P.muted; c.font = '11px system-ui';
          c.fillText('Drag from the player and release to shoot — or arrows + Space', 10, 36);
          if (over) overlay(c, W, H, 'Final: ' + score, made + ' of 10 made · best streak matters — Restart to play again');
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp); v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // ------------------------------- GOLFPUTT -------------------------------
  ARCADE.register('golfputt', {
    name: 'Mini Golf', icon: '⛳', desc: '6 holes — pull back to putt',
    init(api) {
      const W = 520, H = 360;
      const v = api.makeCanvas(W, H);
      const HOLES = [
        { tee: [60, 180], cup: [460, 180], par: 2, walls: [] },
        { tee: [60, 300], cup: [460, 70], par: 3, walls: [[240, 120, 18, 170]] },
        { tee: [60, 80], cup: [450, 280], par: 3, walls: [[180, 180, 180, 18], [360, 60, 18, 120]] },
        { tee: [80, 180], cup: [440, 180], par: 3, walls: [[200, 40, 110, 16], [200, 304, 110, 16], [250, 140, 16, 80]] },
        { tee: [470, 320], cup: [60, 60], par: 4, walls: [[150, 150, 18, 160], [320, 50, 180, 16], [320, 220, 16, 110]] },
        { tee: [60, 180], cup: [460, 180], par: 4, walls: [[160, 90, 16, 180], [260, 90, 16, 180], [340, 150, 90, 16], [340, 200, 16, 90]] }
      ];
      let holeIdx, ball, strokes, total, results, dragging, dragFrom, aimAng, aimPow, sinkT, over, keys = {};
      function reset() { holeIdx = 0; total = 0; results = []; over = false; loadHole(); }
      function loadHole() {
        const h = HOLES[holeIdx];
        ball = { x: h.tee[0], y: h.tee[1], vx: 0, vy: 0, r: 8, rolling: false };
        strokes = 0; sinkT = 0; dragging = false; aimAng = 0; aimPow = 0.4;
        hud();
      }
      function hud(extra) {
        const h = HOLES[Math.min(holeIdx, HOLES.length - 1)];
        api.setHud(api.hudLine({
          score: total, best: api.saveBest(total),
          extra: '<span>Hole <b>' + (holeIdx + 1) + '/6</b></span><span>Par <b>' + h.par + '</b></span><span>Strokes <b>' + strokes + '</b></span>' + (extra || (over ? '<span class="font-bold">Round complete</span>' : ''))
        }));
      }
      function putt(vx, vy) {
        if (over || ball.rolling || sinkT > 0) return;
        const sp = Math.hypot(vx, vy); if (sp < 25) return;
        const cl = Math.min(sp, 560) / sp;
        ball.vx = vx * cl; ball.vy = vy * cl; ball.rolling = true; strokes++; hud();
      }
      function onDown(e) {
        if (over || ball.rolling || sinkT > 0) return;
        dragging = true; dragFrom = api.pointerPos(e, v.canvas, W, H);
      }
      function onMove(e) { if (dragging) dragFrom._cur = api.pointerPos(e, v.canvas, W, H); }
      function onUp(e) {
        if (!dragging) return; dragging = false;
        const p = api.pointerPos(e, v.canvas, W, H);
        // pull-back: putt opposite the drag, like a slingshot
        putt((dragFrom.x - p.x) * 3.2, (dragFrom.y - p.y) * 3.2);
      }
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      function hitWalls() {
        const rects = HOLES[holeIdx].walls.concat([[8, 8, W - 16, 10], [8, H - 18, W - 16, 10], [8, 8, 10, H - 16], [W - 18, 8, 10, H - 16]]);
        rects.forEach(r => {
          const nx = clamp(ball.x, r[0], r[0] + r[2]), ny = clamp(ball.y, r[1], r[1] + r[3]);
          const dx = ball.x - nx, dy = ball.y - ny, d2 = dx * dx + dy * dy;
          if (d2 < ball.r * ball.r) {
            if (d2 < 0.01) { ball.vy *= -0.8; return; }
            const d = Math.sqrt(d2), ux = dx / d, uy = dy / d;
            ball.x = nx + ux * ball.r; ball.y = ny + uy * ball.r;
            const dot = ball.vx * ux + ball.vy * uy;
            if (dot < 0) { ball.vx -= 2 * dot * ux; ball.vy -= 2 * dot * uy; ball.vx *= 0.72; ball.vy *= 0.72; }
          }
        });
      }
      reset();
      return {
        onKey(key, down) {
          keys[key] = down; if (!down || over) return;
          if (key === 'ArrowLeft' || key === 'a') aimAng -= 0.09;
          else if (key === 'ArrowRight' || key === 'd') aimAng += 0.09;
          else if (key === 'ArrowUp' || key === 'w') aimPow = clamp(aimPow + 0.06, 0.05, 1);
          else if (key === 'ArrowDown' || key === 's') aimPow = clamp(aimPow - 0.06, 0.05, 1);
          else if (key === ' ') { const sp = 120 + aimPow * 440; putt(Math.cos(aimAng) * sp, Math.sin(aimAng) * sp); }
        },
        step(dt) {
          if (over) return;
          if (sinkT > 0) {
            sinkT -= dt;
            if (sinkT <= 0) {
              holeIdx++;
              if (holeIdx >= HOLES.length) { over = true; api.saveBest(total); hud(); }
              else loadHole();
            }
            return;
          }
          if (!ball.rolling) return;
          for (let s = 0; s < 3; s++) {
            const h = dt / 3;
            ball.x += ball.vx * h; ball.y += ball.vy * h;
            hitWalls();
          }
          const fr = Math.exp(-1.5 * dt);
          ball.vx *= fr; ball.vy *= fr;
          const sp = Math.hypot(ball.vx, ball.vy);
          const cup = HOLES[holeIdx].cup;
          if (dist(ball.x, ball.y, cup[0], cup[1]) < 13 && sp < 230) {
            const par = HOLES[holeIdx].par;
            const pts = Math.max(20, (par - strokes + 3) * 60);
            results.push(strokes); total += pts; sinkT = 0.9;
            ball.rolling = false; ball.vx = ball.vy = 0;
            hud('<span class="font-bold">Hole ' + (holeIdx + 1) + ' done in ' + strokes + ' (' + (strokes === par ? 'par' : strokes < par ? 'birdie!' : '+' + (strokes - par)) + ') +' + pts + '</span>');
            return;
          }
          if (sp < 7) { ball.rolling = false; ball.vx = ball.vy = 0; }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx, h = HOLES[Math.min(holeIdx, HOLES.length - 1)];
          c.fillStyle = document.documentElement.classList.contains('dark') ? '#14532d' : '#bbf7d0'; c.fillRect(0, 0, W, H);
          c.fillStyle = 'rgba(255,255,255,0.12)';
          for (let x = 8; x < W; x += 28) for (let y = 8; y < H; y += 28) if (((x / 28) + (y / 28)) % 2 === 0) c.fillRect(x, y, 27, 27);
          c.fillStyle = '#92400e';
          h.walls.forEach(w => c.fillRect(w[0], w[1], w[2], w[3]));
          c.fillStyle = '#78350f';
          c.fillRect(8, 8, W - 16, 10); c.fillRect(8, H - 18, W - 16, 10); c.fillRect(8, 8, 10, H - 16); c.fillRect(W - 18, 8, 10, H - 16);
          // cup + flag
          c.fillStyle = '#111827';
          c.beginPath(); c.arc(h.cup[0], h.cup[1], 9, 0, 7); c.fill();
          c.strokeStyle = P.ink; c.lineWidth = 2;
          c.beginPath(); c.moveTo(h.cup[0], h.cup[1]); c.lineTo(h.cup[0], h.cup[1] - 26); c.stroke();
          c.fillStyle = '#e11d48';
          c.beginPath(); c.moveTo(h.cup[0], h.cup[1] - 26); c.lineTo(h.cup[0] + 16, h.cup[1] - 20); c.lineTo(h.cup[0], h.cup[1] - 14); c.fill();
          // aim arrow (keyboard aim, or pull-back drag)
          if (!ball.rolling && sinkT <= 0 && !over) {
            let ax = ball.x, ay = ball.y, ang = aimAng, len = 30 + aimPow * 60;
            if (dragging && dragFrom && dragFrom._cur) { ang = Math.atan2(dragFrom.y - dragFrom._cur.y, dragFrom.x - dragFrom._cur.x); len = clamp(dist(dragFrom.x, dragFrom.y, dragFrom._cur.x, dragFrom._cur.y), 6, 120); ax = ball.x; ay = ball.y; }
            c.strokeStyle = P.ink; c.lineWidth = 2.5;
            c.beginPath(); c.moveTo(ax, ay); c.lineTo(ax + Math.cos(ang) * len, ay + Math.sin(ang) * len); c.stroke();
            c.fillStyle = P.ink;
            c.beginPath(); c.arc(ax + Math.cos(ang) * len, ay + Math.sin(ang) * len, 3.5, 0, 7); c.fill();
          }
          c.fillStyle = '#fff';
          c.beginPath(); c.arc(ball.x, ball.y, ball.r, 0, 7); c.fill();
          c.strokeStyle = 'rgba(0,0,0,0.35)'; c.lineWidth = 1; c.stroke();
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText('Hole ' + (holeIdx + 1) + '/6 · Par ' + h.par + ' · Strokes ' + strokes, 14, 26);
          c.font = '11px system-ui'; c.fillStyle = P.muted;
          c.fillText('Pull back anywhere and release to putt · Arrows aim, Space putts', 14, 42);
          if (sinkT > 0) { c.fillStyle = '#fff'; c.font = 'bold 20px system-ui'; c.textAlign = 'center'; c.fillText('In the cup!', W / 2, H / 2); }
          if (over) overlay(c, W, H, 'Round complete: ' + total, 'Strokes per hole: ' + results.join('-') + ' — Restart to replay');
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp); v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // ----------------------------- BOWLINGPINS -----------------------------
  ARCADE.register('bowlingpins', {
    name: 'Bowling Pins', icon: '🎳', desc: 'Aim, throw, curve with a timed spin',
    init(api) {
      const W = 520, H = 340;
      const v = api.makeCanvas(W, H);
      let ball, pins, aimY, curve, curveT, frame, throwN, score, over, msg, msgT, pinsAfterFirst, keys = {};
      function rack() {
        pins = [];
        const rows = [[0], [-16, 16], [-32, 0, 32], [-48, -16, 16, 48]];
        rows.forEach((row, i) => row.forEach(off => pins.push({ x: 438 + i * 20, y: 170 + off, down: false, vx: 0, vy: 0, moving: false })));
      }
      function resetBall() { ball = { x: 46, y: 170, vx: 0, vy: 0, rolling: false, spin: 0 }; curve = 0; curveT = 0; }
      function reset() { score = 0; frame = 1; throwN = 1; over = false; aimY = 170; msg = ''; msgT = 0; pinsAfterFirst = 0; rack(); resetBall(); hud(); }
      function downCount() { return pins.filter(p => p.down).length; }
      function hud() {
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>Frame <b>' + Math.min(frame, 3) + '/3</b></span><span>Throw <b>' + throwN + '/2</b></span><span>Pins down <b>' + downCount() + '/10</b></span>' + (over ? '<span class="font-bold">Game over</span>' : '')
        }));
      }
      function throwBall() {
        if (over || ball.rolling) return;
        ball.rolling = true; ball.vx = 395;
        ball.vy = clamp((aimY - ball.y) * 1.6, -180, 180);
        ball.spin = 0; hud();
      }
      function onDown(e) {
        const p = api.pointerPos(e, v.canvas, W, H);
        if (ball.rolling && !over) { curve = p.x < W / 2 ? -1 : 1; curveT = 0.85; }
        else if (!over) { aimY = clamp(p.y, 40, 300); throwBall(); }
      }
      v.canvas.addEventListener('pointerdown', onDown);
      const onMove = (e) => {
        if (ball.rolling) return;
        const p = api.pointerPos(e, v.canvas, W, H); aimY = clamp(p.y, 40, 300);
      };
      v.canvas.addEventListener('pointermove', onMove);
      reset();
      return {
        onKey(key, down) {
          keys[key] = down; if (!down || over) return;
          if (ball.rolling) {
            if (key === 'ArrowLeft' || key === 'a') { curve = -1; curveT = 0.85; }
            else if (key === 'ArrowRight' || key === 'd') { curve = 1; curveT = 0.85; }
          } else {
            if (key === 'ArrowUp' || key === 'w') aimY = clamp(aimY - 12, 40, 300);
            else if (key === 'ArrowDown' || key === 's') aimY = clamp(aimY + 12, 40, 300);
            else if (key === ' ') throwBall();
          }
        },
        step(dt) {
          if (over) return;
          if (msgT > 0) msgT -= dt;
          if (!keys.ArrowUp && !keys.ArrowDown && !keys.w && !keys.s) { /* aim via taps above */ }
          if (keys.ArrowUp || keys.w) aimY = clamp(aimY - 260 * dt, 40, 300);
          if (keys.ArrowDown || keys.s) aimY = clamp(aimY + 260 * dt, 40, 300);
          // moving fallen pins can chain-knock standing pins
          pins.forEach(p => {
            if (p.moving) {
              p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.94; p.vy *= 0.94;
              if (Math.hypot(p.vx, p.vy) < 18) p.moving = false;
              pins.forEach(q => {
                if (!q.down && dist(p.x, p.y, q.x, q.y) < 21 && Math.hypot(p.vx, p.vy) > 45) {
                  q.down = true; q.moving = true; q.vx = p.vx * 0.75 + rnd(-25, 25); q.vy = p.vy * 0.75 + rnd(-25, 25);
                }
              });
            }
          });
          if (!ball.rolling) return;
          if (curveT > 0) { curveT -= dt; ball.vy += curve * 330 * dt; ball.spin = curve; }
          ball.vy *= 0.995;
          ball.x += ball.vx * dt; ball.y += ball.vy * dt;
          if (ball.y < 22 || ball.y > H - 22) { ball.y = clamp(ball.y, 22, H - 22); ball.vy *= -0.55; }
          pins.forEach(p => {
            if (!p.down && dist(ball.x, ball.y, p.x, p.y) < 24) {
              p.down = true; p.moving = true;
              const a = Math.atan2(p.y - ball.y, p.x - ball.x);
              p.vx = Math.cos(a) * rnd(140, 240); p.vy = Math.sin(a) * rnd(140, 240);
              ball.vy += (ball.y - p.y) * 0.35; ball.vx *= 0.965;
            }
          });
          if (ball.x > W - 8 || ball.x < -20) {
            ball.rolling = false;
            const downNow = downCount();
            if (throwN === 1) {
              score += downNow * 10 + (downNow === 10 ? 50 : 0);
              if (downNow === 10) msg = 'STRIKE! +50';
              pinsAfterFirst = downNow;
            } else {
              score += (downNow - pinsAfterFirst) * 10 + (downNow === 10 ? 25 : 0);
              msg = downNow === 10 ? 'Spare! +25' : downNow + ' pins this frame';
            }
            msgT = 1.6;
            if (throwN === 1) { throwN = 2; resetBall(); }
            else {
              if (frame >= 3) { over = true; }
              else { frame++; throwN = 1; rack(); resetBall(); }
            }
            hud();
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = document.documentElement.classList.contains('dark') ? '#334155' : '#e2e8f0';
          c.fillRect(20, 16, W - 40, H - 32);
          c.fillStyle = document.documentElement.classList.contains('dark') ? '#475569' : '#cbd5e1';
          for (let x = 60; x < W - 40; x += 42) c.fillRect(x, 16, 2, H - 32);
          c.fillStyle = P.line; c.fillRect(W - 26, 16, 8, H - 32);
          // foul line + aim guide
          c.strokeStyle = P.faint; c.setLineDash([6, 6]); c.lineWidth = 1.5;
          c.beginPath(); c.moveTo(ball.x, ball.y); c.lineTo(492, aimY); c.stroke(); c.setLineDash([]);
          if (!ball.rolling && !over) {
            c.strokeStyle = curveT > 0 ? P.amber : P.accent; c.lineWidth = 2;
            c.beginPath(); c.arc(ball.x, ball.y, 20, 0, 7); c.stroke();
          }
          // pins
          pins.forEach(p => {
            c.save(); c.translate(p.x, p.y); if (p.down) c.rotate(1.25);
            c.fillStyle = p.down ? P.faint : '#f8fafc'; c.globalAlpha = p.down ? 0.65 : 1;
            rr(c, -7, -11, 14, 22, 6); c.fill();
            c.fillStyle = '#e11d48'; c.fillRect(-7, -5, 14, 4);
            c.globalAlpha = 1; c.restore();
          });
          // ball with finger holes, spin arrow
          c.fillStyle = '#7c3aed';
          c.beginPath(); c.arc(ball.x, ball.y, 14, 0, 7); c.fill();
          c.fillStyle = 'rgba(0,0,0,0.55)';
          c.beginPath(); c.arc(ball.x - 4, ball.y - 4, 2.6, 0, 7); c.arc(ball.x + 3, ball.y - 5, 2.6, 0, 7); c.arc(ball.x, ball.y + 3, 2.6, 0, 7); c.fill();
          if (ball.rolling && curveT > 0) {
            c.fillStyle = P.amber; c.font = 'bold 22px system-ui'; c.textAlign = 'center';
            c.fillText(curve < 0 ? '↰ spin' : 'spin ↱', ball.x, ball.y - 24);
          }
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText('Frame ' + Math.min(frame, 3) + '/3 · Throw ' + throwN + ' · Pins ' + downCount() + '/10', 12, 24);
          c.fillStyle = P.muted; c.font = '11px system-ui';
          c.fillText(ball.rolling ? 'Tap ◀ ▶ or tap a side to curve the ball!' : 'Move to aim, click / Space to throw. Curving is timed — tap just before the pins.', 12, 40);
          if (msgT > 0 && msg) { c.fillStyle = P.amber; c.font = 'bold 24px system-ui'; c.textAlign = 'center'; c.fillText(msg, W / 2, 84); }
          if (over) overlay(c, W, H, 'Game over: ' + score, '3 frames bowled — Restart to bowl again');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove); }
      };
    }
  });

  // ----------------------------- RHYTHMREEL -----------------------------
  ARCADE.register('rhythmreel', {
    name: 'Rhythm Reel', icon: '🥁', desc: 'Tap the lanes on the beat — tempo ramps',
    init(api) {
      const W = 440, H = 380;
      const v = api.makeCanvas(W, H);
      const HIT_Y = 318, LANES = [70, 160, 250, 340], LW = 78;
      const KEYS = ['d', 'f', 'j', 'k', '1', '2', '3', '4'];
      let notes, score, combo, maxCombo, perfects, greats, misses, elapsed, spawnT, spawned, over, flashes, judge, judgeT, lastLane;
      function reset() {
        notes = []; score = 0; combo = 0; maxCombo = 0; perfects = 0; greats = 0; misses = 0;
        elapsed = 0; spawnT = 0.4; spawned = 0; over = false; flashes = [0, 0, 0, 0]; judge = ''; judgeT = 0; lastLane = -1; hud();
      }
      function bpm() { return Math.min(152, 92 + elapsed * 0.9); }
      function fallSpeed() { return 150 + bpm() * 0.9; }
      function hud(extra) {
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>Combo <b>' + combo + '</b></span><span>♪ <b>' + Math.round(bpm()) + '</b></span><span>✓' + perfects + ' ✗' + misses + '</span>' + (extra || (over ? '<span class="font-bold">Song finished</span>' : ''))
        }));
      }
      function tapLane(lane) {
        if (over) return;
        flashes[lane] = 0.18;
        let best = null, bestD = 1e9;
        notes.forEach(n => {
          if (n.lane === lane && !n.done) { const d = Math.abs(n.y - HIT_Y); if (d < bestD) { bestD = d; best = n; } }
        });
        if (!best || bestD > 62) { judge = bestD <= 110 ? 'Too ' + (best && best.y < HIT_Y ? 'early' : 'late') : ''; judgeT = 0.5; return; }
        best.done = true;
        if (bestD <= 26) { perfects++; combo++; score += 300; judge = 'PERFECT'; }
        else { greats++; combo++; score += 120; judge = 'GREAT'; }
        if (combo > maxCombo) maxCombo = combo;
        if (combo > 0 && combo % 10 === 0) score += 150;
        judgeT = 0.55; hud();
      }
      function onDown(e) {
        const p = api.pointerPos(e, v.canvas, W, H);
        let lane = 0, bd = 1e9;
        LANES.forEach((x, i) => { const d = Math.abs(p.x - x); if (d < bd) { bd = d; lane = i; } });
        if (p.y > H - 120) tapLane(lane);
      }
      v.canvas.addEventListener('pointerdown', onDown);
      reset();
      return {
        onKey(key, down) {
          if (!down || over) return;
          const k = key.toLowerCase();
          const idx = ['d', 'f', 'j', 'k'].indexOf(k);
          const num = ['1', '2', '3', '4'].indexOf(k);
          if (idx >= 0) tapLane(idx);
          else if (num >= 0) tapLane(num);
        },
        step(dt) {
          if (over) return;
          elapsed += dt;
          for (let i = 0; i < 4; i++) if (flashes[i] > 0) flashes[i] -= dt;
          if (judgeT > 0) judgeT -= dt;
          // spawn on the beat
          spawnT -= dt;
          const beat = 60 / bpm();
          if (spawnT <= 0 && spawned < 64) {
            spawnT = beat * (Math.random() < 0.18 ? 2 : 1);
            let lane = Math.floor(Math.random() * 4);
            if (lane === lastLane && Math.random() < 0.6) lane = (lane + 1 + Math.floor(Math.random() * 3)) % 4;
            lastLane = lane;
            notes.push({ lane: lane, y: -24, done: false });
            spawned++;
          }
          const sp = fallSpeed();
          notes.forEach(n => {
            if (n.done) return;
            n.y += sp * dt;
            if (n.y > HIT_Y + 54) { n.done = true; n.missed = true; misses++; combo = 0; judge = 'MISS'; judgeT = 0.55; hud(); }
          });
          notes = notes.filter(n => !n.done || n.y < HIT_Y + 90);
          if (spawned >= 64 && notes.every(n => n.done)) { over = true; api.saveBest(score); hud(); }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          LANES.forEach((x, i) => {
            c.fillStyle = flashes[i] > 0 ? P.accent : P.panel;
            c.fillRect(x - LW / 2 + 3, 0, LW - 6, H);
            c.strokeStyle = P.line; c.lineWidth = 1;
            c.strokeRect(x - LW / 2 + 3, 0, LW - 6, H);
            // beat ticks
            c.fillStyle = P.faint;
            for (let y = 24; y < HIT_Y; y += 36) c.fillRect(x - 1, y, 2, 8);
          });
          c.strokeStyle = P.ink; c.lineWidth = 2;
          c.beginPath(); c.moveTo(14, HIT_Y); c.lineTo(W - 14, HIT_Y); c.stroke();
          LANES.forEach((x, i) => {
            c.fillStyle = flashes[i] > 0 ? '#fff' : P.ink;
            c.beginPath(); c.arc(x, HIT_Y, 20, 0, 7); c.fill();
            c.fillStyle = flashes[i] > 0 ? P.accent : P.bg;
            c.font = 'bold 13px system-ui'; c.textAlign = 'center';
            c.fillText(['D', 'F', 'J', 'K'][i], x, HIT_Y + 5);
          });
          const laneColors = ['#e11d48', '#f59e0b', '#0d9488', '#6366f1'];
          notes.forEach(n => {
            if (n.missed) return;
            const x = LANES[n.lane];
            c.fillStyle = n.done ? P.ok : laneColors[n.lane];
            c.globalAlpha = n.done ? Math.max(0, 1 - (n.y - HIT_Y) / 60) : 1;
            c.beginPath(); c.arc(x, n.y, 15, 0, 7); c.fill();
            c.globalAlpha = 1;
            c.strokeStyle = 'rgba(255,255,255,0.8)'; c.lineWidth = 2; c.stroke();
          });
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText('♪ ' + Math.round(bpm()) + ' BPM — tap D F J K or the lanes on the line', 12, 20);
          if (judgeT > 0 && judge) {
            c.fillStyle = judge === 'PERFECT' ? P.accent : judge === 'MISS' ? P.bad : P.amber;
            c.font = 'bold 26px system-ui'; c.textAlign = 'center';
            c.fillText(judge, W / 2, 120);
          }
          if (combo >= 2) {
            c.fillStyle = P.ink; c.font = 'bold 18px system-ui'; c.textAlign = 'center';
            c.fillText(combo + ' combo', W / 2, 150);
          }
          if (over) overlay(c, W, H, 'Song finished: ' + score, perfects + ' perfect · ' + greats + ' great · ' + misses + ' miss · max combo ' + maxCombo);
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
      };
    }
  });

  // ----------------------------- STACKTOWER -----------------------------
  ARCADE.register('stacktower', {
    name: 'Stack Tower', icon: '🏗️', desc: 'Drop the swinging block, stack it high',
    init(api) {
      const W = 480, H = 380;
      const v = api.makeCanvas(W, H);
      const BH = 22, GROUND = H - 26;
      const COLORS = ['#0d9488', '#f59e0b', '#e11d48', '#6366f1', '#84cc16', '#0ea5e9', '#a855f7'];
      let tower, cur, falling, debris, score, perfectCombo, t, over, bestH;
      function topY() { return GROUND - tower.length * BH; }
      function camY() { return Math.min(0, 150 - topY()); }
      function swingingX() { return W / 2 + Math.sin(t * (1.5 + tower.length * 0.06)) * (W / 2 - 95); }
      function newBlock() {
        const w = tower.length ? tower[tower.length - 1].w : 150;
        cur = { w: w }; falling = null;
      }
      function reset() { tower = [{ x: W / 2 - 75, w: 150 }]; debris = []; score = 0; perfectCombo = 0; t = 0; over = false; newBlock(); hud(); }
      function hud(extra) {
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>Height <b>' + (tower.length - 1) + '</b></span><span>Perfect ×<b>' + perfectCombo + '</b></span>' + (extra || (over ? '<span class="font-bold">Tower fell</span>' : ''))
        }));
      }
      function drop() {
        if (over || falling) return;
        falling = { x: swingingX() - cur.w / 2, w: cur.w, y: 64, vy: 60 };
      }
      function onDown() { drop(); }
      v.canvas.addEventListener('pointerdown', onDown);
      reset();
      return {
        onKey(key, down) { if (down && (key === ' ' || key === 'ArrowDown')) drop(); },
        step(dt) {
          t += dt;
          debris.forEach(d => { d.vy += 900 * dt; d.y += d.vy * dt; });
          debris = debris.filter(d => d.y < H + 30);
          if (over || !falling) return;
          falling.vy += 1400 * dt; falling.y += falling.vy * dt;
          const ty = topY() - BH + camY();
          if (falling.y + BH >= ty) {
            const top = tower[tower.length - 1];
            const left = Math.max(falling.x, top.x), right = Math.min(falling.x + falling.w, top.x + top.w);
            const overlap = right - left;
            if (overlap <= 2) {
              debris.push({ x: falling.x, y: falling.y, w: falling.w, vy: falling.vy });
              falling = null; over = true; api.saveBest(score); hud(); return;
            }
            const centerOff = Math.abs((falling.x + falling.w / 2) - (top.x + top.w / 2));
            let nx = left, nw = overlap;
            if (centerOff <= 7) {
              perfectCombo++; nx = top.x; nw = top.w;
              score += 30 + perfectCombo * 10;
            } else {
              perfectCombo = 0;
              score += Math.max(5, Math.round(overlap / 6));
              // overhang falls away
              if (falling.x < top.x) debris.push({ x: falling.x, y: falling.y, w: top.x - falling.x, vy: 80 });
              if (falling.x + falling.w > top.x + top.w) debris.push({ x: top.x + top.w, y: falling.y, w: falling.x + falling.w - (top.x + top.w), vy: 80 });
            }
            tower.push({ x: nx, w: nw });
            falling = null; newBlock(); hud();
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.grid;
          for (let x = 0; x < W; x += 24) c.fillRect(x, 0, 1, H);
          for (let y = 0; y < H; y += 24) c.fillRect(0, y, W, 1);
          const cam = camY();
          const yOf = (i) => GROUND - (i + 1) * BH + cam;
          c.fillStyle = P.muted; c.fillRect(0, GROUND + cam > H - 8 ? H - 8 : GROUND + cam, W, 8);
          tower.forEach((b, i) => {
            c.fillStyle = COLORS[i % COLORS.length];
            rr(c, b.x, yOf(i), b.w, BH - 2, 3); c.fill();
          });
          debris.forEach(d => {
            c.fillStyle = P.rose; c.globalAlpha = 0.8;
            c.fillRect(d.x, d.y, Math.max(d.w, 2), BH - 2); c.globalAlpha = 1;
          });
          if (!over && !falling) {
            const sx = swingingX();
            c.strokeStyle = P.faint; c.lineWidth = 2;
            c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(sx, 64); c.stroke();
            c.fillStyle = COLORS[tower.length % COLORS.length];
            rr(c, sx - cur.w / 2, 64, cur.w, BH - 2, 3); c.fill();
            c.fillStyle = 'rgba(255,255,255,0.85)'; c.font = '11px system-ui'; c.textAlign = 'center';
            c.fillText('▼ drop ▼', sx, 60);
          }
          if (falling) {
            c.fillStyle = COLORS[tower.length % COLORS.length];
            rr(c, falling.x, falling.y, falling.w, BH - 2, 3); c.fill();
          }
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText('Height ' + (tower.length - 1) + ' · Space / tap to drop · centred drops are PERFECT', 12, 20);
          if (over) overlay(c, W, H, 'Tower fell at height ' + (tower.length - 1), 'Score ' + score + ' — Restart to rebuild');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
      };
    }
  });

  // ------------------------------- WHACKPRO -------------------------------
  ARCADE.register('whackpro', {
    name: 'Whack-a-Pro', icon: '🔨', desc: 'Tap fast targets, dodge the bombs',
    init(api) {
      const W = 480, H = 360;
      const v = api.makeCanvas(W, H);
      const CELLX = [92, 240, 388], CELLY = [104, 204, 304];
      let targets, score, timeLeft, spawnT, over, lastHit, stunT, pointer;
      function reset() { targets = []; score = 0; timeLeft = 45; spawnT = 0.3; over = false; lastHit = null; stunT = 0; hud(); }
      function hud(extra) {
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>⏱ <b>' + Math.ceil(timeLeft) + 's</b></span>' + (extra || (over ? '<span class="font-bold">Time up</span>' : ''))
        }));
      }
      function spawn() {
        const free = [];
        for (let i = 0; i < 9; i++) if (!targets.some(t => t.cell === i)) free.push(i);
        if (!free.length || targets.length >= 3) return;
        const cell = free[Math.floor(Math.random() * free.length)];
        const r = Math.random();
        const type = r < 0.62 ? 'mole' : r < 0.82 ? 'gold' : 'bomb';
        const ttl = type === 'gold' ? 0.75 : type === 'bomb' ? 1.5 : rnd(0.95, 1.25) - Math.min(0.25, (45 - timeLeft) * 0.004);
        targets.push({ cell: cell, type: type, age: 0, ttl: Math.max(0.55, ttl) });
      }
      function hitCell(cell) {
        if (over) return;
        const idx = targets.findIndex(t => t.cell === cell);
        lastHit = { cell: cell, t: 0.25 };
        if (idx < 0 || stunT > 0) return;
        const t = targets[idx]; targets.splice(idx, 1);
        if (t.type === 'bomb') { score = Math.max(0, score - 100); stunT = 0.7; }
        else score += t.type === 'gold' ? 150 : 50;
        api.saveBest(score); hud();
      }
      function onDown(e) {
        const p = api.pointerPos(e, v.canvas, W, H); pointer = p;
        let best = -1, bd = 1e9;
        for (let i = 0; i < 9; i++) { const cx = CELLX[i % 3], cy = CELLY[Math.floor(i / 3)]; const d = dist(p.x, p.y, cx, cy); if (d < bd) { bd = d; best = i; } }
        if (bd < 72) hitCell(best);
      }
      const onMove = (e) => { pointer = api.pointerPos(e, v.canvas, W, H); };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      reset();
      return {
        onKey(key, down) {
          if (!down || over) return;
          const n = parseInt(key, 10);
          if (n >= 1 && n <= 9) hitCell(n - 1);
        },
        step(dt) {
          if (over) return;
          timeLeft -= dt;
          if (lastHit) { lastHit.t -= dt; if (lastHit.t <= 0) lastHit = null; }
          if (stunT > 0) stunT -= dt;
          spawnT -= dt;
          const interval = Math.max(0.42, 0.95 - (45 - timeLeft) * 0.011);
          if (spawnT <= 0) { spawn(); spawnT = interval * rnd(0.7, 1.15); }
          targets.forEach(t => t.age += dt);
          targets = targets.filter(t => t.age < t.ttl);
          if (timeLeft <= 0) { timeLeft = 0; over = true; api.saveBest(score); hud(); }
          else if (Math.ceil(timeLeft) !== Math.ceil(timeLeft + dt)) hud();
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          for (let i = 0; i < 9; i++) {
            const cx = CELLX[i % 3], cy = CELLY[Math.floor(i / 3)];
            c.fillStyle = document.documentElement.classList.contains('dark') ? '#78350f' : '#d6a15c';
            c.beginPath(); c.ellipse(cx, cy + 16, 56, 20, 0, 0, 7); c.fill();
            c.fillStyle = 'rgba(0,0,0,0.3)';
            c.beginPath(); c.ellipse(cx, cy + 20, 36, 11, 0, 0, 7); c.fill();
            c.fillStyle = P.muted; c.font = '10px system-ui'; c.textAlign = 'center';
            c.fillText(String(i + 1), cx, cy + 52);
          }
          targets.forEach(t => {
            const cx = CELLX[t.cell % 3], cy = CELLY[Math.floor(t.cell / 3)];
            const rise = clamp(t.age / 0.12, 0, 1) * clamp((t.ttl - t.age) / 0.15, 0, 1);
            const y = cy + 18 - rise * 42;
            c.font = t.type === 'gold' ? '44px system-ui' : '38px system-ui'; c.textAlign = 'center';
            c.fillText(t.type === 'bomb' ? '💣' : t.type === 'gold' ? '⭐' : '🦔', cx, y);
            if (t.type === 'bomb') { c.fillStyle = P.bad; c.font = 'bold 10px system-ui'; c.fillText('BOMB −100', cx, y - 28); }
          });
          if (lastHit) {
            const cx = CELLX[lastHit.cell % 3], cy = CELLY[Math.floor(lastHit.cell / 3)];
            c.font = '30px system-ui'; c.textAlign = 'center';
            c.fillText('🔨', cx + 14, cy - 16);
          }
          if (pointer) {
            c.font = '24px system-ui'; c.textAlign = 'center';
            c.fillText(stunT > 0 ? '💫' : '🔨', pointer.x + 10, pointer.y - 6);
          }
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText('🦔 +50 · ⭐ +150 · 💣 −100 (keys 1–9 also whack)', 12, 22);
          if (stunT > 0) { c.fillStyle = P.bad; c.font = 'bold 16px system-ui'; c.textAlign = 'center'; c.fillText('STUNNED!', W / 2, 48); }
          if (over) overlay(c, W, H, 'Time up: ' + score, 'Fast hands! — Restart to whack again');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove); }
      };
    }
  });

  // ----------------------------- PINBALLMINI -----------------------------
  ARCADE.register('pinballmini', {
    name: 'Pinball Mini', icon: '🕹️', desc: 'Z / Shift flippers — tap halves too',
    init(api) {
      const W = 420, H = 520;
      const v = api.makeCanvas(W, H);
      const BUMPERS = [
        { x: 120, y: 120, r: 26, pts: 100, flash: 0 }, { x: 220, y: 86, r: 26, pts: 150, flash: 0 },
        { x: 300, y: 150, r: 22, pts: 100, flash: 0 }, { x: 165, y: 215, r: 20, pts: 50, flash: 0 },
        { x: 260, y: 240, r: 20, pts: 50, flash: 0 }
      ];
      const FL = { x: 138, y: 458, len: 72 }, FR = { x: 258, y: 458, len: 72 };
      let ball, balls, score, over, charge, charging, flipL, flipR, flipLA, flipRA, plungerY;
      function serve() {
        ball = { x: 386, y: H - 34, vx: 0, vy: 0, r: 9, launched: false };
        charging = false; charge = 0;
      }
      function reset() { balls = 3; score = 0; over = false; flipL = flipR = false; flipLA = 0.6; flipRA = Math.PI - 0.6; serve(); hud(); }
      function hud() {
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>Balls <b>' + balls + '</b></span>' + '●'.repeat(Math.max(0, balls)) + (over ? '<span class="font-bold">Game over</span>' : '')
        }));
      }
      function launch() {
        if (over || ball.launched) return;
        const power = clamp(charge, 0.15, 1);
        ball.vy = -(640 + power * 520); ball.vx = -30; ball.launched = true; charging = false; charge = 0;
      }
      function flipperPoint(F, ang) { return { x: F.x + Math.cos(ang) * F.len, y: F.y + Math.sin(ang) * F.len }; }
      function hitFlipper(F, ang, active) {
        const tip = flipperPoint(F, ang);
        const dx = tip.x - F.x, dy = tip.y - F.y, L2 = dx * dx + dy * dy || 1;
        let tt = ((ball.x - F.x) * dx + (ball.y - F.y) * dy) / L2; tt = clamp(tt, 0, 1);
        const px = F.x + dx * tt, py = F.y + dy * tt;
        const d = dist(ball.x, ball.y, px, py);
        if (d < ball.r + 11 && d > 0.01) {
          let nx = (ball.x - px) / d, ny = (ball.y - py) / d;
          const dot = ball.vx * nx + ball.vy * ny;
          if (dot < 60) {
            ball.vx -= 1.7 * dot * nx; ball.vy -= 1.7 * dot * ny;
            if (active) {
              ball.vx += nx * 250; ball.vy -= 470;
              const sp = Math.hypot(ball.vx, ball.vy) || 1, want = Math.max(sp, 540);
              ball.vx = ball.vx / sp * want; ball.vy = ball.vy / sp * want;
              if (ball.vy > -260) ball.vy = -Math.max(460, Math.abs(ball.vy));
            }
            ball.x = px + nx * (ball.r + 11); ball.y = py + ny * (ball.r + 11);
          }
        }
      }
      function onDown(e) {
        const p = api.pointerPos(e, v.canvas, W, H);
        if (!ball.launched) { charging = true; charge = 0; return; }
        if (p.x < W / 2 - 8) flipL = true; else if (p.x > W / 2 + 8) flipR = true;
      }
      function onUp() { flipL = flipR = false; if (charging) launch(); }
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      reset();
      return {
        onKey(key, down) {
          if (key === 'z' || key === 'Z' || key === 'ArrowLeft') flipL = down;
          else if (key === 'Shift' || key === 'ArrowRight' || key === '/' || key === 'm' || key === 'M') flipR = down;
          else if (key === ' ') {
            if (down && !ball.launched) { charging = true; charge = 0; }
            else if (!down && charging) launch();
          }
        },
        step(dt) {
          if (over) return;
          if (charging && !ball.launched) charge = clamp(charge + dt * 0.9, 0, 1);
          plungerY = H - 34 - (ball.launched ? 0 : charge * 26);
          const tL = flipL ? -0.55 : 0.6, tR = flipR ? Math.PI + 0.55 : Math.PI - 0.6;
          flipLA += (tL - flipLA) * Math.min(1, dt * 30);
          flipRA += (tR - flipRA) * Math.min(1, dt * 30);
          BUMPERS.forEach(b => { if (b.flash > 0) b.flash -= dt; });
          if (!ball.launched) { ball.x = 386; ball.y = H - 34; return; }
          const steps = 4;
          for (let s = 0; s < steps; s++) {
            const h = dt / steps;
            ball.vy += 1150 * h;
            ball.vx *= 0.999; ball.vy *= 0.999;
            ball.x += ball.vx * h; ball.y += ball.vy * h;
            if (ball.x < 27) { ball.x = 27; ball.vx = Math.abs(ball.vx) * 0.82; }
            if (ball.x > 393 && ball.y > 96) { ball.x = 393; ball.vx = -Math.abs(ball.vx) * 0.82; }
            if (ball.y < 27) { ball.y = 27; ball.vy = Math.abs(ball.vy) * 0.82; }
            if (ball.x > 360 && ball.y < 92) { ball.vx = Math.min(ball.vx, -160); }
            if (ball.y > 96 && ball.x > 359 && ball.x < 377 && ball.vx > 0) { ball.x = 359; ball.vx *= -0.7; }
            BUMPERS.forEach(b => {
              const d = dist(ball.x, ball.y, b.x, b.y);
              if (d < ball.r + b.r && d > 0.01) {
                const nx = (ball.x - b.x) / d, ny = (ball.y - b.y) / d;
                const sp = Math.max(340, Math.hypot(ball.vx, ball.vy) * 1.05);
                ball.vx = nx * sp; ball.vy = ny * sp;
                ball.x = b.x + nx * (ball.r + b.r + 1); ball.y = b.y + ny * (ball.r + b.r + 1);
                b.flash = 0.25; score += b.pts; api.saveBest(score); hud();
              }
            });
            hitFlipper(FL, flipLA, flipL);
            hitFlipper(FR, flipRA, flipR);
            if (ball.y > H + 14) break;
          }
          [[104, 400], [292, 400]].forEach(pt => {
            const d = dist(ball.x, ball.y, pt[0], pt[1]);
            if (d < ball.r + 9 && d > 0.01) {
              const nx = (ball.x - pt[0]) / d, ny = (ball.y - pt[1]) / d;
              if (ball.vy * ny + ball.vx * nx < 0) { ball.vx = nx * 380; ball.vy = ny * 380 - 120; }
            }
          });
          if (ball.y > H + 14) {
            balls--;
            if (balls <= 0) { over = true; api.saveBest(score); }
            else serve();
            hud();
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.panel; c.fillRect(18, 18, 350, H - 36); c.fillRect(368, 18, 34, H - 36);
          c.strokeStyle = P.line; c.lineWidth = 2;
          c.strokeRect(18, 18, 350, H - 36); c.strokeRect(368, 18, 34, H - 36);
          c.fillStyle = P.muted; c.font = '10px system-ui'; c.textAlign = 'center';
          c.fillText('LANE', 385, 40);
          c.fillText('hold to', 385, 320); c.fillText('charge', 385, 334);
          [[FL, flipLA, flipL], [FR, flipRA, flipR]].forEach(f => {
            const F = f[0], ang = f[1], tip = flipperPoint(F, ang);
            c.strokeStyle = f[2] ? P.amber : P.accent; c.lineWidth = 13; c.lineCap = 'round';
            c.beginPath(); c.moveTo(F.x, F.y); c.lineTo(tip.x, tip.y); c.stroke();
            c.fillStyle = P.ink;
            c.beginPath(); c.arc(F.x, F.y, 7, 0, 7); c.fill();
          });
          c.fillStyle = P.bad;
          [[104, 400], [292, 400]].forEach(pt => { c.beginPath(); c.arc(pt[0], pt[1], 8, 0, 7); c.fill(); });
          c.fillStyle = P.muted; c.font = '11px system-ui';
          c.fillText('▼ drain ▼', 198, H - 26);
          BUMPERS.forEach(b => {
            c.fillStyle = b.flash > 0 ? '#fff' : '#e11d48';
            c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fill();
            c.fillStyle = b.flash > 0 ? '#e11d48' : '#fff';
            c.font = 'bold 12px system-ui'; c.textAlign = 'center';
            c.fillText(String(b.pts), b.x, b.y + 4);
          });
          c.fillStyle = P.ink;
          c.fillRect(378, plungerY || (H - 34), 16, 10);
          if (charging) {
            c.fillStyle = P.amber; c.fillRect(376, H - 90, 20, 60 - charge * 40);
            c.fillStyle = P.ink; c.font = 'bold 11px system-ui'; c.textAlign = 'center';
            c.fillText(Math.round(charge * 100) + '%', 386, H - 98);
          }
          c.fillStyle = P.accent;
          c.beginPath(); c.arc(ball.x, ball.y, ball.r, 0, 7); c.fill();
          c.fillStyle = 'rgba(255,255,255,0.7)';
          c.beginPath(); c.arc(ball.x - 3, ball.y - 3, 3, 0, 7); c.fill();
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText('🕹️ Pinball · Z = left, Shift = right flipper (or tap halves)', 24, 34);
          if (over) overlay(c, W, H, 'Game over: ' + score, 'No balls left — Restart for a new game');
          else if (!ball.launched) { c.fillStyle = P.muted; c.font = '12px system-ui'; c.textAlign = 'center'; c.fillText('Hold Space or press to charge… release to launch!', 198, H - 120); }
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointerup', onUp); v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // ----------------------------- RACINGSALOM -----------------------------
  ARCADE.register('racingslalom', {
    name: 'Racing Slalom', icon: '🏎️', desc: 'Thread the gates, dodge the traffic',
    init(api) {
      const W = 480, H = 400;
      const v = api.makeCanvas(W, H);
      const ROAD_L = 76, ROAD_R = 404;
      let player, cars, gates, scroll, score, lives, gateT, carT, over, keys = {}, invuln, gatesHit, roadOff;
      function reset() {
        player = { x: W / 2, y: H - 78 }; cars = []; gates = [];
        scroll = 230; score = 0; lives = 3; gateT = 1.2; carT = 2.2; over = false; invuln = 0;
        gatesHit = 0; keys = {}; roadOff = 0; hud();
      }
      function hud(extra) {
        api.setHud(api.hudLine({
          score: Math.floor(score), best: api.saveBest(Math.floor(score)),
          extra: '<span>🚗 ' + Math.round(scroll * 0.42) + ' mph</span><span>Gates <b>' + gatesHit + '</b></span><span>' + '❤️'.repeat(Math.max(0, lives)) + '</span>' + (extra || (over ? '<span class="font-bold">Crashed out</span>' : ''))
        }));
      }
      function spawnGate() {
        const gw = 132, cx = rnd(ROAD_L + gw / 2 + 14, ROAD_R - gw / 2 - 14);
        gates.push({ y: -24, cx: cx, w: gw, passed: false });
      }
      function spawnCar() {
        const x = rnd(ROAD_L + 34, ROAD_R - 34);
        if (cars.some(cr => Math.abs(cr.x - x) < 54 && cr.y < 60)) return;
        cars.push({ x: x, y: -70, hue: Math.floor(rnd(0, 360)), wob: rnd(0, 6) });
      }
      const onMove = (e) => {
        if (over) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        player.x = clamp(p.x, ROAD_L + 26, ROAD_R - 26);
      };
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerdown', onMove);
      reset();
      return {
        onKey(key, down) { keys[key] = down; },
        step(dt) {
          if (over) return;
          scroll = Math.min(560, scroll + dt * 9);
          const steer = 360 * dt;
          if (keys.ArrowLeft || keys.a) player.x -= steer;
          if (keys.ArrowRight || keys.d) player.x += steer;
          player.x = clamp(player.x, ROAD_L + 26, ROAD_R - 26);
          roadOff = (roadOff + scroll * dt) % 56;
          score += scroll * dt * 0.055;
          if (invuln > 0) invuln -= dt;
          gateT -= dt; carT -= dt;
          if (gateT <= 0) { spawnGate(); gateT = rnd(1.9, 2.6); }
          if (carT <= 0) { spawnCar(); carT = rnd(1.3, 2.3) * (330 / scroll); }
          let hudDirty = false;
          gates.forEach(g => {
            g.y += scroll * dt;
            if (!g.passed && g.y > player.y) {
              g.passed = true;
              if (Math.abs(player.x - g.cx) < g.w / 2 + 10) { gatesHit++; score += 120; }
              else score = Math.max(0, score - 20);
              hudDirty = true;
            }
          });
          gates = gates.filter(g => g.y < H + 40);
          cars.forEach(cr => {
            cr.y += scroll * 0.52 * dt;
            cr.x += Math.sin(performance.now() / 900 + cr.wob) * 12 * dt;
            cr.x = clamp(cr.x, ROAD_L + 30, ROAD_R - 30);
          });
          for (let i = cars.length - 1; i >= 0; i--) {
            const cr = cars[i];
            if (invuln <= 0 && Math.abs(cr.x - player.x) < 44 && Math.abs(cr.y - player.y) < 66) {
              cars.splice(i, 1); lives--; invuln = 1.4; scroll = Math.max(200, scroll - 130);
              score = Math.max(0, score - 80);
              if (lives <= 0) { over = true; api.saveBest(Math.floor(score)); }
              hudDirty = true; break;
            }
          }
          cars = cars.filter(cr => cr.y < H + 70);
          if (hudDirty) hud();
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const dark = document.documentElement.classList.contains('dark');
          c.fillStyle = dark ? '#14532d' : '#86efac'; c.fillRect(0, 0, W, H);
          c.fillStyle = dark ? '#1f2937' : '#475569'; c.fillRect(ROAD_L - 8, 0, ROAD_R - ROAD_L + 16, H);
          c.fillStyle = '#f8fafc';
          for (let y = -56 + roadOff; y < H; y += 56) c.fillRect(W / 2 - 3, y, 6, 30);
          c.fillStyle = '#fbbf24';
          for (let y = -28 + roadOff; y < H; y += 56) { c.fillRect(ROAD_L - 5, y, 4, 14); c.fillRect(ROAD_R + 1, y, 4, 14); }
          gates.forEach(g => {
            const l = g.cx - g.w / 2, r = g.cx + g.w / 2;
            c.fillStyle = g.passed ? P.ok : '#38bdf8';
            c.fillRect(ROAD_L, g.y - 5, Math.max(0, l - ROAD_L), 10);
            c.fillRect(r, g.y - 5, Math.max(0, ROAD_R - r), 10);
            c.font = '18px system-ui'; c.textAlign = 'center';
            c.fillText('🚩', l - 4, g.y + 6); c.fillText('🚩', r + 4, g.y + 6);
          });
          cars.forEach(cr => {
            c.save(); c.translate(cr.x, cr.y);
            c.fillStyle = 'hsl(' + cr.hue + ',70%,45%)';
            rr(c, -22, -36, 44, 72, 10); c.fill();
            c.fillStyle = P.bg; rr(c, -16, -22, 32, 22, 5); c.fill(); rr(c, -16, 8, 32, 14, 5); c.fill();
            c.restore();
          });
          c.save(); c.translate(player.x, player.y);
          if (invuln > 0 && Math.floor(performance.now() / 110) % 2 === 0) c.globalAlpha = 0.35;
          c.fillStyle = '#dc2626';
          rr(c, -23, -38, 46, 76, 11); c.fill();
          c.fillStyle = P.bg; rr(c, -17, -24, 34, 24, 6); c.fill(); rr(c, -17, 8, 34, 15, 5); c.fill();
          c.fillStyle = '#fbbf24';
          c.fillRect(-19, -37, 10, 6); c.fillRect(9, -37, 10, 6);
          c.restore();
          c.fillStyle = dark ? '#fff' : '#14532d'; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText('🏎️ ' + Math.round(scroll * 0.42) + ' mph · steer ◀ ▶ / drag · thread 🚩 gates, dodge traffic', 12, 20);
          if (over) overlay(c, W, H, 'Crashed out: ' + Math.floor(score), gatesHit + ' gates threaded — Restart to race again');
        },
        destroy() { v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerdown', onMove); }
      };
    }
  });

  // ----------------------------- FISHERDRIFT -----------------------------
  ARCADE.register('fisherdrift', {
    name: 'Fisher Drift', icon: '🎣', desc: 'Cast timing, bite timing, reel tug-of-war',
    init(api) {
      const W = 480, H = 360;
      const v = api.makeCanvas(W, H);
      let phase, needle, needleDir, castQuality, waitT, biteWindow, reel, tension, progress, surgeT, surgeOn, fishDir, holdAction, score, catches, timeLeft, msg, msgT, snapT, castZone;
      const FISH = [
        { name: '🐠 Minnow', pts: 100 }, { name: '🐟 Trout', pts: 200 }, { name: '🐡 Puffer', pts: 300 },
        { name: '🦈 Bull fish', pts: 450 }, { name: '🐙 Kraken pup', pts: 650 }
      ];
      function reset() {
        phase = 'cast'; needle = 0; needleDir = 1; castQuality = 0; score = 0; catches = 0;
        timeLeft = 90; holdAction = false; msg = ''; msgT = 0; snapT = 0; castZone = 0.17; fishDir = 1;
        reel = null; hud();
      }
      function hud(extra) {
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>🐟 <b>' + catches + '</b></span><span>⏱ <b>' + Math.ceil(Math.max(0, timeLeft)) + 's</b></span>' + (extra || (timeLeft <= 0 ? '<span class="font-bold">Time up</span>' : ''))
        }));
      }
      function startWait() {
        phase = 'wait'; waitT = rnd(1.4, 3.4); biteWindow = 0; hud();
      }
      function pressAction() {
        if (timeLeft <= 0) return;
        if (phase === 'cast') {
          const c = 0.5, half = castZone / 2;
          const d = Math.abs(needle - c);
          if (d <= half) { castQuality = d <= half * 0.35 ? 2 : 1; msg = castQuality === 2 ? 'Perfect cast! ⭐' : 'Good cast'; msgT = 1.2; startWait(); }
          else { msg = 'Splash! Cast again'; msgT = 1.0; needle = 0; needleDir = 1; hud(); }
        } else if (phase === 'wait' && biteWindow > 0) {
          phase = 'reel';
          reel = { progress: 0, tension: 18, surge: false, surgeT: rnd(1.0, 2.2), surgeDur: 0, over: 0, x: 300 };
          msg = 'Reel it in! Hold to reel — ease off on surges!'; msgT = 1.6; hud();
        } else if (phase === 'wait') {
          msg = '…wait for the bite!'; msgT = 0.7;
        }
      }
      function onDown() { holdAction = true; pressAction(); }
      function onUp() { holdAction = false; }
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      const onLeave = () => { holdAction = false; };
      v.canvas.addEventListener('pointerleave', onLeave);
      reset();
      return {
        onKey(key, down) {
          if (key === ' ') { if (down && !holdAction) { holdAction = true; pressAction(); } else if (!down) holdAction = false; }
          if (key === 'ArrowDown' || key === 's') { holdAction = down; if (down) pressAction(); }
        },
        step(dt) {
          if (timeLeft > 0) {
            const before = Math.ceil(timeLeft);
            timeLeft -= dt;
            if (Math.ceil(Math.max(0, timeLeft)) !== before) hud();
            if (timeLeft <= 0) { timeLeft = 0; api.saveBest(score); hud(); return; }
          } else return;
          if (msgT > 0) msgT -= dt;
          castZone = Math.max(0.09, 0.17 - catches * 0.012);
          if (phase === 'cast') {
            needle += needleDir * dt * (0.85 + catches * 0.07);
            if (needle > 1) { needle = 1; needleDir = -1; }
            if (needle < 0) { needle = 0; needleDir = 1; }
          } else if (phase === 'wait') {
            waitT -= dt;
            if (waitT <= 0 && biteWindow <= 0) { biteWindow = 0.95; msg = 'BITE! Press now!'; msgT = 0.95; }
            else if (biteWindow > 0) {
              biteWindow -= dt;
              if (biteWindow <= 0) { phase = 'cast'; needle = 0; needleDir = 1; castQuality = 0; msg = 'It got away… cast again'; msgT = 1.1; hud(); }
            }
          } else if (phase === 'reel' && reel) {
            reel.surgeT -= dt;
            if (!reel.surge && reel.surgeT <= 0) { reel.surge = true; reel.surgeDur = rnd(0.8, 1.5); fishDir = Math.random() < 0.5 ? -1 : 1; }
            if (reel.surge) {
              reel.surgeDur -= dt;
              reel.x += fishDir * 90 * dt;
              if (reel.surgeDur <= 0) { reel.surge = false; reel.surgeT = rnd(1.1, 2.4); }
            }
            reel.x = clamp(reel.x, 170, 440);
            if (holdAction) {
              reel.progress += (reel.surge ? 5 : 15) * dt;
              reel.tension += (reel.surge ? 42 : 17) * dt;
            } else {
              reel.tension -= 34 * dt;
              reel.progress -= 2.2 * dt;
            }
            reel.tension = clamp(reel.tension, 0, 115);
            reel.progress = clamp(reel.progress, 0, 100);
            if (reel.tension >= 100) {
              reel.over += dt; snapT = reel.over;
              if (reel.over > 0.55) { phase = 'cast'; reel = null; needle = 0; needleDir = 1; castQuality = 0; msg = 'Line snapped! 💥 Cast again'; msgT = 1.4; hud(); return; }
            } else reel.over = 0;
            if (reel.progress >= 100) {
              const tier = clamp(Math.floor(castQuality + rnd(0, 2.4) + catches * 0.12), 0, FISH.length - 1);
              const f = FISH[tier];
              const pts = f.pts + castQuality * 25;
              score += pts; catches++;
              msg = 'Caught ' + f.name + ' +' + pts; msgT = 2.0;
              phase = 'cast'; reel = null; needle = 0; needleDir = 1; castQuality = 0;
              api.saveBest(score); hud();
            }
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const dark = document.documentElement.classList.contains('dark');
          c.fillStyle = P.sky; c.globalAlpha = 0.3; c.fillRect(0, 0, W, 150); c.globalAlpha = 1;
          c.fillStyle = dark ? '#164e63' : '#7dd3fc'; c.fillRect(0, 140, W, H - 140);
          c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2;
          for (let i = 0; i < 5; i++) {
            const y = 170 + i * 34, off = (performance.now() / 30 + i * 70) % 90;
            c.beginPath();
            for (let x = -off; x < W; x += 90) c.arc(x + 22, y, 22, Math.PI, 0);
            c.stroke();
          }
          // dock + fisher
          c.fillStyle = '#92400e'; c.fillRect(0, 150, 150, 12);
          c.font = '30px system-ui'; c.textAlign = 'center';
          c.fillText('🧑‍🎣', 52, 150);
          const bobX = phase === 'reel' && reel ? reel.x : 300;
          const bobY = phase === 'reel' && reel ? 205 + Math.sin(performance.now() / 180) * 5 : 185 + Math.sin(performance.now() / 300) * 3;
          c.strokeStyle = P.ink; c.lineWidth = 1.5;
          c.beginPath(); c.moveTo(66, 118); c.quadraticCurveTo(180, 110, bobX, bobY); c.stroke();
          if (phase !== 'cast') { c.fillStyle = '#e11d48'; c.beginPath(); c.arc(bobX, bobY, 6, 0, 7); c.fill(); }
          if (phase === 'reel' && reel) {
            c.font = '34px system-ui';
            c.fillText('🐟', reel.x, 215 + Math.sin(performance.now() / 140) * 6 + (reel.surge ? -6 : 0));
          } else if (phase === 'wait') {
            c.font = '26px system-ui'; c.fillText('🐠', bobX + 24, bobY + 22);
          }
          c.fillStyle = P.ink; c.font = 'bold 13px system-ui'; c.textAlign = 'left';
          let line1 = '', line2 = '';
          if (phase === 'cast') { line1 = 'Cast timing: stop the needle in the green!'; line2 = 'Space / tap to cast'; }
          else if (phase === 'wait') { line1 = biteWindow > 0 ? '🐟 BITE — press Space / tap NOW!' : 'Waiting for a bite… watch the bobber'; line2 = 'Too slow and it slips away'; }
          else if (phase === 'reel' && reel) { line1 = reel.surge ? '🌊 SURGE ' + (fishDir < 0 ? '◀' : '▶') + ' — let go or the line snaps!' : 'Hold Space / press to reel in'; line2 = 'Ease off during surges to keep tension safe'; }
          c.fillText(line1, 12, 24); c.fillStyle = P.muted; c.font = '11px system-ui'; c.fillText(line2, 12, 42);
          if (phase === 'cast') {
            const bx = 90, bw = W - 180, by = 96;
            c.fillStyle = P.panel; c.fillRect(bx, by, bw, 16);
            c.fillStyle = P.ok; c.fillRect(bx + (0.5 - castZone / 2) * bw, by, castZone * bw, 16);
            c.fillStyle = '#fbbf24'; c.fillRect(bx + 0.5 * bw - 2, by - 3, 4, 22);
            c.fillStyle = P.ink;
            const nx = bx + needle * bw;
            c.beginPath(); c.moveTo(nx, by - 4); c.lineTo(nx - 7, by - 16); c.lineTo(nx + 7, by - 16); c.fill();
          }
          if (phase === 'reel' && reel) {
            // progress + tension bars
            c.fillStyle = P.panel; c.fillRect(60, 292, W - 120, 12); c.fillRect(60, 314, W - 120, 12);
            c.fillStyle = P.ok; c.fillRect(60, 292, (W - 120) * reel.progress / 100, 12);
            c.fillStyle = reel.tension > 78 ? P.bad : reel.tension > 55 ? P.amber : P.accent;
            c.fillRect(60, 314, (W - 120) * clamp(reel.tension, 0, 100) / 100, 12);
            c.fillStyle = P.ink; c.font = 'bold 11px system-ui'; c.textAlign = 'left';
            c.fillText('Catch', 14, 302); c.fillText('Tension', 14, 324);
          }
          if (msgT > 0 && msg) {
            c.fillStyle = P.ink; c.font = 'bold 17px system-ui'; c.textAlign = 'center';
            c.fillText(msg, W / 2, 66);
          }
          if (timeLeft <= 0) overlay(c, W, H, 'Time up: ' + score, catches + ' fish caught — Restart to fish again');
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointercancel', onUp); v.canvas.removeEventListener('pointerleave', onLeave);
        }
      };
    }
  });

  // ----------------------------- SNOWBALLDUEL -----------------------------
  ARCADE.register('snowballduel', {
    name: 'Snowball Duel', icon: '⛄', desc: 'Slingshot snowball battle vs the CPU fort',
    init(api) {
      const W = 560, H = 360;
      const v = api.makeCanvas(W, H);
      const GROUND = 318;
      let proj, turn, wind, angle, power, pHp, eHp, score, over, winner, dragging, dragStart, dragCur, msg, msgT, cpuT;
      const YOU = { x: 78, fortX: 34, fortW: 96 };
      const FOE = { x: 482, fortX: 430, fortW: 96 };
      function fortTopY(foe) { return GROUND - 56; }
      function headPos(foe) { return foe ? { x: FOE.x, y: GROUND - 92 } : { x: YOU.x, y: GROUND - 92 }; }
      function reset() {
        proj = null; turn = 'you'; wind = Math.round(rnd(-55, 55)); angle = 42; power = 0.6;
        pHp = 3; eHp = 3; score = 0; over = false; winner = ''; dragging = false; msg = ''; msgT = 0; cpuT = 0; hud();
      }
      function hud(extra) {
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>You ' + '⬜'.repeat(pHp) + ' CPU ' + '⬜'.repeat(eHp) + '</span><span>Wind ' + (wind === 0 ? '0' : wind > 0 ? '▶' : '◀') + Math.abs(wind) + '</span>' + (extra || (over ? '<span class="font-bold">' + (winner === 'you' ? 'You win!' : 'CPU wins') + '</span>' : turn === 'cpu' ? '<span>CPU aiming…</span>' : '<span>Your throw — drag &amp; release</span>'))
        }));
      }
      function throwBall(from, vel, who) {
        proj = { x: from.x, y: from.y, vx: vel.vx, vy: vel.vy, who: who, r: 9 };
      }
      function playerVel() {
        const a = angle * Math.PI / 180, sp = 200 + power * 420;
        return { vx: Math.cos(a) * sp, vy: -Math.sin(a) * sp };
      }
      function cpuCompute() {
        const from = headPos(true);
        const target = headPos(false);
        let bestVel = { vx: -380, vy: -300 }, bestErr = 1e18;
        for (let ai = 118; ai <= 168; ai += 2) {
          for (let pw = 0.35; pw <= 1; pw += 0.05) {
            const a = ai * Math.PI / 180, sp = 200 + pw * 420;
            const ivx = Math.cos(a) * sp, ivy = -Math.sin(a) * sp;
            let vx = ivx, vy = ivy, x = from.x, y = from.y, minErr = 1e18;
            for (let i = 0; i < 220; i++) {
              const h = 0.03; vy += 720 * h; vx += wind * h * 0.6; x += vx * h; y += vy * h;
              const errI = dist(x, y, target.x, target.y);
              if (errI < minErr) minErr = errI;
              if (y > GROUND) break;
            }
            if (minErr < bestErr) { bestErr = minErr; bestVel = { vx: ivx, vy: ivy }; }
          }
        }
        // aim error shrinks as the CPU loses hearts
        const errDeg = (4 - eHp) * 1.4 + rnd(-1, 1);
        const cur = Math.atan2(-bestVel.vy, bestVel.vx) + errDeg * Math.PI / 180;
        const sp = Math.hypot(bestVel.vx, bestVel.vy) * rnd(0.97, 1.03);
        return { vx: Math.cos(cur) * sp, vy: -Math.sin(cur) * sp };
      }
      function endTurn() {
        proj = null;
        if (pHp <= 0 || eHp <= 0) {
          over = true; winner = pHp > 0 ? 'you' : 'cpu';
          if (winner === 'you') score += 500;
          api.saveBest(score); hud(); return;
        }
        wind = Math.round(rnd(-55, 55));
        turn = turn === 'you' ? 'cpu' : 'you';
        cpuT = turn === 'cpu' ? 0.9 : 0;
        hud();
      }
      function onDown(e) {
        if (over || turn !== 'you' || proj) return;
        dragging = true; dragStart = api.pointerPos(e, v.canvas, W, H); dragCur = dragStart;
      }
      const onMove = (e) => { if (dragging) dragCur = api.pointerPos(e, v.canvas, W, H); };
      function onUp(e) {
        if (!dragging) return; dragging = false;
        if (over || turn !== 'you' || proj) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        const dx = p.x - dragStart.x, dy = dragStart.y - p.y;
        if (Math.hypot(dx, dy) > 14) {
          angle = clamp(Math.atan2(dy, dx) * 180 / Math.PI, 5, 85);
          power = clamp(Math.hypot(dx, dy) / 240, 0.1, 1);
          throwBall(headPos(false), playerVel(), 'you');
        }
      }
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      reset();
      return {
        onKey(key, down) {
          if (!down || over || turn !== 'you' || proj) return;
          if (key === 'ArrowUp' || key === 'w') angle = clamp(angle + 2, 5, 85);
          else if (key === 'ArrowDown' || key === 's') angle = clamp(angle - 2, 5, 85);
          else if (key === 'ArrowRight' || key === 'd') power = clamp(power + 0.04, 0.05, 1);
          else if (key === 'ArrowLeft' || key === 'a') power = clamp(power - 0.04, 0.05, 1);
          else if (key === ' ') throwBall(headPos(false), playerVel(), 'you');
        },
        step(dt) {
          if (msgT > 0) msgT -= dt;
          if (over) return;
          if (turn === 'cpu' && !proj) {
            cpuT -= dt;
            if (cpuT <= 0) throwBall(headPos(true), cpuCompute(), 'cpu');
            return;
          }
          if (!proj) return;
          for (let s = 0; s < 3; s++) {
            const h = dt / 3;
            proj.vy += 720 * h; proj.vx += wind * h * 0.6;
            proj.x += proj.vx * h; proj.y += proj.vy * h;
            const foeHead = headPos(true), youHead = headPos(false);
            const hitCircle = (hx, hy, r) => dist(proj.x, proj.y, hx, hy) < r + proj.r;
            if (proj.who === 'you' && hitCircle(foeHead.x, foeHead.y, 17)) {
              eHp--; score += 150; msg = 'Direct hit! +150'; msgT = 1.4; endTurn(); return;
            }
            if (proj.who === 'cpu' && hitCircle(youHead.x, youHead.y, 17)) {
              pHp--; score = Math.max(0, score - 50); msg = 'Hit! Your snowman wobbles…'; msgT = 1.4; endTurn(); return;
            }
            // fort blocks (splatters harmlessly)
            const inFort = (fx, fw) => proj.x > fx && proj.x < fx + fw && proj.y > fortTopY() && proj.y < GROUND;
            if (inFort(YOU.fortX, YOU.fortW) || inFort(FOE.fortX, FOE.fortW)) { msg = 'Splat on the fort!'; msgT = 1.0; endTurn(); return; }
            if (proj.y >= GROUND - 2 || proj.x < -20 || proj.x > W + 20) { msg = 'Missed…'; msgT = 0.9; endTurn(); return; }
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const dark = document.documentElement.classList.contains('dark');
          c.fillStyle = dark ? '#1e3a5f' : '#bae6fd'; c.fillRect(0, 0, W, H);
          c.fillStyle = '#f8fafc'; c.fillRect(0, GROUND, W, H - GROUND);
          c.fillStyle = dark ? '#e2e8f0' : '#fff';
          for (let i = 0; i < 40; i++) c.fillRect((i * 137) % W, (i * 53) % (GROUND - 30), 3, 3);
          // trajectory preview
          if (!over && turn === 'you' && !proj) {
            let vel = playerVel();
            if (dragging && dragCur && dist(dragCur.x, dragCur.y, dragStart.x, dragStart.y) > 10) {
              const dx = dragCur.x - dragStart.x, dy = dragStart.y - dragCur.y;
              const a = clamp(Math.atan2(dy, dx), 0.1, 1.45), sp = 200 + clamp(Math.hypot(dx, dy) / 240, 0.1, 1) * 420;
              vel = { vx: Math.cos(a) * sp, vy: -Math.sin(a) * sp };
            }
            const from = headPos(false);
            let px = from.x, py = from.y, pvx = vel.vx, pvy = vel.vy;
            c.fillStyle = P.accent;
            for (let i = 0; i < 30; i++) {
              const h = 0.05; pvy += 720 * h; pvx += wind * h * 0.6; px += pvx * h; py += pvy * h;
              if (py > GROUND) break;
              if (i % 2 === 0) { c.beginPath(); c.arc(px, py, 2.2, 0, 7); c.fill(); }
            }
          }
          // forts + snowmen
          [[YOU, false], [FOE, true]].forEach(pair => {
            const F = pair[0], foe = pair[1];
            c.fillStyle = '#f1f5f9';
            rr(c, F.fortX, fortTopY(), F.fortW, GROUND - fortTopY(), 6); c.fill();
            c.strokeStyle = P.line; c.lineWidth = 1.5; c.stroke();
            [-6, 16, 38, 60, 82].forEach(off => { c.beginPath(); c.arc(F.fortX + off + 8, fortTopY() - 2, 9, 0, 7); c.fill(); });
            const hp = foe ? eHp : pHp;
            c.fillStyle = '#fff';
            c.beginPath(); c.arc(F.x, GROUND - 72, 17, 0, 7); c.fill();
            c.beginPath(); c.arc(F.x, GROUND - 92, 12, 0, 7); c.fill();
            c.strokeStyle = P.line; c.stroke();
            c.fillStyle = '#111827';
            c.beginPath(); c.arc(F.x - 4, GROUND - 94, 1.8, 0, 7); c.arc(F.x + 4, GROUND - 94, 1.8, 0, 7); c.fill();
            c.fillStyle = '#f97316';
            c.beginPath();
            if (foe) { c.moveTo(F.x - 13, GROUND - 90); c.lineTo(F.x - 24, GROUND - 88); c.lineTo(F.x - 13, GROUND - 86); }
            else { c.moveTo(F.x + 13, GROUND - 90); c.lineTo(F.x + 24, GROUND - 88); c.lineTo(F.x + 13, GROUND - 86); }
            c.fill();
            // hp pips
            for (let i = 0; i < 3; i++) {
              c.fillStyle = i < hp ? '#e11d48' : 'rgba(120,120,120,0.35)';
              c.beginPath(); c.arc(F.x - 16 + i * 16, GROUND - 124, 6, 0, 7); c.fill();
            }
          });
          if (proj) {
            c.fillStyle = '#fff';
            c.beginPath(); c.arc(proj.x, proj.y, proj.r, 0, 7); c.fill();
            c.strokeStyle = P.line; c.stroke();
          }
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText((turn === 'you' ? '🧍 Your throw: drag & release (or arrows + Space)' : '🤖 CPU fort aiming…') + ' · Wind ' + (wind > 0 ? '▶' : wind < 0 ? '◀' : '·') + Math.abs(wind), 12, 20);
          if (msgT > 0 && msg) { c.font = 'bold 18px system-ui'; c.textAlign = 'center'; c.fillText(msg, W / 2, 48); }
          if (over) overlay(c, W, H, winner === 'you' ? 'You win! 🏆' : 'CPU wins', 'Score ' + score + ' — Restart for a rematch');
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp); v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // ----------------------------- GARDENDEFENSE -----------------------------
  ARCADE.register('gardendefense', {
    name: 'Garden Defense', icon: '🌻', desc: 'Plant defenders in lanes vs incoming bugs',
    init(api) {
      const W = 560, H = 400;
      const v = api.makeCanvas(W, H);
      const LANES = 5, LANE_Y = [92, 156, 220, 284, 348], COLS = [70, 132, 194, 256, 318];
      let plants, bugs, peas, sun, score, lives, spawnT, elapsed, over, selected, kills, hudT;
      const COST = { pea: 50, sun: 25 };
      function reset() {
        plants = []; bugs = []; peas = []; sun = 80; score = 0; lives = 5; spawnT = 1.2;
        elapsed = 0; over = false; selected = 'pea'; kills = 0; hudT = 0; hud();
      }
      function hud(extra) {
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>☀️ <b>' + Math.floor(sun) + '</b></span><span>❤️ <b>' + lives + '</b></span><span>Bugs <b>' + kills + '</b></span>' + (extra || (over ? '<span class="font-bold">Garden overrun</span>' : ''))
        }));
      }
      function plantAt(col, lane) {
        if (plants.some(p => p.col === col && p.lane === lane)) return;
        const cost = COST[selected];
        if (sun < cost) { hud('<span class="font-bold">Need ☀️ ' + cost + ' — wait for more sun</span>'); return; }
        sun -= cost;
        plants.push({ col: col, lane: lane, type: selected, hp: 12, timer: selected === 'pea' ? rnd(0.2, 0.7) : 2.5, wiggle: rnd(0, 6) });
        hud();
      }
      function onDown(e) {
        if (over) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        // palette buttons (top strip)
        if (p.y < 44) {
          if (p.x < 190) selected = 'pea';
          else if (p.x < 350) selected = 'sun';
          hud(); return;
        }
        let bestCol = -1, bestLane = -1, bd = 1e9;
        COLS.forEach((x, ci) => LANE_Y.forEach((y, li) => { const d = dist(p.x, p.y, x, y); if (d < bd) { bd = d; bestCol = ci; bestLane = li; } }));
        if (bd < 46) plantAt(bestCol, bestLane);
      }
      v.canvas.addEventListener('pointerdown', onDown);
      reset();
      return {
        onKey(key, down) {
          if (!down || over) return;
          if (key === '1') { selected = 'pea'; hud(); }
          else if (key === '2') { selected = 'sun'; hud(); }
        },
        step(dt) {
          if (over) return;
          elapsed += dt;
          sun += 7 * dt;
          hudT -= dt;
          if (hudT <= 0) { hudT = 0.5; hud(); }
          // spawning escalates
          spawnT -= dt;
          if (spawnT <= 0) {
            const lane = Math.floor(Math.random() * LANES);
            const wave = Math.floor(elapsed / 22);
            bugs.push({ lane: lane, x: W + 24, hp: 3 + wave, maxHp: 3 + wave, speed: rnd(20, 28) + wave * 2.5, eatT: 0, wob: rnd(0, 6) });
            spawnT = Math.max(1.15, 2.9 - elapsed * 0.018) * rnd(0.8, 1.25);
          }
          // plants shoot / generate
          const laneHasBug = lane => bugs.some(b => b.lane === lane && b.x > COLS[3]);
          plants.forEach(pl => {
            pl.timer -= dt;
            if (pl.type === 'pea') {
              if (pl.timer <= 0 && bugs.some(b => b.lane === pl.lane && b.x > COLS[pl.col])) {
                peas.push({ lane: pl.lane, x: COLS[pl.col] + 18, y: LANE_Y[pl.lane] - 6 });
                pl.timer = 1.15;
              } else if (pl.timer <= 0) pl.timer = 0.15;
            } else if (pl.timer <= 0) { sun += 25; pl.timer = 6; hud(); }
          });
          peas.forEach(pe => { pe.x += 270 * dt; });
          for (let i = peas.length - 1; i >= 0; i--) {
            const pe = peas[i];
            let consumed = false;
            for (let j = bugs.length - 1; j >= 0; j--) {
              const b = bugs[j];
              if (b.lane === pe.lane && Math.abs(b.x - pe.x) < 17) {
                b.hp--; consumed = true;
                if (b.hp <= 0) { bugs.splice(j, 1); kills++; score += 20; api.saveBest(score); hud(); }
                break;
              }
            }
            if (consumed || pe.x > W + 10) peas.splice(i, 1);
          }
          // bugs march, stop to eat plants, breach the house
          for (let i = bugs.length - 1; i >= 0; i--) {
            const b = bugs[i];
            const y = LANE_Y[b.lane];
            const prey = plants.find(pl => pl.lane === b.lane && Math.abs(b.x - (COLS[pl.col] + 22)) < 20 && b.x > COLS[pl.col]);
            if (prey) {
              prey.hp -= 5 * dt;
              b.eatT += dt;
              if (prey.hp <= 0) plants = plants.filter(pl => pl !== prey);
            } else {
              b.x -= b.speed * dt;
            }
            if (b.x < 38) {
              bugs.splice(i, 1); lives--; hud();
              if (lives <= 0) { over = true; api.saveBest(score); hud(); return; }
            }
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const dark = document.documentElement.classList.contains('dark');
          c.fillStyle = dark ? '#3f2d14' : '#fde68a'; c.fillRect(0, 0, W, 46);
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText('☀️ ' + Math.floor(sun), 12, 28);
          // palette
          [['pea', '🌱 Pea shooter · 50☀️ (1)', 24], ['sun', '🌻 Sunflower · 25☀️ (2)', 200]].forEach(b => {
            const active = selected === b[0];
            c.fillStyle = active ? P.accent : P.panel;
            rr(c, b[2] - 8, 8, 168, 28, 7); c.fill();
            c.fillStyle = active ? '#fff' : P.ink; c.font = 'bold 12px system-ui';
            c.fillText(b[1], b[2], 27);
          });
          c.fillStyle = dark ? '#14532d' : '#bbf7d0'; c.fillRect(0, 46, W, H - 46);
          LANE_Y.forEach((y, li) => {
            c.fillStyle = li % 2 ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.08)';
            c.fillRect(30, y - 28, W - 34, 56);
            c.fillStyle = 'rgba(0,0,0,0.25)';
            c.fillRect(30, y + 22, W - 34, 2);
          });
          // house
          c.font = '34px system-ui'; c.textAlign = 'center';
          c.fillText('🏠', 22, 240);
          // planting cells hint
          COLS.forEach(x => LANE_Y.forEach(y => {
            c.strokeStyle = 'rgba(0,0,0,0.18)'; c.lineWidth = 1;
            c.strokeRect(x - 24, y - 24, 48, 48);
          }));
          plants.forEach(pl => {
            const x = COLS[pl.col], y = LANE_Y[pl.lane];
            c.font = '30px system-ui'; c.textAlign = 'center';
            c.fillText(pl.type === 'pea' ? '🌱' : '🌻', x, y + 12 + Math.sin(performance.now() / 400 + pl.wiggle) * 1.5);
            if (pl.type === 'pea') {
              c.fillStyle = '#16a34a'; c.beginPath(); c.arc(x + 14, y - 8, 5, 0, 7); c.fill();
            }
          });
          peas.forEach(pe => {
            c.fillStyle = '#22c55e';
            c.beginPath(); c.arc(pe.x, pe.y, 5, 0, 7); c.fill();
          });
          bugs.forEach(b => {
            const y = LANE_Y[b.lane] + Math.sin(performance.now() / 160 + b.wob) * 2;
            c.font = '28px system-ui'; c.textAlign = 'center';
            c.fillText(b.eatT > 0.05 && Math.floor(performance.now() / 180) % 2 ? '🐛' : '🐞', b.x, y + 10);
            // hp bar
            c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(b.x - 14, y - 26, 28, 4);
            c.fillStyle = '#e11d48'; c.fillRect(b.x - 14, y - 26, 28 * clamp(b.hp / b.maxHp, 0, 1), 4);
          });
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText('Click a plot to plant · bugs march left — don\'t let them reach 🏠', 12, 62);
          if (over) overlay(c, W, H, 'Garden overrun: ' + score, kills + ' bugs squashed — Restart to regrow');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
      };
    }
  });

  // ------------------------------- SKYDIVE -------------------------------
  ARCADE.register('skydive', {
    name: 'Sky Dive', icon: '🪂', desc: 'Steer through rings, flare for a soft landing',
    init(api) {
      const W = 480, H = 420;
      const v = api.makeCanvas(W, H);
      const TOTAL = 2600;
      let player, rings, clouds, fallen, fallSpeed, score, combo, ringT, cloudT, over, crashed, keys = {}, padX, msg, msgT, chute;
      function reset() {
        player = { x: W / 2, y: 96 }; rings = []; clouds = [];
        fallen = 0; fallSpeed = 110; score = 0; combo = 0; ringT = 1.0; cloudT = 2.0;
        over = false; crashed = false; keys = {}; padX = 0; msg = ''; msgT = 0; chute = false; hud();
      }
      function hud(extra) {
        const alt = Math.max(0, TOTAL - fallen);
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>Altitude <b>' + Math.round(alt) + 'm</b></span><span>Ring ×<b>' + combo + '</b></span><span>' + Math.round(fallSpeed * 3.6) + ' km/h</span>' + (extra || (over ? '<span class="font-bold">' + (crashed ? 'Crashed!' : 'Landed!') + '</span>' : ''))
        }));
      }
      const onMove = (e) => {
        if (over) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        player.x = clamp(p.x, 26, W - 26);
      };
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerdown', onMove);
      reset();
      return {
        onKey(key, down) {
          keys[key] = down;
          if (key === ' ') chute = down;
        },
        step(dt) {
          if (over) return;
          if (msgT > 0) msgT -= dt;
          const steer = 330 * dt;
          if (keys.ArrowLeft || keys.a) player.x -= steer;
          if (keys.ArrowRight || keys.d) player.x += steer;
          player.x = clamp(player.x, 26, W - 26);
          // fall speed: gravity builds it, parachute/flare bleeds it
          const target = chute ? Math.max(85, fallSpeed - 260 * dt) : Math.min(330, fallSpeed + 150 * dt);
          fallSpeed += (target - fallSpeed) * Math.min(1, dt * 6);
          fallen += fallSpeed * dt * 2.2;
          // spawn rings & storm clouds above, they scroll down past the diver
          ringT -= dt; cloudT -= dt;
          if (ringT <= 0 && fallen < TOTAL - 350) {
            rings.push({ x: rnd(54, W - 54), y: -40, r: 32, done: false });
            ringT = rnd(1.5, 2.3);
          }
          if (cloudT <= 0 && fallen < TOTAL - 450) {
            const n = 2 + Math.floor(Math.random() * 2);
            for (let i = 0; i < n; i++) clouds.push({ x: clamp(rnd(40, W - 40), 30, W - 30) + rnd(-46, 46), y: -50 - i * 26, r: rnd(26, 40), hit: false });
            cloudT = rnd(2.4, 3.8);
          }
          rings.forEach(r => {
            r.y += fallSpeed * dt * 1.55;
            if (!r.done && r.y > player.y) {
              r.done = true;
              if (dist(player.x, player.y, r.x, r.y) < r.r + 16) {
                combo++; const pts = 80 + combo * 20; score += pts;
                msg = 'Ring! +' + pts; msgT = 1.0; api.saveBest(score);
              } else { combo = 0; msg = 'Missed ring'; msgT = 0.8; }
              hud();
            }
          });
          rings = rings.filter(r => r.y < H + 60);
          clouds.forEach(cl => {
            cl.y += fallSpeed * dt * 1.55;
            if (!cl.hit && dist(player.x, player.y, cl.x, cl.y) < cl.r + 14) {
              cl.hit = true; combo = 0;
              fallSpeed = Math.min(360, fallSpeed + 90);
              player.x += (player.x < cl.x ? -46 : 46);
              msg = '🌩 Storm turbulence!'; msgT = 1.2; hud();
            }
          });
          clouds = clouds.filter(cl => cl.y < H + 70);
          if (fallen >= TOTAL - 430 && !padX) padX = rnd(110, W - 110);
          if (fallen >= TOTAL) {
            over = true;
            const speedAtGround = fallSpeed * 2.2;
            crashed = speedAtGround > 210;
            const landingBonus = crashed ? 0 : Math.max(40, Math.round(420 - Math.abs(player.x - padX) * 1.6) + (speedAtGround < 120 ? 150 : 0));
            score += landingBonus;
            msg = crashed ? 'Too fast — crashed! 💥' : 'Soft landing +' + landingBonus + ' 🪂';
            msgT = 3; api.saveBest(score); hud();
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const dark = document.documentElement.classList.contains('dark');
          const alt = Math.max(0, TOTAL - fallen);
          const grad = c.createLinearGradient(0, 0, 0, H);
          grad.addColorStop(0, dark ? '#0c1a33' : '#7dd3fc'); grad.addColorStop(1, dark ? '#1e293b' : '#e0f2fe');
          c.fillStyle = grad; c.fillRect(0, 0, W, H);
          // distant clouds parallax
          c.fillStyle = 'rgba(255,255,255,0.5)';
          for (let i = 0; i < 6; i++) {
            const y = ((i * 97 + fallen * 0.35) % (H + 80)) - 40;
            const x = 40 + (i * 83) % (W - 80);
            c.beginPath(); c.ellipse(x, y, 34, 13, 0, 0, 7); c.fill();
          }
          // ground + landing pad when close
          if (alt < 430) {
            const gy = H - 44 - (430 - alt) * 0.06;
            c.fillStyle = dark ? '#14532d' : '#86efac'; c.fillRect(0, gy, W, H - gy);
            c.fillStyle = '#fbbf24';
            c.fillRect(padX - 52, gy, 104, 8);
            c.fillStyle = P.ink; c.font = 'bold 10px system-ui'; c.textAlign = 'center';
            c.fillText('◎ TARGET ◎', padX, gy - 6);
            c.fillText('Flare with Space near the ground!', W / 2, gy - 22);
          }
          rings.forEach(r => {
            c.strokeStyle = r.done ? P.muted : '#f59e0b'; c.lineWidth = 6;
            c.beginPath(); c.arc(r.x, r.y, r.r, 0, 7); c.stroke();
            c.strokeStyle = '#fff'; c.lineWidth = 2;
            c.beginPath(); c.arc(r.x, r.y, r.r - 5, 0, 7); c.stroke();
          });
          clouds.forEach(cl => {
            c.fillStyle = cl.hit ? 'rgba(100,116,139,0.75)' : 'rgba(71,85,105,0.9)';
            c.beginPath();
            c.arc(cl.x - cl.r * 0.5, cl.y + 6, cl.r * 0.55, 0, 7);
            c.arc(cl.x, cl.y - 6, cl.r * 0.7, 0, 7);
            c.arc(cl.x + cl.r * 0.5, cl.y + 6, cl.r * 0.55, 0, 7);
            c.fill();
            c.font = '15px system-ui'; c.textAlign = 'center';
            c.fillText('⛈️', cl.x, cl.y + 4);
          });
          // diver
          const px = player.x, py = player.y;
          if (chute) {
            c.strokeStyle = P.ink; c.lineWidth = 1.5;
            c.beginPath(); c.arc(px, py - 44, 34, Math.PI, 0); c.stroke();
            c.fillStyle = '#e11d48';
            c.beginPath(); c.arc(px, py - 44, 34, Math.PI, 0); c.lineTo(px - 34, py - 44); c.fill();
            c.strokeStyle = P.ink;
            c.beginPath(); c.moveTo(px - 30, py - 46); c.lineTo(px, py); c.moveTo(px + 30, py - 46); c.lineTo(px, py); c.stroke();
          }
          c.font = '30px system-ui'; c.textAlign = 'center';
          c.fillText(crashed ? '💥' : '🪂', px, py + 10);
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText('Altitude ' + Math.round(alt) + ' m · steer ◀ ▶ / drag · hold Space to parachute', 12, 20);
          c.font = '11px system-ui'; c.fillStyle = P.muted;
          c.fillText('Through rings +80… · avoid ⛈️ clouds · land slow, on the pad', 12, 36);
          if (msgT > 0 && msg) { c.fillStyle = P.ink; c.font = 'bold 17px system-ui'; c.textAlign = 'center'; c.fillText(msg, W / 2, 120); }
          if (over) overlay(c, W, H, crashed ? 'Crashed! 💥' : 'You landed! 🪂', 'Score ' + score + ' — Restart to jump again');
        },
        destroy() { v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerdown', onMove); }
      };
    }
  });

  // ----------------------------- TRAINSWITCH -----------------------------
  ARCADE.register('trainswitch', {
    name: 'Train Switch', icon: '🚆', desc: 'Flip switches — right-color stations, no crashes',
    init(api) {
      const W = 560, H = 400;
      const v = api.makeCanvas(W, H);
      const JX = 272, MX = 408;
      const ENTRY_Y = [92, 200, 308];
      const STATION_Y = [92, 200, 308];
      const STATION_COLORS = ['#e11d48', '#2563eb', '#16a34a'];
      const COLOR_NAMES = ['Red', 'Blue', 'Green'];
      // reachable exits per entry: straight = same row, branch = row below (top→mid, mid→bottom, bottom→mid)
      const BRANCH_TO = [1, 2, 1];
      let switches, trains, score, lives, delivered, crashed, spawnT, spawnIdx, over, msg, msgT, elapsed;
      function routePoints(entry, branch) {
        const y = ENTRY_Y[entry];
        const pts = [{ x: -34, y: y }, { x: JX, y: y }];
        if (!branch) pts.push({ x: W - 64, y: y });
        else {
          const ey = STATION_Y[BRANCH_TO[entry]];
          pts.push({ x: MX, y: ey }, { x: W - 64, y: ey });
          if (entry === 2) pts[1] = { x: JX, y: y }; // bottom branch climbs via diagonal to mid line
        }
        return pts;
      }
      function exitRow(entry, branch) { return branch ? BRANCH_TO[entry] : entry; }
      function reset() {
        switches = [false, false, false];
        trains = []; score = 0; lives = 3; delivered = 0; crashed = 0;
        spawnT = 1.0; spawnIdx = 0; over = false; msg = ''; msgT = 0; elapsed = 0;
        hud();
      }
      function hud(extra) {
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>🚆 <b>' + delivered + '</b></span><span>❤️ <b>' + lives + '</b></span>' + (extra || (over ? '<span class="font-bold">Switchyard closed</span>' : ''))
        }));
      }
      function spawnTrain() {
        // keep entries clear-ish
        const order = [0, 1, 2, 1, 0, 2];
        const entry = order[spawnIdx % order.length]; spawnIdx++;
        if (trains.some(t => t.entry === entry && t.x < 90)) return;
        // color must be reachable from this entry (straight or branch)
        const options = [entry, BRANCH_TO[entry]];
        const colorIdx = options[Math.floor(Math.random() * options.length)];
        trains.push({
          entry: entry, colorIdx: colorIdx,
          pts: [{ x: -34, y: ENTRY_Y[entry] }, { x: JX, y: ENTRY_Y[entry] }],
          seg: 0, x: -34, y: ENTRY_Y[entry], speed: rnd(52, 68), decided: false, exitRow: null, dead: false
        });
      }
      function decide(tr) {
        const branch = switches[tr.entry];
        tr.exitRow = exitRow(tr.entry, branch);
        const ey = STATION_Y[tr.exitRow];
        if (!branch) tr.pts.push({ x: W - 64, y: ENTRY_Y[tr.entry] });
        else tr.pts.push({ x: MX, y: ey }, { x: W - 64, y: ey });
        tr.decided = true;
      }
      function onDown(e) {
        if (over) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        ENTRY_Y.forEach((y, i) => { if (dist(p.x, p.y, JX, y) < 34) { switches[i] = !switches[i]; hud(); } });
      }
      v.canvas.addEventListener('pointerdown', onDown);
      reset();
      return {
        onKey(key, down) {
          if (!down || over) return;
          const n = parseInt(key, 10);
          if (n >= 1 && n <= 3) { switches[n - 1] = !switches[n - 1]; hud(); }
          else if (key === 'ArrowUp') { switches[0] = !switches[0]; hud(); }
          else if (key === 'ArrowDown') { switches[2] = !switches[2]; hud(); }
          else if (key === 'ArrowLeft' || key === 'ArrowRight') { switches[1] = !switches[1]; hud(); }
        },
        step(dt) {
          if (over) return;
          if (msgT > 0) msgT -= dt;
          elapsed += dt;
          spawnT -= dt;
          if (spawnT <= 0) { spawnTrain(); spawnT = Math.max(3.2, 5.2 - elapsed * 0.012) * rnd(0.85, 1.15); }
          trains.forEach(tr => {
            if (tr.dead) return;
            const target = tr.pts[tr.seg + 1];
            if (!target) return;
            const dx = target.x - tr.x, dy = target.y - tr.y, d = Math.hypot(dx, dy);
            const move = tr.speed * dt;
            if (d <= move) {
              tr.x = target.x; tr.y = target.y; tr.seg++;
              if (!tr.decided && tr.seg === 1) decide(tr);
              if (tr.seg >= tr.pts.length - 1 || !tr.pts[tr.seg + 1]) {
                // arrived at a station (end of route)
                tr.dead = true; tr.arrived = true;
              }
            } else { tr.x += dx / d * move; tr.y += dy / d * move; }
          });
          // arrivals
          trains.forEach(tr => {
            if (tr.arrived && !tr.settled) {
              tr.settled = true;
              if (tr.exitRow === tr.colorIdx) { delivered++; score += 100; msg = '✓ ' + COLOR_NAMES[tr.colorIdx] + ' train delivered +100'; }
              else { lives--; score = Math.max(0, score - 40); msg = '✗ Wrong station! (' + COLOR_NAMES[tr.colorIdx] + ' train → ' + COLOR_NAMES[tr.exitRow] + ' exit)'; }
              msgT = 1.8; api.saveBest(score); hud();
            }
          });
          // collisions: two live trains too close
          for (let i = 0; i < trains.length; i++) {
            for (let j = i + 1; j < trains.length; j++) {
              const a = trains[i], b = trains[j];
              if (!a.dead && !b.dead && !a.arrived && !b.arrived && dist(a.x, a.y, b.x, b.y) < 34) {
                a.dead = true; b.dead = true; a.crashedOut = true; b.crashedOut = true;
                crashed++; lives--; msg = '💥 Collision! Trains too close'; msgT = 1.8; hud();
              }
            }
          }
          trains = trains.filter(tr => !tr.settled && !tr.crashedOut);
          if (lives <= 0) { lives = 0; over = true; api.saveBest(score); hud(); }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const dark = document.documentElement.classList.contains('dark');
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = dark ? '#1f2937' : '#e2e8f0'; c.fillRect(0, 0, W, 44);
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText('🚆 Flip switches 1·2·3 (or click a lever) so each train reaches its color station', 12, 28);
          // all possible trackwork
          c.lineCap = 'round';
          for (let e = 0; e < 3; e++) {
            const branch = switches[e];
            // straight option faint, chosen option bold
            c.strokeStyle = P.faint; c.lineWidth = 3; c.globalAlpha = branch ? 0.35 : 0.9;
            c.beginPath(); c.moveTo(-6, ENTRY_Y[e]); c.lineTo(W - 64, ENTRY_Y[e]); c.stroke();
            c.globalAlpha = branch ? 0.9 : 0.35;
            const ey = STATION_Y[BRANCH_TO[e]];
            c.beginPath(); c.moveTo(-6, ENTRY_Y[e]); c.lineTo(JX, ENTRY_Y[e]); c.lineTo(MX, ey); c.lineTo(W - 64, ey); c.stroke();
            c.globalAlpha = 1;
            // sleepers on the entry
            c.strokeStyle = dark ? '#475569' : '#94a3b8'; c.lineWidth = 2;
            for (let x = 6; x < JX; x += 18) { c.beginPath(); c.moveTo(x, ENTRY_Y[e] - 7); c.lineTo(x, ENTRY_Y[e] + 7); c.stroke(); }
          }
          // stations
          STATION_Y.forEach((y, i) => {
            c.fillStyle = STATION_COLORS[i];
            rr(c, W - 60, y - 26, 52, 52, 8); c.fill();
            c.fillStyle = '#fff'; c.font = 'bold 10px system-ui'; c.textAlign = 'center';
            c.fillText(COLOR_NAMES[i].toUpperCase(), W - 34, y - 4);
            c.font = '15px system-ui'; c.fillText('🚉', W - 34, y + 14);
          });
          // switches (levers)
          ENTRY_Y.forEach((y, i) => {
            const branch = switches[i];
            c.fillStyle = P.panel;
            c.beginPath(); c.arc(JX, y, 19, 0, 7); c.fill();
            c.strokeStyle = P.accent; c.lineWidth = 2; c.stroke();
            c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'center';
            c.fillText(String(i + 1), JX, y - 24);
            c.font = '13px system-ui';
            c.fillText(branch ? '⤵' : '→', JX, y + 5);
            const ey = STATION_Y[BRANCH_TO[i]];
            c.font = '9px system-ui'; c.fillStyle = P.muted;
            c.fillText(branch ? 'to ' + COLOR_NAMES[BRANCH_TO[i]] : 'to ' + COLOR_NAMES[i], JX, y + 32);
            void ey;
          });
          // trains
          trains.forEach(tr => {
            if (tr.crashedOut) return;
            const ang = Math.atan2((tr.pts[tr.seg + 1] ? tr.pts[tr.seg + 1].y - tr.y : 0), (tr.pts[tr.seg + 1] ? tr.pts[tr.seg + 1].x - tr.x : 1));
            c.save(); c.translate(tr.x, tr.y); c.rotate(ang);
            c.fillStyle = STATION_COLORS[tr.colorIdx];
            rr(c, -24, -11, 48, 22, 6); c.fill();
            c.fillStyle = 'rgba(255,255,255,0.85)';
            rr(c, -6, -8, 24, 16, 3); c.fill();
            c.fillStyle = '#111827';
            c.beginPath(); c.arc(14, -8, 2, 0, 7); c.arc(14, 8, 2, 0, 7); c.arc(-14, -8, 2, 0, 7); c.arc(-14, 8, 2, 0, 7); c.fill();
            c.restore();
            // destination hint flag
            c.fillStyle = STATION_COLORS[tr.colorIdx];
            c.beginPath(); c.moveTo(tr.x - 6, tr.y - 18); c.lineTo(tr.x + 10, tr.y - 13); c.lineTo(tr.x - 6, tr.y - 8); c.fill();
          });
          if (msgT > 0 && msg) {
            c.fillStyle = P.ink; c.font = 'bold 15px system-ui'; c.textAlign = 'center';
            c.fillText(msg, W / 2, 64);
          }
          c.fillStyle = P.muted; c.font = '11px system-ui'; c.textAlign = 'left';
          c.fillText('Watch the lever labels: → straight exit, ⤵ branch exit. Trains lock their route at the junction.', 12, H - 12);
          if (over) overlay(c, W, H, 'Switchyard closed: ' + score, delivered + ' delivered · ' + crashed + ' collisions — Restart to run the yard');
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
      };
    }
  });

  // ------------------------------- BEEHIVE -------------------------------
  ARCADE.register('beehive', {
    name: 'Beehive', icon: '🐝', desc: 'Gather nectar, dodge wasps, bank it at the hive',
    init(api) {
      const W = 560, H = 380;
      const v = api.makeCanvas(W, H);
      const HIVE = { x: 52, y: 54, r: 34 };
      let bee, vel, flowers, wasps, patrols, carry, score, timeLeft, over, invuln, keys = {}, dragTarget, flash, flashT, bankMsg, bankT;
      function flowerPos() {
        let x, y, tries = 0;
        do { x = rnd(30, W - 30); y = rnd(96, H - 30); tries++; }
        while (tries < 20 && (dist(x, y, HIVE.x, HIVE.y) < 80 || dist(x, y, bee.x, bee.y) < 90));
        return { x: x, y: y, phase: rnd(0, 6), hue: Math.floor(rnd(0, 360)) };
      }
      function reset() {
        bee = { x: HIVE.x, y: HIVE.y + 44 }; vel = { x: 0, y: 0 };
        flowers = []; for (let i = 0; i < 7; i++) flowers.push(flowerPos());
        wasps = [0, 1, 2].map(i => ({ x: rnd(180, W - 80), y: rnd(120, H - 80), ax: 0, ay: 0, ph: rnd(0, 6), anchor: null }));
        wasps.forEach(w => { w.anchor = { x: w.x, y: w.y }; w.ax = w.anchor.x; w.ay = w.anchor.y; });
        patrols = [0, 1].map(() => ({ x: rnd(150, W - 100), y: rnd(100, H - 100), cx: 0, cy: 0, ph: rnd(0, 6) }));
        patrols.forEach(p => { p.cx = p.x; p.cy = p.y; });
        carry = 0; score = 0; timeLeft = 75; over = false; invuln = 0; keys = {};
        dragTarget = null; flash = 0; bankMsg = ''; bankT = 0; hud();
      }
      function hud(extra) {
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>🍯 <b>' + carry + '/5</b></span><span>⏱ <b>' + Math.ceil(Math.max(0, timeLeft)) + 's</b></span>' + (extra || (timeLeft <= 0 ? '<span class="font-bold">Day over</span>' : carry > 0 ? '<span>Bank at the hive! 🏠</span>' : ''))
        }));
      }
      function onDown(e) { dragTarget = api.pointerPos(e, v.canvas, W, H); }
      const onMove = (e) => { if (dragTarget) dragTarget = api.pointerPos(e, v.canvas, W, H); };
      const onUp = () => { dragTarget = null; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      reset();
      return {
        onKey(key, down) { keys[key.toLowerCase()] = down; keys[key] = down; },
        step(dt) {
          if (over) return;
          const before = Math.ceil(timeLeft);
          timeLeft -= dt;
          if (Math.ceil(Math.max(0, timeLeft)) !== before) hud();
          if (timeLeft <= 0) { timeLeft = 0; over = true; api.saveBest(score); hud(); return; }
          if (invuln > 0) invuln -= dt;
          if (bankT > 0) bankT -= dt;
          // steering
          const ACC = 900;
          if (keys.ArrowLeft || keys.a) vel.x -= ACC * dt;
          if (keys.ArrowRight || keys.d) vel.x += ACC * dt;
          if (keys.ArrowUp || keys.w) vel.y -= ACC * dt;
          if (keys.ArrowDown || keys.s) vel.y += ACC * dt;
          if (dragTarget) {
            const dx = dragTarget.x - bee.x, dy = dragTarget.y - bee.y, d = Math.hypot(dx, dy) || 1;
            const want = clamp(d * 4, 0, 205);
            vel.x += (dx / d * want - vel.x) * Math.min(1, dt * 8);
            vel.y += (dy / d * want - vel.y) * Math.min(1, dt * 8);
          }
          vel.x *= Math.exp(-2.4 * dt); vel.y *= Math.exp(-2.4 * dt);
          const sp = Math.hypot(vel.x, vel.y), MAX = 215;
          if (sp > MAX) { vel.x = vel.x / sp * MAX; vel.y = vel.y / sp * MAX; }
          bee.x = clamp(bee.x + vel.x * dt, 16, W - 16);
          bee.y = clamp(bee.y + vel.y * dt, 16, H - 16);
          // flowers -> nectar
          flowers.forEach(f => {
            if (carry < 5 && dist(bee.x, bee.y, f.x, f.y) < 24) {
              carry++; const idx = flowers.indexOf(f); flowers[idx] = flowerPos();
              flash = 0.3; hud();
            }
          });
          // bank at hive
          if (carry > 0 && dist(bee.x, bee.y, HIVE.x, HIVE.y) < HIVE.r + 14) {
            const pts = carry * 100;
            score += pts; bankMsg = '+' + pts + ' 🍯 banked!'; bankT = 1.6;
            carry = 0; api.saveBest(score); hud();
          }
          const now = performance.now() / 1000;
          // wasps: patrol, chase when close
          wasps.forEach(w => {
            const dBee = dist(w.x, w.y, bee.x, bee.y);
            let tx, ty, spd;
            if (dBee < 190) { tx = bee.x; ty = bee.y; spd = 138; }
            else { tx = w.anchor.x + Math.sin(now * 0.5 + w.ph) * 90; ty = w.anchor.y + Math.cos(now * 0.4 + w.ph) * 55; spd = 80; }
            const dx = tx - w.x, dy = ty - w.y, d = Math.hypot(dx, dy) || 1;
            w.x += dx / d * spd * dt; w.y += dy / d * spd * dt;
            w.x = clamp(w.x, 20, W - 20); w.y = clamp(w.y, 20, H - 20);
            if (invuln <= 0 && dBee < 27) {
              invuln = 1.4;
              if (carry > 0) { bankMsg = '🐝 Stung! Dropped ' + carry + ' nectar'; bankT = 1.4; carry = 0; }
              else bankMsg = '🐝 Stung!';
              vel.x = (bee.x - w.x) * 6; vel.y = (bee.y - w.y) * 6;
              hud();
            }
          });
          patrols.forEach(p => {
            p.x = p.cx + Math.sin(now * 0.7 + p.ph) * 110;
            p.y = p.cy + Math.cos(now * 0.55 + p.ph) * 60;
          });
          if (flash > 0) flash -= dt;
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const dark = document.documentElement.classList.contains('dark');
          c.fillStyle = dark ? '#14532d' : '#bbf7d0'; c.fillRect(0, 0, W, H);
          c.fillStyle = dark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)';
          for (let x = 0; x < W; x += 40) for (let y = 0; y < H; y += 40) if ((x / 40 + y / 40) % 2 === 0) c.fillRect(x, y, 39, 39);
          // hive
          c.fillStyle = '#f59e0b';
          c.beginPath(); c.arc(HIVE.x, HIVE.y, HIVE.r, 0, 7); c.fill();
          c.fillStyle = '#d97706';
          [-14, 0, 14].forEach(off => { c.beginPath(); c.arc(HIVE.x, HIVE.y + off, HIVE.r - Math.abs(off) * 0.5, Math.PI * 0.15, Math.PI * 0.85); c.fill(); });
          c.fillStyle = '#78350f';
          c.beginPath(); c.arc(HIVE.x + 10, HIVE.y + 12, 8, 0, 7); c.fill();
          c.fillStyle = P.ink; c.font = 'bold 10px system-ui'; c.textAlign = 'center';
          c.fillText('HIVE — bank here', HIVE.x + 22, HIVE.y - HIVE.r - 6);
          // flowers
          flowers.forEach(f => {
            const sway = Math.sin(performance.now() / 500 + f.phase) * 2;
            c.fillStyle = 'hsl(' + f.hue + ',75%,55%)';
            for (let i = 0; i < 5; i++) {
              const a = i / 5 * Math.PI * 2;
              c.beginPath(); c.arc(f.x + Math.cos(a) * 9 + sway, f.y + Math.sin(a) * 9, 6, 0, 7); c.fill();
            }
            c.fillStyle = '#fde047';
            c.beginPath(); c.arc(f.x + sway, f.y, 5, 0, 7); c.fill();
          });
          // patrol bees
          patrols.forEach(p => {
            c.font = '21px system-ui'; c.textAlign = 'center';
            c.fillText('🐝', p.x, p.y);
          });
          // wasps
          wasps.forEach(w => {
            const angry = dist(w.x, w.y, bee.x, bee.y) < 190;
            c.font = '26px system-ui'; c.textAlign = 'center';
            c.fillText('🐝', w.x, w.y);
            c.fillStyle = '#e11d48';
            c.beginPath(); c.arc(w.x, w.y - 16, 3, 0, 7); c.fill();
            if (angry) { c.font = 'bold 9px system-ui'; c.fillText('!', w.x, w.y - 22); }
          });
          // bee (with carried nectar dots)
          const blink = invuln > 0 && Math.floor(performance.now() / 120) % 2 === 0;
          c.save(); c.globalAlpha = blink ? 0.35 : 1;
          c.font = '28px system-ui'; c.textAlign = 'center';
          c.fillText('🐝', bee.x, bee.y + 4);
          c.restore();
          if (carry > 0) {
            c.fillStyle = '#fbbf24';
            for (let i = 0; i < carry; i++) { c.beginPath(); c.arc(bee.x - 14 + i * 7, bee.y - 16, 3.2, 0, 7); c.fill(); }
          }
          if (flash > 0) {
            c.strokeStyle = P.amber; c.lineWidth = 2;
            c.beginPath(); c.arc(bee.x, bee.y, 26 + (0.3 - flash) * 40, 0, 7); c.stroke();
          }
          c.fillStyle = P.ink; c.font = 'bold 12px system-ui'; c.textAlign = 'left';
          c.fillText('🍯 Nectar ' + carry + '/5 · flowers refill it — bank at the hive, dodge wasps!', 12, 20);
          if (bankT > 0 && bankMsg) { c.font = 'bold 17px system-ui'; c.textAlign = 'center'; c.fillText(bankMsg, W / 2, 52); }
          if (over) overlay(c, W, H, 'Day over: ' + score, 'Unbanked nectar is lost — Restart for a new day');
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp); v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });
})();
