/* Anthocyan AI — shared site behaviour (theme + lesson library). */
(function () {
  'use strict';

  var root = document.documentElement;
  var KEY = 'anthocyan_theme';

  function readStored() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }

  function systemTheme() {
    try { return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'; }
    catch (e) { return 'light'; }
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

  /* Keep following the OS only while the reader has never picked a theme. */
  try {
    var media = window.matchMedia('(prefers-color-scheme: dark)');
    var onSystemChange = function (e) {
      if (!readStored()) applyTheme(e.matches ? 'dark' : 'light', false);
    };
    if (media.addEventListener) media.addEventListener('change', onSystemChange);
    else if (media.addListener) media.addListener(onSystemChange);
  } catch (e) {}

  /* ------------------------------------------------------------------
     Lesson library
     ------------------------------------------------------------------ */
  var grid = document.getElementById('lesson-grid');
  if (!grid) return;

  /* Library use marks this browser as returning (root URL opens the workspace next time). */
  try { document.cookie = 'anthocyan_returning=1; max-age=31536000; path=/; SameSite=Lax'; } catch (e) {}

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.lesson-card'));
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

  var state = { q: '', subject: 'all', category: 'all', sort: 'recommended' };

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
    if (sortBy === 'az' || sortBy === 'shortest' || sortBy === 'recommended') state.sort = sortBy;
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

  function sortCards(list) {
    if (state.sort === 'az') {
      list.sort(function (a, b) {
        return a.getAttribute('data-title').localeCompare(b.getAttribute('data-title'));
      });
    } else if (state.sort === 'shortest') {
      list.sort(function (a, b) {
        return Number(a.getAttribute('data-minutes')) - Number(b.getAttribute('data-minutes'));
      });
    } else {
      list.sort(function (a, b) {
        return Number(a.getAttribute('data-order')) - Number(b.getAttribute('data-order'));
      });
    }
    for (var i = 0; i < list.length; i++) grid.appendChild(list[i]);
  }

  function render() {
    var visible = [];
    for (var i = 0; i < cards.length; i++) {
      var show = cardMatches(cards[i]);
      cards[i].hidden = !show;
      if (show) visible.push(cards[i]);
    }
    sortCards(visible);
    if (countEl) {
      countEl.innerHTML = 'Showing <b>' + visible.length + '</b> of ' + cards.length + ' lessons';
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
      render();
    }, 90));
    search.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        search.value = '';
        state.q = '';
        render();
        search.blur();
      }
    });
  }
  if (clearSearch) {
    clearSearch.addEventListener('click', function () {
      state.q = '';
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
      render();
    });
  }
  if (category) {
    category.addEventListener('change', function () {
      state.category = category.value;
      if (state.category !== 'all') state.subject = 'all';
      render();
    });
  }
  if (sort) {
    sort.addEventListener('change', function () {
      state.sort = sort.value;
      render();
    });
  }
  if (filterLabel) {
    filterLabel.addEventListener('click', function (event) {
      if (!event.target.closest('button')) return;
      state.q = '';
      state.subject = 'all';
      state.category = 'all';
      render();
    });
  }
  for (var r = 0; r < resetButtons.length; r++) {
    resetButtons[r].addEventListener('click', function () {
      state.q = '';
      state.subject = 'all';
      state.category = 'all';
      state.sort = 'recommended';
      if (sort) sort.value = 'recommended';
      render();
    });
  }

  render();
})();
