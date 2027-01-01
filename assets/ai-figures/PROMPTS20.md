# AI figure prompts �?batch 20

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

## Lesson: Internal Combustion Engine Technology · Anthocyan AI Lessons

File: `lessons/automotive_engine_technology.html` · Subject: Automotive Technology &amp; Vehicle Engineering · Static figures: 6

### automotive_engine_technology-fig1 �?`automotive_engine_technology-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The four strokes across 720 degrees of crank angle. Intake and exhaust move gas, compression stores work as pressure, and only the power stroke returns it as shaft work.".
Meaning: Four panels show intake compression power and exhaust strokes with piston direction and crank angle
Must show (exact spelling, values, and units): "One cycle, four strokes, 720 degrees of crank"; "each mini panel shows piston position and gas flow for that stroke"; "1 Intake"; "0 to 180 deg"; "2 Compression"; "180 to 360 deg"; "3 Power"; "360 to 540 deg"; "4 Exhaust"; "540 to 720 deg"; "piston down"; "fresh charge in"; "piston up"; "charge squeezed"; "burning gas pushes"; "burned gas out"; "only the power stroke delivers work; the other three strokes prepare and clear it".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_engine_technology-fig2 �?`automotive_engine_technology-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Volumetric efficiency rises to about 0.95 in the mid range, then falls as ports and valve timing run out of time at high speed. Part throttle lowers the curve everywhere.".
Meaning: Volumetric efficiency curve peaks near 3000 rpm at 0.95 and falls to 0.68 at 6000 rpm
Must show (exact spelling, values, and units): "Breathing peaks in the middle of the rev range"; "volumetric efficiency against engine speed, full throttle"; "0.60"; "0.75"; "0.90"; "1.05"; "1000"; "3000"; "4000"; "5000"; "6000 rpm"; "peak 0.95 near 3000 to 4000 rpm"; "0.68 at 6000"; "0.78 at 1000"; "1.00 would be a perfect breather; boost can push past it"; "valve timing tunes the peak; the throttle slides the whole curve down".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_engine_technology-fig3 �?`automotive_engine_technology-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Full-throttle torque peaks near 4000 rpm, but power, their product with speed, rises until about 6000 rpm. The simulator above draws this pair live from the same anchors.".
Meaning: Torque curve peaks at 215 Nm near 4000 rpm while power rises to about 107 kW at 6000 rpm
Must show (exact spelling, values, and units): "Torque peaks early; power keeps climbing"; "full-throttle curves for a 2.0 litre engine, speed in rpm"; "torque peak 215 Nm at 4000 rpm"; "power about 107 kW at 6000 rpm"; "150 Nm"; "16 kW"; "1000"; "2000"; "3000"; "4000"; "5000"; "6000 rpm"; "power is torque times speed, so it rises while torque is falling".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_engine_technology-fig4 �?`automotive_engine_technology-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Cylinder pressure peaks just after top dead centre at MBT timing. Excessive advance lets the end-gas autoignite, producing the sharp knock spike that controllers avoid by retarding.".
Meaning: Cylinder pressure against crank angle shows a healthy peak just after top dead centre and a knocking spike with early advance
Must show (exact spelling, values, and units): "Spark timing places the pressure peak after TDC"; "cylinder pressure against crank angle near firing TDC"; "TDC"; "MBT: smooth peak just after TDC"; "too early: knock spike"; "compression rise"; "40 BTDC"; "40 ATDC"; "80 ATDC"; "the simulator spark slider moves between late, MBT and knock-limited advance".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_engine_technology-fig5 �?`automotive_engine_technology-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Ideal Otto efficiency climbs with compression ratio but with flattening returns. Real brake efficiency tracks far below the ideal because heat loss, pumping and friction consume the difference.".
Meaning: Ideal Otto efficiency rises from 0.51 at compression ratio 6 to 0.65 at ratio 14 while a realistic curve stays lower
Must show (exact spelling, values, and units): "Higher compression raises the ideal ceiling"; "Otto efficiency against compression ratio, gamma 1.4"; "6"; "8"; "10"; "12"; "14 to 1"; "0.40"; "0.55"; "0.70"; "ideal: 0.51 at 6 to 1, 0.63 at 12 to 1"; "real brake efficiency stays near 0.36"; "gains flatten as ratio rises, while knock risk keeps climbing".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_engine_technology-fig6 �?`automotive_engine_technology-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Carbon monoxide dominates rich running, nitrogen oxides peak slightly lean, and hydrocarbons fall as the mixture leans. The narrow window at lambda 1.0 is where the three-way catalyst can work.".
Meaning: Emissions against lambda show carbon monoxide high when rich, nitrogen oxides peaking slightly lean, and a catalyst window at lambda 1.0
Must show (exact spelling, values, and units): "Each pollutant peaks in a different mixture region"; "relative engine-out emissions against lambda, schematic"; "CO high when rich"; "NOx peaks slightly lean"; "catalyst window at lambda 1.0"; "0.8 rich"; "1.0"; "1.2 lean"; "holding lambda at 1.0 is what lets one catalyst clean CO, HC and NOx together".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Automotive Engineering Systems · Anthocyan AI Lessons

File: `lessons/automotive_engineering_systems.html` · Subject: Engineering · Static figures: 6

### automotive_engineering_systems-fig1 �?`automotive_engineering_systems-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Drag force for $C_d = 0.30$, $A = 2.2$ m2 at 50, 80, 100 and 120 km/h: 78, 200, 312 and 449 N. Speed rises 1.5 times from 80 to 120 km/h, force rises 2.25 times, power about 3.4 times.".
Meaning: Bars show aerodynamic drag rising from 78 newtons at 50 kilometres per hour to 449 newtons at 120 kilometres per hour
Must show (exact spelling, values, and units): "Drag grows with speed squared (Cd 0.30, A 2.2 m2)"; "force = 0.5 x rho x Cd x A x v squared, rho = 1.225 kg/m3"; "78 N"; "50 km/h"; "200 N"; "80 km/h"; "312 N"; "100 km/h"; "449 N"; "120 km/h"; "1.5x speed gives 2.25x drag force and about 3.4x drag power".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_engineering_systems-fig2 �?`automotive_engineering_systems-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Road speed at 6000 rpm (tyre radius 0.32 m) for total ratios 12, 8 and 5: 60, 90 and 145 km/h. Wheel torque moves inversely: ratio 12 gives the most force, ratio 5 the least.".
Meaning: Bars show road speed 60, 90 and 145 kilometres per hour for total gear ratios 12, 8 and 5 at 6000 rpm
Must show (exact spelling, values, and units): "Gearing trades wheel torque for road speed"; "engine 6000 rpm, tyre radius 0.32 m, circumference 2.01 m"; "60 km/h"; "ratio 12"; "90 km/h"; "ratio 8"; "145 km/h"; "ratio 5"; "short gearing: more wheel torque, less speed; tall gearing: the reverse".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_engineering_systems-fig3 �?`automotive_engineering_systems-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Total stopping distance at mu 0.7 with 1.0 s reaction: 13, 28, 58, 84 and 114 m from 30 to 120 km/h. Braking distance quadruples when speed doubles.".
Meaning: Bars show total stopping distance 13.4, 27.9, 58.2, 84 and 114 metres from 30 to 120 kilometres per hour
Must show (exact spelling, values, and units): "Total stopping distance explodes with speed (mu 0.7, 1.0 s)"; "reaction distance plus braking distance v squared over 2 mu g"; "13 m"; "30 km/h"; "28 m"; "50 km/h"; "58 m"; "80 km/h"; "84 m"; "100 km/h"; "114 m"; "120 km/h"; "doubling speed roughly quadruples braking distance".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_engineering_systems-fig4 �?`automotive_engineering_systems-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Quarter-car corner: 320 kg sprung mass on a 22000 N/m spring gives about 1.32 Hz ride frequency and 143 mm static deflection, with damper controlling oscillation.".
Meaning: Quarter car diagram with sprung mass, spring, damper, tyre and road bump
Must show (exact spelling, values, and units): "Quarter car: one corner of the vehicle"; "spring stiffness k, damping c, corner mass m"; "sprung mass m"; "body corner, 320 kg"; "spring k"; "damper c"; "wheel and tyre"; "road bump input"; "ride frequency near 1.3 Hz with 320 kg on 22000 N/m".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_engineering_systems-fig5 �?`automotive_engineering_systems-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Mean force to absorb 145 kJ: 242 kN over 0.6 m, 483 kN over 0.3 m, 1450 kN over 0.1 m. Crush length is the strongest pulse lever.".
Meaning: Bars show mean crash force 242 kilonewtons over 0.6 metres, 483 over 0.3 and 1450 over 0.1 metres for 145 kilojoules
Must show (exact spelling, values, and units): "Crush distance divides crash force (145 kJ stop)"; "mean force = energy / crush distance"; "242 kN"; "crush 0.6 m"; "483 kN"; "crush 0.3 m"; "1450 kN"; "crush 0.1 m"; "six times less crush space means six times the mean force".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_engineering_systems-fig6 �?`automotive_engineering_systems-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 450 km trip energy inputs: hybrid petrol chemical energy 216 kWh (24.3 L), EV battery energy 77 kWh, EV wall energy about 85 kWh including charging losses.".
Meaning: Bars compare petrol chemical energy 216 kilowatt hours with EV battery energy 77 and wall energy 85 for a 450 kilometre trip
Must show (exact spelling, values, and units): "Same 450 km trip: fuel energy versus electricity"; "hybrid 24.3 L petrol (216 kWh chemical) vs EV 76.5 kWh at wheels"; "216 kWh"; "petrol chemical"; "77 kWh"; "EV battery"; "85 kWh"; "EV from wall"; "electric drivetrain needs well under half the input energy".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: The Automotive Industry and Mobility Systems - Anthocyan AI Lessons

File: `lessons/automotive_industry_mobility_systems.html` · Subject: Automotive Technology &amp; Vehicle Engineering · Static figures: 6

### automotive_industry_mobility_systems-fig1 �?`automotive_industry_mobility_systems-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Power-to-weight by segment: city car 52 W/kg, family hatch 63 W/kg, family SUV 76 W/kg and sports coupe 228 W/kg. The coupe needs 330 kW in 1450 kg because pace is bought per kilogram.".
Meaning: Bar chart of power-to-weight by segment: city car 52, family hatchback 63, family SUV 76, sports coupe 228 watts per kilogram
Must show (exact spelling, values, and units): "Power-to-weight climbs steeply for sports cars"; "watts per kilogram for four typical segments"; "52 W/kg"; "City car"; "1050 kg, 55 kW"; "63 W/kg"; "Family hatch"; "1350 kg, 85 kW"; "76 W/kg"; "Family SUV"; "1850 kg, 140 kW"; "228 W/kg"; "Sports coupe"; "1450 kg, 330 kW"; "Same yardstick, four jobs: sports pace needs far more power per kilogram".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_industry_mobility_systems-fig2 �?`automotive_industry_mobility_systems-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Typical tank-to-wheel efficiency: petrol ICE about 24 percent, diesel about 30 percent, hybrid about 34 percent and battery EV about 80 percent. The chart teaches the heat-loss gap that drives electrification.".
Meaning: Bar chart of typical tank or battery-to-wheel efficiency: petrol ICE 24 percent, diesel ICE 30 percent, hybrid 34 percent, battery electric 80 percent
Must show (exact spelling, values, and units): "Electric drive wastes far less energy"; "typical tank/battery-to-wheel efficiency in percent"; "24%"; "Petrol ICE"; "30%"; "Diesel ICE"; "34%"; "Hybrid HEV"; "80%"; "Battery EV"; "Most petrol energy becomes heat; most battery energy reaches the wheels".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_industry_mobility_systems-fig3 �?`automotive_industry_mobility_systems-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Braking distance at mu 0.7 from 40 to 120 km/h: 9 m, 20 m, 36 m, 56 m, 81 m. Tripling speed multiplies distance about ninefold, before reaction distance is added.".
Meaning: Bar chart of braking distance from 40 to 120 km/h at mu 0.7: 9, 20, 36, 56 and 81 metres
Must show (exact spelling, values, and units): "Braking distance explodes with speed"; "braking distance in metres at mu = 0.7, reaction distance excluded"; "9 m"; "40 km/h"; "20 m"; "60 km/h"; "36 m"; "80 km/h"; "56 m"; "100 km/h"; "81 m"; "120 km/h"; "Double the speed, quadruple the braking distance: add reaction distance on top".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_industry_mobility_systems-fig4 �?`automotive_industry_mobility_systems-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Sketch of lateral load transfer: lateral inertia acts at CG height h above the ground, track b sets the couple arm, and load moves to the outer wheels. The same idea over the wheelbase explains braking dive.".
Meaning: Diagram of a car in a corner: centre of gravity height h above ground, track width b, lateral acceleration pushing load to outer wheels
Must show (exact spelling, values, and units): "Load transfer: CG height and track set the shift"; "lateral acceleration ay throws load onto the outer wheels"; "CG"; "h"; "track b"; "inner"; "outer"; "inertia at CG"; "transfer = m x ay x h / b: taller CG or narrower track shifts more load".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_industry_mobility_systems-fig5 �?`automotive_industry_mobility_systems-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Kinetic energy of a 1300 kg car at 30, 50, 80 and 100 km/h: 45 kJ, 125 kJ, 321 kJ, 502 kJ. Doubling speed quadruples the energy brakes and structures must manage.".
Meaning: Bar chart of kinetic energy for a 1300 kg car at 30, 50, 80 and 100 km/h: 45, 125, 321 and 502 kilojoules
Must show (exact spelling, values, and units): "Crash energy grows with speed squared"; "kinetic energy in kJ for a 1300 kg car"; "45 kJ"; "30 km/h"; "125 kJ"; "50 km/h"; "321 kJ"; "80 km/h"; "502 kJ"; "100 km/h"; "This is the energy brakes must shed and structures must manage in a crash".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_industry_mobility_systems-fig6 �?`automotive_industry_mobility_systems-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Stacked cost per kilometre over 75000 km: petrol car totals 0.417 (capital 0.253, energy 0.119, maintenance 0.045) against electric 0.404 (capital 0.32, energy 0.054, maintenance 0.03).".
Meaning: Stacked bars of cost per kilometre: petrol car 0.417 total against electric car 0.404, split into capital, energy and maintenance
Must show (exact spelling, values, and units): "Cost per kilometre: capital, energy, servicing"; "currency per km over 75000 km, illustrative inputs from the worked example"; "0.253"; "0.119"; "0.045"; "total 0.417"; "Petrol car"; "0.32"; "0.054"; "0.03"; "total 0.404"; "Electric car"; "capital"; "energy"; "maintenance"; "electric running costs are lower here, but higher capital almost cancels the gain".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Automotive Manufacturing Processes · Anthocyan AI Lessons

File: `lessons/automotive_manufacturing_processes.html` · Subject: Automotive Technology &amp; Vehicle Engineering · Static figures: 6

### automotive_manufacturing_processes-fig1 �?`automotive_manufacturing_processes-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Station cycles 34, 55, 47, 50, 42 and 32 seconds against takt 51 seconds. Only the 55 second weld station breaks the pace, so it alone limits output.".
Meaning: Bar chart of six station cycle times 34 to 55 seconds against a dashed takt line at 51 seconds; the 55 second weld station is the bottleneck
Must show (exact spelling, values, and units): "Station cycles against takt: weld is the bottleneck"; "dashed line is takt 51 s at 70 jobs per hour; only weld exceeds it"; "34 s"; "Feed"; "55 s"; "Weld"; "47 s"; "Paint"; "50 s"; "Marriage"; "42 s"; "Trim"; "32 s"; "EOL test"; "takt 51 s"; "balance work across stations until every bar sits under the takt line".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_manufacturing_processes-fig2 �?`automotive_manufacturing_processes-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Press, ram and punch sized for a 2400 mm cut perimeter in 0.8 mm sheet at 300 MPa shear strength, giving a 576 kN peak force.".
Meaning: Press diagram with ram, punch, sheet and die; blanking force 576 kilonewtons for a 2400 millimetre perimeter in 0.8 millimetre sheet
Must show (exact spelling, values, and units): "Blanking force peaks as the punch shears the sheet"; "perimeter 2400 mm, thickness 0.8 mm, shear strength 300 MPa gives 576 kN"; "Press crown"; "Ram"; "Punch"; "576 kN"; "Sheet 0.8 mm"; "Die"; "Cut perimeter 2400 mm all round the blank"; "select the press at least 25 percent above calculated force: 720 kN here".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_manufacturing_processes-fig3 �?`automotive_manufacturing_processes-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Electrodes squeeze two 0.8 mm sheets while the highlighted nugget fuses at the interface; the schedule box prices one weld at 2.92 kJ.".
Meaning: Cross section of two sheets squeezed between spot weld electrodes with a highlighted nugget; schedule 9500 amps for 0.18 seconds gives 2.92 kilojoules
Must show (exact spelling, values, and units): "Where the nugget forms between the electrodes"; "force squeezes the stack while current pulses heat the interface"; "Electrode"; "Sheets"; "Nugget"; "9500 A for 0.18 s gives 2.92 kJ".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_manufacturing_processes-fig4 �?`automotive_manufacturing_processes-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Steel under e-coat 18, primer 35, base 15 and clear 40 micrometres: 108 micrometres total, each coat doing one job.".
Meaning: Paint film stack showing steel, e-coat 18, primer 35, base 15 and clear 40 micrometres totalling 108 micrometres beside a spray gun
Must show (exact spelling, values, and units): "Four films stack to one protective system"; "wet basecoat 125 um at 40 percent solids dries to 50 um in the worked example"; "Spray gun"; "Total dry build 108 um"; "Clear 40 um"; "Base 15 um"; "Primer 35 um"; "E-coat 18 um"; "Steel"; "each coat has one job: seal, level, colour, gloss and weather".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_manufacturing_processes-fig5 �?`automotive_manufacturing_processes-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Honed bore with crosshatch holding oil under the piston; below, 45 Nm on an M10 bolt at nut factor 0.20 stretches it to 22.5 kN clamp.".
Meaning: Cylinder block schematic with piston in a honed bore and a torque callout giving 22.5 kilonewtons clamp from 45 newton metres
Must show (exact spelling, values, and units): "Honed bore above, controlled clamp below"; "crosshatch holds oil; bolt stretch sets clamp load"; "Block"; "Bore 86 mm"; "Piston"; "Honed wall"; "45 Nm gives 22.5 kN clamp".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### automotive_manufacturing_processes-fig6 �?`automotive_manufacturing_processes-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Fifteen subgroup means climbing from 24.99 toward 25.06 mm inside control limits, with specification limits wider at 24.90 and 25.10 mm.".
Meaning: Control chart of fifteen subgroup means drifting from 24.99 toward 25.06 millimetres between control limits with specification limits wider
Must show (exact spelling, values, and units): "Subgroup means drift toward the upper spec"; "Cp 1.33 capable but Cpk 0.93 off-centre: recenter the mean"; "1"; "2"; "3"; "4"; "5"; "6"; "7"; "8"; "9"; "10"; "11"; "12"; "13"; "14"; "15"; "Spec"; "UCL"; "Target"; "LCL"; "subgroup mean per hour; react to runs and trends before specs fail".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Autonomous Vehicles and Robotics &middot; Anthocyan AI Lessons

