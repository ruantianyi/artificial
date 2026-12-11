/*
 * Anthocyan lesson recommendation engine — hand-curated rules and tables.
 *
 * Loaded as a plain browser script (no modules, no build step). It defines
 * exactly one global:
 *
 *   window.LessonEngineRules = {
 *     struggleMap,      // learner struggle phrase -> suggested categories
 *     categoryAliases,  // alternate category spelling -> canonical category
 *     difficultyBias,   // per-category difficulty nudge in [-0.2, 0.2]
 *     subjectCurves     // per-subject favour weights by learner level
 *   }
 *
 * How the engine is expected to use these tables:
 *   - struggleMap keys are matched case-insensitively against free-text
 *     learner input (self-descriptions, quiz misses, search terms). Values
 *     are ordered: the first entry is the most likely remediation target,
 *     later entries are prerequisites or close neighbours worth offering.
 *   - categoryAliases canonicalises category strings coming from lesson
 *     cards, legacy data, or user input before comparison.
 *   - difficultyBias nudges a computed difficulty estimate up (positive)
 *     or down (negative) to reflect how abstract or forgiving a category
 *     typically is, beyond what lesson length alone suggests.
 *   - subjectCurves weights subjects per learner level so that, all else
 *     being equal, a novice is steered toward accessible entry points and
 *     an advanced learner toward depth. Weights lie in [0, 1]; 1.0 means
 *     "no penalty", lower values mean "defer unless specifically asked".
 *
 * Category names below prefer the exact canonical catalogue names
 * (Mechanics, Electromagnetism, Waves & Optics, Quantum, Relativity,
 * Algebra, Calculus, Organic Chemistry, Genetics, Programming, and so
 * on). A few niche strings are deliberately plausible-but-invented for
 * topics with no exact catalogue category yet; the engine matches
 * defensively, so an unmatched suggestion is harmless.
 */
