# AI figure prompts �?batch 13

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

## Lesson: Wintering Colonies · Anthocyan AI Lessons

File: `lessons/apiar_wintering.html` · Subject: Beekeeping and Apiary Science · Static figures: 6

### apiar_wintering-fig1 �?`apiar_wintering-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Queens race out in sixteen days while drones take twenty-four, so graft timing rules the yard.".
Meaning: Development days by caste
Must show (exact spelling, values, and units): "Development days by caste"; "queen"; "16"; "worker"; "21"; "drone"; "24"; "days from egg to emergence".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_wintering-fig2 �?`apiar_wintering-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The bottom super fills first and heaviest, so add new boxes underneath the full ones.".
Meaning: Ripe honey per super
Must show (exact spelling, values, and units): "Ripe honey per super"; "super 1"; "92"; "super 2"; "80"; "super 3"; "58"; "kilograms of honey per super".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_wintering-fig3 �?`apiar_wintering-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Mites crowd drone brood first, so an uncapping fork beats a guess.".
Meaning: Where mites hide in the hive
Must show (exact spelling, values, and units): "Where mites hide in the hive"; "drone"; "worker"; "floor"; "queen"; "comb"; "lid"; "mites favor drone brood"; "check there first".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_wintering-fig4 �?`apiar_wintering-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Smoke, open, lift, close: slow hands keep the colony calm and the keeper sting-free.".
Meaning: The calm inspection chain
Must show (exact spelling, values, and units): "The calm inspection chain"; "Smoke"; "one puff waits"; "Open"; "crack the seal"; "Lift"; "read each frame"; "Close"; "seal it back"; "slow hands, few stings".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_wintering-fig5 �?`apiar_wintering-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 February and January eat deepest as brood rearing restarts inside the cluster.".
Meaning: Stores burned by month
Must show (exact spelling, values, and units): "Stores burned by month"; "dec"; "16"; "jan"; "18"; "feb"; "18"; "kilograms eaten each month".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_wintering-fig6 �?`apiar_wintering-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Pull, spin, fill, label: the lot identity never breaks between hive and shelf.".
Meaning: From hive to labeled jar
Must show (exact spelling, values, and units): "From hive to labeled jar"; "Pull"; "take ripe frames"; "Spin"; "extract and settle"; "Fill"; "jar each lot"; "Label"; "yard plus date"; "lot identity never breaks".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Approximation Algorithms · Anthocyan AI Lessons

File: `lessons/approximation_algorithms.html` · Subject: Computer Science · Static figures: 6

### approximation_algorithms-fig1 �?`approximation_algorithms-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Bars compare OPT 20, the 2-approximation bound 40, and an achieved cost 35 for ratio 1.75, showing how the guarantee caps the worst case while instances often beat it.".
Meaning: Bars compare OPT 20, a 2-approximation bound of 40, and an achieved cost of 35 with ratio 1.75
Must show (exact spelling, values, and units): "A 2-approximation promises at most twice optimal"; "minimization: ALG ≤ α·OPT with α = 2 and OPT = 20"; "OPT 20"; "optimal"; "ALG 35"; "returned"; "bound 40"; "α·OPT"; "achieved ratio 35/20 = 1.75 ≤ 2: the promise holds with room to spare".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_algorithms-fig2 �?`approximation_algorithms-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Path P9 with greedy matching (1,2), (3,4), (5,6), (7,8): endpoint cover has 8 vertices against OPT 4, so the 2-approximation ratio is achieved exactly.".
Meaning: Path on 9 vertices shows greedy matching edges (1,2) (3,4) (5,6) (7,8), cover size 8 versus OPT 4
Must show (exact spelling, values, and units): "Path P9: matching 4, cover 8, OPT 4"; "bold edges are the maximal matching; filled vertices are the cover"; "1"; "2"; "3"; "4"; "5"; "6"; "7"; "8"; "9"; "cover = {1,2,3,4,5,6,7,8} (size 8); OPT = {2,4,6,8} (size 4)"; "ratio 8/4 = 2 exactly: the factor-2 analysis is tight"; "|M| = 4 ≤ OPT = 4 ≤ cover = 8 = 2|M|".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_algorithms-fig3 �?`approximation_algorithms-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Trap instance: greedy takes {1,2,4,5} first, stranding {3,6} into two extra picks for 3 sets total, while OPT uses {1,2,3} and {4,5,6}; ratio 1.5 stays under H6 = 2.45.".
Meaning: Trap instance: greedy picks set {1,2,4,5} first then needs two more sets for total 3 while OPT uses {1,2,3} and {4,5,6}
Must show (exact spelling, values, and units): "Greedy can be trapped, but only by a log factor"; "universe {1..6}; trap set T = {1,2,4,5} covers 4 first"; "greedy order"; "1. T = {1,2,4,5} (4 new)"; "2. {1,2,3} adds {3} only"; "3. {4,5,6} adds {6} only"; "total 3 sets"; "optimal cover"; "A = {1,2,3}"; "B = {4,5,6}"; "OPT = 2 sets, ratio 3/2 = 1.5"; "guarantee: cost ≤ H₆·OPT = 2.45 × 2, so 3 sets sit well inside the bound".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_algorithms-fig4 �?`approximation_algorithms-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Four terminals linked through a central Steiner hub for OPT 40, beside the factoring chain: terminal MST 64 stays within twice OPT, and the returned tree weighs 64 against the 2.OPT = 80 bound.".
Meaning: Four terminals around a central Steiner hub: optimal tree 40, terminal MST 64 within twice OPT (80)
Must show (exact spelling, values, and units): "Steiner hub beats terminal-only links"; "terminals at corners; centre node is a Steiner vertex"; "T1"; "T2"; "T3"; "T4"; "Steiner"; "OPT = 40 via the hub; terminal MST = 64, at most 2.OPT = 80; returned tree weighs 64".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_algorithms-fig5 �?`approximation_algorithms-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Stacked comparison for OPT 100: MST 80 plus odd-vertex matching 35 gives Euler tour 115, safely under the 1.5·OPT = 150 guarantee.".
Meaning: Stacked bars: MST 80 plus matching 35 equals Euler tour 115 against 1.5 times OPT bound 150
Must show (exact spelling, values, and units): "Christofides: MST + matching stays under 1.5·OPT"; "OPT = 100; MST = 80 ≤ OPT; matching = 35 ≤ OPT/2 = 50"; "MST 80"; "spanning tree"; "+ matching 35"; "Euler 115"; "union tour"; "bound 150"; "1.5 × OPT"; "80 + 35 = 115 ≤ 150: shortcutting can only shrink the tour".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_algorithms-fig6 �?`approximation_algorithms-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Threshold ladder from exact ratio 1 through vertex cover 1.3606, metric TSP 1.5, UGC vertex cover 2, and set cover ln n (6.91 at n = 1000), each met by a known algorithm.".
Meaning: Threshold ladder: exact 1, vertex cover 1.3606, metric TSP 1.5, vertex cover UGC 2, set cover at n=1000 about 6.91
Must show (exact spelling, values, and units): "Hardness thresholds: below the bar, no algorithm"; "unless P = NP; algorithmic ratio meets each bar (set-cover bar shown at n = 1000"; "exact = 1"; "vertex cover 1.3606 (Dinur–Safra)"; "metric TSP 1.5 (Christofides meets it)"; "vertex cover 2 under UGC (matching meets it)"; "set cover (1−o(1)) ln n ≈ 6.91"; "at n = 1000 (greedy meets it)"; "clique / independent set: no n^(1−ε) at all; general TSP: no constant factor".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Advanced Approximation Algorithms · Anthocyan AI Lessons

File: `lessons/approximation_algorithms_advanced.html` · Subject: Computer Science · Static figures: 6

### approximation_algorithms_advanced-fig1 �?`approximation_algorithms_advanced-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 On the triangle the vertex-cover LP pays only 1.5 where any integer cover pays 2, a gap of 4/3. On the bipartite square the LP is exact, which is why rounding there loses nothing.".
Meaning: Bars compare LP value 1.5 with integer optimum 2 on a triangle, gap 1.33, and LP value 2 with optimum 2 on a square, gap 1
Must show (exact spelling, values, and units): "The integrality gap: how much the LP can cheat"; "vertex cover: triangle (LP 1.5 vs OPT 2) and square C4 (LP 2 vs OPT 2)"; "LP 1.5"; "triangle LP"; "OPT 2"; "triangle OPT"; "LP 2"; "square LP"; "square OPT"; "gap triangle = 2 / 1.5 = 1.33; gap square = 2 / 2 = 1 (LP tight, bipartite)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_algorithms_advanced-fig2 �?`approximation_algorithms_advanced-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Feasible dual prices lower-bound every cover. When the algorithm primal cost equals the dual value, complementary slackness certifies optimality on the spot.".
Meaning: Four element prices of 1 each sum to dual value 4, matching the primal cost 4 of sets A and C in the worked example
Must show (exact spelling, values, and units): "Dual prices certify the primal cost"; "each element carries price 1; feasible prices sum to a lower bound on OPT"; "y1 = 1"; "element 1"; "y2 = 1"; "element 2"; "y3 = 1"; "element 3"; "y4 = 1"; "element 4"; "dual value 1+1+1+1 = 4 = cost of sets A and C: the cover is provably optimal".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_algorithms_advanced-fig3 �?`approximation_algorithms_advanced-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 The 2-and-2 split of K4 cuts 4 of 6 edges: the two verticals and two diagonals cross between sides, while the top and bottom edges stay inside. Every single-vertex move cuts only 3, so hill climbing stops at a local optimum that here equals the global optimum 4.".
Meaning: Complete graph K4 as a square with top pair versus bottom pair; the four cross edges are bold green and cut, the top and bottom edges are grey and uncut
Must show (exact spelling, values, and units): "Max-Cut local search on K4: cut 4, every move loses"; "partition {1,2} top vs {3,4} bottom; green edges cross the cut; any single move "; "1"; "2"; "3"; "4"; "side A: vertices 1, 2"; "side B: vertices 3, 4 (cut = 4 green cross edges)"; "moving any one vertex across leaves only 3 crossing edges: local optimum".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_algorithms_advanced-fig4 �?`approximation_algorithms_advanced-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Gap amplification turns satisfiable versus unsatisfiable into 8-of-8 versus at-most-7-of-8. The random assignment already matches 7/8, so both sides of the threshold are tight.".
Meaning: Gap bars: satisfiable formulas reach 8 of 8 clauses, unsatisfiable formulas cap at 7 of 8, the 7/8 threshold
Must show (exact spelling, values, and units): "The PCP gap for Max-3SAT: 8 of 8 vs 7 of 8"; "no assignment beats 7/8 on hard NO instances (Hastad); random assignment guarant"; "8 / 8 clauses"; "YES instance"; "7 / 8 clauses"; "NO instance cap"; "any factor above 7/8 = 0.875 would separate YES from NO: hence optimal".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_algorithms_advanced-fig5 �?`approximation_algorithms_advanced-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Exact DP tracks every profit from 0 to 78. Dividing profits by K = 3.12 collapses the table to 24 states, and the best scaled solution still earns the full optimum 36 here.".
Meaning: Bars compare exact knapsack DP 79 profit states with scaled DP 24 states for the worked example with total profit 78
Must show (exact spelling, values, and units): "Profit scaling shrinks the DP table"; "total profit P = 78, n = 5, eps = 0.2 gives K = 3.12 and scaled total 23"; "79 states"; "exact DP"; "24 states"; "scaled DP"; "states fall from P+1 = 79 to about n/eps = 25 while profit stays within (1-eps)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### approximation_algorithms_advanced-fig6 �?`approximation_algorithms_advanced-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Two hardness walls bound vertex cover from below: 1.3606 unconditionally, and everything below 2 under the Unique Games Conjecture, exactly where the matching algorithm sits.".
Meaning: Ratio axis for vertex cover: hardness at 1.3606, UGC hardness approaching 2, and the matching algorithm at 2
Must show (exact spelling, values, and units): "Vertex-cover thresholds: algorithm 2 meets UGC cliff at 2"; "ratios to the left of a cliff are impossible (unless the assumption fails)"; "1.3606 hard"; "Dinur-Safra (NP)"; "2-eps hard (UGC)"; "no better ratio"; "matching algorithm: 2"; "improvement must stop at 2 if UGC holds; 1.3606 is the unconditional floor"; "example: |M| = 9, algorithm 18, UGC forbids guaranteeing 1.9 x 9 = 17.1".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aquatic Animal Health · Anthocyan AI Lessons

