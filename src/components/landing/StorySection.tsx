"use client";

import React, { useEffect, useRef, useState } from "react";

const STORY_TEXT =
  "We built HomeGuru because every learner deserves a tutor who actually knows them. HomeGuru pairs every student with one verified tutor and one shared record — so learning compounds instead of restarting every week.";

const WORDS = STORY_TEXT.split(" ");

export default function StorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setProgress(1);
      return;
    }

    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const start = vh * 0.78;
      const end = vh * 0.22;
      const raw = (start - rect.top) / Math.max(1, start - end + rect.height * 0.35);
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

  return (
    <section
      id="story"
      ref={sectionRef}
      aria-label="Why HomeGuru exists"
      className="pl"
      style={{
        position: "relative",
        background: "var(--pl-paper)",
        borderTop: "1px solid var(--pl-line)",
        borderBottom: "1px solid var(--pl-line)",
        paddingBlock: "clamp(88px, 12vw, 156px)",
        overflow: "hidden",
      }}
    >
      {/* Subtle light horizon tint at top */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: -140,
          left: "50%",
          transform: "translateX(-50%)",
          width: "120%",
          height: 300,
          background:
            "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(217, 145, 30, 0.08) 0%, rgba(35, 28, 38, 0.02) 48%, rgba(255, 255, 255, 0) 75%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 2,
          maxWidth: 1380,
          marginInline: "auto",
          paddingInline: "clamp(24px, 5vw, 72px)",
        }}
      >
        <div style={{ maxWidth: 840 }}>
          {/* Tiny indicator dot + kicker */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              marginBottom: "clamp(20px, 3vw, 28px)",
            }}
          >
            <span
              aria-hidden="true"
              style={{
                width: 6,
                height: 6,
                borderRadius: 999,
                background: "var(--pl-honey-deep)",
                flexShrink: 0,
              }}
            />
            <span className="pl-kicker" style={{ margin: 0 }}>
              Why HomeGuru exists
            </span>
          </div>

          {/* Scroll-illuminated editorial text in pre-existing pl-display font */}
          <h2
            className="pl-display"
            style={{
              margin: 0,
              fontSize: "clamp(1.85rem, 3.6vw, 3rem)",
              lineHeight: 1.18,
              letterSpacing: "-0.028em",
            }}
          >
            {WORDS.map((word, idx) => {
              const wordThreshold = idx / WORDS.length;
              const wordProgress = Math.max(
                0,
                Math.min(1, (progress - wordThreshold * 0.85) / 0.15)
              );
              const opacity = 0.24 + wordProgress * 0.76;

              return (
                <React.Fragment key={`${word}-${idx}`}>
                  <span
                    style={{
                      color: `rgba(35, 28, 38, ${opacity.toFixed(3)})`,
                      transition: "color 0.12s linear",
                    }}
                  >
                    {word}
                  </span>
                  {idx < WORDS.length - 1 ? " " : ""}
                </React.Fragment>
              );
            })}
          </h2>
        </div>
      </div>
    </section>
  );
}
