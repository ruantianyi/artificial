# AI figure prompts — batch 3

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

## Lesson: Ancient Egypt: Pharaohs and Pyramids · Anthocyan AI Lessons

File: `lessons/ancient_egypt.html` · Subject: History · Static figures: 8

### ancient_egypt-fig1 → `ancient_egypt-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Map of the Nile valley showing Upper and Lower Egypt, the Delta, Memphis, Thebes, and the First Cataract.".
Meaning: Map of the Nile valley showing Upper and Lower Egypt, the Delta, Memphis, Thebes, and the 
Must show (exact spelling, values, and units): "The Nile: Upper and Lower Egypt"; "Mediterranean Sea"; "LOWER EGYPT (Delta)"; "flows north"; "Memphis (capital)"; "Thebes"; "First Cataract (Aswan)"; "UPPER EGYPT"; "Western Desert"; "Eastern Desert"; "N".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_egypt-fig2 → `ancient_egypt-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Side elevation of the three Giza pyramids with heights, base lengths, and the Sphinx position marked.".
Meaning: Side elevation of the three Giza pyramids with heights, base lengths, and the Sphinx posit
Must show (exact spelling, values, and units): "Giza Pyramids: Side Elevation"; "Khufu 147 m"; "Khafre 136 m"; "Menkaure 62 m"; "base 230 m, c. 2560 BCE"; "c. 2530 BCE"; "c. 2510 BCE"; "Sphinx"; "2.3M blocks".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_egypt-fig3 → `ancient_egypt-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Anatomy of a royal cartouche with phonetic signs, determinative, and reading direction marked.".
Meaning: Anatomy of a royal cartouche with phonetic signs, determinative, and reading direction mar
Must show (exact spelling, values, and units): "Anatomy of a Royal Cartouche"; "reading direction"; "p"; "t"; "i (reed)"; "l (lion)"; "m (owl)"; "y (reeds)"; "phonograms: each sign spells a sound"; "final signs fix the name"; "cartouche ring = this is a royal name (here: Ptolemy)"; "hieroglyphs mix logograms, phonograms, and determinatives".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_egypt-fig4 → `ancient_egypt-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The three agricultural seasons akhet, peret, and shemu plotted against flood height across one year.".
Meaning: The three agricultural seasons akhet, peret, and shemu plotted against flood height across
Must show (exact spelling, values, and units): "Flood and Farming: The Three Seasons"; "AKHET flood"; "PERET sowing"; "SHEMU harvest"; "Jul-Oct"; "Nov-Feb"; "Mar-Jun"; "flood level"; "ideal"; "Jul"; "Nov"; "Mar"; "Jun"; "nilometers measured the flood to set each district tax"; "low flood = famine risk; very high flood = washed-out villages".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_egypt-fig5 → `ancient_egypt-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Map of the New Kingdom empire at its height, from Nubia to the Levant, with Megiddo and Qadesh marked.".
Meaning: Map of the New Kingdom empire at its height, from Nubia to the Levant, with Megiddo and Qa
Must show (exact spelling, values, and units): "The New Kingdom Empire, c. 1450 BCE"; "Mediterranean Sea"; "Nile"; "Thebes"; "Megiddo 1457"; "Qadesh 1274"; "Nubia (gold)"; "Libyan Desert"; "Hittite lands"; "dashed boundary = maximum extent; arrows of tribute ran south and north to Thebes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_egypt-fig6 → `ancient_egypt-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 The weighing of the heart against the feather of Maat, with Anubis, Thoth, and Ammit labelled.".
Meaning: The weighing of the heart against the feather of Maat, with Anubis, Thoth, and Ammit label
Must show (exact spelling, values, and units): "Judgment: The Weighing of the Heart"; "heart"; "feather of Maat"; "Anubis"; "jackal god holds"; "the balance"; "Thoth"; "ibis scribe records"; "the verdict"; "Ammit"; "devourer waits for"; "heavy hearts"; "balanced = rebirth in the Field of Reeds (Spell 125)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_egypt-fig7 → `ancient_egypt-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 The 365-day civil calendar: twelve 30-day months, five feast days, and the three seasons.".
Meaning: The 365-day civil calendar: twelve 30-day months, five feast days, and the three seasons.
Must show (exact spelling, values, and units): "The 365-Day Civil Calendar"; "AKHET (flood)"; "PERET (sowing)"; "SHEMU (harvest)"; "Thoth"; "30 days"; "Phaophi"; "Athyr"; "Choiak"; "Tybi"; "Mechir"; "Phamenoth"; "Pharmuthi"; "Pachon"; "Payni"; "Epiphi"; "Mesore"; "12 months x 30 days = 360, plus 5 feast days of the gods"; "Osiris"; "Horus"; "Seth"; "Isis"; "Nephthys"; "total = 365 days (no leap day: drifts 1 day every 4 years)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_egypt-fig8 → `ancient_egypt-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 Bar timeline of Egyptian periods from unification to Rome, with the three kingdoms highlighted.".
Meaning: Bar timeline of Egyptian periods from unification to Rome, with the three kingdoms highlig
Must show (exact spelling, values, and units): "Three Thousand Years: Periods of Pharaonic Egypt"; "Early Dynastic"; "Old Kingdom"; "First Intermediate"; "Middle Kingdom"; "Second Intermediate"; "New Kingdom"; "Third Intermediate"; "Late Period"; "Ptolemaic"; "3000"; "2500"; "2000"; "1500"; "1000"; "500 BCE"; "30"; "kingdoms"; "intermediate"; "late rule".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Chaucer's Canterbury Tales · Anthocyan AI Lessons

File: `lessons/chaucer_canterbury.html` · Subject: Literature · Static figures: 6

