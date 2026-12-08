import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/how-it-works");
  return { title: data?.title || "How It Works | HomeGuru", description: data?.description };
}

export default async function HowItWorksPage() {
  const data = await fetchMirroredPage("/how-it-works");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
