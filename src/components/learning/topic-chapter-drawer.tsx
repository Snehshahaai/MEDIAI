"use client";

import * as React from "react";
import Link from "next/link";
import { ListTree, X, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface ChapterTopicSibling {
  slug: string;
  title: string;
  impPriorityStars: number | null;
  reviewStatus?: string;
}

export function TopicChapterDrawer({
  subjectHref,
  subjectName,
  unitTitle,
  chapterTitle,
  activeSlug,
  siblings,
}: {
  subjectHref: string;
  subjectName: string;
  unitTitle: string;
  chapterTitle: string;
  activeSlug: string;
  siblings: ChapterTopicSibling[];
}) {
  const [open, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return siblings;
    return siblings.filter((s) => s.title.toLowerCase().includes(q));
  }, [siblings, query]);

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={() => setOpen(true)}
        className="gap-1.5"
      >
        <ListTree className="h-3.5 w-3.5 text-[var(--color-teal-700)]" />
        <span>Section Topics ({siblings.length})</span>
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[var(--color-navy-950)]/55 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex h-full w-96 max-w-[92vw] flex-col border-l border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl">
            <div className="flex items-start justify-between gap-3 border-b border-[var(--color-border)] px-5 py-4">
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--color-teal-700)]">
                  {subjectName} · {unitTitle}
                </p>
                <h2 className="mt-0.5 truncate font-display text-base font-bold text-[var(--color-ink)]">
                  {chapterTitle}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close section topics"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="border-b border-[var(--color-border)] px-4 py-3">
              <div className="relative">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--color-ink-muted)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Jump to topic in this section..."
                  className="h-9 w-full rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-canvas)] pl-8 pr-3 text-xs text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-teal-500)]/40"
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
              {filtered.map((sibling) => {
                const active = sibling.slug === activeSlug;
                return (
                  <Link
                    key={sibling.slug}
                    href={`${subjectHref}/${sibling.slug}`}
                    prefetch={false}
                    onClick={() => setOpen(false)}
                    className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs transition-colors ${
                      active
                        ? "border border-[var(--color-teal-500)]/50 bg-[var(--color-teal-50)] font-semibold text-[var(--color-teal-700)]"
                        : "text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)] hover:text-[var(--color-ink)]"
                    }`}
                  >
                    <span className="leading-snug">{sibling.title}</span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      {sibling.reviewStatus === "PUBLISHED" && (
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-[var(--color-teal-500)]"
                          title="Published lesson"
                        />
                      )}
                      {sibling.impPriorityStars ? (
                        <span className="font-mono text-[10px] font-semibold opacity-80">
                          {sibling.impPriorityStars}★
                        </span>
                      ) : null}
                    </span>
                  </Link>
                );
              })}
            </div>

            <div className="border-t border-[var(--color-border)] p-4">
              <Link href={subjectHref} onClick={() => setOpen(false)} className="block">
                <Button variant="outline" size="sm" className="w-full">
                  View Full {subjectName} Index
                </Button>
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
