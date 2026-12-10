"use client";

import React, { useState } from "react";
import Link from "next/link";

type FeaturePoint = {
  heading: string;
  text: string;
};

type Tab = {
  id: string;
  name: string;
  headline: string;
  features: FeaturePoint[];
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
    headline: "Teach and learn, without leaving the room.",
    features: [
      {
        heading: "Private 1-on-1 video rooms",
        text: "HD video and audio built for focused tutoring — no batch noise, no distractions.",
      },
      {
        heading: "Shared whiteboard & screen",
        text: "Sketch equations, annotate diagrams and solve problems side by side in real time.",
      },
      {
        heading: "Every session saved",
        text: "Class notes, recordings and next steps stay linked to your learning record.",
      },
    ],
    img: "/videocall-new.png",
    imgAlt: "A live 1-on-1 video class",
    paint: "/roof-bg-live.jpg",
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
    headline: "Instant doubt solving, right beside your tutor.",
    features: [
      {
        heading: "Exam pattern prediction",
        text: "Spots high-yield topics and question trends across CBSE, ICSE, JEE and NEET.",
      },
      {
        heading: "Adaptive micro-quizzes",
        text: "Generates targeted practice sets based on what you missed in your last session.",
      },
      {
        heading: "24/7 step-by-step help",
        text: "Resolve doubts between classes with guided hints instead of just final answers.",
      },
    ],
    img: "/guruaislide.png",
    imgAlt: "Guru AI resolving a doubt inside a session",
    paint: "/roof-bg-ai.jpg",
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
    headline: "Turn daily drills into exam-day confidence.",
    features: [
      {
        heading: "Previous-year question banks",
        text: "Curated PYQs and chapter-wise drills aligned with your board and target exam.",
      },
      {
        heading: "Assigned by your tutor",
        text: "Practice sets flow directly from what was covered in your 1-on-1 class.",
      },
      {
        heading: "Clear accuracy tracking",
        text: "See speed, weak topics and improvement trends after every completed set.",
      },
    ],
    img: "/vc.png",
    imgAlt: "Adaptive practice dashboard",
    paint: "/roof-bg-practice.jpg",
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
    headline: "A weekly plan that bends around real life.",
    features: [
      {
        heading: "Built around school & coaching",
        text: "Balances live tutoring, self-study and revision without overloading your week.",
      },
      {
        heading: "Smart rescheduling",
        text: "When an exam date or class moves, your study blocks adjust automatically.",
      },
      {
        heading: "Visible to parents & tutors",
        text: "Everyone stays aligned on upcoming sessions, tests and milestones.",
      },
    ],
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
    headline: "Quiet study blocks that build real recall.",
    features: [
      {
        heading: "Distraction-free timer",
        text: "Structured Pomodoro and deep-work sessions designed for calm concentration.",
      },
      {
        heading: "Ambient soundscapes",
        text: "Gentle background audio options to help learners settle into study mode.",
      },
      {
        heading: "Daily streak & insights",
        text: "Track focused hours alongside your classes so revision stays consistent.",
      },
    ],
    img: "/bookdemo.png",
    imgAlt: "Focus timer with ambient background",
    paint: "/roof-bg-focus.jpg",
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
        <div
          className="grid md:grid-cols-12 gap-6 md:gap-10 items-end"
          style={{ marginBottom: "clamp(32px, 4.5vw, 48px)" }}
        >
          <div className="md:col-span-7">
            <p className="pl-kicker" style={{ margin: 0, marginBottom: 14 }}>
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
            <p className="pl-body" style={{ margin: 0, fontSize: "1.025rem" }}>
              Each area is a complete tool. Together they share the same tutor,
              the same plan and the same progress record.
            </p>
          </div>
        </div>

        {/* Unified white card matching reference video */}
        <div
          style={{
            background: "var(--pl-paper)",
            border: "1px solid var(--pl-line)",
            borderRadius: 22,
            overflow: "hidden",
            boxShadow: "0 16px 48px rgba(35, 28, 38, 0.05)",
          }}
        >
          {/* Top 5-column tab bar */}
          <div
            role="tablist"
            aria-label="Product areas"
            className="roof-tablist"
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, minmax(0, 1fr))",
              borderBottom: "1px solid var(--pl-line)",
              background: "var(--pl-paper)",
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
                    justifyContent: "center",
                    gap: 8,
                    padding: "16px 12px",
                    border: "none",
                    borderBottom: isActive
                      ? "2px solid var(--pl-ink)"
                      : "2px solid transparent",
                    background: isActive ? "var(--pl-mist)" : "transparent",
                    color: isActive ? "var(--pl-ink)" : "var(--pl-ink-soft)",
                    fontFamily: "inherit",
                    fontSize: "0.875rem",
                    fontWeight: isActive ? 600 : 500,
                    cursor: "pointer",
                    transition:
                      "background 0.2s ease, color 0.2s ease, border-color 0.2s ease",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      color: isActive
                        ? "var(--pl-ink)"
                        : "var(--pl-ink-faint)",
                    }}
                  >
                    {t.icon}
                  </span>
                  <span>{t.name}</span>
                </button>
              );
            })}
          </div>

          {/* Two-column panel body: Left framed visual, Right editorial details + Get started */}
          <div
            key={tab.id}
            role="tabpanel"
            id={`pl-panel-${tab.id}`}
            aria-labelledby={`pl-tab-${tab.id}`}
            className="roof-panel-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)",
              gap: "clamp(24px, 3.5vw, 48px)",
              padding: "clamp(18px, 2.5vw, 28px)",
              alignItems: "center",
              animation: "pl-panel-in 0.4s var(--pl-ease, ease) both",
            }}
          >
            {/* Left: Paint background canvas + inner screenshot */}
            <div
              style={{
                borderRadius: 16,
                padding: "clamp(14px, 2vw, 22px)",
                backgroundImage: `url(${tab.paint})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                border: "1px solid var(--pl-line)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  borderRadius: 12,
                  overflow: "hidden",
                  background: "var(--pl-paper)",
                  border: "1px solid rgba(255,255,255,0.8)",
                  boxShadow: "0 12px 32px rgba(35,28,38,0.12)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tab.img}
                  alt={tab.imgAlt}
                  loading="lazy"
                  style={{
                    display: "block",
                    width: "100%",
                    height: "auto",
                    aspectRatio: "16 / 10",
                    objectFit: "cover",
                  }}
                />
              </div>
            </div>

            {/* Right: Headline, 3 feature blocks, Get started -> /student-signup */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
                paddingRight: "clamp(0px, 1vw, 12px)",
              }}
            >
              <h3
                style={{
                  margin: 0,
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontWeight: 400,
                  fontSize: "clamp(1.45rem, 2.4vw, 2rem)",
                  lineHeight: 1.15,
                  letterSpacing: "-0.025em",
                  color: "var(--pl-ink)",
                }}
              >
                {tab.headline}
              </h3>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                }}
              >
                {tab.features.map((f) => (
                  <div key={f.heading}>
                    <p
                      style={{
                        margin: "0 0 3px",
                        fontSize: "0.9375rem",
                        fontWeight: 600,
                        color: "var(--pl-ink)",
                        lineHeight: 1.35,
                      }}
                    >
                      {f.heading}
                    </p>
                    <p
                      style={{
                        margin: 0,
                        fontSize: "0.875rem",
                        lineHeight: 1.55,
                        color: "var(--pl-ink-soft)",
                      }}
                    >
                      {f.text}
                    </p>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 4 }}>
                <Link
                  href="/student-signup"
                  className="pl-btn"
                  style={{
                    width: "100%",
                    justifyContent: "center",
                    padding: "14px 24px",
                  }}
                >
                  Get started
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pl-panel-in {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 900px) {
          .roof-panel-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 720px) {
          .roof-tablist {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }
      `}</style>
    </section>
  );
}
