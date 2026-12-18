import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/find-tutor");
  return { title: data?.title || "Find Your Perfect Tutor | HomeGuru", description: data?.description };
}

export default async function FindTutorPage() {
  const data = await fetchMirroredPage("/find-tutor");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
