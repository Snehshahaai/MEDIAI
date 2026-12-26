import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

interface ChapterSpec {
  slug: string;
  sortOrder: number;
  title: string;
}

interface UnitSpec {
  subjectSlug: "PATHOLOGY" | "PHARMACOLOGY" | "MICROBIOLOGY";
  slug: string;
  sortOrder: number;
  title: string;
  chapters: ChapterSpec[];
}

const STRUCTURED_UNITS: UnitSpec[] = [
  // ── PATHOLOGY (Matches Official BMC Paper 1 & Paper 2 Index) ─────────
  {
    subjectSlug: "PATHOLOGY",
    slug: "general-pathology-imps",
    sortOrder: 1,
    title: "General Pathology & Clinical Pathology (Paper 1)",
    chapters: [
      { slug: "general-pathology", sortOrder: 1, title: "1.1 General Pathology" },
      { slug: "clinical-pathology-paper-1", sortOrder: 2, title: "1.2 Clinical Pathology (Paper 1)" },
      { slug: "practical-journals-paper-1", sortOrder: 3, title: "1.3 Practical Journals (Paper 1 Syllabus)" },
    ],
  },
  {
    subjectSlug: "PATHOLOGY",
    slug: "haematology-imps",
    sortOrder: 2,
    title: "Haematology & Blood Banking (Paper 1)",
    chapters: [
      { slug: "hematology", sortOrder: 1, title: "2.1 Haematology" },
      { slug: "cases-paper-1", sortOrder: 2, title: "2.2 Cases (Paper 1)" },
    ],
  },
  {
    subjectSlug: "PATHOLOGY",
    slug: "systemic-pathology-imps",
    sortOrder: 3,
    title: "Systemic & Applied Pathology (Paper 2)",
    chapters: [
      { slug: "systemic-pathology-lymph-node-spleen", sortOrder: 1, title: "3.1 Lymph Node & Spleen" },
      { slug: "systemic-pathology-plasma-cell-disorders", sortOrder: 2, title: "3.2 Plasma Cell Disorders" },
      { slug: "systemic-pathology-git", sortOrder: 3, title: "3.3 Gastrointestinal Tract (GIT)" },
      { slug: "systemic-pathology-liver", sortOrder: 4, title: "3.4 Hepatobiliary System (Liver)" },
      { slug: "systemic-pathology-rs", sortOrder: 5, title: "3.5 Respiratory System (RS)" },
      { slug: "systemic-pathology-cvs", sortOrder: 6, title: "3.6 Cardiovascular System (CVS)" },
      { slug: "systemic-pathology-renal", sortOrder: 7, title: "3.7 Renal & Urinary Tract" },
      { slug: "systemic-pathology-male-female-genital-tract", sortOrder: 8, title: "3.8 Male & Female Genital Tract" },
      { slug: "systemic-pathology-breast", sortOrder: 9, title: "3.9 Breast Pathology" },
      { slug: "systemic-pathology-endocrine", sortOrder: 10, title: "3.10 Endocrine System" },
      { slug: "systemic-pathology-bone", sortOrder: 11, title: "3.11 Bone & Soft Tissue" },
      { slug: "systemic-pathology-skin", sortOrder: 12, title: "3.12 Skin" },
      { slug: "systemic-pathology-cns", sortOrder: 13, title: "3.13 Central Nervous System (CNS)" },
      { slug: "systemic-pathology-eye", sortOrder: 14, title: "3.14 Eye" },
      { slug: "clinical-pathology-paper-2", sortOrder: 15, title: "3.15 Clinical Pathology (Paper 2)" },
      { slug: "cases-paper-2", sortOrder: 16, title: "3.16 Cases (Paper 2)" },
      { slug: "10-markers-paper-1", sortOrder: 17, title: "3.17 10 Markers (Paper 1)" },
      { slug: "10-markers-paper-2", sortOrder: 18, title: "3.18 10 Markers (Paper 2)" },
      { slug: "aetcom-modules-pathology", sortOrder: 19, title: "3.19 AETCOM Modules (Paper 2 Syllabus)" },
    ],
  },

  // ── PHARMACOLOGY (Matches Official BMC Paper I → Paper II Index) ─────
  {
    subjectSlug: "PHARMACOLOGY",
    slug: "general-pharmacology-imps",
    sortOrder: 1,
    title: "General Pharmacology (Paper I)",
    chapters: [
      { slug: "general-pharmacology", sortOrder: 1, title: "1.1 General Pharmacology" },
      { slug: "syllabus-special-topics", sortOrder: 2, title: "1.2 Syllabus Additional Topics (Paper I & II)" },
      { slug: "pharmacology-exam-cases", sortOrder: 3, title: "1.3 Exam Cases (Page 11)" },
    ],
  },
  {
    subjectSlug: "PHARMACOLOGY",
    slug: "ans-pharmacology-imps",
    sortOrder: 2,
    title: "Autonomic Nervous System (Paper I)",
    chapters: [
      { slug: "autonomic-nervous-system-ans", sortOrder: 1, title: "2.1 Autonomic Nervous System (ANS)" },
      { slug: "skeletal-muscle-relaxants", sortOrder: 2, title: "2.2 Skeletal Muscle Relaxants" },
    ],
  },
  {
    subjectSlug: "PHARMACOLOGY",
    slug: "cvs-pharmacology-imps",
    sortOrder: 3,
    title: "Cardiovascular, Renal & Blood (Paper I)",
    chapters: [
      { slug: "cardiovascular-system-cvs", sortOrder: 1, title: "3.1 Cardiovascular System (CVS)" },
      { slug: "diuretics", sortOrder: 2, title: "3.2 Diuretics" },
      { slug: "blood", sortOrder: 3, title: "3.3 Blood & Haematopoiesis" },
    ],
  },
  {
    subjectSlug: "PHARMACOLOGY",
    slug: "respiratory-gi-imps",
    sortOrder: 4,
    title: "Respiratory, Autocoids & GI (Paper I & II)",
    chapters: [
      { slug: "respiratory-system-rs", sortOrder: 1, title: "4.1 Respiratory System (RS)" },
      { slug: "autocoids", sortOrder: 2, title: "4.2 Autocoids & NSAIDs" },
      { slug: "gastrointestinal-git", sortOrder: 3, title: "4.3 Gastrointestinal (GIT)" },
    ],
  },
  {
    subjectSlug: "PHARMACOLOGY",
    slug: "cns-pharmacology-imps",
    sortOrder: 5,
    title: "Central Nervous System (Paper II)",
    chapters: [
      { slug: "central-nervous-system-cns", sortOrder: 1, title: "5.1 Central Nervous System (CNS)" },
    ],
  },
  {
    subjectSlug: "PHARMACOLOGY",
    slug: "endocrine-pharmacology-imps",
    sortOrder: 6,
    title: "Endocrine & Hormones (Paper II)",
    chapters: [
      { slug: "endocrine-pharmacology", sortOrder: 1, title: "6.1 Endocrine Pharmacology" },
    ],
  },
  {
    subjectSlug: "PHARMACOLOGY",
    slug: "antimicrobial-pharmacology-imps",
    sortOrder: 7,
    title: "Antimicrobial & Chemotherapy (Paper II)",
    chapters: [
      { slug: "antimicrobial-pharmacology", sortOrder: 1, title: "7.1 Antimicrobial Pharmacology" },
      { slug: "antimicrobial-pharmacology-tb-leprosy", sortOrder: 2, title: "7.2 Anti-TB & Antileprotic Drugs" },
      { slug: "antimicrobial-pharmacology-antiviral-antifungal", sortOrder: 3, title: "7.3 Antiviral & Antifungal Drugs" },
      { slug: "antimicrobial-pharmacology-antiparasitic-anticancer", sortOrder: 4, title: "7.4 Antiparasitic & Anticancer Drugs" },
    ],
  },

  // ── MICROBIOLOGY (Matches Official BMC Paper I & Paper II Page 11) ───
  {
    subjectSlug: "MICROBIOLOGY",
    slug: "general-microbiology-imps",
    sortOrder: 1,
    title: "General Microbiology, Infection Control & Applied",
    chapters: [
      { slug: "general-microbiology", sortOrder: 1, title: "1.1 General Microbiology" },
      { slug: "practicals-general-microbiology", sortOrder: 2, title: "1.2 Practicals — General Microbiology" },
      { slug: "hospital-acquired-infections-control", sortOrder: 3, title: "1.3 Hospital Acquired Infections & Control" },
      { slug: "practicals-hai-control", sortOrder: 4, title: "1.4 Practicals — HAI & Control" },
      { slug: "practicals-parasitology", sortOrder: 5, title: "1.5 Practicals — Parasitology" },
      { slug: "miscellaneous-infective-syndromes", sortOrder: 6, title: "1.6 Miscellaneous Infective Syndromes" },
      { slug: "annexures", sortOrder: 7, title: "1.7 Annexures" },
      { slug: "aetcom-module-microbiology", sortOrder: 8, title: "1.8 AETCOM Module (Paper I & II Syllabus)" },
    ],
  },
  {
    subjectSlug: "MICROBIOLOGY",
    slug: "immunology-imps",
    sortOrder: 2,
    title: "Immunology (Paper I)",
    chapters: [
      { slug: "immunity", sortOrder: 1, title: "2.1 Immunity" },
      { slug: "immunity-cases", sortOrder: 2, title: "2.2 Immunity — Cases" },
    ],
  },
  {
    subjectSlug: "MICROBIOLOGY",
    slug: "clinical-microbiology-imps",
    sortOrder: 3,
    title: "Systemic & Clinical Microbiology (Paper I & II)",
    chapters: [
      { slug: "bloodstream-cvs-infections", sortOrder: 1, title: "3.1 Bloodstream & CVS Infections" },
      { slug: "bloodstream-cvs-cases", sortOrder: 2, title: "3.2 Bloodstream & CVS — Cases" },
      { slug: "gastrointestinal-git-infections", sortOrder: 3, title: "3.3 Gastrointestinal (GIT) Infections" },
      { slug: "gastrointestinal-git-cases", sortOrder: 4, title: "3.4 Gastrointestinal (GIT) — Cases" },
      { slug: "hepatobiliary-system-infections", sortOrder: 5, title: "3.5 Hepatobiliary System Infections" },
      { slug: "hepatobiliary-system-cases", sortOrder: 6, title: "3.6 Hepatobiliary System — Cases" },
      { slug: "skin-soft-tissue-infections", sortOrder: 7, title: "3.7 Skin & Soft Tissue Infections" },
      { slug: "skin-soft-tissue-cases", sortOrder: 8, title: "3.8 Skin & Soft Tissue — Cases" },
      { slug: "respiratory-tract-infections", sortOrder: 9, title: "3.9 Respiratory Tract Infections" },
      { slug: "respiratory-tract-cases", sortOrder: 10, title: "3.10 Respiratory Tract — Cases" },
      { slug: "central-nervous-system-cns-infections", sortOrder: 11, title: "3.11 Central Nervous System (CNS) Infections" },
      { slug: "central-nervous-system-cns-cases", sortOrder: 12, title: "3.12 Central Nervous System (CNS) — Cases" },
      { slug: "urogenital-infections", sortOrder: 13, title: "3.13 Urogenital Infections" },
      { slug: "urogenital-cases", sortOrder: 14, title: "3.14 Urogenital — Cases" },
    ],
  },
  // Push empty legacy Microbiology units after populated units so nothing breaks
  {
    subjectSlug: "MICROBIOLOGY",
    slug: "systemic-bacteriology-imps",
    sortOrder: 4,
    title: "Systemic Bacteriology IMPs",
    chapters: [],
  },
  {
    subjectSlug: "MICROBIOLOGY",
    slug: "virology-imps",
    sortOrder: 5,
    title: "Virology IMPs",
    chapters: [],
  },
  {
    subjectSlug: "MICROBIOLOGY",
    slug: "mycology-parasitology-imps",
    sortOrder: 6,
    title: "Mycology & Parasitology IMPs",
    chapters: [],
  },
];

