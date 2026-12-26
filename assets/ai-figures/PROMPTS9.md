# AI figure prompts �?batch 9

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

## Lesson: Active Galactic Nuclei · Anthocyan AI Lessons

File: `lessons/active_galaxies.html` · Subject: Physics · Static figures: 6

### active_galaxies-fig1 �?`active_galaxies-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Inside-out anatomy with compressed scales: black hole and disk, BLR at light-days, torus at a parsec, NLR cones at hundreds of parsecs, and kpc jets. Orientation through the torus sets the Seyfert type.".
Meaning: Anatomy of an active nucleus (scales compressed)
Must show (exact spelling, values, and units): "Anatomy of an active nucleus (scales compressed)"; "black hole to narrow-line region along a logarithmic ladder"; "jet (kpc)"; "BLR ~30 light-days"; "torus ~1 pc"; "NLR cones ~300 pc"; "disk (UV) + corona (X-rays)"; "BH"; "inner engine at light-days, torus at parsecs, NLR at hundreds of parsecs: one ob".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### active_galaxies-fig2 �?`active_galaxies-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Spectral energy distribution by component: jet radio tail, dust infrared bump, disk big blue bump in the UV, and coronal X-ray tail. The SED is the anatomy chart of Chapter 1, plotted.".
Meaning: The AGN spectral energy distribution
Must show (exact spelling, values, and units): "The AGN spectral energy distribution"; "each bump is a different component (schematic, log-log)"; "big blue bump (disk, UV)"; "X-ray corona"; "IR dust bump"; "radio jet"; "log frequency"; "log (nu L_nu)"; "disk UV bump plus corona X-rays, dust IR bump, and jet radio tail: read componen".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### active_galaxies-fig3 �?`active_galaxies-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 H-beta profiles: Type 1 shows a broad BLR base under the narrow core; Type 2 shows the narrow core only, the BLR hidden behind the torus.".
Meaning: Type 1 versus Type 2 line profiles
Must show (exact spelling, values, and units): "Type 1 versus Type 2 line profiles"; "H-beta zoom: broad BLR base under a narrow core, versus narrow only"; "Type 1: broad + narrow"; "Type 2: narrow only"; "velocity"; "broad FWHM ~4000 km/s"; "FWHM ~300 km/s"; "the 1000 km/s width divide separates BLR (directly seen) from NLR-only spectra".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### active_galaxies-fig4 �?`active_galaxies-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Left: polar sightlines reach the BLR (Type 1), equatorial sightlines strike the torus (Type 2). Right: apparent speed for beta = 0.99 peaks near the pole, reaching 6.3c at 5 degrees.".
Meaning: Unification by orientation, plus beaming
Must show (exact spelling, values, and units): "Unification by orientation, plus beaming"; "same engine: polar sightline clear, equatorial blocked; jets fake superluminal s"; "x"; "polar: Type 1"; "equatorial: Type 2"; "theta=5 deg: 6.3c"; "viewing angle theta"; "beta_app (beta=0.99)"; "orientation sets Seyfert type; near the pole, light-travel compression makes jet".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### active_galaxies-fig5 �?`active_galaxies-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Reverberation echo: disk continuum variations precede the broad-line response by the light-travel lag tau. Here 20 days at c gives R = 5.2e16 cm for the virial mass.".
Meaning: Reverberation mapping: echo gives the ruler
Must show (exact spelling, values, and units): "Reverberation mapping: echo gives the ruler"; "continuum flickers first; broad lines answer after the light-travel lag"; "continuum (disk)"; "H-beta response (BLR)"; "lag tau = 20 days"; "time"; "R = c x tau = 5.2e16 cm"; "the echo delay is a direct ruler: 20 light-days at c gives the BLR radius for th".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### active_galaxies-fig6 �?`active_galaxies-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Luminosity density peaks at cosmic noon (z~2). Downsizing: massive holes (solid) shine early; smaller holes (dashed) peak later.".
Meaning: Cosmic noon and downsizing
Must show (exact spelling, values, and units): "Cosmic noon and downsizing"; "accretion luminosity density versus redshift (schematic)"; "cosmic noon z~2"; "all AGN"; "small BHs peak later"; "z=0"; "z=6"; "redshift z"; "luminosity density"; "activity peaks near z=2; massive holes shine first, small holes later (downsizin".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Active Matter · Anthocyan AI Lessons

File: `lessons/active_matter.html` · Subject: Physics · Static figures: 6

### active_matter-fig1 �?`active_matter-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Péclet numbers for a passive colloid, a Janus swimmer and E. coli: activity grows from pure thermal jitter to motion dominated by self-propulsion.".
Meaning: Peclet bars: passive colloid 0, Janus colloid about 23, E coli about 90
Must show (exact spelling, values, and units): "The Péclet ladder: passive to strongly active"; "Pe = v0·a / D_T, with a ≈ 1 µm and D_T ≈ 0.22 µm²/s in water"; "passive colloid"; "Pe = 0, pure Brownian jitter"; "Janus colloid"; "Pe ≈ 23 (v0 ≈ 5 µm/s)"; "E. coli"; "Pe ≈ 90"; "once Pe ≫ 1, swimming beats diffusion and trajectories run straight".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### active_matter-fig2 �?`active_matter-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Mean-squared displacement crosses from ballistic growth, slope 2, at short times to diffusive growth, slope 1, after the persistence time τR = 1/DR.".
Meaning: Log-log MSD schematic: ballistic slope 2 bending to diffusive slope 1 at persistence time
Must show (exact spelling, values, and units): "One trajectory, two regimes"; "mean-squared displacement vs time (schematic, log–log)"; "time t"; "MSD"; "ballistic: MSD ≈ (v0 t)², slope 2"; "diffusive: MSD = 4·D_eff·t, slope 1"; "t ≈ τ_R = 1/D_R"; "heading forgotten after one persistence time; runs become a random walk".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### active_matter-fig3 �?`active_matter-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 A pusher expels fluid behind itself and draws it in at the sides, while a puller does the reverse: the same force-free dipole with opposite sign.".
Meaning: Pusher expels fluid behind and draws in at sides; puller draws in along axis and expels sideways
Must show (exact spelling, values, and units): "Pushers push out behind; pullers pull in front"; "both are force-free: far flow is a 1/r² dipole, sign flipped"; "pusher (E. coli)"; "swimmer"; "out behind · in at sides · extensile"; "puller (Chlamydomonas)"; "in along axis · out at sides · contractile".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### active_matter-fig4 �?`active_matter-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Motility-induced phase separation: a fast dilute gas coexists with a slow dense cluster, maintained by density-dependent slowdown rather than attraction.".
Meaning: Dilute gas left, dense MIPS cluster right, with speed falling as density rises
Must show (exact spelling, values, and units): "MIPS: no attraction, yet a dense phase forms"; "crowds slow swimmers; slow swimmers pile up further"; "dilute gas (fast)"; "dense cluster (slow, jammed)"; "swims in,"; "v(ρ) falls from v0 (dilute) to 0 at ρ_max (jammed): the slowdown alone sustains ".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### active_matter-fig5 �?`active_matter-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The +1/2 comet defect self-propels along its axis in an extensile active nematic, while the −1/2 threefold defect is stationary, breaking the symmetry between defect partners.".
Meaning: Active nematic: comet-like plus half defect moving, threefold minus half defect stationary
Must show (exact spelling, values, and units): "Half-integer defects: one moves, one waits"; "director ticks show local rod orientation around each core"; "+1/2 comet defect"; "+½"; "self-propels head-first (extensile)"; "−1/2 threefold defect"; "−½"; "no self-propulsion: advected by flow"; "defects are born and annihilate in ±1/2 pairs; spacing sets the active length".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### active_matter-fig6 �?`active_matter-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Diffusive crossing times across a 100 µm channel: passive 25,000 s, actively enhanced 78 s, and a guided ballistic swim just 12.5 s.".
Meaning: Channel crossing times: passive diffusion 25000 seconds versus active diffusion 78 seconds across 100 micrometres
Must show (exact spelling, values, and units): "Crossing 100 µm: activity collapses the wait"; "diffusive crossing t = L²/(4·D); bars on a log scale"; "passive D_T = 0.1"; "t ≈ 25,000 s"; "active D_eff = 32.1"; "t ≈ 78 s"; "guided swim, v0 = 8 µm/s"; "t = 12.5 s"; "same particle, same channel: only self-propulsion changes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Additive Combinatorics · Anthocyan AI Lessons

