"use client";

import React, { useEffect, useRef } from "react";

export default function HeroPlenora() {
  const heroRef = useRef<HTMLElement>(null);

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

  return (
    <section
      id="top"
      ref={heroRef}
      aria-labelledby="hero-title"
      className="pl"
      style={{
        paddingTop: "clamp(72px, 12vw, 140px)",
        paddingBottom: 0,
        textAlign: "center",
        background: "var(--pl-paper)",
      }}
    >
      <div className="pl-container">

        {/* ── Text ── */}
        <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", flexDirection: "column", gap: 24 }}>
          <h1
            id="hero-title"
            className="pl-display"
            style={{ margin: 0, fontSize: "clamp(2.35rem, 5.6vw, 4.2rem)" }}
          >
            Learn anything, 1 on 1 with the right tutor.
          </h1>
          <p className="pl-body" style={{ margin: "0 auto", maxWidth: 500, fontSize: "clamp(1rem, 1.8vw, 1.125rem)" }}>
            HomeGuru connects every learner with a verified expert for private
            1-on-1 sessions — any subject, any age, any goal.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center" }}>
            <a href="/find-tutor" className="pl-btn">
              Find your tutor
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="/become-a-tutor" className="pl-btn pl-btn-ghost">Become a tutor</a>
          </div>
        </div>

        {/* ── Canvas — flat, no tilt ── */}
        <div style={{ maxWidth: 980, margin: "clamp(48px, 6vw, 72px) auto 0", position: "relative" }}>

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
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="var(--pl-honey-deep)" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </span>
            <div style={{ textAlign: "left" }}>
              <p style={{ margin: 0, fontSize: "0.8125rem", fontWeight: 600, color: "var(--pl-ink)", fontFamily: "Matter, sans-serif", lineHeight: 1.3 }}>
                Live 1-on-1 session
              </p>
              <p style={{ margin: 0, fontSize: "0.75rem", color: "var(--pl-ink-faint)", fontFamily: "Matter, sans-serif", lineHeight: 1.3 }}>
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
