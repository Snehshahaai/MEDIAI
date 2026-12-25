import { notFound } from "next/navigation";
import { TopicLessonLayout } from "@/components/learning/topic-lesson-layout";
import { SUBJECTS } from "@/lib/academic-config";
import { getTopicDetailBySlug } from "@/services/content-service";

export const dynamic = "force-dynamic";

export default async function MicrobiologyTopicPage({
  params,
}: {
  params: Promise<{ topicSlug: string }>;
}) {
  const { topicSlug } = await params;
  const topic = await getTopicDetailBySlug("microbiology", topicSlug);
  if (!topic) notFound();
  return <TopicLessonLayout subject={SUBJECTS.microbiology} topic={topic} />;
}
