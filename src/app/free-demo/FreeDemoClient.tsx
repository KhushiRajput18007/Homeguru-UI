"use client";

import { useState } from "react";

const POPULAR_SUBJECTS = [
  "Mathematics",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Science",
  "Accountancy",
  "Economics",
  "Hindi",
  "Computer Science",
  "History",
  "Geography",
  "Social Science",
  "French",
  "Sanskrit",
  "Business Studies",
];

const STEPS = [
  { num: "1", title: "Fill the form", desc: "Tell us your subject, city, and preferred time." },
  { num: "2", title: "Get matched", desc: "We match you with the best available verified tutor." },
  { num: "3", title: "Attend your demo", desc: "Join the live 1-on-1 video session. Ask questions freely." },
  { num: "4", title: "Decide freely", desc: "Continue only if you are 100% satisfied. No pressure." },
];

const FAQS = [
  {
    q: "Is the demo class really free?",
    a: "Yes, 100% free. No credit card, no payment, no hidden charges. Book a demo with any tutor and attend your first session completely free.",
  },
  {
    q: "How long is the free demo class?",
    a: "Free demo sessions are typically 30–45 minutes long, giving you enough time to interact with the tutor, ask questions, and evaluate their teaching style.",
  },
  {
    q: "Do I have to continue after the free demo?",
    a: "Not at all. There is zero obligation. You decide whether to book regular sessions with that tutor or try another tutor.",
  },
];

