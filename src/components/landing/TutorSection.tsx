import React from "react";
import Link from "next/link";

const PERKS = [
  "Students come directly to you",
  "Teach on your own hours, from home",
  "Weekly, on-time payments",
  "Reach learners across India and abroad",
];

export default function TutorSection() {
  return (
    <section id="teach" className="pl pl-section">
      <div className="pl-container">
        <div className="grid md:grid-cols-12 gap-10 md:gap-14 items-center">
          {/* ── Content ── */}
          <div className="md:col-span-6 flex flex-col items-start gap-5 order-2 md:order-1">
            <p className="pl-kicker" style={{ margin: 0, color: "var(--pl-honey-deep)" }}>
              For tutors
            </p>
            <h2
              className="pl-display"
              style={{ margin: 0, fontSize: "clamp(1.75rem, 3.1vw, 2.65rem)", maxWidth: "18ch" }}
            >
              Teach what you love, on your own terms.
            </h2>
            <p className="pl-body" style={{ margin: 0, fontSize: "1.0625rem", maxWidth: "46ch" }}>
              Earn by sharing your expertise with students who genuinely want to
              learn. Sign up, verify your credentials once, and start tutoring
              online with HomeGuru.
            </p>

            <ul
              className="pl-body"
              style={{
                margin: 0,
                padding: 0,
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: 10,
              }}
            >
              {PERKS.map((perk) => (
                <li key={perk} style={{ display: "flex", alignItems: "baseline", gap: 12 }}>
                  <span
                    aria-hidden="true"
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: 999,
                      background: "var(--pl-honey-deep)",
                      flexShrink: 0,
                      transform: "translateY(-1px)",
                    }}
                  />
                  {perk}
                </li>
              ))}
            </ul>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <Link href="/become-a-tutor" className="pl-btn">
                Become a tutor
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
              <Link href="/teach" className="pl-btn pl-btn-ghost">
                How it works
              </Link>
            </div>
          </div>

          {/* ── Image in a paint canvas ── */}
          <div className="md:col-span-6 order-1 md:order-2">
            <div
              style={{
                position: "relative",
                borderRadius: 20,
                padding: "clamp(14px, 2vw, 22px)",
                backgroundImage: "url(/bg-paint-honey.webp)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                border: "1px solid rgba(255,255,255,0.7)",
                boxShadow: "0 24px 64px rgba(35,28,38,0.16)",
              }}
            >
              <div
                style={{
                  borderRadius: 14,
                  overflow: "hidden",
                  background: "rgba(255,255,255,0.55)",
                  padding: 7,
                  border: "1px solid rgba(255,255,255,0.7)",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.12)",
                  backdropFilter: "blur(4px)",
                  WebkitBackdropFilter: "blur(4px)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/tutor.png"
                  alt="A HomeGuru tutor in an online session"
                  loading="lazy"
                  style={{ display: "block", width: "100%", height: "auto", borderRadius: 9 }}
                />
              </div>

              {/* floating payout tag */}
              <div
                className="pl-tag"
                style={{ position: "absolute", right: "clamp(10px, 2vw, 22px)", bottom: -16, zIndex: 3, background: "var(--pl-paper)" }}
              >
                <span className="pl-tag-dot" />
                <strong>Payouts weekly</strong> · on time
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
