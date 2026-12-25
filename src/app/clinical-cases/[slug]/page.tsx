import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowLeft, GitBranch } from "lucide-react";
import { unstable_cache } from "next/cache";
import { AppShell } from "@/components/layout/app-shell";
import { CaseWorkflow, type WorkflowStep } from "@/components/clinical-cases/case-workflow";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { ACADEMIC_CACHE_TAG } from "@/services/content-service";

const getCaseBySlug = unstable_cache(
  async (slug: string) => {
    if (!isDatabaseConfigured()) return null;
    try {
      return await prisma.clinicalCase.findFirst({
        where: { slug, status: "PUBLISHED" },
        select: {
          id: true,
          slug: true,
          title: true,
          systemName: true,
          difficulty: true,
          patientProfile: true,
          chiefComplaints: true,
          historySummary: true,
          examinationFindings: true,
          labInvestigations: true,
          imagingFindings: true,
          workflowPrompts: true,
          expertExplanation: true,
          primarySubject: { select: { slug: true, name: true } },
          linkedTopics: {
            where: { topic: { reviewStatus: "PUBLISHED" } },
            select: {
              topic: {
                select: {
                  slug: true,
                  title: true,
                  chapter: { select: { unit: { select: { subject: { select: { slug: true, name: true } } } } } },
                },
              },
            },
          },
        },
      });
    } catch {
      return null;
    }
  },
  ["clinical-case-detail-v1"],
  { revalidate: 300, tags: [ACADEMIC_CACHE_TAG] }
);

export default async function ClinicalCaseDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!/^[a-z0-9][a-z0-9-]{0,160}$/i.test(slug)) notFound();
  const c = await getCaseBySlug(slug.toLowerCase());
  if (!c) notFound();

  const profile = c.patientProfile as { label?: string; age?: string; sex?: string; occupation?: string };
  const exam = Array.isArray(c.examinationFindings)
    ? (c.examinationFindings as { label: string; value: string }[])
    : [];
  const labs = Array.isArray(c.labInvestigations)
    ? (c.labInvestigations as { test: string; result: string; flag?: string }[])
    : [];
  const steps = Array.isArray(c.workflowPrompts)
    ? (c.workflowPrompts as unknown as WorkflowStep[])
    : [];
  const subjKey = c.primarySubject.slug.toLowerCase() as
    | "pathology"
    | "pharmacology"
    | "microbiology";

  return (
    <AppShell
      title={c.title}
      subtitle={`${profile.label ?? "Fictional Patient"} · ${profile.age ?? ""} ${profile.sex ?? ""} (${profile.occupation ?? ""})`}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Clinical Cases", href: "/clinical-cases" },
        { label: c.title },
      ]}
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant={subjKey}>{c.primarySubject.name}</Badge>
          <Badge variant="outline">{c.systemName}</Badge>
          <Badge variant="secondary">{c.difficulty.replace("_", " ")}</Badge>
          <Badge variant="warning">
            <AlertTriangle className="h-3 w-3" />
            Educational Simulation
          </Badge>
        </div>

        <Link href="/clinical-cases">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-3.5 w-3.5" />
            All Cases
          </Button>
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Chart Summary */}
        <aside className="lg:col-span-4 space-y-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Chief Complaints &amp; History</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
              <p>{c.chiefComplaints}</p>
              <p className="border-t border-[var(--color-border)] pt-2">{c.historySummary}</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Examination Findings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs">
              {exam.map((e) => (
                <div key={e.label} className="rounded-md bg-[var(--color-canvas)] px-2.5 py-2">
                  <p className="font-semibold text-[var(--color-ink)]">{e.label}</p>
                  <p className="text-[var(--color-ink-secondary)]">{e.value}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Simulated Lab Panel</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-xs">
              {labs.map((l) => (
                <div key={l.test} className="flex items-start justify-between gap-2 rounded-md border border-[var(--color-border)] bg-[var(--color-canvas)] p-2">
                  <div>
                    <p className="font-semibold text-[var(--color-ink)]">{l.test}</p>
                    <p className="text-[var(--color-ink-secondary)]">{l.result}</p>
                  </div>
                  {l.flag && l.flag !== "NORMAL" && (
                    <Badge variant={l.flag === "LOW" ? "pathology" : l.flag === "HIGH" ? "warning" : "teal"}>
                      {l.flag}
                    </Badge>
                  )}
                </div>
              ))}
              {c.imagingFindings && (
                <p className="border-t border-[var(--color-border)] pt-2 text-[var(--color-ink-secondary)]">
                  <strong className="text-[var(--color-ink)]">Imaging / Key Note:</strong>{" "}
                  {c.imagingFindings}
                </p>
              )}
            </CardContent>
          </Card>

          {c.linkedTopics.length > 0 && (
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm flex items-center gap-1.5">
                  <GitBranch className="h-4 w-4 text-[var(--color-teal-700)]" />
                  Linked IMP Topics
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-1.5">
                {c.linkedTopics.map(({ topic }) => {
                  const s = topic.chapter.unit.subject.slug.toLowerCase();
                  return (
                    <Link
                      key={topic.slug}
                      href={`/${s}/${topic.slug}`}
                      prefetch={false}
                      className="flex items-center justify-between gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-canvas)] px-2.5 py-2 text-xs hover:border-[var(--color-border-strong)]"
                    >
                      <span className="truncate font-medium text-[var(--color-ink)]">{topic.title}</span>
                      <Badge variant="outline">{topic.chapter.unit.subject.name}</Badge>
                    </Link>
                  );
                })}
              </CardContent>
            </Card>
          )}
        </aside>

        {/* Right Interactive 8-Step Reasoning Workflow */}
        <div className="lg:col-span-8">
          <CaseWorkflow
            caseId={c.id}
            steps={steps}
            expertExplanation={c.expertExplanation}
          />
        </div>
      </div>
    </AppShell>
  );
}
