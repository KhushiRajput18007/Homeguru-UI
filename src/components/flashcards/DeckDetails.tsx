"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useFlashcards } from "@/hooks/useFlashcards";
import { useFlashcardProgress } from "@/hooks/useFlashcardProgress";
import { exportDeckAsJSON, exportDeckAsCSV } from "@/utils/flashcardImportExport";
import FlashcardProgress from "./FlashcardProgress";

interface CardRowProps {
  front: string;
  back: string;
  revealed: boolean;
  onReveal: () => void;
  index: number;
}

function CardRow({ front, back, revealed, onReveal, index }: CardRowProps) {
  return (
    <div
      style={{
        border: "1px solid #e4e1dd",
        borderRadius: 12,
        background: revealed ? "#fdf9f0" : "#fff",
        padding: "14px 18px",
        cursor: "pointer",
        transition: "background 0.2s",
      }}
      onClick={onReveal}
    >
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <span style={{ color: "#8c8591", fontSize: "0.75rem", minWidth: 20, paddingTop: 3 }}>
          {String(index + 1).padStart(2, "0")}
        </span>
        <div style={{ flex: 1 }}>
          <div style={{ color: "#231c26", fontWeight: 600, fontSize: "0.9rem" }}>{front}</div>
          <div
            style={{
              marginTop: 8,
              color: revealed ? "#5d5562" : "#8c8591",
              fontSize: "0.85rem",
              fontStyle: revealed ? "normal" : "italic",
            }}
          >
            {revealed ? back : "Click to reveal answer"}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function DeckDetails() {
  const params = useParams<{ deckId: string }>();
  const router = useRouter();
  const deckId = typeof params?.deckId === "string" ? params.deckId : "";
  const { decks, deleteDeck, toggleBookmark, isBookmarked } = useFlashcards();
  const { getDeckProgress, getDueCards, getBookmarkedCards } = useFlashcardProgress();
  const [mounted, setMounted] = useState(false);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => setMounted(true), []);

  const deck = useMemo(
    () => (deckId ? decks.find((d) => d.id === deckId) : undefined),
    [decks, deckId]
  );

  if (!deck) {
    return (
      <main style={{ padding: "80px 20px", textAlign: "center", background: "#fafafa" }}>
        <h1 style={{ fontFamily: '"Season Mix", Georgia, serif', color: "#231c26" }}>Deck not found</h1>
        <p style={{ color: "#8c8591" }}>It may have been deleted or the link is incorrect.</p>
        <button
          onClick={() => router.push("/flashcards")}
          style={{
            background: "#231c26", color: "#fff", borderRadius: 999, padding: "12px 24px",
            border: "none", cursor: "pointer", fontWeight: 600,
          }}
        >
          Back to Library
        </button>
      </main>
    );
  }

  const progress = getDeckProgress(deck.id, deck.cards);
  const due = mounted ? getDueCards(deck.id, deck.cards).length : deck.cards.length;
  const bookmarkedCards = mounted ? getBookmarkedCards(deck.id, deck.cards).length : 0;
  const studyMinutes = Math.max(1, Math.round((deck.cards.length * 15) / 10));

  return (
    <main style={{ background: "#fafafa", padding: "48px 20px 80px", minHeight: "70vh" }}>
      <div style={{ maxWidth: 900, margin: "0 auto" }}>
        <a
          href="/flashcards"
          style={{ color: "#8c8591", textDecoration: "none", fontSize: "0.85rem", display: "inline-block", marginBottom: 20 }}
        >
          ← Back to Library
        </a>

        {/* Info panel */}
        <section
          style={{
            border: "1px solid #e4e1dd",
            borderRadius: 16,
            background: "#fff",
            padding: 28,
            marginBottom: 24,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 260 }}>
              <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
                <span style={{ background: "#fdf1d8", color: "#d9911e", borderRadius: 999, padding: "4px 12px", fontSize: "0.75rem", fontWeight: 600 }}>
                  {deck.subject}
                </span>
                <span style={{ background: "#f4f3f1", color: "#5d5562", borderRadius: 999, padding: "4px 12px", fontSize: "0.75rem", fontWeight: 600 }}>
                  {deck.board}
                </span>
                <span style={{ background: "#f4f3f1", color: "#5d5562", borderRadius: 999, padding: "4px 12px", fontSize: "0.75rem", fontWeight: 600 }}>
                  {deck.classLevel}
                </span>
              </div>
              <h1
                style={{
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontSize: "2.2rem",
                  color: "#231c26",
                  margin: "0 0 8px",
                  lineHeight: 1.15,
                }}
              >
                {deck.title}
              </h1>
              <p style={{ color: "#5d5562", margin: "0 0 16px", fontSize: "0.95rem", lineHeight: 1.6 }}>{deck.description}</p>
              <div style={{ color: "#8c8591", fontSize: "0.85rem" }}>
                {deck.cards.length} cards · {deck.difficulty} · ~{studyMinutes} min · {due} due for review
                {bookmarkedCards > 0 ? ` · ${bookmarkedCards} bookmarked cards` : ""}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 6 }}>
              <FlashcardProgress progress={progress} size={80} thickness={7} />
            </div>
          </div>

          {/* Actions */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 24 }}>
            <a
              href={`/flashcards/${deck.id}/study`}
              style={{
                background: "#231c26", color: "#fff", borderRadius: 999, padding: "12px 24px",
                textDecoration: "none", fontWeight: 600, fontSize: "0.85rem", border: "none",
              }}
            >
              Start Learning →
            </a>
            <a
              href={`/flashcards/${deck.id}/study?mode=shuffle`}
              style={{
                border: "1px solid #e4e1dd", background: "transparent", color: "#231c26",
                borderRadius: 999, padding: "12px 22px", textDecoration: "none",
                fontWeight: 600, fontSize: "0.85rem",
              }}
            >
              🔀 Shuffle &amp; Study
            </a>
            <a
              href={`/flashcards/${deck.id}/study?mode=bookmarked`}
              style={{
                border: "1px solid #e4e1dd", background: "transparent", color: "#231c26",
                borderRadius: 999, padding: "12px 22px", textDecoration: "none",
                fontWeight: 600, fontSize: "0.85rem",
              }}
            >
              🔖 Review Bookmarked
            </a>
            <button
              onClick={() => toggleBookmark(deck.id)}
              style={{
                border: "1px solid #e4e1dd", background: "transparent",
                color: isBookmarked(deck.id) ? "#d9911e" : "#231c26",
                borderRadius: 999, padding: "12px 22px", cursor: "pointer",
                fontWeight: 600, fontSize: "0.85rem",
              }}
            >
              {isBookmarked(deck.id) ? "♥ Bookmarked" : "♡ Bookmark"}
            </button>
            <button
              onClick={() => exportDeckAsJSON(deck)}
              style={{
                border: "1px solid #e4e1dd", background: "transparent", color: "#231c26",
                borderRadius: 999, padding: "12px 22px", cursor: "pointer",
                fontWeight: 600, fontSize: "0.85rem",
              }}
            >
              ⬇ JSON
            </button>
            <button
              onClick={() => exportDeckAsCSV(deck)}
              style={{
                border: "1px solid #e4e1dd", background: "transparent", color: "#231c26",
                borderRadius: 999, padding: "12px 22px", cursor: "pointer",
                fontWeight: 600, fontSize: "0.85rem",
              }}
            >
              ⬇ CSV
            </button>
            {deck.isCustom && (
              <>
                <a
                  href={`/flashcards/create?edit=${encodeURIComponent(deck.id)}`}
                  style={{
                    border: "1px solid #e4e1dd", background: "transparent", color: "#231c26",
                    borderRadius: 999, padding: "12px 22px", textDecoration: "none",
                    fontWeight: 600, fontSize: "0.85rem",
                  }}
                >
                  ✏ Edit
                </a>
                {confirmDelete ? (
                  <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
                    <button
                      onClick={() => {
                        deleteDeck(deck.id);
                        router.push("/flashcards");
                      }}
                      style={{
                        background: "#c0392b", color: "#fff", borderRadius: 999,
                        padding: "12px 22px", cursor: "pointer", border: "none",
                        fontWeight: 600, fontSize: "0.85rem",
                      }}
                    >
                      Confirm Delete
                    </button>
                    <button
                      onClick={() => setConfirmDelete(false)}
                      style={{
                        border: "1px solid #e4e1dd", background: "transparent", color: "#5d5562",
                        borderRadius: 999, padding: "12px 22px", cursor: "pointer",
                        fontWeight: 600, fontSize: "0.85rem",
                      }}
                    >
                      Cancel
                    </button>
                  </span>
                ) : (
                  <button
                    onClick={() => setConfirmDelete(true)}
                    style={{
                      border: "1px solid #fde8e4", background: "#fff5f3", color: "#c0392b",
                      borderRadius: 999, padding: "12px 22px", cursor: "pointer",
                      fontWeight: 600, fontSize: "0.85rem",
                    }}
                  >
                    Delete
                  </button>
                )}
              </>
            )}
          </div>
        </section>

        {/* Card list */}
        <section>
          <h2
            style={{
              fontFamily: '"Season Mix", Georgia, serif',
              color: "#231c26",
              fontSize: "1.4rem",
              margin: "0 0 14px",
            }}
          >
            Cards in this deck
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {deck.cards.map((c, i) => (
              <CardRow
                key={c.id}
                index={i}
                front={c.front}
                back={c.back}
                revealed={Boolean(revealed[i])}
                onReveal={() => setRevealed((r) => ({ ...r, [i]: !r[i] }))}
              />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
