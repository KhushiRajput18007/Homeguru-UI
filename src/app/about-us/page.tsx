import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import AboutUsClient from "./AboutUsClient";

export const metadata: Metadata = {
  title: "About HomeGuru | Personalised 1-on-1 Online Tutoring",
  description:
    "Every student deserves the right teacher. Learn how Vikram Ahuja and Vansh Ahuja built HomeGuru to connect students worldwide with verified 1-on-1 tutors.",
};

export default function AboutUsPage() {
  return (
    <PageShell>
      <main className="pl flex-1">
        <AboutUsClient />
      </main>
    </PageShell>
  );
}
