export interface ExamWeightageRow {
  topic: string;
  questions: string;
  marks: string;
}

export interface ExamWeightageSubject {
  subject: string;
  chapters: ExamWeightageRow[];
}

export interface ExamPaperItem {
  year: number;
  title: string;
  sessions: string;
}

export interface ExamPyqProfile {
  name: string;
  slug: string;
  category: string;
  fullForm: string;
  conductingBody: string;
  mode: string;
  subjects: string;
  timeLimit: string;
  totalQuestions: string;
  questionPattern: string;
  totalMarks: string;
  marksPerQuestion: string;
  negativeMarking: string;
  coursesOffered: string;
  introLead: string;
  introDetail: string;
  calloutText: string;
  latestUpdates: {
    label: string;
    detail: string;
    href: string;
  }[];
  papers: ExamPaperItem[];
  benefits: string[];
  weightage: ExamWeightageSubject[];
  conclusion: string;
}

export const PYQ_CATEGORIES: Record<string, string[]> = {
  Engineering: [
    "JEE Mains",
    "JEE Advanced",
    "BITSAT",
    "VITEEE",
    "MHT CET",
    "WBJEE",
    "SRMJEEE",
    "COMEDK",
    "KCET",
    "AP EAMCET",
    "TS EAMCET",
    "GATE",
  ],
  Medical: ["NEET UG", "NEET PG", "JIPMER", "AIIMS", "FMGE", "NEET SS"],
  Law: ["CLAT", "AILET", "LSAT India", "DU LLB", "MH CET Law", "KLEE", "AP LAWCET"],
  "Commerce & MBA": [
    "CAT",
    "MAT",
    "XAT",
    "SNAP",
    "NMAT",
    "CMAT",
    "IPMAT",
    "CUET PG",
    "CA Foundation",
    "CS Foundation",
    "CMA",
  ],
  "Civil Services": [
    "UPSC CSE (Prelims)",
    "UPSC CSE (Mains)",
    "UPSC IFS",
    "State PSC",
    "IAS Interview Prep",
  ],
  "Government Jobs": [
    "SSC CGL",
    "SSC CHSL",
    "SSC MTS",
    "NDA",
    "CDS",
    "AFCAT",
    "Bank PO (SBI/IBPS)",
    "Bank Clerk",
    "RBI Grade B",
    "Railway RRB NTPC",
    "Railway Group D",
    "DRDO",
    "ISRO",
  ],
  "Study Abroad": [
    "IELTS",
    "TOEFL",
    "GRE",
    "GMAT",
    "SAT",
    "ACT",
    "PTE",
    "Duolingo English",
    "MCAT",
    "LSAT (US)",
  ],
  "School Olympiads": [
    "IMO",
    "NSO",
    "IEO",
    "NTSE",
    "KVPY",
    "Science Olympiad",
    "Math Olympiad",
    "SOF",
    "ASSET",
    "Unified Cyber Olympiad",
  ],
  Teaching: ["CTET", "PTET", "State TET", "UGC NET", "CSIR NET", "SLET"],
  "Design & Architecture": ["NATA", "JEE Paper 2", "NID", "NIFT", "UCEED", "CEED"],
};

