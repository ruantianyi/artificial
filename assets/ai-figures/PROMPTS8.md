# AI figure prompts — batch 8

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

## Lesson: Aristotle: Ethics and Logic · Anthocyan AI Lessons

File: `lessons/aristotle_ethics_logic.html` · Subject: Philosophy · Static figures: 6

### aristotle_ethics_logic-fig1 → `aristotle_ethics_logic-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 From Plato's student to Alexander's tutor to the Lyceum's founder in 62 years.".
Meaning: Timeline of Aristotle's life
Must show (exact spelling, values, and units): "Aristotle's life in five dates (all BCE)"; "384"; "born in"; "Stagira"; "367"; "joins the"; "Academy"; "343"; "tutors"; "Alexander"; "335"; "founds the"; "Lyceum"; "322"; "dies at 62"; "20 years in the Academy · ~30 treatises survive · 158 constitutions studied".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aristotle_ethics_logic-fig2 → `aristotle_ethics_logic-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Nested classes make Barbara's conclusion visually unavoidable.".
Meaning: Venn diagram of Barbara with nested circles
Must show (exact spelling, values, and units): "Barbara: S inside M inside P — no escape"; "P mortal"; "M man"; "S Socrates"; "All M are P · All S are M · ∴ All S are P"; "whatever sits in S sits in M, and whatever sits in M sits in P".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aristotle_ethics_logic-fig3 → `aristotle_ethics_logic-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Bronze, shape, sculptor, purpose — four simultaneous answers to "why this statue?"".
Meaning: Four causes of a statue diagram
Must show (exact spelling, values, and units): "Four causes, one statue of Hermes"; "statue"; "MATERIAL"; "bronze"; "FORMAL"; "shape of Hermes"; "EFFICIENT"; "the sculptor"; "FINAL"; "honor the god".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aristotle_ethics_logic-fig4 → `aristotle_ethics_logic-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Courage, generosity, wittiness — each virtue threads between two opposing vices.".
Meaning: Three virtue spectrums showing deficiency mean excess
Must show (exact spelling, values, and units): "Three virtues, each between two vices"; "cowardice"; "COURAGE"; "rashness"; "stinginess"; "GENEROSITY"; "wastefulness"; "boorishness"; "WITTINESS"; "buffoonery"; "deficiency ← VIRTUE (mean, relative to us) → excess · phronesis aims the shot".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aristotle_ethics_logic-fig5 → `aristotle_ethics_logic-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Virtue-friendship crowns the pyramid; utility and pleasure friendships crumble with their payoff.".
Meaning: Three kinds of friendship ranked as pyramid
Must show (exact spelling, values, and units): "Three friendships, one complete"; "VIRTUE"; "another self · enduring"; "pleasure"; "utility"; "complete ✓"; "fragile"; "utility and pleasure friendships dissolve when the benefit ends".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aristotle_ethics_logic-fig6 → `aristotle_ethics_logic-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Diagonals split truth; the top edge can both fail; the bottom edge can both hold.".
Meaning: Square of opposition with A E I O corners
Must show (exact spelling, values, and units): "The square of opposition: A, E, I, O"; "A · all"; "All S are P"; "E · none"; "No S are P"; "I · some"; "Some S are P"; "O · some-not"; "Some S not P"; "contraries"; "subcontraries"; "contradictories".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Athens and Sparta: Democracy Against Discipline · Anthocyan AI Lessons

File: `lessons/athens_democracy_sparta.html` · Subject: History · Static figures: 6

### athens_democracy_sparta-fig1 → `athens_democracy_sparta-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Mountains divided Greeks; the shield wall united them.".
Meaning: The Polis World diagram
Must show (exact spelling, values, and units): "The Polis World"; "Chapter 1 · read left to right"; "1000+ poleis"; "stage 1 of 3"; "Phalanx wall"; "stage 2 of 3"; "300+ colonies"; "stage 3 of 3"; "Mountains divided Greeks; the shield wall united them".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### athens_democracy_sparta-fig2 → `athens_democracy_sparta-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Sortition and pay made poor citizens into rulers.".
Meaning: Athens Invents Democracy diagram
Must show (exact spelling, values, and units): "Athens Invents Democracy"; "Chapter 2 · read left to right"; "10 new tribes"; "stage 1 of 3"; "Assembly of 6000"; "stage 2 of 3"; "Pericles age"; "stage 3 of 3"; "Sortition and pay made poor citizens into rulers".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### athens_democracy_sparta-fig3 → `athens_democracy_sparta-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Ten-to-one fear made Sparta a permanent camp.".
Meaning: Sparta Chooses Discipline diagram
Must show (exact spelling, values, and units): "Sparta Chooses Discipline"; "Chapter 3 · read left to right"; "8000 Spartiates"; "stage 1 of 3"; "Agoge from age 7"; "stage 2 of 3"; "2 kings + ephors"; "stage 3 of 3"; "Ten-to-one fear made Sparta a permanent camp".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### athens_democracy_sparta-fig4 → `athens_democracy_sparta-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Three battles turned invasion into Greek legend.".
Meaning: The Persian Wars diagram
Must show (exact spelling, values, and units): "The Persian Wars"; "Chapter 4 · read left to right"; "Marathon 490"; "stage 1 of 3"; "Thermopylae 300"; "stage 2 of 3"; "Salamis straits"; "stage 3 of 3"; "Three battles turned invasion into Greek legend".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### athens_democracy_sparta-fig5 → `athens_democracy_sparta-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Empire overreach sank Athens; Thebes sank Sparta.".
Meaning: Peloponnesian War diagram
Must show (exact spelling, values, and units): "Peloponnesian War"; "Chapter 5 · read left to right"; "27-year war"; "stage 1 of 3"; "Sicily disaster"; "stage 2 of 3"; "Sparta wins"; "stage 3 of 3"; "Empire overreach sank Athens; Thebes sank Sparta".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### athens_democracy_sparta-fig6 → `athens_democracy_sparta-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Three teachers and one conqueror exported Greece.".
Meaning: Philosophy and the Legacy diagram
Must show (exact spelling, values, and units): "Philosophy and the Legacy"; "Chapter 6 · read left to right"; "Socrates-Plato"; "stage 1 of 3"; "Tragedy + comedy"; "stage 2 of 3"; "Alexander spread"; "stage 3 of 3"; "Three teachers and one conqueror exported Greece".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Augustine: Confessions and Time · Anthocyan AI Lessons

