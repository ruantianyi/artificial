# AI figure prompts — batch 1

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

## Lesson: AC Circuits and Impedance · Anthocyan AI Lessons

File: `lessons/ac_circuits_impedance.html` · Subject: Physics · Static figures: 8

### ac_circuits_impedance-fig1 → `ac_circuits_impedance-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A sine wave with peak and RMS levels marked beside its rotating phasor.".
Meaning: A sine wave with peak and RMS levels marked beside its rotating phasor.
Must show (exact spelling, values, and units): "AC sine and phasor diagram"; "Vmax = 170 V, Vrms = 120 V"; "phasor spins"; "projection = sine"; "60 Hz: period 16.7 ms"; "RMS heats like DC".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ac_circuits_impedance-fig2 → `ac_circuits_impedance-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Voltage and current sine waves perfectly aligned with twin phasors.".
Meaning: Voltage and current sine waves perfectly aligned with twin phasors.
Must show (exact spelling, values, and units): "Resistor in-phase diagram"; "peaks line up: zero phase shift"; "voltage 120 V"; "current 2.0 A"; "twin phasors"; "P = V I = 240 W".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ac_circuits_impedance-fig3 → `ac_circuits_impedance-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Voltage peaking a quarter cycle before current with lagging phasors.".
Meaning: Voltage peaking a quarter cycle before current with lagging phasors.
Must show (exact spelling, values, and units): "Inductor lag diagram"; "voltage first"; "current lags 90 deg"; "I behind V"; "XL = 37.7 ohm at 60 Hz".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ac_circuits_impedance-fig4 → `ac_circuits_impedance-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Current peaking a quarter cycle before voltage with leading phasors.".
Meaning: Current peaking a quarter cycle before voltage with leading phasors.
Must show (exact spelling, values, and units): "Capacitor lead diagram"; "current first"; "voltage lags 90 deg"; "I ahead of V"; "XC = 26.5 ohm at 60 Hz".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ac_circuits_impedance-fig5 → `ac_circuits_impedance-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 An impedance triangle with R, net X, and hypotenuse Z labeled.".
Meaning: An impedance triangle with R, net X, and hypotenuse Z labeled.
Must show (exact spelling, values, and units): "Impedance triangle diagram"; "R = 30"; "X = 40"; "Z = 50"; "phi = 53 deg lag"; "phase"; "3-4-5 triangle: I = 2.4 A".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ac_circuits_impedance-fig6 → `ac_circuits_impedance-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 A resonance curve peaking at f0 with bandwidth marked.".
Meaning: A resonance curve peaking at f0 with bandwidth marked.
Must show (exact spelling, values, and units): "Resonance curve diagram"; "f0 = 50.3 Hz"; "XL small"; "XC small"; "Z = R here"; "frequency"; "current peaks where reactances cancel".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ac_circuits_impedance-fig7 → `ac_circuits_impedance-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 A power triangle with real, reactive, and apparent power labeled.".
Meaning: A power triangle with real, reactive, and apparent power labeled.
Must show (exact spelling, values, and units): "Power triangle diagram"; "P = 120 W real"; "Q var"; "S = 240 VA"; "cos phi = 0.5"; "phi = 60 deg"; "only P heats the room".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ac_circuits_impedance-fig8 → `ac_circuits_impedance-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 High-pass and low-pass response curves crossing at the corner frequency.".
Meaning: High-pass and low-pass response curves crossing at the corner frequency.
Must show (exact spelling, values, and units): "Filter response diagram"; "fc = 1592 Hz"; "low-pass"; "high-pass"; "frequency"; "corners split bass from treble".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Acids, Bases and Buffers · Anthocyan AI Lessons

File: `lessons/acids_bases_buffers.html` · Subject: Chemistry · Static figures: 8

### acids_bases_buffers-fig1 → `acids_bases_buffers-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A proton-transfer diagram showing the two conjugate acid-base pairs in the reaction of ammonia with water.".
Meaning: A proton-transfer diagram showing the two conjugate acid-base pairs in the reaction of amm
Must show (exact spelling, values, and units): "Conjugate pairs in NH3 + H2O"; "accepts H+"; "donates H+"; "NH3"; "base"; "+"; "H2O"; "acid"; "H+ moves"; "NH4+"; "conjugate acid"; "OH-"; "conjugate base"; "pair 1: NH4+ / NH3 differ by one H+"; "pair 2: H2O / OH- differ by one H+"; "Each acid becomes its conjugate base after donating a proton".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### acids_bases_buffers-fig2 → `acids_bases_buffers-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The pH scale from 0 to 14 with ion concentrations and everyday examples from lemon juice to bleach.".
Meaning: The pH scale from 0 to 14 with ion concentrations and everyday examples from lemon juice t
Must show (exact spelling, values, and units): "The pH scale at 25 C"; "0"; "2"; "4"; "7 neutral"; "10"; "12"; "14"; "lemon juice pH 2"; "rain pH 5.6"; "blood pH 7.4"; "bleach pH 13"; "[H+] = 10^-2 M"; "[H+] = [OH-] = 10^-7 M"; "[OH-] = 10^-2 M"; "each pH unit = 10x change in [H+]; pH + pOH = 14.00"; "acidic"; "basic".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### acids_bases_buffers-fig3 → `acids_bases_buffers-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Complete dissociation of a strong acid and a strong base, with ion counts per formula unit.".
Meaning: Complete dissociation of a strong acid and a strong base, with ion counts per formula unit
Must show (exact spelling, values, and units): "Strong electrolytes dissociate completely"; "HCl: strong acid"; "6 HCl"; "H+"; "6x"; "Cl-"; "n = 1 H+ per HCl: 0.020 M gives 0.020 M H+"; "100% dissociated"; "Ba(OH)2: strong base"; "4 Ba(OH)2"; "Ba2+"; "4x"; "OH-"; "8x"; "n = 2 OH- per unit: 0.010 M gives 0.020 M OH-"; "pH of 0.020 M HCl = 1.70; pH of 0.010 M Ba(OH)2 = 12.30"; "no intact molecules remain: [ion] = n x starting concentration".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### acids_bases_buffers-fig4 → `acids_bases_buffers-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 An ICE-table picture of weak-acid ionization showing intact molecules beside H+ and A- ions.".
Meaning: An ICE-table picture of weak-acid ionization showing intact molecules beside H+ and A- ion
Must show (exact spelling, values, and units): "Weak-acid ionization: 0.10 M acetic acid"; "Ka = 1.8 x 10^-5 so only 1.34% ionizes"; "M"; "HA init"; "0.100"; "HA equil"; "0.0987"; "H+"; "A-"; "magnified 50x"; "0.00134"; "x = 1.34 x 10^-3 M gives pH 2.87; x is 1.3% of C so x &lt;&lt; C holds".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### acids_bases_buffers-fig5 → `acids_bases_buffers-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 How a buffer consumes added H+ and OH-, with the pH response flattening near pKa.".
Meaning: How a buffer consumes added H+ and OH-, with the pH response flattening near pKa.
Must show (exact spelling, values, and units): "Buffer action: acetate system, pKa 4.74"; "HA + A-"; "0.10 M / 0.15 M"; "pH 4.92"; "add H+"; "A- absorbs it"; "add OH-"; "HA absorbs it"; "added base (mmol)"; "pH"; "flat = resists change"; "pKa 4.74"; "working range pKa +- 1; ratio sets pH".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### acids_bases_buffers-fig6 → `acids_bases_buffers-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 A strong acid-strong base titration curve with the steep jump through pH 7 at equivalence.".
Meaning: A strong acid-strong base titration curve with the steep jump through pH 7 at equivalence.
Must show (exact spelling, values, and units): "Strong titration: 25.0 mL 0.100 M HCl + 0.100 M NaOH"; "volume NaOH added (mL)"; "pH"; "0"; "25"; "50"; "7"; "13"; "equivalence: 25.0 mL, pH 7.00"; "excess H+ sets pH"; "excess OH- sets pH"; "10 mL: pH 1.37".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### acids_bases_buffers-fig7 → `acids_bases_buffers-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 A weak acid-strong base curve showing the buffer region, half-equivalence at pKa, and basic equivalence.".
Meaning: A weak acid-strong base curve showing the buffer region, half-equivalence at pKa, and basi
Must show (exact spelling, values, and units): "Weak-acid titration: 0.100 M acetic acid + NaOH"; "volume NaOH added (mL)"; "pH"; "buffer region"; "half-equivalence: 12.5 mL, pH = pKa = 4.74"; "equivalence: 25.0 mL, pH 8.72"; "start pH 2.87"; "excess OH- region".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### acids_bases_buffers-fig8 → `acids_bases_buffers-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 The carbonic acid-bicarbonate ladder in blood with lung and kidney regulation holding pH 7.4.".
Meaning: The carbonic acid-bicarbonate ladder in blood with lung and kidney regulation holding pH 7
Must show (exact spelling, values, and units): "Blood buffer: CO2 and bicarbonate ladder"; "CO2 dissolved 1.2 mM"; "volatile acid"; "pKa 6.1"; "HCO3- 24 mM"; "bicarbonate base"; "pKa 10.3"; "CO3 2- trace"; "lungs vent CO2"; "fast control"; "kidneys hold HCO3-"; "slow control"; "pH 7.40"; "ratio 20 to 1"; "breathe faster: pH up"; "breathe slower: pH down".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Biotechnology and CRISPR · Anthocyan AI Lessons

