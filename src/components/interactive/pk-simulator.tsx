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
  ReferenceLine,
  Legend,
} from "recharts";
import { RotateCcw, AlertTriangle } from "lucide-react";
import { computePkMetrics, generatePkCurve, type PkParams } from "@/lib/pharma-math";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const DEFAULT_PARAMS: PkParams = {
  vdL: 40,
  clLPerHr: 4,
  bioavailability: 0.8,
  targetCssMgL: 10,
  tauHr: 8,
};

export function PkSimulator() {
  const [params, setParams] = React.useState<PkParams>(DEFAULT_PARAMS);

  const metrics = React.useMemo(() => computePkMetrics(params), [params]);
  const curve = React.useMemo(() => generatePkCurve(params, 48), [params]);

  function update<K extends keyof PkParams>(key: K, value: number) {
    setParams((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-[var(--color-warning-soft)] p-3.5 text-xs text-[var(--color-warning)]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>Educational PK Simulation Only:</strong> Illustrates idealised one-compartment first-order kinetics. Never use these outputs to calculate real patient drug doses.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Controls */}
        <Card className="lg:col-span-4">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Parameters</CardTitle>
              <Button variant="ghost" size="sm" onClick={() => setParams(DEFAULT_PARAMS)}>
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </Button>
            </div>
            <CardDescription>Adjust sliders to see steady-state &amp; dosing effects live.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <SliderField
              label="Volume of Distribution (Vd)"
              value={params.vdL}
              unit="L"
              min={10}
              max={150}
              step={5}
              onChange={(v) => update("vdL", v)}
            />
            <SliderField
              label="Clearance (CL)"
              value={params.clLPerHr}
              unit="L/hr"
              min={1}
              max={20}
              step={0.5}
              onChange={(v) => update("clLPerHr", v)}
            />
            <SliderField
              label="Bioavailability (F)"
              value={Math.round(params.bioavailability * 100)}
              unit="%"
              min={10}
              max={100}
              step={5}
              onChange={(v) => update("bioavailability", v / 100)}
            />
            <SliderField
              label="Target Steady-State Css"
              value={params.targetCssMgL}
              unit="mg/L"
              min={2}
              max={30}
              step={1}
              onChange={(v) => update("targetCssMgL", v)}
            />
            <SliderField
              label="Dosing Interval (τ)"
              value={params.tauHr}
              unit="hr"
              min={4}
              max={24}
              step={2}
              onChange={(v) => update("tauHr", v)}
            />
          </CardContent>
        </Card>

        {/* Chart & Formulas */}
        <div className="lg:col-span-8 space-y-4">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Readout label="Half-life (t½)" value={`${metrics.halfLifeHr.toFixed(1)} hr`} formula="0.693 × Vd / CL" />
            <Readout label="Time to Steady State" value={`~${metrics.timeToSteadyStateHr.toFixed(0)} hr`} formula="4.5 × t½" />
            <Readout label="Loading Dose (LD)" value={`${Math.round(metrics.loadingDoseMg)} mg`} formula="Vd × Css / F" highlight />
            <Readout label="Maintenance Dose (MD)" value={`${Math.round(metrics.maintenanceDoseMg)} mg`} formula="CL × Css × τ / F" />
          </div>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CardTitle className="text-base">Plasma Concentration vs Time (48 hr)</CardTitle>
                <Badge variant="pharmacology">1-Compartment First-Order</Badge>
              </div>
              <CardDescription>
                Compare slow accumulation to steady state (no loading dose) against immediate therapeutic level using a loading dose.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={curve} margin={{ top: 10, right: 16, left: -12, bottom: 4 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(100,116,139,0.18)" />
                    <XAxis
                      dataKey="hour"
                      tick={{ fontSize: 11, fill: "#66758a" }}
                      label={{ value: "Time (hours)", position: "insideBottom", offset: -2, fontSize: 11, fill: "#66758a" }}
                    />
                    <YAxis
                      tick={{ fontSize: 11, fill: "#66758a" }}
                      label={{ value: "mg/L", angle: -90, position: "insideLeft", offset: 18, fontSize: 11, fill: "#66758a" }}
                    />
                    <Tooltip
                      contentStyle={{ borderRadius: 10, border: "1px solid #dde4ec", fontSize: 12 }}
                      formatter={(val: unknown, name: unknown) => [`${val} mg/L`, String(name)]}
                    />
                    <Legend wrapperStyle={{ fontSize: 12 }} />
                    <ReferenceLine
                      y={params.targetCssMgL}
                      stroke="#187a4e"
                      strokeDasharray="6 4"
                      label={{ value: `Target Css (${params.targetCssMgL})`, fill: "#187a4e", fontSize: 11, position: "insideTopRight" }}
                    />
                    <Line
                      type="monotone"
                      dataKey="withoutLoading"
                      name="Maintenance Only"
                      stroke="#64748b"
                      strokeWidth={2}
                      dot={false}
                    />
                    <Line
                      type="monotone"
                      dataKey="withLoading"
                      name="Loading + Maintenance"
                      stroke="#1d5c8a"
                      strokeWidth={2.5}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
                <strong>Elimination constant (kₑ):</strong> {metrics.kePerHr.toFixed(3)} hr⁻¹ · Notice that <strong>LD depends on Vd</strong> (volume to fill), whereas <strong>MD depends on CL</strong> (rate of loss to replace).
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function SliderField({
  label,
  value,
  unit,
  min,
  max,
  step,
  onChange,
}: {
  label: string;
  value: number;
  unit: string;
  min: number;
  max: number;
  step: number;
  onChange: (val: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-[var(--color-ink-secondary)]">{label}</span>
        <span className="font-mono font-bold text-[var(--color-navy-900)] dark:text-white">
          {value} {unit}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[var(--color-pharm)] cursor-pointer"
      />
    </div>
  );
}

function Readout({
  label,
  value,
  formula,
  highlight = false,
}: {
  label: string;
  value: string;
  formula: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-xl border p-3 ${
        highlight
          ? "border-[var(--color-pharm-border)] bg-[var(--color-pharm-soft)]"
          : "border-[var(--color-border)] bg-[var(--color-surface)]"
      }`}
    >
      <p className="text-[11px] font-medium text-[var(--color-ink-muted)]">{label}</p>
      <p className="mt-1 font-display text-xl font-bold text-[var(--color-navy-900)] dark:text-white">
        {value}
      </p>
      <p className="mt-0.5 font-mono text-[10px] text-[var(--color-ink-muted)]">{formula}</p>
    </div>
  );
}
