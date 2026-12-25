# AI figure prompts — batch 5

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

## Lesson: Agricultural Biotechnology · Anthocyan AI Lessons

File: `lessons/agricultural_biotechnology.html` · Subject: Agriculture &amp; Food Science · Static figures: 6

### agricultural_biotechnology-fig1 → `agricultural_biotechnology-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Trial means compare conventional maize at 6.2 t/ha with an engineered line at 7.6 t/ha: an absolute gain of 1.4 t/ha, or 22.6%. The worked example below scales this gain to a whole farm.".
Meaning: Bars compare conventional maize yield 6.2 tonnes per hectare with engineered maize 7.6 tonnes per hectare, a gain of 1.4 tonnes or 22.6 percent
Must show (exact spelling, values, and units): "Engineered maize outyields its conventional counterpart in this trial"; "worked trial means: 6.2 versus 7.6 tonnes per hectare"; "6.2 t/ha"; "conventional"; "7.6 t/ha"; "engineered"; "difference 1.4 t/ha; gain (7.6 - 6.2) / 6.2 = 22.6%".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agricultural_biotechnology-fig2 → `agricultural_biotechnology-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The funnel narrows at every test: 1200 explants yield 264 resistant calli (22%), 132 PCR-positive lines (11% of explants), and 84 fertile T0 plants (7.0% overall). Half the resistant calli were escapes without the construct.".
Meaning: Funnel from 1200 explants to 264 resistant calli, 132 PCR positive, and 84 fertile plants
Must show (exact spelling, values, and units): "From 1200 explants to 84 fertile transgenic plants"; "each stage keeps only the cells that pass its test"; "1200"; "explants"; "264 (22%)"; "resistant calli"; "132 PCR+"; "PCR positive"; "84 fertile"; "fertile T0"; "overall efficiency 84 / 1200 = 7.0%; half the resistant calli were escapes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agricultural_biotechnology-fig3 → `agricultural_biotechnology-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 A selfed heterozygote scored 181 resistant and 59 sensitive plants out of 240, against 180 and 60 expected under 3:1. The tiny chi-square (0.022) confirms single-locus dominant inheritance.".
Meaning: Observed T1 counts 181 resistant and 59 sensitive against expected 180 and 60 under a 3 to 1 ratio
Must show (exact spelling, values, and units): "T1 segregation fits the expected 3:1 ratio"; "240 plants scored: resistant versus sensitive"; "181 obs."; "resistant obs."; "180 exp."; "resistant exp."; "59 obs."; "sensitive obs."; "60 exp."; "sensitive exp."; "chi-square = (1)^2/180 + (1)^2/60 = 0.022: an excellent 3:1 fit".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agricultural_biotechnology-fig4 → `agricultural_biotechnology-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Running the Chapter 4 recursion from p = 0.1% with a 95% kill rate, the allele reaches 50% after 13 generations with a 5% refuge but 67 generations with a 40% refuge. Doubling the refuge more than doubles the delay.".
Meaning: Bars show generations for resistance allele to reach 50 percent at refuge sizes 5, 10, 20, 30 and 40 percent
Must show (exact spelling, values, and units): "Bigger refuges buy many more generations"; "model: kill 95%, dominance 0.05, starting frequency 0.1%"; "13 gens"; "5% refuge"; "18 gens"; "10% refuge"; "31 gens"; "20% refuge"; "46 gens"; "30% refuge"; "67 gens"; "40% refuge"; "generations until the resistance allele reaches 50% (model output)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agricultural_biotechnology-fig5 → `agricultural_biotechnology-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 At 32 µg beta-carotene per gram and a 12:1 conversion, a child’s 400 µg RAE needs 150 g of dry Golden Rice and an adult’s 900 µg RAE needs about 338 g. Real meals lose carotenoids in storage and cooking, so treat these as lower bounds.".
Meaning: Bars show dry rice needed at 32 micrograms beta-carotene per gram: 150 grams for a child and 338 grams for an adult
Must show (exact spelling, values, and units): "How much Golden Rice meets a day’s vitamin A?"; "at 32 micrograms beta-carotene per gram, 12:1 conversion"; "150 g"; "child (400 µg RAE)"; "338 g"; "adult (900 µg RAE)"; "dry grain basis, before cooking and storage losses".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### agricultural_biotechnology-fig6 → `agricultural_biotechnology-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 For a lot truly containing 0.9% GM grain, detection probability rises from 59.5% at n = 100 to 98.9% at n = 500. Small samples routinely miss lots that sit exactly on the legal threshold.".
Meaning: Bars show detection probability at 0.9 percent GM fraction for sample sizes 100, 200, 300 and 500
Must show (exact spelling, values, and units): "Detecting 0.9% GM content takes a big sample"; "P(detect) = 1 - (1 - f)^n with f = 0.9%"; "59.5%"; "n = 100"; "83.6%"; "n = 200"; "93.4%"; "n = 300"; "98.9%"; "n = 500"; "a lot exactly at the 0.9% labelling threshold still escapes a 100-grain test 40%".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: AI Agents and Automation Tools · Anthocyan AI Lessons

File: `lessons/ai_agents_automation_tools.html` · Subject: Data Science &amp; AI · Static figures: 6

