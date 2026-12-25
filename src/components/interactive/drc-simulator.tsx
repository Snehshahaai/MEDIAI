"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import { generateDrcCurve, type DrcMode } from "@/lib/pharma-math";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const MODES: { id: DrcMode; label: string; summary: string }[] = [
  {
    id: "competitive",
    label: "Reversible Competitive",
    summary: "Parallel RIGHTWARD shift: EC50 increases (↓ potency), Emax UNCHANGED (surmountable by high agonist dose). Example: Naloxone vs Morphine.",
  },
  {
    id: "noncompetitive",
    label: "Non-Competitive / Irreversible",
    summary: "DOWNWARD shift: Emax DECREASES (insurmountable ceiling collapse). Example: Phenoxybenzamine vs Catecholamines.",
  },
  {
    id: "partial",
    label: "Partial Agonist",
    summary: "Lower intrinsic efficacy (Emax < 100%) even at full receptor saturation. Example: Buprenorphine vs Morphine.",
  },
  {
    id: "baseline",
    label: "Full Agonist Only",
    summary: "Sigmoid log-dose response curve reaching 100% maximal intrinsic efficacy (Emax).",
  },
];

export function DrcSimulator() {
  const [mode, setMode] = React.useState<DrcMode>("competitive");
  const [baseEc50, setBaseEc50] = React.useState(10);
  const [antagonistFactor, setAntagonistFactor] = React.useState(6);

  const data = React.useMemo(
    () =>
      generateDrcCurve({
        baseEmax: 100,
        baseEc50,
        mode,
        antagonistFactor,
      }),
    [baseEc50, mode, antagonistFactor]
  );

  const activeInfo = MODES.find((m) => m.id === mode)!;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
              mode === m.id
                ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
            )}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Curve Controls</CardTitle>
            <CardDescription>{activeInfo.summary}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-[var(--color-ink-secondary)]">Baseline Agonist EC50</span>
                <span className="font-mono font-bold">{baseEc50} units</span>
              </div>
              <input
                type="range"
                min={2}
                max={40}
                step={2}
                value={baseEc50}
                onChange={(e) => setBaseEc50(Number(e.target.value))}
                className="w-full accent-[var(--color-pharm)] cursor-pointer"
              />
            </div>

            {(mode === "competitive" || mode === "noncompetitive") && (
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[var(--color-ink-secondary)]">Antagonist Dose Factor</span>
                  <span className="font-mono font-bold">{antagonistFactor}×</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={16}
                  step={1}
                  value={antagonistFactor}
                  onChange={(e) => setAntagonistFactor(Number(e.target.value))}
                  className="w-full accent-[var(--color-path)] cursor-pointer"
                />
              </div>
            )}

            <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] p-3 text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[var(--color-ink-muted)]">Modified EC50</span>
                <span className="font-mono font-semibold">
                  {mode === "competitive" ? `${baseEc50 * antagonistFactor} units (↑)` : `${baseEc50} units`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-ink-muted)]">Modified Emax</span>
                <span className="font-mono font-semibold">
                  {mode === "noncompetitive"
                    ? `${Math.round(100 / (1 + (antagonistFactor - 1) * 0.35))}% (↓)`
                    : mode === "partial"
                    ? "55% (↓)"
                    : "100% (Same)"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--color-ink-muted)]">Surmountable?</span>
                <span className="font-semibold text-[var(--color-teal-700)]">
                  {mode === "competitive" ? "Yes" : mode === "baseline" ? "N/A" : "No"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-8">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base">Log Dose–Response Curve (LDRC)</CardTitle>
              <Badge variant="teal">{activeInfo.label}</Badge>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 10, right: 16, left: -12, bottom: 4 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.18)" />
                  <XAxis
                    dataKey="logDose"
                    tick={{ fontSize: 11, fill: "#66758a" }}
                    label={{ value: "Log₁₀ Dose (relative units)", position: "insideBottom", offset: -2, fontSize: 11, fill: "#66758a" }}
                  />
                  <YAxis
                    domain={[0, 105]}
                    tick={{ fontSize: 11, fill: "#66758a" }}
                    label={{ value: "% Response", angle: -90, position: "insideLeft", offset: 18, fontSize: 11, fill: "#66758a" }}
                  />
                  <Tooltip
                    contentStyle={{ borderRadius: 10, border: "1px solid #dde4ec", fontSize: 12 }}
                    formatter={(val: unknown, name: unknown) => [`${val}%`, String(name)]}
                  />
                  <Legend wrapperStyle={{ fontSize: 12 }} />
                  <Line
                    type="monotone"
                    dataKey="baselineEffect"
                    name="Full Agonist (Baseline)"
                    stroke="#0f6b6e"
                    strokeWidth={2.5}
                    dot={false}
                  />
                  {mode !== "baseline" && (
                    <Line
                      type="monotone"
                      dataKey="modifiedEffect"
                      name={activeInfo.label}
                      stroke="#8c2d4b"
                      strokeWidth={2.5}
                      strokeDasharray="6 4"
                      dot={false}
                    />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
