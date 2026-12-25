import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

const progressSchema = z.object({
  topicId: z.string().trim().min(1).max(64),
  status: z.enum(["NOT_STARTED", "IN_PROGRESS", "COMPLETED", "NEEDS_REVISION"]),
  completionPct: z.number().int().min(0).max(100).optional(),
});

export async function GET(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Authentication required.", authenticated: false, status: null },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not configured.", authenticated: true, status: null },
      { status: 503, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  const { searchParams } = new URL(req.url);
  const topicId = searchParams.get("topicId");
  if (!topicId) {
    return NextResponse.json({ error: "topicId is required" }, { status: 400 });
  }

  try {
    const record = await prisma.learningProgress.findUnique({
      where: { userId_topicId: { userId, topicId } },
      select: { status: true, completionPct: true, completedAt: true },
    });

    return NextResponse.json(
      {
        authenticated: true,
        status: record?.status ?? "NOT_STARTED",
        completionPct: record?.completionPct ?? 0,
        completedAt: record?.completedAt ?? null,
      },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (err) {
    console.error("[progress GET] failed:", err);
    return NextResponse.json({ error: "Unable to load progress." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Sign in to save your learning progress." }, { status: 401 });
  }
  const rate = checkRateLimit(`progress:u:${userId}`, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many updates. Retry in ${rate.retryAfterSecs}s.` },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSecs) } }
    );
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const parsed = progressSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid progress payload." }, { status: 400 });
  }

  const pct =
    parsed.data.completionPct ??
    (parsed.data.status === "COMPLETED" ? 100 : parsed.data.status === "IN_PROGRESS" ? 50 : 0);

  try {
    const topic = await prisma.topic.findFirst({
      where: { id: parsed.data.topicId, reviewStatus: "PUBLISHED" },
      select: { id: true },
    });
    if (!topic) {
      return NextResponse.json({ error: "Published topic not found." }, { status: 404 });
    }

    const record = await prisma.learningProgress.upsert({
      where: { userId_topicId: { userId, topicId: topic.id } },
      update: {
        status: parsed.data.status,
        completionPct: pct,
        lastVisitedAt: new Date(),
        completedAt: parsed.data.status === "COMPLETED" ? new Date() : null,
      },
      create: {
        userId,
        topicId: topic.id,
        status: parsed.data.status,
        completionPct: pct,
        completedAt: parsed.data.status === "COMPLETED" ? new Date() : null,
      },
      select: { status: true, completionPct: true, completedAt: true },
    });

    return NextResponse.json(record, { headers: { "Cache-Control": "private, no-store" } });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2003") {
      return NextResponse.json({ error: "Topic not found." }, { status: 404 });
    }
    console.error("[progress POST] failed:", err);
    return NextResponse.json({ error: "Unable to save progress." }, { status: 500 });
  }
}
