"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Legend,
} from "recharts";

export interface LiveCoverageDatum {
  name: string;
  totalExtracted: number;
  completedLessons: number;
}

export function LiveCoverageBar({ data }: { data: LiveCoverageDatum[] }) {
  const hasData = data.some((d) => d.totalExtracted > 0 || d.completedLessons > 0);
  if (!hasData) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg border border-dashed border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-6 text-center text-xs text-[var(--color-ink-muted)]">
        No IMP coverage data available yet.
      </div>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--chart-grid)"
            vertical={false}
          />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 12, fill: "var(--chart-tick)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 12, fill: "var(--chart-tick)" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "rgba(45,212,191,0.08)" }}
            contentStyle={{
              backgroundColor: "var(--chart-tooltip-bg)",
              borderRadius: "12px",
              border: "1px solid var(--color-border-strong)",
              color: "var(--color-ink)",
              fontSize: "12px",
            }}
            labelStyle={{ color: "var(--color-ink)", fontWeight: 600 }}
          />
          <Legend wrapperStyle={{ fontSize: "12px", paddingTop: "8px", color: "var(--color-ink-secondary)" }} />
          <Bar
            dataKey="totalExtracted"
            name="Total IMP Topics"
            fill="var(--chart-bar-total)"
            radius={[6, 6, 0, 0]}
            maxBarSize={42}
          />
          <Bar
            dataKey="completedLessons"
            name="Published Lessons"
            fill="var(--chart-bar-published)"
            radius={[6, 6, 0, 0]}
            maxBarSize={42}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
