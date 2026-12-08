"use client";

import { useState } from "react";

const REWARDS = [
  {
    id: "free-session",
    title: "1 Free 1-on-1 Session",
    category: "Classes",
    coins: 500,
    desc: "Redeem for a complimentary 45-minute 1-on-1 session in any school or skill subject.",
  },
  {
    id: "practice-pass",
    title: "Guru AI Unlimited Practice Pass",
    category: "AI Tools",
    coins: 300,
    desc: "Unlock 30 days of unlimited adaptive practice paths and instant AI doubt explanations.",
  },
  {
    id: "study-kit",
    title: "HomeGuru Study & Desk Kit",
    category: "Merchandise",
    coins: 850,
    desc: "Premium notebook, metal pen, and desk organiser delivered to your doorstep.",
  },
  {
    id: "amazon-voucher",
    title: "₹500 Book & Stationery Voucher",
    category: "Vouchers",
    coins: 1000,
    desc: "Redeemable on textbooks, reference guides, and exam prep material.",
  },
  {
    id: "mock-pack",
    title: "JEE / NEET / Board Mock Pack",
    category: "Exams",
    coins: 450,
    desc: "Full-length timed mock test series with 1-on-1 mentor review session.",
  },
  {
    id: "hoodie",
    title: "HomeGuru Scholar Hoodie",
    category: "Merchandise",
    coins: 1500,
    desc: "Limited-edition heavyweight cotton hoodie for top HomeGuru learners.",
  },
];

export default function RewardsClient() {
  const [filter, setFilter] = useState("All");
  const [claimed, setClaimed] = useState<string | null>(null);

  const visible =
    filter === "All" ? REWARDS : REWARDS.filter((r) => r.category === filter);

  return (
    <main style={{ fontFamily: "Matter, sans-serif", background: "#FFFCF9", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "112px 20px 0" }}>
        <nav style={{ fontSize: 12, color: "#BDBDBD", display: "flex", gap: 6 }}>
          <a href="/" style={{ color: "#BDBDBD", textDecoration: "none" }}>
            Home
          </a>
          <span>/</span>
          <span style={{ color: "#555", fontWeight: 500 }}>HG Store</span>
        </nav>
      </div>

      <section
        style={{
          background: "#fff",
          borderBottom: "1px solid #ECE8F3",
          padding: "40px 20px 36px",
          textAlign: "center",
          marginTop: 12,
        }}
      >
        <div style={{ maxWidth: 640, margin: "0 auto" }}>
          <span
            style={{
              display: "inline-block",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#5B47D6",
              background: "#EEEAFB",
              padding: "5px 12px",
              borderRadius: 999,
              marginBottom: 12,
            }}
          >
            GuruCoin Rewards
          </span>
          <h1
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(28px, 4vw, 46px)",
              color: "#1F1B2E",
              margin: "0 0 12px",
              fontWeight: 400,
            }}
          >
            HG <span style={{ color: "#5B47D6" }}>Store</span>
          </h1>
          <p style={{ fontSize: 15, color: "#6B6880", margin: "0 0 20px", lineHeight: 1.7 }}>
            Earn GuruCoins every time you attend a class, complete a Cosmic Practice streak, or
            refer a friend. Redeem them for free sessions and exclusive rewards.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
            {["All", "Classes", "AI Tools", "Exams", "Vouchers", "Merchandise"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                style={{
                  padding: "7px 15px",
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: "pointer",
                  border: filter === cat ? "1px solid #5B47D6" : "1px solid #E2E8F0",
                  background: filter === cat ? "#EEEAFB" : "#fff",
                  color: filter === cat ? "#5B47D6" : "#475569",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 20px 72px" }}>
        {claimed && (
          <div
            style={{
              background: "#EEEAFB",
              border: "1px solid #ECE8F3",
              borderRadius: 14,
              padding: "14px 18px",
              marginBottom: 22,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 12,
            }}
          >
            <p style={{ fontSize: 14, color: "#4A38BD", margin: 0 }}>
              Sign in to your HomeGuru student account to redeem <strong>{claimed}</strong>!
            </p>
            <a
              href="/student-signup"
              style={{
                background: "#5B47D6",
                color: "#fff",
                padding: "7px 16px",
                borderRadius: 999,
                fontSize: 12.5,
                fontWeight: 600,
                textDecoration: "none",
                whiteSpace: "nowrap",
              }}
            >
              Sign In / Sign Up
            </a>
          </div>
        )}

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))",
            gap: 18,
          }}
        >
          {visible.map((item) => (
            <div
              key={item.id}
              style={{
                background: "#fff",
                border: "1px solid #ECE8F3",
                borderRadius: 18,
                padding: "22px 20px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <span
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      color: "#6B6880",
                      background: "#F1F5F9",
                      padding: "4px 10px",
                      borderRadius: 999,
                    }}
                  >
                    {item.category}
                  </span>
                  <span style={{ fontSize: 13, fontWeight: 700, color: "#5B47D6" }}>
                    {item.coins} GuruCoins
                  </span>
                </div>
                <h2 style={{ fontSize: 17, fontWeight: 600, color: "#1F1B2E", margin: "0 0 8px" }}>
                  {item.title}
                </h2>
                <p style={{ fontSize: 13.5, color: "#6B6880", margin: 0, lineHeight: 1.6 }}>
                  {item.desc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setClaimed(item.title)}
                style={{
                  background: "#1F1B2E",
                  color: "#fff",
                  border: "none",
                  borderRadius: 999,
                  padding: "10px 16px",
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Redeem for {item.coins} Coins
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
