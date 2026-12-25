"use client";

import * as React from "react";
import { CheckCircle2, XCircle, AlertTriangle, RotateCcw } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface AnaemiaCase {
  id: string;
  label: string;
  profile: string;
  cbc: { label: string; value: string; flag?: "LOW" | "HIGH" | "NORMAL" }[];
  smearClue: string;
  correctMorph: string;
  correctDx: string;
  explanation: string;
}

const CASES: AnaemiaCase[] = [
  {
    id: "ida",
    label: "Simulated Case A",
    profile: "Fictional 26-year-old female with fatigue, spoon nails (koilonychia), and heavy menstrual bleeding.",
    cbc: [
      { label: "Hb", value: "8.2 g/dL", flag: "LOW" },
      { label: "MCV", value: "66 fL", flag: "LOW" },
      { label: "MCH", value: "21 pg", flag: "LOW" },
      { label: "RDW", value: "19.2%", flag: "HIGH" },
      { label: "Serum Ferritin", value: "7 ng/mL", flag: "LOW" },
      { label: "TIBC", value: "485 µg/dL", flag: "HIGH" },
    ],
    smearClue: "Small pale RBCs with central pallor > 1/3 diameter and elongated pencil/cigar cells.",
    correctMorph: "Microcytic Hypochromic",
    correctDx: "Iron Deficiency Anaemia",
    explanation: "Low MCV + low Ferritin + HIGH TIBC + HIGH RDW with pencil cells is classic for Iron Deficiency Anaemia (depleted iron stores).",
  },
  {
    id: "megaloblastic",
    label: "Simulated Case B",
    profile: "Fictional 54-year-old strict vegan with pallor, smooth glossy tongue, and tingling in both feet.",
    cbc: [
      { label: "Hb", value: "7.6 g/dL", flag: "LOW" },
      { label: "MCV", value: "118 fL", flag: "HIGH" },
      { label: "Reticulocyte Count", value: "0.4%", flag: "LOW" },
      { label: "Serum LDH", value: "980 U/L", flag: "HIGH" },
      { label: "Methylmalonic Acid", value: "Elevated", flag: "HIGH" },
      { label: "Homocysteine", value: "Elevated", flag: "HIGH" },
    ],
    smearClue: "Large oval RBCs (macro-ovalocytes) and neutrophils showing 6–7 nuclear lobes.",
    correctMorph: "Macrocytic",
    correctDx: "Vitamin B12 Deficiency (Megaloblastic Anaemia)",
    explanation: "MCV > 100 fL, hypersegmented neutrophils, low reticulocytes, elevated LDH, and specifically elevated MMA + neuropathy confirm Vitamin B12 deficiency.",
  },
  {
    id: "thal",
    label: "Simulated Case C",
    profile: "Fictional 21-year-old asymptomatic student screened prior to marriage; mild pallor.",
    cbc: [
      { label: "Hb", value: "11.1 g/dL", flag: "LOW" },
      { label: "MCV", value: "62 fL", flag: "LOW" },
      { label: "RBC Count", value: "5.8 million/µL", flag: "HIGH" },
      { label: "RDW", value: "12.8%", flag: "NORMAL" },
      { label: "Serum Ferritin", value: "95 ng/mL", flag: "NORMAL" },
      { label: "HbA2 (Electrophoresis)", value: "5.4%", flag: "HIGH" },
    ],
    smearClue: "Uniformly small RBCs with occasional target cells and basophilic stippling (Mentzer index < 13).",
    correctMorph: "Microcytic Hypochromic",
    correctDx: "Beta-Thalassaemia Trait",
    explanation: "Disproportionately low MCV with HIGH RBC count (Mentzer MCV/RBC ≈ 10.7 < 13), normal RDW, normal ferritin, and elevated HbA2 (>3.5%) establish β-thalassaemia trait.",
  },
];

const MORPH_OPTIONS = ["Microcytic Hypochromic", "Normocytic Normochromic", "Macrocytic"];
const DX_OPTIONS = [
  "Iron Deficiency Anaemia",
  "Vitamin B12 Deficiency (Megaloblastic Anaemia)",
  "Beta-Thalassaemia Trait",
  "Acute Blood Loss",
];

