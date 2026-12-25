"use client";

import * as React from "react";
import { Stethoscope, Eye, RotateCcw, Columns2, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ComparisonRow, MicroVignette } from "@/lib/topic-concept-studio";
import { cn } from "@/lib/utils";

export function TopicComparisonCard({
  title,
  leftLabel,
  rightLabel,
  rows,
}: {
  title: string;
  leftLabel: string;
  rightLabel: string;
  rows: ComparisonRow[];
}) {
  const [focusCol, setFocusCol] = React.useState<"both" | "left" | "right">("both");
  const [checked, setChecked] = React.useState<Record<number, boolean>>({});

  return (
    <div className="glass-card rounded-[var(--radius-bento)] border border-[var(--color-border)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Columns2 className="h-4 w-4 text-[var(--color-teal-600)]" />
          <h3 className="font-display text-base font-bold text-[var(--color-ink)]">
            {title}
          </h3>
        </div>

        <div className="flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/60 p-0.5 text-[11px] font-semibold">
          {(
            [
              { id: "both", label: "Side by side" },
              { id: "left", label: "Quiz Left" },
              { id: "right", label: "Quiz Right" },
            ] as const
          ).map((mode) => (
            <button
              key={mode.id}
              type="button"
              onClick={() => setFocusCol(mode.id)}
              className={cn(
                "rounded-full px-2.5 py-1 transition-colors cursor-pointer",
                focusCol === mode.id
                  ? "bg-[var(--color-ink)] text-[var(--color-canvas)]"
                  : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              )}
            >
              {mode.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="border-b border-[var(--color-border)] text-[11px] font-mono uppercase tracking-[0.06em] text-[var(--color-ink-muted)]">
              <th className="py-2.5 pr-3 font-semibold">Criterion</th>
              <th className="py-2.5 px-3 font-semibold text-[var(--color-teal-600)]">
                {leftLabel}
              </th>
              <th className="py-2.5 pl-3 font-semibold text-sky-600 dark:text-sky-400">
                {rightLabel}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row, i) => {
              const revealed = Boolean(checked[i]);
              const hideLeft = focusCol === "left" && !revealed;
              const hideRight = focusCol === "right" && !revealed;
              return (
                <tr
                  key={row.criterion}
                  onClick={() =>
                    setChecked((prev) => ({ ...prev, [i]: !prev[i] }))
                  }
                  className={cn(
                    "border-b border-[var(--color-border)]/70 transition-colors cursor-pointer hover:bg-[var(--color-canvas-alt)]/55",
                    revealed && "bg-[var(--color-teal-50)]/45"
                  )}
                >
                  <td className="py-3 pr-3 font-semibold text-[var(--color-ink)] whitespace-nowrap">
                    {row.criterion}
                  </td>
                  <td className="py-3 px-3 text-[var(--color-ink-secondary)]">
                    {hideLeft ? (
                      <span className="inline-flex items-center gap-1 rounded border border-dashed border-[var(--color-border-strong)] px-2 py-0.5 text-[10.5px] text-[var(--color-ink-muted)]">
                        Tap row to reveal
                      </span>
                    ) : (
                      row.left
                    )}
                  </td>
                  <td className="py-3 pl-3 text-[var(--color-ink-secondary)]">
                    {hideRight ? (
                      <span className="inline-flex items-center gap-1 rounded border border-dashed border-[var(--color-border-strong)] px-2 py-0.5 text-[10.5px] text-[var(--color-ink-muted)]">
                        Tap row to reveal
                      </span>
                    ) : (
                      row.right
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {focusCol !== "both" && (
        <p className="text-[11px] text-[var(--color-ink-muted)]">
          Active recall mode: tap any row to reveal the hidden column and check your memory.
        </p>
      )}
    </div>
  );
}

export function TopicMicroVignetteCard({ vignette }: { vignette: MicroVignette }) {
  const [cluesShown, setCluesShown] = React.useState(1);
  const [answerShown, setAnswerShown] = React.useState(false);

  const allCluesShown = cluesShown >= vignette.clues.length;

  return (
    <div className="glass-card rounded-[var(--radius-bento)] border border-[var(--color-border)] p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Stethoscope className="h-4 w-4 text-[var(--color-teal-600)]" />
          <h3 className="font-display text-base font-bold text-[var(--color-ink)]">
            {vignette.title}
          </h3>
        </div>
        <Badge variant="outline">Educational Simulation</Badge>
      </div>

      <p className="text-sm leading-relaxed text-[var(--color-ink)]">
        {vignette.patient}
      </p>

      <div className="space-y-2">
        {vignette.clues.slice(0, cluesShown).map((clue, idx) => (
          <div
            key={clue}
            className="flex items-start gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/50 p-3 text-xs leading-relaxed text-[var(--color-ink-secondary)]"
          >
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold-200)] bg-[var(--color-teal-50)] font-mono text-[10px] font-bold text-[var(--color-teal-700)]">
              {idx + 1}
            </span>
            <span>{clue}</span>
          </div>
        ))}
      </div>

      <p className="text-xs font-semibold text-[var(--color-ink)]">
        Think first: {vignette.question}
      </p>

      <div className="flex flex-wrap items-center gap-2">
        {!allCluesShown && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setCluesShown((n) => Math.min(n + 1, vignette.clues.length))}
          >
            Reveal Clue {cluesShown + 1} / {vignette.clues.length}
          </Button>
        )}
        <Button
          type="button"
          variant={answerShown ? "secondary" : "primary"}
          size="sm"
          onClick={() => setAnswerShown((v) => !v)}
        >
          <Eye className="h-3.5 w-3.5" />
          {answerShown ? "Hide Diagnosis" : "Reveal Diagnosis & Rationale"}
        </Button>
        {(cluesShown > 1 || answerShown) && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setCluesShown(1);
              setAnswerShown(false);
            }}
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </Button>
        )}
      </div>

      {answerShown && (
        <div className="rounded-2xl border border-[var(--color-gold-200)] bg-[var(--color-teal-50)]/65 p-4 space-y-2 text-xs leading-relaxed">
          <p className="inline-flex items-center gap-1.5 font-display text-sm font-bold text-[var(--color-ink)]">
            <CheckCircle2 className="h-4 w-4 text-[var(--color-teal-600)]" />
            {vignette.revealDiagnosis}
          </p>
          <p className="text-[var(--color-ink-secondary)]">
            <strong className="text-[var(--color-ink)]">Mechanism:</strong>{" "}
            {vignette.mechanismLink}
          </p>
          <p className="text-[var(--color-ink-secondary)]">
            <strong className="text-[var(--color-ink)]">Management principle:</strong>{" "}
            {vignette.managementPrinciple}
          </p>
        </div>
      )}
    </div>
  );
}
