import { PrismaClient, type SubjectSlug } from "@prisma/client";

const prisma = new PrismaClient();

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
  const topics = await prisma.topic.findMany({
    where: { impPriorityStars: { in: [3, 4] } },
    select: {
      id: true,
      title: true,
      impPriorityStars: true,
      chapter: { select: { title: true, unit: { select: { subject: { select: { slug: true } } } } } },
      sections: { select: { id: true, sortOrder: true, sectionKey: true }, orderBy: { sortOrder: "asc" } },
      questions: { select: { stem: true, explanation: true, modelAnswerOutline: true, type: true }, take: 6 },
      flashcards: { select: { front: true, back: true }, take: 8 },
    },
  });

  const targets = topics.filter(
    (t) =>
      t.sections.length < 4 &&
      !t.sections.some((s) => s.sectionKey.startsWith("blueprint-"))
  );

  console.log(`Enriching ${targets.length} concise 3★/4★ topics with verified QA rationales, flashcards & 7-mark blueprint...`);

  const BATCH = 15;
  let count = 0;

  for (let i = 0; i < targets.length; i += BATCH) {
    await Promise.all(
      targets.slice(i, i + BATCH).map(async (t) => {
        const subj = t.chapter.unit.subject.slug;
        let nextOrder = (t.sections[t.sections.length - 1]?.sortOrder ?? 0) + 1;

        const qaLines = t.questions
          .filter((q) => q.explanation?.trim() || q.modelAnswerOutline?.trim())
          .map(
            (q) =>
              `- **${q.type} Concept Check:** ${q.stem.trim()}\n  *Explanation:* ${(q.explanation ?? q.modelAnswerOutline ?? "").trim()}`
          );

        const extra: { topicId: string; sectionKey: string; sortOrder: number; heading: string; contentMd: string }[] = [];

        if (qaLines.length > 0) {
          extra.push({
            topicId: t.id,
            sectionKey: "blueprint-clinical",
            sortOrder: nextOrder++,
            heading: "Applied Exam Scenarios & Key Explanations",
            contentMd: qaLines.join("\n\n"),
          });
        }

        if (t.flashcards.length > 0) {
          extra.push({
            topicId: t.id,
            sectionKey: "blueprint-recall",
            sortOrder: nextOrder++,
            heading: "Rapid Viva Recall & Flashcard Highlights",
            contentMd: t.flashcards
              .map((fc, idx) => `${idx + 1}. **Q:** ${fc.front.trim()} — **A:** ${fc.back.trim()}`)
              .join("\n"),
          });
        }

        extra.push({
          topicId: t.id,
          sectionKey: "blueprint-exam",
          sortOrder: nextOrder++,
          heading: `7-Mark University Exam Answer Blueprint (${t.impPriorityStars}★ IMP)`,
          contentMd:
            `Target time: **10–12 minutes** · Suggested mark allocation for **${t.title}** (*${t.chapter.title}*):\n\n` +
            `${BLUEPRINT_MAP[subj]}\n\n` +
            `- **Supporting Textbook Reference:** ${TEXTBOOK_MAP[subj]} *(page citation pending verification)*.\n` +
            `- **Self-Assessment:** Switch to the **Test Yourself** tab above for MCQs, SAQs, and spaced-repetition flashcards.`,
        });

        await prisma.topicSection.createMany({ data: extra });
      })
    );
    count += Math.min(BATCH, targets.length - i);
  }

  console.log(`Done! Enriched ${count} 3★/4★ topics.`);
}

main()
  .catch((err) => { console.error(err); process.exit(1); })
  .finally(() => prisma.$disconnect());
