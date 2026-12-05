import Link from "next/link";

export default function BecomeTutorPage() {
  return <main className="min-h-screen bg-[#fffaf5] px-6 py-20"><div className="mx-auto max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">Teach with HomeGuru</p><h1 className="mt-4 font-season-mix text-5xl">Share what you know.</h1><p className="mt-5 text-lg leading-8 text-[#666]">Join a community of tutors helping learners build confidence through one-on-one sessions.</p><Link className="mt-8 inline-flex rounded-full bg-[#f97316] px-6 py-3 font-semibold text-white" href="/student-signup">Apply to teach</Link></div></main>;
}
