import type { Metadata } from "next";
import { AlertTriangle } from "lucide-react";
import { unstable_cache } from "next/cache";
import { AppShell } from "@/components/layout/app-shell";
import { CaseLibraryGrid, type CaseCardItem } from "@/components/clinical-cases/case-library-grid";
import { CrossSubjectShowcase } from "@/components/landing/cross-subject-showcase";
import { Badge } from "@/components/ui/badge";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { ACADEMIC_CACHE_TAG } from "@/services/content-service";

export const metadata: Metadata = {
  title: "Clinical Case Study Centre",
  description:
    "Cross-subject fictional 8-step clinical reasoning cases linking Pathology, Pharmacology, and Microbiology.",
};

const getPublishedCases = unstable_cache(
  async (): Promise<CaseCardItem[]> => {
    if (!isDatabaseConfigured()) return [];
    try {
      const rows = await prisma.clinicalCase.findMany({
        where: { status: "PUBLISHED" },
        select: {
          slug: true,
          title: true,
          systemName: true,
          difficulty: true,
          chiefComplaints: true,
          primarySubject: { select: { slug: true, name: true } },
          _count: { select: { linkedTopics: true } },
        },
        orderBy: [{ createdAt: "asc" }],
      });
      return rows.map((r) => ({
        slug: r.slug,
        title: r.title,
        systemName: r.systemName,
        difficulty: r.difficulty,
        subjectSlug: r.primarySubject.slug.toLowerCase() as CaseCardItem["subjectSlug"],
        subjectName: r.primarySubject.name,
        chiefComplaints: r.chiefComplaints,
        linkedTopicCount: r._count.linkedTopics,
      }));
    } catch {
      return [];
    }
  },
  ["published-cases-v1"],
  { revalidate: 300, tags: [ACADEMIC_CACHE_TAG] }
);

export default async function ClinicalCasesPage() {
  const cases = await getPublishedCases();

  return (
    <AppShell
      title="Clinical Case Study Centre"
      subtitle="Interactive 8-step fictional patient scenarios connecting Pathology, Microbiology, and Pharmacology into unified clinical reasoning."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Clinical Cases" }]}
    >
      <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-[var(--color-warning-soft)] p-4 text-xs leading-relaxed text-[var(--color-warning)]">
        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
        <p>
          <strong>Fictional Educational Cases Only:</strong> All clinical scenarios are simulated teaching exercises — never real patient records or individual medical advice.
        </p>
      </div>

      <section className="mb-10">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-[var(--color-navy-900)] dark:text-white">
            Interactive Case Library ({cases.length})
          </h2>
          <Badge variant="success">Live Supabase</Badge>
        </div>
        <CaseLibraryGrid cases={cases} />
      </section>

      <section>
        <h2 className="font-display text-lg font-bold text-[var(--color-navy-900)] dark:text-white mb-3">
          Cross-Subject Knowledge Graph Examples
        </h2>
        <CrossSubjectShowcase />
      </section>
    </AppShell>
  );
}
