import type { Metadata } from "next";
import Link from "next/link";
import { FlaskConical, AlertTriangle, ArrowRight, Sparkles } from "lucide-react";
import { unstable_cache } from "next/cache";
import { AppShell } from "@/components/layout/app-shell";
import { VirtualLabHub } from "@/components/laboratory/virtual-lab-hub";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { ACADEMIC_CACHE_TAG } from "@/services/content-service";

export const metadata: Metadata = {
  title: "Virtual Practical Laboratory",
  description:
    "Interactive MBBS practical simulations: Anaemia & RBC Indices Interpreter, Prescription Writing Simulator, Kirby-Bauer AST Disk Diffusion, plus 12-step practicals.",
};

const getPublishedPracticals = unstable_cache(
  async () => {
    if (!isDatabaseConfigured()) return [];
    try {
      return await prisma.practical.findMany({
        where: { status: "PUBLISHED" },
        select: {
          slug: true,
          title: true,
          objective: true,
          subject: { select: { name: true, slug: true } },
          _count: { select: { steps: true } },
        },
        orderBy: [{ sortOrder: "asc" }],
      });
    } catch {
      return [];
    }
  },
  ["published-practicals-v1"],
  { revalidate: 300, tags: [ACADEMIC_CACHE_TAG] }
);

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

      {/* 12-Step Practical Guides from Supabase */}
      <section>
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[var(--color-navy-900)] dark:text-white">
              Structured 12-Step Practical Guides ({practicals.length})
            </h2>
            <p className="text-xs text-[var(--color-ink-muted)]">
              Complete Objective → Procedure → Observation → Interpretation → Precautions → Viva format.
            </p>
          </div>
          <Badge variant="success">Live Supabase</Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {practicals.map((p) => {
            const subjKey = p.subject.slug.toLowerCase() as
              | "pathology"
              | "pharmacology"
              | "microbiology";
            return (
              <Card key={p.slug} className="flex flex-col">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-1.5">
                    <Badge variant={subjKey}>{p.subject.name}</Badge>
                    <span className="font-mono text-[11px] text-[var(--color-ink-muted)]">
                      {p._count.steps} steps
                    </span>
                  </div>
                  <CardTitle className="text-base">{p.title}</CardTitle>
                  <CardDescription className="text-xs line-clamp-3">
                    {p.objective}
                  </CardDescription>
                </CardHeader>
                <CardContent className="mt-auto pt-0">
                  <Link href={`/practicals/${p.slug}`} prefetch={false}>
                    <Button variant="outline" size="sm" className="w-full justify-between">
                      <span className="inline-flex items-center gap-1.5">
                        <FlaskConical className="h-3.5 w-3.5 text-[var(--color-teal-700)]" />
                        Open 12-Step Practical
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </AppShell>
  );
}
