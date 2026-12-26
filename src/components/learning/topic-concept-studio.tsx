"use client";

import * as React from "react";
import Link from "next/link";
import {
  BookOpen,
  Box,
  GitBranch,
  ClipboardCheck,
  ChevronDown,
  Lightbulb,
  Bot,
  FileText,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LessonMarkdown } from "@/components/learning/lesson-markdown";
import { LessonPracticePanel } from "@/components/learning/lesson-practice-panel";
import { LessonFlashcardDeck } from "@/components/learning/lesson-flashcards";
import { TopicPathwayPlayer } from "@/components/learning/topic-pathway-player";
import {
  TopicComparisonCard,
  TopicMicroVignetteCard,
} from "@/components/learning/topic-clinical-compare";
import { TopicInlineStudioEmbed } from "@/components/learning/topic-inline-studio-embed";
import type {
  InlineToolKey,
  TopicStudioModule,
  ComparisonRow,
} from "@/lib/topic-concept-studio";
import type { StudioLinkItem } from "@/lib/topic-studio-links";
import { cn } from "@/lib/utils";

type StudioTab = "understand" | "visual" | "clinical" | "practice";

interface LessonSectionItem {
  id: string;
  heading: string;
  contentMd: string;
}

interface RelationItem {
  id: string;
  description: string | null;
  href: string;
  title: string;
  subjectName: string;
}

interface TopicConceptStudioProps {
  topicTitle: string;
  originalImpName: string | null;
  sections: LessonSectionItem[];
  flashcards: React.ComponentProps<typeof LessonFlashcardDeck>["flashcards"];
  questions: React.ComponentProps<typeof LessonPracticePanel>["questions"];
  relations: RelationItem[];
  studioModule: TopicStudioModule | null;
  fallbackComparison: {
    title: string;
    leftLabel: string;
    rightLabel: string;
    rows: ComparisonRow[];
  } | null;
  interactiveLinks: StudioLinkItem[];
}

function inferToolFromLinks(
  links: StudioLinkItem[]
): { key: InlineToolKey; label: string } | null {
  for (const item of links) {
    const match = item.href.match(/tool=(cell3d|rbc3d|gpcr3d|matrix|pk|drc|cell|gram|afb)/);
    if (match) {
      return { key: match[1] as InlineToolKey, label: item.label };
    }
  }
  return null;
}

