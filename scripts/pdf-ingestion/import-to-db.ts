import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { SUBJECTS } from "../../src/lib/academic-config";
import type { SubjectKey } from "../../src/types/academic";
import { slugifyHeading } from "./parser-core";
import type { ExtractionManifest, MappingReport } from "./types";

const prisma = new PrismaClient();
const EXTRACTED_DIR = path.resolve(process.cwd(), "data/extracted");
const REPORT_PATH = path.join(EXTRACTED_DIR, "mapping-report.json");

function mapSectionToUnitSlug(subjectKey: SubjectKey, sectionLabel: string): string {
  const s = sectionLabel.toLowerCase();
  const units = SUBJECTS[subjectKey].units;
  if (subjectKey === "pathology") {
    if (s.includes("hemat") || s.includes("blood") || (s.includes("paper 1") && s.includes("case"))) {
      return units[1].slug; // haematology-imps
    }
    if (
      s.includes("systemic") ||
      s.includes("cvs") ||
      s.includes("rs") ||
      s.includes("git") ||
      s.includes("liver") ||
      s.includes("renal") ||
      s.includes("genital") ||
      s.includes("endocrine") ||
      s.includes("bone") ||
      s.includes("skin") ||
      s.includes("cns") ||
      s.includes("eye") ||
      s.includes("breast") ||
      s.includes("paper 2")
    ) {
      return units[2].slug; // systemic-pathology-imps
    }
    return units[0].slug;
  }
  if (subjectKey === "pharmacology") {
    if (s.includes("autonomic") || s.includes("ans") || s.includes("skeletal")) return units[1].slug;
    if (s.includes("cardiovascular") || s.includes("cvs") || s.includes("diuretic") || s.includes("blood")) return units[2].slug;
    if (s.includes("cns") || s.includes("central nervous")) return units[3].slug;
    if (s.includes("respiratory") || s.includes("git") || s.includes("gastro") || s.includes("autocoid")) return units[4].slug;
    if (s.includes("endocrine")) return units[5].slug;
    if (s.includes("antimicrobial")) return units[6].slug;
    return units[0].slug;
  }
  if (s.includes("immun")) return units[1].slug;
  if (s.includes("hai") || s.includes("general") || s.includes("practical")) return units[0].slug;
  if (
    s.includes("respiratory") ||
    s.includes("blood") ||
    s.includes("cvs") ||
    s.includes("git") ||
    s.includes("hepato") ||
    s.includes("urogenital") ||
    s.includes("cns") ||
    s.includes("skin")
  ) {
    return units[5].slug;
  }
  return units[0].slug;
}

