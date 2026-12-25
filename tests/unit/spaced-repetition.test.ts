import { describe, it, expect } from "vitest";
import { computeNextRevision } from "@/lib/spaced-repetition";

const FIXED_NOW = new Date("2026-01-01T00:00:00.000Z");

describe("SM-2 spaced repetition scheduler", () => {
  it("resets repetitions, drops interval to 1 day, and computes exact nextDueAt on AGAIN", () => {
    const res = computeNextRevision(
      { intervalDays: 14, easeFactor: 2.5, repetitions: 4 },
      "AGAIN",
      FIXED_NOW
    );
    expect(res.repetitions).toBe(0);
    expect(res.intervalDays).toBe(1);
    expect(res.easeFactor).toBeCloseTo(2.3, 2);
    expect(res.nextDueAt.toISOString()).toBe("2026-01-02T00:00:00.000Z");
  });

  it("handles HARD on initial and repeated reviews while lowering ease factor", () => {
    const first = computeNextRevision(
      { intervalDays: 1, easeFactor: 2.5, repetitions: 0 },
      "HARD",
      FIXED_NOW
    );
    expect(first.repetitions).toBe(1);
    expect(first.intervalDays).toBe(1);
    expect(first.easeFactor).toBeCloseTo(2.35, 2);

    const repeat = computeNextRevision(
      { intervalDays: 10, easeFactor: 2.35, repetitions: 2 },
      "HARD",
      FIXED_NOW
    );
    expect(repeat.repetitions).toBe(3);
    expect(repeat.intervalDays).toBe(12);
    expect(repeat.easeFactor).toBeCloseTo(2.2, 2);
  });

  it("progresses interval smoothly on GOOD ratings", () => {
    const first = computeNextRevision(
      { intervalDays: 1, easeFactor: 2.5, repetitions: 0 },
      "GOOD",
      FIXED_NOW
    );
    expect(first.intervalDays).toBe(1);
    const second = computeNextRevision(first, "GOOD", FIXED_NOW);
    expect(second.intervalDays).toBe(6);
    expect(second.nextDueAt.toISOString()).toBe("2026-01-07T00:00:00.000Z");
    const third = computeNextRevision(second, "GOOD", FIXED_NOW);
    expect(third.intervalDays).toBe(15);
  });

  it("progresses interval on EASY ratings (4d -> 10d -> scaled)", () => {
    const first = computeNextRevision(
      { intervalDays: 1, easeFactor: 2.5, repetitions: 0 },
      "EASY",
      FIXED_NOW
    );
    expect(first.intervalDays).toBe(4);
    expect(first.easeFactor).toBeCloseTo(2.65, 2);

    const second = computeNextRevision(first, "EASY", FIXED_NOW);
    expect(second.intervalDays).toBe(10);
    expect(second.easeFactor).toBeCloseTo(2.8, 2);

    const third = computeNextRevision(second, "EASY", FIXED_NOW);
    expect(third.intervalDays).toBe(36);
    expect(third.easeFactor).toBeCloseTo(2.95, 2);
  });

  it("clamps easeFactor to [1.3, 3.0] and caps intervalDays at 365", () => {
    const floored = computeNextRevision(
      { intervalDays: 5, easeFactor: 1.35, repetitions: 2 },
      "AGAIN",
      FIXED_NOW
    );
    expect(floored.easeFactor).toBe(1.3);

    const capped = computeNextRevision(
      { intervalDays: 200, easeFactor: 2.95, repetitions: 8 },
      "EASY",
      FIXED_NOW
    );
    expect(capped.easeFactor).toBe(3.0);
    expect(capped.intervalDays).toBe(365);
  });

  it("sanitizes corrupted non-finite or negative input state", () => {
    const res = computeNextRevision(
      { intervalDays: Number.NaN, easeFactor: -1, repetitions: -5 },
      "GOOD",
      FIXED_NOW
    );
    expect(res.repetitions).toBe(1);
    expect(res.intervalDays).toBe(1);
    expect(res.easeFactor).toBe(1.3);
  });
});
