"use client";

import React, { useEffect, useMemo } from "react";
import type { FlashcardDeck } from "@/data/flashcards/types";
import { useFlashcards } from "@/hooks/useFlashcards";
import { useFlashcardProgress } from "@/hooks/useFlashcardProgress";

export default function FlashcardDashboard() {
  const { decks } = useFlashcards();
  const { getStats, getDueCards, getDeckProgress, progress } = useFlashcardProgress();
  const [mounted, setMounted] = React.useState(false);
  useEffect(() => setMounted(true), []);

  const stats = useMemo(() => getStats(), [getStats, progress]);
  const deckProgressMap = useMemo(() => {
    const map: Record<string, ReturnType<typeof getDeckProgress>> = {};
    for (const d of decks) map[d.id] = getDeckProgress(d.id, d.cards);
    return map;
  }, [decks, getDeckProgress, progress]);

  const dueDecks = useMemo(
    () =>
      decks
        .map((d) => ({ deck: d, due: mounted ? getDueCards(d.id, d.cards).length : 0 }))
        .filter((x) => x.due > 0)
        .sort((a, b) => b.due - a.due)
        .slice(0, 6),
    [decks, getDueCards, mounted]
  );

  const subjectTotals = useMemo(() => {
    const totals: Record<string, { studied: number; total: number }> = {};
    for (const d of decks) {
      const key = d.subject;
      if (!totals[key]) totals[key] = { studied: 0, total: 0 };
      const p = deckProgressMap[d.id];
      totals[key].total += d.cards.length;
      totals[key].studied += p.mastered + p.learning;
    }
    return Object.entries(totals).sort((a, b) => b[1].total - a[1].total).slice(0, 8);
  }, [decks, deckProgressMap]);

  const recentSessions = useMemo(
    () => [...(stats.sessions ?? [])].reverse().slice(0, 8),
    [stats.sessions]
  );

  const deckById = useMemo(() => new Map(decks.map((d): [string, FlashcardDeck] => [d.id, d])), [decks]);

  const statCards = [
    { label: "Total Decks", value: mounted ? decks.length : 0, suffix: "" },
    { label: "Cards Mastered", value: mounted ? stats.mastered : 0, suffix: "" },
    { label: "Study Streak", value: mounted ? stats.streak.current : 0, suffix: "day(s)" },
    {
      label: "Hours Studied",
      value: mounted ? (stats.totalMinutes / 60).toFixed(1) : "0.0",
      suffix: "h",
    },
  ];

  return (
    <main style={{ background: "#fafafa", minHeight: "70vh", padding: "48px 20px 80px" }}>
      <div style={{ maxWidth: 1060, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#d9911e", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 8 }}>
              Learning Dashboard
            </div>
            <h1 style={{ fontFamily: '"Season Mix", Georgia, serif', fontSize: "2.4rem", color: "#231c26", margin: 0, lineHeight: 1.1 }}>
              Your Progress
            </h1>
          </div>
          <a
            href="/flashcards"
            style={{
              border: "1px solid #e4e1dd", background: "transparent", color: "#231c26",
              borderRadius: 999, padding: "12px 22px", textDecoration: "none", fontWeight: 600, fontSize: "0.85rem",
            }}
          >
            ← Library
          </a>
        </div>

        {/* Stat cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16, marginBottom: 32 }}>
          {statCards.map((s) => (
            <div key={s.label} style={{ border: "1px solid #e4e1dd", borderRadius: 16, background: "#fff", padding: 24 }}>
              <div style={{ fontSize: "0.78rem", color: "#8c8591", fontWeight: 600, marginBottom: 10 }}>{s.label}</div>
              <div style={{ fontFamily: '"Season Mix", Georgia, serif', fontSize: "2.1rem", color: "#231c26", lineHeight: 1 }}>
                {s.value}
                {s.suffix ? <span style={{ fontSize: "1rem", color: "#8c8591", marginLeft: 4 }}>{s.suffix}</span> : null}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
          {/* Subject-wise progress */}
          <section style={{ border: "1px solid #e4e1dd", borderRadius: 16, background: "#fff", padding: 24 }}>
            <h2 style={{ fontFamily: '"Season Mix", Georgia, serif', fontSize: "1.3rem", color: "#231c26", margin: "0 0 18px" }}>
              Subject-wise Progress
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {subjectTotals.length === 0 && (
                <p style={{ color: "#8c8591", fontSize: "0.85rem" }}>No decks yet.</p>
              )}
              {subjectTotals.map(([subject, t]) => {
                const pct = t.total === 0 ? 0 : Math.round((t.studied / t.total) * 100);
                return (
                  <div key={subject}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.82rem", marginBottom: 6 }}>
                      <span style={{ color: "#231c26", fontWeight: 600 }}>{subject}</span>
                      <span style={{ color: "#8c8591" }}>
                        {t.studied}/{t.total} cards
                      </span>
                    </div>
                    <div style={{ height: 8, borderRadius: 999, background: "#f4f3f1", overflow: "hidden" }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: pct >= 80 ? "#3e7c3a" : "#d9911e", transition: "width 0.4s" }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Needs review */}
          <section style={{ border: "1px solid #e4e1dd", borderRadius: 16, background: "#fff", padding: 24 }}>
            <h2 style={{ fontFamily: '"Season Mix", Georgia, serif', fontSize: "1.3rem", color: "#231c26", margin: "0 0 18px" }}>
              Needs Review
            </h2>
            {dueDecks.length === 0 ? (
              <p style={{ color: "#8c8591", fontSize: "0.85rem" }}>
                Nothing is due right now. Study any deck to keep your streak going.
              </p>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {dueDecks.map(({ deck, due }) => (
                  <a
                    key={deck.id}
                    href={`/flashcards/${deck.id}/study`}
                    style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      border: "1px solid #e4e1dd", borderRadius: 12, padding: "12px 16px",
                      textDecoration: "none", color: "inherit",
                    }}
                  >
                    <div>
                      <div style={{ color: "#231c26", fontWeight: 600, fontSize: "0.88rem" }}>{deck.title}</div>
                      <div style={{ color: "#8c8591", fontSize: "0.75rem" }}>{deck.subject}</div>
                    </div>
                    <span style={{ background: "#fdf1d8", color: "#d9911e", borderRadius: 999, padding: "4px 12px", fontSize: "0.75rem", fontWeight: 700 }}>
                      {due} due
                    </span>
                  </a>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Recent sessions */}
        <section style={{ border: "1px solid #e4e1dd", borderRadius: 16, background: "#fff", padding: 24, marginTop: 20 }}>
          <h2 style={{ fontFamily: '"Season Mix", Georgia, serif', fontSize: "1.3rem", color: "#231c26", margin: "0 0 18px" }}>
            Recent Sessions
          </h2>
          {recentSessions.length === 0 ? (
            <p style={{ color: "#8c8591", fontSize: "0.85rem" }}>
              No sessions yet — your study history will appear here.
            </p>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {recentSessions.map((s) => {
                const deck = deckById.get(s.deckId);
                const durationMin = s.endedAt
                  ? Math.max(1, Math.round((new Date(s.endedAt).getTime() - new Date(s.startedAt).getTime()) / 60000))
                  : null;
                return (
                  <div
                    key={s.id}
                    style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap",
                      border: "1px solid #e4e1dd", borderRadius: 12, padding: "12px 16px",
                    }}
                  >
                    <div>
                      <div style={{ color: "#231c26", fontWeight: 600, fontSize: "0.88rem" }}>
                        {deck ? deck.title : "Deck"}
                      </div>
                      <div style={{ color: "#8c8591", fontSize: "0.75rem" }}>
                        {new Date(s.startedAt).toLocaleString()}
                        {durationMin ? ` · ${durationMin} min` : ""}
                      </div>
                    </div>
                    <div style={{ display: "flex", gap: 8, fontSize: "0.75rem" }}>
                      <span style={{ background: "#f4f3f1", color: "#5d5562", borderRadius: 999, padding: "4px 12px" }}>
                        {s.cardsStudied} cards
                      </span>
                      <span style={{ background: "#e8f2e6", color: "#3e7c3a", borderRadius: 999, padding: "4px 12px" }}>
                        ✓ {s.correct}
                      </span>
                      <span style={{ background: "#fde8e4", color: "#c0392b", borderRadius: 999, padding: "4px 12px" }}>
                        ✗ {s.incorrect}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
