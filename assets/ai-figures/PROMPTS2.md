# AI figure prompts — batch 2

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

## Lesson: Administrative Law and Agencies · Anthocyan AI Lessons

File: `lessons/administrative_law_agencies.html` · Subject: Law · Static figures: 6

### administrative_law_agencies-fig1 → `administrative_law_agencies-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The delegation chain: Congress grants power bounded by an intelligible principle, the agency acts under APA procedures, and courts review. Hampton 1928 to Yakus 1944 spans 16 years.".
Meaning: Delegation chain from Congress to agency with intelligible principle gate, then courts review, with dates 1928, 1944, 1946, 2019
Must show (exact spelling, values, and units): "The delegation bargain: grant, guide, check"; "Hampton 1928 sets the test; APA 1946 supplies the procedures"; "Congress"; "writes the statute"; "Agency"; "rules and adjudicates"; "Courts"; "review under the APA"; "grant"; "intelligible principle"; "challenge"; "sections 701 to 706"; "Yakus 1944 confirms the test; Gundy 2019 (plurality) reaffirms it"; "West Virginia 2022 adds major questions"; "1928 to 1944 is 16 years; 1944 to the APA in 1946 is 2 years"; "No grant without a guide: that single sentence is the nondelegation doctrine".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### administrative_law_agencies-fig2 → `administrative_law_agencies-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Timing a significant rule: NPRM at day 0, comments close at the 60-day norm, OIRA review runs 90 days extendable by 30 to 120, then the final rule publishes.".
Meaning: Rulemaking timeline: NPRM day 0, comments close day 60, OIRA review up to 120 days, final rule published
Must show (exact spelling, values, and units): "Notice-and-comment timeline with OIRA review"; "section 553 procedure plus Executive Order 12866 clocks"; "NPRM published"; "day 0"; "Comments close"; "day 60 norm"; "OIRA review ends"; "day 90, plus 30 = 120 max"; "Final rule"; "after review"; "60 comment days"; "90 days plus 30 extension"; "interpretive rules and guidance skip this clock but carry no force of law (Perez".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### administrative_law_agencies-fig3 → `administrative_law_agencies-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 The Mathews three-factor balance: private interest, error risk with safeguard value, and government burden. Goldberg (1970) and Eldridge (1976) reach opposite procedure holdings under one test.".
Meaning: Mathews balance with three factors: private interest, risk of erroneous deprivation, government burden, applied in Eldridge 1976
Must show (exact spelling, values, and units): "Mathews balancing: how much process is due?"; "Eldridge (1976) against Goldberg (1970): stakes and error risk calibrate procedu"; "1. Private interest"; "benefits, license, liberty"; "Goldberg: subsistence = high"; "2. Error risk"; "wrongful deprivation + value"; "of added safeguards"; "3. Government burden"; "fiscal + administrative cost"; "Eldridge: paper review enough"; "No hearing before termination in Eldridge; hearing required in Goldberg"; "same test, different weights: 1970 to 1976 is 6 years"; "Enforcement discretion (Chaney, 1985): refusals to act are presumptively unrevie".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### administrative_law_agencies-fig4 → `administrative_law_agencies-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Doctrine timeline from Skidmore (1944) through the 40-year Chevron era (1984 to 2024), with Auer (1997), Kisor (2019), West Virginia (2022), and Loper Bright (2024).".
Meaning: Interpretation timeline: Skidmore 1944, Chevron 1984, Auer 1997, Kisor 2019, West Virginia 2022, Loper Bright 2024
Must show (exact spelling, values, and units): "Eighty years of interpretation doctrine in six dates"; "Skidmore 1944, Chevron 1984 to 2024 (40 years), Auer 1997, Kisor 2019"; "Skidmore"; "1944"; "Chevron"; "1984"; "Auer"; "1997"; "Kisor"; "2019"; "W. Virginia"; "2022"; "Loper Bright"; "2024"; "Chevron era: 2024 - 1984 = 40 years; Auer to Kisor: 2019 - 1997 = 22 years"; "after 2024: courts decide meaning de novo; agency views persuade under Skidmore".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### administrative_law_agencies-fig5 → `administrative_law_agencies-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The review ladder: de novo for law after Loper Bright, arbitrary-and-capricious hard look for policy under State Farm, substantial evidence for formal fact-finding.".
Meaning: Standards of review ladder: de novo for law, arbitrary and capricious for policy, substantial evidence for formal facts, over State Farm and Regents
Must show (exact spelling, values, and units): "Standards ladder: law de novo, policy hard look"; "standing (Lujan 1992) and finality (Bennett 1997) open the courthouse door"; "Questions of law: de novo (Loper Bright)"; "court decides meaning independently"; "Policy judgments: arbitrary and capricious"; "State Farm hard look on the record"; "Formal facts: substantial evidence"; "whole record, sections 554 and 556 trials"; "Census pretext fails (2019); DACA rescission fails hard look (2020): reasons mus"; "State Farm 1983 to census decision 2019 spans 36 years of hard-look review".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### administrative_law_agencies-fig6 → `administrative_law_agencies-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Two structures, opposite fates: the five-member FTC with 7-year terms and a 3-seat party cap keeps for-cause protection; a single removable-at-will director follows Seila Law.".
Meaning: Agency structure comparison: FTC 5 commissioners 7-year terms party cap 3 under Humphrey 1935, versus single director removable at will after Seila Law 2020
Must show (exact spelling, values, and units): "Structure decides control: commission versus single director"; "Humphrey's Executor 1935 protects the FTC; Seila Law 2020 ends single-director i"; "multimember commission"; "FTC"; "5 commissioners, 7-year terms, at most 3 of one party"; "for-cause protection upheld (1935)"; "one seat expires every 7/5 = 1.4 years on average"; "single director"; "Director"; "one-person executive agency"; "removable at will (2020)"; "1935 to 2020 spans 85 years"; "ALJs are officers, appointed by President, court, or department head (Lucia, 201".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Advertising and Persuasive Communication · Anthocyan AI Lessons

File: `lessons/advertising_communications_copy.html` · Subject: Journalism &amp; Communication · Static figures: 6

