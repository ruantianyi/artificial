# AI figure prompts �?batch 10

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

## Lesson: Airline and Cabin Service Operations · Anthocyan AI Lessons

File: `lessons/airline_hospitality_service.html` · Subject: Hospitality, Tourism &amp; Service Management · Static figures: 6

### airline_hospitality_service-fig1 �?`airline_hospitality_service-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Seven touchpoints from booking to recovery. Boarding and onboard service are moments of truth where crew behaviour and timing decide the judgement passengers carry away.".
Meaning: Service journey with seven touchpoints from booking to recovery, boarding and onboard marked as moments of truth
Must show (exact spelling, values, and units): "One journey, seven moments of truth"; "each touchpoint is judged against the promise the passenger expected"; "1"; "Booking"; "2"; "Check-in"; "3"; "Boarding"; "4"; "Onboard"; "5"; "Arrival"; "6"; "Baggage"; "7"; "Recovery"; "moment of truth"; "frontstage: the passenger sees crew, cabin, food and information"; "backstage: catering, fuel, cleaning and dispatch decide what frontstage can deli"; "a gap at any touchpoint is remembered as a gap of the whole airline".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### airline_hospitality_service-fig2 �?`airline_hospitality_service-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Gantt bars for one turnaround. Cleaning finishes at 28 minutes with 19 minutes of slack, while the fuel and catering chain runs to 47 minutes and sets the pace.".
Meaning: Turnaround bars: cleaning chain 28 minutes, fuel and catering chain 47 minutes, plus 6 minutes prep gives 53 minutes
Must show (exact spelling, values, and units): "The longest chain sets the turnaround"; "parallel tasks run together; sequential tasks must wait their turn"; "Deplane"; "8 min"; "Clean cabin"; "20 min"; "Fuel aircraft"; "25 min"; "Load catering"; "22 min"; "Boarding prep"; "6 min"; "cleaning chain ends at 28 min (19 min slack)"; "critical chain 47 min + 6 min prep = turnaround 53 min".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### airline_hospitality_service-fig3 �?`airline_hospitality_service-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Cabin plan with front galley and four service zones. The worked example flies 162 passengers in 180 seats with five crew, above the legal minimum of four.".
Meaning: Cabin plan with galley at the front and four crew zones, 180 seats and 162 passengers in the worked example
Must show (exact spelling, values, and units): "Crew zones divide one long cabin"; "each zone owns its rows, its galley work and its service pass"; "Galley"; "Zone A"; "Zone B"; "Zone C"; "Zone D"; "180 seats, 162 passengers, 5 crew in the worked example: 32.4 passengers per att"; "legal minimum is one attendant per 50 seats: ceil(180/50) = 4, so 5 assigned giv"; "zones board first, serve first and check seatbelts first: order keeps aisles mov".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### airline_hospitality_service-fig4 �?`airline_hospitality_service-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Catering arithmetic for 144 passengers: 152 meals loaded at a 5 percent spare, 144 served, 8 left over, and ancillary revenue of 30 dollars per passenger.".
Meaning: Catering bars compare 152 meals loaded, 144 served and 8 left over, with ancillary revenue 30 dollars per passenger
Must show (exact spelling, values, and units): "Load a little more than you serve"; "a 5 percent spare covers counts, swaps and special meals"; "152"; "Loaded"; "144"; "Served"; "8"; "Left over"; "144 passengers x 1.05 = 151.2, rounded up to 152 meals loaded; 8 are left over"; "ancillary revenue 4320 dollars over 144 passengers = 30 dollars per passenger".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### airline_hospitality_service-fig5 �?`airline_hospitality_service-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 EU261 distance bands of 250, 400 and 600 euros. The worked example flight of 1800 km falls in the middle band before hotel and meal costs are added.".
Meaning: European compensation bands 250, 400 and 600 euros by distance, with the 1800 kilometre flight in the 400 euro band
Must show (exact spelling, values, and units): "Delay compensation rises with distance"; "EU261 band amounts for long arrival delays; care costs come on top"; "Under 1500 km"; "250 euros"; "1500 to 3500 km"; "400 euros"; "(1800 km)"; "Over 3500 km"; "600 euros"; "96 eligible passengers x 400 euros = 38400 euros before hotels and meals"; "bands depend on route and carrier; check the regime before quoting a figure"; "food, hotel and rebooking are owed even when money compensation is not".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### airline_hospitality_service-fig6 �?`airline_hospitality_service-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Dashboard for the worked example: NPS 42 beats the target of 30, complaints 15 per 10000 stay under the limit of 20, and mishandled bags 4.5 per 1000 stay under 6.".
Meaning: Dashboard bars: NPS 42 above a target of 30, complaints 15 per 10000 against a limit of 20, mishandled bags 4.5 per 1000
Must show (exact spelling, values, and units): "One dashboard, three different directions"; "NPS should rise; complaint and bag rates should fall"; "NPS"; "42 (target 30)"; "Complaints per 10000"; "15 (limit 20)"; "Bags per 1000 pax"; "4.5 (limit 6)"; "black ticks mark the target or limit; beating every line at once is the real tes"; "fix the cause behind the worst line first, then measure the same way again".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Airport Operations Management · Anthocyan AI Lessons

File: `lessons/airport_operations_management.html` · Subject: Aviation & Aeronautics · Static figures: 6

