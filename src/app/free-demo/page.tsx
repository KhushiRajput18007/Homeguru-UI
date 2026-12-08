import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/free-demo");
  return { title: data?.title || "Book a Free Demo Class | HomeGuru", description: data?.description };
}

export default async function FreeDemoPage() {
  const data = await fetchMirroredPage("/free-demo");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
