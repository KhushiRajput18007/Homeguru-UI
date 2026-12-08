import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/terms-of-use");
  return { title: data?.title || "Terms of Use | HomeGuru", description: data?.description };
}

export default async function TermsOfUsePage() {
  const data = await fetchMirroredPage("/terms-of-use");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
