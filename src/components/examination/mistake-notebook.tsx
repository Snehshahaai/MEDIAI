"use client";

import * as React from "react";
import Link from "next/link";
import { AlertCircle, ArrowRight, BookOpen, Loader2, Star, CheckCircle2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface MistakeItem {
  answerId: string;
  questionId: string;
  stem: string;
  explanation: string;
  difficulty: string;
  subjectSlug: "pathology" | "pharmacology" | "microbiology";
  subjectName: string;
  topicTitle: string | null;
  topicHref: string | null;
  impPriorityStars: number | null;
  chosenLabel: string;
  correctLabel: string;
  missedAt: string;
}

export function MistakeNotebook() {
  const [loading, setLoading] = React.useState(true);
  const [authenticated, setAuthenticated] = React.useState(false);
  const [mistakes, setMistakes] = React.useState<MistakeItem[]>([]);
  const [error, setError] = React.useState<string | null>(null);
  const [revealedIds, setRevealedIds] = React.useState<Set<string>>(new Set());

  React.useEffect(() => {
    let active = true;
    fetch("/api/examinations/mistakes", { cache: "no-store" })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          authenticated?: boolean;
          mistakes?: MistakeItem[];
          error?: string;
        };
        if (!active) return;
        if (!res.ok) {
          setError(data.error ?? "Unable to load your Mistake Notebook right now.");
          return;
        }
        setAuthenticated(Boolean(data.authenticated));
        setMistakes(data.mistakes ?? []);
      })
      .catch(() => {
        if (active) setError("Network error while loading Mistake Notebook.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-14 text-xs text-[var(--color-ink-muted)]">
        <Loader2 className="h-4 w-4 animate-spin text-[var(--color-gold-600)]" />
        Loading your missed MCQs…
      </div>
    );
  }

  if (error) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center gap-2 py-10 text-center">
          <AlertCircle className="h-6 w-6 text-[var(--color-warning)]" />
          <p className="text-sm font-medium text-[var(--color-ink)]">{error}</p>
        </CardContent>
      </Card>
    );
  }

  if (!authenticated) {
    return (
      <Card className="max-w-xl">
        <CardContent className="space-y-3 py-10 text-center">
          <BookOpen className="mx-auto h-7 w-7 text-[var(--color-gold-600)]" />
          <p className="font-display text-base font-semibold text-[var(--color-ink)]">
            Sign in to Unlock Your Mistake Notebook
          </p>
          <p className="mx-auto max-w-sm text-xs text-[var(--color-ink-muted)] leading-relaxed">
            Every MCQ you miss inside timed mock exams is automatically collected here with
            explanations and direct links back to its IMP lesson — isolated privately to your account.
          </p>
          <Link href="/auth/login" className="inline-block pt-1">
            <Button variant="primary" size="sm">
              Sign in / Create Free Account
            </Button>
          </Link>
        </CardContent>
      </Card>
    );
  }

  if (mistakes.length === 0) {
    return (
      <Card className="max-w-xl">
        <CardContent className="space-y-2 py-10 text-center">
          <CheckCircle2 className="mx-auto h-7 w-7 text-[var(--color-success)]" />
          <p className="font-display text-base font-semibold text-[var(--color-ink)]">
            No Missed MCQs Recorded Yet
          </p>
          <p className="text-xs text-[var(--color-ink-muted)]">
            Take a server-graded Timed Mock Examination — any incorrect questions will automatically
            appear here for targeted pre-exam revision.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-[var(--color-ink-muted)]">
          Showing <strong className="text-[var(--color-ink)]">{mistakes.length}</strong> unique
          missed question{mistakes.length === 1 ? "" : "s"} from your server-graded attempts.
        </p>
        <Badge variant="gold">Active Weak-Spot Review</Badge>
      </div>

      {mistakes.map((m) => {
        const isOpen = revealedIds.has(m.questionId);
        return (
          <Card key={m.questionId}>
            <CardContent className="p-4 sm:p-5 space-y-3 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge variant={m.subjectSlug}>{m.subjectName}</Badge>
                  {m.impPriorityStars ? (
                    <Badge variant="warning">
                      <Star className="h-3 w-3 fill-current" />
                      {m.impPriorityStars}
                    </Badge>
                  ) : null}
                  <Badge variant="outline">{m.difficulty}</Badge>
                </div>
                {m.topicHref && m.topicTitle && (
                  <Link
                    href={m.topicHref}
                    prefetch={false}
                    className="inline-flex items-center gap-1 font-semibold text-[var(--color-teal-700)] hover:underline"
                  >
                    {m.topicTitle}
                    <ArrowRight className="h-3 w-3" />
                  </Link>
                )}
              </div>

              <p className="text-sm font-semibold text-[var(--color-ink)] leading-snug">
                {m.stem}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant={isOpen ? "secondary" : "outline"}
                  size="sm"
                  onClick={() =>
                    setRevealedIds((prev) => {
                      const next = new Set(prev);
                      if (next.has(m.questionId)) next.delete(m.questionId);
                      else next.add(m.questionId);
                      return next;
                    })
                  }
                >
                  {isOpen ? "Hide Answer & Explanation" : "Reveal Answer & Explanation"}
                </Button>
              </div>

              {isOpen && (
                <div className="space-y-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-3.5 leading-relaxed">
                  <p className="text-[var(--color-danger)]">
                    <strong>Your last choice:</strong> {m.chosenLabel}
                  </p>
                  <p className="text-[var(--color-success)]">
                    <strong>Correct answer:</strong> {m.correctLabel}
                  </p>
                  <p className="text-[var(--color-ink-secondary)] pt-1">
                    <strong>Explanation:</strong> {m.explanation}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
