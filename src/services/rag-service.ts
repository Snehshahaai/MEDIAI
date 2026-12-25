import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export interface GroundedChunk {
  topicId: string;
  topicSlug: string;
  subjectSlug: "pathology" | "pharmacology" | "microbiology";
  subjectName: string;
  title: string;
  impPriorityStars: number | null;
  sectionHeading: string;
  excerpt: string;
  sourceNote: string;
  isPageVerified: boolean;
  isOutdatedFlag: boolean;
  outdatedNote: string | null;
  href: string;
}

export interface RetrievalResult {
  chunks: GroundedChunk[];
  dbError: boolean;
}

const STOP = new Set([
  "what", "is", "are", "the", "of", "in", "to", "for", "and", "or", "a", "an",
  "explain", "tell", "me", "about", "compare", "vs", "difference", "between",
  "mechanism", "action", "how", "does", "why", "give", "generate", "mcq",
  "viva", "summary", "notes", "on", "this", "drug", "disease", "with", "from",
]);

// Short medically meaningful tokens that must not be dropped by length >= 3
const SHORT_MEDICAL_TOKENS = new Set([
  "tb", "mi", "ra", "h2", "hf", "bp", "ck", "gi", "nk", "ig", "iv", "im", "po",
]);

function singularize(word: string): string {
  if (
    word.length >= 4 &&
    word.endsWith("s") &&
    !word.endsWith("ss") &&
    !/(?:itis|osis|asis|esis|ysis|axis|basis|crisis|sepsis)$/.test(word)
  ) {
    return word.slice(0, -1);
  }
  return word;
}

export function extractQueryKeywords(prompt: string): string[] {
  const raw = prompt
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, " ")
    .split(/\s+/);

  const seen = new Set<string>();
  const keywords: string[] = [];

  for (const token of raw) {
    if (!token || STOP.has(token)) continue;
    if (token.length < 3 && !SHORT_MEDICAL_TOKENS.has(token)) continue;
    const normalized = singularize(token);
    if (seen.has(normalized)) continue;
    seen.add(normalized);
    keywords.push(normalized);
    if (keywords.length >= 6) break;
  }

  return keywords;
}

function truncateCleanly(text: string, maxLen: number): string {
  const collapsed = text.replace(/\s+/g, " ").trim();
  if (collapsed.length <= maxLen) return collapsed;
  const slice = collapsed.slice(0, maxLen);
  const lastPeriod = slice.lastIndexOf(". ");
  if (lastPeriod > maxLen * 0.55) {
    return slice.slice(0, lastPeriod + 1).trim();
  }
  const lastSpace = slice.lastIndexOf(" ");
  return `${(lastSpace > maxLen * 0.5 ? slice.slice(0, lastSpace) : slice).trim()}…`;
}

/**
 * Retrieves grounded excerpts strictly from PUBLISHED lessons in Supabase.
 * Distinguishes IMP_CORE vs extended textbook sources and surfaces outdated flags.
 */
