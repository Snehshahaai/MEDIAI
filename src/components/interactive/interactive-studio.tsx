"use client";

import * as React from "react";
import { Activity, TrendingUp, Microscope, FlaskConical, Flame, Box, Droplets, Dna, Table2 } from "lucide-react";
import { PkSimulator } from "@/components/interactive/pk-simulator";
import { DrcSimulator } from "@/components/interactive/drc-simulator";
import { CellInjuryExplorer } from "@/components/interactive/cell-injury-explorer";
import { GramStainSimulator } from "@/components/interactive/gram-stain-simulator";
import { AfbStainSimulator } from "@/components/interactive/afb-stain-simulator";
import { BacterialCellExplorer } from "@/components/interactive/bacterial-cell-explorer";
import { RbcMorphologyExplorer } from "@/components/interactive/rbc-morphology-explorer";
import { GpcrBindingExplorer } from "@/components/interactive/gpcr-binding-explorer";
import { DrugComparisonMatrix } from "@/components/interactive/drug-comparison-matrix";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type ToolKey = "pk" | "drc" | "cell" | "gram" | "afb" | "cell3d" | "rbc3d" | "gpcr3d" | "matrix";

const TOOLS: {
  id: ToolKey;
  label: string;
  subject: "pathology" | "pharmacology" | "microbiology";
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "cell3d", label: "3D Bacterial Cell", subject: "microbiology", icon: Box },
  { id: "rbc3d", label: "3D RBC & Anaemia", subject: "pathology", icon: Droplets },
  { id: "gpcr3d", label: "3D GPCR & Drug Binding", subject: "pharmacology", icon: Dna },
  { id: "matrix", label: "Drug Matrix", subject: "pharmacology", icon: Table2 },
  { id: "pk", label: "PK Curve Simulator", subject: "pharmacology", icon: Activity },
  { id: "drc", label: "Dose-Response Curve", subject: "pharmacology", icon: TrendingUp },
  { id: "cell", label: "Cell Injury & Death", subject: "pathology", icon: Microscope },
  { id: "gram", label: "Gram Staining Lab", subject: "microbiology", icon: FlaskConical },
  { id: "afb", label: "Acid-Fast (ZN) Lab", subject: "microbiology", icon: Flame },
];

export function InteractiveStudio({ initialTool = "pk" }: { initialTool?: ToolKey }) {
  const [active, setActive] = React.useState<ToolKey>(initialTool);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2 border-b border-[var(--color-border)] pb-4">
        {TOOLS.map((tool) => {
          const Icon = tool.icon;
          const isActive = active === tool.id;
          return (
            <button
              key={tool.id}
              type="button"
              onClick={() => setActive(tool.id)}
              className={cn(
                "flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer",
                isActive
                  ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)] shadow-sm"
                  : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{tool.label}</span>
              {!isActive && (
                <Badge variant={tool.subject} className="ml-0.5 hidden sm:inline-flex">
                  {tool.subject.slice(0, 5)}
                </Badge>
              )}
            </button>
          );
        })}
      </div>

      {active === "cell3d" && <BacterialCellExplorer />}
      {active === "rbc3d" && <RbcMorphologyExplorer />}
      {active === "gpcr3d" && <GpcrBindingExplorer />}
      {active === "matrix" && <DrugComparisonMatrix />}
      {active === "pk" && <PkSimulator />}
      {active === "drc" && <DrcSimulator />}
      {active === "cell" && <CellInjuryExplorer />}
      {active === "gram" && <GramStainSimulator />}
      {active === "afb" && <AfbStainSimulator />}
    </div>
  );
}