window.LessonEngineRules = {
  struggleMap: {
    /* ---- Mathematics: number, symbol, and structure foundations ---- */
    "fractions": [
      "Algebra",
      "Arithmetic",
      "Statistics"
    ],
    "adding and subtracting fractions": [
      "Algebra",
      "Arithmetic"
    ],
    "decimals": [
      "Algebra",
      "Arithmetic",
      "Statistics"
    ],
    "percentages": [
      "Algebra",
      "Statistics",
      "Microeconomics"
    ],
    "ratios and proportions": [
      "Algebra",
      "Geometry",
      "Statistics"
    ],
    "negative numbers": [
      "Algebra",
      "Number Theory"
    ],
    "order of operations": [
      "Algebra",
      "Arithmetic"
    ],
    "exponents and roots": [
      "Algebra",
      "Number Theory",
      "Calculus"
    ],
    "logarithms": [
      "Algebra",
      "Calculus",
      "Physical Chemistry"
    ],
    "algebra basics": [
      "Algebra",
      "Arithmetic"
    ],
    "solving linear equations": [
      "Algebra",
      "Linear Algebra"
    ],
    "simultaneous equations": [
      "Algebra",
      "Linear Algebra"
    ],
    "quadratic equations": [
      "Algebra",
      "Calculus",
      "Geometry"
    ],
    "factoring polynomials": [
      "Algebra",
      "Number Theory"
    ],
    "inequalities": [
      "Algebra",
      "Calculus"
    ],
    "functions": [
      "Algebra",
      "Calculus",
      "Statistics"
    ],
    "graphing functions": [
      "Algebra",
      "Calculus",
      "Trigonometry"
    ],
    "sequences and series": [
      "Number Theory",
      "Discrete Math",
      "Calculus"
    ],
    "trigonometry basics": [
      "Trigonometry",
      "Geometry",
      "Calculus"
    ],
    "sine cosine and tangent": [
      "Trigonometry",
      "Waves & Optics",
      "Mechanics"
    ],
    "trig identities": [
      "Trigonometry",
      "Calculus",
      "Geometry"
    ],
    "the unit circle": [
      "Trigonometry",
      "Geometry",
      "Calculus"
    ],
    "radians and degrees": [
      "Trigonometry",
      "Geometry",
      "Waves & Optics"
    ],
    "triangles and pythagoras": [
      "Geometry",
      "Trigonometry",
      "Algebra"
    ],
    "angles and circle theorems": [
      "Geometry",
      "Trigonometry"
    ],
    "area and volume": [
      "Geometry",
      "Calculus",
      "Fluids"
    ],
    "coordinate geometry": [
      "Geometry",
      "Algebra",
      "Linear Algebra"
    ],
    "transformations and symmetry": [
      "Geometry",
      "Linear Algebra",
      "Visual Arts"
    ],
    "constructions and compass work": [
      "Geometry",
      "Trigonometry"
    ],
    "limits": [
      "Calculus",
      "Algebra",
      "Trigonometry"
    ],
    "derivatives": [
      "Calculus",
      "Algebra",
      "Mechanics"
    ],
    "differentiation rules": [
      "Calculus",
      "Algebra"
    ],
    "the chain rule": [
      "Calculus",
      "Algebra"
    ],
    "integrals": [
      "Calculus",
      "Algebra",
      "Mechanics"
    ],
    "integration techniques": [
      "Calculus",
      "Algebra",
      "Trigonometry"
    ],
    "areas under curves": [
      "Calculus",
      "Geometry",
      "Statistics"
    ],
    "related rates": [
      "Calculus",
      "Mechanics",
      "Geometry"
    ],
    "optimisation problems": [
      "Calculus",
      "Microeconomics",
      "Algebra"
    ],
    "rates of change": [
      "Calculus",
      "Mechanics",
      "Physical Chemistry"
    ],
    "differential equations": [
      "Calculus",
      "Linear Algebra",
      "Physical Chemistry"
    ],
    "probability basics": [
      "Statistics",
      "Discrete Math",
      "Algebra"
    ],
    "probability distributions": [
      "Statistics",
      "Calculus",
      "AI & Theory"
    ],
    "mean median and mode": [
      "Statistics",
      "Algebra"
    ],
    "standard deviation": [
      "Statistics",
      "Calculus"
    ],
    "graphs and data handling": [
      "Statistics",
      "Algebra",
      "Geography"
    ],
    "hypothesis testing": [
      "Statistics",
      "AI & Theory",
      "Philosophy of Science"
    ],
    "correlation and regression": [
      "Statistics",
      "Linear Algebra",
      "Macroeconomics"
    ],
    "sampling and surveys": [
      "Statistics",
      "Human Geography",
      "Macroeconomics"
    ],
    "vectors": [
      "Linear Algebra",
      "Mechanics",
      "Geometry"
    ],
    "matrices": [
      "Linear Algebra",
      "Algebra",
      "Discrete Math"
    ],
    "linear algebra": [
      "Linear Algebra",
      "Algebra",
      "Calculus"
    ],
    "eigenvalues and eigenvectors": [
      "Linear Algebra",
      "Calculus",
      "Quantum"
    ],
    "proofs": [
      "Discrete Math",
      "Number Theory",
      "Philosophy"
    ],
    "induction": [
      "Discrete Math",
      "Number Theory",
      "Algebra"
    ],
    "logic and sets": [
      "Discrete Math",
      "Philosophy",
      "AI & Theory"
    ],
    "graph theory": [
      "Discrete Math",
      "Algorithms",
      "Linear Algebra"
    ],
    "combinatorics and counting": [
      "Discrete Math",
      "Statistics",
      "Number Theory"
    ],
    "primes and divisibility": [
      "Number Theory",
      "Algebra",
      "Discrete Math"
    ],
    "modular arithmetic": [
      "Number Theory",
      "Discrete Math",
      "Systems"
    ],
    "complex numbers": [
      "Algebra",
      "Calculus",
      "Electromagnetism"
    ],
    "polar coordinates": [
      "Trigonometry",
      "Calculus",
      "Geometry"
    ],
    /* ---- Physics: motion, forces, energy, fields, and quanta ---- */
    "kinematics": [
      "Mechanics",
      "Algebra",
      "Calculus"
    ],
    "velocity and acceleration": [
      "Mechanics",
      "Calculus"
    ],
    "displacement time graphs": [
      "Mechanics",
      "Algebra",
      "Statistics"
    ],
    "projectile motion": [
      "Mechanics",
      "Trigonometry",
      "Calculus"
    ],
    "newtons laws": [
      "Mechanics",
      "Algebra"
    ],
    "free body diagrams": [
      "Mechanics",
      "Geometry",
      "Trigonometry"
    ],
    "friction": [
      "Mechanics",
      "Thermodynamics"
    ],
    "inclined planes": [
      "Mechanics",
      "Trigonometry"
    ],
    "circular motion": [
      "Mechanics",
      "Trigonometry",
      "Gravitation & Astrophysics"
    ],
    "centripetal force": [
      "Mechanics",
      "Gravitation & Astrophysics"
    ],
    "torque and rotation": [
      "Mechanics",
      "Geometry",
      "Calculus"
    ],
    "angular momentum": [
      "Mechanics",
      "Gravitation & Astrophysics",
      "Quantum"
    ],
    "momentum": [
      "Mechanics",
      "Relativity"
    ],
    "collisions": [
      "Mechanics",
      "Relativity"
    ],
    "conservation laws": [
      "Mechanics",
      "Thermodynamics",
      "Quantum"
    ],
    "work energy and power": [
      "Mechanics",
      "Thermodynamics",
      "Electromagnetism"
    ],
    "kinetic and potential energy": [
      "Mechanics",
      "Thermodynamics"
    ],
    "gravitation": [
      "Gravitation & Astrophysics",
      "Mechanics",
      "Calculus"
    ],
    "orbits and kepler": [
      "Gravitation & Astrophysics",
      "Mechanics",
      "Calculus"
    ],
    "escape velocity": [
      "Gravitation & Astrophysics",
      "Mechanics"
    ],
    "black holes": [
      "Gravitation & Astrophysics",
      "Relativity",
      "Astrophysics"
    ],
    "stars and stellar evolution": [
      "Astrophysics",
      "Gravitation & Astrophysics",
      "Thermodynamics"
    ],
    "the big bang and cosmology": [
      "Astrophysics",
      "Relativity",
      "Gravitation & Astrophysics"
    ],
    "thermodynamics": [
      "Thermodynamics",
      "Mechanics",
      "Physical Chemistry"
    ],
    "heat transfer": [
      "Thermodynamics",
      "Fluids",
      "Electromagnetism"
    ],
    "gas laws": [
      "Thermodynamics",
      "Physical Chemistry",
      "Fluids"
    ],
    "entropy": [
      "Thermodynamics",
      "Physical Chemistry",
      "Statistical Mechanics"
    ],
    "engines and efficiency": [
      "Thermodynamics",
      "Mechanics",
      "Fluids"
    ],
    "fluids and pressure": [
      "Fluids",
      "Mechanics",
      "Thermodynamics"
    ],
    "bernoulli and flow": [
      "Fluids",
      "Mechanics",
      "Calculus"
    ],
    "buoyancy": [
      "Fluids",
      "Mechanics"
    ],
    "viscosity and turbulence": [
      "Fluids",
      "Thermodynamics",
      "Calculus"
    ],
    "waves basics": [
      "Waves & Optics",
      "Trigonometry",
      "Mechanics"
    ],
    "sound waves": [
      "Waves & Optics",
      "Music",
      "Fluids"
    ],
    "light and optics": [
      "Waves & Optics",
      "Electromagnetism",
      "Quantum"
    ],
    "refraction": [
      "Waves & Optics",
      "Electromagnetism"
    ],
    "lenses and mirrors": [
      "Waves & Optics",
      "Geometry",
      "Trigonometry"
    ],
    "interference and diffraction": [
      "Waves & Optics",
      "Quantum",
      "Electromagnetism"
    ],
    "the photoelectric effect": [
      "Quantum",
      "Waves & Optics",
      "Electromagnetism"
    ],
    "electricity basics": [
      "Electromagnetism",
      "Algebra",
      "Mechanics"
    ],
    "circuits and ohm law": [
      "Electromagnetism",
      "Algebra",
      "Systems"
    ],
    "kirchhoff laws": [
      "Electromagnetism",
      "Linear Algebra",
      "Algebra"
    ],
    "series and parallel circuits": [
      "Electromagnetism",
      "Algebra"
    ],
    "capacitors and capacitors in circuits": [
      "Electromagnetism",
      "Calculus",
      "Systems"
    ],
    "resistors and resistivity": [
      "Electromagnetism",
      "Thermodynamics",
      "Physical Chemistry"
    ],
    "magnetism": [
      "Electromagnetism",
      "Mechanics",
      "Waves & Optics"
    ],
    "electromagnetic induction": [
      "Electromagnetism",
      "Calculus",
      "Waves & Optics"
    ],
    "motors and generators": [
      "Electromagnetism",
      "Mechanics",
      "Thermodynamics"
    ],
    "ac circuits": [
      "Electromagnetism",
      "Trigonometry",
      "Complex Numbers"
    ],
    "electromagnetic waves": [
      "Electromagnetism",
      "Waves & Optics",
      "Quantum"
    ],
    "quantum basics": [
      "Quantum",
      "Waves & Optics",
      "Electromagnetism"
    ],
    "wave particle duality": [
      "Quantum",
      "Waves & Optics",
      "Relativity"
    ],
    "uncertainty principle": [
      "Quantum",
      "Relativity",
      "Philosophy of Science"
    ],
    "schrodinger and atoms": [
      "Quantum",
      "Physical Chemistry",
      "Electromagnetism"
    ],
    "special relativity": [
      "Relativity",
      "Mechanics",
      "Quantum"
    ],
    "time dilation": [
      "Relativity",
      "Mechanics",
      "Philosophy"
    ],
    "e equals mc squared": [
      "Relativity",
      "Mechanics",
      "Quantum"
    ],
    "general relativity": [
      "Relativity",
      "Gravitation & Astrophysics",
      "Geometry"
    ],
    "dimensional analysis and units": [
      "Mechanics",
      "Algebra",
      "Physical Chemistry"
    ],
    "measurement and uncertainty": [
      "Statistics",
      "Physics",
      "Analytical Chemistry"
    ],
    /* ---- Chemistry: atoms, reactions, and analysis ---- */
    "atoms molecules and moles": [
      "Inorganic Chemistry",
      "Physical Chemistry",
      "Algebra"
    ],
    "the periodic table": [
      "Inorganic Chemistry",
      "Physical Chemistry",
      "Organic Chemistry"
    ],
    "chemical bonding": [
      "Inorganic Chemistry",
      "Physical Chemistry",
      "Quantum"
    ],
    "ionic and covalent bonds": [
      "Inorganic Chemistry",
      "Physical Chemistry"
    ],
    "stoichiometry": [
      "Inorganic Chemistry",
      "Algebra",
      "Analytical Chemistry"
    ],
    "balancing equations": [
      "Inorganic Chemistry",
      "Algebra",
      "Organic Chemistry"
    ],
    "acids bases and ph": [
      "Inorganic Chemistry",
      "Physical Chemistry",
      "Analytical Chemistry"
    ],
    "buffers and titration": [
      "Analytical Chemistry",
      "Inorganic Chemistry",
      "Physical Chemistry"
    ],
    "chemical equilibrium": [
      "Physical Chemistry",
      "Thermodynamics",
      "Calculus"
    ],
    "reaction rates and kinetics": [
      "Physical Chemistry",
      "Calculus",
      "Statistics"
    ],
    "electrochemistry": [
      "Physical Chemistry",
      "Electromagnetism",
      "Analytical Chemistry"
    ],
    "redox reactions": [
      "Inorganic Chemistry",
      "Physical Chemistry",
      "Electromagnetism"
    ],
    "thermochemistry": [
      "Physical Chemistry",
      "Thermodynamics",
      "Mechanics"
    ],
    "organic chemistry basics": [
      "Organic Chemistry",
      "Inorganic Chemistry",
      "Cell Biology"
    ],
    "hydrocarbons alkanes alkenes alkynes": [
      "Organic Chemistry",
      "Inorganic Chemistry"
    ],
    "functional groups": [
      "Organic Chemistry",
      "Biochemistry",
      "Analytical Chemistry"
    ],
    "naming organic compounds": [
      "Organic Chemistry",
      "Inorganic Chemistry"
    ],
    "isomerism": [
      "Organic Chemistry",
      "Physical Chemistry",
      "Geometry"
    ],
    "alcohols carbonyls and carboxylic acids": [
      "Organic Chemistry",
      "Biochemistry",
      "Analytical Chemistry"
    ],
    "aromatic chemistry": [
      "Organic Chemistry",
      "Physical Chemistry",
      "Quantum"
    ],
    "polymers": [
      "Organic Chemistry",
      "Physical Chemistry",
      "Materials Science"
    ],
    "analytical chemistry": [
      "Analytical Chemistry",
      "Statistics",
      "Physical Chemistry"
    ],
    "spectroscopy": [
      "Analytical Chemistry",
      "Waves & Optics",
      "Quantum"
    ],
    "chromatography": [
      "Analytical Chemistry",
      "Organic Chemistry",
      "Statistics"
    ],
    "laboratory techniques and safety": [
      "Analytical Chemistry",
      "Inorganic Chemistry",
      "Statistics"
    ],
    "biochemistry basics": [
      "Biochemistry",
      "Cell Biology",
      "Organic Chemistry"
    ],
    "enzymes": [
      "Biochemistry",
      "Cell Biology",
      "Physical Chemistry"
    ],
    "membranes and transport": [
      "Cell Biology",
      "Physiology",
      "Thermodynamics"
    ],
    /* ---- Biology: cells, heredity, ecosystems, bodies ---- */
    "cell structure and organelles": [
      "Cell Biology",
      "Biochemistry",
      "Genetics"
    ],
    "mitochondria and energy": [
      "Cell Biology",
      "Thermodynamics",
      "Physiology"
    ],
    "photosynthesis": [
      "Cell Biology",
      "Ecology",
      "Physical Chemistry"
    ],
    "cellular respiration": [
      "Cell Biology",
      "Biochemistry",
      "Physiology"
    ],
    "mitosis and meiosis": [
      "Cell Biology",
      "Genetics"
    ],
    "dna replication": [
      "Genetics",
      "Cell Biology",
      "Biochemistry"
    ],
    "transcription and translation": [
      "Genetics",
      "Cell Biology",
      "Biochemistry"
    ],
    "the genetic code": [
      "Genetics",
      "Cell Biology",
      "Discrete Math"
    ],
    "punnett squares": [
      "Genetics",
      "Statistics",
      "Cell Biology"
    ],
    "mendelian inheritance": [
      "Genetics",
      "Statistics",
      "Cell Biology"
    ],
    "genetic disorders": [
      "Genetics",
      "Physiology",
      "Cell Biology"
    ],
    "evolution and natural selection": [
      "Genetics",
      "Ecology",
      "Cell Biology"
    ],
    "speciation and adaptation": [
      "Ecology",
      "Genetics",
      "Geology"
    ],
    "food webs and ecosystems": [
      "Ecology",
      "Climate",
      "Cell Biology"
    ],
    "biodiversity and conservation": [
      "Ecology",
      "Climate",
      "Human Geography"
    ],
    "population biology": [
      "Ecology",
      "Statistics",
      "Genetics"
    ],
    "human anatomy systems": [
      "Physiology",
      "Cell Biology",
      "Biochemistry"
    ],
    "the heart and circulation": [
      "Physiology",
      "Fluids",
      "Cell Biology"
    ],
    "breathing and gas exchange": [
      "Physiology",
      "Fluids",
      "Cell Biology"
    ],
    "the nervous system": [
      "Physiology",
      "Electromagnetism",
      "Cell Biology"
    ],
    "digestion and nutrition": [
      "Physiology",
      "Biochemistry",
      "Cell Biology"
    ],
    "the immune system": [
      "Physiology",
      "Cell Biology",
      "Genetics"
    ],
    "hormones and homeostasis": [
      "Physiology",
      "Cell Biology",
      "Thermodynamics"
    ],
    "plant biology": [
      "Cell Biology",
      "Ecology",
      "Climate"
    ],
    "microbiology bacteria and viruses": [
      "Cell Biology",
      "Genetics",
      "Physiology"
    ],
    "biotechnology": [
      "Genetics",
      "Cell Biology",
      "Biochemistry"
    ],
    /* ---- Computer Science: code, systems, and theory ---- */
    "programming basics": [
      "Programming",
      "Algorithms",
      "Discrete Math"
    ],
    "variables conditionals loops": [
      "Programming",
      "Algorithms"
    ],
    "functions and modular code": [
      "Programming",
      "Algorithms",
      "Systems"
    ],
    "python syntax": [
      "Programming",
      "Algorithms",
      "Statistics"
    ],
    "debugging code": [
      "Programming",
      "Systems",
      "Algorithms"
    ],
    "reading error messages": [
      "Programming",
      "Systems"
    ],
    "objects and classes": [
      "Programming",
      "Systems",
      "Algorithms"
    ],
    "recursion": [
      "Algorithms",
      "Discrete Math",
      "Programming"
    ],
    "arrays and strings": [
      "Programming",
      "Algorithms",
      "Systems"
    ],
    "linked lists": [
      "Algorithms",
      "Systems",
      "Programming"
    ],
    "stacks and queues": [
      "Algorithms",
      "Systems",
      "Programming"
    ],
    "trees and graphs in code": [
      "Algorithms",
      "Discrete Math",
      "Programming"
    ],
    "sorting algorithms": [
      "Algorithms",
      "Statistics",
      "Discrete Math"
    ],
    "searching and binary search": [
      "Algorithms",
      "Discrete Math",
      "Programming"
    ],
    "big o complexity": [
      "Algorithms",
      "Discrete Math",
      "Calculus"
    ],
    "dynamic programming": [
      "Algorithms",
      "Discrete Math",
      "Programming"
    ],
    "greedy algorithms": [
      "Algorithms",
      "Microeconomics",
      "Discrete Math"
    ],
    "operating systems": [
      "Systems",
      "Programming",
      "AI & Theory"
    ],
    "processes threads and concurrency": [
      "Systems",
      "Programming",
      "Algorithms"
    ],
    "memory and pointers": [
      "Systems",
      "Programming",
      "Electromagnetism"
    ],
    "databases and sql": [
      "Systems",
      "Programming",
      "Statistics"
    ],
    "computer networks and the internet": [
      "Systems",
      "Electromagnetism",
      "Waves & Optics"
    ],
    "computer architecture": [
      "Systems",
      "Electromagnetism",
      "Programming"
    ],
    "artificial intelligence basics": [
      "AI & Theory",
      "Algorithms",
      "Statistics"
    ],
    "machine learning": [
      "AI & Theory",
      "Statistics",
      "Linear Algebra"
    ],
    "neural networks": [
      "AI & Theory",
      "Linear Algebra",
      "Physiology"
    ],
    "turing machines and computability": [
      "AI & Theory",
      "Discrete Math",
      "Philosophy"
    ],
    "cryptography": [
      "AI & Theory",
      "Number Theory",
      "Systems"
    ],
    "web development": [
      "Programming",
      "Systems",
      "Visual Arts"
    ],
    /* ---- Earth Science and Geography ---- */
    "plate tectonics": [
      "Geology",
      "Physical Geography",
      "Climate"
    ],
    "earthquakes and volcanoes": [
      "Geology",
      "Seismology",
      "Volcanology",
      "Physical Geography"
    ],
    "the rock cycle": [
      "Geology",
      "Mineralogy",
      "Petrology"
    ],
    "minerals and rocks": [
      "Mineralogy",
      "Petrology",
      "Geology"
    ],
    "fossils and deep time": [
      "Geology",
      "Deep Time",
      "Ecology"
    ],
    "erosion and weathering": [
      "Geology",
      "Physical Geography",
      "Fluids"
    ],
    "rivers and flooding": [
      "Physical Geography",
      "Hydrology",
      "Climate"
    ],
    "coasts and erosion": [
      "Physical Geography",
      "Coastal",
      "Oceans"
    ],
    "weather systems": [
      "Climate",
      "Atmosphere",
      "Meteorology"
    ],
    "climate change": [
      "Climate",
      "Atmosphere",
      "Economics"
    ],
    "the greenhouse effect": [
      "Climate",
      "Thermodynamics",
      "Physical Chemistry"
    ],
    "ocean currents and tides": [
      "Oceans",
      "Climate",
      "Fluids"
    ],
    "waves in the ocean": [
      "Oceans",
      "Waves & Optics",
      "Fluids"
    ],
    "the water cycle": [
      "Physical Geography",
      "Climate",
      "Hydrology"
    ],
    "maps contours and scale": [
      "Physical Geography",
      "Geometry",
      "Cartography"
    ],
    "gis and remote sensing": [
      "Human Geography",
      "Programming",
      "Statistics"
    ],
    "urbanisation and cities": [
      "Human Geography",
      "Urban",
      "Microeconomics"
    ],
    "population and migration": [
      "Human Geography",
      "Migration",
      "Demography",
      "Statistics"
    ],
    "development and inequality between countries": [
      "Human Geography",
      "Macroeconomics",
      "Development"
    ],
    "natural hazards risk": [
      "Natural Hazards",
      "Geology",
      "Climate",
      "Statistics"
    ],
    "deserts polar and extreme landscapes": [
      "Physical Geography",
      "Polar",
      "Climate"
    ],
    "soil formation": [
      "Physical Geography",
      "Soil Science",
      "Ecology"
    ],
    /* ---- History, Economics, and the humanities ---- */
    "essay writing": [
      "Literature",
      "Modern History",
      "Philosophy"
    ],
    "thesis statements and structure": [
      "Literature",
      "Philosophy",
      "Modern History"
    ],
    "historical sources and evidence": [
      "Modern History",
      "Ancient History",
      "Historiography"
    ],
    "dates and timelines": [
      "Ancient History",
      "Medieval History",
      "Modern History"
    ],
    "ancient greece and rome": [
      "Ancient History",
      "Classical Greece",
      "Ancient Rome",
      "Philosophy"
    ],
    "ancient egypt and the near east": [
      "Ancient History",
      "Ancient Near East",
      "Visual Arts"
    ],
    "medieval castles knights and feudalism": [
      "Medieval History",
      "Medieval Europe",
      "Byzantine Empire"
    ],
    "the renaissance and reformation": [
      "Modern History",
      "Renaissance",
      "Reformation",
      "Visual Arts"
    ],
    "revolutions and independence": [
      "Modern History",
      "Atlantic Revolutions",
      "Americas",
      "Imperialism"
    ],
    "world war i and ii": [
      "Modern History",
      "World War I",
      "20th Century",
      "Data"
    ],
    "the cold war": [
      "Modern History",
      "20th Century",
      "Global History"
    ],
    "empires and imperialism": [
      "Imperialism",
      "Modern History",
      "Global History"
    ],
    "decolonisation": [
      "Decolonization",
      "Modern History",
      "Human Geography"
    ],
    "china india and asia": [
      "Asian History",
      "East Asia",
      "Imperial China",
      "Mughal India"
    ],
    "supply and demand": [
      "Microeconomics",
      "Algebra",
      "Statistics"
    ],
    "elasticity": [
      "Microeconomics",
      "Calculus",
      "Algebra"
    ],
    "market structures monopoly competition": [
      "Microeconomics",
      "Industrial Organization",
      "Law & Economics"
    ],
    "market failure and externalities": [
      "Microeconomics",
      "Policy",
      "Environmental"
    ],
    "gdp growth and development": [
      "Macroeconomics",
      "Development",
      "Statistics"
    ],
    "inflation": [
      "Macroeconomics",
      "Monetary Economics",
      "Statistics"
    ],
    "unemployment": [
      "Macroeconomics",
      "Labor Economics",
      "Labor Markets"
    ],
    "monetary policy and central banks": [
      "Macroeconomics",
      "Monetary Economics",
      "International Finance"
    ],
    "fiscal policy government spending taxes": [
      "Macroeconomics",
      "Public Finance",
      "Policy"
    ],
    "international trade": [
      "Macroeconomics",
      "International Trade",
      "Economic Geography"
    ],
    "behavioural economics": [
      "Behavioral",
      "Microeconomics",
      "Statistics",
      "Decision Science"
    ],
    "spanish subjunctive": [
      "Literature",
      "Languages",
      "Grammar"
    ],
    "french verbs and tenses": [
      "Literature",
      "Languages",
      "Grammar"
    ],
    "vocabulary building": [
      "Literature",
      "Languages",
      "Epistemology"
    ],
    "reading comprehension": [
      "Literature",
      "Philosophy",
      "History"
    ],
    "algebra word problems in prose": [
      "Algebra",
      "Literature",
      "Statistics"
    ],
    "shakespeare language": [
      "Literature",
      "Drama",
      "Classics"
    ],
    "poetry analysis and literary devices": [
      "Literature",
      "Poetry",
      "Counterculture Poetry"
    ],
    "the novel and narrative structure": [
      "Literature",
      "Novel",
      "Modernist Novel",
      "American Novel"
    ],
    "gothic horror and mystery fiction": [
      "Gothic & Horror",
      "Mystery & Detection",
      "Gothic & Mystery",
      "Literature"
    ],
    "philosophy arguments": [
      "Philosophy",
      "Ethics",
      "Metaphysics",
      "Epistemology"
    ],
    "logic fallacies": [
      "Philosophy",
      "Ethics and Logic",
      "Discrete Math"
    ],
    "ethics dilemmas": [
      "Ethics",
      "Philosophy",
      "Political Philosophy"
    ],
    "ancient philosophy plato aristotle": [
      "Ancient Philosophy",
      "Hellenistic Philosophy",
      "Philosophy",
      "Classical Greece"
    ],
    "existentialism": [
      "Existentialism",
      "Modern Philosophy",
      "Literature"
    ],
    "art history movements": [
      "Visual Arts",
      "Modern Art",
      "Abstract Art",
      "Baroque"
    ],
    "drawing perspective and proportion": [
      "Visual Arts",
      "Geometry",
      "Trigonometry"
    ],
    "colour theory and composition": [
      "Visual Arts",
      "Waves & Optics",
      "Abstract Art"
    ],
    "photography basics": [
      "Photography",
      "Visual Arts",
      "Waves & Optics"
    ],
    "film language": [
      "Film",
      "Visual Arts",
      "Literature"
    ],
    "music theory notes chords scales": [
      "Music",
      "Theory",
      "Classical"
    ],
    "rhythm and sight reading": [
      "Music",
      "Theory",
      "Statistics"
    ],
    "jazz improvisation": [
      "Jazz",
      "Music",
      "Theory"
    ],
    "exam technique and revision": [
      "Statistics",
      "Algebra",
      "Literature"
    ],
    "memorising facts and formulas": [
      "Algebra",
      "Inorganic Chemistry",
      "Ancient History"
    ],
    "note taking and summarising": [
      "Literature",
      "Statistics",
      "Modern History"
    ],
    "time management for study": [
      "Decision Science",
      "Statistics",
      "Economics"
    ],
    "answer writing under time pressure": [
      "Literature",
      "Modern History",
      "Philosophy"
    ],
    "interpreting graphs in exams": [
      "Statistics",
      "Algebra",
      "Geography"
    ],
    "units conversions and estimation": [
      "Mechanics",
      "Algebra",
      "Physical Chemistry"
    ],
    "significant figures": [
      "Statistics",
      "Analytical Chemistry",
      "Mechanics"
    ]
  },
  /*
   * Alternate spellings and legacy labels -> canonical catalogue category.
   * Keys are matched defensively (case, spacing, and punctuation folded by
   * the engine); values must be exact canonical names.
   */
  categoryAliases: {
    "Waves and Optics": "Waves & Optics",
    "wave optics": "Waves & Optics",
    "optics": "Waves & Optics",
    "optics and waves": "Waves & Optics",
    "Electromagnetics": "Electromagnetism",
    "electromagnetic theory": "Electromagnetism",
    "E&M": "Electromagnetism",
    "EM field theory": "Electromagnetism",
    "Classical Mechanics": "Mechanics",
    "newtonian mechanics": "Mechanics",
    "Newtonian Dynamics": "Mechanics",
    "Gravitation and Astrophysics": "Gravitation & Astrophysics",
    "astrophysics and gravitation": "Gravitation & Astrophysics",
    "orbital mechanics": "Gravitation & Astrophysics",
    "Thermal Physics": "Thermodynamics",
    "heat and thermodynamics": "Thermodynamics",
    "Fluid Mechanics": "Fluids",
    "fluid dynamics": "Fluids",
    "Quantum Mechanics": "Quantum",
    "quantum physics": "Quantum",
    "Relativity Theory": "Relativity",
    "special relativity": "Relativity",
    "general relativity": "Relativity",
    "Einstein relativity": "Relativity",
    "Elementary Algebra": "Algebra",
    "algebra foundations": "Algebra",
    "Trigonometry and Triangles": "Trigonometry",
    "trig": "Trigonometry",
    "Analytic Geometry": "Geometry",
    "Euclidean Geometry": "Geometry",
    "Differential and Integral Calculus": "Calculus",
    "calculus foundations": "Calculus",
    "Statistics and Probability": "Statistics",
    "probability and statistics": "Statistics",
    "stats": "Statistics",
    "Linear Algebra and Matrices": "Linear Algebra",
    "matrix algebra": "Linear Algebra",
    "Discrete Mathematics": "Discrete Math",
    "discrete mathematics and logic": "Discrete Math",
    "Number Theory and Primes": "Number Theory",
    "modular arithmetic and primes": "Number Theory",
    "Phys Chem": "Physical Chemistry",
    "physical chemistry and thermodynamics": "Physical Chemistry",
    "Org Chem": "Organic Chemistry",
    "organic chemistry and hydrocarbons": "Organic Chemistry",
    "Inorganic Chem": "Inorganic Chemistry",
    "Analytical Chem": "Analytical Chemistry",
    "analytical methods": "Analytical Chemistry",
    "Cellular Biology": "Cell Biology",
    "molecular and cell biology": "Cell Biology",
    "Heredity and Genetics": "Genetics",
    "genetics and inheritance": "Genetics",
    "Ecology and Ecosystems": "Ecology",
    "ecosystems ecology": "Ecology",
    "Human Physiology": "Physiology",
    "anatomy and physiology": "Physiology",
    "Computer Programming": "Programming",
    "coding and programming": "Programming",
    "programming languages": "Programming",
    "Algorithms and Data Structures": "Algorithms",
    "data structures": "Algorithms",
    "Computer Systems": "Systems",
    "operating systems and architecture": "Systems",
    "Artificial Intelligence": "AI & Theory",
    "AI and machine learning": "AI & Theory",
    "a.i. theory": "AI & Theory",
    "Earth Geology": "Geology",
    "geology and earth history": "Geology",
    "Climate and Atmosphere": "Climate",
    "climatology and climate change": "Climate",
    "Ocean Science": "Oceans",
    "oceans and seas": "Oceans",
    "History of the Ancient World": "Ancient History",
    "ancient history and antiquity": "Ancient History",
    "Medieval Studies": "Medieval History",
    "history of the middle ages": "Medieval History",
    "Modern World History": "Modern History",
    "contemporary history": "Modern History",
    "Micro Economics": "Microeconomics",
    "microeconomic theory": "Microeconomics",
    "Macro Economics": "Macroeconomics",
    "macroeconomic policy": "Macroeconomics",
    "Philosophy and Thought": "Philosophy",
    "philosophy and ethics": "Philosophy",
    "Literature and Fiction": "Literature",
    "english literature": "Literature",
    "Fine Art": "Visual Arts",
    "visual arts and painting": "Visual Arts",
    "Music Theory and Performance": "Music",
    "music and composition": "Music",
    "Art and Music": "Visual Arts",
    "Physical Geography and Landforms": "Physical Geography",
    "Human Geography and Society": "Human Geography",
    "geography human and physical": "Physical Geography"
  },
  /*
   * Per-category difficulty nudges added to the estimate derived from
   * lesson length and prerequisites. Positive means "typically harder
   * than length alone suggests" (abstract, proof-heavy, counterintuitive);
   * negative means "more forgiving" (descriptive, concrete, example-led).
   * Every value lies in [-0.2, 0.2]. Unlisted categories get 0.
   */
  difficultyBias: {
    "Mechanics": 0.02,
    "Electromagnetism": 0.12,
    "Gravitation & Astrophysics": 0.10,
    "Thermodynamics": 0.08,
    "Fluids": 0.04,
    "Waves & Optics": 0.05,
    "Quantum": 0.17,
    "Relativity": 0.18,
    "Algebra": -0.04,
    "Trigonometry": 0.03,
    "Calculus": 0.12,
    "Geometry": 0.02,
    "Statistics": 0.05,
    "Astrophysics": 0.11,
    "Linear Algebra": 0.13,
    "Discrete Math": 0.10,
    "Number Theory": 0.14,
    "Physical Chemistry": 0.11,
    "Organic Chemistry": 0.07,
    "Inorganic Chemistry": -0.03,
    "Analytical Chemistry": 0.03,
    "Cell Biology": -0.02,
    "Genetics": 0.04,
    "Ecology": -0.04,
    "Physiology": -0.01,
    "Programming": 0.03,
    "Algorithms": 0.09,
    "Systems": 0.07,
    "AI & Theory": 0.13,
    "Geology": -0.03,
    "Climate": 0.02,
    "Oceans": -0.05,
    "Ancient History": 0.01,
    "Medieval History": -0.01,
    "Modern History": 0.00,
    "Physical Geography": -0.04,
    "Human Geography": -0.02,
    "Microeconomics": 0.06,
    "Macroeconomics": 0.05,
    "Philosophy": 0.09,
    "Literature": 0.02,
    "Visual Arts": -0.06,
    "Music": -0.03,
    "Aesthetics": 0.10,
    "Polar": -0.04,
    "Human": -0.02,
    "Physical": -0.03,
    "Development": 0.05,
    "Revolutions": 0.02,
    "Deep Time": 0.06,
    "Gothic & Horror": -0.05,
    "Hydrology": 0.00,
    "East Asia": 0.03,
    "20th Century": 0.01,
    "Epistemology": 0.12,
    "Public Finance": 0.03,
    "Drama": 0.00,
    "Ancient Philosophy": 0.08,
    "Abstract Art": 0.06,
    "Mystery & Detection": -0.06,
    "Americas": 0.01,
    "Medieval Philosophy": 0.11,
    "Ethics and Logic": 0.09,
    "Classical Greece": 0.03,
    "Global History": 0.02,
    "Atmosphere": 0.04,
    "Natural Hazards": -0.02,
    "Islamic Thought": 0.09,
    "Baroque": 0.01,
    "Counterculture Poetry": 0.05,
    "Romantic": -0.02,
    "Decision Science": 0.10,
    "Metaphysics": 0.14,
    "Gothic Horror": -0.05,
    "Novel": -0.02,
    "Buddhist Thought": 0.08,
    "Byzantine Empire": 0.04,
    "Monetary Economics": 0.09,
    "Medieval": 0.02,
    "Short Fiction": -0.04,
    "Climatology": 0.03,
    "Coastal": -0.03,
    "Ethics": 0.07,
    "Modern Art": 0.02,
    "Decolonization": 0.04,
    "Modern Philosophy": 0.10,
    "Geomorphology": 0.02,
    "Classic Fiction": -0.03,
    "Early Modern Europe": 0.04,
    "Dystopian Fiction": -0.01,
    "Seismology": 0.05,
    "Law & Economics": 0.08,
    "Labor Economics": 0.06,
    "Behavioral": 0.07,
    "Economic": 0.03,
    "Gothic & Mystery": -0.05,
    "Poetry": 0.00,
    "Policy": 0.02,
    "Classics": 0.04,
    "Hellenistic Philosophy": 0.09,
    "International Finance": 0.09,
    "World War I": 0.01,
    "Southern Modernism": 0.05,
    "Film": -0.02,
    "Finance": 0.06,
    "Environmental": 0.03,
    "Logic and Language": 0.11,
    "Latin American Boom": 0.03,
    "Strategy": 0.07,
    "Political": 0.05,
    "Energy & Resources": 0.03,
    "Hydrogeology": 0.05,
    "Atlantic Revolutions": 0.03,
    "Imperial China": 0.04,
    "Applied": 0.06,
    "Logic & History": 0.09,
    "Phenomenology": 0.13,
    "American Modernism": 0.04,
    "History": 0.00,
    "Weather": -0.03,
    "Volcanology": 0.01,
    "Economic Geography": 0.03,
    "Economic History": 0.04,
    "Micro Theory": 0.12,
    "International Trade": 0.06,
    "Jazz": 0.02,
    "Modernist Novel": 0.06,
    "Existentialism": 0.10,
    "Philosophy of Science": 0.11,
    "Labor Markets": 0.05,
    "Magical Realism": 0.03,
    "Cartography": -0.02,
    "Medieval Europe": 0.01,
    "Asian History": 0.03,
    "American Novel": 0.00,
    "Ancient Near East": 0.03,
    "Petrology": 0.05,
    "Migration": 0.01,
    "Epic": -0.01,
    "Mineralogy": -0.01,
    "Classical": 0.02,
    "Mughal India": 0.03,
    "Theory": 0.08,
    "Modern Europe": 0.02,
    "Environmental Geography": 0.02,
    "Technical": 0.06,
    "Speculative Fiction": -0.03,
    "Ottoman Empire": 0.03,
    "Photography": -0.04,
    "Cultural": 0.03,
    "Earth Science": -0.02,
    "Industrial Organization": 0.09,
    "Late Antiquity": 0.05,
    "Political Geography": 0.04,
    "Contemporary": 0.01,
    "Demography": 0.03,
    "Postcolonial": 0.04,
    "Print Revolution": 0.04,
    "Political Philosophy": 0.09,
    "Reformation": 0.03,
    "Renaissance": 0.01,
    "Ancient Rome": 0.02,
    "Ethics & Aesthetics": 0.10,
    "Imperialism": 0.04,
    "Stratigraphy": 0.04,
    "Urban": -0.01,
    "Soil Science": -0.01,
    "Atmospheric Science": 0.06,
    "Early Modern Empires": 0.04,
    "Applied Micro": 0.10,
    "American Literature": 0.01,
    "Severe Weather": -0.01,
    "Ecosystems": -0.03,
    "Fantasy": -0.05,
    "Meteorology": 0.02,
    "Biochemistry": 0.08,
    "Statistical Mechanics": 0.15,
    "Materials Science": 0.06,
    "Arithmetic": -0.10,
    "Historiography": 0.09,
    "Languages": -0.02,
    "Grammar": -0.01,
    "Physics": 0.03,
    "Geography": -0.03,
    "Economics": 0.03,
    "Data": 0.04,
    "Complex Numbers": 0.07
  },
  /*
   * How strongly to favour each subject at each learner level.
   * novice = first encounters, needs concrete entry points and quick wins.
   * intermediate = has foundations, ready for connected depth.
   * advanced = seeks abstraction, proof, and research-style difficulty.
   * Values in [0, 1]; 1.0 = favour fully, 0 = defer unless asked for.
   * Quantitative subjects ramp up steeply; humane subjects stay accessible
   * at every level while still rewarding depth at the top end.
   */
  subjectCurves: {
    "Physics": {
      "novice": 0.55,
      "intermediate": 0.85,
      "advanced": 1.00
    },
    "Mathematics": {
      "novice": 0.60,
      "intermediate": 0.90,
      "advanced": 1.00
    },
    "Chemistry": {
      "novice": 0.65,
      "intermediate": 0.85,
      "advanced": 0.95
    },
    "Biology": {
      "novice": 0.85,
      "intermediate": 0.85,
      "advanced": 0.90
    },
    "Computer Science": {
      "novice": 0.75,
      "intermediate": 0.95,
      "advanced": 1.00
    },
    "Earth Science": {
      "novice": 0.85,
      "intermediate": 0.80,
      "advanced": 0.85
    },
    "History": {
      "novice": 0.75,
      "intermediate": 0.85,
      "advanced": 0.95
    },
    "Geography": {
      "novice": 0.85,
      "intermediate": 0.80,
      "advanced": 0.85
    },
    "Economics": {
      "novice": 0.60,
      "intermediate": 0.85,
      "advanced": 0.95
    },
    "Philosophy": {
      "novice": 0.50,
      "intermediate": 0.80,
      "advanced": 1.00
    },
    "Literature": {
      "novice": 0.80,
      "intermediate": 0.85,
      "advanced": 0.90
    },
    "Art & Music": {
      "novice": 0.90,
      "intermediate": 0.80,
      "advanced": 0.85
    }
  }
};
