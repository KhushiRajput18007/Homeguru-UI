import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/learner-policy");
  return { title: data?.title || "Learner Policy | HomeGuru", description: data?.description };
}

export default async function LearnerPolicyPage() {
  const data = await fetchMirroredPage("/learner-policy");
  if (!data) notFound();
  return <MirroredPage data={data} />;
}
