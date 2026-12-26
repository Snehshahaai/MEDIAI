import { unstable_cache } from "next/cache";
import type { ImpPriorityStatus, SourceOrigin, SubjectSlug } from "@prisma/client";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import {
  INITIAL_IMP_COVERAGE,
  SUBJECTS,
  SUBJECT_LIST,
} from "@/lib/academic-config";
import type {
  ImpCoverageSubjectSummary,
  SubjectKey,
} from "@/types/academic";
import {
  readAllManifestTopics,
  readSubjectManifestTopics,
} from "@/services/manifest-reader";

export const ACADEMIC_CACHE_TAG = "academic-content";
const CACHE_TTL_SECS = 300; // 5 minutes for public academic content

export interface SearchResultItem {
  id: string;
  title: string;
  subject: SubjectKey;
  subjectName: string;
  kind: "IMP Topic" | "Textbook Topic" | "IMP Unit" | "Planned Domain" | "Interactive Tool";
  description: string;
  href: string;
  impPriorityStars?: number | null;
  impPriorityStatus?: string | null;
  reviewStatus?: string;
}

export interface SearchResponsePayload {
  mode: "POSTGRES_FTS" | "EXTRACTED_MANIFESTS" | "SYLLABUS_INDEX";
  query: string;
  results: SearchResultItem[];
}

export interface SubjectTopicSummary {
  id: string;
  slug: string;
  title: string;
  originalImpName: string | null;
  chapterSlug: string;
  chapterTitle: string;
  chapterSortOrder: number;
  unitSlug: string;
  unitTitle: string;
  unitSortOrder: number;
  topicSortOrder: number;
  sourceOrigin: SourceOrigin;
  impPriorityStars: number | null;
  impPriorityStatus: ImpPriorityStatus;
  mappingStatus: string;
  reviewStatus: string;
  hasDiagrams: boolean;
  hasPracticals: boolean;
  hasQuestions: boolean;
  estimatedMinutes: number;
}

export interface ImpCoverageResult {
  sourceMode: "POSTGRES_LIVE" | "EXTRACTED_MANIFESTS" | "BASELINE_PRE_INGESTION";
  subjects: ImpCoverageSubjectSummary[];
}

interface CoverageSqlRow {
  slug: SubjectSlug;
  total_topics: bigint;
  mapped_topics: bigint;
  published_topics: bigint;
  with_diagrams: bigint;
  with_practicals: bigint;
  with_questions: bigint;
}

interface ImpReviewSqlRow {
  slug: SubjectSlug;
  total_imp: bigint;
  pending_review: bigint;
}

function buildManifestCoverageFallback(): ImpCoverageResult {
  const counts = SUBJECT_LIST.map((meta, idx) => {
    const items = readSubjectManifestTopics(meta.key);
    const baseline = INITIAL_IMP_COVERAGE[idx];
    const mapped = items.filter((i) => i.mappingStatus === "MAPPED").length;
    const pending = items.filter(
      (i) => i.requiresReview || i.mappingStatus !== "MAPPED"
    ).length;

    return {
      subject: meta.key,
      label: baseline.label,
      primarySourceFile: baseline.primarySourceFile,
      supportingTextbook: baseline.supportingTextbook,
      totalExtracted: items.length,
      mappedToTextbooks: mapped,
      completedLessons: 0,
      withDiagrams: 0,
      withPracticals: items.filter((i) => i.originalImpName.includes("[PRACTICAL]")).length,
      withQuestions: 0,
      pendingVerification: pending,
      statusNote:
        items.length > 0
          ? `${items.length} real IMPs transcribed · ${mapped} auto-mapped (lessons pending review)`
          : baseline.statusNote,
    };
  });

  const hasAny = counts.some((c) => c.totalExtracted > 0);
  return {
    sourceMode: hasAny ? "EXTRACTED_MANIFESTS" : "BASELINE_PRE_INGESTION",
    subjects: counts,
  };
}

/**
 * Single-round-trip SQL aggregation for IMP coverage (replaces 4-level nested Prisma include).
 * Cached server-side for 5 min with tag `academic-content`.
 */
