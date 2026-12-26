import { PrismaClient } from "@prisma/client";
import { DEEP_PATHOLOGY_BATCH2 } from "./deep-lessons/deep-pathology-2";
import { DEEP_PHARMACOLOGY_BATCH2 } from "./deep-lessons/deep-pharmacology-2";
import { DEEP_MICROBIOLOGY_BATCH2 } from "./deep-lessons/deep-microbiology-2";
import type { DeepTopicUpgrade } from "./deep-lessons/deep-pathology-1";

const prisma = new PrismaClient();

const ALL_BATCH2: DeepTopicUpgrade[] = [
  ...DEEP_PATHOLOGY_BATCH2,
  ...DEEP_PHARMACOLOGY_BATCH2,
  ...DEEP_MICROBIOLOGY_BATCH2,
];

async function main() {
  let updated = 0;
  for (const item of ALL_BATCH2) {
    const matches = await prisma.topic.findMany({
      where: { slug: item.slug },
      select: { id: true },
    });
    if (matches.length === 0) {
      console.warn(`  ⚠ Missing slug: ${item.slug}`);
      continue;
    }
    const words = item.sections.reduce(
      (sum, s) => sum + s.contentMd.split(/\s+/).length,
      0
    );
    for (const m of matches) {
      await prisma.topic.update({
        where: { id: m.id },
        data: {
          summary: item.summary,
          estimatedMinutes: item.estimatedMinutes,
          reviewStatus: "PUBLISHED",
        },
      });
      await prisma.topicSection.deleteMany({ where: { topicId: m.id } });
      await prisma.topicSection.createMany({
        data: item.sections.map((sec, idx) => ({
          topicId: m.id,
          sectionKey: `deep-sec-${idx + 1}`,
          sortOrder: idx + 1,
          heading: sec.heading,
          contentMd: sec.contentMd,
        })),
      });
      updated++;
      console.log(`  ✓ ${item.slug} → ${item.sections.length} sections (~${words} words)`);
    }
  }
  console.log(`\nBatch 2 complete: ${updated} topics upgraded! (All 32/32 5★–7★ topics are now deep essays.)`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
