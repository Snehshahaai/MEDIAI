"use client";

import * as React from "react";
import { Info } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DRUG_COMPARISONS } from "@/lib/drug-comparisons";
import { cn } from "@/lib/utils";

export function DrugComparisonMatrix() {
  const [selectedId, setSelectedId] = React.useState(DRUG_COMPARISONS[0].id);
  const matrix = DRUG_COMPARISONS.find((m) => m.id === selectedId) ?? DRUG_COMPARISONS[0];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-1.5">
        {DRUG_COMPARISONS.map((m) => {
          const active = m.id === selectedId;
          return (
            <button
              key={m.id}
              type="button"
              aria-pressed={active}
              onClick={() => setSelectedId(m.id)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                active
                  ? "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]"
                  : "border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]"
              )}
            >
              {m.title}
            </button>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="font-editorial text-xl font-semibold">
                {matrix.title}
              </CardTitle>
              <CardDescription>{matrix.subtitle}</CardDescription>
            </div>
            <Badge variant="pharmacology">High-Yield Exam Matrix</Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="overflow-x-auto rounded-xl border border-[var(--color-border)]">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--color-border)] bg-[var(--color-navy-50)]">
                  {matrix.columns.map((col) => (
                    <th
                      key={col}
                      className="px-4 py-3 font-semibold text-[var(--color-navy-900)] dark:text-[#f5f2eb]"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {matrix.rows.map((row, idx) => (
                  <tr
                    key={row.feature}
                    className={cn(
                      "border-b border-[var(--color-border)] last:border-b-0",
                      idx % 2 === 1 ? "bg-[var(--color-canvas)]/60" : "bg-[var(--color-surface)]"
                    )}
                  >
                    <td className="px-4 py-3 font-semibold text-[var(--color-ink)] align-top whitespace-nowrap">
                      {row.feature}
                    </td>
                    {row.values.map((val, cIdx) => (
                      <td
                        key={`${row.feature}-${cIdx}`}
                        className="px-4 py-3 text-[var(--color-ink-secondary)] leading-relaxed align-top"
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-[var(--color-gold-200)] bg-[var(--color-gold-50)] p-3.5 text-xs">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-gold-600)]" />
            <p className="text-[var(--color-ink-secondary)] leading-relaxed">
              <strong className="text-[var(--color-navy-900)] dark:text-[#f5f2eb]">
                University Exam Pearl:
              </strong>{" "}
              {matrix.examTip}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