File: `lessons/autonomous_vehicles_robotics.html` · Subject: Robotics & Mechatronics · Static figures: 6

### autonomous_vehicles_robotics-fig1 �?`autonomous_vehicles_robotics-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Sensor families compared by field of view and useful range. Radar reaches farthest in bad weather, LiDAR gives dense geometry, cameras read signs and lights, and ultrasonics only cover parking speeds.".
Meaning: No sensor sees everything
Must show (exact spelling, values, and units): "No sensor sees everything"; "field of view and useful range by sensor family"; "Camera · 120 deg · 150 m"; "LiDAR · 360 deg · 200 m"; "Radar · weather-proof · 250 m"; "US"; "ultrasonic · 5 m parking only"; "fusion overlaps the bars so one blinded sensor degrades, not disables".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autonomous_vehicles_robotics-fig2 �?`autonomous_vehicles_robotics-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Bicycle model geometry: front wheels steer by angle delta about a turn centre, giving radius R and yaw rate v/R. Wheelbase 2.7 m sets the scale.".
Meaning: The bicycle model steers with one angle
Must show (exact spelling, values, and units): "The bicycle model steers with one angle"; "wheelbase L, steering delta, turning radius R = L / tan(delta)"; "turn centre"; "wheelbase L = 2.7 m"; "delta"; "yaw rate = v / R, so cars must plan arcs, never sideways steps".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autonomous_vehicles_robotics-fig3 �?`autonomous_vehicles_robotics-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Kalman fusion in one dimension: prediction standard deviation 0.40 m and sensor 0.30 m fuse to 0.24 m with gain K = 0.64.".
Meaning: Trust the measurement more when the prediction is vague
Must show (exact spelling, values, and units): "Trust the measurement more when the prediction is vague"; "Kalman gain K = P/(P+R), one scalar example"; "Prediction variance P: sigma 0.40 m"; "Sensor R: sigma 0.30 m"; "Fused sigma 0.24 m"; "K = 0.16 / 0.25 = 0.64"; "trust measurement 64%"; "variance 0.0576 m^2"; "fusing two uncertain estimates beats either one alone".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autonomous_vehicles_robotics-fig4 �?`autonomous_vehicles_robotics-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Prediction cone for a pedestrian walking at 1.4 m/s: positions at 1 s and 2 s with growing spread. Planning against the cone, not the centre line, is the safe habit.".
Meaning: A forecast is a cone, not a line
Must show (exact spelling, values, and units): "A forecast is a cone, not a line"; "pedestrian at 1.4 m/s, uncertainty grows with horizon"; "now"; "+1 s, 1.4 m"; "+2 s, 2.8 m"; "the planner must avoid the cone, not just the centre line".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autonomous_vehicles_robotics-fig5 �?`autonomous_vehicles_robotics-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Pure pursuit geometry: the car steers toward a lookahead point 8 m ahead, laterally offset 0.6 m, over wheelbase 2.7 m.".
Meaning: Steer at the lookahead point
Must show (exact spelling, values, and units): "Steer at the lookahead point"; "pure pursuit: curvature from lateral offset and lookahead distance"; "lookahead point"; "Dy = 0.6 m"; "kappa = 2 x 0.6 / 8^2; delta = atan(L x kappa)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autonomous_vehicles_robotics-fig6 �?`autonomous_vehicles_robotics-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Rule-of-three validation miles: upper failure-rate bounds shrink only as 3/N, so a 1-in-10^7 per-mile claim needs roughly 30000000 failure-free miles.".
Meaning: Zero failures still needs oceans of miles
Must show (exact spelling, values, and units): "Zero failures still needs oceans of miles"; "rule of three: 95 percent upper bound is about 3 / N miles"; "10^5 mi"; "bound 3e-5"; "10^6 mi"; "bound 3e-6"; "10^7 mi"; "bound 3e-7"; "3 x 10^7 mi"; "bound 1e-7"; "claiming 1 failure per 10^7 miles with zero failures takes about 3 x 10^7 miles".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Autophagy · Anthocyan AI Lessons

