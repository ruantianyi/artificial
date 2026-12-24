/* games_library_v91.js — v9.1 Games Library filter (9.1.html only, loaded before </body>).
 *
 * The 9.x inline renderGames() renders one chip per tag. v9.1 changes the rule:
 * only tags with >= 5 games get their own chip; every other category is
 * reachable through a "More categories" expandable button. This file defines
 * renderGames91() and lets it win over the inline renderer by (a) running last
 * (this script parses after the inline script, so its DOMContentLoaded listener
 * and its search/tab hooks run after the originals), (b) replacing the legacy
 * window.RenderGames88 export, and (c) re-rendering immediately at load.
 * Card markup and search semantics match the 9.x panel; 9.0.html never loads
 * this file and is untouched.
 */
(function () {
  'use strict';

  var TAG_THRESHOLD = 5;

  function $(id) { return document.getElementById(id); }

  function prettySlug(slug) {
    return String(slug).replace(/[-_]+/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); });
  }

  function normalizeGame91(g) {
    if (!g) return null;
    var slug = String(g.slug || g.id || g.file || g.href || '')
      .replace(/^games\//, '').replace(/\.html$/, '');
    if (!slug) return null;
    return {
      slug: slug,
      title: String(g.title || g.name || prettySlug(slug)),
      description: String(g.description || g.desc || g.about || ''),
      tags: Array.isArray(g.tags) ? g.tags.map(String) : []
    };
  }

  var activeTag91 = null;
  var showMoreCats91 = false;

  function chipButton(label, active, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'px-2.5 py-1 text-[11px] font-semibold rounded-full border transition ' +
      (active
        ? 'bg-rose-600 text-white border-rose-600'
        : 'bg-rose-500/10 border-rose-300/60 dark:border-rose-800 text-rose-700 dark:text-rose-300 hover:bg-rose-500/25');
    b.textContent = label;
    b.addEventListener('click', onClick);
    return b;
  }

  function renderGames91() {
    var grid = $('games-grid');
    var status = $('games-status');
    var chipsHost = $('games-tags');
    var searchEl = $('games-search');
    if (!grid) return;
    var games = [];
    var fromLibrary = false;
    if (Array.isArray(window.GamesLibrary) && window.GamesLibrary.length) {
      var list = window.GamesLibrary.map(normalizeGame91).filter(Boolean);
      if (list.length) { games = list; fromLibrary = true; }
    }
    var q = searchEl ? searchEl.value.trim().toLowerCase() : '';

    /* Tag census over the (unfiltered) list. */
    var counts = {};
    games.forEach(function (g) {
      g.tags.forEach(function (t) { counts[t] = (counts[t] || 0) + 1; });
    });
    var mainTags = Object.keys(counts).filter(function (t) { return counts[t] >= TAG_THRESHOLD; }).sort();
    var otherTags = Object.keys(counts).filter(function (t) { return counts[t] < TAG_THRESHOLD; }).sort();
    if (activeTag91 && !counts[activeTag91]) activeTag91 = null;

    if (chipsHost) {
      chipsHost.innerHTML = '';
      mainTags.forEach(function (t) {
        chipsHost.appendChild(chipButton(t + ' (' + counts[t] + ')', activeTag91 === t, function () {
          activeTag91 = (activeTag91 === t) ? null : t;
          renderGames91();
        }));
      });
      if (otherTags.length) {
        var more = chipButton((showMoreCats91 ? 'Fewer categories' : 'More categories (' + otherTags.length + ')'),
          false, function () {
            showMoreCats91 = !showMoreCats91;
            renderGames91();
          });
        chipsHost.appendChild(more);
        if (showMoreCats91) {
          otherTags.forEach(function (t) {
            chipsHost.appendChild(chipButton(t + ' (' + counts[t] + ')', activeTag91 === t, function () {
              activeTag91 = (activeTag91 === t) ? null : t;
              renderGames91();
            }));
          });
        }
      }
    }

    var filtered = games.filter(function (g) {
      if (activeTag91 && g.tags.indexOf(activeTag91) === -1) return false;
      if (!q) return true;
      var hay = (g.title + ' ' + g.description + ' ' + g.tags.join(' ') + ' ' + g.slug).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    grid.innerHTML = '';
    filtered.forEach(function (g) {
      var a = document.createElement('a');
      a.href = 'games/' + g.slug + '.html';
      a.target = '_blank';
      a.rel = 'noopener';
      a.className = 'block rounded-2xl border border-slate-200/70 dark:border-slate-800 bg-white/50 dark:bg-slate-950/50 p-4 hover:shadow-md hover:border-rose-400/60 transition';
      var ttl = document.createElement('div');
      ttl.className = 'font-bold text-sm text-slate-800 dark:text-slate-100';
      ttl.textContent = g.title;
      a.appendChild(ttl);
      if (g.description) {
        var d = document.createElement('div');
        d.className = 'text-xs text-slate-600 dark:text-slate-300 mt-1';
        d.textContent = g.description;
        a.appendChild(d);
      }
      if (g.tags.length) {
        var tr = document.createElement('div');
        tr.className = 'flex flex-wrap gap-1 mt-2';
        g.tags.forEach(function (t) {
          var s = document.createElement('span');
          s.className = 'px-1.5 py-0.5 text-[10px] font-semibold rounded-full bg-rose-500/10 border border-rose-300/40 dark:border-rose-800/60 text-rose-700 dark:text-rose-300';
          s.textContent = t;
          tr.appendChild(s);
        });
        a.appendChild(tr);
      }
      var hint = document.createElement('div');
      hint.className = 'text-[10px] mt-2 opacity-60';
      hint.textContent = 'games/' + g.slug + '.html \u2014 opens in a new tab';
      a.appendChild(hint);
      grid.appendChild(a);
    });
    if (!filtered.length) {
      var empty = document.createElement('div');
      empty.className = 'text-xs text-slate-500 dark:text-slate-400 p-3';
      empty.textContent = fromLibrary
        ? 'No games match the current search and tag filters.'
        : 'Games library not loaded yet (games/games_library.js missing).';
      grid.appendChild(empty);
    }
    if (status) {
      status.textContent = fromLibrary
        ? filtered.length + ' of ' + games.length + ' games (v9.1: tags with \u22655 games shown, rest under More categories)'
        : 'games library loading \u2014 games/games_library.js not found yet.';
    }
  }

  /* Keep the legacy export pointing at the v9.1 renderer for API compat. */
  try { window.RenderGames88 = renderGames91; } catch (e) {}
  window.RenderGames91 = renderGames91;
  window.Games91 = {
    threshold: TAG_THRESHOLD,
    render: renderGames91,
    getActiveTag: function () { return activeTag91; }
  };

  /* Run last so the v9.1 chips/grid are what the user sees. */
  renderGames91();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderGames91);
  }
  var gs = $('games-search');
  if (gs) gs.addEventListener('input', function () { renderGames91(); });
  var gb = $('tab-btn-games');
  if (gb) gb.addEventListener('click', function () { window.setTimeout(renderGames91, 60); });
})();
