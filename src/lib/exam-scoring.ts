export interface ScoreableQuestion {
  id: string;
  subjectSlug: "pathology" | "pharmacology" | "microbiology";
  subjectName: string;
  correctOptionId: string | null;
}

export interface ExamScoreReport {
  total: number;
  answered: number;
  correct: number;
  incorrect: number;
  unanswered: number;
  accuracyPct: number;
  bySubject: {
    subject: "pathology" | "pharmacology" | "microbiology";
    name: string;
    total: number;
    correct: number;
    accuracyPct: number;
  }[];
}

export function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function scoreMockExam(
  questions: ScoreableQuestion[],
  selectedByQuestionId: Record<string, string>
): ExamScoreReport {
  let answered = 0;
  let correct = 0;
  let incorrect = 0;

  const subjectMap = new Map<
    "pathology" | "pharmacology" | "microbiology",
    { name: string; total: number; correct: number }
  >();

  for (const q of questions) {
    const entry = subjectMap.get(q.subjectSlug) ?? {
      name: q.subjectName,
      total: 0,
      correct: 0,
    };
    entry.total += 1;

    const chosen = selectedByQuestionId[q.id];
    if (chosen) {
      answered += 1;
      if (q.correctOptionId && chosen === q.correctOptionId) {
        correct += 1;
        entry.correct += 1;
      } else {
        incorrect += 1;
      }
    }

    subjectMap.set(q.subjectSlug, entry);
  }

  const total = questions.length;
  const unanswered = Math.max(0, total - answered);
  const accuracyPct = total > 0 ? Math.round((correct / total) * 100) : 0;

  const bySubject = Array.from(subjectMap.entries()).map(([subject, stat]) => ({
    subject,
    name: stat.name,
    total: stat.total,
    correct: stat.correct,
    accuracyPct: stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0,
  }));

  return {
    total,
    answered,
    correct,
    incorrect,
    unanswered,
    accuracyPct,
    bySubject,
  };
}
