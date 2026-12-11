import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import TestimonialSection from "@/components/TestimonialSection";

export const metadata: Metadata = {
  title: "Student, Parent & Tutor Reviews | HomeGuru",
  description:
    "Verified 4.6/5 Google reviews and real video stories from students, parents, and tutors on HomeGuru.",
};

export default function ReviewsPage() {
  return (
    <PageShell>
      <main
        className="pl"
        style={{
          background: "var(--pl-paper)",
          minHeight: "100vh",
          paddingTop: "clamp(96px, 11vw, 136px)",
          paddingBottom: "clamp(64px, 8vw, 112px)",
        }}
      >
        <div className="pl-container">
          <TestimonialSection />
        </div>
      </main>
    </PageShell>
  );
}
