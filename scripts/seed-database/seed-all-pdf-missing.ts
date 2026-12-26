import { PrismaClient } from "@prisma/client";
import { PATH_SYLLABUS_MISSING, type ExtraTopicSeed } from "./phase3-lessons/path-syllabus-missing";
import { PHARM_CASES_SYLLABUS_MISSING } from "./phase3-lessons/pharm-cases-syllabus-missing";

const prisma = new PrismaClient();
const ALL_EXTRA: ExtraTopicSeed[] = [...PATH_SYLLABUS_MISSING, ...PHARM_CASES_SYLLABUS_MISSING];

async function upsertExtra(
  subjectIdBySlug: Map<string, string>,
  unitIdByKey: Map<string, string>,
  seed: ExtraTopicSeed,
  sortOrder: number
) {
  const subjectId = subjectIdBySlug.get(seed.subject);
  if (!subjectId) throw new Error(`Missing subject: ${seed.subject}`);
  const unitId = unitIdByKey.get(`${seed.subject}:${seed.unitSlug}`);
  if (!unitId) throw new Error(`Missing unit: ${seed.subject}:${seed.unitSlug}`);

  const chapter = await prisma.chapter.upsert({
    where: { unitId_slug: { unitId, slug: seed.chapterSlug } },
    update: { title: seed.chapterTitle, sourceOrigin: "IMP_CORE", status: "PUBLISHED" },
    create: {
      unitId,
      slug: seed.chapterSlug,
      title: seed.chapterTitle,
      summary: `Topics extracted directly from the uploaded official ${seed.subject} IMP & syllabus PDF.`,
      sourceOrigin: "IMP_CORE",
      status: "PUBLISHED",
      sortOrder: 30,
    },
    select: { id: true },
  });

  const topic = await prisma.topic.upsert({
    where: { chapterId_slug: { chapterId: chapter.id, slug: seed.slug } },
    update: {
      title: seed.title,
      originalImpName: seed.originalImpName,
      summary: seed.summary,
      impPriorityStars: null,
      impPriorityStatus: "UNMARKED",
      mappingStatus: "MAPPED",
      reviewStatus: "PUBLISHED",
      hasQuestions: true,
      estimatedMinutes: 8,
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
      impPriorityStars: null,
      impPriorityStatus: "UNMARKED",
      mappingStatus: "MAPPED",
      reviewStatus: "PUBLISHED",
      hasQuestions: true,
      estimatedMinutes: 8,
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
      starCount: null,
      priorityStatus: "UNMARKED",
      extractionPage: seed.extractionPage,
      sourceDocument: seed.sourceDocument,
      requiresReview: false,
    },
    create: {
      subjectId,
      topicId: topic.id,
      rawHeading: seed.originalImpName,
      normalizedTitle: seed.title,
      sectionLabel: seed.chapterTitle,
      starCount: null,
      priorityStatus: "UNMARKED",
      extractionPage: seed.extractionPage,
      sourceDocument: seed.sourceDocument,
      requiresReview: false,
    },
  });

  await prisma.topicSection.deleteMany({ where: { topicId: topic.id } });
  await prisma.topicSection.create({
    data: {
      topicId: topic.id,
      sectionKey: "core_notes",
      heading: seed.heading,
      contentMd: seed.md,
      sourceOrigin: "IMP_CORE",
      sortOrder: 1,
    },
  });

  await prisma.question.deleteMany({
    where: { topicId: topic.id, provenanceLabel: "MedLearn Original Practice" },
  });

  const labels = ["A", "B", "C", "D"] as const;
  await prisma.question.create({
    data: {
      subjectId,
      topicId: topic.id,
      type: "MCQ",
      difficulty: "FOUNDATION",
      stem: seed.mcqStem,
      explanation: seed.explanation,
      marks: 1,
      provenanceLabel: "MedLearn Original Practice",
      provenanceVerified: true,
      status: "PUBLISHED",
      options: {
        create: seed.options.map((text, idx) => ({
          label: labels[idx],
          text,
          isCorrect: idx === seed.correctIdx,
          explanation: idx === seed.correctIdx ? seed.explanation : "Incorrect — review the summary above.",
        })),
      },
    },
  });

  await prisma.question.create({
    data: {
      subjectId,
      topicId: topic.id,
      type: "SAQ",
      difficulty: "INTERMEDIATE",
      stem: seed.saqStem,
      explanation: "Structured university-style short answer outline.",
      modelAnswerOutline: seed.saqOutline,
      marks: 5,
      provenanceLabel: "MedLearn Original Practice",
      provenanceVerified: true,
      status: "PUBLISHED",
    },
  });

  await prisma.flashcard.deleteMany({ where: { topicId: topic.id } });
  await prisma.flashcard.createMany({
    data: seed.fc.map(([front, back]) => ({ topicId: topic.id, front, back })),
  });
}

async function main() {
  const subjects = await prisma.subject.findMany({ include: { units: true } });
  const subjectIdBySlug = new Map(subjects.map((s) => [s.slug, s.id]));
  const unitIdByKey = new Map<string, string>();
  for (const s of subjects) {
    for (const u of s.units) unitIdByKey.set(`${s.slug}:${u.slug}`, u.id);
  }

  console.log(`Seeding ${ALL_EXTRA.length} missing Pathology + Pharmacology PDF items (19 Path + 28 Pharm)...`);
  const concurrency = 5;
  for (let i = 0; i < ALL_EXTRA.length; i += concurrency) {
    const chunk = ALL_EXTRA.slice(i, i + concurrency);
    await Promise.all(chunk.map((item, j) => upsertExtra(subjectIdBySlug, unitIdByKey, item, i + j + 1)));
  }
  console.log(`Done! Upserted & PUBLISHED: ${ALL_EXTRA.length} topics.`);
}

main()
  .catch((err) => {
    console.error("Failed seeding missing Path+Pharm PDF items:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
