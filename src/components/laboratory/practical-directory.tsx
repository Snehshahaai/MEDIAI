"use client";

import * as React from "react";
import Link from "next/link";
import { FlaskConical, ArrowRight, Search } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface PracticalListItem {
  slug: string;
  title: string;
  objective: string;
  subjectName: string;
  subjectSlug: "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY";
  stepCount: number;
}

const DEPT_TABS = [
  { id: "ALL", label: "All Departments" },
  { id: "PATHOLOGY", label: "Pathology" },
  { id: "PHARMACOLOGY", label: "Pharmacology" },
  { id: "MICROBIOLOGY", label: "Microbiology" },
] as const;

export function PracticalDirectory({ practicals }: { practicals: PracticalListItem[] }) {
  const [dept, setDept] = React.useState<string>("ALL");
  const [query, setQuery] = React.useState<string>("");

  const counts = React.useMemo(() => {
    const map: Record<string, number> = { ALL: practicals.length, PATHOLOGY: 0, PHARMACOLOGY: 0, MICROBIOLOGY: 0 };
    for (const p of practicals) {
      map[p.subjectSlug] = (map[p.subjectSlug] ?? 0) + 1;
    }
    return map;
  }, [practicals]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return practicals.filter((p) => {
      if (dept !== "ALL" && p.subjectSlug !== dept) return false;
      if (q) {
        return (
          p.title.toLowerCase().includes(q) ||
          p.objective.toLowerCase().includes(q) ||
          p.subjectName.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [practicals, dept, query]);

  return (
    <div className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {DEPT_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setDept(tab.id)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                dept === tab.id
                  ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                  : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
              )}
            >
              {tab.label} ({counts[tab.id] ?? 0})
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--color-ink-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search practicals..."
            className="h-8.5 w-full sm:w-56 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] pl-8 pr-3 text-xs text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-teal-500)]/40"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-xs text-[var(--color-ink-muted)]">
            No practicals match &ldquo;{query}&rdquo;. Try clearing your search.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => {
            const subjKey = p.subjectSlug.toLowerCase() as
              | "pathology"
              | "pharmacology"
              | "microbiology";
            return (
              <Card key={p.slug} className="flex flex-col transition-shadow hover:shadow-md">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <Badge variant={subjKey}>{p.subjectName}</Badge>
                    <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                      {p.stepCount} steps
                    </span>
                  </div>
                  <CardTitle className="text-base">{p.title}</CardTitle>
                  <CardDescription className="text-xs line-clamp-3">
                    {p.objective}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto pt-0">
                  <Link href={`/practicals/${p.slug}`} prefetch={false}>
                    <Button variant="outline" size="sm" className="w-full justify-between">
                      <span className="inline-flex items-center gap-1.5">
                        <FlaskConical className="h-3.5 w-3.5 text-[var(--color-teal-700)]" />
                        Open 12-Step Practical
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
