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
  { n: "01", text: "Sign up and create your tutor profile with your qualifications and subjects" },
  { n: "02", text: "Upload your ID and educational certificates for verification" },
  { n: "03", text: "Pass a short teaching demo evaluation" },
  { n: "04", text: "Pay the one-time ₹599 listing fee (valid 365 days)" },
  { n: "05", text: "Go live and start receiving student booking requests" },
];

const inputStyle: React.CSSProperties = {
  padding: "11px 14px",
  borderRadius: 10,
  border: "1px solid var(--pl-line)",
  fontSize: "0.9375rem",
  fontFamily: "Matter, sans-serif",
  color: "var(--pl-ink)",
  background: "var(--pl-paper)",
  outline: "none",
  width: "100%",
};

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
        background: "var(--pl-paper)",
      }}
    >
      {/* ── Left: form ── */}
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
          <div style={{ display: "inline-flex", background: "var(--pl-mist)", borderRadius: 999, padding: 4, gap: 4 }}>
            <a href="/student-signup" style={{ padding: "6px 16px", borderRadius: 999, fontSize: "0.8125rem", fontWeight: 500, color: "var(--pl-ink-soft)", textDecoration: "none" }}>
              Student
            </a>
            <a href="/become-a-tutor" style={{ padding: "6px 16px", borderRadius: 999, fontSize: "0.8125rem", fontWeight: 600, background: "var(--pl-ink)", color: "var(--pl-paper)", textDecoration: "none" }}>
              Tutor
            </a>
          </div>
        </div>

        <div style={{ maxWidth: 460, width: "100%", margin: "28px auto" }}>
          <p style={{ margin: "0 0 10px", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--pl-honey-deep)" }}>
            Join 10,000+ Educators
          </p>
          <h1
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(1.75rem, 3.2vw, 2.4rem)",
              color: "var(--pl-ink)",
              margin: "0 0 10px",
              fontWeight: 400,
              letterSpacing: "-0.025em",
              lineHeight: 1.1,
            }}
          >
            Become a tutor on HomeGuru.
          </h1>
          <p style={{ fontSize: "0.9375rem", color: "var(--pl-ink-soft)", margin: "0 0 24px", lineHeight: 1.65 }}>
            Teach any subject online 1-on-1, set your own schedule, and earn ₹500–₹2,000 per session.
          </p>

          {submitted ? (
            <div style={{ background: "var(--pl-honey-soft)", border: "1px solid var(--pl-line)", borderRadius: 16, padding: "24px 20px" }}>
              <p style={{ fontSize: "1.0625rem", fontWeight: 600, color: "var(--pl-ink)", margin: "0 0 8px" }}>
                Application received, {name}!
              </p>
              <p style={{ fontSize: "0.875rem", color: "var(--pl-ink-soft)", margin: "0 0 16px", lineHeight: 1.6 }}>
                Our onboarding team will reach out on <strong>{phone}</strong> for your verification &amp; demo evaluation.
              </p>
              <a href="https://app.homeguruworld.com" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--pl-ink)", color: "var(--pl-paper)", padding: "11px 22px", borderRadius: 999, fontSize: "0.875rem", fontWeight: 600, textDecoration: "none" }}>
                Go to tutor dashboard →
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <input type="text" required placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
              <input type="email" required placeholder="Email address" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
              <input type="tel" required placeholder="Phone / WhatsApp number" value={phone} onChange={(e) => setPhone(e.target.value)} style={inputStyle} />
              <input type="text" required placeholder="Primary subjects (e.g. Maths, Physics, English)" value={subject} onChange={(e) => setSubject(e.target.value)} style={inputStyle} />
              <select value={experience} onChange={(e) => setExperience(e.target.value)} style={{ ...inputStyle }}>
                <option value="0–2 years">0–2 years teaching experience</option>
                <option value="2–5 years">2–5 years teaching experience</option>
                <option value="5–10 years">5–10 years teaching experience</option>
                <option value="10+ years">10+ years teaching experience</option>
              </select>

              <button
                type="submit"
                style={{ background: "var(--pl-ink)", color: "var(--pl-paper)", border: "none", borderRadius: 999, padding: "13px 20px", fontSize: "0.9375rem", fontWeight: 600, cursor: "pointer", fontFamily: "Matter, sans-serif", marginTop: 4, transition: "background 0.2s" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#3a313f")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "var(--pl-ink)")}
              >
                Apply as tutor — Free
              </button>

              <p style={{ fontSize: "0.75rem", color: "var(--pl-ink-faint)", textAlign: "center", margin: 0 }}>
                By applying you agree to our{" "}
                <a href="/tutor-agreement" style={{ color: "var(--pl-honey-deep)" }}>Tutor Agreement</a>{" "}
                &amp;{" "}
                <a href="/privacy-policy" style={{ color: "var(--pl-honey-deep)" }}>Privacy Policy</a>
              </p>
            </form>
          )}
        </div>

        <p style={{ fontSize: "0.75rem", color: "var(--pl-ink-faint)", margin: 0 }}>
          ©2026 HomeGuru · Already registered?{" "}
          <a href="https://app.homeguruworld.com/login?source=homeguruworld" style={{ color: "var(--pl-honey-deep)", fontWeight: 600 }}>Tutor login</a>
        </p>
      </div>

      {/* ── Right: benefits panel ── */}
      <div
        style={{
          position: "relative",
          background: "var(--pl-ink)",
          color: "var(--pl-paper)",
          padding: "48px clamp(28px, 5vw, 64px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 28,
          overflow: "hidden",
        }}
      >
        {/* subtle paint wash */}
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: "url(/paint-honey.webp)", backgroundSize: "cover", backgroundPosition: "center", opacity: 0.06, pointerEvents: "none" }} />

        <div style={{ position: "relative" }}>
          <h2
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(1.6rem, 3vw, 2.4rem)",
              fontWeight: 400,
              margin: "0 0 20px",
              lineHeight: 1.15,
              letterSpacing: "-0.025em",
            }}
          >
            Why teach on HomeGuru?
          </h2>
          <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12 }}>
            {BENEFITS.map((b) => (
              <li key={b} style={{ fontSize: "0.9375rem", color: "rgba(255,255,255,0.75)", display: "flex", gap: 12, lineHeight: 1.5 }}>
                <span style={{ color: "var(--pl-honey)", fontWeight: 700, flexShrink: 0 }}>✓</span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div style={{ position: "relative", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 18, padding: "22px 20px" }}>
          <p style={{ fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--pl-honey)", margin: "0 0 14px" }}>
            How it works
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {STEPS.map((st) => (
              <div key={st.n} style={{ display: "flex", gap: 12 }}>
                <span style={{ fontFamily: "'Season Mix', Georgia, serif", fontSize: "1.1rem", color: "var(--pl-honey)", opacity: 0.8, flexShrink: 0, lineHeight: 1.5 }}>{st.n}</span>
                <p style={{ fontSize: "0.875rem", color: "rgba(255,255,255,0.7)", margin: 0, lineHeight: 1.55 }}>{st.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
