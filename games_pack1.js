/* Anthocyan AI 8.1 arcade pack 1: snake, breakout, pong. Requires games_arcade.js. */
(function () {
  'use strict';

  // ------------------------------- SNAKE -------------------------------
  ARCADE.register('snake', {
    name: 'Snake', icon: '🐍', desc: 'Eat, grow, survive',
    init(api) {
      const N = 20, S = 22, W = N * S, H = N * S;
      const v = api.makeCanvas(W + 8, H + 8);
      const ox = 4, oy = 4;
      let snake = [{ x: 9, y: 10 }, { x: 8, y: 10 }, { x: 7, y: 10 }];
      let dir = { x: 1, y: 0 }, pending = { x: 1, y: 0 };
      let food = { x: 14, y: 10 }, score = 0, acc = 0, over = false, won = false;
      const best0 = api.best;
      const speed = () => Math.max(0.055, 0.14 - score * 0.004);
      function placeFood() {
        while (true) {
          const f = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) };
          if (!snake.some(s => s.x === f.x && s.y === f.y)) { food = f; return; }
        }
      }
      function hud() { api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: over ? '<span class="text-rose-500 font-bold">Game over — Restart to retry</span>' : '' })); }
      hud();
      let touchStart = null;
      const onTouchStart = (e) => { const p = api.pointerPos(e, v.canvas, W + 8, H + 8); touchStart = p; };
      const onTouchEnd = (e) => {
        if (!touchStart) return;
        const p = api.pointerPos(e.changedTouches ? { touches: e.changedTouches, clientX: 0, clientY: 0 } : e, v.canvas, W + 8, H + 8);
        const dx = p.x - touchStart.x, dy = p.y - touchStart.y;
        if (Math.abs(dx) + Math.abs(dy) < 20) return;
        if (Math.abs(dx) > Math.abs(dy)) pending = { x: dx > 0 ? 1 : -1, y: 0 };
        else pending = { x: 0, y: dy > 0 ? 1 : -1 };
        touchStart = null;
      };
      v.canvas.addEventListener('touchstart', onTouchStart, { passive: true });
      v.canvas.addEventListener('touchend', onTouchEnd);
      return {
        onKey(key, down) {
          if (!down) return;
          if (key === 'ArrowUp' || key === 'w') pending = { x: 0, y: -1 };
          else if (key === 'ArrowDown' || key === 's') pending = { x: 0, y: 1 };
          else if (key === 'ArrowLeft' || key === 'a') pending = { x: -1, y: 0 };
          else if (key === 'ArrowRight' || key === 'd') pending = { x: 1, y: 0 };
        },
        step(dt) {
          if (over) return;
          acc += dt;
          while (acc >= speed()) {
            acc -= speed();
            if (pending.x !== -dir.x || pending.y !== -dir.y) dir = pending;
            const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
            if (head.x < 0 || head.y < 0 || head.x >= N || head.y >= N || snake.some(s => s.x === head.x && s.y === head.y)) { over = true; hud(); return; }
            snake.unshift(head);
            if (head.x === food.x && head.y === food.y) {
              score += 10;
              if (snake.length >= N * N) { over = true; won = true; }
              else placeFood();
              hud();
            } else snake.pop();
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W + 8, H + 8);
          c.fillStyle = P.grid;
          for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { if ((i + j) % 2 === 0) c.fillRect(ox + i * S, oy + j * S, S - 1, S - 1); }
          c.fillStyle = '#e11d48';
          c.beginPath(); c.arc(ox + food.x * S + S / 2, oy + food.y * S + S / 2, S / 2 - 3, 0, 7); c.fill();
          snake.forEach((s, i) => {
            c.fillStyle = i === 0 ? P.accent : (document.documentElement.classList.contains('dark') ? '#14b8a6' : '#0d9488');
            c.globalAlpha = i === 0 ? 1 : Math.max(0.45, 1 - i * 0.012);
            c.fillRect(ox + s.x * S + 1, oy + s.y * S + 1, S - 2, S - 2);
            c.globalAlpha = 1;
          });
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W + 8, H + 8);
            c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
            c.fillText(won ? 'You win!' : 'Game over', (W + 8) / 2, (H + 8) / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('touchstart', onTouchStart); v.canvas.removeEventListener('touchend', onTouchEnd); }
      };
    }
  });

  // ----------------------------- BREAKOUT -----------------------------
  ARCADE.register('breakout', {
    name: 'Breakout', icon: '🧱', desc: 'Smash every brick',
    init(api) {
      const W = 480, H = 400;
      const v = api.makeCanvas(W, H);
      const COLS = 8, ROWS = 5, BW = (W - 40) / COLS;
      const COLORS = ['#e11d48', '#f59e0b', '#84cc16', '#0ea5e9', '#8b5cf6'];
      let paddle, ball, bricks, score, lives, over, won, keys;
      function resetBall() { ball = { x: paddle.x, y: paddle.y - 8, vx: 2.6 * (Math.random() < 0.5 ? -1 : 1), vy: -3.4, stuck: true }; }
      function reset(full) {
        paddle = { x: W / 2, y: H - 26, w: 76 };
        bricks = [];
        for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) bricks.push({ c: c, r: r, hp: r === 0 ? 2 : 1 });
        if (full) { score = 0; lives = 3; over = false; won = false; }
        keys = {};
        resetBall();
        hud();
      }
      function hud() { api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>Lives <b>' + lives + '</b></span>' + (over ? '<span class="font-bold">' + (won ? 'You win!' : 'Game over') + '</span>' : '') })); }
      reset(true);
      const onMove = (e) => {
        const p = api.pointerPos(e, v.canvas, W, H);
        paddle.x = Math.max(paddle.w / 2 + 4, Math.min(W - paddle.w / 2 - 4, p.x));
        if (ball.stuck) ball.x = paddle.x;
      };
      v.canvas.addEventListener('pointermove', onMove);
      const onDown = () => { if (ball.stuck) ball.stuck = false; };
      v.canvas.addEventListener('pointerdown', onDown);
      return {
        onKey(key, down) { keys[key] = down; if (down && key === ' ') ball.stuck = false; },
        step(dt) {
          if (over) return;
          const sp = 340 * dt;
          if (keys.ArrowLeft || keys.a) paddle.x -= sp;
          if (keys.ArrowRight || keys.d) paddle.x += sp;
          paddle.x = Math.max(paddle.w / 2 + 4, Math.min(W - paddle.w / 2 - 4, paddle.x));
          if (ball.stuck) { ball.x = paddle.x; ball.y = paddle.y - 8; return; }
          const steps = 3;
          for (let s = 0; s < steps; s++) {
            ball.x += ball.vx * dt * 60 / steps; ball.y += ball.vy * dt * 60 / steps;
            if (ball.x < 8) { ball.x = 8; ball.vx *= -1; }
            if (ball.x > W - 8) { ball.x = W - 8; ball.vx *= -1; }
            if (ball.y < 8) { ball.y = 8; ball.vy *= -1; }
            if (ball.vy > 0 && ball.y > paddle.y - 10 && ball.y < paddle.y + 4 && Math.abs(ball.x - paddle.x) < paddle.w / 2 + 6) {
              const off = (ball.x - paddle.x) / (paddle.w / 2);
              const sp2 = Math.min(7, Math.hypot(ball.vx, ball.vy) * 1.015);
              const ang = -Math.PI / 2 + off * 1.1;
              ball.vx = sp2 * Math.cos(ang); ball.vy = sp2 * Math.sin(ang);
              ball.y = paddle.y - 10;
            }
            for (let i = bricks.length - 1; i >= 0; i--) {
              const b = bricks[i];
              const bx = 20 + b.c * BW, by = 44 + b.r * 22;
              if (ball.x > bx && ball.x < bx + BW - 3 && ball.y > by && ball.y < by + 19) {
                b.hp--;
                if (b.hp <= 0) { bricks.splice(i, 1); score += 10; }
                else score += 5;
                ball.vy *= -1;
                hud();
                break;
              }
            }
          }
          if (ball.y > H + 10) {
            lives--;
            if (lives <= 0) { over = true; hud(); } else resetBall();
            hud();
            return;
          }
          if (!bricks.length) { over = true; won = true; score += lives * 50; hud(); }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          bricks.forEach(b => {
            const bx = 20 + b.c * BW, by = 44 + b.r * 22;
            c.fillStyle = COLORS[b.r % COLORS.length];
            c.globalAlpha = b.hp > 1 ? 1 : 0.75;
            c.fillRect(bx, by, BW - 3, 19);
            c.globalAlpha = 1;
          });
          c.fillStyle = P.ink;
          c.fillRect(paddle.x - paddle.w / 2, paddle.y - 6, paddle.w, 10);
          c.fillStyle = P.accent;
          c.beginPath(); c.arc(ball.x, ball.y, 6, 0, 7); c.fill();
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
            c.fillText(won ? 'You win!' : 'Game over', W / 2, H / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerdown', onDown); }
      };
    }
  });

  // ------------------------------- PONG -------------------------------
  ARCADE.register('pong', {
    name: 'Pong vs AI', icon: '🏓', desc: 'First to 7 wins',
    init(api) {
      const W = 480, H = 320;
      const v = api.makeCanvas(W, H);
      let you = 0, ai = 0, over = false, keys = {};
      const L = { x: 14, y: H / 2, w: 10, h: 64 };
      const R = { x: W - 14, y: H / 2, w: 10, h: 64 };
      let ball;
      function serve(dir) { ball = { x: W / 2, y: H / 2, vx: 4.2 * dir, vy: (Math.random() * 4 - 2), pause: 0.6 }; }
      serve(Math.random() < 0.5 ? -1 : 1);
      function hud() { api.setHud(api.hudLine({ score: you * 100 - ai * 20, best: api.saveBest(you * 100 - ai * 20), extra: '<span>You <b>' + you + '</b> · AI <b>' + ai + '</b></span>' + (over ? '<span class="font-bold">' + (you > ai ? 'You win!' : 'AI wins') + '</span>' : '') })); }
      hud();
      const onMove = (e) => {
        const p = api.pointerPos(e, v.canvas, W, H);
        L.y = Math.max(L.h / 2, Math.min(H - L.h / 2, p.y));
      };
      v.canvas.addEventListener('pointermove', onMove);
      return {
        onKey(key, down) { keys[key] = down; },
        step(dt) {
          if (over) return;
          const sp = 300 * dt;
          if (keys.ArrowUp || keys.w) L.y -= sp;
          if (keys.ArrowDown || keys.s) L.y += sp;
          L.y = Math.max(L.h / 2, Math.min(H - L.h / 2, L.y));
          const err = Math.sin(performance.now() / 700) * 30;
          R.y += Math.max(-260 * dt, Math.min(260 * dt, (ball.y + err * 0.3) - R.y));
          R.y = Math.max(R.h / 2, Math.min(H - R.h / 2, R.y));
          if (ball.pause > 0) { ball.pause -= dt; return; }
          ball.x += ball.vx * 60 * dt; ball.y += ball.vy * 60 * dt;
          if (ball.y < 6) { ball.y = 6; ball.vy *= -1; }
          if (ball.y > H - 6) { ball.y = H - 6; ball.vy *= -1; }
          const hit = (P) => Math.abs(ball.x - P.x) < 12 && Math.abs(ball.y - P.y) < P.h / 2 + 6;
          if (ball.vx < 0 && hit(L)) {
            ball.vx = Math.abs(ball.vx) * 1.04 + 0.1;
            ball.vy += (ball.y - L.y) * 0.06;
            ball.x = L.x + 12;
          }
          if (ball.vx > 0 && hit(R)) {
            ball.vx = -Math.abs(ball.vx) * 1.04 - 0.1;
            ball.vy += (ball.y - R.y) * 0.06;
            ball.x = R.x - 12;
          }
          ball.vy = Math.max(-6, Math.min(6, ball.vy));
          if (ball.x < -10) { ai++; hud(); if (ai >= 7) { over = true; hud(); } else serve(1); }
          if (ball.x > W + 10) { you++; hud(); if (you >= 7) { over = true; hud(); } else serve(-1); }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.grid;
          for (let y = 8; y < H; y += 22) c.fillRect(W / 2 - 1, y, 2, 12);
          c.fillStyle = P.accent;
          c.fillRect(L.x - L.w / 2, L.y - L.h / 2, L.w, L.h);
          c.fillStyle = P.muted;
          c.fillRect(R.x - R.w / 2, R.y - R.h / 2, R.w, R.h);
          c.fillStyle = P.ink;
          c.beginPath(); c.arc(ball.x, ball.y, 6, 0, 7); c.fill();
          c.font = 'bold 34px system-ui'; c.textAlign = 'center';
          c.globalAlpha = 0.25;
          c.fillText(you, W / 2 - 60, 60);
          c.fillText(ai, W / 2 + 60, 60);
          c.globalAlpha = 1;
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 26px system-ui';
            c.fillText(you > ai ? 'You win!' : 'AI wins', W / 2, H / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('pointermove', onMove); }
      };
    }
  });
})();
