import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_PHARMACOLOGY_4STAR: DeepTopicUpgrade[] = [
  {
    slug: "fluoroquinolones-classification-moa-uses-adr",
    estimatedMinutes: 30,
    summary:
      "4★ Antimicrobial essay on Fluoroquinolones (Ciprofloxacin, Levofloxacin, Moxifloxacin): generation classification, DNA gyrase/Topo IV MOA, clinical uses, signature ADRs (tendonitis, QT↑, cartilage), and divalent cation interaction.",
    sections: [
      {
        heading: "1. Classification by Generation & Dual MOA",
        contentMd:
          "- **1st Gen (Narrow, UTI):** Nalidixic acid *(non-fluorinated)*.\n- **2nd Gen (Gram− + *Pseudomonas*):** **Ciprofloxacin** (best oral anti-Pseudomonas!), **Ofloxacin**, Norfloxacin.\n- **3rd Gen ('Respiratory' FQs — *S. pneumoniae* + atypicals!):** **Levofloxacin** (L-isomer of ofloxacin!).\n- **4th Gen (Anaerobes + Resp):** **Moxifloxacin** (*hepatic clearance — NOT for UTI!*).\n\n**MOA (Bactericidal, Concentration-Dependent):** Inhibit **DNA gyrase (Topoisomerase II)** in Gram-negatives and **Topoisomerase IV** in Gram-positives → lethal double-stranded DNA breaks!",
      },
      {
        heading: "2. Major Uses, ADRs & Critical Interactions",
        contentMd:
          "- **Uses:** Complicated UTI/pyelonephritis, *Pseudomonas* infections (Cipro), CAP/respiratory (Levo/Moxi), MDR-TB (**Group A!**), anthrax/plague, travellers' diarrhoea, prostatitis.\n- **Signature ADRs:** **Cartilage/arthropathy damage → AVOID in children <18 yrs & pregnancy!**, **Achilles tendonitis / tendon rupture** (worse w/ steroids/elderly!), **QT prolongation**, **CNS seizures/confusion** (worse w/ NSAIDs/theophylline!), phototoxicity, peripheral neuropathy, dysglycaemia.\n- **Key Interaction:** **Antacids / Ca²⁺ / Fe²⁺ / Mg²⁺ / Al³⁺ / Zn²⁺** chelate FQs in gut → drop absorption markedly! (Separate ≥2 hrs!)",
      },
    ],
  },
  {
    slug: "bisphosphonates-uses-moa-adr-precautions",
    estimatedMinutes: 25,
    summary:
      "4★ Endocrine essay on Bisphosphonates (Alendronate, Risedronate, Zoledronic acid): osteoclast apoptosis MOA, osteoporosis/hypercalcaemia uses, pill oesophagitis & ONJ ADRs, and strict morning dosing rules.",
    sections: [
      {
        heading: "1. Classification & Mechanism of Action",
        contentMd:
          "**Prototypes:** Oral — **Alendronate, Risedronate, Ibandronate**; IV — **Zoledronic acid, Pamidronate**.\n**MOA:** Synthetic **pyrophosphate (P–C–P) analogues** bind avidly to bone **hydroxyapatite**. During resorption, osteoclasts engulf them → **nitrogen-containing bisphosphonates inhibit farnesyl pyrophosphate synthase** → disrupts osteoclast cytoskeleton & triggers **osteoclast apoptosis** → halts bone resorption! *(Remain incorporated in bone for years!)*",
      },
      {
        heading: "2. Indications, ADRs & Strict Administration Precautions",
        contentMd:
          "- **Uses:** **Post-menopausal & glucocorticoid-induced osteoporosis (1st-line!)**, **Paget's disease of bone**, **malignancy-associated hypercalcaemia** & bone metastases (IV Zoledronate!).\n- **ADRs:** **Severe erosive oesophagitis / ulceration** (most common oral!), **Osteonecrosis of the Jaw (ONJ)** (especially IV + dental extraction!), **atypical subtrochanteric femur fracture** (>5 yrs continuous!), acute flu-like reaction (IV), hypocalcaemia.\n- **Mandatory Oral Dosing Rules:** Take **empty stomach first thing in morning** with a **full glass of plain water**; **stay strictly UPRIGHT ≥30 minutes**; NO food/calcium/other pills during that window!",
      },
    ],
  },
  {
    slug: "pre-anesthetic-medication",
    estimatedMinutes: 25,
    summary:
      "4★ CNS essay outlining the 6 objectives of Pre-Anaesthetic Medication and prototype drugs (Benzodiazepines, Anticholinergics, Opioids, Antiemetics/PPIs, α₂-agonists).",
    sections: [
      {
        heading: "1. Objectives & Drug Classes Table",
        contentMd:
          "| Objective | Prototype Drugs | Key Benefit / Precaution |\n| :--- | :--- | :--- |\n| **Anxiolysis & Amnesia** | **Midazolam, Lorazepam, Diazepam** | Smooth induction, anterograde amnesia, ↓ anaesthetic dose |\n| **↓ Secretions & Vagolytic** | **Glycopyrrolate** (preferred!), Atropine | **Glycopyrrolate does NOT cross BBB** (zero delirium/sedation, less tachycardia!) |\n| **Analgesia** | **Fentanyl, Morphine** | Controls pre-op pain & blunts laryngoscopy surge |\n| **Antiemetic & Aspiration Prophylaxis** | **Ondansetron, Metoclopramide, Pantoprazole / Famotidine** | ↑ gastric pH & emptying (Mendelson acid aspiration prevention!) |\n| **Sympatholysis / Sedation** | **Dexmedetomidine / Clonidine** | Attenuates intubation pressor response without respiratory depression |",
      },
    ],
  },
  {
    slug: "l-dopa-moa-s-e",
    estimatedMinutes: 25,
    summary:
      "4★ CNS essay on Levodopa (L-DOPA) in Parkinson's disease: BBB transport, peripheral DDC problem, therapeutic actions, motor complications (wearing-off, on-off, dyskinesia), and key ADRs/vitamin B6 interaction.",
    sections: [
      {
        heading: "1. Mechanism of Action & Pharmacokinetics",
        contentMd:
          "Dopamine itself **cannot cross the Blood-Brain Barrier (BBB)**. **Levodopa** crosses the BBB via the **L-neutral amino acid transporter** (competes with **high-protein meals!**) → converted inside surviving nigrostriatal neurons by **DOPA decarboxylase (DDC)** → **Dopamine** → restores D₂/D₁ balance against striatal ACh! *(Always combined with **Carbidopa / Benserazide** to block peripheral conversion!)*",
      },
      {
        heading: "2. Major Adverse Effects & Motor Complications",
        contentMd:
          "- **Early Peripheral ADRs (reduced by Carbidopa):** Nausea/vomiting (CTZ stimulation), **orthostatic hypotension**, cardiac arrhythmias (β₁).\n- **CNS ADRs:** **Psychosis / visual hallucinations / vivid nightmares**, confusion, impulse-control disorders.\n- **Long-Term Motor Complications (3–5 yrs!):** **Dyskinesias** (choreiform peak-dose movements!), **'wearing-off' (end-of-dose akinesia)**, and unpredictable **'on-off' fluctuations** ('freezing'!).\n- **Traps:** **Vitamin B₆ (pyridoxine)** speeds peripheral breakdown of plain L-DOPA (*not significant with Carbidopa!*); **CI with non-selective MAO inhibitors** (hypertensive crisis!) & narrow-angle glaucoma.",
      },
    ],
  },
  {
    slug: "classification-of-anti-epileptics",
    estimatedMinutes: 30,
    summary:
      "4★ CNS essay classifying Anti-Epileptic Drugs (Na⁺ blockers, Ca²⁺ T-type blockers, GABA enhancers, Glutamate blockers, SV2A) with seizure-of-choice mapping.",
    sections: [
      {
        heading: "1. Classification by Mechanism of Action",
        contentMd:
          "| Mechanism | Prototype Drugs | Seizure of Choice |\n| :--- | :--- | :--- |\n| **Na⁺ Channel Blockers** | **Phenytoin, Carbamazepine, Lamotrigine**, Oxcarbazepine | **Focal (partial)** & GTCS (**Carbamazepine: trigeminal neuralgia!**) |\n| **T-Type Ca²⁺ Channel Blockers** | **Ethosuximide**, **Valproate** | **Absence seizures (Ethosuximide DOC!)** |\n| **GABA-A Enhancers / Inhibitors** | **Benzodiazepines (Lorazepam/Diazepam)**, Phenobarbitone, **Vigabatrin** (GABA-T), Tiagabine | **Status Epilepticus (IV Lorazepam 1st-line!)** |\n| **Broad-Spectrum Multi-Mechanism** | **Sodium Valproate** (Na⁺ + T-Ca²⁺ + GABA↑), **Levetiracetam (SV2A!)**, Topiramate | **GTCS, Juvenile Myoclonic Epilepsy, Lennox-Gastaut** (**Valproate: CI in pregnancy!**) |",
      },
      {
        heading: "2. Quick Exam Choice Rules",
        contentMd:
          "- **Status Epilepticus:** **IV Lorazepam** → **IV Fosphenytoin / Levetiracetam / Valproate** → Propofol/Midazolam.\n- **Pregnancy:** **Lamotrigine or Levetiracetam** (safest!); **STRICTLY AVOID Valproate** (neural tube defects, ↓ IQ!).\n- **Classic Tricky Interaction:** Carbamazepine/Phenytoin/Phenobarbitone are potent **CYP inducers** (OCP/warfarin failure!); **Valproate is a potent CYP inhibitor!**",
      },
    ],
  },
  {
    slug: "anti-typhoid-drugs-with-doses",
    estimatedMinutes: 25,
    summary:
      "4★ Antimicrobial essay on Enteric Fever (Typhoid) pharmacotherapy: Ceftriaxone, Azithromycin, Fluoroquinolones (susceptible only), Cefixime, chronic carrier eradication, and educational dosing principles.",
    sections: [
      {
        heading: "1. Drug Selection & Educational Adult Dosing Principles",
        contentMd:
          "| Scenario | First-Line Agent | Educational Dose & Duration Note |\n| :--- | :--- | :--- |\n| **Severe / Hospitalised (MDR / Empiric)** | **IV Ceftriaxone** | 2 g IV OD (or 1–2 g q12h) × 10–14 days *(check XDR resistance!)* |\n| **Uncomplicated Outpatient (FQ-Resistant)** | **Oral Azithromycin** | 1 g Day 1, then 500 mg OD (or 500 mg–1 g/d) × 7 days (concentrates inside macrophages!) |\n| **Oral Step-Down** | **Cefixime** | 200 mg PO BD × 10–14 days |\n| **Confirmed FQ-Susceptible Only** | Ciprofloxacin | 500 mg PO BD × 7–10 days |\n| **Chronic Gallbladder Carriers** | **Ciprofloxacin** (or Amoxicillin/Cotrimoxazole) | Prolonged **4–6 week** course ± cholecystectomy if gallstones! |\n\n> *Educational disclaimer: Verify local antibiogram and current Indian national guidelines before clinical prescribing (rising **XDR *S. Typhi*** may need Meropenem/Azithromycin!).*",
      },
    ],
  },
  {
    slug: "adr-of-anti-psychotics-eps",
    estimatedMinutes: 30,
    summary:
      "4★ CNS essay on Extrapyramidal Symptoms (EPS) of Antipsychotics: all 4 time-ordered syndromes (Dystonia, Akathisia, Parkinsonism, Tardive Dyskinesia), NMS emergency, and exact drug antidotes.",
    sections: [
      {
        heading: "1. Timeline of Extrapyramidal Symptoms (Nigrostriatal D₂ Block)",
        contentMd:
          "| EPS Syndrome | Onset Timeline | Clinical Presentation | Specific Management |\n| :--- | :--- | :--- | :--- |\n| **1. Acute Dystonia** | **Hours – Days** | Torticollis, **oculogyric crisis**, tongue protrusion, grimacing | **IM/IV Benztropine, Trihexyphenidyl, or Diphenhydramine!** |\n| **2. Akathisia** | **Days – Weeks** | Intense **inner restlessness** & urge to pace (most common!) | **Propranolol (DOC!)**, Benzodiazepine, ↓ dose |\n| **3. Drug-Induced Parkinsonism** | **Weeks – Months** | Bradykinesia, rigidity, pill-rolling tremor (reversible!) | **Trihexyphenidyl / Benztropine** (*NOT L-DOPA — worsens psychosis!*) |\n| **4. Tardive Dyskinesia** | **Months – Years** | **Lip-smacking, tongue rolling, chewing** (D₂ upregulation!) | **Switch to Clozapine/Quetiapine**, **Valbenazine (VMAT2i)** |\n\n- **Neuroleptic Malignant Syndrome (NMS — FATAL!):** **Lead-pipe rigidity + Hyperthermia + Autonomic instability + ↑↑ CK** → stop drug immediately + **Dantrolene / Bromocriptine** + ICU cooling!",
      },
    ],
  },
  {
    slug: "morphine-pharmacological-action-use-adr-c-i",
    estimatedMinutes: 30,
    summary:
      "4★ CNS essay on Morphine: µ/κ/δ opioid receptor MOA, organ-system actions, therapeutic uses, classic overdose triad (Naloxone), tolerance exceptions, and absolute contraindications.",
    sections: [
      {
        heading: "1. Mechanism & Major Pharmacological Actions",
        contentMd:
          "Acts as a **µ-opioid (MOP) agonist** (Gᵢ-coupled → ↓ cAMP, opens **K⁺ channels [hyperpolarisation]**, closes presynaptic **Ca²⁺ channels** → ↓ Substance P/glutamate!).\n- **CNS:** **Profound analgesia** (supraspinal + spinal!), euphoria, sedation, **respiratory depression** (↓ CO₂ sensitivity!), **pinpoint pupils (miosis — NO tolerance!)**, cough suppression, emesis (CTZ).\n- **GIT & GU:** **Severe constipation (NO tolerance!)**, **Oddi sphincter spasm** (biliary colic trap!), urinary retention.\n- **CVS:** Mild vasodilation, histamine release (hypotension/bronchospasm/pruritus!).",
      },
      {
        heading: "2. Uses, Toxicity Triad & Contraindications",
        contentMd:
          "- **Uses:** Severe acute/chronic cancer pain, **acute pulmonary oedema / LVF** (↓ preload/anxiety!), acute MI analgesia, epidural/intrathecal analgesia.\n- **Acute Toxicity Triad:** **Coma + Pinpoint Pupils + Severe Respiratory Depression** → **IV Naloxone** (short t½ — repeat doses needed!).\n- **Contraindications:** **Head injury / raised ICP** (CO₂ retention → cerebral vasodilation ↑↑ ICP & masks pupil signs!), **Bronchial asthma/COPD**, undiagnosed acute abdomen, hypothyroidism, MAOIs, biliary colic.",
      },
    ],
  },
  {
    slug: "pharmacotherapy-of-insomnia",
    estimatedMinutes: 25,
    summary:
      "4★ CNS essay on Insomnia pharmacotherapy: sleep hygiene first, Benzodiazepines vs Z-drugs (Zolpidem), Melatonin agonists (Ramelteon), Dual Orexin Antagonists (Suvorexant), and rebound insomnia precautions.",
    sections: [
      {
        heading: "1. Stepwise Management & Drug Classes",
        contentMd:
          "Always initiate **non-pharmacological CBT-I / Sleep Hygiene** FIRST before short-term hypnotic drugs (<2–4 weeks!).\n| Class | Prototype Drugs | Mechanism & Key Note |\n| :--- | :--- | :--- |\n| **Z-Drugs (Preferred Short-Term!)** | **Zolpidem, Zaleplon, Eszopiclone** | Selective **GABA-A α₁ subunit** → less muscle relaxant/tolerance/REM distortion; *sleep-walking/complex sleep behaviour warning!* |\n| **Benzodiazepines** | **Temazepam, Lorazepam, Nitrazepam** | Non-selective GABA-A; **suppress N3 slow-wave & REM sleep**; dependence & falls in elderly |\n| **Melatonin Agonists** | **Ramelteon, Tasimelteon** | MT₁/MT₂ agonist; **zero abuse/dependence!** Best for sleep-onset / circadian rhythm |\n| **Dual Orexin Receptor Antagonists** | **Suvorexant, Lemborexant** | Block wake-promoting orexin OX1R/OX2R; preserves natural sleep architecture |",
      },
    ],
  },
  {
    slug: "pharmacotherapy-of-myasthenia-gravis",
    estimatedMinutes: 25,
    summary:
      "4★ ANS essay on Myasthenia Gravis treatment: Pyridostigmine symptomatic therapy, Edrophonium diagnostic test, Myasthenic vs Cholinergic crisis differentiation, and immunotherapy/thymectomy.",
    sections: [
      {
        heading: "1. Core Drugs & Crisis Differentiation",
        contentMd:
          "- **Diagnosis (Tensilon Test):** Ultra-short IV **Edrophonium** (2–10 min) → dramatic transient strength recovery in MG (differentiates **Myasthenic crisis [improves!]** from **Cholinergic crisis [worsens!]**).\n- **1st-Line Symptomatic Therapy:** Oral **Pyridostigmine** (preferred over Neostigmine — longer duration, less muscarinic cramps!).\n- **Disease-Modifying Immunotherapy:** **Prednisolone** (watch initial transient dip!), **Azathioprine / Mycophenolate**, **Thymectomy** (thymoma/early-onset AChR+!), and **Plasma Exchange / IVIG** for acute crisis.\n- **Drugs Worsening MG (AVOID!):** **Aminoglycosides, Fluoroquinolones, β-blockers, MgSO₄, D-penicillamine, Botulinum toxin, Procainamide**.",
      },
    ],
  },
  {
    slug: "microsomal-enzyme-induction",
    estimatedMinutes: 25,
    summary:
      "4★ General Pharmacology essay on CYP450 Microsomal Enzyme Induction: mechanism (gene transcription over days), major inducers ('CRAP GPS'), clinical consequences, and therapeutic uses.",
    sections: [
      {
        heading: "1. Mechanism, Inducers ('CRAP GPS') & Clinical Impact",
        contentMd:
          "Lipophilic drugs bind nuclear receptors (**CAR / PXR / AhR**) → increase transcription/synthesis of hepatic **CYP450 enzymes** (takes **days–2 weeks** to peak; persists after stopping!).\n- **Major Inducers:** **C**arbamazepine, **R**ifampicin (*most potent!*), **A**lcohol (chronic!), **P**henytoin, **G**riseofulvin, **P**henobarbitone, **S**moking (CYP1A2!) + St John's wort.\n- **Consequences:** (1) **Therapeutic failure** of **OCPs, Warfarin, Cyclosporine, Antiretrovirals**; (2) **Tolerance** (auto-induction by carbamazepine!); (3) **↑ Toxic metabolites** (chronic alcohol + paracetamol → NAPQI hepatotoxicity!); (4) Osteomalacia (phenytoin degrades Vit D!).\n- **Therapeutic Use:** **Phenobarbitone** induces glucuronosyltransferase to treat **neonatal jaundice / Crigler-Najjar Type II**!",
      },
    ],
  },
  {
    slug: "types-of-receptors",
    estimatedMinutes: 25,
    summary:
      "4★ General Pharmacology essay classifying the 4 major Drug Receptor Superfamilies (Ionotropic, GPCR, Enzyme-linked/RTK, Nuclear/Intracellular) with signal speed and prototype examples.",
    sections: [
      {
        heading: "1. Master 4-Family Drug Receptor Table",
        contentMd:
          "| Superfamily | Signal Time | Coupling / Second Messenger | Classic Examples |\n| :--- | :--- | :--- | :--- |\n| **1. Ligand-Gated Ion Channels (Ionotropic)** | **Milliseconds** | Direct Na⁺/K⁺/Ca²⁺/Cl⁻ pore | **Nicotinic (N_M/N_N), GABA-A (Cl⁻), NMDA, 5-HT₃** |\n| **2. G-Protein Coupled (GPCR / Metabotropic)** | **Seconds – Min** | **Gₛ (↑ cAMP), Gᵢ (↓ cAMP), G_q (IP₃/DAG/Ca²⁺)** | **Adrenergic (α₁=G_q, α₂=Gᵢ, β=Gₛ), Muscarinic, Histamine, Opioid** |\n| **3. Enzyme-Linked (RTK / JAK-STAT / GC)** | **Minutes – Hours** | Tyrosine kinase / JAK-STAT phosphorylation | **Insulin, EGF/VEGF, Cytokines, Erythropoietin, ANP (GC)** |\n| **4. Intracellular / Nuclear** | **Hours – Days** | Direct gene transcription & protein synthesis | **Steroids, Thyroid (T₃/T₄), Vitamin D, Retinoids, PPAR-γ (TZDs)** |",
      },
    ],
  },
  {
    slug: "uses-of-non-catecholamines",
    estimatedMinutes: 20,
    summary:
      "4★ ANS essay on Non-Catecholamine Sympathomimetics (Ephedrine, Phenylephrine, Amphetamine, Salbutamol, Oxymetazoline): advantages over catecholamines and key clinical indications.",
    sections: [
      {
        heading: "1. Advantages Over Catecholamines & Major Clinical Uses",
        contentMd:
          "**3 Structural Advantages:** (1) **Oral effectiveness** (not destroyed by gut COMT/MAO!), (2) **Longer duration**, (3) **CNS penetration** (where lipophilic).\n- **Phenylephrine (α₁):** Nasal decongestant, **mydriatic (NO cycloplegia!)**, hypotension during spinal anaesthesia.\n- **Oxymetazoline / Xylometazoline (α₁/α₂):** Topical nasal decongestant (**limit ≤5 days** → rebound *rhinitis medicamentosa*!).\n- **Salbutamol / Terbutaline (β₂):** Bronchial asthma, **tocolytic** (preterm labour), **hyperkalaemia**.\n- **Ephedrine / Pseudoephedrine:** Spinal hypotension, decongestant.\n- **Amphetamine / Methylphenidate:** **ADHD**, narcolepsy (high abuse liability!).",
      },
    ],
  },
  {
    slug: "adverse-drug-reactions-types-prevention",
    estimatedMinutes: 25,
    summary:
      "4★ General Pharmacology essay classifying ADRs (Types A–E: Augmented, Bizarre, Chronic, Delayed, End-of-use), pharmacovigilance (PvPI), and practical prevention principles.",
    sections: [
      {
        heading: "1. Complete Rawlins–Thompson Classification (Types A–E)",
        contentMd:
          "| Type | Name | Dose-Dependent? | Classic Examples & Prevention |\n| :--- | :--- | :--- | :--- |\n| **Type A** | **Augmented (~80%)** | **YES (predictable)** | Insulin hypoglycaemia, warfarin bleeding, beta-blocker bradycardia → *adjust dose/TDM!* |\n| **Type B** | **Bizarre (~20%)** | **NO (unpredictable)** | Penicillin anaphylaxis, **G6PD haemolysis**, malignant hyperthermia → *history/stop forever!* |\n| **Type C** | **Chronic** | Cumulative | Steroid osteoporosis, analgesic nephropathy, chloroquine retinopathy |\n| **Type D** | **Delayed** | Time-dependent | **Teratogenesis (thalidomide, valproate)**, carcinogenesis |\n| **Type E** | **End-of-Use (Withdrawal)** | Stopping drug | **HPA adrenal crisis (steroids)**, rebound HTN (clonidine/β-blocker) → *taper slowly!* |",
      },
    ],
  },
  {
    slug: "pharmacotherapy-of-acute-migraine",
    estimatedMinutes: 25,
    summary:
      "4★ Autocoids essay on Acute Migraine abortive therapy: Mild (NSAIDs/Paracetamol + Metoclopramide) vs Moderate–Severe (Triptans [5-HT₁B/1D], Gepants, Ergotamine) and triptan contraindications.",
    sections: [
      {
        heading: "1. Stepwise Abortive Therapy & Triptan Mechanism",
        contentMd:
          "- **Mild–Moderate Attack:** **NSAIDs (Naproxen, Ibuprofen, Aspirin) / Paracetamol** + **Metoclopramide / Domperidone** (relieves nausea AND reverses gastric stasis!).\n- **Moderate–Severe Attack — Triptans (Sumatriptan, Rizatriptan — 1st-Line!):** Selective **5-HT₁B/1D agonists** → (1) **Constrict dilated meningeal vessels**, (2) **Block trigeminal CGRP/Substance P release**, (3) Inhibit brainstem pain nuclei.\n- **Ergotamine / DHE:** Less selective; severe nausea/vasospasm/**CI in pregnancy (oxytocic!)**.\n- **Newer Options:** **CGRP receptor antagonists ('Gepants' — Rimegepant)** & **Lasmiditan (5-HT₁F)** — safe in cardiovascular disease!\n- **CRITICAL TRIPTAN CONTRAINDICATIONS:** **IHD / coronary vasospasm / Prinzmetal angina, stroke/TIA, uncontrolled HTN**, hemiplegic/basilar migraine, **within 24 hrs of ergotamine**.",
      },
    ],
  },
  {
    slug: "thiazides-moa-use-adr",
    estimatedMinutes: 25,
    summary:
      "4★ Renal/CVS essay on Thiazide & Thiazide-like Diuretics (HCTZ, Chlorthalidone, Indapamide): DCT NCC blockade, antihypertensive & calcium-sparing effects, 4 Hypo/4 Hyper ADRs, and lithium interaction.",
    sections: [
      {
        heading: "1. MOA, Indications & Signature ADRs ('Hyper-GLUC')",
        contentMd:
          "**MOA:** Block **Na⁺/Cl⁻ cotransporter (NCC)** in the **early Distal Convoluted Tubule (DCT)** (low-ceiling, moderate natriuresis; *ineffective if eGFR <30 except Metolazone!*). Paradoxically **↑ Ca²⁺ reabsorption**!\n- **Uses:** **1st-line Hypertension** (Chlorthalidone/Indapamide preferred!), mild oedema/CHF, **idiopathic hypercalciuria (Ca²⁺ kidney stones!)**, **nephrogenic diabetes insipidus** (paradoxical!).\n- **Classic ADRs:** **4 Hypos:** Hypokalaemia, Hyponatraemia, Hypomagnesaemia, Hypotension (metabolic **alkalosis**!) · **4 Hypers ('Hyper-GLUC'):** **Hyper**glycaemia (↓ insulin!), **Hyper**lipidaemia, **Hyper**uricaemia (**gout!**), **Hyper**calcaemia! *(Avoid in sulfonamide allergy & severe gout.)*",
      },
    ],
  },
  {
    slug: "carbonic-anhydrase-inhibitors-moa-uses-adr",
    estimatedMinutes: 20,
    summary:
      "4★ Renal essay on Carbonic Anhydrase Inhibitors (Acetazolamide, Dorzolamide): PCT HCO₃⁻ diuresis, glaucoma/altitude sickness/metabolic alkalosis uses, and signature ADRs.",
    sections: [
      {
        heading: "1. MOA, Clinical Uses & ADRs",
        contentMd:
          "**MOA:** Reversible inhibition of luminal/cytosolic **Carbonic Anhydrase** in **Proximal Convoluted Tubule (PCT)** → blocks NaHCO₃ reabsorption → **self-limiting alkaline diuresis** + **normal-anion-gap hyperchloraemic metabolic acidosis!**\n- **Non-Diuretic Main Uses:** **Acute & chronic Glaucoma** (IV Acetazolamide / topical Dorzolamide), **Acute Mountain Sickness (altitude sickness!)**, **metabolic alkalosis**, **alkalinise urine** (uric acid/cystine stones), **idiopathic intracranial hypertension**, absence/epilepsy adjunct.\n- **ADRs:** Metabolic acidosis, **hypokalaemia**, **calcium phosphate renal stones** (alkaline urine!), **paraesthesias**, sulfa allergy, **hepatic encephalopathy (CI in cirrhosis — traps NH₄⁺!)**.",
      },
    ],
  },
  {
    slug: "aspirin-moa-pharmacological-actions-uses-doses-adr-d-i",
    estimatedMinutes: 30,
    summary:
      "4★ Autocoids essay on Aspirin (Acetylsalicylic Acid): irreversible COX acetylation, dose-dependent actions (antiplatelet vs analgesic vs anti-inflammatory), salicylism/Reye's syndrome, and key drug interactions.",
    sections: [
      {
        heading: "1. Unique Irreversible MOA & Dose-Dependent Spectrum",
        contentMd:
          "**Aspirin** **irreversibly acetylates COX-1 & COX-2** (covalent!). Anucleate **platelets cannot synthesise new COX** → **TXA₂ inhibition persists for 7–10 days** (full platelet lifespan!).\n- **Low Dose (75–150 mg/day):** Selective **antiplatelet** (MI/stroke prevention — preserves endothelial PGI₂!).\n- **Moderate Dose (300–650 mg q4–6h):** **Analgesic & antipyretic**.\n- **High Dose (3–6 g/day):** **Anti-inflammatory** (acute rheumatic fever / RA; now rarely first-line!).\n- **Uric Acid Paradox:** Low dose **inhibits secretion → gout flare**; very high dose (>5 g/d) blocks reabsorption (uricosuric!).",
      },
      {
        heading: "2. Major ADRs, Reye's Syndrome & Interactions",
        contentMd:
          "- **GI:** **Peptic ulceration, gastritis, upper GI bleed** (loss of PGE₂/PGI₂ mucosal defence!).\n- **Respiratory:** **Aspirin-exacerbated respiratory disease (Samter's triad: asthma + nasal polyps + aspirin sensitivity)** — shifts AA to leukotrienes!\n- **Paediatric CI:** **Reye's syndrome** (acute hepatic steatosis + encephalopathy in viral fever/varicella/influenza!).\n- **Salicylism / Overdose:** Tinnitus, vertigo, **mixed respiratory alkalosis + high-AG metabolic acidosis** (treat w/ **IV NaHCO₃ urinary alkalinisation!**).\n- **Interactions:** Displaces **warfarin / methotrexate / sulfonylureas**; blunts ACEi/diuretics; **CI in pregnancy 3rd trimester** (premature ductus arteriosus closure!).",
      },
    ],
  },
  {
    slug: "prophylaxis-of-hiv",
    estimatedMinutes: 25,
    summary:
      "4★ Antiviral essay on HIV Prophylaxis: Post-Exposure Prophylaxis (PEP — 28 days, <72 hrs), Pre-Exposure Prophylaxis (PrEP), and PMTCT (Prevention of Mother-to-Child Transmission per NACO).",
    sections: [
      {
        heading: "1. Three Pillars of HIV Prophylaxis (NACO / WHO Aligned)",
        contentMd:
          "| Strategy | Indication & Timing | Standard Regimen (Educational Reference) |\n| :--- | :--- | :--- |\n| **PEP (Post-Exposure)** | NSI / mucosal splash / sexual exposure — **start ≤2 hrs (MAX 72 hrs!)** × **28 days** | **TDF + 3TC + DTG** (Tenofovir + Lamivudine + Dolutegravir — NACO preferred!) |\n| **PrEP (Pre-Exposure)** | High-risk HIV-negative individuals | Daily oral **TDF + FTC** (or long-acting Cabotegravir IM) — confirm HIV-negative first! |\n| **PMTCT (Vertical)** | HIV-positive pregnant woman + newborn | Maternal lifelong **ART (TDF+3TC+DTG)**; infant **Nevirapine / Zidovudine** syrup for **6–12 weeks** + safe feeding guidance |\n\n- **OI Prophylaxis:** **Cotrimoxazole** when CD4 <200 (PJP/Toxoplasma) or per NACO guidelines; **INH** TB preventive therapy!",
      },
    ],
  },
  {
    slug: "acute-iron-poisoning",
    estimatedMinutes: 20,
    summary:
      "4★ Blood/Toxicology essay on Acute Iron Poisoning: 4 clinical stages, diagnostic abdominal X-ray/ferritin, Desferrioxamine chelation ('vin rosé' urine), and why charcoal fails.",
    sections: [
      {
        heading: "1. Four Clinical Stages & Emergency Treatment",
        contentMd:
          "**Stages:** (1) **GI Phase (0–6 hr):** Severe vomiting, bloody diarrhoea, abdominal pain; (2) **Latent Recovery (6–24 hr):** Deceptive calm; (3) **Systemic Shock/Toxicity (12–48 hr):** Hypovolaemic shock, metabolic acidosis, acute hepatic necrosis, coagulopathy; (4) **Late Scarring (2–6 wks):** Pyloric/gastric stenosis!\n- **Management:** Airway/IV fluids/correct acidosis → **whole bowel irrigation** (if radiopaque tablets seen on X-ray; **activated charcoal does NOT bind iron!**) → **Antidote: IV/IM Desferrioxamine (Deferoxamine)** chelates ferric iron into ferrioxamine excreted as **'vin rosé' reddish urine!**",
      },
    ],
  },
  {
    slug: "hmg-co-a-reductase-inhibitors-statins",
    estimatedMinutes: 25,
    summary:
      "4★ CVS essay on Statins (Atorvastatin, Rosuvastatin, Simvastatin): HMG-CoA reductase MOA, LDL upregulation, pleiotropic plaque effects, nocturnal dosing, and myopathy/rhabdomyolysis ADR.",
    sections: [
      {
        heading: "1. Mechanism, Potency & Indications",
        contentMd:
          "**MOA:** Competitively inhibit rate-limiting **HMG-CoA reductase** in liver → ↓ intracellular cholesterol → **upregulates hepatic LDL receptors** → clears plasma LDL (**↓ LDL 30–60%**!), mildly ↓ TG, mildly ↑ HDL! Plus **pleiotropic effects:** stabilise plaques, ↓ CRP/inflammation, boost endothelial NO.\n- **High-Intensity:** **Atorvastatin (40–80 mg)**, **Rosuvastatin (20–40 mg)** (long t½ — **any time of day!**). Short-acting **Simvastatin/Lovastatin** → **give at BEDTIME** (peak nocturnal synthesis!).\n- **Uses:** Primary/secondary prevention of **ASCVD (CAD, post-MI, stroke, diabetes!)**, hypercholesterolaemia.",
      },
      {
        heading: "2. Major ADRs & Contraindications",
        contentMd:
          "- **Myopathy / Myalgia / Rhabdomyolysis** (↑ CK, dark myoglobinuric urine → AKI! **Worsened by Gemfibrozil/Fibrates, CYP3A4 inhibitors [clarithromycin, erythromycin, ketoconazole, grapefruit juice!]**).\n- **Elevated Hepatic Transaminases** (check baseline LFTs), mild **↑ new-onset DM risk**.\n- **Contraindications:** **Pregnancy (teratogenic — Category X!), lactation**, active liver disease.",
      },
    ],
  },
];
