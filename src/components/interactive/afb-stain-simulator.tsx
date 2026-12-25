"use client";

import * as React from "react";
import { RotateCcw, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type AfbStep = "carbol" | "acid" | "methylene";

export function AfbStainSimulator() {
  const [applied, setApplied] = React.useState<AfbStep[]>([]);

  const hasCarbol = applied.includes("carbol");
  const hasAcid = applied.includes("acid");
  const hasBlue = applied.includes("methylene");

  let afbColor = "#cbd5e1";
  let bgBacilliColor = "#cbd5e1";

  if (hasCarbol) {
    afbColor = "#be123c"; // bright pink-red
    bgBacilliColor = "#be123c";
  }
  if (hasAcid) {
    afbColor = "#be123c"; // mycolic acid resists 20% H2SO4!
    bgBacilliColor = "#e2e8f0"; // non-AFB decolourised
  }
  if (hasBlue) {
    afbColor = hasCarbol ? "#be123c" : "#1d4ed8";
    bgBacilliColor = "#1d4ed8"; // blue background
  }

  function apply(step: AfbStep) {
    setApplied((prev) => (prev.includes(step) ? prev : [...prev, step]));
  }

  const complete =
    applied[0] === "carbol" && applied[1] === "acid" && applied[2] === "methylene";

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      <Card className="lg:col-span-5">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Ziehl-Neelsen (ZN) Bench</CardTitle>
            <Button variant="ghost" size="sm" onClick={() => setApplied([])}>
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </Button>
          </div>
          <CardDescription>
            Demonstrates acid-fastness of <em>Mycobacterium tuberculosis</em> mycolic-acid cell wall.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-2.5">
          {[
            { id: "carbol" as const, n: 1, name: "1% Carbol Fuchsin + Heat (5 min)", note: "Heat drives dye through waxy mycolic acid coat." },
            { id: "acid" as const, n: 2, name: "20% H₂SO₄ Decolouriser (2 min)", note: "M. tuberculosis resists acid; pus/non-AFB decolourise." },
            { id: "methylene" as const, n: 3, name: "Methylene Blue Counterstain (1 min)", note: "Creates contrasting blue background for AFB screening." },
          ].map((s) => {
            const done = applied.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => apply(s.id)}
                className={cn(
                  "w-full rounded-lg border px-3 py-2.5 text-left cursor-pointer transition-all",
                  done
                    ? "border-[var(--color-micro-border)] bg-[var(--color-micro-soft)]"
                    : "border-[var(--color-border)] bg-[var(--color-canvas)] hover:border-[var(--color-teal-600)]"
                )}
              >
                <p className="text-xs font-bold text-[var(--color-ink)]">
                  {s.n}. {s.name}
                </p>
                <p className="mt-0.5 text-[11px] text-[var(--color-ink-secondary)]">{s.note}</p>
              </button>
            );
          })}
          <p className="pt-1 text-[11px] text-[var(--color-ink-muted)]">
            Exam note: Use <strong>5% H₂SO₄</strong> for <em>M. leprae</em> (less acid-fast than <em>M. tb</em>!).
          </p>
        </CardContent>
      </Card>

      <Card className="lg:col-span-7">
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base">Sputum Smear (Oil Immersion)</CardTitle>
            <Badge variant={complete ? "success" : "secondary"}>
              {complete ? "AFB Positive View" : `${applied.length}/3 steps`}
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas)] p-4">
            <svg viewBox="0 0 260 220" className="w-full max-w-[260px]" role="img" aria-label="Simulated Ziehl-Neelsen acid-fast stain field">
              <circle cx="130" cy="110" r="98" fill="#f8fafc" stroke="#334155" strokeWidth="6" />
              {/* Background epithelial / non-AFB cells */}
              <g fill={bgBacilliColor} opacity="0.65">
                <circle cx="78" cy="118" r="14" />
                <circle cx="176" cy="84" r="12" />
                <rect x="92" y="150" width="22" height="7" rx="3.5" transform="rotate(15 103 153)" />
              </g>
              {/* Slender beaded acid-fast rods */}
              <g fill={afbColor} stroke={afbColor === "#e2e8f0" ? "#94a3b8" : "none"} strokeWidth="1">
                <rect x="108" y="80" width="32" height="5" rx="2.5" transform="rotate(-22 124 82)" />
                <rect x="132" y="114" width="34" height="5" rx="2.5" transform="rotate(35 149 116)" />
                <rect x="118" y="128" width="28" height="5" rx="2.5" transform="rotate(-50 132 130)" />
              </g>
            </svg>
          </div>
          {complete && (
            <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-[var(--color-success-soft)] p-3 text-xs text-[var(--color-success)]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <p>
                <strong>Classic ZN Smear Result:</strong> Slender, curved, beaded <strong>pink/red acid-fast bacilli</strong> against a clear <strong>blue background</strong>.
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