File: `lessons/augustine_confessions.html` · Subject: Philosophy · Static figures: 6

### augustine_confessions-fig1 → `augustine_confessions-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Three philosophies in, one conversion out: Manichean, sceptic, Platonist, Christian.".
Meaning: Augustine timeline with three worldviews
Must show (exact spelling, values, and units): "Thirty-two years restless, forty-four a bishop"; "354"; "Thagaste"; "373"; "Manichean,"; "9 years"; "386"; "tolle lege,"; "age 32"; "395"; "bishop of"; "Hippo"; "430"; "dies 76"; "MANICHEAN"; "two gods"; "SCEPTIC"; "doubt all"; "PLATONIST"; "then Christian".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### augustine_confessions-fig2 → `augustine_confessions-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A life told to God becomes a ladder: pears, then memory, then time itself.".
Meaning: Thirteen books split into life and truth
Must show (exact spelling, values, and units): "Nine of life, four of truth = thirteen"; "BOOKS 1–9 · LIFE"; "infancy · school · pear theft · Manicheans"; "Milan · tolle lege · baptism · Monica dies"; "fall → conversion → rest"; "10–13"; "memory"; "TIME (11)"; "Genesis"; "◉"; "the stolen pears:"; "evil for evil's sake"; ""Late have I loved thee, beauty so old and so new""; "confessio = admission + praise".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### augustine_confessions-fig3 → `augustine_confessions-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Past and future exist only as the mind's present memory and expectation.".
Meaning: Soul stretched across memory attention expectation
Must show (exact spelling, values, and units): "One soul, three presents, stretched"; "MEMORY"; "present of"; "the past"; "ATTENTION"; "the present"; "EXPECTATION"; "the future"; "reciting a psalm: attention holds sung + to-sing together"; "God's eternity: totum simul — all at once, no stretch".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### augustine_confessions-fig4 → `augustine_confessions-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Pleasure first is idolatry; God first is virtue — the goods identical, the order inverted.".
Meaning: Ordered versus disordered love ladders
Must show (exact spelling, values, and units): "Same goods, two orders: love ranked or ruined"; "ORDERED ✓"; "1 · God"; "2 · neighbor"; "3 · pleasure"; "DISORDERED ✗"; "1 · pleasure"; "3 · God"; "evil = 3 loved as 1 · no new substance, only scrambled rank"; "privation (Plotinus) + defective will (the pears) = theodicy".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### augustine_confessions-fig5 → `augustine_confessions-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Rome burns in 410; Augustine rebuilds history around the city that cannot burn.".
Meaning: Two cities built by two loves
Must show (exact spelling, values, and units): "Two loves, two cities, one history"; "CITY OF GOD ↑"; "love of God →"; "contempt of self"; "EARTHLY CITY ↓"; "ROME 410"; "love of self →"; "contempt of God"; "22 books (413–426) · Books 1–10 refute · Books 11–22 narrate".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### augustine_confessions-fig6 → `augustine_confessions-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Proofs, grace, bondage, cogito, time, law — six rivers from one Hippo spring.".
Meaning: Augustine influence tree to six heirs
Must show (exact spelling, values, and units): "One bishop, six heirs, sixteen centuries"; "AUG"; "430"; "Anselm"; "proofs"; "Aquinas"; "grace"; "Luther"; "bondage"; "Descartes"; "cogito"; "Husserl"; "time"; "Just war"; "law"; "si fallor, sum → cogito ergo sum · 100+ works · most-copied after the Bible".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Arctic Ocean Systems · Anthocyan AI Lessons

File: `lessons/arctic_ocean_systems.html` · Subject: Earth Science · Static figures: 6

