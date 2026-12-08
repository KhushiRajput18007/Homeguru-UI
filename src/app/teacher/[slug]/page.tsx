import type { Metadata } from "next";
import PageShell from "@/components/PageShell";

function formatTeacherName(slug: string): string {
  const parts = slug.split("-");
  const withoutHash = parts.length > 1 && /^[a-f0-9]{6,}$/i.test(parts[parts.length - 1])
    ? parts.slice(0, -1)
    : parts;
  return withoutHash
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const name = formatTeacherName(slug);
  return {
    title: `${name} — Verified 1-on-1 Tutor | HomeGuru`,
    description: `Book a free 1-on-1 demo class with ${name} on HomeGuru. Verified subject expert with personalised lesson plans.`,
  };
}

export default async function TeacherProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const name = formatTeacherName(slug);

  return (
    <PageShell>
      <main style={{ fontFamily: "Matter, sans-serif", background: "#FFFCF9", minHeight: "100vh" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: "112px 20px 72px" }}>
          <nav style={{ fontSize: 12, color: "#BDBDBD", display: "flex", gap: 6, marginBottom: 20 }}>
            <a href="/" style={{ color: "#BDBDBD", textDecoration: "none" }}>
              Home
            </a>
            <span>/</span>
            <a href="/find-tutor" style={{ color: "#BDBDBD", textDecoration: "none" }}>
              Tutors
            </a>
            <span>/</span>
            <span style={{ color: "#555", fontWeight: 500 }}>{name}</span>
          </nav>

          <div
            style={{
              background: "#fff",
              border: "1px solid #ECE8F3",
              borderRadius: 22,
              padding: "32px clamp(20px, 4vw, 40px)",
              display: "flex",
              flexDirection: "column",
              gap: 24,
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 18 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: "50%",
                    background: "#EEEAFB",
                    border: "2px solid #ECE8F3",
                    color: "#5B47D6",
                    fontSize: 24,
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {name[0] || "H"}
                </div>
                <div>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      color: "#059669",
                      background: "#ECFDF5",
                      padding: "3px 10px",
                      borderRadius: 999,
                    }}
                  >
                    ✓ HomeGuru Verified Tutor
                  </span>
                  <h1
                    style={{
                      fontFamily: "'Season Mix', Georgia, serif",
                      fontSize: "clamp(24px, 3vw, 34px)",
                      color: "#1F1B2E",
                      margin: "8px 0 2px",
                      fontWeight: 400,
                    }}
                  >
                    {name}
                  </h1>
                  <p style={{ fontSize: 13.5, color: "#6B6880", margin: 0 }}>
                    4.9 ★ Rating • 1-on-1 Live Online Classes • CBSE, ICSE, IB &amp; Exam Prep
                  </p>
                </div>
              </div>

              <a
                href="/free-demo"
                style={{
                  background: "#5B47D6",
                  color: "#fff",
                  padding: "12px 24px",
                  borderRadius: 999,
                  fontSize: 14,
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Book Free Demo with {name.split(" ")[0]}
              </a>
            </div>

            <div style={{ borderTop: "1px solid #F1F5F9", paddingTop: 20 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600, color: "#1F1B2E", margin: "0 0 8px" }}>
                About {name}
              </h2>
              <p style={{ fontSize: 14, color: "#6B6880", lineHeight: 1.75, margin: 0 }}>
                {name} is a verified 1-on-1 educator on HomeGuru delivering personalised online
                lessons, structured concept clarity, and regular exam practice tailored to each
                student&apos;s pace and goals.
              </p>
            </div>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
