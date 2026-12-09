import type { FlashcardDeck, UserProgress } from "@/data/flashcards/types";

export const STORAGE_KEYS = {
  customDecks: "homeguru:flashcards:decks",
  progress: "homeguru:flashcards:progress",
} as const;

export const PROGRESS_VERSION = 1;

export function defaultProgress(): UserProgress {
  return {
    version: PROGRESS_VERSION,
    sessions: [],
    cardProgress: {},
    bookmarkedDecks: [],
    bookmarkedCards: [],
    customDecks: [],
    preferences: { theme: "light", autoFlip: false, showHints: true },
    streak: { current: 0, lastStudyDate: "" },
  };
}

function readKey<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeKey(key: string, value: unknown): boolean {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function readCustomDecks(): FlashcardDeck[] {
  return readKey<FlashcardDeck[]>(STORAGE_KEYS.customDecks, []);
}

export function writeCustomDecks(decks: FlashcardDeck[]): void {
  writeKey(STORAGE_KEYS.customDecks, decks);
}

export function readProgress(): UserProgress {
  const stored = readKey<UserProgress | null>(STORAGE_KEYS.progress, null);
  if (!stored || typeof stored !== "object" || stored.version !== PROGRESS_VERSION) {
    return defaultProgress();
  }
  // Merge with defaults to tolerate missing newer fields.
  const base = defaultProgress();
  return {
    ...base,
    ...stored,
    preferences: { ...base.preferences, ...stored.preferences },
    streak: { ...base.streak, ...stored.streak },
  };
}

export function writeProgress(progress: UserProgress): void {
  writeKey(STORAGE_KEYS.progress, progress);
}

export function progressKey(deckId: string, cardId: string): string {
  return `${deckId}-${cardId}`;
}

export function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

export function generateId(prefix: string): string {
  const rand = Math.random().toString(36).slice(2, 8);
  return `${prefix}-${Date.now()}-${rand}`;
}