### arctic_ocean_systems-fig1 → `arctic_ocean_systems-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The Lomonosov Ridge splits deep basins; wide shelves and three gateways regulate heat, salt, and ice exchange.".
Meaning: Schematic map of Arctic basins, shelves, and gateways
Must show (exact spelling, values, and units): "Arctic Ocean: basins, shelves, gateways"; "AMERASIAN"; "BASIN"; "EURASIAN"; "Lomonosov Ridge"; "Chukchi"; "shelf"; "Barents"; "Kara / Laptev"; "shelves"; "FRAM"; "STRAIT"; "Atlantic in"; "BERING"; "STR."; "Pacific in"; "Area ≈ 14.06 Mkm² · mean depth ≈ 1.0 km · shelves &gt; 50% of area".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arctic_ocean_systems-fig2 → `arctic_ocean_systems-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Conducted heat escapes through snow and ice; the base freezes as latent heat is removed.".
Meaning: Vertical energy balance through snow, ice, and ocean
Must show (exact spelling, values, and units): "Winter energy balance of growing sea ice"; "ATMOSPHERE Ts = -25 C"; "longwave + sensible loss upward"; "SNOW hs = 15 cm (insulator)"; "SEA ICE h = 1.7 m"; "conduction Fc = k(Tf - Ts)/h upward"; "OCEAN Tf = -1.8 C"; "latent heat released at base - small ocean heat flux"; "Focean ~ 2 W/m2"; "Growth slows as h increases: h ~ 0.0344 sqrt(FDD), FDD in K-days".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arctic_ocean_systems-fig3 → `arctic_ocean_systems-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Salt stratification traps Atlantic heat at depth while the gyre domes freshwater upward.".
Meaning: Arctic salinity profile with halocline and Beaufort Gyre freshwater dome
Must show (exact spelling, values, and units): "Halocline shields ice from Atlantic heat"; "Polar Mixed Layer 0-50 m"; "cold, fresh, S ~ 28-31 psu"; "HALOCLINE 50-200 m"; "S rises 31 to 34.5 psu"; "strong N2, mixing blocked"; "Atlantic Water 200-800 m"; "warm (T above 0 C), salty 34.9 psu"; "heat blocked"; "Beaufort Gyre dome"; "clockwise wind"; "Ekman convergence"; "FW ~ 23,000 km3"; "Fresh anomaly +6,000 km3 since the 2000s; release can freshen the North Atlantic".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arctic_ocean_systems-fig4 → `arctic_ocean_systems-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Two surface regimes feed one export gate, balanced by Atlantic and Pacific inflow.".
Meaning: Arctic surface circulation with gyre, drift, inflow, and export
Must show (exact spelling, values, and units): "Surface circulation and gateways"; "BEAUFORT"; "GYRE"; "Transpolar"; "Drift"; "Siberian shelves"; "Fram"; "export"; "~2500 km3/yr"; "Atlantic"; "inflow ~5 Sv"; "Pacific"; "inflow 0.8 Sv"; "Gyre stores · Drift conveys · Fram exports · Atlantic and Pacific inflows compen".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arctic_ocean_systems-fig5 → `arctic_ocean_systems-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Each loop around the cycle converts ice loss into extra absorbed heat and further warming.".
Meaning: Ice-albedo feedback loop and amplification chart
Must show (exact spelling, values, and units): "Ice-albedo positive feedback loop"; "Warming +1 C"; "initial forcing"; "Ice melts"; "extent + thickness fall"; "Albedo falls 0.7 to 0.1"; "dark ocean exposed"; "+204 W/m2 absorbed"; "more melt: loop closes"; "Amplification factor ~ 4x: Arctic ~0.6 C/decade vs global ~0.2 C/decade"; "global"; "arctic"; "relative warming rate".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arctic_ocean_systems-fig6 → `arctic_ocean_systems-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 A short efficient food web meets shorter shipping routes and rapid boreal invasion.".
Meaning: Arctic food web pyramid and shipping routes
Must show (exact spelling, values, and units): "Food web and new shipping lanes"; "polar bears"; "seals / cod"; "krill"; "phytoplankton"; "10% per"; "level"; "Northern Sea Route 6,500 nm"; "Northwest Passage"; "via Suez: 11,200 nm (saves 42%)"; "Match-mismatch: earlier blooms starve grazers · Atlantification shifts fish nort".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aromatic Chemistry and Benzene · Anthocyan AI Lessons

File: `lessons/aromatic_chemistry.html` · Subject: Chemistry · Static figures: 8

### aromatic_chemistry-fig1 → `aromatic_chemistry-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Two Kekule hexagons with alternating double bonds interconvert through resonance into the delocalized circle-in-hexagon model, with every C-C bond at 140 pm and every angle 120 degrees.".
Meaning: Two Kekule hexagons with alternating double bonds interconvert through resonance into the 
Must show (exact spelling, values, and units): "Benzene: two Kekule forms, one delocalized ring"; "all C-C bonds 140 pm"; "Kekule form A"; "alternating double bonds"; "resonance"; "bond angle 120 deg"; "Delocalized model"; "6 pi electrons in ring cloud".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aromatic_chemistry-fig2 → `aromatic_chemistry-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A Frost circle inscribes the six-membered ring vertex-down, giving one low orbital, two filled bonding pairs holding the six pi electrons, and three empty antibonding levels above.".
Meaning: A Frost circle inscribes the six-membered ring vertex-down, giving one low orbital, two fi
Must show (exact spelling, values, and units): "Frost circle: why six pi electrons fill the bonding levels"; "each vertex marks one orbital energy"; "ring inscribed vertex-down"; "empty"; "empty pair"; "filled: 4 e-"; "filled: 2 e-"; "total 6 = 4(1) + 2".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aromatic_chemistry-fig3 → `aromatic_chemistry-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Bar chart of hydrogenation heats: cyclohexene 120, a localized cyclohexatriene 360, and benzene only 208 kJ/mol, leaving a 152 kJ/mol resonance-energy gap.".
Meaning: Bar chart of hydrogenation heats: cyclohexene 120, a localized cyclohexatriene 360, and be
Must show (exact spelling, values, and units): "Heats of hydrogenation reveal 152 kJ/mol of resonance energy"; "kJ/mol released"; "360"; "208"; "120"; "208 kJ/mol"; "cyclohexene"; "one double bond"; "predicted"; "3 x 120"; "benzene"; "measured"; "152"; "gap".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aromatic_chemistry-fig4 → `aromatic_chemistry-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Reaction-coordinate diagram for EAS: a high first barrier to the arenium-ion well, then a low second barrier as deprotonation restores aromaticity in the product.".
Meaning: Reaction-coordinate diagram for EAS: a high first barrier to the arenium-ion well, then a 
Must show (exact spelling, values, and units): "EAS energy profile: slow climb, fast downhill restoration"; "reaction coordinate"; "energy"; "benzene + E+"; "TS1: slow"; "arenium ion"; "TS2: fast"; "product + H+"; "loses aromaticity"; "regains aromaticity".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aromatic_chemistry-fig5 → `aromatic_chemistry-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Benzene hub with six outgoing EAS reactions: nitration, sulfonation, bromination, chlorination, Friedel-Crafts alkylation, and Friedel-Crafts acylation, each with its reagents.".
Meaning: Benzene hub with six outgoing EAS reactions: nitration, sulfonation, bromination, chlorina
Must show (exact spelling, values, and units): "Six classic EAS reactions from one benzene hub"; "benzene"; "nitrobenzene"; "HNO3, H2SO4"; "sulfonic acid"; "fuming H2SO4"; "bromobenzene"; "Br2, FeBr3"; "acetophenone"; "RCOCl, AlCl3"; "toluene"; "RCl, AlCl3"; "chlorobenzene"; "Cl2, AlCl3".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aromatic_chemistry-fig6 → `aromatic_chemistry-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Two substituted rings showing attack sites: OH activates ortho and para positions while NO2 deactivates the ring and directs meta, with relative-rate labels.".
Meaning: Two substituted rings showing attack sites: OH activates ortho and para positions while NO
Must show (exact spelling, values, and units): "Directors: activators aim ortho-para, deactivators aim meta"; "OH"; "o"; "p"; "m"; "activators: OH, NH2, alkyl"; "toluene reacts 25x faster"; "NO2"; "deactivators: NO2, CN, C=O"; "nitrobenzene 10^6 x slower".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aromatic_chemistry-fig7 → `aromatic_chemistry-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Naphthalene with alpha positions 1, 4, 5, 8 marked fast and beta positions 2, 3, 6, 7 marked slow, beside anthracene with its reactive 9 and 10 positions.".
Meaning: Naphthalene with alpha positions 1, 4, 5, 8 marked fast and beta positions 2, 3, 6, 7 mark
Must show (exact spelling, values, and units): "Fused rings: naphthalene sites and bigger acenes"; "1: alpha"; "2: beta"; "3: beta"; "4: alpha"; "naphthalene: 10 pi e-"; "alpha = 1,4,5,8 reacts faster"; "beta = 2,3,6,7 reacts slower"; "three linear rings"; "attack at 9,10"; "anthracene: 14 pi e-"; "Diels-Alder at center ring"; "phenanthrene: bent, calmer".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aromatic_chemistry-fig8 → `aromatic_chemistry-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 Four aromatic systems beyond benzene: basic pyridine, electron-rich pyrrole, the tropylium cation, and the cyclopentadienyl anion, each with six pi electrons.".
Meaning: Four aromatic systems beyond benzene: basic pyridine, electron-rich pyrrole, the tropylium
Must show (exact spelling, values, and units): "Aromatic beyond benzene: heterocycles and charged rings"; "N"; "pyridine"; "lone pair stays free"; "so N is basic"; "NH"; "pyrrole"; "lone pair joins sextet"; "ring very reactive"; "+"; "tropylium ion"; "C7H7+ forms salts"; "6 pi electrons"; "-"; "Cp anion"; "C5H5- in ferrocene".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Artificial Cells · Anthocyan AI Lessons

File: `lessons/artificial_cells.html` · Subject: Biology · Static figures: 6

### artificial_cells-fig1 → `artificial_cells-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Diameters from 50 nm to 20 $\mu$m on a log scale, with $A/V = 3/r$ in per nm. Small vesicles trade capacity for exchange speed.".
Meaning: Bars compare vesicle diameters from 50 nanometres to 20 micrometres on a log scale, with surface to volume ratios falling a thousand fold
Must show (exact spelling, values, and units): "Artificial cells span 50 nm to 20 um"; "height follows log scale; labels give A/V in per nm (3/r)"; "0.12"; "SUV 50 nm"; "0.03"; "LUV 200 nm"; "0.003"; "Bacterium 2 um"; "0.0003"; "GUV 20 um"; "A/V falls 400-fold from SUV to GUV: small vesicles exchange fast but hold almost".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### artificial_cells-fig2 → `artificial_cells-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Osmotic pressure 5.09 atm against Laplace pressure 0.02 atm at $r = 5$ $\mu$m. Solute balance, not membrane strength, keeps vesicles alive.".
Meaning: Bars compare osmotic pressure 5.09 atmospheres with Laplace pressure 0.02 atmospheres at radius 5 micrometres
Must show (exact spelling, values, and units): "Osmosis overwhelms membrane tension"; "0.20 M solute at 310 K against tension 5 mN/m at r = 5 um"; "5.09 atm"; "osmotic pi"; "0.02 atm"; "Laplace dP"; "ratio about 250 to 1: balance solutes or the vesicle swells and bursts".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### artificial_cells-fig3 → `artificial_cells-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Energy per mole: one proton 14.5 kJ, three protons 43.5 kJ, one ATP costing 50 kJ. Chemiosmosis is a many-protons-per-ATP economy.".
Meaning: Bars compare energy per mole of protons 14.5 kilojoules, three protons 43.5, and ATP cost 50 kilojoules per mole
Must show (exact spelling, values, and units): "Protons pay for ATP, about 3.4 at a time"; "dp = 151 mV gives 14.5 kJ per mole of protons"; "14.5"; "1 proton"; "43.5"; "3 protons"; "50"; "1 ATP"; "units kJ/mol: three protons nearly pay the ATP bill, the fourth covers losses".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### artificial_cells-fig4 → `artificial_cells-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Hill curves at $K = 50$ nM for $n = 1, 2, 4$. Cooperativity sharpens sensing into switching at fixed threshold.".
Meaning: Hill curves for exponents 1, 2 and 4 at K equals 50 nanomolar, steepening with cooperativity
Must show (exact spelling, values, and units): "Cooperativity sharpens a sensor into a switch"; "output fraction against inducer, K = 50 nM in every curve"; "K = 50 nM (half maximum)"; "n = 1 gradual"; "n = 2 standard switch"; "n = 4 sharp"; "inducer I (nM)"; "at I = 100 nM outputs are 0.67, 0.80 and 0.94: same K, crisper decisions".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### artificial_cells-fig5 → `artificial_cells-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Diffusion times at 1, 10, 100 $\mu$m for $D = 500$ (teal) and $D = 10$ $\mu$m$^2$/s (indigo), log-scaled heights. Distance squared dominates.".
Meaning: Diffusion times grow with distance squared, small molecules crossing 10 micrometres in 0.1 seconds against 5 seconds for proteins
Must show (exact spelling, values, and units): "Diffusion time grows with distance squared"; "t = x^2/(2D); teal D = 500, indigo D = 10 um^2/s; heights on log scale"; "0.001 s"; "0.05 s"; "1 um"; "0.1 s"; "5 s"; "10 um"; "10 s"; "500 s"; "100 um"; "ten times farther costs one hundred times longer: cells stay small for a reason".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### artificial_cells-fig6 → `artificial_cells-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Release curve for $k = 0.116$/h reaching half at 6 h and 94% at 24 h. Fast release suits acute therapy, not chronic coverage.".
Meaning: First order release curve reaching half at 6 hours and 94 percent at 24 hours
Must show (exact spelling, values, and units): "First-order release: half out by 6 hours"; "fraction released = 1 - exp(-k t) with k = 0.116 per hour"; "half-life 6 h (50 percent)"; "time (hours)"; "at 24 h about 94 percent is released: too fast when weeks of delivery are wanted".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Arithmetic Geometry: From Circles to Elliptic Curves · Anthocyan AI Lessons

