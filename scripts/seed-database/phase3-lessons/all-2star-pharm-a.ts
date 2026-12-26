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
          explanation: idx === mcq1.correctIdx ? mcq1.explanation : "Incorrect — review the pharmacology mechanism summary above.",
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
          explanation: idx === mcq2.correctIdx ? mcq2.explanation : "Incorrect — check therapeutic/ADR distinctions.",
        })),
      },
    ],
    saq: { stem: saqStem, modelAnswerOutline: saqOutline, marks: 5 },
    flashcards: flashcards.map(([front, back]) => ({ front, back })),
  };
}

export const ALL_2STAR_PHARM_A: Phase3LessonSeed[] = [
  makePharm(
    "adrenaline-moa-uses",
    "Adrenaline (epinephrine) is a non-selective α₁, α₂, β₁, β₂ agonist; drug of choice for anaphylactic shock (IM 1:1000) and a key cardiac resuscitation drug (IV 1:10,000).",
    12,
    [
      {
        key: "moa",
        heading: "Receptor Profile & Pharmacological Actions",
        md: "Endogenous catecholamine activating **α₁, α₂, β₁, β₂** (β > α at low doses; α₁ dominates at high doses):\n- **Heart (β₁):** ↑HR, ↑contractility, ↑conduction velocity, ↑cardiac output (↑O₂ demand).\n- **Blood vessels:** **α₁ vasoconstriction** (skin/splanchnic/mucosa); **β₂ vasodilation** (skeletal muscle/coronary) → net ↑SBP, ↓DBP (low dose); biphasic **Dale's vasomotor reversal** after α-blocker!\n- **Bronchi (β₂):** Potent **bronchodilation** + ↓mast-cell degranulation (stabilises airway oedema).\n- **Metabolic (β₂/β₃):** Glycogenolysis, lipolysis, ↑blood glucose, **transient K⁺ shift into cells**.",
      },
      {
        key: "uses",
        heading: "Key Therapeutic Uses & Concentrations",
        md: "- **Anaphylactic shock (DOC!):** **0.3–0.5 mg IM (1:1000)** into mid-anterolateral thigh (reverses shock, bronchospasm & laryngeal oedema).\n- **Cardiac arrest (asystole/PEA/VF):** **1 mg IV (1:10,000)** every 3–5 min.\n- **Adjuvant to Local Anaesthetics (1:100,000–1:200,000):** Prolongs action, ↓bleeding, ↓systemic toxicity (*avoid in end-arteries: digits, pinna, penis, nose!*).\n- **Acute croup (nebulised)**, **control of epistaxis/bleeding** (topical).",
      },
    ],
    {
      stem: "What is the preferred concentration and route of adrenaline for acute anaphylactic shock in an adult?",
      explanation: "IM 1:1000 (1 mg/mL; 0.3–0.5 mg) into the vastus lateralis is safest and fastest in anaphylaxis.",
      options: ["1:1000 IV bolus", "1:1000 IM into anterolateral thigh", "1:100,000 oral", "1:10,000 subcutaneous"],
      correctIdx: 1,
    },
    {
      stem: "Prior administration of an α-blocker causes IV adrenaline to produce a pure fall in BP. This classic phenomenon is:",
      explanation: "With α₁ blocked, unopposed β₂-mediated skeletal muscle vasodilation drops BP — Dale's vasomotor reversal.",
      options: ["Tachyphylaxis", "Dale's vasomotor reversal", "First-dose hypotension", "Idiosyncrasy"],
      correctIdx: 1,
    },
    "Explain the receptor-mediated actions, therapeutic uses (with routes/dilutions), and key precautions of adrenaline.",
    "1. Receptor profile (α1, α2, β1, β2).\n2. Actions (CVS incl. Dale's reversal, bronchi, eye/mydriasis, metabolic).\n3. Uses & dilutions: anaphylaxis (IM 1:1000), cardiac arrest (IV 1:10,000), with LAs (1:200,000 — end-artery ban).\n4. ADRs: tachycardia, arrhythmias, angina, cerebral haemorrhage.",
    [
      ["Why is adrenaline NEVER given with lignocaine for digital ring block?", "α₁ vasoconstriction in end-arteries can cause ischaemic necrosis of the finger/toe."],
      ["Which drug mimics adrenaline's cardiac arrest indication when α-receptors are needed without β₂ vasodilation?", "Noradrenaline (α₁, α₂, β₁ — minimal β₂)."],
    ]
  ),
  makePharm(
    "amphotericin-b-uses-moa-adr-preparations",
    "Amphotericin B binds fungal ergosterol to punch leaky membrane pores; broadest-spectrum fungicidal drug for systemic mycoses and kala-azar, limited by nephrotoxicity & infusion reactions.",
    12,
    [
      {
        key: "moa",
        heading: "MOA, Formulations & Therapeutic Uses",
        md: "**MOA:** Polyene macrolide that binds **ergosterol** in fungal cell membranes → forms **transmembrane pores** → leakage of intracellular K⁺ & electrolytes → **fungicidal** cell death.\n\n- **Preparations:**\n  1. **Conventional AmB-deoxycholate (C-AmB):** Cheap, highest nephrotoxicity.\n  2. **Liposomal AmB (L-AmB):** Preferred — markedly **less nephrotoxic & fewer infusion reactions**, targets RES/macrophages.\n  3. **AmB Lipid Complex (ABLC)** & **Colloidal Dispersion (ABCD)**.\n- **Uses:** **Cryptococcal meningitis** (+ flucytosine), **invasive aspergillosis**, **mucormycosis** (DOC), **disseminated candidiasis**, **endemic mycoses**, **visceral leishmaniasis (kala-azar)** (L-AmB DOC in India!).",
      },
      {
        key: "adr",
        heading: "Major Adverse Effects",
        md: "- **Acute infusion reactions ('shake and bake'):** Fever, chills, rigors (premedicate paracetamol/antihistamine).\n- **Dose-limiting nephrotoxicity:** Renal vasoconstriction + distal tubular injury → **↓GFR, hypokalaemia, hypomagnesaemia, distal RTA** (hydrate with **0.9% NS** before infusion!).\n- **Anaemia** (↓erythropoietin), thrombophlebitis.",
      },
    ],
    {
      stem: "Which membrane sterol is the specific binding target of Amphotericin B?",
      explanation: "Amphotericin B selectively binds fungal ergosterol (and weakly mammalian cholesterol, causing toxicity).",
      options: ["Cholesterol", "Ergosterol", "Lanosterol", "Squalene"],
      correctIdx: 1,
    },
    {
      stem: "Which electrolyte abnormality classically accompanies Amphotericin B–induced distal tubular nephrotoxicity?",
      explanation: "Distal renal tubular injury causes urinary wasting of potassium and magnesium (hypokalaemia/hypomagnesaemia).",
      options: ["Hyperkalaemia", "Hypokalaemia and hypomagnesaemia", "Hypercalcaemia", "Hypernatraemia"],
      correctIdx: 1,
    },
    "Describe the mechanism of action, preparations, clinical uses, and adverse effects of Amphotericin B.",
    "1. Polyene MOA (ergosterol pore formation → fungicidal).\n2. Preparations (deoxycholate vs Liposomal AmB — less nephrotoxic).\n3. Uses (mucormycosis, cryptococcal meningitis, invasive candidiasis, kala-azar).\n4. ADRs: infusion 'shake & bake', nephrotoxicity (↓K⁺, ↓Mg²⁺, RTA; NS pre-hydration), anaemia.",
    [
      ["Why is Liposomal Amphotericin B ideal for visceral leishmaniasis (kala-azar)?", "Macrophages phagocytose liposomes, concentrating drug directly inside the Leishmania host cells with far less renal toxicity."],
      ["Simple measure reducing Amphotericin B nephrotoxicity?", "Normal saline (0.9% NaCl) IV loading before infusion."],
    ]
  ),
  makePharm(
    "antitussives",
    "Antitussives suppress the CNS cough centre (codeine, dextromethorphan, noscapine) or peripheral stretch receptors (benzonatate); reserved strictly for dry, non-productive cough.",
    10,
    [
      {
        key: "classification",
        heading: "Classification, Mechanism & Key Drugs",
        md: "**Golden Rule:** Use antitussives **ONLY for dry, unproductive, exhaustive cough** — NEVER suppress productive cough (risk of retained infected sputum/atelectasis).\n\n1. **Central Opioids:**\n   - **Codeine:** Prototypic mild opioid antitussive; causes sedation, constipation, respiratory depression, dependence.\n   - **Pholcodine:** Longer-acting, less constipation/addiction.\n2. **Central Non-Opioids:**\n   - **Dextromethorphan:** **D-isomer** of levorphanol; NMDA antagonist / σ-opioid agonist; **no analgesia, no constipation, minimal addiction** (avoid with MAOIs/SSRIs → serotonin syndrome!).\n   - **Noscapine:** Papaverine-like opium alkaloid; no sedation/addiction; causes mild headache/nausea.\n3. **Peripheral Antitussives:** **Benzonatate** (anaesthetises pulmonary stretch receptors), **steam/menthol/demulcents**.",
      },
    ],
    {
      stem: "Which non-opioid central antitussive lacks analgesic or constipating effects and risks serotonin syndrome with SSRIs?",
      explanation: "Dextromethorphan (D-isomer) suppresses cough centrally without classic μ-opioid effects, but inhibits serotonin reuptake.",
      options: ["Codeine", "Dextromethorphan", "Noscapine", "Pholcodine"],
      correctIdx: 1,
    },
    {
      stem: "Antitussive drugs are strictly contraindicated in:",
      explanation: "Suppressing a productive cough traps secretions inside airways, risking mucus plugging and worsening pneumonia.",
      options: ["Dry post-viral tickling cough", "Productive purulent cough", "Night-time cough disturbing sleep", "Pleuritic non-productive cough"],
      correctIdx: 1,
    },
    "Classify antitussives, highlight key differences between codeine and dextromethorphan, and state their main contraindication.",
    "1. Rule: dry vs productive cough.\n2. Classification: central opioid (codeine, pholcodine), central non-opioid (dextromethorphan, noscapine), peripheral (benzonatate, demulcents).\n3. Codeine vs dextromethorphan (addiction, constipation, serotonin syndrome).\n4. Note antihistamines (chlorpheniramine) for post-nasal drip cough.",
    [
      ["Why does codeine suppress cough while dextromethorphan causes less constipation?", "Codeine activates peripheral/CNS μ-opioid receptors; dextromethorphan acts mainly on σ/NMDA sites in the cough centre."],
      ["Name a peripheral-acting antitussive.", "Benzonatate (related to tetracaine; anaesthetises airway stretch receptors)."],
    ]
  ),
  makePharm(
    "aspirin-clopidogrel-in-acute-mi",
    "Dual Antiplatelet Therapy (DAPT) — Aspirin (irreversible COX-1 → ↓TXA₂) + Clopidogrel (irreversible P2Y₁₂ blockade) — synergistically stops platelet aggregation in acute MI and after PCI stents.",
    10,
    [
      {
        key: "rationale",
        heading: "Complementary Mechanism & Acute MI Protocol",
        md: "In Acute MI, plaque rupture triggers simultaneous activation of **two distinct platelet aggregation pathways**.\n\n- **Aspirin (75–325 mg loading, then 75–150 mg OD):** Irreversibly acetylates **COX-1** → blocks **Thromboxane A₂ (TXA₂)** synthesis for the **platelet's entire 7–10 day lifespan**.\n- **Clopidogrel (300–600 mg loading, then 75 mg OD):** Prodrug activated by **CYP2C19** → **irreversibly blocks P2Y₁₂ ADP receptor** → ↓cAMP inhibition → prevents **GPIIb/IIIa** activation.\n- **Clinical synergy:** Blocking BOTH TXA₂ and ADP pathways prevents acute stent thrombosis & cuts recurrent MI/cardiovascular mortality.\n- **Key interaction:** Avoid **omeprazole** with clopidogrel (CYP2C19 inhibition ↓ active metabolite → prefer **pantoprazole**!).",
      },
    ],
    {
      stem: "Which hepatic enzyme converts the prodrug clopidogrel into its active P2Y₁₂-blocking metabolite?",
      explanation: "Clopidogrel requires CYP2C19 bioactivation; PPIs like omeprazole can blunt its efficacy.",
      options: ["CYP3A4 exclusively", "CYP2C19", "CYP2E1", "Monoamine oxidase"],
      correctIdx: 1,
    },
    {
      stem: "Why do aspirin and clopidogrel produce synergistic antiplatelet protection in acute MI?",
      explanation: "Aspirin blocks TXA₂ synthesis (COX-1) while clopidogrel blocks ADP-induced P2Y₁₂ activation — two parallel platelet pathways.",
      options: ["Both inhibit thrombin directly", "They block two independent platelet pathways (TXA₂ and ADP-P2Y₁₂)", "Clopidogrel prevents aspirin metabolism", "Aspirin inhibits Factor Xa"],
      correctIdx: 1,
    },
    "Explain the pharmacological rationale, dosing principles, and key drug interaction of combining aspirin and clopidogrel in Acute MI.",
    "1. Plaque rupture platelet cascade.\n2. Aspirin: irreversible COX-1 → ↓TXA₂ (platelet lifespan 7–10 d).\n3. Clopidogrel: CYP2C19 prodrug → irreversible P2Y₁₂ blockade → ↓GPIIb/IIIa.\n4. Synergistic benefit (DAPT, PCI stent protection).\n5. Adverse effects (bleeding, GI ulcer) & interaction (omeprazole → use pantoprazole).",
    [
      ["Preferred PPI for gastroprotection in a patient taking clopidogrel?", "Pantoprazole (minimal CYP2C19 inhibition compared with omeprazole/esomeprazole)."],
      ["Newer faster-acting reversible P2Y₁₂ inhibitor not needing CYP bioactivation?", "Ticagrelor (note: dyspnoea side effect)."],
    ]
  ),
  makePharm(
    "classification-of-oral-anticoagulants",
    "Oral anticoagulants split into Vitamin K Antagonists (Warfarin — inhibits VKORC1, monitors INR) and DOACs (Direct Thrombin: Dabigatran; Direct Xa: Rivaroxaban, Apixaban, Edoxaban).",
    12,
    [
      {
        key: "classification",
        heading: "Classification, Targets & Antidotes",
        md: "| Class | Examples | Mechanism / Target | Monitoring & Antidote |\n|---|---|---|---|\n| **Vitamin K Antagonists (Coumarins)** | **Warfarin**, Acenocoumarol | Inhibits **VKORC1** → blocks γ-carboxylation of **II, VII, IX, X, Protein C & S** | **PT / INR (2–3)**; Antidote: **Vitamin K₁** + **4-factor PCC / FFP** |\n| **Direct Thrombin Inhibitor (Oral)** | **Dabigatran** (prodrug) | Directly inhibits free & clot-bound **Factor IIa (thrombin)** | Usually none; Antidote: **Idarucizumab** |\n| **Direct Factor Xa Inhibitors** | **Rivaroxaban, Apixaban, Edoxaban** | Directly inhibit **Factor Xa** | Usually none; Antidote: **Andexanet alfa** |\n\n**Warfarin Teratogenicity:** Crosses placenta → **chondrodysplasia punctata / nasal hypoplasia** (*never in 1st trimester — use LMWH/UFH!*).",
      },
    ],
    {
      stem: "Which specific monoclonal antibody fragment rapidly reverses life-threatening bleeding from dabigatran?",
      explanation: "Idarucizumab is a humanised Fab fragment binding dabigatran with high affinity.",
      options: ["Protamine sulphate", "Vitamin K₁", "Idarucizumab", "Andexanet alfa"],
      correctIdx: 2,
    },
    {
      stem: "Why can warfarin initially cause paradoxical skin necrosis during the first 2–5 days of therapy?",
      explanation: "Protein C has the shortest half-life (~6–8 h), dropping faster than Factors II/X and causing transient hypercoagulability.",
      options: ["Platelet activation", "Rapid depletion of Protein C before clotting factors fall", "Direct endothelial toxicity", "Allergic IgE reaction"],
      correctIdx: 1,
    },
    "Classify oral anticoagulants, stating mechanism of action, advantages of DOACs over warfarin, and specific antidotes.",
    "1. VKAs (warfarin — VKORC1, factors II/VII/IX/X + C/S, INR 2–3, slow onset, food/CYP interactions, teratogen).\n2. DOACs: Direct IIa (dabigatran) & Direct Xa (rivaroxaban, apixaban, edoxaban).\n3. Advantages of DOACs (fixed dose, no routine INR, fewer drug/food interactions, lower ICH).\n4. Antidotes (Vit K/PCC vs idarucizumab vs andexanet alfa).",
    [
      ["Why is heparin 'bridged' for 5 days when starting warfarin?", "Because Factor II (prothrombin) takes ~3–5 days to deplete while Protein C drops rapidly, risking transient thrombosis."],
      ["Safe anticoagulant of choice throughout pregnancy?", "Low-Molecular-Weight Heparin (LMWH) or UFH (does NOT cross placenta)."],
    ]
  ),
  makePharm(
    "classification-of-sympathomimetics",
    "Sympathomimetics are classified by mechanism (direct, indirect, mixed) and clinically by therapeutic use (pressors, bronchodilators, decongestants, CNS stimulants, tocolytics).",
    10,
    [
      {
        key: "classification",
        heading: "Dual Classification (Mechanism & Clinical Use)",
        md: "1. **By Mechanism of Action:**\n   - **Direct-acting:** Adrenaline, Noradrenaline, Dopamine, Dobutamine, Isoprenaline, Phenylephrine, Salbutamol, Clonidine.\n   - **Indirect-acting:** **Amphetamine, Tyramine** (displace stored NA), Cocaine (blocks NET reuptake).\n   - **Mixed-acting:** **Ephedrine, Pseudoephedrine** (direct receptor + indirect NA release).\n2. **By Therapeutic Use:**\n   - **Pressor agents:** Noradrenaline, Dopamine, Phenylephrine, Mephentermine.\n   - **Cardiac stimulants:** Adrenaline, **Dobutamine (β₁)**, Isoprenaline.\n   - **Bronchodilators (β₂):** Salbutamol, Terbutaline, Salmeterol, Formoterol.\n   - **Nasal decongestants (α₁):** **Oxymetazoline, Xylometazoline**, Pseudoephedrine.\n   - **CNS stimulants:** Amphetamine, Methylphenidate, Modafinil.\n   - **Uterine relaxants (β₂):** **Ritodrine, Isoxsuprine** (tocolytics).\n   - **Anorectics / Appetite suppressants** (rare).",
      },
    ],
    {
      stem: "Which sympathomimetic acts by a MIXED mechanism (both direct receptor stimulation and indirect noradrenaline release)?",
      explanation: "Ephedrine (and pseudoephedrine) stimulates adrenergic receptors directly and displaces noradrenaline from nerve terminals.",
      options: ["Phenylephrine", "Ephedrine", "Salbutamol", "Dobutamine"],
      correctIdx: 1,
    },
    {
      stem: "Which selective β₁ agonist is preferred in acute cardiogenic shock to increase contractility with minimal vasoconstriction?",
      explanation: "Dobutamine is a relatively selective β₁ agonist boosting cardiac output with little change in SVR.",
      options: ["Noradrenaline", "Phenylephrine", "Dobutamine", "Oxymetazoline"],
      correctIdx: 2,
    },
    "Classify sympathomimetic drugs according to both mechanism of action and therapeutic applications with examples.",
    "1. Mechanism: direct (catecholamines & non-catecholamines), indirect (tyramine, amphetamine, cocaine), mixed (ephedrine).\n2. Clinical uses: pressors, inotropes, bronchodilators, decongestants, CNS stimulants, tocolytics.",
    [
      ["Why does repeated use of topical oxymetazoline cause rebound nasal congestion?", "α₁ receptor downregulation and rebound vasodilation ('rhinitis medicamentosa')."],
      ["Why are amphetamines prone to tachyphylaxis?", "Repeated doses deplete finite neuronal vesicular stores of noradrenaline."],
    ]
  ),
  makePharm(
    "clavulanic-acid-suicide-inhibitor",
    "Clavulanic acid is a β-lactam 'suicide inhibitor' that irreversibly acylates plasmid-mediated β-lactamases, protecting penicillins like amoxicillin from enzymatic destruction.",
    10,
    [
      {
        key: "moa",
        heading: "Mechanism, Spectrum & Clinical Combinations",
        md: "**Structure & Antibacterial Activity:** β-lactam ring with an oxygen substituting for sulphur; **virtually NO intrinsic antibacterial activity** on its own.\n\n- **Mechanism ('Suicide Inhibitor'):** Binds the active site of **β-lactamases** (especially staphylococcal & plasmid-mediated Gram-negative Class A enzymes), gets cleaved, and **irreversibly/covalently destroys the enzyme** — sacrificing itself so the partner penicillin survives!\n- **Key Combinations:**\n  - **Amoxicillin + Clavulanic acid (Co-amoxiclav):** Oral/IV — skin/soft-tissue, animal/human bites, acute otitis media, sinusitis, community-acquired pneumonia.\n  - **Ticarcillin + Clavulanate** (historical/anti-pseudomonal).\n- **Other β-lactamase inhibitors:** **Sulbactam** (+ ampicillin), **Tazobactam** (+ piperacillin), **Avibactam** (+ ceftazidime — covers KPC/ESBL).\n- **Key limit:** Clavulanate **does NOT inhibit AmpC or MBL (metallo-β-lactamases)**.",
      },
    ],
    {
      stem: "Why is clavulanic acid classified as a 'suicide inhibitor' of bacterial β-lactamases?",
      explanation: "It acts as a substrate analogue that reacts with the β-lactamase active site and irreversibly inactivates the enzyme.",
      options: ["It kills bacterial ribosomes permanently", "It covalently and irreversibly inactivates the β-lactamase enzyme after binding", "It prevents penicillin absorption", "It kills mammalian cells"],
      correctIdx: 1,
    },
    {
      stem: "Which notable adverse effect limits prolonged courses of co-amoxiclav (amoxicillin–clavulanate)?",
      explanation: "Clavulanic acid adds a notable risk of diarrhoea and rare cholestatic hepatitis.",
      options: ["Ototoxicity", "Diarrhoea and rare cholestatic jaundice", "Red-man syndrome", "Grey baby syndrome"],
      correctIdx: 1,
    },
    "Explain why clavulanic acid is combined with amoxicillin, its mechanism as a suicide inhibitor, clinical uses, and limitations.",
    "1. Weak intrinsic activity; structural β-lactam mimic.\n2. Suicide inhibition (irreversible covalent inactivation of Class A β-lactamase).\n3. Extended spectrum (MSSA, H. influenzae, M. catarrhalis, Bacteroides, some Enterobacterales).\n4. Uses (bites, SSTI, sinusitis, otitis media, UTI) + ADRs (diarrhoea, cholestatic hepatitis) + no MRSA/AmpC/MBL activity.",
    [
      ["Why doesn't co-amoxiclav work against MRSA?", "MRSA resistance is due to altered PBP2a (mecA gene), NOT β-lactamase production."],
      ["Three classic β-lactam + β-lactamase inhibitor pairs?", "Amoxicillin–clavulanate, Ampicillin–sulbactam, Piperacillin–tazobactam."],
    ]
  ),
  makePharm(
    "definition-factors-affecting-bioavailability",
    "Bioavailability (F) is the fraction of an administered drug reaching systemic circulation unchanged; governed by solubility, absorption, gut/hepatic first-pass metabolism, and formulation.",
    10,
    [
      {
        key: "definition",
        heading: "Definition & Formula",
        md: "**Bioavailability (F):** The **fraction (percentage) of an administered dose of unchanged drug that reaches the systemic circulation** (and the rate at which it arrives). For IV administration, **F = 100% (1.0)**.\n\n`F = (AUC_oral / AUC_IV) × (Dose_IV / Dose_oral)`",
      },
      {
        key: "factors",
        heading: "Major Factors Affecting Bioavailability",
        md: "1. **First-Pass (Presystemic) Metabolism (MAJOR):** High hepatic/gut extraction (e.g., **propranolol, GTN, lignocaine, morphine**) dramatically lowers oral `F`.\n2. **Physicochemical properties:** Hydrophilic/ionised drugs cross poorly; very lipophilic drugs dissolve poorly (need balance).\n3. **Disintegration & Dissolution / Particle size:** Smaller particle size & crystal polymorphism speed dissolution (e.g., digoxin, griseofulvin).\n4. **GI factors:** Gastric emptying, food interactions (fat boosts griseofulvin; Ca²⁺ chelates **tetracyclines**), gut pH, P-glycoprotein efflux.\n5. **Disease states:** Cirrhosis / portosystemic shunting (**↑F** of high-extraction drugs!), malabsorption.",
      },
    ],
    {
      stem: "Which route of drug administration always has a bioavailability (F) of 100% by definition?",
      explanation: "Intravenous administration delivers 100% of unchanged drug directly into systemic circulation.",
      options: ["Oral", "Sublingual", "Intravenous (IV)", "Rectal"],
      correctIdx: 2,
    },
    {
      stem: "How does liver cirrhosis affect the oral bioavailability (F) of high-extraction drugs such as propranolol?",
      explanation: "Reduced hepatic extraction and portosystemic shunting bypass first-pass metabolism, increasing oral bioavailability and toxicity risk.",
      options: ["Markedly decreases F", "Increases F due to reduced first-pass extraction", "No effect on F", "Completely stops absorption"],
      correctIdx: 1,
    },
    "Define bioavailability, write its calculation formula, and discuss the major factors affecting oral bioavailability.",
    "1. Definition & AUC formula.\n2. IV F = 100% reference.\n3. Factors: first-pass metabolism (examples), physicochemical (solubility/ionisation/particle size), pharmaceutical formulation, food/GI motility/P-gp, liver disease.\n4. Brief note on **bioequivalence** (Cmax, Tmax, AUC match for generics).",
    [
      ["Why is glyceryl trinitrate (GTN) given sublingually instead of swallowed orally?", "Near-total hepatic first-pass metabolism leaves oral bioavailability <10%; sublingual route drains into SVC bypassing the liver."],
      ["Three PK parameters proving bioequivalence of two formulations?", "AUC (extent), Cmax (peak), and Tmax (rate)."],
    ]
  ),
  makePharm(
    "dopamine-moa-uses",
    "Dopamine displays dose-dependent receptor activation: low dose (D₁ renal vasodilation), medium dose (β₁ cardiac contractility), and high dose (α₁ vasoconstriction).",
    10,
    [
      {
        key: "doses",
        heading: "Dose-Dependent Receptor Actions",
        md: "Endogenous catecholamine precursor to noradrenaline; **does NOT cross BBB**. Given **IV infusion** only:\n\n| Infusion Rate | Dominant Receptor | Primary Effect |\n|---|---|---|\n| **Low (1–2 µg/kg/min)** | **D₁ (dopaminergic)** | Dilates **renal & mesenteric vessels** (↑RBF, mild natriuresis — *not proven to prevent AKI!*) |\n| **Medium (2–10 µg/kg/min)** | **β₁ (cardiac)** | **↑Contractility & CO** with moderate ↑HR |\n| **High (>10 µg/kg/min)** | **α₁ (vascular)** | Potent **vasoconstriction** (↑BP & SVR; ↓renal flow) |",
      },
      {
        key: "uses",
        heading: "Therapeutic Uses & Precautions",
        md: "- **Cardiogenic shock** and **shock with low urine output / oliguria** (historical; **noradrenaline** is now first-line in septic shock due to fewer arrhythmias!).\n- **ADRs:** Tachyarrhythmias, nausea/vomiting, extravasation tissue necrosis (**antidote: local phentolamine infiltration**).",
      },
    ],
    {
      stem: "At medium IV infusion rates (2–10 µg/kg/min), which receptor mediates dopamine's main haemodynamic action?",
      explanation: "Medium doses selectively engage cardiac β₁ receptors to increase contractility and cardiac output.",
      options: ["D₁", "β₁", "α₁", "β₂"],
      correctIdx: 1,
    },
    {
      stem: "Why is dopamine ineffective for treating Parkinson disease despite central dopamine deficiency?",
      explanation: "Dopamine is polar/charged and cannot cross the blood–brain barrier; its precursor levodopa is used instead.",
      options: ["Destroyed by gastric acid only", "Cannot cross the blood–brain barrier", "Lacks CNS receptors", "Causes instant stroke"],
      correctIdx: 1,
    },
    "Describe the dose-dependent receptor actions, therapeutic uses, and adverse effects of dopamine.",
    "1. Three dose ranges table (D1 low, β1 medium, α1 high).\n2. Uses: cardiogenic/hypotensive shock (note noradrenaline preferred in septic shock).\n3. ADRs: arrhythmias, extravasation necrosis (phentolamine rescue); does not cross BBB.",
    [
      ["Local antidote infiltrated for dopamine/noradrenaline IV extravasation?", "Phentolamine (α-blocker — reverses intense local vasoconstriction)."],
      ["Current first-line vasopressor in septic shock (replacing dopamine)?", "Noradrenaline (lower arrhythmia/mortality rate)."],
    ]
  ),
  makePharm(
    "drugs-acting-on-uterus-uterotonic-tocolytic",
    "Uterotonics (oxytocin, ergometrine, misoprostol) contract the myometrium for labour induction and PPH; tocolytics (atosiban, nifedipine, β₂ agonists, MgSO₄) delay preterm labour.",
    12,
    [
      {
        key: "groups",
        heading: "Uterotonics (Oxytocics) vs Tocolytics",
        md: "**A. Uterotonics (Stimulate uterine contraction):**\n- **Oxytocin:** IV/IM; **DOC for labour induction/augmentation & PPH prophylaxis** (rhythmic contractions; preserves relaxation!). Water intoxication at high IV doses.\n- **Ergot alkaloids (Ergometrine / Methylergometrine):** Tonic sustained spasm — **NEVER for labour induction** (risks foetal hypoxia/rupture!); **PPH control only** (avoid in hypertension/pre-eclampsia!).\n- **Prostaglandins:** **Misoprostol (PGE₁)** (PPH, medical abortion, cervical ripening), **Dinoprostone (PGE₂)** (cervical ripening), **Carboprost (15-methyl PGF₂α)** (refractory PPH — avoid in **asthma**!).\n\n**B. Tocolytics (Relax uterus — delay preterm labour 48 h for steroids):**\n- **Nifedipine (CCB)** — widely preferred first-line.\n- **Atosiban** (oxytocin receptor antagonist).\n- **β₂ agonists:** **Ritodrine, Terbutaline** (risk: pulmonary oedema, tachycardia, hyperglycaemia).\n- **MgSO₄** (also neuroprotective for preterm foetus), **Indomethacin** (before 32 wk; PDA closure risk).",
      },
    ],
    {
      stem: "Why is methylergometrine strictly contraindicated for inducing labour before delivery of the foetus?",
      explanation: "Ergot alkaloids produce sustained tetanic uterine spasm without relaxation, cutting placental blood flow and risking uterine rupture.",
      options: ["Ineffective before term", "Causes tonic tetanic contraction risking foetal asphyxia/uterine rupture", "Closes ductus arteriosus", "Causes severe hypoglycaemia"],
      correctIdx: 1,
    },
    {
      stem: "Which prostaglandin used for refractory PPH must be avoided in patients with bronchial asthma?",
      explanation: "Carboprost (PGF₂α analogue) causes potent bronchospasm in asthmatic patients.",
      options: ["Misoprostol (PGE₁)", "Dinoprostone (PGE₂)", "Carboprost (PGF₂α)", "Oxytocin"],
      correctIdx: 2,
    },
    "Classify uterine stimulants (uterotonics) and uterine relaxants (tocolytics), with major indications and contraindications.",
    "1. Uterotonics: oxytocin (induction + PPH), ergometrine/methylergometrine (PPH only, avoid HTN), prostaglandins (misoprostol, dinoprostone, carboprost — avoid asthma).\n2. Tocolytics: nifedipine, atosiban, β₂ agonists (ritodrine), MgSO₄, indomethacin (<32 wk).",
    [
      ["Why is the primary goal of tocolytics ~48 hours of delay?", "To allow antenatal corticosteroids (betamethasone/dexamethasone) to mature foetal lung surfactant."],
      ["Water-retention adverse effect of high-dose IV oxytocin?", "Hyponatraemia / water intoxication (structural similarity to ADH)."],
    ]
  ),
  makePharm(
    "drugs-for-hypertensive-emergency",
    "Hypertensive emergency (>180/120 mmHg WITH acute target-organ damage) requires titratable IV agents (labetalol, nicardipine, nitroprusside, clevidipine, esmolol); aim to lower MAP ≤20–25% in 1st hour.",
    10,
    [
      {
        key: "drugs",
        heading: "Key IV Drugs & Organ-Specific Choices",
        md: "**Goal:** Controlled reduction of **MAP by ≤20–25% in the first hour** (avoid sudden hypotension → watershed stroke/ischaemia).\n\n- **Sodium Nitroprusside:** Direct NO donor (arteriolar + venous); rapid onset/offset. **ADR:** **Cyanide/thiocyanate toxicity** (prolonged use / renal failure → treat with hydroxocobalamin / sodium thiosulphate).\n- **IV Labetalol (α₁ + β blocker):** **Preferred in pregnancy/pre-eclampsia, aortic dissection, acute stroke**.\n- **IV Nicardipine / Clevidipine (DHP CCBs):** Titratable smooth arterial dilation — acute stroke/post-op HTN.\n- **IV Nitroglycerin (GTN):** Venodilator — **preferred in acute MI / pulmonary oedema**.\n- **IV Esmolol:** Ultra-short β₁ blocker — **aortic dissection** (with vasodilator!).\n- **IV Hydralazine:** Severe **pre-eclampsia / eclampsia** (unpredictable peak; fallback).",
      },
    ],
    {
      stem: "Which toxic metabolite accumulates during prolonged high-dose Sodium Nitroprusside infusion?",
      explanation: "Nitroprusside releases cyanide ions (converted to thiocyanate renally), risking metabolic acidosis and cellular hypoxia.",
      options: ["Acetylcholine", "Cyanide (and thiocyanate)", "Metformin", "Salicylate"],
      correctIdx: 1,
    },
    {
      stem: "Which IV antihypertensive is preferred for hypertensive emergency complicated by acute pulmonary oedema / MI?",
      explanation: "IV Nitroglycerin lowers preload and dilates epicardial coronaries without inducing coronary steal.",
      options: ["Hydralazine", "Nitroglycerin (GTN)", "Diazoxide", "Propranolol"],
      correctIdx: 1,
    },
    "Enumerate five IV drugs used in hypertensive emergency with their mechanism, specific preferred clinical scenarios, and key precautions.",
    "1. Definition (>180/120 + target-organ damage) & MAP goal (≤20–25% in 1 h).\n2. Drugs: Nitroprusside (cyanide toxicity), Labetalol (pregnancy/dissection), Nicardipine, GTN (MI/pulmonary oedema), Esmolol (dissection), Hydralazine (eclampsia).\n3. Contrast with urgency (oral therapy).",
    [
      ["Why must a β-blocker (esmolol/labetalol) precede vasodilators in acute aortic dissection?", "To blunt reflex tachycardia and reduce aortic wall shear stress (dP/dt)."],
      ["Why is sublingual nifedipine no longer used in hypertensive urgency?", "Causes unpredictable precipitous BP drop risking myocardial/cerebral ischaemia."],
    ]
  ),
  makePharm(
    "efficacy-v-s-potency",
    "Potency (EC₅₀) describes the concentration needed for 50% effect (x-axis position); Efficacy (Emax) describes the maximal achievable response (y-axis height) — efficacy matters more clinically.",
    8,
    [
      {
        key: "comparison",
        heading: "Side-by-Side Comparison (Log Dose–Response Curve)",
        md: "| Feature | Potency | Efficacy |\n|---|---|---|\n| **Definition** | Amount/dose of drug required to produce a given effect (**EC₅₀ / ED₅₀**) | **Maximum response (Emax)** the drug can ever produce regardless of dose |\n| **Graph position** | **Left–right** on x-axis (left = more potent!) | **Height (plateau)** on y-axis (higher = more efficacious!) |\n| **Classic example** | **Buprenorphine** (high potency, low ceiling) vs **Morphine** | **Morphine** (higher Emax / ceiling!) vs **Codeine / NSAIDs** |\n| **Diuretic example** | **Bumetanide** (1 mg) > **Furosemide** (40 mg) — more potent | **Equal maximal efficacy** (both loop diuretics!) |\n| **Clinical importance** | Determines dose size only | **FAR MORE IMPORTANT** — determines clinical ceiling! |",
      },
    ],
    {
      stem: "On a log dose–response curve, a drug shifted to the LEFT with a LOWER plateau compared with morphine has:",
      explanation: "Left shift = lower EC₅₀ (higher potency); lower plateau = lower Emax (lower efficacy).",
      options: ["Lower potency, higher efficacy", "Higher potency, lower efficacy", "Higher potency, higher efficacy", "Equal potency and efficacy"],
      correctIdx: 1,
    },
    {
      stem: "Bumetanide (1 mg) and furosemide (40 mg) produce identical maximal natriuresis. Which statement is true?",
      explanation: "Bumetanide achieves the same Emax at a 40× lower dose — more potent, equally efficacious.",
      options: ["Furosemide is more potent", "Bumetanide is more potent but equally efficacious", "Bumetanide is more efficacious", "They have equal EC₅₀"],
      correctIdx: 1,
    },
    "Differentiate between drug potency and efficacy using a labelled dose–response curve explanation and clinical examples.",
    "1. Definitions: EC₅₀/ED₅₀ (potency) vs Emax (efficacy).\n2. Curve axes: horizontal shift vs vertical height.\n3. Examples: bumetanide vs furosemide; morphine vs codeine/buprenorphine.\n4. State why efficacy is clinically more critical.",
    [
      ["Effect of a competitive antagonist on agonist EC₅₀ and Emax?", "Increases EC₅₀ (shifts curve right = ↓potency); Emax unchanged (surmountable)."],
      ["Effect of a non-competitive antagonist on agonist Emax?", "Decreases Emax (lower ceiling = ↓efficacy)."],
    ]
  ),
  makePharm(
    "examples-of-hit-run-drugs-suicide-inhibitors",
    "'Hit-and-run' drugs have brief plasma presence yet long-lasting pharmacodynamic effects via irreversible covalent target binding; suicide inhibitors turn the enzyme's own catalysis against itself.",
    8,
    [
      {
        key: "examples",
        heading: "Definitions & Classic High-Yield Examples",
        md: "**1. 'Hit-and-Run' Drugs:** Drugs whose biological effect **outlasts their measurable plasma half-life** because they **irreversibly bind/inactivate** their enzyme or target — recovery requires **de novo synthesis** of new protein!\n- **Omeprazole (PPI):** Plasma `t½ ~1 h`, effect lasts **24–48 h** (covalent H⁺/K⁺-ATPase bond).\n- **Aspirin:** Plasma `t½ ~15–20 min`, antiplatelet effect **7–10 days** (irreversible platelet COX-1).\n- **Reserpine:** Irreversibly damages VMAT vesicles (weeks).\n- **Organophosphates:** Irreversible AChE phosphorylation ('ageing').\n- **MAO inhibitors (Phenelzine/Tranylcypromine):** Effect lasts ~2 weeks.\n\n**2. Suicide Inhibitors (Mechanism-Based Inactivators):** Unreactive analogues converted by the **enzyme's own catalytic mechanism** into a covalent killer:\n- **Clavulanic acid** (β-lactamase), **Sulbactam**, **Tazobactam**.\n- **Allopurinol** (→ oxypurinol on xanthine oxidase), **Selegiline** (MAO-B), **Finasteride** (5α-reductase), **Vigabatrin** (GABA-transaminase), **Eflornithine** (ornithine decarboxylase).",
      },
    ],
    {
      stem: "Which drug exemplifies a 'hit-and-run' effect where a 1-hour plasma half-life suppresses acid secretion for over 24 hours?",
      explanation: "Omeprazole covalently binds gastric parietal H⁺/K⁺-ATPase; acid recovery awaits fresh pump synthesis.",
      options: ["Ranitidine", "Omeprazole", "Antacid magnesium hydroxide", "Furosemide"],
      correctIdx: 1,
    },
    {
      stem: "Which antiepileptic drug acts as a suicide inhibitor of GABA-transaminase?",
      explanation: "Vigabatrin irreversibly inactivates GABA-transaminase via mechanism-based inhibition, elevating brain GABA.",
      options: ["Phenytoin", "Vigabatrin", "Ethosuximide", "Lamotrigine"],
      correctIdx: 1,
    },
    "Define hit-and-run drugs and suicide inhibitors, providing four classic examples of each with their target enzyme.",
    "1. Hit-and-run definition (effect >> plasma t½, de novo resynthesis needed) + examples: omeprazole, aspirin, reserpine, MAOIs, organophosphates.\n2. Suicide inhibitor definition (enzyme converts substrate analogue into irreversible blocker) + examples: clavulanic acid, allopurinol, selegiline, vigabatrin, finasteride, eflornithine.",
    [
      ["Why does aspirin inhibit platelets for 7–10 days despite a 15-minute plasma half-life?", "Platelets lack nuclei and cannot synthesise new COX-1 after irreversible acetylation."],
      ["Suicide inhibitor used in African trypanosomiasis (sleeping sickness)?", "Eflornithine (irreversibly inhibits ornithine decarboxylase)."],
    ]
  ),
  makePharm(
    "factors-modifying-drug-action",
    "Drug response varies across individuals due to age, body weight, sex/pregnancy, genetics (pharmacogenetics), route/timing, organ disease, drug interactions, tolerance, and placebo effect.",
    10,
    [
      {
        key: "factors",
        heading: "Systematic Checklist of Modifying Factors",
        md: "1. **Body Size / Weight & Age:** Neonates (↓glucuronidation → **grey baby syndrome** with chloramphenicol); elderly (↓GFR, ↓albumin, ↑sensitivity to sedatives).\n2. **Sex & Physiological States:** Pregnancy (↑GFR, teratogenicity), lactation.\n3. **Genetics (Pharmacogenetics):** **Slow vs rapid acetylators** (isoniazid peripheral neuropathy vs loss of efficacy), **G6PD deficiency** (primaquine/dapsone haemolysis), **atypical pseudocholinesterase** (succinylcholine apnoea).\n4. **Route & Time of Administration:** IV vs oral (first-pass), **chronopharmacology** (statins at night!).\n5. **Pathological States:** **Liver disease** (↓clearance, ↓albumin) & **renal disease** (adjust **gentamicin/digoxin/vancomycin**).\n6. **Drug Interactions & Prior Exposure:** CYP inducers/inhibitors, **tolerance**, **tachyphylaxis** (rapid desensitisation — ephedrine/nitrates), **dependence**.\n7. **Psychological Factors:** **Placebo effect** (inert substance producing measurable expectation-driven improvement).",
      },
    ],
    {
      stem: "An inherited deficiency of atypical plasma pseudocholinesterase causes prolonged apnoea after administration of:",
      explanation: "Succinylcholine is normally rapidly hydrolysed by plasma butyrylcholinesterase (pseudocholinesterase).",
      options: ["Atracurium", "Succinylcholine", "Vecuronium", "Midazolam"],
      correctIdx: 1,
    },
    {
      stem: "Which phenomenon describes rapid loss of drug responsiveness after repeated doses given over a short time?",
      explanation: "Tachyphylaxis develops acutely (e.g., ephedrine depleting NA stores or nitrates depleting thiol groups).",
      options: ["Idiosyncrasy", "Tachyphylaxis", "Cumulative toxicity", "Supersensitivity"],
      correctIdx: 1,
    },
    "Enumerate and briefly explain six important patient and drug factors modifying drug action with clinical examples.",
    "Cover: (1) Age/weight (chloramphenicol neonate, elderly GFR), (2) Pharmacogenetics (G6PD, NAT2 acetylators, pseudocholinesterase), (3) Organ disease (renal/hepatic), (4) Drug interactions (CYP inducers/inhibitors), (5) Tolerance/tachyphylaxis, (6) Route/timing/placebo.",
    [
      ["Why are slow acetylators prone to isoniazid-induced peripheral neuropathy?", "Decreased NAT2 metabolism leaves higher parent INH levels that form hydrazones depleting pyridoxine (B6)."],
      ["Why should short-acting statins (simvastatin) be taken at bedtime?", "Hepatic HMG-CoA reductase cholesterol synthesis peaks overnight."],
    ]
  ),
  makePharm(
    "lmwh-v-s-fondaparinux",
    "LMWH (enoxaparin) inhibits Factor Xa >> IIa via antithrombin III; Fondaparinux is a synthetic ultra-selective pentasaccharide inhibiting pure Factor Xa with virtually zero HIT risk.",
    8,
    [
      {
        key: "comparison",
        heading: "LMWH vs Fondaparinux Comparison",
        md: "| Feature | LMWH (Enoxaparin, Dalteparin) | Fondaparinux |\n|---|---|---|\n| **Chemical nature** | Depolymerised heparin chains (~4–5 kDa) | **Synthetic pentasaccharide** (exact AT-III binding unit) |\n| **Target** | **Xa : IIa ≈ 3–4 : 1** (via AT-III) | **PURE Factor Xa** (no IIa effect!) |\n| **Half-life & dosing** | 4–6 h (SC once/twice daily) | **~17 h** (**SC once daily**) |\n| **HIT risk** | Low (~0.5–1%, **still contraindicated in HIT**) | **Virtually zero** (safe in HIT history!) |\n| **Renal caution** | Dose-adjust if CrCl <30 mL/min | **Contraindicated if CrCl <30 mL/min** |\n| **Protamine reversal** | **Partial (~60%)** | **None (ineffective!)** |",
      },
    ],
    {
      stem: "Which statement correctly describes the mechanism of Fondaparinux?",
      explanation: "Fondaparinux is a synthetic pentasaccharide that selectively activates AT-III to inhibit Factor Xa exclusively.",
      options: ["Inhibits IIa directly without AT-III", "Binds AT-III to inhibit pure Factor Xa (zero IIa activity)", "Inhibits VKORC1", "Dissolves formed fibrin"],
      correctIdx: 1,
    },
    {
      stem: "How well does protamine sulphate reverse bleeding caused by Fondaparinux?",
      explanation: "Protamine sulphate neutralises UFH (~100%) and LMWH (~60%), but has NO reversing effect on fondaparinux.",
      options: ["100% effective", "60% effective", "Ineffective", "Enhances bleeding"],
      correctIdx: 2,
    },
    "Compare Low-Molecular-Weight Heparin (LMWH) and Fondaparinux across structure, mechanism, kinetics, HIT risk, and reversal.",
    "Comparison table: source/size, Xa:IIa ratio, half-life/dosing, renal excretion (CrCl <30), HIT risk (low vs near-zero), protamine reversal (~60% vs none).",
    [
      ["Why is fondaparinux too short to inhibit Factor IIa (thrombin)?", "Factor IIa inhibition requires a heparin chain ≥18 saccharides to physically bridge AT-III and thrombin; fondaparinux has only 5."],
      ["Main clinical role of fondaparinux?", "DVT/PE prophylaxis & treatment, ACS, and safe alternative in patients with HIT history."],
    ]
  ),
  makePharm(
    "metronidazole-moa-uses-adr",
    "Metronidazole is a nitroimidazole prodrug activated under anaerobic conditions into cytotoxic nitro-radicals that break DNA; DOC for Trichomonas, Giardia, Amoebiasis, C. difficile, and anaerobes.",
    10,
    [
      {
        key: "moa",
        heading: "Selective Anaerobic Mechanism & Major Uses",
        md: "**MOA:** Enters cells by diffusion; inside **anaerobes & microaerophilic protozoa** (low redox potential via ferredoxin/PFOR), its **nitro group is reduced** → generates **reactive cytotoxic nitro free radicals** that **damage microbial DNA** (cidal!). *Aerobes cannot reduce it → spared!*\n\n- **Classic Mnemonic Uses (GET GAP on the Metro!):**\n  - **G**iardiasis\n  - **E**ntamoeba histolytica (**intestinal & liver abscess** — add luminal amoebicide!)\n  - **T**richomonas vaginalis (treat partner!)\n  - **G**ardnerella (bacterial vaginosis)\n  - **A**naerobic bacteria (*Bacteroides fragilis*, brain/lung/dental abscesses, surgical prophylaxis)\n  - **P**seudomembranous colitis (*C. difficile* — oral fallback/adjunct) & ***H. pylori*** triple/quadruple therapy.",
      },
      {
        key: "adr",
        heading: "Adverse Effects & Interaction",
        md: "- **Metallic taste**, nausea, anorexia, dry mouth.\n- **Disulfiram-like reaction with alcohol** (flushing, throbbing headache, vomiting — strictly avoid alcohol during + 48 h after!).\n- **Dark/reddish-brown urine**, **reversible peripheral neuropathy** (prolonged use), rare cerebellar ataxia/seizures.",
      },
    ],
    {
      stem: "Why is metronidazole selectively bactericidal against obligate anaerobes while sparing aerobic bacteria?",
      explanation: "Anaerobic ferredoxin/PFOR enzymes reduce the nitro group into toxic DNA-cleaving free radicals; aerobes lack this reducing environment.",
      options: ["Inhibits 70S ribosomes only in anaerobes", "Requires anaerobic reduction to generate DNA-damaging nitro radicals", "Cannot enter aerobic cells", "Inhibits ergosterol"],
      correctIdx: 1,
    },
    {
      stem: "Which beverage or agent must be strictly avoided during metronidazole therapy and for 48 hours afterwards?",
      explanation: "Metronidazole produces an unpleasant disulfiram-like reaction when combined with ethanol.",
      options: ["Orange juice", "Alcohol", "Milk", "Green tea"],
      correctIdx: 1,
    },
    "Describe the mechanism of action, six major clinical uses, and adverse effects/interactions of metronidazole.",
    "1. Nitroimidazole prodrug → anaerobic reduction → cytotoxic free radicals → DNA cleavage.\n2. Uses: Amoebiasis, Giardiasis, Trichomoniasis, BV, Anaerobic infections (*Bacteroides*), *H. pylori*, *C. diff*.\n3. ADRs: metallic taste, disulfiram reaction with alcohol, peripheral neuropathy, dark urine.",
    [
      ["Why must a luminal amoebicide (diloxanide/paromomycin) follow metronidazole in amoebic liver abscess?", "Metronidazole is completely absorbed proximally and fails to eradicate colonic luminal cysts."],
      ["Safer alternative with longer half-life and once-daily dosing vs metronidazole?", "Tinidazole (or ornidazole)."],
    ]
  ),
];
