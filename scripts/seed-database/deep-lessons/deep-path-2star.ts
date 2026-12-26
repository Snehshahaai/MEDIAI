import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_PATHOLOGY_2STAR: DeepTopicUpgrade[] = [
  {
    slug: "granulomatous-inflammation",
    estimatedMinutes: 25,
    summary: "2★ General Pathology essay on Granulomatous Inflammation: epithelioid cells, Langhans giant cells, caseating vs non-caseating granulomas, and classic causes.",
    sections: [
      {
        heading: "1. Core Concept & Classic Morphology",
        contentMd:
          "Distinct **Type IV chronic inflammation** featuring microscopic aggregates of activated macrophages transformed into **epithelioid cells** (pink cytoplasm, slipper-shaped nucleus), rimmed by **lymphocytes/plasma cells** ± **multinucleated giant cells** (**Langhans** [horseshoe nuclei — TB!] vs **Foreign-body** [random nuclei]).\n- **Pathogenesis:** Persistent Ag → **CD4+ Th1 cells secrete IFN-γ** (activates macrophages) & **IL-12** (amplifies Th1) + **TNF-α** (maintains granuloma wall!).\n- **Caseating:** **TB** (central pink cheese-like necrosis), systemic fungi (*Histoplasma*). **Non-Caseating:** **Sarcoidosis** (Schaumann/asteroid bodies), **Crohn's**, **Leprosy**, **Berylliosis**, cat-scratch (stellate!), syphilis (gummatous!).",
      },
    ],
  },
  {
    slug: "causes-of-pancytopenia",
    estimatedMinutes: 20,
    summary: "2★ Haematology list classifying Causes of Pancytopenia (↓ Hb, ↓ WBC, ↓ Platelets) into ↓ Production (marrow failure/infiltration/megaloblastic) vs ↑ Peripheral Destruction.",
    sections: [
      {
        heading: "1. Systematic Classification",
        contentMd:
          "- **Hypocellular Marrow (↓ Production):** **Aplastic anaemia** (idiopathic, Fanconi, benzene, chloramphenicol, parvovirus B19, radiation), MDS (some).\n- **Hypercellular / Infiltrated Marrow:** **Megaloblastic anaemia** (*#1 reversible cause in India!*), **Acute leukaemia (aleukaemic)**, **Multiple myeloma**, **Myelofibrosis**, **Granulomas (miliary TB, Kala-azar!)**, **Metastatic carcinoma**.\n- **Peripheral Destruction:** **Hypersplenism** (portal HTN, malaria, **kala-azar!**), **SLE**, **PNH**, overwhelming sepsis/DIC.",
      },
    ],
  },
  {
    slug: "hodgkin-s-lymphoma",
    estimatedMinutes: 25,
    summary: "2★ Lymph Node essay on Hodgkin's Lymphoma: Reed-Sternberg cell (CD15+, CD30+, 'owl-eye'), 4 WHO classical subtypes, bimodal age peak, and B-symptoms.",
    sections: [
      {
        heading: "1. Reed-Sternberg Cell & Classical Subtypes",
        contentMd:
          "Neoplastic **B-cell** lymphoma (**Reed-Sternberg [RS] cells: binucleate 'owl-eye' giant cells, CD15+, CD30+, CD45−**) in a reactive inflammatory background; contiguous painless cervical lymphadenopathy + **B-symptoms** (fever [Pel-Ebstein], night sweats, >10% wt loss) + **alcohol-induced node pain**!\n| Subtype | Key Hallmark | Prognosis |\n| :--- | :--- | :--- |\n| **Nodular Sclerosis (Most common ~65%!)** | Young females, mediastinal mass, **lacunar RS cells**, collagen bands | Excellent |\n| **Mixed Cellularity** | Commonest in **India**, EBV+, eosinophils/plasma cells | Good |\n| **Lymphocyte-Rich** | Few RS cells, abundant small lymphocytes | Very Good |\n| **Lymphocyte-Depleted** | Elderly, HIV+, abundant RS cells, rare lymphocytes | **Worst** |\n- *Non-classical:* **Nodular Lymphocyte-Predominant (NLPHL):** **'Popcorn' L&H cells (CD20+, CD45+, CD15−/CD30−!)**.",
      },
    ],
  },
  {
    slug: "klinefelter-1-down-3-turner-syndrome",
    estimatedMinutes: 25,
    summary: "2★ Genetics comparison table covering Down (Trisomy 21), Turner (45,X), and Klinefelter (47,XXY) syndromes — karyotype, key features, and malignancy risks.",
    sections: [
      {
        heading: "1. Master Chromosomal Aneuploidy Table",
        contentMd:
          "| Syndrome | Karyotype | Classic Clinical Features | Key Associated Risks |\n| :--- | :--- | :--- | :--- |\n| **Down Syndrome (3★!)** | **47,XX/XY,+21** (95% nondisjunction; 4% Robertsonian) | **Simian crease, Brushfield spots, flat facies, upslanting palpebral fissures, sandal gap, hypotonia** | **Endocardial cushion defect (AVSD)**, duodenal atresia ('double bubble'), **ALL / AML (M7)**, **Alzheimer's (<40 yrs!)** |\n| **Turner Syndrome** | **45,XO** (no Barr body!) | **Short female, webbed neck, shield chest, wide-spaced nipples, streak ovaries, primary amenorrhoea** | **Coarctation of aorta / bicuspid aortic valve**, horseshoe kidney, **cystic hygroma** |\n| **Klinefelter Syndrome** | **47,XXY** (1 Barr body!) | **Tall eunuchoid male, gynaecomastia, small firm testes, infertility (↑ FSH/LH, ↓ testosterone)** | **Male breast cancer**, osteoporosis, metabolic syndrome |",
      },
    ],
  },
  {
    slug: "invasion-and-metastasis",
    estimatedMinutes: 25,
    summary: "2★ Neoplasia essay on the Metastatic Cascade: E-cadherin loss, MMP basement membrane digestion, ECM migration, haematogenous vs lymphatic spread, and Sentinel Lymph Node.",
    sections: [
      {
        heading: "1. Step-by-Step Metastatic Cascade",
        contentMd:
          "1. **Loosening of cell-cell junctions:** **Downregulation of E-cadherin** (epithelial adhesion!) + Wnt/β-catenin activation.\n2. **Degradation of ECM / Basement Membrane:** Tumour cells secrete **MMPs (matrix metalloproteinases — Type IV collagenase!)**, cathepsin D, urokinase.\n3. **Attachment to novel ECM:** **Integrin & laminin** receptors.\n4. **Migration & Intravasation** (autocrine motility factor!) → **survive circulation** (platelet cloak!) → **Extravasation & Angiogenesis (VEGF!)**.\n- **Routes:** **Lymphatic** (**carcinomas!** — sentinel node biopsy!), **Haematogenous** (**sarcomas** + renal/HCC/follicular thyroid/choriocarcinoma!), **Transcoelomic seeding** (Krukenberg ovarian tumour — gastric signet-ring!).",
      },
    ],
  },
  {
    slug: "metaplasia",
    estimatedMinutes: 20,
    summary: "2★ Cellular Adaptation essay defining Metaplasia (reversible adult cell-type switch via stem-cell reprogramming), key epithelial/mesenchymal examples, and malignant risk.",
    sections: [
      {
        heading: "1. Definition, Mechanism & Classic Examples",
        contentMd:
          "**Reversible** replacement of **one differentiated adult cell type by another** better suited to chronic stress (occurs via **reprogramming of reserve stem cells** — NOT transdifferentiation!). *Persistent stress risks **dysplasia → carcinoma**!*\n- **Columnar → Squamous (Most common!):** **Smokers' bronchi**, endocervix, **Vitamin A deficiency** (xerophthalmia/squamous bladder!), renal stones.\n- **Squamous → Columnar:** **Barrett's oesophagus** (GERD → **intestinal metaplasia w/ goblet cells** → risk of **adenocarcinoma!**).\n- **Connective Tissue (Mesenchymal):** **Myositis ossificans** (bone inside muscle post-trauma!).",
      },
    ],
  },
  {
    slug: "role-of-il-1-tnf-alpha-rolling-adhesion",
    estimatedMinutes: 20,
    summary: "2★ Inflammation short essay on IL-1 and TNF-α: macrophage origin, local endothelial effects (selectins, ICAM-1/VCAM-1), and systemic acute-phase effects (fever, cachexia, septic shock).",
    sections: [
      {
        heading: "1. Local & Systemic Roles of IL-1 & TNF-α",
        contentMd:
          "Secreted mainly by **activated macrophages** in response to microbes/LPS:\n- **Local Endothelial Activation (Rolling & Adhesion!):** Upregulate **E-selectin / P-selectin** (**rolling** via sialyl-Lewis X!) AND **ICAM-1 / VCAM-1** (**firm adhesion** via integrins **LFA-1 / Mac-1 / VLA-4**!), induce **IL-8** chemokines, flip endothelium **prothrombotic**.\n- **Systemic Acute-Phase Effects:** **Fever** (hypothalamic PGE₂), **leucocytosis**, **↑ liver CRP/fibrinogen/SAA**, **anorexia/cachexia** (TNF-α = 'cachectin'!), **septic shock** (vasodilation/DIC!).",
      },
    ],
  },
  {
    slug: "tumor-markers",
    estimatedMinutes: 25,
    summary: "2★ Neoplasia table mapping major Tumour Markers (AFP, β-hCG, PSA, CA-125, CEA, CA 19-9, Calcitonin, S-100, HMB-45) to cancers and clinical role (monitoring > screening!).",
    sections: [
      {
        heading: "1. High-Yield Tumour Markers Table",
        contentMd:
          "| Marker | Primary Tumours Associated | Clinical Note |\n| :--- | :--- | :--- |\n| **AFP (α-fetoprotein)** | **HCC**, **Yolk sac (endodermal sinus) tumour**, non-seminomatous GCT | Also raised in pregnancy NTDs! |\n| **β-hCG** | **Choriocarcinoma, hydatidiform mole**, testicular GCT | Monitors gestational trophoblastic disease! |\n| **PSA** | **Prostate adenocarcinoma** | Also BPH/prostatitis! |\n| **CA-125** | **Epithelial (serous) ovarian carcinoma** | Monitors relapse (not specific screening!) |\n| **CEA** | **Colorectal, pancreatic, gastric, breast, lung Ca** | **Best for monitoring CRC recurrence!** |\n| **CA 19-9** | **Pancreatic adenocarcinoma**, cholangiocarcinoma | — |\n| **Calcitonin** | **Medullary Thyroid Carcinoma (MEN 2!)** | — |\n| **VMA / Metanephrines** | **Phaeochromocytoma / Neuroblastoma** | 24-hr urine / plasma |",
      },
    ],
  },
  {
    slug: "bone-marrow-aspiration-v-s-bm-biopsy",
    estimatedMinutes: 20,
    summary: "2★ Haematology comparison table contrasting Bone Marrow Aspiration (cytology, M:E ratio, iron stain) vs Trephine Biopsy (architecture, cellularity, dry tap, fibrosis).",
    sections: [
      {
        heading: "1. BM Aspiration vs Trephine Biopsy Table",
        contentMd:
          "| Feature | BM Aspiration (Cytology) | Trephine Biopsy (Histology) |\n| :--- | :--- | :--- |\n| **Needle / Site** | **Salah / Klima** needle (PSIS, sternum) | **Jamshidi** needle (**PSIS ONLY — never sternum!**) |\n| **Evaluates Best** | **Individual cell morphology**, **M:E ratio**, blasts, **Perls' iron stain!** | **Architecture, true cellularity, fibrosis, granulomas, focal metastases!** |\n| **Turnaround** | Fast (hours — air-dried smear!) | Slower (days — decalcification!) |\n| **Mandatory When** | Acute leukaemia, megaloblastic, ITP | **'Dry tap' (myelofibrosis, hairy cell leukaemia), aplastic anaemia, Hodgkin staging!** |",
      },
    ],
  },
  {
    slug: "aids",
    estimatedMinutes: 25,
    summary: "2★ Immunopathology essay on HIV/AIDS: CD4+ T-cell depletion mechanisms, CDC/WHO progression, opportunistic infections, Kaposi sarcoma, and NACO lab outline.",
    sections: [
      {
        heading: "1. Immunopathogenesis & AIDS-Defining Events",
        contentMd:
          "HIV targets **CD4+ T-helper cells, macrophages, dendritic cells** via **gp120 → CD4 + CCR5 (early) / CXCR4 (late!)**. Mechanisms of CD4 loss: **direct viral lysis, pyroptosis, CD8+ CTL killing, syncytia formation, chronic immune exhaustion**.\n- **3 Phases:** Acute retroviral (mononucleosis-like) → Clinical latency (lymph node viral trapping!) → **AIDS (CD4 <200/µL or AIDS-defining illness!)**.\n- **Key Neoplasms:** **Kaposi sarcoma (HHV-8 — spindle cells!)**, **CNS / Burkitt / DLBCL NHL (EBV!)**, **Invasive Cervical Ca (HPV!)**.",
      },
    ],
  },
  {
    slug: "leprosy",
    estimatedMinutes: 25,
    summary: "2★ Pathology essay comparing Tuberculoid (TT — strong CMI, granulomas) vs Lepromatous (LL — weak CMI, foamy Virchow cells, globi, leonine facies) Leprosy (Ridley-Jopling).",
    sections: [
      {
        heading: "1. Ridley-Jopling Polar Comparison (TT vs LL)",
        contentMd:
          "| Feature | Tuberculoid (TT — Paucibacillary) | Lepromatous (LL — Multibacillary) |\n| :--- | :--- | :--- |\n| **Cell-Mediated Immunity (CMI)** | **STRONG (Th1: IFN-γ, IL-2)** | **WEAK / ABSENT (Th2: IL-4, IL-10)** |\n| **Skin Lesions** | **Few, well-defined, dry, anaesthetic plaques** | **Multiple symmetric nodules, 'leonine facies', madarosis!** |\n| **Histology** | **Non-caseating epithelioid granulomas** destroying nerves | **Foamy macrophages ('Virchow/lepra cells')**, clear **Grenz zone**, **NO granulomas!** |\n| **Bacterial Index (Fite-Faraco / ZN)** | **0 / Very low** | **Packed w/ 'globi' (cigar-bundle AFB!)** |\n| **Lepromin Skin Test** | **Strongly POSITIVE** | **NEGATIVE** |",
      },
    ],
  },
  {
    slug: "thalassemia",
    estimatedMinutes: 25,
    summary: "2★ Haematology essay on β-Thalassaemia Major vs Minor (Trait): α/β chain imbalance, ineffective erythropoiesis, 'crew-cut' skull X-ray, target cells, and HbA₂ >3.5%.",
    sections: [
      {
        heading: "1. Pathogenesis, Morphology & Diagnosis",
        contentMd:
          "Autosomal recessive **reduced/absent β-globin synthesis** (chr 11 point/splicing mutation) → **excess free α-globin chains precipitate** → intramedullary erythroid destruction (**ineffective erythropoiesis**) + **extravascular haemolysis**!\n- **β-Thalassaemia Major (Cooley's):** Presents at **6–9 mo** (as HbF falls!) — severe anaemia, **chipmunk facies**, **'crew-cut' / 'hair-on-end' skull X-ray**, massive hepatosplenomegaly, **iron overload** (cardiac haemosiderosis!). **Hb Electrophoresis:** **HbF ↑↑ (60–90%), HbA = 0%**, HbA₂ variable.\n- **β-Thalassaemia Minor (Trait):** Mild microcytic anaemia, **Mentzer index <13**, **target cells**, **HbA₂ >3.5% (diagnostic!)**, **normal RDW & normal ferritin**!",
      },
    ],
  },
  {
    slug: "dic",
    estimatedMinutes: 25,
    summary: "2★ Coagulation essay on Disseminated Intravascular Coagulation (DIC): triggers ('STOP MAKING THROMBI'), consumptive coagulopathy, lab profile (↑ PT/aPTT/D-dimer, ↓ Plt/Fibrinogen), and schistocytes.",
    sections: [
      {
        heading: "1. Pathogenesis, Triggers & Diagnostic Lab Profile",
        contentMd:
          "**Widespread systemic activation of coagulation** → diffuse **microvascular fibrin thrombi (ischaemia/MODS)** + **consumption of platelets & clotting factors** → paradoxical **severe bleeding!**\n- **Classic Triggers:** **Sepsis (Gram− LPS)**, **Obstetric** (abruptio placentae, amniotic fluid embolism!), **Malignancy (APL M3!, mucin adenoca!)**, **Trauma/burns**, **Snakebite**, acute haemolytic transfusion reaction.\n- **Diagnostic Lab Pattern (Acute DIC):** **Platelets ↓↓**, **PT ↑**, **aPTT ↑**, **Fibrinogen ↓↓**, **D-dimer / FDP ↑↑↑ (MOST sensitive!)**, PBS: **Schistocytes (fragmented RBCs — MAHA!)**.",
      },
    ],
  },
  {
    slug: "aml-all",
    estimatedMinutes: 25,
    summary: "2★ Haematology comparison table of AML vs ALL: age peak, blasts/Auer rods (MPO+), lymphoblasts (TdT+), key cytogenetics (t[15;17] APL!), and CNS involvement.",
    sections: [
      {
        heading: "1. AML vs ALL Comparison Table (≥20% Blasts!)",
        contentMd:
          "| Feature | Acute Myeloid Leukaemia (AML) | Acute Lymphoblastic Leukaemia (ALL) |\n| :--- | :--- | :--- |\n| **Peak Age** | **Adults** (median ~65 yrs) | **Children** (2–10 yrs — #1 childhood cancer!) |\n| **Blast Hallmark** | **Auer rods (azurophilic needles!)**, fine chromatin, **3–5 nucleoli** | Scant agranular cytoplasm, coarse chromatin, **no Auer rods** |\n| **Special Stains / Flow** | **MPO (+), Sudan Black B (+)**, CD13, CD33, CD34 | **TdT (+), PAS (+ block!)**, CD10 (CALLA), CD19/20 (B-ALL) |\n| **Key Translocations** | **t(15;17) PML-RARA (APL M3 → ATRA!)**, t(8;21), inv(16) | **t(12;21) (good!)**, **t(9;22) (poor!)** |\n| **Clinical Clues** | **DIC (M3!)**, gum hypertrophy (M4/M5), chloroma | **Bone pain, CNS/testicular sanctuary**, mediastinal mass (T-ALL!) |",
      },
    ],
  },
  {
    slug: "endogenous-exogenous-pigments-lipofuscin",
    estimatedMinutes: 20,
    summary: "2★ General Pathology essay classifying Endogenous (Lipofuscin, Melanin, Haemosiderin, Bilirubin) vs Exogenous (Carbon/Anthracosis, Tattoo, Lead) pigments.",
    sections: [
      {
        heading: "1. Pigments Classification & Special Stains",
        contentMd:
          "- **Lipofuscin ('Wear-and-Tear' Aging Pigment):** Golden-brown perinuclear **lipoprotein from lipid peroxidation** — causes **brown atrophy of heart/liver** (NOT harmful!).\n- **Haemosiderin:** Iron-storage golden granules (**Perls' Prussian Blue → bright blue!**) — heart failure cells, haemochromatosis.\n- **Melanin:** Dark brown-black (tyrosine derivative; **Masson-Fontana → black!**).\n- **Bilirubin:** Bile pigment (**Hall's / Fouchet stain**).\n- **Exogenous:** **Carbon (anthracosis — coal dust!)**, **tattoo ink**, **heavy metals (silver/lead line)**.",
      },
    ],
  },
  {
    slug: "deficiency-of-vit-a-vit-d",
    estimatedMinutes: 25,
    summary: "2★ Nutritional Pathology essay comparing Vitamin A Deficiency (night blindness, Bitot spots, squamous metaplasia) vs Vitamin D Deficiency (Rickets vs Osteomalacia).",
    sections: [
      {
        heading: "1. Vitamin A vs Vitamin D Deficiency Summary",
        contentMd:
          "- **Vitamin A (Retinol) Deficiency:** **Night blindness (earliest!)** → conjunctival xerosis → **Bitot spots** (foamy keratin plaques!) → corneal ulceration/**keratomalacia** → blindness; **squamous metaplasia** of respiratory/urinary tracts; **follicular hyperkeratosis**.\n- **Vitamin D Deficiency:** Impaired **Ca²⁺/PO₄³⁻ mineralisation of osteoid**:\n  - **Children — Rickets (open epiphyses!):** **Craniotabes**, **rachitic rosary**, **pigeon chest**, **Harrison's sulcus**, **bowed legs (*genu varum*)**, widened wrists.\n  - **Adults — Osteomalacia (closed epiphyses!):** Bone pain, proximal weakness, **Looser's pseudofracture zones**! Labs: ↓ Ca²⁺, ↓ PO₄³⁻, **↑↑ ALP**, ↑ PTH.",
      },
    ],
  },
  {
    slug: "healing-by-1st-intention",
    estimatedMinutes: 20,
    summary: "2★ Repair essay outlining Healing by First (Primary) Intention across clean surgical incisions — timeline from Day 0 to 1 month vs Second Intention.",
    sections: [
      {
        heading: "1. Timeline of Primary Intention Healing",
        contentMd:
          "Clean, uninfected, approximated **surgical incision**:\n- **Day 0–1 (24 hrs):** **Fibrin clot + neutrophils** appear at margin; basal epithelial cells migrate.\n- **Days 2–3:** **Macrophages replace neutrophils**; continuous thin epithelial bridge seals incision; **early granulation tissue** begins.\n- **Days 5–7:** **Peak neovascularisation + Type III collagen** fills space; epidermis full thickness w/ keratin.\n- **Week 2–Month 1:** **Type III → Type I collagen** remodelling (tensile strength: **~10% at 1 wk → ~70–80% by 3 mo — never 100%!**); pale linear avascular scar!",
      },
    ],
  },
  {
    slug: "coomb-s-test",
    estimatedMinutes: 20,
    summary: "2★ Blood Banking essay comparing Direct Coombs (DAT — in-vivo RBC-bound IgG/C3) vs Indirect Coombs (IAT — free serum antibodies) with exact clinical indications.",
    sections: [
      {
        heading: "1. DAT vs IAT Comparison Table",
        contentMd:
          "| Feature | Direct Coombs (DAT) | Indirect Coombs (IAT) |\n| :--- | :--- | :--- |\n| **Detects** | **IgG / C3 ALREADY bound on patient's RBCs in vivo** | **FREE unbound IgG antibodies in patient's serum** |\n| **Steps** | Patient RBCs + **AHG (Coombs reagent)** → agglutination! | Patient serum + reagent O RBCs → incubate → add **AHG**! |\n| **Classic Uses** | **AIHA (warm/cold)**, **Rh HDN (newborn!)**, **acute haemolytic transfusion reaction**, drug-induced haemolysis | **Cross-matching**, **antenatal Rh maternal antibody screen**, antibody ID panel |",
      },
    ],
  },
  {
    slug: "esr",
    estimatedMinutes: 20,
    summary: "2★ Haematology essay on Erythrocyte Sedimentation Rate (ESR): Westergren vs Wintrobe, 3 phases, rouleaux/fibrinogen mechanism, and raised vs lowered causes.",
    sections: [
      {
        heading: "1. Methods, Phases & Diagnostic Modifiers",
        contentMd:
          "**3 Phases (1 hr):** Lag/rouleaux (10 min) → Rapid fall (40 min) → Packing (10 min). **Westergren (300 mm, 3.8% citrate 4:1, 0–15 M / 0–20 F mm/hr)** preferred over Wintrobe (110 mm, EDTA).\n- **Markedly Raised (>100 mm/hr):** **Multiple myeloma, TB, GCA/temporal arteritis, malignancy, endocarditis**; also anaemia, pregnancy, nephrotic!\n- **Decreased:** **Polycythaemia, sickle cell anaemia, spherocytosis, hypofibrinogenaemia, severe leukocytosis**.",
      },
    ],
  },
  {
    slug: "blood-component-therapy",
    estimatedMinutes: 20,
    summary: "2★ Blood Banking table covering PRBC, Platelet Concentrate, FFP, and Cryoprecipitate — storage temperature, shelf-life, and exact clinical indications.",
    sections: [
      {
        heading: "1. Blood Components Storage & Indications Table",
        contentMd:
          "| Component | Storage Temp | Shelf Life | Primary Clinical Indication |\n| :--- | :---: | :---: | :--- |\n| **PRBC (Packed RBCs)** | **2–6 °C** | **35–42 days** (CPDA/SAGM) | Symptomatic anaemia / blood loss (↑ Hb ~1 g/dL per unit!) |\n| **Platelet Concentrate** | **20–24 °C (constant agitation!)** | **5 days** | Thrombocytopenia w/ bleeding (**<10–20k**!) — *highest bacterial risk!* |\n| **FFP (Fresh Frozen Plasma)** | **≤ −30 °C** | **1 year** | Multiple factor deficiency (**DIC, liver failure, TTP!**) |\n| **Cryoprecipitate** | **≤ −30 °C** | **1 year** | **Fibrinogen, Factor VIII, vWF, XIII** (**DIC hypofibrinogenaemia, Haemophilia A fallback!**) |",
      },
    ],
  },
  {
    slug: "crohn-s-disease",
    estimatedMinutes: 25,
    summary: "2★ GIT Pathology essay on Crohn's Disease: skip lesions, transmural non-caseating granulomas, cobblestone mucosa, string sign, creeping fat, and fistula complications.",
    sections: [
      {
        heading: "1. Pathological Hallmarks & Complications",
        contentMd:
          "Any part of GIT **'mouth to anus'** — **terminal ileum & colon** commonest! **SMOKING worsens!**\n- **Gross:** **Discontinuous 'SKIP' lesions**, **transmural bowel thickening**, **'creeping fat'**, **longitudinal deep linear ulcers → 'COBBLESTONE' mucosa**, **'string sign'** on barium!\n- **Microscopy:** **Transmural lymphoid aggregates + NON-caseating epithelioid granulomas!**\n- **Complications:** **Fistulas (enterovesical/perianal!), strictures/obstruction**, malabsorption (Vit B₁₂/bile salts → oxalate stones!), mild ↑ CRC risk.",
      },
    ],
  },
  {
    slug: "adenocarcinoma-of-colon",
    estimatedMinutes: 25,
    summary: "2★ GIT Pathology essay on Colorectal Carcinoma: adenoma-carcinoma (APC→KRAS→p53) vs MSI pathways, Right (anaemia/fungating) vs Left ('apple-core'/obstruction), and CEA.",
    sections: [
      {
        heading: "1. Molecular Pathways & Right vs Left Colon Cancer",
        contentMd:
          "- **Chromosomal Instability (~85% — Adenoma–Carcinoma!):** **`APC` loss → `KRAS` activation → `DCC/SMAD4` → `p53` loss!** (FAP = germline *APC*!). **MSI Pathway (~15%):** *MLH1/MSH2* mismatch repair (**Lynch syndrome / HNPCC** — right-sided!).\n- **Right-Sided (Caecum/Ascending):** Large **exophytic/fungating** mass → **occult GI bleed / Iron Deficiency Anaemia** (late obstruction!).\n- **Left-Sided (Descending/Sigmoid):** **Annular 'napkin-ring / apple-core'** constricting mass → **altered bowel habit, obstruction, haematochezia!**\n- **Staging & Monitoring:** **TNM** (depth of invasion + nodes!) & **CEA** (monitors recurrence!).",
      },
    ],
  },
  {
    slug: "peptic-ulcer-disease",
    estimatedMinutes: 25,
    summary: "2★ GIT Pathology essay on Peptic Ulcer Disease: H. pylori & NSAIDs pathogenesis, Duodenal vs Gastric ulcer comparison, 4-layer microscopy, and perforation/bleed complications.",
    sections: [
      {
        heading: "1. Duodenal vs Gastric Ulcer & Complications",
        contentMd:
          "**Major Causes:** ***H. pylori*** (90% DU, 70% GU), **NSAIDs** (↓ mucosal PGE₂!), smoking, stress/Zollinger-Ellison!\n- **Gross:** Sharp **punched-out clean round ulcer (<2 cm)**, **radiating mucosal folds** *(vs malignant ulcer: heaped rolled irregular margins!)*. **4 Layers:** Necrotic exudate → Acute inflammation → Granulation tissue → **Fibrous scar**.\n- **Duodenal (1st part):** Pain **relieved by food**, night pain, **minimal malignancy risk!**\n- **Gastric (lesser curvature/antrum):** Pain **worsened by food**, biopsy to rule out adenocarcinoma!\n- **Complications:** **Haemorrhage (#1 — gastroduodenal artery posteriorly!)**, **Perforation (anterior wall → pneumoperitoneum!)**, pyloric stenosis (obstruction!).",
      },
    ],
  },
  {
    slug: "ulcerative-colitis",
    estimatedMinutes: 25,
    summary: "2★ GIT Pathology essay on Ulcerative Colitis: continuous mucosal/submucosal inflammation from rectum proximally, crypt abscesses, pseudopolyps, toxic megacolon, and UC vs Crohn's.",
    sections: [
      {
        heading: "1. Ulcerative Colitis vs Crohn's Comparison Table",
        contentMd:
          "| Feature | Ulcerative Colitis (UC) | Crohn's Disease (CD) |\n| :--- | :--- | :--- |\n| **Distribution** | **CONTINUOUS, starts in RECTUM!** | **Skip lesions** (mouth to anus; terminal ileum!) |\n| **Depth** | **MUCOSA + SUBMUCOSA only** | **Transmural (full thickness!)** |\n| **Signature Gross** | **Pseudopolyps**, **lead-pipe** haustral loss | **Cobblestone**, **creeping fat**, strictures |\n| **Microscopy** | **Crypt abscesses (neutrophils)**, NO granulomas | **Non-caseating GRANULOMAS** |\n| **Key Risk** | **Toxic megacolon, HIGH CRC risk**, **PSC (p-ANCA+!)** | **Fistulas, malabsorption** (ASCA+!) |\n| **Smoking** | **Protective!** | **Worsens!** |",
      },
    ],
  },
  {
    slug: "scc-of-lung",
    estimatedMinutes: 25,
    summary: "2★ Respiratory Pathology essay on Squamous Cell Carcinoma of Lung: strong smoking link, central hilar location, cavitation, keratin pearls/intercellular bridges, and PTHrP hypercalcaemia.",
    sections: [
      {
        heading: "1. Key Features, Morphology & Paraneoplastic Syndrome",
        contentMd:
          "- **Epidemiology & Site:** **Strongest link to cigarette smoking (male!)**; **CENTRAL / HILAR** major bronchus location → **cavitation** + bronchial obstruction/atelectasis!\n- **Microscopy (Hallmark!):** Sheets of polygonal malignant cells showing **KERATIN PEARLS** and **intercellular bridges (desmosomes!)**; **p40 / p63 / CK5/6 (+)**!\n- **Signature Paraneoplastic Syndrome:** **PTHrP secretion → HYPERCALCAEMIA!** *(vs Small cell Ca: SIADH / ACTH / Lambert-Eaton!)*",
      },
    ],
  },
  {
    slug: "pneumonia-types-stages-complications",
    estimatedMinutes: 25,
    summary: "2★ Respiratory Pathology essay covering Lobar vs Bronchopneumonia, the 4 classic stages of Lobar Pneumonia (Congestion, Red Hepatisation, Grey Hepatisation, Resolution), and complications.",
    sections: [
      {
        heading: "1. Four Classic Stages of Lobar Pneumonia (*S. pneumoniae*)",
        contentMd:
          "1. **Congestion (Days 1–2):** Heavy, boggy, red lung; vascular engorgement, intra-alveolar fluid w/ **abundant bacteria**, few PMNs.\n2. **Red Hepatisation (Days 3–4):** **Firm, liver-like red lung**; alveolar exudate packed with **RBCs + neutrophils + fibrin!**\n3. **Grey Hepatisation (Days 5–7):** **Dry, firm grey-brown lung**; RBCs disintegrate, dense **fibrinopurulent PMN exudate**.\n4. **Resolution (Days 8+):** **Macrophages** enzymatically digest & clear exudate → **restoration of normal architecture!**\n- **Complications:** **Lung abscess**, **empyema**, **organisation (carnification)**, bacteraemia (**meningitis/endocarditis/arthritis**), pleurisy.",
      },
    ],
  },
  {
    slug: "pneumoconiasis-anthracosis-asbestosis-silicosis",
    estimatedMinutes: 25,
    summary: "2★ Respiratory Pathology comparison of Anthracosis (coal), Silicosis (upper-lobe eggshell calcification + TB risk!), and Asbestosis (lower-lobe + ferruginous bodies + mesothelioma!).",
    sections: [
      {
        heading: "1. Pneumoconiosis Comparison Table",
        contentMd:
          "| Disease | Exposure & Lobe | Key Microscopic / X-Ray Hallmark | Major Complication |\n| :--- | :--- | :--- | :--- |\n| **Coal Worker's (Anthracosis)** | Coal dust (**Upper lobes**) | **Coal macules / nodules** (carbon-laden macrophages) | Progressive massive fibrosis (**PMF**), **Caplan syndrome** (+RA) |\n| **Silicosis** | Silica/quartz/sandblasting (**Upper lobes!**) | **Concentric hyalinised collagen whorls**, **'EGGSHELL' hilar node calcification!** | **MASSIVE ↑ risk of PULMONARY TB!** (kills macrophages!) |\n| **Asbestosis** | Insulation/shipyards/roofing (**LOWER lobes!**) | **'Ferruginous / Dumbbell Asbestos Bodies'** (Prussian blue+!), **calcified pleural plaques** | **Bronchogenic Ca (most common!) & Malignant Mesothelioma** |",
      },
    ],
  },
  {
    slug: "serum-cardiac-markers",
    estimatedMinutes: 20,
    summary: "2★ CVS Pathology summary of Serum Cardiac Biomarkers (Myoglobin, Troponin I/T, CK-MB, LDH) kinetics and acute MI vs re-infarction clinical utility.",
    sections: [
      {
        heading: "1. Biomarker Rise, Peak & Normalisation",
        contentMd:
          "- **Myoglobin:** Rises **1–2 hr** (earliest!), normalises 24 hr (non-specific!).\n- **Troponin I / T:** Rises **2–4 hr**, peaks 24 hr, stays **7–14 days** (**GOLD STANDARD — highest sensitivity & specificity!**).\n- **CK-MB:** Rises **4–6 hr**, peaks 12–24 hr, normalises **48–72 hr** (**BEST marker for RE-INFARCTION!**).\n- **LDH₁/LDH₂ flip:** Late (7–14 days).",
      },
    ],
  },
  {
    slug: "pap-smear",
    estimatedMinutes: 20,
    summary: "2★ Reproductive Pathology essay on Cervical Pap Smear: HPV screening, transformation zone, wet fixation, Pap stain, and Bethesda categories.",
    sections: [
      {
        heading: "1. Overview & Bethesda Findings",
        contentMd:
          "Primary screening test detecting **precancerous cervical lesions (CIN 1–3) caused by high-risk HPV 16/18**. Sample **transformation zone** → **wet-fix immediately in 95% ethanol** → **Papanicolaou stain** (Haematoxylin, OG-6, EA-50). **Bethesda:** **NILM → ASC-US → LSIL (koilocytes!) → HSIL → SCC**.",
      },
    ],
  },
  {
    slug: "seminoma",
    estimatedMinutes: 20,
    summary: "2★ Male Genital essay on Seminoma: #1 testicular GCT (30–40 yrs), fleshy 'potato-like' cut surface, 'fried-egg' clear cells + fibrous septa w/ lymphocytes, PLAP+, radiosensitive!",
    sections: [
      {
        heading: "1. Gross, Microscopy & Key Features",
        contentMd:
          "Most common **testicular germ cell tumour** (peak **30–40 yrs**; **cryptorchidism** major risk!). **Gross:** Homogeneous, **grey-white, lobulated, fleshy ('potato-like')**, **NO haemorrhage/necrosis**!\n- **Microscopy:** Large **uniform polygonal cells w/ clear glycogen-rich cytoplasm ('fried-egg' appearance!)**, central prominent nucleolus, divided by **fibrous septa infiltrated by small T-lymphocytes**!\n- **Markers / Treatment:** **PLAP (+), OCT3/4 (+)**; mild **β-hCG** (15% syncytiotrophoblasts); **AFP = ALWAYS NORMAL!** **Exquisitely RADIOSENSITIVE & curable (>95%)!**",
      },
    ],
  },
  {
    slug: "surface-epithelial-tumors",
    estimatedMinutes: 20,
    summary: "2★ Ovarian Pathology overview of Surface Epithelial Tumours (~65–70% of all ovarian neoplasms): Serous, Mucinous, Endometrioid, Clear Cell, and Brenner subtypes.",
    sections: [
      {
        heading: "1. Five Major Subtypes (BRCA/Nulliparity Risk!)",
        contentMd:
          "Account for **>90% of malignant ovarian tumours** (protected by **OCPs, multiparity, tubal ligation!**):\n1. **Serous** (*#1 overall & malignant!* — **psammoma bodies**, **CA-125**, *BRCA1/TP53*!).\n2. **Mucinous** (huge multiloculated, **pseudomyxoma peritonei**!).\n3. **Endometrioid** (endometriosis link!).\n4. **Clear Cell** ('hobnail' cells, endometriosis!).\n5. **Brenner** (transitional/'coffee-bean' nuclei, **Walthard nests!**).",
      },
    ],
  },
  {
    slug: "classification-of-ovarian-tumours",
    estimatedMinutes: 25,
    summary: "2★ Ovarian Pathology WHO classification table: Surface Epithelial, Germ Cell, Sex-Cord Stromal, and Metastatic (Krukenberg!).",
    sections: [
      {
        heading: "1. WHO 4-Group Ovarian Tumour Classification",
        contentMd:
          "1. **Surface Epithelial (~65–70%):** **Serous, Mucinous, Endometrioid, Clear Cell, Brenner** (each: Benign cystadenoma / Borderline / Malignant!).\n2. **Germ Cell (~15–20% — young females!):** **Mature cystic teratoma (dermoid cyst — #1 benign <30 yrs!)**, **Dysgerminoma** (*ovarian seminoma!*), **Yolk sac (Schiller-Duval bodies, AFP↑!)**, **Choriocarcinoma (β-hCG↑!)**.\n3. **Sex-Cord Stromal (~5–10% — hormone-secreting!):** **Granulosa cell** (**Call-Exner bodies, oestrogen↑!**), **Fibroma** (**Meigs' syndrome!**), **Sertoli-Leydig** (androgens!).\n4. **Metastatic (~5%):** **Krukenberg tumour** (bilateral **signet-ring mucin cells** from gastric/colon Ca!).",
      },
    ],
  },
  {
    slug: "bph",
    estimatedMinutes: 20,
    summary: "2★ Male Genital essay on Benign Prostatic Hyperplasia (BPH): DHT pathogenesis, TRANSITION (periurethral) zone enlargement, double-layer glands + corpora amylacea, NOT premalignant!",
    sections: [
      {
        heading: "1. Pathogenesis, Zone & Histology",
        contentMd:
          "Common in men >50 yrs! Driven by **Dihydrotestosterone (DHT)** (testosterone converted by **5α-reductase type 2!** — target of **Finasteride**!).\n- **Zone:** **TRANSITION / periurethral zone** *(vs **Prostate Adenocarcinoma = PERIPHERAL zone**!)*. **NOT premalignant!**\n- **Microscopy:** Nodular hyperplasia of **glands + fibromuscular stroma**; glands preserve **DOUBLE cell layer (inner columnar + outer basal!)** with **corpora amylacea** inside lumina!",
      },
    ],
  },
  {
    slug: "serous-mucinous-tumors-of-ovary",
    estimatedMinutes: 20,
    summary: "2★ Ovarian Pathology comparison table contrasting Serous (bilateral, psammoma bodies, CA-125) vs Mucinous (huge, unilateral, multilocular, pseudomyxoma peritonei).",
    sections: [
      {
        heading: "1. Serous vs Mucinous Ovarian Tumours Table",
        contentMd:
          "| Feature | Serous Tumours (#1!) | Mucinous Tumours |\n| :--- | :--- | :--- |\n| **Laterality** | **Often BILATERAL** (~60% malignant!) | **Usually UNILATERAL** |\n| **Gross / Fluid** | Unilocular / papillary; **clear watery fluid** | **HUGE, multilocular; thick gelatinous mucin!** |\n| **Microscopy** | **Ciliated columnar (fallopian-like)** + **psammoma bodies!** | **Tall columnar mucin-filled cells** (intestinal/endocervical!) |\n| **Signature Marker / Link** | **CA-125**; **BRCA1 / TP53** | **KRAS**; **Pseudomyxoma peritonei** (check appendix!) |",
      },
    ],
  },
  {
    slug: "classification-of-testicular-tumors",
    estimatedMinutes: 20,
    summary: "2★ Male Genital essay classifying Testicular Tumours into Germ Cell (Seminomatous vs Non-seminomatous: Yolk sac, Teratoma, Choriocarcinoma, Embryonal) vs Sex-Cord Stromal.",
    sections: [
      {
        heading: "1. Complete Testicular Tumour Classification",
        contentMd:
          "- **Germ Cell Tumours (~95% — malignant!):**\n  - **Seminoma (~50%):** *Fried-egg cells, PLAP+, AFP normal, radiosensitive!*\n  - **Non-Seminomatous GCT (NSGCT):** **Yolk sac** (*children, **Schiller-Duval bodies, AFP↑↑***), **Embryonal Ca** (*aggressive, haemorrhage!*), **Choriocarcinoma** (*syncytio + cytotrophoblasts, **β-hCG↑↑↑***), **Teratoma** (*mature/immature, 3 germ layers*).\n- **Sex-Cord Stromal (~5%):** **Leydig cell** (**Reinke crystals**, androgens!) & **Sertoli cell**.\n- **Lymphoma:** **#1 testicular mass in men >60 yrs!**",
      },
    ],
  },
  {
    slug: "risk-factors-for-carcinoma-of-breast",
    estimatedMinutes: 20,
    summary: "2★ Breast Pathology essay grouping Breast Carcinoma risk factors: hormonal/oestrogen exposure, genetics (BRCA1/2), proliferative benign lesions, and protective factors.",
    sections: [
      {
        heading: "1. Major Risk Factors vs Protective Factors",
        contentMd:
          "- **Oestrogen Exposure (Cumulative!):** **Early menarche (<12 yrs), late menopause (>55 yrs), nulliparity, late first pregnancy (>30 yrs)**, prolonged **HRT / obesity (post-menopausal aromatase!)**.\n- **Genetics / Family:** **BRCA1 (chr 17 — triple-negative!)** & **BRCA2 (chr 13 — male breast Ca!)**, Li-Fraumeni (*TP53*), **1st-degree relative**.\n- **Pathological / Lifestyle:** **Atypical ductal/lobular hyperplasia (4–5×)**, **LCIS**, prior chest radiation, alcohol.\n- **Protective:** Early pregnancy, multiparity, **prolonged breastfeeding**, exercise!",
      },
    ],
  },
  {
    slug: "phyllodes-tumors",
    estimatedMinutes: 20,
    summary: "2★ Breast Pathology essay on Phyllodes Tumour: stromal overgrowth, 'leaf-like' cleft architecture, older age (40–50 yrs), recurrence risk, and contrast with Fibroadenoma.",
    sections: [
      {
        heading: "1. Phyllodes Tumour vs Fibroadenoma",
        contentMd:
          "Uncommon **biphasic fibroepithelial tumour** (age **40–50 yrs**, larger rapid-growing lobulated mass!). **Microscopy:** Hypercellular **stromal overgrowth** pushing benign ducts into **characteristic 'LEAF-LIKE' clefts!** (*Benign / Borderline / Malignant graded by stromal atypia, mitoses, margins!*).\n- **Key Spread:** **Local recurrence** if margins narrow; malignant spreads **haematogenously to lungs** (*NOT axillary nodes!*). Excise with **wide negative margin**!",
      },
    ],
  },
  {
    slug: "classification-of-breast-lesions",
    estimatedMinutes: 20,
    summary: "2★ Breast Pathology overview classifying Benign (non-proliferative, proliferative w/ or w/o atypia), Fibroepithelial, In-situ (DCIS/LCIS), and Invasive Carcinomas.",
    sections: [
      {
        heading: "1. Structured Breast Lesion Classification",
        contentMd:
          "- **Benign Non-Proliferative (1× risk):** Simple cysts, fibrosis, apocrine metaplasia.\n- **Proliferative w/o Atypia (1.5–2×):** Usual ductal hyperplasia, sclerosing adenosis, intraductal papilloma.\n- **Proliferative w/ Atypia (4–5×):** **ADH, ALH**.\n- **Fibroepithelial:** **Fibroadenoma, Phyllodes tumour**.\n- **Malignant:** **DCIS (comedonecrosis/microcalcifications) / LCIS** → **Invasive Ductal Ca NST (~75–80% — #1!)**, **Invasive Lobular Ca (single-file E-cadherin loss!)**, Medullary, Mucinous, Paget's disease of nipple!",
      },
    ],
  },
  {
    slug: "fibroadenoma",
    estimatedMinutes: 20,
    summary: "2★ Breast Pathology essay on Fibroadenoma ('breast mouse'): #1 benign tumour (<30 yrs), mobile rubbery mass, intracanalicular vs pericanalicular patterns, negligible cancer risk.",
    sections: [
      {
        heading: "1. Gross, Microscopy & Clinical Features",
        contentMd:
          "**#1 benign breast tumour in young women (<30 yrs!)**, oestrogen-sensitive (**enlarges in pregnancy!**). Presents as painless, firm, **rubbery, freely mobile ('breast mouse'!)**, well-circumscribed nodule.\n- **Gross:** Grey-white, bulging, slit-like spaces. **Microscopy:** Benign proliferation of **loose fibrous stroma + compressed ducts** (**pericanalicular** [round open ducts] & **intracanalicular** [compressed slit-like ducts]!). **Negligible malignant potential!**",
      },
    ],
  },
  {
    slug: "papillary-thyroid-carcinoma",
    estimatedMinutes: 25,
    summary: "2★ Endocrine Pathology essay on Papillary Thyroid Carcinoma: #1 thyroid cancer (80%), radiation/BRAF/RET-PTC risk, 4 nuclear hallmarks ('Orphan Annie eyes'), psammoma bodies, and excellent prognosis.",
    sections: [
      {
        heading: "1. Diagnostic Nuclear Hallmarks & Prognosis",
        contentMd:
          "**#1 thyroid malignancy (~80%)**, female predominance (20–50 yrs), linked to **childhood neck radiation**, ***BRAF* V600E**, and ***RET/PTC***! Spreads via **lymphatics (cervical nodes!)** — **best prognosis (>95% 10-yr survival!)**.\n- **4 Classic Nuclear Features (Gold Standard Diagnosis!):**\n  1. **'Orphan Annie-eye' optically clear ground-glass nuclei!**\n  2. **Longitudinal nuclear grooves** ('coffee-bean'!)\n  3. **Intranuclear cytoplasmic pseudoinclusions!**\n  4. **Psammoma bodies** (concentric calcifications!)",
      },
    ],
  },
  {
    slug: "special-stains-in-histopathology",
    estimatedMinutes: 20,
    summary: "2★ Clinical Pathology high-yield table of 10 essential Histopathology Special Stains (Congo red, PAS, Perls', Masson's trichrome, Reticulin, ZN, Oil Red O, GMS, Mucicarmine, Masson-Fontana).",
    sections: [
      {
        heading: "1. Master 10 Special Stains Table",
        contentMd:
          "| Special Stain | Target Substance | Final Colour / Clue |\n| :--- | :--- | :--- |\n| **Congo Red** | **Amyloid** | **Apple-green birefringence** (polarised!) |\n| **Perls' Prussian Blue** | **Haemosiderin (Fe³⁺)** | **Prussian blue** |\n| **PAS** | **Glycogen, fungi, BM, neutral mucin** | **Magenta-pink** |\n| **Masson's Trichrome** | **Collagen / fibrosis** | **Blue / Green** (muscle = red!) |\n| **Oil Red O / Sudan Black B** | **Lipids** *(frozen section ONLY!)* | **Red-orange / Black** |\n| **GMS (Grocott's Silver)** | **Fungal hyphae / PJP** | **Black** |\n| **Ziehl-Neelsen (ZN)** | **Acid-fast bacilli (*M. tb*)** | **Bright red/pink** |\n| **Reticulin (Gordon-Sweets)** | **Type III collagen / reticulin** | **Black** |\n| **Masson-Fontana** | **Melanin** | **Black** |\n| **Mayer's Mucicarmine** | **Acid mucin / *Cryptococcus* capsule** | **Bright red** |",
      },
    ],
  },
];
