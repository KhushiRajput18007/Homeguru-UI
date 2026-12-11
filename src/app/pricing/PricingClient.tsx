"use client";

import React, { useState } from "react";
import Link from "next/link";

const PLANS = [
  {
    id: "school-subjects",
    badge: "Most popular",
    name: "School Subjects",
    subtitle: "Maths, Science, English, Hindi, Social Science (Class 1–12)",
    monthlyPrice: 199,
    yearlyPrice: 159,
    note: "CBSE, ICSE, IB, IGCSE, State Board",
    selectOptions: ["CBSE (Class 1–12)", "ICSE / ISC", "IB / IGCSE", "State Board"],
    href: "/find-tutor?q=CBSE",
    ctaLabel: "Find School Tutors",
    features: [
      "1-on-1 live HD video class",
      "Shared interactive whiteboard",
      "CBSE, ICSE, IB, IGCSE & State Board",
      "Homework & exam revision support",
      "Parent progress updates",
    ],
  },
  {
    id: "competitive-exams",
    badge: null,
    name: "Competitive Exams",
    subtitle: "JEE, NEET, UPSC, CLAT, SAT, IELTS, GATE, CAT",
    monthlyPrice: 399,
    yearlyPrice: 319,
    note: "Expert faculty, personalised strategy",
    selectOptions: ["JEE Main & Advanced", "NEET UG", "SAT / IELTS", "UPSC / CLAT / CAT"],
    href: "/exams",
    ctaLabel: "Explore Exam Prep",
    features: [
      "Expert IIT / Medical / Exam mentors",
      "Personalised rank & score strategy",
      "PYQs & chapter-wise mock drills",
      "Guru AI in-session doubt solving",
      "Weekly performance analytics",
    ],
  },
  {
    id: "languages",
    badge: null,
    name: "Languages",
    subtitle: "English speaking, French, German, Spanish, Hindi, Sanskrit",
    monthlyPrice: 299,
    yearlyPrice: 239,
    note: "Conversational + academic",
    selectOptions: ["English Speaking & IELTS", "French / German / Spanish", "Hindi / Sanskrit"],
    href: "/find-tutor?q=English",
    ctaLabel: "Find Language Tutors",
    features: [
      "Conversational + academic fluency",
      "Live 1-on-1 speaking practice",
      "Pronunciation, grammar & writing",
      "Custom pace for kids & adults",
      "Flexible scheduling anytime",
    ],
  },
  {
    id: "skills-hobbies",
    badge: null,
    name: "Skills & Hobbies",
    subtitle: "Coding, Music, Chess, Art, Dance, Yoga",
    monthlyPrice: 249,
    yearlyPrice: 199,
    note: "All levels, all ages",
    selectOptions: ["Coding & AI", "Music (Vocal / Guitar / Piano)", "Chess, Art, Dance & Yoga"],
    href: "/find-tutor?q=Coding",
    ctaLabel: "Explore Skills Tutors",
    features: [
      "All levels, all ages welcome",
      "Hands-on 1-on-1 project coaching",
      "Beginner to certification prep",
      "Free 30-min trial demo class",
      "Switch mentors anytime",
    ],
  },
];

const PRICING_FAQS = [
  {
    q: "Which plan is best for school students?",
    a: "School Subjects starts at ₹199 per session onwards and covers Maths, Science, English, Hindi, and Social Science for Classes 1–12 across CBSE, ICSE, IB, IGCSE, and State Boards.",
  },
  {
    q: "Do you offer specialised coaching for JEE, NEET, SAT, or IELTS?",
    a: "Yes — Competitive Exams starts at ₹399 per session onwards with expert faculty and personalised exam strategies for JEE, NEET, UPSC, CLAT, SAT, IELTS, GATE, and CAT.",
  },
  {
    q: "Can I take a free demo before paying?",
    a: "Yes! Every category includes a completely free 30–45 minute 1-on-1 demo session with no credit card required.",
  },
  {
    q: "Do you offer pay-per-session or yearly packages?",
    a: "Both are available. You can pay per session or choose a yearly learning plan to save 20% on every class.",
  },
  {
    q: "What if I want to switch my tutor?",
    a: "You can switch tutors anytime at zero extra cost — our academic counsellor will match you with another verified specialist right away.",
  },
  {
    q: "What happens if I need to reschedule or pause?",
    a: "Sessions can be rescheduled cleanly with your tutor, and unused session credits carry forward without expiry penalties.",
  },
];

