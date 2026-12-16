"use client";

import React from "react";

const METRICS = [
  { value: "98%", label: "Recall rate" },
  { value: "3×", label: "Faster review" },
  { value: "24/7", label: "Available" },
];

const FEATURE_CARDS = [
  {
    label: "01",
    title: "Guru AI Predictive Testing",
    titleNode: (
      <>
        <span style={{ color: "#231c26" }}>Guru AI</span> Predictive Testing
      </>
    ),
    desc: "Powered by 96B parameter LLM built for education. Predicts exam patterns, generates adaptive micro-quizzes, and aligns practice with JEE, NEET, CLAT, and more.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="white" viewBox="0 0 256 256">
        <path d="M219.71,117.38a12,12,0,0,0-7.25-8.52L161.28,88.39l10.59-70.61a12,12,0,0,0-20.64-10l-112,120a12,12,0,0,0,4.31,19.33l51.18,20.47L84.13,238.22a12,12,0,0,0,20.64,10l112-120A12,12,0,0,0,219.71,117.38ZM113.6,203.55l6.27-41.77a12,12,0,0,0-7.41-12.92L68.74,131.37,142.4,52.45l-6.27,41.77a12,12,0,0,0,7.41,12.92l43.72,17.49Z" />
      </svg>
    ),
  },
  {
    label: "02",
    title: "Real-time Doubt Resolution",
    desc: "Ask any question mid-session and get instant, contextual answers powered by AI so learning never stops.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="white" viewBox="0 0 256 256">
        <path d="M252,124a60.14,60.14,0,0,0-32-53.08,52,52,0,0,0-92-32.11A52,52,0,0,0,36,70.92a60,60,0,0,0,0,106.14,52,52,0,0,0,92,32.13,52,52,0,0,0,92-32.13A60.05,60.05,0,0,0,252,124ZM88,204a28,28,0,0,1-26.85-20.07c1,0,1.89.07,2.85.07h8a12,12,0,0,0,0-24H64A36,36,0,0,1,52,90.05a12,12,0,0,0,8-11.32V72a28,28,0,0,1,56,0v60.18a51.61,51.61,0,0,0-7.2-3.85,12,12,0,1,0-9.6,22A28,28,0,0,1,88,204Zm104-44h-8a12,12,0,0,0,0,24h8c1,0,1.9,0,2.85-.07a28,28,0,1,1-38-33.61,12,12,0,1,0-9.6-22,51.61,51.61,0,0,0-7.2,3.85V72a28,28,0,0,1,56,0v6.73a12,12,0,0,0,8,11.32,36,36,0,0,1-12,70Zm16-44a12,12,0,0,1-12,12,40,40,0,0,1-40-40V84a12,12,0,0,1,24,0v4a16,16,0,0,0,16,16A12,12,0,0,1,208,116ZM100,88a40,40,0,0,1-40,40,12,12,0,0,1,0-24A16,16,0,0,0,76,88V84a12,12,0,0,1,24,0Z" />
      </svg>
    ),
  },
  {
    label: "03",
    title: "Smart Revision Schedules",
    desc: "Explore 100+ subjects with AI-curated revision plans. From Vedic Math to Music, every session builds toward mastery.",
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="white" viewBox="0 0 256 256">
        <path d="M232,44H160a43.86,43.86,0,0,0-32,13.85A43.86,43.86,0,0,0,96,44H24A12,12,0,0,0,12,56V200a12,12,0,0,0,12,12H96a20,20,0,0,1,20,20,12,12,0,0,0,24,0,20,20,0,0,1,20-20h72a12,12,0,0,0,12-12V56A12,12,0,0,0,232,44ZM96,188H36V68H96a20,20,0,0,1,20,20V192.81A43.79,43.79,0,0,0,96,188Zm124,0H160a43.71,43.71,0,0,0-20,4.83V88a20,20,0,0,1,20-20h60Z" />
      </svg>
    ),
  },
];

