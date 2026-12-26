import { PrismaClient } from "@prisma/client";
import { ALL_3STAR_PATH } from "./phase3-lessons/all-3star-path";
import { ALL_3STAR_PHARM_A } from "./phase3-lessons/all-3star-pharm-a";
import { ALL_3STAR_PHARM_B } from "./phase3-lessons/all-3star-pharm-b";
import { ALL_3STAR_MICRO } from "./phase3-lessons/all-3star-micro";
import type { Phase3LessonSeed } from "./phase3-lessons/types";

const prisma = new PrismaClient();

const ALL_3STAR: Phase3LessonSeed[] = [
  ...ALL_3STAR_PATH,
  ...ALL_3STAR_PHARM_A,
  ...ALL_3STAR_PHARM_B,
  ...ALL_3STAR_MICRO,
];

async function seedOne(lesson: Phase3LessonSeed): Promise<boolean> {
  const dbTopics = await prisma.topic.findMany({
    where: {
      slug: lesson.topicSlug,
      chapter: { unit: { subject: { slug: lesson.subject } } },
    },
    select: {
      id: true,
      chapter: { select: { unit: { select: { subjectId: true } } } },
    },
    orderBy: [{ impPriorityStars: { sort: "desc", nulls: "last" } }],
  });

  if (dbTopics.length === 0) {
    console.warn(`  ! MISSING SLUG: ${lesson.subject} / ${lesson.topicSlug}`);
    return false;
  }

  for (const dbTopic of dbTopics) {
    const subjectId = dbTopic.chapter.unit.subjectId;

    await prisma.topic.update({
      where: { id: dbTopic.id },
      data: {
        summary: lesson.summary,
        estimatedMinutes: lesson.estimatedMinutes,
        reviewStatus: "PUBLISHED",
        hasQuestions: true,
        publishedAt: new Date(),
      },
    });

    await prisma.topicSection.deleteMany({ where: { topicId: dbTopic.id } });
    for (let i = 0; i < lesson.sections.length; i++) {
      const s = lesson.sections[i];
      await prisma.topicSection.create({
        data: {
          topicId: dbTopic.id,
          sectionKey: s.sectionKey,
          heading: s.heading,
          contentMd: s.contentMd,
          sourceOrigin: "IMP_CORE",
          sortOrder: i + 1,
        },
      });
    }

    await prisma.question.deleteMany({
      where: { topicId: dbTopic.id, provenanceLabel: "MedLearn Original Practice" },
    });

    for (const mcq of lesson.mcqs) {
      await prisma.question.create({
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

    await prisma.question.create({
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

    await prisma.flashcard.deleteMany({ where: { topicId: dbTopic.id } });
    for (const fc of lesson.flashcards) {
      await prisma.flashcard.create({
        data: {
          topicId: dbTopic.id,
          front: fc.front,
          back: fc.back,
          hint: fc.hint ?? null,
        },
      });
    }
  }

  return true;
}

async function main() {
  console.log(`Seeding ${ALL_3STAR.length} 3-star IMP lessons across all 3 subjects...`);
  let ok = 0;
  let miss = 0;
  for (const lesson of ALL_3STAR) {
    const done = await seedOne(lesson);
    if (done) ok += 1;
    else miss += 1;
  }
  console.log(`Done! Seeded: ${ok} | Missing slugs: ${miss}`);
}

main()
  .catch((err) => {
    console.error("Seed 3-star failed:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
