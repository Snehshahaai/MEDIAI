import type { Phase3LessonSeed } from "./types";

export const BATCH3_PHARMACOLOGY_LESSONS: Phase3LessonSeed[] = [
  {
    subject: "PHARMACOLOGY",
    topicSlug: "penicillin-classification-uses-drawbacks-semi-synthetic-penicillins",
    summary:
      "β-lactam cell-wall inhibitors: natural vs semi-synthetic penicillins (acid-resistant, β-lactamase-resistant, extended-spectrum), PBP transpeptidase MOA, drawbacks, and clavulanic acid synergy.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "classification",
        heading: "1. Classification of Penicillins",
        contentMd:
          "- **Natural Penicillins:** **Penicillin G** (IV/IM; benzathine Pen G = long-acting depot for **syphilis & RF prophylaxis**), **Penicillin V** (oral, acid-stable).\n- **Anti-staphylococcal (β-lactamase resistant — bulky side chain):** **Methicillin** (historical, interstitial nephritis), **Cloxacillin / Dicloxacillin, Nafcillin, Flucloxacillin** *(do NOT cover MRSA — altered PBP2a!)*.\n- **Extended-Spectrum (Aminopenicillins — Gram-neg added):** **Ampicillin**, **Amoxicillin** (better oral absorption, unaffected by food).\n- **Anti-pseudomonal (Carboxy- & Ureido-penicillins):** **Piperacillin** (+ tazobactam), Ticarcillin, Carbenicillin.\n- **β-Lactamase (Suicide) Inhibitors:** **Clavulanic acid** (with amoxicillin), **Sulbactam** (with ampicillin), **Tazobactam** (with piperacillin).",
      },
      {
        sectionKey: "moa-drawbacks",
        heading: "2. Mechanism of Action & Drawbacks of Penicillin G",
        contentMd:
          "- **MOA (Bactericidal, time-dependent):** Bind **Penicillin-Binding Proteins (PBPs / transpeptidases)** → block peptidoglycan cross-linking → cell wall lysis via bacterial autolysins.\n- **Drawbacks of Natural Penicillin G:**\n  1. **Acid-labile** (destroyed by gastric HCl → poor oral absorption)\n  2. **Short duration** (rapid renal tubular secretion — prolonged by **probenecid**)\n  3. **Destroyed by β-lactamase (penicillinase)**\n  4. **Narrow spectrum** (poor Gram-negative coverage)\n  5. **Hypersensitivity** (Type I **anaphylaxis** — commonest serious ADR; cross-reactivity!) & Jarisch-Herxheimer reaction (syphilis).",
      },
    ],
    mcqs: [
      {
        stem: "How does Clavulanic acid restore the activity of Amoxicillin against β-lactamase-producing bacteria?",
        difficulty: "FOUNDATION",
        explanation: "Clavulanic acid is a suicide β-lactamase inhibitor that irreversibly binds and inactivates bacterial penicillinases, protecting amoxicillin from hydrolysis.",
        options: [
          { label: "A", text: "Inhibiting bacterial 50S ribosomal subunit", isCorrect: false, explanation: "Macrolide/clindamycin mechanism." },
          { label: "B", text: "Irreversibly inhibiting bacterial β-lactamase enzymes", isCorrect: true, explanation: "Correct: protects amoxicillin without significant intrinsic antibacterial activity." },
          { label: "C", text: "Blocking renal tubular secretion of amoxicillin", isCorrect: false, explanation: "That is the action of probenecid." },
          { label: "D", text: "Altering PBP2a in MRSA", isCorrect: false, explanation: "Clavulanic acid does not restore activity against MRSA." },
        ],
      },
      {
        stem: "Which penicillin derivative is specifically suited for oral therapy of Streptococcal pharyngitis AND is acid-stable?",
        difficulty: "FOUNDATION",
        explanation: "Penicillin V (phenoxymethylpenicillin) is acid-stable for oral dosing, whereas Penicillin G is rapidly inactivated by gastric acid.",
        options: [
          { label: "A", text: "Penicillin G (benzylpenicillin)", isCorrect: false, explanation: "Acid-labile; requires parenteral administration." },
          { label: "B", text: "Penicillin V (phenoxymethylpenicillin)", isCorrect: true, explanation: "Correct: acid-resistant natural penicillin for oral use." },
          { label: "C", text: "Piperacillin", isCorrect: false, explanation: "Parenteral anti-pseudomonal penicillin." },
          { label: "D", text: "Methicillin", isCorrect: false, explanation: "Not used orally or clinically (nephritis risk)." },
        ],
      },
    ],
    saq: {
      stem: "Classify penicillins, list five drawbacks of Penicillin G, and explain how semi-synthetic penicillins overcome them (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Classes: Natural (Pen G, Pen V), β-lactamase-resistant (Cloxacillin), Aminopenicillins (Ampicillin/Amoxicillin), Anti-pseudomonal (Piperacillin), + β-lactamase inhibitors (Clavulanate/Tazobactam).\nDrawbacks of Pen G: Acid-labile (→ Pen V/Amoxicillin), short t½ (→ Benzathine/Procaine/Probenecid), penicillinase-sensitive (→ Cloxacillin/Clavulanate), narrow spectrum (→ Aminopenicillins/Piperacillin), allergy/anaphylaxis.",
    },
    flashcards: [
      { front: "Why does Amoxicillin + Clavulanate NOT kill MRSA?", back: "MRSA resistance is due to altered target PBP2a (mecA gene), NOT β-lactamase production." },
      { front: "Drug used to prolong Penicillin G half-life by blocking tubular secretion?", back: "Probenecid (competitively inhibits OAT-mediated renal secretion)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "ccb-classification-drugs-uses-moa-adr",
    summary:
      "Calcium Channel Blockers (DHP vs Non-DHP): L-type Ca²⁺ channel blockade, vascular vs cardiac selectivity, angina/HTN/arrhythmia indications, ankle oedema, and critical beta-blocker warning.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "classification",
        heading: "1. Classification & Tissue Selectivity",
        contentMd:
          "| Subclass | Prototypes | Primary Tissue Site | Key Effects |\n| --- | --- | --- | --- |\n| **Dihydropyridines (DHP)** | **Amlodipine**, Nifedipine, Cilnidipine, Nimodipine | **Vascular smooth muscle > Heart** | Potent **arteriolar vasodilation** (↓ TPR); reflex tachycardia (minimal with long-acting amlodipine) |\n| **Phenylalkylamine (Non-DHP)** | **Verapamil** | **Heart (SA/AV node) > Vessels** | ↓ HR, ↓ AV conduction, ↓ contractility, constipation |\n| **Benzothiazepine (Non-DHP)** | **Diltiazem** | Intermediate (Heart + Vessels) | Balanced vasodilation + nodal suppression |",
      },
      {
        sectionKey: "moa-uses-adr",
        heading: "2. MOA, Therapeutic Uses & Adverse Effects",
        contentMd:
          "- **MOA:** Block voltage-gated **L-type Ca²⁺ channels** → ↓ intracellular Ca²⁺ → arteriolar smooth muscle relaxation (DHPs) and slowed SA/AV nodal depolarisation (Non-DHPs).\n- **Uses:** **Hypertension** (first-line — DHPs), **classic & Prinzmetal variant angina**, **SVT/AF rate control** (Verapamil/Diltiazem), **Raynaud's phenomenon** (Nifedipine), **subarachnoid haemorrhage vasospasm** (**Nimodipine**!), migraine prophylaxis.\n- **ADRs:** **Peripheral/ankle oedema** (precapillary arteriolar dilation without venodilation — NOT fluid overload, so *diuretics don't fix it; add ACEI!*), flushing, headache, **gingival hyperplasia**, **constipation (Verapamil)**, AV block / worsening HFrEF (Non-DHPs).\n- **Critical Caution:** **Avoid Verapamil + Beta-blocker** together → risk of severe bradycardia, **complete heart block**, and cardiac arrest.",
      },
    ],
    mcqs: [
      {
        stem: "Which Calcium Channel Blocker is selectively used to reduce cerebral vasospasm following aneurysmal subarachnoid haemorrhage (SAH)?",
        difficulty: "FOUNDATION",
        explanation: "Nimodipine is a lipid-soluble DHP that crosses the blood-brain barrier and preferentially reduces cerebral vasospasm after SAH.",
        options: [
          { label: "A", text: "Verapamil", isCorrect: false, explanation: "Predominantly cardiac nodal blocker." },
          { label: "B", text: "Nimodipine", isCorrect: true, explanation: "Correct: DOC for preventing delayed cerebral ischaemia after SAH." },
          { label: "C", text: "Diltiazem", isCorrect: false, explanation: "Used for HTN, angina, and AF rate control." },
          { label: "D", text: "Amlodipine", isCorrect: false, explanation: "Standard long-acting antihypertensive DHP." },
        ],
      },
      {
        stem: "Which combination is hazardous due to additive SA/AV nodal suppression and risk of complete heart block?",
        difficulty: "FOUNDATION",
        explanation: "Combining non-DHP CCBs (especially verapamil) with beta-blockers markedly depresses AV conduction and myocardial contractility.",
        options: [
          { label: "A", text: "Amlodipine + ACE inhibitor", isCorrect: false, explanation: "Beneficial; ACEI actually reduces DHP ankle oedema." },
          { label: "B", text: "Verapamil + Propranolol", isCorrect: true, explanation: "Correct: risk of severe bradycardia, AV block, and heart failure." },
          { label: "C", text: "Nifedipine + Beta-blocker", isCorrect: false, explanation: "Often useful together in classic angina." },
          { label: "D", text: "Amlodipine + Thiazide", isCorrect: false, explanation: "Safe routine antihypertensive combination." },
        ],
      },
    ],
    saq: {
      stem: "Classify Calcium Channel Blockers and compare Amlodipine with Verapamil (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Classes: DHPs (Amlodipine, Nifedipine, Nimodipine) vs Non-DHPs (Phenylalkylamine: Verapamil; Benzothiazepine: Diltiazem).\nCompare: Site (vascular vs cardiac nodal), uses (HTN/angina/Raynaud's vs SVT/AF/angina), ADRs (ankle oedema/flushing/gingival hyperplasia vs constipation/AV block/negative inotropy). Caution: Never combine verapamil + β-blocker.",
    },
    flashcards: [
      { front: "Why does Amlodipine cause ankle oedema and which drug class helps reverse it?", back: "Selective precapillary arteriolar dilation raises capillary hydrostatic pressure. Adding an ACEI/ARB dilates postcapillary venules, easing oedema." },
      { front: "Non-DHP CCB most notorious for causing constipation?", back: "Verapamil (blocks L-type Ca²⁺ channels in colonic smooth muscle)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "pharmacotherapy-of-op-poisoning",
    summary:
      "Emergency cholinergic crisis from organophosphate insecticides: DUMBELS clinical features, life-saving Atropine endpoint, Oxime (Pralidoxime) aging window, and supportive management.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "pathophysiology",
        heading: "1. Mechanism & Clinical Features (DUMBELS)",
        contentMd:
          "- **Mechanism:** Organophosphates (e.g., malathion, parathion) **irreversibly phosphorylate acetylcholinesterase (AChE)** → massive **ACh accumulation** at muscarinic, nicotinic, and CNS synapses.\n- **Muscarinic crisis (`DUMBELS`):** **D**iarrhoea, **U**rination, **M**iosis (**pinpoint pupils**), **B**ronchorrhoea / **B**ronchospasm *(main lethal cause!)* / **B**radycardia, **E**mesis, **L**acrimation, **S**alivation/sweating.\n- **Nicotinic signs:** Fasciculations, muscle weakness, **respiratory muscle paralysis**.\n- **CNS signs:** Confusion, seizures, coma.",
      },
      {
        sectionKey: "management",
        heading: "2. Stepwise Emergency Pharmacotherapy",
        contentMd:
          "1. **Stabilisation & Decontamination:** Airway/O2/ventilation, remove contaminated clothing, wash skin with soap & water (avoid self-contamination!).\n2. **Atropine (FIRST & MOST LIFESAVING DRUG):** Competitive **muscarinic antagonist** (crosses BBB). Give **IV bolus (2 mg, double every 5–10 min)** until **atropinisation endpoint** — **clear lungs (dry secretions / abolished bronchorrhoea)**, HR >80–100, systolic BP >80. *(Note: Atropine does **NOT** reverse nicotinic muscle paralysis!)*\n3. **Oximes — Pralidoxime (2-PAM) / Obidoxime:** **AChE reactivator** — dephosphorylates enzyme **BEFORE 'aging'** (loss of alkyl group makes bond permanently irreversible!). Reverses **nicotinic skeletal muscle paralysis**.\n4. **Benzodiazepines (Diazepam):** Control OP-induced seizures and agitation.",
      },
    ],
    mcqs: [
      {
        stem: "Which clinical endpoint is the most critical target when titrating IV Atropine in severe Organophosphate poisoning?",
        difficulty: "FOUNDATION",
        explanation: "Reversing life-threatening bronchorrhoea and bronchospasm (clear lung auscultation) is the essential endpoint of atropinisation — dilated pupils alone are NOT sufficient.",
        options: [
          { label: "A", text: "Fixed maximal mydriasis alone", isCorrect: false, explanation: "Pupils lag behind pulmonary clearance and may be unreliable." },
          { label: "B", text: "Clearing of pulmonary secretions / bronchorrhoea (dry chest)", isCorrect: true, explanation: "Correct: bronchorrhoea and bronchospasm are the chief immediate causes of death." },
          { label: "C", text: "Complete reversal of skeletal muscle fasciculations", isCorrect: false, explanation: "Atropine does NOT block nicotinic NMJ receptors — give pralidoxime." },
          { label: "D", text: "Body temperature > 39°C", isCorrect: false, explanation: "Indicates atropine toxicity." },
        ],
      },
      {
        stem: "Why must Pralidoxime (2-PAM) be administered early in Organophosphate poisoning?",
        difficulty: "FOUNDATION",
        explanation: "Over time the phosphorylated AChE undergoes 'aging' (dealkylation), permanently preventing oxime-mediated reactivation.",
        options: [
          { label: "A", text: "To beat enzyme 'aging' before phosphorylation becomes irreversible", isCorrect: true, explanation: "Correct: oximes can only reactivate un-aged phosphorylated AChE." },
          { label: "B", text: "Because pralidoxime acts purely as a muscarinic antagonist", isCorrect: false, explanation: "That is atropine's role." },
          { label: "C", text: "To induce emesis before gastric absorption", isCorrect: false, explanation: "Not an emetic." },
          { label: "D", text: "To block GABA receptors and treat seizures", isCorrect: false, explanation: "Benzodiazepines treat seizures." },
        ],
      },
    ],
    saq: {
      stem: "Outline the emergency pharmacotherapy of Organophosphate poisoning and state why Atropine alone is insufficient (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Features: Muscarinic (DUMBELS, bronchorrhoea), Nicotinic (fasciculations/paralysis), CNS (seizures).\nTreatment: (1) ABC & skin decontamination; (2) IV Atropine (double q5–10 min until clear lungs/dry secretions); (3) Pralidoxime/2-PAM (reactivates AChE before aging — reverses nicotinic paralysis!); (4) Diazepam for seizures.\nWhy atropine alone fails: Cannot block nicotinic NMJ receptors, so respiratory muscle paralysis persists without oximes + ventilation.",
    },
    flashcards: [
      { front: "Why is Physostigmine / Neostigmine contraindicated in OP poisoning?", back: "They are cholinesterase inhibitors and would fatally worsen the cholinergic crisis." },
      { front: "What does 'aging' mean in Organophosphate poisoning?", back: "Spontaneous loss of an alkyl group from the phosphorylated AChE complex, making the bond resistant to oxime reactivation." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "mdr-tb-regimen-2nd-line-anti-tb-drugs-group-a-b-c",
    summary:
      "WHO / NTEP grouping of second-line anti-tubercular drugs (Groups A, B, C), all-oral BPaLM/longer MDR-TB regimen concepts, and major adverse effects to monitor.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "who-groups",
        heading: "1. Second-Line Anti-TB Drug Classification (WHO Groups A, B, C)",
        contentMd:
          "| Group | Priority Role | Drugs Included | Key Adverse Effects |\n| --- | --- | --- | --- |\n| **Group A** | **Prioritise ALL three** | **Levofloxacin / Moxifloxacin**, **Bedaquiline (Bdq)**, **Linezolid (Lzd)** | FQ: QTc/tendinitis · Bdq: **QTc prolongation**, hepatotoxicity · Lzd: **myelosuppression, optic/peripheral neuropathy** |\n| **Group B** | Add 1 or both | **Clofazimine**, **Cycloserine** (or terizidone) | Clofazimine: skin discolouration, QTc · Cycloserine: **psychosis, seizures, depression** |\n| **Group C** | Add to complete regimen | Ethambutol, **Delamanid**, **Pretomanid**, Pyrazinamide, Imipenem/Meropenem, Amikacin, Ethionamide, PAS | Amikacin: ototoxicity/nephrotoxicity · Ethionamide: GI upset, hypothyroidism |",
      },
      {
        sectionKey: "regimens",
        heading: "2. Core MDR-TB Regimen Principles",
        contentMd:
          "- **Definition:** Resistance to **both Isoniazid (H) and Rifampicin (R)**.\n- **Modern shift:** **All-oral shorter regimens** (such as **BPaLM** — *Bedaquiline, Pretomanid, Linezolid, Moxifloxacin* where eligible per updated WHO/NTEP guidance) increasingly replace older toxic injectable-containing regimens.\n- **Longer all-oral regimen (18–20 months):** Built from **all 3 Group A drugs + ≥1 Group B drug** (adding Group C if any A/B drug cannot be used).\n- **Safety note:** Never add a **single drug** to a failing regimen (amplifies resistance!).",
      },
    ],
    mcqs: [
      {
        stem: "Which three drugs comprise WHO Group A (highest priority) in second-line MDR-TB regimens?",
        difficulty: "INTERMEDIATE",
        explanation: "Group A consists of a later-generation fluoroquinolone (levofloxacin/moxifloxacin), Bedaquiline, and Linezolid.",
        options: [
          { label: "A", text: "Amikacin, PAS, and Ethionamide", isCorrect: false, explanation: "These are Group C fallback agents." },
          { label: "B", text: "Levofloxacin/Moxifloxacin, Bedaquiline, and Linezolid", isCorrect: true, explanation: "Correct: core backbone of modern all-oral MDR-TB therapy." },
          { label: "C", text: "Clofazimine, Cycloserine, and Delamanid", isCorrect: false, explanation: "Clofazimine & Cycloserine are Group B; Delamanid is Group C." },
          { label: "D", text: "Streptomycin, Kanamycin, and Capreomycin", isCorrect: false, explanation: "Older injectables largely phased out of first-choice all-oral regimens." },
        ],
      },
      {
        stem: "Which serious adverse effect requires regular ECG monitoring during Bedaquiline and fluoroquinolone co-therapy?",
        difficulty: "FOUNDATION",
        explanation: "Bedaquiline, fluoroquinolones, clofazimine, and delamanid all prolong the QTc interval, risking torsades de pointes.",
        options: [
          { label: "A", text: "Severe bronchospasm", isCorrect: false, explanation: "Not a classic Bdq/FQ toxicity." },
          { label: "B", text: "QTc interval prolongation", isCorrect: true, explanation: "Correct: monitor baseline and serial ECGs + K⁺/Mg²⁺." },
          { label: "C", text: "Hypoglycaemic coma", isCorrect: false, explanation: "Not typical." },
          { label: "D", text: "Cushing's syndrome", isCorrect: false, explanation: "Seen with chronic corticosteroids." },
        ],
      },
    ],
    saq: {
      stem: "Classify second-line anti-tubercular drugs into WHO Groups A, B, and C with one major adverse effect of each Group A drug (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Group A: Levofloxacin/Moxifloxacin (QTc/tendinopathy), Bedaquiline (QTc/hepatotoxicity), Linezolid (myelosuppression/optic & peripheral neuropathy).\nGroup B: Clofazimine, Cycloserine/terizidone.\nGroup C: Delamanid, Pretomanid, Ethambutol, Pyrazinamide, Amikacin, Ethionamide, PAS, Carbapenems.\nNote shift to all-oral regimens (e.g., BPaLM).",
    },
    flashcards: [
      { front: "Mechanism of Bedaquiline?", back: "Inhibits mycobacterial ATP synthase (proton pump), blocking energy generation in both replicating and dormant bacilli." },
      { front: "Psychiatric side effect strongly linked to Cycloserine?", back: "Depression, psychosis, anxiety, and suicidal ideation (also seizures; give pyridoxine)." },
    ],
  },
];
