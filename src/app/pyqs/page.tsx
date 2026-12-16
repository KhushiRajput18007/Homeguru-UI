import type { Metadata } from "next";
import { Suspense } from "react";
import PageShell from "@/components/PageShell";
import PyqPageView from "@/components/pyqs/PyqPageView";
import { getExamPyqProfile } from "@/data/pyqsData";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string }>;
}): Promise<Metadata> {
  const { exam } = await searchParams;
  const profile = getExamPyqProfile(exam);

  return {
    title: `${profile.name} Last 10 Years Question Papers With Solutions | HomeGuru`,
    description: `Download and practice ${profile.name} (${profile.fullForm}) last 10 years solved question papers, exam highlights, and chapter-wise weightage with 1-on-1 HomeGuru tutors.`,
  };
}

export default async function PyqsPage({
  searchParams,
}: {
  searchParams: Promise<{ exam?: string }>;
}) {
  const { exam } = await searchParams;
  const profile = getExamPyqProfile(exam);

  return (
    <PageShell>
      <Suspense fallback={<div className="min-h-screen bg-[#ffffff]" />}>
        <PyqPageView key={profile.slug} profile={profile} />
      </Suspense>
    </PageShell>
  );
}
