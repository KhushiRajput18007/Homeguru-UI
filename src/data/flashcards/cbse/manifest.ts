/**
 * CBSE Curriculum Manifest — Classes 9–12
 * Academic Year 2026–27
 *
 * Sources:
 *  - CBSE Curriculum 2024–25 (Secondary & Senior Secondary)
 *  - NCERT chapter listings (publicly available)
 *
 * COPYRIGHT NOTICE:
 *  NCERT textbooks are copyrighted © National Council of Educational
 *  Research and Training, New Delhi. This manifest contains only chapter
 *  titles and topic headings, which are factual and non-copyrightable.
 *  Flashcard content is independently authored, based on the curriculum
 *  scope, and does NOT reproduce any NCERT textbook passage verbatim.
 *  Any use in a published product must comply with NCERT's reuse terms:
 *  https://ncert.nic.in/textbook.php
 */

import type { CurriculumManifest } from "../types";

export const CBSE_MANIFEST: CurriculumManifest = {
  version:      "2026-27",
  academicYear: "2026–27",
  board:        "CBSE",
  generatedAt:  "2026-12-09",

  subjects: [
    /* ═══════════════════════════════════
       CLASS 9
    ═══════════════════════════════════ */
    {
      subjectId: "cbse-9-maths",
      name: "Mathematics",
      classLevel: "Class 9",
      board: "CBSE",
      stream: "General",
      chapters: [
        { chapterNo:1,  title:"Number Systems",                     topics:["Rational Numbers","Irrational Numbers","Real Numbers","Number Line","Laws of Exponents"],                            status:"generated", cardCount:24, deckId:"cbse-9-maths-ch1" },
        { chapterNo:2,  title:"Polynomials",                         topics:["Degree","Types of Polynomials","Zeroes","Remainder Theorem","Factor Theorem","Factorisation"],                       status:"generated", cardCount:24, deckId:"cbse-9-maths-ch2" },
        { chapterNo:3,  title:"Coordinate Geometry",                 topics:["Cartesian Plane","Axes","Quadrants","Plotting Points","Distance Formula Intro"],                                     status:"generated", cardCount:20, deckId:"cbse-9-maths-ch3" },
        { chapterNo:4,  title:"Linear Equations in Two Variables",   topics:["Solution of Linear Equation","Graph of Linear Equation","Lines Parallel to Axes"],                                   status:"generated", cardCount:20, deckId:"cbse-9-maths-ch4" },
        { chapterNo:5,  title:"Introduction to Euclid's Geometry",   topics:["Euclid's Definitions","Axioms","Postulates","Theorems"],                                                             status:"generated", cardCount:20, deckId:"cbse-9-maths-ch5" },
        { chapterNo:6,  title:"Lines and Angles",                    topics:["Angle Types","Intersecting Lines","Parallel Lines","Transversal","Angle Sum Property"],                              status:"generated", cardCount:24, deckId:"cbse-9-maths-ch6" },
        { chapterNo:7,  title:"Triangles",                           topics:["Congruence","SAS / ASA / SSS / RHS","Properties of Triangles","Inequalities"],                                      status:"generated", cardCount:24, deckId:"cbse-9-maths-ch7" },
        { chapterNo:8,  title:"Quadrilaterals",                      topics:["Properties","Mid-Point Theorem","Types of Quadrilaterals"],                                                          status:"generated", cardCount:20, deckId:"cbse-9-maths-ch8" },
        { chapterNo:9,  title:"Circles",                             topics:["Chord","Angle Subtended","Perpendicular from Centre","Cyclic Quadrilateral"],                                       status:"generated", cardCount:24, deckId:"cbse-9-maths-ch9" },
        { chapterNo:10, title:"Heron's Formula",                     topics:["Area of Triangle","Semi-Perimeter","Heron's Formula","Application"],                                                status:"generated", cardCount:20, deckId:"cbse-9-maths-ch10" },
        { chapterNo:11, title:"Surface Areas and Volumes",           topics:["Cuboid","Cube","Cylinder","Cone","Sphere","Hemisphere"],                                                             status:"generated", cardCount:24, deckId:"cbse-9-maths-ch11" },
        { chapterNo:12, title:"Statistics",                          topics:["Data Collection","Frequency Distribution","Bar Graphs","Histograms","Mean Median Mode"],                            status:"generated", cardCount:24, deckId:"cbse-9-maths-ch12" },
      ],
    },

    {
      subjectId: "cbse-9-science",
      name: "Science",
      classLevel: "Class 9",
      board: "CBSE",
      stream: "General",
      chapters: [
        { chapterNo:1,  title:"Matter in Our Surroundings",           topics:["States of Matter","Evaporation","Latent Heat","Sublimation"],                                                       status:"generated", cardCount:24, deckId:"cbse-9-sci-ch1" },
        { chapterNo:2,  title:"Is Matter Around Us Pure?",             topics:["Mixtures","Solutions","Separation Techniques","Elements and Compounds"],                                           status:"generated", cardCount:24, deckId:"cbse-9-sci-ch2" },
        { chapterNo:3,  title:"Atoms and Molecules",                   topics:["Dalton's Theory","Symbols","Formulae","Mole Concept","Avogadro's Number"],                                        status:"generated", cardCount:24, deckId:"cbse-9-sci-ch3" },
        { chapterNo:4,  title:"Structure of the Atom",                 topics:["Thomson Model","Rutherford Model","Bohr Model","Valency","Isotopes"],                                              status:"generated", cardCount:24, deckId:"cbse-9-sci-ch4" },
        { chapterNo:5,  title:"The Fundamental Unit of Life",          topics:["Cell Discovery","Prokaryote vs Eukaryote","Cell Organelles","Cell Membrane","Nucleus"],                            status:"generated", cardCount:24, deckId:"cbse-9-sci-ch5" },
        { chapterNo:6,  title:"Tissues",                               topics:["Meristematic","Permanent Tissues","Animal Tissues","Epithelial Connective Muscular Nervous"],                     status:"generated", cardCount:24, deckId:"cbse-9-sci-ch6" },
        { chapterNo:7,  title:"Motion",                                topics:["Scalar and Vector","Speed Velocity","Equations of Motion","Circular Motion"],                                     status:"generated", cardCount:24, deckId:"cbse-9-sci-ch7" },
        { chapterNo:8,  title:"Force and Laws of Motion",              topics:["Newton's Laws","Inertia","Momentum","Conservation of Momentum"],                                                  status:"generated", cardCount:24, deckId:"cbse-9-sci-ch8" },
        { chapterNo:9,  title:"Gravitation",                           topics:["Universal Law of Gravitation","Free Fall","Mass vs Weight","Archimedes' Principle","Pressure in Fluids"],        status:"generated", cardCount:24, deckId:"cbse-9-sci-ch9" },
        { chapterNo:10, title:"Work and Energy",                       topics:["Work Done","Kinetic Energy","Potential Energy","Law of Conservation of Energy","Power"],                          status:"generated", cardCount:24, deckId:"cbse-9-sci-ch10" },
        { chapterNo:11, title:"Sound",                                  topics:["Nature of Sound","Propagation","Reflection","Echo","SONAR","Human Ear"],                                         status:"generated", cardCount:24, deckId:"cbse-9-sci-ch11" },
        { chapterNo:12, title:"Improvement in Food Resources",          topics:["Crop Improvement","Crop Protection","Animal Husbandry","Poultry Fisheries"],                                     status:"pending",   cardCount:0 },
      ],
    },

    /* ═══════════════════════════════════
       CLASS 10
    ═══════════════════════════════════ */
    {
      subjectId: "cbse-10-maths",
      name: "Mathematics",
      classLevel: "Class 10",
      board: "CBSE",
      stream: "General",
      chapters: [
        { chapterNo:1,  title:"Real Numbers",                         topics:["Euclid's Division Lemma","Fundamental Theorem of Arithmetic","Irrational Numbers","Decimal Expansions"],           status:"generated", cardCount:24, deckId:"cbse-10-maths-ch1" },
        { chapterNo:2,  title:"Polynomials",                          topics:["Zeroes and Coefficients","Division Algorithm","Cubic Polynomials"],                                                 status:"generated", cardCount:24, deckId:"cbse-10-maths-ch2" },
        { chapterNo:3,  title:"Pair of Linear Equations in Two Variables", topics:["Graphical Method","Substitution","Elimination","Cross-Multiplication","Consistency"],                        status:"generated", cardCount:24, deckId:"cbse-10-maths-ch3" },
        { chapterNo:4,  title:"Quadratic Equations",                  topics:["Standard Form","Factorisation","Completing the Square","Quadratic Formula","Discriminant","Nature of Roots"],     status:"generated", cardCount:24, deckId:"cbse-10-maths-ch4" },
        { chapterNo:5,  title:"Arithmetic Progressions",              topics:["General Term","Sum of n Terms","Applications"],                                                                    status:"generated", cardCount:24, deckId:"cbse-10-maths-ch5" },
        { chapterNo:6,  title:"Triangles",                            topics:["Similarity Criteria","Basic Proportionality Theorem","Pythagoras Theorem","Areas"],                                status:"generated", cardCount:24, deckId:"cbse-10-maths-ch6" },
        { chapterNo:7,  title:"Coordinate Geometry",                  topics:["Distance Formula","Section Formula","Area of Triangle","Collinearity"],                                            status:"generated", cardCount:24, deckId:"cbse-10-maths-ch7" },
        { chapterNo:8,  title:"Introduction to Trigonometry",         topics:["Trigonometric Ratios","Specific Angles","Complementary Angles","Trigonometric Identities"],                       status:"generated", cardCount:24, deckId:"cbse-10-maths-ch8" },
        { chapterNo:9,  title:"Some Applications of Trigonometry",    topics:["Heights and Distances","Angle of Elevation","Angle of Depression"],                                               status:"generated", cardCount:20, deckId:"cbse-10-maths-ch9" },
        { chapterNo:10, title:"Circles",                              topics:["Tangent Properties","Number of Tangents","Tangent from External Point"],                                           status:"generated", cardCount:20, deckId:"cbse-10-maths-ch10" },
        { chapterNo:11, title:"Areas Related to Circles",             topics:["Perimeter and Area","Sector","Segment","Combinations with Shapes"],                                               status:"generated", cardCount:20, deckId:"cbse-10-maths-ch11" },
        { chapterNo:12, title:"Surface Areas and Volumes",            topics:["Cuboid Cylinder Cone Sphere","Frustum","Combination of Solids","Conversion of Shapes"],                           status:"generated", cardCount:24, deckId:"cbse-10-maths-ch12" },
        { chapterNo:13, title:"Statistics",                           topics:["Mean of Grouped Data","Median Mode","Ogives","Cumulative Frequency"],                                             status:"generated", cardCount:24, deckId:"cbse-10-maths-ch13" },
        { chapterNo:14, title:"Probability",                          topics:["Classical Probability","Experimental Probability","Complementary Events","Simple Problems"],                      status:"generated", cardCount:24, deckId:"cbse-10-maths-ch14" },
      ],
    },

    {
      subjectId: "cbse-10-science",
      name: "Science",
      classLevel: "Class 10",
      board: "CBSE",
      stream: "General",
      chapters: [
        { chapterNo:1,  title:"Chemical Reactions and Equations",     topics:["Balancing Equations","Types of Reactions","Redox","Effects of Oxidation"],                                        status:"generated", cardCount:24, deckId:"cbse-10-sci-ch1" },
        { chapterNo:2,  title:"Acids, Bases and Salts",               topics:["Properties","Indicators","pH Scale","Neutralisation","Salts in Daily Life"],                                      status:"generated", cardCount:24, deckId:"cbse-10-sci-ch2" },
        { chapterNo:3,  title:"Metals and Non-Metals",                topics:["Physical Properties","Chemical Properties","Ionic Bond Formation","Reactivity Series","Corrosion"],               status:"generated", cardCount:24, deckId:"cbse-10-sci-ch3" },
        { chapterNo:4,  title:"Carbon and Its Compounds",             topics:["Covalent Bond","Homologous Series","Functional Groups","Nomenclature","Reactions of Carbon Compounds"],           status:"generated", cardCount:24, deckId:"cbse-10-sci-ch4" },
        { chapterNo:5,  title:"Life Processes",                       topics:["Nutrition","Respiration","Transportation","Excretion in Plants and Animals"],                                     status:"generated", cardCount:24, deckId:"cbse-10-sci-ch5" },
        { chapterNo:6,  title:"Control and Coordination",             topics:["Nervous System","Reflex Action","Endocrine System","Hormones","Plant Hormones"],                                  status:"generated", cardCount:24, deckId:"cbse-10-sci-ch6" },
        { chapterNo:7,  title:"How Do Organisms Reproduce?",          topics:["Asexual Reproduction","Sexual Reproduction","Reproductive Health"],                                               status:"generated", cardCount:24, deckId:"cbse-10-sci-ch7" },
        { chapterNo:8,  title:"Heredity",                             topics:["Inheritance","Mendel's Laws","Sex Determination","Evolution vs Speciation"],                                      status:"generated", cardCount:24, deckId:"cbse-10-sci-ch8" },
        { chapterNo:9,  title:"Light – Reflection and Refraction",    topics:["Reflection Laws","Mirror Formula","Refraction","Snell's Law","Lens Formula","Power of Lens"],                    status:"generated", cardCount:24, deckId:"cbse-10-sci-ch9" },
        { chapterNo:10, title:"The Human Eye and the Colourful World",topics:["Human Eye Structure","Defects","Refraction through Prism","Dispersion","Scattering of Light"],                   status:"generated", cardCount:24, deckId:"cbse-10-sci-ch10" },
        { chapterNo:11, title:"Electricity",                          topics:["Ohm's Law","Resistance","Series and Parallel Circuits","Heating Effect","Power"],                                 status:"generated", cardCount:24, deckId:"cbse-10-sci-ch11" },
        { chapterNo:12, title:"Magnetic Effects of Electric Current",  topics:["Oersted's Experiment","Magnetic Field","Fleming's Rules","Electric Motor","Generator","Domestic Wiring"],        status:"generated", cardCount:24, deckId:"cbse-10-sci-ch12" },
        { chapterNo:13, title:"Our Environment",                      topics:["Ecosystem","Food Chain","Ozone Layer","Waste Management"],                                                        status:"generated", cardCount:20, deckId:"cbse-10-sci-ch13" },
      ],
    },

    /* ═══════════════════════════════════
       CLASS 11 — SCIENCE STREAM
    ═══════════════════════════════════ */
    {
      subjectId: "cbse-11-physics",
      name: "Physics",
      classLevel: "Class 11",
      board: "CBSE",
      stream: "Science",
      chapters: [
        { chapterNo:1,  title:"Physical World",                       topics:["Scope of Physics","Fundamental Forces","Nature of Physical Laws"],                                                 status:"generated", cardCount:20, deckId:"cbse-11-phy-ch1" },
        { chapterNo:2,  title:"Units and Measurement",                topics:["SI Units","Fundamental and Derived Units","Significant Figures","Errors","Dimensional Analysis"],                 status:"generated", cardCount:24, deckId:"cbse-11-phy-ch2" },
        { chapterNo:3,  title:"Motion in a Straight Line",            topics:["Displacement Velocity Acceleration","Uniform Motion","Equations of Motion","Graphs"],                             status:"generated", cardCount:24, deckId:"cbse-11-phy-ch3" },
        { chapterNo:4,  title:"Motion in a Plane",                    topics:["Vectors","Resolution","Projectile Motion","Relative Motion","Circular Motion"],                                   status:"generated", cardCount:24, deckId:"cbse-11-phy-ch4" },
        { chapterNo:5,  title:"Laws of Motion",                       topics:["Newton's Laws","Inertia","Friction","Circular Motion Dynamics"],                                                  status:"generated", cardCount:24, deckId:"cbse-11-phy-ch5" },
        { chapterNo:6,  title:"Work, Energy and Power",               topics:["Work-Energy Theorem","Kinetic and Potential Energy","Conservative Forces","Collisions"],                          status:"generated", cardCount:24, deckId:"cbse-11-phy-ch6" },
        { chapterNo:7,  title:"System of Particles and Rotational Motion", topics:["Centre of Mass","Angular Velocity","Torque","Angular Momentum","Moment of Inertia"],                        status:"generated", cardCount:24, deckId:"cbse-11-phy-ch7" },
        { chapterNo:8,  title:"Gravitation",                          topics:["Universal Gravitation","Kepler's Laws","Gravitational Potential Energy","Escape Velocity","Orbital Mechanics"],   status:"generated", cardCount:24, deckId:"cbse-11-phy-ch8" },
        { chapterNo:9,  title:"Mechanical Properties of Solids",      topics:["Stress Strain","Young's Modulus","Bulk Modulus","Shear Modulus","Elastic Potential Energy"],                      status:"generated", cardCount:24, deckId:"cbse-11-phy-ch9" },
        { chapterNo:10, title:"Mechanical Properties of Fluids",      topics:["Pressure","Pascal's Law","Buoyancy","Streamline Flow","Bernoulli's Theorem","Viscosity","Surface Tension"],      status:"generated", cardCount:24, deckId:"cbse-11-phy-ch10" },
        { chapterNo:11, title:"Thermal Properties of Matter",         topics:["Temperature Scales","Thermal Expansion","Specific Heat","Calorimetry","Change of State","Heat Transfer"],        status:"generated", cardCount:24, deckId:"cbse-11-phy-ch11" },
        { chapterNo:12, title:"Thermodynamics",                       topics:["Zeroth to Third Laws","Internal Energy","Work Done by Gas","Heat Engines","Carnot Cycle","Entropy"],              status:"generated", cardCount:24, deckId:"cbse-11-phy-ch12" },
        { chapterNo:13, title:"Kinetic Theory",                       topics:["Kinetic Theory of Gases","Pressure of Gas","Degrees of Freedom","Mean Free Path","Specific Heats of Gases"],    status:"generated", cardCount:24, deckId:"cbse-11-phy-ch13" },
        { chapterNo:14, title:"Oscillations",                         topics:["SHM","Period and Frequency","Simple Pendulum","Spring Systems","Damped Oscillations","Resonance"],                status:"generated", cardCount:24, deckId:"cbse-11-phy-ch14" },
        { chapterNo:15, title:"Waves",                                topics:["Wave Types","Speed of Wave","Principle of Superposition","Reflection","Standing Waves","Beats","Doppler Effect"], status:"generated", cardCount:24, deckId:"cbse-11-phy-ch15" },
      ],
    },

    {
      subjectId: "cbse-11-chemistry",
      name: "Chemistry",
      classLevel: "Class 11",
      board: "CBSE",
      stream: "Science",
      chapters: [
        { chapterNo:1,  title:"Some Basic Concepts of Chemistry",     topics:["Matter","Mole Concept","Stoichiometry","Concentration Terms"],                                                     status:"generated", cardCount:24, deckId:"cbse-11-chem-ch1" },
        { chapterNo:2,  title:"Structure of Atom",                    topics:["Bohr Model","Quantum Numbers","Orbitals","Electronic Configuration","Aufbau Principle"],                          status:"generated", cardCount:24, deckId:"cbse-11-chem-ch2" },
        { chapterNo:3,  title:"Classification of Elements",           topics:["Mendeleev's Periodic Law","Modern Periodic Table","Trends","Periodicity"],                                        status:"generated", cardCount:24, deckId:"cbse-11-chem-ch3" },
        { chapterNo:4,  title:"Chemical Bonding and Molecular Structure", topics:["Ionic Bond","Covalent Bond","VSEPR","Hybridisation","Hydrogen Bond","Dipole Moment"],                        status:"generated", cardCount:24, deckId:"cbse-11-chem-ch4" },
        { chapterNo:5,  title:"States of Matter",                     topics:["Gas Laws","Kinetic Molecular Theory","Real Gases","Vapour Pressure"],                                             status:"generated", cardCount:24, deckId:"cbse-11-chem-ch5" },
        { chapterNo:6,  title:"Thermodynamics",                       topics:["System Surroundings","First Law","Enthalpy","Hess's Law","Entropy","Gibbs Energy"],                               status:"generated", cardCount:24, deckId:"cbse-11-chem-ch6" },
        { chapterNo:7,  title:"Equilibrium",                          topics:["Dynamic Equilibrium","Law of Mass Action","Kc and Kp","Le Chatelier's Principle","Ionic Equilibrium","pH"],      status:"generated", cardCount:24, deckId:"cbse-11-chem-ch7" },
        { chapterNo:8,  title:"Redox Reactions",                      topics:["Oxidation and Reduction","Oxidation Number","Balancing Redox Equations","Electrode Reactions"],                  status:"generated", cardCount:24, deckId:"cbse-11-chem-ch8" },
        { chapterNo:9,  title:"Hydrogen",                             topics:["Isotopes","Properties","Water Structure","Hard Water","Hydrogen Peroxide"],                                       status:"pending",   cardCount:0, notes:"Foundational; will generate after Bonding deck" },
        { chapterNo:10, title:"The s-Block Elements",                 topics:["Alkali Metals","Alkaline Earth Metals","Anomalous Properties","Compounds"],                                       status:"generated", cardCount:24, deckId:"cbse-11-chem-ch10" },
        { chapterNo:11, title:"The p-Block Elements",                 topics:["Group 13 and 14","Boron Family","Carbon Family","Allotropes","Silicates"],                                        status:"generated", cardCount:24, deckId:"cbse-11-chem-ch11" },
        { chapterNo:12, title:"Organic Chemistry – Basic Principles", topics:["Hybridisation","Homolytic Fission","Inductive Effect","Resonance","Electrophile Nucleophile"],                   status:"generated", cardCount:24, deckId:"cbse-11-chem-ch12" },
        { chapterNo:13, title:"Hydrocarbons",                         topics:["Alkanes Alkenes Alkynes","Nomenclature","Reactions","Aromatic Compounds","Benzene"],                              status:"generated", cardCount:24, deckId:"cbse-11-chem-ch13" },
      ],
    },

    /* ═══════════════════════════════════
       CLASS 12 — SCIENCE STREAM
    ═══════════════════════════════════ */
    {
      subjectId: "cbse-12-physics",
      name: "Physics",
      classLevel: "Class 12",
      board: "CBSE",
      stream: "Science",
      chapters: [
        { chapterNo:1,  title:"Electric Charges and Fields",          topics:["Coulomb's Law","Electric Field","Gauss's Law","Electric Flux"],                                                   status:"generated", cardCount:24, deckId:"cbse-12-phy-ch1" },
        { chapterNo:2,  title:"Electrostatic Potential and Capacitance", topics:["Electric Potential","Potential Energy","Capacitors","Dielectrics","Energy Stored"],                           status:"generated", cardCount:24, deckId:"cbse-12-phy-ch2" },
        { chapterNo:3,  title:"Current Electricity",                   topics:["Ohm's Law","Resistance","Kirchhoff's Laws","Wheatstone Bridge","Meter Bridge","Potentiometer"],                 status:"generated", cardCount:24, deckId:"cbse-12-phy-ch3" },
        { chapterNo:4,  title:"Moving Charges and Magnetism",         topics:["Biot-Savart Law","Ampere's Law","Force on Current","Magnetic Moment","Cyclotron"],                              status:"generated", cardCount:24, deckId:"cbse-12-phy-ch4" },
        { chapterNo:5,  title:"Magnetism and Matter",                 topics:["Bar Magnet","Magnetic Properties","Gauss's Law for Magnetism","Hysteresis"],                                   status:"generated", cardCount:20, deckId:"cbse-12-phy-ch5" },
        { chapterNo:6,  title:"Electromagnetic Induction",            topics:["Faraday's Laws","Lenz's Law","Mutual Inductance","Self Inductance","AC Generator"],                             status:"generated", cardCount:24, deckId:"cbse-12-phy-ch6" },
        { chapterNo:7,  title:"Alternating Current",                  topics:["AC Circuits","Impedance","Resonance","Power Factor","Transformers"],                                            status:"generated", cardCount:24, deckId:"cbse-12-phy-ch7" },
        { chapterNo:8,  title:"Electromagnetic Waves",                topics:["EM Spectrum","Characteristics","Applications"],                                                                  status:"generated", cardCount:20, deckId:"cbse-12-phy-ch8" },
        { chapterNo:9,  title:"Ray Optics and Optical Instruments",   topics:["Reflection","Refraction","Total Internal Reflection","Lenses","Optical Instruments"],                           status:"generated", cardCount:24, deckId:"cbse-12-phy-ch9" },
        { chapterNo:10, title:"Wave Optics",                          topics:["Huygens' Principle","Interference","Young's Double Slit","Diffraction","Polarisation"],                         status:"generated", cardCount:24, deckId:"cbse-12-phy-ch10" },
        { chapterNo:11, title:"Dual Nature of Radiation and Matter",  topics:["Photoelectric Effect","Einstein's Equation","de Broglie Hypothesis","Davisson-Germer"],                        status:"generated", cardCount:24, deckId:"cbse-12-phy-ch11" },
        { chapterNo:12, title:"Atoms",                                topics:["Rutherford Model","Bohr's Model","Energy Levels","Hydrogen Spectrum"],                                          status:"generated", cardCount:24, deckId:"cbse-12-phy-ch12" },
        { chapterNo:13, title:"Nuclei",                               topics:["Nuclear Composition","Mass Defect","Binding Energy","Radioactivity","Nuclear Reactions"],                       status:"generated", cardCount:24, deckId:"cbse-12-phy-ch13" },
        { chapterNo:14, title:"Semiconductor Electronics",            topics:["Energy Bands","p-n Junction","Transistor","Logic Gates","Rectification"],                                       status:"generated", cardCount:24, deckId:"cbse-12-phy-ch14" },
      ],
    },

    {
      subjectId: "cbse-12-chemistry",
      name: "Chemistry",
      classLevel: "Class 12",
      board: "CBSE",
      stream: "Science",
      chapters: [
        { chapterNo:1,  title:"The Solid State",                      topics:["Types of Solids","Unit Cell","Crystal Defects","Electrical Properties"],                                        status:"generated", cardCount:24, deckId:"cbse-12-chem-ch1" },
        { chapterNo:2,  title:"Solutions",                            topics:["Types of Solutions","Henry's Law","Raoult's Law","Colligative Properties","van't Hoff Factor"],                 status:"generated", cardCount:24, deckId:"cbse-12-chem-ch2" },
        { chapterNo:3,  title:"Electrochemistry",                     topics:["Electrochemical Cells","Nernst Equation","Electrolysis","Faraday's Laws","Corrosion"],                         status:"generated", cardCount:24, deckId:"cbse-12-chem-ch3" },
        { chapterNo:4,  title:"Chemical Kinetics",                    topics:["Rate of Reaction","Rate Law","Activation Energy","Arrhenius Equation","Mechanisms"],                           status:"generated", cardCount:24, deckId:"cbse-12-chem-ch4" },
        { chapterNo:5,  title:"Surface Chemistry",                    topics:["Adsorption","Colloids","Emulsions","Catalysis"],                                                               status:"generated", cardCount:20, deckId:"cbse-12-chem-ch5" },
        { chapterNo:6,  title:"General Principles of Isolation",      topics:["Metallurgy","Concentration Ore","Reduction","Refining"],                                                      status:"pending",   cardCount:0 },
        { chapterNo:7,  title:"The p-Block Elements (Class 12)",      topics:["Group 15 to 18","Nitrogen Family","Halogen Group","Noble Gases","Compounds"],                                 status:"generated", cardCount:24, deckId:"cbse-12-chem-ch7" },
        { chapterNo:8,  title:"The d- and f-Block Elements",          topics:["Transition Metals","Properties","Lanthanides","Actinides","Coordination Compounds Intro"],                    status:"generated", cardCount:24, deckId:"cbse-12-chem-ch8" },
        { chapterNo:9,  title:"Coordination Compounds",               topics:["IUPAC Nomenclature","Isomerism","Crystal Field Theory","Colour","Magnetic Properties"],                       status:"generated", cardCount:24, deckId:"cbse-12-chem-ch9" },
        { chapterNo:10, title:"Haloalkanes and Haloarenes",           topics:["Nomenclature","Reactions","SN1 SN2","Elimination","Optical Activity"],                                        status:"generated", cardCount:24, deckId:"cbse-12-chem-ch10" },
        { chapterNo:11, title:"Alcohols, Phenols and Ethers",         topics:["Nomenclature","Preparation","Reactions","Acidity","Uses"],                                                    status:"generated", cardCount:24, deckId:"cbse-12-chem-ch11" },
        { chapterNo:12, title:"Aldehydes, Ketones and Carboxylic Acids", topics:["Nomenclature","Preparation","Reactions","Nucleophilic Addition","Carbonyl Chemistry"],                     status:"generated", cardCount:24, deckId:"cbse-12-chem-ch12" },
        { chapterNo:13, title:"Amines",                               topics:["Classification","Nomenclature","Preparation","Reactions","Basicity","Diazonium Salts"],                       status:"generated", cardCount:24, deckId:"cbse-12-chem-ch13" },
        { chapterNo:14, title:"Biomolecules",                         topics:["Carbohydrates","Proteins","Enzymes","Vitamins","Nucleic Acids","Hormones"],                                   status:"generated", cardCount:24, deckId:"cbse-12-chem-ch14" },
      ],
    },

    {
      subjectId: "cbse-12-biology",
      name: "Biology",
      classLevel: "Class 12",
      board: "CBSE",
      stream: "Science",
      chapters: [
        { chapterNo:1,  title:"Reproduction in Organisms",            topics:["Asexual Reproduction","Sexual Reproduction","Life Span"],                                                       status:"generated", cardCount:20, deckId:"cbse-12-bio-ch1" },
        { chapterNo:2,  title:"Sexual Reproduction in Flowering Plants", topics:["Flower Structure","Pollination","Fertilisation","Fruits and Seeds","Apomixis"],                              status:"generated", cardCount:24, deckId:"cbse-12-bio-ch2" },
        { chapterNo:3,  title:"Human Reproduction",                   topics:["Reproductive Organs","Gametogenesis","Fertilisation","Pregnancy","Parturition"],                               status:"generated", cardCount:24, deckId:"cbse-12-bio-ch3" },
        { chapterNo:4,  title:"Reproductive Health",                  topics:["STIs","Contraception","MTP","Infertility","ART"],                                                              status:"generated", cardCount:20, deckId:"cbse-12-bio-ch4" },
        { chapterNo:5,  title:"Principles of Inheritance",            topics:["Mendel's Laws","Dihybrid Cross","Linkage","Mutations","Human Genetics","Pedigree"],                            status:"generated", cardCount:24, deckId:"cbse-12-bio-ch5" },
        { chapterNo:6,  title:"Molecular Basis of Inheritance",       topics:["DNA Structure","Replication","Transcription","Translation","Gene Regulation","Human Genome Project"],         status:"generated", cardCount:24, deckId:"cbse-12-bio-ch6" },
        { chapterNo:7,  title:"Evolution",                            topics:["Origin of Life","Darwinism","Natural Selection","Speciation","Hardy-Weinberg","Human Evolution"],             status:"generated", cardCount:24, deckId:"cbse-12-bio-ch7" },
        { chapterNo:8,  title:"Human Health and Disease",             topics:["Immunity","Vaccines","AIDS","Cancer","Drugs and Alcohol"],                                                    status:"generated", cardCount:24, deckId:"cbse-12-bio-ch8" },
        { chapterNo:9,  title:"Strategies for Enhancement in Food",   topics:["Plant Breeding","Animal Breeding","Single Cell Protein","Tissue Culture"],                                   status:"pending",   cardCount:0 },
        { chapterNo:10, title:"Microbes in Human Welfare",            topics:["Useful Microbes","Sewage Treatment","Biogas","Biocontrol","Biofertilisers"],                                  status:"generated", cardCount:20, deckId:"cbse-12-bio-ch10" },
        { chapterNo:11, title:"Biotechnology – Principles and Processes", topics:["rDNA Technology","PCR","Gel Electrophoresis","Cloning Vectors","Restriction Enzymes"],                  status:"generated", cardCount:24, deckId:"cbse-12-bio-ch11" },
        { chapterNo:12, title:"Biotechnology and Its Applications",   topics:["Bt Crops","Gene Therapy","Golden Rice","Ethical Issues","GEAC"],                                             status:"generated", cardCount:24, deckId:"cbse-12-bio-ch12" },
        { chapterNo:13, title:"Organisms and Populations",            topics:["Organism-Environment","Population Attributes","Growth Models","Interactions"],                               status:"generated", cardCount:24, deckId:"cbse-12-bio-ch13" },
        { chapterNo:14, title:"Ecosystem",                            topics:["Ecosystem Components","Productivity","Decomposition","Energy Flow","Ecological Pyramids","Nutrient Cycles"], status:"generated", cardCount:24, deckId:"cbse-12-bio-ch14" },
        { chapterNo:15, title:"Biodiversity and Conservation",        topics:["Biodiversity Levels","Threatened Species","In Situ Ex Situ Conservation","Biodiversity Loss"],              status:"generated", cardCount:24, deckId:"cbse-12-bio-ch15" },
        { chapterNo:16, title:"Environmental Issues",                 topics:["Air Pollution","Water Pollution","Deforestation","Global Warming","Ozone Depletion"],                        status:"generated", cardCount:24, deckId:"cbse-12-bio-ch16" },
      ],
    },
  ],
};

export default CBSE_MANIFEST;
