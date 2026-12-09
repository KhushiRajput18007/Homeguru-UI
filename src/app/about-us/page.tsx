import type { Metadata } from "next";
import AboutUsClient from "./AboutUsClient";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "About HomeGuru | Our Story, Vision & Team",
  description:
    "HomeGuru was built on a simple belief: when the match is right, everything changes. Learn about our story, founders and mission to personalise education for every student.",
};

export default function AboutUsPage() {
  return (
    <PageShell>
      <AboutUsClient />
    </PageShell>
  );
}
