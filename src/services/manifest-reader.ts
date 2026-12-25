import fs from "node:fs";
import path from "node:path";
import { slugifyHeading } from "../../scripts/pdf-ingestion/parser-core";
import type {
  ExtractedImpItem,
  ExtractionManifest,
  MappingCandidate,
  MappingReport,
} from "../../scripts/pdf-ingestion/types";
import type { SubjectKey } from "@/types/academic";

const EXTRACTED_DIR = path.resolve(process.cwd(), "data/extracted");
const REPORT_PATH = path.join(EXTRACTED_DIR, "mapping-report.json");

export interface ManifestTopicRecord {
  id: string;
  slug: string;
  subject: SubjectKey;
  title: string;
  originalImpName: string;
  sectionLabel: string;
  starCount: number | null;
  priorityStatus: ExtractedImpItem["priorityStatus"];
  extractionPage: number;
  sourceDocument: string;
  requiresReview: boolean;
  reviewReason: string | null;
  mappingStatus: MappingCandidate["mappingStatus"];
  confidenceScore: number;
  matchedTextbookHeading: string | null;
  matchedChapterLabel: string | null;
  matchedPageNumber: number | null;
  reviewNotes: string | null;
}

const MANIFEST_IDS: Record<SubjectKey, string> = {
  pathology: "imp-pathology",
  pharmacology: "imp-pharmacology",
  microbiology: "imp-microbiology",
};

let cachedReport: { mtimeMs: number; data: MappingReport } | null = null;

function readMappingReport(): MappingReport | null {
  if (!fs.existsSync(REPORT_PATH)) {
    cachedReport = null;
    return null;
  }
  try {
    const stat = fs.statSync(REPORT_PATH);
    if (cachedReport && cachedReport.mtimeMs === stat.mtimeMs) {
      return cachedReport.data;
    }
    const data = JSON.parse(fs.readFileSync(REPORT_PATH, "utf8")) as MappingReport;
    cachedReport = { mtimeMs: stat.mtimeMs, data };
    return data;
  } catch {
    return null;
  }
}

export function readSubjectManifestTopics(subject: SubjectKey): ManifestTopicRecord[] {
  const manifestPath = path.join(EXTRACTED_DIR, `${MANIFEST_IDS[subject]}.json`);
  if (!fs.existsSync(manifestPath)) return [];

  try {
    const manifest = JSON.parse(
      fs.readFileSync(manifestPath, "utf8")
    ) as ExtractionManifest;
    const report = readMappingReport();
    const mappingById = new Map(
      (report?.mappings ?? []).map((m) => [m.impId, m])
    );

    const usedSlugs = new Set<string>();
    return (manifest.impItems ?? []).map((item) => {
      const mapping = mappingById.get(item.id);
      let baseSlug = slugifyHeading(item.normalizedTitle) || item.id;
      if (usedSlugs.has(baseSlug)) {
        baseSlug = `${baseSlug}-${item.id.slice(-4)}`;
      }
      usedSlugs.add(baseSlug);

      return {
        id: item.id,
        slug: baseSlug,
        subject,
        title: item.normalizedTitle,
        originalImpName: item.rawLine,
        sectionLabel: item.sectionLabel ?? "General",
        starCount: item.starCount,
        priorityStatus: item.priorityStatus,
        extractionPage: item.extractionPage,
        sourceDocument: item.sourceDocument,
        requiresReview: item.requiresReview,
        reviewReason: item.reviewReason,
        mappingStatus: mapping?.mappingStatus ?? "UNMAPPED",
        confidenceScore: mapping?.confidenceScore ?? 0,
        matchedTextbookHeading: mapping?.matchedTextbookHeading ?? null,
        matchedChapterLabel: mapping?.matchedChapterLabel ?? null,
        matchedPageNumber: mapping?.matchedPageNumber ?? null,
        reviewNotes: mapping?.reviewNotes ?? null,
      };
    });
  } catch {
    return [];
  }
}

export function readAllManifestTopics(): ManifestTopicRecord[] {
  return [
    ...readSubjectManifestTopics("pathology"),
    ...readSubjectManifestTopics("pharmacology"),
    ...readSubjectManifestTopics("microbiology"),
  ];
}
