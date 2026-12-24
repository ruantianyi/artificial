/* Anthocyan AI — shared site behaviour (theme + lesson library). */
(function () {
  'use strict';

  var root = document.documentElement;
  var KEY = 'anthocyan_theme';

  function readStored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  /* Dark is the default theme; the header toggle opts into light. */
  function systemTheme() {
    return 'dark';
  }

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    if (persist) {
      try { localStorage.setItem(KEY, theme); } catch (e) {}
    }
    var toggles = document.querySelectorAll('.theme-toggle');
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
      toggles[i].setAttribute('aria-pressed', theme === 'dark' ? 'true' : 'false');
    }
    try {
      window.dispatchEvent(new CustomEvent('anthocyan:theme', { detail: { theme: theme } }));
    } catch (e) {}
  }

  var initial = root.getAttribute('data-theme');
  if (initial !== 'dark' && initial !== 'light') {
    initial = readStored();
    if (initial !== 'dark' && initial !== 'light') initial = systemTheme();
  }
  applyTheme(initial, false);

  document.addEventListener('click', function (event) {
    var toggle = event.target.closest ? event.target.closest('.theme-toggle') : null;
    if (!toggle) return;
    event.preventDefault();
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
  });

  /* The default theme is dark and stays put until the reader picks one. */

  /* Back-to-top: the loader's floating '^' button sits fixed at the
     top-right over the theme toggle. Claim it here (this script loads on
     every page): move it to the bottom-right, hide it at scroll top,
     show it only after scrolling, and make its click return to top. */
  (function () {
    var claimed = false;
    var btn = null;
    function updateVisibility() {
      if (!btn) return;
      var y = window.scrollY || document.documentElement.scrollTop || 0;
      btn.style.display = y > 0 ? '' : 'none';
    }
    function claim(el) {
      if (claimed || !el) return;
      claimed = true;
      btn = el;
      btn.textContent = '\u2191';
      btn.title = 'Back to top';
      btn.setAttribute('aria-label', 'Back to top');
      try {
        if (!document.getElementById('anthocyan-backtop-css')) {
          var st = document.createElement('style');
          st.id = 'anthocyan-backtop-css';
          st.textContent = '#anthocyan-topbar-toggle{position:fixed!important;top:auto!important;bottom:22px!important;right:22px!important;}';
          (document.head || document.documentElement).appendChild(st);
        }
      } catch (e) {}
      window.addEventListener('scroll', updateVisibility, { passive: true });
      updateVisibility();
    }
    function init() {
      try { claim(document.getElementById('anthocyan-topbar-toggle')); } catch (e) {}
    }
    document.addEventListener('click', function (event) {
      var t = event.target && event.target.closest ? event.target.closest('#anthocyan-topbar-toggle') : null;
      if (!t) return;
      event.preventDefault();
      event.stopPropagation();
      try { window.scrollTo(0, 0); } catch (e) {}
      updateVisibility();
    }, true);
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
    } else {
      init();
    }
    try {
      var mo = new MutationObserver(function () {
        if (claimed) { mo.disconnect(); return; }
        init();
      });
      mo.observe(document.documentElement, { childList: true, subtree: true });
      window.addEventListener('load', function () { init(); mo.disconnect(); }, { once: true });
    } catch (e) {}
  })();

  /* ------------------------------------------------------------------
     Lesson library
     ------------------------------------------------------------------ */
  var grid = document.getElementById('lesson-grid');
  if (!grid) return;

  /* Library use marks this browser as returning (root URL opens the workspace next time). */
  try { document.cookie = 'anthocyan_returning=1; max-age=31536000; path=/; SameSite=Lax'; } catch (e) {}

  var cards = Array.prototype.slice.call(document.querySelectorAll('.lesson-card'));
  var search = document.getElementById('lesson-search');
  var searchWrap = search ? search.closest('.search-box') : null;
  var clearSearch = document.getElementById('search-clear');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.filter-tab'));
  var category = document.getElementById('category-filter');
  var sort = document.getElementById('sort-filter');
  var countEl = document.getElementById('result-count');
  var filterLabel = document.getElementById('active-filter');
  var filterLabelText = document.getElementById('active-filter-text');
  var empty = document.getElementById('library-empty');
  var resetButtons = Array.prototype.slice.call(document.querySelectorAll('[data-reset-filters]'));

  var state = { q: '', subject: 'all', category: 'all', sort: 'recommended', visibleCount: 20, explicitAll: false };

  function normalize(value) {
    return String(value || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function categoryLabel(value) {
    return value === 'all' ? '' : value;
  }

  function readUrl() {
    var params = new URLSearchParams(window.location.search);
    var q = params.get('q');
    var subject = params.get('subject');
    var cat = params.get('category');
    var sortBy = params.get('sort');
    if (q) state.q = q;
    if (subject === 'Physics' || subject === 'Mathematics') state.subject = subject;
    if (cat) {
      var found = false;
      for (var i = 0; i < cards.length; i++) {
        if (cards[i].getAttribute('data-category') === cat) { found = true; break; }
      }
      if (found) state.category = cat;
    }
    if (sortBy === 'az' || sortBy === 'za' || sortBy === 'shortest' || sortBy === 'longest' || sortBy === 'recommended') state.sort = sortBy;
    var topics = params.get('topics');
    if (topics && String(topics).trim().toLowerCase() === 'all') {
      state.subject = 'all';
      state.category = 'all';
      state.explicitAll = true;
    }
  }

  function writeUrl() {
    if (!window.history || !window.history.replaceState) return;
    var params = new URLSearchParams();
    if (state.q) params.set('q', state.q);
    if (state.subject !== 'all') params.set('subject', state.subject);
    if (state.category !== 'all') params.set('category', state.category);
    if (state.sort !== 'recommended') params.set('sort', state.sort);
    var query = params.toString();
    try {
      window.history.replaceState({}, '', window.location.pathname + (query ? '?' + query : '') + window.location.hash);
    } catch (e) {}
  }

  function cardMatches(card) {
    if (state.subject !== 'all' && card.getAttribute('data-subject') !== state.subject) return false;
    if (state.category !== 'all' && card.getAttribute('data-category') !== state.category) return false;
    if (state.q) {
      var haystack = card.getAttribute('data-search') || '';
      var words = state.q.split(' ').filter(Boolean);
      for (var i = 0; i < words.length; i++) {
        if (haystack.indexOf(words[i]) === -1) return false;
      }
    }
    return true;
  }

  /* Recommendation engine + paging. Default shelf: 20 lessons randomly
     sampled from the 100 most recommended (see render()); "Show more"
     reveals 100 at a time in ranked order. Choosing All topics explicitly
     (subject + category) shows everything at once. */
  var showMoreBtn = null;
  var orderCache = null;
  var shelfSample = null;
  var engineReady = false;
  function invalidateOrder() { orderCache = null; shelfSample = null; }
  function orderedProfiles() {
    if (orderCache) { return orderCache; }
    var engine = window.LessonEngine || null;
    if (engine) {
      if (!engineReady) { engine.init(cards); engineReady = true; }
      var allowFeatured = !state.q && state.subject === 'all' && state.category === 'all' && state.sort === 'recommended';
      var res = engine.orderCards(cards, state.sort, { allowFeatured: allowFeatured });
      orderCache = { els: res.profiles.map(function (p) { return p.el; }), featured: res.featured || {} };
    } else {
      var list = cards.slice();
      if (state.sort === 'az') { list.sort(function (a, b) { return a.getAttribute('data-title').localeCompare(b.getAttribute('data-title')); }); }
      else if (state.sort === 'za') { list.sort(function (a, b) { return b.getAttribute('data-title').localeCompare(a.getAttribute('data-title')); }); }
      else if (state.sort === 'shortest') { list.sort(function (a, b) { return Number(a.getAttribute('data-minutes')) - Number(b.getAttribute('data-minutes')); }); }
      else if (state.sort === 'longest') { list.sort(function (a, b) { return Number(b.getAttribute('data-minutes')) - Number(a.getAttribute('data-minutes')); }); }
      else { list.sort(function (a, b) { return Number(a.getAttribute('data-order')) - Number(b.getAttribute('data-order')); }); }
      orderCache = { els: list, featured: {} };
    }
    return orderCache;
  }
  function paintFeatured(featured) {
    var old = grid.querySelectorAll('.lesson-featured-badge');
    for (var i = 0; i < old.length; i++) { if (old[i].parentElement) { old[i].parentElement.removeChild(old[i]); } }
    var engine = window.LessonEngine || null;
    if (!engine || !engine.profileFor) { return; }
    for (var slug in featured) {
      if (!Object.prototype.hasOwnProperty.call(featured, slug)) { continue; }
      var prof = engine.profileFor(slug);
      var card = prof && prof.el ? prof.el : null;
      if (!card || card.hidden) { continue; }
      var host = card.querySelector('a') || card;
      var badge = document.createElement('span');
      badge.className = 'lesson-featured-badge';
      badge.textContent = '★ Featured discovery';
      badge.style.cssText = 'display:inline-flex;align-items:center;margin-top:.5rem;padding:.2rem .55rem;border-radius:999px;background:#fef3c7;color:#92400e;border:1px solid #f59e0b;font-size:11px;font-weight:700';
      host.appendChild(badge);
    }
  }
  function ensureShowMoreBtn() {
    if (showMoreBtn || !grid.parentElement) { return; }
    showMoreBtn = document.createElement('button');
    showMoreBtn.type = 'button';
    showMoreBtn.id = 'show-more-lessons';
    showMoreBtn.className = 'btn btn-primary';
    showMoreBtn.style.cssText = 'margin:1rem auto 0;display:block';
    showMoreBtn.textContent = 'Show more lessons';
    showMoreBtn.addEventListener('click', function () {
      state.visibleCount += 100;
      render();
    });
    grid.parentElement.appendChild(showMoreBtn);
  }

  /* Keep the static tab counts and hero stats pills honest: recount from
     the lesson-card DOM on every render, never hardcode numbers. */
  function recountLabels() {
    var all = document.querySelectorAll('.lesson-card');
    if (!all.length) return;
    var bySubject = {};
    var i, s;
    for (i = 0; i < all.length; i++) {
      s = all[i].getAttribute('data-subject') || '';
      if (s) bySubject[s] = (bySubject[s] || 0) + 1;
    }
    for (var t = 0; t < tabs.length; t++) {
      var subj = tabs[t].getAttribute('data-subject') || 'all';
      var n = subj === 'all' ? all.length : (bySubject[subj] || 0);
      var span = tabs[t].querySelector('span');
      if (span) { span.textContent = String(n); }
      else { tabs[t].textContent = (subj === 'all' ? 'All' : subj) + ' ' + n; }
    }
    var subjects = Object.keys(bySubject);
    var pills = document.querySelectorAll('.library-stat');
    for (var p = 0; p < pills.length; p++) {
      var text = pills[p].textContent || '';
      var low = ' ' + text.toLowerCase() + ' ';
      var best = null;
      for (var k = 0; k < subjects.length; k++) {
        if (low.indexOf(subjects[k].toLowerCase()) !== -1 && (!best || subjects[k].length > best.length)) best = subjects[k];
      }
      if (!best) continue;
      var b = pills[p].querySelector('b');
      if (b) { b.textContent = String(bySubject[best]); }
      else { pills[p].textContent = text.replace(/[\d,]+/, String(bySubject[best])); }
    }
  }

  function render() {
    recountLabels();
    ensureShowMoreBtn();
    var ord = orderedProfiles();
    var matched = [];
    var i, card;
    for (i = 0; i < ord.els.length; i++) { if (cardMatches(ord.els[i])) { matched.push(ord.els[i]); } }
    /* Default shelf (direction 2026-11-30): 20 lessons in random order,
       randomly sampled from the 100 most recommended. Any filter, search,
       sort change or Show-more click returns to the ranked order. */
    var isDefaultShelf = !state.explicitAll && !state.q && state.subject === 'all' &&
      state.category === 'all' && state.sort === 'recommended' && state.visibleCount === 20;
    var visible;
    if (isDefaultShelf) {
      if (!shelfSample) {
        var pool = matched.slice(0, 100);
        for (var s = pool.length - 1; s > 0; s--) {
          var r = Math.floor(Math.random() * (s + 1));
          var tmp = pool[s]; pool[s] = pool[r]; pool[r] = tmp;
        }
        shelfSample = pool.slice(0, 20);
      }
      visible = shelfSample.filter(function (c) { return matched.indexOf(c) !== -1; });
    } else {
      visible = state.explicitAll ? matched : matched.slice(0, state.visibleCount);
    }
    for (i = 0; i < ord.els.length; i++) {
      card = ord.els[i];
      card.hidden = visible.indexOf(card) === -1;
      grid.appendChild(card);
    }
    paintFeatured(state.sort === 'recommended' ? ord.featured : {});
    if (countEl) {
      countEl.innerHTML = 'Showing <b>' + visible.length + '</b> of <b>' + matched.length + '</b> lessons' +
        ((state.sort === 'recommended' && window.LessonEngine) ? ' · recommended for you' : '');
    }
    if (showMoreBtn) {
      showMoreBtn.style.display = (!state.explicitAll && visible.length < matched.length) ? 'block' : 'none';
    }
    if (empty) empty.style.display = visible.length ? 'none' : 'block';

    if (searchWrap) searchWrap.classList.toggle('has-value', !!state.q);
    if (search && search.value !== state.q) search.value = state.q;

    for (var t = 0; t < tabs.length; t++) {
      tabs[t].setAttribute('aria-pressed', tabs[t].getAttribute('data-subject') === state.subject ? 'true' : 'false');
    }
    if (category && category.value !== state.category) category.value = state.category;

    if (filterLabel && filterLabelText) {
      var bits = [];
      if (state.q) bits.push('"' + state.q + '"');
      if (state.subject !== 'all') bits.push(state.subject);
      if (state.category !== 'all') bits.push(categoryLabel(state.category));
      if (bits.length) {
        filterLabelText.textContent = bits.join(' · ');
        filterLabel.style.display = 'inline-flex';
      } else {
        filterLabel.style.display = 'none';
      }
    }
    writeUrl();
  }

  function debounce(fn, wait) {
    var timer = null;
    return function () {
      window.clearTimeout(timer);
      timer = window.setTimeout(fn, wait);
    };
  }

  readUrl();

  if (search) {
    search.addEventListener('input', debounce(function () {
      state.q = normalize(search.value);
      state.visibleCount = 20;
      invalidateOrder();
      render();
    }, 90));
    search.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        search.value = '';
        state.q = '';
        state.visibleCount = 20;
        state.explicitAll = false;
        invalidateOrder();
        render();
        search.blur();
      }
    });
  }
  if (clearSearch) {
    clearSearch.addEventListener('click', function () {
      state.q = '';
      state.visibleCount = 20;
      state.explicitAll = false;
      invalidateOrder();
      if (search) { search.value = ''; search.focus(); }
      render();
    });
  }
  for (var t = 0; t < tabs.length; t++) {
    tabs[t].addEventListener('click', function () {
      state.subject = this.getAttribute('data-subject') || 'all';
      if (state.subject !== 'all' && state.category !== 'all') {
        var sample = grid.querySelector('.lesson-card[data-category="' + state.category + '"]');
        if (sample && sample.getAttribute('data-subject') !== state.subject) state.category = 'all';
      }
      state.explicitAll = (state.subject === 'all' && state.category === 'all');
      state.visibleCount = 20;
      invalidateOrder();
      render();
    });
  }
  if (category) {
    category.addEventListener('change', function () {
      state.category = category.value;
      if (state.category !== 'all') state.subject = 'all';
      state.explicitAll = (state.subject === 'all' && state.category === 'all');
      state.visibleCount = 20;
      invalidateOrder();
      render();
    });
  }
  if (sort) {
    sort.addEventListener('change', function () {
      state.sort = sort.value;
      state.visibleCount = 20;
      invalidateOrder();
      render();
    });
  }
  if (filterLabel) {
    filterLabel.addEventListener('click', function (event) {
      if (!event.target.closest('button')) return;
      state.q = '';
      state.subject = 'all';
      state.category = 'all';
      state.explicitAll = false;
      state.visibleCount = 20;
      invalidateOrder();
      render();
    });
  }
  for (var r = 0; r < resetButtons.length; r++) {
    resetButtons[r].addEventListener('click', function () {
      state.q = '';
      state.subject = 'all';
      state.category = 'all';
      state.sort = 'recommended';
      state.explicitAll = false;
      state.visibleCount = 20;
      invalidateOrder();
      if (sort) sort.value = 'recommended';
      render();
    });
  }

  render();

  /* The library script can execute mid-parse, before every card exists.
     Re-capture the full catalogue and re-render once parsing completes. */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      cards = Array.prototype.slice.call(document.querySelectorAll('.lesson-card'));
      engineReady = false;
      invalidateOrder();
      render();
    });
  }
})();