### chaucer_canterbury-fig1 → `chaucer_canterbury-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Chaucer's England lurched from plague to revolt; the Tales ride through the aftermath.".
Meaning: Timeline of Chaucer's life against England's crises
Must show (exact spelling, values, and units): "Chaucer c. 1343–1400: Plague, Revolt, Poetry"; "1343"; "Chaucer"; "born"; "1348–49"; "Black Death:"; "~half die"; "1381"; "Peasants'"; "Revolt"; "1387"; "pilgrimage"; "dramatic date"; "customs official, diplomat to Italy, reader of Dante and Boccaccio".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### chaucer_canterbury-fig2 → `chaucer_canterbury-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Twenty-nine tellers, a wagered supper, and a road the poem never finishes.".
Meaning: Diagram of the frame narrative with pilgrims and tale tally
Must show (exact spelling, values, and units): "The Frame: Tabard Inn to Canterbury"; "Tabard Inn"; "Southwark · April"; "~60 miles of road + tales"; "Canterbury"; "Becket’s shrine"; "29 pilgrims"; "+ Host judges"; "116 planned"; "4 tales each"; "24 told"; "Chaucer: 2 of them"; "prize: free supper"; "never awarded!"; "naive narrator reports · sly poet judges · pilgrims quit (answer) each other".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### chaucer_canterbury-fig3 → `chaucer_canterbury-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Providence above, pratfalls below: the first "quit" sets the poem's dialectic.".
Meaning: Contrast diagram of Knight's romance versus Miller's fabliau
Must show (exact spelling, values, and units): "Tale 1 vs Tale 2: High Romance, Low Fabliau"; "KNIGHT: Palamon + Arcite"; "love Emily · tournament"; "gods dispute · Arcite dies"; "mourning, then marriage"; "2,250 lines · order restored"; "MILLER: Nicholas + Alison"; "trick old John · tub plot"; "wrong-end kiss · hot poker"; "crash, laughter, bruises"; "~670 lines · appetite rules"; "⚔"; "two men + one woman in both — the Miller’s “quit” inverts the Knight’s cosmos".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### chaucer_canterbury-fig4 → `chaucer_canterbury-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Five marriages become evidence; one romance delivers the verdict: sovereignty.".
Meaning: Diagram of the Wife of Bath's five husbands and her tale's answer
Must show (exact spelling, values, and units): "Alison of Bath: Five Husbands, One Answer"; "1–3: old + rich"; "ruled for money"; "4: roving"; "kept her guessing"; "5: Jankyn"; "clerk, beat her"; "tale: knight + hag"; "answer = sovereignty"; "prologue 828 lines: Scripture + experience vs the clerks"; "tale ~400 lines: mastery granted, hag turns young + true"; "the marriage debate: Wife → Clerk → Merchant → Franklin"; "each “quits” the last across the road to Canterbury".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### chaucer_canterbury-fig5 → `chaucer_canterbury-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Four genres, ten fragments, endless quitting: the road is a debating hall.".
Meaning: Map of tale genres matched to tellers
Must show (exact spelling, values, and units): "Genre Fair: Who Tells What"; "romance"; "Knight · Wife"; "Franklin · Squire"; "fabliau"; "Miller · Reeve"; "Shipman · Cook?"; "sermon tale"; "Pardoner · Parson"; "Prioress · Nuns"; "beast fable"; "Nun’s Priest:"; "Chanticleer"; "quitting chains: Knight ← Miller ← Reeve · Friar ⇄ Summoner"; "Wife → Clerk → Merchant → Franklin (marriage debate)"; "10 fragments in the Riverside order — dialogue survives every shuffle".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### chaucer_canterbury-fig6 → `chaucer_canterbury-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Couplets, frames, and pilgrims: Chaucer's kit rebuilt English verse.".
Meaning: Legacy map from Chaucer to later English literature
Must show (exact spelling, values, and units): "After Chaucer: The English Line"; "CHAUCER d. 1400"; "Poets’ Corner, first stone"; "form: heroic couplet"; "Marlowe → Dryden → Pope"; "frame tales"; "Boccaccio → Chaucer → all"; "rebirths"; "Spenser · Shakespeare · Keats"; "Caxton prints the Tales twice (1478, 1483) · ~17,000 lines survive"; "Coghill’s Penguin · A Knight’s Tale · road stories ever since".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aquinas and the Five Ways · Anthocyan AI Lessons

File: `lessons/aquinas_five_ways.html` · Subject: Philosophy · Static figures: 6

