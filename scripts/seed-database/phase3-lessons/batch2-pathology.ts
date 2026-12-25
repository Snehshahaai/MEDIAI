import type { Phase3LessonSeed } from "./types";

export const BATCH2_PATHOLOGY_LESSONS: Phase3LessonSeed[] = [
  {
    subject: "PATHOLOGY",
    topicSlug: "sickle-cell-anemia",
    summary:
      "Autosomal recessive haemoglobinopathy (HbS, β6 Glu→Val): molecular sickling pathogenesis, vaso-occlusive & haemolytic crises, smear/electrophoresis diagnosis, and malaria protection.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "genetics-pathogenesis",
        heading: "1. Genetics & Pathogenesis of Sickling",
        contentMd:
          "- **Mutation:** Autosomal recessive **point mutation (missense)** in β-globin gene (chromosome 11) — **6th codon: Glutamic acid (hydrophilic) → Valine (hydrophobic)** (**HbS**, `α2β2^S`).\n- **Sickling mechanism:** Under **deoxygenation**, HbS polymerises into rigid long fibres → RBCs deform into irreversible **sickle/crescent shapes**.\n- **Factors promoting sickling:** Hypoxia, acidosis, dehydration, cold, infection, high HbS concentration, **low HbF** (HbF inhibits polymerisation!).\n- **Two major consequences:**\n  1. **Chronic haemolysis** (extravascular > intravascular) → anaemia, jaundice, pigmented gallstones.\n  2. **Microvascular occlusion** → ischaemia, painful crises, and **autosplenectomy** (repeated splenic infarcts by adolescence).",
      },
      {
        sectionKey: "clinical-features",
        heading: "2. Clinical Features & Four Classic Crises",
        contentMd:
          "- **Vaso-occlusive (Painful) Crisis:** Dactylitis (**hand-foot syndrome** in infants), severe bone/joint pain, **avascular necrosis of femoral head**, **acute chest syndrome**, stroke.\n- **Sequestration Crisis:** Sudden pooling of blood inside spleen (infants/children) → shock.\n- **Aplastic Crisis:** Transient arrest of erythropoiesis triggered by **Parvovirus B19**.\n- **Hyperhaemolytic Crisis:** Sudden fall in Hb with marked reticulocytosis.\n- **Infection predisposition:** Encapsulated organisms (**Pneumococcus, *H. influenzae*, *Salmonella* osteomyelitis** — classic association!).\n- **Heterozygote advantage:** Sickle cell **trait (HbAS)** confers protection against severe *Plasmodium falciparum* malaria.",
      },
      {
        sectionKey: "investigations",
        heading: "3. Laboratory Diagnosis",
        contentMd:
          "- **CBC:** Normocytic normochromic anaemia (Hb 6–9 g/dL), **raised reticulocyte count**.\n- **Peripheral Blood Smear:** **Sickle cells (drepanocytes)**, **target cells**, polychromasia, **Howell-Jolly bodies** (functional asplenia).\n- **Sickling test:** 2% **sodium metabisulphite** induces sickling under coverslip.\n- **Solubility test:** Positive (turbid solution in dithionite buffer).\n- **Hb Electrophoresis (Confirmatory):** **HbS 80–95%**, HbA **0%**, variable HbF (2–20%), normal HbA2. (Trait HbAS shows HbA ~60% > HbS ~40%).",
      },
    ],
    mcqs: [
      {
        stem: "Which amino acid substitution in the beta-globin chain produces Haemoglobin S (HbS)?",
        difficulty: "FOUNDATION",
        explanation: "A single missense mutation replaces hydrophilic glutamic acid with hydrophobic valine at position 6 of the β-globin chain.",
        options: [
          { label: "A", text: "Valine → Glutamic acid at position 6", isCorrect: false, explanation: "Reversed substitution." },
          { label: "B", text: "Glutamic acid → Valine at position 6", isCorrect: true, explanation: "Correct: hydrophobic valine enables deoxy-HbS polymerisation." },
          { label: "C", text: "Glutamic acid → Lysine at position 6", isCorrect: false, explanation: "That mutation produces Haemoglobin C (HbC)." },
          { label: "D", text: "Histidine → Tyrosine at position 58", isCorrect: false, explanation: "Associated with HbM (methaemoglobinaemia)." },
        ],
      },
      {
        stem: "Which organism is most classically associated with osteomyelitis in patients with sickle cell disease?",
        difficulty: "INTERMEDIATE",
        explanation: "While S. aureus is common overall, Salmonella osteomyelitis is distinctively increased in sickle cell anaemia due to bowel micro-infarctions and autosplenectomy.",
        options: [
          { label: "A", text: "Salmonella species", isCorrect: true, explanation: "Correct: classic board/exam association with sickle cell osteomyelitis." },
          { label: "B", text: "Candida albicans", isCorrect: false, explanation: "Opportunistic fungal infection, not the classic cause here." },
          { label: "C", text: "Corynebacterium diphtheriae", isCorrect: false, explanation: "Respiratory pseudomembrane pathogen." },
          { label: "D", text: "Vibrio cholerae", isCorrect: false, explanation: "Secretory diarrhoeal pathogen." },
        ],
      },
    ],
    saq: {
      stem: "Describe the pathogenesis, clinical crises, and laboratory diagnosis of Sickle Cell Anaemia (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Mutation: AR β6 Glu→Val (HbS).\nPathogenesis: Deoxy-HbS polymerisation → sickling (favoured by hypoxia, acidosis, dehydration; inhibited by HbF) → haemolysis + vaso-occlusion + autosplenectomy.\nCrises: Vaso-occlusive (hand-foot, ACS, stroke), sequestration, aplastic (Parvovirus B19), hyperhaemolytic.\nLab: Smear (sickle cells, target cells, Howell-Jolly bodies), 2% Na-metabisulphite sickling test, Hb electrophoresis (HbS 80–95%, HbA absent).",
    },
    flashcards: [
      { front: "Why does HbF protect against sickling in infancy?", back: "HbF (α2γ2) inhibits polymerisation of deoxygenated HbS; hydroxyurea therapeutically boosts HbF." },
      { front: "Virus triggering aplastic crisis in sickle cell anaemia?", back: "Parvovirus B19 (infects erythroid progenitor cells)." },
    ],
  },
  {
    subject: "PATHOLOGY",
    topicSlug: "myocardial-infarction-pathogenesis-gross-microscopic-changes",
    summary:
      "Coagulative necrosis of myocardium from coronary thrombosis: pathogenesis, sequential gross & microscopic timeline, cardiac serum markers, and mechanical/arrhythmic complications.",
    estimatedMinutes: 35,
    sections: [
      {
        sectionKey: "pathogenesis",
        heading: "1. Pathogenesis & Coronary Territories",
        contentMd:
          "- **Usual sequence:** Atherosclerotic **plaque rupture/erosion** → exposure of subendothelial collagen/tissue factor → platelet adhesion & activation → **occlusive fibrin thrombus** → myocardial ischaemia.\n- **Critical timing:** **0–20 min** reversible injury → **20–40 min** irreversible **coagulative necrosis** starting in the **subendocardium** → **3–6 h** transmural wave-front completed.\n- **Commonest artery:** **LAD (40–50%)** → anterior LV, apex, anterior 2/3 septum; **RCA (30–40%)** → inferior/posterior LV, posterior 1/3 septum, RV; **LCX (15–20%)** → lateral LV.",
      },
      {
        sectionKey: "timeline",
        heading: "2. Sequential Gross & Microscopic Changes",
        contentMd:
          "| Time Since MI | Gross Appearance | Microscopic Changes |\n| --- | --- | --- |\n| **0–4 hours** | Usually **none** (TTC may show pale area after 2–3 h) | None / slight waviness of fibres at border |\n| **4–24 hours** | Dark mottling | Early **coagulative necrosis**, oedema, **contraction bands** (reperfusion), beginning **neutrophil** influx |\n| **1–3 days** | Mottled yellow-tan infarct centre | **Extensive coagulative necrosis**, loss of nuclei/striations, **dense neutrophil infiltrate** |\n| **3–7 days** | Hyperaemic border; **soft, yellow-tan centre** (**MAX rupture risk!**) | Early disintegration of dead fibres; **macrophages** phagocytosing debris |\n| **7–14 days** | Maximally soft & yellow; red-tan depressed margins | **Granulation tissue** (neovascularisation + fibroblasts) & early collagen |\n| **2–8 weeks** | Grey-white firm depressed **scar** | Mature dense **collagenous scar** (fibrosis) |",
      },
      {
        sectionKey: "markers-complications",
        heading: "3. Cardiac Biomarkers & Complications",
        contentMd:
          "- **Cardiac Troponins (cTnI / cTnT):** **Gold standard** (most sensitive & specific); rise **2–4 h**, peak 24–48 h, stay elevated **7–10 days**.\n- **CK-MB:** Rises **2–4 h**, peaks 24 h, normalises by **48–72 h** — best for detecting **re-infarction**!\n- **Major complications:** Arrhythmias (**VF — commonest early death**), cardiogenic shock, **free wall rupture → cardiac tamponade** (Days 3–7), ventricular septal rupture, papillary muscle rupture (acute MR), **Dressler syndrome** (autoimmune fibrinous pericarditis, weeks later), mural thrombus → thromboembolism, ventricular aneurysm.",
      },
    ],
    mcqs: [
      {
        stem: "During which post-MI window is the risk of myocardial free wall rupture and cardiac tamponade highest?",
        difficulty: "INTERMEDIATE",
        explanation: "Macrophage digestion softens the necrotic myocardium maximally between Days 3 and 7 (before strong collagen deposition begins).",
        options: [
          { label: "A", text: "First 6 hours", isCorrect: false, explanation: "Arrhythmias dominate early hours; myocardium is still intact." },
          { label: "B", text: "Days 3 to 7", isCorrect: true, explanation: "Correct: peak macrophage-mediated softening before scar formation." },
          { label: "C", text: "Weeks 6 to 8", isCorrect: false, explanation: "Firm collagenous scar is present." },
          { label: "D", text: "After 6 months", isCorrect: false, explanation: "Ventricular aneurysm may persist, not acute rupture." },
        ],
      },
      {
        stem: "Which serum cardiac biomarker is most useful for diagnosing a re-infarction occurring 5 days after the initial MI?",
        difficulty: "FOUNDATION",
        explanation: "Troponin remains elevated for 7–10 days, whereas CK-MB normalises within 48–72 hours — so a second rise indicates re-infarction.",
        options: [
          { label: "A", text: "Troponin I", isCorrect: false, explanation: "Remains elevated for 7–10 days, masking early re-infarction." },
          { label: "B", text: "CK-MB", isCorrect: true, explanation: "Correct: returns to baseline by 48–72 hours." },
          { label: "C", text: "LDH", isCorrect: false, explanation: "Remains elevated for ~10 days; non-specific." },
          { label: "D", text: "AST", isCorrect: false, explanation: "Legacy non-specific marker." },
        ],
      },
    ],
    saq: {
      stem: "Tabulate the sequential gross and microscopic changes in myocardial infarction and list four major complications (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Timeline: 0–4 h (none/waviness), 4–24 h (dark mottling, early coagulative necrosis/contraction bands), 1–3 d (yellow-tan, heavy neutrophils), 3–7 d (soft centre, macrophages — peak rupture risk), 7–14 d (granulation tissue), 2–8 wk (grey-white collagen scar).\nComplications: Arrhythmias (VF), cardiogenic shock, free wall/septal/papillary rupture, Dressler syndrome, mural thrombus, aneurysm.",
    },
    flashcards: [
      { front: "Most common cause of death within the first hours of acute MI?", back: "Fatal cardiac arrhythmias (especially ventricular fibrillation)." },
      { front: "Why does TTC (triphenyltetrazolium chloride) stain viable myocardium brick-red?", back: "Intact lactate dehydrogenase inside viable cells reduces TTC to brick-red formazan; infarcted areas remain pale." },
    ],
  },
  {
    subject: "PATHOLOGY",
    topicSlug: "cml",
    summary:
      "Myeloproliferative neoplasm driven by t(9;22) Philadelphia chromosome (BCR-ABL1 tyrosine kinase): three clinical phases, marked granulocytic leucocytosis, low LAP score, and leukemoid reaction differentiation.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "genetics-phases",
        heading: "1. Cytogenetics & Three Clinical Phases",
        contentMd:
          "- **Hallmark mutation:** **Philadelphia (Ph) chromosome — t(9;22)(q34;q11)** fusing **`BCR-ABL1`**, creating a **constitutively active tyrosine kinase** (targeted by **Imatinib**!).\n- **Three Clinical Phases:**\n  1. **Chronic Phase (85% at presentation):** Insidious fatigue, weight loss, **massive splenomegaly** (left upper quadrant fullness), **<10% blasts**.\n  2. **Accelerated Phase:** Rising blasts (**10–19%**), worsening basophilia (≥20%), refractory leucocytosis, thrombocytosis/thrombocytopenia.\n  3. **Blast Crisis:** **≥20% blasts** (resembles acute leukaemia — ~70% myeloid, ~30% lymphoid).",
      },
      {
        sectionKey: "lab-diff",
        heading: "2. Blood Smear, Bone Marrow & Leukemoid Reaction Comparison",
        contentMd:
          "- **CML Blood Smear:** Extreme **leucocytosis (often >100,000/µL)** showing **entire spectrum of granulocytic maturation ('garden party' smear)** with **myelocyte & neutrophil bulge**, **basophilia**, eosinophilia, and thrombocytosis.\n- **Bone Marrow:** Markedly hypercellular (**M:E ratio 10:1 to 30:1**), **sea-blue histiocytes / pseudo-Gaucher cells**.\n\n| Feature | Chronic Myeloid Leukaemia (CML) | Leukemoid Reaction |\n| --- | --- | --- |\n| **LAP (NAP) Score** | **Markedly LOW (<20)** | **HIGH (>100)** |\n| **Basophilia / Eosinophilia** | **Present** (prominent) | Absent |\n| **Toxic granulations / Döhle bodies** | Absent | **Present** (reactive infection) |\n| **Philadelphia t(9;22) / BCR-ABL1** | **Positive** | Negative |\n| Splenomegaly | **Massive** | Absent or minimal |",
      },
    ],
    mcqs: [
      {
        stem: "Which cytogenetic translocation generates the BCR-ABL1 fusion oncogene characteristic of CML?",
        difficulty: "FOUNDATION",
        explanation: "The Philadelphia chromosome arises from balanced reciprocal translocation t(9;22)(q34;q11), fusing BCR (chr 22) with ABL1 (chr 9).",
        options: [
          { label: "A", text: "t(15;17)", isCorrect: false, explanation: "Characteristic of acute promyelocytic leukaemia (APML)." },
          { label: "B", text: "t(9;22)", isCorrect: true, explanation: "Correct: Philadelphia chromosome producing constitutive BCR-ABL1 tyrosine kinase." },
          { label: "C", text: "t(8;14)", isCorrect: false, explanation: "Characteristic of Burkitt lymphoma (c-MYC)." },
          { label: "D", text: "t(14;18)", isCorrect: false, explanation: "Characteristic of follicular lymphoma (BCL2)." },
        ],
      },
      {
        stem: "Which laboratory finding clearly favours CML over a benign neutrophilic leukemoid reaction?",
        difficulty: "FOUNDATION",
        explanation: "CML shows a markedly decreased Leukocyte Alkaline Phosphatase (LAP/NAP) score, basophilia, and BCR-ABL1 positivity.",
        options: [
          { label: "A", text: "Markedly elevated LAP score", isCorrect: false, explanation: "Elevated LAP indicates a reactive leukemoid reaction." },
          { label: "B", text: "Prominent toxic granulations", isCorrect: false, explanation: "Seen in severe bacterial infection (leukemoid reaction)." },
          { label: "C", text: "Low LAP score with basophilia", isCorrect: true, explanation: "Correct: classic CML profile confirmed by BCR-ABL1 testing." },
          { label: "D", text: "Absence of splenomegaly", isCorrect: false, explanation: "CML classically produces massive splenomegaly." },
        ],
      },
    ],
    saq: {
      stem: "Compare CML and Leukemoid reaction in tabular form and mention the three phases of CML (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Phases: Chronic (<10% blasts, massive splenomegaly), Accelerated (10–19% blasts, ≥20% basophils), Blast crisis (≥20% blasts).\nTable: LAP score (low vs high), basophilia (present vs absent), toxic granulations/Döhle bodies (absent vs present), t(9;22)/BCR-ABL1 (+ vs -), splenomegaly (massive vs absent).",
    },
    flashcards: [
      { front: "Targeted first-line tyrosine kinase inhibitor in CML?", back: "Imatinib (blocks the ATP-binding pocket of BCR-ABL1 tyrosine kinase)." },
      { front: "Characteristic WBC differential feature of CML?", back: "Complete spectrum of granulocyte maturation with dual peaks ('bulge') at myelocytes and mature neutrophils + basophilia." },
    ],
  },
  {
    subject: "PATHOLOGY",
    topicSlug: "nephrotic-syndrome-pathogenesis-lab-diagnosis",
    summary:
      "Glomerular filtration barrier defect causing massive proteinuria (>3.5 g/day), hypoalbuminaemia, generalised oedema, and hyperlipidaemia: causes, pathogenesis, and lab findings.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "tetrad-pathogenesis",
        heading: "1. Classic Tetrad & Pathogenesis",
        contentMd:
          "**Nephrotic Syndrome** results from severe injury to the **glomerular filtration barrier** (loss of negative charge barrier and podocyte slit-diaphragm integrity).\n\n1. **Massive Proteinuria (>3.5 g/day in adults)** — mainly selective **albuminuria**.\n2. **Hypoalbuminaemia (<3 g/dL)** → ↓ plasma oncotic pressure → fluid shifts to interstitium.\n3. **Generalised Oedema (Anasarca):** Periorbital puffiness (morning) → pedal oedema, ascites, pleural effusion.\n4. **Hyperlipidaemia & Lipiduria:** Liver compensates for low oncotic pressure by increasing **lipoprotein synthesis** → fatty casts & **Maltese cross** bodies on polarised urine microscopy.\n\n**Complications:** **Hypercoagulability** (loss of **antithrombin III** → renal vein thrombosis!), **infections** (loss of IgG & factor B → *S. pneumoniae*), accelerated atherosclerosis.",
      },
      {
        sectionKey: "causes-diagnosis",
        heading: "2. Major Causes & Laboratory Diagnosis",
        contentMd:
          "- **Commonest in Children:** **Minimal Change Disease (MCD)** — normal light microscopy, **effacement of podocyte foot processes** on EM, **excellent steroid response**!\n- **Commonest in Adults:** **FSGS** (globally rising), **Membranous nephropathy** (subepithelial spikes), **Diabetic nephropathy** (Kimmelstiel-Wilson nodules), **Amyloidosis** (Congo red apple-green birefringence).\n- **Lab Workup:** 24-h urine protein **>3.5 g/day** (or spot PCR >3.5), **serum albumin <3 g/dL**, elevated **total cholesterol/LDL/triglycerides**, urine microscopy (**oval fat bodies, fatty casts**, minimal RBCs — unlike nephritic syndrome!).",
      },
    ],
    mcqs: [
      {
        stem: "Loss of which endogenous anticoagulant protein primarily explains the hypercoagulable state and renal vein thrombosis in Nephrotic Syndrome?",
        difficulty: "INTERMEDIATE",
        explanation: "Urinary loss of Antithrombin III (along with increased hepatic fibrinogen synthesis) drives venous thrombosis, classically renal vein thrombosis.",
        options: [
          { label: "A", text: "Factor VIII", isCorrect: false, explanation: "High-molecular-weight procoagulant, not lost in urine." },
          { label: "B", text: "Antithrombin III", isCorrect: true, explanation: "Correct: urinary loss of Antithrombin III predisposes to thromboembolism." },
          { label: "C", text: "Fibrinogen", isCorrect: false, explanation: "Actually elevated due to increased hepatic synthesis." },
          { label: "D", text: "Platelets", isCorrect: false, explanation: "Platelet count is normal or slightly increased." },
        ],
      },
      {
        stem: "What is the hallmark electron microscopy finding in Minimal Change Disease?",
        difficulty: "FOUNDATION",
        explanation: "Light microscopy and immunofluorescence appear normal; EM uniquely reveals diffuse effacement (fusion) of podocyte foot processes.",
        options: [
          { label: "A", text: "Subepithelial electron-dense humps", isCorrect: false, explanation: "Classic for post-streptococcal glomerulonephritis (PSGN)." },
          { label: "B", text: "Diffuse effacement of podocyte foot processes", isCorrect: true, explanation: "Correct: diagnostic hallmark of minimal change disease." },
          { label: "C", text: "Subendothelial wire-loop deposits", isCorrect: false, explanation: "Classic for diffuse proliferative lupus nephritis." },
          { label: "D", text: "Linear IgG immunofluorescence along GBM", isCorrect: false, explanation: "Classic for Goodpasture syndrome." },
        ],
      },
    ],
    saq: {
      stem: "Define Nephrotic syndrome, explain its pathogenesis, list common causes, and state its laboratory findings (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Tetrad: Proteinuria >3.5 g/d, hypoalbuminaemia <3 g/dL, anasarca/oedema, hyperlipidaemia/lipiduria.\nPathogenesis: Loss of GBM charge/podocyte barrier → albumin loss → ↓oncotic pressure → oedema & hepatic lipoprotein synthesis.\nCauses: Children (Minimal Change Disease); Adults (FSGS, Membranous, Diabetic nephropathy, Amyloidosis).\nComplications: Thromboembolism (loss of AT-III), encapsulated bacterial infections (loss of IgG).\nLabs: 24-h protein, spot PCR, oval fat bodies/fatty casts (Maltese cross).",
    },
    flashcards: [
      { front: "Most common cause of nephrotic syndrome in children?", back: "Minimal Change Disease (steroid-responsive; foot process effacement on EM)." },
      { front: "Key urine microscopy finding in nephrotic vs nephritic syndrome?", back: "Nephrotic: oval fat bodies / fatty casts (Maltese cross) · Nephritic: dysmorphic RBCs & RBC casts." },
    ],
  },
];