### ai_agents_automation_tools-fig1 → `ai_agents_automation_tools-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The four loop phases around carried state. Perception and observation are separate: the agent reads the world before acting and reads the tool result after acting, which is what lets it correct mistakes instead of repeating them blindly.".
Must show (exact spelling, values, and units): "The agent loop: perceive, decide, act, observe"; "state carries between steps; the loop stops on a checked goal or a limit"; "1 · Perceive"; "read mail, screen, or tool state"; "2 · Decide"; "pick the next action and tool"; "3 · Act"; "call a tool or write a result"; "4 · Observe"; "check output and errors"; "state"; "done · pending"; "each pass costs time and tokens, so stopping rules and step limits matter".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ai_agents_automation_tools-fig2 → `ai_agents_automation_tools-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A function call passes through three hands: the model proposes structured arguments, the host validates against the schema and executes, and the model checks the returned result. Skipping validation or checking is where tool systems break.".
Must show (exact spelling, values, and units): "Tool use: the schema is the contract"; "the model proposes JSON arguments; the host validates and executes"; "User goal"; "Model decides"; "Host executes"; "{"tool": "search""; ""query": "Q3 invoices","; ""limit": 5}"; "Check, then answer"; "wrong types or names fail validation before anything runs".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ai_agents_automation_tools-fig3 → `ai_agents_automation_tools-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 One context budget with three current tenants and deliberate headroom. Agents that stuff everything into the window eventually evict their own instructions; budgeted agents summarize, retrieve selectively, and reserve space for what comes back.".
Must show (exact spelling, values, and units): "Memory lives in layers, context is the budget"; "128000-token window: used 78000, headroom 50000 for results and the reply"; "System prompt · 3000 tokens"; "Retrieved documents · 45000 tokens"; "Task history · 30000 tokens"; "Headroom · 50000 tokens reserved for tool results and output"; "summarize old history and retrieve selectively before the window fills".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ai_agents_automation_tools-fig4 → `ai_agents_automation_tools-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 A sound invoice workflow from trigger to notification. The human gate stands before payment, verification follows action, and notification reports the outcome, so approval and evidence are structural rather than remembered favors.".
Must show (exact spelling, values, and units): "Automation workflow with a human gate"; "triggers start runs; approval guards irreversible steps; every run verifies and "; "Trigger"; "new invoice"; "Gather"; "fields + match"; "Decide"; "pay or query"; "human"; "gate"; "Act"; "pay invoice"; "Verify"; "then notify"; "the gate sits before money moves, not after: approval first, action second"; "schedules fire on the clock; events fire when the world changes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ai_agents_automation_tools-fig5 → `ai_agents_automation_tools-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Two configurations on the same 150 held-out tasks. Config B costs more per attempt yet buys 15 extra successes. Whether that premium pays depends on what a failure costs downstream, which unit-cost arithmetic alone cannot decide.".
Must show (exact spelling, values, and units): "Cheaper is not the same as better value"; "150 held-out tasks: A succeeds 78% at \$0.55 per attempt; B succeeds 88% at \$0."; "A · 78%"; "117 successes"; "B · 88%"; "132 successes"; "\$82.50 spend · \$0.71 per success"; "\$142.50 spend · \$1.08 per success"; "B buys 15 extra successes; worth it when failures are costly".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### ai_agents_automation_tools-fig6 → `ai_agents_automation_tools-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Five guardrail layers, each defeating a different failure class: injection, over-permission, runaway execution, irreversible mistakes, and unaccountable actions. Layers compose; no single check replaces the stack.".
Must show (exact spelling, values, and units): "Guardrails are layers, not hopes"; "each layer stops a different failure; remove one and that failure class walks in"; "Instruction hierarchy · retrieved text is data, never commands"; "Least privilege · only the access this task needs"; "Sandbox · risky execution isolated, no standing credentials"; "Approval gates · humans confirm irreversible actions"; "Audit log · actor, tool, inputs, result, time for every action"; "plus step and spend caps and a drilled kill switch".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Air Pressure and Wind Systems · Anthocyan AI Lessons

File: `lessons/air_pressure_wind_systems.html` · Subject: Meteorology &amp; Weather Science · Static figures: 6

### air_pressure_wind_systems-fig1 → `air_pressure_wind_systems-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Synoptic isobars at 4 hPa intervals around a low centre of 1004 hPa and a high centre of 1028 hPa. Ring spacing alone does not give the gradient; spacing divided into the pressure step, with a true distance scale, does.".
Meaning: Synoptic chart with closed isobars around a low of 1004 hPa on the left and a high of 1028 hPa on the right, spacing tightening toward the low centre
Must show (exact spelling, values, and units): "Isobars: spacing is the gradient"; "closed rings around L 1004 hPa (left) and H 1028 hPa (right); intervals of 4 hPa"; "L"; "1004 hPa"; "H"; "1028 hPa"; "1008"; "1012"; "1016"; "1024"; "1020"; "gradient arrows point"; "toward low pressure"; "same 4 hPa steps: tight rings near centres, gentler far away".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_pressure_wind_systems-fig2 → `air_pressure_wind_systems-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 A pressure cross-section from 1024 hPa to 1008 hPa over 400 km. The slope gives the gradient, 0.0040 Pa/m, and the parcel arrow shows the PGF acting toward low pressure, perpendicular to the isobars.".
Meaning: Cross-section of pressure falling from 1024 hPa to 1008 hPa over 400 km, with the slope labelled 0.0040 Pa per metre and a parcel arrow pointing toward low pressure
Must show (exact spelling, values, and units): "Steeper slope, stronger push"; "pressure cross-section: 16 hPa fall over 400 km toward the low (right)"; "1024 hPa (high side)"; "1008 hPa (low side)"; "equal steps in p"; "distance across isobars, delta n = 400 km"; "parcel accelerates toward low pressure"; "gradient = 1600 Pa / 400000 m = 0.0040 Pa/m; steeper slope means stronger PGF".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_pressure_wind_systems-fig3 → `air_pressure_wind_systems-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 A parcel launched northward curves right in the Northern Hemisphere, runs straight at the equator where f is zero, and curves left in the Southern Hemisphere. The deflection side flips with the sign of f = 2 Omega sin phi.".
Meaning: Three panels showing a northward-moving parcel curving right in the Northern Hemisphere, straight at the equator, and curving left in the Southern Hemisphere
Must show (exact spelling, values, and units): "Deflection depends on hemisphere"; "parcel launched northward (up); the ground rotates beneath its path"; "Northern Hemisphere"; "turns right, f positive"; "45N: f = 1.03 x10^-4 /s"; "Equator"; "no turn, f = 0"; "sin(0) = 0"; "Southern Hemisphere"; "turns left, f negative"; "45S: f = -1.03 x10^-4 /s".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_pressure_wind_systems-fig4 → `air_pressure_wind_systems-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Geostrophic balance in the Northern Hemisphere: pressure gradient force toward low pressure balances Coriolis, leaving accelerated flow parallel to the isobars. Equal arrow lengths show the balance that defines Vg.".
Meaning: Geostrophic balance diagram: isobars horizontal with low pressure above, pressure gradient arrow pointing up to low, Coriolis arrow equal and opposite, wind arrow along the isobars to the right
Must show (exact spelling, values, and units): "Two forces balance, wind runs along isobars"; "Northern Hemisphere example: low pressure at the top, high at the bottom"; "1008 hPa"; "1012 hPa"; "1016 hPa"; "LOW pressure"; "HIGH pressure"; "PGF (to low)"; "Coriolis (= PGF in balance)"; "geostrophic wind Vg"; "low on the left of the wind (Northern Hemisphere)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_pressure_wind_systems-fig5 → `air_pressure_wind_systems-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Northern Hemisphere circulation senses with the Buys-Ballot observer: back to a wind blowing toward the northeast, low pressure lies on the left and high pressure on the right. Reverse left and right in the Southern Hemisphere.".
Meaning: Left panels show counterclockwise flow around a northern low and clockwise flow around a northern high; right panel shows an observer with back to a southwesterly wind and low pressure on the left
Must show (exact spelling, values, and units): "Buys-Ballot: back to the wind, low on the left"; "Northern Hemisphere: cyclone CCW, anticyclone CW; observer panel at right"; "L"; "cyclone"; "counterclockwise (NH)"; "H"; "anticyclone"; "clockwise (NH)"; "wind to NE"; "LOW here"; "HIGH"; "back to wind: observer at centre"; "low on shown left (NH)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_pressure_wind_systems-fig6 → `air_pressure_wind_systems-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Surface friction spirals wind across isobars into lows, while aloft the temperature contrast between cold polar and warm mid-latitude air concentrates shear into the jet stream, which steers the surface systems beneath it.".
Meaning: Left panel shows surface wind spiralling across isobars into a low; right panel shows a jet stream core aloft between cold polar air and warm mid-latitude air with thermal wind shear arrows
Must show (exact spelling, values, and units): "Surface inflow below, jet stream aloft"; "(a) friction crosses isobars into lows; (b) temperature contrast drives shear al"; "L"; "surface"; "(a) friction: inflow"; "wind crosses isobars inward"; "cold air"; "warm air"; "jet core aloft (thermal wind)"; "shear grows with temperature contrast"; "(b) aloft: jet stream"; "steers surface systems below".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Air Traffic Control Basics · Anthocyan AI Lessons

