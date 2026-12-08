import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/support");
  return { title: data?.title || "Support | HomeGuru", description: data?.description };
}

export default async function SupportPage() {
  const data = await fetchMirroredPage("/support");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
