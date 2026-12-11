/* Anthocyan Lesson Recommendation Engine.
 * Personalized, self-updating lesson ordering for the library page.
 * Profiles are derived at runtime from the live catalogue cards (data-*
 * attributes + href slug), enriched by lessons_engine_data.js when a slug
 * is known, and computed on the fly for new lessons — the library can grow
 * without ever touching this file. Optional hand-curated tables may be
 * supplied by lessons_engine_rules.js (window.LessonEngineRules).
 * Signals: subject/category affinity from attempts, quiz mastery and weak
 * areas (anthocyan_personal via AIHub or localStorage), self-reported
 * struggles, prerequisite readiness, related-lesson gravity, difficulty
 * fit vs the learner's demonstrated level, novelty, and a small seeded
 * jitter so the shelf shifts slightly on every refresh. */
(function () {
'use strict';

var DATA = window.LessonEngineData || null;
var RULES = window.LessonEngineRules || null;
var PERSONAL_KEY = 'anthocyan_personal';

var STOP = {};
('the a an and or of to in on for with by at from as is are was were be been being it its this that these those into over under between through during before after above below').split(' ').forEach(function (w) { STOP[w] = 1; });

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
/* Per-load seed: order is stable within a page view, shifts slightly on refresh. */
var rng = mulberry32((Math.random() * 4294967296) | 0);

function slugFromHref(href) {
  var m = /([^\/]+)\.html($|[?#])/.exec(String(href || ''));
  return m ? m[1] : '';
}

function tokenize(text) {
  var out = [];
  var parts = String(text || '').toLowerCase().split(/[^a-z0-9]+/);
  for (var i = 0; i < parts.length; i++) {
    var t = parts[i];
    if (t.length < 3 || STOP[t] || /^\d+$/.test(t)) { continue; }
    out.push(t);
  }
  return out;
}

function keywordsFrom(title, category, search) {
  var w = {};
  var order = [];
  function add(text, weight) {
    tokenize(text).forEach(function (t) {
      if (!w[t]) { order.push(t); }
      w[t] = (w[t] || 0) + weight;
    });
  }
  add(title, 3);
  add(category, 2);
  add(search, 1);
  return order.map(function (t) { return [t, w[t]]; })
    .sort(function (a, b) { return b[1] - a[1]; }).slice(0, 24);
}

function metaCounts(card) {
  var text = (card && card.textContent) || '';
  function num(re) { var m = re.exec(text); return m ? parseInt(m[1], 10) || 0 : 0; }
  return { chapters: num(/(\d+)\s*chapters/), sims: num(/(\d+)\s*sims/), questions: num(/(\d+)\s*questions/) };
}

/* ---- runtime state rebuilt from the live catalogue on init ---- */
var profiles = {};       /* slug -> profile */
var subjectMinutes = {}; /* subject -> sorted minutes[] */
var categoryCount = {};  /* category -> count */
var categoryLessons = {};/* category -> [profiles by order] */
var subjectList = [];
var ready = false;

function dataLesson(slug) {
  if (DATA && DATA.lessons && DATA.lessons[slug]) { return DATA.lessons[slug]; }
  return null;
}
function categoryNameFor(idx, fallback) {
  if (DATA && DATA.categories && DATA.categories[idx]) { return DATA.categories[idx].n; }
  return fallback || '';
}

function buildProfile(card) {
  var slug = slugFromHref(card.getAttribute('href') || (card.querySelector && card.querySelector('a') ? card.querySelector('a').getAttribute('href') : ''));
  if (!slug && card.querySelector) {
    var a = card.querySelector('a[href*=".html"]');
    if (a) { slug = slugFromHref(a.getAttribute('href')); }
  }
  var title = card.getAttribute('data-title') || '';
  var subject = card.getAttribute('data-subject') || '';
  var category = card.getAttribute('data-category') || '';
  var minutes = parseInt(card.getAttribute('data-minutes'), 10) || 0;
  var order = parseInt(card.getAttribute('data-order'), 10) || 0;
  var search = card.getAttribute('data-search') || '';
  var meta = metaCounts(card);
  var d = slug ? dataLesson(slug) : null;
  if (d) {
    /* d = [subjectIdx, catIdx, minutes, diff, kw, rel, pre, chapters, sims, questions] */
    subject = subject || (DATA.subjects && DATA.subjects[d[0]]) || subject;
    category = category || categoryNameFor(d[1], category);
    return {
      slug: slug, el: card, title: title, subject: subject, category: category,
      minutes: minutes || d[2] || 0, order: order,
      diff: (typeof d[3] === 'number' ? d[3] : 0.5),
      kw: d[4] || [], rel: d[5] || [], pre: d[6] || [],
      chapters: meta.chapters || d[7] || 0, sims: meta.sims || d[8] || 0, questions: meta.questions || d[9] || 0
    };
  }
  /* Unknown/new lesson: compute everything from the card itself. */
  return {
    slug: slug, el: card, title: title, subject: subject, category: category,
    minutes: minutes, order: order, diff: -1,
    kw: keywordsFrom(title, category, search), rel: [], pre: [],
    chapters: meta.chapters, sims: meta.sims, questions: meta.questions
  };
}

function init(cards) {
  profiles = {}; subjectMinutes = {}; categoryCount = {}; categoryLessons = {}; subjectList = [];
  var list = [];
  for (var i = 0; i < cards.length; i++) {
    var p = buildProfile(cards[i]);
    if (!p.slug) { continue; }
    profiles[p.slug] = p;
    list.push(p);
    if (subjectList.indexOf(p.subject) === -1) { subjectList.push(p.subject); }
    if (!subjectMinutes[p.subject]) { subjectMinutes[p.subject] = []; }
    subjectMinutes[p.subject].push(p.minutes);
    categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
    if (!categoryLessons[p.category]) { categoryLessons[p.category] = []; }
    categoryLessons[p.category].push(p);
  }
  for (var s in subjectMinutes) { subjectMinutes[s].sort(function (a, b) { return a - b; }); }
  for (var c in categoryLessons) {
    categoryLessons[c].sort(function (a, b) { return a.order - b.order; });
    /* prerequisites for lessons without generated data: same-category predecessors */
    var sibs = categoryLessons[c];
    for (var j = 0; j < sibs.length; j++) {
      if (!sibs[j].pre || !sibs[j].pre.length) {
        sibs[j].pre = sibs.slice(Math.max(0, j - 3), j).map(function (x) { return x.slug; });
      }
    }
  }
  /* difficulty for computed profiles: minutes percentile within subject */
  for (var k = 0; k < list.length; k++) {
    var pr = list[k];
    if (pr.diff < 0) {
      var arr = subjectMinutes[pr.subject] || [];
      var lo = 0;
      while (lo < arr.length && arr[lo] < pr.minutes) { lo++; }
      var pct = arr.length ? lo / arr.length : 0.5;
      pr.diff = 0.15 + 0.8 * pct;
    }
    if (RULES && RULES.difficultyBias && typeof RULES.difficultyBias[pr.category] === 'number') {
      pr.diff = Math.max(0.02, Math.min(0.98, pr.diff + RULES.difficultyBias[pr.category]));
    }
  }
  ready = true;
  return list.length;
}

function readPersonal() {
  try {
    if (window.AIHub && window.AIHub.personal && typeof window.AIHub.personal.get === 'function') {
      return window.AIHub.personal.get() || null;
    }
  } catch (e) { /* fall through */ }
  try {
    var raw = localStorage.getItem(PERSONAL_KEY);
    if (!raw) { return null; }
    var p = JSON.parse(raw);
    if (p && typeof p === 'object') {
      p.quiz = p.quiz || {}; p.struggles = p.struggles || []; p.notes = p.notes || '';
      return p;
    }
  } catch (e) { /* private mode */ }
  return null;
}

function buildContext() {
  var personal = readPersonal();
  var quiz = (personal && personal.quiz) || {};
  var ctx = {
    attempted: {}, best: {}, attempts: {},
    subjectAttempts: {}, categoryAttempts: {}, categoryBestSum: {}, categoryBestN: {},
    weakCats: {}, strongCats: {}, strugglesText: '', struggleCats: {},
    level: 0.5, attemptedCount: 0, hasData: false, personal: personal
  };
  var slugs = Object.keys(quiz);
  var levelSum = 0;
  for (var i = 0; i < slugs.length; i++) {
    var slug = slugs[i];
    var rec = quiz[slug] || {};
    var prof = profiles[slug];
    var best = (typeof rec.best === 'number' ? rec.best : 0);
    ctx.attempted[slug] = true;
    ctx.best[slug] = best;
    ctx.attempts[slug] = rec.attempts || 0;
    ctx.attemptedCount++;
    levelSum += best;
    if (prof) {
      ctx.subjectAttempts[prof.subject] = (ctx.subjectAttempts[prof.subject] || 0) + 1;
      ctx.categoryAttempts[prof.category] = (ctx.categoryAttempts[prof.category] || 0) + 1;
      ctx.categoryBestSum[prof.category] = (ctx.categoryBestSum[prof.category] || 0) + best;
      ctx.categoryBestN[prof.category] = (ctx.categoryBestN[prof.category] || 0) + 1;
      if (best < 60 && (rec.attempts || 0) > 0) { ctx.weakCats[prof.category] = true; }
      if (best >= 85) { ctx.strongCats[prof.category] = true; }
    }
  }
  if (ctx.attemptedCount) {
    ctx.level = Math.max(0.05, Math.min(0.95, (levelSum / ctx.attemptedCount) / 100));
    ctx.hasData = true;
  }
  var struggles = (personal && Array.isArray(personal.struggles)) ? personal.struggles : [];
  ctx.strugglesText = struggles.join(' ').toLowerCase();
  if (RULES && RULES.struggleMap) {
    for (var phrase in RULES.struggleMap) {
      if (ctx.strugglesText.indexOf(phrase) !== -1) {
        var cats = RULES.struggleMap[phrase] || [];
        for (var j = 0; j < cats.length; j++) {
          var canon = (RULES.categoryAliases && RULES.categoryAliases[cats[j]]) || cats[j];
          ctx.struggleCats[canon] = true;
        }
      }
    }
  }
  return ctx;
}

function share(map, key, total) {
  if (!total) { return 0; }
  return (map[key] || 0) / total;
}

function struggleHits(profile, ctx) {
  if (!ctx.strugglesText) { return 0; }
  var hits = 0;
  var text = ' ' + ctx.strugglesText + ' ';
  for (var i = 0; i < profile.kw.length; i++) {
    var w = profile.kw[i][0];
    if (w.length >= 4 && text.indexOf(w) !== -1) { hits++; }
  }
  if (ctx.struggleCats[profile.category]) { hits += 3; }
  return hits;
}

function scoreProfile(profile, ctx) {
  var f = {};
  var totalSubjects = Math.max(1, subjectList.length);
  var prior = 1 / totalSubjects;
  var subjShare = ctx.attemptedCount ? share(ctx.subjectAttempts, profile.subject, ctx.attemptedCount) : prior;
  f.subjectAffinity = 26 * (0.55 * subjShare + 0.45 * prior * 4 * (ctx.hasData ? 1 : 0.25));
  var catTotal = Math.max(1, categoryCount[profile.category] || 1);
  var catAtt = ctx.categoryAttempts[profile.category] || 0;
  f.categoryAffinity = 18 * (ctx.attemptedCount ? (catAtt / catTotal) : 0.2);
  var hits = struggleHits(profile, ctx);
  f.struggle = Math.min(22, hits * 7);
  f.weakArea = ctx.weakCats[profile.category] ? 12 : 0;
  var pre = profile.pre || [];
  var preDone = 0;
  for (var i = 0; i < pre.length; i++) { if (ctx.attempted[pre[i]]) { preDone++; } }
  f.readiness = pre.length ? (10 * (preDone / pre.length) - (preDone === 0 && catAtt === 0 ? 5 : 0)) : 0;
  var levelTarget = Math.max(0.08, Math.min(0.95, ctx.level + 0.06));
  f.levelFit = 10 * (1 - Math.abs(profile.diff - levelTarget));
  var coverage = Math.min(1, catAtt / catTotal);
  f.novelty = 6 * (1 - coverage);
  if (ctx.attempted[profile.slug]) {
    var b = ctx.best[profile.slug] || 0;
    f.mastery = b >= 80 ? -14 : (b >= 60 ? -7 : -2);
  } else {
    f.mastery = 3;
  }
  f.quality = Math.min(4, profile.sims * 0.3 + profile.questions / 150);
  f.lengthBand = (profile.minutes >= 40 && profile.minutes <= 95) ? 1.5 : 0;
  var relBest = 0;
  for (var r = 0; r < profile.rel.length; r++) {
    if (ctx.attempted[profile.rel[r][0]]) { relBest = Math.max(relBest, profile.rel[r][1] || 0); }
  }
  f.related = 10 * relBest;
  if (RULES && typeof RULES.factorAdjust === 'function') {
    var adj = RULES.factorAdjust(profile, ctx);
    if (typeof adj === 'number' && isFinite(adj)) { f.rules = adj; }
  }
  var sum = 0;
  for (var k in f) { sum += f[k]; }
  f.jitter = (rng() - 0.5) * 9;
  return { total: sum + f.jitter, factors: f };
}

function pickFeatured(scored, ctx, count) {
  /* Discovery picks: strong lessons from subjects the learner rarely visits. */
  var shares = {};
  for (var i = 0; i < scored.length; i++) {
    var p = scored[i].profile;
    if (!shares[p.subject]) {
      shares[p.subject] = ctx.attemptedCount ? share(ctx.subjectAttempts, p.subject, ctx.attemptedCount) : 0;
    }
  }
  var sortedShares = subjectList.map(function (s) { return shares[s] || 0; }).sort(function (a, b) { return a - b; });
  var median = sortedShares.length ? sortedShares[Math.floor(sortedShares.length / 2)] : 0;
  var cands = scored.filter(function (s) {
    return (shares[s.profile.subject] || 0) <= median && !ctx.attempted[s.profile.slug];
  });
  cands.sort(function (a, b) {
    var qa = a.profile.sims * 2 + a.profile.questions / 100;
    var qb = b.profile.sims * 2 + b.profile.questions / 100;
    return (qb - qa) || (b.total - a.total);
  });
  var picked = [];
  var usedSubjects = {};
  for (var j = 0; j < cands.length && picked.length < count; j++) {
    var subj = cands[j].profile.subject;
    if (usedSubjects[subj]) { continue; }
    usedSubjects[subj] = true;
    picked.push(cands[j].profile);
  }
  return picked;
}

function orderCards(cardEls, mode, opts) {
  opts = opts || {};
  if (!ready) { init(cardEls); }
  var profilesIn = [];
  for (var i = 0; i < cardEls.length; i++) {
    var slug = slugFromHref(cardEls[i].querySelector ? (cardEls[i].querySelector('a[href*=".html"]') || {}).href || '' : '');
    var prof = slug && profiles[slug] ? profiles[slug] : buildProfile(cardEls[i]);
    prof.el = cardEls[i];
    profilesIn.push(prof);
  }
  var featured = [];
  var ordered = [];
  var ctx = opts.ctx || buildContext();
  if (mode === 'az') {
    ordered = profilesIn.slice().sort(function (a, b) { return a.title.localeCompare(b.title); });
  } else if (mode === 'za') {
    ordered = profilesIn.slice().sort(function (a, b) { return b.title.localeCompare(a.title); });
  } else if (mode === 'shortest') {
    ordered = profilesIn.slice().sort(function (a, b) { return a.minutes - b.minutes || a.title.localeCompare(b.title); });
  } else if (mode === 'longest') {
    ordered = profilesIn.slice().sort(function (a, b) { return b.minutes - a.minutes || a.title.localeCompare(b.title); });
  } else {
    var scored = profilesIn.map(function (p) {
      var s = scoreProfile(p, ctx);
      return { profile: p, total: s.total, factors: s.factors };
    });
    scored.sort(function (a, b) { return b.total - a.total; });
    if (opts.allowFeatured) {
      featured = pickFeatured(scored, ctx, 2);
    }
    var featuredSlugs = {};
    featured.forEach(function (p) { featuredSlugs[p.slug] = true; });
    var head = scored.slice(0, 160);
    var picked = [];
    var pickedCats = {};
    var remaining = head.filter(function (s) { return !featuredSlugs[s.profile.slug]; });
    while (remaining.length && picked.length < head.length) {
      var bestIdx = 0;
      var bestVal = -Infinity;
      for (var j = 0; j < remaining.length; j++) {
        var cat = remaining[j].profile.category;
        var penalty = picked.length < 40 ? (pickedCats[cat] || 0) * 4 : 0;
        var val = remaining[j].total - penalty;
        if (val > bestVal) { bestVal = val; bestIdx = j; }
      }
      var chosen = remaining.splice(bestIdx, 1)[0];
      pickedCats[chosen.profile.category] = (pickedCats[chosen.profile.category] || 0) + 1;
      picked.push(chosen.profile);
    }
    var tail = scored.slice(160).filter(function (s) { return !featuredSlugs[s.profile.slug]; })
      .map(function (s) { return s.profile; });
    ordered = featured.concat(picked).concat(tail);
  }
  var featuredSet = {};
  featured.forEach(function (p) { featuredSet[p.slug] = true; });
  return { profiles: ordered, featured: featuredSet, ctx: ctx };
}

window.LessonEngine = {
  VERSION: '1.0.0',
  init: init,
  orderCards: orderCards,
  context: buildContext,
  profileFor: function (slug) { return profiles[slug] || null; },
  scoreBreakdown: function (slug) {
    var p = profiles[slug];
    if (!p) { return null; }
    return scoreProfile(p, buildContext());
  },
  slugFromHref: slugFromHref
};
})();
