import type { Phase3LessonSeed } from "./types";

function p(
  topicSlug: string,
  summary: string,
  estimatedMinutes: number,
  sections: { key: string; heading: string; md: string }[],
  m1: { stem: string; explanation: string; options: [string, string, string, string]; correctIdx: 0 | 1 | 2 | 3 },
  m2: { stem: string; explanation: string; options: [string, string, string, string]; correctIdx: 0 | 1 | 2 | 3 },
  saqStem: string,
  saqOutline: string,
  flashcards: [string, string][]
): Phase3LessonSeed {
  const labels = ["A", "B", "C", "D"] as const;
  return {
    subject: "PHARMACOLOGY",
    topicSlug,
    summary,
    estimatedMinutes,
    sections: sections.map((s) => ({ sectionKey: s.key, heading: s.heading, contentMd: s.md })),
    mcqs: [
      {
        stem: m1.stem,
        difficulty: "FOUNDATION",
        explanation: m1.explanation,
        options: m1.options.map((text, idx) => ({ label: labels[idx], text, isCorrect: idx === m1.correctIdx, explanation: idx === m1.correctIdx ? m1.explanation : "Incorrect — review above." })),
      },
      {
        stem: m2.stem,
        difficulty: "INTERMEDIATE",
        explanation: m2.explanation,
        options: m2.options.map((text, idx) => ({ label: labels[idx], text, isCorrect: idx === m2.correctIdx, explanation: idx === m2.correctIdx ? m2.explanation : "Incorrect — check the exam points." })),
      },
    ],
    saq: { stem: saqStem, modelAnswerOutline: saqOutline, marks: 5 },
    flashcards: flashcards.map(([front, back]) => ({ front, back })),
  };
}

