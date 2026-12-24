/* games_4dttt.js — v9.1 Games tab additions (9.1.html only, loaded before </body>).
 *
 * Part 1: Rock-Paper-Scissors Simple / Expert modes.
 *   The 9.x inline playRPS() is Markov-based. v9.1 keeps that UI but dispatches:
 *   - Simple: the AI throw is uniform random ("current random").
 *   - Expert: predicts the user's next throw from history with a blend of overall
 *     throw frequency and the order-1 Markov transition row, then counters it.
 *   Scores, the transition-matrix display, persistence and lifetime stats all keep
 *     working because the dispatcher updates the same globals and calls the same
 *     UI helpers. The existing win-rate readout (#rps-rate) is the Expert
 *     win-rate display.
 *   The override installs on DOMContentLoaded (after the inline init rebinds the
 *   original), so 9.0.html — which never loads this file — is unaffected.
 */
(function () {
  'use strict';

  /* ---------- shared toggle-button styling ---------- */
  var BTN_BASE = 'px-2.5 py-1 rounded-full border font-semibold transition ';
  var BTN_ON = BTN_BASE + 'bg-indigo-600 text-white border-indigo-600';
  var BTN_OFF = BTN_BASE + 'bg-white/60 dark:bg-slate-900/60 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-indigo-500/60';
  function paintToggle(onBtn, offBtn) {
    if (onBtn) onBtn.className = BTN_ON;
    if (offBtn) offBtn.className = BTN_OFF;
  }
  function $(id) { return document.getElementById(id); }

  /* ================= RPS: Simple vs Expert ================= */
  var RPS_THROWS = ['R', 'P', 'S'];
  var RPS_EMOJI = { R: '\u270A', P: '\u270B', S: '\u270C\uFE0F' };
  var rpsMode = 'simple';

  function rpsCounter(m) { return m === 'R' ? 'P' : (m === 'P' ? 'S' : 'R'); }
  function rpsRandomThrow() { return RPS_THROWS[Math.floor(Math.random() * 3)]; }

  /* Expert predictor: 0.5 * overall frequency + 0.5 * order-1 Markov row
   * (Laplace-smoothed). Returns the predicted USER throw; caller counters it. */
  function rpsPredictExpert() {
    var hist = (typeof rpsHistory !== 'undefined' && rpsHistory) || [];
    if (!hist.length) return rpsRandomThrow();
    var freq = { R: 0, P: 0, S: 0 };
    var i, m;
    for (i = 0; i < hist.length; i++) {
      m = hist[i];
      if (freq[m] !== undefined) freq[m]++;
    }
    var total = hist.length;
    var row = { R: 1, P: 1, S: 1 };
    var rowTotal = 3;
    try {
      if (typeof rpsTransitions !== 'undefined' && rpsTransitions) {
        var r = rpsTransitions[hist[hist.length - 1]];
        if (r) {
          row = { R: (r.R || 0) + 1, P: (r.P || 0) + 1, S: (r.S || 0) + 1 };
          rowTotal = row.R + row.P + row.S;
        }
      }
    } catch (e) { /* keep the smoothed prior */ }
    var best = null, bestScore = -1;
    for (i = 0; i < RPS_THROWS.length; i++) {
      m = RPS_THROWS[i];
      var score = 0.5 * (freq[m] / total) + 0.5 * (row[m] / rowTotal);
      if (score > bestScore || (score === bestScore && Math.random() < 0.5)) {
        bestScore = score;
        best = m;
      }
    }
    return best || rpsRandomThrow();
  }

  /* Dispatcher: same scoring, same DOM updates, same persistence as 9.x. */
  function rpsDispatch(userMove) {
    if (RPS_THROWS.indexOf(userMove) === -1) return;
    var aiMove;
    if (rpsMode === 'expert') {
      aiMove = rpsCounter(rpsPredictExpert());
    } else {
      aiMove = rpsRandomThrow();
    }
    /* Record transition lastMove -> userMove (mirrors the inline 9.x logic). */
    try {
      if (typeof rpsHistory !== 'undefined' && rpsHistory && rpsHistory.length > 0 &&
          typeof rpsTransitions !== 'undefined' && rpsTransitions) {
        var lastMove = rpsHistory[rpsHistory.length - 1];
        if (rpsTransitions[lastMove] && typeof rpsTransitions[lastMove][userMove] === 'number') {
          rpsTransitions[lastMove][userMove]++;
        }
      }
      if (typeof rpsHistory !== 'undefined' && rpsHistory) rpsHistory.push(userMove);
    } catch (e) { /* stats are best-effort */ }

    if (userMove === aiMove) {
      tiesCount++;
    } else if ((userMove === 'R' && aiMove === 'S') ||
               (userMove === 'P' && aiMove === 'R') ||
               (userMove === 'S' && aiMove === 'P')) {
      userWins++;
    } else {
      aiWins++;
    }

    var total = userWins + aiWins + tiesCount;
    if ($('rps-user')) $('rps-user').innerText = userWins;
    if ($('rps-ai')) $('rps-ai').innerText = aiWins;
    if ($('rps-ties')) $('rps-ties').innerText = tiesCount;
    if ($('rps-rate')) $('rps-rate').innerText = (total > 0 ? Math.round((userWins / total) * 100) : 0) + '%';
    if ($('rps-player-choice')) $('rps-player-choice').innerText = RPS_EMOJI[userMove];
    if ($('rps-ai-choice')) $('rps-ai-choice').innerText = RPS_EMOJI[aiMove];

    if (typeof updateMarkovMatrixUI === 'function') updateMarkovMatrixUI();
    if (typeof saveState === 'function') { try { saveState(); } catch (e) {} }
    if (typeof updateLifetimeStats === 'function') { try { updateLifetimeStats(); } catch (e) {} }
  }

  function setRpsMode(mode) {
    rpsMode = (mode === 'expert') ? 'expert' : 'simple';
    paintToggle($(rpsMode === 'simple' ? 'rps-mode-simple' : 'rps-mode-expert'),
                $(rpsMode === 'simple' ? 'rps-mode-expert' : 'rps-mode-simple'));
    var note = $('rps-mode-note');
    if (note) {
      note.textContent = rpsMode === 'simple'
        ? 'Simple: purely random throws.'
        : 'Expert: frequency + Markov predictor counters your likely throw. User win rate is shown above.';
    }
  }

  function wireRps() {
    var s = $('rps-mode-simple'), x = $('rps-mode-expert');
    if (!s || !x) return false;
    s.addEventListener('click', function () { setRpsMode('simple'); });
    x.addEventListener('click', function () { setRpsMode('expert'); });
    setRpsMode('simple');
    return true;
  }

  /* Install after the inline init's DOMContentLoaded binding so the dispatcher
   * (not the original) is what the onclick handlers resolve to. */
  function installRps() {
    try { window.playRPS = rpsDispatch; } catch (e) {}
    wireRps();
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', installRps);
  } else {
    installRps();
  }
  window.RPS91 = {
    getMode: function () { return rpsMode; },
    setMode: setRpsMode,
    predictExpert: rpsPredictExpert,
    counter: rpsCounter
  };
  /* ============ 4D Tic-Tac-Toe: 3x3x3x3 vs AI ============
   * Board index: idx = ((w*3 + z)*3 + y)*3 + x, each of x,y,z,w in 0..2.
   * The UI shows 9 mini 3x3 boards (x,y) labelled by (w,z). A win is any
   * 3-in-a-line across all four dimensions; every line is enumerated
   * programmatically from the 40 canonical directions, so no line is missed.
   */
  var TTT_N = 3;
  var TTT_CELLS = 81;
  var tttBoard = new Array(TTT_CELLS).fill('');
  var tttMode = 'simple';
  var tttOver = false;
  var tttWinnerLine = null;

  function idx4(x, y, z, w) { return ((w * 3 + z) * 3 + y) * 3 + x; }
  function inB(v) { return v >= 0 && v < 3; }
  function nowMs() {
    if (typeof performance !== 'undefined' && performance.now) return performance.now();
    return Date.now();
  }

  /* 40 canonical directions: first non-zero component is +1. */
  var TTT_DIRS = (function () {
    var dirs = [];
    for (var dx = -1; dx <= 1; dx++) {
      for (var dy = -1; dy <= 1; dy++) {
        for (var dz = -1; dz <= 1; dz++) {
          for (var dw = -1; dw <= 1; dw++) {
            if (!dx && !dy && !dz && !dw) continue;
            var c = [dx, dy, dz, dw];
            var first = 0;
            for (var i = 0; i < 4; i++) {
              if (c[i] !== 0) { first = c[i]; break; }
            }
            if (first < 0) continue; /* non-canonical twin, skip */
            dirs.push([dx, dy, dz, dw]);
          }
        }
      }
    }
    return dirs;
  })();

  /* Every 3-in-a-line: canonical start (c-d out of bounds) + 2 steps in bounds. */
  var TTT_LINES = (function () {
    var lines = [];
    for (var x = 0; x < 3; x++) {
      for (var y = 0; y < 3; y++) {
        for (var z = 0; z < 3; z++) {
          for (var w = 0; w < 3; w++) {
            for (var d = 0; d < TTT_DIRS.length; d++) {
              var dir = TTT_DIRS[d];
              if (inB(x - dir[0]) && inB(y - dir[1]) && inB(z - dir[2]) && inB(w - dir[3])) continue;
              var x2 = x + dir[0] * 2, y2 = y + dir[1] * 2;
              var z2 = z + dir[2] * 2, w2 = w + dir[3] * 2;
              if (!inB(x2) || !inB(y2) || !inB(z2) || !inB(w2)) continue;
              lines.push([idx4(x, y, z, w),
                          idx4(x + dir[0], y + dir[1], z + dir[2], w + dir[3]),
                          idx4(x2, y2, z2, w2)]);
            }
          }
        }
      }
    }
    return lines;
  })();

  /* cell -> line indexes, for candidate ordering and win highlight. */
  var TTT_CELL_LINES = (function () {
    var map = [];
    for (var i = 0; i < TTT_CELLS; i++) map.push([]);
    for (var L = 0; L < TTT_LINES.length; L++) {
      for (var k = 0; k < 3; k++) map[TTT_LINES[L][k]].push(L);
    }
    return map;
  })();

  function tttCheckWinner(b) {
    for (var L = 0; L < TTT_LINES.length; L++) {
      var line = TTT_LINES[L];
      var a = b[line[0]];
      if (a && a === b[line[1]] && a === b[line[2]]) return { mark: a, line: line };
    }
    return null;
  }

  function tttEmpty(b) {
    var out = [];
    for (var i = 0; i < TTT_CELLS; i++) if (!b[i]) out.push(i);
    return out;
  }

  /* Cell completing a line with two `mark` and one empty, else -1. */
  function tttFindCompleting(b, mark) {
    for (var L = 0; L < TTT_LINES.length; L++) {
      var line = TTT_LINES[L];
      var m = 0, e = -1, blocked = false;
      for (var k = 0; k < 3; k++) {
        var v = b[line[k]];
        if (!v) { if (e !== -1) { e = -2; break; } e = line[k]; }
        else if (v === mark) m++;
        else { blocked = true; break; }
      }
      if (!blocked && m === 2 && e >= 0) return e;
    }
    return -1;
  }

  /* Line-potential heuristic, O-centric: open lines score 10^stones. */
  var TTT_W = [0, 1, 12, 0];
  function tttStatic(b) {
    var s = 0;
    for (var L = 0; L < TTT_LINES.length; L++) {
      var line = TTT_LINES[L];
      var no = 0, nx = 0;
      for (var k = 0; k < 3; k++) {
        if (b[line[k]] === 'O') no++;
        else if (b[line[k]] === 'X') nx++;
      }
      if (no && nx) continue;
      if (no) s += TTT_W[no];
      else if (nx) s -= TTT_W[nx];
    }
    return s;
  }

  function tttOrderCandidates(b, moves) {
    var scored = moves.map(function (i) {
      var touchO = 0, touchX = 0;
      var ls = TTT_CELL_LINES[i];
      for (var j = 0; j < ls.length; j++) {
        var line = TTT_LINES[ls[j]];
        for (var k = 0; k < 3; k++) {
          if (b[line[k]] === 'O') { touchO++; break; }
          if (b[line[k]] === 'X') { touchX++; break; }
        }
      }
      return { i: i, s: touchO * 2 + touchX };
    });
    scored.sort(function (a, c) { return c.s - a.s; });
    return scored.map(function (o) { return o.i; });
  }

  var TTT_TIMEUP = { timeout: true };
  var tttNodes = 0;

  function tttNegamax(b, depth, alpha, beta, turn, deadline) {
    if ((++tttNodes & 511) === 0 && nowMs() > deadline) throw TTT_TIMEUP;
    var win = tttCheckWinner(b);
    if (win) return (win.mark === 'O' ? 1 : -1) * (100000 + depth * 100);
    var empt = tttEmpty(b);
    if (!empt.length) return 0;
    if (depth <= 0) return turn * tttStatic(b);
    var moves = tttOrderCandidates(b, empt).slice(0, 14);
    var best = -Infinity;
    for (var m = 0; m < moves.length; m++) {
      b[moves[m]] = turn > 0 ? 'O' : 'X';
      var v;
      try {
        v = -tttNegamax(b, depth - 1, -beta, -alpha, -turn, deadline);
      } catch (e) {
        b[moves[m]] = '';
        throw e;
      }
      b[moves[m]] = '';
      if (v > best) best = v;
      if (best > alpha) alpha = best;
      if (alpha >= beta) break;
    }
    return best;
  }

  /* Expert: immediate win/block, else depth-limited alpha-beta over line
   * potentials with a hard ~1.2s deadline, so a reply always lands < 2s. */
  function tttExpertMove() {
    var empt = tttEmpty(tttBoard);
    if (!empt.length) return -1;
    var w = tttFindCompleting(tttBoard, 'O');
    if (w >= 0) return w;
    var blk = tttFindCompleting(tttBoard, 'X');
    if (blk >= 0) return blk;
    if (empt.length === TTT_CELLS) return idx4(1, 1, 1, 1); /* open centre */
    var deadline = nowMs() + 1200;
    var moves = tttOrderCandidates(tttBoard, empt).slice(0, 14);
    var maxDepth = empt.length > 60 ? 2 : (empt.length > 30 ? 3 : 4);
    var bestMove = moves[0], bestScore = -Infinity;
    for (var depth = 1; depth <= maxDepth; depth++) {
      var curBest = bestMove, curScore = -Infinity, alpha = -Infinity;
      try {
        for (var m = 0; m < moves.length; m++) {
          tttBoard[moves[m]] = 'O';
          var v = -tttNegamax(tttBoard, depth - 1, -Infinity, -alpha, -1, deadline);
          tttBoard[moves[m]] = '';
          if (v > curScore) { curScore = v; curBest = moves[m]; }
          if (v > alpha) alpha = v;
        }
      } catch (e) {
        if (e !== TTT_TIMEUP) throw e;
        break;
      }
      bestMove = curBest;
      bestScore = curScore;
      if (bestScore > 90000) break; /* forced win found */
      if (nowMs() > deadline) break;
    }
    return bestMove;
  }

  /* Simple: take an immediate win, block the user's immediate win, else random. */
  function tttSimpleMove() {
    var empt = tttEmpty(tttBoard);
    if (!empt.length) return -1;
    var w = tttFindCompleting(tttBoard, 'O');
    if (w >= 0) return w;
    var blk = tttFindCompleting(tttBoard, 'X');
    if (blk >= 0) return blk;
    return empt[Math.floor(Math.random() * empt.length)];
  }
  /* ================= 4D board UI ================= */
  function tttSetStatus(msg) {
    var s = $('ttt4d-status');
    if (s) s.textContent = msg;
  }

  function tttRefresh() {
    var host = $('ttt4d-boards');
    if (!host) return;
    for (var i = 0; i < TTT_CELLS; i++) {
      var btn = host.querySelector('[data-ttt="' + i + '"]');
      if (!btn) continue;
      var v = tttBoard[i];
      btn.textContent = v || '';
      btn.disabled = tttOver || !!v;
      var cls = 'ttt4d-cell w-10 h-10 rounded-lg border text-lg font-black transition ';
      if (tttWinnerLine && tttWinnerLine.indexOf(i) !== -1) {
        cls += v === 'X'
          ? 'bg-emerald-500 text-white border-emerald-500'
          : 'bg-indigo-500 text-white border-indigo-500';
      } else if (v === 'X') {
        cls += 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-400/60';
      } else if (v === 'O') {
        cls += 'bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-400/60';
      } else {
        cls += 'bg-white/60 dark:bg-slate-900/60 border-slate-300 dark:border-slate-700 text-slate-400 hover:border-indigo-500/70 hover:text-indigo-500';
      }
      btn.className = cls;
    }
  }

  function tttFinish(win) {
    tttOver = true;
    if (win) {
      tttWinnerLine = win.line;
      tttSetStatus(win.mark === 'X' ? 'You win (X)! Line highlighted. Press Reset for a new game.'
                                   : 'AI wins (O). Line highlighted. Press Reset to try again.');
    } else {
      tttSetStatus('Draw — all 81 cells filled with no 3-in-a-line. Press Reset for a new game.');
    }
    tttRefresh();
  }

  function tttUserMove(i) {
    if (tttOver || tttBoard[i]) return;
    tttBoard[i] = 'X';
    var win = tttCheckWinner(tttBoard);
    if (win || tttEmpty(tttBoard).length === 0) { tttFinish(win); return; }
    tttRefresh();
    tttSetStatus('AI (' + tttMode + ') thinking…');
    window.setTimeout(function () {
      if (tttOver) return;
      var mv = tttMode === 'expert' ? tttExpertMove() : tttSimpleMove();
      if (mv < 0) { tttFinish(null); return; }
      tttBoard[mv] = 'O';
      var w2 = tttCheckWinner(tttBoard);
      if (w2 || tttEmpty(tttBoard).length === 0) { tttFinish(w2); return; }
      tttSetStatus('Your move (X). AI plays ' + tttMode + '.');
      tttRefresh();
    }, 40);
  }

  function tttBuildUI() {
    var host = $('ttt4d-boards');
    if (!host || host.getAttribute('data-ttt4d-built')) return;
    host.setAttribute('data-ttt4d-built', '1');
    for (var w = 0; w < 3; w++) {
      for (var z = 0; z < 3; z++) {
        var card = document.createElement('div');
        card.className = 'rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 p-2.5';
        var label = document.createElement('div');
        label.className = 'text-[11px] font-bold text-slate-700 dark:text-slate-200 mb-2 font-mono';
        label.textContent = 'board (w=' + w + ', z=' + z + ')';
        card.appendChild(label);
        var grid = document.createElement('div');
        grid.className = 'grid grid-cols-3 gap-1.5 justify-items-center';
        for (var y = 0; y < 3; y++) {
          for (var x = 0; x < 3; x++) {
            (function (ci) {
              var b = document.createElement('button');
              b.type = 'button';
              b.setAttribute('data-ttt', String(ci));
              b.setAttribute('aria-label', '4D tic-tac-toe cell ' + ci);
              b.addEventListener('click', function () { tttUserMove(ci); });
              grid.appendChild(b);
            })(idx4(x, y, z, w));
          }
        }
        card.appendChild(grid);
        host.appendChild(card);
      }
    }
    tttRefresh();
  }

  function tttSetMode(mode) {
    tttMode = (mode === 'expert') ? 'expert' : 'simple';
    paintToggle(tttMode === 'simple' ? $('ttt4d-mode-simple') : $('ttt4d-mode-expert'),
                tttMode === 'simple' ? $('ttt4d-mode-expert') : $('ttt4d-mode-simple'));
    if (!tttOver) tttSetStatus('Your move (X). AI plays ' + tttMode + '.');
  }

  function tttReset() {
    tttBoard = new Array(TTT_CELLS).fill('');
    tttOver = false;
    tttWinnerLine = null;
    tttSetStatus('Your move (X). Pick any empty cell.');
    tttRefresh();
  }

  function tttWireModes() {
    var s = $('ttt4d-mode-simple'), x = $('ttt4d-mode-expert');
    if (!s || !x) return;
    s.addEventListener('click', function () { tttSetMode('simple'); });
    x.addEventListener('click', function () { tttSetMode('expert'); });
    tttSetMode('simple');
  }

  tttBuildUI();
  tttWireModes();

  window.TTT4D = {
    reset: tttReset,
    setMode: tttSetMode,
    getMode: function () { return tttMode; },
    move: tttUserMove,
    lineCount: TTT_LINES.length,
    dirCount: TTT_DIRS.length,
    cellCount: TTT_CELLS,
    /* Headless test hook (used by node probes; harmless in the browser). */
    _test: {
      dirs: TTT_DIRS,
      lines: TTT_LINES,
      winnerOf: function (arr) { return tttCheckWinner(arr.slice()); },
      completing: function (arr, mark) { return tttFindCompleting(arr.slice(), mark); },
      simpleReply: function (arr) {
        var keep = tttBoard;
        tttBoard = arr.slice();
        var m = tttSimpleMove();
        tttBoard = keep;
        return m;
      },
      expertReply: function (arr) {
        var keep = tttBoard;
        tttBoard = arr.slice();
        var m = tttExpertMove();
        tttBoard = keep;
        return m;
      }
    }
  };
})();
