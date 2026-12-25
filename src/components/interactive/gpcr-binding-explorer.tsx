"use client";

import * as React from "react";
import dynamic from "next/dynamic";
import {
  RotateCcw,
  ZoomIn,
  ZoomOut,
  Play,
  Pause,
  Layers,
  Info,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  GPCR_LAYER_LABELS,
  GPCR_PARTS,
  LIGAND_STATES,
  type GpcrLayer,
  type LigandMode,
} from "@/lib/gpcr-states";
import { cn } from "@/lib/utils";

const Gpcr3DCanvas = dynamic(() => import("@/components/interactive/gpcr-3d-canvas"), {
  ssr: false,
  loading: () => (
    <div className="flex h-[380px] w-full items-center justify-center rounded-xl bg-[var(--color-canvas-alt)] text-xs text-[var(--color-ink-muted)] sm:h-[430px]">
      Initializing interactive 3D GPCR viewer…
    </div>
  ),
});

class GpcrErrorBoundary extends React.Component<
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
    this.props.onError("3D GPCR viewer encountered an error. Displaying accessible pharmacology guide.");
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function GpcrBindingExplorer() {
  const [mode, setMode] = React.useState<LigandMode>("full_agonist");
  const [visibleLayers, setVisibleLayers] = React.useState<Record<GpcrLayer, boolean>>({
    membrane: true,
    receptor: true,
    gprotein: true,
  });
  const [selectedPartId, setSelectedPartId] = React.useState<string>("receptor");
  const [autoRotate, setAutoRotate] = React.useState(true);
  const [resetSignal, setResetSignal] = React.useState(0);
  const [zoomSignal, setZoomSignal] = React.useState({ seq: 0, factor: 1 });
  const [webglError, setWebglError] = React.useState<string | null>(null);

  const handleFallback = React.useCallback((reason: string) => {
    setWebglError(reason);
  }, []);

  const stateInfo = LIGAND_STATES.find((s) => s.id === mode) ?? LIGAND_STATES[0];
  const partInfo = GPCR_PARTS.find((p) => p.id === selectedPartId) ?? GPCR_PARTS[0];

  const toggleLayer = (layer: GpcrLayer) => {
    setVisibleLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  return (
    <div className="space-y-4">
      {/* Banner & Pharmacodynamic Mode Selector */}
      <div className="space-y-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="pharmacology">3D Educational Illustration</Badge>
          <span className="text-xs text-[var(--color-ink-muted)]">
            Schematic 7-TM GPCR model — switch ligand states to watch TM6 pivoting, GDP→GTP exchange &amp; Gα dissociation.
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {LIGAND_STATES.map((item) => {
            const active = item.id === mode;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => setMode(item.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  active
                    ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                    : "border-[var(--color-border-strong)] bg-[var(--color-canvas)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
                )}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.badgeColor }}
                  aria-hidden="true"
                />
                {item.label}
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
              <CardTitle className="text-base">
                {stateInfo.label} — {stateInfo.badgeText}
              </CardTitle>
              <CardDescription className="text-xs">
                {stateInfo.affinityNote} · Click any component in 3D or the list to inspect
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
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
            <div className="relative border-y border-[var(--color-border)] bg-[radial-gradient(circle_at_50%_40%,rgba(20,155,156,0.12),rgba(15,23,42,0.04)_70%)] dark:bg-[radial-gradient(circle_at_50%_40%,rgba(99,102,241,0.16),rgba(15,23,42,0.62)_75%)]">
              {webglError ? (
                <div className="flex h-[380px] flex-col items-center justify-center p-6 text-center sm:h-[430px]">
                  <AlertTriangle className="h-8 w-8 text-[var(--color-warning)] mb-2" />
                  <p className="text-sm font-semibold text-[var(--color-ink)]">{webglError}</p>
                  <p className="mt-1 max-w-md text-xs text-[var(--color-ink-muted)]">
                    All ligand mechanisms, DRC effects, and receptor component notes remain fully
                    accessible in the right-hand panel.
                  </p>
                </div>
              ) : (
                <GpcrErrorBoundary onError={handleFallback}>
                  <Gpcr3DCanvas
                    mode={mode}
                    visibleLayers={visibleLayers}
                    selectedPartId={selectedPartId}
                    onSelectPart={setSelectedPartId}
                    autoRotate={autoRotate}
                    resetSignal={resetSignal}
                    zoomSignal={zoomSignal}
                    onWebglUnavailable={handleFallback}
                  />
                </GpcrErrorBoundary>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 p-3.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--color-ink-muted)] mr-1">
                  <Layers className="h-3.5 w-3.5" />
                  Layers:
                </span>
                {(["membrane", "receptor", "gprotein"] as GpcrLayer[]).map((layer) => (
                  <button
                    key={layer}
                    type="button"
                    aria-pressed={visibleLayers[layer]}
                    onClick={() => toggleLayer(layer)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-[11px] font-semibold cursor-pointer transition-colors",
                      visibleLayers[layer]
                        ? "border-[var(--color-teal-600)] bg-[var(--color-teal-50)] text-[var(--color-teal-700)]"
                        : "border-[var(--color-border)] bg-[var(--color-canvas)] text-[var(--color-ink-muted)] line-through"
                    )}
                  >
                    {GPCR_LAYER_LABELS[layer]}
                  </button>
                ))}
              </div>
              <span className="text-[11px] text-[var(--color-ink-muted)]">
                Green dot = GTP (active) · Grey dot = GDP (resting)
              </span>
            </div>
          </CardContent>
        </Card>

        {/* Mechanism & Selectable Parts */}
        <div className="lg:col-span-5 space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-base">{stateInfo.label}</CardTitle>
                <Badge variant="pharmacology">{stateInfo.efficacyLabel}</Badge>
              </div>
              <CardDescription className="text-xs">
                Pharmacodynamic mechanism &amp; Katzung-aligned examples
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-xs leading-relaxed">
              <div>
                <p className="font-semibold text-[var(--color-ink)]">Conformational Effect</p>
                <p className="mt-0.5 text-[var(--color-ink-secondary)]">
                  {stateInfo.conformationalEffect}
                </p>
              </div>
              <div>
                <p className="font-semibold text-[var(--color-ink)]">Signaling &amp; DRC Effect</p>
                <p className="mt-0.5 text-[var(--color-ink-secondary)]">
                  {stateInfo.signalingOutcome}
                </p>
                <p className="mt-1 font-medium text-[var(--color-teal-700)]">
                  DRC shift: {stateInfo.drcEffect}
                </p>
              </div>
              <div>
                <p className="font-semibold text-[var(--color-ink)]">Prototype Drug Examples</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[var(--color-ink-secondary)]">
                  {stateInfo.prototypicalExamples.map((ex) => (
                    <li key={ex}>{ex}</li>
                  ))}
                </ul>
              </div>
              <div className="flex items-start gap-2 rounded-lg border border-[var(--color-pharm-border)] bg-[var(--color-pharm-soft)] p-2.5">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-pharm)]" />
                <div>
                  <p className="font-semibold text-[var(--color-navy-900)] dark:text-white">
                    Pharmacology IMP Pearl
                  </p>
                  <p className="mt-0.5 text-[var(--color-ink-secondary)]">{stateInfo.impPearl}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-full shrink-0"
                  style={{ backgroundColor: partInfo.color }}
                  aria-hidden="true"
                />
                <CardTitle className="text-sm">{partInfo.name}</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs">
              <p className="text-[var(--color-ink-secondary)] leading-relaxed">{partInfo.role}</p>
              <p className="rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] px-2.5 py-2 text-[11px] text-[var(--color-ink-secondary)]">
                <strong className="text-[var(--color-ink)]">Relevance:</strong>{" "}
                {partInfo.pharmaRelevance}
              </p>

              <div className="grid grid-cols-1 gap-1 pt-1 sm:grid-cols-2 lg:grid-cols-1">
                {GPCR_PARTS.map((p) => {
                  const active = p.id === partInfo.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedPartId(p.id)}
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-left text-[11px] transition-colors cursor-pointer",
                        active
                          ? "border-[var(--color-teal-600)] bg-[var(--color-teal-50)] font-semibold text-[var(--color-navy-900)] dark:text-white"
                          : "border-[var(--color-border)] bg-[var(--color-canvas)] text-[var(--color-ink-secondary)] hover:border-[var(--color-border-strong)]"
                      )}
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: p.color }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{p.name}</span>
                      </span>
                      <span className="text-[10px] text-[var(--color-ink-muted)] shrink-0">
                        {p.layer}
                      </span>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
