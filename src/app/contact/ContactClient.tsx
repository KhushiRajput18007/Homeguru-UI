"use client";

import { useState } from "react";

export default function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSent(true);
  };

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

  return (
    <main
      className="pl"
      style={{
        fontFamily:
          'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
        background: "var(--pl-paper)",
        minHeight: "100vh",
      }}
    >

      {/* Hero */}
      <section
        style={{
          borderBottom: "1px solid var(--pl-line)",
          padding: "clamp(80px, 12vw, 140px) 20px clamp(40px, 5vw, 64px)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <p style={{ margin: "0 0 16px", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--pl-ink-faint)" }}>
            Contact
          </p>
          <h1
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(2rem, 4vw, 3.2rem)",
              color: "var(--pl-ink)",
              margin: "0 0 14px",
              fontWeight: 400,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
            }}
          >
            Get in touch.
          </h1>
          <p style={{ fontSize: "1.0625rem", color: "var(--pl-ink-soft)", margin: 0, lineHeight: 1.7 }}>
            We&apos;re here to help students, parents, and tutors. Reach out anytime.
          </p>
        </div>
      </section>

      {/* Content */}
      <div
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          padding: "clamp(40px, 5vw, 64px) 20px clamp(64px, 8vw, 96px)",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
          gap: 24,
        }}
      >
        {/* Info cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            {
              label: "Phone & WhatsApp",
              value: "+91 90019 90019",
              href: "tel:+919001990019",
              note: "Monday – Sunday, 9 AM – 9 PM IST",
            },
            {
              label: "Email Support",
              value: "support@homeguruworld.com",
              href: "mailto:support@homeguruworld.com",
              note: "We typically respond within a few hours.",
            },
            {
              label: "Registered Entity",
              value: "HomeGuru (I) Pvt Ltd / Navchetna Technologies",
              href: null,
              note: "Jaipur, Rajasthan, India",
            },
          ].map((card) => (
            <div
              key={card.label}
              style={{
                background: "var(--pl-paper)",
                border: "1px solid var(--pl-line)",
                borderRadius: 16,
                padding: "20px 20px",
              }}
            >
              <p style={{ fontSize: "0.6875rem", fontWeight: 600, color: "var(--pl-honey-deep)", textTransform: "uppercase", letterSpacing: "0.14em", margin: "0 0 6px" }}>
                {card.label}
              </p>
              {card.href ? (
                <a href={card.href} style={{ fontSize: "1rem", fontWeight: 600, color: "var(--pl-ink)", textDecoration: "none" }}>
                  {card.value}
                </a>
              ) : (
                <p style={{ fontSize: "1rem", fontWeight: 600, color: "var(--pl-ink)", margin: 0 }}>
                  {card.value}
                </p>
              )}
              <p style={{ fontSize: "0.8125rem", color: "var(--pl-ink-faint)", margin: "6px 0 0" }}>
                {card.note}
              </p>
            </div>
          ))}
        </div>

        {/* Form */}
        <div
          style={{
            background: "var(--pl-paper)",
            border: "1px solid var(--pl-line)",
            borderRadius: 18,
            padding: "28px 24px",
          }}
        >
          {sent ? (
            <div style={{ padding: "24px 8px", textAlign: "center" }}>
              <p style={{ fontSize: "1.125rem", fontWeight: 600, color: "var(--pl-ink)", margin: "0 0 10px" }}>
                Message sent!
              </p>
              <p style={{ fontSize: "0.9375rem", color: "var(--pl-ink-soft)", margin: 0, lineHeight: 1.6 }}>
                Thank you, {name}. Our team will reply to {email} shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <p style={{ fontSize: "1rem", fontWeight: 600, color: "var(--pl-ink)", margin: 0 }}>
                Send us a message
              </p>
              <input type="text" required placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} style={inputStyle} />
              <input type="email" required placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} style={inputStyle} />
              <textarea
                required
                rows={4}
                placeholder="How can we help?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                style={{ ...inputStyle, resize: "vertical" }}
              />
              <button
                type="submit"
                style={{
                  background: "var(--pl-ink)",
                  color: "var(--pl-paper)",
                  border: "none",
                  borderRadius: 999,
                  padding: "13px 20px",
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  cursor: "pointer",
                  fontFamily: "Matter, sans-serif",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "#3a313f")}
                onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.background = "var(--pl-ink)")}
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
