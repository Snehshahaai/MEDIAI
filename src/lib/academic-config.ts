import type {
  AcademicSourceDoc,
  CrossSubjectLinkExample,
  ImpCoverageSubjectSummary,
  SubjectKey,
  SubjectMetadata,
} from "@/types/academic";

export const ACADEMIC_SOURCE_DOCUMENTS: AcademicSourceDoc[] = [
  {
    id: "imp-pathology",
    role: "PRIMARY_IMP",
    subject: "pathology",
    title: "Latest Pathology Important Topics (IMPs)",
    expectedFilename: "LATEST Pathology Imps_260901_120610.pdf",
    description:
      "Primary examination-priority foundation for Pathology. Original topic names, groupings, and priority star markings are preserved verbatim once ingested.",
  },
  {
    id: "imp-pharmacology",
    role: "PRIMARY_IMP",
    subject: "pharmacology",
    title: "Latest Pharmacology Important Topics (IMPs)",
    expectedFilename: "LATEST Pharmacology Imps_260831_201328.pdf",
    description:
      "Primary examination-priority foundation for Pharmacology. Drives drug-class ordering, study priority filters, and revision weighting.",
  },
  {
    id: "imp-microbiology",
    role: "PRIMARY_IMP",
    subject: "microbiology",
    title: "Latest Microbiology Important Topics (IMPs)",
    expectedFilename: "LATEST Microbiology Imps_260831_201256.pdf",
    description:
      "Primary examination-priority foundation for Microbiology. Defines initial organism, immunology, and clinical microbiology sequencing.",
  },
  {
    id: "tb-pathology",
    role: "TEXTBOOK",
    subject: "pathology",
    title: "Exam Preparatory Manual for Undergraduates — Pathology",
    edition: "4th Edition (Ramadas Nayak & Rakshatha Nayak)",
    expectedFilename: "Ramadas Nayak (4e) - Exam Preparatory Manual For Undergraduates Pathology (1).pdf",
    description:
      "Supporting textbook used to expand Pathology IMP topics with structured pathogenesis, morphology, investigations, and verified chapter/page citations.",
  },
  {
    id: "tb-pharmacology",
    role: "TEXTBOOK",
    subject: "pharmacology",
    title: "Essentials of Medical Pharmacology",
    edition: "10th Edition (KD Tripathi)",
    expectedFilename: "KDT 10th edition (1).pdf",
    description:
      "Supporting textbook used to explain Pharmacology IMP topics, mechanisms of action, pharmacokinetics, adverse effects, and clinical applications.",
  },
  {
    id: "tb-microbiology",
    role: "TEXTBOOK",
    subject: "microbiology",
    title: "Essentials of Medical Microbiology",
    edition: "3rd Edition (Apurba S Sastry & Sandhya Bhat)",
    expectedFilename: "Essentials of Microbiology by Apurba S Sastry.pdf",
    description:
      "Supporting textbook used to expand Microbiology IMP topics with morphology, culture characteristics, lab diagnosis, and prophylaxis. Outdated recommendations are flagged when identified.",
  },
];

