import type { Metadata } from "next";
import { ShieldAlert, ListChecks, FileText, Microscope, Pill, Bug } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { ExaminationHub } from "@/components/examination/examination-hub";
import { Card, CardContent } from "@/components/ui/card";
import { getQuestionBankSummary } from "@/services/exam-service";

export const metadata: Metadata = {
  title: "Examination Centre",
  description:
    "Timed mock examinations and filterable MBBS Question Bank covering Pathology, Pharmacology, and Microbiology.",
};

export default async function ExaminationsPage() {
  const summary = await getQuestionBankSummary();

  return (
    <AppShell
      title="Examination Centre & Question Bank"
      subtitle="Timed mock tests, mark-for-review navigation, subject analytics, and filterable MCQ/SAQ practice powered directly by your Supabase question bank."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Examinations" }]}
    >
      <div className="mb-5 flex items-start gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-navy-50)] p-4 text-xs leading-relaxed text-[var(--color-ink-secondary)]">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-teal-600)]" />
        <p>
          <strong>Question Provenance Guarantee:</strong> All practice questions are labelled <em>MedLearn Original Practice</em> and are never represented as official university or previous-year questions unless provenance is independently verified.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5 mb-6">
        <MiniStat icon={ListChecks} label="Total Questions" value={summary.total} />
        <MiniStat icon={FileText} label="MCQs / SAQs" value={`${summary.mcqCount} / ${summary.saqCount}`} />
        <MiniStat icon={Microscope} label="Pathology" value={summary.bySubject.PATHOLOGY} />
        <MiniStat icon={Pill} label="Pharmacology" value={summary.bySubject.PHARMACOLOGY} />
        <MiniStat icon={Bug} label="Microbiology" value={summary.bySubject.MICROBIOLOGY} />
      </div>

      <ExaminationHub />
    </AppShell>
  );
}

function MiniStat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number | string;
}) {
  return (
    <Card>
      <CardContent className="p-3.5">
        <div className="flex items-center justify-between text-[11px] text-[var(--color-ink-muted)]">
          <span>{label}</span>
          <Icon className="h-3.5 w-3.5 text-[var(--color-teal-700)]" />
        </div>
        <p className="mt-1 font-display text-xl font-bold text-[var(--color-navy-900)] dark:text-white">
          {value}
        </p>
      </CardContent>
    </Card>
  );
}
