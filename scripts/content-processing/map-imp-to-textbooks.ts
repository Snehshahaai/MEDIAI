import fs from "node:fs";
import path from "node:path";
import type { SubjectKey } from "../../src/types/academic";
import { mapImpToBestTextbookHeading } from "../pdf-ingestion/parser-core";
import type {
  ExtractedImpItem,
  ExtractedTextbookHeading,
  ExtractionManifest,
  MappingCandidate,
  MappingReport,
} from "../pdf-ingestion/types";

const EXTRACTED_DIR = path.resolve(process.cwd(), "data/extracted");
const REPORT_PATH = path.join(EXTRACTED_DIR, "mapping-report.json");

function main() {
  if (!fs.existsSync(EXTRACTED_DIR)) {
    console.log("No data/extracted/ directory found. Run 'npm run ingest:extract' first.");
    return;
  }

  const files = fs
    .readdirSync(EXTRACTED_DIR)
    .filter((f) => f.endsWith(".json") && f !== "mapping-report.json");

  const allImps: ExtractedImpItem[] = [];
  const allHeadings: ExtractedTextbookHeading[] = [];

  for (const file of files) {
    const manifest = JSON.parse(
      fs.readFileSync(path.join(EXTRACTED_DIR, file), "utf8")
    ) as ExtractionManifest;

    if (manifest.impItems?.length) {
      allImps.push(...manifest.impItems);
    }
    if (manifest.textbookHeadings?.length) {
      allHeadings.push(...manifest.textbookHeadings);
    }
  }

  const mappings: MappingCandidate[] = allImps.map((imp) =>
    mapImpToBestTextbookHeading(imp, allHeadings)
  );

  const bySubject: MappingReport["bySubject"] = {
    pathology: { extracted: 0, mapped: 0, pendingReview: 0, unmapped: 0 },
    pharmacology: { extracted: 0, mapped: 0, pendingReview: 0, unmapped: 0 },
    microbiology: { extracted: 0, mapped: 0, pendingReview: 0, unmapped: 0 },
  };

  for (const m of mappings) {
    const bucket = bySubject[m.subject as SubjectKey];
    bucket.extracted += 1;
    if (m.mappingStatus === "MAPPED") bucket.mapped += 1;
    else if (m.mappingStatus === "PENDING_ACADEMIC_REVIEW") bucket.pendingReview += 1;
    else bucket.unmapped += 1;
  }

  const report: MappingReport = {
    generatedAt: new Date().toISOString(),
    totals: {
      extracted: mappings.length,
      mapped: mappings.filter((m) => m.mappingStatus === "MAPPED").length,
      pendingReview: mappings.filter((m) => m.mappingStatus === "PENDING_ACADEMIC_REVIEW").length,
      unmapped: mappings.filter((m) => m.mappingStatus === "UNMAPPED").length,
    },
    bySubject,
    mappings,
  };

  fs.writeFileSync(REPORT_PATH, JSON.stringify(report, null, 2));

  console.log("\nMedLearn 2.0 — IMP-to-Textbook Mapping Report");
  console.log("─".repeat(60));
  console.log(`Total IMP items extracted : ${report.totals.extracted}`);
  console.log(`Auto-mapped (review page) : ${report.totals.mapped}`);
  console.log(`Pending academic review   : ${report.totals.pendingReview}`);
  console.log(`Unmapped (manual assign)  : ${report.totals.unmapped}`);
  console.log("Report written to:", REPORT_PATH, "\n");
}

main();
