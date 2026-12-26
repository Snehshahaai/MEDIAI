import { PrismaClient } from "@prisma/client";
import { DEEP_PATHOLOGY_BATCH1, type DeepTopicUpgrade } from "./deep-lessons/deep-pathology-1";
import { DEEP_PHARMACOLOGY_BATCH1 } from "./deep-lessons/deep-pharmacology-1";
import { DEEP_MICROBIOLOGY_BATCH1 } from "./deep-lessons/deep-microbiology-1";

const prisma = new PrismaClient();

const ALL_UPGRADES: DeepTopicUpgrade[] = [
  ...DEEP_PATHOLOGY_BATCH1,
  ...DEEP_PHARMACOLOGY_BATCH1,
  ...DEEP_MICROBIOLOGY_BATCH1,
];

async function main() {
  let updatedTopics = 0;
  let totalWords = 0;

  for (const item of ALL_UPGRADES) {
    const matches = await prisma.topic.findMany({
      where: { slug: item.slug },
      select: { id: true, title: true },
    });

    if (matches.length === 0) {
      console.warn(`  ⚠ Missing slug in DB: ${item.slug}`);
      continue;
    }

    const wordCount = item.sections
      .map((s) => s.contentMd.split(/\s+/).length)
      .reduce((a, b) => a + b, 0);
    totalWords += wordCount;

    for (const match of matches) {
      await prisma.topic.update({
        where: { id: match.id },
        data: {
          summary: item.summary,
          estimatedMinutes: item.estimatedMinutes,
          reviewStatus: "PUBLISHED",
        },
      });

      await prisma.topicSection.deleteMany({
        where: { topicId: match.id },
      });

      await prisma.topicSection.createMany({
        data: item.sections.map((sec, idx) => ({
          topicId: match.id,
          sectionKey: `deep-sec-${idx + 1}`,
          sortOrder: idx + 1,
          heading: sec.heading,
          contentMd: sec.contentMd,
        })),
      });

      updatedTopics++;
      console.log(`  ✓ ${item.slug} → ${item.sections.length} sections (~${wordCount} words)`);
    }
  }

  console.log(`\nUpgraded ${updatedTopics} flagship topics (~${Math.round(totalWords / ALL_UPGRADES.length)} avg words/topic)!`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
