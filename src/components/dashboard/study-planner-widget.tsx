"use client";

import * as React from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Circle,
  Clock,
  Loader2,
  Plus,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

type TaskType =
  | "CHAPTER"
  | "REVISION"
  | "QUIZ"
  | "PRACTICAL"
  | "CLINICAL_CASE";

type SubjectSlug = "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY";

interface StudyTask {
  id: string;
  title: string;
  taskType: TaskType;
  targetDate: string;
  targetMins: number;
  isCompleted: boolean;
  subjectSlug: SubjectSlug | null;
}

const TASK_TYPE_LABELS: Record<TaskType, string> = {
  CHAPTER: "Chapter",
  REVISION: "Revision",
  QUIZ: "Quiz",
  PRACTICAL: "Practical",
  CLINICAL_CASE: "Case",
};

const SUBJECT_BADGE_VARIANT: Record<
  SubjectSlug,
  "pathology" | "pharmacology" | "microbiology"
> = {
  PATHOLOGY: "pathology",
  PHARMACOLOGY: "pharmacology",
  MICROBIOLOGY: "microbiology",
};

export function StudyPlannerWidget() {
  const [loading, setLoading] = React.useState(true);
  const [authenticated, setAuthenticated] = React.useState(false);
  const [tasks, setTasks] = React.useState<StudyTask[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  const [title, setTitle] = React.useState("");
  const [taskType, setTaskType] = React.useState<TaskType>("CHAPTER");
  const [targetMins, setTargetMins] = React.useState("30");
  const [subjectSlug, setSubjectSlug] = React.useState<SubjectSlug | "">("");
  const [submitting, setSubmitting] = React.useState(false);
  const [busyId, setBusyId] = React.useState<string | null>(null);

  React.useEffect(() => {
    let active = true;
    fetch("/api/study-plan", { cache: "no-store" })
      .then(async (res) => {
        if (!res.ok) throw new Error("Unable to load study plan.");
        return res.json() as Promise<{
          authenticated: boolean;
          tasks: StudyTask[];
        }>;
      })
      .then((data) => {
        if (!active) return;
        setAuthenticated(data.authenticated);
        setTasks(data.tasks ?? []);
      })
      .catch(() => {
        if (!active) return;
        setError("Could not reach the study planner API.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function handleAddTask(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = title.trim();
    if (trimmed.length < 2) {
      setError("Enter a task title (at least 2 characters).");
      return;
    }

    const mins = Number(targetMins);
    if (!Number.isInteger(mins) || mins < 5 || mins > 360) {
      setError("Enter a duration between 5 and 360 minutes.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/study-plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: trimmed,
          taskType,
          targetMins: mins,
          ...(subjectSlug ? { subjectSlug } : {}),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.task) {
        setError(data.error || "Could not create task.");
        return;
      }
      setTasks((prev) => [data.task as StudyTask, ...prev]);
      setTitle("");
    } catch {
      setError("Network error while saving task.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleToggle(task: StudyTask) {
    setBusyId(task.id);
    setError(null);
    const nextVal = !task.isCompleted;
    try {
      const res = await fetch("/api/study-plan", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: task.id, isCompleted: nextVal }),
      });
      if (!res.ok) {
        setError("Could not update task status.");
        return;
      }
      setTasks((prev) =>
        prev
          .map((t) => (t.id === task.id ? { ...t, isCompleted: nextVal } : t))
          .sort((a, b) => Number(a.isCompleted) - Number(b.isCompleted))
      );
    } catch {
      setError("Network error while updating task.");
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(id: string) {
    setBusyId(id);
    setError(null);
    try {
      const res = await fetch(`/api/study-plan?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        setError("Could not delete task.");
        return;
      }
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch {
      setError("Network error while deleting task.");
    } finally {
      setBusyId(null);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center gap-2 py-8 text-xs text-[var(--color-ink-muted)]">
        <Loader2 className="h-4 w-4 animate-spin text-[var(--color-teal-700)]" />
        Loading your study plan...
      </div>
    );
  }

  if (!authenticated) {
    return (
      <div className="rounded-lg border border-dashed border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-5 text-center">
        <p className="text-sm font-medium text-[var(--color-ink)]">
          Sign in to build your personal study plan
        </p>
        <p className="mt-1 text-xs text-[var(--color-ink-muted)]">
          Tasks are saved securely to your student account in PostgreSQL.
        </p>
        <Link href="/auth/login" className="mt-3 inline-block">
          <Button variant="primary" size="sm">
            Sign in / Register
          </Button>
        </Link>
      </div>
    );
  }

  const completedCount = tasks.filter((t) => t.isCompleted).length;
  const totalMins = tasks.reduce((sum, t) => sum + t.targetMins, 0);

  return (
    <div className="space-y-4">
      {/* Add Task Form */}
      <form
        onSubmit={handleAddTask}
        className="space-y-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] p-3"
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Revise Acute Inflammation 6★ IMP"
          maxLength={140}
          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] px-3 py-2 text-xs text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-teal-500)] focus:outline-none"
        />
        <div className="grid grid-cols-3 gap-2">
          <select
            value={taskType}
            onChange={(e) => setTaskType(e.target.value as TaskType)}
            aria-label="Task type"
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] px-2 py-1.5 text-[11px] text-[var(--color-ink)] focus:border-[var(--color-teal-500)] focus:outline-none"
          >
            <option value="CHAPTER">Chapter</option>
            <option value="REVISION">Revision</option>
            <option value="QUIZ">Quiz</option>
            <option value="PRACTICAL">Practical</option>
            <option value="CLINICAL_CASE">Clinical Case</option>
          </select>

          <select
            value={subjectSlug}
            onChange={(e) =>
              setSubjectSlug(e.target.value as SubjectSlug | "")
            }
            aria-label="Subject"
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] px-2 py-1.5 text-[11px] text-[var(--color-ink)] focus:border-[var(--color-teal-500)] focus:outline-none"
          >
            <option value="">All subjects</option>
            <option value="PATHOLOGY">Pathology</option>
            <option value="PHARMACOLOGY">Pharmacology</option>
            <option value="MICROBIOLOGY">Microbiology</option>
          </select>

          <input
            type="number"
            min={5}
            max={360}
            step={5}
            value={targetMins}
            onChange={(e) => setTargetMins(e.target.value)}
            aria-label="Target minutes"
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] px-2 py-1.5 text-[11px] text-[var(--color-ink)] focus:border-[var(--color-teal-500)] focus:outline-none"
          />
        </div>
        <Button
          type="submit"
          variant="primary"
          size="sm"
          disabled={submitting}
          className="w-full"
        >
          {submitting ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <Plus className="h-3.5 w-3.5" />
          )}
          Add to Study Plan
        </Button>
      </form>

      {error && (
        <p className="rounded-md border border-amber-200 bg-[var(--color-warning-soft)] px-3 py-2 text-[11px] text-[var(--color-warning)]">
          {error}
        </p>
      )}

      {/* Summary Strip */}
      {tasks.length > 0 && (
        <div className="flex items-center justify-between text-[11px] text-[var(--color-ink-muted)]">
          <span>
            {completedCount} of {tasks.length} completed
          </span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {totalMins} min planned
          </span>
        </div>
      )}

      {/* Task List */}
      {tasks.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[var(--color-border-strong)] bg-[var(--color-canvas)] p-4 text-center text-xs text-[var(--color-ink-muted)]">
          No study tasks scheduled yet. Add your first IMP topic above.
        </div>
      ) : (
        <ul className="space-y-2 max-h-80 overflow-y-auto pr-0.5">
          {tasks.map((task) => {
            const isBusy = busyId === task.id;
            return (
              <li
                key={task.id}
                className="flex items-start gap-2.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] p-2.5 transition-colors hover:border-[var(--color-border-strong)]"
              >
                <button
                  type="button"
                  onClick={() => handleToggle(task)}
                  disabled={isBusy}
                  aria-label={
                    task.isCompleted ? "Mark task incomplete" : "Mark task complete"
                  }
                  className="mt-0.5 shrink-0 text-[var(--color-teal-700)] transition-opacity hover:opacity-80 disabled:opacity-40"
                >
                  {task.isCompleted ? (
                    <CheckCircle2 className="h-4.5 w-4.5 text-[var(--color-success)]" />
                  ) : (
                    <Circle className="h-4.5 w-4.5 text-[var(--color-ink-muted)]" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <p
                    className={`text-xs font-medium leading-snug ${
                      task.isCompleted
                        ? "line-through text-[var(--color-ink-muted)]"
                        : "text-[var(--color-ink)]"
                    }`}
                  >
                    {task.title}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                    <Badge variant="secondary" className="px-2 py-0 text-[10px]">
                      {TASK_TYPE_LABELS[task.taskType]}
                    </Badge>
                    {task.subjectSlug && (
                      <Badge
                        variant={SUBJECT_BADGE_VARIANT[task.subjectSlug]}
                        className="px-2 py-0 text-[10px]"
                      >
                        {task.subjectSlug.slice(0, 1) +
                          task.subjectSlug.slice(1).toLowerCase()}
                      </Badge>
                    )}
                    <span className="inline-flex items-center gap-0.5 text-[10px] text-[var(--color-ink-muted)]">
                      <Clock className="h-2.5 w-2.5" />
                      {task.targetMins}m
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(task.id)}
                  disabled={isBusy}
                  aria-label="Delete task"
                  className="mt-0.5 shrink-0 rounded p-1 text-[var(--color-ink-muted)] transition-colors hover:bg-[var(--color-canvas-alt)] hover:text-rose-600 disabled:opacity-40"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
