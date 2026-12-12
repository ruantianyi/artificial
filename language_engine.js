/**
 * language_engine.js -- deterministic, rule-based writing practice engine.
 * Pure if-else / data logic. No AI, no models, no network, no external assets.
 *
 * CONTRACT
 *   window.LE = { version: 1, registerLesson(slug, data), mountAll(),
 *                 grade(exercise, text), CRITERIA: {...}, GENERIC: [...] }
 *   registerLesson(slug, {exercises:[Exercise, ...]}) stores a lesson's
 *     exercises by slug. Callable before or after DOM ready. Re-registering
 *     the same slug replaces its list; exercise ids update the id lookup.
 *   mountAll() finds every [data-le-exercise="<id>"] element, looks the id up
 *     in registered lessons or LE.GENERIC, and renders prompt, textarea,
 *     live word/sentence counter, a "Check my writing" button and a results
 *     region. Idempotent: mounted elements are marked data-le-mounted="1"
 *     and skipped on later calls. Unknown ids are left unmounted (no mark)
 *     so a later registerLesson + mountAll can still fill them.
 *   grade(exercise, text) is pure. `exercise` may be an Exercise object or a
 *     bare criteria array. Returns
 *       {scorePct, criteria:[{id,label,pass,weight,earned}],
 *        feedback:[strings], words, sentences}
 *     scorePct = round(100 * earned / totalWeight). Empty text always
 *     scores 0 and feedback[0] asks for writing and restates minWords.
 *
 * TESTERS -- LE.CRITERIA[name](text, arg) -> boolean. grade() calls these.
 *   contains(text, arg)            arg: phrase, or array of phrases (ALL must
 *                                  occur). Match is on normalized text
 *                                  (lowercase, whitespace collapsed) as a
 *                                  substring bounded by non-alphanumerics.
 *   anyOf(text, arg)               arg: phrase or array; passes if ANY phrase
 *                                  occurs (same normalization/boundaries).
 *   notContains(text, arg)         phrase or array; passes if NONE occur.
 *                                  (Grade forces every criterion to fail on
 *                                  empty text, so this never earns on blank.)
 *   regex(text, arg)               arg: pattern source string, compiled with
 *                                  flag i; or {pattern, flags} (i is forced
 *                                  on). Tested against the original text.
 *   wordCount(text, arg)           arg: minimum words (number), or {min,max}.
 *   wordBand(text, arg)            arg: {min,max} or [min,max]; inclusive.
 *   sentenceCount(text, arg)       arg: minimum sentences, or {min,max}.
 *                                  Sentences = count of [.!?]+ groups.
 *   sentenceCountRange(text, arg)  arg: {min,max} or [min,max]; inclusive.
 *   startsWith(text, arg)          trimmed, lowercased text starts with arg
 *                                  (arg: string, or array = any of them).
 *   endsWith(text, arg)            same, for the end of the trimmed text.
 *   Words = trimmed text split on whitespace (0 when empty).
 *
 * EXERCISE SHAPE
 *   {id, kind:'respond'|'revise'|'identify', title, prompt (HTML allowed),
 *    passage?, minWords, criteria:[{id,label,test,arg,weight,hint,passHint?}],
 *    model, exemplarPhrases?}
 *   On pass, feedback uses criterion.passHint or a default line naming the
 *   label. On fail, feedback uses criterion.hint (write one per criterion).
 *
 * OPEN-RESPONSE REUSE (no lesson registration needed)
 *   LE.gradeOpenResponse(text, criteriaSpec)
 *     criteriaSpec: a criteria array, e.g.
 *       LE.gradeOpenResponse(myText, [
 *         {id:'evidence', label:'Evidence', test:'anyOf',
 *          arg:['for example','this shows that'], weight:2,
 *          hint:'Add evidence: start a sentence with "For example, ...".'},
 *         {id:'length', label:'Length', test:'wordCount', arg:60,
 *          weight:1, hint:'Write at least 60 words.'}])
 *     or a single criterion object, or an exercise-like {criteria:[...]}.
 *     It runs the identical grade() path. minWords in the empty-text
 *     message is derived from any wordCount/wordBand criterion.
 *
 * LE.GENERIC is the built-in exercise library (array of Exercise, also
 * indexed by id: LE.GENERIC['arg-thesis-position']). LE.GENERIC_BY_ID is a
 * plain id->exercise map. LE.lessons is the slug registry.
 */
