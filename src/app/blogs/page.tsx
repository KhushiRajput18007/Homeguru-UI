import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/blogs");
  return { title: data?.title || "HomeGuru Blog", description: data?.description };
}

export default async function BlogsPage() {
  const data = await fetchMirroredPage("/blogs");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
