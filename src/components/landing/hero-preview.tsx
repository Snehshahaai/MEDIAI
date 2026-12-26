"use client";

import * as React from "react";
import { Microscope, Pill, Bug, GitBranch, FlaskConical, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type PreviewTab = "graph" | "imp" | "lab";

export function HeroWorkspacePreview() {
  const [tab, setTab] = React.useState<PreviewTab>("graph");

  return (
    <div className="glass-card relative rounded-3xl border border-[var(--color-border-strong)] overflow-hidden">
      {/* Window Chrome */}
      <div className="flex items-center justify-between border-b border-[var(--color-border)] bg-[var(--color-surface)]/80 px-4 py-3 backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/90" />
          <span className="ml-2 text-xs font-medium text-[var(--color-ink-muted)]">
            MedLearn 2.0 · Spatial Preview
          </span>
        </div>
        <Badge variant="gold">IMP-First</Badge>
      </div>

      {/* Mode Switcher */}
      <div className="flex border-b border-[var(--color-border)] bg-[var(--color-surface)] px-3 pt-2 gap-1">
        {(
          [
            { id: "graph", label: "Cross-Subject", icon: GitBranch },
            { id: "imp", label: "IMP Hierarchy", icon: ShieldCheck },
            { id: "lab", label: "Virtual Lab", icon: FlaskConical },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                "flex items-center gap-1.5 border-b-2 px-3 py-2 text-xs font-semibold transition-colors cursor-pointer",
                active
                  ? "border-[var(--color-teal-600)] text-[var(--color-navy-900)] dark:text-white"
                  : "border-transparent text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Interactive Panel */}
      <div className="p-5 min-h-[300px] flex flex-col justify-between">
        {tab === "graph" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--color-teal-700)]">
                  Linked Clinical Concept
                </p>
                <h3 className="font-display text-lg font-bold text-[var(--color-navy-900)] dark:text-white">
                  Tuberculosis — 3-Subject Node
                </h3>
              </div>
              <span className="rounded-md bg-[var(--color-canvas-alt)] px-2 py-1 font-mono text-[11px] text-[var(--color-ink-secondary)]">
                Example Map
              </span>
            </div>

            <div className="space-y-2.5">
              <PreviewNode
                icon={Microscope}
                subject="Pathology"
                detail="Granulomatous inflammation · Caseous necrosis · Langhans giant cells"
                className="border-[var(--color-path-border)] bg-[var(--color-path-soft)] text-[var(--color-path)]"
              />
              <PreviewNode
                icon={Bug}
                subject="Microbiology"
                detail="Mycobacterium tuberculosis · Ziehl-Neelsen acid-fast stain · LJ medium"
                className="border-[var(--color-micro-border)] bg-[var(--color-micro-soft)] text-[var(--color-micro)]"
              />
              <PreviewNode
                icon={Pill}
                subject="Pharmacology"
                detail="First-line anti-tubercular mechanisms · Adverse effects · Combination rationale"
                className="border-[var(--color-pharm-border)] bg-[var(--color-pharm-soft)] text-[var(--color-pharm)]"
              />
            </div>
          </div>
        )}

        {tab === "imp" && (
          <div className="space-y-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--color-teal-700)]">
                Authoritative Source Order
              </p>
              <h3 className="font-display text-lg font-bold text-[var(--color-navy-900)] dark:text-white">
                Primary IMPs → Textbook Expansion
              </h3>
            </div>
            {[
              { label: "1. Latest IMP Documents", desc: "Preserve original headings & verified star priority", badge: "PRIMARY" },
              { label: "2. Standard Textbooks", desc: "Nayak (4e) · KD Tripathi (10e) · Apurba S Sastry (3e)", badge: "SUPPORTING" },
              { label: "3. Academic Verification", desc: "Unclear stars & page numbers are flagged—never guessed", badge: "REVIEW" },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-start justify-between gap-3 rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] p-3"
              >
                <div>
                  <p className="text-sm font-semibold text-[var(--color-ink)]">{row.label}</p>
                  <p className="text-xs text-[var(--color-ink-muted)] mt-0.5">{row.desc}</p>
                </div>
                <Badge variant="secondary" className="shrink-0">
                  {row.badge}
                </Badge>
              </div>
            ))}
          </div>
        )}

        {tab === "lab" && (
          <div className="space-y-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--color-teal-700)]">
                Simulated Practical Workflow
              </p>
              <h3 className="font-display text-lg font-bold text-[var(--color-navy-900)] dark:text-white">
                12-Step Standard Practical Structure
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              {[
                "Objective & Principle",
                "Interactive Step Drills",
                "Observation Logging",
                "Result Interpretation",
                "Precautions & Biosafety",
                "Viva & Spotter Practice",
              ].map((step, i) => (
                <div
                  key={step}
                  className="flex items-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-2.5"
                >
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--color-navy-900)] text-[10px] font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="font-medium text-[var(--color-ink-secondary)]">{step}</span>
                </div>
              ))}
            </div>
            <p className="text-[11px] text-[var(--color-ink-muted)] pt-1">
              Educational simulation only — does not certify supervised lab competency.
            </p>
          </div>
        )}

        <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border)] pt-3 text-[11px] text-[var(--color-ink-muted)]">
          <span>Live 3D Trio · Virtual Lab · Grounded RAG Tutor</span>
          <span className="font-semibold text-[var(--color-gold-600)]">
            3 Subjects · 16 IMP Units
          </span>
        </div>
      </div>
    </div>
  );
}

function PreviewNode({
  icon: Icon,
  subject,
  detail,
  className,
}: {
  icon: React.ComponentType<{ className?: string }>;
  subject: string;
  detail: string;
  className: string;
}) {
  return (
    <div className={cn("flex items-start gap-3 rounded-xl border p-3", className)}>
      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white/80 dark:bg-black/20">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <p className="text-xs font-bold uppercase tracking-wide">{subject}</p>
        <p className="mt-0.5 text-xs text-[var(--color-ink-secondary)] leading-relaxed">
          {detail}
        </p>
      </div>
    </div>
  );
}
