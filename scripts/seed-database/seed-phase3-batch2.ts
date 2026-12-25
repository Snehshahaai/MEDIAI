import { PrismaClient } from "@prisma/client";
import { BATCH2_PATHOLOGY_LESSONS } from "./phase3-lessons/batch2-pathology";
import { BATCH2_PHARMACOLOGY_LESSONS } from "./phase3-lessons/batch2-pharmacology";
import { BATCH2_MICROBIOLOGY_LESSONS } from "./phase3-lessons/batch2-microbiology";
import type { Phase3LessonSeed } from "./phase3-lessons/types";

const prisma = new PrismaClient();

const ALL_LESSONS: Phase3LessonSeed[] = [
  ...BATCH2_PATHOLOGY_LESSONS,
  ...BATCH2_PHARMACOLOGY_LESSONS,
  ...BATCH2_MICROBIOLOGY_LESSONS,
];

const EXTRA_CROSS_LINKS: {
  sourceSubject: "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY";
  sourceSlug: string;
  targetSubject: "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY";
  targetSlug: string;
  relationType: "CROSS_SUBJECT_DISEASE" | "DRUG_TREATMENT" | "PATHOGENESIS_LINK" | "DIAGNOSTIC_LINK";
  description: string;
}[] = [
  {
    sourceSubject: "MICROBIOLOGY",
    sourceSlug: "malaria-life-cycle-lab-d",
    targetSubject: "PHARMACOLOGY",
    targetSlug: "artemisinin-combination-therapy-act-advantages-regimens-moa",
    relationType: "DRUG_TREATMENT",
    description: "Rapid-acting ACT regimens eliminating asexual Plasmodium falciparum parasites and preventing resistance.",
  },
  {
    sourceSubject: "PATHOLOGY",
    sourceSlug: "nephrotic-syndrome-pathogenesis-lab-diagnosis",
    targetSubject: "PHARMACOLOGY",
    targetSlug: "corticosteroids-uses-adr-c-i",
    relationType: "DRUG_TREATMENT",
    description: "First-line steroid responsiveness in paediatric Minimal Change Disease causing nephrotic syndrome.",
  },
  {
    sourceSubject: "PHARMACOLOGY",
    sourceSlug: "classification-of-oral-hypoglycaemic-agents",
    targetSubject: "PATHOLOGY",
    targetSlug: "diabetes-mellitus-types-patho-lab-diagnosis-complications",
    relationType: "CROSS_SUBJECT_DISEASE",
    description: "Connects insulin resistance, β-cell failure, and diabetic nephropathy to oral antidiabetic drug selection.",
  },
  {
    sourceSubject: "PATHOLOGY",
    sourceSlug: "myocardial-infarction-pathogenesis-gross-microscopic-changes",
    targetSubject: "PHARMACOLOGY",
    targetSlug: "nitrates-classify-moa-uses-s-e-c-i-nitrate-tolerance",
    relationType: "DRUG_TREATMENT",
    description: "Preload reduction and coronary vasodilation in acute myocardial infarction and angina.",
  },
];

async function findTopicId(
  subjectSlug: "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY",
  topicSlug: string
): Promise<string | null> {
  const row = await prisma.topic.findFirst({
    where: { slug: topicSlug, chapter: { unit: { subject: { slug: subjectSlug } } } },
    select: { id: true },
  });
  return row?.id ?? null;
}

async function main() {
  console.log(`Seeding ${ALL_LESSONS.length} Phase 3 Batch 2 IMP lessons into Mumbai Supabase...\n`);
  let seeded = 0;

  for (const lesson of ALL_LESSONS) {
    const dbTopic = await prisma.topic.findFirst({
      where: {
        slug: lesson.topicSlug,
        chapter: { unit: { subject: { slug: lesson.subject } } },
      },
      select: {
        id: true,
        chapter: { select: { unit: { select: { subjectId: true } } } },
      },
    });

    if (!dbTopic) {
      console.warn(`  ! Topic not found: ${lesson.subject} / ${lesson.topicSlug}`);
      continue;
    }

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
    await prisma.topicSection.createMany({
      data: lesson.sections.map((s, idx) => ({
        topicId: dbTopic.id,
        sectionKey: s.sectionKey,
        heading: s.heading,
        contentMd: s.contentMd,
        sourceOrigin: "IMP_CORE",
        sortOrder: idx + 1,
      })),
    });

    const existingQs = await prisma.question.findMany({
      where: { topicId: dbTopic.id, provenanceVerified: false },
      select: { id: true },
    });
    if (existingQs.length > 0) {
      await prisma.question.deleteMany({ where: { id: { in: existingQs.map((q) => q.id) } } });
    }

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
          provenanceVerified: false,
          status: "PUBLISHED",
          options: { create: mcq.options },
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
        explanation: "Use structured headings, mechanisms, and key clinical correlations.",
        modelAnswerOutline: lesson.saq.modelAnswerOutline,
        marks: lesson.saq.marks,
        provenanceLabel: "MedLearn Original Practice",
        provenanceVerified: false,
        status: "PUBLISHED",
      },
    });

    await prisma.flashcard.deleteMany({ where: { topicId: dbTopic.id } });
    await prisma.flashcard.createMany({
      data: lesson.flashcards.map((f) => ({
        topicId: dbTopic.id,
        front: f.front,
        back: f.back,
        hint: f.hint ?? null,
        difficulty: "FOUNDATION",
      })),
    });

    seeded += 1;
    console.log(
      `  ✓ ${lesson.subject} · ${lesson.topicSlug} (${lesson.sections.length} sections, ${lesson.mcqs.length} MCQs + 1 SAQ, ${lesson.flashcards.length} flashcards)`
    );
  }

  let linked = 0;
  for (const link of EXTRA_CROSS_LINKS) {
    const srcId = await findTopicId(link.sourceSubject, link.sourceSlug);
    const tgtId = await findTopicId(link.targetSubject, link.targetSlug);
    if (!srcId || !tgtId) continue;

    for (const [a, b] of [
      [srcId, tgtId],
      [tgtId, srcId],
    ] as const) {
      await prisma.topicRelation.upsert({
        where: {
          sourceTopicId_targetTopicId_relationType: {
            sourceTopicId: a,
            targetTopicId: b,
            relationType: link.relationType,
          },
        },
        update: { description: link.description },
        create: {
          sourceTopicId: a,
          targetTopicId: b,
          relationType: link.relationType,
          description: link.description,
        },
      });
    }
    linked += 1;
  }

  console.log(`\n🚀 Phase 3 Batch 2 done: ${seeded} more PUBLISHED IMP lessons, ${linked} more bidirectional cross-subject links.`);
}

main()
  .catch((err) => {
    console.error("Phase 3 Batch 2 seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
