import { PrismaClient } from "@prisma/client";
import { REMAINING_5STAR_PHARM } from "./phase3-lessons/all-5star-pharm";
import { REMAINING_4STAR_PATH } from "./phase3-lessons/all-4star-path";
import { REMAINING_4STAR_PHARM_A } from "./phase3-lessons/all-4star-pharm-a";
import { REMAINING_4STAR_PHARM_B } from "./phase3-lessons/all-4star-pharm-b";
import { REMAINING_4STAR_MICRO_A } from "./phase3-lessons/all-4star-micro-a";
import { REMAINING_4STAR_MICRO_B } from "./phase3-lessons/all-4star-micro-b";
import type { Phase3LessonSeed } from "./phase3-lessons/types";

const prisma = new PrismaClient();

const ALL_LESSONS: Phase3LessonSeed[] = [
  ...REMAINING_5STAR_PHARM,
  ...REMAINING_4STAR_PATH,
  ...REMAINING_4STAR_PHARM_A,
  ...REMAINING_4STAR_PHARM_B,
  ...REMAINING_4STAR_MICRO_A,
  ...REMAINING_4STAR_MICRO_B,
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
    sourceSubject: "PHARMACOLOGY",
    sourceSlug: "prophylaxis-of-hiv",
    targetSubject: "MICROBIOLOGY",
    targetSlug: "hiv-structure-transmission-patho-stages-lab-diagnosis-opportunistic-infections-n",
    relationType: "DRUG_TREATMENT",
    description: "Links HIV NACO diagnostic pathways directly to PEP (<72 h, TDF+3TC+DTG), PrEP, and PPTCT regimens.",
  },
  {
    sourceSubject: "PHARMACOLOGY",
    sourceSlug: "anti-typhoid-drugs-with-doses",
    targetSubject: "MICROBIOLOGY",
    targetSlug: "enteric-fever-antigens-patho-lab-d",
    relationType: "DRUG_TREATMENT",
    description: "Connects Salmonella Typhi BASU laboratory diagnosis and resistance testing to Ceftriaxone / Azithromycin regimens.",
  },
  {
    sourceSubject: "PHARMACOLOGY",
    sourceSlug: "classification-of-antimalarials",
    targetSubject: "MICROBIOLOGY",
    targetSlug: "malaria-life-cycle-lab-d",
    relationType: "DRUG_TREATMENT",
    description: "Maps every Plasmodium life-cycle stage (sporozoite, blood schizont, hypnozoite, gametocyte) to its targeted drug class.",
  },
  {
    sourceSubject: "PHARMACOLOGY",
    sourceSlug: "drugs-for-iron-deficiency-anemia",
    targetSubject: "PHARMACOLOGY",
    targetSlug: "acute-iron-poisoning",
    relationType: "PATHOGENESIS_LINK",
    description: "Contrasts therapeutic iron repletion with corrosive/free-radical acute overdose managed by Deferoxamine.",
  },
  {
    sourceSubject: "PATHOLOGY",
    sourceSlug: "nephritic-syndrome",
    targetSubject: "PATHOLOGY",
    targetSlug: "microscopic-examination-of-urine",
    relationType: "DIAGNOSTIC_LINK",
    description: "Links glomerular inflammation directly to dysmorphic RBCs and RBC casts on urine sediment microscopy.",
  },
  {
    sourceSubject: "PATHOLOGY",
    sourceSlug: "liver-function-test",
    targetSubject: "MICROBIOLOGY",
    targetSlug: "hepatitis-b-antigens-transmission-lab-d-prophylaxis",
    relationType: "DIAGNOSTIC_LINK",
    description: "Pairs hepatocellular LFT elevation patterns with HBV serological panels.",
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

async function seedOne(lesson: Phase3LessonSeed): Promise<boolean> {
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
    console.warn(`  ! MISSING SLUG: ${lesson.subject} / ${lesson.topicSlug}`);
    return false;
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

  console.log(`  ✓ ${lesson.subject} · ${lesson.topicSlug}`);
  return true;
}

async function main() {
  console.log(`Seeding ALL ${ALL_LESSONS.length} remaining 4★–5★ Phase 3 lessons (bounded concurrency 4)...\n`);
  let seeded = 0;

  for (let i = 0; i < ALL_LESSONS.length; i += 4) {
    const chunk = ALL_LESSONS.slice(i, i + 4);
    const results = await Promise.all(chunk.map((l) => seedOne(l)));
    seeded += results.filter(Boolean).length;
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

  console.log(`\n🚀 Tier-1 Complete! Seeded ${seeded}/${ALL_LESSONS.length} lessons and ${linked} bidirectional cross-subject links.`);
}

main()
  .catch((err) => {
    console.error("Tier-1 complete seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
