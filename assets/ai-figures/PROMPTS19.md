# AI figure prompts �?batch 19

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

## Lesson: Atmospheric Chemistry and Aerosols · Anthocyan AI Lessons

File: `lessons/atmospheric_chemistry_aerosols.html` · Subject: Chemistry · Static figures: 6

### atmospheric_chemistry_aerosols-fig1 �?`atmospheric_chemistry_aerosols-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Sunlight splits NO2 and O3 + NO remakes it, a null cycle with no net ozone. HO2 and RO2 from VOC oxidation convert NO to NO2 without eating O3, and the next photolysis releases net ozone.".
Meaning: The null cycle and the peroxy bypass
Must show (exact spelling, values, and units): "The null cycle and the peroxy bypass"; "sunlight alone only shuffles NO, NO2 and O3; peroxy radicals make net ozone"; "NO2"; "NO + O"; "O3"; "sunlight J"; "O + O2"; "O3 + NO: back to NO2 (null cycle, no net O3)"; "HO2 / RO2 from VOC + OH"; "+ NO: makes NO2 without eating O3"; "each bypass turn adds one net O3; then NO2 photolysis releases it".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atmospheric_chemistry_aerosols-fig2 �?`atmospheric_chemistry_aerosols-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Lifetimes on a log scale run from under a second for OH itself, through about a day for NOx and weeks for ozone and CO, to roughly nine years for methane.".
Meaning: Lifetimes span seconds to years
Must show (exact spelling, values, and units): "Lifetimes span seconds to years"; "log scale: OH cleans the air fast, methane lingers for years"; "OH radical"; "1 s ≈ 0.56 s here"; "NOx (day, vs OH)"; "≈ 25 h"; "CO"; "≈ 48 days"; "O3 (troposphere)"; "≈ 22 days"; "CH4 (global)"; "≈ 9 years"; "1 s"; "1 min"; "1 h"; "1 day"; "1 month"; "1 year"; "lifetime = 1 / (loss frequency): short-lived OH rewrites its targets hourly".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atmospheric_chemistry_aerosols-fig3 �?`atmospheric_chemistry_aerosols-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Number concentrations peak in the tiny nucleation mode, but only grown, soluble accumulation-mode particles cross the CCN activation threshold inside clouds.".
Meaning: Most particles are too small to seed clouds
Must show (exact spelling, values, and units): "Most particles are too small to seed clouds"; "only the largest, saltiest few activate as cloud condensation nuclei (CCN)"; "nucleation"; "accumulation"; "coarse"; "1 nm"; "100 nm"; "1 µm"; "10 µm"; "CCN activation threshold"; "bigger + more soluble = lower critical supersaturation"; "number peaks at small sizes; mass peaks in accumulation mode"; "dry diameter grows by condensation and coagulation toward the CCN range".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atmospheric_chemistry_aerosols-fig4 �?`atmospheric_chemistry_aerosols-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Particle-phase fraction rises sigmoidally with absorbing aerosol mass. Low-volatility products (small C*) condense almost fully, semivolatile ones split, and dilution reverses the flow.".
Meaning: Volatility decides gas versus particle
Must show (exact spelling, values, and units): "Volatility decides gas versus particle"; "fraction in particle phase rises with absorbing aerosol mass COA"; "fraction in particle"; "COA"; "0.1"; "10 µg/m³"; "1000"; "C* = 1 (condenses easily)"; "C* = 10"; "C* = 100 (stays vapour)"; "half condensed at COA = C*"; "dilution evaporates SOA; oxidation lowers C* (aging)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atmospheric_chemistry_aerosols-fig5 �?`atmospheric_chemistry_aerosols-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 SO2 and NOx oxidise to sulfuric and nitric acids and deposit wet and dry. Clean rain near pH 5.6 contrasts with typical acid rain near pH 4.3, about twentyfold in [H+].".
Meaning: From exhaust gases to acid deposition
Must show (exact spelling, values, and units): "From exhaust gases to acid deposition"; "SO2 and NOx oxidise to strong acids, then fall as wet and dry deposition"; "SO2 + NOx"; "coal, traffic, ships"; "OH, clouds"; "H2SO4 + HNO3"; "sulfate and nitrate aerosol"; "rain, dry fall"; "lakes, soils"; "buffering decides damage"; "rain pH (clean rain ≈ 5.6 from CO2 alone)"; "pH 3"; "clean 5.6"; "acid rain 4.3 typ."; "pH 7"; "each pH step is a factor of 10 in [H+]: 4.3 rain holds ~20x clean-rain acidity"; "carbonate soils neutralise; thin granitic lake catchments cannot".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atmospheric_chemistry_aerosols-fig6 �?`atmospheric_chemistry_aerosols-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Greenhouse gases force about +3.3 W/m2, aerosols about -1.3 W/m2 and other agents about +0.7 W/m2, for net anthropogenic forcing near +2.7 W/m2. Aerosols mask roughly 40 percent of greenhouse forcing.".
Meaning: Aerosols mask part of greenhouse warming
Must show (exact spelling, values, and units): "Aerosols mask part of greenhouse warming"; "effective radiative forcing since 1750, W/m2 (IPCC AR6 scale)"; "Greenhouse gases"; "3.3"; "long-lived, well mixed, positive"; "Aerosols (net)"; "-1.3"; "short-lived, regional, mostly scattering (negative)"; "Net anthropogenic"; "2.7"; "others +0.7"; "aerosols hide roughly 40% of GHG forcing"; "cleaning the air removes the mask faster than CO2 falls: plan for both".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Atomic Clocks and Time Standards · Anthocyan AI Lessons

File: `lessons/atomic_clocks_standards.html` · Subject: Watchmaking, Clocks &amp; Precision Timekeeping · Static figures: 6

### atomic_clocks_standards-fig1 �?`atomic_clocks_standards-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Stability ladder on a log scale: pendulum near $10^{-4}$, quartz near $5 \times 10^{-7}$ (15 s per year), caesium beam near $10^{-13}$, optical clock near $10^{-18}$. Equal steps mean factors of ten.".
Meaning: Stability ladder from pendulum at 10 to minus 4 through quartz at 10 to minus 6.7, caesium at 10 to minus 12.5, to optical clock at 10 to minus 18.
Must show (exact spelling, values, and units): "Clock stability ladder: typical fractional rate error"; "log scale, 1 = perfect; each band sits 10x below the one above it"; "Pendulum clock"; "about 10 s/day"; "Mechanical watch"; "a few s/day"; "Quartz watch"; "15 s/year"; "Caesium beam"; "microseconds/year"; "Optical clock"; "picoseconds/year"; "fractional error 10^-4 (pendulum) to 10^-18 (optical): 14 orders of magnitude"; "marker = typical fractional rate error; quartz 15 s/yr is 4.8 x 10^-7.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atomic_clocks_standards-fig2 �?`atomic_clocks_standards-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Caesium-133 ground-state hyperfine levels $F = 3$ (lower) and $F = 4$ (upper) separated by $h \times 9192631770$ Hz, period 108.8 ps, wavelength about 3.26 cm.".
Meaning: Energy level diagram with F equals 3 lower level and F equals 4 upper level of caesium-133 ground state, microwave photon arrow of 9192631770 hertz between them.
Must show (exact spelling, values, and units): "Caesium-133 hyperfine transition: the definition of the second"; "ground-state hyperfine splitting, F = 3 to F = 4"; "F = 4 upper level"; "electron spin parallel"; "energy higher by h x 9.19 GHz"; "F = 3 lower level"; "electron spin antiparallel"; "ground state of Cs-133"; "microwave photon"; "9,192,631,770 Hz"; "period 108.8 ps"; "one second = 9,192,631,770 cycles of this transition, exactly, by SI definition".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atomic_clocks_standards-fig3 �?`atomic_clocks_standards-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Caesium beam tube: oven, two magnet state selectors, Ramsey cavity with two interaction zones, detector, and servo lock counting 9.19 GHz down to one pulse per second.".
Meaning: Five stage caesium beam tube from oven through magnet selectors and Ramsey cavity to detector, with servo lock counting down 9.19 gigahertz to one pulse per second.
Must show (exact spelling, values, and units): "Inside a caesium beam clock: atoms in flight"; "oven, state selectors, Ramsey cavity, detector, servo lock"; "Oven"; "Cs vapour"; "Magnet A"; "selects F=3"; "Ramsey cavity"; "two microwave zones"; "Magnet B"; "selects F=4"; "Detector"; "counts survivors"; "atoms that absorb 9.19 GHz flip state and pass Magnet B to the detector"; "servo locks oscillator to peak absorption"; "output: 9,192,631,770 Hz counted down to 1 pulse per second"; "commercial beam clocks reach about 5 x 10^-13 accuracy (15.8 microseconds a year".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atomic_clocks_standards-fig4 �?`atomic_clocks_standards-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Optical clock chain: 429 THz strontium laser, lattice of trapped atoms, frequency comb dividing light down to hertz, fractional uncertainty near $10^{-18}$ (31.6 ps per year).".
Meaning: Optical clock chain from 429 terahertz strontium clock laser and lattice to frequency comb counting down to hertz, ratio 46700 over caesium.
Must show (exact spelling, values, and units): "Optical clock: counting light instead of microwaves"; "strontium atoms held in a laser lattice tick at 429 THz"; "Clock laser"; "429 THz on Sr"; "Sr lattice"; "thousands of atoms"; "Frequency comb"; "counts down to Hz"; "optical frequency is about 46,700 times the caesium frequency"; "same fractional sharpness, 46,700 times more cycles per second: far narrower tic"; "fractional uncertainty near 10^-18: 31.6 ps of drift per year"; "a 1 cm height change shifts the rate by about 10^-18 (gravitational redshift)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atomic_clocks_standards-fig5 �?`atomic_clocks_standards-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Chain from worldwide clocks through the BIPM weighted mean (TAI) to steered UTC and civil time; TAI - UTC equals 37 s, with 27 leap seconds inserted 1972-2016 and GPS time 19 s behind TAI.".
Meaning: Chain from worldwide atomic clocks to BIPM weighted mean TAI, steered UTC, and civil time, with TAI minus UTC equals 37 seconds and 27 leap seconds.
Must show (exact spelling, values, and units): "From laboratory clocks to civil time: TAI into UTC"; "about 400 atomic clocks in 80 laboratories feed one weighted mean"; "Clocks worldwide"; "Cs, Rb, optical"; "BIPM mean"; "TAI scale"; "Steered UTC"; "TAI minus leap offset"; "Civil time"; "everywhere"; "TAI runs ahead of UTC by the leap-second count: 37 s since 2017"; "UTC inserts a leap second (23:59:60) to stay within 0.9 s of Earth rotation"; "27 leap seconds inserted 1972-2016; none since 2017"; "GPS time keeps no leaps: GPS is 19 s behind TAI today".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atomic_clocks_standards-fig6 �?`atomic_clocks_standards-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Ground clock versus satellite clock 20,200 km up: gravitational gain +45.7, motion loss -7.2, net +38.5 microseconds per day (11.5 km per day uncorrected).".
Meaning: Ground clock and satellite clock 20200 kilometres up connected by arrow, gravitational gain plus 45.7, motion loss minus 7.2, net plus 38.5 microseconds per day.
Must show (exact spelling, values, and units): "Relativity pays the satellite clock: GPS correction"; "orbiting clocks run fast by gravity and slow by motion"; "Ground clock"; "in deeper gravity"; "Satellite clock"; "20,200 km up"; "gravitational gain +45.7 microseconds/day, motion loss -7.2, net +38.5"; "uncorrected: 38.5 microseconds/day = 11.5 km/day of range error"; "receiver chip applies the rate offset before solving position".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Atomic Spectrometry · Anthocyan AI Lessons

File: `lessons/atomic_spectrometry.html` · Subject: Chemistry · Static figures: 6

### atomic_spectrometry-fig1 �?`atomic_spectrometry-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Absorption and emission connect the same two levels; thermal and collisional effects broaden the ideal line.".
Meaning: Energy-level diagram showing absorption, emission and line broadening
Must show (exact spelling, values, and units): "Atomic transitions and line shapes"; "E0"; "E*"; "absorption hν"; "emission hν"; "narrow line"; "broadened"; "ΔE = hc/λ fixes each line position".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atomic_spectrometry-fig2 �?`atomic_spectrometry-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The lamp beam passes through the atom cloud; the monochromator isolates the analytical line for the detector.".
Meaning: Flame AAS instrument layout from lamp to detector
Must show (exact spelling, values, and units): "Flame AAS light path"; "hollow-"; "cathode"; "lamp"; "flame +"; "atoms"; "nebulizer → burner"; "mono-"; "chromator"; "PMT"; "modulated lamp + lock-in amplifier rejects flame emission".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atomic_spectrometry-fig3 �?`atomic_spectrometry-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 The four-step program separates matrix removal from atomization; signal is read only during the atomize pulse.".
Meaning: Graphite furnace temperature program with dry ash atomize clean steps
Must show (exact spelling, values, and units): "Furnace temperature program"; "temperature"; "time →"; "dry"; "110 °C"; "ash"; "800 °C"; "atomize"; "2400 °C"; "clean"; "2650 °C"; "measure"; "peak area".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atomic_spectrometry-fig4 �?`atomic_spectrometry-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The RF coil sustains the argon plasma; the sample channel passes through its hottest zone.".
Meaning: ICP torch cross section with RF coil and plasma zones
Must show (exact spelling, values, and units): "ICP torch and plasma"; "sample"; "channel"; "RF coil"; "27 MHz"; "plasma"; "8000 K"; "→ radial view"; "↑ axial view"; "aerosol in (Ar carrier)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atomic_spectrometry-fig5 �?`atomic_spectrometry-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Mercury vapor is measured at room temperature — no atomizer required.".
Meaning: Cold vapor mercury apparatus with reaction vessel and absorption cell
Must show (exact spelling, values, and units): "Cold-vapor mercury system"; "reaction vessel"; "sample + SnCl2"; "Hg0 vapor"; "Ar carrier"; "absorption cell"; "253.7 nm beam"; "no heating"; "detector"; "A ∝ [Hg]"; "SnCl2 reduces Hg²⁺ → Hg⁰; argon sweeps vapor into the cell".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### atomic_spectrometry-fig6 �?`atomic_spectrometry-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Spiked aliquots share the sample matrix; the negative x-intercept equals the unknown concentration.".
Meaning: Standard additions plot with extrapolation to the x-intercept
Must show (exact spelling, values, and units): "Standard additions plot"; "added concentration →"; "signal"; "−c0"; "0"; "+2 ppm"; "+4 ppm"; "S = m(c0 + cadd)"; "extra-"; "polation".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Attosecond Physics · Anthocyan AI Lessons