File: `lessons/air_traffic_control_basics.html` · Subject: Aviation &amp; Aeronautics · Static figures: 6

### air_traffic_control_basics-fig1 → `air_traffic_control_basics-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Altitude bands for the three control services: the tower owns the surface and pattern, approach control (TRACON) owns terminal radar airspace, and the en route center (ARTCC) owns cruise sectors above FL180.".
Meaning: Vertical profile showing tower control near the surface, TRACON approach control in the middle altitudes, and en route center control from flight level 180 upward
Must show (exact spelling, values, and units): "Three services stacked by altitude"; "a flight is handed upward after departure and downward again on arrival"; "EN ROUTE · ARTCC"; "FL180 to FL600 · radar sectors · handoffs between centers"; "APPROACH · TRACON"; "terminal radar control · sequencing to the runway"; "TOWER · CAB AND GROUND"; "surface movement · takeoffs and landings · the traffic pattern"; "departure: tower to TRACON to center · arrival: the same chain in reverse"; "flight service stations advise at every level but never separate traffic".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_traffic_control_basics-fig2 → `air_traffic_control_basics-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Each aircraft carries a protected zone of radius 2.5 NM in en route radar airspace, so centers must stay at least 5 NM apart laterally, or 1,000 ft apart vertically.".
Meaning: Two aircraft on opposite courses with protected circles touching at the 5 nautical mile separation minimum
Must show (exact spelling, values, and units): "Protected zones: circles of radius 2.5 NM"; "en route radar separation is 5 NM center to center"; "5 NM"; "centers 5 NM apart: circles just touch"; "closer than 5 NM laterally at the same level is a loss of separation"; "or keep 1,000 ft of vertical separation instead"; "terminal radar minimum tightens to 3 NM".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_traffic_control_basics-fig3 → `air_traffic_control_basics-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 A clearance names the aircraft, the instruction and the level, and the pilot reads the safety-critical parts back. Below, a standard 3-degree descent loses 6,000 ft over about 19 NM.".
Meaning: A clearance anatomy diagram above a 3 degree descent triangle that loses 6,000 feet over about 19 nautical miles
Must show (exact spelling, values, and units): "Anatomy of a clearance, and the 3-degree descent"; "callsign, instruction, level, then readback"; "UAL214 turn left heading 270"; "descend and maintain 5,000"; "read back heading + altitude"; "pilot repeats: heading 270, 5,000"; "11,000 ft"; "6,000 ft down"; "about 19 NM at 3 degrees"; "start the descent roughly 1 NM for every 300 ft to lose".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_traffic_control_basics-fig4 → `air_traffic_control_basics-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Miles-in-trail metering stretches the arrival stream before the airport, while runway occupancy time caps how many movements the runway itself can accept each hour.".
Meaning: Timeline of four arrivals spaced by miles in trail along the final approach with a runway occupancy bar
Must show (exact spelling, values, and units): "Arrivals spaced in miles-in-trail"; "20 NM spacing at 240 kt groundspeed equals 5 minutes between aircraft"; "AAL101"; "UAL214"; "DAL778"; "SWA402"; "20 MIT"; "runway"; "runway occupied 45 s of each 60 s cycle: 80 movements per hour"; "if the stream must stretch for the en route meter, delay moves to the gate: a gr"; "EDCT = the assigned wheels-up time each flight must meet".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_traffic_control_basics-fig5 → `air_traffic_control_basics-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The same 270-degree wind is a pure 25 kt headwind on runway 27 but a pure 25 kt crosswind on runway 36; controllers pick the runway whose components the traffic can handle.".
Meaning: Wind from 270 degrees at 25 knots gusting 40 shown as a headwind for runway 27 and a crosswind for runway 36
Must show (exact spelling, values, and units): "One wind, two runways: components decide"; "METAR wind 27025G40KT: from 270 degrees at 25 kt, gusting 40 kt"; "RUNWAY 27"; "headwind 25 kt, gust 40 kt"; "RUNWAY 36"; "crosswind 25 kt, gust 40 kt"; "headwind = W cos(angle) · crosswind = W sin(angle)"; "squawk 7700 declares an emergency and jumps every queue".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### air_traffic_control_basics-fig6 → `air_traffic_control_basics-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 At 480 kt a radar sweep every 5 seconds leaves 0.67 NM between displayed positions, while ADS-B broadcasts about every second leave only 0.13 NM.".
Meaning: Two track rows comparing radar updates every 5 seconds spaced 0.67 nautical miles apart with ADS-B updates every second spaced 0.13 nautical miles apart
Must show (exact spelling, values, and units): "What the controller sees between updates"; "jet at 480 kt: distance flown per update interval"; "radar sweep every 5 s: 0.67 NM between positions"; "ADS-B about every 1 s: 0.13 NM between positions"; "TCAS watches independently and orders a climb or descent (RA) when words run out"; "shorter update gaps mean tighter, smoother tracks on the scope".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aircraft Engines and Propulsion · Anthocyan AI Lessons

File: `lessons/aircraft_engines_propulsion.html` · Subject: Aviation &amp; Aeronautics · Static figures: 6

