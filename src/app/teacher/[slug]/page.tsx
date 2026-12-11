import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import TeacherProfileClient from "./TeacherProfileClient";

function formatTeacherName(slug: string): string {
  const parts = slug.split("-");
  const withoutHash =
    parts.length > 1 && /^[a-f0-9]{6,}$/i.test(parts[parts.length - 1])
      ? parts.slice(0, -1)
      : parts;
  return withoutHash
    .map((w) => (w.length > 0 ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const name = formatTeacherName(slug);
  return {
    title: `${name} — Verified 1-on-1 Tutor | HomeGuru`,
    description: `Book a free 1-on-1 demo class with ${name} on HomeGuru. Verified subject expert with personalised lesson plans.`,
  };
}

export default async function TeacherProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const name = formatTeacherName(slug);

  return (
    <PageShell>
      <TeacherProfileClient slug={slug} fallbackName={name} />
    </PageShell>
  );
}
