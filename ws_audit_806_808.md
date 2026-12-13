# Wasted-space audit — 8.6.html, 8.7.html, 8.8.html

Static audit only (no browser). Every number below was produced by scripted
parsing of the `<style>` blocks, inline `style="..."` attributes, Tailwind
classes in markup and in JS template literals, `vh` tokens, empty-element
spacers, and element nesting (ancestor chains via an HTML parser).

## Rule and reference math

Rule: no empty vertical margin greater than 1/50 of viewport height (2vh).

- Reference viewport height 900 CSS px → 2vh = **18 px**. All vh impacts are
  quoted at 900 px, with 1080 px in parentheses where the verdict changes.
- Sensitivity: at 700 px tall, 2vh = 14 px, so even 16 px spacing
  (`p-4`, `space-y-4`) exceeds the rule literally. At 1080 px, 2vh = 21.6 px,
  so 20 px spacing passes. The findings below are graded at 900 px.
- Conversions used: Tailwind spacing unit = 4 px (`*-6` = 24 px, `*-20` =
  80 px, `*-16` = 64 px, `*-12` = 48 px); `1rem` = 16 px.
- Side gaps for `max-width` containers are quoted at 1920 px and 2560 px
  wide (horizontal waste; the 2vh rule itself is vertical).

## Attribution (shared code) — read first

- `assets/site.css` and `assets/site.js` are **not referenced by 8.6/8.7/8.8**
  (zero `site.css`/`site.js`/`assets/` hits in all three files). They are used
  by `about.html:16`, `lessons.html:16`, `manual.html:17`, `builder.html:17`.
  Their defects (Section 6) therefore have **zero impact** on the audited
  files and are listed only because the task asked for them.
- `ui_patch_loader.js` **is** loaded by all three (`8.6.html:693`,
  `8.7.html:693`, `8.8.html:693`). It injects no spacing over 2vh
  (Section 6), and its collapsible-topbar injector skips these pages because
  the header carries `data-chrome-collapse` (`8.8.html:913`; same in 8.6/8.7).
- 8.6 and 8.7 are near-identical (21 differing lines; offsets shift by 1 after
  the first difference). 8.8 adds one tab section (`#tab-games`) and the
  `scroll-mt-24`/`pb-12`/`mb-16` set grows by one.
- Critical cascade fact, verified by ancestor-chain parsing: each file's
  second `<style>` block (lines 695–781, identical line numbers in all three
  files) contains `!important` overrides that **neutralize** several of the
  largest apparent violations. Effective vs latent defects are separated
  below. Do not "clean up" the dead classes without checking this block —
  removing the overrides reactivates a 112 px (12.4vh@900) section gap and
  500–560 px fixed panel heights.

## Summary counts (scripted raw hits)

| File | Lines | Style-block hits | Inline-style hits | Tailwind spacing hits (raw) | …of which JS-template | Max-width hits | vh tokens | `<br><br>` runs |
|---|---|---|---|---|---|---|---|---|
| 8.6.html | 6920 | 4 | 0 | 57 | 17 | 11 | 5 | 2 |
| 8.7.html | 6919 | 4 | 0 | 57 | 17 | 11 | 5 | 2 |
| 8.8.html | 8071 | 4 | 0 | 60 | 17 | 11 | 5 | 2 |

Effective (rendered) >2vh occurrences: 8.6 = 45, 8.7 = 45, 8.8 = 46
(static markup 28/28/29 plus 17 JS-template occurrences in each).
Latent-but-neutralized occurrences: 8.6 = 16, 8.7 = 16, 8.8 = 18.

## 1. Effective defects — identical pattern in all three files

### D1. `py-20` empty-state placeholders (worst effective defect, 3 per file)

80 px top + 80 px bottom around a single icon + one line of text inside the
output boxes (`#essay-paper`, `#humanizer-output`, `#solver-paper`, which
additionally carry `p-6`). 8.89vh@900 per side (7.41vh@1080), 160 px /
17.8vh@900 of vertical padding per placeholder.

