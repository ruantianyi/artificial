# AI figure prompts �?batch 15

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

## Lesson: Architectural Ethics and Practice · Anthocyan AI Lessons

File: `lessons/architectural_ethics_practice.html` · Subject: Architecture &amp; Design · Static figures: 6

### architectural_ethics_practice-fig1 �?`architectural_ethics_practice-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Expected-loss bars for a 2,400,000 consequence: the compliant detail at probability 0.01/year costs 24,000 per year in expectation, the cut corner at 0.04/year costs 96,000 per year, four times more for a small saving now.".
Meaning: Expected annual loss bars: compliant option 24000 pounds per year, cheaper option 96000 pounds per year from probability 0.04 times consequence 2400000
Must show (exact spelling, values, and units): "Cheap on price, expensive in expected loss"; "expected loss = probability x consequence per year"; "24000/yr"; "compliant: p=0.01"; "96000/yr"; "cut corner: p=0.04"; "consequence 2400000 in both cases: 0.01x2400000=24000; 0.04x2400000=96000".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_ethics_practice-fig2 �?`architectural_ethics_practice-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Egress timeline for 240 occupants through 1.8 m: 1.00 min detection plus 1.67 min queue gives RSET 2.67 min, leaving a 3.33 min margin inside ASET 6 min; halving the width raises RSET to 4.33 min.".
Meaning: Egress timeline: detection 1.0 minute plus queue 1.67 minutes gives required time 2.67 minutes against available 6 minutes
Must show (exact spelling, values, and units): "Required egress time must stay inside available time"; "240 occupants through 1.8 m at 80 persons/min/m: flow 144/min"; "1.00 min"; "detect+alarm"; "queue 1.67 min"; "240 / 144 per min"; "margin 3.33 min"; "ASET 6.00 - RSET 2.67"; "RSET 2.67"; "RSET = 1.00 + 240/(1.8 x 80) = 1.00 + 1.67 = 2.67 min, inside ASET = 6 min"; "halving exit width doubles queue time: 240/72 = 3.33 min, RSET 4.33 min".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_ethics_practice-fig3 �?`architectural_ethics_practice-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Gift gauge against a stated 50-pound registration threshold: a 150-pound supplier gift leaves 100 pounds of excess that must be declined or surrendered and registered, with no part in the related award.".
Meaning: Gift of 150 pounds against firm threshold 50 pounds leaves 100 pounds excess to decline or surrender
Must show (exact spelling, values, and units): "A gift three times the threshold cannot be kept"; "example firm policy: register gifts over 50 pounds"; "50 allowed"; "at threshold"; "150 received"; "supplier gift"; "excess 100: decline"; "excess = 150 - 50 = 100 pounds: return it, register the offer, take no part in t".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_ethics_practice-fig4 �?`architectural_ethics_practice-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Staffing bar: 9 juniors at a span of one senior to six juniors require ceil(9/6) = 2 seniors; with only one available, 3 juniors go unchecked and nothing may be sealed until cover exists.".
Meaning: Nine junior staff with span of control one to six need two seniors but only one is available
Must show (exact spelling, values, and units): "Nine juniors need two checking seniors, not one"; "practice rule in this example: one senior checks at most 6 juniors"; "required: ceil(9 / 6) = 2 seniors"; "available: 1 senior"; "shortfall: 1 senior"; "3 juniors would go unchecked: seal nothing until checking cover exists"; "extra senior for 120 h at 95/h costs 11400; rework of one bad detail often costs".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_ethics_practice-fig5 �?`architectural_ethics_practice-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Embodied-carbon bars on the same 1200 square metres: new build at 850 kg per square metre totals 1020 tonnes, retention and reuse at 420 kg per square metre totals 504 tonnes, saving 516 tonnes (50.6 percent).".
Meaning: Embodied carbon bars: new build 1020 tonnes over 1200 square metres at 850 kilograms per square metre, reuse option 504 tonnes at 420
Must show (exact spelling, values, and units): "Keeping the frame halves embodied carbon"; "1200 square metres; rates are whole-life upfront examples A1-A5 style"; "1020 t"; "new: 850 kg/m2"; "504 t"; "reuse: 420 kg/m2"; "saving 1020 - 504 = 516 tonnes CO2e (50.6%) on the same 1200 m2".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_ethics_practice-fig6 �?`architectural_ethics_practice-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Fee bar for 180,000 pounds: 5 percent retention holds 9,000 pounds until defects resolution, 171,000 is paid on time, and 60 days late payment on 36,000 at 8 percent per year adds 473 pounds interest.".
Meaning: Fee 180000 pounds with 5 percent retention 9000 pounds held, and late interest 473 pounds on 36000 for 60 days at 8 percent
Must show (exact spelling, values, and units): "Retention held fairly, late payment priced honestly"; "fee 180000; retention 5 percent; overdue 36000 for 60 days at 8 percent/yr"; "fee 180000 pounds"; "retention 9000 held (5%)"; "paid on time: 171000"; "late interest = 36000 x 0.08 x 60/365 = 473 pounds, stated in the contract befor".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Architectural History and Styles · Anthocyan AI Lessons

File: `lessons/architectural_history_styles.html` · Subject: Architecture &amp; Design · Static figures: 6

### architectural_history_styles-fig1 �?`architectural_history_styles-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A Doric temple front. The pediment, entablature and column rhythm are one proportional system, and the plan ratio 69.5 to 30.9 fixes the 8 by 17 column count.".
Meaning: Classical temple front with pediment and eight columns, plan inset showing 69.5 metre by 30.9 metre stylobate
Must show (exact spelling, values, and units): "The temple front: pediment, entablature and columns"; "Doric order on the Parthenon, Athens, 447-432 BCE"; "pediment"; "entablature"; "8 columns on the short side · triglyph frieze above each bay"; "stylobate 69.5 m (long sides carry 17 columns)"; "plan ratio 69.5 / 30.9 = 2.25, close to 9 : 4".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_history_styles-fig2 �?`architectural_history_styles-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Section through a Gothic nave. Ribs gather vault loads to points, the pointed arch steepens them, and the flyer leaps the aisle to carry thrust to a weighted pier.".
Meaning: Gothic nave section with pointed rib vault and flying buttress carrying thrust to an outer pier
Must show (exact spelling, values, and units): "How a flying buttress frees the wall"; "nave vault about 32 m high over a 12 m span, Notre-Dame pattern"; "outer pier + pinnacle"; "thrust H"; "pointed rib vault"; "glass wall between piers below the springing line"; "raising the rise f cuts H = wL²/(8f) in the same proportion".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_history_styles-fig3 �?`architectural_history_styles-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Alberti's intersegazione: the eye, the picture plane and the facade are linked by similar triangles, so a drawing predicts the built view exactly.".
Meaning: Perspective construction with eye point, visual pyramid rays, picture plane and horizon at eye level
Must show (exact spelling, values, and units): "Alberti's visual pyramid (1435)"; "the picture plane cuts the cone of sight in similar triangles"; "eye"; "horizon = eye level"; "picture plane"; "facade"; "rays from eye through plane points meet the facade: offset shrinks by p/(p+D)"; "Palladio room ratios 1:1, 2:3, 1:2 come from the same harmonic thinking".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_history_styles-fig4 �?`architectural_history_styles-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The Crystal Palace elevation. One manufactured module repeated 77 times along 564 m makes the building a kit of parts, the seed of the steel frame.".
Meaning: Crystal Palace long elevation with barrel vault and 77 bays of 24 feet, 564 metres long and 33 metres ridge height
Must show (exact spelling, values, and units): "Crystal Palace, Hyde Park, 1851"; "564 m long × 124 m wide · ridge about 33 m · about 293,655 glass panes"; "1848 ft ÷ 24 ft module = 77 repeating bays"; "plan 564 × 124 m = 69,936 m² of floor under one glass skin"; "ridge-and-furrow glazing shed rain and condensation like a greenhouse roof".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_history_styles-fig5 �?`architectural_history_styles-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 The Dom-ino skeleton. Columns at grid points carry every slab, so plan, facade, windows and roof are all set free, Le Corbusier's Five Points.".
Meaning: Dom-ino frame diagram with column grid, slabs, pilotis and the five points labelled
Must show (exact spelling, values, and units): "Dom-ino frame and the Five Points (1914-15)"; "columns carry slabs; walls become free"; "1 pilotis · 2 free plan · 3 free facade · 4 ribbon windows · 5 roof garden"; "Villa Savoye (1929-31), about 22.5 × 20 m, lifts its salon on pilotis"; "roof garden slab".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architectural_history_styles-fig6 �?`architectural_history_styles-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Style timeline 1820-2020, with Utzon's spherical shell geometry: one radius governs every rib of the Sydney Opera House.".
Meaning: Timeline of architectural styles from 1820 to 2020 with Opera House spherical shell arc inset radius 185.2 metres
Must show (exact spelling, values, and units): "Two centuries of styles on one timeline"; "each era keeps the previous era's tools and changes the meaning"; "Greek to"; "Beaux-Arts"; "Iron and"; "glass"; "International"; "Style"; "Postmodern"; "+ Decon"; "Parametric"; "today"; "1820"; "1870"; "1920"; "1970"; "2000"; "2020"; "sagitta s"; "Sydney Opera House shells: one sphere, R = 185.2 m, height about 65 m"; "Bilbao (1997) titanium sculpture · Pompidou (1977) exposed services · Burj Khalifa (2010) 828 m".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Architectural History and Styles · Anthocyan AI Lessons

File: `lessons/architecture_history_and_styles.html` · Subject: Art &amp; Music · Static figures: 6

### architecture_history_and_styles-fig1 �?`architecture_history_and_styles-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The three Greek orders compared at one baseline: Doric without a base, Ionic with volutes, Corinthian with acanthus. Shaft heights in the drawing are schematic; the caption numbers are the Parthenon&rsquo;s measured module.".
Meaning: Three classical columns side by side: Doric without a base and with a plain capital, Ionic with base and scroll volutes, Corinthian with leafy capital
Must show (exact spelling, values, and units): "Three orders, one module: the lower diameter"; "Doric sturdy and baseless &middot; Ionic slender with volutes &middot; Corinthia"; "DORIC"; "no base, plain capital"; "IONIC"; "base, scroll volutes"; "CORINTHIAN"; "slender, acanthus capital"; "Parthenon check: height 10.43 m on diameter 1.90 m gives slenderness 5.5".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architecture_history_and_styles-fig2 �?`architecture_history_and_styles-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Round and pointed arches on the same 12 m span under the same load. Red arrows show horizontal thrust: 60 versus 40 kN/m. Gothic height begins with this arithmetic.".
Meaning: Round arch of span 12 metres and rise 6 metres thrusting 60 kilonewtons per metre, beside a pointed arch of the same span rising 9 metres thrusting only 40
Must show (exact spelling, values, and units): "Steeper arch, gentler thrust (w = 20, L = 12 m)"; "H = wL&sup2;/(8f): rise 6 m thrusts 60 kN/m, rise 9 m thrusts 40 kN/m"; "rise 6 m"; "H 60"; "ROUND (Romanesque)"; "rise 9 m"; "H 40"; "POINTED (Gothic)"; "same span, same load: steepening cuts the sideways shove by one third".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architecture_history_and_styles-fig3 �?`architecture_history_and_styles-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Florence (left, octagon plan with 21 m apothem) against St Peter&rsquo;s (right, shell section with 20.74 m radius). Drawings are diagrammatic; dimensions are the measured spans.".
Meaning: Florence octagonal dome plan beside a semicircular section of St Peter dome with radius marked
Must show (exact spelling, values, and units): "Two domes, almost one span"; "Florence octagon across flats 42 m &middot; St Peter inner diameter 41.47 m (radius 20.74 m)"; "apothem 21 m"; "FLORENCE PLAN (octagon)"; "r = 20.74 m"; "drum"; "ST PETER SECTION"; "side 17.4 m (Florence) &middot; spans differ by only 0.53 m".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architecture_history_and_styles-fig4 �?`architecture_history_and_styles-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Heights at true relative scale: the glasshouse roofscape against the iron tower. Bars use 0.8 px per metre; labels give the measured values.".
Meaning: Height bars compare Crystal Palace at 33 metres with Eiffel Tower at 330 metres, a tenfold difference
Must show (exact spelling, values, and units): "Iron and glass change the scale (heights to scale)"; "Crystal Palace 32.9 m &middot; Eiffel Tower 330 m: one is ten times the other"; "32.9 m"; "Crystal Palace (1851)"; "330 m"; "Eiffel Tower (1889)"; "footprint near 70,200 m&sup2; (7.0 ha) &middot; about 294,000 panes &middot; 1,665 steps to the top".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architecture_history_and_styles-fig5 �?`architecture_history_and_styles-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Villa Savoye&rsquo;s five points drawn as one section. Numbers follow Le Corbusier&rsquo;s list; the drawing is diagrammatic, the interdependence is the lesson.".
Meaning: Villa Savoye section showing pilotis, ribbon windows and roof garden numbered one to five
Must show (exact spelling, values, and units): "Villa Savoye: the five points in section"; "One concrete frame enables pilotis, free plan, free facade, ribbon glass, roof g"; "1"; "2"; "3"; "4"; "5"; "1 Pilotis lift the box"; "2 Free plan in frame"; "3 Free facade skin"; "4 Ribbon windows"; "5 Roof garden returns"; "remove the frame and all five points collapse together".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architecture_history_and_styles-fig6 �?`architecture_history_and_styles-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Highest-point heights at a common 0.30 px/m scale. Medieval stone spires, a Renaissance dome, an iron tower and a supertall core on one honest ruler.".
Meaning: Height bars compare Chartres spire 113 metres, St Peter 136.6 metres, Eiffel Tower 330 metres and Burj Khalifa 828 metres
Must show (exact spelling, values, and units): "Height across eras (bars to scale, 0.30 px per metre)"; "Highest-point heights, approximate &middot; Burj Khalifa 828 m (2010) &middot; 163 floors"; "113 m"; "Chartres spire"; "136.6 m"; "St Peter&rsquo;s"; "330 m"; "Eiffel Tower"; "828 m"; "Burj Khalifa"; "828/330 = 2.51 &middot; 828/136.6 = 6.06: supertall scale in two divisions".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Architecture and Interior Photography · Anthocyan AI Lessons

File: `lessons/architecture_interior_photography.html` · Subject: Photography &amp; Image Craft · Static figures: 6

### architecture_interior_photography-fig1 �?`architecture_interior_photography-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 At 5 m the frame width falls from 11.25 m at 16 mm to 5.14 m at 35 mm, in direct proportion to sensor width over focal length.".
Meaning: Frame width at a wall 5 metres away is 11.3 metres at 16 millimetres, 7.5 metres at 24 and 5.1 metres at 35
Must show (exact spelling, values, and units): "Frame width at the far wall grows as the lens widens"; "coverage at 5 m on a 36 mm sensor: width = 36 x distance / focal length"; "16 mm"; "11.25 m"; "24 mm"; "7.5 m"; "35 mm"; "5.14 m"; "at 5 m: 11.25 m at 16 mm, 7.5 m at 24 mm, 5.14 m at 35 mm"; "move the camera back or shorten the lens: both widen the stage".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architecture_interior_photography-fig2 �?`architecture_interior_photography-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Tilting up narrows the top of the frame, while a level camera with the lens shifted up keeps edges parallel and simply reframes higher.".
Meaning: Tilted camera converges verticals while a level camera with a shifted lens keeps them parallel
Must show (exact spelling, values, and units): "Tilt converges verticals; shift moves the frame"; "same room, same wall: only the camera movement changes"; "tilt up: verticals converge"; "top narrower than base"; "level + shift up: verticals parallel"; "frame lifted, edges stay parallel"; "shift 6 mm on a 24 mm sensor lifts the frame by one quarter of its height"; "no convergence, no keystone crop in post".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architecture_interior_photography-fig3 �?`architecture_interior_photography-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 At 16 mm, f/8 focused at 1 m or 2 m holds everything to the far wall, while the same 2 m focus at f/2.8 ends at 5.82 m.".
Meaning: Sharp distance ranges in a room at 16 millimetres: focus at 1 metre f/8 sharp to infinity, focus at 2 metres f/2.8 sharp from 1.2 to 5.8 metres
Must show (exact spelling, values, and units): "What stays sharp across a deep room?"; "16 mm lens, c = 0.03 mm, axis runs 0 to 8 m from the camera"; "focus 1 m, f/8"; "0.52 m to about 16 m"; "focus 2 m, f/8"; "0.70 m to infinity"; "focus 2 m, f/2.8"; "1.21 to 5.82 m"; "0"; "1"; "2"; "3"; "4"; "5"; "6"; "7"; "8"; "hyperfocal 1.07 m at f/8: focus at or beyond it holds the far wall"; "wide apertures trade the far wall for background blur".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architecture_interior_photography-fig4 �?`architecture_interior_photography-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Window light at 4 m is one quarter of the level at 2 m, and at 6 m only 11.11 percent, while daylight and tungsten sit 131 mired apart.".
Meaning: Window light falls to one quarter at twice the distance and one ninth at three times, with daylight and tungsten colour temperatures compared
Must show (exact spelling, values, and units): "Window light dies fast with distance from the glass"; "relative light at 2 m, 4 m and 6 m from a window"; "2 m"; "100 percent"; "4 m"; "25 percent"; "6 m"; "11.11 percent"; "distance x3 leaves one ninth of the light: 3.17 stops down"; "daylight 5500 K is 182 mired; tungsten 3200 K is 313 mired"; "one white balance cannot satisfy both zones".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architecture_interior_photography-fig5 �?`architecture_interior_photography-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 EV 8 to EV 15 spans 7 stops inside a roughly 12 stop sensor range, which is why brackets at 3 stop steps merge cleanly.".
Meaning: Exposure value ladder from EV 5 to EV 17 shows a dim corner at EV 8 and a bright window at EV 15 seven stops apart inside a 12 stop sensor range
Must show (exact spelling, values, and units): "A bright window and a dark corner in one frame"; "EV ladder: 7 stops between the dim corner and the window"; "usable sensor range about 12 stops (EV 5 to EV 17)"; "dim corner EV 8"; "window EV 15"; "7 stops = 128 times the luminance"; "EV 5"; "EV 7"; "EV 9"; "EV 11"; "EV 13"; "EV 15"; "EV 17"; "bracket at -3, 0 and +3 stops, then merge both ends"; "protect the window highlights first, lift the corner last".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### architecture_interior_photography-fig6 �?`architecture_interior_photography-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Correcting convergence crops to the 460 wide top edge, discarding about 26 percent of the 620 wide base before any other crop.".
Meaning: Keystone correction crops a trapezoid image from 620 units wide at the base to 460 at the top losing about 26 percent of the width
Must show (exact spelling, values, and units): "Straightening verticals in post costs pixels"; "tilted shot corrected by cropping to the narrow top edge"; "kept: 460 wide"; "cropped away"; "top 460"; "lost"; "base 620, top 460"; "crop loss 25.8 percent of the width"; "shoot level and shift instead: spend pixels on the room".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Archival Book Care and Conservation · Anthocyan AI Lessons

