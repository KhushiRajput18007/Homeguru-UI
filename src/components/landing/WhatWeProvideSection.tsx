"use client";

import React, { useEffect, useRef } from "react";

/* Brand tokens */
const NAVY = "#1e3162"; // HomeGuru logo blue
const ORANGE = "#f59e0b"; // accent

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

const iconProps = {
  viewBox: "0 0 24 24",
  width: 26,
  height: 26,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.9,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

const ITEMS: ServiceItem[] = [
  {
    id: "school-boards",
    leftWord: "School",
    rightWord: "Boards",
    desc: "CBSE, ICSE, IB, IGCSE and State boards — every subject, KG to Class 12.",
    align: "right",
    tiltDeg: -3,
    iconTiltDeg: 8,
    icon: (
      <svg {...iconProps}>
        <path d="M4 19.5V6a2 2 0 0 1 2-2h12v14H6a2 2 0 0 0-2 2Z" />
        <path d="M6 18h12v3H6a2 2 0 0 1 0-3Z" />
      </svg>
    ),
  },
  {
    id: "exam-prep",
    leftWord: "Exam",
    rightWord: "Prep",
    desc: "JEE, NEET, CUET, CLAT, Olympiads and IELTS — with exam-aligned practice.",
    align: "left",
    tiltDeg: 2.5,
    iconTiltDeg: -7,
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.2" />
      </svg>
    ),
  },
  {
    id: "coding-ai",
    leftWord: "Coding",
    rightWord: "& AI",
    desc: "Scratch to Python, web apps to machine learning — for kids, teens and adults.",
    align: "center-right",
    tiltDeg: -2.2,
    iconTiltDeg: 6,
    icon: (
      <svg {...iconProps}>
        <path d="m8 8-4 4 4 4" />
        <path d="m16 8 4 4-4 4" />
        <path d="m13.5 5-3 14" />
      </svg>
    ),
  },
  {
    id: "music-dance",
    leftWord: "Music",
    rightWord: "& Dance",
    desc: "Guitar, keyboard, vocals and dance styles — taught live, one learner at a time.",
    align: "right",
    tiltDeg: 2.5,
    iconTiltDeg: -6,
    icon: (
      <svg {...iconProps}>
        <path d="M9 18V5l11-2v13" />
        <circle cx="6" cy="18" r="3" />
        <circle cx="17" cy="16" r="3" />
      </svg>
    ),
  },
  {
    id: "languages",
    leftWord: "Spoken",
    rightWord: "Languages",
    desc: "English, French, German, Spanish, Hindi and Sanskrit — speak with confidence.",
    align: "left",
    tiltDeg: -2.5,
    iconTiltDeg: 7,
    icon: (
      <svg {...iconProps}>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18z" />
      </svg>
    ),
  },
  {
    id: "hobbies-skills",
    leftWord: "Hobbies",
    rightWord: "& Skills",
    desc: "Chess, art, yoga, public speaking and Vedic maths — learn anything you love.",
    align: "center-left",
    tiltDeg: 2,
    iconTiltDeg: -8,
    icon: (
      <svg {...iconProps}>
        <path d="m7 5 .7 2.3L10 8l-2.3.7L7 11l-.7-2.3L4 8l2.3-.7z" />
        <path d="m17 3 .5 1.5L19 5l-1.5.5L17 7l-.5-1.5L15 5l1.5-.5z" />
        <path d="M14 12a4 4 0 1 0 0 8 4 4 0 0 0 0-8z" />
      </svg>
    ),
  },
];

