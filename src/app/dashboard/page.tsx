import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  Microscope,
  Pill,
  Bug,
  CalendarDays,
  Bookmark,
  Clock,
  Target,
  Flame,
  Info,
  Repeat2,
  FlaskConical,
  Stethoscope,
  ClipboardCheck,
  Award,
  TrendingUp,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { StudyPlannerWidget } from "@/components/dashboard/study-planner-widget";
import { BookmarksWidget } from "@/components/dashboard/bookmarks-widget";
import { WeeklyStudyChart } from "@/components/analytics/study-analytics-charts";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SUBJECT_LIST } from "@/lib/academic-config";
import { isDatabaseConfigured } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import {
  getStudentAnalyticsReport,
  formatStudyDuration,
} from "@/services/progress-analytics-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Student Dashboard",
  description:
    "Track daily study hours, revisions completed, subject progress, estimated time to finish, exam marks, and study plans.",
};

const SUBJECT_ICONS = {
  pathology: Microscope,
  pharmacology: Pill,
  microbiology: Bug,
};

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    redirect("/auth/login");
  }

  const dbReady = isDatabaseConfigured();
  const report = dbReady
    ? await getStudentAnalyticsReport(userId).catch((err) => {
        console.error("[dashboard] analytics load failed:", err);
        return null;
      })
    : null;

  const userName = session?.user?.name || "MBBS Explorer";
  const subjectMap = new Map((report?.subjects ?? []).map((s) => [s.subject, s]));

  return (
    <AppShell
      title={`Welcome back, ${userName}`}
      subtitle="Track your daily study hours, revisions completed today, subject completion ETA, and exam readiness."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Dashboard" }]}
    >
      {!dbReady && (
        <div className="mb-6 flex items-start gap-3 rounded-[var(--radius-bento)] border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-warning)]" />
          <p className="text-xs leading-relaxed text-[var(--color-ink-secondary)]">
            Database connection is temporarily unavailable. Please try again shortly.
          </p>
        </div>
      )}

      {/* Today's Real Learning Snapshot */}
      <div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <MetricCard
          icon={Clock}
          label="Learned Today"
          value={report ? formatStudyDuration(report.todayMinutes) : "—"}
          hint={
            report
              ? `Goal: ${formatStudyDuration(report.dailyTargetMinutes)}/day · ${formatStudyDuration(report.weekMinutes)} this week`
              : "Unavailable"
          }
        />
        <MetricCard
          icon={Repeat2}
          label="Revisions Today"
          value={report ? String(report.todayRevisionsDone) : "—"}
          hint={
            report
              ? `${report.revisionsDue} due now in queue`
              : "Unavailable"
          }
        />
        <MetricCard
          icon={Flame}
          label="Study Streak"
          value={report ? `${report.streakDays}d` : "—"}
          hint="Consecutive active days"
        />
        <MetricCard
          icon={Award}
          label="Avg Exam Score"
          value={report?.examSummary.avgPct !== null && report?.examSummary.avgPct !== undefined ? `${report.examSummary.avgPct}%` : "—"}
          hint={
            report
              ? `${report.examSummary.attempts} attempt${report.examSummary.attempts === 1 ? "" : "s"}`
              : "Take your first exam"
          }
        />
        <MetricCard
          icon={Target}
          label="Est. Time Left"
          value={report ? formatStudyDuration(report.overall.remainingEstMinutes) : "—"}
          hint={
            report
              ? `~${report.overall.estDaysToFinish} days at daily goal`
              : "Based on daily target"
          }
        />
      </div>

      {/* Subject Overview with Real Completion %, Time Spent & ETA */}
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="font-display text-xl font-semibold tracking-tight text-[var(--color-ink)]">
            Subject Progress &amp; Completion Forecast
          </h2>
          <Link
            href="/analytics"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-teal-600)] hover:underline"
          >
            Full Progress Analysis
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {SUBJECT_LIST.map((subject) => {
            const Icon = SUBJECT_ICONS[subject.key];
            const stats = subjectMap.get(subject.key);
            const completed = stats?.completedTopics ?? 0;
            const total = stats?.totalPublished ?? 0;
            const pct = stats?.completionPct ?? 0;
            const spent = stats ? formatStudyDuration(stats.minutesSpent) : "0m";
            const left = stats ? formatStudyDuration(stats.remainingEstMinutes) : "—";
            const days = stats?.estDaysToFinish ?? 0;

            return (
              <Card key={subject.key} className="flex flex-col">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-xl border ${subject.borderClass} ${subject.softBgClass} ${subject.textAccentClass}`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <Badge variant={subject.key}>{pct}% Done</Badge>
                  </div>
                  <CardTitle className="mt-3 font-display text-lg font-semibold">
                    {subject.name}
                  </CardTitle>
                  <CardDescription className="text-xs">
                    {completed} of {total} IMP lessons completed
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto space-y-3">
                  <Progress value={pct} />
                  <div className="grid grid-cols-2 gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/45 p-2.5 text-[11px] tabular-nums">
                    <div>
                      <p className="font-mono text-[9.5px] uppercase text-[var(--color-ink-muted)]">
                        Spent
                      </p>
                      <p className="font-semibold text-[var(--color-ink)]">{spent}</p>
                    </div>
                    <div>
                      <p className="font-mono text-[9.5px] uppercase text-[var(--color-ink-muted)]">
                        Remaining
                      </p>
                      <p className="font-semibold text-[var(--color-ink)]">
                        {left} {days > 0 ? `(~${days}d)` : ""}
                      </p>
                    </div>
                  </div>
                  <Link href={subject.href} className="block pt-1">
                    <Button variant="outline" size="sm" className="w-full justify-between">
                      Continue {subject.name}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left: Weekly Study Hours + Actionable Recommendations */}
        <div className="lg:col-span-7 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <CardTitle className="flex items-center gap-2 font-display text-lg font-semibold">
                    <TrendingUp className="h-4 w-4 text-[var(--color-teal-600)]" />
                    Last 7 Days Study Time
                  </CardTitle>
                  <CardDescription>
                    Active minutes logged across lessons (dashed line = your{" "}
                    {report?.dailyTargetMinutes ?? 90} min daily goal)
                  </CardDescription>
                </div>
                <Badge variant="teal">
                  {report ? formatStudyDuration(report.totalMinutes) : "0m"} total
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              {report ? (
                <WeeklyStudyChart
                  data={report.weeklyTrend}
                  dailyTargetMinutes={report.dailyTargetMinutes}
                />
              ) : (
                <div className="flex h-60 items-center justify-center rounded-xl border border-dashed border-[var(--color-border-strong)] text-xs text-[var(--color-ink-muted)]">
                  Start reading a lesson to see your daily study time here.
                </div>
              )}
            </CardContent>
          </Card>

          {report && report.recommendations.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="font-display text-lg font-semibold">
                  Smart Study Insights
                </CardTitle>
                <CardDescription>
                  Personalised next steps computed from your real progress, exams, and revisions.
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-2.5">
                {report.recommendations.map((rec) => (
                  <div
                    key={rec}
                    className="flex items-start gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/45 p-3 text-xs leading-relaxed text-[var(--color-ink-secondary)]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-teal-500)]" />
                    <span>{rec}</span>
                  </div>
                ))}
                <div className="pt-2 flex flex-wrap gap-2">
                  <Link href="/analytics">
                    <Button variant="primary" size="sm" className="rounded-xl">
                      Open Full Progress Analysis
                    </Button>
                  </Link>
                  <Link href="/revision">
                    <Button variant="outline" size="sm" className="rounded-xl">
                      Open Revision Queue ({report.revisionsDue})
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Right: Study Plan, Bookmarks & Quick Studio */}
        <div className="lg:col-span-5 space-y-6">
          <Card id="study-plan">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-[var(--color-teal-600)]" />
                <CardTitle className="font-display text-lg font-semibold">
                  Today&apos;s Study Plan
                </CardTitle>
              </div>
              <CardDescription>
                Planned chapters, revisions, quizzes, and virtual practicals
              </CardDescription>
            </CardHeader>
            <CardContent>
              <StudyPlannerWidget />
            </CardContent>
          </Card>

          <Card id="bookmarks">
            <CardHeader>
              <div className="flex items-center gap-2">
                <Bookmark className="h-4 w-4 text-[var(--color-teal-600)]" />
                <CardTitle className="font-display text-lg font-semibold">
                  Bookmarks &amp; Quick Links
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <BookmarksWidget />
              <div className="space-y-2 border-t border-[var(--color-border)] pt-3">
                {[
                  { label: "3D Interactive Learning Studio", href: "/interactive?tool=rbc3d", icon: Target },
                  { label: "Virtual Practical Laboratory", href: "/practicals", icon: FlaskConical },
                  { label: "Clinical Case Study Centre", href: "/clinical-cases", icon: Stethoscope },
                  { label: "Examination & Mistake Notebook", href: "/examinations", icon: ClipboardCheck },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className="flex items-center justify-between rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/55 px-3.5 py-2.5 text-sm font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-gold-200)] hover:bg-[var(--color-teal-50)]"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Icon className="h-4 w-4 text-[var(--color-teal-600)]" />
                        {item.label}
                      </span>
                      <ArrowRight className="h-4 w-4 text-[var(--color-ink-muted)]" />
                    </Link>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}

function MetricCard({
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
      <CardContent className="p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[var(--color-ink-muted)]">
            {label}
          </span>
          <Icon className="h-4 w-4 shrink-0 text-[var(--color-teal-600)]" />
        </div>
        <p className="mt-2 font-display text-2xl font-semibold tracking-[-0.02em] text-[var(--color-ink)] tabular-nums">
          {value}
        </p>
        <p className="mt-1 text-[11px] text-[var(--color-ink-muted)] leading-snug">
          {hint}
        </p>
      </CardContent>
    </Card>
  );
}
