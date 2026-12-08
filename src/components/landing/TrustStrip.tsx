import React from "react";

const AUDIENCES = [
  "School grades 1–12",
  "JEE & NEET",
  "IELTS & Study abroad",
  "Music, Coding & 100+ skills",
];

export default function TrustStrip() {
  return (
    <section className="pl" aria-label="Who HomeGuru is for">
      <div className="pl-container">
        <div
          style={{
            borderTop: "1px solid var(--pl-line)",
            borderBottom: "1px solid var(--pl-line)",
            paddingBlock: "clamp(20px, 2.6vw, 30px)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: "12px 10px",
          }}
        >
          <p
            className="pl-kicker"
            style={{ margin: 0, fontSize: "0.6875rem", marginRight: 8 }}
          >
            Built for
          </p>
          {AUDIENCES.map((label) => (
            <span key={label} className="pl-chip" style={{ background: "var(--pl-paper)" }}>
              <span
                aria-hidden="true"
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: 999,
                  background: "var(--pl-honey-deep)",
                  flex: "0 0 auto",
                }}
              />
              {label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
