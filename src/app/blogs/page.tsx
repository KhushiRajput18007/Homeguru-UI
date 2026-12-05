import Link from "next/link";

export default function BlogsPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] px-6 py-20 text-[#171717]">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">HomeGuru journal</p>
        <h1 className="mt-4 font-season-mix text-5xl">Ideas for better learning.</h1>
        <article className="mt-10 rounded-3xl border border-[#eee] bg-white p-8">
          <h2 className="font-season-mix text-2xl">Are Online Classes Safe for Students?</h2>
          <p className="mt-3 leading-7 text-[#666]">Practical guidance for building a focused, safe, and supportive online learning routine.</p>
          <Link className="mt-5 inline-block text-sm font-semibold text-[#c2410c]" href="/blogs/are-online-classes-safe-for-students">Read article →</Link>
        </article>
      </div>
    </main>
  );
}
