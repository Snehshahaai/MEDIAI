import { describe, it, expect } from "vitest";
import {
  computeHeadingSimilarity,
  extractImpItemsFromPages,
  mapImpToBestTextbookHeading,
  normalizeTopicHeading,
  parseStarPriority,
  slugifyHeading,
} from "../../scripts/pdf-ingestion/parser-core";
import { isAllowedSourceFilename } from "@/services/source-status-service";

describe("PDF ingestion parser-core", () => {
  it("extracts verified star counts strictly when unambiguous", () => {
    const three = parseStarPriority("*** Granulomatous inflammation");
    expect(three.starCount).toBe(3);
    expect(three.priorityStatus).toBe("VERIFIED_STARS");
    expect(three.cleanedLine).toBe("Granulomatous inflammation");
    expect(three.requiresReview).toBe(false);

    const trailing = parseStarPriority("Iron deficiency anaemia (★★)");
    expect(trailing.starCount).toBe(2);
    expect(trailing.priorityStatus).toBe("VERIFIED_STARS");
  });

  it("flags ambiguous or unclear OCR priority markings instead of guessing", () => {
    const unclear = parseStarPriority("Amyloidosis [?] **");
    expect(unclear.starCount).toBeNull();
    expect(unclear.priorityStatus).toBe("PENDING_REVIEW");
    expect(unclear.requiresReview).toBe(true);

    const excessive = parseStarPriority("******* Shock");
    expect(excessive.starCount).toBeNull();
    expect(excessive.priorityStatus).toBe("PENDING_REVIEW");
  });

  it("marks lines without stars as UNMARKED", () => {
    const res = parseStarPriority("Wound healing");
    expect(res.starCount).toBeNull();
    expect(res.priorityStatus).toBe("UNMARKED");
  });

  it("slugifies and normalizes topic headings", () => {
    expect(normalizeTopicHeading("12. Acute Inflammation")).toBe("Acute Inflammation");
    expect(slugifyHeading("Iron Deficiency Anaemia (IDA)")).toBe("iron-deficiency-anaemia-ida");
  });

  it("extracts structured IMP items with exact 1-based page numbers", () => {
    const items = extractImpItemsFromPages(
      [
        {
          pageNumber: 2,
          charCount: 120,
          text: "GENERAL PATHOLOGY\n1. *** Necrosis and Apoptosis\n2. Pathological Calcification\n3. Amyloidosis [?]",
        },
      ],
      "pathology",
      "pathology-imps.pdf"
    );

    expect(items).toHaveLength(3);
    expect(items[0].sectionLabel).toBe("GENERAL PATHOLOGY");
    expect(items[0].extractionPage).toBe(2);
    expect(items[0].starCount).toBe(3);
    expect(items[2].priorityStatus).toBe("PENDING_REVIEW");
  });
});

describe("IMP-to-textbook mapping engine", () => {
  it("scores matching headings highly and flags uncertain matches for review", () => {
    expect(
      computeHeadingSimilarity("Iron Deficiency Anaemia", "Chapter 14: Iron Deficiency Anaemia")
    ).toBeGreaterThan(0.6);

    const [imp] = extractImpItemsFromPages(
      [{ pageNumber: 1, charCount: 40, text: "*** Iron Deficiency Anaemia" }],
      "pathology",
      "pathology-imps.pdf"
    );

    const mapped = mapImpToBestTextbookHeading(imp, [
      {
        id: "tb-1",
        subject: "pathology",
        sourceDocument: "ramadas-nayak-pathology-4e.pdf",
        bookTitle: "Ramadas Nayak",
        edition: "4e",
        heading: "Iron Deficiency Anaemia",
        chapterLabel: "Chapter 14: Haematology",
        extractionPage: 210,
        excerptPreview: "Microcytic hypochromic anaemia",
      },
    ]);

    expect(mapped.mappingStatus).toBe("MAPPED");
    expect(mapped.isPageVerified).toBe(false);
    expect(mapped.matchedPageNumber).toBe(210);

    const unmapped = mapImpToBestTextbookHeading(imp, []);
    expect(unmapped.mappingStatus).toBe("UNMAPPED");
    expect(unmapped.matchedPageNumber).toBeNull();
  });
});

describe("source filename allowlist security", () => {
  it("accepts only the 6 authorized PDF filenames and rejects path traversal", () => {
    expect(isAllowedSourceFilename("LATEST Pathology Imps_260901_120610.pdf")).toBe(true);
    expect(isAllowedSourceFilename("KDT 10th edition (1).pdf")).toBe(true);
    expect(isAllowedSourceFilename("Essentials of Microbiology by Apurba S Sastry.pdf")).toBe(true);
    expect(isAllowedSourceFilename("Basic and Clinical Pharmacology 14th Edition (www.myuptodate.com).pdf")).toBe(false);
    expect(isAllowedSourceFilename("../.env.local")).toBe(false);
    expect(isAllowedSourceFilename("random-upload.pdf")).toBe(false);
  });
});
