import type { Phase3LessonSeed } from "./types";

export const REMAINING_4STAR_MICRO_B: Phase3LessonSeed[] = [
  {
    subject: "MICROBIOLOGY",
    topicSlug: "pneumococcal-pneumonia-virulence-factors-lab-d",
    summary:
      "Streptococcus pneumoniae: polysaccharide capsule (Quellung), lancet-shaped diplococci, α-haemolysis, Optochin sensitivity, bile solubility, and PCV/PPSV vaccines.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "virulence-lab",
        heading: "1. Virulence Factors & Classic Identification",
        contentMd:
          "- **Morphology:** **Lancet-shaped (flame-shaped) Gram-positive diplococci**, **capsulated**.\n- **Major Virulence Factor:** **Polysaccharide capsule** (anti-phagocytic; >90 serotypes — **Quellung swelling test!**), **IgA1 protease**, pneumolysin.\n- **Laboratory Diagnosis (differentiates from Viridans Strep!):**\n  - **Blood agar:** **α-haemolysis** (greenish zone), **draughtsman / carrom-coin colonies** (central autolysis).\n  - **Optochin test:** **SENSITIVE** (zone ≥14 mm) *(Viridans = resistant)*.\n  - **Bile solubility:** **SOLUBLE** in 10% sodium deoxycholate *(Viridans = insoluble)*.\n  - **Inulin fermentation:** **Positive**.\n- **Vaccines:** **PCV** (conjugate — T-cell dependent, effective in **infants <2 yr**) & **PPSV23** (polysaccharide — adults ≥65 / asplenia).",
      },
    ],
    mcqs: [
      {
        stem: "Which pair of tests reliably differentiates Streptococcus pneumoniae from Viridans Streptococci?",
        difficulty: "FOUNDATION",
        explanation: "S. pneumoniae is Optochin-sensitive and Bile-soluble (and ferments inulin), whereas Viridans streptococci are Optochin-resistant and Bile-insoluble.",
        options: [
          { label: "A", text: "Optochin sensitivity and Bile solubility", isCorrect: true, explanation: "Correct: gold-standard phenotypic differentiation." },
          { label: "B", text: "Bacitracin sensitivity and PYR positive", isCorrect: false, explanation: "Identifies S. pyogenes (Group A)." },
          { label: "C", text: "CAMP test and Hippurate hydrolysis", isCorrect: false, explanation: "Identifies S. agalactiae (Group B)." },
          { label: "D", text: "Coagulase positive and Mannitol salt yellow", isCorrect: false, explanation: "Identifies S. aureus." },
        ],
      },
    ],
    saq: {
      stem: "Enumerate virulence factors, laboratory diagnosis, and vaccines for Pneumococcal pneumonia (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Virulence: Polysaccharide capsule (Quellung), IgA1 protease, pneumolysin.\nLab: Sputum Gram stain (lancet diplococci), blood agar (α-haemolysis, draughtsman colonies), Optochin sensitive, bile soluble, inulin +, urinary antigen.\nVaccines: PCV (conjugate, infants) vs PPSV23 (polysaccharide, elderly/asplenia).",
    },
    flashcards: [
      { front: "Mnemonic comparing S. pneumoniae vs Viridans?", back: "OVB — Pneumococcus is Optochin-sensitive, Bile-soluble, Quellung+; Viridans is resistant & insoluble." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "acute-bacterial-meningitis-agents-patho-signs-lab-d",
    summary:
      "Age-wise causative agents of pyogenic meningitis, CSF findings table (bacterial vs viral vs TB), Gram/culture diagnosis, and meningococcal prophylaxis.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "agents-csf",
        heading: "1. Age-Wise Agents & CSF Comparison Table",
        contentMd:
          "- **Neonates (<1 mo):** *S. agalactiae* (GBS), *E. coli*, *Listeria monocytogenes*\n- **Children & Young Adults:** ***Neisseria meningitidis***, ***S. pneumoniae***, *H. influenzae* type b\n- **Older Adults / Immunocompromised:** ***S. pneumoniae***, *Listeria monocytogenes*, Gram-neg bacilli\n\n| CSF Parameter | Acute Bacterial | Viral (Aseptic) | Tuberculous (TB) |\n| --- | --- | --- | --- |\n| Appearance | **Turbid / Purulent** | Clear | Slightly turbid (**cobweb coagulum!**) |\n| **Dominant Cells** | **Neutrophils (PMNs ↑↑↑)** | **Lymphocytes ↑** | **Lymphocytes ↑** |\n| **Glucose** | **Markedly LOW (<40)** | **Normal** | **Low** |\n| **Protein** | **Markedly ↑↑** | Normal / mild ↑ | **Markedly ↑** |",
      },
      {
        sectionKey: "lab-notes",
        heading: "2. Laboratory Diagnosis & Prophylaxis",
        contentMd:
          "- **Transport CSF immediately at 37°C** (*NEVER refrigerate — kills *N. meningitidis* & *H. influenzae*!*).\n- **Tests:** Gram stain (kidney-shaped Gram-neg intracellular diplococci = *N. meningitidis*), **Chocolate agar + Blood agar**, latex agglutination antigen, **multiplex PCR**, blood cultures.\n- **Close-contact prophylaxis (*N. meningitidis*):** **Rifampicin**, **Ciprofloxacin**, or **Ceftriaxone**.",
      },
    ],
    mcqs: [
      {
        stem: "Which CSF profile strongly indicates Acute Bacterial (Pyogenic) Meningitis?",
        difficulty: "FOUNDATION",
        explanation: "Pyogenic meningitis shows turbid CSF, marked neutrophilic pleocytosis, markedly elevated protein, and very low glucose.",
        options: [
          { label: "A", text: "Turbid CSF, high neutrophils, low glucose, high protein", isCorrect: true, explanation: "Correct: classic bacterial meningitis profile." },
          { label: "B", text: "Clear CSF, lymphocytes, normal glucose, normal protein", isCorrect: false, explanation: "Classic viral/aseptic meningitis." },
          { label: "C", text: "Cobweb coagulum, lymphocytes, low glucose, high protein", isCorrect: false, explanation: "Classic tuberculous meningitis." },
          { label: "D", text: "India ink halo with normal neutrophils", isCorrect: false, explanation: "Cryptococcal meningitis." },
        ],
      },
    ],
    saq: {
      stem: "List age-wise causes of acute bacterial meningitis and tabulate CSF findings comparing bacterial, viral, and TB meningitis (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Agents: Neonates (GBS, E. coli, Listeria), Children/adults (N. meningitidis, S. pneumoniae, Hib), Elderly (S. pneumoniae, Listeria).\nCSF Table: Appearance, cells, glucose, protein across Bacterial, Viral, and TB meningitis.\nNote: Never refrigerate CSF; immediate Gram stain, chocolate agar, blood culture.",
    },
    flashcards: [
      { front: "Why must a CSF sample for suspected bacterial meningitis NOT be refrigerated?", back: "Fastidious agents (N. meningitidis, H. influenzae) die rapidly at cold temperatures." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "ipv-salk-v-s-opv-sabin",
    summary:
      "Direct high-yield comparison between Inactivated Polio Vaccine (Salk IPV) and Oral Polio Vaccine (Sabin OPV): mucosal IgA, herd immunity, VAPP risk, and Endgame switch.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "comparison",
        heading: "1. Direct Comparison: IPV (Salk) vs OPV (Sabin)",
        contentMd:
          "| Feature | IPV (Salk) | OPV (Sabin) |\n| --- | --- | --- |\n| Nature | **Killed / Formalin-inactivated** | **Live attenuated** |\n| Route | **IM / Fractional ID** | **Oral drops** (easy mass campaigns!) |\n| **Antibody Type** | **Systemic IgG only** | **Systemic IgG + Mucosal secretory IgA** |\n| **Blocks gut shedding / transmission?** | No (protects individual from paralysis) | **YES — strong herd immunity** |\n| **Risk of VAPP / cVDPV** | **NONE (safe in immunocompromised!)** | **Rare risk (revertant neurovirulence)** |\n| Cold chain / Cost | More stable / Costlier | Requires strict cold chain / Cheaper |",
      },
    ],
    mcqs: [
      {
        stem: "Which key immunological advantage makes Sabin OPV uniquely effective for interrupting community poliovirus transmission?",
        difficulty: "FOUNDATION",
        explanation: "Oral live-attenuated OPV induces local secretory IgA in gut mucosa, blocking viral replication/faecal shedding and generating herd immunity.",
        options: [
          { label: "A", text: "Induces intestinal mucosal secretory IgA and strong herd immunity", isCorrect: true, explanation: "Correct: prevents faecal-oral spread in communities." },
          { label: "B", text: "Zero risk of vaccine-associated paralytic polio (VAPP)", isCorrect: false, explanation: "That is the advantage of killed IPV." },
          { label: "C", text: "Given strictly via intravenous infusion", isCorrect: false, explanation: "Given orally." },
          { label: "D", text: "Contains recombinant HBsAg subunit", isCorrect: false, explanation: "Hepatitis B vaccine." },
        ],
      },
    ],
    saq: {
      stem: "Compare Salk (IPV) and Sabin (OPV) polio vaccines in tabular form (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Contrast: Killed vs live attenuated; IM/ID vs oral; systemic IgG vs IgG + mucosal IgA; herd immunity (weak vs strong); VAPP/cVDPV risk (none vs rare); immunocompromised safety (safe vs C/I); cost & cold chain.",
    },
    flashcards: [
      { front: "Why does India's UIP use BOTH bOPV and fractional IPV?", back: "Combines OPV's mucosal IgA/herd immunity with IPV's systemic protection against Type 2 and paralysis without VAPP." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "neurocysticercosis-ncc",
    summary:
      "Most common parasitic cause of adult-onset seizures in India (Taenia solium larval cysticerci): faecal-oral egg ingestion (NOT pork!), ring-enhancing CT/MRI, and albendazole + steroid pearl.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "patho-lab",
        heading: "1. Transmission, Features & Diagnosis",
        contentMd:
          "- **CRITICAL DISTINCTION:** **Neurocysticercosis (NCC)** is acquired by **ingesting *T. solium* EGGS** (faeco-oral contamination — *even strict vegetarians get it!*), **NOT** from eating undercooked pork *(pork transmits intestinal taeniasis — adult worm)*!\n- **Clinical:** **Most common cause of adult-onset focal/generalised seizures in India**; raised ICT, headache.\n- **Imaging (Gold standard):** **CT / MRI brain** showing **ring-enhancing cystic lesion(s) with an eccentric scolex ('hole-with-dot' sign!)**, calcifications in late stage.\n- **Serology:** **EITB / Western blot** (most specific), ELISA.\n- **Treatment:** **Albendazole** (or praziquantel) **+** **Corticosteroids FIRST** (blunts peri-lesional oedema/seizures triggered by dying larvae!) + anti-epileptics.",
      },
    ],
    mcqs: [
      {
        stem: "How do humans acquire Neurocysticercosis caused by Taenia solium?",
        difficulty: "FOUNDATION",
        explanation: "NCC develops when humans ingest T. solium eggs via contaminated food/water or autoinfection — NOT from eating undercooked pork cysts (which cause intestinal tapeworm).",
        options: [
          { label: "A", text: "Faeco-oral ingestion of T. solium eggs", isCorrect: true, explanation: "Correct: classic high-yield parasitology distinction!" },
          { label: "B", text: "Ingestion of raw pork containing cysticerci", isCorrect: false, explanation: "Causes intestinal taeniasis (adult worm), not NCC directly." },
          { label: "C", text: "Bite of Culex mosquito", isCorrect: false, explanation: "Filariasis / JE." },
          { label: "D", text: "Direct skin penetration by filariform larva", isCorrect: false, explanation: "Hookworm / Strongyloides." },
        ],
      },
    ],
    saq: {
      stem: "Explain the transmission, neuroimaging findings, and treatment principles of Neurocysticercosis (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Transmission: Faeco-oral ingestion of T. solium eggs (or autoinfection) → oncospheres form cysticerci in CNS.\nClinical: Adult-onset seizures, headache, raised ICP.\nDiagnosis: CT/MRI (ring-enhancing lesion with eccentric scolex — 'hole-with-dot', calcified nodules), EITB serology.\nRx: Steroids + Albendazole/praziquantel + anticonvulsants.",
    },
    flashcards: [
      { front: "Why are Corticosteroids given alongside Albendazole when treating NCC?", back: "Dying cysticerci trigger intense host inflammation and cerebral oedema, worsening seizures and intracranial pressure." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "cryptococcal-meningitis",
    summary:
      "Opportunistic encapsulated yeast (Cryptococcus neoformans) in AIDS (CD4 <100): pigeon-droppings inhalation, India ink negative halo, mucicarmine, CrAg lateral flow, and amphotericin B + flucytosine.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "patho-lab",
        heading: "1. Organism, Risk & Laboratory Diagnosis",
        contentMd:
          "- **Organism:** ***Cryptococcus neoformans*** — heavily **encapsulated budding yeast** (major virulence factor = **glucuronoxylomannan polysaccharide capsule**!).\n- **Source:** **Soil / pigeon droppings** → inhaled → haematogenous spread to CNS in **HIV/AIDS (CD4 <100/µL)**.\n- **Lab Diagnosis (CSF):**\n  - **India Ink / Nigrosin Preparation:** **Clear unstained halo around budding yeast against dark background** (negative stain!).\n  - **Mucicarmine stain:** Bright **red** capsule; **Fontana-Masson:** melanin.\n  - **Cryptococcal Antigen (CrAg) Lateral Flow / Latex Agglutination:** **>95% sensitive & specific — fastest gold rapid test!**\n  - **Culture:** **SDA** (mucoid creamy colonies); **Bird-seed / Niger-seed agar** (**brown colonies** — phenoloxidase!); **Urease POSITIVE!**\n- **Treatment:** **Amphotericin B + Flucytosine** (induction) → **Fluconazole** maintenance.",
      },
    ],
    mcqs: [
      {
        stem: "Which rapid CSF test has the highest sensitivity (>95%) for diagnosing Cryptococcal meningitis in HIV/AIDS?",
        difficulty: "FOUNDATION",
        explanation: "Cryptococcal capsular polysaccharide antigen (CrAg) detection by lateral flow assay or latex agglutination is far more sensitive than India ink microscopy.",
        options: [
          { label: "A", text: "Cryptococcal antigen (CrAg) lateral flow / latex assay", isCorrect: true, explanation: "Correct: gold-standard rapid test (>95% sensitivity)." },
          { label: "B", text: "Ziehl-Neelsen stain", isCorrect: false, explanation: "Used for mycobacteria." },
          { label: "C", text: "Widal test", isCorrect: false, explanation: "Enteric fever." },
          { label: "D", text: "Germ tube test", isCorrect: false, explanation: "Candida albicans." },
        ],
      },
    ],
    saq: {
      stem: "Describe the morphology, pathogenesis, and laboratory diagnosis of Cryptococcal meningitis (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Organism: C. neoformans, thick polysaccharide capsule, inhaled from pigeon droppings → CNS in CD4 <100.\nLab: India ink (clear halo), mucicarmine (red capsule), CrAg LFA (>95% sensitive), SDA & Niger-seed agar (brown colonies), urease (+).\nRx: Amphotericin B + flucytosine → fluconazole.",
    },
    flashcards: [
      { front: "Why does Cryptococcus neoformans turn brown on Niger-seed (bird-seed) agar?", back: "It produces the enzyme phenoloxidase, converting caffeic acid into dark melanin pigment." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "uti-agents-patho-lab-d",
    summary:
      "Urinary Tract Infections: Uropathogenic E. coli & other agents, Kass concept of significant bacteriuria (≥10⁵ CFU/mL), mid-stream clean-catch collection, CLED agar, and nitrite/leukocyte esterase.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "agents-lab",
        heading: "1. Agents, Kass Criteria & Laboratory Diagnosis",
        contentMd:
          "- **Commonest Agent:** **Uropathogenic *E. coli* (UPEC — 75–85%!)** (P-fimbriae → pyelonephritis!), *Klebsiella*, ***Proteus*** (urease → **struvite stones**!), ***S. saprophyticus*** (young sexually active females), *Enterococcus*, *Pseudomonas* (catheter-associated!).\n- **Specimen:** **Mid-stream clean-catch urine (MSU)** — transport promptly or refrigerate at **4°C** (max 24 h).\n- **Kass Criteria (Significant Bacteriuria):** **≥10⁵ CFU/mL** of a single pathogen on **semi-quantitative calibrated loop** culture (lower thresholds for suprapubic aspirate or symptomatic catheterised patients).\n- **Preferred Media:** **CLED agar** (inhibits ***Proteus* swarming** + shows lactose fermentation — *E. coli* = **yellow!**) or **Blood + MacConkey agar**.\n- **Rapid Screening:** **Leukocyte esterase** (pyuria) + **Nitrite test** (Gram-neg nitrate-reducing Enterobacteriaceae!).",
      },
    ],
    mcqs: [
      {
        stem: "Why is CLED (Cystine Lactose Electrolyte Deficient) agar preferred over standard Blood Agar for routine urine cultures?",
        difficulty: "FOUNDATION",
        explanation: "Being electrolyte-deficient, CLED inhibits swarming of Proteus species while supporting both Gram-positive and Gram-negative uropathogens.",
        options: [
          { label: "A", text: "Inhibits swarming of Proteus species and differentiates lactose fermenters", isCorrect: true, explanation: "Correct: allows accurate colony counts (Kass criteria)." },
          { label: "B", text: "Grows Mycobacterium tuberculosis in 24 hours", isCorrect: false, explanation: "Incorrect." },
          { label: "C", text: "Selectively isolates Vibrio cholerae", isCorrect: false, explanation: "That is TCBS agar." },
          { label: "D", text: "Contains sheep blood for streptococcal haemolysis", isCorrect: false, explanation: "CLED contains no blood." },
        ],
      },
    ],
    saq: {
      stem: "Enumerate common UTI agents, explain Kass criteria of significant bacteriuria, and outline laboratory diagnosis of UTI (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Agents: UPEC (P-fimbriae), Klebsiella, Proteus (struvite stones), S. saprophyticus, Enterococcus, Pseudomonas.\nKass: ≥10^5 CFU/mL single species on MSU calibrated loop.\nLab: MSU collection, microscopy (pyuria/casts), leukocyte esterase + nitrite dipstick, CLED agar (stops Proteus swarming), ID + AST (Kirby-Bauer).",
    },
    flashcards: [
      { front: "What does a POSITIVE urinary nitrite dipstick test suggest?", back: "Presence of Gram-negative Enterobacteriaceae (e.g., E. coli, Klebsiella) capable of reducing urinary nitrate to nitrite." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "syphilis-patho-1-2-latent-lab-d",
    summary:
      "Treponema pallidum: primary/secondary/latent/tertiary clinical stages, dark-ground microscopy, non-treponemal (VDRL/RPR — prozone & monitoring) vs treponemal (TPHA/FTA-ABS) serology.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "stages",
        heading: "1. Stages of Acquired Syphilis",
        contentMd:
          "- **Primary:** **Painless indurated chancre** (hard edge) + painless regional lymphadenopathy (resolves spontaneously in 3–6 wk).\n- **Secondary:** **Disseminated maculopapular rash involving PALMS & SOLES**, **condylomata lata** (highly infectious moist lesions!), mucosal snail-track ulcers.\n- **Latent:** Asymptomatic, **serology positive** (early <1 yr vs late >1 yr).\n- **Tertiary (years later):** **Gummas**, **aortitis** (ascending thoracic aneurysm), **neurosyphilis** (tabes dorsalis, **Argyll Robertson pupil**).",
      },
      {
        sectionKey: "serology",
        heading: "2. Laboratory Diagnosis",
        contentMd:
          "- **Direct Microscopy (Primary/Secondary lesions):** **Dark-ground microscopy (DGM)** — *slender corkscrew motile spirochaetes* (cannot be grown on routine artificial media!).\n- **Non-Treponemal (Screening & Monitoring Response!):** **VDRL / RPR** (detect cardiolipin antibody; **4-fold drop = successful therapy**; watch **biological false positives** [SLE, pregnancy, malaria] and **prozone phenomenon**!).\n- **Treponemal (Specific Confirmation):** **TPHA, TPPA, FTA-ABS** (**remain positive for LIFE** — do NOT use to monitor treatment!).",
      },
    ],
    mcqs: [
      {
        stem: "Which serological test is BEST for monitoring the response to Penicillin therapy in Syphilis?",
        difficulty: "FOUNDATION",
        explanation: "Quantitative non-treponemal tests (VDRL / RPR) fall ≥4-fold after effective therapy, whereas treponemal tests (TPHA/FTA-ABS) remain positive for life.",
        options: [
          { label: "A", text: "Quantitative VDRL or RPR titre", isCorrect: true, explanation: "Correct: track ≥4-fold decline to confirm cure." },
          { label: "B", text: "FTA-ABS", isCorrect: false, explanation: "Remains positive lifelong — cannot monitor response." },
          { label: "C", text: "TPHA", isCorrect: false, explanation: "Specific confirmatory test that stays positive lifelong." },
          { label: "D", text: "Widal test", isCorrect: false, explanation: "Enteric fever." },
        ],
      },
    ],
    saq: {
      stem: "Describe the clinical stages and laboratory diagnosis of Syphilis, comparing non-treponemal and treponemal tests (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Stages: 1° (painless hard chancre), 2° (palms/soles rash, condylomata lata), Latent (asymptomatic, sero+), 3° (gummas, aortitis, Argyll Robertson pupil/tabes).\nLab: Dark-ground microscopy, Non-treponemal (VDRL/RPR — screening, monitors cure, BFP/prozone) vs Treponemal (TPHA/FTA-ABS — confirmatory, lifelong +). Rx: Benzathine Penicillin G.",
    },
    flashcards: [
      { front: "Mnemonic for classic Biological False Positives in VDRL?", back: "SLE, Pregnancy, Malaria, Leprosy, Viral infections, IV drug use (always confirm positive VDRL with TPHA/FTA-ABS!)." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "gonococcal-urethritis-virulence-factors-c-f-lab-d",
    summary:
      "Neisseria gonorrhoeae: pili antigenic variation, kidney-bean intracellular Gram-negative diplococci, Thayer-Martin selective medium, glucose-only fermentation, and ceftriaxone therapy.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "virulence-lab",
        heading: "1. Virulence Factors, Features & Laboratory Diagnosis",
        contentMd:
          "- **Virulence:** **Pili (antigenic variation — NO vaccine!)**, Opa proteins, **IgA1 protease**, LOS endotoxin.\n- **Clinical:** Purulent yellow-green **urethral discharge & dysuria** (men), often asymptomatic cervicitis/PID in women (**Fitz-Hugh-Curtis syndrome**).\n- **Laboratory Diagnosis:**\n  - **Gram stain (urethral smear in men):** **Kidney-bean shaped Gram-negative diplococci inside PMNs** (>95% sensitive in males!).\n  - **Selective Medium:** **Thayer-Martin / Modified Thayer-Martin agar** (Vancomycin + Colistin + Nystatin + Trimethoprim) in **5–10% CO2**.\n  - **Biochemical:** **Oxidase POSITIVE**; ferments **Glucose ONLY** *(vs *N. meningitidis*: Glucose + **Maltose**!)*.\n  - **Gold Standard (especially women):** **NAAT / PCR**.\n- **Treatment:** **IM Ceftriaxone** (single dose; covers resistant strains) ± **Doxycycline** if *Chlamydia* co-infection not excluded.",
      },
    ],
    mcqs: [
      {
        stem: "Which carbohydrate fermentation pattern distinguishes Neisseria gonorrhoeae from Neisseria meningitidis?",
        difficulty: "FOUNDATION",
        explanation: "N. gonorrhoeae ferments Glucose only, whereas N. meningitidis ferments both Glucose and Maltose ('Men-in-gitis = Maltose + Glucose').",
        options: [
          { label: "A", text: "N. gonorrhoeae ferments Glucose only (maltose-negative)", isCorrect: true, explanation: "Correct: classic biochemical differentiation." },
          { label: "B", text: "N. gonorrhoeae ferments both Glucose and Maltose", isCorrect: false, explanation: "Describes N. meningitidis." },
          { label: "C", text: "N. gonorrhoeae is oxidase-negative", isCorrect: false, explanation: "Both Neisseria species are strongly oxidase-positive." },
          { label: "D", text: "N. gonorrhoeae is Gram-positive cocci in clusters", isCorrect: false, explanation: "Describes Staphylococcus." },
        ],
      },
    ],
    saq: {
      stem: "Describe the virulence factors, clinical features, and laboratory diagnosis of Gonococcal urethritis (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Virulence: Pili (antigenic variation), Opa, IgA1 protease, LOS.\nClinical: Purulent discharge/dysuria (male), cervicitis/PID (female), neonatal ophthalmia.\nLab: Urethral Gram stain (intracellular kidney-bean Gram-neg diplococci), Thayer-Martin medium (5% CO2), oxidase (+), glucose-only fermenter, NAAT/PCR (gold standard).\nRx: IM Ceftriaxone (+ cover Chlamydia if unexcluded).",
    },
    flashcards: [
      { front: "Three antibiotics inside classic Thayer-Martin selective medium (VCN)?", back: "Vancomycin (suppresses Gram+) · Colistin (suppresses Gram-) · Nystatin (suppresses fungi)." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "trichomonas-vaginalis",
    summary:
      "Flagellated protozoan STI (no cyst stage!): frothy foul yellow-green discharge, strawberry cervix, corkscrew/twitching motility on wet mount, and partner metronidazole treatment.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "morphology-lab",
        heading: "1. Morphology, Clinical Features & Laboratory Diagnosis",
        contentMd:
          "- **Morphology:** Pear-shaped **flagellated protozoan** (4 anterior flagella + undulating membrane + axostyle). **Trophozoite ONLY — NO cyst stage!** (requires direct sexual transmission).\n- **Clinical Features:** Profuse **frothy, foul-smelling yellow-green vaginal discharge**, vulvar pruritus, **'strawberry cervix' (colpitis macularis)**, vaginal **pH > 4.5**.\n- **Laboratory Diagnosis:**\n  - **Saline wet mount (bedside):** Rapidly motile **jerky / twitching / tumbling trophozoites**.\n  - **Culture:** **Diamond's / Kupferberg medium** (high sensitivity); **Gold standard:** **NAAT / PCR**.\n  - **Whiff test:** Often weakly positive (contrast BV: clue cells + strong fishy amine odour!).\n- **Treatment:** Single-dose **Metronidazole (2 g)** or Tinidazole **— MUST treat BOTH sexual partners simultaneously!**",
      },
    ],
    mcqs: [
      {
        stem: "Which microscopic bedside finding confirms Trichomonas vaginalis infection in a vaginal discharge saline wet mount?",
        difficulty: "FOUNDATION",
        explanation: "T. vaginalis has no cyst stage and exhibits characteristic jerky, twitching, corkscrew motility on fresh saline wet mount.",
        options: [
          { label: "A", text: "Motile jerky/twitching pear-shaped trophozoites", isCorrect: true, explanation: "Correct: diagnostic bedside finding (treat BOTH partners with metronidazole)." },
          { label: "B", text: "Clue cells (epithelial cells studded with coccobacilli)", isCorrect: false, explanation: "Characteristic of Bacterial Vaginosis (Gardnerella)." },
          { label: "C", text: "Budding yeast with pseudohyphae on KOH mount", isCorrect: false, explanation: "Characteristic of Vaginal Candidiasis." },
          { label: "D", text: "Intracellular kidney-bean Gram-negative diplococci", isCorrect: false, explanation: "Characteristic of Neisseria gonorrhoeae." },
        ],
      },
    ],
    saq: {
      stem: "Describe the morphology, clinical features, laboratory diagnosis, and treatment principle of Trichomonas vaginalis infection (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Morphology: Pear-shaped trophozoite (NO cyst stage!), 4 anterior flagella, undulating membrane, axostyle.\nClinical: Frothy foul yellow-green discharge, strawberry cervix, pH >4.5.\nLab: Saline wet mount (jerky/twitching motility), Diamond's culture, NAAT/PCR (gold standard).\nRx: Metronidazole/tinidazole — ALWAYS treat sexual partner concurrently!",
    },
    flashcards: [
      { front: "Three vaginal infections compared by pH: Candida vs BV vs Trichomonas?", back: "Candida: normal pH ≤4.5 (cottage-cheese) · BV: pH >4.5 (clue cells, fishy odour) · Trichomonas: pH >4.5 (frothy green, strawberry cervix, motile trophozoites)." },
    ],
  },
];
