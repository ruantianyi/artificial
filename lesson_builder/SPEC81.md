# Anthocyan AI Lesson Builder — Content Specification v8.1 (long lessons)

You are writing the **content data** for one interactive textbook lesson. A Python builder
renders your JSON into a complete, self-contained HTML page with a shared theme, layout,
canvas engine, quiz engine, and light/dark mode. You must NOT write HTML pages — only JSON.

Write three files into `lesson_builder/specs/<slug>/`:

1. `content.json` — metadata, main simulator, 8 chapters (prose, formulas, examples, checks, mini-sims)
2. `figures.json` — exactly 8 SVG diagrams, one per chapter
3. `quiz.json` — exactly 40 quiz questions (8 per difficulty level) PLUS a 10-question review set

Validate every file with Node before finishing:

```bash
node -e "JSON.parse(require('fs').readFileSync('lesson_builder/specs/<slug>/content.json','utf8')); console.log('ok')"
node -e "JSON.parse(require('fs').readFileSync('lesson_builder/specs/<slug>/figures.json','utf8')); console.log('ok')"
node -e "JSON.parse(require('fs').readFileSync('lesson_builder/specs/<slug>/quiz.json','utf8')); console.log('ok')"
```

---

## content.json schema

```json
{
  "slug": "the-topic-slug",
  "title": "Lesson Title",
  "subtitle": "One or two sentences (15–35 words) that promise what the reader will master.",
  "heroLead": "A 3–6 word phrase that leads the gradient headline, e.g. 'The Physics of'",
  "overview": "A 35–60 word catalog description for the lessons library.",
  "sim": {
    "type": "chem",
    "title": "Titration Lab: Finding Equivalence",
    "description": "One sentence telling the reader what to change and observe.",
    "config": { "mode": "titration" },
    "sliders": [
      { "key": "concentration", "label": "Titrant conc.", "min": 0.01, "max": 1, "step": 0.01, "value": 0.1, "unit": "M" },
      { "key": "temperature", "label": "Temperature", "min": 0, "max": 100, "step": 1, "value": 25, "unit": "°C" },
      { "key": "volume", "label": "Analyte volume", "min": 10, "max": 50, "step": 1, "value": 25, "unit": "mL" }
    ]
  },
  "chapters": [
    {
      "title": "Chapter title",
      "paragraphs": ["Paragraph 1…", "Paragraph 2…", "Paragraph 3…"],
      "formula": {
        "heading": "KEY RELATION · short name",
        "tex": "$$pH = -\\log_{10}[H^+]$$",
        "note": "One sentence defining every symbol and when the relation applies."
      },
      "figure": { "caption": "Caption text without a figure number (the builder adds 'Figure 1.1:')." },
      "example": {
        "title": "Short example title",
        "problem": "A fully stated problem with numbers and units, using $...$ for math.",
        "steps": ["Step 1 with substitution", "Step 2", "Step 3"],
        "result": "Final result with units, e.g. $x = 42.0\\,\\text{m}$"
      },
      "checks": [
        { "question": "Numeric question answerable from the chapter.", "answer": 42.0, "placeholder": "Enter a number" },
        { "question": "Conceptual question with a one- or two-word answer.", "answer": ["vector", "displacement"], "placeholder": "Enter a keyword" }
      ],
      "miniSim": {
        "type": "chem",
        "title": "Mini Experiment: hot vs cold endpoint",
        "description": "One sentence.",
        "config": { "mode": "titration" },
        "sliders": [
          { "key": "temperature", "label": "Temperature", "min": 0, "max": 100, "step": 1, "value": 25, "unit": "°C" },
          { "key": "concentration", "label": "Titrant conc.", "min": 0.01, "max": 1, "step": 0.01, "value": 0.1, "unit": "M" }
        ]
      }
    }
  ]
}
```

- Exactly **8 chapters**. Give chapters 2, 4, 6, and 8 a `miniSim`; chapters 1, 3, 5, 7 must
  omit `miniSim` (the builder adds 4 mini-sims total, so the lesson has 5 simulations).
