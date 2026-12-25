import type { Phase3LessonSeed } from "./types";

export const REMAINING_4STAR_PHARM_A: Phase3LessonSeed[] = [
  {
    subject: "PHARMACOLOGY",
    topicSlug: "microsomal-enzyme-induction",
    summary:
      "CYP450 induction (Rifampicin, Phenytoin, Carbamazepine, Phenobarbitone, Alcohol, Smoking): mechanism, clinical consequences, and high-yield drug interactions.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "inducers",
        heading: "1. Key Inducers & Mechanism",
        contentMd:
          "**Mechanism:** Drugs bind nuclear receptors (PXR/CAR) → **↑ gene transcription & synthesis of hepatic CYP450 enzymes** (takes **days to 1–2 weeks** for full effect).\n\n**Classic Mnemonic — `CRAP GPS`:** **C**arbamazepine, **R**ifampicin (*most potent CYP3A4 inducer!*), **A**lcohol (chronic), **P**henytoin, **G**riseofulvin, **P**henobarbitone, **S**moking (CYP1A2).",
      },
      {
        sectionKey: "consequences",
        heading: "2. Clinical Consequences",
        contentMd:
          "- **Loss of efficacy / Therapeutic failure:** **COCPs** (unintended pregnancy!), **Warfarin** (↓ INR → thrombosis), **Cyclosporine** (transplant rejection!), **Theophylline**, **Protease inhibitors/NNRTIs**.\n- **Increased toxicity of reactive metabolites:** Chronic alcohol/phenobarbitone + **Paracetamol** → ↑ NAPQI → hepatotoxicity!\n- **Auto-induction:** Carbamazepine induces its own metabolism (lower dose-response after 2–3 weeks).\n- **Therapeutic use:** Phenobarbitone induces glucuronyl transferase in **neonatal hyperbilirubinaemia** (Crigler-Najjar type II).",
      },
    ],
    mcqs: [
      {
        stem: "A patient on warfarin and oral contraceptives starts Rifampicin for TB. What is the expected pharmacokinetic effect?",
        difficulty: "FOUNDATION",
        explanation: "Rifampicin is a potent CYP450 inducer, accelerating metabolism of both warfarin (risk of clotting) and oestrogens/progestins (risk of pregnancy).",
        options: [
          { label: "A", text: "Accelerated metabolism causing therapeutic failure of both drugs", isCorrect: true, explanation: "Correct: classic CYP3A4/2C9 enzyme induction interaction." },
          { label: "B", text: "Severe warfarin bleeding due to enzyme inhibition", isCorrect: false, explanation: "That occurs with inhibitors like metronidazole/ciprofloxacin." },
          { label: "C", text: "No clinically significant interaction", isCorrect: false, explanation: "Rifampicin interactions are major and dangerous." },
          { label: "D", text: "Permanent renal failure", isCorrect: false, explanation: "Not the induction mechanism." },
        ],
      },
    ],
    saq: {
      stem: "Define microsomal enzyme induction, list five inducers, and explain four clinical consequences with examples (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Definition: Increased synthesis of CYP450 enzymes via nuclear receptor transcription (onset days–weeks).\nInducers: CRAP GPS (Carbamazepine, Rifampicin, Alcohol chronic, Phenytoin, Griseofulvin, Phenobarbitone, Smoking).\nConsequences: Failure of COCP/warfarin/cyclosporine, ↑ toxic metabolites (paracetamol NAPQI), auto-induction, Vit D deficiency/osteomalacia, therapeutic bilirubin lowering.",
    },
    flashcards: [
      { front: "Key difference in onset speed: CYP induction vs CYP inhibition?", back: "Inhibition is immediate (hours); induction requires new enzyme protein synthesis (days to 2 weeks)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "types-of-receptors",
    summary:
      "Four major pharmacological receptor superfamilies (GPCR, Ligand-gated ion channel, Enzyme-linked/RTK, Intracellular nuclear): signalling speed, second messengers, and prototype drug examples.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "superfamilies",
        heading: "1. Four Receptor Superfamilies",
        contentMd:
          "| Receptor Type | Time Scale | Signalling Mechanism | Classic Examples |\n| --- | --- | --- | --- |\n| **Ionotropic (Ligand-gated ion channel)** | **Milliseconds** | Direct pore opening (Na⁺/Cl⁻/Ca²⁺) | **Nicotinic ACh (nAChR)**, **GABA_A**, NMDA, 5-HT3 |\n| **Metabotropic (GPCR — 7-TM)** | **Seconds** | **Gs (↑cAMP)**, **Gi (↓cAMP)**, **Gq (IP3/DAG → ↑Ca²⁺)** | **β1/β2 (Gs)**, **α2/M2 (Gi)**, **α1/M1/M3/H1 (Gq)** |\n| **Enzyme-Linked (RTK / JAK-STAT)** | **Minutes–hours** | Intrinsic tyrosine kinase / phosphorylation | **Insulin**, EGF, VEGF, Erythropoietin (JAK-STAT) |\n| **Intracellular / Nuclear** | **Hours–days** | Gene transcription modulation | **Corticosteroids, Thyroid (T3/T4), Oestrogen, Vit D** |",
      },
    ],
    mcqs: [
      {
        stem: "Which receptor family mediates signal transduction within milliseconds via direct opening of an intrinsic ion pore?",
        difficulty: "FOUNDATION",
        explanation: "Ligand-gated (ionotropic) channels such as nAChR and GABA_A produce millisecond depolarisation or hyperpolarisation.",
        options: [
          { label: "A", text: "Intracellular nuclear receptors", isCorrect: false, explanation: "Slowest (hours–days)." },
          { label: "B", text: "Ionotropic (ligand-gated ion channel) receptors", isCorrect: true, explanation: "Correct: fastest receptor signalling superfamily." },
          { label: "C", text: "Receptor tyrosine kinases", isCorrect: false, explanation: "Minutes to hours." },
          { label: "D", text: "GPCRs", isCorrect: false, explanation: "Seconds via second messengers." },
        ],
      },
    ],
    saq: {
      stem: "Classify the four major receptor families with signalling mechanisms, onset times, and two examples each (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Ionotropic (ms; nAChR, GABA_A), GPCR (sec; Gs/Gi/Gq — β1, M2, α1/M3), Enzyme-linked (min–h; Insulin RTK, EPO JAK-STAT), Nuclear (h–days; glucocorticoids, T3/T4, sex steroids).",
    },
    flashcards: [
      { front: "Classic 'QISS QIQ' mnemonic for GPCR subtypes?", back: "Gq: α1, H1, M1, M3, V1 · Gi: α2, M2, D2 · Gs: β1, β2, H2, D1, V2." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "adverse-drug-reactions-types-prevention",
    summary:
      "WHO definition of Adverse Drug Reactions, Rawlins-Thompson classification (Types A–F), pharmacovigilance basics (PvPI in India), and practical prevention principles.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "classification",
        heading: "1. Classification of ADRs (Types A to F)",
        contentMd:
          "- **Type A (Augmented — ~80%):** **Dose-dependent, predictable** extensions of pharmacology (e.g., hypoglycaemia with insulin, bleeding with warfarin, bradycardia with β-blockers).\n- **Type B (Bizarre):** **Dose-independent, unpredictable** (allergy/anaphylaxis to penicillin, G6PD haemolysis, idiosyncratic drug hepatitis).\n- **Type C (Chronic):** Long-term cumulative dose (osteoporosis/Cushing's from steroids, tardive dyskinesia).\n- **Type D (Delayed):** Appear long after exposure (teratogenicity, carcinogenesis).\n- **Type E (End-of-use / Withdrawal):** Rebound HTN (**clonidine**), acute adrenal crisis (**steroids**).\n- **Type F (Failure of therapy):** Expected failure from drug interaction (rifampicin + COCP).",
      },
      {
        sectionKey: "prevention",
        heading: "2. Prevention & Pharmacovigilance",
        contentMd:
          "- Ask about prior **allergies & drug history**, check **renal/hepatic function**, use lowest effective dose, avoid **polypharmacy**, educate patients on red flags, monitor TDM drugs (lithium, digoxin, vancomycin).\n- **India:** **PvPI (Pharmacovigilance Programme of India)** collects ADR reports via Suspected ADR Reporting Forms / VigiFlow.",
      },
    ],
    mcqs: [
      {
        stem: "Which type of Adverse Drug Reaction is unpredictable, dose-independent, and exemplified by Penicillin anaphylaxis?",
        difficulty: "FOUNDATION",
        explanation: "Type B (Bizarre) reactions include immunological/hypersensitivity and idiosyncratic genetic reactions.",
        options: [
          { label: "A", text: "Type A (Augmented)", isCorrect: false, explanation: "Dose-dependent and predictable." },
          { label: "B", text: "Type B (Bizarre)", isCorrect: true, explanation: "Correct: unpredictable hypersensitivity/idiosyncratic ADR." },
          { label: "C", text: "Type D (Delayed)", isCorrect: false, explanation: "Long-latency effects like teratogenesis." },
          { label: "D", text: "Type E (End-of-use)", isCorrect: false, explanation: "Withdrawal reactions." },
        ],
      },
    ],
    saq: {
      stem: "Define Adverse Drug Reaction, classify ADRs (Types A–E) with examples, and outline five prevention strategies (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "WHO definition: Noxious, unintended response at normal prophylactic/diagnostic/therapeutic doses.\nTypes A (insulin hypo), B (penicillin allergy), C (steroid osteoporosis), D (teratogenicity), E (clonidine rebound), F (rifampicin-COCP failure).\nPrevention: Allergy check, adjust for CKD/liver, avoid polypharmacy, lowest dose, TDM, patient counselling.",
    },
    flashcards: [
      { front: "Key difference between Type A and Type B ADRs?", back: "Type A = predictable, dose-dependent, common (~80%) · Type B = unpredictable, dose-independent, serious (allergy/idiosyncrasy)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "pharmacotherapy-of-myasthenia-gravis",
    summary:
      "Autoimmune anti-AChR neuromuscular weakness: Neostigmine/Pyridostigmine symptomatic control, Edrophonium test, Immunosuppressants, and differentiating Myasthenic vs Cholinergic crisis.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "therapy",
        heading: "1. Drug Therapy of Myasthenia Gravis",
        contentMd:
          "1. **Symptomatic (1st line):** Long-acting reversible **AChE inhibitors** — **Pyridostigmine** (preferred, longer acting, fewer muscarinic SEs) or **Neostigmine** (*add glycopyrrolate/atropine to blunt GI cramping*).\n2. **Disease-modifying / Immunosuppressive:** **Corticosteroids** (prednisolone), **Azathioprine**, Mycophenolate, Tacrolimus.\n3. **Acute Myasthenic Crisis (respiratory failure):** **IVIG** or **Plasmapheresis** + ventilatory support!\n4. **Diagnosis:** **Edrophonium** (ultra-short 5–10 min — historical Tensilon test), anti-AChR/anti-MuSK antibodies, CT chest (rule out **thymoma**).",
      },
      {
        sectionKey: "crisis",
        heading: "2. Myasthenic vs Cholinergic Crisis",
        contentMd:
          "- **Myasthenic crisis:** *Under-dosed* (or infection trigger) → improves with **Edrophonium**.\n- **Cholinergic crisis:** *Over-dosed* AChEi → DUMBELS + **fasciculations** → **worsens** with Edrophonium.\n- **Drugs to AVOID:** **Aminoglycosides**, **Fluoroquinolones**, **β-blockers**, **Magnesium** (worsen NMJ weakness!).",
      },
    ],
    mcqs: [
      {
        stem: "Which reversible cholinesterase inhibitor is preferred orally for long-term symptomatic control of Myasthenia Gravis?",
        difficulty: "FOUNDATION",
        explanation: "Pyridostigmine offers longer duration of action and fewer muscarinic side effects than neostigmine.",
        options: [
          { label: "A", text: "Pyridostigmine", isCorrect: true, explanation: "Correct: oral drug of choice for chronic symptomatic control." },
          { label: "B", text: "Edrophonium", isCorrect: false, explanation: "Ultra-short IV diagnostic agent only." },
          { label: "C", text: "Succinylcholine", isCorrect: false, explanation: "Depolarising muscle relaxant." },
          { label: "D", text: "Donepezil", isCorrect: false, explanation: "CNS-selective AChEi used in Alzheimer's disease." },
        ],
      },
    ],
    saq: {
      stem: "Outline the pharmacotherapy of Myasthenia Gravis and differentiate myasthenic from cholinergic crisis (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Symptomatic: Pyridostigmine/neostigmine (+ antimuscarinic). Immunosuppression: Prednisolone, azathioprine. Acute crisis: IVIG/plasmapheresis + airway support. Diagnostic: anti-AChR, CT thymoma, edrophonium.\nCrises: Myasthenic (under-treated, improves w/ edrophonium) vs Cholinergic (over-treated, DUMBELS/fasciculations, worsens w/ edrophonium).",
    },
    flashcards: [
      { front: "Two rapid immunomodulatory treatments for acute Myasthenic Crisis?", back: "IVIG (intravenous immunoglobulin) or Plasmapheresis (plasma exchange)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "uses-of-non-catecholamines",
    summary:
      "Therapeutic applications of Ephedrine, Phenylephrine, Amphetamines, Salbutamol, Clonidine, and Midodrine across nasal decongestion, shock, asthma, ADHD, and mydriasis.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "uses",
        heading: "1. Key Non-Catecholamines & Clinical Uses",
        contentMd:
          "- **Oral / longer duration** (not degraded by COMT → resist MAO; better CNS penetration!).\n- **Nasal Decongestants (α1):** **Oxymetazoline, Xylometazoline** (topical; >5 days → *rhinitis medicamentosa*), **Phenylephrine** (oral).\n- **Mydriatic (without cycloplegia!):** **Phenylephrine** (fundoscopy).\n- **Vasopressors:** **Phenylephrine** (pure α1; reflex bradycardia), **Ephedrine** (mixed α/β — spinal anaesthesia hypotension).\n- **Bronchodilators (β2):** **Salbutamol** (SABA), **Salmeterol/Formoterol** (LABA).\n- **CNS Stimulants:** **Methylphenidate, Modafinil** (ADHD, narcolepsy).\n- **Uterine Relaxants (tocolytic, β2):** Ritodrine/Terbutaline.",
      },
    ],
    mcqs: [
      {
        stem: "Why does topical Phenylephrine produce mydriasis WITHOUT causing cycloplegia (blurred near vision)?",
        difficulty: "FOUNDATION",
        explanation: "Phenylephrine stimulates α1 receptors on the iris radial (dilator) muscle without blocking M3 receptors on the ciliary muscle.",
        options: [
          { label: "A", text: "It selectively contracts radial iris muscle via α1, sparing ciliary M3", isCorrect: true, explanation: "Correct: ideal for rapid retinal fundoscopy." },
          { label: "B", text: "It paralyses the ciliary body directly", isCorrect: false, explanation: "That describes muscarinic blockers like tropicamide/atropine." },
          { label: "C", text: "It stimulates β2 receptors in lens", isCorrect: false, explanation: "Incorrect." },
          { label: "D", text: "It blocks nicotinic receptors", isCorrect: false, explanation: "Incorrect." },
        ],
      },
    ],
    saq: {
      stem: "Why do non-catecholamines last longer than catecholamines? List five therapeutic uses with prototype drugs (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "PK advantage: Lack catechol ring → not substrates for COMT → orally active, longer duration, greater CNS entry.\nUses: Nasal decongestion (oxymetazoline), fundoscopy mydriasis (phenylephrine), asthma (salbutamol/salmeterol), spinal hypotension (ephedrine/phenylephrine), ADHD/narcolepsy (methylphenidate/modafinil).",
    },
    flashcards: [
      { front: "Rebound congestion caused by prolonged (>5 day) topical oxymetazoline?", back: "Rhinitis medicamentosa (due to α1 receptor downregulation and mucosal ischaemia)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "pharmacotherapy-of-acute-migraine",
    summary:
      "Abortive acute migraine therapy (NSAIDs, Triptans — 5-HT1B/1D agonists, Ergotamine, anti-emetics) with contraindications and prophylaxis link.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "acute-rx",
        heading: "1. Stepwise Pharmacotherapy of Acute Migraine",
        contentMd:
          "- **Mild–Moderate:** **NSAIDs** (Ibuprofen, Naproxen, Aspirin) or **Paracetamol** + **Metoclopramide / Domperidone** (relieves nausea & restores gastric emptying!).\n- **Moderate–Severe (Specific Abortives):**\n  - **Triptans (`Sumatriptan`, `Rizatriptan`, `Zolmitriptan` — 1st line!):** Selective **5-HT1B/1D agonists** → cranial vasoconstriction + **inhibit trigeminal CGRP/substance P release**.\n  - **Ergotamine / Dihydroergotamine:** Legacy non-selective 5-HT/α agonist (higher risk of vasospasm/gangrene!).\n- **Strict Contraindications of Triptans & Ergotamines:** **CAD / angina**, **uncontrolled HTN**, **peripheral vascular disease**, stroke, hemiplegic/basilar migraine, pregnancy (ergotamine strictly C/I — oxytocic!).",
      },
    ],
    mcqs: [
      {
        stem: "By which primary receptor action does Sumatriptan abort an acute migraine attack?",
        difficulty: "FOUNDATION",
        explanation: "Sumatriptan selectively activates 5-HT1B/1D receptors on cranial vessels and trigeminal nerve endings, causing vasoconstriction and halting CGRP release.",
        options: [
          { label: "A", text: "5-HT1B/1D agonism", isCorrect: true, explanation: "Correct: inhibits trigeminal inflammation and dilating CGRP release." },
          { label: "B", text: "5-HT3 antagonism", isCorrect: false, explanation: "Ondansetron anti-emetic mechanism." },
          { label: "C", text: "H1 receptor antagonism", isCorrect: false, explanation: "Antihistamine mechanism." },
          { label: "D", text: "μ-opioid agonism", isCorrect: false, explanation: "Opioids are avoided in routine migraine management." },
        ],
      },
    ],
    saq: {
      stem: "Outline the pharmacotherapy of acute migraine and state key contraindications of Triptans (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Mild: NSAIDs/paracetamol + metoclopramide. Moderate-severe: Triptans (sumatriptan — 5-HT1B/1D agonist ↓CGRP/vasoconstriction), ergotamine (legacy).\nC/I: CAD, uncontrolled HTN, PVD, stroke, hemiplegic migraine, concurrent MAOI/ergot within 24 h.",
    },
    flashcards: [
      { front: "Key prophylactic drug classes for frequent migraines?", back: "Propranolol (β-blocker) · Topiramate/Valproate · Amitriptyline (TCA) · Flunarizine · CGRP mAbs (newer)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "aspirin-moa-pharmacological-actions-uses-doses-adr-d-i",
    summary:
      "Prototype NSAID Aspirin: irreversible COX-1/COX-2 acetylation, dose-dependent actions (antiplatelet → analgesic → anti-inflammatory), Reye's syndrome, salicylism, and key drug interactions.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "moa-doses",
        heading: "1. Irreversible MOA & Dose-Dependent Actions",
        contentMd:
          "- **MOA:** **Irreversibly acetylates COX-1 & COX-2** (unique among NSAIDs!). Platelets lack nuclei → cannot resynthesise COX → antiplatelet effect lasts **7–10 days (platelet lifespan!)**.\n- **Dose Ladder:**\n  - **Low dose (75–150 mg/day):** **Antiplatelet** (selectively blocks platelet **TXA2** while sparing vascular PGI2!)\n  - **Intermediate (325–650 mg q4–6h):** **Analgesic & Antipyretic**\n  - **High (3–5 g/day):** **Anti-inflammatory** (acute rheumatic fever, rheumatoid arthritis) & **uricosuric** *(low dose **retains** uric acid!)*.",
      },
      {
        sectionKey: "adr-di",
        heading: "2. Major Adverse Effects & Drug Interactions",
        contentMd:
          "- **GI:** Gastritis, **peptic ulceration & GI bleed** (loss of protective PGE2/PGI2).\n- **Salicylism (chronic high dose):** Tinnitus, vertigo, reversible deafness, **mixed respiratory alkalosis + metabolic acidosis**.\n- **Reye's Syndrome:** **Hepatic steatosis + encephalopathy** in **children with viral illness (influenza/varicella)** — **strictly avoid!**\n- **Aspirin-exacerbated respiratory disease (AERD):** COX block shunts AA into **5-LOX leukotrienes → bronchospasm**.\n- **Drug Interactions:** **Warfarin** (bleeding), **Ibuprofen** (blocks Aspirin acetylation site!), **Methotrexate** (toxicity).",
      },
    ],
    mcqs: [
      {
        stem: "Why does a single low dose of Aspirin inhibit platelet aggregation for up to 7–10 days despite a short plasma half-life?",
        difficulty: "FOUNDATION",
        explanation: "Aspirin irreversibly acetylates COX-1; anucleate platelets cannot synthesise new enzyme and remain inhibited for their entire 7–10 day lifespan.",
        options: [
          { label: "A", text: "Irreversible COX-1 acetylation in anucleate platelets", isCorrect: true, explanation: "Correct: recovery awaits production of new platelets." },
          { label: "B", text: "Accumulation in adipose tissue for 2 weeks", isCorrect: false, explanation: "Incorrect." },
          { label: "C", text: "Blockade of Vitamin K epoxide reductase", isCorrect: false, explanation: "Warfarin mechanism." },
          { label: "D", text: "Reversible competitive P2Y12 antagonism", isCorrect: false, explanation: "Ticagrelor mechanism." },
        ],
      },
    ],
    saq: {
      stem: "Explain the dose-dependent actions, adverse effects (including Reye's syndrome), and key drug interactions of Aspirin (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "MOA: Irreversible acetylation of COX-1/2.\nDoses: 75–150 mg (antiplatelet TXA2 block), 325–650 mg (analgesic/antipyretic), 3–5 g (anti-inflammatory).\nADRs: Peptic ulcer/bleed, salicylism (tinnitus, mixed acid-base), Reye's syndrome (avoid in children w/ viral fever), AERD bronchospasm.\nD/I: Warfarin, ibuprofen, methotrexate, ACE inhibitors.",
    },
    flashcards: [
      { front: "Why is Aspirin contraindicated in children with viral fever/chickenpox?", back: "Risk of Reye's syndrome (acute fulminant hepatic steatosis and encephalopathy)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "carbonic-anhydrase-inhibitors-moa-uses-adr",
    summary:
      "Proximal tubular weak diuretic Acetazolamide: HCO3⁻ wasting mechanism, glaucoma/altitude sickness/metabolic alkalosis indications, and sulpha/acidosis ADRs.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "moa-uses",
        heading: "1. MOA, Therapeutic Uses & Adverse Effects",
        contentMd:
          "- **Prototype:** **Acetazolamide** (systemic), **Dorzolamide/Brinzolamide** (topical eye drops).\n- **MOA:** Inhibits **carbonic anhydrase** in **proximal convoluted tubule (PCT)** → blocks **HCO3⁻ reabsorption** → alkaline diuresis + **self-limiting** mild diuresis (causes **hyperchloraemic metabolic acidosis**).\n- **Key Uses (mostly NON-diuretic!):** **Glaucoma**, **Acute mountain (altitude) sickness** (*acidosis stimulates respiratory centre!*), **idiopathic intracranial hypertension**, **metabolic alkalosis**, urinary alkalinisation (cystine/uric acid stones).\n- **ADRs:** **Hyperchloraemic metabolic acidosis**, **hypokalaemia**, **calcium phosphate renal stones**, **paraesthesias**, **sulphonamide allergy**, hepatic encephalopathy (↑ NH3 reabsorption!).",
      },
    ],
    mcqs: [
      {
        stem: "Why is Acetazolamide effective in prophylaxis of Acute Mountain (Altitude) Sickness?",
        difficulty: "FOUNDATION",
        explanation: "Renal bicarbonate loss induces mild metabolic acidosis, stimulating carotid-body ventilation and improving oxygenation at high altitude.",
        options: [
          { label: "A", text: "Induces mild metabolic acidosis that stimulates ventilation", isCorrect: true, explanation: "Correct: prevents high-altitude nocturnal periodic breathing/hypoxia." },
          { label: "B", text: "Causes potent bronchodilation via β2 receptors", isCorrect: false, explanation: "Incorrect." },
          { label: "C", text: "Increases RBC erythropoietin acutely in 2 hours", isCorrect: false, explanation: "Incorrect." },
          { label: "D", text: "Blocks H1 histamine receptors", isCorrect: false, explanation: "Incorrect." },
        ],
      },
    ],
    saq: {
      stem: "Describe the mechanism of action, four therapeutic uses, and major adverse effects of Acetazolamide (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "MOA: Inhibits PCT carbonic anhydrase → ↓HCO3⁻ reabsorption → self-limiting diuresis + hyperchloraemic metabolic acidosis.\nUses: Glaucoma, acute mountain sickness, idiopathic intracranial HTN, metabolic alkalosis, urinary alkalinisation.\nADRs: Metabolic acidosis, hypokalaemia, paraesthesias, renal stones, sulpha allergy, avoid in cirrhosis (↑NH3).",
    },
    flashcards: [
      { front: "Why is Acetazolamide contraindicated in liver cirrhosis?", back: "Alkaline urine traps less NH4⁺, increasing ammonia reabsorption into blood and precipitating hepatic encephalopathy." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "thiazides-moa-use-adr",
    summary:
      "First-line antihypertensive diuretics (Hydrochlorothiazide, Chlorthalidone, Indapamide): DCT Na⁺/Cl⁻ blockade, HyperGLUC adverse effects, Ca²⁺ sparing pearl, and diabetes insipidus use.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "moa-uses-adr",
        heading: "1. MOA, Uses & Classic ADRs ('HyperGLUC')",
        contentMd:
          "- **Prototypes:** **Hydrochlorothiazide (HCTZ)**, **Chlorthalidone** (longer, preferred!), **Indapamide**, **Metolazone** (works at low GFR!).\n- **MOA:** Block **Na⁺/Cl⁻ symporter (NCC)** in **early DCT** → moderate natriuresis + **↑ Ca²⁺ reabsorption** (unlike loop diuretics!).\n- **Uses:** **Hypertension** (1st line!), mild heart failure/oedema, **calcium nephrolithiasis** (reduces urinary Ca²⁺!), **nephrogenic diabetes insipidus** (paradoxical volume contraction → ↑ PCT water reabsorption!), osteoporosis.\n- **ADRs (`HyperGLUC` + electrolyte loss):** **Hyper**glycaemia, **Hyper**lipidaemia, **Hyper**uricaemia (**gout!**), **Hyper**calcaemia; **Hypo**kalaemia, **Hypo**natraemia, **Hypo**magnesaemia, metabolic **alkalosis**, **sulpha allergy**.",
      },
    ],
    mcqs: [
      {
        stem: "Which diuretic class is uniquely useful for preventing recurrent Calcium oxalate renal stones because it INCREASES tubular Ca²⁺ reabsorption?",
        difficulty: "FOUNDATION",
        explanation: "Thiazides enhance distal tubular Ca²⁺ reabsorption, reducing calciuria — whereas loop diuretics waste Ca²⁺.",
        options: [
          { label: "A", text: "Thiazides (e.g., chlorthalidone)", isCorrect: true, explanation: "Correct: causes hypocalciuria and mild hypercalcaemia." },
          { label: "B", text: "Loop diuretics (e.g., furosemide)", isCorrect: false, explanation: "Increase urinary calcium excretion ('Loops Lose Ca²⁺')." },
          { label: "C", text: "Mannitol", isCorrect: false, explanation: "Osmotic diuretic." },
          { label: "D", text: "Acetazolamide", isCorrect: false, explanation: "Predisposes to calcium phosphate stones." },
        ],
      },
    ],
    saq: {
      stem: "Describe the mechanism of action, therapeutic uses (including paradoxical uses), and adverse effects of Thiazide diuretics (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "MOA: Early DCT Na⁺/Cl⁻ cotransporter inhibition → ↑Na⁺/Cl⁻ excretion, ↑Ca²⁺ reabsorption.\nUses: First-line HTN, mild oedema/HF, idiopathic hypercalciuria/calcium stones, nephrogenic diabetes insipidus.\nADRs: HyperGLUC (glucose, lipids, uric acid, calcium), hypokalaemia, hyponatraemia, metabolic alkalosis, sulpha allergy.",
    },
    flashcards: [
      { front: "Mnemonic for Thiazide metabolic adverse effects?", back: "HyperGLUC: HyperGlycaemia · HyperLipidaemia · HyperUricaemia (gout) · HyperCalcaemia." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "hmg-co-a-reductase-inhibitors-statins",
    summary:
      "First-line lipid-lowering drugs (Atorvastatin, Rosuvastatin, Simvastatin): LDL-receptor upregulation, pleiotropic plaque benefits, myopathy/rhabdomyolysis, and CYP interactions.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "moa-uses-adr",
        heading: "1. MOA, Uses & Key Adverse Effects",
        contentMd:
          "- **MOA:** Competitive inhibition of **HMG-CoA reductase** (rate-limiting enzyme of hepatic cholesterol synthesis) → ↓ hepatocyte cholesterol → **↑ LDL receptor expression (SREBP-2)** → **markedly ↓ serum LDL (30–55%)**, modest ↑ HDL & ↓ TG.\n- **Prototypes:** High-intensity **Atorvastatin (40–80 mg)**, **Rosuvastatin (20–40 mg)** (long t½ — take *anytime*); short-acting **Simvastatin/Lovastatin** (take *at bedtime* — peak nocturnal cholesterol synthesis!).\n- **Pleiotropic benefits:** Endothelial NO ↑, **plaque stabilisation**, ↓ hs-CRP (reduces MI & stroke mortality!).\n- **ADRs:** **Myalgia / Myopathy / Rhabdomyolysis** (monitor **CK**; worsened by **fibrates [gemfibrozil!]** & CYP3A4 inhibitors), mild transaminitis, small ↑ risk of new-onset diabetes.\n- **Contraindications:** **Pregnancy** (teratogenic) and active liver disease.",
      },
    ],
    mcqs: [
      {
        stem: "How do Statins achieve their dramatic reduction in circulating LDL cholesterol?",
        difficulty: "FOUNDATION",
        explanation: "Blocking HMG-CoA reductase depletes intracellular hepatic cholesterol, triggering upregulation of surface LDL receptors that clear plasma LDL.",
        options: [
          { label: "A", text: "Depleting hepatic cholesterol and upregulating LDL receptors", isCorrect: true, explanation: "Correct: LDL clearance drives the 30–55% plasma LDL drop." },
          { label: "B", text: "Activating PPAR-α to stimulate lipoprotein lipase", isCorrect: false, explanation: "Mechanism of fibrates (predominantly ↓ TG)." },
          { label: "C", text: "Blocking NPC1L1 intestinal absorption", isCorrect: false, explanation: "Mechanism of ezetimibe." },
          { label: "D", text: "Sequestering bile acids in intestinal lumen", isCorrect: false, explanation: "Mechanism of cholestyramine." },
        ],
      },
    ],
    saq: {
      stem: "Explain the mechanism of action, pleiotropic effects, adverse effects, and contraindications of Statins (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "MOA: Competitive inhibition of HMG-CoA reductase → ↑hepatic LDL receptors → ↓↓LDL, ↓TG, ↑HDL.\nPleiotropic: Plaque stabilisation, ↑NO, ↓inflammation/CRP.\nADRs: Myopathy/rhabdomyolysis (↑CK, watch gemfibrozil/CYP3A4 inhibitors), ↑LFTs, mild ↑DM risk.\nC/I: Pregnancy, active liver disease.",
    },
    flashcards: [
      { front: "Why should Simvastatin be taken at night while Atorvastatin can be taken anytime?", back: "Hepatic cholesterol synthesis peaks at night; simvastatin has a short t½ (~2 h), whereas atorvastatin/rosuvastatin have long t½ (14–19 h)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "acute-iron-poisoning",
    summary:
      "Emergency paediatric toxicity from accidental iron tablet ingestion: 4 clinical stages, corrosive GI & hepatic necrosis, and specific chelator Deferoxamine.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "stages-rx",
        heading: "1. Clinical Stages & Specific Management",
        contentMd:
          "- **Mechanism:** Direct **corrosive GI mucosal injury** + free-radical **mitochondrial & hepatic necrosis**.\n- **Four Stages:**\n  1. **0–6 h (GI phase):** Severe vomiting, haematemesis, abdominal pain, bloody diarrhoea, shock.\n  2. **6–24 h (Latent phase):** *Deceptive apparent improvement*.\n  3. **12–48 h (Systemic/Shock phase):** High-anion-gap **metabolic acidosis**, **acute hepatic necrosis**, DIC, shock.\n  4. **2–6 weeks (Late):** **Pyloric/gastric scarring & stenosis**.\n- **Management:** ABC & IV fluids, **whole-bowel irrigation** (if radiopaque tablets seen on X-ray; avoid activated charcoal — iron does NOT bind charcoal!), **Specific Antidote: IV Deferoxamine (Desferrioxamine)** — chelates ferric iron → **'vin rosé' (pink-orange) urine**!",
      },
    ],
    mcqs: [
      {
        stem: "Which specific parenteral antidote chelates excess iron in acute iron poisoning, turning the urine a characteristic 'vin rosé' colour?",
        difficulty: "FOUNDATION",
        explanation: "Deferoxamine forms water-soluble ferrioxamine excreted renally with a pink-orange ('vin rosé') tint.",
        options: [
          { label: "A", text: "Deferoxamine (Desferrioxamine)", isCorrect: true, explanation: "Correct: specific IV iron chelator for acute toxicity." },
          { label: "B", text: "Dimercaprol (BAL)", isCorrect: false, explanation: "Used for arsenic/mercury/lead." },
          { label: "C", text: "N-acetylcysteine", isCorrect: false, explanation: "Paracetamol antidote." },
          { label: "D", text: "Activated charcoal", isCorrect: false, explanation: "Does NOT bind elemental iron." },
        ],
      },
    ],
    saq: {
      stem: "Describe the clinical stages and emergency management of acute iron poisoning (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Stages: 0–6 h (corrosive GI/haematemesis), 6–24 h (latent deceptive calm), 12–48 h (shock, acidosis, hepatic necrosis), 2–6 wk (pyloric stenosis).\nManagement: ABC/fluids, abdominal X-ray + whole bowel irrigation (NO activated charcoal!), IV Deferoxamine (ferrioxamine → vin rosé urine).",
    },
    flashcards: [
      { front: "Why is Activated Charcoal NOT useful in acute iron poisoning?", back: "Elemental metals like iron do not adsorb to activated charcoal; use whole-bowel irrigation for large radiopaque burdens." },
    ],
  },
];
