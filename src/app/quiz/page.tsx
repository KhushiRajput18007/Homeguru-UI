import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Interactive Quizzes | HomeGuru",
  description:
    "Test your understanding across CBSE, ICSE, IB, IGCSE, JEE, and NEET with quick adaptive quizzes on HomeGuru.",
};

const QUIZ_TRACKS = [
  {
    tag: "CBSE & ICSE",
    title: "Mathematics & Science Quick Quiz",
    desc: "Chapter-wise concept checks for Grades 6–12 with instant explanations.",
    href: "/practice",
  },
  {
    tag: "Competitive",
    title: "JEE & NEET Speed Drills",
    desc: "Timed problem-solving rounds focused on high-weightage exam patterns.",
    href: "/practice",
  },
  {
    tag: "Languages",
    title: "English & IELTS Grammar Check",
    desc: "Sharpen vocabulary, comprehension, and sentence structure.",
    href: "/practice",
  },
  {
    tag: "Revision",
    title: "Spaced-Repetition Flashcards",
    desc: "Lock in formulas and key definitions before your next 1-on-1 session.",
    href: "/flashcards",
  },
];

export default function QuizPage() {
  return (
    <PageShell>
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
            <Link href="/" style={{ color: "var(--pl-ink-faint)", textDecoration: "none" }}>
              Home
            </Link>
            <span>/</span>
            <span style={{ color: "var(--pl-ink)", fontWeight: 500 }}>Quiz</span>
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
          <div
            style={{
              maxWidth: 680,
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 16,
            }}
          >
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
              Adaptive Practice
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
              Test what you know, fix what you don&apos;t.
            </h1>
            <p className="pl-body" style={{ fontSize: "1rem", margin: 0, lineHeight: 1.65 }}>
              Pick a track below to launch an interactive quiz or review weak topics 1-on-1 with a verified tutor.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12, justifyContent: "center", marginTop: 4 }}>
              <Link href="/practice" className="pl-btn">
                Start Interactive Quiz →
              </Link>
              <Link href="/find-tutor" className="pl-btn pl-btn-ghost">
                Find a Tutor
              </Link>
            </div>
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
          {QUIZ_TRACKS.map((q) => (
            <Link
              key={q.title}
              href={q.href}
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
                <span
                  style={{
                    display: "inline-block",
                    fontSize: 11.5,
                    fontWeight: 500,
                    color: "#111111",
                    background: "var(--pl-honey-soft)",
                    padding: "4px 10px",
                    borderRadius: 6,
                    marginBottom: 12,
                  }}
                >
                  {q.tag}
                </span>
                <h2
                  style={{
                    fontSize: "1.125rem",
                    fontWeight: 500,
                    color: "#111111",
                    margin: "0 0 8px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {q.title}
                </h2>
                <p className="pl-body" style={{ fontSize: "0.875rem", margin: 0, lineHeight: 1.6 }}>
                  {q.desc}
                </p>
              </div>
              <span style={{ fontSize: "0.875rem", fontWeight: 500, color: "#111111" }}>
                Launch →
              </span>
            </Link>
          ))}
        </div>
      </main>
    </PageShell>
  );
}