export default function PricingClient() {
  const [billing, setBilling] = useState<"yearly" | "monthly">("monthly");
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main
      className="pl"
      style={{
        fontFamily:
          'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
        background: "#ffffff",
        minHeight: "100vh",
      }}
    >
      {/* ── Top Header ── */}
      <section
        style={{
          paddingTop: "clamp(100px, 12vw, 148px)",
          paddingBottom: "clamp(32px, 5vw, 52px)",
          textAlign: "center",
          paddingInline: "clamp(16px, 4vw, 32px)",
        }}
      >
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "7px 14px",
              borderRadius: 6,
              background: "#ffffff",
              border: "1px solid rgba(17, 17, 17, 0.14)",
              fontSize: "0.6875rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#4a4a4a",
              fontWeight: 500,
              lineHeight: 1.3,
              marginBottom: 20,
            }}
          >
            Transparent Pricing
          </div>

          <h1
            style={{
              margin: "0 0 18px",
              fontWeight: 400,
              fontSize: "clamp(2.35rem, 4.9vw, 4.15rem)",
              lineHeight: 1.07,
              letterSpacing: "-0.035em",
              color: "#111111",
            }}
          >
            Get started
          </h1>

          <p
            style={{
              margin: "0 auto 28px",
              maxWidth: 480,
              fontSize: "clamp(1rem, 1.5vw, 1.125rem)",
              lineHeight: 1.55,
              color: "#4a4a4a",
            }}
          >
            Everything you need for 1-on-1 classes, practice, and progress — across all 4 learning categories.
          </p>

          {/* Yearly / Monthly Toggle Pill */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: 4,
              borderRadius: 999,
              border: "1px solid rgba(17, 17, 17, 0.14)",
              background: "#ffffff",
              marginBottom: 14,
            }}
          >
            {(["yearly", "monthly"] as const).map((mode) => {
              const active = billing === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setBilling(mode)}
                  style={{
                    padding: "8px 20px",
                    borderRadius: 999,
                    border: "none",
                    background: active ? "var(--pl-honey-soft)" : "transparent",
                    color: "#111111",
                    fontSize: "0.84rem",
                    fontWeight: active ? 600 : 500,
                    cursor: "pointer",
                    textTransform: "capitalize",
                    transition: "background 0.2s ease",
                  }}
                >
                  {mode}
                </button>
              );
            })}
          </div>

          <p style={{ margin: 0, fontSize: "0.84rem", color: "#52525b" }}>
            <strong style={{ color: "#111111" }}>Save 20%</strong> on a yearly learning plan
          </p>
        </div>
      </section>

      {/* ── 4-Column Pricing Cards (School Subjects, Competitive Exams, Languages, Skills & Hobbies) ── */}
      <section
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          padding: "16px clamp(16px, 4vw, 32px) clamp(64px, 9vw, 112px)",
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {PLANS.map((plan) => {
            const price = billing === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;
            return (
              <div
                key={plan.id}
                style={{
                  position: "relative",
                  background: "#ffffff",
                  border: "1px solid rgba(17, 17, 17, 0.12)",
                  borderRadius: 20,
                  padding: "clamp(22px, 2.5vw, 28px)",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 20,
                }}
              >
                {plan.badge && (
                  <span
                    style={{
                      position: "absolute",
                      top: -12,
                      left: 22,
                      background: "#d9f99d",
                      color: "#111111",
                      fontSize: "0.72rem",
                      fontWeight: 600,
                      padding: "4px 12px",
                      borderRadius: 999,
                    }}
                  >
                    {plan.badge}
                  </span>
                )}

                <div>
                  <h2
                    style={{
                      margin: "0 0 8px",
                      fontSize: "1.25rem",
                      fontWeight: 500,
                      letterSpacing: "-0.02em",
                      color: "#111111",
                    }}
                  >
                    {plan.name}
                  </h2>
                  <p style={{ margin: "0 0 20px", fontSize: "0.84rem", color: "#52525b", lineHeight: 1.5, minHeight: 42 }}>
                    {plan.subtitle}
                  </p>

                  {/* Price */}
                  <div style={{ marginBottom: 18 }}>
                    <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                      <span
                        style={{
                          fontSize: "clamp(2.25rem, 3.4vw, 2.9rem)",
                          fontWeight: 600,
                          letterSpacing: "-0.04em",
                          lineHeight: 1,
                          color: "#111111",
                        }}
                      >
                        ₹{price}
                      </span>
                      <span style={{ fontSize: "0.8rem", color: "#6b6b6b" }}>per session onwards</span>
                    </div>
                    <div style={{ fontSize: "0.76rem", color: "#6b6b6b", marginTop: 6 }}>
                      {plan.note}
                    </div>
                  </div>

                  {/* Selector */}
                  <select
                    aria-label={`${plan.name} plan option`}
                    style={{
                      width: "100%",
                      padding: "10px 12px",
                      borderRadius: 10,
                      border: "1px solid rgba(17, 17, 17, 0.14)",
                      background: "#ffffff",
                      color: "#111111",
                      fontSize: "0.8125rem",
                      fontWeight: 500,
                      marginBottom: 12,
                      outline: "none",
                      cursor: "pointer",
                    }}
                  >
                    {plan.selectOptions.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>

                  {/* CTA Pill + Circle Arrow */}
                  <Link
                    href={plan.href}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      width: "100%",
                      padding: "6px 6px 6px 16px",
                      borderRadius: 999,
                      background: plan.badge ? "#111111" : "var(--pl-honey-soft)",
                      color: plan.badge ? "#ffffff" : "#111111",
                      fontSize: "0.84rem",
                      fontWeight: 600,
                      textDecoration: "none",
                      marginBottom: 22,
                    }}
                  >
                    <span style={{ flex: 1, textAlign: "center" }}>{plan.ctaLabel}</span>
                    <span
                      aria-hidden="true"
                      style={{
                        width: 32,
                        height: 32,
                        borderRadius: "50%",
                        background: plan.badge ? "#ffffff" : "#111111",
                        color: plan.badge ? "#111111" : "#ffffff",
                        display: "grid",
                        placeItems: "center",
                        fontSize: "0.82rem",
                        flexShrink: 0,
                      }}
                    >
                      ↗
                    </span>
                  </Link>

                  {/* Features Checklist */}
                  <ul
                    style={{
                      margin: 0,
                      padding: 0,
                      listStyle: "none",
                      display: "flex",
                      flexDirection: "column",
                      gap: 10,
                    }}
                  >
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        style={{
                          display: "flex",
                          alignItems: "flex-start",
                          gap: 9,
                          fontSize: "0.8125rem",
                          color: "#3f3f46",
                          lineHeight: 1.45,
                        }}
                      >
                        <span style={{ color: "#111111", fontWeight: 700, flexShrink: 0 }}>✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── FAQs Section matching Video Layout ── */}
      <section
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          padding: "clamp(32px, 5vw, 64px) clamp(16px, 4vw, 32px) clamp(72px, 9vw, 120px)",
          borderTop: "1px solid rgba(17, 17, 17, 0.08)",
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Left Support Column */}
          <div className="md:col-span-4 flex flex-col items-start gap-5">
            <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: 1.6, color: "#3f3f46", maxWidth: "30ch" }}>
              Can&apos;t find what you&apos;re looking for? We&apos;re here to help! Contact us for any questions or inquiries.
            </p>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <Link
                href="/contact"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "11px 22px",
                  borderRadius: 999,
                  background: "#111111",
                  color: "#ffffff",
                  fontSize: "0.84rem",
                  fontWeight: 500,
                  textDecoration: "none",
                }}
              >
                Contact us
              </Link>
              <Link
                href="/contact"
                aria-label="Open contact page"
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: "50%",
                  background: "#111111",
                  color: "#ffffff",
                  display: "grid",
                  placeItems: "center",
                  fontSize: "0.9rem",
                  textDecoration: "none",
                }}
              >
                ↗
              </Link>
            </div>
          </div>

          {/* Right Rounded FAQ Cards */}
          <div className="md:col-span-8">
            <h2
              style={{
                margin: "0 0 28px",
                fontWeight: 500,
                fontSize: "clamp(2rem, 3.8vw, 3rem)",
                lineHeight: 1.08,
                letterSpacing: "-0.035em",
                color: "#111111",
              }}
            >
              Find the most common inquiries about our Pricing.
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {PRICING_FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    style={{
                      background: "#fafaf9",
                      border: "1px solid rgba(17, 17, 17, 0.08)",
                      borderRadius: 14,
                      overflow: "hidden",
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      style={{
                        width: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 16,
                        padding: "20px 24px",
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        textAlign: "left",
                        fontSize: "0.975rem",
                        fontWeight: 500,
                        color: "#111111",
                      }}
                    >
                      <span>{item.q}</span>
                      <span style={{ fontSize: "1.2rem", color: "#52525b", lineHeight: 1 }}>
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                    {isOpen && (
                      <p
                        style={{
                          margin: 0,
                          padding: "0 24px 20px",
                          fontSize: "0.9rem",
                          lineHeight: 1.6,
                          color: "#52525b",
                        }}
                      >
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
