import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/privacy-policy");
  return { title: data?.title || "Privacy Policy | HomeGuru", description: data?.description };
}

export default async function PrivacyPolicyPage() {
  const data = await fetchMirroredPage("/privacy-policy");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
