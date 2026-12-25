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
} from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { SubjectMetadata } from "@/types/academic";
import type { SubjectTopicSummary } from "@/services/content-service";

const PRIORITY_FILTERS = [
  { id: "ALL", label: "All IMP Units" },
  { id: "PUBLISHED", label: "Complete Lessons" },
  { id: "VERIFIED_STARS", label: "Verified Stars" },
  { id: "PENDING_REVIEW", label: "Pending Verification" },
  { id: "TEXTBOOK_EXTENDED", label: "Textbook Extended" },
] as const;

export function SubjectOverviewView({
  subject,
  dbTopics = [],
}: {
  subject: SubjectMetadata;
  dbTopics?: SubjectTopicSummary[];
}) {
  const [filter, setFilter] = React.useState<string>("ALL");

  const badgeVariant = subject.key;

  const hasLiveTopics = dbTopics.length > 0;

  const filteredTopics = dbTopics.filter((t) => {
    if (filter === "ALL") return true;
    if (filter === "PUBLISHED") return t.reviewStatus === "PUBLISHED";
    if (filter === "VERIFIED_STARS") return t.impPriorityStatus === "VERIFIED_STARS";
    if (filter === "PENDING_REVIEW") return t.impPriorityStatus === "PENDING_REVIEW";
    if (filter === "TEXTBOOK_EXTENDED") return t.sourceOrigin === "TEXTBOOK_EXTENDED";
    return true;
  });

  const filteredUnits = subject.units.filter((u) => {
    if (filter === "ALL") return true;
    if (filter === "TEXTBOOK_EXTENDED") return u.sourceOrigin === "TEXTBOOK_EXTENDED";
    if (filter === "PENDING_REVIEW") return true;
    return hasLiveTopics
      ? filteredTopics.some((t) => t.unitSlug === u.slug)
      : false;
  });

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
            <Badge variant="outline">IMP-First Hierarchy</Badge>
            {hasLiveTopics ? (
              <Badge variant="success">
                {dbTopics.length} Real IMP Topics Loaded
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
              ? "Click any IMP topic below to inspect its original heading, star priority, PDF extraction page, and candidate textbook mapping (page verification & lesson authoring pending)."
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

      {/* Priority Filter Bar */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
          <Star className="h-3.5 w-3.5" />
          Priority Filter:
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

      <div className="grid gap-6 lg:grid-cols-12">
        {/* IMP Units List */}
        <div className="lg:col-span-8 space-y-4">
          {filteredUnits.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center">
                <Layers className="mx-auto h-7 w-7 text-[var(--color-ink-muted)] mb-2" />
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  No topics in this priority bucket yet
                </p>
                <p className="mt-1 text-xs text-[var(--color-ink-muted)] max-w-md mx-auto">
                  {filter === "VERIFIED_STARS"
                    ? "Star markings are never guessed. Upload and verify the primary IMP PDF to populate verified priority topics."
                    : "Additional textbook-extended modules unlock after all primary IMP topics reach complete coverage."}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => setFilter("ALL")}
                >
                  Show All IMP Units
                </Button>
              </CardContent>
            </Card>
          ) : (
            filteredUnits.map((unit, idx) => (
              <Card key={unit.slug} className="transition-shadow hover:shadow-md">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 mb-1.5">
                        <span className="font-mono text-xs text-[var(--color-ink-muted)]">
                          Unit {String(idx + 1).padStart(2, "0")}
                        </span>
                        <Badge variant="teal">IMP Core</Badge>
                        <Badge variant="secondary">Pending PDF Extraction</Badge>
                      </div>
                      <CardTitle className="text-lg">{unit.title}</CardTitle>
                    </div>
                  </div>
                  <CardDescription className="mt-1">{unit.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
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
                  <div className="flex flex-col gap-2 border-t border-[var(--color-border)] pt-3 text-xs text-[var(--color-ink-muted)] sm:flex-row sm:items-center sm:justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <FlaskConical className="h-3.5 w-3.5 text-[var(--color-teal-700)]" />
                      <span>Practical link: {unit.practicalFocus}</span>
                    </span>
                    <span className="font-medium text-[var(--color-ink-muted)]">
                      {filteredTopics.filter((t) => t.unitSlug === unit.slug).length} extracted topics
                    </span>
                  </div>
                  {filteredTopics.some((t) => t.unitSlug === unit.slug) && (
                    <div className="grid gap-2 pt-1 sm:grid-cols-2">
                      {filteredTopics
                        .filter((t) => t.unitSlug === unit.slug)
                        .slice(0, 24)
                        .map((topic) => (
                          <Link
                            key={topic.id}
                            href={`${subject.href}/${topic.slug}`}
                            prefetch={false}
                            className="flex items-center justify-between gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-2 text-xs font-medium text-[var(--color-ink)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface)]"
                          >
                            <span className="truncate">{topic.title}</span>
                            <span className="flex items-center gap-1 shrink-0">
                              {topic.reviewStatus === "PUBLISHED" && (
                                <Badge variant="success">Lesson</Badge>
                              )}
                              {topic.impPriorityStars ? (
                                <Badge variant="warning">
                                  {topic.impPriorityStars}★
                                </Badge>
                              ) : topic.reviewStatus !== "PUBLISHED" ? (
                                <span className="text-[10px] text-[var(--color-ink-muted)]">
                                  {topic.reviewStatus}
                                </span>
                              ) : null}
                            </span>
                          </Link>
                        ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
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
                Planned interactive explorers and simulators for {subject.name}.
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