export function TopicConceptStudio({
  topicTitle,
  originalImpName,
  sections,
  flashcards,
  questions,
  relations,
  studioModule,
  fallbackComparison,
  interactiveLinks,
}: TopicConceptStudioProps) {
  const [tab, setTab] = React.useState<StudioTab>("understand");
  const [depth, setDepth] = React.useState<"deep" | "exam">("deep");
  const [openSections, setOpenSections] = React.useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    sections.forEach((s) => {
      // Expand every section by default for full-width textbook reading
      init[s.id] = true;
    });
    return init;
  });
  const [revealedMnemonic, setRevealedMnemonic] = React.useState<Record<string, boolean>>({});

  const fallbackTool = inferToolFromLinks(interactiveLinks);
  const inlineToolKey = studioModule?.inlineTool ?? fallbackTool?.key ?? null;
  const inlineToolLabel =
    studioModule?.inlineToolLabel ?? fallbackTool?.label ?? "Interactive Studio";

  const activeComparison = studioModule?.comparison ?? fallbackComparison;
  const hasClinicalTab =
    Boolean(activeComparison) ||
    Boolean(studioModule?.vignette) ||
    relations.length > 0;
  const hasVisualTab = Boolean(inlineToolKey) || interactiveLinks.length > 0;
  const practiceCount = questions.length + flashcards.length;

  const displayedSections =
    depth === "exam"
      ? sections.filter(
          (s, idx) =>
            idx === 0 ||
            /exam|high[- ]?yield|summary|revision|classif|comparison|table|point|lab/i.test(
              s.heading
            )
        )
      : sections;

  const toggleSection = (id: string) =>
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));

  const expandAllSections = () => {
    const next: Record<string, boolean> = {};
    sections.forEach((s) => {
      next[s.id] = true;
    });
    setOpenSections(next);
  };

  const collapseAllSections = () => setOpenSections({});

  return (
    <div className="space-y-5">
      {/* Unified Variant A 4-Tab Learning Studio Switcher */}
      <div
        role="tablist"
        aria-label="Lesson learning modes"
        className="flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-1.5"
      >
        {(
          [
            { id: "understand", label: "Understand", icon: BookOpen, badge: undefined },
            {
              id: "visual",
              label: "Visual & 3D",
              icon: Box,
              badge: inlineToolKey ? "Live" : hasVisualTab ? "Links" : undefined,
            },
            {
              id: "clinical",
              label: "Clinical & Compare",
              icon: GitBranch,
              badge: hasClinicalTab ? undefined : undefined,
            },
            {
              id: "practice",
              label: "Test Yourself",
              icon: ClipboardCheck,
              badge: practiceCount > 0 ? String(practiceCount) : undefined,
            },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={cn(
                "flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                active
                  ? "bg-[var(--color-ink)] text-[var(--color-canvas)]"
                  : "text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)] hover:text-[var(--color-ink)]"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{item.label}</span>
              {item.badge && (
                <span
                  className={cn(
                    "rounded-full px-1.5 py-0 font-mono text-[10px] font-bold",
                    active
                      ? "bg-[var(--color-canvas)]/20 text-[var(--color-canvas)]"
                      : "bg-[var(--color-teal-50)] text-[var(--color-teal-700)]"
                  )}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* ── TAB 1: UNDERSTAND (Visual pathway + focus notes, NO Q&A wall) ── */}
      {tab === "understand" && (
        <div className="space-y-5">
          {studioModule?.pathway && (
            <TopicPathwayPlayer
              title={studioModule.pathway.title}
              subtitle={studioModule.pathway.subtitle}
              topicTitle={topicTitle}
              steps={studioModule.pathway.steps}
            />
          )}

          {/* High-Yield Mnemonics & Trap Chips */}
          {studioModule?.mnemonics && studioModule.mnemonics.length > 0 && (
            <div className="grid gap-3 sm:grid-cols-2">
              {studioModule.mnemonics.map((m) => {
                const open = Boolean(revealedMnemonic[m.label]);
                return (
                  <button
                    key={m.label}
                    type="button"
                    onClick={() =>
                      setRevealedMnemonic((prev) => ({
                        ...prev,
                        [m.label]: !prev[m.label],
                      }))
                    }
                    className="glass-card flex flex-col items-start rounded-2xl border border-[var(--color-border)] p-4 text-left transition-colors hover:border-[var(--color-gold-200)] cursor-pointer"
                  >
                    <div className="flex w-full items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[var(--color-teal-600)]">
                        <Lightbulb className="h-3.5 w-3.5" />
                        {m.label}
                      </span>
                      <Badge variant="outline" className="font-mono text-[10px]">
                        {m.cue}
                      </Badge>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                      {open ? m.detail : "Tap to reveal memory hook"}
                    </p>
                  </button>
                );
              })}
            </div>
          )}

          {originalImpName && (
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-xs text-[var(--color-ink-secondary)]">
              <span className="font-semibold text-[var(--color-ink)]">
                Original IMP Entry:
              </span>{" "}
              {originalImpName}
            </div>
          )}

          {/* Depth Switcher + Expand/Collapse */}
          {sections.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[var(--color-ink-muted)]">
                  Full Lesson Notes ({displayedSections.length} section{displayedSections.length === 1 ? "" : "s"})
                </span>
                <button
                  type="button"
                  onClick={expandAllSections}
                  className="text-[11px] font-medium text-[var(--color-teal-700)] hover:underline cursor-pointer"
                >
                  Expand all
                </button>
                <button
                  type="button"
                  onClick={collapseAllSections}
                  className="text-[11px] font-medium text-[var(--color-ink-muted)] hover:underline cursor-pointer"
                >
                  Collapse all
                </button>
              </div>
              <div className="flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] p-0.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setDepth("deep")}
                  className={cn(
                    "rounded-full px-3 py-1 transition-colors cursor-pointer",
                    depth === "deep"
                      ? "bg-[var(--color-ink)] text-[var(--color-canvas)]"
                      : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  )}
                >
                  Full Explanation
                </button>
                <button
                  type="button"
                  onClick={() => setDepth("exam")}
                  className={cn(
                    "rounded-full px-3 py-1 transition-colors cursor-pointer",
                    depth === "exam"
                      ? "bg-[var(--color-ink)] text-[var(--color-canvas)]"
                      : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  )}
                >
                  Exam Skeleton
                </button>
              </div>
            </div>
          )}

          {sections.length === 0 ? (
            <Card>
              <CardContent className="py-10 text-center space-y-2">
                <FileText className="mx-auto h-7 w-7 text-[var(--color-ink-muted)]" />
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  Lesson sections pending authoring &amp; academic review
                </p>
                <p className="text-xs text-[var(--color-ink-muted)] max-w-md mx-auto">
                  This IMP topic is registered in Supabase. Structured teaching notes,
                  visual pathways, and practice items are added progressively by priority.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {(displayedSections.length > 0 ? displayedSections : sections).map(
                (section) => {
                  const isOpen = openSections[section.id] ?? false;
                  return (
                    <Card key={section.id} className="overflow-hidden">
                      <button
                        type="button"
                        onClick={() => toggleSection(section.id)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left hover:bg-[var(--color-canvas-alt)]/35 transition-colors cursor-pointer"
                      >
                        <span className="font-display text-base font-bold text-[var(--color-ink)]">
                          {section.heading}
                        </span>
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 shrink-0 text-[var(--color-ink-muted)] transition-transform",
                            isOpen && "rotate-180"
                          )}
                        />
                      </button>
                      {isOpen && (
                        <CardContent className="border-t border-[var(--color-border)] px-6 py-5 sm:px-8 sm:py-6">
                          <LessonMarkdown content={section.contentMd} />
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3">
                            <span className="text-[11px] text-[var(--color-ink-muted)]">
                              Need a simpler breakdown of this section?
                            </span>
                            <Link
                              href={`/ai-tutor?q=${encodeURIComponent(
                                `Explain "${section.heading}" for ${topicTitle} simply with a clinical example.`
                              )}`}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-teal-600)] hover:underline"
                            >
                              <Bot className="h-3.5 w-3.5" />
                              Ask AI Tutor
                            </Link>
                          </div>
                        </CardContent>
                      )}
                    </Card>
                  );
                }
              )}
            </div>
          )}

          {/* Clean next-step prompt instead of dumping Q&A underneath */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4">
            <div className="flex items-center gap-2.5 text-xs text-[var(--color-ink-secondary)]">
              <Sparkles className="h-4 w-4 text-[var(--color-teal-600)]" />
              <span>Ready to inspect visually or check recall?</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {hasVisualTab && (
                <button
                  type="button"
                  onClick={() => setTab("visual")}
                  className="inline-flex items-center gap-1 rounded-xl border border-[var(--color-border-strong)] px-3 py-1.5 text-xs font-semibold text-[var(--color-ink)] hover:border-[var(--color-teal-500)] cursor-pointer"
                >
                  Open Visual &amp; 3D
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
              {practiceCount > 0 && (
                <button
                  type="button"
                  onClick={() => setTab("practice")}
                  className="inline-flex items-center gap-1 rounded-xl bg-[var(--color-ink)] px-3 py-1.5 text-xs font-semibold text-[var(--color-canvas)] cursor-pointer"
                >
                  Test Yourself ({practiceCount})
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── TAB 2: VISUAL & 3D (Inline lazy Three.js / simulator) ── */}
      {tab === "visual" && (
        <div className="space-y-5">
          {inlineToolKey ? (
            <TopicInlineStudioEmbed toolKey={inlineToolKey} label={inlineToolLabel} />
          ) : (
            <Card>
              <CardContent className="py-10 text-center space-y-2">
                <Box className="mx-auto h-7 w-7 text-[var(--color-ink-muted)]" />
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  Explore the full Interactive 3D &amp; Virtual Lab Studio
                </p>
                <p className="text-xs text-[var(--color-ink-muted)] max-w-md mx-auto">
                  This topic doesn&apos;t have a dedicated embedded simulator yet,
                  but you can open our 3D Bacterial Cell, RBC Morphology, GPCR, PK, DRC,
                  and staining benches anytime.
                </p>
                <Link
                  href="/interactive"
                  className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-teal-600)] px-4 py-2 text-xs font-bold text-[#041312]"
                >
                  Launch Interactive Studio
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </CardContent>
            </Card>
          )}

          {interactiveLinks.length > 0 && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Related Interactive Labs &amp; Cases</CardTitle>
              </CardHeader>
              <CardContent className="grid gap-2.5 sm:grid-cols-2">
                {interactiveLinks.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/50 p-3 transition-colors hover:border-[var(--color-gold-200)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge variant={item.kind === "3D Model" ? "teal" : "outline"}>
                        {item.kind}
                      </Badge>
                      <ArrowRight className="h-3.5 w-3.5 text-[var(--color-teal-600)] transition-transform group-hover:translate-x-0.5" />
                    </div>
                    <p className="mt-1.5 text-xs font-semibold text-[var(--color-ink)]">
                      {item.label}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--color-ink-muted)]">
                      {item.subtitle}
                    </p>
                  </Link>
                ))}
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* ── TAB 3: CLINICAL & COMPARE ── */}
      {tab === "clinical" && (
        <div className="space-y-5">
          {studioModule?.vignette && (
            <TopicMicroVignetteCard vignette={studioModule.vignette} />
          )}

          {activeComparison && (
            <TopicComparisonCard
              title={activeComparison.title}
              leftLabel={activeComparison.leftLabel}
              rightLabel={activeComparison.rightLabel}
              rows={activeComparison.rows}
            />
          )}

          {relations.length > 0 && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base flex items-center gap-2">
                  <GitBranch className="h-4 w-4 text-[var(--color-teal-600)]" />
                  Related Cross-Subject Concepts
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {relations.map((rel) => (
                  <Link
                    key={rel.id}
                    href={rel.href}
                    prefetch={false}
                    className="block rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/45 p-3 transition-colors hover:border-[var(--color-gold-200)]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[var(--color-ink)]">
                        {rel.title}
                      </span>
                      <Badge variant="outline">{rel.subjectName}</Badge>
                    </div>
                    {rel.description && (
                      <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
                        {rel.description}
                      </p>
                    )}
                  </Link>
                ))}
              </CardContent>
            </Card>
          )}

          {!studioModule?.vignette && !activeComparison && relations.length === 0 && (
            <Card>
              <CardContent className="py-10 text-center space-y-2">
                <GitBranch className="mx-auto h-7 w-7 text-[var(--color-ink-muted)]" />
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  Explore cross-subject patient cases
                </p>
                <p className="text-xs text-[var(--color-ink-muted)] max-w-md mx-auto">
                  Apply this topic inside full 8-step educational simulations connecting
                  Pathology, Pharmacology, and Microbiology.
                </p>
                <Link
                  href="/clinical-cases"
                  className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-ink)] px-4 py-2 text-xs font-semibold text-[var(--color-canvas)]"
                >
                  Open Clinical Cases
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      )}

      {/* ── TAB 4: TEST YOURSELF (Dedicated active recall tab) ── */}
      {tab === "practice" && (
        <div className="space-y-5">
          {flashcards.length > 0 && <LessonFlashcardDeck flashcards={flashcards} />}
          {questions.length > 0 && <LessonPracticePanel questions={questions} />}
          {flashcards.length === 0 && questions.length === 0 && (
            <Card>
              <CardContent className="py-10 text-center space-y-2">
                <ClipboardCheck className="mx-auto h-7 w-7 text-[var(--color-ink-muted)]" />
                <p className="text-sm font-semibold text-[var(--color-ink)]">
                  Practice items coming soon for this topic
                </p>
                <p className="text-xs text-[var(--color-ink-muted)] max-w-md mx-auto">
                  Meanwhile, open the Examination Centre or ask the AI Tutor to quiz you
                  with original practice questions grounded in this lesson.
                </p>
                <Link
                  href={`/ai-tutor?q=${encodeURIComponent(
                    `Quiz me with 3 original MBBS-level MCQs on ${topicTitle}.`
                  )}`}
                  className="mt-2 inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-teal-600)] px-4 py-2 text-xs font-bold text-[#041312]"
                >
                  <Bot className="h-3.5 w-3.5" />
                  Generate Practice Quiz
                </Link>
              </CardContent>
            </Card>
          )}
        </div>
      )}
    </div>
  );
}