### advertising_communications_copy-fig1 → `advertising_communications_copy-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Paid impressions by job at a $15 CPM: inform (launch) 800,000, persuade (growth) 650,000 and remind (always-on) 300,000. The same rate buys different volumes because each life stage sets a different budget.".
Meaning: Paid impressions by advertising job: inform launch 800000, persuade growth 650000, remind always-on 300000
Must show (exact spelling, values, and units): "Same rate, three jobs: impressions bought"; "At a \$15 CPM, each \$1,000 buys about 67,000 impressions"; "Inform (launch)"; "800,000"; "Persuade (growth)"; "650,000"; "Remind (always-on)"; "300,000"; "Launch buys the most contacts because the job is awareness; remind buys fewer, s"; "Impressions = budget / CPM x 1000. \$12,000 at \$15 CPM = 800,000 impressions.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### advertising_communications_copy-fig2 → `advertising_communications_copy-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Nested reach from 1,680,000 impressions over an 800,000-person universe: 480,000 people reached at least once (60%), 310,000 at least three times and 185,000 at least five times. Frequency is bought with reach.".
Meaning: Nested reach counts: 480000 people reached at least once, 310000 at least three times, 185000 at least five times, from 1680000 impressions
Must show (exact spelling, values, and units): "Reach nests: fewer people see it often"; "Universe 800,000 people; 1,680,000 impressions (frequency 3.5 on those reached)"; "Reached 1+ times"; "480,000"; "Reached 3+ times"; "310,000"; "Reached 5+ times"; "185,000"; "Reach 480,000 = 60% of the universe; GRP = 60 x 3.5 = 210."; "Frequency 3.5 = 1,680,000 impressions / 480,000 people reached.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### advertising_communications_copy-fig3 → `advertising_communications_copy-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Annotated advertisement anatomy: headline (the promise), body (proof and benefit) and call to action (one next step). Variant B earned a 2.0% CTR against 1.2% for variant A on the same 240,000 impressions.".
Meaning: Annotated advertisement anatomy with headline, proof and call to action; variant B earns 2.0 percent click rate against 1.2 percent for variant A on 240000 impressions
Must show (exact spelling, values, and units): "Anatomy of an ad that earns the click"; "Both variants ran 240,000 impressions; only the copy changed"; "HEADLINE — the promise"; "earns attention in under two seconds"; "BODY — proof and benefit"; "numbers, demonstration, guarantee"; "CALL TO ACTION — one next step"; "Try it — free returns for 30 days"; "Variant A CTR 1.2%"; "2,880 clicks / 240,000"; "Variant B CTR 2.0%"; "4,800 clicks / 240,000"; "+67% clicks, same spend"; "Clearer headline + proof"; "line under the CTA."; "CTR = clicks / impressions. Better copy lowers cost per click with no extra spen"; "At \$9,600 cost: variant A pays \$3.33 per click, variant B pays \$2.00.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### advertising_communications_copy-fig4 → `advertising_communications_copy-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Cost per acquisition by channel for the same offer: search $95 ($9,500 for 100 conversions), social $150 ($18,000 for 120) and display $210 ($12,600 for 60). Budget follows incremental CPA, not the cheapest impression.".
Meaning: Cost per acquisition by channel: search 95 dollars, social 150 dollars, display 210 dollars
Must show (exact spelling, values, and units): "What one conversion costs, by channel"; "Same offer, same month; CPA = spend / conversions"; "Search CPA"; "$95"; "Social CPA"; "$150"; "Display CPA"; "$210"; "Search $9,500 / 100 = $95. Social $18,000 / 120 = $150. Display $12,600 / 60 = $"; "Move the next dollar to the cheapest incremental conversion, not the cheapest he".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### advertising_communications_copy-fig5 → `advertising_communications_copy-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Engagement rate by creative type on matched audience and spend: demonstration 7.0%, story 5.8%, celebrity 4.1% and price-only 3.2%. Showing the product working earns the strongest response.".
Meaning: Engagement rate by creative type: demonstration 7.0 percent, story 5.8 percent, celebrity 4.1 percent, price-only 3.2 percent
Must show (exact spelling, values, and units): "Creative type moves engagement"; "Engagements / impressions, same audience and spend per cell"; "Demonstration"; "7.0%"; "Story"; "5.8%"; "Celebrity"; "4.1%"; "Price-only"; "3.2%"; "Showing the product working beats shouting the price: 6,300 / 90,000 = 7.0%."; "Refresh creative before wear-out turns attention into irritation.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### advertising_communications_copy-fig6 → `advertising_communications_copy-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 A/B test on 100,000 visitors per variant: control A converts at 2.0% (2,000 buyers) and variant B at 2.6% (2,600 buyers), a 30% lift worth 600 extra buyers per 100,000 visitors.".
Meaning: A B test bars: control A converts at 2.0 percent, variant B at 2.6 percent, a 30 percent lift on 100000 visitors each
Must show (exact spelling, values, and units): "A/B test: lift must beat noise"; "100,000 visitors per variant; conversion = buyers / visitors"; "Control A — 2.0%"; "2,000 buyers"; "Variant B — 2.6%"; "2,600 buyers"; "Lift = (2.6 - 2.0) / 2.0 = +30%"; "+600 buyers per 100,000 visitors; at \$450 average order, +\$270,000 revenue."; "Randomise visitors, pre-set the sample size, and do not stop on the first spike.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aerodynamics &amp; Lift · Anthocyan AI Lessons

File: `lessons/aerodynamics_lift.html` · Subject: Physics · Static figures: 8

