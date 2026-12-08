import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/tutors");
  return { title: data?.title || "Tutors | HomeGuru", description: data?.description };
}

export default async function TutorsPage() {
  const data = await fetchMirroredPage("/tutors");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
