import type { Phase3LessonSeed } from "./types";

export const PATHOLOGY_LESSONS: Phase3LessonSeed[] = [
  {
    subject: "PATHOLOGY",
    topicSlug: "vascular-events-cellular-events-of-acute-inflammation",
    summary:
      "Core haemodynamic and leukocyte events driving acute inflammation: vasodilation, increased permeability, margination, rolling, firm adhesion, transmigration, chemotaxis, and phagocytosis.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "definition",
        heading: "1. Definition & Cardinal Signs",
        contentMd:
          "**Acute inflammation** is a rapid, protective host response to infection, trauma, or tissue necrosis designed to deliver leukocytes and plasma proteins to the site of injury. It lasts minutes to a few days, shows **exudation of fluid and plasma proteins**, and is dominated by **neutrophils**.\n\n**Five Cardinal Signs:**\n- **Rubor** (redness) — arteriolar vasodilation\n- **Calor** (heat) — increased blood flow\n- **Tumor** (swelling) — exudative oedema from increased vascular permeability\n- **Dolor** (pain) — bradykinin and prostaglandins (PGE2)\n- **Functio laesa** (loss of function) — pain and swelling",
      },
      {
        sectionKey: "vascular-events",
        heading: "2. Vascular Events (Haemodynamic & Permeability Changes)",
        contentMd:
          "**A. Changes in Vascular Flow & Calibre:**\n- Transient arteriolar vasoconstriction (seconds, neurogenic/reflex)\n- **Arteriolar vasodilation** (histamine, nitric oxide) causing erythema and warmth\n- Increased microvascular permeability → escape of protein-rich fluid (**exudate**, specific gravity > 1.020) → haemoconcentration, increased viscosity, **stasis**, and leukocyte margination\n\n**B. Mechanisms of Increased Vascular Permeability:**\n| Mechanism | Vessel Affected | Typical Examples / Mediators |\n| --- | --- | --- |\n| Endothelial cell contraction (immediate-transient) | Post-capillary venules | Histamine, bradykinin, leukotrienes, substance P |\n| Direct endothelial injury (immediate-sustained) | Arterioles, capillaries, venules | Severe burns, bacterial toxins |\n| Delayed prolonged leakage | Venules & capillaries | Thermal injury, X-rays, sunburn |\n| Leukocyte-mediated endothelial injury | Venules, pulmonary capillaries | Adherent neutrophils releasing ROS/enzymes |\n| Increased transcytosis | Venules | VEGF via vesiculo-vacuolar organelles |",
      },
      {
        sectionKey: "cellular-events",
        heading: "3. Cellular Events (Leukocyte Recruitment & Phagocytosis)",
        contentMd:
          "1. **Margination & Rolling:** Stasis pushes leukocytes toward the endothelium. **P-selectin** (Weibel-Palade bodies) and **E-selectin** (induced by IL-1, TNF-α) bind sialyl-Lewis X-modified glycoproteins on leukocytes (low-affinity, reversible).\n2. **Firm Adhesion:** **IL-1 and TNF-α** upregulate **ICAM-1** and **VCAM-1** on endothelium. Chemokines activate leukocyte integrins (**LFA-1 / Mac-1** → ICAM-1; **VLA-4** → VCAM-1) producing firm arrest.\n3. **Transmigration (Diapedesis):** Movement between endothelial cells at post-capillary venules mediated by **PECAM-1 (CD31)**, followed by basement membrane collagenase degradation.\n4. **Chemotaxis:** Directed migration along chemical gradient toward exogenous (fMLP) or endogenous (**C5a, LTB4, IL-8/CXCL8**) attractants.\n5. **Phagocytosis:**\n   - *Recognition & attachment:* opsonins (**IgG Fc, C3b, collectins**)\n   - *Engulfment:* pseudopod extension → phagosome → **phagolysosome**\n   - *Killing:* **Oxygen-dependent** (NADPH oxidase → O2⁻ → H2O2 → **MPO + Cl⁻ → HOCl**, most potent) and **oxygen-independent** (lysozyme, lactoferrin, defensins, major basic protein).",
      },
      {
        sectionKey: "exam-points",
        heading: "4. High-Yield Exam Points & Quick Revision",
        contentMd:
          "- **Exudate vs Transudate:** Exudate has high protein (>3 g/dL), high specific gravity (>1.020), cellular debris; transudate is low-protein ultrafiltrate.\n- **Leukocyte Adhesion Deficiency (LAD):** LAD-1 = CD18 integrin defect; LAD-2 = sialyl-Lewis X (fucose metabolism) defect → recurrent bacterial infections with *absent pus*.\n- **Chronic Granulomatous Disease (CGD):** NADPH oxidase defect → failure of respiratory burst → recurrent catalase-positive infections.\n- **Timeline:** Neutrophils predominate in first **6–24 hours**; monocytes/macrophages replace them at **24–48 hours**.",
      },
    ],
    mcqs: [
      {
        stem: "Which molecule is primarily responsible for firm adhesion of neutrophils to vascular endothelium during acute inflammation?",
        difficulty: "FOUNDATION",
        explanation:
          "Firm adhesion is mediated by leukocyte integrins (LFA-1, Mac-1) binding to endothelial ICAM-1 (induced by IL-1 and TNF-α). Selectins mediate rolling, and PECAM-1 (CD31) mediates transmigration.",
        options: [
          { label: "A", text: "E-selectin binding to sialyl-Lewis X", isCorrect: false, explanation: "Selectins mediate low-affinity rolling, not firm adhesion." },
          { label: "B", text: "Integrins (LFA-1/Mac-1) binding to ICAM-1", isCorrect: true, explanation: "Correct: chemokine-activated integrins lock onto ICAM-1 for firm arrest." },
          { label: "C", text: "PECAM-1 (CD31) homophilic binding", isCorrect: false, explanation: "PECAM-1 mediates transmigration (diapedesis) across junctions." },
          { label: "D", text: "Histamine binding to H1 receptors", isCorrect: false, explanation: "Histamine triggers endothelial contraction and vasodilation." },
        ],
      },
      {
        stem: "Which is the most potent oxygen-dependent microbicidal system inside neutrophil phagolysosomes?",
        difficulty: "INTERMEDIATE",
        explanation:
          "Myeloperoxidase (MPO) converts H2O2 in the presence of halide (Cl⁻) into hypochlorous acid (HOCl), the most bactericidal agent produced by neutrophils.",
        options: [
          { label: "A", text: "Lysozyme", isCorrect: false, explanation: "Oxygen-independent enzyme hydrolysing peptidoglycan." },
          { label: "B", text: "Myeloperoxidase–H2O2–halide (HOCl) system", isCorrect: true, explanation: "Correct: HOCl is the strongest bactericidal oxidative killing agent." },
          { label: "C", text: "Lactoferrin", isCorrect: false, explanation: "Iron-chelating bacteriostatic granule protein." },
          { label: "D", text: "Defensins", isCorrect: false, explanation: "Oxygen-independent cationic membrane-disrupting peptides." },
        ],
      },
      {
        stem: "Immediate-transient increased vascular permeability in acute inflammation most characteristically affects which vessels?",
        difficulty: "FOUNDATION",
        explanation:
          "Endothelial cell contraction induced by histamine, bradykinin, and leukotrienes occurs selectively in post-capillary venules.",
        options: [
          { label: "A", text: "Elastic arteries", isCorrect: false, explanation: "Not the site of exudative mediator-induced leakage." },
          { label: "B", text: "Post-capillary venules", isCorrect: true, explanation: "Correct: histamine-driven gaps form selectively in post-capillary venules." },
          { label: "C", text: "Arterioles only", isCorrect: false, explanation: "Arterioles undergo vasodilation to control blood flow." },
          { label: "D", text: "Large veins", isCorrect: false, explanation: "Not involved in immediate-transient exudation." },
        ],
      },
    ],
    saq: {
      stem: "Enumerate the cellular events of acute inflammation and describe the mechanism of leukocyte rolling, firm adhesion, and transmigration (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "1. Margination & rolling (stasis; P-selectin, E-selectin ↔ sialyl-Lewis X).\n2. Firm adhesion (IL-1/TNF-α induce ICAM-1/VCAM-1; chemokines activate LFA-1/Mac-1/VLA-4 integrins).\n3. Transmigration/diapedesis (PECAM-1/CD31; collagenase breakdown of basement membrane).\n4. Chemotaxis (C5a, LTB4, IL-8, fMLP).\n5. Phagocytosis (opsonization, engulfment, MPO–H2O2–Cl⁻ & oxygen-independent killing).\nClinical link: LAD-1/LAD-2.",
    },
    flashcards: [
      { front: "Sequence of leukocyte recruitment molecules: Rolling → Adhesion → Diapedesis?", back: "Rolling: Selectins (P/E/L) ↔ Sialyl-Lewis X · Adhesion: Integrins (LFA-1/Mac-1/VLA-4) ↔ ICAM-1/VCAM-1 · Diapedesis: PECAM-1 (CD31)." },
      { front: "Key endogenous chemotactic mediators in acute inflammation?", back: "C5a (complement), Leukotriene B4 (LTB4), and IL-8 (CXCL8)." },
      { front: "Major opsonins aiding neutrophil phagocytosis?", back: "Fc fragment of IgG, C3b (complement), and collectins (e.g. MBL)." },
    ],
  },
  {
    subject: "PATHOLOGY",
    topicSlug: "shock-types-pathogenesis-complication",
    summary:
      "Systemic hypoperfusion leading to impaired cellular oxygen delivery: classification, septic shock pathogenesis, three clinical stages, and multi-organ morphological complications.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "definition",
        heading: "1. Definition & Classification",
        contentMd:
          "**Shock** is a state of systemic tissue hypoperfusion caused by reduced cardiac output or decreased effective circulating blood volume, leading to cellular hypoxia and organ dysfunction.\n\n| Type | Primary Mechanism | Classic Causes |\n| --- | --- | --- |\n| **Cardiogenic** | Pump failure | Massive MI, arrhythmias, cardiac tamponade, PE |\n| **Hypovolaemic** | Loss of blood/plasma volume | Haemorrhage, severe burns, diarrhoea/vomiting |\n| **Distributive (Septic, Anaphylactic, Neurogenic)** | Systemic vasodilation & pooling | Gram-negative/positive sepsis, IgE anaphylaxis, spinal injury |",
      },
      {
        sectionKey: "septic-shock",
        heading: "2. Pathogenesis of Septic Shock",
        contentMd:
          "- **Triggers:** Microbial PAMPs (LPS/endotoxin, lipoteichoic acid) bind **TLRs** on macrophages/endothelium.\n- **Cytokine storm:** Massive **TNF-α, IL-1, IL-6, HMGB1** release causing fever, endothelial activation, and systemic vasodilation.\n- **Endothelial injury & DIC:** Increased **tissue factor**, reduced thrombomodulin/anticoagulants, and elevated **PAI-1** drive widespread microvascular thrombosis and consumptive coagulopathy.\n- **Metabolic & haemodynamic collapse:** Nitric oxide-driven vasodilation, leaky capillaries, insulin resistance/hyperglycaemia, and **mitochondrial dysfunction** leading to lactic acidosis.",
      },
      {
        sectionKey: "stages",
        heading: "3. Three Stages of Shock",
        contentMd:
          "1. **Non-progressive (Compensated) Stage:** Baroreceptor reflex activates catecholamines, RAAS, and ADH → tachycardia, peripheral vasoconstriction, renal salt/water conservation → vital organs (brain, heart) initially protected.\n2. **Progressive Stage:** Persistent hypoperfusion → shift to **anaerobic glycolysis** → lactic acidosis blunts vasomotor response → arteriolar dilation, venous pooling, endothelial damage, **DIC**, and acute tubular necrosis.\n3. **Irreversible Stage:** Severe lysosomal enzyme leakage, myocardial depressant factors, gut mucosal barrier breakdown with bacterial translocation → survival is not possible despite fluid resuscitation.",
      },
      {
        sectionKey: "morphology",
        heading: "4. Morphological Changes & Complications",
        contentMd:
          "- **Lungs (Shock Lung / ARDS):** Diffuse alveolar damage, hyaline membranes, interstitial oedema (especially in septic shock).\n- **Kidneys:** **Acute tubular necrosis (ATN)** → oliguria, anuria, granular casts.\n- **Brain:** Ischaemic encephalopathy (watershed zones, hippocampal CA1 & Purkinje cells most sensitive).\n- **Heart:** Subendocardial haemorrhage and contraction band necrosis.\n- **Adrenals:** Cortical lipid depletion; Waterhouse-Friderichsen syndrome in meningococcaemia.\n- **GIT:** Haemorrhagic enteropathy (superficial mucosal necrosis).",
      },
    ],
    mcqs: [
      {
        stem: "Which cytokine pair is most centrally implicated in initiating systemic vasodilation, fever, and endothelial procoagulant shift in septic shock?",
        difficulty: "FOUNDATION",
        explanation:
          "Macrophage-derived TNF-α and IL-1 drive endothelial tissue factor expression, NO-mediated vasodilation, fever, and secondary cytokine cascades in septic shock.",
        options: [
          { label: "A", text: "IL-4 and IL-5", isCorrect: false, explanation: "Th2 cytokines involved in allergy and eosinophil responses." },
          { label: "B", text: "TNF-α and IL-1", isCorrect: true, explanation: "Correct: primary early pro-inflammatory cytokines of septic shock." },
          { label: "C", text: "IFN-α and TGF-β", isCorrect: false, explanation: "TGF-β is predominantly anti-inflammatory/fibrogenic." },
          { label: "D", text: "IL-10 and EPO", isCorrect: false, explanation: "IL-10 is anti-inflammatory (compensatory phase)." },
        ],
      },
      {
        stem: "Diffuse alveolar damage ('shock lung') is most characteristically prominent in which type of shock?",
        difficulty: "INTERMEDIATE",
        explanation:
          "Pure hypovolaemic shock rarely causes severe lung injury; septic shock activates neutrophils and complement in pulmonary capillaries causing ARDS.",
        options: [
          { label: "A", text: "Early hypovolaemic shock", isCorrect: false, explanation: "Lungs are relatively spared initially in simple haemorrhage." },
          { label: "B", text: "Septic shock", isCorrect: true, explanation: "Correct: neutrophil-endothelial injury causes ARDS/shock lung." },
          { label: "C", text: "Mild neurogenic shock", isCorrect: false, explanation: "Primarily loss of sympathetic tone without ARDS." },
          { label: "D", text: "Compensated cardiogenic shock", isCorrect: false, explanation: "Causes hydrostatic pulmonary oedema, not primary DAD." },
        ],
      },
    ],
    saq: {
      stem: "Classify shock and outline the three stages with key pathological organ changes (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Classification: Cardiogenic, Hypovolaemic, Distributive (septic, anaphylactic, neurogenic).\nStages: (1) Non-progressive/compensated (baroreceptor, catecholamines, RAAS, ADH); (2) Progressive (lactic acidosis, anaerobic glycolysis, pooling, DIC); (3) Irreversible (lysosomal leakage, gut translocation, MODS).\nOrgans: Shock lung (ARDS), ATN (kidney), ischaemic encephalopathy, subendocardial necrosis, adrenal lipid depletion, mucosal GI haemorrhage.",
    },
    flashcards: [
      { front: "Three classic stages of shock?", back: "Non-progressive (compensated) → Progressive (lactic acidosis, pooling) → Irreversible (MODS, cell death)." },
      { front: "Classic renal lesion seen in prolonged shock?", back: "Acute tubular necrosis (ATN) with oliguria and muddy brown granular casts." },
    ],
  },
  {
    subject: "PATHOLOGY",
    topicSlug: "iron-deficiency-anemia-causes-c-f-investigations",
    summary:
      "Most common nutritional anaemia worldwide causing microcytic hypochromic RBCs: iron metabolism, causes, clinical features, smear & iron-profile investigations.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "definition-causes",
        heading: "1. Definition & Major Causes",
        contentMd:
          "**Iron deficiency anaemia (IDA)** is a **microcytic hypochromic** anaemia caused by depleted total body iron stores, resulting in impaired haem synthesis.\n\n**Four Broad Etiologies:**\n1. **Chronic blood loss (commonest in adults):** GI bleeding (peptic ulcer, colon carcinoma, **hookworm** in India), menorrhagia/heavy menstrual bleeding.\n2. **Increased demand:** Pregnancy, lactation, infancy, adolescence.\n3. **Decreased intake:** Poor diet (predominant in infants/toddlers).\n4. **Impaired absorption:** Celiac disease, post-gastrectomy, achlorhydria, *H. pylori* gastritis.",
      },
      {
        sectionKey: "clinical-features",
        heading: "2. Clinical Features",
        contentMd:
          "- **General anaemia features:** Fatigue, pallor, exertional dyspnoea, palpitations.\n- **Epithelial / Iron-specific signs:** **Koilonychia** (spoon-shaped nails), angular stomatitis, cheilosis, atrophic glossitis (smooth tongue), **pica** (geophagia/pagophagia).\n- **Plummer-Vinson (Paterson-Kelly) syndrome:** Triad of **IDA + dysphagia (post-cricoid oesophageal web) + atrophic glossitis** (risk factor for squamous cell carcinoma).",
      },
      {
        sectionKey: "investigations",
        heading: "3. Laboratory Investigations & Smear",
        contentMd:
          "- **RBC Indices:** Low **Hb**, low **MCV (<80 fL)**, low **MCH**, low **MCHC**, **raised RDW** (anisocytosis).\n- **Peripheral Blood Smear:** **Microcytic hypochromic RBCs** (central pallor >1/3 diameter), **anisopoikilocytosis**, **pencil/cigar cells**, occasional target cells.\n- **Bone Marrow:** Mild erythroid hyperplasia (micronormoblasts with ragged cytoplasm) and **absent stainable iron on Prussian blue (Perls') stain** (gold standard).\n\n| Parameter | Iron Deficiency Anaemia | Anaemia of Chronic Disease | Thalassaemia Trait |\n| --- | --- | --- | --- |\n| MCV | Decreased | Normal or ↓ | Markedly ↓ |\n| **RDW** | **Increased** | Normal | Normal |\n| **Serum Ferritin** | **Markedly ↓** | Normal or ↑ | Normal or ↑ |\n| Serum Iron | ↓ | ↓ | Normal/↑ |\n| **TIBC** | **Increased** | ↓ | Normal |\n| Transferrin Sat % | Markedly ↓ (<15%) | ↓ or normal | Normal/↑ |",
      },
      {
        sectionKey: "exam-note",
        heading: "4. Cross-Subject Note",
        contentMd:
          "Connects directly with **Pharmacology** (*Drugs for Iron Deficiency Anaemia — oral ferrous salts, parenteral iron, acute iron poisoning*) and **Microbiology** (*Hookworm infestation* as a major cause of chronic GI blood loss).",
      },
    ],
    mcqs: [
      {
        stem: "Which laboratory pattern best distinguishes Iron Deficiency Anaemia from Anaemia of Chronic Disease?",
        difficulty: "FOUNDATION",
        explanation:
          "IDA shows low serum ferritin and elevated TIBC (liver makes more transferrin to scavenge scarce iron), whereas anaemia of chronic disease shows normal/elevated ferritin (acute-phase reactant) and low TIBC.",
        options: [
          { label: "A", text: "Elevated ferritin and low TIBC", isCorrect: false, explanation: "Characteristic of anaemia of chronic disease." },
          { label: "B", text: "Low ferritin and elevated TIBC", isCorrect: true, explanation: "Correct: diagnostic hallmark of depleted iron stores." },
          { label: "C", text: "Normal RDW and elevated serum iron", isCorrect: false, explanation: "IDA has elevated RDW and low serum iron." },
          { label: "D", text: "Increased HbA2 on electrophoresis", isCorrect: false, explanation: "Characteristic of beta-thalassaemia trait." },
        ],
      },
      {
        stem: "Which bone marrow stain is the gold standard to demonstrate absent iron stores in IDA?",
        difficulty: "FOUNDATION",
        explanation: "Perls' Prussian blue stain demonstrates haemosiderin iron in marrow macrophages; absent blue staining confirms depleted iron stores.",
        options: [
          { label: "A", text: "Congo red", isCorrect: false, explanation: "Used for amyloidosis." },
          { label: "B", text: "Perls' Prussian blue", isCorrect: true, explanation: "Correct: detects ferric iron/haemosiderin in marrow stores." },
          { label: "C", text: "Periodic acid-Schiff (PAS)", isCorrect: false, explanation: "Stains glycogen/mucopolysaccharides." },
          { label: "D", text: "Reticulin stain", isCorrect: false, explanation: "Demonstrates marrow fibrosis." },
        ],
      },
    ],
    saq: {
      stem: "Enumerate the causes, peripheral smear findings, and iron profile of Iron Deficiency Anaemia (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Causes: Chronic blood loss (GI bleed, hookworm, menorrhagia), increased demand (pregnancy), poor intake, malabsorption.\nSmear: Microcytic hypochromic RBCs (central pallor >1/3), anisopoikilocytosis, pencil cells, ↑RDW.\nIron profile: ↓Ferritin, ↓Serum Iron, ↑TIBC, ↓Transferrin saturation (<15%).\nMarrow: Absent iron on Perls' Prussian blue stain.",
    },
    flashcards: [
      { front: "Triad of Plummer-Vinson syndrome?", back: "Iron deficiency anaemia + Dysphagia (post-cricoid oesophageal web) + Atrophic glossitis." },
      { front: "Classic IDA iron profile (Ferritin / TIBC / RDW)?", back: "Low Ferritin · High TIBC · High RDW · Low Serum Iron · Low Transferrin Saturation." },
    ],
  },
  {
    subject: "PATHOLOGY",
    topicSlug: "megaloblastic-anemia-causes-c-f-investigations",
    summary:
      "Impaired DNA synthesis causing nuclear-cytoplasmic asynchrony due to Vitamin B12 or Folate deficiency: causes, clinical differences, smear, and lab diagnosis.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "pathogenesis",
        heading: "1. Definition & Pathogenesis",
        contentMd:
          "**Megaloblastic anaemia** is a macrocytic anaemia caused by impaired **DNA synthesis** (delayed nuclear maturation while RNA/cytoplasmic maturation continues), resulting in **nuclear-cytoplasmic asynchrony** and ineffective erythropoiesis.\n\n- **Vitamin B12 (cobalamin):** Required for *methionine synthase* (converting homocysteine → methionine, regenerating THF) and *methylmalonyl-CoA mutase*.\n- **Folate (B9):** Supplies tetrahydrofolate (THF) for thymidylate/purine synthesis.\n- **Key trap:** Giving **folate alone** in B12 deficiency improves the blood count but **worsens neurological damage** (methyl-folate trap).",
      },
      {
        sectionKey: "causes",
        heading: "2. Major Causes (B12 vs Folate)",
        contentMd:
          "| Feature | Vitamin B12 Deficiency | Folate Deficiency |\n| --- | --- | --- |\n| Body stores | Large (3–5 years) | Small (3–4 months) |\n| Common causes | **Pernicious anaemia** (anti-IF / anti-parietal Ab), strict vegan diet, ileal resection, *Diphyllobothrium latum* | Poor dietary intake, pregnancy, alcoholism, malabsorption, methotrexate, phenytoin |\n| **Neurological signs** | **Present** (Subacute Combined Degeneration: posterior + lateral columns) | **Absent** |\n| **Serum Homocysteine** | **Elevated** | **Elevated** |\n| **Serum Methylmalonic Acid (MMA)** | **Elevated** | **Normal** |",
      },
      {
        sectionKey: "investigations",
        heading: "3. Peripheral Smear & Bone Marrow Findings",
        contentMd:
          "- **CBC:** Pancytopenia (in severe disease), **MCV > 100 fL** (often >110 fL), low **reticulocyte count** (ineffective erythropoiesis).\n- **Peripheral Blood Smear:** **Macro-ovalocytes**, **hypersegmented neutrophils** (≥5% with ≥5 lobes, or any neutrophil with ≥6 lobes — earliest morphological clue), Howell-Jolly bodies.\n- **Bone Marrow:** Markedly hypercellular, **megaloblasts** (large erythroblasts with open, sieve-like chromatin), **giant metamyelocytes** and band forms.\n- **Biochemistry:** Indirect hyperbilirubinaemia and **markedly elevated LDH** (intramedullary haemolysis).",
      },
    ],
    mcqs: [
      {
        stem: "Which biochemical test specifically distinguishes Vitamin B12 deficiency from isolated Folate deficiency?",
        difficulty: "FOUNDATION",
        explanation:
          "Both B12 and folate deficiencies elevate homocysteine, but only Vitamin B12 is a cofactor for methylmalonyl-CoA mutase — so elevated MMA is specific for B12 deficiency.",
        options: [
          { label: "A", text: "Serum homocysteine", isCorrect: false, explanation: "Elevated in both B12 and folate deficiency." },
          { label: "B", text: "Serum methylmalonic acid (MMA)", isCorrect: true, explanation: "Correct: elevated only in Vitamin B12 deficiency." },
          { label: "C", text: "Serum LDH", isCorrect: false, explanation: "Elevated in both due to ineffective erythropoiesis." },
          { label: "D", text: "MCV > 100 fL", isCorrect: false, explanation: "Macrocytosis occurs in both." },
        ],
      },
      {
        stem: "Which peripheral blood smear finding is the earliest and most classic clue to megaloblastic anaemia?",
        difficulty: "FOUNDATION",
        explanation: "Hypersegmented neutrophils (≥6 lobes or ≥5% with 5 lobes) appear early in megaloblastic maturation arrest.",
        options: [
          { label: "A", text: "Pencil cells", isCorrect: false, explanation: "Characteristic of iron deficiency anaemia." },
          { label: "B", text: "Hypersegmented neutrophils", isCorrect: true, explanation: "Correct: classic early clue to megaloblastic anaemia." },
          { label: "C", text: "Auer rods", isCorrect: false, explanation: "Seen in AML myeloblasts." },
          { label: "D", text: "Schistocytes", isCorrect: false, explanation: "Seen in microangiopathic haemolytic anaemia (DIC/TTP/HUS)." },
        ],
      },
    ],
    saq: {
      stem: "Compare Vitamin B12 and Folate deficiency with peripheral smear and biochemical findings of megaloblastic anaemia (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Pathogenesis: Impaired DNA synthesis → nuclear-cytoplasmic asynchrony.\nStores & causes: B12 (3–5 yr; pernicious anaemia, vegan, ileal disease) vs Folate (3–4 mo; diet, pregnancy, alcohol, methotrexate).\nKey difference: Neuropathy (SACD) and ↑MMA occur ONLY in B12 deficiency; homocysteine rises in both.\nSmear: Macro-ovalocytes + hypersegmented neutrophils (≥5 lobes).\nMarrow: Hypercellular, megaloblasts, giant metamyelocytes.",
    },
    flashcards: [
      { front: "Why must folate NOT be given alone in undiagnosed megaloblastic anaemia?", back: "It can correct the haematological anaemia while allowing irreversible B12-related neurological damage (subacute combined degeneration) to progress." },
      { front: "Two classic smear hallmarks of megaloblastic anaemia?", back: "Macro-ovalocytes and hypersegmented neutrophils (≥5% with ≥5 lobes or any with ≥6 lobes)." },
    ],
  },
];
