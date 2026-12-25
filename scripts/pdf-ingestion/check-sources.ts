import fs from "node:fs";
import path from "node:path";
import { ACADEMIC_SOURCE_DOCUMENTS } from "../../src/lib/academic-config";

const PDF_DIR = path.resolve(process.cwd(), "data/pdfs");

function main() {
  console.log("\nMedLearn 2.0 — Academic Source PDF Check");
  console.log("Directory:", PDF_DIR);
  console.log("─".repeat(64));

  if (!fs.existsSync(PDF_DIR)) {
    fs.mkdirSync(PDF_DIR, { recursive: true });
    console.log("Created missing directory data/pdfs/ (kept git-ignored for copyright safety).");
  }

  let presentCount = 0;

  for (const doc of ACADEMIC_SOURCE_DOCUMENTS) {
    const filePath = path.join(PDF_DIR, doc.expectedFilename);
    const exists = fs.existsSync(filePath);
    if (exists) presentCount++;
    const status = exists ? "FOUND  " : "MISSING";
    const roleTag = doc.role === "PRIMARY_IMP" ? "[PRIMARY IMP]" : "[TEXTBOOK]   ";
    console.log(`${status}  ${roleTag}  ${doc.expectedFilename} — ${doc.title}`);
  }

  console.log("─".repeat(64));
  console.log(`Found ${presentCount} of ${ACADEMIC_SOURCE_DOCUMENTS.length} expected source PDFs.`);
  if (presentCount < ACADEMIC_SOURCE_DOCUMENTS.length) {
    console.log(
      "\nPlace the missing PDFs in data/pdfs/ using the exact filenames above before running Phase 2 extraction."
    );
    console.log(
      "Note: MedLearn 2.0 never fabricates page numbers or IMP priority star markings for missing documents.\n"
    );
  }
}

main();