### aerodynamics_lift-fig1 → `aerodynamics_lift-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Airfoil anatomy: chord, camber, thickness, and the angle of attack against the relative wind.".
Meaning: Airfoil anatomy: chord, camber, thickness, and the angle of attack against the relative wi
Must show (exact spelling, values, and units): "Airfoil anatomy: chord, camber, thickness"; "leading edge"; "trailing edge"; "chord c"; "camber 4% c"; "thickness 12% c"; "relative wind"; "angle of attack 6 deg"; "upper surface: suction side; lower surface: pressure side".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerodynamics_lift-fig2 → `aerodynamics_lift-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Bernoulli suction on the upper surface and the circulation swirl that speeds it up.".
Meaning: Bernoulli suction on the upper surface and the circulation swirl that speeds it up.
Must show (exact spelling, values, and units): "Faster air on top means lower pressure"; "fast flow 75 m/s"; "slow flow 55 m/s"; "suction: Cp = -1.5"; "pressure: Cp = +0.5"; "circulation Gamma"; "swirl speeds the top, slows the bottom; Bernoulli does the rest".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerodynamics_lift-fig3 → `aerodynamics_lift-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 The lift curve: linear rise of lift coefficient with angle of attack, peak, and stall.".
Meaning: The lift curve: linear rise of lift coefficient with angle of attack, peak, and stall.
Must show (exact spelling, values, and units): "Lift curve: CL against angle of attack"; "angle of attack (deg)"; "CL"; "-4"; "4"; "12"; "20"; "0"; "1.0"; "2.0"; "CLmax 1.6 at 15 deg"; "slope 0.10 per deg"; "stall drop"; "zero-lift -2 deg".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerodynamics_lift-fig4 → `aerodynamics_lift-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Pressure distribution around the section and the downwash left in the wake.".
Meaning: Pressure distribution around the section and the downwash left in the wake.
Must show (exact spelling, values, and units): "Pressure map and downwash wake"; "suction peak Cp -3.0"; "lower surface Cp +0.4"; "downwash w"; "freestream q 2205 Pa"; "L equals mass flow times downwash: L = m-dot w".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerodynamics_lift-fig5 → `aerodynamics_lift-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Wingtip vortices and the induced drag penalty of making lift.".
Meaning: Wingtip vortices and the induced drag penalty of making lift.
Must show (exact spelling, values, and units): "Wingtip vortices seen from behind"; "wing span b"; "left vortex"; "right vortex"; "downwash sheet"; "CD,i = CL squared / (pi e AR)"; "glider AR 30 beats fighter AR 3; winglets calm the tips".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerodynamics_lift-fig6 → `aerodynamics_lift-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Boundary layer growth from laminar to turbulent flow, separation, and stall.".
Meaning: Boundary layer growth from laminar to turbulent flow, separation, and stall.
Must show (exact spelling, values, and units): "Boundary layer: attached, then separated"; "wing surface"; "laminar: thin, smooth"; "turbulent: thick, tough"; "separated: reversed"; "stall: lift lost"; "adverse pressure gradient stops tired air; turbulence delays the break".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerodynamics_lift-fig7 → `aerodynamics_lift-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Flaps and slats reshaping the airfoil for slow, high-lift flight.".
Meaning: Flaps and slats reshaping the airfoil for slow, high-lift flight.
Must show (exact spelling, values, and units): "High-lift layout for landing"; "flap 35 deg"; "slat open"; "slot flow"; "CLmax 1.6 clean, 2.8 with flaps plus slats"; "more camber plus area: Vstall falls from 28 to 21 m/s"; "small flap: climb; full flap: steep slow landing".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aerodynamics_lift-fig8 → `aerodynamics_lift-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 The lift equation at work: lift rising with the square of airspeed.".
Meaning: The lift equation at work: lift rising with the square of airspeed.
Must show (exact spelling, values, and units): "Lift grows with speed squared"; "airspeed (m/s)"; "L (N)"; "0"; "30"; "60"; "8820"; "17640"; "30 m/s: 4410 N"; "60 m/s: 17640 N"; "double speed, quadruple lift"; "S 16 m2, CL 0.5, sea level".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Agatha Christie: The Queen of Crime · Anthocyan AI Lessons

File: `lessons/agatha_christie_mystery.html` · Subject: Literature · Static figures: 6

### agatha_christie_mystery-fig1 → `agatha_christie_mystery-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 From Styles (1920) to Curtain (1975): Poirot's life brackets the Queen's reign.".
Meaning: Timeline of Christie's career milestones
Must show (exact spelling, values, and units): "Fifty-five years of murder: the Christie arc"; "1920"; "Styles: Poirot"; "debuts"; "1926"; "Roger Ackroyd"; "+ disappearance"; "1934–39"; "Orient Express,"; "And Then None"; "1952"; "Mousetrap"; "opens"; "1975"; "Curtain:"; "Poirot dies"; "66 novels · 14 collections · 2B+ copies · Dame Commander 1971".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agatha_christie_mystery-fig2 → `agatha_christie_mystery-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Order arranges the facts, method compares the lies, the drawing room delivers the truth.".
Meaning: Poirot portrait diagram of order and method
Must show (exact spelling, values, and units): "Anatomy of Poirot: order, method, moustache"; ""the little grey cells""; "ORDER"; "facts arranged"; "METHOD"; "lies compared"; "REVEAL"; "drawing room"; "Belgian · vain · kind · always right — 1920 Styles → 1975 Curtain".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agatha_christie_mystery-fig3 → `agatha_christie_mystery-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Suspects map to village types; the closest parallel predicts the culprit.".
Meaning: Miss Marple matching suspects to village types
Must show (exact spelling, values, and units): "The village index: every suspect has a parallel"; "MARPLE"; "knitting..."; "the Colonel"; "= Major Bates (bluff)"; "the ingénue"; "= Lily Prince (schemer)"; "the vicar??"; "= Rev. Fallow (weak)"; "The red match is the tell: weakness + opportunity = the village verdict".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agatha_christie_mystery-fig4 → `agatha_christie_mystery-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Lie, quarrel, missing hour: two dissolve into side-secrets; one was the murder all along.".
Meaning: Clues versus herrings sorting diagram
Must show (exact spelling, values, and units): "Same facts, two sorts: herring or clue?"; "the lie"; ""I was in bed" ✗"; "the quarrel"; "threatened at dinner"; "the missing hour"; "no alibi 8–9"; "hid a romance"; "HERRING →"; "over money, not murder"; "moved the body!"; "CLUE ✓"; "All three look guilty on page 100; only the hour matters on page 280".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agatha_christie_mystery-fig5 → `agatha_christie_mystery-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Narrator-killer, everybody-killer, vanishing killer: three frames broken, zero facts hidden.".
Meaning: The three great tricks compared
Must show (exact spelling, values, and units): "Three tricks, one principle: the frame lies, facts don't"; "ACKROYD 1926"; "narrator = killer"; ""I did what little"; "had to be done""; "true sentences,"; "missing minutes"; "ORIENT 1934"; "ALL 12 stabbed"; "12 wounds,"; "12 jurors,"; "1 Armstrong verdict"; "Poirot offers 2 tales"; "NONE 1939"; "killer fakes death"; "10 → 0 by rhyme,"; "no detective,"; "bottle confession"; "Each violates who tells, who kills, or who survives — never what was shown".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agatha_christie_mystery-fig6 → `agatha_christie_mystery-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Readers move circle to reveal; authors move reveal to circle — design flows backwards.".
Meaning: Five-joint blueprint of a whodunit
Must show (exact spelling, values, and units): "Build backwards from the reveal"; "CIRCLE"; "closed cast"; "MOTIVES"; "one each"; "TIMETABLE"; "one break"; "HERRINGS"; "REVEAL"; "write FIRST"; "design flows ← backwards from the reveal"; "Readers travel left → right; authors build right → left".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: AI Ethics, Bias and Fairness · Anthocyan AI Lessons

File: `lessons/ai_ethics_bias_fairness.html` · Subject: Data Science &amp; Artificial Intelligence · Static figures: 6

### ai_ethics_bias_fairness-fig1 → `ai_ethics_bias_fairness-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Confusion matrix for 800 applicants (TP 120, FP 60, FN 80, TN 540): TPR 60%, FPR 10%, precision 66.7%, accuracy 82.5%, showing how one overall number can hide a 40% rejection rate among the qualified.".
Meaning: Confusion matrix for 800 applicants: TP 120, FP 60, FN 80, TN 540, with TPR 60 percent, FPR 10 percent, precision 66.7 percent
Must show (exact spelling, values, and units): "One matrix, four denominators"; "800 applicants; 200 truly qualified (prevalence 25%)"; "TP 120"; "qualified, approved"; "FP 60"; "unqualified, approved"; "FN 80"; "qualified, rejected"; "TN 540"; "unqualified, rejected"; "TPR 120/200 = 60% · FPR 60/600 = 10% · PPV 120/180 = 66.7% · accuracy 660/800 = "; "accuracy hides that 40% of qualified applicants were rejected".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ai_ethics_bias_fairness-fig2 → `ai_ethics_bias_fairness-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Precision bars at identical TPR 80% and FPR 20%: base rate 40% yields PPV 72.7% while base rate 20% yields PPV 50%, so equality of odds and predictive parity cannot both hold.".
Meaning: Precision bars at equal TPR 80 percent and FPR 20 percent: base rate 40 percent gives PPV 72.7 percent, base rate 20 percent gives PPV 50 percent
Must show (exact spelling, values, and units): "Equal errors, unequal precision"; "TPR 80% and FPR 20% in both groups; only base rates differ"; "PPV 72.7%"; "base rate 40%"; "PPV 50%"; "base rate 20%"; "equality of odds holds, predictive parity fails by 22.7 points".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ai_ethics_bias_fairness-fig3 → `ai_ethics_bias_fairness-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Euclidean distance from feature differences 0.3 and 0.4 is sqrt(0.09 + 0.16) = 0.5 (the scaled 3-4-5 triangle); with Lipschitz constant 1 the outcome gap may be at most 0.5.".
Meaning: Right triangle with legs 0.3 and 0.4 and hypotenuse 0.5 showing Euclidean distance sqrt of 0.09 plus 0.16
Must show (exact spelling, values, and units): "Similarity is a distance you must defend"; "two feature differences 0.3 and 0.4 (the 3-4-5 triangle, scaled)"; "diff 0.3"; "diff 0.4"; "d = sqrt(0.09+0.16) = 0.5"; "with L = 1, outcome gap at most 0.5: scores 0.62 vs 0.90 (gap 0.28) pass this pa".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ai_ethics_bias_fairness-fig4 → `ai_ethics_bias_fairness-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Raw rows 800 (A) and 200 (B) reweighted to 500 effective rows each (weights 0.625 and 2.5), while positive rates remain 40% and 20%, showing exactly what reweighting can and cannot repair.".
Meaning: Grouped bars: raw rows Group A 800 Group B 200, weighted effective rows 500 each, with weights 0.625 and 2.5
Must show (exact spelling, values, and units): "Reweighting equalizes counts, not labels"; "target 500 effective rows per group"; "800"; "A raw"; "200"; "B raw"; "500 (x0.625)"; "A weighted"; "500 (x2.5)"; "B weighted"; "weighted positives: A 200 of 500 (40%), B 100 of 500 (20%) — the label gap survi".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ai_ethics_bias_fairness-fig5 → `ai_ethics_bias_fairness-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 At cutoff 0.50, Group A shows TPR 80% / FPR 20% against Group B at 60% / 10%; lowering Group B to 0.35 gives 79% / 19%, closing both gaps to about 1 point (near-equalized odds).".
Meaning: Grouped bars: Group A at cutoff 0.5 TPR 80 FPR 20, Group B at 0.5 TPR 60 FPR 10, Group B at 0.35 TPR 79 FPR 19
Must show (exact spelling, values, and units): "One cutoff gap, closed by a second cutoff"; "TPR (dark) and FPR (light) in percent; Group B moves from 0.50 to 0.35"; "80 / 20"; "A @ 0.50"; "60 / 10"; "B @ 0.50"; "79 / 19"; "B @ 0.35"; "TPR gap 20 → 1 point and FPR gap 10 → 1 point: near-equalized odds".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ai_ethics_bias_fairness-fig6 → `ai_ethics_bias_fairness-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Selection rates 30% (240 of 800) and 20% (110 of 550) give impact ratio 66.7%, below the 80% four-fifths line (24%); a 3-point audit margin needs n = 1068.".
Meaning: Selection rate bars 30 percent for Group A and 20 percent for Group B with impact ratio 66.7 percent below the 80 percent four-fifths line, audit sample 1068
Must show (exact spelling, values, and units): "The audit flags what the average hides"; "selection rates by group; impact ratio 20/30 = 66.7%"; "A: 30%"; "240 of 800"; "B: 20%"; "110 of 550"; "four-fifths line at 80% of 30% = 24%"; "66.7% is below 80%: adverse-impact flag; audit n = 1068 for a 3-point margin".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Air Navigation and Charts · Anthocyan AI Lessons

File: `lessons/air_navigation_charts.html` · Subject: Aviation &amp; Aeronautics · Static figures: 6

### air_navigation_charts-fig1 → `air_navigation_charts-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Meridians converge poleward while latitude spacing stays constant at 60 NM per degree. The great circle bows toward the pole and beats the constant-bearing rhumb line.".
Meaning: Graticule segment with converging meridians, equally spaced parallels, a poleward great circle arc and a straighter rhumb line
Must show (exact spelling, values, and units): "Latitude minutes stay 60 NM; longitude minutes shrink poleward"; "meridians converge at the pole while parallels stay evenly spaced in latitude"; "70°N"; "50°N"; "30°N"; "0°"; "40°E"; "great circle (shortest)"; "rhumb line (constant bearing)"; "east-west distance per degree of longitude = 60 cos φ NM".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_navigation_charts-fig2 → `air_navigation_charts-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A sectional excerpt layers blue controlled airspace and dashed magenta Class E over visual landmarks. The rose separates true north from magnetic north by the local variation, here 12° W.".
Meaning: Mock sectional chart excerpt with blue controlled airspace, magenta dashed airspace, an airport symbol, an obstacle tower, a variation rose and a scale bar
Must show (exact spelling, values, and units): "Sectional excerpt: airspace, aerodrome, obstacle and variation rose"; "KXYZ 1245"; "hard surface, lights"; "tower 2100"; "CLASS B (blue)"; "CLASS E (magenta, dashed)"; "TN"; "MN 12°W"; "0"; "10"; "20 NM"; "1:500,000 SECTIONAL"; "latitude ticks on the edge: 1 tick = 1 minute = 1 NM at any scale".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_navigation_charts-fig3 → `air_navigation_charts-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 The wind triangle adds the air vector (heading 015 at 120 kt) and the wind vector (from 090 at 30 kt) to give the ground vector (course 360 at 116 kt). The correction angle closes the triangle.".
Meaning: Wind triangle vectors: true airspeed along heading 015, wind from the east, and groundspeed along course 360, with a 14.5 degree wind correction angle
Must show (exact spelling, values, and units): "Wind triangle: course 360, wind 090/30, TAS 120 kt"; "heading 015 into the wind; groundspeed 116 kt along course"; "GS 116 kt"; "course 360"; "TAS 120 kt"; "heading 015"; "wind 090/30"; "WCA 14.5°"; "air vector + wind vector = ground vector".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_navigation_charts-fig4 → `air_navigation_charts-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Radials spread outward from the VOR like spokes; the 135 radial places the aircraft southeast of the station. DME 25 NM fixes the range along that spoke, corrected from slant to ground distance.".
Meaning: VOR station with radials 045, 135 and 270, an aircraft on the 135 radial at DME 25 nautical miles inbound, and a 25 nautical mile DME arc
Must show (exact spelling, values, and units): "VOR radials and DME: polar position from one station"; "aircraft on the 135 radial, DME 25 NM, inbound (TO)"; "VOR"; "045°"; "270°"; "135° radial"; "aircraft"; "DME 25 NM"; "radial = bearing FROM station · DME = slant range · TO/FROM = along the radial".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_navigation_charts-fig5 → `air_navigation_charts-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 With satellites spread around the sky (left) the error stays a small circle; with a clustered constellation (right) the same ranging error stretches into a long ellipse along the weak direction (HDOP 4.0).".
Meaning: Two satellite geometry panels: good geometry with satellites spread around the receiver and a small error circle, poor geometry with clustered satellites and an elongated error ellipse
Must show (exact spelling, values, and units): "Satellite geometry: spread sky shrinks the error ellipse"; "GOOD GEOMETRY"; "POOR GEOMETRY"; "HDOP 1.2"; "HDOP 4.0"; "satellites all around"; "satellites clustered"; "same UERE, different DOP: geometry decides how big the error grows".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_navigation_charts-fig6 → `air_navigation_charts-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Bearings 060° from A and 300° from B cross at the fix. Symmetry puts it 20 NM east of A; the 060° line then fixes it 34.6 NM north, exactly 40 NM from either station.".
Meaning: Two-station bearing fix: stations A and B 40 nautical miles apart, bearings 060 and 300 intersect at a fix 34.6 nautical miles north of the baseline midpoint
Must show (exact spelling, values, and units): "Fix from two bearings: 060 from A and 300 from B"; "stations 40 NM apart; fix 40 NM from each station"; "A"; "B"; "FIX"; "060°"; "300°"; "20 NM"; "34.6 NM"; "range from A = 40 NM on bearing 060 (20 east, 34.6 north)"; "baseline A–B = 40 NM".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Alcohols and Carbonyl Compounds · Anthocyan AI Lessons

File: `lessons/alcohols_carbonyls.html` · Subject: Chemistry · Static figures: 8

### alcohols_carbonyls-fig1 → `alcohols_carbonyls-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The three alcohol classes side by side: ethanol (one carbon neighbor, primary), propan-2-ol (two neighbors, secondary), and 2-methylpropan-2-ol (three neighbors, tertiary).".
Meaning: The three alcohol classes side by side: ethanol (one carbon neighbor, primary), propan-2-o
Must show (exact spelling, values, and units): "Alcohol classes: count carbons on the C-OH carbon"; "PRIMARY"; "ethanol"; "CH3 - CH2 - OH"; "1"; "1 C neighbor"; "RCH2OH"; "SECONDARY"; "propan-2-ol"; "CH3 - CH(OH) - CH3"; "2"; "2 C neighbors"; "R2CHOH"; "TERTIARY"; "2-methylpropan-2-ol"; "(CH3)3C - OH"; "3"; "3 C neighbors"; "R3COH"; "class predicts oxidation: aldehyde + acid, ketone, or no reaction".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alcohols_carbonyls-fig2 → `alcohols_carbonyls-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Bar chart of boiling points at equal molar mass: ethane (-89), dimethyl ether (-24), ethanol (78), and butan-1-ol (118 degrees C), showing the hydrogen-bonding premium.".
Meaning: Bar chart of boiling points at equal molar mass: ethane (-89), dimethyl ether (-24), ethan
Must show (exact spelling, values, and units): "Hydrogen bonding raises boiling points (deg C)"; "-100"; "-40"; "20"; "80"; "130"; "-89"; "ethane"; "dispersion only"; "-24"; "dimethyl ether"; "dipole, no donation"; "78"; "ethanol"; "H-bond network"; "118"; "butan-1-ol"; "longer chain"; "ethanol vs ether: same mass 46 g/mol, gap of 102 degrees".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alcohols_carbonyls-fig3 → `alcohols_carbonyls-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 A pKa scale from 8 to 20 marking phenol (10), water (15.7), ethanol (16), and tert-butanol (18), with the sodium-plus-alcohol reaction giving an alkoxide and hydrogen.".
Meaning: A pKa scale from 8 to 20 marking phenol (10), water (15.7), ethanol (16), and tert-butanol
Must show (exact spelling, values, and units): "Alcohol acidity: the pKa scale"; "stronger acid"; "weaker acid"; "phenol 10"; "water 15.7"; "ethanol 16"; "tert-butanol 18"; "8"; "20"; "2 ROH + 2 Na gives 2 RO- Na+ + H2"; "alkoxide ion (conjugate base) + hydrogen gas"; "phenol is 10^6 times more acidic than ethanol".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alcohols_carbonyls-fig4 → `alcohols_carbonyls-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The oxidation ladder flowchart: primary alcohol to aldehyde (PCC) to carboxylic acid (dichromate), secondary alcohol to ketone, and tertiary alcohol with no reaction.".
Meaning: The oxidation ladder flowchart: primary alcohol to aldehyde (PCC) to carboxylic acid (dich
Must show (exact spelling, values, and units): "The oxidation ladder: reagent decides the rung"; "primary"; "RCH2OH"; "PCC"; "aldehyde"; "RCHO"; "[O]"; "carboxylic acid"; "RCOOH"; "hot Cr2O7"; "secondary"; "R2CHOH"; "ketone"; "R2CO"; "stops here: one rung only"; "tertiary"; "R3COH"; "NO REACTION"; "no H on the C-OH carbon"; "color clue: orange Cr2O7 turns green Cr3+ ; purple MnO4 fades".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alcohols_carbonyls-fig5 → `alcohols_carbonyls-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The polarized carbonyl bond: trigonal planar carbon with 120-degree angles, a C=O length of 121 pm, partial charges, and the dipole arrow pointing toward oxygen.".
Meaning: The polarized carbonyl bond: trigonal planar carbon with 120-degree angles, a C=O length o
Must show (exact spelling, values, and units): "The polarized carbonyl bond C=O"; "C"; "O"; "R"; "R / H"; "delta+ electrophile"; "delta- nucleophile"; "121 pm, 745 kJ/mol"; "dipole"; "bond angles 120 deg"; "trigonal planar, sp2"; "propanone: 2.88 D"; "water is only 1.85 D"; "nucleophiles attack C ; electrophiles and H+ bind O ; IR 1715 cm-1".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alcohols_carbonyls-fig6 → `alcohols_carbonyls-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Test-result table for aldehydes versus ketones: Tollens (silver mirror or none), Fehling (brick-red precipitate or none), iodoform (yellow crystals for ethanal and methyl ketones), and 2,4-DNPH (orange precipitate for both).".
Meaning: Test-result table for aldehydes versus ketones: Tollens (silver mirror or none), Fehling (
Must show (exact spelling, values, and units): "Aldehyde vs ketone: four classic tests"; "ALDEHYDE RCHO"; "KETONE R2CO"; "Tollens"; "[Ag(NH3)2]+"; "silver mirror"; "POSITIVE"; "stays clear"; "NEGATIVE"; "Fehling"; "Cu(II), blue"; "brick-red Cu2O"; "stays blue"; "Iodoform"; "I2 / NaOH"; "yellow CHI3"; "ethanal only"; "methyl ketones"; "2,4-DNPH"; "Brady reagent"; "orange ppt"; "rule of thumb:"; "DNPH+ and"; "Tollens- means"; "KETONE"; "ppt = precipitate ; warm gently for Tollens, Fehling, and iodoform".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alcohols_carbonyls-fig7 → `alcohols_carbonyls-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Esterification of ethanoic acid with ethanol: the balanced equilibrium with Kc = 4 and a conversion bar showing 0.67 M ester formed from 1.00 M of each reactant.".
Meaning: Esterification of ethanoic acid with ethanol: the balanced equilibrium with Kc = 4 and a c
Must show (exact spelling, values, and units): "Esterification equilibrium: Kc = 4"; "ethanoic acid"; "CH3COOH"; "+"; "ethanol"; "CH3CH2OH"; "&lt;--&gt;"; "conc H2SO4"; "ethyl ethanoate"; "pear drops"; "water"; "H2O"; "Kc = [ester][water] / [acid][alcohol] = 4.0"; "start: 1.00 M each"; "ester 0.67 M"; "equilibrium: two-thirds converted"; "remove water or add excess reactant to push further"; "reverse with NaOH is saponification: soap + alcohol".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alcohols_carbonyls-fig8 → `alcohols_carbonyls-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 A four-step synthesis map from ethene to ethyl ethanoate with reagents at each arrow, plus the fermentation side route from glucose with its 511 g theoretical yield.".
Meaning: A four-step synthesis map from ethene to ethyl ethanoate with reagents at each arrow, plus
Must show (exact spelling, values, and units): "Synthesis map: ethene to ethyl ethanoate"; "ethene"; "C2H4"; "steam"; "H3PO4"; "ethanol"; "C2H5OH"; "PCC"; "ethanal"; "CH3CHO"; "Cr2O7"; "ethanoic acid"; "CH3COOH"; "EtOH, H2SO4"; "ethyl ethanoate"; "pear-drop ester"; "SIDE ROUTE: fermentation"; "C6H12O6 gives 2 C2H5OH + 2 CO2"; "yeast, stalls near 15% alcohol"; "1.00 kg glucose gives 511 g ethanol"; "435 g at 85% yield ; 70% ethanol disinfects"; "hazard: methanol"; "blinds via"; "methanoic acid".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: The American Civil War · Anthocyan AI Lessons

File: `lessons/american_civil_war_history.html` · Subject: History · Static figures: 6

### american_civil_war_history-fig1 → `american_civil_war_history-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Bars compare 23 Union states with 11 seceded states in April 1861. Four slave states stayed, so secession was a Southern choice, not a unanimous South.".
Meaning: Bars compare 23 Union states with 11 seceded states of 34 in April 1861
Must show (exact spelling, values, and units): "Eleven states seceded of thirty-four"; "southern declarations named slavery and its protection as the cause"; "23 states"; "stayed in Union"; "11 states"; "seceded by Apr 1861"; "11 / 34 ≈ 32% left · 23 / 34 ≈ 68% stayed · Fort Sumter: 12 April 1861".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_civil_war_history-fig2 → `american_civil_war_history-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Union and Confederate population and soldiers served. Confederate records are incomplete, so the 1.0 million served figure is approximate.".
Meaning: Grouped bars compare Union and Confederate population and soldiers served
Must show (exact spelling, values, and units): "The North held more than twice the manpower"; "population in 1860 and soldiers served, 1861-1865 (millions, approximate)"; "22M"; "Union people"; "9M"; "Confed. people"; "2.2M"; "Union served"; "1.0M"; "Confed. served"; "ratios ≈ 2.4 to 1 in people and ≈ 2.2 to 1 in soldiers — yet the war lasted four".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_civil_war_history-fig3 → `american_civil_war_history-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Timeline from contraband in May 1861 to mass Black enlistment in 1863. Each step widened freedom and Union manpower.".
Meaning: Timeline from contraband decision in May 1861 to Black enlistment in 1863
Must show (exact spelling, values, and units): "From contraband to Black soldiers"; "enslaved people pressed Union policy forward at every step"; "May 1861"; "contraband"; "Apr 1862"; "D.C. freedom"; "Sep 1862"; "preliminary"; "Jan 1863"; "proclamation"; "1863"; "180k served"; "freedom advanced by flight, law, proclamation and service — not by one order alo"; "Sep 22, 1862 → Jan 1, 1863 = 101 days · about 180,000 U.S. Colored Troops".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_civil_war_history-fig4 → `american_civil_war_history-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Schematic of the dual 1863 turning point. Gettysburg stopped Lee in the east days before Vicksburg split the Confederacy in the west.".
Meaning: Schematic map of Lee invasion to Gettysburg and Grant at Vicksburg in 1863
Must show (exact spelling, values, and units): "1863 turning point: east repelled, west cut"; "schematic only — not to scale"; "WEST · Mississippi"; "Vicksburg falls"; "Jul 4 · about 29,500 paroled"; "EAST · Pennsylvania"; "Lee repelled"; "Gettysburg Jul 1-3"; "Confederacy cut in two along the Mississippi · strategic initiative passes north".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_civil_war_history-fig5 → `american_civil_war_history-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Schematic route of Sherman's March to the Sea. The dashed line shows direction, not terrain. The corridor of destruction fed Union armies and broke Confederate supply.".
Meaning: Schematic route of Sherman march from Atlanta to Savannah November to December 1864
Must show (exact spelling, values, and units): "Sherman marches Atlanta to Savannah"; "November 15 to December 21, 1864 · schematic only — not to scale"; "Atlanta"; "taken Sep 2, 1864"; "Savannah"; "reached Dec 21, 1864"; "about 285 miles in 36 days ≈ 7.9 miles per day · army lived off the country"; "railroads, mills and stores destroyed along a corridor about 60 miles wide".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_civil_war_history-fig6 → `american_civil_war_history-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Ratification timeline for the Reconstruction Amendments. Text promised abolition, citizenship and voting rights. Jim Crow showed how far practice fell short.".
Meaning: Timeline of Thirteenth Fourteenth and Fifteenth Amendments 1865 1868 1870
Must show (exact spelling, values, and units): "Three amendments remade citizenship"; "ratified 1865, 1868 and 1870 — enforcement lagged behind text"; "1865 · 13th"; "abolishes slavery"; "1868 · 14th"; "citizenship, protection"; "1870 · 15th"; "vote protected"; "1865 → 1877 = 12 years from freedom to federal withdrawal"; "about 620,000 dead (traditional) · about 750,000 (modern) · population 31.4 mill".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Ancient Egypt: Civilization of the Nile · Anthocyan AI Lessons

File: `lessons/ancient_egypt_civilization.html` · Subject: History · Static figures: 6

### ancient_egypt_civilization-fig1 → `ancient_egypt_civilization-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Valley cross-section: desert plateau never floods, basin fields behind dikes catch the inundation and silt, and the channel drains back before sowing.".
Meaning: Cross-section of the Nile valley showing desert plateau, basin fields behind dikes, river channel and flood levels
Must show (exact spelling, values, and units): "One valley, three worlds: plateau, floodplain, channel"; "basin irrigation holds the flood on fields, then drains for sowing"; "desert plateau"; "basin fields"; "behind dikes"; "silt + moisture"; "Nile"; "dike crest — flood held here for weeks"; "low water in Shemu · flood crest several metres higher in Akhet"; "floodplain often 5–20 km wide between deserts that never flood".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_egypt_civilization-fig2 → `ancient_egypt_civilization-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Three experiments in stone: Djoser's stepped stack, Sneferu's Bent Pyramid with its eased upper slope, and Khufu's true smooth pyramid at Giza.".
Meaning: Side profiles of Step Pyramid, Bent Pyramid and Great Pyramid with heights
Must show (exact spelling, values, and units): "Learning to build smooth: step, bent, true"; "side profiles, heights labelled (great pyramid 146.6 m = 280 cubits)"; "Step Pyramid"; "Djoser, Saqqara · 62.5 m"; "Bent Pyramid"; "Sneferu · 54° easing to 43°"; "Great Pyramid"; "Khufu, Giza · 146.6 m"; "base 230.4 m (440 cubits) · slope about 51°50′ · about 2.3 million blocks".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_egypt_civilization-fig3 → `ancient_egypt_civilization-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Schematic reach of the New Kingdom: Nubian gold to the south, Punt voyages across the Red Sea, and Levantine campaigns to Megiddo and Kadesh, closing with the Hittite treaty of about 1259 BCE.".
Meaning: Schematic map of Egyptian trade and empire routes to Nubia, Punt, Byblos and the Levant
Must show (exact spelling, values, and units): "Reach and routes (schematic, not to scale)"; "north is up · Nile vertical · sea routes dashed"; "Nile valley"; "Nile"; "Delta · Memphis"; "Thebes · Karnak"; "Nubia — gold"; "Red Sea → Punt: myrrh, ebony"; "Levant · Megiddo 1457 BCE · Kadesh 1274 BCE"; "treaty with Hittites c. 1259 BCE · empire to the Euphrates".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_egypt_civilization-fig4 → `ancient_egypt_civilization-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The weighing of the heart against Maat's feather in Spell 125, above the roughly seventy-day funerary timetable of embalming, wrapping and burial.".
Meaning: Weighing of the heart against the feather of Maat and the seventy-day embalming timeline
Must show (exact spelling, values, and units): "Judgment by balance, burial by timetable"; "heart left in the body · feather of Maat · Ammit waits below"; "heart"; "Maat"; "Spell 125: forty-two declarations · heavy heart feeds Ammit"; "about 40 days embalming"; "about 30 days wrapping"; "about 70 days from death to burial (Herodotus)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_egypt_civilization-fig5 → `ancient_egypt_civilization-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The Rhind circle rule for diameter 9: squaring 8 gives 64 against a true area near 63.6, implying pi of about 3.16 — within 0.6 percent.".
Meaning: Rhind papyrus circle area rule showing diameter 9 circle and squared side 8
Must show (exact spelling, values, and units): "Squaring the circle, the Egyptian way"; "Rhind rule: take 8/9 of the diameter, then square it"; "diameter 9"; "side 8 = 8/9 x 9"; "rule area: 8² = 64"; "true area: π x 4.5² ≈ 63.6"; "implied π ≈ 3.16"; "36 decans · Sirius heralds flood"; "civil year slips 1 day every 4 years · Sothic cycle about 1,460 years".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_egypt_civilization-fig6 → `ancient_egypt_civilization-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Timeline bands from unification to Roman annexation, with the 1,428-year gap between the last hieroglyph (394 CE) and decipherment (1822 CE).".
Meaning: Timeline from unification 3100 BCE to Roman annexation 30 BCE and decipherment 1822 CE
Must show (exact spelling, values, and units): "Three thousand years, then silence, then reading again"; "pharaonic bands above · loss and recovery below (axis breaks)"; "Old Kingdom"; "Middle"; "New Kingdom"; "Late + Ptolemaic"; "3100 BCE"; "unification &nbsp;·&nbsp; 525 BCE Persia &nbsp;·&nbsp; 332 BCE Alexander &nbsp;·"; "unread: 394 CE to 1822 CE (1,428 years)"; "1799 Rosetta Stone · 1822 Champollion"; "last hieroglyph 394 CE · last Demotic 452 CE · Philae closed c. 535 CE"; "3100 BCE to 332 BCE = 2,768 years of pharaonic kingship".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Animal Behavior and Welfare Science · Anthocyan AI Lessons

File: `lessons/animal_behavior_welfare_science.html` · Subject: Veterinary &amp; Animal Science · Static figures: 6

### animal_behavior_welfare_science-fig1 → `animal_behavior_welfare_science-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A 20-minute focal record for one sow converted to a time budget. Lying 9.0 min (45%), eating 5.0 min (25%), exploring 2.4 min (12%), standing inactive 2.0 min (10%) and bar-biting stereotypy 1.6 min (8%) sum to the full 20 minutes.".
Meaning: One sow, twenty minutes: where the time went
Must show (exact spelling, values, and units): "One sow, twenty minutes: where the time went"; "focal continuous recording, 20.0 min total, percentages of time budget"; "45%"; "Lying"; "25%"; "Eating"; "12%"; "Exploring"; "10%"; "Standing"; "Stereotypy"; "percentages sum to 100% of the 20-minute focal sample".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_behavior_welfare_science-fig2 → `animal_behavior_welfare_science-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Extinction responses to a criterion of 5 per minute for one dog trained on FR 20 (38 responses) and one on VR 20 (214 responses). Both earned 30 reinforcers for 600 responses in training, but VR training resisted extinction 5.6 times longer.".
Meaning: Partial schedules resist extinction far longer. FR 20 trained 38, VR 20 trained 214
Must show (exact spelling, values, and units): "Partial schedules resist extinction far longer"; "responses emitted in extinction before the criterion of 5 responses per minute"; "38"; "FR 20 trained"; "214"; "VR 20 trained"; "variable-ratio training took 214 / 38 = 5.6 times as many extinction responses".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_behavior_welfare_science-fig3 → `animal_behavior_welfare_science-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Hamilton arithmetic for one alarm-call allele with benefit B = 0.10 and cost C = 0.02. A full sibling (r = 0.5) gives rB = 0.050, clearing the cost; a cousin (r = 0.125) gives rB = 0.0125, which does not. The allele spreads through sibling-directed helping, not cousin-directed helping.".
Meaning: Hamilton rule: helping kin pays only past relatedness. Full sibling rB 0.050, Cousin rB 0.0125, Cost C 0.020
Must show (exact spelling, values, and units): "Hamilton rule: helping kin pays only past relatedness"; "r times B compared with cost C = 0.02 lifetime offspring equivalents"; "0.050"; "Full sibling rB"; "0.0125"; "Cousin rB"; "0.020"; "Cost C"; "sibling helping clears the cost (0.050 > 0.020); cousin helping does not (0.0125".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_behavior_welfare_science-fig4 → `animal_behavior_welfare_science-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The Five Domains model. Nutrition, environment, health and behavioral interactions converge on mental state, the domain welfare ultimately judges. Interventions are scored by their effect flowing into that center.".
Meaning: Five Domains model: nutrition, environment, health and behavioral interactions feed the mental state
Must show (exact spelling, values, and units): "Five Domains: four inputs, one mental outcome"; "Mellor model for animal welfare assessment"; "1 Nutrition"; "feed, water"; "2 Environment"; "space, climate"; "3 Health"; "disease, injury"; "4 Behavioral interactions"; "animal, human, environment"; "5 Mental state"; "the experienced outcome".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_behavior_welfare_science-fig5 → `animal_behavior_welfare_science-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Bar-biting in instantaneous scans for the same sow group before and after straw enrichment: 92 of 200 scans (46%) fell to 34 of 200 scans (17%). The 29-point drop is a 63% relative reduction, driven by occupying rooting and foraging motivation.".
Meaning: Straw enrichment cuts bar-biting scans by two thirds. Bare pen 46%, Straw pen 17%
Must show (exact spelling, values, and units): "Straw enrichment cuts bar-biting scans by two thirds"; "percent of 200 instantaneous scans showing bar-biting, one sow group"; "46%"; "Bare pen"; "17%"; "Straw pen"; "46% to 17% is a 29-point fall, a 63% relative reduction".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_behavior_welfare_science-fig6 → `animal_behavior_welfare_science-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 A 240-cattle handling audit against standard thresholds. Vocalizing 6 of 240 (2.5%) passes the 3% limit and slips 1 of 240 (0.4%) passes the 1% limit, but prodder use 30 of 240 (12.5%) fails the 5% limit by a wide margin.".
Meaning: One slaughter audit, three criteria, one failure. Vocalizing 2.5%, Prodder used 12.5%, Slips or falls 0.4%
Must show (exact spelling, values, and units): "One slaughter audit, three criteria, one failure"; "percent of 240 cattle, Grandin-style audit thresholds in the footnote"; "2.5%"; "Vocalizing"; "12.5%"; "Prodder used"; "0.4%"; "Slips or falls"; "thresholds: vocalizing at most 3%, prodder at most 5%, slips/falls at most 1%".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Anthropology and Culture · Anthocyan AI Lessons

File: `lessons/anthropology_and_culture.html` · Subject: Social Studies · Static figures: 6

### anthropology_and_culture-fig1 → `anthropology_and_culture-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The largest families hold most of the world's languages. Niger-Congo (about 1,500) and Austronesian (about 1,250) together account for roughly 2,750 languages, and the top five families together hold about 4,125 of about 7,100 — about 58 percent.".
Meaning: Horizontal bars show about 1,500 Niger-Congo languages, 1,250 Austronesian, 480 Trans-New Guinea, 450 Sino-Tibetan, and 445 Indo-European languages
Must show (exact spelling, values, and units): "Where the world's languages sit"; "Largest language families by number of languages (about 7,100 living languages)"; "Niger-Congo"; "~1,500"; "Austronesian"; "~1,250"; "Trans-New Guinea"; "~480"; "Sino-Tibetan"; "~450"; "Indo-European"; "~445"; "Top five together: about 4,125 of ~7,100 languages — about 58%".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### anthropology_and_culture-fig2 → `anthropology_and_culture-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Enculturation never stops at one agent. Family teaches first words and first rules; peers, schools, media and work, and ritual life keep teaching — so each generation receives, and remakes, the culture it inherits.".
Meaning: Flow diagram of enculturation agents: family, friends and peers, school, media and work, ritual and elders
Must show (exact spelling, values, and units): "Enculturation: culture is taught every day"; "Agents of socialization pass norms, values, beliefs and skills to each new gener"; "Family"; "first words"; "first rules"; "Friends"; "play · slang"; "peer norms"; "School"; "literacy"; "civic rules"; "Media &amp; work"; "roles · money"; "news · fashion"; "Ritual"; "values"; "identity"; "Learned"; "Shared"; "Symbolic"; "Remade".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### anthropology_and_culture-fig3 → `anthropology_and_culture-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Relatedness shrinks by half at every generational step. Ego shares 1/2 with a parent and with a full brother, 1/4 with a grandparent, and only 1/8 with a first cousin — yet cousin marriage rules can make that one-eighth the most socially important bond in the village.".
Meaning: Pedigree of ego with grandmother, grandfather, father, aunt, mother, brother, and cousin, labeled with relatedness values one half, one quarter, and one eighth
Must show (exact spelling, values, and units): "Kinship arithmetic in one pedigree"; "Squares are male, circles female. r is genetic relatedness to Ego."; "GM"; "GF"; "r = 1/4 to Ego"; "Father"; "Aunt"; "Mother"; "r = 1/2"; "EGO"; "Brother"; "Cousin"; "r = 1/2 (full brother)"; "r = 1/8 (first cousin)"; "Each generational step halves the shared fraction".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### anthropology_and_culture-fig4 → `anthropology_and_culture-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Patch A wins only under dishonest accounting. Counted over search time alone it returns 1,800 kcal per hour, but over all 5 hours it returns 720 — below Patch B's honest 1,200 kcal per hour.".
Meaning: Bars: Patch A search-only 1800 kcal per hour, Patch A all time 720, Patch B all time 1200
Must show (exact spelling, values, and units): "Count all the time, or the ranking flips"; "Return rate = kcal gained / total hours (search + handling + processing)"; "1,800"; "Patch A"; "search only (misleading)"; "720"; "all time (honest)"; "1,200"; "Patch B"; "kcal per hour — Patch B wins once every hour is counted".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### anthropology_and_culture-fig5 → `anthropology_and_culture-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Shared basic vocabulary decays geometrically after languages split. With retention 0.81 per millennium, a 100-word list falls to 81, about 66, about 53, and about 43 shared words after 1 to 4 millennia — the clock behind glottochronology.".
Meaning: Decay curve from 100 shared words to 81, 66, 53, and 43 after one to four millennia at retention 0.81
Must show (exact spelling, values, and units): "Shared core words decay after a split"; "100-word list, retention 0.81 per 1,000 years: shared words = 100 x 0.81^t"; "100"; "50"; "0"; "81"; "66"; "53"; "43"; "1"; "2"; "3"; "4"; "millennia since split".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### anthropology_and_culture-fig6 → `anthropology_and_culture-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Adoption is slow, then fast, then slow again. This logistic curve (midpoint year 10) sits near 3 percent at year 0, passes exactly 50 percent at year 10, and reaches about 97 percent by year 20 — Rogers' S-curve in one picture.".
Meaning: S-shaped logistic adoption curve from 3 percent at year 0 to 50 percent at year 10 to 97 percent at year 20
Must show (exact spelling, values, and units): "Adoption follows an S-curve"; "Logistic adoption with midpoint at year 10 (K = 100% of households)"; "100%"; "50%"; "0%"; "3%"; "97%"; "0"; "5"; "10"; "15"; "20"; "years since the trait arrives".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Archival Appraisal and Arrangement · Anthocyan AI Lessons