### airport_operations_management-fig1 �?`airport_operations_management-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A 90-second interval allows 40 movements per hour. Demand of 46 per hour runs at 115 percent utilisation, so six aircraft per hour must hold or divert.".
Meaning: Bars: interval 90 seconds gives 40 movements per hour; demand 46 needs 115 percent
Must show (exact spelling, values, and units): "One runway, 90-second interval: 40 movements per hour"; "capacity = 3600 / average interval; demand above capacity grows a queue"; "40 /h"; "capacity"; "46 /h"; "demand"; "115%"; "utilisation"; "46 - 40 = 6 extra aircraft per hour join the airborne queue".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### airport_operations_management-fig2 �?`airport_operations_management-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 At 24 arrivals per hour and 50-minute turnarounds, 20 aircraft occupy gates on average. Peak banks demand more, so planners add headroom or tow aircraft away.".
Meaning: Gate timeline: 24 arrivals per hour with 50 minute turnaround need 20 gates on average
Must show (exact spelling, values, and units): "Gates needed = arrival rate x turnaround time"; "Little law: mean aircraft at gates L = lambda x W, with lambda = 24/h and W = 50"; "turnaround 50 min at gate"; "next arrival 2.5 min later (24/h)"; "20 aircraft sit at gates on average (24 x 50/60)"; "peaks need more: plan headroom above the mean, or tow aircraft off-peak"; "shorter turnarounds free gates faster than building concrete".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### airport_operations_management-fig3 �?`airport_operations_management-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Morning bank demand reaches 48 movements in an hour against declared capacity 40. The coordinator rations the peak; quiet hours cannot bank the unused slots.".
Meaning: Hourly slot demand peaks at 48 in the morning bank against declared capacity 40
Must show (exact spelling, values, and units): "Banks concentrate demand above declared capacity"; "coordinators ration peak slots; off-peak capacity goes unused"; "declared 40/h"; "06h"; "40"; "07h"; "48"; "08h"; "36"; "09h"; "11h"; "08h demand 48 exceeds declared 40: eight movements await a slot".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### airport_operations_management-fig4 �?`airport_operations_management-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Demand 900 per hour against capacity 1000 per hour runs at 90 percent utilisation. Losing one of ten lanes lifts utilisation to 100 percent, where the queue can only grow.".
Meaning: Queue bars: demand 900 passengers per hour against service capacity 1000 gives utilisation 0.9
Must show (exact spelling, values, and units): "Security queue: utilisation decides the wait"; "rho = lambda / (c x mu); waits explode as rho approaches 1"; "1000 /h"; "capacity 10 lanes"; "900 /h"; "demand"; "rho 0.90"; "utilisation"; "one lane in 10 down drops capacity to 900/h: rho = 1.0, queue grows".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### airport_operations_management-fig5 �?`airport_operations_management-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Deplane and clean (10 minutes), fuelling in parallel, then bags and boarding (20 minutes) form a 42-minute critical path inside a 45-minute turnaround, leaving 3 minutes of buffer.".
Meaning: Turnaround tasks: longest chain totals 42 minutes against scheduled 45
Must show (exact spelling, values, and units): "Turnaround: the longest chain sets the departure"; "parallel tasks hide inside one critical path; buffer absorbs slip"; "deplane+clean"; "fuel"; "catering"; "bags+board"; "off-block"; "critical path 10 + 12 + 20 = 42 min inside a 45-min schedule"; "3 minutes of buffer is the whole shock absorber: protect it".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### airport_operations_management-fig6 �?`airport_operations_management-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Capacity falls from 40 to 12 movements per hour for two storm hours, banking 56 aircraft. Drainage after the storm runs only on capacity above new demand.".
Meaning: Capacity falls from 40 to 12 movements per hour during snow, then recovers
Must show (exact spelling, values, and units): "Disruption: capacity collapses, queues remember"; "snow cuts the runway rate to 12/h; recovery takes longer than the storm"; "40/h normal"; "12/h snow"; "48/h recovery"; "before"; "storm 2h"; "clearing"; "backlog 56 aircraft: (40-12) x 2h must drain after the storm".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Algorithmic Fairness · Anthocyan AI Lessons

File: `lessons/algorithmic_fairness.html` · Subject: Computer Science · Static figures: 6

