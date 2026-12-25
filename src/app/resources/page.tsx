import type { Metadata } from "next";
import { FileText, CheckCircle2, AlertCircle, Search, Terminal, Database } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GlobalSearchPanel } from "@/components/shared/global-search-panel";
import { SUBJECT_LIST } from "@/lib/academic-config";
import { getImpCoverageSummary } from "@/services/content-service";
import { getSourceFilesStatus } from "@/services/source-status-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Learning Resources & IMP Coverage",
  description:
    "Primary IMP documents, supporting textbooks, live global search, and IMP coverage verification matrix.",
};

function formatFileSize(bytes: number | null): string {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export default async function ResourcesPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const initialQuery = params.q ?? "";
  const [coverage, sourceFiles] = await Promise.all([
    getImpCoverageSummary(),
    Promise.resolve(getSourceFilesStatus()),
  ]);

  const presentCount = sourceFiles.filter((f) => f.present).length;

  return (
    <AppShell
      title="Learning Resources & IMP Coverage"
      subtitle="Traceable academic sources, API-backed global search, live PDF ingestion status, and the IMP coverage validation matrix."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
    >
      {/* Global Search Box */}
      <Card className="mb-8">
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-[var(--color-teal-700)]" />
            <CardTitle>Global Academic Search</CardTitle>
          </div>
          <CardDescription>
            Powered by <code className="font-mono text-[11px]">/api/search</code> — automatically uses live PostgreSQL records once imported, or falls back clearly to the configured syllabus index.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <GlobalSearchPanel initialQuery={initialQuery} />
        </CardContent>
      </Card>

      {/* IMP Coverage Dashboard */}
      <section id="imp-coverage" className="mb-8 scroll-mt-20">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--color-navy-900)] dark:text-white">
              IMP Coverage Validation Dashboard
            </h2>
            <p className="text-xs text-[var(--color-ink-muted)]">
              A topic is never marked complete until educational content, verified citations, and academic review are finished.
            </p>
          </div>
          <Badge
            variant={
              coverage.sourceMode === "POSTGRES_LIVE"
                ? "success"
                : coverage.sourceMode === "EXTRACTED_MANIFESTS"
                ? "teal"
                : "warning"
            }
          >
            <Database className="h-3 w-3" />
            {coverage.sourceMode === "POSTGRES_LIVE"
              ? "Live PostgreSQL Metrics"
              : coverage.sourceMode === "EXTRACTED_MANIFESTS"
              ? `Live Extracted Manifests (${coverage.subjects.reduce((s, r) => s + r.totalExtracted, 0)} IMPs)`
              : "Catalog Baseline"}
          </Badge>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-[var(--color-border)] bg-[var(--color-canvas)] text-xs font-semibold uppercase tracking-wide text-[var(--color-ink-muted)]">
              <tr>
                <th className="px-4 py-3">Subject</th>
                <th className="px-4 py-3">Extracted</th>
                <th className="px-4 py-3">Mapped</th>
                <th className="px-4 py-3">Completed</th>
                <th className="px-4 py-3">Diagrams</th>
                <th className="px-4 py-3">Practicals</th>
                <th className="px-4 py-3">Questions</th>
                <th className="px-4 py-3">Pending Review</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--color-border)]">
              {coverage.subjects.map((row) => (
                <tr key={row.subject} className="hover:bg-[var(--color-canvas)]/60">
                  <td className="px-4 py-3.5">
                    <p className="font-semibold text-[var(--color-ink)]">{row.label}</p>
                    <p className="text-xs text-[var(--color-ink-muted)]">
                      {row.supportingTextbook}
                    </p>
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs">{row.totalExtracted}</td>
                  <td className="px-4 py-3.5 font-mono text-xs">{row.mappedToTextbooks}</td>
                  <td className="px-4 py-3.5 font-mono text-xs">{row.completedLessons}</td>
                  <td className="px-4 py-3.5 font-mono text-xs">{row.withDiagrams}</td>
                  <td className="px-4 py-3.5 font-mono text-xs">{row.withPracticals}</td>
                  <td className="px-4 py-3.5 font-mono text-xs">{row.withQuestions}</td>
                  <td className="px-4 py-3.5 font-mono text-xs">{row.pendingVerification}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Live Source Files Status */}
      <section className="mb-8">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--color-navy-900)] dark:text-white">
              Authoritative Source Documents ({presentCount} / {sourceFiles.length} Present)
            </h2>
            <p className="text-xs text-[var(--color-ink-muted)]">
              Live filesystem check against <code className="font-mono">data/pdfs/</code> and <code className="font-mono">data/extracted/</code>.
            </p>
          </div>
          <Badge variant={presentCount === sourceFiles.length ? "success" : "warning"}>
            {presentCount === sourceFiles.length ? (
              <CheckCircle2 className="h-3 w-3" />
            ) : (
              <AlertCircle className="h-3 w-3" />
            )}
            {presentCount} of {sourceFiles.length} PDFs Detected
          </Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {sourceFiles.map((doc) => (
            <Card key={doc.id}>
              <CardHeader className="pb-2">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <Badge variant={doc.role === "PRIMARY_IMP" ? "teal" : "secondary"}>
                    {doc.role === "PRIMARY_IMP" ? "Primary IMP Source" : "Supporting Textbook"}
                  </Badge>
                  <Badge variant={doc.subject}>{doc.subject}</Badge>
                </div>
                <CardTitle className="text-base flex items-start gap-2">
                  <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-teal-700)]" />
                  <span>{doc.title}</span>
                </CardTitle>
                {doc.edition && (
                  <p className="text-xs font-medium text-[var(--color-ink-secondary)] pl-6">
                    {doc.edition}
                  </p>
                )}
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-[var(--color-canvas)] px-2.5 py-2 text-[11px] font-mono text-[var(--color-ink-muted)]">
                  <span>data/pdfs/{doc.expectedFilename}</span>
                  {doc.present ? (
                    <span className="font-sans font-semibold text-[var(--color-success)]">
                      FOUND {doc.sizeBytes ? `· ${formatFileSize(doc.sizeBytes)}` : ""}
                    </span>
                  ) : (
                    <span className="font-sans font-semibold text-[var(--color-warning)]">
                      MISSING
                    </span>
                  )}
                </div>

                {doc.manifestReady && (
                  <div className="flex items-center justify-between text-[11px] text-[var(--color-ink-secondary)]">
                    <span>
                      Manifest status:{" "}
                      <strong className="font-mono">{doc.manifestStatus}</strong>
                    </span>
                    <span className="font-semibold">
                      {doc.extractedCount}{" "}
                      {doc.role === "PRIMARY_IMP" ? "IMP items" : "headings"}
                    </span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Ingestion Pipeline CLI Guide */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[var(--color-teal-700)]" />
            <CardTitle>Academic Extraction &amp; Mapping Pipeline</CardTitle>
          </div>
          <CardDescription>
            For faculty administrators maintaining the source catalog from <code className="font-mono">data/pdfs/</code>:
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          <pre className="overflow-x-auto rounded-lg bg-[var(--color-navy-950)] p-4 font-mono text-xs leading-relaxed text-slate-200">
{`npm run ingest:check     # Verify which of the 6 PDFs are present
npm run ingest:extract   # Extract per-page text & flag scanned PDFs (REQUIRES_OCR)
npm run ingest:map       # Match IMP topics to textbook headings with confidence scores
npm run db:seed          # Seed 3 subjects & 16 IMP-first units (requires DATABASE_URL)
npm run ingest:import    # Idempotently import DRAFT topics & unverified citations`}
          </pre>
          <p className="text-xs leading-relaxed text-[var(--color-ink-secondary)]">
            <strong>Copyright &amp; Verification Guarantee:</strong> MedLearn 2.0 transforms concepts across{" "}
            {SUBJECT_LIST.map((s) => s.name).join(", ")} into original structured lessons and never copies full copyrighted textbook pages or invents page citations.
          </p>
        </CardContent>
      </Card>
    </AppShell>
  );
}