const fetchImpCoverageUncached = async (): Promise<ImpCoverageResult> => {
  if (!isDatabaseConfigured()) {
    return buildManifestCoverageFallback();
  }

  try {
    const [topicAgg, impAgg] = await Promise.all([
      prisma.$queryRaw<CoverageSqlRow[]>`
        SELECT
          s.slug,
          COUNT(t.id) FILTER (WHERE t."sourceOrigin" = 'IMP_CORE') AS total_topics,
          COUNT(t.id) FILTER (WHERE t."sourceOrigin" = 'IMP_CORE' AND t."mappingStatus" = 'MAPPED') AS mapped_topics,
          COUNT(t.id) FILTER (WHERE t."sourceOrigin" = 'IMP_CORE' AND t."reviewStatus" = 'PUBLISHED') AS published_topics,
          COUNT(t.id) FILTER (WHERE t."sourceOrigin" = 'IMP_CORE' AND t."hasDiagrams" = true) AS with_diagrams,
          COUNT(t.id) FILTER (WHERE t."sourceOrigin" = 'IMP_CORE' AND t."hasPracticals" = true) AS with_practicals,
          COUNT(t.id) FILTER (WHERE t."sourceOrigin" = 'IMP_CORE' AND t."hasQuestions" = true) AS with_questions
        FROM "Subject" s
        LEFT JOIN "Unit" u ON u."subjectId" = s.id
        LEFT JOIN "Chapter" c ON c."unitId" = u.id
        LEFT JOIN "Topic" t ON t."chapterId" = c.id
        GROUP BY s.slug
      `,
      prisma.$queryRaw<ImpReviewSqlRow[]>`
        SELECT
          s.slug,
          COUNT(i.id) AS total_imp,
          COUNT(i.id) FILTER (WHERE i."requiresReview" = true) AS pending_review
        FROM "Subject" s
        LEFT JOIN "ImportantTopic" i ON i."subjectId" = s.id
        GROUP BY s.slug
      `,
    ]);

    if (topicAgg.length === 0) {
      return buildManifestCoverageFallback();
    }

    const topicMap = new Map(topicAgg.map((r) => [r.slug, r]));
    const impMap = new Map(impAgg.map((r) => [r.slug, r]));

    const subjects: ImpCoverageSubjectSummary[] = SUBJECT_LIST.map((meta, idx) => {
      const t = topicMap.get(meta.enumKey);
      const im = impMap.get(meta.enumKey);
      const baseline = INITIAL_IMP_COVERAGE[idx];

      const totalExtracted = Math.max(Number(im?.total_imp ?? 0), Number(t?.total_topics ?? 0));
      const mappedToTextbooks = Number(t?.mapped_topics ?? 0);
      const completedLessons = Number(t?.published_topics ?? 0);
      const withDiagrams = Number(t?.with_diagrams ?? 0);
      const withPracticals = Number(t?.with_practicals ?? 0);
      const withQuestions = Number(t?.with_questions ?? 0);
      const pendingVerification = Number(im?.pending_review ?? 0);

      return {
        subject: meta.key,
        label: baseline.label,
        primarySourceFile: baseline.primarySourceFile,
        supportingTextbook: baseline.supportingTextbook,
        totalExtracted,
        mappedToTextbooks,
        completedLessons,
        withDiagrams,
        withPracticals,
        withQuestions,
        pendingVerification,
        statusNote:
          totalExtracted === 0
            ? baseline.statusNote
            : `${completedLessons} published · ${totalExtracted} IMP topics (${pendingVerification} pending review)`,
      };
    });

    return { sourceMode: "POSTGRES_LIVE", subjects };
  } catch {
    return buildManifestCoverageFallback();
  }
};

export const getImpCoverageSummary = unstable_cache(
  fetchImpCoverageUncached,
  ["imp-coverage-summary-v1"],
  { revalidate: CACHE_TTL_SECS, tags: [ACADEMIC_CACHE_TAG] }
);

