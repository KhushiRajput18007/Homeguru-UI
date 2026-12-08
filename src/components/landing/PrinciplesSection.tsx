import React from "react";

const PRINCIPLES = [
  {
    title: "Verified, one by one",
    body: "Every tutor passes identity verification, background checks, a qualification test and a live teaching demo before their profile goes live. The review doesn't stop after day one.",
  },
  {
    title: "Parents stay in the loop",
    body: "Mums and dads see attendance, progress and session recaps in their own view — without sitting in on the class. What the student works on is always visible to the family.",
  },
  {
    title: "Calm, focused screens",
    body: "One workspace, one accent colour, no feeds to scroll. The tools a learner needs on a given day are the only ones that show up.",
  },
];

export default function PrinciplesSection() {
  return (
    <section
      className="pl pl-section"
      style={{
        background: "var(--pl-mist)",
        borderTop: "1px solid var(--pl-line)",
        borderBottom: "1px solid var(--pl-line)",
      }}
    >
      <div className="pl-container">
        <div style={{ maxWidth: 560, marginBottom: "clamp(40px, 5vw, 56px)" }}>
          <p className="pl-kicker" style={{ margin: 0, marginBottom: 18 }}>
            Our principles
          </p>
          <h2
            className="pl-display"
            style={{ margin: 0, fontSize: "clamp(1.75rem, 3.1vw, 2.65rem)" }}
          >
            A place you trust with your child's week.
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRINCIPLES.map((p) => (
            <div
              key={p.title}
              className="pl-card"
              style={{
                padding: "clamp(24px, 3vw, 36px)",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {/* amber accent bar */}
              <div
                aria-hidden="true"
                style={{
                  width: 32,
                  height: 3,
                  borderRadius: 999,
                  background: "var(--pl-honey-deep)",
                }}
              />
              <h3
                style={{
                  margin: 0,
                  fontFamily: '"Season Mix", Georgia, serif',
                  fontWeight: 400,
                  fontSize: "clamp(1.2rem, 1.8vw, 1.5rem)",
                  letterSpacing: "-0.02em",
                  color: "var(--pl-ink)",
                }}
              >
                {p.title}
              </h3>
              <p className="pl-body" style={{ margin: 0, fontSize: "1rem" }}>
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
