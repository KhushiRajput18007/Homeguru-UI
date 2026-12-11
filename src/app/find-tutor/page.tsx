import type { Metadata } from "next";
import { Suspense } from "react";
import PageShell from "@/components/PageShell";
import FindTutorClient from "./FindTutorClient";

export const metadata: Metadata = {
  title: "Find Your Perfect Tutor — 10,000+ Verified 1-on-1 Tutors | HomeGuru",
  description:
    "Search and book verified 1-on-1 online tutors for Maths, Physics, Chemistry, Biology, English, Coding, Music, Hindi & more.",
};

export default function FindTutorPage() {
  return (
    <PageShell>
      <Suspense fallback={<div className="min-h-screen bg-white" />}>
        <FindTutorClient />
      </Suspense>
    </PageShell>
  );
}
