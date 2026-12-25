import type { Metadata } from "next";
import Link from "next/link";
import { unstable_cache } from "next/cache";
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Info,
  Layers,
  Stethoscope,
  RefreshCcw,
  CalendarCheck,
  ArrowRight,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { LiveCoverageBar } from "@/components/analytics/live-coverage-bar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { ACADEMIC_CACHE_TAG, getImpCoverageSummary } from "@/services/content-service";
import { getQuestionBankSummary } from "@/services/exam-service";
import type { SubjectKey } from "@/types/academic";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Progress Analytics",
  description:
    "Live IMP curriculum coverage, question bank statistics, and real per-user learning progress backed by Supabase PostgreSQL.",
};

interface UserTelemetry {
  topicsTracked: number;
  topicsCompleted: number;
  totalMinutes: number;
  quizAttempts: number;
  avgQuizPct: number | null;
  caseAttempts: number;
  revisionsDue: number;
  revisionsTotal: number;
  studyTasksDone: number;
  studyTasksTotal: number;
}

const getPublishedFlashcardCount = unstable_cache(
  async (): Promise<number> => {
    if (!isDatabaseConfigured()) return 0;
    try {
      return await prisma.flashcard.count({
        where: { topic: { reviewStatus: "PUBLISHED" } },
      });
    } catch {
      return 0;
    }
  },
  ["published-flashcard-count-v1"],
  { revalidate: 300, tags: [ACADEMIC_CACHE_TAG] }
);

const SUBJECT_ENUM_MAP: Record<SubjectKey, "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY"> = {
  pathology: "PATHOLOGY",
  pharmacology: "PHARMACOLOGY",
  microbiology: "MICROBIOLOGY",
};

