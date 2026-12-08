import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/exams");
  return { title: data?.title || "Exams | HomeGuru", description: data?.description };
}

export default async function ExamsPage() {
  const data = await fetchMirroredPage("/exams");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
