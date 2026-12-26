import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_PHARMACOLOGY_BATCH2: DeepTopicUpgrade[] = [
  {
    slug: "h2-blockers-v-s-ppi",
    estimatedMinutes: 30,
    summary:
      "7★ Pharmacology essay comparing H2 Receptor Blockers (Famotidine, Ranitidine) vs Proton Pump Inhibitors (Omeprazole, Pantoprazole, Esomeprazole): MOA, acid suppression kinetics, clinical uses, ADRs, and drug interactions.",
    sections: [
      {
        heading: "1. Classification & Mechanism of Action",
        contentMd:
          "- **H₂ Receptor Blockers (Competitive Antagonists):** **Famotidine** (most potent, minimal CYP inhibition), Cimetidine (prototype — potent CYP inhibitor + anti-androgenic!), Nizatidine, Ranitidine *(withdrawn in many markets due to NDMA impurities)*. They competitively block **histamine H₂ receptors** on parietal cells → ↓ cAMP → reduce **nocturnal/basal acid secretion** by ~60–70% (less effective against meal-stimulated gastrin/ACh acid!).\n- **Proton Pump Inhibitors (PPIs — Irreversible Inhibitors):** **Omeprazole, Pantoprazole, Rabeprazole, Esomeprazole, Lansoprazole**. Administered as **enteric-coated prodrugs** → absorbed in duodenum → travel via blood into the **acidic parietal cell canaliculus (pH <2)** → trapped & protonated into active **sulfenamide** → forms a **covalent disulfide bond** with cysteine on **H⁺/K⁺-ATPase** (final common pathway!) → blocks **90–98% of basal AND meal-stimulated acid** for **24–48 hrs** until new pump protein is synthesised!",
      },
      {
        heading: "2. H₂ Blockers vs PPIs — Complete 7★ Comparison Table",
        contentMd:
          "| Parameter | H₂ Receptor Blockers (Famotidine) | Proton Pump Inhibitors (Omeprazole / Pantoprazole) |\n| :--- | :--- | :--- |\n| **Site & Mechanism** | Reversible competitive block of **H₂ receptor** | **Irreversible covalent block of H⁺/K⁺-ATPase** |\n| **Acid Suppression** | **~60–70%** (mainly nocturnal/basal) | **~90–98%** (basal + meal-stimulated!) |\n| **Timing of Dose** | Flexible / bedtime for nocturnal acid | **30–60 min BEFORE breakfast** (needs active pumps!) |\n| **Duration of Action** | 6–12 hrs (twice daily often) | **24–48 hrs** (once daily; enzyme turnover!) |\n| **Tolerance / Tachyphylaxis** | **Develops within days–weeks** | **NO tolerance!** |\n| **Healing Rate (PUD / GERD)** | Slower; poorer for severe erosive GERD | **Superior & Drug of Choice** |\n| **CYP450 Interactions** | **Cimetidine: strong inhibitor**; Famotidine: minimal | **Omeprazole inhibits CYP2C19** (blocks **Clopidogrel** activation!); **Pantoprazole/Rabeprazole safest!** |",
      },
      {
        heading: "3. Therapeutic Uses & Long-Term Adverse Effects",
        contentMd:
          "- **Major Indications for PPIs:** Peptic ulcer disease (DU/GU), **GERD / erosive oesophagitis**, ***H. pylori* eradication triple/quadruple therapy**, **Zollinger-Ellison syndrome** (high-dose!), NSAID-ulcer prophylaxis, acute upper GI bleed (IV).\n- **Major Indications for H₂ Blockers:** Mild/intermittent heartburn, nocturnal acid breakthrough adjunct, stress-ulcer prophylaxis (ICU), mild allergic reactions (combined with H₁ blocker).\n- **Key Long-Term PPI ADRs:** Impaired absorption of **Vitamin B₁₂, Iron, Calcium, Magnesium** (**hypomagnesaemia** & **osteoporosis/fracture risk**!), **↑ *Clostridioides difficile* & enteric infections**, community-acquired pneumonia, acute interstitial nephritis, fundic gland polyps, **rebound acid hypersecretion** on abrupt withdrawal.\n- **Classic Cimetidine ADRs:** **Gynaecomastia, impotence, galactorrhoea** (anti-androgen + ↑ prolactin!), confusion in elderly, warfarin/theophylline/phenytoin toxicity (CYP inhibition).",
      },
      {
        heading: "4. 7-Mark University Exam Blueprint",
        contentMd:
          "- Final common pathway rationale (**H⁺/K⁺-ATPase vs H₂ receptor**) (1.5 marks)\n- **7-point Comparison Table** (PPIs vs H₂ Blockers) (2.5 marks)\n- Why PPI is given **30–60 min pre-meal** + enteric coating (1 mark)\n- **Omeprazole + Clopidogrel (CYP2C19)** → switch to **Pantoprazole** (1 mark)\n- Long-term PPI ADRs + Cimetidine anti-androgen/CYP ADRs (1 mark)",
      },
    ],
  },
  {
    slug: "artemisinin-combination-therapy-act-advantages-regimens-moa",
    estimatedMinutes: 30,
    summary:
      "7★ Pharmacology essay on Artemisinin Combination Therapy (ACT): endoperoxide free-radical MOA, rationale/advantages over monotherapy, major NVBDCP/WHO regimens, adverse effects, and severe malaria artesunate dosing.",
    sections: [
      {
        heading: "1. Definition & Components of ACT",
        contentMd:
          "**Artemisinin Combination Therapy (ACT)** is the **first-line global and Indian (NVBDCP) treatment** for uncomplicated ***Plasmodium falciparum*** malaria (and chloroquine-resistant *P. vivax*). It pairs:\n1. A **fast-acting, short half-life artemisinin derivative** (**Artesunate, Artemether, Dihydroartemisinin**) — rapidly reduces parasite biomass by ~10⁴-fold per 48-hr cycle.\n2. A **longer-acting, structurally unrelated partner drug** (**Sulfadoxine-Pyrimethamine [SP], Lumefantrine, Mefloquine, Piperaquine, Amodiaquine**) — eliminates the remaining residual parasites and protects artemisinin from resistance!",
      },
      {
        heading: "2. Mechanism of Action (Endoperoxide Bridge → Free Radicals)",
        contentMd:
          "Artemisinins are sesquiterpene lactones containing a unique **endoperoxide bridge (–O–O–)**:\n1. Inside infected RBCs, parasite haemoglobin digestion releases **free haem iron (Fe²⁺)**.\n2. **Haem Fe²⁺ cleaves the endoperoxide bridge** → generates toxic **carbon-centred free radicals / reactive oxygen species (ROS)**.\n3. Free radicals **alkylate and destroy essential parasite proteins/membranes** (including PfATP6 calcium pump) → **rapid death across ALL erythrocytic stages** (rings, trophozoites, schizonts + young gametocytes!).\n\n*Key Advantage:* Acts **earlier** on young ring forms than quinine/chloroquine, clearing parasitaemia faster and reducing *P. falciparum* cytoadherence/sequestration!",
      },
      {
        heading: "3. Major ACT Regimens (3-Day Standard Courses)",
        contentMd:
          "| Regimen | Schedule | Key Clinical / Regional Note |\n| :--- | :--- | :--- |\n| **Artesunate + Sulfadoxine-Pyrimethamine (AS+SP)** | AS 4 mg/kg OD × 3 d + SP single dose Day 1 | **NVBDCP India 1st-line** (except North-Eastern states due to SP resistance!) |\n| **Artemether + Lumefantrine (AL)** | Twice daily × 3 days (6 doses) | **NE states India & global**; take with **fatty meal/milk** (boosts lumefantrine absorption!) |\n| **Artesunate + Mefloquine (AS+MQ)** | OD × 3 days | Avoid mefloquine in epilepsy/psychiatric illness |\n| **Artesunate + Amodiaquine (AS+AQ)** | OD × 3 days | Used in Africa; watch neutropenia/hepatotoxicity |\n| **DHA + Piperaquine (DHA-PPQ)** | OD × 3 days | Long post-treatment prophylaxis; QT prolongation |\n\n*Plus:* Add **single-dose Primaquine (0.75 mg/kg on Day 2)** in *P. falciparum* for **gametocidal transmission blocking** (check G6PD/pregnancy!). **Severe Malaria:** **IV Artesunate** (2.4 mg/kg at 0, 12, 24 hr, then OD) is superior to IV Quinine (cuts mortality, no hypoglycaemia!).",
      },
      {
        heading: "4. Advantages of ACT Over Monotherapy & ADRs",
        contentMd:
          "- **6 Key Advantages:** (1) Fastest parasite clearance & symptom relief; (2) **Prevents drug resistance** (mutual protection — probability of dual mutation is negligible!); (3) High cure rate (>95%) with **short 3-day regimen** (great adherence); (4) **Kills young gametocytes** → reduces community transmission; (5) Effective against **MDR/chloroquine-resistant** strains; (6) Excellent tolerability.\n- **Adverse Effects:** Generally very well tolerated — mild nausea, dizziness, headache; rare **post-artesunate delayed haemolysis (PADH)** (days 7–30 post-IV artesunate!), transient neutropenia/QT prolongation (partner drug).",
      },
      {
        heading: "5. 7-Mark University Exam Blueprint",
        contentMd:
          "- Rationale: Fast artemisinin + long partner (1 mark)\n- **Haem Fe²⁺ → endoperoxide bridge cleavage → free radicals** MOA (1.5 marks)\n- **Major 3-day ACT regimens table** (AS+SP vs AL fatty meal — India NE states!) + **IV Artesunate for severe malaria** (2 marks)\n- **6 advantages over monotherapy** + gametocidal Primaquine (1.5 marks)\n- ADRs (delayed haemolysis, partner QT/neuropsych) + *why artemisinin monotherapy is banned!* (1 mark)",
      },
    ],
  },
  {
    slug: "uses-of-beta-blockers",
    estimatedMinutes: 25,
    summary:
      "5★ Pharmacology essay on Therapeutic Uses of β-Blockers across Cardiovascular, Endocrine, Neurological, Ocular, and Psychiatric indications — highlighting preferred drug per indication and asthma/diabetes traps.",
    sections: [
      {
        heading: "1. Cardiovascular Indications (Cornerstone Uses)",
        contentMd:
          "1. **Hypertension:** Especially preferred when comorbid with **angina, post-MI, HFrEF, migraine, or hyperthyroidism** (NOT first-line in isolated uncomplicated elderly HTN without compelling indication!).\n2. **Classical Exertional Angina:** Reduce HR, contractility, & systolic BP → cut **myocardial O₂ demand** and prolong diastole (↑ coronary filling!). *(Avoid in **Prinzmetal vasospastic angina** — unopposed α₁ spasm!)*\n3. **Acute MI & Secondary Prevention:** Metoprolol/Carvedilol/Bisoprolol cut post-MI mortality, arrhythmias, and re-infarction.\n4. **Heart Failure with Reduced EF (HFrEF):** **ONLY 3 proven mortality-reducing β-blockers:** **Bisoprolol, Carvedilol, Metoprolol succinate** (*'start low, go slow'* — NEVER start during acute decompensated pulmonary oedema!).\n5. **Arrhythmias:** Ventricular rate control in **AF / atrial flutter / SVT**, catecholamine-driven arrhythmias (Class II antiarrhythmics; **Esmolol** IV ultra-short t½!).\n6. **Hypertrophic Obstructive Cardiomyopathy (HCM) & Dissecting Aortic Aneurysm:** Reduce LVOT gradient and aortic shear stress (dP/dt).",
      },
      {
        heading: "2. Non-Cardiovascular Indications (Exam-Scoring List!)",
        contentMd:
          "7. **Glaucoma (Open-Angle):** Topical **Timolol / Betaxolol** — ↓ aqueous humour production by ciliary body (zero miosis!).\n8. **Thyrotoxicosis / Thyroid Storm:** **Propranolol** — controls tachycardia/tremor AND blocks peripheral **T₄ → T₃**!\n9. **Migraine Prophylaxis:** **Propranolol / Metoprolol** (never for acute attack!).\n10. **Essential Tremor & Stage Fright / Performance Anxiety:** **Propranolol** (lipophilic CNS + β₂ tremor block!).\n11. **Portal Hypertension / Variceal Bleed Prophylaxis:** **Propranolol / Nadolol / Carvedilol** (non-selective β₂ block causes splanchnic vasoconstriction → ↓ portal venous pressure!).\n12. **Phaeochromocytoma:** Pre-operatively **ALWAYS give α-blocker (phenoxybenzamine) FIRST** before β-blocker — otherwise unopposed α₁ causes fatal hypertensive crisis!",
      },
      {
        heading: "3. Key Contraindications & Exam Traps",
        contentMd:
          "- **Bronchial Asthma / Severe COPD:** Non-selective blockers precipitate **fatal bronchospasm** (β₂ blockade!).\n- **Diabetes Mellitus (Insulin-treated):** Masks **tachycardia/tremor warning signs of hypoglycaemia** (*sweating persists* — cholinergic!) and delays glycogenolysis recovery (if needed, prefer cardioselective **Metoprolol/Bisoprolol**).\n- **2nd/3rd-Degree AV Block, Severe Bradycardia, Acute Decompensated HF, Raynaud's/PVD, Prinzmetal Angina.**\n- **Abrupt Withdrawal:** Rebound hypertension/angina/MI (upregulated β-receptors!) → always taper.",
      },
    ],
  },
  {
    slug: "classification-of-beta-blockers",
    estimatedMinutes: 25,
    summary:
      "5★ Pharmacology essay detailing the 3-generation classification of β-Blockers (Non-selective, Cardioselective β₁, α₁-blocking 3rd gen, ISA, membrane-stabilising, ultra-short Esmolol) with clinical relevance.",
    sections: [
      {
        heading: "1. Master Classification Table (KDT Standard)",
        contentMd:
          "| Generation / Class | Prototype Drugs | Key Distinguishing Feature |\n| :--- | :--- | :--- |\n| **1st Gen — Non-Selective (β₁ + β₂), No ISA** | **Propranolol**, Timolol, Nadolol, Sotalol | Propranolol: lipophilic, high first-pass, CNS effects, blocks T₄→T₃; Sotalol: adds Class III K⁺ block! |\n| **1st Gen — Non-Selective with ISA** | **Pindolol**, Oxprenolol, Alprenolol | Partial agonist (Intrinsic Sympathomimetic Activity) → less resting bradycardia/dyslipidaemia |\n| **2nd Gen — Cardioselective (β₁ > β₂)** | **Metoprolol, Atenolol, Bisoprolol, Nebivolol, Esmolol** (*A-BEAM*) | Safer (relative!) in asthma/COPD, diabetes, & PVD at low doses; selectivity lost at high doses! |\n| **3rd Gen — α₁ + β Blockade (Vasodilators)** | **Carvedilol, Labetalol** | **Labetalol: DOC in pregnancy HTN / eclampsia / emergency**; **Carvedilol: HFrEF** + antioxidant! |\n| **3rd Gen — NO-releasing β₁-selective** | **Nebivolol** | Endothelial NO release → vasodilation + highest β₁ selectivity! |",
      },
      {
        heading: "2. Special Pharmacokinetic & Pharmacodynamic Properties",
        contentMd:
          "- **Ultra-Short Acting:** **Esmolol** (IV; t½ ~9 min, hydrolysed by **RBC esterases** — ideal for intra-op SVT / aortic dissection!).\n- **Longest Acting:** **Nadolol** (renally excreted) & **Atenolol** (hydrophilic — less CNS nightmares/fatigue!).\n- **Membrane-Stabilising (Local Anaesthetic) Effect:** Propranolol, Acebutolol — contributes to overdose arrhythmia toxicity (avoid topical corneal anaesthesia!).\n- **Lipophilic (Propranolol, Metoprolol)** vs **Hydrophilic (Atenolol, Nadolol):** Lipophilic = high first-pass metabolism, hepatic clearance, crosses BBB (nightmares, migraine!). Hydrophilic = renal clearance (adjust in CKD!), minimal CNS penetration.",
      },
    ],
  },
  {
    slug: "ccb-classification-drugs-uses-moa-adr",
    estimatedMinutes: 30,
    summary:
      "5★ Pharmacology essay on Calcium Channel Blockers (DHP vs Non-DHP): L-type channel MOA, vascular vs cardiac selectivity, indications, ADRs (ankle oedema, gingival hyperplasia, constipation), and beta-blocker interaction trap.",
    sections: [
      {
        heading: "1. Classification & Selectivity Comparison",
        contentMd:
          "| Class | Prototype Drugs | Primary Site | Key Effect |\n| :--- | :--- | :--- | :--- |\n| **Dihydropyridines (DHPs)** | **Amlodipine**, Nifedipine, Cilnidipine, Nimodipine, Nicardipine | **Vascular smooth muscle >> Heart** | Potent **arteriolar vasodilation** → ↓ TPR (BP ↓↓); mild reflex tachycardia (less w/ Amlodipine!) |\n| **Phenylalkylamine (Non-DHP)** | **Verapamil** | **SA/AV Node & Myocardium > Vessels** | Marked ↓ HR, ↓ AV conduction, ↓ contractility (**cardio-depressant!**) |\n| **Benzothiazepine (Non-DHP)** | **Diltiazem** | **Intermediate** (Heart ≈ Vessels) | Balanced ↓ HR/AV conduction + vasodilation |",
      },
      {
        heading: "2. Mechanism of Action & Major Indications",
        contentMd:
          "**MOA:** Block voltage-gated **L-type Ca²⁺ channels** (α₁ subunit) → ↓ Ca²⁺ influx → vascular smooth muscle relaxation (↓ afterload, ↑ coronary flow) and in Non-DHPs ↓ phase 0/4 depolarisation of SA/AV nodes.\n- **Hypertension (1st-line!):** **Amlodipine** (preferred in elderly, asthma, DM, PVD, low-renin!).\n- **Classical & Prinzmetal Vasospastic Angina:** DHP/Diltiazem/Verapamil prevent coronary spasm & ↓ afterload.\n- **SVT / AF Rate Control:** **Verapamil / Diltiazem** (Class IV antiarrhythmics!).\n- **Subarachnoid Haemorrhage (SAH):** **Nimodipine** (crosses BBB → prevents cerebral vasospasm!).\n- **Raynaud's Phenomenon / Migraine / Tocolysis:** Nifedipine.",
      },
      {
        heading: "3. Adverse Effects & Critical Interactions",
        contentMd:
          "- **DHPs (Vasodilatory):** **Bilateral ankle/pedal oedema** (pre-capillary arteriolar dilation — **NOT fluid overload**; does NOT respond to diuretics → add ACEi/ARB or switch to Cilnidipine!), flushing, headache, dizziness, **gingival hyperplasia** (also phenytoin & cyclosporine!).\n- **Verapamil:** **Constipation (most common!)**, bradycardia, **AV block**, worsening HFrEF.\n- **FATAL TRAP:** **Avoid IV Verapamil + β-blocker** → additive AV block / severe bradycardia / asystole! *(Also avoid short-acting sublingual nifedipine in HTN urgency — precipitous MI/stroke risk!)*",
      },
    ],
  },
  {
    slug: "classification-of-oral-hypoglycaemic-agents",
    estimatedMinutes: 30,
    summary:
      "5★ Pharmacology essay on Oral Antidiabetic Agents (Biguanides, Sulfonylureas, SGLT2i, DPP-4i, TZDs, Meglitinides, α-Glucosidase inhibitors): complete classification, MOA, weight/hypoglycaemia profile, and key ADRs.",
    sections: [
      {
        heading: "1. Complete Classification of Oral Hypoglycaemic Agents (KDT Standard)",
        contentMd:
          "| Class | Prototype Drugs | Primary MOA | Weight | Hypoglycaemia |\n| :--- | :--- | :--- | :--- | :--- |\n| **Biguanides (1st-Line!)** | **Metformin** | **Activates AMPK** → ↓ hepatic gluconeogenesis + ↑ peripheral insulin sensitivity | ↓ / Neutral | **NO** |\n| **Sulfonylureas (2nd Gen)** | **Glimepiride, Glipizide, Gliclazide** (1st: Tolbutamide) | Close **K_ATP channels** on β-cells → Ca²⁺ influx → ↑ insulin release | **↑ Gain** | **YES (high!)** |\n| **Meglitinides / Glinides** | Repaglinide, Nateglinide | Fast/short K_ATP closure (post-prandial!) | ↑ Mild | Yes (lower) |\n| **Thiazolidinediones (TZDs)** | **Pioglitazone** | **PPAR-γ nuclear agonist** → insulin sensitisation (adipose/muscle) | **↑ Gain** | **NO** |\n| **DPP-4 Inhibitors ('Gliptins')** | **Sitagliptin, Vildagliptin, Linagliptin** | Block DPP-4 → prolong endogenous **GLP-1 / GIP** | Neutral | **NO** |\n| **SGLT2 Inhibitors ('Gliflozins')** | **Empagliflozin, Dapagliflozin, Canagliflozin** | Block renal PCT **SGLT2** → glucosuria + natriuresis (**cardiorenal protection!**) | **↓ Loss** | **NO** |\n| **α-Glucosidase Inhibitors** | **Acarbose, Voglibose, Miglitol** | Block intestinal brush-border α-glucosidase → ↓ post-prandial glucose | Neutral | NO *(use **glucose**, not sucrose!)* |",
      },
      {
        heading: "2. Signature High-Yield ADRs & Contraindications",
        contentMd:
          "- **Metformin:** GI upset/metallic taste, **Vitamin B₁₂ deficiency** (long-term), **Lactic acidosis** (rare! CI in **eGFR <30**, severe shock/hypoxia/contrast AKI!).\n- **Sulfonylureas:** Severe prolonged hypoglycaemia (especially renally cleared/elderly!), weight gain, SIADH (chlorpropamide).\n- **Pioglitazone (TZD):** **Fluid retention/oedema → CI in Heart Failure!**, bone fractures (women), bladder cancer concern.\n- **SGLT2 Inhibitors:** **Genital mycotic infections / UTIs**, volume depletion, **euglycaemic diabetic ketoacidosis (euDKA)**!\n- **Acarbose:** Flatulence, bloating, abdominal cramps (undigested carbs fermented in colon!).\n- **Linagliptin:** Uniquely **biliary/non-renal excretion** → safe in severe CKD without dose adjustment!",
      },
    ],
  },
  {
    slug: "tca-v-s-ssri",
    estimatedMinutes: 25,
    summary:
      "5★ Pharmacology comparison of Tricyclic Antidepressants (Amitriptyline, Imipramine) vs SSRIs (Fluoxetine, Sertraline, Escitalopram): receptor blockade, clinical advantages, overdose cardiotoxicity, and Serotonin Syndrome.",
    sections: [
      {
        heading: "1. Side-by-Side Comparison (TCA vs SSRI — Guaranteed 5★ Table!)",
        contentMd:
          "| Parameter | TCAs (Amitriptyline, Imipramine, Nortriptyline) | SSRIs (Fluoxetine, Sertraline, Escitalopram) |\n| :--- | :--- | :--- |\n| **Mechanism** | Block **SERT + NET** reuptake + **block M₁, H₁, α₁, Na⁺ channels!** | **Selective SERT inhibition** (minimal M₁/H₁/α₁!) |\n| **Antidepressant Efficacy** | Comparable (equal overall efficacy) | **Comparable — 1st-Line due to safety!** |\n| **Anticholinergic (M₁)** | **Marked:** dry mouth, blurred vision, constipation, urinary retention | Minimal / absent |\n| **Sedation (H₁) & Orthostasis (α₁)** | **Marked** (use at bedtime!) | Minimal (Fluoxetine can be activating) |\n| **Weight & Sexual Effects** | **Weight gain**; moderate sexual dysfunction | Weight neutral (initial loss); **marked sexual dysfunction (delayed ejaculation/anorgasmia!)** |\n| **Overdose Toxicity (3 C's!)** | **DEADLY (Low TI):** **C**oma, **C**onvulsions, **C**ardiotoxicity (QRS >100 ms → **IV NaHCO₃!**) | **Very safe (High TI)** — rarely fatal alone |\n| **Extra Clinical Uses** | **Neuropathic pain, migraine prophylaxis, enuresis (Imipramine!)** | MDD, **OCD, Panic, PTSD, Social anxiety, PMDD** |",
      },
      {
        heading: "2. Critical Interaction — Serotonin Syndrome",
        contentMd:
          "Combining **SSRIs + MAOIs** (or linezolid/tramadol/triptans/St John's wort) triggers **Serotonin Syndrome** (triad: **autonomic instability + altered mental status + neuromuscular clonus/hyperreflexia**!). **Rule:** Wait **≥2 weeks** after stopping most SSRIs (and **≥5 weeks** after **Fluoxetine** due to long t½ norfluoxetine!) before starting an MAOI. Treat with **Cyproheptadine** (5-HT₂ antagonist) + benzodiazepines + cooling.",
      },
    ],
  },
  {
    slug: "combined-ocp-moa-uses-regimen-adr-c-i",
    estimatedMinutes: 30,
    summary:
      "5★ Pharmacology essay on Combined Oral Contraceptive Pills (Ethinyl Estradiol + Progestin): triple contraceptive MOA, 21+7 regimen, missed-pill rules, non-contraceptive benefits, major ADRs, and absolute contraindications.",
    sections: [
      {
        heading: "1. Composition & Triple Mechanism of Action",
        contentMd:
          "**Combined OCPs** contain a synthetic oestrogen (**Ethinyl estradiol 20–35 µg**) + a progestin (**Levonorgestrel, Desogestrel, Drospirenone**).\n\n1. **Primary MOA — Suppression of Ovulation:** Negative feedback on hypothalamus/pituitary suppresses **FSH (no follicular growth)** and **eliminates the mid-cycle LH surge**.\n2. **Thickened Cervical Mucus (Progestin):** Forms a viscous hostile barrier impeding sperm penetration.\n3. **Unfavourable Endometrium:** Premature secretory/atrophic changes prevent implantation + altered tubal motility.",
      },
      {
        heading: "2. Regimen, Non-Contraceptive Benefits & Missed-Pill Rule",
        contentMd:
          "- **Standard 28-Day Pack:** **21 active hormone pills + 7 placebo/iron pills** (withdrawal bleeding occurs during hormone-free week).\n- **Non-Contraceptive Benefits (Exam Favourite!):** Regulates menstrual cycle, ↓ **dysmenorrhoea & menorrhagia** (less IDA!), improves **acne/hirsutism/PCOS**, markedly **↓ risk of OVARIAN and ENDOMETRIAL cancers**, reduces functional ovarian cysts & benign breast disease.\n- **Drug Interaction Trap:** **CYP450 Inducers** (**Rifampicin, Phenytoin, Carbamazepine, Phenobarbitone, St John's wort**) accelerate oestrogen/progestin breakdown → **contraceptive failure!** (Use backup/barrier or alternate method!)",
      },
      {
        heading: "3. Adverse Effects & Absolute Contraindications ('ACHES' / WHO Cat 4)",
        contentMd:
          "- **Minor ADRs:** Nausea, breast tenderness, breakthrough spotting, headache, mild weight gain/fluid retention (drospirenone offsets via anti-mineralocorticoid effect!).\n- **Serious Vascular/Neoplastic ADRs:** **Venous thromboembolism (DVT/PE)**, **ischaemic stroke, MI** (dramatically amplified in **smokers >35 yrs!**), hypertension, **hepatic adenoma**, cholelithiasis, slight transient ↑ breast/cervical cancer risk.\n- **Absolute Contraindications:** **Age >35 yrs + smoking ≥15/day**, history of **DVT/PE/stroke/IHD**, **migraine with aura**, uncontrolled hypertension, **breast cancer**, active liver disease/hepatic adenoma, **pregnancy**, **unexplained vaginal bleeding**, immediate **<6 weeks postpartum while breastfeeding** (oestrogen suppresses lactation!).",
      },
    ],
  },
  {
    slug: "mdr-tb-regimen-2nd-line-anti-tb-drugs-group-a-b-c",
    estimatedMinutes: 30,
    summary:
      "5★ Pharmacology essay on MDR-TB (resistance definitions, WHO Group A/B/C second-line anti-TB drugs, mechanisms, signature ADRs, and updated NTEP regimen overview).",
    sections: [
      {
        heading: "1. Definitions & WHO Drug-Resistant TB Groupings (Group A, B, C)",
        contentMd:
          "- **MDR-TB:** Resistance to **BOTH Isoniazid (H) AND Rifampicin (R)**.\n- **Pre-XDR-TB:** MDR/RR-TB + resistance to any **fluoroquinolone**.\n- **XDR-TB:** Pre-XDR-TB + resistance to **at least one additional Group A drug** (Bedaquiline or Linezolid).\n\n| WHO Group | Drugs | Signature Mechanism & Major ADR |\n| :--- | :--- | :--- |\n| **Group A (Include ALL 3 if possible!)** | **Levofloxacin / Moxifloxacin**, **Bedaquiline**, **Linezolid** | FQ: DNA gyrase (**QT↑, tendonitis**). **Bedaquiline: inhibits mycobacterial ATP synthase (QT↑, hepatotoxicity!)**. **Linezolid: 50S protein block (myelosuppression, optic/peripheral neuropathy, serotonin syndrome!)** |\n| **Group B (Add 1 or both)** | **Clofazimine**, **Cycloserine (or Terizidone)** | Clofazimine: brownish-black skin pigmentation. **Cycloserine: D-alanine analogue (severe psychosis, seizures, depression — give Pyridoxine!)** |\n| **Group C (Complete regimen if A/B unavailable)** | **Ethambutol, Delamanid, Pyrazinamide, Imipenem/Meropenem+clavulanate, Amikacin/Streptomycin, Ethionamide, PAS** | Delamanid: mycolic acid block (QT↑). Amikacin: **ototoxicity/nephrotoxicity**. Ethionamide: GI upset, **hypothyroidism**. PAS: GI upset, hypothyroidism. |",
      },
      {
        heading: "2. Updated Regimen Principles (Flagged Against Current Guidelines)",
        contentMd:
          "> **Important Clinical Update Note:** Older textbook editions describe 18–24 month injectable-heavy regimens (kanamycin/capreomycin). **Current WHO/NTEP guidelines strongly prefer all-oral regimens**, including the **6-month BPaLM regimen (Bedaquiline + Pretomanid + Linezolid + Moxifloxacin)** where eligible, or shorter/longer all-oral bedaquiline-based regimens! Always verify current national NTEP guidance clinically.",
      },
    ],
  },
  {
    slug: "classification-of-antimalarials",
    estimatedMinutes: 25,
    summary:
      "5★ Pharmacology classification of Antimalarial Drugs by BOTH therapeutic stage (causal, clinical, radical, gametocidal) and chemical class — plus key prototypes and ADRs.",
    sections: [
      {
        heading: "1. Classification by Life-Cycle Stage (Exam Classic!)",
        contentMd:
          "| Stage Target | Purpose | Prototype Drugs |\n| :--- | :--- | :--- |\n| **Tissue Schizontocides (Causal Prophylaxis)** | Kill pre-erythrocytic liver stages (prevent attack) | **Proguanil, Atovaquone-Proguanil, Primaquine, Doxycycline** |\n| **Blood Schizontocides (Clinical Cure / Suppressives)** | Kill erythrocytic asexual stages (stop fever!) | Fast: **Chloroquine, Artemisinins, Quinine, Mefloquine, Lumefantrine** · Slow: **Doxycycline, SP, Proguanil** |\n| **Hypnozoitocides (Radical Cure — *P. vivax / ovale*)** | Kill dormant liver **hypnozoites** (prevent relapse!) | **Primaquine (14 days), Tafenoquine (single dose!)** — *CHECK G6PD!* |\n| **Gametocides (Transmission Block)** | Kill sexual gametocytes (mosquito cannot infect) | **Primaquine** (*P. falciparum*), **Chloroquine** (*P. vivax/ovale/malariae*) |",
      },
      {
        heading: "2. Chemical Classification & Signature ADRs",
        contentMd:
          "- **4-Aminoquinolines:** **Chloroquine, Amodiaquine** (blocks haem polymerase → toxic haem; **retinal toxicity/bull's-eye maculopathy**, pruritus, psoriasis flare; safe in pregnancy!).\n- **Quinoline Methanols:** **Quinine, Mefloquine** (**Quinine: cinchonism, severe hypoglycaemia, QT↑, Blackwater fever**; **Mefloquine: neuropsychiatric seizures/psychosis**!).\n- **8-Aminoquinolines:** **Primaquine, Tafenoquine** (**acute intravascular haemolysis in G6PD deficiency!** CI in pregnancy!).\n- **Sesquiterpene Lactones:** **Artesunate, Artemether, DHA** (endoperoxide bridge free radicals).\n- **Antifolates:** **Pyrimethamine + Sulfadoxine (SP)**, Proguanil.\n- **Naphthoquinone / Antibiotics:** **Atovaquone** (cytochrome bc₁), **Doxycycline, Clindamycin** (slow adjuncts!).",
      },
    ],
  },
  {
    slug: "penicillin-classification-uses-drawbacks-semi-synthetic-penicillins",
    estimatedMinutes: 30,
    summary:
      "5★ Pharmacology essay on Penicillins (Natural + Semi-synthetic): transpeptidase PBP MOA, drawbacks of Penicillin G, complete semi-synthetic classes, spectrum, and hypersensitivity/Jarisch-Herxheimer ADRs.",
    sections: [
      {
        heading: "1. Mechanism of Action & Drawbacks of Natural Penicillin G",
        contentMd:
          "**MOA (Bactericidal, Time-Dependent):** Bind **Penicillin-Binding Proteins (PBPs / transpeptidases)** → block final **peptidoglycan cross-linking** → activate bacterial autolysins → osmotic cell lysis (**only active on dividing cells!**).\n\n**5 Major Drawbacks of Natural Penicillin G (Benzylpenicillin):**\n1. **Acid-labile** (destroyed by gastric HCl → oral ineffective!).\n2. **Short duration** (rapid renal tubular secretion → q4–6h dosing; *prolonged by **Probenecid**!*).\n3. **Narrow spectrum** (poor Gram-negative penetration).\n4. **Inactivated by β-lactamase (penicillinase)** produced by *S. aureus*.\n5. **Hypersensitivity / Anaphylaxis** (most common drug allergy!).",
      },
      {
        heading: "2. Complete Classification of Penicillins",
        contentMd:
          "| Class | Prototype Drugs | Overcoming Which Drawback? | Key Clinical Uses |\n| :--- | :--- | :--- | :--- |\n| **Natural Penicillins** | **Penicillin G** (Procaine / Benzathine IM depot!), **Penicillin V** (oral) | Benzathine = 3–4 wk depot; Pen V = acid-stable | **Syphilis (*T. pallidum*)**, Group A Strep/rheumatic fever prophylaxis, meningococcus, diphtheria, actinomycosis |\n| **Penicillinase-Resistant (Anti-Staph)** | **Cloxacillin, Dicloxacillin, Nafcillin, Methicillin** | Bulky side chain blocks β-lactamase! | **MSSA** (*S. aureus* skin/endocarditis/osteomyelitis) — *NOT MRSA!* |\n| **Extended-Spectrum Aminopenicillins** | **Ampicillin, Amoxicillin** | Hydrophilic → crosses Gram− porins | *Listeria*, *Enterococcus*, *H. pylori*, UTI, otitis/sinusitis (**Amoxicillin** = better oral absorption, less diarrhoea!) |\n| **Anti-Pseudomonal (Carboxy/Ureido)** | **Piperacillin, Ticarcillin** (+ **Tazobactam**) | Active vs ***Pseudomonas aeruginosa*** | Hospital-acquired pneumonia, febrile neutropenia, sepsis |\n| **β-Lactamase Inhibitor Combos** | **Amox-Clav**, **Pip-Tazo**, Amp-Sulbactam | Suicide inhibitors protect β-lactam ring | Polymicrobial anaerobes, bite wounds, β-lactamase producers |",
      },
      {
        heading: "3. Adverse Effects & High-Yield Notes",
        contentMd:
          "- **Hypersensitivity (Types I–IV):** Urticaria, anaphylaxis (treat IM adrenaline!), serum sickness, interstitial nephritis (methicillin).\n- **Jarisch-Herxheimer Reaction:** Acute fever, rigors, hypotension within hours of treating **syphilis** (massive spirochaete lysis releases endotoxins!).\n- **Amoxicillin Maculopapular Rash** (~90% if given mistakenly in **EBV infectious mononucleosis!**).\n- **GI Diarrhoea / *C. difficile* colitis** (Ampicillin/Amox-Clav), seizures (very high dose in CKD), bleeding/platelet dysfunction (high-dose Pip/Ticarcillin).",
      },
    ],
  },
  {
    slug: "pharmacotherapy-of-op-poisoning",
    estimatedMinutes: 25,
    summary:
      "5★ Pharmacology emergency essay on Organophosphate (OP) Poisoning: cholinergic crisis (DUMBELS), Atropine dosing/endpoints, Pralidoxime 'aging' rationale, and supportive ICU care.",
    sections: [
      {
        heading: "1. Pathophysiology & Clinical Toxidrome (DUMBELS)",
        contentMd:
          "Organophosphates (**parathion, malathion, chlorpyrifos**) **irreversibly phosphorylate acetylcholinesterase (AChE)** at muscarinic, nicotinic, and CNS synapses → massive **ACh accumulation**.\n- **Muscarinic ('DUMBELS'):** **D**iarrhoea, **U**rination, **M**iosis (pinpoint pupils), **B**ronchospasm/**B**ronchorrhoea/**B**radycardia, **E**mesis, **L**acrimation, **S**alivation/sweating.\n- **Nicotinic:** Muscle **fasciculations → depolarising paralysis → respiratory failure**, tachycardia/HTN (ganglionic).\n- **CNS:** Confusion, seizures, coma.",
      },
      {
        heading: "2. Step-by-Step Pharmacotherapy (Educational Emergency Protocol)",
        contentMd:
          "1. **Resuscitation & Decontamination:** Remove contaminated clothes, wash skin with soap/water, protect **Airway/Breathing/Circulation** (suction secretions, O₂, intubate if needed — avoid succinylcholine!).\n2. **Atropine (Competitive Muscarinic Antagonist — Life-Saving!):** **IV 2–5 mg bolus**, **double dose every 5 min** until **adequate atropinisation**: **clear chest / dry bronchial secretions (PRIMARY endpoint!)**, HR >80–100, SBP >80, dry axillae (do NOT rely on pupil dilation alone!). Maintain continuous IV infusion (10–20% of loading dose/hr) for days.\n3. **Oximes — Pralidoxime (PAM) / Obidoxime:** Nucleophilic **AChE regenerators** (restore enzyme at **nicotinic NMJ** where atropine has ZERO effect!). Must be given **EARLY before 'aging'** (loss of alkyl group makes phosphorylated AChE permanently irreversible!). *(Note: AVOID oximes in **carbamate** poisoning like physostigmine/carbaryl!)*\n4. **Benzodiazepines (Diazepam/Lorazepam):** Control seizures and agitation.",
      },
    ],
  },
  {
    slug: "pharmacotherapy-of-glaucoma",
    estimatedMinutes: 25,
    summary:
      "5★ Pharmacology essay on Glaucoma drug therapy: reducing aqueous production vs boosting uveoscleral/trabecular outflow, first-line PG analogues, acute angle-closure emergency protocol, and key ocular/systemic ADRs.",
    sections: [
      {
        heading: "1. Complete Drug Classification by Aqueous Dynamics",
        contentMd:
          "| Mechanism | Prototype Drugs | Key Effect & High-Yield ADR |\n| :--- | :--- | :--- |\n| **↑ Uveoscleral Outflow (1st-Line POAG!)** | **Latanoprost, Bimatoprost, Travoprost** (PGF₂α analogues) | **DOC for Primary Open-Angle Glaucoma** (once nightly!); **iris hyperpigmentation, eyelash growth**, cystoid macular oedema |\n| **↓ Aqueous Production (β-Blockers)** | **Timolol** (non-selective), **Betaxolol** (β₁) | First-line alternative; **CI in asthma/COPD/AV block!** |\n| **↓ Production (α₂-Agonists)** | **Brimonidine, Apraclonidine** | Neuroprotective; ocular allergy, dry mouth, **CNS apnoea in infants!** |\n| **↓ Production (Carbonic Anhydrase Inhibitors)** | **Dorzolamide** (topical), **Acetazolamide** (IV/PO!) | Sulfonamide allergy, **metabolic acidosis, hypokalaemia, paraesthesia, renal stones** |\n| **↑ Trabecular Outflow (Miotics)** | **Pilocarpine** | Contracts ciliary muscle → pulls scleral spur open! Brow ache, myopia, retinal detachment risk |\n| **Osmotic Agents (Emergency)** | **IV Mannitol (20%)**, Oral Glycerol | Rapidly dehydrates vitreous body in acute attack |",
      },
      {
        heading: "2. Acute Angle-Closure Glaucoma (Ophthalmic Emergency)",
        contentMd:
          "Immediate stepwise medical bridge before definitive **laser peripheral iridotomy**:\n1. **IV Acetazolamide 500 mg** (rapidly halts secretion) ± **IV 20% Mannitol**.\n2. **Topical Timolol + Brimonidine**.\n3. **Topical Pilocarpine 2%** (once IOP <40 mmHg — sphincter ischaemia blocks miosis above very high IOP!).\n4. **Supine position + Analgesic/Antiemetic** *(avoid atropine/anticholinergics/mydriatics — worsen angle block!)*.",
      },
    ],
  },
  {
    slug: "drugs-for-iron-deficiency-anemia",
    estimatedMinutes: 25,
    summary:
      "5★ Pharmacology essay on Oral vs Parenteral Iron Therapy, indications for IV iron, ADRs, acute iron poisoning management (Desferrioxamine), and reticulocyte monitoring.",
    sections: [
      {
        heading: "1. Oral Iron Preparations & Absorption Rules",
        contentMd:
          "- **First-Line Oral Salts:** **Ferrous sulfate** (20% elemental Fe, cheapest gold standard!), **Ferrous fumarate** (33%), **Ferrous gluconate** (12%), Carbonyl iron.\n- **Optimising Absorption:** Absorbed in **duodenum as Fe²⁺ (ferrous)**! Give **Vitamin C (ascorbic acid)** or empty stomach; **AVOID tea/coffee (tannins), milk/calcium, antacids, PPIs, tetracyclines, fluoroquinolones** (separate ≥2 hrs!).\n- **Response Monitoring:** **Reticulocyte peak at 7–10 days**; Hb rises **~1 g/dL per week**; **continue therapy 3–6 months AFTER Hb normalises** to replete **ferritin marrow stores!**",
      },
      {
        heading: "2. Parenteral Iron — Indications & Preparations",
        contentMd:
          "- **Modern IV Formulations:** **Iron sucrose, Ferric carboxymaltose (single large dose!), Iron isomaltoside, Iron dextran** (highest anaphylaxis risk — test dose needed!).\n- **Strict Indications:** (1) Severe oral GI intolerance; (2) **Malabsorption** (coeliac, IBD, gastrectomy); (3) **Non-compliance**; (4) Ongoing heavy blood loss exceeding oral capacity; (5) Late pregnancy / CKD on erythropoietin.\n- **Ganzoni Formula:** Total Fe deficit (mg) = Weight (kg) × (Target Hb − Actual Hb) × 2.4 + 500 mg (stores).",
      },
      {
        heading: "3. Adverse Effects & Acute Iron Poisoning",
        contentMd:
          "- **Oral Iron ADRs:** Epigastric pain, nausea, **constipation or diarrhoea**, **harmless black tarry stools** (warn patient!), teeth staining (liquid drops!).\n- **Parenteral ADRs:** Anaphylactoid reaction, hypotension, fever/arthralgia, skin staining (**give IM by Z-track!**), iron overload.\n- **Acute Iron Poisoning (Fatal in children!):** Haemorrhagic gastroenteritis → shock → metabolic acidosis → hepatic necrosis → pyloric stenosis. **Antidote: IV Desferrioxamine (Deferoxamine)** — chelates Fe³⁺ → excreted as **'vin rosé' reddish urine!** *(Activated charcoal does NOT bind iron!)*",
      },
    ],
  },
  {
    slug: "competitive-v-s-non-competitive-antagonism",
    estimatedMinutes: 25,
    summary:
      "5★ General Pharmacology essay comparing Competitive Reversible, Irreversible Non-Equilibrium, and Non-Competitive Allosteric Antagonism with DRC shifts, Emax/EC50 effects, and clinical prototypes.",
    sections: [
      {
        heading: "1. Master Comparison Table (Guaranteed 5★ DRC Question!)",
        contentMd:
          "| Parameter | Competitive (Reversible) | Non-Competitive / Allosteric (or Irreversible) |\n| :--- | :--- | :--- |\n| **Binding Site** | **Same orthosteric site** as agonist | **Distinct allosteric site** (or covalent orthosteric!) |\n| **Surmountable by ↑ Agonist?** | **YES** | **NO (unsurmountable)** |\n| **Log-DRC Shift** | **Parallel shift to the RIGHT** | **Downward flattening** (↓ slope/height) |\n| **Emax (Maximal Efficacy)** | **UNCHANGED** | **DECREASED (↓↓)** |\n| **EC50 / Kd (Apparent Potency)** | **INCREASED (potency ↓)** | **Unchanged** (pure non-competitive) |\n| **Quantitative Measure** | **pA₂ value / Schild plot** | — |\n| **Classic Drug–Receptor Pairs** | **Atropine ↔ ACh**, **Propranolol ↔ Isoprenaline**, **Naloxone ↔ Morphine**, **Flumazenil ↔ Diazepam** | **Phenoxybenzamine ↔ Noradrenaline** (covalent!), **Ketamine ↔ Glutamate (NMDA)**, **Omeprazole ↔ H⁺/K⁺-ATPase** |",
      },
      {
        heading: "2. Other Essential Types of Antagonism (Bonus Exam Marks)",
        contentMd:
          "- **Physical Antagonism:** Activated charcoal adsorbs alkaloids in stomach.\n- **Chemical Antagonism:** **Protamine sulfate (+)** neutralises **Heparin (−)**; chelating agents (BAL, EDTA, Desferrioxamine) bind heavy metals.\n- **Physiological (Functional) Antagonism:** Two agonists act on **different receptors** producing opposite effects — **Adrenaline (β₂ bronchodilation) vs Histamine (H₁ bronchospasm)** in anaphylaxis!",
      },
    ],
  },
];
