"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, LockKeyhole, Plane, Trophy } from "lucide-react";
import type { PracticeUnit } from "@/lib/practiceEngine";

interface PracticePathProps { unit: PracticeUnit; unlockedRound: number; starsMap: Record<number, number>; justUnlocked: number | null; onSelectRound: (roundNum: number) => void; }

export default function CosmicPracticePath({ unit, unlockedRound, starsMap, justUnlocked, onSelectRound }: PracticePathProps) {
  const rounds = Array.from({ length: unit.endRound - unit.startRound + 1 }, (_, index) => unit.startRound + index);
  const completed = unlockedRound > unit.endRound;
  const flightIndex = justUnlocked ? justUnlocked - unit.startRound : -1;
  const flightStart = flightIndex > 0 ? ((flightIndex - 1) / Math.max(rounds.length - 1, 1)) * 100 : 0;
  const flightEnd = flightIndex > 0 ? (flightIndex / Math.max(rounds.length - 1, 1)) * 100 : 25;
  return <section className="relative overflow-hidden border-y border-[#e8e6e2] bg-white px-4 py-7 sm:px-7 sm:py-9">
    <div className="pointer-events-none absolute inset-0 opacity-[0.42]" style={{ backgroundImage: "linear-gradient(#eae7e1 1px, transparent 1px), linear-gradient(90deg, #eae7e1 1px, transparent 1px)", backgroundSize: "28px 28px", maskImage: "linear-gradient(to bottom, black, transparent)" }} />
    <div className="relative mx-auto max-w-6xl">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4"><div className="flex items-center gap-3"><div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1a1a1a] font-season-mix text-lg text-white">{completed ? <Trophy className="h-5 w-5" /> : String(unit.unitNumber).padStart(2, "0")}</div><div><p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#f97316]">Unit {unit.unitNumber} · Rounds {unit.startRound}–{unit.endRound}</p><h2 className="font-season-mix text-2xl leading-none text-[#1a1a1a] sm:text-3xl">{unit.title}</h2></div></div><div className="max-w-xs border-l-2 border-[#f97316] pl-3"><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-[#9a3412]">Learning route</p><p className="mt-1 text-sm leading-5 text-[#66615d]">{unit.subtitle}</p></div></div>
      <div className="relative grid grid-cols-1 gap-y-9 border-t border-[#dedbd5] pt-8 sm:grid-cols-5 sm:gap-x-7">
        <div aria-hidden="true" className="pointer-events-none absolute left-[10%] right-[10%] top-[58%] hidden h-3 -translate-y-1/2 sm:block">
          <div className="absolute inset-x-0 top-1/2 border-t-2 border-dotted border-[#f4b183]" />
          <div className="absolute left-0 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f97316]" />
          <div className="absolute right-0 top-1/2 h-2 w-2 translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f97316]" />
          {justUnlocked && justUnlocked > unit.startRound && justUnlocked <= unit.endRound && <motion.div key={`flight-${justUnlocked}`} initial={{ left: `${flightStart}%`, opacity: 0, scale: 0.75 }} animate={{ left: `${flightEnd}%`, opacity: [0, 1, 1, 0], scale: [0.75, 1, 1, 0.85] }} transition={{ duration: 1.35, ease: "easeInOut", times: [0, 0.12, 0.8, 1] }} className="absolute top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-[#f97316]">
            <Plane className="h-5 w-5 -rotate-12 fill-[#fff3e8]" strokeWidth={1.8} />
          </motion.div>}
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute bottom-[8%] left-1/2 top-[8%] w-3 -translate-x-1/2 sm:hidden">
          <div className="absolute inset-y-0 left-1/2 border-l-2 border-dotted border-[#f4b183]" />
          <div className="absolute left-1/2 top-0 h-2 w-2 -translate-x-1/2 rounded-full bg-[#f97316]" />
          <div className="absolute bottom-0 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#f97316]" />
          {justUnlocked && justUnlocked > unit.startRound && justUnlocked <= unit.endRound && <motion.div key={`mobile-flight-${justUnlocked}`} initial={{ top: `${flightStart}%`, opacity: 0, scale: 0.75 }} animate={{ top: `${flightEnd}%`, opacity: [0, 1, 1, 0], scale: [0.75, 1, 1, 0.85] }} transition={{ duration: 1.35, ease: "easeInOut", times: [0, 0.12, 0.8, 1] }} className="absolute left-1/2 z-10 -translate-x-1/2 -translate-y-1/2 text-[#f97316]">
            <Plane className="h-5 w-5 rotate-90 fill-[#fff3e8]" strokeWidth={1.8} />
          </motion.div>}
        </div>
        {rounds.map((round, index) => { const isDone = round < unlockedRound; const isCurrent = round === unlockedRound; const isLocked = round > unlockedRound; const score = starsMap[round] || (isDone ? 3 : 0); return <motion.div key={round} initial={justUnlocked === round ? { opacity: 0, y: 12 } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, delay: index * 0.035 }} className="relative flex flex-col items-center text-center">
          {isCurrent ? <span className="mb-2 border-b border-[#f97316] pb-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#c2410c]">Continue here</span> : <span className="mb-2 h-[21px]" />}
          <button type="button" disabled={isLocked} onClick={() => onSelectRound(round)} aria-label={`Open round ${round}`} className={`group flex h-14 w-14 items-center justify-center rounded-full border text-lg font-semibold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f97316] ${isLocked ? "cursor-not-allowed border-[#e3e1dc] bg-[#f5f4f1] text-[#aaa6a0]" : isCurrent ? "border-[#f97316] bg-[#f97316] text-white shadow-[0_0_0_6px_#fff3e8] hover:-translate-y-1" : "border-[#1a1a1a] bg-white text-[#1a1a1a] hover:-translate-y-1 hover:bg-[#1a1a1a] hover:text-white"}`}>{isLocked ? <LockKeyhole className="h-4 w-4" /> : isDone ? <Check className="h-5 w-5" /> : round}</button>
          <span className="mt-3 text-[11px] font-medium text-[#706b65]">Round {round}</span><div className="mt-1 flex gap-0.5" aria-label={`${score} out of 3 stars`}>{[1, 2, 3].map((mark) => <span key={mark} className={`h-1.5 w-1.5 rounded-full ${mark <= score ? "bg-[#f97316]" : "bg-[#dedbd5]"}`} />)}</div>
        </motion.div>; })}
      </div>
    </div>
  </section>;
}
