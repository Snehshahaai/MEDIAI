import { describe, it, expect } from "vitest";
import { formatTimer, scoreMockExam } from "@/lib/exam-scoring";

describe("examination scoring helpers", () => {
  it("formats countdown timers cleanly as MM:SS", () => {
    expect(formatTimer(0)).toBe("00:00");
    expect(formatTimer(65)).toBe("01:05");
    expect(formatTimer(1200)).toBe("20:00");
  });

  it("computes overall and subject-wise mock exam accuracy", () => {
    const questions = [
      { id: "q1", subjectSlug: "pathology" as const, subjectName: "Pathology", correctOptionId: "o1" },
      { id: "q2", subjectSlug: "pathology" as const, subjectName: "Pathology", correctOptionId: "o2" },
      { id: "q3", subjectSlug: "pharmacology" as const, subjectName: "Pharmacology", correctOptionId: "o3" },
      { id: "q4", subjectSlug: "microbiology" as const, subjectName: "Microbiology", correctOptionId: "o4" },
    ];
    const report = scoreMockExam(questions, {
      q1: "o1", // right
      q2: "wrong", // wrong
      q3: "o3", // right
      // q4 unanswered
    });
    expect(report.total).toBe(4);
    expect(report.answered).toBe(3);
    expect(report.correct).toBe(2);
    expect(report.incorrect).toBe(1);
    expect(report.unanswered).toBe(1);
    expect(report.accuracyPct).toBe(50);
    expect(report.bySubject.find((s) => s.subject === "pharmacology")?.accuracyPct).toBe(100);
    expect(report.bySubject.find((s) => s.subject === "pathology")?.accuracyPct).toBe(50);
  });
});
