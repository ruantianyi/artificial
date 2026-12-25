# Omnibot — Undone Work Audit

Source: stream-extracted `session.jsonl` (250,309 lines, 25 top-level user directions, 2026-11-29 → 2026-12-17) from session `01a22995`, cross-checked against files in `C:\Users\ruant\Projects\Omnibot` on 2026-12-20. A transcript claim is not proof — every item below names file evidence.

Status key: `[ ]` open · `[~]` in progress · `[x]` done with evidence · `[!]` blocked (reason given)

## (a) Never started

- [ ] **Hugging Face any-model search/download/offline use (direction 2026-12-20, Step 2).** No `huggingface` code exists; only a fixed 41-model WebLLM catalog in `9.0.html` (`LOCAL_MODELS`). → Fixed by new `hf_models.js` (see Step 2 checklist).
- [ ] **Firefox / WebKit (Safari) browser verification.** Firefox is not installed on this machine (`C:\Program Files\Mozilla Firefox\firefox.exe` absent); previous work verified in Chromium only. Mitigation: standards-only code + feature detection; native Firefox/WebKit run remains `[!]` blocked — no Firefox binary available.

## (b) Started but unfinished

- [ ] **Unmerged orphan lessons.** Final transcript message (2026-12-17) states `mainspring_power_reserve` + `book_design_layout` lessons and `escapement_balance_wheel` / `history_printing_press` pools were left uncommitted and not in the catalogue. `git status` on 2026-12-20 confirms: `M lessons/book_design_layout.html`, `M lessons/mainspring_power_reserve.html`, untracked `quiz_pools/{book_design_layout,escapement_balance_wheel,history_printing_press,mainspring_power_reserve}.js`. → Merge into catalogue or explicitly exclude with reason.
- [ ] **Homepage version routing stale.** `index.html` routes returning visitors to `9.0.html`, but `about.html` still links the workspace as `8.7.html` / `8.9.html` and shows a `v8.7` pill while claiming 1952 lessons. → Point homepage workspace links at `9.0.html`.

## (c) Claimed done but broken / unverified

