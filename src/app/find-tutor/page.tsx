import Link from "next/link";

export default function FindTutorPage() {
  return <main className="min-h-screen bg-[#fafafa] px-6 py-20"><div className="mx-auto max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">Find a tutor</p><h1 className="mt-4 font-season-mix text-5xl">A better tutor match starts here.</h1><p className="mt-5 text-lg leading-8 text-[#666]">Tell us what you want to learn and we’ll help you find a verified tutor for a free demo.</p><Link className="mt-8 inline-flex rounded-full bg-[#f97316] px-6 py-3 font-semibold text-white" href="/student-signup">Book a free demo</Link></div></main>;
}
