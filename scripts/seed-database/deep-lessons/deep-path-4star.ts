import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_PATHOLOGY_4STAR: DeepTopicUpgrade[] = [
  {
    slug: "cml",
    estimatedMinutes: 30,
    summary:
      "4★ Haematology essay on Chronic Myeloid Leukaemia (CML): Philadelphia chromosome t(9;22) / BCR-ABL1 pathogenesis, 3 clinical phases, peripheral smear & marrow morphology, LAP score, and cytogenetic/molecular diagnosis.",
    sections: [
      {
        heading: "1. Definition & Molecular Pathogenesis — Philadelphia Chromosome",
        contentMd:
          "**Chronic Myeloid Leukaemia (CML)** is a myeloproliferative neoplasm driven by clonal proliferation of pluripotent haematopoietic stem cells resulting in marked **mature granulocytic expansion**.\n\n**Hallmark Defect (>95% cases):** Balanced reciprocal translocation **t(9;22)(q34;q11)** (**Philadelphia chromosome — shortened chromosome 22!**) fuses the ***BCR*** gene (chr 22) with the ***ABL1*** tyrosine kinase gene (chr 9), producing the **p210 BCR-ABL1 fusion oncoprotein** with **constitutively active tyrosine kinase activity** → activates RAS/MAPK, PI3K/AKT, and JAK/STAT pathways → uncontrolled myeloid proliferation and resistance to apoptosis. *(Targeted therapeutically by **Imatinib** tyrosine kinase inhibitor!)*",
      },
      {
        heading: "2. Three Clinical Phases & Presentation",
        contentMd:
          "- **Chronic Phase (~85% at diagnosis, lasts 3–5 yrs):** Insidious onset; fatigue, weight loss, night sweats, early satiety & dragging LUQ pain due to **MASSIVE splenomegaly** (classic exam clue! May cause splenic infarction/friction rub). Blasts **<10%**.\n- **Accelerated Phase:** Progressive refractoriness, rising basophils (**≥20%**), blasts **10–19%**, worsening thrombocytopenia/thrombocytosis, new cytogenetic abnormalities.\n- **Blast Crisis (Terminal, resembles acute leukaemia):** Blasts **≥20%** in blood/marrow — **~2/3 myeloid (AML-like)** and **~1/3 lymphoid (ALL-like)**; poor prognosis if untreated.",
      },
      {
        heading: "3. Laboratory Diagnosis (CBC, PBS, Marrow & LAP Score)",
        contentMd:
          "- **CBC:** Marked **leucocytosis (50,000–500,000/µL)**, mild-to-moderate normocytic anaemia, normal or elevated platelets, **basophilia & eosinophilia**.\n- **Peripheral Blood Smear (Pathognomonic 'Myelocyte Bulge'):** Full spectrum of myeloid maturation (**myeloblasts → promyelocytes → myelocytes [peak!] → metamyelocytes → bands → segmented neutrophils**), prominent **basophilia**, occasional eosinophilia, and **absence of 'leukaemic hiatus'** (unlike AML!).\n- **Bone Marrow:** **Markedly hypercellular** (**100% cellularity!**), **M:E ratio markedly raised (10:1 to 50:1)**, **sea-blue histiocytes / pseudo-Gaucher cells** (lipid-laden macrophages from high granulocyte turnover!).\n- **LAP (NAP) Score:** **Markedly LOW (0–10; normal 40–100)**! *(Crucial differentiator from **Leukaemoid Reaction**, which has **HIGH LAP score** + toxic granules!)*\n- **Gold Standard Confirmation:** **FISH / Karyotyping** for **t(9;22)** and **RT-PCR** for **BCR-ABL1** transcripts (also used for MRD monitoring!).",
      },
      {
        heading: "4. CML vs Leukaemoid Reaction",
        contentMd:
          "| Feature | CML | Leukaemoid Reaction (Severe Infection) |\n| :--- | :--- | :--- |\n| **LAP / NAP Score** | **LOW (↓↓)** | **HIGH (↑↑)** |\n| **Basophilia / Eosinophilia** | **Prominent** | Absent |\n| **Toxic Granules / Döhle Bodies** | Absent | **Present** |\n| **Splenomegaly** | **Massive** | Absent / mild |\n| **t(9;22) / BCR-ABL1** | **POSITIVE** | Negative |",
      },
    ],
  },
  {
    slug: "oedema-pathogenesis-types",
    estimatedMinutes: 30,
    summary:
      "4★ General Pathology essay on Oedema: Starling forces, 4 major pathophysiological mechanisms, Transudate vs Exudate differentiation, cardiac vs renal vs hepatic oedema, and pulmonary/cerebral oedema.",
    sections: [
      {
        heading: "1. Definition & Normal Starling Forces",
        contentMd:
          "**Oedema** is abnormal accumulation of fluid within the **interstitial space** (or body cavities: **hydrothorax, hydropericardium, ascites / anasarca**). Fluid balance across capillaries is governed by **Starling's forces**: **capillary hydrostatic pressure (Pc)** pushes fluid out, while **plasma oncotic pressure (πc — mainly albumin!)** pulls fluid in; excess filtered fluid returns via **lymphatics**.",
      },
      {
        heading: "2. Five Major Mechanisms & Classic Causes",
        contentMd:
          "| Mechanism | Pathophysiological Effect | Classic Clinical Examples |\n| :--- | :--- | :--- |\n| **1. ↑ Hydrostatic Pressure** | Forces excess fluid out at arteriolar/venular ends | **CHF (dependent pitting oedema)**, cirrhosis/portal HTN (ascites), DVT (unilateral leg oedema) |\n| **2. ↓ Plasma Oncotic Pressure** | Hypoalbuminaemia (<2.5 g/dL) fails to retain water | **Nephrotic syndrome (periorbital!)**, **cirrhosis**, kwashiorkor/malnutrition, protein-losing enteropathy |\n| **3. Lymphatic Obstruction** | Impairs interstitial fluid/protein clearance (**non-pitting!**) | **Filariasis (*W. bancrofti* → elephantiasis)**, post-mastectomy axillary dissection, tumour infiltration |\n| **4. Na⁺ & Water Retention** | RAAS/ADH activation expands intravascular volume | Acute glomerulonephritis, acute/chronic renal failure, CHF secondary hyperaldosteronism |\n| **5. Inflammation (↑ Permeability)** | Leaks **protein-rich EXUDATE** | Acute inflammation, burns, sepsis, angioneurotic oedema |",
      },
      {
        heading: "3. Transudate vs Exudate (Guaranteed Exam Table!)",
        contentMd:
          "| Feature | Transudate (Non-inflammatory) | Exudate (Inflammatory) |\n| :--- | :--- | :--- |\n| **Mechanism** | ↑ Hydrostatic OR ↓ Oncotic pressure | **↑ Vascular permeability** |\n| **Protein Content** | **Low (<3 g/dL)** | **High (>3 g/dL)** |\n| **Specific Gravity** | **<1.012** (or <1.020) | **>1.020** |\n| **Cells & Appearance** | Clear/straw, **few cells** (mesothelial) | Cloudy/turbid/haemorrhagic, **abundant neutrophils/lymphocytes** |\n| **LDH & Fibrinogen** | Low; does not clot | **High; clots on standing!** |",
      },
      {
        heading: "4. Morphological Highlights — Lung, Brain & Subcutaneous Oedema",
        contentMd:
          "- **Pulmonary Oedema (LVF/ARDS):** Heavy, boggy, wet lungs; **pink frothy sputum**; microscopy shows **pink homogenous intra-alveolar fluid**, engorged capillaries, and **heart failure cells** (haemosiderin-laden macrophages in chronic congestion).\n- **Cerebral Oedema:** Swollen brain, flattened gyri, narrowed sulci, risk of **tonsillar/uncal herniation** (fatal!).\n- **Cardiac vs Renal Oedema:** Cardiac = **dependent** (ankles/sacrum, worse evening); Renal (Nephrotic) = **periorbital/facial puffiness** (worse morning!).",
      },
    ],
  },
  {
    slug: "chemical-mediators-of-inflammation",
    estimatedMinutes: 30,
    summary:
      "4★ General Pathology essay classifying Cell-Derived vs Plasma-Derived chemical mediators of acute inflammation, arachidonic acid COX vs LOX pathways, cytokines, and mediator-to-action exam matrix.",
    sections: [
      {
        heading: "1. Classification (Cell-Derived vs Plasma-Derived)",
        contentMd:
          "- **Cell-Derived Preformed (Granules):** **Histamine** (mast cells, basophils, platelets), **Serotonin** (platelets), **Lysosomal enzymes**.\n- **Cell-Derived Newly Synthesised:** **Prostaglandins & Thromboxane (COX)**, **Leukotrienes & Lipoxins (LOX)**, **PAF**, **Nitric Oxide (NO)**, **Cytokines (TNF-α, IL-1, IL-6, Chemokines [IL-8])**, **Reactive Oxygen Species (ROS)**.\n- **Plasma-Derived (Liver-synthesised, proteolytic cascades):** **Complement (C3a, C5a, C3b, MAC)**, **Kinin system (Bradykinin)**, **Coagulation/Fibrinolytic system (Fibrin split products, thrombin)**.",
      },
      {
        heading: "2. Master Action-to-Mediator Exam Table",
        contentMd:
          "| Inflammatory Event | Key Mediators Responsible |\n| :--- | :--- |\n| **Vasodilation** | **Histamine, NO, PGI₂, PGE₂, PGD₂** |\n| **↑ Vascular Permeability** | **Histamine, Serotonin, C3a/C5a, Bradykinin, LTC₄/LTD₄/LTE₄, PAF, Substance P** |\n| **Chemotaxis / Recruitment** | **C5a, LTB₄, IL-8 (CXCL8)**, TNF-α/IL-1, bacterial f-Met peptides |\n| **Fever (Endogenous Pyrogens)** | **IL-1, TNF-α, IL-6 → hypothalamic PGE₂!** |\n| **Pain (*Dolor*)** | **PGE₂, Bradykinin**, Substance P |\n| **Opsonisation** | **C3b, IgG Fc** |\n| **Anti-inflammatory / Resolution** | **Lipoxins (LXA₄/B₄), IL-10, TGF-β, Resolvins** |",
      },
      {
        heading: "3. Arachidonic Acid Metabolism (COX vs LOX)",
        contentMd:
          "**Phospholipase A₂** releases AA from membrane phospholipids (*blocked by **Corticosteroids**!*):\n- **COX Pathway** (*blocked by **NSAIDs/Aspirin**!*): **PGI₂** (vasodilator, inhibits platelets), **TXA₂** (vasoconstrictor, platelet aggregator!), **PGE₂** (vasodilator, fever, pain).\n- **5-LOX Pathway** (*blocked by **Zileuton**; receptors by **Montelukast**!*): **LTB₄** (potent **chemotaxis!**), **LTC₄/D₄/E₄** (**intense bronchospasm, vasoconstriction, ↑ permeability**!).",
      },
    ],
  },
  {
    slug: "microscopic-examination-of-urine",
    estimatedMinutes: 25,
    summary:
      "4★ Clinical Pathology essay covering Urine Sediment Microscopy: cells (dysmorphic vs isomorphic RBCs, pus cells), all 6 urinary casts (Tamm-Horsfall protein matrix), and acidic vs alkaline crystals.",
    sections: [
      {
        heading: "1. Preparation & Cellular Elements",
        contentMd:
          "Centrifuge 10–15 mL fresh mid-stream urine (within 1–2 hrs) at 1,500–2,000 rpm × 5 min, resuspend sediment, and scan at 10×/40× with **lowered condenser** (to see transparent hyaline casts!).\n- **RBCs (>2–3/HPF = haematuria):** **Dysmorphic / acanthocytic RBCs** → **glomerular bleeding** (GN); **isomorphic RBCs** → lower tract/stone/tumour.\n- **WBCs (>5/HPF = pyuria):** UTI, **acute pyelonephritis**, sterile pyuria (renal TB, interstitial nephritis).\n- **Epithelial Cells:** **Oval fat bodies** (lipid-laden renal tubular cells showing **'Maltese cross'** under polarised light → **Nephrotic syndrome!**); clue cells (bacterial vaginosis).",
      },
      {
        heading: "2. Urinary Casts (Matrix = Tamm-Horsfall Protein!)",
        contentMd:
          "| Cast Type | Classic Disease Association |\n| :--- | :--- |\n| **Hyaline Casts** | Normal (post-exercise/dehydration), mild proteinuria, fever |\n| **RBC Casts** | **Acute Glomerulonephritis / Nephritic syndrome** (pathognomonic!) |\n| **WBC Casts** | **Acute Pyelonephritis**, acute interstitial nephritis |\n| **Fatty Casts / Oval Fat Bodies** | **Nephrotic syndrome** ('Maltese cross' birefringence!) |\n| **Muddy Brown Granular Casts** | **Acute Tubular Necrosis (ATN)** |\n| **Waxy ('Broad') Casts** | **End-Stage Chronic Kidney Disease (CKD)** (dilated stagnant tubules!) |",
      },
      {
        heading: "3. Important Urinary Crystals (Acidic vs Alkaline)",
        contentMd:
          "- **Acidic Urine:** **Calcium oxalate** (**envelope / dumbbell** — ethylene glycol toxicity, stones), **Uric acid** (diamond/rosette/rhomboid — gout, tumour lysis), **Cystine** (**hexagonal plates** — cystinuria!).\n- **Alkaline Urine:** **Triple phosphate / Struvite** (**'coffin-lid' prisms** — *Proteus* urease infection → staghorn calculi!), **Amorphous phosphates**, Ammonium biurate ('thorn-apple').",
      },
    ],
  },
  {
    slug: "myocardial-infarction-pathogenesis-gross-microscopic-changes",
    estimatedMinutes: 35,
    summary:
      "4★ Systemic Pathology essay on Acute Myocardial Infarction (MI): plaque rupture pathogenesis, coronary territory map, complete time-wise Gross & Microscopic evolution table, cardiac biomarkers, and complications.",
    sections: [
      {
        heading: "1. Pathogenesis & Coronary Territories",
        contentMd:
          "**Acute MI** is coagulative necrosis of myocardium caused by prolonged ischaemia (>20–40 min). In >90% cases: **thin-cap atherosclerotic plaque rupture/erosion → platelet aggregation + fibrin thrombus → acute coronary occlusion** (begins in **subendocardium**, progresses transmurally as a 'wavefront' over 3–6 hrs!).\n- **LAD (~45–50% — 'widowmaker'):** Anterior LV wall, anterior 2/3 interventricular septum, apex.\n- **RCA (~30–40%):** Inferior/posterior LV wall, posterior 1/3 septum, RV, AV node.\n- **LCx (~15–20%):** Lateral LV wall.",
      },
      {
        heading: "2. Time-Wise Gross & Microscopic Evolution Table (Guaranteed 4★ Exam Table!)",
        contentMd:
          "| Time Post-MI | Gross Appearance | Microscopic Appearance |\n| :--- | :--- | :--- |\n| **0–4 hrs** | Usually **normal** (TTC stain negative <4 hrs!) | **Wavy myofibres** at border; early oedema |\n| **4–12 hrs** | Pale/dark mottling; **TTC pale unstained** | **Early coagulative necrosis**, contraction bands, early oedema/haemorrhage |\n| **12–24 hrs** | Dark mottling | Ongoing coagulative necrosis (loss of nuclei/striations, hypereosinophilic), **early neutrophil infiltration** |\n| **1–3 days** | Mottled yellow-tan infarct centre | **Dense NEUTROPHIL infiltrate** (peak!), loss of cross-striations |\n| **3–7 days** | **Hyperaemic border, soft yellow-tan centre** (*MAX RISK OF RUPTURE!*) | **Macrophages** digest dead myocytes (phagocytosis!) |\n| **7–14 days** | Maximally yellow-soft w/ red-tan depressed edges | **Granulation tissue** (neovascularisation + fibroblasts/collagen) |\n| **2–8 weeks** | **Grey-white firm fibrotic scar** | Dense **collagen scar** (complete ~6–8 wks!) |",
      },
      {
        heading: "3. Complications & Key Cardiac Biomarkers",
        contentMd:
          "- **Major Complications:** (1) **Arrhythmias** (VF = **leading cause of sudden death!**); (2) Cardiogenic shock; (3) **Myocardial Free Wall Rupture** (days 3–7 → **cardiac tamponade!**), **IVS rupture** (VSD), **Papillary muscle rupture** (acute severe MR — usually posteromedial, single RCA supply!); (4) **Mural thrombus** → stroke; (5) **LV true aneurysm** (paradoxical dyskinesis, scar); (6) **Dressler syndrome** (autoimmune fibrinous pericarditis 2–6 wks later!).\n- **Serum Biomarkers:** **Troponin I / T** (most **sensitive & specific**, rises 2–4 hr, peaks 24 hr, stays **7–14 days**!); **CK-MB** (best for **re-infarction!** normalises in **48–72 hrs**!).",
      },
    ],
  },
  {
    slug: "nephrotic-syndrome-pathogenesis-lab-diagnosis",
    estimatedMinutes: 30,
    summary:
      "4★ Renal Pathology essay on Nephrotic Syndrome: 4 classic features, charge/size barrier pathogenesis, Minimal Change Disease vs FSGS vs Membranous GN, and complete urine/blood/biopsy lab diagnosis.",
    sections: [
      {
        heading: "1. Definition — Classic Tetrad & Pathogenesis",
        contentMd:
          "**Nephrotic syndrome** results from structural/charge injury to the **glomerular filtration barrier** (podocyte foot processes + GBM negative heparan-sulfate charge), producing:\n1. **Massive Proteinuria (>3.5 g/24 hr** in adults; urine PCR >3.5).\n2. **Hypoalbuminaemia (<3.0 g/dL)** → ↓ oncotic pressure → **generalised pitting oedema** (periorbital first!).\n3. **Hyperlipidaemia & Lipiduria** (compensatory hepatic lipoprotein synthesis → **fatty casts & oval fat bodies ['Maltese cross']**).\n4. **Hypercoagulable State** (urinary loss of **Antithrombin III** → **renal vein thrombosis**, DVT/PE!) + **Infection risk** (urinary loss of **IgG & Factor B** → encapsulated *S. pneumoniae* peritonitis!).",
      },
      {
        heading: "2. Major Primary & Secondary Causes",
        contentMd:
          "| Entity | Key Light / IF / EM Hallmark | Age / Association |\n| :--- | :--- | :--- |\n| **Minimal Change Disease (MCD)** | LM: **Normal** · IF: **Negative** · **EM: Diffuse podocyte foot-process effacement!** | **Children** (most common!); **steroid-responsive!** |\n| **FSGS** | Focal (<50% glomeruli) & segmental sclerosis + hyalinosis | Adults, HIV, heroin, obesity; often steroid-resistant |\n| **Membranous Nephropathy** | **Diffuse GBM thickening**, **'spike & dome'** (silver stain), granular **IgG + C3** | Adults; **PLA2R Ab**, HBV, solid tumours, NSAIDs, SLE |\n| **Secondary Causes** | **Diabetic nephropathy** (Kimmelstiel-Wilson nodules), **Amyloidosis** (Congo red!), **SLE** | Always exclude! |",
      },
      {
        heading: "3. Laboratory Diagnosis",
        contentMd:
          "- **Urine:** Dipstick **3+ / 4+ frothy proteinuria**, **24-hr urine protein >3.5 g** (selective albuminuria in MCD!), **fatty casts & oval fat bodies** (polarised Maltese cross!), minimal RBCs.\n- **Blood:** **Serum albumin <3 g/dL**, **total cholesterol/LDL/TG ↑↑**, normal/mildly elevated creatinine initially, **normal complement C3/C4** (except MPGN/lupus!), **anti-PLA2R** (membranous).\n- **Renal Biopsy (Adults / Steroid-resistant children):** Mandatory LM + IF + EM evaluation.",
      },
    ],
  },
  {
    slug: "nephritic-syndrome",
    estimatedMinutes: 25,
    summary:
      "4★ Renal Pathology essay on Nephritic Syndrome: pathogenesis of glomerular basement membrane disruption, classic presentation (haematuria, RBC casts, HTN), major causes, and Nephritic vs Nephrotic comparison.",
    sections: [
      {
        heading: "1. Definition, Pathogenesis & Clinical Features",
        contentMd:
          "**Nephritic syndrome** is acute glomerular inflammation (often **Type III immune-complex** or **Type II anti-GBM** injury) damaging endothelial/mesangial cells and rupturing the GBM.\n- **Hallmark Features:** **Acute haematuria** (smoky/cola-coloured urine) with **dysmorphic RBCs & pathognomonic RBC casts**, **oliguria & azotaemia** (↓ GFR), **hypertension & mild-to-moderate periorbital oedema** (Na⁺/water retention), and **sub-nephrotic proteinuria (<3.5 g/day)**.",
      },
      {
        heading: "2. Major Causes & Nephritic vs Nephrotic Comparison",
        contentMd:
          "**Key Causes:** **PSGN** (post-GAS, subepithelial humps, ↓ C3), **IgA Nephropathy (Berger)** (synpharyngitic haematuria, normal C3), **RPGN** (crescents on LM — Types I Goodpasture linear IgG, II immune complex, III ANCA pauci-immune!), **Alport syndrome** (Type IV collagen, sensorineural deafness).\n\n| Feature | Nephritic Syndrome | Nephrotic Syndrome |\n| :--- | :--- | :--- |\n| **Proteinuria** | Mild–moderate **(<3.5 g/day)** | **Massive (>3.5 g/day)** |\n| **Haematuria & Casts** | **Cola-coloured; RBC casts!** | Minimal; **Fatty casts / Maltese cross** |\n| **Hypertension / Azotaemia** | **Prominent & early** | Mild / late |\n| **Oedema / Hyperlipidaemia** | Mild periorbital; **NO hyperlipidaemia** | **Severe anasarca; marked hyperlipidaemia!** |",
      },
    ],
  },
  {
    slug: "hashimoto-thyroiditis",
    estimatedMinutes: 25,
    summary:
      "4★ Endocrine Pathology essay on Hashimoto (Chronic Lymphocytic) Thyroiditis: autoimmune pathogenesis (HLA-DR3/5, anti-TPO/Tg), gross & Hürthle-cell microscopy, clinical course, and lymphoma risk.",
    sections: [
      {
        heading: "1. Pathogenesis & Autoantibodies",
        contentMd:
          "**Hashimoto thyroiditis** is the **most common cause of hypothyroidism** in iodine-sufficient regions (**female:male ~10:1**, age 45–65; **HLA-DR3 / DR5**). It involves breakdown of self-tolerance to thyroid antigens:\n- **CD8+ cytotoxic T-cells** & **CD4+ Th1 (IFN-γ)** destroy thyrocytes via Fas–FasL/perforin apoptosis.\n- **Diagnostic Autoantibodies:** **Anti-TPO (antithyroid peroxidase — most common/specific!)** and **Anti-thyroglobulin (Anti-Tg)**.",
      },
      {
        heading: "2. Gross & Microscopic Morphology (Classic Exam Answer!)",
        contentMd:
          "- **Gross:** **Diffusely, symmetrically enlarged firm, rubbery goitre**; cut surface is **pale yellow-tan and fleshy** (resembling a lymph node!) with intact capsule.\n- **Microscopy (3 Diagnostic Hallmarks):**\n  1. **Dense lymphocytic & plasma-cell infiltrate** with **well-formed lymphoid follicles containing prominent germinal centres**.\n  2. **Atrophic thyroid follicles** lined by **Hürthle cells (Askanazy / oncocytes)** — large epithelial cells with **abundant intensely eosinophilic granular cytoplasm** (packed with mitochondria!).\n  3. **Interstitial fibrosis** (never extends beyond capsule!).",
      },
      {
        heading: "3. Clinical Features, Labs & Complications",
        contentMd:
          "- **Course:** Brief transient mild hyperthyroidism (*'Hashitoxicosis'* from follicle rupture) → progressive painless **hypothyroidism** (↑ TSH, ↓ free T₄).\n- **Major Late Complication:** Markedly elevated risk (**~60×**) of **Primary Thyroid B-Cell Non-Hodgkin Lymphoma (MALT / DLBCL)** (rapidly enlarging hard thyroid mass!) + association with other autoimmune diseases (Type 1 DM, SLE, pernicious anaemia).",
      },
    ],
  },
  {
    slug: "diabetes-mellitus-types-patho-lab-diagnosis-complications",
    estimatedMinutes: 35,
    summary:
      "4★ Endocrine Pathology essay on Diabetes Mellitus (Type 1 vs Type 2): pathogenesis, ADA diagnostic criteria, acute complications (DKA vs HHS), and microvascular/macrovascular pathology (Kimmelstiel-Wilson!).",
    sections: [
      {
        heading: "1. Classification & Type 1 vs Type 2 Comparison",
        contentMd:
          "| Feature | Type 1 DM (~5–10%) | Type 2 DM (~90%) |\n| :--- | :--- | :--- |\n| **Primary Mechanism** | **Autoimmune T-cell β-cell destruction** (absolute insulin deficiency!) | **Peripheral insulin resistance + progressive β-cell dysfunction** |\n| **Genetics / HLA** | **HLA-DR3 / DR4**; ~50% twin concordance | Polygenic; **>80% identical twin concordance**; obesity-linked |\n| **Autoantibodies** | **Anti-GAD65, Anti-ICA, Anti-insulin** | Absent |\n| **Islet Histology** | **Insulitis** (lymphocytes) → severe β-cell atrophy | **Amylin (IAPP) amyloid deposition** inside islets! |\n| **Acute Complication** | **Diabetic Ketoacidosis (DKA)** | **Hyperosmolar Hyperglycaemic State (HHS)** |",
      },
      {
        heading: "2. ADA Laboratory Diagnostic Criteria (Any 1 — Repeat if Asymptomatic)",
        contentMd:
          "- **Fasting Plasma Glucose (≥8 hr fast):** **≥126 mg/dL** (Normal <100; Prediabetes 100–125).\n- **2-hr OGTT (75 g glucose):** **≥200 mg/dL**.\n- **HbA₁c:** **≥6.5%** (Prediabetes 5.7–6.4%; reflects past **2–3 months**!).\n- **Random Plasma Glucose:** **≥200 mg/dL** *WITH classic symptoms* (polyuria, polydipsia, polyphagia, weight loss).",
      },
      {
        heading: "3. Chronic Complications (Microvascular & Macrovascular)",
        contentMd:
          "**Mechanisms:** Non-enzymatic **AGEs (Advanced Glycation End-products)**, **Protein Kinase C activation**, and **Polyol/Sorbitol pathway** (osmotic injury in lens/nerves/pericytes!).\n- **Macrovascular:** Accelerated **atherosclerosis** → MI (leading cause of death!), stroke, peripheral vascular disease (gangrene).\n- **Diabetic Nephropathy (Classic Pathology!):** GBM thickening, diffuse mesangial sclerosis, and **pathognomonic Kimmelstiel-Wilson nodules** (acelluar eosinophilic PAS+ nodular glomerulosclerosis!) + **hyaline arteriolosclerosis** of **BOTH afferent & efferent arterioles**, Armanni-Ebstein renal tubular glycogen vacuoles.\n- **Retinopathy:** Non-proliferative (microaneurysms, dot-blot haemorrhages, cotton-wool spots) → Proliferative (neovascularisation via VEGF!).\n- **Neuropathy:** Symmetric distal **glove-and-stocking** polyneuropathy (foot ulcers/Charcot joint!) + autonomic neuropathy.",
      },
    ],
  },
  {
    slug: "liver-function-test",
    estimatedMinutes: 30,
    summary:
      "4★ Clinical Pathology essay on Liver Function Tests (LFTs): markers of hepatocellular injury, cholestasis, and synthetic function — plus exact pattern table distinguishing Pre-hepatic, Hepatic, and Post-hepatic jaundice.",
    sections: [
      {
        heading: "1. Classification of Liver Function Tests",
        contentMd:
          "1. **Excretory / Bilirubin Metabolism:** Total, Direct (conjugated), Indirect (unconjugated) bilirubin; urine **bilirubin** (only direct is water-soluble!) & **urobilinogen**.\n2. **Hepatocellular Injury (Necrosis):** **ALT (SGPT — liver-specific, cytosolic)** and **AST (SGOT — mitochondrial + heart/muscle)**. **AST:ALT >2:1** → **alcoholic liver disease**! Massive **>1,000 U/L** → viral/ischaemic/paracetamol hepatitis.\n3. **Cholestatic / Biliary Obstruction:** **ALP (Alkaline Phosphatase — also bone/placenta!)**, **GGT (confirms hepatic origin of ↑ ALP + alcoholism!)**, 5'-nucleotidase.\n4. **Synthetic Function (True Function!):** **Serum Albumin** (t½ ~20 days → chronic disease!), **PT / INR** (Factor VII t½ ~6 hrs → **best marker of acute liver failure!**), blood ammonia.",
      },
      {
        heading: "2. Differential Diagnosis of Jaundice (Guaranteed 4★ Table!)",
        contentMd:
          "| Parameter | Pre-Hepatic (Haemolytic) | Hepatocellular (Hepatitis) | Post-Hepatic (Obstructive) |\n| :--- | :--- | :--- | :--- |\n| **Bilirubin Type** | **Indirect (unconjugated) ↑↑** | **Both Direct & Indirect ↑** | **Direct (conjugated) ↑↑** |\n| **ALT / AST** | Normal | **↑↑↑ (Markedly raised!)** | Mild–moderate ↑ |\n| **ALP & GGT** | Normal | Mild–moderate ↑ | **↑↑↑ (Markedly raised!)** |\n| **Urine Bilirubin** | **ABSENT** (acholuric!) | Present (+) | **Present (+++ dark tea-colour!)** |\n| **Urine Urobilinogen** | **↑↑ Increased** | Variable / ↓ | **ABSENT / markedly ↓** |\n| **Stool Colour** | Normal / dark | Normal / pale | **Pale clay-coloured (steatorrhoea!)** |",
      },
    ],
  },
];
