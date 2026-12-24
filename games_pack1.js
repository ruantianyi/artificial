/* Anthocyan AI 8.1 arcade pack 1 (ULTRA): snake, breakout, pong. Requires games_arcade.js.
   Modes: snake 1-6 (Classic/Wrap/Speed/Zen/Maze/Portal), breakout 1-3
   (Classic/Blitz/Endless), pong 1-4 (Easy/Normal/Expert/2P); selection applies
   on restart. Movement is smoothed: snake segments lerp between grid steps,
   paddles lerp toward their targets, balls carry a short fading trail.
   ULTRA adds shared synth SFX (M toggles mute) + particles for all games,
   snake golden apples/combos/levels, breakout level layouts/boss/lasers,
   and pong spin/rally/momentum/sudden-death. Theme-aware. */
(function () {
  'use strict';
  // Selected mode per game; read at init so a mode key applies on restart.
  let snakeModeSel = 'classic', breakoutModeSel = 'classic', pongModeSel = 'normal';
  function rr(c, x, y, w, h, r) {
    c.beginPath();
    if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h);
  }
  function clampN(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // ---------------------- SHARED: synth SFX (guarded) ----------------------
  // Created/resumed only on first input (keydown/pointerdown call sfxEnsure);
  // every path is try/catch guarded so missing WebAudio never throws.
  let AC = null, sfxMuted = !(window.GamesAudio && window.GamesAudio.sfxEnabled());
  window.addEventListener('gamesaudiochange', function (e) { sfxMuted = !(e.detail && e.detail.sfx); });
  function sfxEnsure() {
    try {
      if (!AC) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return false;
        AC = new Ctx();
      }
      if (AC.state === 'suspended') AC.resume();
      return true;
    } catch (e) { return false; }
  }
  function tone(f0, f1, dur, type, vol, delay) {
    if (sfxMuted || !AC) return;
    try {
      const t = AC.currentTime + (delay || 0);
      const o = AC.createOscillator(), g = AC.createGain();
      o.type = type || 'square';
      o.frequency.setValueAtTime(Math.max(20, f0), t);
      if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
      g.gain.setValueAtTime(vol || 0.06, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(AC.destination);
      o.start(t); o.stop(t + dur + 0.03);
    } catch (e) { /* audio unavailable: stay silent */ }
  }
  function sfx(name, arg) {
    if (sfxMuted || !AC) return;
    try {
      if (name === 'eat') { const c = arg || 0; tone(520 + c * 55, 880 + c * 55, 0.09, 'square', 0.05); }
      else if (name === 'golden') [880, 1174, 1568].forEach((f, i) => tone(f, f, 0.13, 'triangle', 0.07, i * 0.07));
      else if (name === 'die') tone(320, 55, 0.45, 'sawtooth', 0.08);
      else if (name === 'level') { tone(440, 440, 0.09, 'square', 0.06); tone(660, 660, 0.09, 'square', 0.06, 0.09); tone(880, 880, 0.15, 'square', 0.06, 0.18); }
      else if (name === 'portal') tone(280, 920, 0.18, 'sine', 0.06);
      else if (name === 'hit') tone(300 + (arg || 0) * 16, 300 + (arg || 0) * 16, 0.06, 'square', 0.05);
      else if (name === 'wall') tone(170, 170, 0.05, 'square', 0.025);
      else if (name === 'score') { tone(660, 660, 0.1, 'square', 0.06); tone(990, 990, 0.18, 'square', 0.06, 0.1); }
      else if (name === 'lose') tone(400, 190, 0.25, 'square', 0.06);
      else if (name === 'break') tone(720 + (arg || 0) * 18, 430, 0.07, 'square', 0.045);
      else if (name === 'boom') { tone(160, 38, 0.3, 'sawtooth', 0.09); tone(90, 30, 0.35, 'square', 0.07, 0.02); }
      else if (name === 'power') { tone(523, 523, 0.08, 'square', 0.05); tone(784, 784, 0.13, 'square', 0.05, 0.08); }
      else if (name === 'laser') tone(1250, 280, 0.08, 'sawtooth', 0.028);
      else if (name === 'fanfare') [523, 659, 784, 1046].forEach((f, i) => tone(f, f, 0.15, 'triangle', 0.07, i * 0.09));
      else if (name === 'bounce') tone(240, 240, 0.05, 'square', 0.04);
    } catch (e) { /* ignore */ }
  }
  function sfxToggleMute() { sfxMuted = !sfxMuted; if (!sfxMuted) sfxEnsure(); return sfxMuted; }
  function soundHud() { return '<span>Sound <b>' + (sfxMuted ? 'off' : 'on') + ' (M)</b></span>'; }

  // ---------------------- SHARED: particle system ----------------------
  function makeParticles() {
    let ps = [];
    return {
      burst(x, y, color, n, spd, life, size) {
        n = n || 14; spd = spd || 140; life = life || 0.6; size = size || 3;
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2, s = spd * (0.3 + Math.random() * 0.7);
          ps.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 40, t: 0, life: life * (0.6 + Math.random() * 0.4), color: color || '#ffffff', size: size * (0.6 + Math.random() * 0.8) });
        }
        if (ps.length > 420) ps.splice(0, ps.length - 420);
      },
      update(dt) {
        for (let i = ps.length - 1; i >= 0; i--) {
          const p = ps[i]; p.t += dt;
          if (p.t >= p.life) { ps.splice(i, 1); continue; }
          p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.vx *= (1 - 1.8 * dt);
        }
      },
      draw(c) {
        for (const p of ps) {
          c.globalAlpha = Math.max(0, 1 - p.t / p.life);
          c.fillStyle = p.color;
          c.beginPath(); c.arc(p.x, p.y, Math.max(0.4, p.size * (1 - p.t / p.life * 0.5)), 0, 7); c.fill();
        }
        c.globalAlpha = 1;
      },
      clear() { ps = []; },
      count() { return ps.length; }
    };
  }

  // ------------------------------- SNAKE -------------------------------
  const SNAKE_LABELS = { classic: 'Classic', wrap: 'Wrap', speed: 'Speed Trial', zen: 'Zen', maze: 'Maze', portal: 'Portal' };
  const SNAKE_ORDER = ['classic', 'wrap', 'speed', 'zen', 'maze', 'portal'];
  ARCADE.register('snake', {
    name: 'Snake', icon: '🐍', desc: 'Eat, grow, survive',
    init(api) {
      const mode = snakeModeSel;
      let pendingMode = snakeModeSel;
      const N = 20, S = 22, W = N * S, H = N * S;
      const v = api.makeCanvas(W + 8, H + 8);
      const ox = 4, oy = 4;
      const particles = makeParticles();
      let snake = [{ x: 9, y: 10 }, { x: 8, y: 10 }, { x: 7, y: 10 }];
      let prevSnake = snake.map(s => ({ x: s.x, y: s.y }));
      let dir = { x: 1, y: 0 };
      const queue = [];
      let food = { x: 14, y: 10 }, score = 0, acc = 0, over = false, won = false;
      let timeLeft = mode === 'speed' ? 60 : 0, hudT = 0;
      let level = 1, lastLevel = 1, comboN = 0, comboT = 0;
      let golden = null, shakeT = 0;
      const comboMult = () => 1 + Math.min(Math.max(0, comboN - 1), 4) * 0.5;
      // Maze wall layouts cycle every level; spawn row cells are never walled.
      function wallsFor(lv) {
        const w = new Set();
        const add = (x, y) => { if (x > 0 && x < N - 1 && y > 0 && y < N - 1 && !(y === 10 && x >= 6 && x <= 11)) w.add(x + ',' + y); };
        const pat = (lv - 1) % 4;
        if (pat === 0) { // twin gates
          for (let y = 1; y < N - 1; y++) { if (![3, 10, 17].includes(y)) add(5, y); if (![6, 12, 18].includes(y)) add(14, y); }
        } else if (pat === 1) { // ring with mid gaps
          for (let x = 4; x <= 15; x++) { if (x !== 9 && x !== 10) { add(x, 4); add(x, 15); } }
          for (let y = 4; y <= 15; y++) { if (y !== 9 && y !== 10) { add(4, y); add(15, y); } }
        } else if (pat === 2) { // plus
          for (let i = -4; i <= 4; i++) { if (i !== 0) { add(10 + i, 10); add(10, 10 + i); } }
          add(3, 3); add(16, 3); add(3, 16); add(16, 16); add(10, 10);
        } else { // corner forts + centre bar
          [[3, 3], [14, 3], [3, 14], [14, 14]].forEach(([cx, cy]) => {
            for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dx !== 0 || dy !== 0) add(cx + dx, cy + dy);
          });
          for (let x = 8; x <= 11; x++) add(x, 5);
          for (let x = 8; x <= 11; x++) add(x, 14);
        }
        return w;
      }
      let walls = mode === 'maze' ? wallsFor(1) : new Set();
      const PORTAL_PAIRS = [[{ x: 3, y: 3 }, { x: 16, y: 16 }], [{ x: 16, y: 3 }, { x: 3, y: 16 }]];
      const portalMap = {};
      PORTAL_PAIRS.forEach(([a, b]) => { portalMap[a.x + ',' + a.y] = b; portalMap[b.x + ',' + b.y] = a; });
      const isPortal = (x, y) => mode === 'portal' && !!portalMap[x + ',' + y];
      const speed = () => mode === 'speed' ? 0.07 : mode === 'zen' ? 0.17 : Math.max(0.05, 0.14 - score * 0.004 - (level - 1) * 0.008);
      function freeCell(f) {
        return !snake.some(s => s.x === f.x && s.y === f.y) && !walls.has(f.x + ',' + f.y) && !isPortal(f.x, f.y);
      }
      function placeFood() {
        for (let t = 0; t < 1000; t++) {
          const f = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) };
          if (freeCell(f) && !(golden && golden.x === f.x && golden.y === f.y)) { food = f; return; }
        }
      }
      function placeGolden() {
        for (let t = 0; t < 1000; t++) {
          const f = { x: Math.floor(Math.random() * N), y: Math.floor(Math.random() * N) };
          if (freeCell(f) && !(food.x === f.x && food.y === f.y)) { golden = { x: f.x, y: f.y, t: 7 }; return; }
        }
      }
      function queueDir(d) {
        const last = queue.length ? queue[queue.length - 1] : dir;
        if ((d.x === last.x && d.y === last.y) || (d.x === -last.x && d.y === -last.y)) return;
        if (queue.length < 3) queue.push(d);
      }
      function selfHit(h) { return snake.some(s => s.x === h.x && s.y === h.y); }
      function die() {
        over = true; shakeT = 0.45; sfx('die');
        particles.burst(ox + snake[0].x * S + S / 2, oy + snake[0].y * S + S / 2, '#fb7185', 26, 190, 0.7, 3.5);
        hud();
      }
      function onLevelUp() {
        sfx('level');
        particles.burst(ox + snake[0].x * S + S / 2, oy + snake[0].y * S + S / 2, '#fbbf24', 22, 170, 0.7, 3);
        if (mode === 'maze') {
          walls = wallsFor(level);
          snake.forEach(s2 => walls.delete(s2.x + ',' + s2.y));
          if (walls.has(food.x + ',' + food.y)) placeFood();
        }
      }
      function checkLevel() {
        const nl = Math.floor(score / 50) + 1;
        if (nl > lastLevel) { lastLevel = nl; level = nl; onLevelUp(); }
      }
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
          const wall = hx < 0 || hy < 0 || hx >= N || hy >= N || walls.has(hx + ',' + hy);
          if (!wall && !selfHit({ x: hx, y: hy })) return { head: { x: hx, y: hy }, dir: d };
          if (mode !== 'zen') return null;
        }
        return null;
      }
      function hud() {
        let extra = '<span>Mode <b>' + SNAKE_LABELS[mode] + '</b></span>' +
          '<span class="opacity-70">[1 Classic · 2 Wrap · 3 Speed · 4 Zen · 5 Maze · 6 Portal]</span>';
        if (pendingMode !== mode) extra += '<span class="font-bold text-amber-600 dark:text-amber-400">→ ' + SNAKE_LABELS[pendingMode] + ' — Restart to apply</span>';
        extra += '<span>Level <b>' + level + '</b></span>';
        if (comboN >= 2 && comboT > 0) extra += '<span class="font-bold text-amber-600 dark:text-amber-400">Combo x' + comboMult() + ' (' + comboN + ') ' + Math.ceil(comboT) + 's</span>';
        if (golden && !over) extra += '<span class="font-bold text-amber-600 dark:text-amber-400">Golden! ' + Math.ceil(golden.t) + 's</span>';
        extra += soundHud();
        if (mode === 'speed' && !over) extra += '<span>Time <b>' + Math.max(0, Math.ceil(timeLeft)) + 's</b></span>';
        if (over) extra += '<span class="font-bold">' + (won ? 'You win!' : (mode === 'speed' && timeLeft <= 0 ? 'Time up!' : 'Game over — Restart to retry')) + '</span>';
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: extra }));
      }
      hud();
      let touchStart = null;
      const onTouchStart = (e) => { sfxEnsure(); const p = api.pointerPos(e, v.canvas, W + 8, H + 8); touchStart = p; };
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
      const onPointer = () => sfxEnsure();
      v.canvas.addEventListener('pointerdown', onPointer);
      return {
        _dbg: {
          state: () => ({ mode: mode, score: score, level: level, comboN: comboN, comboMult: comboMult(), comboT: comboT, golden: golden ? { x: golden.x, y: golden.y, t: golden.t } : null, food: { x: food.x, y: food.y }, over: over, won: won, head: { x: snake[0].x, y: snake[0].y }, len: snake.length, walls: walls.size, particles: particles.count(), muted: sfxMuted }),
          spawnGolden: () => { golden = null; placeGolden(); hud(); return golden; },
          setFood: (x, y) => { food = { x: x, y: y }; },
          setGolden: (x, y) => { golden = { x: x, y: y, t: 7 }; }
        },
        onKey(key, down) {
          if (!down) return;
          sfxEnsure();
          if (key === 'm' || key === 'M') { sfxToggleMute(); hud(); return; }
          if (key === 'ArrowUp' || key === 'w' || key === 'W') queueDir({ x: 0, y: -1 });
          else if (key === 'ArrowDown' || key === 's' || key === 'S') queueDir({ x: 0, y: 1 });
          else if (key === 'ArrowLeft' || key === 'a' || key === 'A') queueDir({ x: -1, y: 0 });
          else if (key === 'ArrowRight' || key === 'd' || key === 'D') queueDir({ x: 1, y: 0 });
          else if (key >= '1' && key <= '6') {
            const m = SNAKE_ORDER[Number(key) - 1];
            if (m) { pendingMode = m; snakeModeSel = m; hud(); }
          }
        },
        step(dt) {
          particles.update(dt);
          if (shakeT > 0) shakeT -= dt;
          if (over) return;
          if (comboT > 0) { comboT -= dt; if (comboT <= 0) { comboN = 0; comboT = 0; hud(); } }
          if (golden) { golden.t -= dt; if (golden.t <= 0) { golden = null; hud(); } }
          hudT += dt;
          if (mode === 'speed') {
            timeLeft -= dt;
            if (timeLeft <= 0) { timeLeft = 0; over = true; sfx('lose'); hud(); return; }
          }
          if ((comboN >= 2 || golden) && hudT >= 0.25) { hudT = 0; hud(); }
          acc += dt;
          let guard = 0;
          while (acc >= speed() && guard++ < 10) {
            acc -= speed();
            if (queue.length) dir = queue.shift();
            const res = resolveMove();
            if (!res) { die(); return; }
            if (mode === 'zen' && (res.dir.x !== dir.x || res.dir.y !== dir.y)) queue.length = 0;
            prevSnake = snake.map(s => ({ x: s.x, y: s.y }));
            dir = res.dir;
            let head = res.head;
            if (mode === 'portal' && portalMap[head.x + ',' + head.y]) {
              const dest = portalMap[head.x + ',' + head.y];
              const bodyNoTail = snake.slice(0, -1);
              if (bodyNoTail.some(s2 => s2.x === dest.x && s2.y === dest.y)) { die(); return; }
              sfx('portal');
              particles.burst(ox + dest.x * S + S / 2, oy + dest.y * S + S / 2, '#a78bfa', 14, 150, 0.5, 3);
              head = { x: dest.x, y: dest.y };
            }
            const ateGolden = golden && head.x === golden.x && head.y === golden.y;
            const ateFood = head.x === food.x && head.y === food.y;
            snake.unshift(head);
            if (ateGolden || ateFood) {
              comboN = comboT > 0 ? comboN + 1 : 1; comboT = 4;
              const mult = comboMult();
              if (ateGolden) {
                score += Math.round(50 * mult); golden = null;
                sfx('golden');
                particles.burst(ox + head.x * S + S / 2, oy + head.y * S + S / 2, '#fbbf24', 30, 220, 0.8, 3.5);
              } else {
                score += Math.round(10 * mult);
                sfx('eat', comboN - 1);
                particles.burst(ox + head.x * S + S / 2, oy + head.y * S + S / 2, '#fb7185', 16, 170, 0.6, 3);
              }
              checkLevel();
              if (snake.length >= N * N) { over = true; won = true; hud(); }
              else { if (ateFood) placeFood(); if (!ateGolden && Math.random() < 0.28 && !golden) placeGolden(); hud(); }
              if (over) return;
            } else snake.pop();
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W + 8, H + 8);
          c.save();
          if (shakeT > 0) { const a = shakeT / 0.45 * 6; c.translate((Math.random() * 2 - 1) * a, (Math.random() * 2 - 1) * a); }
          c.fillStyle = P.grid;
          for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { if ((i + j) % 2 === 0) c.fillRect(ox + i * S, oy + j * S, S - 1, S - 1); }
          if (mode === 'maze') {
            c.fillStyle = P.muted;
            walls.forEach(k2 => { const [wx, wy] = k2.split(',').map(Number); rr(c, ox + wx * S + 1, oy + wy * S + 1, S - 2, S - 2, 4); c.fill(); });
            c.strokeStyle = P.line; c.lineWidth = 1;
            walls.forEach(k2 => { const [wx, wy] = k2.split(',').map(Number); rr(c, ox + wx * S + 1, oy + wy * S + 1, S - 2, S - 2, 4); c.stroke(); });
          }
          if (mode === 'portal') {
            const pulseP = 1 + Math.sin(performance.now() / 200) * 0.12;
            PORTAL_PAIRS.forEach(pair => pair.forEach(pt => {
              const cx = ox + pt.x * S + S / 2, cy = oy + pt.y * S + S / 2;
              c.strokeStyle = '#a78bfa'; c.lineWidth = 3;
              c.beginPath(); c.arc(cx, cy, (S / 2 - 2) * pulseP, 0, 7); c.stroke();
              c.fillStyle = '#a78bfa'; c.globalAlpha = 0.3;
              c.beginPath(); c.arc(cx, cy, (S / 2 - 6) * pulseP, 0, 7); c.fill(); c.globalAlpha = 1;
              c.fillStyle = '#ede9fe';
              c.beginPath(); c.arc(cx + Math.cos(performance.now() / 300) * 4, cy + Math.sin(performance.now() / 300) * 4, 2, 0, 7); c.fill();
            }));
          }
          const pulse = 1 + Math.sin(performance.now() / 180) * 0.12;
          c.fillStyle = P.rose; c.globalAlpha = 0.25;
          c.beginPath(); c.arc(ox + food.x * S + S / 2, oy + food.y * S + S / 2, (S / 2 - 1) * pulse, 0, 7); c.fill();
          c.globalAlpha = 1;
          c.beginPath(); c.arc(ox + food.x * S + S / 2, oy + food.y * S + S / 2, (S / 2 - 4) * pulse, 0, 7); c.fill();
          if (golden) {
            const gx = ox + golden.x * S + S / 2, gy = oy + golden.y * S + S / 2;
            const gp = 1 + Math.sin(performance.now() / 120) * 0.18;
            c.fillStyle = '#f59e0b'; c.globalAlpha = 0.3;
            c.beginPath(); c.arc(gx, gy, (S / 2 + 1) * gp, 0, 7); c.fill(); c.globalAlpha = 1;
            c.fillStyle = '#fbbf24';
            c.beginPath(); c.arc(gx, gy, (S / 2 - 3) * gp, 0, 7); c.fill();
            c.fillStyle = '#fffbeb';
            c.beginPath(); c.arc(gx - 2.5, gy - 2.5, 2.2, 0, 7); c.fill();
            c.strokeStyle = '#d97706'; c.lineWidth = 2.5;
            c.beginPath(); c.arc(gx, gy, S / 2 + 2, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clampN(golden.t / 7, 0, 1)); c.stroke();
          }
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
          particles.draw(c);
          c.restore();
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W + 8, H + 8);
            c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
            c.fillText(won ? 'You win!' : (mode === 'speed' && timeLeft <= 0 ? 'Time up!' : 'Game over'), (W + 8) / 2, (H + 8) / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('touchstart', onTouchStart); v.canvas.removeEventListener('touchend', onTouchEnd); v.canvas.removeEventListener('pointerdown', onPointer); }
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
      const particles = makeParticles();
      const PU = {
        wide: { label: 'W', color: '#0d9488', msg: 'Wide paddle!' },
        multi: { label: 'M', color: '#d97706', msg: 'Multi-ball!' },
        slow: { label: 'S', color: '#0284c7', msg: 'Slow ball!' },
        life: { label: '♥', color: '#e11d48', msg: '+1 Life!' },
        laser: { label: 'L', color: '#7c3aed', msg: 'Lasers!' }
      };
      let paddle, balls, bricks, score, lives, over, won, keys, powerups, timeLeft, level, wideT, slowT, effectMsg, effectT, hudT;
      let boss = null, lasers = [], flashes = [], brickCombo = 0, laserT = 0, laserFireT = 0;
      function clampX(x, w) { return Math.max(w / 2 + 4, Math.min(W - w / 2 - 4, x)); }
      const lvlSpeedF = () => Math.min(1.5, 1 + (level - 1) * 0.07);
      function addBrick(c2, r, hp, kind) { bricks.push({ c: c2, r: r, hp: hp, maxHp: hp, kind: kind || 'normal' }); }
      function buildLevel(lv) {
        bricks = []; boss = null;
        if (lv % 5 === 0) { // BOSS CORE level: guards + roaming core
          for (let c2 = 1; c2 < COLS - 1; c2 += 2) { addBrick(c2, 3, 2); addBrick(c2, 4, 1); }
          addBrick(1, 1, 1, 'explosive'); addBrick(6, 1, 1, 'explosive');
          const bossHp = 14 + lv * 2;
          boss = { x: W / 2, y: 78, w: 128, h: 46, vx: 42, hp: bossHp, maxHp: bossHp };
          return;
        }
        const pat = (lv - 1) % 5;
        if (pat === 0) { // classic rows (level 1 keeps original shape)
          for (let r = 0; r < ROWS; r++) for (let c2 = 0; c2 < COLS; c2++) addBrick(c2, r, r === 0 ? 2 : 1);
        } else if (pat === 1) { // checker
          for (let r = 0; r < 6; r++) for (let c2 = 0; c2 < COLS; c2++) if ((r + c2) % 2 === 0) addBrick(c2, r, r === 0 ? 2 : 1);
        } else if (pat === 2) { // diamond
          const widths = [2, 4, 6, 8, 6, 4, 2];
          widths.forEach((wd, r) => { const start = Math.round((COLS - wd) / 2); for (let i = 0; i < wd; i++) addBrick(start + i, r, r <= 1 ? 2 : 1); });
          addBrick(0, 3, 1, 'explosive'); addBrick(7, 3, 1, 'explosive');
        } else if (pat === 3) { // fortress: steel walls, explosive heart
          for (let r = 0; r < ROWS; r++) { addBrick(0, r, 999, 'steel'); addBrick(7, r, 999, 'steel'); }
          for (let c2 = 1; c2 < 7; c2++) addBrick(c2, 0, 999, 'steel');
          for (let r = 1; r < ROWS; r++) for (let c2 = 1; c2 < 7; c2++) addBrick(c2, r, r === 1 ? 2 : 1);
          bricks.forEach(b => { if ((b.c === 3 || b.c === 4) && b.r === 3 && b.kind === 'normal') { b.kind = 'explosive'; b.hp = 1; b.maxHp = 1; } });
        } else { // explosive field
          for (let r = 0; r < ROWS; r++) for (let c2 = 0; c2 < COLS; c2++) addBrick(c2, r, r === 0 ? 3 : (r === 1 ? 2 : 1));
          [[1, 2], [6, 2], [3, 4], [4, 1], [3, 2]].forEach(([c2, r]) => { const b = bricks.find(x => x.c === c2 && x.r === r); if (b) { b.kind = 'explosive'; b.hp = 1; b.maxHp = 1; } });
        }
      }
      function brickXY(b) { return { x: 20 + b.c * BW + (BW - 3) / 2, y: 44 + b.r * 22 + 9.5 }; }
      const comboMultB = () => 1 + Math.min(brickCombo, 15) * 0.1;
      function registerBreak(b) {
        brickCombo++;
        const p = brickXY(b);
        particles.burst(p.x, p.y, b.kind === 'explosive' ? '#f59e0b' : COLORS[((b.r % COLORS.length) + COLORS.length) % COLORS.length], b.kind === 'explosive' ? 24 : 12, b.kind === 'explosive' ? 210 : 150, 0.55, 3);
      }
      function scoreBreak(b) { score += Math.round((b.kind === 'explosive' ? 30 : 10) * comboMultB()); }
      function explodeAt(c2, r) {
        flashes.push({ x: 20 + c2 * BW + BW / 2, y: 44 + r * 22 + 10, t: 0 });
        sfx('boom');
        particles.burst(20 + c2 * BW + BW / 2, 44 + r * 22 + 10, '#f59e0b', 28, 230, 0.7, 4);
        const victims = [];
        bricks.forEach((b, i) => { if (Math.abs(b.c - c2) <= 1 && Math.abs(b.r - r) <= 1 && b.kind !== 'steel') victims.push(i); });
        const chain = [];
        for (let k = victims.length - 1; k >= 0; k--) {
          const i = victims[k], b = bricks[i];
          if (!b) continue;
          b.hp--;
          if (b.hp <= 0) { bricks.splice(i, 1); registerBreak(b); scoreBreak(b); if (b.kind === 'explosive') chain.push(b); }
          else score += 5;
        }
        chain.forEach(b => explodeAt(b.c, b.r));
        hud();
      }
      function destroyBrickAt(i) {
        const b = bricks[i];
        bricks.splice(i, 1);
        registerBreak(b); scoreBreak(b);
        const p = brickXY(b);
        spawnPowerup(p.x, p.y);
        if (b.kind === 'explosive') explodeAt(b.c, b.r);
      }
      function damageBrick(i) {
        const b = bricks[i];
        if (!b) return 'none';
        if (b.kind === 'steel') { sfx('wall'); return 'steel'; }
        b.hp--;
        if (b.hp <= 0) { sfx('break', brickCombo); destroyBrickAt(i); return 'dead'; }
        score += 5; sfx('break', brickCombo);
        const p = brickXY(b);
        particles.burst(p.x, p.y, '#e2e8f0', 5, 90, 0.35, 2);
        return 'hit';
      }
      function damageBoss() {
        if (!boss) return;
        boss.hp--; score += 5; sfx('break', brickCombo);
        particles.burst(boss.x, boss.y, '#c084fc', 9, 160, 0.45, 3);
        if (boss.hp <= 0) {
          const bx = boss.x, by = boss.y;
          boss = null; brickCombo++; score += Math.round((250 + level * 50) * comboMultB());
          sfx('boom');
          particles.burst(bx, by, '#a855f7', 44, 280, 0.9, 4);
          particles.burst(bx, by, '#fbbf24', 24, 200, 0.8, 3);
        }
        hud();
      }
      function levelClear() {
        const bonus = 100 * level;
        score += bonus;
        sfx('fanfare');
        for (let i = 0; i < 6; i++) particles.burst(60 + i * 72, 60 + (i % 3) * 26, COLORS[i % COLORS.length], 20, 210, 0.9, 3.5);
        if (mode === 'classic' && level >= 5) { over = true; won = true; score += lives * 50; hud(); return; }
        level++; buildLevel(level); brickCombo = 0;
        showEffect('Level ' + level + '!  +' + bonus + ' bonus');
        hud();
      }
      function resetBall() {
        const f = lvlSpeedF();
        balls = [{ x: paddle.x, y: paddle.y - 10, vx: 2.6 * f * (Math.random() < 0.5 ? -1 : 1), vy: -3.4 * f, stuck: true, trail: [] }];
      }
      function hud() {
        let extra = '<span>Mode <b>' + BREAKOUT_LABELS[mode] + '</b></span>' +
          '<span class="opacity-70">[1 Classic · 2 Blitz · 3 Endless]</span>';
        if (pendingMode !== mode) extra += '<span class="font-bold text-amber-600 dark:text-amber-400">→ ' + BREAKOUT_LABELS[pendingMode] + ' — Restart to apply</span>';
        extra += '<span>Level <b>' + level + '</b></span>';
        extra += '<span>Lives <b>' + lives + '</b></span>';
        if (brickCombo >= 2 && !over) extra += '<span class="font-bold text-amber-600 dark:text-amber-400">Combo x' + comboMultB().toFixed(1) + ' (' + brickCombo + ')</span>';
        if (boss && !over) extra += '<span class="font-bold text-purple-600 dark:text-purple-300">CORE ' + Math.max(0, boss.hp) + ' HP</span>';
        if (mode === 'blitz' && !over) extra += '<span>Time <b>' + Math.max(0, Math.ceil(timeLeft)) + 's</b></span>';
        if (wideT > 0) extra += '<span class="opacity-70">Wide ' + Math.ceil(wideT) + 's</span>';
        if (slowT > 0) extra += '<span class="opacity-70">Slow ' + Math.ceil(slowT) + 's</span>';
        if (laserT > 0) extra += '<span class="font-bold text-purple-600 dark:text-purple-300">Lasers ' + Math.ceil(laserT) + 's</span>';
        extra += soundHud();
        if (over) extra += '<span class="font-bold">' + (won ? 'You win!' : (mode === 'blitz' && timeLeft <= 0 ? 'Time up!' : 'Game over')) + '</span>';
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: extra }));
      }
      function resetFull() {
        paddle = { x: W / 2, tx: W / 2, y: H - 26, w: 76, tw: 76 };
        score = 0; lives = 3; over = false; won = false;
        powerups = []; lasers = []; flashes = []; boss = null;
        timeLeft = mode === 'blitz' ? 90 : 0; level = 1;
        wideT = 0; slowT = 0; laserT = 0; laserFireT = 0; brickCombo = 0;
        effectMsg = ''; effectT = 0; hudT = 0; keys = {};
        buildLevel(1);
        resetBall();
        hud();
      }
      function showEffect(msg) { effectMsg = msg; effectT = 1.8; }
      function spawnPowerup(x, y) {
        if (Math.random() > 0.2) return;
        const r = Math.random();
        const type = r < 0.24 ? 'wide' : r < 0.46 ? 'multi' : r < 0.64 ? 'slow' : r < 0.86 ? 'laser' : 'life';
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
        } else if (type === 'laser') {
          laserT = 8; laserFireT = 0; showEffect(PU.laser.msg);
        } else if (type === 'life') {
          lives = Math.min(6, lives + 1); showEffect(PU.life.msg);
        }
        sfx('power');
        hud();
      }
      resetFull();
      const onMove = (e) => {
        sfxEnsure();
        const p = api.pointerPos(e, v.canvas, W, H);
        paddle.tx = clampX(p.x, paddle.tw);
      };
      v.canvas.addEventListener('pointermove', onMove);
      const launch = () => { balls.forEach(b => { b.stuck = false; }); };
      const onDown = () => { sfxEnsure(); launch(); };
      v.canvas.addEventListener('pointerdown', onDown);
      return {
        _dbg: {
          state: () => ({ mode: mode, level: level, score: score, lives: lives, over: over, won: won, bricks: bricks.length, steel: bricks.filter(b => b.kind === 'steel').length, explosives: bricks.filter(b => b.kind === 'explosive').length, boss: boss ? { hp: boss.hp, maxHp: boss.maxHp, x: boss.x, y: boss.y } : null, brickCombo: brickCombo, laserT: laserT, balls: balls.length, particles: particles.count(), muted: sfxMuted }),
          setLevel: (n) => { level = n; buildLevel(n); hud(); },
          clearLevel: () => { levelClear(); },
          giveLaser: () => applyPowerup('laser'),
          explode: (c2, r) => explodeAt(c2, r),
          breakAll: () => { for (let i = bricks.length - 1; i >= 0; i--) if (bricks[i].kind !== 'steel') damageBrick(i); if (boss) { boss.hp = 1; damageBoss(); } hud(); }
        },
        onKey(key, down) {
          keys[key] = down;
          if (down) sfxEnsure();
          if (down && (key === 'm' || key === 'M')) { sfxToggleMute(); hud(); return; }
          if (down && key === ' ') launch();
          if (down && key >= '1' && key <= '3') {
            const m = BREAKOUT_ORDER[Number(key) - 1];
            if (m) { pendingMode = m; breakoutModeSel = m; hud(); }
          }
        },
        step(dt) {
          particles.update(dt);
          for (let i = flashes.length - 1; i >= 0; i--) { flashes[i].t += dt; if (flashes[i].t > 0.35) flashes.splice(i, 1); }
          if (over) return;
          if (mode === 'blitz') {
            timeLeft -= dt;
            hudT += dt;
            if (timeLeft <= 0) { timeLeft = 0; over = true; sfx('lose'); hud(); return; }
            if (hudT >= 0.25) { hudT = 0; hud(); }
          }
          if (wideT > 0) {
            wideT -= dt;
            if (wideT <= 0) { wideT = 0; paddle.tw = 76; paddle.tx = clampX(paddle.tx, paddle.tw); hud(); }
          }
          if (slowT > 0) { slowT -= dt; if (slowT <= 0) hud(); }
          if (laserT > 0) {
            laserT -= dt;
            laserFireT -= dt;
            if (laserFireT <= 0) {
              laserFireT = 0.16;
              lasers.push({ x: paddle.x - paddle.w / 2 + 5, y: paddle.y - 10 }, { x: paddle.x + paddle.w / 2 - 5, y: paddle.y - 10 });
              sfx('laser');
            }
            if (laserT <= 0) { laserT = 0; hud(); }
          }
          if (effectT > 0) effectT -= dt;
          hudT += dt;
          if (mode !== 'blitz' && hudT >= 0.3 && (wideT > 0 || slowT > 0 || laserT > 0)) { hudT = 0; hud(); }
          const ksp = 380 * dt;
          if (keys.ArrowLeft || keys.a || keys.A) paddle.tx -= ksp;
          if (keys.ArrowRight || keys.d || keys.D) paddle.tx += ksp;
          paddle.tx = clampX(paddle.tx, paddle.tw);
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
          // Lasers: twin paddle cannons auto-fire upward.
          for (let li = lasers.length - 1; li >= 0; li--) {
            const lz = lasers[li];
            lz.y -= 520 * dt;
            let consumed = lz.y < 6;
            if (!consumed && boss && Math.abs(lz.x - boss.x) < boss.w / 2 && Math.abs(lz.y - boss.y) < boss.h / 2 + 4) { damageBoss(); consumed = true; }
            for (let i = bricks.length - 1; i >= 0 && !consumed; i--) {
              const b = bricks[i];
              const bx = 20 + b.c * BW, by = 44 + b.r * 22;
              if (lz.x > bx && lz.x < bx + BW - 3 && lz.y > by && lz.y < by + 19) { damageBrick(i); hud(); consumed = true; }
            }
            if (consumed) lasers.splice(li, 1);
          }
          if (boss) {
            boss.x += boss.vx * dt;
            if (boss.x < boss.w / 2 + 12) { boss.x = boss.w / 2 + 12; boss.vx *= -1; }
            if (boss.x > W - boss.w / 2 - 12) { boss.x = W - boss.w / 2 - 12; boss.vx *= -1; }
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
                const cap = Math.min(8, 6.2 * lvlSpeedF());
                const sp2 = Math.min(cap, Math.hypot(ball.vx, ball.vy) * 1.015);
                const ang = -Math.PI / 2 + off * 1.1;
                ball.vx = sp2 * Math.cos(ang); ball.vy = sp2 * Math.sin(ang);
                ball.y = paddle.y - 10;
                brickCombo = 0; // paddle touch resets the combo meter
                sfx('bounce');
                hud();
              }
              if (boss && Math.abs(ball.x - boss.x) < boss.w / 2 + 4 && Math.abs(ball.y - boss.y) < boss.h / 2 + 4) {
                damageBoss();
                ball.vy *= -1;
                ball.y += ball.vy > 0 ? 3 : -3;
                break;
              }
              for (let i = bricks.length - 1; i >= 0; i--) {
                const b = bricks[i];
                const bx = 20 + b.c * BW, by = 44 + b.r * 22;
                if (ball.x > bx && ball.x < bx + BW - 3 && ball.y > by && ball.y < by + 19) {
                  damageBrick(i);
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
            lives--; brickCombo = 0; laserT = 0; lasers = [];
            if (lives <= 0) { over = true; sfx('die'); } else resetBall();
            hud();
            return;
          }
          if (!bricks.some(b => b.kind !== 'steel') && !boss) levelClear();
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          bricks.forEach(b => {
            const bx = 20 + b.c * BW, by = 44 + b.r * 22;
            if (b.kind === 'steel') {
              c.fillStyle = '#64748b'; c.globalAlpha = 1;
              rr(c, bx, by, BW - 3, 19, 4); c.fill();
              c.fillStyle = '#94a3b8';
              [[bx + 6, by + 5], [bx + BW - 9, by + 5], [bx + 6, by + 14], [bx + BW - 9, by + 14]].forEach(pt => { c.beginPath(); c.arc(pt[0], pt[1], 1.6, 0, 7); c.fill(); });
              c.strokeStyle = '#334155'; c.lineWidth = 1.5;
              rr(c, bx, by, BW - 3, 19, 4); c.stroke();
              return;
            }
            if (b.kind === 'explosive') {
              c.fillStyle = '#ea580c'; c.globalAlpha = 1;
              rr(c, bx, by, BW - 3, 19, 4); c.fill();
              c.fillStyle = '#fbbf24';
              c.beginPath(); c.arc(bx + (BW - 3) / 2, by + 9.5, 5 + Math.sin(performance.now() / 150 + b.c) * 0.8, 0, 7); c.fill();
              c.fillStyle = '#7c2d12'; c.font = 'bold 10px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
              c.fillText('!', bx + (BW - 3) / 2, by + 10);
              c.textBaseline = 'alphabetic';
              return;
            }
            const fracHp = b.maxHp > 0 ? b.hp / b.maxHp : 1;
            c.fillStyle = COLORS[((b.r % COLORS.length) + COLORS.length) % COLORS.length];
            c.globalAlpha = 0.45 + 0.55 * fracHp;
            rr(c, bx, by, BW - 3, 19, 4); c.fill();
            c.globalAlpha = 1;
            if (b.hp < b.maxHp) { // cracked state
              c.strokeStyle = 'rgba(0,0,0,0.55)'; c.lineWidth = 1.4;
              c.beginPath();
              c.moveTo(bx + 8, by + 2); c.lineTo(bx + (BW - 3) / 2, by + 10); c.lineTo(bx + BW - 12, by + 5);
              c.moveTo(bx + (BW - 3) / 2, by + 10); c.lineTo(bx + 14, by + 17);
              c.stroke();
            }
            if (b.maxHp > 1) {
              c.fillStyle = 'rgba(255,255,255,0.9)';
              for (let d = 0; d < b.hp; d++) { c.beginPath(); c.arc(bx + BW / 2 - (b.maxHp - 1) * 4 + d * 8, by + 16, 1.8, 0, 7); c.fill(); }
            }
          });
          if (boss) {
            c.fillStyle = '#6d28d9';
            rr(c, boss.x - boss.w / 2, boss.y - boss.h / 2, boss.w, boss.h, 12); c.fill();
            c.strokeStyle = '#c084fc'; c.lineWidth = 2.5;
            rr(c, boss.x - boss.w / 2, boss.y - boss.h / 2, boss.w, boss.h, 12); c.stroke();
            const pulseB = 1 + Math.sin(performance.now() / 160) * 0.15;
            c.fillStyle = '#f43f5e';
            c.beginPath(); c.arc(boss.x, boss.y, 13 * pulseB, 0, 7); c.fill();
            c.fillStyle = '#fff';
            c.beginPath(); c.arc(boss.x, boss.y, 5.5 * pulseB, 0, 7); c.fill();
            c.fillStyle = P.panel; c.fillRect(boss.x - boss.w / 2, boss.y - boss.h / 2 - 12, boss.w, 6);
            c.fillStyle = '#a855f7'; c.fillRect(boss.x - boss.w / 2, boss.y - boss.h / 2 - 12, boss.w * clampN(boss.hp / boss.maxHp, 0, 1), 6);
            c.fillStyle = P.ink; c.font = 'bold 11px system-ui'; c.textAlign = 'center';
            c.fillText('CORE ' + Math.max(0, boss.hp), boss.x, boss.y + boss.h / 2 + 16);
          }
          flashes.forEach(f => {
            c.globalAlpha = Math.max(0, 1 - f.t / 0.35);
            c.fillStyle = '#fbbf24';
            c.beginPath(); c.arc(f.x, f.y, 10 + f.t * 90, 0, 7); c.fill();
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
          lasers.forEach(lz => {
            c.strokeStyle = '#c084fc'; c.lineWidth = 3;
            c.beginPath(); c.moveTo(lz.x, lz.y); c.lineTo(lz.x, lz.y + 12); c.stroke();
            c.strokeStyle = '#f5d0fe'; c.lineWidth = 1.4;
            c.beginPath(); c.moveTo(lz.x, lz.y); c.lineTo(lz.x, lz.y + 12); c.stroke();
          });
          if (wideT > 0) {
            c.globalAlpha = 0.25; c.fillStyle = P.accent;
            rr(c, paddle.x - paddle.w / 2 - 3, paddle.y - 9, paddle.w + 6, 16, 8); c.fill();
            c.globalAlpha = 1;
          }
          c.fillStyle = P.ink;
          rr(c, paddle.x - paddle.w / 2, paddle.y - 6, paddle.w, 10, 5); c.fill();
          if (laserT > 0) {
            c.fillStyle = '#7c3aed';
            rr(c, paddle.x - paddle.w / 2 - 2, paddle.y - 14, 10, 12, 3); c.fill();
            rr(c, paddle.x + paddle.w / 2 - 8, paddle.y - 14, 10, 12, 3); c.fill();
            c.fillStyle = '#fbbf24';
            c.beginPath(); c.arc(paddle.x - paddle.w / 2 + 3, paddle.y - 15, 2.4, 0, 7); c.fill();
            c.beginPath(); c.arc(paddle.x + paddle.w / 2 - 3, paddle.y - 15, 2.4, 0, 7); c.fill();
          }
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
          particles.draw(c);
          if (brickCombo >= 3 && !over) {
            const bw2 = 110 * clampN(brickCombo / 20, 0, 1);
            c.fillStyle = P.panel; c.fillRect(10, 10, 110, 7);
            c.fillStyle = '#f59e0b'; c.fillRect(10, 10, bw2, 7);
            c.fillStyle = P.ink; c.font = 'bold 10px system-ui'; c.textAlign = 'left';
            c.fillText('COMBO x' + comboMultB().toFixed(1), 10, 30);
          }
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
    normal: { speed: 285, err: 18, predict: true },
    expert: { speed: 440, err: 6, predict: true }
  };
  ARCADE.register('pong', {
    name: 'Pong vs AI', icon: '🏓', desc: 'First to 7 wins',
    init(api) {
      const mode = pongModeSel;
      let pendingMode = pongModeSel;
      const W = 480, H = 320;
      const v = api.makeCanvas(W, H);
      const particles = makeParticles();
      let you = 0, ai = 0, over = false, keys = {}, cpuErr = 0;
      let rally = 0, hudT = 0;
      const mom = { side: null, t: 0 }; // momentum: scorer gets +35% paddle length for 6s
      const L = { x: 14, y: H / 2, ty: H / 2, w: 10, h: 64, th: 64, pv: 0, side: 'L' };
      const R = { x: W - 14, y: H / 2, ty: H / 2, w: 10, h: 64, th: 64, pv: 0, side: 'R' };
      let ball, trail = [];
      const isOT = () => you === 6 && ai === 6;
      function clampY2(y, h) { return Math.max(h / 2, Math.min(H - h / 2, y)); }
      function clampY(y) { return clampY2(y, L.h); }
      function refreshCpuErr() {
        const cfg = PONG_CPU[mode];
        cpuErr = cfg ? (Math.random() * 2 - 1) * cfg.err : 0;
      }
      function serve(dir) {
        const ot = isOT();
        ball = { x: W / 2, y: H / 2, vx: 4.2 * dir * (ot ? 1.25 : 1), vy: (Math.random() * 4 - 2), spin: 0, pause: 0.6, golden: ot };
        trail = [];
        rally = 0;
        refreshCpuErr();
      }
      function predictY() {
        let bx = ball.x, by = ball.y, bvy = ball.vy;
        const bvx = ball.vx, dt = 1 / 120;
        let bspin = ball.spin || 0;
        for (let i = 0; i < 360; i++) {
          bx += bvx * 60 * dt; by += bvy * 60 * dt;
          bvy = clampN(bvy + bspin * 1.4 * dt, -7.5, 7.5);
          bspin *= Math.exp(-0.55 * dt);
          if (by < 6) { by = 6; bvy *= -1; }
          if (by > H - 6) { by = H - 6; bvy *= -1; }
          if (bvx > 0 && bx >= R.x - 6) break;
          if (bvx < 0) break;
        }
        return by;
      }
      function paddleHit(P, sign) {
        const off = clampN((ball.y - P.y) / (P.h / 2), -1.2, 1.2);
        rally++;
        const base = Math.hypot(ball.vx, ball.vy);
        const sp = Math.min(11, base * 1.04 + 0.12); // rally speed ramp, capped
        const ang = clampN(off, -1, 1) * 1.05;
        ball.vx = sign * sp * Math.cos(ang);
        ball.vy = sp * Math.sin(ang);
        // ENGLISH: edge hits + paddle velocity impart curve spin.
        ball.spin = clampN(off * 3.2 + P.pv * 0.0035, -6, 6);
        ball.vy = clampN(ball.vy, -7.5, 7.5);
        ball.x = P.x + sign * 12;
        sfx('hit', rally);
        particles.burst(P.x + sign * 8, ball.y, sign > 0 ? (document.documentElement.classList.contains('dark') ? '#2dd4bf' : '#0d9488') : '#94a3b8', 7, 130, 0.4, 2.4);
        if (P === L) refreshCpuErr(); // fresh prediction error each approach
        hud();
      }
      function onScore(scorer) {
        const sx = scorer === 'L' ? W - 16 : 16;
        particles.burst(sx, clampN(ball.y, 20, H - 20), scorer === 'L' ? '#f59e0b' : '#38bdf8', 34, 260, 0.8, 3.5);
        particles.burst(W / 2, H / 2, '#ffffff', 12, 160, 0.5, 2.5);
        if (mode === '2p' || scorer === 'L') sfx('score'); else sfx('lose');
        mom.side = scorer; mom.t = 6;
        L.th = mom.side === 'L' ? 86 : 64;
        R.th = mom.side === 'R' ? 86 : 64;
        rally = 0;
        hud();
      }
      function hud() {
        const total = you * 100 - ai * 20;
        let extra = '<span>Mode <b>' + PONG_LABELS[mode] + '</b></span>' +
          '<span class="opacity-70">[1 Easy · 2 Normal · 3 Expert · 4 2P]</span>';
        if (pendingMode !== mode) extra += '<span class="font-bold text-amber-600 dark:text-amber-400">→ ' + PONG_LABELS[pendingMode] + ' — Restart to apply</span>';
        extra += mode === '2p'
          ? '<span>P1 <b>' + you + '</b> · P2 <b>' + ai + '</b></span>'
          : '<span>You <b>' + you + '</b> · AI <b>' + ai + '</b></span>';
        if (rally >= 3 && !over) extra += '<span class="font-bold text-amber-600 dark:text-amber-400">Rally ' + rally + '</span>';
        if (mom.side && mom.t > 0 && !over) extra += '<span class="font-bold">' + (mode === '2p' ? (mom.side === 'L' ? 'P1' : 'P2') : (mom.side === 'L' ? 'You' : 'AI')) + ' momentum ' + Math.ceil(mom.t) + 's</span>';
        if (isOT() && !over) extra += '<span class="font-bold text-amber-600 dark:text-amber-400">SUDDEN DEATH — next point wins</span>';
        extra += soundHud();
        if (over) extra += '<span class="font-bold">' + (mode === '2p' ? (you > ai ? 'P1 wins!' : 'P2 wins!') : (you > ai ? 'You win!' : 'AI wins')) + '</span>';
        api.setHud(api.hudLine({ score: total, best: api.saveBest(total), extra: extra }));
      }
      serve(Math.random() < 0.5 ? -1 : 1);
      hud();
      const onMove = (e) => {
        sfxEnsure();
        const p = api.pointerPos(e, v.canvas, W, H);
        L.ty = clampY2(p.y, L.th);
      };
      v.canvas.addEventListener('pointermove', onMove);
      const onDownP = () => sfxEnsure();
      v.canvas.addEventListener('pointerdown', onDownP);
      return {
        _dbg: {
          state: () => ({ mode: mode, you: you, ai: ai, rally: rally, spin: ball ? ball.spin : 0, ballSpeed: ball ? Math.hypot(ball.vx, ball.vy) : 0, ball: ball ? { x: ball.x, y: ball.y, vx: ball.vx, vy: ball.vy, golden: !!ball.golden } : null, overtime: isOT(), momentum: mom.side, momT: mom.t, Lh: Math.round(L.h), Rh: Math.round(R.h), over: over, particles: particles.count(), muted: sfxMuted }),
          setScore: (a, b2) => { you = a; ai = b2; if (ball) ball.golden = isOT(); hud(); },
          forceSpinHit: (off, pv) => { L.pv = pv || 0; ball.x = L.x + 4; ball.y = L.y + (off || 0) * (L.h / 2); ball.vx = -4; ball.vy = 0; ball.pause = 0; paddleHit(L, 1); return { spin: ball.spin, vx: ball.vx, vy: ball.vy, rally: rally }; },
          forceScore: (who) => { ball.x = who === 'L' ? W + 20 : -20; }
        },
        onKey(key, down) {
          keys[key] = down;
          if (down) sfxEnsure();
          if (down && (key === 'm' || key === 'M')) { sfxToggleMute(); hud(); return; }
          if (down && key >= '1' && key <= '4') {
            const m = PONG_ORDER[Number(key) - 1];
            if (m) { pendingMode = m; pongModeSel = m; hud(); }
          }
        },
        step(dt) {
          particles.update(dt);
          if (over) return;
          hudT += dt;
          if (mom.side && mom.t > 0) {
            mom.t -= dt;
            if (mom.t <= 0) { mom.t = 0; mom.side = null; L.th = 64; R.th = 64; hud(); }
            else if (hudT >= 0.3) { hudT = 0; hud(); }
          }
          const hsp = 340 * dt;
          const leftUp = mode === '2p' ? (keys.w || keys.W) : (keys.ArrowUp || keys.w || keys.W);
          const leftDown = mode === '2p' ? (keys.s || keys.S) : (keys.ArrowDown || keys.s || keys.S);
          if (leftUp) L.ty -= hsp;
          if (leftDown) L.ty += hsp;
          L.ty = clampY2(L.ty, L.th);
          if (mode === '2p') {
            if (keys.ArrowUp) R.ty -= hsp;
            if (keys.ArrowDown) R.ty += hsp;
            R.ty = clampY2(R.ty, R.th);
          } else {
            const cfg = PONG_CPU[mode];
            let target = (cfg.predict && ball.vx > 0) ? predictY() : ball.y;
            target += cpuErr + Math.sin(performance.now() / 650) * cfg.err * 0.35;
            const d = target - R.ty, max = cfg.speed * dt;
            R.ty += clampN(d, -max, max);
            R.ty = clampY2(R.ty, R.th);
          }
          const lf = 1 - Math.exp(-26 * dt);
          const oldLy = L.y, oldRy = R.y;
          L.y += (L.ty - L.y) * lf;
          R.y += (R.ty - R.y) * lf;
          L.h += (L.th - L.h) * Math.min(1, dt * 7);
          R.h += (R.th - R.h) * Math.min(1, dt * 7);
          L.y = clampY2(L.y, L.h); R.y = clampY2(R.y, R.h);
          const inv = dt > 0 ? 1 / Math.max(dt, 0.001) : 0;
          L.pv = L.pv * 0.6 + (L.y - oldLy) * inv * 0.4;
          R.pv = R.pv * 0.6 + (R.y - oldRy) * inv * 0.4;
          if (ball.pause > 0) { ball.pause -= dt; return; }
          // Spin curve (english): held spin bends flight, decays over time.
          if (ball.spin) {
            ball.vy = clampN(ball.vy + ball.spin * 1.4 * dt, -7.5, 7.5);
            ball.spin *= Math.exp(-0.55 * dt);
            if (Math.abs(ball.spin) < 0.01) ball.spin = 0;
          }
          ball.x += ball.vx * 60 * dt; ball.y += ball.vy * 60 * dt;
          trail.unshift({ x: ball.x, y: ball.y });
          if (trail.length > 10) trail.pop();
          if (ball.y < 6) { ball.y = 6; ball.vy *= -1; sfx('wall'); }
          if (ball.y > H - 6) { ball.y = H - 6; ball.vy *= -1; sfx('wall'); }
          const hit = (P) => Math.abs(ball.x - P.x) < 12 && Math.abs(ball.y - P.y) < P.h / 2 + 6;
          if (ball.vx < 0 && hit(L)) paddleHit(L, 1);
          if (ball.vx > 0 && hit(R)) paddleHit(R, -1);
          ball.vy = clampN(ball.vy, -7.5, 7.5);
          if (ball.x < -10) { ai++; onScore('R'); if (ai >= 7) { over = true; hud(); } else serve(1); }
          if (ball.x > W + 10) { you++; onScore('L'); if (you >= 7) { over = true; hud(); } else serve(-1); }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.grid;
          for (let y = 8; y < H; y += 22) c.fillRect(W / 2 - 1, y, 2, 12);
          const goldenBall = ball.golden || isOT();
          trail.forEach((t, i) => {
            const f = 1 - i / Math.max(1, trail.length);
            c.globalAlpha = 0.16 * f; c.fillStyle = goldenBall ? '#f59e0b' : P.accent;
            c.beginPath(); c.arc(t.x, t.y, 6 * f + 1, 0, 7); c.fill();
          });
          c.globalAlpha = 1;
          if (mom.side === 'L' && mom.t > 0) {
            c.globalAlpha = 0.3; c.fillStyle = '#f59e0b';
            rr(c, L.x - L.w / 2 - 3, L.y - L.h / 2 - 2, L.w + 6, L.h + 4, 7); c.fill(); c.globalAlpha = 1;
          }
          if (mom.side === 'R' && mom.t > 0) {
            c.globalAlpha = 0.3; c.fillStyle = '#f59e0b';
            rr(c, R.x - R.w / 2 - 3, R.y - R.h / 2 - 2, R.w + 6, R.h + 4, 7); c.fill(); c.globalAlpha = 1;
          }
          c.fillStyle = P.accent;
          rr(c, L.x - L.w / 2, L.y - L.h / 2, L.w, L.h, 5); c.fill();
          c.fillStyle = mode === '2p' ? P.rose : P.muted;
          rr(c, R.x - R.w / 2, R.y - R.h / 2, R.w, R.h, 5); c.fill();
          if (goldenBall) {
            const gp = 1 + Math.sin(performance.now() / 130) * 0.2;
            c.fillStyle = '#f59e0b'; c.globalAlpha = 0.35;
            c.beginPath(); c.arc(ball.x, ball.y, 10 * gp, 0, 7); c.fill(); c.globalAlpha = 1;
            c.fillStyle = '#fbbf24';
          } else c.fillStyle = P.ink;
          c.beginPath(); c.arc(ball.x, ball.y, 6, 0, 7); c.fill();
          if (Math.abs(ball.spin) > 0.4) { // spin indicator: curved tick showing english direction
            c.strokeStyle = goldenBall ? '#92400e' : P.ink; c.lineWidth = 1.6;
            c.beginPath(); c.arc(ball.x, ball.y, 8.5, ball.spin > 0 ? 0.4 : -2.2, ball.spin > 0 ? 2.4 : -0.2, ball.spin > 0); c.stroke();
          }
          particles.draw(c);
          c.fillStyle = P.ink;
          c.font = 'bold 34px system-ui'; c.textAlign = 'center';
          c.globalAlpha = 0.25;
          c.fillText(you, W / 2 - 60, 60);
          c.fillText(ai, W / 2 + 60, 60);
          c.globalAlpha = 0.55; c.fillStyle = P.muted; c.font = 'bold 11px system-ui';
          c.fillText(mode === '2p' ? 'P1' : 'You', W / 2 - 60, 78);
          c.fillText(mode === '2p' ? 'P2' : 'AI', W / 2 + 60, 78);
          c.globalAlpha = 1;
          if (isOT() && !over) {
            c.fillStyle = '#d97706'; c.font = 'bold 13px system-ui'; c.textAlign = 'center';
            c.fillText('SUDDEN DEATH', W / 2, 98);
          }
          if (rally >= 3 && !over) {
            c.fillStyle = '#d97706'; c.font = 'bold 11px system-ui'; c.textAlign = 'center';
            c.fillText('RALLY ' + rally, W / 2, H - 12);
          }
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 26px system-ui';
            c.fillText(mode === '2p' ? (you > ai ? 'P1 wins!' : 'P2 wins!') : (you > ai ? 'You win!' : 'AI wins'), W / 2, H / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('pointermove', onMove); v.canvas.removeEventListener('pointerdown', onDownP); }
      };
    }
  });
})();
