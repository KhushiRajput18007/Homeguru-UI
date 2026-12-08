import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/online-tuitions");
  return { title: data?.title || "Online Tuitions | HomeGuru", description: data?.description };
}

export default async function OnlineTuitionsPage() {
  const data = await fetchMirroredPage("/online-tuitions");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