File: `lessons/arithmetic_geometry_intro.html` · Subject: Mathematics · Static figures: 6

### arithmetic_geometry_intro-fig1 → `arithmetic_geometry_intro-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Rational parametrization of $x^2+y^2=1$ by lines through $(-1,0)$.".
Meaning: Unit circle with lines of rational slope through (-1,0) hitting rational points
Must show (exact spelling, values, and units): "x"; "y"; "(−1, 0)"; "t = 0 → (1, 0)"; "t = 1/2 → (3/5, 4/5)"; "t = 1 → (0, 1)"; "t = 2 → (−3/5, 4/5)"; "Lines of rational slope through (−1, 0) sweep out every rational point on the ci".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arithmetic_geometry_intro-fig2 → `arithmetic_geometry_intro-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The real points of $y^2=x^3-2x+1$: a compact oval plus an unbounded component.".
Meaning: Real plot of y squared equals x cubed minus 2x plus 1 showing an oval and an unbounded component
Must show (exact spelling, values, and units): "x"; "y"; "Real graph of E: y² = x³ − 2x + 1 (Δ = 80, smooth)"; "(0, 1)"; "(0, −1)"; "(1, 0)"; "oval (compact) component"; "unbounded component".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arithmetic_geometry_intro-fig3 → `arithmetic_geometry_intro-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 The chord-and-tangent rule: $P+Q$ is the reflection of the third intersection $R$.".
Meaning: Chord and tangent group law diagram with points P Q R and P plus Q
Must show (exact spelling, values, and units): "x"; "y"; "P"; "Q"; "R"; "P + Q"; "Line through P, Q meets E again at R; reflecting R gives P + Q".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arithmetic_geometry_intro-fig4 → `arithmetic_geometry_intro-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Point counts up to a height bound: flat for rank $0$, growing for rank $1$.".
Meaning: Plot comparing point counts up to height bound for rank 0 and rank 1 curves
Must show (exact spelling, values, and units): "height bound B (max coordinate size)"; "# points with H ≤ B"; "rank 0: stays at 6"; "rank 1: grows ~ (log B)²"; "y² = x³ + 1 (rank 0) vs y² = x³ − 2 (rank 1)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arithmetic_geometry_intro-fig5 → `arithmetic_geometry_intro-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The road to FLT: Frey and Ribet reduced it to modularity, proved by Wiles (with Taylor).".
Meaning: Timeline from Fermat 1637 through Frey and Ribet to Wiles 1995
Must show (exact spelling, values, and units): "1637"; "Fermat's"; "margin note"; "1986"; "Frey curve +"; "Ribet's theorem"; "1994"; "Wiles + Taylor"; "close the gap"; "1995"; "Annals papers:"; "FLT proved"; "Modularity of semistable elliptic curves ⇒ no Frey curve ⇒ FLT"; "Taniyama–Shimura–Weil".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arithmetic_geometry_intro-fig6 → `arithmetic_geometry_intro-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Counting reduced rationals by naive height: $3$, $7$, $15$ for $B=1,2,3$.".
Meaning: Staircase bar chart of reduced rationals by height bound
Must show (exact spelling, values, and units): "height bound B"; "reduced rationals, H ≤ B"; "3"; "B = 1"; "7"; "B = 2"; "15"; "B = 3"; "Finitely many rationals below each height: 3, 7, 15, … (~12B²/π²)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Augmented Reality Systems · Anthocyan AI Lessons

File: `lessons/augmented_reality_systems.html` · Subject: Computer Science · Static figures: 6

### augmented_reality_systems-fig1 → `augmented_reality_systems-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The AR pipeline as five stages with sample millisecond costs summing to 30 ms against a 20 ms comfort target. Tracking and rendering dominate the budget, which is why Chapters 2 and 4 matter.".
Meaning: Pipeline diagram: capture 4 ms, track 6 ms, register 2 ms, render 9 ms, display 8 ms, totalling 30 ms versus a 20 ms comfort target line
Must show (exact spelling, values, and units): "The AR pipeline sums to 30 ms against a 20 ms comfort target"; "capture, track, register, render, display: every stage adds motion-to-photon del"; "CAPTURE"; "4 ms"; "TRACK"; "6 ms"; "REGISTER"; "2 ms"; "RENDER"; "9 ms"; "DISPLAY"; "8 ms"; "4"; "6"; "9"; "8"; "20 ms comfort target"; "0 ms"; "30 ms total"; "Cutting render 9 to 4 ms and tracking 6 to 3 ms lands at 22 ms (Chapter 1 exampl".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### augmented_reality_systems-fig2 → `augmented_reality_systems-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The SLAM loop: camera and IMU feed tracking against a map, the map grows as new landmarks appear, global optimisation polishes both, and loop closure corrects drift when a known place is revisited.".
Meaning: Diagram of the SLAM loop with boxes for camera and IMU sensing, tracking, mapping, optimisation and loop closure feeding back
Must show (exact spelling, values, and units): "The SLAM loop: track, map, optimise, close the loop"; "CAMERA + IMU"; "frames and motion samples"; "TRACKING"; "pose against the map"; "MAPPING"; "landmarks grow the map"; "OPTIMISATION"; "poses + landmarks polished"; "LOOP CLOSURE"; "revisited place snaps drift"; "constraint"; "extend"; "Without loop closure, 0.5% drift over 80 m ends 0.4 m off; closure pulls it back".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### augmented_reality_systems-fig3 → `augmented_reality_systems-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Pinhole projection: rays from a 3D point pass through the camera centre to the image plane. Similar triangles give $u = fX/Z$; calibration measures $f$ and the principal point before any AR can register.".
Meaning: Pinhole camera diagram showing camera centre, image plane, focal length f, a 3D point at offset X and depth Z, and its projected pixel at offset u
Must show (exact spelling, values, and units): "Pinhole projection: similar triangles give u = f*X/Z"; "camera centre C"; "image plane"; "f"; "point P"; "pixel"; "principal point"; "X offset"; "depth Z"; "u = f*X/Z: moving P twice as far (Z) halves its pixel offset.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### augmented_reality_systems-fig4 → `augmented_reality_systems-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Occlusion by depth: without real depth (left) a virtual chair x-rays through a real box; with the box written into the depth buffer (right) only the uncovered 70 px of the chair shows.".
Meaning: Two panels: left shows a virtual chair wrongly visible through a real box, right shows the chair correctly hidden behind the box except for uncovered parts
Must show (exact spelling, values, and units): "Depth decides what you see: x-ray error versus correct occlusion"; "no real depth: chair x-rays through"; "depth tested: box hides the chair"; "Real depth is written into the buffer first; nearest fragment wins each pixel.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### augmented_reality_systems-fig5 → `augmented_reality_systems-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Fitts difficulty for a fixed 256 px move as target width grows: W = 32 px gives ID 3.17 bits, W = 64 px gives 2.32 bits, W = 128 px gives 1.58 bits. Doubling width twice more than halves the difficulty.".
Meaning: Bar chart of Fitts index of difficulty 3.17, 2.32 and 1.58 bits for target widths 32, 64 and 128 pixels at fixed distance 256 pixels
Must show (exact spelling, values, and units): "Fitts difficulty falls as the target widens (D = 256 px)"; "ID 3.17 bits"; "W = 32 px"; "ID 2.32 bits"; "W = 64 px"; "ID 1.58 bits"; "W = 128 px"; "ID = log2(D/W + 1): doubling width twice cuts difficulty from 3.17 to 1.58 bits.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### augmented_reality_systems-fig6 → `augmented_reality_systems-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Frame budgets at 60, 90 and 120 Hz against a fixed 9.2 ms of tracking, rendering and compositing work (dashed). The work fits at 90 Hz with headroom to spare and overshoots the 120 Hz budget.".
Meaning: Bar chart comparing frame budgets 16.67, 11.11 and 8.33 milliseconds at refresh rates 60, 90 and 120 hertz against a dashed 9.2 millisecond used-work line
Must show (exact spelling, values, and units): "Frame budgets shrink with refresh rate; 9.2 ms of work fits 90 Hz only"; "16.67 ms"; "60 Hz"; "11.11 ms"; "90 Hz"; "8.33 ms"; "120 Hz"; "work 9.2 ms"; "At 120 Hz the same work overshoots the 8.33 ms budget by 0.87 ms.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Automatic Speech Recognition · Anthocyan AI Lessons

