import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/teach");
  return { title: data?.title || "Become an Online Tutor | HomeGuru", description: data?.description };
}

export default async function TeachPage() {
  const data = await fetchMirroredPage("/teach");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
