import { unstable_cache } from "next/cache";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { ACADEMIC_CACHE_TAG } from "@/services/content-service";
import { SUBJECT_LIST } from "@/lib/academic-config";
import type { SubjectKey } from "@/types/academic";

const getSubjectCatalogStats = unstable_cache(
  async () => {
    if (!isDatabaseConfigured()) return [];
    const rows = await prisma.$queryRaw<
      {
        slug: string;
        total_published: bigint;
        total_est_mins: bigint;
      }[]
    >`
      SELECT
        s.slug,
        COUNT(t.id) AS total_published,
        COALESCE(SUM(t."estimatedMinutes"), 0) AS total_est_mins
      FROM "Subject" s
      LEFT JOIN "Unit" u ON u."subjectId" = s.id
      LEFT JOIN "Chapter" c ON c."unitId" = u.id
      LEFT JOIN "Topic" t
        ON t."chapterId" = c.id
        AND t."reviewStatus" = 'PUBLISHED'
      GROUP BY s.slug
    `;
    return rows.map((r) => ({
      slug: r.slug.toLowerCase() as SubjectKey,
      totalPublished: Number(r.total_published),
      totalEstMins: Number(r.total_est_mins),
    }));
  },
  ["subject-catalog-stats-v1"],
  { revalidate: 300, tags: [ACADEMIC_CACHE_TAG] }
);

export interface SubjectForecast {
  subject: SubjectKey;
  name: string;
  totalPublished: number;
  completedTopics: number;
  inProgressTopics: number;
  completionPct: number;
  minutesSpent: number;
  remainingEstMinutes: number;
  estDaysToFinish: number;
}

export interface DailyStudyPoint {
  dateKey: string;
  label: string;
  minutes: number;
  revisions: number;
}

export interface ExamTrendPoint {
  attemptId: string;
  label: string;
  dateLabel: string;
  mode: string;
  score: number;
  maxScore: number;
  pct: number;
}

export interface TopicInsightItem {
  topicId: string;
  title: string;
  href: string;
  subjectName: string;
  reason: string;
  metricLabel: string;
}

export interface StudentAnalyticsReport {
  dailyTargetMinutes: number;
  todayMinutes: number;
  weekMinutes: number;
  totalMinutes: number;
  todayRevisionsDone: number;
  revisionsDue: number;
  streakDays: number;
  overall: {
    completedTopics: number;
    inProgressTopics: number;
    totalPublished: number;
    completionPct: number;
    remainingEstMinutes: number;
    estDaysToFinish: number;
  };
  subjects: SubjectForecast[];
  weeklyTrend: DailyStudyPoint[];
  examSummary: {
    attempts: number;
    avgPct: number | null;
    bestPct: number | null;
    trend: ExamTrendPoint[];
    recent: ExamTrendPoint[];
  };
  weakTopics: TopicInsightItem[];
  strongTopics: TopicInsightItem[];
  recommendations: string[];
}