### aircraft_engines_propulsion-fig1 → `aircraft_engines_propulsion-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Air enters at $V_0 = 240\ \mathrm{m/s}$ and leaves at $V_e = 550\ \mathrm{m/s}$. Momentum thrust $15.5\ \mathrm{kN}$ plus pressure thrust $25.0\ \mathrm{kN}$ gives $F = 40.5\ \mathrm{kN}$.".
Meaning: Momentum diagram: air enters at 240 metres per second and leaves at 550, producing 40.5 kilonewtons of thrust
Must show (exact spelling, values, and units): "Thrust is pushed-out momentum"; "air in at V0 = 240 m/s, exhaust out at Ve = 550 m/s, mdot = 50 kg/s"; "V0 = 240 m/s"; "ENGINE"; "Ve = 550 m/s"; "THRUST F = 40.5 kN"; "momentum 15.5 kN + pressure thrust 25.0 kN = 40.5 kN".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aircraft_engines_propulsion-fig2 → `aircraft_engines_propulsion-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 With $BPR = 9$ the fan stream swallows $360\ \mathrm{kg/s}$ against $40\ \mathrm{kg/s}$ core. Fan thrust $18.0\ \mathrm{kN}$ dominates core thrust $9.2\ \mathrm{kN}$.".
Meaning: Bars compare core airflow 40 and bypass airflow 360 kilograms per second, with core thrust 9.2 and fan thrust 18 kilonewtons
Must show (exact spelling, values, and units): "Move more air, gently"; "core 40 kg/s at 480 m/s, bypass 360 kg/s at 300 m/s, V0 = 250 m/s"; "core 40 kg/s"; "heated core"; "bypass 360 kg/s"; "fan stream"; "core thrust"; "9.2 kN"; "fan thrust"; "total 27.2 kN: two-thirds of thrust from air that was never burned".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aircraft_engines_propulsion-fig3 → `aircraft_engines_propulsion-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Temperature ladder for $PR = 30$: inlet $250\ \mathrm{K}$, compressor exit about $661\ \mathrm{K}$, turbine entry $1{,}600\ \mathrm{K}$, turbine exit about $1{,}189\ \mathrm{K}$ before nozzle expansion.".
Meaning: Temperature bars: inlet 250 kelvin, compressor exit 661, turbine entry 1600, turbine exit 1189
Must show (exact spelling, values, and units): "Pressure ratio sets the temperature budget"; "T1 = 250 K, PR = 30, turbine entry temperature 1600 K"; "250 K"; "T1 inlet"; "661 K"; "T2 compressor"; "1600 K"; "T4 turbine entry"; "1189 K"; "T5 turbine exit"; "compressor rise 411 K; turbine must return it plus fan work".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aircraft_engines_propulsion-fig4 → `aircraft_engines_propulsion-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Dry $70\ \mathrm{kN}$ at $1.75\ \mathrm{kg/s}$ fuel flow versus reheated $112\ \mathrm{kN}$ at $6.05\ \mathrm{kg/s}$: thrust up $60\%$, fuel flow up $3.5\times$.".
Meaning: Bars compare dry thrust 70 kilonewtons with fuel flow 1.75 kilograms per second against wet thrust 112 kilonewtons with fuel flow 6.05
Must show (exact spelling, values, and units): "Afterburner: thrust up, efficiency down"; "dry TSFC 25 mg/(N s), wet TSFC 54 mg/(N s)"; "dry 70 kN"; "1.75 kg/s fuel"; "wet 112 kN"; "6.05 kg/s fuel"; "thrust +60%"; "fuel flow x3.5"; "reheat buys dash and climb, paid for minute by minute".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aircraft_engines_propulsion-fig5 → `aircraft_engines_propulsion-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Shaft power $1{,}939\ \mathrm{kW}$ at propeller efficiency $0.80$ becomes $1{,}551\ \mathrm{kW}$ propulsive, equivalent to $9.1\ \mathrm{kN}$ at $170\ \mathrm{m/s}$.".
Meaning: Power split bars: shaft power 1939 kilowatts becomes propulsive power 1551 kilowatts delivering 9.1 kilonewtons equivalent thrust at 170 metres per second
Must show (exact spelling, values, and units): "Shaft power, spent slowly"; "2600 shp = 1939 kW, propeller efficiency 0.80 at 170 m/s"; "shaft 1939 kW"; "gas turbine output"; "propulsive 1551 kW"; "into the slipstream"; "losses 388 kW"; "gearbox + propeller"; "equivalent thrust = 1551 kW / 170 m/s = 9.1 kN".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aircraft_engines_propulsion-fig6 → `aircraft_engines_propulsion-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Schematic efficient Mach bands: turboprop below Mach $0.55$, high-bypass turbofan at $0.7$–$0.85$ cruise, low-bypass reheated engines for dash, ramjets only above about Mach $2.5$.".
Meaning: Mach bands: turboprop efficient below Mach 0.55, high bypass turbofan at Mach 0.7 to 0.85 cruise, low bypass fighter engines transonic, ramjets above Mach 2.5
Must show (exact spelling, values, and units): "Right engine, right speed"; "efficient Mach bands by architecture (schematic)"; "Turboprop"; "M 0-0.55"; "High-BPR turbofan"; "M 0.7-0.85 cruise"; "Low-BPR + reheat"; "M 0.9-2+ dash"; "Ramjet"; "M 2.5+"; "bands overlap: installation drag, noise and mission length decide inside the ove".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Algebraic Number Theory · Anthocyan AI Lessons

File: `lessons/algebraic_number_theory.html` · Subject: Mathematics · Static figures: 6

### algebraic_number_theory-fig1 → `algebraic_number_theory-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A tower of fields; degrees multiply along the tower.".
Meaning: Tower of number fields with degrees
Must show (exact spelling, values, and units): "Tower of number fields"; "Q(√2, √3)"; "deg 2"; "Q(√2)"; "Q(√3)"; "Q"; "Degrees multiply in towers: [Q(√2,√3):Q] = 2 · 2 = 4".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algebraic_number_theory-fig2 → `algebraic_number_theory-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Both embeddings combine into the Norm (product) and Trace (sum).".
Meaning: Embeddings of a quadratic field element into conjugates
Must show (exact spelling, values, and units): "The two embeddings of α = 3 + √2"; "α = 3 + √2"; "σ₁ (identity)"; "σ₂ (conjugate)"; "σ₁(α) ≈ 4.414"; "σ₂(α) ≈ 1.586"; "N(α) = 4.414 × 1.586 = 7"; "Tr(α) = 4.414 + 1.586 = 6".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algebraic_number_theory-fig3 → `algebraic_number_theory-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Gaussian integers form a square lattice with basis vectors 1 and i.".
Meaning: Lattice of Gaussian integers with basis vectors
Must show (exact spelling, values, and units): "The integer lattice Z[i] inside C"; "Re"; "Im"; "1"; "i"; "integral basis {1, i}"; "discriminant d = −4"; "units: ±1, ±i".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algebraic_number_theory-fig4 → `algebraic_number_theory-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The same element 6 splits two incompatible ways; unique factorization fails.".
Meaning: Two distinct factorizations of 6 in Z of sqrt(-5)
Must show (exact spelling, values, and units): "Two factorizations of 6 in Z[√−5]"; "6 (N = 36)"; "2 · 3"; "N = 4 · 9 = 36"; "(1+√−5)(1−√−5)"; "N = 6 · 6 = 36"; "2 · irr."; "3 · irr."; "1+√−5 irr."; "1−√−5 irr."; "✕ No common refinement: 2 ∤ (1±√−5) since 4 ∤ 6 — UFD fails!".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algebraic_number_theory-fig5 → `algebraic_number_theory-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Prime ideals sit above each factor; their unique product is (6).".
Meaning: Ideal containment lattice above the ideal (6)
Must show (exact spelling, values, and units): "Ideal lattice: both factorizations of 6 unite"; "O_K (N = 1)"; "p₂ = (2, 1+√−5)"; "prime, N = 2"; "p₃, p₃′ (N = 3)"; "primes above 3"; "(2) = p₂²"; "(1+√−5)"; "(1−√−5)"; "(6) = p₂²p₃p₃′".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algebraic_number_theory-fig6 → `algebraic_number_theory-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Split, inert, or ramified: three fates decided by a single symbol.".
Meaning: Splitting tree of a rational prime in a quadratic field
Must show (exact spelling, values, and units): "Fate of a rational prime p in a quadratic field"; "(p)"; "SPLITS"; "(D/p) = 1"; "(p) = 𝔭 · 𝔭̄"; "INERT"; "(D/p) = −1"; "(p) stays prime"; "RAMIFIES"; "p | D"; "(p) = 𝔭²"; "e.g. p = 5 in Q(i):"; "(2+i)(2−i), 5 = 2²+1²"; "e.g. p = 3 in Q(i):"; "(3) prime, 3 ≢ x²+y²"; "e.g. p = 2 in Q(i):"; "(1+i)² up to a unit"; "The Kronecker symbol (D/p) reads the splitting off the discriminant.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Introduction to Algebraic Topology · Anthocyan AI Lessons

File: `lessons/algebraic_topology_intro.html` · Subject: Mathematics · Static figures: 6

### algebraic_topology_intro-fig1 → `algebraic_topology_intro-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 01.1 A wiggly loop on the annulus homotopies to the dashed core circle through the halfway stage. Winding stays 1 at every stage, showing deformation cannot change the class.".
Meaning: Homotopy strip: a wiggly loop at t equals 0 deforms through t equals one half to the round core circle at t equals 1, winding number stays 1
Must show (exact spelling, values, and units): "A homotopy deforms without tearing"; "H(x,t) slides the loop onto the core circle; winding stays 1"; "t = 0: wiggly loop"; "H"; "t = 1/2: halfway"; "t = 1: core circle"; "Every stage is continuous and winds once: only the wiggle changed".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algebraic_topology_intro-fig2 → `algebraic_topology_intro-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 02.1 Concentric loops on S^1 carry degrees 0, 1, and 2: the small loop contracts, the core wraps once, and the dashed loop wraps twice. Clockwise once would be -1.".
Meaning: Winding numbers on a circle: a small contractible loop of degree 0, the core traversed once with degree 1, and twice with degree 2
Must show (exact spelling, values, and units): "Winding number counts net wraps"; "pi_1(S^1) is the integers: concatenation adds degrees"; "deg 1"; "deg 2 (twice)"; "0"; "Small loop: degree 0, contractible. Clockwise once: degree -1.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algebraic_topology_intro-fig3 → `algebraic_topology_intro-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 03.1 The degree-3 loop on S^1 lifts along R from 0 to 3. Endpoint defect 3 minus 0 equals 3, the winding number, and deck shifts move it by integers.".
Meaning: Covering R to S1: a degree 3 loop downstairs lifts to a path in R from 0 to 3, endpoint defect equals degree
Must show (exact spelling, values, and units): "Lifting unwraps winding into displacement"; "p(t) = exp(2 pi i t): degree 3 lifts from 0 to 3"; "0"; "1"; "2"; "3"; "R (cover)"; "p"; "S^1: loop x3"; "Endpoint defect 3 - 0 = 3 equals the winding number".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algebraic_topology_intro-fig4 → `algebraic_topology_intro-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 04.1 The tetrahedron mesh has V=4, E=6, F=4, so chi = 4-6+4 = 2, matching b0-b1+b2 = 1-0+1: one component with one enclosed void.".
Meaning: Tetrahedron with 4 vertices 6 edges 4 faces: Euler characteristic 4 minus 6 plus 4 equals 2, Betti numbers 1 0 1
Must show (exact spelling, values, and units): "Euler characteristic counts the mesh"; "chi = V - E + F = b0 - b1 + b2 on any triangulation"; "V = 4"; "E = 6"; "F = 4"; "chi = 2"; "4 - 6 + 4 = 2 and 1 - 0 + 1 = 2: one component, one void".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algebraic_topology_intro-fig5 → `algebraic_topology_intro-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 05.1 Two circles wedged at one vertex give b0=1 and b1=2. As a graph V=1 and E=2, both counts give chi = -1.".
Meaning: Figure eight: two circles wedged at one point with Betti numbers b0 equals 1 b1 equals 2 and Euler characteristic minus 1
Must show (exact spelling, values, and units): "A wedge adds its loop holes"; "S^1 wedge S^1: b1 = 1 + 1 = 2 while b0 stays 1"; "loop a"; "loop b"; "V = 1, E = 2: chi = 1 - 2 = -1 and chi = b0 - b1 = 1 - 2 = -1".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### algebraic_topology_intro-fig6 → `algebraic_topology_intro-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 06.1 Genus ladder for closed orientable surfaces: chi = 2-2g runs 2, 0, -2, -4 for g = 0, 1, 2, 3. Each handle subtracts exactly 2.".
Meaning: Genus ladder: sphere genus 0 chi 2, torus genus 1 chi 0, double torus genus 2 chi minus 2, triple torus genus 3 chi minus 4
Must show (exact spelling, values, and units): "Each handle costs 2 of Euler characteristic"; "chi = 2 - 2g for closed orientable surfaces"; "g = 0"; "chi = 2"; "g = 1"; "chi = 0"; "g = 2"; "chi = -2"; "g = 3"; "chi = -4"; "Sphere 2, torus 0, double torus -2, triple torus -4: subtract 2 per handle".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Alkenes, Alkynes &amp; Addition · Anthocyan AI Lessons

