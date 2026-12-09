import React from "react";

const PILLARS = [
  {
    n: "01",
    title: "Revolutionary Platform",
    body: "A cutting-edge Ed-tech platform engineered for every kind of learner.",
    stat: "#1 in India",
    // Abstract SVG: stacked rings (like Plenora's coil/stack illustration)
    Illustration: () => (
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ width: "100%", maxWidth: 180, height: "auto", display: "block", margin: "0 auto" }}>
        {/* Stacked horizontal ellipses — represents a platform/stack */}
        {[0,1,2,3,4,5,6].map((i) => {
          const y = 20 + i * 20;
          const rx = 68 - i * 4;
          const ry = 14 - i * 1.2;
          return (
            <ellipse key={i} cx="100" cy={y} rx={Math.max(rx, 20)} ry={Math.max(ry, 4)}
              stroke="#231c26" strokeWidth="1.2" opacity={0.9 - i * 0.1}/>
          );
        })}
        {/* Vertical connectors */}
        <line x1="32" y1="20" x2="32" y2="140" stroke="#231c26" strokeWidth="1.2" opacity="0.4"/>
        <line x1="168" y1="20" x2="168" y2="140" stroke="#231c26" strokeWidth="1.2" opacity="0.4"/>
      </svg>
    ),
  },
  {
    n: "02",
    title: "Personalised Learning",
    body: "Tailored 1-on-1 sessions where ambition meets the right guidance, every time.",
    stat: "Always 1 on 1",
    // Abstract SVG: dot spiral (like Plenora's dot-circle illustration)
    Illustration: () => {
      const dots: { x: number; y: number; r: number }[] = [];
      const cx = 100, cy = 80;
      for (let ring = 1; ring <= 8; ring++) {
        const count = ring * 8;
        const radius = ring * 9;
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * 2 * Math.PI;
          dots.push({ x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle), r: 1.4 - ring * 0.08 });
        }
      }
      return (
        <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ width: "100%", maxWidth: 180, height: "auto", display: "block", margin: "0 auto" }}>
          {dots.map((d, i) => (
            <circle key={i} cx={d.x} cy={d.y} r={Math.max(d.r, 0.8)} fill="#231c26" opacity="0.75"/>
          ))}
          <circle cx={cx} cy={cy} r="4" fill="#231c26"/>
        </svg>
      );
    },
  },
  {
    n: "03",
    title: "Passionate Educators",
    body: "10,000+ background-verified tutors committed to helping you reach your goals.",
    stat: "10K+",
    // Abstract SVG: atom/orbit rings (like Plenora's atom illustration)
    Illustration: () => (
      <svg viewBox="0 0 200 160" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style={{ width: "100%", maxWidth: 180, height: "auto", display: "block", margin: "0 auto" }}>
        {/* Three elliptical orbits at different rotations */}
        <ellipse cx="100" cy="80" rx="70" ry="28" stroke="#231c26" strokeWidth="1.2" opacity="0.8"/>
        <ellipse cx="100" cy="80" rx="70" ry="28" stroke="#231c26" strokeWidth="1.2" opacity="0.6" transform="rotate(60 100 80)"/>
        <ellipse cx="100" cy="80" rx="70" ry="28" stroke="#231c26" strokeWidth="1.2" opacity="0.6" transform="rotate(120 100 80)"/>
        {/* Nucleus */}
        <circle cx="100" cy="80" r="6" fill="none" stroke="#d9911e" strokeWidth="1.8"/>
        <circle cx="100" cy="80" r="2.5" fill="#d9911e"/>
        {/* Electron dots */}
        <circle cx="170" cy="80" r="3.5" fill="#231c26"/>
        <circle cx="65" cy="56" r="3.5" fill="#231c26"/>
        <circle cx="65" cy="104" r="3.5" fill="#231c26"/>
      </svg>
    ),
  },
];

