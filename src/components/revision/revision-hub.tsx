"use client";

import * as React from "react";
import Link from "next/link";
import { RotateCw, ArrowRight, Star, Clock, AlertCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import { computeNextRevision, type ReviewRating } from "@/lib/spaced-repetition";

export interface RevisionCardItem {
  id: string;
  topicId: string;
  topicSlug: string;
  topicTitle: string;
  subjectSlug: "pathology" | "pharmacology" | "microbiology";
  subjectName: string;
  impPriorityStars: number | null;
  front: string;
  back: string;
  intervalDays: number | null;
  easeFactor: number | null;
  repetitions: number | null;
  nextDueAt: string | null;
  isDue: boolean;
}

export function RevisionHub({
  cards,
  isAuthenticated,
  initialDueCount,
}: {
  cards: RevisionCardItem[];
  isAuthenticated: boolean;
  initialDueCount: number;
}) {
  const [subject, setSubject] = React.useState("ALL");
  const [idx, setIdx] = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [reviewedIds, setReviewedIds] = React.useState<Set<string>>(new Set());
  // Track topics already synced in this session to avoid double-bumping topic-level SM-2 rows
  const [syncedTopicIds, setSyncedTopicIds] = React.useState<Set<string>>(new Set());
  const [statusMsg, setStatusMsg] = React.useState<{
    text: string;
    tone: "ok" | "warn" | "error";
  } | null>(null);

  const deck = React.useMemo(
    () =>
      cards.filter((c) => (subject === "ALL" ? true : c.subjectSlug === subject)),
    [cards, subject]
  );

  const active = deck[idx % Math.max(1, deck.length)];
  const reviewedCount = deck.filter((c) => reviewedIds.has(c.id)).length;
  const pct = deck.length > 0 ? Math.round((reviewedCount / deck.length) * 100) : 0;

  const sm2Preview = React.useMemo(() => {
    if (!active) return null;
    const base = {
      intervalDays: active.intervalDays ?? 1,
      easeFactor: active.easeFactor ?? 2.5,
      repetitions: active.repetitions ?? 0,
    };
    return {
      AGAIN: computeNextRevision(base, "AGAIN").intervalDays,
      HARD: computeNextRevision(base, "HARD").intervalDays,
      GOOD: computeNextRevision(base, "GOOD").intervalDays,
      EASY: computeNextRevision(base, "EASY").intervalDays,
    };
  }, [active]);

  async function rate(rating: ReviewRating) {
    if (!active || saving) return;
    setStatusMsg(null);

    const card = active;
    const advance = () => {
      setReviewedIds((prev) => new Set(prev).add(card.id));
      setFlipped(false);
      setIdx((prev) => (prev + 1) % Math.max(1, deck.length));
    };

    // Guest users rate locally without hitting persistence API
    if (!isAuthenticated) {
      advance();
      setStatusMsg({
        text: "Rated locally. Sign in to persist SM-2 spaced repetition dates.",
        tone: "warn",
      });
      return;
    }

    // Topic already updated in this session — avoid double-incrementing SM-2 schedule
    if (syncedTopicIds.has(card.topicId)) {
      advance();
      setStatusMsg({
        text: `Reviewed "${card.topicTitle}" (schedule already updated for this topic in this session).`,
        tone: "ok",
      });
      return;
    }

    setSaving(true);
    try {
      const res = await fetch("/api/revision/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topicId: card.topicId, rating }),
      });

      if (res.status === 401) {
        setStatusMsg({
          text: "Your session expired. Sign in again to save spaced repetition dates.",
          tone: "warn",
        });
        return;
      }

      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as { error?: string };
        setStatusMsg({
          text: err.error ?? `Could not save rating (HTTP ${res.status}). Please retry.`,
          tone: "error",
        });
        return;
      }

      const saved = (await res.json()) as { intervalDays: number };
      setSyncedTopicIds((prev) => new Set(prev).add(card.topicId));
      advance();
      setStatusMsg({
        text: `Scheduled next review for "${card.topicTitle}" in ${saved.intervalDays} day(s).`,
        tone: "ok",
      });
    } catch {
      setStatusMsg({
        text: "Network error — rating was not saved. Please check your connection and retry.",
        tone: "error",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {(["ALL", "pathology", "pharmacology", "microbiology"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setSubject(s);
                setIdx(0);
                setFlipped(false);
                setStatusMsg(null);
              }}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold capitalize cursor-pointer transition-colors",
                subject === s
                  ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                  : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)]"
              )}
            >
              {s === "ALL" ? `All Cards (${cards.length})` : s}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          {isAuthenticated && initialDueCount > 0 && (
            <Badge variant="warning">
              <Clock className="h-3 w-3" />
              {initialDueCount} due
            </Badge>
          )}
          <Badge variant="teal">
            Session Reviewed: {reviewedCount} / {deck.length}
          </Badge>
        </div>
      </div>

      <Progress value={pct} />

      {active ? (
        <div className="mx-auto max-w-2xl space-y-4">
          <div className="flex items-center justify-between gap-2 text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant={active.subjectSlug}>{active.subjectName}</Badge>
              {active.impPriorityStars ? (
                <Badge variant="warning">
                  <Star className="h-3 w-3 fill-current" />
                  {active.impPriorityStars}
                </Badge>
              ) : null}
              {active.isDue ? (
                <Badge variant="warning">Due now</Badge>
              ) : active.intervalDays ? (
                <Badge variant="secondary">Interval: {active.intervalDays}d</Badge>
              ) : null}
            </div>
            <Link
              href={`/${active.subjectSlug}/${active.topicSlug}`}
              prefetch={false}
              className="inline-flex items-center gap-1 font-semibold text-[var(--color-teal-700)] hover:underline truncate max-w-[260px]"
            >
              {active.topicTitle}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="flex min-h-[240px] w-full flex-col items-center justify-center rounded-2xl border-2 border-[var(--color-border-strong)] bg-[var(--color-surface)] p-8 text-center shadow-sm transition-all hover:border-[var(--color-teal-600)] cursor-pointer"
          >
            <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-teal-700)] mb-3">
              {flipped ? "Answer" : "Active Recall Prompt"}
            </span>
            <p className="font-display text-lg font-semibold leading-relaxed text-[var(--color-navy-900)] dark:text-white max-w-xl">
              {flipped ? active.back : active.front}
            </p>
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs text-[var(--color-ink-muted)]">
              <RotateCw className="h-3.5 w-3.5" />
              Tap card to flip
            </span>
          </button>

          <div className="grid grid-cols-4 gap-2">
            {(
              [
                {
                  rating: "AGAIN",
                  label: "Again",
                  sub: `${sm2Preview?.AGAIN ?? 1}d · Reset`,
                  cls: "border-red-300 text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)]",
                },
                {
                  rating: "HARD",
                  label: "Hard",
                  sub: `${sm2Preview?.HARD ?? 1}d`,
                  cls: "border-amber-300 text-[var(--color-warning)] hover:bg-[var(--color-warning-soft)]",
                },
                {
                  rating: "GOOD",
                  label: "Good",
                  sub: `${sm2Preview?.GOOD ?? 1}d`,
                  cls: "border-emerald-300 text-[var(--color-success)] hover:bg-[var(--color-success-soft)]",
                },
                {
                  rating: "EASY",
                  label: "Easy",
                  sub: `${sm2Preview?.EASY ?? 4}d`,
                  cls: "border-[var(--color-micro-border)] text-[var(--color-teal-700)] hover:bg-[var(--color-teal-50)]",
                },
              ] as const
            ).map((btn) => (
              <Button
                key={btn.rating}
                variant="outline"
                disabled={saving}
                onClick={() => void rate(btn.rating)}
                className={cn("h-auto flex-col py-2.5", btn.cls)}
              >
                <span className="text-xs font-bold">{btn.label}</span>
                <span className="text-[10px] opacity-80">{btn.sub}</span>
              </Button>
            ))}
          </div>

          {statusMsg && (
            <p
              className={cn(
                "flex items-center justify-center gap-1.5 text-center text-xs",
                statusMsg.tone === "error"
                  ? "text-rose-600 font-medium"
                  : statusMsg.tone === "warn"
                    ? "text-[var(--color-warning)]"
                    : "text-[var(--color-ink-muted)]"
              )}
            >
              {statusMsg.tone === "error" && <AlertCircle className="h-3.5 w-3.5 shrink-0" />}
              {statusMsg.text}
            </p>
          )}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center text-sm text-[var(--color-ink-muted)]">
            No published flashcards available for this filter yet.
          </CardContent>
        </Card>
      )}
    </div>
  );
}
