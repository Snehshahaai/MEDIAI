import type { Phase3LessonSeed } from "./types";

export const REMAINING_4STAR_PHARM_B: Phase3LessonSeed[] = [
  {
    subject: "PHARMACOLOGY",
    topicSlug: "pre-anesthetic-medication",
    summary:
      "Pre-operative pharmacological preparation: goals (anxiolysis, amnesia, ↓ secretions, ↓ aspiration, analgesia) and exact drug classes (BZDs, anticholinergics, antiemetics, opioids, PPI/H2).",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "goals-drugs",
        heading: "1. Aims & Drug Classes",
        contentMd:
          "| Aim | Preferred Drug Class | Examples |\n| --- | --- | --- |\n| **Anxiolysis & Amnesia** | **Benzodiazepines** | **Midazolam**, Diazepam, Lorazepam |\n| **↓ Salivary / Bronchial Secretions & Bradycardia** | **Antimuscarinics** | **Glycopyrrolate** (*preferred — no BBB entry, no delirium!*), Atropine |\n| **Prevent Aspiration Pneumonia** | **H2 Blocker / PPI / Prokinetic** | Famotidine, Pantoprazole, **Metoclopramide** |\n| **Pre-operative Analgesia** | **Opioids** | **Fentanyl**, Morphine (avoid in raised ICT!) |\n| **Anti-emesis** | **5-HT3 Antagonist** | **Ondansetron** |",
      },
    ],
    mcqs: [
      {
        stem: "Why is Glycopyrrolate generally preferred over Atropine as a pre-anaesthetic antisialagogue?",
        difficulty: "FOUNDATION",
        explanation: "Glycopyrrolate is a quaternary amine that does not cross the blood-brain barrier, avoiding central delirium/sedation and causing less tachycardia.",
        options: [
          { label: "A", text: "Quaternary amine — does not cross BBB and causes less tachycardia", isCorrect: true, explanation: "Correct: safer anti-secretory pre-anaesthetic profile." },
          { label: "B", text: "Produces deep general anaesthesia by itself", isCorrect: false, explanation: "It is an anticholinergic, not an anaesthetic." },
          { label: "C", text: "Directly neutralises gastric acid", isCorrect: false, explanation: "Role of antacids/PPIs." },
          { label: "D", text: "Blocks μ-opioid receptors", isCorrect: false, explanation: "Role of naloxone." },
        ],
      },
    ],
    saq: {
      stem: "Enumerate the aims of pre-anaesthetic medication and name one preferred drug for each aim (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Anxiolysis/amnesia (midazolam), analgesia (fentanyl), antisialagogue/vagolysis (glycopyrrolate > atropine), aspiration prophylaxis (pantoprazole/famotidine + metoclopramide), anti-emesis (ondansetron).",
    },
    flashcards: [
      { front: "Why is Midazolam favoured over Diazepam for pre-medication?", back: "Water-soluble, rapid onset, shorter duration, potent anterograde amnesia, and less venous irritation." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "pharmacotherapy-of-insomnia",
    summary:
      "Hypnotic therapy: Benzodiazepines vs Z-drugs (Zolpidem, Zaleplon, Eszopiclone), Melatonin receptor agonists (Ramelteon), Orexin antagonists, and sleep hygiene principles.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "drugs",
        heading: "1. First-Line Approach & Hypnotic Classes",
        contentMd:
          "- **Non-pharmacological FIRST:** **CBT-I (sleep hygiene, stimulus control)**.\n- **Z-Drugs (Non-BZD — *preferred short-term!*):** **Zolpidem**, **Zaleplon** (ultra-short — sleep-onset), **Eszopiclone** — bind **α1 subunit of GABA_A receptor** (minimal anticonvulsant/muscle-relaxant/REM suppression; watch *sleep-walking/complex sleep behaviours*!).\n- **Benzodiazepines (short/intermediate):** **Temazepam, Triazolam, Lorazepam** (tolerance/dependence after >2–4 weeks; rebound insomnia!).\n- **Melatonin agonists:** **Ramelteon** (MT1/MT2 — zero dependence, circadian/jet-lag), **Melatonin**.\n- **Dual Orexin Receptor Antagonists (DORAs):** **Suvorexant, Lemborexant** (block wake-promoting orexin!).",
      },
    ],
    mcqs: [
      {
        stem: "How do Z-drugs (like Zolpidem) differ pharmacologically from classic Benzodiazepines?",
        difficulty: "INTERMEDIATE",
        explanation: "Zolpidem selectively targets the α1 (BZ1) subunit of GABA_A, preserving sleep architecture with minimal muscle-relaxant or anticonvulsant activity.",
        options: [
          { label: "A", text: "Selective binding to the α1 subunit of GABA_A receptor", isCorrect: true, explanation: "Correct: predominantly hypnotic with less REM suppression and muscle relaxation." },
          { label: "B", text: "Direct antagonism of MT1/MT2 melatonin receptors", isCorrect: false, explanation: "Ramelteon is an MT1/MT2 AGONIST." },
          { label: "C", text: "Irreversible inhibition of MAO-A", isCorrect: false, explanation: "Incorrect." },
          { label: "D", text: "Direct opening of chloride channel without GABA", isCorrect: false, explanation: "Describes high-dose barbiturates." },
        ],
      },
    ],
    saq: {
      stem: "Classify drugs used in insomnia and explain why Z-drugs are preferred over traditional benzodiazepines for short-term use (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Classes: Non-BZD Z-drugs (zolpidem/zaleplon/eszopiclone), short-acting BZDs (temazepam), melatonin agonists (ramelteon), orexin antagonists (suvorexant), sedating antihistamines/antidepressants (low-dose doxepin).\nAdvantages of Z-drugs: α1-selective GABA_A binding, preserved sleep stages, minimal hangover/muscle relaxation, lower dependence risk (still short-term!).",
    },
    flashcards: [
      { front: "Specific reversal antidote for both Benzodiazepine AND Zolpidem overdose?", back: "Flumazenil (competitive antagonist at the benzodiazepine binding site of GABA_A)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "morphine-pharmacological-action-use-adr-c-i",
    summary:
      "Prototype μ-opioid agonist Morphine: CNS/respiratory/GI/biliary actions, therapeutic uses (severe pain, acute pulmonary oedema), triad of overdose + Naloxone, and head-injury contraindication.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "actions-uses",
        heading: "1. Receptor Mechanism, Actions & Uses",
        contentMd:
          "- **MOA:** Potent **μ-opioid receptor agonist** (Gi-coupled → ↓ cAMP, opens **K⁺ channels** post-synaptically, closes **Ca²⁺ channels** pre-synaptically → ↓ substance P / glutamate release!).\n- **Actions:** Potent **analgesia**, euphoria/sedation, **respiratory depression** (↓ CO2 sensitivity — *main lethal ADR!*), **miosis** (pinpoint pupils — Edinger-Westphal, *no tolerance!*), **antitussive**, **severe constipation** (*no tolerance!*), **sphincter of Oddi spasm** (biliary colic!).\n- **Key Uses:** Severe acute pain (MI, burns, trauma, cancer), **Acute LVF / pulmonary oedema** (venodilation + ↓ preload + relieves air hunger!), surgical anaesthesia.",
      },
      {
        sectionKey: "adr-ci",
        heading: "2. Overdose Triad, Antidote & Contraindications",
        contentMd:
          "- **Classic Overdose Triad:** **Coma + Pinpoint pupils (miosis) + Respiratory depression (<12/min)** → **Antidote: IV Naloxone** *(short t½ 30–60 min — repeat doses needed!)*.\n- **Absolute/Key Contraindications:** **Head injury / raised ICP** (CO2 retention → cerebral vasodilation → ↑ ICP!), **bronchial asthma** (histamine release + resp depression), **biliary colic** (Oddi spasm), **hypothyroidism / undiagnosed acute abdomen**.",
      },
    ],
    mcqs: [
      {
        stem: "To which two pharmacological effects of Morphine does significant tolerance essentially NOT develop during chronic therapy?",
        difficulty: "FOUNDATION",
        explanation: "Patients develop tolerance to analgesia, euphoria, sedation, and respiratory depression — but NOT to miosis or constipation (always co-prescribe laxatives!).",
        options: [
          { label: "A", text: "Miosis and constipation", isCorrect: true, explanation: "Correct: classic high-yield exam pearl." },
          { label: "B", text: "Analgesia and euphoria", isCorrect: false, explanation: "Significant tolerance develops, driving dose escalation." },
          { label: "C", text: "Sedation and respiratory depression", isCorrect: false, explanation: "Tolerance develops gradually." },
          { label: "D", text: "Nausea and vomiting", isCorrect: false, explanation: "Tolerance develops within days." },
        ],
      },
    ],
    saq: {
      stem: "Describe the pharmacological actions, therapeutic uses, overdose management, and contraindications of Morphine (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Actions: Analgesia, sedation, resp depression, miosis, constipation (no tolerance to miosis/constipation!), cough suppression, Oddi spasm.\nUses: Severe pain, MI, cancer, acute LVF/pulmonary oedema.\nOverdose: Coma + pinpoint pupils + resp depression → IV Naloxone (repeat due to short t½).\nC/I: Head injury/raised ICP, asthma, biliary colic, undiagnosed acute abdomen.",
    },
    flashcards: [
      { front: "Why is Morphine strictly contraindicated in Head Injury?", back: "Respiratory depression retains CO2 → cerebral vasodilation → sharply raises intracranial pressure (ICP), plus miosis masks pupillary exam." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "classification-of-anti-epileptics",
    summary:
      "Mechanism-based classification of Anti-Epileptic Drugs (Na⁺ channel blockers, Ca²⁺ T-type, GABA enhancers, glutamate modulators) and exact first-line drug of choice per seizure type.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "classes",
        heading: "1. Classification & Seizure Drug of Choice",
        contentMd:
          "- **Na⁺ Channel Blockers (prolong inactivated state):** **Phenytoin**, **Carbamazepine**, **Lamotrigine**, Oxcarbazepine\n- **T-Type Ca²⁺ Channel Blocker (Thalamus):** **Ethosuximide** (*DOC for **Absence seizures**!*)\n- **GABA Enhancers:** **Valproate** (broad-spectrum: Na⁺ + T-Ca²⁺ + ↑GABA), **Benzodiazepines** (Lorazepam — **Status epilepticus!**), **Phenobarbitone**, **Vigabatrin** (irreversible GABA-T inhibitor — *visual field constriction!*)\n- **SV2A Synaptic Vesicle Modulator:** **Levetiracetam** (minimal drug interactions, safe in pregnancy!)\n- **Quick DOC Table:** **Focal / GTCS** → Carbamazepine / Lamotrigine / Levetiracetam / Valproate · **Absence** → **Ethosuximide** (Valproate if co-existing GTCS) · **Myoclonic / JME** → **Valproate** (avoid carbamazepine!) · **Status epilepticus** → **IV Lorazepam** → Fosphenytoin/Levetiracetam.",
      },
    ],
    mcqs: [
      {
        stem: "Which anti-epileptic drug acts selectively on thalamic T-type Ca²⁺ channels and is the drug of choice for isolated Absence seizures?",
        difficulty: "FOUNDATION",
        explanation: "Ethosuximide blocks low-threshold T-type Ca²⁺ channels in thalamic relay neurons generating the 3-Hz spike-and-wave discharge.",
        options: [
          { label: "A", text: "Ethosuximide", isCorrect: true, explanation: "Correct: DOC for childhood absence seizures." },
          { label: "B", text: "Phenytoin", isCorrect: false, explanation: "Can actually worsen absence seizures!" },
          { label: "C", text: "Carbamazepine", isCorrect: false, explanation: "Worsens absence and myoclonic seizures." },
          { label: "D", text: "Vigabatrin", isCorrect: false, explanation: "Used for infantile spasms (tuberous sclerosis)." },
        ],
      },
    ],
    saq: {
      stem: "Classify anti-epileptic drugs by mechanism and state the drug of choice for four major seizure types (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Na+ blockers (phenytoin, carbamazepine, lamotrigine), T-Ca2+ (ethosuximide), GABA enhancers (BZDs, phenobarbitone, vigabatrin), broad-spectrum (valproate), SV2A (levetiracetam).\nDOC: Absence (ethosuximide), Myoclonic (valproate), Focal/GTCS (lamotrigine/levetiracetam/carbamazepine), Status epilepticus (IV lorazepam).",
    },
    flashcards: [
      { front: "Classic Phenytoin adverse effect mnemonic ('PHENYTOIN')?", back: "P450 inducer · Hirsutism · Enlarged gums (gingival hyperplasia) · Nystagmus · Yellow skin/Vit D ↓ · Teratogen (foetal hydantoin) · Osteomalacia · Megaloblastic anaemia · Neuropathy." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "l-dopa-moa-s-e",
    summary:
      "Gold-standard symptomatic Parkinson's therapy Levodopa (+ Carbidopa): why Carbidopa is mandatory, motor complications (wearing-off, on-off, dyskinesia), and Vitamin B6 interaction.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "moa-carbidopa",
        heading: "1. Mechanism & Why Combine with Carbidopa",
        contentMd:
          "- **MOA:** Dopamine cannot cross the BBB; **Levodopa (L-DOPA)** crosses via **LAT-1 amino acid transporter** → converted to **dopamine** inside surviving nigrostriatal neurons by **AADC (dopa decarboxylase)**.\n- **Without Carbidopa:** **~95–99%** is decarboxylated **peripherally** → severe **nausea/vomiting**, orthostatic hypotension, cardiac arrhythmias.\n- **Adding Carbidopa** (peripheral AADC inhibitor — *does NOT cross BBB!*): **↓ peripheral conversion → 4× more L-DOPA reaches brain**, cuts dose by **~75%**, sharply reduces nausea & arrhythmias!",
      },
      {
        sectionKey: "adr",
        heading: "2. Major Adverse Effects & Interactions",
        contentMd:
          "- **Acute:** Nausea/vomiting (treat with **Domperidone**, *NOT* metoclopramide — blocks CNS D2!), postural hypotension, arrhythmias.\n- **CNS / Psychiatric:** Hallucinations, psychosis, impulse-control disorders (gambling/shopping).\n- **Chronic Motor Complications:** **Peak-dose dyskinesias** (choreoathetosis), **wearing-off**, **on-off phenomenon**.\n- **Interactions:** **Vitamin B6 (pyridoxine)** speeds peripheral conversion (if given *without* carbidopa!); **high-protein meal** competes at LAT-1 transporter; **non-selective MAOIs** → hypertensive crisis!",
      },
    ],
    mcqs: [
      {
        stem: "Why is Carbidopa routinely co-administered with Levodopa in Parkinson's disease?",
        difficulty: "FOUNDATION",
        explanation: "Carbidopa inhibits peripheral dopa decarboxylase without crossing the BBB, allowing far more intact Levodopa to enter the brain with fewer peripheral side effects.",
        options: [
          { label: "A", text: "Inhibits peripheral AADC so more Levodopa crosses the BBB", isCorrect: true, explanation: "Correct: cuts required dose ~75% and reduces nausea/arrhythmias." },
          { label: "B", text: "Directly stimulates postsynaptic D2 receptors in striatum", isCorrect: false, explanation: "Action of pramipexole/ropinirole." },
          { label: "C", text: "Inhibits central MAO-B selectively", isCorrect: false, explanation: "Action of selegiline/rasagiline." },
          { label: "D", text: "Blocks muscarinic receptors to reduce tremor", isCorrect: false, explanation: "Action of trihexyphenidyl." },
        ],
      },
    ],
    saq: {
      stem: "Explain the rationale for combining Levodopa with Carbidopa and list major adverse effects of Levodopa (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "L-DOPA crosses BBB via LAT-1 → CNS dopamine. Carbidopa inhibits peripheral AADC (cannot cross BBB) → ↓75% dose, ↓nausea/arrhythmias, ↑CNS availability.\nADRs: Nausea (treat w/ domperidone), orthostasis, hallucinations/psychosis, dyskinesias, wearing-off/on-off phenomenon. Avoid Vit B6 alone, protein competition, and metoclopramide.",
    },
    flashcards: [
      { front: "Preferred anti-emetic for Levodopa-induced nausea (and why)?", back: "Domperidone (D2 blocker that does NOT cross BBB, unlike metoclopramide which worsens Parkinsonism)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "adr-of-anti-psychotics-eps",
    summary:
      "Extrapyramidal Symptoms (EPS) of typical antipsychotics — timeline (dystonia → akathisia → Parkinsonism → tardive dyskinesia) — plus Neuroleptic Malignant Syndrome (NMS) & Clozapine agranulocytosis.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "eps-timeline",
        heading: "1. Extrapyramidal Symptoms (EPS) Timeline",
        contentMd:
          "| Syndrome | Onset | Key Features | Treatment |\n| --- | --- | --- | --- |\n| **Acute Dystonia** | **Hours–days** | Torticollis, **oculogyric crisis**, tongue spasm | **IV/IM Trihexyphenidyl / Benztropine / Diphenhydramine** |\n| **Akathisia** | **Days–weeks** | Intense subjective **inner restlessness**, pacing | **Propranolol** (1st line!), dose reduction |\n| **Drug-Induced Parkinsonism** | **Weeks–months** | Tremor, rigidity, bradykinesia | **Trihexyphenidyl** / switch to atypical |\n| **Tardive Dyskinesia** | **Months–years** | **Orofacial lip-smacking, tongue thrusting** (D2 upregulation!) | Stop culprit, switch to **Clozapine**, **Valbenazine** |",
      },
      {
        sectionKey: "nms",
        heading: "2. Neuroleptic Malignant Syndrome (Fatal Emergency!)",
        contentMd:
          "- **Triad/Tetrad (`FEVER`):** **High fever**, **'lead-pipe' rigidity**, autonomic instability, **markedly ↑ CK**, altered sensorium.\n- **Treatment:** **STOP antipsychotic immediately**, aggressive cooling/IV fluids, **Dantrolene** (muscle relaxant) + **Bromocriptine** (D2 agonist).\n- **Other notable ADRs:** **Hyperprolactinaemia** (galactorrhoea/amenorrhoea — *risperidone!*), **Clozapine** (**agranulocytosis** — monitor ANC; myocarditis; hypersalivation), **Olanzapine** (severe metabolic syndrome/weight gain).",
      },
    ],
    mcqs: [
      {
        stem: "Which drug is first-line therapy for antipsychotic-induced Akathisia (distressing inner restlessness)?",
        difficulty: "INTERMEDIATE",
        explanation: "Lipophilic beta-blockers (specifically Propranolol) are the most effective first-line agents for akathisia.",
        options: [
          { label: "A", text: "Propranolol", isCorrect: true, explanation: "Correct: first-line treatment for akathisia." },
          { label: "B", text: "Haloperidol", isCorrect: false, explanation: "Typical antipsychotic that causes EPS/akathisia." },
          { label: "C", text: "Metoclopramide", isCorrect: false, explanation: "D2 blocker that also causes akathisia." },
          { label: "D", text: "Dantrolene", isCorrect: false, explanation: "Used for Neuroleptic Malignant Syndrome (NMS)." },
        ],
      },
    ],
    saq: {
      stem: "Enumerate the four Extrapyramidal Symptoms of antipsychotics with their onset, features, and treatment, and briefly note NMS (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "EPS: Acute dystonia (hrs–days, anticholinergics), Akathisia (days–wk, propranolol), Parkinsonism (wk–mo, trihexyphenidyl), Tardive dyskinesia (mo–yr, lip-smacking, stop/clozapine/valbenazine).\nNMS: Fever, lead-pipe rigidity, ↑CK, autonomic instability → stop drug + cooling + dantrolene/bromocriptine.",
    },
    flashcards: [
      { front: "Key distinguishing feature: NMS vs Serotonin Syndrome?", back: "NMS = 'lead-pipe' rigidity & bradyreflexia (days); Serotonin syndrome = hyperreflexia & inducible clonus (hours)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "bisphosphonates-uses-moa-adr-precautions",
    summary:
      "First-line anti-resorptive agents (Alendronate, Risedronate, Zoledronic acid): osteoclast apoptosis MOA, osteoporosis/hypercalcaemia uses, pill oesophagitis precautions, and ONJ.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "moa-precautions",
        heading: "1. Mechanism, Uses, ADRs & Administration Rules",
        contentMd:
          "- **Prototypes:** **Alendronate**, Risedronate (oral weekly), **Zoledronic acid** (IV yearly!).\n- **MOA:** Pyrophosphate analogues binding **hydroxyapatite crystals** → ingested by **osteoclasts** → **inhibit FPPS (farnesyl pyrophosphate synthase)** → **osteoclast apoptosis → ↓ bone resorption**.\n- **Uses:** **Postmenopausal / steroid-induced osteoporosis** (1st line!), **Paget's disease**, **hypercalcaemia of malignancy**, bone metastases.\n- **Mandatory Oral Precautions:** Take **first thing in morning, EMPTY stomach, FULL glass of plain water**, stay **UPRIGHT ≥30–60 minutes** (prevents severe **erosive oesophagitis!**).\n- **Rare Serious ADRs:** **Osteonecrosis of the jaw (ONJ)** (especially IV zoledronate + dental extraction!), **atypical subtrochanteric femur fracture**.",
      },
    ],
    mcqs: [
      {
        stem: "Why must patients remain strictly upright for 30–60 minutes after taking oral Alendronate with a full glass of water?",
        difficulty: "FOUNDATION",
        explanation: "Bisphosphonates are severely irritating to oesophageal mucosa; gravity and plain water prevent erosive/ulcerative pill oesophagitis.",
        options: [
          { label: "A", text: "To prevent severe corrosive pill oesophagitis", isCorrect: true, explanation: "Correct: essential patient-counselling rule." },
          { label: "B", text: "To enhance hepatic first-pass activation", isCorrect: false, explanation: "Not metabolised in liver." },
          { label: "C", text: "To prevent immediate hypoglycaemia", isCorrect: false, explanation: "No effect on blood glucose." },
          { label: "D", text: "To avoid acute renal colic within minutes", isCorrect: false, explanation: "Incorrect." },
        ],
      },
    ],
    saq: {
      stem: "Describe the mechanism of action, therapeutic uses, adverse effects, and administration precautions of Bisphosphonates (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "MOA: Bind hydroxyapatite → osteoclast uptake → inhibit FPPS → osteoclast apoptosis (↓resorption).\nUses: Osteoporosis, Paget's disease, hypercalcaemia of malignancy, bone mets.\nADRs: Erosive oesophagitis, osteonecrosis of jaw (ONJ), atypical femur fracture, hypocalcaemia.\nPrecautions: Empty stomach, full glass plain water, upright 30–60 min; avoid dental extractions on IV therapy.",
    },
    flashcards: [
      { front: "Two rare long-term skeletal ADRs of Bisphosphonates?", back: "Osteonecrosis of the jaw (ONJ) and atypical subtrochanteric femoral fracture." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "fluoroquinolones-classification-moa-uses-adr",
    summary:
      "DNA gyrase / topoisomerase IV inhibitors (Ciprofloxacin, Levofloxacin, Moxifloxacin): generations, spectrum, bactericidal uses, and black-box tendinitis/QTc/chelation warnings.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "generations",
        heading: "1. Classification & Mechanism of Action",
        contentMd:
          "- **MOA (Concentration-dependent bactericidal):** Inhibit **DNA gyrase (topoisomerase II — Gram-neg)** & **Topoisomerase IV (Gram-pos)** → block DNA supercoiling/replication.\n- **Generations:**\n  - *1st Gen:* Nalidixic acid (uncomplicated UTI only)\n  - *2nd Gen:* **Ciprofloxacin** (*best **Pseudomonas**!*), Ofloxacin, Norfloxacin\n  - *3rd Gen ('Respiratory FQs'):* **Levofloxacin** (*S. pneumoniae*, atypicals, **TB Group A**!)\n  - *4th Gen:* **Moxifloxacin** (adds **anaerobes**; *hepatic clearance — NOT for UTI!*).",
      },
      {
        sectionKey: "uses-adr",
        heading: "2. Major Uses & High-Yield ADRs",
        contentMd:
          "- **Uses:** **Enteric fever**, complicated **UTI**, *Pseudomonas* infections (cipro), **community-acquired pneumonia** (levofloxacin/moxifloxacin), **MDR-TB**, anthrax, traveller's diarrhoea.\n- **ADRs:** **Tendinitis / Achilles tendon rupture** (worsened by **steroids & age >60!**), **cartilage damage** (avoid routine use in **children & pregnancy**), **QTc prolongation**, CNS seizures/delirium, **photosensitivity**.\n- **Drug Interaction:** **Chelated by Ca²⁺, Mg²⁺, Al³⁺, Fe²⁺, antacids** (space by ≥2 h!) + **Ciprofloxacin inhibits CYP1A2** (↑ theophylline toxicity!).",
      },
    ],
    mcqs: [
      {
        stem: "Which fluoroquinolone is NOT useful for Urinary Tract Infections because it is predominantly eliminated via the liver rather than urine?",
        difficulty: "INTERMEDIATE",
        explanation: "Moxifloxacin undergoes hepatic metabolism/biliary excretion, achieving poor urinary concentrations.",
        options: [
          { label: "A", text: "Moxifloxacin", isCorrect: true, explanation: "Correct: hepatic clearance — used for respiratory/anaerobic infections, not UTI." },
          { label: "B", text: "Ciprofloxacin", isCorrect: false, explanation: "High urinary concentrations — widely used in complicated UTI." },
          { label: "C", text: "Levofloxacin", isCorrect: false, explanation: "Predominantly renally excreted." },
          { label: "D", text: "Norfloxacin", isCorrect: false, explanation: "Concentrates well in urine." },
        ],
      },
    ],
    saq: {
      stem: "Classify fluoroquinolones, explain their mechanism of action, and list four major adverse effects/interactions (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Generations: 1st (nalidixic acid), 2nd (ciprofloxacin — Pseudomonas), 3rd (levofloxacin — respiratory/TB), 4th (moxifloxacin — anaerobes, not UTI).\nMOA: Inhibit DNA gyrase & topoisomerase IV.\nADRs/DI: Achilles tendon rupture (↑w/ steroids), cartilage toxicity (avoid pregnancy/kids), QTc prolongation, photosensitivity, chelation by Fe/Ca/Mg/Al antacids, CYP1A2 inhibition (cipro).",
    },
    flashcards: [
      { front: "Most potent oral fluoroquinolone against Pseudomonas aeruginosa?", back: "Ciprofloxacin." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "anti-typhoid-drugs-with-doses",
    summary:
      "Empiric and targeted antimicrobial regimens for Enteric Fever (Salmonella Typhi): Ceftriaxone, Azithromycin, Fluoroquinolones (resistance caution), and chronic carrier eradication.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "regimens",
        heading: "1. First-Line Drugs & Adult Educational Dosing Overview",
        contentMd:
          "> *Educational reference only — follow current hospital antibiogram & physician guidance.*\n\n| Scenario | Preferred Drug | Typical Adult Regimen Concept |\n| --- | --- | --- |\n| **Hospitalised / Severe Enteric Fever** | **IV Ceftriaxone** *(1st line!)* | 2 g IV once daily (or 1–2 g BD) × 10–14 days |\n| **Uncomplicated Outpatient (FQ-resistant regions)** | **Oral Azithromycin** | 1 g Day 1, then 500 mg OD (or 500 mg BD) × 7 days |\n| **FQ-susceptible *S. Typhi*** | **Oral Ciprofloxacin / Ofloxacin** | Cipro 500 mg BD × 7–10 days (*high resistance in South Asia — test susceptibility!*) |\n| **Alternative / Legacy** | **Cefixime** (oral), Chloramphenicol, Cotrimoxazole | Older agents largely reserve options due to ADR/resistance |\n| **Chronic Gallbladder Carrier** | **Ciprofloxacin** (4 wk) or **Amoxicillin + Probenecid** | Evaluate for gallstones / cholecystectomy if refractory |",
      },
    ],
    mcqs: [
      {
        stem: "Which parenteral antibiotic is the preferred empiric first-line therapy for hospitalised severe Enteric Fever in fluoroquinolone-resistant regions?",
        difficulty: "FOUNDATION",
        explanation: "3rd-generation cephalosporin IV Ceftriaxone achieves high efficacy against MDR and fluoroquinolone-resistant Salmonella Typhi.",
        options: [
          { label: "A", text: "IV Ceftriaxone", isCorrect: true, explanation: "Correct: standard inpatient empiric first-line drug." },
          { label: "B", text: "Oral Vancomycin", isCorrect: false, explanation: "Only active against Gram-positives in gut lumen (C. difficile)." },
          { label: "C", text: "IV Metronidazole", isCorrect: false, explanation: "Covers anaerobes/protozoa, not Salmonella." },
          { label: "D", text: "Penicillin V", isCorrect: false, explanation: "Inactive against Salmonella." },
        ],
      },
    ],
    saq: {
      stem: "List the preferred antimicrobials for severe, uncomplicated, and chronic carrier states of Enteric Fever with rationale (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Severe inpatient: IV Ceftriaxone (10–14 d). Uncomplicated outpatient: Azithromycin (7 d) or Cefixime (high intracellular concentration, avoids FQ resistance). Susceptible strains: Ciprofloxacin. Chronic carrier: Prolonged Ciprofloxacin (4 wk) / Amoxicillin + assess cholelithiasis. Always check local AST/antibiogram.",
    },
    flashcards: [
      { front: "Why is Azithromycin effective against Salmonella Typhi despite low peak serum levels?", back: "It achieves extremely high intracellular concentrations inside macrophages and gallbladder bile where Salmonella persists." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "prophylaxis-of-hiv",
    summary:
      "Post-Exposure Prophylaxis (PEP — <72 h, 28 days), Pre-Exposure Prophylaxis (PrEP), and Prevention of Parent-to-Child Transmission (PPTCT) antiretroviral principles.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "pep-prep",
        heading: "1. HIV Post-Exposure (PEP) & Pre-Exposure (PrEP)",
        contentMd:
          "- **PEP (Needle-stick / Sexual Exposure):**\n  - **Start IMMEDIATELY — ideally within 2 hours, MUST be within 72 hours!**\n  - **First aid:** Wash with **soap & water** (DO NOT squeeze/milk wound!).\n  - **Standard 3-drug regimen (NACO/WHO) × 28 days:** **Tenofovir (TDF) + Lamivudine (3TC) + Dolutegravir (DTG)** (preferred over older boosted PIs!).\n  - **Follow-up testing:** Baseline, 6 weeks, 3 months (per institutional protocol).\n- **PrEP (High-risk HIV-negative adults):** Daily oral **TDF + Emtricitabine (FTC)** (confirm **HIV-negative first!**).\n- **PPTCT (Mother-to-Child):** Lifelong **ART (TDF + 3TC + DTG)** for mother + **infant prophylaxis** (nevirapine / zidovudine per infant risk stratification under current NACO guidelines).",
      },
    ],
    mcqs: [
      {
        stem: "What is the maximum time window after occupational needle-stick exposure to initiate HIV Post-Exposure Prophylaxis (PEP)?",
        difficulty: "FOUNDATION",
        explanation: "PEP should start ideally within 2 hours and is NOT recommended after 72 hours post-exposure; duration is 28 days.",
        options: [
          { label: "A", text: "72 hours (ideally within 2 hours)", isCorrect: true, explanation: "Correct: 3-drug regimen (TDF + 3TC + DTG) for 28 days." },
          { label: "B", text: "14 days", isCorrect: false, explanation: "Too late for PEP to prevent viral establishment." },
          { label: "C", text: "30 days", isCorrect: false, explanation: "28 days is the DURATION of therapy, not the start window." },
          { label: "D", text: "6 months", isCorrect: false, explanation: "Incorrect." },
        ],
      },
    ],
    saq: {
      stem: "Outline the protocol for HIV Post-Exposure Prophylaxis (PEP) after a needle-stick injury, including first aid, regimen, and duration (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "First aid: Wash gently with soap & running water (no squeezing/bleach). Timing: Ideally <2 h, maximum 72 h. Risk assessment + baseline HIV/HBV/HCV testing. Regimen: TDF + 3TC + Dolutegravir × 28 days. Counselling + serial follow-up testing.",
    },
    flashcards: [
      { front: "Three-drug backbone of modern first-line HIV PEP (28 days)?", back: "Tenofovir (TDF) + Lamivudine (3TC) + Dolutegravir (DTG)." },
    ],
  },
];
