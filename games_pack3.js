/* Anthocyan AI 8.1 arcade pack 3 ULTRA: reaction, typing, aim, tower.
   Modes kept: reaction 1-3, typing 1-4 + 5 Lessons, aim 1-3 + 4 Flick,
   tower 1-3 + PERFECT zone. Shared tiny synth SFX (M mute). */
(function () {
  'use strict';

  // -------------------- SHARED TINY SYNTH SFX (guarded) --------------------
  // Local WebAudio blips only; every call is try/caught so a blocked or
  // absent AudioContext never breaks a game. Press M to mute/unmute
  // (typing only toggles when its input is not focused, so 'm' still types).
  let sfxCtx = null, sfxMuted = !(window.GamesAudio && window.GamesAudio.sfxEnabled());
  window.addEventListener('gamesaudiochange', function (e) { sfxMuted = !(e.detail && e.detail.sfx); });
  function sfx(freq, dur, type, gain, slideTo) {
    if (sfxMuted) return;
    try {
      if (!sfxCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        sfxCtx = new AC();
      }
      if (sfxCtx.state === 'suspended') sfxCtx.resume();
      const t = sfxCtx.currentTime, d = dur || 0.09;
      const o = sfxCtx.createOscillator(), g = sfxCtx.createGain();
      o.type = type || 'sine';
      o.frequency.setValueAtTime(freq, t);
      if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(30, slideTo), t + d);
      g.gain.setValueAtTime(gain || 0.05, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(sfxCtx.destination);
      o.start(t); o.stop(t + d + 0.02);
    } catch (e) { /* audio unavailable — stay silent */ }
  }
  function sfxTick(streak) { sfx(520 + Math.min(12, streak || 0) * 45, 0.07, 'triangle', 0.05); }
  function sfxArp() { [523, 659, 784].forEach((f, i) => setTimeout(() => sfx(f, 0.1, 'triangle', 0.055), i * 55)); }
  function sfxMuteKey(key) {
    if (key === 'm' || key === 'M') { sfxMuted = !sfxMuted; return true; }
    return false;
  }
  function sfxMutedNow() { return sfxMuted; }
  // Live hooks for the headless harness (rating/history/perfect/aim/typing).
  window.__pack3Ultra = window.__pack3Ultra || {};
  window.__pack3Ultra.sfx = { muted: sfxMutedNow, toggle: () => { sfxMuted = !sfxMuted; return sfxMuted; }, blip: (f) => sfx(f || 660, 0.08, 'sine', 0.04) };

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
      // ULTRA: rolling history (last 10 clean rounds), skill rating, PB delta.
      let history = [], parts = [], pbDelta = 0, pbText = '';
      function ratingFor(ms) {
        if (ms === null || ms === undefined) return '';
        if (ms < 180) return 'Lightning';
        if (ms < 220) return 'Fast';
        if (ms < 280) return 'Average';
        if (ms < 350) return 'Relaxed';
        return 'Sleepy';
      }
      function spawnParts(x, y, n, color) {
        for (let i = 0; i < (n || 22); i++) {
          const a = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 130;
          parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, t: 0, life: 0.5 + Math.random() * 0.4, color: color || '#fbbf24', r: 2 + Math.random() * 3 });
        }
      }
      window.__pack3Ultra.reaction = {
        ratingFor: ratingFor, history: () => history.slice(),
        getLast: () => last, getBest: () => bestMs, getState: () => state, getPbText: () => pbText, getPbDelta: () => pbDelta,
        forceGo: () => { if (state === 'waiting') { state = 'go'; t0 = performance.now(); } },
        tap: (x, y) => tap(x === undefined ? W / 2 : x, y === undefined ? H / 2 : y)
      };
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
        if (last !== null) extra += '<span>Last <b>' + last + ' ms</b></span><span>' + ratingFor(last) + '</span>';
        if (pbText) extra += '<span class="font-bold">' + pbText + '</span>';
        if (bestMs) extra += '<span>Best <b>' + bestMs + ' ms</b></span>';
        if (history.length) extra += '<span class="opacity-70">history ' + history.length + '/10</span>';
        extra += '<span class="opacity-70">keys 1/2/3 mode</span>';
        const bestShown = (mode === 2 && !seriesDone) ? (api.best || 0) : api.saveBest(sc);
        api.setHud(api.hudLine({ score: sc, best: bestShown, extra: extra }));
      }
      function startWaiting() {
        state = 'waiting';
        elapsed = 0;
        tooSoon = false;
        pbText = ''; pbDelta = 0;
        sfx(440, 0.05, 'sine', 0.03);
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
          sfx(150, 0.14, 'sawtooth', 0.045, 90);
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
          history.push(ms);
          if (history.length > 10) history = history.slice(-10);
          const prevBest = bestMs;
          pbDelta = 0; pbText = '';
          if (!bestMs || ms < bestMs) {
            if (prevBest && ms < prevBest) { pbDelta = prevBest - ms; pbText = '-' + pbDelta + 'ms vs best!'; }
            else pbText = 'new best!';
            bestMs = ms;
            spawnParts(W / 2, H / 2 - 18, 26, '#fbbf24');
            sfxArp();
          } else {
            sfxTick(0);
          }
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
          if (down && sfxMuteKey(key)) { hud(); return; }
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
          parts.forEach(p => { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; });
          parts = parts.filter(p => p.t < p.life);
          if (state === 'waiting') {
            elapsed += dt;
            if (elapsed >= waitDur) { state = 'go'; t0 = performance.now(); sfx(880, 0.09, 'sine', 0.05); }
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
          // PB particles
          parts.forEach(p => {
            c.globalAlpha = Math.max(0, 1 - p.t / p.life);
            c.fillStyle = p.color;
            c.beginPath(); c.arc(p.x, p.y, p.r, 0, Math.PI * 2); c.fill();
            c.globalAlpha = 1;
          });
          // Rolling history sparkline: last up-to-10 clean rounds (lower = faster).
          const sx = 12, sy = H - 118, sw = 200, sh = 46;
          c.fillStyle = 'rgba(0,0,0,0.18)'; c.fillRect(sx - 4, sy - 14, sw + 8, sh + 20);
          c.fillStyle = fg; c.font = '10px system-ui'; c.textAlign = 'left';
          c.fillText('last ' + history.length + '/10 rounds (ms)', sx, sy - 4);
          if (history.length) {
            const lo = Math.min.apply(null, history.concat([120])), hi = Math.max.apply(null, history.concat([lo + 60]));
            c.strokeStyle = 'rgba(255,255,255,0.5)'; c.lineWidth = 1;
            c.strokeRect(sx, sy, sw, sh);
            c.beginPath();
            history.forEach((ms, i) => {
              const px = history.length === 1 ? sx + sw / 2 : sx + (i / (history.length - 1)) * sw;
              const py = sy + 4 + ((ms - lo) / Math.max(1, hi - lo)) * (sh - 8);
              if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
            });
            c.strokeStyle = '#fbbf24'; c.lineWidth = 2; c.stroke();
            history.forEach((ms, i) => {
              const px = history.length === 1 ? sx + sw / 2 : sx + (i / (history.length - 1)) * sw;
              const py = sy + 4 + ((ms - lo) / Math.max(1, hi - lo)) * (sh - 8);
              c.fillStyle = '#fff'; c.beginPath(); c.arc(px, py, 2.5, 0, Math.PI * 2); c.fill();
            });
            c.fillStyle = fg; c.font = '9px system-ui';
            c.fillText(lo + 'ms', sx + sw + 4, sy + 8);
            c.fillText(hi + 'ms', sx + sw + 4, sy + sh);
          } else {
            c.fillStyle = fg; c.font = '10px system-ui';
            c.fillText('history graph appears after round 1', sx, sy + sh / 2 + 3);
          }
          c.fillStyle = fg; c.textAlign = 'center';
          let big = '', small = '';
          if (state === 'idle') {
            big = 'Reaction test';
            small = !history.length ? 'Warm-up: wait for green, then click as fast as you can — round 1 sets your baseline' :
              mode === 2 ? 'click for round 1 of 5 — wait for green' :
              mode === 1 ? 'click to start — early click is a fault' : 'click to start — wait for green';
          } else if (state === 'waiting') { big = 'Wait for green…'; small = !history.length ? 'Warm-up round — wait for green…' : mode === 1 ? 'an early click is a fault and restarts' : 'click too soon and you fail'; }
          else if (state === 'go') { big = 'CLICK!'; small = Math.round(performance.now() - t0) + ' ms'; }
          else if (state === 'fault') { big = 'False start!'; small = 'fault ' + faults + ' — round restarting…'; }
          else if (state === 'done' && tooSoon) { big = 'Too soon!'; small = 'click to try again'; }
          else if (state === 'done' && seriesDone) {
            const avg = Math.round(rounds.reduce((a, b) => a + b, 0) / 5);
            big = 'Average ' + avg + ' ms';
            small = 'rounds ' + rounds.join(', ') + ' — click for a new set of 5';
          } else if (state === 'done') {
            big = last + ' ms · ' + ratingFor(last);
            small = pbText ? (pbText + ' — click to retry') :
              mode === 2 ? ('round ' + rounds.length + ' of 5 done — click for next') :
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
    name: 'Typing Speed', icon: '⌨️', desc: 'WPM + accuracy · keys 1-5 modes',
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
        { name: 'Words-25', dur: 0 },
        { name: 'Lessons', dur: 0 }
      ];
      // ULTRA Lessons (key 5): progressive tiers completed sequentially.
      // Tier 3 = capitalization, Tier 4 = punctuation, Tier 5 = both combined.
      const LESSON_TIERS = [
        { name: 'Tier 1 · Basics', sentences: [
          'the cat sat on the mat',
          'a dog ran in the sun all day',
          'we can see the sea and the sky'
        ] },
        { name: 'Tier 2 · Common words', sentences: [
          'the quick brown fox jumps over the lazy dog',
          'practice every day and your speed will grow',
          'small steps each day lead to great results'
        ] },
        { name: 'Tier 3 · Capitalization', sentences: [
          'The cat sat on the mat and looked at the sky',
          'Practice makes your fingers fast and sure',
          'The sun rises in the East every morning'
        ] },
        { name: 'Tier 4 · Punctuation', sentences: [
          'hello, world! how are you today?',
          'yes, i can type commas, periods, and marks.',
          'wait... really? she asked, quietly.'
        ] },
        { name: 'Tier 5 · Capitals + punctuation', sentences: [
          'The Quick Brown Fox jumps over the Lazy Dog, near the river.',
          'Dr. Smith said, "Practice daily; speed follows."',
          'To be, or not to be: that is the question.'
        ] }
      ];
      const arena = api.arena;
      let modeIdx = 0, target = '', typed = '', t0 = 0, started = false, finished = false;
      let bestWpm = api.best || 0, finalWpm = 0, finalAcc = 100, ignoreNext = false, lastHudSec = -1;
      // ULTRA Lessons + report state (burst stamps feed rolling-5s WPM).
      let lessonTier = 0, lessonPos = 0, lessonCharsDone = 0, lessonOkDone = 0;
      let lessonWordStats = [], stamps = [], finalBurst = 0;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'width:100%;max-width:560px;display:flex;flex-direction:column;gap:10px;';
      wrap.innerHTML = '<div style="font-size:11px;opacity:0.75">Modes: <b>1</b> Sprint 10s · <b>2</b> Sprint 30s · <b>3</b> Sprint 60s · <b>4</b> Words-25 · <b>5</b> Lessons</div>' +
        '<div id="tp-text" style="font-size:17px;line-height:1.9;font-family:monospace;min-height:96px;"></div>' +
        '<input id="tp-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Click here, then type…" ' +
        'style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid #cbd5e1;font-size:15px;font-family:monospace;"/>' +
        '<div id="tp-stats" style="font-size:13px;"></div>' +
        '<div id="tp-report" style="font-size:12px;"></div>';
      arena.innerHTML = '';
      arena.appendChild(wrap);
      const textEl = wrap.querySelector('#tp-text');
      const inputEl = wrap.querySelector('#tp-input');
      const statsEl = wrap.querySelector('#tp-stats');
      const reportEl = wrap.querySelector('#tp-report');
      function compute() {
        const elapsedMs = started ? performance.now() - t0 : 0;
        const mins = elapsedMs / 60000;
        let ok = 0;
        for (let i = 0; i < typed.length; i++) if (typed[i] === target[i]) ok++;
        const totalChars = modeIdx === 4 ? (lessonCharsDone + typed.length) : typed.length;
        const okTotal = modeIdx === 4 ? (lessonOkDone + ok) : ok;
        const wpm = elapsedMs > 500 ? (totalChars / 5) / mins : 0;
        const acc = totalChars ? Math.round(okTotal / totalChars * 100) : 100;
        return { wpm: wpm, acc: acc };
      }
      // Best rolling-5s WPM from keystroke stamps {t, n=cumulative chars}.
      function computeBurst() {
        if (stamps.length < 2) return 0;
        let best = 0;
        for (let j = 0; j < stamps.length; j++) {
          let i = j;
          while (i > 0 && stamps[j].t - stamps[i - 1].t <= 5000) i--;
          const chars = stamps[j].n - stamps[i].n;
          const w = (chars / 5) * 12; // chars in a 5s window -> per-minute words
          if (w > best) best = w;
        }
        return Math.round(best);
      }
      // Per-word correct/total by character alignment with the target.
      function wordStatsFor(tgt, typ) {
        const out = [];
        let idx = 0;
        tgt.split(' ').forEach(w => {
          if (typ.length > 0 && idx >= typ.length) return;
          let ok = 0;
          for (let i = 0; i < w.length; i++) if (typ[idx + i] === w[i]) ok++;
          out.push({ word: w, ok: ok, total: w.length });
          idx += w.length + 1;
        });
        return out;
      }
      function buildReport(words, burst) {
        const missed = words.filter(w => w.ok < w.total)
          .sort((a, b) => (a.ok / Math.max(1, a.total)) - (b.ok / Math.max(1, b.total)) || b.total - a.total)
          .slice(0, 5);
        let bars = '';
        words.forEach(w => {
          const pct = w.total ? Math.round(w.ok / w.total * 100) : 0;
          const col = pct === 100 ? '#16a34a' : pct > 0 ? '#f59e0b' : '#e11d48';
          const title = api.esc(w.word).replace(/"/g, '&quot;') + ' ' + w.ok + '/' + w.total;
          bars += '<span title="' + title + '" style="display:inline-flex;flex-direction:column;justify-content:flex-end;width:8px;height:30px;margin-right:2px;vertical-align:bottom;">' +
            '<span style="display:block;height:' + Math.max(4, Math.round(pct * 0.26)) + 'px;background:' + col + ';border-radius:2px;"></span></span>';
        });
        const missedText = missed.length
          ? missed.map(w => api.esc(w.word) + ' (' + w.ok + '/' + w.total + ')').join(', ')
          : 'none — clean run!';
        return '<div style="border-top:1px solid #cbd5e1;padding-top:8px;margin-top:4px;">' +
          '<b>Round report</b> · burst WPM (best 5s) <b>' + burst + '</b>' +
          '<div style="margin-top:6px;">Accuracy by word (green full · amber partial · red missed):</div>' +
          '<div style="line-height:1;">' + bars + '</div>' +
          '<div style="margin-top:6px;">Top missed words: <b>' + missedText + '</b></div></div>';
      }
      function timeText() {
        const dur = MODES[modeIdx].dur;
        if (modeIdx === 4) {
          const tier = LESSON_TIERS[Math.min(lessonTier, LESSON_TIERS.length - 1)];
          return ' · ' + tier.name + ' · sentence ' + Math.min(lessonPos + 1, tier.sentences.length) + '/' + tier.sentences.length;
        }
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
            '<span class="opacity-70">keys 1-5 mode' + timeText() + (finished && finalBurst ? ' · burst ' + finalBurst + ' WPM' : '') + '</span>' +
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
          ' · Best ' + bestWpm + ' WPM' + (finished && finalBurst ? ' · Burst ' + finalBurst + ' WPM' : '') +
          (finished ? (modeIdx === 4 ? ' — Lessons complete! All tiers done. Press 1-5 or Enter for a new round.' : ' — done! Press 1-5 or Enter for a new round.') : '');
        hud(finished ? finalWpm : s.wpm, finished ? finalAcc : s.acc);
      }
      function finish() {
        if (finished) return;
        finished = true;
        const s = compute();
        finalWpm = s.wpm; finalAcc = s.acc;
        finalBurst = computeBurst();
        const words = modeIdx === 4 ? lessonWordStats.concat(wordStatsFor(target, typed)) : wordStatsFor(target, typed);
        reportEl.innerHTML = buildReport(words, finalBurst);
        bestWpm = api.saveBest(Math.round(finalWpm));
        sfxArp();
        updateStats();
        render();
      }
      function newSentence() { return SENTENCES[Math.floor(Math.random() * SENTENCES.length)]; }
      function newRound(idx) {
        modeIdx = idx;
        typed = ''; started = false; finished = false; lastHudSec = -1;
        finalWpm = 0; finalAcc = 100; finalBurst = 0;
        lessonTier = 0; lessonPos = 0; lessonCharsDone = 0; lessonOkDone = 0;
        lessonWordStats = []; stamps = [];
        reportEl.innerHTML = '';
        if (modeIdx === 4) {
          target = LESSON_TIERS[0].sentences[0];
        } else if (modeIdx === 3) {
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
        if (!started && typed.length) { started = true; t0 = performance.now(); stamps.push({ t: t0, n: 0 }); }
        if (typed.length > target.length) { typed = typed.slice(0, target.length); inputEl.value = typed; }
        stamps.push({ t: performance.now(), n: modeIdx === 4 ? (lessonCharsDone + typed.length) : typed.length });
        // Lessons: completing a sentence advances within the tier, then to
        // the next tier sequentially; the final sentence ends the round.
        if (modeIdx === 4 && started && typed.length >= target.length) {
          let ok = 0;
          for (let i = 0; i < typed.length; i++) if (typed[i] === target[i]) ok++;
          const isLast = lessonTier === LESSON_TIERS.length - 1 && lessonPos === LESSON_TIERS[lessonTier].sentences.length - 1;
          if (isLast) { finish(); return; }
          lessonWordStats = lessonWordStats.concat(wordStatsFor(target, typed));
          lessonCharsDone += typed.length; lessonOkDone += ok;
          sfxTick(lessonTier + 1);
          typed = ''; inputEl.value = '';
          lessonPos++;
          if (lessonPos >= LESSON_TIERS[lessonTier].sentences.length) { lessonPos = 0; lessonTier++; }
          target = LESSON_TIERS[lessonTier].sentences[lessonPos];
          render();
          updateStats();
          return;
        }
        // Sprint modes chain sentences until the clock ends; Words-25 finishes.
        if (started && typed.length >= target.length && modeIdx !== 3 && modeIdx !== 4) {
          target += ' ' + newSentence();
        }
        render();
        updateStats();
        if (modeIdx === 3 && typed.length >= target.length) finish();
      }
      inputEl.addEventListener('input', onInput);
      window.__pack3Ultra.typing = {
        setMode: (n) => newRound(n - 1), computeBurst: computeBurst, wordStatsFor: wordStatsFor,
        getState: () => ({ modeIdx: modeIdx, finished: finished, lessonTier: lessonTier, lessonPos: lessonPos, target: target, typed: typed, finalBurst: finalBurst })
      };
      newRound(0);
      hud(0, 100);
      setTimeout(() => { try { inputEl.focus(); } catch (e) { /* ignore */ } }, 100);
      return {
        onKey(key, down) {
          if (!down) return;
          // M toggles mute only when the text input is not focused, so
          // typing the letter m still works (digit keys use ignoreNext).
          if ((key === 'm' || key === 'M') && document.activeElement !== inputEl) { if (sfxMuteKey(key)) updateStats(); return; }
          if (key === '1') { if (document.activeElement === inputEl) ignoreNext = true; newRound(0); }
          else if (key === '2') { if (document.activeElement === inputEl) ignoreNext = true; newRound(1); }
          else if (key === '3') { if (document.activeElement === inputEl) ignoreNext = true; newRound(2); }
          else if (key === '4') { if (document.activeElement === inputEl) ignoreNext = true; newRound(3); }
          else if (key === '5') { if (document.activeElement === inputEl) ignoreNext = true; newRound(4); }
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
    name: 'Aim Trainer', icon: '🎯', desc: '30 seconds, hit fast · keys 1-4 modes',
    init(api) {
      const W = 480, H = 360;
      const v = api.makeCanvas(W, H);
      const TIME = 30;
      const MODES = ['Static', 'Moving', 'Fading', 'Flick'];
      let mode = 0;
      let left = TIME, target = null, score = 0, hits = 0, shots = 0, over = false;
      let ripples = [];
      // ULTRA: streak multiplier scoring, overshoot tracking, particles.
      let streak = 0, bestStreak = 0, overshoots = 0, parts = [], floats = [], flickAlt = false;
      let lastPts = 0, lastMult = 1;
      function multFor(s) { return 1 + Math.min(2, (s || 0) * 0.1); }
      function spawnParts(x, y, n) {
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2, sp = 50 + Math.random() * 150;
          parts.push({ x: x, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, t: 0, life: 0.35 + Math.random() * 0.3, color: Math.random() < 0.5 ? '#fb7185' : '#fbbf24', r: 1.5 + Math.random() * 2.5 });
        }
      }
      window.__pack3Ultra.aim = {
        setMode: (n) => reset(n - 1),
        getTarget: () => target ? { x: target.x, y: target.y, r: target.r, scale: target.scale } : null,
        getState: () => ({ mode: mode, score: score, hits: hits, shots: shots, streak: streak, bestStreak: bestStreak, overshoots: overshoots, over: over })
      };
      function accuracy() { return shots ? Math.round(hits / shots * 100) : 100; }
      function hud() {
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>Mode <b>' + MODES[mode] + '</b></span>' +
            '<span>⏱ <b>' + Math.ceil(left) + 's</b></span>' +
            '<span>🎯 ' + hits + '/' + shots + '</span>' +
            '<span>Accuracy <b>' + accuracy() + '%</b></span>' +
            '<span>' + (streak >= 2 ? '🔥 ' : '') + 'Streak <b>' + streak + '</b> ×' + multFor(streak).toFixed(1) + '</span>' +
            '<span>Overshoots <b>' + overshoots + '</b></span>' +
            '<span class="opacity-70">keys 1/2/3/4</span>' +
            (over ? '<span class="font-bold">Time!</span>' : '')
        }));
      }
      function easeOutBack(t) {
        const c1 = 1.70158, c3 = c1 + 1, u = t - 1;
        return 1 + c3 * u * u * u + c1 * u * u;
      }
      function spawn() {
        const prevX = target ? target.x : null, prevY = target ? target.y : null;
        let r = 14 + Math.random() * 16;
        let life = 1.4, vx = 0, vy = 0, speedBonus = 0;
        if (mode === 1) {
          life = 4;
          const a = Math.random() * Math.PI * 2, sp = 70 + Math.random() * 55;
          vx = Math.cos(a) * sp; vy = Math.sin(a) * sp;
          speedBonus = Math.round(Math.hypot(vx, vy) * 0.6);
        } else if (mode === 2) {
          r = 12 + Math.random() * 12;
          life = 2.2;
        }
        let x = r + 10 + Math.random() * (W - 2 * r - 20);
        let y = r + 10 + Math.random() * (H - 2 * r - 20);
        if (mode === 3) {
          // Flick: targets jump edge-to-center on alternating spawns.
          r = 12 + Math.random() * 6;
          life = 2.2;
          if (!flickAlt) {
            const edge = Math.floor(Math.random() * 4);
            if (edge === 0) { x = r + 8; y = 40 + Math.random() * (H - 80); }
            else if (edge === 1) { x = W - r - 8; y = 40 + Math.random() * (H - 80); }
            else if (edge === 2) { y = r + 8; x = 40 + Math.random() * (W - 80); }
            else { y = H - r - 8; x = 40 + Math.random() * (W - 80); }
          } else {
            x = W / 2 + (Math.random() - 0.5) * 130;
            y = H / 2 + (Math.random() - 0.5) * 100;
          }
          flickAlt = !flickAlt;
          if (prevX !== null) speedBonus = Math.min(90, Math.round(Math.hypot(x - prevX, y - prevY) * 0.22));
        }
        target = {
          x: x, y: y,
          r: r, life: life, maxLife: life, age: 0, scale: 0,
          vx: vx, vy: vy, phase: Math.random() * Math.PI * 2, speedBonus: speedBonus
        };
      }
      function reset(m) {
        if (m !== undefined) mode = m;
        left = TIME; score = 0; hits = 0; shots = 0; over = false; ripples = [];
        streak = 0; bestStreak = 0; overshoots = 0; parts = []; floats = []; flickAlt = false; lastPts = 0; lastMult = 1;
        spawn();
        hud();
      }
      reset(0);
      const onUp = (e) => {
        if (over) return;
        const p = api.pointerPos(e, v.canvas, W, H);
        shots++;
        const hr = target ? target.r * Math.max(0.2, target.scale) : 0;
        const dist = target ? Math.hypot(p.x - target.x, p.y - target.y) : Infinity;
        if (target && dist < hr) {
          hits++;
          streak++;
          if (streak > bestStreak) bestStreak = streak;
          lastMult = multFor(streak - 1);
          const sizePts = Math.max(40, Math.round(220 - target.r * 4));
          lastPts = Math.round((sizePts + (target.speedBonus || 0)) * lastMult);
          score += lastPts;
          spawnParts(target.x, target.y, 4 + Math.min(14, streak * 2));
          floats.push({ x: target.x, y: target.y - target.r - 6, text: '+' + lastPts + ' ×' + lastMult.toFixed(1), t: 0 });
          sfxTick(streak);
          ripples.push({ x: target.x, y: target.y, t: 0, ok: true });
          spawn();
        } else {
          if (target && dist < hr * 2.5) overshoots++;
          streak = 0;
          score = Math.max(0, score - 15);
          sfx(140, 0.1, 'sine', 0.05, 80);
          ripples.push({ x: p.x, y: p.y, t: 0, ok: false });
        }
        hud();
      };
      v.canvas.addEventListener('pointerup', onUp);
      return {
        onKey(key, down) {
          if (!down) return;
          if (sfxMuteKey(key)) { hud(); return; }
          if (key === '1') reset(0);
          else if (key === '2') reset(1);
          else if (key === '3') reset(2);
          else if (key === '4') reset(3);
        },
        step(dt) {
          ripples.forEach(r => { r.t += dt; });
          ripples = ripples.filter(r => r.t < 0.55);
          parts.forEach(p => { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vx *= 0.92; p.vy *= 0.92; });
          parts = parts.filter(p => p.t < p.life);
          floats.forEach(f => { f.t += dt; f.y -= 42 * dt; });
          floats = floats.filter(f => f.t < 0.9);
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
          // ULTRA hit particles + floating score text
          parts.forEach(p => {
            c.globalAlpha = Math.max(0, 1 - p.t / p.life);
            c.fillStyle = p.color;
            c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill();
            c.globalAlpha = 1;
          });
          floats.forEach(f => {
            c.globalAlpha = Math.max(0, 1 - f.t / 0.9);
            c.fillStyle = P.ok; c.font = 'bold 14px system-ui'; c.textAlign = 'center';
            c.fillText(f.text, f.x, f.y);
            c.globalAlpha = 1;
          });
          if (streak >= 2 && !over) {
            c.fillStyle = P.amber; c.font = 'bold 15px system-ui'; c.textAlign = 'right';
            c.fillText('🔥 ×' + streak + ' · ×' + multFor(streak).toFixed(1), W - 10, 20);
          }
          c.fillStyle = P.muted; c.font = '11px system-ui'; c.textAlign = 'left';
          c.fillText(MODES[mode] + ' · keys 1/2/3/4 · overshoots ' + overshoots, 10, H - 10);
          if (over) {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 24px system-ui'; c.textAlign = 'center';
            c.fillText('Time! ' + hits + '/' + shots + ' hits · ' + accuracy() + '%', W / 2, H / 2);
            c.font = '14px system-ui';
            c.fillText('best streak ' + bestStreak + ' · overshoots ' + overshoots, W / 2, H / 2 + 28);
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
      // ULTRA: PERFECT zone streak/bonus, particles, wind streaks.
      let bonus = 0, perfectStreak = 0, parts = [], floats = [], windParts = [];
      // Altitude sky zones: palettes interpolated by height (dawn->night).
      const SKY_STOPS = [
        { h: 0, name: 'Dawn', top: '#f9a8d4', mid: '#fde68a', bot: '#fef3c7' },
        { h: 15, name: 'Day', top: '#38bdf8', mid: '#bae6fd', bot: '#e0f2fe' },
        { h: 35, name: 'Sunset', top: '#7c3aed', mid: '#f97316', bot: '#fde68a' },
        { h: 60, name: 'Night', top: '#0f172a', mid: '#1e293b', bot: '#334155' }
      ];
      function hexRgb(hex) { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
      function lerpHex(a, b, t) {
        const A = hexRgb(a), B = hexRgb(b);
        return 'rgb(' + A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',') + ')';
      }
      function skyAt(height) {
        let a = SKY_STOPS[0], b = SKY_STOPS[SKY_STOPS.length - 1], t = 0;
        for (let i = 0; i < SKY_STOPS.length - 1; i++) {
          if (height >= SKY_STOPS[i].h && height <= SKY_STOPS[i + 1].h) {
            a = SKY_STOPS[i]; b = SKY_STOPS[i + 1];
            t = (height - a.h) / Math.max(1, b.h - a.h);
            break;
          }
        }
        if (height >= b.h && b === SKY_STOPS[SKY_STOPS.length - 1]) t = 1;
        return { name: t < 0.5 ? a.name : b.name, top: lerpHex(a.top, b.top, t), mid: lerpHex(a.mid, b.mid, t), bot: lerpHex(a.bot, b.bot, t), night: Math.max(0, Math.min(1, (height - 45) / 15)) };
      }
      function isPerfect() {
        if (over || !blocks || !moving) return false;
        const prev = blocks[blocks.length - 1];
        const pc = prev.x + prev.w / 2, mc = moving.x + moving.w / 2;
        return Math.abs(mc - pc) <= Math.max(5, prev.w * 0.06);
      }
      function spawnParts(x, y, n, color) {
        for (let i = 0; i < n; i++) {
          const a2 = Math.random() * Math.PI * 2, sp = 40 + Math.random() * 140;
          parts.push({ x: x, y: y, vx: Math.cos(a2) * sp, vy: Math.sin(a2) * sp - 40, t: 0, life: 0.45 + Math.random() * 0.35, color: color || '#fbbf24', r: 1.5 + Math.random() * 2.5 });
        }
      }
      window.__pack3Ultra.tower = {
        isPerfect: isPerfect,
        alignPerfect: () => { const prev = blocks[blocks.length - 1]; if (prev) moving.x = prev.x + prev.w / 2 - moving.w / 2; return isPerfect(); },
        drop: () => drop(),
        getState: () => ({ mode: mode, score: score, bonus: bonus, perfectStreak: perfectStreak, over: over, perfect: isPerfect() })
      };
      function reset(m) {
        if (m !== undefined) mode = m;
        blocks = [{ x: W / 2 - 70, w: 140 }];
        moving = { x: 0, w: 140, dir: 1 };
        score = 0; over = false;
        bonus = 0; perfectStreak = 0; parts = []; floats = []; windParts = [];
        gustIn = 2.5 + Math.random() * 3; gustLeft = 0;
        hud();
      }
      function hud() {
        const gust = mode === 1 && gustLeft > 0;
        api.setHud(api.hudLine({
          score: score, best: api.saveBest(score),
          extra: '<span>Mode <b>' + MODES[mode].name + '</b></span>' +
            '<span>Height <b>' + score + '</b></span>' +
            '<span>Bonus <b>' + bonus + '</b></span>' +
            (perfectStreak > 0 ? '<span>✨ Perfect ×' + perfectStreak + '</span>' : '') +
            '<span class="opacity-70">keys 1/2/3</span>' +
            (gust ? '<span class="font-bold">💨 gust ' + (gustDir > 0 ? '→' : '←') + '</span>' : '') +
            (over ? '<span class="font-bold">Tower fell at ' + score + '! Bonus ' + bonus + '</span>' : '')
        }));
      }
      reset(0);
      function drop() {
        if (over) return;
        const prev = blocks[blocks.length - 1];
        const px = moving.x, pw = moving.w;
        const left = Math.max(prev.x, px), right = Math.min(prev.x + prev.w, px + pw);
        if (right - left < 8) { over = true; perfectStreak = 0; sfx(160, 0.25, 'sawtooth', 0.05, 60); hud(); return; }
        const perfect = isPerfect();
        const dropY = H - 20 - (blocks.length + 1) * BH + Math.max(0, (blocks.length + 1) * BH - (H - 160));
        blocks.push({ x: left, w: right - left });
        score++;
        if (perfect) {
          perfectStreak++;
          const gained = 10 * perfectStreak;
          bonus += gained;
          spawnParts(px + pw / 2, dropY - 6, 16 + Math.min(14, perfectStreak * 3), '#fbbf24');
          floats.push({ x: px + pw / 2, y: dropY - 30, text: 'PERFECT +' + gained + ' ×' + perfectStreak, t: 0 });
          sfxArp();
        } else {
          perfectStreak = 0;
          sfxTick(Math.min(10, score % 11));
          spawnParts(px + pw / 2, dropY - 4, 5, '#94a3b8');
        }
        moving = { x: score % 2 ? W - (right - left) : 0, w: right - left, dir: score % 2 ? -1 : 1 };
        hud();
      }
      const onUp = () => drop();
      v.canvas.addEventListener('pointerup', onUp);
      const COLORS = ['#0d9488', '#0ea5e9', '#8b5cf6', '#e11d48', '#f59e0b'];
      return {
        onKey(key, down) {
          if (!down) return;
          if (sfxMuteKey(key)) { hud(); return; }
          if (key === ' ') drop();
          else if (key === '1') reset(0);
          else if (key === '2') reset(1);
          else if (key === '3') reset(2);
        },
        step(dt) {
          parts.forEach(p => { p.t += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 200 * dt; });
          parts = parts.filter(p => p.t < p.life);
          floats.forEach(f => { f.t += dt; f.y -= 36 * dt; });
          floats = floats.filter(f => f.t < 1.1);
          if (mode === 1 && !over) {
            if (Math.random() < (gustLeft > 0 ? 0.55 : 0.07)) {
              windParts.push({ x: gustDir > 0 ? -24 : W + 24, y: Math.random() * H * 0.82, len: 16 + Math.random() * 26, sp: (gustLeft > 0 ? 240 : 110) * gustDir, t: 0 });
            }
          }
          windParts.forEach(wp => { wp.t += dt; wp.x += wp.sp * dt; });
          windParts = windParts.filter(wp => wp.x > -60 && wp.x < W + 60 && wp.t < 3);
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
          const lift = Math.max(0, blocks.length * BH - (H - 160));
          // ULTRA altitude sky: gradient bands shift with height zones.
          const sky = skyAt(score);
          const grad = c.createLinearGradient(0, 0, 0, H);
          grad.addColorStop(0, sky.top); grad.addColorStop(0.55, sky.mid); grad.addColorStop(1, sky.bot);
          c.fillStyle = grad; c.fillRect(0, 0, W, H);
          const skyInk = sky.night > 0.5 ? '#f1f5f9' : '#334155';
          if (sky.night > 0.02) {
            c.fillStyle = '#ffffff';
            for (let i = 0; i < 46; i++) {
              const sx2 = (i * 73 + 31) % W, sy2 = (i * 41 + 17) % Math.round(H * 0.65);
              c.globalAlpha = sky.night * (0.35 + 0.65 * Math.abs(Math.sin(performance.now() / 900 + i)));
              c.beginPath(); c.arc(sx2, sy2, (i % 3) * 0.6 + 0.8, 0, 7); c.fill();
            }
            c.globalAlpha = 1;
          }
          // Wind particle streaks (Wind mode).
          if (windParts.length) {
            c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 2;
            windParts.forEach(wp => {
              c.beginPath(); c.moveTo(wp.x, wp.y); c.lineTo(wp.x - Math.sign(wp.sp || 1) * wp.len, wp.y); c.stroke();
            });
          }
          const groundY = H - 20;
          c.fillStyle = P.grid; c.globalAlpha = 0.75; c.fillRect(0, groundY, W, 20); c.globalAlpha = 1;
          // Height markers every 10 blocks on the side ruler.
          c.fillStyle = skyInk; c.strokeStyle = skyInk; c.lineWidth = 2; c.font = 'bold 10px system-ui'; c.textAlign = 'right';
          for (let m = 10; m <= score; m += 10) {
            const my2 = H - 20 - m * BH + lift;
            if (my2 < 14 || my2 > H - 24) continue;
            c.beginPath(); c.moveTo(W - 26, my2); c.lineTo(W - 8, my2); c.stroke();
            c.fillText(String(m), W - 30, my2 + 3);
          }
          blocks.forEach((b, i) => {
            const y = H - 20 - (i + 1) * BH + lift;
            c.fillStyle = COLORS[i % COLORS.length];
            c.fillRect(b.x, y, b.w, BH - 2);
          });
          if (!over) {
            const my = H - 20 - (blocks.length + 1) * BH + lift;
            // PERFECT zone highlight on the previous block's center.
            const prev = blocks[blocks.length - 1];
            const pcx = prev.x + prev.w / 2, prevTop = H - 20 - blocks.length * BH + lift;
            const perfectNow = isPerfect();
            const pulse = 0.3 + 0.22 * Math.sin(performance.now() / 170);
            c.globalAlpha = perfectNow ? Math.min(0.85, pulse + 0.3) : pulse * 0.55;
            c.fillStyle = '#fbbf24';
            c.fillRect(pcx - 7, prevTop - 40, 14, 40);
            c.globalAlpha = 1;
            c.fillStyle = COLORS[blocks.length % COLORS.length];
            c.globalAlpha = 0.85;
            c.fillRect(moving.x, my, moving.w, BH - 2);
            c.globalAlpha = 1;
            if (perfectNow) {
              c.fillStyle = '#92400e'; c.font = 'bold 12px system-ui'; c.textAlign = 'center';
              c.fillText('✨ PERFECT', pcx, prevTop - 46);
            }
            c.fillStyle = skyInk; c.font = '11px system-ui'; c.textAlign = 'left';
            let hint = MODES[mode].name + ' · height ' + score + ' · bonus ' + bonus + ' · keys 1/2/3';
            if (perfectNow) hint = '✨ PERFECT — drop now! · ' + hint;
            if (mode === 1 && gustLeft > 0) hint = '💨 gust ' + (gustDir > 0 ? '→' : '←') + ' · ' + hint;
            c.fillText(hint, 10, 18);
            c.textAlign = 'right';
            c.fillText(sky.name + ' zone · h ' + score, W - 10, 18);
          } else {
            c.fillStyle = 'rgba(0,0,0,0.45)'; c.fillRect(0, 0, W, H);
            c.fillStyle = '#fff'; c.font = 'bold 22px system-ui'; c.textAlign = 'center';
            c.fillText('Tower fell at ' + score + '!', W / 2, H / 2);
            c.font = '14px system-ui';
            c.fillText('bonus ' + bonus + ' · ' + skyAt(score).name + ' zone reached', W / 2, H / 2 + 26);
          }
          // ULTRA particles + floating PERFECT text.
          parts.forEach(p => {
            c.globalAlpha = Math.max(0, 1 - p.t / p.life);
            c.fillStyle = p.color;
            c.beginPath(); c.arc(p.x, p.y, p.r, 0, 7); c.fill();
            c.globalAlpha = 1;
          });
          floats.forEach(f => {
            c.globalAlpha = Math.max(0, 1 - f.t / 1.1);
            c.fillStyle = '#92400e'; c.font = 'bold 13px system-ui'; c.textAlign = 'center';
            c.fillText(f.text, f.x, f.y);
            c.globalAlpha = 1;
          });
        },
        destroy() { v.canvas.removeEventListener('pointerup', onUp); }
      };
    }
  });
})();
