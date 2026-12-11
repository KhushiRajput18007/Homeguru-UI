"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

const STEPS = [
  {
    id: "find",
    n: "01",
    title: "Find your perfect tutor in minutes",
    desc: "Browse 10,000+ verified tutors by subject, board, budget and city. Read reviews, check availability, and pick the right fit — or let us match one for you.",
    img: "/findtutor.png",
    imgAlt: "Browsing verified tutors by subject and board",
  },
  {
    id: "book",
    n: "02",
    title: "Schedule a free demo, no commitment",
    desc: "Pick a time that works and meet your tutor before you commit. The first session is always free, with no credit card required, and you can switch tutors anytime.",
    img: "/bookdemo.png",
    imgAlt: "Booking a free demo session",
  },
  {
    id: "sessions",
    n: "03",
    title: "Private live classes, zero distractions",
    desc: "Every session is just you and your tutor — HD video calls, shared whiteboard, and screen sharing built for focused, effective learning.",
    img: "/videocall-new.png",
    imgAlt: "A live 1-on-1 video session",
  },
  {
    id: "ai",
    n: "04",
    title: "Practise, revise and keep score",
    desc: "Guru AI predicts exam patterns, sets adaptive practice between sessions, builds smart revision schedules, and keeps progress visible to you and your parents.",
    img: "/guruaislide.png",
    imgAlt: "Guru AI practice and progress tracking",
  },
] as const;

