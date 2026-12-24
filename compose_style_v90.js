/* Anthocyan AI compose_style_v90.js — v9.0/v9.1 only (gated on
 * data-app-version === '9.0' or '9.1'; inert on every other version).
 * Layering follows humanize_toggle_v89.js / feature_chooser_v90.js: this file
 * never reimplements a generator. It only (a) injects a "Structure" toggle
 * (Fiction / Non-fiction / Argumentative / Creative) into the Compose pane,
 * (b) routes math-keyword compose requests to the offline solver/nlmath path
 * before generation, and (c) reframes OFFLINE-marked output with
 * style-specific openers/closers (genre-specific for stories) plus a
 * whole-output sentence dedupe. AI-model output is never reframed, only
 * deduped. Every hook is guarded: any failure falls back to the original
 * behavior untouched.
 * Storage: localStorage 'anthocyan_compose_style_v90' ('{"style":..,"manual":..}').
 */
(function () {
  'use strict';
  var ROOT = typeof window !== 'undefined' ? window : globalThis;
  var VERSIONS = { '9.0': 1, '9.1': 1 };
  var STORAGE_KEY = 'anthocyan_compose_style_v90';
  var STYLES = ['fiction', 'nonfiction', 'argumentative', 'creative'];
  var STYLE_LABEL = { fiction: 'Fiction', nonfiction: 'Non-fiction', argumentative: 'Argumentative', creative: 'Creative' };

  function appVersion() {
    try {
      var de = ROOT.document && ROOT.document.documentElement;
      return de && typeof de.getAttribute === 'function' ? de.getAttribute('data-app-version') : null;
    } catch (e) { return null; }
  }
  if (!VERSIONS[appVersion()]) return;
  if (ROOT.ComposeStyleV90) return; /* double-load guard */

  function storage() {
    try {
      if (typeof localStorage !== 'undefined' && localStorage) return localStorage;
    } catch (e) { /* ignore */ }
    try { return ROOT.localStorage || null; } catch (e) { return null; }
  }
  function lsGet(k, fb) {
    var s = storage();
    try { var v = s ? s.getItem(k) : null; return (v === null || v === undefined) ? fb : v; }
    catch (e) { return fb; }
  }
  function lsSet(k, v) {
    var s = storage();
    try { if (s) s.setItem(k, v); } catch (e) { /* private mode */ }
  }
  function hashStr(s) {
    var h = 2166136261;
    s = String(s);
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function fillT(tpl, topic) { return String(tpl).split('{TOPIC}').join(String(topic || 'this subject')); }

  /* ---------------- style opener / closer banks (disjoint per style) ---------------- */
  var OPENERS = {
    nonfiction: [
      'Here is what {TOPIC} actually involves, stripped of mystique and laid out in working order.',
      'To understand {TOPIC}, start with the mechanism, not the mythology around it.',
      'This guide walks through {TOPIC} the way a practitioner meets it: definition first, then use.',
      '{TOPIC} looks complicated from outside. Inside, it runs on a handful of clear principles.',
      'Before forming opinions about {TOPIC}, it helps to see how the pieces fit in practice.',
      'What follows is a plain account of {TOPIC}: what it is, how it works, and why it matters.'
    ],
    fiction: [
      'The morning {TOPIC} changed everything began like any other, which was the first lie it told.',
      'Nobody in the district talked about {TOPIC} after dark, and everyone knew exactly why.',
      'The letter mentioned {TOPIC} only once, in a hand that shook on every letter.',
      'Every family has a story about {TOPIC}; this one starts with a locked door and a missing key.',
      'The last train out carried a passenger obsessed with {TOPIC}, and a secret worth killing for.',
      'Rain had been falling for nine days when {TOPIC} finally showed its true face.'
    ],
    argumentative: [
      'The case for taking {TOPIC} seriously is stronger than its critics admit, and the evidence decides it.',
      '{TOPIC} divides reasonable people, but only one side survives contact with the facts.',
      'We should stop treating {TOPIC} as optional: the costs of neglect are measurable and rising.',
      'The debate over {TOPIC} is not symmetrical, and pretending otherwise favors the weaker case.',
      'If {TOPIC} matters at all, it matters enough to argue about honestly, starting with first principles.',
      'Skeptics of {TOPIC} raise fair questions and still lose on the balance of reasons.'
    ],
    creative: [
      'Imagine {TOPIC} as a color you have never seen, bleeding slowly across everything you know.',
      '{TOPIC}, up close, smells of ozone and old paper, and hums just below hearing.',
      'Somewhere between memory and invention lies {TOPIC}, shimmering, refusing to sit still.',
      'Touch {TOPIC} lightly and it rings like struck glass; press harder and it sings.',
      'In the small hours, {TOPIC} arrives uninvited, rearranging the furniture of thought.',
      'Picture {TOPIC} at dawn: half-formed, luminous, already slipping through your fingers.'
    ]
  };
  var CLOSERS = {
    nonfiction: [
      'That is {TOPIC} in working order: the core ideas above cover most of what practice demands. Revisit the mechanism whenever details blur, and the rest reconstructs itself.',
      'With these fundamentals of {TOPIC} in place, further study compounds quickly. The next step is application: test each claim against a real case.',
      'The essentials of {TOPIC} fit on one page; mastery is applying them without prompting. Keep this account as the reference and build outward.',
      '{TOPIC} rewards the methodical. Return to these principles whenever novelty distracts, and progress stays cumulative rather than circular.',
      'This concludes the working tour of {TOPIC}. What remains is repetition with attention, which turns these principles into reflexes.',
      'Hold onto the through-line of {TOPIC} above: mechanism first, evidence always. Everything else is commentary.'
    ],
    fiction: [
      'And so the story of {TOPIC} settled into the walls of the house, waiting for the next tenant to listen. Some doors, once opened, never quite close again.',
      'The file on {TOPIC} was stamped closed that winter. Those who were there know the stamp never held.',
      'Years later, the mention of {TOPIC} still emptied rooms. Certain truths keep their own hours.',
      'The last page turned itself. Whatever {TOPIC} had wanted, it had taken, and the quiet afterward was its signature.',
      'Nobody told the story of {TOPIC} twice the same way. Perhaps that was the point all along.',
      'Dawn came up indifferent over the scene {TOPIC} left behind. Endings, like witnesses, are rarely reliable.'
    ],
    argumentative: [
      'The verdict on {TOPIC} is therefore clear: act on the stronger reasons, audit the results, and refuse false balance. The cost of delay exceeds the cost of error.',
      'That is the case for {TOPIC}, stated plainly. Opponents owe a better argument, not a louder one; until then, the rational course is commitment.',
      'In sum: {TOPIC} survives scrutiny, its critics do not, and policy should follow the evidence. Start this week, measure honestly, adjust openly.',
      'The argument closes where it opened: {TOPIC} deserves action, not ambivalence. Every objection considered, the balance still tips one way.',
      'So the burden now shifts to the skeptics of {TOPIC}. Bring data or yield the floor; the rest of us have work to do.',
      'Final word on {TOPIC}: judge by outcomes, fund what works, and sunset what does not. Rhetoric had its turn.'
    ],
    creative: [
      '{TOPIC} dissolves at the edges, as all bright things do, leaving pigment on the fingers of memory. Keep some; you will want it later.',
      'And {TOPIC} keeps humming underneath the ordinary days, a low note only the attentive hear. Listen for it.',
      'The image of {TOPIC} fades, the afterglow does not. Carry that light into whatever comes next.',
      'So ends this glimpse of {TOPIC}: unfinished by design, since wonder outruns description every time.',
      'Let {TOPIC} stay half-wild. Tamed things make poor muses, and this one was never meant for a cage.',
      '{TOPIC} folds itself back into the dark, patient as seed. It will find you again when the season turns.'
    ]
  };
  /* Genre-specific story openers/closers ({T} topic, {P} protagonist). */
  var GENRE = {
    scifi: {
      open: ['The station log flagged {T} at 03:14 ship time, and {P} knew sleep was over.',
        'Out past the heliopause, {T} stopped being theory and started being weather.',
        'The colony charter never mentioned {T}. {P} was about to find out why.'],
      close: ['The stars kept their counsel. {T} remained unsolved, but {P} finally understood the price of asking.',
        'Signal lost beyond the belt. Whatever {T} became out there, it no longer needed witnesses.',
        'Log ends. {P} signed off, leaving {T} to the dark between worlds.']
    },
    fantasy: {
      open: ['The old road to {T} woke once a century, and {P} had read the signs aright.',
        'Every hearth-tale warned of {T}, yet {P} packed a blade and went anyway.',
        'The runes over the gate spelled {T} in a hand no living mage admits to.'],
      close: ['The bards simplified it later. {P} let them; {T} was never theirs to tell.',
        'And the realm healed around the scar of {T}, as realms do, forgetting the name {P} carved there.',
        'So ends the telling. {T} sleeps again, and {P} keeps the last ember.']
    },
    mystery: {
      open: ['The case file labeled {T} had been sealed for eleven years when {P} pried it open.',
        'Three witnesses, four versions of {T}, and {P} believed none of them.',
        'The victim left one word behind: {T}. {P} intended to learn what it cost.'],
      close: ['The truth about {T} fit in a single sentence, and {P} never spoke it aloud.',
        'Case closed. {T} went into the archive, but {P} kept a copy of the doubt.',
        'In the end {P} understood {T} completely, which was worse than not knowing.']
    },
    historical: {
      open: ['London, 1889. The fog carried rumors of {T}, and {P} carried a notebook.',
        'The archives agree on everything about {T} except what matters, which is where {P} began.',
        'In the winter of that restless year, {T} reached even the quiet streets where {P} lived.'],
      close: ['History recorded {T} in ledgers and stone. {P} recorded it in scars.',
        'The era moved on, as eras do, and {T} became a paragraph. {P} remembered the whole page.',
        'Thus passed {T} into the record, with {P} a footnote history never deserved.']
    },
    cyberpunk: {
      open: ['The rain over Neo-Kowloon spelled {T} in neon, and {P} jacked in anyway.',
        'Every firewall in the sector feared {T}. {P} sold maps to it.',
        'The black clinic on level nine whispered of {T}, and {P} needed the money.'],
      close: ['The grid forgot {T} by morning. {P} did not, and that was the whole problem.',
        'Jack out. {T} stayed in the static, and {P} stayed bought.',
        'Chrome dulls, neon fades. {P} kept the memory of {T} encrypted.']
    },
    postapoc: {
      open: ['After the fall, {T} was the only currency left, and {P} was broke.',
        'The old world died arguing about {T}. {P} inherited the argument and a rifle.',
        'Ash covered everything except {T}, which {P} guarded with stubborn hands.'],
      close: ['The settlement endured, and {T} became a story for the fire. {P} never corrected it.',
        'Dust to dust. {T} outlasted its makers, and {P} walked on.',
        '{P} buried {T} at the crossroads with full honors. Some things should stay buried.']
    },
    mythology: {
      open: ['Before the gods named the rivers, there was {T}, and {P} dared to speak it.',
        'The oracle laughed when {P} asked of {T}, which every scholar knows means yes.',
        'Three fates, one thread, and {T} waiting at the end of it for {P}.'],
      close: ['And so {T} entered the hymns, and {P} entered the warnings.',
        'The gods moved on to younger prayers. {T} remained, patient as stone, with {P}.',
        'Sing it softly. {T} listens still, and {P} pays the singer price.']
    },
    psychological: {
      open: ['{P} had stopped dreaming the week {T} began, which the doctor noted twice.',
        'The apartment kept {T} in the walls; {P} could hear it thinking at night.',
        'Everyone agreed {P} was fine. Everyone was studying {T} too closely to see.'],
      close: ['{P} never learned whether {T} had been real. Recovery, the doctor said, is also a story.',
        'In the morning {P} chose the version of {T} that allowed breakfast. Sanity is editorial.',
        'The file on {P} closed with {T} unresolved. Some knots are load-bearing.']
    },
    auto: {
      open: ['It started, as these things do, with {T} and {P} in the wrong place at the right time.',
        'Nobody planned for {T}, least of all {P}, which is precisely why it happened.',
        'The day {T} arrived, {P} was ready for anything except that.'],
      close: ['And that was {T}, more or less. {P} kept the part that mattered and let the rest go.',
        'Time filed {T} where it files everything. {P} kept a copy under the mattress.',
        'Ends are beginnings with better lighting. {P} stepped into the glare of whatever {T} became.']
    }
  };
  function pickOpener(style, topic) {
    var b = OPENERS[style] || OPENERS.nonfiction;
    return fillT(b[hashStr('op|' + style + '|' + topic) % b.length], topic);
  }
  function pickCloser(style, topic) {
    var b = CLOSERS[style] || CLOSERS.nonfiction;
    return fillT(b[hashStr('cl|' + style + '|' + topic) % b.length], topic);
  }
  function genreOpener(genre, topic, prot) {
    var g = GENRE[genre] || GENRE.auto;
    return g.open[hashStr('go|' + genre + '|' + topic) % g.open.length]
      .split('{T}').join(String(topic || 'it')).split('{P}').join(String(prot || 'The protagonist'));
  }
  function genreCloser(genre, topic, prot) {
    var g = GENRE[genre] || GENRE.auto;
    return g.close[hashStr('gc|' + genre + '|' + topic) % g.close.length]
      .split('{T}').join(String(topic || 'it')).split('{P}').join(String(prot || 'The protagonist'));
  }

  /* Signatures of generic offline intros/conclusions (built-ins + data files). */
  var INTRO_SIGS = [
    'requires a rigorous interdisciplinary approach',
    'multidimensional nuances of',
    'profound theoretical implications surrounding',
    'fundamental paradigm shift concerning',
    'theoretical abstraction and empirical validation is perhaps nowhere more visible'
  ];
  var CONC_SIGS = [
    'In conclusion, this synthesized analysis demonstrates',
    'broader necessity for methodological agility',
    'profound downstream effects of',
    'shifting paradigms associated with',
    'multifaceted approach is required to decode'
  ];
  var STORY_OPEN_SIG = 'It began in ';
  var STORY_CLOSE_SIG = 'In the end, as ';
  var ESSAY_MARK = 'Generated via Anthocyan AI AI Engine';
  var STORY_MARK = 'Narrative generated by Anthocyan AI';

  function registeredLeads(kind) {
    /* Collects "{fixed lead}" prefixes from style-extra pools (text before {TOPIC}). */
    var out = [];
    try {
      var pools = [];
      if (ROOT.COMPOSE_STYLE_EXTRA) pools.push(ROOT.COMPOSE_STYLE_EXTRA);
      if (ROOT.COMPOSE_STYLE_EXTRA2) pools.push(ROOT.COMPOSE_STYLE_EXTRA2);
      pools.forEach(function (sx) {
        var arr = (kind === 'intro') ? sx.intros : sx.conclusions;
        if (!arr) return;
        arr.forEach(function (s) {
          var i = String(s).indexOf('{TOPIC}');
          var lead = (i > 0 ? String(s).slice(0, i) : String(s).slice(0, 60)).trim();
          if (lead && lead.length > 12) out.push(lead);
        });
      });
      var sig = ROOT.COMPOSE2_SIG;
      if (sig) {
        var extra = (kind === 'intro') ? sig.intros : sig.conclusions;
        if (extra) extra.forEach(function (l) { if (l && l.length > 12) out.push(l); });
      }
    } catch (e) { /* optional */ }
    return out;
  }
  function isGenericIntro(text) {
    var t = String(text || '');
    for (var i = 0; i < INTRO_SIGS.length; i++) if (t.indexOf(INTRO_SIGS[i]) !== -1) return true;
    var leads = registeredLeads('intro');
    for (var j = 0; j < leads.length; j++) if (t.indexOf(leads[j]) !== -1) return true;
    return false;
  }
  function isGenericConclusion(text) {
    var t = String(text || '');
    for (var i = 0; i < CONC_SIGS.length; i++) if (t.indexOf(CONC_SIGS[i]) !== -1) return true;
    var leads = registeredLeads('conclusion');
    for (var j = 0; j < leads.length; j++) if (t.indexOf(leads[j]) !== -1) return true;
    return false;
  }

  /* ---------------- sentence-level whole-output dedupe ---------------- */
  var SENT_RE = /(?:[^.!?]|\.(?=\d))+[.!?]+/g;
  function splitSents(s) {
    s = String(s || '');
    var m = s.match(SENT_RE) || [];
    var out = [], rest = s;
    for (var i = 0; i < m.length; i++) {
      out.push(m[i]);
      rest = rest.replace(m[i], '');
    }
    if (rest.trim()) out.push(rest.trim());
    return out.map(function (x) { return x.trim(); }).filter(Boolean);
  }
  function normSent(s) {
    return String(s || '').toLowerCase().replace(/\s+/g, ' ')
      .replace(/[“”"']/g, '').replace(/[^a-z0-9 ]/g, '').trim();
  }
  function escHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function decHtml(s) {
    return String(s).replace(/&lt;/g, '<').replace(/&gt;/g, '>')
      .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
  }
  function dedupeParagraphs(html) {
    var seen = {};
    try {
      return String(html).replace(/<p([^>]*)>([\s\S]*?)<\/p>/gi, function (m, attrs, inner) {
        var text = decHtml(inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')).trim();
        if (!text) return m;
        if (text.indexOf(ESSAY_MARK) !== -1 || text.indexOf(STORY_MARK) !== -1) return m;
        var kept = [];
        splitSents(text).forEach(function (s) {
          var k = normSent(s);
          if (!k || seen[k]) return;
          seen[k] = 1;
          kept.push(s);
        });
        if (!kept.length) return m;
        return '<p' + attrs + '>' + escHtml(kept.join(' ')) + '</p>';
      });
    } catch (e) { return html; }
  }

  /* ---------------- math guard: route math-keyword topics to the solver ---------------- */
  function looksMathTopic(t) {
    var s = String(t || '');
    if (!s.trim()) return false;
    try {
      if (typeof ROOT.looksLikeMath === 'function' && ROOT.looksLikeMath(s)) return true;
    } catch (e) { /* fall through to local test */ }
    if (/essay|paper|story|stories|poem|history of|biography|explain|discuss|overview|impact of|influence of|write about/i.test(s)) return false;
    return /solve|calculat|comput|evaluat|simplify|factor|expand|deriv|integr|quadratic|equation|matrix|determinant|gcd|lcm|prime|percent|theorem|formula|kinematic|projectile|circuit|stoichi|trigonometr|logarithm|polynomial|x\s*[=^]|=\s*-?\d|\d+\s*[+\-*/^]\s*\d|find\s+(the\s+)?(roots?|slope|area|volume|x\b)/i.test(s);
  }
  function tryMathRoute(topic, paperEl) {
    try {
      if (typeof ROOT.solveComplexMathAndPhysics !== 'function') return false;
      var out = ROOT.solveComplexMathAndPhysics(topic);
      if (typeof out !== 'string' || !out.trim()) return false;
      if (paperEl) {
        paperEl.innerHTML = '<div class="mb-2 px-3 py-1.5 bg-teal-500/10 border border-teal-500/20 ' +
          'text-teal-600 dark:text-teal-400 text-[10px] rounded-lg uppercase tracking-wider font-bold">' +
          'Math request detected — solved offline instead of essay draft</div>' + out;
      }
      try {
        if (typeof ROOT.MathJax !== 'undefined' && ROOT.MathJax && ROOT.MathJax.typesetPromise) ROOT.MathJax.typesetPromise();
      } catch (e) { /* ignore */ }
      try { if (typeof ROOT.showToast === 'function') ROOT.showToast('Math detected — solved offline.'); } catch (e) { }
      try {
        if (typeof ROOT.saveGeneratedDocument === 'function') {
          ROOT.saveGeneratedDocument(String(topic).slice(0, 60) || 'Math solution', out, 'Solver');
        }
      } catch (e) { /* ignore */ }
      return true;
    } catch (e) { return false; }
  }

  /* ---------------- style state + pane control ---------------- */
  function loadState() {
    var style = 'nonfiction', manual = false;
    try {
      var raw = lsGet(STORAGE_KEY, '');
      if (raw) {
        var p = JSON.parse(raw);
        if (p && STYLES.indexOf(p.style) !== -1) { style = p.style; manual = !!p.manual; }
      }
    } catch (e) { /* corrupt state falls back to defaults */ }
    return { style: style, manual: manual };
  }
  var state = loadState();
  function saveState() { lsSet(STORAGE_KEY, JSON.stringify(state)); }
  function currentStyle() {
    if (state.manual) return state.style;
    try {
      var mode = ROOT.document && ROOT.document.getElementById('composer-mode');
      if (mode && mode.value === 'creative') return 'fiction';
    } catch (e) { /* ignore */ }
    return 'nonfiction';
  }
  function setStyle(s, manual) {
    if (STYLES.indexOf(s) === -1) return currentStyle();
    state.style = s;
    state.manual = !!manual;
    saveState();
    syncControl();
    return state.style;
  }

  var BTN_BASE = 'px-2.5 py-1 text-[11px] font-bold transition ';
  var BTN_ON = 'bg-violet-600 text-white ';
  var BTN_OFF = 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 ';
  function controlHtml() {
    var h = '<div class="flex flex-wrap items-center gap-2 bg-white/60 dark:bg-slate-950/60 ' +
      'border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-2" data-cs90-control>' +
      '<span class="text-[11px] font-bold text-slate-800 dark:text-slate-100">Structure</span>' +
      '<span class="inline-flex rounded-lg border border-slate-300 dark:border-slate-700 overflow-hidden shrink-0" role="group" aria-label="Output structure">';
    STYLES.forEach(function (s) {
      h += '<button type="button" data-cs90-set="' + s + '" class="' + BTN_BASE + BTN_OFF + '" aria-pressed="false">' + STYLE_LABEL[s] + '</button>';
    });
    h += '</span><span class="text-[10px] text-slate-600 dark:text-slate-300">Reshapes offline output: openings, closings, arc.</span></div>';
    return h;
  }
  function syncControl() {
    try {
      var doc = ROOT.document;
      if (!doc || typeof doc.querySelectorAll !== 'function') return;
      var eff = currentStyle();
      var btns = doc.querySelectorAll('[data-cs90-set]');
      for (var i = 0; i < btns.length; i++) {
        var on = btns[i].getAttribute('data-cs90-set') === eff;
        btns[i].setAttribute('aria-pressed', on ? 'true' : 'false');
        btns[i].className = BTN_BASE + (on ? BTN_ON : BTN_OFF);
      }
    } catch (e) { /* ignore */ }
  }
  function injectControl() {
    try {
      var doc = ROOT.document;
      if (!doc) return false;
      var form = doc.getElementById('composer-form');
      if (!form) return false;
      if (form.querySelector && form.querySelector('[data-cs90-control]')) { syncControl(); return true; }
      var host = doc.createElement('div');
      host.setAttribute('data-cs90-host', '1');
      host.innerHTML = controlHtml();
      form.insertBefore(host, form.firstChild);
      syncControl();
      return true;
    } catch (e) { return false; }
  }
  function wireEvents() {
    if (ROOT.__cs90Events) return;
    ROOT.__cs90Events = true;
    try {
      var doc = ROOT.document;
      if (doc && typeof doc.addEventListener === 'function') {
        doc.addEventListener('click', function (ev) {
          var t = ev.target;
          var b = (t && typeof t.closest === 'function') ? t.closest('[data-cs90-set]') : null;
          if (!b) return;
          setStyle(b.getAttribute('data-cs90-set'), true);
          try { if (typeof ROOT.showToast === 'function') ROOT.showToast('Structure: ' + STYLE_LABEL[state.style] + '. Applies to offline output.'); } catch (e) { }
        });
        doc.addEventListener('change', function (ev) {
          if (ev.target && ev.target.id === 'composer-mode' && !state.manual) syncControl();
        });
      }
    } catch (e) { /* ignore */ }
  }

  /* ---------------- offline output reframing ---------------- */
  function paraTexts(html) {
    var out = [];
    String(html).replace(/<p([^>]*)>([\s\S]*?)<\/p>/gi, function (m, attrs, inner) {
      out.push({ attrs: attrs, html: inner, text: decHtml(inner.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')).trim() });
      return m;
    });
    return out;
  }
  function emitParas(list) {
    return list.map(function (p) {
      return '<p' + p.attrs + '>' + escHtml(p.text) + '</p>';
    }).join('');
  }
  function reframeEssay(paperHtml, style, topic) {
    var m = String(paperHtml).match(/^([\s\S]*?<div class="mb-4">[\s\S]*?<\/div>)([\s\S]*)$/);
    var head = m ? m[1] : '', body = m ? m[2] : String(paperHtml);
    var paras = paraTexts(body);
    if (!paras.length) return paperHtml;
    if (paras.length && isGenericIntro(paras[0].text)) {
      paras[0].text = pickOpener(style, topic);
    }
    if (paras.length > 1 && isGenericConclusion(paras[paras.length - 1].text)) {
      paras[paras.length - 1].text = pickCloser(style, topic);
    }
    if (style === 'argumentative' && paras.length > 2) {
      var hasCounter = paras.some(function (p) { return /on the other hand|counterpoint|objection|critics (of|argue)|steel-man|steelman/i.test(p.text); });
      if (!hasCounter) {
        var bridge = (topic ? 'The strongest objection runs as follows: even if the account of ' + topic +
          ' above is broadly right, the costs, edge cases, and dissenting evidence deserve their hearing. ' : '') +
          'On the other hand, critics argue the trade-offs outweigh the gains, and they point to cases where the same logic misfired. ' +
          'That challenge sharpens the thesis instead of sinking it, because it forces each claim to earn its keep.';
        paras.splice(paras.length - 1, 0, { attrs: ' class="counterpoint"', text: bridge });
      }
    }
    return head + emitParas(paras);
  }
  function reframeStory(paperHtml, genre, topic, prot) {
    var m = String(paperHtml).match(/^([\s\S]*?<\/div>)([\s\S]*)$/);
    var head = m ? m[1] : '', body = m ? m[2] : String(paperHtml);
    var paras = paraTexts(body);
    if (!paras.length) return paperHtml;
    if (paras[0].text.indexOf(STORY_OPEN_SIG) === 0) {
      paras[0].text = genreOpener(genre, topic, prot);
    }
    if (paras.length > 1 && paras[paras.length - 1].text.indexOf(STORY_CLOSE_SIG) === 0) {
      paras[paras.length - 1].text = genreCloser(genre, topic, prot);
    }
    return head + emitParas(paras);
  }
  function postProcess(style, topic) {
    try {
      var doc = ROOT.document;
      if (!doc) return;
      var paper = doc.getElementById('essay-paper');
      if (!paper) return;
      var html = paper.innerHTML;
      if (!html || !html.trim()) return;
      var isEssay = html.indexOf(ESSAY_MARK) !== -1;
      var isStory = html.indexOf(STORY_MARK) !== -1;
      if (isEssay) {
        var mode = 'scholarly';
        try {
          var mel = doc.getElementById('composer-mode');
          if (mel && mel.value) mode = mel.value;
        } catch (e) { /* ignore */ }
        html = reframeEssay(html, mode === 'creative' ? 'fiction' : style, topic);
      } else if (isStory) {
        var genre = 'auto', prot = 'The protagonist';
        try {
          var gel = doc.getElementById('selected-genre');
          if (gel && gel.value) genre = gel.value;
          var pel = doc.getElementById('story-protagonist');
          if (pel) prot = (pel.options && pel.selectedIndex >= 0 && pel.options[pel.selectedIndex].text) || pel.value || prot;
        } catch (e) { /* ignore */ }
        html = reframeStory(html, genre, topic, prot);
      }
      paper.innerHTML = dedupeParagraphs(html);
    } catch (e) { /* display stays as generated */ }
  }

  /* ---------------- wrap runComposition (math guard + reframe) ---------------- */
  function installWrap() {
    if (typeof ROOT.runComposition !== 'function' || ROOT.runComposition.__csV90) return !!ROOT.runComposition;
    var orig = ROOT.runComposition;
    var wrapped = async function () {
      var topic = '', paper = null;
      try {
        var doc = ROOT.document;
        if (doc) {
          var tel = doc.getElementById('composer-topic');
          if (tel) topic = tel.value || '';
          paper = doc.getElementById('essay-paper');
        }
      } catch (e) { /* ignore */ }
      var style = currentStyle();
      try {
        if (topic && looksMathTopic(topic) && tryMathRoute(topic, paper)) return;
      } catch (e) { /* fall through to normal generation */ }
      var r = await orig.apply(this, arguments);
      try { postProcess(style, topic); } catch (e) { /* keep generated output */ }
      return r;
    };
    wrapped.__csV90 = true;
    ROOT.runComposition = wrapped;
    return true;
  }

  function init() {
    try { installWrap(); } catch (e) { /* ignore */ }
    try { injectControl(); } catch (e) { /* ignore */ }
    try { wireEvents(); } catch (e) { /* ignore */ }
    try { syncControl(); } catch (e) { /* ignore */ }
  }

  ROOT.ComposeStyleV90 = {
    version: '9.0',
    styles: STYLES.slice(),
    get: currentStyle,
    set: setStyle,
    pickOpener: pickOpener,
    pickCloser: pickCloser,
    genreOpener: genreOpener,
    genreCloser: genreCloser,
    dedupeParagraphs: dedupeParagraphs,
    looksMathTopic: looksMathTopic,
    isGenericIntro: isGenericIntro,
    isGenericConclusion: isGenericConclusion,
    reframeEssay: reframeEssay,
    reframeStory: reframeStory,
    installWrap: installWrap,
    injectControl: injectControl
  };

  init();
  try {
    if (ROOT.document && ROOT.document.readyState === 'loading' &&
        typeof ROOT.document.addEventListener === 'function') {
      ROOT.document.addEventListener('DOMContentLoaded', init);
    }
  } catch (e) { /* ignore */ }
  if (typeof setInterval === 'function') {
    var tries = 0;
    var timer = setInterval(function () {
      tries++;
      init();
      var done = !!(ROOT.runComposition && ROOT.runComposition.__csV90);
      if (done || tries >= 40) clearInterval(timer);
    }, 250);
  }
})();
