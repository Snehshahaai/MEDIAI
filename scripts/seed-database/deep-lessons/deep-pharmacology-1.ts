import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_PHARMACOLOGY_BATCH1: DeepTopicUpgrade[] = [
  {
    slug: "ace-inhibitors-moa-drugs-uses-s-e-c-i-ramipril-enalapril-captopril",
    estimatedMinutes: 35,
    summary:
      "Full 7-mark KDT-aligned Pharmacology essay on ACE Inhibitors (Captopril, Enalapril, Ramipril, Lisinopril): classification, dual RAAS + bradykinin MOA, clinical uses, ADRs, drug interactions, and absolute contraindications.",
    sections: [
      {
        heading: "1. Introduction & Classification",
        contentMd:
          "**Angiotensin-Converting Enzyme (ACE) Inhibitors** are foundational first-line cardiovascular and renoprotective drugs targeting the **Renin-Angiotensin-Aldosterone System (RAAS)**.\n\n| Class | Prototype Drugs | Key Pharmacokinetic Feature |\n| :--- | :--- | :--- |\n| **Sulfhydryl-containing** | **Captopril** | Active drug (not prodrug); shortest t½; food reduces absorption; higher rash/dysgeusia risk |\n| **Carboxyl-containing** | **Enalapril**, **Ramipril**, **Lisinopril**, Perindopril, Benazepril | Most are **prodrugs** (Enalapril → Enalaprilat, Ramipril → Ramiprilat); **Lisinopril is NOT a prodrug** (active, hydrophilic, long-acting) |\n| **Phosphinyl-containing** | **Fosinopril** | Prodrug; **dual hepatic + renal excretion** (safer in moderate renal impairment!) |",
      },
      {
        heading: "2. Mechanism of Action (Dual Pathway!)",
        contentMd:
          "ACE (identical to **kininase II**) normally performs two reactions. Inhibiting ACE produces a **dual pharmacological benefit**:\n\n1. **Blocks Angiotensin I → Angiotensin II conversion:**\n   - Eliminates potent **arteriolar & venous vasoconstriction** → reduces both **afterload** (TPR ↓) and **preload**.\n   - Suppresses **aldosterone** secretion from zona glomerulosa → promotes mild Na⁺/water excretion and **K⁺ retention**.\n   - Blunts sympathetic outflow and prevents **pathological cardiac/vascular remodelling** (hypertrophy & fibrosis).\n   - Preferentially dilates the **renal efferent arteriole** → lowers intraglomerular pressure and **halts proteinuria/diabetic nephropathy progression**.\n2. **Blocks Bradykinin Degradation (Kininase II Inhibition):**\n   - Elevated **bradykinin** stimulates endothelial NO and prostacyclin (**PGI₂**), causing **additional vasodilation**.\n   - *Downside:* Bradykinin + substance P accumulation in respiratory mucosa causes the signature **dry hacking cough** and rare **angioedema**.",
      },
      {
        heading: "3. Therapeutic Uses (High-Yield Exam List)",
        contentMd:
          "1. **Hypertension (First-Line):** Especially preferred in patients with **diabetes mellitus, CKD/proteinuria, HFrEF, post-MI, or metabolic syndrome** (metabolically neutral — no dyslipidaemia or hyperglycaemia!).\n2. **Heart Failure with Reduced Ejection Fraction (HFrEF):** Cornerstone mortality-reducing therapy — lowers preload/afterload and reverses ventricular remodelling.\n3. **Acute Myocardial Infarction (Post-MI):** Started within 24 hrs (if haemodynamically stable) to prevent left-ventricular remodelling and recurrent cardiac events.\n4. **Diabetic Nephropathy & Non-Diabetic CKD:** Proven to slow microalbuminuria → macroalbuminuria → ESRD progression independent of BP drop.\n5. **Scleroderma Renal Crisis:** Drug of choice (Captopril/Enalapril) dramatically reverses malignant renin-driven hypertension.",
      },
      {
        heading: "4. Adverse Drug Reactions ('CAPTOPRIL' Mnemonic)",
        contentMd:
          "- **C — Cough (Dry, brassy, persistent, 5–20%):** Non-dose-dependent bradykinin effect; does NOT respond to antitussives → **switch to an ARB** (Losartan/Telmisartan).\n- **A — Angioedema (0.1–0.5%, life-threatening!):** Swelling of lips, tongue, glottis via bradykinin; stop permanently and never rechallenge.\n- **P — Potassium ↑ (Hyperkalaemia):** Due to ↓ aldosterone; worsened by CKD, spironolactone, amiloride, NSAIDs, K⁺ supplements.\n- **T — Teratogenicity (Category X / Fetotoxic):** Renal dysplasia, oligohydramnios, fetal skull hypoplasia (**Potter sequence**) — strictly contraindicated in pregnancy!\n- **O — Orthostatic / First-Dose Hypotension:** Marked in volume-depleted or high-renin patients on loop diuretics (start low, take first dose at bedtime).\n- **P — Proteinuria / Acute Rise in Creatinine:** Mild <30% rise expected; >30% rise suggests **bilateral renal artery stenosis**.\n- **R — Rash / Dysgeusia (metallic taste) / Neutropenia:** Mainly sulfhydryl group (Captopril).",
      },
      {
        heading: "5. Absolute Contraindications & Drug Interactions",
        contentMd:
          "### Contraindications\n- **Pregnancy** (all trimesters — switch to labetalol, nifedipine, or methyldopa).\n- **Bilateral Renal Artery Stenosis** (or stenosis of solitary kidney — precipitates acute renal failure because GFR relies on Ang II-mediated efferent constriction!).\n- **History of ACEi-induced or hereditary angioedema.**\n- **Severe hyperkalaemia (K⁺ >5.5 mEq/L)** or concurrent ARNI (sacubitril/valsartan — requires **36-hour washout**!).\n\n### Major Drug Interactions\n- **NSAIDs:** Blunt antihypertensive effect (block vasodilatory PGs) + **'Triple Whammy'** AKI risk when combined with ACEi + Diuretic!\n- **K⁺-sparing diuretics / ARBs / Direct Renin Inhibitors:** Additive hyperkalaemia & hypotension.\n- **Lithium:** Reduced renal clearance → lithium toxicity.",
      },
      {
        heading: "6. 7-Mark University Exam Blueprint",
        contentMd:
          "- Chemical classification (Sulfhydryl / Carboxyl / Phosphinyl) with prodrug exceptions (**Captopril & Lisinopril = active**) (1.5 marks)\n- Dual MOA diagram (RAAS blockade + Bradykinin accumulation → efferent dilation) (1.5 marks)\n- 5 major indications (HTN, HFrEF, post-MI, diabetic nephropathy, scleroderma renal crisis) (1.5 marks)\n- CAPTOPRIL adverse effects + bradykinin cough → switch to ARB (1.5 marks)\n- Contraindications (Pregnancy, Bilateral RAS, Angioedema) + Triple Whammy interaction (1 mark)",
      },
    ],
  },
  {
    slug: "nitrates-classify-moa-uses-s-e-c-i-nitrate-tolerance",
    estimatedMinutes: 30,
    summary:
      "Full 7-mark Pharmacology essay on Organic Nitrates (GTN, Isosorbide dinitrate/mononitrate): venodilation vs coronary effect, cGMP mechanism, clinical uses, Nitrate Tolerance mechanisms & prevention, and fatal PDE-5 interaction.",
    sections: [
      {
        heading: "1. Classification & Pharmacokinetics",
        contentMd:
          "| Category | Drugs | Route & Duration | Key Kinetic Note |\n| :--- | :--- | :--- | :--- |\n| **Short-Acting (Acute Attack)** | **Glyceryl Trinitrate (GTN / Nitroglycerin)**, Amyl nitrite | Sublingual (onset 1–3 min, lasts 15–30 min); IV infusion | **>90% hepatic first-pass metabolism** → oral ineffective; volatile! |\n| **Long-Acting (Prophylaxis)** | **Isosorbide Dinitrate (ISDN)**, **Isosorbide Mononitrate (ISMN)**, GTN transdermal patch | Oral / TTS (6–12 hrs); ISDN also sublingual | **ISMN has ~100% oral bioavailability** (already active, bypasses first-pass!) |",
      },
      {
        heading: "2. Mechanism of Action (NO → cGMP → Dephosphorylation)",
        contentMd:
          "Organic nitrates are **prodrugs** denitrated inside vascular smooth muscle (mainly via mitochondrial **ALDH2**) to release **nitric oxide (NO)**:\n\n1. **NO** activates soluble **guanylyl cyclase (sGC)** → increases intracellular **cGMP**.\n2. **cGMP** activates **Protein Kinase G (PKG)** → dephosphorylates **myosin light chain (MLC)** and decreases intracellular Ca²⁺.\n3. **Result — Vascular Smooth Muscle Relaxation (Veins > Large Epicardial Arteries > Arterioles):**\n   - **Primary Anti-anginal Benefit (Preload ↓):** Powerful **venodilation** pools blood peripherally → decreases venous return → lowers **LV end-diastolic volume (LVEDV) & wall tension** → markedly cuts **myocardial oxygen demand**.\n   - **Secondary Benefit (Supply ↑):** Dilates large **epicardial coronary arteries** and collaterals (vital in **Prinzmetal vasospastic angina!**) without causing 'coronary steal' (unlike dipyridamole!).",
      },
      {
        heading: "3. Therapeutic Uses",
        contentMd:
          "1. **Acute Classical (Exertional) Angina:** Sublingual GTN 0.5 mg (repeat q5 min, max 3 doses — seek emergency care if pain persists!).\n2. **Chronic Angina Prophylaxis:** Oral ISMN/ISDN or TTS patch (with daily nitrate-free window).\n3. **Prinzmetal (Vasospastic) Angina:** Relieves focal coronary spasm (combined with CCBs).\n4. **Acute Coronary Syndrome / Unstable Angina & Acute Pulmonary Oedema (LVF):** IV GTN relieves congestion and ischaemic pain rapidly.\n5. **Cyanide Poisoning (Historic/Kit component):** Amyl/sodium nitrite induces **methaemoglobin**, which binds cyanide as non-toxic cyanmethaemoglobin.\n6. **Oesophageal Spasm / Biliary Colic & Anal Fissure:** Topical 0.2% GTN relaxes internal anal sphincter.",
      },
      {
        heading: "4. Adverse Effects & Fatal Drug Interaction",
        contentMd:
          "- **Throbbing Headache (most common!):** Meningeal arterial vasodilation (often subsides with continued therapy).\n- **Flushing, Reflex Tachycardia & Palpitations:** Counteracted by co-prescribing a β-blocker in stable angina.\n- **Postural Hypotension & Syncope:** Always take sublingual GTN sitting or lying down!\n- **Methaemoglobinaemia:** Rare toxicity with very high doses (treated with IV methylene blue).\n- **CRITICAL CONTRAINDICATION — PDE-5 Inhibitors (Sildenafil, Tadalafil, Vardenafil):** Block cGMP breakdown while nitrates skyrocket cGMP production → **catastrophic, potentially fatal refractory hypotension!** Leave **≥24 hr gap after sildenafil** (≥48 hr after tadalafil).",
      },
      {
        heading: "5. Nitrate Tolerance — Mechanism & Prevention (High-Yield!)",
        contentMd:
          "Continuous 24-hour nitrate exposure (e.g., uninterrupted TTS patch or frequent high-dose oral ISDN) rapidly diminishes therapeutic response within 24–48 hours (**tachyphylaxis / tolerance**).\n\n**Proposed Mechanisms:**\n- Depletion of intracellular **sulfhydryl (-SH) groups** needed to convert nitrate → NO.\n- Inactivation/oxidative stress of mitochondrial **ALDH2** by superoxide free radicals (**vascular pseudotolerance** via RAAS/sympathetic counter-regulation).\n\n**Best Prevention Method:** Provide a **daily nitrate-free interval of 8–12 hours** (typically overnight for exertional angina: remove TTS patch at bedtime, or give **asymmetric dosing** of ISMN at 8 AM & 2 PM!). *(Note: cross-tolerance exists across all organic nitrates!)*",
      },
      {
        heading: "6. 7-Mark University Exam Blueprint",
        contentMd:
          "- Short- vs Long-acting table highlighting GTN first-pass vs ISMN 100% bioavailability (1.5 marks)\n- NO → sGC → cGMP → PKG → MLC dephosphorylation + **Preload ↓ > epicardial dilation** (2 marks)\n- Uses + headache/reflex tachycardia/methaemoglobinaemia (1.5 marks)\n- **PDE-5 inhibitor fatal interaction** + RVMI/hypertrophic cardiomyopathy/raised ICT contraindications (1 mark)\n- **Nitrate tolerance mechanism + 8–12 hr nitrate-free interval** (1 mark)",
      },
    ],
  },
  {
    slug: "corticosteroids-uses-adr-c-i",
    estimatedMinutes: 35,
    summary:
      "Full 7-mark Pharmacology essay on Systemic Corticosteroids: potency/duration classification, genomic anti-inflammatory MOA, therapeutic uses, comprehensive ADRs (Cushing's, HPA suppression), tapering rules, and contraindications.",
    sections: [
      {
        heading: "1. Classification by Duration & Potency (KDT Standard)",
        contentMd:
          "| Duration | Prototype Drug | Anti-inflammatory Potency | Mineralocorticoid (Na⁺ Retention) | Equivalent Dose |\n| :--- | :--- | :--- | :--- | :--- |\n| **Short-Acting (8–12 hr)** | **Hydrocortisone (Cortisol)** | 1 | 1 (High) | 20 mg |\n| **Intermediate (12–36 hr)** | **Prednisolone**, Methylprednisolone, Triamcinolone | 4–5 | 0.8 (Low) | 5 mg / 4 mg |\n| **Long-Acting (36–72 hr)** | **Dexamethasone**, **Betamethasone** | **25–30** | **0 (Minimal)** | **0.75 mg** |\n| **Mineralocorticoid** | Fludrocortisone | 10 | **125 (Very high)** | — |",
      },
      {
        heading: "2. Mechanism of Action (Genomic Anti-Inflammatory & Immunosuppressive)",
        contentMd:
          "Lipophilic glucocorticoids diffuse across cell membranes, bind cytosolic **Glucocorticoid Receptors (GR)**, dissociate from HSP-90, dimerise, and translocate to the nucleus:\n\n- **Transactivation:** Induces **Lipocortin-1 (Annexin-A1)** → inhibits **Phospholipase A₂** → blocks **both COX (prostaglandins/thromboxane) AND LOX (leukotrienes)** pathways simultaneously!\n- **Transrepression:** Blocks **NF-κB and AP-1** transcription factors → suppresses **IL-1, IL-2, IL-6, TNF-α, COX-2, iNOS, and adhesion molecules**.\n- **Cellular Effects:** Causes **neutrophilia** (demargination + ↓ extravasation), **lymphopenia (T > B)**, **eosinopenia**, **monocytopenia**, and inhibits fibroblast proliferation/wound healing.",
      },
      {
        heading: "3. Therapeutic Uses (Replacement vs Non-Endocrine)",
        contentMd:
          "1. **Replacement Therapy:** Acute adrenal crisis (IV hydrocortisone), chronic Addison disease (+ fludrocortisone), congenital adrenal hyperplasia (CAH).\n2. **Diagnostic:** Dexamethasone suppression test (Cushing syndrome).\n3. **Respiratory:** Bronchial asthma (ICS budesonide/fluticasone), status asthmaticus, COPD flare, **antenatal fetal lung maturation** (betamethasone/dexamethasone).\n4. **Autoimmune & Inflammatory:** Rheumatoid arthritis bridge, SLE, nephrotic syndrome (minimal change!), inflammatory bowel disease, autoimmune haemolytic anaemia, temporal arteritis.\n5. **Allergic & Dermatological:** Severe anaphylaxis adjunct, Stevens-Johnson/severe urticaria, eczema, contact dermatitis.\n6. **Neurology / Oncology / Transplant:** **Cerebral oedema / brain tumour** (dexamethasone — zero Na⁺ retention!), acute spinal cord injury, ALL/lymphoma chemotherapy, **preventing organ transplant rejection**.",
      },
      {
        heading: "4. Adverse Drug Reactions (System-Wise High-Yield List)",
        contentMd:
          "- **Endocrine / Metabolic:** **Iatrogenic Cushing's syndrome** (moon face, buffalo hump, central obesity, purple striae, thin bruised skin), **hyperglycaemia / steroid diabetes**, **growth retardation in children**, **HPA-axis suppression** (acute adrenal crisis if stopped abruptly!).\n- **Musculoskeletal:** **Osteoporosis** & vertebral fractures (give Ca²⁺ + Vitamin D + bisphosphonate!), **avascular necrosis of femoral head**, proximal steroid myopathy.\n- **GIT & Eye:** **Peptic ulceration / GI bleed** (especially with NSAIDs), **posterior subcapsular cataract**, **open-angle glaucoma**.\n- **Immune / Infectious:** Opportunistic infections, **reactivation of latent TB**, oral candidiasis (ICS — rinse mouth!), **impaired wound healing**.\n- **CNS & Fluid:** Euphoria/insomnia/steroid psychosis; Na⁺/fluid retention, hypertension, **hypokalaemia** (less with dexamethasone).",
      },
      {
        heading: "5. Contraindications & HPA-Axis Tapering Rules",
        contentMd:
          "### Relative Contraindications (No absolute CI in life-saving emergencies!)\nPeptic ulcer disease, uncontrolled diabetes mellitus, active untreated TB/systemic fungal infection, osteoporosis, severe hypertension/CHF, psychosis, herpes simplex keratitis (topical ocular CI!).\n\n### Preventing HPA-Axis Suppression\n- Give as a **single morning dose (8 AM)** mimicking diurnal cortisol peak.\n- Use **alternate-day therapy** (intermediate-acting prednisolone) for long-term maintenance.\n- Prefer **local/inhaled/topical** routes wherever feasible.\n- **Taper gradually** before stopping any course lasting **>2–3 weeks** (or >20–30 mg/day prednisolone equivalent) to prevent fatal **acute adrenal insufficiency**!",
      },
      {
        heading: "6. 7-Mark University Exam Blueprint",
        contentMd:
          "- Classification table (Hydrocortisone vs Prednisolone vs Dexamethasone) (1.5 marks)\n- Genomic MOA (Lipocortin-1 → PLA₂ block + NF-κB inhibition) (1.5 marks)\n- Key uses grouped clearly (Endocrine, Respiratory, Autoimmune, Cerebral oedema, Transplant) (1.5 marks)\n- System-wise ADRs (Cushing's, Osteoporosis, AVN, Cataract, TB reactivation, **HPA suppression**) (1.5 marks)\n- Relative CIs + 4 tapering/prevention rules (1 mark)",
      },
    ],
  },
  {
    slug: "classification-of-anti-thyroid-drugs-hyperthyroidism",
    estimatedMinutes: 30,
    summary:
      "Full 7-mark Pharmacology essay on Anti-Thyroid Drugs (Thioamides, Iodides, Radioactive Iodine ¹³¹I, β-blockers), exact comparison of Propylthiouracil (PTU) vs Carbimazole/Methimazole, and Thyroid Storm protocol.",
    sections: [
      {
        heading: "1. Classification of Anti-Thyroid Drugs",
        contentMd:
          "1. **Inhibit Hormone Synthesis (Thioamides / Thioureylenes):** **Propylthiouracil (PTU)**, **Carbimazole** (prodrug → Methimazole), **Methimazole**.\n2. **Inhibit Iodide Trapping (Ionic Inhibitors):** Thiocyanates, Perchlorates (rarely used — aplastic anaemia risk).\n3. **Inhibit Hormone Release & Vascularity:** **Iodides** (Lugol's iodine, Saturated solution of KI [SSKI]), Lithium (adjunct).\n4. **Destroy Thyroid Tissue:** **Radioactive Iodine (¹³¹I — beta & gamma emitter)**.\n5. **Adjunctive / Symptom Control:** **β-Blockers** (Propranolol — also inhibits peripheral T₄ → T₃!), **Glucocorticoids**, Cholestyramine (blocks enterohepatic T₄ recycling).",
      },
      {
        heading: "2. Mechanism of Action of Thioamides",
        contentMd:
          "Thioamides inhibit **Thyroid Peroxidase (TPO)** inside follicular cells, blocking three synthesis steps:\n1. Oxidation of trapped iodide (I⁻ → I₂).\n2. **Organification** (iodination of tyrosine residues on thyroglobulin → MIT/DIT).\n3. **Coupling** of MIT + DIT → T₃ and DIT + DIT → T₄.\n\n*Crucial Kinetic Note:* Thioamides do **NOT** block release of **pre-formed stored hormone** → clinical improvement takes **2–4 weeks** (full euthyroid state in 6–12 weeks). Additionally, **PTU (unlike Methimazole/Carbimazole)** also inhibits peripheral **5'-deiodinase** (converting T₄ → active T₃) — vital in **thyroid storm**!",
      },
      {
        heading: "3. Propylthiouracil (PTU) vs Carbimazole / Methimazole (Exam Favourite!)",
        contentMd:
          "| Feature | Carbimazole / Methimazole | Propylthiouracil (PTU) |\n| :--- | :--- | :--- |\n| **Potency & Dosing** | **10× more potent**; **once daily** (better compliance) | Less potent; 3× daily (short t½) |\n| **Peripheral T₄ → T₃ Block** | **No** | **YES (blocks 5'-deiodinase)** |\n| **Pregnancy Choice** | Avoid 1st trimester (**aplasia cutis**, choanal/oesophageal atresia); **preferred in 2nd–3rd trimester!** | **Drug of Choice in 1st Trimester** (tightly protein-bound → less placental transfer) |\n| **Signature Severe ADR** | Agranulocytosis (0.2–0.5%, monitor fever/sore throat!), cholestatic jaundice | **Fulminant hepatotoxicity** (FDA Black Box!), agranulocytosis, ANCA vasculitis |\n| **Thyroid Storm** | Second choice | **Preferred thioamide** |",
      },
      {
        heading: "4. Iodides (Lugol's Iodine) & Radioactive Iodine (¹³¹I)",
        contentMd:
          "- **Lugol's Iodine (5% I₂ + 10% KI):** Fastest-acting anti-thyroid agent! Produces **Wolff-Chaikoff effect** (suppresses organification transiently) AND blocks **proteolysis/release of stored hormone**. Pre-operatively given for **7–10 days BEFORE thyroidectomy** to make the gland **smaller, firmer, and far less vascular** (NEVER give before starting thioamide in Graves' — can trigger Jod-Basedow hyperthyroidism!).\n- **Radioactive Iodine (¹³¹I):** Taken up selectively by follicular cells; short-range **beta particles** destroy hyperactive parenchyma over weeks/months while sparing parathyroids. **Indications:** Graves' >35–40 yrs, toxic multinodular goitre, post-surgical relapse. **Contraindications:** **Pregnancy (fetal thyroid ablation!), lactation, children** (relative), active severe Graves' ophthalmopathy (worsens!). **Major delayed ADR:** Permanent **hypothyroidism** (monitor lifelong TSH!).",
      },
      {
        heading: "5. Management of Thyroid Storm (Medical Emergency — '4 Ps')",
        contentMd:
          "1. **Propranolol** (IV/PO): Rapidly controls adrenergic storm (tachycardia/arrhythmia) AND blocks T₄ → T₃.\n2. **PTU** (high loading dose): Blocks new hormone synthesis AND peripheral T₄ → T₃.\n3. **Potassium Iodide / Lugol's Iodine** — **MUST BE GIVEN ≥1 HOUR *AFTER* PTU** (blocks stored release without fuelling new synthesis!).\n4. **Prednisolone / Hydrocortisone** (IV): Blocks T₄ → T₃ conversion + treats relative adrenal insufficiency.\n- Add cooling, IV fluids, treat precipitating infection; **avoid Aspirin** (displaces T₄ from TBG!).",
      },
      {
        heading: "6. 7-Mark University Exam Blueprint",
        contentMd:
          "- Complete 5-group classification (1 mark)\n- TPO inhibition + 2–4 wk lag + PTU 5'-deiodinase block (1.5 marks)\n- **PTU vs Carbimazole table** (1st trimester pregnancy, agranulocytosis, hepatotoxicity) (2 marks)\n- Lugol's iodine (pre-op vascularity, Wolff-Chaikoff) + ¹³¹I indications/CIs (1.5 marks)\n- Thyroid storm 4-step protocol (**Iodine ≥1 hr AFTER PTU!**) (1 mark)",
      },
    ],
  },
];