File: `lessons/automatic_speech_recognition.html` · Subject: Computer Science · Static figures: 6

### automatic_speech_recognition-fig1 → `automatic_speech_recognition-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Pipeline for a 3.2-second utterance: 51,200 waveform samples become 318 overlapping frames, a 40-filter mel spectrogram, and MFCC vectors for the acoustic model.".
Meaning: Pipeline from waveform sampled at 16 kilohertz, through 318 frames and a 40-filter mel spectrogram, to MFCC feature vectors
Must show (exact spelling, values, and units): "Sound becomes a stream of feature frames"; "3.2 s at 16 kHz: 51,200 samples → 318 frames of 25 ms, hop 10 ms"; "waveform 16 kHz"; "51,200 samples"; "mel spectrogram"; "40 filters, 318 columns"; "MFCC vectors"; "13 (+ Δ) per frame"; "acoustic"; "model input"; "318 × 39 floats"; "≈ 12.4k numbers"; "318 frames × 39 coefficients ≈ 12,402 values fed to the acoustic model".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automatic_speech_recognition-fig2 → `automatic_speech_recognition-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A Viterbi trellis of three phone states across four frames: each cell stores the best partial path, and the highlighted path wins for the candidate word.".
Meaning: Viterbi trellis with three states over four frames, best path highlighted, states are phones and columns are frames
Must show (exact spelling, values, and units): "Viterbi trellis: phones × frames"; "each cell keeps the best partial path ending in that state"; "frame 1"; "frame 2"; "frame 3"; "frame 4"; "/s/"; "/p/"; "/iy/"; "best path /s/ → /s/ → /p/ → /iy/: the Viterbi winner for this word"; "pruned beams drop low cells each frame, so thousands of words stay tractable".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automatic_speech_recognition-fig3 → `automatic_speech_recognition-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 A ten-frame CTC path “– h h – e l – l – o” collapses repeats, then deletes blanks, to give “hello”; training sums over all such paths.".
Meaning: CTC path across ten frames collapsing to the word hello: collapse repeats then remove blanks
Must show (exact spelling, values, and units): "One CTC path collapses to “hello”"; "rule: first collapse repeats, then delete blanks (–)"; "–"; "h"; "e"; "l"; "o"; "path π: – h h – e l – l – o (10 frames)"; "collapse repeats: – h – e l – l – o"; "h e l l o"; "a blank between the l's would preserve a genuine double letter".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automatic_speech_recognition-fig4 → `automatic_speech_recognition-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Beam search with width 2: both prefixes survive step one, and the language-model-favoured “recognize speech” wins by the final frame.".
Meaning: Beam search tree keeping width 2: the acoustically favoured path loses to the language-model favoured path
Must show (exact spelling, values, and units): "Beam search: keep the best B, prune the rest"; "beam width 2; score = log acoustic + α·log LM"; "‹start›"; "wreck a … (−8.1)"; "recognize … (−8.6)"; "wreck a nice (−19)"; "recognize speech (−15)"; "final: “recognize speech” (−15) beats “wreck a nice” (−19)"; "the LM rescues the right prefix even though acoustics alone preferred “wreck”".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automatic_speech_recognition-fig5 → `automatic_speech_recognition-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Minimum-cost alignment of the 7-word reference “the cat sat on a warm mat” to its hypothesis: 2 substitutions, 1 deletion, and 1 insertion give WER = 4/7 ≈ 57%.".
Meaning: Alignment of reference the cat sat on a warm mat to hypothesis showing two substitutions, one deletion and one insertion for WER about 57 percent
Must show (exact spelling, values, and units): "Align, then count S, D, I"; "reference: the cat sat on a warm mat (7 words) — S = 2, D = 1, I = 1"; "the"; "cat"; "sat"; "on"; "a"; "warm"; "mat"; "—"; "cozy"; "soft"; "today"; "deletion (on)"; "sub a→cozy"; "sub warm→soft"; "insertion"; "errors = 2 substitutions + 1 deletion + 1 insertion = 4; WER = 4 / 7 ≈ 57%"; "the DP chooses the cheapest alignment; ties are broken consistently".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automatic_speech_recognition-fig6 → `automatic_speech_recognition-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Illustrative WER by condition for one recognizer — clean read speech near 4%, a noisy office near 12%, a far-field meeting near 28% — plus the streaming RTF budget.".
Meaning: Bars show WER rising from clean read speech under 5 percent to noisy far-field meetings several times higher, with RTF note
Must show (exact spelling, values, and units): "Same model, very different conditions"; "illustrative WER by condition; always split results by population"; "4%"; "clean read"; "12%"; "noisy office"; "28%"; "far-field meeting"; "streaming must also hold RTF &lt; 1 (e.g. 60 s decoded in 12 s → 0.2)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Assessment Validity and Reliability · Anthocyan AI Lessons

File: `lessons/assessment_validity_reliability.html` · Subject: Education · Static figures: 6

### assessment_validity_reliability-fig1 → `assessment_validity_reliability-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Observed 78 splits into true 74 plus error +4, while total variance 225 splits into true 189 and error 36 for reliability 0.84.".
Meaning: Decomposition of observed score 78 into true score 74 plus error 4, and of total variance 225 into true variance 189 and error variance 36, giving reliability 0.84
Must show (exact spelling, values, and units): "One score, two parts: true score plus error"; "observed X = 78, true T = 74, error E = +4 on a 0-100 test"; "0"; "10"; "20"; "30"; "40"; "50"; "60"; "70"; "80"; "90"; "100"; "T = 74"; "X = 78"; "retesting scatters X around T by a few points each time"; "Var(X) = 225 decomposed:"; "Var(T) 189"; "36"; "Var(E)"; "reliability r = 189 / 225 = 0.84: 84% of score variance is true-score variance"; "a reliable test ranks people consistently; it need not measure the right thing".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### assessment_validity_reliability-fig2 → `assessment_validity_reliability-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Four designs estimate reliability 0.83-0.90 for one 24-item test; the design defines which error each number counts.".
Meaning: Horizontal bars show four reliability coefficients for one test: test-retest 0.88, parallel forms 0.86, corrected split-half 0.83, and Cronbach alpha 0.90
Must show (exact spelling, values, and units): "Four designs, four reliability estimates"; "same 24-item test: coefficients 0.83 to 0.90, all above the 0.80 classroom guide"; "0.7"; "0.8"; "0.9"; "1.0"; "test-retest"; "0.88"; "parallel forms"; "0.86"; "split-half (corrected)"; "0.83"; "Cronbach alpha"; "0.90"; "each coefficient answers a different retesting question; report the design with ".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### assessment_validity_reliability-fig3 → `assessment_validity_reliability-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Score 78 with SEM 6 carries a 68% band of 72-84 and a 95% band of 66.2-89.8 around the true score.".
Meaning: Number line from 50 to 100 showing observed score 78 with a 68 percent band from 72 to 84 and a 95 percent band from 66.2 to 89.8 when the standard error is 6
Must show (exact spelling, values, and units): "A score of 78 with SEM 6"; "SD = 15 and r = 0.84 give SEM = 15 x 0.40 = 6.0 points"; "50"; "55"; "60"; "65"; "70"; "75"; "80"; "85"; "90"; "95"; "100"; "observed 78"; "72"; "84"; "66.2"; "89.8"; "68% band (true score): 72 to 84"; "95% band (true score): 66.2 to 89.8, width 23.6 points"; "the band follows the score, not the test: every reported score carries its own u"; "near a cut score, bands decide whether 78 clears the bar or merely might".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### assessment_validity_reliability-fig4 → `assessment_validity_reliability-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Test and GPA z-scores correlate 0.50, explaining 25% of criterion variance; the cloud spread is the honest part of the claim.".
Meaning: Scatter plot of test z-scores against GPA z-scores with correlation 0.50; the trend line rises but points spread widely, so r squared is 25 percent
Must show (exact spelling, values, and units): "Validity coefficient r = 0.50: a real but loose link"; "entrance score (z) against first-year GPA (z): r squared = 25% of GPA variance"; "test z-score"; "GPA z"; "higher test, higher GPA on average"; "75% of GPA variance lies elsewhere: prior schooling, effort, grading, chance".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### assessment_validity_reliability-fig5 → `assessment_validity_reliability-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Items A-D by difficulty p and discrimination D: keep A and C, revise easy-but-weak B, drop D whose discrimination is negative.".
Meaning: Paired bars for four items show difficulty p and discrimination D: item A keep, item B revise, item C keep, item D drop because discrimination is negative
Must show (exact spelling, values, and units): "Item difficulty p and discrimination D"; "upper and lower 27% groups, N = 200: keep strong D, repair or drop weak items"; "0.62"; "0.38"; "Item A"; "keep"; "0.91"; "0.08"; "Item B"; "revise"; "0.44"; "0.46"; "Item C"; "-0.06"; "0.68"; "Item D"; "drop"; "p = proportion correct"; "D = upper minus lower".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### assessment_validity_reliability-fig6 → `assessment_validity_reliability-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Groups centred at 72 and 68 pass a cut of 65 at 72% and 58%; impact is visible, bias must be hunted item by item (DIF).".
Meaning: Two overlapping score distributions centered at 72 and 68 with a cut score of 65, giving pass rates of 72 percent and 58 percent
Must show (exact spelling, values, and units): "Impact is not bias: different pass rates, overlapping distributions"; "cut score 65: Group A passes 72%, Group B passes 58% (impact 14 points)"; "20"; "30"; "40"; "50"; "60"; "70"; "80"; "90"; "100"; "cut 65"; "Group A center 72"; "Group B center 68"; "bias lives at item level (DIF); impact alone never proves an item is biased"; "check items with Mantel-Haenszel DIF before blaming the cut score".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Athletics: Running Events · Anthocyan AI Lessons

