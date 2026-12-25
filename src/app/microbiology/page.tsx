import type { Metadata } from "next";
import { SubjectOverviewView } from "@/components/subjects/subject-overview-view";
import { SUBJECTS } from "@/lib/academic-config";
import { getSubjectTopics } from "@/services/content-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Microbiology — IMP-First Learning Module",
  description:
    "General Microbiology, Immunology, Systemic Bacteriology, Virology, Mycology, Parasitology, and Clinical Microbiology.",
};

export default async function MicrobiologyPage() {
  const { topics } = await getSubjectTopics("microbiology");
  return <SubjectOverviewView subject={SUBJECTS.microbiology} dbTopics={topics} />;
}
