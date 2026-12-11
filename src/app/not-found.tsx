import Link from "next/link";
import PageShell from "@/components/PageShell";

export default function NotFound() {
  return (
    <PageShell>
      <main
        className="pl"
        style={{
          fontFamily:
            'var(--font-site-sans), "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif',
          background: "var(--pl-paper)",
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
              display: "inline-flex",
              padding: "7px 14px",
              borderRadius: 6,
              border: "1px solid rgba(17, 17, 17, 0.14)",
              fontSize: "0.6875rem",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: "#4a4a4a",
              fontWeight: 500,
              marginBottom: 18,
            }}
          >
            404 · Page Not Found
          </span>
          <h1
            style={{
              fontWeight: 400,
              fontSize: "clamp(1.85rem, 4vw, 2.85rem)",
              letterSpacing: "-0.035em",
              lineHeight: 1.08,
              color: "#111111",
              margin: "0 0 14px",
            }}
          >
            We couldn&apos;t find that page.
          </h1>
          <p className="pl-body" style={{ fontSize: "1rem", margin: "0 0 26px", lineHeight: 1.65 }}>
            The link may have moved, or you can explore our 10,000+ verified 1-on-1 tutors below.
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: 12, flexWrap: "wrap" }}>
            <Link href="/" className="pl-btn">
              Back to Home →
            </Link>
            <Link href="/find-tutor" className="pl-btn pl-btn-ghost">
              Find a Tutor
            </Link>
          </div>
        </div>
      </main>
    </PageShell>
  );
}
