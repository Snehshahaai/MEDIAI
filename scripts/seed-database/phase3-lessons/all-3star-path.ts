import type { Phase3LessonSeed } from "./types";

function makePathLesson(
  topicSlug: string,
  summary: string,
  estimatedMinutes: number,
  sections: { key: string; heading: string; md: string }[],
  mcq: {
    stem: string;
    explanation: string;
    options: [string, string, string, string];
    correctIdx: 0 | 1 | 2 | 3;
  },
  mcq2: {
    stem: string;
    explanation: string;
    options: [string, string, string, string];
    correctIdx: 0 | 1 | 2 | 3;
  },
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
    sections: sections.map((s) => ({
      sectionKey: s.key,
      heading: s.heading,
      contentMd: s.md,
    })),
    mcqs: [
      {
        stem: mcq.stem,
        difficulty: "FOUNDATION",
        explanation: mcq.explanation,
        options: mcq.options.map((text, idx) => ({
          label: labels[idx],
          text,
          isCorrect: idx === mcq.correctIdx,
          explanation: idx === mcq.correctIdx ? mcq.explanation : "Incorrect choice — review the concept section above.",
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
          explanation: idx === mcq2.correctIdx ? mcq2.explanation : "Incorrect choice — review the high-yield exam points.",
        })),
      },
    ],
    saq: { stem: saqStem, modelAnswerOutline: saqOutline, marks: 5 },
    flashcards: flashcards.map(([front, back]) => ({ front, back })),
  };
}

