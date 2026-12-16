/* Anthocyan AI 8.1 arcade pack 1: snake, breakout, pong. Requires games_arcade.js.
   Modes: press 1-4 (snake/pong) or 1-3 (breakout); selection applies on restart.
   Movement is smoothed: snake segments lerp between grid steps, paddles lerp
   toward their targets, balls carry a short fading trail. Theme-aware. */
(function () {
  'use strict';
  // Selected mode per game; read at init so a mode key applies on restart.
  let snakeModeSel = 'classic', breakoutModeSel = 'classic', pongModeSel = 'normal';
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h);
  }
  function clampN(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // ------------------------------- SNAKE -------------------------------
  const SNAKE_LABELS = { classic: 'Classic', wrap: 'Wrap', speed: 'Speed Trial', zen: 'Zen' };
  const SNAKE_ORDER = ['classic', 'wrap', 'speed', 'zen'];
  ARCADE.register('snake', {
    name: 'Snake', icon: '🐍', desc: 'Eat, grow, survive',
    init(api) {
      const mode = snakeModeSel;
      let pendingMode = snakeModeSel;
      const N = 20, S = 22, W = N * S, H = N * S;
      const v = api.makeCanvas(W + 8, H + 8);
      const ox = 4, oy = 4;
      let snake = [{ x: 9, y: 10 }, { x: 8, y: 10 }, { x: 7, y: 10 }];
      let prevSnake = snake.map(s => ({ x: s.x, y: s.y }));
      let dir = { x: 1, y: 0 };
      const queue = [];
      let food = { x: 14, y: 10 }, score = 0, acc = 0, over = false, won = false;
      let timeLeft = mode === 'speed' ? 60 : 0, hudT = 0;
      const speed = () => mode === 'speed' ? 0.07 : mode === 'zen' ? 0.17 : Math.max(0.055, 0.14 - score * 0.004);
      function placeFood() {
        for (let t = 0; t < 1000; t++) {
          const f = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) };
          if (!snake.some(s => s.x === f.x && s.y === f.y)) { food = f; return; }
        }
      }
      function queueDir(d) {
        const last = queue.length ? queue[queue.length - 1] : dir;
        if ((d.x === last.x && d.y === last.y) || (d.x === -last.x && d.y === -last.y)) return;
        if (queue.length < 3) queue.push(d);
      }
      function selfHit(h) { return snake.some(s => s.x === h.x && s.y === h.y); }
      function resolveMove() {
        const tries = [dir];
        if (mode === 'zen') tries.push({ x: -dir.y, y: dir.x }, { x: dir.y, y: -dir.x }, { x: -dir.x, y: -dir.y });
        for (const d of tries) {
          let hx = snake[0].x + d.x, hy = snake[0].y + d.y;
          if (mode === 'wrap') {
            hx = ((hx % N) + N) % N; hy = ((hy % N) + N) % N;
            if (!selfHit({ x: hx, y: hy })) return { head: { x: hx, y: hy }, dir: d };
            return null;
          }
          const wall = hx < 0 || hy < 0 || hx >= N || hy >= N;
          if (!wall && !selfHit({ x: hx, y: hy })) return { head: { x: hx, y: hy }, dir: d };
          if (mode !== 'zen') return null;
        }
        return null;
      }
      function hud() {
        let extra = '<span>Mode <b>' + SNAKE_LABELS[mode] + '</b></span>' +
          '<span class="opacity-70">[1 Classic · 2 Wrap · 3 Speed Trial · 4 Zen]</span>';
        if (pendingMode !== mode) extra += '<span class="font-bold text-amber-600 dark:text-amber-400">→ ' + SNAKE_LABELS[pendingMode] + ' — Restart to apply</span>';
        if (mode === 'speed' && !over) extra += '<span>Time <b>' + Math.max(0, Math.ceil(timeLeft)) + 's</b></span>';
        if (over) extra += '<span class="font-bold">' + (won ? 'You win!' : (mode === 'speed' && timeLeft <= 0 ? 'Time up!' : 'Game over — Restart to retry')) + '</span>';
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: extra }));
      }
      hud();
      let touchStart = null;
      const onTouchStart = (e) => { const p = api.pointerPos(e, v.canvas, W + 8, H + 8); touchStart = p; };
      const onTouchEnd = (e) => {
        if (!touchStart) return;
        const p = api.pointerPos(e.changedTouches ? { touches: e.changedTouches, clientX: 0, clientY: 0 } : e, v.canvas, W + 8, H + 8);
        const dx = p.x - touchStart.x, dy = p.y - touchStart.y;
        touchStart = null;
        if (Math.abs(dx) + Math.abs(dy) < 20) return;
        if (Math.abs(dx) > Math.abs(dy)) queueDir({ x: dx > 0 ? 1 : -1, y: 0 });
        else queueDir({ x: 0, y: dy > 0 ? 1 : -1 });
      };
      v.canvas.addEventListener('touchstart', onTouchStart, { passive: true });
      v.canvas.addEventListener('touchend', onTouchEnd);
      return {
        onKey(key, down) {
          if (!down) return;
          if (key === 'ArrowUp' || key === 'w' || key === 'W') queueDir({ x: 0, y: -1 });
          else if (key === 'ArrowDown' || key === 's' || key === 'S') queueDir({ x: 0, y: 1 });
          else if (key === 'ArrowLeft' || key === 'a' || key === 'A') queueDir({ x: -1, y: 0 });
          else if (key === 'ArrowRight' || key === 'd' || key === 'D') queueDir({ x: 1, y: 0 });
          else if (key >= '1' && key <= '4') {
            const m = SNAKE_ORDER[Number(key) - 1];
            if (m) { pendingMode = m; snakeModeSel = m; hud(); }
          }
        },
        step(dt) {
          if (over) return;
          if (mode === 'speed') {
            timeLeft -= dt;
            hudT += dt;
            if (timeLeft <= 0) { timeLeft = 0; over = true; hud(); return; }
            if (hudT >= 0.25) { hudT = 0; hud(); }
          }
          acc += dt;
          let guard = 0;
          while (acc >= speed() && guard++ < 10) {
            acc -= speed();
            if (queue.length) dir = queue.shift();
            const res = resolveMove();
            if (!res) { over = true; hud(); return; }
            if (mode === 'zen' && (res.dir.x !== dir.x || res.dir.y !== dir.y)) queue.length = 0;
            prevSnake = snake.map(s => ({ x: s.x, y: s.y }));
            dir = res.dir;
            snake.unshift(res.head);
            if (res.head.x === food.x && res.head.y === food.y) {
              score += 10;
              if (snake.length >= N * N) { over = true; won = true; }
              else placeFood();
              hud();
              if (over) return;
            } else snake.pop();
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W + 8, H + 8);
          c.fillStyle = P.grid;
          for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { if ((i + j) % 2 === 0) c.fillRect(ox + i * S, oy + j * S, S - 1, S - 1); }
          const pulse = 1 + Math.sin(performance.now() / 180) * 0.12;
          c.fillStyle = P.rose; c.globalAlpha = 0.25;
          c.beginPath(); c.arc(ox + food.x * S + S / 2, oy + food.y * S + S / 2, (S / 2 - 1) * pulse, 0, 7); c.fill();
          c.globalAlpha = 1;
          c.beginPath(); c.arc(ox + food.x * S + S / 2, oy + food.y * S + S / 2, (S / 2 - 4) * pulse, 0, 7); c.fill();
          // Smooth glide: lerp each segment from its previous cell by acc/speed.
          const t = over ? 1 : clampN(acc / speed(), 0, 1);
          const pos = snake.map((s, i) => {
            const p = i === 0 ? prevSnake[0] : prevSnake[i - 1];
            if (!p || Math.abs(s.x - p.x) > 1 || Math.abs(s.y - p.y) > 1) return { x: s.x, y: s.y };
            return { x: p.x + (s.x - p.x) * t, y: p.y + (s.y - p.y) * t };
          });
          const bodyCol = document.documentElement.classList.contains('dark') ? '#14b8a6' : '#0d9488';
          c.lineCap = 'round'; c.lineJoin = 'round';
          for (let i = pos.length - 1; i >= 1; i--) {
            const a = pos[i], b = pos[i - 1];
            const frac = pos.length > 1 ? i / (pos.length - 1) : 0;
            c.strokeStyle = bodyCol;
            c.globalAlpha = Math.max(0.45, 1 - i * 0.012);
            c.lineWidth = (S - 5) * (1 - frac * 0.45);
            c.beginPath();
            c.moveTo(ox + a.x * S + S / 2, oy + a.y * S + S / 2);
            c.lineTo(ox + b.x * S + S / 2, oy + b.y * S + S / 2);
            c.stroke();
          }
          c.globalAlpha = 1;
          const hp = pos[0];
          const hx = ox + hp.x * S + S / 2, hy = oy + hp.y * S + S / 2;
          c.fillStyle = P.accent;
          c.beginPath(); c.arc(hx, hy, S / 2 - 1.5, 0, 7); c.fill();
          const px = -dir.y, py = dir.x;
          c.fillStyle = P.bg;
          [[dir.x * 3.5 + px * 3.4, dir.y * 3.5 + py * 3.4], [dir.x * 3.5 - px * 3.4, dir.y * 3.5 - py * 3.4]].forEach(o => {
            c.beginPath(); c.arc(hx + o[0], hy + o[1], 1.7, 0, 7); c.fill();
          });
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W + 8, H + 8);
            c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
            c.fillText(won ? 'You win!' : (mode === 'speed' && timeLeft <= 0 ? 'Time up!' : 'Game over'), (W + 8) / 2, (H + 8) / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('touchstart', onTouchStart); v.canvas.removeEventListener('touchend', onTouchEnd); }
      };
    }
  });

  // ----------------------------- BREAKOUT -----------------------------
  const BREAKOUT_LABELS = { classic: 'Classic', blitz: 'Blitz', endless: 'Endless' };
  const BREAKOUT_ORDER = ['classic', 'blitz', 'endless'];
  ARCADE.register('breakout', {
    name: 'Breakout', icon: '🧱', desc: 'Smash every brick',
    init(api) {
      const mode = breakoutModeSel;
      let pendingMode = breakoutModeSel;
      const W = 480, H = 400;
      const v = api.makeCanvas(W, H);
      const COLS = 8, ROWS = 5, BW = (W - 40) / COLS;
      const COLORS = ['#e11d48', '#f59e0b', '#84cc16', '#0ea5e9', '#8b5cf6'];
      const PU = {
        wide: { label: 'W', color: '#0d9488', msg: 'Wide paddle!' },
        multi: { label: 'M', color: '#d97706', msg: 'Multi-ball!' },
        slow: { label: 'S', color: '#0284c7', msg: 'Slow ball!' },
        life: { label: '♥', color: '#e11d48', msg: '+1 Life!' }
      };
      let paddle, balls, bricks, score, lives, over, won, keys, powerups, timeLeft, level, wideT, slowT, effectMsg, effectT, hudT;
      function clampX(x, w) { return Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, x)); }
      function newBricks() {
        bricks = [];
        for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) bricks.push({ c: c, r: r, hp: r === 0 ? 2 : 1 });
      }
      function resetBall() {
        balls = [{ x: paddle.x, y: paddle.y - 10, vx: 2.6 * (Math.random() < 0.5 ? -1 : 1), vy: -3.4, stuck: true, trail: [] }];
      }
      function hud() {
        let extra = '<span>Mode <b>' + BREAKOUT_LABELS[mode] + '</b></span>' +
          '<span class="opacity-70">[1 Classic · 2 Blitz · 3 Endless]</span>';
        if (pendingMode !== mode) extra += '<span class="font-bold text-amber-600 dark:text-amber-400">→ ' + BREAKOUT_LABELS[pendingMode] + ' — Restart to apply</span>';
        extra += '<span>Lives <b>' + lives + '</b></span>';
        if (mode === 'blitz' && !over) extra += '<span>Time <b>' + Math.max(0, Math.ceil(timeLeft)) + 's</b></span>';
        if (mode === 'endless' && !over) extra += '<span>Level <b>' + level + '</b></span>';
        if (wideT > 0) extra += '<span class="opacity-70">Wide ' + Math.ceil(wideT) + 's</span>';
        if (slowT > 0) extra += '<span class="opacity-70">Slow ' + Math.ceil(slowT) + 's</span>';
        if (over) extra += '<span class="font-bold">' + (won ? 'You win!' : (mode === 'blitz' && timeLeft <= 0 ? 'Time up!' : 'Game over')) + '</span>';
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: extra }));
      }
      function resetFull() {
        paddle = { x: W / 2, tx: W / 2, y: H - 26, w: 76, tw: 76 };
        newBricks();
        score = 0; lives = 3; over = false; won = false;
        powerups = []; timeLeft = mode === 'blitz' ? 90 : 0; level = 1;
        wideT = 0; slowT = 0; effectMsg = ''; effectT = 0; hudT = 0; keys = {};
        resetBall();
        hud();
      }
      function showEffect(msg) { effectMsg = msg; effectT = 1.8; }
      function spawnPowerup(x, y) {
        if (Math.random() > 0.2) return;
        const r = Math.random();
        const type = r < 0.30 ? 'wide' : r < 0.58 ? 'multi' : r < 0.85 ? 'slow' : 'life';
        powerups.push({ x: x, y: y, type: type, vy: 95, t: 0 });
      }
      function applyPowerup(type) {
        if (type === 'wide') {
          wideT = 12; paddle.tw = 122; paddle.tx = clampX(paddle.tx, paddle.tw);
          showEffect(PU.wide.msg);
        } else if (type === 'multi') {
          const src = balls.find(b => !b.stuck) || balls[0];
          if (src) {
            src.stuck = false;
            [-0.6, 0.6].forEach(a => {
              if (balls.length >= 3) return;
              const cos = Math.cos(a), sin = Math.sin(a);
              balls.push({ x: src.x, y: src.y, vx: src.vx * cos - src.vy * sin, vy: src.vx * sin + src.vy * cos, stuck: false, trail: [] });
            });
            showEffect(PU.multi.msg);
          }
        } else if (type === 'slow') {
          slowT = 8; showEffect(PU.slow.msg);
        } else if (type === 'life') {
          lives = Math.min(6, lives + 1); showEffect(PU.life.msg);
        }
        hud();
      }
      resetFull();
      const onMove = (e) => {
        const p = api.pointerPos(e, v.canvas, W, H);
        paddle.tx = clampX(p.x, paddle.tw);
      };
      v.canvas.addEventListener('pointermove', onMove);
      const launch = () => { balls.forEach(b => { b.stuck = false; }); };
      const onDown = () => launch();
      v.canvas.addEventListener('pointerdown', onDown);
      return {
        onKey(key, down) {
          keys[key] = down;
          if (down && key === ' ') launch();
          if (down && key >= '1' && key <= '3') {
            const m = BREAKOUT_ORDER[Number(key) - 1];
            if (m) { pendingMode = m; breakoutModeSel = m; hud(); }
          }
        },
        step(dt) {
          if (over) return;
          if (mode === 'blitz') {
            timeLeft -= dt;
            hudT += dt;
            if (timeLeft <= 0) { timeLeft = 0; over = true; hud(); return; }
            if (hudT >= 0.25) { hudT = 0; hud(); }
          }
          if (wideT > 0) {
            wideT -= dt;
            if (wideT <= 0) { wideT = 0; paddle.tw = 76; paddle.tx = clampX(paddle.tx, paddle.tw); hud(); }
          }
          if (slowT > 0) { slowT -= dt; if (slowT <= 0) hud(); }
          if (effectT > 0) effectT -= dt;
          const ksp = 380 * dt;
          if (keys.ArrowLeft || keys.a || keys.A) paddle.tx -= ksp;
          if (keys.ArrowRight || keys.d || keys.D) paddle.tx += ksp;
          paddle.tx = clampX(paddle.tx, paddle.tw);
          // Smooth paddle follow: lerp toward target, never teleport.
          const lf = 1 - Math.exp(-22 * dt);
          paddle.x += (paddle.tx - paddle.x) * lf;
          paddle.w += (paddle.tw - paddle.w) * Math.min(1, dt * 7);
          paddle.x = clampX(paddle.x, paddle.w);
          balls.forEach(b => { if (b.stuck) { b.x = paddle.x; b.y = paddle.y - 10; b.trail.length = 0; } });
          for (let i = powerups.length - 1; i >= 0; i--) {
            const p = powerups[i];
            p.t += dt; p.y += p.vy * dt; p.x += Math.sin(p.t * 4) * 14 * dt;
            if (p.y > paddle.y - 16 && p.y < paddle.y + 12 && Math.abs(p.x - paddle.x) < paddle.w / 2 + 12) {
              powerups.splice(i, 1); applyPowerup(p.type);
            } else if (p.y > H + 16) powerups.splice(i, 1);
          }
          const slowF = slowT > 0 ? 0.62 : 1;
          const steps = 3;
          for (const ball of balls) {
            if (ball.stuck) continue;
            for (let s = 0; s < steps; s++) {
              ball.x += ball.vx * dt * 60 / steps * slowF;
              ball.y += ball.vy * dt * 60 / steps * slowF;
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
                  if (b.hp <= 0) { bricks.splice(i, 1); score += 10; spawnPowerup(bx + BW / 2, by + 10); }
                  else score += 5;
                  ball.vy *= -1;
                  hud();
                  break;
                }
              }
            }
            ball.trail.unshift({ x: ball.x, y: ball.y });
            if (ball.trail.length > 9) ball.trail.pop();
          }
          const before = balls.length;
          balls = balls.filter(b => b.y <= H + 10);
          if (balls.length < before && !balls.length) {
            lives--;
            if (lives <= 0) over = true; else resetBall();
            hud();
            return;
          }
          if (!bricks.length) {
            if (mode === 'classic') { over = true; won = true; score += lives * 50; hud(); }
            else { level++; newBricks(); showEffect('Level ' + level + '!'); hud(); }
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          bricks.forEach(b => {
            const bx = 20 + b.c * BW, by = 44 + b.r * 22;
            c.fillStyle = COLORS[b.r % COLORS.length];
            c.globalAlpha = b.hp > 1 ? 1 : 0.75;
            rr(c, bx, by, BW - 3, 19, 4); c.fill();
            c.globalAlpha = 1;
          });
          powerups.forEach(p => {
            const cfg = PU[p.type];
            const bob = Math.sin(p.t * 5) * 1.5;
            c.fillStyle = cfg.color;
            rr(c, p.x - 14, p.y - 9 + bob, 28, 18, 9); c.fill();
            c.strokeStyle = 'rgba(255,255,255,0.85)'; c.lineWidth = 1.5;
            rr(c, p.x - 14, p.y - 9 + bob, 28, 18, 9); c.stroke();
            c.fillStyle = '#fff'; c.font = 'bold 11px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
            c.fillText(cfg.label, p.x, p.y + bob + 0.5);
            c.textBaseline = 'alphabetic';
          });
          if (wideT > 0) {
            c.globalAlpha = 0.25; c.fillStyle = P.accent;
            rr(c, paddle.x - paddle.w / 2 - 3, paddle.y - 9, paddle.w + 6, 16, 8); c.fill();
            c.globalAlpha = 1;
          }
          c.fillStyle = P.ink;
          rr(c, paddle.x - paddle.w / 2, paddle.y - 6, paddle.w, 10, 5); c.fill();
          balls.forEach(ball => {
            ball.trail.forEach((t, i) => {
              const f = 1 - i / Math.max(1, ball.trail.length);
              c.globalAlpha = 0.15 * f; c.fillStyle = P.accent;
              c.beginPath(); c.arc(t.x, t.y, 6 * f + 1, 0, 7); c.fill();
            });
            c.globalAlpha = 1; c.fillStyle = P.accent;
            c.beginPath(); c.arc(ball.x, ball.y, 6, 0, 7); c.fill();
            c.fillStyle = 'rgba(255,255,255,0.85)';
            c.beginPath(); c.arc(ball.x - 2, ball.y - 2, 2, 0, 7); c.fill();
          });
          if (mode === 'blitz' && !over) {
            c.fillStyle = P.line; c.fillRect(0, 0, W, 4);
            c.fillStyle = P.accent; c.fillRect(0, 0, W * clampN(timeLeft / 90, 0, 1), 4);
          }
          if (effectT > 0 && !over) {
            c.globalAlpha = Math.min(1, effectT);
            c.fillStyle = P.ink; c.font = 'bold 16px system-ui'; c.textAlign = 'center';
            c.fillText(effectMsg, W / 2, 28);
            c.globalAlpha = 1;
          }
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
            c.fillText(won ? 'You win!' : (mode === 'blitz' && timeLeft <= 0 ? 'Time up!' : 'Game over'), W / 2, H / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerdown', onDown); }
      };
    }
  });

  // ------------------------------- PONG -------------------------------
  const PONG_LABELS = { easy: 'Easy', normal: 'Normal', expert: 'Expert', '2p': '2P Local' };
  const PONG_ORDER = ['easy', 'normal', 'expert', '2p'];
  const PONG_CPU = {
    easy: { speed: 185, err: 46, predict: false },
    normal: { speed: 285, err: 20, predict: false },
    expert: { speed: 440, err: 6, predict: true }
  };
  ARCADE.register('pong', {
    name: 'Pong vs AI', icon: '🏓', desc: 'First to 7 wins',
    init(api) {
      const mode = pongModeSel;
      let pendingMode = pongModeSel;
      const W = 480, H = 320;
      const v = api.makeCanvas(W, H);
      let you = 0, ai = 0, over = false, keys = {}, cpuErr = 0;
      const L = { x: 14, y: H / 2, ty: H / 2, w: 10, h: 64 };
      const R = { x: W - 14, y: H / 2, ty: H / 2, w: 10, h: 64 };
      let ball, trail = [];
      function clampY(y) { return Math.max(L.h / 2, Math.min(H - L.h / 2, y)); }
      function serve(dir) {
        ball = { x: W / 2, y: H / 2, vx: 4.2 * dir, vy: (Math.random() * 4 - 2), pause: 0.6 };
        trail = [];
        const cfg = PONG_CPU[mode];
        cpuErr = cfg ? (Math.random() * 2 - 1) * cfg.err : 0;
      }
      function predictY() {
        let bx = ball.x, by = ball.y, bvy = ball.vy;
        const bvx = ball.vx, dt = 1 / 120;
        for (let i = 0; i < 360; i++) {
          bx += bvx * 60 * dt; by += bvy * 60 * dt;
          if (by < 6) { by = 6; bvy *= -1; }
          if (by > H - 6) { by = H - 6; bvy *= -1; }
          if (bvx > 0 && bx >= R.x - 6) break;
          if (bvx < 0) break;
        }
        return by;
      }
      function hud() {
        const total = you * 100 - ai * 20;
        let extra = '<span>Mode <b>' + PONG_LABELS[mode] + '</b></span>' +
          '<span class="opacity-70">[1 Easy · 2 Normal · 3 Expert · 4 2P]</span>';
        if (pendingMode !== mode) extra += '<span class="font-bold text-amber-600 dark:text-amber-400">→ ' + PONG_LABELS[pendingMode] + ' — Restart to apply</span>';
        extra += mode === '2p'
          ? '<span>P1 <b>' + you + '</b> · P2 <b>' + ai + '</b></span>'
          : '<span>You <b>' + you + '</b> · AI <b>' + ai + '</b></span>';
        if (over) extra += '<span class="font-bold">' + (mode === '2p' ? (you > ai ? 'P1 wins!' : 'P2 wins!') : (you > ai ? 'You win!' : 'AI wins')) + '</span>';
        api.setHud(api.hudLine({ score: total, best: api.saveBest(total), extra: extra }));
      }
      serve(Math.random() < 0.5 ? -1 : 1);
      hud();
      const onMove = (e) => {
        const p = api.pointerPos(e, v.canvas, W, H);
        L.ty = clampY(p.y);
      };
      v.canvas.addEventListener('pointermove', onMove);
      return {
        onKey(key, down) {
          keys[key] = down;
          if (down && key >= '1' && key <= '4') {
            const m = PONG_ORDER[Number(key) - 1];
            if (m) { pendingMode = m; pongModeSel = m; hud(); }
          }
        },
        step(dt) {
          if (over) return;
          const hsp = 340 * dt;
          const leftUp = mode === '2p' ? (keys.w || keys.W) : (keys.ArrowUp || keys.w || keys.W);
          const leftDown = mode === '2p' ? (keys.s || keys.S) : (keys.ArrowDown || keys.s || keys.S);
          if (leftUp) L.ty -= hsp;
          if (leftDown) L.ty += hsp;
          L.ty = clampY(L.ty);
          if (mode === '2p') {
            if (keys.ArrowUp) R.ty -= hsp;
            if (keys.ArrowDown) R.ty += hsp;
            R.ty = clampY(R.ty);
          } else {
            const cfg = PONG_CPU[mode];
            let target = (cfg.predict && ball.vx > 0) ? predictY() : ball.y;
            target += cpuErr + Math.sin(performance.now() / 650) * cfg.err * 0.35;
            const d = target - R.ty, max = cfg.speed * dt;
            R.ty += clampN(d, -max, max);
            R.ty = clampY(R.ty);
          }
          // Smooth paddle follow for both paddles.
          const lf = 1 - Math.exp(-26 * dt);
          L.y += (L.ty - L.y) * lf;
          R.y += (R.ty - R.y) * lf;
          L.y = clampY(L.y); R.y = clampY(R.y);
          if (ball.pause > 0) { ball.pause -= dt; return; }
          ball.x += ball.vx * 60 * dt; ball.y += ball.vy * 60 * dt;
          trail.unshift({ x: ball.x, y: ball.y });
          if (trail.length > 10) trail.pop();
          if (ball.y < 6) { ball.y = 6; ball.vy *= -1; }
          if (ball.y > H - 6) { ball.y = H - 6; ball.vy *= -1; }
          const hit = (P) => Math.abs(ball.x - P.x) < 12 && Math.abs(ball.y - P.y) < P.h / 2 + 6;
          if (ball.vx < 0 && hit(L)) {
            ball.vx = Math.min(10, Math.abs(ball.vx) * 1.04 + 0.1);
            ball.vy += (ball.y - L.y) * 0.06;
            ball.x = L.x + 12;
          }
          if (ball.vx > 0 && hit(R)) {
            ball.vx = -Math.min(10, Math.abs(ball.vx) * 1.04 - 0.1);
            ball.vy += (ball.y - R.y) * 0.06;
            ball.x = R.x - 12;
          }
          ball.vy = clampN(ball.vy, -6, 6);
          if (ball.x < -10) { ai++; hud(); if (ai >= 7) { over = true; hud(); } else serve(1); }
          if (ball.x > W + 10) { you++; hud(); if (you >= 7) { over = true; hud(); } else serve(-1); }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.grid;
          for (let y = 8; y < H; y += 22) c.fillRect(W / 2 - 1, y, 2, 12);
          trail.forEach((t, i) => {
            const f = 1 - i / Math.max(1, trail.length);
            c.globalAlpha = 0.16 * f; c.fillStyle = P.accent;
            c.beginPath(); c.arc(t.x, t.y, 6 * f + 1, 0, 7); c.fill();
          });
          c.globalAlpha = 1;
          c.fillStyle = P.accent;
          rr(c, L.x - L.w / 2, L.y - L.h / 2, L.w, L.h, 5); c.fill();
          c.fillStyle = mode === '2p' ? P.rose : P.muted;
          rr(c, R.x - R.w / 2, R.y - R.h / 2, R.w, R.h, 5); c.fill();
          c.fillStyle = P.ink;
          c.beginPath(); c.arc(ball.x, ball.y, 6, 0, 7); c.fill();
          c.font = 'bold 34px system-ui'; c.textAlign = 'center';
          c.globalAlpha = 0.25;
          c.fillText(you, W / 2 - 60, 60);
          c.fillText(ai, W / 2 + 60, 60);
          c.globalAlpha = 0.55; c.fillStyle = P.muted; c.font = 'bold 11px system-ui';
          c.fillText(mode === '2p' ? 'P1' : 'You', W / 2 - 60, 78);
          c.fillText(mode === '2p' ? 'P2' : 'AI', W / 2 + 60, 78);
          c.globalAlpha = 1;
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 26px system-ui';
            c.fillText(mode === '2p' ? (you > ai ? 'P1 wins!' : 'P2 wins!') : (you > ai ? 'You win!' : 'AI wins'), W / 2, H / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('pointermove', onMove); }
      };
    }
  });
})();
