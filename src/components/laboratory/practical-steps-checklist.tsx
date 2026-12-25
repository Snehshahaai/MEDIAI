"use client";

import * as React from "react";
import { CheckCircle2, Circle } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

interface StepRow {
  id: string;
  stepNumber: number;
  title: string;
  instruction: string;
  observationNote: string | null;
}

export function PracticalStepsChecklist({ steps }: { steps: StepRow[] }) {
  const [done, setDone] = React.useState<Record<string, boolean>>({});
  const completedCount = steps.filter((s) => done[s.id]).length;
  const pct = steps.length > 0 ? Math.round((completedCount / steps.length) * 100) : 0;

  return (
    <div className="space-y-4">
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-semibold text-[var(--color-ink)]">
            Practical Walkthrough Progress
          </span>
          <span className="font-mono font-bold text-[var(--color-teal-700)]">
            {completedCount} / {steps.length} steps ({pct}%)
          </span>
        </div>
        <Progress value={pct} />
      </div>

      <div className="space-y-2.5">
        {steps.map((step) => {
          const isDone = Boolean(done[step.id]);
          return (
            <button
              key={step.id}
              type="button"
              onClick={() => setDone((prev) => ({ ...prev, [step.id]: !prev[step.id] }))}
              className={cn(
                "flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors cursor-pointer",
                isDone
                  ? "border-emerald-200 bg-[var(--color-success-soft)]/70"
                  : "border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]"
              )}
            >
              {isDone ? (
                <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--color-success)]" />
              ) : (
                <Circle className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[var(--color-ink-muted)]" />
              )}
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-[var(--color-navy-900)] dark:text-white">
                  {step.stepNumber}. {step.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                  {step.instruction}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