export const ALL_3STAR_PHARM_B: Phase3LessonSeed[] = [
  p(
    "insulin-analogues-ultra-short-short-interm-long",
    "Classification of insulin preparations by onset, peak, and duration — rapid analogues, regular, NPH, and peakless basal analogues.",
    20,
    [
      { key: "tbl", heading: "1. Insulin Time–Action Table", md: "| Category | Examples | Onset | Peak | Duration |\n| --- | --- | --- | --- | --- |\n| **Rapid / Ultra-short** | **Lispro, Aspart, Glulisine** | 5–15 min | 1–2 h | 3–5 h |\n| **Short-acting** | **Regular (Crystalline)** | 30 min | 2–4 h | 5–8 h (ONLY one given **IV** in DKA!) |\n| **Intermediate** | **NPH (Isophane)** | 1–2 h | 4–10 h | 12–18 h (cloudy suspension) |\n| **Long-acting (Basal)** | **Glargine, Detemir, Degludec** | 1–2 h | **Peakless** | 24 h (Degludec ~42 h) |" },
    ],
    { stem: "Which insulin preparation is routinely administered INTRAVENOUSLY in Diabetic Ketoacidosis (DKA)?", explanation: "Regular (short-acting) crystalline insulin is soluble and safe for IV infusion.", options: ["NPH", "Regular insulin", "Insulin Glargine", "Insulin Detemir"], correctIdx: 1 },
    { stem: "Insulin glargine lowers risk of nocturnal hypoglycaemia because it provides:", explanation: "Micro-precipitation at neutral tissue pH releases glargine slowly with virtually no sharp peak.", options: ["Instantaneous onset", "Smooth, peakless 24-hour basal coverage", "Oral absorption", "Renal glucose wasting"], correctIdx: 1 },
    "Classify insulin preparations according to duration of action with examples and onset/peak times.",
    "1. Rapid (Lispro/Aspart/Glulisine)\n2. Short (Regular — IV DKA)\n3. Intermediate (NPH)\n4. Long/Ultra-long peakless basal (Glargine, Detemir, Degludec).",
    [["Rapid analogues", "Lispro, Aspart, Glulisine (inject right before meal)."], ["IV insulin in emergency", "Regular insulin only (never NPH/Glargine IV)."]]
  ),
  p(
    "isoniazid-rifampicin-moa-use-adr",
    "Core first-line bactericidal anti-tubercular duo: INH (mycolic acid, neuropathy/hepatitis) and Rifampicin (RNA polymerase, orange fluids, CYP inducer).",
    25,
    [
      { key: "tbl", heading: "1. INH vs Rifampicin Profile", md: "| Drug | Mechanism | Key ADRs | Clinical Pearl |\n| --- | --- | --- | --- |\n| **Isoniazid (INH)** | Prodrug (*katG*) → blocks **mycolic acid** synthesis | **Hepatitis**, **peripheral neuropathy** (↓ B₆), lupus, sideroblastic anaemia | Always give **Pyridoxine (B₆)** to prevent neuropathy |\n| **Rifampicin (R)** | Blocks **DNA-dependent RNA polymerase** (*rpoB*) | **Hepatitis**, **orange-red secretions**, flu-like syndrome, thrombocytopaenia | **Potent CYP450 inducer** (fails OCPs, lowers warfarin/ART!) |" },
    ],
    { stem: "Which vitamin prevents isoniazid-induced peripheral neuropathy?", explanation: "INH depletes pyridoxal phosphate (Vitamin B₆); supplementation prevents neuropathy without losing efficacy.", options: ["Vitamin C", "Pyridoxine (Vitamin B₆)", "Vitamin K", "Vitamin D"], correctIdx: 1 },
    { stem: "Rifampicin resistance in M. tuberculosis is most commonly caused by mutations in the:", explanation: "The rpoB gene encodes the β-subunit of bacterial RNA polymerase targeted by rifampicin.", options: ["katG gene", "rpoB gene", "inhA gene", "embB gene"], correctIdx: 1 },
    "Compare Isoniazid and Rifampicin covering mechanism, resistance genes, therapeutic uses, and adverse effects.",
    "1. INH: katG activation, mycolic acid block, hepatitis + B₆ neuropathy + lupus\n2. Rifampicin: rpoB RNA pol block, orange fluids, potent CYP inducer.",
    [["INH resistance gene", "katG (most common) or inhA."], ["Rifampicin warning", "Orange-red urine/tears + strong CYP450 inducer (OCP failure!)."]]
  ),
  p(
    "l-dopa-carbidopa-combination",
    "Pharmacokinetic synergy in Parkinson's disease: why peripheral dopa decarboxylase inhibitor carbidopa is always paired with levodopa.",
    20,
    [
      { key: "core", heading: "1. Why Combine Carbidopa + Levodopa?", md: "Given alone, **>95%** of oral L-dopa is converted to dopamine **peripherally** (cannot cross BBB!), causing severe nausea/vomiting, orthostasis, and arrhythmias.\n- **Carbidopa** blocks peripheral **aromatic L-amino acid decarboxylase (DDC)** and **does NOT cross the BBB**.\n- **Result:** **(1)** ↑ brain L-dopa delivery (reduces dose ~75%), **(2)** ↓ peripheral nausea/arrhythmias, **(3)** smoother response.\n- *Note:* Does NOT prevent central dyskinesias, 'on-off' fluctuations, or hallucinations." },
    ],
    { stem: "Carbidopa enhances levodopa therapy in Parkinson's disease by:", explanation: "Carbidopa inhibits peripheral DDC without entering the CNS, sparing L-dopa for brain uptake.", options: ["Activating D₂ receptors directly", "Inhibiting peripheral dopa decarboxylase", "Inhibiting central MAO-B", "Blocking ACh muscarinic receptors"], correctIdx: 1 },
    { stem: "Which adverse effect of levodopa is NOT prevented by adding carbidopa?", explanation: "Dyskinesias and hallucinations arise from central dopaminergic stimulation inside the brain.", options: ["Peripheral nausea & vomiting", "Cardiac arrhythmias", "Central dyskinesias", "Peripheral dopamine conversion"], correctIdx: 2 },
    "Explain the rationale, advantages, and limitations of combining carbidopa with levodopa.",
    "1. Blood-brain barrier limitation of dopamine\n2. Peripheral DDC blockade by carbidopa\n3. Benefits (dose cut ~75%, ↓ nausea/orthostasis)\n4. Unchanged central ADRs (dyskinesia, on-off).",
    [["Avoid Pyridoxine with L-dopa alone", "B₆ accelerates peripheral DDC — harmless once carbidopa is added."]]
  ),
  p(
    "loop-diuretics-moa-use-adr",
    "High-ceiling NKCC2 inhibitors (Furosemide, Torsemide, Bumetanide) acting on thick ascending loop of Henle for acute pulmonary oedema and overload.",
    20,
    [
      { key: "moa", heading: "1. Mechanism, Uses & ADRs", md: "- **Site & Target:** **Thick Ascending Limb (TAL)** — inhibits **Na⁺/K⁺/2Cl⁻ (NKCC2)** cotransporter.\n- **Efficacy:** Highest ceiling (~25% filtered Na⁺ excreted); **also increases Ca²⁺ & Mg²⁺ excretion** ('Loops Lose Calcium').\n- **Uses:** **Acute pulmonary oedema**, CHF oedema, ascites/cirrhosis, nephrotic syndrome, **hypercalcaemia**.\n- **ADRs (OH DANG!):** **O**totoxicity (ethacrynic acid worst), **H**ypokalaemia / **H**ypomagnesaemia / **H**ypocalcaemia, **D**ehydration, **A**lkalosis (metabolic), **N**ephritis (sulpha allergy), **G**out (hyperuricaemia)." },
    ],
    { stem: "Loop diuretics inhibit which specific transporter in the thick ascending limb of Henle?", explanation: "Furosemide blocks the luminal Na⁺/K⁺/2Cl⁻ (NKCC2) symporter, abolishing the medullary concentration gradient.", options: ["NCC cotransporter", "NKCC2 cotransporter", "ENaC channel", "Carbonic anhydrase"], correctIdx: 1 },
    { stem: "Which electrolyte abnormality differs between Loop diuretics and Thiazides?", explanation: "Loops increase urinary calcium excretion (useful in hypercalcaemia), whereas thiazides promote calcium reabsorption.", options: ["Potassium", "Calcium (Loops ↓ vs Thiazides ↑)", "Sodium", "Chloride"], correctIdx: 1 },
    "Describe the mechanism of action, therapeutic uses, and adverse effects of loop diuretics.",
    "1. NKCC2 inhibition at thick ascending limb (~25% Na⁺)\n2. Rapid venodilation + diuresis in acute pulmonary oedema\n3. OH DANG! ADR mnemonic & sulpha cross-sensitivity.",
    [["Loop ADR mnemonic", "OH DANG!: Ototoxicity, Hypo-K/Mg/Ca, Dehydration, Alkalosis, Nephritis, Gout."]]
  ),
  p(
    "m-o-a-of-pilocarpine",
    "Direct-acting muscarinic agonist used in acute angle-closure glaucoma and xerostomia via M₃ contraction of iris sphincter and ciliary muscle.",
    15,
    [
      { key: "moa", heading: "1. M₃ Mechanism in Glaucoma & Xerostomia", md: "- **Action:** Direct tertiary-amine **muscarinic (M₃) agonist** (Gq → ↑ IP₃/DAG → ↑ Ca²⁺).\n- **In Eye (Glaucoma):**\n  1. Contracts **sphincter pupillae** → **miosis** (pulls iris root away from angle).\n  2. Contracts **ciliary muscle** → opens **trabecular meshwork / Canal of Schlemm** → **↑ aqueous outflow** → rapid **↓ IOP**.\n  3. Also locks lens for **near vision (accommodation spasm)**.\n- **Other Use:** Stimulates salivary/lacrimal flow in **Sjögren syndrome** & post-radiation **xerostomia**." },
    ],
    { stem: "Pilocarpine lowers intraocular pressure primarily by:", explanation: "M₃-mediated ciliary muscle contraction pulls open the trabecular meshwork to increase aqueous humour outflow.", options: ["Decreasing aqueous production via β₂ block", "Opening trabecular meshwork via ciliary muscle contraction", "Blocking carbonic anhydrase", "Increasing uveoscleral outflow via PGF₂α"], correctIdx: 1 },
    { stem: "Which ocular adverse effect commonly occurs with topical pilocarpine?", explanation: "Sustained ciliary muscle contraction locks the lens in near accommodation (induced myopia + brow ache).", options: ["Mydriasis", "Accommodation spasm & brow ache", "Dry eye", "Retinal detachment always"], correctIdx: 1 },
    "Explain the mechanism of action of pilocarpine in angle-closure glaucoma and mention its key uses and ADRs.",
    "1. Direct M₃ agonist (Gq/IP₃)\n2. Miosis + ciliary muscle pull → trabecular outflow ↑ → IOP ↓\n3. Uses (acute angle closure, Sjögren xerostomia)\n4. ADRs (brow ache, blurred far vision, sweating/salivation).",
    [["Pilocarpine dual eye effect", "Miosis (sphincter pupillae) + ↑ Trabecular outflow (ciliary muscle)."]]
  ),
  p(
    "macrolides-uses-adr",
    "50S bacteriostatic protein-synthesis inhibitors (Azithromycin, Clarithromycin, Erythromycin) for atypicals, respiratory infections, and penicillin allergy.",
    20,
    [
      { key: "core", heading: "1. Mechanism, Uses & ADRs", md: "- **MOA:** Bind **50S ribosomal subunit** → block translocation → bacteriostatic.\n- **Key Drugs:** **Erythromycin** (CYP3A4 inhibitor; motilin agonist → GI cramps), **Clarithromycin** (H. pylori, MAC), **Azithromycin** (longest t½, once daily, NO significant CYP inhibition!).\n- **Top Uses:** *Mycoplasma/Legionella/Chlamydia* (atypical pneumonia), pertussis, diphtheria, *Campylobacter*, **penicillin-allergic patients**.\n- **ADRs (MACRO):** **M**otility/GI cramps, **A**rrhythmias (**QT prolongation**), **C**holestatic jaundice (estolate), **R**ash, **O**totoxicity (transient, high dose)." },
    ],
    { stem: "Which macrolide has the LONGEST half-life and minimal CYP450 drug interactions?", explanation: "Azithromycin concentrates in tissues for days (t½ ~68 h) and does not inhibit CYP3A4.", options: ["Erythromycin", "Clarithromycin", "Azithromycin", "Telithromycin"], correctIdx: 2 },
    { stem: "All macrolides share which potentially serious cardiac adverse effect?", explanation: "Macrolides delay ventricular repolarisation causing QT prolongation and risk of Torsades de Pointes.", options: ["AV shortening", "QT interval prolongation", "Hypertensive crisis", "Hyperkalaemia"], correctIdx: 1 },
    "Outline the mechanism, therapeutic uses, and adverse effects of macrolide antibiotics.",
    "1. 50S translocation block\n2. Comparison: Erythromycin vs Clarithromycin vs Azithromycin\n3. Atypical respiratory, STI, H. pylori, penicillin-allergy uses\n4. GI upset, QT prolongation, cholestatic hepatitis, CYP3A4 inhibition.",
    [["Macrolide QT warning", "Erythromycin / Clarithromycin > Azithromycin for CYP3A4 + QT interactions."]]
  ),
  p(
    "merits-demerits-of-combination-of-a-m",
    "Evidence-based rationale for combining antimicrobials (synergy, polymicrobial sepsis, preventing resistance) versus harms (toxicity, cost, antagonism).",
    15,
    [
      { key: "tbl", heading: "1. Merits vs Demerits", md: "| Merits (Justified Indications) | Demerits (Risks of Misuse) |\n| --- | --- |\n| **Synergism** (e.g. β-lactam + aminoglycoside in enterococcal endocarditis; Cotrimoxazole) | **Increased adverse effects & organ toxicity** |\n| **Prevent resistance** (TB 4-drug, HIV ART, *H. pylori*) | **Superinfection** (*C. difficile*, Candida) |\n| **Broad empiric cover** (febrile neutropenia, septic shock) | **Antagonism** (e.g. static tetracycline + cidal penicillin) |\n| **Polymicrobial infections** (intra-abdominal perforation) | Higher cost & false sense of security |" },
    ],
    { stem: "Which antibiotic combination is a classic example of ANTAGONISM?", explanation: "Bacteriostatic drugs halt bacterial division, preventing cell-wall-active β-lactams from killing actively growing cells.", options: ["Trimethoprim + Sulphamethoxazole", "Penicillin + Gentamicin", "Penicillin + Tetracycline", "Amoxicillin + Clavulanic acid"], correctIdx: 2 },
    { stem: "The primary reason for combining 4 first-line drugs in tuberculosis is to:", explanation: "Combination therapy targets independent pathways simultaneously to prevent emergence of resistant mutants.", options: ["Lower tablet count", "Prevent emergence of drug-resistant mutants", "Reduce liver enzyme induction", "Avoid pyridoxine use"], correctIdx: 1 },
    "State the merits and demerits of antimicrobial combination therapy with classic examples.",
    "1. Four justified indications (synergy, resistance prevention, polymicrobial, empiric shock)\n2. Four demerits (toxicity, antagonism, superinfection, cost).",
    [["Classic synergy pair", "β-lactam (wall hole) + Aminoglycoside (30S entry); Cotrimoxazole (sequential folate block)."]]
  ),
  p(
    "phenytoin-valproate-moa-use-adr",
    "Core classic antiepileptics: Phenytoin (Na⁺ channel blocker, zero-order kinetics, gingival hyperplasia) vs Valproate (broad spectrum, teratogen).",
    25,
    [
      { key: "tbl", heading: "1. Phenytoin vs Sodium Valproate", md: "| Feature | Phenytoin | Sodium Valproate |\n| --- | --- | --- |\n| Mechanism | Blocks **voltage-gated Na⁺ channels** | Blocks **Na⁺ + T-type Ca²⁺ + ↑ GABA** |\n| Kinetics | **Zero-order (saturable)** near therapeutic dose! | First-order; **CYP inhibitor** |\n| Key Uses | Focal & generalised tonic-clonic, status epilepticus | **Broad spectrum** (absence, myoclonic, tonic-clonic, bipolar, migraine) |\n| Classic ADRs | **Gingival hyperplasia**, hirsutism, ataxia, nystagmus, osteomalacia, foetal hydantoin | **Hepatotoxicity**, pancreatitis, weight gain, alopecia, tremor, **neural tube defects (spina bifida!)** |" },
    ],
    { stem: "Which antiepileptic switches to zero-order (saturation) elimination kinetics inside its therapeutic range?", explanation: "Small dose increases of phenytoin saturate hepatic enzymes, causing disproportionately sharp toxicity jumps.", options: ["Sodium valproate", "Phenytoin", "Ethosuximide", "Levetiracetam"], correctIdx: 1 },
    { stem: "Which antiepileptic is uniquely effective against ALL seizure types including absence and myoclonic?", explanation: "Sodium valproate combines Na⁺, T-type Ca²⁺, and GABA mechanisms, making it the broadest-spectrum classic AED.", options: ["Phenytoin", "Carbamazepine", "Sodium valproate", "Gabapentin"], correctIdx: 2 },
    "Compare Phenytoin and Sodium Valproate across mechanism, pharmacokinetics, uses, and adverse effects.",
    "1. Phenytoin: Na⁺ block, zero-order kinetics, enzyme inducer, gingival hyperplasia/hirsutism/ataxia\n2. Valproate: triple mechanism, broad spectrum, enzyme inhibitor, hepatotoxicity + NTD teratogenicity.",
    [["Phenytoin classic ADRs", "Gingival hyperplasia · Hirsutism · Ataxia · Megaloblastic anaemia · Zero-order kinetics."]]
  ),
  p(
    "s-e-of-insulin",
    "Major adverse effects of insulin therapy — hypoglycaemia (most common/dangerous), lipodystrophy, weight gain, hypokalaemia, and allergy.",
    15,
    [
      { key: "adr", heading: "1. Key Adverse Effects & Management", md: "1. **Hypoglycaemia (Most common & life-threatening):** Sweating, tremor, tachycardia → confusion/seizure. Treat: oral glucose if awake; **IV 50% dextrose or IM glucagon** if unconscious.\n2. **Lipodystrophy:** Lipohypertrophy (common, poor absorption) or lipoatrophy (rare with recombinant human insulin) — **prevent by rotating injection sites**.\n3. **Weight gain** (anabolic lipogenesis) & transient **hypokalaemia** (Na⁺/K⁺-ATPase shift).\n4. **Oedema**, local allergy, **insulin resistance** (rare anti-insulin antibodies)." },
    ],
    { stem: "Which is the single most common and dangerous adverse effect of insulin therapy?", explanation: "Hypoglycaemia can rapidly cause irreversible brain injury if unrecognised and untreated.", options: ["Lipoatrophy", "Hypoglycaemia", "Weight loss", "Hyperkalaemia"], correctIdx: 1 },
    { stem: "Patients are instructed to rotate subcutaneous insulin injection sites primarily to prevent:", explanation: "Repeated injections at one site cause lipohypertrophy, creating erratic insulin absorption.", options: ["Renal failure", "Lipohypertrophy / lipodystrophy", "Hypokalaemia", "Allergy only"], correctIdx: 1 },
    "Enumerate the adverse effects of insulin and explain immediate management of severe hypoglycaemia.",
    "1. Hypoglycaemia (autonomic vs neuroglycopenic symptoms + dextrose/glucagon)\n2. Lipodystrophy (site rotation)\n3. Weight gain, hypokalaemia, oedema, allergy, Somogyi phenomenon.",
    [["Somogyi effect", "Nocturnal hypoglycaemia triggers counter-regulatory surge → morning rebound hyperglycaemia."]]
  ),
  p(
    "sulphamethoxazole-trimethoprim-cotrimoxazole",
    "Sequential folate-pathway synergy (5:1 ratio SMX:TMP) turning two bacteriostatic drugs into a bactericidal agent for UTI, PJP, and MRSA.",
    20,
    [
      { key: "core", heading: "1. Sequential Blockade & Uses", md: "- **SMX (5 parts):** Competitively inhibits **dihydropteroate synthase** (PABA mimic).\n- **TMP (1 part):** Inhibits **dihydrofolate reductase (DHFR)**.\n- **Ratio:** **5:1** tablet yields optimal **20:1** plasma bactericidal ratio.\n- **Uses:** **PJP (*Pneumocystis jirovecii*) prophylaxis & treatment**, uncomplicated UTI, nocardiosis, *Stenotrophomonas*, community MRSA, shigellosis.\n- **ADRs:** **SJS/TEN**, rash, **megaloblastic anaemia** (folate ↓), **hyperkalaemia** (TMP blocks ENaC), crystalluria, kernicterus in neonates, haemolysis in **G6PD deficiency**." },
    ],
    { stem: "Cotrimoxazole achieves a bactericidal effect via:", explanation: "SMX blocks dihydropteroate synthase and TMP blocks DHFR in the same bacterial folate pathway (sequential synergy).", options: ["Binding 30S and 50S subunits", "Sequential blockade of two steps in bacterial folate synthesis", "Cell-wall cross-link lysis", "DNA gyrase cleavage"], correctIdx: 1 },
    { stem: "Which opportunistic HIV lung infection is prevented and treated first-line with Cotrimoxazole?", explanation: "High-dose TMP-SMX is DOC for Pneumocystis jirovecii pneumonia (PJP) when CD4 < 200/µL.", options: ["Cryptococcosis", "Pneumocystis jirovecii pneumonia (PJP)", "CMV retinitis", "MAC"], correctIdx: 1 },
    "Explain the mechanism of synergy, optimal formulation ratio, therapeutic uses, and ADRs of Cotrimoxazole.",
    "1. SMX (DHPS) + TMP (DHFR) sequential block\n2. 5:1 dose → 20:1 plasma ratio\n3. Uses (PJP, UTI, Nocardia, MRSA)\n4. ADRs (SJS, hyperkalaemia, megaloblastic anaemia, G6PD, kernicterus).",
    [["Cotrimoxazole ratio", "Tablet ratio 5:1 (SMX:TMP) → Plasma ratio 20:1."]]
  ),
  p(
    "synergism-potentiation",
    "Distinguishing Summation (1+1=2), True Synergism (1+1>2), and Potentiation (0+1>1) with classic clinical drug pairings.",
    15,
    [
      { key: "tbl", heading: "1. Drug Combination Types", md: "| Type | Formula | Definition | Classic Example |\n| --- | --- | --- | --- |\n| **Additive (Summation)** | 1 + 1 = 2 | Same mechanism; combined = sum | Aspirin + Paracetamol |\n| **Supra-additive (Potentiation)** | **0 + 1 > 1** | One inactive drug boosts another | **Carbidopa + L-dopa**; **Clavulanate + Amoxicillin** |\n| **Synergism** | **1 + 1 > 2** | Two active drugs exceed sum | **SMX + TMP**; **Penicillin + Gentamicin** |" },
    ],
    { stem: "Amoxicillin paired with clavulanic acid is classically described as:", explanation: "Clavulanic acid has negligible antibacterial activity alone (0) yet strongly boosts amoxicillin (+1) by blocking β-lactamase.", options: ["Antagonism", "Potentiation (0 + 1 > 1)", "Competitive blockade", "Tolerance"], correctIdx: 1 },
    { stem: "Combining two active drugs whose joint effect exceeds the simple sum of each alone is called:", explanation: "True synergism follows 1 + 1 > 2 (e.g., SMX + TMP, penicillin + aminoglycoside).", options: ["Summation", "Synergism", "Tachyphylaxis", "Idiosyncrasy"], correctIdx: 1 },
    "Define additive effect, synergism, and potentiation with two clinical examples each.",
    "1. Additive (1+1=2): aspirin + paracetamol\n2. Synergism (1+1>2): SMX+TMP, penicillin+gentamicin\n3. Potentiation (0+1>1): carbidopa+L-dopa, clavulanate+amoxicillin.",
    [["Quick formula", "Additive 1+1=2 · Synergism 1+1>2 · Potentiation 0+1>1."]]
  ),
  p(
    "therapeutic-index-window-tdm",
    "Quantifying drug safety via Therapeutic Index (LD₅₀/ED₅₀ or TD₅₀/ED₅₀) and guiding narrow-window drugs with Therapeutic Drug Monitoring.",
    20,
    [
      { key: "core", heading: "1. TI, Window & Indications for TDM", md: "- **Therapeutic Index (TI):** **TD₅₀ / ED₅₀** (humans) or **LD₅₀ / ED₅₀** (animals) — higher TI = wider safety margin (e.g., penicillin).\n- **Therapeutic Window:** Plasma concentration band between **minimum effective** and **minimum toxic** levels.\n- **Classic Narrow-TI Drugs Requiring TDM:** **Lithium, Digoxin, Phenytoin, Theophylline, Gentamicin, Vancomycin, Warfarin (INR), Cyclosporine**.\n- **When TDM is NOT needed:** Wide TI drugs or drugs with easy clinical endpoints (antihypertensives → BP; insulin → glucose)." },
    ],
    { stem: "Therapeutic Index (TI) in animal pharmacology studies is calculated as:", explanation: "TI = LD₅₀ / ED₅₀ (larger ratio indicates safer drug margin).", options: ["ED₅₀ / LD₅₀", "LD₅₀ / ED₅₀", "Vd / CL", "Cmax / Tmax"], correctIdx: 1 },
    { stem: "Which drug does NOT require routine plasma-level Therapeutic Drug Monitoring (TDM)?", explanation: "Antihypertensives like amlodipine have a direct measurable endpoint (blood pressure) and wide safety margin.", options: ["Lithium", "Digoxin", "Amlodipine", "Vancomycin"], correctIdx: 2 },
    "Define therapeutic index, therapeutic window, and list five drugs requiring Therapeutic Drug Monitoring.",
    "1. TI formula & safety margin meaning\n2. Therapeutic window definition\n3. Criteria for TDM + 5 narrow-TI drug examples.",
    [["Narrow TI drugs", "Lithium, Digoxin, Phenytoin, Theophylline, Aminoglycosides, Vancomycin, Cyclosporine."]]
  ),
  p(
    "uses-of-alpha-blockers-bph",
    "Selective α₁-blockers (Prazosin, Terazosin, Tamsulosin) in Benign Prostatic Hyperplasia, scorpion sting, hypertension, and phaeochromocytoma.",
    15,
    [
      { key: "uses", heading: "1. Clinical Uses & α₁A Uroselectivity", md: "- **BPH (Benign Prostatic Hyperplasia):** **Tamsulosin, Silodosin (α₁A-selective)** relax prostatic/bladder-neck smooth muscle **without lowering systemic BP** (minimal orthostasis; watch for **intraoperative floppy iris syndrome** & retrograde ejaculation).\n- **Hypertension + BPH:** Prazosin, Terazosin, Doxazosin (watch **first-dose postural hypotension** — give at bedtime!).\n- **Other α-blocker uses:** **Scorpion sting** (Prazosin — DOC!), **Phaeochromocytoma** pre-op (Phenoxybenzamine), **Raynaud phenomenon**." },
    ],
    { stem: "Why is Tamsulosin preferred over Prazosin for normotensive men with BPH?", explanation: "Tamsulosin selectively blocks prostatic α₁A receptors, sparing vascular α₁B receptors and avoiding postural hypotension.", options: ["Blocks β₁ receptors", "Uroselective α₁A blockade avoids orthostatic hypotension", "Shrinks prostate size in 24 h", "Inhibits 5α-reductase"], correctIdx: 1 },
    { stem: "Which drug is the drug of choice for autonomic storm in red scorpion sting?", explanation: "Prazosin reverses intense unopposed α₁ vasoconstriction and prevents pulmonary oedema.", options: ["Atropine", "Prazosin", "Propranolol", "Adrenaline"], correctIdx: 1 },
    "List the therapeutic uses of α-blockers and explain why Tamsulosin is favoured in BPH.",
    "1. Non-selective (phenoxybenzamine/phentolamine) vs α₁-selective vs α₁A-uroselective\n2. BPH, HTN+BPH, scorpion sting, phaeochromocytoma, Raynaud\n3. First-dose syncope & floppy iris precautions.",
    [["Tamsulosin eye warning", "Intraoperative Floppy Iris Syndrome (IFIS) during cataract surgery."]]
  ),
  p(
    "warfarin-moa-use-s-e-d-i-antidote",
    "Oral vitamin K epoxide reductase inhibitor (Factors II, VII, IX, X + Protein C/S) with PT/INR monitoring, major CYP interactions, and Vitamin K/PCC reversal.",
    25,
    [
      { key: "core", heading: "1. Mechanism, Monitoring & Reversal", md: "- **MOA:** Inhibits **Vitamin K epoxide reductase (VKORC1)** → blocks γ-carboxylation of clotting factors **II, VII, IX, X** and **Protein C & S**.\n- **Delayed onset (3–5 days):** Existing circulating factors must decay first (Factor VII clears fastest — early transient **hypercoagulable state** as Protein C drops too → **bridge with heparin!**).\n- **Monitor:** **PT / INR** (target **2.0–3.0** for AF/DVT; **2.5–3.5** mechanical valves).\n- **Reversal:** Mild ↑ INR → withhold / oral **Vitamin K₁**; **Life-threatening bleed** → **4-factor PCC (or FFP) + IV Vitamin K₁**.\n- **Teratogen:** Crosses placenta (**fetal warfarin syndrome** — nasal hypoplasia, chondrodysplasia)." },
      { key: "di", heading: "2. Major Drug Interactions", md: "- **↑ Bleeding (CYP inhibitors / displacement):** Amiodarone, Metronidazole, Cotrimoxazole, Fluconazole, NSAIDs, Ciprofloxacin.\n- **↓ Effect (CYP inducers):** **Rifampicin**, Carbamazepine, Phenytoin, Phenobarbitone, St. John's wort." },
    ],
    { stem: "Which clotting factor depletes FIRST after starting warfarin?", explanation: "Factor VII has the shortest plasma half-life (~6 hours), so PT rises early before full anticoagulation is achieved.", options: ["Factor II (Prothrombin)", "Factor VII", "Factor IX", "Factor X"], correctIdx: 1 },
    { stem: "For life-threatening major bleeding in a patient with INR 8.5 on warfarin, the FASTEST reversal is:", explanation: "4-factor PCC (or FFP) immediately replaces active clotting factors, while IV Vitamin K₁ takes hours to restart synthesis.", options: ["Oral Vitamin K alone", "4-factor PCC (or FFP) + IV Vitamin K₁", "Protamine sulphate", "Aspirin"], correctIdx: 1 },
    "Describe the mechanism, monitoring, drug interactions, adverse effects, and antidote of warfarin.",
    "1. VKORC1 inhibition (II, VII, IX, X + Protein C/S)\n2. Heparin bridging rationale (early Protein C drop)\n3. PT/INR monitoring, fetal warfarin teratogenicity\n4. CYP inducers/inhibitors & PCC/FFP + Vit K₁ reversal.",
    [["Warfarin factors", "1972 → Factors X, IX, VII, II (+ Proteins C & S)."], ["Fastest bleed reversal", "4-factor PCC (or FFP) + IV Vitamin K₁."]]
  ),
];
