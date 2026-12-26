"use client";

import * as React from "react";
import Link from "next/link";
import {
  BookOpen,
  FlaskConical,
  Sparkles,
  FileText,
  ArrowRight,
  Star,
  AlertCircle,
  Layers,
  ChevronDown,
  ChevronRight,
  Search,
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SubjectMetadata } from "@/types/academic";
import type { SubjectTopicSummary } from "@/services/content-service";

const PRIORITY_FILTERS = [
  { id: "ALL", label: "All Units" },
  { id: "PUBLISHED", label: "Published Lessons" },
  { id: "HIGH_YIELD", label: "High-Yield (3★+)" },
  { id: "VERIFIED_STARS", label: "Verified Stars" },
  { id: "PENDING_REVIEW", label: "Pending Review" },
  { id: "TEXTBOOK_EXTENDED", label: "Textbook Extended" },
] as const;

interface GroupedChapter {
  slug: string;
  title: string;
  sortOrder: number;
  topics: SubjectTopicSummary[];
}

interface GroupedUnit {
  slug: string;
  title: string;
  sortOrder: number;
  description: string;
  practicalFocus?: string;
  plannedDomains: string[];
  chapters: GroupedChapter[];
  totalTopics: number;
}

function stripLeadingSectionNumber(title: string): string {
  return title.replace(/^\d+\.\d+\s+/, "");
}