File: `lessons/athletics_running_events.html` · Subject: Sports & Exercise Science · Static figures: 6

### athletics_running_events-fig1 → `athletics_running_events-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Segment average speeds for a model 10.07 s sprinter rise through acceleration, peak at 12.2 m/s over 60-80 m, then decay slightly as fatigue and air drag bite. The race average (9.9 m/s) sits well below the peak.".
Meaning: ch1seg
Must show (exact spelling, values, and units): "Speed builds, peaks, then fades slightly"; "average speed in each 10 m segment (m/s), model 10.07 s sprinter"; "5.3"; "0-10m"; "8.3"; "10-20m"; "10.0"; "20-30m"; "11.1"; "30-40m"; "11.8"; "40-50m"; "12.2"; "50-60m"; "60-70m"; "11.9"; "70-80m"; "11.6"; "80-90m"; "11.4"; "90-100m"; "peak segment speed 12.2 m/s = 43.9 km/h over 60-80 m; race average is only 9.9 m".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### athletics_running_events-fig2 → `athletics_running_events-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Estimated aerobic contribution by event: about 60% for 800 m, 78% for 1500 m, 92% for 5000 m and 98% for the marathon. Shorter races borrow more from anaerobic energy.".
Meaning: ch2aer
Must show (exact spelling, values, and units): "Longer races run almost entirely on aerobic energy"; "estimated aerobic share of total energy by event duration"; "800 m"; "~60% aerobic"; "1500 m"; "~78% aerobic"; "5000 m"; "~92% aerobic"; "Marathon"; "~98% aerobic"; "estimated aerobic contribution rises with race duration"; "800 m leans heavily on anaerobic energy; the marathon is ~98% aerobic".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### athletics_running_events-fig3 → `athletics_running_events-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Glycogen stores of about 2000 kcal fall well short of a 70 kg runner marathon cost near 2954 kcal. Carbohydrate taken during the race (shown near 900 kcal) plus fat oxidation closes the gap.".
Meaning: ch3fuel
Must show (exact spelling, values, and units): "The marathon must be fuelled, not just stored"; "energy cost = 42.195 km x 1 kcal/kg/km x 70 kg = 2954 kcal"; "stored ~2000 kcal"; "glycogen stores"; "cost ~2950 kcal"; "marathon cost, 70 kg"; "race intake ~900 kcal"; "carbs during race"; "stores + intake must cover cost, or fat must fill the gap at slower pace"; "glycogen alone (~2000 kcal) cannot cover a 70 kg marathon".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### athletics_running_events-fig4 → `athletics_running_events-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The 110 m hurdles layout: 13.72 m run-in, 9.14 m spacing, 10 hurdles of 1.067 m, 14.02 m run-out to 110 m. Elite hurdlers take three strides between barriers.".
Meaning: ch4hur
Must show (exact spelling, values, and units): "110 m hurdles: fixed geometry, three-stride rhythm"; "run-in 13.72 m, hurdle spacing 9.14 m, run-out 14.02 m"; "START"; "FINISH 110 m"; "H1"; "H2"; "H3"; "H4"; "H5"; "H6"; "9.14 m"; "13.72 m to H1"; "three strides between hurdles at elite level; 10 hurdles, 1.067 m high (men)"; "constant spacing lets the rhythm be trained as one unit".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### athletics_running_events-fig5 → `athletics_running_events-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Standard 400 m track geometry: two 84.39 m straights and two semicircles. The running-line radius of 36.80 m makes lane 1 exactly 400.00 m, and the 7.67 m per-lap stagger previews Chapter 4 hurdle distances.".
Meaning: ch5trk
Must show (exact spelling, values, and units): "Why a 400 m lap needs lane stagger"; "outer lanes are longer, so 400 m starters line up ahead"; "finish"; "400 m standard track"; "straights 84.39 m + 2 x semicircles r = 36.50 m (36.80 m running line)"; "r"; "lane 1 running line = 400.00 m; each lane out adds 2pi x 1.22 = 7.67 m per lap"; "stagger = (r + 1.22) - r per semicircle, doubled per lap".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### athletics_running_events-fig6 → `athletics_running_events-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Riegel scaling from a 10 km in 40:00 predicts a half marathon near 1:28 and a marathon near 3:04. Bar heights follow (distance ratio)^1.06, not linear scaling.".
Meaning: ch6reg
Must show (exact spelling, values, and units): "Predicting race times with the Riegel formula"; "10 km in 40:00 scaled by (distance ratio)^1.06"; "10 km 40:00"; "known result"; "half ~1:28"; "predicted"; "marathon ~3:04"; "Riegel: T2 = T1 x (D2/D1)^1.06 - endurance decays slowly with distance"; "half 5295 s (1:28:15), marathon 11040 s (3:04:00) from 10 km in 2400 s".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Auction Theory: Bidding and Design · Anthocyan AI Lessons

