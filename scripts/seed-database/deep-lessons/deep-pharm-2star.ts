import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_PHARMACOLOGY_2STAR: DeepTopicUpgrade[] = [
  {
    slug: "plasma-protein-binding-clinical-importance",
    estimatedMinutes: 20,
    summary: "2★ General Pharmacology essay on Plasma Protein Binding (Albumin vs α₁-acid glycoprotein) and 5 clinical consequences (Vd, t½, displacement interactions, hypoalbuminaemia).",
    sections: [
      {
        heading: "1. Binding Proteins & Five Clinical Consequences",
        contentMd:
          "**Acidic drugs** (warfarin, phenytoin, NSAIDs, sulfonamides) bind **Albumin**; **basic drugs** (lidocaine, propranolol, TCAs) bind **α₁-acid glycoprotein**! *Only the **FREE (unbound)** fraction is pharmacologically active & filtered!*\n1. **↓ Vd & ↑ t½** (acts as slow-release reservoir — warfarin!).\n2. **Displacement interactions** (NSAIDs/sulfa displace warfarin → transient free surge + bleeding!).\n3. **Hypoalbuminaemia** (CKD/cirrhosis/nephrotic) → ↑ free toxic fraction (phenytoin!).\n4. **Not easily dialysed** in overdose!\n5. **Competitively displaces bilirubin** in neonates (**sulfonamides → kernicterus!**).",
      },
    ],
  },
  {
    slug: "definition-factors-affecting-bioavailability",
    estimatedMinutes: 20,
    summary: "2★ General Pharmacology essay defining Bioavailability (F = AUC_oral / AUC_IV) and listing pharmaceutical, GI, and first-pass metabolism factors.",
    sections: [
      {
        heading: "1. Definition, Formula & Key Factors",
        contentMd:
          "**Bioavailability (`F`)** is the **fraction (%) of an unchanged drug** reaching systemic circulation following non-IV administration: **`F = (AUC_oral / AUC_IV) × 100`** *(IV = **100%!**)*.\n- **Factors Lowering F:** (1) **Extensive hepatic FIRST-PASS metabolism** (**GTN, Propranolol, Lidocaine, Morphine!**), (2) Incomplete gut absorption / food chelation, (3) **Acid degradation** (Penicillin G), (4) **P-gp efflux / intestinal CYP3A4**, (5) Poor tablet disintegration/solubility (**bioequivalence**!).",
      },
    ],
  },
  {
    slug: "physiological-antagonism",
    estimatedMinutes: 15,
    summary: "2★ General Pharmacology short note defining Physiological (Functional) Antagonism — two agonists at opposite receptors — with 4 classic MBBS pairs.",
    sections: [
      {
        heading: "1. Definition & Classic Drug Pairs",
        contentMd:
          "Two drugs act on **DIFFERENT receptors** producing **opposite physiological effects** that cancel each other:\n- **Adrenaline (β₂ bronchodilation) vs Histamine (H₁ bronchospasm)** in anaphylaxis!\n- **Insulin (↓ glucose) vs Glucagon (↑ glucose)**.\n- **Adrenaline (mydriasis) vs Pilocarpine (miosis)**.\n- **Prostacyclin PGI₂ (vasodilator/anti-platelet) vs Thromboxane TXA₂ (vasoconstrictor/pro-platelet)**.",
      },
    ],
  },
  {
    slug: "classification-of-sympathomimetics",
    estimatedMinutes: 20,
    summary: "2★ ANS classification of Sympathomimetics (Direct vs Indirect vs Mixed) and Therapeutic Uses (Pressors, Bronchodilators, Decongestants, Tocolytics, CNS).",
    sections: [
      {
        heading: "1. Complete Classification Table",
        contentMd:
          "- **Direct-Acting:** **Adrenaline, Noradrenaline, Dopamine, Dobutamine** (catecholamines); **Phenylephrine (α₁), Clonidine (α₂), Salbutamol (β₂), Mirabegron (β₃)**.\n- **Indirect-Acting:** **Tyramine** (cheese reaction!), **Amphetamine** (releasing), **Cocaine** (reuptake inhibitor!).\n- **Mixed-Acting:** **Ephedrine, Pseudoephedrine**.",
      },
    ],
  },
  {
    slug: "neostigmine-v-s-physostigmine",
    estimatedMinutes: 20,
    summary: "2★ ANS comparison table: Physostigmine (tertiary amine, crosses BBB — atropine overdose!) vs Neostigmine (quaternary amine, NO BBB — MG & post-op NMJ reversal!).",
    sections: [
      {
        heading: "1. Physostigmine vs Neostigmine Table",
        contentMd:
          "| Feature | Physostigmine | Neostigmine |\n| :--- | :--- | :--- |\n| **Chemistry & BBB** | **Tertiary amine — CROSSES BBB!** | **Quaternary amine — NO BBB!** |\n| **Oral Absorption** | Well absorbed (eye drops!) | Poor (higher oral dose) |\n| **Direct NMJ Nicotinic Action** | Minimal | **YES (direct + AChE block!)** |\n| **Drug of Choice For** | **Atropine / Anticholinergic poisoning (CNS + peripheral!)** & glaucoma | **Myasthenia gravis, post-op curare reversal, paralytic ileus!** |",
      },
    ],
  },
  {
    slug: "sympathomimetics-mucolytics-combination-reason",
    estimatedMinutes: 15,
    summary: "2★ Respiratory short note explaining the rationale for combining β₂-agonists (bronchodilator/mucociliary) with mucolytics (bromhexine/ambroxol) in productive cough.",
    sections: [
      {
        heading: "1. Pharmacological Rationale",
        contentMd:
          "**Mucolytics** (bromhexine, ambroxol, N-acetylcysteine) **thin viscous sputum** by breaking mucopolysaccharide/disulfide bonds, while **sympathomimetics** (**salbutamol / terbutaline**) **dilate narrowed bronchi AND boost mucociliary escalator beating** → together they enable easy expectoration without pooling secretions!",
      },
    ],
  },
  {
    slug: "pharmacotherapy-of-mi",
    estimatedMinutes: 25,
    summary: "2★ CVS emergency essay outlining Acute STEMI/NSTEMI pharmacotherapy ('MONA-BASH' + PCI/Fibrinolysis + long-term secondary prevention).",
    sections: [
      {
        heading: "1. Immediate & Secondary Prevention Regimen",
        contentMd:
          "- **Immediate:** **Dual Antiplatelet (Aspirin 300 mg chewed + Ticagrelor/Clopidogrel!)**, **Anticoagulant (UFH/LMWH)**, **Sublingual/IV GTN** (*avoid RVMI / PDE-5i!*), **O₂** (only if SpO₂ <90%), **IV Morphine** (severe pain/oedema!).\n- **Reperfusion (Time = Muscle!):** **Primary PCI** (<90–120 min) **OR Fibrinolytics** (**Tenecteplase / Alteplase / Streptokinase** within 12 hrs!).\n- **Long-Term Mortality-Reducing Drugs:** **High-intensity Statin (Atorvastatin 80 mg) + β-Blocker + ACEi/ARB + DAPT (12 mo!)**.",
      },
    ],
  },
  {
    slug: "uses-of-benzodiazepines",
    estimatedMinutes: 20,
    summary: "2★ CNS essay listing 8 major clinical uses of Benzodiazepines paired with preferred prototype (Status epilepticus, Alcohol withdrawal, Anxiety, Insomnia, Pre-op).",
    sections: [
      {
        heading: "1. Eight Indications Paired With Preferred BZD",
        contentMd:
          "1. **Status Epilepticus:** **IV Lorazepam** (1st-line!).\n2. **Alcohol Withdrawal / Delirium Tremens:** **Chlordiazepoxide / Diazepam** (*Lorazepam in cirrhosis!*).\n3. **Acute Anxiety / Panic:** **Alprazolam / Lorazepam / Clonazepam**.\n4. **Insomnia (short-term):** **Temazepam / Nitrazepam**.\n5. **Pre-Anaesthetic / Procedural Sedation:** **Midazolam** (anterograde amnesia!).\n6. **Muscle Spasm:** **Diazepam**.\n7. **Acute Mania / Catatonia:** **Lorazepam**.\n8. **Convulsions (Febrile / Tetanus):** **Diazepam**.",
      },
    ],
  },
  {
    slug: "ptu-v-s-carbimazole",
    estimatedMinutes: 20,
    summary: "2★ Endocrine comparison table: Propylthiouracil (1st-trimester pregnancy, thyroid storm, 5'-deiodinase block, hepatotoxicity) vs Carbimazole (OD, 10× potent, 2nd–3rd trimester).",
    sections: [
      {
        heading: "1. PTU vs Carbimazole / Methimazole Table",
        contentMd:
          "| Feature | Carbimazole / Methimazole | Propylthiouracil (PTU) |\n| :--- | :--- | :--- |\n| **Dosing** | **OD (10× potent!)** | TDS (short t½) |\n| **Peripheral T₄ → T₃** | No | **Blocks 5'-deiodinase!** |\n| **Pregnancy** | **2nd & 3rd trimester** *(1st: aplasia cutis!)* | **DOC in 1st trimester!** |\n| **Key Severe ADR** | Agranulocytosis, cholestasis | **Fulminant hepatotoxicity!** |\n| **Thyroid Storm** | 2nd choice | **Preferred thioamide!** |",
      },
    ],
  },
  {
    slug: "clavulanic-acid-suicide-inhibitor",
    estimatedMinutes: 15,
    summary: "2★ Antimicrobial short note explaining why Clavulanic Acid (plus Sulbactam, Tazobactam) is called a 'Suicide Inhibitor' and its potentiation pairing with Amoxicillin.",
    sections: [
      {
        heading: "1. Mechanism & Clinical Pairs",
        contentMd:
          "**Clavulanic acid** has **negligible antibacterial activity alone**, mimics the β-lactam ring, **binds bacterial β-lactamase IRREVERSIBLY (covalently destroys BOTH itself & enzyme = 'suicide inhibitor'!)** → restores **Amoxicillin** potency against *S. aureus*, *H. influenzae*, *M. catarrhalis*, anaerobes!\n- **Key Combos:** **Amox-Clav**, **Ticarcillin-Clav**, **Ampicillin-Sulbactam**, **Pip-Tazo** (*Pseudomonas!*), **Ceftazidime-Avibactam** (KPC/OXA!).",
      },
    ],
  },
  {
    slug: "metronidazole-moa-uses-adr",
    estimatedMinutes: 25,
    summary: "2★ Antimicrobial essay on Metronidazole: anaerobic nitro-reduction DNA-break MOA, protozoa + anaerobic bacteria spectrum, disulfiram reaction & metallic taste.",
    sections: [
      {
        heading: "1. MOA, Spectrum & Signature ADRs",
        contentMd:
          "**MOA (Bactericidal!):** Prodrug activated **only inside anaerobic microbes** (low redox ferredoxin reduces nitro group → cytotoxic free radicals → **cleave microbial DNA!**).\n- **Uses ('GAP + Anaerobic'):** ***Giardia*, *E. histolytica* (amoebic dysentery & ALA!), *Trichomonas*, *Gardnerella* (BV), *H. pylori*, *C. difficile*, *Bacteroides* intra-abdominal/brain abscesses!**\n- **ADRs:** **Metallic taste**, **disulfiram-like reaction with alcohol** (severe flushing/vomiting!), peripheral neuropathy, dark urine, **metallic/GI nausea**.",
      },
    ],
  },
  {
    slug: "regimen-for-acute-cystitis-uti",
    estimatedMinutes: 20,
    summary: "2★ Antimicrobial practical guide for Uncomplicated Acute Cystitis (lower UTI): Nitrofurantoin, Fosfomycin, TMP-SMX, and pregnancy-safe options.",
    sections: [
      {
        heading: "1. First-Line Educational Regimens (Uncomplicated Female Cystitis)",
        contentMd:
          "1. **Nitrofurantoin:** **100 mg PO BD × 5 days** *(ONLY lower UTI — poor kidney tissue level! Avoid eGFR <30 & near-term pregnancy/G6PD!)*.\n2. **Fosfomycin:** **3 g PO single dose** (sachet!).\n3. **Cotrimoxazole (TMP-SMX DS):** BD × 3 days *(only if local resistance <20%)*.\n- **Alternative:** **Cefuroxime / Amox-Clav / Cephalexin** (safe in **pregnancy!**). *Note: Reserve Fluoroquinolones for pyelonephritis/complicated UTI!*",
      },
    ],
  },
  {
    slug: "tetracycline-uses-adr",
    estimatedMinutes: 25,
    summary: "2★ Antimicrobial essay on Tetracyclines (Doxycycline, Minocycline): 30S MOA, atypicals/rickettsia/malaria uses, chelation, teeth/bone deposition, phototoxicity, and Doxycycline advantages.",
    sections: [
      {
        heading: "1. Uses & Classic 'TE-T-R-A' ADRs",
        contentMd:
          "**MOA (Bacteriostatic):** Bind **30S ribosome** → block aminoacyl-tRNA attachment!\n- **Key Uses:** **Rickettsial infections (scrub typhus/RMSF — DOC!)**, ***Chlamydia*, *Mycoplasma*, cholera, brucellosis, acne, malaria prophylaxis, spirochaetes (Lyme/syphilis alt.)!**\n- **Doxycycline Advantages:** **Once/twice daily**, **non-renal biliary excretion (SAFE in CKD!)**, minimal food chelation!\n- **ADRs:** **Brownish teeth staining & bone growth retardation (CI pregnancy & <8 yrs!)**, **phototoxicity**, **pill oesophagitis**, **Fanconi syndrome** (outdated pills!), **pseudotumour cerebri**, **chelated by Ca²⁺/Fe²⁺/Mg²⁺/Al³⁺!**",
      },
    ],
  },
  {
    slug: "examples-of-hit-run-drugs-suicide-inhibitors",
    estimatedMinutes: 15,
    summary: "2★ General Pharmacology list of classic 'Hit-and-Run' drugs (irreversible effect outlasting plasma t½) and 'Suicide Inhibitors'.",
    sections: [
      {
        heading: "1. Classic MBBS Lists",
        contentMd:
          "- **Hit-and-Run Drugs** *(action persists long after drug disappears from plasma!)*: **Aspirin** (platelets 7–10 d), **Omeprazole/PPIs** (24–48 h), **Reserpine**, **Guanethidine**, **Phenoxybenzamine**, **MAO inhibitors (irreversible)**, **OP compounds**!\n- **Suicide Inhibitors** *(mechanism-based irreversible enzyme inactivation!)*: **Clavulanic acid** (β-lactamase), **Allopurinol** (xanthine oxidase), **Selegiline** (MAO-B), **Aspirin** (COX), **Finasteride** (5α-reductase), **Eflornithine** (ornithine decarboxylase!).",
      },
    ],
  },
  {
    slug: "adrenaline-moa-uses",
    estimatedMinutes: 20,
    summary: "2★ ANS essay on Adrenaline (Epinephrine): dose-dependent α₁/α₂/β₁/β₂ actions, anaphylactic shock (IM 1:1000 DOC!), cardiac arrest, and LA/croup uses.",
    sections: [
      {
        heading: "1. Receptor Profile & Emergency Indications",
        contentMd:
          "Acts directly on **α₁, α₂, β₁, β₂** (β₂ dominates low dose → ↑ systolic, ↓ diastolic; α₁ dominates high dose → ↑↑ BP!).\n- **Anaphylactic Shock (LIFE-SAVING DOC!):** **IM 0.5 mg (1:1000) into anterolateral thigh** (reverses bronchospasm, laryngeal oedema, shock!).\n- **Cardiac Arrest:** **IV 1 mg (1:10,000)** q3–5 min.\n- **Adjunct w/ Local Anaesthetics (1:100k–1:200k)**, **severe croup (nebulised)**, **acute haemorrhage control (topical)**.",
      },
    ],
  },
  {
    slug: "drugs-acting-on-uterus-uterotonic-tocolytic",
    estimatedMinutes: 20,
    summary: "2★ Endocrine/OBG table classifying Uterotonics (Oxytocin, Methylergometrine, Misoprostol/PGF₂α) vs Tocolytics (Nifedipine, Atosiban, Terbutaline, MgSO₄).",
    sections: [
      {
        heading: "1. Uterotonics (Contract) vs Tocolytics (Relax)",
        contentMd:
          "- **Uterotonics (PPH / Labour Induction):** **Oxytocin** (**DOC for induction & active management of 3rd stage!**; physiological rhythmic contractions + water intoxication risk!), **Methylergometrine** (**CI in HTN/preeclampsia/heart disease!** — sustained spasm!), **Carboprost (PGF₂α — CI in asthma!)**, **Misoprostol (PGE₁)**.\n- **Tocolytics (Preterm Labour):** **Nifedipine (1st-line CCB!)**, **Atosiban (oxytocin antagonist!)**, **Terbutaline / Ritodrine (β₂)**, **MgSO₄** (fetal neuroprotection!), **Indomethacin (<32 wks)**.",
      },
    ],
  },
  {
    slug: "drugs-for-hypertensive-emergency",
    estimatedMinutes: 20,
    summary: "2★ CVS essay on IV drugs for Hypertensive Emergency (target organ damage): Labetalol, Nicardipine, Sodium Nitroprusside (cyanide toxicity!), Esmolol, Hydralazine, and GTN.",
    sections: [
      {
        heading: "1. Emergency IV Agents & Specific Niches",
        contentMd:
          "Goal: lower **MAP by ≤20–25% in 1st hour** (avoid stroke/MI!).\n- **IV Labetalol (α₁+β):** **DOC in pregnancy/eclampsia, aortic dissection, stroke!**\n- **IV Nicardipine / Clevidipine:** General emergencies, acute stroke.\n- **IV Sodium Nitroprusside (NO donor — venous + arterial):** Ultra-fast titration (*ADR: **thiocyanate/cyanide toxicity** → give hydroxocobalamin / sodium thiosulfate!*).\n- **IV GTN:** Acute pulmonary oedema / ACS! · **IV Esmolol:** Aortic dissection! · **IV Hydralazine:** Preeclampsia alt.",
      },
    ],
  },
  {
    slug: "dopamine-moa-uses",
    estimatedMinutes: 20,
    summary: "2★ ANS essay on IV Dopamine's classic dose-dependent receptor progression: D₁ renal (low) → β₁ cardiac (mid) → α₁ pressor (high) and cardiogenic shock note.",
    sections: [
      {
        heading: "1. Dose-Dependent Receptor Actions",
        contentMd:
          "1. **Low Dose (1–3 µg/kg/min — D₁):** Renal & mesenteric vasodilation (**no proven AKI prevention!**).\n2. **Medium Dose (3–10 µg/kg/min — β₁):** **↑ contractility & cardiac output** (mild tachycardia).\n3. **High Dose (>10 µg/kg/min — α₁):** **Potent vasoconstriction → ↑↑ TPR & BP**.\n- **Uses:** Cardiogenic/septic shock (*Note: **Noradrenaline** is now preferred 1st-line in septic shock — fewer arrhythmias!*).",
      },
    ],
  },
  {
    slug: "efficacy-v-s-potency",
    estimatedMinutes: 15,
    summary: "2★ General Pharmacology comparison of Efficacy (Emax — maximal response, clinically critical!) vs Potency (EC50 — dose needed for 50% max).",
    sections: [
      {
        heading: "1. Efficacy vs Potency Comparison Table",
        contentMd:
          "| Feature | Efficacy (`Emax`) | Potency (`EC₅₀`) |\n| :--- | :--- | :--- |\n| **Definition** | **Maximum biological response** achievable | **Concentration/dose** producing **50% of max response** |\n| **DRC Position** | **HEIGHT** of curve | **LEFT–RIGHT** position (**further left = more potent!**) |\n| **Clinical Importance** | **MUCH MORE important!** | Minor (only affects mg size of tablet!) |\n| **Example** | **Morphine > Codeine; Furosemide > HCTZ** | **Bumetanide (1 mg) > Furosemide (40 mg)** (same Emax!) |",
      },
    ],
  },
  {
    slug: "factors-modifying-drug-action",
    estimatedMinutes: 20,
    summary: "2★ General Pharmacology structured list of Patient & Drug factors modifying response (age, weight, genetics, organ disease, pregnancy, tolerance, interactions).",
    sections: [
      {
        heading: "1. Key Modifiers (Mnemonic: 'BODY-GRIP')",
        contentMd:
          "- **Age:** Neonates (**grey baby syndrome** — chloramphenicol!), elderly (↓ GFR/albumin/CNS sensitivity!).\n- **Body weight/surface area**, **Sex & Pregnancy/Lactation**, **Genetics (Pharmacogenomics):** **G6PD deficiency**, **slow/fast acetylators (INH/hydralazine!)**, **CYP2D6**, **HLA-B*5701 (abacavir!)**.\n- **Pathological States:** **CKD / Liver disease**, CHF, thyroid.\n- **Drug Interactions, Route, Timing (circadian!), Psychological (Placebo!), Tolerance/Tachyphylaxis**!",
      },
    ],
  },
  {
    slug: "sulphonylurea-v-s-biguanides-moa-use-adr-advantages",
    estimatedMinutes: 25,
    summary: "2★ Endocrine comparison table: Sulfonylureas (Glimepiride/Glipizide — K_ATP insulin secretagogue) vs Biguanides (Metformin — AMPK insulin sensitiser, 1st-line T2DM!).",
    sections: [
      {
        heading: "1. Sulfonylurea vs Metformin Table",
        contentMd:
          "| Parameter | Sulfonylureas (Glimepiride) | Biguanides (Metformin — 1st-Line!) |\n| :--- | :--- | :--- |\n| **MOA** | Close **K_ATP** → **↑ insulin secretion** | **AMPK activation** → ↓ hepatic gluconeogenesis! |\n| **Hypoglycaemia Risk** | **HIGH (dangerous!)** | **ZERO (euglycaemic!)** |\n| **Weight Effect** | **Weight GAIN** | **Weight NEUTRAL / slight LOSS!** |\n| **Needs Functional β-Cells?** | YES | No (still needs basal insulin) |\n| **Signature ADRs** | Hypoglycaemia, weight gain | **GI upset, ↓ Vit B₁₂, rare Lactic Acidosis (CI eGFR <30!)** |",
      },
    ],
  },
  {
    slug: "uses-of-clonidine-sudden-withdrawal",
    estimatedMinutes: 15,
    summary: "2★ ANS essay on Clonidine (central presynaptic α₂ agonist): uses (HTN, opioid withdrawal, ADHD, menopausal flushing) and rebound hypertensive crisis on abrupt withdrawal.",
    sections: [
      {
        heading: "1. Uses & Rebound Withdrawal Mechanism",
        contentMd:
          "**MOA:** **Central presynaptic α₂-agonist** in brainstem → ↓ sympathetic outflow → ↓ HR & BP.\n- **Uses:** Resistant **hypertension**, **opioid/alcohol withdrawal**, **ADHD/Tourette's**, **diabetic diarrhoea**, **menopausal hot flushes**, anaesthetic adjunct!\n- **Sudden Withdrawal Crisis:** Rapid **rebound severe hypertension + tachycardia + anxiety** (excess noradrenaline surge!) → **taper over 2–4 days!** (Treat crisis w/ **Labetalol / Phentolamine** — NOT pure β-blocker alone!).",
      },
    ],
  },
  {
    slug: "antitussives",
    estimatedMinutes: 15,
    summary: "2★ Respiratory Pharmacology short essay classifying Antitussives (Codeine, Pholcodine, Dextromethorphan, Noscapine, Benzonatate) and when NOT to suppress cough.",
    sections: [
      {
        heading: "1. Classes & Clinical Rule",
        contentMd:
          "**Central:** **Opioids** (**Codeine, Pholcodine**), **Non-opioids** (**Dextromethorphan** [preferred!], **Noscapine**), **H₁ blockers** (**Chlorpheniramine**). **Peripheral:** **Benzonatate** (numbs stretch receptors!), steam/lozenges.\n- **Golden Rule:** **Use antitussives ONLY for DRY, hacking, non-productive cough!** *NEVER suppress **productive** cough (bronchiectasis/pneumonia/TB — traps infected sputum!)*.",
      },
    ],
  },
  {
    slug: "teratogenicity",
    estimatedMinutes: 20,
    summary: "2★ General Pharmacology essay defining Teratogenicity, critical period (Weeks 3–8 organogenesis!), and high-yield teratogen-to-defect table.",
    sections: [
      {
        heading: "1. Classic Teratogens & Birth Defects Table",
        contentMd:
          "Greatest vulnerability during **organogenesis (Weeks 3–8 post-conception!)**.\n| Drug | Classic Congenital Defect |\n| :--- | :--- |\n| **Thalidomide** | **Phocomelia** (seal limbs!) |\n| **Sodium Valproate / Carbamazepine** | **Neural tube defects (spina bifida!)** |\n| **ACEi / ARBs** | **Renal dysplasia / oligohydramnios (Potter!)** |\n| **Warfarin** | **Nasal hypoplasia / stippled epiphyses** |\n| **Isotretinoin (Vit A)** | Craniofacial / cardiac / CNS defects |\n| **Lithium** | **Ebstein anomaly** (tricuspid valve!) |\n| **Tetracyclines** | Brown teeth staining / bone defects |",
      },
    ],
  },
  {
    slug: "resistance-to-antimicrobials-amr",
    estimatedMinutes: 25,
    summary: "2★ Antimicrobial essay detailing the 5 major biochemical mechanisms of AMR (enzymes, altered target, efflux, ↓ porins, bypass) and genetic spread + stewardship.",
    sections: [
      {
        heading: "1. Five Biochemical Mechanisms of Resistance",
        contentMd:
          "1. **Enzymatic Inactivation:** **β-lactamases (ESBL, AmpC, Carbapenemases)**, aminoglycoside-modifying enzymes!\n2. **Altered Drug Target:** **PBP2a (`mecA` → MRSA!)**, **D-Ala-D-Lac (`vanA` → VRE!)**, mutated **DNA gyrase / `rpoB` (Rifampicin!)**.\n3. **Active Efflux Pumps:** Tetracyclines, FQs, macrolides (*Pseudomonas*!).\n4. **Decreased Permeability (Porin Loss):** Carbapenems in *Pseudomonas*!\n5. **Metabolic Bypass Pathway:** Sulfonamide/trimethoprim alternative folate paths!\n- **Genetic Spread:** Spontaneous mutation + **horizontal transfer (R-plasmid conjugation!)**.",
      },
    ],
  },
  {
    slug: "lmwh-v-s-fondaparinux",
    estimatedMinutes: 20,
    summary: "2★ Blood comparison table contrasting LMWH (Enoxaparin) vs Fondaparinux (synthetic pentasaccharide) — Xa specificity, t½, HIT risk, and reversal.",
    sections: [
      {
        heading: "1. LMWH vs Fondaparinux Table",
        contentMd:
          "| Feature | LMWH (Enoxaparin) | Fondaparinux |\n| :--- | :--- | :--- |\n| **Target (via AT-III)** | **Factor Xa >> IIa** (~3:1) | **100% Pure Factor Xa** |\n| **Half-Life / Route** | SC BD (or OD), shorter | **SC OD (t½ ~17–21 hr!)** |\n| **HIT Risk** | Low (~0.1–1%) | **Virtually ZERO (used to treat HIT!)** |\n| **Protamine Reversal** | **Partial (~60%)** | **NONE!** |\n| **Renal Failure** | Caution | **CI if CrCl <30 mL/min!** |",
      },
    ],
  },
  {
    slug: "amphotericin-b-uses-moa-adr-preparations",
    estimatedMinutes: 25,
    summary: "2★ Antifungal essay on Amphotericin B ('Ampho-terrible'): ergosterol pore MOA, invasive fungal spectrum, liposomal advantage, and nephrotoxicity/K+/Mg2+/shake-bake ADRs.",
    sections: [
      {
        heading: "1. MOA, Formulations & 'Ampho-terrible' ADRs",
        contentMd:
          "**MOA (Fungicidal!):** Binds **ergosterol** in fungal membrane → forms **transmembrane pores** → leaks K⁺/ions → cell death!\n- **Uses:** **Mucormycosis, Cryptococcal meningitis (induction!), invasive candidiasis/aspergillosis, visceral Leishmaniasis (Kala-azar — single-dose Liposomal!)**.\n- **Formulations:** Conventional **Deoxycholate** (toxic!) vs **Liposomal AmB (L-AmB — far LESS nephrotoxic, #1 preferred!)**.\n- **Signature ADRs:** **Infusion 'shake & bake'** (fever/rigors — premedicate!), **nephrotoxicity (RTA!)**, **severe hypokalaemia & hypomagnesaemia**, **anaemia** (↓ EPO!).",
      },
    ],
  },
  {
    slug: "streptokinase-v-s-alteplase",
    estimatedMinutes: 20,
    summary: "2★ Blood comparison table: Streptokinase (non-fibrin-selective, antigenic/allergy!) vs Alteplase / Tenecteplase (fibrin-selective recombinant tPA, lower systemic bleed!).",
    sections: [
      {
        heading: "1. Streptokinase vs Alteplase (rt-PA) Table",
        contentMd:
          "| Feature | Streptokinase | Alteplase / Tenecteplase (rt-PA) |\n| :--- | :--- | :--- |\n| **Source** | Bacterial (*β-haemolytic Strep*) | **Recombinant human tPA** |\n| **Fibrin Selectivity** | **NO (activates circulating plasminogen!)** | **YES (binds clot-bound plasminogen!)** |\n| **Antigenicity / Allergy** | **HIGH (antibodies last 1–2 yrs — avoid reuse!)** | **NONE!** |\n| **Clinical Bleeding & Cost** | Higher systemic bleed; cheap | Safer; **Tenecteplase = single IV bolus!** |",
      },
    ],
  },
  {
    slug: "classification-of-oral-anticoagulants",
    estimatedMinutes: 20,
    summary: "2★ Blood essay classifying Oral Anticoagulants: Vitamin K Antagonist (Warfarin) vs DOACs (Direct Thrombin Dabigatran & Direct Xa Apixaban/Rivaroxaban/Edoxaban) + antidotes.",
    sections: [
      {
        heading: "1. Oral Anticoagulants & Specific Antidotes",
        contentMd:
          "- **Vitamin K Antagonist:** **Warfarin** *(INR monitoring; antidote: **Vit K₁ + 4F-PCC**!)*.\n- **Direct Thrombin (IIa) Inhibitor:** **Dabigatran** *(no routine INR; antidote: **Idarucizumab**!)*.\n- **Direct Factor Xa Inhibitors ('-xabans'):** **Apixaban, Rivaroxaban, Edoxaban** *(no routine INR; antidote: **Andexanet alfa**!)*.\n- *(Note: DOACs are **NOT for mechanical heart valves or pregnancy!**)*",
      },
    ],
  },
  {
    slug: "pharmacotherapy-of-h-pylori-infection",
    estimatedMinutes: 20,
    summary: "2★ GIT essay on H. pylori eradication regimens: Classic Triple Therapy (PPI + Clarithromycin + Amoxicillin/Metronidazole) vs Bismuth Quadruple Therapy (14 days).",
    sections: [
      {
        heading: "1. Standard 14-Day Eradication Regimens",
        contentMd:
          "- **Standard Triple Therapy** *(where clarithromycin resistance <15%)*: **PPI (BD) + Clarithromycin + Amoxicillin** *(swap Amox → Metronidazole if penicillin-allergic!)* × **14 days**.\n- **Bismuth Quadruple Therapy** *(1st-line where high resistance!)*: **PPI + Bismuth subsalicylate + Metronidazole + Tetracycline** × **14 days**!\n- **Confirm Eradication:** **Urea Breath Test (UBT)** or **stool antigen** (**≥4 wks post-therapy**, off PPI × 2 wks!).",
      },
    ],
  },
  {
    slug: "aspirin-clopidogrel-in-acute-mi",
    estimatedMinutes: 15,
    summary: "2★ Blood/CVS short note explaining Dual Antiplatelet Therapy (DAPT) synergy in Acute MI: Aspirin (COX-1/TXA₂) + Clopidogrel (P2Y₁₂/ADP) + Omeprazole interaction trap!",
    sections: [
      {
        heading: "1. Complementary Dual Blockade & CYP2C19 Trap",
        contentMd:
          "**Aspirin** irreversibly blocks **COX-1 → ↓ TXA₂**, while **Clopidogrel** (prodrug activated by **CYP2C19!**) irreversibly blocks **ADP P2Y₁₂ receptors** → **synergistic platelet inhibition**, cutting recurrent MI, stent thrombosis, and cardiovascular death!\n- **Exam Trap:** **AVOID Omeprazole with Clopidogrel** (inhibits **CYP2C19** → blocks activation!) — **use Pantoprazole** for GI protection!",
      },
    ],
  },
];