async function main() {
  if (!process.env.DATABASE_URL) {
    console.error("DATABASE_URL is not set. Run with: npx tsx --env-file=.env scripts/pdf-ingestion/import-to-db.ts");
    process.exit(1);
  }

  if (!fs.existsSync(EXTRACTED_DIR)) {
    console.error("No data/extracted/ directory found. Run 'npm run ingest:extract' first.");
    process.exit(1);
  }

  const mappingReport: MappingReport | null = fs.existsSync(REPORT_PATH)
    ? (JSON.parse(fs.readFileSync(REPORT_PATH, "utf8")) as MappingReport)
    : null;

  const mappingById = new Map((mappingReport?.mappings ?? []).map((m) => [m.impId, m]));

  const manifestFiles = fs
    .readdirSync(EXTRACTED_DIR)
    .filter((f) => f.endsWith(".json") && f !== "mapping-report.json");

  let totalImported = 0;

  for (const file of manifestFiles) {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(EXTRACTED_DIR, file), "utf8")
    ) as ExtractionManifest;

    if (manifest.role !== "PRIMARY_IMP" || !manifest.impItems?.length) continue;

    const subjectMeta = SUBJECTS[manifest.subject];
    const dbSubject = await prisma.subject.findUnique({
      where: { slug: subjectMeta.enumKey },
      include: { units: { orderBy: { sortOrder: "asc" } } },
    });

    if (!dbSubject || dbSubject.units.length === 0) {
      console.warn(`Subject ${subjectMeta.name} not seeded yet. Run seed first.`);
      continue;
    }

    const unitBySlug = new Map(dbSubject.units.map((u) => [u.slug, u]));
    const defaultUnit = dbSubject.units[0];

    // 1. Collect & batch-create unique chapters
    const uniqueChapters = new Map<
      string,
      { unitId: string; slug: string; title: string }
    >();
    for (const item of manifest.impItems) {
      const sectionTitle = item.sectionLabel ?? "Extracted IMP Topics";
      const unitSlug = mapSectionToUnitSlug(manifest.subject, sectionTitle);
      const unit = unitBySlug.get(unitSlug) ?? defaultUnit;
      const chapterSlug = slugifyHeading(sectionTitle) || "extracted-imp-topics";
      const key = `${unit.id}::${chapterSlug}`;
      if (!uniqueChapters.has(key)) {
        uniqueChapters.set(key, { unitId: unit.id, slug: chapterSlug, title: sectionTitle });
      }
    }

    await prisma.chapter.createMany({
      data: [...uniqueChapters.values()].map((c) => ({
        unitId: c.unitId,
        slug: c.slug,
        title: c.title,
        sourceOrigin: "IMP_CORE",
        status: "DRAFT",
      })),
      skipDuplicates: true,
    });

    const dbChapters = await prisma.chapter.findMany({
      where: { unit: { subjectId: dbSubject.id } },
      select: { id: true, unitId: true, slug: true },
    });
    const chapterIdByKey = new Map(dbChapters.map((c) => [`${c.unitId}::${c.slug}`, c.id]));

    // 2. Batch-create unique topics with deterministic slugs
    const usedTopicKeys = new Set<string>();
    const topicPayload = manifest.impItems.map((item, idx) => {
      const sectionTitle = item.sectionLabel ?? "Extracted IMP Topics";
      const unitSlug = mapSectionToUnitSlug(manifest.subject, sectionTitle);
      const unit = unitBySlug.get(unitSlug) ?? defaultUnit;
      const chapterSlug = slugifyHeading(sectionTitle) || "extracted-imp-topics";
      const chapterId = chapterIdByKey.get(`${unit.id}::${chapterSlug}`)!;
      const mapping = mappingById.get(item.id);

      let topicSlug = slugifyHeading(item.normalizedTitle) || item.id;
      const dedupeKey = `${chapterId}::${topicSlug}`;
      if (usedTopicKeys.has(dedupeKey)) {
        topicSlug = `${topicSlug}-${item.id.slice(-4)}`;
      }
      usedTopicKeys.add(`${chapterId}::${topicSlug}`);

      return {
        item,
        mapping,
        chapterId,
        topicSlug,
        sortOrder: idx + 1,
      };
    });

    await prisma.topic.createMany({
      data: topicPayload.map((p) => ({
        chapterId: p.chapterId,
        slug: p.topicSlug,
        title: p.item.normalizedTitle,
        originalImpName: p.item.rawLine,
        sourceOrigin: "IMP_CORE",
        impPriorityStars: p.item.starCount,
        impPriorityStatus: p.item.priorityStatus,
        mappingStatus: p.mapping?.mappingStatus ?? "PENDING_ACADEMIC_REVIEW",
        reviewStatus: "DRAFT",
        hasPracticals: p.item.rawLine.includes("[PRACTICAL]"),
        sortOrder: p.sortOrder,
      })),
      skipDuplicates: true,
    });

    const dbTopics = await prisma.topic.findMany({
      where: { chapter: { unit: { subjectId: dbSubject.id } } },
      select: { id: true, chapterId: true, slug: true },
    });
    const topicIdByKey = new Map(dbTopics.map((t) => [`${t.chapterId}::${t.slug}`, t.id]));

    // 3. Batch-insert ImportantTopic rows (skip existing by topicId)
    const existingImps = await prisma.importantTopic.findMany({
      where: { subjectId: dbSubject.id },
      select: { topicId: true },
    });
    const existingImpTopicIds = new Set(existingImps.map((e) => e.topicId).filter(Boolean));

    const newImpRows = topicPayload
      .map((p) => {
        const topicId = topicIdByKey.get(`${p.chapterId}::${p.topicSlug}`);
        if (!topicId || existingImpTopicIds.has(topicId)) return null;
        return {
          subjectId: dbSubject.id,
          topicId,
          sourceDocument: p.item.sourceDocument,
          rawHeading: p.item.rawLine,
          normalizedTitle: p.item.normalizedTitle,
          sectionLabel: p.item.sectionLabel,
          starCount: p.item.starCount,
          priorityStatus: p.item.priorityStatus,
          extractionPage: p.item.extractionPage,
          mappingNotes: p.mapping?.reviewNotes ?? p.item.reviewReason,
          requiresReview: true,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    if (newImpRows.length > 0) {
      await prisma.importantTopic.createMany({ data: newImpRows, skipDuplicates: true });
    }

    // 4. Batch-insert unverified SourceReference rows
    const existingRefs = await prisma.sourceReference.findMany({
      where: {
        topic: { chapter: { unit: { subjectId: dbSubject.id } } },
        referenceType: "TEXTBOOK",
      },
      select: { topicId: true },
    });
    const existingRefTopicIds = new Set(existingRefs.map((r) => r.topicId));

    const newRefRows = topicPayload
      .map((p) => {
        const topicId = topicIdByKey.get(`${p.chapterId}::${p.topicSlug}`);
        if (!topicId || existingRefTopicIds.has(topicId)) return null;
        if (!p.mapping?.matchedTextbookHeading) return null;
        return {
          topicId,
          referenceType: "TEXTBOOK" as const,
          bookTitle: subjectMeta.supportingTextbook,
          edition: subjectMeta.textbookEdition,
          chapterLabel: p.mapping.matchedChapterLabel ?? p.mapping.matchedTextbookHeading,
          topicLabel: p.mapping.matchedTextbookHeading,
          pageNumber: p.mapping.matchedPageNumber,
          isPageVerified: false, // strictly false until academic review confirms
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    if (newRefRows.length > 0) {
      await prisma.sourceReference.createMany({ data: newRefRows });
    }

    totalImported += topicPayload.length;
    console.log(
      `  ✓ ${subjectMeta.name}: ${uniqueChapters.size} chapters, ${topicPayload.length} IMP topics, ${newRefRows.length} textbook ref candidates`
    );
  }

  console.log(`\n🚀 Successfully synced ${totalImported} IMP topics to Supabase PostgreSQL (status: DRAFT, awaiting review).`);
}

main()
  .catch((err) => {
    console.error("Import failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
