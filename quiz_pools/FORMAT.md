# Question pool format (quiz_pools/<slug>.js)

One file per lesson. Plain script, no dependencies. Append-only shape so several
contributors can extend one file without conflicts:

```js
window.QUIZ_EXTRA = window.QUIZ_EXTRA || [];
window.QUIZ_EXTRA.push(
  { section: 1, d: 2, t: 'mc', q: '...', o: ['a', 'b', 'c', 'd'], a: 1 },
  { section: 1, d: 3, t: 'sa', q: '...', a: 42 },
  { section: 2, d: 1, t: 'sa', q: '...', a: ['keyword', 'alt'] }
);
window.OPEN_POOL = window.OPEN_POOL || [];
window.OPEN_POOL.push(
  {
    section: 1,
    q: '...',
    maxScore: 10,
    steps: ['First ...', 'Then ...'],
    components: ['Correct formula', 'Correct units'],
    criteria: ['Correct approach (4 pts)', 'Correct arithmetic (3 pts)', 'Units + interpretation (3 pts)'],
    solution: 'Full worked solution with reasoning.'
  }
);
```

Field rules:
- `section`: 1-based chapter number the question belongs to (used for sectional
  sampling — the engine deals an EQUAL number per section).
- `d`: difficulty 1-5 (spread evenly: ~20% per level).
- `t: 'mc'`: multiple choice. `o` = 2-5 options, `a` = 0-based correct index.
  Distractors must be plausible (common mistakes, sign slips, near values).
- `t: 'sa'`: short answer. `a` = number (graded ±5%), string (case-insensitive
  exact), or string array (any keyword/phrase matches, case-insensitive).
- `t: 'ord'`: ordering. `items` = 3-6 step strings (engine shuffles them),
  `a` = the same strings in correct order. Example:
  `{ section: 2, d: 3, t: 'ord', q: 'Order the steps of ...',
    items: ['B', 'A', 'C'], a: ['A', 'B', 'C'] }`.
- `t: 'mt'`: matching. `left` = prompts, `right` = answers (engine shuffles
  the right column), `a[leftIdx]` = correct right index. Example:
  `{ section: 3, d: 2, t: 'mt', q: 'Match each term...',
    left: ['X', 'Y'], right: ['y-def', 'x-def'], a: [1, 0] }`.
- `t: 'rc'`: reading comprehension. `passage` = 80-200 word text,
  `qs` = 2-4 `{ q, o: [...], a: idx }` sub-questions. One point, all-or-nothing.
- `t: 'ms'`: multi-select. `o` = 3-5 options, `a` = array of 2+ correct
  indices. All-or-nothing: every correct option and no wrong one.
- Mix roughly 40% mc / 25% sa / 10% ord / 8% mt / 7% rc / 10% ms unless the
  topic demands otherwise.
- Spread correct positions UNIFORMLY across options (never park answers on A).
  The engine also shuffles option order at render, but write balanced data.
- Voice read-aloud + dictation is automatic on every item.
- `q`: one question, plain text. LaTeX ($...$) allowed and encouraged for math.
- No duplicates (exact or near) within a file or against the lesson's inline quiz.
- Every item must be CORRECT — verify each answer (compute numbers, check facts).
- Open items: `steps` (3-6), `criteria` with points summing to `maxScore`,
  `components` (2-5 observable answer parts), `solution` (full reasoning).

Targets per lesson: QUIZ_EXTRA brings the lesson total to 300+ (count the inline
pool first: search the lesson file for its quiz size); OPEN_POOL has 20+ items
spread across ALL chapters (at least 2 per chapter).
