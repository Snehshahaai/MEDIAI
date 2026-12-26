import type { Phase3LessonSeed } from "./types";

function makePath(
  topicSlug: string,
  summary: string,
  estimatedMinutes: number,
  sections: { key: string; heading: string; md: string }[],
  mcq1: { stem: string; explanation: string; options: [string, string, string, string]; correctIdx: 0 | 1 | 2 | 3 },
  mcq2: { stem: string; explanation: string; options: [string, string, string, string]; correctIdx: 0 | 1 | 2 | 3 },
  saqStem: string,
  saqOutline: string,
  flashcards: [string, string][]
): Phase3LessonSeed {
  const labels = ["A", "B", "C", "D"] as const;
  return {
    subject: "PATHOLOGY",
    topicSlug,
    summary,
    estimatedMinutes,
    sections: sections.map((s) => ({ sectionKey: s.key, heading: s.heading, contentMd: s.md })),
    mcqs: [
      {
        stem: mcq1.stem,
        difficulty: "FOUNDATION",
        explanation: mcq1.explanation,
        options: mcq1.options.map((text, idx) => ({
          label: labels[idx],
          text,
          isCorrect: idx === mcq1.correctIdx,
          explanation: idx === mcq1.correctIdx ? mcq1.explanation : "Incorrect — review the pathology concept summary above.",
        })),
      },
      {
        stem: mcq2.stem,
        difficulty: "INTERMEDIATE",
        explanation: mcq2.explanation,
        options: mcq2.options.map((text, idx) => ({
          label: labels[idx],
          text,
          isCorrect: idx === mcq2.correctIdx,
          explanation: idx === mcq2.correctIdx ? mcq2.explanation : "Incorrect — compare with high-yield exam criteria.",
        })),
      },
    ],
    saq: { stem: saqStem, modelAnswerOutline: saqOutline, marks: 5 },
    flashcards: flashcards.map(([front, back]) => ({ front, back })),
  };
}

