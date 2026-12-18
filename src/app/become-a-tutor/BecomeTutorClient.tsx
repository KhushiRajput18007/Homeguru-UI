"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Award, Calendar, CheckCircle2, FileText, Globe, IndianRupee } from "lucide-react";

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
  "Register & verify your email",
  "Pay Rs.599 (incl. GST) listing fee",
  "Upload ID verification",
  "Create your tutor profile",
  "Share your teaching journey",
  "Add subjects and skills",
  "Complete qualification test",
  "Add bank details & go live",
];

const FEATURE_FOLDERS = [
  "Smart VC App",
  "AI Powered Insights",
  "Advanced LLM for Test",
  "+ More",
];

const ACTIVITY_ITEMS = [
  { name: "New Student Request", Icon: FileText },
  { name: "Session Scheduled", Icon: Calendar },
  { name: "Demo Completed", Icon: Globe },
  { name: "Payment Received", Icon: IndianRupee },
  { name: "5-Star Review", Icon: Award },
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

  // Active step index (0..JOURNEY_STEPS.length) for spinner -> checkmark -> reveal animation
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setActiveStep(JOURNEY_STEPS.length);
      return;
    }

    const timer = setInterval(() => {
      setActiveStep((prev) => (prev >= JOURNEY_STEPS.length + 1 ? 0 : prev + 1));
    }, 850);
    return () => clearInterval(timer);
  }, []);

  const replayJourney = () => {
    setActiveStep(0);
  };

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
        gridTemplateColumns: "repeat(auto-fit, minmax(min(360px, 100%), 1fr))",
        fontFamily:
          'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
        background: "var(--pl-paper)",
      }}
    >
      <style>{`
        @keyframes gridReveal {
          0% { clip-path: circle(0% at 50% 50%); }
          100% { clip-path: circle(150% at 50% 50%); }
        }
        @keyframes panelSlideUp {
          0% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes journeyTextReveal {
          0% { opacity: 0; transform: translateX(-8px); }
          100% { opacity: 1; transform: translateX(0); }
        }
        @keyframes journeySpinner {
          to { transform: rotate(360deg); }
        }
        @keyframes journeyNumPop {
          0% { transform: scale(0.7); opacity: 0; }
          60% { transform: scale(1.15); }
          100% { transform: scale(1); opacity: 1; }
        }
        .journey-spinner {
          width: 26px;
          height: 26px;
          border-radius: 50%;
          border: 2.5px solid #fde6c4;
          border-top-color: #d9911e;
          animation: journeySpinner 0.7s linear infinite;
          flex-shrink: 0;
        }
        .journey-text-reveal {
          animation: journeyTextReveal 0.35s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
        }
        .journey-num-pop {
          animation: journeyNumPop 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1) both;
        }
        .grid-bg-animated {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(to right, rgba(217, 145, 30, 0.14) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(217, 145, 30, 0.14) 1px, transparent 1px);
          background-size: 48px 48px;
          background-position: 24px 24px;
          animation: gridReveal 2500ms cubic-bezier(0.22, 1, 0.36, 1) 0s 1 normal forwards;
          pointer-events: none;
          z-index: 0;
        }
        .card-hover {
          transition: transform 0.25s ease, box-shadow 0.25s ease, filter 0.25s ease, opacity 0.25s ease;
        }
        .cards-group:hover .card-hover {
          filter: blur(2px);
          opacity: 0.5;
          transform: scale(0.98);
        }
        .cards-group:hover .card-hover:hover {
          filter: blur(0px);
          opacity: 1;
          transform: translateY(-6px) scale(1.02);
          box-shadow: 0 28px 56px rgba(0, 0, 0, 0.16) !important;
          z-index: 10 !important;
        }
        .folder-item {
          transition: all 0.2s ease;
        }
        .folder-item:hover {
          background: #f5f5f5;
          transform: scale(0.98);
        }
        .context-item {
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .context-item:hover {
          background: #fdf1d8;
        }
        .progress-check-item {
          display: flex;
          align-items: center;
        }
        @media (max-width: 960px) {
          .cards-group {
            flex-direction: column !important;
            align-items: center !important;
            gap: 16px !important;
          }
          .tutor-card-left,
          .tutor-card-center,
          .tutor-card-right {
            margin-top: 0 !important;
            margin-left: 0 !important;
            margin-right: 0 !important;
          }
        }
      `}</style>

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
              <div className="flex items-center gap-2 mb-2">
                <CheckCircle2 size={20} style={{ color: "#d9911e" }} />
                <p style={{ fontSize: "1.0625rem", fontWeight: 600, color: "#111111", margin: 0 }}>
                  Welcome to HomeGuru, {firstName}!
                </p>
              </div>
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

      {/* ── Right: Animated Tutor Onboarding Panel (exact HTML animations) ── */}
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
            position: "relative",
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
          {/* Animated circular grid reveal */}
          <div className="grid-bg-animated" aria-hidden="true" />

          {/* Top Heading */}
          <div style={{ position: "relative", zIndex: 2, textAlign: "center", maxWidth: 460, margin: "0 auto" }}>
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
                fontWeight: 400,
                fontSize: "clamp(1.65rem, 2.8vw, 2.35rem)",
                lineHeight: 1.15,
                letterSpacing: "-0.025em",
                color: "#1f1f1f",
              }}
            >
              Become a Tutor
              <br />
              on <span style={{ color: "#0A2156", fontWeight: 500 }}>Home</span>
              <span style={{ color: "#d9911e", fontWeight: 500 }}>Guru</span>
            </h2>
            <p style={{ margin: 0, fontSize: "0.875rem", color: "#5d5562", lineHeight: 1.6 }}>
              Join 10,000+ verified tutors teaching 1-on-1 across India.
            </p>
          </div>

          {/* 3 Staggered Floating Cards with Blur-Focus Hover & Slide-Up Entrance */}
          <div
            className="cards-group"
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-start",
              justifyContent: "center",
              gap: 10,
              width: "100%",
              maxWidth: 820,
              margin: "0 auto",
              position: "relative",
              zIndex: 5,
              overflow: "visible",
            }}
          >
            {/* Left Card: Features Folder Grid */}
            <div
              className="card-hover tutor-card-left"
              style={{
                flex: "0 0 auto",
                marginTop: 0,
                marginLeft: "-39px",
                animation: "panelSlideUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) 0.3s both",
                position: "relative",
                zIndex: 1,
              }}
            >
              <div
                style={{
                  background: "#ffffff",
                  borderRadius: 16,
                  border: "1px solid #EBEBEB",
                  boxShadow: "0 17px 35px rgba(0, 0, 0, 0.1)",
                  overflow: "hidden",
                  width: 245,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "10px 12px",
                    borderBottom: "1px solid #F0F0F0",
                  }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: 4,
                      background: "#d9911e",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 20 20" fill="#ffffff" aria-hidden="true">
                      <path d="M16.5 3A1.5 1.5 0 0 1 18 4.5v11a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 2 15.5v-9A1.5 1.5 0 0 1 3.5 5h7.293l1.56-1.56.11-.1a1.5 1.5 0 0 1 .951-.34z" />
                    </svg>
                  </div>
                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      alignItems: "center",
                      gap: 6,
                      background: "#f8f8f8",
                      borderRadius: 6,
                      padding: "4px 8px",
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 20 20" fill="#bbbbbb" aria-hidden="true">
                      <path d="M8.5 2a6.5 6.5 0 0 1 4.935 10.728l4.419 4.419.064.078a.5.5 0 0 1-.693.693l-.079-.064-4.419-4.42A6.5 6.5 0 1 1 8.5 2m0 1a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11" />
                    </svg>
                    <span style={{ fontSize: 11, color: "#999999" }}>Features...</span>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, padding: 14 }}>
                  {FEATURE_FOLDERS.map((feat) => (
                    <div
                      key={feat}
                      className="folder-item"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        gap: 6,
                        padding: "10px 6px",
                        borderRadius: 10,
                        cursor: "pointer",
                      }}
                    >
                      <div
                        style={{
                          width: 48,
                          height: 48,
                          borderRadius: 10,
                          background: "#ffffff",
                          border: "1px solid #ede8e3",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <svg width="28" height="28" viewBox="0 0 40 40" fill="none" aria-hidden="true">
                          <path
                            d="M7.03516 6.5H16.4238C17.0868 6.5 17.7226 6.76367 18.1914 7.23242L18.9346 7.97461C19.5909 8.63094 20.481 8.99994 21.4092 9H33C34.3807 9 35.5 10.1193 35.5 11.5V14.5C35.5 15.8807 34.3807 17 33 17H7.09961C5.73032 17 4.61565 15.8985 4.59961 14.5293L4.53516 9.0293C4.51894 7.63729 5.64306 6.5 7.03516 6.5Z"
                            fill="#fdf1d8"
                          />
                          <rect x="4" y="13" width="32" height="20" rx="4" fill="#ffc565" stroke="#d9911e" strokeWidth="1.5" />
                        </svg>
                      </div>
                      <span style={{ fontSize: 10.5, fontWeight: 500, color: "#3f3f46", textAlign: "center", lineHeight: 1.25 }}>
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "10px 14px",
                    borderTop: "1px solid #F0F0F0",
                    fontSize: 11.5,
                    color: "#8c8591",
                  }}
                >
                  <span>Help</span>
                  <span style={{ color: "#d9911e", fontWeight: 600 }}>Add</span>
                </div>
              </div>
            </div>

            {/* Center Card: Animated "Your Journey" 8-Step Spinner -> Checkmark -> Reveal */}
            <div
              className="card-hover tutor-card-center"
              onMouseEnter={replayJourney}
              style={{
                flex: "0 0 auto",
                marginTop: 90,
                animation: "panelSlideUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) 0.5s both",
                position: "relative",
                zIndex: 2,
              }}
            >
              <div
                style={{
                  background: "#ffffff",
                  borderRadius: 16,
                  border: "1px solid #EBEBEB",
                  boxShadow: "0 17px 35px rgba(0, 0, 0, 0.1)",
                  overflow: "hidden",
                  width: 300,
                }}
              >
                <div
                  style={{
                    padding: "16px 18px 10px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontSize: 15, fontWeight: 500, color: "#1f1f1f" }}>Your Journey</span>
                  <div style={{ width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", color: "#bbbbbb" }}>
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M14.128 7.165a.502.502 0 0 1 .744.67l-4.5 5-.078.07a.5.5 0 0 1-.666-.07l-4.5-5-.06-.082a.501.501 0 0 1 .729-.656l.075.068L10 11.752z" />
                    </svg>
                  </div>
                </div>

                <div style={{ padding: "8px 18px 22px" }}>
                  {JOURNEY_STEPS.map((label, l) => {
                    const isSpinning = activeStep === l;
                    const isDone = activeStep > l;
                    return (
                      <div
                        key={label}
                        className="progress-check-item"
                        style={{
                          gap: 14,
                          marginBottom: l === JOURNEY_STEPS.length - 1 ? 0 : 14,
                        }}
                      >
                        {isSpinning ? (
                          <div className="journey-spinner" />
                        ) : isDone ? (
                          <div
                            className="journey-num-pop"
                            style={{
                              width: 26,
                              height: 26,
                              borderRadius: "50%",
                              background: "#fdf1d8",
                              border: "1.5px solid #ede8e3",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <svg width="13" height="13" viewBox="0 0 20 20" aria-hidden="true">
                              <path
                                fill="#b8740f"
                                d="M15.188 5.11a.5.5 0 0 1 .752.626l-.056.084-7.5 9a.5.5 0 0 1-.738.033l-3.5-3.5-.064-.078a.501.501 0 0 1 .693-.693l.078.064 3.113 3.113 7.15-8.58z"
                              />
                            </svg>
                          </div>
                        ) : (
                          <div
                            style={{
                              width: 26,
                              height: 26,
                              borderRadius: "50%",
                              background: "#f0f0f0",
                              border: "1.5px solid #e0e0e0",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            <span style={{ fontFamily: "ui-monospace, monospace", fontSize: 10, fontWeight: 600, color: "#bbbbbb" }}>
                              0{l + 1}
                            </span>
                          </div>
                        )}

                        {isDone ? (
                          <span
                            key={`revealed-${l}`}
                            className="journey-text-reveal"
                            style={{ fontSize: 13.5, color: "#333333", fontWeight: 400 }}
                          >
                            {label}
                          </span>
                        ) : (
                          <span style={{ fontSize: 13.5, color: isSpinning ? "#cccccc" : "#dddddd" }}>
                            {isSpinning ? label : "•••"}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Card: Activity Feed */}
            <div
              className="card-hover tutor-card-right"
              style={{
                flex: "0 0 auto",
                marginTop: 46,
                marginRight: "-53px",
                animation: "panelSlideUp 0.5s cubic-bezier(0.2, 0.9, 0.4, 1.1) 0.7s both",
                position: "relative",
                zIndex: 1,
              }}
            >
              <div
                style={{
                  background: "#ffffff",
                  borderRadius: 16,
                  border: "1px solid #EBEBEB",
                  boxShadow: "0 17px 35px rgba(0, 0, 0, 0.12)",
                  overflow: "hidden",
                  width: 210,
                }}
              >
                <div
                  style={{
                    padding: "14px 16px 8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontSize: 14, fontWeight: 500, color: "#1f1f1f" }}>Activity</span>
                  <div style={{ width: 22, height: 22, display: "flex", alignItems: "center", justifyContent: "center", color: "#bbbbbb" }}>
                    <svg width="18" height="18" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path d="M14.128 7.165a.502.502 0 0 1 .744.67l-4.5 5-.078.07a.5.5 0 0 1-.666-.07l-4.5-5-.06-.082a.501.501 0 0 1 .729-.656l.075.068L10 11.752z" />
                    </svg>
                  </div>
                </div>

                <div style={{ padding: "8px 12px 16px" }}>
                  {ACTIVITY_ITEMS.map(({ name, Icon }) => (
                    <div
                      key={name}
                      className="context-item"
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "8px 8px",
                        borderRadius: 8,
                        marginBottom: 2,
                      }}
                    >
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: 8,
                          background: "#fdf1d8",
                          border: "1px solid #ede8e3",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={14} color="#d9911e" />
                      </div>
                      <span style={{ fontSize: 12.5, color: "#555555", flex: 1 }}>{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