### aquinas_five_ways-fig1 → `aquinas_five_ways-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 From family prison to Dominican master to sainthood in half a century.".
Meaning: Aquinas timeline from Aquino to canonization
Must show (exact spelling, values, and units): "Forty-nine years, eight million words"; "1225"; "Aquino"; "1244"; "Dominican,"; "jailed 1 yr"; "1265"; "Summa"; "begun"; "1274"; "dies at 49"; "1323"; "saint"; "Albert: "this dumb ox's bellowing"; "will fill the world""; "Summa: 3 parts · 512 questions"; "Five Ways at I.2.3".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aquinas_five_ways-fig2 → `aquinas_five_ways-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The Ways stay left of the line: existence and unity, never Trinity.".
Meaning: Preambles versus mysteries with analogy bridge
Must show (exact spelling, values, and units): "Reason proves some truths; faith receives the rest"; "PREAMBLES (reason)"; "God exists · God is one"; "Five Ways prove these"; "also revealed, but provable"; "MYSTERIES (faith)"; "Trinity · Incarnation"; "revelation only"; "reason defends, never proves"; "ANALOGY bridges both: "good" of God and creatures"; "neither univocal (same) nor equivocal (unrelated)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aquinas_five_ways-fig3 → `aquinas_five_ways-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Stick-and-stone borrow motion now; sons keep living after fathers die.".
Meaning: Per se versus per accidens causal series
Must show (exact spelling, values, and units): "Hanging chains need ceilings; family lines don't"; "PER SE (hand–stick–stone)"; "HAND moves"; "STICK moves"; "STONE moves"; "all NOW · cut hand,"; "all stop → First!"; "PER ACCIDENS (fathers)"; "grandfather †"; "father †"; "son lives"; "past members rest"; "no First needed".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aquinas_five_ways-fig4 → `aquinas_five_ways-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Motion to Mind: five observed starting points converging on one First.".
Meaning: Five Ways mapped as five roads to one summit
Must show (exact spelling, values, and units): "Five roads, one summit"; "GOD"; "1 · MOTION"; "→ Mover"; "2 · CAUSES"; "→ Cause"; "3 · CONTINGENT"; "→ Necessary"; "4 · DEGREES"; "→ Maximum"; "5 · ENDS"; "→ Mind"; "each ends: "and this all understand to be God" · full theism comes later (I.3–26".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aquinas_five_ways-fig5 → `aquinas_five_ways-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Human law sits inside natural inside eternal; divine law adds the road beyond nature.".
Meaning: Four laws nested and five natural goods
Must show (exact spelling, values, and units): "Four laws nest; five goods guide"; "ETERNAL"; "NATURAL"; "HUMAN"; "5 NATURAL GOODS:"; "1 · preserve life"; "2 · family + children"; "3 · know truth"; "4 · ordered society"; "5 · worship God"; "+ DIVINE law (revealed):"; "supernatural end".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aquinas_five_ways-fig6 → `aquinas_five_ways-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Seven and a half centuries from condemnation to the analytic seminar.".
Meaning: Condemnation to revival timeline of Thomism
Must show (exact spelling, values, and units): "Condemned, canonized, criticized, revived"; "1277"; "219 condemned"; "(20 Thomist)"; "1323"; "canonized"; "1779–81"; "Hume·Kant"; "attack"; "1879"; "official"; "philosophy"; "today"; "analytic"; "Thomism"; "Russell: "just there, and that's all" · Feser et al. reply".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Cell Structure and Organelles · Anthocyan AI Lessons

File: `lessons/cell_structure.html` · Subject: Biology · Static figures: 8

### cell_structure-fig1 → `cell_structure-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Scale ladder from a human hand down to molecules, with the ranges of the eye and each microscope type and the Abbe limit marked.".
Meaning: Scale ladder from a human hand down to molecules, with the ranges of the eye and each micr
Must show (exact spelling, values, and units): "The Scale of Cells and Microscopes"; "smaller"; "human hand: 10 cm"; "eye limit: 100 um"; "animal cell: 20 um"; "bacterium: 1 um"; "Abbe limit: 0.2 um"; "ribosome: 0.02 um"; "unaided eye"; "light microscope"; "electron microscope".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### cell_structure-fig2 → `cell_structure-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Side-by-side prokaryotic and eukaryotic cells with shared structures and unique organelles labelled.".
Meaning: Side-by-side prokaryotic and eukaryotic cells with shared structures and unique organelles
Must show (exact spelling, values, and units): "Prokaryotic vs Eukaryotic Cells"; "Prokaryote (1 um)"; "nucleoid DNA"; "ribosomes + cell wall"; "flagellum"; "Eukaryote (20 um)"; "nucleus"; "mitochondrion"; "Golgi"; "ER + membrane"; "SA/V = 3/r: small cells exchange 20x more efficiently".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### cell_structure-fig3 → `cell_structure-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Fluid-mosaic bilayer with phospholipids, a channel protein, a pump, a receptor, and cholesterol labelled.".
Meaning: Fluid-mosaic bilayer with phospholipids, a channel protein, a pump, a receptor, and choles
Must show (exact spelling, values, and units): "The Fluid-Mosaic Membrane (8 nm thick)"; "outside cell"; "cytosol"; "tails"; "heads"; "channel"; "pump (ATP)"; "receptor"; "cholesterol"; "O2 diffuses freely; ions need channels; pumps use ATP".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### cell_structure-fig4 → `cell_structure-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Endomembrane pipeline from rough ER through the Golgi stack to vesicles, secretion, and a lysosome.".
Meaning: Endomembrane pipeline from rough ER through the Golgi stack to vesicles, secretion, and a 
Must show (exact spelling, values, and units): "The Endomembrane Pipeline: ER to Golgi"; "rough ER"; "ribosomes"; "vesicle"; "Golgi apparatus"; "cis in"; "trans out"; "secrete"; "pH 7"; "lysosome"; "pH 5"; "50+ acid hydrolases digest cargo at pH 5 (100x cytosol H+)"; "smooth ER: lipids + calcium + detox (no ribosomes)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### cell_structure-fig5 → `cell_structure-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Nucleus cutaway showing the envelope, a pore complex, chromatin, and the nucleolus with DNA packing levels.".
Meaning: Nucleus cutaway showing the envelope, a pore complex, chromatin, and the nucleolus with DN
Must show (exact spelling, values, and units): "The Nucleus: 2 m of DNA in 6 um"; "double envelope"; "nucleolus"; "chromatin"; "pore: 1000/s"; "packing levels"; "DNA 2 nm"; "nucleosomes 11 nm"; "30 nm fiber"; "chromosome 1400 nm"; "L = N x 0.34 nm: 3.0e9 bp = 1.02 m per set".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### cell_structure-fig6 → `cell_structure-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Mitochondrion and chloroplast side by side with inner membranes, electron flow, and ATP output labelled.".
Meaning: Mitochondrion and chloroplast side by side with inner membranes, electron flow, and ATP ou
Must show (exact spelling, values, and units): "Powerhouses: Mitochondrion and Chloroplast"; "mitochondrion (2 um)"; "cristae: e- chain"; "matrix: Krebs cycle"; "glucose + O2 -&gt; ATP (31)"; "chloroplast (5 um)"; "thylakoids: chlorophyll"; "stroma: Calvin cycle"; "light + CO2 -&gt; sugar"; "O2 + glucose"; "CO2 + H2O".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### cell_structure-fig7 → `cell_structure-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Cytoskeleton trio of microtubule, actin filament, and intermediate filament plus a kinesin hauling a vesicle.".
Meaning: Cytoskeleton trio of microtubule, actin filament, and intermediate filament plus a kinesin
Must show (exact spelling, values, and units): "The Cytoskeleton: Three Filament Systems"; "microtubule: 25 nm hollow tube (tubulin)"; "actin filament: 7 nm double helix"; "intermediate filament: 10 nm rope (keratin)"; "vesicle"; "kinesin: 8 nm steps"; "microtubule track (dynein walks back)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### cell_structure-fig8 → `cell_structure-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 Plant versus animal cell comparison with the wall, vacuole, chloroplasts, and junctions labelled.".
Meaning: Plant versus animal cell comparison with the wall, vacuole, chloroplasts, and junctions la
Must show (exact spelling, values, and units): "Plant vs Animal Cells"; "plant cell (wall)"; "central vacuole"; "chloroplasts"; "cellulose wall 0.5 um"; "plasmo-"; "desmata"; "animal cell (no wall)"; "nucleus"; "mito."; "Golgi"; "tight + gap junctions"; "M = image / actual: 30 um cell at 6 cm = 2000x".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Chemical Bonding: Ionic to Metallic · Anthocyan AI Lessons

File: `lessons/chemical_bonding.html` · Subject: Chemistry · Static figures: 8

