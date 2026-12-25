import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

const heartbeatSchema = z.object({
  topicId: z.string().trim().min(1).max(64),
  deltaSecs: z.number().int().min(10).max(180),
  activityType: z.enum(["LESSON", "PRACTICAL", "REVISION", "INTERACTIVE"]).default("LESSON"),
});

/**
 * Records verified active study time per user in small bounded heartbeats (10–180s).
 * Updates both LearningProgress.timeSpentSecs and StudySession.durationSecs atomically.
 */
export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const rate = checkRateLimit(`study:u:${userId}`, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many heartbeats. Retry in ${rate.retryAfterSecs}s.` },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSecs) } }
    );
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const parsed = heartbeatSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid study heartbeat payload." }, { status: 400 });
  }

  const { topicId, deltaSecs, activityType } = parsed.data;

  try {
    const now = new Date();
    const tenMinsAgo = new Date(now.getTime() - 10 * 60_000);

    const result = await prisma.$transaction(async (tx) => {
      const topic = await tx.topic.findFirst({
        where: { id: topicId, reviewStatus: "PUBLISHED" },
        select: { id: true },
      });
      if (!topic) return null;

      const existingProgress = await tx.learningProgress.findUnique({
        where: { userId_topicId: { userId, topicId: topic.id } },
        select: { id: true, status: true, timeSpentSecs: true },
      });

      const progress = existingProgress
        ? await tx.learningProgress.update({
            where: { id: existingProgress.id },
            data: {
              timeSpentSecs: { increment: deltaSecs },
              lastVisitedAt: now,
              ...(existingProgress.status === "NOT_STARTED"
                ? { status: "IN_PROGRESS", completionPct: 25 }
                : {}),
            },
            select: { timeSpentSecs: true },
          })
        : await tx.learningProgress.create({
            data: {
              userId,
              topicId: topic.id,
              status: "IN_PROGRESS",
              completionPct: 25,
              timeSpentSecs: deltaSecs,
              lastVisitedAt: now,
            },
            select: { timeSpentSecs: true },
          });

      // Merge consecutive heartbeats into one rolling StudySession row (within 10 min)
      const recentSession = await tx.studySession.findFirst({
        where: {
          userId,
          activityType,
          startedAt: { gte: tenMinsAgo },
        },
        orderBy: { startedAt: "desc" },
        select: { id: true },
      });

      if (recentSession) {
        await tx.studySession.update({
          where: { id: recentSession.id },
          data: {
            durationSecs: { increment: deltaSecs },
            endedAt: now,
          },
        });
      } else {
        await tx.studySession.create({
          data: {
            userId,
            activityType,
            startedAt: now,
            endedAt: now,
            durationSecs: deltaSecs,
          },
        });
      }

      return { topicTimeSecs: progress.timeSpentSecs };
    });

    if (!result) {
      return NextResponse.json({ error: "Published topic not found." }, { status: 404 });
    }

    return NextResponse.json(result, {
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch (err) {
    console.error("[study-session POST] failed:", err);
    return NextResponse.json({ error: "Unable to record study time." }, { status: 500 });
  }
}