File: `lessons/biotechnology_crispr.html` · Subject: Biology · Static figures: 8

### biotechnology_crispr-fig1 → `biotechnology_crispr-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A circular plasmid map with origin of replication, ampicillin-resistance marker, EcoRI cloning site, and a GFP insert, showing how cut-and-paste assembly builds a recombinant vector.".
Meaning: A circular plasmid map with origin of replication, ampicillin-resistance marker, EcoRI clo
Must show (exact spelling, values, and units): "Recombinant plasmid: cut, paste, select"; "EcoRI GAATTC"; "ori origin"; "GFP insert 720 bp"; "ampR marker"; "4361 bp"; "sticky ends ligated"; "select on ampicillin".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### biotechnology_crispr-fig2 → `biotechnology_crispr-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A PCR amplification curve of copies versus cycle number showing exponential rise, the fluorescence threshold crossing, and the final plateau where reagents run out.".
Meaning: A PCR amplification curve of copies versus cycle number showing exponential rise, the fluo
Must show (exact spelling, values, and units): "PCR: N = N0 (1+E)^n then plateau"; "cycle number n (0 to 35)"; "copies"; "threshold Ct = 22"; "exponential phase"; "plateau 1e10"; "denature 95 / anneal 55 / extend 72".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### biotechnology_crispr-fig3 → `biotechnology_crispr-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 An agarose gel with a 100 to 1000 base-pair ladder lane beside two sample lanes, showing short fragments migrated farther toward the positive electrode.".
Meaning: An agarose gel with a 100 to 1000 base-pair ladder lane beside two sample lanes, showing s
Must show (exact spelling, values, and units): "Agarose gel: small fragments run farther"; "ladder"; "sample A"; "sample B"; "1000"; "500"; "300"; "200"; "100"; "+ bottom"; "DNA is negative: bands move toward + ; A = 300 bp, B = 200 + 100 bp".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### biotechnology_crispr-fig4 → `biotechnology_crispr-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The Cas9 protein bound to a guide RNA and target DNA, with the NGG PAM highlighted and scissor marks three base pairs upstream where HNH and RuvC cut.".
Meaning: The Cas9 protein bound to a guide RNA and target DNA, with the NGG PAM highlighted and sci
Must show (exact spelling, values, and units): "Cas9 cuts 3 bp upstream of the PAM"; "Cas9 protein"; "guide RNA spacer (20 nt)"; "PAM NGG"; "cut -3"; "5Prime"; "3Prime"; "HNH cuts top strand"; "RuvC cuts bottom strand".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### biotechnology_crispr-fig5 → `biotechnology_crispr-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Anatomy of a guide target: the 20-nucleotide spacer with its PAM-proximal seed region highlighted, the NGG PAM box, and mismatch-tolerance shading from strict to lenient.".
Meaning: Anatomy of a guide target: the 20-nucleotide spacer with its PAM-proximal seed region high
Must show (exact spelling, values, and units): "Anatomy of a guide target"; "spacer 20 nt"; "seed"; "NGG"; "5 prime end"; "3 prime end"; "seed: 1 mismatch blocks cut"; "far end: mismatches tolerated"; "design filters: GC 40-60 pct, no TTTT, genome-wide off-target scan"; "rank by Doench 2016 on-target score, test by sequencing"; "example: 11 AT + 9 GC gives Tm = 58 deg C".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### biotechnology_crispr-fig6 → `biotechnology_crispr-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 One double-strand break with three fates: end joining producing an indel knockout, homology-directed repair copying a donor template, and prime editing writing the change without a full break.".
Meaning: One double-strand break with three fates: end joining producing an indel knockout, homolog
Must show (exact spelling, values, and units): "One break, three fates"; "double-strand break"; "NHEJ"; "indel, frameshift"; "gene knockout"; "fast, always on"; "HDR + donor"; "precise rewrite"; "needs homology arms"; "1-20 pct, dividing cells"; "prime edit"; "nick + RT writes"; "any small change"; "no full break"; "population outcomes follow P(k) binomial with n cells, p per cell".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### biotechnology_crispr-fig7 → `biotechnology_crispr-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Allele frequency over generations for a gene drive with 90 percent conversion racing to fixation beside a Mendelian allele barely drifting from 10 percent.".
Meaning: Allele frequency over generations for a gene drive with 90 percent conversion racing to fi
Must show (exact spelling, values, and units): "Gene drive beats Mendel: q then q + c q (1-q)"; "generations (0 to 12)"; "q"; "drive c = 0.90"; "Mendelian, no drive"; "start q = 0.10"; "fixation"; "doublesex mosquitoes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### biotechnology_crispr-fig8 → `biotechnology_crispr-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 A timeline from the 1987 repeat discovery through the 2012 Cas9 breakthrough and the 2018 germline scandal to the 2023 first therapy approval, with somatic and germline paths split.".
Meaning: A timeline from the 1987 repeat discovery through the 2012 Cas9 breakthrough and the 2018 
Must show (exact spelling, values, and units): "CRISPR milestones and the germline line"; "1987 repeats"; "2012 Cas9"; "2013 human cells"; "2018 germline scandal"; "2020 Nobel"; "2023 Casgevy"; "somatic: treats one patient"; "approved path"; "germline: inherited forever"; "moratorium"; "off-target risk per cell: P = 1 - e^-lambda".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Bayes Theorem and Inference · Anthocyan AI Lessons

File: `lessons/bayes_theorem.html` · Subject: Mathematics · Static figures: 8

