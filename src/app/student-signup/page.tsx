import Link from "next/link";

export default function StudentSignupPage() {
  return (
    <main className="min-h-screen bg-[#fffaf5] px-6 py-16 text-[#171717]">
      <div className="mx-auto max-w-lg rounded-3xl border border-[#f0e2d5] bg-white p-8 shadow-sm">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">HomeGuru</p>
        <h1 className="font-season-mix text-4xl">Start learning with the right tutor.</h1>
        <p className="mt-3 text-[#666]">Create your free student account and book a demo session.</p>
        <form className="mt-8 grid gap-4">
          <input className="rounded-xl border border-[#ddd] px-4 py-3 outline-none focus:border-[#f97316]" placeholder="Your name" />
          <input className="rounded-xl border border-[#ddd] px-4 py-3 outline-none focus:border-[#f97316]" type="email" placeholder="Email address" />
          <button className="rounded-full bg-[#f97316] px-5 py-3 font-semibold text-white" type="button">Create account</button>
        </form>
        <Link className="mt-6 inline-block text-sm text-[#c2410c]" href="/">← Back to HomeGuru</Link>
      </div>
    </main>
  );
}
