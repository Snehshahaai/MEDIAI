import type { Phase3LessonSeed } from "./types";

function makePharm(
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
    subject: "PHARMACOLOGY",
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
          explanation: idx === mcq1.correctIdx ? mcq1.explanation : "Incorrect — review the drug comparison above.",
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
          explanation: idx === mcq2.correctIdx ? mcq2.explanation : "Incorrect — review the clinical indication.",
        })),
      },
    ],
    saq: { stem: saqStem, modelAnswerOutline: saqOutline, marks: 5 },
    flashcards: flashcards.map(([front, back]) => ({ front, back })),
  };
}

export const ALL_2STAR_PHARM_B: Phase3LessonSeed[] = [
  makePharm(
    "neostigmine-v-s-physostigmine",
    "Physostigmine (tertiary amine) crosses the BBB (antidote for central atropine toxicity & glaucoma); Neostigmine (quaternary) stays peripheral (myasthenia gravis & curare reversal).",
    10,
    [
      {
        key: "comparison",
        heading: "Side-by-Side Comparison",
        md: "| Feature | Physostigmine | Neostigmine |\n|---|---|---|\n| **Source / Chemistry** | Natural alkaloid; **tertiary amine** | Synthetic; **quaternary ammonium** |\n| **Crosses BBB?** | **YES** (CNS effects!) | **NO** (peripheral only!) |\n| **Oral absorption** | Good | Poor / variable |\n| **Direct NMJ effect** | None (AChE inhibition only) | **Direct nicotinic agonist + AChE inhibition** |\n| **Major clinical uses** | **Atropine / belladonna / TCA central toxicity**, acute glaucoma | **Myasthenia gravis**, **reversal of non-depolarising NMB**, **post-op ileus / atony** |",
      },
    ],
    {
      stem: "Which cholinesterase inhibitor crosses the blood–brain barrier to reverse central anticholinergic delirium from atropine poisoning?",
      explanation: "Physostigmine is an uncharged tertiary amine capable of crossing the BBB.",
      options: ["Neostigmine", "Pyridostigmine", "Physostigmine", "Edrophonium"],
      correctIdx: 2,
    },
    {
      stem: "Why is Neostigmine preferred over Physostigmine for reversing competitive neuromuscular blockade after surgery?",
      explanation: "Neostigmine cannot cross the BBB (avoids CNS toxicity) and exerts an added direct agonist effect on NMJ nicotinic receptors.",
      options: ["Crosses BBB rapidly", "Avoids CNS toxicity and has direct NMJ nicotinic action", "Inhibits muscarinic receptors directly", "Irreversibly binds AChE"],
      correctIdx: 1,
    },
    "Compare physostigmine and neostigmine with respect to chemical nature, CNS entry, mechanism, and therapeutic uses.",
    "Table covering amine type (tertiary vs quaternary), BBB crossing, oral bioavailability, direct NMJ action, and clinical uses (atropine toxicity/glaucoma vs myasthenia/curare reversal/ileus).",
    [
      ["Why is atropine co-administered with neostigmine during curare reversal?", "To block neostigmine's unwanted muscarinic effects (bradycardia, salivation, bronchospasm) while sparing NMJ nicotinic recovery."],
      ["Longer-acting oral quaternary alternative to neostigmine for maintenance myasthenia gravis?", "Pyridostigmine."],
    ]
  ),
  makePharm(
    "pharmacotherapy-of-h-pylori-infection",
    "H. pylori eradication uses multi-drug regimens (PPI + 2–3 antimicrobials for 14 days) to prevent peptic ulcer relapse and MALT lymphoma.",
    10,
    [
      {
        key: "regimens",
        heading: "Standard Eradication Regimens",
        md: "**Rationale:** Combination therapy overcomes rapid antibiotic resistance, raises gastric pH (PPI stabilises acid-labile antibiotics & boosts bacterial growth/susceptibility), and heals mucosal ulcers.\n\n- **Standard Triple Therapy (low-clarithromycin-resistance areas, 14 days):**\n  - **PPI** (omeprazole/pantoprazole BD) + **Clarithromycin** (500 mg BD) + **Amoxicillin** (1 g BD) *(substitute **Metronidazole** if penicillin-allergic)*.\n- **Bismuth Quadruple Therapy (preferred in high clarithromycin resistance, 14 days):**\n  - **PPI** + **Bismuth subsalicylate** + **Metronidazole** + **Tetracycline**.\n- **Follow-up confirmation:** Urea breath test or stool antigen ≥4 weeks after completion (stop PPI 2 weeks prior!).",
      },
    ],
    {
      stem: "Which agent is included in H. pylori eradication regimens primarily to elevate intragastric pH and enhance antibiotic stability and efficacy?",
      explanation: "PPIs suppress gastric acid, stabilising amoxicillin/clarithromycin and increasing bactericidal activity.",
      options: ["Bismuth", "Proton pump inhibitor (PPI)", "Sucralfate", "Loperamide"],
      correctIdx: 1,
    },
    {
      stem: "Which four drugs make up classic Bismuth Quadruple Therapy for H. pylori?",
      explanation: "PPI + Bismuth subsalicylate + Metronidazole + Tetracycline × 14 days.",
      options: ["PPI + Amoxicillin + Azithromycin + Sucralfate", "PPI + Bismuth + Metronidazole + Tetracycline", "H2 blocker + Ciprofloxacin + Clarithromycin + Antacid", "PPI + Vancomycin + Rifampin + Doxycycline"],
      correctIdx: 1,
    },
    "Outline the rationale and standard triple and bismuth quadruple regimens for H. pylori eradication.",
    "1. Rationale (prevent relapse/MALToma, suppress acid, overcome AMR).\n2. Triple therapy (PPI + clarithromycin + amoxicillin/metronidazole × 14 d).\n3. Bismuth quadruple therapy (PPI + bismuth + metronidazole + tetracycline × 14 d).\n4. Test of cure (urea breath/stool Ag).",
    [
      ["How does bismuth directly help eradicate H. pylori?", "Direct bactericidal mucosal action + cytoprotective coating."],
      ["Common harmless stool/tongue side effect of bismuth subsalicylate?", "Reversible blackening of the tongue and stool."],
    ]
  ),
  makePharm(
    "pharmacotherapy-of-mi",
    "Acute STEMI management balances urgent reperfusion (primary PCI or thrombolysis) with MONA-B/antiplatelet/anticoagulant/statin therapy to save myocardium and prevent remodelling.",
    12,
    [
      {
        key: "acute",
        heading: "Immediate Acute Management & Secondary Prevention",
        md: "1. **Antiplatelets (DAPT):** **Chewable Aspirin** (150–325 mg) + **P2Y₁₂ inhibitor** (**Ticagrelor / Prasugrel / Clopidogrel**).\n2. **Symptom relief:** **Sublingual/IV GTN** (avoid in RV MI, hypotension, PDE-5 use!) + **IV Morphine** (only for refractory pain) + **O₂** (only if **SpO₂ <90–94%**).\n3. **Anticoagulation:** **UFH / LMWH (enoxaparin) / Fondaparinux**.\n4. **Urgent Reperfusion (STEMI):** **Primary PCI** (<90–120 min) OR **Fibrinolysis** (Tenecteplase / Alteplase / Streptokinase <30 min if PCI delayed).\n5. **Mortality-Reducing Long-Term Therapy:** **High-intensity Statin** (atorvastatin 80 mg), **β-blocker** (metoprolol/carvedilol — avoid in acute cardiogenic shock!), **ACEi/ARB** (prevent remodelling!), **Aldosterone antagonist** (eplerenone if LVEF ≤40% + HF/DM).",
      },
    ],
    {
      stem: "In which clinical scenario is Glyceryl Trinitrate (GTN) contraindicated during Acute MI?",
      explanation: "Right ventricular MI is preload-dependent; venodilation from GTN precipitates severe hypotension/shock.",
      options: ["Hypertensive anterior STEMI", "Right ventricular infarction / recent sildenafil intake", "Sinus tachycardia", "Normal BP chest pain"],
      correctIdx: 1,
    },
    {
      stem: "Which drug class reduces post-MI ventricular remodelling and improves long-term survival?",
      explanation: "ACE inhibitors (or ARBs if intolerant) blunt angiotensin-II–mediated cardiac fibrosis and adverse LV remodelling.",
      options: ["Loop diuretics alone", "ACE inhibitors", "Short-acting nifedipine", "Digoxin"],
      correctIdx: 1,
    },
    "Outline the emergency pharmacotherapy of acute STEMI and four drug classes proven to reduce long-term post-MI mortality.",
    "1. Immediate: Aspirin + P2Y₁₂, GTN/O₂ if hypoxic/morphine, anticoagulant.\n2. Reperfusion: Primary PCI vs fibrinolytics (alteplase/tenecteplase/streptokinase).\n3. Mortality-lowering secondary prevention: Statin (atorvastatin 80 mg), β-blocker, ACEi/ARB, DAPT (plus eplerenone if EF≤40%).",
    [
      ["Why is routine high-flow oxygen avoided in normoxic acute MI patients?", "Hyperoxia causes coronary vasoconstriction and increased free-radical reperfusion injury."],
      ["Four main drugs giving long-term post-MI mortality benefit (ABCD-S)?", "Aspirin/DAPT, Beta-blocker, ACEi (renin-angiotensin), Statin."],
    ]
  ),
  makePharm(
    "physiological-antagonism",
    "Physiological (functional) antagonism occurs when two drugs produce opposite effects by acting on completely DIFFERENT receptors/pathways (e.g., Adrenaline vs Histamine in anaphylaxis).",
    8,
    [
      {
        key: "concept",
        heading: "Definition, Mechanism & Classic Examples",
        md: "**Definition:** Two agonists act on **two distinct receptor systems** in the same tissue/organ to produce **opposite physiological responses** that cancel each other out.\n\n- **Classic Examples:**\n  1. **Adrenaline (β₂ bronchodilation, α₁ vasoconstriction) vs Histamine (H₁ bronchospasm, vasodilation)** — basis of anaphylaxis treatment!\n  2. **Glucagon (↑blood glucose via hepatic glucagon receptor) vs Insulin (↓blood glucose via insulin receptor)**.\n  3. **Acetylcholine (M₃ pupil constriction) vs Adrenaline (α₁ pupil dilation)**.\n  4. **Prostacyclin (PGI₂ — vasodilation) vs Thromboxane A₂ (TXA₂ — vasoconstriction)**.\n- *Contrast:* **Chemical antagonism** (protamine + heparin), **Competitive receptor antagonism** (atropine vs ACh at same M receptor).",
      },
    ],
    {
      stem: "Reversal of histamine-induced bronchospasm by adrenaline represents which type of drug antagonism?",
      explanation: "Histamine contracts bronchi via H₁ receptors while adrenaline relaxes them via β₂ receptors — distinct receptors = physiological antagonism.",
      options: ["Competitive receptor antagonism", "Chemical antagonism", "Physiological (functional) antagonism", "Pharmacokinetic antagonism"],
      correctIdx: 2,
    },
    {
      stem: "Using protamine sulphate to neutralise heparin overdose is an example of:",
      explanation: "Positively charged protamine binds negatively charged heparin directly in solution — chemical antagonism (no receptor involved).",
      options: ["Physiological antagonism", "Chemical antagonism", "Non-competitive antagonism", "Pharmacodynamic tolerance"],
      correctIdx: 1,
    },
    "Define physiological antagonism and differentiate it from chemical and pharmacological (receptor) antagonism with two examples each.",
    "1. Physiological: opposite effects via different receptors (Adrenaline/Histamine, Insulin/Glucagon).\n2. Chemical: direct physical/chemical inactivation (Protamine/Heparin, BAL/heavy metals).\n3. Competitive receptor: same receptor binding site (Atropine/ACh, Naloxone/Morphine).",
    [
      ["Why is adrenaline superior to antihistamines alone in acute anaphylaxis?", "Adrenaline directly reverses bronchospasm, shock, and oedema via β₂/α₁ receptors (physiological antagonism) within minutes."],
      ["Example of physiological antagonism in blood glucose control?", "Glucagon vs Insulin."],
    ]
  ),
  makePharm(
    "plasma-protein-binding-clinical-importance",
    "Plasma protein binding (albumin for acidic, α₁-acid glycoprotein for basic drugs) acts as a reversible inactive drug reservoir — critical for warfarin, phenytoin, and hypoalbuminaemia.",
    10,
    [
      {
        key: "importance",
        heading: "Carrier Proteins & Clinical Significance",
        md: "- **Acidic drugs** → bind **Albumin** (warfarin, phenytoin, NSAIDs, sulphonamides, furosemide).\n- **Basic drugs** → bind **α₁-acid glycoprotein (AAG)** (lignocaine, propranolol, TCAs, quinidine).\n- **Only the FREE (unbound) fraction** is **pharmacologically active**, crosses membranes, undergoes metabolism, and is filtered by glomeruli!\n\n**Clinical Consequences:**\n1. **Prolonged duration of action** (slow release from albumin reservoir; ↓renal filtration).\n2. **Reduced Vd** (high PPB retains drug in plasma!).\n3. **Displacement drug interactions** (clinically important mainly for **narrow-TI, high-PPB, low-extraction drugs** — e.g., NSAIDs/sulphonamides displacing **warfarin/phenytoin**).\n4. **Hypoalbuminaemia** (cirrhosis, nephrotic syndrome, malnutrition) → **↑free active fraction** → toxicity risk! (e.g., **free phenytoin**!).\n5. **Kernicterus** in neonates (sulphonamides displace **bilirubin** from albumin!).",
      },
    ],
    {
      stem: "Which plasma protein predominantly binds acidic drugs such as warfarin, phenytoin, and NSAIDs?",
      explanation: "Human serum albumin primarily binds acidic/anionic drugs; α₁-acid glycoprotein binds basic drugs.",
      options: ["Albumin", "α₁-acid glycoprotein", "Transferrin", "Ceruloplasmin"],
      correctIdx: 0,
    },
    {
      stem: "Why should sulphonamides be avoided in neonates with unconjugated hyperbilirubinaemia?",
      explanation: "Sulphonamides displace bilirubin from albumin binding sites; free bilirubin crosses the immature BBB causing kernicterus.",
      options: ["Cause renal tubular acidosis", "Displace bilirubin from albumin → risk of kernicterus", "Induce hepatic failure directly", "Cause grey baby syndrome"],
      correctIdx: 1,
    },
    "Explain the clinical importance of plasma protein binding with reference to drug activity, Vd, hypoalbuminaemia, and displacement interactions.",
    "1. Albumin (acidic) vs α₁-acid glycoprotein (basic).\n2. Free fraction = active/diffusible/metabolised/filtered.\n3. Key consequences: duration/t½, small Vd, hypoalbuminaemia toxicity (phenytoin), displacement (warfarin/NSAIDs), neonatal kernicterus (sulphonamide–bilirubin).",
    [
      ["Why is displacement of a highly bound drug rarely dangerous alone unless clearance is also impaired?", "Newly displaced free drug diffuses into tissues and is rapidly cleared — only saturable/narrow-TI drugs (warfarin, phenytoin) show lasting spikes."],
      ["Which drug fraction is measured in standard serum total-drug assays vs actually active?", "Total assays measure bound + free; only the unbound (free) fraction exerts pharmacological action."],
    ]
  ),
  makePharm(
    "ptu-v-s-carbimazole",
    "Thionamides inhibit thyroid peroxidase (TPO): Methimazole/Carbimazole is preferred generally (once daily, less hepatotoxicity); PTU is preferred in 1st-trimester pregnancy & thyroid storm.",
    10,
    [
      {
        key: "comparison",
        heading: "Propylthiouracil (PTU) vs Carbimazole (→ Methimazole)",
        md: "| Feature | Carbimazole / Methimazole | Propylthiouracil (PTU) |\n|---|---|---|\n| **Mechanism** | Inhibits **TPO** (oxidation, organification, coupling) | Inhibits **TPO + peripheral T₄ → T₃ conversion (5'-deiodinase!)** |\n| **Dosing** | **Once daily** (longer duration!) | **2–3 times daily** (short t½) |\n| **1st-trimester pregnancy** | **AVOID** (aplasia cutis, choanal/oesophageal atresia) | **PREFERRED** (switch to carbimazole in 2nd trimester!) |\n| **Thyroid storm** | Alternative | **PREFERRED** (blocks T₄→T₃!) |\n| **Major toxicity** | **Agranulocytosis** (sore throat/fever!), mild rash | **Severe fulminant hepatotoxicity**, **agranulocytosis**, ANCA vasculitis |",
      },
    ],
    {
      stem: "Why is Propylthiouracil (PTU) preferred over Carbimazole in acute thyroid storm?",
      explanation: "In addition to inhibiting TPO hormone synthesis, PTU inhibits peripheral 5'-deiodinase conversion of T₄ to the more active T₃.",
      options: ["Once-daily dosing", "Also blocks peripheral T₄ → T₃ conversion", "Zero hepatotoxicity", "Directly destroys thyroid follicles"],
      correctIdx: 1,
    },
    {
      stem: "What urgent symptom requires immediate stoppage of carbimazole/PTU and a STAT CBC?",
      explanation: "Fever and sore throat/mouth ulcers may signal life-threatening drug-induced agranulocytosis.",
      options: ["Mild hair loss", "Fever and sore throat (agranulocytosis warning)", "Weight gain", "Mild drowsiness"],
      correctIdx: 1,
    },
    "Compare Propylthiouracil (PTU) and Carbimazole/Methimazole with respect to mechanism, dosing, pregnancy use, thyroid storm, and adverse effects.",
    "Comparison table: TPO inhibition (+ peripheral T₄→T₃ in PTU), dosing frequency, 1st-trimester pregnancy (PTU then switch to carbimazole!), thyroid storm (PTU), shared agranulocytosis warning vs PTU severe hepatotoxicity.",
    [
      ["Why do antithyroid thionamides take 3–6 weeks to produce clinical euthyroidism?", "They block NEW hormone synthesis only; pre-formed stored T₄/T₃ colloid must gradually deplete first."],
      ["Congenital anomaly linked to methimazole/carbimazole exposure in early pregnancy?", "Aplasia cutis congenita (scalp defect) and choanal/oesophageal atresia."],
    ]
  ),
  makePharm(
    "regimen-for-acute-cystitis-uti",
    "First-line empiric therapy for acute uncomplicated cystitis (lower UTI) uses Nitrofurantoin (5 d), Fosfomycin (single 3 g dose), or TMP–SMX (3 d) — preserving fluoroquinolones.",
    8,
    [
      {
        key: "regimens",
        heading: "Evidence-Based First-Line Regimens (Uncomplicated Cystitis)",
        md: "**Most common agent:** Uropathogenic *E. coli*.\n\n1. **Nitrofurantoin:** **100 mg PO BD × 5 days** (*urinary antiseptic only — NEVER for pyelonephritis; avoid if CrCl <30!*).\n2. **Fosfomycin trometamol:** **3 g single oral sachet** (high urine concentration; great adherence!).\n3. **Trimethoprim–Sulfamethoxazole (TMP–SMX):** **160/800 mg PO BD × 3 days** (where local resistance <20%; avoid 1st/3rd trimester pregnancy).\n4. **Alternatives:** Oral **β-lactams** (cephalexin / cefuroxime / co-amoxiclav × 5–7 d — safe in **pregnancy**!).\n- **Symptomatic urinary analgesic:** **Phenazopyridine** (max 2 d — turns urine **orange-red**!).",
      },
    ],
    {
      stem: "Why should Nitrofurantoin NOT be used to treat acute pyelonephritis (upper UTI)?",
      explanation: "Nitrofurantoin concentrates rapidly in urine but fails to achieve therapeutic parenchymal/serum levels inside the renal cortex.",
      options: ["Inactivated by urine", "Poor renal tissue/blood concentration — urine only", "Kills only fungi", "Causes instant kidney stones"],
      correctIdx: 1,
    },
    {
      stem: "Which oral antibiotic provides effective single-dose therapy for uncomplicated acute cystitis?",
      explanation: "Fosfomycin trometamol (3 g single oral dose) inhibits MurA cell-wall synthesis and achieves sustained high urinary concentrations.",
      options: ["Amoxicillin", "Fosfomycin trometamol", "Nitrofurantoin", "Doxycycline"],
      correctIdx: 1,
    },
    "Write an educational prescription outline and list first-line antimicrobial options for acute uncomplicated cystitis, noting pregnancy-safe choices.",
    "1. First-line: Nitrofurantoin (5 d), Fosfomycin (3 g single), TMP-SMX (3 d).\n2. Preserve fluoroquinolones.\n3. Pregnancy-safe options (nitrofurantoin except term, fosfomycin, β-lactams like cephalexin).\n4. Symptomatic advice (hydration, phenazopyridine note).",
    [
      ["Why is Nitrofurantoin avoided near delivery (38–42 weeks) in pregnancy?", "Risk of neonatal haemolytic anaemia due to immature RBC glutathione/G6PD systems."],
      ["Which antibiotic class should be spared from routine uncomplicated cystitis due to collateral resistance?", "Fluoroquinolones (ciprofloxacin/levofloxacin)."],
    ]
  ),
  makePharm(
    "resistance-to-antimicrobials-amr",
    "Antimicrobial resistance arises via mutation or horizontal gene transfer (conjugation, transduction, transformation) using four mechanisms: enzymatic inactivation, target alteration, efflux, and reduced permeability.",
    10,
    [
      {
        key: "mechanisms",
        heading: "4 Biochemical Mechanisms & Prevention Strategies",
        md: "**Genetic Origins:** Chromosomal point mutations OR **horizontal gene transfer** (plasmids via **conjugation**, **transduction**, **transformation**).\n\n1. **Enzymatic Drug Inactivation:** **β-lactamases** (ESBL, carbapenemases/NDM-1), aminoglycoside-modifying enzymes, chloramphenicol acetyltransferase.\n2. **Target Site Alteration:** **PBP2a (`mecA`)** in **MRSA**, **D-Ala-D-Lac** in **VRE**, DNA gyrase mutation (fluoroquinolones), 50S methylation (`erm` — macrolides).\n3. **Active Efflux Pumps:** Tetracyclines, fluoroquinolones, macrolides, *Pseudomonas* Mex pumps.\n4. **Decreased Permeability (Porin loss):** Gram-negative resistance to carbapenems/β-lactams.\n- **Stewardship Principles:** Culture-guided narrow spectrum, right dose/duration, stop empiric therapy when viral, hand hygiene, vaccines.",
      },
    ],
    {
      stem: "What is the biochemical mechanism of methicillin resistance in MRSA?",
      explanation: "Acquisition of the mecA gene produces altered Penicillin-Binding Protein 2a (PBP2a) with low affinity for β-lactams.",
      options: ["β-lactamase hypersecretion only", "Altered target PBP2a (mecA gene)", "Active efflux pump", "Loss of porins"],
      correctIdx: 1,
    },
    {
      stem: "Vancomycin resistance in Enterococcus (VRE) classically results from replacing the terminal D-Ala-D-Ala peptidoglycan target with:",
      explanation: "The vanA operon substitutes D-Ala-D-Lac, eliminating a critical hydrogen bond required for vancomycin binding.",
      options: ["D-Ala-D-Pro", "D-Ala-D-Lac", "D-Gly-D-Val", "L-Lys-L-Lys"],
      correctIdx: 1,
    },
    "Describe the genetic basis, four biochemical mechanisms of antimicrobial resistance (with examples), and key stewardship measures.",
    "1. Mutation vs HGT (conjugation, transduction, transformation).\n2. 4 mechanisms + examples: inactivation (β-lactamase/ESBL), target alteration (MRSA PBP2a, VRE D-Ala-D-Lac), efflux (tetracyclines), decreased permeability (porins).\n3. Stewardship: narrow spectrum, culture-guided, optimal duration, infection control.",
    [
      ["Which antibiotic class often becomes ineffective when Gram-negative bacteria lose OprD outer-membrane porins?", "Carbapenems (e.g., imipenem in Pseudomonas aeruginosa)."],
      ["Commonest method transferring multidrug-resistance plasmids between Gram-negative rods?", "Bacterial conjugation (via sex pilus / R-plasmids)."],
    ]
  ),
  makePharm(
    "streptokinase-v-s-alteplase",
    "Streptokinase is non-fibrin-specific, antigenic, and cheap (risks systemic bleeding/allergy); Alteplase (t-PA) is fibrin-selective, non-antigenic, and safer for re-administration.",
    8,
    [
      {
        key: "comparison",
        heading: "Streptokinase vs Alteplase (r-tPA)",
        md: "| Feature | Streptokinase | Alteplase (r-tPA) |\n|---|---|---|\n| **Source** | Bacterial (*β-haemolytic Streptococcus*) | Recombinant human tissue plasminogen activator |\n| **Fibrin specificity** | **Non-selective** (activates free + bound plasminogen → systemic lytic state!) | **Fibrin-selective** (preferentially activates **clot-bound** plasminogen!) |\n| **Antigenicity** | **HIGH** (pre-formed antibodies → allergy, **do NOT reuse 5 d – 2 y!**) | **NONE** (human protein — safe to reuse!) |\n| **Bleeding / Stroke** | Systemic fibrinogen depletion | Slightly better patency; slightly higher ICH vs SK in some trials |\n| **Cost** | Inexpensive | Expensive (Tenecteplase = longer t½ single-bolus analogue!) |\n| **Antidote** | **Aminocaproic acid / Tranexamic acid** | Same antifibrinolytics |",
      },
    ],
    {
      stem: "Why must Streptokinase NOT be re-administered between 5 days and 1–2 years after a previous dose?",
      explanation: "Being a foreign streptococcal protein, it induces high-titre neutralising anti-streptokinase antibodies causing anaphylaxis and loss of efficacy.",
      options: ["Irreversible liver toxicity", "High antigenicity producing neutralising antibodies and allergy", "Permanent bone marrow aplasia", "Cumulative renal stones"],
      correctIdx: 1,
    },
    {
      stem: "Which thrombolytic specifically binds fibrin inside a fresh thrombus to minimise systemic fibrinogen breakdown?",
      explanation: "Alteplase (and tenecteplase) exhibits selective affinity for fibrin-bound plasminogen over circulating plasminogen.",
      options: ["Streptokinase", "Alteplase (r-tPA)", "Urokinase", "Heparin"],
      correctIdx: 1,
    },
    "Compare Streptokinase and Alteplase (t-PA) with respect to origin, mechanism, fibrin specificity, antigenicity, and contraindications.",
    "Comparison table covering source, mechanism, fibrin selectivity, antigenicity/reuse window, cost, bleeding/antidote (tranexamic acid/EACA), plus key absolute contraindications (prior haemorrhagic stroke, active bleeding, recent surgery/trauma).",
    [
      ["Specific antidote reversing fibrinolytic-induced haemorrhage?", "Tranexamic acid or ε-aminocaproic acid (EACA)."],
      ["Why is Tenecteplase clinically popular over Alteplase in STEMI?", "Longer half-life + higher fibrin specificity allows a single rapid IV bolus instead of a 90-minute infusion."],
    ]
  ),
  makePharm(
    "sulphonylurea-v-s-biguanides-moa-use-adr-advantages",
    "Sulphonylureas stimulate insulin release (K⁺-ATP blockers → hypoglycaemia, weight gain); Biguanides (Metformin) activate AMPK to cut hepatic gluconeogenesis (weight-neutral, no hypoglycaemia, first-line T2DM).",
    10,
    [
      {
        key: "comparison",
        heading: "Sulphonylureas vs Biguanides (Metformin)",
        md: "| Feature | Sulphonylureas (Glimepiride, Gliclazide) | Biguanides (**Metformin**) |\n|---|---|---|\n| **MOA** | Closes pancreatic **β-cell ATP-sensitive K⁺ channels** → Ca²⁺ influx → **↑insulin secretion** | Activates **AMPK** → **↓hepatic gluconeogenesis** + ↑peripheral glucose uptake |\n| **Beta-cell function needed?** | **YES** (useless in T1DM) | **NO** (insulin-sensitiser!) |\n| **Hypoglycaemia risk** | **HIGH** (especially elderly/renal failure) | **Virtually NONE** alone! |\n| **Body weight** | **Weight GAIN** | **Weight neutral / slight LOSS** |\n| **Key ADRs** | Hypoglycaemia, weight gain, disulfiram effect (1st gen) | **GI upset**, **Vit B₁₂ deficiency**, rare **lactic acidosis** (avoid eGFR <30!) |\n| **Place in therapy** | 2nd-line / adjunct | **FIRST-LINE drug for T2DM!** |",
      },
    ],
    {
      stem: "Which oral antidiabetic drug acts primarily by suppressing hepatic gluconeogenesis via AMPK activation without causing hypoglycaemia?",
      explanation: "Metformin is a biguanide that lowers fasting hepatic glucose output without stimulating pancreatic insulin release.",
      options: ["Glimepiride", "Metformin", "Glibenclamide", "Repaglinide"],
      correctIdx: 1,
    },
    {
      stem: "Which vitamin deficiency is classically linked to long-term Metformin therapy?",
      explanation: "Metformin interferes with calcium-dependent ileal absorption of Vitamin B₁₂.",
      options: ["Vitamin A", "Vitamin B₁₂", "Vitamin C", "Vitamin K"],
      correctIdx: 1,
    },
    "Compare Sulphonylureas and Biguanides (Metformin) with respect to MOA, adverse effects, and advantages of Metformin as first-line T2DM therapy.",
    "Comparison table + highlight Metformin advantages (no hypoglycaemia, weight loss/neutral, lipid/CV benefit, cheap, PCOS use) and contraindication (eGFR <30 mL/min, shock/hypoxia → lactic acidosis).",
    [
      ["Why is Metformin held temporarily around major surgery or IV iodinated contrast in impaired kidneys?", "To avoid drug accumulation and rare life-threatening lactic acidosis."],
      ["Main advantage of gliclazide over older glibenclamide?", "Shorter duration and lower severe hypoglycaemia risk in elderly patients."],
    ]
  ),
  makePharm(
    "sympathomimetics-mucolytics-combination-reason",
    "Combining a β₂-agonist bronchodilator with a mucolytic (e.g., salbutamol + ambroxol/bromhexine) pairs airway dilation with thinner mucus for improved mucociliary clearance — used cautiously in selected productive bronchospasm.",
    8,
    [
      {
        key: "rationale",
        heading: "Pharmacological Rationale & Clinical Caveats",
        md: "- **Sympathomimetic (β₂ agonist — Salbutamol / Terbutaline):** Relaxes bronchial smooth muscle (**bronchodilation**) + increases **ciliary beat frequency**.\n- **Mucolytic (Bromhexine / Ambroxol / Carbocisteine / N-acetylcysteine):** Breaks **disulphide bonds** in thick viscous mucopolysaccharides → **liquefies sputum** (↓viscosity).\n- **Combined Goal:** Easier expectoration of **viscous mucus plugs** in chronic bronchitis/COPD/asthma with thick secretions.\n- **Critical Caveat (Irrational FDC caution!):** Fixed-dose combinations (FDCs) are **discouraged for routine viral cough** because:\n  - Patients rarely need both drugs simultaneously at fixed ratios.\n  - β₂ agonist adds **tremor, palpitations, hypokalaemia**.\n  - **Inhaled route** (separate controller/reliever) is far superior to oral FDC syrups in asthma!",
      },
    ],
    {
      stem: "How does N-acetylcysteine or ambroxol decrease sputum viscosity?",
      explanation: "Mucolytics depolymerise thick mucus glycoproteins (cleaving disulphide bonds) to liquefy sticky secretions.",
      options: ["Blocks central cough centre", "Cleaves bonds in thick mucus glycoproteins to liquefy sputum", "Constricts airway blood vessels", "Blocks histamine H1 receptors"],
      correctIdx: 1,
    },
    {
      stem: "Why are oral fixed-dose combinations (FDCs) of sympathomimetics + mucolytics often discouraged in routine acute cough?",
      explanation: "Oral β₂ agonists cause unnecessary systemic side effects (tremor, tachycardia) and cannot replace targeted inhaled therapy when bronchospasm is present.",
      options: ["Mucolytics destroy antibiotics", "Unnecessary systemic β₂ side effects and inflexible dosing", "Causes instant bronchospasm", "Purely banned in adults"],
      correctIdx: 1,
    },
    "Explain the pharmacological rationale for combining a sympathomimetic bronchodilator with a mucolytic, and mention why irrational FDC use should be avoided.",
    "1. Individual actions: β₂ agonist (bronchodilation + ciliary clearance) + mucolytic (depolymerise mucin → ↓viscosity).\n2. Theoretical synergy (productive bronchospasm).\n3. Rational prescribing critique (tremor/tachycardia, fixed ratio, inhaled β₂ preferred in true asthma).",
    [
      ["Why is adding a cough SUPPRESSANT (codeine) to a mucolytic strictly irrational?", "Liquefied mucus must be coughed out; suppressing the cough reflex traps thin secretions in lower airways."],
      ["Name the dual-use mucolytic that is also the antidote for paracetamol overdose.", "N-acetylcysteine (replenishes hepatic glutathione!)."],
    ]
  ),
  makePharm(
    "teratogenicity",
    "Teratogenicity is the ability of a drug to cause structural or functional foetal abnormalities — highest vulnerability during organogenesis (Weeks 3–8 post-conception).",
    10,
    [
      {
        key: "principles",
        heading: "Critical Windows & High-Yield Teratogens Table",
        md: "**Sensitive Period:** **Days 20–56 (Weeks 3–8 post-conception — organogenesis)** yields major structural malformations (weeks 0–2 = 'all-or-none'; 2nd–3rd trimester = growth/functional defects).\n\n| Drug | Classic Teratogenic Effect |\n|---|---|---|\n| **Thalidomide** | **Phocomelia** (seal-limb defects) |\n| **Warfarin** | Nasal hypoplasia, stippled epiphyses (**Conradi syndrome**) |\n| **Valproate / Carbamazepine** | **Neural tube defects (spina bifida)** |\n| **Phenytoin** | **Foetal hydantoin syndrome** (cleft lip/palate, microcephaly) |\n| **Lithium** | **Ebstein anomaly** (tricuspid valve defect) |\n| **ACEi / ARBs** | **Renal dysgenesis, oligohydramnios (Potter sequence)** |\n| **Isotretinoin (Vit A analogue)** | Severe craniofacial/cardiac/thymic defects |\n| **Tetracyclines** | Brown tooth discolouration & bone growth inhibition |\n| **Diethylstilbestrol (DES)** | Clear-cell vaginal adenocarcinoma in daughters |",
      },
    ],
    {
      stem: "During which gestational window is the human embryo MOST vulnerable to major structural drug-induced teratogenic malformations?",
      explanation: "Organogenesis (Weeks 3–8 post-conception) is when major organ systems form.",
      options: ["Weeks 1–2 (all-or-none)", "Weeks 3–8 (organogenesis)", "Weeks 32–36", "Last 48 hours of labour"],
      correctIdx: 1,
    },
    {
      stem: "Which drug is classically associated with Ebstein anomaly (atrialisation of right ventricle)?",
      explanation: "First-trimester lithium exposure elevates risk of Ebstein tricuspid valve malformation.",
      options: ["Warfarin", "Lithium", "Phenytoin", "ACE inhibitors"],
      correctIdx: 1,
    },
    "Define teratogenicity, explain the 'all-or-none' and organogenesis windows, and tabulate six classic teratogenic drugs with their anomalies.",
    "1. Definition & critical periods (Wks 0–2, Wks 3–8 organogenesis, fetal period).\n2. Table of 6+ teratogens (thalidomide, warfarin, valproate, phenytoin, lithium, ACEi, isotretinoin, tetracycline).\n3. Prevention principle (folic acid, avoid polypharmacy, use safer alternatives like LMWH/labetalol).",
    [
      ["Why does folic acid supplementation reduce neural tube defect risk in women taking antiepileptics?", "It supports DNA synthesis and neural tube closure (especially critical around conception!)."],
      ["Safest anticoagulant replacing warfarin in the first trimester?", "Heparin (LMWH or UFH — large polar molecule does not cross placenta)."],
    ]
  ),
  makePharm(
    "tetracycline-uses-adr",
    "Tetracyclines inhibit 30S bacterial ribosomes (bacteriostatic); DOC for Rickettsia, Chlamydia, Cholera, Brucella, Lyme, and Mycoplasma — avoid in pregnancy & children <8 y.",
    10,
    [
      {
        key: "uses",
        heading: "MOA, Broad-Spectrum Uses & Doxycycline Advantages",
        md: "**MOA:** Bind **30S ribosomal subunit** → block aminoacyl-tRNA attachment → **bacteriostatic** inhibition of protein synthesis.\n\n- **High-Yield Uses:** **Rickettsial infections** (scrub typhus/spotted fever), **Chlamydia** (NGU/LGV/trachoma), **Mycoplasma**, **Cholera**, **Brucellosis (+ rifampicin)**, **Lyme disease**, **malaria prophylaxis (doxycycline)**, **acne vulgaris**, **plague**.\n- **Doxycycline advantages:** **Once/twice daily**, **safe in renal failure** (faecal excretion!), **unaffected by milk/food** (unlike older tetracyclines).",
      },
      {
        key: "adr",
        heading: "Classic Adverse Effects (Remember: Chelation + Kids!)",
        md: "- **Dental & bone toxicity:** Chelates Ca²⁺ → permanent **yellow-brown tooth staining & slowed bone growth** (*contraindicated in **pregnancy & children <8 years**!*).\n- **GI irritation & pill oesophagitis** (take with full water, stay upright 30 min).\n- **Photosensitivity** (sunburn!), **benign intracranial hypertension (pseudotumour cerebri)**.\n- **Fanconi-like renal syndrome** from **outdated/expired** tetracyclines.\n- **Nephrogenic DI** (**demeclocycline**). **Dairy/Fe²⁺/Mg²⁺/Al³⁺ antacids chelate** and block absorption!",
      },
    ],
    {
      stem: "Which tetracycline is SAFE to use without dose adjustment in severe chronic kidney disease?",
      explanation: "Doxycycline is eliminated predominantly unchanged via biliary/faecal excretion, unlike older tetracyclines.",
      options: ["Oxytetracycline", "Doxycycline", "Demeclocycline", "Tetracycline HCl"],
      correctIdx: 1,
    },
    {
      stem: "Ingestion of EXPIRED/outdated tetracycline capsules can classically trigger:",
      explanation: "Toxic degradation products (epianhydrotetracycline) injure proximal renal tubules, causing Fanconi syndrome.",
      options: ["Grey baby syndrome", "Fanconi-like proximal renal tubular acidosis", "Red-man syndrome", "Ototoxicity"],
      correctIdx: 1,
    },
    "List six major therapeutic uses of tetracyclines, explain advantages of doxycycline, and enumerate key adverse effects and contraindications.",
    "1. 30S ribosomal MOA.\n2. Uses (Rickettsia, Chlamydia, Cholera, Lyme, Brucella, Mycoplasma, acne, malaria prophylaxis).\n3. Doxycycline advantages (longer t½, renal safe, food OK).\n4. ADRs: tooth/bone staining (<8 y/pregnancy), chelation with antacids/dairy, photosensitivity, pill oesophagitis, pseudotumour cerebri, expired Fanconi syndrome.",
    [
      ["Why should oral tetracyclines NOT be swallowed with milk or antacids?", "Divalent/trivalent cations (Ca²⁺, Mg²⁺, Al³⁺, Fe²⁺) form insoluble chelates that prevent GI absorption."],
      ["Tetracycline analogue uniquely used off-label in SIADH?", "Demeclocycline (blocks ADH action on collecting ducts)."],
    ]
  ),
  makePharm(
    "uses-of-benzodiazepines",
    "Benzodiazepines enhance GABA_A opening FREQUENCY (safe ceiling — antidote: flumazenil); used for anxiety, insomnia, status epilepticus, alcohol withdrawal, and procedural sedation.",
    10,
    [
      {
        key: "uses",
        heading: "MOA & Major Clinical Uses",
        md: "**MOA:** Allosterically bind **GABA_A receptor (α/γ subunit)** → increase **frequency** of Cl⁻ channel opening (requires endogenous GABA → **much higher safety margin than barbiturates!**). **Antidote:** **Flumazenil** (competitive antagonist).\n\n1. **Acute anxiety & panic disorder** (short-term bridge while SSRI works).\n2. **Insomnia** (short-acting: triazolam, temazepam; Z-drugs preferred).\n3. **Status epilepticus (FIRST-LINE IV!):** **Lorazepam** (or Diazepam / IM Midazolam).\n4. **Alcohol withdrawal syndrome & delirium tremens:** **Chlordiazepoxide / Diazepam / Lorazepam** (liver disease → **LOT**: Lorazepam, Oxazepam, Temazepam!).\n5. **Pre-anaesthetic medication & conscious sedation:** **Midazolam** (anterograde amnesia!).\n6. **Central skeletal muscle spasm** (diazepam — tetanus, spasticity).",
      },
    ],
    {
      stem: "Which three benzodiazepines ('LOT') are safest in elderly patients or severe liver cirrhosis because they undergo glucuronidation only?",
      explanation: "Lorazepam, Oxazepam, and Temazepam bypass Phase I CYP oxidation and have no active metabolites.",
      options: ["Diazepam, Chlordiazepoxide, Flurazepam", "Lorazepam, Oxazepam, Temazepam", "Midazolam, Triazolam, Alprazolam", "Clonazepam, Diazepam, Nitrazepam"],
      correctIdx: 1,
    },
    {
      stem: "Which drug is the specific competitive antidote for benzodiazepine overdose?",
      explanation: "Flumazenil competitively antagonises the benzodiazepine binding site on GABA_A (use cautiously in chronic users/TCA co-ingestion due to seizure risk).",
      options: ["Naloxone", "Flumazenil", "Atropine", "Physostigmine"],
      correctIdx: 1,
    },
    "Enumerate six therapeutic uses of benzodiazepines with specific preferred agents, plus advantages over barbiturates and the antidote.",
    "1. MOA (↑frequency of Cl⁻ opening vs barbiturates ↑duration).\n2. 6 uses: anxiety, insomnia, status epilepticus (lorazepam), alcohol withdrawal (LOT/chlordiazepoxide), procedural sedation (midazolam), muscle spasm.\n3. Advantages (higher TI, less respiratory depression, no enzyme induction, flumazenil antidote).",
    [
      ["Single physiological difference: Benzodiazepines vs Barbiturates on GABA_A Cl⁻ channels?", "BZDs increase opening FREQUENCY; Barbiturates increase opening DURATION (and open directly at high doses)."],
      ["Why is Midazolam ideal before endoscopy?", "Rapid onset, short duration, water-soluble, and produces reliable anterograde amnesia."],
    ]
  ),
  makePharm(
    "uses-of-clonidine-sudden-withdrawal",
    "Clonidine is a central α₂-agonist lowering sympathetic outflow; used in resistant HTN, ADHD, opioid withdrawal, and glaucoma — sudden withdrawal causes rebound hypertensive crisis!",
    8,
    [
      {
        key: "uses",
        heading: "MOA, Uses & Rebound Withdrawal Syndrome",
        md: "**MOA:** Selective **central α₂-adrenergic agonist** (presynaptic nucleus tractus solitarius/rostral ventrolateral medulla) → **↓sympathetic outflow** → ↓HR, ↓CO, ↓BP.\n\n- **Therapeutic Uses:**\n  1. **Resistant / severe hypertension** (reserve agent).\n  2. **Opioid withdrawal syndrome** (controls sweating, tachycardia, agitation, diarrhoea — *non-opioid!*).\n  3. **ADHD & Tourette syndrome** (tics).\n  4. **Menopausal hot flushes & migraine prophylaxis**.\n  5. **Epidural/intrathecal analgesia adjunct** (synergises with opioids/LAs); **apraclonidine/brimonidine** in **glaucoma**.\n- **Critical Warning — Sudden Withdrawal Syndrome:** Abrupt stoppage causes **rebound sympathetic surge** (**severe hypertensive crisis**, headache, tachycardia, tremors, anxiety — treat with **restarting clonidine** or **labetalol / phentolamine** — **NEVER pure β-blocker alone!**).",
      },
    ],
    {
      stem: "Abrupt discontinuation of chronic clonidine therapy causes dangerous rebound hypertension due to:",
      explanation: "Prolonged central α₂ suppression upregulates receptors and depletes feedback; stopping causes a massive surge in catecholamine sympathetic outflow.",
      options: ["Renal artery thrombosis", "Surge in sympathetic catecholamine release", "Sudden aldosterone deficiency", "Potassium depletion"],
      correctIdx: 1,
    },
    {
      stem: "Which non-opioid withdrawal symptom cluster is effectively blunted by oral clonidine?",
      explanation: "Clonidine suppresses autonomic noradrenergic overdrive during opioid (and alcohol/nicotine) withdrawal.",
      options: ["Status epilepticus", "Autonomic hyperactivity in opioid withdrawal", "Lithium toxicity", "Atropine delirium"],
      correctIdx: 1,
    },
    "State the mechanism of action, four therapeutic uses, and mechanism/management of the sudden withdrawal syndrome of clonidine.",
    "1. Central α₂ agonist → ↓sympathetic tone.\n2. Uses: HTN, opioid withdrawal, ADHD/Tourette, hot flushes/migraine, glaucoma (brimonidine), anaesthesia adjunct.\n3. Withdrawal: rebound hypertensive crisis/catecholamine surge → always taper slowly; treat with restarting clonidine or α+β blocker (labetalol).",
    [
      ["Why is propranolol ALONE dangerous in clonidine withdrawal crisis?", "Blocking vasodilatory β₂ receptors leaves α₁ vasoconstriction unopposed, worsening the hypertensive spike."],
      ["Classic clonidine side effects limiting everyday oral use?", "Sedation, dry mouth, constipation, and rebound hypertension."],
    ]
  ),
];
