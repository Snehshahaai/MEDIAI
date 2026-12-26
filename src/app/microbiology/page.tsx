import type { Metadata } from "next";
import { SubjectOverviewView } from "@/components/subjects/subject-overview-view";
import { SUBJECTS } from "@/lib/academic-config";
import { getSubjectTopics } from "@/services/content-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Microbiology — IMP-First Learning Module",
  description:
    "General Microbiology, Immunology, Hospital Infection Control, and Systemic/Clinical Microbiology structured around Apurba S Sastry (3rd Edition).",
};

export default async function MicrobiologyPage() {
  const { topics } = await getSubjectTopics("microbiology");
  return <SubjectOverviewView subject={SUBJECTS.microbiology} dbTopics={topics} />;
}
