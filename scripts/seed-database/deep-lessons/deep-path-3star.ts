import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_PATHOLOGY_3STAR: DeepTopicUpgrade[] = [
  {
    slug: "pathological-calcification",
    estimatedMinutes: 25,
    summary: "3★ General Pathology essay comparing Dystrophic vs Metastatic Calcification (calcium levels, sites, mechanism, psammoma bodies, and von Kossa stain).",
    sections: [
      {
        heading: "1. Dystrophic vs Metastatic Calcification (Guaranteed Table)",
        contentMd:
          "| Feature | Dystrophic Calcification | Metastatic Calcification |\n| :--- | :--- | :--- |\n| **Tissue Status** | **Dead / degenerating / necrotic tissue** | **Previously normal living tissue** |\n| **Serum Calcium** | **NORMAL** | **ELEVATED (hypercalcaemia!)** |\n| **Common Sites** | **Atherosclerotic plaques**, caseous TB necrosis, **heart valves (calcific AS)**, **fat necrosis**, **psammoma bodies** | **Stomach (acid-secreting), lungs, kidney (basement membrane), arteries, cornea** *(alkaline microenvironment!)* |\n| **Underlying Cause** | Local phospholipid/phosphate nucleation | Hyperparathyroidism, Vit D toxicity, malignancy, sarcoidosis, CKD |\n\n- **Special Stains:** **Von Kossa (black)** & **Alizarin Red S (red)**! **Psammoma Bodies** (concentric laminated calcifications — **PSaMM:** Papillary thyroid Ca, Serous ovarian Ca, Meningioma, Mesothelioma!).",
      },
    ],
  },
  {
    slug: "hypersensitivity-reactions-i-ii-iii-iv",
    estimatedMinutes: 30,
    summary: "3★ Pathology essay covering Type I, II, III, and IV Hypersensitivity reactions (ACID mnemonic), mediators, tissue pathology, and classic examples.",
    sections: [
      {
        heading: "1. Gell & Coombs Master Table (ACID)",
        contentMd:
          "| Type | Mechanism | Mediator | Tissue Injury / Classic Examples |\n| :--- | :--- | :--- | :--- |\n| **Type I (Anaphylactic)** | Immediate, allergen cross-links IgE on mast cells | **IgE, histamine, LTs, IL-5** | Vasodilation, oedema, bronchospasm — anaphylaxis, asthma, urticaria |\n| **Type II (Cytotoxic)** | Ab binds fixed cell/matrix antigen | **IgG/IgM + Complement / ADCC** | Lysis/opsonisation/receptor dysfunction — HTR, HDN, Goodpasture, MG, Graves' |\n| **Type III (Immune Complex)** | Soluble Ag–Ab deposits in vessel walls | **IgG/IgM + C3a/C5a + Neutrophils** | **Fibrinoid necrosis** — Arthus, Serum sickness, SLE, PSGN |\n| **Type IV (Delayed, 48–72 hr)** | **T-cell mediated (NO Ab!)** | **CD4+ Th1 (IFN-γ) / CD8+ CTL** | Granulomas / apoptosis — Mantoux, contact dermatitis, Type 1 lepra |",
      },
    ],
  },
  {
    slug: "staining-characters-of-amyloid",
    estimatedMinutes: 20,
    summary: "3★ General Pathology essay on Amyloidosis special stains: Congo Red (apple-green birefringence under polarised light), H&E, Thioflavin T, Methyl Violet, and major AL/AA fibril types.",
    sections: [
      {
        heading: "1. Special Stains & Fibril Types",
        contentMd:
          "- **Congo Red (GOLD STANDARD!):** **Salmon-pink** in ordinary light → **APPLE-GREEN BIREFRINGENCE under polarised light!** (Due to **cross-β-pleated sheet** ultrastructure!)\n- **Routine H&E:** Amorphous, extracellular, **eosinophilic (pink), glassy hyaline** material.\n- **Metachromatic (Methyl/Crystal Violet):** **Rose-pink** amyloid vs blue background.\n- **Fluorescence:** **Thioflavin T/S** (yellow-green UV fluorescence).\n- **Gross:** **Lugol's Iodine + H₂SO₄** (mahogany brown → blue-violet!).\n- **Key Fibrils:** **AL** (light chain — multiple myeloma!), **AA** (SAA — chronic inflammation/TB/RA!), **Aβ** (Alzheimer's), **A-cal** (medullary thyroid Ca), **ATTR** (senile cardiac).",
      },
    ],
  },
  {
    slug: "benign-v-s-malignant-tumor",
    estimatedMinutes: 25,
    summary: "3★ Neoplasia comparison table: Benign vs Malignant Tumours across differentiation, anaplasia, growth rate, capsule, invasion, and metastasis.",
    sections: [
      {
        heading: "1. Complete Benign vs Malignant Tumour Table",
        contentMd:
          "| Feature | Benign Tumour | Malignant Tumour |\n| :--- | :--- | :--- |\n| **Differentiation / Anaplasia** | **Well-differentiated** (resembles parent tissue) | Poorly differentiated to **anaplastic** (pleomorphism, hyperchromasia, ↑ N:C ratio!) |\n| **Rate of Growth** | **Slow, progressive** | Rapid, erratic (outgrows blood supply → necrosis!) |\n| **Mitotic Figures** | Rare, **normal** | **Abundant & ATYPICAL** (tripolar/bizarre!) |\n| **Borders / Capsule** | **Well-circumscribed, encapsulated** | **Poorly circumscribed, unencapsulated, infiltrative** |\n| **Local Invasion** | **Absent** (pushes tissue!) | **Present** (destroys basement membrane!) |\n| **Metastasis** | **NEVER (0%!)** | **MOST RELIABLE hallmark of malignancy!** |",
      },
    ],
  },
  {
    slug: "types-of-necrosis",
    estimatedMinutes: 25,
    summary: "3★ Cell Injury essay covering all 6 morphological patterns of necrosis: Coagulative, Liquefactive, Caseous, Fat, Fibrinoid, and Gangrenous necrosis with signature examples.",
    sections: [
      {
        heading: "1. Six Types of Necrosis (Exam Classic Table)",
        contentMd:
          "| Type | Key Pathophysiology | Gross / Microscopic Hallmark | Classic Example |\n| :--- | :--- | :--- | :--- |\n| **Coagulative** | **Protein denaturation > enzyme digestion** | **'Tombstone' ghost cell outlines** preserved! | **MI, kidney/spleen infarct** (all solid organs *except brain!*) |\n| **Liquefactive (Colliquative)** | **Enzymatic digestion > denaturation** | Soft fluid/pus cavity | **Brain infarct**, **bacterial abscesses** |\n| **Caseous** | **Granulomatous TB immune reaction** | **Soft 'cheese-like' friable gross**; pink amorphous debris w/ Langhans giant cells | **Tuberculosis**, systemic fungi |\n| **Fat Necrosis** | **Lipase digestion** + Ca²⁺ **saponification** | **Chalky white deposits** on omentum/pancreas! | **Acute pancreatitis** (enzymatic), breast trauma (traumatic) |\n| **Fibrinoid** | **Immune-complex deposition** in vessels | Bright **pink smudge** in vessel wall! | **PAN, SLE, malignant HTN, Arthus** |\n| **Gangrenous** | Coagulative (dry) ± bacterial liquefaction (wet) | Black shrivelled (dry) vs swollen foul (wet) | Limb ischaemia, diabetic foot, bowel strangulation |",
      },
    ],
  },
  {
    slug: "factors-affecting-wound-healing",
    estimatedMinutes: 20,
    summary: "3★ Repair essay detailing Local vs Systemic factors impairing wound healing (infection #1!, ischaemia, diabetes, steroids, vitamin C, zinc, radiation) and keloid vs hypertrophic scar.",
    sections: [
      {
        heading: "1. Local vs Systemic Factors Impairing Healing",
        contentMd:
          "- **Local Factors:** **Infection (#1 MOST important cause!)**, **poor blood supply/ischaemia** (atherosclerosis, diabetes, venous stasis), **mechanical stress/motion**, foreign bodies/necrotic tissue, **ionising radiation**, wound size/type.\n- **Systemic Factors:** **Diabetes mellitus** (microangiopathy + impaired PMNs!), **Glucocorticoids** (suppress inflammation & collagen!), **Vitamin C deficiency** (blocks **proline/lysine hydroxylation!**), **Zinc deficiency** (matrix metalloproteinase cofactor!), **Protein malnutrition**, age, smoking, jaundice/uraemia.\n- **Keloid vs Hypertrophic Scar:** **Keloid** extends **BEYOND original wound borders** (excess thick **disorganised Type III/I collagen**, recurs after excision!); **Hypertrophic scar** stays **within borders** and regresses!",
      },
    ],
  },
  {
    slug: "morphological-etiological-classification-of-anemia",
    estimatedMinutes: 25,
    summary: "3★ Haematology essay classifying Anaemia by BOTH MCV/MCHC Morphology (Microcytic, Normocytic, Macrocytic) and Aetiology (Blood Loss, Decreased Production, Increased Destruction).",
    sections: [
      {
        heading: "1. Morphological (MCV-Based) & Aetiological Classification",
        contentMd:
          "| MCV Class | Key Causes | Reticulocyte Hint |\n| :--- | :--- | :--- |\n| **Microcytic Hypochromic (<80 fL)** | **TAILS:** **T**halassaemia, **A**CD, **I**ron deficiency, **L**ead poisoning, **S**ideroblastic | Low (high in thalassaemia mild) |\n| **Normocytic Normochromic (80–100 fL)** | **Acute haemorrhage, CKD (↓ EPO), Aplastic anaemia, ACD (early), Haemolysis** | High = haemolysis/bleed; Low = marrow failure |\n| **Macrocytic (>100 fL)** | **Megaloblastic (B₁₂, Folate)** vs **Non-megaloblastic (Alcohol, Liver, Hypothyroid, MDS, Reticulocytosis)** | Low = megaloblastic |\n\n**Aetiological Groups:** (1) **Blood Loss** (acute/chronic), (2) **Impaired Production** (nutritional, marrow failure, infiltrative, CKD), (3) **Increased Destruction (Haemolysis)** — intracorpuscular (membrane/enzyme/Hb) vs extracorpuscular (immune/MAHA/malaria!).",
      },
    ],
  },
  {
    slug: "thrombosis-pathogenesis-consequences-effects",
    estimatedMinutes: 25,
    summary: "3★ Haemodynamics essay on Thrombosis: Virchow's Triad (endothelial injury, stasis/turbulence, hypercoagulability), Lines of Zahn, fates of a thrombus, and arterial vs venous consequences.",
    sections: [
      {
        heading: "1. Virchow's Triad & Morphology ('Lines of Zahn')",
        contentMd:
          "1. **Endothelial Injury** (*MOST important single factor*, esp. heart/arteries — atherosclerosis, vasculitis, smoking!).\n2. **Abnormal Blood Flow** (**Stasis** → venous DVT; **Turbulence** → arterial/aneurysm thrombi!).\n3. **Hypercoagulability** (*Inherited:* **Factor V Leiden [most common!]**, Prothrombin G20210A, Protein C/S/AT-III deficiency; *Acquired:* prolonged bedrest, malignancy, OCPs, **APS**, nephrotic syndrome, pregnancy!).\n- **Lines of Zahn (Distinguishes Ante-mortem Thrombus from Post-mortem Clot!):** Alternating **pale platelet/fibrin layers** and **dark RBC layers** (only form in flowing blood!).\n- **4 Fates of a Thrombus:** **Propagation → Embolisation → Dissolution (fibrinolysis!) → Organisation & Recanalisation**!",
      },
    ],
  },
  {
    slug: "multiple-myeloma",
    estimatedMinutes: 30,
    summary: "3★ Haematology essay on Multiple Myeloma: CRAB features, clonal plasma cell marrow (>10%), M-spike electrophoresis, Bence Jones urine protein, rouleaux formation, and lytic 'punched-out' skull lesions.",
    sections: [
      {
        heading: "1. Diagnostic Features ('CRAB' + Lab Hallmarks)",
        contentMd:
          "Malignant clonal proliferation of **plasma cells** secreting monoclonal **IgG (~55%) > IgA (~25%)** (**M-protein**) and **κ/λ light chains**.\n- **'CRAB' Manifestations:** **C**alcium ↑ (osteoclast activation via **RANKL/IL-6**!), **R**enal failure (**'myeloma kidney'** — light-chain casts + amyloid!), **A**naemia (marrow crowding), **B**one lesions (**punched-out 'raindrop' lytic skull lesions**, pathological fractures!).\n- **Key Labs:** **ESR >100 mm/hr**, **marked ROULEAUX formation** on PBS, **Serum Protein Electrophoresis = sharp monoclonal 'M-spike' (γ-region)**, **Bence Jones protein** in urine (precipitates 40–60 °C, **redissolves at 100 °C!**), **Bone marrow: ≥10% clonal plasma cells** (**Russell bodies [cytoplasm], Dutcher bodies [nucleus], 'clock-face' chromatin!**).",
      },
    ],
  },
  {
    slug: "cirrhosis",
    estimatedMinutes: 25,
    summary: "3★ Liver Pathology essay on Cirrhosis: defining triad (bridging fibrosis + regenerative nodules + architectural loss), hepatic stellate cell activation, causes, and portal HTN/HCC complications.",
    sections: [
      {
        heading: "1. Pathogenesis, Types & Major Complications",
        contentMd:
          "**Defining Triad:** (1) **Bridging fibrous septa**, (2) **Parenchymal regenerative nodules** (micronodular <3 mm [alcohol] vs macronodular >3 mm [viral]), (3) **Disruption of entire liver architecture**.\n- **Key Cell:** **Hepatic Stellate (Ito) Cell** (Space of Disse) — activated by **TGF-β / PDGF** → transforms into **myofibroblast** depositing **Type I & III collagen!** (Capillarisation of sinusoids!).\n- **Causes:** **Alcohol**, **Chronic HBV/HCV**, **NAFLD/MASH**, haemochromatosis, Wilson disease, α₁-AT deficiency, PBC/PSC.\n- **Complications:** **Portal hypertension** (oesophageal varices, ascites, splenomegaly, caput medusae), **hepatic encephalopathy** (↑ NH₃), **spontaneous bacterial peritonitis**, **hepatorenal syndrome**, **coagulopathy / hypoalbuminaemia**, and **Hepatocellular Carcinoma (HCC)!**",
      },
    ],
  },
  {
    slug: "emphysema",
    estimatedMinutes: 25,
    summary: "3★ Respiratory Pathology essay on Emphysema: protease-antiprotease imbalance (α₁-AT!), Centriacinar (smoking) vs Panacinar (α₁-AT deficiency) types, barrel chest, and 'pink puffer' physiology.",
    sections: [
      {
        heading: "1. Types, Pathogenesis & Morphology",
        contentMd:
          "Permanent abnormal **enlargement of airspaces distal to the terminal bronchiole** with **destruction of alveolar walls and NO obvious fibrosis**.\n- **Pathogenesis:** **Protease–antiprotease imbalance** — smoking recruits neutrophils/macrophages releasing **elastase** while oxidants **inactivate α₁-antitrypsin (α₁-AT)** → destroys elastic recoil!\n- **Centriacinar (Centrilobular — >95%):** **Smoking**, **UPPER lobes**, respiratory bronchioles spared alveoli.\n- **Panacinar (Panlobular):** **α₁-AT deficiency (PiZZ)**, **LOWER lobes**, entire acinus destroyed + cirrhosis!\n- **Paraseptal (Distal):** Subpleural blebs → **spontaneous pneumothorax** in young tall males!\n- **Clinical:** **'Pink puffer'** — pursed-lip breathing, **barrel chest**, minimal cough, hyperinflation on CXR.",
      },
    ],
  },
  {
    slug: "bronchiectasis",
    estimatedMinutes: 20,
    summary: "3★ Respiratory Pathology essay on Bronchiectasis: necrotising infection + obstruction vicious cycle, cystic fibrosis/Kartagener causes, 3-layer foul sputum, and dilated airways.",
    sections: [
      {
        heading: "1. Pathogenesis, Causes & Classic Features",
        contentMd:
          "**Permanent abnormal dilation** of bronchi/bronchioles caused by destruction of elastic/muscle wall via **obstruction + chronic necrotising infection vicious cycle**.\n- **Causes:** **Post-TB / severe childhood pneumonia** (commonest in India!), **Cystic fibrosis** (*CFTR* — *Pseudomonas*!), **Kartagener syndrome** (primary ciliary dyskinesia + situs inversus + sinusitis!), ABPA (*Aspergillus*), tumour/foreign body.\n- **Gross/HRCT:** **Dilated thick-walled airways extending to pleura** (**'tram-track' / 'signet-ring' sign** on HRCT!).\n- **Classic Presentation:** Copious **foul-smelling purulent sputum separating into 3 layers** (frothy / mucopurulent / thick necrotic), clubbing, haemoptysis, secondary **AA amyloidosis** & brain abscess!",
      },
    ],
  },
  {
    slug: "asthma",
    estimatedMinutes: 25,
    summary: "3★ Respiratory Pathology essay on Bronchial Asthma: Type I IgE/Th2 pathogenesis, early vs late-phase airway remodelling, and 3 classic sputum microscopy hallmarks.",
    sections: [
      {
        heading: "1. Pathogenesis & Classic Microscopy",
        contentMd:
          "**Chronic reversible airway inflammation** with bronchial hyper-responsiveness. **Atopic (extrinsic)** asthma is **Type I IgE-mediated (Th2: IL-4 [IgE], IL-5 [eosinophils!], IL-13 [mucus!])**.\n- **Hallmark Airway Remodelling:** **Thickened basement membrane**, smooth muscle hypertrophy/hyperplasia, submucosal gland hyperplasia, dense **eosinophilic infiltrate**.\n- **3 Classic Sputum Findings:** (1) **Curschmann's spirals** (whorled shed epithelium/mucus plugs), (2) **Charcot-Leyden crystals** (bipyramidal **eosinophil galectin-10** crystals!), (3) **Creola bodies** (clusters of ciliated columnar epithelial cells!).",
      },
    ],
  },
  {
    slug: "rheumatic-heart-disease",
    estimatedMinutes: 25,
    summary: "3★ CVS Pathology essay on Rheumatic Heart Disease: Aschoff bodies, Anitschkow caterpillar cells, McCallum's patch, bread-and-butter pericarditis, and mitral valve 'fish-mouth' stenosis.",
    sections: [
      {
        heading: "1. Pathognomonic Acute & Chronic Morphology",
        contentMd:
          "- **Acute Pancarditis (All 3 layers!):**\n  - **Aschoff Bodies (PATHOGNOMONIC!):** Foci of fibrinoid necrosis surrounded by lymphocytes, plasma cells, and **Aschoff giant cells** + **Anitschkow ('caterpillar') macrophages** (central wavy chromatin bar!).\n  - **Pericardium:** **'Bread-and-butter' fibrinous pericarditis**.\n  - **Endocardium:** Tiny **verrucous sterile vegetations** along **lines of valve closure**; **MacCallum's plaque** (left atrium above posterior mitral leaflet!).\n- **Chronic RHD:** **Mitral valve most common (~70%)** > Aortic! Commissural fusion + chordal shortening/thickening → **'Fish-mouth' / 'button-hole' mitral stenosis!** (Left atrial enlargement → AF, mural thrombus, stroke!)",
      },
    ],
  },
  {
    slug: "atherosclerosis",
    estimatedMinutes: 30,
    summary: "3★ CVS Pathology essay on Atherosclerosis: Response-to-Injury pathogenesis, fatty streak → atheroma → vulnerable plaque, modifiable risk factors, and major complications.",
    sections: [
      {
        heading: "1. Response-to-Injury Pathogenesis & Plaque Anatomy",
        contentMd:
          "**Major Risk Factors:** **Hyperlipidaemia (↑ LDL, ↓ HDL)**, **Hypertension**, **Smoking**, **Diabetes**, age/male/genetics.\n**Sequence:** Endothelial dysfunction → **LDL enters intima & oxidises** → **macrophages engulf ox-LDL → FOAM CELLS ('fatty streak'!)** → **smooth muscle cells migrate & secrete collagen** (fibrous cap!) → necrotic lipid core + **cholesterol clefts** + dystrophic calcification.\n- **Most Affected Vessels:** **Abdominal aorta > Coronary arteries > Popliteal > Internal carotid > Circle of Willis**.\n- **Vulnerable Plaque:** **Thin fibrous cap + large lipid core + dense macrophages** → ruptures → **acute thrombosis (MI / stroke)**, aneurysm (weakened media!), critical stenosis, atheroembolism.",
      },
    ],
  },
  {
    slug: "post-streptococcal-glomerulonephritis",
    estimatedMinutes: 25,
    summary: "3★ Renal Pathology essay on PSGN: post-pharyngitis/impetigo Type III immune-complex mechanism, LM/IF/EM triad ('lumpy-bumpy' + subepithelial humps), low C3, and excellent prognosis in children.",
    sections: [
      {
        heading: "1. Triad of Pathology & Diagnosis",
        contentMd:
          "Follows **Group A β-haemolytic *Streptococcus*** pharyngitis (1–2 wks) or impetigo (2–4 wks) — **children**, nephritic syndrome (**cola-coloured urine, RBC casts, periorbital oedema, HTN, LOW serum C3!** + ↑ ASO/Anti-DNase B).\n- **Light Microscopy:** **Diffusely hypercellular, enlarged, bloodless glomeruli** (neutrophil + endothelial + mesangial proliferation!).\n- **Immunofluorescence:** Coarse **granular ('starry-sky / lumpy-bumpy') IgG & C3** deposits.\n- **Electron Microscopy (PATHOGNOMONIC!):** **Subepithelial electron-dense 'HUMPS'!** *(>95% of children recover completely!)*",
      },
    ],
  },
  {
    slug: "exfoliative-cytology",
    estimatedMinutes: 20,
    summary: "3★ Clinical Pathology essay on Exfoliative Cytology: principle, types (spontaneous vs abrasive), applications (cervical Pap, sputum, pleural/ascitic fluid, urine), and wet fixation.",
    sections: [
      {
        heading: "1. Principle, Types & Clinical Applications",
        contentMd:
          "Study of **cells shed from epithelial surfaces** (spontaneous: sputum, urine, effusions) or gently scraped/brushed (**abrasive:** **Pap smear**, bronchial/oesophageal brushing, oral scrape).\n- **Fixation:** **Immediate wet fixation in 95% ethanol** (nuclear detail for **Papanicolaou stain**!) vs air-drying (Giemsa/MGG for cytoplasm/haematology).\n- **Malignancy Criteria:** ↑ N:C ratio, **hyperchromasia**, coarse irregular chromatin, **prominent nucleoli**, irregular nuclear membrane, abnormal mitoses.",
      },
    ],
  },
  {
    slug: "renal-function-test",
    estimatedMinutes: 25,
    summary: "3★ Clinical Pathology essay on Renal Function Tests (RFTs): GFR markers (Creatinine, eGFR, Cystatin C, Urea), BUN:Cr ratio (>20 prerenal vs <15 intrinsic!), and tubular/urine tests.",
    sections: [
      {
        heading: "1. Core RFT Panel & BUN:Creatinine Ratio",
        contentMd:
          "- **GFR / Glomerular Markers:** **Serum Creatinine** (0.6–1.2 mg/dL — *more specific than urea!* rises only after ~50% GFR lost!), **eGFR (CKD-EPI)**, **Cystatin C** (muscle-mass independent!), **Blood Urea/BUN** (affected by protein diet, GI bleed, dehydration!).\n- **BUN:Creatinine Ratio:** **>20:1** → **Prerenal azotaemia** (dehydration/CHF); **<15:1** → **Intrinsic renal (ATN)** / liver failure!\n- **Proteinuria Screening:** **Microalbuminuria (30–300 mg/day — earliest diabetic nephropathy marker!)**, **24-hr protein / Urine PCR**, electrolytes (Na⁺, K⁺, Ca²⁺, PO₄³⁻), urine osmolality/specific gravity (tubular concentrating power!).",
      },
    ],
  },
  {
    slug: "pap-smear-cytology",
    estimatedMinutes: 25,
    summary: "3★ Clinical Pathology essay on Cervical Pap Smear: HPV screening rationale, transformation zone sampling, wet fixation, Papanicolaou stain components, and Bethesda System (LSIL/HSIL).",
    sections: [
      {
        heading: "1. Technique, Stain & Bethesda Classification",
        contentMd:
          "Screens **cervical cancer (high-risk HPV 16/18!)** by sampling the **squamocolumnar junction (transformation zone)** using **Ayre spatula + endocervical brush** (or Liquid-Based Cytology — **LBC**!). Fix **immediately in 95% ethanol**!\n- **Papanicolaou Stain Components:** **Haematoxylin** (nuclei — dark blue), **Orange G (OG-6)** (keratinised cells — bright orange!), **EA-50 / EA-65** (superficial = pink, intermediate/parabasal = blue-green!).\n- **Bethesda System:** **NILM** (normal) → **ASC-US** → **LSIL** (CIN-1, **koilocytes** — perinuclear halo + wrinkled 'raisin' nucleus!) → **HSIL** (CIN-2/3, high-grade!) → **Squamous Cell Carcinoma**!",
      },
    ],
  },
  {
    slug: "fnac",
    estimatedMinutes: 20,
    summary: "3★ Clinical Pathology essay on Fine Needle Aspiration Cytology (FNAC): procedure, advantages vs biopsy, indications (thyroid, breast, lymph node), limitations, and complications.",
    sections: [
      {
        heading: "1. Procedure, Advantages & Limitations",
        contentMd:
          "Rapid, minimally invasive sampling using a **22–23G needle** + **10 mL syringe** under negative pressure (or non-aspiration capillary technique for vascular organs like **thyroid**!). Slides prepared as both **air-dried (MGG/Diff-Quik)** and **95% ethanol wet-fixed (Pap / H&E)**!\n- **Advantages:** Fast, OPD procedure, **no anaesthesia**, minimal scar/bleed, multiple passes possible, great for **breast lump, thyroid nodule, lymph node, salivary gland**.\n- **Key Limitation:** **Lacks tissue architecture** — **CANNOT distinguish *in situ* vs invasive breast Ca** or **follicular thyroid adenoma vs carcinoma** (capsular/vascular invasion requires **histopathology biopsy!**).",
      },
    ],
  },
  {
    slug: "cardiac-serum-markers",
    estimatedMinutes: 25,
    summary: "3★ Clinical Pathology essay on Cardiac Serum Biomarkers for Acute MI: Troponin I/T, CK-MB, Myoglobin, LDH — onset, peak, normalisation table, and re-infarction marker.",
    sections: [
      {
        heading: "1. Complete Cardiac Biomarker Kinetics Table",
        contentMd:
          "| Biomarker | Rises | Peaks | Normalises | Key Exam Role |\n| :--- | :---: | :---: | :---: | :--- |\n| **Myoglobin** | **1–2 hrs** *(earliest!)* | 6–9 hrs | 24 hrs | High sensitivity, **poor specificity** (skeletal muscle!) |\n| **Troponin I & T (hs-cTn)** | **2–4 hrs** | **24 hrs** | **7–14 days** | **GOLD STANDARD — most sensitive & specific!** |\n| **CK-MB** | **4–6 hrs** | 12–24 hrs | **48–72 hrs** | **BEST marker to detect RE-INFARCTION!** |\n| **LDH (LDH₁ > LDH₂ flip)** | 12–24 hrs | 48–72 hrs | **7–14 days** | Historic / late presentation MI |",
      },
    ],
  },
];