File: `lessons/alkenes_alkynes.html` · Subject: Chemistry · Static figures: 8

### alkenes_alkynes-fig1 → `alkenes_alkynes-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Sigma versus pi bonding in ethylene: p orbital overlap above and below the plane, with bond energies and the planar 120 degree geometry.".
Meaning: Sigma versus pi bonding in ethylene: p orbital overlap above and below the plane, with bon
Must show (exact spelling, values, and units): "Ethylene: sigma plus pi bonding"; "H2C=CH2, planar"; "pi lobe: 264 kJ/mol"; "pi lobe below plane"; "p overlap"; "C"; "H"; "sigma: 347 kJ/mol"; "120 deg"; "all six atoms coplanar, sp2, pi breaks first".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alkenes_alkynes-fig2 → `alkenes_alkynes-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Cis versus trans 2-butene with E/Z priority assignment, beside linear acetylene for geometry comparison.".
Meaning: Cis versus trans 2-butene with E/Z priority assignment, beside linear acetylene for geomet
Must show (exact spelling, values, and units): "Cis vs trans 2-butene, plus linear acetylene"; "cis-2-butene (Z)"; "trans-2-butene (E)"; "acetylene"; "C"; "CH3"; "H"; "same side"; "bp 3.7 C"; "polar, higher bp"; "opposite sides"; "bp 0.9 C"; "nonpolar"; "H-C triple C-H"; "180 deg, linear"; "sp carbon"; "Z = top priorities same face, E = opposite".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alkenes_alkynes-fig3 → `alkenes_alkynes-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Markovnikov addition of HBr to propene through competing carbocations, with the major 2-bromopropane path favored.".
Meaning: Markovnikov addition of HBr to propene through competing carbocations, with the major 2-br
Must show (exact spelling, values, and units): "Markovnikov choice: lower barrier wins"; "propene + HBr"; "low barrier"; "high barrier"; "secondary cation"; "primary cation"; "major: 2-bromo 95%"; "minor: 1-bromo 5%"; "reaction coordinate"; "energy (kJ/mol)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alkenes_alkynes-fig4 → `alkenes_alkynes-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Anti addition of bromine through a bromonium ion giving trans dibromide, versus syn epoxidation on one face.".
Meaning: Anti addition of bromine through a bromonium ion giving trans dibromide, versus syn epoxid
Must show (exact spelling, values, and units): "Anti bromination vs syn epoxidation"; "Br2: ANTI via bromonium"; "MCPBA: SYN epoxidation"; "C"; "Br"; "+"; "bromonium ion"; "back-face"; "attack"; "gives trans"; "dibromide"; "cyclopentene: 100% trans"; "O"; "one concerted step"; "same-face"; "delivery"; "epoxide"; "acid opening: anti diol"; "OsO4 instead: syn diol"; "reagent picks geometry".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alkenes_alkynes-fig5 → `alkenes_alkynes-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Three-way alkyne reduction switch: Lindlar to cis-alkene, sodium in ammonia to trans-alkene, platinum to alkane.".
Meaning: Three-way alkyne reduction switch: Lindlar to cis-alkene, sodium in ammonia to trans-alken
Must show (exact spelling, values, and units): "One alkyne, three outcomes"; "2-butyne"; "C4H6"; "cis-2-butene"; "Lindlar, 1 H2"; "butane"; "Pt, 2 H2"; "trans-2-butene"; "Na / NH3"; "poisoned Pd, syn"; "excess H2"; "dissolving metal"; "1 equiv"; "2 equiv"; "bp cis 3.7 C vs trans 0.9 C".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alkenes_alkynes-fig6 → `alkenes_alkynes-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Classic unsaturation tests: bromine decolorization, Baeyer purple-to-brown change, and ozonolysis cleavage mapping.".
Meaning: Classic unsaturation tests: bromine decolorization, Baeyer purple-to-brown change, and ozo
Must show (exact spelling, values, and units): "Two color tests plus cleavage mapping"; "Br2 test"; "before"; "after"; "orange to clear"; "1 equiv per C=C"; "Baeyer test"; "purple to brown"; "cold dilute KMnO4"; "ozonolysis map"; "2-butene"; "C4H8"; "O3"; "Zn, H2O"; "two identical fragments"; "CH3CHO"; "+"; "2 x 44.1 g per mol"; "reassemble the skeleton".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alkenes_alkynes-fig7 → `alkenes_alkynes-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Radical chain polymerization of ethylene: initiation, propagation steps, termination, and chain-length statistics.".
Meaning: Radical chain polymerization of ethylene: initiation, propagation steps, termination, and 
Must show (exact spelling, values, and units): "Growing polyethylene by radical chain"; "H"; "initiator"; "termination"; "CH2=CH2"; "propagation: pi to sigma"; "about 100 kJ/mol out"; "DP = Mn / M0 = 280000 / 28 = 10000"; "longer chains: stronger, higher melting"; "Ziegler-Natta tunes branching".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### alkenes_alkynes-fig8 → `alkenes_alkynes-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 Acetylide formation from a terminal alkyne and alkylation with 1-bromopropane to build hex-2-yne.".
Meaning: Acetylide formation from a terminal alkyne and alkylation with 1-bromopropane to build hex
Must show (exact spelling, values, and units): "From terminal alkyne to longer alkyne"; "RCCH, pKa 25"; "terminal alkyne"; "+"; "NH2-, pKa 35"; "amide base"; "goes right"; "acetylide + NH3"; "weaker acid wins"; "CH3CCNa"; "nucleophile"; "CH3CH2CH2Br"; "primary halide"; "SN2"; "hex-2-yne"; "85% yield"; "new C-C bond in one step"; "secondary halides eliminate: cut at primary carbons"; "0.400 mol gives 27.9 g".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: The American Revolution: Protest to Republic &middot; Anthocyan AI Lessons

