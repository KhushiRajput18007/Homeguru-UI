"use client";

import { useCallback, useEffect, useState } from "react";
import type { FlashcardDeck } from "@/data/flashcards/types";
import { SAMPLE_DECKS } from "@/data/flashcards/sampleDecks";
import {
  readCustomDecks,
  readProgress,
  writeCustomDecks,
  writeProgress,
  generateId,
} from "@/utils/flashcardStorage";

function useFlashcardsState(): {
  decks: FlashcardDeck[];
  customDecks: FlashcardDeck[];
  bookmarked: string[];
  reload: () => void;
} {
  const [customDecks, setCustomDecks] = useState<FlashcardDeck[]>([]);
  const [bookmarked, setBookmarked] = useState<string[]>([]);
  const [tick, setTick] = useState(0);

  const reload = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    setCustomDecks(readCustomDecks());
    setBookmarked(readProgress().bookmarkedDecks);
  }, [tick]);

  const decks = [...SAMPLE_DECKS, ...customDecks];
  return { decks, customDecks, bookmarked, reload };
}

export function useFlashcards() {
  const { decks, customDecks, bookmarked, reload } = useFlashcardsState();

  const getAllDecks = useCallback((): FlashcardDeck[] => decks, [decks]);

  const getDeckById = useCallback(
    (id: string): FlashcardDeck | undefined => decks.find((d) => d.id === id),
    [decks]
  );

  const createDeck = useCallback(
    (deck: Omit<FlashcardDeck, "id" | "createdAt" | "isCustom">): FlashcardDeck => {
      const full: FlashcardDeck = {
        ...deck,
        id: generateId("deck"),
        createdAt: new Date().toISOString(),
        isCustom: true,
      };
      const next = [...readCustomDecks(), full];
      writeCustomDecks(next);
      reload();
      return full;
    },
    [reload]
  );

  const updateDeck = useCallback(
    (id: string, updates: Partial<FlashcardDeck>): boolean => {
      const current = readCustomDecks();
      const idx = current.findIndex((d) => d.id === id);
      if (idx === -1) return false;
      current[idx] = { ...current[idx], ...updates, id, isCustom: true };
      writeCustomDecks(current);
      reload();
      return true;
    },
    [reload]
  );

  const deleteDeck = useCallback(
    (id: string): boolean => {
      const current = readCustomDecks();
      const next = current.filter((d) => d.id !== id);
      if (next.length === current.length) return false;
      writeCustomDecks(next);
      const progress = readProgress();
      progress.bookmarkedDecks = progress.bookmarkedDecks.filter((b) => b !== id);
      writeProgress(progress);
      reload();
      return true;
    },
    [reload]
  );

  const bookmarkDeck = useCallback(
    (id: string): void => {
      const progress = readProgress();
      if (!progress.bookmarkedDecks.includes(id)) {
        progress.bookmarkedDecks.push(id);
        writeProgress(progress);
        reload();
      }
    },
    [reload]
  );

  const unbookmarkDeck = useCallback(
    (id: string): void => {
      const progress = readProgress();
      progress.bookmarkedDecks = progress.bookmarkedDecks.filter((b) => b !== id);
      writeProgress(progress);
      reload();
    },
    [reload]
  );

  const getBookmarkedDecks = useCallback(
    (): FlashcardDeck[] => decks.filter((d) => bookmarked.includes(d.id)),
    [decks, bookmarked]
  );

  const getRecentDecks = useCallback((limit = 6): FlashcardDeck[] => {
    const progress = readProgress();
    const recentIds: string[] = [];
    for (let i = progress.sessions.length - 1; i >= 0; i--) {
      const id = progress.sessions[i].deckId;
      if (!recentIds.includes(id)) recentIds.push(id);
    }
    const byId = new Map([...SAMPLE_DECKS, ...readCustomDecks()].map((d) => [d.id, d]));
    return recentIds
      .map((id) => byId.get(id))
      .filter((d): d is FlashcardDeck => Boolean(d))
      .slice(0, limit);
  }, []);

  const isBookmarked = useCallback((id: string): boolean => bookmarked.includes(id), [bookmarked]);

  const toggleBookmark = useCallback(
    (id: string): void => {
      if (bookmarked.includes(id)) unbookmarkDeck(id);
      else bookmarkDeck(id);
    },
    [bookmarked, bookmarkDeck, unbookmarkDeck]
  );

  return {
    decks,
    customDecks,
    bookmarked,
    getAllDecks,
    getDeckById,
    createDeck,
    updateDeck,
    deleteDeck,
    bookmarkDeck,
    unbookmarkDeck,
    toggleBookmark,
    isBookmarked,
    getBookmarkedDecks,
    getRecentDecks,
    refresh: reload,
  };
}
