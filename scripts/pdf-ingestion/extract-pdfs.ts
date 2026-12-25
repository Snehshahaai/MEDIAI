import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { ACADEMIC_SOURCE_DOCUMENTS } from "../../src/lib/academic-config";
import {
  extractImpItemsFromPages,
  extractTextbookHeadingsFromPages,
} from "./parser-core";
import type { ExtractionManifest, RawPageText } from "./types";

const PDF_DIR = path.resolve(process.cwd(), "data/pdfs");
const OUT_DIR = path.resolve(process.cwd(), "data/extracted");

/**
 * Dynamically imports pdf-parse internal module path to avoid its known debug-mode
 * test file read quirk in `pdf-parse@1.1.1` when imported via index.js.
 */
async function parsePdfPerPage(buffer: Buffer): Promise<{
  totalPages: number;
  pages: RawPageText[];
}> {
  const mod = await import("pdf-parse/lib/pdf-parse.js");
  const pdfParse = (typeof mod === "function" ? mod : mod.default) as typeof mod.default;

  if (!pdfParse) {
    throw new Error("Unable to load pdf-parse parser function.");
  }

  const pages: RawPageText[] = [];

  const result = await pdfParse(buffer, {
    pagerender: async (pageData) => {
      const textContent = await pageData.getTextContent();
      let lastY: number | null = null;
      let text = "";
      for (const item of textContent.items) {
        const y = item.transform?.[5] ?? null;
        if (lastY !== null && y !== null && Math.abs(y - lastY) > 4) {
          text += "\n";
        }
        text += item.str;
        lastY = y;
      }
      pages.push({
        pageNumber: pageData.pageIndex + 1,
        text,
        charCount: text.trim().length,
      });
      return text;
    },
  });

  pages.sort((a, b) => a.pageNumber - b.pageNumber);
  return { totalPages: result.numpages, pages };
}

async function main() {
  fs.mkdirSync(PDF_DIR, { recursive: true });
  fs.mkdirSync(OUT_DIR, { recursive: true });

  console.log("\nMedLearn 2.0 — Phase 2 PDF Extraction Pipeline");
  console.log("Source Dir:", PDF_DIR);
  console.log("Output Dir:", OUT_DIR);
  console.log("─".repeat(68));

  let processed = 0;

  for (const doc of ACADEMIC_SOURCE_DOCUMENTS) {
    const filePath = path.join(PDF_DIR, doc.expectedFilename);
    const outPath = path.join(OUT_DIR, `${doc.id}.json`);

    if (!fs.existsSync(filePath)) {
      console.log(`SKIP    ${doc.expectedFilename} (missing)`);
      continue;
    }

    processed += 1;
    const buffer = fs.readFileSync(filePath);
    const sha256 = crypto.createHash("sha256").update(buffer).digest("hex");

    try {
      const { totalPages, pages } = await parsePdfPerPage(buffer);
      const totalChars = pages.reduce((sum, p) => sum + p.charCount, 0);
      const avgCharsPerPage = totalPages > 0 ? totalChars / totalPages : 0;

      // Handwritten or scanned PDFs yield almost no selectable text -> flag OCR honestly
      if (totalChars < 80 || avgCharsPerPage < 25) {
        const manifest: ExtractionManifest = {
          generatedAt: new Date().toISOString(),
          documentId: doc.id,
          role: doc.role,
          subject: doc.subject,
          filename: doc.expectedFilename,
          title: doc.title,
          edition: doc.edition,
          sha256,
          totalPages,
          totalChars,
          status: "REQUIRES_OCR",
          notes: [
            "Very little embedded text detected (likely scanned or handwritten PDF).",
            "Run OCR with human academic verification before importing IMP star priorities.",
          ],
          impItems: [],
          textbookHeadings: [],
        };
        fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2));
        console.log(
          `OCR?    ${doc.expectedFilename} (${totalPages} pages, ${totalChars} chars) → flagged REQUIRES_OCR`
        );
        continue;
      }

      if (doc.role === "PRIMARY_IMP") {
        const impItems = extractImpItemsFromPages(pages, doc.subject, doc.expectedFilename);
        const manifest: ExtractionManifest = {
          generatedAt: new Date().toISOString(),
          documentId: doc.id,
          role: doc.role,
          subject: doc.subject,
          filename: doc.expectedFilename,
          title: doc.title,
          edition: doc.edition,
          sha256,
          totalPages,
          totalChars,
          status: "EXTRACTED",
          notes: [
            `Extracted ${impItems.length} candidate IMP headings across ${totalPages} pages.`,
            "Unverified or ambiguous star markings are flagged PENDING_REVIEW instead of guessed.",
          ],
          impItems,
        };
        fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2));
        console.log(
          `OK      ${doc.expectedFilename} → ${impItems.length} IMP items (${totalPages} pages)`
        );
      } else {
        const textbookHeadings = extractTextbookHeadingsFromPages(
          pages,
          doc.subject,
          doc.expectedFilename,
          doc.title,
          doc.edition ?? "Edition unspecified"
        );
        const manifest: ExtractionManifest = {
          generatedAt: new Date().toISOString(),
          documentId: doc.id,
          role: doc.role,
          subject: doc.subject,
          filename: doc.expectedFilename,
          title: doc.title,
          edition: doc.edition,
          sha256,
          totalPages,
          totalChars,
          status: "EXTRACTED",
          notes: [
            `Indexed ${textbookHeadings.length} chapter/section headings across ${totalPages} pages.`,
            "Full copyrighted textbook passages are intentionally NOT copied into the manifest.",
          ],
          textbookHeadings,
        };
        fs.writeFileSync(outPath, JSON.stringify(manifest, null, 2));
        console.log(
          `OK      ${doc.expectedFilename} → ${textbookHeadings.length} headings (${totalPages} pages)`
        );
      }
    } catch (err) {
      console.error(`ERROR   ${doc.expectedFilename}:`, err);
    }
  }

  console.log("─".repeat(68));
  console.log(`Processed ${processed} PDF file(s). Run 'npm run ingest:map' next.\n`);
}

main();
