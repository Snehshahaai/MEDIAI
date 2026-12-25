"use client";

import * as React from "react";
import { RotateCcw, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type Specimen = "gram_pos" | "gram_neg" | "mixed";
type Reagent = "crystal_violet" | "iodine" | "alcohol" | "safranin";

const STEPS: { id: Reagent; order: number; name: string; role: string; duration: string }[] = [
  { id: "crystal_violet", order: 1, name: "Crystal Violet", role: "Primary stain (stains ALL bacteria violet)", duration: "1 min" },
  { id: "iodine", order: 2, name: "Gram's Iodine", role: "Mordant (forms CV–I complex trapped in thick peptidoglycan)", duration: "1 min" },
  { id: "alcohol", order: 3, name: "Acetone / Alcohol", role: "Decolouriser (critical step — strips outer lipid of Gram−)", duration: "10–15 sec" },
  { id: "safranin", order: 4, name: "Safranin", role: "Counterstain (colours decolourised Gram− pink/red)", duration: "30–60 sec" },
];

export function GramStainSimulator() {
  const [specimen, setSpecimen] = React.useState<Specimen>("mixed");
  const [applied, setApplied] = React.useState<Reagent[]>([]);
  const [overDecolourised, setOverDecolourised] = React.useState(false);

  const hasCV = applied.includes("crystal_violet");
  const hasIodine = applied.includes("iodine");
  const hasAlcohol = applied.includes("alcohol");
  const hasSafranin = applied.includes("safranin");

  const skippedIodineBeforeAlcohol =
    hasAlcohol && !hasIodine;

  // Compute simulated colour of Gram-positive & Gram-negative bacteria
  let gramPosColor = "#cbd5e1"; // unstained translucent
  let gramNegColor = "#cbd5e1";

  if (hasCV) {
    gramPosColor = "#5b21b6"; // purple
    gramNegColor = "#5b21b6";
  }
  if (hasAlcohol) {
    if (skippedIodineBeforeAlcohol || overDecolourised) {
      gramPosColor = "#e2e8f0"; // ERROR: washed out!
      gramNegColor = "#e2e8f0";
    } else {
      gramPosColor = "#4c1d95"; // retained purple CV-I complex
      gramNegColor = "#e2e8f0"; // colourless
    }
  }
  if (hasSafranin) {
    if (!hasCV) {
      gramPosColor = "#db2777";
      gramNegColor = "#db2777";
    } else if (skippedIodineBeforeAlcohol || overDecolourised) {
      gramPosColor = "#db2777"; // FALSE Gram-negative!
      gramNegColor = "#db2777";
    } else {
      gramPosColor = "#4c1d95"; // true Gram-positive purple
      gramNegColor = "#db2777"; // true Gram-negative pink/red
    }
  }

  function applyReagent(r: Reagent) {
    setApplied((prev) => (prev.includes(r) ? prev : [...prev, r]));
  }

  function reset() {
    setApplied([]);
    setOverDecolourised(false);
  }

  const perfectSequence =
    applied.length === 4 &&
    applied[0] === "crystal_violet" &&
    applied[1] === "iodine" &&
    applied[2] === "alcohol" &&
    applied[3] === "safranin" &&
    !overDecolourised;

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-[var(--color-warning-soft)] p-3.5 text-xs text-[var(--color-warning)]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>Virtual Conceptual Simulation:</strong> Demonstrates reagent physics and staining errors. Does not replace supervised microbiology laboratory competency.
        </p>
      </div>

      {/* Specimen Picker */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-[var(--color-ink-muted)] mr-1">Smear Specimen:</span>
        {(
          [
            { id: "mixed", label: "Mixed Clinical Smear" },
            { id: "gram_pos", label: "Gram+ Cocci (S. aureus)" },
            { id: "gram_neg", label: "Gram− Bacilli (E. coli)" },
          ] as const
        ).map((sp) => (
          <button
            key={sp.id}
            type="button"
            onClick={() => {
              setSpecimen(sp.id);
              reset();
            }}
            className={cn(
              "rounded-full border px-3 py-1 text-xs font-semibold cursor-pointer transition-colors",
              specimen === sp.id
                ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)]"
            )}
          >
            {sp.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Reagent Bench */}
        <Card className="lg:col-span-5">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Staining Reagent Bench</CardTitle>
              <Button variant="ghost" size="sm" onClick={reset}>
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Slide
              </Button>
            </div>
            <CardDescription>Click reagents in sequence to stain the heat-fixed smear.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2.5">
            {STEPS.map((step) => {
              const done = applied.includes(step.id);
              const idx = applied.indexOf(step.id);
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => applyReagent(step.id)}
                  className={cn(
                    "flex w-full items-start justify-between gap-2 rounded-lg border px-3 py-2.5 text-left transition-all cursor-pointer",
                    done
                      ? "border-[var(--color-micro-border)] bg-[var(--color-micro-soft)]"
                      : "border-[var(--color-border)] bg-[var(--color-canvas)] hover:border-[var(--color-teal-600)]"
                  )}
                >
                  <div>
                    <p className="text-xs font-bold text-[var(--color-ink)]">
                      {step.order}. {step.name}{" "}
                      <span className="font-normal text-[var(--color-ink-muted)]">({step.duration})</span>
                    </p>
                    <p className="mt-0.5 text-[11px] text-[var(--color-ink-secondary)]">{step.role}</p>
                  </div>
                  {done && (
                    <Badge variant="teal" className="shrink-0">
                      Step {idx + 1}
                    </Badge>
                  )}
                </button>
              );
            })}

            <label className="flex items-center gap-2 pt-2 text-xs text-[var(--color-ink-secondary)] cursor-pointer">
              <input
                type="checkbox"
                checked={overDecolourised}
                onChange={(e) => setOverDecolourised(e.target.checked)}
                className="accent-[var(--color-danger)]"
              />
              Simulate <strong>over-decolourisation</strong> (&gt;30 sec alcohol)
            </label>
          </CardContent>
        </Card>

        {/* Microscope Field */}
        <Card className="lg:col-span-7">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base">Oil Immersion Field (100×)</CardTitle>
              <Badge variant={perfectSequence ? "success" : "secondary"}>
                {applied.length === 0 ? "Unstained" : `${applied.length}/4 reagents applied`}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-4">
              <svg viewBox="0 0 260 220" className="w-full max-w-[260px]" role="img" aria-label="Simulated Gram stain microscope field">
                <circle cx="130" cy="110" r="98" fill="#f8fafc" stroke="#334155" strokeWidth="6" />
                {/* Gram-positive grape-like cocci clusters */}
                {(specimen === "gram_pos" || specimen === "mixed") && (
                  <g fill={gramPosColor} stroke={gramPosColor === "#e2e8f0" ? "#94a3b8" : "none"} strokeWidth="1">
                    <circle cx="78" cy="86" r="8" />
                    <circle cx="92" cy="82" r="8" />
                    <circle cx="84" cy="98" r="8" />
                    <circle cx="98" cy="95" r="8" />
                    <circle cx="72" cy="100" r="8" />
                    <circle cx="110" cy="148" r="8" />
                    <circle cx="124" cy="144" r="8" />
                    <circle cx="118" cy="158" r="8" />
                  </g>
                )}
                {/* Gram-negative rod-shaped bacilli */}
                {(specimen === "gram_neg" || specimen === "mixed") && (
                  <g fill={gramNegColor} stroke={gramNegColor === "#e2e8f0" ? "#94a3b8" : "none"} strokeWidth="1">
                    <rect x="148" y="68" width="28" height="9" rx="4.5" transform="rotate(20 162 72)" />
                    <rect x="164" y="102" width="28" height="9" rx="4.5" transform="rotate(-15 178 106)" />
                    <rect x="142" y="132" width="28" height="9" rx="4.5" transform="rotate(42 156 136)" />
                    <rect x="172" y="148" width="26" height="9" rx="4.5" transform="rotate(-35 185 152)" />
                  </g>
                )}
              </svg>
            </div>

            {perfectSequence && (
              <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-[var(--color-success-soft)] p-3 text-xs text-[var(--color-success)]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  <strong>Correct Gram Staining Sequence!</strong> Thick peptidoglycan retains the purple CV–I complex (Gram+ purple cocci); thin peptidoglycan + outer lipid loses it during brief decolourisation and takes pink Safranin (Gram− pink rods).
                </p>
              </div>
            )}

            {(skippedIodineBeforeAlcohol || overDecolourised) && (
              <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-[var(--color-danger-soft)] p-3 text-xs text-[var(--color-danger)]">
                <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <p>
                  <strong>Staining Error Detected!</strong>{" "}
                  {skippedIodineBeforeAlcohol
                    ? "You skipped Gram's Iodine (mordant) before decolourisation — without the CV–I complex, Gram-positive cocci wash out and appear FALSE Gram-negative!"
                    : "Over-decolourisation (>30 s alcohol) leached purple dye out of Gram-positive cells, producing a FALSE Gram-negative smear."}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