### bayes_theorem-fig1 → `bayes_theorem-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A fair die conditioned on the result being even: the sample space shrinks from six faces to {2, 4, 6}, so P(rolling a 6 | even) = 1/3.".
Meaning: A fair die conditioned on the result being even: the sample space shrinks from six faces t
Must show (exact spelling, values, and units): "Conditioning shrinks the sample space"; "Given EVEN, only faces 2, 4, 6 survive"; "1"; "2"; "3"; "4"; "5"; "6"; "even faces = { 2, 4, 6 } : three survivors out of six"; "P(6 | even) = 1 / 3 = 0.333".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### bayes_theorem-fig2 → `bayes_theorem-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A 2x2 contingency table of disease status versus test result for 10,000 patients, with joint cell counts and marginal row and column totals.".
Meaning: A 2x2 contingency table of disease status versus test result for 10,000 patients, with joi
Must show (exact spelling, values, and units): "Joint and marginal counts: 10,000 patients"; "cells = joint counts, margins = row and column totals"; "Test +"; "Test -"; "margin"; "Sick"; "Healthy"; "99"; "1"; "100"; "495"; "9405"; "9900"; "594"; "9406"; "10000"; "P(positive) = 594 / 10000 = 0.0594 by the law of total probability".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### bayes_theorem-fig3 → `bayes_theorem-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 The Bayes machine: prior 0.5 and 0.5 flow through likelihoods 0.4 and 0.8 into unnormalized weights, then divide by total evidence 0.6 to give posteriors 1/3 and 2/3.".
Meaning: The Bayes machine: prior 0.5 and 0.5 flow through likelihoods 0.4 and 0.8 into unnormalize
Must show (exact spelling, values, and units): "The Bayes machine: prior x likelihood, then normalize"; "PRIOR"; "LIKELIHOOD"; "WEIGHT"; "POSTERIOR"; "Bag I: 0.5"; "Bag II: 0.5"; "0.4"; "0.8"; "0.20"; "0.40"; "1/3"; "2/3"; "evidence = 0.20 + 0.40 = 0.60"; "P(Bag II | white) = 0.40 / 0.60 = 2/3".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### bayes_theorem-fig4 → `bayes_theorem-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 A probability tree for 10,000 patients at 1% prevalence: 100 sick yield 99 true positives, while 9,900 healthy yield 495 false positives, so P(disease | positive) = 99/594 = 16.7%.".
Meaning: A probability tree for 10,000 patients at 1% prevalence: 100 sick yield 99 true positives,
Must show (exact spelling, values, and units): "Medical testing tree: 10,000 patients, 1% prevalence"; "10000"; "100 sick"; "9900 healthy"; "99 true positive"; "1 false negative"; "495 false positive"; "9405 true negative"; "1%"; "99%"; "5%"; "95%"; "P(disease | positive) = 99 / 594 = 16.7%".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### bayes_theorem-fig5 → `bayes_theorem-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The taxi-cab problem: 15 Blue versus 85 Green cabs filtered through an 80% accurate witness, giving 12 correct Blue reports and 17 mistaken ones, so P(Blue | said Blue) = 12/29 = 41%.".
Meaning: The taxi-cab problem: 15 Blue versus 85 Green cabs filtered through an 80% accurate witnes
Must show (exact spelling, values, and units): "The taxi-cab problem: base rate versus witness accuracy"; "Fleet: 100 cabs"; "15 Blue"; "85 Green"; "Said Blue: 29 reports"; "12 right"; "17 wrong"; "prior odds Blue = 15/85"; "likelihood ratio = 0.8/0.2 = 4"; "P(Blue | said Blue) = 12/29 = 41%"; "most people guess 80% by ignoring the 15% base rate".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### bayes_theorem-fig6 → `bayes_theorem-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Sequential updating for the fair-versus-biased coin: the posterior P(biased) climbs 0.50, 0.615, 0.719, 0.800 after 0 to 3 heads in a row, shown as rising bars converging toward certainty.".
Meaning: Sequential updating for the fair-versus-biased coin: the posterior P(biased) climbs 0.50, 
Must show (exact spelling, values, and units): "Sequential updating: P(biased) after each heads"; "0"; "0.25"; "0.50"; "0.75"; "1.00"; "consecutive heads observed"; "P(biased)"; "0.500"; "0.615"; "1"; "0.719"; "2"; "0.804"; "3"; "prior 0.5"; "each heads reweights belief: posterior becomes the next prior".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### bayes_theorem-fig7 → `bayes_theorem-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Prior Beta(1,1) as a flat line versus posterior Beta(8,4) as a peaked curve after 7 heads in 10 flips, with the posterior mean 0.667 and a 95% credible interval shaded.".
Meaning: Prior Beta(1,1) as a flat line versus posterior Beta(8,4) as a peaked curve after 7 heads 
Must show (exact spelling, values, and units): "From flat prior to peaked posterior: 7 heads in 10 flips"; "0"; "0.25"; "0.5"; "0.75"; "1.0"; "heads probability p"; "95% credible interval"; "prior Beta(1,1)"; "posterior Beta(8,4)"; "mean 0.667".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### bayes_theorem-fig8 → `bayes_theorem-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 A naive Bayes spam filter: per-word likelihood bars for free and winner under spam versus ham, combined with prior 0.4 into posterior 0.769 after one word and 0.952 after both.".
Meaning: A naive Bayes spam filter: per-word likelihood bars for free and winner under spam versus 
Must show (exact spelling, values, and units): "Naive Bayes spam filter: word likelihoods decide"; "spam"; "ham"; "word: free"; "0.50"; "0.10"; "word: winner"; "0.30"; "0.05"; "prior P(spam) = 0.4"; "after free: 0.769"; "after free + winner"; "posterior 0.952"; "each word multiplies its likelihood ratio under conditional independence".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Arrays &amp; Strings · Anthocyan AI Lessons

File: `lessons/arrays_strings.html` · Subject: Computer Science · Static figures: 8

