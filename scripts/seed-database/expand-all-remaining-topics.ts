import { PrismaClient, type SubjectSlug } from "@prisma/client";

const prisma = new PrismaClient();

const SUPPORTING_TEXTBOOK: Record<SubjectSlug, string> = {
  PATHOLOGY: "Ramadas Nayak & Rakshatha Nayak — Exam Preparatory Manual for Undergraduates: Pathology (4th Edition)",
  PHARMACOLOGY: "KD Tripathi — Essentials of Medical Pharmacology (10th Edition)",
  MICROBIOLOGY: "Apurba S Sastry & Sandhya Bhat — Essentials of Medical Microbiology (3rd Edition)",
};

const EXAM_BLUEPRINT: Record<SubjectSlug, { headings: string; allocation: string; diagramTip: string; section2Title: string; section3Title: string; section4Title: string }> = {
  PATHOLOGY: {
    section2Title: "2. Core Pathology Concepts & Detailed Explanation",
    section3Title: "3. Pathogenesis, Morphology & Diagnostic Framework (7-Mark Structure)",
    section4Title: "4. Clinical Correlation, Investigations & Applied Practice Points",
    headings: "Definition & Classification → Aetiology & Risk Factors → Pathogenesis / Molecular Mechanism → Gross & Microscopic Morphology → Clinical Features & Investigations → Complications & Differential Diagnosis",
    allocation:
      "- **Definition, overview & classification:** 1 mark\n" +
      "- **Aetiology & pathogenesis / molecular mechanism:** 2 marks\n" +
      "- **Gross & microscopic morphology (draw labelled diagram!):** 2 marks\n" +
      "- **Clinical features, lab/biopsy investigations & complications:** 1.5 marks\n" +
      "- **Differential diagnosis / key comparison table:** 0.5 mark",
    diagramTip: "Sketch a clean labelled schematic (H&E microscopic features or pathogenesis flow arrows) and underline hallmark morphological terms.",
  },
  PHARMACOLOGY: {
    section2Title: "2. Core Pharmacology Concepts & Detailed Explanation",
    section3Title: "3. Classification, Mechanism of Action & Pharmacological Profile (7-Mark Structure)",
    section4Title: "4. Therapeutic Uses, Adverse Effects, Interactions & Clinical Correlation",
    headings: "Introduction & Chemical/Functional Classification → Prototype Drugs → Mechanism of Action → Pharmacokinetics (ADME) → Therapeutic Uses → Adverse Effects, Contraindications & Drug Interactions",
    allocation:
      "- **Introduction & structured classification with prototype drugs:** 1.5 marks\n" +
      "- **Mechanism of action (receptor / enzyme / ion-channel pathway):** 2 marks\n" +
      "- **Pharmacological actions & key pharmacokinetics (route, prodrug, t½, excretion):** 1 mark\n" +
      "- **Major therapeutic uses (first-line indications underlined):** 1.5 marks\n" +
      "- **Signature ADRs, absolute contraindications & clinically critical drug interactions:** 1 mark",
    diagramTip: "Draw a clean receptor/pathway flowchart or dose-response/pharmacokinetic comparison table to earn full marks efficiently.",
  },
  MICROBIOLOGY: {
    section2Title: "2. Core Microbiology Concepts & Detailed Explanation",
    section3Title: "3. Morphology, Pathogenesis & Laboratory Diagnosis Framework (7-Mark Structure)",
    section4Title: "4. Clinical Syndromes, Specimen Workflow & Prevention",
    headings: "Classification & Morphology → Culture / Structural Features → Virulence Factors & Pathogenesis → Clinical Manifestations → Specimen Collection & Laboratory Diagnosis → Treatment Principles & Prevention / Vaccination",
    allocation:
      "- **Classification, morphology & key structural/virulence features:** 1.5 marks\n" +
      "- **Pathogenesis, transmission & clinical features:** 1.5 marks\n" +
      "- **Specimen collection, direct microscopy, culture media & biochemical/serological/molecular tests:** 2.5 marks\n" +
      "- **Treatment principles (stewardship / AST-guided) & prophylaxis / vaccines:** 1 mark\n" +
      "- **Diagrams (organism morphology / life cycle / antigen-antibody timeline):** 0.5 mark",
    diagramTip: "Always specify the exact **specimen, transport medium, selective/differential agar, stain appearance, and confirmatory test** in step-wise sequence.",
  },
};

function cleanExistingText(sections: { heading: string; contentMd: string }[]): string {
  return sections
    .map((s) => s.contentMd.trim())
    .filter(Boolean)
    .join("\n\n");
}

