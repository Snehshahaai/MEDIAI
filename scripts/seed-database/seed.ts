import { PrismaClient } from "@prisma/client";
import { SUBJECT_LIST } from "../../src/lib/academic-config";

const prisma = new PrismaClient();

/**
 * Idempotent development seed for MedLearn 2.0 Phase 1.
 * Creates the 3 core subjects and their IMP-first unit hierarchy.
 * Intentionally does NOT invent fake textbook page numbers, fake IMP star counts,
 * or fake student analytics.
 */
async function main() {
  console.log("Seeding MedLearn 2.0 core academic hierarchy (no fabricated IMP data)...");

  for (let i = 0; i < SUBJECT_LIST.length; i++) {
    const subj = SUBJECT_LIST[i];

    const dbSubject = await prisma.subject.upsert({
      where: { slug: subj.enumKey },
      update: {
        name: subj.name,
        description: subj.description,
        accentColor: subj.chartColor,
        sortOrder: i + 1,
      },
      create: {
        slug: subj.enumKey,
        code: subj.code,
        name: subj.name,
        description: subj.description,
        accentColor: subj.chartColor,
        sortOrder: i + 1,
      },
    });

    for (let u = 0; u < subj.units.length; u++) {
      const unit = subj.units[u];
      await prisma.unit.upsert({
        where: {
          subjectId_slug: {
            subjectId: dbSubject.id,
            slug: unit.slug,
          },
        },
        update: {
          title: unit.title,
          description: unit.description,
          sourceOrigin: unit.sourceOrigin,
          sortOrder: u + 1,
        },
        create: {
          subjectId: dbSubject.id,
          slug: unit.slug,
          title: unit.title,
          description: unit.description,
          sourceOrigin: unit.sourceOrigin,
          sortOrder: u + 1,
        },
      });
    }

    console.log(`  ✓ ${subj.name} (${subj.units.length} IMP-first units)`);
  }

  console.log("Seed completed cleanly.");
}

main()
  .catch((err) => {
    console.error("Seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
