import React from "react";

export default function FinalCTA() {
  return (
    <div
      className="w-full overflow-hidden relative"
      style={{ borderRadius: "36px", background: "#ffffff", border: "1px solid #e4e1dd" }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 70% 65% at 50% 110%, rgba(91, 71, 214,0.18) 0%, rgba(91, 71, 214,0.08) 25%, transparent 60%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 50% 55% at 20% 100%, rgba(139,92,246,0.14) 0%, transparent 55%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 50% 55% at 80% 100%, rgba(59,130,246,0.10) 0%, transparent 55%)",
          pointerEvents: "none",
        }}
      />
      <svg
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, opacity: 0.4, pointerEvents: "none" }}
      >
        <defs>
          <pattern id="cta-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M40 0H0V40" fill="none" stroke="#e4e1dd" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cta-grid)" />
      </svg>

      <div className="relative flex flex-col items-center justify-center gap-7 px-8 py-20 md:py-28 text-center z-10">
        <span
          className="font-matter text-[11px] font-bold uppercase tracking-[3px] px-5 py-2 rounded-full"
          style={{
            color: "#231c26",
            background: "rgba(91, 71, 214,0.08)",
            border: "1px solid rgba(91, 71, 214,0.15)",
            boxShadow: "0 2px 8px rgba(91, 71, 214,0.06)",
          }}
        >
          Start Today
        </span>
        <h2 className="font-season-mix text-[32px] md:text-[52px] leading-[1.1] tracking-tight max-w-xl text-[#111]">
          Ready to find your perfect Tutor?
        </h2>
        <p className="font-matter text-base md:text-lg max-w-md leading-relaxed text-[#666]">
          Join 30,000+ students learning 1-on-1 with verified tutors across every subject.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 mt-4">
          <a href="/find-tutor">
            <button
              className="group inline-flex items-center justify-center gap-2 font-matter font-semibold rounded-full px-8 py-4 text-base text-white shadow-[0_4px_16px_rgba(91, 71, 214,0.3)] transition-all duration-300 hover:shadow-[0_6px_24px_rgba(91, 71, 214,0.4)] hover:scale-[1.02] active:scale-[0.97]"
              style={{ background: "#231c26" }}
            >
              Find Your Tutor
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              >
                <path
                  d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5"
                  stroke="white"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </a>
          <a href="/become-a-tutor">
            <button
              className="inline-flex items-center justify-center font-matter font-semibold rounded-full px-8 py-4 text-base transition-all duration-300 hover:bg-[#f5f5f7] hover:border-[#ccc] hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)] active:scale-[0.97]"
              style={{ color: "#111", border: "1px solid #e4e1dd", background: "#fff" }}
            >
              Become a Tutor
            </button>
          </a>
        </div>
      </div>
    </div>
  );
}
