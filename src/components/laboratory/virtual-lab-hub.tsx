"use client";

import * as React from "react";
import { Microscope, Pill, Bug } from "lucide-react";
import { AnaemiaLabSimulator } from "@/components/laboratory/anaemia-lab-simulator";
import { PrescriptionSimulator } from "@/components/laboratory/prescription-simulator";
import { AstSimulator } from "@/components/laboratory/ast-simulator";
import { cn } from "@/lib/utils";

type LabKey = "anaemia" | "rx" | "ast";

const LABS: {
  id: LabKey;
  label: string;
  dept: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: "anaemia", label: "Anaemia & RBC Indices Lab", dept: "Pathology", icon: Microscope },
  { id: "rx", label: "Prescription Writing Lab", dept: "Pharmacology", icon: Pill },
  { id: "ast", label: "Kirby-Bauer AST Lab", dept: "Microbiology", icon: Bug },
];

export function VirtualLabHub({ initialLab = "anaemia" }: { initialLab?: LabKey }) {
  const [active, setActive] = React.useState<LabKey>(initialLab);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2 border-b border-[var(--color-border)] pb-4">
        {LABS.map((lab) => {
          const Icon = lab.icon;
          const isActive = active === lab.id;
          return (
            <button
              key={lab.id}
              type="button"
              onClick={() => setActive(lab.id)}
              className={cn(
                "flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all cursor-pointer",
                isActive
                  ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)] shadow-sm"
                  : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{lab.label}</span>
              <span className="hidden sm:inline opacity-70">({lab.dept})</span>
            </button>
          );
        })}
      </div>

      {active === "anaemia" && <AnaemiaLabSimulator />}
      {active === "rx" && <PrescriptionSimulator />}
      {active === "ast" && <AstSimulator />}
    </div>
  );
}
