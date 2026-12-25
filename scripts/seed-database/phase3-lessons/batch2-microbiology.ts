import type { Phase3LessonSeed } from "./types";

export const BATCH2_MICROBIOLOGY_LESSONS: Phase3LessonSeed[] = [
  {
    subject: "MICROBIOLOGY",
    topicSlug: "mechanism-of-autoimmunity",
    summary:
      "Breakdown of central & peripheral immunological tolerance leading to autoimmunity: clonal anergy, Tregs, molecular mimicry, epitope spreading, and classic examples.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "tolerance",
        heading: "1. Immunological Tolerance (Normal Self-Protection)",
        contentMd:
          "- **Central Tolerance:** Deletion (**negative selection**) of self-reactive T cells in **thymus** (driven by **AIRE** gene!) and B cells in **bone marrow** (receptor editing / apoptosis).\n- **Peripheral Tolerance:**\n  - **Clonal anergy:** TCR signal **without CD28–B7 co-stimulation** → functional unresponsiveness.\n  - **Suppression by Tregs:** `CD4+ CD25+ FOXP3+` T cells secrete **IL-10 & TGF-β**.\n  - **Activation-induced cell death (AICD):** Fas–FasL mediated apoptosis.",
      },
      {
        sectionKey: "mechanisms",
        heading: "2. Mechanisms Driving Autoimmunity",
        contentMd:
          "1. **Molecular Mimicry:** Foreign microbial antigen resembles self-antigen → cross-reactive antibodies/T cells (**Acute Rheumatic Fever**: *S. pyogenes* M protein ↔ cardiac myosin!).\n2. **Release of Sequestered (Hidden) Antigens:** Trauma exposes privileged antigens (lens protein, **sperm**, myelin basic protein) → sympathetic ophthalmia.\n3. **Polyclonal B-cell Activation:** Superantigens / EBV bypass T-cell control → indiscriminate autoantibodies.\n4. **Neo-antigen / Altered Self:** Drugs/chemicals bind host proteins (e.g., drug-induced haemolytic anaemia, methyldopa).\n5. **Epitope Spreading:** Initial tissue injury exposes previously hidden self-epitopes, widening autoimmune attack.\n6. **Defective Apoptosis / Regulatory Pathways:** *AIRE* mutation (APS-1), *FOXP3* mutation (IPEX), *HLA* susceptibility (**HLA-B27** → ankylosing spondylitis; **HLA-DR3/DR4** → T1DM).",
      },
    ],
    mcqs: [
      {
        stem: "Which mechanism best explains cardiac valve injury following Streptococcus pyogenes pharyngitis in Acute Rheumatic Fever?",
        difficulty: "FOUNDATION",
        explanation: "Antibodies directed against streptococcal M protein cross-react with structurally similar cardiac myosin (molecular mimicry).",
        options: [
          { label: "A", text: "Release of sequestered lens antigen", isCorrect: false, explanation: "Explains sympathetic ophthalmia." },
          { label: "B", text: "Molecular mimicry", isCorrect: true, explanation: "Correct: cross-reactivity between S. pyogenes M protein and host cardiac myosin." },
          { label: "C", text: "Anergy of CD4+ T cells", isCorrect: false, explanation: "Clonal anergy maintains self-tolerance." },
          { label: "D", text: "IgE-mediated mast cell degranulation", isCorrect: false, explanation: "Mechanism of Type I anaphylaxis." },
        ],
      },
      {
        stem: "Which transcription factor defect abolishes Regulatory T-cell (Treg) development, causing severe early autoimmunity (IPEX syndrome)?",
        difficulty: "INTERMEDIATE",
        explanation: "CD4+ CD25+ regulatory T cells depend on FOXP3; loss-of-function mutations cause IPEX syndrome.",
        options: [
          { label: "A", text: "FOXP3", isCorrect: true, explanation: "Correct: master regulator of Treg function." },
          { label: "B", text: "MPO", isCorrect: false, explanation: "Neutrophil myeloperoxidase." },
          { label: "C", text: "CD31", isCorrect: false, explanation: "PECAM-1 transmigration molecule." },
          { label: "D", text: "IgA", isCorrect: false, explanation: "Secretory immunoglobulin." },
        ],
      },
    ],
    saq: {
      stem: "Define immunological tolerance and enumerate five mechanisms of autoimmunity with suitable examples (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Tolerance: Central (thymic AIRE negative selection, BM receptor editing) + Peripheral (anergy, Tregs/FOXP3, Fas-FasL AICD).\nMechanisms: Molecular mimicry (ARF), sequestered antigens (sympathetic ophthalmia), polyclonal activation (EBV/superantigens), epitope spreading, altered self/neoantigens (drugs), genetic HLA linkage (HLA-B27, DR3/DR4).",
    },
    flashcards: [
      { front: "Three classic peripheral T-cell tolerance mechanisms?", back: "Clonal anergy (no CD28–B7 signal) · Suppression by FOXP3+ Tregs (IL-10/TGF-β) · Activation-induced cell death (Fas–FasL)." },
      { front: "Gene controlling self-antigen expression in the thymus?", back: "AIRE (Autoimmune Regulator) gene." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "standard-precautions-hand-hygiene-ppe-bmw-spill-management",
    summary:
      "Core hospital infection control measures applied to ALL patients regardless of diagnosis: WHO 5 Moments of Hand Hygiene, PPE donning/doffing order, respiratory hygiene, sharps safety, and spill management.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "hand-hygiene",
        heading: "1. WHO 5 Moments of Hand Hygiene",
        contentMd:
          "**Hand hygiene is the single most effective measure to prevent HAIs.**\n1. **Before** touching a patient\n2. **Before** a clean/aseptic procedure\n3. **After** body fluid exposure risk\n4. **After** touching a patient\n5. **After** touching patient surroundings\n\n- **Alcohol-based hand rub (ABHR):** 20–30 sec (preferred unless visibly soiled or ***C. difficile*** spores!).\n- **Soap & water hand wash:** 40–60 sec (mandatory when visibly dirty, after restroom, or spore-forming pathogens).",
      },
      {
        sectionKey: "ppe-spills",
        heading: "2. PPE Sequence & Blood Spill Management",
        contentMd:
          "| Step | Donning (Putting ON) | Doffing (Taking OFF — dirty → clean!) |\n| --- | --- | --- |\n| 1 | **Gown** | **Gloves** (most contaminated!) |\n| 2 | **Mask / N95 Respirator** | **Goggles / Face shield** |\n| 3 | **Goggles / Face shield** | **Gown** |\n| 4 | **Gloves** (last, over cuffs) | **Mask / N95** (outside room) + **Hand Hygiene** |\n\n- **Sharps safety:** **NEVER recap needles!** Dispose immediately into **White puncture-proof** container.\n- **Blood/body fluid spill:** Don PPE → cover with absorbent paper/cloth → pour freshly prepared **1% sodium hypochlorite** → wait **20–30 minutes** → scoop into **Yellow BMW bag** → clean with detergent & water → hand hygiene.",
      },
    ],
    mcqs: [
      {
        stem: "When are soap and water strictly preferred over alcohol-based hand rub?",
        difficulty: "FOUNDATION",
        explanation: "Alcohol does NOT kill bacterial spores (like Clostridioides difficile) and is ineffective on visibly soiled hands.",
        options: [
          { label: "A", text: "Before measuring blood pressure on clean hands", isCorrect: false, explanation: "Alcohol rub is ideal here." },
          { label: "B", text: "Visibly soiled hands or Clostridioides difficile exposure", isCorrect: true, explanation: "Correct: mechanical soap-and-water washing removes spores and organic matter." },
          { label: "C", text: "Between adjusting an IV pump and typing notes", isCorrect: false, explanation: "Alcohol rub is preferred for routine decontamination." },
          { label: "D", text: "After removing intact sterile gloves without soil", isCorrect: false, explanation: "Alcohol rub suffices." },
        ],
      },
      {
        stem: "Which piece of PPE should be removed FIRST during doffing to minimise self-contamination?",
        difficulty: "FOUNDATION",
        explanation: "Gloves are the most heavily contaminated item of PPE and are removed first during doffing.",
        options: [
          { label: "A", text: "Mask / N95 respirator", isCorrect: false, explanation: "Removed last (outside patient room)." },
          { label: "B", text: "Gloves", isCorrect: true, explanation: "Correct: gloves are most contaminated and come off first." },
          { label: "C", text: "Goggles", isCorrect: false, explanation: "Removed after gloves." },
          { label: "D", text: "Gown", isCorrect: false, explanation: "Removed after gloves and eye protection." },
        ],
      },
    ],
    saq: {
      stem: "Enumerate the WHO 5 moments of hand hygiene and describe blood spill management protocol (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "5 Moments: Before patient contact, before aseptic procedure, after body fluid exposure risk, after patient contact, after touching patient surroundings.\nABHR (20–30 s) vs Soap/water (40–60 s; spores/visible soil).\nSpill: PPE → absorbent cover → freshly prepared sodium hypochlorite (1%; follow institutional policy for large spills) → 20–30 min contact → collect in Yellow bag → wash → hand hygiene.",
    },
    flashcards: [
      { front: "Correct PPE DONNING order?", back: "Gown → Mask/N95 → Goggles/Face shield → Gloves." },
      { front: "Single most important rule to prevent needle-stick injury?", back: "Never recap used needles; discard immediately into a White puncture-proof sharps container." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "cholera-classification-gardner-venkatraman-patho-lab-d-prevention",
    summary:
      "Vibrio cholerae: Gardner & Venkatraman classification, classical vs El Tor biotypes, cholera toxin cAMP mechanism, darting motility, TCBS agar, and ORS/vaccine prevention.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "classification",
        heading: "1. Gardner & Venkatraman Classification",
        contentMd:
          "- ***Vibrio cholerae***: Curved comma-shaped, Gram-negative, **single polar flagellum (darting / shooting-star motility)**, **oxidase-positive**.\n- **Gardner & Venkatraman (based on O antigen):**\n  - **O1 Serogroup** (epidemic cholera) → 2 biotypes (**Classical** vs **El Tor**) and 3 serotypes (**Inaba, Ogawa, Hikojima**)\n  - **O139 (Bengal strain)** — capsulated, epidemic capable\n  - **Non-O1 / Non-O139** — sporadic/mild gastroenteritis\n- **El Tor vs Classical:** El Tor is **VP positive**, **polymyxin B resistant**, **chick RBC agglutination positive**, haemolytic, and causes milder/higher carrier-rate infections.",
      },
      {
        sectionKey: "pathogenesis-lab",
        heading: "2. Cholera Toxin Mechanism & Laboratory Diagnosis",
        contentMd:
          "- **Pathogenesis:** Non-invasive organism colonises small bowel via **TCP pili**. **Cholera toxin (AB5)** binds **GM1 ganglioside** → A1 subunit **ADP-ribosylates Gsα** → constitutively activates **adenylyl cyclase → ↑ cAMP** → hypersecretion of **Cl⁻ & H2O** (**CFTR**) + inhibits Na⁺ absorption → **painless rice-water stools** & severe isotonic dehydration.\n- **Transport Media:** **VR (Venkatraman-Ramakrishnan)** medium or **Cary-Blair**.\n- **Direct Microscopy:** **Darting motility** (inhibited by specific O1 antiserum — *immobilisation test*).\n- **Enrichment:** **Alkaline peptone water (APW, pH 8.6)**.\n- **Selective Medium:** **TCBS agar** → **large yellow (sucrose-fermenting) colonies**; **string test positive** (0.5% sodium deoxycholate).",
      },
    ],
    mcqs: [
      {
        stem: "On TCBS (Thiosulphate Citrate Bile Salts Sucrose) agar, Vibrio cholerae classically forms:",
        difficulty: "FOUNDATION",
        explanation: "V. cholerae ferments sucrose in TCBS agar, turning the bromothymol blue indicator bright yellow.",
        options: [
          { label: "A", text: "Large yellow colonies", isCorrect: true, explanation: "Correct: sucrose-fermenting yellow colonies." },
          { label: "B", text: "Green translucent colonies", isCorrect: false, explanation: "Seen with sucrose non-fermenting V. parahaemolyticus." },
          { label: "C", text: "Black-centred pink colonies", isCorrect: false, explanation: "Classic for Salmonella on XLD agar." },
          { label: "D", text: "Rough buff colonies", isCorrect: false, explanation: "Classic for M. tuberculosis on LJ medium." },
        ],
      },
      {
        stem: "Cholera toxin elevates intracellular cAMP in enterocytes by binding to which host surface receptor?",
        difficulty: "FOUNDATION",
        explanation: "The B pentamer of cholera toxin binds GM1 ganglioside receptors on small intestinal epithelial cells.",
        options: [
          { label: "A", text: "CD4 receptor", isCorrect: false, explanation: "HIV gp120 receptor." },
          { label: "B", text: "GM1 ganglioside", isCorrect: true, explanation: "Correct: allows entry of the A subunit to ADP-ribosylate Gsα." },
          { label: "C", text: "ICAM-1", isCorrect: false, explanation: "Rhinovirus receptor / leukocyte adhesion." },
          { label: "D", text: "Gb3 receptor", isCorrect: false, explanation: "Shiga toxin receptor." },
        ],
      },
    ],
    saq: {
      stem: "Write the Gardner & Venkatraman classification of Vibrio cholerae and outline its pathogenesis and laboratory diagnosis (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Classification: O1 (Classical & El Tor biotypes; Ogawa, Inaba, Hikojima serotypes), O139, Non-O1/Non-O139.\nPathogenesis: AB5 toxin → GM1 ganglioside → ADP-ribosylation of Gsα → ↑cAMP → CFTR Cl⁻/H2O secretion → rice-water stools.\nLab: VR/Cary-Blair transport, APW enrichment (pH 8.6), darting motility, TCBS yellow colonies, string test (+), oxidase (+), serogrouping.",
    },
    flashcards: [
      { front: "Three O1 serotypes of Vibrio cholerae?", back: "Ogawa (AB), Inaba (AC), and Hikojima (ABC)." },
      { front: "First-line lifesaving intervention in acute cholera?", back: "Aggressive Oral Rehydration Solution (ORS) or IV Ringer's lactate for severe dehydration." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "malaria-life-cycle-lab-d",
    summary:
      "Plasmodium species (P. falciparum, P. vivax, P. malariae, P. ovale): sexual vs asexual life cycle, hypnozoite relapse, peripheral thick/thin smear diagnosis, and RDT antigens.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "life-cycle",
        heading: "1. Hosts & Life Cycle (Summary)",
        contentMd:
          "- **Definitive host (sexual cycle / sporogony):** Female ***Anopheles* mosquito** (infective stage to human = **sporozoite**).\n- **Intermediate host (asexual cycle / schizogony):** **Humans** (infective stage to mosquito = **gametocyte**).\n- **Human stages:**\n  1. **Exo-erythrocytic (hepatic) phase:** Sporozoites invade hepatocytes → **merozoites**. (**Dormant *hypnozoites*** occur ONLY in ***P. vivax* & *P. ovale*** → **relapse**; eradicated by **primaquine**!)\n  2. **Erythrocytic phase:** Merozoites → **ring trophozoite → schizont → rupture** causing **cyclic fever paroxysms** (48 h tertian; 72 h quartan in *P. malariae*).\n  3. **Severe *P. falciparum*:** Cytoadherence/rosetting (**PfEMP1**) → microvascular sequestration → **cerebral malaria, blackwater fever, severe anaemia**.",
      },
      {
        sectionKey: "lab-diagnosis",
        heading: "2. Laboratory Diagnosis (Smears & RDTs)",
        contentMd:
          "- **Gold Standard:** **Peripheral Blood Smear** (Giemsa / Leishman / JSB stain) — collect during fever peak, ideally **2 samples**:\n  - **Thick smear:** *Sensitive* (**screening & parasite density** — RBCs lysed).\n  - **Thin smear:** *Specific* (**species identification** — RBC morphology preserved!).\n- **Key *P. falciparum* smear clues:** **Multiple delicate ring forms**, **accolé (appliqué) forms**, **banana/crescent-shaped gametocytes**, Maurer's clefts.\n- **Key *P. vivax* clues:** Enlarged RBCs, **Schüffner's dots**, amoeboid trophozoite.\n- **Rapid Diagnostic Tests (RDT / ICT):** **HRP-2** (*P. falciparum* specific — stays +ve after clearance!) and **pLDH / aldolase** (pan-malarial; detects live parasites).",
      },
    ],
    mcqs: [
      {
        stem: "Which microscopic feature on a thin peripheral blood smear is pathognomonic for Plasmodium falciparum?",
        difficulty: "FOUNDATION",
        explanation: "Banana- or crescent-shaped gametocytes (plus multiple ring forms and appliqué forms) uniquely identify P. falciparum.",
        options: [
          { label: "A", text: "Enlarged RBCs with Schüffner's dots", isCorrect: false, explanation: "Characteristic of P. vivax and P. ovale." },
          { label: "B", text: "Band-form trophozoites", isCorrect: false, explanation: "Characteristic of P. malariae." },
          { label: "C", text: "Banana-shaped (crescent) gametocytes", isCorrect: true, explanation: "Correct: unmistakable diagnostic feature of P. falciparum." },
          { label: "D", text: "Microfilariae with terminal nuclei", isCorrect: false, explanation: "Seen in Brugia malayi filariasis." },
        ],
      },
      {
        stem: "Dormant hepatic hypnozoites responsible for true relapse occur exclusively in which Plasmodium species?",
        difficulty: "FOUNDATION",
        explanation: "Only P. vivax and P. ovale form dormant liver hypnozoites (treated with primaquine after ruling out G6PD deficiency).",
        options: [
          { label: "A", text: "P. falciparum and P. malariae", isCorrect: false, explanation: "These do NOT form hypnozoites (recrudescence occurs instead)." },
          { label: "B", text: "P. vivax and P. ovale", isCorrect: true, explanation: "Correct: require radical cure with primaquine." },
          { label: "C", text: "P. falciparum only", isCorrect: false, explanation: "No hypnozoite stage." },
          { label: "D", text: "P. malariae only", isCorrect: false, explanation: "No hypnozoite stage." },
        ],
      },
    ],
    saq: {
      stem: "Compare thick and thin blood smears in malaria diagnosis and list distinguishing features of P. falciparum (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Thick smear (lysed RBCs, high sensitivity, screening + density) vs Thin smear (fixed intact RBCs, species ID).\nP. falciparum features: Normal-sized RBCs, multiple delicate ring forms, double chromatin dots, appliqué/accolé forms, banana/crescent gametocytes, PfEMP1 cytoadherence/sequestration.\nRDTs: HRP-2 (Pf specific) & pLDH (pan-malarial/live).",
    },
    flashcards: [
      { front: "Why must G6PD status be checked before prescribing Primaquine for P. vivax relapse?", back: "Primaquine induces severe oxidative intravascular haemolysis in patients with G6PD deficiency." },
      { front: "Why is thick blood smear paired with thin blood smear?", back: "Thick smear detects low-level parasitaemia (sensitivity); thin smear preserves RBC morphology to identify the exact species (specificity)." },
    ],
  },
];