File: `lessons/autophagy_cellular.html` · Subject: Biology · Static figures: 6

### autophagy_cellular-fig1 �?`autophagy_cellular-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Three delivery routes compared: macroautophagy wraps cargo in a new autophagosome, microautophagy invaginates the lysosome itself, and chaperone-mediated autophagy threads unfolded proteins through LAMP2A.".
Meaning: Three routes to the lysosome. macroautophagy, microautophagy and chaperone-mediated autophagy compared
Must show (exact spelling, values, and units): "Three routes to the lysosome"; "macroautophagy, microautophagy and chaperone-mediated autophagy compared"; "MACRO"; "double membrane vesicle"; "lysosome"; "MICRO"; "lysosome engulfs directly"; "pocket"; "CMA"; "LAMP2A translocon"; "autophagosome then fusion"; "invagination at the lysosome"; "unfolded proteins thread through"; "All three end in acid hydrolysis (pH about 4.6) and metabolite export"; "Only macroautophagy builds a new double-membrane vesicle de novo."; "Three delivery routes compared: macroautophagy wraps cargo in a new autophagosome, microautophagy invaginates the lysosome itself, and chaperone-mediated autophagy threads unfolded proteins through LAMP2A."
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autophagy_cellular-fig2 �?`autophagy_cellular-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The four building steps in order: ULK1 initiation, VPS34 PI3P marking with WIPI2 recruitment, ATG12-ATG5-ATG16L1-driven LC3 lipidation during elongation, and closure followed by ATG4 trimming.".
Meaning: Building the autophagosome. initiation, PI3P signalling, LC3 lipidation and closure
Must show (exact spelling, values, and units): "Building the autophagosome"; "initiation, PI3P signalling, LC3 lipidation and closure"; "1 INITIATE"; "ULK1 complex"; "2 MARK"; "VPS34 makes PI3P"; "3 ELONGATE"; "LC3-PE added"; "4 CLOSE"; "sealed vesicle"; "ULK1, ATG13, FIP200"; "WIPI2 recruits machinery"; "ATG12-5-16L1 is the E3"; "ATG4 trims LC3"; "Lipidated LC3-II decorates both faces of the growing cup"; "The four building steps in order: ULK1 initiation, VPS34 PI3P marking with WIPI2 recruitment, ATG12-ATG5-ATG16L1-driven LC3 lipidation during elongation, and closure followed by ATG4 trimming."
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autophagy_cellular-fig3 �?`autophagy_cellular-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Mitophagy chain: loss of membrane potential stalls PINK1 import so PINK1 accumulates, recruits and activates Parkin, ubiquitin tags are read by receptors such as p62 and OPTN, and LC3-positive membranes engulf just that organelle.".
Meaning: Selective mitophagy, step by step. PINK1 accumulation tags one damaged mitochondrion for disposal
Must show (exact spelling, values, and units): "Selective mitophagy, step by step"; "PINK1 accumulation tags one damaged mitochondrion for disposal"; "DAMAGE"; "membrane potential lost"; "PINK1 STAYS"; "import blocked, kinase kept"; "PARKIN TAGS"; "ubiquitin on outer membrane"; "EATEN"; "LC3 vesicle closes"; "healthy mitophagy off"; "phospho-ubiquitin signal"; "p62, OPTN receptors read it"; "to the lysosome"; "Only the depolarized mitochondrion is tagged; neighbours are spared"; "Mitophagy chain: loss of membrane potential stalls PINK1 import so PINK1 accumulates, recruits and activates Parkin, ubiquitin tags are read by receptors such as p62 and OPTN, and LC3-positive membranes engulf just that organelle."
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autophagy_cellular-fig4 �?`autophagy_cellular-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Two states of the same switchboard. Fed cells suppress ULK1 through mTORC1 and retain TFEB in the cytosol; starved cells activate AMPK, silence mTORC1, switch ULK1 on, and send TFEB to the nucleus to build more lysosomes.".
Meaning: The fed-starved switch. mTORC1 inhibits and AMPK activates the ULK1 initiation complex
Must show (exact spelling, values, and units): "The fed-starved switch"; "mTORC1 inhibits and AMPK activates the ULK1 initiation complex"; "FED"; "amino acids + insulin"; "mTORC1 ON at lysosome"; "ULK1 Ser757 phosphorylated: OFF"; "TFEB held in cytosol by 14-3-3"; "basal autophagy only"; "STARVED"; "low ATP raises AMP: AMPK ON"; "AMPK inhibits mTORC1 via TSC2"; "ULK1 Ser317/777 phosphorylated: ON"; "TFEB dephosphorylated: to nucleus"; "new phagophores + more lysosomes"; "Rapamycin partly release the brake; torin1 releases it fully"; "Two states of the same switchboard. Fed cells suppress ULK1 through mTORC1 and retain TFEB in the cytosol; starved cells activate AMPK, silence mTORC1, switch ULK1 on, and send TFEB to the nucleus to build more lysosomes."
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autophagy_cellular-fig5 �?`autophagy_cellular-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Fusion brings STX17 on the autophagosome together with SNAP29 and lysosomal VAMP8. The autolysosome acidifies through its v-ATPase, cathepsins digest the cargo, and breakdown products are exported for reuse.".
Meaning: Fusion and digestion. SNAREs fuse the vesicles; acid hydrolases do the chemistry
Must show (exact spelling, values, and units): "Fusion and digestion"; "SNAREs fuse the vesicles; acid hydrolases do the chemistry"; "autophagosome"; "LC3-II both faces"; "lysosome"; "pH 4.6 v-ATPase"; "cathepsins B D L"; "autolysosome"; "cargo digested"; "STX17 SNAP29"; "VAMP8"; "amino acids and sugars exported and reused"; "Fusion brings STX17 on the autophagosome together with SNAP29 and lysosomal VAMP8. The autolysosome acidifies through its v-ATPase, cathepsins digest the cargo, and breakdown products are exported for reuse."
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### autophagy_cellular-fig6 �?`autophagy_cellular-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Tandem mRFP-GFP-LC3 counts from one field: 84 yellow autophagosomes and 36 red-only autolysosomes give a 30 percent autolysosome fraction. GFP dies in acid while RFP survives, so colour reports fusion directly.".
Meaning: Reading the tandem reporter. mRFP-GFP-LC3 separates sealed vesicles from acidified autolysosomes
Must show (exact spelling, values, and units): "Reading the tandem reporter"; "mRFP-GFP-LC3 separates sealed vesicles from acidified autolysosomes"; "yellow 84"; "autophagosomes"; "red-only 36"; "autolysosomes"; "GFP + RFP both visible"; "neutral pH vesicle"; "GFP quenched by acid"; "red only: digested"; "autolysosome fraction = 36 / 120 = 30%"; "a blocked drug pushes puncta back to yellow"; "Healthy flux shows both yellow autophagosomes and red-only autolysosomes; a fusion blocker leaves puncta yellow."
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Auxiliary Engine and Boat Systems · Anthocyan AI Lessons

