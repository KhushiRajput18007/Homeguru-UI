"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";

const STEPS = [
  {
    id: "find",
    n: "01",
    tabLabel: "Find a Tutor",
    title: "Find your perfect tutor in minutes",
    desc: "Browse 10,000+ verified tutors by subject, board, budget and city. Read reviews, check availability, and pick the right fit — or let us match one for you.",
    img: "/findtutor.png",
    imgAlt: "Browsing verified tutors by subject and board",
    ctaLabel: "Find a Tutor",
    ctaHref: "/find-tutor",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m21 21-4.35-4.35" />
      </svg>
    ),
  },
  {
    id: "book",
    n: "02",
    tabLabel: "Book a Free Demo",
    title: "Schedule a free demo, no commitment",
    desc: "Pick a time that works and meet your tutor before you commit. The first session is always free, with no credit card required, and you can switch tutors anytime.",
    img: "/bookdemo.png",
    imgAlt: "Booking a free demo session",
    ctaLabel: "Book Free Demo",
    ctaHref: "/free-demo",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="4.5" width="18" height="17" rx="2" />
        <path d="M16 2v5M8 2v5M3 9h18" />
      </svg>
    ),
  },
  {
    id: "sessions",
    n: "03",
    tabLabel: "1-on-1 Sessions",
    title: "Private live classes, zero distractions",
    desc: "Every session is just you and your tutor — HD video calls, shared whiteboard, and screen sharing built for focused, effective learning.",
    img: "/videocall-new.png",
    imgAlt: "A live 1-on-1 video session",
    ctaLabel: "Explore 1-on-1 Classes",
    ctaHref: "/one-on-one-classes",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="5" width="13" height="14" rx="2" />
        <path d="m16 10 5-3v10l-5-3z" />
      </svg>
    ),
  },
  {
    id: "ai",
    n: "04",
    tabLabel: "Learn with Guru AI",
    title: "Practise, revise and keep score",
    desc: "Guru AI predicts exam patterns, sets adaptive practice between sessions, builds smart revision schedules, and keeps progress visible to you and your parents.",
    img: "/guruaislide.png",
    imgAlt: "Guru AI practice and progress tracking",
    ctaLabel: "See the full journey",
    ctaHref: "/how-it-works",
    icon: (
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="m5 19 10-10" />
        <path d="m7 5 .7 2.3L10 8l-2.3.7L7 11l-.7-2.3L4 8l2.3-.7z" />
        <path d="m17 3 .5 1.5L19 5l-1.5.5L17 7l-.5-1.5L15 5l1.5-.5z" />
        <path d="m19 13 .5 1.5L21 15l-1.5.5L19 17l-.5-1.5L17 15l1.5-.5z" />
      </svg>
    ),
  },
] as const;

