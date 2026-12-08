import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/careers");
  return { title: data?.title || "Careers | HomeGuru", description: data?.description };
}

export default async function CareersPage() {
  const data = await fetchMirroredPage("/careers");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
