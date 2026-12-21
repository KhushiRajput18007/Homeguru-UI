"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Mail, MapPin, Paperclip, Phone, Upload } from "lucide-react";

export default function ContactClient() {
  const [question, setQuestion] = useState("");
  const [email, setEmail] = useState("");
  const [details, setDetails] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);
  const [agreed, setAgreed] = useState(false);
  const [sent, setSent] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!question.trim() || !email.trim() || !details.trim() || !agreed) return;
    setSent(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) setFileName(file.name);
  };

  const inputStyle: React.CSSProperties = {
    padding: "13px 15px",
    borderRadius: 8,
    border: "1px solid #e4e1dd",
    fontSize: "0.92rem",
    color: "#231c26",
    background: "#ffffff",
    outline: "none",
    width: "100%",
  };

  return (
    <main
      className="pl"
      style={{
        background: "#ffffff",
        minHeight: "100vh",
        color: "#231c26",
      }}
    >
      {/* Top Intro & Action Cards */}
      <section
        className="pl-container"
        style={{
          paddingTop: "clamp(96px, 11vw, 136px)",
          paddingBottom: "clamp(32px, 4vw, 48px)",
        }}
      >
        <p
          style={{
            textAlign: "center",
            fontSize: "0.9375rem",
            color: "#5d5562",
            margin: "0 0 clamp(24px, 3vw, 36px)",
          }}
        >
          The fastest way to reach us is to{" "}
          <a
            href="#contact-support-form"
            style={{
              color: "#f47523",
              fontWeight: 600,
              textDecoration: "underline",
              textUnderlineOffset: "3px",
            }}
          >
            send us a message
          </a>
          .
        </p>

        {/* Top 2 Large Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          {/* Get Support Card */}
          <div
            style={{
              background: "#fff1e6",
              border: "1px solid rgba(244, 117, 35, 0.25)",
              borderRadius: 12,
              padding: "clamp(24px, 3vw, 34px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 24,
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1
                  className="pl-display"
                  style={{
                    margin: "0 0 8px",
                    fontSize: "clamp(1.5rem, 2.4vw, 2rem)",
                    color: "#231c26",
                  }}
                >
                  Get support
                </h1>
                <p style={{ margin: 0, fontSize: "0.92rem", color: "#5d5562", lineHeight: 1.55 }}>
                  Report an issue or get help with your 1-on-1 classes.
                </p>
              </div>
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true" className="shrink-0">
                <path d="M31 10l7 7-19 19H12v-7L31 10z" stroke="#f47523" strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M27 14l7 7" stroke="#f47523" strokeWidth="2.2" />
              </svg>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#contact-support-form"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "10px 20px",
                  borderRadius: 8,
                  background: "#f47523",
                  color: "#ffffff",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Contact support
              </a>
              <Link
                href="/support"
                style={{
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  color: "#d85e10",
                  textDecoration: "none",
                }}
              >
                Help centre →
              </Link>
            </div>
          </div>

          {/* Talk to Admissions / Demo Card */}
          <div
            style={{
              background: "#f7f6f3",
              border: "1px solid #e4e1dd",
              borderRadius: 12,
              padding: "clamp(24px, 3vw, 34px)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  className="pl-display"
                  style={{
                    margin: "0 0 8px",
                    fontSize: "clamp(1.5rem, 2.4vw, 2rem)",
                    color: "#231c26",
                  }}
                >
                  Talk to admissions
                </h2>
                <p style={{ margin: 0, fontSize: "0.92rem", color: "#5d5562", lineHeight: 1.55 }}>
                  Book a free 1-on-1 demo, request pricing, or get matched with a tutor.
                </p>
              </div>
              <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true" className="shrink-0">
                <rect x="8" y="10" width="32" height="22" rx="4" stroke="#f47523" strokeWidth="2.2" />
                <path d="M16 32l-4 7 9-7" stroke="#f47523" strokeWidth="2.2" strokeLinejoin="round" />
                <path d="M16 19h16M16 24h10" stroke="#f47523" strokeWidth="2.2" strokeLinecap="round" />
              </svg>
            </div>

            <div>
              <Link
                href="/free-demo"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "10px 20px",
                  borderRadius: 8,
                  background: "#ffffff",
                  border: "1px solid #d4d0c8",
                  color: "#231c26",
                  fontSize: "0.875rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Book free demo
              </Link>
            </div>
          </div>
        </div>

        {/* 4 Department Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              title: "Become a Tutor",
              bg: "#fff5eb",
              border: "rgba(244, 117, 35, 0.22)",
              lines: [{ label: "Visit our tutors page", href: "/become-a-tutor" }],
              icon: (
                <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <circle cx="14" cy="14" r="5" stroke="#f47523" strokeWidth="2" />
                  <circle cx="24" cy="16" r="4" stroke="#f47523" strokeWidth="2" />
                  <path d="M7 28c0-4 3.5-6.5 7-6.5s7 2.5 7 6.5" stroke="#f47523" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ),
            },
            {
              title: "Schools & Exams",
              bg: "#fff1e6",
              border: "rgba(244, 117, 35, 0.28)",
              lines: [
                { label: "Explore competitive exams", href: "/exams" },
                { label: "support@homeguruworld.com", href: "mailto:support@homeguruworld.com" },
              ],
              icon: (
                <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <path d="M18 6l12 6-12 6-12-6 12-6z" stroke="#f47523" strokeWidth="2" strokeLinejoin="round" />
                  <path d="M10 15.5v7.5c0 2.5 3.6 4.5 8 4.5s8-2 8-4.5v-7.5" stroke="#f47523" strokeWidth="2" />
                </svg>
              ),
            },
            {
              title: "Work at HomeGuru",
              bg: "#faf7f2",
              border: "#e4e1dd",
              lines: [{ label: "Visit our careers page", href: "/careers" }],
              icon: (
                <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <rect x="7" y="12" width="22" height="16" rx="3" stroke="#f47523" strokeWidth="2" />
                  <path d="M13 12V9a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" stroke="#f47523" strokeWidth="2" />
                </svg>
              ),
            },
            {
              title: "Phone & WhatsApp",
              bg: "#f5f4f1",
              border: "#e4e1dd",
              lines: [
                { label: "+91 90019 90019", href: "tel:+919001990019" },
                { label: "Mon–Sun, 9 AM – 9 PM IST", href: null },
              ],
              icon: (
                <svg width="32" height="32" viewBox="0 0 36 36" fill="none" aria-hidden="true">
                  <path d="M11 8h4l2 5-2.5 2a13 13 0 0 0 6.5 6.5L23 19l5 2v4a2 2 0 0 1-2.2 2A17 17 0 0 1 9 10.2 2 2 0 0 1 11 8z" stroke="#f47523" strokeWidth="2" strokeLinejoin="round" />
                </svg>
              ),
            },
          ].map((card) => (
            <div
              key={card.title}
              style={{
                background: card.bg,
                border: `1px solid ${card.border}`,
                borderRadius: 12,
                padding: "22px 20px",
                minHeight: 160,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <h3
                className="pl-display"
                style={{
                  margin: 0,
                  fontSize: "1.2rem",
                  color: "#231c26",
                }}
              >
                {card.title}
              </h3>

              <div className="flex items-end justify-between gap-2">
                <div className="flex flex-col gap-1">
                  {card.lines.map((line) =>
                    line.href ? (
                      <Link
                        key={line.label}
                        href={line.href}
                        style={{
                          fontSize: "0.8rem",
                          fontWeight: 500,
                          color: "#d85e10",
                          textDecoration: "none",
                        }}
                      >
                        {line.label}
                      </Link>
                    ) : (
                      <span
                        key={line.label}
                        style={{
                          fontSize: "0.78rem",
                          color: "#5d5562",
                        }}
                      >
                        {line.label}
                      </span>
                    )
                  )}
                </div>
                <div className="shrink-0">{card.icon}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Helper Note */}
        <p
          style={{
            textAlign: "center",
            maxWidth: 460,
            margin: "clamp(28px, 4vw, 44px) auto 0",
            fontSize: "0.875rem",
            lineHeight: 1.65,
            color: "#5d5562",
          }}
        >
          If your inquiry does not match one of the above departments, contact support using{" "}
          <a
            href="#contact-support-form"
            style={{ color: "#f47523", fontWeight: 600, textDecoration: "underline" }}
          >
            this form
          </a>{" "}
          or send a question to{" "}
          <a
            href="mailto:support@homeguruworld.com"
            style={{ color: "#231c26", fontWeight: 600, textDecoration: "none" }}
          >
            support@homeguruworld.com
          </a>
          .
        </p>
      </section>

      {/* Our Offices Section */}
      <section
        className="pl-container"
        style={{
          paddingBlock: "clamp(36px, 5vw, 64px)",
        }}
      >
        <h2
          className="pl-display"
          style={{
            textAlign: "center",
            margin: "0 0 clamp(24px, 3.5vw, 36px)",
            fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
            color: "#231c26",
          }}
        >
          Our offices
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {/* Jaipur HQ */}
          <div
            className="pl-card"
            style={{
              padding: "28px 26px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 24,
              background: "#ffffff",
            }}
          >
            <div>
              <h3
                className="pl-display"
                style={{ margin: "0 0 6px", fontSize: "1.4rem", color: "#231c26" }}
              >
                Jaipur
              </h3>
              <p style={{ margin: "0 0 16px", fontSize: "0.85rem", color: "#8c8591" }}>
                Our India headquarters.
              </p>
              <p style={{ margin: 0, fontSize: "0.875rem", color: "#5d5562", lineHeight: 1.65 }}>
                HomeGuru (I) Pvt Ltd
                <br />
                Navchetna Technologies
                <br />
                Jaipur, Rajasthan
                <br />
                India
              </p>
            </div>

            <div className="flex items-end justify-between gap-4">
              <a
                href="https://maps.google.com/?q=Jaipur,Rajasthan,India"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 16px",
                  borderRadius: 8,
                  border: "1px solid #e4e1dd",
                  background: "#ffffff",
                  color: "#231c26",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                <MapPin size={14} style={{ color: "#f47523" }} />
                View on maps ›
              </a>

              <svg width="68" height="68" viewBox="0 0 72 72" fill="none" aria-hidden="true">
                <rect x="20" y="18" width="32" height="44" rx="4" fill="#fff1e6" stroke="#f47523" strokeWidth="2" />
                <rect x="27" y="26" width="6" height="6" rx="1" fill="#f47523" />
                <rect x="39" y="26" width="6" height="6" rx="1" fill="#f47523" />
                <rect x="27" y="37" width="6" height="6" rx="1" fill="#f47523" />
                <rect x="39" y="37" width="6" height="6" rx="1" fill="#f47523" />
                <path d="M32 62V50h8v12" fill="#f47523" stroke="#f47523" strokeWidth="2" />
              </svg>
            </div>
          </div>

          {/* Global Online Hub */}
          <div
            className="pl-card"
            style={{
              padding: "28px 26px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: 24,
              background: "#ffffff",
            }}
          >
            <div>
              <h3
                className="pl-display"
                style={{ margin: "0 0 6px", fontSize: "1.4rem", color: "#231c26" }}
              >
                Global Live Hub
              </h3>
              <p style={{ margin: "0 0 16px", fontSize: "0.85rem", color: "#8c8591" }}>
                1-on-1 classes across time zones.
              </p>
              <p style={{ margin: 0, fontSize: "0.875rem", color: "#5d5562", lineHeight: 1.65 }}>
                India · UAE · UK · USA · Singapore
                <br />
                Monday – Sunday, 9 AM – 9 PM IST
                <br />
                Phone: +91 90019 90019
                <br />
                support@homeguruworld.com
              </p>
            </div>

            <div className="flex items-end justify-between gap-4">
              <Link
                href="/find-tutor"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: "8px 16px",
                  borderRadius: 8,
                  border: "1px solid #e4e1dd",
                  background: "#ffffff",
                  color: "#231c26",
                  fontSize: "0.82rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                <Phone size={14} style={{ color: "#f47523" }} />
                Browse tutors ›
              </Link>

              <svg width="68" height="68" viewBox="0 0 72 72" fill="none" aria-hidden="true">
                <circle cx="36" cy="36" r="22" fill="#fff1e6" stroke="#f47523" strokeWidth="2" />
                <ellipse cx="36" cy="36" rx="10" ry="22" stroke="#f47523" strokeWidth="1.8" />
                <path d="M14 36h44M18 25h36M18 47h36" stroke="#f47523" strokeWidth="1.8" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Support Form Section */}
      <section
        id="contact-support-form"
        className="pl-container scroll-mt-24"
        style={{
          paddingBlock: "clamp(40px, 6vw, 72px)",
        }}
      >
        <div className="max-w-4xl mx-auto">
          <h2
            className="pl-display"
            style={{
              margin: "0 0 28px",
              fontSize: "clamp(1.75rem, 3.2vw, 2.5rem)",
              color: "#231c26",
            }}
          >
            Contact support
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] gap-10 items-start">
            {/* Left Form */}
            <div>
              {sent ? (
                <div
                  style={{
                    background: "#fff1e6",
                    border: "1px solid rgba(244, 117, 35, 0.35)",
                    borderRadius: 14,
                    padding: "32px 24px",
                    textAlign: "center",
                  }}
                >
                  <CheckCircle2
                    size={34}
                    style={{ color: "#f47523", margin: "0 auto 12px" }}
                  />
                  <h3 style={{ margin: "0 0 8px", fontSize: "1.2rem", color: "#231c26" }}>
                    Support request received!
                  </h3>
                  <p style={{ margin: "0 0 18px", fontSize: "0.92rem", color: "#5d5562", lineHeight: 1.6 }}>
                    Thank you! Our academic support team will respond to{" "}
                    <strong>{email}</strong> within a few hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSent(false);
                      setQuestion("");
                      setEmail("");
                      setDetails("");
                      setFileName(null);
                      setAgreed(false);
                    }}
                    className="pl-btn pl-btn-honey"
                    style={{ padding: "9px 20px", fontSize: "0.85rem" }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-3.5">
                  <input
                    type="text"
                    required
                    placeholder="What is your question? *"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    style={inputStyle}
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email *"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    style={inputStyle}
                  />
                  <textarea
                    required
                    rows={4}
                    placeholder="Add more details to your inquiry... *"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    style={{ ...inputStyle, resize: "vertical" }}
                  />

                  {/* Attach a file (optional) */}
                  <div className="mt-1">
                    <label
                      style={{
                        display: "block",
                        fontSize: "0.82rem",
                        fontWeight: 500,
                        color: "#5d5562",
                        marginBottom: 8,
                      }}
                    >
                      Attach a file (optional)
                    </label>
                    <input
                      ref={fileInputRef}
                      type="file"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      style={{
                        width: "100%",
                        minHeight: 110,
                        borderRadius: 10,
                        border: "1px dashed rgba(244, 117, 35, 0.45)",
                        background: "#fff1e6",
                        color: "#5d5562",
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 6,
                        padding: "18px 16px",
                        cursor: "pointer",
                        fontSize: "0.84rem",
                      }}
                    >
                      {fileName ? (
                        <span className="flex items-center gap-2 font-medium" style={{ color: "#231c26" }}>
                          <Paperclip size={15} style={{ color: "#f47523" }} />
                          {fileName}
                        </span>
                      ) : (
                        <>
                          <Upload size={18} style={{ color: "#f47523" }} />
                          <span>Choose a file, or drag and drop here. Size limit: 5MB</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Privacy Checkbox */}
                  <label className="flex items-center gap-2.5 text-xs mt-1 cursor-pointer" style={{ color: "#5d5562" }}>
                    <input
                      type="checkbox"
                      required
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      style={{ accentColor: "#f47523", width: 15, height: 15 }}
                    />
                    <span>
                      I have read and agree to HomeGuru&apos;s{" "}
                      <Link
                        href="/privacy-policy"
                        style={{ color: "#f47523", textDecoration: "underline", fontWeight: 500 }}
                      >
                        privacy notice
                      </Link>
                    </span>
                  </label>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    style={{
                      marginTop: 6,
                      width: "100%",
                      padding: "13px 20px",
                      borderRadius: 8,
                      border: "none",
                      background: "#f47523",
                      color: "#ffffff",
                      fontSize: "0.9375rem",
                      fontWeight: 600,
                      cursor: "pointer",
                      transition: "background 0.2s ease",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = "#d85e10")}
                    onMouseLeave={(e) => (e.currentTarget.style.background = "#f47523")}
                  >
                    Submit
                  </button>
                </form>
              )}
            </div>

            {/* Right Learn More + Illustration */}
            <div className="flex flex-col justify-between gap-10 h-full">
              <div>
                <h3
                  style={{
                    margin: "0 0 14px",
                    fontSize: "1.05rem",
                    fontWeight: 600,
                    color: "#231c26",
                  }}
                >
                  Learn more
                </h3>
                <ul className="m-0 p-0 list-none flex flex-col gap-3">
                  {[
                    { label: "HomeGuru support guide", href: "/support" },
                    { label: "How 1-on-1 classes work", href: "/how-it-works" },
                    { label: "Browse verified tutors", href: "/find-tutor" },
                  ].map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-2 text-sm font-medium"
                        style={{ color: "#d85e10", textDecoration: "none" }}
                      >
                        <ArrowRight size={14} style={{ color: "#f47523" }} />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Warm Orange Theme Support Illustration */}
              <div className="flex justify-center md:justify-end pt-4">
                <svg width="210" height="170" viewBox="0 0 220 180" fill="none" aria-hidden="true">
                  <ellipse cx="110" cy="158" rx="82" ry="10" fill="#fff1e6" />
                  <rect x="74" y="54" width="20" height="96" rx="4" fill="#f47523" stroke="#f47523" strokeWidth="2" />
                  <rect x="102" y="34" width="24" height="116" rx="4" fill="#fff1e6" stroke="#f47523" strokeWidth="2" />
                  <rect x="134" y="68" width="20" height="82" rx="4" fill="#f47523" />
                  <path d="M84 54V32l14 6-14 6" fill="#f47523" />
                  <path d="M114 34V14l16 7-16 7" fill="#d85e10" />
                  <circle cx="52" cy="128" r="14" fill="#fff1e6" stroke="#f47523" strokeWidth="2" />
                  <path d="M46 128l4 4 8-8" stroke="#f47523" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="176" cy="116" r="16" fill="#f47523" opacity="0.7" />
                  <Mail x="167" y="107" size={18} color="#231c26" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Big "Start today" Closing Banner (Orange Theme) */}
      <section
        style={{
          borderTop: "1px solid #e4e1dd",
          background: "linear-gradient(180deg, #ffffff 0%, #fff1e6 100%)",
          padding: "clamp(56px, 8vw, 96px) 20px",
          textAlign: "center",
        }}
      >
        <div className="pl-container flex flex-col items-center gap-5">
          <div
            className="pl-display"
            style={{
              fontSize: "clamp(3.25rem, 11vw, 8.5rem)",
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: "-0.045em",
              background: "linear-gradient(135deg, #f47523 0%, #f47523 48%, #9a5f0a 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              userSelect: "none",
            }}
          >
            Start today
          </div>
          <p
            style={{
              margin: 0,
              maxWidth: 460,
              fontSize: "0.95rem",
              color: "#5d5562",
              lineHeight: 1.65,
            }}
          >
            Sign up today to get started or book a free 1-on-1 demo session with our academic team.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <Link
              href="/free-demo"
              className="pl-btn pl-btn-honey"
            >
              Book a free demo
              <ArrowRight size={15} />
            </Link>
            <Link href="/find-tutor" className="pl-btn pl-btn-ghost">
              Find a tutor
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
