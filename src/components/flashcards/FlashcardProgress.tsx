"use client";

import React from "react";
import type { DeckProgressSummary } from "@/data/flashcards/types";

interface FlashcardProgressProps {
  progress: DeckProgressSummary;
  size?: number;
  thickness?: number;
  showLabel?: boolean;
}

export default function FlashcardProgress({
  progress,
  size = 40,
  thickness = 4,
  showLabel = true,
}: FlashcardProgressProps) {
  const pct =
    progress.total === 0 ? 0 : Math.round(((progress.mastered + progress.learning) / progress.total) * 100);
  const masteredPct = progress.total === 0 ? 0 : (progress.mastered / progress.total) * 100;

  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;

  if (size === 0) {
    // bar-only mode when size not wanted
    return null;
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`${pct}% studied`}
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#e4e1dd"
          strokeWidth={thickness}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="#d9911e"
          strokeWidth={thickness}
          strokeDasharray={`${(circumference * pct) / 100} ${circumference}`}
          strokeDashoffset={0}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <text
          x="50%"
          y="50%"
          dominantBaseline="central"
          textAnchor="middle"
          fontSize={size / 4}
          fill="#231c26"
          fontFamily='"Matter", sans-serif'
          fontWeight="600"
        >
          {pct}%
        </text>
      </svg>
      {showLabel && (
        <div style={{ fontSize: "0.75rem", color: "#8c8591", lineHeight: 1.5 }}>
          <div style={{ color: "#5d5562" }}>
            <span style={{ color: "#d9911e", fontWeight: 600 }}>{progress.mastered}</span> mastered
            <span style={{ color: "#e4e1dd", margin: "0 4px" }}>·</span>
            <span style={{ fontWeight: 600 }}>{progress.learning}</span> learning
          </div>
          <div>
            <span style={{ fontWeight: 600 }}>{progress.unseen}</span> unseen of {progress.total}
            <span style={{ color: "#e4e1dd", margin: "0 4px" }}>·</span>
            {Math.round(masteredPct)}% mastered
          </div>
        </div>
      )}
    </div>
  );
}

export function ProgressBar({ progress }: { progress: DeckProgressSummary }): React.ReactElement {
  const total = Math.max(1, progress.total);
  const masteredW = (progress.mastered / total) * 100;
  const learningW = (progress.learning / total) * 100;
  return (
    <div
      style={{
        height: 6,
        borderRadius: 999,
        background: "#f4f3f1",
        overflow: "hidden",
        display: "flex",
      }}
      role="progressbar"
      aria-valuenow={Math.round(masteredW + learningW)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div style={{ width: `${masteredW}%`, background: "#d9911e", transition: "width 0.4s" }} />
      <div style={{ width: `${learningW}%`, background: "#ffc565", transition: "width 0.4s" }} />
    </div>
  );
}