| File | Lines | Context |
|---|---|---|
| 8.6.html | 1474, 1590, 1795 | `div.text-center.italic.py-20` inside papers |
| 8.7.html | 1473, 1589, 1794 | same |
| 8.8.html | 1502, 1630, 1835 | same |

Fix: `py-20` → `py-4` (16 px, 1.78vh@900) or `py-[2vh]`. Note: at viewport
width ≤900 px the media rule at line 746–747 already forces 28 px here;
above 900 px width the full 80 px applies.

### D2. `p-6` panels and output boxes (10 per file)

24 px per side = 2.67vh@900 (2.22vh@1080), 48 px / 5.33vh@900 top+bottom.
These are content-bearing cards, so the breach is the padding ring around
content — a minor but systematic exceedance of the 2vh rule.

| File | Lines |
|---|---|
| 8.6.html | 788 (settings modal), 1452, 1473 (`#essay-paper`), 1569, 1589 (`#humanizer-output`), 1781, 1794 (`#solver-paper`), 1816, 1894, 2009 |
| 8.7.html | 788, 1451, 1472, 1568, 1588, 1780, 1793, 1815, 1893, 2008 |
| 8.8.html | 788, 1480, 1501, 1609, 1629, 1821, 1834, 1856, 1934, 2049 |

Fix: `p-6` → `p-4` (16 px = 1.78vh@900, still compliant at 800 px tall).

### D3. `p-5` panels (6 per file in 8.6/8.7, 7 in 8.8) — borderline

20 px = 2.22vh@900 (1.85vh@1080, compliant on tall viewports only).

| File | Lines |
|---|---|
| 8.6.html | 1290, 1488, 1602, 1805, 1958, 1970 |
| 8.7.html | 1289, 1487, 1601, 1804, 1957, 1969 |
| 8.8.html | 1318, 1516, 1642, 1845, 1998, 2010, 2250 |

Fix: `p-5` → `p-4`.

### D4. JS-generated essay/story paragraph spacing (17 per file)

Template literals in the essay/story generators (not static markup; the raw
class scan double-counts these, hence the separate JS count in the summary).

- `mb-6` on generated paragraphs: 24 px = 2.67vh@900 between every generated
  paragraph. 8.6: 3904–3908, 3926, 3970, 4112, 4147, 4149.
  8.7: 3903–3907, 3925, 3969, 4111, 4146, 4148.
  8.8: 3961–3965, 3983, 4027, 4169, 4204, 4206.
- `pt-6` + `mt-4` on the generated conclusion paragraph: 24 + 16 = 40 px =
  4.44vh@900 of empty space above that paragraph's text (border-t between).
  8.6: 3912–3916. 8.7: 3911–3915. 8.8: 3969–3973.
- `mb-8` on the generated essay/story wrapper div: 32 px = 3.56vh@900.
  8.6: 3924, 4110. 8.7: 3923, 4109. 8.8: 3981, 4167.

Fix: `mb-6` → `mb-4`, `pt-6` → `pt-4`, `mb-8` → `mb-4` in the generator
templates (and the inline `line-height: 1.8` at 8.8:4204/4206 is text
leading, not a margin — no change needed there).

### D5. Section `gap-6` (6 per file) — vertical only when stacked

24 px = 2.67vh@900. At `md:` widths the tab sections are CSS grids, so
`gap-6` is a horizontal column gap (not a vertical margin). Below `md:` the
sections are `flex-col`, stacking panels with 24 px vertical gaps.

| File | Lines |
|---|---|
| 8.6.html | 1037, 1288, 1486, 1600, 1803, 1956 |
| 8.7.html | 1036, 1287, 1485, 1599, 1802, 1955 |
| 8.8.html | 1041, 1316, 1514, 1640, 1843, 1996 |

Fix: `gap-6` → `gap-4 md:gap-6`.

### D6. Footer `mt-10` (1 per file)

