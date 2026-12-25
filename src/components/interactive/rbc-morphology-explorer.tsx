"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import {
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Play,
  Pause,
  Scissors,
  Ghost,
  Info,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { RBC_MORPHOLOGIES, type RbcMorphologyId } from "@/lib/rbc-morphologies";
import { cn } from "@/lib/utils";

const Rbc3DCanvas = dynamic(() => import("@/components/interactive/rbc-3d-canvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[360px] w-full items-center justify-center rounded-xl bg-[var(--color-canvas-alt)] text-xs text-[var(--color-ink-muted)] sm:h-[420px]">
      Initializing interactive 3D RBC viewer…
    </div>
  ),
});

class RbcErrorBoundary extends React.Component<
  { children: React.ReactNode; onError: (msg: string) => void },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; onError: (msg: string) => void }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  componentDidCatch() {
    this.props.onError("3D erythrocyte viewer encountered an error. Showing accessible reference guide.");
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function RbcMorphologyExplorer() {
  const [morphology, setMorphology] = React.useState<RbcMorphologyId>("normal");
  const [cutaway, setCutaway] = React.useState(true);
  const [showNormalGhost, setShowNormalGhost] = React.useState(true);
  const [sickleSeverity, setSickleSeverity] = React.useState(0.85);
  const [autoRotate, setAutoRotate] = React.useState(true);
  const [resetSignal, setResetSignal] = React.useState(0);
  const [zoomSignal, setZoomSignal] = React.useState({ seq: 0, factor: 1 });
  const [webglError, setWebglError] = React.useState<string | null>(null);

  const handleFallback = React.useCallback((reason: string) => {
    setWebglError(reason);
  }, []);

  const active =
    RBC_MORPHOLOGIES.find((m) => m.id === morphology) ?? RBC_MORPHOLOGIES[0];

  return (
    <div className="space-y-4">
      {/* Banner & Morphology Selector */}
      <div className="space-y-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="pathology">3D Educational Illustration</Badge>
            <span className="text-xs text-[var(--color-ink-muted)]">
              Schematic erythrocyte profiles comparing cross-sectional haemoglobin thickness &amp; size vs. the teal 7.2 µm reference ring.
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {RBC_MORPHOLOGIES.map((item) => {
            const isSelected = item.id === morphology;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setMorphology(item.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  isSelected
                    ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                    : "border-[var(--color-border-strong)] bg-[var(--color-canvas)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
                )}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
                {item.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* 3D Viewport */}
        <Card className="lg:col-span-7 overflow-hidden">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-2">
            <div>
              <CardTitle className="text-base">{active.smearTerm}</CardTitle>
              <CardDescription className="text-xs">
                Typical diameter: {active.diameterUm} · Drag to orbit · Toggle cutaway to inspect central pallor
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                type="button"
                variant={cutaway ? "primary" : "outline"}
                size="sm"
                aria-pressed={cutaway}
                onClick={() => setCutaway((c) => !c)}
              >
                <Scissors className="h-3.5 w-3.5" />
                Cutaway
              </Button>
              {morphology !== "normal" && (
                <Button
                  type="button"
                  variant={showNormalGhost ? "secondary" : "outline"}
                  size="sm"
                  aria-pressed={showNormalGhost}
                  onClick={() => setShowNormalGhost((g) => !g)}
                >
                  <Ghost className="h-3.5 w-3.5" />
                  Normal Ref
                </Button>
              )}
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-pressed={autoRotate}
                aria-label={autoRotate ? "Pause rotation" : "Resume rotation"}
                onClick={() => setAutoRotate((a) => !a)}
              >
                {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-label="Zoom in"
                onClick={() => setZoomSignal((z) => ({ seq: z.seq + 1, factor: 0.85 }))}
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-label="Zoom out"
                onClick={() => setZoomSignal((z) => ({ seq: z.seq + 1, factor: 1.18 }))}
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                aria-label="Reset camera view"
                onClick={() => setResetSignal((r) => r + 1)}
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <div className="relative border-y border-[var(--color-border)] bg-[radial-gradient(circle_at_50%_40%,rgba(220,38,38,0.1),rgba(15,23,42,0.04)_70%)] dark:bg-[radial-gradient(circle_at_50%_40%,rgba(225,29,72,0.16),rgba(15,23,42,0.62)_75%)]">
              {webglError ? (
                <div className="flex h-[360px] flex-col items-center justify-center p-6 text-center sm:h-[420px]">
                  <AlertTriangle className="h-8 w-8 text-[var(--color-warning)] mb-2" />
                  <p className="text-sm font-semibold text-[var(--color-ink)]">{webglError}</p>
                  <p className="mt-1 max-w-md text-xs text-[var(--color-ink-muted)]">
                    All morphology descriptions, typical RBC indices, and clinical pearls remain
                    available in the inspector panel.
                  </p>
                </div>
              ) : (
                <RbcErrorBoundary onError={handleFallback}>
                  <Rbc3DCanvas
                    morphology={morphology}
                    cutaway={cutaway}
                    showNormalGhost={showNormalGhost}
                    sickleSeverity={sickleSeverity}
                    autoRotate={autoRotate}
                    resetSignal={resetSignal}
                    zoomSignal={zoomSignal}
                    onWebglUnavailable={handleFallback}
                  />
                </RbcErrorBoundary>
              )}
            </div>

            {morphology === "sickle" ? (
              <div className="flex flex-col gap-2 p-3.5 sm:flex-row sm:items-center sm:justify-between">
                <label
                  htmlFor="hbs-deoxygenation"
                  className="text-xs font-semibold text-[var(--color-ink)]"
                >
                  Deoxygenation / HbS Polymerization: {Math.round(sickleSeverity * 100)}%
                </label>
                <input
                  id="hbs-deoxygenation"
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(sickleSeverity * 100)}
                  onChange={(e) => setSickleSeverity(Number(e.target.value) / 100)}
                  className="w-full sm:w-64 accent-[#991b1b]"
                />
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-[11px] text-[var(--color-ink-muted)]">
                <span>Teal ring = Normal ~7.2 µm RBC diameter reference</span>
                <span>Wireframe ghost = Normal discocyte overlay</span>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Haematology Reference & IMP Pearl Panel */}
        <div className="lg:col-span-5 space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-3.5 w-3.5 rounded-full shrink-0 border border-black/10"
                  style={{ backgroundColor: active.color }}
                  aria-hidden="true"
                />
                <CardTitle className="text-base">{active.name}</CardTitle>
              </div>
              <CardDescription className="text-xs">
                Typical Textbook RBC Indices (educational reference, not patient data)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-xs leading-relaxed">
              <div className="grid grid-cols-2 gap-2">
                <IndexTile label="MCV" value={active.typicalIndices.mcv} />
                <IndexTile label="MCH" value={active.typicalIndices.mch} />
                <IndexTile label="MCHC" value={active.typicalIndices.mchc} />
                <IndexTile label="RDW" value={active.typicalIndices.rdw} />
              </div>

              <div>
                <p className="font-semibold text-[var(--color-ink)]">Why It Has This 3D Shape</p>
                <p className="mt-0.5 text-[var(--color-ink-secondary)]">{active.shapeMechanism}</p>
              </div>

              <div>
                <p className="font-semibold text-[var(--color-ink)]">Peripheral Blood Smear</p>
                <p className="mt-0.5 text-[var(--color-ink-secondary)]">{active.smearFeatures}</p>
              </div>

              <div>
                <p className="font-semibold text-[var(--color-ink)]">Major Causes</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--color-ink-secondary)]">
                  {active.majorCauses.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-start gap-2 rounded-lg border border-[var(--color-path-border)] bg-[var(--color-path-soft)] p-2.5">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-path)]" />
                <div>
                  <p className="font-semibold text-[var(--color-navy-900)] dark:text-white">
                    Pathology IMP Viva Pearl
                  </p>
                  <p className="mt-0.5 text-[var(--color-ink-secondary)]">{active.impPearl}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function IndexTile({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-2">
      <p className="text-[10px] font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
        {label}
      </p>
      <p className="mt-0.5 text-xs font-bold text-[var(--color-navy-900)] dark:text-white">
        {value}
      </p>
    </div>
  );
}
