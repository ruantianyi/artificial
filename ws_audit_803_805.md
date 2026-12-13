# Workspace audit — wasted vertical space in 8.3.html, 8.4.html, 8.5.html

Static audit only. No browser was run and no HTML file was edited.
Rule audited: **no empty margin greater than 1/50 of viewport height (2vh)**.

## Method (scripted, reproducible)

Files parsed line-by-line with Python (`py -3`, scripts in `$env:TEMP`, deleted after use):

- Every `<style>` block declaration for `padding*`, `margin*`, `height`, `min-height`,
  `max-height`, `gap*`, and any `vh` value.
- Every inline `style="..."` attribute in the whole file (static markup and JS strings).
- Every Tailwind class token in every `class="..."` (static markup and JS template
  strings): vertical spacing (`mt/mb/my/pt/pb/py/p/gap/gap-y/space-y`), horizontal
  spacing (`px/pl/pr/mx/ml/mr`), heights (`h/min-h/max-h`), and `max-w-*`.
- Empty elements (`<div>...</div>` with spacing/height classes), the word `spacer`,
  `<br>` runs, and `&nbsp;`.
- Cascade check: in-file `!important` rules were read in full, because they override
  Tailwind utilities. "Effective" below means after those overrides. "Declared" means
  the class/CSS value before overrides.
- `8.3.html` vs `8.4.html` line diff (scripted).

Not audited: external runtime files (`./compose_data.js`, `./ui_patch_loader.js`,
Tailwind CDN). Runtime-injected CSS from those files could change effective values.

## Reference viewports and the 2vh threshold

| Viewport height | 2vh threshold | Meaning for fixed px values |
|---:|---:|---|
| 900px | 18.0px | 20px = 2.22vh (fails), 24px = 2.67vh (fails) |
| 1080px (primary) | 21.6px | 20px = 1.85vh (passes), 24px = 2.22vh (fails), 32px = 2.96vh |
| 1440px | 28.8px | 24px = 1.67vh (passes), 32px = 2.22vh (fails) |

Primary threshold used for counting: **> 21.6px** (fails at 1080px height).
The 900px sensitivity is reported separately. Tailwind scale: `n × 4px`
(`*-4`=16px, `*-5`=20px, `*-6`=24px, `*-8`=32px, `*-12`=48px, `*-16`=64px, `*-20`=80px).

Key conversions: 24px = 2.22vh@1080 / 2.67vh@900 · 32px = 2.96 / 3.56 ·
48px = 4.44 / 5.33 · 64px = 5.93 / 7.11 · 80px = 7.41 / 8.89 ·
88px = 8.15 / 9.78 · 500px = 46.30 / 55.56 · 560px = 51.85 / 62.22.

## Summary counts (occurrences > 2vh at 1080px)

Categories: **A** = effective empty vertical space (confirmed defect) ·
**B** = effective but inside components/generated text (marginal, 24–32px) ·
**C** = declared >2vh but neutralized by in-file `!important` overrides ·
**D** = checked and intentional/excluded (filled bars, modals, max-height caps).

| File | A patterns / occ | B patterns / occ | C patterns / occ | True spacers | Inline spacing |
|---|---|---|---|---|---|
| 8.3.html | 4 / 6 | 6 / 36 | 5 / 17 | 0 | 0 |
| 8.4.html | 4 / 6 | 6 / 36 | 5 / 17 | 0 | 0 |
| 8.5.html | 5 / 7 | 6 / 34 | 5 / 17 | 0 | 0 |

8.3 and 8.4 are audit-identical: a scripted diff shows only **8 differing lines**,
all version strings (lines 22, 23, 899, 1083, 1120, 4626, 6240, 6363). Same byte
count (485,828), same line count (6,802). Every line number below is the same in both.

File fingerprints (SHA-256, first 16): 8.3 `8e01c317dc588181` ·
8.4 `233ff8d1b4d63df0` · 8.5 `0c19d546f81c56bd` (496,414 bytes, 6,909 lines).

## The overriding CSS block (all three files, same rules)

"Universal Scrolling System" `<style>` block — 8.3/8.4 lines 681–756, 8.5 lines 694–768:

- `body { height:100vh; height:100dvh; overflow:hidden }` (8.3 L683–687, 8.5 L696–700)
- `main { height:0; flex-grow:1; overflow:hidden; padding-top:1.5rem;
  padding-bottom:1.5rem; max-width:100% }` — all `!important`
  (8.3 L689–696, padding L693–694, max-width L695; 8.5 L702–709, padding L706–707, max-width L708)