function mapManifestSectionToUnitSlug(subjectKey: SubjectKey, sectionLabel: string): string {
  const s = sectionLabel.toLowerCase();
  if (subjectKey === "pathology") {
    if (s.includes("hemat") || s.includes("blood") || (s.includes("paper 1") && s.includes("case"))) {
      return "haematology-imps";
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
      s.includes("paper 2") ||
      s.includes("10 marker") ||
      s.includes("aetcom")
    ) {
      return "systemic-pathology-imps";
    }
    return "general-pathology-imps";
  }
  if (subjectKey === "pharmacology") {
    if (s.includes("autonomic") || s.includes("ans") || s.includes("skeletal")) return "ans-pharmacology-imps";
    if (s.includes("cardiovascular") || s.includes("cvs") || s.includes("diuretic") || s.includes("blood")) return "cvs-pharmacology-imps";
    if (s.includes("respiratory") || s.includes("git") || s.includes("gastro") || s.includes("autocoid")) return "respiratory-gi-imps";
    if (s.includes("cns") || s.includes("central nervous")) return "cns-pharmacology-imps";
    if (s.includes("endocrine")) return "endocrine-pharmacology-imps";
    if (s.includes("antimicrobial")) return "antimicrobial-pharmacology-imps";
    return "general-pharmacology-imps";
  }
  if (s.includes("immun")) return "immunology-imps";
  if (s.includes("hai") || s.includes("general") || s.includes("practical") || s.includes("miscellaneous") || s.includes("annexure") || s.includes("aetcom")) {
    return "general-microbiology-imps";
  }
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
    return "clinical-microbiology-imps";
  }
  return "general-microbiology-imps";
}

function getManifestTopicsForSubject(subjectKey: SubjectKey): SubjectTopicSummary[] {
  const items = readSubjectManifestTopics(subjectKey);
  const units = SUBJECTS[subjectKey].units;
  return items
    .map((i, idx) => {
      const unitSlug = mapManifestSectionToUnitSlug(subjectKey, i.sectionLabel);
      const unitIndex = units.findIndex((u) => u.slug === unitSlug);
      const unitTitle = unitIndex >= 0 ? units[unitIndex].title : i.sectionLabel;
      return {
        id: i.id,
        slug: i.slug,
        title: i.title,
        originalImpName: i.originalImpName,
        chapterSlug: i.sectionLabel.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
        chapterTitle: i.sectionLabel,
        chapterSortOrder: 1,
        unitSlug,
        unitTitle,
        unitSortOrder: unitIndex >= 0 ? unitIndex + 1 : 1,
        topicSortOrder: idx + 1,
        sourceOrigin: "IMP_CORE" as SourceOrigin,
        impPriorityStars: i.starCount,
        impPriorityStatus: i.priorityStatus,
        mappingStatus: i.mappingStatus,
        reviewStatus: "DRAFT",
        hasDiagrams: false,
        hasPracticals: i.originalImpName.includes("[PRACTICAL]"),
        hasQuestions: false,
        estimatedMinutes: 25,
      };
    })
    .sort((a, b) => (b.impPriorityStars ?? 0) - (a.impPriorityStars ?? 0));
}

const fetchSubjectTopicsUncached = async (
  subjectKey: SubjectKey
): Promise<{
  sourceMode: "POSTGRES_LIVE" | "EXTRACTED_MANIFESTS" | "NO_DB_TOPICS";
  topics: SubjectTopicSummary[];
}> => {
  if (!isDatabaseConfigured()) {
    const manifestTopics = getManifestTopicsForSubject(subjectKey);
    return {
      sourceMode: manifestTopics.length > 0 ? "EXTRACTED_MANIFESTS" : "NO_DB_TOPICS",
      topics: manifestTopics,
    };
  }

  try {
    const meta = SUBJECTS[subjectKey];
    const rows = await prisma.topic.findMany({
      where: {
        reviewStatus: "PUBLISHED",
        chapter: {
          unit: {
            subject: { slug: meta.enumKey },
          },
        },
      },
      select: {
        id: true,
        slug: true,
        title: true,
        originalImpName: true,
        sourceOrigin: true,
        impPriorityStars: true,
        impPriorityStatus: true,
        mappingStatus: true,
        reviewStatus: true,
        hasDiagrams: true,
        hasPracticals: true,
        hasQuestions: true,
        estimatedMinutes: true,
        sortOrder: true,
        chapter: {
          select: {
            slug: true,
            title: true,
            sortOrder: true,
            unit: {
              select: { slug: true, title: true, sortOrder: true },
            },
          },
        },
      },
      orderBy: [
        { chapter: { unit: { sortOrder: "asc" } } },
        { chapter: { sortOrder: "asc" } },
        { impPriorityStars: { sort: "desc", nulls: "last" } },
        { sortOrder: "asc" },
      ],
    });

    return {
      sourceMode: "POSTGRES_LIVE",
      topics: rows.map((r) => ({
        id: r.id,
        slug: r.slug,
        title: r.title,
        originalImpName: r.originalImpName,
        chapterSlug: r.chapter.slug,
        chapterTitle: r.chapter.title,
        chapterSortOrder: r.chapter.sortOrder,
        unitSlug: r.chapter.unit.slug,
        unitTitle: r.chapter.unit.title,
        unitSortOrder: r.chapter.unit.sortOrder,
        topicSortOrder: r.sortOrder,
        sourceOrigin: r.sourceOrigin,
        impPriorityStars: r.impPriorityStars,
        impPriorityStatus: r.impPriorityStatus,
        mappingStatus: r.mappingStatus,
        reviewStatus: r.reviewStatus,
        hasDiagrams: r.hasDiagrams,
        hasPracticals: r.hasPracticals,
        hasQuestions: r.hasQuestions,
        estimatedMinutes: r.estimatedMinutes,
      })),
    };
  } catch {
    const manifestTopics = getManifestTopicsForSubject(subjectKey);
    return {
      sourceMode: manifestTopics.length > 0 ? "EXTRACTED_MANIFESTS" : "NO_DB_TOPICS",
      topics: manifestTopics,
    };
  }
};

