/* Anthocyan AI arcade action pack: 12 games. Requires games_arcade.js. */
(function () {
  'use strict';
  if (typeof ARCADE === 'undefined') return;

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rnd(a, b) { return a + Math.random() * (b - a); }
  function irnd(a, b) { return Math.floor(rnd(a, b + 1)); }
  function dist(x1, y1, x2, y2) { return Math.hypot(x2 - x1, y2 - y1); }
  function norm(k) { if (k === ' ' || k === 'Spacebar') return ' '; return String(k).toLowerCase(); }
  function overlay(c, W, H, title, sub) {
    c.fillStyle = 'rgba(0,0,0,0.5)'; c.fillRect(0, 0, W, H);
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = 'bold 26px system-ui'; c.fillText(title, W / 2, H / 2 - 12);
    if (sub) { c.font = '14px system-ui'; c.fillText(sub, W / 2, H / 2 + 20); }
    c.textBaseline = 'alphabetic';
  }
  function burst(parts, x, y, color, n, sp) {
    for (let i = 0; i < (n || 10); i++) {
      const a = rnd(0, Math.PI * 2), s = rnd((sp || 120) * 0.3, sp || 120);
      parts.push({ x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, t: rnd(0.25, 0.6), life: 0.6, color: color, r: rnd(2, 4.5) });
    }
  }
  function drawParts(c, parts, dt) {
    for (let i = parts.length - 1; i >= 0; i--) {
      const p = parts[i]; p.t -= dt * 0; // t decremented in step
      p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.vx *= (1 - Math.min(1, 2 * dt));
      c.globalAlpha = clamp(p.t / p.life, 0, 1); c.fillStyle = p.color;
      c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); c.globalAlpha = 1;
    }
    for (let i = parts.length - 1; i >= 0; i--) { parts[i].t -= dt; if (parts[i].t <= 0) parts.splice(i, 1); }
  }
  function stars(count, W, H) {
    const a = [];
    for (let i = 0; i < count; i++) a.push({ x: rnd(0, W), y: rnd(0, H), s: rnd(0.6, 2) });
    return a;
  }

  // --------------------------- 1. STARSTRIKE ---------------------------
  ARCADE.register('starstrike', {
    name: 'Starstrike', icon: '🚀', desc: 'Twin-stick waves',
    init(api) {
      const W = 520, H = 380, v = api.makeCanvas(W, H), c = v.ctx;
      let player, bullets, ebullets, enemies, parts, bg, score, lives, wave, over, fireCd, invuln, waveDelay, keys, ptr, ptrFire;
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>Wave <b>' + wave + '</b></span><span>Hull ' + '♥'.repeat(Math.max(0, lives)) + '</span>' + (over ? '<span class="font-bold text-rose-500">Game over</span>' : '') }));
      }
      function spawnWave() {
        enemies = [];
        const n = 6 + wave * 2, cols = 6;
        for (let i = 0; i < n; i++) {
          enemies.push({ x: 50 + (i % cols) * 84 + rnd(-8, 8), y: -30 - Math.floor(i / cols) * 42, hp: (wave >= 3 && i % 5 === 0) ? 2 : 1, r: 16, ph: rnd(0, 6), shootT: rnd(1, 3), et: 0 });
        }
      }
      function reset() {
        player = { x: W / 2, y: H - 60, vx: 0, vy: 0, r: 11 };
        bullets = []; ebullets = []; enemies = []; parts = [];
        bg = stars(90, W, H);
        score = 0; lives = 3; wave = 1; over = false; fireCd = 0; invuln = 0; waveDelay = 0; keys = {};
        ptr = null; ptrFire = false;
        spawnWave(); hud();
      }
      reset();
      const onDown = (e) => { ptr = api.pointerPos(e, v.canvas, W, H); ptrFire = true; };
      const onMove = (e) => { if (ptrFire || e.buttons) ptr = api.pointerPos(e, v.canvas, W, H); };
      const onUp = () => { ptrFire = false; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      return {
        onKey(key, down) { keys[norm(key)] = down; },
        step(dt) {
          if (over) return;
          bg.forEach(s => { s.y += 46 * dt; if (s.y > H) { s.y = -2; s.x = rnd(0, W); } });
          drawPartsTick(dt);
          invuln -= dt; fireCd -= dt;
          const ACC = 1100;
          if (keys.arrowleft || keys.a) player.vx -= ACC * dt;
          if (keys.arrowright || keys.d) player.vx += ACC * dt;
          if (keys.arrowup || keys.w) player.vy -= ACC * dt;
          if (keys.arrowdown || keys.s) player.vy += ACC * dt;
          if (ptr && ptrFire) {
            const dx = ptr.x - player.x, dy = ptr.y - player.y, d = Math.hypot(dx, dy);
            if (d > 8) { player.vx += (dx / d) * ACC * 1.4 * dt; player.vy += (dy / d) * ACC * 1.4 * dt; }
          }
          const damp = Math.max(0, 1 - 6 * dt);
          player.vx *= damp; player.vy *= damp;
          player.x = clamp(player.x + player.vx * dt, 16, W - 16);
          player.y = clamp(player.y + player.vy * dt, 16, H - 16);
          if ((keys[' '] || ptrFire) && fireCd <= 0) {
            fireCd = 0.16;
            bullets.push({ x: player.x - 7, y: player.y - 10, vx: 0, vy: -540 });
            bullets.push({ x: player.x + 7, y: player.y - 10, vx: 0, vy: -540 });
          }
          for (let i = bullets.length - 1; i >= 0; i--) {
            const b = bullets[i]; b.x += b.vx * dt; b.y += b.vy * dt;
            if (b.y < -12) { bullets.splice(i, 1); continue; }
            for (let j = enemies.length - 1; j >= 0; j--) {
              const e = enemies[j];
              if (dist(b.x, b.y, e.x, e.y) < e.r + 4) {
                bullets.splice(i, 1); e.hp--;
                if (e.hp <= 0) { enemies.splice(j, 1); score += 50; burst(parts, e.x, e.y, '#fb7185', 12, 150); hud(); }
                break;
              }
            }
          }
          if (!enemies.length && !over) {
            waveDelay += dt;
            if (waveDelay > 1.1) { waveDelay = 0; wave++; score += wave * 25; spawnWave(); hud(); }
          } else waveDelay = 0;
          for (let i = enemies.length - 1; i >= 0; i--) {
            const e = enemies[i]; e.et += dt;
            e.y += (36 + wave * 4) * dt; e.x += Math.sin(e.et * 2 + e.ph) * 34 * dt;
            e.x = clamp(e.x, 22, W - 22);
            e.shootT -= dt;
            if (e.shootT <= 0 && e.y > 10 && e.y < H * 0.6) { e.shootT = rnd(1.4, 2.8); ebullets.push({ x: e.x, y: e.y + 14, vx: rnd(-25, 25), vy: 170 + wave * 8 }); }
            if (e.y > H + 30) { enemies.splice(i, 1); continue; }
            if (invuln <= 0 && dist(player.x, player.y, e.x, e.y) < e.r + player.r) {
              enemies.splice(i, 1); lives--; invuln = 1.4; burst(parts, player.x, player.y, '#fbbf24', 16, 180); hud();
              if (lives <= 0) { over = true; hud(); }
            }
          }
          for (let i = ebullets.length - 1; i >= 0; i--) {
            const b = ebullets[i]; b.x += b.vx * dt; b.y += b.vy * dt;
            if (b.y > H + 10 || b.x < -10 || b.x > W + 10) { ebullets.splice(i, 1); continue; }
            if (invuln <= 0 && dist(player.x, player.y, b.x, b.y) < player.r + 4) {
              ebullets.splice(i, 1); lives--; invuln = 1.4; burst(parts, player.x, player.y, '#f87171', 14, 170); hud();
              if (lives <= 0) { over = true; hud(); }
            }
          }
        },
        draw() {
          const P = api.themeInk();
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.muted;
          bg.forEach(s => c.fillRect(s.x, s.y, s.s, s.s * 2));
          c.textAlign = 'center'; c.textBaseline = 'middle';
          enemies.forEach(e => { c.font = '26px system-ui'; c.fillText(e.hp > 1 ? '🛸' : '👾', e.x, e.y); });
          c.fillStyle = P.amber;
          bullets.forEach(b => c.fillRect(b.x - 2, b.y - 7, 4, 12));
          c.fillStyle = P.rose;
          ebullets.forEach(b => { c.beginPath(); c.arc(b.x, b.y, 4, 0, 7); c.fill(); });
          drawParts(c, parts, 0);
          if (!(invuln > 0 && Math.floor(performance.now() / 110) % 2)) {
            c.save(); c.translate(player.x, player.y);
            c.fillStyle = P.accent;
            c.beginPath(); c.moveTo(0, -15); c.lineTo(11, 11); c.lineTo(0, 5); c.lineTo(-11, 11); c.closePath(); c.fill();
            c.restore();
          }
          c.textBaseline = 'alphabetic';
          if (over) overlay(c, W, H, 'Game over', 'Wave ' + wave + ' · Restart to fly again');
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
      function drawPartsTick(dt) { parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 200 * dt; p.t -= dt; }); parts = parts.filter(p => p.t > 0); }
    }
  });

  // --------------------------- 2. LANESIEGE ---------------------------
  ARCADE.register('lanesiege', {
    name: 'Lane Siege', icon: '🏰', desc: 'Hold 4 lanes',
    init(api) {
      const W = 540, H = 360, v = api.makeCanvas(W, H), c = v.ctx;
      const laneY = [58, 142, 226, 310];
      let lane, enemies, bullets, parts, texts, score, coins, baseHp, level, xp, elapsed, spawnT, fireCd, over, keys, ptrFire, laneCd;
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>Base <b>' + Math.max(0, baseHp) + '</b></span><span>Lv <b>' + level + '</b></span><span>🪙 ' + coins + '</span>' + (over ? '<span class="font-bold text-rose-500">Game over</span>' : '') }));
      }
      function reset() {
        lane = 1; enemies = []; bullets = []; parts = []; texts = [];
        score = 0; coins = 0; baseHp = 30; level = 1; xp = 0; elapsed = 0; spawnT = 0.6; fireCd = 0; over = false; keys = {}; ptrFire = false; laneCd = 0;
        hud();
      }
      reset();
      function spawnEnemy() {
        const r = Math.random(), ln = irnd(0, 3);
        let e;
        if (r < 0.14) e = { hp: 6, speed: 24, dmg: 3, r: 20, emoji: '🦖', pts: 30 };
        else if (r < 0.4) e = { hp: 1, speed: 74, dmg: 1, r: 13, emoji: '🦎', pts: 15 };
        else e = { hp: 2, speed: 40, dmg: 1, r: 16, emoji: '👽', pts: 10 };
        e.lane = ln; e.x = W + 30; e.maxHp = e.hp;
        enemies.push(e);
      }
      function gainXp(n) {
        xp += n;
        const need = 5 + level * 3;
        if (xp >= need) { xp -= need; level++; baseHp = Math.min(40, baseHp + 3); texts.push({ x: 90, y: laneY[lane] - 30, txt: 'LEVEL ' + level + ' ⬆', t: 1.4 }); }
      }
      const onDown = (e) => {
        const p = api.pointerPos(e, v.canvas, W, H);
        ptrFire = true;
        let best = 0, bd = 1e9;
        laneY.forEach((y, i) => { const d = Math.abs(y - p.y); if (d < bd) { bd = d; best = i; } });
        lane = best;
      };
      const onMove = (e) => {
        if (ptrFire) { const p = api.pointerPos(e, v.canvas, W, H); let best = lane, bd = 1e9; laneY.forEach((y, i) => { const d = Math.abs(y - p.y); if (d < bd) { bd = d; best = i; } }); lane = best; }
      };
      const onUp = () => { ptrFire = false; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      return {
        onKey(key, down) {
          const k = norm(key); keys[k] = down;
          if (down && !over) {
            if (k === 'arrowup' || k === 'w') lane = Math.max(0, lane - 1);
            else if (k === 'arrowdown' || k === 's') lane = Math.min(3, lane + 1);
            else if (k === 'e' && coins >= 15) { coins -= 15; baseHp = Math.min(40, baseHp + 6); hud(); }
          }
        },
        step(dt) {
          if (over) return;
          elapsed += dt; fireCd -= dt; laneCd -= dt;
          parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 220 * dt; p.t -= dt; });
          parts = parts.filter(p => p.t > 0);
          texts.forEach(t => { t.y -= 26 * dt; t.t -= dt; });
          texts = texts.filter(t => t.t > 0);
          spawnT -= dt;
          if (spawnT <= 0) { spawnT = Math.max(0.42, 1.25 - elapsed * 0.012); spawnEnemy(); if (elapsed > 45 && Math.random() < 0.4) spawnEnemy(); }
          const fireRate = Math.max(0.13, 0.3 - level * 0.012);
          if ((keys[' '] || ptrFire) && fireCd <= 0) {
            fireCd = fireRate;
            bullets.push({ lane: lane, x: 52, y: laneY[lane] });
            burst(parts, 54, laneY[lane], '#fbbf24', 2, 60);
          }
          for (let i = bullets.length - 1; i >= 0; i--) {
            const b = bullets[i]; b.x += 470 * dt;
            if (b.x > W + 12) { bullets.splice(i, 1); continue; }
            for (let j = enemies.length - 1; j >= 0; j--) {
              const e = enemies[j];
              if (e.lane === b.lane && Math.abs(b.x - e.x) < e.r + 8) {
                bullets.splice(i, 1);
                e.hp -= (level >= 6 ? 2 : 1);
                if (e.hp <= 0) {
                  enemies.splice(j, 1); score += e.pts; coins += e.pts >= 30 ? 3 : 1; gainXp(1);
                  burst(parts, e.x, laneY[e.lane], '#4ade80', 10, 140); hud();
                } else burst(parts, e.x, laneY[e.lane], '#fbbf24', 4, 100);
                break;
              }
            }
          }
          for (let i = enemies.length - 1; i >= 0; i--) {
            const e = enemies[i]; e.x -= e.speed * dt;
            if (e.x < 34) {
              baseHp -= e.dmg; enemies.splice(i, 1);
              burst(parts, 34, laneY[e.lane], '#f87171', 14, 160);
              texts.push({ x: 70, y: laneY[e.lane] - 24, txt: '-' + e.dmg + ' BASE', t: 1 });
              hud();
              if (baseHp <= 0) { over = true; hud(); }
              continue;
            }
          }
          if (Math.floor(elapsed) !== Math.floor(elapsed - dt)) hud();
        },
        draw() {
          const P = api.themeInk();
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          laneY.forEach((y, i) => {
            c.fillStyle = i === lane ? P.grid : P.bg; c.globalAlpha = i === lane ? 1 : 0.5;
            c.fillRect(6, y - 34, W - 12, 68); c.globalAlpha = 1;
            c.strokeStyle = P.line; c.beginPath(); c.moveTo(6, y + 34); c.lineTo(W - 6, y + 34); c.stroke();
          });
          c.fillStyle = P.ok; c.fillRect(0, 0, 10, H);
          c.font = '22px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
          c.fillText('🏰', 30, laneY[lane]);
          c.fillStyle = P.amber;
          bullets.forEach(b => c.fillRect(b.x - 6, laneY[b.lane] - 2, 12, 4));
          enemies.forEach(e => {
            const y = laneY[e.lane];
            c.font = (e.r * 1.5) + 'px system-ui';
            c.fillText(e.emoji, e.x, y);
            if (e.hp < e.maxHp) { c.fillStyle = P.bad; c.fillRect(e.x - 13, y - e.r - 8, 26 * clamp(e.hp / e.maxHp, 0, 1), 4); c.fillStyle = P.ink; }
          });
          parts.forEach(p => { c.globalAlpha = clamp(p.t / p.life, 0, 1); c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); c.globalAlpha = 1; });
          c.font = 'bold 13px system-ui'; c.fillStyle = P.accent;
          texts.forEach(t => c.fillText(t.txt, t.x, t.y));
          c.textBaseline = 'alphabetic';
          c.font = '11px system-ui'; c.fillStyle = P.muted; c.textAlign = 'left';
          c.fillText('↑↓ lane · SPACE fire · E repair (15🪙)', 12, H - 6);
          c.textAlign = 'center';
          if (over) overlay(c, W, H, 'Game over', 'Base fell · Score ' + score);
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // --------------------------- 3. VOIDRUNNER ---------------------------
  ARCADE.register('voidrunner', {
    name: 'Void Runner', icon: '🏃', desc: 'Jump · slide · grab coins',
    init(api) {
      const W = 560, H = 320, v = api.makeCanvas(W, H), c = v.ctx;
      const groundY = H - 48;
      let py, vy, grounded, obstacles, coinsArr, parts, score, coinN, distPx, elapsed, spawnIn, over, keys, slidePtr, runPh, jumpCut;
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>🪙 <b>' + coinN + '</b></span><span>Speed <b>' + Math.round(speed() * 0.12) + '</b></span>' + (over ? '<span class="font-bold text-rose-500">Game over</span>' : '') }));
      }
      function speed() { return Math.min(540, 235 + elapsed * 7); }
      function sliding() { return keys.arrowdown || keys.s || slidePtr; }
      function reset() {
        py = groundY; vy = 0; grounded = true; obstacles = []; coinsArr = []; parts = [];
        score = 0; coinN = 0; distPx = 0; elapsed = 0; spawnIn = 320; over = false; keys = {}; slidePtr = false; runPh = 0; jumpCut = false;
        hud();
      }
      reset();
      function tryJump() { if (grounded && !over) { vy = -800; grounded = false; jumpCut = false; } }
      function spawnObstacle() {
        const t = Math.random();
        const type = t < 0.45 ? 'block' : t < 0.72 ? 'barrier' : 'drone';
        const h = type === 'block' ? rnd(32, 50) : 0;
        obstacles.push({ x: W + 30, w: type === 'drone' ? 40 : rnd(22, 30), h: h, type: type });
        if (Math.random() < 0.55) {
          const n = irnd(3, 5), baseX = W + 190 + rnd(0, 90), arc = Math.random() < 0.5;
          for (let i = 0; i < n; i++) coinsArr.push({ x: baseX + i * 34, y: groundY - 52 - (arc ? Math.sin(i / (n - 1) * Math.PI) * 44 : 0) });
        }
      }
      const onDown = (e) => {
        const p = api.pointerPos(e, v.canvas, W, H);
        if (p.y < groundY - 36) tryJump(); else slidePtr = true;
      };
      const onUp = () => { slidePtr = false; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      return {
        onKey(key, down) {
          const k = norm(key); keys[k] = down;
          if (down && (k === ' ' || k === 'arrowup' || k === 'w')) tryJump();
          if (!down && (k === ' ' || k === 'arrowup' || k === 'w') && vy < -320 && !jumpCut) { vy = -320; jumpCut = true; }
        },
        step(dt) {
          if (over) return;
          elapsed += dt;
          const sp = speed();
          distPx += sp * dt;
          runPh += dt * sp * 0.055;
          if (!grounded) {
            vy += 1850 * dt; py += vy * dt;
            if (py >= groundY) { py = groundY; vy = 0; grounded = true; burst(parts, 70, groundY, '#94a3b8', 5, 60); }
          }
          spawnIn -= sp * dt;
          if (spawnIn <= 0) { spawnObstacle(); spawnIn = rnd(300, 520) + sp * 0.35; }
          const px = 70, pw = 30, ph = sliding() && grounded ? 17 : 32;
          const ptop = py - ph;
          for (let i = obstacles.length - 1; i >= 0; i--) {
            const o = obstacles[i]; o.x -= sp * dt;
            if (o.x + o.w < -20) { obstacles.splice(i, 1); continue; }
            let otop, obot;
            if (o.type === 'block') { obot = groundY; otop = groundY - o.h; }
            else if (o.type === 'barrier') { obot = groundY - 26; otop = groundY - 64; }
            else { obot = groundY - 36; otop = groundY - 64; }
            if (px + pw - 6 > o.x && px + 6 < o.x + o.w && py > otop && ptop < obot) {
              over = true; burst(parts, px + 15, py - 16, '#f87171', 18, 190); hud(); return;
            }
            if (o.type === 'block' && grounded && px + pw > o.x && px < o.x + o.w && py <= otop + 4) { grounded = true; }
          }
          for (let i = coinsArr.length - 1; i >= 0; i--) {
            const cn = coinsArr[i]; cn.x -= sp * dt;
            if (cn.x < -20) { coinsArr.splice(i, 1); continue; }
            if (dist(px + 15, py - ph / 2, cn.x, cn.y) < 26) { coinsArr.splice(i, 1); coinN++; score += 25; hud(); }
          }
          const ns = Math.floor(distPx / 50);
          if (ns !== score - coinN * 25) { score = ns + coinN * 25; }
          parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 300 * dt; p.t -= dt; });
          parts = parts.filter(p => p.t > 0);
          if (Math.floor(elapsed * 2) !== Math.floor((elapsed - dt) * 2)) hud();
        },
        draw() {
          const P = api.themeInk();
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.grid;
          for (let i = 0; i < 7; i++) { const mx = ((i * 130 - (distPx * 0.25) % 130) + W) % (W + 40) - 20; c.beginPath(); c.moveTo(mx, groundY); c.lineTo(mx + 42, groundY - 58 - (i % 3) * 16); c.lineTo(mx + 84, groundY); c.fill(); }
          c.fillStyle = P.faint; c.fillRect(0, groundY, W, 4);
          c.fillStyle = P.grid; c.fillRect(0, groundY + 4, W, H - groundY);
          c.font = '20px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle';
          coinsArr.forEach(cn => c.fillText('🪙', cn.x, cn.y));
          obstacles.forEach(o => {
            if (o.type === 'block') {
              c.fillStyle = P.rose; c.fillRect(o.x, groundY - o.h, o.w, o.h);
              c.fillStyle = '#fff'; c.font = 'bold 13px system-ui'; c.fillText('!', o.x + o.w / 2, groundY - o.h / 2);
            } else if (o.type === 'barrier') {
              c.fillStyle = P.amber; c.fillRect(o.x - 3, groundY - 64, o.w + 6, 14);
              c.fillRect(o.x - 3, groundY - 64, 5, 64); c.fillRect(o.x + o.w - 2, groundY - 64, 5, 64);
              c.font = '13px system-ui'; c.fillText('▼ slide', o.x + o.w / 2, groundY - 84);
            } else {
              c.font = '26px system-ui'; c.fillText('🛸', o.x + o.w / 2, groundY - 50);
            }
          });
          const slide = sliding() && grounded;
          const px = 70;
          c.save(); c.translate(px + 15, py);
          if (slide) {
            c.fillStyle = P.accent; c.fillRect(-19, -15, 38, 11);
            c.font = '19px system-ui'; c.fillText('🏃', 10, -14);
          } else {
            c.fillStyle = P.accent; c.fillRect(-9, -30, 18, 20);
            c.beginPath(); c.arc(0, -35, 7, 0, 7); c.fillStyle = P.ink; c.fill();
            c.strokeStyle = P.accent; c.lineWidth = 4; c.beginPath();
            const lp = grounded ? Math.sin(runPh) * 10 : 8;
            c.moveTo(-3, -12); c.lineTo(-3 + lp, 0); c.moveTo(4, -12); c.lineTo(4 - lp, 0); c.stroke();
          }
          c.restore();
          parts.forEach(p => { c.globalAlpha = clamp(p.t / p.life, 0, 1); c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); c.globalAlpha = 1; });
          c.textBaseline = 'alphabetic'; c.font = '11px system-ui'; c.fillStyle = P.muted; c.textAlign = 'left';
          c.fillText('SPACE/W jump · ↓/S slide · tap top jump, tap low slide', 10, H - 8);
          c.textAlign = 'center';
          if (over) overlay(c, W, H, 'Game over', 'Score ' + score + ' · Restart to run again');
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // --------------------------- 4. SLICEFRUIT ---------------------------
  ARCADE.register('slicefruit', {
    name: 'Fruit Slice', icon: '🍉', desc: 'Swipe to slice',
    init(api) {
      const W = 520, H = 380, v = api.makeCanvas(W, H), c = v.ctx;
      const FRUITS = ['🍎', '🍊', '🍉', '🍋', '🍓', '🍇', '🍑', '🍍'];
      let fruits, parts, trail, score, lives, streak, bestStreak, over, spawnT, elapsed, flashT, bladeDown, lastPt;
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>' + '♥'.repeat(Math.max(0, lives)) + '</span><span>🔥 <b>' + streak + '</b></span>' + (over ? '<span class="font-bold text-rose-500">Game over</span>' : '') }));
      }
      function reset() {
        fruits = []; parts = []; trail = [];
        score = 0; lives = 3; streak = 0; bestStreak = 0; over = false; spawnT = 0.3; elapsed = 0; flashT = 0; bladeDown = false; lastPt = null;
        hud();
      }
      reset();
      function launch() {
        const bomb = Math.random() < 0.12;
        fruits.push({
          x: rnd(70, W - 70), y: H + 24, vx: rnd(-60, 60), vy: rnd(-660, -540), r: bomb ? 17 : rnd(17, 23),
          emoji: bomb ? '💣' : FRUITS[irnd(0, FRUITS.length - 1)], bomb: bomb, sliced: false, rot: rnd(0, 6)
        });
      }
      function segDist(px, py, x1, y1, x2, y2) {
        const dx = x2 - x1, dy = y2 - y1, L2 = dx * dx + dy * dy;
        if (!L2) return dist(px, py, x1, y1);
        let t = ((px - x1) * dx + (py - y1) * dy) / L2; t = clamp(t, 0, 1);
        return dist(px, py, x1 + t * dx, y1 + t * dy);
      }
      function trySlice(a, b) {
        if (over || !a || !b) return;
        for (let i = fruits.length - 1; i >= 0; i--) {
          const f = fruits[i];
          if (f.sliced) continue;
          if (segDist(f.x, f.y, a.x, a.y, b.x, b.y) < f.r + 7) {
            f.sliced = true; fruits.splice(i, 1);
            if (f.bomb) {
              streak = 0; score = Math.max(0, score - 50); flashT = 0.5;
              burst(parts, f.x, f.y, '#f87171', 20, 210);
              hud();
            } else {
              streak++; bestStreak = Math.max(bestStreak, streak);
              score += 10 + streak * 2;
              burst(parts, f.x, f.y, '#4ade80', 12, 150);
              parts.push({ x: f.x, y: f.y, vx: -70, vy: -40, t: 0.7, life: 0.7, color: '#fda4af', r: 6, emoji: f.emoji });
              hud();
            }
          }
        }
      }
      const onDown = (e) => {
        const p = api.pointerPos(e, v.canvas, W, H);
        bladeDown = true; trail = [p]; lastPt = p;
      };
      const onMove = (e) => {
        if (!bladeDown) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        if (lastPt) trySlice(lastPt, p);
        lastPt = p;
        trail.push(p);
        if (trail.length > 14) trail.shift();
      };
      const onUp = () => { bladeDown = false; trail = []; lastPt = null; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      return {
        onKey(key, down) { if (down && norm(key) === ' ' && !over) launch(); },
        step(dt) {
          if (flashT > 0) flashT -= dt;
          parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 320 * dt; p.t -= dt; });
          parts = parts.filter(p => p.t > 0);
          if (over) return;
          elapsed += dt;
          spawnT -= dt;
          if (spawnT <= 0) { spawnT = Math.max(0.34, 0.85 - elapsed * 0.006); launch(); if (Math.random() < 0.3 + elapsed * 0.001) launch(); }
          if (bladeDown && lastPt) {
            for (let i = fruits.length - 1; i >= 0; i--) {
              const f = fruits[i];
              if (!f.sliced && dist(f.x, f.y, lastPt.x, lastPt.y) < f.r + 6) { trySlice(lastPt, lastPt); break; }
            }
          }
          for (let i = fruits.length - 1; i >= 0; i--) {
            const f = fruits[i];
            f.vy += 720 * dt; f.x += f.vx * dt; f.y += f.vy * dt; f.rot += dt * 2;
            if (f.y > H + 36 && f.vy > 0) {
              fruits.splice(i, 1);
              if (!f.bomb) {
                lives--; streak = 0; hud();
                if (lives <= 0) { over = true; hud(); }
              }
            }
          }
        },
        draw() {
          const P = api.themeInk();
          c.fillStyle = flashT > 0 ? '#7f1d1d' : P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.grid;
          for (let x = 0; x < W; x += 44) c.fillRect(x, 0, 1, H);
          c.textAlign = 'center'; c.textBaseline = 'middle';
          fruits.forEach(f => {
            c.save(); c.translate(f.x, f.y); c.rotate(Math.sin(f.rot) * 0.3);
            c.font = (f.r * 1.8) + 'px system-ui'; c.fillText(f.emoji, 0, 0); c.restore();
          });
          parts.forEach(p => {
            c.globalAlpha = clamp(p.t / p.life, 0, 1);
            if (p.emoji) { c.font = '22px system-ui'; c.fillText(p.emoji, p.x, p.y); }
            else { c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); }
            c.globalAlpha = 1;
          });
          if (trail.length > 1) {
            c.strokeStyle = '#fff'; c.lineCap = 'round';
            for (let i = 1; i < trail.length; i++) {
              c.lineWidth = 1 + i * 0.45; c.globalAlpha = i / trail.length;
              c.beginPath(); c.moveTo(trail[i - 1].x, trail[i - 1].y); c.lineTo(trail[i].x, trail[i].y); c.stroke();
            }
            c.globalAlpha = 1;
          }
          c.textBaseline = 'alphabetic'; c.font = '11px system-ui'; c.fillStyle = P.muted;
          c.fillText('Swipe through fruit · avoid 💣 · SPACE toss · best streak ' + bestStreak, 10, H - 8);
          c.textAlign = 'center';
          if (over) overlay(c, W, H, 'Game over', 'Score ' + score + ' · Restart to slice again');
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // --------------------------- 5. INVADERSWAVE ---------------------------
  ARCADE.register('invaderswave', {
    name: 'Invaders Wave', icon: '👾', desc: 'Formation defense',
    init(api) {
      const W = 520, H = 400, v = api.makeCanvas(W, H), c = v.ctx;
      const COLS = 8, ROWS = 5;
      let px, aliens, bullets, ebullets, bunkers, parts, bg, score, lives, wave, over, won, keys, fireCd, eFireT, invuln, fx, fy, fdir, ptrX, ptrFire;
      const ROWPTS = [30, 30, 20, 20, 10];
      const ROWEMO = ['👾', '👾', '🤖', '👽', '🦑'];
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>Wave <b>' + wave + '</b></span><span>' + '♥'.repeat(Math.max(0, lives)) + '</span>' + (over ? '<span class="font-bold text-rose-500">' + (won ? 'You win!' : 'Game over') + '</span>' : '') }));
      }
      function makeFormation() {
        aliens = [];
        for (let r = 0; r < ROWS; r++) for (let col = 0; col < COLS; col++) aliens.push({ r: r, col: col, alive: true });
        fx = 0; fy = Math.min(90, 26 + (wave - 1) * 10); fdir = 1;
      }
      function makeBunkers() {
        bunkers = [];
        for (let i = 0; i < 4; i++) bunkers.push({ x: 42 + i * 122, y: H - 96, w: 58, h: 22, hp: 18 });
      }
      function reset() {
        px = W / 2; bullets = []; ebullets = []; parts = []; bg = stars(70, W, H);
        score = 0; lives = 3; wave = 1; over = false; won = false; keys = {}; fireCd = 0; eFireT = 1; invuln = 0; ptrX = null; ptrFire = false;
        makeFormation(); makeBunkers(); hud();
      }
      reset();
      function alienXY(a) { return { x: 58 + a.col * 52 + fx, y: 44 + a.r * 36 + fy }; }
      function hitBunkers(bx, by, up) {
        for (const bk of bunkers) {
          if (bx > bk.x && bx < bk.x + bk.w && by > bk.y && by < bk.y + bk.h && bk.hp > 0) { bk.hp--; return true; }
        }
        return false;
      }
      const onDown = (e) => { const p = api.pointerPos(e, v.canvas, W, H); ptrX = p.x; ptrFire = true; };
      const onMove = (e) => { if (ptrFire) ptrX = api.pointerPos(e, v.canvas, W, H).x; };
      const onUp = () => { ptrFire = false; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      return {
        onKey(key, down) { keys[norm(key)] = down; },
        step(dt) {
          if (over) return;
          bg.forEach(s => { s.y += 22 * dt; if (s.y > H) { s.y = -2; s.x = rnd(0, W); } });
          parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 200 * dt; p.t -= dt; });
          parts = parts.filter(p => p.t > 0);
          fireCd -= dt; invuln -= dt;
          const SPD = 310;
          if (keys.arrowleft || keys.a) px -= SPD * dt;
          if (keys.arrowright || keys.d) px += SPD * dt;
          if (ptrX !== null && ptrFire) px += clamp(ptrX - px, -SPD * 1.6 * dt, SPD * 1.6 * dt);
          px = clamp(px, 20, W - 20);
          if ((keys[' '] || ptrFire) && fireCd <= 0) {
            fireCd = 0.3;
            bullets.push({ x: px - 6, y: H - 44 });
            if (wave >= 3) bullets.push({ x: px + 6, y: H - 44 });
          }
          const aliveN = aliens.filter(a => a.alive).length;
          const fSpeed = 34 + (wave - 1) * 9 + (ROWS * COLS - aliveN) * 1.6;
          fx += fdir * fSpeed * dt;
          let minX = 1e9, maxX = -1e9, maxY = -1e9;
          aliens.forEach(a => { if (a.alive) { const p = alienXY(a); minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x); maxY = Math.max(maxY, p.y); } });
          if (maxX > W - 30 || minX < 30) { fdir *= -1; fy += 15; fx += fdir * 6; }
          if (maxY > H - 84) { over = true; hud(); return; }
          eFireT -= dt;
          if (eFireT <= 0 && aliveN) {
            eFireT = Math.max(0.35, rnd(0.5, 1.1) - wave * 0.05);
            const alive = aliens.filter(a => a.alive);
            const shooter = alive[irnd(0, alive.length - 1)];
            const p = alienXY(shooter);
            ebullets.push({ x: p.x, y: p.y + 16 });
          }
          for (let i = bullets.length - 1; i >= 0; i--) {
            const b = bullets[i]; b.y -= 440 * dt;
            if (b.y < 8) { bullets.splice(i, 1); continue; }
            if (hitBunkers(b.x, b.y, true)) { bullets.splice(i, 1); burst(parts, b.x, b.y, '#4ade80', 3, 70); continue; }
            for (const a of aliens) {
              if (!a.alive) continue;
              const p = alienXY(a);
              if (Math.abs(b.x - p.x) < 19 && Math.abs(b.y - p.y) < 16) {
                a.alive = false; bullets.splice(i, 1); score += ROWPTS[a.r];
                burst(parts, p.x, p.y, '#a78bfa', 12, 150); hud();
                if (!aliens.some(x => x.alive)) {
                  wave++; score += wave * 100; makeFormation(); makeBunkers(); ebullets = []; bullets = []; hud();
                }
                break;
              }
            }
          }
          for (let i = ebullets.length - 1; i >= 0; i--) {
            const b = ebullets[i]; b.y += (165 + wave * 11) * dt;
            if (b.y > H - 6) { ebullets.splice(i, 1); continue; }
            if (hitBunkers(b.x, b.y, false)) { ebullets.splice(i, 1); burst(parts, b.x, b.y, '#4ade80', 3, 70); continue; }
            if (invuln <= 0 && Math.abs(b.x - px) < 17 && b.y > H - 48 && b.y < H - 18) {
              ebullets.splice(i, 1); lives--; invuln = 1.5; burst(parts, px, H - 32, '#f87171', 14, 170); hud();
              if (lives <= 0) { over = true; hud(); return; }
            }
          }
        },
        draw() {
          const P = api.themeInk();
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.muted; bg.forEach(s => c.fillRect(s.x, s.y, s.s, s.s * 2));
          bunkers.forEach(bk => {
            if (bk.hp <= 0) return;
            const seg = Math.ceil(bk.w / 6);
            for (let i = 0; i < 6; i++) {
              if (bk.hp > i * 3) { c.fillStyle = document.documentElement.classList.contains('dark') ? '#22c55e' : '#16a34a'; c.fillRect(bk.x + i * seg + 1, bk.y + (i % 2) * 4, seg - 2, bk.h - (i % 2) * 4); }
            }
          });
          c.textAlign = 'center'; c.textBaseline = 'middle';
          aliens.forEach(a => {
            if (!a.alive) return;
            const p = alienXY(a);
            c.font = '27px system-ui'; c.fillText(ROWEMO[a.r], p.x, p.y);
          });
          c.fillStyle = P.amber;
          bullets.forEach(b => c.fillRect(b.x - 2, b.y - 8, 4, 12));
          c.fillStyle = P.rose;
          ebullets.forEach(b => { c.beginPath(); c.arc(b.x, b.y, 4, 0, 7); c.fill(); });
          parts.forEach(p => { c.globalAlpha = clamp(p.t / p.life, 0, 1); c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); c.globalAlpha = 1; });
          if (!(invuln > 0 && Math.floor(performance.now() / 110) % 2)) {
            c.fillStyle = P.accent; c.fillRect(px - 15, H - 34, 30, 12); c.fillRect(px - 3, H - 46, 6, 14);
          }
          c.textBaseline = 'alphabetic';
          if (over) overlay(c, W, H, won ? 'You win!' : 'Game over', 'Wave ' + wave + ' · Score ' + score);
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // --------------------------- 6. DUNGEONLITE ---------------------------
  ARCADE.register('dungeonlite', {
    name: 'Dungeon Lite', icon: '🏯', desc: 'Key · exit · 3 floors',
    init(api) {
      const TILE = 34, COLS = 16, ROWS = 12, W = COLS * TILE, H = ROWS * TILE;
      const v = api.makeCanvas(W, H), c = v.ctx;
      const MAPS = [
        ['################', '#P....#......K.#', '#.....#..##....#', '#..G..#..##..X.#', '###.#####......#', '#.......####.###', '#..##........#.#', '#..##..H....##.#', '#.....####.....#', '#.G..X....G..E.#', '#..............#', '################'],
        ['################', '#P...#......G..#', '#..#.#..##.....#', '#..#...##..K...#', '#..####..##....#', '#......##..##..#', '#..G.......##..#', '#..##..H...X...#', '#..##..####....#', '#..X....G....E.#', '#....G.........#', '################'],
        ['################', '#P..##....K....#', '#...##..##.....#', '#G..##..##..G..#', '#....X.....##..#', '####.#######.#.#', '#.....H....#...#', '#..##.....#..X.#', '#..##..G..#....#', '#.....##.....E.#', '#..G.......G...#', '################']
      ];
      let grid, player, enemies, pickups, floor, score, hp, hasKey, over, won, keys, swingCd, swingT, invuln, parts, msgT;
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>Floor <b>' + floor + '/3</b></span><span>' + '♥'.repeat(Math.max(0, hp)) + '</span><span>' + (hasKey ? '🔑' : '🔒') + '</span>' + (over ? '<span class="font-bold">' + (won ? 'Escape!' : 'Game over') + '</span>' : '') }));
      }
      function solidAt(tx, ty) {
        if (tx < 0 || ty < 0 || tx >= COLS || ty >= ROWS) return true;
        return grid[ty][tx] === '#';
      }
      function boxCollides(nx, ny, half) {
        const x0 = Math.floor((nx - half) / TILE), x1 = Math.floor((nx + half) / TILE);
        const y0 = Math.floor((ny - half) / TILE), y1 = Math.floor((ny + half) / TILE);
        for (let ty = y0; ty <= y1; ty++) for (let tx = x0; tx <= x1; tx++) if (solidAt(tx, ty)) return true;
        return false;
      }
      function loadFloor(f) {
        grid = MAPS[f - 1].map(r => r.padEnd(COLS, '#').slice(0, COLS).split(''));
        enemies = []; pickups = []; parts = [];
        let start = { x: 60, y: 60 };
        grid.forEach((row, ty) => row.forEach((ch, tx) => {
          const cx = tx * TILE + TILE / 2, cy = ty * TILE + TILE / 2;
          if (ch === 'P') { start = { x: cx, y: cy }; grid[ty][tx] = '.'; }
          else if (ch === 'K') { pickups.push({ x: cx, y: cy, type: 'key', emoji: '🔑' }); grid[ty][tx] = '.'; }
          else if (ch === 'H') { pickups.push({ x: cx, y: cy, type: 'heart', emoji: '❤️' }); grid[ty][tx] = '.'; }
          else if (ch === 'G') { pickups.push({ x: cx, y: cy, type: 'gem', emoji: '💎' }); grid[ty][tx] = '.'; }
          else if (ch === 'X') { enemies.push({ x: cx, y: cy, hp: 2, speed: 62 + f * 9, hitT: 0, wt: rnd(0, 2), wdx: 0, wdy: 0 }); grid[ty][tx] = '.'; }
          else if (ch === 'E') { pickups.push({ x: cx, y: cy, type: 'exit', emoji: '🪜' }); grid[ty][tx] = '.'; }
        }));
        player = { x: start.x, y: start.y, r: 12, fx: 1, fy: 0 };
        hasKey = false; swingCd = 0; swingT = 0; invuln = 0; msgT = 0;
      }
      function reset() { floor = 1; score = 0; hp = 5; over = false; won = false; keys = {}; loadFloor(1); hud(); }
      reset();
      function attack() {
        if (over || swingCd > 0) return;
        swingCd = 0.34; swingT = 0.18;
        enemies.forEach(e => {
          const dx = e.x - player.x, dy = e.y - player.y, d = Math.hypot(dx, dy);
          if (d < 50 && (dx * player.fx + dy * player.fy) / Math.max(1, d) > 0.1) {
            e.hp -= 2; burst(parts, e.x, e.y, '#fb7185', 8, 130);
            if (e.hp <= 0) { score += 50; burst(parts, e.x, e.y, '#fbbf24', 14, 170); }
          }
        });
        enemies = enemies.filter(e => e.hp > 0);
        hud();
      }
      let ptrPt = null, ptrDown = false;
      const onDown = (e) => { ptrPt = api.pointerPos(e, v.canvas, W, H); ptrDown = true; attack(); };
      const onMove = (e) => { if (ptrDown) ptrPt = api.pointerPos(e, v.canvas, W, H); };
      const onUp = () => { ptrDown = false; ptrPt = null; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      return {
        onKey(key, down) {
          keys[norm(key)] = down;
          if (down && (norm(key) === ' ' || norm(key) === 'j')) attack();
        },
        step(dt) {
          if (over) return;
          swingCd -= dt; swingT -= dt; invuln -= dt; msgT -= dt;
          parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 180 * dt; p.t -= dt; });
          parts = parts.filter(p => p.t > 0);
          let mx = 0, my = 0;
          if (keys.arrowleft || keys.a) mx -= 1;
          if (keys.arrowright || keys.d) mx += 1;
          if (keys.arrowup || keys.w) my -= 1;
          if (keys.arrowdown || keys.s) my += 1;
          if (!mx && !my && ptrDown && ptrPt) {
            const dx = ptrPt.x - player.x, dy = ptrPt.y - player.y;
            if (Math.hypot(dx, dy) > 16) { mx = dx; my = dy; }
          }
          const ml = Math.hypot(mx, my);
          if (ml > 0) {
            const sp = 172;
            const vx = mx / ml * sp * dt, vy = my / ml * sp * dt;
            if (!boxCollides(player.x + vx, player.y, player.r)) player.x += vx;
            if (!boxCollides(player.x, player.y + vy, player.r)) player.y += vy;
            if (Math.abs(mx) > Math.abs(my)) { player.fx = mx > 0 ? 1 : -1; player.fy = 0; }
            else { player.fy = my > 0 ? 1 : -1; player.fx = 0; }
          }
          if (keys[' ']) attack();
          enemies.forEach(e => {
            e.hitT -= dt; e.wt -= dt;
            const dx = player.x - e.x, dy = player.y - e.y, d = Math.hypot(dx, dy);
            let vx = 0, vy = 0;
            if (d < 190 && d > 20) { vx = dx / d * e.speed; vy = dy / d * e.speed; }
            else {
              if (e.wt <= 0) { e.wt = rnd(0.8, 2); const a = rnd(0, 6.28); e.wdx = Math.cos(a); e.wdy = Math.sin(a); }
              vx = e.wdx * e.speed * 0.45; vy = e.wdy * e.speed * 0.45;
            }
            if (!boxCollides(e.x + vx * dt, e.y, 12)) e.x += vx * dt;
            if (!boxCollides(e.x, e.y + vy * dt, 12)) e.y += vy * dt;
            if (invuln <= 0 && dist(player.x, player.y, e.x, e.y) < 26) {
              hp--; invuln = 1; burst(parts, player.x, player.y, '#f87171', 10, 140); hud();
              if (hp <= 0) { over = true; hud(); }
            }
          });
          for (let i = pickups.length - 1; i >= 0; i--) {
            const pk = pickups[i];
            if (dist(player.x, player.y, pk.x, pk.y) < 26) {
              if (pk.type === 'key') { hasKey = true; score += 100; pickups.splice(i, 1); hud(); }
              else if (pk.type === 'gem') { score += 25; pickups.splice(i, 1); hud(); }
              else if (pk.type === 'heart') { if (hp < 5) { hp++; pickups.splice(i, 1); hud(); } }
              else if (pk.type === 'exit') {
                if (hasKey) {
                  score += 200 + floor * 100;
                  if (floor >= 3) { over = true; won = true; hud(); return; }
                  floor++; hp = Math.min(5, hp + 1); loadFloor(floor); hud(); return;
                } else msgT = 1.2;
              }
            }
          }
        },
        draw() {
          const P = api.themeInk();
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          for (let ty = 0; ty < ROWS; ty++) for (let tx = 0; tx < COLS; tx++) {
            const x = tx * TILE, y = ty * TILE;
            if (grid[ty][tx] === '#') { c.fillStyle = P.panel; c.fillRect(x, y, TILE, TILE); c.strokeStyle = P.line; c.strokeRect(x + 0.5, y + 0.5, TILE - 1, TILE - 1); }
            else if ((tx + ty) % 2 === 0) { c.fillStyle = P.grid; c.globalAlpha = 0.45; c.fillRect(x, y, TILE, TILE); c.globalAlpha = 1; }
          }
          c.textAlign = 'center'; c.textBaseline = 'middle';
          pickups.forEach(pk => {
            const bob = Math.sin(performance.now() / 300 + pk.x) * 2;
            if (pk.type === 'exit') {
              c.font = '26px system-ui';
              c.globalAlpha = hasKey ? 1 : 0.45;
              c.fillText(hasKey ? '🪜' : '🔒', pk.x, pk.y + bob);
              c.globalAlpha = 1;
            } else { c.font = '21px system-ui'; c.fillText(pk.emoji, pk.x, pk.y + bob); }
          });
          enemies.forEach(e => { c.font = '25px system-ui'; c.fillText(floor >= 3 ? '👹' : '👺', e.x, e.y); });
          if (swingT > 0) {
            c.strokeStyle = '#fff'; c.lineWidth = 4; c.beginPath();
            const ang = Math.atan2(player.fy, player.fx);
            c.arc(player.x, player.y, 34, ang - 0.9, ang + 0.9); c.stroke();
          }
          if (!(invuln > 0 && Math.floor(performance.now() / 110) % 2)) {
            c.font = '26px system-ui'; c.fillText('🧙', player.x, player.y);
          }
          parts.forEach(p => { c.globalAlpha = clamp(p.t / p.life, 0, 1); c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); c.globalAlpha = 1; });
          c.textBaseline = 'alphabetic';
          if (msgT > 0 && !over) { c.font = 'bold 14px system-ui'; c.fillStyle = P.amber; c.fillText('Locked — find the 🔑', W / 2, 26); }
          if (over) overlay(c, W, H, won ? 'You escaped!' : 'Game over', 'Floor ' + floor + ' · Score ' + score);
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // --------------------------- 7. SURVIVORARENA ---------------------------
  ARCADE.register('survivorarena', {
    name: 'Survivor Arena', icon: '🧟', desc: 'Move only · swarm grows',
    init(api) {
      const W = 520, H = 380, v = api.makeCanvas(W, H), c = v.ctx;
      let player, enemies, gems, parts, rings, score, hp, elapsed, spawnT, over, keys, ptrPt, ptrDown, level, xp, gemN, killN, dmgAcc;
      function hud() {
        const mm = String(Math.floor(elapsed / 60)).padStart(2, '0'), ss = String(Math.floor(elapsed % 60)).padStart(2, '0');
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>⏱ <b>' + mm + ':' + ss + '</b></span><span>Lv <b>' + level + '</b></span><span>💎 ' + gemN + '</span><span>HP <b>' + Math.max(0, Math.ceil(hp)) + '</b></span>' + (over ? '<span class="font-bold text-rose-500">Game over</span>' : '') }));
      }
      function reset() {
        player = { x: W / 2, y: H / 2, r: 13 };
        enemies = []; gems = []; parts = []; rings = [];
        score = 0; hp = 100; elapsed = 0; spawnT = 0.5; over = false; keys = {}; ptrPt = null; ptrDown = false;
        level = 1; xp = 0; gemN = 0; killN = 0; dmgAcc = 0;
        hud();
      }
      reset();
      function spawnEnemy() {
        const side = irnd(0, 3);
        let x, y;
        if (side === 0) { x = rnd(20, W - 20); y = 20; }
        else if (side === 1) { x = rnd(20, W - 20); y = H - 20; }
        else if (side === 2) { x = 20; y = rnd(20, H - 20); }
        else { x = W - 20; y = rnd(20, H - 20); }
        const r = Math.random();
        let e;
        if (r < 0.15) e = { hp: 30, speed: 38, r: 20, emoji: '🦖', dmg: 12 };
        else if (r < 0.45) e = { hp: 5, speed: 96, r: 11, emoji: '🦎', dmg: 5 };
        else e = { hp: 10, speed: 62, r: 14, emoji: '🧟', dmg: 7 };
        e.x = x; e.y = y; e.maxHp = e.hp;
        enemies.push(e);
      }
      const onDown = (e) => { ptrPt = api.pointerPos(e, v.canvas, W, H); ptrDown = true; };
      const onMove = (e) => { if (ptrDown) ptrPt = api.pointerPos(e, v.canvas, W, H); };
      const onUp = () => { ptrDown = false; ptrPt = null; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      return {
        onKey(key, down) { keys[norm(key)] = down; },
        step(dt) {
          if (over) return;
          elapsed += dt;
          parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 160 * dt; p.t -= dt; });
          parts = parts.filter(p => p.t > 0);
          rings.forEach(rg => { rg.r += 260 * dt; rg.t -= dt; });
          rings = rings.filter(rg => rg.t > 0);
          let mx = 0, my = 0;
          if (keys.arrowleft || keys.a) mx -= 1;
          if (keys.arrowright || keys.d) mx += 1;
          if (keys.arrowup || keys.w) my -= 1;
          if (keys.arrowdown || keys.s) my += 1;
          if (!mx && !my && ptrDown && ptrPt) { mx = ptrPt.x - player.x; my = ptrPt.y - player.y; }
          const ml = Math.hypot(mx, my);
          if (ml > 0.01) {
            const sp = 215, d = Math.max(ml, 1);
            player.x = clamp(player.x + mx / d * sp * dt, 22, W - 22);
            player.y = clamp(player.y + my / d * sp * dt, 22, H - 22);
          }
          spawnT -= dt;
          if (spawnT <= 0 && enemies.length < 80) { spawnT = Math.max(0.3, 1.05 - elapsed * 0.008); spawnEnemy(); }
          const auraR = 56;
          let touching = false;
          for (let i = enemies.length - 1; i >= 0; i--) {
            const e = enemies[i];
            const dx = player.x - e.x, dy = player.y - e.y, d = Math.max(1, Math.hypot(dx, dy));
            const spd = e.speed + Math.min(38, elapsed * 0.35);
            e.x += dx / d * spd * dt; e.y += dy / d * spd * dt;
            if (d < auraR + e.r) e.hp -= 16 * dt;
            if (d < e.r + player.r - 2) touching = true;
            if (e.hp <= 0) {
              enemies.splice(i, 1); killN++; score += 15;
              gems.push({ x: e.x, y: e.y, vx: 0, vy: 0 });
              burst(parts, e.x, e.y, '#4ade80', 9, 130);
            }
          }
          if (touching) { dmgAcc += dt; if (dmgAcc >= 0.45) { dmgAcc = 0; hp -= 7; burst(parts, player.x, player.y, '#f87171', 6, 110); hud(); if (hp <= 0) { over = true; hud(); return; } } }
          else dmgAcc = Math.max(0, dmgAcc - dt);
          for (let i = gems.length - 1; i >= 0; i--) {
            const g = gems[i];
            const d = dist(player.x, player.y, g.x, g.y);
            if (d < 100 && d > 1) { g.x += (player.x - g.x) / d * 290 * dt; g.y += (player.y - g.y) / d * 290 * dt; }
            if (d < 24) {
              gems.splice(i, 1); gemN++; xp++; score += 15;
              const need = 5 + level * 4;
              if (xp >= need) {
                xp -= need; level++; hp = Math.min(100, hp + 10);
                rings.push({ x: player.x, y: player.y, r: 30, t: 0.5 });
                enemies.forEach(e => { if (dist(player.x, player.y, e.x, e.y) < 130) e.hp -= 45; });
                burst(parts, player.x, player.y, '#fbbf24', 20, 220);
                hud();
              }
            }
          }
          score = Math.max(score, Math.floor(elapsed) * 10 + killN * 15 + gemN * 15);
          if (Math.floor(elapsed * 2) !== Math.floor((elapsed - dt) * 2)) hud();
        },
        draw() {
          const P = api.themeInk();
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.strokeStyle = P.line; c.lineWidth = 2; c.strokeRect(12, 12, W - 24, H - 24);
          c.strokeStyle = P.grid;
          for (let x = 52; x < W - 20; x += 44) for (let y = 52; y < H - 20; y += 44) { c.beginPath(); c.arc(x, y, 2, 0, 7); c.stroke(); }
          c.strokeStyle = P.accent; c.globalAlpha = 0.5; c.setLineDash([6, 6]);
          c.beginPath(); c.arc(player.x, player.y, 56, 0, 7); c.stroke();
          c.setLineDash([]); c.globalAlpha = 1;
          rings.forEach(rg => { c.globalAlpha = clamp(rg.t * 2, 0, 1); c.strokeStyle = P.amber; c.lineWidth = 3; c.beginPath(); c.arc(rg.x, rg.y, rg.r, 0, 7); c.stroke(); c.globalAlpha = 1; });
          c.textAlign = 'center'; c.textBaseline = 'middle';
          gems.forEach(g => { c.font = '15px system-ui'; c.fillText('💎', g.x, g.y); });
          enemies.forEach(e => {
            c.font = (e.r * 1.7) + 'px system-ui'; c.fillText(e.emoji, e.x, e.y);
            if (e.hp < e.maxHp) { c.fillStyle = P.bad; c.fillRect(e.x - 12, e.y - e.r - 7, 24 * clamp(e.hp / e.maxHp, 0, 1), 3); c.fillStyle = P.ink; }
          });
          parts.forEach(p => { c.globalAlpha = clamp(p.t / p.life, 0, 1); c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); c.globalAlpha = 1; });
          c.font = '26px system-ui'; c.fillText('🧙', player.x, player.y);
          c.fillStyle = P.bad; c.fillRect(player.x - 20, player.y - 24, 40 * clamp(hp / 100, 0, 1), 4);
          c.textBaseline = 'alphabetic'; c.font = '11px system-ui'; c.fillStyle = P.muted; c.textAlign = 'left';
          c.fillText('Move only — aura burns swarm · gems magnet to you · level up shockwave', 14, H - 6);
          c.textAlign = 'center';
          if (over) overlay(c, W, H, 'Game over', 'Survived ' + Math.floor(elapsed) + 's · Score ' + score);
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // --------------------------- 8. ASTEROIDMINER ---------------------------
  ARCADE.register('asteroidminer', {
    name: 'Asteroid Miner', icon: '☄️', desc: 'Thrust · mine · refuel',
    init(api) {
      const W = 540, H = 380, v = api.makeCanvas(W, H), c = v.ctx;
      let ship, rocks, ores, bullets, parts, bg, score, hull, fuel, oreN, over, keys, fireCd, invuln, ptrPt, ptrDown;
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>Hull <b>' + Math.max(0, Math.ceil(hull)) + '</b></span><span>Fuel <b>' + Math.max(0, Math.ceil(fuel)) + '</b></span><span>◆ <b>' + oreN + '</b></span>' + (over ? '<span class="font-bold text-rose-500">Game over</span>' : '') }));
      }
      function makeRock(x, y, size) {
        const r = size === 2 ? 30 : size === 1 ? 20 : 12;
        const verts = [];
        const nv = irnd(7, 10);
        for (let i = 0; i < nv; i++) verts.push(rnd(0.65, 1.05));
        const a = rnd(0, 6.28), sp = rnd(18, 55);
        return { x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: r, size: size, hp: size + 1, verts: verts, rot: rnd(0, 6) };
      }
      function reset() {
        ship = { x: W / 2, y: H / 2, vx: 0, vy: 0, ang: -Math.PI / 2 };
        rocks = []; ores = []; bullets = []; parts = []; bg = stars(90, W, H);
        score = 0; hull = 100; fuel = 100; oreN = 0; over = false; keys = {}; fireCd = 0; invuln = 0; ptrPt = null; ptrDown = false;
        for (let i = 0; i < 7; i++) rocks.push(makeRock(rnd(60, W - 60), rnd(50, H - 50), 2));
        hud();
      }
      reset();
      const onDown = (e) => { ptrPt = api.pointerPos(e, v.canvas, W, H); ptrDown = true; };
      const onMove = (e) => { if (ptrDown) ptrPt = api.pointerPos(e, v.canvas, W, H); };
      const onUp = () => { ptrDown = false; ptrPt = null; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      return {
        onKey(key, down) { keys[norm(key)] = down; },
        step(dt) {
          if (over) return;
          bg.forEach(s => { s.y += 8 * dt; if (s.y > H) s.y = 0; });
          parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; });
          parts = parts.filter(p => p.t > 0);
          fireCd -= dt; invuln -= dt;
          if (ptrDown && ptrPt) {
            const want = Math.atan2(ptrPt.y - ship.y, ptrPt.x - ship.x);
            let diff = want - ship.ang;
            while (diff > Math.PI) diff -= Math.PI * 2;
            while (diff < -Math.PI) diff += Math.PI * 2;
            ship.ang += clamp(diff, -3.4 * dt, 3.4 * dt);
          } else {
            if (keys.arrowleft || keys.a) ship.ang -= 3.1 * dt;
            if (keys.arrowright || keys.d) ship.ang += 3.1 * dt;
          }
          const thrusting = (keys.arrowup || keys.w || ptrDown) && fuel > 0;
          if (thrusting) {
            ship.vx += Math.cos(ship.ang) * 270 * dt;
            ship.vy += Math.sin(ship.ang) * 270 * dt;
            fuel = Math.max(0, fuel - 13 * dt);
            parts.push({ x: ship.x - Math.cos(ship.ang) * 14, y: ship.y - Math.sin(ship.ang) * 14, vx: -Math.cos(ship.ang) * 90 + rnd(-20, 20), vy: -Math.sin(ship.ang) * 90 + rnd(-20, 20), t: 0.35, life: 0.35, color: '#f59e0b', r: 3 });
          }
          fuel = Math.min(100, fuel + 1.6 * dt);
          ship.vx *= Math.max(0, 1 - 0.12 * dt); ship.vy *= Math.max(0, 1 - 0.12 * dt);
          ship.x = clamp(ship.x + ship.vx * dt, 16, W - 16);
          ship.y = clamp(ship.y + ship.vy * dt, 16, H - 16);
          if (ship.x <= 16 || ship.x >= W - 16) ship.vx *= -0.6;
          if (ship.y <= 16 || ship.y >= H - 16) ship.vy *= -0.6;
          if ((keys[' '] || ptrDown) && fireCd <= 0) {
            fireCd = 0.2;
            bullets.push({ x: ship.x + Math.cos(ship.ang) * 16, y: ship.y + Math.sin(ship.ang) * 16, vx: Math.cos(ship.ang) * 540 + ship.vx * 0.4, vy: Math.sin(ship.ang) * 540 + ship.vy * 0.4, t: 0.9 });
          }
          for (let i = bullets.length - 1; i >= 0; i--) {
            const b = bullets[i]; b.x += b.vx * dt; b.y += b.vy * dt; b.t -= dt;
            if (b.t <= 0 || b.x < 0 || b.y < 0 || b.x > W || b.y > H) { bullets.splice(i, 1); continue; }
            for (let j = rocks.length - 1; j >= 0; j--) {
              const r = rocks[j];
              if (dist(b.x, b.y, r.x, r.y) < r.r + 3) {
                bullets.splice(i, 1); r.hp--;
                ores.push({ x: r.x + rnd(-8, 8), y: r.y + rnd(-8, 8), vx: rnd(-30, 30), vy: rnd(-30, 30), t: 14 });
                burst(parts, r.x, r.y, '#fbbf24', 6, 120);
                if (r.hp <= 0) {
                  rocks.splice(j, 1); score += 30;
                  if (r.size > 0) { rocks.push(makeRock(r.x - 12, r.y, r.size - 1)); rocks.push(makeRock(r.x + 12, r.y + 6, r.size - 1)); }
                  else { ores.push({ x: r.x, y: r.y, vx: rnd(-25, 25), vy: rnd(-25, 25), t: 14 }); ores.push({ x: r.x + 8, y: r.y - 6, vx: rnd(-25, 25), vy: rnd(-25, 25), t: 14 }); }
                  burst(parts, r.x, r.y, '#94a3b8', 12, 160);
                }
                break;
              }
            }
          }
          while (rocks.length < 6) rocks.push(makeRock(rnd(50, W - 50), rnd(40, H - 40), 2));
          rocks.forEach(r => {
            r.x += r.vx * dt; r.y += r.vy * dt; r.rot += dt * 0.4;
            if (r.x < r.r) { r.x = r.r; r.vx *= -1; }
            if (r.x > W - r.r) { r.x = W - r.r; r.vx *= -1; }
            if (r.y < r.r) { r.y = r.r; r.vy *= -1; }
            if (r.y > H - r.r) { r.y = H - r.r; r.vy *= -1; }
          });
          for (let i = ores.length - 1; i >= 0; i--) {
            const o = ores[i]; o.t -= dt; o.x += o.vx * dt; o.y += o.vy * dt;
            const d = dist(ship.x, ship.y, o.x, o.y);
            if (d < 70 && d > 1) { o.x += (ship.x - o.x) / d * 130 * dt; o.y += (ship.y - o.y) / d * 130 * dt; }
            if (d < 24) {
              ores.splice(i, 1); oreN++; score += 20; fuel = Math.min(100, fuel + 13); hull = Math.min(100, hull + 2);
              burst(parts, o.x, o.y, '#fbbf24', 5, 90); hud();
            } else if (o.t <= 0) ores.splice(i, 1);
          }
          rocks.forEach(r => {
            const d = dist(ship.x, ship.y, r.x, r.y);
            if (d < r.r + 12) {
              const nx = (ship.x - r.x) / Math.max(1, d), ny = (ship.y - r.y) / Math.max(1, d);
              ship.x = r.x + nx * (r.r + 13); ship.y = r.y + ny * (r.r + 13);
              const sp = Math.hypot(ship.vx, ship.vy);
              ship.vx = nx * Math.max(60, sp * 0.5); ship.vy = ny * Math.max(60, sp * 0.5);
              r.vx *= -0.7; r.vy *= -0.7;
              if (invuln <= 0 && sp > 110) {
                invuln = 1.1; hull -= 12; burst(parts, ship.x, ship.y, '#f87171', 12, 160); hud();
                if (hull <= 0) { over = true; hud(); }
              }
            }
          });
          if (Math.floor(elapsedSec()) !== Math.floor(elapsedSec() - dt)) hud();
          function elapsedSec() { return performance.now() / 1000; }
        },
        draw() {
          const P = api.themeInk();
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.muted; bg.forEach(s => c.fillRect(s.x, s.y, s.s, s.s));
          rocks.forEach(r => {
            c.save(); c.translate(r.x, r.y); c.rotate(r.rot);
            c.beginPath();
            r.verts.forEach((vf, i) => { const a = i / r.verts.length * Math.PI * 2; const x = Math.cos(a) * r.r * vf, y = Math.sin(a) * r.r * vf; if (i === 0) c.moveTo(x, y); else c.lineTo(x, y); });
            c.closePath();
            c.fillStyle = P.panel; c.fill(); c.strokeStyle = P.muted; c.stroke();
            c.restore();
          });
          c.fillStyle = P.amber;
          ores.forEach(o => {
            c.save(); c.translate(o.x, o.y); c.rotate(Math.PI / 4); c.fillRect(-4, -4, 8, 8); c.restore();
          });
          c.fillStyle = '#fff';
          bullets.forEach(b => { c.beginPath(); c.arc(b.x, b.y, 2.5, 0, 7); c.fill(); });
          parts.forEach(p => { c.globalAlpha = clamp(p.t / p.life, 0, 1); c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); c.globalAlpha = 1; });
          if (!(invuln > 0 && Math.floor(performance.now() / 110) % 2 && !over)) {
            c.save(); c.translate(ship.x, ship.y); c.rotate(ship.ang);
            c.fillStyle = P.accent;
            c.beginPath(); c.moveTo(16, 0); c.lineTo(-11, -9); c.lineTo(-6, 0); c.lineTo(-11, 9); c.closePath(); c.fill();
            c.restore();
          }
          c.textBaseline = 'alphabetic'; c.font = '11px system-ui'; c.fillStyle = P.muted; c.textAlign = 'left';
          c.fillText('←→ rotate · ↑ thrust · SPACE mine · ore refuels ⛽', 10, H - 8);
          c.textAlign = 'center';
          if (over) overlay(c, W, H, 'Game over', 'Ore mined ' + oreN + ' · Score ' + score);
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // --------------------------- 9. TURRETPANIC ---------------------------
  ARCADE.register('turretpanic', {
    name: 'Turret Panic', icon: '🔫', desc: 'Defend the core',
    init(api) {
      const W = 520, H = 380, v = api.makeCanvas(W, H), c = v.ctx;
      const CX = W / 2, CY = H / 2;
      let ang, enemies, bullets, parts, score, coreHp, wave, toSpawn, spawnT, fireCd, over, keys, ptrPt, ptrFire, shakeT, breakT;
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>Wave <b>' + wave + '</b></span><span>Core <b>' + Math.max(0, Math.ceil(coreHp)) + '</b></span><span>Left <b>' + (enemies.length + toSpawn) + '</b></span>' + (over ? '<span class="font-bold text-rose-500">Game over</span>' : '') }));
      }
      function reset() {
        ang = -Math.PI / 2; enemies = []; bullets = []; parts = [];
        score = 0; coreHp = 100; wave = 1; toSpawn = 10; spawnT = 0.4; fireCd = 0; over = false; keys = {}; ptrPt = null; ptrFire = false; shakeT = 0; breakT = 0;
        hud();
      }
      reset();
      function spawnEnemy() {
        const side = irnd(0, 3);
        let x, y;
        if (side === 0) { x = rnd(0, W); y = -18; }
        else if (side === 1) { x = rnd(0, W); y = H + 18; }
        else if (side === 2) { x = -18; y = rnd(0, H); }
        else { x = W + 18; y = rnd(0, H); }
        const r = Math.random();
        let e;
        if (r < 0.16) e = { hp: 6, speed: 30, dmg: 16, r: 19, emoji: '👹', pts: 40 };
        else if (r < 0.45) e = { hp: 1, speed: 78, dmg: 6, r: 12, emoji: '🦎', pts: 20 };
        else e = { hp: 2, speed: 50, dmg: 9, r: 15, emoji: '🧟', pts: 15 };
        e.x = x; e.y = y;
        enemies.push(e);
      }
      const onDown = (e) => { ptrPt = api.pointerPos(e, v.canvas, W, H); ptrFire = true; ang = Math.atan2(ptrPt.y - CY, ptrPt.x - CX); };
      const onMove = (e) => {
        if (ptrFire || e.buttons) { ptrPt = api.pointerPos(e, v.canvas, W, H); ang = Math.atan2(ptrPt.y - CY, ptrPt.x - CX); }
      };
      const onUp = () => { ptrFire = false; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      return {
        onKey(key, down) { keys[norm(key)] = down; },
        step(dt) {
          if (over) return;
          shakeT -= dt; breakT -= dt;
          parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 140 * dt; p.t -= dt; });
          parts = parts.filter(p => p.t > 0);
          if (!ptrFire) {
            if (keys.arrowleft || keys.a) ang -= 2.7 * dt;
            if (keys.arrowright || keys.d) ang += 2.7 * dt;
            if (keys.arrowup || keys.w) ang -= 2.7 * dt;
            if (keys.arrowdown || keys.s) ang += 2.7 * dt;
          }
          spawnT -= dt;
          if (toSpawn > 0 && spawnT <= 0) { spawnT = Math.max(0.35, 1.0 - wave * 0.06); toSpawn--; spawnEnemy(); hud(); }
          if (toSpawn === 0 && !enemies.length) {
            wave++; toSpawn = 8 + wave * 4; coreHp = Math.min(100, coreHp + 6); score += wave * 50; breakT = 1.2; hud();
          }
          fireCd -= dt;
          if ((keys[' '] || ptrFire) && fireCd <= 0) {
            fireCd = 0.17;
            bullets.push({ x: CX + Math.cos(ang) * 36, y: CY + Math.sin(ang) * 36, vx: Math.cos(ang) * 560, vy: Math.sin(ang) * 560 });
            burst(parts, CX + Math.cos(ang) * 38, CY + Math.sin(ang) * 38, '#fbbf24', 2, 50);
          }
          for (let i = bullets.length - 1; i >= 0; i--) {
            const b = bullets[i]; b.x += b.vx * dt; b.y += b.vy * dt;
            if (b.x < -16 || b.y < -16 || b.x > W + 16 || b.y > H + 16) { bullets.splice(i, 1); continue; }
            for (let j = enemies.length - 1; j >= 0; j--) {
              const e = enemies[j];
              if (dist(b.x, b.y, e.x, e.y) < e.r + 5) {
                bullets.splice(i, 1); e.hp--;
                if (e.hp <= 0) { enemies.splice(j, 1); score += e.pts; burst(parts, e.x, e.y, '#4ade80', 11, 150); hud(); }
                else burst(parts, e.x, e.y, '#fbbf24', 4, 100);
                break;
              }
            }
          }
          for (let i = enemies.length - 1; i >= 0; i--) {
            const e = enemies[i];
            const dx = CX - e.x, dy = CY - e.y, d = Math.max(1, Math.hypot(dx, dy));
            const sp = e.speed * (1 + (wave - 1) * 0.05);
            e.x += dx / d * sp * dt; e.y += dy / d * sp * dt;
            if (d < 42) {
              enemies.splice(i, 1); coreHp -= e.dmg; shakeT = 0.35;
              burst(parts, CX, CY, '#f87171', 16, 190); hud();
              if (coreHp <= 0) { over = true; hud(); }
            }
          }
        },
        draw() {
          const P = api.themeInk();
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.save();
          if (shakeT > 0) c.translate(rnd(-4, 4), rnd(-4, 4));
          c.strokeStyle = P.line;
          c.beginPath(); c.arc(CX, CY, 110, 0, 7); c.stroke();
          c.beginPath(); c.arc(CX, CY, 200, 0, 7); c.stroke();
          c.textAlign = 'center'; c.textBaseline = 'middle';
          c.font = '34px system-ui';
          c.fillText('🔮', CX, CY + Math.sin(performance.now() / 400) * 2);
          c.fillStyle = P.rose; c.fillRect(CX - 26, CY + 24, 52 * clamp(coreHp / 100, 0, 1), 5);
          c.save(); c.translate(CX, CY); c.rotate(ang);
          c.fillStyle = P.ink; c.fillRect(6, -5, 32, 10);
          c.fillStyle = P.accent; c.beginPath(); c.arc(0, 0, 11, 0, 7); c.fill();
          c.restore();
          c.fillStyle = '#fff';
          bullets.forEach(b => { c.beginPath(); c.arc(b.x, b.y, 3, 0, 7); c.fill(); });
          enemies.forEach(e => { c.font = (e.r * 1.7) + 'px system-ui'; c.fillText(e.emoji, e.x, e.y); });
          parts.forEach(p => { c.globalAlpha = clamp(p.t / p.life, 0, 1); c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); c.globalAlpha = 1; });
          c.restore();
          c.textBaseline = 'alphabetic';
          if (breakT > 0) { c.font = 'bold 20px system-ui'; c.fillStyle = P.accent; c.textAlign = 'center'; c.fillText('Wave ' + wave + ' incoming!', CX, 34); }
          c.font = '11px system-ui'; c.fillStyle = P.muted; c.textAlign = 'left';
          c.fillText('←→ aim · SPACE fire · pointer aim + hold fire', 10, H - 8);
          c.textAlign = 'center';
          if (over) overlay(c, W, H, 'Game over', 'Core fell on wave ' + wave + ' · Score ' + score);
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // --------------------------- 10. HOVER RACER ---------------------------
  ARCADE.register('hoverracer', {
    name: 'Hover Racer', icon: '🏎️', desc: 'Checkpoint time trial',
    init(api) {
      const W = 560, H = 400, v = api.makeCanvas(W, H), c = v.ctx;
      const ISLAND = { x: 150, y: 108, w: 260, h: 184 };
      const CPS = [
        { x: 280, y: 348 }, { x: 514, y: 200 }, { x: 280, y: 52 }, { x: 46, y: 200 }
      ];
      const RACE_MS = 120;
      let ship, parts, score, over, keys, ptrPt, ptrDown, cpIdx, laps, cpCount, raceT, lapT, lastLap, bestLap, bounceFx;
      function fmt(t) { const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); }
      function hud() {
        const left = Math.max(0, RACE_MS - raceT);
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>⏱ <b>' + Math.ceil(left) + 's</b></span><span>Lap <b>' + (laps + 1) + '</b></span><span>🚩 ' + cpCount + '</span>' + (bestLap ? '<span>Best ' + fmt(bestLap) + '</span>' : '') + (over ? '<span class="font-bold">Time up!</span>' : '') }));
      }
      function reset() {
        ship = { x: 110, y: 348, vx: 90, vy: 0, ang: 0, r: 12 };
        parts = []; score = 0; over = false; keys = {}; ptrPt = null; ptrDown = false;
        cpIdx = 0; laps = 0; cpCount = 0; raceT = 0; lapT = 0; lastLap = 0; bestLap = 0; bounceFx = 0;
        hud();
      }
      reset();
      function collideRect(r) {
        const nx = clamp(ship.x, r.x, r.x + r.w), ny = clamp(ship.y, r.y, r.y + r.h);
        const dx = ship.x - nx, dy = ship.y - ny, d = Math.hypot(dx, dy);
        if (d < ship.r && d > 0.001) {
          const ux = dx / d, uy = dy / d;
          ship.x = nx + ux * ship.r; ship.y = ny + uy * ship.r;
          const dot = ship.vx * ux + ship.vy * uy;
          if (dot < 0) { ship.vx -= 2 * dot * ux; ship.vy -= 2 * dot * uy; ship.vx *= 0.55; ship.vy *= 0.55; }
          bounceFx = 0.25;
          burst(parts, ship.x, ship.y, '#fbbf24', 4, 90);
        } else if (d <= 0.001) {
          ship.y = r.y - ship.r; ship.vy = -Math.abs(ship.vy) * 0.5;
        }
      }
      const onDown = (e) => { ptrPt = api.pointerPos(e, v.canvas, W, H); ptrDown = true; };
      const onMove = (e) => { if (ptrDown) ptrPt = api.pointerPos(e, v.canvas, W, H); };
      const onUp = () => { ptrDown = false; ptrPt = null; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      return {
        onKey(key, down) { keys[norm(key)] = down; },
        step(dt) {
          if (over) return;
          raceT += dt; lapT += dt; bounceFx -= dt;
          parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.t -= dt; });
          parts = parts.filter(p => p.t > 0);
          if (raceT >= RACE_MS) {
            raceT = RACE_MS; over = true;
            if (bestLap) score += Math.max(0, Math.round(600 - bestLap * 8));
            hud(); return;
          }
          const sub = 2, sdt = dt / sub;
          for (let s = 0; s < sub; s++) {
            if (ptrDown && ptrPt) {
              const want = Math.atan2(ptrPt.y - ship.y, ptrPt.x - ship.x);
              let diff = want - ship.ang;
              while (diff > Math.PI) diff -= Math.PI * 2;
              while (diff < -Math.PI) diff += Math.PI * 2;
              ship.ang += clamp(diff, -2.8 * sdt, 2.8 * sdt);
              ship.vx += Math.cos(ship.ang) * 260 * sdt;
              ship.vy += Math.sin(ship.ang) * 260 * sdt;
            } else {
              if (keys.arrowleft || keys.a) ship.ang -= 2.5 * sdt;
              if (keys.arrowright || keys.d) ship.ang += 2.5 * sdt;
              if (keys.arrowup || keys.w) { ship.vx += Math.cos(ship.ang) * 300 * sdt; ship.vy += Math.sin(ship.ang) * 300 * sdt; }
              if (keys.arrowdown || keys.s) { ship.vx -= Math.cos(ship.ang) * 180 * sdt; ship.vy -= Math.sin(ship.ang) * 180 * sdt; }
            }
            const drag = Math.exp(-0.75 * sdt);
            ship.vx *= drag; ship.vy *= drag;
            const spd = Math.hypot(ship.vx, ship.vy), MAX = 300;
            if (spd > MAX) { ship.vx *= MAX / spd; ship.vy *= MAX / spd; }
            ship.x += ship.vx * sdt; ship.y += ship.vy * sdt;
            if (ship.x < 18 + ship.r) { ship.x = 18 + ship.r; ship.vx = Math.abs(ship.vx) * 0.55; burst(parts, ship.x, ship.y, '#fbbf24', 3, 80); }
            if (ship.x > W - 18 - ship.r) { ship.x = W - 18 - ship.r; ship.vx = -Math.abs(ship.vx) * 0.55; burst(parts, ship.x, ship.y, '#fbbf24', 3, 80); }
            if (ship.y < 18 + ship.r) { ship.y = 18 + ship.r; ship.vy = Math.abs(ship.vy) * 0.55; burst(parts, ship.x, ship.y, '#fbbf24', 3, 80); }
            if (ship.y > H - 18 - ship.r) { ship.y = H - 18 - ship.r; ship.vy = -Math.abs(ship.vy) * 0.55; burst(parts, ship.x, ship.y, '#fbbf24', 3, 80); }
            collideRect(ISLAND);
          }
          const target = CPS[cpIdx];
          if (target && dist(ship.x, ship.y, target.x, target.y) < 36) {
            cpCount++; score += 100; cpIdx++;
            burst(parts, target.x, target.y, '#4ade80', 12, 140);
            if (cpIdx >= CPS.length) {
              cpIdx = 0; laps++; score += 500; lastLap = lapT; lapT = 0;
              if (!bestLap || lastLap < bestLap) bestLap = lastLap;
            }
            hud();
          }
          if (Math.floor(raceT * 4) !== Math.floor((raceT - dt) * 4)) hud();
        },
        draw() {
          const P = api.themeInk();
          c.fillStyle = P.panel; c.fillRect(0, 0, W, H);
          c.strokeStyle = P.line; c.lineWidth = 14; c.strokeRect(7, 7, W - 14, H - 14);
          c.fillStyle = P.bg; c.fillRect(18, 18, W - 36, H - 36);
          c.fillStyle = P.grid; c.globalAlpha = 0.5;
          for (let x = 30; x < W - 20; x += 34) for (let y = 30; y < H - 20; y += 34) c.fillRect(x, y, 2, 2);
          c.globalAlpha = 1;
          c.strokeStyle = P.faint; c.setLineDash([10, 10]); c.lineWidth = 2;
          c.strokeRect(84, 62, W - 168, H - 124); c.setLineDash([]);
          c.fillStyle = document.documentElement.classList.contains('dark') ? '#14532d' : '#bbf7d0';
          c.fillRect(ISLAND.x, ISLAND.y, ISLAND.w, ISLAND.h);
          c.strokeStyle = P.muted; c.lineWidth = 5; c.strokeRect(ISLAND.x, ISLAND.y, ISLAND.w, ISLAND.h);
          c.fillStyle = P.ink; c.font = 'bold 13px system-ui'; c.textAlign = 'center';
          c.fillText('🏁 START', CPS[3].x + 90, CPS[3].y - 64);
          CPS.forEach((cp, i) => {
            const isNext = i === cpIdx;
            if (isNext) {
              c.strokeStyle = P.accent; c.lineWidth = 3;
              c.beginPath(); c.arc(cp.x, cp.y, 22 + Math.sin(performance.now() / 180) * 4, 0, 7); c.stroke();
              c.font = '20px system-ui'; c.fillText('🚩', cp.x, cp.y);
              const dx = cp.x - ship.x, dy = cp.y - ship.y, d = Math.max(1, Math.hypot(dx, dy));
              const ax = ship.x + dx / d * 34, ay = ship.y + dy / d * 34;
              c.fillStyle = P.accent; c.beginPath();
              c.moveTo(ax + dx / d * 10, ay + dy / d * 10);
              c.lineTo(ax - dy / d * 6, ay + dx / d * 6);
              c.lineTo(ax + dy / d * 6, ay - dx / d * 6);
              c.closePath(); c.fill();
            } else {
              c.globalAlpha = 0.4; c.font = '16px system-ui'; c.fillText('🚩', cp.x, cp.y); c.globalAlpha = 1;
            }
          });
          parts.forEach(p => { c.globalAlpha = clamp(p.t / p.life, 0, 1); c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); c.globalAlpha = 1; });
          c.save(); c.translate(ship.x, ship.y + 4); c.fillStyle = 'rgba(0,0,0,0.3)';
          c.beginPath(); c.ellipse(0, 0, 15, 7, 0, 0, 7); c.fill(); c.restore();
          c.save(); c.translate(ship.x, ship.y); c.rotate(ship.ang);
          const thrust = keys.arrowup || keys.w || ptrDown;
          if (thrust && !over) { c.fillStyle = '#f59e0b'; c.beginPath(); c.moveTo(-13, -5); c.lineTo(-24 - rnd(0, 6), 0); c.lineTo(-13, 5); c.closePath(); c.fill(); }
          c.fillStyle = bounceFx > 0 ? '#f87171' : P.rose;
          c.beginPath(); c.moveTo(16, 0); c.lineTo(-10, -10); c.lineTo(-6, 0); c.lineTo(-10, 10); c.closePath(); c.fill();
          c.fillStyle = '#fff'; c.beginPath(); c.arc(2, 0, 4, 0, 7); c.fill();
          c.restore();
          c.textBaseline = 'alphabetic'; c.font = '11px system-ui'; c.fillStyle = P.muted; c.textAlign = 'left';
          c.fillText('↑ thrust · ←→ steer · ↓ brake · hit 🚩 in order · 120s trial', 12, H - 8);
          c.textAlign = 'center';
          if (over) overlay(c, W, H, 'Time up!', laps + ' laps · best ' + (bestLap ? fmt(bestLap) : '—') + ' · Score ' + score);
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // --------------------------- 11. BOULDERDASH ---------------------------
  ARCADE.register('boulderdash', {
    name: 'Boulder Dash', icon: '⛏️', desc: 'Dig gems · dodge rocks',
    init(api) {
      const TILE = 36, COLS = 14, ROWS = 10, W = COLS * TILE, H = ROWS * TILE;
      const v = api.makeCanvas(W, H), c = v.ctx;
      const EXIT = { c: COLS - 2, r: 1 };
      let dirt, gems, boulders, player, parts, level, lives, score, gemsGot, quota, over, keys, moveCd, boulderT, touchDir, swipeStart;
      const START = { c: 1, r: ROWS - 2 };
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>Level <b>' + level + '</b></span><span>💎 ' + gemsGot + '/' + quota + '</span><span>' + '♥'.repeat(Math.max(0, lives)) + '</span>' + (over ? '<span class="font-bold text-rose-500">Game over</span>' : '') }));
      }
      function isSteel(tx, ty) { return tx <= 0 || ty <= 0 || tx >= COLS - 1 || ty >= ROWS - 1; }
      function exitOpen() { return gemsGot >= quota; }
      function boulderAt(tx, ty) { return boulders.find(b => b.c === tx && b.r === ty); }
      function clearStart() {
        for (let ty = ROWS - 3; ty <= ROWS - 2; ty++) for (let tx = 1; tx <= 3; tx++) if (!isSteel(tx, ty)) dirt[ty][tx] = false;
      }
      function genLevel() {
        dirt = []; gems = new Set(); boulders = []; parts = [];
        for (let ty = 0; ty < ROWS; ty++) { dirt.push([]); for (let tx = 0; tx < COLS; tx++) dirt[ty][tx] = !isSteel(tx, ty); }
        for (let ty = 1; ty < ROWS - 1; ty++) for (let tx = 1; tx < COLS - 1; tx++) if (Math.random() < 0.08) dirt[ty][tx] = false;
        clearStart();
        dirt[EXIT.r][EXIT.c] = false;
        quota = Math.min(16, 7 + level * 2); gemsGot = 0;
        let placed = 0, guard = 0;
        while (placed < quota + 6 && guard++ < 500) {
          const tx = irnd(1, COLS - 2), ty = irnd(1, ROWS - 2), k = ty * COLS + tx;
          if (dirt[ty][tx] && !gems.has(k) && !(tx === EXIT.c && ty === EXIT.r)) { gems.add(k); placed++; }
        }
        let nb = 9 + level * 2; guard = 0;
        while (nb > 0 && guard++ < 500) {
          const tx = irnd(1, COLS - 2), ty = irnd(1, ROWS - 4), k = ty * COLS + tx;
          if (tx <= 3 && ty >= ROWS - 5) continue;
          if (dirt[ty][tx] && !gems.has(k) && !boulderAt(tx, ty)) { boulders.push({ c: tx, r: ty, px: tx * TILE + 18, py: ty * TILE + 18, falling: false }); nb--; }
        }
        player = { c: START.c, r: START.r, px: START.c * TILE + 18, py: START.r * TILE + 18 };
        moveCd = 0; boulderT = 0.3; touchDir = null;
      }
      function reset() { level = 1; lives = 3; score = 0; over = false; keys = {}; swipeStart = null; genLevel(); hud(); }
      reset();
      function desiredDir() {
        if (touchDir) return touchDir;
        if (keys.arrowleft || keys.a) return { x: -1, y: 0 };
        if (keys.arrowright || keys.d) return { x: 1, y: 0 };
        if (keys.arrowup || keys.w) return { x: 0, y: -1 };
        if (keys.arrowdown || keys.s) return { x: 0, y: 1 };
        return null;
      }
      function tryMove(dir) {
        const nc = player.c + dir.x, nr = player.r + dir.y;
        if (isSteel(nc, nr)) return false;
        if (nc === EXIT.c && nr === EXIT.r && !exitOpen()) return false;
        const b = boulderAt(nc, nr);
        if (b) {
          if (dir.y !== 0) return false;
          const bc = nc + dir.x;
          if (isSteel(bc, nr) || dirt[nr][bc] || boulderAt(bc, nr) || gems.has(nr * COLS + bc) || (bc === EXIT.c && nr === EXIT.r)) return false;
          b.c = bc;
        }
        player.c = nc; player.r = nr;
        if (dirt[nr][nc]) {
          dirt[nr][nc] = false;
          const k = nr * COLS + nc;
          if (gems.has(k)) {
            gems.delete(k); gemsGot++; score += 50;
            burst(parts, nc * TILE + 18, nr * TILE + 18, '#22d3ee', 8, 110);
            hud();
            if (exitOpen()) score += 100;
          }
        }
        if (nc === EXIT.c && nr === EXIT.r && exitOpen()) {
          score += 200 + level * 100; lives = Math.min(3, lives + 1); level++;
          genLevel(); hud();
        }
        return true;
      }
      function crushPlayer() {
        lives--; burst(parts, player.px, player.py, '#f87171', 16, 170); hud();
        if (lives <= 0) { over = true; hud(); return; }
        player.c = START.c; player.r = START.r;
        clearStart();
        boulders = boulders.filter(b => !(b.c <= 3 && b.r >= ROWS - 5));
      }
      function boulderTick() {
        const sorted = boulders.slice().sort((a, b) => b.r - a.r);
        for (const b of sorted) {
          const br = b.r + 1;
          if (isSteel(b.c, br) || (b.c === EXIT.c && br === EXIT.r && !exitOpen())) { b.falling = false; continue; }
          if (boulderAt(b.c, br)) { b.falling = false; continue; }
          if (dirt[br] && dirt[br][b.c]) { b.falling = false; continue; }
          if (player.c === b.c && player.r === br) {
            if (b.falling) { crushPlayer(); if (over) return; }
            else b.falling = true;
            continue;
          }
          b.r = br; b.falling = true;
        }
      }
      const onDown = (e) => {
        const p = api.pointerPos(e, v.canvas, W, H);
        swipeStart = p;
        const tc = Math.floor(p.x / TILE), tr = Math.floor(p.y / TILE);
        if (Math.abs(tc - player.c) + Math.abs(tr - player.r) === 1) touchDir = { x: tc - player.c, y: tr - player.r };
      };
      const onMove = (e) => {
        if (!swipeStart) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        const dx = p.x - swipeStart.x, dy = p.y - swipeStart.y;
        if (Math.abs(dx) + Math.abs(dy) > 22) {
          touchDir = Math.abs(dx) > Math.abs(dy) ? { x: dx > 0 ? 1 : -1, y: 0 } : { x: 0, y: dy > 0 ? 1 : -1 };
          swipeStart = p;
        }
      };
      const onUp = () => { touchDir = null; swipeStart = null; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      return {
        onKey(key, down) { keys[norm(key)] = down; },
        step(dt) {
          if (over) return;
          parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 200 * dt; p.t -= dt; });
          parts = parts.filter(p => p.t > 0);
          const lerpK = Math.min(1, 16 * dt);
          player.px += (player.c * TILE + 18 - player.px) * lerpK;
          player.py += (player.r * TILE + 18 - player.py) * lerpK;
          boulders.forEach(b => { b.px += (b.c * TILE + 18 - b.px) * lerpK; b.py += (b.r * TILE + 18 - b.py) * lerpK; });
          moveCd -= dt;
          const dir = desiredDir();
          if (dir && moveCd <= 0) moveCd = tryMove(dir) ? 0.13 : 0.07;
          boulderT -= dt;
          if (boulderT <= 0) { boulderT = 0.17; boulderTick(); }
        },
        draw() {
          const P = api.themeInk();
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          const BROWNS = ['#92400e', '#b45309', '#78350f'];
          for (let ty = 0; ty < ROWS; ty++) for (let tx = 0; tx < COLS; tx++) {
            const x = tx * TILE, y = ty * TILE;
            if (isSteel(tx, ty)) {
              c.fillStyle = P.panel; c.fillRect(x, y, TILE, TILE);
              c.strokeStyle = P.line; c.strokeRect(x + 3.5, y + 3.5, TILE - 7, TILE - 7);
            } else if (dirt[ty][tx]) {
              c.fillStyle = BROWNS[(tx * 7 + ty * 13) % 3]; c.fillRect(x, y, TILE, TILE);
              c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(x + 6 + (tx * 5) % 18, y + 8 + (ty * 7) % 16, 5, 4);
            } else {
              c.fillStyle = P.grid; c.globalAlpha = 0.35; c.fillRect(x + 1, y + 1, TILE - 2, TILE - 2); c.globalAlpha = 1;
            }
          }
          c.textAlign = 'center'; c.textBaseline = 'middle';
          gems.forEach(k => {
            const tx = k % COLS, ty = Math.floor(k / COLS);
            const cx = tx * TILE + 18, cy = ty * TILE + 18;
            c.fillStyle = '#22d3ee';
            c.beginPath(); c.moveTo(cx, cy - 10); c.lineTo(cx + 8, cy - 2); c.lineTo(cx, cy + 11); c.lineTo(cx - 8, cy - 2); c.closePath(); c.fill();
            c.fillStyle = '#fff'; c.fillRect(cx - 2, cy - 6, 4, 4);
          });
          const ex = EXIT.c * TILE, ey = EXIT.r * TILE;
          if (exitOpen()) {
            c.fillStyle = '#16a34a'; c.fillRect(ex + 3, ey + 2, TILE - 6, TILE - 4);
            c.font = '20px system-ui'; c.fillText('🚪', ex + 18, ey + 19);
          } else {
            c.fillStyle = '#78350f'; c.fillRect(ex + 3, ey + 2, TILE - 6, TILE - 4);
            c.font = '17px system-ui'; c.fillText('🔒', ex + 18, ey + 19);
          }
          boulders.forEach(b => {
            c.fillStyle = '#78716c'; c.beginPath(); c.arc(b.px, b.py, 14, 0, 7); c.fill();
            c.strokeStyle = '#44403c'; c.stroke();
            c.fillStyle = '#57534e'; c.beginPath(); c.arc(b.px - 5, b.py - 4, 4, 0, 7); c.fill();
            if (b.falling) { c.strokeStyle = P.muted; c.beginPath(); c.moveTo(b.px - 14, b.py - 18); c.lineTo(b.px - 14, b.py - 24); c.moveTo(b.px + 14, b.py - 18); c.lineTo(b.px + 14, b.py - 24); c.stroke(); }
          });
          parts.forEach(p => { c.globalAlpha = clamp(p.t / p.life, 0, 1); c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill(); c.globalAlpha = 1; });
          c.font = '26px system-ui'; c.fillText('👷', player.px, player.py);
          c.textBaseline = 'alphabetic';
          if (over) overlay(c, W, H, 'Game over', 'Level ' + level + ' · Score ' + score);
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });

  // --------------------------- 12. NINJALEAP ---------------------------
  ARCADE.register('ninjaleap', {
    name: 'Ninja Leap', icon: '🥷', desc: 'Wall-jump to the top',
    init(api) {
      const W = 480, H = 400, v = api.makeCanvas(W, H), c = v.ctx;
      const WORLD_H = 2600, WALL = 14;
      let platforms, spikes, flags, player, parts, camY, lives, over, won, keys, jumpBuf, coyote, grounded, touchL, touchR, wallL, wallR, ptrL, ptrR, ptrJump, facing, checkpoint, maxH, flagCount, invuln;
      function scoreNow() { return Math.floor(maxH / 40) * 5 + flagCount * 100 + (won ? 1000 : 0); }
      function hud() {
        const hgt = Math.max(0, Math.floor((WORLD_H - player.y) / 40));
        api.setHud(api.hudLine({ score: scoreNow(), best: api.saveBest(scoreNow()), extra: '<span>↕ <b>' + hgt + 'm</b></span><span>🚩 ' + flagCount + '</span><span>' + '♥'.repeat(Math.max(0, lives)) + '</span>' + (over ? '<span class="font-bold">' + (won ? 'Top reached!' : 'Game over') + '</span>' : '') }));
      }
      function buildWorld() {
        platforms = [{ x: 0, y: WORLD_H - 36, w: W, h: 18, ground: true }];
        spikes = []; flags = [];
        let y = WORLD_H - 130, i = 0;
        while (y > 190) {
          const mode = i % 3;
          const pw = rnd(128, 172);
          let px;
          if (mode === 0) px = rnd(24, 76);
          else if (mode === 1) px = rnd(150, 215);
          else px = rnd(296, 336);
          px = clamp(px, WALL + 4, W - WALL - pw - 4);
          const p = { x: px, y: y, w: pw, h: 14 };
          platforms.push(p);
          if (i % 5 === 4) flags.push({ x: px + 20, y: y - 28, rx: px + 32, ry: y, reached: false });
          if (i % 3 === 2) spikes.push({ x: px + pw - 54, y: y - 12, w: 38, h: 12 });
          i++; y -= 95;
        }
        platforms.push({ x: 90, y: 84, w: 300, h: 16, goal: true });
        flags.push({ x: W / 2 - 10, y: 52, rx: W / 2, ry: 84, goal: true, reached: false });
      }
      function respawn() {
        player.x = checkpoint.rx; player.y = checkpoint.ry;
        player.vx = 0; player.vy = 0; invuln = 1.2; grounded = true;
        camY = clamp(player.y - H * 0.6, 0, WORLD_H - H);
      }
      function reset() {
        buildWorld();
        player = { x: 70, y: WORLD_H - 36, vx: 0, vy: 0, r: 12 };
        checkpoint = { rx: 70, ry: WORLD_H - 36 };
        parts = []; camY = WORLD_H - H; lives = 3; over = false; won = false; keys = {};
        jumpBuf = 0; coyote = 0; grounded = true; touchL = false; touchR = false; wallL = false; wallR = false;
        ptrL = false; ptrR = false; ptrJump = false; facing = 1; maxH = 0; flagCount = 0; invuln = 0;
        hud();
      }
      reset();
      function doJump() {
        if (grounded || coyote > 0) { player.vy = -660; grounded = false; coyote = 0; jumpBuf = 0; }
        else if (wallL || wallR) {
          player.vy = -625;
          player.vx = wallL ? 365 : -365;
          facing = wallL ? 1 : -1;
          jumpBuf = 0; wallL = false; wallR = false;
          burst(parts, player.x, player.y - 14, '#94a3b8', 6, 90);
        }
      }
      function hurt() {
        if (invuln > 0 && lives > 0) { /* invuln only softens spike chains */ }
        lives--; burst(parts, player.x, player.y - 14, '#f87171', 14, 160); hud();
        if (lives <= 0) { over = true; hud(); return; }
        respawn();
      }
      function pressJump() { if (!over) jumpBuf = 0.13; }
      function releaseJump() { if (player.vy < -290) player.vy = -290; }
      const onDown = (e) => {
        const p = api.pointerPos(e, v.canvas, W, H);
        if (p.x < W / 3) { ptrL = true; }
        else if (p.x > W * 2 / 3) { ptrR = true; }
        else { ptrJump = true; pressJump(); }
      };
      const onMove = (e) => {
        if (!ptrL && !ptrR && !ptrJump) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        ptrL = p.x < W / 3; ptrR = p.x > W * 2 / 3;
      };
      const onUp = () => { ptrL = false; ptrR = false; if (ptrJump) releaseJump(); ptrJump = false; };
      v.canvas.addEventListener('pointerdown', onDown);
      v.canvas.addEventListener('pointermove', onMove);
      v.canvas.addEventListener('pointerup', onUp);
      v.canvas.addEventListener('pointercancel', onUp);
      return {
        onKey(key, down) {
          const k = norm(key); keys[k] = down;
          const jump = k === ' ' || k === 'arrowup' || k === 'w';
          if (down && jump) pressJump();
          if (!down && jump) releaseJump();
        },
        step(dt) {
          if (over) return;
          invuln -= dt; jumpBuf -= dt; coyote -= dt;
          parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 150 * dt; p.t -= dt; });
          parts = parts.filter(p => p.t > 0);
          const leftIn = keys.arrowleft || keys.a || ptrL;
          const rightIn = keys.arrowright || keys.d || ptrR;
          const ACC = grounded ? 2600 : 1700;
          if (leftIn) { player.vx -= ACC * dt; facing = -1; }
          if (rightIn) { player.vx += ACC * dt; facing = 1; }
          if (grounded && !leftIn && !rightIn) player.vx *= Math.max(0, 1 - 12 * dt);
          player.vx = clamp(player.vx, -365, 365);
          if (jumpBuf > 0) doJump();
          const prevBottom = player.y;
          player.vy = Math.min(920, player.vy + 1650 * dt);
          player.x += player.vx * dt;
          player.y += player.vy * dt;
          wallL = false; wallR = false;
          if (player.x < WALL + player.r) { player.x = WALL + player.r; if (player.vx < 0) player.vx = 0; wallL = true; }
          if (player.x > W - WALL - player.r) { player.x = W - WALL - player.r; if (player.vx > 0) player.vx = 0; wallR = true; }
          const wasGrounded = grounded;
          grounded = false;
          if (player.vy >= 0) {
            for (const p of platforms) {
              if (prevBottom <= p.y + 3 && player.y >= p.y && player.x + player.r > p.x && player.x - player.r < p.x + p.w) {
                player.y = p.y; player.vy = 0; grounded = true; coyote = 0.09;
                if (p.goal && Math.abs(player.x - W / 2) < 60) {
                  won = true; over = true;
                  const gf = flags[flags.length - 1]; if (gf && !gf.reached) { gf.reached = true; flagCount++; }
                  burst(parts, player.x, player.y - 20, '#fbbf24', 24, 220); hud();
                }
                break;
              }
            }
          }
          if (!grounded && wasGrounded && player.vy > 0 && coyote <= 0) coyote = 0.07;
          const hgtPx = WORLD_H - player.y;
          if (hgtPx > maxH) maxH = hgtPx;
          if (invuln <= 0) {
            for (const s of spikes) {
              if (player.x + 9 > s.x + 4 && player.x - 9 < s.x + s.w - 4 && player.y > s.y + 3 && player.y - 24 < s.y + s.h) { hurt(); break; }
            }
            if (over) return;
          }
          flags.forEach(f => {
            if (!f.reached && dist(player.x, player.y - 14, f.x, f.y) < 32) {
              f.reached = true; flagCount++;
              if (!f.goal) checkpoint = f;
              burst(parts, f.x, f.y, '#4ade80', 10, 130); hud();
            }
          });
          if (player.y - camY > H + 60) { hurt(); if (over) return; }
          const targetCam = clamp(player.y - H * 0.6, 0, WORLD_H - H);
          camY += (targetCam - camY) * Math.min(1, 9 * dt);
          if (Math.floor(performance.now() / 250) !== Math.floor((performance.now() - dt * 1000) / 250)) hud();
        },
        draw() {
          const P = api.themeInk();
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          c.fillStyle = P.panel;
          c.fillRect(0, 0, WALL, H); c.fillRect(W - WALL, 0, WALL, H);
          c.strokeStyle = P.line;
          const brickOff = -(camY % 28);
          for (let y = brickOff - 28; y < H; y += 28) { c.beginPath(); c.moveTo(0, y); c.lineTo(WALL, y); c.moveTo(W - WALL, y); c.lineTo(W, y); c.stroke(); }
          c.textAlign = 'center'; c.textBaseline = 'middle';
          const inView = (wy) => wy - camY > -50 && wy - camY < H + 50;
          platforms.forEach(p => {
            if (!inView(p.y)) return;
            const sy = p.y - camY;
            c.fillStyle = p.goal ? '#d97706' : P.panel; c.fillRect(p.x, sy, p.w, p.h);
            c.fillStyle = p.goal ? '#fbbf24' : P.ok; c.fillRect(p.x, sy, p.w, 5);
            c.strokeStyle = P.line; c.strokeRect(p.x + 0.5, sy + 0.5, p.w - 1, p.h - 1);
          });
          spikes.forEach(s => {
            if (!inView(s.y)) return;
            const sy = s.y - camY;
            c.fillStyle = P.rose;
            const n = 3;
            for (let i = 0; i < n; i++) {
              const tx = s.x + i * s.w / n;
              c.beginPath(); c.moveTo(tx, sy + s.h); c.lineTo(tx + s.w / n / 2, sy); c.lineTo(tx + s.w / n, sy + s.h); c.closePath(); c.fill();
            }
          });
          flags.forEach(f => {
            if (!inView(f.y)) return;
            const sy = f.y - camY;
            c.strokeStyle = P.ink; c.beginPath(); c.moveTo(f.x, sy + 24); c.lineTo(f.x, sy - 14); c.stroke();
            if (f.goal) { c.font = '30px system-ui'; c.fillText('🏁', f.x + 16, sy - 8); }
            else {
              c.globalAlpha = f.reached ? 1 : 0.4;
              c.font = '20px system-ui'; c.fillText(f.reached ? '🚩' : '🏳️', f.x + 3, sy - 8);
              c.globalAlpha = 1;
            }
          });
          parts.forEach(p => { c.globalAlpha = clamp(p.t / p.life, 0, 1); c.fillStyle = p.color; c.beginPath(); c.arc(p.x, p.y - camY - 14, p.r, 0, 7); c.fill(); c.globalAlpha = 1; });
          const sy = player.y - camY;
          if (!(invuln > 0 && Math.floor(performance.now() / 110) % 2 && !over)) {
            c.save(); c.translate(player.x, sy - 15); c.scale(facing, 1);
            c.font = '28px system-ui'; c.fillText('🥷', 0, 0);
            c.restore();
          }
          c.textBaseline = 'alphabetic'; c.font = '11px system-ui'; c.fillStyle = P.muted; c.textAlign = 'left';
          c.fillText('←→ move · SPACE jump · jump at a wall to wall-jump', WALL + 6, H - 8);
          c.textAlign = 'center';
          if (over) overlay(c, W, H, won ? 'You win! 🏁' : 'Game over', 'Height ' + Math.floor(maxH / 40) + 'm · Flags ' + flagCount + ' · Score ' + scoreNow());
        },
        destroy() {
          v.canvas.removeEventListener('pointerdown', onDown);
          v.canvas.removeEventListener('pointermove', onMove);
          v.canvas.removeEventListener('pointerup', onUp);
          v.canvas.removeEventListener('pointercancel', onUp);
        }
      };
    }
  });
})();
