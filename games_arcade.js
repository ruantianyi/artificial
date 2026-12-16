/* Anthocyan AI 8.1 arcade shell: picker, HUD, loop/input/storage helpers, game registry. */
(function () {
  'use strict';
  const BEST_KEY = 'anthocyan_arcade_best_v1';
  function loadBest() {
    try { return JSON.parse(localStorage.getItem(BEST_KEY) || '{}'); }
    catch (e) { return {}; }
  }
  function saveBest(b) {
    try { localStorage.setItem(BEST_KEY, JSON.stringify(b)); } catch (e) { /* ignore */ }
  }
  const GAMES = {};
  let current = null;
  let rafId = 0;
  let lastT = 0;

  function el(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s === null || s === undefined ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function stopLoop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
    if (current && current.destroy) {
      try { current.destroy(); } catch (e) { /* ignore */ }
    }
    current = null;
    document.removeEventListener('keydown', onKey, true);
    document.removeEventListener('keyup', onKeyUp, true);
  }
  function onKey(e) {
    if (current && current.onKey) {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
      try { current.onKey(e.key, true); } catch (err) { /* ignore */ }
    }
  }
  function onKeyUp(e) {
    if (current && current.onKey) {
      try { current.onKey(e.key, false); } catch (err) { /* ignore */ }
    }
  }
  function loop(t) {
    if (!current) return;
    const dt = Math.min(0.05, (t - lastT) / 1000 || 0.016);
    lastT = t;
    try {
      if (current.step && !current.paused) current.step(dt);
      if (current.draw) current.draw();
    } catch (e) { /* keep arcade alive */ }
    rafId = requestAnimationFrame(loop);
  }

  // Shared canvas helper: crisp HiDPI canvas with theme-aware ink.
  function makeCanvas(arena, w, h) {
    arena.innerHTML = '';
    const c = document.createElement('canvas');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    c.width = w * dpr; c.height = h * dpr;
    c.style.width = '100%';
    c.style.maxWidth = w + 'px';
    c.style.aspectRatio = w + ' / ' + h;
    c.style.borderRadius = '12px';
    c.style.touchAction = 'none';
    const ctx = c.getContext('2d');
    ctx.scale(dpr, dpr);
    arena.appendChild(c);
    return { canvas: c, ctx: ctx, w: w, h: h };
  }
  function themeInk() {
    const dark = document.documentElement.classList.contains('dark');
    return dark ? { bg: '#0f172a', grid: '#1e293b', ink: '#f1f5f9', muted: '#94a3b8', faint: '#475569', accent: '#2dd4bf', rose: '#fb7185', sky: '#38bdf8', amber: '#fbbf24', indigo: '#818cf8', violet: '#a78bfa', ok: '#4ade80', bad: '#f87171', panel: '#1e293b', line: '#334155' }
      : { bg: '#f8fafc', grid: '#e2e8f0', ink: '#0f172a', muted: '#64748b', faint: '#94a3b8', accent: '#0d9488', rose: '#e11d48', sky: '#0284c7', amber: '#d97706', indigo: '#4f46e5', violet: '#7c3aed', ok: '#16a34a', bad: '#dc2626', panel: '#f1f5f9', line: '#e2e8f0' };
  }
  function pointerPos(evt, canvas, w, h) {
    const r = canvas.getBoundingClientRect();
    const cx = (evt.touches && evt.touches[0] ? evt.touches[0].clientX : evt.clientX);
    const cy = (evt.touches && evt.touches[0] ? evt.touches[0].clientY : evt.clientY);
    return { x: (cx - r.left) / r.width * w, y: (cy - r.top) / r.height * h };
  }

  function setHud(html) {
    const hud = el('arcade-hud');
    if (hud) hud.innerHTML = html;
  }
  function hudLine(g, state) {
    return '<div class="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs">' +
      '<span class="font-bold text-slate-800 dark:text-slate-100">' + esc(g.name) + '</span>' +
      '<span>Score <b class="font-mono">' + esc(String(state.score || 0)) + '</b></span>' +
      '<span class="opacity-70">Best <b class="font-mono">' + esc(String(state.best || 0)) + '</b></span>' +
      (state.extra || '') +
      '<span class="ml-auto flex gap-2">' +
      '<button onclick="ARCADE.pause()" class="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold">Pause</button>' +
      '<button onclick="ARCADE.restart()" class="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold">Restart</button>' +
      '<button onclick="ARCADE.menu()" class="px-3 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold">Menu</button>' +
      '</span></div>';
  }

  function menu() {
    stopLoop();
    const arena = el('arcade-arena');
    if (arena) arena.innerHTML = '<p class="text-sm opacity-70">Pick a game above. Scores save per game in this browser. Keyboard and touch supported.</p>';
    setHud('<p class="text-xs opacity-70">' + Object.keys(GAMES).length + ' games · canvas arcade · progress autosaves · keys 1-4 switch modes in many games</p>');
    renderPicker();
  }
  function renderPicker() {
    const picker = el('arcade-picker');
    if (!picker) return;
    const best = loadBest();
    picker.innerHTML = '';
    Object.keys(GAMES).forEach(id => {
      const g = GAMES[id];
      const b = document.createElement('button');
      b.className = 'p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/60 hover:border-teal-500/60 hover:bg-teal-500/5 text-left transition group';
      b.innerHTML = '<div class="text-xl mb-1">' + g.icon + '</div>' +
        '<div class="text-xs font-bold text-slate-800 dark:text-slate-100">' + esc(g.name) + '</div>' +
        '<div class="text-[10px] opacity-70 mt-0.5">' + esc(g.desc) + '</div>' +
        '<div class="text-[10px] font-mono mt-1 opacity-70">best ' + esc(String(best[id] || 0)) + '</div>';
      b.onclick = () => launch(id);
      picker.appendChild(b);
    });
  }
  function launch(id) {
    const g = GAMES[id];
    if (!g) return;
    stopLoop();
    const arena = el('arcade-arena');
    if (!arena) return;
    const best = loadBest();
    const api = {
      arena: arena, setHud: setHud, hudLine: (st) => hudLine(g, st),
      makeCanvas: (w, h) => makeCanvas(arena, w, h),
      themeInk: themeInk, pointerPos: pointerPos, esc: esc,
      best: best[id] || 0,
      saveBest(score) {
        const b = loadBest();
        if (score > (b[id] || 0)) { b[id] = score; saveBest(b); }
        return Math.max(score, b[id] || 0);
      }
    };
    try {
      current = g.init(api) || {};
    } catch (e) {
      arena.innerHTML = '<p class="text-sm text-rose-500">This game failed to start: ' + esc(e.message) + '</p>';
      return;
    }
    current.id = id;
    document.addEventListener('keydown', onKey, true);
    document.addEventListener('keyup', onKeyUp, true);
    lastT = performance.now();
    rafId = requestAnimationFrame(loop);
    renderPicker();
  }

  window.ARCADE = {
    register(id, def) { GAMES[id] = def; },
    launch: launch, menu: menu,
    pause() {
      if (!current) return;
      current.paused = !current.paused;
      if (current.draw) { try { current.draw(); } catch (e) { /* ignore */ } }
    },
    restart() { if (current && current.id) launch(current.id); },
    gameIds() { return Object.keys(GAMES); }
  };
  document.addEventListener('DOMContentLoaded', () => { renderPicker(); menu(); });
  if (document.readyState !== 'loading') { renderPicker(); menu(); }
})();