File: `lessons/auxiliary_engine_systems.html` · Subject: Maritime, Sailing &amp; Seamanship · Static figures: 6

### auxiliary_engine_systems-fig1 �?`auxiliary_engine_systems-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Layout of a saildrive auxiliary: head and block above the sump, reduction leg through the hull, propeller astern. Engine rpm divided by 2.64 gives propeller rpm.".
Meaning: Small diesel layout: cylinder head, block, sump, saildrive 2.64 to 1 and propeller
Must show (exact spelling, values, and units): "A small auxiliary diesel, end to end"; "engine speed is geared down before it reaches the propeller"; "Cylinder head"; "injectors on top"; "Engine block"; "pistons and crank"; "Sump: engine oil"; "Saildrive"; "2.64 : 1 reduction"; "oil-filled leg"; "Propeller"; "13 in pitch"; "3600 engine rpm through 2.64:1 gives about 1364 prop rpm".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auxiliary_engine_systems-fig2 �?`auxiliary_engine_systems-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Fresh-water loop (engine jacket to heat exchanger) exchanges heat with the raw-water loop (inlet, impeller pump, exhaust injection). The impeller must never run dry.".
Meaning: Cooling loops: engine jacket, heat exchanger, exhaust injection, sea inlet and impeller pump
Must show (exact spelling, values, and units): "Two cooling loops, one heat exchanger"; "fresh water stays inside the engine; sea water never enters the block"; "Engine jacket"; "fresh loop"; "thermostat 82 C"; "Heat exchanger"; "tube stack"; "loops exchange heat"; "Exhaust injection"; "sea water joins"; "exhaust and leaves"; "Sea inlet + strainer"; "seacock below waterline"; "Impeller pump"; "neoprene impeller"; "Never run the raw-water pump dry: it burns the impeller in minutes".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auxiliary_engine_systems-fig3 �?`auxiliary_engine_systems-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Fuel path from tank through separator, lift pump and fine filter to the injectors, with surplus return dashed. Bleed the system after every filter change.".
Meaning: Fuel system: tank, primary water separator, lift pump, fine filter, injectors and return line
Must show (exact spelling, values, and units): "Fuel path: tank to injector"; "every litre passes a water separator before it can reach an injector"; "Fuel tank"; "vented, shaded"; "Primary filter"; "water separator"; "drain bowl below"; "Lift pump"; "feeds under pressure"; "Fine filter"; "then injection"; "pump and injectors"; "dashed line: surplus fuel returns to tank"; "air in the line stops the engine: bleed after any filter change".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auxiliary_engine_systems-fig4 �?`auxiliary_engine_systems-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Intake air feeds the cylinders; wet exhaust rises, traps in the waterlock and leaves astern. The siphon break vent sits above the waterline.".
Meaning: Air intake, cylinders, riser, waterlock, siphon break and hull outlet
Must show (exact spelling, values, and units): "Breathing in, breathing out: air and wet exhaust"; "exhaust gases must leave uphill of the water they carry"; "Air filter"; "clean intake air"; "47.5 L/s at 3000 rpm"; "Cylinders"; "burn fuel + air"; "exhaust manifold"; "Riser"; "hot gases rise"; "water injected"; "Waterlock"; "muffler trap"; "stops back-flow"; "Siphon break (vent)"; "above waterline"; "Hull outlet astern"; "above static waterline"; "a flooded exhaust can fill cylinders at rest: height saves engines".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auxiliary_engine_systems-fig5 �?`auxiliary_engine_systems-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Alternator output is split between a protected start bank and a large house bank; solar and shore charging feed the house side. Usable capacity is about half the nameplate.".
Meaning: Alternator, split charge relay, start bank, house bank, solar and shore charger
Must show (exact spelling, values, and units): "Two banks, one alternator, several chargers"; "starting needs bursts; living needs amp-hours"; "Alternator 80 A"; "engine driven"; "14.4 V charging"; "Split-charge"; "relay or DC-DC"; "protects start bank"; "Start bank"; "cranking amps"; "House bank"; "220 Ah total"; "Solar"; "daytime top-up"; "Shore"; "charger in port"; "rested 12.7 V full, 12.1 V empty: voltage is a fuel gauge with manners"; "usable house energy = 50 percent of 220 Ah = 110 Ah at 12 V".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### auxiliary_engine_systems-fig6 �?`auxiliary_engine_systems-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Pitch 12 inches at 1150 propeller rpm promises 11.36 knots theoretically; the boat makes 6.40 knots, so slip is 43.6 percent.".
Meaning: Bars compare theoretical speed 11.36 knots with actual 6.40 knots, slip 43.6 percent
Must show (exact spelling, values, and units): "Theoretical speed versus speed made good"; "slip is the share of pitch that churns water instead of driving the boat"; "11.36 kt"; "theoretical"; "6.40 kt"; "actual GPS"; "lost to slip"; "pitch 12 in at 1150 prop rpm: theoretical 11.36 kt, slip 43.6 percent"; "Va = Vth x (1 - slip): check it in the simulator above".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Avalanches: Snowpack Physics &amp; Safety · Anthocyan AI Lessons