export const SUBJECTS: Record<SubjectKey, SubjectMetadata> = {
  pathology: {
    key: "pathology",
    enumKey: "PATHOLOGY",
    code: "PATH-II",
    name: "Pathology",
    shortTagline: "Understand diseases, cellular changes, morphology and clinical manifestations.",
    description:
      "IMP-first study of General Pathology, Haematology, and Systemic Pathology with gross/microscopic correlation, laboratory reports, and virtual blood smear & histopathology exercises.",
    href: "/pathology",
    accentClass: "bg-[var(--color-path)]",
    softBgClass: "bg-[var(--color-path-soft)]",
    borderClass: "border-[var(--color-path-border)]",
    textAccentClass: "text-[var(--color-path)]",
    chartColor: "#8c2d4b",
    primaryImpDoc: "Latest Pathology IMPs PDF",
    supportingTextbook: "Ramadas Nayak & Rakshatha Nayak — Pathology",
    textbookEdition: "4th Edition",
    units: [
      {
        slug: "general-pathology-imps",
        title: "General Pathology IMPs",
        description:
          "Cellular adaptation, cell injury, necrosis vs apoptosis, inflammation, haemodynamic disorders, neoplasia, amyloidosis, hypersensitivity, and AIDS.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "Cellular Adaptation & Cell Injury",
          "Necrosis, Apoptosis & Calcification",
          "Acute & Chronic Inflammation",
          "Haemodynamic Disorders & Shock",
          "Neoplasia & Carcinogenesis",
          "Immunopathology & Amyloidosis",
        ],
        practicalFocus: "Histopathology slide concepts & gross specimen spotters",
      },
      {
        slug: "haematology-imps",
        title: "Haematology IMPs",
        description:
          "Anaemia classification, iron deficiency, megaloblastic & haemolytic anaemias, leukaemias, lymphomas, platelet/coagulation disorders, DIC, and blood banking.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "RBC Indices & Reticulocyte Count",
          "Nutritional & Haemolytic Anaemias",
          "Leukaemias, Lymphomas & Myeloma",
          "Platelet & Coagulation Disorders (DIC, TTP, HUS)",
          "Blood Grouping, Coombs Test & Transfusion",
        ],
        practicalFocus: "Peripheral blood smear morphology & anaemia interpretation",
      },
      {
        slug: "systemic-pathology-imps",
        title: "Systemic Pathology IMPs",
        description:
          "Organ-system disease modules structured around the uploaded IMP list and expanded from Ramadas Nayak.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "Lymph Nodes, Spleen & CVS",
          "Respiratory & Gastrointestinal Systems",
          "Hepatobiliary & Renal Systems",
          "Endocrine & CNS Pathology",
          "Reproductive, Breast & Musculoskeletal",
        ],
        practicalFocus: "Organ-wise gross & microscopic correlation exercises",
      },
    ],
    practicalCategories: [
      "Peripheral blood smear & RBC morphology",
      "Anaemia & blood cell counting exercises",
      "Histopathology & gross specimen identification",
      "Urine microscopy & ESR interpretation",
      "Coagulation tests, blood grouping & cross-matching",
    ],
    interactiveTools: [
      "Cellular Injury Explorer",
      "Necrosis vs Apoptosis Comparison",
      "Inflammation Pathway Visualiser",
      "Thrombosis Formation Simulator",
      "Histopathology Slide Explorer",
    ],
    topicPageStructure: [
      "Definition & Learning Objectives",
      "Classification & Aetiology",
      "Pathogenesis & Molecular Mechanisms",
      "Gross & Microscopic Morphology",
      "Clinical Features & Investigations",
      "Complications & Differential Diagnosis",
      "IMP Exam Points & Quick Revision",
    ],
  },
  pharmacology: {
    key: "pharmacology",
    enumKey: "PHARMACOLOGY",
    code: "PHARM-II",
    name: "Pharmacology",
    shortTagline: "Understand drugs, mechanisms of action, therapeutic applications and adverse effects.",
    description:
      "IMP-first exploration of drug classes, receptor mechanisms, pharmacokinetics, rational prescribing, and clinical drug selection expanded from KD Tripathi — Essentials of Medical Pharmacology (10th Edition).",
    href: "/pharmacology",
    accentClass: "bg-[var(--color-pharm)]",
    softBgClass: "bg-[var(--color-pharm-soft)]",
    borderClass: "border-[var(--color-pharm-border)]",
    textAccentClass: "text-[var(--color-pharm)]",
    chartColor: "#1d5c8a",
    primaryImpDoc: "Latest Pharmacology IMPs PDF",
    supportingTextbook: "KD Tripathi — Essentials of Medical Pharmacology",
    textbookEdition: "10th Edition",
    units: [
      {
        slug: "general-pharmacology-imps",
        title: "General Pharmacology IMPs",
        description:
          "Routes of administration, ADME, bioavailability, half-life, clearance, receptor pharmacodynamics, dose-response curves, ADRs, and rational prescribing.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "Drug Nomenclature, Sources & Routes",
          "Pharmacokinetics (ADME, Vd, t½, CL)",
          "Pharmacodynamics & Dose-Response",
          "Drug Interactions & Pharmacovigilance",
        ],
        practicalFocus: "Dose calculations & pharmacokinetic curve exercises",
      },
      {
        slug: "ans-pharmacology-imps",
        title: "Autonomic Nervous System IMPs",
        description:
          "Cholinergic, anticholinergic, adrenergic agonists/antagonists, alpha & beta blockers, and neuromuscular blocking agents.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "Cholinergic & Anticholinergic Agents",
          "Adrenergic Agonists & Antagonists",
          "Neuromuscular Blockers",
        ],
        practicalFocus: "Autonomic receptor mapping & clinical selection",
      },
      {
        slug: "cvs-pharmacology-imps",
        title: "Cardiovascular Pharmacology IMPs",
        description:
          "Antihypertensives, antianginals, heart failure drugs, antiarrhythmics, diuretics, antiplatelets, anticoagulants, thrombolytics, and lipid-lowering agents.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "Antihypertensives & Diuretics",
          "Heart Failure, Angina & Arrhythmia",
          "Antithrombotics & Lipid-Lowering Drugs",
        ],
        practicalFocus: "Prescription writing & drug interaction scenarios",
      },
      {
        slug: "respiratory-gi-imps",
        title: "Autocoids, Respiratory & GI IMPs",
        description:
          "Asthma therapy, bronchodilators, autocoids/NSAIDs, anti-ulcer drugs, anti-emetics, and drugs for constipation and diarrhoea.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "Bronchodilators & Inhaled Corticosteroids",
          "Histamine, NSAIDs & Migraine Therapy",
          "Anti-ulcer, Anti-emetic & GI Motility Drugs",
        ],
        practicalFocus: "Simulated asthma & peptic ulcer prescriptions",
      },
      {
        slug: "cns-pharmacology-imps",
        title: "CNS Pharmacology IMPs",
        description:
          "Anaesthetics, sedative-hypnotics, antiepileptics, antipsychotics, antidepressants, opioids, and movement disorder therapy.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "General & Local Anaesthetics",
          "Sedative-Hypnotics & Antiepileptics",
          "Psychopharmacology & Opioids",
          "Parkinsonism & Movement Disorders",
        ],
        practicalFocus: "ADR recognition & therapeutic monitoring",
      },
      {
        slug: "endocrine-pharmacology-imps",
        title: "Endocrine Pharmacology IMPs",
        description:
          "Insulins, oral antidiabetics, thyroid drugs, corticosteroids, sex hormones, oral contraceptives, and bone metabolism agents.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "Insulin & Oral Antidiabetic Agents",
          "Thyroid Drugs & Corticosteroids",
          "Sex Hormones & Bone Metabolism",
        ],
        practicalFocus: "Diabetes regimen & steroid taper exercises",
      },
      {
        slug: "antimicrobial-pharmacology-imps",
        title: "Antimicrobial Pharmacology IMPs",
        description:
          "Beta-lactams, aminoglycosides, macrolides, tetracyclines, fluoroquinolones, anti-tubercular, antileprotic, antiviral, antifungal, and antiprotozoal drugs.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "Cell-Wall & Protein Synthesis Inhibitors",
          "Anti-tubercular & Antileprotic Drugs",
          "Antivirals, Antifungals & Antiparasitics",
        ],
        practicalFocus: "Rational antimicrobial selection exercises",
      },
    ],
    practicalCategories: [
      "Educational prescription writing simulator",
      "Drug classification & dose calculation drills",
      "Drug interaction & ADR identification",
      "Rational prescribing & clinical drug selection",
      "Pharmacokinetic parameter exercises",
    ],
    interactiveTools: [
      "Drug Mechanism Explorer",
      "Pharmacokinetic Simulator (t½, Vd, CL)",
      "Dose-Response Curve Simulator",
      "Prescription Writing Simulator",
      "Drug Comparison Matrix",
    ],
    topicPageStructure: [
      "Classification & Prototype Drugs",
      "Mechanism of Action",
      "Pharmacological Actions & Kinetics",
      "Therapeutic Uses",
      "Adverse Effects & Contraindications",
      "Drug Interactions & Precautions",
      "IMP Exam Points & Drug Comparisons",
    ],
  },
  microbiology: {
    key: "microbiology",
    enumKey: "MICROBIOLOGY",
    code: "MICRO-II",
    name: "Microbiology",
    shortTagline: "Explore microorganisms, infections, immunity and laboratory diagnosis.",
    description:
      "IMP-first study of General Microbiology, Immunology, Hospital Infection Control, and Systemic/Clinical Microbiology supported by Apurba S Sastry — Essentials of Medical Microbiology (3rd Edition).",
    href: "/microbiology",
    accentClass: "bg-[var(--color-micro)]",
    softBgClass: "bg-[var(--color-micro-soft)]",
    borderClass: "border-[var(--color-micro-border)]",
    textAccentClass: "text-[var(--color-micro)]",
    chartColor: "#0f6b6e",
    primaryImpDoc: "Latest Microbiology IMPs PDF",
    supportingTextbook: "Apurba S Sastry & Sandhya Bhat — Essentials of Medical Microbiology",
    textbookEdition: "3rd Edition",
    units: [
      {
        slug: "general-microbiology-imps",
        title: "General Microbiology IMPs",
        description:
          "Bacterial morphology, cell structure, genetics, growth curve, sterilisation, disinfection, culture media, AST, infection control, and BMW management.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "Bacterial Structure, Spores & Capsule",
          "Sterilisation, Disinfection & BMW",
          "Culture Media & Anaerobic Methods",
          "Bacterial Genetics & AST",
        ],
        practicalFocus: "Gram staining & sterilisation protocol exercises",
      },
      {
        slug: "immunology-imps",
        title: "Immunology IMPs",
        description:
          "Innate & acquired immunity, antigens, immunoglobulins, antigen-antibody reactions, complement, ELISA, hypersensitivity, autoimmunity, and vaccines.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "Innate vs Acquired Immunity",
          "Immunoglobulins & Complement System",
          "Serology & ELISA Principles",
          "Hypersensitivity, Autoimmunity & Vaccines",
        ],
        practicalFocus: "ELISA principle simulator & serology interpretation",
      },
      {
        slug: "clinical-microbiology-imps",
        title: "Systemic & Clinical Microbiology IMPs",
        description:
          "Syndrome-based approach to bloodstream/CVS, GI, hepatobiliary, skin/soft tissue, respiratory, CNS, and urogenital infections.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "Bloodstream/CVS, GI & Hepatobiliary (Paper I)",
          "Skin/Soft Tissue, Respiratory, CNS & Urogenital (Paper II)",
          "System-wise Clinical Cases",
        ],
        practicalFocus: "Specimen collection & AST interpretation",
      },
      {
        slug: "systemic-bacteriology-imps",
        title: "Systemic Bacteriology IMPs",
        description:
          "Cocci, Corynebacterium, Bacillus, Clostridium, Enterobacteriaceae, Vibrio, Pseudomonas, Mycobacteria, Spirochaetes, Chlamydia, and Mycoplasma.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "Gram-Positive Cocci & Bacilli",
          "Enterobacteriaceae & Non-Fermenters",
          "Mycobacterium tuberculosis & leprae",
          "Spirochaetes & Atypical Bacteria",
        ],
        practicalFocus: "Acid-fast staining, biochemical & colony identification",
      },
      {
        slug: "virology-imps",
        title: "Virology IMPs",
        description:
          "General virology, replication, hepatitis viruses, HIV, herpes viruses, influenza, rabies, poliovirus, and key emerging viruses.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "General Properties & Replication",
          "Blood-borne Viruses (HIV, Hepatitis)",
          "Neurotropic & Respiratory Viruses",
        ],
        practicalFocus: "Diagnostic marker & serology interpretation",
      },
      {
        slug: "mycology-parasitology-imps",
        title: "Mycology & Parasitology IMPs",
        description:
          "General and opportunistic fungi, malaria, amoebiasis, leishmaniasis, toxoplasmosis, and important intestinal helminths.",
        sourceOrigin: "IMP_CORE",
        plannedDomains: [
          "Superficial, Deep & Opportunistic Fungi",
          "Malaria, Amoebiasis & Leishmaniasis",
          "Intestinal & Tissue Helminths",
        ],
        practicalFocus: "Microscopic morphology identification drills",
      },
    ],
    practicalCategories: [
      "Gram staining & acid-fast staining simulations",
      "Culture media & colony morphology identification",
      "Antibiotic susceptibility testing (AST)",
      "Biochemical test & ELISA interpretation",
      "Sterilisation, disinfection & microscopic spotters",
    ],
    interactiveTools: [
      "Bacterial Cell Structure Explorer",
      "Gram Staining Simulator",
      "Acid-Fast Staining Simulator",
      "ELISA Simulator",
      "Bacterial Growth Curve Visualiser",
    ],
    topicPageStructure: [
      "Classification & Morphology",
      "Culture Characteristics & Virulence",
      "Pathogenesis & Clinical Manifestations",
      "Specimen Collection & Lab Diagnosis",
      "Treatment Principles & Prevention",
      "Vaccination (where applicable)",
      "IMP Exam Points & Quick Revision",
    ],
  },
};

