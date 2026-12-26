import { PrismaClient, type Prisma } from "@prisma/client";
import { PATHOLOGY_NEW_CASES, type ClinicalCaseSeed } from "./phase6-cases/cases-pathology";
import { PHARMACOLOGY_NEW_CASES } from "./phase6-cases/cases-pharmacology";
import { MICROBIOLOGY_NEW_CASES } from "./phase6-cases/cases-microbiology";

const prisma = new PrismaClient();

const ALL_NEW_CASES: ClinicalCaseSeed[] = [
  ...PATHOLOGY_NEW_CASES,
  ...PHARMACOLOGY_NEW_CASES,
  ...MICROBIOLOGY_NEW_CASES,
];

async function upsertCase(
  subjectIdBySlug: Map<string, string>,
  c: ClinicalCaseSeed
) {
  const subjId = subjectIdBySlug.get(c.primarySubject);
  if (!subjId) throw new Error(`Subject not found: ${c.primarySubject}`);

  const dbCase = await prisma.clinicalCase.upsert({
    where: { slug: c.slug },
    update: {
      primarySubjectId: subjId,
      title: c.title,
      systemName: c.systemName,
      difficulty: c.difficulty,
      patientProfile: c.patientProfile,
      chiefComplaints: c.chiefComplaints,
      historySummary: c.historySummary,
      examinationFindings: c.examinationFindings,
      labInvestigations: c.labInvestigations,
      imagingFindings: c.imagingFindings,
      workflowPrompts: c.workflowPrompts as unknown as Prisma.InputJsonValue,
      expertExplanation: c.expertExplanation,
      isEducationalSimulation: true,
      status: "PUBLISHED",
    },
    create: {
      primarySubjectId: subjId,
      slug: c.slug,
      title: c.title,
      systemName: c.systemName,
      difficulty: c.difficulty,
      patientProfile: c.patientProfile,
      chiefComplaints: c.chiefComplaints,
      historySummary: c.historySummary,
      examinationFindings: c.examinationFindings,
      labInvestigations: c.labInvestigations,
      imagingFindings: c.imagingFindings,
      workflowPrompts: c.workflowPrompts as unknown as Prisma.InputJsonValue,
      expertExplanation: c.expertExplanation,
      isEducationalSimulation: true,
      status: "PUBLISHED",
    },
    select: { id: true },
  });

  await prisma.clinicalCaseTopic.deleteMany({ where: { caseId: dbCase.id } });
  let linked = 0;
  for (const link of c.linkedTopicSlugs) {
    const topic = await prisma.topic.findFirst({
      where: {
        slug: link.slug,
        chapter: { unit: { subject: { slug: link.subject } } },
      },
      select: { id: true },
    });
    if (topic) {
      await prisma.clinicalCaseTopic.create({
        data: { caseId: dbCase.id, topicId: topic.id },
      });
      linked += 1;
    }
  }
  console.log(`  ✓ ${c.primarySubject} · ${c.slug} (${linked}/${c.linkedTopicSlugs.length} topic links)`);
}

async function main() {
  const subjects = await prisma.subject.findMany({ select: { id: true, slug: true } });
  const subjectIdBySlug = new Map(subjects.map((s) => [s.slug, s.id]));

  console.log(`Seeding ${ALL_NEW_CASES.length} new 8-step interactive Clinical Cases (8 Path + 8 Pharm + 10 Micro)...`);
  const concurrency = 4;
  for (let i = 0; i < ALL_NEW_CASES.length; i += concurrency) {
    await Promise.all(ALL_NEW_CASES.slice(i, i + concurrency).map((c) => upsertCase(subjectIdBySlug, c)));
  }
  const total = await prisma.clinicalCase.count({ where: { status: "PUBLISHED" } });
  console.log(`\nDone! Total PUBLISHED Clinical Cases in /clinical-cases: ${total}`);
}

main()
  .catch((err) => {
    console.error("Failed seeding clinical cases:", err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
