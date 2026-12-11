/* Anthocyan AI 8.1 composition database expansion.
 * Merged into KNOWLEDGE_GRAPH by 8.3.html at startup (see merge hook after the
 * Object.assign block). 82 new topical domains plus extra paragraphs for the 16
 * built-in domains, extra essay frames, and extra chat responses.
 * Counts: ~590 new substantive paragraphs on top of ~140 built-in ones. */
(function () {
  'use strict';
  var EXTRA = {
    linear_algebra: {
      tags: ["linear algebra", "matrices", "vectors", "eigenvalues", "linear transformations", "vector spaces", "determinants", "matrix"],
      paragraphs: [
        "Linear algebra studies vector spaces and the linear maps between them, giving engineers a compact language for multidimensional problems.",
        "Matrix multiplication encodes composition of linear transformations, which is why graphics pipelines chain rotations, scalings, and projections as matrix products.",
        "Solving linear systems by Gaussian elimination reveals whether solutions are unique, infinite, or nonexistent through the rank of the coefficient matrix.",
        "Eigenvalues and eigenvectors expose the natural axes of a transformation, underpinning vibration analysis, PageRank, and quantum observables.",
        "Orthogonality and projections lead to least-squares fitting, the workhorse that turns noisy measurements into best-fit models.",
        "Determinants measure how a transformation scales volume, with a zero determinant flagging a collapse onto a lower-dimensional subspace."
      ]
    },
    calculus_analysis: {
      tags: ["calculus", "derivatives", "integrals", "limits", "series", "differentiation", "integration", "taylor", "continuity"],
      paragraphs: [
        "Calculus formalizes change and accumulation through limits, the shared foundation of derivatives and integrals.",
        "The derivative measures instantaneous rate of change, turning position data into velocity and velocity into acceleration.",
        "Definite integrals accumulate quantities over intervals, computing areas, volumes, work, and probability mass with one unified operation.",
        "The fundamental theorem of calculus binds differentiation and integration as inverse operations, which is why antiderivatives evaluate accumulated change.",
        "Taylor series approximate smooth functions by polynomials, and the remainder term quantifies exactly how far the approximation can be trusted.",
        "Multivariable calculus extends these tools with gradients, divergence, and curl, the vocabulary of fields in physics and optimization."
      ]
    },
    probability_statistics: {
      tags: ["probability", "statistics", "distributions", "bayes", "hypothesis testing", "regression", "variance", "sampling", "random"],
      paragraphs: [
        "Probability theory assigns numbers to uncertainty through axioms that keep beliefs consistent when evidence arrives.",
        "Random variables and their distributions compress repeatable chance processes into formulas for means, spreads, and tail risks.",
        "Bayes rule updates prior beliefs with observed data, forming the backbone of spam filters, medical testing, and tracking algorithms.",
        "Hypothesis testing frames decisions as controlled gambles, balancing false alarms against missed detections with significance levels.",
        "Regression models tease apart how explanatory variables move a response, while residual analysis checks whether the model earns that trust.",
        "The law of large numbers and the central limit theorem explain why averages stabilize and why bell curves appear across science."
      ]
    },
    discrete_math: {
      tags: ["discrete", "combinatorics", "graph theory", "logic", "recursion", "sets", "proofs", "counting", "induction"],
      paragraphs: [
        "Discrete mathematics studies countable structures, the exact material that computers manipulate.",
        "Combinatorics counts arrangements without listing them, answering how many passwords, routes, or committees a system must handle.",
        "Graph theory models relationships as vertices and edges, powering maps, networks, scheduling, and dependency resolution.",
        "Propositional and predicate logic give precise rules for valid inference, which hardware verification and databases rely on daily.",
        "Mathematical induction proves statements over infinite sequences by chaining a base case to an inductive step.",
        "Recurrence relations describe recursive processes, and solving them predicts the running time of divide-and-conquer algorithms."
      ]
    },
    number_theory: {
      tags: ["number theory", "primes", "modular arithmetic", "divisibility", "cryptography", "diophantine", "factorization", "gcd"],
      paragraphs: [
        "Number theory investigates the integers, where deceptively simple questions hide extraordinary depth.",
        "Prime numbers are the multiplicative atoms of arithmetic, and the fundamental theorem guarantees every integer factors uniquely into them.",
        "Modular arithmetic wraps numbers around a clock face, turning divisibility questions into clean algebraic calculations.",
        "The Euclidean algorithm computes greatest common divisors with remarkable speed, and extended versions solve linear congruences.",
        "Fermat and Euler theorems constrain powers modulo primes, results that RSA encryption converts into practical security.",
        "Diophantine equations ask for integer solutions to polynomial equations, a pursuit that built modern algebra and digital signatures."
      ]
    },
    algorithms_data: {
      tags: ["algorithms", "data structures", "sorting", "searching", "complexity", "big-o", "trees", "graphs", "hashing", "dynamic programming"],
      paragraphs: [
        "Algorithms are precise recipes whose correctness and cost can both be analyzed before a single run.",
        "Big-O notation classifies growth rates so engineers can predict which solution survives when inputs grow a thousandfold.",
        "Sorting algorithms expose the tradeoff between simplicity and speed, with quicksort, mergesort, and heapsort suited to different constraints.",
        "Hash tables deliver near-constant lookups by scattering keys uniformly, at the cost of careful collision handling.",
        "Trees and graphs organize hierarchical and networked data, supporting everything from file systems to route planners.",
        "Dynamic programming trades memory for speed by caching subproblem answers, cracking optimization tasks that brute force cannot touch."
      ]
    },
    machine_learning: {
      tags: ["machine learning", "neural networks", "deep learning", "regression", "classification", "training", "overfitting", "features", "supervised", "gradient descent"],
      paragraphs: [
        "Machine learning fits functions to data so computers can predict outcomes they were never explicitly programmed to compute.",
        "Supervised learning pairs inputs with labels, teaching models to classify images or forecast prices from historical examples.",
        "Gradient descent tunes millions of parameters by following the slope of a loss function downhill, one batch at a time.",
        "Overfitting happens when a model memorizes noise instead of patterns, which validation splits and regularization are designed to expose and tame.",
        "Neural networks stack simple nonlinear units into deep architectures that learn hierarchical features from raw pixels, waveforms, and text.",
        "Evaluation discipline matters as much as architecture, since leaky test sets and shifting distributions silently invalidate impressive scores."
      ]
    },
    cryptography: {
      tags: ["cryptography", "encryption", "hashing", "rsa", "keys", "signatures", "ciphers", "security", "tls", "authentication"],
      paragraphs: [
        "Cryptography turns hard mathematical problems into practical guarantees of secrecy and authenticity.",
        "Symmetric ciphers like AES encrypt bulk data with a single shared key at speeds hardware can barely notice.",
        "Public-key systems split keys into published and secret halves, solving key distribution for open networks.",
        "Hash functions fingerprint data into short digests, making tampering evident and password storage safer when salted.",
        "Digital signatures bind a message to a private key so anyone can verify authorship without being able to forge it.",
        "Real security comes from protocols, not just primitives, which is why TLS negotiates ciphersuites and rotates session keys."
      ]
    },
    computer_networks: {
      tags: ["networks", "internet", "tcp", "ip", "routing", "packets", "dns", "http", "latency", "bandwidth", "protocols"],
      paragraphs: [
        "Computer networks move data as packets that hop independently across shared links toward their destination.",
        "Layering separates concerns so physical cables, routing, transport, and applications can evolve without breaking each other.",
        "IP addressing and routing decide where each packet goes next, scaling to billions of devices through hierarchical aggregation.",
        "TCP adds reliability on top of lossy links with acknowledgments, retransmission, and congestion control that probes for fair share.",
        "DNS translates human names to machine addresses through a distributed hierarchy tuned for caching and resilience.",
        "Latency and bandwidth constrain different workloads, which is why gaming chases milliseconds while backups chase megabytes per second."
      ]
    },
    operating_systems: {
      tags: ["operating systems", "processes", "threads", "memory", "scheduling", "filesystems", "kernels", "virtual memory", "concurrency"],
      paragraphs: [
        "Operating systems multiplex finite hardware among competing programs while preserving isolation and fairness.",
        "Processes give each program a private address space, while threads share memory for cheap parallel cooperation.",
        "Schedulers decide which runnable task owns each core, balancing responsiveness against throughput with priorities and quanta.",
        "Virtual memory presents every process with a vast private space, paging data between RAM and storage transparently.",
        "Filesystems name, protect, and organize persistent bytes, journaling changes so crashes lose little and corrupt less.",
        "Concurrency primitives like locks, semaphores, and message queues let parallel tasks coordinate without corrupting shared state."
      ]
    },
    databases: {
      tags: ["databases", "sql", "queries", "indexes", "transactions", "normalization", "nosql", "tables", "joins"],
      paragraphs: [
        "Databases store shared facts with guarantees that files alone cannot offer: durability, consistency, and concurrent access.",
        "Relational tables organize data into rows and columns, and SQL joins reassemble related rows without duplicating them.",
        "Indexes trade write overhead and storage for dramatically faster lookups on selective queries.",
        "Transactions group changes atomically so concurrent users never observe half-written business operations.",
        "Normalization removes redundancy by splitting tables along true dependencies, while careful denormalization buys read speed back.",
        "NoSQL systems relax relational constraints to scale horizontally, choosing availability or partition tolerance per workload."
      ]
    },
    software_engineering: {
      tags: ["software engineering", "testing", "refactoring", "version control", "agile", "design patterns", "debugging", "code review", "architecture"],
      paragraphs: [
        "Software engineering treats code as a long-lived asset whose future readers matter as much as its current behavior.",
        "Version control records every change as a reviewable history, making collaboration and rollback routine rather than heroic.",
        "Automated tests encode expected behavior so refactoring stays safe as systems grow past what one mind can hold.",
        "Design patterns name proven solutions to recurring structure problems, giving teams a shared vocabulary for tradeoffs.",
        "Code review catches defects and spreads ownership, which is why its tone and checklists shape engineering culture.",
        "Architecture decisions allocate complexity deliberately, because every shortcut compounds interest until someone pays it down."
      ]
    },
    robotics: {
      tags: ["robotics", "robots", "kinematics", "sensors", "actuators", "control", "path planning", "ros", "automation"],
      paragraphs: [
        "Robotics fuses sensing, computation, and actuation so machines can work in an uncertain physical world.",
        "Forward kinematics maps joint angles to end-effector poses, while inverse kinematics runs that map backwards for reaching.",
        "Sensors such as encoders, lidars, and cameras report partial truths that filters combine into usable state estimates.",
        "Feedback controllers compare desired and measured motion many times per second, correcting drift before it compounds.",
        "Path planning searches configuration space for collision-free routes, balancing optimality against real-time deadlines.",
        "Manipulation and locomotion meet at contact physics, where friction and compliance decide whether a grasp holds or slips."
      ]
    },
    computer_graphics: {
      tags: ["graphics", "rendering", "shaders", "ray tracing", "rasterization", "3d", "meshes", "textures", "animation"],
      paragraphs: [
        "Computer graphics converts geometric descriptions into images through pipelines tuned for parallelism.",
        "Rasterization projects triangles to pixels at blazing speed, the foundation of real-time games and interfaces.",
        "Shaders are small programs that run per vertex or pixel, bending lighting, texture, and shape to artistic intent.",
        "Ray tracing simulates light paths for reflections and shadows that rasterization can only approximate.",
        "Meshes, textures, and materials separate shape from appearance so artists can iterate on each independently.",
        "Animation interpolates keyframes and simulates cloth, fluids, and crowds to make still geometry feel alive."
      ]
    },
    classical_mechanics: {
      tags: ["mechanics", "newton", "kinematics", "dynamics", "momentum", "torque", "friction", "projectiles", "rotation"],
      paragraphs: [
        "Classical mechanics predicts how pushes and pulls move matter, from falling apples to orbiting stations.",
        "Newton laws link force to acceleration, making free-body diagrams the essential first step of any analysis.",
        "Kinematics describes motion geometrically, while dynamics explains it through forces and torques.",
        "Conservation of momentum and energy shortcuts many problems, revealing outcomes without tracking every instant.",
        "Rotational motion mirrors translation with torque, inertia, and angular momentum playing parallel roles.",
        "Friction and drag complicate ideal models, which is why engineers calibrate theory against measured coefficients."
      ]
    },
    electromagnetism: {
      tags: ["electromagnetism", "electricity", "magnetism", "maxwell", "circuits", "fields", "induction", "capacitors", "current"],
      paragraphs: [
        "Electromagnetism unifies electric and magnetic phenomena as two faces of one field.",
        "Charges source electric fields while currents and changing electric fields source magnetic ones.",
        "Maxwell equations compactly state how fields diverge, curl, and propagate as waves at light speed.",
        "Circuits apply these laws in lumped form, where resistors, capacitors, and inductors shape currents and voltages.",
        "Electromagnetic induction converts motion into voltage, the principle behind generators and transformers.",
        "Shielding, grounding, and impedance control decide whether a design passes from schematic to working hardware."
      ]
    },
    thermodynamics_statmech: {
      tags: ["thermodynamics", "entropy", "heat", "temperature", "engines", "statistical mechanics", "carnot", "energy"],
      paragraphs: [
        "Thermodynamics governs energy in bulk, setting hard limits no clever device can evade.",
        "Temperature measures the average kinetic energy of particles, while heat is energy flowing down temperature gradients.",
        "The first law is energy bookkeeping: heat in minus work out equals the change in stored internal energy.",
        "Entropy quantifies disorder and always rises in isolated systems, forcing every process to waste some potential.",
        "Carnot efficiency caps heat engines between two temperatures, explaining why power plants chase high boiler heat.",
        "Statistical mechanics derives these laws from molecular chaos, bridging microscopic collisions to steam tables."
      ]
    },
    fluid_dynamics: {
      tags: ["fluids", "flow", "bernoulli", "viscosity", "turbulence", "navier-stokes", "aerodynamics", "pressure", "drag", "lift"],
      paragraphs: [
        "Fluid dynamics tracks how liquids and gases move under pressure, viscosity, and inertia.",
        "Bernoulli principle trades speed for pressure along streamlines, the intuition behind wings and venturis.",
        "Viscosity resists shearing between layers, dominating slow flows and setting pumping costs in pipes.",
        "The Reynolds number predicts whether flow stays smooth or breaks into turbulence with its chaotic eddies.",
        "Lift arises from pressure differences sculpted by airfoil shape and angle of attack, not from equal transit times.",
        "Navier-Stokes equations encode all of this exactly, yet their general solution remains a millennium prize problem."
      ]
    },
    waves_optics: {
      tags: ["waves", "optics", "light", "interference", "diffraction", "lenses", "frequency", "wavelength", "polarization", "sound"],
      paragraphs: [
        "Waves carry energy through oscillation, repeating in space with wavelength and in time with period.",
        "Superposition lets waves add constructively or cancel destructively, producing beats, standing waves, and holograms.",
        "Diffraction bends waves around obstacles, fundamentally limiting microscopes and telescopes by wavelength.",
        "Lenses and mirrors reshape wavefronts geometrically, though ray optics is only the short-wavelength limit.",
        "Polarization filters transverse oscillations by orientation, cutting glare and encoding 3D cinema frames.",
        "Resonance amplifies response when driving matches natural frequency, a blessing for radios and a curse for bridges."
      ]
    },
    relativity: {
      tags: ["relativity", "einstein", "spacetime", "time dilation", "length contraction", "black holes", "gravity", "lorentz"],
      paragraphs: [
        "Relativity rebuilt space and time as one spacetime whose geometry dictates motion.",
        "Special relativity follows from light speed constancy, forcing moving clocks to tick slow and lengths to contract.",
        "Mass and energy are interchangeable currency, with even small masses hiding enormous energy reserves.",
        "General relativity describes gravity as spacetime curvature, predicting orbits, lensing, and gravitational redshift.",
        "Black holes are regions where curvature traps even light, bounded by an event horizon of no return.",
        "GPS satellites must correct for both special and general relativistic effects to hold meter-level accuracy."
      ]
    },
    particle_physics: {
      tags: ["particles", "quarks", "leptons", "standard model", "colliders", "higgs", "antimatter", "bosons", "fermions"],
      paragraphs: [
        "Particle physics catalogs the smallest known constituents of matter and the forces between them.",
        "The Standard Model groups matter into quarks and leptons, interacting through gauge bosons that carry forces.",
        "Colliders smash particles at extreme energies so their debris reveals particles too massive to exist otherwise.",
        "The Higgs field gives fundamental particles mass through interaction strength, confirmed at CERN in 2012.",
        "Antimatter mirrors matter with opposite charges, and its cosmic scarcity remains an open puzzle.",
        "Neutrinos barely interact yet flood the universe, oscillating between flavors as they travel from sun and reactors."
      ]
    },
    condensed_matter: {
      tags: ["condensed matter", "solids", "semiconductors", "superconductivity", "crystals", "band theory", "magnetism", "materials"],
      paragraphs: [
        "Condensed matter physics explains how trillions of atoms conspire to make solids with surprising properties.",
        "Crystal lattices arrange atoms periodically, and their allowed electron energies form bands separated by gaps.",
        "Band theory predicts conductors, insulators, and semiconductors from band filling alone.",
        "Doping inserts impurity atoms that donate or accept electrons, tuning semiconductors for transistors and solar cells.",
        "Superconductors expel magnetic fields and conduct without resistance below a critical temperature.",
        "Magnetism, superfluidity, and topological phases all emerge from collective quantum behavior no single atom shows."
      ]
    },
    plasma_physics: {
      tags: ["plasma", "fusion", "ionized gas", "magnetic confinement", "tokamak", "solar wind", "aurora"],
      paragraphs: [
        "Plasma is ionized gas where freed electrons and ions respond collectively to electromagnetic fields.",
        "Stars are plasma furnaces fusing light nuclei into heavier ones, releasing the energy that warms planets.",
        "Magnetic confinement schemes like tokamaks bottle hundred-million-degree plasma for fusion power research.",
        "Plasma waves and instabilities can grow explosively, so stability analysis dominates reactor design.",
        "The solar wind is a plasma stream whose gusts trigger auroras and threaten power grids and satellites.",
        "Industrial plasmas etch microchips and sterilize surfaces with chemistry that neutral gases cannot match."
      ]
    },
    acoustics: {
      tags: ["acoustics", "sound", "ultrasound", "noise", "vibration", "doppler", "resonance", "audio"],
      paragraphs: [
        "Acoustics studies mechanical waves in air, water, and solids, from concert halls to submarine hunts.",
        "Sound speed depends on medium stiffness and density, which is why sonar ranges differ by ocean layer.",
        "The Doppler shift raises pitch for approaching sources and lowers it for receding ones, a tool for radar and astronomy alike.",
        "Room acoustics balances reflection, absorption, and diffusion so speech stays intelligible and music stays rich.",
        "Ultrasound images tissue and flaws noninvasively by timing echoes of inaudible pulses.",
        "Noise control attacks vibration at its source, path, and receiver, since hearing damage is cumulative and irreversible."
      ]
    },
    organic_chemistry: {
      tags: ["organic chemistry", "carbon", "hydrocarbons", "functional groups", "reactions", "polymers", "stereochemistry", "synthesis"],
      paragraphs: [
        "Organic chemistry is the chemistry of carbon, whose four bonds build the molecules of life and industry.",
        "Functional groups are reactive neighborhoods that let chemists predict behavior across millions of compounds.",
        "Reaction mechanisms trace electron flow step by step, turning memorized reactions into logical consequences.",
        "Stereochemistry tracks three-dimensional arrangement, because mirror-image molecules can heal or harm differently.",
        "Polymers chain small monomers into plastics, fibers, and rubbers with tunable strength and flexibility.",
        "Retrosynthetic analysis plans complex targets backwards, disconnecting bonds until starting materials appear."
      ]
    },
    inorganic_chemistry: {
      tags: ["inorganic chemistry", "periodic table", "metals", "coordination", "crystals", "catalysts", "elements"],
      paragraphs: [
        "Inorganic chemistry covers the elements beyond carbon chains, especially metals and minerals.",
        "Periodic trends in size, electronegativity, and ionization energy predict reactivity across the table.",
        "Coordination compounds wrap metal centers in ligand shells whose geometry tunes color, magnetism, and catalysis.",
        "Solid-state structures from salts to superconductors emerge from packing and bonding preferences.",
        "Organometallic catalysts stitch small molecules into fuels, plastics, and drugs with remarkable selectivity.",
        "Bioinorganic sites in enzymes wield iron, copper, and zinc to move electrons and activate oxygen."
      ]
    },
    physical_chemistry: {
      tags: ["physical chemistry", "kinetics", "equilibrium", "thermochemistry", "quantum chemistry", "spectroscopy", "electrochemistry"],
      paragraphs: [
        "Physical chemistry applies physics to chemical change, measuring why reactions happen and how fast.",
        "Reaction kinetics extracts rate laws from concentration data, exposing mechanisms one step at a time.",
        "Equilibrium constants quantify the balance point where forward and reverse rates match exactly.",
        "Thermochemistry tracks heat absorbed or released, deciding which transformations can sustain themselves.",
        "Quantum chemistry computes orbitals and spectra from first principles, guiding interpretation of experiments.",
        "Electrochemistry interconverts chemical and electrical energy in batteries, corrosion, and plating."
      ]
    },
    analytical_chemistry: {
      tags: ["analytical chemistry", "spectroscopy", "chromatography", "titration", "mass spectrometry", "measurement", "calibration"],
      paragraphs: [
        "Analytical chemistry answers what is present and how much, with stated uncertainty.",
        "Spectroscopy reads matter by its interaction with light, fingerprinting molecules across the spectrum.",
        "Chromatography separates mixtures by differential attraction to a stationary phase, resolving complex samples.",
        "Mass spectrometry weighs ions to identify composition and structure with exquisite sensitivity.",
        "Calibration against standards converts instrument signals into trustworthy concentrations.",
        "Sampling and statistics matter as much as instruments, since a perfect analysis of a bad sample misleads."
      ]
    },
    biochemistry: {
      tags: ["biochemistry", "proteins", "enzymes", "metabolism", "dna", "atp", "pathways", "cells"],
      paragraphs: [
        "Biochemistry maps the molecular machinery that keeps cells alive and dividing.",
        "Proteins fold into precise shapes that catalyze reactions, carry cargo, and sense signals.",
        "Enzymes accelerate chemistry by stabilizing transition states, achieving speedups of a millionfold or more.",
        "Metabolic pathways chain reactions into assembly lines for energy and building blocks.",
        "ATP is the cell energy currency, coupling favorable hydrolysis to unfavorable construction work.",
        "Regulation through feedback inhibition and gene control keeps this network balanced under changing demands."
      ]
    },
    materials_chemistry: {
      tags: ["materials", "polymers", "nanomaterials", "ceramics", "composites", "semiconductors", "alloys", "synthesis"],
      paragraphs: [
        "Materials chemistry designs matter with prescribed properties, from tougher alloys to self-healing gels.",
        "Structure-property relationships connect atomic arrangement to strength, conductivity, and transparency.",
        "Nanomaterials exploit surface dominance at small scales, shifting colors, catalysts, and drug delivery.",
        "Composites blend fibers and matrices so each phase covers the other weakness.",
        "Ceramics and glasses trade brittleness for hardness, heat resistance, and optical clarity.",
        "Sustainable synthesis now weighs atom economy and lifecycle impact alongside yield and purity."
      ]
    },
    cell_biology: {
      tags: ["cells", "organelles", "mitosis", "membranes", "mitochondria", "cell division", "cytoplasm", "nucleus"],
      paragraphs: [
        "Cells are the smallest units of life, each running metabolism, transport, and replication in miniature.",
        "Membranes compartmentalize chemistry, letting organelles hold conditions the cytosol could never sustain.",
        "Mitochondria convert fuel into ATP through electron transport chains of remarkable efficiency.",
        "Mitosis distributes duplicated chromosomes equally so daughter cells inherit complete genomes.",
        "Signal cascades let cells sense hormones and neighbors, converting faint cues into decisive responses.",
        "Programmed cell death prunes damaged or surplus cells, sculpting tissues and suppressing tumors."
      ]
    },
    genetics_genomics: {
      tags: ["genetics", "dna", "genes", "genome", "inheritance", "mutations", "crispr", "heredity", "alleles"],
      paragraphs: [
        "Genetics studies how DNA encodes, transmits, and varies the instructions for building organisms.",
        "Genes are transcribed into RNA and translated into proteins through a nearly universal code.",
        "Mendelian inheritance predicts trait ratios from allele segregation, the starting point of all pedigree analysis.",
        "Mutations range from silent single-letter swaps to chromosome rearrangements with sweeping effects.",
        "Genome sequencing reads billions of bases cheaply, turning medicine and ancestry into data sciences.",
        "CRISPR editing targets precise cuts with guide RNA, rewriting genomes with therapeutic promise and ethical weight."
      ]
    },
    evolution: {
      tags: ["evolution", "natural selection", "adaptation", "speciation", "fossils", "phylogeny", "darwin", "fitness"],
      paragraphs: [
        "Evolution explains life diversity through descent with modification filtered by selection.",
        "Natural selection favors heritable traits that improve survival and reproduction in a given environment.",
        "Speciation splits lineages when gene flow stops, whether by geography, timing, or behavior.",
        "Fossils and phylogenies cross-check each other, dating branches with rocks and molecules together.",
        "Genetic drift and gene flow reshape variation even without selection, especially in small populations.",
        "Coevolution arms races between hosts and parasites drive rapid change on both sides of the interaction."
      ]
    },
    ecology: {
      tags: ["ecology", "ecosystems", "food webs", "biodiversity", "populations", "conservation", "habitats", "biomes"],
      paragraphs: [
        "Ecology studies how organisms interact with each other and their physical surroundings.",
        "Food webs trace energy from producers through consumers to decomposers, losing most at every step.",
        "Population dynamics balance births, deaths, and migration against carrying capacity and predation.",
        "Biodiversity stabilizes ecosystems by spreading function across species with different tolerances.",
        "Disturbance regimes like fire and flood reset succession, favoring communities adapted to cycle with them.",
        "Conservation triage protects corridors and hotspots where limited effort preserves the most evolutionary history."
      ]
    },
    neuroscience: {
      tags: ["neuroscience", "brain", "neurons", "synapses", "memory", "nervous system", "cognition", "neurotransmitters"],
      paragraphs: [
        "Neuroscience decodes how networks of neurons generate perception, action, and thought.",
        "Neurons signal with electrical spikes that trigger chemical release across synaptic gaps.",
        "Synaptic plasticity strengthens or weakens connections with experience, the physical basis of learning.",
        "Brain regions specialize yet cooperate, binding vision, emotion, and planning into unified behavior.",
        "Memory consolidates from fragile traces into durable circuits through sleep and rehearsal.",
        "Neuromodulators like dopamine broadcast value and surprise, tuning motivation and attention globally."
      ]
    },
    immunology: {
      tags: ["immunity", "antibodies", "vaccines", "lymphocytes", "inflammation", "pathogens", "immune system"],
      paragraphs: [
        "Immunology studies the defenses that distinguish self from invader and remember past attacks.",
        "Innate immunity responds within minutes with barriers, phagocytes, and inflammation.",
        "Adaptive immunity crafts custom antibodies and killer cells over days, then banks memory for decades.",
        "Vaccines train this memory safely, preventing disease without paying the cost of infection.",
        "Autoimmunity misfires when tolerance fails, turning powerful weapons against healthy tissue.",
        "Monoclonal antibodies bottle immune precision into drugs for cancer, migraines, and autoimmune disease."
      ]
    },
    microbiology: {
      tags: ["microbiology", "bacteria", "viruses", "fungi", "microbes", "antibiotics", "microbiome", "pathogens"],
      paragraphs: [
        "Microbiology reveals the unseen majority of life that cycles nutrients and shapes every habitat.",
        "Bacteria thrive from boiling vents to human guts, trading genes horizontally to adapt fast.",
        "Viruses hijack host machinery to replicate, blurring the line between chemistry and life.",
        "Antibiotics target bacterial weaknesses, but resistance evolves wherever drugs are overused.",
        "The human microbiome digests fiber, trains immunity, and even modulates mood through gut-brain signals.",
        "Fungi decompose the tough leftovers, recycling wood and leaves back into living soil."
      ]
    },
    physiology: {
      tags: ["physiology", "homeostasis", "circulation", "respiration", "hormones", "kidneys", "nervous system", "organs"],
      paragraphs: [
        "Physiology explains how organ systems cooperate to keep internal conditions stable.",
        "Homeostasis holds temperature, pH, and glucose near set points through relentless negative feedback.",
        "The heart drives double circulation, sending blood to lungs for gas exchange and to tissues for delivery.",
        "Lungs maximize surface area so diffusion alone can load oxygen and dump carbon dioxide each breath.",
        "Kidneys filter blood continuously, reclaiming water and salts while excreting wastes precisely.",
        "Hormones broadcast slow orders that coordinate growth, metabolism, and stress responses body-wide."
      ]
    },
    botany: {
      tags: ["botany", "plants", "photosynthesis", "leaves", "roots", "flowers", "trees", "crops"],
      paragraphs: [
        "Botany studies plants, the primary producers that power nearly every terrestrial food web.",
        "Photosynthesis converts sunlight, water, and carbon dioxide into sugars and oxygen with elegant chemistry.",
        "Leaves balance light capture against water loss through stomata that open and close deliberately.",
        "Roots forage for water and minerals while anchoring towering shoots against wind and gravity.",
        "Flowers recruit pollinators with color, scent, and nectar, outsourcing reproduction to wings and legs.",
        "Crop breeding and biotechnology raise yields, though pests and climate keep moving the target."
      ]
    },
    zoology: {
      tags: ["zoology", "animals", "mammals", "birds", "insects", "behavior", "anatomy", "vertebrates"],
      paragraphs: [
        "Zoology surveys animal form, function, and behavior across half a billion years of evolution.",
        "Body plans diversify around symmetry, segmentation, and skeletons that support movement at every scale.",
        "Thermoregulation strategies split animals into burners and baskers, each paying different energy bills.",
        "Migration exploits seasonal abundance, guided by stars, magnetism, and inherited maps.",
        "Social behavior from hive to herd coordinates defense, hunting, and rearing beyond solo capacity.",
        "Sensory worlds differ radically, with electroreception, echolocation, and ultraviolet vision revealing hidden Umwelten."
      ]
    },
    geology: {
      tags: ["geology", "rocks", "minerals", "plate tectonics", "earthquakes", "volcanoes", "erosion", "fossils"],
      paragraphs: [
        "Geology reads Earth history from rocks, the slow archives of billions of years.",
        "Plate tectonics moves continents on convecting mantle, building mountains where plates collide.",
        "Earthquakes release stored elastic strain along faults, with aftershocks mapping the rupture zone.",
        "Volcanoes vent interior heat and gases, creating new crust and occasionally altering global climate.",
        "Weathering and erosion sculpt landscapes grain by grain, moving mountains to the sea over eons.",
        "Radiometric dating clocks rocks by decay rates, anchoring the geologic time scale."
      ]
    },
    meteorology: {
      tags: ["meteorology", "weather", "atmosphere", "storms", "forecasting", "clouds", "pressure", "fronts", "hurricanes"],
      paragraphs: [
        "Meteorology forecasts the atmosphere by solving physics forward from observed initial states.",
        "Pressure gradients drive winds, while Coriolis deflection curves them into cyclones and trade winds.",
        "Fronts mark air-mass boundaries where lifting triggers clouds and the sharpest weather changes.",
        "Thunderstorms brew where heat, moisture, and lift coincide, sometimes organizing into supercells.",
        "Hurricanes harvest ocean warmth through towering convection, weakening rapidly over land.",
        "Ensemble forecasts run many perturbed simulations, turning spread among runs into honest uncertainty."
      ]
    },
    oceanography: {
      tags: ["oceanography", "oceans", "currents", "tides", "waves", "marine", "seafloor", "el nino"],
      paragraphs: [
        "Oceanography studies the seas that cover most of Earth and regulate its climate.",
        "Thermohaline circulation ferries heat poleward in a slow global conveyor of sinking and upwelling.",
        "Tides rise from lunar and solar gravity, amplified by basin shape into dramatic coastal ranges.",
        "Surface waves transfer wind energy across basins, sorting by speed into clean arriving swells.",
        "Upwelling zones lift nutrients that feed the richest fisheries on the planet.",
        "Ocean acidification from absorbed carbon dioxide stresses shells, reefs, and polar food webs first."
      ]
    },
    planetary_science: {
      tags: ["planets", "solar system", "mars", "moon", "asteroids", "comets", "orbits", "exoplanets", "space"],
      paragraphs: [
        "Planetary science compares worlds to understand how Earth became habitable and others did not.",
        "Orbital mechanics governs trajectories, letting gravity assists slingshot probes across the solar system.",
        "Mars preserves ancient riverbeds and lake deltas beneath a thin cold atmosphere worth studying closely.",
        "Gas giants guard deep atmospheres where pressure forges exotic ices and metallic hydrogen.",
        "Asteroids and comets are leftover building blocks, valuable both scientifically and as resources.",
        "Exoplanet surveys now weigh distant worlds and sniff their atmospheres for water and biosignatures."
      ]
    },
    stellar_astrophysics: {
      tags: ["stars", "stellar", "fusion", "supernova", "black holes", "galaxies", "nebulae", "astronomy"],
      paragraphs: [
        "Stellar astrophysics follows stars from collapsing clouds to cinders, collisions, and black holes.",
        "Fusion in cores balances gravity with radiation pressure, fixing each star brightness for its mass.",
        "The Hertzsprung-Russell diagram sorts stars by temperature and luminosity, revealing evolutionary tracks.",
        "Red giants shed envelopes that seed space with carbon and oxygen for future planets and people.",
        "Supernovae forge elements heavier than iron and scatter them in blasts visible across galaxies.",
        "White dwarfs, neutron stars, and black holes are the compact remnants sorted by progenitor mass."
      ]
    },
    cosmology: {
      tags: ["cosmology", "universe", "big bang", "dark matter", "dark energy", "expansion", "galaxies", "cosmic"],
      paragraphs: [
        "Cosmology reconstructs the universe as a whole, from its hot birth to its accelerating expansion.",
        "The Big Bang model explains the receding galaxies, light-element abundances, and background glow together.",
        "Cosmic microwave background photons are the cooled afterglow of the first transparent atoms.",
        "Dark matter reveals itself through gravity alone, scaffolding galaxies that visible matter cannot hold.",
        "Dark energy drives accelerating expansion, the largest mystery in modern physics by energy budget.",
        "Inflation theory posits a burst of early expansion that flattened and smoothed the observable cosmos."
      ]
    },
    climate_science: {
      tags: ["climate", "global warming", "greenhouse", "carbon", "emissions", "weather", "ice", "sea level"],
      paragraphs: [
        "Climate science tracks energy flows that set planetary temperature over decades to millennia.",
        "Greenhouse gases absorb outgoing infrared, and their rise from fossil fuels traps extra heat.",
        "Ice cores archive ancient air, letting scientists compare today carbon levels to 800,000 years of history.",
        "Feedbacks amplify warming as melting ice darkens surfaces and warmer air holds more vapor.",
        "Sea level rises from both melting land ice and the thermal expansion of warming water.",
        "Mitigation cuts emissions while adaptation prepares coasts, farms, and grids for changes already underway."
      ]
    },
    civil_engineering: {
      tags: ["civil engineering", "bridges", "structures", "construction", "concrete", "roads", "dams", "infrastructure"],
      paragraphs: [
        "Civil engineering delivers the infrastructure societies stand on: water, transport, shelter, and power.",
        "Structural analysis sizes beams and columns so loads travel safely to foundations with margin to spare.",
        "Reinforced concrete pairs steel tensile strength with concrete compressive mass in enduring partnership.",
        "Bridges tune span, arch, cable, and truss forms to site, load, and budget constraints.",
        "Geotechnical study reads soils before building, since settlement and liquefaction ignore blueprints.",
        "Asset management now extends design thinking across decades of inspection, repair, and retrofit."
      ]
    },
    mechanical_engineering: {
      tags: ["mechanical engineering", "machines", "thermodynamics", "mechatronics", "manufacturing", "engines", "design"],
      paragraphs: [
        "Mechanical engineering converts energy into controlled motion through machines of every scale.",
        "Statics and dynamics predict forces in frames and linkages before metal is ever cut.",
        "Heat engines trade fuel for work within thermodynamic ceilings that designers respect and approach.",
        "Manufacturing processes from casting to CNC to printing each impose tolerances good designs honor.",
        "Vibration analysis keeps rotating machinery smooth, since resonance destroys bearings and blades alike.",
        "Mechatronics blends mechanics with electronics and code, producing robots, drones, and smart appliances."
      ]
    },
    electrical_engineering: {
      tags: ["electrical engineering", "electronics", "circuits", "power", "signals", "semiconductors", "motors", "antennas"],
      paragraphs: [
        "Electrical engineering harnesses electrons for power, sensing, and information.",
        "Circuit theory reduces networks to currents and voltages governed by Kirchhoff laws.",
        "Semiconductor devices switch and amplify, scaling from single transistors to billion-gate chips.",
        "Signal processing extracts meaning from noise through filtering, transforms, and estimation.",
        "Power systems balance generation and load across grids every second of every day.",
        "Control theory stabilizes everything from quadcopters to chemical plants with tuned feedback loops."
      ]
    },
    chemical_engineering: {
      tags: ["chemical engineering", "reactors", "distillation", "process", "catalysis", "plant design", "mass transfer"],
      paragraphs: [
        "Chemical engineering scales reactions from beakers to plants that run safely around the clock.",
        "Mass and energy balances audit every unit operation, exposing losses before they become habits.",
        "Reactors trade mixing, heat removal, and residence time to favor desired products over side paths.",
        "Separation trains of distillation, extraction, and membranes purify streams to specification.",
        "Process control holds temperatures and pressures steady despite feed swings and fouling.",
        "Safety layers from relief valves to interlocks assume failures will come and contain them anyway."
      ]
    },
    aerospace_engineering: {
      tags: ["aerospace", "aircraft", "rockets", "propulsion", "avionics", "spacecraft", "flight", "satellites"],
      paragraphs: [
        "Aerospace engineering builds vehicles that fly through air and beyond it with unforgiving margins.",
        "Propulsion spans propellers to scramjets to ion thrusters, each optimal in its own regime.",
        "Flight dynamics couples lift, weight, thrust, and drag into handling qualities pilots can trust.",
        "Spacecraft add thermal, radiation, and autonomy challenges to every gram of structure.",
        "Avionics fuse sensors into navigation solutions that hold course through noise and dropouts.",
        "Testing pyramids from coupons to full vehicles prove reliability no simulation can fully certify."
      ]
    },
    biomedical_engineering: {
      tags: ["biomedical", "medical devices", "imaging", "prosthetics", "biomaterials", "mri", "implants"],
      paragraphs: [
        "Biomedical engineering applies design rigor to diagnosis, treatment, and human augmentation.",
        "Medical imaging from X-ray to MRI trades resolution, dose, and cost for views inside living tissue.",
        "Biomaterials must befriend the body, resisting clots, corrosion, and immune rejection for decades.",
        "Prosthetics and implants restore lost function through mechanics tuned to human gait and grip.",
        "Biosensors translate chemistry into signals, enabling glucose monitors and rapid diagnostics.",
        "Regulatory pathways demand evidence of safety and efficacy before engineering meets patients."
      ]
    },
    modern_history: {
      tags: ["history", "modern", "world wars", "cold war", "revolution", "industrial", "colonialism", "century"],
      paragraphs: [
        "Modern history traces how industrialization, empire, and ideology reshaped every continent.",
        "The industrial revolution mechanized production, urbanized populations, and rewired global trade.",
        "World wars demonstrated industrial killing power and redrew borders, spawning international institutions.",
        "Decolonization movements reclaimed sovereignty across Africa and Asia through struggle and negotiation.",
        "The Cold War froze rivalry into proxy conflicts, arms races, and a race to the moon.",
        "Globalization since has braided supply chains and cultures while reviving debates over sovereignty."
      ]
    },
    political_science: {
      tags: ["politics", "government", "democracy", "elections", "policy", "power", "state", "voting", "law"],
      paragraphs: [
        "Political science examines how societies authorize power and convert conflict into decisions.",
        "Democratic theory weighs majority rule against minority rights through constitutions and courts.",
        "Electoral systems shape party counts and campaign strategies as surely as voters do.",
        "Public policy analysis compares interventions by cost, equity, and feasibility before adoption.",
        "International relations tracks how anarchy among states yields alliances, trade, and war.",
        "Bureaucracies implement mandates with expertise and inertia in roughly equal measure."
      ]
    },
    economics: {
      tags: ["economics", "markets", "supply", "demand", "inflation", "gdp", "trade", "money", "capitalism"],
      paragraphs: [
        "Economics studies how societies allocate scarce resources among competing ends.",
        "Supply and demand set prices that ration goods and signal where effort should flow.",
        "Opportunity cost is the road not taken, the truest price of every choice.",
        "Inflation erodes purchasing power when money growth outruns real output for long.",
        "Trade lets regions specialize by comparative advantage, raising total output beyond autarky.",
        "Market failures from pollution to monopolies invite policy that prices or prohibits the harm."
      ]
    },
    psychology: {
      tags: ["psychology", "behavior", "cognition", "memory", "emotion", "therapy", "bias", "mind", "mental health"],
      paragraphs: [
        "Psychology applies scientific method to mind and behavior, from neurons to crowds.",
        "Cognitive biases are mental shortcuts that speed judgment while skewing it predictably.",
        "Memory reconstructs rather than replays, which is why eyewitness confidence can mislead.",
        "Reinforcement shapes behavior powerfully, whether in classrooms, apps, or animal training.",
        "Stress responses mobilize the body for threats, but chronic activation damages health.",
        "Evidence-based therapies test interventions against controls, separating help from hope."
      ]
    },
    sociology: {
      tags: ["sociology", "society", "culture", "inequality", "institutions", "groups", "norms", "class"],
      paragraphs: [
        "Sociology investigates how social structures shape individual lives and vice versa.",
        "Norms and roles coordinate strangers without constant negotiation, enforced by approval and sanction.",
        "Institutions from schools to markets channel behavior through rules that outlive their founders.",
        "Stratification sorts access to wealth, health, and voice along durable group lines.",
        "Networks spread jobs, ideas, and illness through ties both strong and weak.",
        "Social change brews when movements reframe grievances and elites lose the monopoly on story."
      ]
    },
    anthropology: {
      tags: ["anthropology", "culture", "ethnography", "ritual", "kinship", "archaeology", "human evolution"],
      paragraphs: [
        "Anthropology compares human ways of life across time and place to reveal what varies and what endures.",
        "Ethnography learns cultures from the inside through long immersion and careful listening.",
        "Rituals bind communities by synchronizing bodies, emotions, and shared symbols.",
        "Kinship systems organize care, inheritance, and alliance in patterns far wider than the nuclear family.",
        "Archaeology reconstructs past lives from refuse, ruins, and bones when no texts survive.",
        "Linguistic relativity debates how deeply language habits shape habitual thought."
      ]
    },
    philosophy_ethics: {
      tags: ["philosophy", "ethics", "morality", "logic", "epistemology", "utilitarianism", "virtue", "reasoning"],
      paragraphs: [
        "Philosophy presses questions that science assumes: what exists, what matters, and how we know.",
        "Logic formalizes valid inference so arguments can be checked rather than merely felt.",
        "Utilitarianism judges acts by total consequences, demanding impartial arithmetic of wellbeing.",
        "Deontology instead binds duty and rights as constraints no payoff may override.",
        "Virtue ethics asks what character to cultivate, trusting right action to follow good formation.",
        "Epistemology probes justification itself, asking when true belief deserves the name knowledge."
      ]
    },
    literature: {
      tags: ["literature", "novels", "poetry", "narrative", "fiction", "genre", "authors", "storytelling", "books"],
      paragraphs: [
        "Literature preserves human interiority across centuries, letting strangers share consciousness.",
        "Narrative structure shapes raw events into arcs of tension, reversal, and resolution.",
        "Poetry compresses meaning through meter, image, and sound working in deliberate concert.",
        "Genre conventions set reader expectations that skilled writers honor, bend, or shatter.",
        "Close reading attends to diction and rhythm, finding arguments embedded in style itself.",
        "Canons evolve as recovered voices challenge whose stories count as central."
      ]
    },
    linguistics: {
      tags: ["linguistics", "language", "grammar", "syntax", "phonetics", "semantics", "translation", "dialects"],
      paragraphs: [
        "Linguistics treats language as a rule-governed system open to scientific investigation.",
        "Phonetics catalogs speech sounds while phonology finds which contrasts carry meaning.",
        "Syntax models how words combine into sentences through hierarchical structure.",
        "Semantics and pragmatics separate literal content from what speakers convey in context.",
        "Language acquisition shows children extracting grammar from messy input with startling speed.",
        "Historical linguistics reconstructs vanished tongues by comparing their modern descendants."
      ]
    },
    art_history: {
      tags: ["art", "painting", "sculpture", "renaissance", "modernism", "aesthetics", "museums", "design"],
      paragraphs: [
        "Art history tracks how images and objects carried meaning across cultures and eras.",
        "Style periods group shared techniques and beliefs, from Gothic verticality to Bauhaus restraint.",
        "Iconography decodes symbols that once spoke plainly and now need scholarly translation.",
        "Patronage shapes production, since commissions fund what markets and churches reward.",
        "Modernism broke academic rules in sequence, each avant-garde redrawing what art could be.",
        "Conservation science preserves fragile works against light, humidity, and time itself."
      ]
    },
    music_theory: {
      tags: ["music", "harmony", "melody", "rhythm", "scales", "composition", "instruments", "acoustics", "song"],
      paragraphs: [
        "Music theory names the patterns ears already feel: tension, release, expectation, and surprise.",
        "Scales and modes ration pitch into vocabularies that cultures hear as home or foreign.",
        "Harmony stacks pitches into chords whose progressions pull listeners toward resolution.",
        "Rhythm organizes time into pulses and patterns that bodies entrain to almost involuntarily.",
        "Form from sonata to verse-chorus gives large spans coherence listeners can follow.",
        "Timbre distinguishes instruments playing identical notes through overtone fingerprints."
      ]
    },
    law_legal: {
      tags: ["law", "legal", "courts", "contracts", "rights", "justice", "constitution", "torts", "crime"],
      paragraphs: [
        "Law converts moral and practical demands into enforceable rules with defined procedures.",
        "Contracts bind future behavior so strangers can cooperate across time and distance.",
        "Tort law prices carelessness, deterring harms that criminal law would over-punish.",
        "Constitutional review checks majorities against entrenched rights and structural limits.",
        "Evidence rules filter courtroom proof for reliability, guarding juries from prejudice and junk science.",
        "Legal reasoning analogizes precedents to new facts, balancing stability against adaptation."
      ]
    },
    education_theory: {
      tags: ["education", "teaching", "learning", "pedagogy", "curriculum", "schools", "students", "study"],
      paragraphs: [
        "Education research asks which teaching moves reliably build durable understanding.",
        "Retrieval practice strengthens memory far more than rereading the same pages again.",
        "Spaced repetition schedules review just as forgetting begins, flattening the forgetting curve.",
        "Formative assessment diagnoses thinking mid-stream so instruction can adjust before exams.",
        "Cognitive load theory warns that working memory is narrow and must be budgeted ruthlessly.",
        "Motivation follows competence and autonomy more reliably than rewards and praise alone."
      ]
    },
    human_geography: {
      tags: ["geography", "cities", "urban", "migration", "maps", "regions", "population", "culture"],
      paragraphs: [
        "Human geography maps how people organize space into places with meaning and power.",
        "Urbanization concentrates opportunity and strain, remaking landscapes within a generation.",
        "Migration responds to wage gaps, conflict, and networks that lower the cost of moving.",
        "Maps are arguments in disguise, since every projection and classification persuades silently.",
        "Segregation patterns reveal histories of policy written into street grids and school zones.",
        "Global supply chains stitch distant regions into single production systems with shared fates."
      ]
    },
    medicine_health: {
      tags: ["medicine", "health", "disease", "diagnosis", "treatment", "doctors", "patients", "surgery", "illness"],
      paragraphs: [
        "Medicine applies biology to relieve suffering and extend healthy life.",
        "Diagnosis winnows possibilities through history, examination, and targeted testing.",
        "Evidence hierarchies rank treatments by trial quality, favoring randomized proof over anecdote.",
        "Prevention from vaccines to screening buys more health per coin than late rescue.",
        "Surgery trades controlled injury for repair, its safety built on sterility and checklists.",
        "Chronic disease management coaches daily habits, since pills alone rarely rewrite lifestyles."
      ]
    },
    pharmacology: {
      tags: ["pharmacology", "drugs", "medication", "dosage", "side effects", "antibiotics", "vaccines", "therapy"],
      paragraphs: [
        "Pharmacology studies how drugs move through bodies and what they do on arrival.",
        "Pharmacokinetics tracks absorption, distribution, metabolism, and excretion as one journey.",
        "Dose-response curves reveal therapeutic windows between ineffective and toxic.",
        "Receptors translate drug binding into cellular action, which selectivity makes precise.",
        "Drug interactions arise when compounds share enzymes or push shared pathways together.",
        "Clinical trials phase from safety to efficacy to surveillance, each gate protecting patients."
      ]
    },
    nutrition: {
      tags: ["nutrition", "diet", "food", "vitamins", "protein", "calories", "health", "eating"],
      paragraphs: [
        "Nutrition science links food patterns to growth, performance, and disease risk.",
        "Macronutrients supply energy and building material in proportions bodies tolerate widely.",
        "Micronutrients enable enzymes in trace amounts whose absence causes outsized harm.",
        "Energy balance governs weight over time, though hormones and habits complicate the arithmetic.",
        "Whole dietary patterns predict health better than single superfoods or villains.",
        "Food environments shape choices powerfully, making access and design public-health tools."
      ]
    },
    sports_science: {
      tags: ["sports", "exercise", "fitness", "training", "athletes", "muscles", "endurance", "coaching"],
      paragraphs: [
        "Sports science tunes training to physiology so effort converts into performance, not injury.",
        "Progressive overload forces adaptation by raising demand just beyond current capacity.",
        "Aerobic base building expands the engine that powers endurance and recovery alike.",
        "Strength work thickens tendons and bone alongside muscle, armoring joints for impact.",
        "Sleep and nutrition set the ceiling that no workout programming can exceed.",
        "Periodization cycles stress and rest so athletes peak for chosen dates, not random Tuesdays."
      ]
    },
    business_management: {
      tags: ["business", "management", "leadership", "strategy", "teams", "organizations", "entrepreneurship"],
      paragraphs: [
        "Management turns individual effort into coordinated results through goals, feedback, and trust.",
        "Strategy chooses where to compete and what to refuse, since focus beats sprawl.",
        "Strong teams pair psychological safety with high standards, inviting dissent before decisions.",
        "Operations management smooths flows of work so value reaches customers without waste.",
        "Entrepreneurs test risky assumptions cheaply before committing scarce capital and years.",
        "Culture is what happens when the handbook runs out, so leaders model it daily."
      ]
    },
    finance_investing: {
      tags: ["finance", "investing", "stocks", "bonds", "interest", "risk", "markets", "money", "banking"],
      paragraphs: [
        "Finance prices time and risk, moving capital from savers to its most promising uses.",
        "Compound interest rewards patience exponentially, punishing delay just as mathematically.",
        "Diversification cuts unrewarded risk by spreading bets across uncorrelated assets.",
        "Valuation discounts expected cash flows, forcing explicit bets about growth and safety.",
        "Interest rates steer borrowing and saving across the whole economy from one lever.",
        "Risk management sizes positions so no single loss can end the game."
      ]
    },
    architecture_design: {
      tags: ["architecture", "buildings", "design", "urban planning", "construction", "interiors", "structures"],
      paragraphs: [
        "Architecture shelters life while shaping how it feels to gather, work, and rest.",
        "Good plans choreograph movement, light, and air before a single material is chosen.",
        "Structure and skin negotiate gravity, weather, and budget into standing form.",
        "Urban design scales these choices to streets and districts where thousands cross daily.",
        "Sustainable building trims energy and water footprints across decades of operation.",
        "Preservation weighs memory against need, adapting old fabric to new purposes."
      ]
    },
    agriculture: {
      tags: ["agriculture", "farming", "crops", "soil", "irrigation", "livestock", "food", "harvest"],
      paragraphs: [
        "Agriculture feeds billions by managing soil, water, seed, and season together.",
        "Soil health rests on organic matter and microbes that tillage and chemicals can harm.",
        "Irrigation stretches growing seasons but demands aquifers and rivers be budgeted like banks.",
        "Integrated pest management layers prevention, predators, and targeted chemistry over blanket spraying.",
        "Precision tools vary seed and fertilizer by the meter, cutting waste while lifting yields.",
        "Crop diversity insures harvests against the pest or drought that monocultures invite."
      ]
    },
    environmental_policy: {
      tags: ["environment", "pollution", "conservation", "sustainability", "climate policy", "recycling", "emissions"],
      paragraphs: [
        "Environmental policy aligns private incentives with the shared air, water, and wilds.",
        "Externality pricing makes polluters face costs they would otherwise socialize.",
        "Protected areas safeguard biodiversity strongholds while surrounding lands stay worked.",
        "Circular design keeps materials cycling, designing waste out before products ship.",
        "Monitoring networks turn invisible harms like ozone loss into actionable public data.",
        "Treaties coordinate across borders because rivers, fish, and carbon ignore them."
      ]
    },
    energy_systems: {
      tags: ["energy", "solar", "wind", "nuclear", "batteries", "grid", "renewable", "power", "fossil fuels"],
      paragraphs: [
        "Energy systems convert primary sources into the electricity and fuels modern life runs on.",
        "Solar and wind now undercut fossil generation on cost where grids can handle variability.",
        "Storage from batteries to pumped hydro shifts clean power into calm dark hours.",
        "Nuclear fission packs immense energy into tiny fuel with steady around-the-clock output.",
        "Grids balance supply and demand instantly across continents of copper and code.",
        "Efficiency remains the cheapest plant ever built, negawatts beating megawatts on price."
      ]
    },
    transportation: {
      tags: ["transportation", "transit", "logistics", "shipping", "aviation", "rail", "traffic", "roads"],
      paragraphs: [
        "Transportation networks decide who reaches jobs, care, and markets within a livable day.",
        "Transit geometry favors corridors where frequency compounds into freedom of movement.",
        "Logistics choreograph containers across ships, rails, and trucks with slotted precision.",
        "Aviation compresses continents while wrestling fuel physics and airspace limits.",
        "Traffic flow behaves like a fluid until density tips it into stop-and-go shockwaves.",
        "Active travel investments pay back in health, air quality, and street vitality."
      ]
    },
    journalism_media: {
      tags: ["journalism", "media", "news", "reporting", "press", "misinformation", "broadcasting", "writing"],
      paragraphs: [
        "Journalism verifies claims before amplifying them, separating news from noise at speed.",
        "Beat reporting builds source networks that surface stories press releases never will.",
        "Editors weigh newsworthiness against harm, especially for vulnerable people in breaking news.",
        "Data journalism tests official narratives against datasets the public paid to collect.",
        "Misinformation exploits outrage and repetition, so literacy teaches sourcing before sharing.",
        "Business models from subscriptions to memberships decide which coverage survives market pressure."
      ]
    },
    game_design: {
      tags: ["games", "game design", "gameplay", "levels", "mechanics", "players", "video games", "balance"],
      paragraphs: [
        "Game design crafts voluntary challenges tuned to keep players in flow between boredom and frustration.",
        "Core loops of action, feedback, and upgrade hook attention one satisfying cycle at a time.",
        "Level design teaches without tutorials by arranging space so the right move feels discovered.",
        "Balance patches adjust numbers and options until many strategies can plausibly win.",
        "Playtesting reveals the game players actually experience, which regularly surprises its makers.",
        "Narrative and systems intertwine best when story emerges from mechanics rather than interrupting them."
      ]
    },
    programming_languages: {
      tags: ["programming", "languages", "python", "javascript", "compilers", "syntax", "types", "functional", "code"],
      paragraphs: [
        "Programming languages are notations for instructing machines, each trading expressiveness against control.",
        "Type systems catch whole classes of errors before runtime, with strictness tuned per language philosophy.",
        "Compilers translate source into efficient machine code through parsing, optimization, and code generation.",
        "Interpreters trade raw speed for flexibility, suiting scripting, teaching, and rapid iteration.",
        "Functional languages emphasize immutable values and pure functions that compose without hidden effects.",
        "Memory models decide how programs share data across threads, the fine print behind every race condition."
      ]
    },
    marketing: {
      tags: ["marketing", "advertising", "branding", "customers", "sales", "seo", "campaigns", "growth"],
      paragraphs: [
        "Marketing connects products to people by understanding needs better than competitors do.",
        "Positioning stakes a distinct claim in crowded minds, since clarity beats completeness in memory.",
        "Brand equity compounds when every touchpoint keeps the same promise over years.",
        "Pricing signals value as loudly as features do, anchoring perception before trial.",
        "Attribution tries to credit each channel honestly, though journeys resist clean accounting.",
        "Retention marketing wins quietly, because keeping customers costs far less than finding them."
      ]
    }
  };
  /* Extra paragraphs appended to the 16 built-in domains inside 8.3.html. */
  var CORE_ADD = {
    mathematics: [
      "Set theory and formal logic rebuilt mathematics on axiomatic foundations, clarifying what proof can and cannot settle.",
      "Real analysis made intuition rigorous, pinning down convergence, continuity, and the true cost of infinite processes.",
      "Abstract algebra finds one structure behind many examples, with groups and rings organizing symmetry itself.",
      "Topology studies properties preserved under stretching, revealing why a coffee cup and a donut are secretly the same.",
      "Numerical methods solve equations approximately but reliably, the quiet engine behind simulation and graphics.",
      "Mathematical modeling translates messy reality into equations whose solutions guide real decisions."
    ],
    computing: [
      "Distributed systems split work across machines that fail independently, forcing designs that expect partitions.",
      "Compilers optimize through intermediate representations where decades of research pay off automatically.",
      "Type theory and program verification now prove critical software correct instead of merely testing it.",
      "Human-computer interaction studies how interfaces amplify or exhaust the people using them.",
      "Edge computing pushes inference near sensors, cutting latency and keeping private data local.",
      "Quantum computing exploits superposition for select speedups, though error correction remains the towering hurdle."
    ],
    physics: [
      "Lagrangian mechanics reframes dynamics as optimization, with nature extremizing action over all paths.",
      "Noether theorem ties every conservation law to a symmetry, the deepest pattern in all of physics.",
      "Chaos theory shows deterministic systems can be unpredictable, bounding forecasts of weather and orbits.",
      "Dimensional analysis checks equations and even derives scaling laws from units alone.",
      "Effective field theories describe each scale with its own laws while hiding deeper detail consistently.",
      "Precision measurement from atomic clocks to interferometers tests theory at ever finer resolution."
    ],
    chemistry: [
      "Molecular orbital theory predicts bonding and spectra from electron waves rather than dots and sticks.",
      "Acids and bases trade protons across scales from soil pH to enzyme active sites.",
      "Redox chemistry moves electrons through batteries, metabolism, and corrosion alike.",
      "Green chemistry redesigns synthesis to prevent waste instead of cleaning it afterward.",
      "Surface chemistry rules catalysis and adhesion, where monolayers decide macroscopic fate.",
      "Chemical education research shows misconceptions persist unless confronted with phenomena directly."
    ],
    biology: [
      "Developmental biology traces how one cell becomes an organism through gradients and gene cascades.",
      "Systems biology models whole networks, predicting emergent behavior no single-gene story captures.",
      "Epigenetics tunes gene expression without changing sequence, recording experience in chromatin.",
      "Symbiosis from mitochondria to microbiomes shows cooperation drives evolution as much as competition.",
      "Conservation physiology measures stress in wildlife to guide protection before populations crash.",
      "Synthetic biology engineers cells as chassis for medicines, materials, and sensors."
    ],
    earth_science: [
      "Hydrology follows water from clouds to aquifers, budgeting a resource civilization assumes.",
      "Seismology images the deep Earth with earthquake waves no drill will ever reach.",
      "Paleoclimate proxies from pollen to isotopes reconstruct climates no human recorded.",
      "Soil science treats dirt as living infrastructure whose loss would starve cities within years.",
      "Natural hazard assessment turns geology into zoning, insurance, and evacuation plans.",
      "Remote sensing watches deforestation, ice, and crops from orbit in near real time."
    ],
    astronomy: [
      "Telescopes collect scarce photons across the spectrum, each band revealing a different universe.",
      "Adaptive optics cancel atmospheric shimmer in real time, sharpening ground-based vision enormously.",
      "Astrometry measures stellar wobbles to weigh unseen planets around distant suns.",
      "Gravitational waves let astronomers hear black hole mergers no telescope could ever see.",
      "Citizen science classifies galaxies and hunts exoplanets at scales professionals cannot staff.",
      "Planetary defense tracks near-Earth objects and rehearses deflection before one aims at us."
    ],
    social_sciences: [
      "Game theory predicts strategic behavior from incentives, illuminating auctions, votes, and wars.",
      "Behavioral economics documents how framing and defaults steer choices rationality misses.",
      "Demography projects populations from fertility and migration, grounding policy in arithmetic.",
      "Criminology tests which interventions cut reoffending instead of merely punishing visibly.",
      "Urban economics explains rents, sprawl, and agglomeration through location tradeoffs.",
      "Science and technology studies ask who benefits when innovations reorganize work and power."
    ],
    philosophy: [
      "Aesthetics asks what makes art moving rather than merely decorative or skilled.",
      "Philosophy of science examines what separates mature theories from speculation.",
      "Free will debates weigh determinism against the responsibility practices societies need.",
      "Personal identity puzzles ask what makes a future self genuinely yours.",
      "Applied ethics brings theory to hospitals, battlefields, and newsrooms where stakes are concrete.",
      "Skepticism usefully pressures certainty, though radical doubt would paralyze action itself."
    ],
    engineering_and_trades: [
      "Apprenticeship transmits tacit skill that manuals approximate but never fully capture.",
      "Building codes encode lessons from fires and collapses so each generation need not relearn them.",
      "Preventive maintenance schedules intervention before wear becomes failure.",
      "Welding joins metals at the atomic level when heat, filler, and shielding gas align.",
      "Plumbing and HVAC hide in walls yet decide whether buildings stay healthy and habitable.",
      "Technical drawing remains the contract language between designer, fabricator, and inspector."
    ],
    advanced_sciences_and_humanities: [
      "Interdisciplinary teams borrow methods across fields, importing statistics into history and narrative into medicine.",
      "Digital humanities mine archives computationally, finding patterns no single reader could hold.",
      "Science communication translates findings without flattening uncertainty into false certainty.",
      "Research ethics review protects participants while keeping inquiry honest and reproducible.",
      "Bibliometrics measure influence imperfectly, so hiring wisely reads the work, not just the counts.",
      "Open science shares data and code so claims can be checked rather than merely trusted."
    ],
    artificial_intelligence: [
      "Evaluation harnesses now stress models on reasoning, safety, and honesty instead of trivia alone.",
      "Retrieval augmentation grounds generation in cited sources, cutting hallucination sharply.",
      "Reinforcement learning from human feedback aligns tone and helpfulness with annotator judgment.",
      "Interpretability research probes circuits inside models to explain surprising capabilities.",
      "AI safety studies misuse, misalignment, and concentration of power before deployment scales them.",
      "Small specialized models increasingly beat giants on narrow tasks at a fraction of the cost."
    ],
    astrophysics: [
      "Spectroscopy reads stellar chemistry from absorption lines like barcodes of the elements.",
      "Pulsars keep time better than atomic clocks, enabling tests of relativity in strong gravity.",
      "Gravitational lensing weighs galaxies and magnifies the infant universe behind them.",
      "Fast radio bursts flash with more energy than suns emit in days, and their sources are still debated.",
      "Exoplanet atmospheres are now probed for water, carbon dioxide, and potential biosignatures.",
      "Multimessenger astronomy pairs light with gravitational waves for a fuller event picture."
    ],
    cybernetics: [
      "Homeostatic circuits in bodies and machines both regulate through sensed error and response.",
      "Second-order cybernetics includes the observer, noting that measurement steers the system studied.",
      "Autopoiesis describes systems that produce their own components, from cells to conversations.",
      "Viable system models diagnose organizations by the feedback loops they lack.",
      "Human-in-the-loop automation keeps judgment where stakes exceed algorithmic confidence.",
      "Resilience engineering designs for graceful degradation instead of brittle perfection."
    ],
    quantum_mechanics: [
      "The double-slit experiment shows single particles interfering with themselves, defying classical pictures.",
      "Decoherence explains why everyday objects look classical despite underlying quantum rules.",
      "Quantum error correction protects fragile qubits by spreading information across many of them.",
      "Bell tests rule out local hidden variables, confirming entanglement is genuinely nonlocal.",
      "Quantum sensing already beats classical limits in clocks, magnetometers, and gravimeters.",
      "Interpretations from many-worlds to QBism debate what the mathematics means about reality."
    ],
    ancient_history: [
      "Cuneiform tablets record rations and epics alike, the paperwork of the first cities.",
      "Indus Valley cities laid out drains and baths with planning centuries ahead of their time.",
      "Greek democracy experimented with sortition and assembly rule at a scale modern states dwarf.",
      "Roman concrete set underwater, letting harbors and domes outlast their empire by millennia.",
      "Silk Road exchanges carried paper, plague, and faiths along with silk itself.",
      "Maya astronomers tracked Venus cycles with precision rivaling early telescopes."
    ]
  };
  /* Extra essay frames. {TOPIC} is replaced with the inline topic by the engine. */
  var STYLE = {
    intros: [
      `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold first-letter:text-indigo-500 first-letter:mr-3 first-letter:float-left leading-relaxed text-md">Few subjects reward close study as reliably as {TOPIC}. Beneath its familiar surface lies a network of causes, tradeoffs, and open questions that specialists still debate. This essay reconstructs that network step by step, beginning with first principles and ending with the frontiers where new results appear every year.</p>`,
      `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold first-letter:text-indigo-500 first-letter:mr-3 first-letter:float-left leading-relaxed text-md">To understand {TOPIC} is to understand a whole family of related ideas at once. Each concept in the family sharpens the others, so progress comes fastest to readers who map the connections early. What follows is that map: the core definitions, the classic results, the standard objections, and the live questions researchers argue about today.</p>`,
      `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold first-letter:text-indigo-500 first-letter:mr-3 first-letter:float-left leading-relaxed text-md">Ask three experts to define {TOPIC} and you will hear three answers that overlap but never quite match. That disagreement is not confusion; it marks a field rich enough to support multiple productive viewpoints. This analysis compares those viewpoints fairly, showing where each one explains the most and where each one runs out of road.</p>`,
      `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold first-letter:text-indigo-500 first-letter:mr-3 first-letter:float-left leading-relaxed text-md">The practical stakes of {TOPIC} grow every year as the subject moves from textbooks into daily decisions. Policymakers, engineers, and ordinary citizens now need working knowledge once reserved for specialists. This essay supplies that working knowledge: precise enough for study, plain enough for quick reference, and honest about what remains unknown.</p>`,
      `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold first-letter:text-indigo-500 first-letter:mr-3 first-letter:float-left leading-relaxed text-md">Every mature field has a canon of results that every newcomer must absorb, and {TOPIC} is no exception. Mastering these results pays compound interest, because later ideas reuse the same patterns in new disguises. This document collects the canon in one place, explains why each result matters, and points toward the problems still resisting solution.</p>`,
      `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold first-letter:text-indigo-500 first-letter:mr-3 first-letter:float-left leading-relaxed text-md">History shows that {TOPIC} advances in bursts: long plateaus of consolidation, then sudden breakthroughs that rewrite the textbooks. We appear to be living through one of those bursts now. This essay surveys what changed, what stayed constant, and which bets about the future look most defensible from current evidence.</p>`,
      `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold first-letter:text-indigo-500 first-letter:mr-3 first-letter:float-left leading-relaxed text-md">Students often meet {TOPIC} as a list of facts to memorize, which hides the reasoning that makes the subject genuinely interesting. Behind every formula and date stands an argument about how the world works. This analysis foregrounds those arguments, rebuilding the topic from evidence and logic rather than authority.</p>`,
      `<p class="text-slate-900 dark:text-slate-300 mb-6 first-letter:text-6xl first-letter:font-extrabold first-letter:text-indigo-500 first-letter:mr-3 first-letter:float-left leading-relaxed text-md">A serious treatment of {TOPIC} must balance breadth against depth: too wide and nothing is explained, too narrow and the context vanishes. This essay strikes that balance deliberately, giving each major subtopic enough room to stand on its own while keeping the through-line visible from introduction to conclusion.</p>`
    ],
    conclusions: [
      `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 leading-relaxed text-md">Stepping back, the study of {TOPIC} rewards readers who connect ideas rather than collect them. The definitions, mechanisms, and debates above form one coherent picture once their links are drawn. Keep that picture in mind and new results in this field will slot into place instead of piling up as isolated facts.</p>`,
      `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 leading-relaxed text-md">What emerges from this survey of {TOPIC} is a field that is simultaneously settled and open: settled in its foundations, open at its frontiers. Students should master the settled core first, then follow one open question deeply enough to feel how research actually moves. That combination of canon and curiosity is the fastest route to genuine understanding.</p>`,
      `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 leading-relaxed text-md">The strongest conclusion this analysis supports is a practical one: {TOPIC} is best learned by doing, not just reading. Work the examples, test the claims against data, argue with the standard explanations, and the abstractions will harden into intuition. Few investments of study time pay off as reliably across so many neighboring subjects.</p>`,
      `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 leading-relaxed text-md">Looking ahead, {TOPIC} will likely be reshaped by better instruments, larger datasets, and sharper theory arriving together. Readers who understand the current picture traced above will be positioned to judge those developments critically rather than merely consume them. In a fast-moving field, that judgment is the real durable skill.</p>`,
      `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 leading-relaxed text-md">If one theme unifies this account of {TOPIC}, it is that simple rules generate rich behavior once they interact at scale. Recognizing that pattern trains a habit of mind that transfers far beyond this topic: look for the rules, watch them interact, and expect emergence rather than magic. That habit is worth more than any single result collected here.</p>`,
      `<p class="text-slate-900 dark:text-slate-300 pt-6 mt-4 border-t border-slate-200 dark:border-slate-800 leading-relaxed text-md">This concludes the survey, but not the subject: {TOPIC} continues to evolve as new evidence and new thinkers enter the conversation. The frameworks above give readers solid footing for following that evolution. Return to primary sources, keep questioning the consensus, and treat every conclusion here as a checkpoint rather than a destination.</p>`
    ],
    transitions: [
      "Turning from definitions to mechanisms, the next question is how these pieces actually interact.",
      "With the foundations in place, we can now examine the classic results that define the field.",
      "The picture sharpens considerably once concrete examples replace abstract statements.",
      "Critics of the standard view raise three objections worth taking seriously in turn.",
      "Historical context helps here, because the present consensus emerged from genuine controversy.",
      "A closer look at the evidence separates what is proven from what is merely plausible.",
      "The practical consequences of these ideas are larger than the theory alone suggests.",
      "Comparisons with neighboring fields reveal both shared patterns and instructive contrasts.",
      "Before accepting any of this, consider the strongest counterargument and where it bites.",
      "Measurement deserves its own attention, since claims here stand or fall on data quality.",
      "The next layer of detail concerns edge cases that textbooks often relegate to footnotes.",
      "Stepping back for a moment clarifies why specialists care so much about these distinctions.",
      "Recent results have reopened questions that many assumed were settled decades ago.",
      "The following paragraphs connect this topic to decisions readers may actually face.",
      "Textbook treatments simplify; the complications below show what the simplifications cost.",
      "A useful test of understanding is whether these ideas survive contact with real examples.",
      "The debate is not merely academic, because rival views imply different courses of action.",
      "So far the account has been largely descriptive; the explanatory payoff comes next.",
      "Quantitative detail now replaces qualitative sketch, grounding intuition in numbers.",
      "The remaining puzzle pieces fall into place once this central mechanism is grasped."
    ]
  };
  /* Extra one-shot chat replies, appended to the matching INTENT_RESPONSES keys. */
  var INTENT = {
    CODING: [
      "When debugging, isolate the fault first: reproduce it minimally, then bisect the suspect code until one line is to blame.",
      "Readable code beats clever code. Name things honestly, keep functions short, and let the structure tell the story.",
      "Learn one language deeply before collecting more. Control flow, data structures, and debugging transfer everywhere.",
      "Version control turns fear into curiosity: commit often, branch freely, and every experiment becomes reversible.",
      "Big-O thinking saves more time than any profiler. Fix the algorithm before you micro-opt so much as a loop.",
      "Rubber-duck the bug out loud. Explaining each line forces the assumption you skipped to surface."
    ],
    ADVICE: [
      "Break the goal into a next physical action under ten minutes. Momentum beats motivation nearly every time.",
      "Decide by expected value, not by fear of regret. Write the options, odds, and payoffs down first.",
      "Protect deep-work mornings ruthlessly. Shallow tasks expand to fill whatever attention you allow them.",
      "Ask for advice with specifics: context, options considered, and the exact decision you face.",
      "Two good options mean you cannot lose badly. Pick one fast and invest the saved worry in execution.",
      "Track inputs, not just outcomes. You control reps completed, pages read, and calls made."
    ],
    FOOD: [
      "Salt in layers as you cook rather than only at the end; each layer seasons more evenly with less total.",
      "Rest meat after cooking so juices redistribute instead of flooding the cutting board.",
      "Acid at the finish brightens heavy dishes the way salt deepens bland ones. Taste, then adjust.",
      "Mise en place is not fussiness; it is the difference between calm cooking and burnt garlic.",
      "Learn five versatile sauces and weeknight dinners assemble themselves around protein plus vegetable.",
      "A sharp knife is safer than a dull one, because it goes where you aim instead of sliding off."
    ],
    MUSIC: [
      "Practice slowly enough to play perfectly, then raise tempo in small steps. Speed is accuracy repeated.",
      "Learn songs by ear in chunks: bass line first, then chords, then melody details last.",
      "Rhythm practice with a metronome fixes more performances than extra repertoire ever will.",
      "Record yourself weekly. The playback reveals timing and tone issues live playing hides.",
      "Study one genre deeply before fusing styles; vocabulary first, then your own sentences.",
      "Protect your hearing early. Tinnitus is forever, and foam plugs cost almost nothing."
    ],
    HOBBIES: [
      "Pick a hobby with a visible skill ladder so progress stays motivating month after month.",
      "Budget hobbies by time first, money second. Ten focused hours beats a full gear closet.",
      "Join a club or jam early. Social accountability doubles how long beginners stick around.",
      "Document your work from day one; the archive becomes both portfolio and motivation.",
      "Rotate one active and one calm hobby to balance energy across the week.",
      "Teach what you learn quickly. Explaining cements skills faster than solo repetition."
    ],
    DREAM: [
      "Keep a notebook by the bed and write before moving; dreams evaporate within minutes of waking.",
      "Consistent sleep and wake times improve dream recall more than any supplement claims to.",
      "Reality checks during the day sometimes carry into dreams and trigger lucidity.",
      "Stress dreams often replay the feeling, not the facts. Name the waking worry underneath.",
      "Limit late screens and caffeine; both fragment the REM sleep where vivid dreams live.",
      "Treat nightmares as messages, not threats: rewrite the ending while awake to defuse them."
    ],
    COMPLAINT: [
      "Name the single most annoying subproblem and attack only that for the next twenty minutes.",
      "Venting helps briefly; then convert the complaint into a request or a workaround.",
      "Check the basics first: rest, food, and a walk resolve a surprising share of frustration.",
      "Write the problem down precisely. Vague annoyance becomes a solvable ticket once specified.",
      "Ask whether this will matter in a week. If not, downgrade it and move on deliberately.",
      "Borrow someone calm brain for five minutes; fresh eyes spot the assumed constraint."
    ],
    JOKE: [
      "Why do Java developers wear glasses? Because they do not C#.",
      "There are only 10 kinds of people: those who understand ternary and those who do not.",
      "Why did the physics student break up with the biology student? There was no chemistry.",
      "I told my computer I needed a break. Now it will not stop sending me KitKats.",
      "Why do mathematicians hate the outdoors? Too many natural logs and no place to pi.",
      "A SQL query walks into a bar, sees two tables, and asks: mind if I join you?"
    ]
  };
  window.COMPOSE_DB_EXTRA = EXTRA;
  window.COMPOSE_DB_CORE_ADD = CORE_ADD;
  window.COMPOSE_STYLE_EXTRA = STYLE;
  window.COMPOSE_INTENT_EXTRA = INTENT;
})();