export const SUBJECT_LIST: SubjectMetadata[] = [
  SUBJECTS.pathology,
  SUBJECTS.pharmacology,
  SUBJECTS.microbiology,
];

/**
 * Honest baseline IMP Coverage summary prior to uploading and ingesting the 3 primary IMP PDFs.
 * Once `scripts/pdf-ingestion` populates PostgreSQL, server components read live counts directly from Prisma.
 */
export const INITIAL_IMP_COVERAGE: ImpCoverageSubjectSummary[] = [
  {
    subject: "pathology",
    label: "Pathology IMPs",
    primarySourceFile: "LATEST Pathology Imps_260901_120610.pdf",
    supportingTextbook: "Ramadas Nayak (4th ed.)",
    totalExtracted: 0,
    mappedToTextbooks: 0,
    completedLessons: 0,
    withDiagrams: 0,
    withPracticals: 0,
    withQuestions: 0,
    pendingVerification: 0,
    statusNote: "Pending extraction & academic verification",
  },
  {
    subject: "pharmacology",
    label: "Pharmacology IMPs",
    primarySourceFile: "LATEST Pharmacology Imps_260831_201328.pdf",
    supportingTextbook: "KD Tripathi (10th ed.)",
    totalExtracted: 0,
    mappedToTextbooks: 0,
    completedLessons: 0,
    withDiagrams: 0,
    withPracticals: 0,
    withQuestions: 0,
    pendingVerification: 0,
    statusNote: "Pending extraction & academic verification",
  },
  {
    subject: "microbiology",
    label: "Microbiology IMPs",
    primarySourceFile: "LATEST Microbiology Imps_260831_201256.pdf",
    supportingTextbook: "Apurba S Sastry (3rd ed.)",
    totalExtracted: 0,
    mappedToTextbooks: 0,
    completedLessons: 0,
    withDiagrams: 0,
    withPracticals: 0,
    withQuestions: 0,
    pendingVerification: 0,
    statusNote: "Pending extraction & academic verification",
  },
];

