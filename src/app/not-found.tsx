import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MedLearnLogo } from "@/components/shared/medlearn-logo";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-canvas)] bg-medical-grid px-6 py-16 text-center">
      <div className="mb-8">
        <MedLearnLogo />
      </div>
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-[var(--color-gold-200)] bg-[var(--color-gold-50)] text-[var(--color-gold-600)]">
        <Compass className="h-6 w-6" />
      </div>
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-gold-600)]">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--color-ink)] sm:text-4xl">
        We couldn&apos;t locate that lesson
      </h1>
      <p className="mt-2 max-w-md text-sm text-[var(--color-ink-secondary)]">
        It may still be in academic draft review, or the URL may have changed.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link href="/dashboard">
          <Button variant="primary" size="sm">
            <ArrowLeft className="h-3.5 w-3.5" />
            Go to Dashboard
          </Button>
        </Link>
        <Link href="/interactive?tool=cell3d">
          <Button variant="outline" size="sm">
            Open 3D Studio
          </Button>
        </Link>
      </div>
    </div>
  );
}
