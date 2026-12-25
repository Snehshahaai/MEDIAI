"use client";

import * as React from "react";
import { AlertTriangle, CheckCircle2, XCircle, Eye } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { evaluatePrescriptionChecklist, type RxDraft } from "@/lib/lab-evaluators";
import { cn } from "@/lib/utils";

interface RxScenario {
  id: string;
  label: string;
  patient: string;
  complaint: string;
  genericTokens: string[];
  safetyToken: string;
  modelRx: string;
}

const SCENARIOS: RxScenario[] = [
  {
    id: "angina",
    label: "Acute Exertional Angina",
    patient: "Fictional Male, 58 yrs · 72 kg · No known allergies",
    complaint: "Substernal chest discomfort on climbing stairs, relieved by rest. Write an educational acute rescue prescription.",
    genericTokens: ["glyceryl trinitrate", "nitroglycerin", "gtn"],
    safetyToken: "sildenafil",
    modelRx:
      "Rx\nTab. Glyceryl Trinitrate (GTN) 0.5 mg\nRoute: Sublingual (under tongue, do not swallow)\nFrequency: 1 tablet at onset of chest pain; may repeat every 5 min (max 3 tablets in 15 min)\nDuration: As needed (keep tightly sealed in dark bottle)\nPrecaution / Counselling: Sit down before taking (postural hypotension/headache). Strictly avoid Sildenafil / PDE-5 inhibitors (fatal hypotension). Seek emergency care if pain persists >15 min.",
  },
  {
    id: "ida",
    label: "Iron Deficiency Anaemia",
    patient: "Fictional Female, 28 yrs · Hb 8.4 g/dL · Ferritin 8 ng/mL",
    complaint: "Fatigue, pallor, and confirmed microcytic hypochromic iron deficiency anaemia.",
    genericTokens: ["ferrous", "iron"],
    safetyToken: "black",
    modelRx:
      "Rx\nTab. Ferrous Sulphate 200 mg (approx. 60 mg elemental iron)\nRoute: Oral\nFrequency: Once daily (or twice daily per tolerance; empty stomach with Vitamin C)\nDuration: Continue 3–6 months AFTER Hb normalises to replenish iron stores\nPrecaution / Counselling: Stools may turn dark/black (harmless). Avoid milk, tea, coffee, or antacids within 2 hours of dosing.",
  },
];

const EMPTY_DRAFT: RxDraft = {
  genericName: "",
  dosageForm: "",
  strength: "",
  route: "",
  frequency: "",
  duration: "",
  precaution: "",
  counselling: "",
};

export function PrescriptionSimulator() {
  const [idx, setIdx] = React.useState(0);
  const [draft, setDraft] = React.useState<RxDraft>(EMPTY_DRAFT);
  const [result, setResult] = React.useState<ReturnType<typeof evaluatePrescriptionChecklist> | null>(null);
  const [showModel, setShowModel] = React.useState(false);

  const scenario = SCENARIOS[idx];

  function switchScenario(newIdx: number) {
    setIdx(newIdx);
    setDraft(EMPTY_DRAFT);
    setResult(null);
    setShowModel(false);
  }

  function handleCheck(e: React.FormEvent) {
    e.preventDefault();
    setResult(
      evaluatePrescriptionChecklist(draft, scenario.genericTokens, scenario.safetyToken)
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-start gap-2.5 rounded-xl border border-amber-200 bg-[var(--color-warning-soft)] p-3.5 text-xs text-[var(--color-warning)]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>EDUCATIONAL SIMULATION ONLY:</strong> Fictional patients and model sheets are strictly for MBBS prescription-writing practice — never real-world clinical instructions.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {SCENARIOS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => switchScenario(i)}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold cursor-pointer transition-colors",
              idx === i
                ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)]"
            )}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader className="pb-3">
            <Badge variant="pharmacology" className="w-fit mb-1">{scenario.patient}</Badge>
            <CardTitle className="text-base">{scenario.label}</CardTitle>
            <CardDescription>{scenario.complaint}</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleCheck} className="grid gap-3 sm:grid-cols-2">
              <Field label="Generic Drug Name" value={draft.genericName} onChange={(v) => setDraft({ ...draft, genericName: v })} placeholder="e.g., Glyceryl Trinitrate" />
              <Field label="Dosage Form" value={draft.dosageForm} onChange={(v) => setDraft({ ...draft, dosageForm: v })} placeholder="e.g., Tablet" />
              <Field label="Strength" value={draft.strength} onChange={(v) => setDraft({ ...draft, strength: v })} placeholder="e.g., 0.5 mg" />
              <Field label="Route" value={draft.route} onChange={(v) => setDraft({ ...draft, route: v })} placeholder="e.g., Sublingual / Oral" />
              <Field label="Frequency" value={draft.frequency} onChange={(v) => setDraft({ ...draft, frequency: v })} placeholder="e.g., At onset / OD" />
              <Field label="Duration" value={draft.duration} onChange={(v) => setDraft({ ...draft, duration: v })} placeholder="e.g., PRN / 3 months" />
              <div className="sm:col-span-2">
                <Field label="Key Precaution" value={draft.precaution} onChange={(v) => setDraft({ ...draft, precaution: v })} placeholder="Interactions, contraindications, warnings" />
              </div>
              <div className="sm:col-span-2">
                <Field label="Patient Counselling" value={draft.counselling} onChange={(v) => setDraft({ ...draft, counselling: v })} placeholder="Expected harmless effects, when to seek care" />
              </div>
              <div className="sm:col-span-2 flex flex-wrap gap-2 pt-2">
                <Button type="submit" variant="primary" size="sm">
                  Evaluate Prescription Checklist
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={() => setShowModel((v) => !v)}>
                  <Eye className="h-3.5 w-3.5" />
                  {showModel ? "Hide Model Rx" : "Show Model Educational Rx"}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        <div className="lg:col-span-5 space-y-4">
          {result && (
            <Card>
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-base">Rubric Feedback</CardTitle>
                  <Badge variant={result.score === result.maxScore ? "success" : "warning"}>
                    {result.score} / {result.maxScore}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-2 text-xs">
                {result.checks.map((c) => (
                  <div key={c.label} className="flex items-start gap-2">
                    {c.passed ? (
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-success)]" />
                    ) : (
                      <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-danger)]" />
                    )}
                    <span className={c.passed ? "text-[var(--color-ink)]" : "text-[var(--color-ink-muted)]"}>
                      {c.label}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {showModel && (
            <Card className="border-[var(--color-pharm-border)] bg-[var(--color-pharm-soft)]">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Model Educational Prescription</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="whitespace-pre-wrap font-mono text-[11px] leading-relaxed text-[var(--color-ink)]">
                  {scenario.modelRx}
                </pre>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <div className="space-y-1">
      <label className="text-[11px] font-semibold text-[var(--color-ink-secondary)]">
        {label}
      </label>
      <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="h-9 text-xs" />
    </div>
  );
}
