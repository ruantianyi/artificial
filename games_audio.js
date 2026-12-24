/* Anthocyan games_audio.js - central audio + display controls for ALL games.
   Rules (Tianyi): SFX OFF by default; visible SFX/Music toggle buttons persist
   in localStorage 'anthocyan_game_audio' {sfx,music} (default both false);
   generative music loops >=5 min, a different track per game (seed = slug);
   every game gets Fullscreen + Maximize-to-window buttons.
   Load BEFORE games_arcade.js / packs so the AudioContext gate is in place
   before any pack creates a context (packs create theirs lazily on gesture).
   No autoplay: nothing is created/resumed until a user gesture, so testing
   browsers (incl. --mute-audio) stay silent with the defaults. */
(function () {
  'use strict';
  var KEY = 'anthocyan_game_audio';
  function loadState() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return { sfx: false, music: false };
      var p = JSON.parse(raw);
      return { sfx: !!(p && p.sfx), music: !!(p && p.music) };
    } catch (e) { return { sfx: false, music: false }; }
  }
  var state = loadState();
  var currentSlug = 'menu';
  var hasGesture = false;
  var maximized = false;
  function saveState() {
    try { localStorage.setItem(KEY, JSON.stringify({ sfx: state.sfx, music: state.music })); } catch (e) { /* storage unavailable */ }
  }
  function hashSlug(s) {
    var h = 2166136261 >>> 0;
    s = String(s || 'game');
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      var t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  // ---------------- AudioContext gate (SFX) ----------------
  // Every non-music context created through window.AudioContext is registered.
  // While SFX is off its resume() is a no-op and it is suspended, so a pack
  // "playing" a sound produces zero audible output even if its own mute flag
  // were on. The music engine uses the original constructor + __gaMusic mark.
  var OrigAC = window.AudioContext || null;
  var OrigWAC = window.webkitAudioContext || null;
  var sfxContexts = [];
  function gateContext(ctx) {
    if (!ctx || ctx.__gaGated) return ctx;
    try {
      ctx.__gaGated = true;
      if (!ctx.__gaMusic) sfxContexts.push(ctx);
      var origResume = ctx.resume ? ctx.resume.bind(ctx) : null;
      var origSuspend = ctx.suspend ? ctx.suspend.bind(ctx) : null;
      ctx.__gaOrigResume = origResume;
      if (origResume) {
        ctx.resume = function () {
          var allowed = ctx.__gaMusic ? state.music : state.sfx;
          if (!allowed) return Promise.resolve();
          try { return origResume(); } catch (e) { return Promise.resolve(); }
        };
      }
      if (origSuspend) ctx.__gaOrigSuspend = origSuspend;
      var allowedNow = ctx.__gaMusic ? state.music : state.sfx;
      if (!allowedNow && origSuspend && ctx.state === 'running') {
        try { var p = origSuspend(); if (p && p.catch) p.catch(function () {}); } catch (e) { /* ignore */ }
      }
    } catch (e) { /* ignore */ }
    return ctx;
  }
  function wrapConstructor(Orig) {
    if (!Orig || Orig.__gaWrapped) return Orig;
    function WrappedAudioContext() {
      var args = Array.prototype.slice.call(arguments);
      var ctx = Reflect.construct(Orig, args);
      return gateContext(ctx);
    }
    WrappedAudioContext.prototype = Orig.prototype;
    WrappedAudioContext.__gaWrapped = true;
    WrappedAudioContext.__gaOriginal = Orig;
    return WrappedAudioContext;
  }
  try {
    if (OrigAC) window.AudioContext = wrapConstructor(OrigAC);
    if (OrigWAC && OrigWAC !== OrigAC) window.webkitAudioContext = wrapConstructor(OrigWAC);
    else if (OrigWAC) window.webkitAudioContext = window.AudioContext;
  } catch (e) { /* WebAudio unavailable: games already guard for that */ }
  function applySfxGate() {
    sfxContexts.forEach(function (ctx) {
      try {
        if (!ctx || ctx.__gaMusic) return;
        if (!state.sfx && ctx.state === 'running' && ctx.__gaOrigSuspend) {
          var p = ctx.__gaOrigSuspend(); if (p && p.catch) p.catch(function () {});
        } else if (state.sfx && hasGesture && ctx.state === 'suspended' && ctx.__gaOrigResume) {
          var q = ctx.__gaOrigResume(); if (q && q.catch) q.catch(function () {});
        }
      } catch (e) { /* ignore */ }
    });
  }
  function emitChange() {
    var detail = { sfx: state.sfx, music: state.music, slug: currentSlug };
    try { window.dispatchEvent(new CustomEvent('gamesaudiochange', { detail: detail })); } catch (e) { /* ignore */ }
    try { document.dispatchEvent(new CustomEvent('gamesaudiochange', { detail: detail })); } catch (e) { /* ignore */ }
    refreshBar();
  }
  // ---------------- Generative music engine ----------------
  // Loop math: 64 chords x 8 beats/chord x 60/tempo, tempo in [72,96]
  //   => loopSeconds in [320, 426.7]s, always >= 300s (5 min) before repeat.
  // 16 eighth-note steps/chord => 1024 steps; stepDur = 60/tempo/2.
  var SCALES = [
    { name: 'major', steps: [0, 2, 4, 5, 7, 9, 11] },
    { name: 'natural-minor', steps: [0, 2, 3, 5, 7, 8, 10] },
    { name: 'dorian', steps: [0, 2, 3, 5, 7, 9, 10] },
    { name: 'lydian', steps: [0, 2, 4, 6, 7, 9, 11] },
    { name: 'mixolydian', steps: [0, 2, 4, 5, 7, 9, 10] },
    { name: 'harmonic-minor', steps: [0, 2, 3, 5, 7, 8, 11] },
    { name: 'major-pentatonic', steps: [0, 2, 4, 7, 9, 12, 14] },
    { name: 'minor-pentatonic', steps: [0, 3, 5, 7, 10, 12, 15] }
  ];
  var WAVES = ['sine', 'triangle', 'square', 'sawtooth'];
  var CHORDS = 64, BEATS_PER_CHORD = 8, STEPS_PER_CHORD = 16;
  var trackCache = {};
  function buildTrack(slug) {
    if (trackCache[slug]) return trackCache[slug];
    var seed = hashSlug(slug);
    var rnd = mulberry32(seed);
    var scale = SCALES[Math.floor(rnd() * SCALES.length)];
    var rootMidi = 45 + Math.floor(rnd() * 13); // A2..A3
    var tempo = 72 + Math.floor(rnd() * 25); // 72..96 BPM
    var wave = WAVES[Math.floor(rnd() * WAVES.length)];
    var bassWave = WAVES[Math.floor(rnd() * WAVES.length)];
    if (bassWave === wave) bassWave = WAVES[(WAVES.indexOf(wave) + 1) % WAVES.length];
    var degrees = [0, 5, 3, 4, 0, 4, 5, 3];
    var prog = [];
    var deg = Math.floor(rnd() * scale.steps.length);
    for (var i = 0; i < CHORDS; i++) {
      prog.push(deg);
      deg = degrees[Math.floor(rnd() * degrees.length)];
      if (rnd() < 0.3) deg = (deg + (rnd() < 0.5 ? 1 : scale.steps.length - 1)) % scale.steps.length;
    }
    var totalSteps = CHORDS * STEPS_PER_CHORD;
    var melody = new Array(totalSteps).fill(null);
    var walk = Math.floor(rnd() * scale.steps.length) + 7;
    for (var s = 0; s < totalSteps; s++) {
      if (rnd() < 0.22) { melody[s] = null; continue; }
      walk += Math.floor(rnd() * 5) - 2;
      walk = Math.max(0, Math.min(scale.steps.length * 2 - 1, walk));
      melody[s] = rootMidi + 12 + scale.steps[walk % scale.steps.length] + 12 * Math.floor(walk / scale.steps.length);
    }
    var stepDur = 60 / tempo / 2;
    var track = {
      slug: slug, seed: seed, scaleName: scale.name, stepsArr: scale.steps,
      rootMidi: rootMidi, tempo: tempo, waveform: wave, bassWaveform: bassWave,
      chords: CHORDS, beatsPerChord: BEATS_PER_CHORD, stepsPerChord: STEPS_PER_CHORD,
      totalSteps: totalSteps, stepDur: stepDur,
      loopSeconds: totalSteps * stepDur, progression: prog, melody: melody
    };
    trackCache[slug] = track;
    return track;
  }
  function midiHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  var musicCtx = null, musicGain = null, musicTimer = null;
  var musicStep = 0, musicNextTime = 0, musicTrack = null;
  function ensureMusicCtx() {
    var Orig = OrigAC || OrigWAC;
    if (!Orig) return null;
    if (!musicCtx) {
      try {
        musicCtx = new Orig();
        musicCtx.__gaMusic = true;
        gateContext(musicCtx);
        musicGain = musicCtx.createGain();
        musicGain.gain.value = 0.14;
        musicGain.connect(musicCtx.destination);
      } catch (e) { musicCtx = null; return null; }
    }
    return musicCtx;
  }
  function playNote(freq, t, dur, type, vol, dest) {
    try {
      var o = musicCtx.createOscillator(), g = musicCtx.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); g.connect(dest || musicGain);
      o.start(t); o.stop(t + dur + 0.05);
    } catch (e) { /* ignore */ }
  }
  function scheduleStep(step, t) {
    var tr = musicTrack; if (!tr) return;
    var chordIdx = Math.floor(step / STEPS_PER_CHORD);
    var inChord = step % STEPS_PER_CHORD;
    var deg = tr.progression[chordIdx];
    var root = tr.rootMidi + tr.stepsArr[deg % tr.stepsArr.length];
    var chordDur = tr.stepDur * STEPS_PER_CHORD;
    if (inChord === 0) {
      [0, 2, 4].forEach(function (off) {
        var idx = (deg + off) % tr.stepsArr.length;
        var oct = Math.floor((deg + off) / tr.stepsArr.length);
        playNote(midiHz(tr.rootMidi + 12 + tr.stepsArr[idx] + 12 * oct), t, chordDur * 0.95, tr.waveform, 0.035);
      });
    }
    if (inChord % 8 === 0) playNote(midiHz(root), t, tr.stepDur * 6, tr.bassWaveform, 0.09);
    var mel = tr.melody[step];
    if (mel !== null && mel !== undefined) playNote(midiHz(mel), t, tr.stepDur * 0.9, tr.waveform, 0.06);
  }
  function musicTick() {
    if (!musicCtx || !musicTrack) return;
    while (musicNextTime < musicCtx.currentTime + 0.25) {
      scheduleStep(musicStep, Math.max(musicNextTime, musicCtx.currentTime + 0.02));
      musicNextTime += musicTrack.stepDur;
      musicStep = (musicStep + 1) % musicTrack.totalSteps;
    }
  }
  function startMusic() {
    if (!state.music || !hasGesture) return false;
    var ctx = ensureMusicCtx(); if (!ctx) return false;
    musicTrack = buildTrack(currentSlug);
    try {
      if (ctx.state === 'suspended' && ctx.__gaOrigResume) {
        var p = ctx.__gaOrigResume(); if (p && p.catch) p.catch(function () {});
      }
    } catch (e) { /* ignore */ }
    if (musicTimer) return true;
    musicStep = 0;
    musicNextTime = ctx.currentTime + 0.06;
    musicTimer = setInterval(musicTick, 100);
    musicTick();
    return true;
  }
  function stopMusic() {
    if (musicTimer) { clearInterval(musicTimer); musicTimer = null; }
    if (musicCtx && musicCtx.__gaOrigSuspend && musicCtx.state === 'running') {
      try { var p = musicCtx.__gaOrigSuspend(); if (p && p.catch) p.catch(function () {}); } catch (e) { /* ignore */ }
    }
  }
  function setSlug(slug) {
    if (!slug) return;
    var changed = slug !== currentSlug;
    currentSlug = String(slug);
    if (changed && state.music && hasGesture) { stopMusic(); musicStep = 0; startMusic(); }
    refreshBar();
  }
  // ---------------- State setters ----------------
  function setSfx(on) {
    state.sfx = !!on; saveState();
    if (state.sfx) hasGesture = true;
    applySfxGate(); emitChange();
  }
  function setMusic(on) {
    state.music = !!on; saveState();
    if (state.music) { hasGesture = true; startMusic(); } else stopMusic();
    emitChange();
  }
  // ---------------- Control bar ----------------
  var CSS = '.ga-bar{display:flex;gap:6px;justify-content:flex-end;align-items:center;flex-wrap:wrap;margin:4px 0 6px;position:relative;z-index:60}'
    + '.ga-bar button{font:600 11px/1 system-ui,sans-serif;padding:6px 9px;border-radius:999px;border:1px solid rgba(100,116,139,.5);background:rgba(255,255,255,.92);color:#0f172a;cursor:pointer;white-space:nowrap}'
    + '.dark .ga-bar button{background:rgba(15,23,42,.92);color:#f1f5f9}'
    + '.ga-bar button[aria-pressed="true"]{border-color:#0d9488;background:#ccfbf1;color:#134e4a}'
    + '.dark .ga-bar button[aria-pressed="true"]{background:#134e4a;color:#ccfbf1}'
    + '#arcade-arena.ga-maximized{width:100vw!important;height:100vh!important;max-width:100vw!important;max-height:100vh!important;box-sizing:border-box;overflow:auto;display:flex;align-items:center;justify-content:center;background:inherit}'
    + '#arcade-arena.ga-maximized canvas{max-height:calc(100vh - 24px)!important}'
    + 'main.ga-maximized,div.ga-maximized{width:100vw!important;max-width:100vw!important}'
    + '@media (max-width:640px){.ga-bar{justify-content:flex-end}.ga-bar button{padding:5px 7px;font-size:10px}}';
  var styleInjected = false;
  function injectStyle() {
    if (styleInjected || !document.head) return;
    var st = document.createElement('style');
    st.id = 'ga-style'; st.textContent = CSS;
    document.head.appendChild(st); styleInjected = true;
  }
  function gameContainer() {
    return document.getElementById('arcade-arena')
      || document.querySelector('[data-game-container]') || document.querySelector('main') || document.body;
  }
  function findBarHost() {
    var arena = document.getElementById('arcade-arena');
    if (arena && arena.parentNode) return { host: arena.parentNode, arena: arena };
    var main = document.querySelector('main');
    if (main) return { host: main, arena: main };
    return { host: document.body, arena: document.body };
  }
  function makeBtn(label, ga, pressed) {
    var b = document.createElement('button');
    b.type = 'button'; b.textContent = label;
    b.setAttribute('data-ga', ga);
    if (pressed !== null && pressed !== undefined) b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    return b;
  }
  function refreshBar() {
    var bars = document.querySelectorAll('.ga-bar');
    bars.forEach(function (bar) {
      var s = bar.querySelector('[data-ga="sfx"]');
      var m = bar.querySelector('[data-ga="music"]');
      var x = bar.querySelector('[data-ga="maximize"]');
      if (s) { s.textContent = 'SFX: ' + (state.sfx ? 'On' : 'Off'); s.setAttribute('aria-pressed', state.sfx ? 'true' : 'false'); }
      if (m) { m.textContent = 'Music: ' + (state.music ? 'On' : 'Off'); m.setAttribute('aria-pressed', state.music ? 'true' : 'false'); }
      if (x) x.textContent = maximized ? 'Restore' : 'Maximize';
    });
  }
  function ensureBar() {
    if (!document.body) return;
    injectStyle();
    var found = findBarHost();
    var host = found.host, arena = found.arena;
    if (!host) return;
    var existing = host.querySelector(':scope > .ga-bar') || document.querySelector('.ga-bar');
    if (existing) { refreshBar(); return existing; }
    var bar = document.createElement('div');
    bar.className = 'ga-bar'; bar.setAttribute('role', 'toolbar'); bar.setAttribute('aria-label', 'Game audio and display');
    var bSfx = makeBtn('SFX: ' + (state.sfx ? 'On' : 'Off'), 'sfx', state.sfx);
    var bMusic = makeBtn('Music: ' + (state.music ? 'On' : 'Off'), 'music', state.music);
    var bFull = makeBtn('Fullscreen', 'fullscreen', null);
    var bMax = makeBtn(maximized ? 'Restore' : 'Maximize', 'maximize', maximized);
    bSfx.addEventListener('click', function () { setSfx(!state.sfx); });
    bMusic.addEventListener('click', function () { setMusic(!state.music); });
    bFull.addEventListener('click', function () { toggleFullscreen(); });
    bMax.addEventListener('click', function () { toggleMaximize(); });
    bar.appendChild(bSfx); bar.appendChild(bMusic); bar.appendChild(bFull); bar.appendChild(bMax);
    if (arena && arena.parentNode === host && host.contains(arena)) host.insertBefore(bar, arena);
    else host.insertBefore(bar, host.firstChild);
    return bar;
  }
  function toggleFullscreen() {
    var elx = gameContainer(); if (!elx) return Promise.resolve(false);
    try {
      if (document.fullscreenElement) return document.exitFullscreen();
      if (elx.requestFullscreen) { var p = elx.requestFullscreen(); if (p && p.catch) p.catch(function () {}); return p; }
      if (elx.webkitRequestFullscreen) elx.webkitRequestFullscreen();
    } catch (e) { /* headless may refuse */ }
    return Promise.resolve(false);
  }
  function toggleMaximize(force) {
    var elx = gameContainer(); if (!elx) return maximized;
    maximized = (typeof force === 'boolean') ? force : !maximized;
    try {
      if (maximized) elx.classList.add('ga-maximized'); else elx.classList.remove('ga-maximized');
      elx.setAttribute('data-ga-maximized', maximized ? 'true' : 'false');
    } catch (e) { /* ignore */ }
    refreshBar();
    return maximized;
  }
  // ---------------- ARCADE hook + observers ----------------
  var arcadeHooked = false;
  function hookArcade() {
    if (arcadeHooked || !window.ARCADE || !window.ARCADE.launch) return;
    var origLaunch = window.ARCADE.launch;
    window.ARCADE.launch = function (id) {
      setSlug(id);
      var r = origLaunch.apply(this, arguments);
      try { ensureBar(); } catch (e) { /* ignore */ }
      if (state.music && hasGesture) startMusic();
      return r;
    };
    var origMenu = window.ARCADE.menu;
    if (origMenu) window.ARCADE.menu = function () { var r = origMenu.apply(this, arguments); try { ensureBar(); } catch (e) {} return r; };
    arcadeHooked = true;
  }
  function inferSlugFromPage() {
    try {
      var p = (location.pathname || '').split('/').pop() || '';
      var s = p.replace(/\.html?$/i, '');
      if (s && s !== '9.0' && s !== '9.1' && s !== 'index') currentSlug = s;
    } catch (e) { /* ignore */ }
  }
  function onGesture() {
    if (hasGesture) return;
    hasGesture = true;
    if (state.music) startMusic();
    if (state.sfx) applySfxGate();
  }
  window.addEventListener('pointerdown', onGesture, true);
  window.addEventListener('keydown', onGesture, true);
  window.addEventListener('touchstart', onGesture, { capture: true, passive: true });
  function boot() {
    inferSlugFromPage(); injectStyle(); ensureBar(); hookArcade();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  var hookTimer = setInterval(function () { hookArcade(); if (arcadeHooked) { /* keep checking bar after launches clear arena siblings */ } }, 250);
  setTimeout(function () { clearInterval(hookTimer); }, 30000);
  try {
    var mo = new MutationObserver(function () {
      if (!document.querySelector('.ga-bar') && document.getElementById('arcade-arena')) ensureBar();
      hookArcade();
    });
    var startObs = function () { if (document.body) mo.observe(document.body, { childList: true, subtree: true }); };
    if (document.body) startObs(); else document.addEventListener('DOMContentLoaded', startObs);
  } catch (e) { /* ignore */ }
  document.addEventListener('fullscreenchange', function () { refreshBar(); });
  // ---------------- Public API ----------------
  window.GamesAudio = {
    KEY: KEY,
    get state() { return { sfx: state.sfx, music: state.music, slug: currentSlug }; },
    sfxEnabled: function () { return state.sfx; },
    musicEnabled: function () { return state.music; },
    isSfxEnabled: function () { return state.sfx; },
    setSfx: setSfx, setMusic: setMusic,
    toggleSfx: function () { setSfx(!state.sfx); return state.sfx; },
    toggleMusic: function () { setMusic(!state.music); return state.music; },
    setSlug: setSlug, getSlug: function () { return currentSlug; },
    hashSlug: hashSlug,
    buildTrack: buildTrack,
    getTrackInfo: function (slug) {
      var t = buildTrack(slug || currentSlug);
      return { slug: t.slug, seed: t.seed, scale: t.scaleName, rootMidi: t.rootMidi, tempo: t.tempo, waveform: t.waveform, bassWaveform: t.bassWaveform, chords: t.chords, beatsPerChord: t.beatsPerChord, stepsPerChord: t.stepsPerChord, totalSteps: t.totalSteps, loopSeconds: t.loopSeconds, progressionLength: t.progression.length };
    },
    startMusic: startMusic, stopMusic: stopMusic,
    isMusicPlaying: function () { return !!musicTimer && !!musicCtx && musicCtx.state === 'running'; },
    musicState: function () { return musicCtx ? musicCtx.state : 'none'; },
    contextStates: function () {
      var out = sfxContexts.map(function (c) { return c.state; });
      if (musicCtx) out.push('music:' + musicCtx.state);
      return out;
    },
    ensureBar: ensureBar, refreshBar: refreshBar,
    toggleFullscreen: toggleFullscreen, toggleMaximize: toggleMaximize,
    isMaximized: function () { return maximized; },
    _sfxContexts: sfxContexts
  };
})();
