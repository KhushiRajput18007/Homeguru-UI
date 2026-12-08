"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  Check,
  Crown,
  Flame,
  Heart,
  CircleCheck,
  Star,
  Trophy,
  X,
} from "lucide-react";
import CosmicPracticePath from "@/components/CosmicPracticePath";
import {
  getRoundQuestions,
  PRACTICE_UNITS,
  TOTAL_ROUNDS,
  type PracticeQuestion,
} from "@/lib/practiceEngine";

const PRACTICE_CATALOG: Record<string, Record<string, string[]>> = {
  CBSE: {
    "Grade 1-5": ["Mathematics", "English", "EVS", "Hindi", "Science"],
    "Grade 6-8": ["Mathematics", "Science", "Social Science", "English", "Hindi", "Computer Science"],
    "Grade 9-10": ["Mathematics", "Science", "Social Science", "English", "Hindi", "Computer Science"],
    "Grade 11-12 Science": ["Mathematics", "Physics", "Chemistry", "Biology", "Computer Science", "English"],
    "Grade 11-12 Commerce": ["Accountancy", "Business Studies", "Economics", "Mathematics", "English"],
  },
  ICSE: {
    "Grade 1-5": ["English", "Mathematics", "Science", "Social Studies", "Hindi"],
    "Grade 6-8": ["Mathematics", "Physics", "Chemistry", "Biology", "History & Civics", "Geography", "English"],
    "Grade 9-10": ["Mathematics", "Physics", "Chemistry", "Biology", "History & Civics", "Geography", "English"],
    "Grade 11-12 (ISC)": ["Mathematics", "Physics", "Chemistry", "Biology", "Accounts", "Economics", "English"],
  },
  IB: {
    "PYP & MYP": ["Mathematics", "Sciences", "English", "Individuals & Societies", "French"],
    "DP (Year 11-12)": ["Mathematics AA", "Physics", "Chemistry", "Biology", "Economics", "English A"],
  },
  IGCSE: {
    "Year 7-10": ["Mathematics", "Physics", "Chemistry", "Biology", "English Language", "Computer Science"],
    "AS & A Level": ["Mathematics", "Physics", "Chemistry", "Biology", "Economics", "Accounting"],
  },
  "State Board": {
    "Grade 1-5": ["Mathematics", "Science", "English", "Hindi", "Social Science"],
    "Grade 6-8": ["Mathematics", "Science", "Social Science", "English", "Hindi"],
    "Grade 9-10": ["Mathematics", "Science", "Social Science", "English", "Hindi"],
  },
  Languages: {
    "Foreign Languages": ["French", "Spanish", "German", "Japanese", "Korean", "English"],
    "Indian Languages": ["Hindi", "Sanskrit", "Marathi", "Tamil", "Bengali"],
  },
  "Competitive Exams": {
    Engineering: ["JEE Mains", "JEE Advanced", "BITSAT", "GATE"],
    Medical: ["NEET UG", "AIIMS"],
    "Aptitude & Global": ["SAT", "IELTS", "CAT", "CLAT", "UPSC CSE"],
  },
};

function PracticeContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category");
  const initialBoard = searchParams.get("board");
  const initialClass = searchParams.get("class");
  const initialSubject = searchParams.get("subject");

  const [board, setBoard] = useState<string>(() => {
    if (initialBoard && PRACTICE_CATALOG[initialBoard]) return initialBoard;
    if (initialCategory && PRACTICE_CATALOG[initialCategory]) return initialCategory;
    return "CBSE";
  });

  const classesForBoard = useMemo(() => Object.keys(PRACTICE_CATALOG[board] || {}), [board]);

  const [cls, setCls] = useState<string>(() => {
    if (initialClass && PRACTICE_CATALOG[board]?.[initialClass]) return initialClass;
    return Object.keys(PRACTICE_CATALOG[board])[2] || Object.keys(PRACTICE_CATALOG[board])[0];
  });

  const subjectsForClass = useMemo(
    () => PRACTICE_CATALOG[board]?.[cls] || ["Mathematics"],
    [board, cls]
  );

  const [subject, setSubject] = useState<string>(() => {
    if (initialSubject) return initialSubject;
    return subjectsForClass[0];
  });

  // Sync class & subject when board changes
  useEffect(() => {
    if (!PRACTICE_CATALOG[board]?.[cls]) {
      const nextCls = Object.keys(PRACTICE_CATALOG[board])[0];
      setCls(nextCls);
      setSubject(PRACTICE_CATALOG[board][nextCls][0]);
    }
  }, [board, cls]);

  useEffect(() => {
    if (!subjectsForClass.includes(subject) && !initialSubject) {
      setSubject(subjectsForClass[0]);
    }
  }, [subjectsForClass, subject, initialSubject]);

  const storageKey = `hg_practice_progress_${board}_${cls}_${subject}`;
  const [unlockedRound, setUnlockedRound] = useState<number>(1);
  const [totalXp, setTotalXp] = useState<number>(0);
  const [streak, setStreak] = useState<number>(1);
  const [starsMap, setStarsMap] = useState<Record<number, number>>({});

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        setUnlockedRound(Math.min(TOTAL_ROUNDS, Math.max(1, parsed.unlockedRound || 1)));
        setTotalXp(parsed.xp || 0);
        setStarsMap(parsed.stars || {});
      } else {
        setUnlockedRound(1);
        setTotalXp(0);
        setStarsMap({});
      }
      const globalStreak = localStorage.getItem("hg_practice_streak");
      if (globalStreak) setStreak(Number(globalStreak) || 1);
    } catch {}
  }, [storageKey]);

  const saveProgress = (roundCleared: number, earnedStars: number, addedXp: number) => {
    const newXp = totalXp + addedXp;
    const nextRound = Math.min(TOTAL_ROUNDS, roundCleared + 1);
    const newUnlocked = Math.min(TOTAL_ROUNDS, Math.max(unlockedRound, nextRound));
    const newStars = {
      ...starsMap,
      [roundCleared]: Math.max(starsMap[roundCleared] || 0, earnedStars),
    };
    setUnlockedRound(newUnlocked);
    setTotalXp(newXp);
    setStarsMap(newStars);
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ unlockedRound: newUnlocked, xp: newXp, stars: newStars })
      );
      localStorage.setItem("hg_practice_streak", String(streak));
    } catch {}
  };

  // Active Round Session State
  const [activeRound, setActiveRound] = useState<number | null>(null);
  const [questions, setQuestions] = useState<PracticeQuestion[]>([]);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [hearts, setHearts] = useState(5);
  const [roundXp, setRoundXp] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [roundFinished, setRoundFinished] = useState(false);
  const [justUnlocked, setJustUnlocked] = useState<number | null>(null);
  const [selectedUnitNum, setSelectedUnitNum] = useState<number>(1);

  useEffect(() => {
    const unitForUnlocked =
      PRACTICE_UNITS.find(
        (u) => unlockedRound >= u.startRound && unlockedRound <= u.endRound
      )?.unitNumber || 1;
    setSelectedUnitNum(unitForUnlocked);
  }, [unlockedRound]);

  const activeUnit =
    PRACTICE_UNITS.find((u) => u.unitNumber === selectedUnitNum) || PRACTICE_UNITS[0];

  const startRound = (roundNum: number) => {
    const qs = getRoundQuestions(cls, subject, roundNum);
    setQuestions(qs);
    setActiveRound(roundNum);
    setQIndex(0);
    setSelectedOpt(null);
    setChecked(false);
    setHearts(5);
    setRoundXp(0);
    setCorrectCount(0);
    setRoundFinished(false);
  };

  const currentQ = questions[qIndex];
  const isCorrect = currentQ ? selectedOpt === currentQ.correctIndex : false;

  const handleCheck = () => {
    if (selectedOpt === null || checked || !currentQ) return;
    setChecked(true);
    if (selectedOpt === currentQ.correctIndex) {
      setRoundXp((p) => p + 15);
      setCorrectCount((p) => p + 1);
    } else {
      setHearts((h) => Math.max(0, h - 1));
    }
  };

  const handleContinue = () => {
    if (qIndex + 1 >= questions.length || hearts === 0) {
      const passed = hearts > 0 && correctCount >= 3;
      if (passed && activeRound !== null) {
        const earnedStars = correctCount === 5 ? 3 : correctCount === 4 ? 2 : 1;
        const nextUnlock = Math.min(TOTAL_ROUNDS, activeRound + 1);
        saveProgress(activeRound, earnedStars, roundXp + 20);
        if (nextUnlock > unlockedRound) setJustUnlocked(nextUnlock);
      }
      setRoundFinished(true);
    } else {
      setQIndex((p) => p + 1);
      setSelectedOpt(null);
      setChecked(false);
    }
  };

  // ── ACTIVE ROUND QUIZ VIEW (HomeGuru Cosmic Blue & Orange Exercise Screen) ──
  if (activeRound !== null) {
    const progressPct = ((roundFinished ? questions.length : qIndex) / questions.length) * 100;
    const passed = hearts > 0 && correctCount >= 3;

    return (
      <div
        className="min-h-screen flex flex-col font-matter text-[#1a1a1a]"
        style={{
          background:
            "radial-gradient(circle at 12% 5%, rgba(213,226,255,.75), transparent 30%), radial-gradient(circle at 92% 20%, rgba(255,243,232,.9), transparent 28%), #FFFCF9",
        }}
      >
        <header className="w-full px-5 sm:px-8 py-5 flex items-center gap-4 border-b border-[#e8e6e2] bg-white/85 backdrop-blur-md">
          <button
            type="button"
            onClick={() => setActiveRound(null)}
            className="w-10 h-10 rounded-full border border-[#dedbd5] bg-white flex items-center justify-center text-[#1a1a1a] hover:border-[#5B47D6] hover:text-[#5B47D6] cursor-pointer shrink-0 transition-colors"
            aria-label="Back to path"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex-1 h-2 bg-[#eeeae5] rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-[#5B47D6] rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPct}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}
            />
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span className="text-xs font-semibold text-[#4A38BD] bg-[#EEEAFB] border border-[#ECE8F3] px-3 py-1.5 rounded-full">
              Round {activeRound}/100
            </span>
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#b42318] bg-[#fff1f0] border border-[#fecaca] px-3 py-1.5 rounded-full">
              <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
              {hearts}
            </span>
          </div>
        </header>

        <main className="flex-1 w-full max-w-[760px] mx-auto px-5 py-8 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            {roundFinished ? (
              <motion.div
                key="complete"
                initial={{ opacity: 0, scale: 0.92, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="bg-white border border-[#e8e6e2] rounded-2xl p-8 md:p-10 text-center shadow-[0_20px_50px_rgba(40,35,28,0.08)] flex flex-col items-center gap-5"
              >
                <motion.div
                  initial={{ rotate: -15, scale: 0.6 }}
                  animate={{ rotate: 0, scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 14, delay: 0.1 }}
                  className="w-16 h-16 rounded-2xl bg-[#EEEAFB] text-[#5B47D6] flex items-center justify-center"
                >
                  {passed ? <Trophy className="w-8 h-8" /> : <CircleCheck className="w-8 h-8" />}
                </motion.div>

                <h1 className="font-season-mix text-3xl md:text-4xl text-[#1a1a1a] m-0">
                  {passed ? `Round ${activeRound} Cleared!` : "Keep Practicing!"}
                </h1>
                <p className="text-[#66615d] text-sm md:text-base m-0 max-w-md">
                  {passed
                    ? `Awesome work! You got ${correctCount}/${questions.length} right and earned +${roundXp + 20} XP.`
                    : `You got ${correctCount}/${questions.length}. Score at least 3/5 to unlock the next level!`}
                </p>

                <div className="flex flex-wrap gap-3 justify-center pt-2">
                  {passed && activeRound < TOTAL_ROUNDS && (
                    <button
                      type="button"
                      onClick={() => startRound(activeRound + 1)}
                      className="px-7 py-3.5 rounded-full bg-gradient-to-r from-[#7362E0] to-[#5B47D6] hover:from-[#5B47D6] hover:to-[#4A38BD] text-white font-semibold text-sm cursor-pointer shadow-[0_4px_0_#4A38BD,0_10px_24px_rgba(91, 71, 214,0.4)] active:translate-y-0.5 transition-all"
                    >
                      Next Level (Round {activeRound + 1}) →
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveRound(null)}
                    className="px-6 py-3.5 rounded-full bg-white border border-[#dedbd5] text-[#1a1a1a] font-semibold text-sm hover:border-[#5B47D6] cursor-pointer transition-colors"
                  >
                    Back to Path
                  </button>
                </div>
              </motion.div>
            ) : (
              currentQ && (
                <motion.div
                  key={currentQ.id}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -24 }}
                  transition={{ duration: 0.22 }}
                  className="flex flex-col gap-6"
                >
                  <div className="flex flex-col gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[2.5px] text-[#7362E0]">
                      {currentQ.topic} · {currentQ.difficultyLabel}
                    </span>
                    <h1 className="font-season-mix text-2xl sm:text-3xl text-[#1a1a1a] leading-snug m-0">
                      {currentQ.prompt}
                    </h1>
                  </div>

                  <div className="flex flex-col gap-3">
                    {currentQ.options.map((opt, idx) => {
                      const isSel = selectedOpt === idx;
                      let borderColor = "#e3e0db";
                      let bg = "#ffffff";
                      if (checked) {
                        if (idx === currentQ.correctIndex) {
                          borderColor = "#10B981";
                          bg = "#ecfdf3";
                        } else if (isSel) {
                          borderColor = "#EF4444";
                          bg = "#fff1f0";
                        }
                      } else if (isSel) {
                        borderColor = "#5B47D6";
                        bg = "#EEEAFB";
                      }

                      return (
                        <motion.button
                          key={opt}
                          type="button"
                          disabled={checked}
                          whileTap={!checked ? { scale: 0.99 } : undefined}
                          onClick={() => setSelectedOpt(idx)}
                          style={{ borderColor, background: bg }}
                          className="w-full text-left px-5 py-4 rounded-xl border-2 transition-colors duration-150 flex items-center justify-between gap-4 cursor-pointer disabled:cursor-default shadow-[0_6px_18px_rgba(40,35,28,0.04)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B47D6]"
                        >
                          <div className="flex items-center gap-3.5">
                            <span className="w-7 h-7 rounded-lg border border-[#dedbd5] bg-[#FFFCF9] text-xs font-semibold text-[#66615d] flex items-center justify-center shrink-0">
                              {idx + 1}
                            </span>
                            <span className="text-[15px] font-medium text-[#1a1a1a]">{opt}</span>
                          </div>
                          {checked && idx === currentQ.correctIndex && (
                            <Check className="w-5 h-5 text-[#34D399] shrink-0" />
                          )}
                        </motion.button>
                      );
                    })}
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </main>

        {!roundFinished && (
          <footer className="border-t border-[#e8e6e2] bg-white/90 backdrop-blur-md transition-colors duration-200">
            <div className="max-w-[780px] mx-auto px-5 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-sm">
                {checked ? (
                  <div>
                    <p
                      className="font-semibold m-0"
                      style={{ color: isCorrect ? "#087443" : "#b42318" }}
                    >
                      {isCorrect ? "Nice! +15 XP" : "Not quite right"}
                    </p>
                    <p className="text-[#66615d] text-xs mt-1 m-0">{currentQ?.explanation}</p>
                  </div>
                ) : (
                  <span className="text-[#66615d]">Choose an answer to continue</span>
                )}
              </div>

              {!checked ? (
                <button
                  type="button"
                  disabled={selectedOpt === null}
                  onClick={handleCheck}
                  className="w-full sm:w-auto px-8 py-3 rounded-full font-semibold text-sm text-white bg-[#5B47D6] hover:bg-[#4A38BD] shadow-[0_3px_0_#4A38BD] active:translate-y-0.5 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B47D6]"
                >
                  Check
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleContinue}
                  className="w-full sm:w-auto px-8 py-3 rounded-full font-semibold text-sm text-white transition-all cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B47D6]"
                  style={{ background: isCorrect ? "#10B981" : "#EF4444" }}
                >
                  Continue
                </button>
              )}
            </div>
          </footer>
        )}
      </div>
    );
  }

  // ── FULL-SCREEN COSMIC 100-ROUND LEARNING PATH VIEW ──
  return (
    <div className="min-h-screen w-full bg-[#FFFCF9] font-matter text-[#1a1a1a] flex flex-col" style={{ backgroundImage: "radial-gradient(circle at 92% 5%, rgba(213,226,255,.72), transparent 28%), radial-gradient(circle at 8% 82%, rgba(255,243,232,.88), transparent 25%)" }}>
      {/* Full-Width Sticky Top Header */}
      <div className="sticky top-0 z-30 w-full bg-white/90 backdrop-blur-xl border-b border-[#e8e6e2]">
        <div className="w-full px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="w-9 h-9 rounded-full border border-[#dedbd5] bg-white flex items-center justify-center text-[#1a1a1a] hover:border-[#5B47D6] hover:text-[#5B47D6] transition-colors"
              aria-label="Back to Home"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="text-[10px] font-semibold uppercase tracking-[2px] text-[#5B47D6]">
                HomeGuru Practice Path
              </div>
              <div className="font-season-mix text-lg text-[#1a1a1a] leading-tight">
                {subject} · {cls}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#EEEAFB] border border-[#ECE8F3] text-[#4A38BD] px-3 py-1.5 rounded-full">
              <Flame className="w-3.5 h-3.5 text-[#4A38BD]" />
              {streak} Day Streak
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#f1f5ff] border border-[#d5e2ff] text-[#35436d] px-3 py-1.5 rounded-full">
              <Star className="w-3.5 h-3.5 text-[#5B47D6] fill-[#5B47D6]" />
              {totalXp} XP
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white border border-[#dedbd5] text-[#3c3833] px-3 py-1.5 rounded-full">
              <Crown className="w-3.5 h-3.5 text-[#5B47D6]" />
              {unlockedRound}/{TOTAL_ROUNDS}
            </span>
          </div>
        </div>

        {/* Full-Width Board / Class / Subject & Unit Selector Bar */}
        <div className="w-full px-4 sm:px-8 pb-3 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-end gap-2">
            <label className="flex flex-col gap-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#706b65]">Board
            <select
              value={board}
              onChange={(e) => setBoard(e.target.value)}
              className="text-xs font-medium bg-white border border-[#dedbd5] rounded-full px-3.5 py-1.5 text-[#3c3833] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5B47D6]"
            >
              {Object.keys(PRACTICE_CATALOG).map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select></label>

            <label className="flex flex-col gap-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#706b65]">Level
            <select
              value={cls}
              onChange={(e) => {
                const nextCls = e.target.value;
                setCls(nextCls);
                setSubject(PRACTICE_CATALOG[board][nextCls][0]);
              }}
              className="text-xs font-medium bg-white border border-[#dedbd5] rounded-full px-3.5 py-1.5 text-[#3c3833] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5B47D6]"
            >
              {classesForBoard.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select></label>

            <label className="flex flex-col gap-1 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#706b65]">Subject
            <select
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="text-xs font-semibold bg-[#EEEAFB] border border-[#ECE8F3] rounded-full px-3.5 py-1.5 text-[#4A38BD] cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#5B47D6]"
            >
              {Array.from(new Set([subject, ...subjectsForClass])).map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select></label>
          </div>

          {/* Unit 1-10 Quick Switcher Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto max-w-full py-0.5">
            {PRACTICE_UNITS.map((u) => {
              const isSelected = u.unitNumber === activeUnit.unitNumber;
              const isUnitUnlocked = unlockedRound >= u.startRound;
              return (
                <button
                  key={u.unitNumber}
                  type="button"
                  onClick={() => setSelectedUnitNum(u.unitNumber)}
                  className="px-3 py-1 rounded-full text-[11px] font-semibold transition-all cursor-pointer shrink-0 border focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B47D6]"
                  style={{
                    background: isSelected
                      ? "linear-gradient(90deg, #7362E0, #5B47D6)"
                      : isUnitUnlocked
                      ? "#ffffff"
                      : "#f5f4f1",
                    borderColor: isSelected
                      ? "rgba(255, 247, 237, 0.5)"
                      : isUnitUnlocked
                      ? "#dedbd5"
                      : "#e8e6e2",
                    color: isSelected ? "#fff" : isUnitUnlocked ? "#3c3833" : "#8a847c",
                  }}
                >
                  U{u.unitNumber}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <main className="flex-1 w-full py-8 sm:py-12">
        <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 sm:px-8 lg:grid-cols-[1fr_330px] lg:items-end">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#4A38BD]">Your learning studio</p>
            <h1 className="max-w-2xl font-season-mix text-4xl leading-[.98] text-[#1a1a1a] sm:text-5xl">Practice with a clear next step.</h1>
            <p className="mt-4 max-w-xl text-[15px] leading-6 text-[#66615d]">Short, focused rounds for {subject}. Build confidence one concept at a time, then return whenever you are ready.</p>
          </div>
          <aside className="border border-[#e8e6e2] bg-white p-5 shadow-[0_14px_35px_rgba(40,35,28,0.06)]">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#4A38BD]">Recommended next</p>
            <p className="mt-2 font-season-mix text-2xl text-[#1a1a1a]">Round {unlockedRound}</p>
            <p className="mt-1 text-sm text-[#66615d]">Five questions · continue your {subject} path</p>
            <button type="button" onClick={() => startRound(unlockedRound)} className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#5B47D6] px-5 py-3 text-sm font-semibold text-white shadow-[0_3px_0_#4A38BD] transition hover:bg-[#4A38BD] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B47D6]">Continue Round {unlockedRound}</button>
          </aside>
        </section>
        <div className="mt-8">
        <CosmicPracticePath
          unit={activeUnit}
          unlockedRound={unlockedRound}
          starsMap={starsMap}
          justUnlocked={justUnlocked}
          onSelectRound={startRound}
        />
        </div>
      </main>
    </div>
  );
}

export default function PracticePage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FFFCF9]" />}>
      <PracticeContent />
    </Suspense>
  );
}
