# Omnibot — Anthocyan AI (currently v8.7)

Static, offline-first learning site + workspace. No build step: open `about.html`
(homepage) or `8.7.html` (workspace, current version) directly. All logic is vanilla JS in-repo.

## Current version: 8.7 (December 2026)

Significant progress over 8.6, verified before bump:

- **Agentic coding workspace**: the Code Lab (Sandbox tab) gains an autonomous agent routed through Settings (the “Agentic coding” feature — any cloud key or downloaded offline model, per-task on/off and model choice like every AI feature). Describe a task; the agent plans, edits the editor, runs the code, reads the output and iterates up to 5 rounds. Every edit lands in the editor first. Available in the 8.7 workspace file.
- **Document-scroll layout**: the workspace page scrolls as one document again; the © footer bar is visible only at the very bottom. At most two scroll layers anywhere (page + one pane); parallel panes kept.

- **190 new lessons (638 total)** across the thinnest subject areas, registered
  in the library catalogue with honest minutes, chapters, sim and question
  counts. Every lesson carries a central `lesson-data` block (quiz published
  to the engine via the QUIZ bridge in `ui_patch_loader.js`).
- **Pool deepening programme**: final-test pools expanded library-wide toward
  300+ sectional questions (equal per-section draw, randomized) + 20+
  open-response tasks with steps/components/criteria summing to maxScore;
  duplicates removed, criteria sums audited pool by pool. Open responses
  support text, image upload/camera and the drawing pad, with revise/resubmit
  and optional AI grading before the solution is revealed.
- **Hands-on lesson audit**: all 638 lessons browser-tested (sims, diagrams,
  quizzes, open-response flow). Central repairs in `ui_patch_loader.js`:
  long equations auto-fit instead of horizontal scrollbars, sim Reset restores
  slider start values, slider min/max clobber repaired from each lesson's own
  spec, dead QUIZ engines bridged to the final test.
- **AI everywhere re-verified**: chat and every AI tool route through the AI
  Hub (per-feature model routing, personal intelligence); small offline model
  loads and degrades cleanly where WebGPU is unavailable.
- Counts: 5035 formulas (solver-gated, 0 dupes), 638 lessons, 592 intents.

## Prior version: 8.5 (December 2026)

- **Gemini-style chat**: left sidebar with New chat, expandable Tools /
  Documents / Engine sections and Conversations pinned at the bottom; the right
  side is the full chat. All ids/handlers preserved (`switchTab`,
  `createNewChat`, history/doc lists, personality, memory).
- **Lessons first**: moved to the very left in a spotlight emerald pill in the
  top nav and at the top of the sidebar Tools; `switchTab` no longer wipes nav
  link styling.
- **Collapsible chrome everywhere**: chat sidebar collapses to full-width chat;
  top bar collapses on every page (workspace + about/lessons/manual/builder +
  all lessons) via `ui_patch_loader.js`, with state persisted in
  `anthocyan_chatside` / `anthocyan_topbar`. 8.5 manages its own header
  (`data-chrome-collapse`); past versions before 8.2 unaffected.
- **AI Website Modifier on the homepage**: the `UICustom` panel
  (`ui_custom.js`, found in-repo — no such standalone file existed) embedded in
  a new `about.html` section with Tailwind-free element CSS for both themes.

## Prior version: 8.4 (December 2026)

- **Formula library: 5035 unique entries, 0 dupes** (`offline_nlmath.js`,
  `NLMATH_FORMULAS`), every entry solver-gate verified (seeded auditgate for all
  unknowns + exact + normalized-rename checks), e2e suite 15/15 green, routing
  probes 18/18. Ranked NL routing, chaining, typo-tolerance from 8.3 unchanged.
- **Lessons: 448 (+60)** with regenerated `lessons.html` catalogue (448 cards,
  counts verified). Every new lesson ships a 300-question sectional pool
  (6 sections × 50) + 20 open-response tasks with criteria summing to maxScore;
  all 60 pools audited green (counts, schema, dupes, sums, answer-spread).
- **149 lesson-data blocks** injected/verified (60 new + 89 older lessons that
  lacked them); minutes + card stats recomputed honestly everywhere (fixes the
  card display-minutes bug and the `~MIN70` template tokens).
- **7.x readability restored**: 7.0/7.1 compose-panel controls and genre pills
  moved to theme-aware colors (dark pixel-identical to the 6.x aurora scheme);
  all tabs verified readable in light + dark via screenshots. 8.x dark verified
  already 6.x-aligned; defaults kept (6.x/7.x dark, 8.x light); theme setup
  untouched.
- **Quiz engine re-verified**: per-attempt answer shuffling (data bias can't
  leak), multi-select `ms` type, open-response 2-of-20+ flow with
  criteria-after-submit, revise/resubmit, AI grading hooks, personal-intelligence
  recording, instant comprehension vs timer + deferred test feedback.
- **AI everywhere verified working**: BYOK keys, offline model download/routing,
  per-task model selection in Settings, setup hints with never-ask-again No path,
  free-offline-AI homepage section.
