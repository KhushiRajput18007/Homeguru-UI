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
      <main style={{ fontFamily: "Matter, sans-serif", background: "#ffffff", minHeight: "100vh" }}>
        <div style={{ maxWidth: 1040, margin: "0 auto", padding: "112px 20px 0" }}>
          <nav style={{ fontSize: 12, color: "#8c8591", display: "flex", gap: 6 }}>
            <a href="/" style={{ color: "#8c8591", textDecoration: "none" }}>
              Home
            </a>
            <span>/</span>
            <span style={{ color: "#555", fontWeight: 500 }}>Educational News</span>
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
              Educational <span style={{ color: "#231c26" }}>News</span> &amp; Updates
            </h1>
            <p style={{ fontSize: 15, color: "#5d5562", margin: 0, lineHeight: 1.7 }}>
              Board notifications, exam dates, syllabus updates, and study insights.
            </p>
          </div>
        </section>

        <div
          style={{
            maxWidth: 1040,
            margin: "0 auto",
            padding: "40px 20px 72px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: 18,
          }}
        >
          {NEWS_ITEMS.map((item) => (
            <div
              key={item.title}
              style={{
                background: "#fff",
                border: "1px solid #e4e1dd",
                borderRadius: 18,
                padding: "22px 20px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11.5, marginBottom: 10 }}>
                <span
                  style={{
                    color: "#231c26",
                    fontWeight: 700,
                    background: "#fdf1d8",
                    padding: "3px 10px",
                    borderRadius: 999,
                  }}
                >
                  {item.tag}
                </span>
                <span style={{ color: "#8c8591" }}>{item.date}</span>
              </div>
              <h2 style={{ fontSize: 17, fontWeight: 600, color: "#231c26", margin: "0 0 8px", lineHeight: 1.35 }}>
                {item.title}
              </h2>
              <p style={{ fontSize: 13.5, color: "#5d5562", margin: 0, lineHeight: 1.65 }}>
                {item.summary}
              </p>
            </div>
          ))}
        </div>
      </main>
    </PageShell>
  );
}