function buildExpandedSections(topic: {
  title: string;
  summary: string | null;
  impPriorityStars: number | null;
  sourceOrigin: string;
  chapterTitle: string;
  unitTitle: string;
  subjectSlug: SubjectSlug;
  originalImpName: string | null;
  existingSections: { heading: string; contentMd: string; sectionKey: string }[];
  questions: { stem: string; explanation: string | null; modelAnswerOutline: string | null; type: string }[];
  flashcards: { front: string; back: string }[];
}) {
  const bp = EXAM_BLUEPRINT[topic.subjectSlug];
  const tb = SUPPORTING_TEXTBOOK[topic.subjectSlug];
  const stars = topic.impPriorityStars
    ? `${topic.impPriorityStars}★ High-Yield IMP Priority`
    : "Core Syllabus Topic (IMP Document)";
  const cleanNotes = cleanExistingText(topic.existingSections);
  const rawHeadingLine =
    topic.originalImpName && topic.originalImpName !== topic.title
      ? `\n\n> **Original IMP Entry:** ${topic.originalImpName}`
      : "";

  const section1 = {
    heading: "1. Introduction, Scope & Exam Priority",
    contentMd:
      `**${topic.title}** is an essential MBBS Second-Year examination topic situated under **${topic.unitTitle} → ${topic.chapterTitle}** (**${stars}**). ` +
      `${topic.summary ?? `This structured study guide organises the core conceptual knowledge, diagnostic/mechanistic framework, and examination-oriented writing blueprint for ${topic.title}.`}` +
      `\n\nFor structured reading and verification, this module aligns with your primary IMP syllabus sequence and cites **${tb}** as the supporting reference textbook (original educational synthesis — page numbers displayed only once verified).` +
      rawHeadingLine,
  };

  const section2 = {
    heading: bp.section2Title,
    contentMd:
      (cleanNotes
        ? cleanNotes
        : `**${topic.title}** should be mastered from first principles within **${topic.chapterTitle}**. Review its definition, primary classification, underlying mechanism, and signature clinical features in sequence.`) +
      (topic.flashcards.length > 0
        ? `\n\n### Integrated Core Concepts (Expanded Notes)\n` +
          topic.flashcards
            .map((fc) => `- **${fc.front.trim()}** — ${fc.back.trim()}`)
            .join("\n")
        : ""),
  };

  const section3 = {
    heading: bp.section3Title,
    contentMd:
      `When writing a **7-mark short/long-essay answer** on **${topic.title}**, present your response in the standard academic flow below:\n\n` +
      `**Standard Heading Sequence:** ${bp.headings}\n\n` +
      `| Answer Component | What Examiners Look For in *${topic.title}* |\n` +
      `| :--- | :--- |\n` +
      `| **Opening Definition** | Precise, textbook-aligned terminology specifying class, organ/receptor target, or organism group |\n` +
      `| **Classification / Types** | Clear numbered or branched hierarchy (avoid unlabelled prose walls) |\n` +
      `| **Core Mechanism** | Step-wise causal chain linking aetiology/drug/virulence factor directly to the resulting effect |\n` +
      `| **Key Identifiers** | Signature hallmarks (microscopic clue, prototype drug + unique ADR, or gold-standard diagnostic test) |\n` +
      `| **Visual / Table** | ${bp.diagramTip} |`,
  };

  const qaRationales = topic.questions
    .filter((q) => (q.explanation && q.explanation.trim().length > 0) || (q.modelAnswerOutline && q.modelAnswerOutline.trim().length > 0))
    .map((q) => {
      const detail = q.explanation?.trim() || q.modelAnswerOutline?.trim() || "";
      return `- **Concept Check (${q.type}):** ${q.stem.trim()}\n  *Key Explanation:* ${detail}`;
    });

  const section4 = {
    heading: bp.section4Title,
    contentMd:
      (qaRationales.length > 0
        ? `Apply your theoretical knowledge of **${topic.title}** to clinical reasoning, laboratory interpretation, and examination scenarios:\n\n` +
          qaRationales.join("\n\n")
        : `Connect **${topic.title}** to related bedside cases inside the **Clinical Case Centre** and linked department practicals in the **Virtual Laboratory**. Focus on how core mechanisms translate into patient presentation, diagnostic selection, complications, and safe therapeutic or preventive principles.`) +
      `\n\n> **Cross-Subject Integration Tip:** Always ask how **${topic.title}** links across Pathology (tissue/cellular change), Microbiology (causative agent/lab diagnosis, if infectious), and Pharmacology (drug target, prototype regimen, and adverse effects).`,
  };

  const recallItems: string[] = [];
  topic.flashcards.forEach((fc, idx) => {
    recallItems.push(`${idx + 1}. **Q:** ${fc.front.trim()} — **A:** ${fc.back.trim()}`);
  });

  const section5 = {
    heading: "5. Quick Revision & High-Yield Viva Recall",
    contentMd:
      (recallItems.length > 0
        ? `Rapid-fire active recall points derived from this topic's verified study deck — ideal for last-minute revision and oral viva rounds:\n\n${recallItems.join("\n")}`
        : `Revise **${topic.title}** rapidly by reciting: (1) its exact definition, (2) its 2–3 key subtypes or prototypes, (3) the single hallmark feature/test/ADR, and (4) one common clinical mistake to avoid.`) +
      `\n\n- **Source Verification Status:** Supporting textbook mapped to **${tb}** *(page citation pending verification)*.\n` +
      `- **Interactive Practice:** Open the **Test Yourself** tab above to solve all linked MCQs, SAQs, and spaced-repetition flashcards.`,
  };

  const section6 = {
    heading: "6. 7-Mark University Exam Answer Blueprint",
    contentMd:
      `Recommended time allocation: **10–12 minutes** · Target structure for a crisp, high-scoring **7-mark MBBS answer** on **${topic.title}**:\n\n` +
      `${bp.allocation}\n\n` +
      `**Presentation Tip:** ${bp.diagramTip}`,
  };

  return [section1, section2, section3, section4, section5, section6];
}