File: `lessons/archival_appraisal.html` · Subject: Archives · Static figures: 6

### archival_appraisal-fig1 → `archival_appraisal-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Two philosophies, one shelf: choose and record.".
Meaning: Appraisal fork
Must show (exact spelling, values, and units): "Appraisal fork"; "Jenkinson: keep all"; "Schellenberg: select"; "Document choice".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### archival_appraisal-fig2 → `archival_appraisal-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Three values, one verdict: acts, facts, object.".
Meaning: Value axes
Must show (exact spelling, values, and units): "Value axes"; "Evidential (acts)"; "Informational (facts)"; "Intrinsic (object)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### archival_appraisal-fig3 → `archival_appraisal-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Creators apart, order intact: context survives.".
Meaning: Fonds wall
Must show (exact spelling, values, and units): "Fonds wall"; "Creator A intact"; "Creator B intact"; "Order kept".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### archival_appraisal-fig4 → `archival_appraisal-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Fates pre-decided: destroy, review, transfer.".
Meaning: Schedule grid
Must show (exact spelling, values, and units): "Schedule grid"; "Destroy 7 yrs"; "Review 25 yrs"; "Transfer chosen".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### archival_appraisal-fig5 → `archival_appraisal-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Five fields to findability: code, dates, extent, scope, access.".
Meaning: Catalogue record
Must show (exact spelling, values, and units): "Catalogue record"; "Reference + dates"; "Extent + scope"; "Access terms".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### archival_appraisal-fig6 → `archival_appraisal-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Open unless: reason, date, review.".
Meaning: Access gate
Must show (exact spelling, values, and units): "Access gate"; "Open default"; "Closed: reason+date"; "Community custody".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.
