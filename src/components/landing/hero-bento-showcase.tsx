"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

type SpecimenKey = "cell" | "rbc" | "gpcr";

interface SpecimenMeta {
  key: SpecimenKey;
  tabLabel: string;
  title: string;
  subtitle: string;
  href: string;
  callouts: [string, string];
}

const SPECIMENS: Record<SpecimenKey, SpecimenMeta> = {
  rbc: {
    key: "rbc",
    tabLabel: "RBC",
    title: "Interactive RBC & Anaemia Morphology",
    subtitle:
      "Orbit, inspect, and compare normocytic, microcytic, megaloblastic & sickle cells.",
    href: "/interactive?tool=rbc3d",
    callouts: ["Central Pallor · ~1/3", "Biconcave Disc · 7.5 µm"],
  },
  cell: {
    key: "cell",
    tabLabel: "Cell",
    title: "3D Bacterial Cell Envelope",
    subtitle:
      "Toggle capsule, peptidoglycan wall, outer LPS membrane, nucleoid & flagella.",
    href: "/interactive?tool=cell3d",
    callouts: ["Peptidoglycan · Thick/Thin", "Capsule · Antiphagocytic"],
  },
  gpcr: {
    key: "gpcr",
    tabLabel: "GPCR",
    title: "GPCR Drug-Binding & Signalling",
    subtitle:
      "Step through basal, agonist-bound, Gs/Gi activation & antagonist blockade states.",
    href: "/interactive?tool=gpcr3d",
    callouts: ["7-TM Helix · Receptor", "Gα Subunit · GDP → GTP"],
  },
};

export interface HeroBentoShowcaseProps {
  publishedImps: number;
  crossLinks: number;
  bySubject: {
    pathology: number;
    pharmacology: number;
    microbiology: number;
  };
}