File: `lessons/archival_book_care.html` · Subject: Printing, Publishing &amp; Book Arts · Static figures: 6

### archival_book_care-fig1 �?`archival_book_care-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 A long cellulose chain (degree of polymerisation near 1200, strong and foldable) above short acid-cut fragments (near 300, brittle): hydrogen ions at the amber crosses hydrolyse the bonds between glucose units, shortening every chain it touches.".
Meaning: Two cellulose chains: a long intact chain labelled degree of polymerisation near 1200 and strong, and a short broken chain labelled near 300 and brittle, with hydrogen ions cutting the bonds
Must show (exact spelling, values, and units): "Acid hydrolysis cuts cellulose chains shorter"; "each cut lowers chain length, fold endurance and useful life together"; "Strong paper"; "Long chains, DP near 1200: folds hundreds of times, pH near 7.5"; "H+"; "Brittle paper"; "Short chains, DP near 300: a double fold snaps the corner off"; "pH 5 at 20 degrees C: about 33 useful years by the estimator in this lesson"; "Chains skip units for drawing. Real chains carry hundreds to thousands of units.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### archival_book_care-fig2 �?`archival_book_care-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Two target gauges for book stacks: temperature 18 to 20 degrees C (green) with cold-store and warm zones either side, and relative humidity 30 to 50 percent (green) with cockling risk when dry and mould germination above 65 percent sustained.".
Meaning: Two storage target gauges: temperature from 0 to 35 degrees with a green target band at 18 to 20 degrees, and relative humidity from 0 to 100 percent with a green band at 30 to 50 percent and a red mould zone above 65 percent
Must show (exact spelling, values, and units): "Storage targets: cool, mid-humidity, steady"; "green bands are the working targets for mixed book stacks"; "Temperature (degrees C)"; "cold store 0 to 10"; "18 to 20 target"; "warm: life halves each 10 degrees up"; "Photo and film cold stores run near 0 to 5 degrees C. Book stacks aim at 18 to 20"; "Relative humidity (percent)"; "dry: cockling risk"; "30 to 50 target"; "above 65: mould germinates"; "Paper holds near 7.5 percent moisture at 50 percent RH, near 10 percent at 65 pe"; "Steady beats perfect: daily swings under 5 percent RH and 2 degrees C"; "Keep books off cold outside walls and away from pipes, radiators and sunlit shel".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### archival_book_care-fig3 �?`archival_book_care-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 One damaged leaf carrying three diagnoses: clustered foxing spots from iron impurities and damp, a blue tideline where dirty water stopped, and a yellow brittle corner that cracks on folding instead of bending.".
Meaning: A book page showing clustered brown foxing spots, a wavy tideline near the foot, and a bottom corner with a brittle fold crack, each labelled
Must show (exact spelling, values, and units): "Reading a damaged page: three signs, three causes"; "name the process before you choose the treatment"; "Foxing spots"; "iron impurities + damp oxidise in clusters"; "Tideline"; "dirty water stopped here and left its edge"; "Brittle corner"; "fold cracks instead of bending: support flat"; "Do not fold a brittle corner to test it. Try a detached fragment or a sacrificia".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### archival_book_care-fig4 �?`archival_book_care-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Cross-section of a phase box: acid-free walls and lid carry the handling weight, a PAT-passed folder wraps the book, a spacer fills the slack so the volume stands upright, and the shelfmark label sits on the box.".
Meaning: Cross-section of a phase box holding a book upright in a folder with a spacer filling the slack, a lid on top and a label on the front
Must show (exact spelling, values, and units): "The phase box: grip the box, spare the book"; "acid-free board, snug fit, label on the box never on the book"; "Shelfmark label"; "PAT folder"; "pH 7 to 9.5 board"; "Spacer fills slack"; "book stands upright"; "Lid and walls carry the weight; alkaline board neutralises acid for decades.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### archival_book_care-fig5 �?`archival_book_care-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 A torn leaf mended from the verso: translucent Japanese tissue (teal) extends about 3 mm past the red tear line, adhered with wheat starch paste from the bowl, brushed smooth, and documented before and after.".
Meaning: A torn page on a bench with a translucent Japanese tissue patch extending past the tear, a bowl of wheat starch paste and a brush, all labelled
Must show (exact spelling, values, and units): "Mending a tear: tissue, paste, restraint"; "mend from the verso, extend 3 mm past the tear, keep it reversible"; "Brush"; "Wheat starch paste"; "Japanese tissue patch"; "extends 3 mm past tear"; "No office tape: carrier yellows, adhesive migrates, removal tears the sheet."; "Support every leaf on a clean dry surface. Photograph before and after.".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### archival_book_care-fig6 �?`archival_book_care-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Wet-book triage: soaked volumes (left) go straight to a freezer at -18 degrees C or colder (centre) to beat the 48 hour mould clock (right), buying months for freeze-drying or controlled air-drying decisions.".
Meaning: A dripping wet book on the left with an arrow to a labelled freezer box, a 48 hour mould clock warning, and notes on freeze-drying and air-drying
Must show (exact spelling, values, and units): "Wet book triage: freeze first, decide later"; "warm wet leaves mould in about 48 hours; frozen leaves wait safely"; "WET BOOKS"; "soaked, blocked, bleeding ink"; "FREEZER"; "-30 degrees C for pests (72 h)"; "-18 degrees C or colder to pause mould"; "48 h mould clock"; "Then choose: vacuum freeze-dry the soaked, air-dry the damp under fans below 30 "; "Document shelf positions before moving anything. Bag wet volumes so mould cannot".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Poles Apart: Arctic and Antarctic · Anthocyan AI Lessons