### arrays_strings-fig1 → `arrays_strings-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A contiguous memory block holding entries A[0] through A[4], with the base address, per-entry size, and the offset of A[3] labelled.".
Meaning: A contiguous memory block holding entries A[0] through A[4], with the base address, per-en
Must show (exact spelling, values, and units): "Contiguous memory block: base + i x size"; "A[0] = 4"; "addr 1000"; "A[1] = 9"; "addr 1004"; "A[2] = 2"; "addr 1008"; "A[3] = 7"; "addr 1012"; "A[4] = 1"; "addr 1016"; "base = 1000"; "A[3]: 1000 + 3 x 4 = 1012"; "size = 4 bytes per entry"; "entries sit side by side with no gaps".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arrays_strings-fig2 → `arrays_strings-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 An 8-entry array with indices 0 to 7, the valid range shaded, index 8 marked out of bounds, and a loop arrow stopping before it.".
Meaning: An 8-entry array with indices 0 to 7, the valid range shaded, index 8 marked out of bounds
Must show (exact spelling, values, and units): "Valid indices 0 to 7; index 8 is out of bounds"; "T[0]"; "71 F"; "T[1]"; "70 F"; "T[2]"; "69 F"; "T[3]"; "T[4]"; "68 F"; "T[5]"; "T[6]"; "73 F"; "T[7]"; "76 F"; "T[8]"; "invalid"; "valid range 0 to n - 1"; "out of bounds"; "loop i from 0 while i less than 8 stops here"; "last valid index is always n - 1 = 7".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arrays_strings-fig3 → `arrays_strings-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 The array [10, 20, 30, 40, 50, 60] with slice A[1:4] highlighted, showing inclusive start, exclusive stop, and resulting length 3.".
Meaning: The array [10, 20, 30, 40, 50, 60] with slice A[1:4] highlighted, showing inclusive start,
Must show (exact spelling, values, and units): "Slice A[1:4] takes indices 1, 2, 3 (length 3)"; "A[0]=10"; "A[1]=20"; "A[2]=30"; "A[3]=40"; "A[4]=50"; "A[5]=60"; "start = 1 inclusive"; "stop = 4 exclusive"; "slice = [20, 30, 40], len = 4 - 1 = 3"; "stride A[::2] would take A[0], A[2], A[4]"; "view: shares memory"; "copy: fresh memory".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arrays_strings-fig4 → `arrays_strings-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The string HELLO as indexed boxes 0 to 4, plus a byte-width diagram showing one accented character occupying 2 bytes.".
Meaning: The string HELLO as indexed boxes 0 to 4, plus a byte-width diagram showing one accented c
Must show (exact spelling, values, and units): "Strings are indexed character arrays: s[0] to s[4]"; "s[0]=H"; "s[1]=E"; "s[2]=L"; "s[3]=L"; "s[4]=O"; "HELLO: 5 characters, s[1:4] = ELL"; "UTF-8 bytes for C a f e-acute:"; "C:1"; "a:1"; "f:1"; "e-acute: 2 bytes"; "4 characters but 1+1+1+2 = 5 bytes"; "strings are immutable: edits build a new string".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arrays_strings-fig5 → `arrays_strings-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 A 9-entry array scanned left to right for target 87, with comparison counts marked and the match at index 6 flagged.".
Meaning: A 9-entry array scanned left to right for target 87, with comparison counts marked and the
Must show (exact spelling, values, and units): "Linear search for 87: match at index 6 after 7 checks"; "61"; "c1: no"; "55"; "c2: no"; "72"; "c3: no"; "90"; "c4: no"; "64"; "c5: no"; "78"; "c6: no"; "87"; "c7: YES"; "70"; "skipped"; "66"; "target = 87, scan stops at first match"; "this search: 7 comparisons"; "worst case: n = 9"; "average: (n+1)/2 = 5"; "no match anywhere returns -1".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arrays_strings-fig6 → `arrays_strings-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 A sorted 15-entry bar chart with the binary search windows 0-14, then halves, marked at each midpoint down to the target.".
Meaning: A sorted 15-entry bar chart with the binary search windows 0-14, then halves, marked at ea
Must show (exact spelling, values, and units): "Binary search halves 15 entries to 1 in 4 steps"; "step 1: window 0-14, mid 7 = 42 MATCH for target 42"; "if target smaller: window 0-6, mid 3 = 22"; "window 4-6, mid 5 = 33"; "window 6-6"; "each step discards half"; "worst = ceil(log2(16)) = 4"; "sorted order required: 4, 9, 15, ... 77, 84"; "update must exclude the tested midpoint".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arrays_strings-fig7 → `arrays_strings-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 A capacity-8 block doubling to capacity 16, with 8 copied entries, the new entry at index 8, and 7 spare slots shaded.".
Meaning: A capacity-8 block doubling to capacity 16, with 8 copied entries, the new entry at index 
Must show (exact spelling, values, and units): "Doubling: capacity 8 full, copies 8, grows to 16"; "before: length 8, capacity 8 (FULL)"; "no spare room"; "append: allocate 16, copy 8 entries across"; "after: length 9, capacity 16"; "8 copied entries"; "new at 8"; "7 spare slots"; "read A[i]: O(1) - middle insert: O(n) - append: amortized O(1)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arrays_strings-fig8 → `arrays_strings-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 The array [2, 1, 5, 3, 4] with three sliding windows of width 3, their sums 8, 9, and 12, and arrows showing the drop-and-add update.".
Meaning: The array [2, 1, 5, 3, 4] with three sliding windows of width 3, their sums 8, 9, and 12, 
Must show (exact spelling, values, and units): "Sliding window sums of width 3: 8, 9, 12 (max 12)"; "2"; "1"; "5"; "3"; "4"; "window 1: 2+1+5 = 8"; "sum 8"; "sum 9"; "sum 12 MAX"; "drop 2"; "add 3: 8-2+3 = 9"; "drop 1"; "add 4: 9-1+4 = 12"; "each edge moves forward only: total work O(n)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Climate Change: Evidence and Attribution · Anthocyan AI Lessons

File: `lessons/climate_change_evidence.html` · Subject: Earth Science · Static figures: 8

### climate_change_evidence-fig1 → `climate_change_evidence-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Sunlight arriving at 340 W/m2 averaged over the globe, with 100 reflected and 238 absorbed, balanced by infrared escaping to space through the greenhouse-gas layer.".
Meaning: Sunlight arriving at 340 W/m2 averaged over the globe, with 100 reflected and 238 absorbed
Must show (exact spelling, values, and units): "Planetary energy budget (W/m2)"; "Sun"; "340 in"; "Surface 288 K"; "100 reflected"; "238 absorbed"; "238 IR out"; "greenhouse-gas layer".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### climate_change_evidence-fig2 → `climate_change_evidence-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Annual global temperature anomalies from 1850 to 2024 rising about 1.2 C, with the 0.2 C per decade trend since 1980 and the cluster of record-warm years after 2015 marked.".
Meaning: Annual global temperature anomalies from 1850 to 2024 rising about 1.2 C, with the 0.2 C p
Must show (exact spelling, values, and units): "Global temperature anomaly 1850-2024"; "1850-1900 mean"; "+1.2 C by 2024"; "0.2 C per decade since 1980"; "warmest years"; "all since 2015"; "1850"; "1950"; "2024".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### climate_change_evidence-fig3 → `climate_change_evidence-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 A 3 km ice core with trapped air bubbles and isotope layers, showing glacial CO2 near 180 ppm, interglacial CO2 near 280 ppm, and the modern spike to 424 ppm.".
Meaning: A 3 km ice core with trapped air bubbles and isotope layers, showing glacial CO2 near 180 
Must show (exact spelling, values, and units): "Ice-core time machine (EPICA, 800 kyr)"; "3 km core"; "air bubbles"; "isotope layers"; "180 ppm glacial"; "280 ppm interglacial"; "424 ppm today"; "800 000 years of CO2".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### climate_change_evidence-fig4 → `climate_change_evidence-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The Keeling curve from 1958 to 2024 climbing from 315 to 424 ppm, with the 6 ppm seasonal sawtooth from Northern Hemisphere vegetation visible on the rising trend.".
Meaning: The Keeling curve from 1958 to 2024 climbing from 315 to 424 ppm, with the 6 ppm seasonal 
Must show (exact spelling, values, and units): "Keeling curve at Mauna Loa"; "315 ppm 1958"; "424 ppm 2024"; "seasonal breath 6 ppm"; "growth 2.5 ppm/yr"; "spring inhale, autumn exhale".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### climate_change_evidence-fig5 → `climate_change_evidence-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The greenhouse fingerprint in the vertical profile: troposphere and surface warming in red while the stratosphere cools in blue, with the tropopause rising between them.".
Meaning: The greenhouse fingerprint in the vertical profile: troposphere and surface warming in red
Must show (exact spelling, values, and units): "Greenhouse fingerprints by layer"; "stratosphere: COOLING"; "tropopause rising"; "troposphere: WARMING"; "surface: WARMING fastest at night, in winter"; "a brighter Sun would warm all layers".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### climate_change_evidence-fig6 → `climate_change_evidence-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Two positive feedback loops: the water-vapor loop where warming adds moisture that traps more heat, and the ice-albedo loop where melting lowers reflectivity so more sunlight is absorbed.".
Meaning: Two positive feedback loops: the water-vapor loop where warming adds moisture that traps m
Must show (exact spelling, values, and units): "Feedback loops amplify warming"; "water-vapor loop (+)"; "warming"; "+7 pct moisture / C"; "more trapped heat"; "ice-albedo loop (+)"; "ice melts"; "darker surface"; "more sun absorbed"; "doubles bare CO2 effect"; "drives Arctic amplification"; "1.2 C direct becomes 3 C with feedbacks".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### climate_change_evidence-fig7 → `climate_change_evidence-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 The sea-level budget: thermal expansion of warming water plus meltwater from Greenland, Antarctica, and glaciers adding up to 20 cm since 1900 at 3.7 mm per year today.".
Meaning: The sea-level budget: thermal expansion of warming water plus meltwater from Greenland, An
Must show (exact spelling, values, and units): "Seas rise from heat and melt"; "1900 level"; "today +20 cm"; "thermal expansion"; "about half of total"; "Greenland 270 Gt/yr"; "Antarctica 150 Gt/yr"; "rate now 3.7 mm/yr, accelerating".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### climate_change_evidence-fig8 → `climate_change_evidence-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 The carbon budget bar for 1.5 C: about 2000 Gt already spent against 500 Gt remaining from 2020, draining at 40 Gt per year until net zero stops the warming.".
Meaning: The carbon budget bar for 1.5 C: about 2000 Gt already spent against 500 Gt remaining from
Must show (exact spelling, values, and units): "Carbon budget for 1.5 C"; "spent: 2000 Gt CO2"; "about 1.2 C warming"; "left: 500 Gt"; "from 2020"; "you are here"; "draining at 40 Gt/yr"; "TCRE: 0.45 C per 1000 Gt"; "net zero stops the warming".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Age of Exploration &amp; Exchange · Anthocyan AI Lessons