File: `lessons/additive_combinatorics.html` · Subject: Mathematics · Static figures: 6

### additive_combinatorics-fig1 �?`additive_combinatorics-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Set A = {0,2,3,7} on top and its sumset A + A = {0,2,3,4,5,6,7,9,10,14} below: 10 distinct sums against the absolute minimum 7, a doubling ratio of 2.5.".
Meaning: Set A with elements 0, 2, 3, 7 over a sumset row showing ten distinct sums
Must show (exact spelling, values, and units): "A = {0, 2, 3, 7} has |A + A| = 10"; "top row: the set A; bottom row: every distinct pairwise sum"; "0"; "2"; "3"; "7"; "A (size 4)"; "4"; "5"; "6"; "9"; "10"; "14"; "A + A (size 10)"; "minimum for 4 integers is 2*4 - 1 = 7; this set gives 10, doubling ratio 10/4 = 2.5".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_combinatorics-fig2 �?`additive_combinatorics-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The progression {1,4,7,10,13,16,19,22} has sumset of size 15 = 2*8 - 1, the integer minimum, well under the Freiman 3k - 4 = 20 threshold at k = 8.".
Meaning: Arithmetic progression with 8 terms and sumset of 15 terms step 3
Must show (exact spelling, values, and units): "Progressions minimise the sumset"; "an 8-term progression and its 15-element sumset"; "1"; "4"; "7"; "10"; "13"; "16"; "19"; "22"; "A: 8-term progression, step 3"; "2"; "5"; "8"; "11"; "14"; "17"; "20"; "23"; "26"; "29"; "32"; "35"; "38"; "41"; "44"; "A + A: 15 terms, step 3, from 2 to 44"; "15 = 2*8 - 1: the minimum. Freiman threshold for k = 8 is 3k - 4 = 20.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_combinatorics-fig3 �?`additive_combinatorics-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Representation counts for A = {0,1,2,3} are 1,2,3,4,3,2,1 by sum; squaring and adding gives additive energy E(A) = 44, inside the universal range 16 to 64.".
Meaning: Bars show representation counts 1 2 3 4 3 2 1 squaring to energy 44
Must show (exact spelling, values, and units): "Energy counts collisions"; "A = {0,1,2,3}: representation counts r(s) for sums s = 0..6"; "r=1"; "s=0"; "r=2"; "s=1"; "r=3"; "s=2"; "r=4"; "s=3"; "s=4"; "s=5"; "s=6"; "E(A) = 1 + 4 + 9 + 16 + 9 + 4 + 1 = 44, between n^2 = 16 and n^3 = 64".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_combinatorics-fig4 �?`additive_combinatorics-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Spectrum of A = {0,1,3} in Z/7: |A-hat(0)|^2 = 9 and every nonzero frequency equals 2, summing to 21 = p|A| (Parseval). Flatness marks a perfect difference set.".
Meaning: Bars show spectrum 9 then six bars of height 2 summing to 21
Must show (exact spelling, values, and units): "Fourier spectrum in Z/7 is flat off zero"; "A = {0,1,3}: |A-hat(xi)|^2 for xi = 0..6, Parseval sum 21"; "9"; "xi=0"; "2"; "xi=1"; "xi=2"; "xi=3"; "xi=4"; "xi=5"; "xi=6"; "9 + 2 + 2 + 2 + 2 + 2 + 2 = 21 = p|A|: a perfect difference set".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_combinatorics-fig5 �?`additive_combinatorics-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Stanley set {0,1,3,4,9,10,12,13} inside {0,...,26}: filled points are its 8 elements (density 8/27). Base-3 digits 0 and 1 rule out nontrivial 3-term progressions.".
Meaning: Number line 0 to 26 with 8 highlighted ternary numbers and rest faint
Must show (exact spelling, values, and units): "Stanley ternary set has no 3-term progression"; "numbers below 27 with only digits 0 and 1 in base 3 (filled, 8 of 27)"; "0"; "1"; "3"; "4"; "9"; "10"; "12"; "13"; "18"; "8 elements, density 8/27 = 0.296; density (2/3)^k tends to 0"; "digitwise x + z = 2y in base 3 forces x = y = z".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_combinatorics-fig6 �?`additive_combinatorics-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 The product cap {0,1}^3 in F_3^3 has 8 points (filled), with the z = 2 layer empty. Ellenberg-Gijswijt bounds any cap in F_3^3 by about 21 points.".
Meaning: Three layers of 3 by 3 grids showing 8 cap points in first two layers
Must show (exact spelling, values, and units): "Product cap set in F_3^3"; "points of {0,1}^3 split by third coordinate z; layer z = 2 is empty"; "z = 0 (4 points)"; "z = 1 (4 points)"; "z = 2 (empty)"; "8 cap points; Ellenberg-Gijswijt allows about 2.756^3 = 20.9 in F_3^3".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Additive Manufacturing of Metals · Anthocyan AI Lessons

File: `lessons/additive_manufacturing_metals.html` · Subject: Materials Science · Static figures: 6

### additive_manufacturing_metals-fig1 �?`additive_manufacturing_metals-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The four metal routes compared. LPBF gives the finest dense parts; DED scales large; binder jetting and extrusion print cheaply but must sinter, with roughly 15-20% linear shrinkage to compensate.".
Meaning: Four metal AM routes compared by feedstock and typical layer thickness: powder bed fusion 20 to 60 micrometres, directed energy deposition 250 to 1000 micrometres, binder jetting 35 to 100 micrometres plus sintering, material extrusion 100 to 400 micrometres plus sintering
Must show (exact spelling, values, and units): "Four routes to metal parts"; "feedstock, energy and typical printed layer thickness"; "Powder bed fusion"; "Directed energy"; "Binder jetting"; "Extrusion"; "20-60 um layers"; "250-1000 um layers"; "35-100 um layers"; "100-400 um layers"; "laser or e-beam melt"; "powder or wire melt"; "glue, then sinter"; "filament, then sinter"; "fine, dense, small"; "large, repair, coarse"; "many parts, shrink"; "office-friendly, shrink"; "melt routes finish dense; sinter routes must densify afterwards".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_manufacturing_metals-fig2 �?`additive_manufacturing_metals-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Conduction pools are wide and shallow and remelt several layers; keyholes are narrow vapour drill-holes that trap spherical pores at the tip. The energy-density axis below shows the three regimes.".
Meaning: Cross sections compare a wide shallow conduction melt pool with a narrow deep keyhole vapour depression, above an energy-density axis with lack-of-fusion, conduction and keyhole zones
Must show (exact spelling, values, and units): "Conduction pool versus keyhole"; "same alloy, different energy density"; "new powder layer"; "Conduction: wide and shallow"; "remelts 2-4 layers, sound fusion"; "Keyhole: narrow and deep"; "vapour drills down, pores pinch off"; "low E_v: lack-of-fusion"; "conduction window"; "high E_v: keyhole".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_manufacturing_metals-fig3 �?`additive_manufacturing_metals-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Virgin Ti-6Al-4V powder (D10 22, D50 34, D90 45 micrometres, span 0.68). Reuse sieves out oversize, loses fines and adds oxygen, so chemistry, not appearance, retires a powder lot.".
Meaning: Cumulative particle size curves for virgin and reused powder: virgin D10 22, D50 34, D90 45 micrometres; reused powder loses fines and gains oxygen
Must show (exact spelling, values, and units): "Cumulative size distribution shifts with reuse"; "volume percent finer than diameter"; "D10 22"; "D50 34"; "D90 45"; "0%"; "100%"; "particle diameter (micrometres), dashed red: reused, fines lost, oxygen up".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_manufacturing_metals-fig4 �?`additive_manufacturing_metals-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Epitaxial columnar grains cross melt-pool boundaries (arcs). Irregular lack-of-fusion pores mean too little energy; spherical keyhole pores mean too much; tiny gas pores ride in with the powder.".
Meaning: Build cross section showing long columnar grains growing upward through arc-shaped melt pool boundaries, with irregular lack-of-fusion pores, spherical keyhole pores and small gas pores labelled
Must show (exact spelling, values, and units): "Columnar grains, melt pools and pores"; "build direction upward; arcs mark remelted pool boundaries"; "irregular lack-of-fusion"; "spherical keyhole"; "gas pore".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_manufacturing_metals-fig5 �?`additive_manufacturing_metals-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The post-processing chain. Stress relief on the plate comes before cutting; HIP then closes sealed internal pores, and machining plus CT inspection qualify the finished part.".
Meaning: Post-processing chain in seven steps: depowder and reclaim, stress relieve on plate, cut free, remove supports, hot isostatic pressing, heat treat and machine, inspect and qualify
Must show (exact spelling, values, and units): "From build plate to qualified part"; "order matters: relieve stress before cutting free"; "1 Depowder"; "2 Stress-relieve"; "3 Cut free"; "4 Supports off"; "5 HIP + heat treat"; "6 Machine, inspect"; "witness coupons and CT travel with every qualified build"; "HIP closes sealed pores; surfaces still need machining".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_manufacturing_metals-fig6 �?`additive_manufacturing_metals-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Faces steeper than about 45 degrees print without supports; shallow faces need them. Lattice density is set by strut size, and strength follows Gibson-Ashby scaling with relative density.".
Meaning: Left: an overhang wedge showing self-supporting faces steeper than 45 degrees and a supported shallow face. Right: a cubic lattice unit cell with struts
Must show (exact spelling, values, and units): "Self-supporting angles and lattice cells"; "design rules a melt pool can actually print"; "45 degree rule"; "steep: prints clean"; "shallow: supports"; "lattice cell: density by strut size"; "rotate parts, teardrop holes, drain powder from every channel".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Adeles and Global Fields · Anthocyan AI Lessons

File: `lessons/adelic_methods.html` · Subject: Mathematics · Static figures: 6

### adelic_methods-fig1 �?`adelic_methods-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 On the left, real intervals around $3$ can slide and overlap. On the right, $2$-adic balls around $12$ nest inside each other with radii $1$, $\tfrac12$, $\tfrac14$, $\tfrac18$, which is the ultrametric geometry of $\mathbb{Q}_2$.".
Meaning: Left: real intervals of radius 4, 2, 1 and one half around 3 shrink toward a point. Right: nested squares of radius 1, one half, one quarter and one eighth around 12 in Q2, showing the ultrametric ball structure.
Must show (exact spelling, values, and units): "Two geometries: intervals shrink, balls nest"; "real balls overlap freely; 2-adic balls are disjoint or nested"; "point 3 in R"; "radii 4, 2, 1 sliding"; "Z2 ball, radius 1"; "radii 1, 1/2, 1/4, 1/8: squares inside squares"; "the point 12 sits at radius 1/4"; "ultrametric: every point of a ball is its center".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### adelic_methods-fig2 �?`adelic_methods-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The diagonal adele of $12$: the real component has size $12$, the $2$-adic and $3$-adic components are divisible by $2^2$ and $3$, and every later component is the unit $1$. Almost all components integral is the defining adele condition.".
Meaning: A row of boxes labeled infinity, 2, 3, 5 and dots to prime 7 onwards. The infinity box shows the value 12 outside a unit interval. The 2 and 3 boxes show 12 inside nested unit balls. All later boxes show the value 12 inside the unit ball, marked almost all integral.
Must show (exact spelling, values, and units): "An adele: one component per place, almost all integral"; "the diagonal adele of 12, component by component"; "R, place infinity"; "value 12"; "|x| = 12"; "Q2"; "value 12, v = 2"; "|x|2 = 1/4"; "Q3"; "value 12, v = 1"; "|x|3 = 1/3"; "Q5, Q7, ..."; "value 12, v = 0"; "|x|p = 1"; "restricted product: 12 is integral at every prime, so the tuple is an adele and ".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### adelic_methods-fig3 �?`adelic_methods-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 The critical strip $0 &lt; \operatorname{Re}(s) &lt; 1$ with the completed zeta function symmetric about $\operatorname{Re}(s) = \tfrac12$. The pole at $s = 1$ has residue $1$ for $\mathbb{Q}$, and the Riemann hypothesis conjectures every nontrivial zero lies on the central line.".
Meaning: A rectangle for the critical strip between real parts 0 and 1. A dashed vertical line at one half runs down the middle with dots marking conjectural zeros. A cross marks the pole at s equals 1, and a double arrow shows the functional equation pairing s with 1 minus s.
Must show (exact spelling, values, and units): "The completed zeta function on the critical strip"; "xi(s) = xi(1 - s): the strip folds along Re(s) = 1/2"; "zeros on the line (conjectured all)"; "x"; "pole at s = 1"; "Re(s) = 0"; "Re(s) = 1/2"; "Re(s) = 1"; "functional equation s pairs with 1 - s".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### adelic_methods-fig4 �?`adelic_methods-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The Artin map descends from ideles to the idele class group and surjects onto the Galois group of the maximal abelian extension. Open subgroups between the norm group and $C_K$ classify the finite abelian extensions.".
Meaning: Three stacked boxes labeled ideles I_K on top, idele class group C_K in the middle, and Galois group of the maximal abelian extension at the bottom. Arrows labeled quotient by K times and Artin map connect them, with norm subgroups marked as the kernel on the side.
Must show (exact spelling, values, and units): "From ideles to Galois groups: the Artin map"; "open subgroups of C_K are norm groups of abelian extensions"; "ideles I_K"; "idele class group C_K = I_K / Kx"; "Gal(K^ab / K)"; "quotient by diagonal Kx"; "Artin map psi_K"; "kernel = norms"; "congruence subgroup U".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### adelic_methods-fig5 �?`adelic_methods-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Tate's proof flow: a factorizable Schwartz-Bruhat function gives local zeta integrals, their product is the completed zeta function, and adelic Poisson summation yields the functional equation $\xi(s) = \xi(1-s)$.".
Meaning: Four boxes in a row with arrows: Schwartz-Bruhat function on adeles, local zeta integrals at each place, product over all places, and the completed zeta function. A lower box labeled Poisson summation connects the first and last boxes with a curved arrow marked functional equation.
Must show (exact spelling, values, and units): "Tate's thesis in four steps"; "one adelic integral factors into local zeta integrals"; "Schwartz-Bruhat"; "f on the adeles"; "local integrals"; "Z_v(s, f_v) per place"; "product over places"; "Euler product"; "completed zeta"; "xi(s) = xi(1-s)"; "Poisson summation on A: sum f = sum f-hat"; "f_p = 1 on Z_p at almost all p"; "residue 1 at s = 1".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### adelic_methods-fig6 �?`adelic_methods-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Strong approximation for $SL_2$: rational points, drawn as dots, meet every nonempty open subset of the finite adeles. Removing finitely many places $S$ is essential; with all places kept, the height obstruction blocks density.".
Meaning: A large square representing finite adeles with a fine grid of dots filling it, labeled diagonal rational points dense. A diagonal line runs corner to corner labeled embedded Q. The caption region notes strong approximation for SL2 away from infinity.
Must show (exact spelling, values, and units): "Strong approximation: global points fill the adeles"; "for SL2, G(Q) is dense in G(A^f): remove the infinite place"; "finite adeles A^f, with diagonal Q drawn as a line"; "dots = rational points meeting every open adelic neighborhood".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aviation: Aerodynamics Principles · Anthocyan AI Lessons

