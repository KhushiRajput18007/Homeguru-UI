export interface Flashcard {
  id: string;
  front: string;
  back: string;
  hint?: string;
  tags?: string[];
}

export interface FlashcardDeck {
  id: string;
  title: string;
  description: string;
  board: string;
  classLevel: string;
  subject: string;
  chapter: string;
  difficulty: "Easy" | "Medium" | "Hard";
  cards: Flashcard[];
  createdAt: string;
  isCustom: boolean;
  tags: string[];
}

export type CardStatus = "unseen" | "learning" | "mastered";

export interface CardProgress {
  cardId: string;
  deckId: string;
  status: CardStatus;
  lastReviewed: string;
  nextReview: string;
  interval: number;
  easeFactor: number;
  repetitions: number;
}

export interface StudySession {
  id: string;
  deckId: string;
  startedAt: string;
  endedAt?: string;
  cardsStudied: number;
  correct: number;
  incorrect: number;
  skipped: number;
}

export interface UserProgress {
  version: number;
  sessions: StudySession[];
  cardProgress: Record<string, CardProgress>;
  bookmarkedDecks: string[];
  bookmarkedCards: string[];
  customDecks: FlashcardDeck[];
  preferences: { theme: string; autoFlip: boolean; showHints: boolean };
  streak: { current: number; lastStudyDate: string };
}

export type ReviewOutcome = "knew" | "almost" | "didnt";

export interface DeckProgressSummary {
  mastered: number;
  learning: number;
  unseen: number;
  total: number;
}
