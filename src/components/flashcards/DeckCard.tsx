"use client";

import React from "react";
import type { FlashcardDeck } from "@/data/flashcards/types";
import type { DeckProgressSummary } from "@/data/flashcards/types";
import { ProgressBar } from "./FlashcardProgress";

interface DeckCardProps {
  deck: FlashcardDeck;
  progress?: DeckProgressSummary;
  isBookmarked: boolean;
  onToggleBookmark: (deckId: string) => void;
}

const DIFFICULTY_TONE: Record<string, { bg: string; color: string }> = {
  Easy: { bg: "#e8f2e6", color: "#3e7c3a" },
  Medium: { bg: "#fdf1d8", color: "#d9911e" },
  Hard: { bg: "#fde8e4", color: "#c0392b" },
};

export default function DeckCard({
  deck,
  progress,
  isBookmarked,
  onToggleBookmark,
}: DeckCardProps) {
  const studyMinutes = Math.max(1, Math.round((deck.cards.length * 15) / 10));
  const tone = DIFFICULTY_TONE[deck.difficulty] ?? DIFFICULTY_TONE.Medium;
  const pct =
    progress && progress.total > 0
      ? Math.round(((progress.mastered + progress.learning) / progress.total) * 100)
      : 0;

  return (
    <div
      style={{
        border: "1px solid #e4e1dd",
        borderRadius: 16,
        background: "#fff",
        padding: 20,
        display: "flex",
        flexDirection: "column",
        gap: 12,
        height: "100%",
        transition: "box-shadow 0.25s, transform 0.25s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = "0 10px 30px rgba(35,28,38,0.08)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = "none";
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 8 }}>
        <span
          style={{
            background: "#fdf1d8",
            color: "#d9911e",
            borderRadius: 999,
            padding: "4px 12px",
            fontSize: "0.75rem",
            fontWeight: 600,
            whiteSpace: "nowrap",
          }}
        >
          {deck.subject}
        </span>
        <button
          aria-label={isBookmarked ? "Remove bookmark" : "Bookmark deck"}
          onClick={(e) => {
            e.preventDefault();
            onToggleBookmark(deck.id);
          }}
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: "1.15rem",
            lineHeight: 1,
            padding: 4,
            color: isBookmarked ? "#d9911e" : "#8c8591",
            transition: "color 0.2s, transform 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.15)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          {isBookmarked ? "♥" : "♡"}
        </button>
      </div>

      <a
        href={`/flashcards/${deck.id}`}
        style={{ textDecoration: "none", color: "inherit", display: "block" }}
      >
        <h3
          style={{
            margin: 0,
            fontFamily: '"Season Mix", Georgia, serif',
            fontSize: "1.35rem",
            lineHeight: 1.25,
            color: "#231c26",
          }}
        >
          {deck.title}
        </h3>
      </a>

      <div style={{ fontSize: "0.8rem", color: "#8c8591" }}>
        {deck.board} • {deck.classLevel} • {deck.chapter}
      </div>

      <div style={{ fontSize: "0.8rem", color: "#5d5562", display: "flex", gap: 8, alignItems: "center" }}>
        <span>
          {deck.cards.length} cards
          <span style={{ color: "#e4e1dd", margin: "0 6px" }}>·</span>
          <span style={{ background: tone.bg, color: tone.color, borderRadius: 999, padding: "2px 10px", fontSize: "0.72rem", fontWeight: 600 }}>
            {deck.difficulty}
          </span>
          <span style={{ color: "#e4e1dd", margin: "0 6px" }}>·</span>
          ~{studyMinutes} min
        </span>
      </div>

      <div>
        <div style={{ fontSize: "0.72rem", color: "#8c8591", marginBottom: 6 }}>
          {pct}% studied {deck.isCustom ? "• your deck" : ""}
        </div>
        {progress ? <ProgressBar progress={progress} /> : null}
      </div>

      <div style={{ display: "flex", gap: 10, marginTop: "auto", flexWrap: "wrap" }}>
        <a
          href={`/flashcards/${deck.id}/study`}
          style={{
            background: "#231c26",
            color: "#fff",
            borderRadius: 999,
            padding: "10px 20px",
            border: "none",
            textDecoration: "none",
            fontSize: "0.85rem",
            fontWeight: 600,
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          Start Studying →
        </a>
        <a
          href={`/flashcards/${deck.id}`}
          style={{
            border: "1px solid #e4e1dd",
            background: "transparent",
            color: "#231c26",
            borderRadius: 999,
            padding: "10px 18px",
            textDecoration: "none",
            fontSize: "0.85rem",
            fontWeight: 600,
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          Details
        </a>
      </div>
    </div>
  );
}
