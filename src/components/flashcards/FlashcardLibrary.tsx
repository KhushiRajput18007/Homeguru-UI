"use client";

import React, { useMemo, useState } from "react";
import type { FlashcardDeck } from "@/data/flashcards/types";
import { SAMPLE_DECKS } from "@/data/flashcards/sampleDecks";
import { useFlashcards } from "@/hooks/useFlashcards";
import { useFlashcardProgress } from "@/hooks/useFlashcardProgress";
import DeckCard from "./DeckCard";
import FlashcardFilters, { type FilterState } from "./FlashcardFilters";

type Tab = "all" | "mine" | "bookmarked" | "recent";

const TABS: { key: Tab; label: string }[] = [
  { key: "all", label: "All" },
  { key: "mine", label: "My Decks" },
  { key: "bookmarked", label: "Bookmarked" },
  { key: "recent", label: "Recently Studied" },
];

function matchesFilters(deck: FlashcardDeck, f: FilterState): boolean {
  if (f.board && deck.board !== f.board) return false;
  if (f.subject && deck.subject !== f.subject) return false;
  if (f.difficulty && deck.difficulty !== f.difficulty) return false;
  const q = f.query.trim().toLowerCase();
  if (q) {
    const hay = `${deck.title} ${deck.subject} ${deck.chapter} ${deck.board} ${deck.classLevel} ${deck.tags.join(" ")}`.toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

function EmptyState({ title, body, cta, href }: { title: string; body: string; cta: string; href: string }) {
  return (
    <div
      style={{
        border: "1px dashed #e4e1dd",
        borderRadius: 16,
        background: "#fff",
        padding: "48px 24px",
        textAlign: "center",
      }}
    >
      <div style={{ fontSize: "2.2rem", marginBottom: 8 }}>🗂️</div>
      <h3 style={{ fontFamily: '"Season Mix", Georgia, serif', color: "#231c26", margin: "0 0 8px", fontSize: "1.25rem" }}>
        {title}
      </h3>
      <p style={{ color: "#8c8591", margin: "0 0 20px", fontSize: "0.9rem" }}>{body}</p>
      <a
        href={href}
        style={{
          background: "#231c26",
          color: "#fff",
          borderRadius: 999,
          padding: "12px 24px",
          textDecoration: "none",
          fontWeight: 600,
          fontSize: "0.85rem",
          display: "inline-block",
        }}
      >
        {cta}
      </a>
    </div>
  );
}

export default function FlashcardLibrary() {
  const { decks, customDecks, bookmarked, toggleBookmark, getRecentDecks, getDeckById } = useFlashcards();
  const { getDeckProgress, progress } = useFlashcardProgress();
  const [tab, setTab] = useState<Tab>("all");
  const [filters, setFilters] = useState<FilterState>({ query: "", board: "", subject: "", difficulty: "" });

  const recentDecks = useMemo(() => getRecentDecks(), [getRecentDecks, progress]);

  const visible = useMemo((): FlashcardDeck[] => {
    let base: FlashcardDeck[];
    switch (tab) {
      case "mine":
        base = customDecks;
        break;
      case "bookmarked":
        base = decks.filter((d) => bookmarked.includes(d.id));
        break;
      case "recent":
        base = recentDecks;
        break;
      default:
        base = decks;
    }
    return base.filter((d) => matchesFilters(d, filters));
  }, [tab, decks, customDecks, bookmarked, recentDecks, filters]);

  const boards = useMemo(
    () => Array.from(new Set(decks.map((d) => d.board))).sort(),
    [decks]
  );
  const subjects = useMemo(
    () => Array.from(new Set(decks.map((d) => d.subject))).sort(),
    [decks]
  );

  const stats = useMemo(() => {
    const totalCards = decks.reduce((s, d) => s + d.cards.length, 0);
    return { decks: decks.length, cards: totalCards };
  }, [decks]);

  return (
    <main style={{ background: "#fafafa", minHeight: "70vh", padding: "48px 20px 80px" }}>
      <div style={{ maxWidth: 1160, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#d9911e", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
              Active Recall
            </div>
            <h1
              style={{
                fontFamily: '"Season Mix", Georgia, serif',
                fontSize: "2.6rem",
                color: "#231c26",
                margin: "0 0 8px",
                lineHeight: 1.1,
              }}
            >
              Your Flashcard Library
            </h1>
            <p style={{ color: "#8c8591", margin: 0, fontSize: "0.95rem" }}>
              {stats.decks} decks · {stats.cards} cards · spaced repetition built in
            </p>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a
              href="/flashcards/dashboard"
              style={{
                border: "1px solid #e4e1dd",
                background: "transparent",
                color: "#231c26",
                borderRadius: 999,
                padding: "12px 22px",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.85rem",
              }}
            >
              📊 Dashboard
            </a>
            <a
              href="/flashcards/create"
              style={{
                background: "#231c26",
                color: "#fff",
                borderRadius: 999,
                padding: "12px 24px",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "0.85rem",
                border: "none",
              }}
            >
              + Create Deck
            </a>
          </div>
        </div>

        {/* Filters */}
        <div style={{ marginBottom: 24 }}>
          <FlashcardFilters filters={filters} onChange={setFilters} boards={boards} subjects={subjects} />
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
          {TABS.map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                style={{
                  background: active ? "#231c26" : "#fff",
                  color: active ? "#fff" : "#5d5562",
                  border: `1px solid ${active ? "#231c26" : "#e4e1dd"}`,
                  borderRadius: 999,
                  padding: "9px 18px",
                  fontSize: "0.85rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        {visible.length === 0 ? (
          tab === "mine" ? (
            <EmptyState
              title="No custom decks yet"
              body="Create your first deck and it will live here, saved on this device."
              cta="Create a Deck"
              href="/flashcards/create"
            />
          ) : tab === "bookmarked" ? (
            <EmptyState
              title="Nothing bookmarked"
              body="Tap the heart on any deck to pin it here for quick access."
              cta="Browse All Decks"
              href="/flashcards"
            />
          ) : tab === "recent" ? (
            <EmptyState
              title="No study history"
              body="Study any deck and it will show up here so you can pick up where you left off."
              cta="Start Studying"
              href="/flashcards"
            />
          ) : (
            <EmptyState
              title="No decks match your filters"
              body="Try a different search term or clear the filters above."
              cta="Clear Filters"
              href="/flashcards"
            />
          )
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
              gap: 20,
            }}
          >
            {visible.map((deck) => {
              const d = getDeckById(deck.id) ?? deck;
              return (
                <DeckCard
                  key={deck.id}
                  deck={d}
                  progress={getDeckProgress(deck.id, deck.cards)}
                  isBookmarked={bookmarked.includes(deck.id)}
                  onToggleBookmark={toggleBookmark}
                />
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
