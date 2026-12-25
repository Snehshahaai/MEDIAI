import { unstable_cache } from "next/cache";
import type { DifficultyLevel, QuestionType, SubjectSlug } from "@prisma/client";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { ACADEMIC_CACHE_TAG } from "@/services/content-service";

export interface ExamQuestionItem {
  id: string;
  type: QuestionType;
  difficulty: DifficultyLevel;
  stem: string;
  explanation: string;
  modelAnswerOutline: string | null;
  marks: number;
  provenanceLabel: string;
  provenanceVerified: boolean;
  subjectSlug: "pathology" | "pharmacology" | "microbiology";
  subjectName: string;
  topicSlug: string | null;
  topicTitle: string | null;
  impPriorityStars: number | null;
  options: {
    id: string;
    label: string;
    text: string;
    isCorrect: boolean;
    explanation: string | null;
  }[];
}

export interface QuestionBankSummary {
  total: number;
  mcqCount: number;
  saqCount: number;
  bySubject: Record<"PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY", number>;
}

const fetchBankSummaryUncached = async (): Promise<QuestionBankSummary> => {
  const empty: QuestionBankSummary = {
    total: 0,
    mcqCount: 0,
    saqCount: 0,
    bySubject: { PATHOLOGY: 0, PHARMACOLOGY: 0, MICROBIOLOGY: 0 },
  };
  if (!isDatabaseConfigured()) return empty;

  try {
    const [total, mcqCount, saqCount, bySubj] = await Promise.all([
      prisma.question.count({ where: { status: "PUBLISHED" } }),
      prisma.question.count({ where: { status: "PUBLISHED", type: "MCQ" } }),
      prisma.question.count({ where: { status: "PUBLISHED", type: { in: ["SAQ", "LAQ"] } } }),
      prisma.$queryRaw<{ slug: SubjectSlug; cnt: bigint }[]>`
        SELECT s.slug, COUNT(q.id) AS cnt
        FROM "Subject" s
        LEFT JOIN "Question" q ON q."subjectId" = s.id AND q.status = 'PUBLISHED'
        GROUP BY s.slug
      `,
    ]);

    const map = { ...empty.bySubject };
    for (const row of bySubj) {
      map[row.slug] = Number(row.cnt);
    }

    return { total, mcqCount, saqCount, bySubject: map };
  } catch {
    return empty;
  }
};

export const getQuestionBankSummary = unstable_cache(
  fetchBankSummaryUncached,
  ["question-bank-summary-v1"],
  { revalidate: 300, tags: [ACADEMIC_CACHE_TAG] }
);

const fetchFilteredQuestionsUncached = async (
  subject: string,
  type: string,
  difficulty: string,
  search: string,
  limit: number
): Promise<ExamQuestionItem[]> => {
  if (!isDatabaseConfigured()) return [];
  try {
    const rows = await prisma.question.findMany({
      where: {
        status: "PUBLISHED",
        ...(subject && subject !== "ALL"
          ? { subject: { slug: subject as SubjectSlug } }
          : {}),
        ...(type && type !== "ALL" ? { type: type as QuestionType } : {}),
        ...(difficulty && difficulty !== "ALL"
          ? { difficulty: difficulty as DifficultyLevel }
          : {}),
        ...(search
          ? {
              OR: [
                { stem: { contains: search, mode: "insensitive" } },
                { topic: { title: { contains: search, mode: "insensitive" } } },
              ],
            }
          : {}),
      },
      select: {
        id: true,
        type: true,
        difficulty: true,
        stem: true,
        explanation: true,
        modelAnswerOutline: true,
        marks: true,
        provenanceLabel: true,
        provenanceVerified: true,
        subject: { select: { slug: true, name: true } },
        topic: { select: { slug: true, title: true, impPriorityStars: true } },
        options: {
          select: { id: true, label: true, text: true, isCorrect: true, explanation: true },
          orderBy: { label: "asc" },
        },
      },
      take: Math.min(Math.max(1, limit), 100),
      orderBy: [{ topic: { impPriorityStars: { sort: "desc", nulls: "last" } } }, { createdAt: "asc" }],
    });

    return rows.map((r) => ({
      id: r.id,
      type: r.type,
      difficulty: r.difficulty,
      stem: r.stem,
      explanation: r.explanation,
      modelAnswerOutline: r.modelAnswerOutline,
      marks: r.marks,
      provenanceLabel: r.provenanceLabel,
      provenanceVerified: r.provenanceVerified,
      subjectSlug: r.subject.slug.toLowerCase() as ExamQuestionItem["subjectSlug"],
      subjectName: r.subject.name,
      topicSlug: r.topic?.slug ?? null,
      topicTitle: r.topic?.title ?? null,
      impPriorityStars: r.topic?.impPriorityStars ?? null,
      options: r.options,
    }));
  } catch {
    return [];
  }
};

const cachedDefaultQuestions = unstable_cache(
  fetchFilteredQuestionsUncached,
  ["filtered-questions-v2"],
  { revalidate: 180, tags: [ACADEMIC_CACHE_TAG] }
);

// Avoid unbounded unstable_cache key cardinality for free-text search queries
export async function getFilteredQuestions(
  subject: string,
  type: string,
  difficulty: string,
  search: string,
  limit: number
): Promise<ExamQuestionItem[]> {
  if (search.trim().length > 0) {
    return fetchFilteredQuestionsUncached(subject, type, difficulty, search.trim(), limit);
  }
  return cachedDefaultQuestions(subject, type, difficulty, "", limit);
}
