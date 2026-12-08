import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/tutor-agreement");
  return { title: data?.title || "Tutor Agreement | HomeGuru", description: data?.description };
}

export default async function TutorAgreementPage() {
  const data = await fetchMirroredPage("/tutor-agreement");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
