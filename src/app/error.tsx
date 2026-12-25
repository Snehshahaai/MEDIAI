"use client";

import * as React from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AppError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("[MedLearn ErrorBoundary]", error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-amber-200 bg-[var(--color-warning-soft)] text-[var(--color-warning)]">
        <AlertTriangle className="h-6 w-6" />
      </div>
      <h1 className="font-display text-2xl font-bold tracking-tight text-[var(--color-ink)]">
        Something went wrong
      </h1>
      <p className="mt-2 max-w-md text-sm text-[var(--color-ink-secondary)]">
        An unexpected error interrupted this page. Your saved progress and account data remain safe.
      </p>
      {error.digest && (
        <p className="mt-2 font-mono text-[11px] text-[var(--color-ink-muted)]">
          Reference: {error.digest}
        </p>
      )}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button variant="primary" size="sm" onClick={reset}>
          <RotateCcw className="h-3.5 w-3.5" />
          Try Again
        </Button>
        <Link href="/dashboard">
          <Button variant="outline" size="sm">
            <Home className="h-3.5 w-3.5" />
            Return to Dashboard
          </Button>
        </Link>
      </div>
    </div>
  );
}