File: `lessons/attosecond_physics.html` · Subject: Physics · Static figures: 6

### attosecond_physics-fig1 �?`attosecond_physics-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Logarithmic ladder from seconds to attoseconds. Nuclei move on femtosecond steps; electrons complete orbits in about 150 attoseconds.".
Meaning: Logarithmic timescale ladder from seconds to attoseconds
Must show (exact spelling, values, and units): "Timescale ladder: each step is 1000× faster"; "1 s — heartbeat"; "1 ms ($10^{-3}$ s) — camera flash"; "1 μs ($10^{-6}$ s) — sound crosses 0.3 mm"; "1 ns ($10^{-9}$ s) — light crosses 30 cm"; "1 ps ($10^{-12}$ s) — molecular rotation"; "1 fs ($10^{-15}$ s) — nuclei vibrate"; "1 as ($10^{-18}$ s) — electrons orbit"; "1000× gap"; "frozen nuclei,"; "moving electrons"; "light: 30 cm per ns"; "light: 0.3 nm per as"; "H orbit ≈ 150 as".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### attosecond_physics-fig2 �?`attosecond_physics-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The Corkum three-step model: the laser field lets an electron tunnel out, accelerates it away and back, and the recollision emits an XUV photon.".
Meaning: Three-step model: tunnel ionization, acceleration, recombination
Must show (exact spelling, values, and units): "Three-step model of high-harmonic generation"; "1 · Ionization"; "nucleus"; "e⁻ tunnels"; "E field"; "2 · Acceleration"; "born here"; "ion waits at origin"; "field"; "reverses"; "3 · Recombination"; "XUV photon"; "$E = I_p + K_{ret}$"; "burst every half-cycle"; "→ odd harmonics only".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### attosecond_physics-fig3 �?`attosecond_physics-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 A high-harmonic spectrum: rapid fall-off, flat plateau of odd harmonics, and the sharp cutoff at Ip + 3.17Up.".
Meaning: High-harmonic spectrum with plateau and cutoff
Must show (exact spelling, values, and units): "High-harmonic spectrum: plateau and cutoff"; "photon energy (harmonic order)"; "log intensity"; "1"; "5"; "15"; "25"; "cutoff ≈ 35"; "plateau (flat)"; "$E_{cut} = I_p + 3.17\,U_p$"; "raise I or λ →"; "cutoff moves right"; "perturbative"; "fall-off".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### attosecond_physics-fig4 �?`attosecond_physics-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 A long driver yields a burst every half-cycle; a few-cycle pulse plus a gate leaves a single isolated attosecond pulse.".
Meaning: Attosecond pulse train versus isolated pulse with gating
Must show (exact spelling, values, and units): "From pulse trains to isolated pulses"; "Many-cycle driver → pulse train"; "T/2 = 1.33 fs"; "one XUV burst per half-cycle"; "Few-cycle driver + gate → isolated pulse"; "gate open"; "field too weak:"; "no cutoff photons"; "gated off"; "(elliptical / plasma)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### attosecond_physics-fig5 �?`attosecond_physics-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Streaking maps release time onto electron energy for FROG-CRAB retrieval; RABBITT reads harmonic phases from sidebands oscillating at twice the laser frequency.".
Meaning: Streaking spectrogram and RABBITT sideband oscillation
Must show (exact spelling, values, and units): "Reading attosecond pulses: streaking and RABBITT"; "Streaking spectrogram (FROG-CRAB)"; "delay τ (fs)"; "energy"; "streaked electron energy"; "follows A(τ)"; "RABBITT sideband"; "signal"; "oscillates at 2ω"; "period T/2 = 1.33 fs"; "Two paths to one sideband"; "H(2q−1)"; "H(2q+1)"; "sideband 2q"; "+ ℏω (absorb IR)"; "− ℏω (emit IR)"; "paths interfere →"; "phase Δφ revealed".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### attosecond_physics-fig6 �?`attosecond_physics-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Ionization launches charge migration within hundreds of attoseconds; the 2023 Nobel Prize honored Agostini, Krausz, and L'Huillier for attosecond methods.".
Meaning: Charge migration in a molecule and Nobel timeline
Must show (exact spelling, values, and units): "Ultrafast payoff: charge migration and the Nobel Prize"; "Charge migration after ionization"; "C"; "N"; "hole"; "migrates in ~100s of as"; "nuclei frozen (fs motion)"; "electrons already moving"; "Road to Stockholm 2023"; "1987 HHG"; "plateau"; "1993"; "3-step model"; "2001 trains"; "+ isolated"; "2023 Nobel"; "Pierre Agostini — RABBITT pulse trains"; "Ferenc Krausz — isolated 650 as pulse"; "Anne L'Huillier — HHG foundations"; "What attosecond science films today"; "Photoemission"; "delays (~10s as)"; "Auger decay"; "in real time"; "Petahertz"; "currents in solids".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Auctions and Market Design · Anthocyan AI Lessons