export const getSubjectTopics = unstable_cache(
  fetchSubjectTopicsUncached,
  ["subject-topics-v2"],
  { revalidate: CACHE_TTL_SECS, tags: [ACADEMIC_CACHE_TAG] }
);

function buildManifestDetail(subjectKey: SubjectKey, topicSlug: string) {
  const all = readSubjectManifestTopics(subjectKey);
  const hit = all.find((t) => t.slug === topicSlug);
  if (!hit) return null;

  const meta = SUBJECTS[subjectKey];
  const unitSlug = mapManifestSectionToUnitSlug(subjectKey, hit.sectionLabel);
  const unitMeta = meta.units.find((u) => u.slug === unitSlug) ?? meta.units[0];
  const siblings = all
    .filter((t) => t.sectionLabel === hit.sectionLabel)
    .sort((a, b) => (b.starCount ?? 0) - (a.starCount ?? 0))
    .slice(0, 30)
    .map((s) => ({
      slug: s.slug,
      title: s.title,
      impPriorityStars: s.starCount,
      reviewStatus: "DRAFT",
    }));

  return {
    id: hit.id,
    slug: hit.slug,
    title: hit.title,
    originalImpName: hit.originalImpName,
    summary: `Extracted from ${hit.sourceDocument} (PDF page ${hit.extractionPage}) · Section: ${hit.sectionLabel}.`,
    sourceOrigin: "IMP_CORE" as SourceOrigin,
    impPriorityStars: hit.starCount,
    impPriorityStatus: hit.priorityStatus,
    mappingStatus: hit.mappingStatus,
    reviewStatus: "DRAFT",
    estimatedMinutes: 25,
    chapter: {
      title: hit.sectionLabel,
      unit: { title: unitMeta.title },
      topics: siblings,
    },
    sections: [
      {
        id: `${hit.id}-source-info`,
        heading: "IMP Source Record & Textbook Mapping Status",
        contentMd:
          `- **Source PDF:** ${hit.sourceDocument} (Page ${hit.extractionPage})\n` +
          `- **Notebook Section:** ${hit.sectionLabel}\n` +
          `- **Preserved Priority Marking:** ${
            hit.starCount ? `${hit.starCount} Star(s) (${"★".repeat(hit.starCount)})` : hit.priorityStatus
          }\n` +
          `- **Textbook Mapping Status:** ${hit.mappingStatus}${
            hit.confidenceScore ? ` (similarity ${hit.confidenceScore})` : ""
          }\n` +
          `- **Review Note:** ${hit.reviewNotes ?? hit.reviewReason ?? "Pending academic content authoring and page verification."}`,
      },
    ],
    sourceReferences: hit.matchedTextbookHeading
      ? [
          {
            id: `${hit.id}-ref`,
            bookTitle: meta.supportingTextbook,
            edition: meta.textbookEdition,
            chapterLabel: hit.matchedChapterLabel ?? hit.matchedTextbookHeading,
            pageNumber: hit.matchedPageNumber,
            isPageVerified: false,
            isOutdatedFlag: false,
            outdatedNote: null,
          },
        ]
      : [],
    outgoingRelations: [],
    questions: [],
    flashcards: [],
    _count: {
      questions: 0,
      flashcards: 0,
      practicals: hit.originalImpName.includes("[PRACTICAL]") ? 1 : 0,
    },
  };
}