export const ALL_3STAR_PATH: Phase3LessonSeed[] = [
  makePathLesson(
    "asthma",
    "Chronic inflammatory airway disease with reversible bronchospasm, Th2/IgE response, eosinophils, Curschmann spirals, and Charcot-Leyden crystals.",
    25,
    [
      { key: "def", heading: "1. Definition & Types", md: "**Bronchial asthma** is a chronic inflammatory disorder of airways causing episodic, **reversible** bronchoconstriction, airway hyperresponsiveness, and mucus plugging.\n- **Atopic (Extrinsic):** Most common; Type I hypersensitivity (IgE, Th2 cytokines IL-4, IL-5, IL-13).\n- **Non-atopic (Intrinsic):** Triggered by viral infections, cold air, pollutants, or aspirin (aspirin-exacerbated respiratory disease)." },
      { key: "morph", heading: "2. Morphology & Sputum Findings", md: "- **Gross:** Overdistended lungs, patchy atelectasis, thick tenacious mucus plugs.\n- **Microscopy (Airway Remodelling):** Sub-basement membrane fibrosis, bronchial smooth muscle hypertrophy/hyperplasia, goblet cell hyperplasia, mucosal eosinophil infiltrate.\n- **Classic Sputum Findings:** **Curschmann spirals** (whorled mucus plugs), **Charcot-Leyden crystals** (crystallised eosinophil galectin-10 / lysophospholipase), and **Creola bodies** (desquamated epithelial clusters)." },
    ],
    { stem: "Which cytokine is primarily responsible for eosinophil recruitment and survival in atopic asthma?", explanation: "IL-5 drives eosinophil differentiation, recruitment, and activation; IL-4 drives IgE class switching; IL-13 stimulates mucus hypersecretion.", options: ["IL-1", "IL-5", "IL-12", "IFN-γ"], correctIdx: 1 },
    { stem: "Charcot-Leyden crystals in asthmatic sputum are derived from:", explanation: "Charcot-Leyden crystals are needle-shaped eosinophil breakdown products (galectin-10).", options: ["Neutrophil elastase", "Eosinophil membrane protein (galectin-10)", "Alveolar macrophages", "Fibrin degradation products"], correctIdx: 1 },
    "Describe the pathogenesis and microscopic features (including sputum) of bronchial asthma.",
    "1. Definition & triggers (atopic vs non-atopic)\n2. Th2 pathway (IL-4→IgE, IL-5→eosinophils, IL-13→mucus)\n3. Early vs late-phase reaction\n4. Remodelling & Curschmann spirals, Charcot-Leyden crystals, Creola bodies.",
    [["Curschmann spirals", "Whorled mucous plugs cast from small bronchioles in bronchial asthma."], ["Th2 asthma triad", "IL-4 (IgE switch), IL-5 (eosinophils), IL-13 (mucus & hyperresponsiveness)."]]
  ),
  makePathLesson(
    "atherosclerosis",
    "Progressive intimal thickening of large/medium elastic arteries characterised by endothelial injury, LDL oxidation, foam cells, and fibrofatty plaques.",
    30,
    [
      { key: "path", heading: "1. Response-to-Injury Pathogenesis", md: "1. **Chronic endothelial injury** (hypertension, hyperlipidaemia, smoking, diabetes, turbulent flow).\n2. **LDL accumulation & oxidation** in the subendothelial intima.\n3. **Monocyte recruitment** → differentiate into macrophages → ingest oxidised LDL via scavenger receptors → **foam cells** (**fatty streaks**).\n4. **Smooth muscle migration & proliferation** (PDGF, TGF-β) → synthesise collagen & ECM forming the **fibrous cap** over a necrotic lipid core." },
      { key: "morph", heading: "2. Plaque Morphology & Complications", md: "- **Most affected vessels:** Lower abdominal aorta > coronary arteries > popliteal > internal carotid > Circle of Willis.\n- **Major complications:** Plaque rupture → acute thrombus (MI/stroke), intraplaque haemorrhage, atheroembolism, **aneurysm** (abdominal aorta), and critical luminal stenosis." },
    ],
    { stem: "Which cell gives rise to the collagenous fibrous cap of an atheromatous plaque?", explanation: "Smooth muscle cells migrate from the media to the intima, proliferate, and secrete collagen forming the fibrous cap.", options: ["Neutrophils", "Vascular smooth muscle cells", "B-lymphocytes", "Endothelial cells"], correctIdx: 1 },
    { stem: "Which artery is MOST commonly affected by severe atherosclerosis?", explanation: "The lower abdominal aorta (especially below renal arteries) is the classic #1 site due to turbulent flow.", options: ["Radial artery", "Lower abdominal aorta", "Pulmonary artery", "Internal mammary artery"], correctIdx: 1 },
    "Outline the response-to-injury hypothesis and complications of atherosclerosis.",
    "1. Risk factors (modifiable vs non-modifiable)\n2. Endothelial injury → oxLDL → foam cells → fatty streak\n3. SMC migration & fibrous cap formation\n4. Vulnerable vs stable plaque & complications (rupture/thrombosis, aneurysm, embolism, stenosis).",
    [["Fatty streak", "Earliest grossly visible lesion of atherosclerosis composed of lipid-laden foam cells."], ["Vulnerable plaque traits", "Thin fibrous cap, large lipid core, abundant macrophages, high MMP activity."]]
  ),
  makePathLesson(
    "benign-v-s-malignant-tumor",
    "Core histopathological differences between benign and malignant neoplasms across differentiation, growth rate, invasion, and metastasis.",
    20,
    [
      { key: "table", heading: "1. Comparison Table (Exam Essential)", md: "| Feature | Benign Tumour | Malignant Tumour |\n| --- | --- | --- |\n| Differentiation / Anaplasia | Well-differentiated; resembles tissue of origin | Variable to poor (anaplasia, pleomorphism, hyperchromasia) |\n| Rate of growth | Slow, progressive | Rapid, erratic; frequent atypical mitoses |\n| Local invasion | Cohesive, expansile, usually **encapsulated** | Infiltrative, destructive, **non-encapsulated** |\n| **Metastasis** | **Absent (Never)** | **Present (Definitive hallmark)** |\n| Necrosis / Haemorrhage | Rare | Common |" },
      { key: "anaplasia", heading: "2. Features of Anaplasia", md: "Pleomorphism (variation in size/shape), high N:C ratio (approaching 1:1), hyperchromatic nuclei, prominent nucleoli, loss of polarity, and **bizarre/atypical mitotic figures** (e.g., tripolar)." },
    ],
    { stem: "Which is the SINGLE most reliable criterion to differentiate malignant from benign neoplasms?", explanation: "Metastasis unequivocally defines malignancy (benign tumours never metastasise).", options: ["High mitotic rate", "Cellular pleomorphism", "Metastasis", "Large tumour size"], correctIdx: 2 },
    { stem: "Which feature describes marked variation in cell and nuclear size and shape?", explanation: "Pleomorphism is characteristic of anaplasia in malignant tumours.", options: ["Metaplasia", "Pleomorphism", "Hypertrophy", "Dysplasia"], correctIdx: 1 },
    "Tabulate differences between benign and malignant tumours and list features of anaplasia.",
    "1. Definitions of neoplasia & anaplasia\n2. Structured comparison table (differentiation, capsule, invasion, growth, mitoses, metastasis)\n3. Exceptions (e.g., BCC rarely metastasises; glioma locally invasive).",
    [["Single best hallmark of malignancy", "Metastasis (followed by local invasion)."], ["Anaplasia nuclear change", "High N:C ratio (~1:1), hyperchromasia, prominent nucleoli, atypical mitoses."]]
  ),
  makePathLesson(
    "bronchiectasis",
    "Permanent abnormal dilatation of bronchi and bronchioles caused by chronic necrotising infections and impaired mucociliary clearance.",
    20,
    [
      { key: "def", heading: "1. Pathogenesis & Predisposing Causes", md: "**Vicious cycle:** Airway obstruction / impaired clearance → mucus stasis → chronic infection (*Pseudomonas*, *H. influenzae*) → inflammatory destruction of bronchial wall muscle & elastic tissue → **permanent dilatation**.\n- **Associations:** Cystic fibrosis, Kartagener syndrome (primary ciliary dyskinesia + situs inversus + sinusitis), post-TB/measles, bronchial obstruction." },
      { key: "morph", heading: "2. Morphology & Clinical Presentation", md: "- **Types:** Cylindrical, fusiform, saccular (cystic).\n- **Classic Triad:** Persistent cough, **copious foul-smelling purulent sputum** (settles into 3 layers on standing), and recurrent haemoptysis; clubbing common.\n- **Complications:** Lung abscess, brain abscess, **secondary (AA) amyloidosis**, cor pulmonale." },
    ],
    { stem: "Kartagener syndrome combines bronchiectasis, chronic sinusitis, and:", explanation: "Dynein arm defect causes impaired ciliary motility leading to situs inversus, sinusitis, and bronchiectasis.", options: ["Pancreatic insufficiency", "Situs inversus", "Polycythaemia", "Rheumatoid arthritis"], correctIdx: 1 },
    { stem: "Which type of amyloidosis is a long-term complication of chronic bronchiectasis?", explanation: "Chronic suppurative inflammation elevates SAA protein causing secondary (AA) amyloidosis.", options: ["AL amyloidosis", "AA amyloidosis", "ATTR amyloidosis", "Aβ amyloidosis"], correctIdx: 1 },
    "Discuss the aetiopathogenesis, gross morphology, and complications of bronchiectasis.",
    "1. Definition (permanent abnormal dilatation)\n2. Obstruction–infection vicious cycle & CF/Kartagener causes\n3. Lower lobe predilection; cylindrical/fusiform/saccular patterns\n4. Three-layered sputum, clubbing, AA amyloidosis, cor pulmonale.",
    [["3-layer sputum", "Top frothy · Middle turbid liquid · Bottom thick purulent sediment."], ["Kartagener triad", "Bronchiectasis + Chronic sinusitis + Situs inversus (dynein arm defect)."]]
  ),
  makePathLesson(
    "cardiac-serum-markers",
    "Timeline, sensitivity, and diagnostic utility of cardiac Troponins (I/T), CK-MB, Myoglobin, and LDH in acute myocardial infarction.",
    20,
    [
      { key: "table", heading: "1. Biomarker Kinetics Table", md: "| Biomarker | Rise | Peak | Normalises | Key Exam Role |\n| --- | --- | --- | --- | --- |\n| **Myoglobin** | 1–3 h | 6–9 h | 24 h | Earliest, very **non-specific** |\n| **Troponin I / T** | 3–4 h | 24–48 h | **7–10 days** | **Gold standard** (highest sensitivity & specificity) |\n| **CK-MB** | 4–6 h | 18–24 h | **48–72 h** | Best for **detecting re-infarction** |\n| **LDH** | 24–48 h | 3–6 d | 7–14 d | Historical late marker (LDH₁ > LDH₂ flip) |" },
    ],
    { stem: "Which biomarker is best for diagnosing a RE-INFARCTION occurring 5 days after an initial MI?", explanation: "CK-MB returns to baseline in 48–72 hours, so a fresh spike at Day 5 identifies re-infarction (Troponin stays elevated 7–10 days).", options: ["Troponin I", "CK-MB", "Myoglobin", "LDH"], correctIdx: 1 },
    { stem: "Which biomarker is the gold standard for initial acute MI diagnosis?", explanation: "Cardiac Troponin I and T offer the highest myocardial specificity and sensitivity.", options: ["LDH", "AST", "Cardiac Troponin I/T", "Total CK"], correctIdx: 2 },
    "Compare cardiac biomarkers used in acute myocardial infarction with their time kinetics.",
    "1. Table of Myoglobin, Troponin I/T, CK-MB, LDH (rise, peak, normalisation)\n2. Gold standard vs earliest vs re-infarction marker\n3. Brief note on BNP/NT-proBNP for heart failure.",
    [["Re-infarction marker", "CK-MB (clears in 2–3 days unlike Troponin which persists 7–10 days)."], ["Earliest marker", "Myoglobin (1–3 hrs, poor specificity)."]]
  ),
  makePathLesson(
    "cirrhosis",
    "End-stage diffuse liver architecture conversion into regenerative nodules surrounded by fibrous septa with portal hypertension and liver failure.",
    25,
    [
      { key: "triad", heading: "1. Pathological Triad & Pathogenesis", md: "All cirrhosis shares three features: **(1) Bridging fibrous septa**, **(2) Parenchymal regenerative nodules**, and **(3) Disruption of the entire liver architecture**.\n- **Key cell:** **Hepatic stellate (Ito) cells** in the Space of Disse activate into **myofibroblasts** (driven by TGF-β, PDGF) and deposit **Type I & III collagen**.\n- **Patterns:** Micronodular (<3 mm; alcohol, early NAFLD), Macronodular (>3 mm; viral HBV/HCV), Mixed." },
      { key: "comp", heading: "2. Major Complications", md: "- **Portal hypertension:** Oesophageal varices, splenomegaly, ascites, caput medusae, haemorrhoids.\n- **Liver failure:** Jaundice, hypoalbuminaemia, coagulopathy (↑ PT/INR), palmar erythema, spider angiomas, **hepatic encephalopathy** (↑ ammonia).\n- **Hepatorenal syndrome** and **hepatocellular carcinoma (HCC)**." },
    ],
    { stem: "Which liver cell is the PRIMARY source of collagen deposition in cirrhosis?", explanation: "Quiescent Vitamin A-storing hepatic stellate (Ito) cells transform into collagen-secreting myofibroblasts.", options: ["Kupffer cells", "Hepatic stellate (Ito) cells", "Cholangiocytes", "Hepatocytes"], correctIdx: 1 },
    { stem: "Alcoholic cirrhosis characteristically begins as which morphological pattern?", explanation: "Alcoholic cirrhosis classically forms uniform micronodules (<3 mm) before later progressing to mixed/macronodular.", options: ["Micronodular (<3 mm)", "Macronodular (>10 mm)", "Cystic", "Calcific"], correctIdx: 0 },
    "Define cirrhosis, explain stellate-cell fibrogenesis, and list major clinical complications.",
    "1. Diagnostic triad (fibrosis, nodules, architectural distortion)\n2. Major aetiologies (alcohol, HBV/HCV, NAFLD, metabolic)\n3. Ito cell → myofibroblast collagen pathway\n4. Portal hypertension, hepatocellular failure, encephalopathy, HCC.",
    [["Cirrhosis fibrogenesis cell", "Hepatic stellate (Ito) cell in the Space of Disse (TGF-β driven)."], ["Portal HTN portosystemic shunts", "Oesophageal varices, rectal haemorrhoids, caput medusae."]]
  ),
  makePathLesson(
    "emphysema",
    "Irreversible enlargement of airspaces distal to the terminal bronchiole accompanied by alveolar wall destruction without obvious fibrosis.",
    20,
    [
      { key: "types", heading: "1. Pathogenesis & Anatomical Subtypes", md: "**Protease–antiprotease imbalance:** Smoking recruits neutrophils/macrophages releasing **elastase** and oxidatively inactivates **α₁-antitrypsin (AAT)** → alveolar wall destruction.\n- **Centriacinar (Centrilobular):** Respiratory bronchioles affected; **upper lobes**; classic in **smokers**.\n- **Panacinar (Panlobular):** Entire acinus destroyed; **lower lobes**; classic in **α₁-antitrypsin deficiency** (PiZZ, PAS+ diastase-resistant liver globules).\n- **Paraseptal:** Distal subpleural acini → spontaneous pneumothorax in young adults.\n- **Irregular:** Adjacent to scars." },
    ],
    { stem: "Panacinar emphysema predominantly affecting the lower lobes is classically linked to:", explanation: "α₁-antitrypsin deficiency causes unopposed neutrophil elastase destruction of the entire acinus, mainly in lower lobes.", options: ["Smoking", "α₁-antitrypsin deficiency", "Tuberculosis scarring", "Asbestos exposure"], correctIdx: 1 },
    { stem: "Which anatomical subtype is MOST strongly associated with cigarette smoking?", explanation: "Centriacinar emphysema mainly involves upper-lobe respiratory bronchioles and accounts for >95% of clinical cases in smokers.", options: ["Panacinar", "Centriacinar", "Paraseptal", "Irregular"], correctIdx: 1 },
    "Classify emphysema and explain the protease–antiprotease hypothesis.",
    "1. Definition (distal to terminal bronchiole, no fibrosis)\n2. Neutrophil elastase vs α₁-antitrypsin mechanism\n3. Four subtypes (centriacinar, panacinar, paraseptal, irregular) & lobe predilections\n4. Pink puffer phenotype & complications (pneumothorax, cor pulmonale).",
    [["Centriacinar vs Panacinar", "Smoking = upper lobe centriacinar; AAT deficiency = lower lobe panacinar."], ["Liver biopsy in AAT deficiency", "PAS-positive, diastase-resistant hepatocyte globules."]]
  ),
  makePathLesson(
    "exfoliative-cytology",
    "Diagnostic microscopic study of naturally or mechanically shed epithelial cells from mucosal surfaces and body fluids.",
    15,
    [
      { key: "core", heading: "1. Principle, Methods & Applications", md: "- **Spontaneous exfoliation:** Urine, sputum, pleural/peritoneal effusions, CSF.\n- **Mechanical/abrasive exfoliation:** Cervical **Pap smear**, bronchial brushings, buccal scrape.\n- **Fixative:** **95% ethanol** (wet fixation) for Pap/H&E; air-drying for Romanowsky stains (Leishman/Giemsa).\n- **Advantages:** Rapid, painless, inexpensive, ideal for **mass cancer screening** and follow-up.\n- **Limitation:** Evaluates *individual cell atypia*, NOT tissue architecture or basement membrane invasion (biopsy needed to confirm invasion)." },
    ],
    { stem: "What is the standard wet fixative used for Papanicolaou-stained exfoliative cytology smears?", explanation: "95% ethyl alcohol preserves nuclear chromatin detail for Papanicolaou staining.", options: ["10% neutral buffered formalin", "95% ethanol", "Normal saline", "Distilled water"], correctIdx: 1 },
    { stem: "Which major limitation differentiates exfoliative cytology from histopathology biopsy?", explanation: "Cytology evaluates individual cells without preserving tissue architecture or stromal/basement membrane invasion.", options: ["Cannot stain nuclei", "Cannot assess tissue architecture or invasion", "Always requires general anaesthesia", "Takes 3 weeks to report"], correctIdx: 1 },
    "Write a short note on exfoliative cytology covering types, fixatives, uses, and limitations.",
    "1. Definition (spontaneous vs mechanical)\n2. Key specimens (cervix, sputum, urine, effusions)\n3. Fixation (95% ethanol) & stains (Pap, H&E, Giemsa)\n4. Advantages (screening) & limitation (needs biopsy confirmation).",
    [["Wet fixative for Pap smear", "95% ethyl alcohol immediately to prevent air-drying artefact."], ["Cytology vs Biopsy", "Cytology = cellular atypia; Biopsy = architecture + basement membrane invasion."]]
  ),
  makePathLesson(
    "factors-affecting-wound-healing",
    "Systemic and local variables that accelerate or delay tissue repair via inflammation, granulation, angiogenesis, and collagen maturation.",
    20,
    [
      { key: "table", heading: "1. Local vs Systemic Factors", md: "| Local Factors | Systemic Factors |\n| --- | --- |\n| **Infection** (single most important delay) | **Nutrition** (Protein & **Vitamin C** — collagen hydroxylation, **Zinc** — MMPs/epithelialisation) |\n| Poor blood supply / ischaemia | **Diabetes mellitus** (microangiopathy, neuropathy, infection) |\n| Foreign bodies / necrotic debris | **Glucocorticoids** (inhibit TGF-β & collagen) |\n| Mechanical stress / movement | Advancing age, anaemia, systemic malignancy |" },
    ],
    { stem: "Which single LOCAL factor is the MOST common cause of delayed wound healing?", explanation: "Infection prolongs the inflammatory phase, destroys tissue, and delays granulation and collagen synthesis.", options: ["Young age", "Infection", "High protein intake", "Zinc supplementation"], correctIdx: 1 },
    { stem: "Vitamin C deficiency impairs wound healing primarily due to defective:", explanation: "Vitamin C is a cofactor for prolyl and lysyl hydroxylases required to cross-link collagen fibres.", options: ["Fibrin clot formation", "Collagen hydroxylation & cross-linking", "Neutrophil margination", "Platelet adhesion"], correctIdx: 1 },
    "Enumerate local and systemic factors affecting wound healing and highlight the role of Vitamin C and zinc.",
    "1. Brief mention of primary vs secondary intention\n2. Local factors (infection, ischaemia, foreign body, radiation, movement)\n3. Systemic factors (protein, Vitamin C, zinc, diabetes, steroids, age)\n4. Brief note on keloid vs hypertrophic scar.",
    [["Vit C in wound healing", "Cofactor for proline & lysine hydroxylation → tensile strength of collagen."], ["Zinc in wound healing", "Cofactor for metalloproteinases (MMPs) & collagenase remodelling."]]
  ),
  makePathLesson(
    "fnac",
    "Fine Needle Aspiration Cytology — rapid, minimally invasive outpatient sampling of palpable or image-guided masses using a 22–25G needle.",
    15,
    [
      { key: "core", heading: "1. Technique, Indications & Advantages", md: "- **Needle:** Fine gauge (**22–25 G**) attached to 10–20 mL syringe; negative pressure suction (or non-aspiration capillary technique for vascular thyroid).\n- **Common sites:** Thyroid nodules, lymph nodes, breast lumps, salivary glands, deep liver/lung (USG/CT-guided).\n- **Advantages:** Fast, safe, minimal pain/scarring, **no anaesthesia**, low cost, high sensitivity for triaging benign vs malignant lesions.\n- **Limitations:** Cannot differentiate **in-situ vs invasive carcinoma** or fully subclassify lymphomas without architecture/IHC; rare sampling error." },
    ],
    { stem: "What gauge needle is typically used for routine Fine Needle Aspiration Cytology (FNAC)?", explanation: "A fine 22–25 gauge needle yields cellular aspirates safely with minimal trauma or tumour seeding.", options: ["12–14 G", "16–18 G", "22–25 G", "30–32 G"], correctIdx: 2 },
    { stem: "Which diagnostic question CANNOT be reliably resolved by FNAC alone?", explanation: "Without intact basement membrane/architecture, FNAC cannot distinguish ductal carcinoma in situ (DCIS) from invasive carcinoma.", options: ["Presence of malignant cells", "DCIS vs invasive breast carcinoma", "Granulomatous lymphadenitis", "Thyroid colloid cyst"], correctIdx: 1 },
    "Write a short note on FNAC covering principle, common indications, advantages, and limitations.",
    "1. Definition & 22–25G needle technique\n2. Wet (95% ethanol/Pap) vs dry (MGG/Leishman) smears\n3. Indications (breast, thyroid, lymph node, salivary)\n4. Advantages (rapid outpatient triage) & limitations (architecture/invasion).",
    [["FNAC needle size", "22–25 gauge fine needle."], ["Wet vs dry smear stain", "Wet (95% ethanol) → Pap/H&E; Air-dried → MGG / Giemsa."]]
  ),
  makePathLesson(
    "hypersensitivity-reactions-i-ii-iii-iv",
    "Pathological Gell & Coombs immune-mediated tissue injury spanning Types I (IgE), II (cytotoxic), III (immune complex), and IV (T-cell delayed).",
    25,
    [
      { key: "matrix", heading: "1. Gell & Coombs Summary Table", md: "| Type | Mediator | Timing | Classic Pathology Examples |\n| --- | --- | --- | --- |\n| **I (Immediate)** | **IgE** + Mast cells | Minutes | Anaphylaxis, atopic asthma, urticaria |\n| **II (Cytotoxic)** | **IgG / IgM** vs fixed Ag | Hours | ABO mismatch, Goodpasture, Graves, Myasthenia |\n| **III (Immune Complex)** | Soluble Ag–Ab + **Complement** | Hours–days | PSGN, SLE nephritis, Arthus, serum sickness |\n| **IV (Delayed)** | **CD4⁺ Th1 / CD8⁺ T-cells** | **48–72 h** | Mantoux test, TB granuloma, contact dermatitis |" },
    ],
    { stem: "Which hypersensitivity type is mediated exclusively by T-lymphocytes without antibodies?", explanation: "Type IV (delayed-type) hypersensitivity is mediated by Th1 macrophages and CD8+ CTLs.", options: ["Type I", "Type II", "Type III", "Type IV"], correctIdx: 3 },
    { stem: "Serum complement (C3, C4) levels typically DECREASE during active disease in:", explanation: "Type III immune-complex deposition consumes classical-pathway complement proteins.", options: ["Type I anaphylaxis", "Type III immune-complex disease", "Type IV contact dermatitis", "Allergic rhinitis"], correctIdx: 1 },
    "Classify hypersensitivity reactions and explain the mechanism and pathology examples of each type.",
    "1. ACID mnemonic (Anaphylactic, Cytotoxic, Immune-complex, Delayed)\n2. Mediator, mechanism, onset timing\n3. Two textbook disease examples per type.",
    [["ACID mnemonic", "I = Anaphylactic (IgE) · II = Cytotoxic (IgG/M) · III = Immune complex · IV = Delayed (T-cell)."], ["Mantoux reaction type", "Type IV delayed-type hypersensitivity (48–72 hrs)."]]
  ),
  makePathLesson(
    "morphological-etiological-classification-of-anemia",
    "Dual classification of anaemia by RBC size/haemoglobin content (MCV/MCHC) and underlying marrow mechanism (blood loss, haemolysis, impaired production).",
    25,
    [
      { key: "morph", heading: "1. Morphological Classification (Wintrobe / MCV)", md: "- **Microcytic Hypochromic (MCV < 80 fL, MCHC ↓):** **T-I-C-S** — Thalassaemia, Iron deficiency, Anaemia of Chronic disease (late), Sideroblastic.\n- **Normocytic Normochromic (MCV 80–100 fL):** Acute blood loss, haemolytic anaemias, early chronic disease, aplastic anaemia, renal failure (↓ EPO).\n- **Macrocytic (MCV > 100 fL):** *Megaloblastic* (B₁₂, folate deficiency) vs *Non-megaloblastic* (liver disease, alcohol, hypothyroidism, reticulocytosis)." },
      { key: "etio", heading: "2. Aetiological Classification (Reticulocyte Split)", md: "- **Increased Reticulocytes (> 2% — Hyperproliferative):** Acute haemorrhage, haemolytic anaemias (membrane, enzyme, Hb defects, immune).\n- **Low / Inappropriate Reticulocytes (Hypoproliferative):** Nutritional deficiencies (Fe, B₁₂, folate), marrow failure (aplastic, leukaemia infiltration), ↓ EPO (CKD)." },
    ],
    { stem: "Which anaemia presents with microcytic hypochromic indices (MCV < 80 fL)?", explanation: "Iron deficiency, thalassaemia, sideroblastic anaemia, and late chronic disease are classic microcytic hypochromic causes.", options: ["Vitamin B12 deficiency", "Iron deficiency anaemia", "Aplastic anaemia", "Folate deficiency"], correctIdx: 1 },
    { stem: "A high corrected reticulocyte count strongly suggests:", explanation: "Intact marrow compensating for acute blood loss or peripheral haemolysis.", options: ["Aplastic anaemia", "Haemolytic anaemia or acute blood loss", "Pure red cell aplasia", "Iron deficiency before treatment"], correctIdx: 1 },
    "Classify anaemia morphologically and aetiologically with key examples in each group.",
    "1. Definition (low Hb/RBC mass below reference for age/sex)\n2. MCV-based table (microcytic, normocytic, macrocytic)\n3. Aetiological split (blood loss, haemolysis, impaired production) + reticulocyte index.",
    [["Microcytic causes", "T-I-C-S: Thalassaemia, Iron deficiency, Chronic disease (late), Sideroblastic."], ["Megaloblastic vs Non-megaloblastic", "Megaloblastic = B12/folate (hypersegmented neutrophils); Non-meg = alcohol/liver/hypothyroid."]]
  ),
  makePathLesson(
    "multiple-myeloma",
    "Clonal proliferation of plasma cells secreting monoclonal Ig (M-protein), presenting with CRAB criteria, Rouleaux formation, and Bence-Jones proteinuria.",
    25,
    [
      { key: "crab", heading: "1. CRAB Diagnostic Features", md: "- **C — Hypercalcaemia** (IL-6 + RANKL-driven osteoclastic resorption)\n- **R — Renal failure** (light-chain cast nephropathy — 'myeloma kidney')\n- **A — Anaemia** (marrow replacement + **Rouleaux formation** on smear, ↑↑ ESR)\n- **B — Bone lesions** ('punched-out' lytic skull/spine lesions; **normal ALP** because osteoblasts are suppressed!)" },
      { key: "lab", heading: "2. Key Lab Investigations", md: "- **SPEP:** Sharp monoclonal **M-spike** (usually **IgG** > IgA) in γ-region.\n- **Urine:** **Bence-Jones proteins** (free κ/λ light chains; precipitate at 40–60°C, redissolve on boiling).\n- **Bone marrow:** ≥10% clonal plasma cells (**clock-face chromatin**, eccentric nucleus, perinuclear hof, **Russell bodies**)." },
    ],
    { stem: "Which serum enzyme typically remains NORMAL despite widespread lytic bone lesions in multiple myeloma?", explanation: "Because osteoblastic activity is suppressed (DKK1), alkaline phosphatase (ALP) remains normal despite punched-out lytic lesions.", options: ["LDH", "Alkaline phosphatase (ALP)", "β2-microglobulin", "Serum creatinine"], correctIdx: 1 },
    { stem: "What is the classic immunoglobulin producing the M-spike most frequently in multiple myeloma?", explanation: "IgG accounts for ~55% of multiple myeloma cases, followed by IgA (~20%).", options: ["IgM", "IgE", "IgG", "IgD"], correctIdx: 2 },
    "Describe the pathogenesis, CRAB clinical features, and laboratory diagnosis of multiple myeloma.",
    "1. Definition & IL-6 mediated plasma cell expansion\n2. CRAB mnemonic & myeloma kidney mechanism\n3. SPEP M-spike, Bence-Jones protein, Rouleaux, bone marrow (≥10% plasma cells, Russell bodies).",
    [["CRAB criteria", "HyperCalcaemia, Renal failure, Anaemia (Rouleaux), Bone lytic lesions (normal ALP)."], ["Bence-Jones heat test", "Free light chains precipitate at 40–60°C, redissolve at 100°C."]]
  ),
  makePathLesson(
    "pap-smear-cytology",
    "Cervical screening cytology evaluating squamous epithelial atypia, koilocytosis (HPV), and cervical intraepithelial neoplasia (Bethesda system).",
    15,
    [
      { key: "core", heading: "1. Collection, Staining & Bethesda System", md: "- **Sample:** Transformation zone (squamo-columnar junction) using **Ayre spatula** + endocervical brush.\n- **Fixation & Stain:** Immediate **95% ethanol** fixation → **Papanicolaou stain** (haematoxylin for nuclei; OG-6 & EA-50 for cytoplasm).\n- **Key Cytology Clue (HPV):** **Koilocytosis** — raisinoid hyperchromatic wrinkled nucleus with a sharp **perinuclear halo**.\n- **Bethesda Categories:** NILM (negative) · ASC-US · **LSIL** (CIN 1) · **HSIL** (CIN 2–3) · Invasive squamous cell carcinoma." },
    ],
    { stem: "Which cytological feature is virtually pathognomonic of Human Papillomavirus (HPV) infection on a Pap smear?", explanation: "Koilocytes display dark wrinkled ('raisinoid') nuclei surrounded by a clear perinuclear halo.", options: ["Reed-Sternberg cells", "Koilocytes", "Auer rods", "Signet-ring cells"], correctIdx: 1 },
    { stem: "The Pap smear specifically samples which high-risk anatomical site of the cervix?", explanation: "Nearly all cervical squamous neoplasms arise at the transformation zone (squamo-columnar junction).", options: ["Endometrial fundus", "Transformation zone (SCJ)", "Fornix only", "Bartholin duct"], correctIdx: 1 },
    "Write a short note on Pap smear covering collection, staining, HPV findings, and Bethesda reporting.",
    "1. Transformation zone sampling (Ayre spatula)\n2. Immediate 95% ethanol fixation & Pap stain dyes\n3. Koilocyte description\n4. Bethesda grading (NILM, ASC-US, LSIL, HSIL, Carcinoma).",
    [["Pap stain dyes", "Haematoxylin (nuclei) + OG-6 (keratinised orange) + EA-50 (pink/green cytoplasm)."], ["Koilocyte hallmark", "Raisinoid hyperchromatic nucleus + sharp perinuclear halo (HPV)."]]
  ),
  makePathLesson(
    "pathological-calcification",
    "Abnormal deposition of calcium salts in tissues — distinguishing Dystrophic (dead tissue, normal Ca²⁺) from Metastatic (normal tissue, hypercalcaemia).",
    20,
    [
      { key: "table", heading: "1. Dystrophic vs Metastatic Calcification", md: "| Feature | Dystrophic Calcification | Metastatic Calcification |\n| --- | --- | --- |\n| Tissue state | **Dead / necrotic / damaged** | **Normal, viable tissue** |\n| Serum Calcium | **Normal** | **Elevated (Hypercalcaemia)** |\n| Classic sites | Caseous TB necrosis, fat necrosis, old thrombi, atherosclerotic plaques, **psammoma bodies** | Interstitium of **stomach mucosa, kidneys, lungs, systemic arteries** (acid-secreting tissues!) |" },
      { key: "stain", heading: "2. Special Stain & Psammoma Bodies", md: "- **H&E:** Deeply basophilic (purple-blue) granular/amorphous deposits.\n- **Special stain:** **Von Kossa stain** (black).\n- **Psammoma bodies** (concentric laminated calcifications): **Papillary thyroid carcinoma, Serous ovarian carcinoma, Meningioma, Mesothelioma**." },
    ],
    { stem: "Metastatic calcification occurs preferentially in normal tissues with:", explanation: "Alkaline microenvironment (where acid is excreted) promotes calcium salt precipitation in hypercalcaemia — stomach, kidney, lung.", options: ["High acidity", "Alkaline internal microenvironment", "Total ischaemia", "Amyloid deposits"], correctIdx: 1 },
    { stem: "Which special stain demonstrates calcium deposits as black on microscopy?", explanation: "Von Kossa silver stain turns calcium phosphate deposits black.", options: ["Congo red", "Von Kossa", "PAS", "Prussian blue"], correctIdx: 1 },
    "Differentiate dystrophic from metastatic calcification with examples and special stains.",
    "1. Definition & basophilic H&E appearance\n2. Side-by-side table (tissue state, serum Ca²⁺, mechanism, sites)\n3. Psammoma body tumours & Von Kossa stain.",
    [["Dystrophic vs Metastatic", "Dystrophic = Dead tissue + Normal Ca²⁺; Metastatic = Living tissue + High Ca²⁺."], ["Psammoma body quartet", "Papillary thyroid, Serous ovary, Meningioma, Mesothelioma."]]
  ),
  makePathLesson(
    "post-streptococcal-glomerulonephritis",
    "Classic Type III immune-complex acute nephritic syndrome occurring 1–3 weeks after Group A Strep pharyngitis or 3–6 weeks after impetigo.",
    20,
    [
      { key: "core", heading: "1. Pathogenesis & Classic Morphology", md: "- **Immune Complex (Type III):** Circulating/in-situ anti-streptococcal complexes trap in glomeruli → complement activation → **low serum C3**.\n- **Light microscopy:** Enlarged, **hypercellular** glomeruli (neutrophils + endothelial/mesangial proliferation).\n- **Immunofluorescence:** **Granular ('lumpy-bumpy')** IgG & C3 along capillary walls.\n- **Electron microscopy:** **Subepithelial electron-dense humps**." },
      { key: "clin", heading: "2. Presentation & Prognosis", md: "Periorbital oedema, **cola-coloured urine (RBC casts)**, mild–moderate hypertension, oliguria. Elevated **ASO / anti-DNase B**. >95% of children recover completely with supportive care." },
    ],
    { stem: "The pathognomonic electron microscopy finding in Post-Streptococcal Glomerulonephritis (PSGN) is:", explanation: "PSGN classically displays large subepithelial electron-dense immune-complex 'humps'.", options: ["Subendothelial wire-loops", "Subepithelial humps", "Diffuse foot-process effacement alone", "Linear GBM ribbon"], correctIdx: 1 },
    { stem: "Immunofluorescence in PSGN shows which classic staining pattern?", explanation: "Immune complexes produce a granular ('lumpy-bumpy') IgG and C3 deposition pattern.", options: ["Linear IgG", "Granular (lumpy-bumpy) IgG & C3", "Negative staining", "IgA mesangial only"], correctIdx: 1 },
    "Describe the pathogenesis, microscopy (LM, IF, EM), and lab findings of PSGN.",
    "1. Latent period (pharyngitis vs skin impetigo)\n2. Type III immune-complex mechanism & low C3\n3. LM hypercellularity · IF granular IgG/C3 · EM subepithelial humps\n4. Urine (RBC casts, dysmorphic RBCs) & ASO titre.",
    [["PSGN EM finding", "Subepithelial electron-dense 'humps'."], ["PSGN lab hallmark", "Low C3 (returns in 6–8 wks) + ↑ ASO / anti-DNase B + RBC casts."]]
  ),
  makePathLesson(
    "renal-function-test",
    "Core biochemical panel assessing glomerular filtration, tubular integrity, and nitrogenous waste clearance (urea, creatinine, eGFR, urine osmolality).",
    20,
    [
      { key: "tests", heading: "1. Glomerular vs Tubular Function Tests", md: "| Category | Test | Key Clinical Interpretation |\n| --- | --- | --- |\n| **Glomerular (GFR)** | **Serum Creatinine** | Better indicator than urea (less affected by diet); rises only after **>50% nephron loss** |\n| **Glomerular (GFR)** | **BUN / Serum Urea** | BUN:Cr > **20:1** = prerenal azotaemia; ~10–15:1 = intrinsic renal (ATN) |\n| **Clearance** | **Creatinine Clearance / eGFR** | Estimates GFR (CKD-EPI / Cockcroft-Gault); slightly overestimates due to tubular secretion |\n| **Tubular** | Specific gravity / Osmolality / Fractional excretion of Na⁺ (FENa) | FENa < 1% = prerenal; > 2% = ATN |" },
    ],
    { stem: "A BUN:Creatinine ratio greater than 20:1 with FENa < 1% points most strongly to:", explanation: "Intact tubules avidly reabsorb sodium and urea during volume depletion (prerenal azotaemia).", options: ["Acute tubular necrosis (ATN)", "Prerenal azotaemia", "Chronic glomerulonephritis", "Nephrotic syndrome"], correctIdx: 1 },
    { stem: "Serum creatinine rises reliably above the normal reference range only when GFR drops by roughly:", explanation: "Due to renal reserve and hyperbolic Cr-GFR relationship, serum creatinine lags until ~50% of nephrons are lost.", options: ["5%", "15%", "50%", "95%"], correctIdx: 2 },
    "Classify Renal Function Tests and explain BUN:Creatinine ratio and FENa in acute kidney injury.",
    "1. Glomerular filtration tests (Cr, Urea, Cystatin C, eGFR)\n2. Tubular tests (concentration, acidification, FENa)\n3. Prerenal vs intrinsic ATN differentiation table.",
    [["Prerenal vs ATN", "Prerenal: BUN:Cr > 20:1, FENa < 1%. ATN: BUN:Cr < 15:1, FENa > 2%."], ["Gold-standard GFR substance", "Inulin clearance (freely filtered, neither secreted nor reabsorbed)."]]
  ),
  makePathLesson(
    "rheumatic-heart-disease",
    "Autoimmune pancarditis following Group A Strep pharyngitis characterised by Aschoff bodies, Anitschkow caterpillar cells, and chronic mitral stenosis.",
    25,
    [
      { key: "morph", heading: "1. Pathogenesis & Cardinal Microscopy", md: "- **Type II Hypersensitivity:** Anti-M-protein antibodies cross-react with cardiac myosin and valve tissue (molecular mimicry).\n- **Pancarditis:** Endocardium (verrucous vegetations along line of closure), Myocardium (**Aschoff bodies**), Pericardium (**bread-and-butter fibrinous pericarditis**).\n- **Aschoff Body:** Central fibrinoid necrosis + **Anitschkow ('caterpillar') cells** (wavy ribbon chromatin) + **Aschoff giant cells**.\n- **Chronic RHD:** Leaflet thickening, commissural fusion → **fish-mouth mitral stenosis** (**McCallum plaques** in left atrium)." },
    ],
    { stem: "The pathognomonic myocardial microscopic lesion of acute rheumatic fever is the:", explanation: "Aschoff bodies containing fibrinoid necrosis, lymphocytes, and Anitschkow (caterpillar) cells are pathognomonic of ARF.", options: ["Negri body", "Aschoff body", "Councilman body", "Ghon focus"], correctIdx: 1 },
    { stem: "Which cardiac valve is MOST frequently deformed in chronic rheumatic heart disease?", explanation: "The mitral valve is affected in ~90–95% of chronic RHD cases (fish-mouth stenosis).", options: ["Tricuspid valve", "Pulmonary valve", "Mitral valve", "Aortic valve"], correctIdx: 2 },
    "Describe the gross and microscopic cardiac changes of acute and chronic rheumatic heart disease.",
    "1. Molecular mimicry (GAS M-protein)\n2. Acute pancarditis: bread-and-butter pericarditis, Aschoff bodies + Anitschkow cells, sterile verrucae\n3. Chronic RHD: fish-mouth mitral stenosis, MacCallum plaques, LA thrombus risk.",
    [["Anitschkow cell", "Activated macrophage with wavy ribbon-like ('caterpillar') chromatin inside Aschoff bodies."], ["Chronic RHD mitral shape", "'Fish-mouth' / 'button-hole' stenosis from commissural fusion."]]
  ),
  makePathLesson(
    "staining-characters-of-amyloid",
    "Essential gross and special-stain diagnostics for extracellular β-pleated sheet amyloid fibrils — Congo red apple-green birefringence.",
    15,
    [
      { key: "table", heading: "1. Staining Profile Table", md: "| Stain / Method | Appearance of Amyloid | Notes |\n| --- | --- | --- |\n| **Gross (Lugol's Iodine + 1% H₂SO₄)** | Mahogany brown → **blue-violet** | Classic organ autopsy test |\n| **H&E** | Extracellular, amorphous, glassy **eosinophilic (pink)** | May mimic hyaline |\n| **Congo Red (Normal light)** | **Pink–red (salmon)** | Primary confirmatory stain |\n| **Congo Red (Polarised light)** | **Apple-green birefringence** | **GOLD STANDARD diagnostic criterion** |\n| **Thioflavin T / S** | Yellow-green fluorescence (UV) | Very sensitive |" },
    ],
    { stem: "The gold-standard confirmatory microscopic finding for amyloidosis is:", explanation: "Amyloid stained with Congo red exhibits characteristic apple-green birefringence under cross-polarised light due to β-pleated sheets.", options: ["PAS magenta granules", "Apple-green birefringence on Congo red under polarised light", "Prussian blue deposits", "Von Kossa black granules"], correctIdx: 1 },
    { stem: "On gross organ examination, Lugol's iodine followed by dilute sulphuric acid turns amyloid:", explanation: "Iodine stains amyloid mahogany brown, and adding dilute H₂SO₄ shifts it to blue-violet.", options: ["Bright yellow", "Mahogany brown then blue-violet", "Emerald green", "Unstained white"], correctIdx: 1 },
    "Tabulate the gross and special staining characters used to identify amyloid.",
    "1. Underlying β-pleated sheet structure\n2. Gross iodine + H₂SO₄ test\n3. H&E, Congo red (plain vs polarised), Thioflavin T, crystal violet metachromasia.",
    [["Amyloid gold standard", "Congo red → Apple-green birefringence under polarised light."], ["Gross iodine test", "Lugol's iodine (mahogany brown) + 1% H₂SO₄ (blue-violet)."]]
  ),
  makePathLesson(
    "thrombosis-pathogenesis-consequences-effects",
    "Intravascular clotting governed by Virchow's Triad (endothelial injury, abnormal flow, hypercoagulability) with Lines of Zahn and four fates.",
    25,
    [
      { key: "triad", heading: "1. Virchow's Triad", md: "1. **Endothelial injury** (most important for arterial thrombi — atherosclerosis, vasculitis, MI).\n2. **Abnormal blood flow** (**stasis** in veins; **turbulence** in arteries/aneurysms).\n3. **Hypercoagulability** (Primary: **Factor V Leiden**, prothrombin gene; Secondary: immobility, malignancy, OCPs, nephrotic syndrome, pregnancy)." },
      { key: "fates", heading: "2. Morphology & Four Fates of a Thrombus", md: "- **Lines of Zahn:** Alternating pale platelet/fibrin layers and dark RBC layers — prove thrombus formed **in flowing blood (antemortem)** (unlike post-mortem 'chicken-fat' clots).\n- **Fates:** **(1) Propagation**, **(2) Embolisation**, **(3) Dissolution** (fibrinolysis — fresh thrombi only), **(4) Organisation & Recanalisation**." },
    ],
    { stem: "Alternating pale platelet-fibrin and dark red-cell layers in a thrombus are called:", explanation: "Lines of Zahn confirm antemortem thrombus formation in moving blood.", options: ["Aschoff lines", "Lines of Zahn", "Heinz bodies", "Russell lines"], correctIdx: 1 },
    { stem: "Which factor is the MOST common inherited cause of primary hypercoagulability?", explanation: "Factor V Leiden mutation resists inactivation by Activated Protein C.", options: ["Antithrombin III deficiency", "Factor V Leiden mutation", "Protein S deficiency", "Haemophilia A"], correctIdx: 1 },
    "Explain Virchow's triad, Lines of Zahn, and the fates and effects of thrombosis.",
    "1. Virchow's triad with arterial vs venous examples\n2. Lines of Zahn (antemortem vs post-mortem clot)\n3. Four fates (propagation, embolism, dissolution, organisation/recanalisation)\n4. Effects: venous congestion/PE vs arterial infarction.",
    [["Virchow's triad", "Endothelial injury · Abnormal flow (stasis/turbulence) · Hypercoagulability."], ["Lines of Zahn", "Alternating pale (platelet/fibrin) & dark (RBC) bands = antemortem thrombus."]]
  ),
  makePathLesson(
    "types-of-necrosis",
    "Morphological patterns of irreversible dead-cell digestion: Coagulative, Liquefactive, Caseous, Fat, Fibrinoid, and Gangrenous necrosis.",
    25,
    [
      { key: "table", heading: "1. Six Classic Patterns Table", md: "| Type | Key Mechanism | Classic Example |\n| --- | --- | --- |\n| **Coagulative** | Denatures proteins > enzymes; **architecture preserved** (ghost cells) | **Solid organ infarcts** (heart, kidney, spleen) |\n| **Liquefactive** | Enzymatic digestion dominates; liquid debris | **Brain infarct**, bacterial abscess |\n| **Caseous** | Cheese-like friable granuloma debris; architecture erased | **Tuberculosis**, systemic fungi |\n| **Fat** | Enzymatic (pancreatic lipase) or traumatic saponification | **Acute pancreatitis** (chalky white) |\n| **Fibrinoid** | Immune complexes + fibrin in vessel walls (bright pink) | **Polyarteritis nodosa**, malignant HTN |\n| **Gangrenous** | Ischaemic coagulative (*dry*) ± bacterial superinfection (*wet*) | Diabetic foot, bowel volvulus |" },
    ],
    { stem: "Ischaemic infarction of the brain characteristically produces which type of necrosis?", explanation: "Unlike other solid organs (coagulative), CNS infarcts undergo liquefactive necrosis due to high lipid/hydrolytic enzyme content.", options: ["Coagulative", "Liquefactive", "Caseous", "Fibrinoid"], correctIdx: 1 },
    { stem: "Chalky-white areas on the omentum in acute pancreatitis represent:", explanation: "Released pancreatic lipases form fatty acids that combine with calcium (saponification) causing enzymatic fat necrosis.", options: ["Fibrinoid necrosis", "Enzymatic fat necrosis", "Caseous necrosis", "Dry gangrene"], correctIdx: 1 },
    "Classify necrosis and describe gross, microscopic features, and examples of each pattern.",
    "1. Nuclear changes (pyknosis, karyorrhexis, karyolysis)\n2. Table covering Coagulative, Liquefactive, Caseous, Fat, Fibrinoid, Gangrenous with examples.",
    [["Coagulative exception", "All solid organs infarct = coagulative EXCEPT Brain = liquefactive."], ["Necrosis nuclear sequence", "Pyknosis (shrink) → Karyorrhexis (fragment) → Karyolysis (fade)."]]
  ),
];
