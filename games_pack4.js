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
    name: 'Tetris', icon: '🟦', desc: 'Stack, clear lines, survive',
    init(api) {
      const v = api.makeCanvas(W, H);
      let board, queue, active, hold, canHold;
      let score, lines, level, over, pausedLocal;
      let fallAcc, lockAcc, lockResets;
      let heldKeys, dasL, dasR;
      let clearingRows, clearAnim;
      let lastHudAt = 0;
      const game = {
        paused: false,
        onKey(key, down) { onKey(key, down); },
        step(dt) { step(dt); },
        draw() { draw(); },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onPointerDown);
          v.canvas.removeEventListener('pointerup', onPointerUp);
        }
      };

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
        if (collides(active.matrix, active.x, active.y)) {
          over = true;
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
          '<span class="opacity-70">Arrows/WASD move · ↓ soft · Space drop · C hold · P pause</span>' +
          (over ? '<span class="font-bold">Game over</span>' : '') +
          (pausedLocal ? '<span class="font-bold">Paused</span>' : '');
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: extra }));
      }
      function reset() {
        board = Array.from({ length: ROWS }, () => Array(COLS).fill(0));
        queue = [];
        hold = null; canHold = true;
        score = 0; lines = 0; level = 1; over = false; pausedLocal = false;
        game.paused = false;
        fallAcc = 0; lockAcc = 0; lockResets = 0;
        heldKeys = { left: false, right: false, down: false };
        dasL = 0; dasR = 0;
        clearingRows = null; clearAnim = 0; active = null;
        lastHudAt = 0;
        spawnNext();
        hud(true);
      }
      function tryMove(dx) {
        if (!active || over || pausedLocal || clearingRows) return false;
        if (collides(active.matrix, active.x + dx, active.y)) return false;
        active.x += dx;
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
            if (grounded() && lockResets < 15) { lockAcc = 0; lockResets++; }
            return;
          }
        }
      }
      function lockPiece() {
        if (!active) return;
        let toppedOut = false;
        for (let y = 0; y < active.matrix.length; y++) for (let x = 0; x < active.matrix[y].length; x++) {
          if (!active.matrix[y][x]) continue;
          const by = active.y + y;
          if (by < 0) toppedOut = true;
          else board[by][active.x + x] = active.type;
        }
        active = null;
        canHold = true;
        if (toppedOut) { over = true; hud(true); return; }
        const full = [];
        for (let r = 0; r < ROWS; r++) if (board[r].every(cell => cell)) full.push(r);
        if (full.length) {
          clearingRows = full;
          clearAnim = 0;
        } else {
          spawnNext();
        }
        hud(true);
      }
      function finishClear() {
        const n = clearingRows.length;
        clearingRows.forEach(r => board.splice(r, 1));
        for (let i = 0; i < n; i++) board.unshift(Array(COLS).fill(0));
        score += LINE_SCORES[n] * level;
        lines += n;
        level = Math.floor(lines / 10) + 1;
        clearingRows = null; clearAnim = 0;
        spawnNext();
        hud(true);
      }
      function hardDrop() {
        if (!active || over || pausedLocal || clearingRows) return;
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
        }
        if (clearingRows) {
          const flash = 0.35 + 0.45 * Math.abs(Math.sin(clearAnim / CLEAR_TIME * Math.PI * 3));
          c.fillStyle = 'rgba(255,255,255,' + flash.toFixed(3) + ')';
          clearingRows.forEach(r => c.fillRect(OX, OY + r * CELL, BW, CELL));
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
        if (pausedLocal || over) {
          c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
          c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
          c.fillText(over ? 'Game over' : 'Paused', W / 2, H / 2);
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
      reset();
      return game;
    }
  });
})();
