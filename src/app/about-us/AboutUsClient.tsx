"use client";

import React, { useEffect, useRef } from "react";

/* ─────────────────────────────────────────
   Minimal intersection-observer hook for
   fade-in-up scroll animations
───────────────────────────────────────── */
function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(28px)";
    el.style.transition = "opacity 0.75s cubic-bezier(0.2,0.64,0.21,1), transform 0.75s cubic-bezier(0.2,0.64,0.21,1)";
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

/* ─────────────────────────────────────────
   Pillars data — What We Do section
───────────────────────────────────────── */
const PILLARS = [
  {
    n: "01",
    title: "Right Match, Not Random Match",
    body: "Every student is paired with a tutor who fits their learning style and needs — not just whoever is available.",
  },
  {
    n: "02",
    title: "One-on-One Learning",
    body: "Focused attention that helps students truly understand, not just memorise. No batches, no noise.",
  },
  {
    n: "03",
    title: "Global Access",
    body: "Learn from quality tutors across different regions, without geographical limitations.",
  },
  {
    n: "04",
    title: "Beyond Academics",
    body: "From school subjects to real-world skills, everything in one place — languages, coding, music and more.",
  },
];

/* ─────────────────────────────────────────
   Reveal wrapper component
───────────────────────────────────────── */
function Reveal({ children, delay = 0, style = {} }: { children: React.ReactNode; delay?: number; style?: React.CSSProperties }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = `opacity 0.75s ${delay}s cubic-bezier(0.2,0.64,0.21,1), transform 0.75s ${delay}s cubic-bezier(0.2,0.64,0.21,1)`;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          obs.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return <div ref={ref} style={style}>{children}</div>;
}

