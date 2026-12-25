"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Bookmark, Loader2, Star } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface BookmarkItem {
  id: string;
  topicId: string;
  title: string;
  chapterTitle: string;
  subjectSlug: "pathology" | "pharmacology" | "microbiology";
  subjectName: string;
  impPriorityStars: number | null;
  href: string;
}

export function BookmarksWidget() {
  const [loading, setLoading] = React.useState(true);
  const [authenticated, setAuthenticated] = React.useState(false);
  const [bookmarks, setBookmarks] = React.useState<BookmarkItem[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let active = true;
    fetch("/api/bookmarks?list=1", { cache: "no-store" })
      .then(async (res) => {
        const data = (await res.json().catch(() => ({}))) as {
          authenticated?: boolean;
          bookmarks?: BookmarkItem[];
          error?: string;
        };
        if (!active) return;
        if (!res.ok) {
          setError(data.error ?? "Unable to load saved bookmarks.");
          return;
        }
        setAuthenticated(Boolean(data.authenticated));
        setBookmarks(data.bookmarks ?? []);
      })
      .catch(() => {
        if (active) setError("Network error while loading bookmarks.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-4 text-xs text-[var(--color-ink-muted)]">
        <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--color-gold-600)]" />
        Loading bookmarks…
      </div>
    );
  }

  if (error) {
    return (
      <p className="rounded-lg border border-amber-200 bg-[var(--color-warning-soft)] px-3 py-2 text-[11px] text-[var(--color-warning)]">
        {error}
      </p>
    );
  }

  if (!authenticated) {
    return (
      <div className="rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-3.5 text-center text-xs text-[var(--color-ink-muted)]">
        <p>Sign in to bookmark IMP lessons and revisit them quickly here.</p>
        <Link href="/auth/login" className="mt-2 inline-block">
          <Button variant="outline" size="sm">
            <Bookmark className="h-3.5 w-3.5" />
            Sign in
          </Button>
        </Link>
      </div>
    );
  }

  if (bookmarks.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-3.5 text-center text-xs text-[var(--color-ink-muted)]">
        No bookmarked lessons yet. Tap the Bookmark button inside any topic page to pin it here.
      </div>
    );
  }

  return (
    <ul className="space-y-1.5 max-h-56 overflow-y-auto">
      {bookmarks.map((b) => (
        <li key={b.id}>
          <Link
            href={b.href}
            prefetch={false}
            className="flex items-center justify-between gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-2 text-xs transition-colors hover:border-[var(--color-gold-500)]/60 hover:bg-[var(--color-gold-50)]"
          >
            <div className="min-w-0">
              <p className="truncate font-semibold text-[var(--color-ink)]">{b.title}</p>
              <div className="mt-0.5 flex flex-wrap items-center gap-1.5">
                <Badge variant={b.subjectSlug} className="px-1.5 py-0 text-[10px]">
                  {b.subjectName}
                </Badge>
                {b.impPriorityStars ? (
                  <Badge variant="warning" className="px-1.5 py-0 text-[10px]">
                    <Star className="h-2.5 w-2.5 fill-current" />
                    {b.impPriorityStars}
                  </Badge>
                ) : null}
              </div>
            </div>
            <ArrowRight className="h-3.5 w-3.5 shrink-0 text-[var(--color-gold-600)]" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
