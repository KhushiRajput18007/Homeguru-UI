"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

type Tab = {
  id: string;
  name: string;
  desc: string;
  img: string;
  imgAlt: string;
  ctaLabel: string;
};

const TABS: Tab[] = [
  {
    id: "live",
    name: "Live Classes",
    desc: "Private 1-on-1 sessions with HD video, a shared whiteboard, and screen sharing. No batch, no noise — just you and your tutor.",
    img: "/roof-live.png",
    imgAlt:
      "HomeGuru live 1-on-1 classroom with shared whiteboard and classroom tools",
    ctaLabel: "Explore Live Classes",
  },
  {
    id: "ai",
    name: "Guru AI",
    desc: "AI built for education. Predicts exam patterns, generates adaptive micro-quizzes, and resolves doubts right inside the session.",
    img: "/guruaislide.png",
    imgAlt: "Guru AI resolving a doubt inside a session",
    ctaLabel: "Explore Guru AI",
  },
  {
    id: "practice",
    name: "Practice",
    desc: "Interactive Desmos graphing, previous-year papers, and exam-aligned drills for JEE, NEET, and boards — set between sessions.",
    img: "/roof-practice.jpg",
    imgAlt: "Interactive graphing and practice tools inside the classroom",
    ctaLabel: "Explore Practice",
  },
  {
    id: "timetable",
    name: "Timetable",
    desc: "A weekly study plan that fits around school, coaching, and life — and reshuffles itself cleanly when something moves.",
    img: "/roof-timetable.png",
    imgAlt: "HomeGuru weekly study timetable",
    ctaLabel: "Explore Timetable",
  },
  {
    id: "focus",
    name: "Focus",
    desc: "Deep-work sessions with ambient sound and gentle insights, so revision time turns into actual recall.",
    img: "/bookdemo.png",
    imgAlt: "Focus timer with ambient background",
    ctaLabel: "Explore Focus",
  },
];

