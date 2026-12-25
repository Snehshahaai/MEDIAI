import type { SubjectKey, ImpPriorityState, MappingState } from "@/types/academic";

export type ExtractionStatus = "EXTRACTED" | "REQUIRES_OCR" | "MISSING_FILE" | "ERROR";

export interface RawPageText {
  pageNumber: number; // 1-based page index directly from the PDF parser
  text: string;
  charCount: number;
}

export interface ExtractedImpItem {
  id: string;
  subject: SubjectKey;
  sourceDocument: string;
  rawLine: string;
  normalizedTitle: string;
  sectionLabel: string | null;
  starCount: number | null;
  priorityStatus: ImpPriorityState;
  extractionPage: number;
  requiresReview: boolean;
  reviewReason: string | null;
}

export interface ExtractedTextbookHeading {
  id: string;
  subject: SubjectKey;
  sourceDocument: string;
  bookTitle: string;
  edition: string;
  heading: string;
  chapterLabel: string | null;
  extractionPage: number;
  excerptPreview: string; // short preview for mapping/indexing only, never full copyrighted page
}

export interface ExtractionManifest {
  generatedAt: string;
  documentId: string;
  role: "PRIMARY_IMP" | "TEXTBOOK";
  subject: SubjectKey;
  filename: string;
  title: string;
  edition?: string;
  sha256: string;
  totalPages: number;
  totalChars: number;
  status: ExtractionStatus;
  notes: string[];
  impItems?: ExtractedImpItem[];
  textbookHeadings?: ExtractedTextbookHeading[];
}

export interface MappingCandidate {
  impId: string;
  subject: SubjectKey;
  originalImpName: string;
  starCount: number | null;
  priorityStatus: ImpPriorityState;
  extractionPage: number;
  mappingStatus: MappingState;
  confidenceScore: number;
  matchedTextbookHeading: string | null;
  matchedChapterLabel: string | null;
  matchedPageNumber: number | null; // extraction page, still pending human verification
  isPageVerified: false; // strictly false until academic reviewer confirms
  reviewNotes: string | null;
}

export interface MappingReport {
  generatedAt: string;
  totals: {
    extracted: number;
    mapped: number;
    pendingReview: number;
    unmapped: number;
  };
  bySubject: Record<
    SubjectKey,
    {
      extracted: number;
      mapped: number;
      pendingReview: number;
      unmapped: number;
    }
  >;
  mappings: MappingCandidate[];
}

export interface SourceFileStatus {
  id: string;
  role: "PRIMARY_IMP" | "TEXTBOOK";
  subject: SubjectKey;
  title: string;
  edition?: string;
  expectedFilename: string;
  present: boolean;
  sizeBytes: number | null;
  manifestReady: boolean;
  manifestStatus: ExtractionStatus | null;
  extractedCount: number;
}
