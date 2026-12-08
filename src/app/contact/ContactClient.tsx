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

  return (
    <main style={{ fontFamily: "Matter, sans-serif", background: "#FFFCF9", minHeight: "100vh" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "112px 20px 0" }}>
        <nav style={{ fontSize: 12, color: "#BDBDBD", display: "flex", gap: 6 }}>
          <a href="/" style={{ color: "#BDBDBD", textDecoration: "none" }}>
            Home
          </a>
          <span>/</span>
          <span style={{ color: "#555", fontWeight: 500 }}>Contact</span>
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
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <h1
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(26px, 4vw, 44px)",
              color: "#1F1B2E",
              margin: "0 0 12px",
              fontWeight: 400,
            }}
          >
            Get in <span style={{ color: "#5B47D6" }}>Touch</span>
          </h1>
          <p style={{ fontSize: 15, color: "#6B6880", margin: 0, lineHeight: 1.7 }}>
            We&apos;re here to help students, parents, and tutors. Reach out anytime.
          </p>
        </div>
      </section>

      <div
        style={{
          maxWidth: 1000,
          margin: "0 auto",
          padding: "40px 20px 72px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
          gap: 24,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              background: "#fff",
              border: "1px solid #ECE8F3",
              borderRadius: 18,
              padding: "22px 20px",
            }}
          >
            <p style={{ fontSize: 12, fontWeight: 600, color: "#5B47D6", textTransform: "uppercase", margin: "0 0 6px" }}>
              Phone &amp; WhatsApp
            </p>
            <a href="tel:+919001990019" style={{ fontSize: 16, fontWeight: 600, color: "#1F1B2E", textDecoration: "none" }}>
              +91 90019 90019
            </a>
            <p style={{ fontSize: 13, color: "#6B6880", margin: "6px 0 0" }}>
              Monday – Sunday, 9:00 AM – 9:00 PM IST
            </p>
          </div>

          <div
            style={{
              background: "#fff",
              border: "1px solid #ECE8F3",
              borderRadius: 18,
              padding: "22px 20px",
            }}
          >
            <p style={{ fontSize: 12, fontWeight: 600, color: "#5B47D6", textTransform: "uppercase", margin: "0 0 6px" }}>
              Email Support
            </p>
            <a href="mailto:support@homeguruworld.com" style={{ fontSize: 16, fontWeight: 600, color: "#1F1B2E", textDecoration: "none" }}>
              support@homeguruworld.com
            </a>
            <p style={{ fontSize: 13, color: "#6B6880", margin: "6px 0 0" }}>
              We typically respond within a few hours.
            </p>
          </div>

          <div
            style={{
              background: "#fff",
              border: "1px solid #ECE8F3",
              borderRadius: 18,
              padding: "22px 20px",
            }}
          >
            <p style={{ fontSize: 12, fontWeight: 600, color: "#5B47D6", textTransform: "uppercase", margin: "0 0 6px" }}>
              Registered Entity
            </p>
            <p style={{ fontSize: 14, fontWeight: 600, color: "#1F1B2E", margin: "0 0 4px" }}>
              HomeGuru (I) Pvt Ltd / Navchetna Technologies
            </p>
            <p style={{ fontSize: 13, color: "#6B6880", margin: 0 }}>
              Jaipur, Rajasthan, India
            </p>
          </div>
        </div>

        <div
          style={{
            background: "#fff",
            border: "1px solid #ECE8F3",
            borderRadius: 20,
            padding: "26px 24px",
          }}
        >
          {sent ? (
            <div style={{ padding: "24px 8px", textAlign: "center" }}>
              <p style={{ fontSize: 18, fontWeight: 600, color: "#1F1B2E", margin: "0 0 8px" }}>
                Message Sent!
              </p>
              <p style={{ fontSize: 14, color: "#6B6880", margin: 0, lineHeight: 1.6 }}>
                Thank you, {name}. Our support team will reply to {email} shortly.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              <p style={{ fontSize: 16, fontWeight: 600, color: "#1F1B2E", margin: 0 }}>
                Send us a message
              </p>
              <input
                type="text"
                required
                placeholder="Your Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{
                  padding: "11px 14px",
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  fontSize: 14,
                }}
              />
              <input
                type="email"
                required
                placeholder="Your Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  padding: "11px 14px",
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  fontSize: 14,
                }}
              />
              <textarea
                required
                rows={4}
                placeholder="How can we help?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                style={{
                  padding: "11px 14px",
                  borderRadius: 12,
                  border: "1px solid #E2E8F0",
                  fontSize: 14,
                  resize: "vertical",
                }}
              />
              <button
                type="submit"
                style={{
                  background: "#5B47D6",
                  color: "#fff",
                  border: "none",
                  borderRadius: 999,
                  padding: "12px 20px",
                  fontSize: 14,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}
