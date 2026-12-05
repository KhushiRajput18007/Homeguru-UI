import Link from "next/link";

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <main className="min-h-screen bg-[#fafafa] px-6 py-20 text-[#171717]">
      <article className="mx-auto max-w-3xl rounded-3xl border border-[#eee] bg-white p-8 md:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">HomeGuru journal</p>
        <h1 className="mt-4 font-season-mix text-4xl leading-tight md:text-5xl">{slug.replaceAll("-", " ")}</h1>
        <p className="mt-6 leading-8 text-[#666]">Learn with confidence through thoughtful guidance, verified tutors, and a learning plan designed around you.</p>
        <Link className="mt-8 inline-block text-sm font-semibold text-[#c2410c]" href="/blogs">← All articles</Link>
      </article>
    </main>
  );
}