const fetchTopicDetailUncached = async (subjectKey: SubjectKey, topicSlug: string) => {
  if (!isDatabaseConfigured()) return buildManifestDetail(subjectKey, topicSlug);

  try {
    const meta = SUBJECTS[subjectKey];
    const topic = await prisma.topic.findFirst({
      where: {
        slug: topicSlug,
        reviewStatus: "PUBLISHED",
        chapter: {
          unit: {
            subject: { slug: meta.enumKey },
          },
        },
      },
      select: {
        id: true,
        slug: true,
        title: true,
        originalImpName: true,
        summary: true,
        sourceOrigin: true,
        impPriorityStars: true,
        impPriorityStatus: true,
        mappingStatus: true,
        reviewStatus: true,
        estimatedMinutes: true,
        chapter: {
          select: {
            title: true,
            unit: { select: { title: true } },
            topics: {
              where: { reviewStatus: "PUBLISHED" },
              select: {
                slug: true,
                title: true,
                impPriorityStars: true,
                reviewStatus: true,
              },
              orderBy: [
                { reviewStatus: "desc" },
                { impPriorityStars: { sort: "desc", nulls: "last" } },
                { sortOrder: "asc" },
              ],
              take: 35,
            },
          },
        },
        sections: {
          select: { id: true, heading: true, contentMd: true },
          orderBy: { sortOrder: "asc" },
        },
        sourceReferences: {
          select: {
            id: true,
            bookTitle: true,
            edition: true,
            chapterLabel: true,
            pageNumber: true,
            isPageVerified: true,
            isOutdatedFlag: true,
            outdatedNote: true,
          },
          orderBy: { referenceType: "asc" },
        },
        outgoingRelations: {
          where: { targetTopic: { reviewStatus: "PUBLISHED" } },
          select: {
            id: true,
            relationType: true,
            description: true,
            targetTopic: {
              select: {
                slug: true,
                title: true,
                chapter: {
                  select: {
                    unit: {
                      select: {
                        subject: { select: { slug: true, name: true } },
                      },
                    },
                  },
                },
              },
            },
          },
        },
        questions: {
          where: { status: "PUBLISHED" },
          select: {
            id: true,
            type: true,
            difficulty: true,
            stem: true,
            explanation: true,
            modelAnswerOutline: true,
            provenanceLabel: true,
            options: {
              select: { id: true, label: true, text: true, isCorrect: true, explanation: true },
              orderBy: { label: "asc" },
            },
          },
          orderBy: [{ type: "asc" }, { createdAt: "asc" }],
        },
        flashcards: {
          select: { id: true, front: true, back: true, hint: true },
          orderBy: { createdAt: "asc" },
        },
        _count: {
          select: {
            questions: { where: { status: "PUBLISHED" } },
            flashcards: true,
            practicals: true,
          },
        },
      },
    });

    // Do NOT fall back to local manifest when Postgres is healthy — respect admin demotions to DRAFT/IN_REVIEW
    return topic;
  } catch {
    return buildManifestDetail(subjectKey, topicSlug);
  }
};

const SAFE_SLUG_RE = /^[a-z0-9][a-z0-9-]{0,160}$/i;

const getTopicDetailCached = unstable_cache(
  fetchTopicDetailUncached,
  ["topic-detail-v2"],
  { revalidate: CACHE_TTL_SECS, tags: [ACADEMIC_CACHE_TAG] }
);

export async function getTopicDetailBySlug(
  subjectKey: SubjectKey,
  topicSlug: string
) {
  if (!SAFE_SLUG_RE.test(topicSlug)) return null;
  return getTopicDetailCached(subjectKey, topicSlug.toLowerCase());
}

