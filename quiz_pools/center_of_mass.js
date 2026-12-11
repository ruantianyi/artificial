window.QUIZ_EXTRA = window.QUIZ_EXTRA || [];
window.QUIZ_EXTRA.push(
  { section: 1, d: 1, t: 'mc', q: 'The center of mass of a uniform symmetric object lies at its:', o: ['Heaviest corner', 'Geometric center', 'Lowest point', 'Sharpest edge'], a: 1 },
  { section: 1, d: 1, t: 'mc', q: 'Where is the center of mass of a uniform solid cube?', o: ['At the cube center', 'At a face edge', 'Outside the cube', 'At one corner'], a: 0 },
  { section: 1, d: 1, t: 'mc', q: 'A meter stick balances horizontally on a pivot at the $50\\,\\mathrm{cm}$ mark. Its center of mass is:', o: ['At the $100\\,\\mathrm{cm}$ end', 'Below the pivot', 'At the $0\\,\\mathrm{cm}$ end', 'At the $50\\,\\mathrm{cm}$ mark'], a: 3 },
  { section: 1, d: 1, t: 'mc', q: 'Two people on frictionless ice pull on opposite ends of a rope. Their common center of mass:', o: ['Oscillates wildly', 'Moves toward the stronger puller', 'Stays in place', 'Moves toward the lighter person'], a: 2 },
  { section: 1, d: 1, t: 'sa', q: 'A $5.0\\,\\mathrm{kg}$ mass at $x = 0$ and a $5.0\\,\\mathrm{kg}$ mass at $x = 10\\,\\mathrm{m}$ balance at what $x$ in meters?', a: 5 },
  { section: 1, d: 1, t: 'sa', q: 'What point of a rigid body moves as if the total mass were concentrated there? Answer with the standard term.', a: ['center of mass', 'cm', 'centre of mass'] },
  { section: 1, d: 1, t: 'sa', q: 'A uniform $2.0\\,\\mathrm{m}$ rod rests on a table. How far in meters from one end is its center of mass?', a: 1 },
  { section: 1, d: 2, t: 'mc', q: 'A $1.0\\,\\mathrm{kg}$ mass at $x = 0$ and a $3.0\\,\\mathrm{kg}$ mass at $x = 8.0\\,\\mathrm{m}$ have $x_{cm}$ equal to what?', o: ['4.0 m', '2.0 m', '6.0 m', '8.0 m'], a: 2 },
  { section: 1, d: 2, t: 'mc', q: 'An astronaut adrift in space throws a wrench. The center of mass of the astronaut-plus-wrench system:', o: ['Jerks toward the wrench', 'Continues with unchanged velocity', 'Stops dead', 'Spirals inward'], a: 1 },
  { section: 1, d: 2, t: 'mc', q: 'Where is the center of mass of a uniform rectangular plate?', o: ['At the intersection of the diagonals', 'At the midpoint of the long edge', 'Outside the plate', 'At one corner'], a: 0 },
  { section: 1, d: 2, t: 'mc', q: 'The center of mass of a uniform donut (torus) lies:', o: ['At the outer rim', 'Below the donut', 'In the dough of the ring', 'In the empty hole at the middle'], a: 3 },
  { section: 1, d: 2, t: 'sa', q: 'Masses $3.0\\,\\mathrm{kg}$ at $x = 2.0\\,\\mathrm{m}$ and $3.0\\,\\mathrm{kg}$ at $x = 8.0\\,\\mathrm{m}$ give $x_{cm}$ of what value in meters?', a: 5 },
  { section: 1, d: 2, t: 'sa', q: 'A $4.0\\,\\mathrm{kg}$ mass at $x = 0$ and a $12\\,\\mathrm{kg}$ mass at $x = 6.0\\,\\mathrm{m}$ have $x_{cm}$ at what $x$ in meters?', a: 4.5 },
  { section: 1, d: 2, t: 'sa', q: 'A $2.0\\,\\mathrm{kg}$ mass at $x = 0$ and a $4.0\\,\\mathrm{kg}$ mass at $x = 9.0\\,\\mathrm{m}$ give $x_{cm}$ of what value in meters?', a: 6 },
  { section: 1, d: 3, t: 'mc', q: 'A dumbbell has a heavy iron ball on one end and a light wooden ball on the other. Its center of mass lies:', o: ['Closer to the light ball', 'Outside the dumbbell', 'At the bar midpoint', 'Closer to the heavy ball'], a: 3 },
  { section: 1, d: 3, t: 'mc', q: 'Masses $m$ and $3m$ are separated by distance $L$. The center of mass is $L/4$ from which mass?', o: ['It depends on gravity', 'The mass $m$', 'The mass $3m$', 'Neither; it is central'], a: 2 },
  { section: 1, d: 3, t: 'mc', q: 'Extra mass is attached exactly at the center of mass of a body. The center of mass then:', o: ['Shifts toward the new mass', 'Stays exactly where it was', 'Shifts away from the new mass', 'Becomes undefined'], a: 1 },
  { section: 1, d: 3, t: 'mc', q: 'For a continuous body, the center of mass position is computed with:', o: ['The integral $(1/M)\\int \\vec{r}\\,dm$', 'The maximum-density point', 'Half the longest dimension', 'An average of the corner positions'], a: 0 },
  { section: 1, d: 3, t: 'sa', q: 'An $8.0\\,\\mathrm{kg}$ mass at $x = 0$ and a $2.0\\,\\mathrm{kg}$ mass at $x = 10\\,\\mathrm{m}$ give $x_{cm}$ of what value in meters?', a: 2 },
  { section: 1, d: 3, t: 'sa', q: 'Mass $m$ at $x = 0$ and mass $3m$ at $x = 8.0\\,\\mathrm{m}$ give $x_{cm}$ at what $x$ in meters?', a: 6 },
  { section: 1, d: 3, t: 'sa', q: 'Three $1.0\\,\\mathrm{kg}$ masses sit at $x = 0$, $3.0\\,\\mathrm{m}$ and $6.0\\,\\mathrm{m}$. What is $x_{cm}$ in meters?', a: 3 },
  { section: 1, d: 4, t: 'mc', q: 'The center of mass of the Earth-Moon system lies:', o: ['Inside the Earth', 'Midway between them', 'At the Sun', 'At the Moon center'], a: 0 },
  { section: 1, d: 4, t: 'mc', q: 'The two stars of a binary system orbit around their:', o: ['Midpoint always', 'Larger star surface', 'Brighter star center', 'Common center of mass'], a: 3 },
  { section: 1, d: 4, t: 'mc', q: 'The center of mass of a set of masses must always lie:', o: ['In empty space', 'At the heaviest mass', 'Within the smallest convex region containing them', 'At the origin'], a: 2 },
  { section: 1, d: 4, t: 'mc', q: 'Three equal masses at the corners of a triangle have their center of mass at the:', o: ['Longest side midpoint', 'Centroid of the triangle', 'Right-angle corner', 'Circumcenter always'], a: 1 },
  { section: 1, d: 4, t: 'sa', q: 'Earth is $81$ times the Moon mass and $384000\\,\\mathrm{km}$ away. How far in $\\mathrm{km}$ is their center of mass from Earth center?', a: 4683 },
  { section: 1, d: 4, t: 'sa', q: 'Two stars of mass $3M$ and $M$ are $4.0$ units apart. How far in units is their center of mass from the $3M$ star?', a: 1 },
  { section: 1, d: 5, t: 'mc', q: 'In the center-of-mass reference frame, the total momentum of an isolated system is:', o: ['Undefined', 'Maximum', 'Zero', 'Equal to $Mg$'], a: 2 },
  { section: 1, d: 5, t: 'mc', q: 'For a rocket plus its already-expelled exhaust with no external forces, the system center of mass moves:', o: ['With the rocket nose', 'Uniformly in a straight line', 'Backward with the exhaust', 'In a circle'], a: 1 },
  { section: 1, d: 5, t: 'mc', q: 'Weighing a truck front and rear axles separately lets you find:', o: ['The center of mass position between axles', 'The tire pressure', 'The paint mass', 'The engine power'], a: 0 },
  { section: 1, d: 5, t: 'mc', q: 'Locating the center of mass of a general 3D object requires how many coordinates?', o: ['Six', 'Nine', 'One', 'Three'], a: 3 },
  { section: 1, d: 5, t: 'sa', q: 'A truck scale reads $8000\\,\\mathrm{N}$ at the front axle and $12000\\,\\mathrm{N}$ at the rear axle, $5.0\\,\\mathrm{m}$ apart. How far in meters is the center of mass ahead of the rear axle?', a: 2 },
  { section: 1, d: 5, t: 'sa', q: 'Masses $2.0\\,\\mathrm{kg}$ at $x = 0$, $3.0\\,\\mathrm{kg}$ at $x = 4.0\\,\\mathrm{m}$ and $5.0\\,\\mathrm{kg}$ at $x = 10\\,\\mathrm{m}$ give $x_{cm}$ at what $x$ in meters?', a: 6.2 },
  { section: 2, d: 1, t: 'mc', q: 'Which formula gives the $x$-coordinate of the center of mass?', o: ['$x_{cm} = \\sum m_ix_i/\\sum m_i$', '$x_{cm} = \\sum x_i/n^2$', '$x_{cm} = M\\sum x_i$', '$x_{cm} = \\sum m_i/\\sum x_i$'], a: 0 },
  { section: 2, d: 1, t: 'mc', q: 'In the center-of-mass formula, the denominator $\\sum m_i$ represents the:', o: ['Number of masses', 'Average distance', 'Heaviest single mass', 'Total mass'], a: 3 },
  { section: 2, d: 1, t: 'mc', q: 'Two equal masses on a line have their center of mass at the:', o: ['Origin always', 'Heavier end', 'Midpoint between them', 'Lighter end'], a: 2 },
  { section: 2, d: 1, t: 'mc', q: 'Center-of-mass coordinates are measured in which SI unit?', o: ['Kilograms', 'Meters', 'Newtons', 'Seconds'], a: 1 },
  { section: 2, d: 1, t: 'sa', q: 'A $2.0\\,\\mathrm{kg}$ mass at $x = 0$ and a $2.0\\,\\mathrm{kg}$ mass at $x = 6.0\\,\\mathrm{m}$ give $x_{cm}$ of what value in meters?', a: 3 },
  { section: 2, d: 1, t: 'sa', q: 'A $1.0\\,\\mathrm{kg}$ mass at $x = 0$ and a $1.0\\,\\mathrm{kg}$ mass at $x = 10\\,\\mathrm{m}$ give $x_{cm}$ of what value in meters?', a: 5 },
  { section: 2, d: 1, t: 'sa', q: 'In center-of-mass formulas, what does the capital letter $M$ usually denote? Answer with two words.', a: ['total mass'] },
  { section: 2, d: 2, t: 'mc', q: 'A $4.0\\,\\mathrm{kg}$ mass at $x = 0$ and a $1.0\\,\\mathrm{kg}$ mass at $x = 5.0\\,\\mathrm{m}$ have $x_{cm}$ equal to what?', o: ['4.0 m', '1.0 m', '2.5 m', '5.0 m'], a: 1 },
  { section: 2, d: 2, t: 'mc', q: 'A $1.0\\,\\mathrm{kg}$ mass at $x = 0$ and a $2.0\\,\\mathrm{kg}$ mass at $x = 6.0\\,\\mathrm{m}$ have $x_{cm}$ equal to what?', o: ['4.0 m', '3.0 m', '6.0 m', '2.0 m'], a: 0 },
  { section: 2, d: 2, t: 'mc', q: 'A $3.0\\,\\mathrm{kg}$ mass at $x = 2.0\\,\\mathrm{m}$ and a $2.0\\,\\mathrm{kg}$ mass at $x = 7.0\\,\\mathrm{m}$ have $x_{cm}$ equal to what?', o: ['5.0 m', '7.0 m', '2.0 m', '4.0 m'], a: 3 },
  { section: 2, d: 2, t: 'mc', q: 'For two unequal masses, the center of mass always lies:', o: ['Outside the pair', 'At the midpoint', 'Closer to the heavier mass', 'Closer to the lighter mass'], a: 2 },
  { section: 2, d: 2, t: 'sa', q: 'Masses $2.0\\,\\mathrm{kg}$ at $x = 3.0\\,\\mathrm{m}$ and $8.0\\,\\mathrm{kg}$ at $x = 8.0\\,\\mathrm{m}$ give $x_{cm}$ of what value in meters?', a: 7 },
  { section: 2, d: 2, t: 'sa', q: 'A $7.0\\,\\mathrm{kg}$ mass at $x = 0$ and a $3.0\\,\\mathrm{kg}$ mass at $x = 10\\,\\mathrm{m}$ give $x_{cm}$ of what value in meters?', a: 3 },
  { section: 2, d: 2, t: 'sa', q: 'Masses $4.0\\,\\mathrm{kg}$ at $x = 2.0\\,\\mathrm{m}$ and $6.0\\,\\mathrm{kg}$ at $x = 7.0\\,\\mathrm{m}$ give $x_{cm}$ of what value in meters?', a: 5 },
  { section: 2, d: 3, t: 'mc', q: 'Three $2.0\\,\\mathrm{kg}$ masses sit at $x = 0$, $4.0\\,\\mathrm{m}$ and $8.0\\,\\mathrm{m}$. What is $x_{cm}$?', o: ['8.0 m', '2.0 m', '4.0 m', '6.0 m'], a: 2 },
  { section: 2, d: 3, t: 'mc', q: 'Masses $1.0\\,\\mathrm{kg}$ at $x = 0$, $2.0\\,\\mathrm{kg}$ at $x = 3.0\\,\\mathrm{m}$ and $3.0\\,\\mathrm{kg}$ at $x = 6.0\\,\\mathrm{m}$ give $x_{cm}$ equal to what?', o: ['3.0 m', '4.0 m', '4.5 m', '6.0 m'], a: 1 },
  { section: 2, d: 3, t: 'mc', q: 'Equal masses $m$ sit at $(0,0)$ and $(a, 0)$. Their center of mass is at:', o: ['$(a/2, 0)$', '$(0, a/2)$', '$(a, a)$', '$(a, 0)$'], a: 0 },
  { section: 2, d: 3, t: 'mc', q: 'The $y$-coordinate of the center of mass is computed by:', o: ['Dividing $x_{cm}$ by two', 'Measuring the tallest mass', 'Averaging the $x$ values', 'The same weighted formula using $y_i$'], a: 3 },
  { section: 2, d: 3, t: 'sa', q: 'Masses $2.0\\,\\mathrm{kg}$ at $(0, 0)$ and $2.0\\,\\mathrm{kg}$ at $(6.0, 2.0)\\,\\mathrm{m}$ give $y_{cm}$ of what value in meters?', a: 1 },
  { section: 2, d: 3, t: 'sa', q: 'Masses $1.0\\,\\mathrm{kg}$ at $(0, 0)$ and $3.0\\,\\mathrm{kg}$ at $(4.0, 4.0)\\,\\mathrm{m}$ give $x_{cm}$ of what value in meters?', a: 3 },
  { section: 2, d: 3, t: 'sa', q: 'Masses $4.0\\,\\mathrm{kg}$ at $x = 0$, $1.0\\,\\mathrm{kg}$ at $x = 10\\,\\mathrm{m}$ and $5.0\\,\\mathrm{kg}$ at $x = 2.0\\,\\mathrm{m}$ give $x_{cm}$ of what value in meters?', a: 2 },
  { section: 2, d: 4, t: 'mc', q: 'The center of mass of a uniform semicircular wire of radius $R$ lies at what distance from its center?', o: ['$R/\\pi$', '$4R/3\\pi$', '$R/2$', '$2R/\\pi$'], a: 3 },
  { section: 2, d: 4, t: 'mc', q: 'The center of mass of a uniform solid hemisphere of radius $R$ is at what height above its flat face?', o: ['$2R/\\pi$', '$R/2$', '$3R/8$', '$R/4$'], a: 2 },
  { section: 2, d: 4, t: 'mc', q: 'The center of mass of a uniform triangular plate is located:', o: ['At the longest side', 'One third of the height above the base', 'At the apex', 'Halfway up the median only for equilateral'], a: 1 },
  { section: 2, d: 4, t: 'mc', q: 'The center of mass of a uniform solid cone of height $h$ is at what height above its base?', o: ['$h/4$', '$h/3$', '$3h/4$', '$h/2$'], a: 0 },
  { section: 2, d: 4, t: 'sa', q: 'A uniform solid hemisphere of radius $0.80\\,\\mathrm{m}$ rests flat-face down. How high in meters is its center of mass above the table?', a: 0.3 },
  { section: 2, d: 4, t: 'sa', q: 'A uniform triangle of height $0.90\\,\\mathrm{m}$ stands on its base. How high in meters is its center of mass above the base?', a: 0.3 },
  { section: 2, d: 5, t: 'mc', q: 'For a body with continuously varying density, the discrete sum becomes:', o: ['A product of densities', 'An integral over mass elements', 'A single guess', 'A surface average'], a: 1 },
  { section: 2, d: 5, t: 'mc', q: 'Pappus centroid theorem relates the volume swept by a rotating plane region to:', o: ['Its perimeter squared', 'Its weight only', 'Its color', 'Its area times the centroid travel distance'], a: 3 },
  { section: 2, d: 5, t: 'mc', q: 'A rod is denser toward one end. Compared with the midpoint, its center of mass shifts:', o: ['Nowhere; it stays central', 'Outside the rod', 'Toward the lighter end', 'Toward the denser end'], a: 3 },
  { section: 2, d: 5, t: 'mc', q: 'A rod from $x = 0$ to $L$ has density $\\lambda = kx$. Its center of mass from $x = 0$ is at:', o: ['$3L/4$', '$L/2$', '$2L/3$', '$L/3$'], a: 2 },
  { section: 2, d: 5, t: 'sa', q: 'A $3.0\\,\\mathrm{m}$ rod from $x = 0$ has density $\\lambda = kx$. How far in meters from $x = 0$ is its center of mass?', a: 2 },
  { section: 2, d: 5, t: 'sa', q: 'A $2.0\\,\\mathrm{m}$ rod from $x = 0$ has density $\\lambda = kx^2$. How far in meters from $x = 0$ is its center of mass?', a: 1.5 },
  { section: 3, d: 1, t: 'mc', q: 'The composite-body method handles a complex shape by:', o: ['Melting it into a sphere', 'Spinning it fast', 'Weighing it in water', 'Splitting it into simple parts with known centers'], a: 3 },
  { section: 3, d: 1, t: 'mc', q: 'A T-shaped plate is best analyzed as a composite of:', o: ['Four spheres', 'Two triangles', 'Two rectangles', 'A circle and a rod'], a: 2 },
  { section: 3, d: 1, t: 'mc', q: 'In the composite formula, each part contributes a term of the form:', o: ['$m_i + x_i$', '$m_ix_i$', '$m_i/x_i$', '$x_i^2$'], a: 1 },
  { section: 3, d: 1, t: 'mc', q: 'The total mass of a composite body with parts and one cut-out hole equals:', o: ['The parts sum minus the hole mass', 'The parts product', 'Zero always', 'The largest part only'], a: 0 },
  { section: 3, d: 1, t: 'sa', q: 'Two parts of $2.0\\,\\mathrm{kg}$ at $(0, 0)$ and $2.0\\,\\mathrm{kg}$ at $(6.0, 0)\\,\\mathrm{m}$ give composite $x_{cm}$ of what value in meters?', a: 3 },
  { section: 3, d: 1, t: 'sa', q: 'Two identical unit squares are stacked to make a $1\\times 2$ rectangle standing on a table. How high in meters is the composite center of mass?', a: 1 },
  { section: 3, d: 1, t: 'sa', q: 'What single word names the method of splitting complex shapes into simple parts to find the center of mass?', a: ['composite'] },
  { section: 3, d: 2, t: 'mc', q: 'Two parts of masses $4.0\\,\\mathrm{kg}$ at $x = 0$ and $2.0\\,\\mathrm{kg}$ at $x = 9.0\\,\\mathrm{m}$ give $x_{cm}$ at what?', o: ['3.0 m', '4.5 m', '6.0 m', '9.0 m'], a: 0 },
  { section: 3, d: 2, t: 'mc', q: 'A uniform plate with a circular hole is handled by treating the hole as:', o: ['A massless decoration', 'A separate planet', 'Extra mass added twice', 'A negative mass subtracted'], a: 3 },
  { section: 3, d: 2, t: 'mc', q: 'The center of mass of any left-right symmetric composite must lie:', o: ['Outside the body', 'At the left edge', 'On the symmetry axis', 'At the right edge'], a: 2 },
  { section: 3, d: 2, t: 'mc', q: 'Two identical squares side by side have their composite center at:', o: ['The outer corner', 'The midpoint of the shared edge', 'Either far corner', 'Above the pair'], a: 1 },
  { section: 3, d: 2, t: 'sa', q: 'Part A ($6.0\\,\\mathrm{kg}$) has center at $1.0\\,\\mathrm{m}$ and part B ($2.0\\,\\mathrm{kg}$) at $5.0\\,\\mathrm{m}$. What is the composite $x_{cm}$ in meters?', a: 2 },
  { section: 3, d: 2, t: 'sa', q: 'A $10\\,\\mathrm{kg}$ disk centered at $0$ has a $2.0\\,\\mathrm{kg}$ hole piece centered at $0.50\\,\\mathrm{m}$. By how many meters does the center shift from $0$?', a: 0.125 },
  { section: 3, d: 2, t: 'sa', q: 'An L-shape is made of two $2.0\\,\\mathrm{kg}$ unit squares centered at $(0.5, 0.5)$ and $(1.5, 0.5)\\,\\mathrm{m}$. What is the composite $x_{cm}$ in meters?', a: 1 },
  { section: 3, d: 3, t: 'mc', q: 'A flat washer (disk with a centered hole) has its center of mass at:', o: ['The hole edge', 'The disk center', 'The outer rim', 'Outside the washer'], a: 1 },
  { section: 3, d: 3, t: 'mc', q: 'Plate A ($4.0\\,\\mathrm{kg}$) is centered at $(2.0, 1.0)\\,\\mathrm{m}$ and plate B ($4.0\\,\\mathrm{kg}$) at $(6.0, 3.0)\\,\\mathrm{m}$. The composite center is at:', o: ['(4.0, 2.0) m', '(8.0, 4.0) m', '(3.0, 2.0) m', '(4.0, 1.0) m'], a: 0 },
  { section: 3, d: 3, t: 'mc', q: 'Cutting a hole near the edge of a uniform plate shifts its center of mass:', o: ['Nowhere at all', 'To the hole center', 'Toward the hole', 'Away from the hole'], a: 3 },
  { section: 3, d: 3, t: 'mc', q: 'Three identical thin rods form a triangular frame. The frame center of mass is at the triangle:', o: ['Outside', 'Longest side', 'Centroid', 'Apex corner'], a: 2 },
  { section: 3, d: 3, t: 'sa', q: 'Parts of $3.0\\,\\mathrm{kg}$ at $(0, 0)$, $3.0\\,\\mathrm{kg}$ at $(4.0, 0)$ and $3.0\\,\\mathrm{kg}$ at $(0, 3.0)\\,\\mathrm{m}$ give composite $x_{cm}$ of what value in meters?', a: 1.33 },
  { section: 3, d: 3, t: 'sa', q: 'Parts of $3.0\\,\\mathrm{kg}$ at $(0, 0)$, $3.0\\,\\mathrm{kg}$ at $(4.0, 0)$ and $3.0\\,\\mathrm{kg}$ at $(0, 3.0)\\,\\mathrm{m}$ give composite $y_{cm}$ of what value in meters?', a: 1 },
  { section: 3, d: 3, t: 'sa', q: 'An $8.0\\,\\mathrm{kg}$ plate centered at $(0, 0)$ carries a $2.0\\,\\mathrm{kg}$ bolt at $(2.0, 0)\\,\\mathrm{m}$. What is the composite $x_{cm}$ in meters?', a: 0.4 },
  { section: 3, d: 4, t: 'mc', q: 'The composite formula with a cut-out hole uses which total mass in the denominator?', o: ['The product of masses', 'The uncut mass', 'Uncut mass minus hole mass', 'The hole mass only'], a: 2 },
  { section: 3, d: 4, t: 'mc', q: 'For a uniform plate, a hole is treated as a negative area because mass is proportional to:', o: ['Thickness only', 'Area', 'Color', 'Temperature'], a: 1 },
  { section: 3, d: 4, t: 'mc', q: 'A square picture frame (uniform border, empty middle) has its center of mass at:', o: ['The frame center', 'The bottom rail', 'Outside the frame', 'One corner'], a: 0 },
  { section: 3, d: 4, t: 'mc', q: 'A cylinder with a hemisphere stacked on top has its composite center:', o: ['Above the top', 'Below the base', 'At the base', 'Between the two part-centers'], a: 3 },
  { section: 3, d: 4, t: 'sa', q: 'A $12\\,\\mathrm{kg}$ plate centered at $0$ is joined to a $4.0\\,\\mathrm{kg}$ block centered at $6.0\\,\\mathrm{m}$. What is the composite $x_{cm}$ in meters?', a: 1.5 },
  { section: 3, d: 4, t: 'sa', q: 'A uniform disk of radius $0.60\\,\\mathrm{m}$ has a hole of radius $0.30\\,\\mathrm{m}$ punched with center $0.30\\,\\mathrm{m}$ from the disk center. By how many meters does the center shift?', a: 0.1 },
  { section: 3, d: 5, t: 'mc', q: 'Finding the center of a 3D composite (blocks, cylinders) requires weighting by:', o: ['Volume times density (mass)', 'Height only', 'Color bands', 'Surface area'], a: 0 },
  { section: 3, d: 5, t: 'mc', q: 'A loaded truck is analyzed as a composite of chassis plus cargo using:', o: ['The tire positions only', 'The fuel gauge', 'Only the cargo mass', 'Each part mass and center'], a: 3 },
  { section: 3, d: 5, t: 'mc', q: 'The subtraction trick still works when the hole is filled with a different material if you:', o: ['Move the origin', 'Ignore the filler', 'Use the density difference for that region', 'Double the hole mass'], a: 2 },
  { section: 3, d: 5, t: 'mc', q: 'The best first step for an odd-shaped plate is to:', o: ['Guess the middle', 'Exploit symmetry, then split into rectangles and circles', 'Drill a hole', 'Paint a grid'], a: 1 },
  { section: 3, d: 5, t: 'sa', q: 'A $20\\,\\mathrm{kg}$ cylinder centered at $1.0\\,\\mathrm{m}$ carries a $30\\,\\mathrm{kg}$ load centered at $4.0\\,\\mathrm{m}$. What is the composite $x_{cm}$ in meters?', a: 2.8 },
  { section: 3, d: 5, t: 'sa', q: 'A $10\\,\\mathrm{kg}$ crate $1.0\\,\\mathrm{m}$ left of a pivot balances an unknown crate $2.0\\,\\mathrm{m}$ right of it. What is the unknown mass in $\\mathrm{kg}$?', a: 5 },
  { section: 4, d: 1, t: 'mc', q: 'Internal forces (muscles, springs, explosions) can change the motion of a system center of mass by what amount?', o: ['Only in space', 'A large amount', 'Not at all', 'Only at high speed'], a: 2 },
  { section: 4, d: 1, t: 'mc', q: 'A bomb at rest on frictionless ice explodes into fragments. Its center of mass immediately after:', o: ['Flies with the largest piece', 'Remains at rest', 'Jumps upward', 'Spins rapidly'], a: 1 },
  { section: 4, d: 1, t: 'mc', q: 'Two astronauts drifting together push apart. Their common center of mass:', o: ['Continues drifting as before', 'Follows the heavier one', 'Accelerates', 'Stops'], a: 0 },
  { section: 4, d: 1, t: 'mc', q: 'A gymnast somersaulting through the air has a center of mass that follows:', o: ['A straight horizontal line', 'A zigzag', 'A circle', 'A parabola'], a: 3 },
  { section: 4, d: 1, t: 'sa', q: 'A $3.0\\,\\mathrm{kg}$ cart at $4.0\\,\\mathrm{m/s}$ hits a stationary $1.0\\,\\mathrm{kg}$ cart and they stick. What is the final speed in $\\mathrm{m/s}$?', a: 3 },
  { section: 4, d: 1, t: 'sa', q: 'A $40\\,\\mathrm{kg}$ skater at $5.0\\,\\mathrm{m/s}$ grabs a stationary $10\\,\\mathrm{kg}$ skater. What is their joint speed in $\\mathrm{m/s}$?', a: 4 },
  { section: 4, d: 1, t: 'sa', q: 'Total momentum of a system equals total mass times the velocity of what? Answer with the standard term.', a: ['center of mass', 'cm', 'centre of mass'] },
  { section: 4, d: 2, t: 'mc', q: 'The velocity of the center of mass is computed as:', o: ['$Mg$', '$\\sum m_i/\\sum v_i$', '$\\sum v_i/n^2$', '$\\sum m_iv_i/\\sum m_i$'], a: 3 },
  { section: 4, d: 2, t: 'mc', q: 'With gravity as the only external force, the center of mass accelerates at:', o: ['$g$ sideways', 'Zero', '$g$ downward', '$2g$ upward'], a: 2 },
  { section: 4, d: 2, t: 'mc', q: 'Sand leaks from a moving cart with no external horizontal force. The cart-plus-spilled-sand center of mass:', o: ['Slows down', 'Keeps moving uniformly', 'Speeds up', 'Stops at once'], a: 1 },
  { section: 4, d: 2, t: 'mc', q: 'A rifle fires a bullet. Just after the shot, the rifle-plus-bullet center of mass:', o: ['Continues as before the shot', 'Flies with the bullet', 'Drops to the ground', 'Recoils with the rifle'], a: 0 },
  { section: 4, d: 2, t: 'sa', q: 'A $2.0\\,\\mathrm{kg}$ cart at $4.0\\,\\mathrm{m/s}$ sticks to a stationary $2.0\\,\\mathrm{kg}$ cart. What is the final speed in $\\mathrm{m/s}$?', a: 2 },
  { section: 4, d: 2, t: 'sa', q: 'A $1.0\\,\\mathrm{kg}$ cart at $6.0\\,\\mathrm{m/s}$ sticks to a $3.0\\,\\mathrm{kg}$ cart at $2.0\\,\\mathrm{m/s}$ (same direction). What is the final speed in $\\mathrm{m/s}$?', a: 3 },
  { section: 4, d: 2, t: 'sa', q: 'A $10\\,\\mathrm{kg}$ dog runs $3.0\\,\\mathrm{m/s}$ left on a free $20\\,\\mathrm{kg}$ boat. What speed in $\\mathrm{m/s}$ does the boat gain to the right?', a: 1.5 },
  { section: 4, d: 3, t: 'mc', q: 'An exploding shell fragments land scattered, but their center of mass at landing lies:', o: ['Where the shell would have landed', 'At the launch point', 'At a random spot', 'At the largest fragment'], a: 0 },
  { section: 4, d: 3, t: 'mc', q: 'A person walks forward on a free boat. The boat moves:', o: ['Upward', 'Not at all', 'Forward too', 'Backward'], a: 3 },
  { section: 4, d: 3, t: 'mc', q: 'The acceleration of the center of mass obeys which law?', o: ['$a_{cm} = v_{cm}^2/r$', '$M a_{cm} = F_{internal}$', '$M a_{cm} = F_{external}$', '$a_{cm} = 0$ always'], a: 2 },
  { section: 4, d: 3, t: 'mc', q: 'Two masses joined by a spring oscillate back and forth. Their center of mass:', o: ['Oscillates too', 'Moves uniformly', 'Stays at the spring end', 'Vanishes'], a: 1 },
  { section: 4, d: 3, t: 'sa', q: 'A $60\\,\\mathrm{kg}$ person walks $3.0\\,\\mathrm{m}$ forward on a free $120\\,\\mathrm{kg}$ boat. How far in meters does the boat move backward?', a: 1.5 },
  { section: 4, d: 3, t: 'sa', q: 'A $4.0\\,\\mathrm{kg}$ cart at $5.0\\,\\mathrm{m/s}$ sticks to a $2.0\\,\\mathrm{kg}$ cart at $1.0\\,\\mathrm{m/s}$ head-on. What is the final speed in $\\mathrm{m/s}$?', a: 3 },
  { section: 4, d: 3, t: 'sa', q: 'A shell at rest explodes: a $2.0\\,\\mathrm{kg}$ piece flies east at $6.0\\,\\mathrm{m/s}$. What speed in $\\mathrm{m/s}$ does the $1.0\\,\\mathrm{kg}$ piece gain westward?', a: 12 },
  { section: 4, d: 4, t: 'mc', q: 'The rocket equation follows from applying momentum conservation to:', o: ['The rocket shell alone', 'The rocket plus expelled exhaust', 'The exhaust alone', 'The launch pad'], a: 1 },
  { section: 4, d: 4, t: 'mc', q: 'In the center-of-mass frame of a colliding pair, the total momentum is:', o: ['Zero', 'Equal to $mv$', 'Infinite', 'Doubled'], a: 0 },
  { section: 4, d: 4, t: 'mc', q: 'During an elastic collision of two carts, their common center of mass:', o: ['Reverses at impact', 'Jumps sideways', 'Stops at impact', 'Moves uniformly through'], a: 3 },
  { section: 4, d: 4, t: 'mc', q: 'Compressed-spring internal forces between two masses cannot shift their center of mass because:', o: ['Energy is lost', 'Springs are weak', 'They are equal, opposite and internal', 'Mass is conserved instead'], a: 2 },
  { section: 4, d: 4, t: 'sa', q: 'A $95\\,\\mathrm{kg}$ astronaut at rest throws a $5.0\\,\\mathrm{kg}$ tool at $20\\,\\mathrm{m/s}$. What recoil speed in $\\mathrm{m/s}$ does the astronaut gain?', a: 1.05 },
  { section: 4, d: 4, t: 'sa', q: 'A $70\\,\\mathrm{kg}$ skater at rest throws a $3.0\\,\\mathrm{kg}$ ball at $10\\,\\mathrm{m/s}$. What recoil speed in $\\mathrm{m/s}$ does the skater gain?', a: 0.43 },
  { section: 4, d: 5, t: 'mc', q: 'In a collision, kinetic energy splits into center-of-mass energy plus:', o: ['Heat only', 'Sound only', 'Potential energy only', 'Internal (relative-motion) energy'], a: 3 },
  { section: 4, d: 5, t: 'mc', q: 'A ballistic pendulum works in two stages: first momentum conservation, then:', o: ['Friction heating', 'Charge conservation', 'Energy conservation as the mass swings up', 'Angular momentum loss'], a: 2 },
  { section: 4, d: 5, t: 'mc', q: 'An exploding projectile center of mass achieves what range compared with an unexploded shell?', o: ['Half the range', 'The same normal range', 'Double the range', 'Zero range'], a: 1 },
  { section: 4, d: 5, t: 'mc', q: 'A jet ski plus the water it scoops and ejects form a system whose center of mass moves:', o: ['Uniformly, absent external forces', 'Backward always', 'In circles', 'With the ski nose'], a: 0 },
  { section: 4, d: 5, t: 'sa', q: 'A $0.010\\,\\mathrm{kg}$ bullet at $400\\,\\mathrm{m/s}$ sticks in a $1.0\\,\\mathrm{kg}$ block. What is the block speed in $\\mathrm{m/s}$ just after impact?', a: 3.96 },
  { section: 4, d: 5, t: 'sa', q: 'That block-plus-bullet swings upward from $3.96\\,\\mathrm{m/s}$. How high in meters does it rise? (Use $g = 9.8$.)', a: 0.8 },
  { section: 5, d: 1, t: 'mc', q: 'An object standing on a surface is stable against tipping while:', o: ['Its center is over the edge', 'Its weight line falls inside its base', 'It is tall and narrow', 'Its paint is dry'], a: 1 },
  { section: 5, d: 1, t: 'mc', q: 'The base of support of an object is best described as:', o: ['The area enclosed by its ground contacts', 'Its total weight', 'The ceiling above it', 'Its shadow at noon'], a: 0 },
  { section: 5, d: 1, t: 'mc', q: 'Widening the base of support of an object makes it:', o: ['Heavier', 'Faster', 'Less stable', 'More stable'], a: 3 },
  { section: 5, d: 1, t: 'mc', q: 'Lowering the center of mass of an object makes it:', o: ['Taller', 'Less stable', 'More stable', 'Lighter'], a: 2 },
  { section: 5, d: 1, t: 'sa', q: 'The weight line must fall inside the base for an object to stand. What one-word property does this guarantee?', a: ['stability', 'stable'] },
  { section: 5, d: 1, t: 'sa', q: 'A box $2.0\\,\\mathrm{m}$ wide stands centered. Within what distance in meters of the middle must its center stay to avoid tipping?', a: 1 },
  { section: 5, d: 2, t: 'mc', q: 'Racing cars are built low and wide mainly to gain:', o: ['Better radio reception', 'Louder exhaust', 'Top speed', 'Stability against rollover'], a: 3 },
  { section: 5, d: 2, t: 'mc', q: 'A tightrope walker carries a long drooping pole mainly to:', o: ['Signal the crowd', 'Look traditional', 'Lower the center of mass and add steadying inertia', 'Increase weight'], a: 2 },
  { section: 5, d: 2, t: 'mc', q: 'A standing person swaying gently keeps balance while the center of mass stays over the:', o: ['Head', 'Feet', 'Hands', 'Knees'], a: 1 },
  { section: 5, d: 2, t: 'mc', q: 'A four-legged table is harder to tip than a three-legged stool of the same size because its base is:', o: ['Larger', 'Rounder', 'Higher', 'Smaller'], a: 0 },
  { section: 5, d: 2, t: 'sa', q: 'A box $1.2\\,\\mathrm{m}$ wide stands centered. What is the maximum sideways shift in meters of its center before it tips?', a: 0.6 },
  { section: 5, d: 2, t: 'sa', q: 'A person stands with feet spanning $0.50\\,\\mathrm{m}$. Within what distance in meters of center must the body center stay?', a: 0.25 },
  { section: 5, d: 3, t: 'mc', q: 'A ball resting at the bottom of a valley is in which kind of equilibrium?', o: ['Unstable', 'Stable', 'Neutral', 'None'], a: 1 },
  { section: 5, d: 3, t: 'mc', q: 'A broom balanced vertically on a fingertip is in which kind of equilibrium?', o: ['Unstable', 'Neutral', 'Thermal', 'Stable'], a: 0 },
  { section: 5, d: 3, t: 'mc', q: 'A ball on a flat level table is in which kind of equilibrium?', o: ['Neutral', 'Rotational', 'Stable', 'Unstable'], a: 0 },
  { section: 5, d: 3, t: 'mc', q: 'A tall SUV is more rollover-prone than a low sedan mainly because of its:', o: ['Bigger engine', 'Wider tires', 'Higher center of mass', 'Heavier doors'], a: 2 },
  { section: 5, d: 3, t: 'sa', q: 'A block $0.40\\,\\mathrm{m}$ wide has its center $0.60\\,\\mathrm{m}$ high. Past what tilt angle in degrees does it topple?', a: 18.4 },
  { section: 5, d: 3, t: 'sa', q: 'A block $0.40\\,\\mathrm{m}$ wide has its center $1.0\\,\\mathrm{m}$ high. Past what tilt angle in degrees does it topple?', a: 11.3 },
  { section: 5, d: 4, t: 'mc', q: 'Forklifts carry loads low and tilted slightly back in order to:', o: ['See better', 'Go faster', 'Save fuel', 'Keep the combined center inside the wheelbase'], a: 3 },
  { section: 5, d: 4, t: 'mc', q: 'Crane outriggers are extended sideways before lifting because they:', o: ['Cool the engine', 'Lift the crane up', 'Widen the base of support', 'Shorten the boom'], a: 2 },
  { section: 5, d: 4, t: 'mc', q: 'A ship stays upright while its metacenter remains:', o: ['Below the center of mass', 'Above the center of mass', 'Underwater', 'At the bow'], a: 1 },
  { section: 5, d: 4, t: 'mc', q: 'A weeble toy always rights itself because its center of mass is:', o: ['Very low, below the tilt pivot', 'Exactly central', 'Moving around', 'At the top'], a: 0 },
  { section: 5, d: 4, t: 'sa', q: 'A cabinet $1.2\\,\\mathrm{m}$ wide has its center $0.90\\,\\mathrm{m}$ high. Past what tilt angle in degrees does it topple?', a: 33.7 },
  { section: 5, d: 4, t: 'sa', q: 'A cone with base radius $0.30\\,\\mathrm{m}$ has its center $0.40\\,\\mathrm{m}$ high. Past what tilt angle in degrees does it topple?', a: 36.9 },
  { section: 5, d: 4, t: 'sa', q: 'What one-word point above the center of mass keeps a ship stable when heeled?', a: ['metacenter', 'metacentre'] },
  { section: 5, d: 5, t: 'mc', q: 'An aircraft loaded nose-heavy (center ahead of limits) needs constant up-elevator trim and is:', o: ['Stably nose-down, hard to flare', 'Unable to take off', 'Faster in cruise', 'Unstable in pitch'], a: 0 },
  { section: 5, d: 5, t: 'mc', q: 'Double-decker bus rollover approval tests measure:', o: ['Top speed', 'Brake distance', 'Engine torque', 'The tilt-table topple angle'], a: 3 },
  { section: 5, d: 5, t: 'mc', q: 'Dynamic stability analysis adds which effects beyond static tipping?', o: ['Seat comfort', 'Paint and rust', 'Inertia and gyroscopic effects', 'Tire color'], a: 2 },
  { section: 5, d: 5, t: 'sa', q: 'A bus with $2.0\\,\\mathrm{m}$ track width has its center $1.1\\,\\mathrm{m}$ high. Past what sideways tilt in degrees does it tip?', a: 42.3 },
  { section: 5, d: 5, t: 'sa', q: 'A van $1.8\\,\\mathrm{m}$ wide tips on a tilt table at $35^{\\circ}$. How high in meters is its center of mass?', a: 1.29 },
  { section: 5, d: 5, t: 'sa', q: 'A wardrobe $0.60\\,\\mathrm{m}$ wide has its center $1.2\\,\\mathrm{m}$ high. Past what tilt angle in degrees does it topple?', a: 14 },
  { section: 5, d: 5, t: 'sa', q: 'A race car with $1.8\\,\\mathrm{m}$ track has its center $0.50\\,\\mathrm{m}$ high. What lateral acceleration in $g$ lifts the inside wheels?', a: 1.8 },
  { section: 6, d: 1, t: 'mc', q: 'A box tips over its bottom edge exactly when its weight line passes:', o: ['Its center', 'Outside the supporting edge', 'The ceiling', 'Its top face'], a: 1 },
  { section: 6, d: 1, t: 'mc', q: 'A pushed crate slides rather than tips when friction is low and the push is applied:', o: ['Low, near the base', 'At the center of the top', 'Upward', 'Near the top'], a: 0 },
  { section: 6, d: 1, t: 'mc', q: 'As a box begins to tip, the pivot (contact point) is:', o: ['The top corner', 'The pushing hand', 'The box center', 'The bottom edge it rotates over'], a: 3 },
  { section: 6, d: 1, t: 'mc', q: 'Pushing a tall object higher up makes tipping:', o: ['Quieter', 'Less likely', 'More likely', 'Impossible'], a: 2 },
  { section: 6, d: 1, t: 'sa', q: 'A uniform $6.0\\,\\mathrm{m}$ plank overhangs a table. What is the maximum safe overhang in meters?', a: 3 },
  { section: 6, d: 1, t: 'sa', q: 'A uniform $3.0\\,\\mathrm{m}$ beam overhangs a dock. What is the maximum safe overhang in meters?', a: 1.5 },
  { section: 6, d: 2, t: 'mc', q: 'Which filing cabinet resists tipping better?', o: ['An empty one', 'One on wheels', 'One with the top drawer full', 'One with the bottom drawer full'], a: 3 },
  { section: 6, d: 2, t: 'mc', q: 'A box of width $b$ and center height $h$ tips rather than slides when the friction coefficient exceeds:', o: ['$bh$', '$h/b$', '$b/2h$', '$2h/b$'], a: 2 },
  { section: 6, d: 2, t: 'mc', q: 'To topple a box, work must be done to raise its center over the pivot edge, storing:', o: ['Kinetic energy', 'Gravitational potential energy', 'Elastic energy', 'Heat'], a: 1 },
  { section: 6, d: 2, t: 'mc', q: 'Pushing at the top of a refrigerator to slide it risks tipping because the push creates:', o: ['A large torque about the base edge', 'Static electricity', 'A vacuum', 'Extra weight'], a: 0 },
  { section: 6, d: 2, t: 'sa', q: 'A box $1.0\\,\\mathrm{m}$ wide has its center $2.0\\,\\mathrm{m}$ high. Above what friction coefficient does it tip before sliding?', a: 0.25 },
  { section: 6, d: 2, t: 'sa', q: 'A box $0.60\\,\\mathrm{m}$ wide has its center $1.5\\,\\mathrm{m}$ high. Above what friction coefficient does it tip before sliding?', a: 0.2 },
  { section: 6, d: 3, t: 'mc', q: 'A stack of blocks stands only if each block center lies over:', o: ['The floor center', 'The block below it', 'The ceiling', 'The tallest block'], a: 1 },
  { section: 6, d: 3, t: 'mc', q: 'The Leaning Tower of Pisa still stands because its center of mass remains over:', o: ['Its base', 'The river', 'The top floor', 'Italy'], a: 0 },
  { section: 6, d: 3, t: 'mc', q: 'A toppling domino falls once its center passes beyond:', o: ['The next domino', 'The table leg', 'Its top face', 'Its supporting edge'], a: 3 },
  { section: 6, d: 3, t: 'mc', q: 'A rocking chair is stable because tilting it raises its center of mass, giving a:', o: ['Faster rock', 'Forward push', 'Restoring torque', 'Louder creak'], a: 2 },
  { section: 6, d: 3, t: 'sa', q: 'Two identical $1.0\\,\\mathrm{m}$-wide boxes are stacked with the top one offset sideways. What is the maximum safe offset in meters?', a: 0.5 },
  { section: 6, d: 3, t: 'sa', q: 'A single $0.30\\,\\mathrm{m}$ book overhangs a table edge. What is the maximum safe overhang in meters?', a: 0.15 },
  { section: 6, d: 4, t: 'mc', q: 'A block of width $b$ and center height $h$ on a tilting incline topples when:', o: ['$\\sin\\theta = bh$', '$\\theta = 90^{\\circ}$', '$\\tan\\theta = h/b$', '$\\tan\\theta = b/2h$'], a: 3 },
  { section: 6, d: 4, t: 'mc', q: 'Bus tilt-table tests tip the whole vehicle sideways to find:', o: ['Seat strength', 'Engine power', 'The rollover threshold angle', 'Tire grip'], a: 2 },
  { section: 6, d: 4, t: 'mc', q: 'A wider wheelbase on a tractor mainly resists:', o: ['Engine stall', 'Sideways rollover', 'Punctures', 'Rust'], a: 1 },
  { section: 6, d: 4, t: 'mc', q: 'Driving a tractor across a steep slope is dangerous; the safer route is:', o: ['Straight up or down the fall line', 'Sideways with speed', 'In reverse always', 'Fast zigzags'], a: 0 },
  { section: 6, d: 4, t: 'sa', q: 'A crate $1.2\\,\\mathrm{m}$ wide with center $1.0\\,\\mathrm{m}$ high sits on a tilting platform. At what tilt in degrees does it topple?', a: 31 },
  { section: 6, d: 4, t: 'sa', q: 'A crate $0.80\\,\\mathrm{m}$ wide with center $2.0\\,\\mathrm{m}$ high sits on a tilting platform. At what tilt in degrees does it topple?', a: 11.3 },
  { section: 6, d: 4, t: 'sa', q: 'A block would slide at $20^{\\circ}$ but topple at $15^{\\circ}$ on an incline. Which happens first as the slope steepens? Answer with one word.', a: ['tips', 'tipping', 'tip', 'topples', 'topple'] },
  { section: 6, d: 5, t: 'mc', q: 'A forklift turning a corner too fast tips sideways because of:', o: ['Centrifugal effect on the raised center of mass', 'Wind', 'Brake heat', 'Engine torque'], a: 0 },
  { section: 6, d: 5, t: 'mc', q: 'Banked (tilted) road curves reduce rollover risk by:', o: ['Removing friction', 'Widening the road', 'Raising the speed limit', 'Aiming the normal force nearer the center of mass'], a: 3 },
  { section: 6, d: 5, t: 'mc', q: 'A forklift load moment rating (capacity times distance) protects against:', o: ['Noise', 'Engine wear', 'Forward tip-over', 'Tire wear'], a: 2 },
  { section: 6, d: 5, t: 'sa', q: 'A forklift rated $2000\\,\\mathrm{kg}$ at $0.50\\,\\mathrm{m}$ load center lifts a load at $1.0\\,\\mathrm{m}$. What is the reduced capacity in $\\mathrm{kg}$?', a: 1000 },
  { section: 6, d: 5, t: 'sa', q: 'A car with $1.6\\,\\mathrm{m}$ track and center $0.60\\,\\mathrm{m}$ high corners hard. What lateral acceleration in $g$ lifts the inside wheels?', a: 1.33 },
  { section: 6, d: 5, t: 'sa', q: 'A truck with center $1.0\\,\\mathrm{m}$ high and $3.0\\,\\mathrm{m}$ wheelbase brakes at $0.50\\,g$. By what fraction of its weight does the front axle load grow?', a: 0.167 },
  { section: 6, d: 5, t: 'sa', q: 'A crane lifts at $10\\,\\mathrm{m}$ radius with an $8000\\,\\mathrm{kg}$ counterweight at $4.0\\,\\mathrm{m}$. What maximum load in $\\mathrm{kg}$ avoids tipping?', a: 3200 },
  { section: 7, d: 1, t: 'mc', q: 'Hanging an irregular plate from two different points locates its center of mass at:', o: ['Either pivot', 'The intersection of the two plumb lines', 'The lowest corner', 'The heaviest edge'], a: 1 },
  { section: 7, d: 1, t: 'mc', q: 'A seesaw balances when the torques on the two sides are:', o: ['Equal and opposite', 'Doubled', 'Perpendicular', 'Both zero'], a: 0 },
  { section: 7, d: 1, t: 'mc', q: 'An $8.0\\,\\mathrm{kg}$ child $3.0\\,\\mathrm{m}$ left of the pivot balances a $12\\,\\mathrm{kg}$ child at what distance right?', o: ['4.5 m', '1.5 m', '3.0 m', '2.0 m'], a: 3 },
  { section: 7, d: 1, t: 'mc', q: 'A beam balance compares two masses by comparing their:', o: ['Temperatures', 'Colors', 'Torques about the pivot', 'Volumes'], a: 2 },
  { section: 7, d: 1, t: 'sa', q: 'A $6.0\\,\\mathrm{kg}$ mass $4.0\\,\\mathrm{m}$ left of a pivot balances an unknown mass $3.0\\,\\mathrm{m}$ right. What is the unknown mass in $\\mathrm{kg}$?', a: 8 },
  { section: 7, d: 1, t: 'sa', q: 'A $9.0\\,\\mathrm{kg}$ mass $2.0\\,\\mathrm{m}$ left of a pivot balances a $6.0\\,\\mathrm{kg}$ mass at what distance in meters right?', a: 3 },
  { section: 7, d: 2, t: 'mc', q: 'The torque of a force about a pivot equals:', o: ['$r/F$', '$F^2r$', '$r + F$', '$rF\\sin\\theta$'], a: 3 },
  { section: 7, d: 2, t: 'mc', q: 'For a balanced beam, the pivot support force equals:', o: ['The longest arm', 'Zero', 'The sum of the weights', 'The difference of weights'], a: 2 },
  { section: 7, d: 2, t: 'mc', q: 'To balance unequal masses on a beam, the pivot should sit:', o: ['At the middle always', 'Closer to the heavier mass', 'Closer to the lighter mass', 'At the light end'], a: 1 },
  { section: 7, d: 2, t: 'mc', q: 'A hanging mobile sculpture balances at every level by:', o: ['Matching torque on each arm', 'Using one string', 'Adding weights randomly', 'Equal masses everywhere'], a: 0 },
  { section: 7, d: 2, t: 'sa', q: 'A beam pivots at its center: $3.0\\,\\mathrm{kg}$ sits $1.5\\,\\mathrm{m}$ left. What mass in $\\mathrm{kg}$ $1.0\\,\\mathrm{m}$ right balances it?', a: 4.5 },
  { section: 7, d: 2, t: 'sa', q: 'A $2.0\\,\\mathrm{kg}$ mass $3.0\\,\\mathrm{m}$ left of a pivot balances a $4.0\\,\\mathrm{kg}$ mass at what distance in meters right?', a: 1.5 },
  { section: 7, d: 3, t: 'mc', q: 'The bathroom-scale-and-plank method measures a lying person center of mass along the body using:', o: ['One scale only', 'Two scale readings and the plank length', 'A stopwatch', 'A mirror'], a: 1 },
  { section: 7, d: 3, t: 'mc', q: 'A weighbridge reading front and rear axle loads gives the vehicle center between axles from:', o: ['The ratio of the two readings', 'The paint color', 'The fuel level', 'The total weight only'], a: 0 },
  { section: 7, d: 3, t: 'mc', q: 'On a platform scale, the center $x$-coordinate follows from:', o: ['The platform color', 'Air pressure', 'Guessing', 'Torque balance about one edge'], a: 3 },
  { section: 7, d: 3, t: 'mc', q: 'Three scales under a car (two front, one rear effective) locate the center in:', o: ['Zero dimensions', 'One dimension only', 'Two horizontal dimensions', 'Three dimensions'], a: 2 },
  { section: 7, d: 3, t: 'sa', q: 'A person lies on a $4.0\\,\\mathrm{m}$ plank with scales reading $300\\,\\mathrm{N}$ at the head end and $500\\,\\mathrm{N}$ at the foot end. How far in meters is the center from the head end?', a: 2.5 },
  { section: 7, d: 3, t: 'sa', q: 'Scales under a $4.0\\,\\mathrm{m}$ plank read $200\\,\\mathrm{N}$ and $600\\,\\mathrm{N}$. How far in meters is the center from the $200\\,\\mathrm{N}$ end?', a: 3 },
  { section: 7, d: 4, t: 'mc', q: 'The suspension method needs hangs from at least how many different pivots to fix a 2D center of mass?', o: ['Four', 'Ten', 'One', 'Two'], a: 3 },
  { section: 7, d: 4, t: 'mc', q: 'Two different suspension pivots are needed because:', o: ['Gravity varies', 'One string always breaks', 'Two plumb lines cross at a single point', 'Plates are heavy'], a: 2 },
  { section: 7, d: 4, t: 'mc', q: 'Tilting a vehicle on a tilt table until it nearly lifts a wheel measures:', o: ['Engine torque', 'The center-of-mass height', 'Tire pressure', 'Fuel level'], a: 1 },
  { section: 7, d: 4, t: 'mc', q: 'The segmental method estimates a human body center of mass from:', o: ['Tabulated limb masses and joint positions', 'Shoe size', 'Eye color', 'Height alone'], a: 0 },
  { section: 7, d: 4, t: 'sa', q: 'A van $1.5\\,\\mathrm{m}$ wide lifts a wheel at $30^{\\circ}$ tilt. How high in meters is its center of mass?', a: 1.3 },
  { section: 7, d: 4, t: 'sa', q: 'A car with $3.0\\,\\mathrm{m}$ wheelbase weighs $6000\\,\\mathrm{N}$ at the front axle and $4000\\,\\mathrm{N}$ at the rear. How far in meters is the center ahead of the rear axle?', a: 1.8 },
  { section: 7, d: 4, t: 'sa', q: 'Plumb lines from two different hangs cross at the center of what? Answer with two words.', a: ['center of mass', 'mass'] },
  { section: 7, d: 5, t: 'mc', q: 'Fixing a full 3D center of mass by weighing needs load readings that resolve:', o: ['All three directions', 'Temperature', 'Color', 'One axis'], a: 0 },
  { section: 7, d: 5, t: 'mc', q: 'Aircraft weight-and-balance uses load cells under the wheels to find:', o: ['Paint thickness', 'Cabin pressure', 'Tire wear', 'The center position versus the safe envelope'], a: 3 },
  { section: 7, d: 5, t: 'mc', q: 'A common error source in scale-based center measurements is:', o: ['Daylight', 'Clean floors', 'Non-level supports', 'Metric units'], a: 2 },
  { section: 7, d: 5, t: 'sa', q: 'An aircraft weighs $20000\\,\\mathrm{N}$ at the nose wheel and $60000\\,\\mathrm{N}$ total at the mains $10\\,\\mathrm{m}$ behind. How far in meters is the center behind the nose wheel?', a: 7.5 },
  { section: 7, d: 5, t: 'sa', q: 'A $10000\\,\\mathrm{N}$ car on a $1.8\\,\\mathrm{m}$ track reads $4500\\,\\mathrm{N}$ left and $5500\\,\\mathrm{N}$ right. By how many meters is the center offset from the middle toward the right?', a: 0.09 },
  { section: 7, d: 5, t: 'sa', q: 'A $15\\,\\mathrm{kg}$ mass $2.0\\,\\mathrm{m}$ left of a pivot balances an unknown mass $2.5\\,\\mathrm{m}$ right. What is the unknown mass in $\\mathrm{kg}$?', a: 12 },
  { section: 7, d: 5, t: 'sa', q: 'A mobile arm holds $1.0\\,\\mathrm{kg}$ at $30\\,\\mathrm{cm}$ left. What mass in $\\mathrm{kg}$ at $20\\,\\mathrm{cm}$ right balances it?', a: 1.5 },
  { section: 8, d: 1, t: 'mc', q: 'The center of mass of a standing adult is located roughly at the:', o: ['Head', 'Hips (navel level)', 'Knees', 'Feet'], a: 1 },
  { section: 8, d: 1, t: 'mc', q: 'A sprinter crouches low at the start mainly to:', o: ['Position the center of mass for a forward drive', 'Rest the legs', 'Tie shoes', 'Hide from rivals'], a: 0 },
  { section: 8, d: 1, t: 'mc', q: 'Carrying a heavy bag in one hand makes you lean the other way to:', o: ['Stretch the spine', 'Avoid the bag', 'Look stylish', 'Keep the combined center over your feet'], a: 3 },
  { section: 8, d: 1, t: 'mc', q: 'Sitting down versus standing up moves your body center of mass:', o: ['Nowhere', 'Higher', 'Lower', 'Sideways out of the body'], a: 2 },
  { section: 8, d: 1, t: 'sa', q: 'A $60\\,\\mathrm{kg}$ gymnast raises $20\\,\\mathrm{kg}$ of legs by $0.40\\,\\mathrm{m}$. By how many meters does the body center rise? Give two decimals.', a: 0.13 },
  { section: 8, d: 1, t: 'sa', q: 'A $70\\,\\mathrm{kg}$ person holds a $5.0\\,\\mathrm{kg}$ weight $1.0\\,\\mathrm{m}$ in front. By how many meters does the system center shift forward?', a: 0.067 },
  { section: 8, d: 2, t: 'mc', q: 'While walking, the body center of mass sways:', o: ['In circles', 'Backward', 'Only up and down', 'Side to side over each foot'], a: 3 },
  { section: 8, d: 2, t: 'mc', q: 'While running, the body center of mass:', o: ['Stops', 'Stays perfectly level', 'Bounces up and down each stride', 'Moves backward'], a: 2 },
  { section: 8, d: 2, t: 'mc', q: 'A kangaroo tail during hopping mainly acts as a:', o: ['Brake', 'Counterbalance', 'Spring only', 'Rudder in air'], a: 1 },
  { section: 8, d: 2, t: 'mc', q: 'A falling cat rotates to land on its feet while its center of mass:', o: ['Falls straight down', 'Rises', 'Orbits', 'Spirals'], a: 0 },
  { section: 8, d: 2, t: 'sa', q: 'An $80\\,\\mathrm{kg}$ person leans so the body center moves $0.20\\,\\mathrm{m}$ sideways. What torque in $\\mathrm{N\\,m}$ acts about the feet? (Use $g = 9.8$.)', a: 157 },
  { section: 8, d: 2, t: 'sa', q: 'A $60\\,\\mathrm{kg}$ person stands on one foot with the center $0.050\\,\\mathrm{m}$ off the ankle. What torque in $\\mathrm{N\\,m}$ must muscles resist? (Use $g = 9.8$.)', a: 29.4 },
  { section: 8, d: 3, t: 'mc', q: 'A well-designed prosthetic limb matches the missing limb in:', o: ['Color only', 'Mass and center of mass', 'Length only', 'Shoe size'], a: 1 },
  { section: 8, d: 3, t: 'mc', q: 'A backpack hip belt improves comfort by transferring load to the:', o: ['Pelvis and legs', 'Arms', 'Head', 'Neck'], a: 0 },
  { section: 8, d: 3, t: 'mc', q: 'The counterweight on a tower crane prevents:', o: ['Swaying in wind only', 'Cable wear', 'Rust', 'Tipping toward the load'], a: 3 },
  { section: 8, d: 3, t: 'mc', q: 'A sailboat keel (heavy fin below) improves stability by:', o: ['Warming the cabin', 'Adding sail area', 'Lowering the center of mass', 'Speeding the hull'], a: 2 },
  { section: 8, d: 3, t: 'sa', q: 'An $800\\,\\mathrm{kg}$ hull centered $0.50\\,\\mathrm{m}$ above the waterline carries a $200\\,\\mathrm{kg}$ keel $2.0\\,\\mathrm{m}$ below it. How high in meters above the waterline is the system center?', a: 0 },
  { section: 8, d: 3, t: 'sa', q: 'A crane counterweight of $6000\\,\\mathrm{kg}$ at $5.0\\,\\mathrm{m}$ balances a load at $15\\,\\mathrm{m}$ radius. What load in $\\mathrm{kg}$ balances it?', a: 2000 },
  { section: 8, d: 4, t: 'mc', q: 'An aircraft weight-and-balance envelope specifies the safe range for:', o: ['Tire pressure', 'Cabin temperature', 'Fuel color', 'The center-of-mass position'], a: 3 },
  { section: 8, d: 4, t: 'mc', q: 'A tail-heavy (center behind the limit) aircraft tends to:', o: ['Descend gently', 'Nose down stably', 'Pitch up uncontrollably', 'Fly faster'], a: 2 },
  { section: 8, d: 4, t: 'mc', q: 'Race-car ballast weight is mounted:', o: ['High in the roof', 'Low and central', 'On the rear wing', 'In the nose tip'], a: 1 },
  { section: 8, d: 4, t: 'mc', q: 'A tall tower foundation is designed so the weight line stays near:', o: ['The base center', 'The antenna', 'The lobby', 'The edge'], a: 0 },
  { section: 8, d: 4, t: 'sa', q: 'Movers shift $500\\,\\mathrm{kg}$ of cargo $4.0\\,\\mathrm{m}$ aft in a $10000\\,\\mathrm{kg}$ aircraft. By how many meters does the center move aft?', a: 0.2 },
  { section: 8, d: 4, t: 'sa', q: 'A crane lifts a $100\\,\\mathrm{t}$ container $10\\,\\mathrm{m}$ upward on a $10000\\,\\mathrm{t}$ ship. By how many meters does the ship center rise?', a: 0.1 },
  { section: 8, d: 4, t: 'sa', q: 'What one-word heavy material is placed low in hulls for stability?', a: ['ballast'] },
  { section: 8, d: 5, t: 'mc', q: 'Humanoid robots stay upright by keeping the zero-moment point:', o: ['Inside the foot support area', 'Behind the back', 'At the battery', 'Over the head'], a: 0 },
  { section: 8, d: 5, t: 'mc', q: 'A Segway balances its rider by driving its wheels:', o: ['At constant speed', 'In circles', 'Away from the lean', 'Back under the center of mass'], a: 3 },
  { section: 8, d: 5, t: 'mc', q: 'A rocket whose thrust line misses its center of mass will:', o: ['Use less fuel', 'Fly straighter', 'Tumble end over end', 'Go faster'], a: 2 },
  { section: 8, d: 5, t: 'sa', q: 'A $10000\\,\\mathrm{N}$ rocket thrust acts $0.50\\,\\mathrm{m}$ off the center of mass. What torque in $\\mathrm{N\\,m}$ results?', a: 5000 },
  { section: 8, d: 5, t: 'sa', q: 'A $50\\,\\mathrm{kg}$ robot with center $0.80\\,\\mathrm{m}$ high stands on $0.30\\,\\mathrm{m}$-wide feet. What forward acceleration in $\\mathrm{m/s^2}$ tips it? (Use $g = 9.8$.)', a: 1.84 },
  { section: 8, d: 5, t: 'sa', q: 'An unbalanced washer has $5.0\\,\\mathrm{kg}$ offset $0.30\\,\\mathrm{m}$ spinning at $10\\,\\mathrm{rev/s}$. What centrifugal force in $\\mathrm{N}$ shakes it?', a: 5922 },
  { section: 8, d: 5, t: 'sa', q: 'A dancer center of mass rises $0.50\\,\\mathrm{m}$ in a leap. What is the total hang time in seconds? (Use $g = 9.8$.)', a: 0.64 }
);
window.OPEN_POOL = window.OPEN_POOL || [];
window.OPEN_POOL.push(
  {
    section: 1,
    q: 'A $2.0\\,\\mathrm{kg}$ mass sits at $x = 1.0\\,\\mathrm{m}$ and a $6.0\\,\\mathrm{kg}$ mass at $x = 9.0\\,\\mathrm{m}$. (a) Find $x_{cm}$. (b) Explain in one sentence why it lies nearer the heavier mass. (c) Where must a third $4.0\\,\\mathrm{kg}$ mass sit so that the three-mass center is at $x = 6.0\\,\\mathrm{m}$?',
    maxScore: 10,
    steps: [
      'Apply the weighted-average formula.',
      'Interpret the weighting.',
      'Solve the three-mass formula for the unknown position.'
    ],
    components: ['Correct two-mass center', 'Correct nearer-heavier explanation', 'Correct third position'],
    criteria: [
      'Center at $7.0\\,\\mathrm{m}$ (3 pts)',
      'Heavier mass pulls the average (3 pts)',
      'Third mass at $4.0\\,\\mathrm{m}$ (4 pts)'
    ],
    solution: 'The center is $x_{cm} = (2\\times 1 + 6\\times 9)/8 = 56/8 = 7.0\\,\\mathrm{m}$, nearer the $6\\,\\mathrm{kg}$ mass because each mass weights the average by its size. For a three-mass center at $6.0\\,\\mathrm{m}$: $(56 + 4x)/12 = 6$, so $4x = 16$ and $x = 4.0\\,\\mathrm{m}$.'
  },
  {
    section: 1,
    q: 'Earth ($5.97\\times 10^{24}\\,\\mathrm{kg}$) and the Moon ($7.35\\times 10^{22}\\,\\mathrm{kg}$) are $3.84\\times 10^8\\,\\mathrm{m}$ apart. (a) Find their center of mass measured from Earth center. (b) Is it inside the Earth (radius $6.37\\times 10^6\\,\\mathrm{m}$)? (c) Explain why both bodies orbit this point.',
    maxScore: 10,
    steps: [
      'Place Earth at the origin and apply the formula.',
      'Compare with Earth radius.',
      'State that gravity is internal to the pair.'
    ],
    components: ['Correct distance', 'Correct inside/outside verdict', 'Correct orbit explanation'],
    criteria: [
      'Distance $4.67\\times 10^6\\,\\mathrm{m}$ (4 pts)',
      'Inside the Earth (2 pts)',
      'Mutual gravity orbits the common center (4 pts)'
    ],
    solution: 'From Earth center, $x_{cm} = 7.35\\times 10^{22}\\times 3.84\\times 10^8/(5.97\\times 10^{24} + 7.35\\times 10^{22}) = 4.67\\times 10^6\\,\\mathrm{m}$, inside the Earth ($6.37\\times 10^6\\,\\mathrm{m}$). Each body pulls gravitationally on the other inside the isolated pair, so both orbit their common center of mass.'
  },
  {
    section: 1,
    q: 'A symmetric dumbbell (two equal balls on a light bar) balances at the bar midpoint, but adding a small lump to one ball shifts the balance point. Explain why, and predict the direction of the shift.',
    maxScore: 10,
    steps: [
      'State the equal-mass balance position.',
      'Explain the weighted average with the lump.',
      'Predict the shift direction.'
    ],
    components: ['Correct midpoint reasoning', 'Correct lump effect', 'Correct direction'],
    criteria: [
      'Midpoint from symmetry (3 pts)',
      'Lump weights that side more (4 pts)',
      'Shift toward the lumped side (3 pts)'
    ],
    solution: 'Equal balls give equal weights in the average, so the center sits at the midpoint by symmetry. The extra lump adds mass on one side, pulling the weighted average toward it, so the balance point shifts toward the lumped ball.'
  },
  {
    section: 2,
    q: 'Masses $1.0\\,\\mathrm{kg}$ at $(0, 0)$, $2.0\\,\\mathrm{kg}$ at $(6.0, 0)$ and $3.0\\,\\mathrm{kg}$ at $(0, 6.0)\\,\\mathrm{m}$. (a) Find $x_{cm}$. (b) Find $y_{cm}$. (c) Sketch or describe the location relative to the three masses.',
    maxScore: 10,
    steps: [
      'Sum $m_ix_i$ over total mass.',
      'Sum $m_iy_i$ over total mass.',
      'Locate the point among the masses.'
    ],
    components: ['Correct $x_{cm}$', 'Correct $y_{cm}$', 'Correct location description'],
    criteria: [
      '$x_{cm} = 2.0\\,\\mathrm{m}$ (4 pts)',
      '$y_{cm} = 3.0\\,\\mathrm{m}$ (4 pts)',
      'Inside the triangle, nearest the $3\\,\\mathrm{kg}$ mass (2 pts)'
    ],
    solution: 'Total mass is $6.0\\,\\mathrm{kg}$; $x_{cm} = (0 + 12 + 0)/6 = 2.0\\,\\mathrm{m}$ and $y_{cm} = (0 + 0 + 18)/6 = 3.0\\,\\mathrm{m}$. The point $(2, 3)$ lies inside the triangle of masses, pulled closest to the heaviest $3\\,\\mathrm{kg}$ mass.'
  },
  {
    section: 2,
    q: 'Derive the center of mass of a rod from $x = 0$ to $L$ with linear density $\\lambda = kx$, and evaluate it for $L = 4.0\\,\\mathrm{m}$.',
    maxScore: 10,
    steps: [
      'Write $M = \\int_0^L kx\\,dx$.',
      'Write $\\int x\\,dm = \\int_0^L kx^2\\,dx$.',
      'Divide and evaluate.'
    ],
    components: ['Correct total mass', 'Correct first moment', 'Correct center'],
    criteria: [
      '$M = kL^2/2$ (3 pts)',
      'First moment $kL^3/3$ (4 pts)',
      'Center $2L/3 = 2.67\\,\\mathrm{m}$ (3 pts)'
    ],
    solution: 'Mass is $M = \\int_0^L kx\\,dx = kL^2/2$ and the first moment is $\\int_0^L x(kx\\,dx) = kL^3/3$. Dividing gives $x_{cm} = 2L/3$, which is $2.67\\,\\mathrm{m}$ for $L = 4.0\\,\\mathrm{m}$, shifted toward the dense end.'
  },
  {
    section: 2,
    q: 'A uniform triangular sail of height $3.0\\,\\mathrm{m}$ stands on its base. (a) How high is its center of mass? (b) Explain why the answer is less than half the height.',
    maxScore: 10,
    steps: [
      'Recall the triangle centroid rule.',
      'Apply it to the numbers.',
      'Argue from the width distribution.'
    ],
    components: ['Correct rule', 'Correct height', 'Correct width argument'],
    criteria: [
      'Centroid at $h/3$ above the base (4 pts)',
      'Height $1.0\\,\\mathrm{m}$ (3 pts)',
      'More area sits low, pulling the average down (3 pts)'
    ],
    solution: 'A triangle centroid is $h/3$ above the base, so $3.0/3 = 1.0\\,\\mathrm{m}$ here. The sail is widest at the bottom, so most of its area (mass) sits low and drags the weighted average below the midpoint.'
  },
  {
    section: 3,
    q: 'An L-bracket is made of two uniform $3.0\\,\\mathrm{kg}$ bars: bar A centered at $(1.0, 0)$ and bar B centered at $(0, 1.0)\\,\\mathrm{m}$. (a) Find the composite center. (b) Does it lie on either bar? Explain.',
    maxScore: 10,
    steps: [
      'Average the two part-centers with equal weights.',
      'Compute each coordinate.',
      'Check membership on the bars.'
    ],
    components: ['Correct averaging', 'Correct coordinates', 'Correct on/off verdict'],
    criteria: [
      'Equal-weight average setup (3 pts)',
      'Center $(0.50, 0.50)\\,\\mathrm{m}$ (4 pts)',
      'In the empty corner, on neither bar (3 pts)'
    ],
    solution: 'Equal masses give the midpoint of the part-centers: $((1+0)/2, (0+1)/2) = (0.50, 0.50)\\,\\mathrm{m}$. That point sits in the empty inside corner of the L, on neither bar: composite centers can lie in empty space.'
  },
  {
    section: 3,
    q: 'A uniform disk of mass $9.0\\,\\mathrm{kg}$ centered at $0$ has a $1.0\\,\\mathrm{kg}$ circular piece cut out with center at $0.40\\,\\mathrm{m}$. (a) Find the new center. (b) Explain the sign of the shift.',
    maxScore: 10,
    steps: [
      'Treat the hole as negative mass.',
      'Apply the composite formula.',
      'Interpret the direction.'
    ],
    components: ['Correct negative-mass setup', 'Correct new center', 'Correct direction reasoning'],
    criteria: [
      'Setup $(0 - 1\\times 0.40)/8$ (4 pts)',
      'Center at $-0.050\\,\\mathrm{m}$ (3 pts)',
      'Shift away from the removed mass (3 pts)'
    ],
    solution: 'Removing mass at $+0.40\\,\\mathrm{m}$ is a $-1.0\\,\\mathrm{kg}$ part there: $x_{cm} = (9\\times 0 - 1\\times 0.40)/8 = -0.050\\,\\mathrm{m}$. The center shifts away from the hole because the remaining mass dominates the opposite side.'
  },
  {
    section: 3,
    q: 'Two stacked crates ($20\\,\\mathrm{kg}$ centered at $0.30\\,\\mathrm{m}$ height, $10\\,\\mathrm{kg}$ centered at $0.90\\,\\mathrm{m}$ height) form one load. (a) Find the load center height. (b) Would swapping the crates raise or lower it?',
    maxScore: 10,
    steps: [
      'Apply the composite average to heights.',
      'Compute the value.',
      'Compare with the swapped arrangement.'
    ],
    components: ['Correct setup', 'Correct height', 'Correct swap verdict'],
    criteria: [
      'Setup $(20\\times 0.30 + 10\\times 0.90)/30$ (3 pts)',
      'Height $0.50\\,\\mathrm{m}$ (4 pts)',
      'Swapping raises it to $0.70\\,\\mathrm{m}$ (3 pts)'
    ],
    solution: 'The load center is $(20\\times 0.30 + 10\\times 0.90)/30 = 15/30 = 0.50\\,\\mathrm{m}$ high. Swapped, it becomes $(20\\times 0.90 + 10\\times 0.30)/30 = 21/30 = 0.70\\,\\mathrm{m}$: heavy-on-bottom keeps the center lower and more stable.'
  },
  {
    section: 4,
    q: 'A $5.0\\,\\mathrm{kg}$ wagon at $6.0\\,\\mathrm{m/s}$ couples to a $7.0\\,\\mathrm{kg}$ wagon at $2.0\\,\\mathrm{m/s}$ rolling the same way. (a) Find their joint speed. (b) Show the center-of-mass velocity is unchanged by the coupling.',
    maxScore: 10,
    steps: [
      'Conserve total momentum for the stuck pair.',
      'Compute the joint speed.',
      'Compute $v_{cm}$ before and after.'
    ],
    components: ['Correct momentum setup', 'Correct joint speed', 'Matching $v_{cm}$ values'],
    criteria: [
      'Setup $(5\\times 6 + 7\\times 2)/12$ (3 pts)',
      'Joint speed $3.67\\,\\mathrm{m/s}$ (4 pts)',
      '$v_{cm}$ equal before and after (3 pts)'
    ],
    solution: 'Momentum is $5\\times 6 + 7\\times 2 = 44\\,\\mathrm{kg\\,m/s}$, so the $12\\,\\mathrm{kg}$ pair moves at $44/12 = 3.67\\,\\mathrm{m/s}$. Before coupling $v_{cm} = 44/12 = 3.67\\,\\mathrm{m/s}$, and after coupling the pair velocity is the same: internal coupling forces cannot change $v_{cm}$.'
  },
  {
    section: 4,
    q: 'A $50\\,\\mathrm{kg}$ child walks $2.0\\,\\mathrm{m}$ toward the front of a free $150\\,\\mathrm{kg}$ canoe. (a) How far does the canoe move? (b) Explain why using center-of-mass reasoning.',
    maxScore: 10,
    steps: [
      'Set the center-of-mass shift to zero.',
      'Solve for the canoe displacement.',
      'State the no-external-force argument.'
    ],
    components: ['Correct zero-shift equation', 'Correct canoe distance', 'Correct CM explanation'],
    criteria: [
      'Equation $50\\times 2 + 150x = 0$ (4 pts)',
      'Canoe moves $0.67\\,\\mathrm{m}$ back (3 pts)',
      'No external horizontal force, so CM stays (3 pts)'
    ],
    solution: 'With no external horizontal force the center of mass cannot move: $50\\times 2.0 + 150x = 0$ gives $x = -0.67\\,\\mathrm{m}$. The canoe slides $0.67\\,\\mathrm{m}$ backward as the child walks forward.'
  },
  {
    section: 4,
    q: 'A firework shell bursts at the top of its flight into two equal halves, one of which drops straight down. (a) Describe the other half motion. (b) Where does the system center of mass land?',
    maxScore: 10,
    steps: [
      'Conserve horizontal momentum at the burst.',
      'Find the second-half velocity.',
      'Track the center of mass parabola.'
    ],
    components: ['Correct momentum reasoning', 'Correct second-half motion', 'Correct landing point'],
    criteria: [
      'Burst forces are internal (3 pts)',
      'Other half doubles horizontal speed (4 pts)',
      'Center lands on the original spot (3 pts)'
    ],
    solution: 'The burst is internal, so horizontal momentum is conserved: with one half stopped horizontally, the other must carry twice the shell horizontal speed. The center of mass, feeling only gravity, continues the original parabola and lands where the unexploded shell would have.'
  },
  {
    section: 5,
    q: 'A storage rack $0.90\\,\\mathrm{m}$ deep holds stock raising its center to $1.4\\,\\mathrm{m}$. (a) Find the tip-over tilt angle. (b) A forklift bumps it to $15^{\\circ}$: does it fall? (c) Give one design fix.',
    maxScore: 10,
    steps: [
      'Use $\\tan\\theta = (b/2)/h$.',
      'Compare the bump angle with the limit.',
      'Suggest widening or lowering.'
    ],
    components: ['Correct angle formula', 'Correct tip angle and verdict', 'Sensible fix'],
    criteria: [
      'Tip angle $17.9^{\\circ}$ (4 pts)',
      '$15^{\\circ}$ bump survives (3 pts)',
      'Wider base, lower stock, or wall anchor (3 pts)'
    ],
    solution: 'The tip angle is $\\arctan(0.45/1.4) = 17.9^{\\circ}$. A $15^{\\circ}$ bump stays inside the base, so the rack rocks back instead of falling. A wider base, heavier stock low down, or a wall anchor would add margin.'
  },
  {
    section: 5,
    q: 'Classify each as stable, unstable, or neutral equilibrium with a reason: (a) a cone balanced on its tip, (b) a cone resting on its base, (c) a cone rolling on its side on a flat table.',
    maxScore: 10,
    steps: [
      'Test each against small displacements.',
      'Check whether the center rises or falls.',
      'Assign the labels.'
    ],
    components: ['Correct tip verdict', 'Correct base verdict', 'Correct side verdict'],
    criteria: [
      'Tip: unstable, center falls away (4 pts)',
      'Base: stable, center rises on tilt (3 pts)',
      'Side: neutral along rolling (3 pts)'
    ],
    solution: 'On its tip the cone is unstable: any tilt lowers the center further from the tip pivot and it falls. On its base it is stable: tilting raises the center, which then falls back. Rolling on its side is neutral: the center height stays constant along the roll.'
  },
  {
    section: 5,
    q: 'Compare a tall SUV (center $0.80\\,\\mathrm{m}$ high, $1.7\\,\\mathrm{m}$ track) with a low sedan (center $0.55\\,\\mathrm{m}$, same track) for rollover in a sharp turn, using numbers.',
    maxScore: 10,
    steps: [
      'Write the tip condition $a/g = (t/2)/h$.',
      'Evaluate for the SUV.',
      'Evaluate for the sedan and compare.'
    ],
    components: ['Correct tip formula', 'Correct SUV limit', 'Correct comparison'],
    criteria: [
      'Formula $a = g(t/2)/h$ (3 pts)',
      'SUV tips near $1.06\\,g$ (4 pts)',
      'Sedan tips near $1.55\\,g$; SUV rolls first (3 pts)'
    ],
    solution: 'Rollover starts when lateral acceleration reaches $a = g(t/2)/h$. The SUV tips at $9.8\\times 0.85/0.80 = 10.4\\,\\mathrm{m/s^2} = 1.06\\,g$ while the sedan holds until $9.8\\times 0.85/0.55 = 15.1\\,\\mathrm{m/s^2} = 1.55\\,g$, so the SUV rolls first.'
  },
  {
    section: 6,
    q: 'A $1.0\\,\\mathrm{m}$-wide crate with center $0.75\\,\\mathrm{m}$ high is pushed on a floor with $\\mu = 0.40$. (a) Decide whether it tips or slides. (b) Find the push force at which motion starts for a $50\\,\\mathrm{kg}$ crate.',
    maxScore: 10,
    steps: [
      'Compare $\\mu$ with $b/2h$.',
      'Identify tipping versus sliding.',
      'Compute the limiting force.'
    ],
    components: ['Correct comparison', 'Correct verdict', 'Correct force'],
    criteria: [
      'Critical $\\mu = 0.667$ (4 pts)',
      'Slides, since $0.40 < 0.667$ (3 pts)',
      'Force $196\\,\\mathrm{N}$ (3 pts)'
    ],
    solution: 'Tipping needs $\\mu > b/2h = 1.0/1.5 = 0.667$. Since $0.40 < 0.667$, the crate slides first. Sliding starts at $F = \\mu mg = 0.40\\times 50\\times 9.8 = 196\\,\\mathrm{N}$.'
  },
  {
    section: 6,
    q: 'A uniform $5.0\\,\\mathrm{m}$ plank (mass $20\\,\\mathrm{kg}$) overhangs a table by $2.0\\,\\mathrm{m}$. (a) Is it stable? (b) A $10\\,\\mathrm{kg}$ toolbox sits at the overhanging end: does the plank tip? Show torques.',
    maxScore: 10,
    steps: [
      'Check the plank center against the edge.',
      'Add the toolbox torque about the edge.',
      'Compare restoring and tipping torques.'
    ],
    components: ['Correct plank-only verdict', 'Correct torque comparison', 'Correct final verdict'],
    criteria: [
      'Plank center $0.50\\,\\mathrm{m}$ inside: stable (3 pts)',
      'Tipping $274\\,\\mathrm{N\\,m}$ beats restoring $176\\,\\mathrm{N\\,m}$ (4 pts)',
      'Plank tips with the toolbox (3 pts)'
    ],
    solution: 'Alone, the plank center is $2.5\\,\\mathrm{m}$ from its end, hence $0.50\\,\\mathrm{m}$ inside the edge: stable. About the edge, the inside $12\\,\\mathrm{kg}$ at $1.5\\,\\mathrm{m}$ restores $12\\times 9.8\\times 1.5 = 176\\,\\mathrm{N\\,m}$, while the outside $8\\,\\mathrm{kg}$ at $1.0\\,\\mathrm{m}$ ($78\\,\\mathrm{N\\,m}$) plus the toolbox ($10\\times 9.8\\times 2.0 = 196\\,\\mathrm{N\\,m}$) tip with $274\\,\\mathrm{N\\,m}$ total. Tipping wins, so the plank tips.'
  },
  {
    section: 6,
    q: 'A delivery van ($2.0\\,\\mathrm{m}$ wide, center $1.0\\,\\mathrm{m}$ high) parks across a slope. (a) At what slope angle does it tip downhill? (b) If it would slide at $25^{\\circ}$, which happens first?',
    maxScore: 10,
    steps: [
      'Apply the tilt-topple condition.',
      'Compute the angle.',
      'Compare with the slide angle.'
    ],
    components: ['Correct condition', 'Correct tip angle', 'Correct first-event verdict'],
    criteria: [
      'Condition $\\tan\\theta = 1.0$ (3 pts)',
      'Tips at $45^{\\circ}$ (4 pts)',
      'Slides first at $25^{\\circ}$ (3 pts)'
    ],
    solution: 'Toppling needs $\\tan\\theta = (b/2)/h = 1.0/1.0 = 1$, so $\\theta = 45^{\\circ}$. Since sliding starts at $25^{\\circ}$, the van slides downhill long before it can tip.'
  },
  {
    section: 7,
    q: 'A $4.0\\,\\mathrm{m}$ seesaw pivots $1.0\\,\\mathrm{m}$ from its left end. A $30\\,\\mathrm{kg}$ child sits at the left end. (a) Where must a $20\\,\\mathrm{kg}$ child sit to balance? (b) What force does the pivot exert? (Use $g = 9.8$.)',
    maxScore: 10,
    steps: [
      'Balance torques about the pivot.',
      'Solve for the unknown arm.',
      'Add the weights for the pivot force.'
    ],
    components: ['Correct torque equation', 'Correct seating position', 'Correct pivot force'],
    criteria: [
      'Torque equation $30\\times 1.0 = 20\\times d$ (4 pts)',
      'Seated $1.5\\,\\mathrm{m}$ right of pivot (3 pts)',
      'Pivot force $490\\,\\mathrm{N}$ (3 pts)'
    ],
    solution: 'Torque balance about the pivot: $30\\times 1.0 = 20\\times d$, so $d = 1.5\\,\\mathrm{m}$ right of the pivot (within the $3.0\\,\\mathrm{m}$ right arm). The pivot carries both weights: $(30+20)\\times 9.8 = 490\\,\\mathrm{N}$.'
  },
  {
    section: 7,
    q: 'A $70\\,\\mathrm{kg}$ athlete lies on a $5.0\\,\\mathrm{m}$ plank supported on scales reading $320\\,\\mathrm{N}$ (head) and $366\\,\\mathrm{N}$ (feet). (a) Find the center of mass from the head. (b) Explain the torque principle used.',
    maxScore: 10,
    steps: [
      'Write torque balance about the head scale.',
      'Solve for the center position.',
      'State the balance principle.'
    ],
    components: ['Correct balance equation', 'Correct center position', 'Correct principle'],
    criteria: [
      'Equation $366\\times 5.0 = 686x$ (4 pts)',
      'Center $2.67\\,\\mathrm{m}$ from head (3 pts)',
      'Pivot torque balance (3 pts)'
    ],
    solution: 'About the head scale, torques balance: $366\\times 5.0 = Wx$ with $W = 686\\,\\mathrm{N}$, giving $x = 1830/686 = 2.67\\,\\mathrm{m}$ from the head. The plank is a lever: the scale readings are the two support forces whose torques about either end must cancel the weight torque.'
  },
  {
    section: 7,
    q: 'Describe the suspension (hanging) method for finding the center of mass of an irregular flat plate, and explain why two different suspension points are needed.',
    maxScore: 10,
    steps: [
      'Hang from one point and mark the plumb line.',
      'Hang from a second point and mark again.',
      'Explain the intersection logic.'
    ],
    components: ['Correct procedure', 'Correct two-hang explanation', 'Correct intersection conclusion'],
    criteria: [
      'Plumb line through pivot and CM (4 pts)',
      'One line fixes only a line, not a point (3 pts)',
      'Two lines cross at the CM (3 pts)'
    ],
    solution: 'Hang the plate freely from one edge point: it settles with its center of mass directly below the pivot, so a plumb line from the pivot passes through the CM. One hang fixes only a line, so a second hang from a different point gives a second line; the two lines cross at the unique center of mass.'
  },
  {
    section: 8,
    q: 'A high jumper clears a $2.0\\,\\mathrm{m}$ bar while the body center of mass passes $10\\,\\mathrm{cm}$ beneath it. (a) Explain how the Fosbury flop achieves this. (b) Why does it help performance?',
    maxScore: 10,
    steps: [
      'Describe the arched body shape over the bar.',
      'Locate the center relative to the arch.',
      'Relate takeoff energy to center height.'
    ],
    components: ['Correct arch description', 'Correct center location', 'Correct energy argument'],
    criteria: [
      'Arched body wraps around the bar (4 pts)',
      'Center lies in empty space below the arch (3 pts)',
      'Less energy needed per clearance height (3 pts)'
    ],
    solution: 'The flop arches the body head-and-heels down over the bar, so body parts clear it in sequence while the mass-weighted average sits in the empty space inside the arch, below the bar. Takeoff energy only needs to lift the center of mass, so clearing $2.0\\,\\mathrm{m}$ costs the energy of a $1.9\\,\\mathrm{m}$ center lift.'
  },
  {
    section: 8,
    q: 'A $12000\\,\\mathrm{kg}$ aircraft has its center $0.30\\,\\mathrm{m}$ ahead of the aft limit. Ground crew must move $400\\,\\mathrm{kg}$ of baggage. (a) How far aft can it move before hitting the limit? (b) Explain the risk of exceeding it.',
    maxScore: 10,
    steps: [
      'Relate baggage shift to center shift.',
      'Solve for the allowed distance.',
      'State the tail-heavy hazard.'
    ],
    components: ['Correct shift relation', 'Correct distance', 'Correct hazard'],
    criteria: [
      'Relation $400d/12000 = 0.30$ (4 pts)',
      'Distance $9.0\\,\\mathrm{m}$ (3 pts)',
      'Pitch-up instability (3 pts)'
    ],
    solution: 'Moving $400\\,\\mathrm{kg}$ by $d$ shifts the center by $400d/12000$; setting this to $0.30\\,\\mathrm{m}$ gives $d = 9.0\\,\\mathrm{m}$. Beyond the aft limit the aircraft is tail-heavy and can pitch up uncontrollably.'
  },
  {
    section: 8,
    q: 'A tower crane has a $9000\\,\\mathrm{kg}$ counterweight $6.0\\,\\mathrm{m}$ behind the mast and lifts a $3000\\,\\mathrm{kg}$ beam. (a) What is the maximum safe radius? (b) What happens to the system center as the load moves outward?',
    maxScore: 10,
    steps: [
      'Balance load and counterweight moments.',
      'Solve for the radius.',
      'Track the system center drift.'
    ],
    components: ['Correct moment equation', 'Correct radius', 'Correct drift description'],
    criteria: [
      'Equation $3000r = 9000\\times 6.0$ (4 pts)',
      'Radius $18\\,\\mathrm{m}$ (3 pts)',
      'Center drifts toward and past the mast edge (3 pts)'
    ],
    solution: 'Moment balance about the mast gives $3000r = 9000\\times 6.0$, so $r = 18\\,\\mathrm{m}$ maximum. As the load moves out, the whole-crane center of mass drifts from behind the mast toward it and beyond the base edge, which is exactly the tip-over condition.'
  }
);

