import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { AiTutorChat } from "@/components/ai-tutor/ai-tutor-chat";
import { getImpCoverageSummary } from "@/services/content-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "AI Medical Learning Assistant",
  description:
    "Source-grounded RAG tutor backed by published MBBS IMP lessons in Supabase.",
};

export default async function AiTutorPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const initialQuery = typeof q === "string" ? q.slice(0, 400) : "";
  const llmConfigured = Boolean(
    process.env.LLM_API_KEY && process.env.LLM_API_KEY.trim().length > 0
  );
  const coverage = await getImpCoverageSummary();
  const publishedCount = coverage.subjects.reduce(
    (sum, s) => sum + s.completedLessons,
    0
  );

  return (
    <AppShell
      title="AI Medical Learning Assistant"
      subtitle={`Source-grounded Retrieval-Augmented Generation (RAG) tutor searching ${publishedCount} published lesson${publishedCount === 1 ? "" : "s"} in the MedLearn 2.0 catalog.`}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "AI Tutor" }]}
    >
      <AiTutorChat
        llmConfigured={llmConfigured}
        publishedCount={publishedCount}
        initialQuery={initialQuery}
      />
    </AppShell>
  );
}