File: `lessons/arctic_antarctic_regions.html` · Subject: Geography · Static figures: 6

### arctic_antarctic_regions-fig1 �?`arctic_antarctic_regions-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Ocean ice ringed by nations vs continental ice owned by science.".
Meaning: Arctic versus Antarctic
Must show (exact spelling, values, and units): "Arctic versus Antarctic"; "Arctic"; "ocean + thin ice"; "ringed by states"; "66.5°N"; "Antarctic"; "continent + thick ice"; "owned by no one"; "66.5°S"; "vs"; "same latitude, opposite worlds".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arctic_antarctic_regions-fig2 �?`arctic_antarctic_regions-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Greenland $7$ m, West Antarctica $5$ m, East $53$ m; sea ice $0$ m.".
Meaning: Where the sea level sleeps
Must show (exact spelling, values, and units): "Where the sea level sleeps"; "7"; "Greenland"; "5"; "West Ant."; "53"; "East Ant."; "0"; "sea ice"; "sea-level held (meters)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arctic_antarctic_regions-fig3 �?`arctic_antarctic_regions-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Melt → dark water → more heat → more melt: the loop feeds itself.".
Meaning: The ice-albedo loop
Must show (exact spelling, values, and units): "The ice-albedo loop"; "warm air"; "melts ice"; "dark ocean"; "absorbs sun"; "warmer seas"; "melt more"; "less ice"; "loop repeats".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arctic_antarctic_regions-fig4 �?`arctic_antarctic_regions-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Spring losses fell from $50\%$ ($1987$) toward $20\%$ and healing.".
Meaning: Ozone loss falling
Must show (exact spelling, values, and units): "Ozone loss falling"; "50% in 1987"; "20% in 2025"; "year"; "ozone loss (%)"; "the hole is healing on schedule".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arctic_antarctic_regions-fig5 �?`arctic_antarctic_regions-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Treaty, protocol, council, and sea law divide the polar map.".
Meaning: Paper shields of the poles
Must show (exact spelling, values, and units): "Paper shields of the poles"; "Antarctic Treaty"; "1959: science only"; "no mining"; "Madrid Protocol"; "1991: environment"; "50-yr mining ban"; "Arctic Council"; "1996: 8 states"; "Indigenous seats"; "UNCLOS seas"; "beyond 200 nm"; "shared seabed"; "poles governed by paper".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### arctic_antarctic_regions-fig6 �?`arctic_antarctic_regions-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Global $+1.5°C$ becomes Arctic $+4.5°C$ at $3×$ amplification.".
Meaning: Amplification in one ratio
Must show (exact spelling, values, and units): "Amplification in one ratio"; "global"; "+1.5°C mean"; "all latitudes"; "baseline"; "Arctic"; "+4.5°C mean"; "ice, seas, carbon"; "3× faster"; "vs"; "the poles pay triple".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Aroma Chemistry: Esters and Molecules · Anthocyan AI Lessons

