"use client";

import * as React from "react";
import { CheckCircle2, XCircle, Eye, Save, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export interface WorkflowStep {
  stepNumber: number;
  title: string;
  prompt: string;
  options?: { label: string; isCorrect: boolean }[];
  modelAnswer: string;
}

export function CaseWorkflow({
  caseId,
  steps,
  expertExplanation,
}: {
  caseId: string;
  steps: WorkflowStep[];
  expertExplanation: string | null;
}) {
  const [selected, setSelected] = React.useState<Record<number, number>>({});
  const [notes, setNotes] = React.useState<Record<number, string>>({});
  const [revealed, setRevealed] = React.useState<Record<number, boolean>>({});
  const [submitted, setSubmitted] = React.useState(false);
  const [saveMsg, setSaveMsg] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);

  const mcqSteps = steps.filter((s) => s.options && s.options.length > 0);
  const correctMcqs = mcqSteps.filter((s) => {
    const idx = selected[s.stepNumber];
    return idx !== undefined && s.options?.[idx]?.isCorrect;
  }).length;

  const progressCount = steps.filter(
    (s) => revealed[s.stepNumber] || selected[s.stepNumber] !== undefined || (notes[s.stepNumber]?.trim().length ?? 0) > 2
  ).length;
  const pct = steps.length > 0 ? Math.round((progressCount / steps.length) * 100) : 0;

  async function handleSave() {
    setSaving(true);
    setSaveMsg(null);
    setSubmitted(true);
    const allRevealed: Record<number, boolean> = {};
    for (const s of steps) allRevealed[s.stepNumber] = true;
    setRevealed(allRevealed);

    const scorePct = mcqSteps.length > 0 ? Math.round((correctMcqs / mcqSteps.length) * 100) : 100;
    try {
      const res = await fetch("/api/cases/attempt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          caseId,
          responses: { selected, notes },
          score: scorePct,
        }),
      });
      if (res.status === 401) {
        setSaveMsg("Review complete! (Sign in with a free student account to save this attempt to your history.)");
      } else if (res.ok) {
        setSaveMsg(`Saved to your account history! Reasoning score: ${scorePct}%`);
      } else {
        setSaveMsg("All expert answers revealed.");
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2">
          <span className="font-semibold text-[var(--color-ink)]">
            8-Step Clinical Reasoning Progress
          </span>
          <div className="flex items-center gap-2">
            {mcqSteps.length > 0 && (
              <Badge variant="teal">
                Checkpoint Score: {correctMcqs} / {mcqSteps.length}
              </Badge>
            )}
            <span className="font-mono font-bold text-[var(--color-navy-900)] dark:text-white">
              {pct}%
            </span>
          </div>
        </div>
        <Progress value={pct} />
      </div>

      {steps.map((step) => {
        const chosen = selected[step.stepNumber];
        const isRevealed = Boolean(revealed[step.stepNumber]);

        return (
          <Card key={step.stepNumber}>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-navy-900)] font-mono text-xs font-bold text-white">
                  {step.stepNumber}
                </span>
                <CardTitle className="text-base">{step.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-[var(--color-ink-secondary)]">{step.prompt}</p>

              {step.options && step.options.length > 0 ? (
                <div className="grid gap-2">
                  {step.options.map((opt, idx) => {
                    const isPicked = chosen === idx;
                    const showRight = isRevealed && opt.isCorrect;
                    const showWrong = isRevealed && isPicked && !opt.isCorrect;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => {
                          setSelected((prev) => ({ ...prev, [step.stepNumber]: idx }));
                          setRevealed((prev) => ({ ...prev, [step.stepNumber]: true }));
                        }}
                        className={cn(
                          "flex items-start justify-between gap-2 rounded-lg border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer",
                          !isRevealed &&
                            (isPicked
                              ? "border-[var(--color-navy-900)] bg-[var(--color-navy-50)]"
                              : "border-[var(--color-border)] bg-[var(--color-canvas)] hover:border-[var(--color-teal-600)]"),
                          showRight && "border-emerald-400 bg-[var(--color-success-soft)]",
                          showWrong && "border-red-300 bg-[var(--color-danger-soft)]"
                        )}
                      >
                        <span>{opt.label}</span>
                        {showRight && <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-success)]" />}
                        {showWrong && <XCircle className="h-4 w-4 shrink-0 text-[var(--color-danger)]" />}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <textarea
                  rows={2}
                  value={notes[step.stepNumber] ?? ""}
                  onChange={(e) =>
                    setNotes((prev) => ({ ...prev, [step.stepNumber]: e.target.value }))
                  }
                  placeholder="Write your brief clinical reasoning here before checking the model answer…"
                  className="w-full rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-3 py-2 text-xs text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-teal-600)] focus:outline-none"
                />
              )}

              <Button
                variant="ghost"
                size="sm"
                onClick={() =>
                  setRevealed((prev) => ({ ...prev, [step.stepNumber]: !prev[step.stepNumber] }))
                }
              >
                <Eye className="h-3.5 w-3.5" />
                {isRevealed ? "Hide Reasoning" : "Reveal Model Reasoning"}
              </Button>

              {isRevealed && (
                <div className="rounded-lg border border-[var(--color-micro-border)] bg-[var(--color-teal-50)] p-3 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                  <strong className="text-[var(--color-navy-900)] dark:text-white">
                    Model Reasoning:
                  </strong>{" "}
                  {step.modelAnswer}
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}

      <div className="flex flex-wrap items-center gap-3 pt-2">
        <Button variant="primary" onClick={handleSave} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Submit Case &amp; Reveal All Answers
        </Button>
        {saveMsg && <p className="text-xs font-medium text-[var(--color-teal-700)]">{saveMsg}</p>}
      </div>

      {submitted && expertExplanation && (
        <Card className="border-[var(--color-micro-border)] bg-[var(--color-teal-50)]/60">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Integrated Cross-Subject Summary</CardTitle>
          </CardHeader>
          <CardContent className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
            {expertExplanation}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