export function AnaemiaLabSimulator() {
  const [idx, setIdx] = React.useState(0);
  const [morph, setMorph] = React.useState("");
  const [dx, setDx] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const current = CASES[idx];
  const morphOk = morph === current.correctMorph;
  const dxOk = dx === current.correctDx;

  function switchCase(newIdx: number) {
    setIdx(newIdx);
    setMorph("");
    setDx("");
    setSubmitted(false);
  }

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-[var(--color-warning-soft)] p-3.5 text-xs text-[var(--color-warning)]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>Fictional Educational Lab Simulation:</strong> Values are illustrative training scenarios — never real patient records.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {CASES.map((c, i) => (
          <button
            key={c.id}
            type="button"
            onClick={() => switchCase(i)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors",
              idx === i
                ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)]"
            )}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">{current.label} — CBC &amp; Iron/Vitamin Panel</CardTitle>
            <CardDescription>{current.profile}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-2.5">
              {current.cbc.map((item) => (
                <div
                  key={item.label}
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] p-2.5"
                >
                  <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
                    {item.label}
                  </p>
                  <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-[var(--color-ink)]">
                      {item.value}
                    </span>
                    {item.flag && item.flag !== "NORMAL" && (
                      <Badge variant={item.flag === "LOW" ? "pathology" : "warning"}>
                        {item.flag}
                      </Badge>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-lg border border-[var(--color-path-border)] bg-[var(--color-path-soft)] p-3 text-xs text-[var(--color-ink-secondary)]">
              <strong className="text-[var(--color-path)]">Peripheral Smear Clue:</strong>{" "}
              {current.smearClue}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Submit Your Interpretation</CardTitle>
            <CardDescription>Classify morphology first, then select the most likely diagnosis.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-[var(--color-ink)]">1. Morphological Classification</p>
              <div className="grid gap-1.5">
                {MORPH_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    onClick={() => setMorph(opt)}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-left text-xs font-medium cursor-pointer transition-colors",
                      morph === opt
                        ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                        : "border-[var(--color-border)] bg-[var(--color-canvas)] hover:border-[var(--color-teal-600)]"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-semibold text-[var(--color-ink)]">2. Most Likely Diagnosis</p>
              <div className="grid gap-1.5">
                {DX_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    disabled={submitted}
                    onClick={() => setDx(opt)}
                    className={cn(
                      "rounded-lg border px-3 py-2 text-left text-xs font-medium cursor-pointer transition-colors",
                      dx === opt
                        ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                        : "border-[var(--color-border)] bg-[var(--color-canvas)] hover:border-[var(--color-teal-600)]"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex gap-2 pt-1">
              {!submitted ? (
                <Button
                  variant="primary"
                  size="sm"
                  disabled={!morph || !dx}
                  onClick={() => setSubmitted(true)}
                >
                  Evaluate Report
                </Button>
              ) : (
                <Button variant="outline" size="sm" onClick={() => switchCase(idx)}>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Retry Case
                </Button>
              )}
            </div>

            {submitted && (
              <div
                className={cn(
                  "rounded-lg border p-3.5 text-xs space-y-2",
                  morphOk && dxOk
                    ? "border-emerald-200 bg-[var(--color-success-soft)] text-[var(--color-success)]"
                    : "border-red-200 bg-[var(--color-danger-soft)] text-[var(--color-danger)]"
                )}
              >
                <div className="flex items-center gap-2 font-bold">
                  {morphOk && dxOk ? (
                    <CheckCircle2 className="h-4 w-4" />
                  ) : (
                    <XCircle className="h-4 w-4" />
                  )}
                  <span>
                    {morphOk && dxOk
                      ? "Correct Interpretation!"
                      : `Review needed — Correct: ${current.correctMorph} · ${current.correctDx}`}
                  </span>
                </div>
                <p className="text-[var(--color-ink-secondary)] leading-relaxed">
                  {current.explanation}
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
