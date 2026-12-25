"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";
import { Timer, Flag, CheckCircle2, XCircle, Loader2, Play, RotateCcw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatTimer, type ExamScoreReport } from "@/lib/exam-scoring";
import { cn } from "@/lib/utils";

interface GradedReviewItem {
  questionId: string;
  isCorrect: boolean;
  unanswered: boolean;
  correctOptionId: string | null;
  correctLabel: string | null;
  correctText: string | null;
  explanation: string;
}

interface ExamPromptQuestion {
  id: string;
  stem: string;
  marks: number;
  subjectSlug: "pathology" | "pharmacology" | "microbiology";
  subjectName: string;
  options: { id: string; label: string; text: string }[];
}

type Phase = "setup" | "running" | "results";

const SUBJECT_COLORS: Record<string, string> = {
  pathology: "#8c2d4b",
  pharmacology: "#1d5c8a",
  microbiology: "#0f6b6e",
};

const DRAFT_STORAGE_KEY = "medlearn-mock-exam-draft";

export function MockExamRunner() {
  const [phase, setPhase] = React.useState<Phase>("setup");
  const [subject, setSubject] = React.useState("ALL");
  const [count, setCount] = React.useState(15);
  const [durationMins, setDurationMins] = React.useState(15);
  const [loading, setLoading] = React.useState(false);

  const [questions, setQuestions] = React.useState<ExamPromptQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [flagged, setFlagged] = React.useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = React.useState(0);
  const [startedSecs, setStartedSecs] = React.useState(0);
  const [report, setReport] = React.useState<ExamScoreReport | null>(null);
  const [gradedReview, setGradedReview] = React.useState<Map<string, GradedReviewItem>>(new Map());
  const [saveNote, setSaveNote] = React.useState<string | null>(null);
  const [loadError, setLoadError] = React.useState<string | null>(null);

  const finishExam = React.useCallback(async () => {
    window.localStorage.removeItem(DRAFT_STORAGE_KEY);
    const elapsed = Math.max(1, startedSecs - secondsLeft);

    try {
      const res = await fetch("/api/examinations/attempt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mode: "MOCK_EXAM",
          durationSecs: elapsed,
          config: { subject, count, durationMins },
          answers: questions.map((q) => ({
            questionId: q.id,
            selectedOptionId: answers[q.id] || undefined,
            markedForReview: Boolean(flagged[q.id]),
          })),
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        saved?: boolean;
        score?: number;
        maxScore?: number;
        report?: ExamScoreReport;
        gradedReview?: GradedReviewItem[];
        error?: string;
      };

      if (!res.ok || !json.report) {
        setLoadError(json.error ?? "Unable to grade exam right now. Please try again.");
        return;
      }

      setReport(json.report);
      setGradedReview(new Map((json.gradedReview ?? []).map((r) => [r.questionId, r])));
      setPhase("results");

      if (json.saved) {
        setSaveNote(
          `Server-graded & saved (${json.score ?? json.report.correct}/${json.maxScore ?? json.report.total} marks). Missed MCQs are now in your Mistake Notebook.`
        );
      } else {
        setSaveNote(
          "Server-graded! (Sign in with a free student account to save history & populate your Mistake Notebook.)"
        );
      }
    } catch {
      setLoadError("Network error while submitting exam for server grading.");
    }
  }, [questions, answers, flagged, startedSecs, secondsLeft, subject, count, durationMins]);

  const finishExamRef = React.useRef(finishExam);
  React.useEffect(() => {
    finishExamRef.current = finishExam;
  }, [finishExam]);

  // Countdown timer with automatic submission at 00:00
  React.useEffect(() => {
    if (phase !== "running") return;
    const id = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(id);
          queueMicrotask(() => void finishExamRef.current());
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [phase]);

  // Auto-save active selections locally
  React.useEffect(() => {
    if (phase !== "running") return;
    try {
      window.localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({ answers, flagged, currentIdx })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [phase, answers, flagged, currentIdx]);

  async function startExam() {
    setLoading(true);
    setSaveNote(null);
    setLoadError(null);
    try {
      const params = new URLSearchParams({
        subject,
        type: "MCQ",
        limit: String(count),
        shuffle: "1",
        mode: "exam",
      });
      const res = await fetch(`/api/examinations/questions?${params.toString()}`, {
        cache: "no-store",
      });
      if (!res.ok) {
        setLoadError("Unable to load mock exam questions right now. Please retry.");
        return;
      }
      const json = (await res.json()) as { questions?: ExamPromptQuestion[] };
      const list = json.questions ?? [];
      if (!list.length) {
        setLoadError("No published MCQs matched the selected subject filter yet.");
        return;
      }
      setQuestions(list);
      setCurrentIdx(0);
      setAnswers({});
      setFlagged({});
      setReport(null);
      setGradedReview(new Map());
      const totalSecs = durationMins * 60;
      setStartedSecs(totalSecs);
      setSecondsLeft(totalSecs);
      setPhase("running");
    } catch {
      setLoadError("Network error while starting the mock examination.");
    } finally {
      setLoading(false);
    }
  }

  if (phase === "setup") {
    return (
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle className="text-lg">Configure Timed Mock Examination</CardTitle>
          <CardDescription>
            Randomised single-best-answer MCQs pulled live from your published Supabase Question Bank. Includes countdown timer, mark-for-review, palette navigation, auto-save, and instant subject analytics.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--color-ink)]">Subject Scope</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="h-10 w-full rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-3 text-xs"
              >
                <option value="ALL">All 3 Subjects</option>
                <option value="PATHOLOGY">Pathology</option>
                <option value="PHARMACOLOGY">Pharmacology</option>
                <option value="MICROBIOLOGY">Microbiology</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--color-ink)]">Questions</label>
              <select
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
                className="h-10 w-full rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-3 text-xs"
              >
                <option value={10}>10 MCQs</option>
                <option value={15}>15 MCQs</option>
                <option value={25}>25 MCQs</option>
                <option value={40}>40 MCQs</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-[var(--color-ink)]">Duration</label>
              <select
                value={durationMins}
                onChange={(e) => setDurationMins(Number(e.target.value))}
                className="h-10 w-full rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-canvas)] px-3 text-xs"
              >
                <option value={10}>10 Minutes</option>
                <option value={15}>15 Minutes</option>
                <option value={25}>25 Minutes</option>
                <option value={40}>40 Minutes</option>
              </select>
            </div>
          </div>

          {loadError && (
            <p className="rounded-lg border border-amber-200 bg-[var(--color-warning-soft)] px-3 py-2 text-xs text-[var(--color-warning)]">
              {loadError}
            </p>
          )}

          <Button variant="primary" onClick={startExam} disabled={loading}>
            {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            Start Mock Examination
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (phase === "running") {
    const q = questions[currentIdx];
    const picked = answers[q.id];
    const isFlagged = Boolean(flagged[q.id]);

    return (
      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3">
            <div className="flex items-center gap-2">
              <Badge variant={q.subjectSlug}>{q.subjectName}</Badge>
              <span className="text-xs font-semibold text-[var(--color-ink-muted)]">
                Question {currentIdx + 1} of {questions.length}
              </span>
            </div>
            <div
              className={cn(
                "inline-flex items-center gap-1.5 rounded-lg px-3 py-1 font-mono text-sm font-bold",
                secondsLeft < 60
                  ? "bg-[var(--color-danger-soft)] text-[var(--color-danger)]"
                  : "bg-[var(--color-canvas-alt)] text-[var(--color-ink)]"
              )}
            >
              <Timer className="h-4 w-4" />
              {formatTimer(secondsLeft)}
            </div>
          </div>

          <Card>
            <CardContent className="p-5 space-y-4">
              <p className="text-base font-semibold text-[var(--color-navy-900)] dark:text-white leading-snug">
                {q.stem}
              </p>

              <div className="grid gap-2">
                {q.options.map((opt) => {
                  const isPicked = picked === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                      className={cn(
                        "flex items-start gap-2.5 rounded-lg border px-3.5 py-3 text-left text-sm transition-colors cursor-pointer",
                        isPicked
                          ? "border-[var(--color-navy-900)] bg-[var(--color-navy-50)] font-medium text-[var(--color-navy-900)]"
                          : "border-[var(--color-border)] bg-[var(--color-canvas)] hover:border-[var(--color-teal-600)]"
                      )}
                    >
                      <span className="font-mono font-bold shrink-0">{opt.label}.</span>
                      <span>{opt.text}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-4">
                <Button
                  variant={isFlagged ? "secondary" : "outline"}
                  size="sm"
                  onClick={() => setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
                >
                  <Flag className={isFlagged ? "h-3.5 w-3.5 fill-current text-[var(--color-warning)]" : "h-3.5 w-3.5"} />
                  {isFlagged ? "Marked for Review" : "Mark for Review"}
                </Button>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={currentIdx === 0}
                    onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  >
                    Previous
                  </Button>
                  {currentIdx < questions.length - 1 ? (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                    >
                      Next
                    </Button>
                  ) : (
                    <Button variant="primary" size="sm" onClick={() => void finishExam()}>
                      Submit Exam
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Question Palette */}
        <Card className="lg:col-span-4 h-fit">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm">Question Navigator</CardTitle>
            <CardDescription className="text-[11px]">
              Auto-saved locally · {Object.keys(answers).length}/{questions.length} answered
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-5 gap-2">
              {questions.map((item, idx) => {
                const isCurr = idx === currentIdx;
                const isAns = Boolean(answers[item.id]);
                const isRev = Boolean(flagged[item.id]);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setCurrentIdx(idx)}
                    className={cn(
                      "h-9 rounded-lg border text-xs font-bold font-mono cursor-pointer transition-all",
                      isCurr && "ring-2 ring-[var(--color-teal-600)]",
                      isRev
                        ? "border-amber-400 bg-[var(--color-warning-soft)] text-[var(--color-warning)]"
                        : isAns
                        ? "border-emerald-300 bg-[var(--color-success-soft)] text-[var(--color-success)]"
                        : "border-[var(--color-border)] bg-[var(--color-canvas)] text-[var(--color-ink-muted)]"
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <Button variant="destructive" size="sm" className="w-full" onClick={() => void finishExam()}>
              Finish &amp; Submit Now
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Results phase
  return (
    <div className="space-y-6">
      {report && (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <Stat label="Final Score" value={`${report.correct} / ${report.total}`} />
            <Stat label="Accuracy" value={`${report.accuracyPct}%`} highlight />
            <Stat label="Incorrect" value={String(report.incorrect)} />
            <Stat label="Unanswered" value={String(report.unanswered)} />
          </div>

          {saveNote && (
            <p className="text-xs font-medium text-[var(--color-teal-700)]">{saveNote}</p>
          )}

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">Subject-Wise Accuracy (%)</CardTitle>
                <Button variant="outline" size="sm" onClick={() => setPhase("setup")}>
                  <RotateCcw className="h-3.5 w-3.5" />
                  New Mock Exam
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={report.bySubject} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.18)" vertical={false} />
                    <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#66758a" }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "#66758a" }} />
                    <Tooltip formatter={(val: unknown) => [`${val}%`, "Accuracy"]} />
                    <Bar dataKey="accuracyPct" radius={[8, 8, 0, 0]} maxBarSize={56}>
                      {report.bySubject.map((s) => (
                        <Cell key={s.subject} fill={SUBJECT_COLORS[s.subject] ?? "#0f6b6e"} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Answer Review */}
          <div className="space-y-3">
            <h3 className="font-display text-base font-bold text-[var(--color-navy-900)] dark:text-white">
              Detailed Answer Review
            </h3>
            {questions.map((q, idx) => {
              const rev = gradedReview.get(q.id);
              const isOk = Boolean(rev?.isCorrect);
              return (
                <Card key={q.id}>
                  <CardContent className="p-4 space-y-2 text-xs">
                    <div className="flex items-start gap-2">
                      {isOk ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]" />
                      ) : (
                        <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-danger)]" />
                      )}
                      <p className="font-semibold text-[var(--color-ink)]">
                        {idx + 1}. {q.stem}
                      </p>
                    </div>
                    <p className="text-[var(--color-success)]">
                      <strong>Correct Answer:</strong> {rev?.correctLabel ?? "—"}. {rev?.correctText ?? ""}
                    </p>
                    <p className="text-[var(--color-ink-secondary)] leading-relaxed">
                      <strong>Explanation:</strong> {rev?.explanation ?? "Explanation unavailable."}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}

function Stat({ label, value, highlight = false }: { label: string; value: string; highlight?: boolean }) {
  return (
    <Card className={highlight ? "border-[var(--color-micro-border)] bg-[var(--color-teal-50)]" : ""}>
      <CardContent className="p-4">
        <p className="text-xs text-[var(--color-ink-muted)]">{label}</p>
        <p className="mt-1 font-display text-2xl font-bold text-[var(--color-navy-900)] dark:text-white">
          {value}
        </p>
      </CardContent>
    </Card>
  );
}