40 px = 4.44vh@900 (3.70vh@1080) of empty space above the footer. Because
the preceding section's `mb-16` is neutralized (Section 2), this is the
entire gap between tab content and the footer border.
8.6: 2211. 8.7: 2210. 8.8: 2268. Fix: `mt-10` → `mt-4`.

### D7. Settings-modal internals (1 per file each)

- `mb-5` (20 px = 2.22vh@900) on the modal subtitle: L793 in all three.
- `mt-6` (24 px = 2.67vh@900) on the modal OK-button wrapper: L906 in all
  three (8.6/8.7/8.8). Fix: both → `4` step (`mb-4`/`mt-4`).

### D8. Small-window media rules (all three files, lines 728–749)

Only at viewport width ≤900 px:

- `#essay-paper>div { padding-top/bottom: 28px !important }` (L746–747):
  28 px = 3.11vh@900 per side inside the essay paper.
- `#essay-paper { min-height: 200px !important }` (L743): a 22.2vh@900
  floor under the (possibly empty) essay paper on narrow screens. This one
  is a functional editing-surface floor, but it is empty space while the
  paper is empty. Fix: 28 px → 16 px; consider `min-height: 120px`.

## 2. Latent defects — present in markup, neutralized by `!important` overrides

All line numbers in this section are the same in 8.6/8.7/8.8 for the CSS
(lines 705–725); section lines differ per file as listed.

### L1. `pb-12` + `mb-16` on every tab section

Apparent: 48 px bottom padding + 64 px bottom margin = 112 px =
12.44vh@900 (10.37vh@1080) below every tab — by far the largest apparent
violation. Effective: **0**, because `.tab-content { margin-bottom: 0
!important; padding-bottom: 0 !important }` (L716–717) overrides both
utilities on the sections themselves.

- `pb-12`: 8.6 x6 (1037, 1288, 1486, 1600, 1803, 1956);
  8.7 x6 (1036, 1287, 1485, 1599, 1802, 1955);
  8.8 x7 (1041, 1316, 1514, 1640, 1843, 1996, 2249).
- `mb-16`: 8.6 x5 and 8.7 x5 (same lines minus the game section, which
  lacks `mb-16`); 8.8 x6 (1041, 1316, 1514, 1640, 1843, 2249).

Fix: delete `pb-12`/`mb-16` from the section classes (dead code), or keep
the override and add a comment. Never remove the L716–717 override first.

### L2. `min-h-[500px]` panels (4 per file) and chat `h-[560px]` (1 per file)

Apparent: 500 px = 55.6vh@900 minimum panel height; 560 px = 62.2vh@900
fixed chat-panel height. Effective: **0**, because every one of these
elements is a *direct child* of `section.tab-content` (verified by
ancestor-chain parsing) and `.tab-content>div { height: auto !important;
min-height: 0 !important }` (L721–723) cancels both. The chat panel's
`max-h-[75vh]` cap (8.8:1191) is a separate property and remains a cap only.

- `min-h-[500px]`: 8.6: 1452, 1569, 1781, 1894. 8.7: 1451, 1568, 1780, 1893.
  8.8: 1480, 1609, 1821, 1934.
- `h-[560px] max-h-[75vh]` chat panel: 8.6: 1187. 8.7: 1186. 8.8: 1191.

Fix: delete the dead `min-h-[500px]`/`h-[560px]` classes, or keep them only
with the L721–723 override documented as load-bearing.

### L3. `main` container: `max-w-[1600px] mx-auto p-4 md:p-6`