export default function FlowSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  /* Sync active step with scroll position (matches Brik sticky scroll showcase) */
  useEffect(() => {
    let rafId = 0;

    const updateActiveOnScroll = () => {
      rafId = 0;
      const viewportCenter = window.innerHeight * 0.44;
      let closestIdx = 0;
      let closestDist = Infinity;

      stepRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height * 0.5;
        const dist = Math.abs(elCenter - viewportCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIdx(closestIdx);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(updateActiveOnScroll);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    updateActiveOnScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="flow"
      className="pl"
      style={{
        background: "var(--pl-paper)",
        borderTop: "1px solid rgba(17, 17, 17, 0.08)",
        borderBottom: "1px solid rgba(17, 17, 17, 0.08)",
        paddingBlock: "clamp(64px, 8vw, 108px)",
        overflowX: "clip",
      }}
    >
      <div
        style={{
          maxWidth: 1380,
          marginInline: "auto",
          paddingInline: "clamp(24px, 5vw, 72px)",
        }}
      >
        {/* ── Top Header Row (Left kicker + headline, Right CTA button) ── */}
        <div
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6"
          style={{
            paddingBottom: "clamp(28px, 3.5vw, 44px)",
            marginBottom: "clamp(28px, 3.5vw, 44px)",
            borderBottom: "1px solid rgba(17, 17, 17, 0.08)",
          }}
        >
          <div>
            <p
              style={{
                margin: 0,
                marginBottom: 14,
                fontFamily:
                  'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
                fontSize: "0.6875rem",
                fontWeight: 500,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#555555",
                lineHeight: 1.2,
              }}
            >
              How it works
            </p>
            <h2
              style={{
                margin: 0,
                fontFamily:
                  'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
                fontWeight: 400,
                fontSize: "clamp(2.1rem, 4vw, 3.25rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.035em",
                color: "#111111",
              }}
            >
              From first search to first A+.
            </h2>
          </div>

          <Link
            href="/find-tutor"
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "13px 26px",
              borderRadius: 6,
              background: "#111111",
              color: "#ffffff",
              fontFamily:
                'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
              fontSize: "0.875rem",
              fontWeight: 500,
              textDecoration: "none",
              whiteSpace: "nowrap",
              alignSelf: "flex-start",
              transition: "background 0.2s ease, transform 0.2s ease",
            }}
            className="sm:self-end hover:opacity-90"
          >
            Find a Tutor
          </Link>
        </div>

        {/* ── Two-Column Split: Sticky Left Preview + Scrolling Right Steps ── */}
        <div
          className="grid grid-cols-1 lg:grid-cols-12 items-start"
          style={{
            gap: "clamp(32px, 5vw, 72px)",
          }}
        >
          {/* Left Sticky Showcase Frame (desktop) */}
          <div
            className="hidden lg:block lg:col-span-7 lg:sticky"
            style={{
              top: 88,
            }}
          >
            <div
              style={{
                background: "#f4f4f3",
                border: "1px solid rgba(17, 17, 17, 0.08)",
                borderRadius: 4,
                paddingBlock: "clamp(48px, 7.5vw, 108px)",
                paddingInline: "clamp(24px, 3.8vw, 52px)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  maxWidth: 620,
                  aspectRatio: "16 / 10",
                  borderRadius: 8,
                  overflow: "hidden",
                  background: "#ffffff",
                  border: "1px solid rgba(17, 17, 17, 0.09)",
                  boxShadow: "0 18px 44px rgba(17, 17, 17, 0.07)",
                }}
              >
                {STEPS.map((step, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={step.id}
                      src={step.img}
                      alt={step.imgAlt}
                      loading={idx === 0 ? "eager" : "lazy"}
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        opacity: isActive ? 1 : 0,
                        transform: isActive ? "scale(1)" : "scale(0.985)",
                        transition:
                          "opacity 0.45s cubic-bezier(0.22, 1, 0.36, 1), transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
                        pointerEvents: "none",
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Vertical Steps Column */}
          <div
            className="lg:col-span-5"
            style={{
              display: "flex",
              flexDirection: "column",
              paddingLeft: "clamp(0px, 1.5vw, 20px)",
            }}
          >
            {STEPS.map((step, idx) => {
              const isActive = idx === activeIdx;
              const isLast = idx === STEPS.length - 1;
              return (
                <div
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onClick={() => setActiveIdx(idx)}
                  className="flow-step-item"
                  style={{
                    cursor: "pointer",
                    opacity: isActive ? 1 : 0.48,
                    paddingTop: idx === 0 ? "clamp(8px, 1.5vw, 18px)" : "clamp(32px, 4.5vw, 56px)",
                    paddingBottom: isLast ? "clamp(16px, 2vw, 32px)" : "clamp(32px, 4.5vw, 56px)",
                    borderBottom: isLast ? "none" : "1px solid rgba(17, 17, 17, 0.08)",
                    transition: "opacity 0.35s ease",
                  }}
                >
                  <p
                    style={{
                      margin: 0,
                      marginBottom: 14,
                      fontFamily:
                        'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                      fontSize: "0.8125rem",
                      letterSpacing: "0.08em",
                      color: isActive ? "#111111" : "#6b6b6b",
                      fontWeight: 500,
                      transition: "color 0.3s ease",
                    }}
                  >
                    [ {step.n} ]
                  </p>

                  <h3
                    style={{
                      margin: 0,
                      marginBottom: 14,
                      fontFamily:
                        'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
                      fontWeight: 400,
                      fontSize: "clamp(1.75rem, 2.7vw, 2.45rem)",
                      lineHeight: 1.12,
                      letterSpacing: "-0.03em",
                      color: "#111111",
                    }}
                  >
                    {step.title}
                  </h3>

                  <p
                    style={{
                      margin: 0,
                      fontFamily:
                        'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
                      fontSize: "0.9375rem",
                      lineHeight: 1.55,
                      color: "#6b6b6b",
                      maxWidth: "40ch",
                    }}
                  >
                    {step.desc}
                  </p>

                  {/* Mobile-only step preview image */}
                  <div
                    className="lg:hidden mt-5"
                    style={{
                      background: "#f4f4f3",
                      border: "1px solid rgba(17, 17, 17, 0.08)",
                      borderRadius: 6,
                      padding: 14,
                    }}
                  >
                    <div
                      style={{
                        borderRadius: 6,
                        overflow: "hidden",
                        background: "#ffffff",
                        border: "1px solid rgba(17, 17, 17, 0.09)",
                        aspectRatio: "16 / 10",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={step.img}
                        alt={step.imgAlt}
                        loading="lazy"
                        style={{
                          display: "block",
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          .flow-step-item {
            opacity: 1 !important;
          }
        }
      `}</style>
    </section>
  );
}
