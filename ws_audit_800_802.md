# Wasted-space audit — 8.0.html, 8.1.html, 8.2.html (static, ws_audit_800_802)

Static audit only (no browser, no rendering). Rule under test: **no empty vertical margin greater than 1/50 of viewport height (2vh)**. Every finding below is a *declared* CSS/inline/Tailwind value converted arithmetically; actual rendered emptiness additionally depends on content height and flex/grid stretch, which static parsing cannot see. HTML files were not modified.

## Method and conversions (scripted measurements)

- Sources parsed per file: all `<style>` blocks (selector + declarations, `@media` nesting handled), all `style="…"` attributes, and all Tailwind utility tokens in `class="…"` attributes — including class strings inside `<script>` template literals, marked “script string”.
- Reference viewport heights: **1080px primary** (1vh = 10.8px, 2vh = 21.6px) and **800px sensitivity** (1vh = 8px, 2vh = 16px). A px value *p* is *p*/10.8 vh at 1080 and *p*/8 vh at 800. Values in `vh/svh/dvh/lvh` compare directly. `rem` = ×16px, `em` = ×16px assumed base, Tailwind spacing scale = ×4px (`p-6` = 24px).
- Horizontal reference widths: **1920px primary**, 2560px secondary. Side gap per side = (viewport width − container width)/2. “Huge” container gaps flagged from 160px/side at 1920 (container ≤1600px) upward; every `max-w` finding lists its exact gaps so the reader can re-threshold. Gaps are computed against full viewport width for every cap; caps on elements that are not page containers (modals, cards, bubbles — no `main`/`section` tag and no `w-full`+`mx-auto` pair) are downgraded to Low with a conditional fix.
- Categories: **V1** vertical padding/margin/row-gap >2vh (per side; `p/py/m/my` affect both sides) · **V2** vh-unit vertical values >2vh below hero size · **V3** fixed/min heights ≥48px (class/inline) or >2vh (stylesheet) that force empty area · **V4** viewport heroes/app shells (≥50vh, `h-screen`, `min-h-screen`) · **V5** max-width/fixed-width centered containers · **V6** spacers (`<br>` runs, `&nbsp;` runs, empty elements whose own vertical size exceeds 2vh) · **V7** same-element margin+padding stacked over 2vh although each part alone passes.
- Not defects (counted in “Checked, not defects”): `max-height`/`max-h-*` caps (they limit, never force, height), negative margins, `auto` margins, horizontal-only utilities (`px-*, mx-*, gap-x-*`), `scroll-mt-*`, relative heights (`h-full`, fractions, `%`), and class heights of 22–47px on controls/icons (`h-8`…`h-11` band).
- Cascade: stylesheet `!important` rules are collected; class/inline findings on matching tag/class/id are marked **overridden** (latent — they reappear if the `!important` rule is removed). Overrides are matched on simple selectors only (tag, `.class`, `#id`).
- `<br>` estimate: one blank line ≈ 1.5em ≈ 24px at a 16px base = 2.22vh@1080. Percentage vertical padding/margin, `var()`, `calc()`, `clamp()` and similar unresolvable values are listed under “Unresolved” instead of being guessed.
- Suggested ceiling used in fixes: ≤1rem (16px) per side passes the 2vh rule at both reference heights (1.48vh@1080, 2.00vh@800). At 1080-only, ≤21.6px also passes — values in (16px, 21.6px] are listed as borderline, not defects.

## Summary counts

| File | Lines | V1 eff./overr. | V2 eff./overr. | V3 eff./overr. | V4 eff./overr. | V5 eff./overr. | V6 eff./overr. | V7 eff./overr. | Total defects | Max vh@1080 | Borderline | Unresolved |
|---|---:|---|---|---|---|---|---|---:|---:|---:|---:|
| 8.0.html | 5712 | 41/12 | 0/0 | 8/0 | 4/0 | 9/1 | 2/0 | 14/0 | 91 | 100.0vh | 6 | 0 |
| 8.1.html | 6260 | 41/12 | 0/0 | 8/0 | 4/0 | 9/1 | 2/0 | 14/0 | 91 | 100.0vh | 7 | 0 |
| 8.2.html | 6801 | 42/12 | 0/0 | 12/0 | 4/0 | 10/1 | 2/0 | 14/0 | 97 | 100.0vh | 7 | 0 |
| **All** | | | | | | | | | **279** | | | |

Cross-check: 18 raw `vh` tokens across the three files; every token is accounted for as structured (V2/V4/cap/borderline/unresolved) or listed as leftover under its file. Effective = currently wins the cascade; overridden = neutralised today by a stylesheet `!important` rule (still listed, fix before removing that rule).

## 8.0.html — 91 defects (78 effective, 13 overridden), max 100.00vh@1080

### V1 — Vertical padding / margin / row-gap > 2vh — 53 (41 effective, 12 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 343 | css main | `padding-top: 1.5rem` | 24.0px | 2.22vh | Medium | effective | L343 padding-top: 1.5rem !important; | Cap vertical padding-top at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 344 | css main | `padding-bottom: 1.5rem` | 24.0px | 2.22vh | Medium | effective | L344 padding-bottom: 1.5rem !important; | Cap vertical padding-bottom at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 413 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L413 <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full m | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 470 | class <div> | `mt-6` | 24.0px | 2.22vh | Medium | effective | L470 <div class="mt-6"> | Cap vertical mt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 584 | class <main> | `md:p-8` | 32.0px | 2.96vh per side (×2 both sides = 5.93vh) | Medium | overridden by main (style block L343, !important) | L584 <main class="flex-grow p-4 md:p-8 max-w-7xl w-full mx-auto flex flex-col justify-center"> | Cap vertical p-8 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 586 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L586 <section id="tab-chat" class="tab-content active-tab w-full flex flex-col md:grid md:grid-cols-4 gap-6 fl | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 586 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L351, !important) | L586 <section id="tab-chat" class="tab-content active-tab w-full flex flex-col md:grid md:grid-cols-4 gap-6 fl | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 586 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L352, !important) | L586 <section id="tab-chat" class="tab-content active-tab w-full flex flex-col md:grid md:grid-cols-4 gap-6 fl | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 630 | class <div> | `mt-6` | 24.0px | 2.22vh | Medium | effective | L630 <div class="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80"> | Cap vertical mt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 630 | class <div> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L630 <div class="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80"> | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 783 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L783 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-16 | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 783 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L351, !important) | L783 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-16 | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 783 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L352, !important) | L783 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-16 | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 947 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L947 class="md:col-span-8 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border borde | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 968 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L968 class="flex-grow overflow-y-auto max-h-[420px] bg-white/60 dark:bg-slate-950/60 border border-slate-200 d | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 969 | class <div> | `py-20` | 80.0px | 7.41vh per side (×2 both sides = 14.81vh) | High | effective | L969 <div class="text-center italic text-slate-700 dark:text-slate-200 py-20"> | Cap vertical py-20 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 981 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L981 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-16 | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 981 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L351, !important) | L981 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-16 | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 981 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L352, !important) | L981 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-16 | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1035 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1035 class="md:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1055 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1055 class="flex-grow overflow-y-auto max-h-[360px] bg-white/60 dark:bg-slate-950/60 border border-slate-200 | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1056 | class <div> | `py-20` | 80.0px | 7.41vh per side (×2 both sides = 14.81vh) | High | effective | L1056 <div class="text-center italic text-slate-700 dark:text-slate-200 py-20"> | Cap vertical py-20 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1066 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1066 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1066 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L351, !important) | L1066 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1066 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L352, !important) | L1066 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1247 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1247 class="md:col-span-8 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1260 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1260 class="flex-grow overflow-y-auto max-h-[420px] bg-white/60 dark:bg-slate-950/60 border border-slate-200 | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1261 | class <div> | `py-20` | 80.0px | 7.41vh per side (×2 both sides = 14.81vh) | High | effective | L1261 <div class="text-center italic text-slate-700 dark:text-slate-200 py-20"><i | Cap vertical py-20 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1269 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1269 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1269 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L351, !important) | L1269 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1269 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L352, !important) | L1269 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1282 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1282 class="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 bg-white | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1360 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1360 class="lg:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1422 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1422 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow animate-fade-in s | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1422 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L352, !important) | L1422 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow animate-fade-in s | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1463 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1463 class="lg:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2912 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L2912 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2913 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L2913 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2914 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L2914 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2915 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L2915 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2916 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L2916 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2920 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L2920 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2921 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L2921 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2922 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L2922 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2923 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L2923 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2924 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L2924 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2927 | class (script string) <div> | `mb-8` | 32.0px | 2.96vh | Medium | effective | L2927 let essayHTML = `<div class="mb-8">`; | Cap vertical mb-8 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2929 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L2929 essayHTML += `<p class="text-indigo-600 dark:text-indigo-400 font-mono text-sm tracking-wider uppercase | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2972 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L2972 paragraphsHTML += `<p class="text-slate-900 dark:text-slate-300 mb-6 leading-relaxed text-md">${paragrap | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3112 | class (script string) <div> | `mb-8` | 32.0px | 2.96vh | Medium | effective | L3112 let storyHTML = `<div class="mb-8">`; | Cap vertical mb-8 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3114 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3114 storyHTML += `<p class="text-indigo-600 dark:text-indigo-400 font-mono text-xs tracking-wider uppercase | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3149 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3149 paragraphsHTML += `<p class="text-slate-700 dark:text-slate-300 mb-6 first-letter:text-7xl first-letter: | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3151 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3151 paragraphsHTML += `<p class="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed text-lg" style="lin | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |

