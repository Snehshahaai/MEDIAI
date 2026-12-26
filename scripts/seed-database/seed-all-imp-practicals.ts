import { PrismaClient } from "@prisma/client";
import { PATHOLOGY_PRACTICALS, type PracticalSeed } from "./phase5-practicals/practicals-pathology";
import { PHARMACOLOGY_PRACTICALS } from "./phase5-practicals/practicals-pharmacology";
import { MICROBIOLOGY_PRACTICALS } from "./phase5-practicals/practicals-microbiology";

const prisma = new PrismaClient();

const ALL_NEW_PRACTICALS: PracticalSeed[] = [
  ...PATHOLOGY_PRACTICALS,
  ...PHARMACOLOGY_PRACTICALS,
  ...MICROBIOLOGY_PRACTICALS,
];

async function main() {
  const subjects = await prisma.subject.findMany({
    select: { id: true, slug: true },
  });
  const subjectMap = new Map(subjects.map((s) => [s.slug, s.id]));

  let createdOrUpdated = 0;
  let linkedTopics = 0;

  for (const p of ALL_NEW_PRACTICALS) {
    const subjectId = subjectMap.get(p.subject);
    if (!subjectId) {
      throw new Error(`Missing subject in DB: ${p.subject}`);
    }

    let topicId: string | null = null;
    if (p.topicSlugHint) {
      const matchedTopic = await prisma.topic.findFirst({
        where: {
          slug: { contains: p.topicSlugHint.slice(0, 20) },
          chapter: { unit: { subjectId } },
        },
        select: { id: true },
      });
      if (matchedTopic) {
        topicId = matchedTopic.id;
        linkedTopics++;
      }
    }

    const upserted = await prisma.practical.upsert({
      where: { slug: p.slug },
      update: {
        subjectId,
        topicId,
        title: p.title,
        objective: p.objective,
        introduction: p.introduction,
        principle: p.principle,
        requirements: p.requirements,
        precautions: p.precautions,
        interpretationGuide: p.interpretationGuide,
        isVirtualSimulation: true,
        status: "PUBLISHED",
        sortOrder: p.sortOrder,
      },
      create: {
        subjectId,
        topicId,
        slug: p.slug,
        title: p.title,
        objective: p.objective,
        introduction: p.introduction,
        principle: p.principle,
        requirements: p.requirements,
        precautions: p.precautions,
        interpretationGuide: p.interpretationGuide,
        isVirtualSimulation: true,
        status: "PUBLISHED",
        sortOrder: p.sortOrder,
      },
      select: { id: true, slug: true },
    });

    // Replace steps cleanly so every practical always has exact 12 steps (idempotent)
    await prisma.practicalStep.deleteMany({
      where: { practicalId: upserted.id },
    });
    await prisma.practicalStep.createMany({
      data: p.steps.map((s, idx) => ({
        practicalId: upserted.id,
        stepNumber: idx + 1,
        title: s.title,
        instruction: s.instruction,
        observationNote: s.observationNote ?? null,
      })),
    });

    createdOrUpdated++;
    console.log(`  ✓ [${p.subject}] ${p.slug} (${p.steps.length} steps${topicId ? ", topic linked" : ""})`);
  }

  const counts = await prisma.practical.groupBy({
    by: ["subjectId"],
    where: { status: "PUBLISHED" },
    _count: { _all: true },
  });
  const idToSlug = new Map(subjects.map((s) => [s.id, s.slug]));
  const summary: Record<string, number> = {};
  let total = 0;
  for (const row of counts) {
    const key = idToSlug.get(row.subjectId) ?? row.subjectId;
    summary[key] = row._count._all;
    total += row._count._all;
  }

  console.log(`\nUpserted ${createdOrUpdated} practicals (${linkedTopics} linked to matching IMP topics).`);
  console.log("Final PUBLISHED practical totals:", summary, "TOTAL:", total);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
