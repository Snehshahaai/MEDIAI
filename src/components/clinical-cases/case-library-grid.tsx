"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Stethoscope } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface CaseCardItem {
  slug: string;
  title: string;
  systemName: string;
  difficulty: string;
  subjectSlug: "pathology" | "pharmacology" | "microbiology";
  subjectName: string;
  chiefComplaints: string;
  linkedTopicCount: number;
}

export function CaseLibraryGrid({ cases }: { cases: CaseCardItem[] }) {
  const [subject, setSubject] = React.useState("ALL");
  const [system, setSystem] = React.useState("ALL");
  const [difficulty, setDifficulty] = React.useState("ALL");

  const systems = React.useMemo(
    () => ["ALL", ...Array.from(new Set(cases.map((c) => c.systemName)))],
    [cases]
  );

  const filtered = cases.filter((c) => {
    if (subject !== "ALL" && c.subjectSlug !== subject) return false;
    if (system !== "ALL" && c.systemName !== system) return false;
    if (difficulty !== "ALL" && c.difficulty !== difficulty) return false;
    return true;
  });

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-2">
        {(["ALL", "pathology", "pharmacology", "microbiology"] as const).map((s) => (
          <button
            key={s}
            type="button"
            onClick={() => setSubject(s)}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold capitalize cursor-pointer transition-colors",
              subject === s
                ? "border-[var(--color-navy-900)] bg-[var(--color-navy-900)] text-white"
                : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)]"
            )}
          >
            {s === "ALL" ? "All Subjects" : s}
          </button>
        ))}

        <select
          value={system}
          onChange={(e) => setSystem(e.target.value)}
          aria-label="Filter by organ system"
          className="h-8 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2.5 text-xs text-[var(--color-ink-secondary)]"
        >
          {systems.map((sys) => (
            <option key={sys} value={sys}>
              {sys === "ALL" ? "All Systems" : sys}
            </option>
          ))}
        </select>

        <select
          value={difficulty}
          onChange={(e) => setDifficulty(e.target.value)}
          aria-label="Filter by difficulty"
          className="h-8 rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2.5 text-xs text-[var(--color-ink-secondary)]"
        >
          <option value="ALL">All Difficulties</option>
          <option value="FOUNDATION">Foundation</option>
          <option value="INTERMEDIATE">Intermediate</option>
          <option value="EXAM_HARD">Exam Hard</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <Card>
          <CardContent className="py-10 text-center text-sm text-[var(--color-ink-muted)]">
            No clinical cases match these filters.
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((c) => (
            <Card key={c.slug} className="flex flex-col">
              <CardHeader className="pb-3">
                <div className="flex flex-wrap items-center gap-1.5 mb-2">
                  <Badge variant={c.subjectSlug}>{c.subjectName}</Badge>
                  <Badge variant="outline">{c.systemName}</Badge>
                  <Badge variant="secondary">{c.difficulty.replace("_", " ")}</Badge>
                </div>
                <CardTitle className="text-base">{c.title}</CardTitle>
                <CardDescription className="text-xs line-clamp-3">
                  {c.chiefComplaints}
                </CardDescription>
              </CardHeader>
              <CardContent className="mt-auto space-y-3 pt-0">
                <p className="text-[11px] text-[var(--color-ink-muted)]">
                  Links <strong>{c.linkedTopicCount}</strong> IMP topic(s) · 8-step workflow
                </p>
                <Link href={`/clinical-cases/${c.slug}`} prefetch={false}>
                  <Button variant="primary" size="sm" className="w-full justify-between">
                    <span className="inline-flex items-center gap-1.5">
                      <Stethoscope className="h-3.5 w-3.5" />
                      Solve Clinical Case
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
