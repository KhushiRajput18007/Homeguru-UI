"use client";

import { useState } from "react";

const BENEFITS = [
  "Earn ₹500–₹2,000 per session — set your own rates",
  "Flexible schedule — teach mornings, evenings, or weekends",
  "100% online — teach from anywhere in India or abroad",
  "Free demo sessions to attract new students",
  "Dedicated tutor dashboard to manage bookings and payments",
  "Weekly payouts directly to your bank account",
];

const STEPS = [
  "Step 1: Sign up and create your tutor profile with your qualifications and subjects",
  "Step 2: Upload your ID and educational certificates for verification",
  "Step 3: Pass a short teaching demo evaluation",
  "Step 4: Pay the one-time ₹599 listing fee (valid 365 days)",
  "Step 5: Go live and start receiving student booking requests",
];

export default function BecomeTutorClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState("");
  const [experience, setExperience] = useState("2–5 years");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
        fontFamily: "Matter, sans-serif",
        background: "#fff",
      }}
    >
      {/* Left Form */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "28px clamp(24px, 5vw, 64px)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <a href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
            <img src="/logo.webp" alt="HomeGuru" style={{ height: 32, width: "auto" }} />
          </a>
          <div
            style={{
              display: "inline-flex",
              background: "#F4F4F5",
              borderRadius: 999,
              padding: 4,
              gap: 4,
            }}
          >
            <a
              href="/student-signup"
              style={{
                padding: "6px 16px",
                borderRadius: 999,
                fontSize: 13,
                fontWeight: 500,
                color: "#6B6880",
                textDecoration: "none",
              }}
            >
              Student
            </a>
            <a
              href="/become-a-tutor"
              style={{
                padding: "6px 16px",
                borderRadius: 999,
                fontSize: 13,
                fontWeight: 600,
                background: "#1F1B2E",
                color: "#fff",
                textDecoration: "none",
              }}
            >
              Tutor
            </a>
          </div>
        </div>

        <div style={{ maxWidth: 460, width: "100%", margin: "28px auto" }}>
          <span
            style={{
              display: "inline-block",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#5B47D6",
              marginBottom: 8,
            }}
          >
            Join 10,000+ Educators
          </span>
          <h1
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(26px, 3.2vw, 36px)",
              color: "#1F1B2E",
              margin: "0 0 8px",
              fontWeight: 400,
            }}
          >
            Become a Tutor on HomeGuru
          </h1>
          <p style={{ fontSize: 14, color: "#6B6880", margin: "0 0 22px", lineHeight: 1.6 }}>
            Teach any subject online 1-on-1, set your own schedule, and earn ₹500–₹2,000 per
            session.
          </p>

          {submitted ? (
            <div
              style={{
                background: "#EEEAFB",
                border: "1px solid #EEEAFB",
                borderRadius: 16,
                padding: "24px 20px",
              }}
            >
              <p style={{ fontSize: 17, fontWeight: 600, color: "#1F1B2E", margin: "0 0 8px" }}>
                Application Received, {name}!
              </p>
              <p style={{ fontSize: 13.5, color: "#6B6880", margin: "0 0 16px", lineHeight: 1.6 }}>
                Our onboarding team will review your profile for{" "}
                <strong>{subject || "your subjects"}</strong> and reach out on{" "}
                <strong>{phone}</strong> for your verification &amp; demo evaluation.
              </p>
              <a
                href="https://app.homeguruworld.com"
                style={{
                  display: "inline-block",
                  background: "#5B47D6",
                  color: "#fff",
                  padding: "11px 22px",
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Go to Tutor Dashboard →
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <input
                type="text"
                required
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  padding: "11px 14px",
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  fontSize: 14,
                  outline: "none",
                }}
              />
              <input
                type="email"
                required
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  padding: "11px 14px",
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  fontSize: 14,
                  outline: "none",
                }}
              />
              <input
                type="tel"
                required
                placeholder="Phone / WhatsApp Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={{
                  padding: "11px 14px",
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  fontSize: 14,
                  outline: "none",
                }}
              />
              <input
                type="text"
                required
                placeholder="Primary Subjects (e.g. Maths, Physics, Spoken English)"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                style={{
                  padding: "11px 14px",
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  fontSize: 14,
                  outline: "none",
                }}
              />
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                style={{
                  padding: "11px 14px",
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  fontSize: 14,
                  background: "#fff",
                }}
              >
                <option value="0–2 years">0–2 years teaching experience</option>
                <option value="2–5 years">2–5 years teaching experience</option>
                <option value="5–10 years">5–10 years teaching experience</option>
                <option value="10+ years">10+ years teaching experience</option>
              </select>

              <button
                type="submit"
                style={{
                  background: "#5B47D6",
                  color: "#fff",
                  border: "none",
                  borderRadius: 12,
                  padding: "13px 20px",
                  fontSize: 15,
                  fontWeight: 600,
                  cursor: "pointer",
                  marginTop: 4,
                }}
              >
                Apply as Tutor — Free
              </button>

              <p style={{ fontSize: 12, color: "#94A3B8", textAlign: "center", margin: 0 }}>
                By applying you agree to our{" "}
                <a href="/tutor-agreement" style={{ color: "#5B47D6" }}>
                  Tutor Agreement
                </a>{" "}
                &amp;{" "}
                <a href="/privacy-policy" style={{ color: "#5B47D6" }}>
                  Privacy Policy
                </a>
              </p>
            </form>
          )}
        </div>

        <p style={{ fontSize: 12, color: "#94A3B8", margin: 0 }}>
          ©2026 HomeGuru • Already registered?{" "}
          <a href="https://app.homeguruworld.com/login?source=homeguruworld" style={{ color: "#5B47D6", fontWeight: 600 }}>
            Tutor Login
          </a>
        </p>
      </div>

      {/* Right Benefits & Steps Panel */}
      <div
        style={{
          background: "linear-gradient(145deg, #1F1B2E 0%, #262626 100%)",
          color: "#fff",
          padding: "48px clamp(28px, 5vw, 64px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 28,
        }}
      >
        <div>
          <h2
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(26px, 3vw, 38px)",
              fontWeight: 400,
              margin: "0 0 14px",
              lineHeight: 1.15,
            }}
          >
            Why Teach on <span style={{ color: "#5B47D6" }}>HomeGuru</span>?
          </h2>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
            {BENEFITS.map((b) => (
              <li key={b} style={{ fontSize: 14, color: "#D4D4D4", display: "flex", gap: 10 }}>
                <span style={{ color: "#5B47D6", fontWeight: 700 }}>✓</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 20,
            padding: "22px 20px",
          }}
        >
          <p style={{ fontSize: 14, fontWeight: 600, color: "#7362E0", margin: "0 0 12px" }}>
            How to Become a Tutor on HomeGuru
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {STEPS.map((st) => (
              <p key={st} style={{ fontSize: 13, color: "#E5E5E5", margin: 0, lineHeight: 1.55 }}>
                {st}
              </p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
