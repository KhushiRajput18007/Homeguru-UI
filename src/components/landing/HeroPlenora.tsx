"use client";

import React, { useEffect, useRef, useState } from "react";

const SUBJECTS = [
  "Coding",
  "Music",
  "Science",
  "English",
  "Chess",
  "Maths",
];

export default function HeroPlenora() {
  const heroRef = useRef<HTMLElement>(null);
  const [subjectIdx, setSubjectIdx] = useState(0);

  /* entrance fade only — no scroll/tilt */
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(10px)";
    el.style.transition = "opacity 0.7s ease, transform 0.7s ease";
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      })
    );
  }, []);

  /* cycle changing subject word */
  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setSubjectIdx((prev) => (prev + 1) % SUBJECTS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      aria-labelledby="hero-title"
      className="pl"
      style={{
        paddingTop: "clamp(68px, 10vw, 124px)",
        paddingBottom: 0,
        textAlign: "center",
        background: "var(--pl-paper)",
      }}
    >
      <div className="pl-container">
        {/* ── Top Content (matches reference video) ── */}
        <div
          style={{
            maxWidth: 780,
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
          }}
        >
          {/* Top badge pill */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 14px",
              borderRadius: 999,
              background: "var(--pl-honey-soft)",
              border: "1px solid rgba(217, 145, 30, 0.25)",
              fontSize: "0.8125rem",
              color: "var(--pl-ink-soft)",
              fontWeight: 500,
              lineHeight: 1.2,
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                background: "var(--pl-honey-deep)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span
                style={{
                  width: 5,
                  height: 5,
                  borderRadius: 999,
                  background: "#ffffff",
                }}
              />
            </span>
            <span>
              India&apos;s <strong style={{ color: "var(--pl-ink)", fontWeight: 700 }}>#1</strong>{" "}
              One-on-One Learning Platform
            </span>
          </div>

          {/* Two-line animated headline */}
          <h1
            id="hero-title"
            className="pl-display"
            style={{
              margin: 0,
              fontSize: "clamp(2.3rem, 5.2vw, 4.1rem)",
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
            }}
          >
            <span style={{ display: "block" }}>
              Learn{" "}
              <span
                style={{
                  position: "relative",
                  display: "inline-block",
                  verticalAlign: "bottom",
                  color: "var(--pl-honey-deep)",
                  minWidth: "3.4ch",
                  textAlign: "left",
                }}
              >
                {/* Invisible widest word to prevent horizontal layout shift */}
                <span aria-hidden="true" style={{ visibility: "hidden" }}>
                  Science
                </span>
                {SUBJECTS.map((word, idx) => {
                  const isActive = idx === subjectIdx;
                  const isPrev =
                    idx === (subjectIdx - 1 + SUBJECTS.length) % SUBJECTS.length;
                  return (
                    <span
                      key={word}
                      aria-hidden={!isActive}
                      style={{
                        position: "absolute",
                        left: 0,
                        top: 0,
                        whiteSpace: "nowrap",
                        opacity: isActive ? 1 : 0,
                        transform: isActive
                          ? "translateY(0)"
                          : isPrev
                            ? "translateY(-35%)"
                            : "translateY(35%)",
                        transition:
                          "opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                        pointerEvents: isActive ? "auto" : "none",
                      }}
                    >
                      {word}
                    </span>
                  );
                })}
              </span>
            </span>
            <span style={{ display: "block" }}>
              <span style={{ color: "var(--pl-honey-deep)" }}>1 on 1</span> With
              the Right Tutor.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="pl-body"
            style={{
              margin: "0 auto",
              maxWidth: 460,
              fontSize: "clamp(0.975rem, 1.5vw, 1.075rem)",
              lineHeight: 1.6,
            }}
          >
            Personalised global learning platform for every age,
            <br className="hidden sm:inline" /> every skill.
          </p>

          {/* CTAs */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              justifyContent: "center",
              marginTop: 4,
            }}
          >
            <a href="/find-tutor" className="pl-btn">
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
            <a href="/become-a-tutor" className="pl-btn pl-btn-ghost">
              Become a tutor
            </a>
          </div>
        </div>

        {/* ── Canvas — flat, no tilt ── */}
        <div
          style={{
            maxWidth: 980,
            margin: "clamp(48px, 6vw, 72px) auto 0",
            position: "relative",
          }}
        >
          {/* paint bg wrapper — generous padding so paint shows on all sides */}
          <div
            style={{
              position: "relative",
              borderRadius: 24,
              padding: "clamp(28px, 4vw, 48px) clamp(28px, 4vw, 48px) 0",
              backgroundImage: "url(/paint-honey.webp)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              boxShadow: "0 24px 64px rgba(35,28,38,0.16)",
              overflow: "hidden",
            }}
          >
            {/* glassmorphism ring */}
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                borderRadius: "inherit",
                border: "1px solid rgba(255,255,255,0.7)",
                pointerEvents: "none",
                zIndex: 2,
              }}
            />

            {/* inner glass frame — flat, no rotation, bottom flush with canvas */}
            <div
              style={{
                position: "relative",
                zIndex: 1,
                borderRadius: "14px 14px 0 0",
                overflow: "hidden",
                background: "rgba(255,255,255,0.55)",
                padding: "7px 7px 0",
                border: "1px solid rgba(255,255,255,0.7)",
                borderBottom: "none",
                boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
                backdropFilter: "blur(4px)",
                WebkitBackdropFilter: "blur(4px)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/dashboard-light.png"
                alt="HomeGuru tutor dashboard"
                fetchPriority="high"
                style={{
                  display: "block",
                  width: "100%",
                  height: "auto",
                  borderRadius: "9px 9px 0 0",
                  marginBottom: -4,
                }}
              />
            </div>
          </div>

          {/* floating notification card — bottom left, like Plenora */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: "clamp(-10px, -1vw, 0px)",
              bottom: "clamp(16px, 4%, 32px)",
              zIndex: 10,
              display: "flex",
              alignItems: "center",
              gap: 10,
              background: "rgba(255,255,255,0.92)",
              backdropFilter: "blur(10px)",
              WebkitBackdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.9)",
              borderRadius: 14,
              padding: "10px 14px",
              boxShadow: "0 8px 28px rgba(35,28,38,0.12)",
            }}
          >
            <span
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: "var(--pl-honey-soft)",
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
              }}
            >
              <svg
                viewBox="0 0 24 24"
                width="18"
                height="18"
                fill="none"
                stroke="var(--pl-honey-deep)"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </span>
            <div style={{ textAlign: "left" }}>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.8125rem",
                  fontWeight: 600,
                  color: "var(--pl-ink)",
                  fontFamily: "Matter, sans-serif",
                  lineHeight: 1.3,
                }}
              >
                Live 1-on-1 session
              </p>
              <p
                style={{
                  margin: 0,
                  fontSize: "0.75rem",
                  color: "var(--pl-ink-faint)",
                  fontFamily: "Matter, sans-serif",
                  lineHeight: 1.3,
                }}
              >
                in progress
              </p>
            </div>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                background: "#22c55e",
                flexShrink: 0,
                animation: "heroPulse 1.8s ease-in-out infinite",
              }}
            />
          </div>
        </div>
      </div>

      <style>{`
        @keyframes heroPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.4; transform: scale(1.3); }
        }
      `}</style>
    </section>
  );
}
