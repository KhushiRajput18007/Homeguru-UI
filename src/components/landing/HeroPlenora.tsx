"use client";

import React, { useEffect, useRef, useState } from "react";

// Alternates academics ↔ non-academics to show the full breadth of what HomeGuru teaches
const SUBJECTS = [
  "Maths",
  "Guitar",
  "Physics",
  "Chess",
  "Coding",
  "Dance",
  "Biology",
  "Spanish",
  "Painting",
  "Accounts",
  "Yoga",
  "English",
  "Singing",
  "Chemistry",
  "Public Speaking",
  "Anything",
];

// Deterministic per-letter scatter profile so scroll animation looks organic like the Brik video
function getLetterProfile(index: number) {
  const anglePattern = [-9, 7, -6, 11, -12, 8, -5, 10, -8, 6, -11, 9, -7, 12];
  const speedPattern = [0.75, 1.05, 0.85, 1.2, 0.9, 1.15, 0.8, 1.1, 0.95, 1.25];
  const xPattern = [-6, 4, -3, 7, -5, 3, -7, 5, -4, 6];
  return {
    rotate: anglePattern[index % anglePattern.length],
    speed: speedPattern[index % speedPattern.length],
    x: xPattern[index % xPattern.length],
    delay: Math.min(0.32, (index % 16) * 0.018),
  };
}