File: `lessons/aroma_chemistry_esters.html` · Subject: Perfumery, Fragrance &amp; Scent Craft · Static figures: 6

### aroma_chemistry_esters-fig1 �?`aroma_chemistry_esters-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Every ester is the same link with different chains attached. The carbonyl carbon and its double-bond oxygen come from the acid; the single-bond alkoxy oxygen came from the alcohol. Change R or R prime and you change the smell, the mass and the boil.".
Meaning: Ester anatomy: R group bonded to a carbonyl carbon double-bonded to oxygen, single-bonded alkoxy oxygen, then R prime group
Must show (exact spelling, values, and units): "Anatomy of an ester: R-C(=O)-O-R'"; "carbonyl plus alkoxy oxygen make the linkage; R groups set the scent"; "R group"; "acid-side chain"; "C"; "=O carbonyl"; "O"; "R' group"; "alcohol-side chain"; "carbonyl carbon: double bond to O"; "alkoxy O: single bonds both sides"; "the -C(=O)-O- link is the ester group; R and R' carry the smell details"; "no free -O-H remains: the acid OH and one alcohol H left as water".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aroma_chemistry_esters-fig2 �?`aroma_chemistry_esters-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 Read an ester name from the alcohol side first. Isoamyl says which alcohol joined; acetate says acetic acid joined. Add the two carbon counts and the formula follows: a saturated monoester with N carbons is C(N)H(2N)O2.".
Meaning: Naming map: acetic acid plus isoamyl alcohol gives isoamyl acetate, alkyl first and acetate second, total seven carbons
Must show (exact spelling, values, and units): "Naming: alkyl first, alkanoate second"; "the alcohol names the prefix, the acid names the -ate suffix"; "acetic acid"; "acid side: C2, suffix -ate"; "gives acetate"; "+"; "isoamyl alcohol"; "alcohol side: C5 chain"; "gives isoamyl prefix"; "isoamyl acetate"; "alkyl first, -ate second"; "total C2 + C5 = C7"; "water leaves"; "name = which alcohol + which acid, in that order"; "ethyl butyrate: ethyl (C2 alcohol) + butyrate (C4 acid) = C6H12O2".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aroma_chemistry_esters-fig3 �?`aroma_chemistry_esters-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Total carbons predict the boil far better than either half alone. Methyl formate (N2) boils at 31.5 °C; n-octyl acetate (N10) needs 210 °C. The fitted curve stays within about 3 °C of every anchor, which is good enough to place a note as top, heart or base.".
Meaning: Boiling point versus total carbons: curve rising from methyl formate at 31.5 degrees to n-octyl acetate at 210 degrees with eight labelled anchor esters
Must show (exact spelling, values, and units): "Boiling point climbs with chain length"; "eight real anchor esters and one fitted curve in total carbons N"; "total carbons N (acid + alcohol)"; "boiling point (°C)"; "methyl formate 31.5"; "methyl acetate 56.9"; "ethyl acetate 77.1"; "n-propyl acetate 101.6"; "n-butyl acetate 126.1"; "n-amyl acetate 149.2"; "n-hexyl acetate 171.5"; "n-octyl acetate 210"; "2"; "3"; "4"; "5"; "6"; "7"; "8"; "9"; "10"; "11"; "12"; "0"; "curve: bp estimate = -19.8 + 26.00N - 0.304N² (fit to the 8 red anchors)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aroma_chemistry_esters-fig4 �?`aroma_chemistry_esters-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Esterification never truly finishes: the product water attacks back. Flood the mixture with water and hydrolysis wins; remove water or flood with alcohol and esterification wins. Strong base breaks the tie permanently by trapping the acid as a carboxylate soap.".
Meaning: Hydrolysis equilibrium: ester plus water reversibly forms carboxylic acid plus alcohol, with bench levers for excess water or water removal
Must show (exact spelling, values, and units): "Hydrolysis: esters come apart in water"; "the same equation runs both ways; conditions pick the direction"; "ester + water"; "RCOOR' + H2O"; "hydrolysis →"; "← esterification"; "carboxylic acid"; "acid side returns"; "alcohol"; "alcohol side returns"; "bench levers"; "excess water → hydrolysis"; "remove water → ester"; "one reversible road: water decides the direction"; "strong base drives hydrolysis to carboxylate soap plus alcohol (saponification)".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aroma_chemistry_esters-fig5 �?`aroma_chemistry_esters-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Terpene families are carbon counts in disguise: two isoprene bricks make a C10 monoterpene such as limonene or linalool, three make a C15 sesquiterpene. The skeleton sets size and volatility; the functional group hung on it — alcohol, aldehyde or ester — sets the scent job.".
Meaning: Terpene skeletons from isoprene bricks: C5 brick doubled to monoterpene C10 limonene ring, tripled to sesquiterpene C15
Must show (exact spelling, values, and units): "Terpene skeletons grow from C5 bricks"; "isoprene units joined head-to-tail build every terpene family"; "isoprene brick C5"; "one branched C5 unit"; "×2"; "monoterpene C10"; "limonene ring sketch"; "sesquiterpene C15"; "three bricks: caryophyllene family"; "×3"; "C5 ×2 = C10 mono · C5 ×3 = C15 sesqui · C5 ×4 = C20 di"; "linalool C10H18O wears an ester easily: linalyl acetate C12H20O2"; "count carbons in fives first, then read the functional group".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### aroma_chemistry_esters-fig6 �?`aroma_chemistry_esters-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Short acetates need many molecules in the air to register; potency improves to the branched C7 banana ester, then heavier chains evaporate too slowly and thresholds climb again. The minimum is a volatility-versus-fit trade-off, not a longer-is-stronger rule.".
Meaning: Odour threshold versus total carbons on a log scale: falling from methyl acetate at 24 ppm to isoamyl acetate at 0.005 ppm, then rising to octyl acetate at 7.5 ppm
Must show (exact spelling, values, and units): "Threshold falls, then rises, with chain length"; "lesson panel values for the acetate series in ppm"; "total carbons N (acetate series, lesson panel)"; "threshold (ppm, log scale)"; "24"; "3"; "7"; "4"; "1.6"; "5"; "0.4"; "6"; "0.005"; "7"; "0.9"; "8"; "2.8"; "9"; "7.5"; "10"; "isoamyl acetate minimum"; "U-shape: potency rises to C7, then heaviness wins".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Art Conservation: Science Saving Art · Anthocyan AI Lessons

