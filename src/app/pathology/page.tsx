import type { Metadata } from "next";
import { SubjectOverviewView } from "@/components/subjects/subject-overview-view";
import { SUBJECTS } from "@/lib/academic-config";
import { getSubjectTopics } from "@/services/content-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pathology — IMP-First Learning Module",
  description:
    "General Pathology, Haematology, and Systemic Pathology structured around the Pathology IMPs PDF and Ramadas Nayak (4th Edition).",
};

export default async function PathologyPage() {
  const { topics } = await getSubjectTopics("pathology");
  return <SubjectOverviewView subject={SUBJECTS.pathology} dbTopics={topics} />;
}
