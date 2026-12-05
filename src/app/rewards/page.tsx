import Link from "next/link";

export default function RewardsPage() {
  return <main className="min-h-screen bg-[#fafafa] px-6 py-20"><div className="mx-auto max-w-3xl"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#f97316]">HomeGuru rewards</p><h1 className="mt-4 font-season-mix text-5xl">Keep learning. Keep progressing.</h1><p className="mt-5 text-lg leading-8 text-[#666]">Build your learning streak and unlock helpful rewards along the way.</p><Link className="mt-8 inline-flex rounded-full bg-[#f97316] px-6 py-3 font-semibold text-white" href="/practice">Start practising</Link></div></main>;
}
