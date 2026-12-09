"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  CardProgress,
  DeckProgressSummary,
  Flashcard,
  ReviewOutcome,
  StudySession,
  UserProgress,
} from "@/data/flashcards/types";
import {
  progressKey,
  readProgress,
  writeProgress,
  generateId,
  todayISO,
} from "@/utils/flashcardStorage";
import { calculateNextReview, isDue } from "@/utils/spacedRepetition";

function emptyProgress(deckId: string, cardId: string): CardProgress {
  return {
    cardId,
    deckId,
    status: "unseen",
    lastReviewed: "",
    nextReview: new Date(0).toISOString(),
    interval: 0,
    easeFactor: 2.5,
    repetitions: 0,
  };
}

export function useFlashcardProgress() {
  const [progress, setProgress] = useState<UserProgress | null>(null);

  const load = useCallback((): UserProgress => {
    const p = readProgress();
    setProgress(p);
    return p;
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const persist = useCallback((next: UserProgress): void => {
    writeProgress(next);
    setProgress(next);
  }, []);

  const getCardProgress = useCallback(
    (deckId: string, cardId: string): CardProgress => {
      const key = progressKey(deckId, cardId);
      const current = progress ?? readProgress();
      return current.cardProgress[key] ?? emptyProgress(deckId, cardId);
    },
    [progress]
  );

  const recordReview = useCallback(
    (deckId: string, cardId: string, outcome: ReviewOutcome): void => {
      const current = readProgress();
      const key = progressKey(deckId, cardId);
      const base = current.cardProgress[key] ?? emptyProgress(deckId, cardId);
      const patch = calculateNextReview(outcome, base);
      current.cardProgress[key] = { ...base, ...patch, cardId, deckId };

      // Update streak.
      const today = todayISO();
      if (current.streak.lastStudyDate !== today) {
        const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
        current.streak.current =
          current.streak.lastStudyDate === yesterday ? current.streak.current + 1 : 1;
        current.streak.lastStudyDate = today;
      }
      persist(current);
    },
    [persist]
  );

  const getDeckProgress = useCallback(
    (deckId: string, cards: Flashcard[]): DeckProgressSummary => {
      const current = progress ?? readProgress();
      let mastered = 0;
      let learning = 0;
      for (const c of cards) {
        const p = current.cardProgress[progressKey(deckId, c.id)];
        if (!p || p.status === "unseen") continue;
        if (p.status === "mastered") mastered += 1;
        else learning += 1;
      }
      return { mastered, learning, unseen: cards.length - mastered - learning, total: cards.length };
    },
    [progress]
  );

  const startSession = useCallback(
    (deckId: string): string => {
      const current = readProgress();
      const session: StudySession = {
        id: generateId("session"),
        deckId,
        startedAt: new Date().toISOString(),
        cardsStudied: 0,
        correct: 0,
        incorrect: 0,
        skipped: 0,
      };
      current.sessions.push(session);
      persist(current);
      return session.id;
    },
    [persist]
  );

  const endSession = useCallback(
    (
      sessionId: string,
      stats: { cardsStudied: number; correct: number; incorrect: number; skipped: number }
    ): void => {
      const current = readProgress();
      const idx = current.sessions.findIndex((s) => s.id === sessionId);
      if (idx === -1) return;
      current.sessions[idx] = {
        ...current.sessions[idx],
        ...stats,
        endedAt: new Date().toISOString(),
      };
      persist(current);
    },
    [persist]
  );

  const getStats = useCallback(() => {
    const current = progress ?? readProgress();
    const totalCards = Object.keys(current.cardProgress).length;
    const mastered = Object.values(current.cardProgress).filter((c) => c.status === "mastered").length;
    const totalMinutes = current.sessions.reduce((sum, s) => {
      if (!s.endedAt) return sum;
      const ms = new Date(s.endedAt).getTime() - new Date(s.startedAt).getTime();
      return sum + Math.max(0, ms) / 60000;
    }, 0);
    return {
      streak: current.streak,
      totalCardsStudied: totalCards,
      mastered,
      totalMinutes: Math.round(totalMinutes),
      sessions: current.sessions,
      cardsStudiedInSessions: current.sessions.reduce((sum, s) => sum + s.cardsStudied, 0),
    };
  }, [progress]);

  const getDueCards = useCallback(
    (deckId: string, cards: Flashcard[]): Flashcard[] => {
      const current = progress ?? readProgress();
      return cards.filter((c) => {
        const p = current.cardProgress[progressKey(deckId, c.id)];
        return isDue(p);
      });
    },
    [progress]
  );

  const isCardBookmarked = useCallback(
    (deckId: string, cardId: string): boolean => {
      const current = progress ?? readProgress();
      return current.bookmarkedCards.includes(progressKey(deckId, cardId));
    },
    [progress]
  );

  const toggleCardBookmark = useCallback(
    (deckId: string, cardId: string): void => {
      const current = readProgress();
      const key = progressKey(deckId, cardId);
      const idx = current.bookmarkedCards.indexOf(key);
      if (idx === -1) current.bookmarkedCards.push(key);
      else current.bookmarkedCards.splice(idx, 1);
      persist(current);
    },
    [persist]
  );

  const getBookmarkedCards = useCallback(
    (deckId: string, cards: Flashcard[]): Flashcard[] => {
      const current = progress ?? readProgress();
      return cards.filter((c) =>
        current.bookmarkedCards.includes(progressKey(deckId, c.id))
      );
    },
    [progress]
  );

  const preferences = progress?.preferences ?? {
    theme: "light",
    autoFlip: false,
    showHints: true,
  };

  const setPreference = useCallback(
    <K extends keyof UserProgress["preferences"]>(key: K, value: UserProgress["preferences"][K]) => {
      const current = readProgress();
      current.preferences = { ...current.preferences, [key]: value };
      persist(current);
    },
    [persist]
  );

  return {
    progress,
    preferences,
    setPreference,
    getCardProgress,
    recordReview,
    getDeckProgress,
    startSession,
    endSession,
    getStats,
    getDueCards,
    isCardBookmarked,
    toggleCardBookmark,
    getBookmarkedCards,
    refresh: load,
  };
}
