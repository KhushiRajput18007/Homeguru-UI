import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/one-on-one-classes");
  return { title: data?.title || "One-on-One Classes | HomeGuru", description: data?.description };
}

export default async function OneOnOneClassesPage() {
  const data = await fetchMirroredPage("/one-on-one-classes");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