export default function FlowSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartX = useRef<number | null>(null);
  const lastWheelAt = useRef<number>(0);
  const wheelAccum = useRef<number>(0);

  const activeStep = STEPS[activeIdx];

  const goTo = (idx: number) => {
    const clamped = Math.max(0, Math.min(STEPS.length - 1, idx));
    setActiveIdx(clamped);
  };

  /* Horizontal trackpad / Shift+wheel scroll support */
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const horizontalDelta =
      Math.abs(e.deltaX) > Math.abs(e.deltaY)
        ? e.deltaX
        : e.shiftKey
          ? e.deltaY
          : 0;

    if (Math.abs(horizontalDelta) < 4) return;
    e.preventDefault();

    const now = performance.now();
    if (now - lastWheelAt.current < 340) return;

    wheelAccum.current += horizontalDelta;
    if (Math.abs(wheelAccum.current) >= 32) {
      if (wheelAccum.current > 0) {
        goTo(activeIdx + 1);
      } else {
        goTo(activeIdx - 1);
      }
      wheelAccum.current = 0;
      lastWheelAt.current = now;
    }
  };

  /* Pointer drag / touch swipe horizontal scroll support */
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragStartX.current = e.clientX;
    setIsDragging(true);
    setDragOffset(0);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || dragStartX.current === null) return;
    setDragOffset(e.clientX - dragStartX.current);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    if (dragOffset < -55) {
      goTo(activeIdx + 1);
    } else if (dragOffset > 55) {
      goTo(activeIdx - 1);
    }
    dragStartX.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  return (
    <section
      id="flow"
      className="pl pl-section"
      style={{
        overflow: "hidden",
        background: "var(--pl-paper)",
      }}
    >
      <div className="pl-container">
        {/* Header */}
        <div
          style={{
            maxWidth: 680,
            marginInline: "auto",
            textAlign: "center",
            marginBottom: "clamp(28px, 4vw, 40px)",
          }}
        >
          <p className="pl-kicker" style={{ margin: 0, marginBottom: 14 }}>
            How it works
          </p>
          <h2
            className="pl-display"
            style={{ margin: 0, fontSize: "clamp(1.85rem, 3.3vw, 2.75rem)" }}
          >
            From first search to first A+.
          </h2>
          <p
            className="pl-body"
            style={{
              margin: "14px auto 0",
              fontSize: "1.025rem",
              maxWidth: "54ch",
            }}
          >
            Your entire learning journey, in one place — find the right tutor,
            book a free demo, learn 1-on-1, and track progress with Guru AI.
          </p>
        </div>

        {/* Horizontal Tab Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "clamp(28px, 4vw, 44px)",
          }}
        >
          <div
            role="tablist"
            aria-label="Learning journey steps"
            style={{
              display: "inline-flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: 6,
              padding: 6,
              borderRadius: 999,
              background: "var(--pl-mist)",
              border: "1px solid var(--pl-line)",
            }}
          >
            {STEPS.map((step, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={step.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goTo(idx)}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "9px 18px",
                    borderRadius: 999,
                    border: isActive
                      ? "1px solid var(--pl-line)"
                      : "1px solid transparent",
                    background: isActive ? "var(--pl-paper)" : "transparent",
                    color: isActive ? "var(--pl-ink)" : "var(--pl-ink-soft)",
                    fontWeight: isActive ? 600 : 500,
                    fontSize: "0.875rem",
                    cursor: "pointer",
                    boxShadow: isActive
                      ? "0 2px 10px rgba(35, 28, 38, 0.06)"
                      : "none",
                    transition:
                      "background 0.25s ease, color 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
                  }}
                >
                  <span
                    style={{
                      color: isActive
                        ? "var(--pl-honey-deep)"
                        : "var(--pl-ink-faint)",
                      display: "inline-flex",
                      transition: "color 0.25s ease",
                    }}
                  >
                    {step.icon}
                  </span>
                  <span>{step.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Horizontal Sliding + Scrollable/Draggable Showcase Carousel */}
      <div
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        style={{
          position: "relative",
          width: "100%",
          overflow: "hidden",
          paddingBlock: 8,
          touchAction: "pan-y",
          cursor: isDragging ? "grabbing" : "grab",
          userSelect: "none",
        }}
      >
        <div
          className="flow-track"
          style={{
            display: "flex",
            alignItems: "stretch",
            gap: "var(--flow-gap, 24px)",
            transform: `translateX(calc(50% - var(--flow-card-w, 720px) / 2 - ${activeIdx} * (var(--flow-card-w, 720px) + var(--flow-gap, 24px)) + ${dragOffset}px))`,
            transition: isDragging
              ? "none"
              : "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
            willChange: "transform",
          }}
        >
          {STEPS.map((step, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={step.id}
                onClick={() => {
                  if (!isActive && Math.abs(dragOffset) < 6) goTo(idx);
                }}
                style={{
                  flex: "0 0 var(--flow-card-w, 720px)",
                  borderRadius: 22,
                  border: `1px solid ${
                    isActive ? "var(--pl-line)" : "rgba(228, 225, 221, 0.7)"
                  }`,
                  background: "var(--pl-mist)",
                  padding: "clamp(12px, 1.8vw, 20px)",
                  boxShadow: isActive
                    ? "0 24px 60px rgba(35, 28, 38, 0.09)"
                    : "0 8px 24px rgba(35, 28, 38, 0.03)",
                  opacity: isActive ? 1 : 0.48,
                  transform: isActive ? "scale(1)" : "scale(0.96)",
                  cursor: isActive ? "grab" : "pointer",
                  transition:
                    "opacity 0.5s ease, transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.5s ease",
                }}
              >
                <div
                  style={{
                    borderRadius: 14,
                    overflow: "hidden",
                    background: "var(--pl-paper)",
                    border: "1px solid var(--pl-line)",
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={step.img}
                    alt={step.imgAlt}
                    loading="lazy"
                    draggable={false}
                    style={{
                      display: "block",
                      width: "100%",
                      height: "auto",
                      aspectRatio: "16 / 9",
                      objectFit: "cover",
                      pointerEvents: "none",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Horizontal slide controls + Active Step Details + CTA */}
      <div className="pl-container">
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            marginTop: 18,
          }}
        >
          <button
            type="button"
            onClick={() => goTo(activeIdx - 1)}
            disabled={activeIdx === 0}
            aria-label="Previous step"
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              border: "1px solid var(--pl-line)",
              background: "var(--pl-paper)",
              color: "var(--pl-ink)",
              display: "grid",
              placeItems: "center",
              cursor: activeIdx === 0 ? "not-allowed" : "pointer",
              opacity: activeIdx === 0 ? 0.35 : 1,
              transition: "opacity 0.2s ease, border-color 0.2s ease",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            {STEPS.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => goTo(idx)}
                aria-label={`Go to ${s.tabLabel}`}
                style={{
                  width: idx === activeIdx ? 22 : 7,
                  height: 7,
                  borderRadius: 999,
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  background:
                    idx === activeIdx
                      ? "var(--pl-honey-deep)"
                      : "var(--pl-line)",
                  transition: "width 0.3s ease, background 0.3s ease",
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => goTo(activeIdx + 1)}
            disabled={activeIdx === STEPS.length - 1}
            aria-label="Next step"
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              border: "1px solid var(--pl-line)",
              background: "var(--pl-paper)",
              color: "var(--pl-ink)",
              display: "grid",
              placeItems: "center",
              cursor: activeIdx === STEPS.length - 1 ? "not-allowed" : "pointer",
              opacity: activeIdx === STEPS.length - 1 ? 0.35 : 1,
              transition: "opacity 0.2s ease, border-color 0.2s ease",
            }}
          >
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <div
          style={{
            maxWidth: 720,
            marginInline: "auto",
            marginTop: "clamp(20px, 3vw, 28px)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
            }}
          >
            <span
              style={{
                fontFamily: '"Season Mix", Georgia, serif',
                fontSize: "1.125rem",
                color: "var(--pl-honey-deep)",
              }}
            >
              {activeStep.n}
            </span>
            <h3
              style={{
                margin: 0,
                fontFamily: '"Season Mix", Georgia, serif',
                fontWeight: 400,
                fontSize: "clamp(1.3rem, 2.2vw, 1.65rem)",
                letterSpacing: "-0.02em",
                color: "var(--pl-ink)",
              }}
            >
              {activeStep.title}
            </h3>
          </div>

          <p
            className="pl-body"
            style={{
              margin: 0,
              fontSize: "0.975rem",
              maxWidth: "56ch",
            }}
          >
            {activeStep.desc}
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: 16,
              marginTop: 6,
            }}
          >
            <Link href={activeStep.ctaHref} className="pl-btn">
              {activeStep.ctaLabel}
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
            </Link>
            <Link href="/how-it-works" className="pl-btn-link">
              See the full journey
            </Link>
          </div>
        </div>
      </div>

      <style>{`
        .flow-track {
          --flow-card-w: min(760px, 76vw);
          --flow-gap: 24px;
        }
        @media (max-width: 768px) {
          .flow-track {
            --flow-card-w: 86vw;
            --flow-gap: 14px;
          }
        }
      `}</style>
    </section>
  );
}
