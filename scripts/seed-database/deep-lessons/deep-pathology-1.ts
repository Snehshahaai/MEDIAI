export interface DeepSectionSeed {
  heading: string;
  contentMd: string;
}

export interface DeepTopicUpgrade {
  slug: string;
  estimatedMinutes: number;
  summary: string;
  sections: DeepSectionSeed[];
}

export const DEEP_PATHOLOGY_BATCH1: DeepTopicUpgrade[] = [
  {
    slug: "vascular-events-cellular-events-of-acute-inflammation",
    estimatedMinutes: 35,
    summary:
      "Complete 7-mark Pathology essay covering haemodynamic vascular changes, mechanisms of increased vascular permeability, and the step-by-step leukocyte recruitment cascade, phagocytosis, and intracellular killing.",
    sections: [
      {
        heading: "1. Definition, Cardinal Signs & Overview",
        contentMd:
          "**Acute inflammation** is a rapid, protective vascular and cellular response of living vascularised tissue to injury (infection, trauma, toxins, necrosis, or immune reactions). Its purpose is to deliver plasma proteins (antibodies, complement, fibrinogen) and circulating leukocytes (predominantly **neutrophils**) to the site of injury to eliminate the offending agent and initiate repair.\n\nIt develops within minutes to hours and lasts hours to a few days. It classically manifests through **five cardinal signs**: *rubor* (redness from arteriolar dilation), *calor* (warmth from increased blood flow), *tumor* (swelling from protein-rich exudate), *dolor* (pain from bradykinin, PGE₂, and pressure on nerve endings), and *functio laesa* (loss of function, added by Virchow).",
      },
      {
        heading: "2. Vascular Events (Haemodynamic & Permeability Changes)",
        contentMd:
          "### A. Changes in Vascular Flow & Calibre\n1. **Transient vasoconstriction:** An immediate, fleeting neurogenic/chemical arteriolar constriction lasting only a few seconds (most marked in mild injuries).\n2. **Persistent arteriolar vasodilation:** Driven principally by **histamine** and **nitric oxide (NO)** acting on vascular smooth muscle. Opening of new capillary beds increases local microvascular blood flow, producing redness (*rubor*) and warmth (*calor*).\n3. **Slowing of circulation & stasis:** Outpouring of protein-rich fluid into the extravascular space concentrates red blood cells inside small vessels, raising blood viscosity and slowing blood flow (**stasis**). Microscopically, vessels appear engorged with tightly packed RBCs. Stasis permits circulating leukocytes (especially neutrophils) to leave the central axial stream and accumulate along the endothelial surface (**margination**).\n\n### B. Mechanisms of Increased Vascular Permeability\nThe hallmark of acute inflammation is leakage of a **protein-rich exudate** (specific gravity >1.020, protein >3 g/dL, high LDH) into the interstitium, unlike a protein-poor transudate (caused purely by hydrostatic/oncotic imbalance).\n\n| Mechanism | Mediators / Cause | Vessels Affected | Onset & Duration | Classic Example |\n| :--- | :--- | :--- | :--- | :--- |\n| **Endothelial cell contraction** | Histamine, bradykinin, leukotrienes, substance P | **Post-capillary venules** | Immediate transient (15–30 min) | Mild allergic/wheal-flare reaction |\n| **Direct endothelial injury** | Burns, severe bacterial toxins, lytic infections | Arterioles, capillaries & venules | Immediate sustained (hours–days) | Severe thermal burns, necrotising infection |\n| **Delayed prolonged leakage** | Mild–moderate thermal injury, UV/X-ray radiation | Venules & capillaries | Delayed (2–12 hrs), lasts days | Sunburn, late radiation injury |\n| **Leukocyte-mediated injury** | ROS & lysosomal enzymes from adherent neutrophils | Mainly venules & pulmonary capillaries | Late/sustained | ARDS, acute glomerulonephritis |\n| **Increased transcytosis** | VEGF, histamine (vesiculo-vacuolar organelles) | Venules | Variable | Tumour angiogenesis & chronic leak |\n\n### C. Starling's Forces & Lymphatic Response\nIncreased capillary hydrostatic pressure coupled with loss of plasma oncotic pressure drives exudation. Lymphatic flow increases markedly to drain oedema fluid, cellular debris, and microbes toward regional lymph nodes — which may develop **lymphangitis** (red streaks) and painful **lymphadenitis** (reactive follicular hyperplasia).",
      },
      {
        heading: "3. Cellular Events I — Leukocyte Recruitment Cascade",
        contentMd:
          "Following stasis, neutrophils move from the lumen into the extravascular tissue through an ordered five-step sequence (**M-R-A-T-C-P**):\n\n1. **Margination:** As blood slows, bulky RBCs stay centrally and push smaller leukocytes peripherally toward the vessel wall.\n2. **Rolling:** Cytokines (IL-1, TNF-α) and histamine induce **P-selectin** (mobilised rapidly from Weibel-Palade bodies) and **E-selectin** (synthesised transcriptionally) on endothelium. These bind weakly and reversibly to **sialyl-Lewis X** modified glycoproteins on neutrophils, causing them to tumble along the vessel lining.\n3. **Firm Adhesion (Pavementing):** Chemokines activate neutrophil **integrins** (LFA-1 [CD11a/CD18], Mac-1 [CD11b/CD18], VLA-4) from low-affinity to high-affinity state. These bind tightly to endothelial immunoglobulin-family ligands (**ICAM-1** and **VCAM-1**), arresting rolling leukocytes flat against the endothelium.\n4. **Transmigration (Diapedesis):** Neutrophils squeeze through inter-endothelial junctions of post-capillary venules, guided by homophilic **PECAM-1 (CD31)** interactions, then secrete collagenase to cross the basement membrane. *Neutrophils dominate the first 6–24 hours; monocytes/macrophages replace them at 24–48 hours* (longer lifespan, ongoing chemokine shift).\n5. **Chemotaxis:** Once extravascular, leukocytes migrate directionally along a concentration gradient of chemoattractants — exogenous (**bacterial f-Met peptides**) and endogenous (**C5a, LTB₄, IL-8/CXCL8**). Binding GPCRs activates phospholipase C → intracellular Ca²⁺ surge → actin polymerisation forming leading pseudopods.",
      },
      {
        heading: "4. Cellular Events II — Phagocytosis & Intracellular Killing",
        contentMd:
          "Phagocytosis consists of three coordinated steps:\n\n### 1. Recognition & Attachment (Opsonisation)\nCoating microbes with **opsonins** vastly enhances phagocyte attachment:\n- **IgG Fc fragment** (recognised by neutrophil/macrophage FcγRI).\n- **C3b / iC3b complement fragment** (recognised by CR1/CR3 receptors).\n- **Collectins** (mannose-binding lectin [MBL], surfactant proteins).\n\n### 2. Engulfment\nPseudopods flow around the opsonised particle and fuse to form an internal **phagosome**, which then merges with cytoplasmic lysosomal granules creating a **phagolysosome** (degranulation).\n\n### 3. Killing & Degradation\n- **Oxygen-Dependent Mechanism (Respiratory Burst — most potent):** NADPH oxidase converts O₂ into superoxide anion (**O₂⁻•**), dismutated to **H₂O₂**. Inside azurophilic granules, **myeloperoxidase (MPO)** converts H₂O₂ + Cl⁻ into **hypochlorous acid (HOCl•)** — the most powerful bactericidal free radical inside neutrophils. Reactive nitrogen species (**NO + O₂⁻• → peroxynitrite**) add further killing power.\n- **Oxygen-Independent Mechanism:** Lysozyme (cleaves peptidoglycan), lactoferrin (chelates iron), major basic protein (MBP, helminths), defensins, and bactericidal permeability-increasing protein (BPI).",
      },
      {
        heading: "5. Defects in Leukocyte Function & Clinical Correlations",
        contentMd:
          "| Disorder | Molecular Defect | Impaired Step | Clinical Hallmark |\n| :--- | :--- | :--- | :--- |\n| **LAD-1** | Defective **CD18** (β₂-integrin) | Firm adhesion | Delayed umbilical cord separation, **no pus**, marked neutrophilia |\n| **LAD-2** | Defective fucose metabolism (no sialyl-Lewis X) | Rolling | Recurrent infections + short stature + developmental delay |\n| **Chronic Granulomatous Disease (CGD)** | Defective **NADPH oxidase** | Respiratory burst / H₂O₂ | Recurrent **catalase-positive** bacterial/fungal granulomas (*S. aureus*, *Aspergillus*); **abnormal NBT / DHR test** |\n| **Chédiak-Higashi Syndrome** | *LYST* mutation (microtubule assembly) | Phagolysosome fusion | Giant lysosomal granules, albinism, neuropathy, recurrent pyogenic infections |\n| **MPO Deficiency** | Absent myeloperoxidase | HOCl generation | Mild/asymptomatic; occasional *Candida* susceptibility |",
      },
      {
        heading: "6. 7-Mark University Exam Answer Blueprint",
        contentMd:
          "Structure a full-scoring **7-mark Pathology answer** cleanly as follows:\n- **Brief definition + 5 cardinal signs** (1 mark)\n- **Vascular events:** Vasodilation → stasis → permeability table (especially immediate transient vs immediate sustained vs delayed prolonged) (2 marks)\n- **Cellular recruitment diagram/flow:** Margination → Rolling (Selectins) → Adhesion (Integrins–ICAM-1) → Diapedesis (PECAM-1) → Chemotaxis (C5a, LTB₄, IL-8) (2 marks)\n- **Phagocytosis & Oxygen-dependent (MPO–H₂O₂–halide) vs O₂-independent killing** (1.5 marks)\n- **One clinical correlation table line** (e.g., LAD-1 vs CGD + 6–24 hr neutrophil vs 24–48 hr monocyte shift) (0.5 mark)\n\n> **Examiner tip:** Always underline **post-capillary venules** (primary site of permeability & transmigration) and the exact sequence **neutrophils (6–24 hr) → macrophages (24–48 hr)** — exceptions include *Pseudomonas* (persistent neutrophils), viral infections (lymphocytes), and allergies/helminths (eosinophils).",
      },
    ],
  },
  {
    slug: "shock-types-pathogenesis-complication",
    estimatedMinutes: 35,
    summary:
      "Comprehensive 7-mark Pathology essay on classification of shock, cellular pathogenesis of septic shock, the three progressive stages, and multi-organ morphological changes.",
    sections: [
      {
        heading: "1. Definition & Classification of Shock",
        contentMd:
          "**Shock** is a state of systemic cellular and tissue hypoperfusion caused by reduced cardiac output or reduced effective circulating blood volume, resulting in impaired oxygen delivery, anaerobic glycolysis (lactic acidosis), and progressive cell injury.\n\n| Type of Shock | Primary Mechanism | Common Examples | Key Haemodynamic Profile |\n| :--- | :--- | :--- | :--- |\n| **Cardiogenic** | Failure of myocardial pump | Acute MI, fatal arrhythmias, cardiac tamponade, massive PE | CO ↓↓, SVR ↑, JVP/PCWP ↑ |\n| **Hypovolaemic** | Loss of blood or plasma volume | Haemorrhage, severe burns, vomiting, cholera diarrhoea | CO ↓↓, SVR ↑, JVP/PCWP ↓ |\n| **Distributive (Septic / Anaphylactic / Neurogenic)** | Peripheral vasodilation & venous pooling | Gram-negative/positive sepsis, Type I IgE anaphylaxis, spinal cord trauma | Early septic CO ↑/normal, SVR ↓↓ (warm skin); Neurogenic = bradycardia + hypotension |\n| **Obstructive** | Extracardiac mechanical block | Tension pneumothorax, massive PE, tamponade | CO ↓↓, JVP ↑ |",
      },
      {
        heading: "2. Pathogenesis of Septic Shock (High-Yield 7-Mark Core)",
        contentMd:
          "Septic shock carries the highest mortality among shock syndromes and is driven by a dysregulated host immune response to **LPS (endotoxin)** in Gram-negative bacteria, **peptidoglycan/LTA/exotoxins** in Gram-positive bacteria, or fungal β-glucans.\n\n1. **Innate Immune Activation:** PAMPs bind **TLR-4** (via CD14/MD-2) on macrophages, neutrophils, and endothelium → NF-κB activation → massive release of **TNF-α, IL-1, IL-6, IL-12, and HMGB-1**.\n2. **Endothelial Activation & Capillary Leak:** Cytokines flip endothelium from antithrombotic to prothrombotic (↑ tissue factor, ↑ PAI-1, ↓ thrombomodulin & protein C). Tight junctions loosen → widespread oedema and exudative capillary leak.\n3. **Vasodilation & Hypotension:** Inducible nitric oxide synthase (**iNOS**) produces excess **NO**, causing profound systemic vasodilation, refractory hypotension, and maldistribution of blood flow.\n4. **Coagulation Cascade & DIC:** Widespread endothelial injury + tissue factor triggers **disseminated intravascular coagulation (DIC)** — consuming platelets and clotting factors while obstructing microcirculation with fibrin microthrombi.\n5. **Metabolic & Mitochondrial Failure:** Stress hormones (cortisol, catecholamines, glucagon) trigger insulin resistance and hyperglycaemia. Hypoxia + TNF-α/NO damage mitochondria → **lactic acidosis**, myocardial depression, and **Multiple Organ Dysfunction Syndrome (MODS)**.",
      },
      {
        heading: "3. Three Classic Stages of Shock",
        contentMd:
          "1. **Non-Progressive (Compensated) Stage:** Neurohumoral reflexes preserve perfusion to vital organs (brain, heart). Baroreceptor firing activates sympathetic outflow, RAAS, and ADH release → **tachycardia, peripheral vasoconstriction** (cool, clammy skin — except early warm septic shock), and renal salt/water conservation (**oliguria**).\n2. **Progressive (Decompensated) Stage:** Persistent hypoperfusion causes a shift from aerobic to **anaerobic glycolysis** → severe **lactic acidosis**, arteriolar dilation, blood pooling in capillary beds, endothelial injury, **DIC**, and progressive vital organ failure (falling urine output, confusion).\n3. **Irreversible Stage:** Severe lysosomal leakage, ATP depletion, and irreversible mitochondrial/membrane injury occur. Even if blood pressure and volume are restored aggressively, survival is rare due to myocardial failure, gut bacterial translocation (ischaemic mucosa), acute tubular necrosis, and refractory DIC.",
      },
      {
        heading: "4. Morphological Changes in Target Organs (Complications)",
        contentMd:
          "- **Brain:** Ischaemic encephalopathy — watershed-zone infarcts; red shrunken neurons with pyknotic nuclei (especially **Purkinje cells** of cerebellum and **hippocampal CA1** pyramidal neurons).\n- **Heart:** Subendocardial haemorrhage and contraction band necrosis.\n- **Lungs ('Shock Lung' / ARDS):** Heavy, firm, airless lungs showing diffuse alveolar damage (DAD) with **hyaline membranes** lining alveolar ducts (prominent in septic shock, less in pure hypovolaemic shock).\n- **Kidneys:** **Acute Tubular Necrosis (ATN)** — patchy necrosis of proximal tubular epithelium, muddy brown granular casts, interstitial oedema → oliguria/anuria and hyperkalaemia.\n- **Adrenals:** Cortical lipid depletion; severe meningococcaemia causes bilateral massive adrenal haemorrhage (**Waterhouse-Friderichsen syndrome**).\n- **GIT & Liver:** Patchy mucosal haemorrhagic gastroenteropathy (stress ulcers); hepatic centrilobular (zone 3) necrosis and fatty change ('nutmeg/shock liver').",
      },
      {
        heading: "5. Clinical Features & Laboratory Findings",
        contentMd:
          "- **Early Septic ('Warm') Shock:** Fever/rigors, warm flushed extremities, bounding pulses, wide pulse pressure, tachypnoea, tachycardia.\n- **Hypovolaemic / Late ('Cold') Shock:** Cool clammy skin, weak thready pulse, prolonged capillary refill (>3 sec), hypotension (SBP <90 mmHg or MAP <65 mmHg), oliguria (<0.5 mL/kg/hr), altered sensorium.\n- **Key Lab Markers:** **Serum lactate >2 mmol/L** (poor prognosis >4 mmol/L), metabolic acidosis (low pH/HCO₃⁻, raised anion gap), elevated procalcitonin (sepsis), raised creatinine/BUN, prolonged PT/aPTT + low platelets + raised D-dimer (DIC), elevated troponin (demand ischaemia).",
      },
      {
        heading: "6. 7-Mark Exam Checklist",
        contentMd:
          "- Definition + 4-type classification table (1.5 marks)\n- Septic shock pathogenesis flowchart: PAMPs → TLR4 → TNF-α/IL-1/NO/TF → Vasodilation + Capillary leak + DIC + MODS (2 marks)\n- Three stages (Compensated, Progressive, Irreversible) with compensatory mechanisms (1.5 marks)\n- Organ morphology & complications (ATN, ARDS/hyaline membrane, Waterhouse-Friderichsen, centrilobular liver necrosis, ischaemic encephalopathy) (2 marks)",
      },
    ],
  },
  {
    slug: "iron-deficiency-anemia-causes-c-f-investigations",
    estimatedMinutes: 30,
    summary:
      "Full 7-mark Haematology essay on iron metabolism, causes, clinical features (Plummer-Vinson), peripheral smear morphology, iron studies, and differential diagnosis of microcytic anaemia.",
    sections: [
      {
        heading: "1. Definition & Normal Iron Metabolism",
        contentMd:
          "**Iron deficiency anaemia (IDA)** is the most common nutritional deficiency worldwide and the leading cause of **microcytic hypochromic anaemia** resulting from depletion of body iron stores, impaired erythropoiesis, and reduced haemoglobin synthesis.\n\nTotal body iron in an adult is ~3.5–4 g (~65% in haemoglobin, ~25% stored as **ferritin/haemosiderin** in macrophages of liver, spleen, and bone marrow, ~5% in myoglobin/enzymes). **Dietary absorption** occurs predominantly in the **duodenum and proximal jejunum** via DMT-1 (ferrous Fe²⁺, aided by vitamin C and gastric acid) and exits enterocytes via **ferroportin**. Hepatic hormone **hepcidin** blocks ferroportin — hepcidin falls in iron deficiency (increasing absorption) and rises in chronic inflammation (trapping iron inside stores).",
      },
      {
        heading: "2. Aetiology (Four Classical Mechanisms)",
        contentMd:
          "1. **Chronic Blood Loss (most common in adults):**\n   - *GIT:* Peptic ulcer, hookworm infestation (*Ancylostoma/Necator* — very common in India), haemorrhoids, colonic carcinoma (always rule out in elderly males/postmenopausal females!), NSAID-induced gastritis.\n   - *Genitourinary:* Menorrhagia, uterine fibroids, dysfunctional uterine bleeding.\n2. **Increased Demand:** Growth spurts (infancy, adolescence), pregnancy, lactation.\n3. **Inadequate Intake:** Purely vegetarian low-bioavailability diet (phytates/tannins block absorption), prolonged milk-only infant feeding.\n4. **Malabsorption:** Coeliac disease, post-gastrectomy/achlorhydria (H. pylori, chronic PPI use), bariatric surgery.",
      },
      {
        heading: "3. Clinical Features & Plummer-Vinson Syndrome",
        contentMd:
          "- **General Anaemia Symptoms:** Fatigue, exertional dyspnoea, palpitations, pallor of conjunctiva/palms/nail beds, systolic ejection flow murmur, angular cheilitis/stomatitis.\n- **Specific Epithelial Signs of Iron Deficiency:**\n  - **Koilonychia** (spoon-shaped, brittle, concave fingernails).\n  - **Atrophic glossitis** (smooth, bald, beefy-red tongue due to papillae loss).\n  - **Pica** (craving for non-nutritive items such as ice [*pagophagia*], clay [*geophagia*], or starch).\n  - **Plummer-Vinson (Paterson-Kelly) Syndrome:** Classic triad of **iron deficiency anaemia + post-cricoid oesophageal web + dysphagia** (premalignant risk for post-cricoid squamous cell carcinoma!).",
      },
      {
        heading: "4. Laboratory Investigations (Gold-Standard Panel)",
        contentMd:
          "- **CBC & RBC Indices:** Decreased Hb, PCV, **MCV (<80 fL)**, **MCH (<27 pg)**, **MCHC (<32 g/dL)**, and **markedly increased RDW (>15%)** (anisocytosis). Mentzer index (MCV / RBC count) is **>13**. Mild reactive thrombocytosis is common.\n- **Peripheral Blood Smear:** **Microcytic hypochromic RBCs** (central pallor >1/3 cell diameter), marked **anisopoikilocytosis**, elongated **pencil / cigar cells**, occasional target cells, reduced reticulocyte count (hypoproliferative).\n- **Iron Profile:**\n  - **Serum Ferritin: ↓↓ (<15–30 ng/mL)** — *single most sensitive and specific biochemical test!* (Acute-phase reactant: interpret cautiously if infection/CRP is raised.)\n  - **Serum Iron:** ↓\n  - **TIBC (Transferrin):** ↑↑ (compensatory rise)\n  - **Transferrin Saturation (Fe/TIBC):** ↓↓ (<15%)\n  - **Soluble Transferrin Receptor (sTfR):** ↑\n- **Bone Marrow (Gold Standard — rarely needed):** Erythroid hyperplasia with ragged, poorly haemoglobinised normoblasts ('micronormoblasts'). **Perls' Prussian blue stain shows ABSENT stainable iron stores** in macrophages (0/6 grade) and zero sideroblasts.",
      },
      {
        heading: "5. Differential Diagnosis of Microcytic Hypochromic Anaemia",
        contentMd:
          "| Feature | Iron Deficiency Anaemia | Anaemia of Chronic Disease | β-Thalassaemia Trait | Sideroblastic Anaemia |\n| :--- | :--- | :--- | :--- | :--- |\n| **Serum Ferritin** | **↓↓** | **↑ / Normal** | Normal / ↑ | ↑↑ |\n| **Serum Iron** | ↓ | ↓ | Normal | ↑↑ |\n| **TIBC** | **↑↑** | **↓** | Normal | Normal / ↓ |\n| **RDW** | **↑↑ (>15%)** | Normal | Normal | ↑ (dimorphic) |\n| **Mentzer Index** | **>13** | >13 | **<13** | Variable |\n| **Special Clue** | Pencil cells, absent marrow iron | High hepcidin, trapped iron | Target cells, **HbA₂ >3.5%** | **Ringed sideroblasts** |",
      },
      {
        heading: "6. 7-Mark University Exam Blueprint",
        contentMd:
          "- Define IDA + hepcidin/ferroportin absorption note (1 mark)\n- List 4 aetiological groups with Indian clinical examples (hookworm, menorrhagia, occult GI malignancy) (1.5 marks)\n- Specific epithelial signs + Plummer-Vinson triad (1 mark)\n- CBC + PBS (pencil cells, high RDW) + complete iron panel + Perls' Prussian blue marrow finding (2 marks)\n- Microcytic anaemia differential diagnosis table (1.5 marks)",
      },
    ],
  },
  {
    slug: "megaloblastic-anemia-causes-c-f-investigations",
    estimatedMinutes: 30,
    summary:
      "Full 7-mark Haematology essay on Vitamin B12 & Folate pathophysiology, megaloblastic vs macrocytic differentiation, neurological features, PBS/marrow morphology, and biochemical markers (MMA vs Homocysteine).",
    sections: [
      {
        heading: "1. Definition & Biochemical Pathogenesis",
        contentMd:
          "**Megaloblastic anaemia** is a distinct subset of **macrocytic anaemia (MCV >100 fL)** characterised by **impaired DNA synthesis** with preserved RNA/cytoplasmic synthesis (**nuclear-cytoplasmic asynchrony**). As a result, rapidly dividing erythroid precursors grow abnormally large (*megaloblasts*), undergo **ineffective erythropoiesis** (intramedullary apoptosis → mild indirect hyperbilirubinaemia + markedly raised LDH), and produce pancytopenia in severe cases.\n\n- **Vitamin B₁₂ (Cobalamin):** Essential cofactor for (1) **Methionine synthase** (converts homocysteine → methionine, regenerating tetrahydrofolate [THF] — *'folate trap'* if B₁₂ is low) and (2) **Methylmalonyl-CoA mutase** (converts methylmalonyl-CoA → succinyl-CoA; deficiency causes **odd-chain fatty acid myelin injury → neuropathy**).\n- **Folate (Vitamin B₉):** Provides one-carbon units needed for thymidylate and purine DNA synthesis. It does **NOT** participate in myelin metabolism, so pure folate deficiency causes **zero neuropathy**.",
      },
      {
        heading: "2. Aetiology of Vitamin B₁₂ vs Folate Deficiency",
        contentMd:
          "- **Vitamin B₁₂ Deficiency (liver stores last 3–5 years!):**\n  1. *Decreased intake:* Strict vegan diet.\n  2. *Gastric causes:* **Pernicious anaemia** (autoimmune anti-parietal cell / anti-intrinsic factor antibodies → chronic atrophic gastritis + achlorhydria), gastrectomy.\n  3. *Ileal malabsorption (terminal ileum):* Crohn disease, ileal resection, tropical sprue, ***Diphyllobothrium latum*** (fish tapeworm).\n  4. *Pancreatic/drug causes:* Chronic pancreatitis, long-term metformin, PPIs, nitrous oxide exposure.\n- **Folate Deficiency (stores last only 3–4 months!):**\n  1. *Decreased intake:* Alcoholism, poor vegetable intake, overcooking.\n  2. *Increased demand:* Pregnancy (neural tube defects!), haemolytic anaemia, psoriasis, malignancy.\n  3. *Malabsorption / Antagonists:* Coeliac disease, jejunal resection, **methotrexate, trimethoprim, phenytoin**.",
      },
      {
        heading: "3. Clinical Features & Neurological Distinction",
        contentMd:
          "- **Shared Features:** Progressive anaemia symptoms, mild lemon-yellow icterus (ineffective erythropoiesis), beefy-red painful tongue (**Hunter's glossitis**), hyperpigmentation of knuckles (classic Indian presentation!).\n- **Unique to Vitamin B₁₂ Deficiency — Subacute Combined Degeneration (SCD) of Spinal Cord:** Demyelination affects **dorsal columns** (loss of vibration & joint position sense → sensory ataxia, positive Romberg sign) and **lateral corticospinal tracts** (spasticity, brisk reflexes, extensor Babinski sign), plus peripheral stocking-glove paraesthesia and dementia/psychosis.\n- **Therapeutic Trap:** Treating B₁₂ deficiency empirically with **folic acid alone** corrects the anaemia temporarily while allowing **irreversible neurological degeneration** to progress!",
      },
      {
        heading: "4. Laboratory Investigations & Diagnostic Panel",
        contentMd:
          "- **CBC:** ↓ Hb, **↑↑ MCV (often 110–130 fL)**, low reticulocyte count, often leukopenia + thrombocytopenia (**pancytopenia**).\n- **Peripheral Blood Smear (Pathognomonic!):**\n  - **Macro-ovalocytes** (large egg-shaped RBCs without central pallor).\n  - **Hypersegmented neutrophils** (**≥1 neutrophil with ≥6 lobes OR >5% with 5 lobes**) — *earliest morphological clue!*\n  - Howell-Jolly bodies, basophilic stippling, teardrop cells.\n- **Bone Marrow:** Hypercellular with **megaloblastic erythroid hyperplasia** (large oval erythroblasts with open sieve-like 'lacy' chromatin despite abundant pink cytoplasm) + **giant metamyelocytes / band forms**.\n- **Biochemical Markers:** **Serum Homocysteine ↑** in BOTH B₁₂ & Folate deficiency; **Methylmalonic Acid (MMA) ↑ ONLY in Vitamin B₁₂ deficiency!** Also markedly **↑↑ LDH** and mildly ↑ indirect bilirubin.\n- **Autoimmune Testing (Pernicious Anaemia):** Anti-intrinsic factor antibody (highly specific), anti-parietal cell antibody (more sensitive), ↑ fasting serum gastrin.",
      },
      {
        heading: "5. Megaloblastic vs Non-Megaloblastic Macrocytosis",
        contentMd:
          "| Parameter | Megaloblastic (B₁₂ / Folate) | Non-Megaloblastic (Alcohol, Liver, Hypothyroid) |\n| :--- | :--- | :--- |\n| **RBC Shape** | **Macro-ovalocytes** | Round macrocytes / target cells |\n| **Hypersegmented Neutrophils** | **Present (≥6 lobes)** | Absent |\n| **MCV Range** | Often **>110–115 fL** | Usually **100–110 fL** |\n| **Bone Marrow** | Megaloblasts + giant metamyelocytes | Normoblastic |\n| **Serum LDH / Bilirubin** | Markedly raised | Normal / liver-driven |",
      },
      {
        heading: "6. 7-Mark Exam Checklist",
        contentMd:
          "- Definition + nuclear-cytoplasmic asynchrony + ineffective erythropoiesis (1.5 marks)\n- B₁₂ vs Folate biochemical roles & causes including Pernicious Anaemia (1.5 marks)\n- Subacute combined degeneration of cord + folic acid trap (1 mark)\n- PBS (macro-ovalocytes + hypersegmented neutrophils) + marrow (sieve-like chromatin, giant metamyelocytes) (2 marks)\n- **MMA ↑ in B₁₂ only vs Homocysteine ↑ in both** (1 mark)",
      },
    ],
  },
];
