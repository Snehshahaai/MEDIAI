import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Authentication required.", authenticated: false, mistakes: [] },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not configured.", authenticated: true, mistakes: [] },
      { status: 503, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  try {
    const rows = await prisma.studentAnswer.findMany({
      where: {
        isCorrect: false,
        quizAttempt: { userId },
        question: { status: "PUBLISHED" },
      },
      select: {
        id: true,
        selectedOptionId: true,
        createdAt: true,
        question: {
          select: {
            id: true,
            stem: true,
            explanation: true,
            difficulty: true,
            subject: { select: { slug: true, name: true } },
            topic: { select: { slug: true, title: true, impPriorityStars: true } },
            options: {
              select: { id: true, label: true, text: true, isCorrect: true },
              orderBy: { label: "asc" },
            },
          },
        },
      },
      orderBy: { createdAt: "desc" },
      take: 80,
    });

    // Keep latest mistake per unique question
    const seen = new Set<string>();
    const mistakes = [];
    for (const r of rows) {
      if (seen.has(r.question.id)) continue;
      seen.add(r.question.id);
      const chosen = r.question.options.find((o) => o.id === r.selectedOptionId);
      const correct = r.question.options.find((o) => o.isCorrect);
      const subjSlug = r.question.subject.slug.toLowerCase() as
        | "pathology"
        | "pharmacology"
        | "microbiology";
      mistakes.push({
        answerId: r.id,
        questionId: r.question.id,
        stem: r.question.stem,
        explanation: r.question.explanation,
        difficulty: r.question.difficulty,
        subjectSlug: subjSlug,
        subjectName: r.question.subject.name,
        topicTitle: r.question.topic?.title ?? null,
        topicHref: r.question.topic ? `/${subjSlug}/${r.question.topic.slug}` : null,
        impPriorityStars: r.question.topic?.impPriorityStars ?? null,
        chosenLabel: chosen ? `${chosen.label}. ${chosen.text}` : "Not answered",
        correctLabel: correct ? `${correct.label}. ${correct.text}` : "—",
        missedAt: r.createdAt.toISOString(),
      });
      if (mistakes.length >= 30) break;
    }

    return NextResponse.json(
      { authenticated: true, mistakes },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (err) {
    console.error("[examinations/mistakes GET] failed:", err);
    return NextResponse.json(
      { error: "Unable to load mistake notebook.", authenticated: true, mistakes: [] },
      { status: 500, headers: { "Cache-Control": "private, no-store" } }
    );
  }
}