File: `lessons/aerodynamics_principles.html` · Subject: Aviation &amp; Aeronautics · Static figures: 6

### aerodynamics_principles-fig1 �?`aerodynamics_principles-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Side view of the reference airplane (mass 1043 kg, weight 10.2 kN) with lift balancing weight and thrust balancing drag in steady level flight.".
Meaning: Side view of a light airplane with lift up and weight down each 10.2 kilonewtons, thrust forward and drag backward, showing level-flight balance
Must show (exact spelling, values, and units): "Four forces in steady level flight"; "lift balances weight, thrust balances drag"; "Lift 10.2 kN"; "Weight 10.2 kN"; "Thrust"; "Drag"; "steady level flight: L = W and T = D, so the net force is zero".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerodynamics_principles-fig2 �?`aerodynamics_principles-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Standard-atmosphere density against altitude, with sea-level and 3000 m values marked; at 60 m/s the dynamic pressure drops from 2205 Pa to 1636 Pa.".
Meaning: Curve of air density falling from 1.225 kilograms per cubic metre at sea level to 0.909 at 3000 metres and 0.660 at 6000 metres
Must show (exact spelling, values, and units): "Air thins with altitude"; "density rho (kg/m3) against altitude (m): sea level 1.225, 3000 m 0.909"; "0"; "1000"; "2000"; "3000"; "4000"; "5000"; "6000"; "0.5"; "1.0"; "0.909 at 3000 m"; "1.225 at sea level"; "at 60 m/s, q falls from 2205 Pa at sea level to 1636 Pa at 3000 m (26% less)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerodynamics_principles-fig3 �?`aerodynamics_principles-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Streamlines over an airfoil: flow accelerates above the wing to 65 m/s against 50 m/s below, and Bernoulli suction does the lifting.".
Meaning: Streamlines over an airfoil bunched and fast on top at 65 metres per second, slower below at 50, with a Bernoulli suction drop of about 1057 pascals
Must show (exact spelling, values, and units): "Faster flow carries lower pressure"; "Bernoulli along a streamline: p + 0.5 rho V^2 stays constant"; "upper surface: V = 65 m/s"; "lower surface: V = 50 m/s"; "pressure drop on top: 0.5 x 1.225 x (65^2 - 50^2) = 1057 Pa of suction".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerodynamics_principles-fig4 �?`aerodynamics_principles-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Lift curve for a cambered section: linear rise at 0.10 per degree, CLmax 1.4 at the stall, then separation-driven fall.".
Meaning: Lift curve rising with angle of attack from zero lift at minus 2 degrees to a maximum CL 1.4 near 12 degrees, then falling after stall, with cruise CL 0.4 at 2 degrees marked
Must show (exact spelling, values, and units): "The lift curve: CL grows with angle, then stalls"; "CL = 0.10 per degree from a zero-lift angle of -2 degrees, CLmax 1.4"; "-4"; "0"; "4"; "8"; "12"; "16"; "0.0"; "0.5"; "1.0"; "1.5"; "stall: CLmax 1.4 at 12 degrees+"; "cruise CL 0.4 at 2 degrees"; "past the stall the flow separates and CL falls even though the nose is higher".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerodynamics_principles-fig5 �?`aerodynamics_principles-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Drag polar split into flat parasite drag and induced drag rising with CL squared; best lift-to-drag ratio sits near CL 0.78.".
Meaning: Drag polar with flat parasite drag 0.032 plus induced drag rising with lift coefficient squared, total drag marked, best lift-to-drag near CL 0.78
Must show (exact spelling, values, and units): "Two drags: parasite plus induced"; "CD = 0.032 + 0.053 x CL^2 for AR 7.47: best lift-to-drag near CL 0.78"; "0.0"; "0.3"; "0.6"; "0.9"; "1.2"; "0.03"; "0.06"; "0.09"; "best L/D at CL 0.78"; "parasite 0.032"; "total CD"; "induced drag grows with CL squared: pull harder and the wing pays quadratically".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerodynamics_principles-fig6 �?`aerodynamics_principles-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 CG ahead of the neutral point gives a restoring tail moment, and the Mach strip marks where transonic drag rise begins near Mach 0.8.".
Meaning: Airplane sketch with centre of gravity ahead of the neutral point and tail download restoring trim, above a Mach strip marking subsonic, transonic from Mach 0.8, and supersonic regimes
Must show (exact spelling, values, and units): "Stable tails and the approach to Mach 1"; "centre of gravity ahead of the neutral point restores trim; drag rises near Mach"; "CG"; "neutral point"; "tail download"; "subsonic"; "transonic"; "supersonic"; "Mach 0"; "0.8"; "1.2+"; "a gust pitches the nose up; the tail download pitches it back: static stability".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aerogels and Porous Materials · Anthocyan AI Lessons

File: `lessons/aerogels_and_porous_materials.html` · Subject: Materials Science · Static figures: 6

### aerogels_and_porous_materials-fig1 �?`aerogels_and_porous_materials-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Pore-size classes on a logarithmic ruler. A typical silica aerogel pore near 20 nm is a mesopore, smaller than the roughly 68 nm mean free path of air molecules, which is why gas conduction is suppressed (Chapter 4).".
Meaning: Horizontal bands show micropores below 2 nanometres, mesopores from 2 to 50 nanometres where aerogel pores of about 20 nanometres sit, and macropores above 50 nanometres.
Must show (exact spelling, values, and units): "Pore sizes span six orders of magnitude"; "IUPAC classes: micropore below 2 nm, mesopore 2 to 50 nm, macropore above 50 nm"; "MICROPORES"; "1 nm: zeolite cages"; "0.1 nm"; "MESOPORES"; "20 nm: typical aerogel pore"; "2 nm"; "MACROPORES"; "100 um: foam cells"; "50 nm"; "100 um"; "Silica aerogel lives in the mesopore band: pores smaller than the 68 nm mean fre".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerogels_and_porous_materials-fig2 �?`aerogels_and_porous_materials-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Three ways to empty the same wet gel. Evaporation drags a liquid-gas meniscus through every pore and the capillary pressure collapses the network; supercritical and freeze routes avoid that meniscus.".
Meaning: Three columns compare evaporative drying to a shrunken cracked xerogel, supercritical drying to an intact aerogel, and freeze-drying to an open cryogel.
Must show (exact spelling, values, and units): "One wet gel, three drying routes"; "The solid network is identical; only the way the pore liquid leaves decides the "; "Evaporate"; "liquid to gas at a meniscus"; "XEROGEL"; "capillary pressure shrinks and cracks it"; "Supercritical"; "no liquid-gas interface"; "AEROGEL"; "network springs back intact"; "Freeze-dry"; "solid ice sublimes away"; "CRYOGEL"; "ice crystals template big pores"; "Same gel, three solids: the drying path, not the recipe, sets the pore size and ".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerogels_and_porous_materials-fig3 �?`aerogels_and_porous_materials-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Supercritical drying avoids the liquid-gas boundary entirely. Above the critical point there is no meniscus and no surface tension, so the pore liquid can leave without ever pulling on the network.".
Meaning: Schematic carbon dioxide pressure temperature diagram marking the critical point at 31.1 degrees Celsius and 7.38 megapascals, with a drying path that exchanges solvent, heats around the critical point, then vents.
Must show (exact spelling, values, and units): "Around the critical point: no boiling, no meniscus"; "Carbon dioxide phase diagram (schematic). The drying path goes around the critic"; "0 C"; "20 C"; "40 C"; "60 C"; "0"; "2"; "4"; "6"; "8"; "10"; "temperature"; "pressure (MPa)"; "C 31.1 C, 7.38 MPa"; "liquid + gas"; "supercritical fluid"; "1 exchange"; "2 heat past C"; "3 vent"; "Crossing the liquid-gas line would boil the pore liquid; going around C keeps on".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerogels_and_porous_materials-fig4 �?`aerogels_and_porous_materials-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Total conductivity is a sum with a minimum: solid conduction rises steeply with density while radiative transfer falls, so the best insulation sits near 100 kg/m3 rather than at the lightest possible density.".
Meaning: Schematic curve of thermal conductivity against bulk density for silica aerogel, dipping to about 15 milliwatts per metre kelvin near 100 kilograms per cubic metre, below still air at 26.
Must show (exact spelling, values, and units): "Conductivity has a sweet spot near 100 kg/m3"; "Schematic for silica aerogel at room temperature. Air alone conducts 26 mW/mK."; "20"; "100"; "200"; "300"; "0"; "10"; "30"; "40"; "bulk density (kg/m3)"; "k (mW/mK)"; "still air 26"; "optimum"; "radiation leaks"; "solid path grows"; "Lighter is not always better: below the optimum, radiative transfer wins back wh".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerogels_and_porous_materials-fig5 �?`aerogels_and_porous_materials-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Modulus scaling $E \propto \rho^{3.6}$ for silica aerogel. The same steep law helps (a denser gel is far stiffer) and hurts (a light gel is extremely fragile), which is why handling and reinforcement dominate real designs.".
Meaning: Log-log sketch of silica aerogel modulus against density with slope 3.6, marking that doubling density from 100 to 200 kilograms per cubic metre multiplies modulus by about 12.
Must show (exact spelling, values, and units): "Stiffness scales as density to the 3.6 power"; "Log-log sketch for silica aerogel modulus E. Doubling density multiplies E by ab"; "30"; "100"; "300"; "0.1"; "1"; "10"; "bulk density (kg/m3)"; "modulus E (MPa, log scale)"; "100 kg/m3"; "200 kg/m3: E x 12"; "Slope 3.6 on log-log axes: density is the strongest lever on stiffness, and on f".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerogels_and_porous_materials-fig6 �?`aerogels_and_porous_materials-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 The aerogel family trades skeleton chemistry against pore physics. Silica wins on conductivity, carbon and graphene add electrical conduction, and polymers and cellulose add toughness and sustainability.".
Meaning: Schematic scatter placing silica, carbon, polymer, cellulose and graphene aerogels by density and thermal conductivity, each labelled with a typical use.
Must show (exact spelling, values, and units): "One pore idea, a whole materials family"; "Schematic placement by density and conductivity. Exact values vary with recipe."; "1"; "10"; "100"; "500"; "0"; "15"; "30"; "45"; "bulk density (kg/m3, log scale)"; "k (mW/mK)"; "silica"; "blankets, glazing"; "carbon"; "electrodes"; "polymer"; "flexible panels"; "cellulose"; "sorbents"; "graphene"; "conductive foams"; "Change the skeleton, keep the pores: conductivity, stiffness and chemistry follo".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aerospace Structures Design · Anthocyan AI Lessons

File: `lessons/aerospace_structures_design.html` · Subject: Engineering · Static figures: 6

### aerospace_structures_design-fig1 �?`aerospace_structures_design-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Wing lift enters the front and rear spars, crosses the fuselage carry-through, and diffuses into frames to the opposite spar. Limit load must leave no damage; ultimate load ($1.5 \times$ limit) must not collapse.".
Meaning: Wing lift travels through continuous spars into the fuselage carry-through and frames
Must show (exact spelling, values, and units): "Lift must travel wing to spar to carry-through to frames"; "every element continuous; a broken path overloads the splice"; "carry-through"; "wing spar"; "lift / manoeuvre load"; "limit: no damage, ultimate = 1.5 x limit: no collapse".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerospace_structures_design-fig2 �?`aerospace_structures_design-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Plane stress $(200, 50, 80)$ MPa gives von Mises $227$ MPa against a $350$ MPa yield allowable: $MS = +0.54$. Bearing and fatigue still need their own checks.".
Meaning: Von Mises stress 227 MPa against 350 MPa allowable gives margin of safety 0.54
Must show (exact spelling, values, and units): "Von Mises 227 MPa vs allowable 350 MPa: MS = +0.54"; "sx = 200, sy = 50, tau = 80 MPa → sqrt(sx^2+sy^2-sx*sy+3tau^2)"; "sigma_vm 227"; "applied"; "allowable 350"; "allowable (Fty)"; "MS = 350/227 - 1 = +0.54 (positive margin: strength check passes)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerospace_structures_design-fig3 �?`aerospace_structures_design-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Identical columns, three end conditions: $K = 1.0$, $0.7$ and $2.0$ swing the Euler load by a factor of eight. Plate buckling in the simulator obeys the same squared-habit physics in $t/b$.".
Meaning: Euler buckling shapes for pinned, fixed-pinned and cantilever columns with K factors 1.0, 0.7 and 2.0
Must show (exact spelling, values, and units): "End fixity sets the effective length K*L"; "Pcr = pi^2*E*I/(K*L)^2 — halving K*L quadruples Pcr"; "pinned–pinned"; "K = 1.0"; "fixed–pinned"; "K = 0.7"; "fixed–free"; "K = 2.0"; "same column, same load: only the ends change — Pcr varies by 8x".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerospace_structures_design-fig4 �?`aerospace_structures_design-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Front and rear spars (webs) with spar caps at the flanges form a closed torsion box: caps resist bending, webs shear, skin carries torque flow. Root moment $250$ kN·m over $0.7$ m depth puts $357$ kN in each boom.".
Meaning: Wing box cross-section with front and rear spars, spar caps, shear webs, skin and stringers
Must show (exact spelling, values, and units): "Wing box: caps bend, webs shear, skin feels torsion"; "two-boom idealization: boom force F = M/h"; "front spar"; "rear spar"; "torsion box (closed cell)"; "spar caps (booms) carry bending as axial force"; "webs carry vertical shear • skin + stringers carry torsion shear flow"; "M = 250 kN*m, h = 0.7 m → boom force 357 kN".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerospace_structures_design-fig5 �?`aerospace_structures_design-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Crack growth accelerates as $\Delta K$ rises with $\sqrt{a}$. Damage tolerance inspections sit inside the detectable-to-critical growth life — here, at half of it.".
Meaning: Crack growth curve from detectable 2 mm to critical 15 mm with inspection interval at half the growth life
Must show (exact spelling, values, and units): "Grow slowly, inspect inside the growth life"; "interval = half the detectable-to-critical life (damage tolerance)"; "flights →"; "crack a"; "detectable 2 mm"; "critical 15 mm"; "inspection interval"; "Paris growth accelerates (dK rises with sqrt(a)): integrate, do not extrapolate ".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerospace_structures_design-fig6 �?`aerospace_structures_design-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Specific strength (UTS/density): CFRP quasi-isotropic 375, Ti-6Al-4V 248, 7075-T6 204, 2024-T3 169, Inconel 718 151 kN·m/kg. Hot or jointed structure re-ranks them quickly.".
Meaning: Bar chart of specific strength: 7075-T6 204, 2024-T3 169, Ti-6Al-4V 248, CFRP quasi-isotropic 375, Inconel 718 151 kN per kg
Must show (exact spelling, values, and units): "Specific strength UTS/rho (kN*m/kg)"; "lighter for the same strength: divide by density"; "204"; "7075-T6"; "169"; "2024-T3"; "248"; "Ti-6Al-4V"; "375"; "CFRP QI"; "151"; "Inconel 718"; "CFRP quasi-isotropic leads on strength per weight — where layup, joints and cost".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aesthetics: Beauty, Taste &amp; Art · Anthocyan AI Lessons

File: `lessons/aesthetics_beauty.html` · Subject: Philosophy · Static figures: 6

### aesthetics_beauty-fig1 �?`aesthetics_beauty-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Plato puts beauty in the object, relativists in the eye alone, and Hume between: felt sentiment judged by true judges.".
Meaning: Spectrum from Plato's objectivism through Hume's standard to full relativism, with example claims
Must show (exact spelling, values, and units): "Where Does Beauty Live?"; "in the object"; "in the eye"; "Plato"; "Form of Beauty,"; "timeless, shared"; "Hume 1757"; "felt sentiment +"; "standard of taste"; "Relativism"; "any taste as good"; "as any other"; "Hume's five traits of true judges"; "strong sense · delicacy · practice · comparison · no prejudice"; "their joint verdict is the standard disputes appeal to".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aesthetics_beauty-fig2 �?`aesthetics_beauty-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Cutting a square from a golden rectangle leaves a smaller golden rectangle; arcs through the squares trace the golden spiral.".
Meaning: Golden rectangle subdivided into squares with a quarter-circle spiral arc
Must show (exact spelling, values, and units): "The Golden Rectangle and Its Spiral"; "square 1"; "sq 2"; "sq 3"; "whole : large ="; "large : small = φ"; "φ ≈ 1.618"; "φ² = φ + 1"; "Each cut leaves a smaller golden rectangle; quarter-circle arcs trace the spiral".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aesthetics_beauty-fig3 �?`aesthetics_beauty-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Kant's four moments: taste is disinterested, universal, purposive without purpose, and necessary.".
Meaning: Four labeled panels for Kant's moments of taste with one-line glosses and examples
Must show (exact spelling, values, and units): "Kant's Four Moments of Taste"; "1. Quality: disinterested"; "pleasure apart from desire —"; "linger, don't consume"; "the apple admired, uneaten"; "2. Quantity: universal"; ""this IS beautiful" —"; "demands everyone's assent"; "no "to each their own""; "3. Relation: purposive"; "looks designed, serves no end —"; "purposiveness without purpose"; "a flower's pattern"; "4. Modality: necessary"; "all SHOULD agree —"; "shared faculties in free play"; "subjective yet demanding"; "Critique of Judgment, 1790 · Beautiful: bounded form · Sublime: boundless awe.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aesthetics_beauty-fig4 �?`aesthetics_beauty-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Representation fits portraits, expression fits lyric feeling, and institutional theory fits readymades — each with famous failures.".
Meaning: Three theory cards for art with strengths and famous counterexamples
Must show (exact spelling, values, and units): "Three Theories of Art"; "Representation"; "Plato, Aristotle"; "art imitates (mimesis)"; "fits: portraits"; "fails: pure music,"; "abstract painting"; "copies of copies?"; "Expression"; "Tolstoy, Collingwood"; "art infects feeling"; "fits: blues, lyric"; "fails: cool fugues,"; "readymades"; "must art move us?"; "Institutional"; "Danto, Dickie"; "artworld confers status"; "fits: Fountain 1917"; "fails: circular? who"; "counts as artworld?"; "anything goes?"; "Each theory fits some art and fails some; cluster theories combine them.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aesthetics_beauty-fig5 �?`aesthetics_beauty-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Works pass through critics and time into the canon; reform expands the list as each generation reopens the case.".
Meaning: Canon pipeline from works through critics and time to syllabus, with expansion arrows
Must show (exact spelling, values, and units): "How Canons Form — and Reform"; "All works"; "thousands yearly"; "most forgotten"; "Critics argue"; "reasons, attention,"; "testable claims"; "Time winnows"; "centuries of"; "rereading"; "Canon"; "syllabus,"; "museums"; "Reform: expand, don't erase"; "1980: 1 woman in 10 → today: 4–5 in 10"; "new winners join; old ones stay"; "each generation reopens the case".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aesthetics_beauty-fig6 �?`aesthetics_beauty-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Beauty spans wild nature's sublime, the gallery's framed art, and the everyday objects we use and care for.".
Meaning: Three realms of beauty: wild nature, art gallery, and everyday home objects in a row
Must show (exact spelling, values, and units): "Three Realms of Beauty"; "Nature"; "sublime: vast, wild"; "Burke 1757, Kant 1790"; "Art"; "framed, curated"; "galleries, canons"; "Everyday"; "used, cared for"; "wabi-sabi, kitchens"; "Mountains awe, galleries frame, homes sustain: beauty is a daily practice.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aesthetics: Philosophy of Art · Anthocyan AI Lessons

File: `lessons/aesthetics_philosophy_of_art.html` · Subject: Philosophy · Static figures: 6

### aesthetics_philosophy_of_art-fig1 �?`aesthetics_philosophy_of_art-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Of 20 borderline candidates, 2 pass only the mimetic test, 7 pass both, 7 pass only the institutional test, and 4 pass neither: definitions overlap without coinciding.".
Meaning: Two definitions carve 20 candidates differently
Must show (exact spelling, values, and units): "Two definitions carve 20 candidates differently"; "mimetic admits 9, institutional admits 14, both admit 7"; "2"; "mimetic only"; "7"; "both"; "institutional only"; "4"; "neither"; "union = 9 + 14 - 7 = 16 of 20; definitions overlap without coinciding".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aesthetics_philosophy_of_art-fig2 �?`aesthetics_philosophy_of_art-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Mean beauty ratings for four images from 8 raters on a 1 to 7 scale, whiskers marking one sample standard deviation: the meadow averages 5.75 with SD 1.04.".
Meaning: Beauty ratings: means with spread across 8 raters
Must show (exact spelling, values, and units): "Beauty ratings: means with spread across 8 raters"; "scale 1 to 7; whiskers show one sample standard deviation"; "5.75"; "meadow"; "5.20"; "portrait"; "3.80"; "abstract"; "2.90"; "clutter"; "meadow mean 5.75 with SD 1.04: consensus is real but never total".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aesthetics_philosophy_of_art-fig3 �?`aesthetics_philosophy_of_art-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Emotion recognition in painted faces: joy 90 percent and surprise 85 percent lead, fear trails at 45 percent, all far above the 14.3 percent chance line.".
Meaning: Reading emotions in painted faces beats chance
Must show (exact spelling, values, and units): "Reading emotions in painted faces beats chance"; "20 viewers per emotion; chance is 1 in 7, about 14 percent"; "chance 14%"; "90%"; "joy"; "75%"; "sadness"; "60%"; "anger"; "45%"; "fear"; "55%"; "disgust"; "85%"; "surprise"; "80%"; "neutral"; "98 correct of 140 judgments = 70 percent against 14.3 percent chance".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aesthetics_philosophy_of_art-fig4 �?`aesthetics_philosophy_of_art-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Mean liking (1 to 9 scale) after 0, 1, 2, 4 and 8 exposures: 3.1, 4.0, 4.8, 5.6 and 6.2, a total gain of 3.1 with shrinking steps.".
Meaning: Mere exposure lifts liking, with diminishing returns
Must show (exact spelling, values, and units): "Mere exposure lifts liking, with diminishing returns"; "mean liking on a 1 to 9 scale after each exposure count"; "3.1"; "0 times"; "4.0"; "1 time"; "4.8"; "2 times"; "5.6"; "4 times"; "6.2"; "8 times"; "gain of 3.1 points from 0 to 8 exposures, shrinking at each doubling".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aesthetics_philosophy_of_art-fig5 �?`aesthetics_philosophy_of_art-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Yes votes out of 20 judges: painting 19, Fountain 13, stock certificate 9, driftwood 6. Institutional status is real, graded and contested.".
Meaning: Artworld votes: status is conferred, unevenly
Must show (exact spelling, values, and units): "Artworld votes: status is conferred, unevenly"; "20 judges asked "is this art?"; colored part shows yes votes out of 20"; "19 yes, 1 no"; "painting"; "13 yes, 7 no"; "Fountain"; "9 yes, 11 no"; "certificate"; "6 yes, 14 no"; "driftwood"; "a painting wins 95 percent; a readymade splits the artworld 65 to 35".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aesthetics_philosophy_of_art-fig6 �?`aesthetics_philosophy_of_art-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Berlyne inverted-U across complexity 1 to 9: liking rises from 2.9 to a peak of 8.5 at complexity 5, then falls symmetrically to 2.9.".
Meaning: Berlyne inverted-U: liking peaks at moderate complexity
Must show (exact spelling, values, and units): "Berlyne inverted-U: liking peaks at moderate complexity"; "mean liking after combining 9 complexity levels, scale 1 to 9"; "1"; "2"; "3"; "4"; "5"; "6"; "7"; "8"; "9"; "optimum complexity 5, liking 8.5"; "complexity 1"; "complexity 9"; "too simple bores at 2.9; too complex overwhelms at 2.9; peak 8.5 at 5".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: The Age of Exploration · Anthocyan AI Lessons

File: `lessons/age_of_exploration_history.html` · Subject: History · Static figures: 6

### age_of_exploration_history-fig1 �?`age_of_exploration_history-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Timeline of the farthest south point reached, 1415 to 1488, showing how Portuguese progress crept down the African coast for three generations before rounding the Cape.".
Meaning: Timeline from 1415 Ceuta at 35.9 degrees north to the 1488 Cape of Good Hope at 34.8 degrees south, showing slow southward progress
Must show (exact spelling, values, and units): "Seventy-three years to work down a coastline"; "farthest south reached, 1415 to 1488 (approximate positions)"; "36N"; "0"; "35S"; "1415 Ceuta"; "1434 Bojador"; "1440s Senegal"; "1460 Sierra Leone"; "1482 Congo"; "1488 Cape"; "about 7,850 km of latitude in 73 years: roughly 108 km a year".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### age_of_exploration_history-fig2 �?`age_of_exploration_history-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Schematic route of da Gama, Lisbon to Calicut by way of the Cape of Good Hope and Malindi: about 12,000 km one way, reached 20 May 1498.".
Meaning: Schematic map with dashed sailing route from Lisbon down the African coast, around the Cape of Good Hope, and across to Calicut
Must show (exact spelling, values, and units): "The sea road to India, 1497-1498"; "schematic coastlines, not to scale; dashed line is da Gama's route"; "Lisbon"; "Cape of Good Hope"; "rounded Nov 1497"; "Calicut"; "20 May 1498"; "about 12,000 km one way: Lisbon, the Cape, Malindi, then the monsoon crossing".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### age_of_exploration_history-fig3 �?`age_of_exploration_history-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Cumulative distance on the 1492 crossing: roughly 5,800 km in 36 days from the Canaries to the Bahamas, about 161 km per day.".
Meaning: Line chart of cumulative distance sailed by Columbus from the Canaries to the Bahamas over 36 days reaching about 5800 kilometres
Must show (exact spelling, values, and units): "Thirty-six days in the trade winds"; "cumulative distance, Canaries to Bahamas, 6 September to 12 October 1492"; "6 Sep"; "day 18"; "12 Oct"; "0"; "2,900 km"; "5,800 km"; "landfall"; "steady trade-wind progress: about 161 km each day for 36 days".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### age_of_exploration_history-fig4 �?`age_of_exploration_history-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Attrition on the first circumnavigation: five ships sailed, one returned; about 240 men sailed, eighteen returned under Elcano.".
Meaning: Bar chart comparing five ships departing and one returning, and about 240 men departing and 18 returning on the Magellan Elcano voyage
Must show (exact spelling, values, and units): "Five ships out, one ship home"; "Magellan-Elcano voyage, 1519 to 1522; men figures are approximate"; "5 ships"; "sailed 1519"; "1 ship"; "returned 1522"; "about 240 men"; "18 men"; "1 of 5 ships (20 percent); 18 of about 240 men (7.5 percent)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### age_of_exploration_history-fig5 �?`age_of_exploration_history-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Typical durations of the great crossings: 38 days through the strait, about 65 days Acapulco to Manila, 99 days across the Pacific in 1520-21, about 120 days eastbound by galleon.".
Meaning: Horizontal bar chart of ocean crossing durations: strait transit 38 days, Manila westbound 65 days, Pacific crossing 99 days, Manila eastbound 120 days
Must show (exact spelling, values, and units): "How long the great crossings took"; "days at sea; galleon legs are typical passages, vary by season"; "Strait transit, 1520"; "38 days"; "Manila westbound"; "about 65 days"; "Pacific crossing, 1520-21"; "99 days"; "Manila eastbound"; "about 120 days"; "the return leg was usually the slow one: wind systems set the timetable".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### age_of_exploration_history-fig6 �?`age_of_exploration_history-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Hispaniola's Taíno population: an illustrative 1492 estimate of 100,000 against the 1514 count of 26,000. Estimates vary; the collapse itself does not.".
Meaning: Bar chart showing an illustrative 1492 estimate of 100000 Taino on Hispaniola against the 1514 Spanish count of 26000, a 74 percent decline
Must show (exact spelling, values, and units): "A population collapse, honestly bounded"; "Hispaniola Taíno: 1492 estimate versus 1514 count (estimates vary widely)"; "100,000"; "1492 estimate"; "26,000"; "1514 count"; "100,000 to 26,000 is a 74 percent decline on this baseline; other baselines give".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aircraft Systems Intro · Anthocyan AI Lessons

