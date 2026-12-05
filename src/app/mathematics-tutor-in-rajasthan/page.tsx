import Link from "next/link";

export default function RajasthanTutorsPage() {
  return (
    <main className="min-h-screen bg-[#fafafa] px-6 py-20 text-[#171717]">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">HomeGuru tutors</p>
        <h1 className="mt-4 font-season-mix text-5xl leading-tight">Find a mathematics tutor in Rajasthan.</h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-[#666]">Learn with verified one-on-one tutors matched to your class, board, goals, and schedule.</p>
        <Link className="mt-8 inline-flex rounded-full bg-[#f97316] px-6 py-3 font-semibold text-white" href="/student-signup">Find your tutor</Link>
      </div>
    </main>
  );
}
