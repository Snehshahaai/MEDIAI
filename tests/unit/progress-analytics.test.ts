import { describe, expect, it } from "vitest";
import {
  formatStudyDuration,
  estimateDaysToFinish,
  computeConsecutiveStreak,
} from "@/services/progress-analytics-service";

describe("progress-analytics-service helpers", () => {
  it("formats study durations clearly in minutes and hours", () => {
    expect(formatStudyDuration(0)).toBe("0m");
    expect(formatStudyDuration(45)).toBe("45m");
    expect(formatStudyDuration(60)).toBe("1h");
    expect(formatStudyDuration(135)).toBe("2h 15m");
  });

  it("estimates realistic days remaining using daily target", () => {
    expect(estimateDaysToFinish(0, 90)).toBe(0);
    expect(estimateDaysToFinish(180, 90)).toBe(2);
    expect(estimateDaysToFinish(190, 90)).toBe(3);
    // Clamps unreasonably tiny targets to at least 15m/day
    expect(estimateDaysToFinish(30, 0)).toBe(2);
  });

  it("computes consecutive streaks including yesterday-active grace", () => {
    const today = new Date("2026-12-25T10:00:00.000Z");
    const active = new Set(["2026-12-25", "2026-12-24", "2026-12-23", "2026-12-21"]);
    expect(computeConsecutiveStreak(active, today)).toBe(3);

    const yesterdayOnly = new Set(["2026-12-24", "2026-12-23"]);
    expect(computeConsecutiveStreak(yesterdayOnly, today)).toBe(2);

    const broken = new Set(["2026-12-20"]);
    expect(computeConsecutiveStreak(broken, today)).toBe(0);
  });
});
