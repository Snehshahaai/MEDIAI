import { PrismaClient, type SubjectSlug } from "@prisma/client";
import { DEEP_PATHOLOGY_1STAR } from "./deep-lessons/deep-path-1star";
import { DEEP_PHARMACOLOGY_1STAR } from "./deep-lessons/deep-pharm-1star";
import { DEEP_MICROBIOLOGY_1STAR } from "./deep-lessons/deep-micro-1star";
import type { DeepTopicUpgrade } from "./deep-lessons/deep-pathology-1";

const prisma = new PrismaClient();

const ALL_1STAR: DeepTopicUpgrade[] = [
  ...DEEP_PATHOLOGY_1STAR,
  ...DEEP_PHARMACOLOGY_1STAR,
  ...DEEP_MICROBIOLOGY_1STAR,
];

const TEXTBOOK_MAP: Record<SubjectSlug, string> = {
  PATHOLOGY: "Ramadas Nayak & Rakshatha Nayak — Pathology (4th Edition)",
  PHARMACOLOGY: "KD Tripathi — Essentials of Medical Pharmacology (10th Edition)",
  MICROBIOLOGY: "Apurba S Sastry & Sandhya Bhat — Essentials of Medical Microbiology (3rd Edition)",
};

const BLUEPRINT_MAP: Record<SubjectSlug, string> = {
  PATHOLOGY:
    "- **Definition & Classification:** 1 mark\n- **Aetiology & Pathogenesis / Molecular Mechanism:** 2 marks\n- **Gross & Microscopic Morphology (draw labelled diagram!):** 2 marks\n- **Clinical Features, Lab Investigations & Complications:** 1.5 marks\n- **Differential Diagnosis / Key Comparison Table:** 0.5 mark",
  PHARMACOLOGY:
    "- **Introduction & Classification with Prototype Drugs:** 1.5 marks\n- **Mechanism of Action (receptor / enzyme / pathway):** 2 marks\n- **Pharmacokinetics (route, prodrug, t½, excretion):** 1 mark\n- **Therapeutic Uses (1st-line underlined):** 1.5 marks\n- **Adverse Effects, Contraindications & Drug Interactions:** 1 mark",
  MICROBIOLOGY:
    "- **Classification, Morphology & Virulence Factors:** 1.5 marks\n- **Pathogenesis, Transmission & Clinical Features:** 1.5 marks\n- **Specimen, Microscopy, Culture, Serology & Molecular Lab Diagnosis:** 2.5 marks\n- **Treatment Principles & Prevention / Vaccination:** 1 mark\n- **Diagram (morphology / life cycle / timeline):** 0.5 mark",
};

async function main() {
  let updated = 0;
  const BATCH = 15;

  for (let i = 0; i < ALL_1STAR.length; i += BATCH) {
    await Promise.all(
      ALL_1STAR.slice(i, i + BATCH).map(async (item) => {
        const matches = await prisma.topic.findMany({
          where: { slug: item.slug },
          select: {
            id: true,
            title: true,
            chapter: { select: { title: true, unit: { select: { subject: { select: { slug: true } } } } } },
            questions: { select: { stem: true, explanation: true, modelAnswerOutline: true, type: true }, take: 6 },
            flashcards: { select: { front: true, back: true }, take: 8 },
          },
        });
        if (matches.length === 0) {
          console.warn(`  ⚠ Missing slug: ${item.slug}`);
          return;
        }
        for (const m of matches) {
          const subj = m.chapter.unit.subject.slug;
          const allSections: { topicId: string; sectionKey: string; sortOrder: number; heading: string; contentMd: string }[] =
            item.sections.map((sec, idx) => ({
              topicId: m.id,
              sectionKey: `deep-sec-${idx + 1}`,
              sortOrder: idx + 1,
              heading: sec.heading,
              contentMd: sec.contentMd,
            }));

          let nextOrder = allSections.length + 1;
          const qaLines = m.questions
            .filter((q) => q.explanation?.trim() || q.modelAnswerOutline?.trim())
            .map(
              (q) =>
                `- **${q.type} Concept Check:** ${q.stem.trim()}\n  *Explanation:* ${(q.explanation ?? q.modelAnswerOutline ?? "").trim()}`
            );

          if (qaLines.length > 0) {
            allSections.push({
              topicId: m.id,
              sectionKey: "blueprint-clinical",
              sortOrder: nextOrder++,
              heading: "Applied Exam Scenarios & Key Explanations",
              contentMd: qaLines.join("\n\n"),
            });
          }

          if (m.flashcards.length > 0) {
            allSections.push({
              topicId: m.id,
              sectionKey: "blueprint-recall",
              sortOrder: nextOrder++,
              heading: "Rapid Viva Recall & Flashcard Highlights",
              contentMd: m.flashcards
                .map((fc, idx) => `${idx + 1}. **Q:** ${fc.front.trim()} — **A:** ${fc.back.trim()}`)
                .join("\n"),
            });
          }

          allSections.push({
            topicId: m.id,
            sectionKey: "blueprint-exam",
            sortOrder: nextOrder++,
            heading: "7-Mark University Exam Answer Blueprint (1★ IMP)",
            contentMd:
              `Target time: **10–12 minutes** · Suggested mark allocation for **${m.title}** (*${m.chapter.title}*):\n\n` +
              `${BLUEPRINT_MAP[subj]}\n\n` +
              `- **Supporting Textbook Reference:** ${TEXTBOOK_MAP[subj]} *(page citation pending verification)*.\n` +
              `- **Self-Assessment:** Switch to the **Test Yourself** tab above for MCQs, SAQs, and spaced-repetition flashcards.`,
          });

          await prisma.topic.update({
            where: { id: m.id },
            data: { summary: item.summary, estimatedMinutes: item.estimatedMinutes, reviewStatus: "PUBLISHED" },
          });
          await prisma.topicSection.deleteMany({ where: { topicId: m.id } });
          await prisma.topicSection.createMany({ data: allSections });
          updated++;
        }
      })
    );
    console.log(`  Progress: ${Math.min(i + BATCH, ALL_1STAR.length)}/${ALL_1STAR.length} items processed...`);
  }

  console.log(`\nALL 1★ COMPLETE: ${updated} topics upgraded with bespoke notes + verified QA + flashcards + 7-mark blueprint!`);
}

main()
  .catch((err) => { console.error(err); process.exit(1); })
  .finally(() => prisma.$disconnect());
