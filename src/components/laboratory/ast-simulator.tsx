"use client";

import * as React from "react";
import { CheckCircle2, XCircle, AlertTriangle, RotateCcw } from "lucide-react";
import { classifyZoneDiameter, type AstInterpretation } from "@/lib/lab-evaluators";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface DiskRow {
  code: string;
  drug: string;
  measuredMm: number;
  susceptibleMinMm: number;
  resistantMaxMm: number;
  cx: number;
  cy: number;
}

const MRSA_PLATE: DiskRow[] = [
  { code: "FOX", drug: "Cefoxitin (MRSA screen)", measuredMm: 14, susceptibleMinMm: 22, resistantMaxMm: 21, cx: 78, cy: 76 },
  { code: "PEN", drug: "Penicillin G", measuredMm: 11, susceptibleMinMm: 29, resistantMaxMm: 28, cx: 162, cy: 78 },
  { code: "CIP", drug: "Ciprofloxacin", measuredMm: 18, susceptibleMinMm: 21, resistantMaxMm: 15, cx: 118, cy: 142 },
  { code: "CLI", drug: "Clindamycin", measuredMm: 24, susceptibleMinMm: 21, resistantMaxMm: 14, cx: 72, cy: 152 },
];

export function AstSimulator() {
  const [answers, setAnswers] = React.useState<Record<string, AstInterpretation>>({});
  const [checked, setChecked] = React.useState(false);

  const correctCount = MRSA_PLATE.filter((d) => {
    const expected = classifyZoneDiameter(d.measuredMm, d.susceptibleMinMm, d.resistantMaxMm);
    return answers[d.code] === expected;
  }).length;

  function reset() {
    setAnswers({});
    setChecked(false);
  }

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-[var(--color-warning-soft)] p-3.5 text-xs text-[var(--color-warning)]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>Educational AST Exercise:</strong> Simplified breakpoints illustrate Kirby-Bauer Mueller-Hinton agar interpretation for <em>Staphylococcus aureus</em>. Always verify against the current CLSI/EUCAST standard in real labs.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-5">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Mueller-Hinton Agar Plate</CardTitle>
            <CardDescription>Simulated lawn culture of wound-swab <em>S. aureus</em> isolate.</CardDescription>
          </CardHeader>
          <CardContent className="flex items-center justify-center py-4">
            <svg viewBox="0 0 240 240" className="w-full max-w-[240px]" role="img" aria-label="Simulated Kirby-Bauer disk diffusion agar plate">
              {/* Agar lawn */}
              <circle cx="120" cy="120" r="106" fill="#fef3c7" stroke="#94a3b8" strokeWidth="6" />
              {MRSA_PLATE.map((disk) => {
                const rZone = Math.max(10, disk.measuredMm * 1.35);
                return (
                  <g key={disk.code}>
                    {/* Clear zone of inhibition */}
                    <circle
                      cx={disk.cx}
                      cy={disk.cy}
                      r={rZone}
                      fill="#fffbeb"
                      stroke="#cbd5e1"
                      strokeWidth="1"
                      strokeDasharray="3 2"
                    />
                    {/* Antibiotic paper disk */}
                    <circle cx={disk.cx} cy={disk.cy} r="10" fill="#ffffff" stroke="#334155" strokeWidth="1.5" />
                    <text
                      x={disk.cx}
                      y={disk.cy + 3}
                      textAnchor="middle"
                      fontSize="7"
                      fontWeight="700"
                      fill="#0f172a"
                    >
                      {disk.code}
                    </text>
                  </g>
                );
              })}
            </svg>
          </CardContent>
        </Card>

        <Card className="lg:col-span-7">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Classify Zone Diameters (S / I / R)</CardTitle>
              {checked && (
                <Badge variant={correctCount === MRSA_PLATE.length ? "success" : "warning"}>
                  Score: {correctCount}/{MRSA_PLATE.length}
                </Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {MRSA_PLATE.map((d) => {
              const expected = classifyZoneDiameter(d.measuredMm, d.susceptibleMinMm, d.resistantMaxMm);
              const picked = answers[d.code];
              const isOk = picked === expected;
              return (
                <div
                  key={d.code}
                  className="flex flex-col gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] p-3 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="text-xs">
                    <p className="font-bold text-[var(--color-ink)]">
                      {d.drug} <span className="font-mono text-[var(--color-ink-muted)]">({d.code})</span>
                    </p>
                    <p className="text-[11px] text-[var(--color-ink-muted)]">
                      Measured: <strong>{d.measuredMm} mm</strong> · Breakpoints: R ≤{d.resistantMaxMm} · S ≥{d.susceptibleMinMm}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {(["S", "I", "R"] as const).map((choice) => (
                      <button
                        key={choice}
                        type="button"
                        disabled={checked}
                        onClick={() => setAnswers((prev) => ({ ...prev, [d.code]: choice }))}
                        className={cn(
                          "h-8 w-8 rounded-md border text-xs font-bold cursor-pointer transition-colors",
                          picked === choice
                            ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                            : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)]"
                        )}
                      >
                        {choice}
                      </button>
                    ))}
                    {checked &&
                      (isOk ? (
                        <CheckCircle2 className="h-4 w-4 text-[var(--color-success)] ml-1" />
                      ) : (
                        <XCircle className="h-4 w-4 text-[var(--color-danger)] ml-1" />
                      ))}
                  </div>
                </div>
              );
            })}

            <div className="flex flex-wrap gap-2 pt-1">
              {!checked ? (
                <Button
                  variant="primary"
                  size="sm"
                  disabled={Object.keys(answers).length < MRSA_PLATE.length}
                  onClick={() => setChecked(true)}
                >
                  Check AST Results
                </Button>
              ) : (
                <Button variant="outline" size="sm" onClick={reset}>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Exercise
                </Button>
              )}
            </div>

            {checked && (
              <div className="rounded-lg border border-[var(--color-micro-border)] bg-[var(--color-teal-50)] p-3 text-xs text-[var(--color-ink-secondary)] leading-relaxed">
                <strong className="text-[var(--color-navy-900)] dark:text-white">
                  Clinical Interpretation:
                </strong>{" "}
                <strong>Cefoxitin (FOX) Resistant (14 mm ≤ 21 mm)</strong> identifies this isolate as <strong>MRSA</strong> (*mecA* → altered PBP2a). Report <strong>all routine β-lactams resistant</strong> regardless of in-vitro zones!
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
