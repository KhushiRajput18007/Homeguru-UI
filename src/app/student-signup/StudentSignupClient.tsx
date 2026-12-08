"use client";

import { useState } from "react";

export default function StudentSignupClient() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [created, setCreated] = useState(false);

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
        background: "#fff",
      }}
    >
      {/* Left Form Panel */}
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
                fontWeight: 600,
                background: "#1F1B2E",
                color: "#fff",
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
                fontWeight: 500,
                color: "#6B6880",
                textDecoration: "none",
              }}
            >
              Tutor
            </a>
          </div>
        </div>

        <div style={{ maxWidth: 440, width: "100%", margin: "32px auto" }}>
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
            Start learning today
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
            Create your student account — it&apos;s free
          </h1>
          <p style={{ fontSize: 14, color: "#6B6880", margin: "0 0 24px" }}>
            Join 30,000+ students learning 1-on-1 with verified tutors.
          </p>

          {created ? (
            <div
              style={{
                background: "#EEEAFB",
                border: "1px solid #EEEAFB",
                borderRadius: 16,
                padding: "24px 20px",
              }}
            >
              <p style={{ fontSize: 17, fontWeight: 600, color: "#1F1B2E", margin: "0 0 8px" }}>
                Welcome to HomeGuru, {firstName}!
              </p>
              <p style={{ fontSize: 13.5, color: "#6B6880", margin: "0 0 16px", lineHeight: 1.6 }}>
                Your student account is ready. Browse 10,000+ verified tutors and book your first free
                demo session.
              </p>
              <a
                href="/find-tutor"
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
                Find Your Tutor →
              </a>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <p style={{ fontSize: 12, fontWeight: 600, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 10px" }}>
                  Personal Info
                </p>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <input
                    type="text"
                    required
                    placeholder="First Name"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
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
                    placeholder="Last Name"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    style={{
                      padding: "11px 14px",
                      borderRadius: 12,
                      border: "1px solid #E2E8F0",
                      fontSize: 14,
                      outline: "none",
                    }}
                  />
                </div>
              </div>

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
                placeholder="Phone Number"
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

              <div>
                <p style={{ fontSize: 12, fontWeight: 600, color: "#94A3B8", textTransform: "uppercase", letterSpacing: "0.08em", margin: "0 0 10px" }}>
                  Security
                </p>
                <input
                  type="password"
                  required
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "11px 14px",
                    borderRadius: 12,
                    border: "1px solid #E2E8F0",
                    fontSize: 14,
                    outline: "none",
                  }}
                />
              </div>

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
                Create Account
              </button>

              <p style={{ fontSize: 12, color: "#94A3B8", textAlign: "center", margin: 0 }}>
                By signing up you agree to our{" "}
                <a href="/terms-of-use" style={{ color: "#5B47D6" }}>
                  Terms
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
          ©2026 HomeGuru • Already have an account?{" "}
          <a href="https://app.homeguruworld.com/login?source=homeguruworld" style={{ color: "#5B47D6", fontWeight: 600 }}>
            Login
          </a>
        </p>
      </div>

      {/* Right Visual Showcase */}
      <div
        style={{
          background: "linear-gradient(145deg, #1F1B2E 0%, #262626 100%)",
          color: "#fff",
          padding: "48px clamp(28px, 5vw, 64px)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 20,
            padding: 20,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
            <img src="/guruai.png" alt="Guru AI" style={{ width: 32, height: 32, borderRadius: 8 }} />
            <div>
              <p style={{ fontSize: 14, fontWeight: 600, margin: 0 }}>Guru AI</p>
              <p style={{ fontSize: 11, color: "#A3A3A3", margin: 0 }}>powered by HomeGuru AI • Online</p>
            </div>
          </div>
          <div
            style={{
              background: "rgba(255,255,255,0.07)",
              borderRadius: 12,
              padding: "11px 14px",
              fontSize: 13,
              color: "#D4D4D4",
            }}
          >
            Ask anything... &quot;Find me a Class 10 CBSE Maths tutor under ₹400/session&quot;
          </div>
        </div>

        <div style={{ margin: "32px 0" }}>
          <h2
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(28px, 3.5vw, 42px)",
              fontWeight: 400,
              margin: "0 0 12px",
              lineHeight: 1.15,
            }}
          >
            Find Your Perfect Tutor on <span style={{ color: "#5B47D6" }}>HomeGuru</span>
          </h2>
          <p style={{ fontSize: 15, color: "#A3A3A3", margin: 0, lineHeight: 1.65 }}>
            Join 30,000+ students learning 1-on-1 with expert tutors across CBSE, ICSE, IB, JEE,
            NEET, Coding &amp; Languages.
          </p>
        </div>

        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {["✓ Free 1-on-1 Demo", "✓ Verified Tutors", "✓ Starting ₹199/session"].map((pill) => (
            <span
              key={pill}
              style={{
                fontSize: 12.5,
                padding: "7px 14px",
                borderRadius: 999,
                background: "rgba(91, 71, 214,0.14)",
                color: "#7362E0",
                border: "1px solid rgba(91, 71, 214,0.3)",
              }}
            >
              {pill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
