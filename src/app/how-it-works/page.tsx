import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import HowItWorksClient from "./HowItWorksClient";

export const metadata: Metadata = {
  title: "How HomeGuru Works — 1-on-1 Online Tutoring | HomeGuru",
  description:
    "Find a verified tutor, book a free demo, and start learning 1-on-1 — all in under 5 minutes on HomeGuru.",
};

export default function HowItWorksPage() {
  return (
    <PageShell>
      <main
        className="pl flex-1"
        style={{
          background: "var(--pl-paper)",
          minHeight: "100vh",
        }}
      >
        <HowItWorksClient />
      </main>
    </PageShell>
  );
}