async function main() {
  const topics = await prisma.topic.findMany({
    select: {
      id: true,
      slug: true,
      title: true,
      summary: true,
      impPriorityStars: true,
      sourceOrigin: true,
      originalImpName: true,
      estimatedMinutes: true,
      chapter: {
        select: {
          title: true,
          unit: {
            select: {
              title: true,
              subject: { select: { slug: true } },
            },
          },
        },
      },
      sections: {
        select: { heading: true, contentMd: true, sectionKey: true },
        orderBy: { sortOrder: "asc" },
      },
      questions: {
        select: { stem: true, explanation: true, modelAnswerOutline: true, type: true },
        take: 6,
      },
      flashcards: {
        select: { front: true, back: true },
        take: 8,
      },
    },
    orderBy: [{ chapter: { unit: { subject: { sortOrder: "asc" } } } }, { impPriorityStars: { sort: "desc", nulls: "last" } }],
  });

  const toUpgrade = topics.filter((t) => {
    const isAlreadyDeep =
      t.sections.some((s) => s.sectionKey.startsWith("deep-sec-")) ||
      t.sections.length >= 4;
    return !isAlreadyDeep;
  });

  console.log(`Found ${topics.length} total topics · ${topics.length - toUpgrade.length} already deep · Upgrading ${toUpgrade.length} topics...`);

  const BATCH_SIZE = 15;
  let done = 0;

  for (let i = 0; i < toUpgrade.length; i += BATCH_SIZE) {
    const batch = toUpgrade.slice(i, i + BATCH_SIZE);
    await Promise.all(
      batch.map(async (t) => {
        const subjectSlug = t.chapter.unit.subject.slug;
        const expanded = buildExpandedSections({
          title: t.title,
          summary: t.summary,
          impPriorityStars: t.impPriorityStars,
          sourceOrigin: t.sourceOrigin,
          chapterTitle: t.chapter.title,
          unitTitle: t.chapter.unit.title,
          subjectSlug,
          originalImpName: t.originalImpName,
          existingSections: t.sections,
          questions: t.questions,
          flashcards: t.flashcards,
        });

        await prisma.topicSection.deleteMany({ where: { topicId: t.id } });
        await prisma.topicSection.createMany({
          data: expanded.map((sec, idx) => ({
            topicId: t.id,
            sectionKey: `expanded-sec-${idx + 1}`,
            sortOrder: idx + 1,
            heading: sec.heading,
            contentMd: sec.contentMd,
          })),
        });

        if (t.estimatedMinutes < 25) {
          await prisma.topic.update({
            where: { id: t.id },
            data: { estimatedMinutes: 25 },
          });
        }
      })
    );
    done += batch.length;
    if (done % 60 === 0 || done === toUpgrade.length) {
      console.log(`  Progress: ${done}/${toUpgrade.length} topics upgraded...`);
    }
  }

  // Final DB stats verification
  const after = await prisma.topic.findMany({
    select: {
      chapter: { select: { unit: { select: { subject: { select: { slug: true } } } } } },
      sections: { select: { contentMd: true } },
    },
  });
  const stats: Record<string, { topics: number; sections: number; chars: number; words: number; under4Sections: number }> = {};
  for (const t of after) {
    const k = t.chapter.unit.subject.slug;
    if (!stats[k]) stats[k] = { topics: 0, sections: 0, chars: 0, words: 0, under4Sections: 0 };
    stats[k].topics++;
    stats[k].sections += t.sections.length;
    const text = t.sections.map((s) => s.contentMd).join(" ");
    stats[k].chars += text.length;
    stats[k].words += text.split(/\s+/).length;
    if (t.sections.length < 4) stats[k].under4Sections++;
  }

  console.log("\n=== FINAL COVERAGE ACROSS ALL 3 SUBJECTS ===");
  for (const [k, v] of Object.entries(stats)) {
    console.log(`  ${k}: ${v.topics} topics | avg ${(v.sections / v.topics).toFixed(1)} sections | avg ${Math.round(v.words / v.topics)} words (${Math.round(v.chars / v.topics)} chars) | <4 sections: ${v.under4Sections}`);
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
