"use client";

import * as React from "react";
import Link from "next/link";
import { Search, CheckCircle2, XCircle, Eye, Loader2, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { ExamQuestionItem } from "@/services/exam-service";

export function QuestionBankBrowser() {
  const [subject, setSubject] = React.useState("ALL");
  const [type, setType] = React.useState("ALL");
  const [difficulty, setDifficulty] = React.useState("ALL");
  const [q, setQ] = React.useState("");
  const [items, setItems] = React.useState<ExamQuestionItem[]>([]);
  const [loading, setLoading] = React.useState(true);
  const [selected, setSelected] = React.useState<Record<string, string>>({});
  const [revealedSaq, setRevealedSaq] = React.useState<Record<string, boolean>>({});

  React.useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams({
          subject,
          type,
          difficulty,
          limit: "40",
        });
        if (q.trim()) params.set("q", q.trim());
        const res = await fetch(`/api/examinations/questions?${params.toString()}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const json = (await res.json()) as { questions: ExamQuestionItem[] };
          setItems(json.questions);
        }
      } catch {
        // Ignore abort
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [subject, type, difficulty, q]);

  return (
    <div className="space-y-4">
      {/* Filters */}
      <div className="grid gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 md:grid-cols-12">
        <div className="relative md:col-span-5">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]" />
          <Input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search question stems or IMP topics…"
            className="h-9 pl-9 text-xs"
          />
        </div>
        <select
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          aria-label="Filter by subject"
          className="h-9 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-2.5 text-xs md:col-span-2"
        >
          <option value="ALL">All Subjects</option>
          <option value="PATHOLOGY">Pathology</option>
          <option value="PHARMACOLOGY">Pharmacology</option>
          <option value="MICROBIOLOGY">Microbiology</option>
        </select>
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          aria-label="Filter by question type"
          className="h-9 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-2.5 text-xs md:col-span-2"
        >
          <option value="ALL">MCQs &amp; SAQs</option>
          <option value="MCQ">MCQs Only</option>
          <option value="SAQ">SAQs Only</option>
        </select>
        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          aria-label="Filter by difficulty"
          className="h-9 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-2.5 text-xs md:col-span-3"
        >
          <option value="ALL">All Difficulties</option>
          <option value="FOUNDATION">Foundation</option>
          <option value="INTERMEDIATE">Intermediate</option>
          <option value="EXAM_HARD">Exam Hard</option>
        </select>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12 text-xs text-[var(--color-ink-muted)] gap-2">
          <Loader2 className="h-4 w-4 animate-spin" />
          Loading questions from Supabase…
        </div>
      ) : items.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-[var(--color-ink-muted)]">
            No questions match those filters.
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          <p className="text-xs text-[var(--color-ink-muted)]">
            Showing <strong>{items.length}</strong> question(s) (provenance: <em>MedLearn Original Practice</em>).
          </p>
          {items.map((item, idx) => {
            const picked = selected[item.id];
            const isAnswered = Boolean(picked);
            const saqOpen = Boolean(revealedSaq[item.id]);

            return (
              <Card key={item.id}>
                <CardContent className="p-4 space-y-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Badge variant={item.subjectSlug}>{item.subjectName}</Badge>
                    <Badge variant="outline">{item.type}</Badge>
                    <Badge variant="secondary">{item.difficulty}</Badge>
                    {item.impPriorityStars ? (
                      <Badge variant="warning">
                        <Star className="h-3 w-3 fill-current" />
                        {item.impPriorityStars}
                      </Badge>
                    ) : null}
                    {item.topicSlug && item.topicTitle && (
                      <Link
                        href={`/${item.subjectSlug}/${item.topicSlug}`}
                        prefetch={false}
                        className="text-[11px] font-medium text-[var(--color-teal-700)] hover:underline ml-auto truncate max-w-[260px]"
                      >
                        {item.topicTitle} →
                      </Link>
                    )}
                  </div>

                  <p className="text-sm font-semibold text-[var(--color-navy-900)] dark:text-white leading-snug">
                    {idx + 1}. {item.stem}
                  </p>

                  {item.type === "MCQ" ? (
                    <>
                      <div className="grid gap-1.5 sm:grid-cols-2">
                        {item.options.map((opt) => {
                          const isPicked = picked === opt.id;
                          const showRight = isAnswered && opt.isCorrect;
                          const showWrong = isAnswered && isPicked && !opt.isCorrect;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => {
                                if (!isAnswered) {
                                  setSelected((prev) => ({ ...prev, [item.id]: opt.id }));
                                }
                              }}
                              className={cn(
                                "flex items-start gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer",
                                !isAnswered &&
                                  "border-[var(--color-border)] bg-[var(--color-canvas)] hover:border-[var(--color-teal-600)]",
                                showRight && "border-emerald-400 bg-[var(--color-success-soft)]",
                                showWrong && "border-red-300 bg-[var(--color-danger-soft)]",
                                isAnswered && !showRight && !showWrong && "opacity-65 border-[var(--color-border)]"
                              )}
                            >
                              <span className="font-mono font-bold shrink-0">{opt.label}.</span>
                              <span className="flex-1">{opt.text}</span>
                              {showRight && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--color-success)]" />}
                              {showWrong && <XCircle className="h-3.5 w-3.5 shrink-0 text-[var(--color-danger)]" />}
                            </button>
                          );
                        })}
                      </div>
                      {isAnswered && (
                        <div className="rounded-lg border border-[var(--color-micro-border)] bg-[var(--color-teal-50)] p-3 text-xs text-[var(--color-ink-secondary)]">
                          <strong className="text-[var(--color-navy-900)] dark:text-white">Explanation:</strong>{" "}
                          {item.explanation}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="space-y-2">
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() =>
                          setRevealedSaq((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                        }
                      >
                        <Eye className="h-3.5 w-3.5" />
                        {saqOpen ? "Hide Model Answer Outline" : "Reveal Model Answer Outline"}
                      </Button>
                      {saqOpen && item.modelAnswerOutline && (
                        <div className="whitespace-pre-wrap rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] p-3 text-xs text-[var(--color-ink-secondary)]">
                          {item.modelAnswerOutline}
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
