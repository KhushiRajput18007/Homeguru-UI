import type { Metadata } from "next";
import { notFound } from "next/navigation";
import MirroredPage from "@/components/MirroredPage";
import { fetchMirroredPage } from "@/lib/liveMirror";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const data = await fetchMirroredPage("/student-signup");
  return { title: data?.title || "Student Signup | HomeGuru", description: data?.description };
}

export default async function StudentSignupPage() {
  const data = await fetchMirroredPage("/student-signup");
  if (!data) notFound();
  return <MirroredPage data={data} hideHeader hideFooter />;
}
