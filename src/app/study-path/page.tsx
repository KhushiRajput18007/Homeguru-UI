import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Study Path | Structured 1-on-1 Learning | HomeGuru",
  description:
    "Follow a clear, personalised study path combining 1-on-1 classes, adaptive practice, smart timetable, and focus sessions.",
};

const PATH_STEPS = [
  {
    n: "01",
    title: "Book a Free Demo & Assessment",
    desc: "Meet a verified subject specialist 1-on-1 to map your current level, syllabus, and target score.",
    cta: "Book Free Demo",
    href: "/free-demo",
  },
  {
    n: "02",
    title: "Plan Your Weekly Timetable",
    desc: "Build a balanced study schedule around school and exams with automatic weekly tracking.",
    cta: "Open Smart Timetable",
    href: "/study-timetable",
  },
  {
    n: "03",
    title: "Practise & Solve PYQs",
    desc: "Reinforce every live class with adaptive practice paths, previous-year papers, and flashcards.",
    cta: "Start Practice",
    href: "/practice",
  },
  {
    n: "04",
    title: "Lock In With Deep Focus",
    desc: "Use distraction-free Pomodoro blocks between sessions to turn revision into lasting recall.",
    cta: "Open Focus Timer",
    href: "/focus-time",
  },
];

export default function StudyPathPage() {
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
            <span style={{ color: "var(--pl-ink)", fontWeight: 500 }}>Study Path</span>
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
              maxWidth: 700,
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
              Guided Journey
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
              Your Personalised Study Path.
            </h1>
            <p className="pl-body" style={{ fontSize: "1rem", margin: 0, lineHeight: 1.65 }}>
              Every HomeGuru tool connects to one shared learning record so progress compounds week after week.
            </p>
            <Link href="/find-tutor" className="pl-btn" style={{ marginTop: 4 }}>
              Find Your Tutor →
            </Link>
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
          {PATH_STEPS.map((s) => (
            <div
              key={s.n}
              className="pl-card"
              style={{
                padding: "24px 22px",
                borderRadius: 12,
                border: "1px solid rgba(17, 17, 17, 0.08)",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div>
                <p
                  style={{
                    margin: "0 0 10px",
                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
                    fontSize: "0.8125rem",
                    color: "#6b6b6b",
                    letterSpacing: "0.08em",
                  }}
                >
                  [ {s.n} ]
                </p>
                <h2
                  style={{
                    fontSize: "1.15rem",
                    fontWeight: 500,
                    color: "#111111",
                    margin: "0 0 8px",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {s.title}
                </h2>
                <p className="pl-body" style={{ fontSize: "0.875rem", margin: 0, lineHeight: 1.6 }}>
                  {s.desc}
                </p>
              </div>
              <Link
                href={s.href}
                style={{
                  fontSize: "0.875rem",
                  fontWeight: 500,
                  color: "#111111",
                  textDecoration: "none",
                }}
              >
                {s.cta} →
              </Link>
            </div>
          ))}
        </div>
      </main>
    </PageShell>
  );
}