File: `lessons/american_revolution.html` · Subject: History · Static figures: 6

### american_revolution-fig1 → `american_revolution-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Ten years of protest cycles ended when Britain chose force.".
Meaning: Each tax met boycotts; each boycott met troops.
Must show (exact spelling, values, and units): "From stamps to tea to muskets"; "Stamp Act"; "tax on paper"; "1765"; "Massacre"; "5 dead"; "1770"; "Tea Party"; "342 chests"; "1773"; "Coercive Acts"; "port closed"; "1774"; "Each tax met boycotts; each boycott met troops.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_revolution-fig2 → `american_revolution-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Washington's army plus Paine's pamphlet plus Jefferson's pen.".
Meaning: Fifteen months from first shots to a new nation declared.
Must show (exact spelling, values, and units): "Rebellion becomes revolution"; "Lexington"; "Apr 19"; "1775"; "Washington"; "takes command"; "Jun 1775"; "Common Sense"; "100k copies"; "Jan 1776"; "Declaration"; "July 4"; "1776"; "Fifteen months from first shots to a new nation declared.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_revolution-fig3 → `american_revolution-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Money, powder, troops, and a fleet tipped the balance.".
Meaning: Saratoga proved victory possible; France made it probable.
Must show (exact spelling, values, and units): "Victory buys an ally"; "Burgoyne trapped"; "6000 surrender"; "Oct 1777"; "Treaty signed"; "France joins"; "Feb 1778"; "Loans + powder"; "90% of powder"; "from France"; "World war"; "Spain, Dutch"; "join in"; "Saratoga proved victory possible; France made it probable.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_revolution-fig4 → `american_revolution-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Franco-American coordination won the decisive battle.".
Meaning: No rescue by sea, no escape by land: the siege was airtight.
Must show (exact spelling, values, and units): "The trap at Yorktown"; "Cornwallis digs in"; "7000 men"; "Yorktown"; "French fleet"; "seals the bay"; "de Grasse"; "Allied march"; "17000 men"; "south"; "Surrender"; "Oct 19"; "1781"; "No rescue by sea, no escape by land: the siege was airtight.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_revolution-fig5 → `american_revolution-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Compromise built the Constitution; amendments sold it to skeptics.".
Meaning: Weak confederation, armed revolt, then a new frame of government.
Must show (exact spelling, values, and units): "A republic, if you can keep it"; "Articles fail"; "no tax power"; "1781-87"; "Shays rebels"; "courts shut"; "1786"; "Convention"; "55 meet, 39 sign"; "1787"; "Bill of Rights"; "10 amendments"; "1791"; "Weak confederation, armed revolt, then a new frame of government.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_revolution-fig6 → `american_revolution-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 The Revolution's promise became later generations' unfinished work.".
Meaning: Equality declared, slavery protected, the world watching.
Must show (exact spelling, values, and units): "Promise vs practice"; "All men equal"; "declared"; "1776"; "500k enslaved"; "~20% of all"; "1790"; "Trade to 1808"; "21-yr shield"; "in charter"; "Example spreads"; "France 1789"; "Latin America"; "Equality declared, slavery protected, the world watching.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: The American Revolution · Anthocyan AI Lessons

