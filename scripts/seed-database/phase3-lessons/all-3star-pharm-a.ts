import type { Phase3LessonSeed } from "./types";

function makePharmLesson(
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
    subject: "PHARMACOLOGY",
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
          explanation: idx === mcq.correctIdx ? mcq.explanation : "Incorrect — review the lesson above.",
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
          explanation: idx === mcq2.correctIdx ? mcq2.explanation : "Incorrect — check the exam points.",
        })),
      },
    ],
    saq: { stem: saqStem, modelAnswerOutline: saqOutline, marks: 5 },
    flashcards: flashcards.map(([front, back]) => ({ front, back })),
  };
}

export const ALL_3STAR_PHARM_A: Phase3LessonSeed[] = [
  makePharmLesson(
    "ace-inhibitors-beta-blockers-in-chf",
    "Disease-modifying neurohormonal blockade in HFrEF: how ACE inhibitors and selected β-blockers reduce remodelling, hospitalisation, and mortality.",
    25,
    [
      { key: "acei", heading: "1. ACE Inhibitors in Heart Failure", md: "- **Mechanisms of benefit:** ↓ Ang II & aldosterone → ↓ preload (venodilation) + ↓ afterload (arteriolar dilation) + prevents pathological **ventricular remodelling**.\n- **Key agents:** Ramipril, Enalapril, Lisinopril (start low, titrate slowly).\n- **Monitor:** Serum K⁺ & creatinine; switch to ARB if dry cough develops." },
      { key: "bb", heading: "2. β-Blockers in Chronic Stable HFrEF", md: "- **Mortality-proven agents:** **Metoprolol succinate, Bisoprolol, Carvedilol, Nebivolol** (NOT atenolol!).\n- **Rationale:** Blunt chronic toxic sympathetic overdrive, lower HR (prolongs diastolic filling), reverse remodelling, and prevent sudden arrhythmic death.\n- **Rule:** NEVER initiate during **acute decompensated** pulmonary oedema — start only once patient is euvolaemic and stable." },
    ],
    { stem: "Which β-blocker is NOT proven to reduce mortality in chronic heart failure (HFrEF)?", explanation: "Only carvedilol, bisoprolol, metoprolol succinate, and nebivolol carry proven HFrEF survival benefit.", options: ["Bisoprolol", "Carvedilol", "Atenolol", "Metoprolol succinate"], correctIdx: 2 },
    { stem: "ACE inhibitors primarily slow progression of chronic heart failure by:", explanation: "Blocking Ang II and aldosterone attenuates preload, afterload, and maladaptive cardiac remodelling.", options: ["Directly increasing intracellular Ca²⁺", "Preventing neurohormonal remodelling and reducing afterload", "Blocking cardiac Na⁺/K⁺-ATPase", "Inducing tachycardia"], correctIdx: 1 },
    "Explain the therapeutic rationale and precautions for combining ACE inhibitors and β-blockers in chronic CHF.",
    "1. Neurohormonal hypothesis (RAAS + sympathetic overdrive)\n2. ACEi haemodynamic & anti-remodelling benefits\n3. Proven β-blockers list + start-low/go-slow euvolaemia rule\n4. Monitoring (BP, HR, K⁺, Cr).",
    [["4 HFrEF β-blockers", "Bisoprolol, Carvedilol, Metoprolol succinate, Nebivolol."], ["Acute CHF rule", "Never start β-blockers during acute decompensated pulmonary oedema."]]
  ),
  makePharmLesson(
    "adrenaline-la-advantage",
    "Why adding low-concentration vasoconstrictor adrenaline (1:100,000–1:200,000) improves local anaesthetic duration, safety, and surgical field clarity.",
    15,
    [
      { key: "adv", heading: "1. Five Key Advantages & Contraindications", md: "**Advantages:**\n1. **Prolongs duration** of anaesthesia (slows vascular washout).\n2. **Reduces systemic toxicity** (lowers peak plasma LA level).\n3. **Reduces intraoperative bleeding** (α₁ vasoconstriction).\n4. **Increases block intensity** (more drug reaches nerve).\n5. **Allows smaller total LA dose**.\n\n**Contraindications (End-arteries & Cardiac Risk):** Digits, toes, nose, ear pinna, penis (ischaemic necrosis risk), severe hypertension, uncontrolled thyrotoxicosis, pheochromocytoma, arrhythmias." },
    ],
    { stem: "Combining adrenaline with lignocaine should be STRICTLY avoided during:", explanation: "α₁ vasoconstriction in end-arteries (ring block of fingers, toes, pinna, nose, penis) risks ischaemic gangrene.", options: ["Dental inferior alveolar block", "Digital ring block", "Abdominal skin excision", "Scalp laceration repair"], correctIdx: 1 },
    { stem: "The primary pharmacokinetic reason adrenaline lowers lignocaine toxicity is:", explanation: "Local vasoconstriction slows systemic vascular absorption, reducing peak plasma concentration.", options: ["Induces liver CYP3A4", "Slows systemic absorption from injection site", "Chelate-binds lignocaine", "Increases renal excretion"], correctIdx: 1 },
    "List the advantages and contraindications of combining adrenaline with local anaesthetics.",
    "1. Mechanism (α₁ vasoconstriction)\n2. Five advantages (duration, toxicity, bleeding, intensity, lower dose)\n3. End-artery & cardiovascular contraindications.",
    [["Standard LA + Epi ratio", "1:100,000 to 1:200,000 adrenaline."], ["Avoid in end-arteries", "Digits, toes, tip of nose, pinna, penis."]]
  ),
  makePharmLesson(
    "aminoglycosides-moa-drugs-uses-adr",
    "Concentration-dependent bactericidal 30S protein-synthesis inhibitors (Gentamicin, Amikacin, Streptomycin) with classic oto-/nephro-/neuro-toxicity.",
    25,
    [
      { key: "moa", heading: "1. Mechanism & Drugs", md: "- **Drugs:** Streptomycin, **Gentamicin**, **Amikacin** (most resistant to bacterial enzymes), Tobramycin, Neomycin (topical/gut).\n- **MOA:** Oxygen-dependent active transport into bacteria → irreversibly bind **30S ribosomal subunit** → misreading of mRNA + block initiation → **bactericidal** (concentration-dependent killing + **post-antibiotic effect**).\n- **Spectrum:** Aerobic **Gram-negative bacilli** (*Pseudomonas*, *Enterobacteriaceae*). **Zero activity against anaerobes** (oxygen needed for uptake!)." },
      { key: "adr", heading: "2. Classic Toxicity Triad", md: "1. **Ototoxicity** (irreversible; vestibular + cochlear hair cell damage).\n2. **Nephrotoxicity** (usually reversible acute tubular necrosis; worse with loop diuretics/vancomycin).\n3. **Neuromuscular blockade** (rare apnoea — inhibits presynaptic ACh release; avoid in myasthenia gravis)." },
    ],
    { stem: "Why are aminoglycosides inherently ineffective against strict anaerobic bacteria?", explanation: "Uptake of aminoglycosides across the bacterial inner membrane requires oxygen-dependent active transport.", options: ["Lack of 30S ribosomes", "Oxygen-dependent transport required for uptake", "Thick LPS layer", "High β-lactamase production"], correctIdx: 1 },
    { stem: "Which property justifies once-daily high-dose administration of gentamicin?", explanation: "Concentration-dependent bactericidal killing combined with a prolonged post-antibiotic effect (PAE) improves efficacy and lowers renal uptake.", options: ["Time-dependent killing", "Concentration-dependent killing + Post-antibiotic effect", "Long hepatic metabolism", "Complete oral absorption"], correctIdx: 1 },
    "Describe the mechanism of action, antibacterial spectrum, and major adverse effects of aminoglycosides.",
    "1. Drugs & parenteral requirement (polar cations)\n2. 30S binding, O₂-dependent uptake, bactericidal + PAE\n3. Gram-negative aerobic spectrum & TB (streptomycin/amikacin)\n4. Ototoxicity, nephrotoxicity, NM blockade.",
    [["Aminoglycoside triad", "Ototoxicity · Nephrotoxicity · Neuromuscular blockade."], ["Broadest enzyme resistance", "Amikacin (resists most aminoglycoside-modifying enzymes)."]]
  ),
  makePharmLesson(
    "anti-emetic-agents",
    "Classification of anti-emetics targeting CTZ, vomiting centre, and GI tract — 5-HT₃ antagonists, D₂ blockers, H₁/M₁ agents, and NK₁ antagonists.",
    20,
    [
      { key: "cls", heading: "1. Receptor-Based Classification", md: "| Class | Key Drugs | Best Clinical Use |\n| --- | --- | --- |\n| **5-HT₃ antagonists** | **Ondansetron**, Granisetron, Palonosetron | **Chemotherapy (CINV)**, post-op nausea, radiation |\n| **D₂ blockers / Prokinetics** | **Metoclopramide**, Domperidone | Gastroparesis, migraine nausea, drug-induced emesis |\n| **NK₁ antagonists** | **Aprepitant**, Fosaprepitant | Delayed chemotherapy emesis (with ondansetron + dexamethasone) |\n| **Antimuscarinic (M₁)** | **Hyoscine (Scopolamine)** patch | **Motion sickness** prophylaxis |\n| **H₁ antihistamines** | Promethazine, **Doxylamine (+ B₆)** | Motion sickness, morning sickness in pregnancy |" },
    ],
    { stem: "Which agent is the drug of choice specifically for preventing motion sickness?", explanation: "Scopolamine (hyoscine) blocks vestibular muscarinic (M₁) input to the vomiting centre.", options: ["Ondansetron", "Hyoscine (Scopolamine)", "Aprepitant", "Domperidone"], correctIdx: 1 },
    { stem: "Unlike metoclopramide, domperidone rarely causes extrapyramidal symptoms because it:", explanation: "Domperidone does not readily cross the blood-brain barrier.", options: ["Blocks 5-HT₃ receptors", "Poorly crosses the blood-brain barrier", "Activates NK₁ receptors", "Is rapidly inactivated in stomach"], correctIdx: 1 },
    "Classify anti-emetic drugs and state the specific indication for each major class.",
    "1. CTZ vs vestibular vs GI pathway overview\n2. 5-HT₃, NK₁, D₂, H₁, M₁ classes with prototype drugs\n3. Matching indications (CINV, motion sickness, pregnancy, gastroparesis).",
    [["Pregnancy first-line", "Doxylamine + Pyridoxine (Vitamin B₆)."], ["Delayed CINV add-on", "Aprepitant (NK₁ antagonist) + Dexamethasone."]]
  ),
  makePharmLesson(
    "barbiturates-v-s-bzd-difference",
    "Direct mechanistic and safety comparison explaining why benzodiazepines replaced barbiturates for anxiety, insomnia, and seizures.",
    15,
    [
      { key: "table", heading: "1. Barbiturates vs Benzodiazepines", md: "| Feature | Benzodiazepines (Diazepam) | Barbiturates (Phenobarbitone) |\n| --- | --- | --- |\n| GABA_A Cl⁻ channel effect | **↑ Frequency** of opening | **↑ Duration** of opening (direct activation at high dose!) |\n| Safety / Therapeutic index | **High** (ceiling on CNS depression) | **Low** (fatal respiratory arrest in overdose) |\n| Specific antidote | **Flumazenil** | **None** (supportive + alkalinisation) |\n| CYP450 enzyme induction | Minimal / None | **Strong inducer** (major drug interactions) |\n| Dependence & withdrawal | Moderate | Severe |" },
    ],
    { stem: "At the GABA_A receptor, benzodiazepines increase the _______ whereas barbiturates increase the _______ of Cl⁻ channel opening.", explanation: "Classic exam pairing: BZDs increase frequency (requiring GABA); barbiturates increase duration (and directly open channels at high doses).", options: ["Duration; Frequency", "Frequency; Duration", "Voltage; Current", "Conductance; Threshold"], correctIdx: 1 },
    { stem: "The specific competitive antidote for benzodiazepine overdose is:", explanation: "Flumazenil antagonises the benzodiazepine binding site on GABA_A receptors.", options: ["Naloxone", "Flumazenil", "Atropine", "N-acetylcysteine"], correctIdx: 1 },
    "Differentiate benzodiazepines from barbiturates and explain why BZDs are clinically preferred.",
    "1. GABA_A Cl⁻ frequency vs duration\n2. Therapeutic index & respiratory depression ceiling\n3. Antidote (flumazenil), CYP induction, abuse/withdrawal profile.",
    [["BZD vs Barbiturate", "BZD = Frequency + Flumazenil + High TI; Barbiturate = Duration + No antidote + CYP inducer."]]
  ),
  makePharmLesson(
    "bronchodilators",
    "Core pharmacotherapy classes that relax bronchial smooth muscle: β₂ agonists (SABA/LABA), antimuscarinics (SAMA/LAMA), and methylxanthines.",
    20,
    [
      { key: "cls", heading: "1. Three Major Bronchodilator Classes", md: "1. **β₂-Adrenoceptor Agonists (Gs → ↑ cAMP):**\n   - **SABA:** **Salbutamol**, Terbutaline (acute rescue; tremor/tachycardia/↓ K⁺).\n   - **LABA:** Salmeterol, Formoterol (maintenance **ALWAYS combined with ICS** in asthma).\n2. **Antimuscarinics (M₃ block → ↓ cGMP):**\n   - **SAMA:** Ipratropium · **LAMA:** **Tiotropium** (first-line maintenance in **COPD**).\n3. **Methylxanthines (PDE inhibition → ↑ cAMP + adenosine block):** **Theophylline**, Aminophylline (**narrow therapeutic index**; seizures/arrhythmias)." },
    ],
    { stem: "Long-acting β₂-agonists (LABAs) should NEVER be used as monotherapy in asthma because they:", explanation: "Unopposed LABA monotherapy increases risk of severe asthma exacerbations and mortality — always pair with an inhaled corticosteroid (ICS).", options: ["Cause severe hypoglycaemia", "Increase asthma-related mortality without ICS", "Have zero bronchodilator effect", "Induce rapid renal failure"], correctIdx: 1 },
    { stem: "Which bronchodilator carries the narrowest therapeutic index requiring drug-level monitoring?", explanation: "Theophylline causes nausea, arrhythmias, and seizures slightly above therapeutic range (5–15 µg/mL).", options: ["Salbutamol", "Ipratropium", "Theophylline", "Tiotropium"], correctIdx: 2 },
    "Classify bronchodilators and describe the mechanism, role, and key adverse effects of each class.",
    "1. β₂ agonists (SABA rescue vs LABA+ICS maintenance)\n2. Antimuscarinics (ipratropium/tiotropium — COPD choice)\n3. Methylxanthines (theophylline narrow TI, PDE/adenosine).",
    [["Acute asthma rescue", "Inhaled SABA (Salbutamol) ± Ipratropium + systemic steroids."], ["COPD preferred bronchodilator", "LAMA (Tiotropium) or LABA."]]
  ),
  makePharmLesson(
    "classification-of-anti-anginal-drugs",
    "Drug classes balancing myocardial oxygen supply and demand: Nitrates, β-blockers, CCBs, Potassium-channel openers, and metabolic modulators.",
    20,
    [
      { key: "cls", heading: "1. Classification & Primary Action", md: "1. **Nitrates:** Short-acting (**Sublingual GTN** — acute attack); Long-acting (ISMN, ISDN) — venodilation → ↓ preload.\n2. **β-Blockers:** Metoprolol, Atenolol, Bisoprolol — ↓ HR & contractility → ↓ O₂ demand (prophylaxis; avoid in **variant/Prinzmetal** angina).\n3. **CCBs:** Non-DHP (**Verapamil, Diltiazem**) & DHP (**Amlodipine, Nifedipine**) — coronary dilation (choice in **variant angina**).\n4. **K⁺-Channel Opener:** **Nicorandil**.\n5. **Others:** **Ranolazine** (late Na⁺ current blocker), **Ivabradine** (If funny-channel blocker), **Trimetazidine** (fatty acid oxidation inhibitor)." },
    ],
    { stem: "Which anti-anginal drug acts specifically by inhibiting the late inward Na⁺ current without changing heart rate or BP?", explanation: "Ranolazine reduces intracellular Ca²⁺ overload via late Na⁺ current inhibition, sparing HR and blood pressure.", options: ["Propranolol", "Ranolazine", "Isosorbide mononitrate", "Diltiazem"], correctIdx: 1 },
    { stem: "In Prinzmetal (variant/vasospastic) angina, which drug class is best AVOIDED?", explanation: "Non-selective β-blockers leave α₁-mediated coronary vasoconstriction unopposed, worsening spasm.", options: ["Nitrates", "Dihydropyridine CCBs", "β-blockers", "Nicorandil"], correctIdx: 2 },
    "Classify anti-anginal drugs with examples and specify first-line choices for stable vs variant angina.",
    "1. Five classes (nitrates, β-blockers, CCBs, K⁺ openers, newer agents)\n2. Supply vs demand principle\n3. Acute attack (SL GTN) vs chronic stable vs Prinzmetal spasm.",
    [["If funny-channel blocker", "Ivabradine (lowers HR only — sinus rhythm)."], ["Variant angina DOC", "Calcium channel blockers + nitrates (avoid β-blockers)."]]
  ),
  makePharmLesson(
    "classification-of-antihypertensives",
    "Complete mechanism-based classification of antihypertensive drugs with first-line classes (ACEi/ARB, CCB, Thiazide) and special-population choices.",
    20,
    [
      { key: "cls", heading: "1. First-Line vs Second-Line Classes", md: "- **First-Line Pillars:** **A**CEi (*Ramipril*) / **A**RB (*Telmisartan*) · **C**CBs (*Amlodipine*) · **T**hiazide-like diuretics (*Chlorthalidone, Indapamide*).\n- **Sympatholytics:** β-blockers, α₁-blockers (*Prazosin*), central α₂ (*Clonidine, **Methyldopa***).\n- **Direct Vasodilators:** Hydralazine, Minoxidil, **Sodium nitroprusside** (emergencies).\n- **Special Situations:**\n  - **Pregnancy:** Labetalol, Methyldopa, Nifedipine (**NO ACEi/ARB**).\n  - **Diabetic nephropathy:** ACEi or ARB.\n  - **BPH + HTN:** Prazosin / Terazosin." },
    ],
    { stem: "Which antihypertensive is safe and classically used during pregnancy?", explanation: "Labetalol, methyldopa, and nifedipine are safe first-line agents in pregnancy; ACEi/ARBs are teratogenic.", options: ["Enalapril", "Losartan", "Labetalol", "Aliskiren"], correctIdx: 2 },
    { stem: "Which combination of antihypertensive drugs should NOT routinely be used together?", explanation: "Combining ACEi + ARB doubles hyperkalaemia and acute kidney injury risk without extra cardiovascular benefit.", options: ["Amlodipine + Telmisartan", "ACEi + ARB", "Ramipril + Chlorthalidone", "Amlodipine + Indapamide"], correctIdx: 1 },
    "Classify antihypertensive drugs with examples and list preferred agents in pregnancy, diabetes, and BPH.",
    "1. Major classes (diuretics, RAAS, CCBs, sympatholytics, vasodilators)\n2. First-line triad (ACEi/ARB, CCB, thiazide)\n3. Compelling indications & contraindicated combinations.",
    [["Pregnancy HTN triad", "Labetalol · Methyldopa · Nifedipine (never ACEi/ARB)."], ["First-line HTN letters", "A (ACEi/ARB), C (CCB), T (Thiazide-like diuretic)."]]
  ),
  makePharmLesson(
    "definition-factors-affecting-drug-absorption",
    "Movement of drug from administration site into systemic circulation, governed by lipid solubility, ionisation (Henderson-Hasselbalch), and surface area.",
    20,
    [
      { key: "core", heading: "1. Key Factors Affecting Oral Absorption", md: "- **Physicochemical:** Lipid solubility (passive diffusion favours **unionised, lipophilic** drugs), pKa & GI pH (weak acids absorbed better in acid; weak bases in alkaline intestine), particle size & formulation.\n- **Physiological:** **Surface area** (small intestine vastly dominates!), blood flow, gastric emptying/motility, food interactions (e.g. tetracyclines + milk/Ca²⁺).\n- **First-pass metabolism:** Gut-wall/hepatic extraction lowering bioavailability (**F**)." },
    ],
    { stem: "Which form of a drug crosses biological lipid membranes most efficiently by passive diffusion?", explanation: "The unionised, lipid-soluble (non-polar) form dissolves through the phospholipid bilayer.", options: ["Ionised, water-soluble", "Unionised, lipid-soluble", "Protein-bound", "Large macromolecular"], correctIdx: 1 },
    { stem: "Why are most orally administered drugs absorbed primarily in the small intestine rather than the stomach?", explanation: "The enormous microvillous surface area and high blood flow of the small intestine dominate over pH effects.", options: ["Lower enzyme activity", "Massive absorptive surface area and high perfusion", "Zero motility", "Acidic pH"], correctIdx: 1 },
    "Define drug absorption and explain the physicochemical and physiological factors influencing it.",
    "1. Definition & distinction from bioavailability\n2. Physicochemical (lipid solubility, pKa/pH ionisation, disintegration, particle size)\n3. Physiological (surface area, perfusion, emptying, food, first-pass).",
    [["Ion trapping rule", "Weak acids absorb in acid; weak bases absorb in base (and excrete faster in opposite pH)."]]
  ),
  makePharmLesson(
    "dextromethorphan-is-superior-to-codeine",
    "Why non-opioid central antitussive dextromethorphan is preferred over codeine for dry cough across safety, abuse liability, and side-effect profile.",
    15,
    [
      { key: "table", heading: "1. Dextromethorphan vs Codeine", md: "| Feature | Dextromethorphan | Codeine |\n| --- | --- | --- |\n| Opioid analgesia / Euphoria | **None** (d-isomer; NMDA/σ₁) | Yes (μ-opioid prodrug → morphine) |\n| **Addiction / Abuse liability** | Very low (at cough doses) | **High** (controlled) |\n| **Constipation & sedation** | **Minimal / Absent** | Prominent |\n| **Respiratory depression** | Negligible at therapeutic dose | Notable (especially children) |\n| **Mucociliary clearance** | **Preserved** | Depressed |" },
    ],
    { stem: "Why does dextromethorphan lack analgesia and significant constipation compared to codeine?", explanation: "Dextromethorphan is the d-isomer of a morphinan derivative with minimal μ-opioid receptor affinity.", options: ["It is a pure H₁ blocker", "Minimal μ-opioid receptor affinity (d-isomer)", "Rapid renal excretion", "Peripheral β₂ agonism"], correctIdx: 1 },
    { stem: "Codeine's cough-suppressing and analgesic effects vary widely because of genetic polymorphism in:", explanation: "CYP2D6 converts prodrug codeine into active morphine; ultra-rapid metabolisers face toxicity risk.", options: ["CYP3A4", "CYP2D6", "UGT1A1", "TPMT"], correctIdx: 1 },
    "Justify why dextromethorphan is generally preferred over codeine as an antitussive.",
    "1. Definition of central antitussives (dry cough only)\n2. Comparison table (opioid activity, addiction, constipation, respiratory depression, mucociliary clearance)\n3. Note on serotonin syndrome risk with MAOIs/SSRIs.",
    [["Why codeine is risky in kids", "CYP2D6 ultra-rapid metabolisers convert excess codeine → morphine → respiratory arrest."]]
  ),
  makePharmLesson(
    "dmards",
    "Disease-Modifying Antirheumatic Drugs that halt joint erosion in rheumatoid arthritis — Methotrexate anchor, conventional csDMARDs, and TNF/IL-6 biologics.",
    25,
    [
      { key: "cls", heading: "1. Classification & Anchor Drug", md: "- **Conventional Synthetic (csDMARDs):**\n  - **Methotrexate (First-line anchor!):** Dihydrofolate reductase inhibitor + ↑ adenosine (once-weekly dose + **folic acid rescue**; ADR: hepatotoxicity, mucositis, cytopenia, teratogen).\n  - **Hydroxychloroquine:** Safe in pregnancy; **retinal toxicity** (bull's-eye maculopathy).\n  - **Sulfasalazine** & **Leflunomide** (dihydroorotate dehydrogenase inhibitor).\n- **Biologics (bDMARDs):** **TNF-α blockers** (*Infliximab, Adalimumab, Etanercept* — screen for **latent TB** first!), IL-6R (*Tocilizumab*), CD20 (*Rituximab*).\n- **Targeted Synthetic (tsDMARDs):** **JAK inhibitors** (*Tofacitinib*)." },
    ],
    { stem: "Before initiating a TNF-α inhibitor (e.g., infliximab) for rheumatoid arthritis, it is MANDATORY to screen for:", explanation: "TNF-α maintains TB granulomas; blocking it precipitates reactivation of latent tuberculosis.", options: ["Asthma", "Latent tuberculosis", "Peptic ulcer", "Gout"], correctIdx: 1 },
    { stem: "Methotrexate for rheumatoid arthritis is administered _______ alongside folic acid to reduce toxicity.", explanation: "Weekly dosing (never daily!) prevents fatal myelosuppression and mucositis.", options: ["Three times daily", "Once daily", "Once weekly", "Once yearly"], correctIdx: 2 },
    "Classify DMARDs and describe the mechanism, dosing schedule, and adverse effects of methotrexate.",
    "1. Conventional synthetic (MTX, HCQ, SSZ, leflunomide)\n2. Biologics (anti-TNF, anti-IL-6, anti-CD20) + latent TB screen\n3. Targeted JAK inhibitors & MTX once-weekly rule.",
    [["RA first-line anchor", "Methotrexate ONCE WEEKLY + Folic acid supplementation."], ["Anti-TNF mandatory test", "Screen for latent TB (Mantoux / IGRA + CXR)."]]
  ),
  makePharmLesson(
    "drugs-for-prophylaxis-of-migraine",
    "Preventive agents reducing migraine attack frequency and severity — β-blockers, topiramate, valproate, amitriptyline, flunarizine, and CGRP mAbs.",
    15,
    [
      { key: "cls", heading: "1. First-Line Prophylactic Options", md: "- **β-Blockers:** **Propranolol**, Metoprolol (no asthma!).\n- **Anticonvulsants:** **Topiramate** (weight loss, paresthesias, kidney stones), **Valproate** (avoid in pregnancy!).\n- **Tricyclic Antidepressant:** **Amitriptyline** (good if comorbid insomnia/tension headache).\n- **CCB:** **Flunarizine** (weight gain, EPS).\n- **Targeted newer class:** **CGRP antagonists / mAbs** (*Erenumab, Fremanezumab*)." },
    ],
    { stem: "Which migraine prophylactic agent is strongly AVOIDED in women of childbearing potential?", explanation: "Valproate carries high teratogenic risk (neural tube defects & cognitive impairment).", options: ["Propranolol", "Sodium valproate", "Riboflavin", "Magnesium"], correctIdx: 1 },
    { stem: "Which newer class targets the trigeminal vasodilatory neuropeptide directly to prevent migraines?", explanation: "CGRP monoclonal antibodies (e.g., erenumab) selectively block calcitonin gene-related peptide signalling.", options: ["Triptans (5-HT₁B/D)", "CGRP antagonists / mAbs", "Ergotamine", "NSAIDs"], correctIdx: 1 },
    "List drug classes used for migraine prophylaxis with one key adverse effect or caution for each.",
    "1. When to start prophylaxis (≥4 attacks/mo or disabling)\n2. β-blockers, anticonvulsants (topiramate/valproate), TCAs, flunarizine, CGRP mAbs\n3. Contrast with acute abortive triptans/NSAIDs.",
    [["Migraine prophylaxis vs acute", "Acute = Triptans/NSAIDs; Prophylaxis = Propranolol, Topiramate, Amitriptyline, Valproate, CGRP mAbs."]]
  ),
  makePharmLesson(
    "factors-for-selection-of-a-m",
    "Rational antimicrobial prescribing principles balancing patient host factors, organism susceptibility, drug PK/PD, and cost/resistance stewardship.",
    15,
    [
      { key: "core", heading: "1. Three-Pillar Selection Framework", md: "- **Patient Factors:** Age (avoid FQ/tetracycline in kids, chloramphenicol in neonates), **renal/hepatic function** (adjust aminoglycosides/vancomycin), **pregnancy/lactation**, **allergies**, immune status, genetics (**G6PD**).\n- **Organism Factors:** Site culture & AST, empiric local antibiogram, Gram stain, intracellular vs extracellular location.\n- **Drug Factors:** **Site penetration** (e.g., CSF/prostate), **bactericidal** vs bacteriostatic (endocarditis/meningitis need bactericidal!), safety, drug interactions, narrowest effective spectrum, cost." },
    ],
    { stem: "In bacterial meningitis or infective endocarditis, therapy should always favour:", explanation: "Poor host defences at CSF/valve sites require rapidly bactericidal drugs that penetrate the target compartment.", options: ["Bacteriostatic drugs only", "Bactericidal agents with good site penetration", "Broadest oral macrolides", "Topical antiseptics"], correctIdx: 1 },
    { stem: "Which inherited enzyme deficiency makes primaquine and sulphonamides dangerous?", explanation: "G6PD deficiency leaves RBCs vulnerable to oxidative stress causing acute intravascular haemolysis.", options: ["TPMT", "G6PD", "Acetyltransferase", "Pseudocholinesterase"], correctIdx: 1 },
    "Explain the patient, organism, and drug factors guiding rational selection of an antimicrobial agent.",
    "1. Patient factors (age, pregnancy, renal/liver, allergy, G6PD, immunity)\n2. Organism factors (culture/AST, resistance)\n3. Drug factors (penetration, bactericidal, narrow spectrum, cost).",
    [["Site penetration example", "Ceftriaxone penetrates inflamed CSF; Aminoglycosides do not."]]
  ),
  makePharmLesson(
    "heparin-moa-drugs-use-s-e-antidote",
    "Unfractionated heparin (UFH) vs Low-Molecular-Weight Heparin (LMWH): antithrombin III activation, aPTT vs anti-Xa monitoring, HIT, and protamine reversal.",
    25,
    [
      { key: "moa", heading: "1. UFH vs LMWH Comparison", md: "| Feature | UFH | LMWH (Enoxaparin) |\n| --- | --- | --- |\n| Mechanism | Activates **AT-III** → inhibits **IIa & Xa** (1:1) | Activates **AT-III** → mainly **Xa** |\n| Route & half-life | IV/SC; short (1–2 h) | SC; longer & predictable |\n| Monitoring | **aPTT** | Routine **not required** (anti-Xa if renal failure) |\n| **Antidote** | **Protamine sulphate** (full reversal) | Protamine (**partial ~60%** reversal) |\n| **HIT & osteoporosis** | Higher risk | Lower risk |" },
      { key: "adr", heading: "2. Major Adverse Effects & Uses", md: "Bleeding, **Heparin-Induced Thrombocytopenia (HIT — Type II IgG to PF4)**, osteoporosis (chronic), hyperkalaemia. Safe in **pregnancy** (does NOT cross placenta!). Uses: acute DVT/PE, ACS/MI, dialysis, cardiopulmonary bypass." },
    ],
    { stem: "Which laboratory test is used to monitor therapeutic Unfractionated Heparin (UFH) infusion?", explanation: "UFH prolongs the intrinsic/common pathway, monitored via aPTT (target ~1.5–2.5× control).", options: ["PT/INR", "aPTT", "Bleeding time", "D-dimer"], correctIdx: 1 },
    { stem: "The specific antidote used to reverse heparin-associated bleeding is:", explanation: "Positively charged protamine sulphate binds and neutralises negatively charged heparin molecules.", options: ["Vitamin K", "Protamine sulphate", "Tranexamic acid", "Fresh frozen plasma only"], correctIdx: 1 },
    "Compare UFH and LMWH with respect to mechanism, monitoring, adverse effects, and antidote.",
    "1. AT-III activation (IIa+Xa vs Xa)\n2. Route, kinetics, monitoring (aPTT vs none)\n3. Uses (DVT/PE, ACS, pregnancy-safe)\n4. Bleeding, HIT (PF4), osteoporosis, Protamine sulphate.",
    [["Heparin antidote", "Protamine sulphate (full for UFH; ~60% for LMWH)."], ["Pregnancy anticoagulant", "Heparin / LMWH (does NOT cross placenta — unlike warfarin!)."]]
  ),
];