export default function RoofSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const manualLockUntil = useRef<number>(0);

  const tab = TABS[activeIdx] ?? TABS[0];

  /* Scroll-driven step switching (works now that html/body use overflow-x: clip) */
  useEffect(() => {
    let rafId = 0;
    const updateFromScroll = () => {
      rafId = 0;
      if (performance.now() < manualLockUntil.current) return;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 120) return;

      const progress = Math.max(0, Math.min(0.9999, -rect.top / scrollable));
      const nextIdx = Math.min(
        TABS.length - 1,
        Math.floor(progress * TABS.length)
      );
      setActiveIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateFromScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateFromScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const handleSelect = (idx: number) => {
    manualLockUntil.current = performance.now() + 700;
    setActiveIdx(idx);

    const el = sectionRef.current;
    if (!el) return;
    const scrollable = el.offsetHeight - window.innerHeight;
    if (scrollable > 120 && window.innerWidth >= 900) {
      const targetTop =
        window.scrollY +
        el.getBoundingClientRect().top +
        ((idx + 0.35) / TABS.length) * scrollable;
      window.scrollTo({ top: targetTop, behavior: "smooth" });
    }
  };

  return (
    <section
      id="product"
      ref={sectionRef}
      className="pl roof-scroll-section"
      style={{
        background: "#ffffff",
      }}
    >
      <div className="roof-sticky-wrap">
        <div className="roof-inner">
          {/* Top hairline + tiny uppercase kicker (+ mobile 3-dots switcher) */}
          <div
            className="roof-kicker-bar"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 12,
              position: "relative",
            }}
          >
            <span
              style={{
                fontSize: "0.7rem",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                color: "#9ca3af",
              }}
            >
              The product · Everything under one roof
            </span>

            {/* Mobile-only 3-dots menu button */}
            <div className="roof-mobile-menu-wrap">
              <button
                type="button"
                aria-label="Switch product feature"
                aria-expanded={mobileMenuOpen}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: 34,
                  height: 34,
                  borderRadius: 8,
                  border: "1px solid #e4e4e7",
                  background: "#ffffff",
                  color: "#111111",
                  cursor: "pointer",
                }}
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                  <circle cx="3" cy="8" r="1.4" />
                  <circle cx="8" cy="8" r="1.4" />
                  <circle cx="13" cy="8" r="1.4" />
                </svg>
              </button>

              {mobileMenuOpen && (
                <div
                  role="menu"
                  aria-label="Product areas"
                  style={{
                    position: "absolute",
                    top: "calc(100% + 6px)",
                    right: 0,
                    zIndex: 40,
                    minWidth: 190,
                    background: "#ffffff",
                    border: "1px solid #e4e4e7",
                    borderRadius: 10,
                    boxShadow: "0 16px 36px rgba(17, 17, 17, 0.12)",
                    padding: 6,
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                  }}
                >
                  {TABS.map((t, idx) => {
                    const isActive = idx === activeIdx;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          handleSelect(idx);
                          setMobileMenuOpen(false);
                        }}
                        style={{
                          textAlign: "left",
                          padding: "10px 12px",
                          borderRadius: 7,
                          border: "none",
                          background: isActive ? "#f4f4f5" : "transparent",
                          color: isActive ? "#111111" : "#52525b",
                          fontWeight: isActive ? 600 : 500,
                          fontSize: "0.875rem",
                          cursor: "pointer",
                        }}
                      >
                        {t.name}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* 2-Column Showcase */}
          <div className="roof-usecases-grid">
            {/* Column 1: Desktop stacked titles + Mobile single active title + description */}
            <div className="roof-left-col">
              {/* Desktop stacked tablist */}
              <div
                className="roof-desktop-tabs"
                role="tablist"
                aria-label="Product areas"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 0,
                }}
              >
                {TABS.map((t, idx) => {
                  const isActive = idx === activeIdx;
                  const isHovered = idx === hoveredIdx;
                  return (
                    <button
                      key={t.id}
                      role="tab"
                      aria-selected={isActive}
                      aria-controls={`pl-panel-${t.id}`}
                      id={`pl-tab-${t.id}`}
                      type="button"
                      onClick={() => handleSelect(idx)}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onMouseLeave={() => setHoveredIdx(null)}
                      style={{
                        background: "none",
                        border: "none",
                        padding: "1px 0",
                        margin: 0,
                        textAlign: "left",
                        cursor: "pointer",
                        fontSize: "clamp(1.65rem, 4.1vw, 3.6rem)",
                        fontWeight: 500,
                        letterSpacing: "-0.04em",
                        lineHeight: 1.07,
                        color: isActive
                          ? "#111111"
                          : isHovered
                            ? "#71717a"
                            : "#d4d4d8",
                        transition: "color 0.28s ease",
                      }}
                    >
                      {t.name}
                    </button>
                  );
                })}
              </div>

              {/* Mobile-only active title */}
              <h3
                className="roof-mobile-active-title"
                style={{
                  margin: 0,
                  fontSize: "1.85rem",
                  fontWeight: 500,
                  letterSpacing: "-0.035em",
                  lineHeight: 1.1,
                  color: "#111111",
                }}
              >
                {tab.name}
              </h3>

              {/* Bottom-left description */}
              <p
                key={tab.id}
                style={{
                  margin: 0,
                  maxWidth: "32ch",
                  fontSize: "0.95rem",
                  lineHeight: 1.5,
                  color: "#3f3f46",
                  animation: "roofFadeIn 0.3s ease both",
                }}
              >
                {tab.desc}
              </p>
            </div>

            {/* Column 2: Uncropped vertical sliding image stack + Get started at bottom */}
            <div
              role="tabpanel"
              id={`pl-panel-${tab.id}`}
              aria-labelledby={`pl-tab-${tab.id}`}
              className="roof-center-col"
            >
              <div className="roof-media-box">
                <div
                  className="roof-media-track"
                  style={{
                    transform: `translateY(-${activeIdx * 100}%)`,
                    transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  {TABS.map((t, idx) => (
                    <div key={t.id} className="roof-media-slide">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={t.img}
                        alt={t.imgAlt}
                        loading={idx === 0 ? "eager" : "lazy"}
                        style={{
                          display: "block",
                          width: "100%",
                          height: "100%",
                          objectFit: "contain",
                          objectPosition: "center center",
                        }}
                      />
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  marginTop: 14,
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 16,
                  flexWrap: "wrap",
                }}
              >
                <Link
                  href="/student-signup"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: "#000000",
                    color: "#ffffff",
                    borderRadius: 0,
                    padding: "12px 26px",
                    fontSize: "0.825rem",
                    fontWeight: 500,
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                    transition: "background 0.2s ease",
                  }}
                >
                  Get started
                </Link>
                <Link
                  href="/student-signup"
                  style={{
                    display: "inline-block",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                    color: "#111111",
                    textDecoration: "none",
                  }}
                >
                  {tab.ctaLabel} →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .roof-scroll-section {
          position: relative;
          min-height: 320vh;
        }
        .roof-sticky-wrap {
          position: sticky;
          top: 64px;
          height: calc(100vh - 64px);
          display: flex;
          flex-direction: column;
          padding: 16px clamp(16px, 2.5vw, 32px) 24px;
        }
        .roof-inner {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          min-height: 0;
        }
        .roof-kicker-bar {
          border-top: 1px solid #e4e4e7;
          padding-top: 10px;
          margin-bottom: 14px;
          flex-shrink: 0;
        }
        .roof-usecases-grid {
          flex: 1;
          min-height: 0;
          display: grid;
          grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.35fr);
          gap: clamp(18px, 2.5vw, 36px);
          align-items: stretch;
        }
        .roof-left-col {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 0;
          padding-bottom: 24px;
        }
        .roof-center-col {
          display: flex;
          flex-direction: column;
          min-height: 0;
        }
        .roof-media-box {
          position: relative;
          flex: 1;
          min-height: 0;
          width: 100%;
          overflow: hidden;
          background: #f4f4f3;
          border: 1px solid #e4e4e7;
        }
        .roof-media-track {
          width: 100%;
          height: 100%;
        }
        .roof-media-slide {
          width: 100%;
          height: 100%;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 12px;
        }
        .roof-mobile-menu-wrap,
        .roof-mobile-active-title {
          display: none;
        }
        @keyframes roofFadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 899px) {
          .roof-mobile-menu-wrap {
            display: block;
          }
          .roof-desktop-tabs {
            display: none !important;
          }
          .roof-mobile-active-title {
            display: block;
          }
          .roof-scroll-section {
            min-height: auto;
          }
          .roof-sticky-wrap {
            position: relative;
            top: 0;
            height: auto;
            padding: 36px 20px;
          }
          .roof-usecases-grid {
            grid-template-columns: 1fr;
            gap: 18px;
          }
          .roof-left-col {
            gap: 10px;
            padding-bottom: 0;
          }
          .roof-media-box {
            flex: none;
            height: auto;
            aspect-ratio: 16 / 10;
          }
        }
      `}</style>
    </section>
  );
}