### algorithmic_fairness-fig1 �?`algorithmic_fairness-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Bias enters at every pipeline stage, and deployment feeds back into data.".
Meaning: Machine learning pipeline with bias entry points marked
Must show (exact spelling, values, and units): "Where bias enters the pipeline"; "History"; "labels"; "Sampling"; "rows"; "Features"; "proxies"; "Model"; "decides"; "historical"; "representation"; "measurement"; "aggregation"; "Benchmark mirrors the majority"; "evaluation bias hides subgroup failure"; "feedback loop: decisions become tomorrow's training data".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algorithmic_fairness-fig2 �?`algorithmic_fairness-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Group A's rate falls below four-fifths of the highest rate, triggering review.".
Meaning: Selection rate bars for two groups with the four-fifths line
Must show (exact spelling, values, and units): "Selection rates vs the four-fifths line"; "60%"; "Group B"; "30%"; "Group A"; "0.8 x max = 48%"; "ratio 30/60 = 0.5, below 0.8: flagged for scrutiny".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algorithmic_fairness-fig3 �?`algorithmic_fairness-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Equal TPRs satisfy opportunity while the FPR gap violates equalized odds.".
Meaning: Confusion tables for two groups with labeled rates
Must show (exact spelling, values, and units): "Equal opportunity holds, the FPR leg fails"; "Group A"; "Group B"; "TP 80"; "FN 20"; "FP 10"; "TN 90"; "TPR 0.80 · FPR 0.10"; "FP 30"; "TN 70"; "TPR 0.80 · FPR 0.30"; "TPRs match (opportunity holds); FPRs 0.10 vs 0.30 (odds fails)"; "green: correct approvals · orange: false accusations to equalize".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algorithmic_fairness-fig4 �?`algorithmic_fairness-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Counterfactual fairness holds background fixed and flips only the attribute.".
Meaning: Counterfactual twins diagram with intervention on the protected attribute
Must show (exact spelling, values, and units): "Counterfactual twins: flip only A, hold the rest fixed"; "Actual applicant"; "A = a, background U"; "degree, gaps, score"; "DENIED"; "Counterfactual twin"; "A = a', same U"; "APPROVED"; "do(A=a')"; "decision flips: counterfactually unfair"; "abduction fixes U · intervention flips A · prediction recomputes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algorithmic_fairness-fig5 �?`algorithmic_fairness-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Each frontier point is the best accuracy at its fairness level.".
Meaning: Accuracy fairness Pareto frontier with three operating points
Must show (exact spelling, values, and units): "The accuracy-fairness frontier"; "x: TPR gap (points, smaller is fairer) · y: accuracy (%)"; "strict 89.1"; "middle 90.6"; "loose 91.0"; "moving left buys fairness at a priced accuracy cost".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algorithmic_fairness-fig6 �?`algorithmic_fairness-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Repair data, training, or thresholds, then audit on a schedule.".
Meaning: Three mitigation stages from data to thresholds
Must show (exact spelling, values, and units): "Three stages of repair"; "Pre-process"; "reweigh data"; "repair features"; "In-process"; "adversarial loss"; "reductions"; "Post-process"; "group thresholds"; "reject option"; "audit: disaggregate, intersect, monitor"; "ECOA notices · EU AI Act conformity · quarterly triggers".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Algorithmic Information Theory · Anthocyan AI Lessons

File: `lessons/algorithmic_information_theory.html` · Subject: Computer Science · Static figures: 6

### algorithmic_information_theory-fig1 �?`algorithmic_information_theory-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Log-scale bars compare all $2^{20}=1048576$ length-20 strings with the at most $2^{10}-1=1023$ programs shorter than 10 bits: at least 1047553 strings need $K(x)\ge 10$.".
Meaning: Log-scale bars: 1048576 length-20 strings versus at most 1023 with complexity below 10
Must show (exact spelling, values, and units): "Counting: short programs are exponentially outnumbered"; "bar height = exponent of 2 (log scale), length-20 strings, threshold k = 10"; "2^20 = 1048576"; "all strings"; "2^10-1 = 1023"; "with K &lt; 10"; "at least 1047553"; "with K &gt;= 10"; "compressible (K &lt; 10) fraction below 0.1 percent: almost every string is inco".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algorithmic_information_theory-fig2 �?`algorithmic_information_theory-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 For $n=1000$ zeros the literal program costs 1000 bits while the pattern bound $\log_2(1000)+30\approx 40$ bits; at $n=10^6$ the bound is only about 50 bits against literal $10^6$.".
Meaning: Bars compare literal length 1000 with pattern bound about 40 bits for n=1000 zeros with constant 30
Must show (exact spelling, values, and units): "Pattern bounds crush literal length"; "zeros: K(0^n) &lt;= log2(n) + c with c = 30; literal costs n"; "literal 1000"; "n = 1000"; "bound 40"; "10 + 30"; "n=10: 33 · n=100: 37 · n=1000: 40 · n=10^6: 50 (log2(n)+30) vs literal n".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algorithmic_information_theory-fig3 �?`algorithmic_information_theory-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Berry flow at $n=1000$, $c=40$: an assumed $K$-decider fits inside a roughly 50-bit search program whose output needs $K>1000$, contradicting minimality.".
Meaning: Flow diagram of Berry paradox from assuming K computable to contradiction at n=1000
Must show (exact spelling, values, and units): "Berry paradox at n = 1000, c = 40"; "Assume K"; "computable"; "Berry program:"; "first x with K(x)&gt;n"; "Program size"; "10 + 40 = 50 bits"; "Output x with"; "K(x) &gt; 1000"; "Contradiction"; "50 &lt; 1000 but K(x) &lt;= 50"; "hence no exact K algorithm exists: only upper bounds are certifiable".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algorithmic_information_theory-fig4 �?`algorithmic_information_theory-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Fraction bounds $2^{1-d}$ on a log scale: deficiency 10 already caps at $1/512$, deficiency 37 at $2^{-36}$, so ML-random (small $d$) strings are the overwhelming majority.".
Meaning: Log-scale bars show fraction bounds 1, 1/16, 1/512, 2 to -19, 2 to -36 for deficiencies 1 to 37
Must show (exact spelling, values, and units): "Deficiency is exponentially rare"; "fraction bound 2^(1-d) on log scale (height = exponent magnitude)"; "d=1: 1"; "d = 1"; "d=5: 1/16"; "d = 5"; "d=10: 1/512"; "d = 10"; "d=20: 2^-19"; "d = 20"; "d=37: 2^-36"; "d = 37"; "taller bar = rarer: random (small d) is the bulk, large deficiency is exponentia".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algorithmic_information_theory-fig5 �?`algorithmic_information_theory-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Two-part totals: Model A $240+9760=10000$ bits beats Model B $1100+9250=10350$ bits by 350, because B's extra 860 model bits outweigh its 510-bit residual saving.".
Meaning: Stacked bars: model A 240 plus 9760 equals 10000, model B 1100 plus 9250 equals 10350
Must show (exact spelling, values, and units): "MDL: fit must pay for the model"; "stacked total code: model bits (left) + residual bits (right), proportional widt"; "A wins"; "240"; "residuals 9760"; "B loses"; "1100"; "residuals 9250"; "A total 240 + 9760 = 10000 bits beats B total 1100 + 9250 = 10350 bits by 350"; "B fits 510 bits better but pays 860 extra model bits: net loss 350"; "minimize L(M) + L(x|M), never residuals alone".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algorithmic_information_theory-fig6 �?`algorithmic_information_theory-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Schematic Venn for $K(x)=100$, $K(y)=98$, $K(x,y)=150$: overlap $I(x;y)=48$ bits is paid once in the pair, leaving 52 bits $x$-only and 50 bits $y$-only.".
Meaning: Venn diagram: K(x)=100, shared information 48, K(y)=98, pair complexity 150
Must show (exact spelling, values, and units): "Shared information I(x;y) = 48 bits"; "schematic areas: K(x)=100, K(y)=98, K(x,y)=150"; "x only 52"; "shared 48"; "y only 50"; "I = K(x)+K(y)-K(x,y) = 100+98-150 = 48; pair pays the overlap once".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Ancient Mesopotamia · Anthocyan AI Lessons

File: `lessons/ancient_mesopotamia_civilizations.html` · Subject: History · Static figures: 6

### ancient_mesopotamia_civilizations-fig1 �?`ancient_mesopotamia_civilizations-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Schematic lower Mesopotamia: the Euphrates and Tigris converge on the Gulf past Uruk, Eridu, Ur, Lagash and Kish, the canal cities of the fourth millennium BCE.".
Meaning: Schematic map of lower Mesopotamia with Euphrates and Tigris rivers and cities Uruk, Eridu, Ur, Lagash and Kish
Must show (exact spelling, values, and units): "Two rivers, one canal plain"; "schematic south: Euphrates (west) and Tigris (east) join toward the Gulf"; "Euphrates"; "Tigris"; "Uruk"; "Eridu"; "Ur"; "Lagash"; "Kish"; "canals branched from both rivers; Babylon and Nineveh lay far to the north-west ".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_mesopotamia_civilizations-fig2 �?`ancient_mesopotamia_civilizations-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Three accounting stages: clay tokens counted measures, sealed bullae made counts auditable, and impressed tablets recorded totals directly. The sign inventory fell from roughly 1,500 early signs to about 600 in classical use.".
Meaning: Three stages from token to bulla to tablet with sign counts falling from about 1500 to about 600
Must show (exact spelling, values, and units): "From tokens to tablets"; "counting goods became writing them down"; "TOKENS"; "cone, sphere, disc"; "one token per measure"; "BULLAE"; "tokens sealed in clay"; "audit by breaking the seal"; "TABLETS"; "wedges pressed in clay"; "about 1,500 signs, later about 600"; "Uruk IV tablets (about 3400 BCE) already balance grain, beer and livestock"; "the reed stylus made wedge impressions; clay survived fire that would burn papyr".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_mesopotamia_civilizations-fig3 �?`ancient_mesopotamia_civilizations-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Hammurabi\u2019s diorite stele carries 282 provisions about 2.25 metres high. Penalties are priced in shekels of weighed silver, sixty shekels to the mina of roughly 504 grams.".
Meaning: Bars showing 282 laws, stele height 2.25 metres and one mina of 504 grams
Must show (exact spelling, values, and units): "Law you could weigh"; "Hammurabi\u2019s stele: 282 provisions priced in weighed silver"; "282 numbered provisions"; "stele about 2.25 m of diorite"; "1 mina = 60 shekels, about 504 g"; "one shekel weighs about 8.4 g: fines are multiplication problems"; "Shamash hands Hammurabi the rod and ring of justice in the stele relief".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_mesopotamia_civilizations-fig4 �?`ancient_mesopotamia_civilizations-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 YBC 7289 expands 1;24,51,10 to 1.414212963, squared within two millionths of 2. The Metonic cycle locks 235 lunar months to 19 solar years within a tenth of a day.".
Meaning: Sexagesimal expansion of 1;24,51,10 equals 1.414212963 and Metonic cycle 235 months equals 19 years
Must show (exact spelling, values, and units): "Base sixty halves the error"; "YBC 7289 root two and the 19-year calendar lock"; "1;24,51,10 = 1.414212963"; "square it: 1.999998, within two millionths of 2"; "235 months = 19 years (6,939.69 vs 6,939.60 days)"; "lunar year 354 days drifts 11 days a year without leap months"; "sixty survives today in minutes, seconds and degrees".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_mesopotamia_civilizations-fig5 �?`ancient_mesopotamia_civilizations-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 From Sennacherib in 705 BCE through Nineveh\u2019s fall in 612 BCE to Cyrus taking Babylon in 539 BCE. Ashurbanipal\u2019s library of about 30,000 tablets outlasted the empire that collected it.".
Meaning: Timeline from Sennacherib 705 BCE and Nineveh fall 612 BCE to Babylon taken 539 BCE and library of 30000 tablets
Must show (exact spelling, values, and units): "Empires rise, libraries remain"; "Assyria, Neo-Babylon and Persia in three dates"; "705 BCE"; "Sennacherib"; "612 BCE"; "Nineveh falls"; "539 BCE"; "Cyrus takes Babylon"; "Nineveh library: about 30,000 tablets survive"; "Ishtar Gate and Etemenanki (about 91 m) belong to Nebuchadnezzar\u2019s Babylon".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ancient_mesopotamia_civilizations-fig6 �?`ancient_mesopotamia_civilizations-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Legacies in daily use: the seven-day week from lunar quarters of 7.38 days, base sixty in time and angle, Greek astronomy built on Babylonian records, and the Gilgamesh flood tradition.".
Meaning: Legacy diagram: week from lunar quarters, base sixty in time and angles, Greek astronomy from Babylonian records
Must show (exact spelling, values, and units): "What survived the empires"; "calendars, measures and stories copied for a thousand years"; "7-day week from lunar quarters (29.53 / 4 = 7.38)"; "60 minutes, 60 seconds, 360 degrees"; "Greek astronomy from Babylonian eclipse diaries"; "Gilgamesh Tablet XI flood parallels later Near Eastern flood traditions"; "Kanesh archives alone preserve about 23,500 business tablets".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Angular Momentum · Anthocyan AI Lessons

File: `lessons/angular_momentum.html` · Subject: Physics · Static figures: 8

### angular_momentum-fig1 �?`angular_momentum-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 R cross p defines angular momentum.".
Meaning: R cross p defines angular momentum.
Must show (exact spelling, values, and units): "r cross p defines angular momentum"; "L = r x p"; "origin"; "momentum p"; "position r".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### angular_momentum-fig2 �?`angular_momentum-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Hoop vs disc vs sphere inertia.".
Meaning: Hoop vs disc vs sphere inertia.
Must show (exact spelling, values, and units): "Hoop vs disc vs sphere inertia"; "hoop MR^2"; "disc MR^2/2"; "sphere 2MR^2/5"; "same M, same R".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### angular_momentum-fig3 �?`angular_momentum-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Skater spin-up: I down, omega up.".
Meaning: Skater spin-up: I down, omega up.
Must show (exact spelling, values, and units): "Skater spin-up: I down, omega up"; "arms out: slow"; "arms in: fast"; "L constant".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### angular_momentum-fig4 �?`angular_momentum-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Diver layout to tuck.".
Meaning: Diver layout to tuck.
Must show (exact spelling, values, and units): "Diver layout to tuck"; "layout: slow"; "tuck: fast"; "spin peaks mid-flight".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### angular_momentum-fig5 �?`angular_momentum-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Gyroscope precession cone.".
Meaning: Gyroscope precession cone.
Must show (exact spelling, values, and units): "Gyroscope precession cone"; "spin L"; "gravity torque"; "precession path"; "pivot".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### angular_momentum-fig6 �?`angular_momentum-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Equal areas in equal times.".
Meaning: Equal areas in equal times.
Must show (exact spelling, values, and units): "Equal areas in equal times"; "equal areas"; "Sun"; "fast near perihelion"; "slow at aphelion".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### angular_momentum-fig7 �?`angular_momentum-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Rolling wheel velocities.".
Meaning: Rolling wheel velocities.
Must show (exact spelling, values, and units): "Rolling wheel velocities"; "v_cm = omega r"; "top: 2v"; "center: v"; "contact: 0".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### angular_momentum-fig8 �?`angular_momentum-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 Collapse amplifies spin.".
Meaning: Collapse amplifies spin.
Must show (exact spelling, values, and units): "Collapse amplifies spin"; "wide cloud: slow"; "pulsar: ultrafast"; "L conserved".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Animal Anatomy and Physiology · Anthocyan AI Lessons