File: `lessons/art_conservation.html` · Subject: Art &amp; Music · Static figures: 6

### art_conservation-fig1 �?`art_conservation-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 The ten agents of deterioration threaten every collection object from all sides.".
Meaning: Ten agents of deterioration around a framed painting
Must show (exact spelling, values, and units): "Painting"; "collection object"; "Physical forces"; "Fire"; "Water"; "Pests"; "Pollutants"; "Light / UV"; "Temperature"; "Wrong RH"; "Theft / vandalism"; "Dissociation".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### art_conservation-fig2 �?`art_conservation-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The safe climate box sits at 20°C and 50% RH, with mold, crack, and pest risks outside it.".
Meaning: Safe climate zone box for temperature and humidity
Must show (exact spelling, values, and units): "Temperature (°C): 10 … 20 … 30"; "Relative humidity (%)"; "SAFE ZONE"; "20°C ± 2 · 50% ± 5"; "MOLD RISK"; "high RH"; "PEST RISK"; "warm + damp"; "CRACK RISK"; "low RH"; "brittle / dry"; "IPM traps watch here".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### art_conservation-fig3 �?`art_conservation-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Raking light, UV, infrared, X-ray, and cross-sections each reveal different strata.".
Meaning: Imaging methods revealing hidden layers of a painting
Must show (exact spelling, values, and units): "Varnish (UV glow)"; "Paint layer"; "Underdrawing (IR)"; "Support (X-ray)"; "Raking light"; "UV fluorescence"; "Infrared (IR)"; "X-radiography"; "Cross-section"; "Microscope"; "Each method exposes a different layer of the painting".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### art_conservation-fig4 �?`art_conservation-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Conservators climb the cleaning ladder only through the reversibility gate to tratteggio retouching.".
Meaning: Cleaning ladder from dry methods to solvents with reversibility gate
Must show (exact spelling, values, and units): "Cleaning ladder: weakest method first"; "1. Soft brush"; "dry dust"; "2. Sponge"; "surface dirt"; "3. Aqueous gel"; "grime"; "4. Solvent gel"; "varnish"; "REVERSIBILITY GATE (Brandi 1963)"; "minimal intervention · document every test · stop if paint moves"; "Cleaning window test"; "cleaned"; "Tratteggio inpainting"; "fine vertical hatches".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### art_conservation-fig5 �?`art_conservation-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Tears, foxing, and craquelure are treated by washing, deacidification, consolidation, and lining.".
Meaning: Paper and painting defects with treatments
Must show (exact spelling, values, and units): "Paper defects"; "Painting defects"; "tear → tissue mend"; "foxing spots"; "craquelure → consolidation"; "Washing"; "rinses acids out"; "pH rises"; "Deacidification"; "alkaline buffer"; "CaCO3 reserve"; "Lining"; "new backing fabric"; "supports canvas".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### art_conservation-fig6 �?`art_conservation-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 Examine, propose, treat, and archive — every step documented under the AIC Code of Ethics.".
Meaning: Documentation workflow from examination to archive under ethics
Must show (exact spelling, values, and units): "AIC CODE OF ETHICS (1994): preserve first · do no harm · document all"; "1. Examine"; "condition report"; "photo: before"; "2. Propose"; "treatment proposal"; "consent + cost"; "3. Treat"; "photo: during"; "log materials"; "4. Archive"; "photo: after"; "final report"; "Photo standards"; "fixed angle + lighting"; "color target · scale bar"; "before / during / after"; "Preventive vs interventive"; "preventive: whole collection"; "interventive: one object"; "ethics picks the path".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Art Movements: Renaissance to Now · Anthocyan AI Lessons