File: `lessons/age_exploration.html` · Subject: History · Static figures: 8

### age_exploration-fig1 → `age_exploration-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Four motive blocks labeled Wealth, Faith, Power, and Knowledge, each with an example, with arrows showing how spice margins, crusading zeal, royal rivalry, and printed maps together pushed ships outward.".
Meaning: Four motive blocks labeled Wealth, Faith, Power, and Knowledge, each with an example, with
Must show (exact spelling, values, and units): "Why Europe Sailed: Four Motives"; "WEALTH"; "pepper x7 margin"; "West African gold"; "bullion for coins"; "FAITH"; "Prester John"; "convert new peoples"; "crusading zeal"; "POWER"; "Tordesillas 1494"; "outflank rivals"; "royal prestige"; "KNOWLEDGE"; "Ptolemy in print"; "Polo marvels"; "new charts"; "caravel fleet, c. 1490: 50-100 tons, lateen sails".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### age_exploration-fig2 → `age_exploration-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 An astrolabe sighting diagram showing Polaris at altitude h above the horizon, the equal-angle latitude geometry at 38 degrees, and a ship running west along the parallel with a compass rose.".
Meaning: An astrolabe sighting diagram showing Polaris at altitude h above the horizon, the equal-a
Must show (exact spelling, values, and units): "Latitude from Polaris: Altitude Equals Latitude"; "horizon"; "zenith"; "Polaris"; "h = 38 deg"; "ship latitude = 38 N"; "run west along parallel"; "N"; "compass"; "astrolabe sight line".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### age_exploration-fig3 → `age_exploration-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 A stylized Atlantic map with the Portuguese route around the Cape to Calicut, the Spanish route to the Caribbean, the Tordesillas line, and dated labels for 1488, 1492, 1494, 1498, and 1519-1522.".
Meaning: A stylized Atlantic map with the Portuguese route around the Cape to Calicut, the Spanish 
Must show (exact spelling, values, and units): "Two Routes East and West, 1488-1522"; "Americas"; "Europe"; "Africa"; "Asia"; "Lisbon"; "1488 Cape"; "1498 Calicut"; "1492 San Salvador"; "Tordesillas line 1494"; "Magellan-Elcano 1519-1522".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### age_exploration-fig4 → `age_exploration-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 A timeline from 1519 to 1533 marking Cortes, smallpox, the fall of Tenochtitlan, Pizarro at Cajamarca, and Potosi silver, above a declining population curve for central Mexico.".
Meaning: A timeline from 1519 to 1533 marking Cortes, smallpox, the fall of Tenochtitlan, Pizarro a
Must show (exact spelling, values, and units): "Conquest and Collapse, 1519-1545"; "population"; "central Mexico population (schematic)"; "1519"; "Cortes lands"; "1520"; "smallpox"; "1521"; "Tenochtitlan falls"; "1532"; "Cajamarca"; "1545"; "Potosi silver"; "event spacing schematic; decline roughly one-half to nine-tenths".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### age_exploration-fig5 → `age_exploration-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 A two-column exchange diagram with arrows between the Old World and the New World, listing wheat, sugar, horses, cattle, and smallpox on one side and maize, potatoes, tomatoes, cacao, and tobacco on the other.".
Meaning: A two-column exchange diagram with arrows between the Old World and the New World, listing
Must show (exact spelling, values, and units): "The Columbian Exchange: Two-Way Traffic"; "OLD WORLD to NEW"; "wheat"; "sugar"; "horses"; "cattle"; "smallpox"; "measles, typhus"; "NEW WORLD to OLD"; "maize"; "potatoes"; "tomatoes"; "cacao"; "tobacco"; "peanuts, rubber"; "food crops"; "livestock + microbes"; "disease ran mostly one way, so the Americas paid the higher price".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### age_exploration-fig6 → `age_exploration-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 A triangular trade diagram linking Europe, Africa, and the Americas with labeled cargoes on each leg, plus a Pacific extension showing the Manila galleon route between Acapulco and Manila.".
Meaning: A triangular trade diagram linking Europe, Africa, and the Americas with labeled cargoes o
Must show (exact spelling, values, and units): "The Atlantic System: Triangle and Silver Loop"; "EUROPE"; "AFRICA"; "AMERICAS"; "manufactures"; "cloth, guns"; "Middle Passage"; "12.5M embarked 1501-1866"; "sugar"; "tobacco, silver"; "ASIA"; "silk, porcelain"; "Manila galleon"; "silver for silk".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### age_exploration-fig7 → `age_exploration-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 A projection comparison showing a globe gore beside a Mercator grid with stretched high latitudes, straight rhumb lines, and labels for Waldseemuller 1507, Piri Reis 1513, and Mercator 1569.".
Meaning: A projection comparison showing a globe gore beside a Mercator grid with stretched high la
Must show (exact spelling, values, and units): "Mercator 1569: Straight Rhumbs, Stretched Poles"; "Waldseemuller 1507 - Piri Reis 1513 - Mercator 1569"; "globe gore: true shapes"; "straight rhumb"; "poles stretched"; "Mercator grid: true bearings"; "Greenland true size"; "Greenland inflated".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### age_exploration-fig8 → `age_exploration-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 A divergence chart comparing grain wages and silver flows for England, Jiangnan, and Potosi from 1500 to 1800, with callouts for coal, colonies, and institutions.".
Meaning: A divergence chart comparing grain wages and silver flows for England, Jiangnan, and Potos
Must show (exact spelling, values, and units): "The Great Divergence, 1500-1800"; "grain wage index"; "1500"; "1600"; "1700"; "1800"; "England"; "Jiangnan"; "coal + colonies + silver"; "institutions debate: Acemoglu and Robinson"; "Potosi 1545".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Behavioral Economics and Nudges · Anthocyan AI Lessons

File: `lessons/behavioral_economics.html` · Subject: Economics · Static figures: 8