- Every chapter needs exactly **3 paragraphs**, each **45–110 words**, 2–4 sentences,
  written for a motivated student. No bullet-only chapters. Use `<strong>key term</strong>`
  for first definitions and `$...$` / `$$...$$` for math. Do not use `<script>`.
- Every chapter needs exactly **1 formula** and exactly **1 example** with 3–5 steps.
- Every chapter needs exactly **2 checks**: one numeric (`answer` is a number) and one
  conceptual (`answer` is a string or array of acceptable lowercase strings). Numbers must
  be consistent with the chapter text and example.
- `figure.caption` must describe that chapter's diagram precisely (no "placeholder").
- All prose must be accurate, original, and topic-specific. Do not reuse generic filler.
- Do not use emoji in prose. No mojibake; write clean UTF-8 (use —, ×, °, µ, Ω, ², ³, √, π when useful).

### Humanities adaptations (history, geography, economics, philosophy, literature, art, music)

- `formula` becomes a KEY FRAMEWORK: `tex` holds a short formal statement (a date span,
  a named principle, a thesis pattern) as plain text or simple math; `note` explains it.
- `example` becomes a worked analysis: quote or describe a primary source, artwork, map,
  or passage in `problem`, then analyze it in 3–5 `steps`, ending with a `result` verdict.
- Both `checks` may be conceptual (keyword answers) when numbers make no sense.
- Simulations still required: use `timeline`, `text`, `geo`-family (`earth`), `econ`,
  `art`, `wave` (music), or `graph`/`stats` engines as appropriate.

---

## figures.json schema

```json
{
  "figures": [
    { "caption": "Figure caption text", "svg": "<svg viewBox=\"0 0 800 450\" ...>...</svg>" },
    "... exactly 8 objects, aligned with chapters 1–8 in order ..."
  ]
}
```

Every SVG must:

- start with `<svg viewBox="0 0 800 450" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img">`
- contain a white `<rect width="800" height="450" fill="#ffffff"/>` background and a subtle grid
- contain a topic-specific, correct diagram (not a placeholder):
  at least 3 labelled elements, axes or arrows where appropriate, and a title text
- use these colors consistently: indigo `#4f46e5`, emerald `#16a34a`, amber `#d97706`,
  red `#ef4444`, sky `#0ea5e9`, slate `#64748b`, near-black text `#0f172a`
- use `font-family="Inter, system-ui, sans-serif"`, font sizes 13–20, and `text-anchor="middle"`
  for centered labels
- include at least one real measured quantity, force, angle, wave, orbit, graph, geometry,
  timeline, map, curve, or structure element that matches the chapter content
- be valid XML: escape `&` as `&amp;`, `<` as `&lt;`. Every `<text ...>` open tag MUST end
  with `>` before its label text (never `fill='#...'Label</text>`). No `<script>`,
  external images, or HTML tags inside the SVG.
- fit within the 800×450 viewBox with at least 30 px margins.

Diagrams should look like textbook figures: labelled axes, arrows, dashed helper lines,
color-coded quantities, and a short caption built into the SVG title. Vary the diagrams
across the eight chapters; do not repeat the same layout unchanged.

---

## quiz.json schema

```json
{
  "quiz": [
    { "t": "mc", "d": 1, "q": "Question text with $math$ if needed.", "o": ["A", "B", "C", "D"], "a": 2 },
    { "t": "sa", "d": 1, "q": "A numeric short-answer question.", "a": 12.5 },
    { "t": "sa", "d": 2, "q": "A conceptual short-answer question.", "a": ["momentum", "linear momentum"] }
  ],
  "review": [
    { "t": "sa", "q": "End-of-lesson review question spanning the chapters.", "a": 9.81 },
    { "t": "sa", "q": "A keyword review question.", "a": ["equivalence", "endpoint"] }
  ]
}
```