export default function WhyHomeGuruSection() {
  return (
    <div className="flex flex-col items-center gap-8 md:gap-12">
      <div className="flex flex-col items-center text-center gap-4 w-full max-w-2xl">
        <h2 className="font-season-mix text-4xl md:text-[52px] leading-[1.1] tracking-tight text-[#111]">
          Save <span style={{ color: "#231c26" }}>hours</span>,
          <br className="hidden sm:block" /> learn <span style={{ color: "#231c26" }}>smarter</span>.
        </h2>
        <p className="font-matter text-[#888] text-base md:text-lg leading-relaxed">
          From key takeaways to specific questions, we&apos;ve got you covered.
        </p>
      </div>

      <div
        className="w-full overflow-hidden transition-shadow duration-500 hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)]"
        style={{
          borderRadius: "36px",
          border: "1px solid #e4e1dd",
          background: "#ffffff",
        }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ minHeight: "520px" }}>
          <div className="flex flex-col justify-between gap-8 p-8 md:p-12 lg:p-16">
            <div className="flex flex-col gap-6">
              <span
                className="inline-flex items-center gap-1.5 w-fit px-3.5 py-2 rounded-full text-xs font-bold font-matter uppercase tracking-widest"
                style={{
                  background: "rgba(91, 71, 214,0.08)",
                  color: "#231c26",
                  border: "1px solid rgba(91, 71, 214,0.15)",
                  boxShadow: "0 1px 4px rgba(91, 71, 214,0.06)",
                }}
              >
                ✦ AI-Powered
              </span>
              <div className="flex flex-col gap-3">
                <h3 className="font-season-mix text-[28px] md:text-[36px] text-[#111] leading-[1.15] tracking-tight">
                  Instant Session Insights
                </h3>
                <p className="font-matter text-[#666] text-base md:text-lg leading-relaxed max-w-md">
                  Automated recaps with key takeaways, focused review points, and timestamped
                  navigation to jump directly to the most important parts of your lesson.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap gap-4 md:gap-0">
                {METRICS.map((m, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col gap-1 pr-6 mr-6 md:pr-8 md:mr-8"
                    style={{
                      borderRight: idx < METRICS.length - 1 ? "1px solid #E0E0E0" : "none",
                    }}
                  >
                    <span className="font-season-mix text-[28px] md:text-[38px] text-[#111] leading-none tracking-tight">
                      {m.value}
                    </span>
                    <span className="font-matter text-[11px] uppercase tracking-[2px] text-[#999]">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              position: "relative",
              overflow: "hidden",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px",
            }}
          >
            <img loading="lazy" decoding="async"
              src="/vc.webp"
              alt="Live tutoring session"
              style={{
                width: "100%",
                objectFit: "contain",
                objectPosition: "center",
                borderRadius: "12px",
              }}
            />
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gap: "16px",
          width: "100%",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
        }}
      >
        {FEATURE_CARDS.map((card, idx) => (
          <div
            key={idx}
            style={{
              background: "#fff",
              border: "1px solid #e4e1dd",
              borderRadius: "24px",
              padding: "28px",
              display: "flex",
              flexDirection: "column",
              gap: "20px",
              transition: "all 0.35s cubic-bezier(0.2,0,0,1)",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.07)";
              e.currentTarget.style.transform = "translateY(-4px)";
              e.currentTarget.style.borderColor = "#ddd";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "none";
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.borderColor = "#e4e1dd";
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#111",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                {card.icon}
              </div>
              <span
                style={{
                  fontFamily: "Matter, sans-serif",
                  fontSize: 11,
                  fontWeight: 600,
                  color: "#CCC",
                  letterSpacing: "0.1em",
                }}
              >
                {card.label}
              </span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <h4
                style={{
                  fontFamily: "Season Mix, sans-serif",
                  fontSize: "18px",
                  color: "#111",
                  lineHeight: 1.3,
                  margin: 0,
                }}
              >
                {card.titleNode ?? card.title}
              </h4>
              <p
                style={{
                  fontFamily: "Matter, sans-serif",
                  fontSize: "13px",
                  color: "#888",
                  lineHeight: 1.7,
                  margin: 0,
                }}
              >
                {card.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