File: `lessons/auction_theory.html` · Subject: Economics · Static figures: 6

### auction_theory-fig1 → `auction_theory-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Open vs sealed, pay-first vs pay-second: the four workhorses of auction design.".
Meaning: Four classic formats: open vs sealed
Must show (exact spelling, values, and units): "Four classic formats: open vs sealed"; "English ↑"; "open, 1st"; "Dutch ↓"; "FPA / SPA"; "sealed 1st/2nd".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auction_theory-fig2 → `auction_theory-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Common-value estimates scatter around truth: the winner is whoever overestimated most.".
Meaning: Noisy estimates surround one common value
Must show (exact spelling, values, and units): "Noisy estimates surround one common value"; "90"; "you see 90"; "100"; "rival 100"; "110"; "rival 110"; "truth 100".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auction_theory-fig3 → `auction_theory-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 With $n=5$, bidders offer $80\%$ of value: the bid line sits below the $45^\circ$ truth line.".
Meaning: Equilibrium bids rise with value, shaded below it
Must show (exact spelling, values, and units): "Equilibrium bids rise with value, shaded below it"; "A"; "B"; "M"; "bid = 4/5 v"; "value v"; "bid b".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auction_theory-fig4 → `auction_theory-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Expected revenue climbs steeply with competition — format is second-order.".
Meaning: More bidders, more revenue (V=100)
Must show (exact spelling, values, and units): "More bidders, more revenue (V=100)"; "33.3"; "n=2"; "50"; "n=3"; "66.7"; "n=5"; "80"; "n=9".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auction_theory-fig5 → `auction_theory-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The winner's-curse gap: naive estimates exceed win-conditioned ones at every signal.".
Meaning: Conditioning on winning cuts the estimate
Must show (exact spelling, values, and units): "Conditioning on winning cuts the estimate"; "E[V|win]"; "your signal"; "value estimate".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auction_theory-fig6 → `auction_theory-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 From FCC spectrum to ad auctions: theory-built markets now move billions.".
Meaning: Auctions grew into billion-dollar market design
Must show (exact spelling, values, and units): "Auctions grew into billion-dollar market design"; "1994"; "spectrum"; "1996"; "FCC boom"; "2002"; "AdWords"; "2017"; "repack"; "year".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.