### V2 — vh-unit vertical sizing or gaps > 2vh (below hero class) — 0 (0 effective, 0 overridden)

_None._

### V3 — Fixed / minimum heights (px/rem) forcing empty area — 8 (8 effective, 0 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 478 | class <header> | `h-14` | 56.0px | 5.19vh | High | effective | L478 class="border-b border-indigo-900/10 dark:border-indigo-900/40 bg-white/80 dark:bg-slate-950/80 backdrop- | 56.0px (5.19vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 478 | class <header> | `min-h-[3.5rem]` | 56.0px | 5.19vh | High | effective | L478 class="border-b border-indigo-900/10 dark:border-indigo-900/40 bg-white/80 dark:bg-slate-950/80 backdrop- | 56.0px (5.19vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 947 | class <div> | `min-h-[500px]` | 500.0px | 46.30vh | Critical | effective | L947 class="md:col-span-8 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border borde | 500.0px (46.30vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1035 | class <div> | `min-h-[500px]` | 500.0px | 46.30vh | Critical | effective | L1035 class="md:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | 500.0px (46.30vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1124 | class <div> | `min-h-[100px]` | 100.0px | 9.26vh | High | effective | L1124 class="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 | 100.0px (9.26vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1247 | class <div> | `min-h-[500px]` | 500.0px | 46.30vh | Critical | effective | L1247 class="md:col-span-8 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | 500.0px (46.30vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1336 | class <p> | `min-h-[60px]` | 60.0px | 5.56vh | High | effective | L1336 class="text-[13px] text-slate-900 dark:text-slate-300 italic mt-3 leading-relaxed max-h-[120px] overflow | 60.0px (5.56vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1360 | class <div> | `min-h-[500px]` | 500.0px | 46.30vh | Critical | effective | L1360 class="lg:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | 500.0px (46.30vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |

### V4 — Viewport-height heroes / app shells (≥50vh, screen) — 4 (4 effective, 0 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 334 | css body | `height: 100vh` | 1080.0px | 100.00vh | High | effective | L334 height: 100vh !important; | Viewport-height shell (100vh): keep only if flex children provably fill it (internal scroll areas do); otherwise `height:auto`. Remove redundant paired `min-h-screen`/`h-screen`. |
| 335 | css body | `height: 100dvh` | 1080.0px | 100.00vh | High | effective | L335 height: 100dvh !important; | Viewport-height shell (100dvh): keep only if flex children provably fill it (internal scroll areas do); otherwise `height:auto`. Remove redundant paired `min-h-screen`/`h-screen`. |
| 408 | class <body> | `min-h-screen` | 1080.0px | 100.00vh | High | effective | L408 <body class="min-h-screen text-slate-800 dark:text-slate-100 flex flex-col selection:bg-indigo-500/30 sel | Viewport-height shell (min-h-screen): keep only if flex children provably fill it (internal scroll areas do); otherwise `height:auto`. Remove redundant paired `min-h-screen`/`h-screen`. |
| 682 | class <div> | `h-[560px]` | 560.0px | 51.85vh | High | effective | L682 class="md:col-span-3 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border borde | Fixed height 560.0px (51.85vh@1080) at ≥50vh → size by content (`height:auto`) or `aspect-ratio` with `max-height:100%`; a fixed ≥50vh panel shows blank area whenever its content is short. |

### V5 — Max-width containers: side gaps at wide widths — 10 (9 effective, 1 overridden)

