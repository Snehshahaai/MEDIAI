"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { InlineToolKey } from "@/lib/topic-concept-studio";

function EmbedLoading() {
  return (
    <div className="flex h-64 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/50 text-xs text-[var(--color-ink-muted)] gap-2">
      <Loader2 className="h-4 w-4 animate-spin text-[var(--color-teal-600)]" />
      Loading interactive studio module…
    </div>
  );
}

const TOOL_COMPONENTS: Record<InlineToolKey, React.ComponentType> = {
  cell3d: dynamic(
    () => import("@/components/interactive/bacterial-cell-explorer").then((m) => m.BacterialCellExplorer),
    { ssr: false, loading: EmbedLoading }
  ),
  rbc3d: dynamic(
    () => import("@/components/interactive/rbc-morphology-explorer").then((m) => m.RbcMorphologyExplorer),
    { ssr: false, loading: EmbedLoading }
  ),
  gpcr3d: dynamic(
    () => import("@/components/interactive/gpcr-binding-explorer").then((m) => m.GpcrBindingExplorer),
    { ssr: false, loading: EmbedLoading }
  ),
  matrix: dynamic(
    () => import("@/components/interactive/drug-comparison-matrix").then((m) => m.DrugComparisonMatrix),
    { ssr: false, loading: EmbedLoading }
  ),
  pk: dynamic(
    () => import("@/components/interactive/pk-simulator").then((m) => m.PkSimulator),
    { ssr: false, loading: EmbedLoading }
  ),
  drc: dynamic(
    () => import("@/components/interactive/drc-simulator").then((m) => m.DrcSimulator),
    { ssr: false, loading: EmbedLoading }
  ),
  cell: dynamic(
    () => import("@/components/interactive/cell-injury-explorer").then((m) => m.CellInjuryExplorer),
    { ssr: false, loading: EmbedLoading }
  ),
  gram: dynamic(
    () => import("@/components/interactive/gram-stain-simulator").then((m) => m.GramStainSimulator),
    { ssr: false, loading: EmbedLoading }
  ),
  afb: dynamic(
    () => import("@/components/interactive/afb-stain-simulator").then((m) => m.AfbStainSimulator),
    { ssr: false, loading: EmbedLoading }
  ),
};

export function TopicInlineStudioEmbed({
  toolKey,
  label,
}: {
  toolKey: InlineToolKey;
  label: string;
}) {
  const Component = TOOL_COMPONENTS[toolKey];
  const is3D = toolKey === "cell3d" || toolKey === "rbc3d" || toolKey === "gpcr3d";

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Badge variant={is3D ? "teal" : "outline"}>
            {is3D ? "Interactive 3D · Educational Illustration" : "Inline Simulator"}
          </Badge>
          <span className="font-display text-sm font-bold text-[var(--color-ink)]">
            {label}
          </span>
        </div>
        <Link
          href={`/interactive?tool=${toolKey}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-teal-600)] hover:underline"
        >
          Open full screen
          <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <Component />
    </div>
  );
}