File: `lessons/avalanches.html` · Subject: Earth Science · Static figures: 6

### avalanches-fig1 �?`avalanches-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A stiff storm slab over buried surface hoar: the red shear plane is where the fracture will run.".
Meaning: Snowpit layers with slab weak layer and shear plane
Must show (exact spelling, values, and units): "Snowpit anatomy: slab, weak layer, bed surface"; "storm slab (1F, cohesive)"; "40 cm · ρ = 180 kg/m³"; "⚠ buried surface hoar (F)"; "shear plane →"; "failure starts here"; "old settled base (P)"; "strong bed surface"; "ground"; "hardness ↓"; "with depth ✗"; "upside-down!"; "soft weak layer sandwiched under a stiff slab = persistent slab problem".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### avalanches-fig2 �?`avalanches-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Release frequency peaks at $38°$ inside the $30$–$45°$ band; wind multiplies lee-slope loading up to tenfold.".
Meaning: Slope angle danger curve and aspect wind loading diagram
Must show (exact spelling, values, and units): "The danger band: 30–45°, worst at 38°"; "slope angle (°)"; "peak 38°"; "25°"; "38°"; "50°"; "wind loading"; "wind →"; "lee slab 5–10×"; "windward scoured"; "too flat = no stress · too steep = sloughs · lee + convex = loaded trigger point".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### avalanches-fig3 �?`avalanches-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Slab releases fracture a wide crown and run as blocks; sluffs start at one point and widen downhill.".
Meaning: Slab versus loose snow avalanche release shapes
Must show (exact spelling, values, and units): "Slab: a plate releases · sluff: a point fans out"; "SLAB (deadly)"; "crown fracture"; "cohesive block"; "100+ km/h"; "LOOSE SNOW (sluff)"; "point start"; "fans downhill"; "crown + flank walls = slab · teardrop from a point = sluff".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### avalanches-fig4 �?`avalanches-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Three storm days stack 80 cm; stability bottoms out on the 45-cm day, then sintering slowly heals the pack.".
Meaning: Red flag timeline of storm loading versus stability
Must show (exact spelling, values, and units): "Storm diary: loading up, stability down"; "storm days →"; "10 cm"; "day 1"; "25 cm"; "day 2"; "45 cm ⚠"; "day 3"; "S &lt; 1: natural cycle"; "settling recovers"; "S over days"; "stability S →"; "45 cm in a day crosses the 30-cm rule: expect naturals, then slow healing".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### avalanches-fig5 �?`avalanches-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Risk roughly doubles per level; Level 3 (Considerable) pairs inviting terrain with lethal potential.".
Meaning: Five level danger scale with risk doubling and level 3 highlighted
Must show (exact spelling, values, and units): "Five levels, doubling risk — beware Level 3"; "1"; "Low"; "risk ×1"; "2"; "Moderate"; "risk ×2"; "3"; "Considerable"; "risk ×4"; "most deaths ⚠"; "4"; "High"; "risk ×8"; "5"; "Extreme"; "risk ×16"; "ECT propagation + sudden planar character confirm the bulletin in the field".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### avalanches-fig6 �?`avalanches-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Survival plunges after 15 minutes of burial; companion rescue with beacon, probe, and shovel is the only fast-enough response.".
Meaning: Avalanche burial survival curve with rescue phases
Must show (exact spelling, values, and units): "Burial clock: 15 minutes to live"; "90%"; "30%"; "burial time (min) →"; "rescue window"; "0–15 min"; "asphyxia phase"; "hypothermia + trauma"; "beacon → probe →"; "shovel downhill"; "companions rescue in minutes; organized rescue arrives in hours".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Avian and Poultry Science · Anthocyan AI Lessons

