export interface ComparisonMatrix {
  id: string;
  title: string;
  subtitle: string;
  columns: string[];
  rows: { feature: string; values: string[] }[];
  examTip: string;
}

export const DRUG_COMPARISONS: ComparisonMatrix[] = [
  {
    id: "acei-arb",
    title: "ACE Inhibitors vs ARBs",
    subtitle: "Renin–Angiotensin–Aldosterone System (RAAS) Blockers",
    columns: ["Feature", "ACE Inhibitors (-pril)", "ARBs (-sartan)"],
    rows: [
      {
        feature: "Prototypes",
        values: ["Enalapril, Ramipril, Lisinopril, Captopril", "Losartan, Telmisartan, Valsartan"],
      },
      {
        feature: "Mechanism of Action",
        values: [
          "Inhibits ACE → ↓ Angiotensin II + prevents bradykinin breakdown",
          "Selectively blocks AT₁ receptors (spares AT₂ & bradykinin)",
        ],
      },
      {
        feature: "Dry Cough / Angioedema",
        values: ["Common (5–20% cough) due to ↑ bradykinin", "Rare / minimal (preferred if ACEi cough develops)"],
      },
      {
        feature: "Key Shared ADRs",
        values: [
          "Hyperkalaemia, hypotension, ↑ creatinine, teratogenic",
          "Hyperkalaemia, hypotension, ↑ creatinine, teratogenic",
        ],
      },
      {
        feature: "Contraindications",
        values: [
          "Pregnancy, bilateral renal artery stenosis, hyperkalaemia",
          "Pregnancy, bilateral renal artery stenosis, hyperkalaemia",
        ],
      },
    ],
    examTip:
      "Both dilate the efferent arteriole preferentially — protective in diabetic nephropathy (↓ intraglomerular pressure) but hazardous in bilateral RAS.",
  },
  {
    id: "h2-ppi",
    title: "H₂ Blockers vs Proton Pump Inhibitors",
    subtitle: "Peptic Ulcer & GERD Acid-Suppressive Therapy",
    columns: ["Feature", "H₂ Blockers (-tidine)", "PPIs (-prazole)"],
    rows: [
      {
        feature: "Prototypes",
        values: ["Famotidine, Cimetidine, Nizatidine", "Omeprazole, Pantoprazole, Esomeprazole"],
      },
      {
        feature: "Mechanism",
        values: [
          "Reversible competitive antagonism at parietal cell H₂ receptors",
          "Irreversible covalent inhibition of H⁺/K⁺-ATPase (final common pathway)",
        ],
      },
      {
        feature: "Acid Suppression",
        values: ["~60–70% (better for nocturnal acid)", "> 90% over 24 h (blocks basal + meal-stimulated)"],
      },
      {
        feature: "Timing / Tolerance",
        values: ["Rapid onset; tachyphylaxis develops with chronic use", "Best 30–60 min before meals; no tolerance"],
      },
      {
        feature: "Notable Interactions",
        values: ["Cimetidine inhibits CYP450 & causes gynaecomastia", "Omeprazole inhibits CYP2C19 (↓ clopidogrel activation)"],
      },
    ],
    examTip:
      "Pantoprazole has fewer CYP2C19 interactions than omeprazole — often preferred alongside clopidogrel.",
  },
  {
    id: "beta-blockers",
    title: "Propranolol vs Metoprolol",
    subtitle: "Non-Selective vs Cardioselective (β₁) Antagonists",
    columns: ["Feature", "Propranolol (Non-Selective)", "Metoprolol (β₁-Selective)"],
    rows: [
      {
        feature: "Receptors Blocked",
        values: ["β₁ + β₂ equally", "β₁ > β₂ (selectivity diminishes at high doses)"],
      },
      {
        feature: "Asthma / COPD Risk",
        values: ["High risk of bronchospasm (β₂ block) — avoid", "Safer relative profile, still use with caution"],
      },
      {
        feature: "Diabetes / Hypoglycaemia",
        values: ["Masks tachycardia/tremor & delays glycogenolysis recovery", "Less impairment of glycogenolysis; still masks tachycardia"],
      },
      {
        feature: "Distinct Indications",
        values: ["Essential tremor, migraine, portal HTN varices, thyrotoxicosis", "HFrEF (succinate), post-MI, angina, hypertension"],
      },
      {
        feature: "CNS Penetration",
        values: ["High (lipophilic) → nightmares, fatigue", "Moderate"],
      },
    ],
    examTip:
      "Remember 'A–M' cardioselective β₁ blockers (Atenolol, Acebutolol, Bisoprolol, Esmolol, Metoprolol, Nebivolol) — Nebivolol also releases NO.",
  },
  {
    id: "heparin-warfarin",
    title: "Heparin (UFH) vs Warfarin",
    subtitle: "Parenteral vs Oral Anticoagulants",
    columns: ["Feature", "Unfractionated Heparin (UFH)", "Warfarin"],
    rows: [
      {
        feature: "Route & Onset",
        values: ["IV / SC · Immediate onset", "Oral · Slow onset (3–5 days; needs bridging)"],
      },
      {
        feature: "Mechanism",
        values: ["Activates Antithrombin III → inhibits IIa (thrombin) & Xa", "Inhibits VKORC1 → ↓ factors II, VII, IX, X & proteins C/S"],
      },
      {
        feature: "Lab Monitoring",
        values: ["aPTT", "PT / INR (typical target 2.0–3.0)"],
      },
      {
        feature: "Specific Antidote",
        values: ["Protamine sulfate (chemical neutralization)", "Vitamin K₁ (slow) / 4-factor PCC or FFP (urgent)"],
      },
      {
        feature: "Pregnancy Safety",
        values: ["Safe (large polymer; does not cross placenta)", "Contraindicated (teratogenic — fetal warfarin syndrome)"],
      },
    ],
    examTip:
      "Protein C has a short half-life like Factor VII — early warfarin monotherapy can transiently be prothrombotic (risk of skin necrosis).",
  },
  {
    id: "diuretics",
    title: "Loop vs Thiazide vs K⁺-Sparing Diuretics",
    subtitle: "Nephron Site, Efficacy & Electrolyte Signature",
    columns: ["Feature", "Loop (Furosemide)", "Thiazide (HCTZ)", "K⁺-Sparing (Spironolactone)"],
    rows: [
      {
        feature: "Site of Action",
        values: ["Thick ascending limb (NKCC2)", "Early DCT (Na⁺/Cl⁻ symporter)", "Collecting duct (aldosterone/ENaC)"],
      },
      {
        feature: "Relative Efficacy",
        values: ["High ceiling (~20–25% Na⁺)", "Moderate (~5–8% Na⁺)", "Weak (~2–3% Na⁺)"],
      },
      {
        feature: "Serum K⁺ & Ca²⁺",
        values: ["↓ K⁺ · ↓ Ca²⁺ ('Loops Lose Ca²⁺')", "↓ K⁺ · ↑ Ca²⁺ (good in stones)", "↑ K⁺ (hyperkalaemia risk)"],
      },
      {
        feature: "Distinct ADR",
        values: ["Ototoxicity, sulfa allergy, metabolic alkalosis", "Hyperuricaemia, hyperglycaemia, hyperlipidaemia", "Gynaecomastia (spironolactone)"],
      },
    ],
    examTip:
      "Use loop diuretics for acute pulmonary oedema; use thiazides for uncomplicated chronic hypertension and idiopathic hypercalciuria.",
  },
];
