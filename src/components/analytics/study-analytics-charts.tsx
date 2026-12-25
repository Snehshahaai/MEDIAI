"use client";

import * as React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from "recharts";
import type {
  DailyStudyPoint,
  ExamTrendPoint,
} from "@/services/progress-analytics-service";

export function WeeklyStudyChart({
  data,
  dailyTargetMinutes,
}: {
  data: DailyStudyPoint[];
  dailyTargetMinutes: number;
}) {
  return (
    <div className="h-60 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 10, right: 12, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
          <XAxis
            dataKey="label"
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
            formatter={(val: unknown, name: unknown) => [
              name === "minutes" ? `${val} min` : `${val} cards`,
              name === "minutes" ? "Study Time" : "Revisions",
            ]}
          />
          <ReferenceLine
            y={dailyTargetMinutes}
            stroke="var(--color-teal-500)"
            strokeDasharray="4 4"
            strokeOpacity={0.65}
          />
          <Bar
            dataKey="minutes"
            name="minutes"
            fill="var(--chart-bar-published)"
            radius={[6, 6, 0, 0]}
            maxBarSize={36}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function ExamScoreTrendChart({ data }: { data: ExamTrendPoint[] }) {
  if (data.length === 0) {
    return (
      <div className="flex h-60 items-center justify-center rounded-xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-6 text-center text-xs text-[var(--color-ink-muted)]">
        No submitted exams yet. Complete a timed mock exam to see your score trend.
      </div>
    );
  }

  return (
    <div className="h-60 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" vertical={false} />
          <XAxis
            dataKey="dateLabel"
            tick={{ fontSize: 11, fill: "var(--chart-tick)" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fontSize: 11, fill: "var(--chart-tick)" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--chart-tooltip-bg)",
              borderRadius: "12px",
              border: "1px solid var(--color-border-strong)",
              color: "var(--color-ink)",
              fontSize: "12px",
            }}
            labelStyle={{ color: "var(--color-ink)", fontWeight: 600 }}
            formatter={(val: unknown) => [`${val}%`, "Score"]}
          />
          <Line
            type="monotone"
            dataKey="pct"
            stroke="var(--chart-bar-total)"
            strokeWidth={2.5}
            dot={{ r: 4, fill: "var(--chart-bar-published)", strokeWidth: 0 }}
            activeDot={{ r: 6 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