File: `lessons/avian_poultry_science.html` · Subject: Veterinary &amp; Animal Science · Static figures: 6

### avian_poultry_science-fig1 �?`avian_poultry_science-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The nine-sac bellows system: paired cervical, cranial thoracic, caudal thoracic, and abdominal sacs plus the median clavicular sac keep air moving one way across the parabronchial lung.".
Meaning: Schematic bird body showing lungs and the nine air sacs: paired cervical, cranial thoracic, caudal thoracic and abdominal sacs plus the single clavicular sac
Must show (exact spelling, values, and units): "Nine air sacs drive one-way airflow through the lungs"; "paired sacs plus the median clavicular sac = 9 sacs total"; "LUNGS (parabronchi)"; "rigid: air flows through, never tidal"; "cervical pair"; "cranial thoracic"; "caudal thoracic"; "clavicular (single)"; "abdominal pair (largest)"; "sacs ventilate lungs and pneumatic bones; they do no gas exchange themselves".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### avian_poultry_science-fig2 �?`avian_poultry_science-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Tract order from beak to cloaca: crop storage, proventricular acid, gizzard grinding, intestinal absorption, and cecal fermentation, all traversed in roughly 4 to 10 hours.".
Meaning: Digestive tract schematic from beak through crop, proventriculus, gizzard, small intestine and ceca to cloaca with main jobs labelled
Must show (exact spelling, values, and units): "One tube, five jobs: store, acid, grind, absorb, excrete"; "total gut retention is roughly 4 to 10 hours"; "beak"; "peck and swallow"; "crop"; "store and soften"; "provent."; "acid and pepsin"; "gizzard"; "grind with grit"; "intestine"; "absorb nutrients"; "ceca"; "ferment fiber"; "cloaca"; "exit"; "no teeth anywhere: the gizzard is the mill the beak cannot be"; "broiler intake rises from about 13 g/day at hatch to 180-200 g/day at day 42".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### avian_poultry_science-fig3 �?`avian_poultry_science-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Egg-formation timeline by oviduct region: infundibulum 0.25 h, magnum 3 h, isthmus 1.25 h, uterus about 19 h, then laying, totaling roughly 24 to 26 hours per egg.".
Meaning: Horizontal timeline of egg formation: infundibulum 0.25 hours, magnum 3 hours, isthmus 1.25 hours, uterus 19 hours, vagina minutes, total about 24 hours
Must show (exact spelling, values, and units): "One egg takes about a day to build"; "segment widths are proportional to hours in each region"; "0.25 h"; "infundibulum"; "catch, fertilize"; "magnum · 3 h"; "albumen added"; "isthmus"; "1.25 h"; "membranes"; "uterus (shell gland) · about 19 h"; "plumping then 5.5 g CaCO3 deposited"; "vagina"; "laid"; "ovulation"; "oviposition ≈ 24-26 h later"; "the uterus owns three quarters of the cycle: shell quality is made there".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### avian_poultry_science-fig4 �?`avian_poultry_science-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Live-weight curve for a representative modern broiler: 0.045 kg at hatch, 0.48 kg at day 14, 1.45 kg at day 28, and about 2.70 kg at day 42.".
Meaning: Broiler growth curve from 0.045 kg at day 0 through 0.19, 0.48, 0.90, 1.45 and 2.05 kg to 2.70 kg at day 42
Must show (exact spelling, values, and units): "Broiler growth: 0.045 kg to about 2.7 kg in 42 days"; "representative modern hybrid, live weight by age"; "day 0"; "day 7"; "day 14"; "day 21"; "day 28"; "day 35"; "day 42"; "0.045"; "0.19"; "0.48"; "0.90"; "1.45"; "2.05"; "2.70 kg"; "daily gain peaks late, but gain per kg of feed falls all cycle: FCR worsens with".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### avian_poultry_science-fig5 �?`avian_poultry_science-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Legal space allowance per laying hen by system, drawn on a square-root scale: enriched cage 750 cm², barn about 1,111 cm², and free-range outdoor range 40,000 cm² per hen.".
Meaning: Bars on a square-root scale compare area per hen: enriched cage 750 square centimetres, barn 1111, free-range outdoor 40000
Must show (exact spelling, values, and units): "How much room does one hen get?"; "bar lengths use a square-root scale so all three fit; labels give true areas"; "Enriched cage"; "750 cm²/hen"; "Barn (9 hens/m²)"; "1,111 cm²/hen"; "Free-range outdoors"; "40,000 cm²/hen (4 m²)"; "outdoor cap is 2,500 hens/ha; barn tiers count as usable area".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### avian_poultry_science-fig6 �?`avian_poultry_science-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Representative vaccination timeline: Marek’s at day 1, Newcastle plus bronchitis in week 1, IBD around day 14 to 21, a day-28 booster, and point-of-lay boosters for layers.".
Meaning: Vaccination timeline: Marek day 1 at hatchery, Newcastle plus bronchitis week 1, infectious bursal disease day 14 to 21, booster near day 28, point of lay boosters for layers
Must show (exact spelling, values, and units): "Vaccines are scheduled against fading maternal antibody"; "representative broiler and layer programme; licensed labels govern real flocks"; "d1"; "Marek’s"; "in ovo / SC"; "wk1"; "Newcastle+IB"; "spray / water"; "d14-21"; "IBD (Gumboro)"; "drinking water"; "d28"; "ND booster"; "water / spray"; "lay"; "point-of-lay"; "layers only"; "too early and maternal antibody blocks the vaccine; too late and field virus win"; "biosecurity runs underneath every date: exclusion, flow, clean and rest".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aviation History and Pioneers · Anthocyan AI Lessons

File: `lessons/aviation_history_pioneers.html` · Subject: Aviation &amp; Aeronautics · Static figures: 6