- Exactly **40 quiz questions**: exactly **8 at each difficulty** `d` = 1, 2, 3, 4, 5.
- Use a mix of `mc` and `sa` (roughly 20 of each).
- `mc`: exactly 4 plausible, distinct options; `a` is the 0-based index of the correct option.
- `sa` numeric: `a` is a number. The grader accepts ±5% tolerance, so choose clean values.
- `sa` text: `a` is a lowercase string or array of acceptable synonyms.
- Difficulty ladder:
  - d1: definitions, units, direct recall
  - d2: one-formula substitution
  - d3: two-step calculation
  - d4: conceptual traps / derivations / interpretation
  - d5: synthesis, edge cases, order-of-magnitude reasoning
- Exactly **10 review questions**: short-answer only (`sa`, numeric or keyword), each
  revisiting one chapter's core idea in lesson order (chapters 1–8, then 2 mixed).
  Rendered as a "Review questions" section before the quiz; include `placeholder`
  ("Enter a number" / "Enter a keyword") or it defaults by answer type.
- Every answer must be unambiguously correct and derivable from the lesson. Avoid trick
  questions, "all of the above", and questions whose answer depends on rounding conventions.
- Questions must be unique; no duplicates or near-duplicates. LaTeX is allowed and rendered.

---

## Allowed simulator engines and slider keys

Use only these `type` values and slider `key` names. Always provide 2–3 sliders for the
main simulator and exactly 2 for each mini-sim. Units are shown to the reader.

Existing engines (`projectile`, `forces`, `oscillator`, `rotation`, `collision`, `energy`,
`field`, `circuit`, `wave`, `orbit`, `gravity`, `gas`, `thermo`, `fluid`, `optics`,
`quantum`, `relativity`, `trig`, `graph`, `vector`, `probability`, `stats`, `series`)
keep the v8.0 keys and modes from SPEC.md. New in v8.1:

| engine | allowed slider keys (defaults) | useful config.mode values |
|---|---|---|
| `chem` | `concentration` 0.1 M, `temperature` 25 °C, `volume` 25 mL, `rate` 1 | `titration`, `kinetics` |
| `bio` | `growthRate` 0.5, `capacity` 1000, `initial` 50, `predation` 0.02 | `logistic`, `predator`, `epidemic` |
| `cs` | `n` 16, `speed` 5, `a` 1, `b` 0 | `sorting`, `gates`, `search` |
| `timeline` | `year` 1900, `span` 100 yr, `zoom` 1 | `scrub` (provide `config.events`: `[{y, label}, ...]` ≥6 events) |
| `earth` | `latitude` 40°, `tilt` 23.4°, `day` 172, `co2` 420 ppm | `seasons`, `climate` |
| `econ` | `supply` 50, `demand` 50, `rate` 5 %, `years` 10 yr | `supplydemand`, `growth` |
| `matrix` | `a` 1, `b` 0.5, `c` 0, `d` 1 | `transform` |
| `art` | `hue` 160°, `saturation` 70 %, `light` 50 %, `mix` 50 % | `color`, `gradient` |
| `text` | `topN` 10, `minLen` 4, `chapter` 1, `sort` 0 | `words` (provide `config.words`: `[{w, n}, ...]` ≥12 words) |

Slider objects must use one of these keys. Min/max/step/value should make sense
for the lesson. The builder warns on unknown keys, so a typo loses a control.
For `timeline`/`text` mini-sims, always include the required `config` data.

---

## Quality checklist

- [ ] Eight chapters, each with 3 substantial paragraphs, 1 formula, 1 example, 2 checks.
- [ ] Main simulator + exactly 4 mini-sims (chapters 2, 4, 6, 8).
- [ ] Eight unique, topic-specific, labelled SVG diagrams aligned to the chapters.
- [ ] 40 quiz questions (8 per difficulty) + 10 review questions, answers verified by hand.
- [ ] All math is correct and rendered with `$...$` / `$$...$$`.
- [ ] No placeholder text, no brackets like `[insert]`, no TODOs, no lorem ipsum.
- [ ] Files parse as valid JSON.
