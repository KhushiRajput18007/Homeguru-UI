import PageShell from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <main
        style={{
          fontFamily: "Matter, sans-serif",
          background: "#FFFCF9",
          minHeight: "75vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "120px 20px 80px",
        }}
      >
        <div style={{ textAlign: "center", maxWidth: 520 }}>
          <span
            style={{
              display: "inline-block",
              fontSize: 12,
              fontWeight: 600,
              color: "#5B47D6",
              background: "#EEEAFB",
              padding: "5px 14px",
              borderRadius: 999,
              marginBottom: 14,
            }}
          >
            404 • Page Not Found
          </span>
          <h1
            style={{
              fontFamily: "'Season Mix', Georgia, serif",
              fontSize: "clamp(28px, 4vw, 44px)",
              color: "#1F1B2E",
              margin: "0 0 12px",
              fontWeight: 400,
            }}
          >
            We couldn&apos;t find that page
          </h1>
          <p style={{ fontSize: 15, color: "#6B6880", margin: "0 0 26px", lineHeight: 1.7 }}>
            The link may have moved, or you can explore our 10,000+ verified 1-on-1 tutors below.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            <a
              href="/"
              style={{
                background: "#1F1B2E",
                color: "#fff",
                padding: "12px 24px",
                borderRadius: 999,
                fontSize: 14,
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Back to Home
            </a>
            <a
              href="/find-tutor"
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
              Find a Tutor
            </a>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
