import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchMirroredPage(`/exam/${slug}`);
  return { title: data?.title || "Exam Prep | HomeGuru", description: data?.description };
}

export default async function ExamDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = await fetchMirroredPage(`/exam/${slug}`);
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