| Line | Source / selector | Declaration | Container | Gap/side @1920 | Gap/side @2560 | Sev. | Status | Context | Fix |
|---:|---|---|---:|---:|---:|---|---|---|---|
| 413 | class <div> | `max-w-md` | 448.0px | 736.0px (38.33%) | 1056.0px | Low | effective | L413 <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full m | Widen container (leaves 736.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 584 | class <main> | `max-w-7xl` | 1280.0px | 320.0px (16.67%) | 640.0px | High | overridden by main (style block L345, !important) | L584 <main class="flex-grow p-4 md:p-8 max-w-7xl w-full mx-auto flex flex-col justify-center"> | Widen container (leaves 320.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. |
| 696 | class <div> | `max-w-[85%]` | 1632.0px | 144.0px (7.50%) | 464.0px | Low | effective | L696 <div class="flex gap-3 max-w-[85%]"> | Widen container (leaves 144.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 1434 | class <div> | `max-w-[280px]` | 280.0px | 820.0px (42.71%) | 1140.0px | Low | effective | L1434 class="relative bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl o | Widen container (leaves 820.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 1440 | class <div> | `max-w-[280px]` | 280.0px | 820.0px (42.71%) | 1140.0px | Low | effective | L1440 <div class="grid grid-cols-2 gap-2 w-full max-w-[280px] mt-4"> | Widen container (leaves 820.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 1449 | class <div> | `max-w-[280px]` | 280.0px | 820.0px (42.71%) | 1140.0px | Low | effective | L1449 class="w-full max-w-[280px] mt-4 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items- | Widen container (leaves 820.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 4090 | class (script string) <div> | `max-w-[85%]` | 1632.0px | 144.0px (7.50%) | 464.0px | Low | effective | L4090 <div class="flex gap-3 max-w-[85%] ml-auto justify-end"> | Widen container (leaves 144.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 4137 | class (script string) <div> | `max-w-[85%]` | 1632.0px | 144.0px (7.50%) | 464.0px | Low | effective | L4137 <div class="flex gap-3 max-w-[85%] animate-fade-in"> | Widen container (leaves 144.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 5294 | class (script string) <div> | `max-w-[85%]` | 1632.0px | 144.0px (7.50%) | 464.0px | Low | effective | L5294 <div class="flex gap-3 max-w-[85%]"> | Widen container (leaves 144.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 5675 | class <div> | `max-w-2xl` | 672.0px | 624.0px (32.50%) | 944.0px | Low | effective | L5675 class="bg-white shadow-sm dark:shadow-none dark:bg-slate-900 border border-slate-300 dark:border-slate-7 | Widen container (leaves 624.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |

### V6 — Spacer / empty elements — 2 (2 effective, 0 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 704 | markup | `<br> ×2 on one line` | 24.0px | 2.22vh | Medium | effective | L704 Nexus</strong> — a fast, honest study workspace. 🚀<br><br>Powered by an | Delete the spacer; put ≤2vh (≤21.6px@1080, ≤16px@800) on the following block instead. |
| 5299 | markup (script string) | `<br> ×2 on one line` | 24.0px | 2.22vh | Medium | effective | L5299 Welcome to <strong class="text-indigo-600 dark:text-indigo-300">Anthocyan AI 8.0 Nexus</strong> — this i | Delete the spacer; put ≤2vh (≤21.6px@1080, ≤16px@800) on the following block instead. |

### V7 — Stacked same-element spacing summing > 2vh — 14 (14 effective, 0 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 949 | class <div> | `bottom: mb-… (+16.0px) stacked on pb-… (+12.0px)` | 28.0px | 2.59vh | Medium | effective | L949 class="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 da | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1027 | class <div> | `top: mt-… (+16.0px) stacked on pt-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1027 <div class="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 mt-4"> | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1037 | class <div> | `bottom: mb-… (+16.0px) stacked on pb-… (+12.0px)` | 28.0px | 2.59vh | Medium | effective | L1037 class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4"> | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1249 | class <div> | `bottom: mb-… (+16.0px) stacked on pb-… (+12.0px)` | 28.0px | 2.59vh | Medium | effective | L1249 class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4"> | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1308 | class <div> | `top: mt-… (+16.0px) stacked on pt-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1308 <div class="border-t border-slate-200/80 dark:border-slate-800/80 pt-4 mt-4 space-y-3"> | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1323 | class <div> | `top: mt-… (+16.0px) stacked on p-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1323 class="mt-4 p-4 bg-white/80 dark:bg-slate-950/80 border border-slate-200/60 dark:border-slate-800/60 rou | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1343 | class <div> | `top: mt-… (+16.0px) stacked on p-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1343 class="mt-4 p-4 bg-white/80 dark:bg-slate-950/80 border border-slate-200/60 dark:border-slate-800/60 rou | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1356 | class <button> | `top: mt-… (+16.0px) stacked on py-… (+8.0px)` | 24.0px | 2.22vh | Medium | effective | L1356 class="w-full mt-4 py-2 border border-slate-200 dark:border-slate-800 hover:border-slate-700 bg-slate-50 | Collapse stacked 24.0px (2.22vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1371 | class <div> | `bottom: my-… (+12.0px) stacked on p-… (+16.0px)` | 28.0px | 2.59vh | Medium | effective | L1371 class="relative bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-4 rounded- | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1371 | class <div> | `top: my-… (+12.0px) stacked on p-… (+16.0px)` | 28.0px | 2.59vh | Medium | effective | L1371 class="relative bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-4 rounded- | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1449 | class <div> | `top: mt-… (+16.0px) stacked on p-… (+12.0px)` | 28.0px | 2.59vh | Medium | effective | L1449 class="w-full max-w-[280px] mt-4 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items- | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1524 | class <div> | `top: mt-… (+16.0px) stacked on pt-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1524 <div class="mt-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/60"> | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1615 | class <div> | `top: mt-… (+16.0px) stacked on pt-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1615 <div class="mt-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col gap-3"> | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 3713 | class (script string) <div> | `top: mt-… (+8.0px) stacked on p-… (+16.0px)` | 24.0px | 2.22vh | Medium | effective | L3713 <div class="bg-white/60 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200 dark:border-slate-80 | Collapse stacked 24.0px (2.22vh) into one spacing owner on parent or child, capped ≤2vh. |

### Borderline (pass @1080, fail @800) — 6

| Line | Declaration | px | vh@1080 | vh@800 | Status |
|---:|---|---:|---:|---:|---|
| 418 | `mb-5` | 20.0 | 1.85 | 2.50 | effective |
| 785 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 983 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 1068 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 1271 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 1424 | `p-5` | 20.0 | 1.85 | 2.50 | effective |

### Unresolved values (var/calc/%/keyword — not guessed) — 0

_None._

### Checked, not defects — max-height caps (20), single-`<br>` lines (8), leftover raw vh tokens (0)

Max-height caps (limit height; never force empty area):

| Line | Declaration | Value |
|---:|---|---:|
| 380 | `max-height: none` | — |
| 397 | `max-height: 90vh` | 90.00vh |
| 420 | `max-h-[60vh]` | 60.00vh |
| 655 | `max-h-[140px]` | 12.96vh |
| 760 | `max-h-[150px]` | 13.89vh |
| 775 | `max-h-[160px]` | 14.81vh |
| 785 | `max-h-[85vh]` | 85.00vh |
| 940 | `max-h-[160px]` | 14.81vh |
| 968 | `max-h-[420px]` | 38.89vh |
| 1055 | `max-h-[360px]` | 33.33vh |
| 1124 | `max-h-[150px]` | 13.89vh |
| 1241 | `max-h-[160px]` | 14.81vh |
| 1260 | `max-h-[420px]` | 38.89vh |
| 1295 | `max-h-32` | 11.85vh |
| 1336 | `max-h-[120px]` | 11.11vh |
| 1349 | `max-h-[120px]` | 11.11vh |
| 1372 | `max-h-[180px]` | 16.67vh |
| 1655 | `max-h-[140px]` | 12.96vh |
| 3713 | `max-h-48` | 17.78vh |
| 5675 | `max-h-[80vh]` | 80.00vh |

Single `<br>` lines (one line-break, ≈1.5em leading; defect only if used purely as spacing):

| Line | Context |
|---:|---|
| 708 | L708 typing: <br>- <code |
| 710 | L710 <br>- <code |
| 711 | L711 class="bg-white/80 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/80 px-1.5 py-0.5 rounded text-teal-600 dark:text-teal-300"> |
| 970 | L970 <i class="fa-solid fa-file-invoice text-3xl mb-3 block opacity-40"></i><br>Select your |
| 1057 | L1057 <i class="fa-solid fa-face-smile text-3xl mb-3 block opacity-40"></i><br>Humanized prose |
| 1262 | L1262 class="fa-solid fa-calculator text-3xl mb-3 block opacity-40"></i><br>Please select your |
| 3867 | L3867 html += solvedVars.map(s => `<div class="p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded text- |
| 4114 | L4114 return html.replace(/\n/g, '<br>'); |

Excluded tallies: negative margins ×0, auto margins ×4, horizontal utilities ×87, small (22–47px) class heights ×14, relative heights ×21, scroll margins ×0, empty elements without >2vh vertical size ×8, max-height caps ×20.

## 8.1.html — 91 defects (78 effective, 13 overridden), max 100.00vh@1080

### V1 — Vertical padding / margin / row-gap > 2vh — 53 (41 effective, 12 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 594 | css main | `padding-top: 1.5rem` | 24.0px | 2.22vh | Medium | effective | L594 padding-top: 1.5rem !important; | Cap vertical padding-top at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 595 | css main | `padding-bottom: 1.5rem` | 24.0px | 2.22vh | Medium | effective | L595 padding-bottom: 1.5rem !important; | Cap vertical padding-bottom at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 664 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L664 <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full m | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 778 | class <div> | `mt-6` | 24.0px | 2.22vh | Medium | effective | L778 <div class="mt-6"> | Cap vertical mt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 892 | class <main> | `md:p-8` | 32.0px | 2.96vh per side (×2 both sides = 5.93vh) | Medium | overridden by main (style block L594, !important) | L892 <main class="flex-grow p-4 md:p-8 max-w-7xl w-full mx-auto flex flex-col justify-center"> | Cap vertical p-8 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 894 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L894 <section id="tab-chat" class="tab-content active-tab w-full flex flex-col md:grid md:grid-cols-4 gap-6 fl | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 894 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L602, !important) | L894 <section id="tab-chat" class="tab-content active-tab w-full flex flex-col md:grid md:grid-cols-4 gap-6 fl | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 894 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L603, !important) | L894 <section id="tab-chat" class="tab-content active-tab w-full flex flex-col md:grid md:grid-cols-4 gap-6 fl | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 938 | class <div> | `mt-6` | 24.0px | 2.22vh | Medium | effective | L938 <div class="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80"> | Cap vertical mt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 938 | class <div> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L938 <div class="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80"> | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1097 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1097 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1097 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L602, !important) | L1097 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1097 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L603, !important) | L1097 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1261 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1261 class="md:col-span-8 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1282 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1282 class="flex-grow overflow-y-auto max-h-[420px] bg-white/60 dark:bg-slate-950/60 border border-slate-200 | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1283 | class <div> | `py-20` | 80.0px | 7.41vh per side (×2 both sides = 14.81vh) | High | effective | L1283 <div class="text-center italic text-slate-700 dark:text-slate-200 py-20"> | Cap vertical py-20 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1295 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1295 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1295 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L602, !important) | L1295 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1295 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L603, !important) | L1295 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1367 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1367 class="md:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1387 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1387 class="flex-grow overflow-y-auto max-h-[360px] bg-white/60 dark:bg-slate-950/60 border border-slate-200 | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1388 | class <div> | `py-20` | 80.0px | 7.41vh per side (×2 both sides = 14.81vh) | High | effective | L1388 <div class="text-center italic text-slate-700 dark:text-slate-200 py-20"> | Cap vertical py-20 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1398 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1398 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1398 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L602, !important) | L1398 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1398 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L603, !important) | L1398 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1579 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1579 class="md:col-span-8 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1592 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1592 class="flex-grow overflow-y-auto max-h-[420px] bg-white/60 dark:bg-slate-950/60 border border-slate-200 | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1593 | class <div> | `py-20` | 80.0px | 7.41vh per side (×2 both sides = 14.81vh) | High | effective | L1593 <div class="text-center italic text-slate-700 dark:text-slate-200 py-20"><i | Cap vertical py-20 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1601 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1601 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1601 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L602, !important) | L1601 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1601 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L603, !important) | L1601 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1614 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1614 class="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 bg-white | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1692 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1692 class="lg:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1754 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1754 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow animate-fade-in s | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1754 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L603, !important) | L1754 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow animate-fade-in s | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1807 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1807 class="lg:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3441 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3441 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3442 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3442 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3443 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3443 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3444 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3444 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3445 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3445 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3449 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L3449 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3450 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L3450 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3451 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L3451 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3452 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L3452 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3453 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L3453 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3456 | class (script string) <div> | `mb-8` | 32.0px | 2.96vh | Medium | effective | L3456 let essayHTML = `<div class="mb-8">`; | Cap vertical mb-8 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3458 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3458 essayHTML += `<p class="text-indigo-600 dark:text-indigo-400 font-mono text-sm tracking-wider uppercase | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3501 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3501 paragraphsHTML += `<p class="text-slate-900 dark:text-slate-300 mb-6 leading-relaxed text-md">${paragrap | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3641 | class (script string) <div> | `mb-8` | 32.0px | 2.96vh | Medium | effective | L3641 let storyHTML = `<div class="mb-8">`; | Cap vertical mb-8 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3643 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3643 storyHTML += `<p class="text-indigo-600 dark:text-indigo-400 font-mono text-xs tracking-wider uppercase | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3678 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3678 paragraphsHTML += `<p class="text-slate-700 dark:text-slate-300 mb-6 first-letter:text-7xl first-letter: | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3680 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3680 paragraphsHTML += `<p class="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed text-lg" style="lin | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |

### V2 — vh-unit vertical sizing or gaps > 2vh (below hero class) — 0 (0 effective, 0 overridden)

_None._

### V3 — Fixed / minimum heights (px/rem) forcing empty area — 8 (8 effective, 0 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 786 | class <header> | `h-14` | 56.0px | 5.19vh | High | effective | L786 class="border-b border-indigo-900/10 dark:border-indigo-900/40 bg-white/80 dark:bg-slate-950/80 backdrop- | 56.0px (5.19vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 786 | class <header> | `min-h-[3.5rem]` | 56.0px | 5.19vh | High | effective | L786 class="border-b border-indigo-900/10 dark:border-indigo-900/40 bg-white/80 dark:bg-slate-950/80 backdrop- | 56.0px (5.19vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1261 | class <div> | `min-h-[500px]` | 500.0px | 46.30vh | Critical | effective | L1261 class="md:col-span-8 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | 500.0px (46.30vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1367 | class <div> | `min-h-[500px]` | 500.0px | 46.30vh | Critical | effective | L1367 class="md:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | 500.0px (46.30vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1456 | class <div> | `min-h-[100px]` | 100.0px | 9.26vh | High | effective | L1456 class="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 | 100.0px (9.26vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1579 | class <div> | `min-h-[500px]` | 500.0px | 46.30vh | Critical | effective | L1579 class="md:col-span-8 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | 500.0px (46.30vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1668 | class <p> | `min-h-[60px]` | 60.0px | 5.56vh | High | effective | L1668 class="text-[13px] text-slate-900 dark:text-slate-300 italic mt-3 leading-relaxed max-h-[120px] overflow | 60.0px (5.56vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1692 | class <div> | `min-h-[500px]` | 500.0px | 46.30vh | Critical | effective | L1692 class="lg:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | 500.0px (46.30vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |

### V4 — Viewport-height heroes / app shells (≥50vh, screen) — 4 (4 effective, 0 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 585 | css body | `height: 100vh` | 1080.0px | 100.00vh | High | effective | L585 height: 100vh !important; | Viewport-height shell (100vh): keep only if flex children provably fill it (internal scroll areas do); otherwise `height:auto`. Remove redundant paired `min-h-screen`/`h-screen`. |
| 586 | css body | `height: 100dvh` | 1080.0px | 100.00vh | High | effective | L586 height: 100dvh !important; | Viewport-height shell (100dvh): keep only if flex children provably fill it (internal scroll areas do); otherwise `height:auto`. Remove redundant paired `min-h-screen`/`h-screen`. |
| 659 | class <body> | `min-h-screen` | 1080.0px | 100.00vh | High | effective | L659 <body class="min-h-screen text-slate-800 dark:text-slate-100 flex flex-col selection:bg-indigo-500/30 sel | Viewport-height shell (min-h-screen): keep only if flex children provably fill it (internal scroll areas do); otherwise `height:auto`. Remove redundant paired `min-h-screen`/`h-screen`. |
| 990 | class <div> | `h-[560px]` | 560.0px | 51.85vh | High | effective | L990 class="md:col-span-3 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border borde | Fixed height 560.0px (51.85vh@1080) at ≥50vh → size by content (`height:auto`) or `aspect-ratio` with `max-height:100%`; a fixed ≥50vh panel shows blank area whenever its content is short. |

### V5 — Max-width containers: side gaps at wide widths — 10 (9 effective, 1 overridden)

| Line | Source / selector | Declaration | Container | Gap/side @1920 | Gap/side @2560 | Sev. | Status | Context | Fix |
|---:|---|---|---:|---:|---:|---|---|---|---|
| 664 | class <div> | `max-w-md` | 448.0px | 736.0px (38.33%) | 1056.0px | Low | effective | L664 <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full m | Widen container (leaves 736.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 892 | class <main> | `max-w-7xl` | 1280.0px | 320.0px (16.67%) | 640.0px | High | overridden by main (style block L596, !important) | L892 <main class="flex-grow p-4 md:p-8 max-w-7xl w-full mx-auto flex flex-col justify-center"> | Widen container (leaves 320.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. |
| 1004 | class <div> | `max-w-[85%]` | 1632.0px | 144.0px (7.50%) | 464.0px | Low | effective | L1004 <div class="flex gap-3 max-w-[85%]"> | Widen container (leaves 144.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 1778 | class <div> | `max-w-[280px]` | 280.0px | 820.0px (42.71%) | 1140.0px | Low | effective | L1778 class="relative bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl o | Widen container (leaves 820.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 1784 | class <div> | `max-w-[280px]` | 280.0px | 820.0px (42.71%) | 1140.0px | Low | effective | L1784 <div class="grid grid-cols-2 gap-2 w-full max-w-[280px] mt-4"> | Widen container (leaves 820.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 1793 | class <div> | `max-w-[280px]` | 280.0px | 820.0px (42.71%) | 1140.0px | Low | effective | L1793 class="w-full max-w-[280px] mt-4 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items- | Widen container (leaves 820.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 4628 | class (script string) <div> | `max-w-[85%]` | 1632.0px | 144.0px (7.50%) | 464.0px | Low | effective | L4628 <div class="flex gap-3 max-w-[85%] ml-auto justify-end"> | Widen container (leaves 144.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 4675 | class (script string) <div> | `max-w-[85%]` | 1632.0px | 144.0px (7.50%) | 464.0px | Low | effective | L4675 <div class="flex gap-3 max-w-[85%] animate-fade-in"> | Widen container (leaves 144.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 5829 | class (script string) <div> | `max-w-[85%]` | 1632.0px | 144.0px (7.50%) | 464.0px | Low | effective | L5829 <div class="flex gap-3 max-w-[85%]"> | Widen container (leaves 144.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 6210 | class <div> | `max-w-2xl` | 672.0px | 624.0px (32.50%) | 944.0px | Low | effective | L6210 class="bg-white shadow-sm dark:shadow-none dark:bg-slate-900 border border-slate-300 dark:border-slate-7 | Widen container (leaves 624.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |

### V6 — Spacer / empty elements — 2 (2 effective, 0 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 1012 | markup | `<br> ×2 on one line` | 24.0px | 2.22vh | Medium | effective | L1012 Nexus</strong> — a fast, honest study workspace. 🚀<br><br>Powered by an | Delete the spacer; put ≤2vh (≤21.6px@1080, ≤16px@800) on the following block instead. |
| 5834 | markup (script string) | `<br> ×2 on one line` | 24.0px | 2.22vh | Medium | effective | L5834 Welcome to <strong class="text-indigo-600 dark:text-indigo-300">Anthocyan AI 8.1 Nexus</strong> — this i | Delete the spacer; put ≤2vh (≤21.6px@1080, ≤16px@800) on the following block instead. |

### V7 — Stacked same-element spacing summing > 2vh — 14 (14 effective, 0 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 1263 | class <div> | `bottom: mb-… (+16.0px) stacked on pb-… (+12.0px)` | 28.0px | 2.59vh | Medium | effective | L1263 class="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 d | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1359 | class <div> | `top: mt-… (+16.0px) stacked on pt-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1359 <div class="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 mt-4"> | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1369 | class <div> | `bottom: mb-… (+16.0px) stacked on pb-… (+12.0px)` | 28.0px | 2.59vh | Medium | effective | L1369 class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4"> | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1581 | class <div> | `bottom: mb-… (+16.0px) stacked on pb-… (+12.0px)` | 28.0px | 2.59vh | Medium | effective | L1581 class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4"> | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1640 | class <div> | `top: mt-… (+16.0px) stacked on pt-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1640 <div class="border-t border-slate-200/80 dark:border-slate-800/80 pt-4 mt-4 space-y-3"> | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1655 | class <div> | `top: mt-… (+16.0px) stacked on p-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1655 class="mt-4 p-4 bg-white/80 dark:bg-slate-950/80 border border-slate-200/60 dark:border-slate-800/60 rou | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1675 | class <div> | `top: mt-… (+16.0px) stacked on p-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1675 class="mt-4 p-4 bg-white/80 dark:bg-slate-950/80 border border-slate-200/60 dark:border-slate-800/60 rou | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1688 | class <button> | `top: mt-… (+16.0px) stacked on py-… (+8.0px)` | 24.0px | 2.22vh | Medium | effective | L1688 class="w-full mt-4 py-2 border border-slate-200 dark:border-slate-800 hover:border-slate-700 bg-slate-50 | Collapse stacked 24.0px (2.22vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1703 | class <div> | `bottom: my-… (+12.0px) stacked on p-… (+16.0px)` | 28.0px | 2.59vh | Medium | effective | L1703 class="relative bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-4 rounded- | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1703 | class <div> | `top: my-… (+12.0px) stacked on p-… (+16.0px)` | 28.0px | 2.59vh | Medium | effective | L1703 class="relative bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-4 rounded- | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1793 | class <div> | `top: mt-… (+16.0px) stacked on p-… (+12.0px)` | 28.0px | 2.59vh | Medium | effective | L1793 class="w-full max-w-[280px] mt-4 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items- | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1868 | class <div> | `top: mt-… (+16.0px) stacked on pt-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1868 <div class="mt-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/60"> | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1959 | class <div> | `top: mt-… (+16.0px) stacked on pt-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1959 <div class="mt-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col gap-3"> | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 4242 | class (script string) <div> | `top: mt-… (+8.0px) stacked on p-… (+16.0px)` | 24.0px | 2.22vh | Medium | effective | L4242 <div class="bg-white/60 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200 dark:border-slate-80 | Collapse stacked 24.0px (2.22vh) into one spacing owner on parent or child, capped ≤2vh. |

### Borderline (pass @1080, fail @800) — 7

| Line | Declaration | px | vh@1080 | vh@800 | Status |
|---:|---|---:|---:|---:|---|
| 669 | `mb-5` | 20.0 | 1.85 | 2.50 | effective |
| 1099 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 1297 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 1400 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 1603 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 1756 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 1768 | `p-5` | 20.0 | 1.85 | 2.50 | effective |

### Unresolved values (var/calc/%/keyword — not guessed) — 0

_None._

### Checked, not defects — max-height caps (20), single-`<br>` lines (11), leftover raw vh tokens (0)

Max-height caps (limit height; never force empty area):

| Line | Declaration | Value |
|---:|---|---:|
| 631 | `max-height: none` | — |
| 648 | `max-height: 90vh` | 90.00vh |
| 671 | `max-h-[60vh]` | 60.00vh |
| 963 | `max-h-[140px]` | 12.96vh |
| 1074 | `max-h-[150px]` | 13.89vh |
| 1089 | `max-h-[160px]` | 14.81vh |
| 1099 | `max-h-[85vh]` | 85.00vh |
| 1254 | `max-h-[160px]` | 14.81vh |
| 1282 | `max-h-[420px]` | 38.89vh |
| 1387 | `max-h-[360px]` | 33.33vh |
| 1456 | `max-h-[150px]` | 13.89vh |
| 1573 | `max-h-[160px]` | 14.81vh |
| 1592 | `max-h-[420px]` | 38.89vh |
| 1627 | `max-h-32` | 11.85vh |
| 1668 | `max-h-[120px]` | 11.11vh |
| 1681 | `max-h-[120px]` | 11.11vh |
| 1704 | `max-h-[180px]` | 16.67vh |
| 1999 | `max-h-[140px]` | 12.96vh |
| 4242 | `max-h-48` | 17.78vh |
| 6210 | `max-h-[80vh]` | 80.00vh |

Single `<br>` lines (one line-break, ≈1.5em leading; defect only if used purely as spacing):

| Line | Context |
|---:|---|
| 1016 | L1016 typing: <br>- <code |
| 1018 | L1018 <br>- <code |
| 1019 | L1019 class="bg-white/80 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/80 px-1.5 py-0.5 rounded text-teal-600 dark:text-teal-300" |
| 1021 | L1021 class="bg-white/80 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/80 px-1.5 py-0.5 rounded text-emerald-600 dark:text-emeral |
| 1023 | L1023 class="bg-white/80 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/80 px-1.5 py-0.5 rounded text-amber-600 dark:text-amber-30 |
| 1025 | L1025 class="bg-white/80 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/80 px-1.5 py-0.5 rounded text-rose-600 dark:text-rose-300" |
| 1284 | L1284 <i class="fa-solid fa-file-invoice text-3xl mb-3 block opacity-40"></i><br>Select your |
| 1389 | L1389 <i class="fa-solid fa-face-smile text-3xl mb-3 block opacity-40"></i><br>Humanized prose |
| 1594 | L1594 class="fa-solid fa-calculator text-3xl mb-3 block opacity-40"></i><br>Please select your |
| 4405 | L4405 html += solvedVars.map(s => `<div class="p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded text- |
| 4652 | L4652 return html.replace(/\n/g, '<br>'); |

Excluded tallies: negative margins ×0, auto margins ×4, horizontal utilities ×98, small (22–47px) class heights ×14, relative heights ×22, scroll margins ×0, empty elements without >2vh vertical size ×13, max-height caps ×20.

## 8.2.html — 97 defects (84 effective, 13 overridden), max 100.00vh@1080

### V1 — Vertical padding / margin / row-gap > 2vh — 54 (42 effective, 12 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 697 | css main | `padding-top: 1.5rem` | 24.0px | 2.22vh | Medium | effective | L697 padding-top: 1.5rem !important; | Cap vertical padding-top at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 698 | css main | `padding-bottom: 1.5rem` | 24.0px | 2.22vh | Medium | effective | L698 padding-bottom: 1.5rem !important; | Cap vertical padding-bottom at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 767 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L767 <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full m | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 885 | class <div> | `mt-6` | 24.0px | 2.22vh | Medium | effective | L885 <div class="mt-6"> | Cap vertical mt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1005 | class <main> | `md:p-8` | 32.0px | 2.96vh per side (×2 both sides = 5.93vh) | Medium | overridden by main (style block L697, !important) | L1005 <main class="flex-grow p-4 md:p-8 max-w-7xl w-full mx-auto flex flex-col justify-center"> | Cap vertical p-8 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1007 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1007 <section id="tab-chat" class="tab-content active-tab w-full flex flex-col md:grid md:grid-cols-4 gap-6 f | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1007 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L705, !important) | L1007 <section id="tab-chat" class="tab-content active-tab w-full flex flex-col md:grid md:grid-cols-4 gap-6 f | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1007 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L706, !important) | L1007 <section id="tab-chat" class="tab-content active-tab w-full flex flex-col md:grid md:grid-cols-4 gap-6 f | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1051 | class <div> | `mt-6` | 24.0px | 2.22vh | Medium | effective | L1051 <div class="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80"> | Cap vertical mt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1051 | class <div> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L1051 <div class="mt-6 pt-6 border-t border-slate-200/80 dark:border-slate-800/80"> | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1211 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1211 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1211 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L705, !important) | L1211 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1211 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L706, !important) | L1211 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1375 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1375 class="md:col-span-8 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1396 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1396 class="flex-grow overflow-y-auto max-h-[420px] bg-white/60 dark:bg-slate-950/60 border border-slate-200 | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1397 | class <div> | `py-20` | 80.0px | 7.41vh per side (×2 both sides = 14.81vh) | High | effective | L1397 <div class="text-center italic text-slate-700 dark:text-slate-200 py-20"> | Cap vertical py-20 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1409 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1409 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1409 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L705, !important) | L1409 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1409 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L706, !important) | L1409 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1492 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1492 class="md:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1512 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1512 class="flex-grow overflow-y-auto max-h-[360px] bg-white/60 dark:bg-slate-950/60 border border-slate-200 | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1513 | class <div> | `py-20` | 80.0px | 7.41vh per side (×2 both sides = 14.81vh) | High | effective | L1513 <div class="text-center italic text-slate-700 dark:text-slate-200 py-20"> | Cap vertical py-20 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1523 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1523 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1523 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L705, !important) | L1523 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1523 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L706, !important) | L1523 class="tab-content hidden w-full flex flex-col md:grid md:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1704 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1704 class="md:col-span-8 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1717 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1717 class="flex-grow overflow-y-auto max-h-[420px] bg-white/60 dark:bg-slate-950/60 border border-slate-200 | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1718 | class <div> | `py-20` | 80.0px | 7.41vh per side (×2 both sides = 14.81vh) | High | effective | L1718 <div class="text-center italic text-slate-700 dark:text-slate-200 py-20"><i | Cap vertical py-20 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1726 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1726 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1726 | class <section> | `mb-16` | 64.0px | 5.93vh | High | overridden by .tab-content (style block L705, !important) | L1726 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical mb-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1726 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L706, !important) | L1726 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow scroll-mt-24 mb-1 | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1739 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1739 class="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 bg-white | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1817 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1817 class="lg:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1879 | class <section> | `gap-6` | 24.0px | 2.22vh | Medium | effective | L1879 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow animate-fade-in s | Cap vertical gap-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1879 | class <section> | `pb-12` | 48.0px | 4.44vh | Medium | overridden by .tab-content (style block L706, !important) | L1879 class="tab-content hidden w-full flex flex-col lg:grid lg:grid-cols-12 gap-6 flex-grow animate-fade-in s | Cap vertical pb-12 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 1932 | class <div> | `p-6` | 24.0px | 2.22vh per side (×2 both sides = 4.44vh) | Medium | effective | L1932 class="lg:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Cap vertical p-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 2134 | class <footer> | `mt-16` | 64.0px | 5.93vh | High | effective | L2134 class="mt-16 border-t border-slate-900 bg-slate-50 dark:bg-slate-950 px-4 py-4 md:px-8 text-center text- | Cap vertical mt-16 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3790 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3790 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3791 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3791 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3792 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3792 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3793 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3793 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3794 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3794 `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold fir | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3798 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L3798 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3799 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L3799 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3800 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L3800 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3801 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L3801 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3802 | class (script string) <p> | `pt-6` | 24.0px | 2.22vh | Medium | effective | L3802 `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 | Cap vertical pt-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3810 | class (script string) <div> | `mb-8` | 32.0px | 2.96vh | Medium | effective | L3810 let essayHTML = `<div class="mb-8">`; | Cap vertical mb-8 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3812 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3812 essayHTML += `<p class="text-indigo-600 dark:text-indigo-400 font-mono text-sm tracking-wider uppercase | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3856 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3856 paragraphsHTML += `<p class="text-slate-900 dark:text-slate-300 mb-6 leading-relaxed text-md">${paragrap | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3996 | class (script string) <div> | `mb-8` | 32.0px | 2.96vh | Medium | effective | L3996 let storyHTML = `<div class="mb-8">`; | Cap vertical mb-8 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 3998 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L3998 storyHTML += `<p class="text-indigo-600 dark:text-indigo-400 font-mono text-xs tracking-wider uppercase | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 4033 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L4033 paragraphsHTML += `<p class="text-slate-700 dark:text-slate-300 mb-6 first-letter:text-7xl first-letter: | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |
| 4035 | class (script string) <p> | `mb-6` | 24.0px | 2.22vh | Medium | effective | L4035 paragraphsHTML += `<p class="text-slate-700 dark:text-slate-300 mb-6 leading-relaxed text-lg" style="lin | Cap vertical mb-6 at ≤1rem (16px = 1.48vh@1080, 2.00vh@800); e.g. `min(2vh,1rem)` where variable spacing is intended. |

### V2 — vh-unit vertical sizing or gaps > 2vh (below hero class) — 0 (0 effective, 0 overridden)

_None._

### V3 — Fixed / minimum heights (px/rem) forcing empty area — 12 (12 effective, 0 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 893 | class <header> | `h-14` | 56.0px | 5.19vh | High | effective | L893 class="border-b border-indigo-900/10 dark:border-indigo-900/40 bg-white/80 dark:bg-slate-950/80 backdrop- | 56.0px (5.19vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 893 | class <header> | `min-h-[3.5rem]` | 56.0px | 5.19vh | High | effective | L893 class="border-b border-indigo-900/10 dark:border-indigo-900/40 bg-white/80 dark:bg-slate-950/80 backdrop- | 56.0px (5.19vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1375 | class <div> | `min-h-[500px]` | 500.0px | 46.30vh | Critical | effective | L1375 class="md:col-span-8 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | 500.0px (46.30vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1492 | class <div> | `min-h-[500px]` | 500.0px | 46.30vh | Critical | effective | L1492 class="md:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | 500.0px (46.30vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1581 | class <div> | `min-h-[100px]` | 100.0px | 9.26vh | High | effective | L1581 class="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl p-3 | 100.0px (9.26vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1704 | class <div> | `min-h-[500px]` | 500.0px | 46.30vh | Critical | effective | L1704 class="md:col-span-8 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | 500.0px (46.30vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1793 | class <p> | `min-h-[60px]` | 60.0px | 5.56vh | High | effective | L1793 class="text-[13px] text-slate-900 dark:text-slate-300 italic mt-3 leading-relaxed max-h-[120px] overflow | 60.0px (5.56vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 1817 | class <div> | `min-h-[500px]` | 500.0px | 46.30vh | Critical | effective | L1817 class="lg:col-span-7 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | 500.0px (46.30vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 2657 | class (script string) <img> | `h-12` | 48.0px | 4.44vh | Medium | effective | L2657 ? '<img src="' + thumb + '" alt="" class="w-12 h-12 object-cover rounded-lg">' | 48.0px (4.44vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 2658 | class (script string) <span> | `h-12` | 48.0px | 4.44vh | Medium | effective | L2658 : '<span class="w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center"><i | 48.0px (4.44vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 2675 | class (script string) <img> | `h-16` | 64.0px | 5.93vh | High | effective | L2675 ? '<img src="' + thumb + '" alt="" class="w-16 h-16 object-cover rounded-lg border border-white/20">' | 64.0px (5.93vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |
| 2676 | class (script string) <span> | `h-16` | 64.0px | 5.93vh | High | effective | L2676 : '<span class="w-16 h-16 rounded-lg bg-white/10 flex items-center justify-center"><i class="fa-solid ' | 64.0px (5.93vh@1080) forced height/min-height → `height:auto`/`min-height:0` and size by content; for media/canvas use `aspect-ratio` + `max-height:100%` instead of fixed px. |

### V4 — Viewport-height heroes / app shells (≥50vh, screen) — 4 (4 effective, 0 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 688 | css body | `height: 100vh` | 1080.0px | 100.00vh | High | effective | L688 height: 100vh !important; | Viewport-height shell (100vh): keep only if flex children provably fill it (internal scroll areas do); otherwise `height:auto`. Remove redundant paired `min-h-screen`/`h-screen`. |
| 689 | css body | `height: 100dvh` | 1080.0px | 100.00vh | High | effective | L689 height: 100dvh !important; | Viewport-height shell (100dvh): keep only if flex children provably fill it (internal scroll areas do); otherwise `height:auto`. Remove redundant paired `min-h-screen`/`h-screen`. |
| 762 | class <body> | `min-h-screen` | 1080.0px | 100.00vh | High | effective | L762 <body class="min-h-screen text-slate-800 dark:text-slate-100 flex flex-col selection:bg-indigo-500/30 sel | Viewport-height shell (min-h-screen): keep only if flex children provably fill it (internal scroll areas do); otherwise `height:auto`. Remove redundant paired `min-h-screen`/`h-screen`. |
| 1103 | class <div> | `h-[560px]` | 560.0px | 51.85vh | High | effective | L1103 class="md:col-span-3 bg-white/30 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/30 border bord | Fixed height 560.0px (51.85vh@1080) at ≥50vh → size by content (`height:auto`) or `aspect-ratio` with `max-height:100%`; a fixed ≥50vh panel shows blank area whenever its content is short. |

### V5 — Max-width containers: side gaps at wide widths — 11 (10 effective, 1 overridden)

| Line | Source / selector | Declaration | Container | Gap/side @1920 | Gap/side @2560 | Sev. | Status | Context | Fix |
|---:|---|---|---:|---:|---:|---|---|---|---|
| 767 | class <div> | `max-w-md` | 448.0px | 736.0px (38.33%) | 1056.0px | Low | effective | L767 <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl w-full m | Widen container (leaves 736.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 1005 | class <main> | `max-w-7xl` | 1280.0px | 320.0px (16.67%) | 640.0px | High | overridden by main (style block L699, !important) | L1005 <main class="flex-grow p-4 md:p-8 max-w-7xl w-full mx-auto flex flex-col justify-center"> | Widen container (leaves 320.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. |
| 1117 | class <div> | `max-w-[85%]` | 1632.0px | 144.0px (7.50%) | 464.0px | Low | effective | L1117 <div class="flex gap-3 max-w-[85%]"> | Widen container (leaves 144.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 1903 | class <div> | `max-w-[280px]` | 280.0px | 820.0px (42.71%) | 1140.0px | Low | effective | L1903 class="relative bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl o | Widen container (leaves 820.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 1909 | class <div> | `max-w-[280px]` | 280.0px | 820.0px (42.71%) | 1140.0px | Low | effective | L1909 <div class="grid grid-cols-2 gap-2 w-full max-w-[280px] mt-4"> | Widen container (leaves 820.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 1918 | class <div> | `max-w-[280px]` | 280.0px | 820.0px (42.71%) | 1140.0px | Low | effective | L1918 class="w-full max-w-[280px] mt-4 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items- | Widen container (leaves 820.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 2659 | class (script string) <div> | `max-w-[220px]` | 220.0px | 850.0px (44.27%) | 1170.0px | Low | effective | L2659 return '<div class="flex items-center gap-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:b | Widen container (leaves 850.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 5112 | class (script string) <div> | `max-w-[85%]` | 1632.0px | 144.0px (7.50%) | 464.0px | Low | effective | L5112 <div class="flex gap-3 max-w-[85%] ml-auto justify-end"> | Widen container (leaves 144.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 5159 | class (script string) <div> | `max-w-[85%]` | 1632.0px | 144.0px (7.50%) | 464.0px | Low | effective | L5159 <div class="flex gap-3 max-w-[85%] animate-fade-in"> | Widen container (leaves 144.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 6362 | class (script string) <div> | `max-w-[85%]` | 1632.0px | 144.0px (7.50%) | 464.0px | Low | effective | L6362 <div class="flex gap-3 max-w-[85%]"> | Widen container (leaves 144.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |
| 6743 | class <div> | `max-w-2xl` | 672.0px | 624.0px (32.50%) | 944.0px | Low | effective | L6743 class="bg-white shadow-sm dark:shadow-none dark:bg-slate-900 border border-slate-300 dark:border-slate-7 | Widen container (leaves 624.0px/side @1920) to e.g. `w-[min(1600px,94vw)]` (160px/side @1920) or `max-w-screen-2xl`; keep any narrow text measure on an inner wrapper. Component cap on this evidence (modal/card/bubble): side gap is by design — keep unless this element is the page wrapper. |

### V6 — Spacer / empty elements — 2 (2 effective, 0 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 1125 | markup | `<br> ×2 on one line` | 24.0px | 2.22vh | Medium | effective | L1125 Nexus</strong> — a fast, honest study workspace. 🚀<br><br>Powered by an | Delete the spacer; put ≤2vh (≤21.6px@1080, ≤16px@800) on the following block instead. |
| 6367 | markup (script string) | `<br> ×2 on one line` | 24.0px | 2.22vh | Medium | effective | L6367 Welcome to <strong class="text-indigo-600 dark:text-indigo-300">Anthocyan AI 8.1 Nexus</strong> — this i | Delete the spacer; put ≤2vh (≤21.6px@1080, ≤16px@800) on the following block instead. |

### V7 — Stacked same-element spacing summing > 2vh — 14 (14 effective, 0 overridden)

| Line | Source / selector | Declaration | Value | vh@1080 | Sev. | Status | Context | Fix |
|---:|---|---|---|---:|---|---|---|---|
| 1377 | class <div> | `bottom: mb-… (+16.0px) stacked on pb-… (+12.0px)` | 28.0px | 2.59vh | Medium | effective | L1377 class="flex flex-col sm:flex-row items-start sm:items-center justify-between border-b border-slate-200 d | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1484 | class <div> | `top: mt-… (+16.0px) stacked on pt-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1484 <div class="pt-4 border-t border-slate-200/80 dark:border-slate-800/80 mt-4"> | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1494 | class <div> | `bottom: mb-… (+16.0px) stacked on pb-… (+12.0px)` | 28.0px | 2.59vh | Medium | effective | L1494 class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4"> | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1706 | class <div> | `bottom: mb-… (+16.0px) stacked on pb-… (+12.0px)` | 28.0px | 2.59vh | Medium | effective | L1706 class="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4"> | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1765 | class <div> | `top: mt-… (+16.0px) stacked on pt-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1765 <div class="border-t border-slate-200/80 dark:border-slate-800/80 pt-4 mt-4 space-y-3"> | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1780 | class <div> | `top: mt-… (+16.0px) stacked on p-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1780 class="mt-4 p-4 bg-white/80 dark:bg-slate-950/80 border border-slate-200/60 dark:border-slate-800/60 rou | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1800 | class <div> | `top: mt-… (+16.0px) stacked on p-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1800 class="mt-4 p-4 bg-white/80 dark:bg-slate-950/80 border border-slate-200/60 dark:border-slate-800/60 rou | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1813 | class <button> | `top: mt-… (+16.0px) stacked on py-… (+8.0px)` | 24.0px | 2.22vh | Medium | effective | L1813 class="w-full mt-4 py-2 border border-slate-200 dark:border-slate-800 hover:border-slate-700 bg-slate-50 | Collapse stacked 24.0px (2.22vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1828 | class <div> | `bottom: my-… (+12.0px) stacked on p-… (+16.0px)` | 28.0px | 2.59vh | Medium | effective | L1828 class="relative bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-4 rounded- | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1828 | class <div> | `top: my-… (+12.0px) stacked on p-… (+16.0px)` | 28.0px | 2.59vh | Medium | effective | L1828 class="relative bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 p-4 rounded- | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1918 | class <div> | `top: mt-… (+16.0px) stacked on p-… (+12.0px)` | 28.0px | 2.59vh | Medium | effective | L1918 class="w-full max-w-[280px] mt-4 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-xl flex items- | Collapse stacked 28.0px (2.59vh) into one spacing owner on parent or child, capped ≤2vh. |
| 1993 | class <div> | `top: mt-… (+16.0px) stacked on pt-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L1993 <div class="mt-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/60"> | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 2084 | class <div> | `top: mt-… (+16.0px) stacked on pt-… (+16.0px)` | 32.0px | 2.96vh | Medium | effective | L2084 <div class="mt-4 pt-4 border-t border-slate-200/60 dark:border-slate-800/60 flex flex-col gap-3"> | Collapse stacked 32.0px (2.96vh) into one spacing owner on parent or child, capped ≤2vh. |
| 4679 | class (script string) <div> | `top: mt-… (+8.0px) stacked on p-… (+16.0px)` | 24.0px | 2.22vh | Medium | effective | L4679 <div class="bg-white/60 dark:bg-slate-950/60 p-4 rounded-xl border border-slate-200 dark:border-slate-80 | Collapse stacked 24.0px (2.22vh) into one spacing owner on parent or child, capped ≤2vh. |

### Borderline (pass @1080, fail @800) — 7

| Line | Declaration | px | vh@1080 | vh@800 | Status |
|---:|---|---:|---:|---:|---|
| 772 | `mb-5` | 20.0 | 1.85 | 2.50 | effective |
| 1213 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 1411 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 1525 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 1728 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 1881 | `p-5` | 20.0 | 1.85 | 2.50 | effective |
| 1893 | `p-5` | 20.0 | 1.85 | 2.50 | effective |

### Unresolved values (var/calc/%/keyword — not guessed) — 0

_None._

### Checked, not defects — max-height caps (20), single-`<br>` lines (11), leftover raw vh tokens (0)

Max-height caps (limit height; never force empty area):

| Line | Declaration | Value |
|---:|---|---:|
| 734 | `max-height: none` | — |
| 751 | `max-height: 90vh` | 90.00vh |
| 774 | `max-h-[60vh]` | 60.00vh |
| 1076 | `max-h-[140px]` | 12.96vh |
| 1188 | `max-h-[150px]` | 13.89vh |
| 1203 | `max-h-[160px]` | 14.81vh |
| 1213 | `max-h-[85vh]` | 85.00vh |
| 1368 | `max-h-[160px]` | 14.81vh |
| 1396 | `max-h-[420px]` | 38.89vh |
| 1512 | `max-h-[360px]` | 33.33vh |
| 1581 | `max-h-[150px]` | 13.89vh |
| 1698 | `max-h-[160px]` | 14.81vh |
| 1717 | `max-h-[420px]` | 38.89vh |
| 1752 | `max-h-32` | 11.85vh |
| 1793 | `max-h-[120px]` | 11.11vh |
| 1806 | `max-h-[120px]` | 11.11vh |
| 1829 | `max-h-[180px]` | 16.67vh |
| 2124 | `max-h-[140px]` | 12.96vh |
| 4679 | `max-h-48` | 17.78vh |
| 6743 | `max-h-[80vh]` | 80.00vh |

Single `<br>` lines (one line-break, ≈1.5em leading; defect only if used purely as spacing):

| Line | Context |
|---:|---|
| 1129 | L1129 typing: <br>- <code |
| 1131 | L1131 <br>- <code |
| 1132 | L1132 class="bg-white/80 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/80 px-1.5 py-0.5 rounded text-teal-600 dark:text-teal-300" |
| 1134 | L1134 class="bg-white/80 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/80 px-1.5 py-0.5 rounded text-emerald-600 dark:text-emeral |
| 1136 | L1136 class="bg-white/80 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/80 px-1.5 py-0.5 rounded text-amber-600 dark:text-amber-30 |
| 1138 | L1138 class="bg-white/80 backdrop-blur-xl dark:backdrop-blur-md dark:bg-slate-900/80 px-1.5 py-0.5 rounded text-rose-600 dark:text-rose-300" |
| 1398 | L1398 <i class="fa-solid fa-file-invoice text-3xl mb-3 block opacity-40"></i><br>Select your |
| 1514 | L1514 <i class="fa-solid fa-face-smile text-3xl mb-3 block opacity-40"></i><br>Humanized prose |
| 1719 | L1719 class="fa-solid fa-calculator text-3xl mb-3 block opacity-40"></i><br>Please select your |
| 4889 | L4889 html += solvedVars.map(s => `<div class="p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded text- |
| 5136 | L5136 return html.replace(/\n/g, '<br>'); |

Excluded tallies: negative margins ×0, auto margins ×3, horizontal utilities ×109, small (22–47px) class heights ×16, relative heights ×22, scroll margins ×0, empty elements without >2vh vertical size ×17, max-height caps ×20.

## Notes

- Shared skeleton: the three files repeat the same style-block shell (body 100vh/100dvh, `main` 1.5rem block padding, `max-width:100% !important`, `.tab-content` zeroing, footer 0.75rem) — fix once per file; line numbers differ, values match where tables show identical declarations.
- Content-bearing padding (cards, panels, buttons) is reported because the audited rule counts empty margin around content; a fix may keep symmetric padding if the total per-side empty band is brought ≤2vh, or move the space into `gap` between children where it is at least visible structure.
- V4 app-shell heights are listed for completeness: with `overflow:hidden` bodies and flex/scroll children they need not render as empty space, but any panel that does not stretch will show the deficit as blank area. Verify in a browser before/after any change (out of scope for this static pass).
- No HTML file was edited. Regenerate by re-running the audit script against the workspace copies.