File: `lessons/art_movements.html` · Subject: Art &amp; Music · Static figures: 8

### art_movements-fig1 �?`art_movements-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Brunelleschi's perspective scheme: a tiled floor recedes to one vanishing point on the horizon, with Alberti's 1435 window framing the view.".
Meaning: Brunelleschi&#x27;s perspective scheme: a tiled floor recedes to one vanishing point on the hor
Must show (exact spelling, values, and units): "Linear Perspective: Brunelleschi's Window, c. 1415"; "horizon"; "vanishing point"; "picture plane"; "orthogonals"; "tiled floor in perspective".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### art_movements-fig2 �?`art_movements-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 One warm beam cuts diagonal darkness onto two faces, mapping Caravaggio's tenebrism against David's flat frieze order.".
Meaning: One warm beam cuts diagonal darkness onto two faces, mapping Caravaggio&#x27;s tenebrism agains
Must show (exact spelling, values, and units): "One Beam vs Even Light: Baroque and Neoclassical"; "Baroque 1600-1750"; "single beam (tenebrism)"; "lit faces in darkness"; "Neoclassical 1760-1830"; "flat frieze, even light"; "Oath of the Horatii, 1784".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### art_movements-fig3 �?`art_movements-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Turner's dissolving seascape beside Millet's grounded laborers in The Gleaners (1857): feeling and fact as rival programs.".
Meaning: Turner&#x27;s dissolving seascape beside Courbet&#x27;s grounded laborers: feeling and fact as rival
Must show (exact spelling, values, and units): "Feeling vs Fact: Storm and Field, 1818-1857"; "tiny wanderer"; "FEELING"; "wild nature (sublime)"; "Turner: storm, c. 1842"; "FACT"; "peasant labor (Realism)"; "Millet: Gleaners, 1857".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### art_movements-fig4 �?`art_movements-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 Complementary dabs of orange and blue mix optically at a distance, with the 1874 exhibition as the turning point.".
Meaning: Complementary dabs of orange and blue mix optically at a distance, with the 1874 exhibitio
Must show (exact spelling, values, and units): "Broken Color: How Dabs Mix in the Eye"; "close up: separate dabs"; "warm"; "cool"; "step back: one glow"; "eye blends them"; "optical mixing"; "1874: first Impressionist show"; "Monet, Renoir, Morisot".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### art_movements-fig5 �?`art_movements-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 A violin shatters into coexisting facets across one surface, from analytic lattice to pasted synthetic shapes.".
Meaning: A violin shatters into coexisting facets across one surface, from analytic lattice to past
Must show (exact spelling, values, and units): "One Violin, Many Views: Analytic to Synthetic"; "analytic lattice"; "side-view facet"; "front-view facet"; "pasted oilcloth, 1912"; "synthetic shapes"; "Picasso and Braque, 1907-1914".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### art_movements-fig6 �?`art_movements-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 A 1917 urinal rotated into sculpture beside a 1931 melting clock: refusal and dream as rival provocations.".
Meaning: A 1917 urinal rotated into sculpture beside a 1931 melting clock: refusal and dream as riv
Must show (exact spelling, values, and units): "Refusal and Dream: Fountain 1917, Clock 1931"; "DADA: REFUSAL"; "R. Mutt 1917"; "factory object + signature"; "choice is the work"; "SURREALISM: DREAM"; "melting clock, 1931"; "impossible scene, precise craft".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### art_movements-fig7 �?`art_movements-fig7.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 7.1 Dripped webs and soft color fields oppose flat repeated soup cans: gesture versus image at mural scale.".
Meaning: Dripped webs and soft color fields oppose flat repeated soup cans: gesture versus image at
Must show (exact spelling, values, and units): "Arena and Aisle: Gesture vs Image, 1950-1962"; "dripped web"; "Pollock 1950, 5 m wide"; "color field"; "Rothko mode"; "one per flavor"; "32 x soup cans"; "Warhol 1962".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### art_movements-fig8 �?`art_movements-fig8.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 8.1 A spiral coil reaches into a salt lake, ringed by object, action, text, and network as the distributed artwork.".
Meaning: A spiral coil reaches into a salt lake, ringed by object, action, text, and network as the
Must show (exact spelling, values, and units): "Spiral Jetty 1970: Sculpture as Place and Process"; "450 m basalt coil, 6,650 tons"; "Great Salt Lake site"; "vanishes and returns with drought"; "OBJECT: rock"; "ACTION: build"; "TEXT: film"; "NETWORK: docs".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Adaptive Optics · Anthocyan AI Lessons