export async function retrieveGroundedChunks(
  prompt: string,
  limit = 4,
  options?: { topicId?: string }
): Promise<RetrievalResult> {
  if (!isDatabaseConfigured()) return { chunks: [], dbError: true };

  const keywords = extractQueryKeywords(prompt);
  const focusTopicId = options?.topicId?.trim();
  if (keywords.length === 0 && !focusTopicId) {
    return { chunks: [], dbError: false };
  }

  try {
    const orClauses = [
      ...(focusTopicId ? [{ id: focusTopicId }] : []),
      ...keywords.flatMap((kw) => [
        { title: { contains: kw, mode: "insensitive" as const } },
        { summary: { contains: kw, mode: "insensitive" as const } },
        { sections: { some: { contentMd: { contains: kw, mode: "insensitive" as const } } } },
      ]),
    ];

    const topics = await prisma.topic.findMany({
      where: {
        reviewStatus: "PUBLISHED",
        OR: orClauses,
      },
      select: {
        id: true,
        slug: true,
        title: true,
        summary: true,
        sourceOrigin: true,
        impPriorityStars: true,
        chapter: {
          select: {
            title: true,
            unit: { select: { subject: { select: { slug: true, name: true } } } },
          },
        },
        sections: {
          select: { heading: true, contentMd: true },
          orderBy: { sortOrder: "asc" },
          take: 6,
        },
        sourceReferences: {
          select: {
            bookTitle: true,
            edition: true,
            pageNumber: true,
            isPageVerified: true,
            isOutdatedFlag: true,
            outdatedNote: true,
          },
          orderBy: [{ referenceType: "asc" }, { isPageVerified: "desc" }],
          take: 1,
        },
      },
      orderBy: [{ impPriorityStars: { sort: "desc", nulls: "last" } }, { slug: "asc" }],
      take: Math.max(limit * 4, 16),
    });

    const scored = topics
      .map((t) => {
        const titleLower = t.title.toLowerCase();
        const summaryLower = (t.summary ?? "").toLowerCase();
        const sectionsText = t.sections
          .map((s) => `${s.heading} ${s.contentMd}`)
          .join(" ")
          .toLowerCase();

        let score = t.id === focusTopicId ? 10 : 0;
        for (const kw of keywords) {
          if (titleLower.includes(kw)) score += 4;
          else if (summaryLower.includes(kw)) score += 2;
          else if (sectionsText.includes(kw)) score += 1;
        }
        return { topic: t, score };
      })
      .sort((a, b) => b.score - a.score || (b.topic.impPriorityStars ?? 0) - (a.topic.impPriorityStars ?? 0))
      .slice(0, limit);

    const chunks = scored.map(({ topic }) => {
      const subjSlug = topic.chapter.unit.subject.slug.toLowerCase() as GroundedChunk["subjectSlug"];

      // Pick the section with the highest keyword match instead of always sections[0]
      let bestSec = topic.sections[0];
      let bestSecScore = -1;
      for (const sec of topic.sections) {
        const hay = `${sec.heading} ${sec.contentMd}`.toLowerCase();
        const s = keywords.reduce((acc, kw) => (hay.includes(kw) ? acc + 1 : acc), 0);
        if (s > bestSecScore) {
          bestSecScore = s;
          bestSec = sec;
        }
      }

      const ref = topic.sourceReferences[0];
      const rawExcerpt = bestSec?.contentMd ?? topic.summary ?? "";
      const excerpt = rawExcerpt
        ? truncateCleanly(rawExcerpt, 480)
        : `Summary excerpt unavailable for ${topic.title}. Open the full lesson for details.`;

      let sourceNote: string;
      if (ref) {
        const pagePart = ref.pageNumber
          ? ` — p. ${ref.pageNumber} (${ref.isPageVerified ? "page verified" : "page unverified"})`
          : "";
        sourceNote = `${ref.bookTitle}${ref.edition ? ` (${ref.edition})` : ""}${pagePart}`;
      } else if (topic.sourceOrigin === "IMP_CORE") {
        sourceNote = `BMC GMC IMP curriculum — ${topic.chapter.title} (textbook page ref pending verification)`;
      } else if (topic.sourceOrigin === "SUPPLEMENTARY_UPDATED") {
        sourceNote = `Supplementary updated note — ${topic.chapter.title}`;
      } else {
        sourceNote = `Extended textbook topic — ${topic.chapter.title} (page ref pending verification)`;
      }

      return {
        topicId: topic.id,
        topicSlug: topic.slug,
        subjectSlug: subjSlug,
        subjectName: topic.chapter.unit.subject.name,
        title: topic.title,
        impPriorityStars: topic.impPriorityStars,
        sectionHeading: bestSec?.heading ?? "Lesson Overview",
        excerpt,
        sourceNote,
        isPageVerified: Boolean(ref?.isPageVerified),
        isOutdatedFlag: Boolean(ref?.isOutdatedFlag),
        outdatedNote: ref?.outdatedNote ?? null,
        href: `/${subjSlug}/${topic.slug}`,
      };
    });

    return { chunks, dbError: false };
  } catch (err) {
    console.error("[rag-service] retrieval error:", err);
    return { chunks: [], dbError: true };
  }
}
