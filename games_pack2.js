/* Anthocyan AI 8.1 arcade pack 2: 2048, minesweeper, memory match. */
(function () {
  'use strict';

  // ------------------------------- 2048 -------------------------------
  ARCADE.register('merge2048', {
    name: '2048', icon: '🔢', desc: 'Merge to 2048 · keys 1/2/3 modes',
    init(api) {
      const MODES = [
        { label: 'Classic 4×4', n: 4, cell: 96 },
        { label: 'Big 5×5', n: 5, cell: 78 },
        { label: 'Blitz 4×4 · 60s', n: 4, cell: 96, blitz: true }
      ];
      const ANIM = 0.12;
      const TC = { 2: '#eee4da', 4: '#ede0c8', 8: '#f2b179', 16: '#f59563', 32: '#f67c5f', 64: '#f65e3b', 128: '#edcf72', 256: '#edcc61', 512: '#edc850', 1024: '#edc53f', 2048: '#edc22e', 4096: '#3c3a32', 8192: '#3c3a32' };
      let modeIdx = 0;
      let N, S, OX, OY, W, H, v;
      let tiles, score, over, won;
      let animating, animT, pendingSpawn;
      let timeLeft, lastHudSec;
      function dims() {
        const m = MODES[modeIdx];
        N = m.n; S = m.cell; OX = 24; OY = 24; W = N * S + 48; H = N * S + 48;
      }
      function tileMap() {
        const map = Array.from({ length: N }, () => Array(N).fill(null));
        tiles.forEach(t => { if (!t.dead) map[t.tr][t.tc] = t; });
        return map;
      }
      function spawn() {
        const map = tileMap();
        const cells = [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!map[r][c]) cells.push([r, c]);
        if (!cells.length) return;
        const pick = cells[Math.floor(Math.random() * cells.length)];
        const val = Math.random() < 0.9 ? 2 : 4;
        tiles.push({ val: val, tr: pick[0], tc: pick[1], fr: pick[0], fc: pick[1], fv: val, pv: null, merged: false, dead: false, born: 0 });
      }
      function canMove() {
        const g = Array.from({ length: N }, () => Array(N).fill(0));
        tiles.forEach(t => { g[t.tr][t.tc] = t.val; });
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
          if (!g[r][c]) return true;
          if (c + 1 < N && g[r][c] === g[r][c + 1]) return true;
          if (r + 1 < N && g[r][c] === g[r + 1][c]) return true;
        }
        return false;
      }
      function endText() {
        if (won) return 'You made 2048!';
        if (MODES[modeIdx].blitz && timeLeft <= 0) return 'Time up!';
        return 'No moves left';
      }
      function hud() {
        const m = MODES[modeIdx];
        let extra = '<span>Mode <b>' + m.label + '</b></span>' +
          '<span class="opacity-70">1 Classic · 2 Big · 3 Blitz</span>';
        if (m.blitz) extra += '<span>⏱ <b>' + Math.max(0, Math.ceil(timeLeft)) + 's</b></span>';
        if (over) extra += '<span class="font-bold">' + endText() + '</span>';
        else if (won) extra += '<span class="font-bold">2048!</span>';
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: extra }));
      }
      function reset() {
        tiles = [];
        score = 0; over = false; won = false;
        animating = false; animT = 0; pendingSpawn = false;
        timeLeft = MODES[modeIdx].blitz ? 60 : 0;
        lastHudSec = -1;
        spawn(); spawn();
        tiles.forEach(t => { t.born = 1; });
        hud();
      }
      function finishAnim() {
        tiles = tiles.filter(t => !t.dead);
        tiles.forEach(t => {
          if (t.merged) t.val = t.pv;
          t.merged = false; t.pv = null;
          t.fr = t.tr; t.fc = t.tc; t.fv = t.val;
        });
        animating = false; animT = 0;
        if (pendingSpawn) { pendingSpawn = false; spawn(); }
        if (!canMove()) over = true;
        hud();
      }
      function move(dx, dy) {
        if (over || animating) return;
        const map = tileMap();
        let moved = false;
        for (let k = 0; k < N; k++) {
          const cells = [];
          for (let i = 0; i < N; i++) {
            if (dx === -1) cells.push([k, i]);
            else if (dx === 1) cells.push([k, N - 1 - i]);
            else if (dy === -1) cells.push([i, k]);
            else cells.push([N - 1 - i, k]);
          }
          const line = cells.map(([r, c]) => map[r][c]).filter(Boolean);
          let idx = 0;
          for (let i = 0; i < line.length;) {
            const t = line[i];
            const target = cells[idx];
            t.fr = t.tr; t.fc = t.tc; t.fv = t.val; t.merged = false; t.pv = null; t.dead = false;
            if (i + 1 < line.length && line[i + 1].val === t.val) {
              const u = line[i + 1];
              u.fr = u.tr; u.fc = u.tc; u.fv = u.val; u.merged = false; u.pv = null; u.dead = true;
              t.pv = t.val * 2; t.merged = true;
              u.tr = target[0]; u.tc = target[1];
              score += t.pv;
              if (t.pv >= 2048) won = true;
              moved = true;
              i += 2;
            } else {
              t.tr = target[0]; t.tc = target[1];
              if (t.fr !== t.tr || t.fc !== t.tc) moved = true;
              i += 1;
            }
            idx++;
          }
        }
        if (!moved) return;
        animating = true; animT = 0; pendingSpawn = true;
        hud();
      }
      let ts = null;
      const tS = (e) => { const p = api.pointerPos(e, v.canvas, W, H); ts = p; };
      const tE = (e) => {
        if (!ts) return;
        const t = e.changedTouches ? e.changedTouches[0] : e;
        const r = v.canvas.getBoundingClientRect();
        const p = { x: (t.clientX - r.left) / r.width * W, y: (t.clientY - r.top) / r.height * H };
        const dx = p.x - ts.x, dy = p.y - ts.y;
        if (Math.abs(dx) + Math.abs(dy) > 24) {
          if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? 1 : -1, 0);
          else move(0, dy > 0 ? 1 : -1);
        }
        ts = null;
      };
      function bindCanvas() {
        dims();
        v = api.makeCanvas(W, H);
        v.canvas.addEventListener('touchstart', tS, { passive: true });
        v.canvas.addEventListener('touchend', tE);
      }
      function switchMode(i) {
        modeIdx = i;
        if (v && v.canvas) {
          v.canvas.removeEventListener('touchstart', tS);
          v.canvas.removeEventListener('touchend', tE);
        }
        bindCanvas();
        reset();
      }
      bindCanvas();
      reset();
      return {
        onKey(key, down) {
          if (!down) return;
          if (key === '1' || key === '2' || key === '3') { switchMode(Number(key) - 1); return; }
          if (over || animating) return;
          if (key === 'ArrowUp' || key === 'w') move(0, -1);
          else if (key === 'ArrowDown' || key === 's') move(0, 1);
          else if (key === 'ArrowLeft' || key === 'a') move(-1, 0);
          else if (key === 'ArrowRight' || key === 'd') move(1, 0);
        },
        step(dt) {
          if (over) return;
          if (MODES[modeIdx].blitz) {
            timeLeft -= dt;
            const sec = Math.ceil(timeLeft);
            if (sec !== lastHudSec) { lastHudSec = sec; hud(); }
            if (timeLeft <= 0) { timeLeft = 0; over = true; hud(); return; }
          }
          if (animating) {
            animT += dt / ANIM;
            if (animT >= 1) finishAnim();
          }
          tiles.forEach(t => { if (t.born < 1) t.born = Math.min(1, t.born + dt / ANIM); });
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const ease = (t) => 1 - Math.pow(1 - t, 3);
          const e = animating ? ease(Math.min(1, animT)) : 1;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          for (let r = 0; r < N; r++) for (let q = 0; q < N; q++) {
            c.fillStyle = P.grid;
            c.beginPath(); c.roundRect(OX + q * S, OY + r * S, S - 6, S - 6, 6); c.fill();
          }
          const ordered = tiles.slice().sort((a, b) => (a.dead === b.dead ? 0 : a.dead ? -1 : 1));
          ordered.forEach(t => {
            let r = t.tr, cc = t.tc, val = t.val, scale = 1, alpha = 1;
            if (animating) {
              r = t.fr + (t.tr - t.fr) * e;
              cc = t.fc + (t.tc - t.fc) * e;
              if (t.merged && animT >= 0.55) {
                val = t.pv;
                const p = Math.min(1, (animT - 0.55) / 0.45);
                scale = 1 + 0.16 * Math.sin(p * Math.PI);
              }
              if (t.dead) alpha = 1 - Math.max(0, animT - 0.6) / 0.4 * 0.6;
            }
            if (t.born < 1) {
              const b = ease(t.born);
              alpha *= b;
              scale *= 0.5 + 0.5 * b;
            }
            const tw = (S - 6) * scale;
            const cx = OX + cc * S + (S - 6) / 2;
            const cy = OY + r * S + (S - 6) / 2;
            const x = cx - tw / 2, y = cy - tw / 2;
            c.globalAlpha = Math.max(0, Math.min(1, alpha));
            c.fillStyle = TC[val] || '#3c3a32';
            c.beginPath(); c.roundRect(x, y, tw, tw, 6 * scale); c.fill();
            c.fillStyle = val > 4 ? '#fff' : '#776e65';
            c.font = 'bold ' + Math.round((val < 100 ? 28 : val < 1000 ? 24 : 20) * scale) + 'px system-ui';
            c.textAlign = 'center'; c.textBaseline = 'middle';
            c.fillText(val, cx, cy);
            c.textBaseline = 'alphabetic';
            c.globalAlpha = 1;
          });
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
            c.fillText(endText(), W / 2, H / 2);
          }
        },
        destroy() {
          if (v && v.canvas) {
            v.canvas.removeEventListener('touchstart', tS);
            v.canvas.removeEventListener('touchend', tE);
          }
        }
      };
    }
  });

  // ---------------------------- MINESWEEPER ----------------------------
  ARCADE.register('mines', {
    name: 'Minesweeper', icon: '💣', desc: 'Modes 9×9 · 16×16 · 16×30',
    init(api) {
      const MODES = [
        { label: 'Beginner 9×9 · 10', rows: 9, cols: 9, mines: 10, cell: 40 },
        { label: 'Intermediate 16×16 · 40', rows: 16, cols: 16, mines: 40, cell: 32 },
        { label: 'Expert 16×30 · 99', rows: 16, cols: 30, mines: 99, cell: 24 }
      ];
      const NUMC = ['', '#2563eb', '#16a34a', '#dc2626', '#7c3aed', '#b45309', '#0d9488', '#111111', '#6b7280'];
      let modeIdx = 0;
      let ROWS, COLS, MINES, S, OX, OY, W, H, v;
      let mines, open, flags, over, won, startedAt, score;
      function dims() {
        const m = MODES[modeIdx];
        ROWS = m.rows; COLS = m.cols; MINES = m.mines; S = m.cell;
        OX = 20; OY = 20; W = COLS * S + 40; H = ROWS * S + 40;
      }
      function reset() {
        mines = new Set(); open = {}; flags = {};
        over = false; won = false; startedAt = 0; score = 0;
        hud();
      }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>Mode <b>' + MODES[modeIdx].label + '</b></span>' +
          '<span>🚩 ' + Object.keys(flags).length + '/' + MINES + '</span>' +
          '<span class="opacity-70">1 · 2 · 3 modes · hold = flag</span>' +
          (over ? '<span class="font-bold">' + (won ? 'Cleared!' : 'Boom!') + '</span>' : '') }));
      }
      function neighbors(r, c) {
        const out = [];
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const rr = r + dr, cc = c + dc;
          if (rr >= 0 && rr < ROWS && cc >= 0 && cc < COLS) out.push([rr, cc]);
        }
        return out;
      }
      function plant(first) {
        while (mines.size < MINES) {
          const k = Math.floor(Math.random() * ROWS * COLS);
          if (k === first) continue;
          mines.add(k);
        }
      }
      function count(r, c) {
        return neighbors(r, c).filter(([rr, cc]) => mines.has(rr * COLS + cc)).length;
      }
      function reveal(r, c) {
        const stack = [[r, c]];
        while (stack.length) {
          const cell = stack.pop();
          const rr = cell[0], cc = cell[1];
          const k = rr * COLS + cc;
          if (open[k] || flags[k] || mines.has(k)) continue;
          open[k] = true; score += 5;
          if (count(rr, cc) === 0) neighbors(rr, cc).forEach(([nr, nc]) => stack.push([nr, nc]));
        }
      }
      function cellAt(p) {
        const c = Math.floor((p.x - OX) / S), r = Math.floor((p.y - OY) / S);
        return (r >= 0 && r < ROWS && c >= 0 && c < COLS) ? [r, c] : null;
      }
      function tap(r, c) {
        if (over || flags[r * COLS + c]) return;
        if (!startedAt) { startedAt = Date.now(); plant(r * COLS + c); }
        if (mines.has(r * COLS + c)) {
          over = true; won = false;
          for (const m of mines) open[m] = true;
          hud(); return;
        }
        reveal(r, c);
        if (Object.keys(open).length === ROWS * COLS - MINES) {
          over = true; won = true;
          score += Math.max(0, 500 - Math.floor((Date.now() - startedAt) / 1000) * 5);
        }
        hud();
      }
      function toggleFlag(r, c) {
        const k = r * COLS + c;
        if (open[k] || over) return;
        if (flags[k]) delete flags[k]; else flags[k] = true;
        hud();
      }
      let pressTimer = 0;
      const onDown = (e) => {
        const cell = cellAt(api.pointerPos(e, v.canvas, W, H));
        if (!cell) return;
        if (e.button === 2 || e.shiftKey) { toggleFlag(cell[0], cell[1]); return; }
        pressTimer = setTimeout(() => {
          toggleFlag(cell[0], cell[1]);
          pressTimer = -1;
        }, 450);
      };
      const onUp = (e) => {
        if (pressTimer > 0) {
          clearTimeout(pressTimer);
          const cell = cellAt(api.pointerPos(e, v.canvas, W, H));
          if (cell) tap(cell[0], cell[1]);
        }
        pressTimer = 0;
      };
      const onCtx = (e) => e.preventDefault();
      function bindCanvas() {
        dims();
        v = api.makeCanvas(W, H);
        v.canvas.addEventListener('pointerdown', onDown);
        v.canvas.addEventListener('pointerup', onUp);
        v.canvas.addEventListener('contextmenu', onCtx);
      }
      function switchMode(i) {
        modeIdx = i;
        if (v && v.canvas) {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('contextmenu', onCtx);
        }
        if (pressTimer > 0) clearTimeout(pressTimer);
        pressTimer = 0;
        bindCanvas();
        reset();
      }
      bindCanvas();
      reset();
      return {
        onKey(key, down) {
          if (!down) return;
          if (key === '1' || key === '2' || key === '3') switchMode(Number(key) - 1);
        },
        step() {},
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const numFont = S >= 36 ? 17 : 14;
          const icoFont = S >= 36 ? 18 : 14;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          for (let r = 0; r < ROWS; r++) for (let q = 0; q < COLS; q++) {
            const k = r * COLS + q, x = OX + q * S, y = OY + r * S;
            if (open[k]) {
              c.fillStyle = P.grid; c.fillRect(x + 1, y + 1, S - 2, S - 2);
              if (mines.has(k)) { c.font = icoFont + 'px system-ui'; c.textAlign = 'center'; c.fillText('💥', x + S / 2, y + S / 2 + 6); }
              else {
                const n = count(r, q);
                if (n) { c.fillStyle = NUMC[n] || P.ink; c.font = 'bold ' + numFont + 'px system-ui'; c.textAlign = 'center'; c.fillText(n, x + S / 2, y + S / 2 + 6); }
              }
            } else {
              c.fillStyle = P.muted; c.globalAlpha = 0.45; c.fillRect(x + 1, y + 1, S - 2, S - 2); c.globalAlpha = 1;
              if (flags[k]) { c.font = icoFont + 'px system-ui'; c.textAlign = 'center'; c.fillText('🚩', x + S / 2, y + S / 2 + 6); }
            }
          }
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 24px system-ui'; c.textAlign = 'center';
            c.fillText(won ? 'Cleared!' : 'Boom!', W / 2, H / 2);
          }
        },
        destroy() {
          if (pressTimer > 0) clearTimeout(pressTimer);
          if (v && v.canvas) {
            v.canvas.removeEventListener('pointerdown', onDown);
            v.canvas.removeEventListener('pointerup', onUp);
            v.canvas.removeEventListener('contextmenu', onCtx);
          }
        }
      };
    }
  });

  // ------------------------------ MEMORY ------------------------------
  ARCADE.register('memory', {
    name: 'Memory Match', icon: '🃏', desc: 'Grids 4×3 · 6×4 · 6×5',
    init(api) {
      const EMOJI = ['🚀', '🧬', '⚛️', '🔭', '🧪', '📐', '💡', '🌌', '🧲', '🛰️', '🛸', '🔬', '🧫', '💎', '🪐', '🦠'];
      const MODES = [
        { label: '4×3 · 6 pairs', cols: 4, rows: 3 },
        { label: '6×4 · 12 pairs', cols: 6, rows: 4 },
        { label: '6×5 · 15 pairs', cols: 6, rows: 5 }
      ];
      let modeIdx = 0;
      let COLS, ROWS, S, OX, OY, W, H, v;
      let deck, open, matched, moves, lock, over, score;
      let started, elapsed, lastHudSec;
      function dims() {
        const m = MODES[modeIdx];
        COLS = m.cols; ROWS = m.rows;
        S = COLS === 4 ? 86 : 72;
        OX = 24; OY = 24; W = COLS * S + 48; H = ROWS * S + 48;
      }
      function reset() {
        const pairs = COLS * ROWS / 2;
        deck = [];
        EMOJI.slice(0, pairs).forEach((e, i) => { deck.push({ e: e, id: i }); deck.push({ e: e, id: i }); });
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const t = deck[i]; deck[i] = deck[j]; deck[j] = t;
        }
        open = []; matched = {}; moves = 0; lock = false; over = false; score = 0;
        started = false; elapsed = 0; lastHudSec = -1;
        hud();
      }
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>Mode <b>' + MODES[modeIdx].label + '</b></span>' +
          '<span>Moves <b>' + moves + '</b></span>' +
          '<span>⏱ <b>' + Math.floor(elapsed) + 's</b></span>' +
          '<span class="opacity-70">1 · 2 · 3 grids</span>' +
          (over ? '<span class="font-bold">Solved!</span>' : '') }));
      }
      function cellAt(p) {
        const c = Math.floor((p.x - OX) / S), r = Math.floor((p.y - OY) / S);
        return (r >= 0 && r < ROWS && c >= 0 && c < COLS) ? r * COLS + c : null;
      }
      const onUp = (e) => {
        if (over || lock) return;
        const i = cellAt(api.pointerPos(e, v.canvas, W, H));
        if (i === null || matched[i] || open.includes(i)) return;
        started = true;
        open.push(i);
        if (open.length === 2) {
          moves++;
          if (deck[open[0]].id === deck[open[1]].id) {
            matched[open[0]] = true; matched[open[1]] = true;
            score += 100;
            open = [];
            if (Object.keys(matched).length === deck.length) {
              over = true;
              score += Math.max(0, 800 - moves * 10);
            }
          } else {
            lock = true;
            setTimeout(() => { open = []; lock = false; }, 650);
          }
          hud();
        }
      };
      function bindCanvas() {
        dims();
        v = api.makeCanvas(W, H);
        v.canvas.addEventListener('pointerup', onUp);
      }
      function switchMode(i) {
        modeIdx = i;
        if (v && v.canvas) v.canvas.removeEventListener('pointerup', onUp);
        bindCanvas();
        reset();
      }
      bindCanvas();
      reset();
      return {
        onKey(key, down) {
          if (!down) return;
          if (key === '1' || key === '2' || key === '3') switchMode(Number(key) - 1);
        },
        step(dt) {
          if (over || !started) return;
          elapsed += dt;
          const sec = Math.floor(elapsed);
          if (sec !== lastHudSec) { lastHudSec = sec; hud(); }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          deck.forEach((card, i) => {
            const r = Math.floor(i / COLS), q = i % COLS;
            const x = OX + q * S, y = OY + r * S;
            const face = matched[i] || open.includes(i);
            c.fillStyle = face ? P.panel : P.accent;
            c.globalAlpha = matched[i] ? 0.55 : 1;
            c.beginPath(); c.roundRect(x + 3, y + 3, S - 6, S - 6, 10); c.fill();
            c.globalAlpha = 1;
            c.font = (S >= 80 ? 34 : 28) + 'px system-ui'; c.textAlign = 'center';
            c.fillText(face ? card.e : '?', x + S / 2, y + S / 2 + 12);
          });
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
            c.fillText('Solved in ' + moves + ' moves!', W / 2, H / 2);
          }
        },
        destroy() { if (v && v.canvas) v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });
})();
