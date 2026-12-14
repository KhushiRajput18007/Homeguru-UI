import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ExamsClient from "./ExamsClient";

export const metadata: Metadata = {
  title: "Competitive Exam Tutors & Prep | JEE, NEET, UPSC, CLAT & More | HomeGuru",
  description:
    "Crack JEE, NEET UG, UPSC, CLAT, SAT, IELTS, GATE, and CAT with personalized 1-on-1 coaching, study roadmaps, PYQ drills, and mock analysis on HomeGuru.",
};

export default function ExamsPage() {
  return (
    <PageShell>
      <main
        className="pl flex-1"
        style={{
          background: "var(--pl-paper)",
          minHeight: "100vh",
        }}
      >
        <ExamsClient />
      </main>
    </PageShell>
  );
}