export const CROSS_SUBJECT_EXAMPLES: CrossSubjectLinkExample[] = [
  {
    concept: "Tuberculosis",
    summary:
      "Connect host tissue response, causative mycobacterial diagnosis, and multi-drug therapeutic principles inside one linked workflow.",
    pathology: {
      title: "Granulomatous Inflammation & Caseation",
      points: [
        "Epithelioid cell granuloma with Langhans giant cells",
        "Central caseous necrosis and fibrous rim",
        "Primary Ghon complex vs secondary reactivation",
      ],
    },
    microbiology: {
      title: "Mycobacterium tuberculosis",
      points: [
        "Acid-fast beaded bacilli on Ziehl-Neelsen stain",
        "Slow growth on Löwenstein-Jensen medium",
        "Molecular NAAT and specimen biosafety basics",
      ],
    },
    pharmacology: {
      title: "Anti-tubercular Therapy Principles",
      points: [
        "First-line regimen mechanisms (Isoniazid, Rifampicin, Pyrazinamide, Ethambutol)",
        "Hepatotoxicity, optic neuritis, and CYP450 interactions",
        "Rationale for combination therapy to prevent resistance",
      ],
    },
  },
  {
    concept: "Iron Deficiency Anaemia",
    summary:
      "Bridge peripheral blood smear morphology, diagnostic laboratory panels, and oral/parenteral iron pharmacology.",
    pathology: {
      title: "Microcytic Hypochromic Anaemia",
      points: [
        "Low MCV, MCH, MCHC and raised RDW",
        "Low serum ferritin with elevated TIBC",
        "Anisopoikilocytosis and pencil cells on smear",
      ],
    },
    microbiology: {
      title: "Infectious Contributors (Where Relevant)",
      points: [
        "Chronic GI blood loss from hookworm infestation",
        "Stool microscopy for ova/parasites when indicated",
        "H. pylori association with impaired iron absorption",
      ],
    },
    pharmacology: {
      title: "Haematinics & Iron Replacement",
      points: [
        "Oral ferrous salts vs parenteral iron indications",
        "Absorption enhancers and GI adverse effects",
        "Monitoring reticulocyte response",
      ],
    },
  },
];

