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
  BookMarked,
  FlaskConical,
  Stethoscope,
  ClipboardCheck,
  AlertCircle,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { SubjectUnitChart } from "@/components/dashboard/coverage-chart";
import { StudyPlannerWidget } from "@/components/dashboard/study-planner-widget";
import { BookmarksWidget } from "@/components/dashboard/bookmarks-widget";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { SUBJECT_LIST } from "@/lib/academic-config";
import { getImpCoverageSummary } from "@/services/content-service";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Student Dashboard",
  description:
    "Your personalised MBBS Second-Year dashboard covering Pathology, Pharmacology, Microbiology, IMP priorities, and study planning.",
};

const SUBJECT_ICONS = {
  pathology: Microscope,
  pharmacology: Pill,
  microbiology: Bug,
};

export default async function DashboardPage() {
  const [session, coverageResult] = await Promise.all([
    auth(),
    getImpCoverageSummary(),
  ]);
  const dbReady = isDatabaseConfigured();
  const isAuthenticated = Boolean(session?.user?.id);
  if (!isAuthenticated) {
    redirect("/auth/login");
  }

  let userTrackedTopics = 0;
  let userTimeMins = 0;
  let userRevisionDue = 0;
  let userMetricsError = false;
  if (isAuthenticated && session?.user?.id && dbReady) {
    try {
      const [progressAgg, dueCount] = await Promise.all([
        prisma.learningProgress.aggregate({
          where: { userId: session.user.id },
          _sum: { timeSpentSecs: true },
          _count: { _all: true },
        }),
        prisma.revisionSchedule.count({
          where: { userId: session.user.id, nextDueAt: { lte: new Date() } },
        }),
      ]);
      userTrackedTopics = progressAgg._count._all;
      userTimeMins = Math.round((progressAgg._sum.timeSpentSecs ?? 0) / 60);
      userRevisionDue = dueCount;
    } catch (err) {
      console.error("[dashboard] failed to load user metrics:", err);
      userMetricsError = true;
    }
  }

  const coverageByKey = new Map(coverageResult.subjects.map((s) => [s.subject, s]));
  const totalExtracted = coverageResult.subjects.reduce((a, s) => a + s.totalExtracted, 0);
  const totalPublished = coverageResult.subjects.reduce((a, s) => a + s.completedLessons, 0);
  const sourceHint =
    coverageResult.sourceMode === "POSTGRES_LIVE"
      ? "Live PostgreSQL catalog"
      : coverageResult.sourceMode === "EXTRACTED_MANIFESTS"
        ? "Extracted IMP manifest fallback"
        : "Catalog baseline";

  const userName = session?.user?.name || "MBBS Explorer";

  return (
    <AppShell
      title={isAuthenticated ? `Welcome back, ${userName}` : "Student Dashboard"}
      subtitle={
        isAuthenticated
          ? "Track your IMP-first progress, daily study plan, revision queue, and exam readiness."
          : "Public preview dashboard — browse the full academic structure freely. Sign in to save personal progress and study plans."
      }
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

      {/* Welcome Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
        <MetricCard
          icon={Target}
          label="Published IMP Lessons"
          value={`${totalPublished} / ${totalExtracted}`}
          hint={sourceHint}
        />
        <MetricCard
          icon={Flame}
          label="Revisions Due Today"
          value={!isAuthenticated ? "—" : userMetricsError ? "Unavailable" : String(userRevisionDue)}
          hint={
            !isAuthenticated
              ? "Sign in to track"
              : userMetricsError
                ? "Database temporarily unavailable"
                : "SM-2 spaced repetition"
          }
        />
        <MetricCard
          icon={Clock}
          label="Recorded Learning Time"
          value={!isAuthenticated ? "—" : userMetricsError ? "Unavailable" : `${userTimeMins} min`}
          hint={
            !isAuthenticated
              ? "Live PostgreSQL tracking"
              : userMetricsError
                ? "Database temporarily unavailable"
                : `${userTrackedTopics} tracked topic${userTrackedTopics === 1 ? "" : "s"}`
          }
        />
        <MetricCard
          icon={BookMarked}
          label="IMP-First Units"
          value={String(SUBJECT_LIST.reduce((acc, s) => acc + s.units.length, 0))}
          hint="Across 3 MBBS subjects"
        />
      </div>

      {/* Subject Overview Cards */}
      <div className="mb-6">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold tracking-tight text-[var(--color-ink)]">
            Subject Overview (IMP-First)
          </h2>
          <Link
            href="/resources#imp-coverage"
            className="text-xs font-semibold text-[var(--color-teal-700)] hover:underline"
          >
            View IMP Coverage Dashboard
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {SUBJECT_LIST.map((subject) => {
            const Icon = SUBJECT_ICONS[subject.key];
            const coverage = coverageByKey.get(subject.key);
            const total = coverage?.totalExtracted ?? 0;
            const published = coverage?.completedLessons ?? 0;
            const pct = total > 0 ? Math.round((published / total) * 100) : 0;
            return (
              <Card key={subject.key} className="flex flex-col">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-9 w-9 items-center justify-center rounded-lg border ${subject.borderClass} ${subject.softBgClass} ${subject.textAccentClass}`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <Badge variant={subject.key}>{subject.units.length} Units</Badge>
                  </div>
                  <CardTitle className="mt-3 text-lg">{subject.name}</CardTitle>
                  <CardDescription className="text-xs">
                    {subject.primaryImpDoc}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto space-y-3">
                  <div>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="text-[var(--color-ink-muted)]">
                        Published IMP lessons
                      </span>
                      <span className="font-semibold text-[var(--color-ink)]">
                        {published} / {total}
                      </span>
                    </div>
                    <Progress value={pct} />
                  </div>
                  <p className="text-[11px] text-[var(--color-ink-muted)]">
                    {coverage?.statusNote ?? "Subject coverage unavailable."}
                  </p>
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
        {/* Left: Analytics & IMP Priority */}
        <div className="lg:col-span-7 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between gap-2">
                <div>
                  <CardTitle>Configured IMP-First Units by Subject</CardTitle>
                  <CardDescription>
                    Structural syllabus blueprint organized around the three BMC GMC IMP documents
                  </CardDescription>
                </div>
                <Badge variant="secondary">Live Config</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <SubjectUnitChart />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>Priority IMP Topics Queue</CardTitle>
                <Badge
                  variant={
                    totalPublished > 0
                      ? "success"
                      : totalExtracted > 0
                        ? "teal"
                        : "warning"
                  }
                >
                  <AlertCircle className="h-3 w-3" />
                  {totalPublished > 0
                    ? "Live Catalog"
                    : totalExtracted > 0
                      ? "Drafts Extracted"
                      : "Catalog Ready"}
                </Badge>
              </div>
              <CardDescription>
                Topics ranked by original star priority markings from the three uploaded IMP documents.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {totalExtracted > 0 ? (
                <div className="space-y-3">
                  <div className="grid gap-3 sm:grid-cols-3">
                    {coverageResult.subjects.map((sub) => (
                      <div
                        key={sub.subject}
                        className="rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] p-3"
                      >
                        <p className="text-xs font-semibold text-[var(--color-ink)]">
                          {sub.label}
                        </p>
                        <p className="mt-1 font-display text-lg font-bold text-[var(--color-ink)] tabular-nums">
                          {sub.completedLessons}
                          <span className="text-xs font-normal text-[var(--color-ink-muted)]">
                            {" "}/ {sub.totalExtracted}
                          </span>
                        </p>
                        <p className="mt-0.5 text-[10px] text-[var(--color-ink-muted)]">
                          {sub.pendingVerification} pending review
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Link href="/revision">
                      <Button variant="secondary" size="sm">
                        Open Revision Centre
                      </Button>
                    </Link>
                    <Link href="/resources#imp-coverage">
                      <Button variant="outline" size="sm">
                        IMP Coverage Dashboard
                      </Button>
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-6 text-center">
                  <p className="text-sm font-semibold text-[var(--color-ink)]">
                    No IMP topics indexed yet
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-ink-muted)] max-w-md mx-auto">
                    Add authorised IMP and textbook PDFs inside the source repository to populate the live curriculum index.
                  </p>
                  <Link href="/resources#imp-coverage" className="mt-4 inline-block">
                    <Button variant="secondary" size="sm">
                      Open Academic Sources
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right: Study Plan, Bookmarks, Quick Studio */}
        <div className="lg:col-span-5 space-y-6">
          <Card id="study-plan">
            <CardHeader>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 text-[var(--color-teal-700)]" />
                <CardTitle>Today&apos;s Study Plan</CardTitle>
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
                <Bookmark className="h-4 w-4 text-[var(--color-gold-600)]" />
                <CardTitle>Bookmarks &amp; Quick Links</CardTitle>
              </div>
              <CardDescription>
                Your pinned IMP lessons plus direct links to practical labs &amp; exams
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <BookmarksWidget />
              <div className="space-y-2 border-t border-[var(--color-border)] pt-3">
                {[
                  { label: "3D Interactive Learning Studio", href: "/interactive?tool=cell3d", icon: Target },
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
                        <Icon className="h-4 w-4 text-[var(--color-teal-700)]" />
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
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[var(--color-ink-muted)]">
            {label}
          </span>
          <Icon className="h-4 w-4 text-[var(--color-teal-600)]" />
        </div>
        <p className="mt-2.5 font-display text-2xl font-bold tracking-[-0.03em] text-[var(--color-ink)] tabular-nums">
          {value}
        </p>
        <p className="mt-1 text-[11px] text-[var(--color-ink-muted)]">{hint}</p>
      </CardContent>
    </Card>
  );
}