export default function PillarsSection() {
  return (
    <section
      style={{
        paddingBlock: "clamp(72px, 9vw, 112px)",
        paddingInline: 24,
        background: "var(--pl-mist)",
        borderTop: "1px solid var(--pl-line)",
        borderBottom: "1px solid var(--pl-line)",
      }}
    >
      <div style={{ maxWidth: 1160, marginInline: "auto" }}>

        {/* Section header */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1fr) minmax(0, 1fr)",
            gap: "clamp(24px, 4vw, 64px)",
            marginBottom: "clamp(40px, 5vw, 64px)",
            alignItems: "end",
          }}
          className="pillars-header"
        >
          <h2
            style={{
              margin: 0,
              fontFamily: '"Season Mix", Georgia, serif',
              fontWeight: 400,
              fontSize: "clamp(1.75rem, 3.1vw, 2.65rem)",
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              color: "var(--pl-ink)",
            }}
          >
            How we&apos;re building it.
          </h2>
          <p
            style={{
              margin: 0,
              fontSize: "1.0625rem",
              lineHeight: 1.7,
              color: "var(--pl-ink-soft)",
            }}
          >
            A platform your family opens every morning has to earn that place.
            These are the promises we hold ourselves to.
          </p>
        </div>

        {/* 3 cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
            gap: 16,
          }}
          className="pillars-grid"
        >
          {PILLARS.map((p) => (
            <div
              key={p.n}
              style={{
                background: "var(--pl-paper)",
                border: "1px solid var(--pl-line)",
                borderRadius: 20,
                padding: "clamp(24px, 3vw, 36px)",
                display: "flex",
                flexDirection: "column",
                gap: 0,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Large faded number top-right */}
              <span
                aria-hidden="true"
                style={{
                  position: "absolute",
                  top: 20,
                  right: 24,
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontSize: "clamp(3rem, 5vw, 4.5rem)",
                  fontWeight: 400,
                  lineHeight: 1,
                  color: "var(--pl-line)",
                  letterSpacing: "-0.03em",
                  pointerEvents: "none",
                  userSelect: "none",
                }}
              >
                {p.n}
              </span>

              {/* Dark rounded icon badge — top left */}
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: "var(--pl-ink)",
                  display: "grid",
                  placeItems: "center",
                  marginBottom: 24,
                  flexShrink: 0,
                }}
              >
                {p.n === "01" && (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#ffc565" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="m13 2-2 2.5H7l3.5 4.5-1.5 7 5-3 5 3-1.5-7L22 4.5h-4L13 2Z"/>
                    <path d="M2 12h4M4 9l2 3-2 3"/>
                  </svg>
                )}
                {p.n === "02" && (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#ffc565" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="3" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="14" y="3" width="7" height="7" rx="1.5"/>
                    <rect x="3" y="14" width="7" height="7" rx="1.5"/>
                    <rect x="14" y="14" width="7" height="7" rx="1.5"/>
                  </svg>
                )}
                {p.n === "03" && (
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#ffc565" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="8" r="4"/>
                    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/>
                  </svg>
                )}
              </div>

              {/* Illustration — centered */}
              <div style={{ marginBottom: 24, display: "flex", alignItems: "center", justifyContent: "center", minHeight: 140 }}>
                <p.Illustration />
              </div>

              {/* Title */}
              <h3
                style={{
                  margin: "0 0 10px",
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontWeight: 400,
                  fontSize: "clamp(1.1rem, 1.8vw, 1.3rem)",
                  letterSpacing: "-0.015em",
                  color: "var(--pl-ink)",
                  lineHeight: 1.2,
                }}
              >
                {p.title}
              </h3>

              {/* Body */}
              <p
                style={{
                  margin: "0 0 16px",
                  fontSize: "0.9375rem",
                  lineHeight: 1.65,
                  color: "var(--pl-ink-soft)",
                }}
              >
                {p.body}
              </p>

              {/* Stat */}
              <p
                style={{
                  margin: 0,
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontWeight: 400,
                  fontSize: "clamp(1.3rem, 2.2vw, 1.75rem)",
                  letterSpacing: "-0.02em",
                  color: "var(--pl-ink)",
                  lineHeight: 1,
                }}
              >
                {p.stat}
              </p>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .pillars-grid { grid-template-columns: 1fr !important; }
          .pillars-header { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 480px) and (max-width: 860px) {
          .pillars-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
