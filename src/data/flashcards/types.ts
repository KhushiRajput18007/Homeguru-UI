/* ─────────────────────────────────────────────────────────────
   HomeGuru Flashcard Library — TypeScript Interfaces
   Phase 2: CBSE Classes 9–12 content generation
───────────────────────────────────────────────────────────── */

export type QuestionType =
  | "definition"
  | "conceptual"
  | "formula"
  | "application"
  | "fill-blank"
  | "true-false"
  | "exam-revision";

export type DifficultyLevel = "Easy" | "Medium" | "Hard";
export type CardStatus      = "unseen" | "learning" | "mastered";
export type ContentStatus   = "generated" | "pending" | "needs-review" | "published";

/* ── Individual flashcard (Phase 2 extended) ── */
export interface Flashcard {
  id:           string;
  front:        string;         // question
  back:         string;         // answer
  explanation?: string;         // deeper explanation shown after answer
  hint?:        string;
  topic?:       string;         // sub-topic within the chapter
  difficulty:   DifficultyLevel;
  type:         QuestionType;
  tags?:        string[];
  status?:      ContentStatus;  // used by content dashboard
  needsReview?: boolean;
}

/* ── Flashcard deck / chapter deck ── */
export interface FlashcardDeck {
  id:          string;
  title:       string;
  description: string;
  board:       string;      // "CBSE" | "ICSE" | "JEE" | …
  classLevel:  string;      // "Class 9" | "Class 12" | …
  subject:     string;
  chapter:     string;
  chapterNo?:  number;
  difficulty:  DifficultyLevel;
  cards:       Flashcard[];
  createdAt:   string;
  isCustom:    boolean;
  tags:        string[];
  source?:     "ncert" | "custom" | "sample";
  contentStatus?: ContentStatus;
  estimatedMins?: number;
}

/* ── Curriculum manifest ── */
export interface CurriculumChapter {
  chapterNo:    number;
  title:        string;
  topics:       string[];
  deckId?:      string;        // set when deck exists
  status:       ContentStatus;
  cardCount:    number;
  notes?:       string;
}

export interface CurriculumSubject {
  subjectId:  string;
  name:       string;
  classLevel: string;
  board:      string;
  chapters:   CurriculumChapter[];
  stream?:    string;          // "Science" | "Commerce" | "Humanities" | "General"
}

export interface CurriculumManifest {
  version:         string;
  academicYear:    string;
  board:           string;
  generatedAt:     string;
  subjects:        CurriculumSubject[];
}

/* ── Content status report ── */
export interface ContentStatusReport {
  version:          number;
  lastUpdated:      string;
  totalSubjects:    number;
  totalChapters:    number;
  generatedChapters: number;
  pendingChapters:  number;
  totalCards:       number;
  cardsNeedingReview: number;
  publishedCards:   number;
  coveragePercent:  number;
  bySubject:        SubjectCoverageEntry[];
}

export interface SubjectCoverageEntry {
  subjectId:   string;
  subjectName: string;
  classLevel:  string;
  total:       number;
  generated:   number;
  pending:     number;
  cards:       number;
}

/* ── Content gap report entry ── */
export interface ContentGapEntry {
  subjectId:  string;
  chapterNo:  number;
  chapterTitle: string;
  reason:     string;
  priority:   "high" | "medium" | "low";
}

/* ── Study session / progress (unchanged from Phase 1) ── */
export interface CardProgress {
  cardId:      string;
  deckId:      string;
  status:      CardStatus;
  lastReviewed: string;
  nextReview:  string;
  interval:    number;
  easeFactor:  number;
  repetitions: number;
}

export interface StudySession {
  id:           string;
  deckId:       string;
  startedAt:    string;
  endedAt?:     string;
  cardsStudied: number;
  correct:      number;
  incorrect:    number;
  skipped:      number;
}

export interface UserProgress {
  version:        number;
  sessions:       StudySession[];
  cardProgress:   Record<string, CardProgress>;
  bookmarkedDecks: string[];
  bookmarkedCards: string[];
  customDecks:    FlashcardDeck[];
  preferences:    { theme: string; autoFlip: boolean; showHints: boolean };
  streak:         { current: number; lastStudyDate: string };
}

export type ReviewOutcome = "knew" | "almost" | "didnt";

export interface DeckProgressSummary {
  mastered: number;
  learning: number;
  unseen:   number;
  total:    number;
}
