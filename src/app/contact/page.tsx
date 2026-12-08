import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/contact");
  return { title: data?.title || "Contact | HomeGuru", description: data?.description };
}

export default async function ContactPage() {
  const data = await fetchMirroredPage("/contact");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
