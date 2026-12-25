import type { Phase3LessonSeed } from "./types";

export const REMAINING_5STAR_PHARM: Phase3LessonSeed[] = [
  {
    subject: "PHARMACOLOGY",
    topicSlug: "tca-v-s-ssri",
    summary:
      "Comparison of Tricyclic Antidepressants (Amitriptyline, Imipramine) vs Selective Serotonin Reuptake Inhibitors (Fluoxetine, Sertraline, Escitalopram): mechanism, safety in overdose, ADRs, and uses.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "comparison",
        heading: "1. Direct Comparison: TCA vs SSRI",
        contentMd:
          "| Feature | TCAs (Amitriptyline, Imipramine) | SSRIs (Fluoxetine, Sertraline, Escitalopram) |\n| --- | --- | --- |\n| Mechanism | Non-selective inhibition of **5-HT + NE reuptake** + blocks **M1, H1, α1** | **Selective inhibition of 5-HT reuptake (SERT)** |\n| First-line status | Second-line (except neuropathic pain/migraine) | **First-line** for MDD, OCD, PTSD, panic, GAD |\n| **Anticholinergic / Sedation** | **Marked** (dry mouth, constipation, urinary retention, blurred vision, drowsiness) | Minimal / none |\n| **Cardiotoxicity / Overdose** | **High lethality!** (3 C's: **Coma, Convulsions, Cardiotoxicity — QRS widening/arrhythmias**) | **Wide safety margin** in overdose |\n| Sexual dysfunction | Moderate | **Common** (delayed ejaculation, ↓ libido) |\n| Classic toxicity | Arrhythmias (treat with **IV NaHCO3**) | **Serotonin syndrome** (with MAOIs/tramadol — hyperthermia, clonus, agitation!) |",
      },
      {
        sectionKey: "clinical-pearls",
        heading: "2. Special Clinical Pearls",
        contentMd:
          "- **Fluoxetine:** Longest t½ (norfluoxetine metabolite — weeks); least withdrawal; requires **5-week washout** before starting an MAOI.\n- **Sertraline:** Preferred SSRI in **cardiovascular disease** and **pregnancy/lactation**.\n- **Amitriptyline:** Widely used at low doses for **neuropathic pain** and **migraine prophylaxis**; **Imipramine** for **nocturnal enuresis** (historical/refractory cases).",
      },
    ],
    mcqs: [
      {
        stem: "Which antidepressant class is strictly preferred as first-line therapy in Major Depressive Disorder primarily because of its wide safety margin in overdose?",
        difficulty: "FOUNDATION",
        explanation: "SSRIs lack the lethal Na⁺-channel cardiotoxicity, anticholinergic burden, and seizure risk seen in TCA overdose.",
        options: [
          { label: "A", text: "TCAs (e.g., amitriptyline)", isCorrect: false, explanation: "High overdose lethality (QRS widening, arrhythmias, seizures)." },
          { label: "B", text: "SSRIs (e.g., sertraline, escitalopram)", isCorrect: true, explanation: "Correct: selective SERT blockade gives vastly superior safety." },
          { label: "C", text: "Non-selective MAOIs", isCorrect: false, explanation: "Hypertensive cheese reaction and severe drug interactions." },
          { label: "D", text: "Barbiturates", isCorrect: false, explanation: "Not antidepressants; high respiratory-depression risk." },
        ],
      },
      {
        stem: "What is the specific emergency antidote for QRS widening and ventricular arrhythmias in Tricyclic Antidepressant (TCA) overdose?",
        difficulty: "INTERMEDIATE",
        explanation: "IV Sodium Bicarbonate raises serum pH and extracellular Na⁺, overcoming TCA blockade of cardiac fast sodium channels.",
        options: [
          { label: "A", text: "Flumazenil", isCorrect: false, explanation: "Benzodiazepine antagonist (can precipitate seizures in mixed TCA overdose!)." },
          { label: "B", text: "IV Sodium Bicarbonate", isCorrect: true, explanation: "Correct: reverses cardiac Na⁺-channel blockade and QRS prolongation." },
          { label: "C", text: "Naloxone", isCorrect: false, explanation: "Opioid antagonist." },
          { label: "D", text: "Protamine sulphate", isCorrect: false, explanation: "Heparin antidote." },
        ],
      },
    ],
    saq: {
      stem: "Compare Tricyclic Antidepressants (TCAs) and Selective Serotonin Reuptake Inhibitors (SSRIs) (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Contrast mechanism (5-HT/NE + M1/H1/α1 blockade vs selective SERT blockade), first-line uses, side-effect profile (anticholinergic/orthostasis/sedation vs sexual dysfunction/GI/serotonin syndrome), and overdose lethality (TCA 3 C's, IV NaHCO3 antidote vs SSRI wide margin).",
    },
    flashcards: [
      { front: "Triad of '3 C's' in TCA overdose?", back: "Coma · Convulsions · Cardiotoxicity (QRS prolongation, torsades/arrhythmias; treat with IV NaHCO3)." },
      { front: "Which SSRI has the longest half-life requiring a 5-week washout before MAOI therapy?", back: "Fluoxetine (due to its active metabolite norfluoxetine)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "pharmacotherapy-of-glaucoma",
    summary:
      "Intraocular pressure-lowering drugs for Primary Open-Angle Glaucoma (PGF2α analogues, β-blockers, α2 agonists, CAIs, miotics) and emergency management of Acute Angle-Closure Glaucoma.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "open-angle",
        heading: "1. Drugs for Open-Angle Glaucoma (Mechanism Summary)",
        contentMd:
          "| Drug Class | Prototype | Primary Mechanism | Key Side Effects |\n| --- | --- | --- | --- |\n| **PGF2α Analogues** (*1st line!*) | **Latanoprost**, Bimatoprost | ↑ **Uveoscleral outflow** | Iris hyperpigmentation, eyelash growth, cystoid macular oedema |\n| **Topical β-Blockers** | **Timolol**, Betaxolol (β1) | ↓ **Aqueous humour secretion** | Systemic bronchospasm/bradycardia (**nasolacrimal occlusion!**) |\n| **α2 Agonists** | **Brimonidine** | ↓ secretion + ↑ uveoscleral outflow | Allergic conjunctivitis, CNS sedation in infants |\n| **Carbonic Anhydrase Inhibitors** | **Dorzolamide** (topical), Acetazolamide (IV/oral) | ↓ **Aqueous secretion** | Sulpha allergy, metallic taste, acidosis (systemic) |\n| **Miotics (Cholinergics)** | **Pilocarpine** | Contracts ciliary muscle → ↑ **trabecular outflow** | Brow ache, myopia, miosis, retinal detachment risk |",
      },
      {
        sectionKey: "angle-closure",
        heading: "2. Acute Angle-Closure Glaucoma (Ophthalmic Emergency)",
        contentMd:
          "1. **IV Acetazolamide** (500 mg) — rapid ↓ aqueous production\n2. **IV Mannitol** (20% osmotic agent) — acutely shrinks vitreous volume\n3. **Topical Timolol / Brimonidine** — further ↓ secretion\n4. **Topical Pilocarpine** (once IOP falls below ~40 mmHg so iris sphincter regains perfusion!) → constricts pupil & opens angle\n5. Definitive: **Laser peripheral iridotomy**.",
      },
    ],
    mcqs: [
      {
        stem: "Which topical drug class is first-line monotherapy for Primary Open-Angle Glaucoma and lowers IOP mainly by increasing uveoscleral outflow?",
        difficulty: "FOUNDATION",
        explanation: "PGF2α analogues (latanoprost, bimatoprost) are dosed once nightly, achieve potent IOP reduction via uveoscleral outflow, and have minimal systemic toxicity.",
        options: [
          { label: "A", text: "PGF2α analogues (e.g., latanoprost)", isCorrect: true, explanation: "Correct: first-line agent increasing uveoscleral outflow." },
          { label: "B", text: "Topical atropine", isCorrect: false, explanation: "Mydriatic — strictly contraindicated in glaucoma!" },
          { label: "C", text: "Topical dexamethasone", isCorrect: false, explanation: "Steroids can INCREASE IOP (steroid-induced glaucoma)." },
          { label: "D", text: "Topical phenylephrine", isCorrect: false, explanation: "Mydriatic risk for angle closure." },
        ],
      },
      {
        stem: "How does topical Timolol lower intraocular pressure?",
        difficulty: "FOUNDATION",
        explanation: "Beta-blockers reduce cAMP inside ciliary epithelium, decreasing aqueous humour secretion.",
        options: [
          { label: "A", text: "Decreasing aqueous humour production", isCorrect: true, explanation: "Correct: blocks β-receptors on ciliary epithelium." },
          { label: "B", text: "Inducing miosis via M3 receptor", isCorrect: false, explanation: "Mechanism of pilocarpine." },
          { label: "C", text: "Osmotically shrinking vitreous humour", isCorrect: false, explanation: "Mechanism of IV mannitol." },
          { label: "D", text: "Increasing uveoscleral outflow exclusively", isCorrect: false, explanation: "Primary mechanism of latanoprost." },
        ],
      },
    ],
    saq: {
      stem: "Classify drugs used in glaucoma by mechanism of action and outline emergency management of acute angle-closure glaucoma (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Decrease production: β-blockers (timolol), CAIs (dorzolamide/acetazolamide), α2 agonist (brimonidine).\nIncrease outflow: Uveoscleral — PGF2α analogues (latanoprost); Trabecular — miotics (pilocarpine).\nOsmotic: IV mannitol.\nAcute angle-closure: IV acetazolamide + IV mannitol + topical timolol/brimonidine + pilocarpine (once IOP drops) → laser iridotomy.",
    },
    flashcards: [
      { front: "Two hallmark cosmetic side effects of Latanoprost?", back: "Permanent brown hyperpigmentation of the iris and lengthening/darkening of eyelashes (hypertrichosis)." },
      { front: "Simple bedside technique to reduce systemic absorption of Timolol eye drops?", back: "Punctal (nasolacrimal) occlusion with finger for 1–2 minutes after instillation." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "classification-of-antimalarials",
    summary:
      "Complete antimalarial classification by stage of Plasmodium life cycle (causal prophylactic, blood schizontocide, radical cure, gametocytocide) plus key Chloroquine & Primaquine facts.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "clinical-classification",
        heading: "1. Classification by Life-Cycle Stage Targeted",
        contentMd:
          "- **Causal Prophylactics (primary liver schizonts):** **Proguanil**, **Primaquine**, Pyrimethamine\n- **Clinical Curative / Blood Schizontocides (terminate fever):**\n  - *4-Aminoquinolines:* **Chloroquine**, Amodiaquine\n  - *Artemisinin derivatives:* **Artesunate, Artemether, DHA** (fastest — used in **ACT**)\n  - *Quinoline-methanol / Cinchona:* **Quinine, Mefloquine**\n  - *Arylaminoalcohol:* **Lumefantrine**\n  - *Antifolates:* **Pyrimethamine + Sulphadoxine (SP)**, Proguanil\n  - *Naphthoquinone:* **Atovaquone** (+ Proguanil)\n  - *Antibiotics (slow):* **Doxycycline**, Clindamycin\n- **Radical Curative (dormant hypnozoites — *P. vivax / ovale*):** **Primaquine** (14 days; **rule out G6PD deficiency!**), Tafenoquine\n- **Gametocytocides (block transmission):** **Primaquine** (*P. falciparum* single dose!), **ACT**.",
      },
      {
        sectionKey: "chloroquine-quinine",
        heading: "2. Key Drug Pearls: Chloroquine & Quinine",
        contentMd:
          "- **Chloroquine:** Still drug of choice for **chloroquine-sensitive *P. vivax*** (safe in **pregnancy!**). **MOA:** Concentrates in acidic food vacuole, blocks **haem polymerase** (haem → haemozoin) → toxic free haem lyses parasite. ADRs: GI upset, pruritus, **irreversible 'bull's-eye' retinopathy** (long-term high dose).\n- **Quinine:** Legacy drug for severe malaria (now **IV Artesunate is preferred!**). Classic ADRs: **Cinchonism** (tinnitus, headache, blurred vision), **severe hyperinsulinaemic hypoglycaemia**, QTc prolongation.",
      },
    ],
    mcqs: [
      {
        stem: "Which drug is used for radical cure of Plasmodium vivax to eradicate dormant hepatic hypnozoites?",
        difficulty: "FOUNDATION",
        explanation: "Primaquine destroys dormant liver hypnozoites of P. vivax and P. ovale; always check G6PD status first.",
        options: [
          { label: "A", text: "Chloroquine", isCorrect: false, explanation: "Blood schizontocide only; does not kill hypnozoites." },
          { label: "B", text: "Primaquine", isCorrect: true, explanation: "Correct: eradicates hypnozoites (radical cure) and P. falciparum gametocytes." },
          { label: "C", text: "Quinine", isCorrect: false, explanation: "Blood schizontocide; ineffective on liver stages." },
          { label: "D", text: "Lumefantrine", isCorrect: false, explanation: "Long-acting ACT blood schizontocide partner." },
        ],
      },
      {
        stem: "Which classic triad defines 'Cinchonism' caused by Quinine toxicity?",
        difficulty: "FOUNDATION",
        explanation: "Quinine causes tinnitus/deafness, vertigo/headache, nausea, and blurred vision (cinchonism) — alongside hypoglycaemia.",
        options: [
          { label: "A", text: "Tinnitus, headache/vertigo, and blurred vision", isCorrect: true, explanation: "Correct: classic dose-related cinchonism syndrome." },
          { label: "B", text: "Moon face, purple striae, and buffalo hump", isCorrect: false, explanation: "Cushing's syndrome from corticosteroids." },
          { label: "C", text: "Dry cough, angioedema, and hyperkalaemia", isCorrect: false, explanation: "ACE inhibitor adverse effects." },
          { label: "D", text: "Ototoxicity, nephrotoxicity, and NMJ block", isCorrect: false, explanation: "Aminoglycoside toxicity." },
        ],
      },
    ],
    saq: {
      stem: "Classify antimalarial drugs according to their stage of action and state the mechanism and toxicity of Chloroquine (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Stages: Causal prophylactic (proguanil, primaquine), Blood schizontocides/clinical cure (chloroquine, ACT, quinine, mefloquine, SP, doxycycline), Radical cure/hypnozoitocides (primaquine, tafenoquine), Gametocytocides (primaquine, ACT).\nChloroquine: Inhibits haem polymerase in food vacuole → toxic haem. Toxicity: GI, pruritus, bull's-eye retinopathy (chronic).",
    },
    flashcards: [
      { front: "First-line drug for chloroquine-sensitive P. vivax malaria in pregnancy?", back: "Chloroquine (safe in all trimesters; AVOID primaquine in pregnancy due to unknown foetal G6PD status!)." },
      { front: "Why does Chloroquine remain safe for short courses but require ophthalmoscopy chronically?", back: "Prolonged high cumulative doses (e.g., RA/SLE) cause irreversible retinal pigment deposition ('bull's-eye' maculopathy)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "uses-of-beta-blockers",
    summary:
      "Cardiac and non-cardiac therapeutic indications of β-adrenoceptor antagonists with exact preferred agents for each clinical scenario.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "cardiac-uses",
        heading: "1. Cardiovascular Indications",
        contentMd:
          "- **Hypertension:** Second-line/add-on or compelling indication (post-MI, angina, HFrEF); **Labetalol** in pregnancy.\n- **Chronic Stable Angina:** ↓ HR, ↓ contractility, ↓ O2 demand (**first-line prophylaxis** — avoid abrupt stop!).\n- **Acute MI & Post-MI Secondary Prevention:** Reduces infarct size, arrhythmias & mortality.\n- **Heart Failure (HFrEF):** **ONLY** **Bisoprolol, Carvedilol, Metoprolol succinate** (*start low, go slow*!).\n- **Arrhythmias:** SVT, atrial fibrillation rate control (**Esmolol** IV acutely; **Sotalol** Class III).",
      },
      {
        sectionKey: "non-cardiac-uses",
        heading: "2. High-Yield Non-Cardiac Indications",
        contentMd:
          "- **Thyrotoxicosis / Thyroid Storm:** **Propranolol** (symptom control + inhibits peripheral **T4 → T3**).\n- **Open-Angle Glaucoma:** **Timolol, Betaxolol** (↓ aqueous production).\n- **Migraine Prophylaxis:** **Propranolol, Metoprolol**.\n- **Portal Hypertension / Oesophageal Variceal Bleed Prophylaxis:** **Propranolol, Nadolol, Carvedilol**.\n- **Essential Tremor & Performance Anxiety:** **Propranolol**.\n- **Pheochromocytoma:** Give **ONLY AFTER α-blockade (phenoxybenzamine)** to avoid unopposed α1 hypertensive crisis!\n- **Infantile Haemangioma:** Oral **Propranolol**.",
      },
    ],
    mcqs: [
      {
        stem: "In Pheochromocytoma, why must a beta-blocker NEVER be started before an alpha-blocker?",
        difficulty: "FOUNDATION",
        explanation: "Blocking vasodilating β2 receptors leaves α1 vasoconstriction unopposed, precipitating a dangerous hypertensive crisis.",
        options: [
          { label: "A", text: "Unopposed α1-mediated vasoconstriction triggers severe hypertensive crisis", isCorrect: true, explanation: "Correct: always establish α-blockade first." },
          { label: "B", text: "Beta-blockers destroy adrenal medulla directly", isCorrect: false, explanation: "No cytotoxic adrenal effect." },
          { label: "C", text: "Causes fatal hypoglycaemia within minutes", isCorrect: false, explanation: "Not the primary acute hazard in pheochromocytoma." },
          { label: "D", text: "Blocks catecholamine excretion in urine", isCorrect: false, explanation: "Not the mechanism." },
        ],
      },
      {
        stem: "Which non-cardiac condition benefits from Propranolol BOTH through sympathetic blockade and inhibition of T4 to T3 conversion?",
        difficulty: "FOUNDATION",
        explanation: "Propranolol controls tachycardia/tremor and inhibits peripheral 5'-deiodinase converting T4 to active T3.",
        options: [
          { label: "A", text: "Thyrotoxicosis / Thyroid storm", isCorrect: true, explanation: "Correct: dual symptomatic and peripheral conversion benefit." },
          { label: "B", text: "Primary hypothyroidism", isCorrect: false, explanation: "Treated with levothyroxine." },
          { label: "C", text: "Acute asthma exacerbation", isCorrect: false, explanation: "Propranolol is strictly contraindicated in asthma!" },
          { label: "D", text: "Prinzmetal variant angina", isCorrect: false, explanation: "May worsen coronary vasospasm via unopposed α1." },
        ],
      },
    ],
    saq: {
      stem: "List five cardiovascular and five non-cardiovascular therapeutic uses of beta-blockers with preferred drugs (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "CVS: HTN (labetalol in pregnancy), angina, post-MI, HFrEF (carvedilol/bisoprolol/metoprolol succinate), arrhythmias (esmolol).\nNon-CVS: Thyrotoxicosis (propranolol), glaucoma (timolol), migraine prophylaxis, essential tremor/anxiety, portal HTN/variceal prophylaxis, pheochromocytoma (after α-blockade).",
    },
    flashcards: [
      { front: "Why should chronic beta-blocker therapy NEVER be stopped abruptly?", back: "Receptor upregulation causes rebound tachycardia, worsening angina, hypertension, or myocardial infarction; taper over 1–2 weeks." },
      { front: "Preferred beta-blocker for infantile haemangioma and variceal bleed prophylaxis?", back: "Propranolol (non-selective)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "drugs-for-iron-deficiency-anemia",
    summary:
      "Oral ferrous salts vs parenteral iron formulations (iron sucrose, ferric carboxymaltose), absorption enhancers/inhibitors, response monitoring, and ADRs.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "oral-iron",
        heading: "1. Oral Iron Preparations & Absorption Rules",
        contentMd:
          "- **Preferred:** **Ferrous (Fe²⁺) salts** (much better absorbed than ferric Fe³⁺!): **Ferrous sulphate** (~20% elemental iron), **Ferrous fumarate** (~33%), **Ferrous gluconate** (~12%).\n- **Standard adult dose:** ~100–200 mg elemental iron/day (recent evidence supports alternate-day dosing to ↓ hepcidin & GI side effects).\n- **Enhancers:** **Vitamin C (ascorbic acid)**, gastric acid, empty stomach.\n- **Inhibitors:** **Antacids / PPIs**, **tea/coffee (tannins)**, milk (**Ca²⁺**), tetracyclines/fluoroquinolones (chelation — space by ≥2 h!).\n- **ADRs:** Epigastric pain, nausea, **constipation/diarrhoea**, **black tarry stools** (harmless — counsel patient!).\n- **Monitoring response:** **Reticulocytosis peaks at 7–10 days**; Hb rises **~1 g/dL every 1–2 weeks**; continue **3–6 months after Hb normalises** to replenish ferritin stores.",
      },
      {
        sectionKey: "parenteral-iron",
        heading: "2. Parenteral Iron Preparations & Indications",
        contentMd:
          "- **Preparations:** **Iron sucrose** (IV), **Ferric carboxymaltose (FCM)** (high-dose single IV infusion), Iron dextran (IM/IV — **higher anaphylaxis risk**; requires test dose!), Sodium ferric gluconate.\n- **Key Indications (Rule of I's):**\n  1. **Intolerance** to oral iron (severe GI upset)\n  2. **Impaired absorption** (celiac, post-gastrectomy, IBD)\n  3. **Inadequate response** / ongoing heavy blood loss exceeding oral capacity (e.g., dialysis + EPO)\n  4. **Non-compliance** or severe late-pregnancy deficiency needing rapid repletion.",
      },
    ],
    mcqs: [
      {
        stem: "Which dietary supplement significantly ENHANCES oral absorption of ferrous sulphate?",
        difficulty: "FOUNDATION",
        explanation: "Vitamin C reduces ferric (Fe³⁺) iron to the more absorbable ferrous (Fe²⁺) state and forms soluble chelates.",
        options: [
          { label: "A", text: "Milk / Calcium", isCorrect: false, explanation: "Calcium inhibits iron absorption." },
          { label: "B", text: "Ascorbic acid (Vitamin C)", isCorrect: true, explanation: "Correct: maintains iron in the ferrous (Fe²⁺) state." },
          { label: "C", text: "Tea or coffee", isCorrect: false, explanation: "Tannins/polyphenols strongly inhibit iron absorption." },
          { label: "D", text: "Aluminium antacids", isCorrect: false, explanation: "Raise gastric pH and impair iron absorption." },
        ],
      },
      {
        stem: "How soon after starting effective oral iron therapy does reticulocytosis typically peak?",
        difficulty: "FOUNDATION",
        explanation: "Reticulocyte count rises within 3–5 days and peaks around Days 7–10 before haemoglobin steadily rises.",
        options: [
          { label: "A", text: "6–12 hours", isCorrect: false, explanation: "Too early for erythropoietic marrow response." },
          { label: "B", text: "7–10 days", isCorrect: true, explanation: "Correct: classic earliest reliable laboratory response indicator." },
          { label: "C", text: "6–8 weeks", isCorrect: false, explanation: "Hb is usually near normal by then." },
          { label: "D", text: "6 months", isCorrect: false, explanation: "End of replenishment phase." },
        ],
      },
    ],
    saq: {
      stem: "Enumerate oral and parenteral iron preparations, indications for parenteral iron, and adverse effects of iron therapy (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Oral: Ferrous sulphate/fumarate/gluconate (Fe²⁺); enhancers (Vit C), inhibitors (antacids, tea, milk, PPIs); ADRs (GI upset, constipation, black stools).\nParenteral: Iron sucrose, Ferric carboxymaltose, Iron dextran (anaphylaxis/test dose).\nIndications: Oral intolerance, malabsorption, ongoing severe loss/CKD+EPO, non-compliance.",
    },
    flashcards: [
      { front: "How long should oral iron continue AFTER haemoglobin returns to normal?", back: "For 3–6 additional months to replenish depleted bone marrow/ferritin iron stores." },
      { front: "Which parenteral iron formulation carries the highest anaphylaxis risk?", back: "Iron dextran (always consider a safer modern IV formulation like iron sucrose or ferric carboxymaltose)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "combined-ocp-moa-uses-regimen-adr-c-i",
    summary:
      "Combined Oral Contraceptive Pills (Ethinylestradiol + Progestin): synergistic contraceptive MOA, non-contraceptive benefits, classic ADRs (VTE/ACHES), and WHO absolute contraindications.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "moa-regimen",
        heading: "1. Composition, Mechanism & Regimen",
        contentMd:
          "- **Composition:** **Ethinylestradiol** (low-dose 20–35 µg) + **Progestin** (levonorgestrel, desogestrel, drospirenone).\n- **Mechanism of Action:**\n  - **Progestin (main!):** Suppresses **LH surge** → **blocks ovulation**, thickens **cervical mucus**, renders endometrium unreceptive.\n  - **Oestrogen:** Suppresses **FSH** (prevents dominant follicle maturation), maintains cycle stability (prevents breakthrough bleeding).\n- **Regimen:** 21 active pills + 7 placebo/pill-free days (withdrawal bleed); start within Day 1–5 of menses (or backup contraception for 7 days).",
      },
      {
        sectionKey: "uses-adr-ci",
        heading: "2. Non-Contraceptive Benefits, ADRs & Absolute Contraindications",
        contentMd:
          "- **Non-contraceptive benefits:** Reduces risk of **ovarian & endometrial carcinoma** (50%!), treats **PCOS / acne / hirsutism**, dysmenorrhoea, menorrhagia/IDA, endometriosis.\n- **Serious ADRs:** **Venous thromboembolism (DVT/PE)**, MI/stroke (**markedly amplified by smoking age >35!**), hypertension, hepatic adenoma, gallbladder disease.\n- **Absolute Contraindications:**\n  - History of **VTE/DVT/PE, stroke, or CAD**\n  - **Smoker ≥35 years** (≥15 cigarettes/day)\n  - **Migraine WITH aura**\n  - **Breast cancer** or oestrogen-dependent malignancy\n  - **Uncontrolled hypertension**, active liver disease / liver tumour, **unexplained vaginal bleeding**, early postpartum (<6 wk breastfeeding).",
      },
    ],
    mcqs: [
      {
        stem: "Which hormone component of Combined OCPs is primarily responsible for inhibiting the LH surge and thickening cervical mucus?",
        difficulty: "FOUNDATION",
        explanation: "Progestin provides the primary contraceptive effect by suppressing the mid-cycle LH surge and creating hostile thick cervical mucus.",
        options: [
          { label: "A", text: "Progestin", isCorrect: true, explanation: "Correct: primary ovulation-blocking and mucus-thickening component." },
          { label: "B", text: "Ethinylestradiol alone", isCorrect: false, explanation: "Suppresses FSH and stabilises endometrium." },
          { label: "C", text: "Oxytocin", isCorrect: false, explanation: "Uterotonic hormone." },
          { label: "D", text: "Prolactin", isCorrect: false, explanation: "Lactation hormone." },
        ],
      },
      {
        stem: "Combined OCPs provide significant long-term protection against which pair of malignancies?",
        difficulty: "FOUNDATION",
        explanation: "By preventing repetitive ovulation and opposing unopposed oestrogen proliferation, COCPs cut ovarian and endometrial cancer risk substantially.",
        options: [
          { label: "A", text: "Ovarian and endometrial carcinoma", isCorrect: true, explanation: "Correct: well-established non-contraceptive benefit." },
          { label: "B", text: "Breast and hepatocellular carcinoma", isCorrect: false, explanation: "Slightly increased risk / contraindication." },
          { label: "C", text: "Cervical and lung carcinoma", isCorrect: false, explanation: "Not protected by COCPs." },
          { label: "D", text: "Thyroid and renal carcinoma", isCorrect: false, explanation: "No protective effect." },
        ],
      },
    ],
    saq: {
      stem: "Describe the mechanism of action, non-contraceptive uses, adverse effects, and absolute contraindications of Combined OCPs (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "MOA: Progestin (↓LH surge → anovulation, thick cervical mucus, hostile endometrium) + Oestrogen (↓FSH, cycle stability).\nNon-contraceptive uses: PCOS/acne, dysmenorrhoea, menorrhagia, endometriosis, ↓ ovarian & endometrial cancer risk.\nADRs: Nausea, breakthrough bleeding, VTE/PE, MI/stroke, HTN, hepatic adenoma.\nC/I: Smoker ≥35 yr, prior VTE/CAD/stroke, migraine with aura, breast cancer, active liver disease, unexplained bleeding.",
    },
    flashcards: [
      { front: "Key drug interaction that causes COCP contraceptive failure?", back: "CYP3A4 enzyme inducers (rifampicin, phenytoin, carbamazepine, phenobarbitone) accelerate hormone clearance!" },
      { front: "Warning signs mnemonic for serious COCP complications?", back: "ACHES: Abdominal pain · Chest pain · Headache (severe) · Eye problems · Severe leg pain (DVT)." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "competitive-v-s-non-competitive-antagonism",
    summary:
      "Core pharmacodynamics comparison of Reversible Competitive vs Irreversible/Non-Competitive antagonism: Log Dose-Response Curve shifts, Km/EC50, Emax, and clinical examples.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "comparison",
        heading: "1. Direct Comparison: Competitive vs Non-Competitive Antagonism",
        contentMd:
          "| Feature | Reversible Competitive Antagonist | Non-Competitive / Irreversible Antagonist |\n| --- | --- | --- |\n| Binding site | **Same (orthosteric) active site** | **Allosteric site** OR **covalent irreversible** bond at active site |\n| Overcome by high agonist dose? | **YES (surmountable!)** | **NO (insurmountable!)** |\n| **DRC Shift** | **Parallel shift to the RIGHT** | **Downward shift** (reduced slope & ceiling) |\n| **Potency (EC50 / Kd)** | **Decreased** (EC50 ↑) | Usually **unchanged** (non-competitive allosteric) |\n| **Efficacy (Emax)** | **Unchanged!** | **DECREASED!** |\n| Classic Examples | **Naloxone** vs morphine · **Atropine** vs ACh · **Propranolol** vs isoprenaline · **Flumazenil** vs BZD | **Phenoxybenzamine** vs catecholamines · **Organophosphates** vs AChE · **Aspirin** vs COX-1 |",
      },
      {
        sectionKey: "exam-tip",
        heading: "2. Visualising the Curves & Exam Pearl",
        contentMd:
          "- **Competitive:** Same ceiling (**Emax preserved**), curve marches **rightward** as antagonist dose climbs (measurable via **Schild plot / pA2 value**).\n- **Non-competitive:** Ceiling collapses (**Emax falls**) regardless of agonist dose.\n- *(Note: On organs with **spare receptors**, an irreversible antagonist initially shifts DRC right until spare receptors are exhausted, then Emax drops!)*",
      },
    ],
    mcqs: [
      {
        stem: "On a log dose-response curve, how does a reversible competitive antagonist alter the agonist's EC50 and Emax?",
        difficulty: "FOUNDATION",
        explanation: "Reversible competitive antagonists can be out-competed by higher agonist concentrations, so Emax stays identical while EC50 increases (rightward parallel shift).",
        options: [
          { label: "A", text: "Increases EC50 and leaves Emax unchanged", isCorrect: true, explanation: "Correct: classic parallel rightward shift." },
          { label: "B", text: "Decreases Emax and leaves EC50 unchanged", isCorrect: false, explanation: "Classic profile of non-competitive antagonism." },
          { label: "C", text: "Decreases both EC50 and Emax", isCorrect: false, explanation: "Incorrect." },
          { label: "D", text: "Shifts curve sharply to the left", isCorrect: false, explanation: "Indicates potentiation / synergism." },
        ],
      },
      {
        stem: "Which drug acts as an irreversible (insurmountable) α-adrenoceptor antagonist used pre-operatively in pheochromocytoma?",
        difficulty: "FOUNDATION",
        explanation: "Phenoxybenzamine forms a covalent bond with α-receptors, producing irreversible blockade until new receptors are synthesised.",
        options: [
          { label: "A", text: "Prazosin", isCorrect: false, explanation: "Reversible selective α1 antagonist." },
          { label: "B", text: "Phenoxybenzamine", isCorrect: true, explanation: "Correct: classic covalent irreversible α-blocker." },
          { label: "C", text: "Atropine", isCorrect: false, explanation: "Reversible competitive muscarinic antagonist." },
          { label: "D", text: "Naloxone", isCorrect: false, explanation: "Reversible competitive opioid antagonist." },
        ],
      },
    ],
    saq: {
      stem: "Compare competitive and non-competitive receptor antagonism with respect to DRC shift, EC50, Emax, and examples (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Competitive: Same site, surmountable, parallel rightward DRC shift, EC50 ↑ (↓potency), Emax unchanged (Naloxone, Atropine, Propranolol).\nNon-competitive/Irreversible: Allosteric or covalent, insurmountable, downward DRC shift, Emax ↓ (↓efficacy) (Phenoxybenzamine, OP, Ketamine/NMDA).",
    },
    flashcards: [
      { front: "Mnemonic for Competitive vs Non-Competitive DRC changes?", back: "Competitive = Rightward (EC50 ↑, Emax same) · Non-competitive = Downward (Emax ↓, ceiling drops)." },
      { front: "What does the pA2 value measure?", back: "Potency/affinity of a competitive antagonist (negative log of molar concentration requiring doubling of agonist dose)." },
    ],
  },
];
