import type { Phase3LessonSeed } from "./types";

export const BATCH3_MICROBIOLOGY_LESSONS: Phase3LessonSeed[] = [
  {
    subject: "MICROBIOLOGY",
    topicSlug: "dengue-chikungunya-patho-classification-ld",
    summary:
      "Aedes aegypti-borne arboviruses: Dengue (4 serotypes, ADE pathogenesis, warning signs, NS1/IgM timeline) compared cleanly with Chikungunya.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "dengue-vs-chik",
        heading: "1. Classification & Dengue vs Chikungunya",
        contentMd:
          "| Feature | Dengue Virus | Chikungunya Virus |\n| --- | --- | --- |\n| Family | *Flaviviridae* (ssRNA+, enveloped) | *Togaviridae* / Alphavirus (ssRNA+) |\n| Vector | ***Aedes aegypti*** (day-biter) | ***Aedes aegypti / albopictus*** |\n| Serotypes | **4 serotypes (DENV 1–4)** | 1 major serotype (lifelong immunity) |\n| Fever & pain | Retro-orbital pain, myalgia ('**breakbone fever**') | **Severe crippling symmetric polyarthralgia** (can persist months!) |\n| Key complication | **Plasma leakage / DSS / haemorrhage / thrombocytopenia** | Chronic disabling arthritis |\n| Lab hallmark | **Marked ↓ platelets, ↑ haematocrit (haemoconcentration)** | Mild ↓ platelets; rarely severe shock |",
      },
      {
        sectionKey: "ade-diagnosis",
        heading: "2. Dengue Pathogenesis (ADE) & Day-Wise Lab Diagnosis",
        contentMd:
          "- **Antibody-Dependent Enhancement (ADE):** Heterotypic (different serotype) secondary infection binds **non-neutralising IgG** from first infection → enters **macrophages via Fcγ receptor** → massive viral replication + **cytokine storm** → endothelial plasma leakage → **Severe Dengue (DSS/DHF)**.\n- **WHO Severity Categories:** Dengue **without warning signs** · Dengue **with warning signs** (abdominal pain, persistent vomiting, mucosal bleed, lethargy, ↑Hct + rapid ↓platelets) · **Severe Dengue** (plasma leakage/shock, severe bleeding, organ impairment).\n- **Day-Wise Diagnosis:**\n  - **Days 1–5 (Acute):** **NS1 Antigen ELISA** & **RT-PCR** (gold standard confirmation).\n  - **Day 5 onward:** **IgM Capture ELISA (MAC-ELISA)** (acute/recent infection); **IgG rises sharply in secondary infection** (**IgM:IgG ratio <1.2** suggests secondary dengue!).",
      },
    ],
    mcqs: [
      {
        stem: "Which Dengue diagnostic marker is most sensitive during the first 3 days of fever?",
        difficulty: "FOUNDATION",
        explanation: "NS1 antigen (and viral RNA by RT-PCR) peaks during the viraemic acute phase (Days 1–5), before IgM antibodies appear.",
        options: [
          { label: "A", text: "Dengue IgG alone", isCorrect: false, explanation: "Indicates past infection unless rising steeply in secondary dengue." },
          { label: "B", text: "NS1 Antigen / RT-PCR", isCorrect: true, explanation: "Correct: detects early acute infection during Days 1–5." },
          { label: "C", text: "Widal agglutination", isCorrect: false, explanation: "Used for enteric fever." },
          { label: "D", text: "Weil-Felix test", isCorrect: false, explanation: "Legacy test for rickettsial infections." },
        ],
      },
      {
        stem: "Why is a SECOND infection with a different Dengue serotype more likely to progress to Severe Dengue (DSS)?",
        difficulty: "FOUNDATION",
        explanation: "Non-neutralising cross-reactive IgG from the primary infection facilitates viral uptake into monocytes/macrophages via Fcγ receptors (ADE), triggering intense cytokine-driven plasma leakage.",
        options: [
          { label: "A", text: "Antibody-Dependent Enhancement (ADE)", isCorrect: true, explanation: "Correct: Fc-mediated entry enhances replication and cytokine storm." },
          { label: "B", text: "Complete absence of T cells", isCorrect: false, explanation: "Cytotoxic T cells actually contribute to cytokine surge." },
          { label: "C", text: "Direct bacterial endotoxin release", isCorrect: false, explanation: "Dengue is viral." },
          { label: "D", text: "Formation of liver hypnozoites", isCorrect: false, explanation: "Occurs in P. vivax/ovale malaria." },
        ],
      },
    ],
    saq: {
      stem: "Explain Antibody-Dependent Enhancement in Dengue and tabulate its day-wise laboratory diagnosis and differences from Chikungunya (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "ADE: Secondary heterotypic DENV infection → non-neutralising IgG binds virus → FcγR macrophage entry → cytokine storm → plasma leakage/DSS.\nLab: Day 1–5 (NS1 Ag, RT-PCR); Day ≥5 (MAC-ELISA IgM; IgG high early in secondary infection).\nCompare Chikungunya: Togaviridae, prominent crippling arthralgia, less plasma leakage/thrombocytopenia.",
    },
    flashcards: [
      { front: "Key warning sign combination of Dengue plasma leakage on CBC?", back: "Rising haematocrit (haemoconcentration) WITH rapidly falling platelet count." },
      { front: "Mosquito vector for both Dengue and Chikungunya?", back: "Aedes aegypti (clean stagnant water, daytime feeder)." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "hiv-structure-transmission-patho-stages-lab-diagnosis-opportunistic-infections-n",
    summary:
      "Retrovirus HIV-1/HIV-2: envelope & structural genes (gag, pol, env), CD4+ T-cell depletion, WHO clinical stages, NACO 3-test strategy, window period, and CD4-stratified opportunistic infections.",
    estimatedMinutes: 35,
    sections: [
      {
        sectionKey: "structure-patho",
        heading: "1. Structure, Genes & Pathogenesis",
        contentMd:
          "- **Family:** *Retroviridae* (**Lentivirus**); diploid positive-sense ssRNA + **Reverse Transcriptase, Integrase, Protease**.\n- **3 Structural Genes:**\n  - **`gag`:** p24 (capsid core — **earliest antigen!**), p17 (matrix)\n  - **`pol`:** Reverse transcriptase, integrase, protease\n  - **`env`:** **gp120** (binds **CD4 + CCR5/CXCR4** co-receptor) & **gp41** (fusion!)\n- **Natural history:** Acute retroviral syndrome (high viraemia) → clinical latency (viral set point; progressive **CD4+ T-cell decline**) → **AIDS (CD4 <200/µL)**.",
      },
      {
        sectionKey: "naco-diagnosis",
        heading: "2. Laboratory Diagnosis (NACO Strategy III) & Window Period",
        contentMd:
          "- **Window Period:** Time from infection to detectable antibodies (**~3–12 weeks**; shortened to **~2 weeks** by **4th-gen Ag/Ab ELISA** detecting **p24** and **~10 days** by **HIV RNA PCR/NAT**!).\n- **NACO Strategy III (for asymptomatic diagnosis in India):** Requires **3 sequential reactive rapid/ELISA tests using different antigens/principles** (A1 → A2 → A3). Single test is **NEVER** sufficient to report positive!\n- **Infants <18 months:** Maternal IgG crosses placenta → diagnose with **HIV DNA PCR / viral load** (not serology!).",
      },
      {
        sectionKey: "opportunistic",
        heading: "3. Opportunistic Infections by CD4 Count",
        contentMd:
          "| CD4 Count (/µL) | Classic Opportunistic Infections |\n| --- | --- |\n| **< 500** | **Pulmonary TB** (commonest OI in India!), Oral thrush (*Candida*), Herpes zoster, Kaposi sarcoma (HHV-8) |\n| **< 200** | ***Pneumocystis jirovecii* pneumonia (PJP)**, ***Cryptosporidium*** diarrhoea, *Histoplasma* |\n| **< 100** | ***Toxoplasma* encephalitis** (ring-enhancing lesions), ***Cryptococcal* meningitis** (India ink!), PML (JC virus) |\n| **< 50** | **CMV retinitis** ('pizza-pie'), ***MAC*** (*M. avium* complex), primary CNS lymphoma (EBV) |",
      },
    ],
    mcqs: [
      {
        stem: "Which HIV gene encodes the p24 core capsid antigen detected in 4th-generation screening assays?",
        difficulty: "FOUNDATION",
        explanation: "The gag gene encodes internal structural proteins including p24 (capsid) and p17 (matrix). env encodes gp120/gp41; pol encodes enzymes.",
        options: [
          { label: "A", text: "env", isCorrect: false, explanation: "Encodes gp120 and gp41 envelope glycoproteins." },
          { label: "B", text: "gag", isCorrect: true, explanation: "Correct: gag encodes p24 core capsid protein." },
          { label: "C", text: "pol", isCorrect: false, explanation: "Encodes reverse transcriptase, integrase, and protease." },
          { label: "D", text: "tat", isCorrect: false, explanation: "Regulatory transactivator gene." },
        ],
      },
      {
        stem: "Which test is required to definitively diagnose HIV infection in a 4-month-old infant born to an HIV-positive mother?",
        difficulty: "FOUNDATION",
        explanation: "Transplacental maternal IgG persists up to 18 months, giving false-positive antibody tests; viral DNA PCR (or RNA load) is required.",
        options: [
          { label: "A", text: "Rapid HIV IgG antibody test", isCorrect: false, explanation: "Measures maternal transplacental IgG until ~18 months." },
          { label: "B", text: "HIV DNA PCR (molecular NAT)", isCorrect: true, explanation: "Correct: directly detects integrated proviral DNA in the infant." },
          { label: "C", text: "Western blot for anti-gp120", isCorrect: false, explanation: "Still detects maternal IgG." },
          { label: "D", text: "Mantoux test", isCorrect: false, explanation: "Screens for TB exposure, not HIV." },
        ],
      },
    ],
    saq: {
      stem: "Describe the structure of HIV, NACO Strategy III diagnostic algorithm, and four opportunistic infections stratified by CD4 count (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Structure: Retrovirus, diploid ssRNA+, gag (p24), pol (RT/integrase/protease), env (gp120 binds CD4+CCR5/CXCR4, gp41 fusion).\nNACO Strategy III: 3 sequential reactive assays of different principle/antigen (A1/A2/A3); infants <18 mo need DNA PCR; window period reduced by p24/RNA PCR.\nOIs: <500 TB/thrush, <200 PJP, <100 Toxoplasma/Cryptococcus, <50 CMV retinitis/MAC.",
    },
    flashcards: [
      { front: "Earliest viral marker in acute HIV infection?", back: "HIV RNA (by PCR, ~10 days), followed by p24 antigen (~14–16 days)." },
      { front: "Most common opportunistic infection in HIV-positive adults in India?", back: "Tuberculosis (occurs across CD4 counts, especially <500/µL)." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "hepatitis-b-antigens-transmission-lab-d-prophylaxis",
    summary:
      "Hepadnavirus (partially dsDNA) HBV: antigenic markers (HBsAg, HBeAg, HBcAg), serological interpretation table (acute, chronic, window, immune), transmission, and recombinant vaccine/HBIG prophylaxis.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "antigens",
        heading: "1. Structure & Key Serological Markers",
        contentMd:
          "- **Genome:** Enveloped, **partially double-stranded DNA** (*Hepadnaviridae*); replicates via **RNA intermediate + reverse transcriptase**.\n- **Dane particle:** Complete infective virion (**42 nm**).\n- **HBsAg (surface):** First marker; persistence **>6 months = Chronic HBV**.\n- **HBeAg (envelope/soluble):** Indicates **high viral replication & high infectivity**!\n- **HBcAg (core):** Intrahepatic only (not freely detectable in serum — measure **anti-HBc**!).",
      },
      {
        sectionKey: "serology-table",
        heading: "2. High-Yield HBV Serology Interpretation",
        contentMd:
          "| Clinical State | HBsAg | Anti-HBs | Anti-HBc | HBeAg |\n| --- | --- | --- | --- | --- |\n| **Acute HBV** | **+** | – | **IgM +** | + |\n| **Window Period** | – | – | **IgM +** *(ONLY marker!)* | ± |\n| **Chronic HBV (high infectivity)** | **+** (>6 mo) | – | **IgG +** | **+** |\n| **Recovered / Natural Immunity** | – | **+** | **IgG +** | – |\n| **Vaccinated Immunity** | – | **+ (ONLY marker!)** | **–** | – |",
      },
      {
        sectionKey: "prophylaxis",
        heading: "3. Transmission & Prophylaxis",
        contentMd:
          "- **Routes:** **Parenteral** (blood/needle-stick), **sexual**, **perinatal/vertical** (highest chronicity risk: **~90% in neonates**!).\n- **Active Prophylaxis:** **Recombinant HBsAg subunit vaccine** (`0, 1, 6 months` IM in deltoid; **anti-HBs ≥10 mIU/mL** = protective!).\n- **Post-Exposure / Neonatal Prophylaxis:** **HBIG** (passive immediate protection) **+** **HBV vaccine** at **separate injection sites** within **12 hours of birth** (to HBsAg+ mother) or promptly after needle-stick injury.",
      },
    ],
    mcqs: [
      {
        stem: "A healthcare worker's serology shows: HBsAg (–), Anti-HBs (+), Anti-HBc (–). What is the interpretation?",
        difficulty: "FOUNDATION",
        explanation: "Isolated Anti-HBs occurs only after vaccination with recombinant HBsAg (no exposure to core antigen, so anti-HBc is negative).",
        options: [
          { label: "A", text: "Acute HBV infection", isCorrect: false, explanation: "Would show HBsAg (+) and IgM anti-HBc (+)." },
          { label: "B", text: "Immunity due to HBV vaccination", isCorrect: true, explanation: "Correct: isolated Anti-HBs indicates vaccine-induced immunity." },
          { label: "C", text: "Window period", isCorrect: false, explanation: "Only IgM anti-HBc is positive in the window period." },
          { label: "D", text: "Chronic carrier", isCorrect: false, explanation: "Would show persistent HBsAg (+) >6 months." },
        ],
      },
      {
        stem: "Which marker is the ONLY detectable serological evidence of Hepatitis B infection during the 'window period'?",
        difficulty: "FOUNDATION",
        explanation: "During the window period, HBsAg has fallen below detection and Anti-HBs has not yet risen; IgM anti-HBc bridges the gap.",
        options: [
          { label: "A", text: "HBsAg", isCorrect: false, explanation: "Already cleared in the window period." },
          { label: "B", text: "Anti-HBs", isCorrect: false, explanation: "Not yet detectable." },
          { label: "C", text: "IgM anti-HBc", isCorrect: true, explanation: "Correct: essential diagnostic marker during the window period." },
          { label: "D", text: "HBeAg", isCorrect: false, explanation: "Cleared before the window period." },
        ],
      },
    ],
    saq: {
      stem: "Tabulate the serological profiles of Acute HBV, Window period, Chronic HBV, Recovery, and Vaccination, and outline post-exposure prophylaxis (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Table: HBsAg, Anti-HBs, Anti-HBc (IgM vs IgG), HBeAg across all 5 states.\nHighlight: HBeAg = infectivity; HBsAg >6 mo = chronicity; isolated IgM anti-HBc = window; isolated anti-HBs = vaccine.\nPEP: HBIG + recombinant HBsAg vaccine (0, 1, 6 mo) at separate sites (anti-HBs ≥10 mIU/mL protective).",
    },
    flashcards: [
      { front: "Why does Hepatitis B have a much higher chronicity rate in newborns (~90%) than adults (<5%)?", back: "Immature neonatal cell-mediated immunity fails to clear infected hepatocytes, producing immune tolerance and chronic carriage." },
      { front: "Protective serum anti-HBs titre after HBV vaccination?", back: "≥ 10 mIU/mL." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "diphtheria-toxin-faucial-diphtheria-lab-d-prophylaxis-elek-gel-ppt-test",
    summary:
      "Corynebacterium diphtheriae: diphtheria toxin (EF-2 inhibition), faucial pseudomembrane, Albert stain (metachromatic granules), Loeffler/Tellurite culture, Elek gel precipitation test, and DPT/Tdap.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "toxin-clinical",
        heading: "1. Morphology, Toxin Mechanism & Faucial Diphtheria",
        contentMd:
          "- ***Corynebacterium diphtheriae***: Club-shaped, Gram-positive pleomorphic bacilli arranged in **Chinese-letter / cuneiform pattern**; contain **Babes-Ernst (metachromatic/volutin) granules**.\n- **Diphtheria Toxin:** Encoded by **β-corynephage (`tox` gene)**! **A-B exotoxin** — B binds HB-EGF → A **ADP-ribosylates Elongation Factor-2 (EF-2)** → **halts host protein synthesis → cell death**.\n- **Faucial Diphtheria:** Adherent **dirty grey-white pseudomembrane** over tonsils (**bleeds on removal!**), **bull-neck cervical lymphadenopathy**.\n- **Complications:** Airway obstruction, **toxic myocarditis** (arrhythmias — major killer!), **palatal/cranial nerve palsy**.",
      },
      {
        sectionKey: "lab-elek",
        heading: "2. Laboratory Diagnosis & Elek Gel Precipitation Test",
        contentMd:
          "- **Specimen:** **Two throat swabs** (one for microscopy, one for culture) from edge of pseudomembrane.\n- **Microscopy:** **Albert stain** → **green bacilli with bluish-black metachromatic granules**.\n- **Culture:**\n  - **Loeffler's serum slope** (fast growth: **6–8 h**, enhances granules!)\n  - **Potassium tellurite blood agar (PTA)** (selective → **black/grey colonies**; biotypes *gravis, intermedius, mitis*)\n- **Toxigenicity — Elek's Gel Precipitation Test:** Filter-paper strip soaked with **diphtheria antitoxin** is placed on agar; test and control strains are streaked at **right angles**. **Arrowhead lines of precipitation** confirm a **toxigenic strain**!\n- **Treatment & Prophylaxis:** Immediate **anti-diphtheritic serum (ADS)** (neutralises unbound toxin!) + **penicillin/erythromycin**. Active immunisation: **formol toxoid (DPT / Pentavalent / Td)**.",
      },
    ],
    mcqs: [
      {
        stem: "By which molecular mechanism does Diphtheria toxin kill host cardiac and mucosal epithelial cells?",
        difficulty: "FOUNDATION",
        explanation: "Diphtheria toxin (like Pseudomonas exotoxin A) ADP-ribosylates Elongation Factor-2 (EF-2), irreversibly stopping protein synthesis.",
        options: [
          { label: "A", text: "ADP-ribosylation of Gsα raising cAMP", isCorrect: false, explanation: "Mechanism of cholera toxin." },
          { label: "B", text: "ADP-ribosylation of Elongation Factor-2 (EF-2)", isCorrect: true, explanation: "Correct: inhibits protein synthesis and causes myocarditis/pseudomembrane." },
          { label: "C", text: "Cleavage of SNARE proteins preventing GABA release", isCorrect: false, explanation: "Mechanism of tetanus toxin." },
          { label: "D", text: "Superantigen cross-linking of MHC-II and TCR", isCorrect: false, explanation: "Mechanism of TSST-1 / SPE." },
        ],
      },
      {
        stem: "What is the purpose of Elek's gel precipitation test in Corynebacterium diphtheriae diagnosis?",
        difficulty: "FOUNDATION",
        explanation: "Elek's test is an in-vitro immunodiffusion assay that detects whether an isolated strain actually produces diphtheria toxin.",
        options: [
          { label: "A", text: "To determine penicillin MIC", isCorrect: false, explanation: "Not an AST method." },
          { label: "B", text: "To demonstrate toxin production (toxigenicity)", isCorrect: true, explanation: "Correct: arrowhead precipitin lines confirm toxigenic strain." },
          { label: "C", text: "To stain metachromatic granules", isCorrect: false, explanation: "Albert's stain demonstrates granules." },
          { label: "D", text: "To detect H. influenzae satellitism", isCorrect: false, explanation: "Unrelated test." },
        ],
      },
    ],
    saq: {
      stem: "Describe the mechanism of diphtheria toxin, laboratory diagnosis (including Elek's test), and prophylaxis of diphtheria (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Toxin: β-phage encoded A-B exotoxin → ADP-ribosylates EF-2 → blocks protein synthesis (myocarditis, neuropathy, pseudomembrane).\nLab: Throat swabs, Albert stain (green bacilli, blue-black granules), Loeffler slope (6–8 h), Potassium tellurite agar (black colonies), Elek's gel precipitation test (arrowhead precipitin lines).\nTreatment/Prophylaxis: ADS (immediate!) + erythromycin/penicillin; DPT/Pentavalent toxoid vaccine.",
    },
    flashcards: [
      { front: "Why is Diphtheria antitoxin (ADS) given IMMEDIATELY on clinical suspicion before lab results?", back: "ADS neutralises ONLY free circulating toxin; once toxin enters cells, damage (myocarditis/palsy) is irreversible." },
      { front: "Staining appearance of C. diphtheriae on Albert's stain?", back: "Green pleomorphic rods in Chinese-letter arrangement with bluish-black metachromatic (volutin) granules." },
    ],
  },
];
