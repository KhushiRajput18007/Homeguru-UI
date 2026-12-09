import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Tutor Profile | Verified 1-on-1 Educator | HomeGuru",
  description:
    "View verified tutor qualifications, ratings, and book a free 1-on-1 demo class on HomeGuru.",
};

export default function TeacherProfileQueryPage() {
  return (
    <PageShell>
      <main style={{ fontFamily: "Matter, sans-serif", background: "#ffffff", minHeight: "100vh" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "120px 20px 72px" }}>
          <div
            style={{
              background: "#fff",
              border: "1px solid #e4e1dd",
              borderRadius: 22,
              padding: "32px clamp(20px, 4vw, 40px)",
            }}
          >
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: "#059669",
                background: "#ECFDF5",
                padding: "4px 10px",
                borderRadius: 999,
              }}
            >
              ✓ HomeGuru Verified Tutor
            </span>
            <h1
              style={{
                fontFamily: "'Season Mix', Georgia, serif",
                fontSize: "clamp(24px, 3vw, 34px)",
                color: "#231c26",
                margin: "12px 0 8px",
                fontWeight: 400,
              }}
            >
              Verified 1-on-1 Subject Specialist
            </h1>
            <p style={{ fontSize: 14.5, color: "#5d5562", margin: "0 0 24px", lineHeight: 1.7 }}>
              Book a complimentary 30–45 minute live 1-on-1 demo class to experience personalised
              teaching on HomeGuru.
            </p>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <a
                href="/free-demo"
                style={{
                  background: "#231c26",
                  color: "#fff",
                  padding: "12px 24px",
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Book Free Demo
              </a>
              <a
                href="/find-tutor"
                style={{
                  background: "#fff",
                  color: "#231c26",
                  border: "1px solid #e4e1dd",
                  padding: "12px 24px",
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Browse All Tutors
              </a>
            </div>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
