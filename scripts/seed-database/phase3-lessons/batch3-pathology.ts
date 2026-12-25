import type { Phase3LessonSeed } from "./types";

export const BATCH3_PATHOLOGY_LESSONS: Phase3LessonSeed[] = [
  {
    subject: "PATHOLOGY",
    topicSlug: "chemical-mediators-of-inflammation",
    summary:
      "Cell-derived and plasma-protein mediators orchestrating vasodilation, permeability, chemotaxis, fever, and pain in acute and chronic inflammation.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "classification",
        heading: "1. Classification & Principal Actions",
        contentMd:
          "| Mediator | Source | Major Inflammatory Action |\n| --- | --- | --- |\n| **Histamine** | Mast cells, basophils, platelets | **Vasodilation**, immediate-transient ↑ vascular permeability (H1) |\n| **Prostaglandins (PGE2, PGI2)** | Arachidonic acid (**COX**) | Vasodilation, **pain sensitisation**, **fever** (PGE2 in hypothalamus) |\n| **Leukotrienes (LTC4/D4/E4, LTB4)** | Arachidonic acid (**5-LOX**) | **LTB4** = potent **chemotaxis**; LTC4/D4/E4 = **bronchospasm**, vasoconstriction, ↑ permeability |\n| **Cytokines (TNF-α, IL-1, IL-6)** | Macrophages, T cells | **Fever**, acute-phase proteins (CRP, SAA), **endothelial activation (ICAM-1/VCAM-1)** |\n| **Complement (C3a, C5a, C3b)** | Liver (plasma) | **C3a/C5a** anaphylatoxins; **C5a** chemotaxis; **C3b** opsonin |\n| **Bradykinin** | Plasma **kinin system** (HMWK) | ↑ vascular permeability, vasodilation, **potent pain** |\n| **Lipoxins (LXA4/B4)** | Transcellular LOX | **Anti-inflammatory** (inhibit neutrophil chemotaxis → resolution!) |",
      },
      {
        sectionKey: "arachidonic-acid",
        heading: "2. Arachidonic Acid Pathways & Drug Targets",
        contentMd:
          "- **Membrane phospholipids → Arachidonic acid** via **Phospholipase A2** *(blocked by **Corticosteroids** via lipocortin-1!)*. \n- **COX pathway** *(blocked by **NSAIDs / Aspirin**)* → PGI2 (vasodilator, inhibits platelets), TXA2 (vasoconstrictor, aggregates platelets), PGE2 (pain, fever, gastric mucus protection).\n- **5-LOX pathway** *(blocked by Zileuton; CysLT1 receptor blocked by **Montelukast**)* → LTB4 & cysteinyl leukotrienes.",
      },
    ],
    mcqs: [
      {
        stem: "Which arachidonic acid metabolite acts primarily as an anti-inflammatory mediator promoting resolution of acute inflammation?",
        difficulty: "INTERMEDIATE",
        explanation: "Lipoxins (LXA4, LXB4) suppress neutrophil recruitment and stimulate macrophage clearance of apoptotic neutrophils.",
        options: [
          { label: "A", text: "LTB4", isCorrect: false, explanation: "Potent neutrophil chemotactic agent." },
          { label: "B", text: "TXA2", isCorrect: false, explanation: "Vasoconstrictor and platelet aggregator." },
          { label: "C", text: "Lipoxins (LXA4 / LXB4)", isCorrect: true, explanation: "Correct: key endogenous pro-resolving / anti-inflammatory lipid mediators." },
          { label: "D", text: "PGE2", isCorrect: false, explanation: "Drives fever, pain, and vasodilation." },
        ],
      },
      {
        stem: "Which two mediators are the principal drivers of systemic fever during acute inflammation?",
        difficulty: "FOUNDATION",
        explanation: "IL-1 and TNF-α act on hypothalamic vascular endothelium to induce COX-2 and local PGE2 synthesis, raising the thermoregulatory set-point.",
        options: [
          { label: "A", text: "Histamine and serotonin", isCorrect: false, explanation: "Drive vasodilation and permeability." },
          { label: "B", text: "IL-1 and TNF-α (via PGE2)", isCorrect: true, explanation: "Correct: primary endogenous pyrogens acting via hypothalamic PGE2." },
          { label: "C", text: "C3b and factor B", isCorrect: false, explanation: "Opsonisation and complement amplification." },
          { label: "D", text: "IL-10 and TGF-β", isCorrect: false, explanation: "Anti-inflammatory and fibrogenic cytokines." },
        ],
      },
    ],
    saq: {
      stem: "Classify chemical mediators of inflammation and tabulate the actions of arachidonic acid metabolites (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Cell-derived (histamine, serotonin, PGs, LTs, PAF, ROS, NO, cytokines TNF-α/IL-1/chemokines) vs Plasma-derived (complement C3a/C5a/C3b, kinins/bradykinin, coagulation/fibrinolytic).\nAA pathway: PLA2 (steroids block) → COX (NSAIDs block: PGI2, TXA2, PGE2) & 5-LOX (LTB4 chemotaxis, LTC4/D4/E4 bronchospasm, lipoxins resolution).",
    },
    flashcards: [
      { front: "Three major actions of Complement: C3b, C5a, and MAC?", back: "C3b = Opsonisation · C5a = Chemotaxis + anaphylatoxin · MAC (C5b-9) = Osmotic lysis." },
      { front: "Which plasma mediator is degraded by ACE (kininase II)?", back: "Bradykinin (explains ACE-inhibitor dry cough and angioedema)." },
    ],
  },
  {
    subject: "PATHOLOGY",
    topicSlug: "oedema-pathogenesis-types",
    summary:
      "Abnormal fluid accumulation in interstitial spaces and body cavities: Starling forces, four non-inflammatory mechanisms (transudate) vs inflammatory exudate, and cardiac/renal/hepatic examples.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "mechanisms",
        heading: "1. Pathogenetic Mechanisms (Starling Forces)",
        contentMd:
          "1. **Increased Hydrostatic Pressure:** Impaired venous return (**CHF**, DVT, cirrhosis/portal HTN) or arteriolar dilation.\n2. **Reduced Plasma Oncotic Pressure (Hypoalbuminaemia):** Protein loss (**nephrotic syndrome**), decreased synthesis (**cirrhosis**, severe malnutrition/kwashiorkor).\n3. **Lymphatic Obstruction (Lymphoedema):** **Filariasis** (*elephantiasis*, non-pitting!), surgical lymph node dissection (breast cancer), radiation, tumour invasion.\n4. **Sodium & Water Retention:** Reduced renal perfusion activates **RAAS** (secondary hyperaldosteronism in CHF/cirrhosis/nephrotic syndrome) or primary renal failure.\n5. **Increased Vascular Permeability (Inflammation):** Leakage of protein-rich **exudate** (acute inflammation, burns, sepsis).",
      },
      {
        sectionKey: "transudate-vs-exudate",
        heading: "2. High-Yield Comparison: Transudate vs Exudate",
        contentMd:
          "| Feature | Transudate | Exudate |\n| --- | --- | --- |\n| Mechanism | ↑ hydrostatic OR ↓ oncotic pressure | ↑ vascular permeability (**inflammation**) |\n| Appearance | Clear, pale straw-coloured | Cloudy/turbid, purulent, or haemorrhagic |\n| **Protein content** | **Low (<3 g/dL)** | **High (>3 g/dL)** |\n| **Specific gravity** | **<1.012** (classic <1.015) | **>1.020** |\n| Cell count | Low (few mesothelial cells) | High (neutrophils/lymphocytes/RBCs) |\n| Examples | CHF, nephrotic syndrome, cirrhosis | Pneumonia, TB effusion, malignancy |",
      },
    ],
    mcqs: [
      {
        stem: "Which cause produces non-pitting lymphoedema due to impaired interstitial lymphatic drainage?",
        difficulty: "FOUNDATION",
        explanation: "Chronic lymphatic obstruction (e.g., Wuchereria bancrofti filariasis or post-mastectomy axillary clearance) causes dense fibrotic non-pitting lymphoedema.",
        options: [
          { label: "A", text: "Congestive heart failure", isCorrect: false, explanation: "Produces pitting hydrostatic oedema." },
          { label: "B", text: "Nephrotic syndrome", isCorrect: false, explanation: "Produces soft pitting hypoalbuminaemic oedema." },
          { label: "C", text: "Bancroftian filariasis", isCorrect: true, explanation: "Correct: chronic lymphatic blockage produces non-pitting elephantiasis." },
          { label: "D", text: "Liver cirrhosis", isCorrect: false, explanation: "Produces pitting oedema and ascites." },
        ],
      },
      {
        stem: "Which pleural fluid finding strongly indicates an EXUDATE rather than a transudate?",
        difficulty: "FOUNDATION",
        explanation: "Inflammatory exudates contain >3 g/dL protein and have specific gravity >1.020 due to endothelial leakage of macromolecules.",
        options: [
          { label: "A", text: "Protein 1.4 g/dL, SG 1.008", isCorrect: false, explanation: "Typical transudate." },
          { label: "B", text: "Protein 4.5 g/dL, SG 1.024", isCorrect: true, explanation: "Correct: protein-rich, high specific gravity inflammatory exudate." },
          { label: "C", text: "Clear fluid with absent leukocytes", isCorrect: false, explanation: "Characteristic of transudate." },
          { label: "D", text: "Hypoalbuminaemia without inflammation", isCorrect: false, explanation: "Causes transudative effusion." },
        ],
      },
    ],
    saq: {
      stem: "Enumerate the pathophysiological mechanisms of oedema and tabulate differences between transudate and exudate (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Mechanisms: ↑hydrostatic pressure (CHF/DVT), ↓oncotic pressure (nephrotic/cirrhosis), lymphatic obstruction (filariasis/post-op), Na+/water retention (RAAS), ↑vascular permeability (inflammation).\nTable: Transudate vs Exudate (mechanism, protein <3 vs >3 g/dL, SG <1.012 vs >1.020, appearance, cells, examples).",
    },
    flashcards: [
      { front: "Why is dependent pedal oedema seen in CHF while periorbital morning oedema marks nephrotic syndrome?", back: "CHF raises hydrostatic pressure (gravity-dependent); nephrotic hypoalbuminaemia lowers oncotic pressure, accumulating fluid in loose periorbital tissue." },
      { front: "Three clinical organs showing 'nutmeg liver' / venous congestion?", back: "Right heart failure causes passive hepatic venous congestion (centrilobular necrosis → nutmeg liver)." },
    ],
  },
  {
    subject: "PATHOLOGY",
    topicSlug: "diabetes-mellitus-types-patho-lab-diagnosis-complications",
    summary:
      "Chronic hyperglycaemia disorder (Type 1 vs Type 2): autoimmune β-cell destruction vs insulin resistance, WHO/ADA diagnostic criteria, microvascular/macrovascular complications, and Kimmelstiel-Wilson nephropathy.",
    estimatedMinutes: 35,
    sections: [
      {
        sectionKey: "type1-vs-type2",
        heading: "1. Comparison: Type 1 vs Type 2 Diabetes Mellitus",
        contentMd:
          "| Feature | Type 1 DM | Type 2 DM |\n| --- | --- | --- |\n| Age of onset | Typically children/young adults | Typically adults (rising in youth) |\n| **Primary defect** | **Autoimmune destruction of β-cells** (**absolute insulin deficiency**) | **Insulin resistance + relative β-cell failure** |\n| HLA linkage | **Strong (HLA-DR3 / DR4)** | No HLA linkage (stronger polygenic/twin concordance!) |\n| Autoantibodies | Anti-GAD65, anti-IA-2, anti-islet, anti-insulin | Absent |\n| **Islet histology** | **Insulitis** (T-cell infiltrate) → islet atrophy | **Amylin (IAPP) amyloid deposition** |\n| Acute complication | **Diabetic Ketoacidosis (DKA)** | **Hyperosmolar Hyperglycaemic State (HHS)** |",
      },
      {
        sectionKey: "diagnosis",
        heading: "2. Laboratory Diagnostic Criteria (ADA / WHO)",
        contentMd:
          "- **Fasting Plasma Glucose (≥8 h fast):** **≥ 126 mg/dL (7.0 mmol/L)**\n- **2-hour OGTT (75 g glucose load):** **≥ 200 mg/dL (11.1 mmol/L)**\n- **HbA1c:** **≥ 6.5%** (reflects ~2–3 month average glycaemia)\n- **Random Plasma Glucose:** **≥ 200 mg/dL** *with classic symptoms* (polyuria, polydipsia, polyphagia, weight loss)\n- *(Confirm asymptomatic abnormal result on a repeat test.)*",
      },
      {
        sectionKey: "complications",
        heading: "3. Chronic Complications & Pathology",
        contentMd:
          "Driven by **non-enzymatic glycation (AGEs)**, **polyol (sorbitol) pathway**, and **PKC activation**:\n- **Macrovascular:** Accelerated **atherosclerosis** (MI, stroke, peripheral arterial disease/gangrene).\n- **Microvascular (basement membrane thickening):**\n  - **Nephropathy:** Diffuse mesangial sclerosis, **nodular glomerulosclerosis (Kimmelstiel-Wilson nodules — PAS+)**, hyaline arteriolosclerosis of **BOTH afferent & efferent arterioles**.\n  - **Retinopathy:** Non-proliferative (microaneurysms, exudates) → proliferative (neovascularisation).\n  - **Neuropathy:** Distal symmetric **stocking-glove** sensorimotor polyneuropathy & autonomic neuropathy.",
      },
    ],
    mcqs: [
      {
        stem: "Which glomerular lesion is pathognomonic for advanced Diabetic Nephropathy on light microscopy?",
        difficulty: "FOUNDATION",
        explanation: "Nodular glomerulosclerosis (Kimmelstiel-Wilson nodules) consists of ovoid PAS-positive acellular mesangial matrix nodules at the periphery of glomerular tufts.",
        options: [
          { label: "A", text: "Subepithelial electron-dense humps", isCorrect: false, explanation: "Seen in PSGN." },
          { label: "B", text: "Kimmelstiel-Wilson nodular glomerulosclerosis", isCorrect: true, explanation: "Correct: classic PAS-positive nodular mesangial lesion of diabetic nephropathy." },
          { label: "C", text: "Crescents in Bowman's space", isCorrect: false, explanation: "Hallmark of RPGN." },
          { label: "D", text: "Normal glomeruli on LM", isCorrect: false, explanation: "Seen in minimal change disease." },
        ],
      },
      {
        stem: "Which fasting plasma glucose threshold establishes the diagnosis of Diabetes Mellitus?",
        difficulty: "FOUNDATION",
        explanation: "ADA/WHO criteria diagnose diabetes at Fasting Plasma Glucose ≥ 126 mg/dL, 2-h OGTT ≥ 200 mg/dL, or HbA1c ≥ 6.5%.",
        options: [
          { label: "A", text: "≥ 100 mg/dL", isCorrect: false, explanation: "100–125 mg/dL defines impaired fasting glucose (prediabetes)." },
          { label: "B", text: "≥ 126 mg/dL", isCorrect: true, explanation: "Correct: standard fasting plasma glucose cut-off." },
          { label: "C", text: "≥ 160 mg/dL", isCorrect: false, explanation: "Too high." },
          { label: "D", text: "≥ 200 mg/dL", isCorrect: false, explanation: "200 mg/dL applies to 2-h OGTT or random symptomatic glucose." },
        ],
      },
    ],
    saq: {
      stem: "Compare Type 1 and Type 2 Diabetes Mellitus, state the diagnostic criteria, and list key chronic complications (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Type 1 (autoimmune β-cell loss, HLA-DR3/DR4, insulitis, DKA) vs Type 2 (insulin resistance, amylin amyloid, HHS, stronger polygenic inheritance).\nCriteria: FPG ≥126, 2-h OGTT ≥200, HbA1c ≥6.5%, RPG ≥200 with symptoms.\nComplications: AGEs/polyol/PKC → atherosclerosis + microvascular (Kimmelstiel-Wilson nephropathy, retinopathy, stocking-glove neuropathy).",
    },
    flashcards: [
      { front: "Three biochemical pathways driving chronic diabetic complications?", back: "Advanced glycation end-products (AGEs) · Polyol/sorbitol pathway (cataract, neuropathy) · Protein kinase C (PKC) activation." },
      { front: "Which renal arterioles show hyaline arteriolosclerosis specifically in diabetes?", back: "BOTH afferent AND efferent arterioles (hypertension alone typically affects only afferent)." },
    ],
  },
  {
    subject: "PATHOLOGY",
    topicSlug: "hashimoto-thyroiditis",
    summary:
      "Most common cause of hypothyroidism in iodine-sufficient regions: autoimmune pathogenesis, Hurthle cell transformation, dense lymphoid follicles with germinal centres, and clinical course.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "pathogenesis",
        heading: "1. Definition & Autoimmune Pathogenesis",
        contentMd:
          "**Hashimoto (chronic lymphocytic) thyroiditis** is the commonest cause of **hypothyroidism** in iodine-sufficient areas (female:male ~10:1, age 45–65).\n- **Genetics:** **HLA-DR3 / DR5**, *CTLA4*, *PTPN22* polymorphisms.\n- **Mechanism:** Breakdown of tolerance → **CD8+ CTL** killing of thyrocytes, **Th1 (IFN-γ)** macrophage activation, and autoantibodies against **thyroid peroxidase (anti-TPO)** and **thyroglobulin (anti-Tg)**.\n- **Transient 'Hashitoxicosis':** Early follicular rupture releases preformed hormone causing brief hyperthyroidism before progressive **hypothyroidism**.",
      },
      {
        sectionKey: "morphology",
        heading: "2. Gross & Microscopic Features",
        contentMd:
          "- **Gross:** Diffusely, symmetrically **enlarged, pale, firm, rubbery** thyroid with intact capsule.\n- **Microscopy (3 Classic Hallmarks):**\n  1. **Dense lymphoplasmacytic infiltrate** forming **well-developed lymphoid follicles with germinal centres**.\n  2. **Atrophic residual thyroid follicles** lined by **Hürthle (Askanazy) cells** — abundant **granular eosinophilic cytoplasm** packed with **mitochondria**.\n  3. Variable interstitial **fibrosis** (does not extend outside capsule).\n- **Long-term risk:** Increased risk of **thyroid B-cell lymphoma (MALToma / DLBCL)** (and slight association with papillary thyroid carcinoma).",
      },
    ],
    mcqs: [
      {
        stem: "Which microscopic triad is diagnostic of Hashimoto thyroiditis?",
        difficulty: "FOUNDATION",
        explanation: "Hashimoto thyroiditis shows dense lymphoid follicles with germinal centres, follicular atrophy, and Hürthle (Askanazy) cell metaplasia.",
        options: [
          { label: "A", text: "Orphan Annie eye nuclei, psammoma bodies, papillae", isCorrect: false, explanation: "Hallmark of papillary thyroid carcinoma." },
          { label: "B", text: "Lymphoid follicles with germinal centres + Hürthle cells + atrophic follicles", isCorrect: true, explanation: "Correct: pathognomonic histology of Hashimoto thyroiditis." },
          { label: "C", text: "Caseating granulomas with Langhans giant cells", isCorrect: false, explanation: "Tuberculosis." },
          { label: "D", text: "Amyloid stroma positive on Congo red", isCorrect: false, explanation: "Medullary thyroid carcinoma." },
        ],
      },
      {
        stem: "Patients with long-standing Hashimoto thyroiditis carry a markedly increased risk of developing which malignancy?",
        difficulty: "INTERMEDIATE",
        explanation: "Chronic autoimmune lymphocytic stimulation predisposes to extranodal marginal zone B-cell lymphoma (MALT lymphoma) / DLBCL of the thyroid.",
        options: [
          { label: "A", text: "Thyroid B-cell lymphoma (MALToma)", isCorrect: true, explanation: "Correct: classic long-term complication of chronic lymphoid proliferation." },
          { label: "B", text: "Medullary thyroid carcinoma", isCorrect: false, explanation: "Associated with RET mutation / MEN2." },
          { label: "C", text: "Wilms tumour", isCorrect: false, explanation: "Paediatric renal malignancy." },
          { label: "D", text: "Osteosarcoma", isCorrect: false, explanation: "Bone malignancy." },
        ],
      },
    ],
    saq: {
      stem: "Describe the pathogenesis, microscopic features, and complications of Hashimoto thyroiditis (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Pathogenesis: Autoimmune (HLA-DR3/DR5), anti-TPO/anti-Tg, CD8+ CTL & Th1 injury → transient Hashitoxicosis → permanent hypothyroidism.\nGross: Symmetrically enlarged, firm, pale, rubbery gland.\nMicroscopy: Lymphoid follicles with germinal centres, atrophic follicles, Hürthle (Askanazy) eosinophilic oxyphil cells, fibrosis.\nComplication: B-cell lymphoma (MALToma).",
    },
    flashcards: [
      { front: "What gives Hürthle (Askanazy) cells their bright granular pink cytoplasm?", back: "Abundant tightly packed mitochondria (metaplastic response to chronic injury)." },
      { front: "Primary serum autoantibody screening test for Hashimoto thyroiditis?", back: "Anti-thyroid peroxidase (anti-TPO) antibody." },
    ],
  },
];