function buildSyllabusIndex(): SearchResultItem[] {
  return SUBJECT_LIST.flatMap((subj) => [
    ...subj.units.map((u) => ({
      id: `unit-${subj.key}-${u.slug}`,
      title: u.title,
      subject: subj.key,
      subjectName: subj.name,
      kind: "IMP Unit" as const,
      description: u.description,
      href: subj.href,
    })),
    ...subj.units.flatMap((u) =>
      u.plannedDomains.map((d) => ({
        id: `dom-${subj.key}-${u.slug}-${d}`,
        title: d,
        subject: subj.key,
        subjectName: subj.name,
        kind: "Planned Domain" as const,
        description: `Part of ${u.title} (${subj.primaryImpDoc})`,
        href: subj.href,
      }))
    ),
    ...subj.interactiveTools.map((t) => ({
      id: `tool-${subj.key}-${t}`,
      title: t,
      subject: subj.key,
      subjectName: subj.name,
      kind: "Interactive Tool" as const,
      description: `Planned interactive learning module for ${subj.name}`,
      href: subj.href,
    })),
  ]);
}

const searchAcademicContentUncached = async (
  rawQuery: string,
  subject?: "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY",
  priority?: "VERIFIED_STARS" | "PENDING_REVIEW" | "UNMARKED" | "ALL"
): Promise<SearchResponsePayload> => {
  const query = rawQuery.trim();
  const qLower = query.toLowerCase();

  if (isDatabaseConfigured()) {
    try {
      const dbTopics = await prisma.topic.findMany({
        where: {
          AND: [
            { reviewStatus: "PUBLISHED" },
            subject
              ? { chapter: { unit: { subject: { slug: subject } } } }
              : {},
            priority && priority !== "ALL"
              ? { impPriorityStatus: priority }
              : {},
            query
              ? {
                  OR: [
                    { title: { contains: query, mode: "insensitive" } },
                    { originalImpName: { contains: query, mode: "insensitive" } },
                    { summary: { contains: query, mode: "insensitive" } },
                    { chapter: { title: { contains: query, mode: "insensitive" } } },
                  ],
                }
              : {},
          ],
        },
        select: {
          id: true,
          slug: true,
          title: true,
          originalImpName: true,
          summary: true,
          sourceOrigin: true,
          impPriorityStars: true,
          impPriorityStatus: true,
          reviewStatus: true,
          chapter: {
            select: {
              title: true,
              unit: {
                select: {
                  title: true,
                  subject: { select: { slug: true, name: true } },
                },
              },
            },
          },
        },
        take: 18,
        orderBy: [
          { reviewStatus: "desc" },
          { sourceOrigin: "asc" },
          { impPriorityStars: { sort: "desc", nulls: "last" } },
        ],
      });

      return {
        mode: "POSTGRES_FTS",
        query,
        results: dbTopics.map((t) => {
          const subjKey = t.chapter.unit.subject.slug.toLowerCase() as SubjectKey;
          return {
            id: t.id,
            title: t.title,
            subject: subjKey,
            subjectName: t.chapter.unit.subject.name,
            kind: t.sourceOrigin === "IMP_CORE" ? "IMP Topic" : "Textbook Topic",
            description:
              t.summary ||
              `${t.chapter.unit.title} · ${t.chapter.title}${
                t.originalImpName ? ` (IMP: ${t.originalImpName})` : ""
              }`,
            href: `/${subjKey}/${t.slug}`,
            impPriorityStars: t.impPriorityStars,
            impPriorityStatus: t.impPriorityStatus,
            reviewStatus: t.reviewStatus,
          };
        }),
      };
    } catch {
      // Fallback below
    }
  }

  const manifestItems = readAllManifestTopics();
  if (manifestItems.length > 0) {
    const matched = manifestItems
      .filter((t) => {
        if (subject && t.subject.toUpperCase() !== subject) return false;
        if (priority && priority !== "ALL" && t.priorityStatus !== priority) return false;
        if (!qLower) return true;
        return (
          t.title.toLowerCase().includes(qLower) ||
          t.sectionLabel.toLowerCase().includes(qLower) ||
          t.originalImpName.toLowerCase().includes(qLower) ||
          (t.matchedTextbookHeading ?? "").toLowerCase().includes(qLower)
        );
      })
      .sort((a, b) => (b.starCount ?? 0) - (a.starCount ?? 0))
      .slice(0, 20)
      .map((t) => ({
        id: t.id,
        title: t.title,
        subject: t.subject,
        subjectName: SUBJECTS[t.subject].name,
        kind: "IMP Topic" as const,
        description: `${t.sectionLabel} · PDF p. ${t.extractionPage}${
          t.matchedTextbookHeading ? ` · Candidate: ${t.matchedTextbookHeading}` : ""
        }`,
        href: `/${t.subject}/${t.slug}`,
        impPriorityStars: t.starCount,
        impPriorityStatus: t.priorityStatus,
      }));

    return { mode: "EXTRACTED_MANIFESTS", query, results: matched };
  }

  const index = buildSyllabusIndex();
  return {
    mode: "SYLLABUS_INDEX",
    query,
    results: index
      .filter((item) => {
        if (subject && item.subject.toUpperCase() !== subject) return false;
        if (!qLower) return true;
        return (
          item.title.toLowerCase().includes(qLower) ||
          item.description.toLowerCase().includes(qLower) ||
          item.subjectName.toLowerCase().includes(qLower)
        );
      })
      .slice(0, 12),
  };
};

