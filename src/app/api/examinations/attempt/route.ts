import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { checkRateLimit, getClientIpKey } from "@/lib/rate-limit";

const examConfigSchema = z
  .object({
    subject: z.string().trim().max(32).optional(),
    type: z.string().trim().max(24).optional(),
    difficulty: z.string().trim().max(24).optional(),
    limit: z.number().int().min(1).max(100).optional(),
    durationMins: z.number().int().min(1).max(300).optional(),
    topicSlug: z.string().trim().max(160).optional(),
  })
  .strict();

const submitSchema = z.object({
  mode: z.enum(["PRACTICE", "MOCK_EXAM", "TOPIC_QUIZ"]).default("MOCK_EXAM"),
  durationSecs: z.number().int().min(0).max(86_400),
  config: examConfigSchema.optional(),
  answers: z
    .array(
      z.object({
        questionId: z.string().trim().min(1).max(64),
        selectedOptionId: z.string().trim().min(1).max(64).optional(),
        markedForReview: z.boolean().optional(),
      })
    )
    .min(1)
    .max(100),
});

/**
 * Server-authoritative exam grading.
 * - Never trusts client-supplied score, maxScore, or isCorrect.
 * - Uses Question.marks from the database.
 * - Grades for both authenticated users (persisted) and guests (graded-only, not persisted).
 */
export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  const ipKey = getClientIpKey(req);

  const rate = checkRateLimit(userId ? `exam:u:${userId}` : `exam:ip:${ipKey}`, 20, 60_000);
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
  const parsed = submitSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid exam submission payload." }, { status: 400 });
  }

  // Keep comment accurate: authentication is now mandatory above
  const uniqueMap = new Map<string, { questionId: string; selectedOptionId?: string; markedForReview: boolean }>();
  for (const ans of parsed.data.answers) {
    if (!uniqueMap.has(ans.questionId)) {
      uniqueMap.set(ans.questionId, {
        questionId: ans.questionId,
        selectedOptionId: ans.selectedOptionId,
        markedForReview: Boolean(ans.markedForReview),
      });
    }
  }
  const dedupedAnswers = Array.from(uniqueMap.values());
  const questionIds = dedupedAnswers.map((a) => a.questionId);

  try {
    const dbQuestions = await prisma.question.findMany({
      where: {
        id: { in: questionIds },
        status: "PUBLISHED",
      },
      select: {
        id: true,
        marks: true,
        explanation: true,
        subject: { select: { slug: true, name: true } },
        options: {
          select: { id: true, label: true, text: true, isCorrect: true },
          orderBy: { label: "asc" },
        },
      },
    });

    if (dbQuestions.length === 0) {
      return NextResponse.json({ error: "No valid published questions found." }, { status: 404 });
    }

    const answerKey = new Map(dbQuestions.map((q) => [q.id, q]));

    let score = 0;
    let maxScore = 0;
    let correctCount = 0;
    let incorrectCount = 0;
    let unansweredCount = 0;

    const subjectStats = new Map<string, { name: string; correct: number; total: number }>();
    const gradedRows: {
      questionId: string;
      selectedOptionId: string | null;
      isCorrect: boolean | null;
      markedForReview: boolean;
    }[] = [];
    const gradedReview: {
      questionId: string;
      isCorrect: boolean;
      unanswered: boolean;
      correctOptionId: string | null;
      correctLabel: string | null;
      correctText: string | null;
      explanation: string;
    }[] = [];

    for (const ans of dedupedAnswers) {
      const q = answerKey.get(ans.questionId);
      if (!q) continue;

      const marks = Math.max(1, q.marks || 1);
      maxScore += marks;

      const validIds = new Set(q.options.map((o) => o.id));
      const correctOpt = q.options.find((o) => o.isCorrect) ?? null;
      const selectedId =
        ans.selectedOptionId && validIds.has(ans.selectedOptionId)
          ? ans.selectedOptionId
          : null;

      let isCorrect: boolean | null = null;
      if (!selectedId) {
        unansweredCount += 1;
      } else if (correctOpt) {
        isCorrect = selectedId === correctOpt.id;
        if (isCorrect) {
          score += marks;
          correctCount += 1;
        } else {
          incorrectCount += 1;
        }
      }

      const subjSlug = q.subject.slug.toLowerCase();
      const sEntry = subjectStats.get(subjSlug) ?? { name: q.subject.name, correct: 0, total: 0 };
      sEntry.total += 1;
      if (isCorrect) sEntry.correct += 1;
      subjectStats.set(subjSlug, sEntry);

      gradedRows.push({
        questionId: q.id,
        selectedOptionId: selectedId,
        isCorrect,
        markedForReview: ans.markedForReview,
      });

      gradedReview.push({
        questionId: q.id,
        isCorrect: Boolean(isCorrect),
        unanswered: !selectedId,
        correctOptionId: correctOpt?.id ?? null,
        correctLabel: correctOpt?.label ?? null,
        correctText: correctOpt?.text ?? null,
        explanation: q.explanation,
      });
    }

    const total = gradedReview.length;
    const report = {
      correct: correctCount,
      incorrect: incorrectCount,
      unanswered: unansweredCount,
      total,
      accuracyPct: total > 0 ? Math.round((correctCount / total) * 100) : 0,
      bySubject: Array.from(subjectStats.entries()).map(([subject, st]) => ({
        subject,
        name: st.name,
        correct: st.correct,
        total: st.total,
        accuracyPct: st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0,
      })),
    };

    if (!userId) {
      return NextResponse.json(
        {
          saved: false,
          score,
          maxScore,
          report,
          gradedReview,
        },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    const attempt = await prisma.quizAttempt.create({
      data: {
        userId,
        mode: parsed.data.mode,
        config: (parsed.data.config ?? {}) as object,
        score,
        maxScore,
        durationSecs: parsed.data.durationSecs,
        submittedAt: new Date(),
        answers: { create: gradedRows },
      },
      select: { id: true, score: true, maxScore: true, submittedAt: true },
    });

    return NextResponse.json(
      {
        saved: true,
        ...attempt,
        report,
        gradedReview,
      },
      { status: 201, headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (err) {
    console.error("[examinations/attempt POST] failed:", err);
    return NextResponse.json(
      { error: "Unable to grade exam attempt right now." },
      { status: 500 }
    );
  }
}