### chemical_bonding-fig1 → `chemical_bonding-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Potential energy curve for H2: energy falls to a minimum of -436 kJ/mol at the 74 pm bond length, then rises steeply at shorter distances.".
Meaning: Potential energy curve for H2: energy falls to a minimum of -436 kJ/mol at the 74 pm bond 
Must show (exact spelling, values, and units): "Potential energy of H2: the bond well"; "Morse well with depth De = 436 kJ/mol"; "separated atoms: E = 0"; "E"; "internuclear distance r (pm)"; "0"; "100"; "200"; "300"; "400"; "minimum: -436 kJ/mol at 74 pm"; "repulsion wall"; "Bond length 74 pm; breaking the bond costs 436 kJ/mol".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### chemical_bonding-fig2 → `chemical_bonding-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Rock-salt lattice of NaCl: alternating Na+ and Cl- ions with six neighbors each at 276 pm, summing to a lattice energy of -787 kJ/mol.".
Meaning: Rock-salt lattice of NaCl: alternating Na+ and Cl- ions with six neighbors each at 276 pm,
Must show (exact spelling, values, and units): "Rock-salt lattice of NaCl"; "face-centered cubic: every ion has 6 neighbors"; "r0 = 276 pm"; "Na+"; "Cl-"; "Na+ cation"; "radius 102 pm"; "Cl- anion"; "radius 181 pm"; "Attractions over the lattice sum to U = -787 kJ/mol".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### chemical_bonding-fig3 → `chemical_bonding-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Lewis structures of H2 and CO2: the H-H shared pair, the O=C=O double bonds with lone pairs, and formal charges of zero on every atom.".
Meaning: Lewis structures of H2 and CO2: the H-H shared pair, the O=C=O double bonds with lone pair
Must show (exact spelling, values, and units): "Lewis structures: sharing to an octet"; "H2: one shared pair"; "H"; "shared pair"; "H:H, duet each"; "CO2: O=C=O"; "O"; "C"; "two C=O double bonds"; "lone pairs complete each O octet"; "FC = 0 on every atom: C: 4-(0+4), O: 6-(4+2)"; "16 valence electrons; every atom holds an octet".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### chemical_bonding-fig4 → `chemical_bonding-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The HF dipole of 1.82 D with partial charges across 92 pm, set against the electronegativity-difference scale from nonpolar C-H to ionic Na-Cl.".
Meaning: The HF dipole of 1.82 D with partial charges across 92 pm, set against the electronegativi
Must show (exact spelling, values, and units): "Polar bonds: the HF dipole and the scale"; "H"; "F"; "delta+"; "delta-"; "dipole 1.82 D across 92 pm"; "1.82 / 4.42 = 41% ionic"; "observed / fully ionic"; "Pauling curve: 55%"; "approximate, same verdict"; "C-H 0.35"; "H-Cl 0.96"; "HF 1.78"; "NaCl 2.23"; "electronegativity difference"; "below 0.4: nonpolar; 0.4 to 1.7: polar; above 1.7: ionic"; "Ionic and covalent are ends of one continuum".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### chemical_bonding-fig5 → `chemical_bonding-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 VSEPR geometries side by side: linear BeCl2 at 180 degrees, trigonal planar BF3 at 120 degrees, and tetrahedral CH4 at 109.5 degrees.".
Meaning: VSEPR geometries side by side: linear BeCl2 at 180 degrees, trigonal planar BF3 at 120 deg
Must show (exact spelling, values, and units): "VSEPR: domains set the shape"; "BeCl2: linear"; "Cl"; "Be"; "180 deg"; "2 domains: AX2"; "BF3: trigonal planar"; "B"; "F"; "120 deg"; "3 domains: AX3"; "CH4: tetrahedral"; "C"; "H"; "109.5 deg"; "4 domains: AX4"; "Lone pairs compress angles: NH3 at 107 deg, H2O at 104.5 deg"; "Wedge comes out; dash goes back".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### chemical_bonding-fig6 → `chemical_bonding-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Head-on sigma overlap and sideways pi overlap of p orbitals, beside the O2 molecular orbital ladder with 10 bonding and 6 antibonding electrons.".
Meaning: Head-on sigma overlap and sideways pi overlap of p orbitals, beside the O2 molecular orbit
Must show (exact spelling, values, and units): "Sigma and pi overlap, O2 orbitals"; "sigma: head-on"; "along the bond axis"; "pi: sideways"; "above and below axis"; "O2 ladder: 10 bonding, 6 antibonding"; "pi*"; "2 e"; "sig 2p"; "pi 2p"; "4 e"; "sig 2s*"; "sig 2s"; "BO = (10 - 6) / 2 = 2"; "starred levels are antibonding".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### chemical_bonding-fig7 → `chemical_bonding-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Electron sea around copper ion cores beside band diagrams: overlapping bands in copper, a 1.1 eV gap in silicon, and a 5.5 eV gap in diamond.".
Meaning: Electron sea around copper ion cores beside band diagrams: overlapping bands in copper, a 
Must show (exact spelling, values, and units): "Electron sea and energy bands"; "Cu: conductor"; "EF"; "bands overlap"; "free electron sea"; "Si: semiconductor"; "gap 1.1 eV"; "heat or doping bridges it"; "diamond: insulator"; "gap 5.5 eV"; "electrons blocked"; "conduction band"; "valence band"; "Cu conducts at 5.96e7 S/m; a pinch of P makes Si switchable".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### chemical_bonding-fig8 → `chemical_bonding-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 Bond-type triangle with ionic NaCl, covalent H2, and metallic Cu at the corners, plus property tests that identify each type.".
Meaning: Bond-type triangle with ionic NaCl, covalent H2, and metallic Cu at the corners, plus prop
Must show (exact spelling, values, and units): "The bond-type triangle"; "Ionic: NaCl"; "Covalent: H2"; "Metallic: Cu"; "HF polar"; "SiO2"; "graphite"; "polar bonds"; "alloys"; "brittle, high mp, conducts molten: ionic; soft, low mp: molecular"; "lustrous, malleable, conducts solid: metallic".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Black Holes and Event Horizons · Anthocyan AI Lessons

File: `lessons/black_holes_event_horizons.html` · Subject: Physics · Static figures: 8

### black_holes_event_horizons-fig1 → `black_holes_event_horizons-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Escape speed ladder from Earth through the Sun and white dwarfs up to light speed at a black hole.".
Meaning: Escape speed ladder from Earth through the Sun and white dwarfs up to light speed at a bla
Must show (exact spelling, values, and units): "Figure 1: Escape ladder to light speed"; "Earth: 11 km/s"; "Sun: 618 km/s"; "white dwarf: 0.05 c"; "black hole: c"; "escape speed grows".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### black_holes_event_horizons-fig2 → `black_holes_event_horizons-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Schwarzschild radius against mass on a log-log plot from mountains to supermassive black holes.".
Meaning: Schwarzschild radius against mass on a log-log plot from mountains to supermassive black h
Must show (exact spelling, values, and units): "Figure 2: Radius grows with mass"; "mass (log)"; "Rs (log)"; "Rs = 2GM/c^2"; "Earth: 9 mm"; "Sgr A*: 12M km".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### black_holes_event_horizons-fig3 → `black_holes_event_horizons-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Light cones tipping inward near the horizon with frozen infall signals and the point of no return.".
Meaning: Light cones tipping inward near the horizon with frozen infall signals and the point of no
Must show (exact spelling, values, and units): "Figure 3: Tipping light cones"; "singularity?"; "far: cones open"; "near: cones tip in"; "horizon: no way out"; "event horizon".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### black_holes_event_horizons-fig4 → `black_holes_event_horizons-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Photon sphere with trapped looping rays, escape paths, plunge paths, and the bright ring around the dark shadow.".
Meaning: Photon sphere with trapped looping rays, escape paths, plunge paths, and the bright ring a
Must show (exact spelling, values, and units): "Figure 4: Photon ring and shadow"; "shadow"; "photon sphere 1.5 Rs"; "escape ray"; "shadow radius 2.6 Rs".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### black_holes_event_horizons-fig5 → `black_holes_event_horizons-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Spaghettification diagram with stretching arrows along the fall line and squeezing arrows across it near the horizon.".
Meaning: Spaghettification diagram with stretching arrows along the fall line and squeezing arrows 
Must show (exact spelling, values, and units): "Figure 5: Stretch and squeeze"; "round astronaut"; "squeeze in"; "stretch out"; "horizon crossing"; "tidal gradients".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### black_holes_event_horizons-fig6 → `black_holes_event_horizons-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Accretion disk with hot inner rim, magnetic jet beams along the poles, and the shadowed hole at the center.".
Meaning: Accretion disk with hot inner rim, magnetic jet beams along the poles, and the shadowed ho
Must show (exact spelling, values, and units): "Figure 6: Disk and jets engine"; "hole"; "hot inner rim"; "cool outer disk"; "jet beam"; "Eddington cap".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### black_holes_event_horizons-fig7 → `black_holes_event_horizons-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Pair splitting at the horizon with one particle escaping as Hawking radiation while the hole loses mass.".
Meaning: Pair splitting at the horizon with one particle escaping as Hawking radiation while the ho
Must show (exact spelling, values, and units): "Figure 7: Horizon pair splitting"; "horizon"; "escapes: Hawking glow"; "falls in: mass loss"; "hole shrinks"; "inside".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### black_holes_event_horizons-fig8 → `black_holes_event_horizons-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 Earth-sized telescope network resolving the shadow of M87 star with its bright asymmetric ring.".
Meaning: Earth-sized telescope network resolving the shadow of M87 star with its bright asymmetric 
Must show (exact spelling, values, and units): "Figure 8: Imaging the shadow"; "M87 ring"; "Earth-sized array"; "dish"; "40 microarcsec".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Boolean Algebra and Digital Logic · Anthocyan AI Lessons

