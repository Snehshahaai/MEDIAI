import { PrismaClient } from "@prisma/client";
import { DEEP_PATHOLOGY_3STAR } from "./deep-lessons/deep-path-3star";
import { DEEP_PHARMACOLOGY_3STAR } from "./deep-lessons/deep-pharm-3star";
import { DEEP_MICROBIOLOGY_3STAR } from "./deep-lessons/deep-micro-3star";
import type { DeepTopicUpgrade } from "./deep-lessons/deep-pathology-1";

const prisma = new PrismaClient();

const ALL_3STAR: DeepTopicUpgrade[] = [
  ...DEEP_PATHOLOGY_3STAR,
  ...DEEP_PHARMACOLOGY_3STAR,
  ...DEEP_MICROBIOLOGY_3STAR,
];

async function main() {
  let updated = 0;
  for (const item of ALL_3STAR) {
    const matches = await prisma.topic.findMany({
      where: { slug: item.slug },
      select: { id: true },
    });
    if (matches.length === 0) {
      console.warn(`  ⚠ Missing slug: ${item.slug}`);
      continue;
    }
    const words = item.sections.reduce((s, x) => s + x.contentMd.split(/\s+/).length, 0);
    for (const m of matches) {
      await prisma.topic.update({
        where: { id: m.id },
        data: { summary: item.summary, estimatedMinutes: item.estimatedMinutes, reviewStatus: "PUBLISHED" },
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
    }
    console.log(`  ✓ ${item.slug} (${words}w)`);
  }
  console.log(`\nALL 3★ COMPLETE: ${updated} topics upgraded!`);
}

main()
  .catch((err) => { console.error(err); process.exit(1); })
  .finally(() => prisma.$disconnect());
