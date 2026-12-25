import crypto from "node:crypto";
import type { ImpPriorityState, MappingState, SubjectKey } from "../../src/types/academic";
import type {
  ExtractedImpItem,
  ExtractedTextbookHeading,
  MappingCandidate,
  RawPageText,
} from "./types";

const STOP_WORDS = new Set([
  "of",
  "the",
  "and",
  "in",
  "to",
  "for",
  "with",
  "on",
  "at",
  "by",
  "from",
  "as",
  "an",
  "a",
  "is",
  "are",
  "or",
  "its",
  "their",
  "general",
  "types",
  "short",
  "note",
  "notes",
  "essay",
  "question",
  "questions",
  "describe",
  "discuss",
  "explain",
  "enumerate",
  "classify",
  "write",
  "define",
  "imp",
  "important",
]);

/**
 * Generates a deterministic, URL-safe slug from an academic heading.
 */
export function slugifyHeading(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

/**
 * Generates a short deterministic SHA-256 content hash for deduplication and idempotency.
 */
export function shortHash(value: string): string {
  return crypto.createHash("sha256").update(value).digest("hex").slice(0, 12);
}

/**
 * Parses star priority markings from a raw IMP line.
 * Strict integrity rule:
 * - Clearly identifiable repeating star characters (`*` or `★`, 1–5) -> VERIFIED_STARS
 * - Ambiguous markers (`?`, mixed symbols, >5 stars, OCR noise) -> PENDING_REVIEW (starCount: null)
 * - No marker -> UNMARKED (starCount: null)
 */
export function parseStarPriority(rawLine: string): {
  starCount: number | null;
  priorityStatus: ImpPriorityState;
  cleanedLine: string;
  requiresReview: boolean;
  reviewReason: string | null;
} {
  const trimmed = rawLine.trim();

  // Detect explicit question/uncertainty cues from handwritten OCR
  if (/(\[\?\]|\(\?\)|illegible|unclear|\?\?)/i.test(trimmed)) {
    const cleaned = trimmed
      .replace(/(\[\?\]|\(\?\)|[★*]+|\?\?)/g, "")
      .replace(/\s+/g, " ")
      .trim();
    return {
      starCount: null,
      priorityStatus: "PENDING_REVIEW",
      cleanedLine: cleaned,
      requiresReview: true,
      reviewReason: "Uncertainty marker detected in extracted text; reviewer must verify priority.",
    };
  }

  // Match leading or trailing contiguous star tokens (e.g. "***", "★★", "(***)")
  const leadingMatch = trimmed.match(/^\(?([★*]{1,8})\)?\s*/);
  const trailingMatch = trimmed.match(/\s*\(?([★*]{1,8})\)?$/);

  const match = leadingMatch ?? trailingMatch;
  if (leadingMatch && trailingMatch && leadingMatch[0] !== trailingMatch[0]) {
    return {
      starCount: null,
      priorityStatus: "PENDING_REVIEW",
      cleanedLine: trimmed.replace(/[★*]+/g, "").replace(/\s+/g, " ").trim(),
      requiresReview: true,
      reviewReason: "Conflicting leading and trailing star markers found on line.",
    };
  }

  if (match) {
    const starRun = match[1];
    const count = starRun.length;
    const cleaned = trimmed
      .replace(match[0], "")
      .replace(/\s+/g, " ")
      .trim();

    if (count > 5) {
      return {
        starCount: null,
        priorityStatus: "PENDING_REVIEW",
        cleanedLine: cleaned,
        requiresReview: true,
        reviewReason: `Unusual star run (${count}) detected; verify against original IMP scan.`,
      };
    }

    return {
      starCount: count,
      priorityStatus: "VERIFIED_STARS",
      cleanedLine: cleaned,
      requiresReview: false,
      reviewReason: null,
    };
  }

  return {
    starCount: null,
    priorityStatus: "UNMARKED",
    cleanedLine: trimmed,
    requiresReview: false,
    reviewReason: null,
  };
}

/**
 * Normalises a raw topic heading by removing leading list numbering (e.g. "12.", "a)", "-")
 * while preserving medical capitalization and terminology.
 */
export function normalizeTopicHeading(line: string): string {
  return line
    .replace(/^\s*(?:\d+[.)]\s*|[a-zA-Z][.)]\s*|[-•▪◦–—]\s*)/, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Heuristic detector for section headers inside IMP documents
 * (e.g. "GENERAL PATHOLOGY", "UNIT II: HAEMATOLOGY", "LONG ESSAYS:").
 */
export function isSectionHeader(line: string): boolean {
  const cleaned = line.trim();
  if (cleaned.length < 4 || cleaned.length > 72) return false;
  if (/^(UNIT|SECTION|PART|MODULE|SYSTEM)\s+[IVX\d]+/i.test(cleaned)) return true;
  if (cleaned.endsWith(":") && cleaned.split(" ").length <= 6) return true;
  const lettersOnly = cleaned.replace(/[^A-Za-z]/g, "");
  return (
    lettersOnly.length >= 6 &&
    lettersOnly === lettersOnly.toUpperCase() &&
    !/[★*?]/.test(cleaned)
  );
}

/**
 * Extracts structured IMP topic records from page-level text while preserving
 * exact extraction page numbers and never guessing unclear star counts.
 */
export function extractImpItemsFromPages(
  pages: RawPageText[],
  subject: SubjectKey,
  sourceDocument: string
): ExtractedImpItem[] {
  const items: ExtractedImpItem[] = [];
  const seenKeys = new Set<string>();
  let currentSection: string | null = null;

  for (const page of pages) {
    const lines = page.text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length >= 3);

    for (const rawLine of lines) {
      // Skip pure page numbers or footer markers
      if (/^(page\s*)?\d+(\s*of\s*\d+)?$/i.test(rawLine)) continue;

      if (isSectionHeader(rawLine)) {
        currentSection = rawLine.replace(/:$/, "").trim();
        continue;
      }

      const unnumbered = normalizeTopicHeading(rawLine);
      const parsed = parseStarPriority(unnumbered);
      const normalizedTitle = normalizeTopicHeading(parsed.cleanedLine);
      if (normalizedTitle.length < 3 || normalizedTitle.length > 180) continue;

      const dedupeKey = `${subject}:${normalizedTitle.toLowerCase()}:${currentSection ?? ""}`;
      if (seenKeys.has(dedupeKey)) continue;
      seenKeys.add(dedupeKey);

      items.push({
        id: `${subject}-imp-${shortHash(`${page.pageNumber}:${rawLine}`)}`,
        subject,
        sourceDocument,
        rawLine,
        normalizedTitle,
        sectionLabel: currentSection,
        starCount: parsed.starCount,
        priorityStatus: parsed.priorityStatus,
        extractionPage: page.pageNumber,
        requiresReview: parsed.requiresReview,
        reviewReason: parsed.reviewReason,
      });
    }
  }

  return items;
}

