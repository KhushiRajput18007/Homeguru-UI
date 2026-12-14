import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import OneOnOneClient from "./OneOnOneClient";

export const metadata: Metadata = {
  title: "HomeGuru 1-on-1 Classes vs Self-Learning Apps | HomeGuru",
  description:
    "From self-paced to results-driven. Compare HomeGuru 1-on-1 tutoring with self-learning apps and see how dedicated human mentorship accelerates progress.",
};

export default function OneOnOneClassesPage() {
  return (
    <PageShell>
      <main className="pl flex-1">
        <OneOnOneClient />
      </main>
    </PageShell>
  );
}