export default async function AnalyticsPage() {
  const [session, coverageResult, bankSummary, flashcardCount] = await Promise.all([
    auth(),
    getImpCoverageSummary(),
    getQuestionBankSummary(),
    getPublishedFlashcardCount(),
  ]);

  const userId = session?.user?.id;
  const isAuthenticated = Boolean(userId);

  let telemetry: UserTelemetry | null = null;
  let telemetryError = false;

  if (userId && isDatabaseConfigured()) {
    try {
      const [progressRows, quizRows, caseAttempts, revisionRows, studyRows] = await Promise.all([
        prisma.$queryRaw<
          { tracked: bigint; completed: bigint; total_secs: bigint }[]
        >`
          SELECT
            COUNT(*) AS tracked,
            COUNT(*) FILTER (WHERE status = 'COMPLETED') AS completed,
            COALESCE(SUM("timeSpentSecs"), 0) AS total_secs
          FROM "LearningProgress"
          WHERE "userId" = ${userId}
        `,
        prisma.$queryRaw<{ attempts: bigint; avg_pct: number | null }[]>`
          SELECT
            COUNT(*) AS attempts,
            AVG((score / "maxScore") * 100.0) AS avg_pct
          FROM "QuizAttempt"
          WHERE "userId" = ${userId}
            AND "submittedAt" IS NOT NULL
            AND score IS NOT NULL
            AND "maxScore" > 0
        `,
        prisma.caseAttempt.count({ where: { userId } }),
        prisma.$queryRaw<{ due: bigint; total: bigint }[]>`
          SELECT
            COUNT(*) FILTER (WHERE "nextDueAt" <= NOW()) AS due,
            COUNT(*) AS total
          FROM "RevisionSchedule"
          WHERE "userId" = ${userId}
        `,
        prisma.$queryRaw<{ done: bigint; total: bigint }[]>`
          SELECT
            COUNT(*) FILTER (WHERE "isCompleted" = true) AS done,
            COUNT(*) AS total
          FROM "StudyPlan"
          WHERE "userId" = ${userId}
        `,
      ]);

      const p = progressRows[0];
      const q = quizRows[0];
      const r = revisionRows[0];
      const s = studyRows[0];

      telemetry = {
        topicsTracked: Number(p?.tracked ?? 0),
        topicsCompleted: Number(p?.completed ?? 0),
        totalMinutes: Math.round(Number(p?.total_secs ?? 0) / 60),
        quizAttempts: Number(q?.attempts ?? 0),
        avgQuizPct: q?.avg_pct !== null && q?.avg_pct !== undefined ? Math.round(Number(q.avg_pct)) : null,
        caseAttempts,
        revisionsDue: Number(r?.due ?? 0),
        revisionsTotal: Number(r?.total ?? 0),
        studyTasksDone: Number(s?.done ?? 0),
        studyTasksTotal: Number(s?.total ?? 0),
      };
    } catch (err) {
      console.error("[analytics] failed to load user telemetry:", err);
      telemetryError = true;
    }
  }

  const chartData = coverageResult.subjects.map((s) => ({
    name: s.label,
    totalExtracted: s.totalExtracted,
    completedLessons: s.completedLessons,
  }));

  const totalExtracted = coverageResult.subjects.reduce((sum, s) => sum + s.totalExtracted, 0);
  const totalPublished = coverageResult.subjects.reduce((sum, s) => sum + s.completedLessons, 0);
  const overallPublishedPct =
    totalExtracted > 0 ? Math.round((totalPublished / totalExtracted) * 100) : 0;

  const sourceBadge =
    coverageResult.sourceMode === "POSTGRES_LIVE"
      ? { label: "Live PostgreSQL", short: "Live DB", variant: "teal" as const }
      : coverageResult.sourceMode === "EXTRACTED_MANIFESTS"
        ? { label: "Manifest Fallback", short: "Manifest", variant: "warning" as const }
        : { label: "Catalog Baseline", short: "Baseline", variant: "secondary" as const };

  return (
    <AppShell
      title="Progress Analytics"
      subtitle="Live IMP coverage and personal study telemetry computed strictly from Supabase PostgreSQL."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Analytics" }]}
    >
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-[var(--color-micro-border)] bg-[var(--color-teal-50)] p-4 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-teal-700)]" />
        <p>
          Every number on this page is queried from verified database records or labeled fallback
          manifests. Personal metrics reflect only authenticated account activity — never
          placeholder demo statistics.
        </p>
      </div>

      {/* Live Curriculum KPI Strip */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          icon={BookOpen}
          label="Published IMP Lessons"
          value={`${totalPublished} / ${totalExtracted}`}
          hint={`${overallPublishedPct}% of extracted IMP catalog`}
        />
        <KpiCard
          icon={ClipboardCheck}
          label="Question Bank"
          value={String(bankSummary.total)}
          hint={`${bankSummary.mcqCount} MCQs · ${bankSummary.saqCount} SAQ/LAQ`}
        />
        <KpiCard
          icon={Layers}
          label="Active Recall Flashcards"
          value={String(flashcardCount)}
          hint="Published SM-2 study cards"
        />
        <KpiCard
          icon={BarChart3}
          label="Data Source Mode"
          value={sourceBadge.short}
          hint="Cached public catalog (5m TTL)"
        />
      </div>

      {/* Charts + Personal Telemetry */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-[var(--color-teal-700)]" />
                  IMP Topics vs. Published Lessons
                </CardTitle>
                <CardDescription>
                  Subject breakdown from the 3 uploaded BMC IMP documents
                </CardDescription>
              </div>
              <Badge variant={sourceBadge.variant}>{sourceBadge.label}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <LiveCoverageBar data={chartData} />
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {coverageResult.subjects.map((sub) => {
                const pct =
                  sub.totalExtracted > 0
                    ? Math.round((sub.completedLessons / sub.totalExtracted) * 100)
                    : 0;
                const qCount = bankSummary.bySubject[SUBJECT_ENUM_MAP[sub.subject]] ?? 0;
                return (
                  <div
                    key={sub.subject}
                    className="rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] p-3"
                  >
                    <div className="flex items-center justify-between text-xs font-semibold text-[var(--color-ink)]">
                      <span>{sub.label}</span>
                      <span>{pct}%</span>
                    </div>
                    <Progress value={pct} className="mt-2" />
                    <p className="mt-1.5 text-[10px] text-[var(--color-ink-muted)]">
                      {sub.completedLessons} published · {qCount} Qs
                    </p>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle>Personal Performance Telemetry</CardTitle>
            <CardDescription>
              {isAuthenticated
                ? "Verified activity recorded under your student account"
                : "Sign in to record and view personal learning metrics"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!isAuthenticated ? (
              <div className="flex h-64 flex-col items-center justify-center rounded-lg border border-dashed border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-6 text-center">
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  Sign in required
                </p>
                <p className="mt-1.5 max-w-xs text-xs text-[var(--color-ink-muted)]">
                  Sign in to view your topic completion, SM-2 revisions, quiz accuracy,
                  clinical case attempts, and daily study tasks.
                </p>
                <Link href="/auth/login" className="mt-4">
                  <Button variant="primary" size="sm">
                    Sign in
                  </Button>
                </Link>
              </div>
            ) : telemetryError || !telemetry ? (
              <div className="flex h-64 flex-col items-center justify-center rounded-lg border border-dashed border-amber-300 bg-[var(--color-warning-soft)] p-6 text-center">
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  Personal Metrics Temporarily Unavailable
                </p>
                <p className="mt-1.5 max-w-xs text-xs text-[var(--color-ink-muted)]">
                  We couldn&apos;t reach the database to load your personal activity. No placeholder
                  numbers are shown — please refresh shortly.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <TelemetryRow
                  icon={BookOpen}
                  label="Topics Completed / Tracked"
                  value={`${telemetry.topicsCompleted} / ${telemetry.topicsTracked}`}
                  sub={`${telemetry.totalMinutes} min logged`}
                />
                <TelemetryRow
                  icon={ClipboardCheck}
                  label="Graded Quiz Attempts"
                  value={String(telemetry.quizAttempts)}
                  sub={
                    telemetry.avgQuizPct !== null
                      ? `Average score: ${telemetry.avgQuizPct}%`
                      : "Complete a quiz in /examinations"
                  }
                />
                <TelemetryRow
                  icon={Stethoscope}
                  label="Clinical Cases Attempted"
                  value={String(telemetry.caseAttempts)}
                  sub="Cross-subject simulations"
                />
                <TelemetryRow
                  icon={RefreshCcw}
                  label="Spaced Repetition Queue"
                  value={`${telemetry.revisionsDue} due`}
                  sub={`${telemetry.revisionsTotal} topics scheduled total`}
                />
                <TelemetryRow
                  icon={CalendarCheck}
                  label="Study Plan Tasks"
                  value={`${telemetry.studyTasksDone} / ${telemetry.studyTasksTotal}`}
                  sub="Completed in Study Planner"
                />

                <div className="flex flex-wrap gap-2 pt-2">
                  <Link href="/revision" className="flex-1">
                    <Button variant="secondary" size="sm" className="w-full justify-between">
                      Revision Centre
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                  <Link href="/dashboard#study-plan" className="flex-1">
                    <Button variant="outline" size="sm" className="w-full justify-between">
                      Study Planner
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}

function KpiCard({
  icon: Icon,
  label,
  value,
  hint,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-[var(--color-ink-muted)]">
            {label}
          </span>
          <Icon className="h-4 w-4 text-[var(--color-teal-700)]" />
        </div>
        <p className="mt-2 font-display text-2xl font-bold text-[var(--color-navy-900)] dark:text-white">
          {value}
        </p>
        <p className="mt-0.5 text-[11px] text-[var(--color-ink-muted)]">{hint}</p>
      </CardContent>
    </Card>
  );
}

function TelemetryRow({
  icon: Icon,
  label,
  value,
  sub,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] px-3.5 py-2.5">
      <div className="flex items-center gap-2.5">
        <Icon className="h-4 w-4 shrink-0 text-[var(--color-teal-700)]" />
        <div>
          <p className="text-xs font-medium text-[var(--color-ink)]">{label}</p>
          <p className="text-[10px] text-[var(--color-ink-muted)]">{sub}</p>
        </div>
      </div>
      <span className="font-display text-sm font-bold text-[var(--color-navy-900)] dark:text-white">
        {value}
      </span>
    </div>
  );
}
