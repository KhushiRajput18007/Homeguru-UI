import type { Metadata } from "next";
import { Suspense } from "react";
import PageShell from "@/components/PageShell";
import PyqPageView from "@/components/pyqs/PyqPageView";
import { getAllExams, getExamPyqProfile } from "@/data/pyqsData";

export function generateStaticParams() {
  return getAllExams().map((exam) => ({
    slug: exam.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const profile = getExamPyqProfile(slug);

  return {
    title: `${profile.name} Last 10 Years Question Papers With Solutions | HomeGuru`,
    description: `Practice ${profile.name} (${profile.fullForm}) last 10 years solved question papers, key exam highlights, benefits, and chapter-wise syllabus weightage on HomeGuru.`,
  };
}

export default async function ExamPyqDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const profile = getExamPyqProfile(slug);

  return (
    <PageShell>
      <Suspense fallback={<div className="min-h-screen bg-[#ffffff]" />}>
        <PyqPageView key={profile.slug} profile={profile} />
      </Suspense>
    </PageShell>
  );
}
