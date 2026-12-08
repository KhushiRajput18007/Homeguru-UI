import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/about-us");
  return { title: data?.title || "About HomeGuru", description: data?.description };
}

export default async function AboutUsPage() {
  const data = await fetchMirroredPage("/about-us");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
