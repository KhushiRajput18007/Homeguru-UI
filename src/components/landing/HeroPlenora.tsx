"use client";

import React, { useEffect, useRef } from "react";

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export default function HeroPlenora() {
  const heroRef  = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  /* entrance fade */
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

  /* scroll-driven perspective tilt */
  useEffect(() => {
    let rafId: number;
    let targetRot = 18, targetScale = 0.9, targetOpacity = 0.55, targetY = 40;
    let curScale = 0.9, curOpacity = 0.55, curY = 40;
    const curRot = { v: 18 };

    const onScroll = () => {
      const p = Math.min(window.scrollY / 650, 1);
      targetRot     = lerp(18, 0, p);
      targetScale   = lerp(0.9, 1, p);
      targetOpacity = lerp(0.55, 1, p);
      targetY       = lerp(40, 0, p);
    };

    const tick = () => {
      curRot.v   = lerp(curRot.v,   targetRot,   0.07);
      curScale   = lerp(curScale,   targetScale,   0.07);
      curOpacity = lerp(curOpacity, targetOpacity, 0.07);
      curY       = lerp(curY,       targetY,       0.07);

      const t = `perspective(1200px) rotateX(${curRot.v.toFixed(3)}deg) scale(${curScale.toFixed(4)}) translateY(${curY.toFixed(2)}px)`;
      if (frameRef.current) {
        frameRef.current.style.transform = t;
        frameRef.current.style.opacity   = curOpacity.toFixed(3);
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    rafId = requestAnimationFrame(tick);
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(rafId); };
  }, []);

  return (
    <section
      id="top"
      ref={heroRef}
      aria-labelledby="hero-title"
      className="pl"
      style={{
        paddingTop: "clamp(72px, 12vw, 140px)",
        paddingBottom: "clamp(56px, 7vw, 96px)",
        textAlign: "center",
        background: "var(--pl-paper)",
      }}
    >
      <div className="pl-container">

        {/* Text */}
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

        {/* Canvas */}
        <div
          style={{
            maxWidth: 920,
            margin: "clamp(48px, 6vw, 72px) auto 0",
            perspective: "1200px",
            perspectiveOrigin: "50% 0%",
          }}
        >
          {/* paint bg outer wrapper — overflow:hidden clips the paint to the rounded corners */}
          <div
            style={{
              position: "relative",
              borderRadius: 22,
              padding: "clamp(12px, 1.8vw, 20px)",
              backgroundImage: "url(/paint-honey.webp)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              boxShadow: "0 24px 64px rgba(35,28,38,0.16)",
              overflow: "hidden",
            }}
          >
            {/* glassmorphism ring overlay */}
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

            {/* inner glass frame + screenshot */}
            <div
              ref={frameRef}
              style={{
                position: "relative",
                zIndex: 1,
                borderRadius: 14,
                overflow: "hidden",
                background: "rgba(255,255,255,0.55)",
                padding: 7,
                border: "1px solid rgba(255,255,255,0.7)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
                backdropFilter: "blur(4px)",
                WebkitBackdropFilter: "blur(4px)",
                transform: "perspective(1200px) rotateX(18deg)",
                transformOrigin: "50% 0%",
                willChange: "transform",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/desktop.png"
                alt="HomeGuru student dashboard"
                fetchPriority="high"
                style={{ display: "block", width: "100%", height: "auto", borderRadius: 9 }}
              />
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
