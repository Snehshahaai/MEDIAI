"use client";

import * as React from "react";
import Link from "next/link";
import { Search, ArrowRight, Loader2, Star, Database } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { SearchResponsePayload } from "@/services/content-service";

const SUBJECT_FILTERS = [
  { id: "", label: "All Subjects" },
  { id: "PATHOLOGY", label: "Pathology" },
  { id: "PHARMACOLOGY", label: "Pharmacology" },
  { id: "MICROBIOLOGY", label: "Microbiology" },
] as const;

const PRIORITY_FILTERS = [
  { id: "ALL", label: "Any Priority" },
  { id: "VERIFIED_STARS", label: "Verified Stars" },
  { id: "PENDING_REVIEW", label: "Pending Review" },
] as const;

export function GlobalSearchPanel({ initialQuery = "" }: { initialQuery?: string }) {
  const [query, setQuery] = React.useState(initialQuery);
  const [subject, setSubject] = React.useState<string>("");
  const [priority, setPriority] = React.useState<string>("ALL");
  const [data, setData] = React.useState<SearchResponsePayload | null>(null);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (query.trim()) params.set("q", query.trim());
        if (subject) params.set("subject", subject);
        if (priority !== "ALL") params.set("priority", priority);

        const res = await fetch(`/api/search?${params.toString()}`, {
          signal: controller.signal,
        });
        if (res.ok) {
          const json = (await res.json()) as SearchResponsePayload;
          setData(json);
        }
      } catch {
        // Ignore aborted requests
      } finally {
        setLoading(false);
      }
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, subject, priority]);

  const results = data?.results ?? [];

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]" />
        <Input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search diseases, drugs, microorganisms, IMP units, or tools…"
          className="pl-9 pr-9"
          aria-label="Global academic search"
        />
        {loading && (
          <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-[var(--color-teal-700)]" />
        )}
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {SUBJECT_FILTERS.map((sf) => (
            <button
              key={sf.label}
              type="button"
              onClick={() => setSubject(sf.id)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-semibold transition-colors cursor-pointer",
                subject === sf.id
                  ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                  : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
              )}
            >
              {sf.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            aria-label="Filter by IMP priority"
            className="h-8 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2.5 text-xs font-medium text-[var(--color-ink-secondary)]"
          >
            {PRIORITY_FILTERS.map((pf) => (
              <option key={pf.id} value={pf.id}>
                {pf.label}
              </option>
            ))}
          </select>

          {data && (
            <Badge
              variant={
                data.mode === "POSTGRES_FTS"
                  ? "success"
                  : data.mode === "EXTRACTED_MANIFESTS"
                  ? "teal"
                  : "secondary"
              }
            >
              <Database className="h-3 w-3" />
              {data.mode === "POSTGRES_FTS"
                ? "PostgreSQL Live"
                : data.mode === "EXTRACTED_MANIFESTS"
                ? "Extracted IMPs"
                : "Syllabus Index"}
            </Badge>
          )}
        </div>
      </div>

      {/* Results */}
      {results.length === 0 && !loading ? (
        <div className="rounded-lg border border-dashed border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-6 text-center text-sm text-[var(--color-ink-muted)]">
          No matches found for &ldquo;{query}&rdquo;. Full topic-level search expands once source PDFs are extracted and imported into PostgreSQL.
        </div>
      ) : (
        <div className="grid gap-2.5 sm:grid-cols-2">
          {results.map((hit) => (
            <Link
              key={hit.id}
              href={hit.href}
              className="group flex flex-col justify-between rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] p-3.5 transition-colors hover:border-[var(--color-border-strong)] hover:bg-[var(--color-surface)]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                  <Badge variant={hit.subject}>{hit.subjectName}</Badge>
                  <Badge variant="outline">{hit.kind}</Badge>
                  {hit.impPriorityStars && hit.impPriorityStars > 0 && (
                    <Badge variant="warning">
                      <Star className="h-3 w-3 fill-current" />
                      {hit.impPriorityStars}
                    </Badge>
                  )}
                </div>
                <p className="text-sm font-semibold text-[var(--color-navy-900)] dark:text-white group-hover:text-[var(--color-teal-700)]">
                  {hit.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-muted)] line-clamp-2">
                  {hit.description}
                </p>
              </div>
              <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--color-teal-700)]">
                Open {hit.subjectName}
                <ArrowRight className="h-3 w-3" />
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
