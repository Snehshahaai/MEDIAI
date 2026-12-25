import fs from "node:fs";
import path from "node:path";
import { ACADEMIC_SOURCE_DOCUMENTS } from "@/lib/academic-config";
import type { ExtractionManifest, SourceFileStatus } from "../../scripts/pdf-ingestion/types";

const PDF_DIR = path.resolve(process.cwd(), "data/pdfs");
const EXTRACTED_DIR = path.resolve(process.cwd(), "data/extracted");

/**
 * Inspects `data/pdfs/` and `data/extracted/` on the server to report honest
 * real-time readiness of the 6 expected academic source documents.
 * Never exposes absolute server paths to the browser.
 */
export function getSourceFilesStatus(): SourceFileStatus[] {
  return ACADEMIC_SOURCE_DOCUMENTS.map((doc) => {
    const filePath = path.join(PDF_DIR, doc.expectedFilename);
    const manifestPath = path.join(EXTRACTED_DIR, `${doc.id}.json`);

    let present = false;
    let sizeBytes: number | null = null;
    if (fs.existsSync(filePath)) {
      try {
        const stat = fs.statSync(filePath);
        present = stat.isFile();
        sizeBytes = stat.size;
      } catch {
        present = false;
      }
    }

    let manifestReady = false;
    let manifestStatus: SourceFileStatus["manifestStatus"] = null;
    let extractedCount = 0;

    if (fs.existsSync(manifestPath)) {
      try {
        const manifest = JSON.parse(
          fs.readFileSync(manifestPath, "utf8")
        ) as ExtractionManifest;
        manifestReady = true;
        manifestStatus = manifest.status;
        extractedCount =
          doc.role === "PRIMARY_IMP"
            ? manifest.impItems?.length ?? 0
            : manifest.textbookHeadings?.length ?? 0;
      } catch {
        manifestReady = false;
      }
    }

    return {
      id: doc.id,
      role: doc.role,
      subject: doc.subject,
      title: doc.title,
      edition: doc.edition,
      expectedFilename: doc.expectedFilename,
      present,
      sizeBytes,
      manifestReady,
      manifestStatus,
      extractedCount,
    };
  });
}

export function isAllowedSourceFilename(filename: string): boolean {
  return ACADEMIC_SOURCE_DOCUMENTS.some((d) => d.expectedFilename === filename);
}