File: `lessons/aircraft_systems_intro.html` · Subject: Aviation &amp; Aeronautics · Static figures: 6

### aircraft_systems_intro-fig1 �?`aircraft_systems_intro-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Three body axes seen from above, with the ailerons at the wingtips, the elevator on the tailplane and the rudder in the fin: each surface commands exactly one axis.".
Meaning: Three body axes, three primary controls
Must show (exact spelling, values, and units): "Three body axes, three primary controls"; "plan view: pitch, roll and yaw rotations about the centre of gravity"; "longitudinal axis: ROLL"; "ailerons (wingtips) + spoilers"; "lateral axis: PITCH"; "elevator (tailplane)"; "vertical axis: YAW (into page)"; "rudder (fin trailing edge)"; "left aileron"; "right aileron"; "nose up: elevator trailing edge up; nose right: rudder right; roll right: right ".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aircraft_systems_intro-fig2 �?`aircraft_systems_intro-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The turbofan station path from intake to nozzle with representative takeoff temperatures, showing where pressure and heat are added and where shaft power is extracted.".
Meaning: Turbofan gas path station by station
Must show (exact spelling, values, and units): "Turbofan gas path station by station"; "representative sea-level takeoff values; CFM56-7B overall pressure ratio 27.4:1"; "INTAKE"; "288 K"; "FAN"; "320 K"; "LP COMP"; "430 K"; "HP COMP"; "790 K"; "BURNER"; "1450 K"; "HP TURBINE"; "1250 K"; "LP TURBINE"; "1020 K"; "NOZZLE"; "thrust"; "Compressors raise pressure (overall ratio about 27:1); the burner adds heat; tur"; "Most thrust in a high-bypass fan comes from the cold fan stream around the core,"; "Bleed air for air conditioning and starting is tapped from compressor stages (ch"; "Temperatures shown are representative station totals at takeoff, rounded for tea".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aircraft_systems_intro-fig3 �?`aircraft_systems_intro-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 The hydraulic chain from reservoir through pump and filter to the actuators, with the accumulator holding a 207-bar store for transients.".
Meaning: Hydraulic power: one pressure, many actuators
Must show (exact spelling, values, and units): "Hydraulic power: one pressure, many actuators"; "transport systems commonly run at 3000 psi (207 bar) with an accumulator for tra"; "RESERVOIR"; "fluid store"; "PUMP"; "engine driven"; "FILTER"; "cleanliness"; "ACTUATORS"; "controls, gear, brakes"; "ACCUMULATOR"; "207 bar store"; "Return line back to reservoir (not shown) closes the circuit."; "Three largely independent systems (A, B and standby) on a 737-class aircraft."; "Force at any piston is pressure times area: F = p x A.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aircraft_systems_intro-fig4 �?`aircraft_systems_intro-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Sources on the left feed the 115 V 400 Hz AC bus and, through TRUs, the 28 V DC bus; galleys and entertainment are shed before any flight load.".
Meaning: Electrical sources feed AC and DC buses
Must show (exact spelling, values, and units): "Electrical sources feed AC and DC buses"; "115 V at 400 Hz AC buses; 28 V DC buses charged through TRUs; battery for emerge"; "IDG LEFT"; "90 kVA class"; "IDG RIGHT"; "APU GEN"; "ground + backup"; "BATTERY"; "24 V, emergency"; "AC BUS"; "115 V, 400 Hz"; "DC BUS"; "28 V via TRU"; "FLIGHT LOADS"; "controls, pumps"; "ESSENTIAL DC"; "standby instruments"; "NON-ESSENTIAL"; "galleys, IFE: shed first"; "Generator control units regulate voltage and frequency; bus logic sheds load bef".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aircraft_systems_intro-fig5 �?`aircraft_systems_intro-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Cabin altitude follows its schedule far below flight altitude; the gap between the lines is the differential pressure, peaking near 8.9 psi on a 737-class structure.".
Meaning: Cabin altitude follows a schedule, not the flight level
Must show (exact spelling, values, and units): "Cabin altitude follows a schedule, not the flight level"; "at FL350 to FL410 a 737-class cabin typically sits near 6000 to 8000 ft (maximum"; "0"; "10,000"; "20,000"; "30,000"; "41,000 ft"; "4,000"; "8,000"; "12,000 ft"; "cabin altitude schedule"; "ambient (unpressurised)"; "The vertical gap between the lines is the differential pressure the skin must ca"; "Flight altitude increases across the page; the outflow valve holds the cabin far".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aircraft_systems_intro-fig6 �?`aircraft_systems_intro-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Pitot total pressure drives the ASI while static pressure drives altimeter and VSI, with a heated standby path surviving probe icing.".
Meaning: Pitot-static instruments read two pressures
Must show (exact spelling, values, and units): "Pitot-static instruments read two pressures"; "ASI compares pitot (total) with static; altimeter and VSI read static; standby h"; "PITOT HEAD"; "total pressure"; "STATIC PORTS"; "ambient pressure"; "AIRSPEED IND."; "reads q = 0.5 rho V^2"; "ALTIMETER + VSI"; "static and its rate"; "STANDBY ASI/ALT"; "own probes + battery"; "AIR DATA COMPUTER"; "feeds autopilot, FMS"; "Ice can block a pitot head or static port: heat and a separate standby path keep"; "Trend arrows and standby selection are taught in chapter 6.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.
