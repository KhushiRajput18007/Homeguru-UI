import PageShell from "@/components/PageShell";

interface LegalSection {
  heading: string;
  body: string[];
}

interface LegalPageLayoutProps {
  title: string;
  updatedAt: string;
  intro: string;
  sections: LegalSection[];
}

export default function LegalPageLayout({
  title,
  updatedAt,
  intro,
  sections,
}: LegalPageLayoutProps) {
  return (
    <PageShell>
      <main style={{ fontFamily: "Matter, sans-serif", background: "#FFFCF9", minHeight: "100vh" }}>
        <div style={{ maxWidth: 860, margin: "0 auto", padding: "112px 20px 0" }}>
          <nav style={{ fontSize: 12, color: "#BDBDBD", display: "flex", gap: 6 }}>
            <a href="/" style={{ color: "#BDBDBD", textDecoration: "none" }}>
              Home
            </a>
            <span>/</span>
            <span style={{ color: "#555", fontWeight: 500 }}>{title}</span>
          </nav>
        </div>

        <article style={{ maxWidth: 860, margin: "16px auto 0", padding: "0 20px 72px" }}>
          <div
            style={{
              background: "#fff",
              border: "1px solid #ECE8F3",
              borderRadius: 22,
              padding: "36px clamp(20px, 4vw, 44px)",
            }}
          >
            <h1
              style={{
                fontFamily: "'Season Mix', Georgia, serif",
                fontSize: "clamp(26px, 3.5vw, 38px)",
                color: "#1F1B2E",
                margin: "0 0 8px",
                fontWeight: 400,
              }}
            >
              {title}
            </h1>
            <p style={{ fontSize: 12.5, color: "#94A3B8", margin: "0 0 22px" }}>
              Last updated: {updatedAt} • HomeGuru (I) Pvt Ltd (Navchetna Technologies)
            </p>
            <p style={{ fontSize: 14.5, color: "#475569", lineHeight: 1.75, margin: "0 0 28px" }}>
              {intro}
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {sections.map((sec) => (
                <section key={sec.heading}>
                  <h2
                    style={{
                      fontSize: 17,
                      fontWeight: 600,
                      color: "#1F1B2E",
                      margin: "0 0 8px",
                    }}
                  >
                    {sec.heading}
                  </h2>
                  {sec.body.map((p, idx) => (
                    <p
                      key={idx}
                      style={{
                        fontSize: 14,
                        color: "#6B6880",
                        lineHeight: 1.75,
                        margin: idx === 0 ? 0 : "8px 0 0",
                      }}
                    >
                      {p}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </article>
      </main>
    </PageShell>
  );
}
