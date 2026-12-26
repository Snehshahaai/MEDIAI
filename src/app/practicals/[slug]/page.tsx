import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, AlertTriangle, Sparkles } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { PracticalStepsChecklist } from "@/components/laboratory/practical-steps-checklist";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getPracticalBySlug(slug: string) {
  if (!isDatabaseConfigured()) return null;
  try {
    return await prisma.practical.findFirst({
      where: { slug, status: "PUBLISHED" },
      select: {
        slug: true,
        title: true,
        objective: true,
        introduction: true,
        principle: true,
        requirements: true,
        precautions: true,
        interpretationGuide: true,
        subject: { select: { name: true, slug: true } },
        steps: {
          select: {
            id: true,
            stepNumber: true,
            title: true,
            instruction: true,
            observationNote: true,
          },
          orderBy: { stepNumber: "asc" },
        },
      },
    });
  } catch {
    return null;
  }
}

export default async function PracticalDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!/^[a-z0-9][a-z0-9-]{0,160}$/i.test(slug)) notFound();
  const practical = await getPracticalBySlug(slug.toLowerCase());
  if (!practical) notFound();

  const subjKey = practical.subject.slug.toLowerCase() as
    | "pathology"
    | "pharmacology"
    | "microbiology";
  const reqList = Array.isArray(practical.requirements)
    ? (practical.requirements as string[])
    : [];

  const simLink =
    slug.includes("anaemia") ||
    slug.includes("rbc-count") ||
    slug.includes("hemoglobin") ||
    slug.includes("reticulocyte") ||
    slug.includes("blood-banking") ||
    slug.includes("esr")
      ? "/practicals?lab=anaemia"
      : slug.includes("prescription") ||
        slug.includes("adr") ||
        slug.includes("antimicrobial-stewardship")
      ? "/practicals?lab=rx"
      : slug.includes("ast")
      ? "/practicals?lab=ast"
      : slug.includes("dose-response")
      ? "/interactive?tool=drc"
      : slug.includes("pk-dose") || slug.includes("routes")
      ? "/interactive?tool=pk"
      : slug.includes("staining") ||
        slug.includes("culture") ||
        slug.includes("biochemical") ||
        slug.includes("parasitology")
      ? "/interactive?tool=gram"
      : slug.includes("hand-hygiene") ||
        slug.includes("ppe") ||
        slug.includes("bmw") ||
        slug.includes("sterilisation")
      ? "/interactive?tool=bact3d"
      : "/interactive?tool=cell";

  return (
    <AppShell
      title={practical.title}
      subtitle={practical.objective}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Virtual Lab", href: "/practicals" },
        { label: practical.title },
      ]}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={subjKey}>{practical.subject.name}</Badge>
          <Badge variant="outline">12-Step Practical</Badge>
          <Badge variant="warning">
            <AlertTriangle className="h-3 w-3" />
            Virtual Simulation
          </Badge>
        </div>

        <div className="flex gap-2">
          <Link href={simLink}>
            <Button variant="primary" size="sm">
              <Sparkles className="h-3.5 w-3.5" />
              Launch Interactive Bench
            </Button>
          </Link>
          <Link href="/practicals">
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-3.5 w-3.5" />
              All Practicals
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <PracticalStepsChecklist steps={practical.steps} />
        </div>

        <aside className="lg:col-span-4 space-y-4">
          {practical.principle && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Core Principle</CardTitle>
              </CardHeader>
              <CardContent className="text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                {practical.principle}
              </CardContent>
            </Card>
          )}
          {reqList.length > 0 && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Requirements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5 text-xs text-[var(--color-ink-secondary)]">
                {reqList.map((r) => (
                  <p key={r} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-teal-600)]" />
                    {r}
                  </p>
                ))}
              </CardContent>
            </Card>
          )}
          {practical.interpretationGuide && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Interpretation Guide</CardTitle>
              </CardHeader>
              <CardContent className="text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                {practical.interpretationGuide}
              </CardContent>
            </Card>
          )}
          {practical.precautions && (
            <Card className="border-amber-200 bg-[var(--color-warning-soft)]/50">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm text-[var(--color-warning)]">Precautions</CardTitle>
              </CardHeader>
              <CardContent className="text-xs leading-relaxed text-[var(--color-ink-secondary)]">
                {practical.precautions}
              </CardContent>
            </Card>
          )}
        </aside>
      </div>
    </AppShell>
  );
}
