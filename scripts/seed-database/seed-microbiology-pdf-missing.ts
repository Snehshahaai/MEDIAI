import { PrismaClient } from "@prisma/client";
import { MISSING_MICRO_CASES, type MissingMicroTopicSeed } from "./phase3-lessons/micro-pdf-missing-cases";
import { MISSING_MICRO_AETCOM } from "./phase3-lessons/micro-pdf-missing-aetcom";

const prisma = new PrismaClient();

const ALL_MISSING: MissingMicroTopicSeed[] = [
  ...MISSING_MICRO_CASES,
  ...MISSING_MICRO_AETCOM,
];

async function upsertTopic(
  subjectId: string,
  unitIdsBySlug: Map<string, string>,
  seed: MissingMicroTopicSeed,
  sortOrder: number
) {
  const unitId = unitIdsBySlug.get(seed.unitSlug);
  if (!unitId) {
    throw new Error(`Unit not found for slug: ${seed.unitSlug}`);
  }

  const chapter = await prisma.chapter.upsert({
    where: {
      unitId_slug: { unitId, slug: seed.chapterSlug },
    },
    update: {
      title: seed.chapterTitle,
      sourceOrigin: "IMP_CORE",
      status: "PUBLISHED",
    },
    create: {
      unitId,
      slug: seed.chapterSlug,
      title: seed.chapterTitle,
      summary: `Topics extracted verbatim from the uploaded Microbiology IMP PDF (${seed.chapterTitle}).`,
      sourceOrigin: "IMP_CORE",
      status: "PUBLISHED",
      sortOrder: seed.unitSlug === "general-microbiology-imps" ? 20 : 15,
    },
    select: { id: true },
  });

  const priorityStatus = seed.impPriorityStars ? "VERIFIED_STARS" : "UNMARKED";

  const topic = await prisma.topic.upsert({
    where: {
      chapterId_slug: { chapterId: chapter.id, slug: seed.slug },
    },
    update: {
      title: seed.title,
      originalImpName: seed.originalImpName,
      summary: seed.summary,
      impPriorityStars: seed.impPriorityStars,
      impPriorityStatus: priorityStatus,
      mappingStatus: "MAPPED",
      reviewStatus: "PUBLISHED",
      hasQuestions: true,
      estimatedMinutes: seed.estimatedMinutes,
      sortOrder,
      publishedAt: new Date(),
    },
    create: {
      chapterId: chapter.id,
      slug: seed.slug,
      title: seed.title,
      originalImpName: seed.originalImpName,
      summary: seed.summary,
      sourceOrigin: "IMP_CORE",
      impPriorityStars: seed.impPriorityStars,
      impPriorityStatus: priorityStatus,
      mappingStatus: "MAPPED",
      reviewStatus: "PUBLISHED",
      hasQuestions: true,
      estimatedMinutes: seed.estimatedMinutes,
      sortOrder,
      publishedAt: new Date(),
    },
    select: { id: true },
  });

  await prisma.importantTopic.upsert({
    where: { topicId: topic.id },
    update: {
      subjectId,
      rawHeading: seed.originalImpName,
      normalizedTitle: seed.title,
      sectionLabel: seed.chapterTitle,
      starCount: seed.impPriorityStars,
      priorityStatus,
      extractionPage: seed.extractionPage,
      sourceDocument: "LATEST Microbiology Imps_260831_201256.pdf",
      requiresReview: false,
    },
    create: {
      subjectId,
      topicId: topic.id,
      rawHeading: seed.originalImpName,
      normalizedTitle: seed.title,
      sectionLabel: seed.chapterTitle,
      starCount: seed.impPriorityStars,
      priorityStatus,
      extractionPage: seed.extractionPage,
      sourceDocument: "LATEST Microbiology Imps_260831_201256.pdf",
      requiresReview: false,
    },
  });

  await prisma.topicSection.deleteMany({ where: { topicId: topic.id } });
  for (let i = 0; i < seed.sections.length; i++) {
    const s = seed.sections[i];
    await prisma.topicSection.create({
      data: {
        topicId: topic.id,
        sectionKey: s.sectionKey,
        heading: s.heading,
        contentMd: s.contentMd,
        sourceOrigin: "IMP_CORE",
        sortOrder: i + 1,
      },
    });
  }

  await prisma.question.deleteMany({
    where: { topicId: topic.id, provenanceLabel: "MedLearn Original Practice" },
  });

  const labels = ["A", "B", "C", "D"] as const;
  for (const mcq of seed.mcqs) {
    await prisma.question.create({
      data: {
        subjectId,
        topicId: topic.id,
        type: "MCQ",
        difficulty: mcq.difficulty,
        stem: mcq.stem,
        explanation: mcq.explanation,
        marks: 1,
        provenanceLabel: "MedLearn Original Practice",
        provenanceVerified: true,
        status: "PUBLISHED",
        options: {
          create: mcq.options.map((text, idx) => ({
            label: labels[idx],
            text,
            isCorrect: idx === mcq.correctIdx,
            explanation:
              idx === mcq.correctIdx
                ? mcq.explanation
                : "Incorrect — review the diagnostic and clinical pearls above.",
          })),
        },
      },
    });
  }

  await prisma.question.create({
    data: {
      subjectId,
      topicId: topic.id,
      type: "SAQ",
      difficulty: "INTERMEDIATE",
      stem: seed.saq.stem,
      explanation: "Structured university-style short answer outline.",
      modelAnswerOutline: seed.saq.modelAnswerOutline,
      marks: seed.saq.marks,
      provenanceLabel: "MedLearn Original Practice",
      provenanceVerified: true,
      status: "PUBLISHED",
    },
  });

  await prisma.flashcard.deleteMany({ where: { topicId: topic.id } });
  for (const [front, back] of seed.flashcards) {
    await prisma.flashcard.create({
      data: {
        topicId: topic.id,
        front,
        back,
      },
    });
  }
}

async function main() {
  const subject = await prisma.subject.findUnique({
    where: { slug: "MICROBIOLOGY" },
    include: { units: { select: { id: true, slug: true } } },
  });
  if (!subject) throw new Error("MICROBIOLOGY subject not found");

  const unitIdsBySlug = new Map(subject.units.map((u) => [u.slug, u.id]));
  console.log(`Seeding ${ALL_MISSING.length} missing Microbiology PDF topics (22 Cases + 10 AETCOM)...`);

  let i = 0;
  for (const seed of ALL_MISSING) {
    i += 1;
    await upsertTopic(subject.id, unitIdsBySlug, seed, i);
  }

  console.log(`Done! Upserted & PUBLISHED: ${i} topics.`);
}

main()
  .catch((err) => {
    console.error("Failed seeding missing Microbiology PDF topics:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