export default function HeroPlenora() {
  const heroRef = useRef<HTMLElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const ctasRef = useRef<HTMLDivElement>(null);
  const windowWrapRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [subjectIdx, setSubjectIdx] = useState(0);

  /* Entrance fade */
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(8px)";
    el.style.transition = "opacity 0.65s ease, transform 0.65s ease";
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      })
    );
  }, []);

  /* Cycle changing subject word */
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setSubjectIdx((prev) => (prev + 1) % SUBJECTS.length);
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  /* Scroll-linked per-letter scatter/tilt & window lift matching reference video */
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateOnScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      const progress = Math.max(0, Math.min(1, y / 320));

      if (badgeRef.current) {
        badgeRef.current.style.opacity = String(Math.max(0, 1 - progress * 1.4));
        badgeRef.current.style.transform = `translateY(${(-progress * 22).toFixed(1)}px)`;
      }

      if (ctasRef.current) {
        ctasRef.current.style.opacity = String(Math.max(0, 1 - progress * 1.3));
        ctasRef.current.style.transform = `translateY(${(-progress * 18).toFixed(1)}px)`;
      }

      letterRefs.current.forEach((span, idx) => {
        if (!span) return;
        const p = getLetterProfile(idx);
        const local = Math.max(0, Math.min(1, (progress - p.delay) / (1 - p.delay)));
        const eased = local * local * (3 - 2 * local);
        const ty = -eased * 44 * p.speed;
        const tx = eased * p.x;
        const rot = eased * p.rotate;
        const op = Math.max(0, 1 - eased * 1.15);

        span.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
        span.style.opacity = op.toFixed(3);
      });

      if (windowWrapRef.current) {
        const lift = (1 - progress) * 12;
        const scale = 0.985 + progress * 0.015;
        windowWrapRef.current.style.transform = `translateY(${lift.toFixed(1)}px) scale(${scale.toFixed(4)})`;
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateOnScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateOnScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [subjectIdx]);

  // Reset refs array before render
  letterRefs.current = [];
  let globalCharIdx = 0;

  const renderAnimatedText = (text: string) => {
    return text.split(" ").map((word, wordIdx, wordsArr) => (
      <span
        key={`${word}-${wordIdx}`}
        style={{ display: "inline-block", whiteSpace: "nowrap" }}
      >
        {word.split("").map((char, charIdx) => {
          const idx = globalCharIdx++;
          return (
            <span
              key={`${char}-${charIdx}`}
              ref={(el) => {
                letterRefs.current[idx] = el;
              }}
              style={{
                display: "inline-block",
                willChange: "transform, opacity",
              }}
            >
              {char}
            </span>
          );
        })}
        {wordIdx < wordsArr.length - 1 ? "\u00A0" : ""}
      </span>
    ));
  };

  const activeSubject = SUBJECTS[subjectIdx];

  return (
    <section
      id="top"
      ref={heroRef}
      aria-labelledby="hero-title"
      className="pl"
      style={{
        paddingTop: "clamp(78px, 7.5vw, 96px)",
        paddingBottom: 0,
        textAlign: "center",
        background: "var(--pl-paper)",
      }}
    >
      {/* ── Top Content (exact Brik-style layout & typography) ── */}
      <div
        className="pl-container"
        style={{
          paddingBottom: "clamp(28px, 5.5vw, 76px)",
        }}
      >
        <div
          style={{
            maxWidth: 820,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "clamp(18px, 2.5vw, 26px)",
          }}
        >
          {/* Top badge pill — exact "ALL ABOUT BRIK" UI */}
          <div
            ref={badgeRef}
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "7px 14px",
              borderRadius: 6,
              background: "#ffffff",
              border: "1px solid rgba(17, 17, 17, 0.14)",
              fontFamily:
                'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
              fontSize: "0.6875rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#4a4a4a",
              fontWeight: 500,
              lineHeight: 1.3,
              maxWidth: "100%",
              willChange: "transform, opacity",
            }}
          >
            India&apos;s #1 One-on-One Learning Platform
          </div>

          {/* Two-line headline matching video font, weight, tracking & spacing */}
          <h1
            id="hero-title"
            style={{
              margin: 0,
              fontFamily:
                'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
              fontWeight: 400,
              fontSize: "clamp(1.85rem, 4.9vw, 4.15rem)",
              lineHeight: 1.07,
              letterSpacing: "-0.035em",
              color: "#111111",
            }}
          >
            <span style={{ display: "block" }}>
              {renderAnimatedText("Learn")}{"\u00A0"}
              <span
                key={activeSubject}
                style={{
                  display: "inline-block",
                  color: "#f5a524",
                  animation: "heroWordIn 0.42s cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              >
                {renderAnimatedText(activeSubject)}
              </span>
            </span>
            <span style={{ display: "block" }}>
              {renderAnimatedText("1")}{"\u00A0"}
              <span style={{ color: "#f59e0b" }}>{renderAnimatedText("on")}</span>
              {"\u00A0"}{renderAnimatedText("1 With the Right Tutor.")}
            </span>
          </h1>

          {/* CTAs */}
          <div
            ref={ctasRef}
            className="hero-ctas-row"
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
              justifyContent: "center",
              marginTop: 4,
              willChange: "transform, opacity",
            }}
          >
            <a href="/find-tutor" className="pl-btn hero-cta-btn">
              Find your tutor
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <a href="/free-demo" className="pl-btn pl-btn-ghost hero-cta-btn">
              Book a free demo
            </a>
          </div>
        </div>
      </div>

      {/* ── Framed Background Image with Side Spacing from Screen Edges ── */}
      <div
        style={{
          paddingInline: "clamp(16px, 7vw, 108px)",
          maxWidth: 1320,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            backgroundImage: "url(/hero-bg.webp)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            padding: "clamp(16px, 3.5vw, 52px) clamp(12px, 3vw, 44px)",
            overflow: "hidden",
            borderRadius: 6,
            border: "1px solid rgba(17, 17, 17, 0.08)",
          }}
        >
          <div
            ref={windowWrapRef}
            style={{
              position: "relative",
              maxWidth: 1040,
              margin: "0 auto",
              willChange: "transform",
            }}
          >
            {/* Floating app window frame */}
            <div
              style={{
                borderRadius: 12,
                overflow: "hidden",
                background: "#ffffff",
                border: "1px solid rgba(255, 255, 255, 0.85)",
                boxShadow: "0 32px 80px rgba(20, 18, 16, 0.28)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/dashboard-light.webp"
                alt="HomeGuru tutor dashboard"
                fetchPriority="high"
                style={{
                  display: "block",
                  width: "100%",
                  height: "auto",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroWordIn {
          0% { opacity: 0; transform: translateY(12px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 639px) {
          .hero-ctas-row {
            flex-wrap: nowrap !important;
            gap: 8px !important;
            width: 100%;
          }
          .hero-cta-btn {
            padding: 10px 15px !important;
            font-size: 0.8125rem !important;
            white-space: nowrap !important;
          }
        }
      `}</style>
    </section>
  );
}
