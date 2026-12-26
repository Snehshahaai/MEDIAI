import { PrismaClient } from "@prisma/client";
import type { Phase3LessonSeed } from "./types";

/**
 * Seeds a list of Phase3LessonSeed records idempotently into PostgreSQL.
 * Uses findMany() so duplicate slugs (e.g., Pathology system + 10-marker rows)
 * are kept completely in sync, and batches inserts cleanly for speed.
 */
export async function seedLessonBatch(
  label: string,
  lessons: Phase3LessonSeed[],
  concurrency = 4
): Promise<{ seeded: number; missing: number }> {
  const prisma = new PrismaClient();
  let seeded = 0;
  let missing = 0;
  const missingList: string[] = [];

  try {
    console.log(`[${label}] Seeding ${lessons.length} lessons (concurrency=${concurrency})...`);

    const subjectRows = await prisma.subject.findMany({
      select: { id: true, slug: true },
    });
    const subjectIdBySlug = new Map(subjectRows.map((s) => [s.slug, s.id]));

    async function seedOne(lesson: Phase3LessonSeed): Promise<void> {
      const subjectId = subjectIdBySlug.get(lesson.subject);
      if (!subjectId) {
        missing += 1;
        missingList.push(`${lesson.subject}/${lesson.topicSlug} (no subject)`);
        return;
      }

      const dbTopics = await prisma.topic.findMany({
        where: {
          slug: lesson.topicSlug,
          chapter: { unit: { subjectId } },
        },
        select: { id: true },
        orderBy: [{ impPriorityStars: { sort: "desc", nulls: "last" } }],
      });

      if (dbTopics.length === 0) {
        missing += 1;
        missingList.push(`${lesson.subject}/${lesson.topicSlug}`);
        return;
      }

      for (const dbTopic of dbTopics) {
        await prisma.$transaction(async (tx) => {
          await tx.topic.update({
            where: { id: dbTopic.id },
            data: {
              summary: lesson.summary,
              estimatedMinutes: lesson.estimatedMinutes,
              reviewStatus: "PUBLISHED",
              hasQuestions: true,
              publishedAt: new Date(),
            },
          });

          await tx.topicSection.deleteMany({ where: { topicId: dbTopic.id } });
          await tx.topicSection.createMany({
            data: lesson.sections.map((s, idx) => ({
              topicId: dbTopic.id,
              sectionKey: s.sectionKey,
              heading: s.heading,
              contentMd: s.contentMd,
              sourceOrigin: "IMP_CORE",
              sortOrder: idx + 1,
            })),
          });

          await tx.question.deleteMany({
            where: { topicId: dbTopic.id, provenanceLabel: "MedLearn Original Practice" },
          });

          for (const mcq of lesson.mcqs) {
            await tx.question.create({
              data: {
                subjectId,
                topicId: dbTopic.id,
                type: "MCQ",
                difficulty: mcq.difficulty,
                stem: mcq.stem,
                explanation: mcq.explanation,
                marks: 1,
                provenanceLabel: "MedLearn Original Practice",
                provenanceVerified: true,
                status: "PUBLISHED",
                options: {
                  create: mcq.options.map((o) => ({
                    label: o.label,
                    text: o.text,
                    isCorrect: o.isCorrect,
                    explanation: o.explanation,
                  })),
                },
              },
            });
          }

          await tx.question.create({
            data: {
              subjectId,
              topicId: dbTopic.id,
              type: "SAQ",
              difficulty: "INTERMEDIATE",
              stem: lesson.saq.stem,
              explanation: "Structured university-style short answer outline.",
              modelAnswerOutline: lesson.saq.modelAnswerOutline,
              marks: lesson.saq.marks,
              provenanceLabel: "MedLearn Original Practice",
              provenanceVerified: true,
              status: "PUBLISHED",
            },
          });

          await tx.flashcard.deleteMany({ where: { topicId: dbTopic.id } });
          if (lesson.flashcards.length > 0) {
            await tx.flashcard.createMany({
              data: lesson.flashcards.map((fc) => ({
                topicId: dbTopic.id,
                front: fc.front,
                back: fc.back,
                hint: fc.hint ?? null,
              })),
            });
          }
        }, { timeout: 25000 });
      }

      seeded += 1;
    }

    for (let i = 0; i < lessons.length; i += concurrency) {
      const chunk = lessons.slice(i, i + concurrency);
      await Promise.all(chunk.map(seedOne));
    }

    if (missingList.length > 0) {
      console.warn(`[${label}] Missing slugs (${missingList.length}):`, missingList);
    }
    console.log(`[${label}] Done! Seeded: ${seeded} | Missing slugs: ${missing}`);
    return { seeded, missing };
  } finally {
    await prisma.$disconnect();
  }
}