File: `lessons/astro_adaptive_optics.html` · Subject: Astronomy &amp; Space Science · Static figures: 6

### astro_adaptive_optics-fig1 �?`astro_adaptive_optics-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Your aperture gathers about 6 times the finder light, and doubling it would quadruple again.".
Meaning: Light grasp against the reference
Must show (exact spelling, values, and units): "Light grasp against the reference"; "finder"; "1"; "yours"; "6"; "double"; "24"; "times the light of a 50 mm finder".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_adaptive_optics-fig2 �?`astro_adaptive_optics-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The rated ocular sits at 40 times, with room to frame down or push up.".
Meaning: Power across three oculars
Must show (exact spelling, values, and units): "Power across three oculars"; "low"; "20"; "rated"; "40"; "high"; "60"; "magnification in diameters".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_adaptive_optics-fig3 �?`astro_adaptive_optics-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Fast for nebulae, slow for planets, middle for the observer who wants both.".
Meaning: From ratio to target
Must show (exact spelling, values, and units): "From ratio to target"; "Fast"; "f/4 deep sky"; "Middle"; "f/6.7 all-round"; "Slow"; "f/12 planets"; "Match"; "pick the ocular"; "ratio picks the quarry".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_adaptive_optics-fig4 �?`astro_adaptive_optics-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The deep run of 80 minutes halves the noise of the short run.".
Meaning: Depth across three run lengths
Must show (exact spelling, values, and units): "Depth across three run lengths"; "short"; "20"; "rated"; "40"; "deep"; "80"; "minutes of total integration".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_adaptive_optics-fig5 �?`astro_adaptive_optics-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Photon, pixel, read, stack: sampling near 1.03 arcsec keeps stars round.".
Meaning: From photon to pixel value
Must show (exact spelling, values, and units): "From photon to pixel value"; "Photon"; "arrives blurred"; "Pixel"; "6 um well"; "Read"; "count the charge"; "Stack"; "average the frames"; "seeing sets the floor".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_adaptive_optics-fig6 �?`astro_adaptive_optics-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 The rated site at Bortle 8 reaches magnitude 4.1 against 3 in town.".
Meaning: Limiting magnitude by site
Must show (exact spelling, values, and units): "Limiting magnitude by site"; "dark"; "6.5"; "rated"; "4.1"; "city"; "3"; "stellar magnitudes visible".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Altazimuth and GoTo Mounts · Anthocyan AI Lessons

File: `lessons/astro_altazimuth_goto_mounts.html` · Subject: Astronomy &amp; Space Science · Static figures: 6

### astro_altazimuth_goto_mounts-fig1 �?`astro_altazimuth_goto_mounts-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Your aperture gathers about 6 times the finder light, and doubling it would quadruple again.".
Meaning: Light grasp against the reference
Must show (exact spelling, values, and units): "Light grasp against the reference"; "finder"; "1"; "yours"; "6"; "double"; "24"; "times the light of a 50 mm finder".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_altazimuth_goto_mounts-fig2 �?`astro_altazimuth_goto_mounts-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The rated ocular sits at 67 times, with room to frame down or push up.".
Meaning: Power across three oculars
Must show (exact spelling, values, and units): "Power across three oculars"; "low"; "34"; "rated"; "67"; "high"; "87"; "magnification in diameters".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_altazimuth_goto_mounts-fig3 �?`astro_altazimuth_goto_mounts-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Fast for nebulae, slow for planets, middle for the observer who wants both.".
Meaning: From ratio to target
Must show (exact spelling, values, and units): "From ratio to target"; "Fast"; "f/4 deep sky"; "Middle"; "f/5 all-round"; "Slow"; "f/12 planets"; "Match"; "pick the ocular"; "ratio picks the quarry".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_altazimuth_goto_mounts-fig4 �?`astro_altazimuth_goto_mounts-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The deep run of 30 minutes nearly halves the noise of the short run.".
Meaning: Depth across three run lengths
Must show (exact spelling, values, and units): "Depth across three run lengths"; "short"; "8"; "rated"; "15"; "deep"; "30"; "minutes of total integration".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_altazimuth_goto_mounts-fig5 �?`astro_altazimuth_goto_mounts-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Photon, pixel, read, stack: sampling near 1.29 arcsec keeps stars round.".
Meaning: From photon to pixel value
Must show (exact spelling, values, and units): "From photon to pixel value"; "Photon"; "arrives blurred"; "Pixel"; "5 um well"; "Read"; "count the charge"; "Stack"; "average the frames"; "seeing sets the floor".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_altazimuth_goto_mounts-fig6 �?`astro_altazimuth_goto_mounts-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 The rated site at Bortle 8 reaches magnitude 4.1 against 3 in town.".
Meaning: Limiting magnitude by site
Must show (exact spelling, values, and units): "Limiting magnitude by site"; "dark"; "6.5"; "rated"; "4.1"; "city"; "3"; "stellar magnitudes visible".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

---

## Lesson: Astrophotography Exposure · Anthocyan AI Lessons

File: `lessons/astro_astrophotography_exposure.html` · Subject: Astronomy &amp; Space Science · Static figures: 6

### astro_astrophotography_exposure-fig1 �?`astro_astrophotography_exposure-fig1.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 1.1 Your aperture gathers about 5 times the finder light, and doubling it would quadruple again.".
Meaning: Light grasp against the reference
Must show (exact spelling, values, and units): "Light grasp against the reference"; "finder"; "1"; "yours"; "5"; "double"; "20"; "times the light of a 50 mm finder".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_astrophotography_exposure-fig2 �?`astro_astrophotography_exposure-fig2.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 2.1 The rated ocular sits at 40 times, with room to frame down or push up.".
Meaning: Power across three oculars
Must show (exact spelling, values, and units): "Power across three oculars"; "low"; "20"; "rated"; "40"; "high"; "60"; "magnification in diameters".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_astrophotography_exposure-fig3 �?`astro_astrophotography_exposure-fig3.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 3.1 Fast for nebulae, slow for planets, middle for the observer who wants both.".
Meaning: From ratio to target
Must show (exact spelling, values, and units): "From ratio to target"; "Fast"; "f/4 deep sky"; "Middle"; "f/5.5 all-round"; "Slow"; "f/12 planets"; "Match"; "pick the ocular"; "ratio picks the quarry".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_astrophotography_exposure-fig4 �?`astro_astrophotography_exposure-fig4.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 4.1 The deep run of 40 minutes halves the noise of the short run.".
Meaning: Depth across three run lengths
Must show (exact spelling, values, and units): "Depth across three run lengths"; "short"; "10"; "rated"; "20"; "deep"; "40"; "minutes of total integration".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_astrophotography_exposure-fig5 �?`astro_astrophotography_exposure-fig5.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 5.1 Photon, pixel, read, stack: sampling near 1.55 arcsec keeps stars round.".
Meaning: From photon to pixel value
Must show (exact spelling, values, and units): "From photon to pixel value"; "Photon"; "arrives blurred"; "Pixel"; "6 um well"; "Read"; "count the charge"; "Stack"; "average the frames"; "seeing sets the floor".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.

### astro_astrophotography_exposure-fig6 �?`astro_astrophotography_exposure-fig6.png`

Generate a 1600x900 px educational diagram replacing the figure captioned "Figure 6.1 The rated site at Bortle 7 reaches magnitude 4.7 against 3 in town.".
Meaning: Limiting magnitude by site
Must show (exact spelling, values, and units): "Limiting magnitude by site"; "dark"; "6.5"; "rated"; "4.7"; "city"; "3"; "stellar magnitudes visible".
Layout: same information hierarchy as the meaning line above; axes with tick labels where a plot is described, legend where series are named.
