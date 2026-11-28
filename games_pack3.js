/* Anthocyan AI 8.1 arcade pack 3: reaction, typing, aim trainer, tower stack. */
(function () {
  'use strict';

  // ----------------------------- REACTION -----------------------------
  ARCADE.register('reaction', {
    name: 'Reaction Time', icon: '⚡', desc: 'Catch the green',
    init(api) {
      const arena = api.arena;
      let state = 'idle', t0 = 0, timer = 0, best = api.best || 0, last = null;
      function hud() {
        api.setHud(api.hudLine({ score: best ? Math.round(100000 / best) : 0, best: api.saveBest(best ? Math.round(100000 / best) : 0), extra: last !== null ? '<span>Last <b>' + last + ' ms</b></span>' : '' }));
      }
      function paint(bg, big, small) {
        arena.innerHTML = '';
        const d = document.createElement('div');
        d.style.cssText = 'width:100%;max-width:520px;min-height:260px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;cursor:pointer;user-select:none;background:' + bg + ';color:#fff;';
        d.innerHTML = '<div style="font-size:26px;font-weight:800">' + big + '</div><div style="font-size:13px;opacity:0.85">' + small + '</div>';
        d.onpointerdown = onTap;
        arena.appendChild(d);
      }
      function onTap() {
        if (state === 'idle' || state === 'done') {
          state = 'waiting';
          paint('#dc2626', 'Wait for green…', 'click too soon and you fail');
          clearTimeout(timer);
          timer = setTimeout(() => {
            if (state !== 'waiting') return;
            state = 'go';
            t0 = performance.now();
            paint('#16a34a', 'CLICK!', 'now!');
          }, 1000 + Math.random() * 2500);
        } else if (state === 'waiting') {
          clearTimeout(timer);
          state = 'done';
          paint('#b45309', 'Too soon!', 'click to try again');
        } else if (state === 'go') {
          const ms = Math.round(performance.now() - t0);
          last = ms;
          if (!best || ms < best) best = ms;
          state = 'done';
          paint('#0d9488', ms + ' ms', best === ms ? 'new best!' : 'best ' + best + ' ms — click to retry');
          hud();
        }
      }
      paint('#0d9488', 'Reaction test', 'click to start');
      hud();
      return { destroy() { clearTimeout(timer); } };
    }
  });

  // ------------------------------ TYPING ------------------------------
  ARCADE.register('typing', {
    name: 'Typing Speed', icon: '⌨️', desc: 'WPM + accuracy',
    init(api) {
      const SENTENCES = [
        'The quick brown fox jumps over the lazy dog near the river bank.',
        'Physics explains why bridges stand and why the sky turns blue at dusk.',
        'A journey of a thousand miles begins with a single careful step.',
        'Mathematics is the language in which the universe is written.',
        'Curiosity killed the cat, but satisfaction brought it back to life.',
        'Six slippery snails slid slowly seaward on a shiny Sunday.',
        'To understand recursion, one must first understand recursion itself.',
        'The harvest moon painted silver paths across the quiet ocean waves.'
      ];
      const arena = api.arena;
      let target = '', typed = '', t0 = 0, started = false, best = 0;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'width:100%;max-width:560px;display:flex;flex-direction:column;gap:10px;';
      wrap.innerHTML = '<div id="tp-text" style="font-size:17px;line-height:1.9;font-family:monospace;"></div>' +
        '<input id="tp-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Click here, then type…" ' +
        'style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid #cbd5e1;font-size:15px;font-family:monospace;"/>' +
        '<div id="tp-stats" style="font-size:13px;"></div>';
      arena.innerHTML = '';
      arena.appendChild(wrap);
      const textEl = wrap.querySelector('#tp-text');
      const inputEl = wrap.querySelector('#tp-input');
      const statsEl = wrap.querySelector('#tp-stats');
      function hud(wpm) { api.setHud(api.hudLine({ score: Math.round(wpm), best: api.saveBest(Math.round(wpm)) })); }
      function render() {
        let html = '';
        for (let i = 0; i < target.length; i++) {
          const ch = target[i];
          let cls = 'opacity:0.45';
          if (i < typed.length) cls = typed[i] === ch ? 'color:#16a34a' : 'color:#fff;background:#e11d48;border-radius:3px';
          html += '<span style="' + cls + '">' + (ch === ' ' ? '&nbsp;' : api.esc(ch)) + '</span>';
        }
        textEl.innerHTML = html;
      }
      function next() {
        target = SENTENCES[Math.floor(Math.random() * SENTENCES.length)];
        typed = ''; started = false;
        inputEl.value = '';
        statsEl.textContent = 'Best ' + (api.best || 0) + ' WPM';
        render();
      }
      inputEl.addEventListener('input', () => {
        typed = inputEl.value;
        if (!started && typed.length) { started = true; t0 = performance.now(); }
        render();
        if (started) {
          const mins = (performance.now() - t0) / 60000;
          const wpm = mins > 0.005 ? (typed.length / 5) / mins : 0;
          let ok = 0;
          for (let i = 0; i < typed.length; i++) if (typed[i] === target[i]) ok++;
          const acc = typed.length ? Math.round(ok / typed.length * 100) : 100;
          statsEl.textContent = Math.round(wpm) + ' WPM · ' + acc + '% accurate';
          if (typed.length >= target.length) {
            hud(wpm);
            statsEl.textContent += ' — done! Next sentence…';
            setTimeout(next, 1400);
          }
        }
      });
      next();
      hud(0);
      setTimeout(() => { try { inputEl.focus(); } catch (e) { /* ignore */ } }, 100);
      return {};
    }
  });

  // ------------------------------- AIM -------------------------------
  ARCADE.register('aim', {
    name: 'Aim Trainer', icon: '🎯', desc: '30 seconds, hit fast',
    init(api) {
      const W = 480, H = 360;
      const v = api.makeCanvas(W, H);
      const TIME = 30;
      let t = 0, left = TIME, target = null, score = 0, hits = 0, shots = 0, over = false, spawnT = 0;
      function hud() {
        api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: '<span>⏱ <b>' + Math.ceil(left) + 's</b></span><span>🎯 ' + hits + '/' + shots + '</span>' + (over ? '<span class="font-bold">Time!</span>' : '') }));
      }
      function spawn() {
        const r = 14 + Math.random() * 16;
        target = {
          x: r + 10 + Math.random() * (W - 2 * r - 20),
          y: r + 10 + Math.random() * (H - 2 * r - 20),
          r: r, life: 1.4
        };
      }
      spawn();
      hud();
      const onUp = (e) => {
        if (over) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        shots++;
        if (target && Math.hypot(p.x - target.x, p.y - target.y) < target.r) {
          hits++;
          score += Math.round(100 + target.r);
          spawn();
        } else {
          score = Math.max(0, score - 15);
        }
        hud();
      };
      v.canvas.addEventListener('pointerup', onUp);
      return {
        step(dt) {
          if (over) return;
          left -= dt;
          if (left <= 0) { left = 0; over = true; hud(); return; }
          spawnT += dt;
          if (target) {
            target.life -= dt;
            if (target.life <= 0) spawn();
          }
          if (Math.floor(left) !== Math.ceil(left - dt)) hud();
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          if (target && !over) {
            const k = Math.max(0.3, target.life / 1.4);
            c.globalAlpha = k;
            c.fillStyle = P.rose;
            c.beginPath(); c.arc(target.x, target.y, target.r, 0, 7); c.fill();
            c.fillStyle = '#fff';
            c.beginPath(); c.arc(target.x, target.y, target.r * 0.45, 0, 7); c.fill();
            c.fillStyle = P.rose;
            c.beginPath(); c.arc(target.x, target.y, target.r * 0.18, 0, 7); c.fill();
            c.globalAlpha = 1;
          }
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 24px system-ui'; c.textAlign = 'center';
            c.fillText('Time! ' + hits + '/' + shots + ' hits', W / 2, H / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });

  // ------------------------------ TOWER ------------------------------
  ARCADE.register('tower', {
    name: 'Tower Stack', icon: '🗼', desc: 'Stack them high',
    init(api) {
      const W = 360, H = 440;
      const v = api.makeCanvas(W, H);
      const BH = 22;
      let blocks, moving, dir, score, over, camY;
      function reset() {
        blocks = [{ x: W / 2 - 70, w: 140 }];
        moving = { x: 0, w: 140, dir: 1 };
        dir = 1; score = 0; over = false; camY = 0;
        hud();
      }
      function hud() { api.setHud(api.hudLine({ score: score, best: api.saveBest(score), extra: over ? '<span class="font-bold">Tower fell at ' + score + '!</span>' : '' })); }
      reset();
      function drop() {
        if (over) return;
        const prev = blocks[blocks.length - 1];
        const px = moving.x, pw = moving.w;
        const left = Math.max(prev.x, px), right = Math.min(prev.x + prev.w, px + pw);
        if (right - left < 8) { over = true; hud(); return; }
        blocks.push({ x: left, w: right - left });
        score++;
        if (blocks.length * BH > H - 140) camY = blocks.length * BH - (H - 140);
        moving = { x: score % 2 ? W - (right - left) : 0, w: right - left, dir: score % 2 ? -1 : 1 };
        hud();
      }
      const onUp = () => drop();
      v.canvas.addEventListener('pointerup', onUp);
      const COLORS = ['#0d9488', '#0ea5e9', '#8b5cf6', '#e11d48', '#f59e0b'];
      return {
        onKey(key, down) { if (down && key === ' ') drop(); },
        step(dt) {
          if (over) return;
          const sp = (90 + score * 9) * dt;
          moving.x += sp * moving.dir;
          if (moving.x <= 0) { moving.x = 0; moving.dir = 1; }
          if (moving.x + moving.w >= W) { moving.x = W - moving.w; moving.dir = -1; }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          const groundY = H - 20;
          c.fillStyle = P.grid; c.fillRect(0, groundY, W, 20);
          const lift = Math.max(0, blocks.length * BH - (H - 160));
          blocks.forEach((b, i) => {
            const y = H - 20 - (i + 1) * BH + lift;
            c.fillStyle = COLORS[i % COLORS.length];
            c.fillRect(b.x, y, b.w, BH - 2);
          });
          if (!over) {
            const my = H - 20 - (blocks.length + 1) * BH + lift;
            c.fillStyle = COLORS[blocks.length % COLORS.length];
            c.globalAlpha = 0.85;
            c.fillRect(moving.x, my, moving.w, BH - 2);
            c.globalAlpha = 1;
          } else {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 22px system-ui'; c.textAlign = 'center';
            c.fillText('Tower fell at ' + score + '!', W / 2, H / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });
})();
