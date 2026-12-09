import type { CardProgress, ReviewOutcome } from "@/data/flashcards/types";

const MIN_EASE = 1.3;
const MAX_EASE = 2.8;

function addDays(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + Math.max(1, Math.round(days)));
  return d.toISOString();
}

/**
 * Simplified SM-2 scheduling.
 * "didnt"  → interval resets to 1 day, ease drops by 0.2 (floor 1.3)
 * "almost" → interval = max(1, interval * ease * 0.9), ease unchanged
 * "knew"   → interval = interval * ease (min 1 on first success), ease +0.1 (cap 2.8)
 */
export function calculateNextReview(
  outcome: ReviewOutcome,
  current: CardProgress
): Partial<CardProgress> {
  let { interval, easeFactor, repetitions, status } = current;
  easeFactor = Math.min(MAX_EASE, Math.max(MIN_EASE, easeFactor));

  if (outcome === "didnt") {
    interval = 1;
    easeFactor = Math.max(MIN_EASE, easeFactor - 0.2);
    repetitions = 0;
    status = "learning";
  } else if (outcome === "almost") {
    interval = Math.max(1, Math.round(interval * easeFactor * 0.9));
    repetitions = Math.max(0, repetitions);
    status = "learning";
  } else {
    interval = repetitions === 0 ? 1 : Math.max(1, Math.round(interval * easeFactor));
    repetitions += 1;
    easeFactor = Math.min(MAX_EASE, easeFactor + 0.1);
    status = repetitions >= 2 ? "mastered" : "learning";
  }

  return {
    interval,
    easeFactor,
    repetitions,
    status,
    lastReviewed: new Date().toISOString(),
    nextReview: addDays(interval),
  };
}

export function isDue(progress: CardProgress | undefined): boolean {
  if (!progress) return true;
  const now = new Date();
  const next = new Date(progress.nextReview);
  return next.getTime() <= now.getTime();
}

export function daysUntilDue(progress: CardProgress): number {
  const diff = new Date(progress.nextReview).getTime() - Date.now();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}
