import Link from "next/link";
import {
  Star,
  AlertCircle,
  BookOpen,
  CheckCircle2,
  ArrowLeft,
  Clock,
  AlertTriangle,
  Sparkles,
  ArrowRight,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TopicConceptStudio } from "@/components/learning/topic-concept-studio";
import { TopicChapterDrawer } from "@/components/learning/topic-chapter-drawer";
import { TopicActionButtons } from "@/components/learning/topic-action-buttons";
import { TopicStudyTimer } from "@/components/learning/topic-study-timer";
import { getInteractiveLinksForTopic } from "@/lib/topic-studio-links";
import {
  getTopicStudioModule,
  extractFirstMarkdownTable,
} from "@/lib/topic-concept-studio";
import type { SubjectMetadata } from "@/types/academic";
import type { getTopicDetailBySlug } from "@/services/content-service";

type TopicDetail = NonNullable<Awaited<ReturnType<typeof getTopicDetailBySlug>>>;

export function TopicLessonLayout({
  subject,
  topic,
}: {
  subject: SubjectMetadata;
  topic: TopicDetail;
}) {
  const interactiveLinks = getInteractiveLinksForTopic(
    subject.key,
    topic.slug,
    topic.title
  );
  const studioModule = getTopicStudioModule(
    subject.key,
    topic.slug,
    topic.title
  );
  const fallbackComparison = studioModule?.comparison
    ? null
    : extractFirstMarkdownTable(topic.sections);
  const flashcards = "flashcards" in topic && topic.flashcards ? topic.flashcards : [];
  const questions = "questions" in topic && topic.questions ? topic.questions : [];
  const relations = topic.outgoingRelations.map((rel) => {
    const targetSubjSlug =
      rel.targetTopic.chapter.unit.subject.slug.toLowerCase();
    return {
      id: rel.id,
      description: rel.description,
      href: `/${targetSubjSlug}/${rel.targetTopic.slug}`,
      title: rel.targetTopic.title,
      subjectName: rel.targetTopic.chapter.unit.subject.name,
    };
  });

  const siblings = topic.chapter.topics.map((s) => ({
    slug: s.slug,
    title: s.title,
    impPriorityStars: s.impPriorityStars ?? null,
    reviewStatus: "reviewStatus" in s ? (s.reviewStatus as string) : undefined,
  }));
  const currentIdx = siblings.findIndex((s) => s.slug === topic.slug);
  const prevTopic = currentIdx > 0 ? siblings[currentIdx - 1] : null;
  const nextTopic = currentIdx >= 0 && currentIdx < siblings.length - 1 ? siblings[currentIdx + 1] : null;

  return (
    <AppShell
      fullWidth
      title={topic.title}
      subtitle={topic.summary ?? `${topic.chapter.unit.title} · ${topic.chapter.title}`}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: subject.name, href: subject.href },
        { label: topic.chapter.title },
        { label: topic.title },
      ]}
    >
      <div className="min-h-[calc(100vh-140px)] w-full space-y-6">
        {/* Compact Full-Width Control Strip */}
        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <Link href={subject.href}>
              <Button variant="ghost" size="sm" className="gap-1.5 px-2.5">
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{subject.name}</span>
              </Button>
            </Link>
            <TopicChapterDrawer
              subjectHref={subject.href}
              subjectName={subject.name}
              unitTitle={topic.chapter.unit.title}
              chapterTitle={topic.chapter.title}
              activeSlug={topic.slug}
              siblings={siblings}
            />
            <Badge variant={subject.key}>{topic.chapter.title}</Badge>
            <Badge variant="teal">
              {topic.sourceOrigin === "IMP_CORE" ? "IMP Core" : "Textbook Extended"}
            </Badge>
            {topic.impPriorityStars ? (
              <Badge variant="warning">
                <Star className="h-3 w-3 fill-current" />
                {topic.impPriorityStars} Star Priority
              </Badge>
            ) : (
              <Badge variant="secondary">{topic.impPriorityStatus.replace(/_/g, " ")}</Badge>
            )}
            <Badge variant="outline">
              <Clock className="h-3 w-3" />
              {topic.estimatedMinutes} min
            </Badge>
            <Badge variant={topic.reviewStatus === "PUBLISHED" ? "success" : "warning"}>
              {topic.reviewStatus}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <TopicStudyTimer key={topic.id} topicId={topic.id} />
            <TopicActionButtons topicId={topic.id} />
          </div>
        </div>

        {/* Full-Width Distraction-Free Reading & Studio Canvas */}
        <article className="w-full min-w-0">
          <TopicConceptStudio
            topicTitle={topic.title}
            originalImpName={topic.originalImpName}
            sections={topic.sections}
            flashcards={flashcards}
            questions={questions}
            relations={relations}
            studioModule={studioModule}
            fallbackComparison={fallbackComparison}
            interactiveLinks={interactiveLinks}
          />
        </article>

        {/* Previous / Next Topic Navigation */}
        {(prevTopic || nextTopic) && (
          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            {prevTopic ? (
              <Link
                href={`${subject.href}/${prevTopic.slug}`}
                prefetch={false}
                className="group flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition-colors hover:border-[var(--color-teal-500)]/50"
              >
                <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--color-ink-muted)] transition-transform group-hover:-translate-x-0.5" />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                    Previous Topic
                  </p>
                  <p className="truncate text-sm font-semibold text-[var(--color-ink)]">
                    {prevTopic.title}
                  </p>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextTopic && (
              <Link
                href={`${subject.href}/${nextTopic.slug}`}
                prefetch={false}
                className="group flex items-center justify-end gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 text-right transition-colors hover:border-[var(--color-teal-500)]/50"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]">
                    Next Topic
                  </p>
                  <p className="truncate text-sm font-semibold text-[var(--color-ink)]">
                    {nextTopic.title}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-teal-600)] transition-transform group-hover:translate-x-0.5" />
              </Link>
            )}
          </div>
        )}

        {/* Full-Width Bottom Reference & Companion Strip */}
        <section className="grid gap-4 border-t border-[var(--color-border)] pt-6 md:grid-cols-3">
          {/* Interactive Companions */}
          <Card className={interactiveLinks.length > 0 ? "border-[var(--color-gold-200)] bg-[var(--color-gold-50)]/40" : ""}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2 text-[var(--color-ink)]">
                <Sparkles className="h-4 w-4 text-[var(--color-gold-600)]" />
                Interactive Companions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {interactiveLinks.length === 0 ? (
                <Link
                  href="/interactive"
                  className="block rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-xs font-semibold text-[var(--color-teal-700)] hover:border-[var(--color-teal-500)]/50"
                >
                  Open 3D &amp; Virtual Lab Studio →
                </Link>
              ) : (
                interactiveLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    className="group block rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-2.5 transition-colors hover:border-[var(--color-gold-500)]/60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant={item.kind === "3D Model" ? "gold" : "teal"}
                        className="px-2 py-0 text-[10px]"
                      >
                        {item.kind}
                      </Badge>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--color-gold-600)] transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-[var(--color-ink)]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] leading-snug text-[var(--color-ink-muted)]">
                      {item.subtitle}
                    </p>
                  </Link>
                ))
              )}
            </CardContent>
          </Card>

          {/* Source References */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[var(--color-teal-700)]" />
                Source References
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              {topic.sourceReferences.length === 0 ? (
                <p className="text-[var(--color-ink-muted)]">
                  Mapped to {subject.supportingTextbook} ({subject.textbookEdition}). Page citation pending verification.
                </p>
              ) : (
                topic.sourceReferences.map((ref) => (
                  <div
                    key={ref.id}
                    className="rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] p-2.5 space-y-1"
                  >
                    <p className="font-semibold text-[var(--color-ink)]">
                      {ref.bookTitle}
                    </p>
                    {ref.edition && (
                      <p className="text-[var(--color-ink-muted)]">{ref.edition}</p>
                    )}
                    {ref.chapterLabel && <p>{ref.chapterLabel}</p>}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      {ref.pageNumber ? (
                        <Badge variant={ref.isPageVerified ? "success" : "warning"}>
                          {ref.isPageVerified ? (
                            <CheckCircle2 className="h-3 w-3" />
                          ) : (
                            <AlertCircle className="h-3 w-3" />
                          )}
                          p. {ref.pageNumber} ({ref.isPageVerified ? "Verified" : "Unverified"})
                        </Badge>
                      ) : (
                        <Badge variant="outline">Page pending verification</Badge>
                      )}
                      {ref.isOutdatedFlag && (
                        <Badge variant="warning">
                          <AlertTriangle className="h-3 w-3" />
                          Outdated note
                        </Badge>
                      )}
                    </div>
                    {ref.outdatedNote && (
                      <p className="text-[11px] text-[var(--color-warning)]">
                        {ref.outdatedNote}
                      </p>
                    )}
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Linked Study Assets */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Linked Study Assets</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs text-[var(--color-ink-secondary)]">
              <div className="flex justify-between rounded-lg bg-[var(--color-canvas)] px-3 py-2">
                <span>Questions (MCQs + SAQs)</span>
                <span className="font-mono font-semibold text-[var(--color-ink)]">{topic._count.questions}</span>
              </div>
              <div className="flex justify-between rounded-lg bg-[var(--color-canvas)] px-3 py-2">
                <span>Flashcards</span>
                <span className="font-mono font-semibold text-[var(--color-ink)]">{topic._count.flashcards}</span>
              </div>
              <div className="flex justify-between rounded-lg bg-[var(--color-canvas)] px-3 py-2">
                <span>Practicals</span>
                <span className="font-mono font-semibold text-[var(--color-ink)]">{topic._count.practicals}</span>
              </div>
            </CardContent>
          </Card>
        </section>
      </div>
    </AppShell>
  );
}
