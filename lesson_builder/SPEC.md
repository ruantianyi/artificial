# Anthocyan AI Lesson Builder — Content Specification v8

You are writing the **content data** for one interactive textbook lesson. A Python builder
renders your JSON into a complete, self-contained HTML page with a shared theme, layout,
canvas engine, quiz engine, and light/dark mode. You must NOT write HTML pages — only JSON.

Write three files into `lesson_builder/specs/<slug>/`:

1. `content.json` — metadata, main simulator, 6 chapters (prose, formulas, examples, checks, mini-sims)
2. `figures.json` — exactly 6 SVG diagrams, one per chapter
3. `quiz.json` — exactly 25 quiz questions (5 per difficulty level)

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
    "type": "projectile",
    "title": "Launch Lab: Projectile Motion",
    "description": "One sentence telling the reader what to change and observe.",
    "config": { "mode": "optional-mode-name" },
    "sliders": [
      { "key": "v0", "label": "Launch speed (v₀)", "min": 5, "max": 50, "step": 1, "value": 25, "unit": "m/s" },
      { "key": "angle", "label": "Launch angle (θ)", "min": 5, "max": 85, "step": 1, "value": 45, "unit": "°" },
      { "key": "g", "label": "Gravity (g)", "min": 1.6, "max": 24.8, "step": 0.1, "value": 9.81, "unit": "m/s²" }
    ]
  },
  "chapters": [
    {
      "title": "Chapter title",
      "paragraphs": ["Paragraph 1…", "Paragraph 2…", "Paragraph 3…"],
      "formula": {
        "heading": "KEY RELATION · short name",
        "tex": "$$v^2 = u^2 + 2as$$",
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
        "type": "projectile",
        "title": "Mini Experiment: angle vs range",
        "description": "One sentence.",
        "config": { "mode": "range" },
        "sliders": [
          { "key": "angle", "label": "Launch angle", "min": 5, "max": 85, "step": 1, "value": 45, "unit": "°" },
          { "key": "v0", "label": "Launch speed", "min": 5, "max": 50, "step": 1, "value": 25, "unit": "m/s" }
        ]
      }
    }
  ]
}
```

- Exactly **6 chapters**. Give chapters 2, 4, and 6 a `miniSim`; chapters 1, 3, and 5 must
  omit `miniSim` (the builder adds 3 mini-sims total, so the lesson has 4 simulations).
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

---

## figures.json schema

```json
{
  "figures": [
    { "caption": "Figure caption text", "svg": "<svg viewBox=\"0 0 800 450\" ...>...</svg>" },
    "... exactly 6 objects, aligned with chapters 1–6 in order ..."
  ]
}
```

Every SVG must:

- start with `<svg viewBox="0 0 800 450" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img">`
- contain a white `<rect width="800" height="450" fill="#ffffff"/>` background and a subtle grid
- contain a topic-specific, physically/mathematically correct diagram (not a placeholder):
  at least 3 labelled elements, axes or arrows where appropriate, and a title text
- use these colors consistently: indigo `#4f46e5`, emerald `#16a34a`, amber `#d97706`,
  red `#ef4444`, sky `#0ea5e9`, slate `#64748b`, near-black text `#0f172a`
- use `font-family="Inter, system-ui, sans-serif"`, font sizes 13–20, and `text-anchor="middle"`
  for centered labels
- include at least one real measured quantity, force, angle, wave, orbit, graph, or geometry
  element that matches the chapter content
- be valid XML: escape `&` as `&amp;`, `<` as `&lt;`, use `&middot;` etc. Do not include
  `<script>`, external images, or HTML tags inside the SVG.
- fit within the 800×450 viewBox with at least 30 px margins.

Diagrams should look like textbook figures: labelled axes, arrows, dashed helper lines,
color-coded quantities, and a short caption built into the SVG title. Vary the diagrams
across the six chapters; do not repeat the same layout unchanged.

---

## quiz.json schema

```json
{
  "quiz": [
    { "t": "mc", "d": 1, "q": "Question text with $math$ if needed.", "o": ["A", "B", "C", "D"], "a": 2 },
    { "t": "sa", "d": 1, "q": "A numeric short-answer question.", "a": 12.5 },
    { "t": "sa", "d": 2, "q": "A conceptual short-answer question.", "a": ["momentum", "linear momentum"] }
  ]
}
```

- Exactly **25 questions**: exactly **5 at each difficulty** `d` = 1, 2, 3, 4, 5.
- Use a mix of `mc` and `sa` (roughly 12–13 of each).
- `mc`: exactly 4 plausible, distinct options; `a` is the 0-based index of the correct option.
- `sa` numeric: `a` is a number. The grader accepts ±5% tolerance, so choose clean values.
- `sa` text: `a` is a lowercase string or array of acceptable synonyms.
- Difficulty ladder:
  - d1: definitions, units, direct recall
  - d2: one-formula substitution
  - d3: two-step calculation
  - d4: conceptual traps / derivations / interpretation
  - d5: synthesis, edge cases, order-of-magnitude reasoning
