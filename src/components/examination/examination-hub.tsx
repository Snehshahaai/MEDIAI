"use client";

import * as React from "react";
import { Timer, ListChecks, BookX, Stethoscope } from "lucide-react";
import { MockExamRunner } from "@/components/examination/mock-exam-runner";
import { QuestionBankBrowser } from "@/components/examination/question-bank-browser";
import { MistakeNotebook } from "@/components/examination/mistake-notebook";
import { VivaSpotterDrill } from "@/components/examination/viva-spotter-drill";
import { cn } from "@/lib/utils";

export function ExaminationHub() {
  const [tab, setTab] = React.useState<"mock" | "bank" | "mistakes" | "spotters">("mock");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2 border-b border-[var(--color-border)] pb-4">
        <button
          type="button"
          onClick={() => setTab("mock")}
          className={cn(
            "flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold cursor-pointer transition-all",
            tab === "mock"
              ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)] shadow-sm"
              : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
          )}
        >
          <Timer className="h-3.5 w-3.5" />
          Timed Mock Examination
        </button>
        <button
          type="button"
          onClick={() => setTab("spotters")}
          className={cn(
            "flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold cursor-pointer transition-all",
            tab === "spotters"
              ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)] shadow-sm"
              : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
          )}
        >
          <Stethoscope className="h-3.5 w-3.5" />
          60s Viva &amp; Spotter Drill
        </button>
        <button
          type="button"
          onClick={() => setTab("bank")}
          className={cn(
            "flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold cursor-pointer transition-all",
            tab === "bank"
              ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)] shadow-sm"
              : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
          )}
        >
          <ListChecks className="h-3.5 w-3.5" />
          Question Bank Explorer
        </button>
        <button
          type="button"
          onClick={() => setTab("mistakes")}
          className={cn(
            "flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold cursor-pointer transition-all",
            tab === "mistakes"
              ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)] shadow-sm"
              : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
          )}
        >
          <BookX className="h-3.5 w-3.5" />
          Mistake Notebook
        </button>
      </div>

      {tab === "mock" && <MockExamRunner />}
      {tab === "spotters" && <VivaSpotterDrill />}
      {tab === "bank" && <QuestionBankBrowser />}
      {tab === "mistakes" && <MistakeNotebook />}
    </div>
  );
}
