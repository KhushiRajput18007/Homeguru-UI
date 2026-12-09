import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/become-a-tutor");
  return { title: data?.title || "Become a Tutor | HomeGuru", description: data?.description };
}

export default async function BecomeTutorPage() {
  const data = await fetchMirroredPage("/become-a-tutor");
  if (!data) notFound();
  return <MirroredPage data={data} hideHeader hideFooter />;
}
