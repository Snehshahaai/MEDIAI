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
  Layers,
  Info,
  AlertTriangle,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  BACTERIAL_STRUCTURES,
  LAYER_LABELS,
  type BacterialLayer,
  type GramType,
} from "@/lib/bacterial-structures";
import { cn } from "@/lib/utils";

const BacterialCell3DCanvas = dynamic(
  () => import("@/components/interactive/bacterial-cell-3d-canvas"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[380px] w-full items-center justify-center rounded-xl bg-[var(--color-canvas-alt)] text-xs text-[var(--color-ink-muted)] sm:h-[430px]">
        Initializing interactive 3D bacterial cell viewer…
      </div>
    ),
  }
);

class WebglErrorBoundary extends React.Component<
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
    this.props.onError("3D scene encountered a rendering error. Displaying accessible structure guide.");
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function BacterialCellExplorer() {
  const [gramType, setGramType] = React.useState<GramType>("negative");
  const [cutaway, setCutaway] = React.useState(true);
  const [autoRotate, setAutoRotate] = React.useState(true);
  const [visibleLayers, setVisibleLayers] = React.useState<Record<BacterialLayer, boolean>>({
    envelope: true,
    appendages: true,
    internal: true,
  });
  const [selectedId, setSelectedId] = React.useState<string>("cell-wall");
  const [resetSignal, setResetSignal] = React.useState(0);
  const [zoomSignal, setZoomSignal] = React.useState({ seq: 0, factor: 1 });
  const [webglError, setWebglError] = React.useState<string | null>(null);

  const handleWebglFallback = React.useCallback((reason: string) => {
    setWebglError(reason);
  }, []);

  const selected =
    BACTERIAL_STRUCTURES.find((s) => s.id === selectedId) ?? BACTERIAL_STRUCTURES[2];

  const availableStructures = BACTERIAL_STRUCTURES.filter((s) =>
    gramType === "positive" ? s.id !== "outer-membrane" : true
  );

  const toggleLayer = (layer: BacterialLayer) => {
    setVisibleLayers((prev) => ({ ...prev, [layer]: !prev[layer] }));
  };

  return (
    <div className="space-y-4">
      {/* Header Controls Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="microbiology">3D Educational Illustration</Badge>
          <span className="text-xs text-[var(--color-ink-muted)]">
            Schematic bacillus model — not drawn to molecular scale. Click any part to inspect.
          </span>
        </div>

        <div className="inline-flex rounded-lg border border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-0.5">
          <button
            type="button"
            onClick={() => {
              setGramType("positive");
              if (selectedId === "outer-membrane") setSelectedId("cell-wall");
            }}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
              gramType === "positive"
                ? "bg-violet-700 text-white"
                : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
            )}
          >
            Gram-Positive (Purple)
          </button>
          <button
            type="button"
            onClick={() => setGramType("negative")}
            className={cn(
              "rounded-md px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
              gramType === "negative"
                ? "bg-pink-700 text-white"
                : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
            )}
          >
            Gram-Negative (Pink/LPS)
          </button>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* 3D Viewport */}
        <Card className="lg:col-span-7 overflow-hidden">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 pb-2">
            <div>
              <CardTitle className="text-base">
                {gramType === "positive" ? "Gram-Positive" : "Gram-Negative"} Bacterial Cell
              </CardTitle>
              <CardDescription className="text-xs">
                Drag to orbit · Scroll or use buttons to zoom · Click a structure to highlight
              </CardDescription>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <Button
                type="button"
                variant={cutaway ? "primary" : "outline"}
                size="sm"
                onClick={() => setCutaway((c) => !c)}
                aria-pressed={cutaway}
              >
                <Scissors className="h-3.5 w-3.5" />
                Cutaway
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setAutoRotate((a) => !a)}
                aria-pressed={autoRotate}
                aria-label={autoRotate ? "Pause rotation" : "Resume rotation"}
              >
                {autoRotate ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setZoomSignal((z) => ({ seq: z.seq + 1, factor: 0.84 }))}
                aria-label="Zoom in"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setZoomSignal((z) => ({ seq: z.seq + 1, factor: 1.18 }))}
                aria-label="Zoom out"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setResetSignal((r) => r + 1)}
                aria-label="Reset camera view"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </Button>
            </div>
          </CardHeader>

          <CardContent className="p-0">
            <div className="relative border-y border-[var(--color-border)] bg-[radial-gradient(circle_at_50%_40%,rgba(20,155,156,0.12),rgba(15,23,42,0.04)_70%)] dark:bg-[radial-gradient(circle_at_50%_40%,rgba(20,184,166,0.16),rgba(15,23,42,0.6)_75%)]">
              {webglError ? (
                <div className="flex h-[380px] flex-col items-center justify-center p-6 text-center sm:h-[430px]">
                  <AlertTriangle className="h-8 w-8 text-[var(--color-warning)] mb-2" />
                  <p className="text-sm font-semibold text-[var(--color-ink)]">{webglError}</p>
                  <p className="mt-1 max-w-md text-xs text-[var(--color-ink-muted)]">
                    Use the interactive structure list on the right to study all envelope,
                    appendage, and internal bacterial components in accessible text mode.
                  </p>
                </div>
              ) : (
                <WebglErrorBoundary onError={handleWebglFallback}>
                  <BacterialCell3DCanvas
                    gramType={gramType}
                    cutaway={cutaway}
                    autoRotate={autoRotate}
                    visibleLayers={visibleLayers}
                    selectedId={selectedId}
                    onSelect={setSelectedId}
                    resetSignal={resetSignal}
                    zoomDeltaSignal={zoomSignal}
                    onWebglUnavailable={handleWebglFallback}
                  />
                </WebglErrorBoundary>
              )}
            </div>

            {/* Layer Toggle Controls */}
            <div className="flex flex-wrap items-center gap-2 p-3.5">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--color-ink-muted)] mr-1">
                <Layers className="h-3.5 w-3.5" />
                Layers:
              </span>
              {(["envelope", "appendages", "internal"] as BacterialLayer[]).map((layer) => (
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
                  {LAYER_LABELS[layer]}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Synced Structure Inspector & Accessible List */}
        <div className="lg:col-span-5 space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center gap-2">
                <span
                  className="h-3.5 w-3.5 rounded-full shrink-0 border border-black/10"
                  style={{ backgroundColor: selected.color }}
                  aria-hidden="true"
                />
                <CardTitle className="text-base">{selected.name}</CardTitle>
              </div>
              <CardDescription className="text-xs">
                {LAYER_LABELS[selected.layer]} ·{" "}
                {gramType === "positive" ? "Gram-Positive View" : "Gram-Negative View"}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-xs leading-relaxed">
              <div>
                <p className="font-semibold text-[var(--color-ink)]">Primary Role</p>
                <p className="text-[var(--color-ink-secondary)] mt-0.5">{selected.role}</p>
              </div>
              <div>
                <p className="font-semibold text-[var(--color-ink)]">Composition</p>
                <p className="text-[var(--color-ink-secondary)] mt-0.5">{selected.composition}</p>
              </div>
              <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] p-2.5">
                <p className="font-semibold text-[var(--color-ink)]">
                  {gramType === "positive" ? "Gram-Positive Characteristics" : "Gram-Negative Characteristics"}
                </p>
                <p className="text-[var(--color-ink-secondary)] mt-0.5">
                  {selected.gramComparison[gramType]}
                </p>
              </div>
              <div className="flex items-start gap-2 rounded-lg border border-[var(--color-micro-border)] bg-[var(--color-teal-50)] p-2.5">
                <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-teal-700)]" />
                <div>
                  <p className="font-semibold text-[var(--color-navy-900)] dark:text-white">
                    Clinical &amp; Antibiotic Target Pearl
                  </p>
                  <p className="text-[var(--color-ink-secondary)] mt-0.5">
                    {selected.clinicalPearl}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Selectable Structures</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
                {availableStructures.map((item) => {
                  const active = item.id === selected.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedId(item.id)}
                      aria-pressed={active}
                      className={cn(
                        "flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer",
                        active
                          ? "border-[var(--color-teal-600)] bg-[var(--color-teal-50)] font-semibold text-[var(--color-navy-900)] dark:text-white"
                          : "border-[var(--color-border)] bg-[var(--color-canvas)] text-[var(--color-ink-secondary)] hover:border-[var(--color-border-strong)]"
                      )}
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <span
                          className="h-2.5 w-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: item.color }}
                          aria-hidden="true"
                        />
                        <span className="truncate">{item.name}</span>
                      </span>
                      <span className="text-[10px] text-[var(--color-ink-muted)] shrink-0">
                        {item.layer}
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