- **Intents: 592 unique** (`offline_intents*.js`), identity queries answered.

## Version history

- **v8.7** (Dec 2026): agentic coding workspace in the Code Lab; document-scroll layout (footer only at page bottom, max two scroll layers). Workspace file: `8.7.html`.
- **v8.6** (Dec 2026): 638 lessons, final-test pools deepened library-wide toward 300 sectional + 20 open-response per lesson,
  full lesson audit with central sim/quiz repairs. Workspace file: `8.6.html`.
- **v8.5** (Dec 2026): Gemini-style chat, Lessons first, collapsible chrome,
  homepage AI Website Modifier. Workspace file: `8.5.html`.
- **v8.4** (Dec 2026): 5035 formulas, 448 lessons with full pools, 7.x
  readability fix. Workspace file: `8.4.html`.
- **v8.3** (Dec 2026): math-engine intelligence upgrade, 4306 formulas,
  388 lessons. Workspace file: `8.3.html`.
- **v8.2**: AI Hub (14 features), 5x writing engine, dark by default, 292 compose
  domains, humanizer v2, multimodal chat, Code Lab, manual, 300 lessons.
  Workspace file: `8.2.html` (reconstructed from v8.3 minus v8.3-only changes).
- **v8.1 and earlier**: workspace files `8.1.html`, `8.0.html`, `7.1.html`,
  `7.0.html`, `6.0–6.4.html`, all linked from the version timeline on `about.html`.

## Standing rules for agents (user directives — always in force)

1. **Version bumps = NEW FILE, never rename/overwrite**: when significant progress
   over the current version is made, copy the current workspace page to the new
   version filename (`8.4.html`, …), put the new work there, and leave every old
   version file (`8.3.html`, `8.2.html`, …) untouched and functional. Then bump
   the minor version everywhere it appears (title/pills in the NEW file,
   `about.html`, `lessons.html`, `manual.html`, `builder.html`), repoint
   current-version links at the new file, link the new file from the homepage
   timeline, and update this README. Cosmetic-only work does not earn a bump.
2. **Correctness first**: fix root causes; never fake counts or pad the library
   (no renames, rearrangements, special cases, placeholders, wrong-but-solvable
   entries). Report honest verified counts.
3. **Formula admission gate**: every new entry must pass the seeded solver-gate
   for ALL unknowns (`auditgate.mjs` logic) + exact-dupe + normalized rename
   check against a fresh dump. Stop adding formulas the moment accuracy would
   suffer (uncertain constants/forms); report the honest count instead of
   padding to a target.
4. **Verify by execution**: `node --check` on touched JS, recount uniques/holes,
   rerun the 15/15 e2e suite (`nle2e3.mjs` pattern) and the routing probes.
   Never claim green without running.
5. **Large files**: NEVER push files >100 MB (LFS bandwidth). Keep big artifacts
   untracked/gitignored or pull-as-needed from online sources. Delete big
   testing downloads when done. (Known: `Intelligence/node_modules` SWC binary
   ~130 MB is untracked/ignored/reinstallable — do not commit. The user's ~1.6 GB
   file lives outside this workspace — leave it alone.)
6. **Temp hygiene**: all scratch/probe scripts go in `$env:TEMP`, never in the
   repo; delete testing files when done.
7. **Shared workspace**: parallel agents edit disjoint areas. Library edits go
   through ONE serial gatekeeper flow (read → verify → single fast write);
   never clobber live writers; recount after every write (OneDrive sync can
   serve stale reads — same-process read-back is authoritative).
8. **Theme/coloration**: workspace pages load the Tailwind CDN EXACTLY ONCE with
   `darkMode: 'class'` set after it (a duplicate CDN load silently resets to
   media mode and breaks the theme toggle). Defaults: 6.x/7.x dark, 8.x+ light
   (toggle kept). Dark coloration matches the 6.x aurora gradient; body text
   stays near-max contrast (slate-100 on `#020614`, slate-900 on `#f8fafc`).
   Theme MUST always persist the user's choice (both `anthocyan_theme` and
   `omni_light_mode` keys) on the current and all future versions; never
   retrofit theme behavior into past version files.

## Key files

| Area | Files |
|---|---|
| Math NL + formula library | `offline_nlmath.js` (`NLMATH_FORMULAS`, `rankedSolve`, `chainSolve`) |
| Intent engine (592) | `offline_intents.js`, `offline_intents_a/b/c/d.js` |
| App shell / homepage | `8.7.html` (current workspace), `about.html`, `lessons.html`, `manual.html`, `builder.html` |
| Lessons + pools | `lessons/*.html`, `quiz_pools/`, `quiz_engine.js`, `lesson_builder/catalog.json` |
| AI Hub + settings | `ai_hub.js`, `ai_settings.js`, `ai_help.js` |
| Writing engines | `compose_data.js`, `humanizer.js`, rephraser (in `8.7.html`) |
| Verification | e2e suite + routing probes (scratch copies under `$env:TEMP`) |
