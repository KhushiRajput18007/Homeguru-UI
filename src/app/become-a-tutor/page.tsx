import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import BecomeTutorClient from "./BecomeTutorClient";

export const metadata: Metadata = {
  title: "Become a Tutor — Start Teaching 1-on-1 | HomeGuru",
  description:
    "Join 10,000+ verified tutors teaching 1-on-1 across India on HomeGuru. Set your own schedule and earn ₹500–₹2,000+ per session.",
};

export default function BecomeTutorPage() {
  return (
    <PageShell hideHeader hideFooter>
      <BecomeTutorClient />
    </PageShell>
  );
}
