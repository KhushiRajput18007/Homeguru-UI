"use client";

import React, { useState } from "react";

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const CARDS = [
  {
    label: "1-on-1 Classes",
    status: "Live now",
    icon: (<svg viewBox="0 0 24 24" {...stroke} width="16" height="16" aria-hidden="true"><rect x="3" y="5" width="13" height="14" rx="2"/><path d="m16 10 5-3v10l-5-3z"/></svg>),
  },
  {
    label: "Guru AI",
    status: "Doubt solved",
    icon: (<svg viewBox="0 0 24 24" {...stroke} width="16" height="16" aria-hidden="true"><path d="m5 19 10-10"/><path d="m7 5 .7 2.3L10 8l-2.3.7L7 11l-.7-2.3L4 8l2.3-.7z"/><path d="m17 3 .5 1.5L19 5l-1.5.5L17 7l-.5-1.5L15 5l1.5-.5z"/></svg>),
  },
  {
    label: "Smart Timetable",
    status: "3 sessions today",
    icon: (<svg viewBox="0 0 24 24" {...stroke} width="16" height="16" aria-hidden="true"><rect x="3" y="4.5" width="18" height="17" rx="2"/><path d="M16 2v5M8 2v5M3 9h18"/></svg>),
  },
  {
    label: "PYQs",
    status: "48 questions done",
    icon: (<svg viewBox="0 0 24 24" {...stroke} width="16" height="16" aria-hidden="true"><path d="M4 19.5V6a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2Z"/><path d="M6 18h12v3H6a2 2 0 0 1 0-3Z"/></svg>),
  },
  {
    label: "Focus Timer",
    status: "25 min",
    icon: (<svg viewBox="0 0 24 24" {...stroke} width="16" height="16" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9 2h6"/></svg>),
  },
  {
    label: "Rewards",
    status: "1,280 coins",
    icon: (<svg viewBox="0 0 24 24" {...stroke} width="16" height="16" aria-hidden="true"><circle cx="12" cy="9" r="5.5"/><path d="M8.5 13.8 7 21l5-2.6L17 21l-1.5-7.2"/></svg>),
  },
];

/*
  Layout mirrors Plenora's reference image exactly:
  - 3 rows, 2 columns
  - Left column cards: ~5% from left, slight negative rotation
  - Right column cards: ~40% from left (overlapping center), slight positive rotation
  - statusPos "above": status text floats above the card (right column)
  - statusPos "below": status text floats below the card (left column)
  - Card width: 58% of canvas — wide horizontal bars
*/
const LAYOUT = [
  { left: "4%",  top: "11%", rot: -3, statusPos: "below" as const },
  { left: "38%", top: "19%", rot:  2, statusPos: "above" as const },
  { left: "3%",  top: "40%", rot: -2, statusPos: "below" as const },
  { left: "39%", top: "47%", rot:  3, statusPos: "above" as const },
  { left: "4%",  top: "68%", rot: -2, statusPos: "below" as const },
  { left: "38%", top: "75%", rot:  2, statusPos: "above" as const },
];

export default function StorySection() {
  const [mode, setMode] = useState<"before" | "after">("before");
  const isAfter = mode === "after";

  return (
    <section
      id="story"
      className="pl pl-section"
      style={{ borderTop: "1px solid var(--pl-line)" }}
    >
      <div className="pl-container">
        <div className="grid md:grid-cols-12 gap-10 md:gap-14 items-center">

          {/* ── Left: story text ── */}
          <div className="md:col-span-6 flex flex-col gap-5">
            <p className="pl-kicker" style={{ margin: 0 }}>Why HomeGuru exists</p>
            <h2 className="pl-display" style={{ margin: 0, fontSize: "clamp(1.75rem, 3.4vw, 2.85rem)" }}>
              We built HomeGuru because every learner deserves a tutor who actually knows them.
            </h2>
            <p className="pl-body" style={{ margin: 0, fontSize: "1.0625rem" }}>
              Most learning today still happens in batches of forty, on a fixed syllabus, at a
              fixed pace. The student who is ahead waits. The student who is behind hides. Nobody
              gets a tutor who knows what they struggled with last week — because no one is keeping
              track.
            </p>
            <p className="pl-body" style={{ margin: 0, fontSize: "1.0625rem" }}>
              HomeGuru pairs every learner with one verified tutor and one shared record: what was
              taught, what was practised, what comes next. The tools around the session —
              practice, timetable, focus, rewards — all read from that same record, so learning
              compounds instead of restarting every week.
            </p>
            <p className="pl-body-faint" style={{ margin: "8px 0 0", fontStyle: "italic", fontFamily: '"Season Mix", Georgia, serif', fontSize: "1.05rem" }}>
              Built with love, for learners across India.
            </p>
          </div>

          {/* ── Right: paint canvas (hidden on mobile, replaced by card list) ── */}
          <div className="md:col-span-6">
            {/* Mobile fallback — simple feature list */}
            <div className="story-mobile-list" style={{ display: "none" }}>
              {CARDS.map((card) => (
                <div key={card.label} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid var(--pl-line)" }}>
                  <span style={{ width: 36, height: 36, borderRadius: 10, background: "#f4f3f1", color: "var(--pl-ink-soft)", display: "grid", placeItems: "center", flexShrink: 0 }}>
                    {card.icon}
                  </span>
                  <span style={{ flex: 1, fontSize: "0.9375rem", fontWeight: 600, color: "var(--pl-ink)", fontFamily: "Matter, sans-serif" }}>{card.label}</span>
                  <span style={{ fontSize: "0.75rem", color: "var(--pl-honey-deep)", fontFamily: "Matter, sans-serif", fontWeight: 500 }}>{card.status}</span>
                </div>
              ))}
            </div>

            {/* Desktop canvas */}
            <div className="story-desktop-canvas">
            <div
              style={{
                position: "relative",
                borderRadius: 22,
                aspectRatio: "1 / 1.05",
                backgroundImage: "url(/paint-rose.webp)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                border: "1px solid rgba(255,255,255,0.5)",
                boxShadow: "0 24px 64px rgba(35,28,38,0.14)",
                overflow: "hidden",
              }}
            >
              {/* ── Toggle ── */}
              <div
                style={{
                  position: "absolute",
                  top: 18,
                  left: "50%",
                  transform: "translateX(-50%)",
                  display: "flex",
                  gap: 4,
                  padding: 4,
                  borderRadius: 999,
                  background: "rgba(255,255,255,0.78)",
                  backdropFilter: "blur(10px)",
                  WebkitBackdropFilter: "blur(10px)",
                  border: "1px solid rgba(255,255,255,0.9)",
                  boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
                  zIndex: 20,
                  whiteSpace: "nowrap",
                }}
              >
                {(["before", "after"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    aria-pressed={mode === m}
                    style={{
                      border: "none",
                      cursor: "pointer",
                      borderRadius: 999,
                      padding: "8px 24px",
                      fontFamily: "Matter, sans-serif",
                      fontSize: "0.875rem",
                      fontWeight: 600,
                      transition: "background 0.3s, color 0.3s, box-shadow 0.3s",
                      background: mode === m ? "var(--pl-ink)" : "transparent",
                      color:      mode === m ? "#fff" : "var(--pl-ink-soft)",
                      boxShadow:  mode === m ? "0 2px 8px rgba(0,0,0,0.18)" : "none",
                    }}
                  >
                    {m === "before" ? "Before" : "With HomeGuru"}
                  </button>
                ))}
              </div>

              {/* ══════════════════════
                  BEFORE — scattered
              ══════════════════════ */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: isAfter ? "none" : "auto",
                  transition: "opacity 0.35s ease",
                  opacity: isAfter ? 0 : 1,
                  zIndex: 5,
                }}
              >
                {CARDS.map((card, i) => {
                  const L = LAYOUT[i];
                  return (
                    <div
                      key={card.label}
                      style={{
                        position: "absolute",
                        left: L.left,
                        top:  L.top,
                        /* 58% wide — same as reference image proportions */
                        width: "58%",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      {/* Status above */}
                      {L.statusPos === "above" && (
                        <p style={{
                          margin: "0 0 4px",
                          textAlign: "right",
                          fontSize: "0.72rem",
                          fontWeight: 500,
                          color: "rgba(35,28,38,0.45)",
                          fontFamily: "Matter, sans-serif",
                          letterSpacing: "0.01em",
                          paddingRight: 2,
                        }}>
                          {card.status}
                        </p>
                      )}

                      {/* Card bar */}
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        borderRadius: 11,
                        padding: "10px 16px",
                        background: "rgba(255,255,255,0.94)",
                        border: "1px solid rgba(255,255,255,1)",
                        boxShadow: "0 6px 20px rgba(35,28,38,0.08), 0 1px 4px rgba(35,28,38,0.04)",
                        transform: `rotate(${L.rot}deg)`,
                        transformOrigin: "center center",
                      }}>
                        <span style={{
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: 30, height: 30,
                          borderRadius: 8,
                          background: "#f4f3f1",
                          color: "#5d5562",
                          flexShrink: 0,
                        }}>
                          {card.icon}
                        </span>
                        <span style={{
                          fontSize: "0.9375rem",
                          fontWeight: 600,
                          color: "var(--pl-ink)",
                          fontFamily: "Matter, sans-serif",
                          whiteSpace: "nowrap",
                        }}>
                          {card.label}
                        </span>
                      </div>

                      {/* Status below */}
                      {L.statusPos === "below" && (
                        <p style={{
                          margin: "4px 0 0",
                          textAlign: "right",
                          fontSize: "0.72rem",
                          fontWeight: 500,
                          color: "rgba(35,28,38,0.45)",
                          fontFamily: "Matter, sans-serif",
                          letterSpacing: "0.01em",
                          paddingRight: 2,
                        }}>
                          {card.status}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* ══════════════════════
                  AFTER — white panel
              ══════════════════════ */}
              <div
                style={{
                  position: "absolute",
                  inset: "10%",
                  borderRadius: 18,
                  background: "rgba(255,255,255,0.90)",
                  backdropFilter: "blur(14px)",
                  WebkitBackdropFilter: "blur(14px)",
                  border: "1px solid rgba(255,255,255,0.95)",
                  boxShadow: "0 24px 56px rgba(35,28,38,0.16)",
                  zIndex: 10,
                  display: "flex",
                  flexDirection: "column",
                  overflow: "hidden",
                  transition: "opacity 0.4s ease, transform 0.5s cubic-bezier(0.2,0.64,0.21,1)",
                  opacity:   isAfter ? 1 : 0,
                  transform: isAfter ? "scale(1) translateY(0)" : "scale(0.94) translateY(14px)",
                  pointerEvents: isAfter ? "auto" : "none",
                }}
              >
                {/* Panel header */}
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "13px 16px 11px",
                  borderBottom: "1px solid #e4e1dd",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                    <svg viewBox="0 0 24 28" width="14" height="16" aria-hidden="true">
                      <path d="M12 1 22 10 17 14 12 9 7 14 2 10Z" fill="#ffc565"/>
                      <path d="M2 17 7 13 12 18 17 13 22 17 12 26Z" fill="#d9911e"/>
                      <path d="M2 17 7 13 12 18 8 21Z" fill="#fde68a"/>
                    </svg>
                    <span style={{ fontSize: "0.8125rem", fontWeight: 700, color: "var(--pl-ink)", fontFamily: "Matter, sans-serif" }}>
                      Your workspace
                    </span>
                  </div>
                  <span style={{ fontSize: "0.72rem", color: "var(--pl-ink-faint)", fontFamily: "Matter, sans-serif" }}>
                    All in one place
                  </span>
                </div>

                {/* Rows */}
                <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 5, padding: "8px 12px", overflowY: "auto" }}>
                  {CARDS.map((card, i) => (
                    <div
                      key={card.label}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 9,
                        padding: "8px 11px",
                        borderRadius: 9,
                        border: "1px solid #e4e1dd",
                        background: "rgba(255,255,255,0.7)",
                        transition: `opacity 0.3s ease ${isAfter ? i * 0.055 : 0}s, transform 0.4s cubic-bezier(0.2,0.64,0.21,1) ${isAfter ? i * 0.055 : 0}s`,
                        opacity:   isAfter ? 1 : 0,
                        transform: isAfter ? "translateX(0)" : "translateX(-8px)",
                      }}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 28, height: 28, borderRadius: 7, background: "#f4f3f1", color: "var(--pl-ink-soft)", flexShrink: 0 }}>
                        {card.icon}
                      </span>
                      <span style={{ flex: 1, fontSize: "0.8125rem", fontWeight: 600, color: "var(--pl-ink)", fontFamily: "Matter, sans-serif" }}>
                        {card.label}
                      </span>
                      <span style={{ fontSize: "0.72rem", color: "var(--pl-ink-faint)", fontFamily: "Matter, sans-serif", whiteSpace: "nowrap" }}>
                        {card.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>{/* end desktop canvas inner div */}
            </div>{/* end story-desktop-canvas */}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .story-desktop-canvas { display: none !important; }
          .story-mobile-list    { display: block !important; }
        }
      `}</style>
    </section>
  );
}
