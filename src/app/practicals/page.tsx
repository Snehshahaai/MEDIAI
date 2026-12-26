import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { VirtualLabHub } from "@/components/laboratory/virtual-lab-hub";
import {
  PracticalDirectory,
  type PracticalListItem,
} from "@/components/laboratory/practical-directory";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Virtual Practical Laboratory",
  description:
    "Interactive MBBS practical simulations: Anaemia & RBC Indices Interpreter, Prescription Writing Simulator, Kirby-Bauer AST Disk Diffusion, plus all 12-step IMP practicals.",
};

async function getPublishedPracticals(): Promise<PracticalListItem[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    const rows = await prisma.practical.findMany({
      where: { status: "PUBLISHED" },
      select: {
        slug: true,
        title: true,
        objective: true,
        subject: { select: { name: true, slug: true } },
        _count: { select: { steps: true } },
      },
      orderBy: [{ subject: { sortOrder: "asc" } }, { sortOrder: "asc" }],
    });
    return rows.map((r) => ({
      slug: r.slug,
      title: r.title,
      objective: r.objective,
      subjectName: r.subject.name,
      subjectSlug: r.subject.slug as "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY",
      stepCount: r._count.steps,
    }));
  } catch {
    return [];
  }
}

export default async function PracticalsPage({
  searchParams,
}: {
  searchParams: Promise<{ lab?: string }>;
}) {
  const params = await searchParams;
  const lab =
    params.lab === "rx" || params.lab === "ast" || params.lab === "anaemia"
      ? params.lab
      : "anaemia";

  const practicals = await getPublishedPracticals();

  return (
    <AppShell
      title="Virtual Practical Laboratory"
      subtitle="Hands-on simulations and 12-step department practicals across Pathology, Pharmacology, and Microbiology."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Virtual Lab" }]}
    >
      <div className="mb-6 flex flex-col gap-3 rounded-xl border border-amber-200 bg-[var(--color-warning-soft)] p-4 text-xs leading-relaxed text-[var(--color-warning)] sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <p>
            <strong>Educational Simulation Notice:</strong> Virtual practicals reinforce conceptual mastery and viva readiness — never a substitute for supervised hospital or laboratory competency.
          </p>
        </div>
        <Link href="/interactive" className="shrink-0">
          <Button variant="outline" size="sm">
            <Sparkles className="h-3.5 w-3.5" />
            Staining &amp; PK Simulators
          </Button>
        </Link>
      </div>

      {/* Live Interactive Lab Benches */}
      <section className="mb-10">
        <h2 className="font-display text-lg font-bold text-[var(--color-navy-900)] dark:text-white mb-3">
          Interactive Virtual Lab Benches
        </h2>
        <VirtualLabHub initialLab={lab} />
      </section>

      {/* Complete 12-Step IMP Practical Directory from Supabase */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[var(--color-navy-900)] dark:text-white">
              Structured 12-Step Practical Guides ({practicals.length})
            </h2>
            <p className="text-xs text-[var(--color-ink-muted)]">
              Complete Objective → Procedure → Observation → Interpretation → Precautions → Viva format covering all IMP practicals.
            </p>
          </div>
          <Badge variant="success">Live Supabase</Badge>
        </div>

        <PracticalDirectory practicals={practicals} />
      </section>
    </AppShell>
  );
}
