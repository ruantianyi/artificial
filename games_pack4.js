/* Anthocyan AI 8.1 arcade pack 4: Tetris. Requires games_arcade.js. */
(function () {
  'use strict';

  const COLS = 10, ROWS = 20, CELL = 24;
  const OX = 10, OY = 10, BW = COLS * CELL, BH = ROWS * CELL;
  const PANEL_X = OX + BW + 14, PANEL_W = 112;
  const W = PANEL_X + PANEL_W + 10, H = BH + 20;
  const COLORS = { I: '#22d3ee', J: '#3b82f6', L: '#f97316', O: '#eab308', S: '#22c55e', T: '#a855f7', Z: '#ef4444' };
  const SHAPES = {
    I: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
    J: [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
    L: [[0, 0, 1], [1, 1, 1], [0, 0, 0]],
    O: [[1, 1], [1, 1]],
    S: [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
    T: [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
    Z: [[1, 1, 0], [0, 1, 1], [0, 0, 0]]
  };
  const KICKS = [[0, 0], [-1, 0], [1, 0], [-2, 0], [2, 0], [0, -1], [-1, -1], [1, -1], [-2, -1], [2, -1], [0, 1]];
  const LINE_SCORES = [0, 100, 300, 500, 800];
  const TSPIN_SCORES = [400, 800, 1200, 1600];
  const PC_SCORES = [0, 800, 1200, 1800, 2000];
  const SPRINT_GOAL = 40;
  const CLEAR_TIME = 0.18;
  const LOCK_TIME = 0.5;

  function rotateMatrix(m, dir) {
    const n = m.length;
    const out = Array.from({ length: n }, () => Array(n).fill(0));
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      if (dir > 0) out[x][n - 1 - y] = m[y][x];
      else out[n - 1 - x][y] = m[y][x];
    }
    return out;
  }
  function copyShape(type) {
    return SHAPES[type].map(row => row.slice());
  }

  ARCADE.register('tetris', {
    name: 'Tetris', icon: '🟦', desc: 'T-spins, combos & B2B — stack and clear',
    init(api) {
      const v = api.makeCanvas(W, H);
      let board, queue, active, hold, canHold;
      let score, lines, level, over, pausedLocal;
      let fallAcc, lockAcc, lockResets;
      let heldKeys, dasL, dasR;
      let clearingRows, clearAnim;
      let lastHudAt = 0;
      let mode, sprintDone, sprintFinalTime;
      let piecesPlaced, runTime, bestLevel;
      let comboChain, maxCombo, b2bActive, b2bCount;
      let lastAction, pendingClear;
      let popups, particles, levelFlashT, levelFlashText;
      let muted = !(window.GamesAudio && window.GamesAudio.sfxEnabled()), audioCtx = null, lastMoveSfxAt = 0, overSfxPlayed = false;
      window.addEventListener('gamesaudiochange', function (e) { muted = !(e.detail && e.detail.sfx); });
      const game = {
        paused: false,
        onKey(key, down) { onKey(key, down); },
        step(dt) { step(dt); },
        draw() { draw(); },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onPointerDown);
          v.canvas.removeEventListener('pointerup', onPointerUp);
          if (typeof window !== 'undefined' && window.__tetris && window.__tetris.game === game) delete window.__tetris;
        }
      };

      function audioCtxGet() {
        if (muted) return null;
        try {
          if (!audioCtx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return null;
            audioCtx = new AC();
          }
          if (audioCtx.state === 'suspended') {
            const p = audioCtx.resume();
            if (p && p.catch) p.catch(() => { /* ignore */ });
          }
          return audioCtx;
        } catch (e) { return null; }
      }
      function tone(freq, dur, type, vol, delay, slideTo) {
        const ctx = audioCtxGet();
        if (!ctx) return;
        try {
          const t0 = ctx.currentTime + (delay || 0);
          const osc = ctx.createOscillator();
          const g = ctx.createGain();
          osc.type = type || 'sine';
          osc.frequency.setValueAtTime(freq, t0);
          if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
          g.gain.setValueAtTime(vol || 0.08, t0);
          g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
          osc.connect(g); g.connect(ctx.destination);
          osc.start(t0); osc.stop(t0 + dur + 0.02);
        } catch (e) { /* ignore audio errors */ }
      }
      function sfxMove() {
        const now = performance.now();
        if (now - lastMoveSfxAt < 40) return;
        lastMoveSfxAt = now;
        tone(190, 0.035, 'triangle', 0.04);
      }
      function sfxRotate() { tone(340, 0.06, 'triangle', 0.06, 0, 420); }
      function sfxLock() { tone(110, 0.14, 'sine', 0.18, 0, 55); tone(70, 0.1, 'triangle', 0.08); }
      function sfxHold() { tone(260, 0.06, 'triangle', 0.05); }
      function sfxClear() { tone(280, 0.2, 'sawtooth', 0.05, 0, 920); }
      function sfxTetris() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.14, 'triangle', 0.09, i * 0.06)); }
      function sfxTspin() { [440, 587].forEach((f, i) => tone(f, 0.16, 'square', 0.06, i * 0.07)); }
      function sfxCombo(n) { tone(520 + Math.min(10, n) * 40, 0.12, 'triangle', 0.08); }
      function sfxLevelUp() { [440, 554, 659, 880].forEach((f, i) => tone(f, 0.18, 'triangle', 0.09, i * 0.08)); }
      function sfxPerfectClear() { [659, 784, 988, 1319].forEach((f, i) => tone(f, 0.16, 'sine', 0.09, i * 0.06)); }
      function gameOverSfx() {
        if (overSfxPlayed) return;
        overSfxPlayed = true;
        [392, 330, 262, 196].forEach((f, i) => tone(f, 0.28, 'triangle', 0.1, i * 0.16));
      }
      function addPopup(text, sub, bx, by, color) {
        popups.push({ text: text, sub: sub || '', x: bx, y: by, ttl: 1.4, maxTtl: 1.4, color: color || '#fbbf24' });
        if (popups.length > 6) popups.shift();
      }
      function spawnRowParticles(rows) {
        rows.forEach(r => {
          for (let q = 0; q < COLS; q++) {
            const col = COLORS[board[r][q]] || '#ffffff';
            for (let i = 0; i < 2; i++) {
              particles.push({
                x: OX + q * CELL + CELL / 2, y: OY + r * CELL + CELL / 2,
                vx: (Math.random() - 0.5) * 140, vy: -(40 + Math.random() * 120),
                ttl: 0.55 + Math.random() * 0.25, maxTtl: 0.8, color: col, size: 2 + Math.random() * 3
              });
            }
          }
        });
        if (particles.length > 260) particles.splice(0, particles.length - 260);
      }
      function updateFx(dt) {
        for (let i = popups.length - 1; i >= 0; i--) {
          const p = popups[i];
          p.ttl -= dt; p.y -= 22 * dt;
          if (p.ttl <= 0) popups.splice(i, 1);
        }
        for (let i = particles.length - 1; i >= 0; i--) {
          const p = particles[i];
          p.ttl -= dt;
          if (p.ttl <= 0) { particles.splice(i, 1); continue; }
          p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt;
        }
        if (levelFlashT > 0) levelFlashT = Math.max(0, levelFlashT - dt);
      }
      function stackHeight() {
        for (let r = 0; r < ROWS; r++) for (let q = 0; q < COLS; q++) if (board[r][q]) return ROWS - r;
        return 0;
      }
      function isDanger() { return !over && stackHeight() >= 15; }
      function fmtTime(sec) {
        const m = Math.floor(sec / 60), s = sec - m * 60;
        return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1);
      }
      function piecesPerMin() { return runTime > 1 ? piecesPlaced / (runTime / 60) : 0; }
      function detectTspin() {
        if (!active || active.type !== 'T' || lastAction !== 'rotate') return false;
        const cx = active.x + 1, cy = active.y + 1;
        const corners = [[cx - 1, cy - 1], [cx + 1, cy - 1], [cx - 1, cy + 1], [cx + 1, cy + 1]];
        let filled = 0;
        corners.forEach(([x, y]) => {
          if (x < 0 || x >= COLS || y < 0 || y >= ROWS) filled++;
          else if (board[y][x]) filled++;
        });
        return filled >= 3;
      }

      function gravityInterval() {
        const base = Math.max(0.06, 0.85 * Math.pow(0.82, level - 1));
        return (heldKeys.down) ? Math.min(base, 0.025) : base;
      }
      function refill() {
        const bag = ['I', 'J', 'L', 'O', 'S', 'T', 'Z'];
        for (let i = bag.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const t = bag[i]; bag[i] = bag[j]; bag[j] = t;
        }
        queue.push.apply(queue, bag);
      }
      function ensureQueue(n) { while (queue.length < n) refill(); }
      function takeNext() { ensureQueue(1); return queue.shift(); }
      function collides(matrix, px, py) {
        for (let y = 0; y < matrix.length; y++) for (let x = 0; x < matrix[y].length; x++) {
          if (!matrix[y][x]) continue;
          const bx = px + x, by = py + y;
          if (bx < 0 || bx >= COLS || by >= ROWS) return true;
          if (by >= 0 && board[by][bx]) return true;
        }
        return false;
      }
      function makePiece(type) {
        const matrix = copyShape(type);
        const px = Math.floor((COLS - matrix.length) / 2);
        const py = type === 'I' ? -1 : 0;
        return { type: type, matrix: matrix, x: px, y: py };
      }
      function spawnPiece(type) {
        active = makePiece(type);
        fallAcc = 0; lockAcc = 0; lockResets = 0;
        lastAction = 'spawn';
        if (collides(active.matrix, active.x, active.y)) {
          over = true;
          gameOverSfx();
          hud(true);
        }
      }
      function spawnNext() { spawnPiece(takeNext()); }
      function ghostY() {
        let y = active.y;
        while (!collides(active.matrix, active.x, y + 1)) y++;
        return y;
      }
      function grounded() {
        return active && collides(active.matrix, active.x, active.y + 1);
      }
      function hud(force) {
        const now = performance.now();
        if (!force && now - lastHudAt < 120) return;
        lastHudAt = now;
        const extra = '<span>Level <b>' + level + '</b></span>' +
          '<span>Lines <b>' + lines + '</b></span>' +
          '<span>Pieces <b>' + piecesPlaced + '</b></span>' +
          '<span class="opacity-70"><b>' + piecesPerMin().toFixed(1) + '</b>/min</span>' +
          (comboChain > 1 ? '<span>Combo <b>x' + (comboChain - 1) + '</b></span>' : '') +
          (b2bActive ? '<span><b>🔥 B2B</b></span>' : '') +
          (mode === 'sprint'
            ? '<span>Sprint <b id="tetris-timer">' + fmtTime(sprintDone ? sprintFinalTime : runTime) + '</b></span>' +
              '<span>Left <b>' + Math.max(0, SPRINT_GOAL - lines) + '</b></span>'
            : '<span class="opacity-70">Marathon</span>') +
          (isDanger() ? '<span class="font-bold text-red-500">⚠ Danger</span>' : '') +
          (muted ? '<span class="opacity-70">Muted (M)</span>' : '') +
          '<span class="opacity-70">Arrows/WASD move · ↓ soft · Space drop · C hold · P pause · 1 Marathon · 2 Sprint · M mute</span>' +
          (over ? '<span class="font-bold">' + (sprintDone ? 'Sprint clear!' : 'Game over') + '</span>' +
            '<span>Combo <b>x' + maxCombo + '</b></span><span>B2B <b>x' + b2bCount + '</b></span>' +
            '<span>' + fmtTime(runTime) + '</span>' : '') +
          (pausedLocal ? '<span class="font-bold">Paused</span>' : '');
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: extra }));
      }
      function reset(newMode) {
        mode = newMode || 'marathon';
        board = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
        queue = [];
        hold = null; canHold = true;
        score = 0; lines = 0; level = 1; over = false; pausedLocal = false;
        game.paused = false;
        fallAcc = 0; lockAcc = 0; lockResets = 0;
        heldKeys = { left: false, right: false, down: false };
        dasL = 0; dasR = 0;
        clearingRows = null; clearAnim = 0; active = null; pendingClear = null;
        sprintDone = false; sprintFinalTime = 0;
        piecesPlaced = 0; runTime = 0; bestLevel = 1;
        comboChain = 0; maxCombo = 0; b2bActive = false; b2bCount = 0;
        lastAction = 'spawn';
        popups = []; particles = []; levelFlashT = 0; levelFlashText = '';
        overSfxPlayed = false;
        lastHudAt = 0;
        spawnNext();
        hud(true);
      }
      function tryMove(dx) {
        if (!active || over || pausedLocal || clearingRows) return false;
        if (collides(active.matrix, active.x + dx, active.y)) return false;
        active.x += dx;
        lastAction = 'move';
        sfxMove();
        if (grounded() && lockResets < 15) { lockAcc = 0; lockResets++; }
        return true;
      }
      function tryRotate(dir) {
        if (!active || over || pausedLocal || clearingRows || active.type === 'O') return;
        const rotated = rotateMatrix(active.matrix, dir);
        for (let i = 0; i < KICKS.length; i++) {
          const nx = active.x + KICKS[i][0], ny = active.y + KICKS[i][1];
          if (!collides(rotated, nx, ny)) {
            active.matrix = rotated; active.x = nx; active.y = ny;
            lastAction = 'rotate';
            sfxRotate();
            if (grounded() && lockResets < 15) { lockAcc = 0; lockResets++; }
            return;
          }
        }
      }
      function popupPos() {
        const cx = OX + (active.x + 1) * CELL + CELL / 2;
        const cy = OY + (active.y + 1) * CELL;
        return {
          x: Math.max(OX + 88, Math.min(OX + BW - 88, cx)),
          y: Math.max(OY + 30, Math.min(OY + BH - 30, cy))
        };
      }
      function lockPiece() {
        if (!active) return;
        const tspin = detectTspin();
        const pp = popupPos();
        let toppedOut = false;
        for (let y = 0; y < active.matrix.length; y++) for (let x = 0; x < active.matrix[y].length; x++) {
          if (!active.matrix[y][x]) continue;
          const by = active.y + y;
          if (by < 0) toppedOut = true;
          else board[by][active.x + x] = active.type;
        }
        active = null;
        canHold = true;
        lastAction = 'spawn';
        if (toppedOut) { over = true; gameOverSfx(); hud(true); return; }
        piecesPlaced++;
        sfxLock();
        const full = [];
        for (let r = 0; r < ROWS; r++) if (board[r].every(cell => cell)) full.push(r);
        if (full.length) {
          clearingRows = full;
          clearAnim = 0;
          pendingClear = { n: full.length, tspin: tspin, x: pp.x, y: pp.y };
          spawnRowParticles(full);
        } else {
          comboChain = 0;
          if (tspin) {
            const pts = TSPIN_SCORES[0] * level;
            score += pts;
            addPopup('T-SPIN', '+' + pts, pp.x, pp.y, '#e879f9');
            sfxTspin();
          }
          spawnNext();
        }
        hud(true);
      }
      function finishClear() {
        const pend = pendingClear || { n: clearingRows.length, tspin: false, x: OX + BW / 2, y: OY + BH / 2 };
        const n = pend.n;
        clearingRows.slice().sort((a, b) => b - a).forEach(r => board.splice(r, 1));
        for (let i = 0; i < n; i++) board.unshift(Array(COLS).fill(0));
        const oldLevel = level;
        const isTetris = n === 4;
        const difficult = isTetris || pend.tspin;
        let pts = (pend.tspin ? TSPIN_SCORES[Math.min(3, n)] : LINE_SCORES[n]) * oldLevel;
        let b2bBonus = false;
        if (difficult && b2bActive) { pts = Math.round(pts * 1.5); b2bBonus = true; b2bCount++; }
        comboChain++;
        const comboIndex = comboChain - 1;
        let comboBonus = 0;
        if (comboIndex > 0) {
          comboBonus = 50 * comboIndex * oldLevel;
          pts += comboBonus;
          if (comboIndex > maxCombo) maxCombo = comboIndex;
        }
        const perfectClear = n > 0 && board.every(row => row.every(cell => !cell));
        let pcBonus = 0;
        if (perfectClear) { pcBonus = PC_SCORES[Math.min(4, n)] * oldLevel; pts += pcBonus; }
        score += pts;
        if (difficult) b2bActive = true;
        else if (n > 0) b2bActive = false;
        lines += n;
        level = Math.floor(lines / 10) + 1;
        if (level > bestLevel) bestLevel = level;
        clearingRows = null; clearAnim = 0;
        const names = ['', 'SINGLE', 'DOUBLE', 'TRIPLE', ''];
        if (pend.tspin) {
          addPopup('T-SPIN ' + names[n], '+' + pts, pend.x, pend.y, '#e879f9');
          sfxTspin();
          if (b2bBonus) addPopup('BACK-TO-BACK', 'x1.5 bonus', pend.x, pend.y - 24, '#fb7185');
        } else if (isTetris) {
          addPopup(b2bBonus ? 'BACK-TO-BACK TETRIS' : 'TETRIS', '+' + pts, pend.x, pend.y, '#22d3ee');
          sfxTetris();
        } else {
          addPopup(names[n] || (n + ' LINES'), '+' + pts, pend.x, pend.y, '#fbbf24');
          sfxClear();
        }
        if (comboIndex > 0) {
          addPopup('COMBO x' + comboIndex, '+' + comboBonus, pend.x, Math.max(OY + 30, pend.y - 48), '#4ade80');
          sfxCombo(comboIndex);
        }
        if (perfectClear) {
          addPopup('PERFECT CLEAR', '+' + pcBonus, OX + BW / 2, OY + BH / 2 - 30, '#facc15');
          sfxPerfectClear();
        }
        if (level > oldLevel) {
          levelFlashT = 1.4; levelFlashText = 'LEVEL ' + level;
          addPopup('LEVEL UP', 'Level ' + level, OX + BW / 2, OY + 60, '#38bdf8');
          sfxLevelUp();
        }
        pendingClear = null;
        if (mode === 'sprint' && !sprintDone && lines >= SPRINT_GOAL) {
          sprintDone = true;
          sprintFinalTime = runTime;
          const timeBonus = Math.max(0, 5000 - Math.floor(runTime) * 10);
          score += timeBonus;
          addPopup('SPRINT CLEAR!', fmtTime(runTime) + ' · +' + timeBonus, OX + BW / 2, OY + BH / 2, '#facc15');
          sfxPerfectClear();
          over = true;
          hud(true);
          return;
        }
        spawnNext();
        hud(true);
      }
      function hardDrop() {
        if (!active || over || pausedLocal || clearingRows) return;
        lastAction = 'move';
        const gy = ghostY();
        const dist = gy - active.y;
        active.y = gy;
        score += dist * 2;
        lockPiece();
      }
      function softStep() {
        if (!active || over || pausedLocal || clearingRows) return;
        if (!collides(active.matrix, active.x, active.y + 1)) {
          active.y++;
          lastAction = 'move';
          score += 1;
          lockAcc = 0;
          hud(false);
        }
      }
      function holdPiece() {
        if (!active || over || pausedLocal || clearingRows || !canHold) return;
        const currentType = active.type;
        canHold = false;
        if (hold) {
          const swap = hold;
          hold = currentType;
          spawnPiece(swap);
        } else {
          hold = currentType;
          spawnNext();
        }
        sfxHold();
        hud(true);
      }
      function togglePause() {
        pausedLocal = !pausedLocal;
        game.paused = pausedLocal;
        hud(true);
        draw();
      }
      function onKey(key, down) {
        const k = key.toLowerCase();
        if (k === 'p') { if (down) togglePause(); return; }
        if (k === 'm') { if (down) { muted = !muted; hud(true); draw(); } return; }
        if (k === '1' || k === '2') {
          if (down) {
            const m = k === '1' ? 'marathon' : 'sprint';
            if (m !== mode || over) reset(m);
          }
          return;
        }
        if (k === 'arrowleft' || k === 'a') {
          if (down && !heldKeys.left) { tryMove(-1); dasL = 0.17; }
          heldKeys.left = down;
          return;
        }
        if (k === 'arrowright' || k === 'd') {
          if (down && !heldKeys.right) { tryMove(1); dasR = 0.17; }
          heldKeys.right = down;
          return;
        }
        if (k === 'arrowdown' || k === 's') {
          heldKeys.down = down;
          if (down) softStep();
          return;
        }
        if (!down || pausedLocal || over) return;
        if (k === 'arrowup' || k === 'w' || k === 'x') tryRotate(1);
        else if (k === 'z') tryRotate(-1);
        else if (k === ' ') hardDrop();
        else if (k === 'c') holdPiece();
      }
      function step(dt) {
        if (pausedLocal || over) return;
        runTime += dt;
        updateFx(dt);
        hud(false);
        if (clearingRows) {
          clearAnim += dt;
          if (clearAnim >= CLEAR_TIME) finishClear();
          return;
        }
        if (!active) return;
        if (heldKeys.left) { dasL -= dt; if (dasL <= 0) { tryMove(-1); dasL = 0.045; } }
        if (heldKeys.right) { dasR -= dt; if (dasR <= 0) { tryMove(1); dasR = 0.045; } }
        const interval = gravityInterval();
        fallAcc += dt;
        // Gravity falls keep lastAction, so a rotate into a slot stays armed for T-spin until lock.
        let guard = 0;
        while (fallAcc >= interval && guard++ < ROWS + 2) {
          fallAcc -= interval;
          if (!collides(active.matrix, active.x, active.y + 1)) {
            active.y++;
            lockAcc = 0;
            if (heldKeys.down) { score += 1; hud(false); }
          } else break;
        }
        if (active && grounded()) {
          lockAcc += dt;
          if (lockAcc >= LOCK_TIME) lockPiece();
        }
      }
      function drawCell(c, x, y, size, type, ghost) {
        if (ghost) {
          c.strokeStyle = COLORS[type];
          c.lineWidth = 2;
          c.strokeRect(x + 2, y + 2, size - 4, size - 4);
        } else {
          c.fillStyle = COLORS[type];
          c.beginPath(); c.roundRect(x + 1, y + 1, size - 2, size - 2, 4); c.fill();
          c.fillStyle = 'rgba(255,255,255,0.20)';
          c.fillRect(x + 3, y + 3, size - 6, 5);
        }
      }
      function drawMini(c, type, boxX, boxY, boxW, boxH, dimmed) {
        const m = SHAPES[type];
        const cells = [];
        let minX = 99, maxX = -1, minY = 99, maxY = -1;
        for (let y = 0; y < m.length; y++) for (let x = 0; x < m[y].length; x++) {
          if (!m[y][x]) continue;
          cells.push([x, y]);
          if (x < minX) minX = x; if (x > maxX) maxX = x;
          if (y < minY) minY = y; if (y > maxY) maxY = y;
        }
        const s = 11;
        const totalW = (maxX - minX + 1) * s;
        const startX = boxX + (boxW - totalW) / 2 - minX * s;
        const startY = boxY + (boxH - (maxY - minY + 1) * s) / 2 - minY * s;
        c.globalAlpha = dimmed ? 0.35 : 1;
        cells.forEach(([x, y]) => {
          c.fillStyle = COLORS[type];
          c.beginPath(); c.roundRect(startX + x * s + 1, startY + y * s + 1, s - 2, s - 2, 3); c.fill();
        });
        c.globalAlpha = 1;
      }
      function drawPanelBox(c, P, x, y, w, h) {
        c.fillStyle = P.panel;
        c.strokeStyle = P.line;
        c.lineWidth = 1;
        c.beginPath(); c.roundRect(x, y, w, h, 8); c.fill(); c.stroke();
      }
      function draw() {
        const P = api.themeInk(), c = v.ctx;
        c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
        c.fillStyle = P.panel;
        c.beginPath(); c.roundRect(OX - 4, OY - 4, BW + 8, BH + 8, 8); c.fill();
        for (let r = 0; r < ROWS; r++) for (let q = 0; q < COLS; q++) {
          if (board[r][q]) drawCell(c, OX + q * CELL, OY + r * CELL, CELL, board[r][q], false);
        }
        c.strokeStyle = P.line;
        c.globalAlpha = 0.5;
        c.lineWidth = 1;
        c.beginPath();
        for (let q = 1; q < COLS; q++) { c.moveTo(OX + q * CELL, OY); c.lineTo(OX + q * CELL, OY + BH); }
        for (let r = 1; r < ROWS; r++) { c.moveTo(OX, OY + r * CELL); c.lineTo(OX + BW, OY + r * CELL); }
        c.stroke();
        c.globalAlpha = 1;
        if (active && !clearingRows) {
          const gy = ghostY();
          if (gy !== active.y) {
            for (let y = 0; y < active.matrix.length; y++) for (let x = 0; x < active.matrix[y].length; x++) {
              if (active.matrix[y][x]) drawCell(c, OX + (active.x + x) * CELL, OY + (gy + y) * CELL, CELL, active.type, true);
            }
          }
          for (let y = 0; y < active.matrix.length; y++) for (let x = 0; x < active.matrix[y].length; x++) {
            if (!active.matrix[y][x]) continue;
            const by = active.y + y;
            if (by >= 0) drawCell(c, OX + (active.x + x) * CELL, OY + by * CELL, CELL, active.type, false);
          }
          if (grounded()) {
            const ratio = Math.min(1, lockAcc / LOCK_TIME);
            if (ratio > 0.3) {
              const pulse = 0.5 + 0.5 * Math.sin(performance.now() / 70 - ratio * 12);
              c.fillStyle = 'rgba(239,68,68,' + (0.2 + 0.55 * ratio * pulse + 0.15 * ratio).toFixed(3) + ')';
              for (let y = 0; y < active.matrix.length; y++) for (let x = 0; x < active.matrix[y].length; x++) {
                if (!active.matrix[y][x]) continue;
                const by = active.y + y;
                if (by >= 0) c.fillRect(OX + (active.x + x) * CELL + 1, OY + by * CELL + 1, CELL - 2, CELL - 2);
              }
            }
          }
        }
        if (clearingRows) {
          const flash = 0.35 + 0.45 * Math.abs(Math.sin(clearAnim / CLEAR_TIME * Math.PI * 3));
          c.fillStyle = 'rgba(255,255,255,' + flash.toFixed(3) + ')';
          clearingRows.forEach(r => c.fillRect(OX, OY + r * CELL, BW, CELL));
        }
        if (isDanger()) {
          const a = 0.16 + 0.1 * Math.sin(performance.now() / 1000 * 6);
          const grad = c.createRadialGradient(OX + BW / 2, OY + BH / 2, BH * 0.35, OX + BW / 2, OY + BH / 2, BH * 0.75);
          grad.addColorStop(0, 'rgba(220,38,38,0)');
          grad.addColorStop(1, 'rgba(220,38,38,' + a.toFixed(3) + ')');
          c.fillStyle = grad;
          c.fillRect(OX - 4, OY - 4, BW + 8, BH + 8);
          c.strokeStyle = 'rgba(220,38,38,' + Math.min(0.85, a + 0.25).toFixed(3) + ')';
          c.lineWidth = 3;
          c.strokeRect(OX - 2, OY - 2, BW + 4, BH + 4);
        }
        c.save();
        c.beginPath(); c.rect(OX - 4, OY - 4, BW + 8, BH + 8); c.clip();
        particles.forEach(p => {
          c.globalAlpha = Math.max(0, p.ttl / p.maxTtl);
          c.fillStyle = p.color;
          c.beginPath(); c.arc(p.x, p.y, p.size, 0, Math.PI * 2); c.fill();
        });
        c.restore();
        c.globalAlpha = 1;
        popups.forEach(p => {
          const a = Math.max(0, Math.min(1, p.ttl / 0.35));
          c.globalAlpha = a;
          c.textAlign = 'center';
          c.font = 'bold 15px system-ui';
          c.fillStyle = 'rgba(0,0,0,0.55)';
          c.fillText(p.text, p.x + 1, p.y + 1);
          c.fillStyle = p.color;
          c.fillText(p.text, p.x, p.y);
          if (p.sub) {
            c.font = 'bold 11px system-ui';
            c.fillStyle = 'rgba(0,0,0,0.55)';
            c.fillText(p.sub, p.x + 1, p.y + 15);
            c.fillStyle = '#ffffff';
            c.fillText(p.sub, p.x, p.y + 14);
          }
          c.globalAlpha = 1;
          c.textAlign = 'left';
        });
        if (levelFlashT > 0) {
          c.globalAlpha = Math.min(1, levelFlashT / 0.5);
          c.textAlign = 'center';
          c.font = 'bold 26px system-ui';
          c.fillStyle = '#38bdf8';
          c.fillText(levelFlashText, OX + BW / 2, OY + BH / 2 - 60);
          c.globalAlpha = 1;
          c.textAlign = 'left';
        }
        c.fillStyle = P.ink;
        c.font = 'bold 11px system-ui'; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
        c.fillText('HOLD', PANEL_X, OY + 8);
        drawPanelBox(c, P, PANEL_X, OY + 14, PANEL_W, 62);
        if (hold) drawMini(c, hold, PANEL_X, OY + 14, PANEL_W, 62, !canHold);
        c.fillStyle = P.ink;
        c.fillText('NEXT', PANEL_X, OY + 100);
        ensureQueue(3);
        queue.slice(0, 3).forEach((t, i) => {
          const by = OY + 106 + i * 68;
          drawPanelBox(c, P, PANEL_X, by, PANEL_W, 62);
          drawMini(c, t, PANEL_X, by, PANEL_W, 62, false);
        });
        c.globalAlpha = 0.75;
        c.font = '10px system-ui';
        c.fillText('Lv ' + level + ' · ' + lines + ' lines', PANEL_X, OY + 322);
        c.globalAlpha = 1;
        drawPanelBox(c, P, PANEL_X, OY + 330, PANEL_W, 122);
        c.fillStyle = P.ink;
        c.font = 'bold 11px system-ui';
        c.fillText('STATS', PANEL_X + 8, OY + 346);
        c.font = '10px system-ui';
        const statLines = [
          'Pieces ' + piecesPlaced,
          piecesPerMin().toFixed(1) + ' /min',
          'Best Lv ' + bestLevel,
          'Combo x' + (comboChain > 1 ? comboChain - 1 : 0) + ' Max x' + maxCombo,
          b2bActive ? 'B2B ON x' + b2bCount : 'B2B —',
          mode === 'sprint'
            ? 'Sprint ' + fmtTime(sprintDone ? sprintFinalTime : runTime)
            : 'Marathon ' + fmtTime(runTime),
          mode === 'sprint' ? Math.max(0, SPRINT_GOAL - lines) + ' lines left' : (muted ? 'Sound off (M)' : 'Sound on (M)')
        ];
        statLines.forEach((s, i) => c.fillText(s, PANEL_X + 8, OY + 362 + i * 14));
        c.globalAlpha = 0.75;
        c.font = '9px system-ui';
        c.fillText('1 Marathon · 2 Sprint · M mute', PANEL_X, H - 8);
        c.globalAlpha = 1;
        if (pausedLocal || over) {
          c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
          c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
          c.fillText(over ? (sprintDone ? 'Sprint clear!' : 'Game over') : 'Paused', W / 2, H / 2);
          if (over) {
            c.font = 'bold 12px system-ui';
            c.fillText(score + ' pts · Lv ' + level + ' · ' + lines + ' lines', W / 2, H / 2 + 24);
            c.font = '11px system-ui';
            c.fillText('Combo x' + maxCombo + ' · B2B x' + b2bCount + ' · ' + piecesPlaced + ' pcs · ' + piecesPerMin().toFixed(1) + '/min', W / 2, H / 2 + 42);
            if (mode === 'sprint') {
              c.fillText('Sprint ' + (sprintDone ? fmtTime(sprintFinalTime) + ' ✓' : fmtTime(runTime)), W / 2, H / 2 + 58);
            }
          }
          c.textAlign = 'left';
        }
      }
      let pStart = null;
      function onPointerDown(e) {
        const p = api.pointerPos(e, v.canvas, W, H);
        pStart = { x: p.x, y: p.y };
      }
      function onPointerUp(e) {
        if (!pStart) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        const dx = p.x - pStart.x, dy = p.y - pStart.y;
        pStart = null;
        if (pausedLocal || over || !active || clearingRows) return;
        if (dy > 70 && Math.abs(dy) > Math.abs(dx)) {
          if (dy > 140) hardDrop();
          else { softStep(); softStep(); softStep(); }
          return;
        }
        if (Math.abs(dx) > 28) {
          const dir = dx > 0 ? 1 : -1;
          const steps = Math.min(4, Math.max(1, Math.floor(Math.abs(dx) / 36)));
          for (let i = 0; i < steps; i++) tryMove(dir);
          return;
        }
        if (p.x < OX + BW / 3) tryMove(-1);
        else if (p.x > OX + 2 * BW / 3) tryMove(1);
        else tryRotate(1);
      }
      v.canvas.addEventListener('pointerdown', onPointerDown);
      v.canvas.addEventListener('pointerup', onPointerUp);
      if (typeof window !== 'undefined') {
        window.__tetris = {
          game: game,
          state: function () {
            return {
              score: score, lines: lines, level: level, over: over, mode: mode,
              piecesPlaced: piecesPlaced, comboChain: comboChain, maxCombo: maxCombo,
              b2bActive: b2bActive, b2bCount: b2bCount, runTime: runTime, bestLevel: bestLevel,
              sprintDone: sprintDone, sprintFinalTime: sprintFinalTime,
              lastAction: lastAction, canHold: canHold, holdType: hold,
              activeType: active ? active.type : null,
              popups: popups.length, particles: particles.length, muted: muted,
              danger: isDanger(), popupTexts: popups.map(p => p.text)
            };
          },
          board: function () { return board; },
          active: function () { return active; },
          setActive: function (type, x, y, rot) {
            let m = copyShape(type);
            const steps = (((rot || 0) % 4) + 4) % 4;
            for (let i = 0; i < steps; i++) m = rotateMatrix(m, 1);
            active = { type: type, matrix: m, x: x, y: y };
            fallAcc = 0; lockAcc = 0; lockResets = 0;
            lastAction = 'spawn';
          },
          setLastAction: function (a) { lastAction = a; },
          lockNow: function () { lockPiece(); },
          reset: function (m) { reset(m); }
        };
      }
      reset();
      return game;
    }
  });
})();