### behavioral_economics-fig1 → `behavioral_economics-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Concave utility curve showing a gamble with expected value 50 utils-worth 5.0 losing to a sure 36 worth 6.0, with certainty equivalent 25 and risk premium 25.".
Meaning: Concave utility curve showing a gamble with expected value 50 utils-worth 5.0 losing to a 
Must show (exact spelling, values, and units): "Risk aversion: concave utility"; "u = sqrt(x), concave"; "sure 36"; "6.0"; "gamble EV 50"; "5.0"; "CE 25, risk premium 25"; "dollars x"; "u".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### behavioral_economics-fig2 → `behavioral_economics-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Anchoring experiment results: subjects anchored at 10 estimated 25 percent while subjects anchored at 65 estimated 45 percent for the same UN question.".
Meaning: Anchoring experiment results: subjects anchored at 10 estimated 25 percent while subjects 
Must show (exact spelling, values, and units): "Anchoring the UN estimate"; "estimate 25%"; "estimate 45%"; "anchor 10"; "anchor 65"; "low-anchor group"; "high-anchor group"; "gap 20 pts, same question"; "pct".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### behavioral_economics-fig3 → `behavioral_economics-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 S-shaped prospect-theory value function through the reference point: concave over gains, convex over losses, and about 2.25 times steeper for losses.".
Meaning: S-shaped prospect-theory value function through the reference point: concave over gains, c
Must show (exact spelling, values, and units): "Prospect theory value function"; "reference point"; "gains: concave"; "losses: convex"; "losses steeper: lambda = 2.25"; "+x"; "-x"; "v(x)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### behavioral_economics-fig4 → `behavioral_economics-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Asian disease results side by side: 72 percent chose the sure program in the lives-saved frame while 78 percent chose the risky program in the lives-lost frame.".
Meaning: Asian disease results side by side: 72 percent chose the sure program in the lives-saved f
Must show (exact spelling, values, and units): "Framing reverses the majority"; "72%"; "28%"; "22%"; "78%"; "lives-saved frame"; "lives-lost frame"; "sure program"; "risky program"; "pct".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### behavioral_economics-fig5 → `behavioral_economics-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Exponential versus hyperbolic discount curves over 100 days: the hyperbolic curve starts lower but crosses above, producing preference reversals.".
Meaning: Exponential versus hyperbolic discount curves over 100 days: the hyperbolic curve starts l
Must show (exact spelling, values, and units): "Hyperbolic vs exponential discounting"; "exponential, delta = 0.95"; "hyperbolic 1/(1+0.08t)"; "crossing: reversal zone"; "5"; "30"; "60"; "100"; "days of delay"; "value".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### behavioral_economics-fig6 → `behavioral_economics-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Save More Tomorrow results: joiners' contribution rates climbing from 3.5 to 13.6 percent across four raises versus the flat self-directed group.".
Meaning: Save More Tomorrow results: joiners&#x27; contribution rates climbing from 3.5 to 13.6 percent 
Must show (exact spelling, values, and units): "Save More Tomorrow: 3.5 to 13.6 percent"; "3.5"; "6.4"; "9.3"; "11.5"; "13.6"; "start"; "raise 1"; "raise 2"; "raise 3"; "raise 4"; "decliners 8.8"; "pct".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### behavioral_economics-fig7 → `behavioral_economics-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Ultimatum game data: most proposers offer 40 to 50 percent of the pie while rejection rates spike above 50 percent for offers under 20 percent.".
Meaning: Ultimatum game data: most proposers offer 40 to 50 percent of the pie while rejection rate
Must show (exact spelling, values, and units): "Ultimatum game: offers and rejections"; "modal offer 50%"; "reject 90%"; "50%"; "0-10"; "10-20"; "20-30"; "30-40"; "40-50"; "offer as pct of pie (bars = share, red line = rejection rate)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### behavioral_economics-fig8 → `behavioral_economics-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 Anatomy of a randomized trial: one population is randomly split into treatment and control arms, each measured, and the mean gap estimates the causal effect.".
Meaning: Anatomy of a randomized trial: one population is randomly split into treatment and control
Must show (exact spelling, values, and units): "Anatomy of a randomized trial"; "population"; "75 schools"; "randomize"; "coin flip"; "treatment"; "dewormed, 84%"; "control"; "waitlist, 77%"; "gap = 7 pts"; "causal effect".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Economic Geography and Trade · Anthocyan AI Lessons

File: `lessons/economic_geography.html` · Subject: Geography · Static figures: 8

### economic_geography-fig1 → `economic_geography-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Trade volume index plotted against distance in kilometers, a falling curve showing nearby partners trading heavily and distant markets trading little.".
Meaning: Trade volume index plotted against distance in kilometers, a falling curve showing nearby 
Must show (exact spelling, values, and units): "Friction of distance: trade falls with distance"; "Distance (km)"; "0"; "3,000"; "6,000"; "9,000"; "12,000"; "Trade"; "index"; "Neighbors: 95"; "Regional: 55"; "Distant: 15"; "Each customs day:"; "about -1% of trade".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### economic_geography-fig2 → `economic_geography-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Two production-possibility frontiers for England and Portugal with opportunity-cost ratios, showing England exporting cloth and Portugal exporting wine.".
Meaning: Two production-possibility frontiers for England and Portugal with opportunity-cost ratios
Must show (exact spelling, values, and units): "Comparative advantage from opportunity cost"; "England PPF"; "Cloth"; "Wine"; "OC 1 cloth = 0.83 wine"; "Portugal PPF"; "OC 1 cloth = 1.13 wine"; "Lower cost: England exports cloth"; "Portugal exports wine"; "trade".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### economic_geography-fig3 → `economic_geography-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Flow diagram of a smartphone chain from United States design through Korean, Japanese, and Taiwanese components to Vietnam assembly and world retail, with dollar slices.".
Meaning: Flow diagram of a smartphone chain from United States design through Korean, Japanese, and
Must show (exact spelling, values, and units): "A smartphone global value chain"; "Design"; "USA"; "about $604"; "Chips"; "Korea"; "about $200"; "Parts"; "Japan, Taiwan"; "about $170"; "Assembly"; "Vietnam, China"; "about $25"; "Retail"; "World"; "$999"; "Smile curve: ends rich, middle thin"; "Assembly keeps 2.5% of the $999 price"; "Design and brand keep about 60%".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### economic_geography-fig4 → `economic_geography-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Bar chart of 2023 GDP per capita in dollars for Switzerland, Germany, China, India, and Burundi, showing a gap above three hundred to one.".
Meaning: Bar chart of 2023 GDP per capita in dollars for Switzerland, Germany, China, India, and Bu
Must show (exact spelling, values, and units): "GDP per capita gaps, 2023 (USD, log scale)"; "Switzerland"; "$100,000"; "Germany"; "$55,000"; "China"; "$12,700"; "India"; "$2,600"; "Burundi"; "$300"; "Bars use a log scale so \$300 and \$100,000 fit together"; "Gap ratio Switzerland / Burundi above 300 to 1".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### economic_geography-fig5 → `economic_geography-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Boxes for the EU, USMCA, ASEAN, and AfCFTA sized by membership with GDP and population labels, joined by arrows to a central WTO rulebook.".
Meaning: Boxes for the EU, USMCA, ASEAN, and AfCFTA sized by membership with GDP and population lab
Must show (exact spelling, values, and units): "Trade blocs and the ladder of integration"; "EU: economic union"; "27 members, 450M people"; "GDP about $19T"; "single market, mostly euro"; "USMCA: free trade area"; "3 members, 500M people"; "GDP about $31T"; "US, Mexico, Canada"; "ASEAN: free trade area"; "10 members, 680M people"; "GDP about $3.8T"; "Southeast Asia"; "AfCFTA: since 2021"; "54 signatories, 1.4B people"; "GDP about $3T"; "goal: -30M extreme poor"; "WTO"; "rules".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### economic_geography-fig6 → `economic_geography-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Supply and demand diagram with a Fairtrade floor at 1.70 dollars above the 1.20 dollar market price, shading the farmer gain per pound.".
Meaning: Supply and demand diagram with a Fairtrade floor at 1.70 dollars above the 1.20 dollar mar
Must show (exact spelling, values, and units): "Fairtrade floor above a volatile market"; "Quantity of coffee (lb)"; "Price"; "($/lb)"; "Demand"; "Supply"; "Market $1.20"; "Fairtrade \$1.70 = floor \$1.50 + premium \$0.20"; "Gain"; "$0.50/lb"; "1,000 lb harvest: certified \$1,700 vs market \$1,200".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### economic_geography-fig7 → `economic_geography-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Hub-and-spoke map of a tech cluster linking firms to labor pools, suppliers, venture capital, a university, and rivals, with a housing-cost warning.".
Meaning: Hub-and-spoke map of a tech cluster linking firms to labor pools, suppliers, venture capit
Must show (exact spelling, values, and units): "Marshallian cluster: why firms clump"; "Skilled labor"; "pooled workers"; "Suppliers"; "shared inputs"; "Venture capital"; "nearby funding"; "University"; "spillovers"; "Rivals sharpen"; "Tech"; "firms"; "Cost: Bay Area median home $1.2M".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### economic_geography-fig8 → `economic_geography-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 Two-by-two scenario matrix of open versus fragmented trade against fast versus slow decarbonization, with a cobalt concentration callout.".
Meaning: Two-by-two scenario matrix of open versus fragmented trade against fast versus slow decarb
Must show (exact spelling, values, and units): "Trade futures: openness by decarbonization"; "Fragmented + fast green"; "rival green blocs,"; "friendshored minerals"; "CBAM spreads"; "Open + fast green"; "clean supply chains,"; "shared standards"; "$4T digital services grow"; "Fragmented + slow green"; "stalled transition,"; "mineral scrambles"; "highest prices"; "Open + slow green"; "carbon-heavy trade,"; "cheap but dirty"; "shipping 3% of gases"; "fragmented trade"; "open trade"; "fast"; "green"; "slow"; "DRC cobalt: 70% of mining".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Additive Manufacturing · Anthocyan AI Lessons

