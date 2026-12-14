import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import ReviewsClient from "./ReviewsClient";

export const metadata: Metadata = {
  title: "Why Reviews Matter & Student, Parent & Tutor Reviews | HomeGuru",
  description:
    "Discover why honest reviews matter for 1-on-1 tutoring and explore verified 4.6/5 Google reviews and video stories from students, parents, and tutors on HomeGuru.",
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
          <ReviewsClient />
        </div>
      </main>
    </PageShell>
  );
}
