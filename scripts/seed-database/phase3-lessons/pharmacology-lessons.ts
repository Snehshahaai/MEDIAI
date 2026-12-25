import type { Phase3LessonSeed } from "./types";

export const PHARMACOLOGY_LESSONS: Phase3LessonSeed[] = [
  {
    subject: "PHARMACOLOGY",
    topicSlug: "ace-inhibitors-moa-drugs-uses-s-e-c-i-ramipril-enalapril-captopril",
    summary:
      "First-line RAAS inhibitors (Captopril, Enalapril, Ramipril, Lisinopril): dual mechanism on Ang II and bradykinin, therapeutic uses, CAPTOPRIL adverse effects, and contraindications.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "classification",
        heading: "1. Prototype Drugs & Classification",
        contentMd:
          "- **Active drug (not prodrug):** **Captopril**, **Lisinopril**\n- **Prodrugs (converted in liver to active '-prilat'):** **Enalapril** (→ enalaprilat), **Ramipril** (→ ramiprilat), **Perindopril**, **Fosinopril** (dual hepatic + renal clearance)\n- **Note:** **Captopril** contains a sulfhydryl (-SH) group → higher risk of taste disturbance (dysgeusia) and rash.",
      },
      {
        sectionKey: "moa",
        heading: "2. Mechanism of Action",
        contentMd:
          "ACE (peptidyl dipeptidase / kininase II) converts **Angiotensin I → Angiotensin II** and degrades **bradykinin**.\n\n**Blocking ACE causes:**\n1. ↓ **Angiotensin II** → arteriolar & venous dilation (↓ TPR / afterload and preload), ↓ sympathetic tone, ↓ cardiac remodelling.\n2. ↓ **Aldosterone** → mild natriuresis and K⁺ retention.\n3. ↑ **Bradykinin** → ↑ NO and PGI2 → additional vasodilation (**also responsible for dry cough & angioedema!**).\n4. **Renal effect:** Selective dilation of **efferent arteriole** → ↓ intraglomerular pressure (renoprotective in diabetes, reduces proteinuria).",
      },
      {
        sectionKey: "uses",
        heading: "3. Therapeutic Uses",
        contentMd:
          "- **Hypertension:** First-line (especially with diabetes, CKD with proteinuria, or heart failure).\n- **Heart Failure (HFrEF):** Cornerstone mortality-reducing therapy (reduces afterload & pathological remodelling).\n- **Post-Myocardial Infarction:** Prevents left ventricular remodelling and improves survival.\n- **Diabetic Nephropathy:** Slows progression of microalbuminuria/macroalbuminuria.\n- **Scleroderma Renal Crisis:** Drug of choice.",
      },
      {
        sectionKey: "adr-ci",
        heading: "4. Adverse Effects & Contraindications",
        contentMd:
          "**Mnemonic — CAPTOPRIL:**\n- **C**ough (persistent dry bradykinin-mediated cough — commonest reason to switch to an ARB)\n- **A**ngioedema (potentially life-threatening)\n- **P**roteinuria / **P**regnancy teratogenicity (**foetal renal dysplasia / oligohydramnios**)\n- **T**aste alteration (dysgeusia — captopril)\n- **O**rthostatic hypotension (first-dose, especially on diuretics)\n- **P**otassium elevation (**hyperkalaemia**)\n- **R**enal impairment (in bilateral renal artery stenosis)\n- **I**ndomethacin/NSAID interaction (blunts effect + acute kidney injury)\n- **L**eukopenia (rare, high-dose captopril)\n\n**Absolute Contraindications:** Pregnancy, **bilateral renal artery stenosis** (or solitary kidney stenosis), history of angioedema, severe hyperkalaemia.",
      },
    ],
    mcqs: [
      {
        stem: "Which mechanism explains the persistent dry cough caused by ACE inhibitors?",
        difficulty: "FOUNDATION",
        explanation:
          "ACE is identical to kininase II, which normally degrades bradykinin. Inhibiting ACE leads to bradykinin and substance P accumulation in airways, triggering a dry cough.",
        options: [
          { label: "A", text: "Direct stimulation of bronchial muscarinic receptors", isCorrect: false, explanation: "ACE inhibitors do not stimulate M3 receptors." },
          { label: "B", text: "Accumulation of bradykinin due to kininase II inhibition", isCorrect: true, explanation: "Correct: switch to an ARB (losartan/telmisartan) which spares bradykinin." },
          { label: "C", text: "Hyperkalaemia-induced bronchospasm", isCorrect: false, explanation: "Hyperkalaemia causes cardiac/neuromuscular toxicity, not dry cough." },
          { label: "D", text: "Decreased nitric oxide synthesis", isCorrect: false, explanation: "Bradykinin increases NO and PGI2." },
        ],
      },
      {
        stem: "ACE inhibitors are strictly contraindicated in which of the following conditions?",
        difficulty: "FOUNDATION",
        explanation:
          "In bilateral renal artery stenosis, GFR depends on Ang II-mediated efferent arteriolar constriction; blocking ACE precipitates acute renal failure. Pregnancy is also an absolute contraindication (teratogenic).",
        options: [
          { label: "A", text: "Diabetic nephropathy with microalbuminuria", isCorrect: false, explanation: "ACE inhibitors are first-line renoprotective drugs here." },
          { label: "B", text: "Bilateral renal artery stenosis", isCorrect: true, explanation: "Correct: causes acute drop in GFR due to loss of efferent tone." },
          { label: "C", text: "Heart failure with reduced EF", isCorrect: false, explanation: "Cornerstone mortality-reducing therapy." },
          { label: "D", text: "Hypertension with gout", isCorrect: false, explanation: "No contraindication; ACEIs are safe in gout." },
        ],
      },
    ],
    saq: {
      stem: "Describe the mechanism of action, therapeutic uses, adverse effects, and contraindications of ACE inhibitors (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Prototypes: Captopril, Lisinopril (active); Enalapril, Ramipril (prodrugs).\nMOA: Inhibit ACE/kininase II → ↓Ang II, ↓aldosterone, ↑bradykinin; efferent arteriolar dilation.\nUses: HTN, HFrEF, post-MI remodelling, diabetic nephropathy, scleroderma renal crisis.\nADRs: CAPTOPRIL (dry cough, angioedema, hyperkalaemia, hypotension, dysgeusia, rash).\nC/I: Pregnancy, bilateral renal artery stenosis, prior angioedema, hyperkalaemia.",
    },
    flashcards: [
      { front: "Which two ACE inhibitors are NOT prodrugs?", back: "Captopril and Lisinopril (already active; enalapril and ramipril are prodrugs)." },
      { front: "Why do ARBs NOT cause dry cough?", back: "ARBs selectively block the AT1 receptor without inhibiting ACE (kininase II), so bradykinin does not accumulate." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "nitrates-classify-moa-uses-s-e-c-i-nitrate-tolerance",
    summary:
      "Organic nitrates (GTN, ISDN, ISMN): nitric oxide/cGMP mechanism, predominant venodilation reducing preload, angina & acute MI uses, nitrate tolerance prevention, and PDE-5 interaction.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "classification",
        heading: "1. Classification & Routes",
        contentMd:
          "- **Short-acting (acute attack):** **Glyceryl trinitrate (GTN / Nitroglycerin)** sublingual (onset 1–3 min, avoids extensive first-pass metabolism), **Isosorbide dinitrate (ISDN)** sublingual.\n- **Long-acting (prophylaxis):** **Isosorbide mononitrate (ISMN)** oral (nearly 100% bioavailability, no first-pass), **ISDN** oral/SR, **GTN** transdermal patch / ointment.",
      },
      {
        sectionKey: "moa",
        heading: "2. Mechanism of Action & Haemodynamic Effects",
        contentMd:
          "Organic nitrates are denitrated in vascular smooth muscle (via mitochondrial ALDH2) releasing **Nitric Oxide (NO)** → activates **soluble guanylyl cyclase** → **↑ cGMP** → activates PKG → **dephosphorylation of myosin light chain (MLC)** → smooth muscle relaxation.\n\n**Primary Antianginal Benefit:**\n- **Predominant venodilation** → venous pooling → **↓ preload (LVEDP & wall tension)** → **↓ myocardial O2 demand** (main action in classic angina).\n- Dilates **large epicardial coronary arteries** & relieves spasm (**variant/Prinzmetal angina**).\n- Minimal effect on small resistance arterioles (avoids coronary steal).",
      },
      {
        sectionKey: "tolerance",
        heading: "3. Nitrate Tolerance & How to Prevent It",
        contentMd:
          "Continuous exposure (>24 h) causes rapid loss of efficacy (**tachyphylaxis / tolerance**) due to depletion of mitochondrial ALDH2 / sulfhydryl groups, superoxide production, and neurohormonal activation.\n\n**Prevention:** Provide a **daily nitrate-free interval of 8–12 hours** (e.g., remove transdermal patch overnight; asymmetric dosing of ISMN at 8 AM & 3 PM).",
      },
      {
        sectionKey: "adr-ci",
        heading: "4. Uses, Adverse Effects & Critical Drug Interaction",
        contentMd:
          "**Uses:** Acute angina, prophylaxis of exertional/variant angina, acute MI (pain/pulmonary oedema), acute left ventricular failure, hypertensive emergency (IV GTN), **cyanide poisoning** (amyl nitrite).\n\n**Adverse Effects:** Throbbing headache, flushing, postural hypotension, reflex tachycardia (countered by beta-blocker), methaemoglobinaemia (rare).\n\n**Fatal Contraindication:** Co-administration with **PDE-5 inhibitors (Sildenafil, Tadalafil)** → synergistic massive cGMP accumulation → **severe refractory hypotension**.",
      },
    ],
    mcqs: [
      {
        stem: "The primary mechanism by which sublingual nitroglycerin relieves classic exertional angina is:",
        difficulty: "FOUNDATION",
        explanation:
          "GTN preferentially dilates systemic veins, reducing venous return (preload) and ventricular wall tension — sharply decreasing myocardial oxygen demand.",
        options: [
          { label: "A", text: "Negative inotropic effect on myocardium", isCorrect: false, explanation: "Nitrates have no direct negative inotropic effect." },
          { label: "B", text: "Venodilation reducing preload and myocardial O2 demand", isCorrect: true, explanation: "Correct: preload reduction is the primary benefit in classical angina." },
          { label: "C", text: "Selective small-arteriolar dilation causing coronary steal", isCorrect: false, explanation: "Nitrates dilate large epicardial vessels, sparing small arterioles." },
          { label: "D", text: "Heart rate reduction via AV nodal blockade", isCorrect: false, explanation: "Nitrates actually cause reflex tachycardia." },
        ],
      },
      {
        stem: "Which drug class is strictly contraindicated with organic nitrates due to fatal refractory hypotension?",
        difficulty: "FOUNDATION",
        explanation: "PDE-5 inhibitors (sildenafil, tadalafil) prevent cGMP breakdown while nitrates boost cGMP synthesis, precipitating catastrophic hypotension.",
        options: [
          { label: "A", text: "Beta-blockers", isCorrect: false, explanation: "Synergistically beneficial — beta-blockers blunt nitrate reflex tachycardia." },
          { label: "B", text: "PDE-5 inhibitors (e.g. sildenafil)", isCorrect: true, explanation: "Correct: massive cGMP accumulation causes life-threatening hypotension." },
          { label: "C", text: "ACE inhibitors", isCorrect: false, explanation: "Commonly combined safely in heart failure." },
          { label: "D", text: "Statins", isCorrect: false, explanation: "Safe and routinely co-prescribed in CAD." },
        ],
      },
    ],
    saq: {
      stem: "Explain the mechanism of action of nitrates, nitrate tolerance, and methods to prevent tolerance (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "MOA: NO release → soluble guanylyl cyclase → ↑cGMP → PKG → MLC dephosphorylation → predominant venodilation (↓preload & O2 demand) + epicardial coronary dilation.\nTolerance: Rapid attenuation on continuous exposure (ALDH2/sulfhydryl depletion, oxidative stress, neurohormonal activation).\nPrevention: 8–12 hr daily nitrate-free interval (overnight patch removal / asymmetric ISMN dosing).\nKey interaction: Contraindicated with PDE-5 inhibitors.",
    },
    flashcards: [
      { front: "How do you prevent nitrate tolerance clinically?", back: "Ensure an 8–12 hour nitrate-free interval every day (remove patches at night or use asymmetric dosing)." },
      { front: "Why is sublingual GTN used instead of oral GTN for acute angina?", back: "Sublingual route bypasses hepatic first-pass metabolism, delivering rapid onset in 1–3 minutes." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "h2-blockers-v-s-ppi",
    summary:
      "High-yield comparison between H2-receptor antagonists (Famotidine, Ranitidine) and Proton Pump Inhibitors (Omeprazole, Pantoprazole) in acid-peptic disorders.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "comparison",
        heading: "1. Direct Comparison: H2 Blockers vs PPIs",
        contentMd:
          "| Feature | H2 Receptor Blockers | Proton Pump Inhibitors (PPIs) |\n| --- | --- | --- |\n| Prototypes | Famotidine, Cimetidine, Ranitidine* | **Omeprazole, Pantoprazole, Rabeprazole, Esomeprazole** |\n| Mechanism | Competitive blockade of **H2 receptor** on parietal cell | **Irreversible covalent inhibition** of **H⁺/K⁺-ATPase** (final common step) |\n| Efficacy (% acid suppression) | **~60–70%** (mainly nocturnal/basal) | **>90–95%** (basal **and** meal-stimulated) |\n| Duration | 6–12 hours | **24–48 hours** (until new pump synthesised — hit-and-run) |\n| Optimal timing | Bedtime / before meals | **30–60 min BEFORE first meal** (prodrug activated in acid) |\n| Tolerance | Develops rapidly | **No tolerance** |\n| Drug interactions | **Cimetidine** (strong CYP450 inhibitor, antiandrogenic) | **Omeprazole** inhibits **CYP2C19** (reduces clopidogrel activation); **Pantoprazole** has fewest interactions |\n| Primary uses | Mild GERD, nocturnal acid breakthrough | **Peptic ulcer, GERD, ZE syndrome, H. pylori regimen, NSAID ulcer prophylaxis** |",
      },
      {
        sectionKey: "clinical-pearls",
        heading: "2. Key Clinical Pearls & Long-Term ADR",
        contentMd:
          "- **Note on Ranitidine:** Withdrawn/restricted in several jurisdictions due to NDMA impurity concerns — **Famotidine** is the preferred modern H2 blocker.\n- **PPI Timing:** PPIs are **enteric-coated acid-labile prodrugs** activated to sulfenamide inside acidic parietal canaliculi; taking them 30–60 min pre-breakfast ensures active pumps are maximally blocked.\n- **Long-term PPI risks:** Decreased **Ca²⁺, Mg²⁺, Vitamin B12, and non-haem iron** absorption; osteoporosis/fracture risk; enteric infections (*Clostridioides difficile*); rebound acid hypersecretion.",
      },
    ],
    mcqs: [
      {
        stem: "Why should Omeprazole be administered 30–60 minutes before breakfast?",
        difficulty: "INTERMEDIATE",
        explanation:
          "PPIs are inactive prodrugs requiring acidic activation inside actively secreting parietal canaliculi, which are recruited maximally during a meal.",
        options: [
          { label: "A", text: "Food destroys enteric coating completely", isCorrect: false, explanation: "Enteric coating resists gastric acid regardless of timing." },
          { label: "B", text: "Maximal numbers of H⁺/K⁺-ATPase pumps are active during meals", isCorrect: true, explanation: "Correct: peak plasma drug coincides with active acid secretion." },
          { label: "C", text: "To reduce direct CNS sedation", isCorrect: false, explanation: "PPIs do not cause sedation." },
          { label: "D", text: "To prolong gastric emptying beyond 6 hours", isCorrect: false, explanation: "Timing targets parietal pump activation, not emptying." },
        ],
      },
      {
        stem: "Which PPI is preferred in patients receiving Clopidogrel to minimise CYP2C19 interaction?",
        difficulty: "INTERMEDIATE",
        explanation:
          "Omeprazole strongly inhibits CYP2C19 (reducing conversion of clopidogrel to its active metabolite); Pantoprazole has minimal CYP2C19 inhibition.",
        options: [
          { label: "A", text: "Omeprazole", isCorrect: false, explanation: "Strong CYP2C19 inhibitor — avoid with clopidogrel." },
          { label: "B", text: "Pantoprazole", isCorrect: true, explanation: "Correct: fewest CYP2C19 drug interactions." },
          { label: "C", text: "Esomeprazole", isCorrect: false, explanation: "S-isomer of omeprazole; still inhibits CYP2C19." },
          { label: "D", text: "Cimetidine", isCorrect: false, explanation: "H2 blocker and potent broad CYP450 inhibitor." },
        ],
      },
    ],
    saq: {
      stem: "Compare H2 receptor blockers and Proton Pump Inhibitors (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Contrast mechanism (competitive H2 blockade vs irreversible H⁺/K⁺-ATPase inhibition), acid suppression (60–70% vs >90%), duration/hit-and-run kinetics, timing (pre-meal for PPI), tolerance, drug interactions (cimetidine vs omeprazole/pantoprazole), and clinical indications.",
    },
    flashcards: [
      { front: "Why are PPIs called 'hit-and-run' drugs?", back: "Although plasma t½ is ~1–2 hours, irreversible covalent blockade of H⁺/K⁺-ATPase suppresses acid for 24–48 hours until new pumps are synthesised." },
      { front: "Key difference in CYP450 profile: Cimetidine vs Famotidine?", back: "Cimetidine strongly inhibits CYP450 and causes gynaecomastia/galactorrhoea; Famotidine lacks significant CYP inhibition or antiandrogenic effects." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    topicSlug: "corticosteroids-uses-adr-c-i",
    summary:
      "Glucocorticoids (Hydrocortisone, Prednisolone, Dexamethasone): genomic anti-inflammatory mechanism, systemic uses, HPA axis suppression, classic ADRs, and contraindications.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "classification",
        heading: "1. Classification & Potency",
        contentMd:
          "- **Short-acting (8–12 h):** **Hydrocortisone** (1×; equal mineralocorticoid + glucocorticoid activity)\n- **Intermediate-acting (12–36 h):** **Prednisolone** (4×), **Methylprednisolone** (5×), **Triamcinolone**\n- **Long-acting (36–54 h):** **Dexamethasone** (25–30×; minimal mineralocorticoid effect), **Betamethasone**",
      },
      {
        sectionKey: "moa",
        heading: "2. Mechanism of Action",
        contentMd:
          "Bind intracellular **glucocorticoid receptors (GR)** → translocate to nucleus → regulate gene transcription (**transactivation** of anti-inflammatory **lipocortin-1/annexin-A1** inhibiting PLA2 → ↓ prostaglandins & leukotrienes; **transrepression** of **NF-κB & AP-1** → ↓ IL-1, IL-2, IL-6, TNF-α, COX-2).",
      },
      {
        sectionKey: "uses",
        heading: "3. Therapeutic Uses",
        contentMd:
          "- **Replacement:** Addison's disease (hydrocortisone + fludrocortisone), congenital adrenal hyperplasia.\n- **Inflammatory / Autoimmune:** Rheumatoid arthritis, SLE, nephrotic syndrome (minimal change), IBD, acute gout, severe asthma/COPD.\n- **Allergic / Immunosuppressive:** Anaphylaxis (adjunct after adrenaline), organ transplant rejection.\n- **Special Indications:** **Cerebral oedema** (dexamethasone), **foetal lung maturation** (antenatal betamethasone/dexamethasone), leukaemia/lymphoma regimens (ALL).",
      },
      {
        sectionKey: "adr-ci",
        heading: "4. Adverse Effects, HPA Suppression & Contraindications",
        contentMd:
          "**Major ADRs (chronic systemic therapy):**\n- **Iatrogenic Cushing's syndrome:** Moon face, buffalo hump, central obesity, purple striae\n- **HPA axis suppression:** Never stop abruptly after >2 weeks; **taper gradually** to prevent acute adrenal crisis\n- **Metabolic/Endocrine:** Hyperglycaemia (steroid diabetes), dyslipidaemia\n- **Musculoskeletal:** **Osteoporosis**, proximal myopathy, **avascular necrosis of femoral head**\n- **Ocular/GI/Infection:** Posterior subcapsular cataract, glaucoma, peptic ulcer (with NSAIDs), opportunistic infections (**reactivation of latent TB**), poor wound healing, growth retardation in children.\n\n**Relative/Key Contraindications:** Active **peptic ulcer**, uncontrolled **diabetes mellitus**, severe **osteoporosis**, **latent/active infections** (e.g. untreated TB, systemic fungal), **psychosis**, **viral keratitis (herpes)**.",
      },
    ],
    mcqs: [
      {
        stem: "Which glucocorticoid is preferred for antenatal acceleration of foetal lung maturity because it has high potency and minimal mineralocorticoid activity?",
        difficulty: "FOUNDATION",
        explanation:
          "Long-acting fluorinated glucocorticoids (betamethasone or dexamethasone) cross the placenta readily and stimulate surfactant synthesis without causing fluid retention.",
        options: [
          { label: "A", text: "Hydrocortisone", isCorrect: false, explanation: "Largely inactivated by placental 11β-HSD2." },
          { label: "B", text: "Betamethasone / Dexamethasone", isCorrect: true, explanation: "Correct: cross placenta effectively and stimulate surfactant production." },
          { label: "C", text: "Fludrocortisone", isCorrect: false, explanation: "Almost pure mineralocorticoid." },
          { label: "D", text: "Aldosterone", isCorrect: false, explanation: "Endogenous mineralocorticoid." },
        ],
      },
      {
        stem: "Abrupt withdrawal of prolonged systemic prednisolone (>3 weeks) places the patient at greatest immediate risk of:",
        difficulty: "FOUNDATION",
        explanation:
          "Exogenous steroids suppress hypothalamic CRH and pituitary ACTH causing adrenocortical atrophy; sudden withdrawal triggers acute adrenal crisis.",
        options: [
          { label: "A", text: "Thyroid storm", isCorrect: false, explanation: "Not caused by steroid withdrawal." },
          { label: "B", text: "Acute adrenal crisis (HPA axis suppression)", isCorrect: true, explanation: "Correct: always taper prolonged systemic steroids gradually." },
          { label: "C", text: "Acute gouty arthritis", isCorrect: false, explanation: "Not the classic immediate life-threatening hazard." },
          { label: "D", text: "Hypertensive crisis", isCorrect: false, explanation: "Withdrawal produces hypotension/shock, not hypertension." },
        ],
      },
    ],
    saq: {
      stem: "Enumerate therapeutic uses, adverse effects, and contraindications of systemic corticosteroids (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Uses: Replacement (Addison's), autoimmune/inflammatory (SLE, RA, asthma, nephrotic syndrome), transplant immunosuppression, cerebral oedema (dexamethasone), foetal lung maturity.\nADRs: Cushingoid habitus, HPA suppression (taper!), hyperglycaemia, osteoporosis, avascular necrosis, cataract/glaucoma, peptic ulcer, opportunistic infection/TB reactivation.\nC/I: Peptic ulcer, uncontrolled DM, osteoporosis, active untreated infections/TB, herpes keratitis, psychosis.",
    },
    flashcards: [
      { front: "Why does dexamethasone NOT cause significant oedema?", back: "It is a pure long-acting glucocorticoid with virtually zero mineralocorticoid (Na⁺/water-retaining) activity." },
      { front: "Most important rule when stopping prolonged (>2–3 wk) systemic corticosteroids?", back: "Taper gradually to allow the suppressed HPA axis and adrenal cortex to recover; never stop abruptly." },
    ],
  },
];
