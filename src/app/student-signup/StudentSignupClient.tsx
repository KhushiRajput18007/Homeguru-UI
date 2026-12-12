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

const QUERY_TEXT = "What is Electromagnetism?";

export default function StudentSignupClient() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [created, setCreated] = useState(false);
  const [showPass, setShowPass] = useState(false);

  // Right-panel Guru AI animation state (cycles 0 -> 11.5s)
  const [elapsedMs, setElapsedMs] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setElapsedMs(10500);
      return;
    }

    const CYCLE = 12000;
    const start = performance.now();
    const timer = setInterval(() => {
      setElapsedMs((performance.now() - start) % CYCLE);
    }, 60);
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
    setCreated(true);
  };

  // Derive animation stages from elapsedMs
  const showSearchHero = elapsedMs < 2400;
  const typedChars = Math.min(
    QUERY_TEXT.length,
    Math.max(0, Math.floor((elapsedMs - 400) / 55))
  );
  const typedQuery = QUERY_TEXT.slice(0, typedChars);

  const showUserQ1 = elapsedMs >= 2400;
  const stepSearchWeb = elapsedMs >= 2600;
  const doneSearchWeb = elapsedMs >= 3300;
  const stepReadSources = elapsedMs >= 3300;
  const doneReadSources = elapsedMs >= 4100;
  const stepAnswerReady = elapsedMs >= 4100;
  const showAnswerText = elapsedMs >= 4400;

  const showUserQ2 = elapsedMs >= 6400;
  const stepFindTutors = elapsedMs >= 6800;
  const doneFindTutors = elapsedMs >= 7600;
  const stepMatchPrefs = elapsedMs >= 7600;
  const doneMatchPrefs = elapsedMs >= 8400;
  const stepFound3 = elapsedMs >= 8400;
  const showFoundCard = elapsedMs >= 8800;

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
      {/* ── Left: Signup Form ── */}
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
                fontWeight: 600,
                background: "#111111",
                color: "#ffffff",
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
                fontWeight: 500,
                color: "var(--pl-ink-soft)",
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
            Start learning today
          </h1>
          <p style={{ fontSize: "0.9375rem", color: "var(--pl-ink-soft)", margin: "0 0 24px", lineHeight: 1.6 }}>
            Create your student account — it&apos;s free
          </p>

          {created ? (
            <div style={{ background: "var(--pl-honey-soft)", border: "1px solid var(--pl-line)", borderRadius: 16, padding: "24px 20px" }}>
              <p style={{ fontSize: "1.0625rem", fontWeight: 600, color: "#111111", margin: "0 0 8px" }}>
                Welcome to HomeGuru, {firstName}!
              </p>
              <p style={{ fontSize: "0.875rem", color: "var(--pl-ink-soft)", margin: "0 0 16px", lineHeight: 1.6 }}>
                Your student account is ready. Browse 10,000+ verified tutors and book your first free demo session.
              </p>
              <Link href="/find-tutor" className="pl-btn">
                Find your tutor →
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
                Create Account →
              </button>

              <p style={{ fontSize: "0.75rem", color: "var(--pl-ink-faint)", textAlign: "center", margin: 0 }}>
                By signing up you agree to our{" "}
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

      {/* ── Right: Animated Guru AI Panel matching reference video ── */}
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
            padding: "clamp(20px, 3vw, 32px)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            minHeight: 540,
          }}
        >
          {/* Top Bar */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: "var(--pl-honey-deep)",
                  color: "#ffffff",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 700,
                  fontSize: "0.95rem",
                }}
              >
                ✦
              </span>
              <div>
                <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#111111" }}>Guru AI</div>
                <div style={{ fontSize: "0.72rem", color: "#6b6b6b" }}>1-on-1 Study Companion · AI</div>
              </div>
            </div>

            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 10px",
                borderRadius: 999,
                background: "#ffffff",
                border: "1px solid rgba(17,17,17,0.08)",
                fontSize: "0.72rem",
                fontWeight: 600,
                color: "#059669",
              }}
            >
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e" }} />
              Online
            </span>
          </div>

          {/* Animated Center Stage */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: showSearchHero ? "center" : "flex-start",
              paddingBlock: 28,
              gap: 14,
              maxWidth: 520,
              width: "100%",
              marginInline: "auto",
            }}
          >
            {showSearchHero ? (
              <div style={{ textAlign: "center" }}>
                <p style={{ margin: "0 0 18px", fontSize: "1.35rem", fontWeight: 500, color: "#111111", letterSpacing: "-0.02em" }}>
                  Ask anything.
                </p>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 10,
                    background: "#ffffff",
                    border: "1px solid rgba(17,17,17,0.1)",
                    borderRadius: 999,
                    padding: "8px 8px 8px 18px",
                    boxShadow: "0 10px 28px rgba(17,17,17,0.06)",
                    maxWidth: 420,
                    marginInline: "auto",
                  }}
                >
                  <span style={{ fontSize: "0.875rem", color: typedQuery ? "#111111" : "#9ca3af", textAlign: "left" }}>
                    {typedQuery || "Search..."}
                    <span style={{ opacity: Math.floor(elapsedMs / 350) % 2 === 0 ? 1 : 0 }}>|</span>
                  </span>
                  <span
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      background: typedQuery ? "#111111" : "#f4f4f3",
                      color: typedQuery ? "#ffffff" : "#9ca3af",
                      display: "grid",
                      placeItems: "center",
                      fontSize: "0.85rem",
                      flexShrink: 0,
                      transition: "background 0.2s",
                    }}
                  >
                    →
                  </span>
                </div>
              </div>
            ) : (
              <>
                {/* User Question 1 */}
                {showUserQ1 && (
                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <div
                      style={{
                        background: "#ffffff",
                        border: "1px solid rgba(17,17,17,0.08)",
                        borderRadius: "14px 14px 4px 14px",
                        padding: "10px 14px",
                        fontSize: "0.84rem",
                        fontWeight: 500,
                        color: "#111111",
                        boxShadow: "0 4px 14px rgba(17,17,17,0.04)",
                      }}
                    >
                      What is Electromagnetism?
                    </div>
                  </div>
                )}

                {/* AI Research Steps */}
                <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: "0.8rem", color: "#52525b" }}>
                  {stepSearchWeb && (
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: doneSearchWeb ? "#16a34a" : "var(--pl-honey-deep)", fontWeight: 700 }}>
                        {doneSearchWeb ? "✓" : "◌"}
                      </span>
                      <span>Searching the web</span>
                    </div>
                  )}
                  {stepReadSources && (
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: doneReadSources ? "#16a34a" : "var(--pl-honey-deep)", fontWeight: 700 }}>
                        {doneReadSources ? "✓" : "◌"}
                      </span>
                      <span>Reading 4 sources</span>
                    </div>
                  )}
                  {stepAnswerReady && (
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: "#16a34a", fontWeight: 700 }}>✓</span>
                      <span style={{ color: "#111111", fontWeight: 500 }}>Your answer is ready</span>
                    </div>
                  )}
                </div>

                {/* AI Answer */}
                {showAnswerText && (
                  <p style={{ margin: "2px 0 4px", fontSize: "0.875rem", lineHeight: 1.6, color: "#111111" }}>
                    Electromagnetism studies how electric charges and magnetic fields interact. It unifies electricity and magnetism into one framework.
                  </p>
                )}

                {/* User Question 2 */}
                {showUserQ2 && (
                  <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 4 }}>
                    <div
                      style={{
                        background: "#ffffff",
                        border: "1px solid rgba(17,17,17,0.08)",
                        borderRadius: "14px 14px 4px 14px",
                        padding: "10px 14px",
                        fontSize: "0.84rem",
                        fontWeight: 500,
                        color: "#111111",
                        boxShadow: "0 4px 14px rgba(17,17,17,0.04)",
                      }}
                    >
                      Can you find me a tutor for this?
                    </div>
                  </div>
                )}

                {/* Tutor Matching Steps */}
                <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: "0.8rem", color: "#52525b" }}>
                  {stepFindTutors && (
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: doneFindTutors ? "#16a34a" : "var(--pl-honey-deep)", fontWeight: 700 }}>
                        {doneFindTutors ? "✓" : "◌"}
                      </span>
                      <span>Finding expert tutors</span>
                    </div>
                  )}
                  {stepMatchPrefs && (
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: doneMatchPrefs ? "#16a34a" : "var(--pl-honey-deep)", fontWeight: 700 }}>
                        {doneMatchPrefs ? "✓" : "◌"}
                      </span>
                      <span>Matching your preferences</span>
                    </div>
                  )}
                  {stepFound3 && (
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ color: "#16a34a", fontWeight: 700 }}>✓</span>
                      <span style={{ color: "#111111", fontWeight: 500 }}>Found 3 tutors!</span>
                    </div>
                  )}
                </div>

                {/* Matched Tutor Card */}
                {showFoundCard && (
                  <div>
                    <div style={{ fontSize: "0.75rem", fontWeight: 600, color: "#6b6b6b", marginBottom: 6 }}>
                      Found
                    </div>
                    <div
                      style={{
                        background: "#ffffff",
                        border: "1px solid rgba(17,17,17,0.08)",
                        borderRadius: 12,
                        padding: "12px 14px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 10,
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: "50%",
                            background: "#111111",
                            color: "#ffffff",
                            fontWeight: 600,
                            fontSize: "0.82rem",
                            display: "grid",
                            placeItems: "center",
                          }}
                        >
                          D
                        </span>
                        <div>
                          <div style={{ fontSize: "0.84rem", fontWeight: 600, color: "#111111" }}>
                            Dushyant Diwakar ✓
                          </div>
                          <div style={{ fontSize: "0.72rem", color: "#6b6b6b" }}>
                            Physics · Electromagnetism · ★ 4.9
                          </div>
                        </div>
                      </div>
                      <span style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--pl-honey-deep)" }}>
                        ₹650/hr
                      </span>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Bottom Caption */}
          <div style={{ textAlign: "center", paddingTop: 12 }}>
            <h2
              style={{
                margin: "0 0 6px",
                fontWeight: 500,
                fontSize: "clamp(1.35rem, 2.2vw, 1.75rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.025em",
                color: "#111111",
              }}
            >
              Find Your Perfect
              <br />
              <span style={{ color: "var(--pl-honey-deep)" }}>Tutor on HomeGuru</span>
            </h2>
            <p style={{ margin: 0, fontSize: "0.8125rem", color: "#6b6b6b" }}>
              Join 30,000+ students learning 1-on-1 with expert tutors.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
