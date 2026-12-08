"use client";

import { useState } from "react";
import { X, Flame, Clock, CheckCircle2, Trophy, BarChart3 } from "lucide-react";
import type { FocusStats } from "./FocusModals";

interface FocusInsightsModalProps {
  stats: FocusStats;
  dailyHistory: Record<string, number>;
  dailyGoalMinutes: number;
  onResetStats: () => void;
  onClose: () => void;
}

const LEADERBOARD_PEERS = [
  { name: "Aarav S.", tag: "JEE Prep • Delhi", minutes: 420, streak: 14 },
  { name: "Ananya M.", tag: "Class 12 CBSE • Bangalore", minutes: 365, streak: 11 },
  { name: "Rohan K.", tag: "NEET • Jaipur", minutes: 290, streak: 8 },
  { name: "Meera N.", tag: "Python & Coding • Kochi", minutes: 215, streak: 6 },
  { name: "Kabir V.", tag: "Class 10 ICSE • Mumbai", minutes: 145, streak: 4 },
];

export default function FocusInsightsModal({
  stats,
  dailyHistory,
  dailyGoalMinutes,
  onResetStats,
  onClose,
}: FocusInsightsModalProps) {
  const [tab, setTab] = useState<"graph" | "leaderboard">("graph");
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  // Build last 7 days dataset
  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    const label = d.toLocaleDateString("en-US", { weekday: "short" });
    const mins = dailyHistory[key] ?? (i === 6 ? stats.totalMinutes : 0);
    return { key, label, mins };
  });

  const maxVal = Math.max(dailyGoalMinutes, ...days.map((d) => d.mins), 60);

  // Merge user into live leaderboard
  const leaderboard = [
    ...LEADERBOARD_PEERS.map((p) => ({ ...p, isYou: false })),
    {
      name: "You (Current Session)",
      tag: "HomeGuru Focus Studio",
      minutes: stats.totalMinutes,
      streak: stats.streakDays,
      isYou: true,
    },
  ].sort((a, b) => b.minutes - a.minutes);

  const yourRank = leaderboard.findIndex((p) => p.isYou) + 1;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-3xl p-6 bg-white text-[#1F1B2E] shadow-2xl border border-[#ECE8F3] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#5B47D6]" />
            <h2
              className="text-xl m-0 font-normal"
              style={{ fontFamily: "'Season Mix', Georgia, serif" }}
            >
              Focus Insights &amp; Leaderboard
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="p-2 rounded-full bg-[#F4F4F5] border-0 cursor-pointer text-[#6B6880]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Summary KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-5">
          {[
            {
              icon: <Clock className="w-4 h-4 text-[#5B47D6]" />,
              value: `${stats.totalMinutes}m`,
              label: "Focus Time",
            },
            {
              icon: <Flame className="w-4 h-4 text-[#5B47D6]" />,
              value: `${stats.sessionsCompleted}`,
              label: "Sessions",
            },
            {
              icon: <CheckCircle2 className="w-4 h-4 text-[#059669]" />,
              value: `${stats.tasksCompleted}`,
              label: "Tasks Done",
            },
            {
              icon: <Trophy className="w-4 h-4 text-[#F59E0B]" />,
              value: `#${yourRank}`,
              label: "Your Rank",
            },
          ].map((c) => (
            <div
              key={c.label}
              className="p-3 rounded-2xl bg-[#FFFCF9] border border-[#ECE8F3]"
            >
              <div className="mb-1.5">{c.icon}</div>
              <p
                className="text-xl m-0 text-[#1F1B2E]"
                style={{ fontFamily: "'Season Mix', Georgia, serif" }}
              >
                {c.value}
              </p>
              <p className="text-[11px] text-[#6B6880] m-0">{c.label}</p>
            </div>
          ))}
        </div>

        {/* Tabs */}
        <div className="inline-flex p-1 rounded-full bg-[#F4F4F5] mb-5 gap-1">
          <button
            type="button"
            onClick={() => setTab("graph")}
            className="px-4 py-1.5 rounded-full text-xs font-semibold border-0 cursor-pointer"
            style={{
              background: tab === "graph" ? "#1F1B2E" : "transparent",
              color: tab === "graph" ? "#fff" : "#6B6880",
            }}
          >
            7-Day Focus Graph
          </button>
          <button
            type="button"
            onClick={() => setTab("leaderboard")}
            className="px-4 py-1.5 rounded-full text-xs font-semibold border-0 cursor-pointer"
            style={{
              background: tab === "leaderboard" ? "#1F1B2E" : "transparent",
              color: tab === "leaderboard" ? "#fff" : "#6B6880",
            }}
          >
            Study Leaderboard
          </button>
        </div>

        {tab === "graph" ? (
          <div className="bg-[#FFFCF9] border border-[#ECE8F3] rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-[#6B6880] m-0">
                Minutes Focused (Last 7 Days)
              </p>
              <span className="text-[11px] text-[#5B47D6] font-medium">
                Daily Goal: {dailyGoalMinutes}m
              </span>
            </div>

            <div className="relative h-48 flex items-end justify-between gap-2 pt-6 pb-2 px-2">
              {/* Dashed Goal Line */}
              <div
                className="absolute left-2 right-2 border-t border-dashed border-[#5B47D6]/50 pointer-events-none"
                style={{
                  bottom: `${Math.min(92, (dailyGoalMinutes / maxVal) * 100 * 0.78 + 14)}%`,
                }}
              />

              {days.map((day, idx) => {
                const heightPct = Math.max(4, Math.round((day.mins / maxVal) * 100));
                const isToday = idx === 6;
                return (
                  <div
                    key={day.key}
                    className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end relative"
                    onMouseEnter={() => setHoverIdx(idx)}
                    onMouseLeave={() => setHoverIdx(null)}
                  >
                    {hoverIdx === idx && (
                      <div className="absolute -top-1 bg-[#1F1B2E] text-white text-[10px] px-2 py-0.5 rounded-md whitespace-nowrap z-10">
                        {day.mins} min
                      </div>
                    )}
                    <div className="w-full max-w-[36px] h-[78%] flex items-end justify-center">
                      <div
                        className="w-full rounded-t-lg transition-all duration-300"
                        style={{
                          height: `${heightPct}%`,
                          background: isToday
                            ? "linear-gradient(180deg, #5B47D6 0%, #7362E0 100%)"
                            : day.mins > 0
                            ? "#D9D3F8"
                            : "#E2E8F0",
                        }}
                      />
                    </div>
                    <span
                      className={`text-[11px] ${
                        isToday ? "font-bold text-[#5B47D6]" : "text-[#6B6880]"
                      }`}
                    >
                      {day.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {leaderboard.map((entry, idx) => (
              <div
                key={entry.name}
                className="flex items-center justify-between px-4 py-3 rounded-2xl"
                style={{
                  background: entry.isYou ? "#EEEAFB" : "#FFFCF9",
                  border: entry.isYou
                    ? "1.5px solid #5B47D6"
                    : "1px solid #ECE8F3",
                }}
              >
                <div className="flex items-center gap-3">
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{
                      background:
                        idx === 0
                          ? "#FEF3C7"
                          : idx === 1
                          ? "#F1F5F9"
                          : idx === 2
                          ? "#EEEAFB"
                          : "#F4F4F5",
                      color:
                        idx === 0
                          ? "#B45309"
                          : idx === 1
                          ? "#475569"
                          : idx === 2
                          ? "#4A38BD"
                          : "#6B6880",
                    }}
                  >
                    #{idx + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#1F1B2E] m-0">
                      {entry.name}
                    </p>
                    <p className="text-[11.5px] text-[#6B6880] m-0">{entry.tag}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-[#1F1B2E] m-0">
                    {Math.floor(entry.minutes / 60)}h {entry.minutes % 60}m
                  </p>
                  <p className="text-[11px] text-[#5B47D6] m-0">
                    🔥 {entry.streak}d streak
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="flex justify-between items-center pt-4 mt-4 border-t border-[#F1F5F9]">
          <p className="text-xs text-[#94A3B8] m-0">
            Progress updates automatically after each completed focus session.
          </p>
          <button
            type="button"
            onClick={onResetStats}
            className="text-xs text-[#EF4444] bg-transparent border-0 cursor-pointer font-medium"
          >
            Reset My Stats
          </button>
        </div>
      </div>
    </div>
  );
}
