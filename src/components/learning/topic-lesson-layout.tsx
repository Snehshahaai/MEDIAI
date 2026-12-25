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

  return (
    <AppShell
      title={topic.title}
      subtitle={topic.summary ?? `${topic.chapter.unit.title} · ${topic.chapter.title}`}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: subject.name, href: subject.href },
        { label: topic.chapter.title },
        { label: topic.title },
      ]}
    >
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={subject.key}>{subject.name}</Badge>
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

        <div className="flex flex-wrap items-center gap-2">
          <TopicStudyTimer key={topic.id} topicId={topic.id} />
          <TopicActionButtons topicId={topic.id} />
        </div>
      </div>

      {/* 3-Column Learning Layout (stacks cleanly on mobile/tablet) */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Rail: Chapter Topic Navigation */}
        <aside className="lg:col-span-3 space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">{topic.chapter.title}</CardTitle>
              <p className="text-[11px] text-[var(--color-ink-muted)]">
                {topic.chapter.unit.title}
              </p>
            </CardHeader>
            <CardContent className="space-y-1 max-h-[60vh] overflow-y-auto">
              {topic.chapter.topics.map((sibling) => {
                const active = sibling.slug === topic.slug;
                return (
                  <Link
                    key={sibling.slug}
                    href={`${subject.href}/${sibling.slug}`}
                    prefetch={false}
                    className={`flex items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-xs transition-colors ${
                      active
                        ? "border border-[var(--color-gold-200)] bg-[var(--color-teal-50)] font-semibold text-[var(--color-teal-700)]"
                        : "text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
                    }`}
                  >
                    <span className="truncate">{sibling.title}</span>
                    <span className="flex items-center gap-1 shrink-0">
                      {"reviewStatus" in sibling && sibling.reviewStatus === "PUBLISHED" && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--color-teal-500)]"
                          title="Published complete lesson"
                        />
                      )}
                      {sibling.impPriorityStars ? (
                        <span className="font-mono text-[10px] opacity-80">
                          {sibling.impPriorityStars}★
                        </span>
                      ) : null}
                    </span>
                  </Link>
                );
              })}
            </CardContent>
          </Card>

          <Link href={subject.href} className="block">
            <Button variant="outline" size="sm" className="w-full justify-start">
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to {subject.name}
            </Button>
          </Link>
        </aside>

        {/* Center Interactive Concept Studio (4 focused tabs instead of static Q&A wall) */}
        <article className="lg:col-span-6 min-w-0">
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

        {/* Right Rail: Interactive Companions, Objectives, References & Revision */}
        <aside className="lg:col-span-3 space-y-4">
          {interactiveLinks.length > 0 && (
            <Card className="border-[var(--color-gold-200)] bg-[var(--color-gold-50)]/60">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-2 text-[var(--color-ink)]">
                  <Sparkles className="h-4 w-4 text-[var(--color-gold-600)]" />
                  Launch Interactive Companion
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {interactiveLinks.map((item) => (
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
                ))}
              </CardContent>
            </Card>
          )}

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
                  No verified textbook citation linked yet.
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

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Linked Study Assets</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1.5 text-xs text-[var(--color-ink-secondary)]">
              <div className="flex justify-between">
                <span>Questions (MCQs + SAQs)</span>
                <span className="font-mono font-semibold">{topic._count.questions}</span>
              </div>
              <div className="flex justify-between">
                <span>Flashcards</span>
                <span className="font-mono font-semibold">{topic._count.flashcards}</span>
              </div>
              <div className="flex justify-between">
                <span>Practicals</span>
                <span className="font-mono font-semibold">{topic._count.practicals}</span>
              </div>
            </CardContent>
          </Card>
        </aside>
      </div>
    </AppShell>
  );
}
