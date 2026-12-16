"use client";

import React, { useState } from "react";

const FAQS = [
  {
    q: "What does a session cost?",
    a: "Tutors set their own rates, typically ₹500–2,000 per session depending on subject, level and experience. Rates are visible on each profile, the first demo class is free, and flexible packages are available for long-term learning.",
  },
  {
    q: "What if the tutor isn't the right fit?",
    a: "Tell us — after the demo or any time later — and we'll match you with another verified tutor at no extra cost. There's no lock-in, so you only continue when you're happy.",
  },
  {
    q: "How are the tutors verified?",
    a: "Every tutor goes through identity verification, educational background checks, a qualification test, a teaching demo evaluation, and continuous performance monitoring before going live on the platform.",
  },
  {
    q: "What do I need to join a class?",
    a: "A laptop, tablet or phone with a stable internet connection. Classes run on HomeGuru with HD video, a shared whiteboard and screen sharing built in — nothing extra to install or buy.",
  },
  {
    q: "How do I become a tutor on HomeGuru?",
    a: "Sign up, complete your profile, upload ID verification, pass a qualification test, and pay a one-time ₹599 (incl. GST) listing fee valid for 365 days. Once approved, your profile goes live and student enquiries start coming in.",
  },
  {
    q: "When and how do tutors get paid?",
    a: "Payments for completed sessions are processed weekly, with any platform commission deducted per session. All sessions and payments run through HomeGuru.",
  },
  {
    q: "How can I contact HomeGuru?",
    a: "Call or WhatsApp us at 90019 90019, email support@homeguruworld.com, or visit www.homeguruworld.com. We're happy to help with anything.",
  },
];

export default function FaqSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="pl pl-section" style={{ background: "var(--pl-paper)" }}>
      <div className="pl-container">
        <div className="grid md:grid-cols-12 gap-10 md:gap-14">
          {/* left column, sticky */}
          <div className="md:col-span-5">
            <div style={{ position: "sticky", top: 112 }}>
              <p className="pl-kicker" style={{ margin: 0, marginBottom: 18 }}>
                FAQ
              </p>
              <h2
                className="pl-display"
                style={{ margin: 0, fontSize: "clamp(1.75rem, 3.1vw, 2.65rem)" }}
              >
                Questions we hear often.
              </h2>
              <p className="pl-body" style={{ margin: "18px 0 0", fontSize: "1rem" }}>
                Something else on your mind?{" "}
                <a href="mailto:support@homeguruworld.com" className="pl-btn-link">
                  Talk to us
                </a>
              </p>
            </div>
          </div>

          {/* right column, accordion */}
          <div className="md:col-span-7">
            {FAQS.map((item, idx) => {
              const isOpen = open === idx;
              return (
                <div
                  key={item.q}
                  style={{
                    borderTop: "1px solid var(--pl-line)",
                    borderBottom:
                      idx === FAQS.length - 1 ? "1px solid var(--pl-line)" : undefined,
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={`pl-faq-a-${idx}`}
                    id={`pl-faq-q-${idx}`}
                    style={{
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 18,
                      padding: "22px 0",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      fontFamily: "inherit",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: '"Season Mix", Georgia, serif',
                        fontSize: "clamp(1.05rem, 1.6vw, 1.25rem)",
                        letterSpacing: "-0.01em",
                        lineHeight: 1.35,
                        color: "var(--pl-ink)",
                      }}
                    >
                      {item.q}
                    </span>

                    {/* + icon in a circle */}
                    <span
                      aria-hidden="true"
                      style={{
                        flex: "0 0 auto",
                        width: 34,
                        height: 34,
                        borderRadius: 999,
                        border: "1px solid var(--pl-line)",
                        background: "var(--pl-paper)",
                        display: "grid",
                        placeItems: "center",
                        transition: "transform 0.3s var(--pl-ease, ease), background 0.3s, border-color 0.3s",
                        transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                      }}
                    >
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M7 1.5v11M1.5 7h11"
                          stroke="var(--pl-ink)"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>

                  <div
                    id={`pl-faq-a-${idx}`}
                    role="region"
                    aria-labelledby={`pl-faq-q-${idx}`}
                    style={{
                      overflow: "hidden",
                      maxHeight: isOpen ? 320 : 0,
                      opacity: isOpen ? 1 : 0,
                      transition: "max-height 0.35s var(--pl-ease, ease), opacity 0.3s ease",
                    }}
                  >
                    <p
                      className="pl-body"
                      style={{ margin: 0, padding: "0 clamp(16px, 4vw, 52px) 22px 0", fontSize: "0.9375rem" }}
                    >
                      {item.a}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