/**
 * Extracts chapter and major heading references from supporting textbook PDFs
 * without reproducing copyrighted full-page passages.
 */
export function extractTextbookHeadingsFromPages(
  pages: RawPageText[],
  subject: SubjectKey,
  sourceDocument: string,
  bookTitle: string,
  edition: string
): ExtractedTextbookHeading[] {
  const headings: ExtractedTextbookHeading[] = [];
  let currentChapter: string | null = null;

  for (const page of pages) {
    const lines = page.text
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => l.length >= 4);

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      if (/^chapter\s+\d+/i.test(line)) {
        currentChapter = line.slice(0, 110);
      }

      if (isSectionHeader(line) || /^chapter\s+\d+/i.test(line)) {
        const excerpt = lines
          .slice(i + 1, i + 3)
          .join(" ")
          .slice(0, 180);

        headings.push({
          id: `${subject}-tb-${shortHash(`${page.pageNumber}:${line}`)}`,
          subject,
          sourceDocument,
          bookTitle,
          edition,
          heading: line.replace(/:$/, "").slice(0, 140),
          chapterLabel: currentChapter,
          extractionPage: page.pageNumber,
          excerptPreview: excerpt,
        });
      }
    }
  }

  return headings;
}

/**
 * Tokenizes medical headings into lowercase content tokens for lexical matching.
 */
export function tokenizeMedicalText(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/)
    .map((t) => t.replace(/^-+|-+$/g, ""))
    .filter((t) => t.length >= 3 && !STOP_WORDS.has(t));
}

/**
 * Computes overlap similarity between an IMP topic and a textbook heading.
 * Returns a score in [0, 1].
 */
export function computeHeadingSimilarity(impTitle: string, heading: string): number {
  const aTokens = tokenizeMedicalText(impTitle);
  const bTokens = tokenizeMedicalText(heading);
  if (aTokens.length === 0 || bTokens.length === 0) return 0;

  const bSet = new Set(bTokens);
  let matched = 0;
  for (const tok of aTokens) {
    if (bSet.has(tok)) matched += 1;
    else if (bTokens.some((b) => b.startsWith(tok) || tok.startsWith(b))) {
      matched += 0.6;
    }
  }

  const recall = matched / aTokens.length;
  const precision = matched / bTokens.length;
  const denom = recall + precision;
  return denom === 0 ? 0 : Math.min(1, Number(((2 * recall * precision) / denom).toFixed(3)));
}

/**
 * Maps an extracted IMP item against candidate textbook headings using strict
 * confidence thresholds so ambiguous matches are ALWAYS flagged for review.
 */
export function mapImpToBestTextbookHeading(
  imp: ExtractedImpItem,
  headings: ExtractedTextbookHeading[]
): MappingCandidate {
  let bestScore = 0;
  let bestHeading: ExtractedTextbookHeading | null = null;

  for (const h of headings) {
    if (h.subject !== imp.subject) continue;
    const score = computeHeadingSimilarity(imp.normalizedTitle, h.heading);
    if (score > bestScore) {
      bestScore = score;
      bestHeading = h;
    }
  }

  let mappingStatus: MappingState = "UNMAPPED";
  let reviewNotes: string | null = "No confident textbook heading match found; assign manually.";

  if (bestHeading && bestScore >= 0.6) {
    mappingStatus = "MAPPED";
    reviewNotes =
      "Auto-mapped by heading similarity. Reviewer must verify textbook page citation before publishing.";
  } else if (bestHeading && bestScore >= 0.3) {
    mappingStatus = "PENDING_ACADEMIC_REVIEW";
    reviewNotes = `Candidate match (${bestScore}) requires faculty confirmation before locking chapter mapping.`;
  }

  return {
    impId: imp.id,
    subject: imp.subject,
    originalImpName: imp.normalizedTitle,
    starCount: imp.starCount,
    priorityStatus: imp.priorityStatus,
    extractionPage: imp.extractionPage,
    mappingStatus,
    confidenceScore: bestScore,
    matchedTextbookHeading: bestHeading && bestScore >= 0.3 ? bestHeading.heading : null,
    matchedChapterLabel: bestHeading && bestScore >= 0.3 ? bestHeading.chapterLabel : null,
    matchedPageNumber: bestHeading && bestScore >= 0.3 ? bestHeading.extractionPage : null,
    isPageVerified: false,
    reviewNotes,
  };
}