window.QUIZ_EXTRA = window.QUIZ_EXTRA || [];
window.QUIZ_EXTRA.push(
{"section":1,"d":1,"t":"mc","q":"The center of mass of a uniform solid sphere is at its:","o":["Geometric center","Surface point","Any point on surface","Zero location"],"a":0},
{"section":1,"d":2,"t":"mc","q":"For a system of particles, center of mass velocity V = (sum m_i v_i)/M equals:","o":["Total momentum divided by total mass","Sum of speeds","Average position only","Force divided by mass"],"a":0},
{"section":1,"d":3,"t":"sa","q":"Two equal masses 1 kg at x=0 and x=4 m. Give the center of mass x in meters.","a":2},
{"section":1,"d":4,"t":"mc","q":"A nonuniform rod denser at one end has its center of mass shifted:","o":["Toward the denser end","Toward the lighter end","Exactly at midpoint always","Outside the rod necessarily"],"a":0},
{"section":1,"d":5,"t":"mc","q":"Center of mass can lie outside the material of an object, as in a:","o":["Ring (torus/donut)","Solid cube","Solid sphere","Uniform rod"],"a":0},
{"section":2,"d":1,"t":"mc","q":"For two point masses, x_cm uses weights proportional to:","o":["Masses","Volumes only","Speeds","Charges"],"a":0},
{"section":2,"d":2,"t":"mc","q":"Masses 2 kg at x=1 m and 3 kg at x=6 m. The CM x-coordinate is:","o":["4.0 m","3.5 m","2.5 m","6.0 m"],"a":0},
{"section":2,"d":3,"t":"sa","q":"Masses 1 kg at x=0 and 4 kg at x=10 m. Give x_cm in meters.","a":8},
{"section":2,"d":4,"t":"mc","q":"If all masses double, x_cm for the same positions:","o":["Unchanged","Doubles","Halves","Quadruples"],"a":0},
{"section":2,"d":5,"t":"mc","q":"In 2D, y_cm is computed analogously using:","o":["Sum m_i y_i over total mass","Sum m_i x_i only","Average of y positions unweighted","Moment of inertia"],"a":0},
{"section":3,"d":1,"t":"mc","q":"The composite-body method treats a shape as:","o":["Simple sub-shapes with known centroids combined by mass weighting","One average density only","A single point at origin","Independent particles with no gravity"],"a":0},
{"section":3,"d":2,"t":"sa","q":"A plate is a 2 kg square (centroid at x=1) plus a 2 kg triangle (centroid at x=3). Give composite x_cm in meters.","a":2},
{"section":3,"d":3,"t":"mc","q":"A hole cut from a uniform plate is handled in composite calculations by:","o":["Treating removed mass as negative mass","Ignoring the hole","Adding extra mass","Moving origin to hole"],"a":0},
{"section":3,"d":4,"t":"mc","q":"Centroid of a semicircular area (flat side on x-axis) lies on the symmetry axis at distance:","o":["4R/(3 pi) from center along axis","R/2 always","R from center","At flat side center"],"a":0},
{"section":3,"d":5,"t":"ms","q":"Which are known-centroid building blocks? Select all that apply.","o":["Rectangle","Triangle","Semicircle","Irregular splat shape"],"a":[0,1,2]},
{"section":4,"d":1,"t":"mc","q":"An explosion of a shell in flight: internal forces cannot change CM motion, so CM continues on the original:","o":["Parabola","Straight vertical line","Circle","Helix"],"a":0},
{"section":4,"d":2,"t":"sa","q":"A 2 kg body at rest explodes into 1 kg pieces. Give CM velocity after explosion in m/s (no external impulse).","a":0},
{"section":4,"d":3,"t":"mc","q":"A gymnast in free flight can rotate body parts but cannot change the motion of her CM except by:","o":["External gravity/air forces","Muscle internal forces","Changing moment of inertia","Tucking"],"a":0},
{"section":4,"d":4,"t":"mc","q":"Two skaters push apart on frictionless ice. Their mutual CM:","o":["Stays at rest if initially at rest","Moves toward heavier skater","Moves toward lighter skater","Oscillates"],"a":0},
{"section":4,"d":5,"t":"mc","q":"System CM accelerates only under:","o":["Net external force","Internal pair forces","Rotation alone","Mass redistribution"],"a":0},
{"section":5,"d":1,"t":"mc","q":"A wide, low table is harder to tip than a tall narrow one mainly because its CM projection:","o":["Is broader-based relative to height","Is higher","Is outside base","Adds mass"],"a":0},
{"section":5,"d":2,"t":"sa","q":"A block on a surface tips when vertical line through CM passes the edge of its:","a":["base"]},
{"section":5,"d":3,"t":"mc","q":"Raising the CM of a standing object (other things fixed) makes it:","o":["Less stable (tips sooner)","More stable always","Unaffected","Fall upward"],"a":0},
{"section":5,"d":4,"t":"mc","q":"A loaded truck with high cargo is more rollover-prone because cargo raises:","o":["Center of mass height","Total mass only","Wheel friction","Air drag"],"a":0},
{"section":5,"d":5,"t":"ms","q":"Which increase practical stability? Select all that apply.","o":["Lower CM","Wider base","Higher CM","Narrower base"],"a":[0,1]},
{"section":6,"d":1,"t":"mc","q":"A box on an incline begins to tip (before sliding) when the CM vertical passes:","o":["The downhill bottom edge","Uphill edge","Center of base","Top face center"],"a":0},
{"section":6,"d":2,"t":"sa","q":"A cube of side 2 m tips on its edge when tilted past angle arctan(1) in degrees. Give the angle.","a":45},
{"section":6,"d":3,"t":"mc","q":"A cone with wide base and low apex tips later than a tall cone because its CM is:","o":["Lower and better centered over base","Higher","Outside base","At apex"],"a":0},
{"section":6,"d":4,"t":"mc","q":"Tipping versus sliding on a rough incline: tipping occurs first if the required tip angle is less than the:","o":["Slide angle set by friction","Mass angle","Height angle","Gravity angle"],"a":0},
{"section":6,"d":5,"t":"mc","q":"A uniform block width b height h tips on incline angle theta when tan(theta) exceeds:","o":["b/h","h/b","1","b squared over h"],"a":0},
{"section":7,"d":1,"t":"mc","q":"Hanging a flat plate from two points and drawing plumb lines locates CM at their:","o":["Intersection","Midpoint of plate","Highest point","Support point"],"a":0},
{"section":7,"d":2,"t":"sa","q":"A freely suspended plate hangs with CM vertically below its suspension point along the:","a":["plumb line"]},
{"section":7,"d":3,"t":"mc","q":"Why hang from two different points? Because one plumb line gives only a:","o":["Line of possible CM positions","Single point","Horizontal line","Mass value"],"a":0},
{"section":7,"d":4,"t":"mc","q":"A three-dimensional irregular body CM is found experimentally by suspension along:","o":["Multiple planes (three suspensions)","A single vertical","Its longest edge","Gravity direction only once"],"a":0},
{"section":7,"d":5,"t":"ms","q":"Which fields use suspension/plumb-line CM location? Select all that apply.","o":["Vintage aircraft balancing","Sign fabrication","Satellite mass properties","Counting atoms"],"a":[0,1,2]},
{"section":8,"d":1,"t":"mc","q":"A standing adult CM is roughly at:","o":["55 percent of height (near pelvis)","Top of head","Knees","Feet"],"a":0},
{"section":8,"d":2,"t":"sa","q":"Give adult CM height as a percent of stature, approximately (number only).","a":["55","54","56"]},
{"section":8,"d":3,"t":"mc","q":"Raising arms overhead shifts a person CM:","o":["Upward slightly","Downward","Sideways only","Not at all"],"a":0},
{"section":8,"d":4,"t":"mc","q":"In a high jump Fosbury flop, the athlete arches so that CM passes:","o":["Below the bar while body passes over it","Exactly through the bar","Above the bar always","Underground"],"a":0},
{"section":8,"d":5,"t":"ms","q":"Which postures lower a standing CM? Select all that apply.","o":["Bending knees into a crouch","Extending arms fully overhead","Sitting down","Standing on tiptoe"],"a":[0,2]}
);
