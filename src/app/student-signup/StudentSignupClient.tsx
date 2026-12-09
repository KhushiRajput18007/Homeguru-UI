"use client";

import { useState } from "react";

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

export default function StudentSignupClient() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName]   = useState("");
  const [email, setEmail]         = useState("");
  const [phone, setPhone]         = useState("");
  const [password, setPassword]   = useState("");
  const [created, setCreated]     = useState(false);
  const [showPass, setShowPass]   = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim() || !email.trim() || !phone.trim()) return;
    setCreated(true);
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
        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <a href="/" style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
            <img src="/logo.webp" alt="HomeGuru" style={{ height: 32, width: "auto" }} />
          </a>
          <div style={{ display: "inline-flex", background: "var(--pl-mist)", borderRadius: 999, padding: 4, gap: 4 }}>
            <a
              href="/student-signup"
              style={{ padding: "6px 16px", borderRadius: 999, fontSize: "0.8125rem", fontWeight: 600, background: "var(--pl-ink)", color: "var(--pl-paper)", textDecoration: "none" }}
            >
              Student
            </a>
            <a
              href="/become-a-tutor"
              style={{ padding: "6px 16px", borderRadius: 999, fontSize: "0.8125rem", fontWeight: 500, color: "var(--pl-ink-soft)", textDecoration: "none" }}
            >
              Tutor
            </a>
          </div>
        </div>

        {/* Form body */}
        <div style={{ maxWidth: 440, width: "100%", margin: "32px auto" }}>
          <h1
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(1.6rem, 3.2vw, 2.2rem)",
              color: "var(--pl-ink)",
              margin: "0 0 6px",
              fontWeight: 400,
              letterSpacing: "-0.025em",
              lineHeight: 1.1,
            }}
          >
            Start learning today
          </h1>
          <p style={{ fontSize: "0.9375rem", color: "var(--pl-ink-soft)", margin: "0 0 24px", lineHeight: 1.6 }}>
            Create your student account — it&apos;s free
          </p>

          {created ? (
            <div style={{ background: "var(--pl-honey-soft)", border: "1px solid var(--pl-line)", borderRadius: 16, padding: "24px 20px" }}>
              <p style={{ fontSize: "1.0625rem", fontWeight: 600, color: "var(--pl-ink)", margin: "0 0 8px" }}>
                Welcome to HomeGuru, {firstName}!
              </p>
              <p style={{ fontSize: "0.875rem", color: "var(--pl-ink-soft)", margin: "0 0 16px", lineHeight: 1.6 }}>
                Your student account is ready. Browse 10,000+ verified tutors and book your first free demo session.
              </p>
              <a
                href="/find-tutor"
                style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "var(--pl-ink)", color: "var(--pl-paper)", padding: "11px 22px", borderRadius: 999, fontSize: "0.875rem", fontWeight: 600, textDecoration: "none" }}
              >
                Find your tutor →
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>

              {/* Personal info */}
              <div>
                <p style={{ fontSize: "0.6875rem", fontWeight: 600, color: "var(--pl-ink-faint)", textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 10px" }}>
                  Personal info
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <div>
                    <p style={{ fontSize: "0.6875rem", color: "var(--pl-ink-faint)", margin: "0 0 5px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>First name</p>
                    <input type="text" required placeholder="Ravi" value={firstName} onChange={(e) => setFirstName(e.target.value)} style={inputStyle} />
                  </div>
                  <div>
                    <p style={{ fontSize: "0.6875rem", color: "var(--pl-ink-faint)", margin: "0 0 5px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Last name</p>
                    <input type="text" required placeholder="Sharma" value={lastName} onChange={(e) => setLastName(e.target.value)} style={inputStyle} />
                  </div>
                </div>
              </div>

              <div>
                <p style={{ fontSize: "0.6875rem", color: "var(--pl-ink-faint)", margin: "0 0 5px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Email address</p>
                <input type="email" required placeholder="ravi@example.com" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
              </div>

              <div>
                <p style={{ fontSize: "0.6875rem", color: "var(--pl-ink-faint)", margin: "0 0 5px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Phone number</p>
                <input type="tel" required placeholder="98765 43210" value={phone} onChange={(e) => setPhone(e.target.value)} style={inputStyle} />
              </div>

              {/* Security */}
              <div>
                <p style={{ fontSize: "0.6875rem", fontWeight: 600, color: "var(--pl-ink-faint)", textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 10px" }}>
                  Security
                </p>
                <p style={{ fontSize: "0.6875rem", color: "var(--pl-ink-faint)", margin: "0 0 5px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Password</p>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    placeholder="Min. 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ ...inputStyle, paddingRight: 44 }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", background: "none", border: "none", cursor: "pointer", color: "var(--pl-ink-faint)", fontSize: 13, fontFamily: "inherit" }}
                  >
                    {showPass ? "hide" : "show"}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                style={{ background: "var(--pl-ink)", color: "var(--pl-paper)", border: "none", borderRadius: 999, padding: "13px 20px", fontSize: "0.9375rem", fontWeight: 600, cursor: "pointer", fontFamily: "Matter, sans-serif", marginTop: 4, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "background 0.2s" }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#3a313f")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "var(--pl-ink)")}
              >
                Create Account
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              <p style={{ fontSize: "0.75rem", color: "var(--pl-ink-faint)", textAlign: "center", margin: 0 }}>
                By signing up you agree to our{" "}
                <a href="/terms-of-use" style={{ color: "var(--pl-honey-deep)" }}>Terms</a>
                {" "}&amp;{" "}
                <a href="/privacy-policy" style={{ color: "var(--pl-honey-deep)" }}>Privacy Policy</a>
              </p>
            </form>
          )}
        </div>

        <p style={{ fontSize: "0.75rem", color: "var(--pl-ink-faint)", margin: 0 }}>
          ©2026 HomeGuru · Already have an account?{" "}
          <a href="https://app.homeguruworld.com/login?source=homeguruworld" style={{ color: "var(--pl-honey-deep)", fontWeight: 600 }}>Login</a>
        </p>
      </div>
      {/* -- Right: illustration -- */}
      <div
        style={{
          background: "var(--pl-mist)",
          borderLeft: "1px solid var(--pl-line)",
          position: "relative",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "100%",
        }}
      >
        {/* paint wash */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: "url(/paint-honey.webp)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            opacity: 0.06,
            pointerEvents: "none",
          }}
        />

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/Students-cuate.png"
          alt="Students learning together"
          style={{
            position: "relative",
            zIndex: 1,
            display: "block",
            width: "80%",
            maxWidth: 420,
            height: "auto",
            animation: "studentFloat 5s ease-in-out infinite",
          }}
        />

        <style>{`
          @keyframes studentFloat {
            0%, 100% { transform: translateY(0); }
            50%       { transform: translateY(-12px); }
          }
        `}</style>
      </div>
    </div>
  );
}
