import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

const updateProfileSchema = z.object({
  name: z.string().trim().min(2).max(80).optional(),
  college: z.string().trim().min(2).max(120).optional(),
  academicYear: z.string().trim().min(2).max(60).optional(),
  dailyTargetMinutes: z.number().int().min(15).max(720).optional(),
  examTargetDate: z.string().trim().nullable().optional(),
});

export async function GET() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Authentication required.", authenticated: false, profile: null },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not configured.", authenticated: true, profile: null },
      { status: 503, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  try {
    const profile = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        college: true,
        academicYear: true,
        dailyTargetMinutes: true,
        examTargetDate: true,
        createdAt: true,
      },
    });

    return NextResponse.json(
      {
        authenticated: true,
        profile: profile
          ? {
              ...profile,
              examTargetDate: profile.examTargetDate
                ? profile.examTargetDate.toISOString().slice(0, 10)
                : null,
              createdAt: profile.createdAt.toISOString(),
            }
          : null,
      },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (err) {
    console.error("[profile GET] failed:", err);
    return NextResponse.json(
      { error: "Unable to load profile.", authenticated: true, profile: null },
      { status: 500, headers: { "Cache-Control": "private, no-store" } }
    );
  }
}

export async function PATCH(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  const rate = checkRateLimit(`profile:u:${userId}`, 20, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many profile updates. Retry in ${rate.retryAfterSecs}s.` },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSecs) } }
    );
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const parsed = updateProfileSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid profile update payload." }, { status: 400 });
  }

  let parsedExamDate: Date | null | undefined = undefined;
  if (parsed.data.examTargetDate === null || parsed.data.examTargetDate === "") {
    parsedExamDate = null;
  } else if (typeof parsed.data.examTargetDate === "string") {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(parsed.data.examTargetDate)) {
      return NextResponse.json({ error: "Invalid exam target date format (YYYY-MM-DD)." }, { status: 400 });
    }
    const dt = new Date(`${parsed.data.examTargetDate}T00:00:00.000Z`);
    if (
      Number.isNaN(dt.getTime()) ||
      dt.toISOString().slice(0, 10) !== parsed.data.examTargetDate
    ) {
      return NextResponse.json({ error: "Exam target date is not a valid calendar date." }, { status: 400 });
    }
    parsedExamDate = dt;
  }

  try {
    const updated = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(parsed.data.name !== undefined ? { name: parsed.data.name } : {}),
        ...(parsed.data.college !== undefined ? { college: parsed.data.college } : {}),
        ...(parsed.data.academicYear !== undefined ? { academicYear: parsed.data.academicYear } : {}),
        ...(parsed.data.dailyTargetMinutes !== undefined
          ? { dailyTargetMinutes: parsed.data.dailyTargetMinutes }
          : {}),
        ...(parsedExamDate !== undefined ? { examTargetDate: parsedExamDate } : {}),
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        college: true,
        academicYear: true,
        dailyTargetMinutes: true,
        examTargetDate: true,
      },
    });

    return NextResponse.json({
      profile: {
        ...updated,
        examTargetDate: updated.examTargetDate
          ? updated.examTargetDate.toISOString().slice(0, 10)
          : null,
      },
    });
  } catch (err) {
    console.error("[profile PATCH] failed:", err);
    return NextResponse.json({ error: "Unable to save profile settings." }, { status: 500 });
  }
}