// Winding ribbon for desktop (viewBox 0 0 1200 1750)
const RIBBON_PATH =
  "M 1180 40 C 1030 60, 890 120, 880 210 C 870 300, 960 360, 910 410 " +
  "C 860 455, 780 390, 825 320 C 875 245, 740 240, 560 340 C 390 435, 290 500, 315 585 " +
  "C 340 675, 425 735, 365 785 C 305 835, 235 760, 295 690 C 365 615, 560 660, 710 735 " +
  "C 860 810, 1020 845, 995 955 C 970 1060, 760 1070, 540 1090 C 310 1110, 165 1170, 210 1280 " +
  "C 255 1390, 345 1445, 285 1495 C 225 1545, 160 1465, 225 1395 C 310 1310, 540 1350, 760 1390 " +
  "C 960 1425, 1040 1510, 920 1595 C 790 1685, 480 1690, 140 1715";

export default function WhatWeProvideSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);

  /* Scroll-linked drawing — writes straight to the DOM (no React re-renders) */
  useEffect(() => {
    const stage = stageRef.current;
    const section = sectionRef.current;
    if (!stage || !section) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const setProgress = (p: number) => {
      stage.style.setProperty("--wwp-p", p.toFixed(4));
      if (pathRef.current) pathRef.current.style.strokeDashoffset = String(1 - p);
    };

    if (reduced) {
      setProgress(1);
      return;
    }

    section.dataset.anim = "on";
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = stage.getBoundingClientRect();
      // The "pen" sits at 72% of the viewport; line progress == how much of the stage has passed it
      const head = window.innerHeight * 0.72;
      const p = Math.max(0, Math.min(1, (head - rect.top) / Math.max(1, rect.height)));
      setProgress(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  /* Reveal each item once when it crosses the same 72% line the pen uses */
  useEffect(() => {
    const items = sectionRef.current?.querySelectorAll<HTMLElement>(".wwp-item");
    if (!items?.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -28% 0px", threshold: 0 }
    );
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="what-we-provide"
      aria-labelledby="wwp-title"
      className="pl wwp-section"
    >
      {/* Header */}
      <div className="pl-container wwp-header">
        <div className="wwp-header-grid">
          <p className="wwp-kicker">
            <span className="wwp-kicker-dot" aria-hidden="true" />
            100+ subjects · one platform
          </p>
          <h2 id="wwp-title" className="wwp-heading">
            What can
            <br />
            <span className="wwp-highlight">you learn?</span>
          </h2>
        </div>
      </div>

      <div ref={stageRef} className="wwp-stage">
        {/* Desktop ribbon */}
        <svg viewBox="0 0 1200 1750" preserveAspectRatio="none" aria-hidden="true" className="wwp-svg">
          <path
            d={RIBBON_PATH}
            fill="none"
            stroke="#e6eaf2"
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            ref={pathRef}
            d={RIBBON_PATH}
            pathLength={1}
            fill="none"
            stroke={ORANGE}
            strokeWidth="7.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ strokeDasharray: 1, strokeDashoffset: 1 }}
          />
        </svg>

        <div className="pl-container">
          <ol className="wwp-list">
            {/* Mobile timeline rail */}
            <li className="wwp-rail" aria-hidden="true">
              <span className="wwp-rail-fill" />
            </li>

            {ITEMS.map((item) => (
              <li key={item.id} className={`wwp-item wwp-align-${item.align}`}>
                {/* Mobile node (timeline icon) */}
                <span className="wwp-node" aria-hidden="true">
                  {item.icon}
                </span>

                <div className="wwp-content">
                  <h3 className="wwp-title-row">
                    <span className="wwp-word">{item.leftWord}</span>
                    <span
                      className="wwp-icon-badge"
                      style={{ "--tilt": `${item.iconTiltDeg}deg` } as React.CSSProperties}
                      aria-hidden="true"
                    >
                      {item.icon}
                    </span>
                    <span className="wwp-word">{item.rightWord}</span>
                  </h3>
                  <p
                    className="wwp-callout"
                    style={{ "--tilt": `${item.tiltDeg}deg` } as React.CSSProperties}
                  >
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <style>{`
        .wwp-section {
          --wwp-navy: ${NAVY};
          --wwp-orange: ${ORANGE};
          --wwp-orange-soft: #fef3dc;
          --wwp-ink-soft: #475069;
          position: relative;
          background: #ffffff;
          border-top: 1px solid var(--pl-line);
          border-bottom: 1px solid var(--pl-line);
          overflow: hidden;
          padding-block: clamp(56px, 8vw, 112px);
        }

        /* ---------- Header ---------- */
        .wwp-header { position: relative; z-index: 3; margin-bottom: clamp(36px, 7vw, 88px); }
        .wwp-header-grid {
          display: grid;
          grid-template-columns: minmax(0, 1fr) minmax(0, 2fr);
          align-items: start;
          gap: 24px;
        }
        .wwp-kicker {
          margin: 0;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--wwp-navy);
        }
        .wwp-kicker-dot {
          width: 22px; height: 3px; border-radius: 3px;
          background: var(--wwp-orange);
        }
        .wwp-heading {
          margin: 0;
          font-size: clamp(2.4rem, 6.2vw, 4.75rem);
          font-weight: 800;
          line-height: 0.94;
          letter-spacing: -0.045em;
          text-transform: uppercase;
          color: var(--wwp-navy);
        }
        .wwp-highlight {
          background: linear-gradient(transparent 64%, rgba(245, 158, 11, 0.45) 64%, rgba(245, 158, 11, 0.45) 92%, transparent 92%);
          padding-inline: 0.04em;
        }

        /* ---------- Desktop stage (ribbon) ---------- */
        .wwp-stage { position: relative; width: 100%; min-height: 1580px; --wwp-p: 0; }
        .wwp-svg {
          position: absolute; inset: 0;
          width: 100%; height: 100%;
          pointer-events: none; z-index: 1;
        }
        .wwp-list {
          position: relative; z-index: 2;
          list-style: none; margin: 0;
          display: flex; flex-direction: column;
          gap: 135px;
          padding: 36px 0 64px;
        }
        .wwp-rail, .wwp-node { display: none; }

        .wwp-item { display: flex; flex-direction: column; width: fit-content; max-width: 100%; }
        .wwp-content { display: flex; flex-direction: column; }
        .wwp-align-right { align-self: flex-end; margin-right: clamp(0px, 4vw, 56px); }
        .wwp-align-left { align-self: flex-start; margin-left: clamp(0px, 4vw, 56px); }
        .wwp-align-center-right { align-self: flex-end; margin-right: clamp(16px, 12vw, 180px); }
        .wwp-align-center-left { align-self: flex-start; margin-left: clamp(16px, 10vw, 150px); }

        .wwp-title-row {
          margin: 0;
          display: flex; flex-wrap: nowrap; align-items: center;
          gap: clamp(10px, 1.5vw, 18px);
        }
        .wwp-word {
          font-size: clamp(2rem, 4.4vw, 3.6rem);
          font-weight: 800;
          letter-spacing: -0.04em;
          line-height: 0.95;
          text-transform: uppercase;
          color: var(--wwp-navy);
          white-space: nowrap;
          /* white halo so the ribbon reads as passing *behind* the words */
          -webkit-text-stroke: 12px #ffffff;
          paint-order: stroke fill;
        }
        .wwp-icon-badge {
          width: clamp(50px, 5vw, 64px); height: clamp(50px, 5vw, 64px);
          border-radius: 14px;
          border: 2px solid var(--wwp-navy);
          background: #ffffff;
          color: var(--wwp-navy);
          box-shadow: 4px 4px 0 var(--wwp-orange);
          display: inline-flex; align-items: center; justify-content: center;
          flex-shrink: 0;
          transform: rotate(var(--tilt, 0deg));
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.35s, background 0.35s;
        }
        .wwp-item:hover .wwp-icon-badge {
          transform: rotate(0deg) translate(-2px, -2px);
          box-shadow: 6px 6px 0 var(--wwp-orange);
          background: var(--wwp-orange-soft);
        }
        .wwp-callout {
          margin: 12px 0 0;
          align-self: flex-end;
          max-width: 320px;
          background: #ffffff;
          border: 1.5px solid var(--wwp-navy);
          border-radius: 14px;
          padding: 11px 16px;
          font-size: 0.875rem;
          line-height: 1.5;
          color: var(--wwp-ink-soft);
          box-shadow: 0 10px 24px rgba(30, 49, 98, 0.08);
          transform: rotate(var(--tilt, 0deg));
          text-wrap: pretty; /* avoid single-word orphans */
        }

        /* ---------- Reveal animation (only when JS is ready) ---------- */
        .wwp-section[data-anim="on"] .wwp-item {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.7s ease, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .wwp-section[data-anim="on"] .wwp-item.is-in { opacity: 1; transform: none; }

        /* ---------- Tablet: tighten the ribbon ---------- */
        @media (max-width: 1100px) and (min-width: 900px) {
          .wwp-word { font-size: clamp(1.9rem, 4vw, 2.6rem); }
          .wwp-list { gap: 110px; }
          .wwp-stage { min-height: 1420px; }
        }

        /* ---------- Mobile & small tablets: vertical timeline ---------- */
        @media (max-width: 899px) {
          .wwp-header-grid { grid-template-columns: 1fr; gap: 14px; }
          .wwp-stage { min-height: 0; }
          .wwp-svg { display: none; }

          .wwp-list { gap: 36px; padding: 4px 0 8px; }

          .wwp-rail {
            display: block;
            position: absolute;
            left: 21px; top: 24px; bottom: 32px;
            width: 3px; border-radius: 3px;
            background: #e6eaf2;
            overflow: hidden;
          }
          .wwp-rail-fill {
            position: absolute; inset: 0;
            background: var(--wwp-orange);
            transform-origin: top;
            transform: scaleY(var(--wwp-p));
          }

          .wwp-item,
          .wwp-align-right, .wwp-align-left,
          .wwp-align-center-right, .wwp-align-center-left {
            align-self: stretch;
            margin: 0;
            width: auto;
            display: grid;
            grid-template-columns: 45px minmax(0, 1fr);
            column-gap: 16px;
            align-items: start;
          }

          .wwp-node {
            position: relative; z-index: 1;
            display: inline-flex; align-items: center; justify-content: center;
            width: 45px; height: 45px;
            border-radius: 12px;
            border: 2px solid var(--wwp-navy);
            background: #ffffff;
            color: var(--wwp-navy);
            transition: background 0.4s ease, box-shadow 0.4s ease, transform 0.4s ease;
          }
          .wwp-node svg { width: 22px; height: 22px; }
          .wwp-item.is-in .wwp-node,
          .wwp-section:not([data-anim="on"]) .wwp-node {
            background: var(--wwp-orange-soft);
            box-shadow: 3px 3px 0 var(--wwp-orange);
          }

          .wwp-content { padding-top: 6px; }
          .wwp-icon-badge { display: none; }
          .wwp-title-row { gap: 0.3em; flex-wrap: wrap; }
          .wwp-word { font-size: clamp(1.35rem, 5.6vw, 1.9rem); letter-spacing: -0.03em; line-height: 1.05; -webkit-text-stroke: 0; }
          .wwp-callout {
            align-self: stretch;
            max-width: 46ch;
            margin-top: 8px;
            padding: 0;
            border: 0;
            background: none;
            box-shadow: none;
            transform: none;
            font-size: 0.9375rem;
            line-height: 1.55;
          }
          .wwp-section[data-anim="on"] .wwp-item { transform: translateY(18px); }
          .wwp-section[data-anim="on"] .wwp-item.is-in { transform: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .wwp-item, .wwp-icon-badge, .wwp-node { transition: none !important; }
        }
      `}</style>
    </section>
  );
}