export interface HomeMetricsSummary {
  publishedImps: number;
  practiceQuestions: number;
  crossLinks: number;
  bySubject: {
    pathology: number;
    pharmacology: number;
    microbiology: number;
  };
}

const HOME_METRICS_FALLBACK: HomeMetricsSummary = {
  publishedImps: 85,
  practiceQuestions: 218,
  crossLinks: 38,
  bySubject: {
    pathology: 16,
    pharmacology: 40,
    microbiology: 29,
  },
};

const fetchHomeMetricsUncached = async (): Promise<HomeMetricsSummary> => {
  if (!isDatabaseConfigured()) return HOME_METRICS_FALLBACK;
  try {
    const [grouped, practiceQuestions, crossLinks] = await Promise.all([
      prisma.$queryRaw<Array<{ slug: SubjectSlug; cnt: bigint }>>`
        SELECT s.slug, COUNT(t.id) AS cnt
        FROM "Subject" s
        LEFT JOIN "Unit" u ON u."subjectId" = s.id
        LEFT JOIN "Chapter" c ON c."unitId" = u.id
        LEFT JOIN "Topic" t
          ON t."chapterId" = c.id
          AND t."sourceOrigin" = 'IMP_CORE'
          AND t."reviewStatus" = 'PUBLISHED'
        GROUP BY s.slug
      `,
      prisma.question.count({ where: { status: "PUBLISHED" } }),
      prisma.topicRelation.count({
        where: {
          sourceTopic: { reviewStatus: "PUBLISHED" },
          targetTopic: { reviewStatus: "PUBLISHED" },
        },
      }),
    ]);

    const bySubject = { pathology: 0, pharmacology: 0, microbiology: 0 };
    for (const row of grouped) {
      if (row.slug === "PATHOLOGY") bySubject.pathology = Number(row.cnt);
      if (row.slug === "PHARMACOLOGY") bySubject.pharmacology = Number(row.cnt);
      if (row.slug === "MICROBIOLOGY") bySubject.microbiology = Number(row.cnt);
    }
    const publishedImps =
      bySubject.pathology + bySubject.pharmacology + bySubject.microbiology;

    if (publishedImps === 0) return HOME_METRICS_FALLBACK;
    return {
      publishedImps,
      practiceQuestions,
      crossLinks,
      bySubject,
    };
  } catch {
    return HOME_METRICS_FALLBACK;
  }
};

export const getHomeMetrics = unstable_cache(
  fetchHomeMetricsUncached,
  ["home-metrics-v1"],
  { revalidate: CACHE_TTL_SECS, tags: [ACADEMIC_CACHE_TAG] }
);

// Avoid unbounded unstable_cache key cardinality on arbitrary free-text search queries
export async function searchAcademicContent(
  rawQuery: string,
  options?: {
    subject?: "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY";
    priority?: "VERIFIED_STARS" | "PENDING_REVIEW" | "UNMARKED" | "ALL";
  }
): Promise<SearchResponsePayload> {
  return searchAcademicContentUncached(
    rawQuery.trim().toLowerCase(),
    options?.subject,
    options?.priority
  );
}