File: `lessons/animal_anatomy_physiology_vet.html` · Subject: Veterinary &amp; Animal Science · Static figures: 6

### animal_anatomy_physiology_vet-fig1 �?`animal_anatomy_physiology_vet-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A quadruped outline cut by the median plane (left and right), the dorsal plane (top and bottom) and a transverse plane (front and back), with head cranial and tail caudal.".
Meaning: Quadruped body showing median, dorsal and transverse planes with cranial to the left and caudal to the right
Must show (exact spelling, values, and units): "Planes cut the quadruped body three ways"; "median = left/right, dorsal = top/bottom, transverse = front/back"; "head (cranial)"; "tail (caudal)"; "median plane"; "dorsal plane"; "transverse plane"; "dorsum up, ventrum down: left and right belong to the animal".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_anatomy_physiology_vet-fig2 �?`animal_anatomy_physiology_vet-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A growing long bone with epiphysis, physis (growth plate), diaphysis and periosteum labelled. Length is added at the physis.".
Meaning: Long bone labelled with epiphysis, physis, diaphysis and periosteum
Must show (exact spelling, values, and units): "A growing long bone: where length is added"; "growth plate (physis) sits between epiphysis and diaphysis"; "epiphysis (end)"; "physis (growth plate)"; "diaphysis (shaft)"; "periosteum (outer membrane)"; "new bone added at the physis lengthens the bone until maturity".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_anatomy_physiology_vet-fig3 �?`animal_anatomy_physiology_vet-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 The four ruminant compartments in flow order — rumen, reticulum, omasum, abomasum — with the horse (hindgut) and dog (single stomach) contrasted below.".
Meaning: Ruminant stomach compartments in sequence: rumen, reticulum, omasum, abomasum
Must show (exact spelling, values, and units): "The ruminant forestomach: fermentation before acid digestion"; "feed flows rumen to reticulum to omasum to abomasum (true stomach)"; "RUMEN"; "fermentation vat"; "RETICULUM"; "honeycomb"; "OMASUM"; "absorbs water"; "ABOMASUM"; "true stomach"; "microbes make volatile fatty acids; gas leaves by eructation (belching)"; "a dog or pig has one stomach compartment; a horse ferments in cecum and colon".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_anatomy_physiology_vet-fig4 �?`animal_anatomy_physiology_vet-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Right heart to lungs and left heart to body, with the two product rules that turn rates and volumes into outputs.".
Meaning: Heart with pulmonary circuit to lungs on the right and systemic circuit to body on the left
Must show (exact spelling, values, and units): "Two pumps in one heart"; "right side to lungs (pulmonary), left side to body (systemic)"; "HEART"; "4 chambers"; "SA node sets pace"; "LUNGS"; "gas exchange"; "BODY"; "tissues"; "cardiac output = heart rate x stroke volume"; "alveolar ventilation = (tidal volume - dead space) x respiratory rate".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_anatomy_physiology_vet-fig5 �?`animal_anatomy_physiology_vet-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Glucose homeostasis as a negative-feedback loop: rise, insulin release, cellular uptake, fall back to set point; glucagon and adrenaline reverse a fall.".
Meaning: Homeostasis loop: glucose rises, insulin lowers it, glucose falls back toward set point
Must show (exact spelling, values, and units): "Negative feedback holds glucose at its set point"; "a rise triggers insulin; insulin brings glucose back down"; "GLUCOSE RISES"; "after a meal"; "INSULIN RELEASED"; "pancreas beta cells"; "CELLS TAKE UP GLUCOSE"; "storage as glycogen"; "glucose falls back toward set point, so insulin release eases"; "if glucose falls too low, glucagon and adrenaline push it back up".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animal_anatomy_physiology_vet-fig6 �?`animal_anatomy_physiology_vet-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Nephron filtration and reabsorption leading to bladder storage, with creatinine, SDMA and specific gravity as the usual clinical readouts.".
Meaning: Nephron: glomerulus filters blood, tubule reabsorbs water, urine flows to bladder
Must show (exact spelling, values, and units): "The nephron filters, then reclaims"; "glomerulus filters; tubule reabsorbs water and salts under ADH and aldosterone"; "GLOMERULUS"; "filtration"; "TUBULE"; "reabsorption + secretion"; "BLADDER"; "storage"; "urine flows kidney to ureter to bladder, leaves by urethra"; "creatinine and SDMA track filtration; urine specific gravity tracks concentratin".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Animation Storyboarding and Visual Narrative &middot; Anthocyan AI Lessons

File: `lessons/animation_storyboarding.html` · Subject: Art &amp; Music · Static figures: 6

### animation_storyboarding-fig1 �?`animation_storyboarding-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Five production stages carry a scene from 60 thumbnail ideas to a 120 second animatic of 48 panels and 2880 frames, showing where timing decisions are cheapest.".
Meaning: Five stage boxes from thumbnails to layout keys with panel counts and durations
Must show (exact spelling, values, and units): "From thumbnails to the animatic in five stages"; "each stage costs more and fixes more: time the board before layout"; "Thumbnails"; "60 ideas"; "10 minutes"; "Rough board"; "48 panels"; "half a day"; "Clean board"; "approved art"; "Animatic"; "48 x 2.5 s"; "120 seconds"; "Layout"; "2880 frames"; "keys set"; "48 panels x 2.5 s = 120 s scene = 2880 frames at 24 fps"; "cutting 12 panels of 2 s in the animatic saves 24 s before layout starts"; "boards are timed in the animatic, never guessed on paper".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_storyboarding-fig2 �?`animation_storyboarding-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The same seated figure at five scales: field height falls from 24 m to under half a metre, and the shot moves from world, to person, to feeling.".
Meaning: Six frame boxes show the same seated figure at extreme long, long, medium, close-up and extreme close-up scales plus an over the shoulder view
Must show (exact spelling, values, and units): "One figure, five scales: field height decides the shot"; "the same seated character as the frame admits less and less world"; "Extreme long (field 24 m)"; "figure 1/16 of frame"; "Long shot (field 2.4 m)"; "whole figure with room"; "Medium shot (waist up)"; "field 1.2 m, figure 3/4"; "Close-up (head, shoulders)"; "field 0.45 m"; "Extreme close-up (eyes)"; "one detail fills frame"; "Over the shoulder"; "two figures related".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_storyboarding-fig3 �?`animation_storyboarding-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 A 470 by 264 frame divided in thirds: the heroine sits at the right upper power point looking into lead room, while cameras A and B respect the axis between the two figures.".
Meaning: A 16 by 9 frame with thirds grid lines and power points, the heroine placed at the right upper power point looking into lead room, plus an axis diagram with two legal camera positions
Must show (exact spelling, values, and units): "Thirds, power points and the 180-degree axis"; "place the eyes on a power point and leave room where she looks"; "frame 470 x 264: thirds at x 157 and 313, y 88 and 176"; "eyes on power point"; "axis A-B"; "camera A or B: legal"; "crossing flips them"; "stay on one side of the axis and screen direction never flips".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_storyboarding-fig4 �?`animation_storyboarding-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Timing bars for eight panels totalling a 20 second scene: at 24 fps on twos the scene needs 240 drawings, with the long fourth panel held as a reaction beat.".
Meaning: Timing bars for eight panels showing dwell seconds and drawings on twos at 24 fps, totalling 20 seconds and 240 drawings
Must show (exact spelling, values, and units): "An 8-panel scene timed: 20 s, 240 drawings on twos"; "bar length is dwell; label gives seconds and drawings at 24 fps on twos"; "0 s"; "10 s"; "20 s"; "P1"; "1.0 s - 12 drawings"; "P2"; "2.0 s - 24 drawings"; "P3"; "P4"; "4.0 s held reaction - 48 drawings"; "P5"; "P6"; "1.0 s snap - 12 drawings"; "P7"; "3.0 s - 36 drawings"; "P8"; "5.0 s settle - 60 drawings (total 240)"; "dwells 1 + 2 + 2 + 4 + 2 + 1 + 3 + 5 = 20.0 s timed scene".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_storyboarding-fig5 �?`animation_storyboarding-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The Kuleshov triptych: an identical neutral face reads as hunger next to soup, proving that neighbouring shots, not expressions, carry the meaning.".
Meaning: Kuleshov triptych: the same neutral face, a bowl of soup, the same face again, with hunger and grief captions showing meaning comes from neighbouring shots
Must show (exact spelling, values, and units): "Kuleshov: the neighbour shot writes the meaning"; "one neutral face, two neighbours, two different stories"; "neutral face (shot A)"; "bowl of soup (shot B)"; "same face (shot A again)"; "A + B reads: hunger"; "A alone: nothing yet"; "judge boards in sequence: neighbours create the emotion".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### animation_storyboarding-fig6 �?`animation_storyboarding-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 A 1920 by 1080 field guide: the 90 percent action-safe nest leaves 96 px side margins, and the 80 percent title-safe nest leaves 192 px for text.".
Meaning: A 1920 by 1080 frame with nested action safe 90 percent and title safe 80 percent rectangles and their pixel margins
Must show (exact spelling, values, and units): "Field guide: action-safe 90%, title-safe 80% of 1920 x 1080"; "keep action inside the middle nest and text inside the inner nest"; "full frame 1920 x 1080"; "action-safe 1728 x 972 (margin 96 px sides, 54 top/bottom)"; "title-safe 1536 x 864 (margin 192 px sides, 108 top/bottom)"; "text and credits live here"; "dash lines: protected centre thirds for cut-down versions"; "layout draws to the nest, not to the raw frame edge".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Honey Bee Anatomy · Anthocyan AI Lessons

