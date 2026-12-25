import { NextResponse } from "next/server";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

// Strictly bounded response map to prevent JSONB storage bloat DoS
const attemptSchema = z.object({
  caseId: z.string().trim().min(1).max(64),
  responses: z
    .record(z.string().max(64), z.string().max(2000))
    .refine((obj) => Object.keys(obj).length <= 20, {
      message: "Too many step responses submitted.",
    }),
});

export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Sign in with a free student account to save case attempts." },
      { status: 401 }
    );
  }
  const rate = checkRateLimit(`cases:u:${userId}`, 30, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many submissions. Retry in ${rate.retryAfterSecs}s.` },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSecs) } }
    );
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const parsed = attemptSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid attempt payload." }, { status: 400 });
  }

  try {
    const clinicalCase = await prisma.clinicalCase.findFirst({
      where: { id: parsed.data.caseId, status: "PUBLISHED" },
      select: { id: true, workflowPrompts: true },
    });

    if (!clinicalCase) {
      return NextResponse.json({ error: "Published clinical case not found." }, { status: 404 });
    }

    // Server-derived completion percentage (never trust client-supplied score)
    const totalSteps = Array.isArray(clinicalCase.workflowPrompts)
      ? Math.max(1, clinicalCase.workflowPrompts.length)
      : 8;
    const completedSteps = Object.values(parsed.data.responses).filter(
      (v) => v.trim().length > 0
    ).length;
    const serverScore = Math.min(100, Math.round((completedSteps / totalSteps) * 100));

    const record = await prisma.caseAttempt.create({
      data: {
        userId,
        caseId: clinicalCase.id,
        responses: parsed.data.responses as object,
        score: serverScore,
        completedAt: new Date(),
      },
      select: { id: true, score: true, completedAt: true },
    });

    return NextResponse.json(record, { status: 201 });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2003") {
      return NextResponse.json({ error: "Clinical case not found." }, { status: 404 });
    }
    console.error("[cases/attempt POST] failed:", err);
    return NextResponse.json({ error: "Unable to save case attempt." }, { status: 500 });
  }
}
