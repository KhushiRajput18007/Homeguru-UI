import type { Metadata } from "next";
import { Suspense } from "react";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Previous Year Question Papers (PYQs) | HomeGuru",
  description:
    "Practice solved Previous Year Question Papers for JEE, NEET, CBSE Class 10 & 12, CUET, and Olympiads with 1-on-1 tutor guidance.",
};

const PYQ_EXAMS = [
  { name: "JEE Main & Advanced PYQs", subjects: "Physics, Chemistry, Mathematics", href: "/exam/jee-preparation-mathematics" },
  { name: "NEET UG PYQs", subjects: "Biology, Physics, Chemistry", href: "/exam/neet-preparation-biology" },
  { name: "CBSE Class 10 & 12 PYQs", subjects: "Maths, Science, English, Social Science", href: "/cbse-mathematics-tutor" },
  { name: "IELTS & SAT Practice Papers", subjects: "Reading, Writing, Quant, Speaking", href: "/exam/ielts-preparation-english" },
];

export default function PyqsPage() {
  return (
    <PageShell>
      <Suspense fallback={<div className="min-h-screen bg-[#ffffff]" />}>
        <main
          className="pl"
          style={{
            fontFamily:
              'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
            background: "var(--pl-paper)",
            minHeight: "100vh",
          }}
        >
          <div className="pl-container" style={{ paddingTop: "clamp(88px, 10vw, 120px)" }}>
            <nav style={{ fontSize: 12, color: "var(--pl-ink-faint)", display: "flex", gap: 6 }}>
              <a href="/" style={{ color: "var(--pl-ink-faint)", textDecoration: "none" }}>
                Home
              </a>
              <span>/</span>
              <span style={{ color: "var(--pl-ink)", fontWeight: 500 }}>PYQs</span>
            </nav>
          </div>

          <section
            style={{
              background: "var(--pl-paper)",
              borderBottom: "1px solid rgba(17, 17, 17, 0.08)",
              padding: "clamp(32px, 5vw, 56px) 20px",
              textAlign: "center",
            }}
          >
            <div style={{ maxWidth: 680, margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
              <span
                style={{
                  display: "inline-flex",
                  padding: "7px 14px",
                  borderRadius: 6,
                  border: "1px solid rgba(17, 17, 17, 0.14)",
                  fontSize: "0.6875rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: "#4a4a4a",
                  fontWeight: 500,
                }}
              >
                Exam Archive
              </span>
              <h1
                style={{
                  fontWeight: 400,
                  fontSize: "clamp(2rem, 4.2vw, 3.25rem)",
                  lineHeight: 1.08,
                  letterSpacing: "-0.035em",
                  color: "#111111",
                  margin: 0,
                }}
              >
                Previous Year Question Papers
              </h1>
              <p className="pl-body" style={{ fontSize: "1rem", margin: 0, lineHeight: 1.65 }}>
                Master exam patterns with interactive practice and 1-on-1 tutor walkthroughs.
              </p>
              <a href="/practice" className="pl-btn" style={{ marginTop: 4 }}>
                Try Cosmic Practice Path →
              </a>
            </div>
          </section>

          <div
            className="pl-container"
            style={{
              paddingBlock: "clamp(36px, 5vw, 64px)",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 20,
            }}
          >
            {PYQ_EXAMS.map((e) => (
              <a
                key={e.name}
                href={e.href}
                className="pl-card"
                style={{
                  padding: "24px 22px",
                  borderRadius: 12,
                  border: "1px solid rgba(17, 17, 17, 0.08)",
                  textDecoration: "none",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: 14,
                }}
              >
                <div>
                  <h2 style={{ fontSize: "1.125rem", fontWeight: 500, color: "#111111", margin: "0 0 6px", letterSpacing: "-0.02em" }}>
                    {e.name}
                  </h2>
                  <p className="pl-body" style={{ fontSize: "0.875rem", margin: 0 }}>{e.subjects}</p>
                </div>
                <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "#111111" }}>
                  Book 1-on-1 Paper Review →
                </span>
              </a>
            ))}
          </div>
        </main>
      </Suspense>
    </PageShell>
  );
}