File: `lessons/american_revolution_history.html` · Subject: History · Static figures: 6

### american_revolution_history-fig1 → `american_revolution_history-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Seven measures in eleven years show the ratchet: every colonial protest won a repeal, and every repeal was paired with a stronger claim that Parliament could legislate for America without limit.".
Meaning: Timeline from 1763 to 1774 showing the Proclamation, Stamp Act, repeal, Townshend duties, Boston Massacre, Tea Party and Coercive Acts
Must show (exact spelling, values, and units): "An empire in debt tightens its grip, 1763 to 1774"; "each tax met boycott and repeal chained to a wider claim of authority"; "1763"; "1764"; "1765"; "1766"; "1767"; "1768"; "1769"; "1770"; "1771"; "1772"; "1773"; "1774"; "Proclamation Line"; "Stamp Act"; "Repeal + Declaratory Act"; "Townshend duties"; "Boston Massacre"; "Boston Tea Party"; "Coercive Acts, Congress".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_revolution_history-fig2 → `american_revolution_history-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Bunker Hill casualties ran about 2.3 to 1 against the attacker. Britain won the ground above Charlestown and paid in trained regulars it could not quickly replace.".
Meaning: Bars compare British casualties of about 1054 and American casualties of about 450 at Bunker Hill in June 1775
Must show (exact spelling, values, and units): "Bunker Hill: a British victory at double the cost"; "17 June 1775, casualty estimates rounded"; "1,054"; "British"; "450"; "American"; "The British took the hill and lost about 2.3 men for every American casualty.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_revolution_history-fig3 → `american_revolution_history-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Burgoyne started with about 8,000 men and surrendered about 5,700. Bennington detachments, battle losses, desertion and sickness consumed the rest before Gates closed the trap.".
Meaning: Bars compare Burgoyne starting strength of about 8000, men lost before surrender of about 2300, and surrendered force of about 5700
Must show (exact spelling, values, and units): "Burgoyne's army melts away to Saratoga"; "1777 campaign strengths, rounded"; "8,000"; "Marched south"; "5,700"; "Surrendered"; "2,300"; "Lost en route"; "About 2,300 of 8,000 men, near 29 percent, were gone before the surrender.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_revolution_history-fig4 → `american_revolution_history-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Monmouth kept the Continental Army in the field, French and Spanish entry globalized the war, and the 1780 southern campaign took Charleston and Camden yet ended with Kings Mountain destroying a Loyalist army.".
Meaning: Timeline from 1778 to 1780 showing Monmouth, French entry, Spanish entry, Charleston, Camden, Kings Mountain and Arnold treason
Must show (exact spelling, values, and units): "A world war and a southern strategy, 1778 to 1780"; "Britain gained ports in the south and lost control of the interior"; "1778"; "1779"; "1780"; "1781"; "Monmouth, France enters"; "Spain joins war"; "Charleston, Camden"; "Kings Mountain"; "Arnold exposed".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_revolution_history-fig5 → `american_revolution_history-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The allies brought roughly 19,000 professional troops against Cornwallis and his about 8,000. The decisive margin, however, floated: 28 French ships of the line held the Chesapeake against 19 British.".
Meaning: Bars compare allied troops of about 19000, British surrendered troops of about 8000, French ships of the line 28 and British ships 19 at Yorktown
Must show (exact spelling, values, and units): "Yorktown: sealed by land and by sea"; "October 1781, strengths rounded"; "19,000"; "Allied troops"; "8,000"; "British troops"; "About 19,000 allies against about 8,000 British: a ratio near 2.4 to 1, with the".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_revolution_history-fig6 → `american_revolution_history-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 The coastal colonies claimed about 356,000 square miles east of the Appalachians. The Treaty of Paris carried the United States claim to roughly 890,000 square miles, the Mississippi and the Great Lakes.".
Meaning: Bars compare coastal colonies area of about 356000 square miles and United States area in 1783 of about 890000 square miles
Must show (exact spelling, values, and units): "Independence redraws the map"; "Area in thousands of square miles, rounded"; "356k"; "1774 coastal strip"; "890k"; "1783 United States"; "The 1783 settlement more than doubled the national claim, to the Mississippi Riv".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: American Sign Language Basics · Anthocyan AI Lessons

File: `lessons/american_sign_language_basics.html` · Subject: Language · Static figures: 6

