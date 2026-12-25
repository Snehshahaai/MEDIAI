import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { computeNextRevision } from "@/lib/spaced-repetition";
import { checkRateLimit } from "@/lib/rate-limit";

const reviewSchema = z.object({
  topicId: z.string().trim().min(1).max(64),
  rating: z.enum(["AGAIN", "HARD", "GOOD", "EASY"]),
});

export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Sign in with a free account to save spaced repetition schedules." },
      { status: 401 }
    );
  }
  const rate = checkRateLimit(`rev:u:${userId}`, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many reviews. Retry in ${rate.retryAfterSecs}s.` },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSecs) } }
    );
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid review payload." }, { status: 400 });
  }

  const { topicId, rating } = parsed.data;

  try {
    const topic = await prisma.topic.findFirst({
      where: { id: topicId, reviewStatus: "PUBLISHED" },
      select: { id: true },
    });
    if (!topic) {
      return NextResponse.json({ error: "Published topic not found." }, { status: 404 });
    }

    const saved = await prisma.$transaction(async (tx) => {
      const existing = await tx.revisionSchedule.findUnique({
        where: { userId_topicId: { userId, topicId } },
        select: { intervalDays: true, easeFactor: true, repetitions: true },
      });

      const next = computeNextRevision(
        existing ?? { intervalDays: 1, easeFactor: 2.5, repetitions: 0 },
        rating
      );

      return tx.revisionSchedule.upsert({
        where: { userId_topicId: { userId, topicId } },
        update: {
          intervalDays: next.intervalDays,
          easeFactor: next.easeFactor,
          repetitions: next.repetitions,
          nextDueAt: next.nextDueAt,
          lastReviewed: new Date(),
        },
        create: {
          userId,
          topicId,
          intervalDays: next.intervalDays,
          easeFactor: next.easeFactor,
          repetitions: next.repetitions,
          nextDueAt: next.nextDueAt,
          lastReviewed: new Date(),
        },
        select: { intervalDays: true, easeFactor: true, repetitions: true, nextDueAt: true },
      });
    });

    return NextResponse.json(saved);
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2003") {
      return NextResponse.json({ error: "Topic not found." }, { status: 404 });
    }
    console.error("[revision/review] failed:", err);
    return NextResponse.json(
      { error: "Unable to save spaced repetition schedule right now." },
      { status: 500 }
    );
  }
}