- [ ] **Chat interface cleanup (direction 2026-12-06 #12: “clean like Gemini or ChatGPT, left sidebar with documents tabs + past chats, right is just the chat”).** Shipped sidebar in `9.0.html` (`#chat-sidebar`) still leads with a **Tools** nav block (`#side-tools`: Lessons/Chat/Compose/Math/Sandbox/Game) plus an **Engine** block — the opposite of the 2026-12-20 direction (tools belong only in the top bar). Top bar does carry the tools, so the sidebar block is redundant clutter. → Remove `#side-tools` from 8.5–9.0; sidebar keeps New chat + Documents + Conversations only.
- [ ] **Sandbox is not a chat-with-every-tool playground.** `9.0.html` `#tab-sandbox` is a training console (upload / regression canvas / Markov mimic box). `sandbox_v89.js` adds a hub-model chat, but user-trained models (`anthocyan_ml_models` in `9.0.html` `saveCurrentModelPrompt`) can only be loaded back into the training state — they are **not selectable as chat models** and cannot answer in chat. → New playground model picker includes trained models with real Markov/regression generation.
- [ ] **Local models listed ≠ verified.** 41 WebLLM models are listed, but no evidence in the transcript that each offered path was downloaded and prompted in-browser in this workspace state. Requires WebGPU; must be re-verified with a real prompt (smallest model first) and reported per model. → Tester phase.
- [ ] **Settings full-screen.** `9.0.html` attempts it (`#settings-modal` `p-0` + `height:100%` override) but needs visual confirmation at desktop + half-window widths in Chrome/Edge; 8.0–8.8 predate the fix. → Verify + normalize CSS across 8.x.
- [ ] **No-horizontal-scroll verification (direction 2026-12-12 #20: every lesson/page at normal zoom + half window).** Claimed in commit messages for sampled lessons only; no full-library evidence. → Spot-verify representative pages at 960px + 1920px; full 1,952-lesson sweep is out of scope for this turn and stays listed here as partially verified.

## (d) Missed directions / instructions

- [ ] **Dark-mode-by-default (direction 2026-11-29 #1) was reversed without a later direction.** Shipped `9.0.html` pre-paint script defaults to **light** (“Light is the default theme on 8.x”). Direction #10 (2026-12-06) only required remembering the user’s preference. Current behavior: preference is remembered, but the first-visit default contradicts #1. → Flagged for Tianyi; not silently flipped in this turn (changing the default alters every first-visit screenshot). Listed here as a missed direction needing an explicit call.
- [ ] **Model routing for this continuation.** Directions require planner=`muse-wonder-1.0`, coder=`muse-spark-1.3`, tester=`muse-ember-1.1` (definitions in `C:\Users\ruant\.config\muse\agents\`). Applied from this turn onward.

## Verified done (spot-checked 2026-12-20, no action)

- Lessons library on disk: 1957 files in `lessons/` (catalogue claim 1952 + orphans above). Games ULTRA (`46a7bda`), AI key fixes D1–D8 (`55494f9`), random-120 audit fixes (`df589ec`) are in `git log` and match HEAD.
- `about.html` contains `#ai-website-modifier` (direction #12 homepage modifier present).
- Top bar in `9.0.html` carries Home/Lessons/Chat/Builder/Manual/Compose/Rephraser/Solver/Sandbox/Games — tools already live in the top bar; the fix is removing them from the sidebar, not adding them to the top bar.

## Step 2 (2026-12-20 directions) — implementation checklist

- [x] Chat sidebar: tools removed (top bar only) — 8.5, 8.6, 8.7, 8.8, 8.9, 9.0 (only files with `#side-tools`). Evidence: `git diff` shows the `<details id="side-tools">` block deleted in all six; Chrome+Edge check `sidebar tools removed` PASS, `topbar tools present` PASS (2026-12-20).
- [x] Sandbox → Playground: one chat, every tool available, model picker = cloud (AI Hub) + downloaded WebLLM locals + user-trained models (real generation) + Hugging Face downloads. Evidence: new `playground_v91.js`; Chrome+Edge PASS on playground/HF panels, trained-model answer (“The cat sat on the mat today.” from a seeded Markov chain), `tool:search_lessons` direct run returning real lesson results. Tool gate widened in `tools_v89.js` so 9.0 also gets the 30 v8.9 tools (`parseFloat(v) >= 9`).
- [x] Hugging Face: search any model, file list, download with progress, Cache Storage caching, offline reuse, honest “cannot run in a browser” state with reason. Evidence: new `hf_models.js`; live search returned real repos; `tiny-random-gpt2` downloaded (10 files, 12,512,611 bytes) into `anthocyan-hf-models-v1` and listed in the registry; `Qwen/Qwen2.5-7B` (safetensors-only) classifies `runnable:null` with the server/GPU reason and `generate()` refuses with that reason; `bert-base-uncased` (ships ONNX) classifies `onnx`. Fixed during testing: repo ids are now path-encoded per segment (`Qwen/Qwen2.5-7B` previously failed HTTP 400).
- [x] Settings full-screen on 8.x + 9.0. Evidence: `/*v91-settings*/` rule strengthened (`position:absolute; inset:0`) in all 11 files; Chrome+Edge measure the panel at 100% of the layout viewport (741/741 px, 495/495 px). The earlier 5 px gap was the scrollbar gutter, not a layout shortfall.
- [~] Local-model real-prompt verification in browser. Trained (Markov/regression) models: verified with a real prompt in Chrome+Edge (“The cat sat on the mat today.”). HF ONNX generation: verified end-to-end — `Xenova/distilgpt2` classified `onnx`, and `HFModels.generate` returned a real completion (“The capital of France is to be named…”, 56 s incl. runtime load) through the shipped code path. WebLLM catalog models (all `q4f16_1`): engine loads but headless SwiftShader WebGPU has no `shader-f16` feature (adapter feature list captured), so generation cannot complete in headless emulation; the app surfaces the exact browser reason in the UI instead of failing silently. On GPU hardware Chrome exposes `shader-f16`; the remaining step is a headed run on a real GPU, which this headless session cannot provide.
- [~] Browsers: Chrome ✓ (full suite PASS), Edge ✓ (full suite PASS), Firefox ✗ not installed (blocked, see (a)), WebKit/Safari — no native engine on this Windows machine; code uses standard APIs + feature detection only.
- [x] No regressions: 9.0 loads with 0 pageerrors in Chrome+Edge; lessons library shows the 20-lesson shelf (1,956 cards total after the orphan merge); see evidence log.

## Leftovers finished 2026-12-20 (from sections (b)/(c) and Appendix A)

- [x] Orphan merge: 4 catalogue cards added to `lessons.html` (1,952 → 1,956 cards; `mainspring_power_reserve`, `escapement_balance_wheel`, `book_design_layout`, `history_printing_press` with meta rows). `quiz_pools/book_design_layout.js` partitioned 320 → 300 QUIZ_EXTRA + 20 OPEN_POOL (was the one pool with open items misplaced). Note: `mainspring_power_reserve` pool is 295/20 (5 short of 300) — left as authored, not padded with fabricated questions.
- [x] Lessons display (direction #2 display clause): the shelf already paged at 20 via `assets/site.js`; it now samples 20 in random order from the 100 most recommended on the untouched default view (`shelfSample` in `render()`), reverting to ranked order on any filter/search/sort/Show-more. Verified: exactly 20 visible cards in Chrome+Edge.
- [x] `about.html`: workspace hrefs repointed to `9.0.html` (timeline anchors for 8.7/8.9 kept pointing at their own versions), `v8.7` pill → `v9.0`, stale labels (“Open workspace 8.7”, “Version 8.7”) → 9.0, “Local AI models are coming soon” replaced with shipped-behaviour copy.
- [ ] Still open: theme default split (workspaces light vs lessons dark — needs Tianyi's call, see (d)); direction #9 “delete from this computer” (target never named — needs Tianyi); exhaustive every-lesson half-window h-scroll run (sampled only, see (c)). WebLLM on real GPU is now verified (see table below).

## Parallel re-verification (2026-12-20, 8 Spark browser agents + lead, Chrome/Edge only per Tianyi)

Every slice below was run live in headless browsers against the served workspace; no failures, no code fixes needed.

| Slice | Result | Key evidence |
|---|---|---|
| 8.0–8.4 (5 versions) | 20/20 PASS | Clean loads (0 pageerrors); `#playground-panel` + `#hf-panel` mount in sandbox; Settings rect == viewport on all five |
| 8.5–8.8 (4 versions) | 20/20 PASS | 0 pageerrors; `#side-tools` absent; topbar tools present; playground/HF mount; Settings full-screen (modal display none→flex verified, not just geometry) |
| 9.0 chat | 5/5 PASS | Sidebar = New chat/Documents/Conversations, zero tool links; composer send “what is 2+2?” → real reply “2+2 = 4”; topbar collapse/expand toggles |
| Playground deep (9.0) | PASS | Markov model → “[T1] The cat sat on the mat.”; regression model fit y=2x+1, x=10 → 21.0000; `explain_term` + `convert_units` (1 km = 1000 m) real results; exactly 40 tool chips |
| HF deep (9.0) | 5/5 PASS | `search('gpt2')` → 30 ids; `search('')` → `[]`; Qwen2.5-7B classify `runnable:null` + reason; tiny-random-gpt2 download (10 files, 12,512,611 B) → registry + cache, delete empties registry; panel renders 30 rows. (Agent note claiming the disk copy lacked the `hf_models.js` tag was a misread — static server injects nothing; disk verified to contain both script tags.) |
| Lessons deep | 6/6 PASS | Exactly 20 visible; second load shows a different sample (randomness confirmed); Show more 20→120; search “momentum” → 16 matching; 4 orphan cards in DOM; `book_design_layout` quiz opens and expands Q1, 0 pageerrors |
| Games/tools regression | 5/5 PASS | 95-game library renders; Snake canvas + live HUD; Compose/Rephraser/Solver tabs clean; solver computed F∥ = 49.0500 N; 0 pageerrors session-wide |
| Homepage routing | 5/5 PASS | 8 workspace anchors → `9.0.html`; timeline anchors keep their own versions; pill `v9.0`; no “coming soon”; returning-visitor cookie routing verified |
| Edge rerun (full suite) | 15/15 PASS | Same checks as Chrome incl. trained-model answer, HF search/classify, shelf=20, orphans |
| WebLLM on real GPU (lead, headed Chrome) | PASS | Adapter exposes `shader-f16`; `SmolLM2-360M` real prompt “What is 2+2?” → “4” (91 s incl. one-time download/load) — closes the headless-emulation gap noted above |

## Wave 2/3 (2026-12-20 → 12-24): games, v9.1, lessons, brain, audio — incremental commits on `main`

| Item | Commit(s) | Verification |
|---|---|---|
| 9.1 Games trio + library filter | `e94c79a2` | Edge: exactly 3 panels (classifier, RPS Markov, 4D TTT); library 295 games, chips ≥5 only + “More categories (56)” |
| 200 physics XL | `e94c79a2` | 20 engines × 10 variants; sampled games play levels, 0 errors. Caveat: variants share archetype engines (tuning/themes differ) — not 200 bespoke mechanics |
| Pinball fix | `1ca3a709` | 2 root causes, 5 lines: Space auto-repeat wiped charge; Lite launch 570 < 846 needed + mirrored right flipper. Autoplay: launches/strikes/scores/drains, 0 pageerrors |
| Game audio | `e7e19552` (games_audio.js) | Defaults `{sfx:false,music:false}`; per-game seeded loops 365–427 s; toggles persist; Fullscreen/Maximize in all 295 wrappers; Chrome probe PASS (silent defaults, real-click music run) |
| Code WS (VS Code-like + Agent mode) | `cd34dab0`, `c4b64509` | Virtual-FS shared with `fs_*` tools; 13/13 stub smoke; Agent-mode tool-fence steps; homepage tab parity |
| Builder studio | `5e9ee1eb`, `f83091cb` | Studio primary (6 steps, sticky bar, sample), legacy demoted; skeleton-true generation (lesson + 300/20 pool + card); HTML upload parse/template |
| Topbar + Offline/Mode badge | `d79adbf6` | Home/Builder/Manual removed; Lessons far-left plain; manual in Settings; `fa-sliders` vs sun/moon; two-line badge (Edge-verified) |
| Theme | `04719dec` | Per-version keys, dark default, saved wins, 9.1 legacy fallback only; Edge fresh=dark, saved-light wins |
| Brain/compose | `03f11df7`, `bd9049c9` | compose 2.0 MB (pools 38/36/50, distinct openers, dedupe, math guard), offline KB 2,530 intents, humanizer SYN 1,809; harnesses 17+13 PASS. Ambition honesty: 90–95 MB/45–50 MB raw-text targets NOT met — real combinatorial content, not padding |
| Lessons growth | `bd9049c9`, `517220f8`, `28a30e4f`, `3c1cc38d`, `298ea4a8` | Files 2,470, cards 2,469 (parity exact excl. `template.html`); +513 over baseline. Generated batches validated 300/20; browser sample 7/8 PASS (ac pool 264/61 pre-existing bespoke = known exception) |
| AI figures | `4bef188e`, `c30ca0da` | Inventory: 13,539 static figures (all `<figure>`s static; sims live outside figures); manifest-driven swap with HTML fallback; 4 generated PNGs live; 94-prompt batch written; remainder staged via PROMPTS.md |
| Homepage | `fc650a23` | Tangent horizontal through point; 9.1 current + More versions; counts synced (2,294 at sync time; lessons now 2,469 — re-sync needed after F1) |

Still open: exhaustive every-lesson half-window h-scroll run; theme default needs no action (implemented per reconfirmation); Dec 5 “delete” target still unnamed; full 13,539-figure AI rollout staged (mechanism + prompts + first 6 PNGs done).

## Corpus expansion close-out (2026-12-24)

- Chatbot corpus: **96,086,125 bytes / 261,290 entries** (`a60a44f6`): 16 lesson-mined shards (slots G–V), 9% dedupe, idle-deferred load (chat answers from baseline 2,530 first; full count in ~27 s local), prefix-indexed matcher 38–82 ms; harness 10/10, browser-verified 9.0/9.1 0 errors. Caveats: ~1.1 GB heap with all shards resident (low-end devices unverified).
- Humanizer: **543,488 bytes** (`41c64396`): SYN 2,847 / TELLS 6,550, stoplist-protected, harness 5/5. The 45–50 MB target is documented unreachable from real attested variation in this corpus (~7,300 supportable entries) — no padding applied.
- Figures: 23 generated PNGs live (AC circuits ×4, acids/bases ×7, CRISPR ×8, Bayes ×4) (`ffa3b8f0`); swap verified PASS in Chrome+Edge incl. blocked-PNG fallback (CRISPR 7/7 swapped + fig8 SVG intact; HTML figure kept, 0 pageerrors, no broken images). One garbled-fraction render was rejected and regenerated with decimals — wrong figures are never manifested. Lessons 2,577 cards after batch H (`645f6377`). Lessons now 2,517 cards (batch G `d3ad706a`: Bryophytes, Plankton, Herpetology). **Scroll sweep COMPLETE: 4,922/4,922 checks (2,461 pages × 1920/960 px), 0 horizontal-overflow offenders, 9 page-errors in 5 lessons — all 5 fixed with one-line root-cause changes (`68b78ce9`: meta-typo favicon 404; dropped `L` param ×4) and re-verified clean.** Remaining figure rollout (~13.4k) continues via PROMPTS.md manifest pipeline.
- Figures now **35 PNGs live** (Bayes completed ×8 `9a264ca5`; Arrays & Strings ×8 `a25295f8`/`f0e5d1d3`); swap verified 8/8 in Chrome+Edge for `arrays_strings` and `bayes_theorem` (1536 px images, 0 errors, captions kept). One garbled doubling-diagram render (fig7) was rejected and regenerated — manifest discipline holds.
- **New find + fix (`b6147d52`):** the original sweep tested 1920/960 px only; at 721–860 px the lesson header nav overflowed (`.theme-toggle` at right 754 vs viewport 731 on `arrays_strings`). Added an 860 px nav-collapse rule to all 2,589 lessons (2 files lacked `</head>` and got the rule before `<body>`; `template.html` has no header toggle and was left alone); re-verified no overflow at 746 px in Chrome+Edge.
- Homepage counts re-synced to the 2,577-card catalogue (`c8a4b808`: `about.html` meta + `9.1.html` meta/search-tool text; historical 6.x–9.0 counts untouched).
- Figures now **51 PNGs live** (Climate Change ×8 `58bc7e93`/`25632bf9`; Age of Exploration ×8 `33bbd4e5`/`4442e0e6`); swap verified 8/8 Chrome+Edge for `climate_change_evidence` and `age_exploration` (0 errors, captions kept, no overflow). Two bad renders rejected this stretch (garbled doubling indices; map missing “1498 Calicut”) and regenerated. Note: one QA-server death mid-run surfaced the service-worker's offline fallback page (“Offline: Resource not available in cache”) — correct behaviour when the server is down, not a site bug; server restarted and verification passed. Figures now **73 live**: Behavioral Economics ×8 (`84f4d10f`/`e2d641b1`), Economic Geography ×8 (`0b914515`/`839eb586`), Additive Manufacturing ×6 (`fd87fd80`) — all swap-verified Chrome+Edge (0 errors, captions kept, no overflow; caption check in the verifier now follows the per-lesson figure count). One garbled “lamλda” render rejected and regenerated. Next in PROMPTS.md queue: Epistemology.

## Humanities sim relevance campaign (2026-12-24, per Tianyi: “some of the sims in humanities topics still super irrelevant”)

Three Wonder/Spark audit agents sampled 54 humanities lessons; a fingerprint agent then searched all 2,589 lessons for shared generic engines. Findings and fixes (all browser-verified Chrome+Edge, metrics move with sliders, 0 errors):

- **Era-tracker sine-bar widget (byte-identical in 10 history lessons; canvas showed only “era tracker · year N”, E1–E6 waves):** replaced in all 10 with dated-event tradeoff models using each lesson's own sliders/metrics — Athens (`2f971f0a`), Byzantium (`b4fea1d4`), Han China, Medieval feudalism, Mesopotamia, Mughal India, Ottoman Empire, Reformation, Renaissance humanism, Rome (`dcf69824`). `era tracker` now occurs 0 times in `lessons/`.
- **Target-band exponential widget (byte-identical in 15 craft/science benches; generic “units / over target / building” readouts):** 11 had the curve shape backwards or meaningless (falling shadow/pressure/pH drawn rising) — replaced with real process models (`0fc8bf92`: sundial cotangent shadow, barometric exponential decay, ADH accumulation, paper permanence, pH fall, firing cone, lay curve, roast loss, fulling shrinkage, cheese moisture, honey centrifuge yield); remaining 4 got real metrics (`1beefa38`: bread gas rate, silk gum loss, syrup stage, Form V temper window with correct cool/rewarm sliders).
- **Playback-only timeline scrubbers (10 history lessons; sliders changed only speed/trail):** 7 upgraded with causal sliders that move metrics and shift gated events (`c687c7aa`: slave-trade demand/patrol/mortality, industrial coal/capital, WWI tension/mobilization, Cold War aid/security, Russian war/bread, Meiji reform/military, Napoleonic conscription/coalition). Crusades, American Revolution, Viking Age kept as timelines (sequence is the pedagogy; auditor verdict KEEP).
- **Economic Geography main lab** got a real gravity trade model — distance + tariff sliders, trade index 45 at 3,000 km → 7 at 11,000 km (`245c0439`).
- Independent Spark spot-check (Chrome): Han, sundials, slave trade, economic geography 4/4 PASS, no banned generic strings anywhere on the pages. Zero-sim audit: **0 humanities lessons lack a sim** (704 broad-humanities lessons all ship one; no hero badge overclaims).
- Literary WEAK sims now rebuilt as non-simulation interactives (Tianyi approved creative replacements, then “yes do the lesson sim fixes”): Chaucer travel widget → **Tale-and-Teller Matcher** (12 pilgrim buttons, estate/tale/genre/satire panel, quits chain; `9dc0620a`); Brontë weather widget → **Three Sisters, Three Worlds** explorer (Charlotte/Emily/Anne panels + compare strip; `5494ee40`); Chekhov mood mixer → **Chekhov's Gun Checker** (mark each conspicuous detail pays-off/never-returns, verdict names what to cut); Aesthetics phi explorer → **Four Judges of Beauty** (Plato/Hume/Kant/Sublime verdict cards per artwork) (`6d6105ba`). All verified Chrome+Edge: clicks change panels, 0 errors, old slider labels gone.
- Incomplete-lesson sweep: catalogue actually links **2,589/2,589 lessons** (only `template.html` unlinked, correctly); the 12 emergency/rescue lessons flagged by a double-quote-only regex are complete and linked via single-quoted cards. The one real defect — `computer_vision_robotics.html` missing its closing `</body></html>` — was completed (`1e629ae4`), not deleted: no complete lesson was thrown out, and no incomplete lesson remains. Lesson-generating agents: none running (agent list empty); generation stays stopped.
- Figures: **92/92 PROMPTS.md batch complete** — Epistemology ×8 (`9cde9fd7`), Audio Editing ×6 (`2a6454e3`), AC Circuits completed ×8 and Acids completed ×8 (`9a472aa9`); swaps verified Chrome+Edge (audio 6/6, AC 8/8, acids 8/8, epistemology 8/8). Per Tianyi's instruction, lesson generation is now STOPPED: no new lessons were generated in this stretch — only figures for existing lessons and sim fixes — and everything is committed and pushed.
- Figures batch 2 (PROMPTS2.md, 12 lessons / 76 figs): **complete, 168 live** — Administrative Law, Advertising, Aerodynamics (CL 0.5 source fix `bee60252`), Agatha Christie, AI Ethics (82.5% accuracy), Air Navigation (030/330 bearing fix `11f1441b`/`86d0f6c7`), Alcohols, American Civil War (7-by-Sumter fix `9562d01a`), Ancient Egypt Civilization, Animal Behavior, Anthropology (Aunt labelled r=1/4 in the new figure), Archival (`ff6a9bc5`). Every lesson swap-verified Chrome+Edge (1536 px images, captions kept, 0 errors, no overflow); independent Spark spot-audit re-verified 3 lessons on both browsers. Hooked-but-unmanifested hooks degrade safely (HTML figure stays), verified.
- Figures batch 3 (PROMPTS3.md, 12 lessons / 84 figs, hooked `4fa7ddc2`): in progress — Ancient Egypt ×8 (`e0537b96`), Chaucer ×6 (`6fd21063`), Aquinas ×6 (`1722b637`), Cell Structure ×8 (`a43d94f4`), Chemical Bonding ×8 (`86ef1d6d`), Black Holes ×8 (`7c7829ef`), Boolean Algebra ×8 (`cfc67907`) all manifested and Chrome+Edge verified (**220 live total**). Batch-3 prompts fact-checked by two Wonder agents (2 genuine errors fixed in PROMPTS3: Thebes spelling, reed sign i). Remaining batch-3 (big_o, actuarial, biodiversity, business_strategy, agriculture) plus batch 4 (12 lessons / 74 figs, hooked `b5cbd986`, PROMPTS4.md fact-checked clean except documented extraction truncations) were generated by Muse Spark figure agents (two workflow tranches, 17 agents, each image visually label-checked by its agent) per Tianyi's routing instruction; the lead manifested, Chrome+Edge swap-verified and committed each lesson. **Batches 1–4 complete: 326 live figures across 36 lessons** (final commits `bb6fd9d6` batch 3 complete, `40ee44d5` batch 4 complete). Known accepted cosmetic notes from Spark reports: thousands separators in Big-O fig2, spelled-out "percent" in Business Strategy fig3–4, extra decorative sub-labels on a few charts; the one reported garble (AGN fig1 "H-alpha") was re-inspected by the lead and renders correctly. Static-figure pool remaining after batch 2: ~15,969 — the rollout beyond batch 4 is staged, not complete.
- Figures batch 5 (PROMPTS5.md, 12 lessons / 74 figs, hooked `e4968874`; prompts fact-checked clean): **complete, 400 live across 48 lessons** (final commit `80d0e0f7`). Spark spot-audit of 12 batch-3/4 images found one real defect (Big-O fig8 duplicated "1 Myr" tick); two regeneration rounds fixed it and a stray "36 yr" point label, lead re-read the final PNG and browser-verified the lesson (`94ea6b36`). Three batch-5 text defects (Algebraic Number Theory fig4/fig5 sqrt(-5) spellings, Alkenes fig1 title glyph) were regenerated clean before manifesting; other accepted notes are cosmetic (extra clarifying words, Greek chi rendering, decorative extras).

_Evidence for each checked item is appended below as work completes._

---

# Appendix A — Planner audit (Wonder, 2026-12-20): all 25 directions vs files

HEAD `df589ec`, remote == local. Statuses: DONE-VERIFIED / DONE-UNVERIFIED (code exists, no runtime proof) / PARTIAL / NOT-DONE.

| # | Date (2026) | Direction (short) | Status |
|---|---|---|---|
| 1 | 11-29 | Nav home/Lessons topbar, dark-default, compose+humanizer 5×, math-guard | PARTIAL — nav done; theme contradicts (workspaces light, lessons dark, one shared `anthocyan_theme` key); “5×” unverifiable, no baseline |
| 2 | 11-30 | Lessons 20-from-100, +100 lessons, quiz/open-pool overhaul | PARTIAL — quiz engine verified (`quiz_engine.js` `PER_SECTION=5`, `OPEN_POOL` 2-from-20+, AI grade loop); display NOT-DONE: `lessons.html` renders all 1,940 cards, `lessons_engine.js` `slice(0,160)` not 100, no 20-limit. Pools verified: 1,955/1,956 tracked pools contain `OPEN_POOL` |
| 3 | 11-30 | Unlimited keys, list-models-from-key, type-to-search | DONE-UNVERIFIED — `ai_settings.js` datalist/autocomplete, `model_catalog.js`; live key→list fetch never exercised |
| 4–5, 8, 11, 13, 15, 17–19, 21–22 | — | “continue / many agents / ember-only” | DONE-UNVERIFIED — process directions, no repo-verifiable deliverable |
| 6–7 | 11-30 | 5,000 formulas realism + accuracy stop-rule | DONE-UNVERIFIED — 5,035 claimed; no countable registry (only `offline_kb_v89.js` `KB_FORMULAS_ADD`) |
| 9 | 12-05 | “delete from this computer” | NOT-DONE (ambiguous) — target never named; only scratch cleanup evidenced. **Needs Tianyi to name the target; nothing deleted.** |
| 10 | 12-06 | Don’t-stop; theme remembers preference, future-not-past | PARTIAL — persistence ships, but default is light (vs #1) and the shared key leaks into past versions |
| 12 | 12-06 | Gemini-style chat, collapsible bars, Lessons special-left, `AI_Website_Modifier`→homepage | DONE-UNVERIFIED — markup matches (`#chat-sidebar`, `toggleTopbar()`); modifier present (`about.html` `#ai-website-modifier`); behaviour not browser-exercised. Superseded in part by 2026-12-20 Step 2 (tools out of sidebar) |
| 14 | 12-09 | Fix irrelevant sims, +50 sparse-area, verify no broken sims | PARTIAL — growth shipped; verification only sampled (128/60/120), wrong-topic sims still found at `df589ec` |
| 16 | 12-10 | Double lessons (rarer topics), commit+push first | PARTIAL — push discipline holds; 1,957 files / 1,940 cards, but 4 wave-21 lessons unmerged (see (b)) |
| 20 | 12-12 | Verify EVERY lesson/page, no h-scroll (normal + half window) | PARTIAL / over-claimed — sampled screenshots only; no exhaustive run exists |
| 23–24 | 12-16 | Games ultra quality/complexity, incl. new games | DONE-UNVERIFIED — `46a7bda` 49 games rebuilt; quality not play-tested. (`games/games_library.js` exists and is the file `9.0.html` loads; no missing-file issue.) |
| 25 | 12-17 | Random-120 audit, fix all affected | DONE-VERIFIED (sample) — `df589ec`: 1,616-lesson sweeps, 63 fixes, 3 pools→300/20; orphans explicitly excluded |

## Appendix B — Extra contradictions found 2026-12-20

- `about.html` says “Local AI models are coming soon” while `ai_hub.js` already ships `downloadedLocals()` — stale copy, fix with the v9.0 repoint.
- Totals mismatch: 1,957 lesson files vs 1,956 pools vs 1,940 catalogue cards (4 orphans + 1 pool-less lesson).
- Direction #9 (“delete from this computer”) stays open until Tianyi names what to delete.
