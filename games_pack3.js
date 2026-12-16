/* Anthocyan AI 8.1 arcade pack 3: reaction, typing, aim trainer, tower stack.
   Smoothing + modes: reaction ring/ripples + keys 1-3, typing caret/accuracy +
   keys 1-4, aim scale-in/ripples + keys 1-3, tower eased motion + keys 1-3. */
(function () {
  'use strict';

  // ----------------------------- REACTION -----------------------------
  // Modes: 1 Simple (wait for green) | 2 False-Start (early click = fault,
  // round auto-restarts) | 3 Best-of-5 (5 clean rounds, average ms scored).
  // While waiting a ring fills toward the green; every tap spawns a ripple.
  ARCADE.register('reaction', {
    name: 'Reaction Time', icon: '⚡', desc: 'Catch the green · keys 1-3 modes',
    init(api) {
      const W = 520, H = 300;
      const v = api.makeCanvas(W, H);
      const MODES = ['Simple', 'False-Start', 'Best-of-5'];
      let mode = 0;
      let state = 'idle'; // idle | waiting | go | done | fault
      let waitDur = 0, elapsed = 0, t0 = 0, faultTimer = 0;
      let last = null, rounds = [], faults = 0, tooSoon = false, seriesDone = false;
      let bestMs = api.best ? Math.round(100000 / api.best) : 0;
      let ripples = [];
      let tapHeld = false;
      function scoreOf() {
        if (mode === 2 && seriesDone && rounds.length === 5) {
          const avg = rounds.reduce((a, b) => a + b, 0) / 5;
          return Math.round(100000 / avg);
        }
        return last !== null ? Math.round(100000 / last) : 0;
      }
      function hud() {
        const sc = scoreOf();
        let extra = '<span>Mode <b>' + MODES[mode] + '</b></span>';
        if (mode === 2) extra += '<span>Round <b>' + Math.min(5, rounds.length + (seriesDone ? 0 : 1)) + '/5</b></span>' +
          (rounds.length ? '<span>Times ' + rounds.join(', ') + ' ms</span>' : '');
        if (mode === 1) extra += '<span>Faults <b>' + faults + '</b></span>';
        if (last !== null) extra += '<span>Last <b>' + last + ' ms</b></span>';
        if (bestMs) extra += '<span>Best <b>' + bestMs + ' ms</b></span>';
        extra += '<span class="opacity-70">keys 1/2/3 mode</span>';
        const bestShown = (mode === 2 && !seriesDone) ? (api.best || 0) : api.saveBest(sc);
        api.setHud(api.hudLine({ score: sc, best: bestShown, extra: extra }));
      }
      function startWaiting() {
        state = 'waiting';
        elapsed = 0;
        tooSoon = false;
        waitDur = 1 + Math.random() * 2.5; // seconds, matches step(dt)
      }
      function setMode(m) {
        mode = m;
        rounds = []; faults = 0; last = null; seriesDone = false;
        state = 'idle';
        hud();
      }
      function tap(x, y) {
        ripples.push({ x: x, y: y, t: 0 });
        if (state === 'idle' || state === 'done') {
          if (seriesDone) { rounds = []; seriesDone = false; last = null; }
          startWaiting();
        } else if (state === 'waiting') {
          if (mode === 1) {
            faults++;
            state = 'fault';
            faultTimer = 1.1;
          } else {
            tooSoon = true;
            state = 'done';
          }
        } else if (state === 'go') {
          const ms = Math.round(performance.now() - t0);
          last = ms;
          if (!bestMs || ms < bestMs) bestMs = ms;
          if (mode === 1) faults = 0;
          if (mode === 2) {
            rounds.push(ms);
            if (rounds.length >= 5) seriesDone = true;
          }
          state = 'done';
        }
        hud();
      }
      const onDown = (e) => { const p = api.pointerPos(e, v.canvas, W, H); tap(p.x, p.y); };
      v.canvas.addEventListener('pointerdown', onDown);
      hud();
      return {
        onKey(key, down) {
          if (key === ' ' || key === 'Enter') {
            if (down && !tapHeld) { tapHeld = true; tap(W / 2, H / 2); }
            if (!down) tapHeld = false;
            return;
          }
          if (!down) return;
          if (key === '1') setMode(0);
          else if (key === '2') setMode(1);
          else if (key === '3') setMode(2);
        },
        step(dt) {
          ripples.forEach(r => { r.t += dt; });
          ripples = ripples.filter(r => r.t < 0.6);
          if (state === 'waiting') {
            elapsed += dt;
            if (elapsed >= waitDur) { state = 'go'; t0 = performance.now(); }
          } else if (state === 'fault') {
            faultTimer -= dt;
            if (faultTimer <= 0) startWaiting();
          }
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          let bg = P.panel, fg = P.ink;
          if (state === 'waiting') { bg = '#dc2626'; fg = '#ffffff'; }
          else if (state === 'go') { bg = '#16a34a'; fg = '#ffffff'; }
          else if (state === 'fault') { bg = '#b45309'; fg = '#ffffff'; }
          else if (state === 'done' && !tooSoon) { bg = '#0d9488'; fg = '#ffffff'; }
          else if (state === 'done' && tooSoon) { bg = '#b45309'; fg = '#ffffff'; }
          c.fillStyle = bg; c.fillRect(0, 0, W, H);
          // progress ring (fills while waiting)
          const cx = W / 2, cy = H / 2 - 18, R = 56;
          const frac = state === 'waiting' ? Math.min(1, elapsed / waitDur) : (state === 'go' ? 1 : 0);
          c.lineWidth = 10;
          c.strokeStyle = 'rgba(255,255,255,0.35)';
          if (state === 'idle' || state === 'done') c.strokeStyle = P.line;
          c.beginPath(); c.arc(cx, cy, R, 0, Math.PI * 2); c.stroke();
          if (frac > 0) {
            c.strokeStyle = fg;
            c.beginPath(); c.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + frac * Math.PI * 2); c.stroke();
          }
          // click ripples
          ripples.forEach(r => {
            c.globalAlpha = Math.max(0, 1 - r.t / 0.6);
            c.strokeStyle = '#ffffff'; c.lineWidth = 3;
            c.beginPath(); c.arc(r.x, r.y, 6 + r.t * 170, 0, Math.PI * 2); c.stroke();
            c.globalAlpha = 1;
          });
          c.fillStyle = fg; c.textAlign = 'center';
          let big = '', small = '';
          if (state === 'idle') {
            big = 'Reaction test';
            small = mode === 2 ? 'click for round 1 of 5 — wait for green' :
              mode === 1 ? 'click to start — early click is a fault' : 'click to start — wait for green';
          } else if (state === 'waiting') { big = 'Wait for green…'; small = mode === 1 ? 'an early click is a fault and restarts' : 'click too soon and you fail'; }
          else if (state === 'go') { big = 'CLICK!'; small = Math.round(performance.now() - t0) + ' ms'; }
          else if (state === 'fault') { big = 'False start!'; small = 'fault ' + faults + ' — round restarting…'; }
          else if (state === 'done' && tooSoon) { big = 'Too soon!'; small = 'click to try again'; }
          else if (state === 'done' && seriesDone) {
            const avg = Math.round(rounds.reduce((a, b) => a + b, 0) / 5);
            big = 'Average ' + avg + ' ms';
            small = 'rounds ' + rounds.join(', ') + ' — click for a new set of 5';
          } else if (state === 'done') {
            big = last + ' ms';
            small = mode === 2 ? ('round ' + rounds.length + ' of 5 done — click for next') :
              (bestMs === last ? 'new best!' : 'best ' + bestMs + ' ms — click to retry');
          }
          c.font = '800 27px system-ui';
          c.fillText(big, cx, cy + 9);
          c.font = '13px system-ui';
          c.fillText(small, W / 2, H - 52);
          c.font = '11px system-ui';
          c.fillText('1 Simple · 2 False-Start · 3 Best-of-5 · click / Space', W / 2, H - 16);
        },
        destroy() { v.canvas.removeEventListener('pointerdown', onDown); }
      };
    }
  });

  // ------------------------------ TYPING ------------------------------
  // Modes: 1 Sprint 10s | 2 Sprint 30s | 3 Sprint 60s | 4 Words-25 (timed).
  // Smooth pulsing caret, per-char colours, WPM + accuracy in stats and HUD.
  ARCADE.register('typing', {
    name: 'Typing Speed', icon: '⌨️', desc: 'WPM + accuracy · keys 1-4 modes',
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
      const MODES = [
        { name: 'Sprint 10s', dur: 10 },
        { name: 'Sprint 30s', dur: 30 },
        { name: 'Sprint 60s', dur: 60 },
        { name: 'Words-25', dur: 0 }
      ];
      const arena = api.arena;
      let modeIdx = 0, target = '', typed = '', t0 = 0, started = false, finished = false;
      let bestWpm = api.best || 0, finalWpm = 0, finalAcc = 100, ignoreNext = false, lastHudSec = -1;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'width:100%;max-width:560px;display:flex;flex-direction:column;gap:10px;';
      wrap.innerHTML = '<div style="font-size:11px;opacity:0.75">Modes: <b>1</b> Sprint 10s · <b>2</b> Sprint 30s · <b>3</b> Sprint 60s · <b>4</b> Words-25</div>' +
        '<div id="tp-text" style="font-size:17px;line-height:1.9;font-family:monospace;min-height:96px;"></div>' +
        '<input id="tp-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Click here, then type…" ' +
        'style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid #cbd5e1;font-size:15px;font-family:monospace;"/>' +
        '<div id="tp-stats" style="font-size:13px;"></div>';
      arena.innerHTML = '';
      arena.appendChild(wrap);
      const textEl = wrap.querySelector('#tp-text');
      const inputEl = wrap.querySelector('#tp-input');
      const statsEl = wrap.querySelector('#tp-stats');
      function compute() {
        const elapsedMs = started ? performance.now() - t0 : 0;
        const mins = elapsedMs / 60000;
        const wpm = elapsedMs > 500 ? (typed.length / 5) / mins : 0;
        let ok = 0;
        for (let i = 0; i < typed.length; i++) if (typed[i] === target[i]) ok++;
        const acc = typed.length ? Math.round(ok / typed.length * 100) : 100;
        return { wpm: wpm, acc: acc };
      }
      function timeText() {
        const dur = MODES[modeIdx].dur;
        if (!started) return dur ? '' : 'Words 0/25';
        const el = (performance.now() - t0) / 1000;
        if (dur) return ' · ' + Math.max(0, Math.ceil(dur - el)) + 's left';
        const done = typed.trim() ? typed.trim().split(/\s+/).filter(Boolean).length : 0;
        return ' · words ' + Math.min(25, done) + '/25 · ' + el.toFixed(1) + 's';
      }
      function hud(wpm, acc) {
        api.setHud(api.hudLine({
          score: Math.round(wpm),
          best: bestWpm,
          extra: '<span>Mode <b>' + MODES[modeIdx].name + '</b></span>' +
            '<span>Accuracy <b>' + acc + '%</b></span>' +
            '<span class="opacity-70">keys 1-4 mode' + timeText() + '</span>' +
            (finished ? '<span class="font-bold">Done!</span>' : '')
        }));
      }
      function render() {
        let html = '';
        for (let i = 0; i < target.length; i++) {
          const ch = target[i];
          let cls = 'opacity:0.45';
          if (i === typed.length) cls = 'text-decoration:underline;text-underline-offset:4px;opacity:0.9';
          if (i < typed.length) cls = typed[i] === ch ? 'color:#16a34a' : 'color:#fff;background:#e11d48;border-radius:3px';
          const caret = i === typed.length ? '<span id="tp-caret" style="display:inline-block;width:2px;height:1em;vertical-align:-0.15em;background:#0d9488;margin-right:-2px;">&nbsp;</span>' : '';
          html += caret + '<span style="' + cls + '">' + (ch === ' ' ? '&nbsp;' : api.esc(ch)) + '</span>';
        }
        if (typed.length >= target.length) html += '<span id="tp-caret" style="display:inline-block;width:2px;height:1em;vertical-align:-0.15em;background:#0d9488;">&nbsp;</span>';
        textEl.innerHTML = html;
      }
      function updateStats() {
        const s = compute();
        statsEl.textContent = Math.round(s.wpm) + ' WPM · ' + s.acc + '% accurate' + timeText() +
          ' · Best ' + bestWpm + ' WPM' + (finished ? ' — done! Press 1-4 or Enter for a new round.' : '');
        hud(finished ? finalWpm : s.wpm, finished ? finalAcc : s.acc);
      }
      function finish() {
        if (finished) return;
        finished = true;
        const s = compute();
        finalWpm = s.wpm; finalAcc = s.acc;
        bestWpm = api.saveBest(Math.round(finalWpm));
        updateStats();
        render();
      }
      function newSentence() { return SENTENCES[Math.floor(Math.random() * SENTENCES.length)]; }
      function newRound(idx) {
        modeIdx = idx;
        typed = ''; started = false; finished = false; lastHudSec = -1;
        finalWpm = 0; finalAcc = 100;
        if (modeIdx === 3) {
          const pool = SENTENCES.join(' ').replace(/[.,]/g, '').split(/\s+/).filter(Boolean);
          const words = [];
          const bag = pool.slice();
          for (let i = 0; i < 25; i++) {
            if (!bag.length) bag.push.apply(bag, pool);
            words.push(bag.splice(Math.floor(Math.random() * bag.length), 1)[0]);
          }
          target = words.join(' ');
        } else {
          target = newSentence();
        }
        inputEl.value = '';
        render();
        updateStats();
      }
      function onInput() {
        if (ignoreNext) {
          ignoreNext = false;
          inputEl.value = ''; typed = '';
          render();
          return;
        }
        if (finished) { inputEl.value = typed; return; }
        typed = inputEl.value;
        if (!started && typed.length) { started = true; t0 = performance.now(); }
        // Sprint modes chain sentences until the clock ends; Words-25 finishes.
        if (started && typed.length >= target.length && modeIdx !== 3) {
          target += ' ' + newSentence();
        }
        if (typed.length > target.length) { typed = typed.slice(0, target.length); inputEl.value = typed; }
        render();
        updateStats();
        if (modeIdx === 3 && typed.length >= target.length) finish();
      }
      inputEl.addEventListener('input', onInput);
      newRound(0);
      hud(0, 100);
      setTimeout(() => { try { inputEl.focus(); } catch (e) { /* ignore */ } }, 100);
      return {
        onKey(key, down) {
          if (!down) return;
          if (key === '1') { if (document.activeElement === inputEl) ignoreNext = true; newRound(0); }
          else if (key === '2') { if (document.activeElement === inputEl) ignoreNext = true; newRound(1); }
          else if (key === '3') { if (document.activeElement === inputEl) ignoreNext = true; newRound(2); }
          else if (key === '4') { if (document.activeElement === inputEl) ignoreNext = true; newRound(3); }
          else if (key === 'Enter' && finished) newRound(modeIdx);
        },
        step(dt) {
          if (started && !finished && MODES[modeIdx].dur > 0) {
            const el = (performance.now() - t0) / 1000;
            if (el >= MODES[modeIdx].dur) { finish(); return; }
            const sec = Math.ceil(MODES[modeIdx].dur - el);
            if (sec !== lastHudSec) { lastHudSec = sec; updateStats(); }
          }
        },
        draw() {
          const P = api.themeInk();
          inputEl.style.borderColor = P.line;
          inputEl.style.background = P.panel;
          inputEl.style.color = P.ink;
          const caret = wrap.querySelector('#tp-caret');
          if (caret) {
            const pulse = 0.25 + 0.75 * Math.abs(Math.sin(performance.now() / 320));
            caret.style.opacity = String(pulse.toFixed(2));
            caret.style.background = P.accent;
          }
        },
        destroy() { inputEl.removeEventListener('input', onInput); }
      };
    }
  });

  // ------------------------------- AIM -------------------------------
  // Modes: 1 Static | 2 Moving | 3 Fading (expert). 30s rounds, score +
  // accuracy in HUD. Targets scale in (easeOutBack); hits spawn ripples.
  ARCADE.register('aim', {
    name: 'Aim Trainer', icon: '🎯', desc: '30 seconds, hit fast · keys 1-3 modes',
    init(api) {
      const W = 480, H = 360;
      const v = api.makeCanvas(W, H);
      const TIME = 30;
      const MODES = ['Static', 'Moving', 'Fading'];
      let mode = 0;
      let left = TIME, target = null, score = 0, hits = 0, shots = 0, over = false;
      let ripples = [];
      function accuracy() { return shots ? Math.round(hits / shots * 100) : 100; }
      function hud() {
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>Mode <b>' + MODES[mode] + '</b></span>' +
            '<span>⏱ <b>' + Math.ceil(left) + 's</b></span>' +
            '<span>🎯 ' + hits + '/' + shots + '</span>' +
            '<span>Accuracy <b>' + accuracy() + '%</b></span>' +
            '<span class="opacity-70">keys 1/2/3</span>' +
            (over ? '<span class="font-bold">Time!</span>' : '')
        }));
      }
      function easeOutBack(t) {
        const c1 = 1.70158, c3 = c1 + 1, u = t - 1;
        return 1 + c3 * u * u * u + c1 * u * u;
      }
      function spawn() {
        let r = 14 + Math.random() * 16;
        let life = 1.4, vx = 0, vy = 0;
        if (mode === 1) {
          life = 4;
          const a = Math.random() * Math.PI * 2, sp = 70 + Math.random() * 55;
          vx = Math.cos(a) * sp; vy = Math.sin(a) * sp;
        } else if (mode === 2) {
          r = 12 + Math.random() * 12;
          life = 2.2;
        }
        target = {
          x: r + 10 + Math.random() * (W - 2 * r - 20),
          y: r + 10 + Math.random() * (H - 2 * r - 20),
          r: r, life: life, maxLife: life, age: 0, scale: 0,
          vx: vx, vy: vy, phase: Math.random() * Math.PI * 2
        };
      }
      function reset(m) {
        if (m !== undefined) mode = m;
        left = TIME; score = 0; hits = 0; shots = 0; over = false; ripples = [];
        spawn();
        hud();
      }
      reset(0);
      const onUp = (e) => {
        if (over) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        shots++;
        const hr = target ? target.r * Math.max(0.2, target.scale) : 0;
        if (target && Math.hypot(p.x - target.x, p.y - target.y) < hr) {
          hits++;
          score += Math.round(100 + target.r);
          ripples.push({ x: target.x, y: target.y, t: 0, ok: true });
          spawn();
        } else {
          score = Math.max(0, score - 15);
          ripples.push({ x: p.x, y: p.y, t: 0, ok: false });
        }
        hud();
      };
      v.canvas.addEventListener('pointerup', onUp);
      return {
        onKey(key, down) {
          if (!down) return;
          if (key === '1') reset(0);
          else if (key === '2') reset(1);
          else if (key === '3') reset(2);
        },
        step(dt) {
          ripples.forEach(r => { r.t += dt; });
          ripples = ripples.filter(r => r.t < 0.55);
          if (over) return;
          left -= dt;
          if (left <= 0) { left = 0; over = true; hud(); return; }
          if (target) {
            target.age += dt;
            target.scale = Math.max(0.01, easeOutBack(Math.min(1, target.age / 0.18)));
            if (mode === 1) {
              target.x += target.vx * dt;
              target.y += target.vy * dt;
              if (target.x < target.r) { target.x = target.r; target.vx = Math.abs(target.vx); }
              if (target.x > W - target.r) { target.x = W - target.r; target.vx = -Math.abs(target.vx); }
              if (target.y < target.r) { target.y = target.r; target.vy = Math.abs(target.vy); }
              if (target.y > H - target.r) { target.y = H - target.r; target.vy = -Math.abs(target.vy); }
            }
            target.life -= dt;
            if (target.life <= 0) spawn();
          }
          if (Math.floor(left) !== Math.ceil(left - dt)) hud();
        },
        draw() {
          const P = api.themeInk(), c = v.ctx;
          c.fillStyle = P.bg; c.fillRect(0, 0, W, H);
          if (target && !over) {
            let alpha = Math.max(0.3, Math.min(1, target.life / 0.45));
            if (mode !== 1) alpha = Math.max(0.3, target.life / target.maxLife);
            if (mode === 2) alpha *= 0.3 + 0.7 * Math.abs(Math.sin(target.age * 2.2 + target.phase));
            const pulse = mode === 2 ? 1 + 0.08 * Math.sin(target.age * 3 + target.phase) : 1;
            const rr = target.r * target.scale * pulse;
            c.globalAlpha = alpha;
            c.fillStyle = P.rose;
            c.beginPath(); c.arc(target.x, target.y, rr, 0, 7); c.fill();
            c.fillStyle = '#fff';
            c.beginPath(); c.arc(target.x, target.y, rr * 0.45, 0, 7); c.fill();
            c.fillStyle = P.rose;
            c.beginPath(); c.arc(target.x, target.y, rr * 0.18, 0, 7); c.fill();
            c.globalAlpha = 1;
          }
          ripples.forEach(r => {
            const k = r.t / 0.55;
            c.globalAlpha = Math.max(0, 1 - k);
            c.strokeStyle = r.ok ? P.ok : P.bad;
            c.lineWidth = 3;
            c.beginPath(); c.arc(r.x, r.y, 8 + k * 46, 0, 7); c.stroke();
            c.globalAlpha = 1;
          });
          c.fillStyle = P.muted; c.font = '11px system-ui'; c.textAlign = 'left';
          c.fillText(MODES[mode] + ' · keys 1/2/3', 10, H - 10);
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 24px system-ui'; c.textAlign = 'center';
            c.fillText('Time! ' + hits + '/' + shots + ' hits · ' + accuracy() + '%', W / 2, H / 2);
          }
        },
        destroy() { v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });

  // ------------------------------ TOWER ------------------------------
  // Modes: 1 Calm (slow) | 2 Wind (occasional gusts push the block) |
  // 3 Turbo (fast ramp). Moving block eases sinusoidally near the edges
  // (slower at turnarounds, full speed mid-sweep) so timing stays fair.
  ARCADE.register('tower', {
    name: 'Tower Stack', icon: '🗼', desc: 'Stack them high · keys 1-3 modes',
    init(api) {
      const W = 360, H = 440;
      const v = api.makeCanvas(W, H);
      const BH = 22;
      const MODES = [
        { name: 'Calm', base: 62, ramp: 3.5 },
        { name: 'Wind', base: 92, ramp: 8 },
        { name: 'Turbo', base: 135, ramp: 16 }
      ];
      let mode = 0;
      let blocks, moving, score, over;
      let gustIn = 3, gustLeft = 0, gustDir = 1;
      function reset(m) {
        if (m !== undefined) mode = m;
        blocks = [{ x: W / 2 - 70, w: 140 }];
        moving = { x: 0, w: 140, dir: 1 };
        score = 0; over = false;
        gustIn = 2.5 + Math.random() * 3; gustLeft = 0;
        hud();
      }
      function hud() {
        const gust = mode === 1 && gustLeft > 0;
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>Mode <b>' + MODES[mode].name + '</b></span>' +
            '<span>Height <b>' + score + '</b></span>' +
            '<span class="opacity-70">keys 1/2/3</span>' +
            (gust ? '<span class="font-bold">💨 gust ' + (gustDir > 0 ? '→' : '←') + '</span>' : '') +
            (over ? '<span class="font-bold">Tower fell at ' + score + '!</span>' : '')
        }));
      }
      reset(0);
      function drop() {
        if (over) return;
        const prev = blocks[blocks.length - 1];
        const px = moving.x, pw = moving.w;
        const left = Math.max(prev.x, px), right = Math.min(prev.x + prev.w, px + pw);
        if (right - left < 8) { over = true; hud(); return; }
        blocks.push({ x: left, w: right - left });
        score++;
        moving = { x: score % 2 ? W - (right - left) : 0, w: right - left, dir: score % 2 ? -1 : 1 };
        hud();
      }
      const onUp = () => drop();
      v.canvas.addEventListener('pointerup', onUp);
      const COLORS = ['#0d9488', '#0ea5e9', '#8b5cf6', '#e11d48', '#f59e0b'];
      return {
        onKey(key, down) {
          if (!down) return;
          if (key === ' ') drop();
          else if (key === '1') reset(0);
          else if (key === '2') reset(1);
          else if (key === '3') reset(2);
        },
        step(dt) {
          if (over) return;
          const M = MODES[mode];
          const range = Math.max(1, W - moving.w);
          const frac = Math.min(1, Math.max(0, moving.x / range));
          const ease = 0.62 + 0.38 * Math.sin(Math.PI * frac);
          const sp = (M.base + score * M.ramp) * ease * dt;
          moving.x += sp * moving.dir;
          if (mode === 1) {
            if (gustLeft > 0) {
              gustLeft -= dt;
              moving.x += gustDir * 95 * dt;
              if (gustLeft <= 0) hud();
            } else {
              gustIn -= dt;
              if (gustIn <= 0) {
                gustLeft = 0.7 + Math.random() * 0.6;
                gustDir = Math.random() < 0.5 ? -1 : 1;
                gustIn = 3 + Math.random() * 4;
                hud();
              }
            }
          }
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
            c.fillStyle = P.muted; c.font = '11px system-ui'; c.textAlign = 'left';
            let hint = MODES[mode].name + ' · height ' + score + ' · keys 1/2/3';
            if (mode === 1 && gustLeft > 0) hint = '💨 gust ' + (gustDir > 0 ? '→' : '←') + ' · ' + hint;
            c.fillText(hint, 10, 18);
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
