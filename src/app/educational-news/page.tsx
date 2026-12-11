import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Educational News & Exam Updates | HomeGuru",
  description:
    "Stay updated with the latest CBSE, ICSE, JEE, NEET, CUET, and Indian education news curated by HomeGuru.",
};

const NEWS_ITEMS = [
  {
    tag: "CBSE",
    date: "Dec 2026",
    title: "CBSE Board Exam Pattern & Competency-Based Question Updates",
    summary:
      "Key highlights on how analytical and case-based questions are weighted across Class 10 and Class 12 papers.",
  },
  {
    tag: "JEE Main",
    date: "Dec 2026",
    title: "JEE Main Preparation Timeline & High-Weightage Chapters",
    summary:
      "A practical revision checklist for Physics, Chemistry, and Mathematics ahead of upcoming NTA sessions.",
  },
  {
    tag: "NEET UG",
    date: "Dec 2026",
    title: "NCERT Line-by-Line Strategy for NEET Biology",
    summary:
      "How top scorers structure daily NCERT active recall and 1-on-1 doubt sessions.",
  },
  {
    tag: "CUET & Admissions",
    date: "Dec 2026",
    title: "Choosing Domain Subjects Smartly After Class 12",
    summary:
      "Aligning your CUET domain tests with top central university eligibility criteria.",
  },
];

export default function EducationalNewsPage() {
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
            <a href="/" style={{ color: "var(--pl-ink-faint)", textDecoration: "none" }}>
              Home
            </a>
            <span>/</span>
            <span style={{ color: "var(--pl-ink)", fontWeight: 500 }}>Educational News</span>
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
              Updates &amp; Notifications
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
              Educational News &amp; Updates
            </h1>
            <p className="pl-body" style={{ fontSize: "1rem", margin: 0 }}>
              Board notifications, exam dates, syllabus updates, and study insights.
            </p>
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
          {NEWS_ITEMS.map((item) => (
            <div
              key={item.title}
              className="pl-card"
              style={{
                padding: "24px 22px",
                borderRadius: 12,
                border: "1px solid rgba(17, 17, 17, 0.08)",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 12, marginBottom: 12 }}>
                <span
                  style={{
                    color: "#111111",
                    fontWeight: 500,
                    background: "var(--pl-honey-soft)",
                    padding: "4px 10px",
                    borderRadius: 6,
                  }}
                >
                  {item.tag}
                </span>
                <span style={{ color: "var(--pl-ink-faint)" }}>{item.date}</span>
              </div>
              <h2 style={{ fontSize: "1.125rem", fontWeight: 500, color: "#111111", margin: "0 0 8px", lineHeight: 1.35, letterSpacing: "-0.02em" }}>
                {item.title}
              </h2>
              <p className="pl-body" style={{ fontSize: "0.875rem", margin: 0, lineHeight: 1.6 }}>
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </main>
    </PageShell>
  );
}