export function slugifyExam(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const ALL_EXAMS_LIST: { name: string; slug: string; category: string }[] = Object.entries(
  PYQ_CATEGORIES
).flatMap(([category, exams]) =>
  exams.map((name) => ({
    name,
    slug: slugifyExam(name),
    category,
  }))
);

export function getAllExams(): { name: string; slug: string; category: string }[] {
  return ALL_EXAMS_LIST;
}

const YEARS = [2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018, 2017, 2016];

function buildPapers(examName: string, sessionsNote = "All Shifts & Solved PDF"): ExamPaperItem[] {
  return YEARS.map((year) => ({
    year,
    title: `${examName} ${year} Question Paper with Solution`,
    sessions: sessionsNote,
  }));
}

type ExamOverride = Partial<
  Omit<ExamPyqProfile, "name" | "slug" | "category" | "papers" | "latestUpdates">
>;

const EXAM_OVERRIDES: Record<string, ExamOverride> = {
  "JEE Mains": {
    fullForm: "Joint Entrance Examination (Main)",
    conductingBody: "National Testing Agency (NTA)",
    mode: "Online (Computer-based)",
    subjects: "3 (Physics, Chemistry, Mathematics)",
    timeLimit: "3 Hours",
    totalQuestions: "90 questions (75 to be attempted)",
    questionPattern: "25 questions from each section (20 MCQs + 5 Numerical)",
    totalMarks: "300",
    marksPerQuestion: "4",
    negativeMarking: "Yes (-1)",
    coursesOffered: "B.E / B.Tech / B.Arch / B.Planning",
    weightage: [
      {
        subject: "Physics",
        chapters: [
          { topic: "Modern Physics", questions: "5", marks: "20" },
          { topic: "Heat and Thermodynamics", questions: "3", marks: "12" },
          { topic: "Optics", questions: "3", marks: "12" },
          { topic: "Current Electricity", questions: "3", marks: "12" },
          { topic: "Electrostatics", questions: "3", marks: "12" },
          { topic: "Magnetics", questions: "2", marks: "8" },
          { topic: "Unit, Dimension and Vector", questions: "1", marks: "4" },
          { topic: "Kinematics", questions: "1", marks: "4" },
          { topic: "Laws of Motion", questions: "1", marks: "4" },
          { topic: "Work, Power and Energy", questions: "1", marks: "4" },
        ],
      },
      {
        subject: "Chemistry",
        chapters: [
          { topic: "Transition Elements and Coordination Chemistry", questions: "3", marks: "12" },
          { topic: "Periodic Table and Representative Elements", questions: "3", marks: "12" },
          { topic: "Thermodynamics and Gaseous State", questions: "2", marks: "8" },
          { topic: "Atomic Structure", questions: "2", marks: "8" },
          { topic: "Chemical Bonding", questions: "2", marks: "8" },
          { topic: "Chemical and Ionic Equilibrium", questions: "2", marks: "8" },
          { topic: "Solid State and Surface Chemistry", questions: "2", marks: "8" },
          { topic: "Nuclear Chemistry and Environment", questions: "2", marks: "8" },
          { topic: "Mole Concept & Redox Reaction", questions: "2", marks: "8" },
          { topic: "General Organic Chemistry & Hydrocarbons", questions: "3", marks: "12" },
        ],
      },
      {
        subject: "Mathematics",
        chapters: [
          { topic: "Coordinate Geometry & Conic Sections", questions: "4", marks: "16" },
          { topic: "Integral & Differential Calculus", questions: "4", marks: "16" },
          { topic: "Complex Numbers and Quadratic Equations", questions: "2", marks: "8" },
          { topic: "Matrices and Determinants", questions: "2", marks: "8" },
          { topic: "Statistics and Probability", questions: "2", marks: "8" },
          { topic: "Three Dimensional Geometry", questions: "2", marks: "8" },
          { topic: "Vector Algebra", questions: "2", marks: "8" },
          { topic: "Sets, Relation and Function", questions: "1", marks: "4" },
          { topic: "Permutations, Combinations & Binomial Theorem", questions: "2", marks: "8" },
          { topic: "Sequences, Series & Trigonometry", questions: "2", marks: "8" },
        ],
      },
    ],
  },
  "JEE Advanced": {
    fullForm: "Joint Entrance Examination (Advanced)",
    conductingBody: "IIT (Rotational Organizing Institute)",
    mode: "Online (Computer-based)",
    subjects: "3 (Physics, Chemistry, Mathematics)",
    timeLimit: "6 Hours (Paper 1: 3 hrs + Paper 2: 3 hrs)",
    totalQuestions: "102–108 questions across Paper 1 & Paper 2",
    questionPattern: "Single/Multiple Correct MCQs, Numerical Value, Matrix Match",
    totalMarks: "360 (varies slightly by year)",
    marksPerQuestion: "3 to 4 (varies by section)",
    negativeMarking: "Yes (-1 / -2 in select sections)",
    coursesOffered: "B.Tech, B.S., Dual Degree at IITs",
    weightage: [
      {
        subject: "Physics",
        chapters: [
          { topic: "Rotational Dynamics & Mechanics", questions: "5", marks: "18" },
          { topic: "Electrostatics & Electromagnetism", questions: "5", marks: "18" },
          { topic: "Modern Physics & Nuclear", questions: "4", marks: "14" },
          { topic: "Ray & Wave Optics", questions: "3", marks: "11" },
          { topic: "Thermodynamics & Kinetic Theory", questions: "3", marks: "10" },
        ],
      },
      {
        subject: "Chemistry",
        chapters: [
          { topic: "Reaction Mechanisms & Stereochemistry", questions: "5", marks: "18" },
          { topic: "Electrochemistry & Chemical Kinetics", questions: "4", marks: "14" },
          { topic: "Coordination Compounds & d-Block", questions: "4", marks: "14" },
          { topic: "Chemical Bonding & Thermodynamics", questions: "4", marks: "14" },
        ],
      },
      {
        subject: "Mathematics",
        chapters: [
          { topic: "Definite & Indefinite Integration", questions: "4", marks: "16" },
          { topic: "3D Geometry & Vectors", questions: "4", marks: "14" },
          { topic: "Probability, Matrices & Determinants", questions: "4", marks: "14" },
          { topic: "Conic Sections & Complex Numbers", questions: "4", marks: "14" },
        ],
      },
    ],
  },
  "NEET UG": {
    fullForm: "National Eligibility cum Entrance Test (Undergraduate)",
    conductingBody: "National Testing Agency (NTA)",
    mode: "Offline (Pen & Paper OMR-based)",
    subjects: "3 (Physics, Chemistry, Biology — Botany & Zoology)",
    timeLimit: "3 Hours 20 Minutes",
    totalQuestions: "200 questions (180 to be attempted)",
    questionPattern: "45 Physics + 45 Chemistry + 90 Biology (Botany & Zoology)",
    totalMarks: "720",
    marksPerQuestion: "4",
    negativeMarking: "Yes (-1)",
    coursesOffered: "MBBS, BDS, AYUSH, B.V.Sc & AH",
    weightage: [
      {
        subject: "Biology (Botany & Zoology)",
        chapters: [
          { topic: "Human Physiology", questions: "12", marks: "48" },
          { topic: "Genetics and Evolution", questions: "11", marks: "44" },
          { topic: "Ecology and Environment", questions: "10", marks: "40" },
          { topic: "Cell Structure and Function", questions: "8", marks: "32" },
          { topic: "Plant Physiology", questions: "8", marks: "32" },
          { topic: "Biotechnology and Its Applications", questions: "7", marks: "28" },
          { topic: "Reproduction & Human Health", questions: "8", marks: "32" },
        ],
      },
      {
        subject: "Chemistry",
        chapters: [
          { topic: "Chemical Bonding & Coordination Compounds", questions: "6", marks: "24" },
          { topic: "Organic Chemistry: Aldehydes, Ketones & GOC", questions: "7", marks: "28" },
          { topic: "Equilibrium & Thermodynamics", questions: "5", marks: "20" },
          { topic: "Electrochemistry & Solutions", questions: "4", marks: "16" },
          { topic: "p-Block, d & f-Block Elements", questions: "5", marks: "20" },
        ],
      },
      {
        subject: "Physics",
        chapters: [
          { topic: "Modern Physics & Semiconductors", questions: "7", marks: "28" },
          { topic: "Current Electricity & Electrostatics", questions: "7", marks: "28" },
          { topic: "Optics & Wave Motion", questions: "5", marks: "20" },
          { topic: "Mechanics (Laws, Work, Rotational)", questions: "8", marks: "32" },
          { topic: "Thermodynamics & Heat", questions: "4", marks: "16" },
        ],
      },
    ],
  },
  CLAT: {
    fullForm: "Common Law Admission Test",
    conductingBody: "Consortium of National Law Universities",
    mode: "Offline (Pen & Paper)",
    subjects: "5 (English, Current Affairs, Legal Reasoning, Logical Reasoning, Quantitative Techniques)",
    timeLimit: "2 Hours",
    totalQuestions: "120 questions",
    questionPattern: "Passage-based Multiple Choice Questions",
    totalMarks: "120",
    marksPerQuestion: "1",
    negativeMarking: "Yes (-0.25)",
    coursesOffered: "5-Year Integrated LL.B & LL.M at NLUs",
    weightage: [
      {
        subject: "Section-wise Weightage",
        chapters: [
          { topic: "Legal Reasoning", questions: "28–32", marks: "28–32" },
          { topic: "Current Affairs & General Knowledge", questions: "28–32", marks: "28–32" },
          { topic: "English Language", questions: "22–26", marks: "22–26" },
          { topic: "Logical Reasoning", questions: "22–26", marks: "22–26" },
          { topic: "Quantitative Techniques", questions: "10–14", marks: "10–14" },
        ],
      },
    ],
  },
  CAT: {
    fullForm: "Common Admission Test",
    conductingBody: "Indian Institutes of Management (IIMs)",
    mode: "Online (Computer-based)",
    subjects: "3 (VARC, DILR, Quantitative Ability)",
    timeLimit: "2 Hours (40 mins per section)",
    totalQuestions: "66 questions",
    questionPattern: "MCQs + Type-In-The-Answer (TITA)",
    totalMarks: "198",
    marksPerQuestion: "3",
    negativeMarking: "Yes (-1 for MCQs, 0 for TITA)",
    coursesOffered: "MBA / PGDM at IIMs & Top B-Schools",
    weightage: [
      {
        subject: "Section-wise Distribution",
        chapters: [
          { topic: "Verbal Ability & Reading Comprehension (VARC)", questions: "24", marks: "72" },
          { topic: "Data Interpretation & Logical Reasoning (DILR)", questions: "20", marks: "60" },
          { topic: "Quantitative Ability — Arithmetic & Algebra", questions: "14", marks: "42" },
          { topic: "Quantitative Ability — Geometry & Number System", questions: "8", marks: "24" },
        ],
      },
    ],
  },
  GATE: {
    fullForm: "Graduate Aptitude Test in Engineering",
    conductingBody: "IITs & IISc (Rotational)",
    mode: "Online (Computer-based)",
    subjects: "General Aptitude + Engineering Mathematics + Core Subject",
    timeLimit: "3 Hours",
    totalQuestions: "65 questions",
    questionPattern: "MCQ, MSQ (Multiple Select), and NAT (Numerical Answer Type)",
    totalMarks: "100",
    marksPerQuestion: "1 or 2",
    negativeMarking: "Yes (-1/3 for 1-mark MCQ, -2/3 for 2-mark MCQ)",
    coursesOffered: "M.Tech, M.E., Ph.D & PSU Recruitment",
    weightage: [
      {
        subject: "Paper Structure",
        chapters: [
          { topic: "Core Technical Discipline", questions: "45", marks: "72" },
          { topic: "Engineering Mathematics", questions: "10", marks: "13" },
          { topic: "General Aptitude (Verbal & Numerical)", questions: "10", marks: "15" },
        ],
      },
    ],
  },
  "UPSC CSE (Prelims)": {
    fullForm: "Union Public Service Commission Civil Services Examination (Prelims)",
    conductingBody: "Union Public Service Commission (UPSC)",
    mode: "Offline (Pen & Paper OMR)",
    subjects: "2 Papers (General Studies Paper I + CSAT Paper II)",
    timeLimit: "4 Hours (2 Hours per paper)",
    totalQuestions: "180 questions (100 GS + 80 CSAT)",
    questionPattern: "Objective Multiple Choice Questions",
    totalMarks: "400 (200 GS + 200 CSAT)",
    marksPerQuestion: "2 (GS) / 2.5 (CSAT)",
    negativeMarking: "Yes (-1/3rd of allotted marks)",
    coursesOffered: "IAS, IPS, IFS & Central Civil Services",
    weightage: [
      {
        subject: "GS Paper I Topic Weightage",
        chapters: [
          { topic: "Indian Polity & Governance", questions: "16–20", marks: "32–40" },
          { topic: "Indian Economy & Social Development", questions: "14–18", marks: "28–36" },
          { topic: "Environment, Ecology & Biodiversity", questions: "14–18", marks: "28–36" },
          { topic: "History & Art/Culture", questions: "14–16", marks: "28–32" },
          { topic: "Geography (India & World)", questions: "12–15", marks: "24–30" },
          { topic: "Science & Technology + Current Affairs", questions: "15–20", marks: "30–40" },
        ],
      },
    ],
  },
  SAT: {
    fullForm: "Scholastic Assessment Test (Digital SAT)",
    conductingBody: "College Board",
    mode: "Online (Digital Adaptive Test)",
    subjects: "2 (Reading & Writing, Math)",
    timeLimit: "2 Hours 14 Minutes",
    totalQuestions: "98 questions (54 R&W + 44 Math)",
    questionPattern: "2 Adaptive Modules per section",
    totalMarks: "1600 (400–1600 scale)",
    marksPerQuestion: "Adaptive IRT scoring",
    negativeMarking: "No",
    coursesOffered: "Undergraduate Admissions Globally",
    weightage: [
      {
        subject: "Digital SAT Domains",
        chapters: [
          { topic: "Reading & Writing: Craft, Structure & Information", questions: "28", marks: "400" },
          { topic: "Reading & Writing: Expression & Standard English", questions: "26", marks: "400" },
          { topic: "Math: Algebra & Advanced Math", questions: "28", marks: "500" },
          { topic: "Math: Problem Solving, Data & Geometry", questions: "16", marks: "300" },
        ],
      },
    ],
  },
  IELTS: {
    fullForm: "International English Language Testing System",
    conductingBody: "IDP Education, British Council & Cambridge",
    mode: "Computer-delivered or Paper-based",
    subjects: "4 (Listening, Reading, Writing, Speaking)",
    timeLimit: "2 Hours 45 Minutes",
    totalQuestions: "80+ questions + 2 Writing Tasks + Speaking Interview",
    questionPattern: "Listening (40 Qs), Reading (40 Qs), Writing (2 Tasks), Speaking (3 Parts)",
    totalMarks: "Band 0–9",
    marksPerQuestion: "Band-calibrated scoring",
    negativeMarking: "No",
    coursesOffered: "Global University Admissions & Immigration",
    weightage: [
      {
        subject: "Module Breakdown",
        chapters: [
          { topic: "Listening (4 Recordings)", questions: "40", marks: "Band 9" },
          { topic: "Reading (3 Academic / General Passages)", questions: "40", marks: "Band 9" },
          { topic: "Writing (Task 1 Visual/Letter + Task 2 Essay)", questions: "2 Tasks", marks: "Band 9" },
          { topic: "Speaking (Face-to-Face 3-Part Interview)", questions: "3 Parts", marks: "Band 9" },
        ],
      },
    ],
  },
};

function getCategoryTemplate(examName: string, category: string): ExamOverride {
  switch (category) {
    case "Engineering":
      return {
        fullForm: `${examName} Engineering Entrance Examination`,
        conductingBody: "Official State / National Testing Authority",
        mode: "Online (Computer-based)",
        subjects: "3 (Physics, Chemistry, Mathematics)",
        timeLimit: "3 Hours",
        totalQuestions: "150–180 questions",
        questionPattern: "Objective MCQs across Physics, Chemistry & Mathematics",
        totalMarks: "300–450 (varies by paper)",
        marksPerQuestion: "1 to 4",
        negativeMarking: "Check exam-specific marking scheme",
        coursesOffered: "B.E. / B.Tech / B.Arch",
        weightage: [
          {
            subject: "Physics",
            chapters: [
              { topic: "Modern Physics & Semiconductors", questions: "6", marks: "24" },
              { topic: "Current Electricity & Magnetism", questions: "8", marks: "32" },
              { topic: "Mechanics & Rotational Motion", questions: "8", marks: "32" },
              { topic: "Optics & Thermodynamics", questions: "6", marks: "24" },
            ],
          },
          {
            subject: "Chemistry",
            chapters: [
              { topic: "Organic Reaction Mechanisms", questions: "8", marks: "32" },
              { topic: "Coordination Compounds & Bonding", questions: "7", marks: "28" },
              { topic: "Physical Chemistry (Equilibrium, Kinetics)", questions: "8", marks: "32" },
            ],
          },
          {
            subject: "Mathematics",
            chapters: [
              { topic: "Differential & Integral Calculus", questions: "10", marks: "40" },
              { topic: "Coordinate Geometry & Vectors", questions: "8", marks: "32" },
              { topic: "Algebra (Matrices, Probability, Complex)", questions: "10", marks: "40" },
            ],
          },
        ],
      };

    case "Medical":
      return {
        fullForm: `${examName} Medical Entrance Examination`,
        conductingBody: "NBEMS / NTA / Respective Medical Board",
        mode: "Online / Offline (Exam-specific)",
        subjects: "Pre-Clinical, Para-Clinical & Clinical / PCB",
        timeLimit: "3 Hours to 3.5 Hours",
        totalQuestions: "180–200 questions",
        questionPattern: "Single Best Response & Clinical Vignette MCQs",
        totalMarks: "720–800",
        marksPerQuestion: "4",
        negativeMarking: "Yes (-1)",
        coursesOffered: "MBBS / MD / MS / Medical Licensing",
        weightage: [
          {
            subject: "Core Medical Domains",
            chapters: [
              { topic: "High-Yield Clinical & Applied Concepts", questions: "65", marks: "260" },
              { topic: "Physiology, Anatomy & Biochemistry", questions: "55", marks: "220" },
              { topic: "Pathology, Pharmacology & Microbiology", questions: "60", marks: "240" },
            ],
          },
        ],
      };

    case "Law":
      return {
        fullForm: `${examName} Law Entrance Examination`,
        conductingBody: "Respective University / State CET Cell",
        mode: "Online / Offline",
        subjects: "Legal Aptitude, Logical Reasoning, English, GK & Math",
        timeLimit: "2 Hours",
        totalQuestions: "120–150 questions",
        questionPattern: "Passage-based & Direct Objective MCQs",
        totalMarks: "150",
        marksPerQuestion: "1",
        negativeMarking: "Yes (-0.25) / None (Exam-specific)",
        coursesOffered: "3-Year LL.B / 5-Year Integrated BA LL.B",
        weightage: [
          {
            subject: "Sectional Breakdown",
            chapters: [
              { topic: "Legal Aptitude & Constitutional Law", questions: "35", marks: "35" },
              { topic: "Current Affairs & Static GK", questions: "30", marks: "30" },
              { topic: "English Comprehension & Grammar", questions: "30", marks: "30" },
              { topic: "Logical & Analytical Reasoning", questions: "30", marks: "30" },
            ],
          },
        ],
      };

    case "Commerce & MBA":
      return {
        fullForm: `${examName} Management / Commerce Entrance`,
        conductingBody: "Respective Institute / Testing Body",
        mode: "Online (Computer-based)",
        subjects: "Quantitative Aptitude, Verbal Ability, Logical Reasoning & DI",
        timeLimit: "2 to 2.5 Hours",
        totalQuestions: "66–150 questions",
        questionPattern: "Speed-based MCQs & Data Interpretation Sets",
        totalMarks: "200–400",
        marksPerQuestion: "3 or 4",
        negativeMarking: "Yes (-1 / -0.25)",
        coursesOffered: "MBA / PGDM / Integrated Management / CA-CS-CMA",
        weightage: [
          {
            subject: "Core Test Areas",
            chapters: [
              { topic: "Quantitative Ability & Business Math", questions: "35", marks: "105" },
              { topic: "Reading Comprehension & Verbal Ability", questions: "35", marks: "105" },
              { topic: "Data Interpretation & Logical Reasoning", questions: "30", marks: "90" },
            ],
          },
        ],
      };

    case "Civil Services":
      return {
        fullForm: `${examName} Administrative Services Examination`,
        conductingBody: "UPSC / State Public Service Commission",
        mode: "Offline (Pen & Paper)",
        subjects: "General Studies, Aptitude, Essay & Optional Subjects",
        timeLimit: "2 to 3 Hours per Paper",
        totalQuestions: "100–150 Objective / 20 Descriptive",
        questionPattern: "Prelims Objective + Mains Analytical Writing",
        totalMarks: "200–250 per Paper",
        marksPerQuestion: "2 / Descriptive Rubric",
        negativeMarking: "Yes (-1/3 in Prelims)",
        coursesOffered: "Administrative, Police & Allied Services",
        weightage: [
          {
            subject: "General Studies Pillars",
            chapters: [
              { topic: "Polity, Governance & Constitution", questions: "20", marks: "40" },
              { topic: "History, Culture & Geography", questions: "25", marks: "50" },
              { topic: "Economy, Environment & Current Affairs", questions: "35", marks: "70" },
            ],
          },
        ],
      };

    case "Government Jobs":
      return {
        fullForm: `${examName} Recruitment Examination`,
        conductingBody: "SSC / UPSC / IBPS / RRB / Defense Board",
        mode: "Online (CBT) / Offline",
        subjects: "Quantitative Aptitude, Reasoning, English & General Awareness",
        timeLimit: "60 to 150 Minutes",
        totalQuestions: "100–150 questions",
        questionPattern: "Timed Speed-Accuracy Objective MCQs",
        totalMarks: "100–200",
        marksPerQuestion: "1 to 2",
        negativeMarking: "Yes (-0.25 / -0.50)",
        coursesOffered: "Central Govt, Banking, Railways & Defense Officer Cadres",
        weightage: [
          {
            subject: "Tier-I / Prelims Weightage",
            chapters: [
              { topic: "Quantitative Aptitude", questions: "25", marks: "50" },
              { topic: "General Intelligence & Reasoning", questions: "25", marks: "50" },
              { topic: "English Comprehension", questions: "25", marks: "50" },
              { topic: "General Awareness & Current Affairs", questions: "25", marks: "50" },
            ],
          },
        ],
      };

    case "Study Abroad":
      return {
        fullForm: `${examName} International Admissions Test`,
        conductingBody: "ETS / GMAC / College Board / Pearson / ACT",
        mode: "Online (Computer-adaptive / Center-based)",
        subjects: "Verbal, Quantitative, Analytical Writing / Language Skills",
        timeLimit: "2 to 3 Hours",
        totalQuestions: "Adaptive Sections",
        questionPattern: "Computer-adaptive / Multi-skill Assessment",
        totalMarks: "Standardized Score Scale",
        marksPerQuestion: "Sectional Scaled Score",
        negativeMarking: "No",
        coursesOffered: "Global Undergraduate, MS, MBA & Ph.D Programs",
        weightage: [
          {
            subject: "Assessment Sections",
            chapters: [
              { topic: "Verbal Reasoning & Reading Comprehension", questions: "27–40", marks: "Sectional Scale" },
              { topic: "Quantitative Reasoning & Data Analysis", questions: "27–44", marks: "Sectional Scale" },
              { topic: "Analytical Writing / Integrated Insights", questions: "1–2 Tasks", marks: "Sectional Scale" },
            ],
          },
        ],
      };

    case "School Olympiads":
      return {
        fullForm: `${examName} National / International Olympiad`,
        conductingBody: "SOF / HBCSE / NCERT / Olympiad Foundation",
        mode: "Offline / Online",
        subjects: "Logical Reasoning, Core Subject Concepts & Achievers Section",
        timeLimit: "60 Minutes",
        totalQuestions: "35–50 questions",
        questionPattern: "Application-based & HOTS MCQs",
        totalMarks: "60",
        marksPerQuestion: "1 to 3 (Higher marks in Achievers Section)",
        negativeMarking: "No",
        coursesOffered: "Scholarships, Medals & International Olympiad Selection",
        weightage: [
          {
            subject: "Olympiad Paper Structure",
            chapters: [
              { topic: "Logical & Analytical Reasoning", questions: "10–15", marks: "15" },
              { topic: "Core Conceptual Applications", questions: "25–30", marks: "30" },
              { topic: "Achievers / HOTS Section", questions: "5", marks: "15" },
            ],
          },
        ],
      };

    case "Teaching":
      return {
        fullForm: `${examName} Eligibility & Lectureship Test`,
        conductingBody: "CBSE / NTA / State Examination Board",
        mode: "Online (CBT) / Offline",
        subjects: "Child Development & Pedagogy, Teaching Aptitude & Subject Paper",
        timeLimit: "2.5 to 3 Hours",
        totalQuestions: "150 questions",
        questionPattern: "Objective MCQs",
        totalMarks: "150–300",
        marksPerQuestion: "1 to 2",
        negativeMarking: "No (most TETs) / Exam-specific",
        coursesOffered: "Assistant Professor, JRF & School Teaching Eligibility",
        weightage: [
          {
            subject: "Paper Highlights",
            chapters: [
              { topic: "Teaching & Research Aptitude / Pedagogy", questions: "50", marks: "100" },
              { topic: "Language & Comprehension", questions: "30", marks: "30" },
              { topic: "Core Subject Specialization", questions: "70–100", marks: "140–200" },
            ],
          },
        ],
      };

    case "Design & Architecture":
    default:
      return {
        fullForm: `${examName} Design & Architecture Entrance`,
        conductingBody: "CoA / NTA / IIT / NID / NIFT",
        mode: "Online + Drawing / Studio Test",
        subjects: "Drawing & Visualization, Design Aptitude, Maths & General Ability",
        timeLimit: "3 Hours",
        totalQuestions: "50–100 + Drawing Tasks",
        questionPattern: "Part A (Aptitude/MCQ) + Part B (Sketching/Design)",
        totalMarks: "200–400",
        marksPerQuestion: "1 to 4 + Portfolio/Drawing Rubric",
        negativeMarking: "Check section-wise guidelines",
        coursesOffered: "B.Arch, B.Des, M.Des & Fashion Design",
        weightage: [
          {
            subject: "Design & Architecture Components",
            chapters: [
              { topic: "Visual & Spatial Ability / Perspective Drawing", questions: "Part B", marks: "80–100" },
              { topic: "Design Thinking & General Awareness", questions: "30", marks: "60" },
              { topic: "Mathematics & Analytical Reasoning", questions: "25", marks: "60" },
            ],
          },
        ],
      };
  }
}

export function getExamPyqProfile(examNameOrSlug?: string): ExamPyqProfile {
  const normalized = (examNameOrSlug || "").trim().toLowerCase();

  let matched = ALL_EXAMS_LIST.find(
    (item) => item.name.toLowerCase() === normalized || item.slug === normalized
  );

  if (!matched && normalized) {
    matched = ALL_EXAMS_LIST.find(
      (item) =>
        item.name.toLowerCase().includes(normalized) ||
        item.slug.includes(slugifyExam(normalized))
    );
  }

  if (!matched) {
    matched = ALL_EXAMS_LIST[0]; // Default: JEE Mains
  }

  const template = getCategoryTemplate(matched.name, matched.category);
  const override = EXAM_OVERRIDES[matched.name] || {};
  const merged = { ...template, ...override };

  const fullForm = merged.fullForm || matched.name;
  const conductingBody = merged.conductingBody || "Official Examination Board";

  return {
    name: matched.name,
    slug: matched.slug,
    category: matched.category,
    fullForm,
    conductingBody,
    mode: merged.mode || "Online / Offline",
    subjects: merged.subjects || "Core Exam Subjects",
    timeLimit: merged.timeLimit || "3 Hours",
    totalQuestions: merged.totalQuestions || "100+ questions",
    questionPattern: merged.questionPattern || "Objective & Analytical Questions",
    totalMarks: merged.totalMarks || "300",
    marksPerQuestion: merged.marksPerQuestion || "4",
    negativeMarking: merged.negativeMarking || "Yes",
    coursesOffered: merged.coursesOffered || "Undergraduate / Postgraduate Admissions",
    introLead: `The ${conductingBody} conducts the ${matched.name} (${fullForm}) examination every year for aspirants targeting top institutions and career milestones. Candidates preparing for the upcoming attempt should review the official pattern, syllabus, and past paper trends thoroughly.`,
    introDetail: `You can now explore the last 10 years of ${matched.name} question papers with step-by-step solutions and fast-track your preparation. Reviewing solved previous year papers prepares you for the exact difficulty level, recurring concepts, and time pressure you will face on exam day — and you can book a 1-on-1 HomeGuru tutor session to walk through any tricky paper live.`,
    calloutText: `Get a personalized ${matched.name} 1-on-1 PYQ review & score improvement roadmap with a verified HomeGuru mentor.`,
    latestUpdates: [
      {
        label: "Book Free Demo",
        detail: `1 Teacher, 1 Student, 100% Attention for ${matched.name} (Classes starting from ₹199/hr)`,
        href: "/free-demo",
      },
      {
        label: `${matched.name} Important Dates`,
        detail: `Check upcoming ${matched.name} exam schedule, mock windows, and revision milestones`,
        href: "/exams",
      },
      {
        label: `${matched.name} Interactive Practice`,
        detail: `Drill high-weightage ${matched.name} topics with spaced-repetition flashcards & quizzes`,
        href: "/practice",
      },
    ],
    papers: buildPapers(matched.name, "Solved PDF & 1-on-1 Walkthrough"),
    benefits: [
      `Solving previous years' ${matched.name} question papers helps you decode the exact question pattern and recurring difficulty level.`,
      `Practising real past papers highlights your strong and weak chapters so you can prioritize high-weightage topics first.`,
      `Timed paper practice builds speed and accuracy, helping you allocate exact minutes per section without rushing.`,
      `Analyzing negative-marking traps in past ${matched.name} papers reduces silly mistakes and boosts net score.`,
      `Pairing past papers with a 1-on-1 HomeGuru tutor walkthrough clarifies conceptual gaps on the spot.`,
    ],
    weightage: merged.weightage || [],
    conclusion: `You can explore the ${matched.name} last 10 years question papers with solutions right here on HomeGuru and start sharpening your exam strategy today. Use the chapter-wise weightage and key highlights above to plan your revision, and book a free 1-on-1 demo session whenever you want expert feedback on your mock or PYQ performance.`,
  };
}
