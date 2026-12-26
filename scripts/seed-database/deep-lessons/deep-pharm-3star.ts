import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_PHARMACOLOGY_3STAR: DeepTopicUpgrade[] = [
  {
    slug: "ace-inhibitors-beta-blockers-in-chf",
    estimatedMinutes: 25,
    summary: "3★ CVS essay on mortality-reducing neurohormonal therapy in HFrEF: ACEi/ARB/ARNI + the 3 proven β-blockers (Bisoprolol, Carvedilol, Metoprolol succinate) + MRA + SGLT2i.",
    sections: [
      {
        heading: "1. Why They Save Lives in HFrEF",
        contentMd:
          "- **ACE Inhibitors (Enalapril, Ramipril, Lisinopril):** Cut **preload + afterload**, suppress aldosterone, **reverse pathological LV remodelling**, cut mortality ~20%!\n- **β-Blockers (ONLY 3 Proven: *Bisoprolol, Carvedilol, Metoprolol succinate!*):** Block toxic chronic sympathetic drive → ↓ apoptosis/arrhythmias, ↑ EF! **Rule:** *'Start LOW, go SLOW'* only when **euvolaemic/stable** (NEVER start during acute wet pulmonary oedema!).\n- *(Modern 4 Pillars of HFrEF: **ARNI/ACEi + β-Blocker + MRA [Spironolactone] + SGLT2i [Dapagliflozin/Empagliflozin]**!)*",
      },
    ],
  },
  {
    slug: "l-dopa-carbidopa-combination",
    estimatedMinutes: 20,
    summary: "3★ CNS essay explaining why Carbidopa (peripheral DDC inhibitor) is ALWAYS combined with Levodopa — 5 clinical advantages and 1 non-advantage (CNS dyskinesias persist!).",
    sections: [
      {
        heading: "1. Five Advantages + One Limitation",
        contentMd:
          "**Carbidopa** inhibits peripheral **DOPA decarboxylase (DDC)** and **does NOT cross BBB** → more L-DOPA enters brain!\n1. **L-DOPA dose reduced by ~75%!**\n2. **Markedly ↓ peripheral nausea/vomiting & orthostatic hypotension/arrhythmias**.\n3. **Pyridoxine (Vit B₆) reversal eliminated!**\n4. **Faster onset & smoother therapeutic response** (higher steady CNS delivery).\n5. **No peripheral dopamine toxicity.**\n- *Does NOT stop:* **Peak-dose dyskinesias, 'on-off' fluctuations, or psychosis** (these are CENTRAL effects!).",
      },
    ],
  },
  {
    slug: "phenytoin-valproate-moa-use-adr",
    estimatedMinutes: 30,
    summary: "3★ CNS essay comparing Phenytoin vs Sodium Valproate: MOA, zero-order kinetics (Phenytoin!), teratogenicity, gingival hyperplasia, and hepatotoxicity/pancreatitis.",
    sections: [
      {
        heading: "1. Phenytoin vs Sodium Valproate Table",
        contentMd:
          "| Feature | Phenytoin | Sodium Valproate |\n| :--- | :--- | :--- |\n| **MOA** | Prolongs **inactivated voltage-gated Na⁺ channels** | **Broad:** Blocks **Na⁺ + T-Ca²⁺ + ↑ GABA** |\n| **Kinetics / CYP** | **Zero-order (saturation) kinetics!** Strong **CYP inducer** | **Strong CYP inhibitor** (raises lamotrigine!) |\n| **Main Uses** | Focal, GTCS, Status epilepticus (IV Fosphenytoin) | **Broadest spectrum** — GTCS, Absence, **JME**, Bipolar, Migraine |\n| **Signature ADRs** | **Gingival hyperplasia**, **hirsutism**, **cerebellar ataxia/nystagmus**, megaloblastic anaemia (↓ folate!), **SJS**, **osteomalacia**, **Fetal Hydantoin Syndrome** | **Neural tube defects (spina bifida — worst!)**, **fatal hepatotoxicity (<2 yrs!)**, **acute pancreatitis**, **weight gain, alopecia, tremor, PCOS** |",
      },
    ],
  },
  {
    slug: "s-e-of-insulin",
    estimatedMinutes: 20,
    summary: "3★ Endocrine essay on Adverse Effects of Insulin: Hypoglycaemia (#1!), weight gain, lipodystrophy, hypokalaemia, insulin allergy/resistance, and Somogyi vs Dawn phenomenon.",
    sections: [
      {
        heading: "1. Major Adverse Effects & Morning Hyperglycaemia",
        contentMd:
          "1. **Hypoglycaemia (#1 MOST common & dangerous!):** Sweating, tremor, tachycardia, confusion, coma (**Rule of 15** oral glucose; **IV Dextrose / IM Glucagon** if unconscious!).\n2. **Weight gain** (anabolic!), **Lipodystrophy** (lipohypertrophy — rotate injection sites!).\n3. **Hypokalaemia** (shifts K⁺ intracellularly via Na⁺/K⁺-ATPase!), **Insulin oedema**, transient presbyopia, rare allergy/antibodies.\n- **Somogyi Effect** (nocturnal hypoglycaemia → morning rebound ↑ → **REDUCE evening insulin!**) vs **Dawn Phenomenon** (early-AM GH/cortisol surge → **INCREASE evening/basal insulin!**).",
      },
    ],
  },
  {
    slug: "adrenaline-la-advantage",
    estimatedMinutes: 15,
    summary: "3★ CNS/ANA essay on adding Adrenaline (1:100,000 / 1:200,000) to Local Anaesthetics: 4 advantages and the 'RING' end-artery contraindications.",
    sections: [
      {
        heading: "1. Four Advantages & End-Artery Contraindications",
        contentMd:
          "**4 Advantages (α₁ local vasoconstriction):** (1) **Prolongs duration of anaesthesia**, (2) **Reduces systemic absorption & CNS/CVS toxicity** (allows higher safe max dose!), (3) **Produces bloodless surgical field**, (4) **Lowers required total LA dose**.\n- **NEVER use in END-ARTERIES (Ischaemic Necrosis!):** **Fingers, toes, nose, pinna/ear, penis** (nor in **uncontrolled HTN, thyrotoxicosis, arrhythmias, or IV regional block!**).",
      },
    ],
  },
  {
    slug: "aminoglycosides-moa-drugs-uses-adr",
    estimatedMinutes: 25,
    summary: "3★ Antimicrobial essay on Aminoglycosides (Gentamicin, Amikacin, Streptomycin, Tobramycin): O₂-dependent 30S bactericidal MOA, Gram−/TB spectrum, and classic 3-T/O-N-N toxicities.",
    sections: [
      {
        heading: "1. MOA, Properties & Signature Toxicities",
        contentMd:
          "**MOA:** **Irreversibly bind 30S ribosome** → misreading mRNA + block initiation! **BACTERICIDAL**, **concentration-dependent + Post-Antibiotic Effect (PAE)** (permits **once-daily dosing!**). Needs **O₂-dependent active transport → INEFFECTIVE against ANAEROBES!** *(Synergistic w/ **β-lactams** which break cell wall!)*\n- **4 Signature ADRs:** (1) **Nephrotoxicity** (reversible PCT necrosis), (2) **Ototoxicity** (irreversible! Cochlear: **Amikacin/Kanamycin**; Vestibular: **Gentamicin/Streptomycin**), (3) **Neuromuscular blockade** (worst in **Myasthenia Gravis!**), (4) **Teratogenicity** (fetal CN VIII deafness — **CI in pregnancy!**).",
      },
    ],
  },
  {
    slug: "factors-for-selection-of-a-m",
    estimatedMinutes: 20,
    summary: "3★ General Antimicrobial essay listing the 3 core pillars guiding rational antibiotic selection: Patient Factors, Organism Factors, and Drug Factors.",
    sections: [
      {
        heading: "1. Three Pillars of Rational Antimicrobial Selection",
        contentMd:
          "- **Patient Factors:** **Age** (neonates/elderly), **Renal/Hepatic function** (dose adjustment!), **Pregnancy/Lactation**, **Allergy history**, **Immune status** (bactericidal needed in neutropenia!), **Site of infection** (CSF/prostate BBB crossing!), **Genetic (G6PD)**.\n- **Organism Factors:** Identity, **AST susceptibility**, biofilm/intracellular location, resistance pattern.\n- **Drug Factors:** Spectrum (narrowest effective!), **bactericidal vs static**, **PK/PD**, toxicity profile, route, **cost & stewardship**!",
      },
    ],
  },
  {
    slug: "merits-demerits-of-combination-of-a-m",
    estimatedMinutes: 20,
    summary: "3★ Antimicrobial essay detailing 5 merits (synergism, TB resistance delay, empiric sepsis, polymicrobial, dose reduction) and 5 demerits of combining antibiotics.",
    sections: [
      {
        heading: "1. Merits vs Demerits of Antimicrobial Combinations",
        contentMd:
          "- **5 Merits:** (1) **Synergism** (β-lactam + aminoglycoside in *Enterococcus*, **Cotrimoxazole**!), (2) **Prevent resistance** (**TB, HIV, leprosy, *H. pylori***!), (3) **Polymicrobial / mixed infections** (intra-abdominal), (4) **Empiric severe sepsis** before culture, (5) **Lower individual drug toxicity/dose**.\n- **5 Demerits:** (1) **Antagonism** (**Bacteriostatic tetracycline/chloramphenicol blocks bactericidal penicillin**!), (2) **Superinfection** (*C. difficile*, *Candida*), (3) **Additive toxicity**, (4) **Higher cost**, (5) **False sense of security / missed diagnosis**.",
      },
    ],
  },
  {
    slug: "classification-of-anti-anginal-drugs",
    estimatedMinutes: 20,
    summary: "3★ CVS essay classifying Anti-Anginal Drugs (Nitrates, β-Blockers, CCBs, K+ openers, Late-Na+ blockers, Metabolic modulators) by supply-demand balance.",
    sections: [
      {
        heading: "1. Complete Classification of Anti-Anginal Drugs",
        contentMd:
          "1. **Nitrates:** **GTN**, **ISDN, ISMN** (preload ↓ + epicardial dilation).\n2. **β-Blockers:** **Metoprolol, Atenolol, Bisoprolol** (↓ HR/O₂ demand; avoid in Prinzmetal!).\n3. **Calcium Channel Blockers:** **Amlodipine, Diltiazem, Verapamil** (afterload ↓ + spasm relief!).\n4. **K⁺ Channel Openers:** **Nicorandil** (dual nitrate-like NO + ATP-K⁺ opener!).\n5. **If-Channel Blocker:** **Ivabradine** (pure ↓ SA node HR without lowering BP!).\n6. **Late Na⁺ Current Inhibitor / Metabolic:** **Ranolazine** (↓ diastolic wall tension), **Trimetazidine** (fatty-acid → glucose oxidation shift!).",
      },
    ],
  },
  {
    slug: "bronchodilators",
    estimatedMinutes: 25,
    summary: "3★ Respiratory essay classifying the 3 Bronchodilator classes (β₂-agonists, Anticholinergics, Methylxanthines): MOA, onset/duration, asthma/COPD roles, and signature ADRs.",
    sections: [
      {
        heading: "1. Three Bronchodilator Families Comparison",
        contentMd:
          "| Class | Short-Acting (Reliever) | Long-Acting (Controller) | MOA & Key ADR |\n| :--- | :--- | :--- | :--- |\n| **β₂-Agonists** | **Salbutamol, Terbutaline** | **Formoterol (fast!), Salmeterol**, Indacaterol | **↑ cAMP** → bronchial relaxation · **Tremor, tachycardia, hypokalaemia!** *(Never LABA alone in asthma!)* |\n| **Anticholinergics (LAMA/SAMA)** | **Ipratropium** | **Tiotropium, Umeclidinium** | **Block M₃** → ↓ cGMP · Dry mouth, urinary retention, narrow-angle glaucoma! (**Preferred in COPD!**) |\n| **Methylxanthines** | Aminophylline (IV) | **Theophylline** (oral) | **PDE inhibitor + Adenosine block** · **NARROW TI!** Seizures, arrhythmias, vomiting! |",
      },
    ],
  },
  {
    slug: "uses-of-alpha-blockers-bph",
    estimatedMinutes: 20,
    summary: "3★ ANS essay on α-Blockers (Phenoxybenzamine, Prazosin, Tamsulosin, Silodosin): why uroselective α₁A blockers excel in BPH without orthostatic hypotension, plus phaeochromocytoma/HTN.",
    sections: [
      {
        heading: "1. Major Uses & Uroselectivity in BPH",
        contentMd:
          "- **BPH (Benign Prostatic Hyperplasia — Dynamic Obstruction!):** **Tamsulosin, Silodosin, Alfuzosin** selectively block **α₁A receptors** on prostatic smooth muscle & bladder neck → rapid urine flow relief with **minimal orthostatic hypotension!** *(Note: **Intraoperative Floppy Iris Syndrome** during cataract surgery; ejaculatory dysfunction w/ Silodosin!)*\n- **Other α-Blocker Uses:** **Phaeochromocytoma** (**Phenoxybenzamine** irreversible + **Phentolamine** acute crisis!), **Hypertension** (Prazosin/Doxazosin — **first-dose postural syncope!**), **Scorpion sting pulmonary oedema (Prazosin!)**, Raynaud's.",
      },
    ],
  },
  {
    slug: "m-o-a-of-pilocarpine",
    estimatedMinutes: 15,
    summary: "3★ ANS essay on Pilocarpine (direct M₃ muscarinic agonist): exact glaucoma trabecular-outflow MOA, Sjögren's xerostomia use, and brow-ache/retinal ADRs.",
    sections: [
      {
        heading: "1. Mechanism & Clinical Applications",
        contentMd:
          "**Pilocarpine** is a **natural direct-acting tertiary amine muscarinic (M₃) agonist**:\n- **Open & Angle-Closure Glaucoma:** Contracts **sphincter pupillae (miosis)** — pulls peripheral iris away from anterior chamber angle — AND contracts **ciliary muscle (accommodation spasm)** → pulls **scleral spur** → opens **trabecular meshwork & Canal of Schlemm → ↑ aqueous outflow → ↓↓ IOP!**\n- **Xerostomia (Sjögren's / post-radiation):** Oral pilocarpine stimulates M₃ salivary glands.\n- **ADRs:** Brow ache/headache, **myopia**, dimmed night vision, rare **retinal detachment**, sweating/salivation.",
      },
    ],
  },
  {
    slug: "synergism-potentiation",
    estimatedMinutes: 15,
    summary: "3★ General Pharmacology distinction: Additive vs Synergism (Supra-additive, 1+1=3) vs Potentiation (0+1=2) with classic MBBS drug pairs.",
    sections: [
      {
        heading: "1. Comparison & Classic Drug Pairs",
        contentMd:
          "- **Additive (1 + 1 = 2):** Combined effect equals sum of parts (e.g., Aspirin + Paracetamol; N₂O + Halothane).\n- **Synergism / Supra-additive (1 + 1 = 3):** **BOTH drugs are active** and effect **EXCEEDS sum**! Examples: **Sulfamethoxazole + Trimethoprim (Cotrimoxazole)**, **Penicillin + Gentamicin**, **Acetylcholine + Physostigmine**.\n- **Potentiation (0 + 1 = 2):** **One drug has NO intrinsic effect alone** yet enhances the active drug! Examples: **Carbidopa + Levodopa**, **Clavulanic acid + Amoxicillin**, **Probenecid + Penicillin**!",
      },
    ],
  },
  {
    slug: "definition-factors-affecting-drug-absorption",
    estimatedMinutes: 25,
    summary: "3★ General Pharmacology essay defining Drug Absorption and detailing Pharmaceutical, Physiological, and Physicochemical factors (pH/pKa ion trapping, lipid solubility, blood flow, food, first-pass).",
    sections: [
      {
        heading: "1. Definition & Key Factors",
        contentMd:
          "**Absorption** is movement of an unchanged drug from its site of administration into systemic circulation.\n1. **Physicochemical (Drug) Factors:** **Lipid solubility**, **molecular size**, **degree of ionisation (pH–pKa / Henderson-Hasselbalch: *weak acids [aspirin] absorb in acidic stomach; weak bases [morphine] absorb in alkaline intestine!*)**, particle size & formulation.\n2. **Physiological (Patient) Factors:** **Surface area** (**duodenum/jejunum** >> stomach!), **local blood flow**, **gastric emptying time**, **food/chelating agents** (milk/Ca²⁺ chelates **tetracycline/FQs**; **fatty meal** boosts griseofulvin/lumefantrine!), **P-gp efflux pump**, **GI disease/malabsorption**.",
      },
    ],
  },
  {
    slug: "barbiturates-v-s-bzd-difference",
    estimatedMinutes: 25,
    summary: "3★ CNS comparison table: Barbiturates vs Benzodiazepines (GABA-A Cl- duration vs frequency, TI/overdose lethality, Flumazenil, CYP induction, sleep architecture).",
    sections: [
      {
        heading: "1. Complete Barbiturates vs Benzodiazepines Table",
        contentMd:
          "| Parameter | Barbiturates (Phenobarbitone, Thiopentone) | Benzodiazepines (Diazepam, Lorazepam) |\n| :--- | :--- | :--- |\n| **GABA-A Cl⁻ Channel Effect** | **↑ DURATION** of opening (direct agonist at high dose!) | **↑ FREQUENCY** of opening (*needs GABA!*) |\n| **Therapeutic Index / Safety** | **LOW — lethal respiratory depression!** | **HIGH — ceiling effect (safe alone!)** |\n| **Specific Antidote** | **NONE** (alkalinise urine for phenobarbitone!) | **Flumazenil** (competitive!) |\n| **CYP450 Enzymes** | **Potent INDUCER** (CI in **porphyria!**) | Minimal / none |\n| **Dependence / Hangover** | **Severe!** | Lower (still avoid >2–4 wks) |",
      },
    ],
  },
  {
    slug: "dextromethorphan-is-superior-to-codeine",
    estimatedMinutes: 15,
    summary: "3★ Respiratory Pharmacology short essay listing 5 reasons Dextromethorphan is preferred over Codeine for dry non-productive cough.",
    sections: [
      {
        heading: "1. Five Reasons Dextromethorphan > Codeine",
        contentMd:
          "1. **Zero/minimal addiction, euphoria, or abuse liability** (synthetic D-isomer — no µ-opioid binding!).\n2. **No constipation** (unlike codeine).\n3. **Minimal respiratory depression** at antitussive doses.\n4. **No mucociliary stasis / minimal drowsiness**.\n5. **Equipotent cough suppression**! *(Trap: **Avoid Dextromethorphan + MAOIs/SSRIs** → Serotonin Syndrome!)*",
      },
    ],
  },
  {
    slug: "insulin-analogues-ultra-short-short-interm-long",
    estimatedMinutes: 25,
    summary: "3★ Endocrine essay classifying ALL Insulin Preparations (Rapid, Short Regular, Intermediate NPH, Long Glargine/Degludec/Detemir) with onset, peak, duration, and IV emergency rule.",
    sections: [
      {
        heading: "1. Complete Insulin Kinetics Table",
        contentMd:
          "| Category | Preparations | Onset | Peak | Duration | Key Clinical Note |\n| :--- | :--- | :---: | :---: | :---: | :--- |\n| **Ultra-Short (Rapid)** | **Lispro, Aspart, Glulisine** | **5–15 min** | 1–2 hr | 3–5 hr | Give **right before/with meal!** (Best post-prandial!) |\n| **Short-Acting** | **Regular (Crystalline) Insulin** | 30–60 min | 2–4 hr | 5–8 hr | **ONLY standard insulin given IV** (DKA/hyperkalaemia!) |\n| **Intermediate** | **NPH (Isophane)** | 1–2 hr | 4–10 hr | 12–18 hr | **Cloudy suspension** (protamine!) — roll gently! |\n| **Long-Acting (Peakless Basal!)** | **Glargine, Detemir, Degludec** | 1–2 hr | **NO PEAK!** | **24–42 hr** | **NEVER mix in same syringe w/ other insulins!** Lowest nocturnal hypo! |",
      },
    ],
  },
  {
    slug: "macrolides-uses-adr",
    estimatedMinutes: 20,
    summary: "3★ Antimicrobial essay on Macrolides (Erythromycin, Clarithromycin, Azithromycin): 50S MOA, atypical respiratory/STI uses, motilin/QT/CYP3A4 ADRs, and Azithromycin advantages.",
    sections: [
      {
        heading: "1. MOA, Spectrum & ADRs ('MACRO')",
        contentMd:
          "**MOA:** Bind **50S ribosome** → block **translocation** (bacteriostatic; *Mycoplasma, Chlamydia, Legionella, Pertussis, Campylobacter, GAS in penicillin-allergic!*).\n- **Azithromycin Advantages:** **Once-daily × 3–5 days**, **acid-stable**, **ZERO CYP3A4 inhibition**, massive tissue/macrophage concentration, minimal GI cramps!\n- **Signature ADRs:** **GI motilin agonist cramps** (Erythromycin!), **QT prolongation (torsades!)**, **cholestatic jaundice** (estolate salt!), **CYP3A4 inhibition** (Erythro/Clarithro raise warfarin/statins/theophylline!).",
      },
    ],
  },
  {
    slug: "sulphamethoxazole-trimethoprim-cotrimoxazole",
    estimatedMinutes: 20,
    summary: "3★ Antimicrobial essay on Cotrimoxazole (5:1 Sulfamethoxazole:Trimethoprim): sequential folate blockade, bactericidal synergy, PJP/Nocardia/MRSA uses, and ADRs.",
    sections: [
      {
        heading: "1. Sequential Folate Blockade & Indications",
        contentMd:
          "Fixed **5:1 ratio** (**achieves optimal 20:1 plasma concentration!**): **Sulfamethoxazole** blocks **DHPS (PABA → DHF)** + **Trimethoprim** blocks **DHFR (DHF → THF)** → **sequential bactericidal synergism!**\n- **Key Uses:** ***Pneumocystis jirovecii* pneumonia (PJP — treatment + prophylaxis!)**, ***Toxoplasma*** prophylaxis, ***Nocardia***, community **MRSA**, **UTI / prostatitis**, typhoid (sensitive), *Stenotrophomonas*.\n- **ADRs:** **SJS/TEN**, **megaloblastic anaemia/cytopenia** (rescue w/ folinic acid!), **hyperkalaemia**, kernicterus (CI near term!), **G6PD haemolysis**, crystalluria.",
      },
    ],
  },
  {
    slug: "therapeutic-index-window-tdm",
    estimatedMinutes: 20,
    summary: "3★ General Pharmacology essay defining Therapeutic Index (TD50/ED50), Therapeutic Window, and Therapeutic Drug Monitoring (TDM) indications + classic drug list.",
    sections: [
      {
        heading: "1. Definitions & Drugs Requiring TDM",
        contentMd:
          "- **Therapeutic Index (TI):** **`LD₅₀ / ED₅₀`** (animals) or **`TD₅₀ / ED₅₀`** (humans). *High TI = wide safety margin (Penicillin, Diazepam); Low TI = narrow margin!*\n- **Therapeutic Window:** Plasma concentration range between **Minimum Effective Concentration (MEC)** and **Minimum Toxic Concentration (MTC)**.\n- **Classic Narrow-TI Drugs Requiring TDM:** **Digoxin, Lithium, Phenytoin, Carbamazepine, Warfarin (INR), Theophylline, Vancomycin, Aminoglycosides (Gentamicin/Amikacin), Cyclosporine/Tacrolimus, Methotrexate!**",
      },
    ],
  },
  {
    slug: "classification-of-antihypertensives",
    estimatedMinutes: 25,
    summary: "3★ CVS essay classifying ALL Antihypertensive classes (1st-line ABCD + adjuncts + pregnancy/emergency choices).",
    sections: [
      {
        heading: "1. Complete Classification & Compelling Choices",
        contentMd:
          "- **First-Line ('A-B-C-D' — except β for isolated elderly!):** (1) **ACE Inhibitors** (Enalapril, Ramipril), (2) **ARBs** (Telmisartan, Losartan), (3) **CCBs** (Amlodipine), (4) **Thiazide / Thiazide-like Diuretics** (Chlorthalidone, Indapamide, HCTZ).\n- **Second-Line / Adjuncts:** **β-Blockers**, **α₁-Blockers** (Prazosin), **Central α₂-Agonists** (Clonidine, **Methyldopa**), **Direct Vasodilators** (**Hydralazine, Minoxidil, Na Nitroprusside!**), **MRAs** (Spironolactone — resistant HTN!).\n- **Pregnancy:** **Labetalol, Nifedipine, Methyldopa** (*CI: ACEi/ARB!*). **HTN Emergency:** **IV Labetalol, Nicardipine, Nitroprusside, Esmolol**.",
      },
    ],
  },
  {
    slug: "drugs-for-prophylaxis-of-migraine",
    estimatedMinutes: 15,
    summary: "3★ Autocoids essay listing Migraine Prophylaxis classes: β-blockers, Topiramate/Valproate, Amitriptyline, Flunarizine, and CGRP mAbs.",
    sections: [
      {
        heading: "1. Key Prophylactic Drug Classes (Given Daily — NOT Acute!)",
        contentMd:
          "Indicated when **≥3–4 disabling attacks/month**:\n1. **β-Blockers (1st-line!):** **Propranolol, Metoprolol**.\n2. **Antiepileptics:** **Topiramate** (weight loss, stones!), **Sodium Valproate** *(CI pregnancy!)*.\n3. **TCAs:** **Amitriptyline** (great if comorbid insomnia/tension headache!).\n4. **CCB:** **Flunarizine** (weight gain, depression/parkinsonism in elderly).\n5. **Newer Targeted:** **Anti-CGRP monoclonal antibodies (Erenumab, Fremanezumab)**, **ARBs (Candesartan)**.",
      },
    ],
  },
  {
    slug: "dmards",
    estimatedMinutes: 25,
    summary: "3★ Autocoids/Immuno essay on DMARDs for Rheumatoid Arthritis: csDMARDs (Methotrexate 1st-line!, HCQ, Sulfasalazine, Leflunomide) vs Biologics (TNF-α/IL-6 blockers) and TB screening.",
    sections: [
      {
        heading: "1. Classification, Anchor Drug & Biologic Safety",
        contentMd:
          "- **Conventional Synthetic (csDMARDs):** **Methotrexate (ANCHOR 1st-Line — give weekly + Folic Acid!)**, **Sulfasalazine**, **Hydroxychloroquine (safe in pregnancy! — retinal toxicity)**, **Leflunomide**.\n- **Biologic DMARDs (bDMARDs):** **TNF-α inhibitors** (**Etanercept, Infliximab, Adalimumab**), **IL-6R** (Tocilizumab), **anti-CD20** (Rituximab), **T-cell co-stim** (Abatacept).\n- **Targeted Synthetic (tsDMARDs):** **JAK inhibitors** (Tofacitinib, Baricitinib).\n- **CRITICAL SAFETY:** **ALWAYS screen for LATENT TB (IGRA / Mantoux + CXR) & HBV before starting TNF-α blockers** (severe TB reactivation risk!) · **Methotrexate CI in pregnancy!**",
      },
    ],
  },
  {
    slug: "loop-diuretics-moa-use-adr",
    estimatedMinutes: 25,
    summary: "3★ Renal/CVS essay on Loop Diuretics (Furosemide, Torsemide, Bumetanide, Ethacrynic acid): TAL NKCC2 blockade, pulmonary oedema/AKI uses, and 'OH DANG' ADRs.",
    sections: [
      {
        heading: "1. High-Ceiling MOA, Indications & 'OH DANG' ADRs",
        contentMd:
          "**MOA:** Inhibit **Na⁺/K⁺/2Cl⁻ cotransporter (NKCC2)** in the **Thick Ascending Limb (TAL)** of Loop of Henle (**blocks ~25% filtered Na⁺ — MOST efficacious diuretics!**). Also **dilates capacitance veins** rapidly via **prostaglandins** (*blocked by NSAIDs!*). **Increases Ca²⁺ & Mg²⁺ excretion** (*'Loops Lose Calcium!'*).\n- **Uses:** **Acute pulmonary oedema / CHF congestion**, **CKD/nephrotic/cirrhotic oedema** (*works even at eGFR <30!*), **hypercalcaemia** (w/ IV NS), hyperkalaemia, resistant HTN.\n- **ADRs ('OH DANG'):** **O**totoxicity (**worst w/ Ethacrynic acid!**), **H**ypokalaemia/Hypocalcaemia/Hypomagnesaemia/Metabolic **alkalosis**, **D**ehydration, **A**llergy (**sulfa — *use Ethacrynic acid if severe sulfa allergy!***), **N**ephritis, **G**out (hyperuricaemia!).",
      },
    ],
  },
  {
    slug: "isoniazid-rifampicin-moa-use-adr",
    estimatedMinutes: 30,
    summary: "3★ Anti-TB essay comparing Isoniazid (INH) vs Rifampicin: MOA, resistance gene, bactericidal niches, CYP450/orange fluid/neuropathy ADRs, and Pyridoxine rule.",
    sections: [
      {
        heading: "1. Isoniazid (H) vs Rifampicin (R) Master Table",
        contentMd:
          "| Feature | Isoniazid (INH) | Rifampicin (R) |\n| :--- | :--- | :--- |\n| **MOA** | Inhibits **mycolic acid synthesis** (prodrug activated by ***katG*!**) | Inhibits bacterial **DNA-dependent RNA polymerase (*rpoB*!)** |\n| **Resistance Gene** | ***katG* / *inhA* mutation** | ***rpoB* mutation** (detected by **CBNAAT/GeneXpert!**) |\n| **Key Niche** | Fastest early kill (rapidly dividing bacilli!) | **Best sterilising drug** (kills dormant persisters!) |\n| **Signature ADRs** | **Hepatotoxicity**, **Peripheral Neuropathy (give Pyridoxine B₆!)**, **drug-induced lupus**, sideroblastic anaemia, **CYP inhibitor** | **Hepatotoxicity**, **ORANGE-RED urine/tears/sweat** (harmless!), **POTENT CYP450 INDUCER** (OCP/warfarin/ART failure!), flu-like syndrome, thrombocytopenia! |",
      },
    ],
  },
  {
    slug: "heparin-moa-drugs-use-s-e-antidote",
    estimatedMinutes: 25,
    summary: "3★ Blood essay comparing Unfractionated Heparin (UFH) vs LMWH (Enoxaparin) vs Fondaparinux: AT-III MOA, aPTT vs Anti-Xa, HIT, pregnancy safety, and Protamine antidote.",
    sections: [
      {
        heading: "1. UFH vs LMWH Comparison Table",
        contentMd:
          "| Feature | Unfractionated Heparin (UFH) | LMWH (Enoxaparin) |\n| :--- | :--- | :--- |\n| **MOA (via AT-III)** | Inhibits **BOTH Factor Xa AND IIa (Thrombin)** | Mainly **Factor Xa** (too short to bridge IIa!) |\n| **Monitoring** | **aPTT** (routine!) | Usually **none** (**Anti-Xa** if severe CKD/obesity) |\n| **Renal Failure (CKD)** | **SAFE** (RES clearance!) | **Accumulates** (adjust/avoid!) |\n| **HIT & Osteoporosis** | **Higher risk** (HIT Type II!) | **Much lower** |\n| **Antidote** | **Protamine sulfate (100% reversal!)** | Protamine (**~60% partial!**) |\n- **Pregnancy:** **BOTH safe!** (**DO NOT cross placenta** — unlike Warfarin!). **Fondaparinux:** pure Xa, zero HIT!",
      },
    ],
  },
  {
    slug: "anti-emetic-agents",
    estimatedMinutes: 25,
    summary: "3★ GIT essay classifying Antiemetics by receptor pathway (5-HT₃, D₂, H₁, M₁, NK-1, Cannabinoids) with exact clinical indication pairing.",
    sections: [
      {
        heading: "1. Indication-Matched Antiemetic Table",
        contentMd:
          "| Receptor Class | Prototypes | Best Clinical Indication |\n| :--- | :--- | :--- |\n| **5-HT₃ Antagonists** | **Ondansetron, Palonosetron** | **Chemo-induced (CINV), post-op (PONV), radiation** *(ADR: QT↑, headache, constipation!)* |\n| **NK-1 Antagonists** | **Aprepitant, Fosaprepitant** | **Delayed CINV** (w/ 5-HT₃ + dexamethasone!) |\n| **D₂ Prokinetic / Antagonists** | **Metoclopramide**, **Domperidone** | **Gastroparesis, migraine stasis** (*Metoclopramide crosses BBB → **EPS!**; Domperidone does NOT!*) |\n| **Anticholinergics (M₁)** | **Scopolamine (Hyoscine) patch** | **Motion sickness!** |\n| **Antihistamines (H₁)** | **Doxylamine (+ Vit B₆!)**, Promethazine, Cyclizine | **Pregnancy nausea/vomiting (1st-line!)**, vertigo/motion |",
      },
    ],
  },
  {
    slug: "warfarin-moa-use-s-e-d-i-antidote",
    estimatedMinutes: 30,
    summary: "3★ Blood essay on Warfarin: VKORC1 inhibition (II, VII, IX, X, C, S), INR monitoring, skin necrosis/teratogenicity, major drug interactions, and Vitamin K/PCC reversal.",
    sections: [
      {
        heading: "1. MOA, Monitoring & Reversal",
        contentMd:
          "**MOA:** Inhibits **Vitamin K Epoxide Reductase (VKORC1)** → blocks γ-carboxylation of Factors **II, VII, IX, X** AND natural anticoagulants **Protein C & S**! (**3–5 day lag** — **bridge with Heparin** initially because short-t½ **Protein C** drops FIRST causing transient **hypercoagulability / warfarin skin necrosis!**).\n- **Monitoring:** **PT / INR** (Target **2.0–3.0** for DVT/PE/AF; **2.5–3.5** mechanical mitral valve!).\n- **Reversal (Bleed):** Minor ↑ INR → hold/oral Vit K. **Major / Life-Threatening Bleed:** **4-Factor PCC (fastest!) + IV Vitamin K₁** (FFP if PCC unavailable!).\n- **Pregnancy:** **STRICTLY TERATOGENIC** (nasal hypoplasia, stippled epiphyses — **use LMWH/UFH!**).\n- **Key Interactions:** **↑ INR (bleed):** Amiodarone, Metronidazole, Fluconazole, Cotrimoxazole, Aspirin/NSAIDs. **↓ INR (clot):** Rifampicin, Carbamazepine, Phenytoin, Vit K leafy greens.",
      },
    ],
  },
];