- Every answer must be unambiguously correct and derivable from the lesson. Avoid trick
  questions, "all of the above", and questions whose answer depends on rounding conventions.
- Questions must be unique; no duplicates or near-duplicates. LaTeX is allowed and rendered.

---

## Allowed simulator engines and slider keys

Use only these `type` values and slider `key` names. Always provide 2–3 sliders for the
main simulator and exactly 2 for each mini-sim. Units are shown to the reader.

| engine | allowed slider keys (defaults) | useful config.mode values |
|---|---|---|
| `projectile` | `v0` 25 m/s, `angle` 45°, `g` 9.81 m/s², `height` 0 m | `range`, `trajectory`, `relative` |
| `forces` | `mass` 10 kg, `angle` 30°, `mu` 0.2, `applied` 0 N | `incline`, `friction`, `elastic` |
| `oscillator` | `amplitude` 1 m, `frequency` 0.5 Hz, `damping` 0.05, `length` 1 m | `spring`, `pendulum`, `energy` |
| `rotation` | `torque` 2 N·m, `inertia` 0.5 kg·m², `radius` 0.5 m, `omega0` 0 rad/s | `disk`, `skater`, `rolling` |
| `collision` | `m1` 2 kg, `m2` 3 kg, `v1` 4 m/s, `restitution` 0.6 | `collision`, `recoil`, `rocket` |
| `energy` | `mass` 5 kg, `height` 5 m, `mu` 0.1, `springK` 200 N/m | `ramp`, `spring`, `power` |
| `field` | `q1` 4 nC, `q2` -2 nC, `distance` 2 m, `speed` 2e5 m/s | `electric`, `magnetic`, `gravity` |
| `circuit` | `voltage` 12 V, `resistance` 10 Ω, `capacitance` 100 µF, `frequency` 50 Hz | `dc`, `rc`, `ac`, `induction` |
| `wave` | `amplitude` 1, `frequency` 1 Hz, `wavelength` 2 m, `phase` 0° | `travel`, `standing`, `beat`, `doppler`, `em` |
| `orbit` | `altitude` 400 km, `eccentricity` 0.2, `centralMass` 1 (Earth masses), `speedFactor` 1 | `orbit`, `transfer`, `galaxy` |
| `gravity` | `mass` 1 (solar masses), `radius` 10 km, `energy` -1, `angularMomentum` 1 | `well`, `blackhole` |
| `gas` | `temperature` 300 K, `volume` 10 L, `particles` 120, `moles` 1 | `kinetic`, `atmosphere` |
| `thermo` | `Th` 600 K, `Tc` 300 K, `ratio` 8, `entropy` 1 | `carnot`, `pv` |
| `fluid` | `speed` 2 m/s, `areaRatio` 0.5, `density` 1000 kg/m³, `depth` 2 m | `pipe`, `bernoulli`, `buoyancy`, `viscous` |
| `optics` | `objectDistance` 30 cm, `focalLength` 10 cm, `index` 1.5, `slitSpacing` 2 µm | `lens`, `mirror`, `refraction`, `grating`, `thinfilm` |
| `quantum` | `n` 1, `wellWidth` 2 nm, `barrierHeight` 5 eV, `photonEnergy` 3 eV | `levels`, `box`, `tunnel`, `photoelectric` |
| `relativity` | `beta` 0.5, `distance` 10 ly, `time` 10 yr, `mass` 1 kg | `clock`, `length`, `energy`, `spacetime` |
| `trig` | `amplitude` 1, `frequency` 1 Hz, `phase` 0°, `angle` 30° | `unitcircle`, `graph` |
| `graph` | `a` 1, `b` 0, `c` 0, `x0` 1 | `quadratic`, `cubic`, `exp`, `log`, `sin`, `rational`, `integral`, `derivative` |
| `vector` | `ax` 3, `ay` 2, `bx` 1, `by` 4 | `vectors`, `transform` |
| `probability` | `n` 10, `p` 0.5, `mean` 0, `sd` 1 | `binomial`, `normal` |
| `stats` | `slope` 1.2, `intercept` 2, `noise` 0.5, `n` 20 | `scatter` |
| `series` | `n` 10, `r` 0.5, `x` 0.5 | `geometric`, `taylor` |

Slider objects must use one of these keys. Min/max/step/value should make physical sense
for the lesson. The builder drops unknown keys, so a typo silently loses a control.

---

## Quality checklist

- [ ] Six chapters, each with 3 substantial paragraphs, 1 formula, 1 example, 2 checks.
- [ ] Main simulator + exactly 3 mini-sims (chapters 2, 4, 6).
- [ ] Six unique, topic-specific, labelled SVG diagrams aligned to the chapters.
- [ ] 25 quiz questions (5 per difficulty), answers verified by hand.
- [ ] All math is correct and rendered with `$...$` / `$$...$$`.
- [ ] No placeholder text, no brackets like `[insert]`, no TODOs, no lorem ipsum.
- [ ] Files parse as valid JSON.