### aviation_history_pioneers-fig1 �?`aviation_history_pioneers-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Timeline from the first manned balloon (1783) through Cayley and Lilienthal to the first Zeppelin flight (1900), showing lift solved first, then control.".
Meaning: A century of stepping stones, 1783 to 1900. balloons prove the air can carry people; gliders learn to steer heavier-than-air flight
Must show (exact spelling, values, and units): "A century of stepping stones, 1783 to 1900"; "balloons prove the air can carry people; gliders learn to steer heavier-than-air"; "1783"; "first manned balloon"; "1799"; "Cayley silver disc"; "1853"; "Cayley manned glider"; "1891-96"; "Lilienthal: about 2000 glides"; "1900"; "first Zeppelin flight"; "each step solved one piece: lift, then control, then power"; "Chanute gathered glider data in Progress in Flying Machines (1894) for the Wrights to use"; "powered flight needed all three pieces at once, which took until 1903".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_history_pioneers-fig2 �?`aviation_history_pioneers-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Distances of the four Kitty Hawk flights. Flight 4, flown by Wilbur, covered 260 m in 59 seconds - the first sustained, controlled powered flight.".
Meaning: Kitty Hawk, 17 December 1903: four flights in one windy morning. distance flown by each flight; the fourth flight lasted 59 seconds
Must show (exact spelling, values, and units): "Kitty Hawk, 17 December 1903: four flights in one windy morning"; "distance flown by each flight; the fourth flight lasted 59 seconds"; "36.5 m"; "Flight 1"; "53 m"; "Flight 2"; "61 m"; "Flight 3"; "260 m"; "Flight 4"; "Flyer I: 12 hp engine, 274 kg, 12.3 m wingspan"; "Orville flew first (flight 1); the brothers alternated, ending with Wilbur's 260".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_history_pioneers-fig3 �?`aviation_history_pioneers-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Maximum speeds rose from the Jenny trainer to late-war fighters. Speed meant choosing whether to engage, in an era when a slow scout was a target.".
Meaning: Warplane speeds climb through the First World War. maximum level speeds in km/h for representative types, 1914-1918
Must show (exact spelling, values, and units): "Warplane speeds climb through the First World War"; "maximum level speeds in km/h for representative types, 1914-1918"; "120 km/h"; "Curtiss JN-4 Jenny"; "185 km/h"; "Sopwith Camel"; "200 km/h"; "Fokker D.VII"; "235 km/h"; "SPAD XIII"; "the Jenny trained some 6,800 pilots; fighters doubled frontline speed"; "speed bought survival: a faster scout could choose to fight or to run".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_history_pioneers-fig4 �?`aviation_history_pioneers-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 From Lindbergh's piston record flight to the Comet's scheduled jet service in 1952: twenty-five years that replaced propellers with turbines.".
Meaning: From propeller record-breakers to the first jets. key dates on the road from Lindbergh (1927) to scheduled jet service (1952)
Must show (exact spelling, values, and units): "From propeller record-breakers to the first jets"; "key dates on the road from Lindbergh (1927) to scheduled jet service (1952)"; "1927"; "Lindbergh NY to Paris"; "1930"; "Whittle jet patent"; "1939"; "He 178 first jet flight"; "1942"; "Bell XP-59 in the USA"; "1952"; "Comet enters service"; "25 years separate the piston record-breakers from airline jets"; "the Comet proved passengers would fly by jet - and exposed metal fatigue the hard way".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_history_pioneers-fig5 �?`aviation_history_pioneers-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Yeager's X-1, Concorde, the SR-71 and the X-15 on one Mach scale. Each step cost disproportionately more fuel and heat protection.".
Meaning: Mach number: the speed ladder past sound. maximum Mach numbers of record aircraft; Mach 1 is the local speed of sound
Must show (exact spelling, values, and units): "Mach number: the speed ladder past sound"; "maximum Mach numbers of record aircraft; Mach 1 is the local speed of sound"; "Mach 1.06"; "Bell X-1 (Yeager)"; "Mach 2.02"; "Concorde"; "Mach 3.2"; "SR-71"; "Mach 6.7"; "X-15"; "Yeager broke the barrier in level flight on 14 October 1947"; "the X-15 of 1967 still holds the record for a manned powered aircraft".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_history_pioneers-fig6 �?`aviation_history_pioneers-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Passenger capacity from the Comet to the A380. Capacity, load factor and engine efficiency together decided the price of a ticket.".
Meaning: Bigger jets carry more people per flight. typical passenger capacity by type and year of entry into service
Must show (exact spelling, values, and units): "Bigger jets carry more people per flight"; "typical passenger capacity by type and year of entry into service"; "about 44"; "Comet (1952)"; "about 140"; "707 (1958)"; "about 410"; "747 (1970)"; "about 525"; "A380 (2007)"; "more seats per flight spread fuel and crew costs over more passengers"; "capacity growth, with efficiency, is why flying became cheap enough for everyone".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aviation: Aviation Safety and Human Factors · Anthocyan AI Lessons

File: `lessons/aviation_safety_human_factors.html` · Subject: Aviation &amp; Aeronautics · Static figures: 6

### aviation_safety_human_factors-fig1 �?`aviation_safety_human_factors-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Reason Swiss-cheese picture: design, procedures, training and ATC are successive defenses. An accident needs latent conditions that open holes in several layers at the same moment, which is why fixing one crewmember fixes almost nothing.".
Meaning: Four vertical barrier layers each with one hole, and a dashed red hazard path passing through all four aligned holes
Must show (exact spelling, values, and units): "Four defenses, one aligned path to a hazard"; "A hazard reaches the operation only when the holes in every layer line up at once"; "Design and"; "certification"; "Procedures and"; "checklists"; "Training and"; "proficiency"; "ATC and"; "traffic separation"; "Latent conditions widen the holes long before a crew meets them on the day".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_safety_human_factors-fig2 �?`aviation_safety_human_factors-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 At 140 knots (72.0 m/s) a prompt 1.5 s response travels 108 m before any control moves, while a 2.5 s response travels 180 m. Perception-reaction time is runway, obstacle clearance and separation, paid out before the aircraft can respond at all.".
Meaning: Bar chart at 140 knots comparing 108 metres of reaction distance for a prompt 1.5 second response with 180 metres for a delayed 2.5 second response
Must show (exact spelling, values, and units): "Reaction distance grows with speed and delay"; "at 140 kt: 1.5 s scan-and-respond versus 2.5 s distracted response"; "108 m"; "prompt"; "180 m"; "delayed"; "the extra second costs about 72 metres of stopping or evasion room".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_safety_human_factors-fig3 �?`aviation_safety_human_factors-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Two processes ride together: a circadian rhythm that bottoms out in the early morning hours, and homeostatic sleep pressure that grows with every hour awake. Rostering into the dip with a sleep debt is where fatigue risk concentrates.".
Meaning: Circadian alertness curve over 24 hours dipping to its lowest point near 03:30 and recovering in the afternoon
Must show (exact spelling, values, and units): "Alertness has a circadian rhythm and a homeostatic debt"; "illustrative two-process shape: deepest dip in the early morning hours"; "00:00"; "03:00"; "06:00"; "09:00"; "12:00"; "15:00"; "18:00"; "21:00"; "24:00"; "circadian low"; "afternoon recovery"; "Hours awake since waking silently lower the whole curve, night after night".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_safety_human_factors-fig4 �?`aviation_safety_human_factors-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 With a 35 percent chance of noticing an alert on any one scan, one look catches it about one time in three, but four independent looks catch it 82 percent of the time. Monitoring design is therefore about giving the human repeated, independent chances to catch what automation missed.".
Meaning: Bar chart showing detection probability rising from 35 percent with one scan to 82 percent with four independent scans
Must show (exact spelling, values, and units): "Repeated independent scans compound detection"; "per-scan detection chance 0.35, at least one detection in n scans"; "35%"; "1 scan"; "58%"; "2 scans"; "82%"; "4 scans"; "missing four times in a row is 0.65 to the fourth power, only 18 percent".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_safety_human_factors-fig5 �?`aviation_safety_human_factors-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Closed-loop communication turns a clearance into a checked transaction: issue, readback, hearback with correction of any mismatch, then execution. The hearback step is the barrier that catches the error while it is still only words.".
Meaning: Four boxes for issue, readback, hearback and execute, with a dashed correction loop returning from hearback to issue
Must show (exact spelling, values, and units): "Closed-loop communication closes the error loop"; "issue, readback, hearback correction, execution, confirmation"; "1 Issue"; "2 Read back"; "3 Hear back"; "4 Execute"; "a wrong readback is caught and corrected here, before it becomes a trajectory"; "without hearback, a readback error is executed faithfully and discovered by the terrain".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_safety_human_factors-fig6 �?`aviation_safety_human_factors-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 A bow-tie puts threats on the left and consequences on the right, with prevention barriers before the top event and recovery barriers after it. Safety management means evidencing that every barrier still works, which is safety assurance in practice.".
Meaning: Bow-tie diagram with threats on the left, a central top event, and consequences on the right, joined by prevention and recovery barriers
Must show (exact spelling, values, and units): "A bow-tie: manage threats on the left, recover on the right"; "prevention barriers stop escalation, recovery barriers stop consequences"; "Threats"; "fatigue, weather, traffic"; "Top event"; "loss of separation / excursion"; "Consequences"; "avoided or contained"; "prevent"; "recover"; "SMS assurance checks that each barrier still works, not only that outcomes were lucky"; "Four SMS pillars: policy, risk management, assurance, promotion".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aviation Weather: METARs and TAFS · Anthocyan AI Lessons

File: `lessons/aviation_weather_metar.html` · Subject: Meteorology &amp; Weather Science · Static figures: 6

### aviation_weather_metar-fig1 �?`aviation_weather_metar-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 undefined".
Meaning: METAR group anatomy: METAR KJFK 121851Z 18015G25KT 10SM FEW045 22/14 A2992 with labels for report type, station, day and Zulu time, wind, visibility, sky cover, temperature and dewpoint, and altimeter
Must show (exact spelling, values, and units): "Anatomy of a METAR: read left to right, group by group"; "example: METAR KJFK 121851Z 18015G25KT 10SM FEW045 22/14 A2992"; "METAR"; "KJFK"; "121851Z"; "18015G25KT"; "10SM"; "FEW045"; "22/14"; "A2992"; "report"; "station"; "day 12, 18:51Z"; "wind"; "visibility"; "sky cover"; "temp / dewpoint"; "altimeter"; "Options that slot in near the front: AUTO (automated), COR (correction), SPECI (unscheduled report)"; "Weather groups sit between visibility and sky: -RA light rain, FG fog, +TSRA heavy thunderstorm rain"; "End of report: remarks after RMK explain sensors and pressures, for example RMK AO2 SLP132"; "Fixed order means a decoder never guesses which group is which".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_weather_metar-fig2 �?`aviation_weather_metar-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 undefined".
Meaning: Wind group 18015G25KT broken into direction 180, speed 15 knots and gust 25 knots, beside a visibility ruler comparing 10SM, 5SM, 3SM and 2400 metres, with weather code chips for light rain, fog, thunderstorm rain and mist
Must show (exact spelling, values, and units): "Wind and visibility groups: numbers with units built in"; "the wind group packs direction, speed and gust into one token"; "18015G25KT"; "180 direction"; "true north"; "15 speed"; "knots"; "G25 gust"; "peak gust"; "00000KT is calm; VRB02KT is variable at 2 knots"; "Visibility ruler: statute miles and metres"; "10SM"; "16093 m"; "5SM"; "8047 m"; "3SM"; "4828 m"; "1.5SM"; "2414 m"; "Weather chips: -RA rain · FG fog · TSRA storms · BR mist"; "Prefix - light, + heavy, VC in vicinity; descriptor TS = thunderstorm"; "1 knot = 0.514 m/s, so 15 knots is 7.7 m/s and the 25-knot gust is 12.9 m/s".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_weather_metar-fig3 �?`aviation_weather_metar-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 undefined".
Meaning: Temperature dewpoint spread gauge showing 22 degrees and dewpoint 14 with spread 8 and relative humidity about 60 percent, beside altimeter conversions Q1013 equals A29.92 and Q1008 equals A29.77
Must show (exact spelling, values, and units): "Temperature, dewpoint and altimeter: spread and pressure"; "a small spread warns of saturation; the altimeter group differs by country"; "Spread gauge (22 / 14)"; "T = 22 C"; "Td = 14 C"; "spread 8 C, RH about 60%"; "spread 0 to 2 C: fog likely as air cools"; "spread above 10 C: dry, stable visibility"; "Altimeter settings"; "Q1013 = A29.92"; "Q1008 = A29.77"; "A3012 = Q1020"; "1 hPa = 0.02953 inHg; below 29.92 expect unsettled weather"; "A 0.10 inHg error misreads altitude by about 100 ft"; "Check the setting before departure: QNH flies the altimeter, QFE readings are historical".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_weather_metar-fig4 �?`aviation_weather_metar-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 undefined".
Meaning: TAF timeline from day 12 hour 18 to day 13 hour 18 showing base conditions, a BECMG change window, a TEMPO temporary window, and a sharp FM change at day 13 hour 06
Must show (exact spelling, values, and units): "TAF trend groups on one validity timeline"; "TAF EGLL 1218/1318: base weather with BECMG, TEMPO and FM changes"; "12 18Z"; "13 18Z"; "Base group: 24010KT 8000 SCT018 15/12 Q1013"; "BECMG 1220/1223"; "gradual change"; "TEMPO 1222/1224"; "temporary dips"; "FM130600 sharp change"; "new conditions from 06Z"; "US TAFs add PROB30/40: a 30 or 40 percent chance for that TEMPO window"; "Plan for the worst window inside validity, not the base group alone".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_weather_metar-fig5 �?`aviation_weather_metar-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 undefined".
Meaning: Flight category ladder with LIFR below 1 statute mile or below 500 feet, IFR 1 to 3 miles or 500 to 1000 feet, MVFR 3 to 5 miles or 1000 to 3000 feet, and VFR above 5 miles and 3000 feet
Must show (exact spelling, values, and units): "Flight categories: the worst element drives the call"; "FAA bands by visibility (SM) and ceiling (ft); only BKN, OVC or VV form a ceilin"; "VFR: vis over 5SM and ceiling over 3000 ft"; "MVFR: vis 3 to 5SM or ceiling 1000 to 3000 ft"; "IFR: vis 1 to under 3SM or ceiling 500 to under 1000 ft"; "LIFR: vis under 1SM or ceiling under 500 ft"; "Example: 4SM with BKN015 is MVFR (both elements MVFR)"; "10SM with FEW045 is VFR: few clouds never form a ceiling".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aviation_weather_metar-fig6 �?`aviation_weather_metar-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 undefined".
Meaning: Flight brief flow from current METAR through TAF validity and worst trend window to flight category and go or no-go decision with alternate airfield
Must show (exact spelling, values, and units): "Putting METAR and TAF together: a five-step brief"; "nowcast first, forecast second, worst overlapping window decides"; "1. METAR now: KJFK 18015G25KT 10SM FEW045 22/14 A2992 = VFR"; "2. TAF validity: covers the whole flight and the alternate window"; "3. Worst trend: PROB40 TEMPO 2SM TSRA BKN008 = IFR window at arrival"; "4. Category call: IFR in the arrival window, so plan an instrument approach"; "5. Decision: go with fuel for the alternate, or delay until FM clears the front"; "State the driver out loud: visibility, ceiling, or both, and in which window".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.