export function SubjectOverviewView({
  subject,
  dbTopics = [],
}: {
  subject: SubjectMetadata;
  dbTopics?: SubjectTopicSummary[];
}) {
  const [filter, setFilter] = React.useState<string>("ALL");
  const [query, setQuery] = React.useState<string>("");
  const [collapsedUnits, setCollapsedUnits] = React.useState<Record<string, boolean>>({});
  const [collapsedChapters, setCollapsedChapters] = React.useState<Record<string, boolean>>({});

  const badgeVariant = subject.key;
  const hasLiveTopics = dbTopics.length > 0;
  const publishedCount = React.useMemo(
    () => dbTopics.filter((t) => t.reviewStatus === "PUBLISHED").length,
    [dbTopics]
  );

  const filteredTopics = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return dbTopics.filter((t) => {
      if (filter === "PUBLISHED" && t.reviewStatus !== "PUBLISHED") return false;
      if (filter === "HIGH_YIELD" && (t.impPriorityStars ?? 0) < 3) return false;
      if (filter === "VERIFIED_STARS" && t.impPriorityStatus !== "VERIFIED_STARS") return false;
      if (filter === "PENDING_REVIEW" && t.impPriorityStatus !== "PENDING_REVIEW") return false;
      if (filter === "TEXTBOOK_EXTENDED" && t.sourceOrigin !== "TEXTBOOK_EXTENDED") return false;
      if (q) {
        return (
          t.title.toLowerCase().includes(q) ||
          t.chapterTitle.toLowerCase().includes(q) ||
          t.unitTitle.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [dbTopics, filter, query]);

  const groupedUnits: GroupedUnit[] = React.useMemo(() => {
    if (!hasLiveTopics) {
      return subject.units
        .filter((u) => (filter === "TEXTBOOK_EXTENDED" ? u.sourceOrigin === "TEXTBOOK_EXTENDED" : true))
        .map((u, idx) => ({
          slug: u.slug,
          title: u.title,
          sortOrder: idx + 1,
          description: u.description,
          practicalFocus: u.practicalFocus,
          plannedDomains: u.plannedDomains,
          chapters: [],
          totalTopics: 0,
        }));
    }

    const metaMap = new Map(subject.units.map((u) => [u.slug, u]));
    const unitMap = new Map<string, { meta: GroupedUnit; chapterMap: Map<string, GroupedChapter> }>();

    for (const topic of filteredTopics) {
      let entry = unitMap.get(topic.unitSlug);
      if (!entry) {
        const configMeta = metaMap.get(topic.unitSlug);
        entry = {
          meta: {
            slug: topic.unitSlug,
            title: topic.unitTitle,
            sortOrder: topic.unitSortOrder || 99,
            description: configMeta?.description ?? "",
            practicalFocus: configMeta?.practicalFocus,
            plannedDomains: configMeta?.plannedDomains ?? [],
            chapters: [],
            totalTopics: 0,
          },
          chapterMap: new Map(),
        };
        unitMap.set(topic.unitSlug, entry);
      }

      let ch = entry.chapterMap.get(topic.chapterSlug);
      if (!ch) {
        ch = {
          slug: topic.chapterSlug,
          title: topic.chapterTitle,
          sortOrder: topic.chapterSortOrder || 99,
          topics: [],
        };
        entry.chapterMap.set(topic.chapterSlug, ch);
      }

      ch.topics.push(topic);
      entry.meta.totalTopics += 1;
    }

    return Array.from(unitMap.values())
      .map(({ meta, chapterMap }) => ({
        ...meta,
        chapters: Array.from(chapterMap.values())
          .map((ch) => ({
            ...ch,
            topics: [...ch.topics].sort((a, b) => {
              const starDiff = (b.impPriorityStars ?? 0) - (a.impPriorityStars ?? 0);
              if (starDiff !== 0) return starDiff;
              return a.topicSortOrder - b.topicSortOrder;
            }),
          }))
          .sort((a, b) => {
            if (a.sortOrder !== b.sortOrder) return a.sortOrder - b.sortOrder;
            return a.title.localeCompare(b.title);
          }),
      }))
      .sort((a, b) => a.sortOrder - b.sortOrder);
  }, [hasLiveTopics, subject.units, filteredTopics, filter]);

  const toggleUnit = (slug: string) =>
    setCollapsedUnits((prev) => ({ ...prev, [slug]: !prev[slug] }));

  const toggleChapter = (slug: string) =>
    setCollapsedChapters((prev) => ({ ...prev, [slug]: !prev[slug] }));

  const expandAll = () => {
    setCollapsedUnits({});
    setCollapsedChapters({});
  };

  const collapseAll = () => {
    const next: Record<string, boolean> = {};
    for (const u of groupedUnits) {
      next[u.slug] = true;
    }
    setCollapsedUnits(next);
  };

  return (
    <AppShell
      title={subject.name}
      subtitle={subject.description}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Subjects", href: "/#subjects" },
        { label: subject.name },
      ]}
    >
      {/* Source Attribution Banner */}
      <div
        className={cn(
          "mb-6 flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between",
          subject.borderClass,
          subject.softBgClass
        )}
      >
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={badgeVariant}>{subject.code}</Badge>
            <Badge variant="outline">Structured Syllabus Index</Badge>
            {hasLiveTopics ? (
              <Badge variant="success">
                {publishedCount}/{dbTopics.length} Published Lessons
              </Badge>
            ) : (
              <Badge variant="warning">
                <AlertCircle className="h-3 w-3" />
                Awaiting Source PDF Ingestion
              </Badge>
            )}
          </div>
          <p className="text-sm text-[var(--color-ink)]">
            <span className="font-semibold">Primary source:</span>{" "}
            {subject.primaryImpDoc} ·{" "}
            <span className="font-semibold">Supporting textbook:</span>{" "}
            {subject.supportingTextbook} ({subject.textbookEdition})
          </p>
          <p className="text-xs text-[var(--color-ink-secondary)]">
            {hasLiveTopics
              ? "Organized in numbered unit and section order (1.1, 1.2, 2.1, 2.2...) matching your syllabus index. Click any topic to study its structured lesson, MCQs, and flashcards."
              : "Exact IMP topic names, star priorities, and verified page citations populate once extracted from data/pdfs/."}
          </p>
        </div>

        <Link href="/resources#imp-coverage" className="shrink-0">
          <Button variant="outline" size="sm">
            Coverage Status
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>

      {/* Filter + Quick Search + Expand/Collapse Controls */}
      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
            <Star className="h-3.5 w-3.5" />
            Filter:
          </span>
          {PRIORITY_FILTERS.map((pf) => (
            <button
              key={pf.id}
              type="button"
              onClick={() => setFilter(pf.id)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer",
                filter === pf.id
                  ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                  : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
              )}
            >
              {pf.label}
            </button>
          ))}
        </div>

        {hasLiveTopics && (
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--color-ink-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Filter ${subject.name} topics...`}
                className="h-8 w-52 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] pl-8 pr-3 text-xs text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-teal-500)]/40"
              />
            </div>
            <Button variant="ghost" size="sm" onClick={expandAll} className="h-8 text-xs">
              Expand all
            </Button>
            <Button variant="ghost" size="sm" onClick={collapseAll} className="h-8 text-xs">
              Collapse all
            </Button>
          </div>
        )}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Structured Numbered Units & Sections */}
        <div className="lg:col-span-8 space-y-5">
          {groupedUnits.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center">
                <Layers className="mx-auto h-7 w-7 text-[var(--color-ink-muted)] mb-2" />
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  No topics match this filter
                </p>
                <p className="mt-1 text-xs text-[var(--color-ink-muted)] max-w-md mx-auto">
                  {filter === "VERIFIED_STARS"
                    ? "Star markings are never guessed. Topics appear here only when their priority markings were verified from the source IMP PDF."
                    : "Try clearing your search or switching back to All Units."}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => {
                    setFilter("ALL");
                    setQuery("");
                  }}
                >
                  Show All Units
                </Button>
              </CardContent>
            </Card>
          ) : (
            groupedUnits.map((unit, uIdx) => {
              const displayUnitNo = unit.sortOrder > 0 && unit.sortOrder < 90 ? unit.sortOrder : uIdx + 1;
              const isUnitCollapsed = !!collapsedUnits[unit.slug];

              return (
                <Card key={unit.slug} className="overflow-hidden transition-shadow hover:shadow-md">
                  <CardHeader className="pb-3">
                    <button
                      type="button"
                      onClick={() => toggleUnit(unit.slug)}
                      className="flex w-full items-start justify-between gap-3 text-left cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-1.5">
                          <span className="font-mono text-xs font-semibold text-[var(--color-teal-700)]">
                            Unit {displayUnitNo}
                          </span>
                          <Badge variant="teal">IMP Core</Badge>
                          <Badge variant="secondary">
                            {unit.chapters.length} section{unit.chapters.length === 1 ? "" : "s"}
                          </Badge>
                          <Badge variant="outline">
                            {unit.totalTopics} topic{unit.totalTopics === 1 ? "" : "s"}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg">{unit.title}</CardTitle>
                      </div>
                      <span className="mt-1 shrink-0 rounded-md border border-[var(--color-border)] p-1 text-[var(--color-ink-muted)]">
                        {isUnitCollapsed ? (
                          <ChevronRight className="h-4 w-4" />
                        ) : (
                          <ChevronDown className="h-4 w-4" />
                        )}
                      </span>
                    </button>
                    {unit.description && (
                      <CardDescription className="mt-1">{unit.description}</CardDescription>
                    )}
                  </CardHeader>

                  {!isUnitCollapsed && (
                    <CardContent className="space-y-4 pt-1">
                      {unit.chapters.length === 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                          {unit.plannedDomains.map((domain) => (
                            <span
                              key={domain}
                              className="rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-2.5 py-1 text-xs font-medium text-[var(--color-ink-secondary)]"
                            >
                              {domain}
                            </span>
                          ))}
                        </div>
                      ) : (
                        unit.chapters.map((chapter, cIdx) => {
                          const prefixMatch = chapter.title.match(/^(\d+\.\d+)\s+/);
                          const sectionCode = prefixMatch
                            ? prefixMatch[1]
                            : `${displayUnitNo}.${chapter.sortOrder > 0 && chapter.sortOrder < 90 ? chapter.sortOrder : cIdx + 1}`;
                          const cleanTitle = stripLeadingSectionNumber(chapter.title);
                          const isChCollapsed = !!collapsedChapters[chapter.slug];

                          return (
                            <div
                              key={chapter.slug}
                              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)]/60"
                            >
                              <button
                                type="button"
                                onClick={() => toggleChapter(chapter.slug)}
                                className="flex w-full items-center justify-between gap-3 px-3.5 py-2.5 text-left hover:bg-[var(--color-canvas-alt)]/60 transition-colors cursor-pointer rounded-t-lg"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <span className="inline-flex shrink-0 items-center justify-center rounded-md bg-[var(--color-surface)] border border-[var(--color-border-strong)] px-2 py-0.5 font-mono text-xs font-bold text-[var(--color-teal-700)]">
                                    {sectionCode}
                                  </span>
                                  <span className="truncate text-sm font-semibold text-[var(--color-ink)]">
                                    {cleanTitle}
                                  </span>
                                </div>
                                <div className="flex items-center gap-2 shrink-0">
                                  <span className="text-[11px] font-medium text-[var(--color-ink-muted)]">
                                    {chapter.topics.length} topic{chapter.topics.length === 1 ? "" : "s"}
                                  </span>
                                  {isChCollapsed ? (
                                    <ChevronRight className="h-3.5 w-3.5 text-[var(--color-ink-muted)]" />
                                  ) : (
                                    <ChevronDown className="h-3.5 w-3.5 text-[var(--color-ink-muted)]" />
                                  )}
                                </div>
                              </button>

                              {!isChCollapsed && (
                                <div className="grid gap-2 border-t border-[var(--color-border)] p-3 sm:grid-cols-2">
                                  {chapter.topics.map((topic) => (
                                    <Link
                                      key={topic.id}
                                      href={`${subject.href}/${topic.slug}`}
                                      prefetch={false}
                                      className="flex items-center justify-between gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-xs font-medium text-[var(--color-ink)] transition-colors hover:border-[var(--color-teal-500)]/50 hover:bg-[var(--color-canvas)]"
                                    >
                                      <span className="truncate">{topic.title}</span>
                                      <span className="flex items-center gap-1 shrink-0">
                                        {topic.impPriorityStars ? (
                                          <Badge variant="warning">
                                            {topic.impPriorityStars}★
                                          </Badge>
                                        ) : null}
                                        {topic.reviewStatus === "PUBLISHED" ? (
                                          <Badge variant="success">Lesson</Badge>
                                        ) : (
                                          <span className="text-[10px] text-[var(--color-ink-muted)]">
                                            {topic.reviewStatus}
                                          </span>
                                        )}
                                      </span>
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          );
                        })
                      )}

                      {unit.practicalFocus && (
                        <div className="flex flex-col gap-2 border-t border-[var(--color-border)] pt-3 text-xs text-[var(--color-ink-muted)] sm:flex-row sm:items-center sm:justify-between">
                          <span className="inline-flex items-center gap-1.5">
                            <FlaskConical className="h-3.5 w-3.5 text-[var(--color-teal-700)]" />
                            <span>Practical link: {unit.practicalFocus}</span>
                          </span>
                          <span className="font-mono text-[11px] font-medium text-[var(--color-ink-secondary)]">
                            {unit.totalTopics} total topics
                          </span>
                        </div>
                      )}
                    </CardContent>
                  )}
                </Card>
              );
            })
          )}
        </div>

        {/* Right Academic Context Rail */}
        <div className="lg:col-span-4 space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[var(--color-teal-700)]" />
                <CardTitle>Interactive Modules</CardTitle>
              </div>
              <CardDescription>
                Interactive explorers and simulators for {subject.name}.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {subject.interactiveTools.map((tool) => {
                const lower = tool.toLowerCase();
                const toolParam = lower.includes("pharmacokinetic")
                  ? "pk"
                  : lower.includes("dose-response")
                  ? "drc"
                  : lower.includes("cellular") || lower.includes("necrosis")
                  ? "cell"
                  : lower.includes("gram")
                  ? "gram"
                  : lower.includes("acid-fast")
                  ? "afb"
                  : null;
                return toolParam ? (
                  <Link
                    key={tool}
                    href={`/interactive?tool=${toolParam}`}
                    className="flex items-center justify-between rounded-lg border border-[var(--color-micro-border)] bg-[var(--color-teal-50)] px-3 py-2 text-xs font-semibold text-[var(--color-teal-700)] hover:bg-[var(--color-teal-100)] transition-colors"
                  >
                    <span>{tool}</span>
                    <span className="text-[10px] font-bold uppercase">Launch →</span>
                  </Link>
                ) : (
                  <div
                    key={tool}
                    className="flex items-center justify-between rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-2 text-xs font-medium text-[var(--color-ink-secondary)]"
                  >
                    <span>{tool}</span>
                    <span className="text-[10px] font-semibold uppercase text-[var(--color-ink-muted)]">
                      Planned
                    </span>
                  </div>
                );
              })}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <FlaskConical className="h-4 w-4 text-[var(--color-teal-700)]" />
                <CardTitle>Practical Scope</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              {subject.practicalCategories.map((cat) => (
                <p
                  key={cat}
                  className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-ink-secondary)]"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-teal-600)]" />
                  {cat}
                </p>
              ))}
              <Link href="/practicals" className="block pt-2">
                <Button variant="outline" size="sm" className="w-full">
                  Open Virtual Lab
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[var(--color-teal-700)]" />
                <CardTitle>Topic Lesson Blueprint</CardTitle>
              </div>
              <CardDescription>
                Structured teaching order applied to every {subject.name} IMP topic.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ol className="space-y-1.5 text-xs text-[var(--color-ink-secondary)]">
                {subject.topicPageStructure.map((step, i) => (
                  <li key={step} className="flex items-center gap-2">
                    <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[var(--color-canvas-alt)] border border-[var(--color-border)] font-mono text-[10px] font-bold text-[var(--color-ink)]">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[var(--color-teal-700)]" />
                <CardTitle>Study Actions</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2">
              <Link href="/examinations" className="block">
                <Button variant="secondary" size="sm" className="w-full justify-between">
                  Practice Question Bank
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
              <Link href="/clinical-cases" className="block">
                <Button variant="secondary" size="sm" className="w-full justify-between">
                  Linked Clinical Cases
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
