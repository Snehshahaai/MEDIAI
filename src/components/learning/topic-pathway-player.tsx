"use client";

import * as React from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  Stethoscope,
  Bot,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { PathwayStep } from "@/lib/topic-concept-studio";
import { cn } from "@/lib/utils";

interface TopicPathwayPlayerProps {
  title: string;
  subtitle: string;
  topicTitle: string;
  steps: PathwayStep[];
}

export function TopicPathwayPlayer({
  title,
  subtitle,
  topicTitle,
  steps,
}: TopicPathwayPlayerProps) {
  const [stepIdx, setStepIdx] = React.useState(0);
  const [trapRevealed, setTrapRevealed] = React.useState(false);

  const safeIdx = Math.min(Math.max(0, stepIdx), steps.length - 1);
  const current = steps[safeIdx];

  const goTo = (next: number) => {
    setStepIdx(Math.min(Math.max(0, next), steps.length - 1));
    setTrapRevealed(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") goTo(safeIdx + 1);
    if (e.key === "ArrowLeft") goTo(safeIdx - 1);
  };

  const tutorQuery = encodeURIComponent(
    `Explain step "${current.label}" (${current.keyMolecule}) in ${topicTitle} step by step for MBBS 2nd year.`
  );

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`${title} interactive pathway`}
      className="glass-card rounded-[var(--radius-bento)] border border-[var(--color-gold-200)] p-5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-teal-500)]"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[var(--color-teal-600)]">
            <Sparkles className="h-3 w-3" />
            Interactive Pathway · Step {safeIdx + 1} of {steps.length}
          </span>
          <h2 className="mt-1 font-display text-lg font-bold tracking-tight text-[var(--color-ink)]">
            {title}
          </h2>
          <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">{subtitle}</p>
        </div>

        <Link
          href={`/ai-tutor?q=${tutorQuery}`}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/70 px-3 py-1 text-[11px] font-semibold text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-teal-500)]/45 hover:text-[var(--color-teal-600)]"
        >
          <Bot className="h-3.5 w-3.5" />
          Ask Tutor
        </Link>
      </div>

      {/* Horizontal Step Rail */}
      <div
        role="tablist"
        aria-label="Pathway stages"
        className="mt-4 flex flex-wrap items-center gap-1.5"
      >
        {steps.map((s, idx) => {
          const active = idx === safeIdx;
          const done = idx < safeIdx;
          return (
            <button
              key={s.label}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => goTo(idx)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer",
                active
                  ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                  : done
                    ? "border-[var(--color-gold-200)] bg-[var(--color-teal-50)] text-[var(--color-teal-700)]"
                    : "border-[var(--color-border)] bg-[var(--color-canvas-alt)]/50 text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              )}
            >
              <span className="font-mono text-[10px] opacity-80">{idx + 1}</span>
              <span className="truncate max-w-[140px]">{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* Active Step Stage */}
      <div className="mt-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/45 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-base font-bold text-[var(--color-ink)]">
            {safeIdx + 1}. {current.label}
          </h3>
          <Badge variant="teal" className="font-mono text-[10px]">
            {current.keyMolecule}
          </Badge>
        </div>

        <p className="text-sm leading-relaxed text-[var(--color-ink-secondary)]">
          {current.mechanism}
        </p>

        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3 flex items-start gap-2.5">
          <Stethoscope className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-teal-600)]" />
          <p className="text-xs leading-relaxed text-[var(--color-ink-secondary)]">
            <span className="font-semibold text-[var(--color-ink)]">
              Clinical link:{" "}
            </span>
            {current.clinicalLink}
          </p>
        </div>

        {current.examTrap && (
          <div>
            {trapRevealed ? (
              <div className="rounded-xl border border-amber-400/35 bg-[var(--color-warning-soft)] p-3 flex items-start gap-2.5 text-xs">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-warning)]" />
                <p className="leading-relaxed text-[var(--color-ink)]">
                  <span className="font-semibold text-[var(--color-warning)]">
                    Exam trap:{" "}
                  </span>
                  {current.examTrap}
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setTrapRevealed(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-[var(--color-warning-soft)] px-3 py-1 text-[11px] font-semibold text-[var(--color-warning)] hover:brightness-105 cursor-pointer"
              >
                <AlertTriangle className="h-3.5 w-3.5" />
                Tap to reveal exam trap for this step
              </button>
            )}
          </div>
        )}
      </div>

      {/* Step Controls */}
      <div className="mt-4 flex items-center justify-between gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => goTo(safeIdx - 1)}
          disabled={safeIdx === 0}
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Previous
        </Button>

        <span className="hidden sm:inline font-mono text-[10.5px] text-[var(--color-ink-muted)]">
          Use ← / → arrow keys
        </span>

        <Button
          type="button"
          variant="primary"
          size="sm"
          onClick={() => goTo(safeIdx + 1)}
          disabled={safeIdx === steps.length - 1}
        >
          {safeIdx === steps.length - 1 ? "Completed" : "Next Step"}
          <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
