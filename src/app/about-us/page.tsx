import Link from "next/link";

export default function AboutUsPage() {
  return <main className="min-h-screen bg-[#fffaf5] px-6 py-20"><div className="mx-auto max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">About HomeGuru</p><h1 className="mt-4 font-season-mix text-5xl">Personalised learning for every learner.</h1><p className="mt-5 text-lg leading-8 text-[#666]">HomeGuru connects students with verified tutors for focused one-on-one learning across subjects, boards, and goals.</p><Link className="mt-8 inline-flex rounded-full bg-[#f97316] px-6 py-3 font-semibold text-white" href="/student-signup">Get started</Link></div></main>;
}