File: `lessons/boolean_algebra.html` · Subject: Mathematics · Static figures: 8

### boolean_algebra-fig1 → `boolean_algebra-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The three basic gates with their symbols, Boolean expressions, and complete truth tables: AND outputs 1 only for input 11, OR outputs 0 only for 00, and NOT flips its input.".
Meaning: The three basic gates with their symbols, Boolean expressions, and complete truth tables: 
Must show (exact spelling, values, and units): "The three basic gates and their truth tables"; "AND: F = AB"; "A"; "B"; "F"; "A B : F"; "0 0 : 0"; "0 1 : 0"; "1 0 : 0"; "1 1 : 1"; "OR: F = A + B"; "0 1 : 1"; "1 0 : 1"; "NOT: F = A'"; "A : F"; "0 : 1"; "1 : 0"; "1 = TRUE (high voltage), 0 = FALSE (low voltage)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### boolean_algebra-fig2 → `boolean_algebra-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Two equivalent circuits for the distributive law: A AND (B OR C) on the left and (A AND B) OR (A AND C) on the right, with identical outputs on all 8 input rows.".
Meaning: Two equivalent circuits for the distributive law: A AND (B OR C) on the left and (A AND B)
Must show (exact spelling, values, and units): "Distributive law: A AND (B OR C) = (A AND B) OR (A AND C)"; "OR"; "B"; "C"; "AND"; "A"; "F"; "left: 2 gates"; "="; "right: 3 gates"; "Identical outputs on all 8 input rows"; "8 of 8 rows match".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### boolean_algebra-fig3 → `boolean_algebra-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 De Morgan equivalence in gates: a NAND gate on the left performs the same function as an OR gate with inverted inputs on the right, converting NOT (A AND B) into (NOT A) OR (NOT B).".
Meaning: De Morgan equivalence in gates: a NAND gate on the left performs the same function as an O
Must show (exact spelling, values, and units): "De Morgan: NOT (A AND B) = (NOT A) OR (NOT B)"; "NOT (A AND B)"; "A"; "B"; "NAND gate"; "same function"; "(NOT A) OR (NOT B)"; "F"; "OR with inverted inputs"; "Truth table: 00:1, 01:1, 10:1, 11:0"; "bubble-pushing rule: a bubble crossing a gate flips AND to OR".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### boolean_algebra-fig4 → `boolean_algebra-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Sum-of-products construction for XOR: the truth-table rows 01 and 10 feed two AND gates for A'B and AB', whose outputs an OR gate collects into F.".
Meaning: Sum-of-products construction for XOR: the truth-table rows 01 and 10 feed two AND gates fo
Must show (exact spelling, values, and units): "Sum of products: XOR = A'B + AB' built from two rows"; "A"; "B"; "A'"; "B'"; "AND"; "row 01"; "row 10"; "OR"; "F"; "rows of 1:"; "01"; "10"; "rest: 0"; "each AND fires on exactly one row; the OR collects them"; "F = A'B + AB'".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### boolean_algebra-fig5 → `boolean_algebra-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Three-variable Karnaugh map for F = sum m(0,1,4,5) with Gray-code axes, where a wrapped group of four cells (top and bottom rows) collapses the function to F = B'.".
Meaning: Three-variable Karnaugh map for F = sum m(0,1,4,5) with Gray-code axes, where a wrapped gr
Must show (exact spelling, values, and units): "Karnaugh map: a wrapped group of 4 gives F = B'"; "0"; "1"; "C"; "00"; "01"; "11"; "10"; "AB"; "wrap"; "rows AB in Gray code, cols C"; "top and bottom rows are neighbors: one group of 4"; "ones: m0, m1, m4, m5"; "F = B'"; "B = 0 in all four cells"; "A and C change,"; "so they drop out".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### boolean_algebra-fig6 → `boolean_algebra-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Cost comparison bars showing the consensus term removal: AB + A'C + BC at 6 literals shrinks to AB + A'C at 4 literals with identical truth tables.".
Meaning: Cost comparison bars showing the consensus term removal: AB + A&#x27;C + BC at 6 literals shrin
Must show (exact spelling, values, and units): "Minimization payoff: 6 literals shrink to 4"; "0"; "2"; "4"; "6"; "literals"; "before"; "AB + A'C + BC"; "after"; "AB + A'C"; "drop BC"; "same truth table, less hardware"; "saves 2 literals"; "saves 1 gate".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### boolean_algebra-fig7 → `boolean_algebra-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Full-adder gate diagram with inputs A, B, and carry-in feeding two XOR, two AND, and one OR gate to produce the sum S and carry-out Cout.".
Meaning: Full-adder gate diagram with inputs A, B, and carry-in feeding two XOR, two AND, and one O
Must show (exact spelling, values, and units): "Full adder: one column of binary addition"; "XOR"; "AND"; "OR"; "A"; "B"; "H"; "Cin"; "S"; "Cout"; "H = A XOR B (half-adder sum)"; "S = A XOR B XOR Cin"; "Cout = AB + A.Cin + B.Cin".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### boolean_algebra-fig8 → `boolean_algebra-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 NAND universality in three mini circuits: NOT from one NAND with tied inputs, AND from two NANDs, and OR from three NANDs.".
Meaning: NAND universality in three mini circuits: NOT from one NAND with tied inputs, AND from two
Must show (exact spelling, values, and units): "One gate builds everything: NOT, AND, OR from NAND"; "NAND"; "A"; "A'"; "NOT: 1 NAND"; "B"; "AB"; "AND: 2 NANDs"; "B'"; "A+B"; "OR: 3 NANDs"; "any function = NANDs + wires".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Big-O Notation &amp; Growth Rates · Anthocyan AI Lessons

