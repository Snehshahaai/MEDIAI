"use client";

import * as React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type InjuryStage = "normal" | "reversible" | "necrosis" | "apoptosis";

const STAGES: {
  id: InjuryStage;
  label: string;
  statusBadge: string;
  badgeVariant: "success" | "warning" | "pathology" | "teal";
  description: string;
  hallmarks: string[];
}[] = [
  {
    id: "normal",
    label: "Normal Cell",
    statusBadge: "Homeostasis",
    badgeVariant: "success",
    description: "Intact plasma membrane, abundant ATP from oxidative phosphorylation, balanced Na⁺/K⁺ pump, and uniform chromatin.",
    hallmarks: ["Intact microvilli & membrane", "Normal mitochondria & ER", "Uniform euchromatin nucleus"],
  },
  {
    id: "reversible",
    label: "Reversible Injury",
    statusBadge: "Recoverable",
    badgeVariant: "warning",
    description: "ATP depletion disables Na⁺/K⁺-ATPase → cell swelling (hydropic change), ER dilation with ribosome detachment, fatty change, and reversible membrane blebs.",
    hallmarks: ["Cellular & mitochondrial swelling", "Surface membrane blebs (intact!)", "Chromatin clumping (reversible)", "Fatty change / myelin figures"],
  },
  {
    id: "necrosis",
    label: "Irreversible — Necrosis",
    statusBadge: "Pathological Death",
    badgeVariant: "pathology",
    description: "Point of no return: severe mitochondrial damage (MPTP opening), massive Ca²⁺ influx, membrane rupture, enzymatic leakage, and brisk acute inflammation.",
    hallmarks: ["Swollen ruptured plasma membrane", "Pyknosis → Karyorrhexis → Karyolysis", "Amorphous mitochondrial densities", "Leaking contents trigger INFLAMMATION"],
  },
  {
    id: "apoptosis",
    label: "Programmed — Apoptosis",
    statusBadge: "Controlled Death",
    badgeVariant: "teal",
    description: "Caspase-driven energy-dependent shrinkage: intact plasma membrane, chromatin fragmentation, apoptotic bodies cleared silently by macrophages.",
    hallmarks: ["Cell shrinkage (NOT swelling)", "Intact membrane (no leakage)", "Nucleosomal fragmentation (DNA ladder)", "Apoptotic bodies · NO inflammation"],
  },
];

const COMPARISON_ROWS = [
  { category: "Size", feature: "Cell Size", necrosis: "Enlarged (swelling)", apoptosis: "Reduced (shrinkage)" },
  { category: "Nucleus", feature: "Nuclear Changes", necrosis: "Pyknosis → Karyorrhexis → Karyolysis", apoptosis: "Fragmentation into nucleosomal-sized fragments" },
  { category: "Membrane", feature: "Plasma Membrane", necrosis: "Disrupted / ruptured", apoptosis: "Intact (altered phospholipid orientation)" },
  { category: "Contents", feature: "Cellular Contents", necrosis: "Enzymatic digestion; leaks outside", apoptosis: "Intact; packaged in apoptotic bodies" },
  { category: "Tissue", feature: "Adjacent Inflammation", necrosis: "Frequent (prominent)", apoptosis: "Absent (silent phagocytosis)" },
  { category: "Role", feature: "Physiologic vs Pathologic", necrosis: "Invariably pathologic", apoptosis: "Often physiologic (embryogenesis); also pathologic" },
  { category: "DNA", feature: "DNA Electrophoresis", necrosis: "Random diffuse smear", apoptosis: "Internucleosomal 180–200 bp ladder" },
];

