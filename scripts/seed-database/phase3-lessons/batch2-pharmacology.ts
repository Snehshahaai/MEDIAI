import type { Phase3LessonSeed } from "./types";

export const BATCH2_PHARMACOLOGY_LESSONS: Phase3LessonSeed[] = [
  {
    subject: "PHARMACOLOGY",
    topicSlug: "classification-of-anti-thyroid-drugs-hyperthyroidism",
    summary:
      "Thioamides (Carbimazole/Methimazole, PTU), ionic inhibitors, iodides, radioactive iodine (¹³¹I), and β-blockers for hyperthyroidism — including pregnancy preferences and agranulocytosis warning.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "classification",
        heading: "1. Classification of Anti-Thyroid Drugs",
        contentMd:
          "1. **Inhibit Hormone Synthesis (Thioamides):** **Carbimazole** (prodrug → **Methimazole**), **Propylthiouracil (PTU)**\n2. **Inhibit Iodide Trapping (Ionic Inhibitors):** Perchlorate, thiocyanate (rarely used — aplastic anaemia risk)\n3. **Inhibit Hormone Release (Iodides):** **Lugol's iodine**, saturated solution of KI (**SSKI**) — *quickest action*, shrinks gland pre-operatively (**Wolff-Chaikoff effect**)\n4. **Destroy Thyroid Tissue:** **Radioactive Iodine (¹³¹I)** (β-emitter; C/I in pregnancy & lactation)\n5. **Adjuncts (Symptom control):** **Propranolol** (blocks β-receptors **AND** inhibits peripheral **T4 → T3** conversion!)",
      },
      {
        sectionKey: "ptu-vs-carbimazole",
        heading: "2. High-Yield Comparison: PTU vs Carbimazole (Methimazole)",
        contentMd:
          "| Feature | Carbimazole / Methimazole | Propylthiouracil (PTU) |\n| --- | --- | --- |\n| Mechanism | Inhibits **thyroid peroxidase (TPO)** (organification & coupling) | Inhibits **TPO + peripheral T4 → T3** deiodinase |\n| Half-life / Dosing | **Longer** (**once daily**) | Shorter (2–3× daily) |\n| **Pregnancy preference** | **2nd & 3rd trimester** (1st tri: aplasia cutis risk) | **1st trimester of pregnancy** & **thyroid storm** |\n| Major toxicity | **Agranulocytosis** (check WBC if sore throat/fever!) | **Agranulocytosis** + **severe hepatotoxicity** (black box) |",
      },
      {
        sectionKey: "clinical-pearls",
        heading: "3. Thyroid Storm & Pre-op Preparation",
        contentMd:
          "- **Thyroid Storm:** **Propranolol** + **PTU** (blocks both synthesis and peripheral T4→T3) + **Iodide** (*given ≥1 hour AFTER PTU* so new iodine isn't used for hormone synthesis!) + **Hydrocortisone** (blocks T4→T3 & treats relative adrenal insufficiency).\n- **Critical patient counselling:** Any fever, sore throat, or mouth ulcers on thioamides requires **immediate discontinuation & CBC** to rule out **agranulocytosis**.",
      },
    ],
    mcqs: [
      {
        stem: "Which anti-thyroid drug is preferred during the FIRST trimester of pregnancy and in thyroid storm because it also inhibits peripheral T4 to T3 conversion?",
        difficulty: "FOUNDATION",
        explanation: "PTU inhibits both TPO and peripheral 5'-deiodinase (T4→T3) and carries lower risk of early embryopathy than methimazole/carbimazole.",
        options: [
          { label: "A", text: "Radioactive iodine (¹³¹I)", isCorrect: false, explanation: "Strictly contraindicated in pregnancy (destroys foetal thyroid)." },
          { label: "B", text: "Propylthiouracil (PTU)", isCorrect: true, explanation: "Correct: drug of choice in 1st trimester and thyroid storm." },
          { label: "C", text: "Levothyroxine", isCorrect: false, explanation: "Used for hypothyroidism, not hyperthyroidism." },
          { label: "D", text: "Potassium perchlorate", isCorrect: false, explanation: "Rarely used due to aplastic anaemia risk." },
        ],
      },
      {
        stem: "A patient started on Carbimazole develops sudden high fever and sore throat after 3 weeks. What is the most urgent concern?",
        difficulty: "FOUNDATION",
        explanation: "Agranulocytosis is the most serious rare ADR of thioamides; stop the drug immediately and obtain an urgent CBC/differential.",
        options: [
          { label: "A", text: "Mild hypothyroidism", isCorrect: false, explanation: "Does not present with acute fever and pharyngitis." },
          { label: "B", text: "Agranulocytosis", isCorrect: true, explanation: "Correct: potentially fatal neutropenia requiring immediate CBC." },
          { label: "C", text: "Thyroid carcinoma", isCorrect: false, explanation: "Not an acute ADR of carbimazole." },
          { label: "D", text: "Hypercalcaemia", isCorrect: false, explanation: "Unrelated to carbimazole." },
        ],
      },
    ],
    saq: {
      stem: "Classify anti-thyroid drugs and compare Propylthiouracil (PTU) with Carbimazole (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Classes: Thioamides (carbimazole, PTU), ionic inhibitors, iodides (Lugol's/SSKI — Wolff-Chaikoff), ¹³¹I, adjunct β-blocker (propranolol).\nPTU vs Carbimazole: Mechanism (TPO + peripheral T4→T3 vs TPO only), dosing (TID vs OD), pregnancy (1st tri vs 2nd/3rd tri), hepatotoxicity (higher in PTU), shared ADR (agranulocytosis).",
    },
    flashcards: [
      { front: "Why is iodide given 1 hour AFTER PTU in thyroid storm?", back: "Blocking TPO first prevents the administered iodide from being used as substrate to synthesise more thyroid hormone." },
      { front: "Dual benefit of Propranolol in hyperthyroidism?", back: "Controls sympathetic symptoms (tachycardia, tremor) AND inhibits peripheral T4 → T3 conversion." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "artemisinin-combination-therapy-act-advantages-regimens-moa",
    summary:
      "Cornerstone first-line therapy for uncomplicated Plasmodium falciparum malaria: rapid free-radical mechanism, why monotherapy is avoided, key ACT regimens, and national guideline relevance.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "moa",
        heading: "1. Artemisinin Derivatives & Mechanism of Action",
        contentMd:
          "- **Derivatives:** **Artesunate** (water-soluble — IV/oral for severe malaria!), **Artemether** (lipid-soluble — IM/oral), **Dihydroartemisinin (DHA)**, **Arteether**.\n- **Mechanism of Action:** Contain a unique **endoperoxide bridge**. Inside the parasitized RBC, **haem iron (Fe²⁺)** cleaves the endoperoxide bridge → generates **cytotoxic free radicals** → alkylates parasite proteins & membranes → **fastest-acting blood schizontocide** available.",
      },
      {
        sectionKey: "advantages",
        heading: "2. Rationale & Advantages of ACT",
        contentMd:
          "Artemisinins have a **very short half-life (1–3 hours)** → if used alone, **recrudescence** is high and resistance emerges rapidly.\n\n**Combining with a long-acting partner drug (ACT) provides:**\n1. **Rapid parasite clearance** (reduces parasite biomass by ~10⁴ per cycle → fast fever resolution).\n2. **Long-acting partner eliminates residual parasites**, preventing **recrudescence**.\n3. **Mutual protection against drug resistance** (low probability of dual mutation).\n4. **Gametocytocidal effect** (reduces malaria transmission).",
      },
      {
        sectionKey: "regimens",
        heading: "3. Standard ACT Regimens (Uncomplicated P. falciparum)",
        contentMd:
          "| ACT Regimen | Key Notes |\n| --- | --- |\n| **Artemether + Lumefantrine (AL)** | 3-day regimen (**take with fatty meal** — boosts lumefantrine absorption!) |\n| **Artesunate + Sulphadoxine-Pyrimethamine (AS+SP)** | Widely used in India's national programme *outside* NE states (where SP resistance exists) |\n| **Artesunate + Mefloquine (AS+MQ)** | Long-acting partner; watch for neuropsychiatric ADRs |\n| **Artesunate + Amodiaquine (AS+AQ)** | Effective in chloroquine-resistant regions |\n| **DHA + Piperaquine (DHA-PPQ)** | Once-daily 3-day regimen; monitor QTc |\n\n**Severe / Cerebral Malaria:** **IV Artesunate** (drug of choice; superior survival vs IV quinine) followed by a full 3-day oral ACT course.",
      },
    ],
    mcqs: [
      {
        stem: "How do artemisinin derivatives rapidly kill intraerythrocytic Plasmodium falciparum parasites?",
        difficulty: "INTERMEDIATE",
        explanation: "Parasite haem iron cleaves the endoperoxide bridge of artemisinins to produce lethal carbon-centred free radicals that damage parasite proteins.",
        options: [
          { label: "A", text: "Inhibition of dihydrofolate reductase (DHFR)", isCorrect: false, explanation: "Mechanism of pyrimethamine/proguanil." },
          { label: "B", text: "Haem-iron cleavage of endoperoxide bridge generating free radicals", isCorrect: true, explanation: "Correct: unique rapid-acting blood schizontocidal mechanism." },
          { label: "C", text: "Blockade of mitochondrial electron transport (bc1)", isCorrect: false, explanation: "Mechanism of atovaquone." },
          { label: "D", text: "Inhibition of bacterial 30S ribosome", isCorrect: false, explanation: "Mechanism of tetracyclines/doxycycline." },
        ],
      },
      {
        stem: "Why should Artemether–Lumefantrine be administered with a fatty meal or milk?",
        difficulty: "FOUNDATION",
        explanation: "Lumefantrine is highly lipophilic; dietary fat dramatically improves its oral bioavailability and prevents treatment failure.",
        options: [
          { label: "A", text: "To reduce severe peptic ulceration", isCorrect: false, explanation: "Not an ulcerogenic NSAID." },
          { label: "B", text: "To significantly enhance oral absorption of lumefantrine", isCorrect: true, explanation: "Correct: lumefantrine requires fat for reliable absorption." },
          { label: "C", text: "To prevent hypoglycaemia caused by artemether", isCorrect: false, explanation: "Quinine causes hypoglycaemia; artemisinins generally do not." },
          { label: "D", text: "To neutralise gastric pH above 7", isCorrect: false, explanation: "Not the pharmacokinetic rationale." },
        ],
      },
    ],
    saq: {
      stem: "Explain the mechanism of action, advantages, and regimens of Artemisinin Combination Therapy (ACT) (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "MOA: Haem-iron cleavage of endoperoxide bridge → free radicals → rapid blood schizontocide.\nAdvantages: Fastest clearance, short t½ covered by long-acting partner preventing recrudescence, reduces resistance, lowers transmission (gametocytocidal).\nRegimens: Artemether-Lumefantrine (with fatty meal), AS+SP (programme note on NE India), AS+Mefloquine, DHA+Piperaquine.\nSevere malaria: IV Artesunate → full oral ACT.",
    },
    flashcards: [
      { front: "Drug of choice for severe / cerebral P. falciparum malaria?", back: "IV Artesunate (followed by a full 3-day oral ACT course once able to tolerate oral therapy)." },
      { front: "Key structural group inside all artemisinins?", back: "Endoperoxide bridge (cleaved by haem iron to form cytotoxic free radicals)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "classification-of-beta-blockers",
    summary:
      "Complete pharmacological classification of β-adrenoceptor antagonists (1st, 2nd, 3rd generation; ISA; cardioselectivity) with high-yield uses, ADRs, and diabetes/asthma caveats.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "classification",
        heading: "1. Classification of Beta-Blockers",
        contentMd:
          "- **1st Generation (Non-selective β1 + β2):** **Propranolol**, Timolol (glaucoma), Nadolol, Sotalol (also K⁺ blocker), Pindolol (with ISA)\n- **2nd Generation (Cardioselective β1):** **Metoprolol**, **Atenolol**, **Bisoprolol**, **Esmolol** (ultra-short IV, t½ ~9 min), Nebivolol/Acebutolol\n- **3rd Generation (Vasodilating β-blockers):**\n  - *β1 + β2 + α1 blockade:* **Carvedilol** (HFrEF, antioxidant), **Labetalol** (HTN in pregnancy / hypertensive emergency)\n  - *β1 + NO release:* **Nebivolol**\n- **Intrinsic Sympathomimetic Activity (ISA / partial agonist):** **Pindolol, Acebutolol, Celiprolol** (less resting bradycardia; avoid post-MI).",
      },
      {
        sectionKey: "uses-adr",
        heading: "2. Major Uses & Key Safety Caveats",
        contentMd:
          "**Mnemonic Uses:** HTN, **Angina**, **Post-MI**, **HFrEF** (*bisoprolol, carvedilol, metoprolol succinate* only!), Arrhythmias, **Thyrotoxicosis** (propranolol), **Migraine prophylaxis**, **Essential tremor**, **Portal HTN / variceal bleed** (propranolol), **Open-angle glaucoma** (timolol).\n\n**Key Contraindications & Warnings:**\n- **Bronchial asthma / severe COPD:** Non-selective β2 blockade precipitates **bronchospasm**.\n- **Propranolol in Diabetes:** **Masks tachycardia/tremor warning signs of hypoglycaemia** (sweating persists — cholinergic!) and slows glycogenolysis recovery.\n- **Decompensated acute heart failure, severe bradycardia, 2nd/3rd degree AV block, Prinzmetal angina.**",
      },
    ],
    mcqs: [
      {
        stem: "Which beta-blocker has the shortest plasma half-life (~9 minutes) due to rapid hydrolysis by RBC esterases?",
        difficulty: "FOUNDATION",
        explanation: "Esmolol is an ultra-short-acting cardioselective β1-blocker given IV for acute supraventricular arrhythmias and perioperative tachycardia.",
        options: [
          { label: "A", text: "Atenolol", isCorrect: false, explanation: "Longer-acting renal-cleared β1-blocker." },
          { label: "B", text: "Esmolol", isCorrect: true, explanation: "Correct: metabolised rapidly by RBC esterases (t½ ~9 min)." },
          { label: "C", text: "Nadolol", isCorrect: false, explanation: "Very long half-life (20–24 h)." },
          { label: "D", text: "Carvedilol", isCorrect: false, explanation: "Oral α1 + β-blocker (t½ ~7–10 h)." },
        ],
      },
      {
        stem: "Which sign of hypoglycaemia is NOT masked by non-selective beta-blockers like Propranolol?",
        difficulty: "FOUNDATION",
        explanation: "Sweating during hypoglycaemia is mediated by sympathetic cholinergic (muscarinic) fibres, so beta-blockers do NOT mask sweating.",
        options: [
          { label: "A", text: "Tachycardia", isCorrect: false, explanation: "Blocked via β1 antagonism." },
          { label: "B", text: "Palpitations", isCorrect: false, explanation: "Blocked via β1 antagonism." },
          { label: "C", text: "Sweating", isCorrect: true, explanation: "Correct: sympathetically driven cholinergic response persists." },
          { label: "D", text: "Tremor", isCorrect: false, explanation: "Blunted via β2 antagonism." },
        ],
      },
    ],
    saq: {
      stem: "Classify beta-blockers with two examples per class and explain why propranolol requires caution in diabetes (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "1st gen non-selective (Propranolol, Timolol), 2nd gen cardioselective β1 (Metoprolol, Atenolol, Bisoprolol, Esmolol), 3rd gen vasodilating (Carvedilol, Labetalol, Nebivolol), ISA (Pindolol, Acebutolol).\nDiabetes caution: Masks hypoglycaemic tachycardia/tremor (sweating remains), delays hepatic glycogenolysis recovery; prefer cardioselective β1 blocker if needed.",
    },
    flashcards: [
      { front: "Three beta-blockers proven to reduce mortality in HFrEF?", back: "Carvedilol, Bisoprolol, and Metoprolol succinate (sustained-release)." },
      { front: "Drug of choice beta-blocker in pregnancy-induced hypertension?", back: "Labetalol (combined α1 and β antagonist)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "classification-of-oral-hypoglycaemic-agents",
    summary:
      "Complete oral antidiabetic classification for Type 2 Diabetes: Metformin, Sulphonylureas, SGLT2 inhibitors, DPP-4 inhibitors, TZDs, and α-glucosidase inhibitors with key comparison.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "classification",
        heading: "1. Classification of Oral Antidiabetic Agents",
        contentMd:
          "1. **Insulin Secretagogues (close K_ATP channel on β-cells):**\n   - *Sulphonylureas:* **Glimepiride, Gliclazide, Glipizide** (2nd gen; risk of **hypoglycaemia & weight gain**)\n   - *Meglitinides:* Repaglinide, Nateglinide (rapid, post-prandial)\n2. **Insulin Sensitisers / Reduce Hepatic Glucose:**\n   - *Biguanide:* **Metformin** (**First-line drug** — activates **AMPK**, no hypoglycaemia, weight-neutral/loss)\n   - *Thiazolidinediones (PPAR-γ agonist):* **Pioglitazone** (oedema, weight gain, bladder cancer caution)\n3. **Incretin-Based Oral Therapy:** *DPP-4 Inhibitors ('-gliptins'):* **Sitagliptin, Vildagliptin, Linagliptin** (weight-neutral, rare pancreatitis)\n4. **Renal Glucose Reabsorption Blockers:** *SGLT2 Inhibitors ('-gliflozins'):* **Empagliflozin, Dapagliflozin** (**heart failure & CKD benefit!** Risk: genital mycotic infections, **euglycaemic DKA**)\n5. **Delay Carb Absorption:** *α-Glucosidase Inhibitors:* **Acarbose, Voglibose** (flatulence; treat hypo with *glucose*, NOT sucrose!).",
      },
      {
        sectionKey: "metformin-vs-su",
        heading: "2. High-Yield Comparison: Metformin vs Sulphonylureas",
        contentMd:
          "| Feature | Metformin (Biguanide) | Sulphonylureas (e.g. Glimepiride) |\n| --- | --- | --- |\n| Primary MOA | Activates **AMPK** → ↓ hepatic gluconeogenesis, ↑ sensitivity | Closes **β-cell K_ATP channels** → ↑ **insulin release** |\n| **Hypoglycaemia risk** | **Minimal / None** (monotherapy) | **High** (especially elderly / renal failure) |\n| **Weight effect** | Weight-neutral or slight loss | **Weight gain** |\n| Major ADR | GI upset, **Vit B12 deficiency**, rare **lactic acidosis** | Hypoglycaemia, weight gain, hypersensitivity |\n| Key C/I | **Severe CKD (eGFR <30)**, acute hypoxia/sepsis | Type 1 DM, severe hepatic/renal disease, pregnancy |",
      },
    ],
    mcqs: [
      {
        stem: "Which oral antidiabetic class produces glycosuria and provides proven cardiorenal protection in Heart Failure and CKD?",
        difficulty: "INTERMEDIATE",
        explanation: "SGLT2 inhibitors (empagliflozin, dapagliflozin) block proximal tubular glucose reabsorption, improving HF hospitalisation and CKD outcomes.",
        options: [
          { label: "A", text: "Sulphonylureas", isCorrect: false, explanation: "Increase hypoglycaemia and weight gain without HF protection." },
          { label: "B", text: "SGLT2 inhibitors (e.g. empagliflozin)", isCorrect: true, explanation: "Correct: major cardiovascular and renal protection; watch for mycotic UTI/euglycaemic DKA." },
          { label: "C", text: "Thiazolidinediones", isCorrect: false, explanation: "Cause fluid retention and actually worsen heart failure!" },
          { label: "D", text: "Alpha-glucosidase inhibitors", isCorrect: false, explanation: "Act locally in intestine to slow carb breakdown." },
        ],
      },
      {
        stem: "Which vitamin deficiency is associated with long-term Metformin therapy?",
        difficulty: "FOUNDATION",
        explanation: "Long-term metformin impairs ileal absorption of Vitamin B12; monitor levels periodically especially with neuropathy/macrocytic anaemia.",
        options: [
          { label: "A", text: "Vitamin C", isCorrect: false, explanation: "Not depleted by metformin." },
          { label: "B", text: "Vitamin B12", isCorrect: true, explanation: "Correct: chronic metformin can cause Vitamin B12 deficiency." },
          { label: "C", text: "Vitamin K", isCorrect: false, explanation: "Not affected by metformin." },
          { label: "D", text: "Vitamin A", isCorrect: false, explanation: "Not affected by metformin." },
        ],
      },
    ],
    saq: {
      stem: "Classify oral hypoglycaemic agents and compare Metformin with Sulphonylureas (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Classes: Biguanide (Metformin), Sulphonylureas (Glimepiride), Meglitinides, TZDs (Pioglitazone), DPP-4i (Sitagliptin), SGLT2i (Empagliflozin), α-glucosidase inhibitors (Acarbose).\nCompare Metformin vs SU: MOA (AMPK/↓gluconeogenesis vs K_ATP/↑insulin), hypo risk (none vs high), weight (neutral/↓ vs gain), ADR (GI/B12/lactic acidosis vs hypo/weight), C/I (eGFR <30 vs T1DM/severe organ failure).",
    },
    flashcards: [
      { front: "Why must Acarbose-induced hypoglycaemia be treated with pure glucose (dextrose) rather than table sugar?", back: "Acarbose inhibits intestinal α-glucosidase/sucrase, preventing digestion of sucrose into absorbable glucose." },
      { front: "Main serious rare adverse effect of Metformin in severe renal failure?", back: "Lactic acidosis (contraindicated if eGFR <30 mL/min/1.73 m²)." },
    ],
  },
];