File: `lessons/big_o_notation.html` · Subject: Computer Science · Static figures: 8

### big_o_notation-fig1 → `big_o_notation-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Two curves racing as input size n grows: a single scan climbs as a straight line while an all-pairs scan climbs as a parabola, showing why scaling beats stopwatch timing.".
Meaning: Two curves racing as input size n grows: a single scan climbs as a straight line while an 
Must show (exact spelling, values, and units): "Scaling beats stopwatches: linear vs quadratic"; "single scan: T(n) = n"; "all-pairs: T(n) = n^2 / 25"; "at n = 50: 50 vs 100 operations"; "n (input size)"; "operations"; "0"; "25"; "50"; "100".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### big_o_notation-fig2 → `big_o_notation-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Seven growth curves from flat O(1) to skyrocketing O(2^n) compared at n = 16, with operation counts 1, 4, 16, 64, 256, 4096, and 65536 showing the ladder.".
Meaning: Seven growth curves from flat O(1) to skyrocketing O(2^n) compared at n = 16, with operati
Must show (exact spelling, values, and units): "The growth ladder: operation counts at n = 16"; "O(1)"; "O(log n)"; "O(n)"; "O(n log n)"; "O(n^2)"; "O(n^3)"; "O(2^n)"; "1"; "4"; "16"; "64"; "256"; "4096"; "65536"; "bar length is logarithmic: each extra step right multiplies the work".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### big_o_notation-fig3 → `big_o_notation-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 The formal definition drawn: f(n) = 3n^2 + 5n + 2 stays below the scaled bound 10n^2 from n0 = 1 onward, touching it exactly at n = 1.".
Meaning: The formal definition drawn: f(n) = 3n^2 + 5n + 2 stays below the scaled bound 10n^2 from 
Must show (exact spelling, values, and units): "Big-O drawn: f(n) never crosses 10n^2"; "c g(n) = 10n^2"; "f(n) = 3n^2 + 5n + 2"; "n0 = 1"; "curves touch: f(1) = 10"; "n"; "operations"; "0"; "2"; "4"; "6"; "8"; "10"; "400"; "800"; "1200".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### big_o_notation-fig4 → `big_o_notation-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Best, average, and worst case curves for linear search: the flat 1 probe best case, the (n+1)/2 average line, and the n worst-case diagonal, meeting at n = 0 and spreading apart.".
Meaning: Best, average, and worst case curves for linear search: the flat 1 probe best case, the (n
Must show (exact spelling, values, and units): "One algorithm, three stories: linear search"; "worst: n = 100"; "average: (n+1)/2 = 50.5"; "best: 1"; "n (list length)"; "probes"; "0"; "50"; "100".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### big_o_notation-fig5 → `big_o_notation-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 A bar chart of the cubic share of 5n^3 + 200n^2 + 30n + 1000 at n = 10, 100, and 1000, rising from 19 percent to 71 percent to 96 percent.".
Meaning: A bar chart of the cubic share of 5n^3 + 200n^2 + 30n + 1000 at n = 10, 100, and 1000, ris
Must show (exact spelling, values, and units): "The cubic term takes over: 5n^3 vs the rest"; "19%"; "71%"; "96%"; "n = 10"; "n = 100"; "n = 1000"; "half"; "cubic share of total work"; "0%"; "25%"; "50%"; "75%"; "100%".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### big_o_notation-fig6 → `big_o_notation-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Three loop patterns drawn as iteration grids: a single row of 8 cells for O(n), a full 8-by-8 square of 64 cells for O(n^2), and a shaded triangle of 36 cells for triangular loops.".
Meaning: Three loop patterns drawn as iteration grids: a single row of 8 cells for O(n), a full 8-b
Must show (exact spelling, values, and units): "Loop shapes: a row, a square, and a triangle"; "(a) row"; "single loop: 8 steps = O(n)"; "(b) square"; "nested loops: 64 steps = O(n^2)"; "(c) triangle"; "triangular: 36 steps = O(n^2)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### big_o_notation-fig7 → `big_o_notation-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 The crossover race: 2n^2 starts below 64n log2 n, ties it exactly at n = 256, then falls behind badly by n = 600, with the tie point marked.".
Meaning: The crossover race: 2n^2 starts below 64n log2 n, ties it exactly at n = 256, then falls b
Must show (exact spelling, values, and units): "Crossover: quadratic starts ahead, linearithmic wins"; "crossover: n = 256"; "A: 2n^2"; "B: 64n log n"; "at n = 600: 720,000 vs 354,000 operations"; "n"; "operations"; "0"; "200"; "256"; "400"; "600"; "240000"; "480000"; "720000".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### big_o_notation-fig8 → `big_o_notation-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 The exponential wall: time to check all 2^n subsets at one billion checks per second, from microseconds at n = 10 to millions of years at n = 80, against the nearly flat n^3 curve.".
Meaning: The exponential wall: time to check all 2^n subsets at one billion checks per second, from
Must show (exact spelling, values, and units): "The exponential wall at one billion checks per second"; "2^n subsets"; "n^3 stays tiny"; "1 us"; "1 ms"; "1 s"; "18 min"; "13 days"; "36 yr"; "37 kyr"; "38 Myr"; "1 second"; "1 day"; "1 year"; "n^3"; "n (subset size)"; "time (log scale)"; "10"; "20"; "30"; "40"; "50"; "60"; "70"; "80".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Actuarial Mathematics · Anthocyan AI Lessons

File: `lessons/actuarial_mathematics.html` · Subject: Mathematics · Static figures: 6

### actuarial_mathematics-fig1 → `actuarial_mathematics-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Compound accumulation (teal, $1.06^t$) curves away from simple interest (dashed) because interest itself earns interest. By year 20 the factors are 3.21 versus 2.20.".
Meaning: Compound accumulation at 6 percent curves above simple interest over twenty years
Must show (exact spelling, values, and units): "Years t"; "Accumulation factor a(t)"; "Compound (1.06)^t"; "Simple 1 + 0.06t"; "3.21"; "2.20".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### actuarial_mathematics-fig2 → `actuarial_mathematics-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The annuity-immediate factor at 5% rises with the number of payments and levels off at the perpetuity value $1/i = 20$. Twelve payments are worth 8.86 per unit.".
Meaning: Annuity-immediate present value factor rising toward the perpetuity limit twenty at five percent
Must show (exact spelling, values, and units): "Number of payments n"; "a-angle-n at 5%"; "Perpetuity limit 1/i = 20"; "n = 12: 8.86".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### actuarial_mathematics-fig3 → `actuarial_mathematics-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Outstanding balance on a 120000 loan (nominal 6% monthly, 240 payments) falls slowly at first while payments are mostly interest, then faster. After 60 months about 101887 remains.".
Meaning: Outstanding loan balance declining slowly at first then faster to zero over twenty years
Must show (exact spelling, values, and units): "Months elapsed"; "Outstanding balance"; "After 60 months: about 101887"; "120000".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### actuarial_mathematics-fig4 → `actuarial_mathematics-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 A stylized survival curve: from 100000 lives at 40, most survive into their sixties, then numbers fall steeply after 80 as $q_x$ grows.".
Meaning: Survival curve showing survivors per hundred thousand falling gently then steeply after age eighty
Must show (exact spelling, values, and units): "Age x"; "Survivors l_x per 100000"; "Most survive to 65"; "Steep fall after 80".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### actuarial_mathematics-fig5 → `actuarial_mathematics-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Prospective reserve per unit benefit starts at zero and climbs as mortality rises and remaining premiums shrink, approaching the full benefit at advanced ages.".
Meaning: Whole-life prospective reserve starting at zero and rising toward the benefit as the insured ages
Must show (exact spelling, values, and units): "Policy year t"; "Reserve V_t per unit benefit"; "V_0 = 0 at issue"; "Rises toward 1".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### actuarial_mathematics-fig6 → `actuarial_mathematics-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Aggregate yearly claims for $\lambda = 4$ exponential severities (mean 2500): centred on 10000 with standard deviation about 7071. Premiums must cover the spread, not just the mean.".
Meaning: Histogram of aggregate yearly claims centred near ten thousand with a bell shape
Must show (exact spelling, values, and units): "Aggregate claims S per year"; "Density"; "Mean 10000".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Biodiversity Conservation Practice · Anthocyan AI Lessons

File: `lessons/biodiversity_conservation_practice.html` · Subject: Environmental Science · Static figures: 6

### biodiversity_conservation_practice-fig1 → `biodiversity_conservation_practice-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Two four-species communities: even counts 25/25/25/25 give H = 1.39, while 91/3/3/3 gives H = 0.40, showing why richness alone misleads.".
Meaning: Same richness, different diversity
Must show (exact spelling, values, and units): "Same richness, different diversity"; "four species in each community: evenness drives the Shannon index"; "equal: H = 1.39"; "25%"; "counts 25, 25, 25, 25"; "dominant: H = 0.40"; "91%"; "3%"; "counts 91, 3, 3, 3: same richness, far lower evenness"; "H = 1.39 when even, H = 0.40 when one species dominates at 91%".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### biodiversity_conservation_practice-fig2 → `biodiversity_conservation_practice-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Population of 12,400 declining 3.2% per year for 25 years reaches 5,499, a 55.6% fall that crosses the 50% Criterion A threshold.".
Meaning: A steady 3.2% yearly loss removes over half in 25 years
Must show (exact spelling, values, and units): "A steady 3.2% yearly loss removes over half in 25 years"; "12,400 individuals declining at r = 0.032 per year"; "50% left"; "12,400"; "5,499"; "year 0"; "year 25 at -3.2%/yr"; "decline 55.6%: past the 50% Vulnerable threshold (Criterion A), short of 70% End"; "5,499 remain: a decline of 55.6%, past the 50% line".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### biodiversity_conservation_practice-fig3 → `biodiversity_conservation_practice-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Mark-recapture arithmetic: 120 marked, 90 resampled, 15 marked among them, so N = 120 x 90 / 15 = 720 (Chapman 687).".
Meaning: Mark, resample, and the marked fraction reveals N
Must show (exact spelling, values, and units): "Mark, resample, and the marked fraction reveals N"; "first capture marks 120 animals; the second sample of 90 holds 15 marks"; "Mark M = 120"; "marked and released"; "Sample C = 90"; "second capture"; "Recaptured R = 15"; "already marked"; "N = M x C / R = 120 x 90 / 15 = 720"; "Chapman correction: (121 x 91 / 16) - 1 = 687, preferred when R is small"; "Lincoln-Petersen N = 720; Chapman preferred at 687 when R is small".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### biodiversity_conservation_practice-fig4 → `biodiversity_conservation_practice-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Species-area curve with z = 0.25: 100 km2 holds 80 species and 400 km2 holds about 113, a 1.41-fold gain for a fourfold area gain.".
Meaning: Species accumulate with area, but with diminishing returns
Must show (exact spelling, values, and units): "Species accumulate with area, but with diminishing returns"; "species-area relationship with z = 0.25 from 100 km2 to 400 km2"; "80 species"; "100 km2"; "113 species"; "400 km2"; "area x4 with z = 0.25 gives species x 4^0.25 = x1.41: 80 to 113"; "area x4 gives species x1.41: 80 to 113 species".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### biodiversity_conservation_practice-fig5 → `biodiversity_conservation_practice-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Logistic recovery from 52 founders with K = 600 and r = 0.35: 300 animals at year 6.7 and about 569 by year 15.".
Meaning: Logistic recovery from 52 founders toward K = 600
Must show (exact spelling, values, and units): "Logistic recovery from 52 founders toward K = 600"; "growth at r = 0.35 per year, half-saturation at year 6.7"; "K = 600"; "300 = K/2"; "52"; "300 at year 6.7"; "release"; "year 15: 569"; "300 animals at year 6.7; 569 by year 15 on the logistic curve".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### biodiversity_conservation_practice-fig6 → `biodiversity_conservation_practice-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Site A gives 7.5 new species per $M; after choosing A, Site C (3.0) beats Site B (2.5), so the greedy portfolio is A plus C for 27 species at \$5.4M.".
Meaning: Complementarity: marginal gain per dollar decides
Must show (exact spelling, values, and units): "Complementarity: marginal gain per dollar decides"; "standalone efficiency first, then gain remaining after Site A"; "A: 7.5"; "Site A $2.4M"; "B after A: 2.5"; "Site B $1.2M"; "C after A: 3.0"; "Site C $3.0M"; "new species per $M: greedy takes A first, then C (3.0 beats 2.5): 27 species for"; "greedy portfolio A then C secures 27 new species for $5.4M".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Business Strategy Models · Anthocyan AI Lessons

File: `lessons/business_strategy_models.html` · Subject: Business · Static figures: 6

### business_strategy_models-fig1 → `business_strategy_models-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Porter value chain. Support activities underpin every primary step; margin is what remains between willingness to pay and the full cost of the chain.".
Meaning: The value chain: margin lives between cost and willingness to pay
Must show (exact spelling, values, and units): "The value chain: margin lives between cost and willingness to pay"; "primary activities move the product; support activities make each step cheaper o"; "Support activities: firm infrastructure · human resources · technology · procure"; "each support activity can lower the cost of every primary activity it touches"; "Inbound"; "logistics"; "Operations"; "make it"; "Outbound"; "Marketing"; "&amp; sales"; "Service"; "after-sales"; "MARGIN = willingness to pay − total activity cost"; "advantage = do an activity cheaper than rivals, or in a way buyers pay more for"; "measure it with ROIC against WACC: Chapter 1 worked example follows".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### business_strategy_models-fig2 → `business_strategy_models-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The five forces around an industry. Rivalry sits in the centre; entrants and substitutes attack from outside, powerful suppliers and buyers squeeze from the sides.".
Meaning: Five forces set the ceiling on industry profit
Must show (exact spelling, values, and units): "Five forces set the ceiling on industry profit"; "strong forces press prices down and costs up; the average firm earns less"; "Threat of new entrants"; "Rivalry among"; "existing firms"; "Threat of substitutes"; "Supplier power"; "Buyer power"; "score each force 1 (weak pressure) to 5 (strong), then average: Chapter 2 exampl".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### business_strategy_models-fig3 → `business_strategy_models-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 SWOT grid with evidence entries. Internal columns (strengths, weaknesses) meet external rows (opportunities, threats); TOWS pairs the boxes into moves.".
Meaning: SWOT sorts evidence before it plans anything
Must show (exact spelling, values, and units): "SWOT sorts evidence before it plans anything"; "inside the firm versus outside it; helpful versus harmful — then TOWS turns list"; "STRENGTHS (internal, +)"; "brand buyers trust"; "proprietary process"; "dense service network"; "WEAKNESSES (internal, −)"; "ageing plant"; "thin digital skills"; "single-source supplier"; "OPPORTUNITIES (external, +)"; "export demand +20%/yr"; "rivals exiting region"; "new regulation favours us"; "THREATS (external, −)"; "low-cost importer entry"; "input prices rising"; "buyer consolidation"; "TOWS pairs them: SO attack · WO fix to seize · ST shield · WT retreat".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### business_strategy_models-fig4 → `business_strategy_models-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 BCG matrix. Bubble size is unit revenue: big cash cows fund stars and selected question marks; dogs are candidates for exit.".
Meaning: The growth-share matrix sorts units by cash appetite
Must show (exact spelling, values, and units): "The growth-share matrix sorts units by cash appetite"; "high growth drinks cash; high relative share pours it — balance the portfolio"; "QUESTION MARKS"; "STARS"; "DOGS"; "CASH COWS"; "B"; "A"; "E"; "C"; "D"; "relative share 1.0 = parity with the largest rival · growth 10% splits fast from".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### business_strategy_models-fig5 → `business_strategy_models-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Related businesses overlap in shared resources; the overlap is where synergy lives. An unrelated unit must pass its own centre test.".
Meaning: Related diversification pays only when 2 + 2 makes 5
Must show (exact spelling, values, and units): "Related diversification pays only when 2 + 2 makes 5"; "shared resources create synergy; unrelated units must justify the corporate cent"; "Business A"; "V(A) = USD 300m"; "Business B"; "V(B) = USD 180m"; "shared brand,"; "plant, salesforce"; "synergy USD 40m"; "Unrelated C"; "own centre test"; "V(AB) = USD 520m beats 300 + 180 = USD 480m by USD 40m — Chapter 5 example".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### business_strategy_models-fig6 → `business_strategy_models-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Balanced Scorecard strategy map. Financial proof at the top traces down to the learning investments that cause it.".
Meaning: The Balanced Scorecard turns strategy into measured causes
Must show (exact spelling, values, and units): "The Balanced Scorecard turns strategy into measured causes"; "learning drives processes, processes drive customers, customers drive financial "; "FINANCIAL — lagging proof"; "ROIC · free cash flow · economic profit"; "CUSTOMER — value earned"; "retention · share · willingness to pay"; "INTERNAL PROCESS — the work itself"; "quality · cycle time · launch rate"; "LEARNING &amp; GROWTH — capability built"; "skills · data · culture · OKR delivery"; "USD 700m continuing value in Chapter 6 must trace back down this chain".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Von Thünen: Rings of Farming Around the Market · Anthocyan AI Lessons

File: `lessons/agriculture_von_thunen.html` · Subject: Geography · Static figures: 6

### agriculture_von_thunen-fig1 → `agriculture_von_thunen-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Land rent declines linearly from $500$ at the market to zero at the farming margin.".
Meaning: Rent gradient from market to margin
Must show (exact spelling, values, and units): "Rent gradient from market to margin"; "R=500 at market"; "R=250 halfway"; "distance from market (km)"; "land rent ($)"; "rent falls linearly with distance".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agriculture_von_thunen-fig2 → `agriculture_von_thunen-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 At $10$ km dairy outbids everyone ($480$); far out only ranching survives.".
Meaning: Who outbids whom near the city
Must show (exact spelling, values, and units): "Who outbids whom near the city"; "480"; "dairy"; "360"; "forest"; "240"; "grain"; "120"; "ranch"; "rent $/ha at 10 km from market".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agriculture_von_thunen-fig3 → `agriculture_von_thunen-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Dairy, forest, grain, ranching: transport burden decides each ring.".
Meaning: The four rings around the market
Must show (exact spelling, values, and units): "The four rings around the market"; "market city"; "1 · dairy + market gardening"; "2 · forest (firewood)"; "3 · grains + field crops"; "4 · ranching → wilderness"; "distance →".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agriculture_von_thunen-fig4 → `agriculture_von_thunen-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Heavy goods lose $8$/km and hug the city; light goods lose $2$/km and range far.".
Meaning: Steep vs shallow gradients
Must show (exact spelling, values, and units): "Steep vs shallow gradients"; "heavy goods"; "high freight"; "rent dives fast"; "−$8/km"; "light goods"; "low freight"; "farms far out"; "−$2/km"; "vs"; "steeper gradient hugs the market".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agriculture_von_thunen-fig5 → `agriculture_von_thunen-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Technology, roads, trade, and policy stretch and warp the classic rings.".
Meaning: Four forces reshaping the rings
Must show (exact spelling, values, and units): "Four forces reshaping the rings"; "refrigeration"; "perishables travel far"; "motorways"; "freight rates fall"; "global markets"; "many cities"; "policy"; "subsidies + greenbelts".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agriculture_von_thunen-fig6 → `agriculture_von_thunen-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 From glasshouses to pasture: the fringe replays von Thünen with suburbs bidding too.".
Meaning: Belts of the modern fringe
Must show (exact spelling, values, and units): "Belts of the modern fringe"; "inner fringe"; "hobby farms + glasshouses"; "0–10 km"; "market gardens"; "fresh veg, daily delivery"; "10–20 km"; "arable belt"; "grains + oilseed"; "20–40 km"; "extensive margin"; "pasture + woodland"; "40 km +"; "belts around a modern city".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.
