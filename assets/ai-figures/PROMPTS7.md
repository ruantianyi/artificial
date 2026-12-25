# AI figure prompts — batch 7

How to use: generate one PNG per prompt, exactly 1600x900 px (16:9, matches the 800x450 figure frame at 2x).
Save it as `assets/ai-figures/<key>.png` using the key under each heading, then add `"key": "<key>.png"`
to `assets/ai-figures/manifest.json`. List ONLY files that exist. Figures with no manifest entry keep their HTML art.

Global style (applies to every prompt below unless the prompt overrides it):
- Flat, clean educational vector-diagram look on a white background, thin gridlines where a plot is shown.
- Sans-serif labels (Inter-like), dark slate text (#0f172a), one accent color per data series.
- All text spelled EXACTLY as listed under "Must show"; no extra words, numbers, logos, or watermarks.
- No photorealistic faces or hands; abstract human silhouettes only if the scene needs people.
- High contrast, readable when displayed 800 px wide.

---

## Lesson: Animation History and Techniques · Anthocyan AI Lessons

File: `lessons/animation_history_techniques.html` · Subject: Film &amp; Media Studies · Static figures: 6

### animation_history_techniques-fig1 → `animation_history_techniques-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Milestones from parlour toy to public show: the 1825 thaumatrope, the 1832 phenakistoscope, the 1867 zoetrope patent, Reynaud’s 1877 praxinoscope and 1892 Théâtre Optique, preceded by Muybridge’s 1878 twelve-camera motion study.".
Meaning: Timeline from the 1825 thaumatrope through the 1832 phenakistoscope, the 1867 zoetrope patent, the 1877 praxinoscope, Muybridge’s 1878 twelve-camera horse study, to Reynaud’s 1892 Théâtre Optique projections
Must show (exact spelling, values, and units): "Six inventions between toy and cinema"; "optical toys and motion studies, 1825–1892"; "1825"; "thaumatrope"; "disc spins"; "1832"; "phenakisto-"; "scope discs"; "1867"; "zoetrope"; "patented"; "1877"; "praxino-"; "scope mirrors"; "1878"; "Muybridge"; "12 cameras"; "1892"; "Théâtre"; "Optique shows"; "1892: Reynaud projects painted animation to a paying Paris audience"; "phi phenomenon (1912): the brain builds motion between samples — no retinal smea".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_history_techniques-fig2 → `animation_history_techniques-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Snow White at 83 minutes and 24 fps projects 119,520 frames; shot on twos it needs 59,760 unique drawings — the arithmetic behind every cel-era budget.".
Meaning: Bar chart comparing 119520 projected frames for an 83 minute feature at 24 frames per second with 59760 unique drawings when shot on twos
Must show (exact spelling, values, and units): "How many drawings does a feature need?"; "Snow White (83 min) at 24 fps, 1937"; "119,520"; "projected frames"; "59,760"; "drawings on twos"; "shooting on twos halves the unique drawings: 59,760 instead of 119,520"; "before retakes, tests and colour tries — a real cel feature needed far more pape".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_history_techniques-fig3 → `animation_history_techniques-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 At 12 poses per screen second, a 30-second stop-motion passage needs 360 poses, a 90-second passage 1,080, and three minutes 2,160 — why skeleton armies took months.".
Meaning: Bar chart of stop motion poses needed: 360 for 30 seconds, 1080 for 90 seconds and 2160 for 3 minutes at 12 poses per second
Must show (exact spelling, values, and units): "Stop motion is paid for in poses"; "poses needed at 12 per second (on twos, 24 fps)"; "360"; "30-second fight"; "1,080"; "90-second fight"; "2,160"; "3-minute fight"; "every extra screen minute at 12 poses per second adds 720 poses to pose, check a"; "replacement parts (mouths, hands, heads) are built beforehand and swapped in — t".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_history_techniques-fig4 → `animation_history_techniques-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 A 22-minute episode needs 31,680 drawings at full rate, 15,840 on twos and only 10,560 on threes — limited animation’s founding bargain.".
Meaning: Bar chart of unique drawings for a 22 minute episode: 31680 full, 15840 on twos, 10560 on threes
Must show (exact spelling, values, and units): "A 22-minute episode, three ways"; "unique drawings needed at 24 fps projection"; "31,680"; "full (24 per second)"; "15,840"; "on twos (12 per second)"; "10,560"; "on threes (8 per second)"; "on threes cuts the drawing count by two thirds — the saving that made weekly tel"; "held cels and reused cycles cut further still; the audience learns to read still".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_history_techniques-fig5 → `animation_history_techniques-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 A tween between keys 48 frames apart fills 47 evenly spaced in-betweens — the computer version of the in-betweener’s exposure-sheet arithmetic.".
Meaning: Tween diagram: seven evenly spaced in-between positions between two key drawings 48 frames apart, each step 11.25 pixels
Must show (exact spelling, values, and units): "Computers fill the gaps evenly"; "two keys 48 frames apart · 49 poses · 47 in-betweens drawn by interpolation"; "key frame 0"; "key frame 48"; "equal steps of 11.25 px per frame span a 540 px move"; "linear tween: position = start + (end - start) x frame / 48"; "classic animators drew the same in-betweens by eye on the exposure sheet".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_history_techniques-fig6 → `animation_history_techniques-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 A 117-minute feature needs 168,480 unique drawings at full rate but 84,240 on twos — Spider-Verse plays the two rates against each other as style.".
Meaning: Bar chart of unique drawings for a 117 minute feature: 168480 at 24 per second, 84240 at 12 per second, 56160 at 8 per second
Must show (exact spelling, values, and units): "What mixed frame rates save"; "unique drawings for a 117-minute feature"; "168,480"; "full 24 per second"; "84,240"; "twos 12 per second"; "56,160"; "threes 8 per second"; "shooting on twos halves the unique drawings; directors now choose the rate per s"; "real-time engines and AI assistants cut waiting and cleanup time, not the need f".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Animation Principles · Anthocyan AI Lessons

File: `lessons/animation_principles.html` · Subject: Art &amp; Music · Static figures: 6

### animation_principles-fig1 → `animation_principles-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 One second of film: 24 frames carried by 12 drawings on twos, each held for 2 frames. On ones the same second costs 24 drawings.".
Meaning: Film strip showing 25 frames at 24 frames per second held as 12 drawings on twos
Must show (exact spelling, values, and units): "On twos: 12 drawings carry 24 frames"; "24 fps playback, one drawing held for 2 frames (1/12 s each)"; "D1"; "D2"; "D3"; "D4"; "D5"; "D6"; "D7"; "D8"; "D9"; "D10"; "D11"; "D12"; "0"; "2"; "4"; "6"; "8"; "10"; "12"; "14"; "16"; "18"; "20"; "22"; "24"; "1 second = 24 frames = 12 drawings on twos: halved drawing load, same smooth fil"; "On ones each frame is its own drawing: 24 drawings per second".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_principles-fig2 → `animation_principles-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Round, squashed and stretched at equal area: 40 by 40 becomes 80 by 20 on impact. Width and height trade inversely so volume reads constant.".
Meaning: Three balls of equal area: round, squashed wide, and stretched tall
Must show (exact spelling, values, and units): "Squash keeps the area, stretch spends it"; "diameter 40 becomes 80 by 20 when squashed: 40 x 40 = 80 x 20 = 1600"; "round 40 x 40"; "squashed 80 x 20"; "stretched 28 x 57"; "rest"; "impact: area held"; "launch: area held"; "Width trades against height so the volume reads constant: no free area, no rubbe".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_principles-fig3 → `animation_principles-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 A 24-frame action planned pose to pose: keys at 0, 8, 16, 24, breakdowns at 4, 12, 20, and 18 inbetweens between them.".
Meaning: Position chart for a 24 frame action with keys at frames 0 8 16 24 and breakdowns at frames 4 12 20
Must show (exact spelling, values, and units): "Pose to pose: plan the keys, then break down"; "teal = extremes (keys), amber = breakdowns, grey = inbetweens on ones"; "0"; "1"; "2"; "3"; "4"; "5"; "6"; "7"; "8"; "9"; "10"; "11"; "12"; "13"; "14"; "15"; "16"; "17"; "18"; "19"; "20"; "21"; "22"; "23"; "24"; "4 keys + 3 breakdowns + 18 inbetweens = 25 poses across frames 0 to 24"; "Straight ahead invents pose by pose with no plan; pose to pose fixes the story b"; "Staging spends the audience attention on one clear idea per shot".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_principles-fig4 → `animation_principles-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Linear motion against an ease-in-out S-curve over the same move: clustered spacing at the ends reads as slow starts and gentle landings.".
Meaning: Easing curves comparing linear motion with slow in and slow out motion over time
Must show (exact spelling, values, and units): "Slow in and slow out bends time, not distance"; "same start and finish, different spacing: ease-in-out covers 12.5% of the distan"; "linear (constant speed)"; "ease in-out (S-curve)"; "Horizontal axis is time, vertical axis is distance covered: flat ends mean slow ".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_principles-fig5 → `animation_principles-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 A parabolic flight peaking at 120 pixels, with the scarf trailing 6 frames behind the body as secondary action on its own delayed arc.".
Meaning: Parabolic arc trajectory peaking at height 120 pixels with a trailing scarf showing secondary lag
Must show (exact spelling, values, and units): "Nothing in nature travels in straight lines"; "apex 120 px at t = 0.5; height at t = 0.25 is 90 px (4 x 120 x 0.25 x 0.75)"; "apex (t = 0.5, 120 px)"; "scarf lags 6 frames behind"; "The body follows the arc; cloth, hair and tails trail behind it as secondary act"; "y = 4H t(1 - t) with H = 120: rising, hovering at the apex, then falling".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_principles-fig6 → `animation_principles-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 The same leap subtle and pushed: crouch 6 pixels against 18 pixels, a 3x push. Exaggeration enlarges shape while keeping anticipation, arc and timing readable.".
Meaning: Side by side comparison of a subtle lift and an exaggerated leap showing push
Must show (exact spelling, values, and units): "Exaggeration pushes the truth until it reads"; "subtle crouch 6 px versus pushed crouch 18 px: a 3x push with anticipation kept"; "subtle (6 px)"; "timid: the leap barely registers"; "pushed (18 px crouch, 3x)"; "clear anticipation, readable leap"; "same frames, bigger shapes: faster read"; "Solid drawing keeps weight and volume; appeal makes the pushed pose worth watchi".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Arabic Language Foundations · Anthocyan AI Lessons

File: `lessons/arabic_language_foundations.html` · Subject: Language · Static figures: 6

### arabic_language_foundations-fig1 → `arabic_language_foundations-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The word kitab flows without a break because all four letters join both ways, while walad breaks after waw — one of the 6 letters that never join forward. Position, not the isolated picture, decides each shape.".
Meaning: Diagram contrasting the unbroken joining of kitab with the break after waw in walad
Must show (exact spelling, values, and units): "Same letters, different joins: read the seams"; "كتاب"; "kitab (book): every letter joins both ways — no break"; "ولد"; "walad (boy): waw never joins forward — visible break"; "6 non-connectors · 22 connectors · shapes follow position, not memorised picture".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arabic_language_foundations-fig2 → `arabic_language_foundations-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Six signs on one letter do six different jobs: three short vowels, doubling, syllable closing, and the indefinite ending. Long vowels, by contrast, are full letters (ا و ي).".
Meaning: Chart showing one letter ba carrying fatha damma kasra shadda sukun and tanwin signs
Must show (exact spelling, values, and units): "One letter, six jobs: vowel signs on ba"; "بَ"; "ba — fatha (a)"; "بُ"; "bu — damma (u)"; "بِ"; "bi — kasra (i)"; "بّ"; "shadda: doubled"; "بْ"; "sukun: syllable closes"; "بٌ"; "tanwin -un: indefinite".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arabic_language_foundations-fig3 → `arabic_language_foundations-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Root consonants k-t-b stay in order while templates change the vowels and added letters: verb, doer, place noun, feminine place noun and broken plural all come from one root.".
Meaning: Diagram weaving root consonants k t b into templates to form kataba kitab katib maktab maktabah kutub
Must show (exact spelling, values, and units): "One root, many words: k-t-b through its templates"; "ك"; "ت"; "ب"; "root consonants stay in order in every form"; "faʿala → kataba (wrote)"; "fāʿil → katib (writer)"; "mafʿal → maktab (office)"; "mafʿalah → maktabah (library)"; "fuʿul → kutub (books)"; "try every weave in the Root Weaver Lab above".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arabic_language_foundations-fig4 → `arabic_language_foundations-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 In an idafa the first noun drops al- and tanwin while the second stands genitive; an adjective copies gender, number, definiteness and case from its noun — four visible matches.".
Meaning: Diagram of idafa chain and four-feature adjective agreement
Must show (exact spelling, values, and units): "Idafa drops, agreement copies"; "كتاب"; "mudaf: no al-, no tanwin"; "→"; "الطالب"; "mudaf ilayh: genitive"; "الكبيرة"; "adjective copies 4 features"; "Agreement checklist — الجامعة الكبيرة (the big university)"; "gender: ة ✓"; "number: sg ✓"; "al- on both ✓"; "case vowel ✓"; "باب المدرسة: first noun bare, last noun genitive with al-".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arabic_language_foundations-fig5 → `arabic_language_foundations-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The four present prefixes a-, ta-, ya- and na- head the same stem; word order then decides agreement — singular verb before the subject, full agreement after it.".
Meaning: Grid showing present-tense prefixes for kataba across four persons
Must show (exact spelling, values, and units): "Four prefixes steer the present tense: kataba → yaktubu family"; "أكتب"; "a- · I write"; "تكتب"; "ta- · you / she writes"; "يكتب"; "ya- · he writes"; "نكتب"; "na- · we write"; "VSO: كتب الطلاب (verb singular) · SVO: الطلاب كتبوا (full plural)"; "past suffixes: katabtu · katabta · kataba · katabna · katabu — 13 present forms ".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arabic_language_foundations-fig6 → `arabic_language_foundations-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Coverage turns reading readiness into arithmetic: 210 of 250 words is 84%, and the 95% target needs 238 known words — a gap of 28 words, closed root-first.".
Meaning: Coverage bar for 250 word article with 210 known words and Eastern digit row
Must show (exact spelling, values, and units): "Coverage you can compute: 210 of 250 words known"; "known 210 words"; "40 unknown"; "210 ÷ 250 = 84% coverage → target 95% needs 238 known words (28 more)"; "٢٠٢٤ = 2024 · ١٩٨٧ = 1987"; "Eastern digits keep Western order inside the number".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Antennas and Wireless Radiation · Anthocyan AI Lessons

File: `lessons/antennas_wireless.html` · Subject: Physics · Static figures: 8

### antennas_wireless-fig1 → `antennas_wireless-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A broadcast tower radiating spherical wavefronts: the wavelength is 3.0 m at 100 MHz, the E-field oscillates along the tower, and power density falls as 1/r squared.".
Meaning: A broadcast tower radiating spherical wavefronts: the wavelength is 3.0 m at 100 MHz, the 
Must show (exact spelling, values, and units): "Accelerating current radiates waves at c"; "λ = 3.0 m"; "c = 3.00e8 m/s"; "E-field oscillates at f = 100 MHz"; "tower current I(t)"; "power density ∝ 1/r²"; "far field beyond 2D²/λ".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### antennas_wireless-fig2 → `antennas_wireless-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A half-wave dipole of length L = 1.5 m at 100 MHz with its sinusoidal standing-wave current: maximum at the 73-ohm center feedpoint and zero at both tips.".
Meaning: A half-wave dipole of length L = 1.5 m at 100 MHz with its sinusoidal standing-wave curren
Must show (exact spelling, values, and units): "Half-wave dipole: standing-wave current"; "f = 100 MHz, λ = 3.00 m, L = λ/2 = 1.50 m"; "feedpoint: I max, Z = 73 Ω"; "I = 0 at tip"; "I(x) = I0 cos(πx/L)"; "L = 1.50 m (× 0.95 end effect = 1.43 m real wire)"; "each arm 71 cm: charge piles at the tips, rushes through the center".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### antennas_wireless-fig3 → `antennas_wireless-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 E-plane cut of the dipole donut pattern: peak radiation broadside, nulls along the wire axis, power following sin squared theta, and gain 2.15 dBi.".
Meaning: E-plane cut of the dipole donut pattern: peak radiation broadside, nulls along the wire ax
Must show (exact spelling, values, and units): "Dipole donut pattern (E-plane cut)"; "max broadside"; "null along axis"; "θ"; "S(θ) = S0 sin²θ"; "gain = 2.15 dBi = ×1.64"; "rotate about wire:"; "full 3-D donut".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### antennas_wireless-fig4 → `antennas_wireless-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 A 50-ohm line feeding a 73-ohm dipole: forward and reflected waves form standing waves, reflection magnitude 0.187, SWR 1.46.".
Meaning: A 50-ohm line feeding a 73-ohm dipole: forward and reflected waves form standing waves, re
Must show (exact spelling, values, and units): "Mismatch reflects power: SWR = 1.46"; "TX 100 W"; "50 Ω source"; "coax Z0 = 50 Ω"; "forward 100 W"; "reflected 3.5 W (|Γ| = 0.187)"; "dipole ZL = 73 Ω"; "SWR"; "1.0"; "2.0"; "3.0"; "SWR = 1.46".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### antennas_wireless-fig5 → `antennas_wireless-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Vertical, horizontal, and circular polarization side by side: E-field arrows, the GPS circular wave, and the cos squared psi mismatch curve.".
Meaning: Vertical, horizontal, and circular polarization side by side: E-field arrows, the GPS circ
Must show (exact spelling, values, and units): "Polarization: where the E-field points"; "E vertical"; "travel z"; "vertical (whips)"; "E horizontal"; "horizontal (TV)"; "E spirals"; "circular (GPS)"; "mismatch loss: Prec = Pmax cos²ψ, so ψ = 45° keeps 1/2 and ψ = 90° keeps 0".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### antennas_wireless-fig6 → `antennas_wireless-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Waterfall link budget for a 100 m Wi-Fi hop: 20 dBm plus two 2.15 dBi gains minus 80 dB path loss leaves -55.7 dBm received.".
Meaning: Waterfall link budget for a 100 m Wi-Fi hop: 20 dBm plus two 2.15 dBi gains minus 80 dB pa
Must show (exact spelling, values, and units): "Link budget: 100 m Wi-Fi hop at 2.4 GHz"; "+20"; "0"; "-56"; "-80"; "dBm"; "+20 dBm"; "TX 100 mW"; "+2.15"; "TX gain"; "RX gain"; "-80 dB"; "path loss"; "RX -55.7 dBm"; "margin above -90 dBm sensitivity: 34 dB".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### antennas_wireless-fig7 → `antennas_wireless-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Four antenna families side by side: quarter-wave monopole, three-element Yagi, 60 cm dish at 12 GHz with 35.3 dBi, and a phone patch.".
Meaning: Four antenna families side by side: quarter-wave monopole, three-element Yagi, 60 cm dish 
Must show (exact spelling, values, and units): "Four antenna families"; "λ/4 whip"; "monopole"; "36 Ω, 5 dBi"; "reflector"; "driven"; "directors"; "Yagi-Uda"; "12 dBi forward"; "feed"; "dish D = 60 cm"; "35.3 dBi at 12 GHz"; "patch"; "phone patch"; "8 dBi, tiny"; "bigger aperture in wavelengths means more gain and a narrower beam".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### antennas_wireless-fig8 → `antennas_wireless-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 Five-element phased array with half-wave spacing steered to 30 degrees: 90-degree phase steps tilt the combined wavefront into the beam direction.".
Meaning: Five-element phased array with half-wave spacing steered to 30 degrees: 90-degree phase st
Must show (exact spelling, values, and units): "Phased array steered to 30°"; "d = λ/2, Δφ = 90° per element, N = 5"; "0°"; "90°"; "180°"; "270°"; "360°"; "d = λ/2"; "wavefront"; "beam at 30°"; "broadside"; "30°"; "array gain = N × element gain; keep d ≤ λ/2 to avoid grating lobes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Apoptosis &amp; Autophagy · Anthocyan AI Lessons

File: `lessons/apoptosis_autophagy.html` · Subject: Biology · Static figures: 6

### apoptosis_autophagy-fig1 → `apoptosis_autophagy-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Apoptosis packages the cell neatly for recycling; necrosis bursts it open.".
Meaning: Apoptosis versus necrosis morphology comparison
Must show (exact spelling, values, and units): "Apoptosis vs necrosis"; "apoptosis"; "shrinks · blebs · intact"; "membrane · no inflammation"; "DNA ladder ~180 bp"; "necrosis"; "swells · ruptures · spills"; "contents · inflammation"; "DNA smear (random)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apoptosis_autophagy-fig2 → `apoptosis_autophagy-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Receptor clustering builds the DISC; each tier of caspases multiplies the death signal.".
Meaning: DISC assembly at the membrane activating caspase-8 then caspase-3
Must show (exact spelling, values, and units): "DISC assembly and cascade"; "outside cell"; "inside cell"; "FasL"; "Fas"; "FADD"; "caspase-8"; "(active)"; "caspase-3"; "(effector)"; "100s of"; "substrates cut"; "c-FLIP ⊣ DISC"; "(brake)"; "caspase-8 also cleaves Bid → tBid → mitochondria (type II cells)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apoptosis_autophagy-fig3 → `apoptosis_autophagy-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Stress signals converge on Bax/Bak pores; cytochrome c then builds the caspase-9 activating wheel.".
Meaning: Intrinsic pathway from BH3 signals through MOMP to the apoptosome
Must show (exact spelling, values, and units): "Mitochondrial apoptosis"; "DNA damage"; "→ p53 → BH3"; "Bcl-2 / Bcl-xL"; "(guardians)"; "mitochondrion"; "Bax/Bak pores"; "blocks"; "cyt c"; "apopto-"; "some"; "caspase-9"; "SMAC/DIABLO neutralizes XIAP (unlocks caspases)"; "venetoclax = BH3 mimetic → tips the balance toward MOMP".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apoptosis_autophagy-fig4 → `apoptosis_autophagy-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Effector caspases dismantle the nucleus and cytoskeleton; macrophages then eat the remains quietly.".
Meaning: Effector caspase targets and macrophage engulfment of apoptotic bodies
Must show (exact spelling, values, and units): "Execution targets and efferocytosis"; "caspase"; "-3 / -7"; "ICAD → CAD"; "DNA fragments"; "lamins cut"; "nucleus collapses"; "ROCK → blebbing"; "bodies pinch off"; "macrophage"; "PS → MerTK"; "TGF-β + IL-10: silent clearance · delay → secondary necrosis"; "~10¹¹ cells cleared daily in a human".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apoptosis_autophagy-fig5 → `apoptosis_autophagy-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 From initiation to digestion: each stage has its marker and its master regulator.".
Meaning: Autophagy stages from phagophore to autolysosome with key regulators
Must show (exact spelling, values, and units): "The autophagy pipeline"; "ULK1 on"; "(mTOR off)"; "phagophore"; "VPS34 → PI3P"; "autophagosome"; "LC3-II + p62 cargo"; "SNARE"; "lyso-"; "some"; "autolysosome"; "digest + recycle"; "amino"; "acids"; "starvation → AMPK → ULK1 · nutrients → mTORC1 ⊣ ULK1".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apoptosis_autophagy-fig6 → `apoptosis_autophagy-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 The inhibitor gap reveals true flux; PINK1/Parkin tag sick mitochondria for recycling.".
Meaning: Flux assay bars and PINK1 Parkin mitophagy scheme
Must show (exact spelling, values, and units): "Reading flux and mitophagy"; "flux assay (LC3-II)"; "−baf"; "100"; "+baf"; "250"; "flux = 250 − 100 = 150"; "PINK1 / Parkin mitophagy"; "damaged"; "mitochondrion"; "PINK1 stabilizes"; "Parkin"; "recruited"; "ubiquitin chains → p62 →"; "autophagosome → lysosome"; "mutants → Parkinson's".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Arachnid Surveys: Pitfalls, Beats and Night Search · Anthocyan AI Lessons

File: `lessons/arach_arachnid_surveys.html` · Subject: Spiders &amp; Arachnid Biology · Static figures: 6

### arach_arachnid_surveys-fig1 → `arach_arachnid_surveys-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The rated web returns to 86 centimeters of silk once repairs complete.".
Meaning: Silk laid across three repair rounds
Must show (exact spelling, values, and units): "Silk laid across three repair rounds"; "round 1"; "56"; "rated"; "76"; "whole"; "86"; "centimeters of silk".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_arachnid_surveys-fig2 → `arach_arachnid_surveys-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The rated prey size ends subdued in 74 percent of strikes.".
Meaning: Prey subdued across three prey sizes
Must show (exact spelling, values, and units): "Prey subdued across three prey sizes"; "small"; "30"; "mid"; "43"; "rated"; "74"; "percent subdued cleanly".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_arachnid_surveys-fig3 → `arach_arachnid_surveys-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Prey rhythm pays the rent, so hunters answer that signal first.".
Meaning: Four signal sources on one web
Must show (exact spelling, values, and units): "Four signal sources on one web"; "prey"; "mate"; "wind"; "predator"; "prey highlighted"; "the paying rhythm".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_arachnid_surveys-fig4 → `arach_arachnid_surveys-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Check, log, measure, file: molt stages start from collected shells.".
Meaning: The molt watch chain
Must show (exact spelling, values, and units): "The molt watch chain"; "Check"; "enclosures in turn"; "Log"; "shells tallied"; "Measure"; "legs compared"; "File"; "stages mapped"; "shells before escapes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_arachnid_surveys-fig5 → `arach_arachnid_surveys-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The rated brood covers 214 meters before settling.".
Meaning: Distance covered across three gust stages
Must show (exact spelling, values, and units): "Distance covered across three gust stages"; "stage 1"; "130"; "rated"; "190"; "settled"; "214"; "meters dispersed".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_arachnid_surveys-fig6 → `arach_arachnid_surveys-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Walk, map, trap, file: habitat ranks revisit the same blocks seasonally.".
Meaning: From block walk to habitat map
Must show (exact spelling, values, and units): "From block walk to habitat map"; "Walk"; "blocks in turn"; "Map"; "webs tallied"; "Trap"; "wanderers caught"; "File"; "habitats ranked"; "same blocks each season".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Approximate Query Processing · Anthocyan AI Lessons

File: `lessons/approximate_query_processing.html` · Subject: Computer Science · Static figures: 6

### approximate_query_processing-fig1 → `approximate_query_processing-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Exact scan time 4.0 s against a 1% sample at 0.04 s on 2.4 billion rows. The sampled bar is drawn to scale — three pixels tall — which is precisely why interactivity needs approximation.".
Meaning: Bar chart: exact scan of 2.4 billion rows takes 4.0 seconds; a 1 percent sample takes 0.04 seconds, a 100 times speedup inside a 100 millisecond interactive budget
Must show (exact spelling, values, and units): "Exact scans blow the latency budget; samples fit inside it"; "2.4 billion rows at 600 million rows per second; interactive budget 100 ms"; "exact 4.0 s"; "full scan"; "1% sample 0.04 s"; "24M rows"; "100 ms budget"; "speedup 1/p = 100x: 4.0 s becomes 0.04 s, inside the budget with room to aggrega".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximate_query_processing-fig2 → `approximate_query_processing-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Nested 95% intervals for sigma 30: half-widths 5.88, 2.94, and 1.47 at n = 100, 400, and 1600. Quadrupling the sample halves the error bar — the root-n law behind every dial in this lesson.".
Meaning: Nested confidence intervals around a true mean of 50: width plus or minus 5.88 at n equals 100, plus or minus 2.94 at n equals 400, plus or minus 1.47 at n equals 1600, with standard deviation 30
Must show (exact spelling, values, and units): "Confidence intervals shrink as 1 over root n"; "true mean 50, population sigma 30, 95% intervals at three sample sizes"; "true mean 50"; "n=100: 50 ± 5.88"; "n=400: 50 ± 2.94"; "n=1600: 50 ± 1.47"; "each 4x of samples halves the width: SE = 30/root(n)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximate_query_processing-fig3 → `approximate_query_processing-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Sixteen illustrative HyperLogLog registers storing leading-zero maxima. The full sketch keeps m = 1024 registers (about 1 KB) and estimates distinct counts with 3.25% relative error at any stream length.".
Meaning: Bar chart of sixteen illustrative HyperLogLog register maxima ranging from 3 to 8, with annotation that 1024 registers give 3.25 percent relative error
Must show (exact spelling, values, and units): "HyperLogLog remembers maxima, not values"; "16 illustrative registers (leading-zero maxima); production uses m = 1024"; "m = 1024 registers: rel. error 1.04/32 = 3.25% using about 1 KB of memory".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximate_query_processing-fig4 → `approximate_query_processing-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Hoeffding sample sizes at delta 0.05 for values in [0,1]: 185, 738, 4,612, and 18,445. Bar heights follow log10(n) so all four bars fit; the labels carry the true hundredfold growth.".
Meaning: Bar chart of Hoeffding required sample sizes at delta 0.05: 185 at eps 0.10, 738 at eps 0.05, 4612 at eps 0.02, 18445 at eps 0.01; bar heights proportional to log10 of n
Must show (exact spelling, values, and units): "Halving the error quadruples the sample"; "Hoeffding n at delta = 0.05, values in [0,1]; bar height proportional to log10(n"; "n=185"; "eps 0.10"; "n=738"; "eps 0.05"; "n=4,612"; "eps 0.02"; "n=18,445"; "eps 0.01"; "n grows as 1/eps squared: eps 0.10 to 0.01 is 100x the samples".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximate_query_processing-fig5 → `approximate_query_processing-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Progressive half-widths at 10k, 40k, 160k, and 640k sampled rows: 6.00, 3.00, 1.50, 0.75. Equal steps on the axis are fourfold sample increases, and each step exactly halves the error bar.".
Meaning: Line chart of confidence interval half-width versus sampled rows: 6.0 at 10000 rows, 3.0 at 40000, 1.5 at 160000, 0.75 at 640000; x positions are equal steps for each fourfold increase
Must show (exact spelling, values, and units): "An online answer refines as the scan proceeds"; "95% half-width versus sampled rows; each step right quadruples n"; "6.00"; "10k rows"; "3.00"; "40k rows"; "1.50"; "160k rows"; "0.75"; "640k rows"; "half-width halves every 4x of samples: 6.00 to 3.00 to 1.50 to 0.75".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximate_query_processing-fig6 → `approximate_query_processing-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Rows read per query on a log10 scale: 600 million raw rows, 18,250 cube groups (365 days by 50 regions), and 183 groups for a 1% sample of the cube. The cube answer is exact; the sample of it is the approximation.".
Meaning: Bar chart with heights proportional to log10 of row counts: raw fact table 600 million rows, day-by-region cube 18250 groups, and a 1 percent sample of the cube 183 rows; speedup from cube is about 32877 times
Must show (exact spelling, values, and units): "Pre-aggregation: scan groups, not rows"; "bar height proportional to log10(rows read): 600M vs 18,250 vs 183"; "600,000,000"; "raw rows"; "18,250"; "cube groups"; "183"; "1% of groups"; "cube speedup 600,000,000 / 18,250 = 32,877x at zero query error".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Approximation Theory · Anthocyan AI Lessons

File: `lessons/approximation_theory.html` · Subject: Mathematics · Static figures: 6

### approximation_theory-fig1 → `approximation_theory-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The exponential curve on [0,1] with its best constant approximant 1.85914 in the supremum norm; the worst error 0.85914 is attained at both endpoints with opposite signs.".
Meaning: Curve e to the x rising from 1 to 2.718 with dashed best constant line at 1.859; worst error 0.859 at both ends
Must show (exact spelling, values, and units): "Best constant approximation to e^x on [0,1] (sup norm)"; "c = (1+e)/2 = 1.85914, worst error (e-1)/2 = 0.85914"; "x = 0"; "x = 1"; "e^x on [0,1]"; "f(x)"; "f(x) = e^x"; "best constant c = 1.85914"; "error 0.85914"; "error at x=1 equals error at x=0: equioscillation".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_theory-fig2 → `approximation_theory-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Bernstein polynomials B3, B8 and B25 for sqrt(x) on [0,1]; every B_n is a polynomial, and the sup error shrinks as n grows, slowly near the non-smooth endpoint.".
Meaning: Square root curve with Bernstein polynomial approximations B3, B8, B25 converging to it
Must show (exact spelling, values, and units): "Bernstein polynomials converge uniformly to sqrt(x)"; "B_n(f)(x) = sum f(k/n) C(n,k) x^k (1-x)^(n-k) on [0,1]"; "x = 0"; "x = 1"; "sqrt(x) and B_n(sqrt)"; "f(x)"; "B_3"; "B_8"; "B_25"; "sqrt(x)"; "each B_n is a polynomial; sup error shrinks as n grows".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_theory-fig3 → `approximation_theory-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Square wave with Fourier partial sums S1 (amplitude 1.273) and S10; both overshoot near the jump, and the peak tends to 1.17898, not to 1.".
Meaning: Square wave with Fourier partial sums S1 and S10 overshooting near the jump by about 9 percent
Must show (exact spelling, values, and units): "Fourier partial sums of a square wave: Gibbs overshoot"; "peak about 1.179 for every N: overshoot 8.95 percent of the jump 2"; "-pi"; "pi"; "x in [-pi, pi]"; "f(x)"; "S_1"; "S_10"; "square wave"; "overshoot does not vanish: Gibbs phenomenon".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_theory-fig4 → `approximation_theory-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Runge function 1/(1+25x^2): degree-10 interpolation at equispaced nodes (circles) diverges near the ends, while Chebyshev nodes (squares) converge.".
Meaning: Runge function with equispaced interpolant oscillating wildly at the ends and Chebyshev interpolant tracking the curve
Must show (exact spelling, values, and units): "Runge function: equispaced nodes diverge, Chebyshev nodes converge"; "f(x) = 1/(1+25x^2) on [-1,1], degree 10 interpolation (11 nodes)"; "x = -1"; "x = 1"; "f(x)"; "f"; "equispaced (diverges at ends)"; "Chebyshev nodes (converges)"; "node placement, not degree alone, decides convergence".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_theory-fig5 → `approximation_theory-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Log10 error against degree: analytic e^x Taylor bound e/(n+1)! falls factorially, while the Jackson scale C/n for the kink |x| falls only like 1/n.".
Meaning: Log error versus degree: factorial decay for analytic exponential versus 1 over n decay for absolute value kink
Must show (exact spelling, values, and units): "Smooth functions converge fast; a kink converges slowly"; "Taylor bound e^x: e/(n+1)! vs Jackson scale C/n for |x| (log10 error)"; "degree n = 0"; "n = 12"; "1"; "1e-8"; "analytic e^x: factorial decay"; "|x| kink: only O(1/n)"; "smoothness caps the rate: Jackson theorem".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_theory-fig6 → `approximation_theory-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Monomial x^5 on [-1,1] and its degree-3 economization (20x^3 - 5x)/16; the dashed curve magnifies the equioscillating error T_5/16 with max 0.0625.".
Meaning: Monomial x to the fifth and its degree 3 Chebyshev economization nearly coincide, with dashed magnified equioscillating error
Must show (exact spelling, values, and units): "Chebyshev economization of x^5 on [-1,1]"; "drop T_5/16: uniform error 1/16 = 0.0625, equioscillating"; "x = -1"; "x = 1"; "x^5 and economized p(x)"; "y"; "x^5"; "economized p(x)"; "error x4 (dashed)"; "degree drops from 5 to 3 at the cost of 0.0625 uniform error".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Automotive Aerodynamics Design · Anthocyan AI Lessons

File: `lessons/automotive_aerodynamics_design.html` · Subject: Automotive Technology &amp; Vehicle Engineering · Static figures: 6

### automotive_aerodynamics_design-fig1 → `automotive_aerodynamics_design-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Side view of the flow: air arrives from the left, the car presents frontal area A to the stream, and drag acts rearward. At 30 m/s the worked example gives q = 551 Pa, drag 388 N and aero power 11.6 kW.".
Meaning: Car side view with airflow arrows, drag force at the rear and a front-view inset showing frontal area
Must show (exact spelling, values, and units): "Drag grows with dynamic pressure"; "q = 0.5 x rho x v^2 with rho = 1.225 kg/m3 at sea level"; "airflow"; "drag"; "front view"; "width x height = A"; "At 30 m/s: q = 551 Pa, drag = 388 N, aero power = 11.6 kW for Cd 0.32, A 2.2 m2".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_aerodynamics_design-fig2 → `automotive_aerodynamics_design-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A bluff tail trips separation and leaves a wide turbulent wake (top), while a tapered boat-tail keeps the flow attached and shrinks the wake (bottom). Reshaping Cd from 0.38 to 0.29 saves about 91 N at 28 m/s in the worked example.".
Meaning: Two car rear shapes: a bluff hatch with a separated turbulent wake above, and a tapered rear with attached flow below
Must show (exact spelling, values, and units): "Taper the rear: flow stays attached"; "separation leaves a wide low-pressure wake behind a bluff tail"; "bluff rear: wake + separation"; "tapered rear: attached flow, Cd 0.29 instead of 0.38 (worked example)"; "air".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_aerodynamics_design-fig3 → `automotive_aerodynamics_design-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 The flat floor and rear diffuser form a venturi: air accelerates under the car, its pressure falls, and the diffuser recovers pressure gradually at the rear. Speeding the underflow from 30 to 37 m/s creates about 287 Pa of suction, roughly 977 N of downforce.".
Meaning: Car underbody side view with a flat floor, a rear diffuser ramp and fast arrows showing air speeding up underneath
Must show (exact spelling, values, and units): "Flat floor plus diffuser speeds the underbody air"; "faster air underneath means lower pressure and suction downforce"; "diffuser"; "entry"; "throat: fastest, lowest pressure"; "pressure recovers"; "wheel"; "Suction 287 Pa over 3.4 m2 gives about 977 N downforce in the worked example".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_aerodynamics_design-fig4 → `automotive_aerodynamics_design-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Front and rear downforce arrows at 45 m/s: about 198 N at the front axle and 546 N at the rear. The combined centre of pressure sits 1.98 m behind the front axle, so the rear tyres gain the larger share of grip.".
Meaning: Car side view with a small downward aero arrow at the front axle, a large downward arrow at the rear axle, and a centre of pressure mark between them
Must show (exact spelling, values, and units): "Downforce balance moves the centre of pressure"; "rear-biased downforce loads the rear axle and steadies the car"; "front 198 N"; "rear 546 N"; "centre of pressure"; "Centre of pressure 1.98 m behind the front axle (wheelbase 2.7 m)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_aerodynamics_design-fig5 → `automotive_aerodynamics_design-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Top view in a crosswind gust: the side force acts at the centre of pressure, offset 0.4 m behind the centre of gravity, producing a restoring yaw moment of about 700 Nm for a side force of about 2001 N.".
Meaning: Top view of a car with a diagonal crosswind gust arrow, centre of gravity near the middle and centre of pressure behind it, with a yaw moment arrow
Must show (exact spelling, values, and units): "Crosswind acts at the centre of pressure"; "pressure centre behind gravity centre: the gust yaws the car stably"; "front"; "rear"; "crosswind gust"; "centre of gravity"; "centre of pressure"; "0.35 m arm"; "yaw moment"; "Side force about 2001 N at 0.35 m arm gives about 700 Nm restoring yaw moment".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_aerodynamics_design-fig6 → `automotive_aerodynamics_design-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 A wind tunnel test section: the model sits on a six-component balance over a yaw turntable while fan airflow passes overhead. Dividing the measured 42 N drag by qA of the 1:4 model gives Cd = 0.31, and the matching full-scale force at the same speed is about 672 N.".
Meaning: Wind tunnel test section side view with airflow entering from the left, a car model mounted on a balance strut above a turntable
Must show (exact spelling, values, and units): "The tunnel balance measures force directly"; "divide measured force by qA to get a coefficient any road can use"; "test section walls"; "fan airflow"; "strut + turntable"; "model car"; "Model drag 42 N at q = 980 Pa gives Cd = 0.31; full-scale force scales x16 to 67".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Animal Nutrition and Feeding · Anthocyan AI Lessons

File: `lessons/animal_nutrition_feeding.html` · Subject: Veterinary &amp; Animal Science · Static figures: 6

### animal_nutrition_feeding-fig1 → `animal_nutrition_feeding-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure Energy cascade for a typical feed: GE 18.6, DE 12.8, ME 10.9 and NE 7.8 MJ per kg DM. Each deduction is a loss stream the formulator cannot recover.".
Meaning: From gross energy to net energy: each loss is deducted in turn
Must show (exact spelling, values, and units): "From gross energy to net energy: each loss is deducted in turn"; "MJ per kg DM for a typical mixed feed"; "GE 18.6 MJ/kg"; "gross energy eaten"; "DE 12.8 MJ/kg"; "minus fecal loss 5.8"; "ME 10.9 MJ/kg"; "minus methane + urine 1.9"; "NE 7.8 MJ/kg"; "minus heat increment 3.1"; "Only net energy remains for maintenance, growth, milk or eggs.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_nutrition_feeding-fig2 → `animal_nutrition_feeding-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure Cow (ferment first), pig (absorb first) and horse (ferment last). The position of the fermentation vat decides which nutrients the microbes get first.".
Meaning: Three digestive strategies: ferment first, absorb first, or ferment last
Must show (exact spelling, values, and units): "Three digestive strategies: ferment first, absorb first, or ferment last"; "schematic tracts, not to scale"; "Cow: ferment first"; "rumen"; "microbes first"; "intestine"; "Pig: absorb first"; "stomach"; "small intestine"; "colon"; "Horse: ferment last"; "hindgut"; "Rumen microbes feed the cow; hindgut microbes feed the horse less efficiently fo".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_nutrition_feeding-fig3 → `animal_nutrition_feeding-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure Rumen VFA molar shares on forage: acetate 65%, propionate 20%, butyrate 15%, with methane taking about 6.5% of gross energy.".
Meaning: Rumen fermentation products on a forage diet
Must show (exact spelling, values, and units): "Rumen fermentation products on a forage diet"; "molar shares of volatile fatty acids"; "Acetate 65%"; "milk fat precursor, hydrogen released"; "Propionate 20%"; "glucogenic, hydrogen consumed"; "Butyrate 15%"; "rumen wall fuel"; "CH4"; "about 6.5% of GE"; "Starch-rich diets shift the mix toward propionate and lower the acetate share.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_nutrition_feeding-fig4 → `animal_nutrition_feeding-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure Schematic least-cost geometry: nutrient walls bound the feasible region and the cheapest feasible corner wins.".
Meaning: Least-cost formulation: cheaper lines meet nutrient walls
Must show (exact spelling, values, and units): "Least-cost formulation: cheaper lines meet nutrient walls"; "corn and soybean meal corner solution (schematic)"; "soybean meal (% of mix)"; "corn (% of mix)"; "16% CP wall"; "cost lines"; "least-cost corner"; "The optimum sits where a nutrient wall meets the cheapest cost line.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_nutrition_feeding-fig5 → `animal_nutrition_feeding-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure Broiler phases: starter, grower and finisher. Amino acid density steps down while energy density rises across 42 days.".
Meaning: Broiler phase feeding from day 0 to 42
Must show (exact spelling, values, and units): "Broiler phase feeding from day 0 to 42"; "amino acid density steps down as energy density rises"; "Starter 0-10 d"; "23% CP, 12.6 MJ ME/kg"; "Grower 11-24 d"; "21.5% CP, 13.0 MJ ME/kg"; "Finisher 25-42 d"; "19.5% CP, 13.4 MJ ME/kg"; "Day 0"; "Day 42, about 2.8 kg"; "Each step-down matches the slower lean-growth rate of the older bird."; "Overfeeding starter protein to finishers wastes nitrogen into litter and air."; "Phase count varies by integrator; the step-down principle does not.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_nutrition_feeding-fig6 → `animal_nutrition_feeding-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure Nitrogen balance of the worked cow: 607 g in, 166 g out in milk, 441 g to manure, with the 37 g daily saving from a 1-point CP cut.".
Meaning: Where eaten nitrogen goes: the dairy cow nitrogen balance
Must show (exact spelling, values, and units): "Where eaten nitrogen goes: the dairy cow nitrogen balance"; "grams of N per day at 23 kg DMI and 16.5% CP, milk held"; "Intake 607 g N/d"; "23 kg DM at 16.5% CP, divided by 6.25"; "Milk 166 g"; "32 kg milk at 3.3% protein"; "Manure 441 g"; "the remainder to manage"; "cut CP to 15.5%: save 37 g/d"; "Only about 27% of eaten nitrogen leaves in milk; manure carries the rest.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Apiary Siting · Anthocyan AI Lessons

File: `lessons/apiar_apiary_siting.html` · Subject: Beekeeping and Apiary Science · Static figures: 6

### apiar_apiary_siting-fig1 → `apiar_apiary_siting-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Queens race out in sixteen days while drones take twenty-four, so graft timing rules the yard.".
Meaning: Development days by caste
Must show (exact spelling, values, and units): "Development days by caste"; "queen"; "16"; "worker"; "21"; "drone"; "24"; "days from egg to emergence".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_apiary_siting-fig2 → `apiar_apiary_siting-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The bottom super fills first and heaviest, so add new boxes underneath the full ones.".
Meaning: Water fanned off per super
Must show (exact spelling, values, and units): "Water fanned off per super"; "super 1"; "60"; "super 2"; "53"; "super 3"; "38"; "kilograms of honey per super".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_apiary_siting-fig3 → `apiar_apiary_siting-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Mites crowd drone brood first, so an uncapping fork beats a guess.".
Meaning: Where mites hide in the hive
Must show (exact spelling, values, and units): "Where mites hide in the hive"; "drone"; "worker"; "floor"; "queen"; "comb"; "lid"; "mites favor drone brood"; "check there first".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_apiary_siting-fig4 → `apiar_apiary_siting-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Smoke, open, lift, close: slow hands keep the colony calm and the keeper sting-free.".
Meaning: The calm inspection chain
Must show (exact spelling, values, and units): "The calm inspection chain"; "Smoke"; "one puff waits"; "Open"; "crack the seal"; "Lift"; "read each frame"; "Close"; "seal it back"; "slow hands, few stings".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_apiary_siting-fig5 → `apiar_apiary_siting-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 February eats deepest as brood rearing restarts inside the cluster.".
Meaning: Stores burned by month
Must show (exact spelling, values, and units): "Stores burned by month"; "dec"; "11"; "jan"; "13"; "feb"; "kilograms eaten each month".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_apiary_siting-fig6 → `apiar_apiary_siting-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Pull, spin, fill, label: the lot identity never breaks between hive and shelf.".
Meaning: From hive to labeled jar
Must show (exact spelling, values, and units): "From hive to labeled jar"; "Pull"; "take ripe frames"; "Spin"; "extract and settle"; "Fill"; "jar each lot"; "Label"; "yard plus date"; "lot identity never breaks".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Architectural Drawing and Scale · Anthocyan AI Lessons

File: `lessons/architectural_drawing_scale.html` · Subject: Architecture &amp; Design · Static figures: 6

### architectural_drawing_scale-fig1 → `architectural_drawing_scale-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The same 10 metre wall drawn at 1:20 (500 mm), 1:50 (200 mm) and 1:100 (100 mm), showing how the denominator alone sets the paper size.".
Meaning: Bars show one 10 metre wall drawn at 1 to 20 as 500 millimetres, at 1 to 50 as 200 millimetres, and at 1 to 100 as 100 millimetres
Must show (exact spelling, values, and units): "One 10 m wall at three scales"; "paper lengths drawn true to the millimetre (1 px = 1 mm); all three bars are the"; "1:20"; "500 mm"; "1:50"; "200 mm"; "1:100"; "100 mm"; "10,000 mm / 20 = 500 &nbsp;&middot;&nbsp; 10,000 / 50 = 200 &nbsp;&middot;&nbsp;"; "halving the denominator doubles the drawing: 1:20 is 5x longer on paper than 1:100".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_drawing_scale-fig2 → `architectural_drawing_scale-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A 12 x 8 metre house on A3 landscape: at 1:50 (240 x 160 mm) it fits the usable area, while at 1:20 (600 x 400 mm) it overflows both edges.".
Meaning: A 12 by 8 metre house at 1 to 50 fits inside the usable area of A3 landscape while at 1 to 20 it overflows both edges
Must show (exact spelling, values, and units): "A3 landscape (420 x 297 mm): does the plan fit?"; "dashed line = usable area about 400 x 277 mm; house is 12 m x 8 m"; "house 240 x 160 mm"; "1:50 fits: 240 at most 400 mm"; "600 mm needed, 400 mm usable: overflows"; "1:20 overflows both edges"; "12,000 / 50 = 240 mm fits &nbsp;&middot;&nbsp; 12,000 / 20 = 600 mm overflows: c".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_drawing_scale-fig3 → `architectural_drawing_scale-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 A 1:75 scale-rule edge (1 metre per tick) reading a 186 mm line as 13.95 metres, with the figured-dimension check that validates the edge and the sheet.".
Meaning: Scale rule edge with metre ticks measures a 186 millimetre line which at 1 to 75 gives 13.95 metres
Must show (exact spelling, values, and units): "Reading a scale rule edge at 1:75"; "each numbered tick is 1 m on this edge (13.3 mm on paper); align zero, read the "; "triangular scale rule &mdash; this edge: 1:75 (other edges carry other scales)"; "0"; "3"; "6"; "9"; "12"; "measured line: 186 mm on paper"; "186 mm x 75 = 13,950 mm = 13.95 m"; "far end falls just short of the 14 m tick: read to the centre of the line"; "check first: a figured 5 m must read 66.7 mm at 1:75".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_drawing_scale-fig4 → `architectural_drawing_scale-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 A 240 x 180 mm rectangle at 1:100 is 24 x 18 metres in reality: paper area 43,200 square millimetres times 100 squared (with the mm2-to-m2 conversion) gives 432 square metres.".
Meaning: Plan rectangle 240 by 180 millimetres at 1 to 100 represents 24 by 18 metres with paper area 43200 square millimetres and real area 432 square metres
Must show (exact spelling, values, and units): "Area at 1:100: multiply by 100 squared"; "rectangle 240 x 180 mm on paper represents 24 x 18 m in reality"; "Living"; "144 x 180 mm"; "Kitchen"; "96 x 90 mm"; "Bedroom"; "240 mm on paper"; "180 mm on paper"; "Paper area: 240 x 180"; "= 43,200 mm2 (0.0432 m2)"; "Real size: 24 m x 18 m"; "Real area: 432 m2"; "43,200 x 100^2 / 1e6 = 432 m2"; "area factor 10,000 (mm2 to m2 divides by 1e6)"; "Sense-check: 1 cm2 paper = 1 m2 real"; "432 cm2 on paper counts 432 m2".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_drawing_scale-fig5 → `architectural_drawing_scale-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 A wall strip with chain dimensions 1350, 2700 and 1350 millimetres summing to the 5400 millimetre overall that governs construction.".
Meaning: Wall strip with chain dimensions 1350 2700 1350 summing to overall 5400 millimetres
Must show (exact spelling, values, and units): "Chain dimensions must sum to the overall"; "all figures in millimetres; the overall below is the sum of the chain above"; "1350"; "2700"; "window"; "door"; "overall 5400 mm = 1350 + 2700 + 1350"; "at 1:50 the wall measures 108 mm: 108 x 50 = 5400 mm, agreeing with the figures".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_drawing_scale-fig6 → `architectural_drawing_scale-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 A 100 millimetre check bar printing at 92 millimetres after fit-to-page: minus 8 percent error that makes a 5 metre dimension read as 4.6 metres at 1:50.".
Meaning: Expected 100 millimetre check bar beside a printed 92 millimetre bar showing minus 8 percent error from fit to page
Must show (exact spelling, values, and units): "The fit-to-page trap: check the bar"; "the same 100 mm check bar, plotted truly (top) and after Fit shrank the sheet (b"; "100 mm true"; "92 mm printed (-8%)"; "a 5 m dimension at 1:50 should read 100 mm but reads 92 mm: 4.6 m by scale, 8% s"; "fix: re-plot at 100% true scale, then verify 100 mm"; "or correct readings by x100/92 = 1.087 (never build from a fitted sheet)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.
