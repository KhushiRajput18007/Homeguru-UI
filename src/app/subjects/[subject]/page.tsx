import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subject: string }>;
}): Promise<Metadata> {
  const { subject } = await params;
  const data = await fetchMirroredPage(`/subjects/${subject}`);
  return { title: data?.title || "Subjects | HomeGuru", description: data?.description };
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ subject: string }>;
}) {
  const { subject } = await params;
  const data = await fetchMirroredPage(`/subjects/${subject}`);
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
