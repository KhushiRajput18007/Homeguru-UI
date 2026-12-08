"use client";

import React, { useState } from "react";

type Tab = {
  id: string;
  name: string;
  desc: string;
  img: string;
  imgAlt: string;
  paint: string;
  icon: React.ReactNode;
};

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

const TABS: Tab[] = [
  {
    id: "live",
    name: "Live Classes",
    desc: "Private 1-on-1 sessions with HD video, a shared whiteboard and screen sharing. No batch, no noise — just you and your tutor.",
    img: "/videocall-new.png",
    imgAlt: "A live 1-on-1 video class",
    paint: "/bg-paint-amber.webp",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke} width="16" height="16" aria-hidden="true">
        <rect x="3" y="5" width="13" height="14" rx="2" />
        <path d="m16 10 5-3v10l-5-3z" />
      </svg>
    ),
  },
  {
    id: "ai",
    name: "Guru AI",
    desc: "AI built for education. Predicts exam patterns, generates adaptive micro-quizzes and resolves doubts right inside the session.",
    img: "/guruaislide.png",
    imgAlt: "Guru AI resolving a doubt inside a session",
    paint: "/bg-paint-blue.webp",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke} width="16" height="16" aria-hidden="true">
        <path d="m5 19 10-10" />
        <path d="m7 5 .7 2.3L10 8l-2.3.7L7 11l-.7-2.3L4 8l2.3-.7z" />
        <path d="m17 3 .5 1.5L19 5l-1.5.5L17 7l-.5-1.5L15 5l1.5-.5z" />
        <path d="m19 13 .5 1.5L21 15l-1.5.5L19 17l-.5-1.5L17 15l1.5-.5z" />
      </svg>
    ),
  },
  {
    id: "practice",
    name: "Practice",
    desc: "Previous-year papers, adaptive question banks and exam-aligned drills for JEE, NEET, boards and more — set between sessions.",
    img: "/vc.png",
    imgAlt: "Adaptive practice dashboard",
    paint: "/bg-paint-green.webp",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke} width="16" height="16" aria-hidden="true">
        <path d="M4 19.5V6a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2Z" />
        <path d="M6 18h12v3H6a2 2 0 0 1 0-3Z" />
      </svg>
    ),
  },
  {
    id: "timetable",
    name: "Timetable",
    desc: "A weekly plan that fits around school, coaching and life — and reshuffles itself when something moves.",
    img: "/findtutor.png",
    imgAlt: "Smart weekly study timetable",
    paint: "/bg-paint-peach.webp",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke} width="16" height="16" aria-hidden="true">
        <rect x="3" y="4.5" width="18" height="17" rx="2" />
        <path d="M16 2v5M8 2v5M3 9h18" />
      </svg>
    ),
  },
  {
    id: "focus",
    name: "Focus",
    desc: "Deep-work sessions with ambient sound and gentle insights, so revision time turns into actual recall.",
    img: "/bookdemo.png",
    imgAlt: "Focus timer with ambient background",
    paint: "/bg-paint-lilac.webp",
    icon: (
      <svg viewBox="0 0 24 24" {...stroke} width="16" height="16" aria-hidden="true">
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2.5M9 2h6" />
      </svg>
    ),
  },
];

export default function RoofSection() {
  const [active, setActive] = useState(TABS[0].id);
  const tab = TABS.find((t) => t.id === active) ?? TABS[0];

  return (
    <section id="product" className="pl pl-section">
      <div className="pl-container">
        {/* Heading + subtext, 7+5 grid */}
        <div className="grid md:grid-cols-12 gap-6 md:gap-10 items-end" style={{ marginBottom: "clamp(36px, 5vw, 56px)" }}>
          <div className="md:col-span-7">
            <p className="pl-kicker" style={{ margin: 0, marginBottom: 16 }}>
              The product
            </p>
            <h2
              className="pl-display"
              style={{ margin: 0, fontSize: "clamp(1.85rem, 3.4vw, 2.85rem)" }}
            >
              Everything your learning needs, under one roof.
            </h2>
          </div>
          <div className="md:col-span-5">
            <p className="pl-body" style={{ margin: 0, fontSize: "1.0625rem" }}>
              Each area is a complete tool. Together they share the same tutor,
              the same plan and the same progress record.
            </p>
          </div>
        </div>

        {/* mist rounded container with tab strip + canvas panel */}
        <div
          style={{
            background: "var(--pl-mist)",
            borderRadius: 24,
            padding: "clamp(16px, 2.4vw, 24px)",
          }}
        >
          {/* Tab strip */}
          <div
            role="tablist"
            aria-label="Product areas"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 8,
              justifyContent: "center",
              marginBottom: "clamp(16px, 2.4vw, 24px)",
            }}
          >
            {TABS.map((t) => {
              const isActive = t.id === active;
              return (
                <button
                  key={t.id}
                  role="tab"
                  aria-selected={isActive}
                  aria-controls={`pl-panel-${t.id}`}
                  id={`pl-tab-${t.id}`}
                  type="button"
                  onClick={() => setActive(t.id)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    border: "1px solid var(--pl-line)",
                    borderRadius: 999,
                    padding: "11px 20px",
                    fontFamily: "inherit",
                    fontSize: "0.875rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "background 0.25s, color 0.25s, border-color 0.25s, box-shadow 0.25s",
                    background: isActive ? "var(--pl-ink)" : "var(--pl-paper)",
                    color: isActive ? "#fff" : "var(--pl-ink-soft)",
                    borderColor: isActive ? "var(--pl-ink)" : "var(--pl-line)",
                    boxShadow: isActive ? "0 10px 28px rgba(35,28,38,0.18)" : "none",
                  }}
                >
                  {t.icon}
                  <span>{t.name}</span>
                </button>
              );
            })}
          </div>

          {/* Active panel: canvas with paint bg + inner screenshot frame */}
          <div
            key={tab.id}
            role="tabpanel"
            id={`pl-panel-${tab.id}`}
            aria-labelledby={`pl-tab-${tab.id}`}
            style={{
              position: "relative",
              borderRadius: 18,
              padding: "clamp(12px, 2vw, 20px)",
              backgroundImage: `url(${tab.paint})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              border: "1px solid rgba(255,255,255,0.7)",
              boxShadow: "0 20px 56px rgba(35,28,38,0.14)",
              animation: "pl-panel-in 0.45s var(--pl-ease, ease) both",
            }}
          >
            {/* inner glass frame with screenshot */}
            <div
              style={{
                borderRadius: 14,
                overflow: "hidden",
                background: "rgba(255,255,255,0.55)",
                padding: 7,
                border: "1px solid rgba(255,255,255,0.7)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
                backdropFilter: "blur(4px)",
                WebkitBackdropFilter: "blur(4px)",
                maxWidth: 880,
                margin: "0 auto",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={tab.img}
                alt={tab.imgAlt}
                loading="lazy"
                style={{ display: "block", width: "100%", height: "auto", borderRadius: 9 }}
              />
            </div>
          </div>

          {/* panel caption */}
          <p
            className="pl-body"
            style={{
              margin: "clamp(18px, 2.4vw, 24px) auto 4px",
              maxWidth: 620,
              textAlign: "center",
              fontSize: "0.9375rem",
            }}
          >
            {tab.desc}
          </p>
        </div>
      </div>

      <style>{`
        @keyframes pl-panel-in {
          from { opacity: 0; transform: translateY(10px) scale(0.99); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </section>
  );
}
