"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const STEPS = [
  {
    n: "01",
    title: "Find the right tutor",
    desc: "Browse 10,000+ verified tutors by subject, board, budget and city. Read reviews, check availability, and pick the right fit — or let us match one for you.",
    img: "/findtutor.png",
    imgAlt: "Browsing verified tutors by subject and board",
  },
  {
    n: "02",
    title: "Book a free demo",
    desc: "Pick a time that works and meet your tutor before you commit. The first session is always free, with no card required, and you can switch tutors anytime.",
    img: "/bookdemo.png",
    imgAlt: "Booking a free demo session",
  },
  {
    n: "03",
    title: "Learn in private sessions",
    desc: "Every session is just you and your tutor — HD video, shared whiteboard, screen sharing. Built for focused, effective learning.",
    img: "/videocall-new.png",
    imgAlt: "A live 1-on-1 video session",
  },
  {
    n: "04",
    title: "Practise and keep score",
    desc: "Guru AI sets adaptive practice between sessions, revision follows a smart schedule, and progress is visible after every lesson — to you and to your parents.",
    img: "/guruaislide.png",
    imgAlt: "Guru AI practice and progress tracking",
  },
];

export default function FlowSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [imgVisible, setImgVisible] = useState(true);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const prevIdx = useRef(0);

  /* Watch which step is in the middle of the viewport */
  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    stepRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            if (idx !== prevIdx.current) {
              // fade out, swap image, fade in
              setImgVisible(false);
              setTimeout(() => {
                setActiveIdx(idx);
                prevIdx.current = idx;
                setImgVisible(true);
              }, 180);
            }
          }
        },
        { threshold: 0.5, rootMargin: "-20% 0px -20% 0px" }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section id="flow" className="pl pl-section">
      <div className="pl-container">

        {/* Header */}
        <div style={{ maxWidth: 620, marginBottom: "clamp(40px, 5vw, 64px)" }}>
          <p className="pl-kicker" style={{ margin: 0, marginBottom: 18 }}>
            How it works
          </p>
          <h2
            className="pl-display"
            style={{ margin: 0, fontSize: "clamp(1.75rem, 3.1vw, 2.65rem)" }}
          >
            From first search to first A+.
          </h2>
          <p className="pl-body" style={{ margin: "18px 0 0", fontSize: "1.0625rem" }}>
            This is how one learner moves when every step lives in the same place.
          </p>
        </div>

        {/* ── Desktop: sticky scroll layout ── */}
        <div className="hidden md:grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "start" }}>

          {/* Left — scrollable steps */}
          <div className="flex flex-col">
            {STEPS.map((step, i) => (
              <div
                key={step.n}
                ref={(el) => { stepRefs.current[i] = el; }}
                style={{
                  paddingBlock: "clamp(36px, 5vw, 56px)",
                  borderTop: "1px solid var(--pl-line)",
                  transition: "opacity 0.35s ease",
                  opacity: activeIdx === i ? 1 : 0.35,
                  cursor: "default",
                }}
                onClick={() => {
                  setImgVisible(false);
                  setTimeout(() => {
                    setActiveIdx(i);
                    prevIdx.current = i;
                    setImgVisible(true);
                  }, 180);
                }}
              >
                <p
                  style={{
                    margin: "0 0 16px",
                    fontFamily: '"Season Mix", Georgia, serif',
                    fontSize: "clamp(2.2rem, 3.5vw, 3rem)",
                    lineHeight: 1,
                    color: activeIdx === i ? "var(--pl-honey-deep)" : "var(--pl-ink-faint)",
                    transition: "color 0.35s ease",
                  }}
                  aria-hidden="true"
                >
                  {step.n}
                </p>
                <h3
                  style={{
                    margin: "0 0 12px",
                    fontFamily: '"Season Mix", Georgia, serif',
                    fontWeight: 400,
                    letterSpacing: "-0.02em",
                    fontSize: "clamp(1.3rem, 2vw, 1.65rem)",
                    color: "var(--pl-ink)",
                  }}
                >
                  {step.title}
                </h3>
                <p className="pl-body" style={{ margin: 0, fontSize: "1rem", maxWidth: "42ch" }}>
                  {step.desc}
                </p>
              </div>
            ))}

            <div style={{ paddingTop: 32, borderTop: "1px solid var(--pl-line)" }}>
              <Link href="/how-it-works" className="pl-btn-link">
                See the full journey
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right — sticky image panel */}
          <div
            style={{
              position: "sticky",
              top: "calc(50vh - 220px)",
              height: "fit-content",
            }}
          >
            <div
              style={{
                borderRadius: 20,
                overflow: "hidden",
                border: "1px solid var(--pl-line)",
                background: "var(--pl-mist)",
                boxShadow: "0 24px 56px rgba(35,28,38,0.10)",
                transition: "opacity 0.18s ease, transform 0.18s ease",
                opacity: imgVisible ? 1 : 0,
                transform: imgVisible ? "translateY(0) scale(1)" : "translateY(8px) scale(0.98)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                key={activeIdx}
                src={STEPS[activeIdx].img}
                alt={STEPS[activeIdx].imgAlt}
                loading="lazy"
                style={{ display: "block", width: "100%", height: "auto" }}
              />
            </div>

            {/* Step indicator dots */}
            <div
              style={{
                display: "flex",
                gap: 6,
                justifyContent: "center",
                marginTop: 16,
              }}
            >
              {STEPS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setImgVisible(false);
                    setTimeout(() => {
                      setActiveIdx(i);
                      prevIdx.current = i;
                      setImgVisible(true);
                    }, 180);
                  }}
                  aria-label={`Go to step ${i + 1}`}
                  style={{
                    width: activeIdx === i ? 20 : 6,
                    height: 6,
                    borderRadius: 999,
                    border: "none",
                    background: activeIdx === i ? "var(--pl-honey-deep)" : "var(--pl-line)",
                    cursor: "pointer",
                    padding: 0,
                    transition: "width 0.3s ease, background 0.3s ease",
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        {/* ── Mobile: plain stacked layout ── */}
        <div className="flex flex-col md:hidden">
          {STEPS.map((step, i) => (
            <div
              key={step.n}
              style={{
                paddingBlock: "clamp(28px, 5vw, 40px)",
                borderTop: "1px solid var(--pl-line)",
              }}
            >
              <p
                style={{
                  margin: "0 0 10px",
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontSize: "2rem",
                  lineHeight: 1,
                  color: "var(--pl-honey-deep)",
                  opacity: 0.75,
                }}
                aria-hidden="true"
              >
                {step.n}
              </p>
              <h3
                style={{
                  margin: "0 0 10px",
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontWeight: 400,
                  fontSize: "1.3rem",
                  letterSpacing: "-0.02em",
                  color: "var(--pl-ink)",
                }}
              >
                {step.title}
              </h3>
              <p className="pl-body" style={{ margin: "0 0 16px", fontSize: "0.9375rem" }}>
                {step.desc}
              </p>
              <div
                style={{
                  borderRadius: 14,
                  overflow: "hidden",
                  border: "1px solid var(--pl-line)",
                  background: "var(--pl-mist)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={step.img}
                  alt={step.imgAlt}
                  loading="lazy"
                  style={{ display: "block", width: "100%", height: "auto" }}
                />
              </div>
            </div>
          ))}

          <div style={{ paddingTop: 24, borderTop: "1px solid var(--pl-line)" }}>
            <Link href="/how-it-works" className="pl-btn-link">
              See the full journey
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>
        </div>

      </div>
    </section>
  );
}
