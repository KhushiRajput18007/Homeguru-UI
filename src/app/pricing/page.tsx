import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/pricing");
  return { title: data?.title || "Pricing | HomeGuru", description: data?.description };
}

export default async function PricingPage() {
  const data = await fetchMirroredPage("/pricing");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