- `.tab-content { height:100%; margin-bottom:0; padding-bottom:0 }` — `!important`
  (8.3 L698–704; 8.5 L711–717)
- `.tab-content>div { height:100%; min-height:0 }` — `!important`
  (8.3 L707–711; 8.5 L720–724)
- `footer { padding-top:0.75rem; padding-bottom:0.75rem }` — `!important` (12px, compliant)
- `#settings-modal>div { max-height:90vh }` — `!important` (a cap, see D)

No other `padding`/`margin` declaration exists in any `<style>` block in any file
(verified by grep of the style regions; the first style block, 8.3 L323–675, has none).

---

## 8.3.html (and 8.4.html — identical lines)

### A — Effective defects (>2vh empty vertical space, confirmed)

| ID | Lines | Declaration | Effective | vh impact | Suggested fix |
|---|---|---|---|---|---|
| A1 | CSS L693 (`main` rule) | `padding-top:1.5rem !important` = 24px above first tab content | 24px (overrides `p-4`; nothing higher in cascade) | 2.22vh@1080, 2.67vh@900 | `padding-top:0.75rem` (12px = 1.11vh@1080) |
| A2 | CSS L694 (`main` rule) | `padding-bottom:1.5rem !important` = 24px below last tab content | 24px | 2.22vh@1080, 2.67vh@900 | `padding-bottom:0.75rem` |
| A3 | L2130 (`<footer class="mt-16 ...">`, footer tag L2129) | `margin-top:4rem` = 64px; no override on footer margin | 64px. Stacks with A2: empty band between tab content and footer = 24+64 = **88px** | 5.93vh alone; **8.15vh@1080 / 9.78vh@900 stacked** | Remove `mt-16` (use `mt-0`/`mt-2`); with A2 fix, band = 12+8 = 20px (compliant) |
| A4 | L1393 (#essay-paper), L1509 (#humanizer-output), L1714 (#solver-paper) | `py-20` = 80px top + 80px bottom inside each output paper, around the icon+hint placeholder text | 160px total padding; paper itself `flex-grow` with `max-height:none !important` (CSS L726–732), so padding adds guaranteed dead zone around the hint | 7.41vh@1080 **per side**, 14.81vh both sides | `py-4` (16px = 1.48vh@1080) or `py-3`; center hint with flex instead of padding |

Notes on A3: the footer `py-4` (16px) is itself overridden to 12px top/bottom by CSS
L741–742 — that 12px is inside the footer's own background, not empty margin, compliant.

### B — Effective but marginal/component-internal (24–32px each)

| ID | Lines | Declaration | Effective | vh impact | Suggested fix |
|---|---|---|---|---|---|
| B1 | L1003, L1207, L1405, L1519, L1722, L1875 (the six `<section class="tab-content ... gap-6 ...">`) | `gap-6` = 24px grid/flex gap | 24px between columns on desktop (horizontal); 24px **vertical** when stacked (mobile `flex-col`) | 2.22vh@1080 / 2.67vh@900 (vertical case only) | `gap-4` (16px) if strict compliance at all heights is required |
| B2 | L763, 1371, 1392, 1488, 1508, 1700, 1713, 1735, 1813, 1928 (`p-6` on cards/papers/modal) | `p-6` = 24px all sides inside bordered cards | 24px top+bottom inner padding around real content | 2.22vh@1080 / 2.67vh@900 per side | Optional: `p-4`/`px-6 py-4`; internal padding, lowest priority |
| B3 | JS L3786–3790, 3808, 3852, 3994, 4029, 4031 (`mb-6` in generated lesson/article paragraphs) | `margin-bottom` 24px between text blocks | 24px inside scrollable reading panes | 2.22vh@1080 / 2.67vh@900 | Optional: `mb-4` |
| B4 | L1047 (`mt-6 pt-6`, static divider block) + JS L3794–3798 (`pt-6` section heads) | 24px margin/padding-top | 24px (L1047: `mt-6`+`pt-6` stack = 48px at a `border-t` divider) | 2.22vh each; 4.44vh stacked at L1047 | `mt-4 pt-4` at L1047; `pt-4` in JS |
| B5 | JS L3806, L3992 (`mb-8` essay wrappers) | 32px below generated essay block | 32px | 2.96vh@1080 / 3.56vh@900 | `mb-4` |
| B6 | L881, L1047 (`mt-6`, static) | 24px margin-top | 24px | 2.22vh@1080 / 2.67vh@900 | `mt-4` |

Partial: main `md:p-8` (L1001, 32px) — vertical part overridden by A1/A2 `!important`;
horizontal 32px per side at ≥768px remains (horizontal, not counted in the vh rule).

### C — Declared >2vh but neutralized by `!important` (dead declarations, latent risk)

| ID | Lines | Declared | Neutralized by | Declared impact if override removed |
|---|---|---|---|---|
| C1 | Sections L1003, 1206, 1404, 1518, 1721 (`mb-16` = 64px) | `margin-bottom:4rem` | CSS L701 `.tab-content{margin-bottom:0 !important}` → effective 0 | 5.93vh@1080 |
| C2 | Sections L1003, 1207, 1405, 1519, 1722, 1875 (`pb-12` = 48px) | `padding-bottom:3rem` | CSS L702 `.tab-content{padding-bottom:0 !important}` → effective 0 | 4.44vh@1080 |
| C3 | `min-h-[500px]` cards L1371, 1488, 1700, 1813 (direct `div` children of sections) | `min-height:500px` | CSS L708–709 `.tab-content>div{height:100%;min-height:0 !important}` → effective min-height 0 | 46.30vh@1080 minimum card height |
| C4 | L1099 chat panel (`h-[560px]`, direct `div` child of #tab-chat) | `height:560px` | CSS L708 `height:100% !important` → effective height = section height | 51.85vh@1080 fixed panel |
| C5 | L1001 main `max-w-7xl` (1280px) + `mx-auto` | centered 1280px column | CSS L695 `main{max-width:100% !important}` → effective full width, side gap 0 | @1920px wide: 320px/side (16.7% per side); @2560px: 640px/side (25%) |

Fix for C1–C5: delete the dead utilities, or delete the `!important` overrides and
accept the declared sizes. Keeping both is a trap: removing the CSS block later
silently creates 48–64px section gaps and a 500px/560px fixed sizing regime.
Note C1+C2 declared stack = 112px = 10.37vh@1080 if both revived.

### D — Checked, not defects (8.3/8.4)

- **Body app-shell sizing:** `body` class `min-h-screen` (L758) + CSS `height:100vh/100dvh`
  (L684–685) + `main{height:0;flex-grow:1}` (L690–691). This is a full-viewport app
  shell with internal scrolling, not a hero section: tab panels are `height:100%`
  and fill it. No empty hero band is created by these declarations.
- **Header bar:** L888–889 `h-14 min-h-[3.5rem]` (56px = 5.19vh@1080) with `py-2`,
  filled by nav buttons (`h-8`–`h-11`, 32–44px). Filled fixed bar, not empty margin.
- **`max-h-[...vh]` caps create no empty space** (element shrinks to content):
  `max-h-[60vh]` list L770, `max-h-[85vh]` essay sidebar L1209,
  `max-h-[80vh]` search modal L6739, CSS `#settings-modal>div{max-height:90vh}` L747
  (modal backdrop leaves 5vh top/bottom when content fills the cap — intentional modal centering).
- **Modals (intentional huge side gaps):** `max-w-md` 448px key dialog L763 —
  @1920px wide that is 736px per side; `max-w-2xl` 672px search modal L6739 —
  624px per side @1920px / 944px @2560px. Dialogs, excluded from the defect count.
- **Chat bubbles** `max-w-[85%]` L1113, 5108, 5155, 6358 — 15% slack by design;
  **game board** `max-w-[280px]` L1899, 1905, 1914 and tool chip `max-w-[220px]` L2655 —
  fixed-size components, excluded.
- **`scroll-mt-24`** (96px) on all six sections — scroll offset only, never rendered
  as empty space in this `overflow:hidden` shell. Excluded.
- **Spacer divs: none.** 30 empty-element candidates were found and all are functional:
  9 progress/bar fills (`h-full` + inline `width:%`, e.g. L845, 2003–2071), 5 toggle
  knobs (`w-9 h-5`, L866–1468), 5 status dots (`w-1.5/w-2.5 h-*`), contenteditable
  inputs (L1182, 1575), JS-filled containers (L1176, 1747, 1884–1886), one JS swatch
  (L2690). `#solver-preview` (L1583) is `empty:hidden` → 0px when empty. The word
  "spacer" occurs 0 times.
- **Inline styles: clean.** 35 `style="..."` attributes; properties are only
  `background` (17), `width` (10, progress %), `border` (6), `box-shadow` (2),
  `border-color` (2), `line-height` (2), scrollbar/font (3). Zero padding/margin/height.
- **`space-y-*`:** maximum is `space-y-4` = 16px (1.48vh@1080, compliant); no `gap-y`
  anywhere; no arbitrary `mt-[...]`/`py-[...]` values anywhere.
- **Line-break spacers:** `<br>` ×15 total, only 2 `<br><br>` runs (welcome text,
  e.g. L1121) — one blank text line inside a paragraph, not a margin. `&nbsp;` ×0.
- **Other fixed heights** (`h-8`…`h-16` buttons/icons/avatars, `max-h-[120px]`…`max-h-[420px]`
  scroll caps, `min-h-[60px]`/`min-h-[100px]` text areas at L1577, 1789): filled
  controls or caps, not empty space. Note `max-h-[420px]`/`[360px]` on the output
  papers (L1392, 1508, 1713) are also overridden to `none` by CSS L730 for
  `#essay-paper/#humanizer-output/#solver-paper`.
- **900px-height sensitivity:** at a 900px-tall viewport (2vh = 18px), 7 more
  occurrences cross the line: `p-5` ×6 and `mb-5` ×1 (20px = 2.22vh@900, but
  1.85vh@1080 compliant). Everything in A also fails harder at 900px (see impacts).

---

## 8.5.html (6,909 lines — same defects, shifted lines, plus one new effective defect)

CSS block lines shift by +13 (8.5 L694–768): `body` 100vh/100dvh L697–698,
`main` padding-top L706 / padding-bottom L707 / `max-width:100%` L708,
`.tab-content` margin-bottom:0 L714 / padding-bottom:0 L715,
`.tab-content>div` L720–724, footer 0.75rem L754–755, settings `max-height:90vh` L760.
All A/B/C rules below are the same declarations as 8.3/8.4 unless noted.

### A — Effective defects

| ID | Lines (8.5) | Declaration | Effective | vh impact | Suggested fix |
|---|---|---|---|---|---|
| A1 | CSS L706 | `main{padding-top:1.5rem !important}` = 24px | 24px | 2.22vh@1080, 2.67vh@900 | `0.75rem` |
| A2 | CSS L707 | `main{padding-bottom:1.5rem !important}` = 24px | 24px | 2.22vh@1080, 2.67vh@900 | `0.75rem` |
| A3 | L2200 (`<footer class="mt-16 ...">`, tag L2199) | 64px margin-top, stacks with A2 = **88px** band above footer | 88px | **8.15vh@1080 / 9.78vh@900** | Drop `mt-16` → `mt-0`/`mt-2` |
| A4 | L1463 (#essay-paper), L1579 (#humanizer-output), L1784 (#solver-paper) | `py-20` = 80px per side around placeholder hint | 160px total | 7.41vh@1080 per side | `py-4`, center with flex |
| A5 (new in 8.5) | L1027–1028 `<aside id="chat-sidebar" class="... md:h-[560px] ...">`, direct child of `#tab-chat` (L1025) | `height:560px` at ≥768px | **Effective** — the override `.tab-content>div{height:100% !important}` (L720) does not match an `<aside>`, and the only other `#chat-sidebar` CSS is `display:none` when collapsed (L415). Fixed 560px in a grid cell whose row is section-height: on tall viewports the cell below the aside is empty backdrop (≈ vh − 217px − 560px ≈ 300px at 1080px height) | Panel itself 51.85vh@1080; conditional empty slack ≈ up to ~28vh@1080 when viewport is tall | `md:h-full` (and keep `md:overflow-y-auto`), or change element to `<div>` so the existing override applies |

### B — Effective but marginal/component-internal

| ID | Lines (8.5) | Declaration | vh impact |
|---|---|---|---|
| B1 | L1025, 1277, 1475, 1589, 1792, 1945 (`gap-6` on six sections) | 24px; vertical only when stacked | 2.22vh@1080 / 2.67vh@900 |
| B2 | `p-6` L776, 1441, 1462, 1558, 1578, 1770, 1783, 1805, 1883, 1998 | 24px card/paper inner padding | 2.22 / 2.67 per side |
| B3 | JS `mb-6` L3893–3897, 3915, 3959, 4101, 4136, 4138 | 24px between generated paragraphs | 2.22 / 2.67 |
| B4 | JS `pt-6` L3901–3905 only (no static `pt-6` in 8.5; the 8.3 L1047 block is gone) | 24px | 2.22 / 2.67 |
| B5 | JS `mb-8` L3913, 4099 | 32px | 2.96 / 3.56 |
| B6 | `mt-6` L894 only (one static occurrence; 8.3 had two) | 24px | 2.22 / 2.67 |

Fixes as in 8.3 B1–B6. Partial: main `md:p-8` L1023 — vertical overridden, horizontal 32px/side remains.

### C — Declared but neutralized (same as 8.3, 8.5 lines)

| ID | Lines (8.5) | Declared | Neutralized by |
|---|---|---|---|
| C1 | `mb-16` sections L1025, 1276, 1474, 1588, 1791 | 64px | CSS L714 `margin-bottom:0 !important` |
| C2 | `pb-12` sections L1025, 1277, 1475, 1589, 1792, 1945 | 48px | CSS L715 `padding-bottom:0 !important` |
| C3 | `min-h-[500px]` divs L1441, 1558, 1770, 1883 | 500px min | CSS L721–722 `.tab-content>div{min-height:0 !important}` |
| C4 | `h-[560px]` chat panel div L1176 (direct child of #tab-chat) | 560px | CSS L721 `height:100% !important`. (The aside at L1028 is A5, not C4, because it is not a `div`.) |
| C5 | main `max-w-7xl` L1023 | 1280px column, 320px/side @1920px declared | CSS L708 `max-width:100% !important` → effective 0 |

### D — Checked, not defects (8.5 differences from 8.3)

- Body `min-h-screen` L771 + CSS 100vh/100dvh L697–698: app shell, same as 8.3.
- Header `h-14 min-h-[3.5rem]` L901–902 (tag L901): filled bar, same as 8.3.
- `max-h-[60vh]` L783, `max-h-[85vh]` L1279, `max-h-[80vh]` modal L6846,
  settings cap 90vh L760: caps, create no empty space.
- Modals: `max-w-md` L776 (736px/side @1920px), `max-w-2xl` L6846 (624px/side @1920px) — intentional.
- Bubbles `max-w-[85%]` L1194, 5215, 5262, 6465; boards `max-w-[280px]` L1969, 1975, 1984;
  chip `max-w-[220px]` L2725 — intentional components.
- `scroll-mt-24` ×6 (L1025–1945), `space-y-*` max `space-y-4` (16px), no `gap-y`,
  no arbitrary vertical spacing, inline styles 35 attrs with 0 spacing/height props,
  `<br>` ×15 / `<br><br>` ×2, `&nbsp;` ×0, word "spacer" ×0, true spacer divs 0
  (same 30 functional empty elements, shifted lines).
- Extra 8.5 caps with no empty-space effect: `max-h-[180px]` L1077, `max-h-[200px]` L1169.
- 900px sensitivity identical to 8.3: `p-5` ×6 + `mb-5` ×1 at 20px.

---

## Horizontal waste summary

The only page-level horizontal constraint is main `max-w-7xl` (1280px), declared at
8.3 L1001 / 8.5 L1023. Declared side gaps: 43px/side @1366px wide, 80px @1440px,
320px @1920px, 640px @2560px, 1080px @3440px. **Effective side gap is 0** in all
three files because CSS `main{max-width:100% !important}` (8.3 L695, 8.5 L708)
overrides it. Remaining effective horizontal spacing: `md:p-8` 32px/side inside
main, `md:px-8` 32px/side in header/footer — ordinary padding, not the vh rule.
Modal widths (448px, 672px) leave large side gaps by design (see D).

## Fix priority (applies to 8.3, 8.4, 8.5 unless noted)

1. **A3+A2 bottom band (88px = 8.15vh@1080):** footer `mt-16` → `mt-0`/`mt-2`;
   main `padding-bottom:1.5rem` → `0.75rem`. Band becomes 20px (1.85vh@1080, compliant).
2. **A4 `py-20` placeholders (80px/side):** → `py-4` and center hint with flex.
3. **A1 main top padding 24px:** → `0.75rem` (12px).
4. **8.5 only, A5:** `#chat-sidebar md:h-[560px]` → `md:h-full`.
5. **B-series (optional, strict reading):** `gap-6`→`gap-4`, card `p-6`→`p-4`,
   generated-text `mb-6/pt-6/mb-8`→`*-4`. These are inside components, not page margins.
6. **C-series cleanup:** delete dead `mb-16`, `pb-12`, `min-h-[500px]`, `h-[560px]`,
   `max-w-7xl` utilities (or the `!important` rules that cancel them) so the declared
   and effective layouts cannot silently diverge.

## Verification

All counts above were produced by executing the parser scripts (Python 3.9 via
`py -3`): token counts, style/inline declaration extraction, empty-element scan,
vh conversions, the 8.3↔8.4 diff (8 lines), and scroll/space token inventories.
Cascade claims were verified by reading the full overriding `<style>` block in
8.3 (L681–756) and 8.5 (L694–768) and by grepping `#chat-sidebar` rules in 8.5.
HTML files were not modified (hashes in Summary; re-verified after writing this report).
Scratch scripts/JSON in `$env:TEMP` were deleted after use.
Static limit: effective values assume the in-file CSS cascade only; the external
Tailwind CDN and `./ui_patch_loader.js` were not executed.