function toUtcDateKey(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function formatDayShort(date: Date): string {
  return date.toLocaleDateString("en-US", { weekday: "short", timeZone: "UTC" });
}

export function formatStudyDuration(totalMinutes: number): string {
  if (totalMinutes <= 0) return "0m";
  if (totalMinutes < 60) return `${totalMinutes}m`;
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return mins > 0 ? `${hrs}h ${mins}m` : `${hrs}h`;
}

export function computeConsecutiveStreak(activeDateKeys: Set<string>, today = new Date()): number {
  let streak = 0;
  const cursor = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  // Allow streak to continue if user studied yesterday even if not yet today
  if (!activeDateKeys.has(toUtcDateKey(cursor))) {
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  while (activeDateKeys.has(toUtcDateKey(cursor))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

/**
 * Pure helper computing honest days-to-finish based on remaining topic minutes
 * divided by the student's configured daily study target.
 */
export function estimateDaysToFinish(
  remainingMinutes: number,
  dailyTargetMinutes: number
): number {
  if (remainingMinutes <= 0) return 0;
  const safeTarget = Math.max(15, dailyTargetMinutes);
  return Math.ceil(remainingMinutes / safeTarget);
}

export async function getStudentAnalyticsReport(
  userId: string
): Promise<StudentAnalyticsReport | null> {
  if (!isDatabaseConfigured()) return null;

  const now = new Date();
  const startOfToday = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
  const sevenDaysAgo = new Date(startOfToday.getTime() - 6 * 86_400_000);
  const sixtyDaysAgo = new Date(startOfToday.getTime() - 60 * 86_400_000);

  const [
    user,
    subjectCatalogRows,
    userProgressRows,
    recentSessions,
    revisionRows,
    quizAttempts,
    wrongAnswersByTopic,
  ] = await Promise.all([
    prisma.user.findUnique({
      where: { id: userId },
      select: { dailyTargetMinutes: true },
    }),
    getSubjectCatalogStats(),
    prisma.learningProgress.findMany({
      where: { userId, topic: { reviewStatus: "PUBLISHED" } },
      select: {
        topicId: true,
        status: true,
        timeSpentSecs: true,
        lastVisitedAt: true,
        completedAt: true,
        topic: {
          select: {
            slug: true,
            title: true,
            estimatedMinutes: true,
            chapter: {
              select: {
                unit: {
                  select: {
                    subject: { select: { slug: true, name: true } },
                  },
                },
              },
            },
          },
        },
      },
    }),
    prisma.studySession.findMany({
      where: { userId, startedAt: { gte: sixtyDaysAgo } },
      select: { startedAt: true, durationSecs: true },
    }),
    prisma.revisionSchedule.findMany({
      where: { userId, topic: { reviewStatus: "PUBLISHED" } },
      select: {
        topicId: true,
        nextDueAt: true,
        lastReviewed: true,
        topic: {
          select: {
            slug: true,
            title: true,
            chapter: {
              select: {
                unit: { select: { subject: { select: { slug: true, name: true } } } },
              },
            },
          },
        },
      },
    }),
    prisma.quizAttempt.findMany({
      where: {
        userId,
        submittedAt: { not: null },
        score: { not: null },
        maxScore: { gt: 0 },
      },
      orderBy: { submittedAt: "desc" },
      take: 25,
      select: {
        id: true,
        mode: true,
        score: true,
        maxScore: true,
        submittedAt: true,
      },
    }),
    prisma.studentAnswer.findMany({
      where: {
        quizAttempt: { userId },
        isCorrect: false,
      },
      take: 200,
      select: {
        question: {
          select: {
            topicId: true,
            topic: {
              select: {
                slug: true,
                title: true,
                reviewStatus: true,
                chapter: {
                  select: {
                    unit: { select: { subject: { select: { slug: true, name: true } } } },
                  },
                },
              },
            },
          },
        },
      },
    }),
  ]);

  const dailyTargetMinutes = user?.dailyTargetMinutes ?? 90;

  // Build 7-day rolling buckets
  const dayBuckets = new Map<string, DailyStudyPoint>();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(startOfToday.getTime() - i * 86_400_000);
    const key = toUtcDateKey(d);
    dayBuckets.set(key, {
      dateKey: key,
      label: formatDayShort(d),
      minutes: 0,
      revisions: 0,
    });
  }

  const activeDateKeys = new Set<string>();
  const todayKey = toUtcDateKey(startOfToday);
  let todaySecs = 0;
  let weekSecs = 0;
  let sessionTotalSecs = 0;

  for (const s of recentSessions) {
    const key = toUtcDateKey(s.startedAt);
    activeDateKeys.add(key);
    sessionTotalSecs += s.durationSecs;
    if (key === todayKey) todaySecs += s.durationSecs;
    if (s.startedAt >= sevenDaysAgo) weekSecs += s.durationSecs;
    const bucket = dayBuckets.get(key);
    if (bucket) bucket.minutes += Math.round(s.durationSecs / 60);
  }

  let todayRevisionsDone = 0;
  let revisionsDue = 0;
  for (const r of revisionRows) {
    if (r.nextDueAt <= now) revisionsDue += 1;
    if (r.lastReviewed) {
      const rKey = toUtcDateKey(r.lastReviewed);
      activeDateKeys.add(rKey);
      if (rKey === todayKey) todayRevisionsDone += 1;
      const bucket = dayBuckets.get(rKey);
      if (bucket) bucket.revisions += 1;
    }
  }

  // Subject progress & ETA calculation
  const catalogBySlug = new Map(
    subjectCatalogRows.map((row) => [
      row.slug,
      {
        totalPublished: row.totalPublished,
        totalEstMins: row.totalEstMins,
      },
    ])
  );

  const completedCountBySubj = new Map<SubjectKey, number>();
  const inProgCountBySubj = new Map<SubjectKey, number>();
  const secsSpentBySubj = new Map<SubjectKey, number>();
  const completedEstMinsBySubj = new Map<SubjectKey, number>();
  let progressTotalSecs = 0;

  for (const lp of userProgressRows) {
    const subjKey = lp.topic.chapter.unit.subject.slug.toLowerCase() as SubjectKey;
    progressTotalSecs += lp.timeSpentSecs;
    secsSpentBySubj.set(subjKey, (secsSpentBySubj.get(subjKey) ?? 0) + lp.timeSpentSecs);
    activeDateKeys.add(toUtcDateKey(lp.lastVisitedAt));
    if (lp.status === "COMPLETED") {
      completedCountBySubj.set(subjKey, (completedCountBySubj.get(subjKey) ?? 0) + 1);
      completedEstMinsBySubj.set(
        subjKey,
        (completedEstMinsBySubj.get(subjKey) ?? 0) + lp.topic.estimatedMinutes
      );
      if (lp.completedAt) activeDateKeys.add(toUtcDateKey(lp.completedAt));
    } else if (lp.status === "IN_PROGRESS" || lp.status === "NEEDS_REVISION") {
      inProgCountBySubj.set(subjKey, (inProgCountBySubj.get(subjKey) ?? 0) + 1);
    }
  }

  const subjects: SubjectForecast[] = SUBJECT_LIST.map((meta) => {
    const cat = catalogBySlug.get(meta.key) ?? { totalPublished: 0, totalEstMins: 0 };
    const completed = completedCountBySubj.get(meta.key) ?? 0;
    const inProg = inProgCountBySubj.get(meta.key) ?? 0;
    const minsSpent = Math.round((secsSpentBySubj.get(meta.key) ?? 0) / 60);
    const doneEst = completedEstMinsBySubj.get(meta.key) ?? 0;
    const remainingEstMinutes = Math.max(0, cat.totalEstMins - doneEst);
    const completionPct =
      cat.totalPublished > 0 ? Math.round((completed / cat.totalPublished) * 100) : 0;

    return {
      subject: meta.key,
      name: meta.name,
      totalPublished: cat.totalPublished,
      completedTopics: completed,
      inProgressTopics: inProg,
      completionPct,
      minutesSpent: minsSpent,
      remainingEstMinutes,
      estDaysToFinish: estimateDaysToFinish(remainingEstMinutes, dailyTargetMinutes),
    };
  });

  const totalPublished = subjects.reduce((a, s) => a + s.totalPublished, 0);
  const completedTopics = subjects.reduce((a, s) => a + s.completedTopics, 0);
  const inProgressTopics = subjects.reduce((a, s) => a + s.inProgressTopics, 0);
  const remainingEstMinutes = subjects.reduce((a, s) => a + s.remainingEstMinutes, 0);

  // Exam marks trend & summary
  const formattedAttempts: ExamTrendPoint[] = quizAttempts.map((a, idx) => {
    const score = a.score ?? 0;
    const maxScore = a.maxScore ?? 1;
    const pct = Math.round((score / maxScore) * 100);
    const dt = a.submittedAt ?? now;
    return {
      attemptId: a.id,
      label: `#${quizAttempts.length - idx}`,
      dateLabel: dt.toLocaleDateString("en-IN", { day: "numeric", month: "short" }),
      mode: a.mode.replace("_", " "),
      score,
      maxScore,
      pct,
    };
  });

  const avgPct =
    formattedAttempts.length > 0
      ? Math.round(formattedAttempts.reduce((sum, a) => sum + a.pct, 0) / formattedAttempts.length)
      : null;
  const bestPct =
    formattedAttempts.length > 0
      ? Math.max(...formattedAttempts.map((a) => a.pct))
      : null;

  // Weak topics (ranked by wrong answers + NEEDS_REVISION + overdue)
  const wrongMap = new Map<
    string,
    { count: number; title: string; href: string; subjectName: string }
  >();
  for (const ans of wrongAnswersByTopic) {
    const t = ans.question.topic;
    const topicId = ans.question.topicId;
    if (!topicId || !t || t.reviewStatus !== "PUBLISHED") continue;
    const subjSlug = t.chapter.unit.subject.slug.toLowerCase();
    const prev = wrongMap.get(topicId);
    if (prev) {
      prev.count += 1;
    } else {
      wrongMap.set(topicId, {
        count: 1,
        title: t.title,
        href: `/${subjSlug}/${t.slug}`,
        subjectName: t.chapter.unit.subject.name,
      });
    }
  }

  const weakTopics: TopicInsightItem[] = [];
  const seenWeak = new Set<string>();

  for (const [topicId, info] of [...wrongMap.entries()].sort((a, b) => b[1].count - a[1].count).slice(0, 5)) {
    seenWeak.add(topicId);
    weakTopics.push({
      topicId,
      title: info.title,
      href: info.href,
      subjectName: info.subjectName,
      reason: "Missed exam questions",
      metricLabel: `${info.count} wrong`,
    });
  }

  for (const lp of userProgressRows) {
    if (weakTopics.length >= 6) break;
    if (lp.status === "NEEDS_REVISION" && !seenWeak.has(lp.topicId)) {
      const subjSlug = lp.topic.chapter.unit.subject.slug.toLowerCase();
      seenWeak.add(lp.topicId);
      weakTopics.push({
        topicId: lp.topicId,
        title: lp.topic.title,
        href: `/${subjSlug}/${lp.topic.slug}`,
        subjectName: lp.topic.chapter.unit.subject.name,
        reason: "Marked needs revision",
        metricLabel: "Flagged",
      });
    }
  }

  for (const rev of revisionRows) {
    if (weakTopics.length >= 6) break;
    if (rev.nextDueAt <= now && !seenWeak.has(rev.topicId)) {
      const subjSlug = rev.topic.chapter.unit.subject.slug.toLowerCase();
      seenWeak.add(rev.topicId);
      weakTopics.push({
        topicId: rev.topicId,
        title: rev.topic.title,
        href: `/${subjSlug}/${rev.topic.slug}`,
        subjectName: rev.topic.chapter.unit.subject.name,
        reason: "Spaced repetition due",
        metricLabel: "Due now",
      });
    }
  }

  const strongTopics: TopicInsightItem[] = userProgressRows
    .filter((lp) => lp.status === "COMPLETED" && !wrongMap.has(lp.topicId))
    .slice(0, 5)
    .map((lp) => {
      const subjSlug = lp.topic.chapter.unit.subject.slug.toLowerCase();
      return {
        topicId: lp.topicId,
        title: lp.topic.title,
        href: `/${subjSlug}/${lp.topic.slug}`,
        subjectName: lp.topic.chapter.unit.subject.name,
        reason: "Completed with zero missed Qs",
        metricLabel: `${Math.max(1, Math.round(lp.timeSpentSecs / 60))}m`,
      };
    });

  // Actionable study recommendations
  const recommendations: string[] = [];
  const todayMinutes = Math.round(todaySecs / 60);
  if (todayMinutes < dailyTargetMinutes) {
    recommendations.push(
      `Study ${dailyTargetMinutes - todayMinutes} more minutes today to hit your ${dailyTargetMinutes} min daily goal.`
    );
  } else {
    recommendations.push(`Daily study goal reached (${formatStudyDuration(todayMinutes)} logged today). Great consistency!`);
  }
  if (revisionsDue > 0) {
    recommendations.push(
      `Clear ${revisionsDue} due spaced-repetition card${revisionsDue === 1 ? "" : "s"} in the Revision Centre before starting new chapters.`
    );
  }
  if (weakTopics.length > 0) {
    recommendations.push(
      `Prioritise "${weakTopics[0].title}" (${weakTopics[0].subjectName}) — ${weakTopics[0].reason.toLowerCase()}.`
    );
  }
  const behindSubject = [...subjects]
    .filter((s) => s.totalPublished > 0)
    .sort((a, b) => a.completionPct - b.completionPct)[0];
  if (behindSubject && behindSubject.completionPct < 100) {
    recommendations.push(
      `${behindSubject.name} is your lowest completion subject (${behindSubject.completionPct}% done, ~${formatStudyDuration(behindSubject.remainingEstMinutes)} left).`
    );
  }
  if (formattedAttempts.length === 0) {
    recommendations.push(
      "Take your first timed mock test in the Examination Centre to unlock score trends and weak-topic detection."
    );
  }

  return {
    dailyTargetMinutes,
    todayMinutes,
    weekMinutes: Math.round(weekSecs / 60),
    totalMinutes: Math.round(Math.max(progressTotalSecs, sessionTotalSecs) / 60),
    todayRevisionsDone,
    revisionsDue,
    streakDays: computeConsecutiveStreak(activeDateKeys, now),
    overall: {
      completedTopics,
      inProgressTopics,
      totalPublished,
      completionPct: totalPublished > 0 ? Math.round((completedTopics / totalPublished) * 100) : 0,
      remainingEstMinutes,
      estDaysToFinish: estimateDaysToFinish(remainingEstMinutes, dailyTargetMinutes),
    },
    subjects,
    weeklyTrend: [...dayBuckets.values()],
    examSummary: {
      attempts: formattedAttempts.length,
      avgPct,
      bestPct,
      trend: [...formattedAttempts].slice(0, 10).reverse(),
      recent: formattedAttempts.slice(0, 8),
    },
    weakTopics,
    strongTopics,
    recommendations,
  };
}