File: `lessons/additive_manufacturing.html` · Subject: Engineering · Static figures: 6

### additive_manufacturing-fig1 → `additive_manufacturing-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Pipeline boxes run CAD, orient, slice, print and finish, while the side profile shows a supported steep overhang versus a self-supporting 45 degree slope. Orientation fixes both errors before any material is deposited.".
Meaning: Workflow from CAD to mesh to slice to print to finish, with a 45 degree overhang callout
Must show (exact spelling, values, and units): "One workflow, five commitments"; "mesh, orient, slice, print, finish - errors compound at every arrow"; "CAD solid"; "watertight?"; "Orient"; "45 deg rule"; "Slice"; "N = H / h"; "Print"; "supports?"; "Finish"; "to tolerance"; "slopes at 45 degrees or steeper from vertical support themselves; flat ceilings "; "orient first, slice second - supports are a design decision, not a slicer aftert".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_manufacturing-fig2 → `additive_manufacturing-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Top view of a sliced layer: outer perimeters seal the section, rectilinear infill fills the core, and the nozzle feeds from above. Wall material sits far from the neutral axis, so perimeters out-perform infill in bending.".
Meaning: FDM nozzle laying roads over rectilinear infill with perimeters and a warping corner lift
Must show (exact spelling, values, and units): "Roads, walls and infill do different jobs"; "perimeters seal and carry bending; infill stabilizes the core"; "nozzle 0.4 mm - road 0.45 mm wide - layers at most 0.3 mm"; "hot chamber plus dry filament bonds chains; cold fast layers delaminate".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_manufacturing-fig3 → `additive_manufacturing-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Left, a galvanometer-steered laser cures one spot at a time in the vat. Right, a projector or LCD mask cures the whole layer at once. Both obey the same working curve for depth.".
Meaning: SLA laser scanning resin vat beside DLP projected layer with cure depth layers
Must show (exact spelling, values, and units): "Scan it, or project it whole"; "same resin chemistry, different light delivery"; "SLA laser spot"; "DLP / MSLA image layer"; "dose sets cure depth by Cd = Dp ln(E/Ec); pixels set XY detail".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_manufacturing-fig4 → `additive_manufacturing-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 A recoater blade spreads each powder layer, the beam melts hatch tracks into the part profile, and support teeth tie the overhang to the base plate. Gas flow carries plume away from the scan field.".
Meaning: Powder bed fusion recoater spreading powder, laser melt pool with hatch tracks and support teeth to the base plate
Must show (exact spelling, values, and units): "Spread, melt, repeat 3000 times"; "30 micron layers; E = P/(v h t) must sit in the alloy window"; "recoater"; "melt pool and hatch tracks"; "dashed teeth are supports: anchor plus heat path to the plate"; "gas flow".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_manufacturing-fig5 → `additive_manufacturing-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Schematic map of the five families: LPBF sits fine and slow, WAAM coarse and fast, DED between, binder jetting batch-economical, and FDM cheapest per part. Envelope and tolerance pick the corner.".
Meaning: Deposition rate versus resolution comparison bars for WAAM, DED, binder jetting, LPBF and FDM
Must show (exact spelling, values, and units): "Rate against resolution: pick your corner"; "schematic log scales - each process owns one corner"; "LPBF"; "BJ"; "DED"; "WAAM"; "FDM"; "deposition rate (kg/h) increases right"; "resolution increases up".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### additive_manufacturing-fig6 → `additive_manufacturing-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Per-part cost stacks fall when a build is packed: machine time is shared while powder and post-processing stay per-part. HIP separately converts the green porosity segment into near-full density.".
Meaning: Stacked cost bars for a single LPBF build versus a packed batch, plus porosity shrinking after HIP
Must show (exact spelling, values, and units): "Packed builds dilute the fixed costs"; "stacked dollars per good part: machine, powder, post"; "1 part per build"; "12 parts packed"; "230 dollars"; "110 dollars"; "green segment after HIP: pores 1.8 percent to 0.15 percent".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Epistemology: What Can We Know? · Anthocyan AI Lessons

File: `lessons/epistemology.html` · Subject: Philosophy · Static figures: 8