export function HeroBentoShowcase({
  publishedImps,
  crossLinks,
  bySubject,
}: HeroBentoShowcaseProps) {
  const [active, setActive] = React.useState<SpecimenKey>("rbc");
  const specimen = SPECIMENS[active];

  const maxSubject = Math.max(
    1,
    bySubject.pharmacology,
    bySubject.microbiology,
    bySubject.pathology
  );

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      {/* Main Wide 3D Specimen Viewer Tile */}
      <article className="relative sm:col-span-2 flex min-h-[330px] flex-col justify-between overflow-hidden rounded-[22px] border border-[var(--color-gold-200)] bg-gradient-to-br from-[#141e32]/90 via-[#0a1120]/95 to-[#060a14] p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_24px_60px_-24px_rgba(0,0,0,0.75)]">
        {/* Top Metadata Bar */}
        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.09em] text-[#2dd4bf]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#2dd4bf] shadow-[0_0_10px_#2dd4bf]" />
            Live 3D Interactive Studio
          </span>
          <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[10.5px] font-medium text-slate-300">
            Educational Illustration
          </span>
        </div>

        {/* Optical Stylized Specimen Stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          {/* Ambient orbital tracks */}
          <div className="absolute left-1/2 top-[48%] h-[140px] w-[320px] -translate-x-1/2 -translate-y-1/2 -rotate-12 rounded-full border border-teal-400/35 shadow-[0_0_28px_-8px_rgba(45,212,191,0.35)]" />
          <div className="absolute left-1/2 top-[48%] h-[168px] w-[370px] -translate-x-1/2 -translate-y-1/2 rotate-[15deg] rounded-full border border-sky-400/22" />

          {active === "rbc" && (
            <div className="relative h-full w-full">
              <div
                className="absolute left-1/2 top-[48%] h-[148px] w-[228px] -translate-x-1/2 -translate-y-1/2 -rotate-[13deg] rounded-full transition-all duration-300"
                style={{
                  background:
                    "radial-gradient(ellipse 38% 32% at 50% 48%, rgba(5,8,15,0.8) 0%, rgba(127,29,29,0.56) 60%, transparent 100%), radial-gradient(circle at 30% 24%, rgba(254,202,202,0.78), rgba(225,29,72,0.62) 38%, rgba(136,19,55,0.88) 75%, rgba(69,10,10,0.96) 100%)",
                  boxShadow:
                    "inset -16px -18px 34px rgba(0,0,0,0.45), inset 12px 10px 24px rgba(255,228,230,0.28), 0 0 64px -10px rgba(225,29,72,0.48)",
                }}
              />
            </div>
          )}

          {active === "cell" && (
            <div className="relative h-full w-full">
              <div
                className="absolute left-1/2 top-[48%] h-[112px] w-[238px] -translate-x-1/2 -translate-y-1/2 -rotate-[10deg] rounded-full transition-all duration-300 border border-teal-300/40"
                style={{
                  background:
                    "radial-gradient(ellipse 46% 36% at 50% 48%, rgba(45,212,191,0.38) 0%, rgba(15,118,110,0.55) 54%, rgba(4,47,46,0.92) 100%)",
                  boxShadow:
                    "inset -12px -12px 26px rgba(0,0,0,0.5), inset 10px 10px 20px rgba(153,246,228,0.25), 0 0 58px -10px rgba(45,212,191,0.45)",
                }}
              >
                <div className="absolute left-1/2 top-1/2 h-8 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal-200/35 blur-[2px]" />
              </div>
              {/* Flagella wave */}
              <div className="absolute left-[calc(50%+105px)] top-[44%] h-[2px] w-20 rotate-[14deg] rounded-full bg-gradient-to-r from-teal-300/80 to-transparent" />
            </div>
          )}

          {active === "gpcr" && (
            <div className="relative flex h-full w-full items-center justify-center gap-2 pb-4">
              {[44, 68, 86, 94, 84, 70, 48].map((h, i) => (
                <div
                  key={i}
                  className="w-5 rounded-full border border-sky-300/35"
                  style={{
                    height: `${h}px`,
                    background:
                      i === 3
                        ? "linear-gradient(180deg, #5eead4 0%, #0d9488 55%, #0f172a 100%)"
                        : "linear-gradient(180deg, rgba(96,165,250,0.8) 0%, rgba(37,99,235,0.55) 60%, rgba(15,23,42,0.9) 100%)",
                    boxShadow:
                      i === 3
                        ? "0 0 24px rgba(45,212,191,0.55)"
                        : "0 0 18px rgba(56,189,248,0.22)",
                  }}
                />
              ))}
            </div>
          )}

          {/* Orbiting accent spheres */}
          <span
            className="absolute left-[28%] top-[33%] h-3 w-3 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, #ecfeff, #2dd4bf 55%, #0f766e)",
              boxShadow: "0 0 18px rgba(45,212,191,0.8)",
            }}
          />
          <span
            className="absolute right-[24%] top-[55%] h-2.5 w-2.5 rounded-full"
            style={{
              background:
                "radial-gradient(circle at 35% 35%, #e0f2fe, #38bdf8 60%, #0369a1)",
              boxShadow: "0 0 14px rgba(56,189,248,0.8)",
            }}
          />

          {/* Labeled Callout Badges (desktop) */}
          <span className="hidden sm:inline-flex absolute left-[8%] top-[28%] rounded-md border border-white/12 bg-[#05080f]/80 px-2 py-1 font-mono text-[10px] text-slate-100 backdrop-blur-sm">
            {specimen.callouts[0]}
          </span>
          <span className="hidden sm:inline-flex absolute right-[7%] top-[35%] rounded-md border border-white/12 bg-[#05080f]/80 px-2 py-1 font-mono text-[10px] text-slate-100 backdrop-blur-sm">
            {specimen.callouts[1]}
          </span>
        </div>

        {/* Bottom Caption + Switcher */}
        <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0">
            <Link
              href={specimen.href}
              className="group inline-flex items-center gap-1.5 font-display text-lg font-bold tracking-[-0.02em] text-white hover:text-[#2dd4bf] transition-colors"
            >
              {specimen.title}
              <ArrowUpRight className="h-4 w-4 shrink-0 text-[#2dd4bf] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <p className="mt-1 max-w-sm text-xs leading-relaxed text-slate-300">
              {specimen.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Preview 3D specimen"
            className="flex w-fit shrink-0 items-center gap-1 rounded-[10px] border border-white/12 bg-[#05080f]/80 p-1 backdrop-blur-md"
          >
            {(["cell", "rbc", "gpcr"] as const).map((key) => {
              const isSelected = active === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(key)}
                  className={cn(
                    "rounded-[7px] px-2.5 py-1 text-[11px] font-semibold transition-colors cursor-pointer",
                    isSelected
                      ? "bg-teal-400/18 text-[#2dd4bf]"
                      : "text-slate-400 hover:text-slate-100"
                  )}
                >
                  {SPECIMENS[key].tabLabel}
                </button>
              );
            })}
          </div>
        </div>
      </article>

      {/* Lower-Left Tile: Cross-Subject Knowledge Graph */}
      <article className="flex min-h-[205px] flex-col justify-between rounded-[22px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-sky-600 dark:text-sky-400">
              Knowledge Graph
            </span>
            <span className="font-mono text-[10px] text-[var(--color-ink-muted)] tabular-nums">
              {crossLinks} links
            </span>
          </div>
          <h3 className="mt-2.5 font-display text-[15.5px] font-bold tracking-[-0.02em] text-[var(--color-ink)]">
            Tuberculosis Node
          </h3>
        </div>

        <div className="mt-4 space-y-1.5">
          {[
            {
              label: "Pathology",
              tag: "Caseous",
              color: "#fb7185",
              href: "/pathology",
            },
            {
              label: "Microbiology",
              tag: "ZN Stain",
              color: "#2dd4bf",
              href: "/microbiology",
            },
            {
              label: "Pharmacology",
              tag: "ATT Regimen",
              color: "#60a5fa",
              href: "/pharmacology",
            },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center justify-between rounded-[9px] border border-[var(--color-border)] bg-[var(--color-canvas-alt)]/60 px-2.5 py-1.5 text-[11.5px] transition-colors hover:border-[var(--color-border-strong)]"
            >
              <span className="inline-flex items-center gap-2 font-semibold text-[var(--color-ink)]">
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.label}
              </span>
              <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">
                {item.tag}
              </span>
            </Link>
          ))}
        </div>
      </article>

      {/* Lower-Right Tile: Live IMP Distribution */}
      <article className="flex min-h-[205px] flex-col justify-between rounded-[22px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
        <div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.09em] text-[var(--color-ink-secondary)]">
              IMP Distribution
            </span>
            <span className="font-mono text-[10px] text-[var(--color-ink-muted)]">
              4★–7★
            </span>
          </div>
          <h3 className="mt-2.5 font-display text-[15.5px] font-bold tracking-[-0.02em] text-[var(--color-ink)] tabular-nums">
            {publishedImps} Core Topics
          </h3>
        </div>

        <div className="mt-4 space-y-2.5">
          {[
            {
              label: "Pharmacology",
              count: bySubject.pharmacology,
              color: "#60a5fa",
            },
            {
              label: "Microbiology",
              count: bySubject.microbiology,
              color: "#2dd4bf",
            },
            {
              label: "Pathology",
              count: bySubject.pathology,
              color: "#fb7185",
            },
          ].map((row) => (
            <div key={row.label} className="space-y-1">
              <div className="flex items-center justify-between text-[11.5px] tabular-nums">
                <span className="text-[var(--color-ink-secondary)] font-medium">
                  {row.label}
                </span>
                <span className="font-mono text-[10.5px] text-[var(--color-ink-muted)]">
                  {row.count}
                </span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--color-border)]">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.max(12, Math.round((row.count / maxSubject) * 100))}%`,
                    backgroundColor: row.color,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </article>
    </div>
  );
}
