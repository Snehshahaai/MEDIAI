-- ─────────────────────────────────────────────────────────────
-- MedLearn 2.0 — Supabase Row-Level Security (RLS) Complete Baseline
-- Run in Supabase SQL Editor during production hardening.
-- Prisma connects via the server-side Postgres role (bypassing RLS
-- as owner/service role). Enabling RLS blocks ALL unintended exposure
-- through Supabase's public PostgREST / anon Data API.
-- ─────────────────────────────────────────────────────────────

-- 1. Lock down ALL private user, auth, token, embedding & admin tables (deny-by-default)
ALTER TABLE "User" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Account" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Session" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "VerificationToken" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LearningProgress" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "StudySession" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "QuizAttempt" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "StudentAnswer" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PracticalAttempt" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "CaseAttempt" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "RevisionSchedule" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Bookmark" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "StudyPlan" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "AIConversation" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ContentRevisionLog" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ImportantTopic" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ContentEmbedding" ENABLE ROW LEVEL SECURITY;

-- Note: With RLS enabled and NO permissive policies for `anon` / `authenticated`
-- PostgREST roles, zero rows are exposed publicly. All app reads/writes flow
-- exclusively through server-side Next.js handlers authenticated by Auth.js.

-- 2. Enable RLS on academic tables & allow public SELECT strictly for PUBLISHED rows
ALTER TABLE "Subject" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Unit" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Chapter" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Topic" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "TopicSection" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "SourceReference" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "TopicRelation" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Diagram" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Question" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "QuestionOption" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Flashcard" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "Practical" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "PracticalStep" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ClinicalCase" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "ClinicalCaseTopic" ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "public_read_subjects" ON "Subject";
CREATE POLICY "public_read_subjects" ON "Subject" FOR SELECT USING (true);

DROP POLICY IF EXISTS "public_read_units" ON "Unit";
CREATE POLICY "public_read_units" ON "Unit" FOR SELECT USING (true);

DROP POLICY IF EXISTS "public_read_chapters" ON "Chapter";
CREATE POLICY "public_read_chapters" ON "Chapter" FOR SELECT USING (true);

DROP POLICY IF EXISTS "public_read_published_topics" ON "Topic";
CREATE POLICY "public_read_published_topics" ON "Topic"
  FOR SELECT USING ("reviewStatus" = 'PUBLISHED');

DROP POLICY IF EXISTS "public_read_published_sections" ON "TopicSection";
CREATE POLICY "public_read_published_sections" ON "TopicSection"
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM "Topic" t
      WHERE t.id = "TopicSection"."topicId" AND t."reviewStatus" = 'PUBLISHED'
    )
  );

DROP POLICY IF EXISTS "public_read_published_refs" ON "SourceReference";
CREATE POLICY "public_read_published_refs" ON "SourceReference"
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM "Topic" t
      WHERE t.id = "SourceReference"."topicId" AND t."reviewStatus" = 'PUBLISHED'
    )
  );

DROP POLICY IF EXISTS "public_read_published_relations" ON "TopicRelation";
CREATE POLICY "public_read_published_relations" ON "TopicRelation"
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM "Topic" s
      WHERE s.id = "TopicRelation"."sourceTopicId" AND s."reviewStatus" = 'PUBLISHED'
    )
    AND EXISTS (
      SELECT 1 FROM "Topic" dst
      WHERE dst.id = "TopicRelation"."targetTopicId" AND dst."reviewStatus" = 'PUBLISHED'
    )
  );

DROP POLICY IF EXISTS "public_read_published_diagrams" ON "Diagram";
CREATE POLICY "public_read_published_diagrams" ON "Diagram"
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM "Topic" t
      WHERE t.id = "Diagram"."topicId" AND t."reviewStatus" = 'PUBLISHED'
    )
  );

DROP POLICY IF EXISTS "public_read_published_questions" ON "Question";
CREATE POLICY "public_read_published_questions" ON "Question"
  FOR SELECT USING (status = 'PUBLISHED');

DROP POLICY IF EXISTS "public_read_published_flashcards" ON "Flashcard";
CREATE POLICY "public_read_published_flashcards" ON "Flashcard"
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM "Topic" t
      WHERE t.id = "Flashcard"."topicId" AND t."reviewStatus" = 'PUBLISHED'
    )
  );

DROP POLICY IF EXISTS "public_read_published_practicals" ON "Practical";
CREATE POLICY "public_read_published_practicals" ON "Practical"
  FOR SELECT USING (status = 'PUBLISHED');

DROP POLICY IF EXISTS "public_read_published_practical_steps" ON "PracticalStep";
CREATE POLICY "public_read_published_practical_steps" ON "PracticalStep"
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM "Practical" p
      WHERE p.id = "PracticalStep"."practicalId" AND p.status = 'PUBLISHED'
    )
  );

DROP POLICY IF EXISTS "public_read_published_cases" ON "ClinicalCase";
CREATE POLICY "public_read_published_cases" ON "ClinicalCase"
  FOR SELECT USING (status = 'PUBLISHED');

DROP POLICY IF EXISTS "public_read_published_case_topics" ON "ClinicalCaseTopic";
CREATE POLICY "public_read_published_case_topics" ON "ClinicalCaseTopic"
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM "ClinicalCase" c
      WHERE c.id = "ClinicalCaseTopic"."caseId" AND c.status = 'PUBLISHED'
    )
    AND EXISTS (
      SELECT 1 FROM "Topic" t
      WHERE t.id = "ClinicalCaseTopic"."topicId" AND t."reviewStatus" = 'PUBLISHED'
    )
  );

-- QuestionOption intentionally has NO public SELECT policy so answer keys
-- (`isCorrect`) cannot be dumped directly through PostgREST.
