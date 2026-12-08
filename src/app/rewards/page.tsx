import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/rewards");
  return { title: data?.title || "GuruCoin Store | HomeGuru", description: data?.description };
}

export default async function RewardsPage() {
  const data = await fetchMirroredPage("/rewards");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