async function main() {
  console.log("=== 1. Updating Pharmacology SourceReference rows: Katzung → KD Tripathi (10th ed.) ===");
  const kdtUpdate = await prisma.sourceReference.updateMany({
    where: {
      OR: [
        { bookTitle: { contains: "Katzung", mode: "insensitive" } },
        { bookTitle: { contains: "Basic & Clinical Pharmacology", mode: "insensitive" } },
        { bookTitle: { contains: "Basic and Clinical Pharmacology", mode: "insensitive" } },
      ],
    },
    data: {
      bookTitle: "KD Tripathi — Essentials of Medical Pharmacology",
      edition: "10th Edition",
      chapterLabel: null,
      topicLabel: null,
      pageNumber: null,
      isPageVerified: false,
    },
  });
  console.log(`Updated ${kdtUpdate.count} Katzung rows → KD Tripathi (10th Edition), unverified page/chapter fields cleared.`);

  console.log("\n=== 2. Replacing any Ananthanarayan rows & adding Apurba S Sastry (3rd ed.) refs for Microbiology ===");
  const ananthUpdate = await prisma.sourceReference.updateMany({
    where: {
      OR: [
        { bookTitle: { contains: "Ananthanarayan", mode: "insensitive" } },
        { bookTitle: { contains: "Paniker", mode: "insensitive" } },
      ],
    },
    data: {
      bookTitle: "Apurba S Sastry & Sandhya Bhat — Essentials of Medical Microbiology",
      edition: "3rd Edition",
      chapterLabel: null,
      topicLabel: null,
      pageNumber: null,
      isPageVerified: false,
    },
  });
  console.log(`Updated ${ananthUpdate.count} Ananthanarayan rows → Apurba S Sastry (3rd Edition).`);

  // Ensure every Microbiology topic has a traceable Sastry 3e reference (idempotent)
  const microTopics = await prisma.topic.findMany({
    where: {
      chapter: {
        unit: {
          subject: { slug: "MICROBIOLOGY" },
        },
      },
    },
    select: {
      id: true,
      sourceReferences: {
        where: { bookTitle: { contains: "Sastry", mode: "insensitive" } },
        select: { id: true },
      },
    },
  });

  const toCreate = microTopics
    .filter((t) => t.sourceReferences.length === 0)
    .map((t) => ({
      topicId: t.id,
      referenceType: "TEXTBOOK" as const,
      bookTitle: "Apurba S Sastry & Sandhya Bhat — Essentials of Medical Microbiology",
      edition: "3rd Edition",
      chapterLabel: null,
      topicLabel: null,
      pageNumber: null,
      isPageVerified: false,
    }));

  if (toCreate.length > 0) {
    const created = await prisma.sourceReference.createMany({ data: toCreate });
    console.log(`Created ${created.count} Apurba S Sastry (3rd Edition) SourceReference rows for Microbiology.`);
  } else {
    console.log("All Microbiology topics already have an Apurba S Sastry SourceReference row.");
  }

  console.log("\n=== 3. Applying structured Unit & Chapter numbering (1.1, 1.2, 2.1, 2.2...) ===");
  let unitsUpdated = 0;
  let chaptersUpdated = 0;
  const missingUnits: string[] = [];
  const missingChapters: string[] = [];

  for (const unitSpec of STRUCTURED_UNITS) {
    const subject = await prisma.subject.findUnique({
      where: { slug: unitSpec.subjectSlug },
      select: { id: true },
    });
    if (!subject) {
      missingUnits.push(`${unitSpec.subjectSlug}/${unitSpec.slug} (subject missing)`);
      continue;
    }

    const unit = await prisma.unit.findFirst({
      where: { subjectId: subject.id, slug: unitSpec.slug },
      select: { id: true },
    });
    if (!unit) {
      missingUnits.push(`${unitSpec.subjectSlug}/${unitSpec.slug}`);
      continue;
    }

    await prisma.unit.update({
      where: { id: unit.id },
      data: { sortOrder: unitSpec.sortOrder, title: unitSpec.title },
    });
    unitsUpdated++;

    for (const chSpec of unitSpec.chapters) {
      const ch = await prisma.chapter.findFirst({
        where: { unitId: unit.id, slug: chSpec.slug },
        select: { id: true },
      });
      if (!ch) {
        missingChapters.push(`${unitSpec.subjectSlug}/${unitSpec.slug}/${chSpec.slug}`);
        continue;
      }

      await prisma.chapter.update({
        where: { id: ch.id },
        data: { sortOrder: chSpec.sortOrder, title: chSpec.title },
      });
      chaptersUpdated++;
    }
  }

  console.log(`Updated ${unitsUpdated} units and ${chaptersUpdated} chapters.`);
  if (missingUnits.length) console.log("Missing units:", missingUnits);
  if (missingChapters.length) console.log("Missing chapters:", missingChapters);

  console.log("\n=== 4. Final Verification ===");
  const finalRefs = await prisma.sourceReference.groupBy({
    by: ["bookTitle", "edition", "isPageVerified"],
    _count: { _all: true },
  });
  console.log("SourceReference groups:", finalRefs);

  const badRefs = await prisma.sourceReference.count({
    where: {
      OR: [
        { bookTitle: { contains: "Katzung", mode: "insensitive" } },
        { bookTitle: { contains: "Ananthanarayan", mode: "insensitive" } },
        { bookTitle: { contains: "Paniker", mode: "insensitive" } },
      ],
    },
  });
  console.log(`Leftover Katzung/Ananthanarayan rows: ${badRefs}`);
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