File: `lessons/auction_and_market_design.html` · Subject: Economics · Static figures: 6

### auction_and_market_design-fig1 �?`auction_and_market_design-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Values 120, 90 and 60: the second-price rule gives the item to A at the runner-up value 90, leaving surplus 30 and revenue 90.".
Meaning: Values 120, 90 and 60 as bars; second-price payment line at 90 leaves the winner surplus 30
Must show (exact spelling, values, and units): "Second-price: highest value wins, pays the runner-up value"; "values 120, 90, 60; truthful bids equal values here"; "A: 120"; "winner"; "B: 90"; "runner-up"; "C: 60"; "third"; "pays 90"; "winner surplus = 120 - 90 = 30; seller revenue = 90".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auction_and_market_design-fig2 �?`auction_and_market_design-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 First-price bid functions $b(v)=(n-1)v/n$ for $n=2,3,5$ against the truthful line: each extra rival pulls the bid closer to value, with the worked point $v=80$, $n=4$ bidding $60$.".
Meaning: Bid functions b equal v over 2, 2v over 3, 4v over 5 below the truthful line b equals v, with a point at value 80 bid 60
Must show (exact spelling, values, and units): "More rivals, less shading"; "horizontal: value v from 0 to 100; vertical: first-price bid b(v)"; "b = v"; "n=2: b = v/2"; "n=3: b = 2v/3"; "n=5: b = 4v/5"; "v=80, n=4: bid 60"; "truthful bidding (dashed) is never optimal here: shade by fraction 1/n"; "value 0"; "value 100".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auction_and_market_design-fig3 �?`auction_and_market_design-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Case analysis at value 100: truthful bidding beats the rival maximum 70 for surplus 30, an underbid forgoes it, and an overbid that beats 110 buys a surplus of minus 10.".
Meaning: With value 100: truthful bid against rival max 70 pays 70 surplus 30; underbid 60 loses; overbid 130 against rival 110 pays 110 surplus minus 10
Must show (exact spelling, values, and units): "Why deviations cannot help (value = 100)"; "payment is always the best rival bid m; your bid only gates win or lose"; "surplus +30"; "bid 100, m=70: win, pay 70"; "surplus 0"; "bid 60, m=70: lose"; "surplus -10"; "bid 130, m=110: win, pay 110"; "truth wins exactly when m &lt; v: down-bids forgo +30, up-bids buy -10".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auction_and_market_design-fig4 �?`auction_and_market_design-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Expected revenue is 50 under all four formats at $n=3$ on $[0,100]$, reached by shading the expected top value 75 in first-price and by collecting the expected runner-up value in second-price.".
Meaning: Expected revenue bars all equal 50 for English, Dutch, first-price and second-price at n equals 3, with expected top value 75 dashed
Must show (exact spelling, values, and units): "Four formats, one expected revenue (n = 3)"; "values uniform on [0,100]: E[top value] = 75, E[revenue] = 50"; "50"; "English"; "Dutch"; "first-price"; "second-price"; "E[top]=75"; "first-price route: (2/3) x 75 = 50; second-price route: E[second value] = 50".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auction_and_market_design-fig5 �?`auction_and_market_design-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Signals 90, 110 and 130 around the true common value 100: the winning signal overshoots by 30, so naive bidding loses 30 first-price or 10 second-price.".
Meaning: Signal estimates 90, 110, 130 against true common value 100; naive second-price pays 110 and loses 10
Must show (exact spelling, values, and units): "The winner's estimate is the most optimistic"; "one true value 100; three signals 90, 110, 130"; "90"; "signal A"; "110"; "signal B"; "130"; "signal C wins"; "true value V = 100"; "naive second-price pays 110 &gt; 100: loss 10; naive first-price pays 130: loss 30";.
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auction_and_market_design-fig6 �?`auction_and_market_design-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Separate top bids of 90 and 90 sum to 180, below the synergistic package bid of 200, so a combinatorial auction awards both lots to the package bidder.".
Meaning: Separate winning bids 90 and 90 sum to 180, below a synergistic package bid of 200
Must show (exact spelling, values, and units): "Complements: the bundle beats the pieces"; "bidder Y tops each lot at 90; bidder X values the package at 200"; "90"; "Y: lot 1"; "Y: lot 2"; "200"; "X: package"; "separate sum 90 + 90 = 180 &lt; package 200: award both lots to X".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Audience and Community Theatre · Anthocyan AI Lessons

File: `lessons/audience_community_theatre.html` · Subject: Theatre &amp; Performing Arts · Static figures: 6

### audience_community_theatre-fig1 �?`audience_community_theatre-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Bars show the four segments inside a potential audience of 1,536: regulars 410, occasional 620, lapsed 320 and never-yet 186. The untapped audience is the last two groups combined, 506 people.".
Meaning: Horizontal bars show regulars 410, occasional 620, lapsed 320 and never-yet 186, summing to a potential audience of 1536
Must show (exact spelling, values, and units): "Four segments inside one potential audience"; "catchment 48,000 at 3.2% participation gives 1,536 potential attenders"; "Regulars"; "410 (27%)"; "Occasional"; "620 (40%)"; "Lapsed"; "320 (21%)"; "Never-yet"; "186 (12%)"; "Potential audience 1,536 = 410 + 620 + 320 + 186 · untapped = 320 + 186 = 506".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audience_community_theatre-fig2 �?`audience_community_theatre-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Tickets needed to cover £6,300 of fixed costs at three average yields, against a six-night season capacity of 1,080 seats. Concessions widen access and, honestly counted, raise the number of tickets the run must sell.".
Meaning: Bars show break-even tickets 573 at yield 14 pounds, 637 at 12.90 pounds and 788 at 11 pounds, against season capacity 1080
Must show (exact spelling, values, and units): "Lower yield means more tickets to break even"; "fixed costs £6,300 · variable cost £3.00 per ticket · six performances"; "573 at £14.00"; "full price only"; "637 at £12.90"; "with concessions"; "788 at £11.00"; "deep concessions"; "Season capacity 1,080 (6 x 180)"; "Tickets needed to cover £6,300 fixed at £3.00 variable cost per ticket".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audience_community_theatre-fig3 �?`audience_community_theatre-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Expected tickets per production in a 180-seat hall: two familiar anchors at 68% occupancy, two new pieces at 41%. The anchors sell 1,958 of the 2,770 expected tickets and fund the risk.".
Meaning: Bars show expected tickets 979, 979, 443 and 369 for four productions, totalling 2770 of 4860 seats
Must show (exact spelling, values, and units): "Familiar anchors carry the season; new work needs them"; "expected tickets per production at 180 seats a night"; "979"; "Anchor A · 8 perfs"; "Anchor B · 8 perfs"; "443"; "New piece · 6 perfs"; "369"; "Local piece · 5 perfs"; "Expected tickets 2,770 of 4,860 (57%) · anchors at 68% occupancy, new work at 41%".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audience_community_theatre-fig4 �?`audience_community_theatre-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The worked funnel: 25,000 impressions, 1,000 visits (4.0%), 180 bookings (18% of visits, 0.72% overall) from a £540 spend, which is £3.00 per booking.".
Meaning: Funnel blocks show 25000 impressions, 1000 visits at 4 percent and 180 bookings at 18 percent of visits, cost 3 pounds per booking
Must show (exact spelling, values, and units): "One campaign as a funnel: reach, visits, bookings"; "£540 of social posts and leaflets in the worked season"; "Impressions 25,000"; "25,000 people reached"; "Visits 1,000"; "1,000 visited · 4.0% of impressions"; "Bookings 180"; "180 booked · 18% of visits · 0.72% overall"; "Block widths use a square-root scale so bookings stay visible; labels give true counts · £540 spend · £3.00 per booking".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audience_community_theatre-fig5 �?`audience_community_theatre-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Who came back: 82 of 240 first-timers (34%) within the season, and 291 of 410 regulars (71%) the following season. Closing half the gap is worth more than any single advert.".
Meaning: Bars show 240 first-timers of whom 82 returned at 34 percent, and 410 regulars of whom 291 returned at 71 percent
Must show (exact spelling, values, and units): "Regulars return; first-timers need a second invitation"; "who came back, counted head by head"; "240"; "first-timers"; "82 · 34%"; "returned"; "410"; "regulars"; "291 · 71%"; "Return within the season (first-timers) and next season (regulars) · the 34% is the opportunity".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audience_community_theatre-fig6 �?`audience_community_theatre-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Progress to target for next season: first-timer return 89% (34% of 38%), felt welcome 97% (91% of 94%), accessible performances 83% (15 of 18). Each bar already has an owner and a counting method.".
Meaning: Bars show progress to target 89 percent for first-timer return, 97 percent for welcome and 83 percent for accessible performances
Must show (exact spelling, values, and units): "Next season, measured as distance travelled"; "three targets with owners, budgets and counting methods agreed in advance"; "target"; "First-timer return"; "89% (34% of 38%)"; "Felt welcome"; "97%"; "(91% of 94%)"; "Accessible shows"; "83% (15 of 18)"; "Progress to target = current / target · distance travelled, not just scores".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Reverb, Delay and Modulation Effects · Anthocyan AI Lessons

File: `lessons/audio_effects_reverb_delay.html` · Subject: Music Production &amp; Sound Engineering · Static figures: 6

### audio_effects_reverb_delay-fig1 �?`audio_effects_reverb_delay-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 An impulse response timeline: the direct spike at 10 ms, sparse early reflections, then the dense diffuse tail. Timing alone separates the three layers.".
Meaning: Impulse response timeline with direct spike, early reflections and diffuse tail
Must show (exact spelling, values, and units): "One click becomes a whole room fingerprint"; "impulse response: direct, early reflections, diffuse tail"; "direct 10 ms"; "early reflections"; "diffuse tail"; "0 ms"; "80 ms"; "200 ms"; "time after the dry hit".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audio_effects_reverb_delay-fig2 �?`audio_effects_reverb_delay-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Eighth-note echoes at 120 BPM every 250 ms, fading with feedback. Tempo-locked repeats reinforce the beat grid.".
Meaning: Eighth note echoes every 250 milliseconds fading with feedback
Must show (exact spelling, values, and units): "Tempo-locked echoes land on the grid"; "120 BPM: eighth-note repeats every 250 ms, fading with feedback"; "beat"; "dry"; "0"; "echo 1"; "250"; "500"; "750"; "1000"; "milliseconds at 120 BPM (eighth = 250 ms)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audio_effects_reverb_delay-fig3 �?`audio_effects_reverb_delay-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Sabine RT60 for three spaces: a small booth, a studio and a large hall. Volume over absorption sets the tail length.".
Meaning: Bars for RT60 of booth, studio and hall from Sabine formula
Must show (exact spelling, values, and units): "Bigger room, longer tail"; "RT60 = 0.161 x V / A: booth 12/12, studio 240/60, hall 6000/600"; "0.16 s"; "booth"; "0.64 s"; "studio"; "1.61 s"; "hall"; "Sabine RT60 for booth, studio and hall spaces".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audio_effects_reverb_delay-fig4 �?`audio_effects_reverb_delay-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Echo train at feedback 0.65: repeat gains fall by about 3.7 dB each pass. The eighth repeat is already near -30 dB.".
Meaning: Bars showing repeat gains falling at feedback 0.65
Must show (exact spelling, values, and units): "Each repeat pays the same tax"; "feedback 0.65: repeat gains 1, 0.65, 0.42, falling about 3.7 dB per pass"; "dry"; "1"; "2"; "3"; "4"; "0.18"; "5"; "6"; "7"; "8"; "0.03"; "repeat number: gains g^n at feedback 0.65".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audio_effects_reverb_delay-fig5 �?`audio_effects_reverb_delay-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Comb response of dry plus a 2 ms copy: peaks every 500 Hz, first notch at 250 Hz. Sweeping the delay sweeps every notch.".
Meaning: Comb response with notches at 250 and 750 hertz
Must show (exact spelling, values, and units): "A short copy carves a comb"; "dry plus 2 ms copy: peaks every 500 Hz, first notch at 250 Hz"; "notch 250 Hz"; "notch 750 Hz"; "500 Hz peak"; "0"; "250"; "500"; "750"; "1000"; "frequency (Hz): spacing 500 Hz for a 2 ms copy".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audio_effects_reverb_delay-fig6 �?`audio_effects_reverb_delay-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Send routing: many sources share one reverb return, while the dry paths stay untouched. One fader controls the shared room.".
Meaning: Send routing diagram with sources feeding one reverb into the mix
Must show (exact spelling, values, and units): "Many sources, one shared room"; "sends feed one return; dry tracks stay untouched"; "Vocal"; "Guitar"; "Pad"; "REVERB"; "EQ + pre-delay + damping"; "wet"; "MIX OUT"; "dry paths untouched".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Audiovisual Translation and Subtitling · Anthocyan AI Lessons

File: `lessons/audiovisual_translation_subtitling.html` · Subject: Translation, Interpreting &amp; Localization · Static figures: 6

### audiovisual_translation_subtitling-fig1 �?`audiovisual_translation_subtitling-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Four lanes show the same foreign dialogue reaching the viewer four ways: dubbing replaces the voice, subtitling adds translated text, voice-over layers translation over a faint original, and SDH captions add same-language text plus sounds and speakers.".
Meaning: Four AVT modes as lanes: dubbing replaces the voice, subtitling adds text, voice-over keeps the original faintly audible, SDH adds sound and speaker labels in the same language
Must show (exact spelling, values, and units): "Four modes, one decision: what reaches the viewer?"; "same foreign dialogue on screen - four different contracts with the audience"; "Dubbing"; "translated voice replaces the actor voice"; "watch the lips"; "Subtitling"; "translated text at the foot of the picture"; "read while watching"; "Voice-over"; "translated voice over the faint original"; "original still audible"; "SDH captions"; "same-language text plus sounds and speakers"; "for deaf viewers"; "choice depends on audience, rights, budget and house rules - not on taste alone"; "audio description (Chapter 5) is a fifth service: a spoken track describing the picture".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audiovisual_translation_subtitling-fig2 �?`audiovisual_translation_subtitling-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A subtitle event from 12.400 to 15.100 lasts 2.7 seconds on a 0-to-6-second ruler. Its 60 characters read at 22.2 CPS, over the 20 CPS adult cap shown in the bar, so the text must shrink or the out-time must move.".
Meaning: Timeline ruler 0 to 6 seconds with a subtitle event from 12.400 to 15.100 lasting 2.7 seconds, two lines of text, and a reading-speed bar showing 22.2 CPS against a 20 CPS adult limit
Must show (exact spelling, values, and units): "Spotting: one subtitle event on the timeline"; "event runs 2.7 seconds, from the first spoken word to the last"; "0.0"; "0.5"; "1.0"; "1.5"; "2.0"; "2.5"; "3.0"; "3.5"; "4.0"; "4.5"; "5.0"; "5.5"; "6.0"; "subtitle on screen: 2.7 s"; "before"; "after"; "in-time 12.400"; "out-time 15.100"; "The ferry leaves at dawn, so pack your bags"; "tonight, please."; "22.2 CPS needs the full 60 chars"; "adult limit 20 CPS allows 54 chars"; "fix: shorten the text or extend the out-time - never squeeze the reading time"; "house styles set the CPS cap; about 42 characters fit on one line".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audiovisual_translation_subtitling-fig3 �?`audiovisual_translation_subtitling-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Bars compare a 77-character spoken line (24.1 CPS in 3.2 seconds), the 54-character budget at 17 CPS, and the kept 48-character subtitle at 15.0 CPS, showing a 37.7% cut that preserves who, what and the warning.".
Meaning: Condensation bars: spoken line 77 characters at 24.1 CPS, reading-speed budget 54 characters in 3.2 seconds, kept subtitle 48 characters at 15 CPS
Must show (exact spelling, values, and units): "Condensation: keep the meaning, cut the words"; "spoken line 77 chars in 3.2 s - the viewer cannot read at speaking speed"; "spoken"; "77 chars, 24.1 CPS"; "budget"; "54 chars at 17 CPS"; "kept"; "48 chars, 15.0 CPS"; "dropped: hesitation and padding - kept: who, what and the warning"; "cut is 37.7% of the spoken line, and the subtitle now reads comfortably"; "condensation is editing, not careless translation: every cut must earn its place".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audiovisual_translation_subtitling-fig4 �?`audiovisual_translation_subtitling-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Aligned bars compare a 2.40-second original (pauses at 0.80 and 1.60) with a 2.64-second dubbed take whose first pause lands at 0.95 - a 0.15-second drift inside a 0.24-second (10%) total error.".
Meaning: Dubbing synchrony timelines: original line 2.40 seconds with pauses at 0.80 and 1.60, dubbed take 2.64 seconds drifting 0.15 seconds late at the first pause, total error 0.24 seconds or 10 percent
Must show (exact spelling, values, and units): "Dubbing synchrony: three clocks must agree"; "isochrony (same length), kinetic (same pauses), phonetic (same mouth shapes)"; "ORIGINAL 2.40 s"; "pause 0.80"; "pause 1.60"; "DUBBED TAKE 2.64 s"; "pause 0.95"; "pause 1.75"; "first pause lands 0.15 s late - the mouth has stopped but the voice continues"; "total length error 0.24 s = 10% - re-record with a tighter script or a slower ac"; "close-ups demand tighter bands than wide shots do"; "round the vowels that open wide on screen; hide hisses in pauses".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audiovisual_translation_subtitling-fig5 �?`audiovisual_translation_subtitling-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Dialogue ends at 14.2 seconds and resumes at 18.6, leaving a 4.4-second gap. A 3.73-second audio description fits inside it with 0.67 seconds spare; below, an SDH caption labels the door slam and names Mara.".
Meaning: Audio description timeline: dialogue from 10.0 to 14.2 seconds, description fits in the 4.4 second gap before dialogue resumes at 18.6, taking 3.73 seconds and leaving 0.67 seconds spare; below, an SDH caption labels a door slam and names the speaker
Must show (exact spelling, values, and units): "Access services share the same timeline"; "description speaks in the gaps; captions carry words plus sounds"; "DIALOGUE"; "10.0 - 14.2 s"; "18.6 s -"; "GAP 4.4 s"; "silent picture: describe here"; "AUDIO DESC."; "AD 3.73 s"; "spare 0.67 s"; "SDH caption example, same language:"; "[door slams] MARA: He never came back."; "AD rule: fit inside the gap, never talk over needed dialogue"; "both services are timed to the picture, frame by frame".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audiovisual_translation_subtitling-fig6 �?`audiovisual_translation_subtitling-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Five pipeline stages - transcribe, translate, spot, adapt, QC gate - precede delivery. The QC panel counts 67 errors in 1380 subtitles (4.9%), of which 41 reading-speed breaches (3.0%) drive 61.2% of the total.".
Meaning: Delivery pipeline with five stages transcription, translation, spotting, adaptation and QC gate, ending in delivery; below, quality counts for a 96 minute film with 1380 subtitles and 67 errors, an error rate of 4.9 percent
Must show (exact spelling, values, and units): "From picture lock to delivery: five stages, one QC gate"; "each stage has a named owner and a checkable output"; "1 Transcribe"; "words on paper"; "2 Translate"; "meaning first"; "3 Spot"; "in and out times"; "4 Adapt"; "fit the slot"; "5 QC gate"; "pass or fix"; "deliver files"; "QC counts on a 96-minute film: 1380 subtitles, 67 errors = 4.9%"; "CPS breaches 41 (3.0%) - fixing them cuts errors by 61.2%"; "fix the biggest class first, then re-run the whole file, not just the fixes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aurora and the Magnetosphere · Anthocyan AI Lessons

File: `lessons/aurora_magnetosphere.html` · Subject: Earth Science · Static figures: 6

### aurora_magnetosphere-fig1 �?`aurora_magnetosphere-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "(no caption)".
Meaning: Parker spiral solar wind magnetic field with Earth at one astronomical unit
Must show (exact spelling, values, and units): "Sun"; "Earth at 1 AU"; "Solar rotation winds frozen-in field into a spiral (about 45 degrees at Earth for 400 km/s wind".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aurora_magnetosphere-fig2 �?`aurora_magnetosphere-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "(no caption)".
Meaning: Magnetosphere anatomy with magnetopause bow shock and tail
Must show (exact spelling, values, and units): "Earth"; "Magnetopause"; "Bow shock"; "Tail lobes + plasma sheet"; "Dayside cavity squeezed by wind; long tail downstream. Sheath plasma flows around.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aurora_magnetosphere-fig3 �?`aurora_magnetosphere-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "(no caption)".
Meaning: Magnetospheric current systems Chapman Ferraro tail Birkeland electrojet
Must show (exact spelling, values, and units): "Chapman-Ferraro"; "Tail current sheet"; "Birkeland"; "Ionosphere electrojet ring near 105 km".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aurora_magnetosphere-fig4 �?`aurora_magnetosphere-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "(no caption)".
Meaning: Substorm cycle growth onset recovery panels
Must show (exact spelling, values, and units): "Growth: lobes load"; "Onset: breakup"; "Recovery: relax"; "About an hour: loading, explosive release near Earth, then relaxation toward dipole.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aurora_magnetosphere-fig5 �?`aurora_magnetosphere-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "(no caption)".
Meaning: Auroral emission altitude layers and spectral bars
Must show (exact spelling, values, and units): "Earth atmosphere (not to scale)"; "N2+ purple lower border, 90-100 km"; "O green 557.7 nm peak near 110 km"; "O red 630 nm tops above 200 km"; "557.7"; "630"; "391.4".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aurora_magnetosphere-fig6 �?`aurora_magnetosphere-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "(no caption)".
Meaning: Geomagnetic storm impacts and G scale
Must show (exact spelling, values, and units): "Storm"; "Power grids: GICs"; "Satellites: drag, charging"; "GPS: scintillation"; "Radio: HF absorption"; "G1 (Kp 5)"; "G2 (Kp 6)"; "G3 (Kp 7)"; "G4 (Kp 8)"; "G5 (Kp 9)"; "Kp 5 to 9 maps to G1 to G5. Severity grows with coupling and dB/dt.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Autoimmunity · Anthocyan AI Lessons

File: `lessons/autoimmunity_mechanisms.html` · Subject: Biology · Static figures: 6

### autoimmunity_mechanisms-fig1 �?`autoimmunity_mechanisms-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A model thymic day: 80,000,000 thymocytes narrow to 1,600,000 (2%) after positive selection, then 1,120,000 exported after 30% are deleted for strong self-binding. Central tolerance is severe but leaky at the margins.".
Meaning: Funnel showing 80 million thymocytes, 1.6 million passing positive selection at 2 percent, and 1.12 million exported after negative selection deletes 30 percent
Must show (exact spelling, values, and units): "Thymic selection is a strict funnel"; "one model day in a young adult thymus · band widths schematic, numbers exact"; "CD4+CD8+ thymocytes enter: 80,000,000"; "receptors freshly rearranged, mostly useless"; "Pass positive selection (2%): 1,600,000"; "weak self-MHC binding rescues the cell"; "Exported naive T cells: 1,120,000"; "30% strongly self-reactive clones deleted"; "Death by neglect removes 78,400,000 cells that bind no MHC usefully."; "AIRE shows tissue antigens in the medulla so tissue-reactive clones meet their fate early."; "Even after screening, low-affinity self-reactive clones reach the periphery.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autoimmunity_mechanisms-fig2 �?`autoimmunity_mechanisms-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A model mimicry pair: 8 of 9 residues match (88.9% identity), so one TCR binds the pathogen peptide (Kd 5 µM) and the self peptide 10-fold more weakly (Kd 50 µM). Infection provides the inflammatory multiplier.".
Meaning: Diagram of a 9 residue pathogen peptide matching a self peptide at 8 of 9 positions, bound by one T cell receptor with Kd 5 micromolar for pathogen and 50 micromolar for self
Must show (exact spelling, values, and units): "One receptor, two peptides: molecular mimicry"; "model 9-mers differing at 1 of 9 positions · same TCR, two ligands"; "Pathogen peptide"; "A"; "B"; "C"; "D*"; "E"; "F"; "G"; "H"; "I"; "Self peptide"; "d"; "one TCR"; "binds both"; "Pathogen: Kd 5 µM (strong) · Self: Kd 50 µM (10-fold weaker)"; "Weak self-recognition turns dangerous when self antigen is abundant"; "and infection supplies costimulation and cytokines."; "Real pairs include Campylobacter–GM1 and EBV EBNA1–GlialCAM cross-reactivity.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autoimmunity_mechanisms-fig3 �?`autoimmunity_mechanisms-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 HLA-B27 carriage: about 85% in ankylosing spondylitis versus 8% in European-ancestry controls (odds ratio near 65). Strong genetic risk still requires environmental and repertoire events to declare disease.".
Meaning: Bars showing HLA-B27 positive frequency 85 percent in ankylosing spondylitis patients versus 8 percent in controls, odds ratio about 65
Must show (exact spelling, values, and units): "HLA-B27 is strikingly enriched in ankylosing spondylitis"; "European-ancestry cohorts · percent carrying HLA-B27"; "0%"; "25%"; "50%"; "75%"; "85%"; "AS patients"; "8%"; "controls"; "Odds ratio ≈ 65: B27 carriage massively raises AS odds, yet most carriers never develop disease.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autoimmunity_mechanisms-fig4 �?`autoimmunity_mechanisms-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Type II (antibody fixed to tissue), type III (soluble complexes in vessels), and type IV (T-cell mediated) injury, with the diseases that exemplify each route.".
Meaning: Three columns diagramming type II antibody binding to cells, type III immune complex deposition in vessels, and type IV T cell mediated damage with example diseases
Must show (exact spelling, values, and units): "Three routes from autoimmunity to tissue damage"; "Type II · antibody"; "binds cell or matrix antigen"; "complement + Fc attack"; "Goodpasture · myasthenia"; "Graves (stimulatory)"; "Type III · complexes"; "soluble complexes deposit"; "C3a/C5a recruit neutrophils"; "lupus nephritis"; "serum sickness"; "Type IV · T cells"; "cytotoxic + cytokine damage"; "TNF · IFN-gamma · IL-17"; "type 1 diabetes · MS"; "celiac disease"; "Amplifiers in every route: complement fragments, Fc receptors, cytokines, and epitope spreading."; "Many diseases mix routes — lupus combines complexes, antibodies, and T cells.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autoimmunity_mechanisms-fig5 �?`autoimmunity_mechanisms-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 One ANA-like test (95% sensitive, 90% specific) gives a positive predictive value of 0.9% at 0.1% prevalence but 51% at 10% prevalence. Pre-test probability, not just the assay, determines what a positive means.".
Meaning: Bars showing the same ANA-like test with 95 percent sensitivity and 90 percent specificity giving predictive value 0.9 percent at 0.1 percent prevalence and 51 percent at 10 percent prevalence
Must show (exact spelling, values, and units): "Same test, different prior: PPV swings from 1% to 51%"; "ANA-like test, sensitivity 95% · specificity 90%"; "0%"; "15%"; "30%"; "45%"; "PPV 0.9%"; "prevalence 0.1%"; "screening everyone"; "PPV 51%"; "prevalence 10%"; "rheumatology clinic"; "Test first in people whose story already suggests disease.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autoimmunity_mechanisms-fig6 �?`autoimmunity_mechanisms-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Treatment logic climbs from broad suppression to pathway-targeted biologics, with tolerance-restoring therapy as the goal. Teplizumab delayed stage 3 diabetes by a median of 24.0 months (48.4 versus 24.4).".
Meaning: Ladder with three steps from broad suppression with steroids and methotrexate, to targeted biologics and JAK inhibitors, to tolerance-directed therapies still investigational
Must show (exact spelling, values, and units): "From blanket suppression toward restored tolerance"; "1 · Suppress broadly"; "steroids · methotrexate"; "fast relief, broad toxicity"; "2 · Target pathways"; "anti-TNF · rituximab · JAKi"; "abatacept · belimumab"; "3 · Restore tolerance"; "teplizumab proof of concept"; "antigen-specific · Treg"; "Teplizumab: median 48.4 vs 24.4 months"; "Delay = 24.0 months in stage 2 T1D"; "Each step up trades breadth for precision; step 3 remains largely investigational.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Automotive Design and Body Engineering · Anthocyan AI Lessons

