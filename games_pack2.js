/* Anthocyan AI 8.1 arcade pack 2: 2048, minesweeper, memory match. */
(function () {
  'use strict';

  // ------------------------------- 2048 -------------------------------
  ARCADE.register('merge2048', {
    name: '2048', icon: '🔢', desc: 'Merge to 2048',
    init(api) {
      const N = 4, S = 96, OX = 24, OY = 24, W = N * S + 48, H = N * S + 48;
      const v = api.makeCanvas(W, H);
      let grid, score, over, won, moved;
      function emptyCells() {
        const out = [];
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) if (!grid[r][c]) out.push([r, c]);
        return out;
      }
      function spawn() {
        const cells = emptyCells();
        if (!cells.length) return;
        const [r, c] = cells[Math.floor(Math.random() * cells.length)];
        grid[r][c] = Math.random() < 0.9 ? 2 : 4;
      }
      function reset() {
        grid = Array.from({ length: N }, () => [0, 0, 0, 0]);
        score = 0; over = false; won = false;
        spawn(); spawn();
        hud();
      }
      function hud() { api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: over ? '<span class="font-bold">' + (won ? 'You made 2048!' : 'No moves left') + '</span>' : '' })); }
      function slide(row) {
        let arr = row.filter(x => x);
        for (let i = 0; i < arr.length - 1; i++) {
          if (arr[i] === arr[i + 1]) { arr[i] *= 2; score += arr[i]; if (arr[i] >= 2048) won = true; arr.splice(i + 1, 1); }
        }
        while (arr.length < N) arr.push(0);
        return arr;
      }
      function move(dx, dy) {
        if (over) return;
        const before = JSON.stringify(grid);
        for (let k = 0; k < N; k++) {
          if (dx === -1 || dx === 1) {
            let row = grid[k].slice();
            if (dx === 1) row.reverse();
            row = slide(row);
            if (dx === 1) row.reverse();
            grid[k] = row;
          } else {
            let col = grid.map(r => r[k]);
            if (dy === 1) col.reverse();
            col = slide(col);
            if (dy === 1) col.reverse();
            for (let r = 0; r < N; r++) grid[r][k] = col[r];
          }
        }
        if (JSON.stringify(grid) !== before) { spawn(); hud(); }
        if (!emptyCells().length && !canMove()) { over = true; hud(); }
      }
      function canMove() {
        for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
          if (!grid[r][c]) return true;
          if (c + 1 < N && grid[r][c] === grid[r][c + 1]) return true;
          if (r + 1 < N && grid[r][c] === grid[r + 1][c]) return true;
        }
        return false;
      }
      reset();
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
      v.canvas.addEventListener('touchstart', tS, { passive: true });
      v.canvas.addEventListener('touchend', tE);
      const TC = { 2: '#eee4da', 4: '#ede0c8', 8: '#f2b179', 16: '#f59563', 32: '#f67c5f', 64: '#f65e3b', 128: '#edcf72', 256: '#edcc61', 512: '#edc850', 1024: '#edc53f', 2048: '#edc22e' };
      return {
        onKey(key, down) {
          if (!down || over) return;
          if (key === 'ArrowUp' || key === 'w') move(0, -1);
          else if (key === 'ArrowDown' || key === 's') move(0, 1);
          else if (key === 'ArrowLeft' || key === 'a') move(-1, 0);
          else if (key === 'ArrowRight' || key === 'd') move(1, 0);
        },
        step() {},
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          for (let r = 0; r < N; r++) for (let q = 0; q < N; q++) {
            const val = grid[r][q];
            const x = OX + q * S, y = OY + r * S;
            c.fillStyle = val ? (TC[val] || '#3c3a32') : P.grid;
            c.beginPath(); c.roundRect(x, y, S - 6, S - 6, 6); c.fill();
            if (val) {
              c.fillStyle = val > 4 ? '#fff' : '#776e65';
              c.font = 'bold ' + (val < 100 ? 28 : val < 1000 ? 24 : 20) + 'px system-ui';
              c.textAlign = 'center'; c.textBaseline = 'middle';
              c.fillText(val, x + (S - 6) / 2, y + (S - 6) / 2);
              c.textBaseline = 'alphabetic';
            }
          }
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
            c.fillText(won ? 'You made 2048!' : 'No moves left', W / 2, H / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('touchstart', tS); v.canvas.removeEventListener('touchend', tE); }
      };
    }
  });

  // ---------------------------- MINESWEEPER ----------------------------
  ARCADE.register('mines', {
    name: 'Minesweeper', icon: '💣', desc: '9×9, 10 mines',
    init(api) {
      const N = 9, MINES = 10, S = 40, OX = 20, OY = 20, W = N * S + 40, H = N * S + 40;
      const v = api.makeCanvas(W, H);
      let mines, open, flags, over, won, startedAt, score;
      const NUMC = ['', '#2563eb', '#16a34a', '#dc2626', '#7c3aed', '#b45309', '#0d9488', '#111111', '#6b7280'];
      function reset() {
        mines = new Set(); open = {}; flags = {};
        over = false; won = false; startedAt = 0; score = 0;
        hud();
      }
      function hud() { api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>🚩 ' + Object.keys(flags).length + '/' + MINES + '</span>' + (over ? '<span class="font-bold">' + (won ? 'Cleared!' : 'Boom!') + '</span>' : '') })); }
      function neighbors(r, c) {
        const out = [];
        for (let dr = -1; dr <= 1; dr++) for (let dc = -1; dc <= 1; dc++) {
          if (!dr && !dc) continue;
          const rr = r + dr, cc = c + dc;
          if (rr >= 0 && rr < N && cc >= 0 && cc < N) out.push([rr, cc]);
        }
        return out;
      }
      function plant(first) {
        while (mines.size < MINES) {
          const k = Math.floor(Math.random() * N * N);
          if (k === first) continue;
          mines.add(k);
        }
      }
      function count(r, c) {
        return neighbors(r, c).filter(([rr, cc]) => mines.has(rr * N + cc)).length;
      }
      function reveal(r, c) {
        const k = r * N + c;
        if (open[k] || flags[k] || over) return;
        open[k] = true; score += 5;
        if (count(r, c) === 0 && !mines.has(k)) neighbors(r, c).forEach(([rr, cc]) => reveal(rr, cc));
      }
      function cellAt(p) {
        const c = Math.floor((p.x - OX) / S), r = Math.floor((p.y - OY) / S);
        return (r >= 0 && r < N && c >= 0 && c < N) ? [r, c] : null;
      }
      function tap(r, c) {
        if (over || flags[r * N + c]) return;
        if (!startedAt) { startedAt = Date.now(); plant(r * N + c); }
        if (mines.has(r * N + c)) {
          over = true; won = false;
          for (const m of mines) open[m] = true;
          hud(); return;
        }
        reveal(r, c);
        if (Object.keys(open).length === N * N - MINES) {
          over = true; won = true;
          score += Math.max(0, 500 - Math.floor((Date.now() - startedAt) / 1000) * 5);
        }
        hud();
      }
      reset();
      let pressTimer = 0;
      const onDown = (e) => {
        const cell = cellAt(api.pointerPos(e, v.canvas, W, H));
        if (!cell) return;
        if (e.shiftKey) { const k = cell[0] * N + cell[1]; if (!open[k]) { flags[k] ? delete flags[k] : (flags[k] = true); } hud(); return; }
        pressTimer = setTimeout(() => {
          const k = cell[0] * N + cell[1];
          if (!open[k] && !over) { flags[k] ? delete flags[k] : (flags[k] = true); hud(); }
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
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
      return {
        step() {},
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          for (let r = 0; r < N; r++) for (let q = 0; q < N; q++) {
            const k = r * N + q, x = OX + q * S, y = OY + r * S;
            if (open[k]) {
              c.fillStyle = P.grid; c.fillRect(x + 1, y + 1, S - 2, S - 2);
              if (mines.has(k)) { c.font = '18px system-ui'; c.textAlign = 'center'; c.fillText('💥', x + S / 2, y + S / 2 + 6); }
              else {
                const n = count(r, q);
                if (n) { c.fillStyle = NUMC[n] || P.ink; c.font = 'bold 17px system-ui'; c.textAlign = 'center'; c.fillText(n, x + S / 2, y + S / 2 + 6); }
              }
            } else {
              c.fillStyle = P.muted; c.globalAlpha = 0.45; c.fillRect(x + 1, y + 1, S - 2, S - 2); c.globalAlpha = 1;
              if (flags[k]) { c.font = '16px system-ui'; c.textAlign = 'center'; c.fillText('🚩', x + S / 2, y + S / 2 + 6); }
            }
          }
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 24px system-ui'; c.textAlign = 'center';
            c.fillText(won ? 'Cleared!' : 'Boom!', W / 2, H / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });

  // ------------------------------ MEMORY ------------------------------
  ARCADE.register('memory', {
    name: 'Memory Match', icon: '🃏', desc: '16 cards, 8 pairs',
    init(api) {
      const EMOJI = ['🚀', '🧬', '⚛️', '🔭', '🧪', '📐', '💡', '🌌'];
      const N = 4, S = 86, OX = 24, OY = 24, W = N * S + 48, H = N * S + 48;
      const v = api.makeCanvas(W, H);
      let deck, open, matched, moves, lock, over, score;
      function reset() {
        deck = [];
        EMOJI.forEach((e, i) => { deck.push({ e: e, id: i }); deck.push({ e: e, id: i }); });
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const t = deck[i]; deck[i] = deck[j]; deck[j] = t;
        }
        open = []; matched = {}; moves = 0; lock = false; over = false; score = 0;
        hud();
      }
      function hud() { api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>Moves <b>' + moves + '</b></span>' + (over ? '<span class="font-bold">Solved!</span>' : '') })); }
      reset();
      function cellAt(p) {
        const c = Math.floor((p.x - OX) / S), r = Math.floor((p.y - OY) / S);
        return (r >= 0 && r < N && c >= 0 && c < N) ? r * N + c : null;
      }
      const onUp = (e) => {
        if (over || lock) return;
        const i = cellAt(api.pointerPos(e, v.canvas, W, H));
        if (i === null || matched[i] || open.includes(i)) return;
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
      v.canvas.addEventListener('pointerup', onUp);
      return {
        step() {},
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          deck.forEach((card, i) => {
            const r = Math.floor(i / N), q = i % N;
            const x = OX + q * S, y = OY + r * S;
            const face = matched[i] || open.includes(i);
            c.fillStyle = face ? P.panel : P.accent;
            c.globalAlpha = matched[i] ? 0.55 : 1;
            c.beginPath(); c.roundRect(x + 3, y + 3, S - 6, S - 6, 10); c.fill();
            c.globalAlpha = 1;
            c.font = '34px system-ui'; c.textAlign = 'center';
            c.fillText(face ? card.e : '?', x + S / 2, y + S / 2 + 12);
          });
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 26px system-ui'; c.textAlign = 'center';
            c.fillText('Solved in ' + moves + ' moves!', W / 2, H / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });
})();