(function (global) {
  'use strict';

  /* ---------------- text utilities ---------------- */
  function toText(v) { return v == null ? '' : String(v); }
  function normalize(v) { return toText(v).toLowerCase().replace(/\s+/g, ' ').trim(); }
  function countWords(text) {
    var t = toText(text).trim();
    if (!t) return 0;
    return t.split(/\s+/).filter(function (w) { return w.length > 0; }).length;
  }
  function countSentences(text) {
    var m = toText(text).match(/[.!?]+/g);
    return m ? m.length : 0;
  }
  function escapeRegExp(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
  function asArray(v) { return Array.isArray(v) ? v : [v]; }
  function containsPhrase(text, phrase) {
    var hay = normalize(text);
    var needle = normalize(phrase);
    if (!needle) return false;
    try {
      return new RegExp('(?<![a-z0-9])' + escapeRegExp(needle) + '(?![a-z0-9])').test(hay);
    } catch (e) {
      return (' ' + hay + ' ').indexOf(' ' + needle + ' ') !== -1;
    }
  }
  function bandCheck(n, arg) {
    if (typeof arg === 'number') return n >= arg;
    if (Array.isArray(arg)) return n >= arg[0] && (arg[1] == null || n <= arg[1]);
    if (arg && typeof arg === 'object') {
      if (typeof arg.min === 'number' && n < arg.min) return false;
      if (typeof arg.max === 'number' && n > arg.max) return false;
      return true;
    }
    return n >= Number(arg || 0);
  }

  /* ---------------- testers: CRITERIA[name](text, arg) ---------------- */
  var CRITERIA = {
    contains: function (text, arg) {
      return asArray(arg).every(function (p) { return containsPhrase(text, p); });
    },
    anyOf: function (text, arg) {
      return asArray(arg).some(function (p) { return containsPhrase(text, p); });
    },
    notContains: function (text, arg) {
      return asArray(arg).every(function (p) { return !containsPhrase(text, p); });
    },
    regex: function (text, arg) {
      var pattern, flags = 'i';
      if (arg && typeof arg === 'object') {
        pattern = arg.pattern || '';
        if (arg.flags && arg.flags.indexOf('i') === -1) flags = arg.flags + 'i';
        else if (arg.flags) flags = arg.flags;
      } else { pattern = arg; }
      return new RegExp(pattern, flags).test(toText(text));
    },
    wordCount: function (text, arg) { return bandCheck(countWords(text), arg); },
    wordBand: function (text, arg) { return bandCheck(countWords(text), arg); },
    sentenceCount: function (text, arg) { return bandCheck(countSentences(text), arg); },
    sentenceCountRange: function (text, arg) { return bandCheck(countSentences(text), arg); },
    startsWith: function (text, arg) {
      var hay = normalize(text);
      return asArray(arg).some(function (p) {
        var n = normalize(p);
        return n.length > 0 && hay.indexOf(n) === 0;
      });
    },
    endsWith: function (text, arg) {
      var hay = normalize(text);
      return asArray(arg).some(function (p) {
        var n = normalize(p);
        return n.length > 0 && hay.slice(hay.length - n.length) === n;
      });
    }
  };

  /* ---------------- grading (pure) ---------------- */
  function deriveMinWords(criteria) {
    var m = 0;
    (criteria || []).forEach(function (c) {
      if (!c || (c.test !== 'wordCount' && c.test !== 'wordBand')) return;
      var a = c.arg;
      if (typeof a === 'number') m = Math.max(m, a);
      else if (Array.isArray(a) && typeof a[0] === 'number') m = Math.max(m, a[0]);
      else if (a && typeof a.min === 'number') m = Math.max(m, a.min);
    });
    return m;
  }

  function grade(exercise, text) {
    var criteria = [];
    var minWords = 0;
    if (Array.isArray(exercise)) {
      criteria = exercise;
    } else if (exercise && Array.isArray(exercise.criteria)) {
      criteria = exercise.criteria;
      if (typeof exercise.minWords === 'number') minWords = exercise.minWords;
    }
    if (!minWords) minWords = deriveMinWords(criteria);
    text = toText(text);
    var words = countWords(text);
    var sentences = countSentences(text);
    var feedback = [];
    var critResults = [];
    var total = 0;
    var earnedSum = 0;
    if (words === 0) {
      feedback.push('Please write something first' +
        (minWords > 0 ? ' -- aim for at least ' + minWords + ' words' : '') +
        '. Even one short sentence is a good start, then press Check my writing again.');
    }
    criteria.forEach(function (c) {
      c = c || {};
      var weight = (typeof c.weight === 'number' && c.weight > 0) ? c.weight : 1;
      total += weight;
      var pass = false;
      var tester = CRITERIA[c.test];
      if (words > 0 && tester) {
        try { pass = !!tester(text, c.arg); } catch (e) { pass = false; }
      }
      var earned = pass ? weight : 0;
      earnedSum += earned;
      var label = c.label || c.id || 'Criterion';
      critResults.push({ id: c.id || label, label: label, pass: pass, weight: weight, earned: earned });
      if (pass) {
        feedback.push(c.passHint ? String(c.passHint) : 'Good -- "' + label + '" is satisfied. Well done.');
      } else {
        feedback.push(c.hint ? String(c.hint) : 'Try adding something for "' + label + '": a sentence that clearly meets this criterion.');
      }
    });
    var scorePct = 0;
    if (words > 0) {
      scorePct = total > 0 ? Math.round(100 * earnedSum / total) : 100;
    }
    return { scorePct: scorePct, criteria: critResults, feedback: feedback, words: words, sentences: sentences };
  }

  function gradeOpenResponse(text, criteriaSpec) {
    if (Array.isArray(criteriaSpec)) return grade({ criteria: criteriaSpec }, text);
    if (criteriaSpec && Array.isArray(criteriaSpec.criteria)) return grade(criteriaSpec, text);
    if (criteriaSpec && typeof criteriaSpec === 'object') return grade({ criteria: [criteriaSpec] }, text);
    return grade({ criteria: [] }, text);
  }

  /* ---------------- data + registry ---------------- */
  var GENERIC_DATA = [
 {
  "id": "arg-thesis-position",
  "kind": "respond",
  "category": "argumentative",
  "title": "State a clear thesis",
  "prompt": "<p>Your school is considering moving the first lesson later. Write a short argumentative paragraph that states a clear position in its first sentence and supports it.</p><p>Begin by stating your position directly. Then give reasons that a reader can test.</p>",
  "model": "Later school starts help students learn better, and every secondary school should adopt them. Students learn better with later starts because teenagers get more sleep. For example, schools that moved the first lesson later reported fewer students falling asleep in morning classes. This matters because sleep improves memory and attention, so exhausted students cannot build on new ideas. A later start is therefore not softness; it is a practical change that gives teaching a fair chance to work.",
  "criteria": [
   {
    "id": "thesis",
    "label": "Clear thesis in first sentence",
    "test": "startsWith",
    "arg": [
     "later school starts"
    ],
    "weight": 3,
    "hint": "Start with your position in the first sentence, for example: 'Later school starts should...' State exactly what you believe so the reader knows your side at once.",
    "passHint": "Strong opening: your position is clear in the first sentence."
   },
   {
    "id": "reasons",
    "label": "Reasons with because-sentences",
    "test": "anyOf",
    "arg": [
     "because teenagers get more sleep",
     "since teenagers get more sleep",
     "as teenagers get more sleep",
     "this matters because teenagers get more sleep",
     "evidence shows that teenagers get more sleep",
     "this is because teenagers get more sleep",
     "the reason is that teenagers get more sleep",
     "we can see this because teenagers get more sleep",
     "because sleep improves memory and attention",
     "since sleep improves memory and attention",
     "as sleep improves memory and attention",
     "this matters because sleep improves memory and attention",
     "evidence shows that sleep improves memory and attention",
     "this is because sleep improves memory and attention",
     "the reason is that sleep improves memory and attention",
     "we can see this because sleep improves memory and attention",
     "because later school starts help students learn better",
     "since later school starts help students learn better",
     "as later school starts help students learn better",
     "this matters because later school starts help students learn better",
     "evidence shows that later school starts help students learn better",
     "this is because later school starts help students learn better",
     "the reason is that later school starts help students learn better",
     "we can see this because later school starts help students learn better"
    ],
    "weight": 2,
    "hint": "Give reasons using because or since, for example: '...because teenagers get more sleep.' Each reason should answer the question: why is this true?"
   },
   {
    "id": "effects",
    "label": "Explains the effect of the reason",
    "test": "anyOf",
    "arg": [
     "this shows that exhausted students cannot build on new ideas",
     "this suggests that exhausted students cannot build on new ideas",
     "this reveals that exhausted students cannot build on new ideas",
     "this means that exhausted students cannot build on new ideas",
     "in other words, exhausted students cannot build on new ideas",
     "so exhausted students cannot build on new ideas",
     "as a result, exhausted students cannot build on new ideas",
     "consequently, exhausted students cannot build on new ideas",
     "this shows that sleep improves memory and attention",
     "this suggests that sleep improves memory and attention",
     "this reveals that sleep improves memory and attention",
     "this means that sleep improves memory and attention",
     "in other words, sleep improves memory and attention",
     "so sleep improves memory and attention",
     "as a result, sleep improves memory and attention",
     "consequently, sleep improves memory and attention"
    ],
    "weight": 2,
    "hint": "Show the effect of your reason with a phrase such as 'This shows that...' or 'so...', for example: '...so exhausted students cannot build on new ideas.'"
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 60,
    "weight": 1,
    "hint": "Write at least 60 words so your position and support have room to develop."
   },
   {
    "id": "sentences",
    "label": "At least four sentences",
    "test": "sentenceCount",
    "arg": 4,
    "weight": 1,
    "hint": "Write at least four sentences: one for your position, then reasons and effects in separate sentences."
   }
  ],
  "minWords": 60,
  "keyTerms": [
   "later school starts help students learn better",
   "teenagers get more sleep",
   "sleep improves memory and attention",
   "exhausted students cannot build on new ideas"
  ],
  "exemplarPhrases": [
   "For example, this shows that later school starts help students learn better.",
   "This matters because later school starts help students learn better.",
   "Evidence shows that later school starts help students learn better.",
   "In other words, later school starts help students learn better.",
   "This suggests that later school starts help students learn better.",
   "For example, this shows that teenagers get more sleep.",
   "This matters because teenagers get more sleep.",
   "Evidence shows that teenagers get more sleep.",
   "In other words, teenagers get more sleep.",
   "This suggests that teenagers get more sleep.",
   "For example, this shows that sleep improves memory and attention.",
   "This matters because sleep improves memory and attention.",
   "Evidence shows that sleep improves memory and attention.",
   "In other words, sleep improves memory and attention.",
   "This suggests that sleep improves memory and attention."
  ]
 },
 {
  "id": "arg-evidence-reasoning",
  "kind": "respond",
  "category": "argumentative",
  "title": "Evidence plus reasoning",
  "prompt": "<p>Argue that school libraries should stay open at lunch and after lessons. Use a concrete example, then explain what the example proves.</p><p>Do not just assert that libraries are good. Show evidence, then reason from it.</p>",
  "model": "School libraries should stay open through lunch and after the last lesson. For example, students borrow books more often when the library stays open, because borrowing stays easy even on busy days. This shows that access turns a five-minute visit into a reading habit. It also matters since a quiet space helps students finish homework without noise or crowding. A library that is open is therefore a daily invitation to read, not just a room with books.",
  "criteria": [
   {
    "id": "evidence",
    "label": "Concrete example introduced",
    "test": "anyOf",
    "arg": [
     "for example",
     "for instance",
     "one example is",
     "this can be seen when",
     "evidence shows",
     "the text states",
     "specifically",
     "in particular",
     "to illustrate",
     "the details show",
     "this is shown by",
     "a clear example is",
     "the passage shows",
     "indeed",
     "in fact",
     "as shown by",
     "notice how",
     "consider"
    ],
    "weight": 2,
    "hint": "Introduce a concrete example with a phrase such as 'For example,' or 'This can be seen when...' so your claim rests on something observable."
   },
   {
    "id": "reasoning",
    "label": "Reasoning from the example",
    "test": "anyOf",
    "arg": [
     "this shows that access turns a five-minute visit into a reading habit",
     "this suggests that access turns a five-minute visit into a reading habit",
     "this reveals that access turns a five-minute visit into a reading habit",
     "this means that access turns a five-minute visit into a reading habit",
     "in other words, access turns a five-minute visit into a reading habit",
     "so access turns a five-minute visit into a reading habit",
     "as a result, access turns a five-minute visit into a reading habit",
     "consequently, access turns a five-minute visit into a reading habit"
    ],
    "weight": 2,
    "hint": "Reason from your example: say what it proves using 'This shows that...' or 'This suggests that...'."
   },
   {
    "id": "because",
    "label": "Because-clause support",
    "test": "anyOf",
    "arg": [
     "because borrowing stays easy even on busy days",
     "since borrowing stays easy even on busy days",
     "as borrowing stays easy even on busy days",
     "this matters because borrowing stays easy even on busy days",
     "evidence shows that borrowing stays easy even on busy days",
     "this is because borrowing stays easy even on busy days",
     "the reason is that borrowing stays easy even on busy days",
     "we can see this because borrowing stays easy even on busy days",
     "because a quiet space helps students finish homework",
     "since a quiet space helps students finish homework",
     "as a quiet space helps students finish homework",
     "this matters because a quiet space helps students finish homework",
     "evidence shows that a quiet space helps students finish homework",
     "this is because a quiet space helps students finish homework",
     "the reason is that a quiet space helps students finish homework",
     "we can see this because a quiet space helps students finish homework"
    ],
    "weight": 2,
    "hint": "Add because/since clauses that explain why your example matters, for example '...because borrowing stays easy even on busy days.'"
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 65,
    "weight": 1,
    "hint": "Write at least 65 words so the example and reasoning both fit."
   },
   {
    "id": "sentences",
    "label": "At least four sentences",
    "test": "sentenceCount",
    "arg": 4,
    "weight": 1,
    "hint": "Write at least four sentences, separating claim, example, and reasoning."
   }
  ],
  "minWords": 65,
  "keyTerms": [
   "students borrow books more often when the library stays open",
   "access turns a five-minute visit into a reading habit",
   "a quiet space helps students finish homework"
  ],
  "exemplarPhrases": [
   "For example, this shows that students borrow books more often when the library stays open.",
   "This matters because students borrow books more often when the library stays open.",
   "Evidence shows that students borrow books more often when the library stays open.",
   "In other words, students borrow books more often when the library stays open.",
   "This suggests that students borrow books more often when the library stays open.",
   "For example, this shows that access turns a five-minute visit into a reading habit.",
   "This matters because access turns a five-minute visit into a reading habit.",
   "Evidence shows that access turns a five-minute visit into a reading habit.",
   "In other words, access turns a five-minute visit into a reading habit.",
   "This suggests that access turns a five-minute visit into a reading habit.",
   "For example, this shows that a quiet space helps students finish homework.",
   "This matters because a quiet space helps students finish homework.",
   "Evidence shows that a quiet space helps students finish homework.",
   "In other words, a quiet space helps students finish homework.",
   "This suggests that a quiet space helps students finish homework."
  ]
 },
 {
  "id": "arg-counterargument",
  "kind": "respond",
  "category": "argumentative",
  "title": "Counterargument and rebuttal",
  "prompt": "<p>Write about homework for younger secondary pupils (age 11 to 13). Acknowledge the strongest argument against your position, then answer it.</p><p>Name the other side fairly before you rebut it. Ending with 'however' alone is not enough: say what the other view misses.</p>",
  "model": "Homework should be shorter and set less often in the early years of secondary school. Admittedly, some may argue that homework builds discipline, and regular practice does help older pupils consolidate difficult ideas. However, younger pupils who are tired after a full day often copy answers rather than think. This shows that too much homework can crowd out reading and sleep, because families lose the calm time that helps learning stick. Shorter tasks, set with a clear purpose, would protect both discipline and rest.",
  "criteria": [
   {
    "id": "concession",
    "label": "Counterargument acknowledged fairly",
    "test": "anyOf",
    "arg": [
     "admittedly",
     "it is true that",
     "although critics argue that",
     "some may argue that",
     "while it is true that",
     "of course",
     "granted that",
     "even though",
     "some people believe that",
     "it is understandable that"
    ],
    "weight": 2,
    "hint": "Acknowledge the other side fairly first, using a phrase such as 'Admittedly...' or 'Some may argue that...' and state their strongest point, not a weak one."
   },
   {
    "id": "rebuttal",
    "label": "Rebuttal pivots on the flaw",
    "test": "anyOf",
    "arg": [
     "however",
     "nevertheless",
     "yet",
     "even so",
     "but this ignores",
     "what this view misses is",
     "in reality",
     "on closer inspection",
     "still",
     "despite this"
    ],
    "weight": 2,
    "hint": "Pivot with however/nevertheless, then say exactly what the other view misses, for example what tired younger pupils actually do with homework."
   },
   {
    "id": "effect",
    "label": "Effect explained",
    "test": "anyOf",
    "arg": [
     "this shows that too much homework can crowd out reading and sleep",
     "this suggests that too much homework can crowd out reading and sleep",
     "this reveals that too much homework can crowd out reading and sleep",
     "this means that too much homework can crowd out reading and sleep",
     "in other words, too much homework can crowd out reading and sleep",
     "so too much homework can crowd out reading and sleep",
     "as a result, too much homework can crowd out reading and sleep",
     "consequently, too much homework can crowd out reading and sleep"
    ],
    "weight": 2,
    "hint": "State the effect of your position with 'This shows that...' so the rebuttal leads to a consequence."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 70,
    "weight": 1,
    "hint": "Write at least 70 words so concession, rebuttal, and conclusion all fit."
   },
   {
    "id": "sentences",
    "label": "At least four sentences",
    "test": "sentenceCount",
    "arg": 4,
    "weight": 1,
    "hint": "Write at least four sentences: position, concession, rebuttal, then conclusion."
   }
  ],
  "minWords": 70,
  "keyTerms": [
   "too much homework can crowd out reading and sleep",
   "families lose the calm time that helps learning stick",
   "shorter tasks would protect both discipline and rest"
  ],
  "exemplarPhrases": [
   "For example, this shows that too much homework can crowd out reading and sleep.",
   "This matters because too much homework can crowd out reading and sleep.",
   "Evidence shows that too much homework can crowd out reading and sleep.",
   "In other words, too much homework can crowd out reading and sleep.",
   "This suggests that too much homework can crowd out reading and sleep.",
   "For example, this shows that families lose the calm time that helps learning stick.",
   "This matters because families lose the calm time that helps learning stick.",
   "Evidence shows that families lose the calm time that helps learning stick.",
   "In other words, families lose the calm time that helps learning stick.",
   "This suggests that families lose the calm time that helps learning stick.",
   "For example, this shows that shorter tasks would protect both discipline and rest.",
   "This matters because shorter tasks would protect both discipline and rest.",
   "Evidence shows that shorter tasks would protect both discipline and rest.",
   "In other words, shorter tasks would protect both discipline and rest.",
   "This suggests that shorter tasks would protect both discipline and rest."
  ]
 },
 {
  "id": "arg-concession",
  "kind": "respond",
  "category": "argumentative",
  "title": "Concede, then qualify",
  "prompt": "<p>Should students be allowed to use phones in school? Write a balanced position: concede one real benefit of phones, then qualify your permission with limits.</p><p>A good answer agrees where the other side is right and still lands on a clear, limited position.</p>",
  "model": "Phones should be allowed in school only under clear limits. It is true that phones are useful research tools, and older students can check a fact in seconds. Even so, a phone on the desk breaks attention because notifications pull pupils away from the lesson. This suggests that phones belong in bags during lessons but can be used at break for genuine needs. Clear limits would keep the benefit while protecting focus.",
  "criteria": [
   {
    "id": "concession",
    "label": "Real benefit conceded",
    "test": "anyOf",
    "arg": [
     "admittedly",
     "it is true that",
     "although critics argue that",
     "some may argue that",
     "while it is true that",
     "of course",
     "granted that",
     "even though",
     "some people believe that",
     "it is understandable that"
    ],
    "weight": 2,
    "hint": "Concede a real benefit first with a phrase such as 'It is true that...', then name the benefit concretely."
   },
   {
    "id": "qualification",
    "label": "Position is qualified with limits",
    "test": "anyOf",
    "arg": [
     "only under clear limits",
     "clear limits",
     "provided that",
     "only if",
     "with clear limits",
     "bags during lessons",
     "used at break",
     "limits would keep the benefit",
     "under clear limits"
    ],
    "weight": 2,
    "hint": "Qualify your position: add limits with words such as 'only under clear limits' or 'provided that...' so permission is not unlimited."
   },
   {
    "id": "effect",
    "label": "Reasoned effect",
    "test": "anyOf",
    "arg": [
     "this shows that phones belong in bags during lessons",
     "this suggests that phones belong in bags during lessons",
     "this reveals that phones belong in bags during lessons",
     "this means that phones belong in bags during lessons",
     "in other words, phones belong in bags during lessons",
     "so phones belong in bags during lessons",
     "as a result, phones belong in bags during lessons",
     "consequently, phones belong in bags during lessons"
    ],
    "weight": 2,
    "hint": "State the consequence of your qualified position with 'This suggests that...' or 'This shows that...'."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 60,
    "weight": 1,
    "hint": "Write at least 60 words to fit concession, qualification, and conclusion."
   },
   {
    "id": "sentences",
    "label": "At least four sentences",
    "test": "sentenceCount",
    "arg": 4,
    "weight": 1,
    "hint": "Write at least four sentences."
   }
  ],
  "minWords": 60,
  "keyTerms": [
   "phones belong in bags during lessons",
   "a phone on the desk breaks attention",
   "notifications pull pupils away from the lesson"
  ],
  "exemplarPhrases": [
   "For example, this shows that phones belong in bags during lessons.",
   "This matters because phones belong in bags during lessons.",
   "Evidence shows that phones belong in bags during lessons.",
   "In other words, phones belong in bags during lessons.",
   "This suggests that phones belong in bags during lessons.",
   "For example, this shows that a phone on the desk breaks attention.",
   "This matters because a phone on the desk breaks attention.",
   "Evidence shows that a phone on the desk breaks attention.",
   "In other words, a phone on the desk breaks attention.",
   "This suggests that a phone on the desk breaks attention.",
   "For example, this shows that notifications pull pupils away from the lesson.",
   "This matters because notifications pull pupils away from the lesson.",
   "Evidence shows that notifications pull pupils away from the lesson.",
   "In other words, notifications pull pupils away from the lesson.",
   "This suggests that notifications pull pupils away from the lesson."
  ]
 },
 {
  "id": "arg-conclusion-significance",
  "kind": "respond",
  "category": "argumentative",
  "title": "Conclusion with significance",
  "prompt": "<p>Finish an argument for sending books home from school. Your final paragraph must begin with a conclusion signal and end by explaining why the point matters beyond the immediate moment.</p>",
  "model": "In conclusion, protecting time for reading at home matters far beyond one school term. Twenty minutes of daily reading builds vocabulary because pupils meet words in context instead of lists. This shows that small daily habits compound, as a pupil who finishes one book a month reads twelve books a year. Schools that send books home are therefore building habits that last into adult life.",
  "criteria": [
   {
    "id": "conclusion-start",
    "label": "Begins with a conclusion signal",
    "test": "startsWith",
    "arg": [
     "in conclusion",
     "overall,",
     "to conclude",
     "in short,"
    ],
    "weight": 2,
    "hint": "Begin with a conclusion signal such as 'In conclusion,' so the reader knows you are closing, not starting a new point."
   },
   {
    "id": "significance",
    "label": "Explains wider significance",
    "test": "anyOf",
    "arg": [
     "this shows that small daily habits compound",
     "this suggests that small daily habits compound",
     "this reveals that small daily habits compound",
     "this means that small daily habits compound",
     "in other words, small daily habits compound",
     "so small daily habits compound",
     "as a result, small daily habits compound",
     "consequently, small daily habits compound",
     "this shows that protecting time for reading at home matters far beyond one school term",
     "this suggests that protecting time for reading at home matters far beyond one school term",
     "this reveals that protecting time for reading at home matters far beyond one school term",
     "this means that protecting time for reading at home matters far beyond one school term",
     "in other words, protecting time for reading at home matters far beyond one school term",
     "so protecting time for reading at home matters far beyond one school term",
     "as a result, protecting time for reading at home matters far beyond one school term",
     "consequently, protecting time for reading at home matters far beyond one school term"
    ],
    "weight": 2,
    "hint": "Explain why the point matters beyond today with 'This shows that...' and a consequence that lasts, such as habits compounding over years."
   },
   {
    "id": "ending",
    "label": "Ends on significance",
    "test": "endsWith",
    "arg": [
     "habits that last into adult life",
     "habits that last into adult life.",
     "into adult life",
     "last into adult life."
    ],
    "weight": 2,
    "hint": "End on the wider significance, finishing with the lasting effect rather than a summary of facts."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 50,
    "weight": 1,
    "hint": "Write at least 50 words."
   },
   {
    "id": "sentences",
    "label": "At least three sentences",
    "test": "sentenceCount",
    "arg": 3,
    "weight": 1,
    "hint": "Write at least three sentences."
   }
  ],
  "minWords": 50,
  "keyTerms": [
   "small daily habits compound",
   "pupils meet words in context instead of lists",
   "reading at home matters far beyond one school term"
  ],
  "exemplarPhrases": [
   "For example, this shows that small daily habits compound.",
   "This matters because small daily habits compound.",
   "Evidence shows that small daily habits compound.",
   "In other words, small daily habits compound.",
   "This suggests that small daily habits compound.",
   "For example, this shows that pupils meet words in context instead of lists.",
   "This matters because pupils meet words in context instead of lists.",
   "Evidence shows that pupils meet words in context instead of lists.",
   "In other words, pupils meet words in context instead of lists.",
   "This suggests that pupils meet words in context instead of lists.",
   "For example, this shows that reading at home matters far beyond one school term.",
   "This matters because reading at home matters far beyond one school term.",
   "Evidence shows that reading at home matters far beyond one school term.",
   "In other words, reading at home matters far beyond one school term.",
   "This suggests that reading at home matters far beyond one school term."
  ]
 },
 {
  "id": "ana-quote-integration",
  "kind": "respond",
  "category": "analytical",
  "title": "Integrating a quotation",
  "prompt": "<p>Read the passage below. Analyse how the writer uses the short quoted fragment about the light. Refer to the quote, name what it shows, and explain its effect.</p>",
  "model": "The writer integrates the quote smoothly by introducing it as a reward after effort: she writes, \"the light had waited for him all winter.\" This shows that the staircase becomes a test of patience, because each turn delays the reward he wants. The short quoted fragment matters because it puts the light in the keeper's own hopes rather than in a general description. The quote therefore proves the theme of patient endurance instead of merely decorating the scene.",
  "criteria": [
   {
    "id": "quote-verb",
    "label": "Quote introduced with a reporting verb",
    "test": "anyOf",
    "arg": [
     "writes",
     "notes",
     "observes",
     "reveals",
     "says",
     "argues",
     "describes",
     "suggests",
     "points out",
     "explains",
     "shows",
     "states",
     "comments",
     "records",
     "adds"
    ],
    "weight": 2,
    "hint": "Introduce the quote with a reporting verb such as writes, notes, or observes, for example: 'she writes, \"...\"'."
   },
   {
    "id": "quoted-evidence",
    "label": "Exact quoted fragment included",
    "test": "regex",
    "arg": "\"[^\"]{8,}\"",
    "weight": 2,
    "hint": "Include an exact quoted fragment in double quotes, at least eight characters long, copied from the passage."
   },
   {
    "id": "effect",
    "label": "Effect of the quote explained",
    "test": "anyOf",
    "arg": [
     "this shows that the staircase becomes a test of patience",
     "this suggests that the staircase becomes a test of patience",
     "this reveals that the staircase becomes a test of patience",
     "this means that the staircase becomes a test of patience",
     "in other words, the staircase becomes a test of patience",
     "so the staircase becomes a test of patience",
     "as a result, the staircase becomes a test of patience",
     "consequently, the staircase becomes a test of patience"
    ],
    "weight": 2,
    "hint": "Explain the effect with 'This shows that...' naming what the quote reveals about character or theme."
   },
   {
    "id": "because",
    "label": "Because clause explains why quote matters",
    "test": "anyOf",
    "arg": [
     "because each turn delays the reward he wants",
     "since each turn delays the reward he wants",
     "as each turn delays the reward he wants",
     "this matters because each turn delays the reward he wants",
     "evidence shows that each turn delays the reward he wants",
     "this is because each turn delays the reward he wants",
     "the reason is that each turn delays the reward he wants",
     "we can see this because each turn delays the reward he wants",
     "because it puts the light in the keeper's own hopes",
     "since it puts the light in the keeper's own hopes",
     "as it puts the light in the keeper's own hopes",
     "this matters because it puts the light in the keeper's own hopes",
     "evidence shows that it puts the light in the keeper's own hopes",
     "this is because it puts the light in the keeper's own hopes",
     "the reason is that it puts the light in the keeper's own hopes",
     "we can see this because it puts the light in the keeper's own hopes"
    ],
    "weight": 2,
    "hint": "Add a because clause explaining why the wording matters, not just what it says."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   }
  ],
  "minWords": 55,
  "passage": "The lighthouse keeper climbed the spiral stairs slowly, counting each turn as he went. At the top he trimmed the lamp with cold fingers. Below him the sea moved in the dark. He had told himself that the light would be worth the climb, and he was right: \"the light had waited for him all winter.\"",
  "keyTerms": [
   "the staircase becomes a test of patience",
   "each turn delays the reward he wants",
   "the quote proves the theme of patient endurance"
  ],
  "exemplarPhrases": [
   "For example, this shows that the staircase becomes a test of patience.",
   "This matters because the staircase becomes a test of patience.",
   "Evidence shows that the staircase becomes a test of patience.",
   "In other words, the staircase becomes a test of patience.",
   "This suggests that the staircase becomes a test of patience.",
   "For example, this shows that each turn delays the reward he wants.",
   "This matters because each turn delays the reward he wants.",
   "Evidence shows that each turn delays the reward he wants.",
   "In other words, each turn delays the reward he wants.",
   "This suggests that each turn delays the reward he wants.",
   "For example, this shows that the quote proves the theme of patient endurance.",
   "This matters because the quote proves the theme of patient endurance.",
   "Evidence shows that the quote proves the theme of patient endurance.",
   "In other words, the quote proves the theme of patient endurance.",
   "This suggests that the quote proves the theme of patient endurance."
  ]
 },
 {
  "id": "ana-metaphor-own-words",
  "kind": "respond",
  "category": "analytical",
  "title": "Explain a metaphor in your own words",
  "prompt": "<p>Read the line below. Explain what the metaphor means in your own words. Name the device, unpack the image, and say what feeling it creates. Do not simply repeat the line.</p>",
  "model": "The writer's metaphor, \"grief is a room with no windows,\" presents grief as being trapped because the mourner feels shut in with no way out. In other words, grief feels like being shut inside a dark room where no light enters. This shows that the pain is not a passing sadness but a trapped state, since a room surrounds a person on every side. The image also suggests that the sufferer cannot see hope ahead, because windows would normally promise fresh air and a wider view.",
  "criteria": [
   {
    "id": "device",
    "label": "Device named",
    "test": "anyOf",
    "arg": [
     "metaphor",
     "grief is a room"
    ],
    "weight": 2,
    "hint": "Name the device first: say that this is a metaphor comparing grief to something else."
   },
   {
    "id": "quoted",
    "label": "Quotation used as evidence",
    "test": "regex",
    "arg": "\"[^\"]{8,}\"",
    "weight": 1,
    "hint": "Quote a short exact fragment in double quotes, then explain it in your own words."
   },
   {
    "id": "own-words",
    "label": "Meaning restated in own words",
    "test": "anyOf",
    "arg": [
     "this shows that grief feels like being shut inside a dark room",
     "this suggests that grief feels like being shut inside a dark room",
     "this reveals that grief feels like being shut inside a dark room",
     "this means that grief feels like being shut inside a dark room",
     "in other words, grief feels like being shut inside a dark room",
     "so grief feels like being shut inside a dark room",
     "as a result, grief feels like being shut inside a dark room",
     "consequently, grief feels like being shut inside a dark room"
    ],
    "weight": 2,
    "hint": "Restate the meaning in your own words with 'In other words,...' using an image of your own, not the writer's words."
   },
   {
    "id": "because",
    "label": "Explains why the image fits",
    "test": "anyOf",
    "arg": [
     "because the mourner feels shut in with no way out",
     "since the mourner feels shut in with no way out",
     "as the mourner feels shut in with no way out",
     "this matters because the mourner feels shut in with no way out",
     "evidence shows that the mourner feels shut in with no way out",
     "this is because the mourner feels shut in with no way out",
     "the reason is that the mourner feels shut in with no way out",
     "we can see this because the mourner feels shut in with no way out",
     "because a room surrounds a person on every side",
     "since a room surrounds a person on every side",
     "as a room surrounds a person on every side",
     "this matters because a room surrounds a person on every side",
     "evidence shows that a room surrounds a person on every side",
     "this is because a room surrounds a person on every side",
     "the reason is that a room surrounds a person on every side",
     "we can see this because a room surrounds a person on every side"
    ],
    "weight": 2,
    "hint": "Explain why the image fits using because/since, for example why a room suggests being surrounded with no way out."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   }
  ],
  "minWords": 55,
  "passage": "Grief is a room with no windows. You sit in the middle of it, and everything you loved is on the other side of the walls.",
  "keyTerms": [
   "grief feels like being shut inside a dark room",
   "the mourner feels shut in with no way out",
   "a room surrounds a person on every side"
  ],
  "exemplarPhrases": [
   "For example, this shows that grief feels like being shut inside a dark room.",
   "This matters because grief feels like being shut inside a dark room.",
   "Evidence shows that grief feels like being shut inside a dark room.",
   "In other words, grief feels like being shut inside a dark room.",
   "This suggests that grief feels like being shut inside a dark room.",
   "For example, this shows that the mourner feels shut in with no way out.",
   "This matters because the mourner feels shut in with no way out.",
   "Evidence shows that the mourner feels shut in with no way out.",
   "In other words, the mourner feels shut in with no way out.",
   "This suggests that the mourner feels shut in with no way out.",
   "For example, this shows that a room surrounds a person on every side.",
   "This matters because a room surrounds a person on every side.",
   "Evidence shows that a room surrounds a person on every side.",
   "In other words, a room surrounds a person on every side.",
   "This suggests that a room surrounds a person on every side."
  ]
 },
 {
  "id": "ana-characterization",
  "kind": "respond",
  "category": "analytical",
  "title": "Character trait with evidence",
  "prompt": "<p>Read the passage about Mara. Identify her key trait and prove it with actions from the text. A trait word alone is not analysis: link the action to the trait.</p>",
  "model": "Mara is characterised as resourceful because she fixes what others throw away instead of giving up. For example, she rebuilds the broken radio with wire and patience long after the others have left. This shows that Mara is resourceful rather than merely kind, since kindness alone would not have produced a working radio. Her actions therefore reveal a practical, stubborn intelligence that the narrator wants us to admire.",
  "criteria": [
   {
    "id": "trait",
    "label": "Trait named precisely",
    "test": "anyOf",
    "arg": [
     "resourceful",
     "characterised as",
     "characterized as"
    ],
    "weight": 2,
    "hint": "Name a precise trait such as resourceful, stubborn, or inventive. A vague word like nice is too weak."
   },
   {
    "id": "evidence",
    "label": "Action used as evidence",
    "test": "anyOf",
    "arg": [
     "for example",
     "for instance",
     "one example is",
     "this can be seen when",
     "evidence shows",
     "the text states",
     "specifically",
     "in particular",
     "to illustrate",
     "the details show",
     "this is shown by",
     "a clear example is",
     "the passage shows",
     "indeed",
     "in fact",
     "as shown by",
     "notice how",
     "consider"
    ],
    "weight": 2,
    "hint": "Prove the trait with a specific action introduced by 'For example...' taken from the passage."
   },
   {
    "id": "effect",
    "label": "Action linked to trait",
    "test": "anyOf",
    "arg": [
     "this shows that mara is resourceful rather than merely kind",
     "this suggests that mara is resourceful rather than merely kind",
     "this reveals that mara is resourceful rather than merely kind",
     "this means that mara is resourceful rather than merely kind",
     "in other words, mara is resourceful rather than merely kind",
     "so mara is resourceful rather than merely kind",
     "as a result, mara is resourceful rather than merely kind",
     "consequently, mara is resourceful rather than merely kind"
    ],
    "weight": 2,
    "hint": "Link action to trait with 'This shows that...', explaining why the action proves this trait and not just general goodness."
   },
   {
    "id": "because",
    "label": "Because clause",
    "test": "anyOf",
    "arg": [
     "because she fixes what others throw away",
     "since she fixes what others throw away",
     "as she fixes what others throw away",
     "this matters because she fixes what others throw away",
     "evidence shows that she fixes what others throw away",
     "this is because she fixes what others throw away",
     "the reason is that she fixes what others throw away",
     "we can see this because she fixes what others throw away"
    ],
    "weight": 1,
    "hint": "Add a because clause that ties the action to the trait."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   }
  ],
  "minWords": 55,
  "passage": "When the radio broke, the others swept up the pieces and went to lunch. Mara stayed behind. She picked up the wire, the cracked casing and a bent screwdriver, and an hour later the music returned, thin and perfect, as if nothing had happened.",
  "keyTerms": [
   "mara is resourceful rather than merely kind",
   "she fixes what others throw away",
   "her actions reveal a practical stubborn intelligence"
  ],
  "exemplarPhrases": [
   "For example, this shows that mara is resourceful rather than merely kind.",
   "This matters because mara is resourceful rather than merely kind.",
   "Evidence shows that mara is resourceful rather than merely kind.",
   "In other words, mara is resourceful rather than merely kind.",
   "This suggests that mara is resourceful rather than merely kind.",
   "For example, this shows that she fixes what others throw away.",
   "This matters because she fixes what others throw away.",
   "Evidence shows that she fixes what others throw away.",
   "In other words, she fixes what others throw away.",
   "This suggests that she fixes what others throw away.",
   "For example, this shows that her actions reveal a practical stubborn intelligence.",
   "This matters because her actions reveal a practical stubborn intelligence.",
   "Evidence shows that her actions reveal a practical stubborn intelligence.",
   "In other words, her actions reveal a practical stubborn intelligence.",
   "This suggests that her actions reveal a practical stubborn intelligence."
  ]
 },
 {
  "id": "ana-symbolism",
  "kind": "respond",
  "category": "analytical",
  "title": "Symbolism: the cracked mirror",
  "prompt": "<p>Analyse the cracked mirror in the passage. What does it symbolise beyond its literal meaning? Connect the object's damage to the couple's situation.</p>",
  "model": "The cracked mirror symbolises a marriage that can still reflect love but no longer shows a clear image. This suggests that the couple's trust is damaged because cracks spread from a single blow and cannot be smoothed away. The mirror matters because it is an everyday object, so its damage feels like ordinary life breaking rather than a grand tragedy. The writer therefore uses the symbol to show grief that stays visible in the home.",
  "criteria": [
   {
    "id": "symbol",
    "label": "Symbol identified",
    "test": "anyOf",
    "arg": [
     "symbolises",
     "symbolizes",
     "symbol",
     "stands for"
    ],
    "weight": 2,
    "hint": "Name it as a symbol: say the mirror symbolises something beyond a broken household object."
   },
   {
    "id": "effect",
    "label": "Symbolic meaning stated",
    "test": "anyOf",
    "arg": [
     "this shows that the couple's trust is damaged",
     "this suggests that the couple's trust is damaged",
     "this reveals that the couple's trust is damaged",
     "this means that the couple's trust is damaged",
     "in other words, the couple's trust is damaged",
     "so the couple's trust is damaged",
     "as a result, the couple's trust is damaged",
     "consequently, the couple's trust is damaged"
    ],
    "weight": 2,
    "hint": "State the symbolic meaning with 'This suggests that...' linking the cracks to trust or the relationship."
   },
   {
    "id": "because",
    "label": "Why the object works as symbol",
    "test": "anyOf",
    "arg": [
     "because cracks spread from a single blow",
     "since cracks spread from a single blow",
     "as cracks spread from a single blow",
     "this matters because cracks spread from a single blow",
     "evidence shows that cracks spread from a single blow",
     "this is because cracks spread from a single blow",
     "the reason is that cracks spread from a single blow",
     "we can see this because cracks spread from a single blow",
     "because it is an everyday object",
     "since it is an everyday object",
     "as it is an everyday object",
     "this matters because it is an everyday object",
     "evidence shows that it is an everyday object",
     "this is because it is an everyday object",
     "the reason is that it is an everyday object",
     "we can see this because it is an everyday object"
    ],
    "weight": 2,
    "hint": "Explain why this object works as a symbol using because, for example why cracks that cannot be smoothed fit damaged trust."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   },
   {
    "id": "sentences",
    "label": "At least three sentences",
    "test": "sentenceCount",
    "arg": 3,
    "weight": 1,
    "hint": "Write at least three sentences."
   }
  ],
  "minWords": 55,
  "passage": "After the shouting stopped, neither of them touched the mirror in the hall. Its crack ran from corner to corner like a frozen river. They dressed beside it every morning, stepping around its reflection as if it might cut them.",
  "keyTerms": [
   "the couple's trust is damaged",
   "cracks spread from a single blow",
   "a marriage that can still reflect love"
  ],
  "exemplarPhrases": [
   "For example, this shows that the couple's trust is damaged.",
   "This matters because the couple's trust is damaged.",
   "Evidence shows that the couple's trust is damaged.",
   "In other words, the couple's trust is damaged.",
   "This suggests that the couple's trust is damaged.",
   "For example, this shows that cracks spread from a single blow.",
   "This matters because cracks spread from a single blow.",
   "Evidence shows that cracks spread from a single blow.",
   "In other words, cracks spread from a single blow.",
   "This suggests that cracks spread from a single blow.",
   "For example, this shows that a marriage that can still reflect love.",
   "This matters because a marriage that can still reflect love.",
   "Evidence shows that a marriage that can still reflect love.",
   "In other words, a marriage that can still reflect love.",
   "This suggests that a marriage that can still reflect love."
  ]
 },
 {
  "id": "ana-tone-evidence",
  "kind": "identify",
  "category": "analytical",
  "title": "Identify tone with evidence",
  "prompt": "<p>Read the passage. Identify the narrator's tone in one precise word or phrase, then prove it with quoted words and explain the effect on the reader.</p>",
  "model": "The tone is wry and quietly amused because the narrator treats the disaster as a joke at the village's expense. For example, the phrase \"the wettest fete in living memory\" exaggerates with a smile rather than anger. This shows that the narrator is affectionate, since the mockery targets the weather and the organisation, never the villagers themselves. The wry tone therefore invites the reader to laugh with the community instead of pitying it.",
  "criteria": [
   {
    "id": "tone",
    "label": "Tone named precisely",
    "test": "anyOf",
    "arg": [
     "wry",
     "quietly amused",
     "dry humour",
     "dry humor"
    ],
    "weight": 2,
    "hint": "Name the tone precisely in your first sentences, such as wry, affectionate, or quietly amused. Do not just say funny."
   },
   {
    "id": "evidence",
    "label": "Quoted words prove the tone",
    "test": "regex",
    "arg": "\"[^\"]{8,}\"",
    "weight": 2,
    "hint": "Prove the tone with an exact quoted phrase in double quotes from the passage."
   },
   {
    "id": "effect",
    "label": "Effect on reader explained",
    "test": "anyOf",
    "arg": [
     "this shows that the narrator is affectionate",
     "this suggests that the narrator is affectionate",
     "this reveals that the narrator is affectionate",
     "this means that the narrator is affectionate",
     "in other words, the narrator is affectionate",
     "so the narrator is affectionate",
     "as a result, the narrator is affectionate",
     "consequently, the narrator is affectionate"
    ],
    "weight": 2,
    "hint": "Explain the effect with 'This shows that...' saying who the humour targets and how the reader is made to feel."
   },
   {
    "id": "because",
    "label": "Because clause links tone to text",
    "test": "anyOf",
    "arg": [
     "because the narrator treats the disaster as a joke",
     "since the narrator treats the disaster as a joke",
     "as the narrator treats the disaster as a joke",
     "this matters because the narrator treats the disaster as a joke",
     "evidence shows that the narrator treats the disaster as a joke",
     "this is because the narrator treats the disaster as a joke",
     "the reason is that the narrator treats the disaster as a joke",
     "we can see this because the narrator treats the disaster as a joke"
    ],
    "weight": 1,
    "hint": "Link tone to text with a because clause."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   }
  ],
  "minWords": 55,
  "passage": "The fete began under a sky the colour of dishwater. By two o'clock the tombola was afloat, the cake stall had become a cake soup, and someone had already been crowned Wettest Mayor. It was, everyone agreed, the wettest fete in living memory, and the raffle raised more than ever.",
  "keyTerms": [
   "the narrator is affectionate",
   "the narrator treats the disaster as a joke",
   "the tone invites the reader to laugh with the community"
  ],
  "exemplarPhrases": [
   "For example, this shows that the narrator is affectionate.",
   "This matters because the narrator is affectionate.",
   "Evidence shows that the narrator is affectionate.",
   "In other words, the narrator is affectionate.",
   "This suggests that the narrator is affectionate.",
   "For example, this shows that the narrator treats the disaster as a joke.",
   "This matters because the narrator treats the disaster as a joke.",
   "Evidence shows that the narrator treats the disaster as a joke.",
   "In other words, the narrator treats the disaster as a joke.",
   "This suggests that the narrator treats the disaster as a joke.",
   "For example, this shows that the tone invites the reader to laugh with the community.",
   "This matters because the tone invites the reader to laugh with the community.",
   "Evidence shows that the tone invites the reader to laugh with the community.",
   "In other words, the tone invites the reader to laugh with the community.",
   "This suggests that the tone invites the reader to laugh with the community."
  ]
 },
 {
  "id": "ana-connotation-choice",
  "kind": "respond",
  "category": "analytical",
  "title": "Connotation: thrifty or stingy?",
  "prompt": "<p>The narrator could have called her grandfather stingy but chose thrifty. Analyse what the chosen word makes the reader feel, and what the rejected word would have changed.</p>",
  "model": "The writer calls her grandfather thrifty rather than stingy because thrifty carries warm approval while stingy implies meanness. This shows that the narrator admires him, since the chosen word frames careful saving as a virtue. In other words, thrifty praises a man who repairs shoes and wastes nothing, whereas stingy would blame the same habits as coldness. The connotation therefore steers the reader to respect habits that another word would condemn.",
  "criteria": [
   {
    "id": "both-words",
    "label": "Both candidate words weighed",
    "test": "contains",
    "arg": [
     "thrifty",
     "stingy"
    ],
    "weight": 2,
    "hint": "Discuss both words, thrifty and stingy, so the choice itself becomes your evidence. You need both words in your answer."
   },
   {
    "id": "effect",
    "label": "Effect of the choice explained",
    "test": "anyOf",
    "arg": [
     "this shows that the narrator admires him",
     "this suggests that the narrator admires him",
     "this reveals that the narrator admires him",
     "this means that the narrator admires him",
     "in other words, the narrator admires him",
     "so the narrator admires him",
     "as a result, the narrator admires him",
     "consequently, the narrator admires him",
     "this shows that thrifty praises a man who repairs shoes and wastes nothing",
     "this suggests that thrifty praises a man who repairs shoes and wastes nothing",
     "this reveals that thrifty praises a man who repairs shoes and wastes nothing",
     "this means that thrifty praises a man who repairs shoes and wastes nothing",
     "in other words, thrifty praises a man who repairs shoes and wastes nothing",
     "so thrifty praises a man who repairs shoes and wastes nothing",
     "as a result, thrifty praises a man who repairs shoes and wastes nothing",
     "consequently, thrifty praises a man who repairs shoes and wastes nothing"
    ],
    "weight": 2,
    "hint": "Explain what the chosen word does to the reader with 'This shows that...' or 'In other words,...'."
   },
   {
    "id": "because",
    "label": "Connotation contrast explained",
    "test": "anyOf",
    "arg": [
     "because thrifty carries warm approval",
     "since thrifty carries warm approval",
     "as thrifty carries warm approval",
     "this matters because thrifty carries warm approval",
     "evidence shows that thrifty carries warm approval",
     "this is because thrifty carries warm approval",
     "the reason is that thrifty carries warm approval",
     "we can see this because thrifty carries warm approval",
     "because the chosen word frames careful saving as a virtue",
     "since the chosen word frames careful saving as a virtue",
     "as the chosen word frames careful saving as a virtue",
     "this matters because the chosen word frames careful saving as a virtue",
     "evidence shows that the chosen word frames careful saving as a virtue",
     "this is because the chosen word frames careful saving as a virtue",
     "the reason is that the chosen word frames careful saving as a virtue",
     "we can see this because the chosen word frames careful saving as a virtue"
    ],
    "weight": 2,
    "hint": "Contrast the connotations with because: say what approval or blame each word carries."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   }
  ],
  "minWords": 55,
  "passage": "My grandfather was thrifty. He repaired his shoes until the leather gave up, kept every screw in a labelled jam jar, and treated a new coat as a serious moral event. We never doubted that he loved us; we only doubted that love required spending.",
  "keyTerms": [
   "the narrator admires him",
   "thrifty carries warm approval",
   "careful saving is framed as a virtue"
  ],
  "exemplarPhrases": [
   "For example, this shows that the narrator admires him.",
   "This matters because the narrator admires him.",
   "Evidence shows that the narrator admires him.",
   "In other words, the narrator admires him.",
   "This suggests that the narrator admires him.",
   "For example, this shows that thrifty carries warm approval.",
   "This matters because thrifty carries warm approval.",
   "Evidence shows that thrifty carries warm approval.",
   "In other words, thrifty carries warm approval.",
   "This suggests that thrifty carries warm approval.",
   "For example, this shows that careful saving is framed as a virtue.",
   "This matters because careful saving is framed as a virtue.",
   "Evidence shows that careful saving is framed as a virtue.",
   "In other words, careful saving is framed as a virtue.",
   "This suggests that careful saving is framed as a virtue."
  ]
 },
 {
  "id": "nar-scene-purpose",
  "kind": "respond",
  "category": "narrative",
  "title": "Purpose of an opening scene",
  "prompt": "<p>Read the opening scene about Nadia the baker. Explain its purpose: what does the scene establish before any plot conflict begins, and why must it come first?</p>",
  "model": "The opening bakery scene establishes Nadia's discipline because she rises before dawn and checks every shelf by touch. This shows that work, not rest, orders her life, since the ovens come before conversation or breakfast. The scene also sets stakes for the later conflict: a reader who has seen her effort will understand what the rival shop threatens. Purpose therefore comes before plot events; the scene teaches us whose loss to fear.",
  "criteria": [
   {
    "id": "purpose",
    "label": "Scene purpose stated",
    "test": "anyOf",
    "arg": [
     "this shows that work, not rest, orders her life",
     "this suggests that work, not rest, orders her life",
     "this reveals that work, not rest, orders her life",
     "this means that work, not rest, orders her life",
     "in other words, work, not rest, orders her life",
     "so work, not rest, orders her life",
     "as a result, work, not rest, orders her life",
     "consequently, work, not rest, orders her life"
    ],
    "weight": 2,
    "hint": "State the scene's purpose with 'This shows that...' what trait or stake the scene establishes."
   },
   {
    "id": "detail",
    "label": "Concrete scene detail used",
    "test": "anyOf",
    "arg": [
     "before dawn",
     "ovens",
     "bakery",
     "checks every shelf"
    ],
    "weight": 2,
    "hint": "Ground your point in a concrete detail from the scene, such as rising before dawn or checking shelves."
   },
   {
    "id": "because",
    "label": "Why the scene must come first",
    "test": "anyOf",
    "arg": [
     "because she rises before dawn and checks every shelf by touch",
     "since she rises before dawn and checks every shelf by touch",
     "as she rises before dawn and checks every shelf by touch",
     "this matters because she rises before dawn and checks every shelf by touch",
     "evidence shows that she rises before dawn and checks every shelf by touch",
     "this is because she rises before dawn and checks every shelf by touch",
     "the reason is that she rises before dawn and checks every shelf by touch",
     "we can see this because she rises before dawn and checks every shelf by touch"
    ],
    "weight": 2,
    "hint": "Explain with because why this must be shown first, for example what the reader learns before the conflict."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   },
   {
    "id": "sentences",
    "label": "At least three sentences",
    "test": "sentenceCount",
    "arg": 3,
    "weight": 1,
    "hint": "Write at least three sentences."
   }
  ],
  "minWords": 55,
  "passage": "Nadia was at the bakery before the streetlights went out. She lit the ovens by touch, having done it ten thousand times, and ran her hand along each shelf to feel for yesterday's bread, because a customer should never discover what the baker already knows.",
  "keyTerms": [
   "work, not rest, orders her life",
   "she rises before dawn and checks every shelf by touch",
   "the scene sets stakes for the later conflict"
  ],
  "exemplarPhrases": [
   "For example, this shows that work, not rest, orders her life.",
   "This matters because work, not rest, orders her life.",
   "Evidence shows that work, not rest, orders her life.",
   "In other words, work, not rest, orders her life.",
   "This suggests that work, not rest, orders her life.",
   "For example, this shows that she rises before dawn and checks every shelf by touch.",
   "This matters because she rises before dawn and checks every shelf by touch.",
   "Evidence shows that she rises before dawn and checks every shelf by touch.",
   "In other words, she rises before dawn and checks every shelf by touch.",
   "This suggests that she rises before dawn and checks every shelf by touch.",
   "For example, this shows that the scene sets stakes for the later conflict.",
   "This matters because the scene sets stakes for the later conflict.",
   "Evidence shows that the scene sets stakes for the later conflict.",
   "In other words, the scene sets stakes for the later conflict.",
   "This suggests that the scene sets stakes for the later conflict."
  ]
 },
 {
  "id": "nar-turning-point",
  "kind": "respond",
  "category": "narrative",
  "title": "Identifying a turning point",
  "prompt": "<p>Read the passage about Leo and the band. Identify the turning point and explain how it changes the direction of the story. Point to the exact moment and its consequence.</p>",
  "model": "The turning point arrives when Leo stops performing and starts listening, because he finally hears the drummer instead of fighting him. This shows that the argument was never about skill, since pride had hidden a simpler problem. The moment turns the story because Leo's apology costs him the solo he wanted. From then on, the band's music changes from showing off into conversation.",
  "criteria": [
   {
    "id": "effect",
    "label": "Turning point and consequence named",
    "test": "anyOf",
    "arg": [
     "this shows that the argument was never about skill",
     "this suggests that the argument was never about skill",
     "this reveals that the argument was never about skill",
     "this means that the argument was never about skill",
     "in other words, the argument was never about skill",
     "so the argument was never about skill",
     "as a result, the argument was never about skill",
     "consequently, the argument was never about skill"
    ],
    "weight": 2,
    "hint": "Name the turning point and its consequence with 'This shows that...' so the reader sees why direction changes after this moment."
   },
   {
    "id": "detail",
    "label": "Exact moment pinpointed",
    "test": "anyOf",
    "arg": [
     "stops performing",
     "starts listening",
     "apology",
     "solo"
    ],
    "weight": 2,
    "hint": "Pinpoint the exact moment with a detail from the passage, such as stopping performing or an apology that costs something."
   },
   {
    "id": "because",
    "label": "Why the moment turns the story",
    "test": "anyOf",
    "arg": [
     "because he finally hears the drummer instead of fighting him",
     "since he finally hears the drummer instead of fighting him",
     "as he finally hears the drummer instead of fighting him",
     "this matters because he finally hears the drummer instead of fighting him",
     "evidence shows that he finally hears the drummer instead of fighting him",
     "this is because he finally hears the drummer instead of fighting him",
     "the reason is that he finally hears the drummer instead of fighting him",
     "we can see this because he finally hears the drummer instead of fighting him",
     "because leo's apology costs him the solo he wanted",
     "since leo's apology costs him the solo he wanted",
     "as leo's apology costs him the solo he wanted",
     "this matters because leo's apology costs him the solo he wanted",
     "evidence shows that leo's apology costs him the solo he wanted",
     "this is because leo's apology costs him the solo he wanted",
     "the reason is that leo's apology costs him the solo he wanted",
     "we can see this because leo's apology costs him the solo he wanted"
    ],
    "weight": 2,
    "hint": "Explain why this moment turns the story using because, naming what changes from then on."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   },
   {
    "id": "sentences",
    "label": "At least three sentences",
    "test": "sentenceCount",
    "arg": 3,
    "weight": 1,
    "hint": "Write at least three sentences."
   }
  ],
  "minWords": 55,
  "passage": "Leo played louder every time the drummer missed a beat, until the whole band sounded like an argument. Then, mid-song, he stopped. Rather than fill the silence with showing off, he listened, and nodded the drummer back in. After practice he apologised and gave up the solo. The next song sounded like a conversation instead of a fight.",
  "keyTerms": [
   "the argument was never about skill",
   "he finally hears the drummer instead of fighting him",
   "the band's music changes from showing off into conversation"
  ],
  "exemplarPhrases": [
   "For example, this shows that the argument was never about skill.",
   "This matters because the argument was never about skill.",
   "Evidence shows that the argument was never about skill.",
   "In other words, the argument was never about skill.",
   "This suggests that the argument was never about skill.",
   "For example, this shows that he finally hears the drummer instead of fighting him.",
   "This matters because he finally hears the drummer instead of fighting him.",
   "Evidence shows that he finally hears the drummer instead of fighting him.",
   "In other words, he finally hears the drummer instead of fighting him.",
   "This suggests that he finally hears the drummer instead of fighting him.",
   "For example, this shows that the band's music changes from showing off into conversation.",
   "This matters because the band's music changes from showing off into conversation.",
   "Evidence shows that the band's music changes from showing off into conversation.",
   "In other words, the band's music changes from showing off into conversation.",
   "This suggests that the band's music changes from showing off into conversation."
  ]
 },
 {
  "id": "nar-character-change",
  "kind": "respond",
  "category": "narrative",
  "title": "Showing character change",
  "prompt": "<p>Read the passage about Tomas in the workshop. Explain how he changes, contrasting who he was with who he becomes. Point to the action that proves the change.</p>",
  "model": "Tomas changes from hiding mistakes to asking for help because shame teaches him silence before the workshop teaches him something better. This shows that growth begins when pride gets smaller than the problem, since he speaks while his hands still shake. The change matters because a character who admits fear becomes someone the reader can trust with bigger risks later. Change is therefore shown in action, not announced in a speech.",
  "criteria": [
   {
    "id": "effect",
    "label": "Change stated as growth",
    "test": "anyOf",
    "arg": [
     "this shows that growth begins when pride gets smaller than the problem",
     "this suggests that growth begins when pride gets smaller than the problem",
     "this reveals that growth begins when pride gets smaller than the problem",
     "this means that growth begins when pride gets smaller than the problem",
     "in other words, growth begins when pride gets smaller than the problem",
     "so growth begins when pride gets smaller than the problem",
     "as a result, growth begins when pride gets smaller than the problem",
     "consequently, growth begins when pride gets smaller than the problem"
    ],
    "weight": 2,
    "hint": "State the change as growth with 'This shows that...' naming what becomes smaller or larger in the character."
   },
   {
    "id": "contrast",
    "label": "Before-and-after contrast",
    "test": "anyOf",
    "arg": [
     "changes from hiding mistakes to asking for help",
     "hiding mistakes",
     "asking for help"
    ],
    "weight": 2,
    "hint": "Contrast before and after explicitly, for example 'changes from hiding mistakes to asking for help'."
   },
   {
    "id": "because",
    "label": "Cause of the change explained",
    "test": "anyOf",
    "arg": [
     "because shame teaches him silence",
     "since shame teaches him silence",
     "as shame teaches him silence",
     "this matters because shame teaches him silence",
     "evidence shows that shame teaches him silence",
     "this is because shame teaches him silence",
     "the reason is that shame teaches him silence",
     "we can see this because shame teaches him silence"
    ],
    "weight": 2,
    "hint": "Explain the cause of the change with because: what taught the old behaviour and what replaces it."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   },
   {
    "id": "sentences",
    "label": "At least three sentences",
    "test": "sentenceCount",
    "arg": 3,
    "weight": 1,
    "hint": "Write at least three sentences."
   }
  ],
  "minWords": 55,
  "passage": "In the workshop Tomas hid every mistake behind his back, where nobody could see the split wood. One afternoon the joint failed in front of the whole class. His hands shaking, he said out loud, 'I do not know how to fix this.' Mr Ash knelt down and showed him. Tomas nodded, and for the first time that term, he asked a second question.",
  "keyTerms": [
   "growth begins when pride gets smaller than the problem",
   "shame teaches him silence",
   "tomas changes from hiding mistakes to asking for help"
  ],
  "exemplarPhrases": [
   "For example, this shows that growth begins when pride gets smaller than the problem.",
   "This matters because growth begins when pride gets smaller than the problem.",
   "Evidence shows that growth begins when pride gets smaller than the problem.",
   "In other words, growth begins when pride gets smaller than the problem.",
   "This suggests that growth begins when pride gets smaller than the problem.",
   "For example, this shows that shame teaches him silence.",
   "This matters because shame teaches him silence.",
   "Evidence shows that shame teaches him silence.",
   "In other words, shame teaches him silence.",
   "This suggests that shame teaches him silence.",
   "For example, this shows that tomas changes from hiding mistakes to asking for help.",
   "This matters because tomas changes from hiding mistakes to asking for help.",
   "Evidence shows that tomas changes from hiding mistakes to asking for help.",
   "In other words, tomas changes from hiding mistakes to asking for help.",
   "This suggests that tomas changes from hiding mistakes to asking for help."
  ]
 },
 {
  "id": "nar-setting-atmosphere",
  "kind": "respond",
  "category": "narrative",
  "title": "Setting creates atmosphere",
  "prompt": "<p>Read the dawn market passage. Analyse how the setting creates atmosphere before any character speaks. Use sensory details and explain their mood effect.</p>",
  "model": "The dawn market creates a tense, expectant atmosphere because every stallholder waits for the first buyers in near silence. This shows that setting carries mood before any character speaks, since the smells of oranges and wet stone sharpen the waiting. The half-light matters because it hides faces and makes each approaching customer feel like an arrival or a threat. Atmosphere is therefore built from sensory detail, not from adjectives alone.",
  "criteria": [
   {
    "id": "atmosphere",
    "label": "Atmosphere named",
    "test": "anyOf",
    "arg": [
     "tense",
     "expectant",
     "atmosphere"
    ],
    "weight": 2,
    "hint": "Name the atmosphere precisely, such as tense or expectant, in your first sentences."
   },
   {
    "id": "effect",
    "label": "Setting carries mood explained",
    "test": "anyOf",
    "arg": [
     "this shows that setting carries mood before any character speaks",
     "this suggests that setting carries mood before any character speaks",
     "this reveals that setting carries mood before any character speaks",
     "this means that setting carries mood before any character speaks",
     "in other words, setting carries mood before any character speaks",
     "so setting carries mood before any character speaks",
     "as a result, setting carries mood before any character speaks",
     "consequently, setting carries mood before any character speaks"
    ],
    "weight": 2,
    "hint": "Explain with 'This shows that...' how setting carries mood before dialogue starts."
   },
   {
    "id": "because",
    "label": "Sensory detail linked to mood",
    "test": "anyOf",
    "arg": [
     "because every stallholder waits for the first buyers",
     "since every stallholder waits for the first buyers",
     "as every stallholder waits for the first buyers",
     "this matters because every stallholder waits for the first buyers",
     "evidence shows that every stallholder waits for the first buyers",
     "this is because every stallholder waits for the first buyers",
     "the reason is that every stallholder waits for the first buyers",
     "we can see this because every stallholder waits for the first buyers",
     "because it hides faces",
     "since it hides faces",
     "as it hides faces",
     "this matters because it hides faces",
     "evidence shows that it hides faces",
     "this is because it hides faces",
     "the reason is that it hides faces",
     "we can see this because it hides faces"
    ],
    "weight": 2,
    "hint": "Link a sensory detail to mood with because, for example waiting buyers or half-light hiding faces."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   },
   {
    "id": "sentences",
    "label": "At least three sentences",
    "test": "sentenceCount",
    "arg": 3,
    "weight": 1,
    "hint": "Write at least three sentences."
   }
  ],
  "minWords": 55,
  "passage": "Before sunrise the market was all smell and shadow: oranges, wet stone, crates stacked like sleeping animals. The stallholders stood with their hands in their pockets, watching the road. Nobody called out yet. The first buyer would decide everything.",
  "keyTerms": [
   "setting carries mood before any character speaks",
   "every stallholder waits for the first buyers",
   "atmosphere is built from sensory detail"
  ],
  "exemplarPhrases": [
   "For example, this shows that setting carries mood before any character speaks.",
   "This matters because setting carries mood before any character speaks.",
   "Evidence shows that setting carries mood before any character speaks.",
   "In other words, setting carries mood before any character speaks.",
   "This suggests that setting carries mood before any character speaks.",
   "For example, this shows that every stallholder waits for the first buyers.",
   "This matters because every stallholder waits for the first buyers.",
   "Evidence shows that every stallholder waits for the first buyers.",
   "In other words, every stallholder waits for the first buyers.",
   "This suggests that every stallholder waits for the first buyers.",
   "For example, this shows that atmosphere is built from sensory detail.",
   "This matters because atmosphere is built from sensory detail.",
   "Evidence shows that atmosphere is built from sensory detail.",
   "In other words, atmosphere is built from sensory detail.",
   "This suggests that atmosphere is built from sensory detail."
  ]
 },
 {
  "id": "nar-opening-hook",
  "kind": "revise",
  "category": "narrative",
  "title": "Rewrite a weak opening as a hook",
  "prompt": "<p>Rewrite the weak opening below as a hook of 2 to 3 sentences. Open in the middle of a problem, not with a name and a wake-up. Keep every flaw phrase out of your rewrite.</p>",
  "model": "When the alarm failed for the third morning running, Sam knew the street had changed. Nobody had come to wake the houses, and the milk bottles stood untouched and sweating in the sun. Something had frightened the whole street awake, and it had gone before sunrise.",
  "criteria": [
   {
    "id": "hook-opening",
    "label": "Opens mid-problem",
    "test": "startsWith",
    "arg": [
     "when the",
     "the alarm",
     "by dawn",
     "the last thing",
     "nobody"
    ],
    "weight": 2,
    "hint": "Open mid-problem in your very first words, for example 'When the alarm...' or 'Nobody had come...'. Do not start with a name and waking up."
   },
   {
    "id": "hook-element",
    "label": "Concrete mystery or tension",
    "test": "anyOf",
    "arg": [
     "nobody",
     "missing",
     "gone",
     "vanished",
     "disappeared",
     "never"
    ],
    "weight": 2,
    "hint": "Add a concrete mystery or tension, such as nobody coming, something missing, or something gone before sunrise."
   },
   {
    "id": "no-flaw",
    "label": "Flaw phrases removed",
    "test": "notContains",
    "arg": [
     "my name is sam and i woke up",
     "it was a normal day",
     "nothing unusual happened"
    ],
    "weight": 2,
    "hint": "Remove the flaw phrases: do not reuse 'my name is... and I woke up', 'it was a normal day', or 'nothing unusual happened'."
   },
   {
    "id": "sentences",
    "label": "Two to three sentences",
    "test": "sentenceCountRange",
    "arg": {
     "min": 2,
     "max": 3
    },
    "weight": 1,
    "hint": "Keep the hook to 2 or 3 sentences so it stays sharp."
   },
   {
    "id": "words",
    "label": "20 to 60 words",
    "test": "wordBand",
    "arg": {
     "min": 20,
     "max": 60
    },
    "weight": 1,
    "hint": "Aim for 20 to 60 words: enough to set the mystery, short enough to stay gripping."
   }
  ],
  "minWords": 20,
  "passage": "My name is Sam and I woke up. It was a normal day. Nothing unusual happened. I got dressed and went downstairs for breakfast.",
  "exemplarPhrases": [
   "When the alarm failed, Sam knew the street had changed.",
   "Nobody had come to wake the houses.",
   "Something had frightened the street awake, and it had gone before sunrise.",
   "The milk bottles stood untouched in the sun."
  ]
 },
 {
  "id": "poe-meter-scansion",
  "kind": "identify",
  "category": "poetry",
  "title": "Scan the metre",
  "prompt": "<p>Scan the two lines below. Identify the metre by name, count the stressed beats and syllables per line, and describe the rhythm effect in your own words.</p>",
  "model": "The lines are written in iambic pentameter because each line carries five stressed beats in ten syllables. For example, the first line moves in pairs, unstressed then stressed, so the rhythm feels like steady speech rather than song. There are five feet per line, and the regular pulse suits the measured work the poem describes. The metre is therefore iambic pentameter, with ten syllables per line and a calm, walking beat.",
  "criteria": [
   {
    "id": "metre",
    "label": "Metre named",
    "test": "anyOf",
    "arg": [
     "iambic pentameter",
     "iambic"
    ],
    "weight": 2,
    "hint": "Name the metre exactly, such as iambic pentameter, rather than just saying it has rhythm."
   },
   {
    "id": "counts",
    "label": "Beats and syllables counted",
    "test": "contains",
    "arg": [
     "five",
     "ten syllables"
    ],
    "weight": 2,
    "hint": "Count the beats and syllables: include both 'five' stressed beats and 'ten syllables' per line."
   },
   {
    "id": "terms",
    "label": "Scansion terms used",
    "test": "regex",
    "arg": "iamb|pentameter|stress",
    "weight": 1,
    "hint": "Use scansion terms such as iamb, pentameter, or stressed/unstressed to show how you scanned the line."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 50,
    "weight": 1,
    "hint": "Write at least 50 words."
   },
   {
    "id": "sentences",
    "label": "At least three sentences",
    "test": "sentenceCount",
    "arg": 3,
    "weight": 1,
    "hint": "Write at least three sentences."
   }
  ],
  "minWords": 50,
  "passage": "The harbour wakes beneath a level sky / and boats repair the patience of the tide",
  "keyTerms": [
   "each line carries five stressed beats",
   "regular pulse suits the measured work",
   "the rhythm feels like steady speech"
  ],
  "exemplarPhrases": [
   "For example, this shows that each line carries five stressed beats.",
   "This matters because each line carries five stressed beats.",
   "Evidence shows that each line carries five stressed beats.",
   "In other words, each line carries five stressed beats.",
   "This suggests that each line carries five stressed beats.",
   "For example, this shows that regular pulse suits the measured work.",
   "This matters because regular pulse suits the measured work.",
   "Evidence shows that regular pulse suits the measured work.",
   "In other words, regular pulse suits the measured work.",
   "This suggests that regular pulse suits the measured work.",
   "For example, this shows that the rhythm feels like steady speech.",
   "This matters because the rhythm feels like steady speech.",
   "Evidence shows that the rhythm feels like steady speech.",
   "In other words, the rhythm feels like steady speech.",
   "This suggests that the rhythm feels like steady speech."
  ]
 },
 {
  "id": "poe-imagery-analysis",
  "kind": "respond",
  "category": "poetry",
  "title": "Analysing imagery",
  "prompt": "<p>Read the night-train lines. Analyse the imagery: what pictures and sounds are created, and what feeling do they build? Distinguish visual from sound imagery.</p>",
  "model": "The poem's imagery turns the night train into a living, restless creature because the carriages breathe smoke and the rails sing under its weight. This suggests that travel feels both exciting and lonely, since the train moves through a dark landscape that ignores its passengers. Visual images of lit windows sliding past contrast with quieter sound imagery, because the rhythm of the wheels replaces conversation. Imagery therefore does the poem's thinking, not decoration around it.",
  "criteria": [
   {
    "id": "imagery",
    "label": "Imagery types distinguished",
    "test": "anyOf",
    "arg": [
     "imagery",
     "visual images",
     "sound imagery",
     "sound images"
    ],
    "weight": 2,
    "hint": "Distinguish types of imagery, naming visual images and sound imagery separately."
   },
   {
    "id": "effect",
    "label": "Feeling built by imagery",
    "test": "anyOf",
    "arg": [
     "this shows that travel feels both exciting and lonely",
     "this suggests that travel feels both exciting and lonely",
     "this reveals that travel feels both exciting and lonely",
     "this means that travel feels both exciting and lonely",
     "in other words, travel feels both exciting and lonely",
     "so travel feels both exciting and lonely",
     "as a result, travel feels both exciting and lonely",
     "consequently, travel feels both exciting and lonely"
    ],
    "weight": 2,
    "hint": "Say what feeling the imagery builds with 'This suggests that...' naming the mixed feeling."
   },
   {
    "id": "because",
    "label": "Image linked to meaning",
    "test": "anyOf",
    "arg": [
     "because the carriages breathe smoke",
     "since the carriages breathe smoke",
     "as the carriages breathe smoke",
     "this matters because the carriages breathe smoke",
     "evidence shows that the carriages breathe smoke",
     "this is because the carriages breathe smoke",
     "the reason is that the carriages breathe smoke",
     "we can see this because the carriages breathe smoke",
     "because the rhythm of the wheels replaces conversation",
     "since the rhythm of the wheels replaces conversation",
     "as the rhythm of the wheels replaces conversation",
     "this matters because the rhythm of the wheels replaces conversation",
     "evidence shows that the rhythm of the wheels replaces conversation",
     "this is because the rhythm of the wheels replaces conversation",
     "the reason is that the rhythm of the wheels replaces conversation",
     "we can see this because the rhythm of the wheels replaces conversation"
    ],
    "weight": 2,
    "hint": "Link a specific image to meaning with because, for example carriages breathing smoke or wheel rhythm replacing conversation."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   }
  ],
  "minWords": 55,
  "passage": "The night train breathed smoke through the black fields. / Its lit windows slid past, each one a small held breath, / and the rails sang a low, endless note under its weight.",
  "keyTerms": [
   "travel feels both exciting and lonely",
   "the carriages breathe smoke",
   "imagery does the poem's thinking"
  ],
  "exemplarPhrases": [
   "For example, this shows that travel feels both exciting and lonely.",
   "This matters because travel feels both exciting and lonely.",
   "Evidence shows that travel feels both exciting and lonely.",
   "In other words, travel feels both exciting and lonely.",
   "This suggests that travel feels both exciting and lonely.",
   "For example, this shows that the carriages breathe smoke.",
   "This matters because the carriages breathe smoke.",
   "Evidence shows that the carriages breathe smoke.",
   "In other words, the carriages breathe smoke.",
   "This suggests that the carriages breathe smoke.",
   "For example, this shows that imagery does the poem's thinking.",
   "This matters because imagery does the poem's thinking.",
   "Evidence shows that imagery does the poem's thinking.",
   "In other words, imagery does the poem's thinking.",
   "This suggests that imagery does the poem's thinking."
  ]
 },
 {
  "id": "poe-sound-devices",
  "kind": "identify",
  "category": "poetry",
  "title": "Identify sound devices",
  "prompt": "<p>Read the lines below. Identify the sound devices by name, quote the sounds you mean, and explain the effect each device creates.</p>",
  "model": "The poet uses alliteration because the repeated s sounds in \"sombre silver sea\" hiss like waves on shingle. This shows that sound imitates sense, since the soft sibilance slows the reader down. Assonance in the long o sounds of \"low glow\" makes the line feel deep and mournful. The sound devices therefore create the sea's mood before any meaning is stated.",
  "criteria": [
   {
    "id": "device",
    "label": "Sound device named",
    "test": "anyOf",
    "arg": [
     "alliteration",
     "assonance",
     "sibilance"
    ],
    "weight": 2,
    "hint": "Name the sound device precisely, such as alliteration, assonance, or sibilance, not just 'it sounds nice'."
   },
   {
    "id": "quoted",
    "label": "Quoted sounds as evidence",
    "test": "regex",
    "arg": "\"[^\"]{4,}\"",
    "weight": 1,
    "hint": "Quote the actual sounds in double quotes, such as the repeated letters you hear."
   },
   {
    "id": "effect",
    "label": "Sound effect explained",
    "test": "anyOf",
    "arg": [
     "this shows that sound imitates sense",
     "this suggests that sound imitates sense",
     "this reveals that sound imitates sense",
     "this means that sound imitates sense",
     "in other words, sound imitates sense",
     "so sound imitates sense",
     "as a result, sound imitates sense",
     "consequently, sound imitates sense"
    ],
    "weight": 2,
    "hint": "Explain the effect with 'This shows that...' saying how the sound imitates or creates the mood."
   },
   {
    "id": "because",
    "label": "Because clause links sound to sense",
    "test": "anyOf",
    "arg": [
     "because the repeated s sounds",
     "since the repeated s sounds",
     "as the repeated s sounds",
     "this matters because the repeated s sounds",
     "evidence shows that the repeated s sounds",
     "this is because the repeated s sounds",
     "the reason is that the repeated s sounds",
     "we can see this because the repeated s sounds"
    ],
    "weight": 2,
    "hint": "Link sound to sense with because, for example repeated s sounds hissing like waves."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 50,
    "weight": 1,
    "hint": "Write at least 50 words."
   }
  ],
  "minWords": 50,
  "passage": "The sombre silver sea sighed under a low glow, / soft shingle hissing where the slow waves go.",
  "keyTerms": [
   "sound imitates sense",
   "the repeated s sounds hiss like waves",
   "the sound devices create the sea's mood"
  ],
  "exemplarPhrases": [
   "For example, this shows that sound imitates sense.",
   "This matters because sound imitates sense.",
   "Evidence shows that sound imitates sense.",
   "In other words, sound imitates sense.",
   "This suggests that sound imitates sense.",
   "For example, this shows that the repeated s sounds hiss like waves.",
   "This matters because the repeated s sounds hiss like waves.",
   "Evidence shows that the repeated s sounds hiss like waves.",
   "In other words, the repeated s sounds hiss like waves.",
   "This suggests that the repeated s sounds hiss like waves.",
   "For example, this shows that the sound devices create the sea's mood.",
   "This matters because the sound devices create the sea's mood.",
   "Evidence shows that the sound devices create the sea's mood.",
   "In other words, the sound devices create the sea's mood.",
   "This suggests that the sound devices create the sea's mood."
  ]
 },
 {
  "id": "poe-enjambment-theme",
  "kind": "respond",
  "category": "poetry",
  "title": "Enjambment and theme",
  "prompt": "<p>Read the passage. Analyse how enjambment works here: where do sentences run over line breaks, and how does that movement serve the poem's theme?</p>",
  "model": "The poem uses enjambment because a sentence spills across the line break, pulling the reader forward without a pause. This suggests that the theme is restlessness, since thought refuses to stop at the neat edge of each line. The run-on phrase \"still falling\" suspends the falling action itself, because the meaning hangs unfinished. Form therefore enacts theme: the poem cannot rest, just as its speaker cannot.",
  "criteria": [
   {
    "id": "enjambment",
    "label": "Enjambment identified",
    "test": "anyOf",
    "arg": [
     "enjambment",
     "line break",
     "run-on"
    ],
    "weight": 2,
    "hint": "Identify enjambment by name and point to a line break where the sentence runs on."
   },
   {
    "id": "theme",
    "label": "Theme linked to form",
    "test": "anyOf",
    "arg": [
     "this shows that the theme is restlessness",
     "this suggests that the theme is restlessness",
     "this reveals that the theme is restlessness",
     "this means that the theme is restlessness",
     "in other words, the theme is restlessness",
     "so the theme is restlessness",
     "as a result, the theme is restlessness",
     "consequently, the theme is restlessness"
    ],
    "weight": 2,
    "hint": "Link form to theme with 'This suggests that...' naming the theme such as restlessness."
   },
   {
    "id": "quoted",
    "label": "Run-on phrase quoted",
    "test": "regex",
    "arg": "\"[^\"]{4,}\"",
    "weight": 1,
    "hint": "Quote a short run-on phrase in double quotes that straddles the break."
   },
   {
    "id": "because",
    "label": "Why meaning hangs explained",
    "test": "anyOf",
    "arg": [
     "because a sentence spills across the line break",
     "since a sentence spills across the line break",
     "as a sentence spills across the line break",
     "this matters because a sentence spills across the line break",
     "evidence shows that a sentence spills across the line break",
     "this is because a sentence spills across the line break",
     "the reason is that a sentence spills across the line break",
     "we can see this because a sentence spills across the line break",
     "because the meaning hangs unfinished",
     "since the meaning hangs unfinished",
     "as the meaning hangs unfinished",
     "this matters because the meaning hangs unfinished",
     "evidence shows that the meaning hangs unfinished",
     "this is because the meaning hangs unfinished",
     "the reason is that the meaning hangs unfinished",
     "we can see this because the meaning hangs unfinished"
    ],
    "weight": 2,
    "hint": "Explain with because why the unfinished meaning matters, such as a sentence spilling across the break."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   }
  ],
  "minWords": 55,
  "passage": "I left the letter unfinished on the table, / its sentence falling, still falling, / past the edge of the page into the night.",
  "keyTerms": [
   "the theme is restlessness",
   "a sentence spills across the line break",
   "the meaning hangs unfinished"
  ],
  "exemplarPhrases": [
   "For example, this shows that the theme is restlessness.",
   "This matters because the theme is restlessness.",
   "Evidence shows that the theme is restlessness.",
   "In other words, the theme is restlessness.",
   "This suggests that the theme is restlessness.",
   "For example, this shows that a sentence spills across the line break.",
   "This matters because a sentence spills across the line break.",
   "Evidence shows that a sentence spills across the line break.",
   "In other words, a sentence spills across the line break.",
   "This suggests that a sentence spills across the line break.",
   "For example, this shows that the meaning hangs unfinished.",
   "This matters because the meaning hangs unfinished.",
   "Evidence shows that the meaning hangs unfinished.",
   "In other words, the meaning hangs unfinished.",
   "This suggests that the meaning hangs unfinished."
  ]
 },
 {
  "id": "rev-dangling-modifier",
  "kind": "revise",
  "category": "revision",
  "title": "Fix the dangling modifier",
  "prompt": "<p>Rewrite the flawed sentence so the person doing the walking is clear. Then add one sentence explaining what was wrong. Keep the flaw phrase itself out of your rewrite.</p>",
  "model": "Walking down the street, Sara noticed that the houses looked old and tired. The correction gives the walking action to Sara, because the flaw left the houses doing the walking.",
  "criteria": [
   {
    "id": "fixed-subject",
    "label": "Walker named as subject",
    "test": "anyOf",
    "arg": [
     "sara noticed",
     "sara saw",
     "walking down the street, sara"
    ],
    "weight": 2,
    "hint": "Name the walker as the subject of the main clause, for example 'Walking down the street, Sara noticed...' so Sara, not the houses, is walking."
   },
   {
    "id": "no-flaw",
    "label": "Flaw phrase removed",
    "test": "notContains",
    "arg": [
     "walking down the street, the houses"
    ],
    "weight": 2,
    "hint": "Remove the flaw phrase 'Walking down the street, the houses...' entirely; the houses cannot be walking."
   },
   {
    "id": "because",
    "label": "Fault explained with because",
    "test": "anyOf",
    "arg": [
     "because the flaw left the houses doing the walking",
     "since the flaw left the houses doing the walking",
     "as the flaw left the houses doing the walking",
     "this matters because the flaw left the houses doing the walking",
     "evidence shows that the flaw left the houses doing the walking",
     "this is because the flaw left the houses doing the walking",
     "the reason is that the flaw left the houses doing the walking",
     "we can see this because the flaw left the houses doing the walking"
    ],
    "weight": 1,
    "hint": "Explain the fault with because, saying who was wrongly made to do the action."
   },
   {
    "id": "sentences",
    "label": "One to three sentences",
    "test": "sentenceCountRange",
    "arg": {
     "min": 1,
     "max": 3
    },
    "weight": 1,
    "hint": "Keep your answer to 1 to 3 sentences: the correction plus a brief explanation."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 15,
    "weight": 1,
    "hint": "Write at least 15 words."
   }
  ],
  "minWords": 15,
  "passage": "Walking down the street, the houses looked old and tired.",
  "exemplarPhrases": [
   "Walking down the street, Sara noticed that the houses looked old and tired.",
   "As Sara walked down the street, the houses looked old and tired.",
   "Sara walked down the street and saw houses that looked old and tired."
  ]
 },
 {
  "id": "rev-comma-splice",
  "kind": "revise",
  "category": "revision",
  "title": "Fix the comma splice",
  "prompt": "<p>Rewrite the comma-splice sentence correctly, either joining the ideas with so/and or using two sentences. Then explain the fix in one more sentence.</p>",
  "model": "The rain stopped, so we ran outside, and everyone cheered. This version joins the ideas with so and and, because a comma alone cannot join two complete sentences.",
  "criteria": [
   {
    "id": "joined",
    "label": "Ideas properly joined or split",
    "test": "anyOf",
    "arg": [
     "so we ran outside",
     "and everyone cheered",
     "; we ran",
     "we ran outside."
    ],
    "weight": 2,
    "hint": "Join the ideas properly with so/and or a semicolon, or split them into two sentences. A comma alone joining two complete sentences is the splice."
   },
   {
    "id": "no-flaw",
    "label": "Splice string removed",
    "test": "notContains",
    "arg": [
     "the rain stopped, we ran outside"
    ],
    "weight": 2,
    "hint": "Remove the exact splice 'The rain stopped, we ran outside...' where a comma joins two complete sentences."
   },
   {
    "id": "because",
    "label": "Fault explained with because",
    "test": "anyOf",
    "arg": [
     "because a comma alone cannot join two complete sentences",
     "since a comma alone cannot join two complete sentences",
     "as a comma alone cannot join two complete sentences",
     "this matters because a comma alone cannot join two complete sentences",
     "evidence shows that a comma alone cannot join two complete sentences",
     "this is because a comma alone cannot join two complete sentences",
     "the reason is that a comma alone cannot join two complete sentences",
     "we can see this because a comma alone cannot join two complete sentences"
    ],
    "weight": 1,
    "hint": "Explain the fault with because: a comma alone cannot join two complete sentences."
   },
   {
    "id": "sentences",
    "label": "One to three sentences",
    "test": "sentenceCountRange",
    "arg": {
     "min": 1,
     "max": 3
    },
    "weight": 1,
    "hint": "Keep your answer to 1 to 3 sentences."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 15,
    "weight": 1,
    "hint": "Write at least 15 words."
   }
  ],
  "minWords": 15,
  "passage": "The rain stopped, we ran outside, everyone cheered.",
  "exemplarPhrases": [
   "The rain stopped, so we ran outside, and everyone cheered.",
   "The rain stopped; we ran outside, and everyone cheered.",
   "The rain stopped. We ran outside, and everyone cheered."
  ]
 },
 {
  "id": "rev-passive-to-active",
  "kind": "revise",
  "category": "revision",
  "title": "Passive to active voice",
  "prompt": "<p>Rewrite the passive sentence in the active voice so the actor comes first. Then add one sentence explaining what the passive had hidden.</p>",
  "model": "Maria kicked the ball over the fence into the garden. The rewrite puts Maria first as the actor, because the passive hid who did the kicking.",
  "criteria": [
   {
    "id": "active-order",
    "label": "Actor first in active order",
    "test": "startsWith",
    "arg": [
     "maria kicked"
    ],
    "weight": 2,
    "hint": "Start with the actor doing the action, for example 'Maria kicked...' so the sentence is active, not passive."
   },
   {
    "id": "active-phrase",
    "label": "Active verb phrase present",
    "test": "contains",
    "arg": [
     "maria kicked",
     "kicked the ball"
    ],
    "weight": 1,
    "hint": "Include the active verb phrase 'Maria kicked the ball' with the actor as subject and the ball as object."
   },
   {
    "id": "no-passive",
    "label": "Passive construction removed",
    "test": "notContains",
    "arg": [
     "was kicked by maria",
     "ball was kicked"
    ],
    "weight": 2,
    "hint": "Remove the passive construction 'was kicked by Maria'; do not keep 'was kicked' with 'by Maria' anywhere."
   },
   {
    "id": "because",
    "label": "What passive hid explained",
    "test": "anyOf",
    "arg": [
     "because the passive hid who did the kicking",
     "since the passive hid who did the kicking",
     "as the passive hid who did the kicking",
     "this matters because the passive hid who did the kicking",
     "evidence shows that the passive hid who did the kicking",
     "this is because the passive hid who did the kicking",
     "the reason is that the passive hid who did the kicking",
     "we can see this because the passive hid who did the kicking"
    ],
    "weight": 1,
    "hint": "Explain with because what the passive hid, such as who did the action."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 12,
    "weight": 1,
    "hint": "Write at least 12 words."
   }
  ],
  "minWords": 12,
  "passage": "The ball was kicked by Maria over the fence into the garden.",
  "exemplarPhrases": [
   "Maria kicked the ball over the fence into the garden.",
   "The passive hid who did the kicking."
  ]
 },
 {
  "id": "rev-concise-rewrite",
  "kind": "revise",
  "category": "revision",
  "title": "Concise rewrite: cut the padding",
  "prompt": "<p>Rewrite the wordy sentence concisely in one sentence, keeping the reason and the decision. Then add one sentence explaining what you cut. Aim for under 45 words in total.</p>",
  "model": "Because it was raining heavily, we stayed inside rather than get wet. The rewrite swaps padding for because and stayed, because concise writing keeps the reason and drops the filler.",
  "criteria": [
   {
    "id": "concise",
    "label": "Concise core sentence present",
    "test": "anyOf",
    "arg": [
     "because it was raining",
     "we stayed inside",
     "raining heavily, we stayed"
    ],
    "weight": 2,
    "hint": "Rewrite with a short because clause and a direct verb, for example 'Because it was raining heavily, we stayed inside...'"
   },
   {
    "id": "no-padding",
    "label": "Wordy phrases removed",
    "test": "notContains",
    "arg": [
     "due to the fact that",
     "made the decision to stay",
     "very heavily",
     "did not want to get wet"
    ],
    "weight": 2,
    "hint": "Cut the padding phrases entirely: 'due to the fact that', 'made the decision to stay', and 'very heavily' must not appear."
   },
   {
    "id": "because",
    "label": "Principle explained",
    "test": "anyOf",
    "arg": [
     "because concise writing keeps the reason and drops the filler",
     "since concise writing keeps the reason and drops the filler",
     "as concise writing keeps the reason and drops the filler",
     "this matters because concise writing keeps the reason and drops the filler",
     "evidence shows that concise writing keeps the reason and drops the filler",
     "this is because concise writing keeps the reason and drops the filler",
     "the reason is that concise writing keeps the reason and drops the filler",
     "we can see this because concise writing keeps the reason and drops the filler"
    ],
    "weight": 1,
    "hint": "Explain the principle with because: concise writing keeps the reason and drops filler."
   },
   {
    "id": "sentences",
    "label": "One to three sentences",
    "test": "sentenceCountRange",
    "arg": {
     "min": 1,
     "max": 3
    },
    "weight": 1,
    "hint": "Keep your answer to 1 to 3 sentences."
   },
   {
    "id": "words",
    "label": "12 to 45 words",
    "test": "wordBand",
    "arg": {
     "min": 12,
     "max": 45
    },
    "weight": 1,
    "hint": "Stay within 12 to 45 words total so the rewrite stays genuinely concise."
   }
  ],
  "minWords": 12,
  "passage": "Due to the fact that it was raining very heavily, we made the decision to stay inside the house because we did not want to get wet.",
  "exemplarPhrases": [
   "Because it was raining heavily, we stayed inside rather than get wet.",
   "We stayed inside because heavy rain would have soaked us.",
   "Heavy rain kept us inside."
  ]
 },
 {
  "id": "rev-pronoun-clarity",
  "kind": "revise",
  "category": "revision",
  "title": "Fix the vague pronoun",
  "prompt": "<p>Rewrite the sentence so it is clear who won the prize. You may use direct speech or repeat the noun. Then explain the ambiguity you removed.</p>",
  "model": "The teacher told the student, \"You have won the prize.\" Direct speech names the winner clearly, because the original she could point to either person.",
  "criteria": [
   {
    "id": "clarified",
    "label": "Winner named unambiguously",
    "test": "anyOf",
    "arg": [
     "you have won",
     "the student had won",
     "the student won",
     "she, the student,"
    ],
    "weight": 2,
    "hint": "Name the winner unambiguously, for example with direct speech 'You have won...' or by repeating 'the student had won'."
   },
   {
    "id": "no-flaw",
    "label": "Ambiguous phrase removed",
    "test": "notContains",
    "arg": [
     "told the student she had won"
    ],
    "weight": 2,
    "hint": "Remove the ambiguous phrase 'told the student she had won' where she could mean either person."
   },
   {
    "id": "because",
    "label": "Ambiguity explained",
    "test": "anyOf",
    "arg": [
     "because the original she could point to either person",
     "since the original she could point to either person",
     "as the original she could point to either person",
     "this matters because the original she could point to either person",
     "evidence shows that the original she could point to either person",
     "this is because the original she could point to either person",
     "the reason is that the original she could point to either person",
     "we can see this because the original she could point to either person"
    ],
    "weight": 1,
    "hint": "Explain with because who she could wrongly point to: either person in the sentence."
   },
   {
    "id": "sentences",
    "label": "One to three sentences",
    "test": "sentenceCountRange",
    "arg": {
     "min": 1,
     "max": 3
    },
    "weight": 1,
    "hint": "Keep your answer to 1 to 3 sentences."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 15,
    "weight": 1,
    "hint": "Write at least 15 words including your explanation."
   }
  ],
  "minWords": 15,
  "passage": "The teacher told the student she had won the prize.",
  "exemplarPhrases": [
   "The teacher told the student, \"You have won the prize.\"",
   "The teacher told the student that the student had won the prize."
  ]
 },
 {
  "id": "rev-sentence-combining",
  "kind": "revise",
  "category": "revision",
  "title": "Combine two sentences",
  "prompt": "<p>Combine the two short sentences into one sentence using a subordinate clause starter such as because, since, or although. Then add a short sentence explaining the link you created.</p>",
  "model": "Because the river was frozen, we walked across it to school. The because clause shows the cause, because the frozen river is the reason the crossing was possible.",
  "criteria": [
   {
    "id": "combined",
    "label": "Subordinate clause combines ideas",
    "test": "anyOf",
    "arg": [
     "because the river was frozen",
     "since the river was frozen",
     "although the river was frozen",
     "as the river was frozen"
    ],
    "weight": 2,
    "hint": "Combine with a subordinate clause starter such as 'Because the river was frozen,...' so one sentence carries both ideas."
   },
   {
    "id": "no-split",
    "label": "Two-sentence flaw removed",
    "test": "notContains",
    "arg": [
     "the river was frozen. we walked"
    ],
    "weight": 2,
    "hint": "Remove the split flaw: the two ideas must live in one sentence, not as '...was frozen. We walked...'."
   },
   {
    "id": "because",
    "label": "Link explained with because",
    "test": "anyOf",
    "arg": [
     "because the frozen river is the reason the crossing was possible",
     "since the frozen river is the reason the crossing was possible",
     "as the frozen river is the reason the crossing was possible",
     "this matters because the frozen river is the reason the crossing was possible",
     "evidence shows that the frozen river is the reason the crossing was possible",
     "this is because the frozen river is the reason the crossing was possible",
     "the reason is that the frozen river is the reason the crossing was possible",
     "we can see this because the frozen river is the reason the crossing was possible"
    ],
    "weight": 1,
    "hint": "Explain the link with because, naming the cause the subordinate clause shows."
   },
   {
    "id": "sentences",
    "label": "One to two sentences",
    "test": "sentenceCountRange",
    "arg": {
     "min": 1,
     "max": 2
    },
    "weight": 1,
    "hint": "Use one combined sentence plus at most one explanation sentence."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 15,
    "weight": 1,
    "hint": "Write at least 15 words in total."
   }
  ],
  "minWords": 15,
  "passage": "The river was frozen. We walked across it to school.",
  "exemplarPhrases": [
   "Because the river was frozen, we walked across it to school.",
   "Since the river was frozen, we walked across it to school.",
   "Although the river was frozen, we walked across it to school."
  ]
 },
 {
  "id": "rev-nominalization",
  "kind": "revise",
  "category": "revision",
  "title": "Turn nouns back into verbs",
  "prompt": "<p>Rewrite the sentence using strong verbs instead of noun phrases. Keep it to one or two sentences and add a brief explanation of the verb swap.</p>",
  "model": "She decided to investigate the problem carefully. The rewrite turns nouns into verbs, because decided and investigate do the work that decision and investigation only named.",
  "criteria": [
   {
    "id": "verbs",
    "label": "Strong verbs decided and investigate",
    "test": "contains",
    "arg": [
     "decided",
     "investigate"
    ],
    "weight": 2,
    "hint": "Use the strong verbs decided and investigate. Your sentence needs both verbs doing the action."
   },
   {
    "id": "no-nominal",
    "label": "Noun phrases removed",
    "test": "notContains",
    "arg": [
     "made a decision",
     "make an investigation",
     "made the decision",
     "an investigation into"
    ],
    "weight": 2,
    "hint": "Remove the noun phrases 'made a decision' and 'make an investigation'; let verbs do the work instead."
   },
   {
    "id": "because",
    "label": "Verb swap explained",
    "test": "anyOf",
    "arg": [
     "because decided and investigate do the work",
     "since decided and investigate do the work",
     "as decided and investigate do the work",
     "this matters because decided and investigate do the work",
     "evidence shows that decided and investigate do the work",
     "this is because decided and investigate do the work",
     "the reason is that decided and investigate do the work",
     "we can see this because decided and investigate do the work"
    ],
    "weight": 1,
    "hint": "Explain with because why the verbs are stronger than the nouns they replaced."
   },
   {
    "id": "sentences",
    "label": "One to three sentences",
    "test": "sentenceCountRange",
    "arg": {
     "min": 1,
     "max": 3
    },
    "weight": 1,
    "hint": "Keep your answer to 1 to 3 sentences."
   },
   {
    "id": "words",
    "label": "10 to 35 words",
    "test": "wordBand",
    "arg": {
     "min": 10,
     "max": 35
    },
    "weight": 1,
    "hint": "Stay within 10 to 35 words so the rewrite stays leaner than the original."
   }
  ],
  "minWords": 10,
  "passage": "She made a decision to make an investigation into the problem.",
  "exemplarPhrases": [
   "She decided to investigate the problem carefully.",
   "She investigated the problem after deciding to act.",
   "Decided verbs beat noun phrases."
  ]
 },
 {
  "id": "reg-formal-request",
  "kind": "respond",
  "category": "register",
  "title": "Formal request letter",
  "prompt": "<p>Write a formal email to your teacher, Ms Patel, requesting a three-day extension for a history essay. Use a formal greeting and closing, give a reason, and keep every sentence polite and precise.</p>",
  "model": "Dear Ms Patel, I am writing to request a short extension for my history essay. My grandmother was taken ill this week, because our family has needed me at the hospital each evening. I have completed the research and first draft, so the delay affects only the final editing. I would be grateful if you could allow three extra days. Kind regards.",
  "criteria": [
   {
    "id": "greeting",
    "label": "Formal greeting opens the email",
    "test": "startsWith",
    "arg": [
     "dear ms patel",
     "dear mr",
     "dear mrs",
     "dear miss",
     "dear dr"
    ],
    "weight": 2,
    "hint": "Open with a formal greeting such as 'Dear Ms Patel,' using the correct title and surname."
   },
   {
    "id": "formal",
    "label": "Formal request phrases used",
    "test": "anyOf",
    "arg": [
     "i am writing to",
     "i would be grateful",
     "please could",
     "kind regards",
     "yours sincerely",
     "i request"
    ],
    "weight": 2,
    "hint": "Use formal request phrases such as 'I am writing to request...' and 'I would be grateful if...'."
   },
   {
    "id": "because",
    "label": "Reason given with because",
    "test": "anyOf",
    "arg": [
     "because our family has needed me at the hospital each evening",
     "since our family has needed me at the hospital each evening",
     "as our family has needed me at the hospital each evening",
     "this matters because our family has needed me at the hospital each evening",
     "evidence shows that our family has needed me at the hospital each evening",
     "this is because our family has needed me at the hospital each evening",
     "the reason is that our family has needed me at the hospital each evening",
     "we can see this because our family has needed me at the hospital each evening"
    ],
    "weight": 1,
    "hint": "Give your reason with a because clause so the request sounds considered, not demanding."
   },
   {
    "id": "closing",
    "label": "Formal closing at the end",
    "test": "endsWith",
    "arg": [
     "kind regards",
     "kind regards.",
     "yours sincerely",
     "yours sincerely."
    ],
    "weight": 2,
    "hint": "End with a formal closing such as 'Kind regards.' as your final words."
   },
   {
    "id": "words",
    "label": "45 to 90 words",
    "test": "wordBand",
    "arg": {
     "min": 45,
     "max": 90
    },
    "weight": 1,
    "hint": "Aim for 45 to 90 words: formal emails are complete but never padded."
   }
  ],
  "minWords": 45,
  "keyTerms": [
   "our family has needed me at the hospital each evening",
   "the delay affects only the final editing",
   "i have completed the research and first draft"
  ],
  "exemplarPhrases": [
   "For example, this shows that our family has needed me at the hospital each evening.",
   "This matters because our family has needed me at the hospital each evening.",
   "Evidence shows that our family has needed me at the hospital each evening.",
   "In other words, our family has needed me at the hospital each evening.",
   "This suggests that our family has needed me at the hospital each evening.",
   "For example, this shows that the delay affects only the final editing.",
   "This matters because the delay affects only the final editing.",
   "Evidence shows that the delay affects only the final editing.",
   "In other words, the delay affects only the final editing.",
   "This suggests that the delay affects only the final editing.",
   "For example, this shows that i have completed the research and first draft.",
   "This matters because i have completed the research and first draft.",
   "Evidence shows that i have completed the research and first draft.",
   "In other words, i have completed the research and first draft.",
   "This suggests that i have completed the research and first draft."
  ]
 },
 {
  "id": "reg-teacher-email",
  "kind": "revise",
  "category": "register",
  "title": "Rewrite a rude email politely",
  "prompt": "<p>Rewrite the rude email below as a polite, formal message to your teacher. Keep the facts (late essay, busy week) but change the register completely.</p>",
  "model": "Dear Mr Owen, I am writing to apologise for submitting my essay late. I misjudged the time needed for the final section, because the sources took longer to check than I expected. I have now submitted the essay and understand if points are lost. I would be grateful for any feedback you can offer. Kind regards.",
  "criteria": [
   {
    "id": "greeting",
    "label": "Polite formal greeting",
    "test": "startsWith",
    "arg": [
     "dear mr owen",
     "dear mr",
     "dear mrs",
     "dear miss",
     "dear dr"
    ],
    "weight": 2,
    "hint": "Open politely with 'Dear Mr Owen,' (or the correct title), never with 'Hey.'"
   },
   {
    "id": "apology",
    "label": "Clear polite apology",
    "test": "anyOf",
    "arg": [
     "apologise",
     "apologize",
     "i am sorry"
    ],
    "weight": 2,
    "hint": "Apologise clearly and politely with 'I am writing to apologise for...' using full formal sentences."
   },
   {
    "id": "no-rude",
    "label": "Rude phrases removed",
    "test": "notContains",
    "arg": [
     "deal with it",
     "hey. my essay is late"
    ],
    "weight": 2,
    "hint": "Remove every rude phrase: 'Deal with it' and the blunt 'Hey. My essay is late.' must not survive your rewrite."
   },
   {
    "id": "because",
    "label": "Reason explained with because",
    "test": "anyOf",
    "arg": [
     "because the sources took longer to check than i expected",
     "since the sources took longer to check than i expected",
     "as the sources took longer to check than i expected",
     "this matters because the sources took longer to check than i expected",
     "evidence shows that the sources took longer to check than i expected",
     "this is because the sources took longer to check than i expected",
     "the reason is that the sources took longer to check than i expected",
     "we can see this because the sources took longer to check than i expected"
    ],
    "weight": 1,
    "hint": "Explain the delay with a because clause instead of a blunt excuse."
   },
   {
    "id": "closing",
    "label": "Formal closing at the end",
    "test": "endsWith",
    "arg": [
     "kind regards",
     "kind regards.",
     "yours sincerely",
     "yours sincerely."
    ],
    "weight": 1,
    "hint": "End with 'Kind regards.' as your final words."
   }
  ],
  "minWords": 45,
  "passage": "Hey. My essay is late. Deal with it. I was busy.",
  "exemplarPhrases": [
   "Dear Mr Owen, I am writing to apologise for submitting my essay late.",
   "I would be grateful for any feedback you can offer.",
   "Kind regards."
  ]
 },
 {
  "id": "reg-explain-to-child",
  "kind": "respond",
  "category": "register",
  "title": "Explain it simply to a child",
  "prompt": "<p>Explain to an eight-year-old why your heart beats faster when you run. Use short, simple sentences and an everyday comparison. Avoid grown-up science words completely.</p>",
  "model": "When you run, your heart beats faster like a drum. It pumps blood quickly because your muscles need more oxygen. The blood carries that oxygen all around your body. After a rest, your breathing slows down and your heart settles back to its normal beat.",
  "criteria": [
   {
    "id": "words",
    "label": "25 to 70 words",
    "test": "wordBand",
    "arg": {
     "min": 25,
     "max": 70
    },
    "weight": 2,
    "hint": "Aim for 25 to 70 words: long enough to explain, short enough for a young child to follow."
   },
   {
    "id": "no-jargon",
    "label": "No grown-up jargon",
    "test": "notContains",
    "arg": [
     "cardiovascular",
     "respiratory",
     "organism",
     "carbon dioxide",
     "physiological"
    ],
    "weight": 2,
    "hint": "Remove grown-up jargon entirely: no cardiovascular, respiratory, organism, or carbon dioxide."
   },
   {
    "id": "analogy",
    "label": "Everyday comparison used",
    "test": "anyOf",
    "arg": [
     "like a drum",
     "like a pump",
     "pumps blood",
     "like a little engine"
    ],
    "weight": 2,
    "hint": "Use an everyday comparison a child knows, such as a heart beating like a drum or pumping blood."
   },
   {
    "id": "because",
    "label": "Simple because reason",
    "test": "anyOf",
    "arg": [
     "because your muscles need more oxygen",
     "since your muscles need more oxygen",
     "as your muscles need more oxygen",
     "this matters because your muscles need more oxygen",
     "evidence shows that your muscles need more oxygen",
     "this is because your muscles need more oxygen",
     "the reason is that your muscles need more oxygen",
     "we can see this because your muscles need more oxygen"
    ],
    "weight": 1,
    "hint": "Give the reason simply with because, for example '...because your muscles need more oxygen.'"
   },
   {
    "id": "sentences",
    "label": "Three to six short sentences",
    "test": "sentenceCountRange",
    "arg": {
     "min": 3,
     "max": 6
    },
    "weight": 1,
    "hint": "Use short sentences: between three and six, each carrying one idea."
   }
  ],
  "minWords": 25,
  "exemplarPhrases": [
   "Your heart beats faster like a drum.",
   "It pumps blood quickly because your muscles need more oxygen.",
   "After a rest, your heart settles back to normal."
  ]
 },
 {
  "id": "reg-persuasive-notice",
  "kind": "respond",
  "category": "register",
  "title": "Energetic club notice",
  "prompt": "<p>Write a short notice recruiting members for a school drama club. The tone must be energetic and welcoming, with a concrete time and place. Avoid stiff formal letter language.</p>",
  "model": "Join us after school and discover the drama club! We meet every Tuesday in the main hall from four until five, and no experience is needed because our first games teach you everything. Bring a friend, try a scene, and sign up at the door. Everyone welcome, and do not miss the chance to perform for a real audience this term.",
  "criteria": [
   {
    "id": "invite",
    "label": "Energetic invitation",
    "test": "anyOf",
    "arg": [
     "join us",
     "come and",
     "do not miss",
     "sign up",
     "everyone welcome"
    ],
    "weight": 2,
    "hint": "Invite the reader energetically with words such as 'Join us', 'sign up', or 'everyone welcome'."
   },
   {
    "id": "detail",
    "label": "Concrete time and place",
    "test": "anyOf",
    "arg": [
     "tuesday",
     "thursday",
     "main hall",
     "library",
     "four until five",
     "4 pm"
    ],
    "weight": 2,
    "hint": "Give a concrete time and place, such as a day, a room, and a finishing time, so readers can actually come."
   },
   {
    "id": "welcome",
    "label": "Welcoming reassurance",
    "test": "anyOf",
    "arg": [
     "no experience is needed",
     "no experience needed",
     "all levels",
     "bring a friend",
     "everyone welcome"
    ],
    "weight": 1,
    "hint": "Reassure nervous readers that no experience is needed or that everyone is welcome."
   },
   {
    "id": "no-stiff",
    "label": "No stiff formal phrases",
    "test": "notContains",
    "arg": [
     "dear sir or madam",
     "yours faithfully",
     "per annum",
     "hereby"
    ],
    "weight": 1,
    "hint": "Keep stiff formal phrases out: no 'Dear Sir or Madam', 'yours faithfully', or 'hereby' in a club notice."
   },
   {
    "id": "words",
    "label": "30 to 80 words",
    "test": "wordBand",
    "arg": {
     "min": 30,
     "max": 80
    },
    "weight": 1,
    "hint": "Aim for 30 to 80 words: a notice should be readable at a glance."
   }
  ],
  "minWords": 30,
  "keyTerms": [
   "our first games teach you everything",
   "we meet every tuesday in the main hall",
   "everyone is welcome"
  ],
  "exemplarPhrases": [
   "For example, this shows that our first games teach you everything.",
   "This matters because our first games teach you everything.",
   "Evidence shows that our first games teach you everything.",
   "In other words, our first games teach you everything.",
   "This suggests that our first games teach you everything.",
   "For example, this shows that we meet every tuesday in the main hall.",
   "This matters because we meet every tuesday in the main hall.",
   "Evidence shows that we meet every tuesday in the main hall.",
   "In other words, we meet every tuesday in the main hall.",
   "This suggests that we meet every tuesday in the main hall.",
   "For example, this shows that everyone is welcome.",
   "This matters because everyone is welcome.",
   "Evidence shows that everyone is welcome.",
   "In other words, everyone is welcome.",
   "This suggests that everyone is welcome."
  ]
 },
 {
  "id": "reg-professional-apology",
  "kind": "revise",
  "category": "register",
  "title": "Accountable apology rewrite",
  "prompt": "<p>Rewrite the weak apology below as an accountable professional apology to your project team. Own the mistake, name its cost, and state your fix. Drop every casual phrase.</p>",
  "model": "I apologise for missing our meeting on Tuesday without warning. I had promised to bring the budget figures, because the team planned the whole session around them. I understand the delay cost you an evening of rework, and I will send the figures tonight with a note on what went wrong. I am sorry for letting the team down.",
  "criteria": [
   {
    "id": "apology",
    "label": "Direct apology opening",
    "test": "anyOf",
    "arg": [
     "i apologise",
     "i apologize",
     "i am sorry"
    ],
    "weight": 2,
    "hint": "Open with a direct accountable apology such as 'I apologise for...' naming what you did wrong."
   },
   {
    "id": "accountability",
    "label": "Cost and fix owned",
    "test": "anyOf",
    "arg": [
     "i understand",
     "the delay cost",
     "i will send",
     "i had promised"
    ],
    "weight": 2,
    "hint": "Own the cost and state your fix: name what your mistake cost others and the concrete step you will take now."
   },
   {
    "id": "because",
    "label": "Impact explained with because",
    "test": "anyOf",
    "arg": [
     "because the team planned the whole session around them",
     "since the team planned the whole session around them",
     "as the team planned the whole session around them",
     "this matters because the team planned the whole session around them",
     "evidence shows that the team planned the whole session around them",
     "this is because the team planned the whole session around them",
     "the reason is that the team planned the whole session around them",
     "we can see this because the team planned the whole session around them"
    ],
    "weight": 1,
    "hint": "Explain the impact with because, showing you understand why your absence mattered."
   },
   {
    "id": "no-weak",
    "label": "Weak casual phrases removed",
    "test": "notContains",
    "arg": [
     "sorry if",
     "lol",
     "shrug",
     "messed up"
    ],
    "weight": 2,
    "hint": "Remove weak casual phrases: no 'sorry if', 'lol', 'shrug', or 'messed up' in a professional apology."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 35,
    "weight": 1,
    "hint": "Write at least 35 words so apology, cost, and fix all fit."
   }
  ],
  "minWords": 35,
  "passage": "Sorry if I messed up lol. Shrug.",
  "exemplarPhrases": [
   "I apologise for missing our meeting on Tuesday without warning.",
   "I understand the delay cost you an evening of rework.",
   "I will send the figures tonight."
  ]
 },
 {
  "id": "sum-main-idea-terms",
  "kind": "respond",
  "category": "summary",
  "title": "Summary with key terms",
  "prompt": "<p>Summarise the passage in 40 to 75 words. Your summary must keep the key terms wildflower, pollinators, bees, and cities, and it must state the main idea in your first sentence.</p>",
  "model": "The passage explains that urban schools are turning roofs into wildflower habitats to help bees. Planting native flowers gives pollinators food in cities where parks and gardens are shrinking. Bees and other insects can then travel between green roofs instead of crossing bare streets. The passage therefore presents rooftops as a practical way to reconnect city wildlife.",
  "criteria": [
   {
    "id": "keyterms",
    "label": "All key terms kept",
    "test": "contains",
    "arg": [
     "wildflower",
     "pollinators",
     "bees",
     "cities"
    ],
    "weight": 3,
    "hint": "Keep every key term in your summary: wildflower, pollinators, bees, and cities must all appear."
   },
   {
    "id": "main-idea",
    "label": "Main idea in first sentence",
    "test": "startsWith",
    "arg": [
     "the passage",
     "the article"
    ],
    "weight": 1,
    "hint": "State the main idea in your first sentence beginning 'The passage explains that...' or 'The article reports that...'."
   },
   {
    "id": "words",
    "label": "40 to 75 words",
    "test": "wordBand",
    "arg": {
     "min": 40,
     "max": 75
    },
    "weight": 1,
    "hint": "Stay within 40 to 75 words: a summary covers the main points without copying detail."
   },
   {
    "id": "sentences",
    "label": "Three to five sentences",
    "test": "sentenceCountRange",
    "arg": {
     "min": 3,
     "max": 5
    },
    "weight": 1,
    "hint": "Use between three and five sentences, one main point per sentence."
   },
   {
    "id": "no-opinion",
    "label": "No personal opinion added",
    "test": "notContains",
    "arg": [
     "i think",
     "i believe",
     "in my opinion",
     "wonderful idea"
    ],
    "weight": 1,
    "hint": "Add no opinion: drop 'I think', 'I believe', and praise words like 'wonderful idea' from a summary."
   }
  ],
  "minWords": 40,
  "passage": "Many city schools can no longer hear bees in summer. Lawns are mown weekly, parks are built over, and wildflowers have almost vanished from streets. Some schools have answered by planting wildflower roofs: trays of native flowers on flat roofs where insects can feed above the traffic. Teachers report that chemistry lessons now start with bee counts from the roof hatch.",
  "keyTerms": [
   "urban schools are turning roofs into wildflower habitats",
   "pollinators need food in cities",
   "rooftops reconnect city wildlife"
  ],
  "exemplarPhrases": [
   "For example, this shows that urban schools are turning roofs into wildflower habitats.",
   "This matters because urban schools are turning roofs into wildflower habitats.",
   "Evidence shows that urban schools are turning roofs into wildflower habitats.",
   "In other words, urban schools are turning roofs into wildflower habitats.",
   "This suggests that urban schools are turning roofs into wildflower habitats.",
   "For example, this shows that pollinators need food in cities.",
   "This matters because pollinators need food in cities.",
   "Evidence shows that pollinators need food in cities.",
   "In other words, pollinators need food in cities.",
   "This suggests that pollinators need food in cities.",
   "For example, this shows that rooftops reconnect city wildlife.",
   "This matters because rooftops reconnect city wildlife.",
   "Evidence shows that rooftops reconnect city wildlife.",
   "In other words, rooftops reconnect city wildlife.",
   "This suggests that rooftops reconnect city wildlife."
  ]
 },
 {
  "id": "sum-word-band",
  "kind": "respond",
  "category": "summary",
  "title": "Summary in a word band",
  "prompt": "<p>Summarise the article in strictly 40 to 60 words. Keep the words libraries, volunteers, and mobile library, and give the cause of the change with because.</p>",
  "model": "The article reports that town libraries are cutting evening hours because councils face budget pressure. Volunteers now staff Saturday mornings, while a mobile library visits villages twice a week. Residents therefore keep access to books, although shorter hours make study and borrowing harder for workers.",
  "criteria": [
   {
    "id": "words",
    "label": "Strictly 40 to 60 words",
    "test": "wordBand",
    "arg": {
     "min": 40,
     "max": 60
    },
    "weight": 2,
    "hint": "Count carefully: your whole summary must stay within 40 to 60 words."
   },
   {
    "id": "keyterms",
    "label": "Key terms kept",
    "test": "contains",
    "arg": [
     "libraries",
     "volunteers",
     "mobile library"
    ],
    "weight": 2,
    "hint": "Keep the key phrases libraries, volunteers, and mobile library in your summary."
   },
   {
    "id": "main-idea",
    "label": "Main idea first",
    "test": "startsWith",
    "arg": [
     "the article",
     "the passage"
    ],
    "weight": 1,
    "hint": "Open with the main idea, for example 'The article reports that...' in your first sentence."
   },
   {
    "id": "sentences",
    "label": "Three to four sentences",
    "test": "sentenceCountRange",
    "arg": {
     "min": 3,
     "max": 4
    },
    "weight": 1,
    "hint": "Use three or four sentences so each main point gets its own sentence."
   },
   {
    "id": "because",
    "label": "Cause given with because",
    "test": "anyOf",
    "arg": [
     "because councils face budget pressure",
     "since councils face budget pressure",
     "as councils face budget pressure",
     "this matters because councils face budget pressure",
     "evidence shows that councils face budget pressure",
     "this is because councils face budget pressure",
     "the reason is that councils face budget pressure",
     "we can see this because councils face budget pressure"
    ],
    "weight": 1,
    "hint": "Give the cause with because, naming the pressure behind the change."
   }
  ],
  "minWords": 40,
  "passage": "Town libraries across the county are cutting evening hours as councils face budget pressure. To protect Saturday opening, volunteers now staff the desks on Saturday mornings in twelve branches. Villages without a library building receive a mobile library twice a week. Librarians say shorter hours are unpopular with workers who study after college, but borrowing of printed books has held steady.",
  "keyTerms": [
   "councils face budget pressure",
   "volunteers staff saturday mornings",
   "shorter hours make study harder"
  ],
  "exemplarPhrases": [
   "For example, this shows that councils face budget pressure.",
   "This matters because councils face budget pressure.",
   "Evidence shows that councils face budget pressure.",
   "In other words, councils face budget pressure.",
   "This suggests that councils face budget pressure.",
   "For example, this shows that volunteers staff saturday mornings.",
   "This matters because volunteers staff saturday mornings.",
   "Evidence shows that volunteers staff saturday mornings.",
   "In other words, volunteers staff saturday mornings.",
   "This suggests that volunteers staff saturday mornings.",
   "For example, this shows that shorter hours make study harder.",
   "This matters because shorter hours make study harder.",
   "Evidence shows that shorter hours make study harder.",
   "In other words, shorter hours make study harder.",
   "This suggests that shorter hours make study harder."
  ]
 },
 {
  "id": "sum-no-opinion",
  "kind": "respond",
  "category": "summary",
  "title": "Summary without opinion",
  "prompt": "<p>Summarise the study in 40 to 75 words. Report only what the study found: no I think, no I believe, and no recommendations of your own. Keep homework, twenty minutes, and vocabulary.</p>",
  "model": "The study found that short homework tasks improved test results for pupils aged eleven to thirteen. Pupils who read for twenty minutes daily gained vocabulary faster than classmates given long worksheets. Teachers in the study reported, however, that benefit flattened when homework passed one hour nightly. The findings therefore support brief, purposeful tasks rather than long assignments.",
  "criteria": [
   {
    "id": "main-idea",
    "label": "Findings reported first",
    "test": "startsWith",
    "arg": [
     "the study",
     "the passage",
     "the article"
    ],
    "weight": 2,
    "hint": "Report the findings first, beginning 'The study found that...' without your own view."
   },
   {
    "id": "no-opinion",
    "label": "No opinion markers",
    "test": "notContains",
    "arg": [
     "i think",
     "i believe",
     "i feel",
     "in my opinion",
     "should be banned"
    ],
    "weight": 2,
    "hint": "Remove every opinion marker: no 'I think', 'I believe', or 'in my opinion' anywhere in a summary."
   },
   {
    "id": "keyterms",
    "label": "Key terms kept",
    "test": "contains",
    "arg": [
     "homework",
     "twenty minutes",
     "vocabulary"
    ],
    "weight": 2,
    "hint": "Keep the key findings homework, twenty minutes, and vocabulary in your summary."
   },
   {
    "id": "words",
    "label": "40 to 75 words",
    "test": "wordBand",
    "arg": {
     "min": 40,
     "max": 75
    },
    "weight": 1,
    "hint": "Stay within 40 to 75 words."
   },
   {
    "id": "sentences",
    "label": "Three to five sentences",
    "test": "sentenceCountRange",
    "arg": {
     "min": 3,
     "max": 5
    },
    "weight": 1,
    "hint": "Use between three and five sentences."
   }
  ],
  "minWords": 40,
  "passage": "Researchers followed 2,000 pupils aged eleven to thirteen for two years. Short homework tasks of about twenty minutes improved test results, and pupils who read for twenty minutes daily gained vocabulary faster than classmates set long worksheets. Teachers reported that benefit flattened when homework passed one hour nightly, and pupils began copying answers.",
  "keyTerms": [
   "short homework tasks improved test results",
   "pupils gained vocabulary faster",
   "benefit flattened when homework passed one hour"
  ],
  "exemplarPhrases": [
   "For example, this shows that short homework tasks improved test results.",
   "This matters because short homework tasks improved test results.",
   "Evidence shows that short homework tasks improved test results.",
   "In other words, short homework tasks improved test results.",
   "This suggests that short homework tasks improved test results.",
   "For example, this shows that pupils gained vocabulary faster.",
   "This matters because pupils gained vocabulary faster.",
   "Evidence shows that pupils gained vocabulary faster.",
   "In other words, pupils gained vocabulary faster.",
   "This suggests that pupils gained vocabulary faster.",
   "For example, this shows that benefit flattened when homework passed one hour.",
   "This matters because benefit flattened when homework passed one hour.",
   "Evidence shows that benefit flattened when homework passed one hour.",
   "In other words, benefit flattened when homework passed one hour.",
   "This suggests that benefit flattened when homework passed one hour."
  ]
 },
 {
  "id": "sum-two-viewpoints",
  "kind": "respond",
  "category": "summary",
  "title": "Summary of two viewpoints",
  "prompt": "<p>Summarise the passage in three or four sentences. Present both viewpoints fairly (supporters and critics), keep the words uniforms and equal, and do not decide the argument yourself.</p>",
  "model": "Supporters argue that uniforms make pupils equal because everyone wears the same clothes. Critics argue that uniforms remove choice and do not improve behaviour in lessons. The passage presents both views without deciding, although supporters stress cost and critics stress freedom. Uniforms therefore remain contested rather than settled policy.",
  "criteria": [
   {
    "id": "viewpoints",
    "label": "Both viewpoints presented",
    "test": "anyOf",
    "arg": [
     "supporters argue",
     "critics argue",
     "on one side",
     "on the other side",
     "both views"
    ],
    "weight": 2,
    "hint": "Present both sides fairly with labels such as 'Supporters argue...' and 'Critics argue...' before you close."
   },
   {
    "id": "sentences",
    "label": "Three to four sentences",
    "test": "sentenceCountRange",
    "arg": {
     "min": 3,
     "max": 4
    },
    "weight": 2,
    "hint": "Use strictly three or four sentences: one per viewpoint plus a neutral close."
   },
   {
    "id": "keyterms",
    "label": "Key terms kept",
    "test": "contains",
    "arg": [
     "uniforms",
     "equal"
    ],
    "weight": 1,
    "hint": "Keep the central terms uniforms and equal in your summary."
   },
   {
    "id": "because",
    "label": "Supporters' reason with because",
    "test": "anyOf",
    "arg": [
     "because everyone wears the same clothes",
     "since everyone wears the same clothes",
     "as everyone wears the same clothes",
     "this matters because everyone wears the same clothes",
     "evidence shows that everyone wears the same clothes",
     "this is because everyone wears the same clothes",
     "the reason is that everyone wears the same clothes",
     "we can see this because everyone wears the same clothes"
    ],
    "weight": 1,
    "hint": "Give the supporters' reason with because, for example everyone wearing the same clothes."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 40,
    "weight": 1,
    "hint": "Write at least 40 words so both viewpoints fit fairly."
   }
  ],
  "minWords": 40,
  "passage": "School uniforms divide opinion sharply. Supporters argue that uniforms make pupils equal, since everyone wears the same clothes and costly fashion loses its power. Critics argue that uniforms remove choice, teach conformity, and do not improve behaviour in lessons. Cost surveys show uniform rules help poorer families, while pupil surveys show most teenagers dislike them.",
  "keyTerms": [
   "uniforms make pupils equal",
   "everyone wears the same clothes",
   "uniforms remove choice"
  ],
  "exemplarPhrases": [
   "For example, this shows that uniforms make pupils equal.",
   "This matters because uniforms make pupils equal.",
   "Evidence shows that uniforms make pupils equal.",
   "In other words, uniforms make pupils equal.",
   "This suggests that uniforms make pupils equal.",
   "For example, this shows that everyone wears the same clothes.",
   "This matters because everyone wears the same clothes.",
   "Evidence shows that everyone wears the same clothes.",
   "In other words, everyone wears the same clothes.",
   "This suggests that everyone wears the same clothes.",
   "For example, this shows that uniforms remove choice.",
   "This matters because uniforms remove choice.",
   "Evidence shows that uniforms remove choice.",
   "In other words, uniforms remove choice.",
   "This suggests that uniforms remove choice."
  ]
 },
 {
  "id": "ana-simile-or-metaphor",
  "kind": "identify",
  "category": "analytical",
  "title": "Simile or metaphor?",
  "prompt": "<p>Read the two lines. Identify the device in each line by its proper name and explain how the wording tells them apart.</p>",
  "model": "The first line uses a simile because it compares the crowd directly with the word like, making the comparison explicit. The second line uses a metaphor because it calls the crowd a river without like, so the two things fuse into one image. This shows that the simile explains gently while the metaphor insists, since the metaphor dares the reader to see crowd and river as one. Devices therefore differ in how openly they announce the comparison.",
  "criteria": [
   {
    "id": "simile",
    "label": "Simile identified",
    "test": "anyOf",
    "arg": [
     "simile"
    ],
    "weight": 2,
    "hint": "Identify the simile by name and point to the comparison word such as like or as that announces it."
   },
   {
    "id": "metaphor",
    "label": "Metaphor identified",
    "test": "anyOf",
    "arg": [
     "metaphor"
    ],
    "weight": 2,
    "hint": "Identify the metaphor by name and note that it calls one thing another without like or as."
   },
   {
    "id": "because",
    "label": "Wording difference explained",
    "test": "anyOf",
    "arg": [
     "because it compares the crowd directly with the word like",
     "since it compares the crowd directly with the word like",
     "as it compares the crowd directly with the word like",
     "this matters because it compares the crowd directly with the word like",
     "evidence shows that it compares the crowd directly with the word like",
     "this is because it compares the crowd directly with the word like",
     "the reason is that it compares the crowd directly with the word like",
     "we can see this because it compares the crowd directly with the word like",
     "because it calls the crowd a river without like",
     "since it calls the crowd a river without like",
     "as it calls the crowd a river without like",
     "this matters because it calls the crowd a river without like",
     "evidence shows that it calls the crowd a river without like",
     "this is because it calls the crowd a river without like",
     "the reason is that it calls the crowd a river without like",
     "we can see this because it calls the crowd a river without like"
    ],
    "weight": 2,
    "hint": "Explain the wording difference with because, for example the explicit like in a simile versus direct naming in a metaphor."
   },
   {
    "id": "effect",
    "label": "Effect difference stated",
    "test": "anyOf",
    "arg": [
     "this shows that the simile explains gently while the metaphor insists",
     "this suggests that the simile explains gently while the metaphor insists",
     "this reveals that the simile explains gently while the metaphor insists",
     "this means that the simile explains gently while the metaphor insists",
     "in other words, the simile explains gently while the metaphor insists",
     "so the simile explains gently while the metaphor insists",
     "as a result, the simile explains gently while the metaphor insists",
     "consequently, the simile explains gently while the metaphor insists"
    ],
    "weight": 2,
    "hint": "State the effect difference with 'This shows that...' comparing gentle explanation with insistence."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   }
  ],
  "minWords": 55,
  "passage": "The crowd moved like a river through the square. / The crowd was a river, moving through the square.",
  "keyTerms": [
   "the simile explains gently while the metaphor insists",
   "it compares the crowd directly with the word like",
   "it calls the crowd a river without like"
  ],
  "exemplarPhrases": [
   "For example, this shows that the simile explains gently while the metaphor insists.",
   "This matters because the simile explains gently while the metaphor insists.",
   "Evidence shows that the simile explains gently while the metaphor insists.",
   "In other words, the simile explains gently while the metaphor insists.",
   "This suggests that the simile explains gently while the metaphor insists.",
   "For example, this shows that it compares the crowd directly with the word like.",
   "This matters because it compares the crowd directly with the word like.",
   "Evidence shows that it compares the crowd directly with the word like.",
   "In other words, it compares the crowd directly with the word like.",
   "This suggests that it compares the crowd directly with the word like.",
   "For example, this shows that it calls the crowd a river without like.",
   "This matters because it calls the crowd a river without like.",
   "Evidence shows that it calls the crowd a river without like.",
   "In other words, it calls the crowd a river without like.",
   "This suggests that it calls the crowd a river without like."
  ]
 },
 {
  "id": "arg-data-evidence",
  "kind": "respond",
  "category": "argumentative",
  "title": "Argue from survey data",
  "prompt": "<p>Use the survey results in the passage to argue for safe cycle lanes to school. Quote the key figure, reason from it, and avoid inventing numbers that are not given.</p>",
  "model": "The survey gives strong evidence because seventy percent of pupils said they would cycle if lanes were safe. This shows that demand already exists, since most pupils are not refusing exercise but refusing danger. The figures also suggest that even a short lane to school would move many journeys from cars to bikes. Safe lanes therefore answer a measured demand rather than a guess.",
  "criteria": [
   {
    "id": "data",
    "label": "Survey figure used",
    "test": "anyOf",
    "arg": [
     "seventy percent",
     "survey",
     "most pupils",
     "600 pupils"
    ],
    "weight": 2,
    "hint": "Use the given survey figure, such as seventy percent, rather than inventing numbers of your own."
   },
   {
    "id": "effect",
    "label": "Reasoning from the data",
    "test": "anyOf",
    "arg": [
     "this shows that demand already exists",
     "this suggests that demand already exists",
     "this reveals that demand already exists",
     "this means that demand already exists",
     "in other words, demand already exists",
     "so demand already exists",
     "as a result, demand already exists",
     "consequently, demand already exists"
    ],
    "weight": 2,
    "hint": "Reason from the data with 'This shows that...' saying what the figure proves about demand."
   },
   {
    "id": "because",
    "label": "Cause of refusal explained",
    "test": "anyOf",
    "arg": [
     "because seventy percent of pupils said they would cycle if lanes were safe",
     "since seventy percent of pupils said they would cycle if lanes were safe",
     "as seventy percent of pupils said they would cycle if lanes were safe",
     "this matters because seventy percent of pupils said they would cycle if lanes were safe",
     "evidence shows that seventy percent of pupils said they would cycle if lanes were safe",
     "this is because seventy percent of pupils said they would cycle if lanes were safe",
     "the reason is that seventy percent of pupils said they would cycle if lanes were safe",
     "we can see this because seventy percent of pupils said they would cycle if lanes were safe",
     "because most pupils are not refusing exercise but refusing danger",
     "since most pupils are not refusing exercise but refusing danger",
     "as most pupils are not refusing exercise but refusing danger",
     "this matters because most pupils are not refusing exercise but refusing danger",
     "evidence shows that most pupils are not refusing exercise but refusing danger",
     "this is because most pupils are not refusing exercise but refusing danger",
     "the reason is that most pupils are not refusing exercise but refusing danger",
     "we can see this because most pupils are not refusing exercise but refusing danger"
    ],
    "weight": 2,
    "hint": "Explain with because why pupils do not cycle now, using the survey wording about safety."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   },
   {
    "id": "sentences",
    "label": "At least three sentences",
    "test": "sentenceCount",
    "arg": 3,
    "weight": 1,
    "hint": "Write at least three sentences."
   }
  ],
  "minWords": 55,
  "passage": "In a survey of 600 pupils at three schools, seventy percent said they would cycle to school if there were safe cycle lanes. Only 12 percent cycle now. Parents who drove said safety, not distance, was their main concern.",
  "keyTerms": [
   "demand already exists",
   "seventy percent of pupils said they would cycle if lanes were safe",
   "most pupils are not refusing exercise but refusing danger"
  ],
  "exemplarPhrases": [
   "For example, this shows that demand already exists.",
   "This matters because demand already exists.",
   "Evidence shows that demand already exists.",
   "In other words, demand already exists.",
   "This suggests that demand already exists.",
   "For example, this shows that seventy percent of pupils said they would cycle if lanes were safe.",
   "This matters because seventy percent of pupils said they would cycle if lanes were safe.",
   "Evidence shows that seventy percent of pupils said they would cycle if lanes were safe.",
   "In other words, seventy percent of pupils said they would cycle if lanes were safe.",
   "This suggests that seventy percent of pupils said they would cycle if lanes were safe.",
   "For example, this shows that most pupils are not refusing exercise but refusing danger.",
   "This matters because most pupils are not refusing exercise but refusing danger.",
   "Evidence shows that most pupils are not refusing exercise but refusing danger.",
   "In other words, most pupils are not refusing exercise but refusing danger.",
   "This suggests that most pupils are not refusing exercise but refusing danger."
  ]
 },
 {
  "id": "nar-dialogue-purpose",
  "kind": "respond",
  "category": "narrative",
  "title": "Purpose of dialogue",
  "prompt": "<p>Read the dialogue passage. Explain what the spoken lines reveal that narration could not, and how the exchange moves both character and plot.</p>",
  "model": "Dialogue reveals character because Tomas's short answers show pride while Priya's questions show patience. This shows that speech carries conflict without narration, since each line pushes the other person to reveal a motive. The argument therefore advances plot and character together, because what they refuse to say matters as much as what they say. Dialogue earns its place by doing two jobs at once.",
  "criteria": [
   {
    "id": "effect",
    "label": "Dialogue carries conflict",
    "test": "anyOf",
    "arg": [
     "this shows that speech carries conflict without narration",
     "this suggests that speech carries conflict without narration",
     "this reveals that speech carries conflict without narration",
     "this means that speech carries conflict without narration",
     "in other words, speech carries conflict without narration",
     "so speech carries conflict without narration",
     "as a result, speech carries conflict without narration",
     "consequently, speech carries conflict without narration"
    ],
    "weight": 2,
    "hint": "Say what dialogue carries with 'This shows that...', such as conflict shown through speech rather than told by a narrator."
   },
   {
    "id": "detail",
    "label": "Spoken evidence used",
    "test": "anyOf",
    "arg": [
     "short answers",
     "questions",
     "refuse to say",
     "show pride"
    ],
    "weight": 2,
    "hint": "Use spoken evidence such as short answers or pointed questions to prove your point."
   },
   {
    "id": "because",
    "label": "Unsaid meaning explained",
    "test": "anyOf",
    "arg": [
     "because tomas's short answers show pride",
     "since tomas's short answers show pride",
     "as tomas's short answers show pride",
     "this matters because tomas's short answers show pride",
     "evidence shows that tomas's short answers show pride",
     "this is because tomas's short answers show pride",
     "the reason is that tomas's short answers show pride",
     "we can see this because tomas's short answers show pride",
     "because what they refuse to say matters as much as what they say",
     "since what they refuse to say matters as much as what they say",
     "as what they refuse to say matters as much as what they say",
     "this matters because what they refuse to say matters as much as what they say",
     "evidence shows that what they refuse to say matters as much as what they say",
     "this is because what they refuse to say matters as much as what they say",
     "the reason is that what they refuse to say matters as much as what they say",
     "we can see this because what they refuse to say matters as much as what they say"
    ],
    "weight": 2,
    "hint": "Explain with because what the lines reveal, including what the speakers refuse to say."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 55,
    "weight": 1,
    "hint": "Write at least 55 words."
   },
   {
    "id": "sentences",
    "label": "At least three sentences",
    "test": "sentenceCount",
    "arg": 3,
    "weight": 1,
    "hint": "Write at least three sentences."
   }
  ],
  "minWords": 55,
  "passage": "'You moved my tools,' Tomas said. 'I moved them back where they belong,' Priya said. 'They belong where I left them.' 'Then why can you never find them?' Tomas looked at the bench. 'Pass me the hammer.' Priya passed it, and said nothing more.",
  "keyTerms": [
   "speech carries conflict without narration",
   "tomas's short answers show pride",
   "what they refuse to say matters as much as what they say"
  ],
  "exemplarPhrases": [
   "For example, this shows that speech carries conflict without narration.",
   "This matters because speech carries conflict without narration.",
   "Evidence shows that speech carries conflict without narration.",
   "In other words, speech carries conflict without narration.",
   "This suggests that speech carries conflict without narration.",
   "For example, this shows that tomas's short answers show pride.",
   "This matters because tomas's short answers show pride.",
   "Evidence shows that tomas's short answers show pride.",
   "In other words, tomas's short answers show pride.",
   "This suggests that tomas's short answers show pride.",
   "For example, this shows that what they refuse to say matters as much as what they say.",
   "This matters because what they refuse to say matters as much as what they say.",
   "Evidence shows that what they refuse to say matters as much as what they say.",
   "In other words, what they refuse to say matters as much as what they say.",
   "This suggests that what they refuse to say matters as much as what they say."
  ]
 },
 {
  "id": "poe-rhyme-scheme",
  "kind": "identify",
  "category": "poetry",
  "title": "Identify the rhyme scheme",
  "prompt": "<p>Read the four lines. Identify the rhyme scheme by its letter pattern, show which lines rhyme together, and describe the effect of the pattern.</p>",
  "model": "The rhyme scheme is ABAB because lines one and three rhyme together while lines two and four share a different rhyme. This shows that the pattern alternates, since the ear returns to the first rhyme after one intervening line. The crossing rhymes create a woven effect, because each rhyme must be remembered across a gap. The scheme therefore feels balanced and deliberate rather than a simple couplet march.",
  "criteria": [
   {
    "id": "scheme",
    "label": "Rhyme scheme named ABAB",
    "test": "anyOf",
    "arg": [
     "abab"
    ],
    "weight": 3,
    "hint": "Name the rhyme scheme exactly with its letter pattern, such as ABAB, rather than just saying it rhymes."
   },
   {
    "id": "because",
    "label": "Which lines rhyme explained",
    "test": "anyOf",
    "arg": [
     "because lines one and three rhyme together",
     "since lines one and three rhyme together",
     "as lines one and three rhyme together",
     "this matters because lines one and three rhyme together",
     "evidence shows that lines one and three rhyme together",
     "this is because lines one and three rhyme together",
     "the reason is that lines one and three rhyme together",
     "we can see this because lines one and three rhyme together"
    ],
    "weight": 2,
    "hint": "Show which lines rhyme with because, for example lines one and three together and lines two and four together."
   },
   {
    "id": "effect",
    "label": "Alternating effect described",
    "test": "anyOf",
    "arg": [
     "this shows that the pattern alternates",
     "this suggests that the pattern alternates",
     "this reveals that the pattern alternates",
     "this means that the pattern alternates",
     "in other words, the pattern alternates",
     "so the pattern alternates",
     "as a result, the pattern alternates",
     "consequently, the pattern alternates",
     "this shows that the crossing rhymes create a woven effect",
     "this suggests that the crossing rhymes create a woven effect",
     "this reveals that the crossing rhymes create a woven effect",
     "this means that the crossing rhymes create a woven effect",
     "in other words, the crossing rhymes create a woven effect",
     "so the crossing rhymes create a woven effect",
     "as a result, the crossing rhymes create a woven effect",
     "consequently, the crossing rhymes create a woven effect"
    ],
    "weight": 2,
    "hint": "Describe the effect with 'This shows that...' or 'because each rhyme must be remembered across a gap'."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 50,
    "weight": 1,
    "hint": "Write at least 50 words."
   },
   {
    "id": "sentences",
    "label": "At least three sentences",
    "test": "sentenceCount",
    "arg": 3,
    "weight": 1,
    "hint": "Write at least three sentences."
   }
  ],
  "minWords": 50,
  "passage": "The harbour sleeps beneath a winter cold / The boats knock softly against the stone / The lighthouse keeper wraps his coat of old / And watches the black water all alone",
  "keyTerms": [
   "the pattern alternates",
   "lines one and three rhyme together",
   "the crossing rhymes create a woven effect"
  ],
  "exemplarPhrases": [
   "For example, this shows that the pattern alternates.",
   "This matters because the pattern alternates.",
   "Evidence shows that the pattern alternates.",
   "In other words, the pattern alternates.",
   "This suggests that the pattern alternates.",
   "For example, this shows that lines one and three rhyme together.",
   "This matters because lines one and three rhyme together.",
   "Evidence shows that lines one and three rhyme together.",
   "In other words, lines one and three rhyme together.",
   "This suggests that lines one and three rhyme together.",
   "For example, this shows that the crossing rhymes create a woven effect.",
   "This matters because the crossing rhymes create a woven effect.",
   "Evidence shows that the crossing rhymes create a woven effect.",
   "In other words, the crossing rhymes create a woven effect.",
   "This suggests that the crossing rhymes create a woven effect."
  ]
 },
 {
  "id": "rev-parallel-structure",
  "kind": "revise",
  "category": "revision",
  "title": "Fix parallel structure",
  "prompt": "<p>Rewrite the sentence so every item in the list follows the same pattern. Then explain in one sentence why the list now sounds finished.</p>",
  "model": "She likes reading, swimming, and baking cakes. The list becomes parallel because every item is a gerund, so the rhythm stays even. Parallel items sound finished because the pattern promised by the first item is kept to the last.",
  "criteria": [
   {
    "id": "parallel",
    "label": "Parallel list present",
    "test": "anyOf",
    "arg": [
     "reading, swimming, and baking",
     "reading, swimming",
     "swimming, and baking"
    ],
    "weight": 2,
    "hint": "List the activities in one matching pattern, for example 'reading, swimming, and baking' with every item in the same form."
   },
   {
    "id": "no-flaw",
    "label": "Mixed pattern removed",
    "test": "notContains",
    "arg": [
     "to swim, and baking"
    ],
    "weight": 2,
    "hint": "Remove the mixed pattern 'to swim, and baking' where one item breaks the form promised by the others."
   },
   {
    "id": "because",
    "label": "Parallel principle explained",
    "test": "anyOf",
    "arg": [
     "because every item is a gerund",
     "since every item is a gerund",
     "as every item is a gerund",
     "this matters because every item is a gerund",
     "evidence shows that every item is a gerund",
     "this is because every item is a gerund",
     "the reason is that every item is a gerund",
     "we can see this because every item is a gerund",
     "because the pattern promised by the first item is kept to the last",
     "since the pattern promised by the first item is kept to the last",
     "as the pattern promised by the first item is kept to the last",
     "this matters because the pattern promised by the first item is kept to the last",
     "evidence shows that the pattern promised by the first item is kept to the last",
     "this is because the pattern promised by the first item is kept to the last",
     "the reason is that the pattern promised by the first item is kept to the last",
     "we can see this because the pattern promised by the first item is kept to the last"
    ],
    "weight": 1,
    "hint": "Explain with because why the list sounds finished, such as every item sharing the same form."
   },
   {
    "id": "sentences",
    "label": "One to three sentences",
    "test": "sentenceCountRange",
    "arg": {
     "min": 1,
     "max": 3
    },
    "weight": 1,
    "hint": "Keep your answer to 1 to 3 sentences."
   },
   {
    "id": "length",
    "label": "Length",
    "test": "wordCount",
    "arg": 15,
    "weight": 1,
    "hint": "Write at least 15 words."
   }
  ],
  "minWords": 15,
  "passage": "She likes reading, to swim, and baking cakes.",
  "exemplarPhrases": [
   "She likes reading, swimming, and baking cakes.",
   "Every item is a gerund, so the rhythm stays even."
  ]
 },
 {
  "id": "reg-instructions-clarity",
  "kind": "respond",
  "category": "register",
  "title": "Write clear instructions",
  "prompt": "<p>Write instructions that teach a younger pupil to sharpen a pencil safely. Use sequence words (first, next, then, finally) and short imperative verb sentences.</p>",
  "model": "First, hold the pencil firmly near the blunt end. Next, push it gently into the sharpener and turn it slowly. Then check the point, because a sharp tip draws a clean line. Finally, blow away the shavings and put the sharpener back.",
  "criteria": [
   {
    "id": "sequence",
    "label": "Sequence words used",
    "test": "anyOf",
    "arg": [
     "first",
     "next",
     "then",
     "finally"
    ],
    "weight": 2,
    "hint": "Mark the order with sequence words such as first, next, then, and finally so steps cannot be jumbled."
   },
   {
    "id": "imperatives",
    "label": "Short imperative verbs",
    "test": "anyOf",
    "arg": [
     "hold the pencil",
     "push it gently",
     "turn it slowly",
     "check the point"
    ],
    "weight": 2,
    "hint": "Use short imperative verbs that tell the reader exactly what to do: hold, push, turn, check."
   },
   {
    "id": "because",
    "label": "Reason for checking given",
    "test": "anyOf",
    "arg": [
     "because a sharp tip draws a clean line",
     "since a sharp tip draws a clean line",
     "as a sharp tip draws a clean line",
     "this matters because a sharp tip draws a clean line",
     "evidence shows that a sharp tip draws a clean line",
     "this is because a sharp tip draws a clean line",
     "the reason is that a sharp tip draws a clean line",
     "we can see this because a sharp tip draws a clean line"
    ],
    "weight": 1,
    "hint": "Give one because reason so the check step makes sense, for example a sharp tip drawing a clean line."
   },
   {
    "id": "words",
    "label": "25 to 60 words",
    "test": "wordBand",
    "arg": {
     "min": 25,
     "max": 60
    },
    "weight": 1,
    "hint": "Aim for 25 to 60 words: instructions must be complete but scannable."
   },
   {
    "id": "sentences",
    "label": "Three to five steps",
    "test": "sentenceCountRange",
    "arg": {
     "min": 3,
     "max": 5
    },
    "weight": 1,
    "hint": "Use between three and five instruction sentences, one step each."
   }
  ],
  "minWords": 25,
  "exemplarPhrases": [
   "First, hold the pencil firmly near the blunt end.",
   "Next, push it gently into the sharpener and turn it slowly.",
   "Finally, blow away the shavings."
  ]
 }
];
  var GENERIC = GENERIC_DATA.slice();
  var GENERIC_BY_ID = {};
  var byId = {};
  GENERIC_DATA.forEach(function (ex) {
    if (ex && ex.id) {
      GENERIC_BY_ID[ex.id] = ex;
      GENERIC[ex.id] = ex;
      byId[ex.id] = ex;
    }
  });
  var lessons = {};

  function registerLesson(slug, data) {
    var exs = [];
    if (Array.isArray(data)) exs = data;
    else if (data && Array.isArray(data.exercises)) exs = data.exercises;
    else if (data && data.id) exs = [data];
    lessons[slug] = { exercises: exs, data: data };
    exs.forEach(function (ex) { if (ex && ex.id) byId[ex.id] = ex; });
    return exs.length;
  }

  /* ---------------- DOM rendering ---------------- */
  var LE_CSS = [
    '.le-box{--le-ink:var(--ink,#1a2332);--le-bg:var(--surface,#ffffff);--le-muted:var(--muted,#5b6b82);--le-line:var(--line,#d7dee8);--le-accent:var(--accent,#2563eb);--le-good:#1a7f4d;--le-bad:#b42318;box-sizing:border-box;max-width:100%;width:100%;color:var(--le-ink);background:var(--le-bg);border:1px solid var(--le-line);border-radius:12px;padding:1rem;margin:1rem 0;font-family:inherit;line-height:1.55}',
    '.le-box *{box-sizing:border-box}',
    '@media (prefers-color-scheme:dark){.le-box{--le-ink:var(--ink,#e8eef7);--le-bg:var(--surface,#151d2a);--le-muted:var(--muted,#9fb0c3);--le-line:var(--line,#2c3a4f)}}',
    '.le-title{margin:0 0 .5rem;font-size:1.15rem;line-height:1.3}',
    '.le-prompt{margin:0 0 .75rem;max-width:100%}',
    '.le-passage{margin:.5rem 0 1rem;padding:.75rem 1rem;border-left:4px solid var(--le-accent);background:rgba(127,140,160,.12);white-space:pre-wrap;max-width:100%}',
    '.le-label{display:block;font-weight:600;margin:.5rem 0 .35rem}',
    '.le-textarea{display:block;width:100%;max-width:100%;min-height:9rem;padding:.65rem;border:1px solid var(--le-line);border-radius:8px;font:inherit;color:var(--le-ink);background:var(--le-bg);resize:vertical}',
    '.le-meta{display:flex;flex-wrap:wrap;gap:.25rem 1rem;justify-content:space-between;color:var(--le-muted);font-size:.9rem;margin:.35rem 0 .75rem}',
    '.le-btn{font:inherit;font-weight:600;padding:.55rem 1.1rem;border:0;border-radius:8px;background:var(--le-accent);color:#fff;cursor:pointer}',
    '.le-btn:hover{filter:brightness(1.08)}',
    '.le-results{margin-top:1rem;border-top:1px solid var(--le-line);padding-top:.75rem;max-width:100%}',
    '.le-score{font-weight:700;font-size:1.05rem;margin:0 0 .5rem}',
    '.le-empty{margin:0 0 .5rem}',
    '.le-checklist{list-style:none;margin:0;padding:0}',
    '.le-checklist li{padding:.45rem .6rem;border-left:4px solid var(--le-line);margin:.35rem 0;background:rgba(127,140,160,.08);max-width:100%}',
    '.le-checklist li.le-pass{border-left-color:var(--le-good)}',
    '.le-checklist li.le-fail{border-left-color:var(--le-bad)}',
    '.le-modelwrap{margin-top:1rem;max-width:100%}',
    '.le-modelwrap h4{margin:.8rem 0 .35rem}',
    '.le-model{padding:.75rem 1rem;border:1px solid var(--le-line);border-radius:8px;background:rgba(127,140,160,.08);white-space:pre-wrap;max-width:100%}',
    '.le-exemplars{margin:.35rem 0 0;padding-left:1.2rem}'
  ].join('\n');

  function ensureStyle() {
    if (typeof document === 'undefined') return;
    if (document.getElementById('le-style')) return;
    var s = document.createElement('style');
    s.id = 'le-style';
    s.textContent = LE_CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  var uidCounter = 0;

  function renderExercise(el, ex) {
    el.innerHTML = '';
    var box = document.createElement('div');
    box.className = 'le-box';
    var title = document.createElement('h3');
    title.className = 'le-title';
    title.textContent = ex.title || ex.id || 'Writing exercise';
    box.appendChild(title);
    if (ex.prompt) {
      var p = document.createElement('div');
      p.className = 'le-prompt';
      p.innerHTML = ex.prompt;
      box.appendChild(p);
    }
    if (ex.passage) {
      var bq = document.createElement('blockquote');
      bq.className = 'le-passage';
      bq.textContent = ex.passage;
      box.appendChild(bq);
    }
    var labelId = 'le-ta-' + (++uidCounter) + '-' + String(ex.id || 'ex').replace(/[^a-z0-9-]/gi, '-');
    var lab = document.createElement('label');
    lab.className = 'le-label';
    lab.setAttribute('for', labelId);
    lab.textContent = 'Your writing';
    var ta = document.createElement('textarea');
    ta.id = labelId;
    ta.className = 'le-textarea';
    ta.rows = 7;
    ta.setAttribute('placeholder', 'Write here. Aim for at least ' + (ex.minWords || 0) + ' words.');
    var meta = document.createElement('div');
    meta.className = 'le-meta';
    var counter = document.createElement('span');
    counter.className = 'le-counter';
    var minSpan = document.createElement('span');
    minSpan.className = 'le-min';
    minSpan.textContent = 'Minimum: ' + (ex.minWords || 0) + ' words';
    meta.appendChild(counter);
    meta.appendChild(minSpan);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'le-btn';
    btn.textContent = 'Check my writing';
    var results = document.createElement('div');
    results.className = 'le-results';
    results.hidden = true;
    results.setAttribute('aria-live', 'polite');
    var score = document.createElement('p');
    score.className = 'le-score';
    var emptyMsg = document.createElement('p');
    emptyMsg.className = 'le-empty';
    emptyMsg.hidden = true;
    var list = document.createElement('ul');
    list.className = 'le-checklist';
    var modelWrap = document.createElement('div');
    modelWrap.className = 'le-modelwrap';
    modelWrap.hidden = true;
    var mh = document.createElement('h4');
    mh.textContent = 'Model answer';
    var modelDiv = document.createElement('div');
    modelDiv.className = 'le-model';
    modelDiv.innerHTML = ex.model || '';
    modelWrap.appendChild(mh);
    modelWrap.appendChild(modelDiv);
    if (ex.exemplarPhrases && ex.exemplarPhrases.length) {
      var eh = document.createElement('h4');
      eh.textContent = 'Useful phrases';
      var ul = document.createElement('ul');
      ul.className = 'le-exemplars';
      ex.exemplarPhrases.forEach(function (ph) {
        var li = document.createElement('li');
        li.textContent = ph;
        ul.appendChild(li);
      });
      modelWrap.appendChild(eh);
      modelWrap.appendChild(ul);
    }
    results.appendChild(score);
    results.appendChild(emptyMsg);
    results.appendChild(list);
    results.appendChild(modelWrap);
    box.appendChild(lab);
    box.appendChild(ta);
    box.appendChild(meta);
    box.appendChild(btn);
    box.appendChild(results);
    function updateCounter() {
      counter.textContent = countWords(ta.value) + ' words \u00b7 ' + countSentences(ta.value) + ' sentences';
    }
    ta.addEventListener('input', updateCounter);
    updateCounter();
    btn.addEventListener('click', function () {
      var res = grade(ex, ta.value);
      results.hidden = false;
      var earned = 0;
      var totalW = 0;
      res.criteria.forEach(function (c) { earned += c.earned; totalW += c.weight; });
      score.textContent = 'Score: ' + res.scorePct + '% (' + earned + ' of ' + totalW + ' points)';
      if (res.words === 0) {
        emptyMsg.hidden = false;
        emptyMsg.textContent = res.feedback[0] || '';
      } else {
        emptyMsg.hidden = true;
      }
      var byCritId = {};
      (ex.criteria || []).forEach(function (c) { if (c && c.id) byCritId[c.id] = c; });
      list.innerHTML = '';
      res.criteria.forEach(function (rc) {
        var c = byCritId[rc.id] || {};
        var line = rc.pass ? (c.passHint || ('Good -- ' + rc.label + ' is satisfied.'))
                           : (c.hint || ('Try to improve: ' + rc.label));
        var li = document.createElement('li');
        li.className = rc.pass ? 'le-pass' : 'le-fail';
        li.textContent = (rc.pass ? '\u2713 ' : '\u00d7 ') + rc.label + ' -- ' + line;
        list.appendChild(li);
      });
      modelWrap.hidden = false;
    });
    el.appendChild(box);
  }

  function mountAll() {
    if (typeof document === 'undefined') return 0;
    ensureStyle();
    var nodes = document.querySelectorAll('[data-le-exercise]');
    var mounted = 0;
    Array.prototype.forEach.call(nodes, function (el) {
      if (el.getAttribute('data-le-mounted') === '1') return;
      var id = el.getAttribute('data-le-exercise');
      var ex = byId[id] || GENERIC_BY_ID[id];
      if (!ex) return;
      el.setAttribute('data-le-mounted', '1');
      renderExercise(el, ex);
      mounted += 1;
    });
    return mounted;
  }

  /* ---------------- export ---------------- */
  var LE = {
    version: 1,
    registerLesson: registerLesson,
    mountAll: mountAll,
    grade: grade,
    gradeOpenResponse: gradeOpenResponse,
    CRITERIA: CRITERIA,
    GENERIC: GENERIC,
    GENERIC_BY_ID: GENERIC_BY_ID,
    lessons: lessons
  };
  global.LE = LE;
  if (typeof module !== 'undefined' && module.exports) { module.exports = LE; }

  if (typeof document !== 'undefined' && document.addEventListener) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { mountAll(); });
    } else {
      mountAll();
    }
  }
})(typeof window !== 'undefined' ? window : globalThis);
