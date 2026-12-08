import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/reviews");
  return { title: data?.title || "Reviews | HomeGuru", description: data?.description };
}

export default async function ReviewsPage() {
  const data = await fetchMirroredPage("/reviews");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
