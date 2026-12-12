"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

const inputStyle: React.CSSProperties = {
  padding: "11px 14px",
  borderRadius: 10,
  border: "1px solid var(--pl-line)",
  fontSize: "0.9375rem",
  fontFamily:
    'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
  color: "var(--pl-ink)",
  background: "var(--pl-paper)",
  outline: "none",
  width: "100%",
};

const JOURNEY_STEPS = [
  { n: "01", label: "Register & verify your email" },
  { n: "02", label: "Pay Rs.599 (incl. GST) listing fee" },
  { n: "03", label: "Upload ID verification" },
  { n: "04", label: "Create your tutor profile" },
  { n: "05", label: "Share your teaching journey" },
  { n: "06", label: "Add subjects and skills" },
  { n: "07", label: "Complete qualification test" },
  { n: "08", label: "Add bank details & go live" },
];

const ACTIVITY_ITEMS = [
  { icon: "👤", label: "New Student" },
  { icon: "✓", label: "Session Completed" },
  { icon: "🎥", label: "Online Demo" },
  { icon: "₹", label: "Payment Received" },
  { icon: "★", label: "5-Star Review" },
];

export default function BecomeTutorClient() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  // Looping 0..8 checked step counter matching reference video
  const [checkedCount, setCheckedCount] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCheckedCount(JOURNEY_STEPS.length);
      return;
    }

    const timer = setInterval(() => {
      setCheckedCount((prev) => (prev >= JOURNEY_STEPS.length + 2 ? 0 : prev + 1));
    }, 900);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !phone.trim() || !password.trim()) {
      setError("Please fill in all required fields.");
      return;
    }
    if (!/^\d{10}$/.test(phone.trim())) {
      setError("Phone number must be exactly 10 digits.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.com$/i.test(email.trim())) {
      setError("Please enter a valid email address ending with .com.");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div
      className="pl"
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))",
        fontFamily:
          'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
        background: "var(--pl-paper)",
      }}
    >
      {/* ── Left: Tutor Signup Form ── */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "28px clamp(20px, 5vw, 64px)",
        }}
      >
        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12 }}>
          <Link href="/" style={{ display: "inline-flex", alignItems: "center", textDecoration: "none" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.webp" alt="HomeGuru" style={{ height: 32, width: "auto" }} />
          </Link>
          <div style={{ display: "inline-flex", background: "var(--pl-mist)", borderRadius: 999, padding: 4, gap: 4 }}>
            <Link
              href="/student-signup"
              style={{
                padding: "6px 16px",
                borderRadius: 999,
                fontSize: "0.8125rem",
                fontWeight: 500,
                color: "var(--pl-ink-soft)",
                textDecoration: "none",
              }}
            >
              Student
            </Link>
            <Link
              href="/become-a-tutor"
              style={{
                padding: "6px 16px",
                borderRadius: 999,
                fontSize: "0.8125rem",
                fontWeight: 600,
                background: "#111111",
                color: "#ffffff",
                textDecoration: "none",
              }}
            >
              Tutor
            </Link>
          </div>
        </div>

        {/* Form body */}
        <div style={{ maxWidth: 440, width: "100%", margin: "32px auto" }}>
          <h1
            style={{
              fontSize: "clamp(1.75rem, 3.2vw, 2.35rem)",
              color: "#111111",
              margin: "0 0 6px",
              fontWeight: 400,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
            }}
          >
            Start teaching today
          </h1>
          <p style={{ fontSize: "0.9375rem", color: "var(--pl-ink-soft)", margin: "0 0 24px", lineHeight: 1.6 }}>
            Create your tutor account — ₹599 (incl. GST) / year
          </p>

          {submitted ? (
            <div style={{ background: "var(--pl-honey-soft)", border: "1px solid var(--pl-line)", borderRadius: 16, padding: "24px 20px" }}>
              <p style={{ fontSize: "1.0625rem", fontWeight: 600, color: "#111111", margin: "0 0 8px" }}>
                Welcome to HomeGuru, {firstName}!
              </p>
              <p style={{ fontSize: "0.875rem", color: "var(--pl-ink-soft)", margin: "0 0 16px", lineHeight: 1.6 }}>
                Your tutor account request has been received. Our verification team will reach out on{" "}
                <strong>{phone}</strong> to complete your onboarding.
              </p>
              <Link href="/teach" className="pl-btn">
                Explore Teaching Tools →
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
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

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <div>
                  <p style={{ fontSize: "0.6875rem", color: "var(--pl-ink-faint)", margin: "0 0 5px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Email address</p>
                  <input type="email" required placeholder="ravi@example.com" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
                </div>
                <div>
                  <p style={{ fontSize: "0.6875rem", color: "var(--pl-ink-faint)", margin: "0 0 5px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Phone number</p>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    inputMode="numeric"
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    style={inputStyle}
                  />
                </div>
              </div>

              <div>
                <p style={{ fontSize: "0.6875rem", fontWeight: 600, color: "var(--pl-ink-faint)", textTransform: "uppercase", letterSpacing: "0.1em", margin: "4px 0 8px" }}>
                  Security
                </p>
                <p style={{ fontSize: "0.6875rem", color: "var(--pl-ink-faint)", margin: "0 0 5px", letterSpacing: "0.06em", textTransform: "uppercase", fontWeight: 600 }}>Password</p>
                <div style={{ position: "relative" }}>
                  <input
                    type={showPass ? "text" : "password"}
                    required
                    minLength={8}
                    placeholder="Min. 8 characters"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ ...inputStyle, paddingRight: 52 }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    style={{
                      position: "absolute",
                      right: 12,
                      top: "50%",
                      transform: "translateY(-50%)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      color: "var(--pl-ink-faint)",
                      fontSize: 13,
                      fontFamily: "inherit",
                    }}
                  >
                    {showPass ? "hide" : "show"}
                  </button>
                </div>
              </div>

              {error && (
                <div
                  style={{
                    padding: "10px 12px",
                    borderRadius: 8,
                    background: "#fef2f2",
                    border: "1px solid #fecaca",
                    color: "#b91c1c",
                    fontSize: "0.8125rem",
                    fontWeight: 500,
                  }}
                >
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="pl-btn"
                style={{ width: "100%", justifyContent: "center", marginTop: 4 }}
              >
                Create Account — ₹599 (incl. GST) / year →
              </button>

              <p style={{ fontSize: "0.72rem", color: "var(--pl-ink-faint)", textAlign: "center", margin: 0, lineHeight: 1.5 }}>
                Annual membership fee · By signing up you agree to our{" "}
                <Link href="/terms-of-use" style={{ color: "var(--pl-honey-deep)" }}>Terms</Link>
                {" "}&amp;{" "}
                <Link href="/privacy-policy" style={{ color: "var(--pl-honey-deep)" }}>Privacy Policy</Link>
              </p>
            </form>
          )}
        </div>

        <p style={{ fontSize: "0.75rem", color: "var(--pl-ink-faint)", margin: 0 }}>
          ©2026 HomeGuru · Already have an account?{" "}
          <a href="https://app.homeguruworld.com/login?source=homeguruworld" style={{ color: "var(--pl-honey-deep)", fontWeight: 600 }}>Login</a>
        </p>
      </div>

      {/* ── Right: Animated Tutor Onboarding Panel matching reference video ── */}
      <div
        style={{
          padding: "clamp(14px, 2vw, 24px)",
          display: "flex",
          alignItems: "stretch",
        }}
      >
        <div
          style={{
            flex: 1,
            borderRadius: 24,
            background: "linear-gradient(160deg, #fdf7eb 0%, #faf1df 100%)",
            border: "1px solid rgba(217, 145, 30, 0.16)",
            padding: "clamp(24px, 3.2vw, 36px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            gap: 24,
            overflow: "hidden",
          }}
        >
          {/* Top Heading */}
          <div style={{ textAlign: "center", maxWidth: 460, margin: "0 auto" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "5px 12px",
                borderRadius: 999,
                background: "#ffffff",
                border: "1px solid rgba(217, 145, 30, 0.25)",
                fontSize: "0.6875rem",
                fontWeight: 600,
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "var(--pl-honey-deep)",
                marginBottom: 14,
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--pl-honey-deep)" }} />
              Now Accepting Tutors
            </span>
            <h2
              style={{
                margin: "0 0 8px",
                fontWeight: 500,
                fontSize: "clamp(1.65rem, 2.8vw, 2.25rem)",
                lineHeight: 1.12,
                letterSpacing: "-0.03em",
                color: "#111111",
              }}
            >
              Become a Tutor
              <br />
              on <span style={{ color: "var(--pl-honey-deep)" }}>HomeGuru</span>
            </h2>
            <p style={{ margin: 0, fontSize: "0.875rem", color: "#52525b" }}>
              Join 10,000+ verified tutors teaching 1-on-1 across India.
            </p>
          </div>

          {/* 3-Card Bento Grid matching reference video */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0, 0.85fr) minmax(0, 1.35fr) minmax(0, 0.75fr)",
              gap: 12,
              alignItems: "center",
            }}
            className="tutor-bento-grid"
          >
            {/* Left Mini Card: Features */}
            <div
              className="hidden sm:flex"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(17,17,17,0.08)",
                borderRadius: 16,
                padding: 14,
                flexDirection: "column",
                gap: 12,
                boxShadow: "0 8px 24px rgba(17,17,17,0.05)",
              }}
            >
              <div
                style={{
                  padding: "6px 10px",
                  borderRadius: 8,
                  border: "1px solid rgba(17,17,17,0.08)",
                  fontSize: "0.72rem",
                  color: "#6b6b6b",
                }}
              >
                ✦ Features...
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                {["Smart AI App", "AI Insights", "Lesson Hub", "Live Share"].map((feat) => (
                  <div
                    key={feat}
                    style={{
                      padding: "10px 6px",
                      borderRadius: 8,
                      background: "#fafaf9",
                      border: "1px solid rgba(17,17,17,0.06)",
                      fontSize: "0.68rem",
                      fontWeight: 500,
                      color: "#111111",
                      textAlign: "center",
                    }}
                  >
                    {feat}
                  </div>
                ))}
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.68rem", color: "#8c8591", paddingTop: 4 }}>
                <span>Help</span>
                <span style={{ color: "var(--pl-honey-deep)", fontWeight: 600 }}>Add</span>
              </div>
            </div>

            {/* Center Card: Animated "Your Journey" 8-Step Checklist */}
            <div
              style={{
                background: "#ffffff",
                border: "1px solid rgba(17,17,17,0.09)",
                borderRadius: 18,
                padding: "18px 16px",
                boxShadow: "0 16px 38px rgba(17,17,17,0.08)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                <strong style={{ fontSize: "0.875rem", color: "#111111" }}>Your Journey</strong>
                <span style={{ fontSize: "0.72rem", color: "var(--pl-honey-deep)", fontWeight: 600 }}>
                  {Math.min(checkedCount, JOURNEY_STEPS.length)}/{JOURNEY_STEPS.length}
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {JOURNEY_STEPS.map((step, idx) => {
                  const isDone = idx < checkedCount;
                  return (
                    <div
                      key={step.n}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        padding: "5px 6px",
                        borderRadius: 8,
                        background: isDone ? "rgba(22, 163, 74, 0.05)" : "transparent",
                        transition: "background 0.3s ease",
                      }}
                    >
                      <span
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: "50%",
                          background: isDone ? "#16a34a" : "#f4f4f3",
                          color: isDone ? "#ffffff" : "#6b6b6b",
                          fontSize: "0.65rem",
                          fontWeight: 700,
                          display: "grid",
                          placeItems: "center",
                          flexShrink: 0,
                          transition: "all 0.3s ease",
                        }}
                      >
                        {isDone ? "✓" : step.n}
                      </span>
                      <span
                        style={{
                          fontSize: "0.76rem",
                          fontWeight: isDone ? 500 : 400,
                          color: isDone ? "#111111" : "#6b6b6b",
                          transition: "color 0.3s ease",
                        }}
                      >
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Mini Card: Activity */}
            <div
              className="hidden sm:flex"
              style={{
                background: "#ffffff",
                border: "1px solid rgba(17,17,17,0.08)",
                borderRadius: 16,
                padding: 14,
                flexDirection: "column",
                gap: 10,
                boxShadow: "0 8px 24px rgba(17,17,17,0.05)",
              }}
            >
              <strong style={{ fontSize: "0.8rem", color: "#111111" }}>Activity</strong>
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {ACTIVITY_ITEMS.map((act) => (
                  <div key={act.label} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: "0.72rem", color: "#3f3f46" }}>
                    <span
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: 6,
                        background: "var(--pl-honey-soft)",
                        color: "var(--pl-honey-deep)",
                        display: "grid",
                        placeItems: "center",
                        fontSize: "0.68rem",
                        fontWeight: 700,
                        flexShrink: 0,
                      }}
                    >
                      {act.icon}
                    </span>
                    <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{act.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <style>{`
            @media (max-width: 639px) {
              .tutor-bento-grid {
                grid-template-columns: 1fr !important;
              }
            }
          `}</style>
        </div>
      </div>
    </div>
  );
}
