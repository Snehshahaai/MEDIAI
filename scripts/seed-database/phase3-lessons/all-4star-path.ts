import type { Phase3LessonSeed } from "./types";

export const REMAINING_4STAR_PATH: Phase3LessonSeed[] = [
  {
    subject: "PATHOLOGY",
    topicSlug: "microscopic-examination-of-urine",
    summary:
      "Clinical pathology guide to urine sediment microscopy: RBCs/WBCs, epithelial cells, urinary casts (hyaline, RBC, WBC, granular, waxy, fatty), crystals, and diagnostic correlations.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "casts",
        heading: "1. Urinary Casts (Formed in DCT & Collecting Duct — Tamm-Horsfall Protein)",
        contentMd:
          "| Cast Type | Clinical Meaning |\n| --- | --- |\n| **Hyaline casts** | Normal in concentrated urine, exercise, fever, dehydration |\n| **RBC casts** | **Glomerulonephritis (Nephritic syndrome!)** — pathognomonic of glomerular bleeding |\n| **WBC casts** | **Acute pyelonephritis**, acute interstitial nephritis |\n| **Muddy brown granular casts** | **Acute Tubular Necrosis (ATN)** |\n| **Waxy ('broad') casts** | **Chronic renal failure (ESRD)** — stasis in dilated tubules |\n| **Fatty casts ('Maltese cross')** | **Nephrotic syndrome** |",
      },
      {
        sectionKey: "cells-crystals",
        heading: "2. Cells & Common Crystals",
        contentMd:
          "- **Dysmorphic RBCs / Acanthocytes:** Glomerular origin (vs isomorphic RBCs = lower urinary tract/stones).\n- **Pyuria (>5 WBC/HPF):** UTI, sterile pyuria (**renal TB**, chlamydia, analgesic nephropathy).\n- **Common Crystals:**\n  - *Acidic urine:* **Calcium oxalate** (envelope/dumb-bell), **Uric acid** (diamond/rhomboid), **Cystine** (hexagonal — cystinuria!)\n  - *Alkaline urine:* **Triple phosphate / Struvite** (**coffin-lid** — *Proteus* staghorn calculi!).",
      },
    ],
    mcqs: [
      {
        stem: "Which urinary cast is classically pathognomonic for Acute Tubular Necrosis (ATN)?",
        difficulty: "FOUNDATION",
        explanation: "Sloughed degenerating renal tubular epithelial cells coalesce into 'muddy brown' granular casts in ATN.",
        options: [
          { label: "A", text: "RBC casts", isCorrect: false, explanation: "Pathognomonic for glomerulonephritis / nephritic syndrome." },
          { label: "B", text: "Muddy brown granular casts", isCorrect: true, explanation: "Correct: hallmark finding in ATN." },
          { label: "C", text: "WBC casts", isCorrect: false, explanation: "Indicate acute pyelonephritis / interstitial nephritis." },
          { label: "D", text: "Fatty casts", isCorrect: false, explanation: "Indicate nephrotic syndrome." },
        ],
      },
      {
        stem: "'Coffin-lid' shaped triple phosphate (struvite) crystals in alkaline urine are strongly linked to infection with which urease-producing organism?",
        difficulty: "FOUNDATION",
        explanation: "Proteus mirabilis produces urease, splitting urea into ammonia, alkalinising urine, and precipitating magnesium ammonium phosphate (struvite) staghorn stones.",
        options: [
          { label: "A", text: "Proteus mirabilis", isCorrect: true, explanation: "Correct: urease-positive cause of alkaline urine and staghorn calculi." },
          { label: "B", text: "Candida albicans", isCorrect: false, explanation: "Does not cause struvite stones." },
          { label: "C", text: "Enterobius vermicularis", isCorrect: false, explanation: "Pinworm." },
          { label: "D", text: "Lactobacillus", isCorrect: false, explanation: "Produces acidic pH." },
        ],
      },
    ],
    saq: {
      stem: "Enumerate six types of urinary casts with their clinical significance, and name three common urine crystals (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Casts (Tamm-Horsfall matrix): Hyaline (normal/exercise), RBC (glomerulonephritis), WBC (pyelonephritis), Muddy brown granular (ATN), Fatty/Maltese cross (nephrotic), Broad waxy (CKD/ESRD).\nCrystals: Calcium oxalate (envelope), Uric acid (rhomboid), Cystine (hexagonal), Struvite/triple phosphate (coffin-lid, Proteus).",
    },
    flashcards: [
      { front: "Protein forming the backbone matrix of ALL urinary casts?", back: "Tamm-Horsfall protein (uromodulin), secreted by thick ascending limb of loop of Henle." },
      { front: "Shape of Calcium Oxalate vs Cystine crystals?", back: "Calcium oxalate = envelope/octahedral · Cystine = flat hexagonal plates." },
    ],
  },
  {
    subject: "PATHOLOGY",
    topicSlug: "nephritic-syndrome",
    summary:
      "Inflammatory glomerular injury causing haematuria, RBC casts, hypertension, oliguria, and mild proteinuria — contrasted directly with Nephrotic Syndrome plus PSGN & RPGN highlights.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "comparison",
        heading: "1. Classic Triad & Nephritic vs Nephrotic Comparison",
        contentMd:
          "| Feature | Nephritic Syndrome | Nephrotic Syndrome |\n| --- | --- | --- |\n| Core mechanism | **Immune inflammation** of glomeruli | **Charge/podocyte barrier damage** |\n| **Proteinuria** | **Sub-nephrotic (<3.5 g/day)** | **Massive (>3.5 g/day)** |\n| **Haematuria** | **Prominent (cola-coloured urine, dysmorphic RBCs, RBC casts!)** | Absent / minimal |\n| **Hypertension & Azotaemia** | **Prominent** (oliguria + ↓ GFR) | Usually absent initially |\n| **Oedema** | Mild (periorbital) | **Severe generalised (anasarca)** |\n| Classic examples | **PSGN**, **IgA nephropathy**, **RPGN**, **Goodpasture** | **MCD**, FSGS, Membranous, Diabetic nephropathy |",
      },
      {
        sectionKey: "prototypes",
        heading: "2. High-Yield Nephritic Prototypes",
        contentMd:
          "- **Acute Post-Streptococcal Glomerulonephritis (PSGN):** Type III HS, 1–3 wk after Group A Strep pharyngitis/impetigo; **lumpy-bumpy granular IgG/C3**, **subepithelial humps on EM**, **low C3**, ↑ ASO titre; children usually recover fully.\n- **IgA Nephropathy (Berger's):** Commonest glomerulonephritis globally; **synpharyngitic** haematuria (days after URI); mesangial **IgA** deposits.\n- **Rapidly Progressive GN (RPGN):** **Crescents** in Bowman's space (fibrin + proliferating parietal epithelial cells + macrophages); Types I (linear — Goodpasture), II (granular — PSGN/SLE), III (pauci-immune — **ANCA vasculitis**).",
      },
    ],
    mcqs: [
      {
        stem: "Which electron microscopy finding is pathognomonic for Acute Post-Streptococcal Glomerulonephritis (PSGN)?",
        difficulty: "FOUNDATION",
        explanation: "PSGN displays discrete subepithelial electron-dense 'humps' along the glomerular basement membrane.",
        options: [
          { label: "A", text: "Subepithelial electron-dense humps", isCorrect: true, explanation: "Correct: classic immune-complex deposits of PSGN." },
          { label: "B", text: "Diffuse podocyte foot-process effacement alone", isCorrect: false, explanation: "Minimal change disease." },
          { label: "C", text: "Linear IgG immunofluorescence without humps", isCorrect: false, explanation: "Goodpasture syndrome (anti-GBM)." },
          { label: "D", text: "Kimmelstiel-Wilson nodules", isCorrect: false, explanation: "Diabetic nephropathy." },
        ],
      },
      {
        stem: "A child develops gross haematuria 2 days AFTER a viral upper respiratory infection (synpharyngitic haematuria). What is the most likely diagnosis?",
        difficulty: "FOUNDATION",
        explanation: "IgA nephropathy presents within 1–3 days of a URI ('synpharyngitic'), unlike PSGN which has a 1–3 week latent period.",
        options: [
          { label: "A", text: "IgA nephropathy (Berger's disease)", isCorrect: true, explanation: "Correct: mesangial IgA deposition triggered rapidly alongside mucosal infection." },
          { label: "B", text: "PSGN", isCorrect: false, explanation: "Has a longer 1–3 week latent interval after strep infection." },
          { label: "C", text: "Minimal change disease", isCorrect: false, explanation: "Presents with nephrotic oedema, not gross haematuria." },
          { label: "D", text: "Amyloidosis", isCorrect: false, explanation: "Chronic nephrotic syndrome." },
        ],
      },
    ],
    saq: {
      stem: "Compare Nephritic and Nephrotic syndromes and outline the microscopy findings of PSGN and RPGN (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Table: Proteinuria (<3.5 vs >3.5 g/d), haematuria/RBC casts (prominent vs minimal), HTN/azotaemia (prominent vs mild), oedema (mild vs anasarca), examples.\nPSGN: Hypercellular enlarged glomeruli, lumpy-bumpy IgG/C3, subepithelial humps, ↓C3.\nRPGN: Cellular/fibrous crescents (fibrin + parietal epithelium + macrophages); 3 IF types (linear, granular, pauci-immune/ANCA).",
    },
    flashcards: [
      { front: "Key distinguishing timing: PSGN vs IgA nephropathy after sore throat?", back: "PSGN = 1–3 weeks later ('post-pharyngitic') · IgA nephropathy = 1–3 days later ('synpharyngitic')." },
      { front: "Three components forming glomerular crescents in RPGN?", back: "Fibrin + proliferating parietal epithelial cells + infiltrating macrophages." },
    ],
  },
  {
    subject: "PATHOLOGY",
    topicSlug: "liver-function-test",
    summary:
      "Clinical biochemistry panel for liver disease: hepatocellular injury (ALT/AST), cholestasis (ALP/GGT), synthetic function (albumin/PT), bilirubin patterns, and jaundice differentiation.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "panel",
        heading: "1. Functional Classification of LFTs",
        contentMd:
          "- **Hepatocellular Injury:** **ALT** (more liver-specific, cytosolic) & **AST** (also heart/muscle/mitochondrial). **AST:ALT > 2:1** suggests **alcoholic hepatitis**; massive rise (>1000 U/L) = acute viral/ischaemic/acetaminophen hepatitis.\n- **Cholestasis (Biliary Obstruction):** **ALP** (also bone/placenta!) + **GGT** (**confirms hepatic origin** & induced by alcohol!).\n- **Synthetic Function:** **Serum Albumin** (chronic liver failure — long t½ ~20 days) & **Prothrombin Time (PT/INR)** (acute liver failure — Factor VII t½ ~6 h!).\n- **Excretory / Conjugation:** **Unconjugated (indirect) vs Conjugated (direct) Bilirubin**, Urine bilirubin & urobilinogen.",
      },
      {
        sectionKey: "jaundice-table",
        heading: "2. Differentiation of Jaundice (High-Yield Exam Table)",
        contentMd:
          "| Parameter | Pre-hepatic (Haemolytic) | Hepatocellular | Post-hepatic (Obstructive) |\n| --- | --- | --- | --- |\n| **Bilirubin Type** | **Unconjugated (Indirect ↑)** | **Mixed** (both ↑) | **Conjugated (Direct ↑)** |\n| **AST / ALT** | Normal | **Markedly ↑↑↑** | Mild/moderate ↑ |\n| **ALP & GGT** | Normal | Mild/moderate ↑ | **Markedly ↑↑↑** |\n| **Urine Bilirubin** | **Absent** (acholuric!) | Present | **Strongly +** (dark tea urine) |\n| **Urine Urobilinogen** | **Increased ↑↑** | Variable/↓ | **Absent / ↓** (pale clay stools!) |",
      },
    ],
    mcqs: [
      {
        stem: "Which enzyme confirms that an elevated serum Alkaline Phosphatase (ALP) originates from the hepatobiliary system rather than bone disease?",
        difficulty: "FOUNDATION",
        explanation: "Gamma-glutamyl transferase (GGT) rises in hepatobiliary cholestasis alongside ALP, but remains normal in isolated bone disorders (e.g., Paget's, osteomalacia).",
        options: [
          { label: "A", text: "GGT (gamma-glutamyl transferase)", isCorrect: true, explanation: "Correct: hepatobiliary-specific confirmation for raised ALP." },
          { label: "B", text: "CK-MB", isCorrect: false, explanation: "Cardiac muscle marker." },
          { label: "C", text: "Serum amylase", isCorrect: false, explanation: "Pancreatic marker." },
          { label: "D", text: "Acid phosphatase", isCorrect: false, explanation: "Prostatic marker." },
        ],
      },
      {
        stem: "Which coagulation/protein test is the BEST early indicator of ACUTE fulminant hepatic failure?",
        difficulty: "INTERMEDIATE",
        explanation: "Clotting Factor VII has a half-life of only ~6 hours (so PT/INR prolongs rapidly), whereas albumin has a ~20-day half-life.",
        options: [
          { label: "A", text: "Prothrombin Time (PT / INR)", isCorrect: true, explanation: "Correct: earliest sensitive marker of acute hepatic synthetic failure." },
          { label: "B", text: "Serum albumin", isCorrect: false, explanation: "Long half-life (~20 days) — reflects chronic liver disease." },
          { label: "C", text: "Urine urobilinogen", isCorrect: false, explanation: "Reflects biliary flow/haemolysis." },
          { label: "D", text: "Total cholesterol", isCorrect: false, explanation: "Not an acute synthetic failure marker." },
        ],
      },
    ],
    saq: {
      stem: "Classify Liver Function Tests and tabulate laboratory differences among haemolytic, hepatocellular, and obstructive jaundice (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Classes: Injury (ALT/AST), Cholestasis (ALP/GGT), Synthetic (albumin, PT/INR), Excretory (bilirubin, urobilinogen).\nTable: Bilirubin type, ALT/AST, ALP/GGT, urine bilirubin, urine urobilinogen, stool colour across all 3 types of jaundice.",
    },
    flashcards: [
      { front: "Why is urine bilirubin ABSENT ('acholuric jaundice') in haemolytic jaundice?", back: "Unconjugated bilirubin is tightly bound to albumin and is water-insoluble, so it cannot cross the glomerular filtration barrier." },
      { front: "AST:ALT ratio > 2:1 suggests which hepatic condition?", back: "Alcoholic liver disease / alcoholic hepatitis (also elevated GGT)." },
    ],
  },
];
