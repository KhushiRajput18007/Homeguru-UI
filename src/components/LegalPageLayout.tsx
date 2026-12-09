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

export default function LegalPageLayout({ title, updatedAt, intro, sections }: LegalPageLayoutProps) {
  return (
    <PageShell>
      <main style={{ fontFamily: "Matter, sans-serif", background: "var(--pl-paper)", minHeight: "100vh" }}>

        {/* Hero */}
        <section style={{ borderBottom: "1px solid var(--pl-line)", padding: "clamp(80px, 12vw, 140px) 20px clamp(32px, 4vw, 56px)" }}>
          <div style={{ maxWidth: 860, margin: "0 auto" }}>
            <p style={{ margin: "0 0 14px", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.16em", textTransform: "uppercase", color: "var(--pl-ink-faint)" }}>
              Legal
            </p>
            <h1 style={{ fontFamily: "'Season Mix', Georgia, serif", fontSize: "clamp(1.75rem, 3.5vw, 2.8rem)", color: "var(--pl-ink)", margin: "0 0 10px", fontWeight: 400, letterSpacing: "-0.025em", lineHeight: 1.1 }}>
              {title}
            </h1>
            <p style={{ fontSize: "0.8125rem", color: "var(--pl-ink-faint)", margin: 0 }}>
              Last updated: {updatedAt} · HomeGuru (I) Pvt Ltd (Navchetna Technologies)
            </p>
          </div>
        </section>

        <article style={{ maxWidth: 860, margin: "0 auto", padding: "clamp(40px, 5vw, 64px) 20px clamp(64px, 8vw, 96px)" }}>
          <p style={{ fontSize: "1rem", color: "var(--pl-ink-soft)", lineHeight: 1.75, margin: "0 0 40px" }}>
            {intro}
          </p>

          <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
            {sections.map((sec) => (
              <section key={sec.heading} style={{ borderTop: "1px solid var(--pl-line)", paddingTop: 28 }}>
                <h2 style={{ fontFamily: "'Season Mix', Georgia, serif", fontSize: "1.25rem", fontWeight: 400, color: "var(--pl-ink)", margin: "0 0 12px", letterSpacing: "-0.015em" }}>
                  {sec.heading}
                </h2>
                {sec.body.map((p, idx) => (
                  <p key={idx} style={{ fontSize: "0.9375rem", color: "var(--pl-ink-soft)", lineHeight: 1.75, margin: idx === 0 ? 0 : "10px 0 0" }}>
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>
    </PageShell>
  );
}
