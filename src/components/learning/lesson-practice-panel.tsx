"use client";

import * as React from "react";
import { CheckCircle2, XCircle, Eye, RotateCcw } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface QuizOption {
  id: string;
  label: string;
  text: string;
  isCorrect: boolean;
  explanation: string | null;
}

interface LessonQuestion {
  id: string;
  type: string;
  difficulty: string;
  stem: string;
  explanation: string;
  modelAnswerOutline: string | null;
  provenanceLabel: string;
  options: QuizOption[];
}

export function LessonPracticePanel({ questions }: { questions: LessonQuestion[] }) {
  const [selected, setSelected] = React.useState<Record<string, string>>({});
  const [revealedSaq, setRevealedSaq] = React.useState<Record<string, boolean>>({});

  const mcqs = questions.filter((q) => q.type === "MCQ");
  const saqs = questions.filter((q) => q.type === "SAQ" || q.type === "LAQ");

  if (questions.length === 0) return null;

  const answeredCount = mcqs.filter((q) => selected[q.id]).length;
  const correctCount = mcqs.filter((q) => {
    const chosenId = selected[q.id];
    return q.options.find((o) => o.id === chosenId)?.isCorrect;
  }).length;

  return (
    <div className="space-y-4">
      {mcqs.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="text-lg">Self-Assessment MCQs</CardTitle>
                <p className="mt-0.5 text-[11px] text-[var(--color-ink-muted)]">
                  Provenance: <strong>MedLearn Original Practice</strong> (not disguised university PYQs)
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant={answeredCount === mcqs.length ? "success" : "secondary"}>
                  Score: {correctCount} / {mcqs.length}
                </Badge>
                {answeredCount > 0 && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSelected({})}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset
                  </Button>
                )}
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            {mcqs.map((q, idx) => {
              const chosenId = selected[q.id];
              const isAnswered = Boolean(chosenId);

              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-4 space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-[var(--color-navy-900)] dark:text-white leading-snug">
                      {idx + 1}. {q.stem}
                    </p>
                    <Badge variant="outline" className="shrink-0">
                      {q.difficulty}
                    </Badge>
                  </div>

                  <div className="grid gap-2">
                    {q.options.map((opt) => {
                      const isPicked = chosenId === opt.id;
                      const showRight = isAnswered && opt.isCorrect;
                      const showWrong = isAnswered && isPicked && !opt.isCorrect;

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            if (!isAnswered) {
                              setSelected((prev) => ({ ...prev, [q.id]: opt.id }));
                            }
                          }}
                          className={cn(
                            "flex items-start gap-2.5 rounded-lg border px-3 py-2.5 text-left text-xs transition-all cursor-pointer",
                            !isAnswered &&
                              "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-teal-600)]",
                            showRight &&
                              "border-emerald-400 bg-[var(--color-success-soft)] text-[var(--color-ink)]",
                            showWrong &&
                              "border-red-300 bg-[var(--color-danger-soft)] text-[var(--color-ink)]",
                            isAnswered && !showRight && !showWrong && "border-[var(--color-border)] bg-[var(--color-surface)] opacity-70"
                          )}
                        >
                          <span className="font-mono font-bold shrink-0">{opt.label}.</span>
                          <span className="flex-1">{opt.text}</span>
                          {showRight && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-success)]" />
                          )}
                          {showWrong && (
                            <XCircle className="h-4 w-4 shrink-0 text-[var(--color-danger)]" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="rounded-lg border border-[var(--color-micro-border)] bg-[var(--color-teal-50)] p-3 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                      <strong className="text-[var(--color-navy-900)] dark:text-white">
                        Explanation:
                      </strong>{" "}
                      {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}
          </CardContent>
        </Card>
      )}

      {saqs.map((saq) => {
        const open = Boolean(revealedSaq[saq.id]);
        return (
          <Card key={saq.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">University-Style {saq.type}</CardTitle>
                <Badge variant="outline">{saq.provenanceLabel}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm font-medium text-[var(--color-ink)]">{saq.stem}</p>
              <Button
                variant="secondary"
                size="sm"
                onClick={() =>
                  setRevealedSaq((prev) => ({ ...prev, [saq.id]: !prev[saq.id] }))
                }
              >
                <Eye className="h-3.5 w-3.5" />
                {open ? "Hide Model Answer Outline" : "Reveal Model Answer Outline"}
              </Button>
              {open && saq.modelAnswerOutline && (
                <div className="whitespace-pre-wrap rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] p-3.5 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                  {saq.modelAnswerOutline}
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
