import type { Metadata } from "next";
import { SubjectOverviewView } from "@/components/subjects/subject-overview-view";
import { SUBJECTS } from "@/lib/academic-config";
import { getSubjectTopics } from "@/services/content-service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Pharmacology — IMP-First Learning Module",
  description:
    "General, Autonomic, Cardiovascular, Autocoids/RS/GI, CNS, Endocrine, and Antimicrobial Pharmacology structured around KD Tripathi (10th Edition).",
};

export default async function PharmacologyPage() {
  const { topics } = await getSubjectTopics("pharmacology");
  return <SubjectOverviewView subject={SUBJECTS.pharmacology} dbTopics={topics} />;
}
