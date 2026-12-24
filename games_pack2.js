/* Anthocyan AI 8.1 arcade pack 2: 2048, minesweeper, memory match. ULTRA. */
(function () {
  'use strict';

  // --------------------- SHARED: synth SFX + particles ---------------------
  let muted = !(window.GamesAudio && window.GamesAudio.sfxEnabled());
  window.addEventListener('gamesaudiochange', function (e) { muted = !(e.detail && e.detail.sfx); });
  let actx = null;
  function tone(freq, dur, type, vol, delay, slide) {
    if (muted) return;
    try {
      if (!actx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        actx = new AC();
      }
      if (actx.state === 'suspended') actx.resume();
      const t0 = actx.currentTime + (delay || 0);
      const o = actx.createOscillator(), g = actx.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t0);
      if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, slide), t0 + dur);
      g.gain.setValueAtTime(vol || 0.08, t0);
      g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
      o.connect(g); g.connect(actx.destination);
      o.start(t0); o.stop(t0 + dur + 0.03);
    } catch (e) { /* audio unavailable */ }
  }
  function sfx(name, arg) {
    if (muted) return;
    if (name === 'merge') {
      const tier = Math.max(0, Math.round(Math.log2(Math.max(2, arg || 2))) - 1);
      const base = 270 * Math.pow(1.19, tier);
      tone(base, 0.16, 'triangle', 0.12, 0, base * 1.5);
      tone(base * 2, 0.12, 'sine', 0.06, 0.03);
    } else if (name === 'combo') {
      for (let i = 0; i < 4; i++) tone(440 * Math.pow(1.26, i + (arg || 0)), 0.12, 'triangle', 0.10, i * 0.05);
    } else if (name === 'move') tone(190, 0.07, 'sine', 0.05);
    else if (name === 'undo') tone(520, 0.18, 'triangle', 0.10, 0, 180);
    else if (name === 'target') [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.16, 'triangle', 0.11, i * 0.07));
    else if (name === 'win') [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, 0.18, 'triangle', 0.11, i * 0.08));
    else if (name === 'lose') { tone(220, 0.35, 'sawtooth', 0.12, 0, 55); tone(110, 0.4, 'square', 0.08, 0.05, 40); }
    else if (name === 'flag') tone(880, 0.08, 'square', 0.06);
    else if (name === 'question') tone(620, 0.08, 'triangle', 0.07);
    else if (name === 'unflag') tone(420, 0.08, 'sine', 0.06);
    else if (name === 'reveal') tone(340, 0.09, 'sine', 0.07, 0, 520);
    else if (name === 'chord') { tone(520, 0.1, 'triangle', 0.1); tone(780, 0.14, 'triangle', 0.1, 0.06); }
    else if (name === 'flip') tone(600, 0.07, 'sine', 0.07, 0, 900);
    else if (name === 'match') {
      const s = Math.min(5, Math.max(1, arg || 1));
      tone(300 + 90 * s, 0.12, 'triangle', 0.11);
      tone(750 + 80 * s, 0.16, 'sine', 0.10, 0.05);
      if (s >= 2) tone(1000 + 60 * s, 0.18, 'triangle', 0.09, 0.1);
    }
    else if (name === 'mismatch') tone(210, 0.16, 'sine', 0.08, 0, 150);
    else if (name === 'peek') tone(784, 0.15, 'sine', 0.09, 0, 1175);
    else if (name === 'tick') tone(980, 0.05, 'square', 0.05);
  }
  function toggleMute() { muted = !muted; if (!muted) tone(660, 0.08, 'sine', 0.07); return muted; }
  function makeFx() {
    const list = [];
    return {
      burst(x, y, color, n, spd) {
        for (let i = 0; i < (n || 14); i++) {
          if (list.length > 320) list.shift();
          const a = Math.random() * Math.PI * 2, vel = (0.3 + Math.random() * 0.7) * (spd || 90);
          list.push({ x: x, y: y, vx: Math.cos(a) * vel, vy: Math.sin(a) * vel - 30, life: 0, max: 0.45 + Math.random() * 0.4, size: 2 + Math.random() * 3, color: color || '#f59e0b' });
        }
      },
      update(dt) {
        for (let i = list.length - 1; i >= 0; i--) {
          const p = list[i]; p.life += dt;
          if (p.life >= p.max) { list.splice(i, 1); continue; }
          p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 160 * dt; p.vx *= 0.98;
        }
      },
      draw(c) {
        list.forEach(p => {
          const a = 1 - p.life / p.max;
          c.globalAlpha = Math.max(0, a); c.fillStyle = p.color;
          c.beginPath(); c.arc(p.x, p.y, p.size * a + 0.5, 0, Math.PI * 2); c.fill();
        });
        c.globalAlpha = 1;
      },
      count() { return list.length; },
      clear() { list.length = 0; }
    };
  }
  function loadJSON(key, fb) { try { const v = JSON.parse(localStorage.getItem(key) || 'null'); return v === null ? fb : v; } catch (e) { return fb; } }
  function saveJSON(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) { /* ignore */ } }

  // ------------------------------- 2048 -------------------------------
  ARCADE.register('merge2048', {
    name: '2048', icon: '🔢', desc: 'Merge to 2048 · keys 1/2/3/4 · U undo',
    init(api) {
      const MODES = [
        { label: 'Classic 4×4', n: 4, cell: 96 },
        { label: 'Big 5×5', n: 5, cell: 78 },
        { label: 'Blitz 4×4 · 60s', n: 4, cell: 96, blitz: true },
        { label: 'Zen 4×4 · Undo ∞', n: 4, cell: 96, zen: true }
      ];
      const TARGETS = [512, 1024, 2048, 4096];
      const ANIM = 0.12;
      const TC = { 2: '#eee4da', 4: '#ede0c8', 8: '#f2b179', 16: '#f59563', 32: '#f67c5f', 64: '#f65e3b', 128: '#edcf72', 256: '#edcc61', 512: '#edc850', 1024: '#edc53f', 2048: '#edc22e', 4096: '#3c3a32', 8192: '#3c3a32' };
      let modeIdx = 0;
      let N, S, OX, OY, W, H, v;
      let tiles, score, over, won;
      let animating, animT, pendingSpawn;
      let timeLeft, lastHudSec;
      let moves, bestTile, undoStack, undoUsed, comboLast, comboBonus, targets, banner, bannerT, nowT;
      const fx = makeFx();
      function isZen() { return !!MODES[modeIdx].zen; }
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
        if (!cells.length) return null;
        const pick = cells[Math.floor(Math.random() * cells.length)];
        const val = Math.random() < 0.9 ? 2 : 4;
        const t = { val: val, tr: pick[0], tc: pick[1], fr: pick[0], fc: pick[1], fv: val, pv: null, merged: false, dead: false, born: 0 };
        tiles.push(t);
        if (val > bestTile) bestTile = val;
        return t;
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
        if (MODES[modeIdx].blitz && timeLeft <= 0) return 'Time up!';
        if (won) return 'You made 2048! Endless';
        return 'No moves left';
      }
      function setBanner(txt) { banner = txt; bannerT = 2.2; }
      function checkTarget(val) {
        TARGETS.forEach(th => {
          if (val >= th && !targets[th]) {
            targets[th] = true;
            if (th >= 2048) won = true;
            setBanner(th >= 2048 ? '🏆 ' + th + '! Endless — keep going!' : '🎯 Reach ' + th + '!');
            sfx('target');
          }
        });
      }
      function snapshot() {
        return {
          tiles: tiles.filter(t => !t.dead).map(t => ({ val: t.val, tr: t.tr, tc: t.tc })),
          score: score, moves: moves, bestTile: bestTile,
          targets: Object.assign({}, targets), won: won, comboLast: comboLast
        };
      }
      function nextTarget() {
        for (const th of TARGETS) if (!targets[th]) return th;
        return null;
      }
      function hud() {
        const m = MODES[modeIdx];
        let extra = '<span>Mode <b>' + m.label + '</b></span>' +
          '<span class="opacity-70">1 Classic · 2 Big · 3 Blitz · 4 Zen · U/Z undo · M mute</span>';
        if (m.blitz) extra += '<span>⏱ <b>' + Math.max(0, Math.ceil(timeLeft)) + 's</b></span>';
        extra += '<span>🧩 Best tile <b>' + bestTile + '</b></span>';
        extra += '<span>Moves <b>' + moves + '</b></span>';
        extra += '<span>↩ Undo <b>' + (isZen() ? '∞' : (undoUsed < 1 ? '1 left' : 'used')) + '</b></span>';
        if (comboLast >= 2) extra += '<span>🔥 Combo <b>×' + comboLast + (comboBonus ? ' +' + comboBonus : '') + '</b></span>';
        const nt = nextTarget();
        extra += '<span>🎯 ' + (nt ? 'Next <b>' + nt + '</b>' : 'All targets!') + '</span>';
        extra += '<span>' + (muted ? '🔇' : '🔊') + ' M</span>';
        if (banner && bannerT > 0) extra += '<span class="font-bold text-amber-600 dark:text-amber-400">' + banner + '</span>';
        if (over) extra += '<span class="font-bold">' + endText() + '</span>';
        else if (won) extra += '<span class="font-bold">2048! Endless</span>';
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: extra }));
      }
      function reset() {
        tiles = [];
        score = 0; over = false; won = false;
        moves = 0; bestTile = 0; undoStack = []; undoUsed = 0;
        comboLast = 0; comboBonus = 0; targets = {}; banner = null; bannerT = 0;
        fx.clear();
        animating = false; animT = 0; pendingSpawn = false;
        timeLeft = MODES[modeIdx].blitz ? 60 : 0;
        lastHudSec = -1;
        spawn(); spawn();
        tiles.forEach(t => { t.born = 1; });
        hud();
      }
      function finishAnim() {
        let mergeCount = 0, maxMerge = 0;
        tiles.forEach(t => {
          if (t.merged) {
            mergeCount++; if (t.pv > maxMerge) maxMerge = t.pv;
            const cx = OX + t.tc * S + (S - 6) / 2, cy = OY + t.tr * S + (S - 6) / 2;
            fx.burst(cx, cy, TC[t.pv] || '#f59e0b', t.pv >= 512 ? 26 : 14, t.pv >= 512 ? 140 : 100);
          }
        });
        if (mergeCount) { sfx('merge', maxMerge); if (mergeCount >= 2) sfx('combo', mergeCount); }
        tiles = tiles.filter(t => !t.dead);
        tiles.forEach(t => {
          if (t.merged) t.val = t.pv;
          t.merged = false; t.pv = null;
          t.fr = t.tr; t.fc = t.tc; t.fv = t.val;
        });
        animating = false; animT = 0;
        if (pendingSpawn) {
          pendingSpawn = false;
          const nt2 = spawn();
          if (nt2) fx.burst(OX + nt2.tc * S + S / 2, OY + nt2.tr * S + S / 2, '#2dd4bf', 6, 60);
        }
        if (!canMove()) over = true;
        hud();
      }
      function move(dx, dy) {
        if (over || animating) return false;
        const snap = snapshot();
        const map = tileMap();
        let moved = false, merges = 0, mergeSum = 0;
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
              score += t.pv; merges++; mergeSum += t.pv;
              if (t.pv > bestTile) bestTile = t.pv;
              checkTarget(t.pv);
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
        if (!moved) return false;
        undoStack.push(snap);
        if (undoStack.length > 100) undoStack.shift();
        moves++; comboLast = merges; comboBonus = 0;
        if (merges >= 2) {
          comboBonus = Math.round(mergeSum * 0.5 * (merges - 1));
          score += comboBonus;
          if (!banner || bannerT <= 0) setBanner('🔥 Combo ×' + merges + '  +' + comboBonus);
        }
        if (!merges) sfx('move');
        animating = true; animT = 0; pendingSpawn = true;
        hud();
        return true;
      }
      function doUndo() {
        if (animating) finishAnim();
        const zen = isZen();
        if (!undoStack.length) {
          if (!zen && undoUsed >= 1) { setBanner('↩ Undo already used'); hud(); }
          return false;
        }
        if (!zen && undoUsed >= 1) { setBanner('↩ Undo already used'); hud(); return false; }
        const s = undoStack.pop();
        tiles = s.tiles.map(t => ({ val: t.val, tr: t.tr, tc: t.tc, fr: t.tr, fc: t.tc, fv: t.val, pv: null, merged: false, dead: false, born: 1 }));
        score = s.score; moves = s.moves; bestTile = s.bestTile;
        targets = Object.assign({}, s.targets); won = s.won; over = false;
        comboLast = 0; comboBonus = 0; animating = false; animT = 0; pendingSpawn = false;
        if (!zen) undoUsed++;
        setBanner('↩ Undone');
        sfx('undo');
        fx.burst(W / 2, H / 2, '#38bdf8', 18, 120);
        hud();
        return true;
      }
      function setTile(val, r, c) {
        tiles = tiles.filter(t => !(!t.dead && t.tr === r && t.tc === c));
        tiles.push({ val: val, tr: r, tc: c, fr: r, fc: c, fv: val, pv: null, merged: false, dead: false, born: 1 });
        if (val > bestTile) bestTile = val;
        checkTarget(val);
        fx.burst(OX + c * S + S / 2, OY + r * S + S / 2, TC[val] || '#f59e0b', 20, 120);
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
      function attachHook() {
        v.canvas.__ultraPack2 = {
          id: 'merge2048',
          state: () => ({
            modeIdx: modeIdx, label: MODES[modeIdx].label, score: score, moves: moves, bestTile: bestTile,
            undoUsed: undoUsed, undoStack: undoStack.length, zen: isZen(),
            targets: Object.assign({}, targets), banner: banner, bannerT: bannerT,
            combo: comboLast, comboBonus: comboBonus, over: over, won: won, muted: muted, timeLeft: timeLeft,
            tiles: tiles.filter(t => !t.dead).map(t => ({ val: t.val, tr: t.tr, tc: t.tc }))
          }),
          undo: () => doUndo(), move: (dx, dy) => move(dx, dy), setTile: (val, r, c) => setTile(val, r, c)
        };
      }
      function bindCanvas() {
        dims();
        v = api.makeCanvas(W, H);
        v.canvas.addEventListener('touchstart', tS, { passive: true });
        v.canvas.addEventListener('touchend', tE);
        attachHook();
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
      nowT = 0;
      bindCanvas();
      reset();
      return {
        onKey(key, down) {
          if (!down) return;
          if (key === '1' || key === '2' || key === '3' || key === '4') { switchMode(Number(key) - 1); return; }
          if (key === 'm' || key === 'M') { toggleMute(); hud(); return; }
          if (key === 'u' || key === 'U' || key === 'z' || key === 'Z') { doUndo(); return; }
          if (over || animating) return;
          if (key === 'ArrowUp' || key === 'w') move(0, -1);
          else if (key === 'ArrowDown' || key === 's') move(0, 1);
          else if (key === 'ArrowLeft' || key === 'a') move(-1, 0);
          else if (key === 'ArrowRight' || key === 'd') move(1, 0);
        },
        step(dt) {
          nowT += dt; fx.update(dt);
          if (bannerT > 0) {
            bannerT -= dt;
            if (bannerT <= 0) { banner = null; hud(); }
          }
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
            c.save();
            if (val >= 512) {
              c.shadowColor = val >= 2048 ? '#f59e0b' : '#facc15';
              c.shadowBlur = 10 + 6 * Math.sin(nowT * 4 + cc + r);
            }
            c.fillStyle = TC[val] || '#3c3a32';
            c.beginPath(); c.roundRect(x, y, tw, tw, 6 * scale); c.fill();
            c.restore();
            c.fillStyle = val > 4 ? '#fff' : '#776e65';
            c.font = 'bold ' + Math.round((val < 100 ? 28 : val < 1000 ? 24 : 20) * scale) + 'px system-ui';
            c.textAlign = 'center'; c.textBaseline = 'middle';
            c.fillText(val, cx, cy);
            c.textBaseline = 'alphabetic';
            c.globalAlpha = 1;
          });
          fx.draw(c);
          if (banner && bannerT > 0) {
            c.save();
            c.globalAlpha = Math.min(1, bannerT / 0.4);
            c.font = 'bold 18px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
            const tw2 = c.measureText(banner).width + 36;
            c.fillStyle = 'rgba(15,23,42,0.90)';
            c.beginPath(); c.roundRect(W / 2 - tw2 / 2, H * 0.30, tw2, 34, 17); c.fill();
            c.fillStyle = '#fff';
            c.fillText(banner, W / 2, H * 0.30 + 18);
            c.restore();
          }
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
    name: 'Minesweeper', icon: '💣', desc: 'Modes 9×9 · 16×16 · 16×30 · chord + ?',
    init(api) {
      const MODES = [
        { label: 'Beginner 9×9 · 10', rows: 9, cols: 9, mines: 10, cell: 40 },
        { label: 'Intermediate 16×16 · 40', rows: 16, cols: 16, mines: 40, cell: 32 },
        { label: 'Expert 16×30 · 99', rows: 16, cols: 30, mines: 99, cell: 24 }
      ];
      const NUMC = ['', '#2563eb', '#16a34a', '#dc2626', '#7c3aed', '#b45309', '#0d9488', '#111111', '#6b7280'];
      const BEST_TIME_KEY = 'anthocyan_mines_best_time_v1';
      let modeIdx = 0;
      let ROWS, COLS, MINES, S, OX, OY, W, H, v;
      let mines, open, flags, questions, over, won, startedAt, score;
      let hoverR, hoverC, boomCell, overT, elapsedSec, lastHudSecM;
      const fx = makeFx();
      function dims() {
        const m = MODES[modeIdx];
        ROWS = m.rows; COLS = m.cols; MINES = m.mines; S = m.cell;
        OX = 20; OY = 20; W = COLS * S + 40; H = ROWS * S + 40;
      }
      function loadBestTimes() {
        const v2 = loadJSON(BEST_TIME_KEY, {});
        return (v2 && typeof v2 === 'object') ? v2 : {};
      }
      function bestTimeFor() {
        const bt = loadBestTimes();
        const val = bt[String(modeIdx)];
        return (typeof val === 'number' && val > 0) ? val : null;
      }
      function saveBestTime(sec) {
        if (!(sec > 0)) return;
        const bt = loadBestTimes();
        const cur = bt[String(modeIdx)];
        if (typeof cur !== 'number' || sec < cur) { bt[String(modeIdx)] = sec; saveJSON(BEST_TIME_KEY, bt); }
      }
      function flagCount() { return Object.keys(flags).filter(k => flags[k]).length; }
      function accuracy() {
        const ks = Object.keys(flags).filter(k => flags[k]);
        if (!ks.length) return null;
        const ok = ks.filter(k => mines.has(Number(k))).length;
        return Math.round(ok / ks.length * 100);
      }
      function reset() {
        mines = new Set(); open = {}; flags = {}; questions = {};
        over = false; won = false; startedAt = 0; score = 0;
        hoverR = -1; hoverC = -1; boomCell = -1; overT = 0; elapsedSec = 0; lastHudSecM = -1;
        fx.clear();
        hud();
      }
      function hud() {
        const bt = bestTimeFor();
        const acc = accuracy();
        const qc = Object.keys(questions).length;
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>Mode <b>' + MODES[modeIdx].label + '</b></span>' +
          '<span>🚩 ' + flagCount() + '/' + MINES + (qc ? ' ❓' + qc : '') + '</span>' +
          '<span>⏱ <b>' + elapsedSec + 's</b>' + (bt !== null ? ' · Best <b>' + bt + 's</b>' : ' · Best —') + '</span>' +
          '<span>🎯 Flag acc <b>' + (acc === null ? '—' : acc + '%') + '</b></span>' +
          '<span class="opacity-70">1 · 2 · 3 modes · right-click 🚩→? cycle · click number / C chord · M mute</span>' +
          '<span>' + (muted ? '🔇' : '🔊') + ' M</span>' +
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
        const fr = Math.floor(first / COLS), fc = first % COLS;
        const banned = new Set([first]);
        neighbors(fr, fc).forEach(([rr, cc]) => banned.add(rr * COLS + cc));
        while (mines.size < MINES) {
          const k = Math.floor(Math.random() * ROWS * COLS);
          if (banned.has(k)) continue;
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
          if (open[k] || flags[k] || questions[k] || mines.has(k)) continue;
          open[k] = true; score += 5;
          if (count(rr, cc) === 0) neighbors(rr, cc).forEach(([nr, nc]) => stack.push([nr, nc]));
        }
      }
      function cellCenter(r, c) { return [OX + c * S + S / 2, OY + r * S + S / 2]; }
      function checkWin() {
        if (over) return;
        if (Object.keys(open).length !== ROWS * COLS - MINES) return;
        over = true; won = true; overT = 0;
        elapsedSec = startedAt ? Math.floor((Date.now() - startedAt) / 1000) : 0;
        if (elapsedSec > 0) saveBestTime(elapsedSec);
        score += Math.max(0, 500 - elapsedSec * 5);
        let i = 0;
        for (const m of mines) {
          flags[m] = true; delete questions[m];
          if (i % 8 === 0) {
            const mr = Math.floor(m / COLS), mc = m % COLS;
            const ctr = cellCenter(mr, mc);
            fx.burst(ctr[0], ctr[1], '#f59e0b', 12, 110);
          }
          i++;
        }
        sfx('win');
      }
      function loseAt(k) {
        boomCell = k; over = true; won = false; overT = 0;
        for (const m of mines) open[m] = true;
        const br = Math.floor(k / COLS), bc = k % COLS;
        const ctr = cellCenter(br, bc);
        fx.burst(ctr[0], ctr[1], '#ef4444', 28, 160);
        sfx('lose');
      }
      function cellAt(p) {
        const c = Math.floor((p.x - OX) / S), r = Math.floor((p.y - OY) / S);
        return (r >= 0 && r < ROWS && c >= 0 && c < COLS) ? [r, c] : null;
      }
      function tap(r, c) {
        if (over) return;
        const k = r * COLS + c;
        if (open[k]) { tryChord(r, c); return; }
        if (flags[k] || questions[k]) return;
        if (!startedAt) { startedAt = Date.now(); plant(k); }
        if (mines.has(k)) { loseAt(k); hud(); return; }
        const before = Object.keys(open).length;
        reveal(r, c);
        if (Object.keys(open).length > before) {
          sfx('reveal');
          const ctr = cellCenter(r, c);
          fx.burst(ctr[0], ctr[1], '#38bdf8', 10, 80);
        }
        checkWin();
        hud();
      }
      function cycleFlag(r, c) {
        const k = r * COLS + c;
        if (open[k] || over) return;
        const ctr = cellCenter(r, c);
        if (flags[k]) {
          delete flags[k]; questions[k] = true;
          sfx('question'); fx.burst(ctr[0], ctr[1], '#a78bfa', 6, 55);
        } else if (questions[k]) {
          delete questions[k];
          sfx('unflag');
        } else {
          flags[k] = true;
          sfx('flag'); fx.burst(ctr[0], ctr[1], '#f87171', 6, 55);
        }
        hud();
      }
      function toggleFlag(r, c) { cycleFlag(r, c); }
      function tryChord(r, c) {
        const k = r * COLS + c;
        if (over || !startedAt || !open[k] || mines.has(k)) return false;
        const n = count(r, c);
        if (!n) return false;
        const neigh = neighbors(r, c);
        const fc = neigh.filter(([nr, nc]) => flags[nr * COLS + nc]).length;
        if (fc !== n) return false;
        const before = Object.keys(open).length;
        let hit = false;
        for (const [nr, nc] of neigh) {
          const kk = nr * COLS + nc;
          if (open[kk] || flags[kk] || questions[kk]) continue;
          if (mines.has(kk)) { loseAt(kk); hit = true; break; }
          reveal(nr, nc);
        }
        if (!hit) {
          const gained = Object.keys(open).length - before;
          if (gained <= 0) return false;
          sfx('chord');
          const ctr = cellCenter(r, c);
          fx.burst(ctr[0], ctr[1], '#38bdf8', 16, 110);
          checkWin();
        }
        hud();
        return true;
      }
      function findChordable() {
        if (!startedAt || over) return null;
        for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
          const k = r * COLS + c;
          if (!open[k] || mines.has(k)) continue;
          const n = count(r, c);
          if (!n) continue;
          const neigh = neighbors(r, c);
          const fc = neigh.filter(([nr, nc]) => flags[nr * COLS + nc]).length;
          if (fc !== n) continue;
          const hasSafe = neigh.some(([nr, nc]) => {
            const kk = nr * COLS + nc;
            return !open[kk] && !flags[kk] && !questions[kk] && !mines.has(kk);
          });
          if (hasSafe) return [r, c];
        }
        return null;
      }
      let pressTimer = 0;
      const onDown = (e) => {
        const cell = cellAt(api.pointerPos(e, v.canvas, W, H));
        if (!cell) return;
        hoverR = cell[0]; hoverC = cell[1];
        if (e.button === 2 || e.shiftKey) { cycleFlag(cell[0], cell[1]); return; }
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
      const onMove = (e) => {
        const cell = cellAt(api.pointerPos(e, v.canvas, W, H));
        if (cell) { hoverR = cell[0]; hoverC = cell[1]; }
      };
      const onCtx = (e) => e.preventDefault();
      function attachHook() {
        v.canvas.__ultraPack2 = {
          id: 'mines',
          state: () => {
            const bt = loadBestTimes();
            return {
              modeIdx: modeIdx, label: MODES[modeIdx].label, over: over, won: won,
              started: !!startedAt, elapsed: elapsedSec,
              openCount: Object.keys(open).length, flags: flagCount(),
              questions: Object.keys(questions).length, accuracy: accuracy(),
              bestTimes: bt, bestTime: bestTimeFor(), mines: mines.size,
              boomCell: boomCell, hover: [hoverR, hoverC], muted: muted, score: score
            };
          },
          tap: (r, c) => tap(r, c), cycle: (r, c) => cycleFlag(r, c), chord: (r, c) => tryChord(r, c),
          inspect: (r, c) => ({
            open: !!open[r * COLS + c], mine: mines.has(r * COLS + c), n: count(r, c),
            flagged: !!flags[r * COLS + c], question: !!questions[r * COLS + c]
          }),
          findChordable: () => findChordable()
        };
      }
      function bindCanvas() {
        dims();
        v = api.makeCanvas(W, H);
        v.canvas.addEventListener('pointerdown', onDown);
        v.canvas.addEventListener('pointerup', onUp);
        v.canvas.addEventListener('pointermove', onMove);
        v.canvas.addEventListener('contextmenu', onCtx);
        attachHook();
      }
      function switchMode(i) {
        modeIdx = i;
        if (v && v.canvas) {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointermove', onMove);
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
          if (key === '1' || key === '2' || key === '3') { switchMode(Number(key) - 1); return; }
          if (key === 'm' || key === 'M') { toggleMute(); hud(); return; }
          if (key === 'c' || key === 'C') { if (hoverR >= 0 && hoverC >= 0) tryChord(hoverR, hoverC); }
        },
        step(dt) {
          fx.update(dt);
          if (over) { overT += dt; return; }
          if (startedAt) {
            elapsedSec = Math.floor((Date.now() - startedAt) / 1000);
            if (elapsedSec !== lastHudSecM) { lastHudSecM = elapsedSec; hud(); }
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          const numFont = S >= 36 ? 17 : 14;
          const icoFont = S >= 36 ? 18 : 14;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          const boomR = boomCell >= 0 ? Math.floor(boomCell / COLS) : -1;
          const boomC = boomCell >= 0 ? boomCell % COLS : -1;
          for (let r = 0; r < ROWS; r++) for (let q = 0; q < COLS; q++) {
            const k = r * COLS + q, x = OX + q * S, y = OY + r * S;
            let mineHidden = false;
            if (open[k] && mines.has(k) && over && !won && boomCell >= 0 && k !== boomCell) {
              const dist = Math.abs(boomR - r) + Math.abs(boomC - q);
              if (overT < dist * 0.06) mineHidden = true;
            }
            if (open[k] && !mineHidden) {
              c.fillStyle = (k === boomCell) ? '#fecaca' : P.grid; c.fillRect(x + 1, y + 1, S - 2, S - 2);
              if (mines.has(k)) {
                let scale = 1;
                if (over && !won && boomCell >= 0 && k !== boomCell) {
                  const dist = Math.abs(boomR - r) + Math.abs(boomC - q);
                  scale = 0.6 + 0.4 * Math.min(1, Math.max(0, (overT - dist * 0.06) / 0.25));
                }
                c.font = Math.round(icoFont * scale) + 'px system-ui'; c.textAlign = 'center'; c.fillText('💥', x + S / 2, y + S / 2 + 6);
              } else {
                const n = count(r, q);
                if (n) { c.fillStyle = NUMC[n] || P.ink; c.font = 'bold ' + numFont + 'px system-ui'; c.textAlign = 'center'; c.fillText(n, x + S / 2, y + S / 2 + 6); }
              }
            } else {
              c.fillStyle = P.muted; c.globalAlpha = 0.45; c.fillRect(x + 1, y + 1, S - 2, S - 2); c.globalAlpha = 1;
              if (!mineHidden && flags[k]) { c.font = icoFont + 'px system-ui'; c.textAlign = 'center'; c.fillText('🚩', x + S / 2, y + S / 2 + 6); }
              else if (!mineHidden && questions[k]) { c.font = icoFont + 'px system-ui'; c.textAlign = 'center'; c.fillText('❓', x + S / 2, y + S / 2 + 6); }
            }
            if (!over && hoverR === r && hoverC === q) {
              c.strokeStyle = P.accent; c.lineWidth = 2;
              c.strokeRect(x + 2, y + 2, S - 4, S - 4);
            }
            if (over && won) {
              const delay = (r + q) * 0.035;
              const pulse = Math.abs(overT - delay) < 0.22 ? (1 - Math.abs(overT - delay) / 0.22) : 0;
              if (pulse > 0) {
                c.save(); c.globalAlpha = pulse * 0.9;
                c.strokeStyle = '#f59e0b'; c.lineWidth = 3;
                c.strokeRect(x + 2, y + 2, S - 4, S - 4); c.restore();
              }
            }
          }
          fx.draw(c);
          const showOverlay = over && overT > (won ? 0.5 : 0.6);
          if (showOverlay) {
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
            v.canvas.removeEventListener('pointermove', onMove);
            v.canvas.removeEventListener('contextmenu', onCtx);
          }
        }
      };
    }
  });

  // ------------------------------ MEMORY ------------------------------
  ARCADE.register('memory', {
    name: 'Memory Match', icon: '🃏', desc: 'Grids 4×3 · 6×4 · 6×5 · 4 Peek · 5 Blitz',
    init(api) {
      const EMOJI = ['🚀', '🧬', '⚛️', '🔭', '🧪', '📐', '💡', '🌌', '🧲', '🛰️', '🛸', '🔬', '🧫', '💎', '🪐', '🦠'];
      const MODES = [
        { label: '4×3 · 6 pairs', cols: 4, rows: 3, par: 10 },
        { label: '6×4 · 12 pairs', cols: 6, rows: 4, par: 19 },
        { label: '6×5 · 15 pairs', cols: 6, rows: 5, par: 24 },
        { label: 'Peek 6×4 · 1s preview', cols: 6, rows: 4, par: 19, peek: true },
        { label: 'Blitz 6×4 · 60s', cols: 6, rows: 4, par: 19, blitz: true }
      ];
      const BEST_MOVES_KEY = 'anthocyan_memory_best_moves_v1';
      let modeIdx = 0;
      let COLS, ROWS, S, OX, OY, W, H, v;
      let deck, open, matched, moves, lock, over, score;
      let started, elapsed, lastHudSec;
      let streak, bestStreak, peekRemaining, timeLeft, blitzOut, stars;
      let gen = 0;
      const fx = makeFx();
      function dims() {
        const m = MODES[modeIdx];
        COLS = m.cols; ROWS = m.rows;
        S = COLS === 4 ? 86 : 72;
        OX = 24; OY = 24; W = COLS * S + 48; H = ROWS * S + 48;
      }
      function cohortKey() {
        const m = MODES[modeIdx];
        if (m.peek) return 'peek-6x4';
        if (m.blitz) return 'blitz-6x4';
        return COLS + 'x' + ROWS;
      }
      function loadBestMoves() {
        const val = loadJSON(BEST_MOVES_KEY, {});
        return (val && typeof val === 'object') ? val : {};
      }
      function bestMovesFor() {
        const val = loadBestMoves()[cohortKey()];
        return (typeof val === 'number' && val > 0) ? val : null;
      }
      function saveBestMoves() {
        const all = loadBestMoves();
        const k = cohortKey();
        const cur = all[k];
        if (typeof cur !== 'number' || moves < cur) { all[k] = moves; saveJSON(BEST_MOVES_KEY, all); }
      }
      function calcStars(mv) {
        const par = MODES[modeIdx].par;
        if (mv <= Math.ceil(par * 0.8)) return 3;
        if (mv <= Math.ceil(par * 1.3)) return 2;
        return 1;
      }
      function starsText(n) { return n >= 3 ? '★★★' : n === 2 ? '★★☆' : n === 1 ? '★☆☆' : '☆☆☆'; }
      function matchedPairs() { return Object.keys(matched).length / 2; }
      function reset() {
        gen++;
        const pairs = COLS * ROWS / 2;
        deck = [];
        EMOJI.slice(0, pairs).forEach((e, i) => { deck.push({ e: e, id: i }); deck.push({ e: e, id: i }); });
        for (let i = deck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const t = deck[i]; deck[i] = deck[j]; deck[j] = t;
        }
        open = []; matched = {}; moves = 0; lock = false; over = false; score = 0;
        started = false; elapsed = 0; lastHudSec = -1;
        streak = 0; bestStreak = 0; stars = 0; blitzOut = false;
        peekRemaining = MODES[modeIdx].peek ? 1 : 0;
        if (peekRemaining > 0) lock = true;
        timeLeft = MODES[modeIdx].blitz ? 60 : 0;
        fx.clear();
        hud();
        if (peekRemaining > 0) sfx('peek');
      }
      function hud() {
        const bm = bestMovesFor();
        const m = MODES[modeIdx];
        let extra = '<span>Mode <b>' + m.label + '</b></span>' +
          '<span>Moves <b>' + moves + '</b></span>';
        if (m.blitz) extra += '<span>⏱ <b>' + Math.max(0, Math.ceil(timeLeft)) + 's</b></span>';
        else extra += '<span>⏱ <b>' + Math.floor(elapsed) + 's</b></span>';
        if (streak >= 1) extra += '<span>🔥 Streak <b>×' + Math.min(5, streak) + '</b></span>';
        extra += '<span>Par <b>' + m.par + '</b></span>';
        extra += '<span>🏅 Best moves <b>' + (bm === null ? '—' : bm) + '</b></span>';
        extra += '<span class="opacity-70">1 · 2 · 3 grids · 4 Peek · 5 Blitz</span>';
        if (peekRemaining > 0) extra += '<span class="font-bold">👀 Peek ' + Math.max(0.1, peekRemaining).toFixed(1) + 's</span>';
        extra += '<span>' + (muted ? '🔇' : '🔊') + ' M</span>';
        if (over && blitzOut) extra += '<span class="font-bold">⏱ Time up! ' + matchedPairs() + '/' + (COLS * ROWS / 2) + ' pairs</span>';
        else if (over) extra += '<span class="font-bold">' + starsText(stars) + ' Solved!</span>';
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: extra }));
      }
      function cellAt(p) {
        const c = Math.floor((p.x - OX) / S), r = Math.floor((p.y - OY) / S);
        return (r >= 0 && r < ROWS && c >= 0 && c < COLS) ? r * COLS + c : null;
      }
      function cardCenter(i) {
        const r = Math.floor(i / COLS), q = i % COLS;
        return [OX + q * S + S / 2, OY + r * S + S / 2];
      }
      function flipCard(i) {
        if (over || lock || peekRemaining > 0) return false;
        if (i === null || i === undefined || matched[i] || open.includes(i)) return false;
        started = true;
        open.push(i);
        sfx('flip');
        const ctr0 = cardCenter(i);
        fx.burst(ctr0[0], ctr0[1], '#94a3b8', 5, 50);
        if (open.length === 2) {
          moves++;
          if (deck[open[0]].id === deck[open[1]].id) {
            matched[open[0]] = true; matched[open[1]] = true;
            streak++; if (streak > bestStreak) bestStreak = streak;
            const mult = Math.min(5, streak);
            score += 100 * mult;
            const a = cardCenter(open[0]), b = cardCenter(open[1]);
            fx.burst(a[0], a[1], '#f59e0b', 16, 110);
            fx.burst(b[0], b[1], '#2dd4bf', 16, 110);
            sfx('match', streak);
            open = [];
            if (Object.keys(matched).length === deck.length) {
              over = true;
              stars = calcStars(moves);
              score += Math.max(0, 800 - moves * 10);
              saveBestMoves();
              sfx('win');
              fx.burst(W / 2, H / 2, '#f59e0b', 30, 160);
            }
          } else {
            streak = 0;
            sfx('mismatch');
            lock = true;
            const g = gen;
            setTimeout(() => { if (g !== gen) return; open = []; lock = false; }, 650);
          }
          hud();
        }
        return true;
      }
      const onUp = (e) => {
        if (over || lock) return;
        const i = cellAt(api.pointerPos(e, v.canvas, W, H));
        if (i === null) return;
        flipCard(i);
      };
      function attachHook() {
        v.canvas.__ultraPack2 = {
          id: 'memory',
          state: () => ({
            modeIdx: modeIdx, label: MODES[modeIdx].label, cols: COLS, rows: ROWS,
            W: W, H: H, S: S, OX: OX, OY: OY, moves: moves, score: score,
            streak: streak, bestStreak: bestStreak, over: over, blitzOut: blitzOut,
            timeLeft: timeLeft, peekRemaining: peekRemaining,
            peek: !!MODES[modeIdx].peek, blitz: !!MODES[modeIdx].blitz,
            stars: stars, par: MODES[modeIdx].par, bestMoves: bestMovesFor(),
            cohort: cohortKey(), matchedCount: Object.keys(matched).length,
            deckIds: deck.map(d => d.id), muted: muted
          }),
          flip: (i) => flipCard(i),
          switchMode: (i) => switchMode(i)
        };
      }
      function bindCanvas() {
        dims();
        v = api.makeCanvas(W, H);
        v.canvas.addEventListener('pointerup', onUp);
        attachHook();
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
          if (key === '1' || key === '2' || key === '3' || key === '4' || key === '5') { switchMode(Number(key) - 1); return; }
          if (key === 'm' || key === 'M') { toggleMute(); hud(); return; }
        },
        step(dt) {
          fx.update(dt);
          if (peekRemaining > 0) {
            peekRemaining -= dt;
            if (peekRemaining <= 0) { peekRemaining = 0; lock = false; hud(); }
          }
          if (over || !started) return;
          if (MODES[modeIdx].blitz) {
            timeLeft -= dt;
            elapsed += dt;
            if (timeLeft <= 0) {
              timeLeft = 0; over = true; blitzOut = true;
              const pairs = COLS * ROWS / 2;
              stars = matchedPairs() >= pairs * 0.75 ? 2 : (matchedPairs() > 0 ? 1 : 0);
              sfx('lose');
              hud();
              return;
            }
            const sec = Math.ceil(timeLeft);
            if (sec !== lastHudSec) {
              lastHudSec = sec; hud();
              if (sec <= 5 && sec > 0) sfx('tick');
            }
            return;
          }
          elapsed += dt;
          const sec = Math.floor(elapsed);
          if (sec !== lastHudSec) { lastHudSec = sec; hud(); }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          const peeking = peekRemaining > 0;
          deck.forEach((card, i) => {
            const r = Math.floor(i / COLS), q = i % COLS;
            const x = OX + q * S, y = OY + r * S;
            const face = matched[i] || open.includes(i) || peeking;
            c.fillStyle = face ? P.panel : P.accent;
            c.globalAlpha = matched[i] ? 0.55 : 1;
            c.beginPath(); c.roundRect(x + 3, y + 3, S - 6, S - 6, 10); c.fill();
            c.globalAlpha = 1;
            if (matched[i]) {
              c.strokeStyle = '#f59e0b'; c.lineWidth = 2;
              c.beginPath(); c.roundRect(x + 3, y + 3, S - 6, S - 6, 10); c.stroke();
            }
            c.font = (S >= 80 ? 34 : 28) + 'px system-ui'; c.textAlign = 'center';
            c.fillText(face ? card.e : '?', x + S / 2, y + S / 2 + 12);
          });
          fx.draw(c);
          if (MODES[modeIdx].blitz && !over) {
            const bw = W - 48;
            c.fillStyle = P.grid; c.fillRect(24, 6, bw, 6);
            c.fillStyle = timeLeft < 10 ? '#ef4444' : '#14b8a6';
            c.fillRect(24, 6, bw * Math.max(0, timeLeft / 60), 6);
          }
          if (peeking) {
            const txt = '👀 Memorize! ' + Math.max(0.1, peekRemaining).toFixed(1) + 's';
            c.save();
            c.font = 'bold 15px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
            const tw2 = c.measureText(txt).width + 28;
            c.fillStyle = 'rgba(15,23,42,0.88)';
            c.beginPath(); c.roundRect(W / 2 - tw2 / 2, 2, tw2, 22, 11); c.fill();
            c.fillStyle = '#fff'; c.fillText(txt, W / 2, 14);
            c.restore();
          }
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.textAlign = 'center';
            c.font = 'bold 26px system-ui';
            if (blitzOut) {
              c.fillText('⏱ Time up! ' + matchedPairs() + '/' + (COLS * ROWS / 2) + ' pairs', W / 2, H / 2 - 10);
              c.font = 'bold 16px system-ui';
              c.fillText(starsText(stars) + ' · Par ' + MODES[modeIdx].par, W / 2, H / 2 + 22);
            } else {
              c.fillText('Solved in ' + moves + ' moves!', W / 2, H / 2 - 12);
              c.font = 'bold 18px system-ui';
              const bm = bestMovesFor();
              c.fillText(starsText(stars) + '  Par ' + MODES[modeIdx].par + '  Best moves ' + (bm === null ? moves : bm), W / 2, H / 2 + 20);
            }
          }
        },
        destroy() { if (v && v.canvas) v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });
})();