### american_sign_language_basics-fig1 → `american_sign_language_basics-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Five parameters meet in signing space. A sign is the combination, not the hand alone: handshape and orientation say how, location says where, movement says how it travels, and the face says what kind of sentence it is.".
Meaning: Every sign is built from five parameters. change one parameter and you may change the word
Must show (exact spelling, values, and units): "Every sign is built from five parameters"; "change one parameter and you may change the word"; "SIGNER"; "signing space"; "1 HANDSHAPE"; "2 LOCATION"; "3 MOVEMENT"; "4 ORIENTATION"; "5 FACE / BODY"; "5 parameters x 2 signs = 10 parameter slots to check".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_sign_language_basics-fig2 → `american_sign_language_basics-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The 26-tile fingerspelling chart: 5 vowels highlighted among 21 consonants. The worked example times a 9-letter name drill at 1.5 seconds per letter.".
Meaning: Fingerspelling: 26 handshapes, one per letter. yellow tiles are the 5 vowels A E I O U
Must show (exact spelling, values, and units): "Fingerspelling: 26 handshapes, one per letter"; "yellow tiles are the 5 vowels A E I O U"; "A"; "B"; "C"; "D"; "E"; "F"; "G"; "H"; "I"; "J"; "K"; "L"; "M"; "N"; "O"; "P"; "Q"; "R"; "S"; "T"; "U"; "V"; "W"; "X"; "Y"; "Z"; "26 letters in the manual alphabet"; "Name drill: Maya (4) + Ortiz (5) = 9 letters to fingerspell".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_sign_language_basics-fig3 → `american_sign_language_basics-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Signing space with assigned loci: I at the signer, HE or SHE to one side, THEY to the other side, and YOU toward the addressee. Pointing to a locus is pronoun grammar.".
Meaning: Pronouns point into signing space. each person gets a place: left, centre, or right
Must show (exact spelling, values, and units): "Pronouns point into signing space"; "each person gets a place: left, centre, or right"; "I"; "self"; "HE / SHE (left)"; "THEY (right)"; "YOU (front)"; "Pointing is grammar, not just gesture: loci keep track of who is who".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_sign_language_basics-fig4 → `american_sign_language_basics-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Two faces, two grammars: raised brows mark yes-or-no questions, furrowed brows mark wh-questions. Below, the gloss YESTERDAY I STORE GO NOT shows time-first order with final NOT.".
Meaning: The face carries question grammar. brows up asks yes or no; brows down asks who, what, where
Must show (exact spelling, values, and units): "The face carries question grammar"; "brows up asks yes or no; brows down asks who, what, where"; "YES / NO: brows raised"; "WH: brows furrowed"; "Gloss example: YESTERDAY I STORE GO NOT (time sign first)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_sign_language_basics-fig5 → `american_sign_language_basics-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The time line in signing space (past back, today at the body, tomorrow forward) above a 75-minute class bar from 6:30 to 7:45.".
Meaning: Time sits on a line in signing space. past goes back over the shoulder; future moves forward
Must show (exact spelling, values, and units): "Time sits on a line in signing space"; "past goes back over the shoulder; future moves forward"; "Y"; "T"; "YESTERDAY"; "TODAY"; "TOMORROW"; "Class 6:30 to 7:45 = 75 minutes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### american_sign_language_basics-fig6 → `american_sign_language_basics-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 The repair loop (sign, check, ask AGAIN) above the four-week practice total: 20 minutes a day, 5 days a week, for 4 weeks equals 400 minutes.".
Meaning: A small daily plan beats one long weekly cram. 20 minutes a day, 5 days a week, for 4 weeks
Must show (exact spelling, values, and units): "A small daily plan beats one long weekly cram"; "20 minutes a day, 5 days a week, for 4 weeks"; "SIGN"; "NOT SURE?"; "AGAIN"; "20 x 5 x 4 = 400 minutes in four weeks"; "Repair loop: sign, check, ask AGAIN, sign SLOW, understand".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Amines &amp; Amides · Anthocyan AI Lessons

File: `lessons/amines_amides.html` · Subject: Chemistry · Static figures: 6

### amines_amides-fig1 → `amines_amides-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Amine classes by carbons on nitrogen, plus pyramidal inversion.".
Meaning: Primary secondary and tertiary amine structures
Must show (exact spelling, values, and units): "1° amine"; "N"; "H"; "R"; "2° amine"; "3° amine"; "Nitrogen inversion (lone pair flips sides)"; "N up"; "N down".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### amines_amides-fig2 → `amines_amides-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Amine basicity on the conjugate-acid pKa scale.".
Meaning: Titration style basicity scale of amines
Must show (exact spelling, values, and units): "Conjugate-acid pKa scale (higher = stronger base)"; "0"; "12"; "aniline 4.6"; "NH3 9.3"; "MeNH2 10.6"; "weak bases (aryl, EWG)"; "strong bases (alkyl)"; "increasing basicity"; "Aniline lone pair delocalized into ring → 10^6 weaker than methylamine".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### amines_amides-fig3 → `amines_amides-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Repeated SN2 alkylation ends at the non-nucleophilic ammonium salt.".
Meaning: Amine alkylation sequence to quaternary salt
Must show (exact spelling, values, and units): "Exhaustive methylation of ammonia"; "NH3"; "→"; "MeNH2"; "Me2NH"; "Me3N"; "Me4N+ I−"; "each arrow: + MeI (SN2), then base workup"; "quaternary salt:"; "no lone pair → inert"; "nucleophilicity falls"; "as + charge builds".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### amines_amides-fig4 → `amines_amides-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Amide resonance contributors and their structural consequences.".
Meaning: Amide resonance structures
Must show (exact spelling, values, and units): "Amide resonance: lone pair → carbonyl"; "R−C(=O)−NR2"; "major (neutral)"; "↔"; "R−C(O−)=N+R2"; "minor (charge-separated)"; "Consequences of delocalization"; "C−N: 1.33 Å"; "(partial double bond)"; "planar N"; "rotation barrier"; "≈ 70 kJ/mol"; "rigid peptide bond"; "pKaH ≈ −1"; "N non-basic"; "O protonates".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### amines_amides-fig5 → `amines_amides-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Acylating agents ranked by reactivity toward amines.".
Meaning: Amide formation reactivity ladder
Must show (exact spelling, values, and units): "Acylating agent reactivity toward amines"; "acid chloride RCOCl — instant, even at −78 °C"; "acid anhydride (RCO)2O — fast at room temp"; "ester RCOOR — slow, needs heat"; "carboxylic acid RCOOH — needs 150 °C+ or coupling reagent"; "All paths: amine attacks C=O → tetrahedral intermediate → leaving group expelled"; "R−C(=O)−X + H2N−R′ → R−C(=O)−NHR′ + HX".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### amines_amides-fig6 → `amines_amides-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Acid hydrolysis, base hydrolysis, and hydride reduction of amides.".
Meaning: Amide hydrolysis and reduction map
Must show (exact spelling, values, and units): "Three fates of an amide R−C(=O)−NR2"; "R−C(=O)−NR2"; "H3O+, heat"; "RCOOH"; "+ R2NH2+"; "acid hydrolysis"; "OH−, heat"; "RCOO−"; "+ R2NH"; "base hydrolysis"; "LiAlH4"; "RCH2NR2"; "(amine)"; "reduction"; "Trypsin (enzyme): same hydrolysis at 37 °C, 10^10 faster"; "P2O5 dehydration of RCONH2 → RCN (nitrile)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.