File: `lessons/automotive_design_body_engineering.html` · Subject: Automotive Technology &amp; Vehicle Engineering · Static figures: 6

### automotive_design_body_engineering-fig1 �?`automotive_design_body_engineering-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Side view of a monocoque: a stiff safety cell in the middle, folding crumple zones at both ends, and continuous rails carrying loads along the sill line.".
Meaning: Side view of a monocoque body: front crumple zone, stiff safety cell and rear crumple zone, with load-path arrows along the rails
Must show (exact spelling, values, and units): "One shell, three jobs: fold, protect, fold"; "front crumple zone · safety cell · rear crumple zone"; "Folds first"; "front crumple zone"; "Safety cell: pillars, roof, sills"; "stays intact"; "Folds second"; "rear crumple zone"; "Red arrows: crash and chassis loads travel along continuous rails and sills, never across open door apertures."; "A stiff cell plus soft, folding ends is the monocoque bargain: protect people, t".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_design_body_engineering-fig2 �?`automotive_design_body_engineering-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Hood mass for the same 1.15 m2 panel: 6.77 kg in 0.75 mm steel against 3.42 kg in 1.10 mm aluminium, a saving of about 3.4 kg.".
Meaning: Bar chart comparing a steel hood at 6.77 kilograms and an aluminium hood at 3.42 kilograms for the same 1.15 square metre panel
Must show (exact spelling, values, and units): "Same hood, two materials: mass halves"; "panel area 1.15 m2 · steel 0.75 mm · aluminium 1.10 mm"; "6.77 kg"; "steel hood"; "0.75 mm"; "3.42 kg"; "aluminium hood"; "1.10 mm"; "Saving 3.35 kg on one panel — before counting lighter hinges, stays and crash repairs.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_design_body_engineering-fig3 �?`automotive_design_body_engineering-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Mean deceleration from 56 km/h against crush distance: 0.40 m gives 30.8 g, 0.65 m gives 19.0 g and 0.90 m gives 13.7 g, against a 20 g design guide.".
Meaning: Bar chart of mean deceleration at 56 kilometres per hour for crush distances 0.40, 0.65 and 0.90 metres: 30.8, 19.0 and 13.7 g
Must show (exact spelling, values, and units): "Crush distance buys gentler crashes"; "mean deceleration at 56 km/h · dashed line: 20 g design guide"; "30.8 g"; "0.40 m crush"; "short nose"; "19.0 g"; "0.65 m crush"; "typical sedan"; "13.7 g"; "0.90 m crush"; "long nose"; "20 g guide"; "Same speed, same car: double the crush distance and roughly half the mean deceleration.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_design_body_engineering-fig4 �?`automotive_design_body_engineering-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Drag area CdA by body shape: sports coupe 0.46 m2, sedan 0.61 m2, hatchback 0.80 m2 and SUV 1.07 m2 — shape and size multiply.".
Meaning: Bar chart of drag area CdA for four body shapes: sports coupe 0.46, sedan 0.61, hatchback 0.80 and SUV 1.07 square metres
Must show (exact spelling, values, and units): "Drag area: shape times size"; "CdA in m2 · lower is better · same air density 1.225 kg/m3"; "0.46"; "sports coupe"; "Cd 0.24 x A 1.9"; "0.61"; "sedan"; "Cd 0.28 x A 2.18"; "0.80"; "hatchback"; "Cd 0.32 x A 2.5"; "1.07"; "SUV"; "Cd 0.37 x A 2.9"; "Drag force follows CdA, so a blunt large body pays at every speed — and pays with the square of speed.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_design_body_engineering-fig5 �?`automotive_design_body_engineering-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 A 4.0 mm door gap with flush surfaces on the left; on the right, the 1.20 mm worst-case tolerance sum against the realistic 0.71 mm RSS stack.".
Meaning: Diagram of a door gap target of 4 millimetres with flush panels, beside bars comparing worst-case stack 1.2 millimetres and RSS stack 0.71 millimetres
Must show (exact spelling, values, and units): "Gaps you can measure, seals you can trust"; "left: closure fit · right: tolerance stacks"; "front wing"; "door"; "gap 4.0 mm"; "flush: no step"; "at the seal line"; "1.20 mm"; "worst-case"; "sum all"; "0.71 mm"; "RSS stack"; "root sum square"; "RSS assumes independent errors, so the realistic stack beats the pessimistic sum".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_design_body_engineering-fig6 �?`automotive_design_body_engineering-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Two panels spot-welded along a flange at 45 mm pitch, above the production chain from pressing through welding, e-coat and paint to cavity wax.".
Meaning: Flange diagram with spot weld nuggets spaced at 45 millimetre pitch, above a process chain from pressing to cavity wax
Must show (exact spelling, values, and units): "Thousands of welds hold the shell together"; "top: spot-welded flange · bottom: body-shop to paint-shop chain"; "outer panel"; "inner panel"; "pitch 45 mm"; "Press"; "Weld / bond"; "E-coat"; "Paint"; "Cavity wax"; "E-coat primer covers every surface including hidden faces; cavity wax then guard"; "Repairs cut at designed sections and re-weld on a jig, because a bent cell never folds twice the same way.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Automotive Electrical and Electronic Systems · Anthocyan AI Lessons

File: `lessons/automotive_electrical_systems.html` · Subject: Automotive Technology &amp; Vehicle Engineering · Static figures: 6

### automotive_electrical_systems-fig1 �?`automotive_electrical_systems-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 At 3000 rpm the alternator can supply 70 A. Loads take 45 A, leaving 25 A to charge the 60 Ah battery, so charge state climbs by 8.3 percent in 12 minutes.".
Meaning: Charge balance at 3000 rpm: alternator 70 amperes, load 45 amperes, battery charge 25 amperes
Must show (exact spelling, values, and units): "Alternator output splits between loads and battery"; "engine at 3000 rpm; every surplus ampere recharges the battery"; "70 A"; "alternator"; "45 A"; "vehicle loads"; "25 A"; "into battery"; "70 - 45 = 25 A charging; bus held near 14.2 V by the regulator".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_electrical_systems-fig2 �?`automotive_electrical_systems-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Cranking at 190 A, battery internals drop 1.52 V and cables drop 2.47 V, leaving 8.6 V at the motor. A healthy system keeps every drop small so cranking stays fast.".
Meaning: Stacked voltage bar for cranking: battery internal drop, cable drop, and motor voltage sum to 12.6 volts
Must show (exact spelling, values, and units): "Where the 12.6 volts go during cranking"; "cranking current 190 A; drops grow with current and resistance"; "1.52 V"; "2.47 V"; "motor 8.6 V"; "battery internal"; "cables and connections"; "1.52 + 2.47 + 8.6 = 12.6 V; motor power about 1636 W".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_electrical_systems-fig3 �?`automotive_electrical_systems-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Stored coil energy grows with current squared. At 6.5 A the 5.5 mH coil holds 116 mJ, and about 52 mJ reaches the spark after losses. Longer dwell charges harder but wastes heat.".
Meaning: Coil stored energy in millijoules versus primary current for a 5.5 millihenry coil, peak at 6.5 amperes
Must show (exact spelling, values, and units): "Coil energy grows with current squared"; "primary inductance 5.5 mH; energy = 0.5 x L x I x I"; "44 mJ"; "4 A"; "69 mJ"; "5 A"; "99 mJ"; "6 A"; "116 mJ"; "6.5 A"; "176 mJ"; "8 A"; "design point 6.5 A stores 116 mJ; doubling current quadruples energy".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_electrical_systems-fig4 �?`automotive_electrical_systems-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Sensors report pressures and temperatures, the ECU computes an injector pulse of 3.6 ms, and the actuator meters fuel. At 6000 rpm the cycle lasts 20 ms, so duty is 18 percent and each pulse moves 14.4 cubic millimetres.".
Meaning: Control loop diagram: engine sensors feed the ECU, which pulses injectors, with oxygen feedback returning
Must show (exact spelling, values, and units): "Sense, compute, actuate, then sense again"; "closed-loop fuel control around the correction needs"; "engine sensors"; "MAP, temps, speeds"; "ECU"; "maps plus feedback"; "injectors"; "pulse 3.6 ms each"; "oxygen sensor feedback trims the next pulse"; "at 6000 rpm: cycle 20 ms, duty 18%, flow 240 cm3/min".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_electrical_systems-fig5 �?`automotive_electrical_systems-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 A 12.0 V rail loses 0.32 V in the lamp wiring at 9.17 A, plus small drops at battery, fuse and switch. The lamp still receives about 11.33 V, and a 15 A fuse guards the branch.".
Meaning: Voltage budget bar from 12 volts rail through battery, wire, fuse and switch drops to the lamp
Must show (exact spelling, values, and units): "Every millivolt of drop is budgeted"; "two 55 W lamps draw 9.17 A through a 0.035 ohm loop"; "battery 0.20 V"; "wire 0.32 V"; "fuse"; "switch"; "lamp 11.33 V"; "target: wiring drop under 0.5 V so lamps stay bright and motors stay strong"; "fuse rating at least 1.25 x 9.17 A = 11.5 A, so choose 15 A".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_electrical_systems-fig6 �?`automotive_electrical_systems-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 CAN rests with both lines at 2.5 V and zero difference. A dominant bit drives CANH to 3.5 V and CANL to 1.5 V, a 2.0 V difference receivers read reliably. Two 120 ohm terminators measure 60 ohm between the lines with power off.".
Meaning: CAN bus line levels: recessive at 2.5 volts each, dominant CANH 3.5 volts CANL 1.5 volts, terminators measure 60 ohms
Must show (exact spelling, values, and units): "CAN speaks in the difference between two wires"; "one wire alone tells you little; the difference carries the bit"; "2.5 V"; "CANH 3.5 V dominant"; "CANL 1.5 V dominant"; "recessive: both at 2.5 V, difference 0 V; dominant: difference 2.0 V"; "120 ohm terminator".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.
