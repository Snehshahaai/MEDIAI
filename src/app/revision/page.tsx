import type { Metadata } from "next";
import { unstable_cache } from "next/cache";
import { AppShell } from "@/components/layout/app-shell";
import { RevisionHub, type RevisionCardItem } from "@/components/revision/revision-hub";
import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { ACADEMIC_CACHE_TAG } from "@/services/content-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Smart Revision Centre",
  description:
    "Active recall flashcards with configurable SM-2 spaced repetition across Pathology, Pharmacology, and Microbiology.",
};

type BaseCard = Omit<
  RevisionCardItem,
  "intervalDays" | "easeFactor" | "repetitions" | "nextDueAt" | "isDue"
>;

const getFlashcardDeck = unstable_cache(
  async (): Promise<BaseCard[]> => {
    if (!isDatabaseConfigured()) return [];
    try {
      const rows = await prisma.flashcard.findMany({
        where: { topic: { reviewStatus: "PUBLISHED" } },
        select: {
          id: true,
          front: true,
          back: true,
          topic: {
            select: {
              id: true,
              slug: true,
              title: true,
              impPriorityStars: true,
              chapter: {
                select: { unit: { select: { subject: { select: { slug: true, name: true } } } } },
              },
            },
          },
        },
        orderBy: [
          { topic: { impPriorityStars: { sort: "desc", nulls: "last" } } },
          { id: "asc" },
        ],
        take: 150,
      });

      return rows.map((r) => ({
        id: r.id,
        topicId: r.topic.id,
        topicSlug: r.topic.slug,
        topicTitle: r.topic.title,
        subjectSlug: r.topic.chapter.unit.subject.slug.toLowerCase() as BaseCard["subjectSlug"],
        subjectName: r.topic.chapter.unit.subject.name,
        impPriorityStars: r.topic.impPriorityStars,
        front: r.front,
        back: r.back,
      }));
    } catch {
      return [];
    }
  },
  ["flashcard-deck-published-v2"],
  { revalidate: 300, tags: [ACADEMIC_CACHE_TAG] }
);

export default async function RevisionPage() {
  const [session, baseCards] = await Promise.all([auth(), getFlashcardDeck()]);
  const userId = session?.user?.id;
  const now = new Date();

  let scheduleByTopic = new Map<
    string,
    { intervalDays: number; easeFactor: number; repetitions: number; nextDueAt: Date }
  >();

  if (userId && isDatabaseConfigured()) {
    try {
      const schedules = await prisma.revisionSchedule.findMany({
        where: { userId },
        select: {
          topicId: true,
          intervalDays: true,
          easeFactor: true,
          repetitions: true,
          nextDueAt: true,
        },
      });
      scheduleByTopic = new Map(schedules.map((s) => [s.topicId, s]));
    } catch (err) {
      console.error("[revision/page] failed to load user schedules:", err);
    }
  }

  const mergedCards: RevisionCardItem[] = baseCards
    .map((card) => {
      const sched = scheduleByTopic.get(card.topicId);
      const isDue = sched ? sched.nextDueAt.getTime() <= now.getTime() : false;
      return {
        ...card,
        intervalDays: sched?.intervalDays ?? null,
        easeFactor: sched?.easeFactor ?? null,
        repetitions: sched?.repetitions ?? null,
        nextDueAt: sched ? sched.nextDueAt.toISOString() : null,
        isDue,
      };
    })
    // Prioritize due/overdue cards first, then unscheduled high-IMP cards, then future cards
    .sort((a, b) => {
      const rank = (c: RevisionCardItem) => (c.isDue ? 0 : c.nextDueAt === null ? 1 : 2);
      const rDiff = rank(a) - rank(b);
      if (rDiff !== 0) return rDiff;
      return (b.impPriorityStars ?? 0) - (a.impPriorityStars ?? 0);
    });

  const dueCount = mergedCards.filter((c) => c.isDue).length;

  return (
    <AppShell
      title="Smart Revision Centre"
      subtitle="Active-recall flashcards from published IMP lessons, weighted by priority and scheduled via SM-2 spaced repetition."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Revision" }]}
    >
      <RevisionHub
        cards={mergedCards}
        isAuthenticated={Boolean(userId)}
        initialDueCount={dueCount}
      />
    </AppShell>
  );
}