export function CellInjuryExplorer() {
  const [stage, setStage] = React.useState<InjuryStage>("normal");
  const info = STAGES.find((s) => s.id === stage)!;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {STAGES.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setStage(s.id)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
              stage === s.id
                ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Live SVG Cell Diagram */}
        <Card className="lg:col-span-6">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base">Morphological Schematic</CardTitle>
              <Badge variant={info.badgeVariant}>{info.statusBadge}</Badge>
            </div>
          </CardHeader>
          <CardContent className="flex items-center justify-center py-4">
            <svg
              viewBox="0 0 360 250"
              className="w-full max-w-sm rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)]"
              role="img"
              aria-label={`Schematic diagram of ${info.label}`}
            >
              {stage === "normal" && (
                <g>
                  <ellipse cx="180" cy="125" rx="95" ry="72" fill="#e8f3f4" stroke="#0f6b6e" strokeWidth="3" />
                  <circle cx="180" cy="125" r="34" fill="#c7d6ec" stroke="#1e4273" strokeWidth="2.5" />
                  <circle cx="174" cy="120" r="8" fill="#1e4273" opacity="0.6" />
                  <ellipse cx="122" cy="112" rx="14" ry="8" fill="#e8b8c5" stroke="#8c2d4b" strokeWidth="1.5" />
                  <ellipse cx="235" cy="145" rx="15" ry="8" fill="#e8b8c5" stroke="#8c2d4b" strokeWidth="1.5" />
                  <text x="180" y="226" textAnchor="middle" fontSize="12" fill="#415166" fontWeight="600">
                    Normal Homeostatic Cell
                  </text>
                </g>
              )}

              {stage === "reversible" && (
                <g>
                  {/* Swollen cell + surface blebs */}
                  <ellipse cx="180" cy="125" rx="112" ry="80" fill="#fef4dd" stroke="#a16207" strokeWidth="3" />
                  <circle cx="84" cy="96" r="14" fill="#fef4dd" stroke="#a16207" strokeWidth="2.5" />
                  <circle cx="278" cy="145" r="12" fill="#fef4dd" stroke="#a16207" strokeWidth="2.5" />
                  {/* Clumped chromatin nucleus */}
                  <circle cx="180" cy="125" r="38" fill="#d1d9e8" stroke="#1e4273" strokeWidth="2.5" />
                  <circle cx="164" cy="116" r="6" fill="#1e4273" />
                  <circle cx="195" cy="134" r="7" fill="#1e4273" />
                  {/* Swollen mitochondria */}
                  <ellipse cx="118" cy="125" rx="22" ry="13" fill="#f3c7d2" stroke="#8c2d4b" strokeWidth="1.8" />
                  <ellipse cx="242" cy="108" rx="21" ry="12" fill="#f3c7d2" stroke="#8c2d4b" strokeWidth="1.8" />
                  <circle cx="222" cy="166" r="7" fill="#f5d061" opacity="0.85" />
                  <text x="180" y="228" textAnchor="middle" fontSize="12" fill="#a16207" fontWeight="600">
                    Hydropic Swelling + Blebbing (Membrane Intact)
                  </text>
                </g>
              )}

              {stage === "necrosis" && (
                <g>
                  {/* Ruptured swollen cell */}
                  <path
                    d="M78,125 C78,68 125,45 180,45 C235,45 280,68 286,105 M278,145 C265,190 225,204 180,204 C122,204 78,178 78,125"
                    fill="#faeef2"
                    stroke="#8c2d4b"
                    strokeWidth="3.5"
                    strokeDasharray="10 5"
                  />
                  {/* Leaking debris */}
                  <circle cx="305" cy="115" r="5" fill="#8c2d4b" opacity="0.6" />
                  <circle cx="322" cy="132" r="4" fill="#8c2d4b" opacity="0.5" />
                  <circle cx="298" cy="138" r="6" fill="#d9778f" opacity="0.6" />
                  {/* Fragmented nucleus (karyorrhexis) */}
                  <circle cx="168" cy="120" r="10" fill="#1e4273" opacity="0.7" />
                  <circle cx="194" cy="132" r="8" fill="#1e4273" opacity="0.5" />
                  <circle cx="182" cy="108" r="6" fill="#1e4273" opacity="0.6" />
                  <text x="180" y="228" textAnchor="middle" fontSize="12" fill="#8c2d4b" fontWeight="600">
                    Membrane Rupture + Content Leakage → Inflammation
                  </text>
                </g>
              )}

              {stage === "apoptosis" && (
                <g>
                  {/* Shrunken intact apoptotic bodies */}
                  <circle cx="150" cy="122" r="42" fill="#e0f3f2" stroke="#0f6b6e" strokeWidth="3" />
                  <circle cx="145" cy="118" r="12" fill="#1e4273" />
                  <circle cx="162" cy="136" r="8" fill="#1e4273" />
                  <circle cx="218" cy="100" r="22" fill="#e0f3f2" stroke="#0f6b6e" strokeWidth="2.5" />
                  <circle cx="218" cy="100" r="8" fill="#1e4273" />
                  <circle cx="222" cy="152" r="18" fill="#e0f3f2" stroke="#0f6b6e" strokeWidth="2.5" />
                  <circle cx="222" cy="152" r="6" fill="#1e4273" />
                  <text x="180" y="226" textAnchor="middle" fontSize="12" fill="#0f6b6e" fontWeight="600">
                    Intact Apoptotic Bodies · Silent Phagocytosis
                  </text>
                </g>
              )}
            </svg>
          </CardContent>
        </Card>

        {/* Description Card */}
        <Card className="lg:col-span-6">
          <CardHeader>
            <CardTitle>{info.label}</CardTitle>
            <CardDescription>{info.description}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
              Key Morphological Hallmarks
            </p>
            {info.hallmarks.map((h) => (
              <div
                key={h}
                className="flex items-center gap-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-2 text-xs font-medium text-[var(--color-ink)]"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--color-teal-600)]" />
                {h}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Necrosis vs Apoptosis Table */}
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-base">High-Yield Comparison: Necrosis vs Apoptosis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-lg border border-[var(--color-border)]">
            <table className="w-full min-w-[520px] text-left text-xs">
              <thead className="bg-[var(--color-canvas)] font-semibold text-[var(--color-navy-900)] dark:text-white">
                <tr>
                  <th className="px-3 py-2.5">Feature</th>
                  <th className="px-3 py-2.5 text-[var(--color-path)]">Necrosis</th>
                  <th className="px-3 py-2.5 text-[var(--color-micro)]">Apoptosis</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-[var(--color-canvas)]/60">
                    <td className="px-3 py-2 font-semibold text-[var(--color-ink)]">{row.feature}</td>
                    <td className="px-3 py-2 text-[var(--color-ink-secondary)]">{row.necrosis}</td>
                    <td className="px-3 py-2 text-[var(--color-ink-secondary)]">{row.apoptosis}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