export const ALL_2STAR_PATH_A: Phase3LessonSeed[] = [
  makePath(
    "adenocarcinoma-of-colon",
    "Colorectal adenocarcinoma arising mostly via adenoma-carcinoma sequence (APC→KRAS→TP53) or MSI pathway; distinct right vs left gross and clinical profiles.",
    16,
    [
      {
        key: "pathogenesis",
        heading: "Molecular Pathways & Risk Factors",
        md: "Colorectal adenocarcinoma is the most common GI malignancy (~98% of colorectal cancers). **Risk factors:** Low-fibre/high-red-meat diet, ulcerative colitis/Crohn colitis, Familial Adenomatous Polyposis (FAP), Lynch syndrome (HNPCC), and increasing age.\n\n- **Chromosomal Instability (CIN / Adenoma–Carcinoma sequence, ~80–85%):** Normal mucosa → *APC* mutation (Wnt/β-catenin activation) → *KRAS* mutation → loss of *SMAD4* (18q) → *TP53* mutation → invasive carcinoma.\n- **Microsatellite Instability (MSI, ~15%):** Defective DNA mismatch repair genes (*MLH1, MSH2, MSH6, PMS2*); classically right-sided, mucinous, prominent tumour-infiltrating lymphocytes (Lynch syndrome or sporadic *MLH1* hypermethylation).",
      },
      {
        key: "morphology",
        heading: "Right-Sided vs Left-Sided Colorectal Carcinoma",
        md: "| Feature | Right-Sided (Caecum / Ascending) | Left-Sided (Descending / Rectosigmoid) |\n|---|---|---|\n| **Gross appearance** | Polypoid, exophytic, fungating mass | Annular, constricting **'napkin-ring'** lesion |\n| **Lumen** | Wide — rarely obstructs early | Narrow — early bowel obstruction |\n| **Presentation** | Iron deficiency anaemia, fatigue, occult blood, mass | Altered bowel habits, haematochezia, colicky pain |\n| **Microscopy** | Often poorly differentiated or mucinous | Tall columnar malignant glands with **'dirty necrosis'** & desmoplasia |",
      },
    ],
    {
      stem: "Which genetic alteration is classically the earliest initiating event in the adenoma–carcinoma sequence?",
      explanation: "Loss of APC (5q21) activates β-catenin/Wnt signalling and causes mucosal hyperproliferation.",
      options: ["TP53 mutation", "APC tumour suppressor loss", "BRAF V600E", "SMAD4 deletion"],
      correctIdx: 1,
    },
    {
      stem: "A 66-year-old man presents with microcytic hypochromic anaemia and occult blood in stool without intestinal obstruction. Where is a colorectal tumour most likely located?",
      explanation: "Right-sided caecal/ascending colon cancers grow as exophytic masses in a wide lumen and bleed silently.",
      options: ["Sigmoid colon", "Rectum", "Caecum / ascending colon", "Anal canal"],
      correctIdx: 2,
    },
    "Describe the adenoma–carcinoma sequence and contrast right-sided versus left-sided colonic adenocarcinoma.",
    "1. Risk factors (diet, IBD, FAP, Lynch).\n2. CIN pathway: APC → KRAS → 18q/SMAD4 → TP53.\n3. MSI pathway: MMR defects (MLH1/MSH2).\n4. Side-by-side table: gross (exophytic vs napkin-ring), presentation (anaemia vs obstruction), microscopy (glands + dirty necrosis), staging (TNM), tumour marker (CEA for follow-up).",
    [
      ["'Napkin-ring' gross morphology indicates which side of colon carcinoma?", "Left-sided (descending/rectosigmoid) annular constricting adenocarcinoma."],
      ["Which tumour marker monitors recurrence of colorectal adenocarcinoma?", "Carcinoembryonic Antigen (CEA) — not recommended for population screening."],
    ]
  ),
  makePath(
    "aids",
    "HIV-1/2 targets CD4+ T cells via gp120/gp41 and CCR5/CXCR4, causing progressive immunodeficiency, opportunistic infections, and AIDS-defining malignancies.",
    18,
    [
      {
        key: "pathogenesis",
        heading: "Viral Entry, Targets & Immunopathogenesis",
        md: "HIV is a retrovirus (lentivirus) containing two copies of single-stranded RNA, reverse transcriptase, integrase, and protease. **Primary targets:** CD4+ helper T cells, macrophages, and dendritic cells.\n\n1. **Binding & Entry:** Envelope glycoprotein **gp120** binds CD4 + chemokine co-receptor (**CCR5** early/M-tropic; **CXCR4** late/T-tropic); **gp41** mediates membrane fusion.\n2. **Provirus:** Reverse transcriptase converts RNA→dsDNA; integrase inserts it into host genome.\n3. **CD4+ Depletion:** Direct viral lysis, pyroptosis, syncytia formation, CTL killing, and thymic exhaustion progressively drop CD4 count.\n4. **AIDS Diagnosis:** HIV infection with CD4 < **200 cells/µL** or an AIDS-defining condition.",
      },
      {
        key: "morphology",
        heading: "Stages, Lymph Node Pathology & Opportunistic Sequelae",
        md: "- **Acute Retro-viral Syndrome (3–6 weeks):** Mononucleosis-like illness; peak viraemia.\n- **Chronic / Latent Phase:** Viral replication persists in follicular dendritic cells of lymph nodes.\n- **Lymph Node Changes:** Early follicular hyperplasia → follicular involution/lysis → burnt-out lymphoid depletion.\n- **Opportunistic Infections:** *Pneumocystis jirovecii*, TB, *Cryptococcus neoformans*, *Toxoplasma gondii*, CMV, MAC (CD4 <50).\n- **Malignancies:** Kaposi sarcoma (HHV-8), Primary CNS / Burkitt / DLBCL lymphoma (EBV), invasive cervical carcinoma (HPV).",
      },
    ],
    {
      stem: "Which HIV envelope glycoprotein mediates fusion of the viral envelope with the host CD4+ cell membrane?",
      explanation: "gp120 attaches to CD4 and CCR5/CXCR4 co-receptors; gp41 mediates membrane fusion.",
      options: ["p24", "gp120", "gp41", "Reverse transcriptase"],
      correctIdx: 2,
    },
    {
      stem: "Histopathology of an early-stage HIV lymph node classically shows:",
      explanation: "Early HIV causes florid follicular hyperplasia with irregular/serpiginous germinal centres and follicle lysis; depletion occurs late.",
      options: ["Complete lymphoid depletion", "Florid follicular hyperplasia with irregular germinal centres", "Reed–Sternberg cells", "Caseating granulomas throughout"],
      correctIdx: 1,
    },
    "Discuss the pathogenesis of AIDS, lymph node morphology across stages, and major AIDS-defining opportunistic infections and tumours.",
    "1. Definition of AIDS (CD4 <200/µL or AIDS-defining illness).\n2. Entry (gp120→CD4+CCR5/CXCR4, gp41 fusion) & proviral integration.\n3. Mechanisms of CD4 loss.\n4. Three clinical/lymph node stages (hyperplasia → involution → depletion).\n5. Opportunistic infections by CD4 threshold & tumours (Kaposi, EBV lymphomas, HPV cervical cancer).",
    [
      ["Co-receptors used by HIV-1 on macrophages vs T cells?", "CCR5 (early, M-tropic) and CXCR4 (late, T-tropic)."],
      ["CD4 threshold defining AIDS in an HIV-positive patient?", "< 200 cells/µL (or presence of an AIDS-defining illness)."],
    ]
  ),
  makePath(
    "aml-all",
    "Acute leukaemias feature ≥20% bone marrow blasts with rapid cytopenias; AML shows Auer rods/MPO+ myeloblasts, while ALL shows TdT+/PAS+ lymphoblasts.",
    16,
    [
      {
        key: "definition",
        heading: "Diagnostic Threshold & Classification",
        md: "Acute leukaemia is a clonal proliferation of immature haematopoietic blasts causing marrow failure (anaemia, thrombocytopenia, neutropenia) with **≥20% blasts** in bone marrow or peripheral blood (WHO allows <20% with defining translocations such as t(8;21), inv(16), t(15;17)).\n\n- **ALL (Acute Lymphoblastic Leukaemia):** Peak in children (2–5 years); B-ALL (~85%) or T-ALL (mediastinal mass, teens).\n- **AML (Acute Myeloid Leukaemia):** Predominantly adults (median >60 years); APL (M3) has **t(15;17) PML-RARA** and high DIC risk, treated with ATRA.",
      },
      {
        key: "comparison",
        heading: "Myeloblast (AML) vs Lymphoblast (ALL)",
        md: "| Feature | AML (Myeloblast) | ALL (Lymphoblast) |\n|---|---|---|\n| **Age peak** | Adults | Children |\n| **Chromatin & nucleoli** | Fine lacy chromatin, **3–5 prominent nucleoli** | Condensed chromatin, **0–2 inconspicuous nucleoli** |\n| **Cytoplasm & granules** | Moderate, **Auer rods** (pathognomonic) | Scant, agranular |\n| **Cytochemistry** | **Myeloperoxidase (MPO)+**, Sudan Black B+, NSE+ (monocytic) | **PAS+ (block positivity)**, MPO−, SBB− |\n| **Immunophenotyping** | CD13, CD33, CD117, MPO | **TdT+**, CD10/CD19/CD20 (B-ALL), CD3/CD7 (T-ALL) |",
      },
    ],
    {
      stem: "Auer rods are fused primary azurophilic granules diagnostic of which condition?",
      explanation: "Auer rods are classically present in myeloblasts of Acute Myeloid Leukaemia (especially APL/M3).",
      options: ["ALL", "AML", "CLL", "Multiple myeloma"],
      correctIdx: 1,
    },
    {
      stem: "Which cytochemical and marker combination favours B-cell Acute Lymphoblastic Leukaemia (B-ALL)?",
      explanation: "Lymphoblasts are MPO-negative, show PAS block positivity, and express nuclear TdT with CD10/CD19.",
      options: ["MPO+, CD13+, CD33+", "PAS block+, TdT+, CD19+", "TRAP+, CD11c+", "NSE+, CD14+"],
      correctIdx: 1,
    },
    "Differentiate AML from ALL based on epidemiology, morphology, cytochemistry, immunophenotyping, and key translocations.",
    "1. WHO ≥20% blast criterion & marrow failure triad.\n2. Comparison table (age, blast morphology, Auer rods, MPO/SBB/PAS, TdT/CD markers).\n3. High-yield translocations: APL t(15;17) PML-RARA + DIC, t(8;21); ALL t(12;21) good vs t(9;22) poor prognosis.",
    [
      ["Translocation and classic complication of Acute Promyelocytic Leukaemia (M3)?", "t(15;17) PML-RARA; high risk of Disseminated Intravascular Coagulation (DIC)."],
      ["Nuclear enzyme marker characteristic of lymphoblasts (ALL)?", "Terminal deoxynucleotidyl Transferase (TdT)."],
    ]
  ),
  makePath(
    "blood-component-therapy",
    "Targeted transfusion of PRBC, platelets, FFP, and cryoprecipitate maximises clinical benefit while minimising volume overload and transfusion reactions.",
    12,
    [
      {
        key: "components",
        heading: "Major Blood Components & Storage Conditions",
        md: "| Component | Storage | Shelf Life | Primary Indication |\n|---|---|---|---|\n| **Packed RBCs (PRBC)** | 2–6 °C | 35–42 days (CPDA-1/SAGM) | Symptomatic anaemia / acute blood loss (↑Hb ~1 g/dL per unit) |\n| **Platelet Concentrate** | 20–24 °C with constant agitation | 5 days | Severe thrombocytopenia / active bleeding |\n| **Fresh Frozen Plasma (FFP)** | ≤ −18 °C (or −30 °C) | 1 year | Multiple clotting factor deficiency, warfarin reversal, TTP |\n| **Cryoprecipitate** | ≤ −18 °C | 1 year | **Factor VIII, vWF, Fibrinogen (I), XIII, fibronectin** |",
      },
      {
        key: "principles",
        heading: "Key Advantages & Bedside Safety",
        md: "- Avoids unnecessary whole-blood volume overload (especially in heart failure/elderly).\n- Allows optimal storage temperature for each fragile element (platelets lose function if refrigerated).\n- Reduces alloimmunisation and metabolic complications (citrate toxicity, hyperkalaemia).\n- Always verify ABO/Rh, crossmatch, patient identity at bedside, and monitor first 15 minutes for febrile/haemolytic reactions.",
      },
    ],
    {
      stem: "At what temperature and condition must platelet concentrates be stored?",
      explanation: "Platelets are stored at 20–24 °C under continuous gentle agitation for up to 5 days to preserve viability.",
      options: ["2–6 °C static", "20–24 °C with agitation", "−18 °C frozen", "37 °C incubator"],
      correctIdx: 1,
    },
    {
      stem: "Which clotting factor profile is enriched in cryoprecipitate?",
      explanation: "Cryoprecipitate is rich in Factor VIII, vWF, Fibrinogen (Factor I), Factor XIII, and fibronectin.",
      options: ["Factors II, VII, IX, X", "Factor VIII, vWF, Fibrinogen, XIII", "Antithrombin III and Protein C", "Factors V and XI only"],
      correctIdx: 1,
    },
    "Tabulate four blood components with their storage temperature, shelf life, contents, and main clinical indications.",
    "1. Rationale of component therapy over whole blood.\n2. Table covering PRBC, Platelets, FFP, Cryoprecipitate.\n3. Note rise per unit (1 unit PRBC ≈ +1 g/dL Hb).\n4. One safety line on leukoreduction / bacterial risk of room-temp platelets.",
    [
      ["Which blood component carries the highest risk of bacterial contamination?", "Platelets (stored at room temperature 20–24 °C)."],
      ["Expected Hb rise after transfusing 1 unit of packed RBCs in an average adult?", "Approximately 1 g/dL (Hct +3%)."],
    ]
  ),
  makePath(
    "bone-marrow-aspiration-v-s-bm-biopsy",
    "Bone marrow aspiration yields superior cytological detail, while trephine biopsy preserves architecture for cellularity, fibrosis, granulomas, and focal infiltrates.",
    12,
    [
      {
        key: "comparison",
        heading: "Aspiration vs Trephine Biopsy Comparison",
        md: "| Feature | Bone Marrow Aspiration | Bone Marrow Trephine Biopsy |\n|---|---|---|\n| **Needle** | **Salah / Klima** needle | **Jamshidi** needle |\n| **Common site** | Posterior superior iliac spine (PSIS); sternum (adults only, rare) | PSIS exclusively |\n| **Specimen** | Liquid marrow smear | Core cylindrical bone + marrow (requires decalcification) |\n| **Strength** | Excellent **individual cell morphology**, M:E ratio, blast %, iron stores (Prussian blue) | True **cellularity**, architecture, **reticulin/fibrosis**, granulomas, metastases |\n| **Dry tap** | Fails in myelofibrosis / hairy cell leukaemia | **Mandatory diagnostic test** on dry tap |",
      },
      {
        key: "indications",
        heading: "Classic Clinical Indications",
        md: "- **Aspiration preferred:** Acute leukaemia subtyping, megaloblastic anaemia, ITP, kala-azar/LD bodies, multiple myeloma.\n- **Biopsy mandatory:** Aplastic anaemia, myelofibrosis, Hodgkin/NHL staging, metastatic carcinoma, miliary TB granulomas, unexplained 'dry tap'.",
      },
    ],
    {
      stem: "Which needle is classically used to obtain a bone marrow trephine biopsy core?",
      explanation: "The Jamshidi needle obtains a core trephine biopsy; Salah and Klima needles are used for aspiration.",
      options: ["Salah needle", "Klima needle", "Jamshidi needle", "Vim-Silverman liver needle"],
      correctIdx: 2,
    },
    {
      stem: "In which situation is a bone marrow trephine biopsy strictly superior to aspiration?",
      explanation: "Aplastic anaemia and myelofibrosis require true marrow architecture and reticulin assessment, often producing a dry tap on aspiration.",
      options: ["Counting M:E ratio on individual blasts", "Assessing marrow cellularity and myelofibrosis after dry tap", "Detecting intracellular Howell-Jolly bodies", "Rapid iron stain on crush smear"],
      correctIdx: 1,
    },
    "Compare bone marrow aspiration and bone marrow trephine biopsy including needles, sites, stains, advantages, and indications.",
    "1. Definitions.\n2. Side-by-side table: needle (Salah/Klima vs Jamshidi), site (PSIS), smear vs core, processing (decalcification), cellular detail vs architecture.\n3. Key indications for each & meaning of 'dry tap'.",
    [
      ["Aspiration vs biopsy needles?", "Aspiration: Salah / Klima. Trephine biopsy: Jamshidi."],
      ["Three classic causes of a 'dry tap'?", "Myelofibrosis, hairy cell leukaemia, packed marrow (acute leukaemia), or metastatic infiltration."],
    ]
  ),
  makePath(
    "bph",
    "Benign Prostatic Hyperplasia is an androgen (DHT)-driven nodular hyperplasia of the periurethral transition zone causing LUTS without premalignant transformation.",
    12,
    [
      {
        key: "pathogenesis",
        heading: "Pathogenesis & Zonal Anatomy",
        md: "BPH is an extremely common benign enlargement of the prostate in men >50 years involving **both glandular epithelial and fibromuscular stromal hyperplasia**.\n\n- **Hormonal driver:** Testosterone → **Dihydrotestosterone (DHT)** by **5α-reductase type 2** in stromal cells → paracrine growth factors (KGF, FGF, TGF-β) → stromal proliferation + reduced epithelial apoptosis.\n- **Zone affected:** **Transition / periurethral zone** (causes early urinary obstruction). *Contrast:* Prostatic adenocarcinoma arises mainly in the **peripheral zone** (posterior lobe).",
      },
      {
        key: "morphology",
        heading: "Morphology & Clinical Features",
        md: "- **Gross:** Enlarged (up to 60–200 g), firm, rubbery, well-circumscribed **nodular** prostate compressing the urethra into a slit.\n- **Microscopy:** Hyperplastic glands lined by **two cell layers** (inner tall columnar secretory + outer flattened **basal cell layer** — retained basal layer rules out carcinoma!), corpora amylacea, papillary infoldings, and proliferating fibromuscular stroma.\n- **Complications:** Urinary hesitancy, weak stream, nocturia, retention, bladder hypertrophy/trabeculation/diverticula, UTI, calculi, hydronephrosis. **Not premalignant.**",
      },
    ],
    {
      stem: "Which enzyme converts testosterone to dihydrotestosterone (DHT) inside prostatic stromal cells in BPH?",
      explanation: "5α-reductase type 2 converts testosterone into the more potent androgen DHT, targeted by finasteride.",
      options: ["Aromatase", "5α-reductase type 2", "17α-hydroxylase", "PDE-5"],
      correctIdx: 1,
    },
    {
      stem: "Which microscopic finding reliably distinguishes benign prostatic hyperplasia from prostatic adenocarcinoma?",
      explanation: "BPH glands preserve the outer basal cell layer (p63/HMWCK+); adenocarcinoma lacks basal cells.",
      options: ["Presence of corpora amylacea", "Preserved outer basal cell layer", "Tall columnar epithelium", "Fibromuscular stroma"],
      correctIdx: 1,
    },
    "Describe the pathogenesis, zonal localisation, gross/microscopic features, and complications of BPH.",
    "1. DHT mechanism (5α-reductase type 2, paracrine factors).\n2. Transition/periurethral zone vs peripheral zone (cancer).\n3. Gross nodularity & slit-like urethra.\n4. Microscopy: dual layer (inner columnar + outer basal), corpora amylacea, stromal hyperplasia.\n5. LUTS & urinary tract complications; note not premalignant.",
    [
      ["Prostate zone for BPH vs prostate carcinoma?", "BPH: transition/periurethral zone. Carcinoma: peripheral zone."],
      ["Key histologic clue confirming benign prostatic glands?", "Intact outer basal cell layer (lost in adenocarcinoma)."],
    ]
  ),
  makePath(
    "causes-of-pancytopenia",
    "Pancytopenia combines anaemia, leukopenia, and thrombocytopenia; classify systematically into hypocellular marrow, cellular marrow with dysplasia/infiltration, and peripheral destruction.",
    12,
    [
      {
        key: "classification",
        heading: "Pathophysiological Classification of Pancytopenia",
        md: "**Definition:** Simultaneous reduction in all three formed blood lineages — RBCs (anaemia), WBCs (leukopenia), and platelets (thrombocytopenia).\n\n1. **Decreased Production (Hypocellular Marrow):** Aplastic anaemia (idiopathic, drugs like chloramphenicol, radiation, Fanconi anaemia, parvovirus B19/viral hepatitis), severe acute malnutrition.\n2. **Ineffective Haematopoiesis (Normo-/Hypercellular Marrow):** **Megaloblastic anaemia** (most common reversible cause in India!), Myelodysplastic Syndromes (MDS).\n3. **Marrow Replacement / Infiltration:** Acute leukaemia, lymphoma, multiple myeloma, metastatic carcinoma, myelofibrosis, miliary TB, visceral leishmaniasis.\n4. **Increased Peripheral Destruction:** **Hypersplenism** (portal hypertension/cirrhosis, tropical splenomegaly), PNH, severe SLE/sepsis.",
      },
      {
        key: "approach",
        heading: "Diagnostic Workup",
        md: "- **CBC + Peripheral Smear:** Look for macro-ovalocytes + hypersegmented neutrophils (megaloblastic), blasts (leukaemia), fragmented RBCs (DIC/TTP).\n- **Reticulocyte Count:** Low in marrow failure; relatively elevated/normal in peripheral destruction.\n- **Bone Marrow Aspiration + Trephine Biopsy:** Essential to separate hypocellular (aplastic) vs hypercellular (megaloblastic/MDS/leukaemia) vs fibrotic/granulomatous marrow.",
      },
    ],
    {
      stem: "Which reversible cause of pancytopenia presents with a hypercellular bone marrow and hypersegmented neutrophils?",
      explanation: "Megaloblastic anaemia causes ineffective haematopoiesis with hypercellular marrow, macro-ovalocytes, and hypersegmented neutrophils.",
      options: ["Aplastic anaemia", "Megaloblastic anaemia", "Myelofibrosis", "Drug-induced marrow aplasia"],
      correctIdx: 1,
    },
    {
      stem: "Which initial laboratory test best differentiates decreased marrow production from peripheral destruction in pancytopenia?",
      explanation: "A low reticulocyte count indicates marrow production failure, whereas adequate/raised reticulocytes suggest peripheral destruction.",
      options: ["ESR", "Reticulocyte count", "Serum uric acid", "Bleeding time"],
      correctIdx: 1,
    },
    "Define pancytopenia, classify its causes systematically, and outline the laboratory approach.",
    "1. Definition (↓Hb, ↓WBC, ↓Platelets).\n2. Four buckets: hypocellular (aplastic), ineffective (megaloblastic, MDS), infiltration (leukaemia, myeloma, TB, metastasis), peripheral destruction (hypersplenism, PNH, SLE).\n3. Workup: smear, reticulocyte count, B12/folate, marrow aspiration + trephine biopsy.",
    [
      ["Commonest reversible cause of pancytopenia with hypercellular marrow in India?", "Megaloblastic anaemia (B12/folate deficiency)."],
      ["Define hypersplenism triad.", "Splenomegaly + pancytopenia (or bicytopenia) + normal/hypercellular marrow reversing after splenectomy."],
    ]
  ),
  makePath(
    "classification-of-breast-lesions",
    "Breast lesions divide into inflammatory, benign/non-proliferative, proliferative (with/without atypia), fibroepithelial, and malignant (in situ vs invasive carcinoma).",
    12,
    [
      {
        key: "classification",
        heading: "WHO-Aligned Practical Classification",
        md: "1. **Inflammatory Lesions:** Acute mastitis (lactational, *S. aureus*), mammary duct ectasia, fat necrosis.\n2. **Benign Epithelial (Risk of subsequent carcinoma):**\n   - *Non-proliferative (1× risk):* Simple cysts, apocrine metaplasia, mild hyperplasia, fibrosis.\n   - *Proliferative without atypia (1.5–2×):* Moderate/florid ductal hyperplasia, sclerosing adenosis, intraductal papilloma (bloody nipple discharge).\n   - *Proliferative with atypia (4–5×):* Atypical Ductal Hyperplasia (ADH), Atypical Lobular Hyperplasia (ALH).\n3. **Fibroepithelial Tumours:** **Fibroadenoma** (most common benign tumour in young women), **Phyllodes tumour**.\n4. **Malignant Tumours:**\n   - *In situ:* **DCIS** (ductal, comedo/cribriform/solid), **LCIS** (bilateral risk marker, E-cadherin loss).\n   - *Invasive:* **Invasive Ductal Carcinoma (NST/NOS, ~75–80%)**, Invasive Lobular Carcinoma (single-file cells, E-cadherin−), Medullary, Mucinous, Tubular, Inflammatory carcinoma (*peau d'orange*).",
      },
    ],
    {
      stem: "Which benign breast lesion carries the highest relative risk (4–5×) for developing subsequent invasive carcinoma?",
      explanation: "Proliferative disease with atypia (ADH/ALH) elevates subsequent carcinoma risk 4–5 fold.",
      options: ["Simple cyst", "Fibroadenoma", "Atypical ductal hyperplasia (ADH)", "Sclerosing adenosis"],
      correctIdx: 2,
    },
    {
      stem: "Loss of E-cadherin expression and 'single-file' infiltrating tumour cells characterise:",
      explanation: "Invasive Lobular Carcinoma (ILC) classically loses E-cadherin (CDH1), yielding discohesive single-file Indian-file cords.",
      options: ["Invasive ductal carcinoma (NST)", "Invasive lobular carcinoma", "Medullary carcinoma", "Phyllodes tumour"],
      correctIdx: 1,
    },
    "Classify breast lesions into inflammatory, benign epithelial, fibroepithelial, in situ, and invasive malignant categories.",
    "1. Inflammatory (mastitis, fat necrosis, duct ectasia).\n2. Epithelial risk stratification (non-proliferative 1×, proliferative w/o atypia 1.5–2×, atypia 4–5×).\n3. Fibroepithelial (fibroadenoma, phyllodes).\n4. In situ (DCIS, LCIS) & invasive (NST, ILC, mucinous, medullary, tubular).",
    [
      ["Most common malignant histologic subtype of breast cancer?", "Invasive Ductal Carcinoma (No Special Type / NST, ~75–80%)."],
      ["Classic cause of bloody nipple discharge from a large central duct?", "Intraductal papilloma."],
    ]
  ),
  makePath(
    "classification-of-ovarian-tumours",
    "Ovarian tumours are classified by cell of origin into surface epithelial (~65–70%), germ cell (~15–20%), sex cord–stromal (~5–10%), and metastatic (Krukenberg).",
    12,
    [
      {
        key: "classification",
        heading: "WHO Classification by Cell of Origin",
        md: "| Category | Share | Key Examples | Hallmark / Marker |\n|---|---|---|---|\n| **Surface Epithelial** | ~65–70% | Serous, Mucinous, Endometrioid, Clear cell, Brenner | **CA-125**, Psammoma bodies (serous) |\n| **Germ Cell** | ~15–20% | Teratoma (mature/immature), **Dysgerminoma**, Yolk sac (endodermal sinus), Choriocarcinoma | **AFP** (yolk sac), **β-hCG** (choriocarcinoma), **LDH** (dysgerminoma), Schiller–Duval bodies |\n| **Sex Cord–Stromal** | ~5–10% | **Granulosa cell tumour**, Thecoma, Fibroma, Sertoli–Leydig | **Call–Exner bodies**, inhibin, Meigs syndrome (fibroma) |\n| **Metastatic** | ~5% | **Krukenberg tumour** (usually gastric signet-ring) | Bilateral, mucin-rich signet-ring cells |",
      },
      {
        key: "note",
        heading: "Quick Clinical Pearls",
        md: "- **Surface epithelial:** Predominately middle-aged/older women; divided into benign, borderline, and malignant.\n- **Germ cell:** Commonest ovarian neoplasms in children/young women (<20 years).\n- **Meigs syndrome:** Ovarian fibroma + right-sided pleural effusion + ascites.",
      },
    ],
    {
      stem: "Schiller–Duval bodies and elevated serum AFP are diagnostic of which ovarian tumour?",
      explanation: "Endodermal sinus (yolk sac) tumour secretes AFP and displays characteristic Schiller–Duval perivascular bodies.",
      options: ["Dysgerminoma", "Yolk sac tumour", "Granulosa cell tumour", "Brenner tumour"],
      correctIdx: 1,
    },
    {
      stem: "Which classic triad defines Meigs syndrome?",
      explanation: "Meigs syndrome consists of a benign ovarian fibroma, ascites, and (usually right-sided) pleural effusion.",
      options: ["Serous cystadenocarcinoma + ascites + hypercalcaemia", "Ovarian fibroma + ascites + pleural effusion", "Granulosa tumour + precocious puberty + endometrial hyperplasia", "Brenner tumour + Walthard rests + diabetes"],
      correctIdx: 1,
    },
    "Classify ovarian tumours according to their cell of origin with one example and hallmark marker/feature for each group.",
    "1. Surface epithelial (serous/mucinous/endometrioid/Brenner; CA-125).\n2. Germ cell (teratoma, dysgerminoma/LDH, yolk sac/AFP, choriocarcinoma/hCG).\n3. Sex cord-stromal (granulosa/Call-Exner/inhibin, fibroma/Meigs, Sertoli-Leydig/virilisation).\n4. Metastatic (Krukenberg — bilateral signet-ring cells from stomach).",
    [
      ["What is a Krukenberg tumour?", "Bilateral metastatic ovarian tumour composed of mucin-filled signet-ring cells, usually from gastric carcinoma."],
      ["Histologic hallmark of granulosa cell tumour?", "Call–Exner bodies (small gland-like follicles filled with eosinophilic fluid) and coffee-bean nuclei."],
    ]
  ),
  makePath(
    "classification-of-testicular-tumors",
    "95% of testicular tumours are germ cell tumours (GCTs), split clinically into radiosensitive Seminomatous GCTs and aggressive Non-Seminomatous GCTs (NSGCTs).",
    12,
    [
      {
        key: "classification",
        heading: "Germ Cell vs Sex Cord–Stromal Tumours",
        md: "**Most testicular tumours (~95%) are malignant Germ Cell Tumours** presenting as a painless firm testicular enlargement in men aged 15–35 years (risk factor: cryptorchidism).\n\n1. **Seminomatous GCT (~50%):** Classical **seminoma** (fried-egg cells, fibrous septa + lymphocytes, **PLAP+**, radiosensitive, good prognosis), spermatocytic tumour (older men).\n2. **Non-Seminomatous GCT (NSGCT):**\n   - **Embryonal carcinoma:** Haemorrhagic/necrotic, pleomorphic, **CD30+**.\n   - **Yolk sac (endodermal sinus) tumour:** Commonest in **children <3 years**; **AFP↑**, Schiller–Duval bodies.\n   - **Choriocarcinoma:** Syncytiotrophoblast + cytotrophoblast, **β-hCG↑↑**, early haematogenous spread.\n   - **Teratoma:** Mature/immature elements from ≥2 germ layers.\n   - **Mixed GCT:** Most common overall clinical pattern (~60% contain ≥2 elements).\n3. **Sex Cord–Stromal (~5%):** **Leydig cell tumour** (Reinke crystals, precocious puberty/gynaecomastia), **Sertoli cell tumour**.",
      },
    ],
    {
      stem: "Which germ cell tumour is the most common testicular neoplasm in boys under 3 years of age?",
      explanation: "Yolk sac tumour (endodermal sinus tumour) is the commonest testicular tumour in infants/young boys and raises AFP.",
      options: ["Classical seminoma", "Yolk sac tumour", "Choriocarcinoma", "Spermatocytic tumour"],
      correctIdx: 1,
    },
    {
      stem: "Reinke crystalloids seen in the cytoplasm of tumour cells are classic for:",
      explanation: "Rod-shaped eosinophilic Reinke crystalloids are characteristic of Leydig cell tumours.",
      options: ["Seminoma", "Leydig cell tumour", "Embryonal carcinoma", "Sertoli cell tumour"],
      correctIdx: 1,
    },
    "Classify testicular tumours and differentiate seminomatous from non-seminomatous germ cell tumours.",
    "1. GCT (95%) vs Sex cord-stromal (5%: Leydig/Sertoli).\n2. Seminoma vs NSGCT subtypes (embryonal, yolk sac, choriocarcinoma, teratoma, mixed).\n3. Markers: AFP (yolk sac), β-hCG (choriocarcinoma), LDH (burden), PLAP (seminoma).\n4. Note radiosensitivity of seminoma vs early blood spread of NSGCT.",
    [
      ["Single strongest congenital risk factor for testicular GCT?", "Cryptorchidism (undescended testis) — increases risk ~3–10×."],
      ["Which testicular tumour spreads earliest haematogenously with marked β-hCG elevation?", "Choriocarcinoma."],
    ]
  ),
  makePath(
    "coomb-s-test",
    "Direct Coombs (DAT) detects antibodies/complement already bound to patient RBCs in vivo, whereas Indirect Coombs (IAT) detects free circulating antibodies in serum.",
    12,
    [
      {
        key: "comparison",
        heading: "Direct (DAT) vs Indirect (IAT) Coombs Test",
        md: "Uses **anti-human globulin (Coombs reagent)** to agglutinate RBCs coated with incomplete (IgG) antibodies or complement (C3d).\n\n| Feature | Direct Coombs (DAT) | Indirect Coombs (IAT) |\n|---|---|---|\n| **What it detects** | Antibodies/C3d **bound to patient RBCs in vivo** | **Free antibodies in patient serum** (sensitisation in vitro) |\n| **Procedure** | Wash patient RBCs → add Coombs reagent directly | Incubate patient serum + reagent O RBCs → wash → add Coombs reagent |\n| **Key indications** | **AIHA**, **HDN (newborn cord blood)**, acute **haemolytic transfusion reaction**, drug-induced haemolysis (methyldopa) | **Cross-matching**, **antenatal Rh antibody screening (mother)**, antibody panel identification |",
      },
      {
        key: "pearl",
        heading: "Quick Memory Hook",
        md: "- **DAT = D**irectly on **baby's / patient's RBCs** (in vivo binding).\n- **IAT = I**n **mother's serum / recipient serum** (detecting free antibodies before transfusion or across placenta).",
      },
    ],
    {
      stem: "Which Coombs test is performed on the newborn's cord blood to confirm Haemolytic Disease of the Newborn (HDN)?",
      explanation: "Maternal IgG anti-D coats the baby's RBCs in vivo, detected directly by the Direct Antiglobulin Test (DAT).",
      options: ["Direct Coombs test (DAT)", "Indirect Coombs test (IAT)", "Paul–Bunnell test", "Ham test"],
      correctIdx: 0,
    },
    {
      stem: "Before transfusing blood, detecting unexpected free IgG antibodies in the recipient's serum uses:",
      explanation: "The Indirect Coombs Test (IAT) incubates recipient serum with donor/screening RBCs before adding anti-human globulin.",
      options: ["Direct Coombs test", "Indirect Coombs test", "Osmotic fragility", "Schumm test"],
      correctIdx: 1,
    },
    "Explain the principle, procedure, and clinical indications of Direct and Indirect Coombs tests.",
    "1. Principle: incomplete IgG antibodies cannot bridge zeta potential; anti-human globulin cross-links coated RBCs.\n2. DAT steps + indications (AIHA, HDN infant, HTR, drugs).\n3. IAT steps + indications (cross-match, antenatal Rh mother, antibody screen).\n4. Note monospecific AHG (anti-IgG vs anti-C3d).",
    [
      ["Coombs reagent consists of?", "Poly- or monospecific anti-human globulin (anti-IgG and/or anti-C3d)."],
      ["Why is DAT negative in pure intravascular non-immune haemolysis (e.g., G6PD)?", "Because no antibodies or complement coat the RBC membrane."],
    ]
  ),
  makePath(
    "crohn-s-disease",
    "Crohn disease is a chronic transmural, granulomatous IBD with skip lesions anywhere from mouth to anus (terminal ileum most common).",
    14,
    [
      {
        key: "features",
        heading: "Pathology & Classic Morphology",
        md: "An immune-mediated **transmural** inflammatory bowel disease affecting any segment of the GI tract (**terminal ileum** most common), classically in young adults with right-lower-quadrant pain, non-bloody diarrhoea, and malabsorption.\n\n- **Gross:** **Skip lesions** (sharp demarcation from normal mucosa), thick **'hose-pipe' rubbery wall**, **creeping fat** (mesenteric fat wrapping serosa), **cobblestone mucosa** (deep linear longitudinal ulcers + oedematous islands), narrow **string sign** on barium.\n- **Microscopy:** **Transmural** lymphocytic inflammation, **non-caseating epithelioid granulomas** (~50% — diagnostic clue), deep fissuring ulcers, pyloric metaplasia, lymphoid aggregates.",
      },
      {
        key: "complications",
        heading: "Complications & Extraintestinal Features",
        md: "- **Intestinal:** **Fistulae** (enteroenteric, enterovesical, enterocutaneous), perianal abscesses, **fibrous strictures/obstruction**, malabsorption (B12/bile salts), modest colorectal cancer risk.\n- **Extraintestinal:** Migratory polyarthritis, erythema nodosum, uveitis, ankylosing spondylitis, kidney stones (calcium oxalate).\n- **Smoking:** **Worsens** Crohn disease (*protective* in ulcerative colitis).",
      },
    ],
    {
      stem: "Which microscopic feature is most characteristic of Crohn disease compared with ulcerative colitis?",
      explanation: "Non-caseating epithelioid granulomas and transmural lymphoid inflammation strongly favour Crohn disease.",
      options: ["Crypt abscesses confined to mucosa", "Non-caseating granulomas with transmural inflammation", "Pseudopolyps limited to rectum", "Toxic megacolon"],
      correctIdx: 1,
    },
    {
      stem: "Why is 'creeping fat' classically seen on gross inspection in Crohn disease?",
      explanation: "Transmural inflammation triggers mesenteric fat proliferation wrapping around the serosal surface of the bowel.",
      options: ["Diffuse mucosal oedema", "Mesenteric fat wrapping around inflamed bowel serosa", "Submucosal lipomatosis", "Portal hypertension"],
      correctIdx: 1,
    },
    "Describe the gross, microscopic features, and complications of Crohn disease.",
    "1. Site (mouth–anus, terminal ileum), skip lesions.\n2. Gross: cobblestone mucosa, creeping fat, thick wall/strictures, fissures.\n3. Microscopy: transmural inflammation, non-caseating granulomas, lymphoid aggregates.\n4. Complications: fistulae, strictures, malabsorption, perianal disease, extraintestinal manifestations.",
    [
      ["Barium X-ray hallmark of terminal ileal Crohn stricture?", "Kantor's 'string sign'."],
      ["Effect of cigarette smoking on Crohn disease vs Ulcerative Colitis?", "Worsens Crohn disease; paradoxically reduces flares in Ulcerative Colitis."],
    ]
  ),
  makePath(
    "deficiency-of-vit-a-vit-d",
    "Vitamin A deficiency impairs vision and epithelial differentiation (Bitot spots, keratomalacia); Vitamin D deficiency impairs bone mineralisation causing rickets (children) and osteomalacia (adults).",
    14,
    [
      {
        key: "vita",
        heading: "Vitamin A Deficiency",
        md: "**Functions:** Visual pigment synthesis (**rhodopsin** in rods), maintenance of mucosal/ocular **epithelial differentiation**, immunity.\n\n- **Ocular features (Xerophthalmia):** Earliest = **night blindness (nyctalopia)** → conjunctival xerosis → **Bitot spots** (triangular keratinised foamy plaques) → corneal xerosis → **keratomalacia** (corneal ulceration/liquefaction → blindness).\n- **Extra-ocular:** **Squamous metaplasia** of respiratory/urinary tracts (infections, calculi), **follicular hyperkeratosis (phrynoderma — 'toad skin')**.",
      },
      {
        key: "vitd",
        heading: "Vitamin D Deficiency — Rickets & Osteomalacia",
        md: "**Functions:** Active calcitriol (1,25-(OH)₂D) increases intestinal **Ca²⁺ and PO₄³⁻ absorption** and regulates bone mineralisation.\n\n- **Pathology:** Failure of **mineralisation of osteoid matrix** → excess unmineralised **osteoid seams**.\n- **Rickets (before epiphyseal closure):** Craniotabes, frontal bossing, **rachitic rosary** (costochondral junctions), **Harrison sulcus**, pigeon chest (pectus carinatum), **bowed legs (genu varum)**, widened wrists.\n- **Osteomalacia (adults):** Diffuse bone pain, proximal myopathy, **Looser zones** (pseudofractures) on X-ray; **low/normal Ca²⁺, low PO₄³⁻, high ALP**.",
      },
    ],
    {
      stem: "Bitot spots are pathognomonic ocular plaques caused by deficiency of which vitamin?",
      explanation: "Bitot spots are keratinised conjunctival plaques resulting from squamous metaplasia in Vitamin A deficiency.",
      options: ["Vitamin A", "Vitamin B1", "Vitamin C", "Vitamin D"],
      correctIdx: 0,
    },
    {
      stem: "Which biochemical profile is classically seen in nutritional Vitamin D–deficiency rickets?",
      explanation: "Impaired intestinal Ca²⁺/PO₄³⁻ absorption drives secondary hyperparathyroidism, causing low phosphate, high ALP, and low-normal calcium.",
      options: ["High Ca²⁺, high PO₄³⁻, low ALP", "Low/normal Ca²⁺, low PO₄³⁻, elevated ALP", "Normal ALP, high PTH-independent Ca²⁺", "Isolated hyperphosphataemia"],
      correctIdx: 1,
    },
    "Outline the pathological lesions and clinical manifestations of Vitamin A and Vitamin D deficiency.",
    "1. Vit A: rhodopsin + epithelial integrity; nyctalopia → Bitot spots → keratomalacia; squamous metaplasia; phrynoderma.\n2. Vit D: failed mineralisation of osteoid; rickets skeletal signs (craniotabes, rachitic rosary, Harrison groove, bowing); adult osteomalacia (Looser zones); lab profile (↓PO₄, ↑ALP).",
    [
      ["Earliest clinical symptom of Vitamin A deficiency?", "Night blindness (nyctalopia)."],
      ["Key histologic lesion shared by rickets and osteomalacia?", "Accumulation of thick unmineralised osteoid seams around bony trabeculae."],
    ]
  ),
  makePath(
    "dic",
    "Disseminated Intravascular Coagulation is a consumptive thrombohaemorrhagic disorder driven by widespread microvascular fibrin thrombosis, consuming platelets and clotting factors.",
    14,
    [
      {
        key: "pathogenesis",
        heading: "Triggers & Dual Pathogenesis",
        md: "DIC is always **secondary** to an underlying trigger:\n- **Sepsis** (endotoxins, TNF-α, IL-1 → tissue factor release)\n- **Obstetric:** Abruptio placentae, amniotic fluid embolism, retained dead foetus\n- **Malignancy:** **APL (M3)**, mucin-producing adenocarcinomas\n- **Severe trauma, burns, heat stroke, snake envenomation, acute haemolytic transfusion reaction**\n\n**Mechanism:** Massive Tissue Factor exposure → systemic **thrombin generation** → diffuse **microvascular fibrin thrombi** (ischaemia + **MAHA / schistocytes**) + **consumption** of platelets, fibrinogen, V, VIII → **secondary fibrinolysis** (↑plasmin → **↑D-dimer & FDPs**) → paradoxical severe **bleeding**.",
      },
      {
        key: "labs",
        heading: "Laboratory Profile & Morphology",
        md: "| Test | Result in DIC |\n|---|---|\n| **Platelets** | **↓↓ Decreased** |\n| **PT & aPTT** | **↑↑ Prolonged** |\n| **Fibrinogen** | **↓↓ Decreased** |\n| **D-dimer / FDPs** | **↑↑↑ Markedly elevated** (best single screening marker) |\n| **Peripheral smear** | **Schistocytes** (fragmented RBCs — MAHA) |\n\n**Key Rule:** Treat the **underlying cause** aggressively; supportive platelets/FFP/cryoprecipitate if actively bleeding.",
      },
    ],
    {
      stem: "Which combination of laboratory findings is most diagnostic of acute Disseminated Intravascular Coagulation (DIC)?",
      explanation: "Acute DIC produces thrombocytopenia, prolonged PT/aPTT, low fibrinogen, and markedly elevated D-dimer/FDPs.",
      options: ["Normal PT, low aPTT, high platelets", "Low platelets, prolonged PT & aPTT, low fibrinogen, high D-dimer", "Isolated prolonged PT with normal D-dimer", "High fibrinogen and normal platelets"],
      correctIdx: 1,
    },
    {
      stem: "Which RBC morphology on peripheral smear confirms microvascular shearing in DIC?",
      explanation: "Fibrin strands inside arterioles mechanically slice passing RBCs into fragmented schistocytes (helmet cells).",
      options: ["Target cells", "Schistocytes (fragmented RBCs)", "Spherocytes", "Dacrocytes"],
      correctIdx: 1,
    },
    "Discuss the aetiology, pathogenesis, morphology, and laboratory diagnosis of Disseminated Intravascular Coagulation (DIC).",
    "1. Definition (consumptive coagulopathy).\n2. Major triggers (sepsis, obstetric, APL/cancer, trauma).\n3. Cascade: TF → microthrombi (organ ischaemia + MAHA) + factor/platelet consumption + secondary fibrinolysis → bleeding.\n4. Lab table (↓Plt, ↑PT/aPTT, ↓fibrinogen, ↑↑D-dimer, schistocytes).",
    [
      ["Most common cause of acute DIC overall?", "Gram-negative/severe sepsis."],
      ["Single most sensitive laboratory test confirming active fibrinolysis in DIC?", "Elevated D-dimer (cross-linked fibrin degradation product)."],
    ]
  ),
  makePath(
    "endogenous-exogenous-pigments-lipofuscin",
    "Intracellular pigments are divided into exogenous (carbon/anthracosis, tattoo) and endogenous (lipofuscin, melanin, haemosiderin, bilirubin) with distinct stains and pathologic clues.",
    12,
    [
      {
        key: "classification",
        heading: "Exogenous vs Endogenous Pigments",
        md: "| Origin | Pigment | Description / Stain / Significance |\n|---|---|---|\n| **Exogenous** | **Carbon (Coal dust)** | Most common; lung/hilar nodes → **anthracosis** (coal workers' pneumoconiosis) |\n| **Exogenous** | **Tattoo ink** | Phagocytosed by dermal macrophages permanently |\n| **Endogenous** | **Lipofuscin** | **'Wear-and-tear' / ageing pigment**; insoluble yellow-brown perinuclear lipid-protein polymers from free-radical peroxidation → **brown atrophy** of heart/liver. Does **NOT** injure the cell! |\n| **Endogenous** | **Melanin** | Brown-black pigment from tyrosine (tyrosinase); **Fontana–Masson+**; melanoma, Addison disease |\n| **Endogenous** | **Haemosiderin** | Iron-storage aggregate (golden-brown); **Prussian blue (Perls)+**; heart failure cells, haemochromatosis |\n| **Endogenous** | **Bilirubin** | Haem breakdown pigment (non-iron); **jaundice**, cholestasis, kernicterus |",
      },
    ],
    {
      stem: "Which intracellular pigment produces 'brown atrophy' of the heart in elderly or cachectic patients?",
      explanation: "Lipofuscin is the golden-brown perinuclear 'wear-and-tear' pigment accumulating in ageing/atrophic myocardium and liver.",
      options: ["Haemosiderin", "Melanin", "Lipofuscin", "Bilirubin"],
      correctIdx: 2,
    },
    {
      stem: "Which special stain distinguishes golden-brown haemosiderin from lipofuscin and melanin?",
      explanation: "Perls Prussian blue turns ferric iron (Fe³⁺) in haemosiderin bright blue; lipofuscin and melanin remain negative.",
      options: ["Fontana–Masson", "Perls Prussian blue", "Oil Red O", "Congo red"],
      correctIdx: 1,
    },
    "Classify endogenous and exogenous pigments, with special note on lipofuscin and diagnostic special stains.",
    "1. Exogenous: carbon (anthracosis), tattoo.\n2. Endogenous: lipofuscin, melanin, haemosiderin, bilirubin (plus homogentisic acid/ochronosis).\n3. Lipofuscin details: free-radical lipid peroxidation, perinuclear yellow-brown granules, brown atrophy, harmless indicator.\n4. Stains: Perls (haemosiderin), Fontana-Masson (melanin).",
    [
      ["Why does lipofuscin indicate oxidative stress without causing direct toxicity?", "It is a residual inert polymer of peroxidised lipids and proteins accumulated in autophagolysosomes."],
      ["Special stain for melanin vs haemosiderin?", "Melanin: Fontana–Masson (black). Haemosiderin: Perls Prussian blue (blue)."],
    ]
  ),
  makePath(
    "esr",
    "Erythrocyte Sedimentation Rate measures RBC settling speed in anticoagulated blood over 1 hour (Westergren/Wintrobe); a sensitive but non-specific marker of inflammation.",
    10,
    [
      {
        key: "principle",
        heading: "Principle, Methods & Normal Values",
        md: "**Principle:** When anticoagulated blood stands vertically, RBCs aggregate into **rouleaux** (stacks) and settle through plasma. **Fibrinogen** and **immunoglobulins** neutralise negative sialic-acid zeta potential → accelerated rouleaux → **↑ESR**.\n\n- **Westergren method (gold standard):** 200 mm pipette, **3.8% sodium citrate (4:1)**. Normal: Men **0–15 mm/h**; Women **0–20 mm/h**.\n- **Wintrobe method:** 100 mm tube, EDTA/double oxalate. Normal: Men 0–9; Women 0–20 mm/h.\n- **3 Phases:** Aggregation (10 min) → Rapid settling (40 min) → Packing (10 min).",
      },
      {
        key: "interpretation",
        heading: "Causes of Raised & Decreased ESR",
        md: "- **Markedly ↑ESR (>100 mm/h):** Multiple myeloma, TB, giant cell arteritis, polymyalgia rheumatica, renal cell carcinoma, severe infection.\n- **Physiological ↑ESR:** Pregnancy, ageing, anaemia (fewer RBCs = faster fall).\n- **↓ESR:** **Polycythaemia**, **sickle cell anaemia** (cannot form rouleaux!), spherocytosis, afibrinogenaemia, severe CHF.",
      },
    ],
    {
      stem: "Which plasma protein has the strongest pro-rouleaux effect in elevating the ESR?",
      explanation: "Fibrinogen (followed by immunoglobulins) reduces the negative surface charge on RBCs, promoting rapid rouleaux stacking.",
      options: ["Albumin", "Fibrinogen", "Prealbumin", "Transferrin"],
      correctIdx: 1,
    },
    {
      stem: "In which condition is the ESR characteristically LOW despite active disease or anaemia?",
      explanation: "Rigid sickled RBCs cannot stack into rouleaux, keeping ESR markedly low even in severe sickle cell disease.",
      options: ["Multiple myeloma", "Pulmonary tuberculosis", "Sickle cell anaemia", "Giant cell arteritis"],
      correctIdx: 2,
    },
    "Describe the principle, Westergren method, normal values, and causes of increased and decreased ESR.",
    "1. Principle: rouleaux formation & zeta potential neutralisation by fibrinogen/Ig.\n2. Westergren vs Wintrobe (anticoagulant, height, normal values).\n3. Causes of ↑ESR (>100 mm/h examples + pregnancy/anaemia).\n4. Causes of ↓ESR (polycythaemia, sickle cell, spherocytosis, low fibrinogen).",
    [
      ["Preferred anticoagulant ratio in Westergren ESR?", "3.8% trisodium citrate (4 parts blood : 1 part anticoagulant)."],
      ["Why does polycythaemia lower ESR?", "Excess RBCs increase viscosity and hinder downward settling."],
    ]
  ),
  makePath(
    "fibroadenoma",
    "Fibroadenoma is the most common benign breast tumour in young women (15–30 y): well-circumscribed, mobile ('breast mouse'), biphasic stromal + epithelial proliferation.",
    10,
    [
      {
        key: "morphology",
        heading: "Gross, Microscopic & Clinical Features",
        md: "An oestrogen-sensitive benign **biphasic fibroepithelial tumour** presenting typically in young women (15–35 years) as a **painless, firm, rubbery, solitary, freely mobile mass** ('**breast mouse**').\n\n- **Gross:** Well-circumscribed, sharply demarcated, lobulated grey-white glistening mass (usually 1–3 cm) that shells out cleanly; bulging cut surface with slit-like spaces.\n- **Microscopy (two growth patterns — no prognostic difference):**\n  - **Intracanalicular:** Stroma compresses ducts into curvilinear slits.\n  - **Pericanalicular:** Stroma proliferates concentrically around open round ducts.\n  - Key benign rule: Delicate hypocellular stroma (no stromal atypia/mitoses) + **intact dual-layer epithelium** (inner luminal + outer myoepithelial).",
      },
    ],
    {
      stem: "A 22-year-old woman has a painless, rubbery, sharply circumscribed, freely mobile 2 cm breast lump. Most likely diagnosis?",
      explanation: "Fibroadenoma ('breast mouse') is the commonest benign breast neoplasm in women under 30 years.",
      options: ["Invasive ductal carcinoma", "Fibroadenoma", "Inflammatory carcinoma", "Mammary duct ectasia"],
      correctIdx: 1,
    },
    {
      stem: "Which microscopic feature separates a benign fibroadenoma from a malignant phyllodes tumour?",
      explanation: "Fibroadenoma lacks stromal hypercellularity, leaf-like architecture, nuclear atypia, and frequent mitoses.",
      options: ["Presence of ducts", "Uniform hypocellular stroma lacking atypia or frequent mitoses", "Oestrogen sensitivity", "Intracanalicular pattern"],
      correctIdx: 1,
    },
    "Describe the clinical presentation, gross appearance, and microscopic patterns of breast fibroadenoma.",
    "1. Epidemiology (young women, oestrogen-responsive, 'breast mouse').\n2. Gross (circumscribed, grey-white, rubbery, slit spaces).\n3. Microscopy (biphasic: intracanalicular vs pericanalicular, intact myoepithelial layer, bland stroma).\n4. Contrast with phyllodes tumour.",
    [
      ["Why is fibroadenoma nicknamed the 'breast mouse'?", "Because it is encapsulated/well-circumscribed and slips easily beneath examining fingers."],
      ["Does a simple fibroadenoma significantly increase breast cancer risk?", "No (negligible risk; complex fibroadenoma carries a slight ~1.5–2× risk)."],
    ]
  ),
  makePath(
    "granulomatous-inflammation",
    "Granulomatous inflammation is a chronic delayed-type (Type IV) reaction forming epithelioid macrophage granulomas, multinucleated giant cells, and lymphocytic cuffs.",
    14,
    [
      {
        key: "types",
        heading: "Definition, Composition & Types",
        md: "**Granuloma:** Focal microscopic aggregate of activated **epithelioid macrophages** (pink granular cytoplasm, slipper-shaped nuclei) surrounded by a rim of **CD4+ T lymphocytes** and outer **fibroblasts**; often contains fused **multinucleated giant cells** (Langhans horseshoe pattern in TB; foreign-body haphazard nuclei).\n\n1. **Immune Granulomas (CD4+ Th1 → IFN-γ):** Triggered by persistent intracellular microbes or poorly soluble antigens (*M. tuberculosis*, leprosy, syphilis, sarcoidosis, Crohn disease, berylliosis).\n2. **Foreign-Body Granulomas:** Inert materials too large to phagocytose (sutures, talc, splinters, silicone) without specific T-cell immunity.",
      },
      {
        key: "causes",
        heading: "Caseating vs Non-Caseating Granulomas",
        md: "- **Caseating (cheese-like central necrosis):** **Tuberculosis** (prototype!), deep fungal infections (histoplasmosis, coccidioidomycosis).\n- **Non-caseating:** **Sarcoidosis** (naked granulomas + asteroid/Schaumann bodies), **Crohn disease**, berylliosis, cat-scratch (stellate abscess), tuberculoid leprosy.",
      },
    ],
    {
      stem: "Which cytokine secreted by Th1 CD4+ T cells is the master activator converting macrophages into epithelioid cells?",
      explanation: "IFN-γ drives classical macrophage activation and epithelioid/giant cell transformation during granuloma formation.",
      options: ["IL-4", "IL-5", "IFN-γ", "IL-10"],
      correctIdx: 2,
    },
    {
      stem: "Horseshoe-shaped peripheral arrangement of nuclei in a multinucleated giant cell defines which cell type?",
      explanation: "Langhans giant cells show peripheral horseshoe/ring nuclear arrangement, classically seen in tuberculosis.",
      options: ["Foreign-body giant cell", "Langhans giant cell", "Touton giant cell", "Reed–Sternberg cell"],
      correctIdx: 1,
    },
    "Define granuloma, classify granulomatous inflammation, and list major caseating and non-caseating causes.",
    "1. Definition & cellular zones (epithelioid macrophages, giant cells, CD4+ collar, fibroblasts).\n2. Pathogenesis (IL-12 → Th1 → IFN-γ → macrophage activation, TNF-α maintenance).\n3. Immune vs Foreign-body granuloma.\n4. Caseating (TB, fungi) vs non-caseating (sarcoidosis, Crohn, leprosy, berylliosis).",
    [
      ["Which TNF-α clinical pearl relates to latent tuberculosis?", "Anti-TNF-α biologics (infliximab/adalimumab) can dissolve granulomas and reactivate latent TB."],
      ["Inclusions classically seen inside sarcoidosis giant cells?", "Asteroid bodies and Schaumann (conchoidal) bodies."],
    ]
  ),
  makePath(
    "healing-by-1st-intention",
    "Healing by primary intention repairs clean, approximated, uninfected surgical incisions with minimal granulation tissue, fast re-epithelialisation, and a thin linear scar.",
    12,
    [
      {
        key: "timeline",
        heading: "Sequential Timeline of Primary Union",
        md: "Occurs in clean, aseptic, closely approximated **surgical incisions** with minimal tissue loss:\n\n- **0–24 hours (Haemostasis & Inflammation):** Blood clot fills gap; **neutrophils** migrate to margins; basal epithelial cells begin thickening/mitosis.\n- **Day 3:** **Macrophages** replace neutrophils; **granulation tissue** begins invading; **type III collagen** bridges vertically.\n- **Day 5:** Peak neovascularisation & granulation tissue; **epidermis restores full thickness** with surface keratinisation.\n- **Week 2:** Continuing collagen accumulation & fibroblast proliferation; inflammatory infiltrate and vascularity fade (**blanching**).\n- **End of Month 1+:** Cellular scar replaced by **type I collagen**; **~70–80% of normal tensile strength** restored by **3 months** (never 100%).",
      },
      {
        key: "contrast",
        heading: "Primary vs Secondary Intention (Key Contrast)",
        md: "| Feature | Primary Intention | Secondary Intention |\n|---|---|---|\n| **Wound type** | Clean, sutured incision | Large, gaping, infected/crater defect |\n| **Granulation tissue** | Minimal | **Abundant** |\n| **Wound contraction** | Minimal | **Marked (myofibroblasts)** |\n| **Final scar** | Thin linear scar | Broad, irregular scar |",
      },
    ],
    {
      stem: "Which collagen type predominates in early granulation tissue before being replaced during scar maturation?",
      explanation: "Type III collagen is laid down initially (Day 3–7) and progressively replaced by stronger Type I collagen during remodelling.",
      options: ["Type I", "Type II", "Type III", "Type IV"],
      correctIdx: 2,
    },
    {
      stem: "Approximately what percentage of original skin tensile strength is achieved by 3 months after primary intention healing?",
      explanation: "By Week 1 tensile strength is ~10%; it rises sharply and plateaus at ~70–80% by 3 months.",
      options: ["10%", "30%", "70–80%", "100%"],
      correctIdx: 2,
    },
    "Describe the sequential events in healing by primary intention and contrast with secondary intention.",
    "1. Prerequisites (clean, uninfected, approximated edges).\n2. Timeline: Day 1 (clot + neutrophils), Day 3 (macrophages + early granulation), Day 5 (full epithelial bridge + neoangiogenesis), Week 2 (collagen + blanching), Month 1–3 (type III→I remodelling, 70–80% tensile strength).\n3. Comparison table vs secondary intention (myofibroblasts, contraction, scar size).",
    [
      ["Cell responsible for active wound contraction in secondary intention?", "Myofibroblasts (containing α-smooth muscle actin)."],
      ["Why does vitamin C deficiency impair wound healing?", "Required as a cofactor for proline/lysine hydroxylation during collagen cross-linking."],
    ]
  ),
  makePath(
    "hodgkin-s-lymphoma",
    "Hodgkin lymphoma spreads contiguously from cervical/supraclavicular nodes, contains rare CD15+/CD30+ Reed–Sternberg cells in an inflammatory background, and has high cure rates.",
    14,
    [
      {
        key: "hallmark",
        heading: "Reed–Sternberg Cells & Classic Immunophenotype",
        md: "A B-cell lymphoma characterised by neoplastic **Reed–Sternberg (RS) cells (<1–5% of cells)** — giant binucleate cells with **'owl-eye' inclusion-like nucleoli** — set in a dense reactive inflammatory sea (lymphocytes, eosinophils, plasma cells, macrophages).\n\n- **Classical HL (cHL) markers:** **CD15+, CD30+, PAX5 (weak)+**, **CD45−, CD20−**.\n- **NLPHL (Nodular Lymphocyte Predominant):** **'Popcorn' (LP) cells**, **CD20+, CD45+, CD15−, CD30−**.",
      },
      {
        key: "subtypes",
        heading: "WHO Subtypes (Key Exam Comparison)",
        md: "| Subtype | Key Feature | Prognosis |\n|---|---|---|\n| **Nodular Sclerosis (~70%, commonest)** | **Lacunar cells**, broad collagen bands dividing node; young **females**, anterior mediastinum | **Very good** |\n| **Mixed Cellularity (~25%)** | Classic owl-eye RS cells + eosinophils; **EBV+ (70%)**, B symptoms, males | Good |\n| **Lymphocyte-Rich** | Abundant small lymphocytes, few RS cells | Excellent |\n| **Lymphocyte-Depleted (<5%)** | Few lymphocytes, pleomorphic RS cells; elderly / **HIV+** | **Worst** |\n| **NLPHL** | Popcorn cells, CD20+ | Excellent |",
      },
    ],
    {
      stem: "Which immunohistochemical profile confirms Classical Hodgkin Lymphoma Reed–Sternberg cells?",
      explanation: "Classical RS cells are CD15+ and CD30+ (and negative for CD45 and usually CD20).",
      options: ["CD20+, CD45+, CD15−", "CD15+, CD30+, CD45−", "CD3+, CD4+, TdT+", "CD5+, CD23+, Cyclin D1+"],
      correctIdx: 1,
    },
    {
      stem: "Lacunar cells and fibrous collagen bands dividing a mediastinal lymph node into nodules define:",
      explanation: "Nodular sclerosis is the commonest HL subtype, affecting young women with mediastinal involvement.",
      options: ["Mixed cellularity HL", "Nodular sclerosis HL", "Lymphocyte-depleted HL", "Burkitt lymphoma"],
      correctIdx: 1,
    },
    "Classify Hodgkin lymphoma and describe the Reed–Sternberg cell phenotype, subtypes, and prognosis.",
    "1. Key features (contiguous spread, painless cervical node, B symptoms, Pel–Ebstein fever).\n2. RS cell morphology ('owl-eye') & markers (CD15+, CD30+, CD45−).\n3. Four classical subtypes + NLPHL (popcorn cells, CD20+).\n4. Best vs worst prognosis & Ann Arbor staging note.",
    [
      ["Commonest subtype of Hodgkin lymphoma overall vs most strongly EBV-linked?", "Commonest: Nodular sclerosis. Most EBV-linked: Mixed cellularity / Lymphocyte-depleted."],
      ["Classic clinical pain phenomenon after alcohol intake in HL?", "Alcohol-induced pain in involved lymph nodes."],
    ]
  ),
  makePath(
    "invasion-and-metastasis",
    "The metastatic cascade follows sequential steps from E-cadherin loss and ECM proteolysis to vascular intravasation, platelet cloaking, extravasation, and organotropic colonisation.",
    12,
    [
      {
        key: "cascade",
        heading: "Steps of the Invasion–Metastasis Cascade",
        md: "Metastasis is the **most reliable hallmark of malignancy** (unequivocally separating malignant from benign tumours).\n\n1. **Loosening of Cell–Cell Adhesion:** Downregulation/loss of **E-cadherin** (EMT — epithelial-to-mesenchymal transition).\n2. **ECM Degradation:** Tumour/stromal cells secrete **Matrix Metalloproteinases (MMP-2, MMP-9)**, cathepsin D, and uPA to digest basement membrane type IV collagen.\n3. **Attachment to Matrix:** New integrin receptors bind exposed laminin & fibronectin.\n4. **Locomotion (Migration):** Autocrine motility factors & chemokines drive pseudopod migration.\n5. **Intravasation & Circulation:** Entry into lymphatics/venules; survival assisted by **platelet–tumour embolus** cloaking against NK cells.\n6. **Extravasation & Colonisation:** Arrest in first capillary bed (**liver/lungs**) + organotropism (e.g., CXCR4/CXCL12, seed-and-soil hypothesis) + angiogenesis.",
      },
      {
        key: "routes",
        heading: "Routes of Spread",
        md: "- **Lymphatic:** Typical early route for **carcinomas** (sentinel lymph node).\n- **Haematogenous:** Typical early route for **sarcomas** (also renal/follicular thyroid/hepatocellular/choriocarcinoma).\n- **Transcoelomic (Body cavities):** Ovarian/gastric carcinoma → peritoneal cavity (Krukenberg tumour, malignant ascites).",
      },
    ],
    {
      stem: "Loss of which cell-adhesion molecule is the critical first step allowing carcinoma cells to detach from each other?",
      explanation: "E-cadherin maintains epithelial adherens junctions; its loss initiates EMT and local invasion.",
      options: ["Fibronectin", "E-cadherin", "Selectin", "Integrin β2"],
      correctIdx: 1,
    },
    {
      stem: "Which enzyme family degrades basement membrane type IV collagen during tumour invasion?",
      explanation: "Matrix metalloproteinases (especially MMP-2 and MMP-9 / gelatinases) digest type IV collagen and ECM components.",
      options: ["Collagenase MMP-2 / MMP-9", "Myeloperoxidase", "Reverse transcriptase", "Telomerase"],
      correctIdx: 0,
    },
    "Describe the sequential steps of the invasion–metastasis cascade and the three major routes of tumour spread.",
    "1. Definition & significance (definitive proof of malignancy).\n2. Steps: E-cadherin loss (EMT) → ECM proteolysis (MMP-2/9) → attachment (integrins/laminin) → locomotion → intravasation & platelet embolus → extravasation → colonisation/angiogenesis.\n3. Three routes: lymphatic (carcinomas), haematogenous (sarcomas + exceptions), transcoelomic (ovary/stomach).",
    [
      ["Why are sarcomas classically associated with haematogenous rather than lymphatic spread?", "They lack intrinsic lymphatic channels and enter thin-walled venous capillaries early."],
      ["Which two organs are the most frequent sites of haematogenous metastasis overall?", "Liver (via portal vein) and lungs (via vena cava)."],
    ]
  ),
];