File: `lessons/apiar_bee_anatomy.html` · Subject: Beekeeping and Apiary Science · Static figures: 6

### apiar_bee_anatomy-fig1 �?`apiar_bee_anatomy-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Queens race out in sixteen days while drones take twenty-four, so graft timing rules the yard.".
Meaning: Development days by caste
Must show (exact spelling, values, and units): "Development days by caste"; "queen"; "16"; "worker"; "21"; "drone"; "24"; "days from egg to emergence".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_bee_anatomy-fig2 �?`apiar_bee_anatomy-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The bottom super fills first and heaviest, so add new boxes underneath the full ones.".
Meaning: Ripe honey per super
Must show (exact spelling, values, and units): "Ripe honey per super"; "super 1"; "36"; "super 2"; "32"; "super 3"; "23"; "kilograms of honey per super".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_bee_anatomy-fig3 �?`apiar_bee_anatomy-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Mites crowd drone brood first, so an uncapping fork beats a guess.".
Meaning: Where mites hide in the hive
Must show (exact spelling, values, and units): "Where mites hide in the hive"; "drone"; "worker"; "floor"; "queen"; "comb"; "lid"; "mites favor drone brood"; "check there first".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_bee_anatomy-fig4 �?`apiar_bee_anatomy-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Smoke, open, lift, close: slow hands keep the colony calm and the keeper sting-free.".
Meaning: The calm inspection chain
Must show (exact spelling, values, and units): "The calm inspection chain"; "Smoke"; "one puff waits"; "Open"; "crack the seal"; "Lift"; "read each frame"; "Close"; "seal it back"; "slow hands, few stings".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_bee_anatomy-fig5 �?`apiar_bee_anatomy-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 February and January eat deepest as brood rearing restarts inside the cluster.".
Meaning: Stores burned by month
Must show (exact spelling, values, and units): "Stores burned by month"; "dec"; "7"; "jan"; "8"; "feb"; "8"; "kilograms eaten each month".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_bee_anatomy-fig6 �?`apiar_bee_anatomy-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Pull, spin, fill, label: the lot identity never breaks between hive and shelf.".
Meaning: From hive to labeled jar
Must show (exact spelling, values, and units): "From hive to labeled jar"; "Pull"; "take ripe frames"; "Spin"; "extract and settle"; "Fill"; "jar each lot"; "Label"; "yard plus date"; "lot identity never breaks".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Beeswax Rendering · Anthocyan AI Lessons

File: `lessons/apiar_beeswax.html` · Subject: Beekeeping and Apiary Science · Static figures: 6

### apiar_beeswax-fig1 �?`apiar_beeswax-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Queens race out in sixteen days while drones take twenty-four, so graft timing rules the yard.".
Meaning: Development days by caste
Must show (exact spelling, values, and units): "Development days by caste"; "queen"; "16"; "worker"; "21"; "drone"; "24"; "days from egg to emergence".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_beeswax-fig2 �?`apiar_beeswax-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The bottom super fills first and heaviest, so add new boxes underneath the full ones.".
Meaning: Ripe honey per super
Must show (exact spelling, values, and units): "Ripe honey per super"; "super 1"; "104"; "super 2"; "91"; "super 3"; "65"; "kilograms of honey per super".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_beeswax-fig3 �?`apiar_beeswax-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Mites crowd drone brood first, so an uncapping fork beats a guess.".
Meaning: Where mites hide in the hive
Must show (exact spelling, values, and units): "Where mites hide in the hive"; "drone"; "worker"; "floor"; "queen"; "comb"; "lid"; "mites favor drone brood"; "check there first".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_beeswax-fig4 �?`apiar_beeswax-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Smoke, open, lift, close: slow hands keep the colony calm and the keeper sting-free.".
Meaning: The calm inspection chain
Must show (exact spelling, values, and units): "The calm inspection chain"; "Smoke"; "one puff waits"; "Open"; "crack the seal"; "Lift"; "read each frame"; "Close"; "seal it back"; "slow hands, few stings".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_beeswax-fig5 �?`apiar_beeswax-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 February and January eat deepest as brood rearing restarts inside the cluster.".
Meaning: Stores burned by month
Must show (exact spelling, values, and units): "Stores burned by month"; "dec"; "17"; "jan"; "20"; "feb"; "20"; "kilograms eaten each month".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_beeswax-fig6 �?`apiar_beeswax-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Pull, spin, fill, label: the lot identity never breaks between hive and shelf.".
Meaning: From hive to labeled jar
Must show (exact spelling, values, and units): "From hive to labeled jar"; "Pull"; "take ripe frames"; "Spin"; "extract and settle"; "Fill"; "jar each lot"; "Label"; "yard plus date"; "lot identity never breaks".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Beetles and Wax Moths · Anthocyan AI Lessons

File: `lessons/apiar_beetles_moths.html` · Subject: Beekeeping and Apiary Science · Static figures: 6

### apiar_beetles_moths-fig1 �?`apiar_beetles_moths-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Queens race out in sixteen days while drones take twenty-four, so graft timing rules the yard.".
Meaning: Development days by caste
Must show (exact spelling, values, and units): "Development days by caste"; "queen"; "16"; "worker"; "21"; "drone"; "24"; "days from egg to emergence".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_beetles_moths-fig2 �?`apiar_beetles_moths-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The bottom super fills first and heaviest, so add new boxes underneath the full ones.".
Meaning: Ripe honey per super
Must show (exact spelling, values, and units): "Ripe honey per super"; "super 1"; "88"; "super 2"; "77"; "super 3"; "55"; "kilograms of honey per super".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_beetles_moths-fig3 �?`apiar_beetles_moths-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Mites crowd drone brood first, so an uncapping fork beats a guess.".
Meaning: Where mites hide in the hive
Must show (exact spelling, values, and units): "Where mites hide in the hive"; "drone"; "worker"; "floor"; "queen"; "comb"; "lid"; "mites favor drone brood"; "check there first".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_beetles_moths-fig4 �?`apiar_beetles_moths-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Smoke, open, lift, close: slow hands keep the colony calm and the keeper sting-free.".
Meaning: The calm inspection chain
Must show (exact spelling, values, and units): "The calm inspection chain"; "Smoke"; "one puff waits"; "Open"; "crack the seal"; "Lift"; "read each frame"; "Close"; "seal it back"; "slow hands, few stings".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_beetles_moths-fig5 �?`apiar_beetles_moths-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 February and January eat deepest as brood rearing restarts inside the cluster.".
Meaning: Stores burned by month
Must show (exact spelling, values, and units): "Stores burned by month"; "dec"; "15"; "jan"; "18"; "feb"; "18"; "kilograms eaten each month".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_beetles_moths-fig6 �?`apiar_beetles_moths-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Pull, spin, fill, label: the lot identity never breaks between hive and shelf.".
Meaning: From hive to labeled jar
Must show (exact spelling, values, and units): "From hive to labeled jar"; "Pull"; "take ripe frames"; "Spin"; "extract and settle"; "Fill"; "jar each lot"; "Label"; "yard plus date"; "lot identity never breaks".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Bottling and Selling · Anthocyan AI Lessons

File: `lessons/apiar_bottling.html` · Subject: Beekeeping and Apiary Science · Static figures: 6

### apiar_bottling-fig1 �?`apiar_bottling-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Queens race out in sixteen days while drones take twenty-four, so graft timing rules the yard.".
Meaning: Development days by caste
Must show (exact spelling, values, and units): "Development days by caste"; "queen"; "16"; "worker"; "21"; "drone"; "24"; "days from egg to emergence".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_bottling-fig2 �?`apiar_bottling-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The bottom super fills first and heaviest, so add new boxes underneath the full ones.".
Meaning: Ripe honey per super
Must show (exact spelling, values, and units): "Ripe honey per super"; "super 1"; "152"; "super 2"; "133"; "super 3"; "95"; "kilograms of honey per super".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_bottling-fig3 �?`apiar_bottling-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Mites crowd drone brood first, so an uncapping fork beats a guess.".
Meaning: Where mites hide in the hive
Must show (exact spelling, values, and units): "Where mites hide in the hive"; "drone"; "worker"; "floor"; "queen"; "comb"; "lid"; "mites favor drone brood"; "check there first".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_bottling-fig4 �?`apiar_bottling-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Smoke, open, lift, close: slow hands keep the colony calm and the keeper sting-free.".
Meaning: The calm inspection chain
Must show (exact spelling, values, and units): "The calm inspection chain"; "Smoke"; "one puff waits"; "Open"; "crack the seal"; "Lift"; "read each frame"; "Close"; "seal it back"; "slow hands, few stings".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_bottling-fig5 �?`apiar_bottling-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 February and January eat deepest as brood rearing restarts inside the cluster.".
Meaning: Stores burned by month
Must show (exact spelling, values, and units): "Stores burned by month"; "dec"; "25"; "jan"; "29"; "feb"; "29"; "kilograms eaten each month".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### apiar_bottling-fig6 �?`apiar_bottling-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Pull, spin, fill, label: the lot identity never breaks between hive and shelf.".
Meaning: From hive to labeled jar
Must show (exact spelling, values, and units): "From hive to labeled jar"; "Pull"; "take ripe frames"; "Spin"; "extract and settle"; "Fill"; "jar each lot"; "Label"; "yard plus date"; "lot identity never breaks".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.
