"use client";

import React, { useEffect, useRef, useState } from "react";

type ServiceItem = {
  id: string;
  leftWord: string;
  rightWord: string;
  desc: string;
  align: "right" | "left" | "center-right" | "center-left";
  tiltDeg: number;
  iconTiltDeg: number;
  icon: React.ReactNode;
};

const ITEMS: ServiceItem[] = [
  {
    id: "live-classes",
    leftWord: "LIVE",
    rightWord: "CLASSES",
    desc: "Private 1-on-1 HD video sessions with a shared whiteboard and zero batch noise.",
    align: "right",
    tiltDeg: -3,
    iconTiltDeg: 8,
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="2.5" y="5" width="13.5" height="14" rx="2.5" />
        <path d="m16 10 5.5-3.2v10.4L16 14z" />
      </svg>
    ),
  },
  {
    id: "guru-ai",
    leftWord: "GURU",
    rightWord: "AI",
    desc: "Instant doubt solving, exam pattern prediction, and adaptive micro-quizzes.",
    align: "left",
    tiltDeg: 2.5,
    iconTiltDeg: -7,
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="m5 19 10-10" />
        <path d="m7 5 .7 2.3L10 8l-2.3.7L7 11l-.7-2.3L4 8l2.3-.7z" />
        <path d="m17 3 .5 1.5L19 5l-1.5.5L17 7l-.5-1.5L15 5l1.5-.5z" />
        <path d="m19 13 .5 1.5L21 15l-1.5.5L19 17l-.5-1.5L17 15l1.5-.5z" />
      </svg>
    ),
  },
  {
    id: "practice-labs",
    leftWord: "PRACTICE",
    rightWord: "LABS",
    desc: "Previous-year papers, Desmos graphing, and exam-aligned drills between sessions.",
    align: "center-right",
    tiltDeg: -2.2,
    iconTiltDeg: 6,
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 19.5V6a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2Z" />
        <path d="M6 18h12v3H6a2 2 0 0 1 0-3Z" />
      </svg>
    ),
  },
  {
    id: "smart-timetable",
    leftWord: "SMART",
    rightWord: "TIMETABLE",
    desc: "A weekly study plan that fits around school and reshuffles when life moves.",
    align: "right",
    tiltDeg: 2.5,
    iconTiltDeg: -6,
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4.5" width="18" height="17" rx="2" />
        <path d="M16 2v5M8 2v5M3 9h18" />
      </svg>
    ),
  },
  {
    id: "deep-focus",
    leftWord: "DEEP",
    rightWord: "FOCUS",
    desc: "Distraction-free study blocks with ambient sound and recall insights.",
    align: "left",
    tiltDeg: -2.5,
    iconTiltDeg: 7,
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="13" r="8" />
        <path d="M12 9v4l2.5 2.5M9 2h6" />
      </svg>
    ),
  },
  {
    id: "verified-tutors",
    leftWord: "VERIFIED",
    rightWord: "TUTORS",
    desc: "10,000+ background-checked educators matched to your child's pace and goals.",
    align: "center-left",
    tiltDeg: 2,
    iconTiltDeg: -8,
    icon: (
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#111111" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
];

// Winding SVG path with playful loops matching the reference video (viewBox 0 0 1200 1750)
const RIBBON_PATH =
  "M 1180 40 " +
  "C 1030 60, 890 120, 880 210 " +
  "C 870 300, 960 360, 910 410 " +
  "C 860 455, 780 390, 825 320 " +
  "C 875 245, 740 240, 560 340 " +
  "C 390 435, 290 500, 315 585 " +
  "C 340 675, 425 735, 365 785 " +
  "C 305 835, 235 760, 295 690 " +
  "C 365 615, 560 660, 710 735 " +
  "C 860 810, 1020 845, 995 955 " +
  "C 970 1060, 760 1070, 540 1090 " +
  "C 310 1110, 165 1170, 210 1280 " +
  "C 255 1390, 345 1445, 285 1495 " +
  "C 225 1545, 160 1465, 225 1395 " +
  "C 310 1310, 540 1350, 760 1390 " +
  "C 960 1425, 1040 1510, 920 1595 " +
  "C 790 1685, 480 1690, 140 1715";

// Winding SVG path for mobile viewports (viewBox 0 0 390 1260)
const MOBILE_RIBBON_PATH =
  "M 340 20 " +
  "C 310 90, 210 110, 195 190 " +
  "C 180 265, 290 310, 250 375 " +
  "C 210 435, 95 400, 125 490 " +
  "C 155 575, 300 590, 275 685 " +
  "C 250 775, 90 770, 115 865 " +
  "C 140 955, 295 960, 260 1055 " +
  "C 225 1145, 110 1175, 65 1240";

export default function WhatWeProvideSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const activePathRef = useRef<SVGPathElement | null>(null);
  const mobilePathRef = useRef<SVGPathElement | null>(null);
  const [pathLen, setPathLen] = useState(0);
  const [mobilePathLen, setMobilePathLen] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (activePathRef.current) {
      setPathLen(activePathRef.current.getTotalLength());
    }
    if (mobilePathRef.current) {
      setMobilePathLen(mobilePathRef.current.getTotalLength());
    }
  }, []);

  useEffect(() => {
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Start drawing once the top enters ~75% viewport height, finish near bottom
      const start = vh * 0.72;
      const totalTravel = el.offsetHeight - vh * 0.35;
      const raw = (start - rect.top) / Math.max(1, totalTravel);
      const clamped = Math.max(0, Math.min(1, raw));
      setProgress(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    updateProgress();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  const dashOffset = pathLen > 0 ? pathLen * (1 - progress) : 0;
  const mobileDashOffset = mobilePathLen > 0 ? mobilePathLen * (1 - progress) : 0;

  return (
    <section
      ref={sectionRef}
      id="what-we-provide"
      className="pl wwp-section"
      style={{
        position: "relative",
        background: "#ffffff",
        borderTop: "1px solid var(--pl-line)",
        borderBottom: "1px solid var(--pl-line)",
        overflow: "hidden",
        paddingBlock: "clamp(64px, 8vw, 112px)",
      }}
    >
      {/* Top intro row: kicker on left, bold stacked headline in center */}
      <div
        className="pl-container"
        style={{ position: "relative", zIndex: 3, marginBottom: "clamp(48px, 7vw, 88px)" }}
      >
        <div className="wwp-header-grid">
          <p
            style={{
              margin: 0,
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#52525b",
            }}
          >
            What we provide
          </p>

          <h2
            style={{
              margin: 0,
              fontSize: "clamp(2.6rem, 6.2vw, 4.75rem)",
              fontWeight: 800,
              lineHeight: 0.94,
              letterSpacing: "-0.045em",
              textTransform: "uppercase",
              color: "#111111",
            }}
          >
            What we
            <br />
            provide
          </h2>
        </div>
      </div>

      {/* Desktop: Winding SVG Path + 6 Staggered Items */}
      <div className="wwp-stage">
        {/* Background SVG Strip: Light grey track + Black scroll-drawn strip */}
        <svg
          viewBox="0 0 1200 1750"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="wwp-svg"
        >
          {/* Base track (light grey before scrolling) */}
          <path
            d={RIBBON_PATH}
            fill="none"
            stroke="#e4e4e7"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Active scroll-drawn path (turns black as you scroll) */}
          <path
            ref={activePathRef}
            d={RIBBON_PATH}
            fill="none"
            stroke="#111111"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              strokeDasharray: pathLen || undefined,
              strokeDashoffset: pathLen ? dashOffset : undefined,
              transition: "stroke-dashoffset 0.06s linear",
            }}
          />
        </svg>

        {/* Mobile SVG Strip: Light grey track + Black scroll-drawn strip */}
        <svg
          viewBox="0 0 390 1260"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="wwp-svg wwp-svg-mobile"
        >
          <path
            d={MOBILE_RIBBON_PATH}
            fill="none"
            stroke="#e4e4e7"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
          />
          <path
            ref={mobilePathRef}
            d={MOBILE_RIBBON_PATH}
            fill="none"
            stroke="#111111"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            style={{
              strokeDasharray: mobilePathLen || undefined,
              strokeDashoffset: mobilePathLen ? mobileDashOffset : undefined,
              transition: "stroke-dashoffset 0.06s linear",
            }}
          />
        </svg>

        {/* Positioned offering blocks along the winding path */}
        <div className="pl-container wwp-items-layer">
          {ITEMS.map((item, idx) => {
            const threshold = (idx + 0.35) / (ITEMS.length + 0.6);
            const reached = progress >= threshold * 0.78;
            return (
              <div
                key={item.id}
                className={`wwp-item wwp-align-${item.align}`}
                style={{
                  opacity: reached ? 1 : 0.42,
                  transform: reached ? "translateY(0)" : "translateY(14px)",
                  transition: "opacity 0.5s ease, transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                <div className="wwp-title-row">
                  <span className="wwp-word">{item.leftWord}</span>
                  <span
                    className="wwp-icon-badge"
                    style={{ transform: `rotate(${item.iconTiltDeg}deg)` }}
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <span className="wwp-word">{item.rightWord}</span>
                </div>

                <div
                  className="wwp-callout"
                  style={{ transform: `rotate(${item.tiltDeg}deg)` }}
                >
                  {item.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        .wwp-header-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
          align-items: start;
          gap: 24px;
        }
        .wwp-stage {
          position: relative;
          width: 100%;
          min-height: 1580px;
        }
        .wwp-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }
        .wwp-items-layer {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 135px;
          padding-top: 36px;
          padding-bottom: 64px;
        }
        .wwp-item {
          display: flex;
          flex-direction: column;
          width: fit-content;
          max-width: 100%;
        }
        .wwp-align-right {
          align-self: flex-end;
          margin-right: clamp(0px, 4vw, 56px);
        }
        .wwp-align-left {
          align-self: flex-start;
          margin-left: clamp(0px, 4vw, 56px);
        }
        .wwp-align-center-right {
          align-self: flex-end;
          margin-right: clamp(16px, 12vw, 180px);
        }
        .wwp-align-center-left {
          align-self: flex-start;
          margin-left: clamp(16px, 10vw, 150px);
        }
        .wwp-title-row {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: clamp(10px, 1.5vw, 18px);
        }
        .wwp-word {
          font-size: clamp(2rem, 4.4vw, 3.6rem);
          font-weight: 800;
          letter-spacing: -0.04em;
          line-height: 0.95;
          text-transform: uppercase;
          color: #111111;
        }
        .wwp-icon-badge {
          width: clamp(50px, 5vw, 66px);
          height: clamp(50px, 5vw, 66px);
          border-radius: 12px;
          border: 2px solid #111111;
          background: #ffffff;
          box-shadow: 3px 3px 0 #111111;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .wwp-callout {
          margin-top: 10px;
          align-self: flex-end;
          max-width: 310px;
          background: #ffffff;
          border: 1.5px solid #111111;
          border-radius: 14px;
          padding: 10px 15px;
          font-size: 0.8125rem;
          line-height: 1.45;
          color: #18181b;
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);
        }
        .wwp-svg-mobile {
          display: none;
        }
        @media (max-width: 899px) {
          .wwp-header-grid {
            grid-template-columns: 1fr;
            gap: 12px;
          }
          .wwp-stage {
            min-height: auto;
          }
          .wwp-svg {
            display: none;
          }
          .wwp-svg-mobile {
            display: block;
          }
          .wwp-items-layer {
            gap: 56px;
            padding-top: 16px;
            padding-bottom: 24px;
          }
          .wwp-item {
            align-self: flex-start !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
            opacity: 1 !important;
            transform: none !important;
          }
          .wwp-word {
            font-size: clamp(1.45rem, 6.2vw, 2.2rem);
          }
          .wwp-icon-badge {
            width: 42px;
            height: 42px;
            border-radius: 10px;
          }
          .wwp-callout {
            align-self: flex-start;
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