File: `lessons/aquatic_animal_health.html` · Subject: Veterinary &amp; Animal Science · Static figures: 6

### aquatic_animal_health-fig1 �?`aquatic_animal_health-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Freshwater fish gain water and pump out dilute urine; marine fish drink seawater and excrete salt at the gills. The kidney and gill swap emphasis, but both fish must hold body fluids near a fixed salinity.".
Meaning: Freshwater fish gain water and make dilute urine while marine fish drink seawater and excrete salt at the gills
Must show (exact spelling, values, and units): "Osmoregulation: freshwater versus marine fish"; "Freshwater (dilute surroundings)"; "water enters"; "Gills take up salts; kidneys make"; "large volumes of dilute urine"; "Body fluids are saltier than the pond:"; "water leaks in, must be pumped out)"; "Marine (salty surroundings)"; "drinks seawater"; "Gills excrete salt (chloride cells);"; "kidneys make scant concentrated urine"; "Body fluids are fresher than the sea:"; "water leaks out, must be replaced"; "Same problem, opposite solutions: the gill and kidney swap roles.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aquatic_animal_health-fig2 �?`aquatic_animal_health-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Share of TAN present as toxic un-ionised ammonia, by pH at three temperatures. At $25\,^{\circ}\mathrm{C}$ and pH $8.0$ only about $5.4%$ is $\mathrm{NH_3}$, yet that small share decides safety.".
Meaning: Un-ionized ammonia share rises steeply with pH and temperature
Must show (exact spelling, values, and units): "Un-ionized ammonia share of TAN (%)"; "6.5"; "7"; "7.5"; "8"; "8.5"; "9"; "9.5"; "0"; "25"; "50"; "75"; "100"; "pH"; "10 C"; "20 C"; "30 C"; "25 C, pH 8.0: 5.4% as NH3"; "Warmer, more alkaline water converts far more TAN into toxic NH3. TAN = NH3 + NH".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aquatic_animal_health-fig3 �?`aquatic_animal_health-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Tank-side diagnosis in five moves, from watching behaviour to laboratory confirmation. Abnormal water is corrected first, because no drug result is interpretable in suffocating water.".
Meaning: Diagnostic pathway from observation through water tests and laboratory confirmation
Must show (exact spelling, values, and units): "From tank side to laboratory: the diagnostic pathway"; "1. Observe"; "behaviour, appetite"; "mortalities, lesions"; "2. Test water"; "DO, temperature, pH"; "TAN, nitrite, salinity"; "3. Examine fish"; "gross exam, gills"; "wet mounts (microscope)"; "4. Necropsy + blood"; "PCV, plasma protein"; "samples for lab"; "5. Confirm"; "PCR, histology"; "culture, chemistry"; "Act: correct water first if abnormal, then treat the confirmed cause"; "then re-check response and record mortality trend"; "Most fish losses are water problems with disease on top: test the water before b".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aquatic_animal_health-fig4 �?`aquatic_animal_health-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Dose units change with route: mg/L for baths, mg/kg feed for medicated pellets, mg/kg body weight for injections. Weighing the biomass is common to all three.".
Meaning: Comparison of treatment routes in aquatic animals: bath, medicated feed and injection
Must show (exact spelling, values, and units): "Three ways to deliver a dose in water"; "BATH (immersion)"; "Fish swims in dosed water"; "Short dip or long bath"; "Dose falls as drug degrades"; "Best: gills, skin, parasites"; "MEDICATED FEED"; "Drug eaten in pellets"; "Dose = mg per kg fish/day"; "Needs feeding fish"; "Best: systemic bacterial"; "disease in a feeding group"; "INJECTION"; "IP or IM injection"; "Exact individual dose"; "Labour-intensive; handling"; "Best: broodstock, vaccines"; "concentration in mg/L (ppm)"; "concentration in mg/kg feed"; "dose in mg/kg body weight"; "Weight the fish, measure the water, then pick the route the drug label allows.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aquatic_animal_health-fig5 �?`aquatic_animal_health-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Sample size for $95\%$ confidence of detecting at least one case, perfect test assumed. Halving the design prevalence roughly doubles the sampling bill, which is why health plans agree the prevalence first.".
Meaning: Sample size needed to detect disease rises steeply as design prevalence falls
Must show (exact spelling, values, and units): "Fish to sample for 95% confidence of detecting disease"; "0"; "100"; "200"; "300"; "2%"; "5%"; "10%"; "15%"; "20%"; "design prevalence"; "5% prevalence: n = 59"; "2%: n = 149"; "Imperfect tests need larger samples. Formula: n = ln(1 - confidence) / ln(1 - pr".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aquatic_animal_health-fig6 �?`aquatic_animal_health-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 RAS loop: solids out at the drum filter, ammonia oxidised in the biofilter, carbon dioxide stripped and oxygen replaced before disinfected water returns. Spring water is still exchanged to export nitrate and salts.".
Meaning: Recirculating aquaculture system loop from fish tank through filters and disinfection back to the tank
Must show (exact spelling, values, and units): "Recirculating aquaculture system (RAS): water goes round, waste comes out"; "Fish tank"; "fed daily;"; "TAN rises"; "Drum filter"; "solids removed"; "backwash out"; "Biofilter"; "bacteria: TAN to nitrite"; "to nitrate"; "Degasser + O2"; "CO2 stripped out"; "oxygen added"; "UV / ozone"; "disinfection"; "then back to tank"; "treated water returns to the fish tank"; "Feed in = ammonia + solids + CO2 out".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Spider Camouflage and Ant Mimicry · Anthocyan AI Lessons

File: `lessons/arach_camouflage_mimicry.html` · Subject: Spiders &amp; Arachnid Biology · Static figures: 6

### arach_camouflage_mimicry-fig1 �?`arach_camouflage_mimicry-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The whole web returns to 76 centimeters of silk once repairs complete.".
Meaning: Silk laid across three repair rounds
Must show (exact spelling, values, and units): "Silk laid across three repair rounds"; "round 1"; "46"; "rated"; "66"; "whole"; "76"; "centimeters of silk".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_camouflage_mimicry-fig2 �?`arach_camouflage_mimicry-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The rated prey size ends subdued in 59 percent of strikes.".
Meaning: Prey subdued across three prey sizes
Must show (exact spelling, values, and units): "Prey subdued across three prey sizes"; "small"; "30"; "mid"; "43"; "rated"; "59"; "percent subdued cleanly".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_camouflage_mimicry-fig3 �?`arach_camouflage_mimicry-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Prey rhythm pays the rent, so hunters answer that signal first.".
Meaning: Four signal sources on one web
Must show (exact spelling, values, and units): "Four signal sources on one web"; "prey"; "mate"; "wind"; "predator"; "prey highlighted"; "the paying rhythm".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_camouflage_mimicry-fig4 �?`arach_camouflage_mimicry-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Check, log, measure, file: molt stages start from collected shells.".
Meaning: The molt watch chain
Must show (exact spelling, values, and units): "The molt watch chain"; "Check"; "enclosures in turn"; "Log"; "shells tallied"; "Measure"; "legs compared"; "File"; "stages mapped"; "shells before escapes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_camouflage_mimicry-fig5 �?`arach_camouflage_mimicry-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The settled brood covers 189 meters before settling.".
Meaning: Distance covered across three gust stages
Must show (exact spelling, values, and units): "Distance covered across three gust stages"; "stage 1"; "105"; "rated"; "165"; "settled"; "189"; "meters dispersed".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_camouflage_mimicry-fig6 �?`arach_camouflage_mimicry-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Walk, map, trap, file: habitat ranks revisit the same blocks seasonally.".
Meaning: From block walk to habitat map
Must show (exact spelling, values, and units): "From block walk to habitat map"; "Walk"; "blocks in turn"; "Map"; "webs tallied"; "Trap"; "wanderers caught"; "File"; "habitats ranked"; "same blocks each season".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Spider Eggs, Nurseries and Ballooning Young · Anthocyan AI Lessons

File: `lessons/arach_eggs_ballooning.html` · Subject: Spiders &amp; Arachnid Biology · Static figures: 6

### arach_eggs_ballooning-fig1 �?`arach_eggs_ballooning-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The whole web returns to 68 centimeters of silk once repairs complete.".
Meaning: Silk laid across three repair rounds
Must show (exact spelling, values, and units): "Silk laid across three repair rounds"; "round 1"; "38"; "rated"; "58"; "whole"; "68"; "centimeters of silk".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_eggs_ballooning-fig2 �?`arach_eggs_ballooning-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The rated prey size ends subdued in 47 percent of strikes.".
Meaning: Prey subdued across three prey sizes
Must show (exact spelling, values, and units): "Prey subdued across three prey sizes"; "small"; "30"; "mid"; "44"; "rated"; "47"; "percent subdued cleanly".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_eggs_ballooning-fig3 �?`arach_eggs_ballooning-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Prey rhythm pays the rent, so hunters answer that signal first.".
Meaning: Four signal sources on one web
Must show (exact spelling, values, and units): "Four signal sources on one web"; "prey"; "mate"; "wind"; "predator"; "prey highlighted"; "the paying rhythm".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_eggs_ballooning-fig4 �?`arach_eggs_ballooning-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Check, log, measure, file: molt stages start from collected shells.".
Meaning: The molt watch chain
Must show (exact spelling, values, and units): "The molt watch chain"; "Check"; "enclosures in turn"; "Log"; "shells tallied"; "Measure"; "legs compared"; "File"; "stages mapped"; "shells before escapes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_eggs_ballooning-fig5 �?`arach_eggs_ballooning-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The settled brood covers 169 meters before settling.".
Meaning: Distance covered across three gust stages
Must show (exact spelling, values, and units): "Distance covered across three gust stages"; "stage 1"; "85"; "rated"; "145"; "settled"; "169"; "meters dispersed".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_eggs_ballooning-fig6 �?`arach_eggs_ballooning-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Walk, map, trap, file: habitat ranks revisit the same blocks seasonally.".
Meaning: From block walk to habitat map
Must show (exact spelling, values, and units): "From block walk to habitat map"; "Walk"; "blocks in turn"; "Map"; "webs tallied"; "Trap"; "wanderers caught"; "File"; "habitats ranked"; "same blocks each season".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Harvestmen and the Daddy Longlegs · Anthocyan AI Lessons

File: `lessons/arach_harvestmen.html` · Subject: Spiders &amp; Arachnid Biology · Static figures: 6

### arach_harvestmen-fig1 �?`arach_harvestmen-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The whole web returns to 66 centimeters of silk once repairs complete.".
Meaning: Silk laid across three repair rounds
Must show (exact spelling, values, and units): "Silk laid across three repair rounds"; "round 1"; "36"; "rated"; "56"; "whole"; "66"; "centimeters of silk".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_harvestmen-fig2 �?`arach_harvestmen-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The rated prey size ends subdued in 44 percent of strikes.".
Meaning: Prey subdued across three prey sizes
Must show (exact spelling, values, and units): "Prey subdued across three prey sizes"; "small"; "30"; "mid"; "43"; "rated"; "44"; "percent subdued cleanly".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_harvestmen-fig3 �?`arach_harvestmen-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Prey rhythm pays the rent, so hunters answer that signal first.".
Meaning: Four signal sources on one web
Must show (exact spelling, values, and units): "Four signal sources on one web"; "prey"; "mate"; "wind"; "predator"; "prey highlighted"; "the paying rhythm".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_harvestmen-fig4 �?`arach_harvestmen-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Check, log, measure, file: molt stages start from collected shells.".
Meaning: The molt watch chain
Must show (exact spelling, values, and units): "The molt watch chain"; "Check"; "enclosures in turn"; "Log"; "shells tallied"; "Measure"; "legs compared"; "File"; "stages mapped"; "shells before escapes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_harvestmen-fig5 �?`arach_harvestmen-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The settled brood covers 164 meters before settling.".
Meaning: Distance covered across three gust stages
Must show (exact spelling, values, and units): "Distance covered across three gust stages"; "stage 1"; "80"; "rated"; "140"; "settled"; "164"; "meters dispersed".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_harvestmen-fig6 �?`arach_harvestmen-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Walk, map, trap, file: habitat ranks revisit the same blocks seasonally.".
Meaning: From block walk to habitat map
Must show (exact spelling, values, and units): "From block walk to habitat map"; "Walk"; "blocks in turn"; "Map"; "webs tallied"; "Trap"; "wanderers caught"; "File"; "habitats ranked"; "same blocks each season".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: House and Garden Spiders Through the Year · Anthocyan AI Lessons

File: `lessons/arach_house_garden_spiders.html` · Subject: Spiders &amp; Arachnid Biology · Static figures: 6

### arach_house_garden_spiders-fig1 �?`arach_house_garden_spiders-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The whole web returns to 82 centimeters of silk once repairs complete.".
Meaning: Silk laid across three repair rounds
Must show (exact spelling, values, and units): "Silk laid across three repair rounds"; "round 1"; "52"; "rated"; "72"; "whole"; "82"; "centimeters of silk".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_house_garden_spiders-fig2 �?`arach_house_garden_spiders-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The rated prey size ends subdued in 68 percent of strikes.".
Meaning: Prey subdued across three prey sizes
Must show (exact spelling, values, and units): "Prey subdued across three prey sizes"; "small"; "30"; "mid"; "41"; "rated"; "68"; "percent subdued cleanly".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_house_garden_spiders-fig3 �?`arach_house_garden_spiders-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Prey rhythm pays the rent, so hunters answer that signal first.".
Meaning: Four signal sources on one web
Must show (exact spelling, values, and units): "Four signal sources on one web"; "prey"; "mate"; "wind"; "predator"; "prey highlighted"; "the paying rhythm".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_house_garden_spiders-fig4 �?`arach_house_garden_spiders-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Check, log, measure, file: molt stages start from collected shells.".
Meaning: The molt watch chain
Must show (exact spelling, values, and units): "The molt watch chain"; "Check"; "enclosures in turn"; "Log"; "shells tallied"; "Measure"; "legs compared"; "File"; "stages mapped"; "shells before escapes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_house_garden_spiders-fig5 �?`arach_house_garden_spiders-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The settled brood covers 204 meters before settling.".
Meaning: Distance covered across three gust stages
Must show (exact spelling, values, and units): "Distance covered across three gust stages"; "stage 1"; "120"; "rated"; "180"; "settled"; "204"; "meters dispersed".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_house_garden_spiders-fig6 �?`arach_house_garden_spiders-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Walk, map, trap, file: habitat ranks revisit the same blocks seasonally.".
Meaning: From block walk to habitat map
Must show (exact spelling, values, and units): "From block walk to habitat map"; "Walk"; "blocks in turn"; "Map"; "webs tallied"; "Trap"; "wanderers caught"; "File"; "habitats ranked"; "same blocks each season".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Hunting Spiders That Live Without Webs · Anthocyan AI Lessons

File: `lessons/arach_hunting_spiders.html` · Subject: Spiders &amp; Arachnid Biology · Static figures: 6

### arach_hunting_spiders-fig1 �?`arach_hunting_spiders-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The whole web returns to 58 centimeters of silk once repairs complete.".
Meaning: Silk laid across three repair rounds
Must show (exact spelling, values, and units): "Silk laid across three repair rounds"; "round 1"; "28"; "rated"; "48"; "whole"; "58"; "centimeters of silk".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_hunting_spiders-fig2 �?`arach_hunting_spiders-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The rated prey size ends subdued in 32 percent of strikes.".
Meaning: Prey subdued across three prey sizes
Must show (exact spelling, values, and units): "Prey subdued across three prey sizes"; "small"; "30"; "mid"; "44"; "rated"; "32"; "percent subdued cleanly".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_hunting_spiders-fig3 �?`arach_hunting_spiders-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Prey rhythm pays the rent, so hunters answer that signal first.".
Meaning: Four signal sources on one web
Must show (exact spelling, values, and units): "Four signal sources on one web"; "prey"; "mate"; "wind"; "predator"; "prey highlighted"; "the paying rhythm".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_hunting_spiders-fig4 �?`arach_hunting_spiders-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Check, log, measure, file: molt stages start from collected shells.".
Meaning: The molt watch chain
Must show (exact spelling, values, and units): "The molt watch chain"; "Check"; "enclosures in turn"; "Log"; "shells tallied"; "Measure"; "legs compared"; "File"; "stages mapped"; "shells before escapes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_hunting_spiders-fig5 �?`arach_hunting_spiders-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The settled brood covers 144 meters before settling.".
Meaning: Distance covered across three gust stages
Must show (exact spelling, values, and units): "Distance covered across three gust stages"; "stage 1"; "60"; "rated"; "120"; "settled"; "144"; "meters dispersed".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_hunting_spiders-fig6 �?`arach_hunting_spiders-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Walk, map, trap, file: habitat ranks revisit the same blocks seasonally.".
Meaning: From block walk to habitat map
Must show (exact spelling, values, and units): "From block walk to habitat map"; "Walk"; "blocks in turn"; "Map"; "webs tallied"; "Trap"; "wanderers caught"; "File"; "habitats ranked"; "same blocks each season".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Jumping Spiders: Vision, Stalks and Leaps · Anthocyan AI Lessons

File: `lessons/arach_jumping_spiders.html` · Subject: Spiders &amp; Arachnid Biology · Static figures: 6

### arach_jumping_spiders-fig1 �?`arach_jumping_spiders-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The whole web returns to 56 centimeters of silk once repairs complete.".
Meaning: Silk laid across three repair rounds
Must show (exact spelling, values, and units): "Silk laid across three repair rounds"; "round 1"; "26"; "rated"; "46"; "whole"; "56"; "centimeters of silk".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_jumping_spiders-fig2 �?`arach_jumping_spiders-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The rated prey size ends subdued in 29 percent of strikes.".
Meaning: Prey subdued across three prey sizes
Must show (exact spelling, values, and units): "Prey subdued across three prey sizes"; "small"; "30"; "mid"; "43"; "rated"; "29"; "percent subdued cleanly".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_jumping_spiders-fig3 �?`arach_jumping_spiders-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Prey rhythm pays the rent, so hunters answer that signal first.".
Meaning: Four signal sources on one web
Must show (exact spelling, values, and units): "Four signal sources on one web"; "prey"; "mate"; "wind"; "predator"; "prey highlighted"; "the paying rhythm".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_jumping_spiders-fig4 �?`arach_jumping_spiders-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Check, log, measure, file: molt stages start from collected shells.".
Meaning: The molt watch chain
Must show (exact spelling, values, and units): "The molt watch chain"; "Check"; "enclosures in turn"; "Log"; "shells tallied"; "Measure"; "legs compared"; "File"; "stages mapped"; "shells before escapes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_jumping_spiders-fig5 �?`arach_jumping_spiders-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The settled brood covers 139 meters before settling.".
Meaning: Distance covered across three gust stages
Must show (exact spelling, values, and units): "Distance covered across three gust stages"; "stage 1"; "55"; "rated"; "115"; "settled"; "139"; "meters dispersed".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_jumping_spiders-fig6 �?`arach_jumping_spiders-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Walk, map, trap, file: habitat ranks revisit the same blocks seasonally.".
Meaning: From block walk to habitat map
Must show (exact spelling, values, and units): "From block walk to habitat map"; "Walk"; "blocks in turn"; "Map"; "webs tallied"; "Trap"; "wanderers caught"; "File"; "habitats ranked"; "same blocks each season".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Mites and Ticks: The Tiny Arachnids · Anthocyan AI Lessons

File: `lessons/arach_mites_ticks.html` · Subject: Spiders &amp; Arachnid Biology · Static figures: 6

### arach_mites_ticks-fig1 �?`arach_mites_ticks-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The whole web returns to 62 centimeters of silk once repairs complete.".
Meaning: Silk laid across three repair rounds
Must show (exact spelling, values, and units): "Silk laid across three repair rounds"; "round 1"; "32"; "rated"; "52"; "whole"; "62"; "centimeters of silk".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_mites_ticks-fig2 �?`arach_mites_ticks-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The rated prey size ends subdued in 38 percent of strikes.".
Meaning: Prey subdued across three prey sizes
Must show (exact spelling, values, and units): "Prey subdued across three prey sizes"; "small"; "30"; "mid"; "41"; "rated"; "38"; "percent subdued cleanly".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_mites_ticks-fig3 �?`arach_mites_ticks-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Prey rhythm pays the rent, so hunters answer that signal first.".
Meaning: Four signal sources on one web
Must show (exact spelling, values, and units): "Four signal sources on one web"; "prey"; "mate"; "wind"; "predator"; "prey highlighted"; "the paying rhythm".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_mites_ticks-fig4 �?`arach_mites_ticks-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Check, log, measure, file: molt stages start from collected shells.".
Meaning: The molt watch chain
Must show (exact spelling, values, and units): "The molt watch chain"; "Check"; "enclosures in turn"; "Log"; "shells tallied"; "Measure"; "legs compared"; "File"; "stages mapped"; "shells before escapes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_mites_ticks-fig5 �?`arach_mites_ticks-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The settled brood covers 154 meters before settling.".
Meaning: Distance covered across three gust stages
Must show (exact spelling, values, and units): "Distance covered across three gust stages"; "stage 1"; "70"; "rated"; "130"; "settled"; "154"; "meters dispersed".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_mites_ticks-fig6 �?`arach_mites_ticks-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Walk, map, trap, file: habitat ranks revisit the same blocks seasonally.".
Meaning: From block walk to habitat map
Must show (exact spelling, values, and units): "From block walk to habitat map"; "Walk"; "blocks in turn"; "Map"; "webs tallied"; "Trap"; "wanderers caught"; "File"; "habitats ranked"; "same blocks each season".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Molting, Growth and Regrown Legs · Anthocyan AI Lessons

File: `lessons/arach_molting_growth.html` · Subject: Spiders &amp; Arachnid Biology · Static figures: 6

### arach_molting_growth-fig1 �?`arach_molting_growth-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The whole web returns to 70 centimeters of silk once repairs complete.".
Meaning: Silk laid across three repair rounds
Must show (exact spelling, values, and units): "Silk laid across three repair rounds"; "round 1"; "40"; "rated"; "60"; "whole"; "70"; "centimeters of silk".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_molting_growth-fig2 �?`arach_molting_growth-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The rated prey size ends subdued in 50 percent of strikes.".
Meaning: Prey subdued across three prey sizes
Must show (exact spelling, values, and units): "Prey subdued across three prey sizes"; "small"; "30"; "mid"; "40"; "rated"; "50"; "percent subdued cleanly".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_molting_growth-fig3 �?`arach_molting_growth-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Prey rhythm pays the rent, so hunters answer that signal first.".
Meaning: Four signal sources on one web
Must show (exact spelling, values, and units): "Four signal sources on one web"; "prey"; "mate"; "wind"; "predator"; "prey highlighted"; "the paying rhythm".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_molting_growth-fig4 �?`arach_molting_growth-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Check, log, measure, file: molt stages start from collected shells.".
Meaning: The molt watch chain
Must show (exact spelling, values, and units): "The molt watch chain"; "Check"; "enclosures in turn"; "Log"; "shells tallied"; "Measure"; "legs compared"; "File"; "stages mapped"; "shells before escapes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_molting_growth-fig5 �?`arach_molting_growth-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The settled brood covers 174 meters before settling.".
Meaning: Distance covered across three gust stages
Must show (exact spelling, values, and units): "Distance covered across three gust stages"; "stage 1"; "90"; "rated"; "150"; "settled"; "174"; "meters dispersed".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arach_molting_growth-fig6 �?`arach_molting_growth-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Walk, map, trap, file: habitat ranks revisit the same blocks seasonally.".
Meaning: From block walk to habitat map
Must show (exact spelling, values, and units): "From block walk to habitat map"; "Walk"; "blocks in turn"; "Map"; "webs tallied"; "Trap"; "wanderers caught"; "File"; "habitats ranked"; "same blocks each season".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.