### epistemology-fig1 → `epistemology-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Venn diagram of the tripartite analysis: the Belief, Truth, and Justification circles overlap, and knowledge is the central region where all three meet.".
Meaning: Venn diagram of the tripartite analysis: the Belief, Truth, and Justification circles over
Must show (exact spelling, values, and units): "The Tripartite Analysis of Knowledge"; "BELIEF"; "TRUTH"; "JUSTIFICATION"; "KNOWLEDGE"; "lucky guesses live here"; "S knows p iff S believes p, p is true, S is justified".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### epistemology-fig2 → `epistemology-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Flowchart of Gettier's Smith and Jones case: good evidence leads to a justified inference that is true only by coincidence, so the verdict is justified true belief without knowledge.".
Meaning: Flowchart of Gettier&#x27;s Smith and Jones case: good evidence leads to a justified inference 
Must show (exact spelling, values, and units): "Gettier Case: Smith and Jones (1963)"; "Boss says Jones gets the job"; "strong evidence"; "Smith counts 10 coins"; "in Jones pocket"; "Inferred: the hired man has 10 coins"; "valid inference from good evidence"; "JUSTIFIED"; "careful reasoning"; "TRUE"; "Smith hired, Smith has 10 coins"; "JUSTIFIED + TRUE, YET NOT KNOWLEDGE"; "truth arrived by luck".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### epistemology-fig3 → `epistemology-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Three skeptical scenarios of increasing strength, dream, evil demon, and brain in a vat, each producing experiences identical to normal life while making ordinary beliefs false.".
Meaning: Three skeptical scenarios of increasing strength, dream, evil demon, and brain in a vat, e
Must show (exact spelling, values, and units): "Skeptical Scenarios: Same Experiences, False Beliefs"; "DREAM"; "experiences: normal"; "beliefs: false"; "Descartes 1641"; "EVIL DEMON"; "BRAIN IN A VAT"; "Putnam 1981"; "increasing skeptical power: closure spreads doubt to ordinary claims".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### epistemology-fig4 → `epistemology-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Three competing structures of justification side by side: the foundationalist pyramid, the coherentist web, and the reliabilist truth-tracking process.".
Meaning: Three competing structures of justification side by side: the foundationalist pyramid, the
Must show (exact spelling, values, and units): "Three Structures of Justification"; "inferred beliefs"; "basic beliefs"; "FOUNDATIONALISM"; "chains end in"; "Neurath ship at sea"; "COHERENTISM"; "mutual support,"; "no foundations"; "reliable vision"; "Goldman 1967, 1979"; "RELIABILISM"; "reliable process"; "tracks truth"; "three replies to Agrippa: halt the regress, loop it, or ground it in reliability".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### epistemology-fig5 → `epistemology-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Causal diagram of perception and memory: the object and past events cause experiences through light, sense organs, and stored traces, ending in justified belief when the chain is reliable.".
Meaning: Causal diagram of perception and memory: the object and past events cause experiences thro
Must show (exact spelling, values, and units): "Perception and Memory as Justification Chains"; "Physical"; "object"; "light + sense"; "organs"; "sensory"; "experience"; "perceptual"; "belief"; "justified"; "if reliable"; "Past"; "event"; "memory"; "trace"; "recalled"; "Loftus:"; "can mislead"; "bent look, straight stick"; "indigo box: internalism counts only accessible experience"; "emerald box: externalism counts whole-chain reliability"; "demon victim: same experience inside, cut off from truth outside"; "Reid 1764: trust memory by default; Loftus 1970s: monitor its failures".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### epistemology-fig6 → `epistemology-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Bar chart of Condorcet's jury theorem: with each voter correct 60 percent of the time, majority reliability climbs from 0.60 for one voter toward 0.73 for nine.".
Meaning: Bar chart of Condorcet&#x27;s jury theorem: with each voter correct 60 percent of the time, maj
Must show (exact spelling, values, and units): "Condorcet Jury Theorem: Majorities Beat Individuals (p = 0.6)"; "0.5"; "0.6"; "0.7"; "0.8"; "0.9"; "1.0"; "P(majority correct)"; "0.60"; "0.648"; "0.683"; "0.710"; "0.733"; "n = 1"; "n = 3"; "n = 5"; "n = 7"; "n = 9"; "amber: one voter (0.60); indigo: majority verdicts climb toward 1".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### epistemology-fig7 → `epistemology-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Demarcation spectrum from unfalsifiable claims like astrology through testable theories to severely tested ones like general relativity after the 1919 eclipse.".
Meaning: Demarcation spectrum from unfalsifiable claims like astrology through testable theories to
Must show (exact spelling, values, and units): "The Demarcation Spectrum: From Untestable to Severely Tested"; "increasing testability"; "astrology"; "vague, fits all"; "unfalsifiable"; "Freudian theory"; "explains all"; "after the fact"; "Newtonian gravity"; "0.87 arc-sec"; "falsified 1919"; "general relativity"; "1.75 arc-sec"; "passed 1919"; "untestable"; "tested"; "Kuhn 1962: paradigms guide puzzle-solving"; "Lakatos 1970: progressive programmes predict novel facts"; "Popper 1934: science forbids some possible observation".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### epistemology-fig8 → `epistemology-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 Bayesian updating diagram: a 1 percent prior plus a 99 percent accurate positive test yields a 50 percent posterior, shown as probability bars before and after the evidence.".
Meaning: Bayesian updating diagram: a 1 percent prior plus a 99 percent accurate positive test yiel
Must show (exact spelling, values, and units): "Base Rates Matter: A 99% Test Gives a 50% Posterior"; "PRIOR (before test)"; "infected"; "1% vs 99%"; "P(H|E) = P(E|H) P(H) / P(E)"; "POSTERIOR (after positive test)"; "50%"; "coin flip"; "true positives 0.0099 equal false positives 0.0099"; "0.0099 / 0.0198 = 0.50"; "ignoring base rates: the base-rate fallacy"; "Bayes 1763: update by conditionalizing on the evidence"; "lesson: always multiply by the base rate".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Audio Editing and Restoration Workflow · Anthocyan AI Lessons

File: `lessons/audio_editing_restoration_workflow.html` · Subject: Music Production &amp; Sound Engineering · Static figures: 6

### audio_editing_restoration_workflow-fig1 → `audio_editing_restoration_workflow-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Workflow from transfer to backup to listening log to diagnosis, above a waveform marking a click, a dropout gap and the hiss floor.".
Meaning: Intake workflow from transfer to backup to listening log to diagnosis, with a waveform showing hiss clicks and a dropout
Must show (exact spelling, values, and units): "Intake first: preserve, listen, log, diagnose"; "untouched master stays safe while every fault gets a timecode"; "1 Transfer"; "clean capture"; "2 Backup"; "checksum copy"; "3 Listen and log"; "timecoded faults"; "4 Diagnose"; "classify each fault"; "click"; "dropout"; "hiss floor everywhere"; "Original stays untouched. Every repair works on a copy."; "Log first, fix second: hiss, clicks, hum and dropouts need different tools.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audio_editing_restoration_workflow-fig2 → `audio_editing_restoration_workflow-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Two clips joined by a shaded crossfade region, with fade curves crossing at a midpoint gain of 0.707.".
Meaning: Two clips joined by an equal-power crossfade with midpoint gains of 0.707
Must show (exact spelling, values, and units): "Edit joins: crossfade at the splice"; "equal-power midpoint keeps total power constant"; "Clip A"; "Clip B"; "take one"; "take two"; "crossfade"; "10 ms"; "midpoint each gain 0.707"; "A fades out"; "B fades in"; "Equal power holds steady loudness for uncorrelated music."; "Splice near a zero crossing, then listen through the join.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audio_editing_restoration_workflow-fig3 → `audio_editing_restoration_workflow-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Spectrum bars with tall red hum harmonics at 50 to 200 Hz under narrow notch lines, over a shaded broadband hiss floor.".
Meaning: Spectrum bars with tall hum harmonics at 50 to 200 hertz marked for narrow notches over a broadband hiss floor
Must show (exact spelling, values, and units): "Noise and hum: two different faults"; "broadband hiss needs gain reduction, hum needs notches"; "50 Hz"; "100 Hz"; "150 Hz"; "200 Hz"; "dashed lines: narrow notches at each hum harmonic"; "broadband hiss floor"; "Hz"; "Notch the tones, reduce the hiss, keep the programme intact."; "Harmonics step by the fundamental: 50, 100, 150, 200 Hz and up.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audio_editing_restoration_workflow-fig4 → `audio_editing_restoration_workflow-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Programme waveform with a tall click spike and a downward pop flagged in red, beside a dropout gap filled by an interpolation line.".
Meaning: Programme waveform with click spikes flagged and a dropout gap replaced by a straight interpolation line
Must show (exact spelling, values, and units): "Clicks and dropouts: flag, then fill"; "detection compares brief peaks with local programme level"; "click spike"; "pop"; "interpolated gap"; "gap sized in samples"; "programme waveform"; "Flag outliers against local level, then interpolate only the gap."; "Short gaps interpolate cleanly. Long dropouts need a matching patch.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audio_editing_restoration_workflow-fig5 → `audio_editing_restoration_workflow-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Meter from minus 24 to 0 dBFS with the peak at minus 9.6 raised by 8.4 dB to the minus 1.2 target, plus notes on ceiling and dither.".
Meaning: Level meter from minus 24 to 0 dBFS showing a peak at minus 9.6 raised by 8.4 dB to a target of minus 1.2
Must show (exact spelling, values, and units): "Level staging: gain with a ceiling"; "peak and true-peak targets leave headroom for delivery"; "-24"; "-18"; "-12"; "-6"; "-3"; "0"; "dBFS scale, ceiling at the right edge"; "apply +8.4 dB"; "peak -9.6"; "target -1.2"; "measure peak + true peak"; "keep ceiling near -1 dBTP"; "dither on bit reduction".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### audio_editing_restoration_workflow-fig6 → `audio_editing_restoration_workflow-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Three QC checks feeding a WAV archive master and a compressed delivery copy, with a bundle note for checksum, notes and edit list.".
Meaning: Quality control checks for loudness true peak and mono feeding a WAV master and compressed copy with an archive bundle
Must show (exact spelling, values, and units): "Final QC: measure, verify, bundle"; "no file ships until loudness, peaks and paperwork pass"; "Loudness check"; "integrated LUFS"; "True-peak check"; "oversampled ceiling"; "Mono + listen"; "phase and defects"; "WAV master"; "archive copy"; "MP3 or AAC copy"; "derived delivery"; "Bundle: checksum + notes + edit list"; "Every delivered file traces back to the untouched master.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.
