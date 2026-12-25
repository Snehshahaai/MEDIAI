import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

const idSchema = z.string().trim().min(1).max(64);

const createSchema = z.object({
  title: z.string().trim().min(2).max(140),
  taskType: z.enum(["CHAPTER", "REVISION", "QUIZ", "PRACTICAL", "CLINICAL_CASE"]).default("CHAPTER"),
  targetMins: z.number().int().min(5).max(360).default(30),
  subjectSlug: z.enum(["PATHOLOGY", "PHARMACOLOGY", "MICROBIOLOGY"]).optional(),
});

const patchSchema = z.object({
  id: idSchema,
  isCompleted: z.boolean(),
});

export async function GET() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Authentication required.", authenticated: false, tasks: [] },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not configured.", authenticated: true, tasks: [] },
      { status: 503, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  try {
    const tasks = await prisma.studyPlan.findMany({
      where: { userId },
      select: {
        id: true,
        title: true,
        taskType: true,
        targetDate: true,
        targetMins: true,
        isCompleted: true,
        subjectSlug: true,
      },
      orderBy: [{ isCompleted: "asc" }, { targetDate: "asc" }, { createdAt: "desc" }],
      take: 25,
    });

    return NextResponse.json(
      { authenticated: true, tasks },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (err) {
    console.error("[study-plan GET] failed:", err);
    return NextResponse.json(
      { error: "Unable to load study tasks.", authenticated: true, tasks: [] },
      { status: 500, headers: { "Cache-Control": "private, no-store" } }
    );
  }
}

export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Sign in to create study plans." }, { status: 401 });
  }
  const rate = checkRateLimit(`studyplan:u:${userId}`, 40, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Retry in ${rate.retryAfterSecs}s.` },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSecs) } }
    );
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid study task payload." }, { status: 400 });
  }

  try {
    const task = await prisma.studyPlan.create({
      data: {
        userId,
        title: parsed.data.title,
        taskType: parsed.data.taskType,
        targetDate: new Date(),
        targetMins: parsed.data.targetMins,
        subjectSlug: parsed.data.subjectSlug ?? null,
      },
      select: {
        id: true,
        title: true,
        taskType: true,
        targetDate: true,
        targetMins: true,
        isCompleted: true,
        subjectSlug: true,
      },
    });

    return NextResponse.json({ task }, { status: 201 });
  } catch (err) {
    console.error("[study-plan POST] failed:", err);
    return NextResponse.json({ error: "Unable to save study task." }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid update payload." }, { status: 400 });
  }

  try {
    const updated = await prisma.studyPlan.updateMany({
      where: { id: parsed.data.id, userId },
      data: { isCompleted: parsed.data.isCompleted },
    });

    if (updated.count === 0) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[study-plan PATCH] failed:", err);
    return NextResponse.json({ error: "Unable to update study task." }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const { searchParams } = new URL(req.url);
  const parsedId = idSchema.safeParse(searchParams.get("id"));
  if (!parsedId.success) {
    return NextResponse.json({ error: "Valid id required" }, { status: 400 });
  }

  try {
    const deleted = await prisma.studyPlan.deleteMany({
      where: { id: parsedId.data, userId },
    });

    if (deleted.count === 0) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[study-plan DELETE] failed:", err);
    return NextResponse.json({ error: "Unable to delete study task." }, { status: 500 });
  }
}
