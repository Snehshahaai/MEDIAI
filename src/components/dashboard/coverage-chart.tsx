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
  Cell,
} from "recharts";
import { SUBJECT_LIST } from "@/lib/academic-config";

const SUBJECT_CHART_COLORS: Record<string, string> = {
  pathology: "#fb7185",
  pharmacology: "#60a5fa",
  microbiology: "#2dd4bf",
};

const DATA = SUBJECT_LIST.map((s) => ({
  name: s.name,
  units: s.units.length,
  color: SUBJECT_CHART_COLORS[s.key] ?? s.chartColor,
}));

export function SubjectUnitChart() {
  return (
    <div className="h-56 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={DATA} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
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
            formatter={(value: unknown) => [`${value} IMP Units`, "Configured"]}
          />
          <Bar dataKey="units" radius={[8, 8, 0, 0]} maxBarSize={52}>
            {DATA.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
