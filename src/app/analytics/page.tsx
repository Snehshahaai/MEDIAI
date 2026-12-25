import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Clock,
  Repeat2,
  Flame,
  Award,
  Target,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  BookOpen,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import {
  WeeklyStudyChart,
  ExamScoreTrendChart,
} from "@/components/analytics/study-analytics-charts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { auth } from "@/lib/auth";
import {
  getStudentAnalyticsReport,
  formatStudyDuration,
} from "@/services/progress-analytics-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Progress Analytics",
  description:
    "Deep analysis of your daily study hours, revisions completed, subject completion ETA, exam marks trend, and weak vs strong topics.",
};

export default async function AnalyticsPage() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    redirect("/auth/login");
  }

  const report = await getStudentAnalyticsReport(userId).catch((err) => {
    console.error("[analytics] failed to load report:", err);
    return null;
  });

  if (!report) {
    return (
      <AppShell
        title="Progress Analytics"
        subtitle="Real study hours, revision activity, exam marks, and subject completion forecasts."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Analytics" }]}
      >
        <Card>
          <CardContent className="py-12 text-center text-sm text-[var(--color-ink-muted)]">
            Analytics are temporarily unavailable. Please refresh shortly.
          </CardContent>
        </Card>
      </AppShell>
    );
  }

  return (
    <AppShell
      title="Progress Analytics"
      subtitle={`Personal learning analysis across ${report.overall.totalPublished} published IMP lessons · Daily goal: ${formatStudyDuration(report.dailyTargetMinutes)}/day.`}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Analytics" }]}
    >
      {/* Top 6-Card Personal KPI Strip */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        <KpiCard
          icon={Clock}
          label="Learned Today"
          value={formatStudyDuration(report.todayMinutes)}
          hint={`${Math.min(100, Math.round((report.todayMinutes / Math.max(1, report.dailyTargetMinutes)) * 100))}% of daily goal`}
        />
        <KpiCard
          icon={BarChart3}
          label="This Week"
          value={formatStudyDuration(report.weekMinutes)}
          hint={`Total: ${formatStudyDuration(report.totalMinutes)}`}
        />
        <KpiCard
          icon={Repeat2}
          label="Revisions Today"
          value={String(report.todayRevisionsDone)}
          hint={`${report.revisionsDue} due right now`}
        />
        <KpiCard
          icon={Flame}
          label="Study Streak"
          value={`${report.streakDays}d`}
          hint="Consecutive active days"
        />
        <KpiCard
          icon={Award}
          label="Avg Exam Marks"
          value={report.examSummary.avgPct !== null ? `${report.examSummary.avgPct}%` : "—"}
          hint={
            report.examSummary.bestPct !== null
              ? `Best: ${report.examSummary.bestPct}% (${report.examSummary.attempts} taken)`
              : "No exams yet"
          }
        />
        <KpiCard
          icon={Target}
          label="Overall ETA"
          value={`~${report.overall.estDaysToFinish}d`}
          hint={`${formatStudyDuration(report.overall.remainingEstMinutes)} left`}
        />
      </div>

      {/* Charts Row */}
      <div className="mb-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2 font-display text-lg font-semibold">
                  <Clock className="h-4 w-4 text-[var(--color-teal-600)]" />
                  Daily Study Hours (Last 7 Days)
                </CardTitle>
                <CardDescription>
                  Dashed line shows your {report.dailyTargetMinutes} min daily target
                </CardDescription>
              </div>
              <Badge variant="teal">{formatStudyDuration(report.weekMinutes)}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <WeeklyStudyChart
              data={report.weeklyTrend}
              dailyTargetMinutes={report.dailyTargetMinutes}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <div>
                <CardTitle className="flex items-center gap-2 font-display text-lg font-semibold">
                  <TrendingUp className="h-4 w-4 text-[var(--color-teal-600)]" />
                  Exam Score Trend
                </CardTitle>
                <CardDescription>
                  Percentage score across your last {report.examSummary.trend.length} submitted exams
                </CardDescription>
              </div>
              <Badge variant="outline">
                {report.examSummary.attempts} Attempt{report.examSummary.attempts === 1 ? "" : "s"}
              </Badge>
            </div>
          </CardHeader>
          <CardContent>
            <ExamScoreTrendChart data={report.examSummary.trend} />
          </CardContent>
        </Card>
      </div>

      {/* Subject Progress & ETA Forecast Table */}
      <Card className="mb-6">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 font-display text-lg font-semibold">
                <BookOpen className="h-4 w-4 text-[var(--color-teal-600)]" />
                Subject Completion &amp; Time Forecast
              </CardTitle>
              <CardDescription>
                Shows how much you have completed, time spent so far, and projected days left at {report.dailyTargetMinutes} min/day
              </CardDescription>
            </div>
            <Link href="/profile">
              <Button variant="outline" size="sm">
                Adjust Daily Goal
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--color-border)] font-mono text-[10.5px] uppercase tracking-[0.07em] text-[var(--color-ink-muted)]">
                  <th className="py-2.5 pr-4">Subject</th>
                  <th className="py-2.5 px-3">Completed</th>
                  <th className="py-2.5 px-3 w-44">Progress</th>
                  <th className="py-2.5 px-3">Time Spent</th>
                  <th className="py-2.5 px-3">Est. Time Left</th>
                  <th className="py-2.5 pl-3">Projected Finish</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)] tabular-nums">
                {report.subjects.map((s) => (
                  <tr key={s.subject} className="hover:bg-[var(--color-canvas-alt)]/35">
                    <td className="py-3.5 pr-4">
                      <Link
                        href={`/${s.subject}`}
                        className="font-semibold text-[var(--color-ink)] hover:text-[var(--color-teal-600)]"
                      >
                        {s.name}
                      </Link>
                    </td>
                    <td className="py-3.5 px-3 text-[var(--color-ink-secondary)]">
                      {s.completedTopics} / {s.totalPublished}
                      {s.inProgressTopics > 0 && (
                        <span className="ml-1.5 text-[10.5px] text-[var(--color-ink-muted)]">
                          ({s.inProgressTopics} active)
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2">
                        <Progress value={s.completionPct} />
                        <span className="font-mono text-[11px] font-semibold w-9 text-right">
                          {s.completionPct}%
                        </span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 font-mono text-[var(--color-ink)]">
                      {formatStudyDuration(s.minutesSpent)}
                    </td>
                    <td className="py-3.5 px-3 font-mono text-[var(--color-ink-secondary)]">
                      {formatStudyDuration(s.remainingEstMinutes)}
                    </td>
                    <td className="py-3.5 pl-3">
                      <Badge variant={s.estDaysToFinish === 0 ? "success" : "secondary"}>
                        {s.estDaysToFinish === 0
                          ? "Completed"
                          : `~${s.estDaysToFinish} day${s.estDaysToFinish === 1 ? "" : "s"}`}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Weak vs Strong Topics + Recommendations */}
      <div className="mb-6 grid gap-6 lg:grid-cols-3">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 font-display text-base font-semibold">
              <AlertTriangle className="h-4 w-4 text-[var(--color-warning)]" />
              Needs Attention (Weak Topics)
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {report.weakTopics.length === 0 ? (
              <p className="text-xs text-[var(--color-ink-muted)]">
                No weak topics flagged yet — take exams or rate flashcards to surface gaps.
              </p>
            ) : (
              report.weakTopics.map((item) => (
                <Link
                  key={item.topicId}
                  href={item.href}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/45 p-2.5 text-xs transition-colors hover:border-[var(--color-gold-200)]"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[var(--color-ink)]">
                      {item.title}
                    </p>
                    <p className="text-[10.5px] text-[var(--color-ink-muted)]">
                      {item.subjectName} · {item.reason}
                    </p>
                  </div>
                  <Badge variant="warning" className="shrink-0">
                    {item.metricLabel}
                  </Badge>
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 font-display text-base font-semibold">
              <CheckCircle2 className="h-4 w-4 text-[var(--color-teal-600)]" />
              Strong Completed Topics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {report.strongTopics.length === 0 ? (
              <p className="text-xs text-[var(--color-ink-muted)]">
                Mark topics complete after studying to build your mastery list.
              </p>
            ) : (
              report.strongTopics.map((item) => (
                <Link
                  key={item.topicId}
                  href={item.href}
                  className="flex items-center justify-between gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/45 p-2.5 text-xs transition-colors hover:border-[var(--color-gold-200)]"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-[var(--color-ink)]">
                      {item.title}
                    </p>
                    <p className="text-[10.5px] text-[var(--color-ink-muted)]">
                      {item.subjectName}
                    </p>
                  </div>
                  <Badge variant="teal" className="shrink-0">
                    {item.metricLabel}
                  </Badge>
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="font-display text-base font-semibold">
              Recommended Next Actions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {report.recommendations.map((rec) => (
              <p
                key={rec}
                className="flex items-start gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/45 p-2.5 text-xs leading-relaxed text-[var(--color-ink-secondary)]"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-teal-500)]" />
                <span>{rec}</span>
              </p>
            ))}
            <Link href="/examinations" className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[var(--color-teal-600)] hover:underline">
              Open Examination Centre
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Exam Marks Table */}
      <Card>
        <CardHeader>
          <CardTitle className="font-display text-lg font-semibold">
            Recent Exam Marks History
          </CardTitle>
          <CardDescription>
            Latest server-graded mock tests, topic quizzes, and practice sessions
          </CardDescription>
        </CardHeader>
        <CardContent>
          {report.examSummary.recent.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[var(--color-border-strong)] p-6 text-center text-xs text-[var(--color-ink-muted)]">
              No exam marks recorded yet. Start a timed mock test to track your scores over time.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[540px] text-left text-xs">
                <thead>
                  <tr className="border-b border-[var(--color-border)] font-mono text-[10.5px] uppercase tracking-[0.07em] text-[var(--color-ink-muted)]">
                    <th className="py-2 pr-3">Attempt</th>
                    <th className="py-2 px-3">Date</th>
                    <th className="py-2 px-3">Mode</th>
                    <th className="py-2 px-3">Marks</th>
                    <th className="py-2 pl-3">Percentage</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)] tabular-nums">
                  {report.examSummary.recent.map((row) => (
                    <tr key={row.attemptId}>
                      <td className="py-2.5 pr-3 font-mono font-semibold text-[var(--color-ink)]">
                        {row.label}
                      </td>
                      <td className="py-2.5 px-3 text-[var(--color-ink-secondary)]">
                        {row.dateLabel}
                      </td>
                      <td className="py-2.5 px-3">{row.mode}</td>
                      <td className="py-2.5 px-3 font-mono">
                        {row.score} / {row.maxScore}
                      </td>
                      <td className="py-2.5 pl-3">
                        <Badge
                          variant={row.pct >= 75 ? "success" : row.pct >= 50 ? "teal" : "warning"}
                        >
                          {row.pct}%
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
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
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[var(--color-ink-muted)]">
            {label}
          </span>
          <Icon className="h-4 w-4 shrink-0 text-[var(--color-teal-600)]" />
        </div>
        <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink)] tabular-nums">
          {value}
        </p>
        <p className="mt-0.5 text-[11px] text-[var(--color-ink-muted)]">{hint}</p>
      </CardContent>
    </Card>
  );
}
