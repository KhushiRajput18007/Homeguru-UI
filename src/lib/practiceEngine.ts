export interface PracticeQuestion {
  id: string;
  topic: string;
  difficultyLabel: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PracticeUnit {
  unitNumber: number;
  title: string;
  subtitle: string;
  startRound: number;
  endRound: number;
}

export const PRACTICE_UNITS: PracticeUnit[] = [
  { unitNumber: 1, title: "Foundations", subtitle: "Very Beginner · Core recognition & basics", startRound: 1, endRound: 10 },
  { unitNumber: 2, title: "Core Basics", subtitle: "Beginner · Essential rules & everyday terms", startRound: 11, endRound: 20 },
  { unitNumber: 3, title: "Building Blocks", subtitle: "Elementary · Simple applications", startRound: 21, endRound: 30 },
  { unitNumber: 4, title: "Guided Practice", subtitle: "Pre-Intermediate · Multi-step basics", startRound: 31, endRound: 40 },
  { unitNumber: 5, title: "Applied Concepts", subtitle: "Intermediate · Real-world problems", startRound: 41, endRound: 50 },
  { unitNumber: 6, title: "Problem Solving", subtitle: "Upper-Intermediate · Analytical drills", startRound: 51, endRound: 60 },
  { unitNumber: 7, title: "Analytical Thinking", subtitle: "Proficient · Deeper reasoning", startRound: 61, endRound: 70 },
  { unitNumber: 8, title: "Complex Scenarios", subtitle: "Advanced · Cross-topic synthesis", startRound: 71, endRound: 80 },
  { unitNumber: 9, title: "Exam Mastery", subtitle: "Expert · High-speed precision", startRound: 81, endRound: 90 },
  { unitNumber: 10, title: "Grand Challenge", subtitle: "Very Advanced · Olympiad & top-tier", startRound: 91, endRound: 100 },
];

export const TOTAL_ROUNDS = 100;

function seededNumber(seed: number, mod: number): number {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return Math.floor((x - Math.floor(x)) * mod);
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = seededNumber(seed + i * 17, i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function makeMcq(
  id: string,
  topic: string,
  difficultyLabel: string,
  prompt: string,
  correct: string,
  distractors: string[],
  explanation: string,
  seed: number
): PracticeQuestion {
  const unique = [correct, ...distractors.filter((d) => d !== correct)].slice(0, 4);
  while (unique.length < 4) unique.push(`Option ${unique.length + 1}`);
  const shuffled = shuffleWithSeed(unique, seed);
  return {
    id,
    topic,
    difficultyLabel,
    prompt,
    options: shuffled,
    correctIndex: shuffled.indexOf(correct),
    explanation,
  };
}

type SubjectFamily =
  | "math"
  | "physics"
  | "chemistry"
  | "biology"
  | "english"
  | "cs"
  | "commerce"
  | "social"
  | "language"
  | "general";

function detectSubjectFamily(subject: string): SubjectFamily {
  const s = subject.toLowerCase();
  // Check Computer Science / Social Science BEFORE generic "science"!
  if (
    s.includes("computer") ||
    s.includes("coding") ||
    s.includes("python") ||
    s.includes("scratch") ||
    s === "ip" ||
    s === "it" ||
    s.includes("ict") ||
    s.includes("web") ||
    s.includes("app") ||
    s.includes("robotics")
  ) {
    return "cs";
  }
  if (
    s.includes("social") ||
    s.includes("history") ||
    s.includes("geog") ||
    s.includes("politic") ||
    s.includes("civics") ||
    s.includes("upsc") ||
    s.includes("clat") ||
    s === "gk"
  ) {
    return "social";
  }
  if (
    s.includes("math") ||
    s.includes("calculus") ||
    s.includes("algebra") ||
    s.includes("geometry") ||
    s.includes("abacus") ||
    s.includes("vedic")
  ) {
    return "math";
  }
  if (s.includes("physics")) return "physics";
  if (s.includes("chem")) return "chemistry";
  if (s.includes("bio") || s.includes("evs") || s.includes("science") || s.includes("neet")) return "biology";
  if (s.includes("english") || s.includes("ielts") || s.includes("toefl") || s.includes("sat") || s.includes("writing")) {
    return "english";
  }
  if (
    s.includes("hindi") ||
    s.includes("french") ||
    s.includes("german") ||
    s.includes("spanish") ||
    s.includes("sanskrit") ||
    s.includes("japanese") ||
    s.includes("korean") ||
    s.includes("italian") ||
    s.includes("portuguese") ||
    s.includes("arabic") ||
    s.includes("chinese") ||
    s.includes("russian") ||
    s.includes("marathi") ||
    s.includes("tamil") ||
    s.includes("bengali")
  ) {
    return "language";
  }
  if (s.includes("account") || s.includes("econom") || s.includes("commerce") || s.includes("business") || s.includes("cat") || s.includes("ca ")) {
    return "commerce";
  }
  return "general";
}

function detectGradeBand(cls: string): 1 | 2 | 3 | 4 {
  const c = cls.toLowerCase();
  if (c.includes("1-2") || c.includes("1-3") || c.includes("3-5") || c.includes("4-5") || c.includes("1-5") || c.includes("pyp")) {
    return 1; // Primary
  }
  if (c.includes("6-8") || c.includes("7-8") || c.includes("myp (year 6")) {
    return 2; // Middle
  }
  if (c.includes("9-10") || c.includes("igcse")) {
    return 3; // Secondary
  }
  return 4; // Senior / Competitive
}

function difficultyTier(round: number, gradeBand: 1 | 2 | 3 | 4): { tier: number; label: string } {
  if (round <= 20) return { tier: Math.min(2, gradeBand), label: "Very Beginner" };
  if (round <= 40) return { tier: Math.min(3, gradeBand + 1), label: "Beginner" };
  if (round <= 60) return { tier: 3, label: "Intermediate" };
  if (round <= 80) return { tier: 4, label: "Advanced" };
  return { tier: 5, label: "Mastery" };
}

// ── DUOLINGO-STYLE LANGUAGE VOCAB & PHRASE DECKS ──
interface LangWord {
  native: string;
  english: string;
  note: string;
}

const LANGUAGE_DECKS: Record<string, { beginner: LangWord[]; intermediate: LangWord[]; advanced: LangWord[] }> = {
  french: {
    beginner: [
      { native: "Bonjour", english: "Hello / Good morning", note: "'Bonjour' is the standard French greeting." },
      { native: "Merci", english: "Thank you", note: "'Merci' means thank you in French." },
      { native: "S'il vous plaît", english: "Please", note: "'S'il vous plaît' is polite for 'please'." },
      { native: "Oui", english: "Yes", note: "'Oui' means yes (and 'Non' means no)." },
      { native: "Eau", english: "Water", note: "'L'eau' means water." },
      { native: "Pain", english: "Bread", note: "'Le pain' means bread." },
      { native: "Chat", english: "Cat", note: "'Le chat' means cat." },
      { native: "Au revoir", english: "Goodbye", note: "'Au revoir' means goodbye." },
    ],
    intermediate: [
      { native: "Comment ça va ?", english: "How are you?", note: "A common friendly way to ask how someone is." },
      { native: "Je m'appelle...", english: "My name is...", note: "Used to introduce yourself in French." },
      { native: "Où est la gare ?", english: "Where is the train station?", note: "'Où est' means 'Where is'." },
      { native: "J'aime lire", english: "I like to read", note: "'J'aime' means I like, 'lire' means to read." },
      { native: "Quelle heure est-il ?", english: "What time is it?", note: "Used to ask for the current time." },
    ],
    advanced: [
      { native: "Il faut que j'y aille", english: "I have to go (subjunctive)", note: "'Il faut que' triggers the French subjunctive mood." },
      { native: "Bien qu'il pleuve", english: "Although it is raining", note: "'Bien que' is followed by the subjunctive." },
      { native: "Si j'avais su", english: "If I had known", note: "Pluperfect conditional clause in French." },
      { native: "Avoir le coup de foudre", english: "Love at first sight", note: "A classic French idiomatic expression." },
      { native: "Mettre les pieds dans le plat", english: "To put one's foot in it", note: "Idiom meaning to make an awkward blunder." },
    ],
  },
  spanish: {
    beginner: [
      { native: "Hola", english: "Hello", note: "'Hola' is the everyday greeting in Spanish." },
      { native: "Gracias", english: "Thank you", note: "'Gracias' means thank you." },
      { native: "Por favor", english: "Please", note: "'Por favor' means please." },
      { native: "Agua", english: "Water", note: "'El agua' means water." },
      { native: "Amigo", english: "Friend", note: "'Amigo' means friend." },
      { native: "Buenos días", english: "Good morning", note: "Used to greet someone in the morning." },
      { native: "Adiós", english: "Goodbye", note: "'Adiós' means goodbye." },
      { native: "Casa", english: "House", note: "'La casa' means house." },
    ],
    intermediate: [
      { native: "¿Cómo estás?", english: "How are you?", note: "Informal way to ask how someone is doing." },
      { native: "Me llamo...", english: "My name is...", note: "Used for self-introduction." },
      { native: "¿Cuánto cuesta?", english: "How much does it cost?", note: "Useful when shopping in Spanish." },
      { native: "Tengo hambre", english: "I am hungry", note: "Literally 'I have hunger' in Spanish." },
      { native: "Quiero aprender", english: "I want to learn", note: "'Quiero' = I want, 'aprender' = to learn." },
    ],
    advanced: [
      { native: "Espero que vengas", english: "I hope you come (subjunctive)", note: "'Espero que' requires the present subjunctive." },
      { native: "Ojalá llueva pronto", english: "Hopefully it rains soon", note: "'Ojalá' expresses a wish with the subjunctive." },
      { native: "Tomar el pelo", english: "To pull someone's leg", note: "Spanish idiom meaning to tease playfully." },
      { native: "Estar en las nubes", english: "To have one's head in the clouds", note: "Idiom for daydreaming." },
      { native: "A pesar de todo", english: "In spite of everything", note: "Common advanced connective phrase." },
    ],
  },
  german: {
    beginner: [
      { native: "Hallo", english: "Hello", note: "'Hallo' is the standard informal greeting." },
      { native: "Danke", english: "Thank you", note: "'Danke' (or 'Danke schön') means thank you." },
      { native: "Bitte", english: "Please / You're welcome", note: "'Bitte' works for both please and you're welcome." },
      { native: "Wasser", english: "Water", note: "'Das Wasser' means water." },
      { native: "Ja / Nein", english: "Yes / No", note: "'Ja' = yes, 'Nein' = no." },
      { native: "Guten Morgen", english: "Good morning", note: "Morning greeting in German." },
      { native: "Tschüss", english: "Bye", note: "Friendly informal goodbye." },
    ],
    intermediate: [
      { native: "Wie geht es dir?", english: "How are you?", note: "Informal way to ask how someone is." },
      { native: "Ich heiße...", english: "My name is...", note: "Used to introduce yourself." },
      { native: "Ich verstehe nicht", english: "I don't understand", note: "'Verstehen' means to understand." },
      { native: "Wo ist die Schule?", english: "Where is the school?", note: "'Die Schule' means school." },
      { native: "Ich möchte lernen", english: "I would like to learn", note: "'Möchte' is polite for 'would like'." },
    ],
    advanced: [
      { native: "Obwohl es regnet", english: "Although it is raining", note: "'Obwohl' sends the conjugated verb to the end." },
      { native: "Wenn ich Zeit hätte", english: "If I had time (Konjunktiv II)", note: "Hypothetical conditional in German." },
      { native: "Tomaten auf den Augen haben", english: "To be oblivious to something", note: "German idiom literally meaning 'tomatoes on one's eyes'." },
      { native: "Je mehr, desto besser", english: "The more, the better", note: "Correlative comparative structure." },
      { native: "Im Großen und Ganzen", english: "On the whole / By and large", note: "Formal German expression." },
    ],
  },
  hindi: {
    beginner: [
      { native: "नमस्ते (Namaste)", english: "Hello / Greetings", note: "Polite traditional greeting in Hindi." },
      { native: "धन्यवाद (Dhanyavaad)", english: "Thank you", note: "'Dhanyavaad' or 'Shukriya' means thank you." },
      { native: "कृपया (Kripaya)", english: "Please", note: "'Kripaya' means please." },
      { native: "पानी (Paani)", english: "Water", note: "'Paani' (or 'Jal') means water." },
      { native: "हाँ / नहीं (Haan / Nahin)", english: "Yes / No", note: "'Haan' = yes, 'Nahin' = no." },
      { native: "किताब (Kitaab)", english: "Book", note: "'Kitaab' (or 'Pustak') means book." },
      { native: "दोस्त (Dost)", english: "Friend", note: "'Dost' (or 'Mitra') means friend." },
    ],
    intermediate: [
      { native: "आप कैसे हैं? (Aap kaise hain?)", english: "How are you?", note: "Respectful way to ask how someone is." },
      { native: "मेरा नाम... है (Mera naam... hai)", english: "My name is...", note: "Used to introduce yourself in Hindi." },
      { native: "मुझे पढ़ना पसंद है", english: "I like to study / read", note: "'Padhna' means to read or study." },
      { native: "यह कितने का है?", english: "How much does this cost?", note: "Common shopping question." },
      { native: "कल मिलते हैं", english: "See you tomorrow", note: "'Kal' means tomorrow (or yesterday by context)." },
    ],
    advanced: [
      { native: "अंधे के हाथ बटेर लगना", english: "Unexpected stroke of luck", note: "Classic Hindi मुहावरा (idiom)." },
      { native: "गागर में सागर भरना", english: "Saying a lot in few words", note: "Literary Hindi idiom meaning concise wisdom." },
      { native: "नौ दो ग्यारह होना", english: "To run away / flee quickly", note: "Popular Hindi idiom." },
      { native: "ऊँट के मुँह में जीरा", english: "A drop in the ocean", note: "Means too little for a huge need." },
      { native: "यद्यपि वह थका था, तथापि वह आया", english: "Although he was tired, he came", note: "Formal 'यद्यपि... तथापि' correlative conjunction." },
    ],
  },
  japanese: {
    beginner: [
      { native: "こんにちは (Konnichiwa)", english: "Hello / Good afternoon", note: "Standard daytime greeting in Japanese." },
      { native: "ありがとう (Arigatou)", english: "Thank you", note: "'Arigatou gozaimasu' is the polite form." },
      { native: "水 (Mizu)", english: "Water", note: "'Mizu' means water." },
      { native: "はい / いいえ (Hai / Iie)", english: "Yes / No", note: "'Hai' = yes, 'Iie' = no." },
      { native: "さようなら (Sayounara)", english: "Goodbye", note: "Standard farewell in Japanese." },
      { native: "本 (Hon)", english: "Book", note: "'Hon' means book." },
    ],
    intermediate: [
      { native: "お元気ですか (Ogenki desu ka)", english: "How are you?", note: "Polite inquiry about well-being." },
      { native: "私の名前は... (Watashi no namae wa...)", english: "My name is...", note: "Basic self-introduction phrase." },
      { native: "わかりません (Wakarimasen)", english: "I don't understand", note: "Polite negative of 'wakarimasu' (understand)." },
      { native: "いくらですか (Ikura desu ka)", english: "How much is it?", note: "Used when asking for a price." },
      { native: "日本語を勉強しています", english: "I am studying Japanese", note: "'Benkyou shite imasu' = am studying." },
    ],
    advanced: [
      { native: "猿も木から落ちる", english: "Even experts make mistakes", note: "Literally 'Even monkeys fall from trees'." },
      { native: "一期一会 (Ichigo ichie)", english: "Once-in-a-lifetime encounter", note: "Cherishing every moment as unique." },
      { native: "七転び八起き", english: "Fall seven times, get up eight", note: "Proverb about resilience." },
      { native: "雨が降るかもしれません", english: "It might rain", note: "'~kamoshiremasen' expresses possibility." },
      { native: "敬語 (Keigo)", english: "Honorific speech", note: "Polite/respectful language register in Japanese." },
    ],
  },
  korean: {
    beginner: [
      { native: "안녕하세요 (Annyeonghaseyo)", english: "Hello", note: "Polite everyday greeting in Korean." },
      { native: "감사합니다 (Gamsahabnida)", english: "Thank you", note: "Formal polite 'thank you'." },
      { native: "물 (Mul)", english: "Water", note: "'Mul' means water." },
      { native: "네 / 아니요 (Ne / Aniyo)", english: "Yes / No", note: "'Ne' = yes, 'Aniyo' = no." },
      { native: "책 (Chaek)", english: "Book", note: "'Chaek' means book." },
      { native: "친구 (Chingu)", english: "Friend", note: "'Chingu' means friend." },
    ],
    intermediate: [
      { native: "잘 지냈어요? (Jal jinaesseoyo?)", english: "How have you been?", note: "Friendly polite greeting." },
      { native: "제 이름은... (Je ireumeun...)", english: "My name is...", note: "Polite self-introduction." },
      { native: "얼마예요? (Eolmayeyo?)", english: "How much is it?", note: "Used to ask the price." },
      { native: "한국어를 공부해요", english: "I study Korean", note: "'Gongbuhaeyo' = study." },
      { native: "천천히 말해 주세요", english: "Please speak slowly", note: "'Cheoncheonhi' = slowly." },
    ],
    advanced: [
      { native: "백지장도 맞들면 낫다", english: "Two heads are better than one", note: "Korean proverb about teamwork." },
      { native: "시작이 반이다", english: "Well begun is half done", note: "Literally 'Starting is half'." },
      { native: "시간이 지날수록", english: "As time goes by", note: "'~ㄹ수록' expresses 'the more...'." },
      { native: "눈이 높다", english: "To have high standards", note: "Literally 'one's eyes are high'." },
      { native: "존댓말 (Jondaetmal)", english: "Polite / honorific speech", note: "Respectful speech level in Korean." },
    ],
  },
};

function generateLanguageQuestion(subject: string, cls: string, round: number, qIdx: number, seed: number): PracticeQuestion {
  const s = subject.toLowerCase();
  const deckKey =
    Object.keys(LANGUAGE_DECKS).find((k) => s.includes(k)) || "french";
  const deck = LANGUAGE_DECKS[deckKey];
  const { tier, label } = difficultyTier(round, 2);

  const pool =
    round <= 30 ? deck.beginner : round <= 70 ? deck.intermediate : deck.advanced;
  const item = pool[(round + qIdx) % pool.length];
  const distractors = pool
    .filter((w) => w.english !== item.english)
    .map((w) => w.english);
  while (distractors.length < 3) {
    distractors.push(deck.beginner[(distractors.length + qIdx) % deck.beginner.length].english);
  }

  const askReverse = (round + qIdx) % 2 === 1;
  if (askReverse && pool.length >= 4) {
    const revDistractors = pool
      .filter((w) => w.native !== item.native)
      .map((w) => w.native);
    return makeMcq(
      `lang-${round}-${qIdx}`,
      `${subject} · Duolingo Basics`,
      label,
      `How do you say "${item.english}" in ${subject}?`,
      item.native,
      revDistractors,
      item.note,
      seed
    );
  }

  return makeMcq(
    `lang-${round}-${qIdx}`,
    `${subject} · ${cls}`,
    label,
    `What does "${item.native}" mean in English?`,
    item.english,
    distractors,
    item.note,
    seed + tier
  );
}

function generateMathQuestion(subject: string, cls: string, round: number, qIdx: number, seed: number): PracticeQuestion {
  const gradeBand = detectGradeBand(cls);
  const { tier, label } = difficultyTier(round, gradeBand);
  const a = 2 + seededNumber(seed + 1, 6 * tier + 4);
  const b = 3 + seededNumber(seed + 2, 5 * tier + 3);
  const c = 2 + seededNumber(seed + 3, 4 + tier);

  if (tier === 1) {
    const ans = qIdx % 2 === 0 ? a + b : a * b;
    const prompt = qIdx % 2 === 0 ? `What is ${a} + ${b}?` : `What is ${a} × ${b}?`;
    const exp = qIdx % 2 === 0 ? `${a} + ${b} = ${ans}.` : `${a} × ${b} = ${ans}.`;
    return makeMcq(`m-${round}-${qIdx}`, `${subject} · ${cls}`, label, prompt, `${ans}`, [`${ans + 2}`, `${Math.max(1, ans - 1)}`, `${ans + 5}`], exp, seed);
  }
  if (tier === 2) {
    const ans = a * c - b;
    return makeMcq(
      `m-${round}-${qIdx}`,
      `${subject} · ${cls}`,
      label,
      `Evaluate: (${a} × ${c}) − ${b}`,
      `${ans}`,
      [`${ans + c}`, `${ans - 2}`, `${a * (c - b)}`],
      `Multiply ${a} × ${c} = ${a * c}, then subtract ${b} to get ${ans}.`,
      seed
    );
  }
  if (tier === 3) {
    const x = 2 + seededNumber(seed + 4, 9);
    const rhs = a * x + b;
    return makeMcq(
      `m-${round}-${qIdx}`,
      `${subject} · ${cls}`,
      label,
      `Solve for x: ${a}x + ${b} = ${rhs}`,
      `x = ${x}`,
      [`x = ${x + 1}`, `x = ${x - 1}`, `x = ${x + 2}`],
      `Subtract ${b}: ${a}x = ${rhs - b}. Divide by ${a}: x = ${x}.`,
      seed
    );
  }
  if (tier === 4) {
    const r1 = 2 + seededNumber(seed + 5, 5);
    const r2 = 3 + seededNumber(seed + 6, 6);
    return makeMcq(
      `m-${round}-${qIdx}`,
      `${subject} · ${cls}`,
      label,
      `For x² − ${r1 + r2}x + ${r1 * r2} = 0, what are the roots?`,
      `${r1} and ${r2}`,
      [`${r1 + 1} and ${r2}`, `−${r1} and −${r2}`, `${r1} and ${r2 + 2}`],
      `Factoring gives (x − ${r1})(x − ${r2}) = 0.`,
      seed
    );
  }
  const n = 3 + seededNumber(seed + 7, 4);
  const coef = 2 + seededNumber(seed + 8, 4);
  const deriv = coef * n * Math.pow(2, n - 1);
  return makeMcq(
    `m-${round}-${qIdx}`,
    `${subject} · ${cls}`,
    label,
    `If f(x) = ${coef}x^${n}, what is f'(2)?`,
    `${deriv}`,
    [`${coef * n}`, `${deriv + coef}`, `${Math.round(deriv / 2)}`],
    `f'(x) = ${coef * n}x^${n - 1}. At x = 2, f'(2) = ${deriv}.`,
    seed
  );
}

function generateCsQuestion(subject: string, cls: string, round: number, qIdx: number, seed: number): PracticeQuestion {
  const gradeBand = detectGradeBand(cls);
  const { label } = difficultyTier(round, gradeBand);

  const beginnerBank = [
    ["What does CPU stand for?", "Central Processing Unit", ["Central Program Utility", "Computer Personal Unit", "Core Processing User"], "CPU is the Central Processing Unit — the brain of the computer."],
    ["How many bits are in 1 byte?", "8 bits", ["4 bits", "16 bits", "32 bits"], "1 byte equals 8 bits."],
    ["Which tag creates a hyperlink in HTML?", "<a>", ["<link>", "<p>", "<h1>"], "The <a> (anchor) tag defines a hyperlink in HTML."],
    ["In Python, what does print(2 + 3 * 2) output?", "8", ["10", "12", "7"], "Multiplication runs before addition: 2 + 6 = 8."],
    ["Which of these is an input device?", "Keyboard", ["Monitor", "Printer", "Speaker"], "A keyboard sends input to the computer."],
  ] as const;

  const intermediateBank = [
    ["In Python, what does len([10, 20, 30, 40]) return?", "4", ["3", "40", "Error"], "len() counts the 4 items in the list."],
    ["Which data structure follows LIFO (Last In, First Out)?", "Stack", ["Queue", "Array", "Graph"], "A Stack removes the most recently added item first."],
    ["What is the binary representation of decimal 10?", "1010", ["1100", "1001", "1110"], "8 + 2 = 10, which is 1010 in binary."],
    ["Which SQL keyword retrieves rows from a table?", "SELECT", ["INSERT", "UPDATE", "CREATE"], "SELECT queries data from a database table."],
    ["Which HTTP status code means 'Not Found'?", "404", ["200", "301", "500"], "404 indicates the requested resource was not found."],
  ] as const;

  const advancedBank = [
    ["What is the time complexity of Binary Search on a sorted array?", "O(log n)", ["O(n)", "O(n²)", "O(1)"], "Binary search halves the search space each step: O(log n)."],
    ["Which traversal of a Binary Search Tree gives sorted order?", "Inorder", ["Preorder", "Postorder", "Level-order"], "Inorder (Left, Root, Right) visits BST nodes in ascending order."],
    ["Which protocol secures web traffic with encryption?", "HTTPS (TLS)", ["HTTP", "FTP", "Telnet"], "HTTPS uses TLS/SSL encryption."],
    ["What does ACID stand for in databases?", "Atomicity, Consistency, Isolation, Durability", ["Access, Control, Index, Data", "Async, Cache, Input, Disk", "Array, Class, Interface, Debug"], "ACID guarantees reliable database transactions."],
    ["Which sorting algorithm has O(n log n) average time complexity?", "Merge Sort", ["Bubble Sort", "Insertion Sort", "Selection Sort"], "Merge Sort divides and merges in O(n log n) time."],
  ] as const;

  const bank = round <= 35 ? beginnerBank : round <= 70 ? intermediateBank : advancedBank;
  const pick = bank[(round + qIdx) % bank.length];
  return makeMcq(`cs-${round}-${qIdx}`, `${subject} · ${cls}`, label, pick[0], pick[1], [...pick[2]], pick[3], seed);
}

function generatePhysicsQuestion(subject: string, cls: string, round: number, qIdx: number, seed: number): PracticeQuestion {
  const { tier, label } = difficultyTier(round, detectGradeBand(cls));
  if (tier <= 2) {
    const bank = [
      ["What is the SI unit of force?", "Newton (N)", ["Joule (J)", "Watt (W)", "Pascal (Pa)"], "Force is measured in Newtons (N)."],
      ["Which instrument measures electric current?", "Ammeter", ["Voltmeter", "Barometer", "Thermometer"], "An ammeter measures electric current."],
      ["Light travels fastest in which medium?", "Vacuum", ["Water", "Glass", "Diamond"], "Light travels at ~3×10⁸ m/s in a vacuum."],
      ["What is the SI unit of electric charge?", "Coulomb (C)", ["Ampere (A)", "Ohm (Ω)", "Volt (V)"], "Electric charge is measured in Coulombs."],
      ["Which mirror is used as a rear-view mirror in vehicles?", "Convex mirror", ["Concave mirror", "Plane mirror", "Parabolic mirror"], "Convex mirrors give a wider field of view."],
    ] as const;
    const pick = bank[(round + qIdx) % bank.length];
    return makeMcq(`p-${round}-${qIdx}`, `${subject} · ${cls}`, label, pick[0], pick[1], [...pick[2]], pick[3], seed);
  }
  const m = 2 + seededNumber(seed + 1, 8);
  const a = 3 + seededNumber(seed + 2, 7);
  const v = 6 + seededNumber(seed + 3, 12);
  if (qIdx % 2 === 0) {
    return makeMcq(
      `p-${round}-${qIdx}`,
      `${subject} · ${cls}`,
      label,
      `A ${m} kg object accelerates at ${a} m/s². What is the net force?`,
      `${m * a} N`,
      [`${m + a} N`, `${m * a + 4} N`, `${Math.max(1, m * a - m)} N`],
      `F = m × a = ${m} × ${a} = ${m * a} N.`,
      seed
    );
  }
  const ke = 0.5 * m * v * v;
  return makeMcq(
    `p-${round}-${qIdx}`,
    `${subject} · ${cls}`,
    label,
    `Calculate the kinetic energy of a ${m} kg mass moving at ${v} m/s.`,
    `${ke} J`,
    [`${m * v} J`, `${ke * 2} J`, `${ke + 20} J`],
    `KE = ½mv² = 0.5 × ${m} × ${v}² = ${ke} J.`,
    seed
  );
}

function generateChemistryQuestion(subject: string, cls: string, round: number, qIdx: number, seed: number): PracticeQuestion {
  const { label } = difficultyTier(round, detectGradeBand(cls));
  const bank = [
    ["What is the chemical symbol for Sodium?", "Na", ["So", "S", "Sn"], "Sodium's symbol Na comes from Natrium."],
    ["What is the pH of pure neutral water at 25°C?", "7", ["0", "5", "14"], "Pure water has a neutral pH of 7."],
    ["Which subatomic particle carries a negative charge?", "Electron", ["Proton", "Neutron", "Positron"], "Electrons carry a −1 charge."],
    ["How many covalent bonds does a Carbon atom form?", "4", ["2", "3", "6"], "Carbon is tetravalent and forms 4 covalent bonds."],
    ["Which gas turns limewater milky?", "Carbon dioxide (CO₂)", ["Oxygen (O₂)", "Nitrogen (N₂)", "Hydrogen (H₂)"], "CO₂ forms insoluble CaCO₃ in limewater."],
  ] as const;
  const pick = bank[(round + qIdx) % bank.length];
  return makeMcq(`c-${round}-${qIdx}`, `${subject} · ${cls}`, label, pick[0], pick[1], [...pick[2]], pick[3], seed);
}

function generateBiologyQuestion(subject: string, cls: string, round: number, qIdx: number, seed: number): PracticeQuestion {
  const { label } = difficultyTier(round, detectGradeBand(cls));
  const bank = [
    ["Which organelle is the powerhouse of the cell?", "Mitochondria", ["Ribosome", "Golgi body", "Lysosome"], "Mitochondria produce ATP via respiration."],
    ["Which pigment enables photosynthesis in plants?", "Chlorophyll", ["Hemoglobin", "Melanin", "Keratin"], "Chlorophyll absorbs light for photosynthesis."],
    ["How many chambers does the human heart have?", "4", ["2", "3", "6"], "Two atria and two ventricles make 4 chambers."],
    ["Which blood cells fight infections?", "White blood cells", ["Red blood cells", "Platelets", "Plasma"], "White blood cells defend against pathogens."],
    ["What is the functional unit of the kidney?", "Nephron", ["Neuron", "Alveolus", "Villus"], "Nephrons filter blood to form urine."],
  ] as const;
  const pick = bank[(round + qIdx) % bank.length];
  return makeMcq(`b-${round}-${qIdx}`, `${subject} · ${cls}`, label, pick[0], pick[1], [...pick[2]], pick[3], seed);
}

function generateEnglishQuestion(subject: string, cls: string, round: number, qIdx: number, seed: number): PracticeQuestion {
  const { label } = difficultyTier(round, detectGradeBand(cls));
  const bank = [
    ["Choose the synonym of 'Resilient':", "Adaptable", ["Fragile", "Careless", "Hesitant"], "'Resilient' means able to recover quickly."],
    ["Identify the grammatically correct sentence:", "Neither of the answers is correct.", ["Neither of the answers are correct.", "Neither of the answer is correct.", "Neither answers is correct."], "'Neither' takes a singular verb ('is')."],
    ["What figure of speech is 'The wind whispered'?", "Personification", ["Simile", "Hyperbole", "Oxymoron"], "Giving human traits to wind is personification."],
    ["Choose the antonym of 'Abundant':", "Scarce", ["Plentiful", "Ample", "Generous"], "'Scarce' is the opposite of abundant."],
    ["Which word is spelled correctly?", "Accommodation", ["Acommodation", "Accomodation", "Acomodation"], "'Accommodation' has double 'c' and double 'm'."],
  ] as const;
  const pick = bank[(round + qIdx) % bank.length];
  return makeMcq(`e-${round}-${qIdx}`, `${subject} · ${cls}`, label, pick[0], pick[1], [...pick[2]], pick[3], seed);
}

function generateCommerceQuestion(subject: string, cls: string, round: number, qIdx: number, seed: number): PracticeQuestion {
  const { label } = difficultyTier(round, detectGradeBand(cls));
  const bank = [
    ["What is the basic accounting equation?", "Assets = Liabilities + Equity", ["Assets + Liabilities = Equity", "Revenue = Assets − Expenses", "Profit = Assets − Liabilities"], "Assets equal Liabilities plus Equity."],
    ["When demand rises and supply stays constant, price:", "Increases", ["Decreases", "Stays zero", "Becomes negative"], "Higher demand pushes equilibrium price up."],
    ["Which statement shows financial position on a date?", "Balance Sheet", ["Income Statement", "Cash Flow Statement", "Trial Balance"], "A Balance Sheet reports assets, liabilities, and equity."],
    ["What does GDP stand for?", "Gross Domestic Product", ["General Domestic Price", "Global Debt Percentage", "Gross Demand Product"], "GDP measures total domestic economic output."],
    ["In double-entry bookkeeping, every transaction has:", "A debit and an equal credit", ["Only a debit", "Only a credit", "Two debits"], "Every debit has an equal and opposite credit."],
  ] as const;
  const pick = bank[(round + qIdx) % bank.length];
  return makeMcq(`cm-${round}-${qIdx}`, `${subject} · ${cls}`, label, pick[0], pick[1], [...pick[2]], pick[3], seed);
}

function generateSocialQuestion(subject: string, cls: string, round: number, qIdx: number, seed: number): PracticeQuestion {
  const { label } = difficultyTier(round, detectGradeBand(cls));
  const bank = [
    ["Which article guarantees Right to Equality in India?", "Article 14", ["Article 21", "Article 32", "Article 51"], "Article 14 guarantees equality before the law."],
    ["Which is the longest river in India?", "Ganga", ["Yamuna", "Godavari", "Narmada"], "The Ganga is India's longest river."],
    ["In which year was the Indian Constitution enforced?", "1950", ["1947", "1949", "1952"], "It came into effect on 26 January 1950."],
    ["Which line divides Earth into North & South Hemispheres?", "Equator", ["Prime Meridian", "Tropic of Cancer", "Arctic Circle"], "The Equator (0° latitude) divides North and South."],
    ["Who was the chairman of the Drafting Committee?", "Dr. B. R. Ambedkar", ["Mahatma Gandhi", "Jawaharlal Nehru", "Sardar Patel"], "Dr. B. R. Ambedkar chaired the Drafting Committee."],
  ] as const;
  const pick = bank[(round + qIdx) % bank.length];
  return makeMcq(`so-${round}-${qIdx}`, `${subject} · ${cls}`, label, pick[0], pick[1], [...pick[2]], pick[3], seed);
}

function generateGeneralQuestion(subject: string, cls: string, round: number, qIdx: number, seed: number): PracticeQuestion {
  const { tier, label } = difficultyTier(round, detectGradeBand(cls));
  const a = 4 + seededNumber(seed + 1, 10 * tier);
  const b = 2 + seededNumber(seed + 2, 6 * tier);
  const bank = [
    [
      `In ${subject}, which habit builds mastery fastest?`,
      "Consistent daily active recall",
      ["Passive rereading once a month", "Skipping foundational steps", "Cramming without breaks"],
      "Active recall and spaced repetition build long-term mastery.",
    ],
    [
      `Pattern check: ${a}, ${a + b}, ${a + 2 * b}, __ — what comes next?`,
      `${a + 3 * b}`,
      [`${a + 2 * b + 1}`, `${a + 4 * b}`, `${a + 3 * b - 2}`],
      `Each term increases by ${b}, so ${a + 2 * b} + ${b} = ${a + 3 * b}.`,
    ],
    [
      `Which approach is best when solving a tough ${subject} problem?`,
      "Break it into smaller steps",
      ["Guess randomly", "Skip all practice", "Memorize without understanding"],
      "Breaking problems into smaller steps makes complex concepts manageable.",
    ],
    [
      `If you practice ${b} exercises daily for 7 days, how many total?`,
      `${b * 7}`,
      [`${b * 6}`, `${b + 7}`, `${b * 8}`],
      `${b} × 7 = ${b * 7} exercises.`,
    ],
    [
      `What should you do right after making a mistake in Round ${round}?`,
      "Review the explanation and retry",
      ["Quit immediately", "Ignore the feedback", "Skip every hard question"],
      "Reviewing mistakes turns weak spots into strengths.",
    ],
  ] as const;
  const pick = bank[(round + qIdx) % bank.length];
  return makeMcq(`g-${round}-${qIdx}`, `${subject} · ${cls}`, label, pick[0], pick[1], [...pick[2]], pick[3], seed);
}

export function getRoundQuestions(cls: string, subject: string, round: number): PracticeQuestion[] {
  const family = detectSubjectFamily(subject);
  const baseSeed = hashString(`${cls}::${subject}`) + round * 97;
  const generators: Record<SubjectFamily, typeof generateMathQuestion> = {
    math: generateMathQuestion,
    physics: generatePhysicsQuestion,
    chemistry: generateChemistryQuestion,
    biology: generateBiologyQuestion,
    english: generateEnglishQuestion,
    cs: generateCsQuestion,
    commerce: generateCommerceQuestion,
    social: generateSocialQuestion,
    language: generateLanguageQuestion,
    general: generateGeneralQuestion,
  };
  const gen = generators[family];
  const questions: PracticeQuestion[] = [];
  for (let i = 0; i < 5; i++) {
    questions.push(gen(subject, cls, round, i, baseSeed + i * 31));
  }
  return questions;
}