Apparent side waste if the max-width applied: at 1920 px wide, 160 px per
side (8.3% of width each); at 2560 px, 480 px per side (18.8% each).
Effective: **without the side gaps** — `main { max-width: 100% !important }`
(L710) overrides `max-w-[1600px]`, and `padding-top/bottom: 1rem !important`
(L708–709) overrides the vertical half of `p-4 md:p-6` (16 px = 1.78vh@900,
compliant). The only surviving inset is horizontal padding (16 px, or 24 px
at `md:`), which is not a vertical margin.
Lines: 8.6: 1035. 8.7: 1034. 8.8: 1039 (the file's only `mx-auto`).

Fix: none needed while L708–710 stand. If the override block is ever
removed, replace `max-w-[1600px]` with `max-w-none` (or a viewport-relative
`max-w-[90vw]`) and `md:p-6` vertical padding becomes 2.67vh@900.

## 3. Fixed-height inventory — functional components, not margins

Checked and classified as content-bearing, so not counted as empty-margin
defects. Caps (`max-h-*`) cannot create empty space by themselves.

- Sticky header `h-14 min-h-[3.5rem]` (56 px of functional chrome; inner
  `py-2` = 8 px compliant): 8.8: 914 (8.6/8.7 same line).
- Chat input `max-h-[150px]` contenteditable (8.8: 1304); solver NLP input
  `min-h-[100px]` editor floor (8.6: 1658, 8.7: 1657, 8.8: 1698) — the only
  borderline item here: while empty it reserves 100 px = 11.1vh@900.
  Optional fix: `min-h-[60px]`.
- Output scroll caps: `max-h-[420px]` (x2), `max-h-[360px]`, `max-h-[200px]`,
  `max-h-[180px]` canvas, `max-h-[140px]`, `max-h-[120px]` (x2), `max-h-32`
  (128 px, JS-populated list that collapses when empty).
- `min-h-[60px]` sample-text paragraph (8.8: 1910; 8.6/8.7: 1870/1869).
- Icon/avatar fixed sizes (`h-10`, `h-11`, `h-12`, `h-16` on img/span/label/
  button): content, not margins. `h-full` internals always sit inside a
  sized parent.

## 4. Checked and cleared (no defect)

- **Inline styles:** 34 `style="..."` attributes per file; properties are
  only `width`, `background`, `border`, `box-shadow`, `scrollbar-width`,
  `font-family`, `line-height`. **Zero** inline padding/margin/height
  violations.
- **vh units:** exactly five tokens per file, all `max-height` caps —
  `90vh` settings modal (CSS L772), `60vh` settings list (L795),
  `75vh` chat panel, `85vh` composer panel (8.8: 1318), `80vh` modal
  (8.8: 6914). No `100vh`/`min-h-screen` hero sections exist; these files
  are an app shell (header + main + footer), not hero pages.
- **`space-y-*`:** maximum is `space-y-4` = 16 px (56–57 occurrences),
  compliant at 900 px tall. No `gap-y-*` anywhere.
- **Spacer divs:** none. No `spacer` class, no `&nbsp;`. The 34–38 empty
  elements per file are JS mount points (they collapse or are populated:
  `#chat-attachments`, `#arcade-picker/hud/arena`, `#uploaded-files-list`),
  toggle knobs (`h-5` inside labels), progress fills, and status dots.
- **`<br>` runs:** 15 single `<br>` per file (inside text and the D1
  placeholders) and two `<br><br>` runs (welcome messages; 8.8: 1217, 6538;
  8.6: 1213, 6481; 8.7: 1212, 6480) worth roughly one blank text line
  (~20 px ≈ 2.2vh@900) — borderline, inside a text block, not a margin.
- **`scroll-mt-24`** (96 px, x6/x6/x7 on sections): an anchor-scroll offset
  under the sticky header. It renders no empty margin in normal flow;
  excluded.
- **Other `max-w` elements** are components, not page containers: settings
  modal `max-w-md` (448 px, centered overlay), modal `max-w-2xl` (672 px,
  8.8: 6914), chat bubbles `max-w-[85%]`, canvas cards `max-w-[280px]`
  `aspect-square` (x3), attachment chip `max-w-[220px]`. No page-level side
  gaps besides the neutralized `main` case (L3).
- **CSS blocks other than D8/L1–L3:** `footer { padding: 0.75rem !important }`
  (L766–767, 12 px = 1.33vh, overrides the footer's `py-4`) and the
  `main` rules in L3 are compliant.

## 5. Per-file defect index (effective + latent)

### 8.6.html (6920 lines)

- Effective: D1 `py-20` x3 (1474, 1590, 1795); D2 `p-6` x10 (788, 1452, 1473,
  1569, 1589, 1781, 1794, 1816, 1894, 2009); D3 `p-5` x6 (1290, 1488, 1602,
  1805, 1958, 1970); D4 JS `mb-6` x10, `pt-6` x5, `mb-8` x2 (3904–3926,
  3970, 4110–4149); D5 `gap-6` x6 (1037, 1288, 1486, 1600, 1803, 1956);
  D6 `mt-10` (2211); D7 `mb-5` (793), `mt-6` (906); D8 CSS (743, 746–747).
- Latent: L1 `pb-12` x6 + `mb-16` x5 (1037–1956); L2 `min-h-[500px]` x4
  (1452, 1569, 1781, 1894) + `h-[560px]` (1187); L3 `main` (1035).

### 8.7.html (6919 lines)

- Effective: identical sets with offsets −1 from 8.6 after the first
  difference: D1 (1473, 1589, 1794); D2 `p-6` (788, 1451, 1472, 1568, 1588,
  1780, 1793, 1815, 1893, 2008); D3 `p-5` (1289, 1487, 1601, 1804, 1957,
  1969); D4 JS (3903–3925, 3969, 4109–4148); D5 `gap-6` (1036, 1287, 1485,
  1599, 1802, 1955); D6 `mt-10` (2210); D7 (793, 906); D8 CSS (743, 746–747).
- Latent: L1 `pb-12` x6 + `mb-16` x5 (1036–1955); L2 `min-h-[500px]` x4
  (1451, 1568, 1780, 1893) + `h-[560px]` (1186); L3 `main` (1034).

### 8.8.html (8071 lines)

- Effective: D1 `py-20` x3 (1502, 1630, 1835); D2 `p-6` x10 (788, 1480, 1501,
  1609, 1629, 1821, 1834, 1856, 1934, 2049); D3 `p-5` x7 (1318, 1516, 1642,
  1845, 1998, 2010, 2250 — the extra one is the new `#tab-games` panel);
  D4 JS `mb-6` x10, `pt-6` x5, `mb-8` x2 (3961–3983, 4027, 4167–4206);
  D5 `gap-6` x6 (1041, 1316, 1514, 1640, 1843, 1996); D6 `mt-10` (2268);
  D7 `mb-5` (793), `mt-6` (906); D8 CSS (743, 746–747).
- Latent: L1 `pb-12` x7 (1041, 1316, 1514, 1640, 1843, 1996, 2249) + `mb-16`
  x6 (2249 included, game section 1996 still lacks it); L2 `min-h-[500px]`
  x4 (1480, 1609, 1821, 1934) + `h-[560px]` (1191); L3 `main` (1039).

## 6. Shared files (not loaded by 8.6–8.8 except where noted)

### assets/site.css (1054 lines) — NOT referenced by 8.6/8.7/8.8

82 declaration findings over 2vh@900. Worst offenders (selector, line,
value, vh@900 per side):

| Selector | Line | Declaration | vh@900 |
|---|---|---|---|
| `.site-section` | 12 | `padding: 78px 24px` (top+bottom 156 px) | 8.67 (17.33 total) |
| `.site-section.tight` | 14 | `padding-top: 52px` | 5.78 |
| `.home-hero .hero-inner` | 66–69 | `gap: 48px`; `padding-top: 54px`; `padding-bottom: 70px` | 5.33 / 6.00 / 7.78 |
| `.home-project-stats` | 78–79 | `margin-top: 34px`; `padding-top: 26px` | 3.78 / 2.89 |
| `.hero-visual` | 105 | `min-height: 430px` | 47.78 |
| `.feature-card` | 268 | `padding: 24px 24px 26px` | 2.67–2.89 |
| `.lesson-card > a` | 347 | `padding: 19px 20px 18px` | 2.11 |
| `.workspace-grid` | 469, 472 | `padding: 78px 24px`; `gap: 48px` | 8.67 / 5.33 |
| `.workspace-list` | 488 | `margin-top: 24px` | 2.67 |
| `.timeline-item` | 658 | `gap: 32px` | 3.56 |
| `.cta-band` | 708 | `margin: 0 auto 78px` | 8.67 |
| `.cta-inner` | 716, 725 | `padding: 44px 46px`; `gap: 30px` | 4.89 / 3.33 |
| `.footer-cols` | 742 | `gap: 54px` | 6.00 |
| `.library-hero .hero-inner` | 777 | `padding-top: 38px; padding-bottom: 42px` | 4.22 / 4.67 |
| `.library-shell` | 804 | `padding: 30px 24px 80px` (bottom 80 px) | 8.89 |
| `.library-empty` | 961 | `padding: 64px 24px` | 7.11 |
| `.tinted-band .site-section` | 1053 | `padding-top/bottom: 64px` | 7.11 |

Plus ~20 smaller findings (22–36 px gaps/margins at lines 19–22, 81,
278–289, 644, 763, 784, 821, 839, 912, 983–1035 media variants, 1023–1035).
Container side gaps in the pages that do load this file: `.site-section` /
`.workspace-grid` / `.cta-band` use `max-width: var(--maxw)` (lines 10, 467,
707) with `--maxw: 1240px` defined in `lesson_builder/core.css:69` — that is
340 px per side at 1920 px wide and 660 px per side at 2560 px, on top of
the 78 px vertical padding above. Attribution: `about.html`,
`lessons.html`, `manual.html`, `builder.html` — **not** 8.6/8.7/8.8.

### assets/site.js (338 lines) — NOT referenced by 8.6–8.8; no defects

- L165 badge: `margin-top:.5rem` (8 px), `padding:.2rem .55rem` (3.2 px
  vertical) — compliant.
- L175 "Show more" button: `margin:1rem auto 0` (16 px top = 1.78vh@900) —
  compliant at the reference height.

### ui_patch_loader.js (305 lines) — loaded at line 693 of all three files; no defects

- Injected topbar CSS (L65–70): fixed toggle `top:10px; width/height:30px`,
  reopen pill `padding:6px 16px` — all ≤2vh. The injector returns early on
  `data-chrome-collapse` pages, which includes 8.6–8.8, so even this chrome
  is not injected there.
- L67 `height: 30px` and L68 `padding: 6px 16px` are the only spacing
  declarations in the file; both compliant.
- Caveat: the first block (L18–45) applies arbitrary saved `localStorage`
  CSS verbatim. User-supplied CSS cannot be audited statically and could
  reintroduce >2vh margins at runtime; that is per-user state, not a defect
  in the shipped file.

## 7. Bottom line

- No hero sections, no viewport-height spacers, no inline-style violations,
  and no effective page-container side gaps exist in 8.6/8.7/8.8.
- The real rendered waste is concentrated in three places, identical in all
  three files: the `py-20` empty-state placeholders (D1, 17.8vh@900 of
  padding per placeholder), the generated-essay paragraph spacing (D4), and
  a uniform one-step-too-large card padding scale (`p-6`/`p-5`, D2/D3),
  plus the footer's `mt-10` (D6).
- The scariest-looking numbers (`pb-12`+`mb-16` = 112 px,
  `min-h-[500px]`, `h-[560px]`, `max-w-[1600px]`) are dead code neutralized
  by the `!important` block at lines 705–725 — a maintenance trap, not
  rendered waste. Fix by deleting the dead classes, never by deleting the
  overrides first.
- `assets/site.css` has larger genuine violations (78 px section padding,
  430 px hero-visual floor, 1240 px container) but it does not load in any
  of the three audited files.

*Method note: static parse only. "Effective" means the cascade outcome
(important overrides and direct-child matching verified by DOM nesting),
not a rendered-pixel measurement; no browser was used.*