/* ─────────────────────────────────────────
   Main component
───────────────────────────────────────── */
export default function AboutUsClient() {
  const heroRef = useRef<HTMLElement>(null);

  // Hero entrance
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    el.style.opacity = "0";
    el.style.transform = "translateY(14px)";
    el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      })
    );
  }, []);

  return (
    <main style={{ fontFamily: "Matter, sans-serif", background: "var(--pl-paper)", color: "var(--pl-ink)" }}>

      {/* ═══════════════════════════════════════════════════════
          1. HERO
          Full-width editorial statement
      ═══════════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        aria-labelledby="about-hero-title"
        style={{
          position: "relative",
          paddingTop: "clamp(80px, 14vw, 160px)",
          paddingBottom: "clamp(64px, 8vw, 112px)",
          paddingInline: 24,
          borderBottom: "1px solid var(--pl-line)",
          overflow: "hidden",
        }}
      >
        {/* Background paint wash */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url(/paint-honey.webp)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.07,
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: 1160, marginInline: "auto", position: "relative" }}>
          <div style={{ maxWidth: 820 }}>
            <p style={{
              margin: "0 0 20px",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--pl-ink-faint)",
            }}>
              About HomeGuru
            </p>

            <h1
              id="about-hero-title"
              style={{
                margin: "0 0 24px",
                fontFamily: '"Season Mix", Georgia, serif',
                fontWeight: 400,
                fontSize: "clamp(2.4rem, 5.5vw, 4.4rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "var(--pl-ink)",
              }}
            >
              Every student deserves<br />
              the right teacher.
            </h1>

            <p style={{
              margin: 0,
              fontSize: "clamp(1.0625rem, 1.8vw, 1.25rem)",
              lineHeight: 1.7,
              color: "var(--pl-ink-soft)",
              maxWidth: 580,
            }}>
              For years, that connection has been left to chance.
              We started HomeGuru to change that.
            </p>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════
          2. ORIGIN STORY
          Asymmetric editorial layout: text left, stat right
      ═══════════════════════════════════════════════════════ */}
      <section
        style={{
          paddingBlock: "clamp(72px, 10vw, 128px)",
          paddingInline: 24,
          borderBottom: "1px solid var(--pl-line)",
        }}
      >
        <div style={{ maxWidth: 1160, marginInline: "auto" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1.4fr) minmax(0, 0.6fr)",
              gap: "clamp(40px, 6vw, 96px)",
              alignItems: "start",
            }}
            className="about-story-grid"
          >
            {/* Story text */}
            <Reveal>
              <p style={{
                margin: "0 0 16px",
                fontSize: "0.75rem",
                fontWeight: 600,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--pl-ink-faint)",
              }}>
                Our Story
              </p>

              <h2 style={{
                margin: "0 0 32px",
                fontFamily: '"Season Mix", Georgia, serif',
                fontWeight: 400,
                fontSize: "clamp(1.75rem, 3vw, 2.6rem)",
                lineHeight: 1.1,
                letterSpacing: "-0.025em",
                color: "var(--pl-ink)",
              }}>
                Built on three decades<br />of experience.
              </h2>

              <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                <p style={{ margin: 0, fontSize: "1.0625rem", lineHeight: 1.75, color: "var(--pl-ink-soft)" }}>
                  After spending over three decades in education, Vikram Ahuja saw the same pattern
                  repeat. Students trying harder, yet not moving forward. Not because they lacked
                  ability, but because they lacked the right guidance.
                </p>
                <p style={{ margin: 0, fontSize: "1.0625rem", lineHeight: 1.75, color: "var(--pl-ink-soft)" }}>
                  He understood something simple, yet powerful. When the match is right,
                  everything changes. That belief led to the creation of HomeGuru.
                </p>
                <p style={{ margin: 0, fontSize: "1.0625rem", lineHeight: 1.75, color: "var(--pl-ink-soft)" }}>
                  Now, with his son Vansh Ahuja joining him, the vision has grown stronger and
                  sharper. Bringing together decades of experience and a new-age approach to
                  technology, they are building HomeGuru into a global learning platform designed
                  for how students actually learn.
                </p>
              </div>
            </Reveal>

            {/* Pull quote / stat */}
            <Reveal delay={0.15}>
              <div
                style={{
                  position: "sticky",
                  top: 100,
                  borderLeft: "3px solid var(--pl-honey)",
                  paddingLeft: 28,
                }}
              >
                <p style={{
                  margin: "0 0 16px",
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontWeight: 400,
                  fontSize: "clamp(1.5rem, 2.5vw, 2.1rem)",
                  lineHeight: 1.2,
                  letterSpacing: "-0.02em",
                  color: "var(--pl-ink)",
                }}>
                  &ldquo;When the match is right, everything changes.&rdquo;
                </p>
                <p style={{
                  margin: 0,
                  fontSize: "0.8125rem",
                  color: "var(--pl-honey-deep)",
                  fontWeight: 600,
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                }}>
                  — Vikram Ahuja, Founder
                </p>

                <div style={{ marginTop: 40, paddingTop: 32, borderTop: "1px solid var(--pl-line)" }}>
                  <p style={{
                    margin: "0 0 4px",
                    fontFamily: '"Season Mix", Georgia, serif',
                    fontSize: "2.8rem",
                    fontWeight: 400,
                    letterSpacing: "-0.03em",
                    lineHeight: 1,
                    color: "var(--pl-ink)",
                  }}>
                    30+
                  </p>
                  <p style={{ margin: 0, fontSize: "0.8125rem", color: "var(--pl-ink-faint)", lineHeight: 1.5 }}>
                    Years of education experience behind HomeGuru&apos;s founding vision
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .about-story-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ═══════════════════════════════════════════════════════
          3. FOUNDERS
          Portrait + editorial bio layout
      ═══════════════════════════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          paddingBlock: "clamp(72px, 10vw, 128px)",
          paddingInline: 24,
          borderBottom: "1px solid var(--pl-line)",
          overflow: "hidden",
          background: "var(--pl-mist)",
        }}
      >
        {/* Background paint */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url(/paint-rose.webp)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.07,
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: 1160, marginInline: "auto", position: "relative" }}>
          <Reveal>
            <p style={{
              margin: "0 0 12px",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--pl-ink-faint)",
            }}>
              Leadership
            </p>
            <h2 style={{
              margin: "0 0 48px",
              fontFamily: '"Season Mix", Georgia, serif',
              fontWeight: 400,
              fontSize: "clamp(1.75rem, 3vw, 2.6rem)",
              lineHeight: 1.1,
              letterSpacing: "-0.025em",
              color: "var(--pl-ink)",
              maxWidth: 480,
            }}>
              Our Founders
            </h2>
          </Reveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
              gap: "clamp(24px, 4vw, 48px)",
              alignItems: "start",
            }}
            className="founders-grid"
          >
            {/* Founders portrait */}
            <Reveal delay={0.1}>
              <div
                style={{
                  borderRadius: 20,
                  overflow: "hidden",
                  border: "1px solid rgba(255,255,255,0.7)",
                  boxShadow: "0 24px 56px rgba(35,28,38,0.10)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/founders.jpeg"
                  alt="Vikram Ahuja and Vansh Ahuja — Co-founders of HomeGuru"
                  style={{ display: "block", width: "100%", height: "auto", objectFit: "cover" }}
                />
              </div>
            </Reveal>

            {/* Founder bios */}
            <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
              <Reveal delay={0.15}>
                <p style={{
                  margin: "0 0 32px",
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontWeight: 400,
                  fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
                  lineHeight: 1.5,
                  letterSpacing: "-0.015em",
                  color: "var(--pl-ink)",
                }}>
                  A shared mission. A generational vision. One goal.
                </p>
              </Reveal>

              {/* Vikram */}
              <Reveal delay={0.2}>
                <div style={{ paddingTop: 24, borderTop: "1px solid var(--pl-line)" }}>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
                    <h3 style={{
                      margin: 0,
                      fontFamily: '"Season Mix", Georgia, serif',
                      fontWeight: 400,
                      fontSize: "1.3rem",
                      letterSpacing: "-0.02em",
                      color: "var(--pl-ink)",
                    }}>
                      Vikram Ahuja
                    </h3>
                    <span style={{
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--pl-honey-deep)",
                    }}>
                      Founder · 30+ years in Education
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: "0.9375rem", lineHeight: 1.7, color: "var(--pl-ink-soft)" }}>
                    After spending over three decades working in education, Vikram saw the same
                    pattern repeat across classrooms and tutoring centres — students struggling not
                    for lack of effort, but for lack of the right match. That conviction became
                    the founding principle of HomeGuru.
                  </p>
                </div>
              </Reveal>

              {/* Vansh */}
              <Reveal delay={0.25}>
                <div style={{ paddingTop: 24, borderTop: "1px solid var(--pl-line)" }}>
                  <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
                    <h3 style={{
                      margin: 0,
                      fontFamily: '"Season Mix", Georgia, serif',
                      fontWeight: 400,
                      fontSize: "1.3rem",
                      letterSpacing: "-0.02em",
                      color: "var(--pl-ink)",
                    }}>
                      Vansh Ahuja
                    </h3>
                    <span style={{
                      fontSize: "0.75rem",
                      fontWeight: 600,
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      color: "var(--pl-honey-deep)",
                    }}>
                      Co-Founder · Technology &amp; Product
                    </span>
                  </div>
                  <p style={{ margin: 0, fontSize: "0.9375rem", lineHeight: 1.7, color: "var(--pl-ink-soft)" }}>
                    Vansh joined HomeGuru bringing a new-age approach to technology and product
                    thinking. Together, he and Vikram are shaping HomeGuru into a global learning
                    platform — one that is designed for how students actually learn, not how
                    institutions traditionally teach.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        <style>{`
          @media (max-width: 768px) {
            .founders-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ═══════════════════════════════════════════════════════
          4. WHAT WE DO
          Numbered editorial list — Plenora flow-step pattern
      ═══════════════════════════════════════════════════════ */}
      <section
        style={{
          paddingBlock: "clamp(72px, 10vw, 128px)",
          paddingInline: 24,
          borderBottom: "1px solid var(--pl-line)",
        }}
      >
        <div style={{ maxWidth: 1160, marginInline: "auto" }}>

          <Reveal>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "minmax(0, 0.9fr) minmax(0, 1.1fr)",
                gap: "clamp(32px, 5vw, 80px)",
                marginBottom: "clamp(48px, 6vw, 80px)",
                alignItems: "end",
              }}
              className="what-we-do-header"
            >
              <div>
                <p style={{
                  margin: "0 0 12px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--pl-ink-faint)",
                }}>
                  What We Do
                </p>
                <h2 style={{
                  margin: 0,
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontWeight: 400,
                  fontSize: "clamp(1.75rem, 3vw, 2.6rem)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.025em",
                  color: "var(--pl-ink)",
                }}>
                  Learning that&apos;s personal,<br />not one-size-fits-all.
                </h2>
              </div>
              <p style={{
                margin: 0,
                fontSize: "1.0625rem",
                lineHeight: 1.75,
                color: "var(--pl-ink-soft)",
              }}>
                HomeGuru connects students with tutors who are right for them, not just available.
                Through one-on-one learning, we create experiences that are personal, focused, and
                built around the student. Across academics, languages, and skills, HomeGuru makes
                learning more effective, more human, and more meaningful.
              </p>
            </div>
          </Reveal>

          {/* Four pillars */}
          <div>
            {PILLARS.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.08}>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "80px 1fr 1fr",
                    gap: "clamp(16px, 3vw, 48px)",
                    alignItems: "start",
                    paddingBlock: "clamp(28px, 3.5vw, 40px)",
                    borderTop: "1px solid var(--pl-line)",
                  }}
                  className="pillar-row"
                >
                  <span style={{
                    fontFamily: '"Season Mix", Georgia, serif',
                    fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
                    lineHeight: 1,
                    color: i % 2 === 0 ? "var(--pl-honey-deep)" : "var(--pl-ink-faint)",
                    opacity: i % 2 === 0 ? 0.9 : 0.4,
                  }}>
                    {p.n}
                  </span>
                  <h3 style={{
                    margin: 0,
                    fontFamily: '"Season Mix", Georgia, serif',
                    fontWeight: 400,
                    fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)",
                    lineHeight: 1.2,
                    letterSpacing: "-0.02em",
                    color: "var(--pl-ink)",
                    paddingTop: 4,
                  }}>
                    {p.title}
                  </h3>
                  <p style={{
                    margin: 0,
                    fontSize: "0.9375rem",
                    lineHeight: 1.7,
                    color: "var(--pl-ink-soft)",
                    paddingTop: 4,
                  }}>
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
            <div style={{ borderTop: "1px solid var(--pl-line)" }} />
          </div>
        </div>

        <style>{`
          @media (max-width: 900px) {
            .what-we-do-header { grid-template-columns: 1fr !important; }
          }
          @media (max-width: 640px) {
            .pillar-row { grid-template-columns: 48px 1fr !important; }
            .pillar-row p { grid-column: 2 / -1; }
          }
        `}</style>
      </section>

      {/* ═══════════════════════════════════════════════════════
          5. VISION
          Full-width typographic statement + paint bg
      ═══════════════════════════════════════════════════════ */}
      <section
        style={{
          position: "relative",
          paddingBlock: "clamp(80px, 12vw, 144px)",
          paddingInline: 24,
          overflow: "hidden",
          borderBottom: "1px solid var(--pl-line)",
        }}
      >
        {/* Paint background */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url(/bg-paint-amber.webp)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.1,
            pointerEvents: "none",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(244,243,241,0.75)",
            pointerEvents: "none",
          }}
        />

        <div style={{ maxWidth: 1160, marginInline: "auto", position: "relative" }}>
          <Reveal>
            <p style={{
              margin: "0 0 20px",
              fontSize: "0.75rem",
              fontWeight: 600,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "var(--pl-ink-faint)",
            }}>
              Our Vision
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <h2 style={{
              margin: "0 0 40px",
              fontFamily: '"Season Mix", Georgia, serif',
              fontWeight: 400,
              fontSize: "clamp(2rem, 4.5vw, 3.8rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              color: "var(--pl-ink)",
              maxWidth: 820,
            }}>
              A world where no student feels lost. Where learning is not standardised, but personalised.
            </h2>
          </Reveal>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(32px, 5vw, 72px)",
              borderTop: "1px solid var(--pl-line)",
              paddingTop: "clamp(32px, 4vw, 56px)",
            }}
            className="vision-grid"
          >
            <Reveal delay={0.15}>
              <p style={{ margin: 0, fontSize: "1.0625rem", lineHeight: 1.75, color: "var(--pl-ink-soft)" }}>
                Where finding the right teacher is not difficult, it&apos;s natural. Because when
                the foundation is right, everything that follows becomes stronger.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <p style={{ margin: 0, fontSize: "1.0625rem", lineHeight: 1.75, color: "var(--pl-ink-soft)" }}>
                When a student meets the right mentor, it doesn&apos;t just improve learning —
                it transforms it. That is the world we are working to build, one match at a time.
              </p>
            </Reveal>
          </div>
        </div>

        <style>{`
          @media (max-width: 640px) {
            .vision-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </section>

      {/* ═══════════════════════════════════════════════════════
          6. CLOSING CTA
          Warm, editorial — not generic
      ═══════════════════════════════════════════════════════ */}
      <section
        style={{
          paddingBlock: "clamp(72px, 10vw, 128px)",
          paddingInline: 24,
        }}
      >
        <div style={{ maxWidth: 1160, marginInline: "auto" }}>
          <Reveal>
            <div
              style={{
                position: "relative",
                borderRadius: 22,
                padding: "clamp(48px, 6vw, 88px) clamp(28px, 5vw, 72px)",
                overflow: "hidden",
                border: "1px solid var(--pl-line)",
              }}
            >
              {/* paint bg */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  backgroundImage: "url(/paint-honey.webp)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  opacity: 0.12,
                }}
              />
              <div
                aria-hidden="true"
                style={{ position: "absolute", inset: 0, background: "rgba(255,251,245,0.65)" }}
              />

              <div style={{ position: "relative", maxWidth: 580 }}>
                <p style={{
                  margin: "0 0 16px",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--pl-honey-deep)",
                }}>
                  Start Today
                </p>
                <h2 style={{
                  margin: "0 0 16px",
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontWeight: 400,
                  fontSize: "clamp(1.75rem, 3vw, 2.6rem)",
                  lineHeight: 1.1,
                  letterSpacing: "-0.025em",
                  color: "var(--pl-ink)",
                }}>
                  Find your Tutor.
                </h2>
                <p style={{
                  margin: "0 0 32px",
                  fontSize: "1.0625rem",
                  lineHeight: 1.7,
                  color: "var(--pl-ink-soft)",
                }}>
                  The right guidance is closer than you think. Join thousands of students
                  learning with the right tutor.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
                  <a
                    href="/find-tutor"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      padding: "13px 26px",
                      borderRadius: 999,
                      background: "var(--pl-ink)",
                      color: "var(--pl-paper)",
                      fontFamily: "Matter, sans-serif",
                      fontWeight: 600,
                      fontSize: "0.9375rem",
                      textDecoration: "none",
                      transition: "background 0.2s",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "#3a313f")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.background = "var(--pl-ink)")}
                  >
                    Find your Tutor
                    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                  <a
                    href="/become-a-tutor"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      padding: "13px 26px",
                      borderRadius: 999,
                      border: "1px solid var(--pl-line)",
                      background: "rgba(255,255,255,0.7)",
                      color: "var(--pl-ink)",
                      fontFamily: "Matter, sans-serif",
                      fontWeight: 600,
                      fontSize: "0.9375rem",
                      textDecoration: "none",
                      transition: "border-color 0.2s",
                    }}
                    onMouseEnter={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--pl-ink-faint)")}
                    onMouseLeave={(e) => ((e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--pl-line)")}
                  >
                    Become a Tutor
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

    </main>
  );
}