export default function FreeDemoClient() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Mathematics");
  const [grade, setGrade] = useState("Class 10");
  const [inquiry, setInquiry] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !phone.trim() || !email.trim() || !subject.trim() || !grade.trim()) {
      setError("Please fill in all required fields.");
      return;
    }
    if (!/^\d{10}$/.test(phone.trim())) {
      setError("Mobile number must be exactly 10 digits.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.com$/i.test(email.trim())) {
      setError("Please enter a valid email address ending with .com.");
      return;
    }
    setSubmitted(true);
  };

  return (
    <main style={{ fontFamily: "Matter, sans-serif", background: "#ffffff", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "112px 20px 0" }}>
        <nav
          style={{
            fontSize: 12,
            color: "#8c8591",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <a href="/" style={{ color: "#8c8591", textDecoration: "none" }}>
            Home
          </a>
          <span>/</span>
          <span style={{ color: "#555", fontWeight: 500 }}>Free Demo</span>
        </nav>
      </div>

      {/* Hero + Booking Form */}
      <section
        style={{
          background: "#fff",
          borderBottom: "1px solid #e4e1dd",
          padding: "40px 20px 48px",
          marginTop: 12,
        }}
      >
        <div
          style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 36,
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <h1
              style={{
                fontFamily: "'Season Mix', Georgia, serif",
                fontSize: "clamp(28px, 4vw, 46px)",
                color: "#231c26",
                margin: 0,
                fontWeight: 400,
                lineHeight: 1.12,
              }}
            >
              Book Your <span style={{ color: "#231c26" }}>Free Demo</span> Class
            </h1>
            <p style={{ fontSize: 15, color: "#5d5562", margin: 0, lineHeight: 1.75 }}>
              Live 1-on-1 session with a verified tutor. No credit card. No commitment. Just
              learning.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 4 }}>
              {[
                "✓ 100% Free",
                "✓ No Credit Card",
                "✓ 30–45 Min Session",
                "✓ Any Subject",
                "✓ Verified Tutor",
                "✓ Cancel Anytime",
              ].map((badge) => (
                <span
                  key={badge}
                  style={{
                    fontSize: 12,
                    fontWeight: 500,
                    color: "#334155",
                    background: "#F8FAFC",
                    border: "1px solid #e4e1dd",
                    padding: "6px 12px",
                    borderRadius: 999,
                  }}
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div
            style={{
              background: "#ffffff",
              border: "1px solid #e4e1dd",
              borderRadius: 20,
              padding: "26px 24px",
            }}
          >
            {submitted ? (
              <div style={{ textAlign: "center", padding: "20px 8px" }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: "#fdf1d8",
                    color: "#231c26",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 22,
                    fontWeight: 700,
                    marginBottom: 12,
                  }}
                >
                  ✓
                </div>
                <h2
                  style={{
                    fontFamily: "'Season Mix', Georgia, serif",
                    fontSize: 22,
                    color: "#231c26",
                    margin: "0 0 8px",
                  }}
                >
                  Demo Request Received!
                </h2>
                <p style={{ fontSize: 13.5, color: "#5d5562", margin: "0 0 18px", lineHeight: 1.6 }}>
                  We are matching you with a verified <strong>{subject}</strong> tutor for{" "}
                  <strong>{grade}</strong>. Our team will reach out on <strong>{phone}</strong>{" "}
                  shortly.
                </p>
                <a
                  href={`/find-tutor?q=${encodeURIComponent(subject)}`}
                  style={{
                    display: "inline-block",
                    background: "#231c26",
                    color: "#fff",
                    padding: "11px 22px",
                    borderRadius: 999,
                    fontSize: 13.5,
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  Browse {subject} Tutors Now
                </a>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                <p style={{ fontSize: 16, fontWeight: 600, color: "#231c26", margin: 0 }}>
                  Schedule Your Free Trial
                </p>
                <input
                  type="text"
                  required
                  placeholder="Student / Parent Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  style={{
                    padding: "11px 14px",
                    borderRadius: 12,
                    border: "1px solid #e4e1dd",
                    background: "#fff",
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
                    border: "1px solid #e4e1dd",
                    background: "#fff",
                    fontSize: 14,
                    outline: "none",
                  }}
                />
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    style={{
                      padding: "11px 12px",
                      borderRadius: 12,
                      border: "1px solid #e4e1dd",
                      background: "#fff",
                      fontSize: 14,
                    }}
                  >
                    {POPULAR_SUBJECTS.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                  <select
                    value={grade}
                    onChange={(e) => setGrade(e.target.value)}
                    style={{
                      padding: "11px 12px",
                      borderRadius: 12,
                      border: "1px solid #e4e1dd",
                      background: "#fff",
                      fontSize: 14,
                    }}
                  >
                    {[
                      "Class 1–5",
                      "Class 6–8",
                      "Class 9",
                      "Class 10",
                      "Class 11",
                      "Class 12",
                      "JEE / NEET",
                      "College / Adult",
                    ].map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  style={{
                    background: "#231c26",
                    color: "#fff",
                    border: "none",
                    borderRadius: 999,
                    padding: "13px 20px",
                    fontSize: 14.5,
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Book My Free Demo →
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          padding: "40px 20px 72px",
          display: "flex",
          flexDirection: "column",
          gap: 48,
        }}
      >
        {/* Popular Subjects */}
        <section>
          <h2
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(20px, 3vw, 28px)",
              color: "#231c26",
              margin: "0 0 20px",
              fontWeight: 400,
            }}
          >
            Popular Subjects for Free Demo
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {POPULAR_SUBJECTS.map((subj) => (
              <a
                key={subj}
                href={`/subjects/${subj.toLowerCase().replace(/\s+/g, "-")}`}
                style={{
                  background: "#fff",
                  border: "1px solid #e4e1dd",
                  borderRadius: 999,
                  padding: "9px 16px",
                  fontSize: 13,
                  color: "#334155",
                  textDecoration: "none",
                  fontWeight: 500,
                }}
              >
                Free {subj} Demo
              </a>
            ))}
          </div>
        </section>

        {/* How the Free Demo Works */}
        <section>
          <h2
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(20px, 3vw, 28px)",
              color: "#231c26",
              margin: "0 0 20px",
              fontWeight: 400,
            }}
          >
            How the Free Demo Works
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
              gap: 16,
            }}
          >
            {STEPS.map((st) => (
              <div
                key={st.num}
                style={{
                  background: "#fff",
                  border: "1px solid #e4e1dd",
                  borderRadius: 16,
                  padding: "22px 20px",
                }}
              >
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: "50%",
                    background: "#231c26",
                    color: "#fff",
                    fontSize: 13,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 12,
                  }}
                >
                  {st.num}
                </div>
                <p style={{ fontSize: 15, fontWeight: 600, color: "#231c26", margin: "0 0 6px" }}>
                  {st.title}
                </p>
                <p style={{ fontSize: 13, color: "#5d5562", margin: 0, lineHeight: 1.65 }}>
                  {st.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQs */}
        <section>
          <h2
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(20px, 3vw, 28px)",
              color: "#231c26",
              margin: "0 0 20px",
              fontWeight: 400,
            }}
          >
            FAQs
          </h2>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {FAQS.map((faq) => (
              <div
                key={faq.q}
                style={{
                  background: "#fff",
                  border: "1px solid #e4e1dd",
                  borderRadius: 16,
                  padding: "20px 22px",
                }}
              >
                <p style={{ fontSize: 15, fontWeight: 600, color: "#231c26", margin: "0 0 6px" }}>
                  {faq.q}
                </p>
                <p style={{ fontSize: 13.5, color: "#5d5562", margin: 0, lineHeight: 1.7 }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
