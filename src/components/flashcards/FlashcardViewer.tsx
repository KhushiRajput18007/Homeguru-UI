"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import type { Flashcard, ReviewOutcome } from "@/data/flashcards/types";
import { useFlashcards } from "@/hooks/useFlashcards";
import { useFlashcardProgress } from "@/hooks/useFlashcardProgress";

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface SessionStats {
  cardsStudied: number;
  correct: number;
  incorrect: number;
  skipped: number;
  mastered: number;
  learning: number;
  didntKnow: number;
}

export default function FlashcardViewer() {
  const params = useParams<{ deckId: string }>();
  const searchParams = useSearchParams();
  const router = useRouter();
  const deckId = typeof params?.deckId === "string" ? params.deckId : "";
  const mode = searchParams.get("mode");

  const { decks } = useFlashcards();
  const { preferences, recordReview, startSession, endSession, isCardBookmarked, toggleCardBookmark } =
    useFlashcardProgress();

  const deck = useMemo(() => decks.find((d) => d.id === deckId), [decks, deckId]);

  const [queue, setQueue] = useState<Flashcard[]>([]);
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [finished, setFinished] = useState(false);
  const [stats, setStats] = useState<SessionStats>({
    cardsStudied: 0, correct: 0, incorrect: 0, skipped: 0, mastered: 0, learning: 0, didntKnow: 0,
  });
  const sessionIdRef = useRef<string | null>(null);
  const startedRef = useRef(false);

  // Build the card queue once the deck is available.
  useEffect(() => {
    if (!deck || startedRef.current) return;
    let cards: Flashcard[] = deck.cards;
    if (mode === "shuffle") cards = shuffleArray(cards);
    if (mode === "bookmarked") {
      const marked = cards.filter((c) => isCardBookmarked(deck.id, c.id));
      cards = marked.length > 0 ? marked : cards;
    }
    setQueue(cards);
    startedRef.current = true;
  }, [deck, mode, isCardBookmarked]);

  // Start a session when the queue is ready.
  useEffect(() => {
    if (queue.length > 0 && deck && !sessionIdRef.current) {
      sessionIdRef.current = startSession(deck.id);
    }
  }, [queue, deck, startSession]);

  const current = queue[index];

  const handleFlip = useCallback(() => setFlipped((f) => !f), []);

  const goNext = useCallback(() => {
    setFlipped(false);
    setShowHint(false);
    setIndex((i) => Math.min(i + 1, queue.length));
  }, [queue.length]);

  const goPrev = useCallback(() => {
    setFlipped(false);
    setShowHint(false);
    setIndex((i) => Math.max(i - 1, 0));
  }, []);

  const handleShuffle = useCallback(() => {
    setQueue((q) => shuffleArray(q));
    setIndex(0);
    setFlipped(false);
    setShowHint(false);
  }, []);

  const finish = useCallback(
    (finalStats: SessionStats) => {
      setFinished(true);
      if (sessionIdRef.current && deck) {
        endSession(sessionIdRef.current, {
          cardsStudied: finalStats.cardsStudied,
          correct: finalStats.correct,
          incorrect: finalStats.incorrect,
          skipped: finalStats.skipped,
        });
        sessionIdRef.current = null;
      }
    },
    [deck, endSession]
  );

  const gradeCard = useCallback(
    (outcome: ReviewOutcome) => {
      if (!deck || !current) return;
      recordReview(deck.id, current.id, outcome);

      setStats((s) => {
        const next: SessionStats = {
          ...s,
          cardsStudied: s.cardsStudied + 1,
          correct: s.correct + (outcome === "knew" ? 1 : 0),
          incorrect: s.incorrect + (outcome === "didnt" ? 1 : 0),
          skipped: s.skipped + (outcome === "almost" ? 1 : 0),
          mastered: s.mastered + (outcome === "knew" ? 1 : 0),
          learning: s.learning + (outcome === "almost" ? 1 : 0),
          didntKnow: s.didntKnow + (outcome === "didnt" ? 1 : 0),
        };
        if (index + 1 >= queue.length) {
          // finish on next tick so state is committed
          setTimeout(() => finish(next), 0);
        }
        return next;
      });

      setFlipped(false);
      setShowHint(false);
      if (index + 1 < queue.length) setIndex(index + 1);
    },
    [deck, current, recordReview, index, queue.length, finish]
  );

  const exit = useCallback(() => {
    if (!finished && sessionIdRef.current) {
      endSession(sessionIdRef.current, {
        cardsStudied: stats.cardsStudied,
        correct: stats.correct,
        incorrect: stats.incorrect,
        skipped: stats.skipped,
      });
      sessionIdRef.current = null;
    }
    router.push(deck ? `/flashcards/${deck.id}` : "/flashcards");
  }, [finished, endSession, stats, deck, router]);

  // Keyboard shortcuts.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (finished) return;
      if (e.target instanceof HTMLElement && ["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
      if (e.code === "Space" || e.key === " ") {
        e.preventDefault();
        handleFlip();
      } else if (e.key === "ArrowRight") goNext();
      else if (e.key === "ArrowLeft") goPrev();
      else if (e.key === "1" && flipped) gradeCard("didnt");
      else if (e.key === "2" && flipped) gradeCard("almost");
      else if (e.key === "3" && flipped) gradeCard("knew");
      else if (e.key === "s" || e.key === "S") handleShuffle();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [finished, handleFlip, goNext, goPrev, flipped, gradeCard, handleShuffle]);

  if (!deck) {
    return (
      <main style={{ padding: "80px 20px", textAlign: "center", background: "#fafafa" }}>
        <h1 style={{ fontFamily: '"Season Mix", Georgia, serif', color: "#231c26" }}>Deck not found</h1>
        <button onClick={() => router.push("/flashcards")} style={{ background: "#231c26", color: "#fff", borderRadius: 999, padding: "12px 24px", border: "none", cursor: "pointer", fontWeight: 600 }}>
          Back to Library
        </button>
      </main>
    );
  }

  if (queue.length === 0) {
    return (
      <main style={{ padding: "80px 20px", textAlign: "center", background: "#fafafa" }}>
        <p style={{ color: "#8c8591" }}>Preparing your session…</p>
      </main>
    );
  }

  /* ---------- Session summary ---------- */
  if (finished) {
    const pct = stats.cardsStudied === 0 ? 0 : Math.round((stats.correct / stats.cardsStudied) * 100);
    return (
      <main style={{ background: "#fafafa", minHeight: "80vh", padding: "60px 20px", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ maxWidth: 560, width: "100%", border: "1px solid #e4e1dd", borderRadius: 20, background: "#fff", padding: 40, textAlign: "center" }}>
          <div style={{ fontSize: "3rem", marginBottom: 8 }}>🎉</div>
          <h1 style={{ fontFamily: '"Season Mix", Georgia, serif', fontSize: "2rem", color: "#231c26", margin: "0 0 6px" }}>
            Session Complete
          </h1>
          <p style={{ color: "#8c8591", margin: "0 0 28px" }}>{deck.title}</p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12, marginBottom: 28 }}>
            {[
              { label: "Cards studied", value: stats.cardsStudied, tone: "#231c26" },
              { label: "Knew it", value: stats.correct, tone: "#3e7c3a" },
              { label: "Almost", value: stats.learning, tone: "#f47523" },
              { label: "Didn't know", value: stats.didntKnow, tone: "#c0392b" },
            ].map((s) => (
              <div key={s.label} style={{ border: "1px solid #e4e1dd", borderRadius: 14, padding: "18px 12px" }}>
                <div style={{ fontSize: "1.8rem", fontWeight: 700, color: s.tone, fontFamily: '"Matter", sans-serif' }}>{s.value}</div>
                <div style={{ fontSize: "0.78rem", color: "#8c8591", marginTop: 4 }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: 28 }}>
            <div style={{ fontSize: "0.8rem", color: "#8c8591", marginBottom: 6 }}>Accuracy {pct}%</div>
            <div style={{ height: 8, borderRadius: 999, background: "#f4f3f1", overflow: "hidden" }}>
              <div style={{ width: `${pct}%`, height: "100%", background: "#f47523" }} />
            </div>
          </div>

          <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => window.location.reload()} style={{ background: "#231c26", color: "#fff", borderRadius: 999, padding: "13px 26px", border: "none", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem" }}>
              Study Again
            </button>
            <button onClick={() => router.push(`/flashcards/${deck.id}`)} style={{ border: "1px solid #e4e1dd", background: "transparent", color: "#231c26", borderRadius: 999, padding: "13px 26px", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem" }}>
              Deck Details
            </button>
            <button onClick={() => router.push("/flashcards/dashboard")} style={{ border: "1px solid #e4e1dd", background: "transparent", color: "#231c26", borderRadius: 999, padding: "13px 26px", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem" }}>
              View Dashboard
            </button>
          </div>
        </div>
      </main>
    );
  }

  /* ---------- Study interface ---------- */
  const isBookmarked = current ? isCardBookmarked(deck.id, current.id) : false;

  return (
    <main style={{ background: "#fafafa", minHeight: "85vh", padding: "40px 20px 80px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <div style={{ fontSize: "0.85rem", color: "#5d5562", fontWeight: 600 }}>
            Card {index + 1} of {queue.length}
          </div>
          <button
            onClick={exit}
            style={{
              border: "1px solid #e4e1dd", background: "#fff", color: "#5d5562",
              borderRadius: 999, padding: "8px 16px", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600,
            }}
            aria-label="Exit study session"
          >
            ✕ Exit
          </button>
        </div>

        {/* Progress bar */}
        <div style={{ height: 8, borderRadius: 999, background: "#f4f3f1", overflow: "hidden", marginBottom: 32 }}>
          <div
            style={{
              width: `${((index + 1) / queue.length) * 100}%`,
              height: "100%", background: "#f47523", transition: "width 0.4s",
            }}
          />
        </div>

        {/* Flip card */}
        <div
          className="fc-card-container"
          style={{ cursor: "pointer", marginBottom: 24 }}
          onClick={handleFlip}
          role="button"
          aria-label="Flashcard — click or press space to flip"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === "Enter") handleFlip(); }}
        >
          <div
            className={`fc-card ${flipped ? "flipped" : ""}`}
            style={{ width: "100%", minHeight: 340 }}
          >
            {/* Front */}
            <div
              className="fc-card-face fc-card-front"
              style={{
                border: "1px solid #e4e1dd",
                borderRadius: 20,
                background: "#fff",
                minHeight: 340,
                padding: 36,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                boxShadow: "0 12px 32px rgba(35,28,38,0.06)",
              }}
            >
              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#f47523", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 18 }}>
                Question
              </div>
              <div
                style={{
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontSize: "1.55rem",
                  color: "#231c26",
                  lineHeight: 1.4,
                  maxWidth: 480,
                }}
              >
                {current?.front}
              </div>

              {current?.hint && preferences.showHints && (
                <div style={{ marginTop: 20 }}>
                  {showHint ? (
                    <div style={{ background: "#fff1e6", color: "#f47523", borderRadius: 12, padding: "10px 16px", fontSize: "0.82rem" }}>
                      💡 {current.hint}
                    </div>
                  ) : (
                    <button
                      onClick={(e) => { e.stopPropagation(); setShowHint(true); }}
                      style={{
                        border: "1px dashed #f47523", background: "transparent", color: "#f47523",
                        borderRadius: 999, padding: "8px 18px", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600,
                      }}
                    >
                      💡 Show Hint
                    </button>
                  )}
                </div>
              )}

              <div style={{ marginTop: 24, fontSize: "0.78rem", color: "#8c8591" }}>
                Click card or press Space to reveal answer
              </div>
            </div>

            {/* Back */}
            <div
              className="fc-card-face fc-card-back"
              style={{
                border: "1px solid #f47523",
                borderRadius: 20,
                background: "#fffaf0",
                minHeight: 340,
                padding: 36,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                boxShadow: "0 12px 32px rgba(244, 117, 35,0.12)",
              }}
            >
              <div style={{ fontSize: "0.72rem", fontWeight: 700, color: "#f47523", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 18 }}>
                Answer
              </div>
              <div
                style={{
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontSize: "1.35rem",
                  color: "#231c26",
                  lineHeight: 1.5,
                  maxWidth: 500,
                }}
              >
                {current?.back}
              </div>
              <div style={{ marginTop: 24, fontSize: "0.78rem", color: "#8c8591" }}>
                How well did you know it? (keys 1 / 2 / 3)
              </div>
            </div>
          </div>
        </div>

        {/* Bookmark card + controls */}
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 20 }}>
          <button
            onClick={(e) => {
              e.stopPropagation();
              if (current) toggleCardBookmark(deck.id, current.id);
            }}
            style={{
              border: "1px solid #e4e1dd", background: "#fff",
              color: isBookmarked ? "#f47523" : "#5d5562",
              borderRadius: 999, padding: "8px 18px", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600,
            }}
          >
            {isBookmarked ? "🔖 Bookmarked" : "🔖 Bookmark Card"}
          </button>
        </div>

        {/* Nav row */}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", marginBottom: 24, flexWrap: "wrap" }}>
          <button
            onClick={goPrev}
            disabled={index === 0}
            style={{
              border: "1px solid #e4e1dd", background: index === 0 ? "#f4f3f1" : "#fff",
              color: index === 0 ? "#e4e1dd" : "#231c26",
              borderRadius: 999, padding: "12px 22px", cursor: index === 0 ? "default" : "pointer",
              fontWeight: 600, fontSize: "0.85rem",
            }}
          >
            ◀ Prev
          </button>
          <button
            onClick={handleShuffle}
            style={{
              border: "1px solid #e4e1dd", background: "#fff", color: "#231c26",
              borderRadius: 999, padding: "12px 22px", cursor: "pointer", fontWeight: 600, fontSize: "0.85rem",
            }}
          >
            🔀 Shuffle
          </button>
          <button
            onClick={goNext}
            disabled={index + 1 >= queue.length}
            style={{
              border: "1px solid #e4e1dd", background: index + 1 >= queue.length ? "#f4f3f1" : "#fff",
              color: index + 1 >= queue.length ? "#e4e1dd" : "#231c26",
              borderRadius: 999, padding: "12px 22px", cursor: index + 1 >= queue.length ? "default" : "pointer",
              fontWeight: 600, fontSize: "0.85rem",
            }}
          >
            Next ▶
          </button>
        </div>

        {/* Grading buttons — visible after flip */}
        <div
          style={{
            display: "flex",
            gap: 10,
            justifyContent: "center",
            flexWrap: "wrap",
            opacity: flipped ? 1 : 0.35,
            pointerEvents: flipped ? "auto" : "none",
            transition: "opacity 0.3s",
          }}
        >
          <button
            onClick={() => gradeCard("didnt")}
            style={{
              background: "transparent", border: "1.5px solid #c0392b", color: "#c0392b",
              borderRadius: 999, padding: "13px 26px", cursor: "pointer", fontWeight: 700, fontSize: "0.9rem",
            }}
          >
            ✗ Didn&apos;t Know
          </button>
          <button
            onClick={() => gradeCard("almost")}
            style={{
              background: "transparent", border: "1.5px solid #f47523", color: "#f47523",
              borderRadius: 999, padding: "13px 26px", cursor: "pointer", fontWeight: 700, fontSize: "0.9rem",
            }}
          >
            ~ Almost
          </button>
          <button
            onClick={() => gradeCard("knew")}
            style={{
              background: "#231c26", border: "none", color: "#fff",
              borderRadius: 999, padding: "13px 30px", cursor: "pointer", fontWeight: 700, fontSize: "0.9rem",
            }}
          >
            ✓ Knew It
          </button>
        </div>

        <div style={{ textAlign: "center", marginTop: 20, fontSize: "0.72rem", color: "#8c8591" }}>
          Keyboard: Space = flip · ← → = prev/next · 1 = didn&apos;t know · 2 = almost · 3 = knew · S = shuffle
        </div>
      </div>
    </main>
  );
}
