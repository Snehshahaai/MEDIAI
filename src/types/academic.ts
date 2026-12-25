export type SubjectKey = "pathology" | "pharmacology" | "microbiology";

export type SourceOriginType = "IMP_CORE" | "TEXTBOOK_EXTENDED" | "SUPPLEMENTARY_UPDATED";

export type ImpPriorityState = "VERIFIED_STARS" | "PENDING_REVIEW" | "UNMARKED" | "NOT_IMP";

export type MappingState = "MAPPED" | "PENDING_ACADEMIC_REVIEW" | "UNMAPPED";

export interface AcademicUnitOutline {
  slug: string;
  title: string;
  description: string;
  sourceOrigin: SourceOriginType;
  plannedDomains: string[];
  practicalFocus: string;
}

export interface AcademicSourceDoc {
  id: string;
  role: "PRIMARY_IMP" | "TEXTBOOK";
  subject: SubjectKey;
  title: string;
  edition?: string;
  expectedFilename: string;
  description: string;
}

export interface SubjectMetadata {
  key: SubjectKey;
  enumKey: "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY";
  code: string;
  name: string;
  shortTagline: string;
  description: string;
  href: string;
  accentClass: string;
  softBgClass: string;
  borderClass: string;
  textAccentClass: string;
  chartColor: string;
  primaryImpDoc: string;
  supportingTextbook: string;
  textbookEdition: string;
  units: AcademicUnitOutline[];
  practicalCategories: string[];
  interactiveTools: string[];
  topicPageStructure: string[];
}

export interface ImpCoverageSubjectSummary {
  subject: SubjectKey;
  label: string;
  primarySourceFile: string;
  supportingTextbook: string;
  totalExtracted: number;
  mappedToTextbooks: number;
  completedLessons: number;
  withDiagrams: number;
  withPracticals: number;
  withQuestions: number;
  pendingVerification: number;
  statusNote: string;
}

export interface CrossSubjectLinkExample {
  concept: string;
  summary: string;
  pathology: { title: string; points: string[] };
  microbiology: { title: string; points: string[] };
  pharmacology: { title: string; points: string[] };
}
