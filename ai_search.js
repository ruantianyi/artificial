/* Anthocyan AI lesson search (lessons.html).
 * Self-injecting, non-intrusive AI overview + picks above the lesson grid.
 * Plain script: vanilla JS, no dependencies, file:// safe. Uses window.AIHub
 * (AIHub.resolve('search'), AIHub.complete('search', {...})) when present.
 * Never touches the normal card filtering owned by assets/site.js.
 */
(function () {
  'use strict';

  var STORE_KEY = 'anthocyan_ai_lesson_search';
  var HUB_WAIT_MS = 5000;
  var HUB_POLL_MS = 100;
  var DEBOUNCE_MS = 500;
  var MIN_CHARS = 3;
  var TOP_N = 40;
  var CONTEXT_BUDGET = 4000;
  var MAX_PICKS = 5;
  var MAX_TOKENS = 600;
  var DESC_LEN = 140;

  var STYLE_ID = 'ai-search-style';
  var TOGGLE_ID = 'ai-search-toggle';
  var PANEL_ID = 'ai-search-panel';

  var SYSTEM_PROMPT = 'You are a study guide for the Anthocyan AI lesson library. ' +
    'Reply with STRICT JSON only: no markdown, no code fences, no commentary, no extra text. ' +
    'Shape: {"overview":"2-3 sentence study guidance for the query",' +
    '"picks":[{"title":"exact lesson title","why":"reason in 12 words or fewer"}]}. ' +
    'Rules: "picks" holds at most 5 entries ordered most to least relevant; ' +
    'every "title" must be copied EXACTLY from the candidate list ' +
    '(never invent, shorten, or alter titles); ' +
    'if no candidate fits, use "picks":[] but still write "overview".';

  var searchInput = null;
  var grid = null;
  var toggleBtn = null;
  var panel = null;
  var panelBody = null;
  var injected = false;
  var aiOn = false;
  var debounceTimer = null;
  var requestSeq = 0;
  var lastDoneQuery = '';
  var hubTimer = null;

  function hub() {
    if (typeof window === 'undefined') return null;
    var h = window.AIHub;
    return (h && typeof h.resolve === 'function') ? h : null;
  }

  function routeOn() {
    try {
      var h = hub();
      return !!(h && h.resolve('search'));
    } catch (e) {
      return false;
    }
  }

  function loadPref() {
    try {
      return window.sessionStorage.getItem(STORE_KEY) === '1';
    } catch (e) {
      return false;
    }
  }

  function savePref() {
    try {
      window.sessionStorage.setItem(STORE_KEY, aiOn ? '1' : '0');
    } catch (e) { /* private mode: keep the pref in memory only */ }
  }

  function injectStyle() {
    if (document.getElementById(STYLE_ID)) return;
    var st = document.createElement('style');
    st.id = STYLE_ID;
    st.textContent =
      '#' + TOGGLE_ID + '{margin-left:.5rem;padding:.4rem .7rem;border-radius:999px;' +
      'border:1px solid var(--border,rgba(127,140,160,.4));background:transparent;' +
      'color:var(--muted,#64748b);font:inherit;font-size:.78rem;font-weight:700;' +
      'letter-spacing:.04em;cursor:pointer;white-space:nowrap}' +
      '#' + TOGGLE_ID + '[aria-pressed="true"]{background:var(--accent-soft,rgba(13,148,136,.14));' +
      'border-color:var(--accent,#0d9488);color:var(--accent-ink,#0d9488)}' +
      '#' + PANEL_ID + '{margin:0 0 .9rem;padding:.9rem 1rem;border-radius:.75rem;' +
      'border:1px solid var(--border,rgba(127,140,160,.35));background:var(--surface,#fff)}' +
      '#' + PANEL_ID + ' .ai-overview{margin:.1rem 0 .7rem;line-height:1.55;color:var(--ink,inherit)}' +
      '#' + PANEL_ID + ' .ai-picks{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));' +
      'gap:.6rem;margin:0;padding:0;list-style:none}' +
      '#' + PANEL_ID + ' .ai-pick{border:1px solid var(--border,rgba(127,140,160,.35));' +
      'border-radius:.6rem;background:var(--surface-2,transparent);overflow:hidden}' +
      '#' + PANEL_ID + ' .ai-pick a{display:block;padding:.6rem .7rem;text-decoration:none;color:inherit}' +
      '#' + PANEL_ID + ' .ai-pick b{display:block;font-size:.86rem;line-height:1.35;' +
      'margin-bottom:.25rem;color:var(--ink,inherit)}' +
      '#' + PANEL_ID + ' .ai-pick span{display:block;font-size:.78rem;line-height:1.45;' +
      'color:var(--muted,#64748b)}' +
      '#' + PANEL_ID + ' .ai-pick small{display:block;margin-top:.3rem;font-size:.7rem;' +
      'color:var(--muted,#64748b)}' +
      '#' + PANEL_ID + ' .ai-status{margin:0;font-size:.85rem;color:var(--muted,#64748b)}';
    document.head.appendChild(st);
  }

  function setToggleVisual() {
    if (!toggleBtn) return;
    toggleBtn.hidden = !routeOn();
    toggleBtn.setAttribute('aria-pressed', aiOn ? 'true' : 'false');
  }

  function ensureInjected() {
    if (injected) return;
    injectStyle();
    toggleBtn = document.createElement('button');
    toggleBtn.id = TOGGLE_ID;
    toggleBtn.type = 'button';
    toggleBtn.textContent = 'AI';
    toggleBtn.title = 'Toggle AI search';
    toggleBtn.hidden = true;
    toggleBtn.setAttribute('aria-pressed', aiOn ? 'true' : 'false');
    toggleBtn.addEventListener('click', function () { setEnabled(!aiOn); });
    var box = searchInput.closest ? searchInput.closest('.search-box') : null;
    if (box && box.parentNode) {
      box.parentNode.insertBefore(toggleBtn, box.nextSibling);
    } else if (searchInput.parentNode) {
      searchInput.parentNode.insertBefore(toggleBtn, searchInput.nextSibling);
    }
    injected = true;
  }

  function ensurePanel() {
    if (panel) return;
    panel = document.createElement('div');
    panel.id = PANEL_ID;
    panel.hidden = true;
    panel.setAttribute('role', 'region');
    panel.setAttribute('aria-label', 'AI search overview');
    panelBody = document.createElement('div');
    panel.appendChild(panelBody);
    grid.parentNode.insertBefore(panel, grid);
  }

  function removePanel() {
    if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
    requestSeq++;
    lastDoneQuery = '';
    if (panel && panel.parentNode) panel.parentNode.removeChild(panel);
    panel = null;
    panelBody = null;
  }

  function hidePanel() {
    requestSeq++;
    lastDoneQuery = '';
    if (panel) {
      panel.hidden = true;
      if (panelBody) panelBody.textContent = '';
    }
  }

  function setEnabled(on) {
    aiOn = !!on;
    savePref();
    setToggleVisual();
    if (!aiOn) {
      removePanel();
      return;
    }
    if (!routeOn()) return;
    ensurePanel();
    searchNow();
  }

  function evaluate() {
    if (!searchInput || !grid) return;
    if (!routeOn()) {
      if (toggleBtn) toggleBtn.hidden = true;
      removePanel();
      return;
    }
    ensureInjected();
    setToggleVisual();
    if (aiOn) {
      ensurePanel();
      searchNow();
    } else if (panel) {
      panel.hidden = true;
    }
  }

  function readCatalog() {
    var nodes = grid.querySelectorAll('.lesson-card');
    var out = [];
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var a = el.querySelector('a[href]');
      var h3 = el.querySelector('h3');
      var p = el.querySelector('p');
      var title = el.getAttribute('data-title') || (h3 ? h3.textContent : '') || '';
      title = title.trim();
      if (!title || !a) continue;
      var desc = p && p.textContent ? p.textContent.replace(/\s+/g, ' ').trim() : '';
      out.push({
        title: title,
        h3: h3 && h3.textContent ? h3.textContent.trim() : title,
        subject: (el.getAttribute('data-subject') || '').trim(),
        category: (el.getAttribute('data-category') || '').trim(),
        search: (el.getAttribute('data-search') || '').toLowerCase(),
        titleLower: title.toLowerCase(),
        href: a.getAttribute('href'),
        desc: desc.slice(0, DESC_LEN)
      });
    }
    return out;
  }

  function queryKeywords(q) {
    var words = q.toLowerCase().split(/[^a-z0-9]+/);
    var seen = {};
    var out = [];
    for (var i = 0; i < words.length; i++) {
      var w = words[i];
      if (w.length > 1 && !seen[w]) { seen[w] = 1; out.push(w); }
    }
    return out;
  }

  function prefilter(catalog, q) {
    var kws = queryKeywords(q);
    if (!kws.length) return [];
    var scored = [];
    for (var i = 0; i < catalog.length; i++) {
      var c = catalog[i];
      var s = 0;
      for (var k = 0; k < kws.length; k++) {
        if (c.titleLower.indexOf(kws[k]) >= 0) s += 3;
        if (c.search.indexOf(kws[k]) >= 0) s += 1;
      }
      if (s > 0) scored.push({ item: c, score: s, order: i });
    }
    scored.sort(function (a, b) { return (b.score - a.score) || (a.order - b.order); });
    var top = [];
    for (var j = 0; j < scored.length && j < TOP_N; j++) top.push(scored[j].item);
    return top;
  }

  function buildContext(top) {
    var lines = [];
    var total = 0;
    for (var i = 0; i < top.length; i++) {
      var c = top[i];
      var line = c.title + ' | ' + c.subject + ' | ' + c.category + ' | ' + c.desc;
      if (total + line.length + 1 > CONTEXT_BUDGET) break;
      lines.push(line);
      total += line.length + 1;
    }
    return lines;
  }

  function showStatus(text) {
    if (!panel || !panelBody) return;
    panelBody.textContent = '';
    var p = document.createElement('p');
    p.className = 'ai-status';
    p.textContent = text;
    panelBody.appendChild(p);
    panel.hidden = false;
  }

  function showError(seq) {
    if (seq !== requestSeq || !panel || !panelBody) return;
    panelBody.textContent = '';
    var p = document.createElement('p');
    p.className = 'ai-status';
    p.textContent = 'AI search is unavailable right now; showing standard results.';
    panelBody.appendChild(p);
    panel.hidden = false;
  }

  function resultText(res) {
    if (typeof res === 'string') return res;
    if (!res || typeof res !== 'object') return '';
    if (typeof res.text === 'string' && res.text) return res.text;
    if (typeof res.content === 'string' && res.content) return res.content;
    if (Array.isArray(res.content)) {
      var parts = [];
      for (var i = 0; i < res.content.length; i++) {
        var b = res.content[i];
        if (typeof b === 'string') parts.push(b);
        else if (b && typeof b.text === 'string') parts.push(b.text);
      }
      if (parts.length) return parts.join('\n');
    }
    if (res.choices && res.choices.length) {
      var ch = res.choices[0];
      if (ch) {
        if (ch.message && typeof ch.message.content === 'string') return ch.message.content;
        if (typeof ch.text === 'string') return ch.text;
      }
    }
    if (typeof res.message === 'string') return res.message;
    return '';
  }

  function safeParse(text) {
    var start = text.indexOf('{');
    if (start < 0) return null;
    var depth = 0;
    var inStr = false;
    var isEsc = false;
    var end = -1;
    for (var i = start; i < text.length; i++) {
      var ch = text.charAt(i);
      if (inStr) {
        if (isEsc) isEsc = false;
        else if (ch === '\\') isEsc = true;
        else if (ch === '"') inStr = false;
      } else if (ch === '"') {
        inStr = true;
      } else if (ch === '{') {
        depth++;
      } else if (ch === '}') {
        depth--;
        if (depth === 0) { end = i; break; }
      }
    }
    var raw;
    if (end > start) {
      raw = text.substring(start, end + 1);
    } else {
      var last = text.lastIndexOf('}');
      if (last <= start) return null;
      raw = text.substring(start, last + 1);
    }
    var data;
    try {
      data = JSON.parse(raw);
    } catch (e) {
      return null;
    }
    if (!data || typeof data !== 'object') return null;
    if (typeof data.overview !== 'string' || !data.overview.trim()) return null;
    if (!Array.isArray(data.picks)) data.picks = [];
    return data;
  }

  function renderResult(seq, q, data) {
    if (seq !== requestSeq || !panel || !panelBody) return;
    var catalog = readCatalog();
    var byTitle = {};
    for (var i = 0; i < catalog.length; i++) {
      byTitle[catalog[i].title] = catalog[i];
      if (catalog[i].h3 && !byTitle[catalog[i].h3]) byTitle[catalog[i].h3] = catalog[i];
    }
    var seen = {};
    var matched = [];
    var picks = data.picks.slice(0, MAX_PICKS);
    for (var j = 0; j < picks.length; j++) {
      var pk = picks[j];
      if (!pk || typeof pk.title !== 'string') continue;
      var t = pk.title.trim();
      if (!t || seen[t]) continue;
      var hit = byTitle[t];
      if (!hit || !hit.href) continue;
      seen[t] = 1;
      matched.push({ item: hit, why: typeof pk.why === 'string' ? pk.why.trim() : '' });
    }
    panelBody.textContent = '';
    var ov = document.createElement('p');
    ov.className = 'ai-overview';
    ov.textContent = data.overview.trim();
    panelBody.appendChild(ov);
    if (matched.length) {
      var ul = document.createElement('ul');
      ul.className = 'ai-picks';
      for (var m = 0; m < matched.length; m++) {
        var li = document.createElement('li');
        li.className = 'ai-pick';
        var a = document.createElement('a');
        a.setAttribute('href', matched[m].item.href);
        var b = document.createElement('b');
        b.textContent = matched[m].item.title;
        a.appendChild(b);
        if (matched[m].why) {
          var sp = document.createElement('span');
          sp.textContent = matched[m].why;
          a.appendChild(sp);
        }
        var meta = matched[m].item.subject;
        if (matched[m].item.category) meta += (meta ? ' / ' : '') + matched[m].item.category;
        if (meta) {
          var sm = document.createElement('small');
          sm.textContent = meta;
          a.appendChild(sm);
        }
        li.appendChild(a);
        ul.appendChild(li);
      }
      panelBody.appendChild(ul);
    }
    panel.hidden = false;
    lastDoneQuery = q;
  }

  function runSearch(q) {
    var seq = ++requestSeq;
    var lines = buildContext(prefilter(readCatalog(), q));
    if (!lines.length) {
      hidePanel();
      return;
    }
    showStatus('Asking AI for study guidance...');
    var h = hub();
    if (!h || typeof h.complete !== 'function') {
      showError(seq);
      return;
    }
    var user = 'Search query: "' + q + '"\n\n' +
      'Candidate lessons (title | subject | category | description):\n' + lines.join('\n');
    var result;
    try {
      result = h.complete('search', { system: SYSTEM_PROMPT, user: user, maxTokens: MAX_TOKENS });
    } catch (e) {
      showError(seq);
      return;
    }
    Promise.resolve(result).then(function (res) {
      if (seq !== requestSeq) return;
      var data = safeParse(resultText(res));
      if (!data) {
        showError(seq);
        return;
      }
      renderResult(seq, q, data);
    }, function () {
      if (seq !== requestSeq) return;
      showError(seq);
    });
  }

  function searchNow() {
    if (debounceTimer) { clearTimeout(debounceTimer); debounceTimer = null; }
    if (!aiOn || !routeOn() || !panel) {
      hidePanel();
      return;
    }
    var q = searchInput.value ? searchInput.value.trim() : '';
    if (q.length < MIN_CHARS) {
      hidePanel();
      return;
    }
    if (q === lastDoneQuery && !panel.hidden) return;
    runSearch(q);
  }

  function onInput() {
    if (debounceTimer) clearTimeout(debounceTimer);
    debounceTimer = setTimeout(searchNow, DEBOUNCE_MS);
  }

  function init() {
    searchInput = document.getElementById('lesson-search');
    grid = document.getElementById('lesson-grid');
    if (!searchInput || !grid) return;
    aiOn = loadPref();
    searchInput.addEventListener('input', onInput);
    window.addEventListener('anthocyan:ai-routes', evaluate);
    evaluate();
    if (hub()) return;
    var waited = 0;
    hubTimer = setInterval(function () {
      waited += HUB_POLL_MS;
      if (hub() || waited >= HUB_WAIT_MS) {
        clearInterval(hubTimer);
        hubTimer = null;
        evaluate();
      }
    }, HUB_POLL_MS);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.AnthocyanAISearch = {
    version: '1.0.0',
    isEnabled: function () { return aiOn; },
    setEnabled: function (on) {
      if (!searchInput || !grid) return aiOn;
      if (on && !routeOn()) return aiOn;
      if (on) {
        ensureInjected();
        setToggleVisual();
      }
      setEnabled(!!on);
      return aiOn;
    }
  };
})();