export const FAQ_ITEMS = [
  {
    question: "Is MedLearn 2.0 completely free for MBBS students?",
    answer:
      "Yes. All core educational content across Pathology, Pharmacology, and Microbiology is publicly accessible without payment. Free student accounts unlock progress tracking, bookmarks, revision scheduling, and personalised study planning.",
  },
  {
    question: "How are the IMP documents prioritised inside MedLearn 2.0?",
    answer:
      "The three uploaded IMP (Important Topics) documents form the primary backbone of the curriculum, navigation, revision engine, and question mapping. Original topic wording and clearly readable priority star markings are preserved, while unclear markings are flagged for academic review rather than guessed.",
  },
  {
    question: "Are virtual practicals and clinical cases real patient records?",
    answer:
      "No. Every clinical case is a fictional educational simulation and every virtual lab exercise is designed strictly for conceptual reinforcement—never as a substitute for supervised hospital/laboratory competency or real-world medical advice.",
  },
  {
    question: "Does MedLearn 2.0 reproduce copyrighted textbook pages?",
    answer:
      "No. Source textbooks (Ramadas Nayak 4th ed., KD Tripathi 10th ed., and Apurba S Sastry 3rd ed.) are used to create original, structured lessons, diagrams, tables, and questions with traceable references. Page numbers are shown only when verified.",
  },
  {
    question: "Are practice questions labelled as official university PYQs?",
    answer:
      "Never, unless their provenance has been explicitly verified by academic reviewers. Newly authored questions are always labelled as MedLearn Original Practice.",
  },
];
