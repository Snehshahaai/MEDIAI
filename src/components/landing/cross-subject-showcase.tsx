"use client";

import * as React from "react";
import { Microscope, Bug, Pill, ArrowRight } from "lucide-react";
import Link from "next/link";
import { CROSS_SUBJECT_EXAMPLES } from "@/lib/academic-config";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function CrossSubjectShowcase() {
  const [activeIdx, setActiveIdx] = React.useState(0);
  const current = CROSS_SUBJECT_EXAMPLES[activeIdx];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-6">
        {CROSS_SUBJECT_EXAMPLES.map((item, idx) => (
          <button
            key={item.concept}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm font-semibold transition-all cursor-pointer",
              idx === activeIdx
                ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
            )}
          >
            {item.concept}
          </button>
        ))}
        <span className="ml-auto text-xs text-[var(--color-ink-muted)]">
          Illustrative cross-subject curriculum map
        </span>
      </div>

      <div className="glass-card rounded-[var(--radius-bento)] border border-[var(--color-border)] p-6">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Badge variant="teal" className="mb-2">
              Cross-Subject Knowledge Graph
            </Badge>
            <h3 className="font-display text-xl font-bold text-[var(--color-ink)]">
              {current.concept}
            </h3>
            <p className="mt-1 max-w-2xl text-sm text-[var(--color-ink-secondary)]">
              {current.summary}
            </p>
          </div>
          <Link
            href="/clinical-cases"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-teal-700)] hover:underline shrink-0"
          >
            Open Clinical Cases
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          <SubjectColumn
            label="Pathology"
            icon={Microscope}
            title={current.pathology.title}
            points={current.pathology.points}
            badgeVariant="pathology"
            borderClass="border-[var(--color-path-border)]"
            bgClass="bg-[var(--color-path-soft)]/50"
          />
          <SubjectColumn
            label="Microbiology"
            icon={Bug}
            title={current.microbiology.title}
            points={current.microbiology.points}
            badgeVariant="microbiology"
            borderClass="border-[var(--color-micro-border)]"
            bgClass="bg-[var(--color-micro-soft)]/50"
          />
          <SubjectColumn
            label="Pharmacology"
            icon={Pill}
            title={current.pharmacology.title}
            points={current.pharmacology.points}
            badgeVariant="pharmacology"
            borderClass="border-[var(--color-pharm-border)]"
            bgClass="bg-[var(--color-pharm-soft)]/50"
          />
        </div>
      </div>
    </div>
  );
}

function SubjectColumn({
  label,
  icon: Icon,
  title,
  points,
  badgeVariant,
  borderClass,
  bgClass,
}: {
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  points: string[];
  badgeVariant: "pathology" | "microbiology" | "pharmacology";
  borderClass: string;
  bgClass: string;
}) {
  return (
    <div className={cn("rounded-xl border p-4", borderClass, bgClass)}>
      <div className="flex items-center justify-between mb-3">
        <Badge variant={badgeVariant}>{label}</Badge>
        <Icon className="h-4 w-4 text-[var(--color-ink-muted)]" />
      </div>
      <h4 className="font-display text-sm font-bold text-[var(--color-ink)]">
        {title}
      </h4>
      <ul className="mt-3 space-y-2">
        {points.map((pt) => (
          <li
            key={pt}
            className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-ink-secondary)]"
          >
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-teal-600)]" />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
