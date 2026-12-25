import { PrismaClient } from "@prisma/client";
import { PATHOLOGY_LESSONS } from "./phase3-lessons/pathology-lessons";
import { PHARMACOLOGY_LESSONS } from "./phase3-lessons/pharmacology-lessons";
import { MICROBIOLOGY_LESSONS } from "./phase3-lessons/microbiology-lessons";
import type { Phase3LessonSeed } from "./phase3-lessons/types";

const prisma = new PrismaClient();

const ALL_LESSONS: Phase3LessonSeed[] = [
  ...PATHOLOGY_LESSONS,
  ...PHARMACOLOGY_LESSONS,
  ...MICROBIOLOGY_LESSONS,
];

const CROSS_SUBJECT_LINKS: {
  sourceSubject: "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY";
  sourceSlug: string;
  targetSubject: "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY";
  targetSlug: string;
  relationType: "CROSS_SUBJECT_DISEASE" | "DRUG_TREATMENT" | "PATHOGENESIS_LINK" | "DIAGNOSTIC_LINK";
  description: string;
}[] = [
  {
    sourceSubject: "PATHOLOGY",
    sourceSlug: "iron-deficiency-anemia-causes-c-f-investigations",
    targetSubject: "PHARMACOLOGY",
    targetSlug: "drugs-for-iron-deficiency-anemia",
    relationType: "DRUG_TREATMENT",
    description: "Oral ferrous salts, parenteral iron indications, and monitoring reticulocyte response for microcytic hypochromic anaemia.",
  },
  {
    sourceSubject: "MICROBIOLOGY",
    sourceSlug: "tuberculosis-patho-clinical-features-lab-d-mdr-tb-rntcp-bcg-vaccine",
    targetSubject: "PATHOLOGY",
    targetSlug: "tuberculosis-lab-diagnosis",
    relationType: "CROSS_SUBJECT_DISEASE",
    description: "Granulomatous inflammation, caseous necrosis, and Langhans giant cells driven by M. tuberculosis.",
  },
  {
    sourceSubject: "MICROBIOLOGY",
    sourceSlug: "tuberculosis-patho-clinical-features-lab-d-mdr-tb-rntcp-bcg-vaccine",
    targetSubject: "PHARMACOLOGY",
    targetSlug: "1st-line-anti-tb-drugs-hrze-with-doses",
    relationType: "DRUG_TREATMENT",
    description: "First-line HRZE regimen mechanisms, dosing concepts, and adverse effects preventing MDR-TB.",
  },
  {
    sourceSubject: "MICROBIOLOGY",
    sourceSlug: "hypersensitivity-reactions-i-ii-iii-iv-mechanism-examples",
    targetSubject: "PATHOLOGY",
    targetSlug: "hypersensitivity-reactions-i-ii-iii-iv",
    relationType: "PATHOGENESIS_LINK",
    description: "Tissue-level morphological injury patterns of Gell & Coombs hypersensitivity reactions.",
  },
  {
    sourceSubject: "PHARMACOLOGY",
    sourceSlug: "h2-blockers-v-s-ppi",
    targetSubject: "PATHOLOGY",
    targetSlug: "peptic-ulcer-disease",
    relationType: "DRUG_TREATMENT",
    description: "Acid-suppression pharmacotherapy targeting gastric/duodenal mucosal ulceration.",
  },
];

async function findTopicId(
  subjectSlug: "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY",
  topicSlug: string
): Promise<string | null> {
  const row = await prisma.topic.findFirst({
    where: {
      slug: topicSlug,
      chapter: { unit: { subject: { slug: subjectSlug } } },
    },
    select: { id: true },
  });
  return row?.id ?? null;
}

async function main() {
  console.log(`Seeding ${ALL_LESSONS.length} Phase 3 flagship IMP lessons into Supabase...\n`);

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

    // 1. Update topic summary & publish status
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

    // 2. Replace sections idempotently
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

    // 3. Replace original practice questions idempotently
    const existingQs = await prisma.question.findMany({
      where: { topicId: dbTopic.id, provenanceVerified: false },
      select: { id: true },
    });
    if (existingQs.length > 0) {
      await prisma.question.deleteMany({
        where: { id: { in: existingQs.map((q) => q.id) } },
      });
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
          options: {
            create: mcq.options,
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
        explanation: "Use structured headings, mechanisms, and key clinical correlations.",
        modelAnswerOutline: lesson.saq.modelAnswerOutline,
        marks: lesson.saq.marks,
        provenanceLabel: "MedLearn Original Practice",
        provenanceVerified: false,
        status: "PUBLISHED",
      },
    });

    // 4. Replace flashcards idempotently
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

  // 5. Wire cross-subject knowledge graph links (bidirectional)
  let linked = 0;
  for (const link of CROSS_SUBJECT_LINKS) {
    const srcId = await findTopicId(link.sourceSubject, link.sourceSlug);
    const tgtId = await findTopicId(link.targetSubject, link.targetSlug);
    if (!srcId || !tgtId) continue;

    await prisma.topicRelation.upsert({
      where: {
        sourceTopicId_targetTopicId_relationType: {
          sourceTopicId: srcId,
          targetTopicId: tgtId,
          relationType: link.relationType,
        },
      },
      update: { description: link.description },
      create: {
        sourceTopicId: srcId,
        targetTopicId: tgtId,
        relationType: link.relationType,
        description: link.description,
      },
    });
    await prisma.topicRelation.upsert({
      where: {
        sourceTopicId_targetTopicId_relationType: {
          sourceTopicId: tgtId,
          targetTopicId: srcId,
          relationType: link.relationType,
        },
      },
      update: { description: link.description },
      create: {
        sourceTopicId: tgtId,
        targetTopicId: srcId,
        relationType: link.relationType,
        description: link.description,
      },
    });
    linked += 1;
  }

  console.log(`\n🚀 Phase 3 seed done: ${seeded} PUBLISHED flagship IMP lessons, ${linked} bidirectional cross-subject links.`);
}

main()
  .catch((err) => {
    console.error("Phase 3 seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
