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
        <main style={{ fontFamily: "Matter, sans-serif", background: "#ffffff", minHeight: "100vh" }}>
          <div style={{ maxWidth: 1040, margin: "0 auto", padding: "112px 20px 0" }}>
            <nav style={{ fontSize: 12, color: "#8c8591", display: "flex", gap: 6 }}>
              <a href="/" style={{ color: "#8c8591", textDecoration: "none" }}>
                Home
              </a>
              <span>/</span>
              <span style={{ color: "#555", fontWeight: 500 }}>PYQs</span>
            </nav>
          </div>

          <section
            style={{
              background: "#fff",
              borderBottom: "1px solid #e4e1dd",
              padding: "40px 20px 36px",
              textAlign: "center",
              marginTop: 12,
            }}
          >
            <div style={{ maxWidth: 640, margin: "0 auto" }}>
              <h1
                style={{
                  fontFamily: "'Season Mix', Georgia, serif",
                  fontSize: "clamp(26px, 4vw, 42px)",
                  color: "#231c26",
                  margin: "0 0 12px",
                  fontWeight: 400,
                }}
              >
                Previous Year <span style={{ color: "#231c26" }}>Question Papers</span>
              </h1>
              <p style={{ fontSize: 15, color: "#5d5562", margin: "0 0 20px", lineHeight: 1.7 }}>
                Master exam patterns with interactive practice and 1-on-1 tutor walkthroughs.
              </p>
              <a
                href="/practice"
                style={{
                  display: "inline-block",
                  background: "#231c26",
                  color: "#fff",
                  padding: "11px 24px",
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Try Cosmic Practice Path →
              </a>
            </div>
          </section>

          <div
            style={{
              maxWidth: 1040,
              margin: "0 auto",
              padding: "40px 20px 72px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gap: 16,
            }}
          >
            {PYQ_EXAMS.map((e) => (
              <a
                key={e.name}
                href={e.href}
                style={{
                  background: "#fff",
                  border: "1px solid #e4e1dd",
                  borderRadius: 18,
                  padding: "22px 20px",
                  textDecoration: "none",
                }}
              >
                <h2 style={{ fontSize: 16.5, fontWeight: 600, color: "#231c26", margin: "0 0 6px" }}>
                  {e.name}
                </h2>
                <p style={{ fontSize: 13, color: "#5d5562", margin: "0 0 12px" }}>{e.subjects}</p>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#231c26" }}>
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
