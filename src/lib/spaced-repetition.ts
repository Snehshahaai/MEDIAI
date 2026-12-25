export type ReviewRating = "AGAIN" | "HARD" | "GOOD" | "EASY";

export interface Sm2State {
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
}

export interface Sm2Result extends Sm2State {
  nextDueAt: Date;
}

const MIN_EASE = 1.3;
const MAX_EASE = 3.0;
const MAX_INTERVAL_DAYS = 365;

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/**
 * Configurable SM-2 inspired spaced repetition scheduler for active-recall revision.
 * Bounds easeFactor to [1.3, 3.0] and intervalDays to [1, 365] to prevent runaway scheduling.
 */
export function computeNextRevision(
  current: Sm2State,
  rating: ReviewRating,
  now = new Date()
): Sm2Result {
  let intervalDays = Math.round(clamp(current.intervalDays, 1, MAX_INTERVAL_DAYS));
  let easeFactor = clamp(current.easeFactor, MIN_EASE, MAX_EASE);
  let repetitions = Math.max(0, Math.floor(Number.isFinite(current.repetitions) ? current.repetitions : 0));

  if (rating === "AGAIN") {
    repetitions = 0;
    intervalDays = 1;
    easeFactor = clamp(Number((easeFactor - 0.2).toFixed(2)), MIN_EASE, MAX_EASE);
  } else if (rating === "HARD") {
    repetitions = Math.max(1, repetitions + 1);
    intervalDays = repetitions === 1 ? 1 : Math.max(2, Math.round(intervalDays * 1.2));
    easeFactor = clamp(Number((easeFactor - 0.15).toFixed(2)), MIN_EASE, MAX_EASE);
  } else if (rating === "GOOD") {
    repetitions += 1;
    if (repetitions === 1) intervalDays = 1;
    else if (repetitions === 2) intervalDays = 6;
    else intervalDays = Math.max(1, Math.round(intervalDays * easeFactor));
  } else {
    // EASY
    repetitions += 1;
    if (repetitions === 1) intervalDays = 4;
    else if (repetitions === 2) intervalDays = 10;
    else intervalDays = Math.max(2, Math.round(intervalDays * easeFactor * 1.3));
    easeFactor = clamp(Number((easeFactor + 0.15).toFixed(2)), MIN_EASE, MAX_EASE);
  }

  intervalDays = clamp(intervalDays, 1, MAX_INTERVAL_DAYS);
  const nextDueAt = new Date(now.getTime() + intervalDays * 86_400_000);
  return { intervalDays, easeFactor, repetitions, nextDueAt };
}
