"use client";

import * as React from "react";
import { CheckCircle2, Eye, Pause, Play, RotateCcw, Timer, ChevronRight } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VIVA_SPOTTER_CARDS } from "@/lib/viva-spotters";
import { cn } from "@/lib/utils";

const SPOTTER_SECONDS = 60;

export function VivaSpotterDrill() {
  const [subject, setSubject] = React.useState<"ALL" | "pathology" | "pharmacology" | "microbiology">("ALL");
  const [idx, setIdx] = React.useState(0);
  const [revealed, setRevealed] = React.useState(false);
  const [timerRunning, setTimerRunning] = React.useState(false);
  const [secondsLeft, setSecondsLeft] = React.useState(SPOTTER_SECONDS);
  const [scoredIds, setScoredIds] = React.useState<Set<string>>(new Set());

  const deck = React.useMemo(
    () =>
      VIVA_SPOTTER_CARDS.filter((c) => (subject === "ALL" ? true : c.subjectSlug === subject)),
    [subject]
  );

  const active = deck[idx % Math.max(1, deck.length)];

  React.useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          setTimerRunning(false);
          setRevealed(true);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  function nextCard() {
    setIdx((i) => (i + 1) % Math.max(1, deck.length));
    setRevealed(false);
    setTimerRunning(false);
    setSecondsLeft(SPOTTER_SECONDS);
  }

  function resetCardTimer() {
    setSecondsLeft(SPOTTER_SECONDS);
    setTimerRunning(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(["ALL", "pathology", "pharmacology", "microbiology"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setSubject(s);
                setIdx(0);
                setRevealed(false);
                resetCardTimer();
              }}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold capitalize cursor-pointer transition-colors",
                subject === s
                  ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                  : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)]"
              )}
            >
              {s === "ALL" ? `All (${VIVA_SPOTTER_CARDS.length})` : s}
            </button>
          ))}
        </div>

        <Badge variant="gold">
          Confident: {scoredIds.size} / {VIVA_SPOTTER_CARDS.length}
        </Badge>
      </div>

      {active && (
        <Card className="mx-auto max-w-3xl">
          <CardHeader className="pb-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge variant={active.subjectSlug}>{active.subjectName}</Badge>
                <Badge variant="outline">{active.category}</Badge>
                <span className="text-xs font-mono text-[var(--color-ink-muted)]">
                  {(idx % deck.length) + 1} / {deck.length}
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 rounded-lg px-2.5 py-1 font-mono text-xs font-bold",
                    secondsLeft <= 10
                      ? "bg-[var(--color-danger-soft)] text-[var(--color-danger)]"
                      : "bg-[var(--color-gold-50)] text-[var(--color-gold-700)] border border-[var(--color-gold-200)]"
                  )}
                >
                  <Timer className="h-3.5 w-3.5" />
                  {String(secondsLeft).padStart(2, "0")}s
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-label={timerRunning ? "Pause 60s timer" : "Start 60s timer"}
                  onClick={() => {
                    if (secondsLeft === 0) setSecondsLeft(SPOTTER_SECONDS);
                    setTimerRunning((r) => !r);
                  }}
                >
                  {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  aria-label="Reset timer"
                  onClick={resetCardTimer}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
            <CardTitle className="mt-3 text-lg leading-snug">{active.prompt}</CardTitle>
            <CardDescription className="text-[11px]">
              MedLearn Original Practice — modeled on the 60-second MBBS Phase II practical spotter station.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {!revealed ? (
              <Button
                type="button"
                variant="primary"
                onClick={() => {
                  setRevealed(true);
                  setTimerRunning(false);
                }}
              >
                <Eye className="h-4 w-4" />
                Reveal Identification &amp; Examiner Checklist
              </Button>
            ) : (
              <div className="space-y-3 rounded-xl border border-[var(--color-gold-200)] bg-[var(--color-gold-50)]/60 p-4 text-xs leading-relaxed">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--color-gold-700)]">
                    Model Identification
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--color-ink)]">
                    {active.identifyAnswer}
                  </p>
                </div>

                <div>
                  <p className="font-semibold text-[var(--color-ink)]">Examiner Scoring Checklist</p>
                  <ul className="mt-1 list-disc space-y-1 pl-4 text-[var(--color-ink-secondary)]">
                    {active.examinerChecklist.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5">
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--color-teal-700)]">
                    Viva Follow-Up Question
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[var(--color-ink)]">
                    {active.followUpQuestion}
                  </p>
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3">
              <Button
                type="button"
                variant={scoredIds.has(active.id) ? "secondary" : "outline"}
                size="sm"
                onClick={() =>
                  setScoredIds((prev) => {
                    const next = new Set(prev);
                    if (next.has(active.id)) next.delete(active.id);
                    else next.add(active.id);
                    return next;
                  })
                }
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-success)]" />
                {scoredIds.has(active.id) ? "Marked Confident" : "Mark Confident"}
              </Button>
              <Button type="button" variant="outline" size="sm" onClick={nextCard}>
                Next Station
                <ChevronRight className="h-3.5 w-3.5" />
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
