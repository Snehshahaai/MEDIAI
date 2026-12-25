import type { Phase3LessonSeed } from "./types";

export const MICROBIOLOGY_LESSONS: Phase3LessonSeed[] = [
  {
    subject: "MICROBIOLOGY",
    topicSlug: "enteric-fever-antigens-patho-lab-d",
    summary:
      "Systemic infection caused by Salmonella Typhi & Paratyphi: antigenic structure (O, H, Vi), pathogenesis, stepwise BASU week-wise lab diagnosis, and Widal interpretation.",
    estimatedMinutes: 30,
    sections: [
      {
        sectionKey: "antigens",
        heading: "1. Causative Agents & Antigenic Structure",
        contentMd:
          "Motile, non-lactose-fermenting Gram-negative bacilli: ***Salmonella* Typhi** and ***Salmonella* Paratyphi A, B, C**.\n\n| Antigen | Nature | Significance |\n| --- | --- | --- |\n| **O (Somatic)** | LPS cell-wall polysaccharide | Group-specific; **heat-stable**; anti-O rises early & falls early (indicates **recent infection**); granular chalky clumps |\n| **H (Flagellar)** | Protein (flagellin) | Type-specific (phase variation); **heat-labile**; anti-H persists longer; loose fluffy cotton-wool clumps |\n| **Vi (Virulence)** | Polysaccharide **surface capsule** | Anti-phagocytic; used in **Vi polysaccharide vaccine** & **carrier detection** (high anti-Vi titre) |",
      },
      {
        sectionKey: "pathogenesis",
        heading: "2. Pathogenesis & Clinical Manifestations",
        contentMd:
          "- **Transmission:** Faeco-oral route (contaminated food/water; human-only reservoir).\n- **Invasion:** Survives gastric acid → invades **M cells of Peyer's patches** (terminal ileum) → multiplies inside **macrophages** (resists phagolysosomal killing via SPI-2) → **primary bacteraemia** → seeds **RES (liver, spleen, bone marrow, gallbladder)** → **secondary bacteraemia** causes clinical fever.\n- **Classic features:** **Step-ladder fever**, relative bradycardia (**Faget sign**), **rose spots** on trunk, hepatosplenomegaly, pea-soup diarrhoea or constipation.\n- **Complications (3rd week):** Longitudinal **intestinal ulceration & perforation** / GI haemorrhage.",
      },
      {
        sectionKey: "lab-diagnosis",
        heading: "3. Week-Wise Laboratory Diagnosis — Mnemonic: BASU",
        contentMd:
          "| Week | Best Test | Key Detail |\n| --- | --- | --- |\n| **Week 1** | **Blood Culture** (Gold standard) | ~90% positive in week 1; automated BACTEC or castaneda biphasic; MacConkey = **pale NLF colonies**; TSI = **K/A, trace H2S** |\n| **Week 2** | **Antibody — Widal Test** | **4-fold rise** in paired sera diagnostic; O titre rises first; high H alone may be past infection/vaccine |\n| **Week 3** | **Stool Culture** | Enrichment in **Selenite F / Tetrathionate broth** → subculture on **XLD** (pink-red colonies with black centre) / DCA |\n| **Week 4** | **Urine Culture** | Useful late in illness & in chronic urinary carriers (e.g. *S. haematobium* association) |\n\n**Chronic Carrier Detection:** **Vi antibody titre** (≥1:10) + repeated stool/urine culture (gallbladder is classic reservoir).",
      },
    ],
    mcqs: [
      {
        stem: "Which investigation is the gold standard for diagnosing Enteric Fever during the first week of illness?",
        difficulty: "FOUNDATION",
        explanation:
          "Use the BASU mnemonic: Blood culture (Week 1, ~90% sensitive), Antibodies/Widal (Week 2), Stool culture (Week 3), Urine culture (Week 4).",
        options: [
          { label: "A", text: "Widal test", isCorrect: false, explanation: "Antibodies take 7–10 days to appear (useful from Week 2)." },
          { label: "B", text: "Blood culture", isCorrect: true, explanation: "Correct: highest yield (~90%) in the first week of enteric fever." },
          { label: "C", text: "Stool culture", isCorrect: false, explanation: "Becomes prominently positive in Week 3." },
          { label: "D", text: "Urine culture", isCorrect: false, explanation: "Lowest yield; used mainly in Week 4." },
        ],
      },
      {
        stem: "Detection of high anti-Vi antibody titres is most useful for identifying:",
        difficulty: "INTERMEDIATE",
        explanation: "Anti-Vi antibodies persist in chronic gallbladder carriers of Salmonella Typhi and help screen food handlers.",
        options: [
          { label: "A", text: "Acute Day 2 infection", isCorrect: false, explanation: "Blood culture is used in Week 1." },
          { label: "B", text: "Chronic Typhoid carriers", isCorrect: true, explanation: "Correct: Vi antigen is linked to persistent carriage." },
          { label: "C", text: "Shigella dysentery", isCorrect: false, explanation: "Shigella lacks Vi antigen." },
          { label: "D", text: "Cholera vaccination", isCorrect: false, explanation: "Unrelated to Vibrio cholerae." },
        ],
      },
    ],
    saq: {
      stem: "Describe the antigenic structure of Salmonella Typhi and week-wise laboratory diagnosis of enteric fever (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Antigens: O (somatic, heat-stable, recent infection), H (flagellar, heat-labile, fluffy clumps), Vi (capsular virulence, carrier detection & vaccine).\nLab diagnosis (BASU): Week 1 Blood culture (~90%, MacConkey NLF, TSI K/A + trace H2S); Week 2 Widal (4-fold rise in paired sera); Week 3 Stool (Selenite F → XLD); Week 4 Urine.\nCarriers: Anti-Vi antibody + serial stool culture.",
    },
    flashcards: [
      { front: "Mnemonic for week-wise lab diagnosis of Enteric Fever?", back: "B-A-S-U: Week 1 Blood culture · Week 2 Antibody (Widal) · Week 3 Stool culture · Week 4 Urine culture." },
      { front: "TSI reaction of Salmonella Typhi?", back: "K/A (alkaline slant / acid butt) with speck/trace H2S production and NO gas." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "hypersensitivity-reactions-i-ii-iii-iv-mechanism-examples",
    summary:
      "Gell & Coombs classification of hypersensitivity (Types I, II, III, IV): immune mediators, timing, pathogenesis, and classic clinical examples.",
    estimatedMinutes: 25,
    sections: [
      {
        sectionKey: "overview-table",
        heading: "1. Gell & Coombs Classification Summary",
        contentMd:
          "| Type | Name | Key Mediator | Timing | Classic Examples |\n| --- | --- | --- | --- | --- |\n| **Type I** | Immediate / Anaphylactic | **IgE** on **Mast cells & Basophils** (Th2, IL-4) | Seconds–minutes (late phase 4–8 h) | **Anaphylaxis**, allergic asthma, urticaria, allergic rhinitis |\n| **Type II** | Cytotoxic / Antibody-mediated | **IgG or IgM** against **cell-surface/ECM antigen** (Complement/ADCC) | Minutes–hours | **ABO transfusion reaction**, Rh HDN, AIHA, Goodpasture, **Graves'**, **Myasthenia gravis** |\n| **Type III** | Immune Complex-mediated | **IgG/IgM + soluble antigen** → circulating immune complexes → **C3a/C5a** | Hours–days | **Serum sickness**, **Arthus reaction**, PSGN, SLE nephritis, farmer's lung |\n| **Type IV** | Delayed-Type (DTH) | **Sensitised T lymphocytes (CD4+ Th1 / CD8+ CTL)** — *No antibody!* | **48–72 hours** | **Tuberculin (Mantoux) test**, contact dermatitis (nickel/poison ivy), **granulomas (TB, leprosy)**, Type 1 Diabetes |",
      },
      {
        sectionKey: "mechanisms",
        heading: "2. Stepwise Mechanisms",
        contentMd:
          "- **Type I:** Initial allergen exposure → Th2/IL-4 → B cells class-switch to **IgE** → binds **FcεRI** on mast cells. Re-exposure cross-links IgE → degranulation (**histamine, tryptase**, then **leukotrienes & prostaglandins**).\n- **Type II:** Antibodies bind *fixed* tissue/cell antigens → complement MAC lysis, opsonisation/phagocytosis, or receptor dysfunction (stimulating in Graves', blocking in Myasthenia gravis).\n- **Type III:** *Soluble* antigen-antibody complexes deposit in small vessels/glomeruli/joints → activate classical complement → **C5a** recruits neutrophils → release lysosomal enzymes causing **fibrinoid necrosis**.\n- **Type IV:** **CD4+ Th1** releases **IFN-γ** activating macrophages (granuloma formation, induration) OR **CD8+ CTL** directly kills target cells via **perforin/granzymes**.",
      },
    ],
    mcqs: [
      {
        stem: "Which hypersensitivity reaction is strictly cell-mediated and does NOT involve antibodies?",
        difficulty: "FOUNDATION",
        explanation: "Type IV (delayed-type hypersensitivity) is mediated by CD4+ Th1 cells and CD8+ cytotoxic T lymphocytes, peaking at 48–72 hours.",
        options: [
          { label: "A", text: "Type I", isCorrect: false, explanation: "IgE-mediated." },
          { label: "B", text: "Type II", isCorrect: false, explanation: "IgG/IgM against fixed cell-surface antigens." },
          { label: "C", text: "Type III", isCorrect: false, explanation: "Soluble immune complexes (IgG/IgM)." },
          { label: "D", text: "Type IV", isCorrect: true, explanation: "Correct: T-cell mediated (e.g., Mantoux test, contact dermatitis, TB granuloma)." },
        ],
      },
      {
        stem: "Post-streptococcal glomerulonephritis (PSGN) and the Arthus reaction are classic examples of:",
        difficulty: "FOUNDATION",
        explanation: "Both result from soluble antigen-antibody complex deposition triggering complement activation and neutrophil-mediated vascular/glomerular injury.",
        options: [
          { label: "A", text: "Type I hypersensitivity", isCorrect: false, explanation: "Anaphylaxis/allergy." },
          { label: "B", text: "Type II hypersensitivity", isCorrect: false, explanation: "Goodpasture syndrome is Type II; PSGN is Type III." },
          { label: "C", text: "Type III hypersensitivity", isCorrect: true, explanation: "Correct: immune-complex mediated." },
          { label: "D", text: "Type IV hypersensitivity", isCorrect: false, explanation: "Delayed T-cell mediated." },
        ],
      },
    ],
    saq: {
      stem: "Classify hypersensitivity reactions with mediators, mechanism, and two clinical examples for each type (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Type I (IgE/mast cells; anaphylaxis, asthma), Type II (IgG/IgM vs fixed antigen; transfusion reaction, Goodpasture/Graves'), Type III (soluble immune complexes + C5a; PSGN, serum sickness/Arthus), Type IV (T cells — no Ab, 48–72 h; Mantoux test, contact dermatitis/TB granuloma).",
    },
    flashcards: [
      { front: "Mnemonic for Hypersensitivity Types I–IV?", back: "ACID: Anaphylactic (I, IgE) · Cytotoxic (II, IgG/IgM fixed) · Immune complex (III, soluble) · Delayed (IV, T-cells)." },
      { front: "Goodpasture syndrome vs PSGN hypersensitivity type?", back: "Goodpasture = Type II (fixed GBM antigen) · PSGN = Type III (circulating immune complexes)." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "biomedical-waste-management-rule-2016-full-table",
    summary:
      "India's Biomedical Waste Management Rules 2016 (with key amendments): colour-coded segregation categories (Yellow, Red, White, Blue), waste types, and treatment/disposal methods.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "bmw-table",
        heading: "1. Biomedical Waste Segregation Table (BMW Rules, 2016)",
        contentMd:
          "| Category & Bag | Type of Waste | Treatment / Disposal Method |\n| --- | --- | --- |\n| **Yellow** (Non-chlorinated plastic bag) | Human & animal anatomical waste; **soiled waste** (cotton, dressings contaminated with blood/body fluids); **expired/discarded medicines**; chemical/cytotoxic waste; microbiology lab waste (pre-treated) | **Incineration** or **plasma pyrolysis** or deep burial (rural areas without facility) |\n| **Red** (Non-chlorinated plastic bag/container) | **Contaminated recyclable plastic waste**: IV tubing, catheters, urine bags, **syringes WITHOUT needles**, vacutainers, gloves | **Autoclaving / microwaving / hydroclaving** → **shredding / mutilation** → sent to authorised **recycler** (never landfill) |\n| **White** (Translucent, puncture-proof, leak-proof) | **Waste sharps including metals**: needles, syringes with fixed needles, scalpels, blades, sharp lancets | **Autoclaving / dry heat sterilisation** → shredding/encapsulation in **iron/sharp pit** |\n| **Blue** (Cardboard box with blue marking / puncture-proof) | **Glassware**: broken/discarded glass vials, ampoules, slides; **metallic body implants** | **Disinfection** (sodium hypochlorite / autoclaving / microwaving) → **recycling** |",
      },
      {
        sectionKey: "rules-highlights",
        heading: "2. Key Rules & Pre-treatment Notes",
        contentMd:
          "- **Non-chlorinated bags** are mandatory for Yellow and Red to prevent toxic dioxin/furan release during incineration.\n- **Microbiology & blood bag waste** must be **pre-treated on-site** (autoclaving / microwaving / chemical disinfection) per NACO/WHO norms before handing over in Yellow bags.\n- **Blood/fluid spill management:** Cover with absorbent material, pour freshly prepared **1% sodium hypochlorite** (or 10% for large blood spills per hospital policy), wait 20–30 minutes, collect into **Yellow bag**.\n- **General (non-biomedical) waste:** Paper, food wrappers → Black/Green municipal bin.",
      },
    ],
    mcqs: [
      {
        stem: "Used disposable gloves and plastic IV tubing contaminated with patient blood should be discarded into which BMW 2016 category?",
        difficulty: "FOUNDATION",
        explanation: "Contaminated recyclable plastic items (IV sets, catheters, gloves, syringes without needles) belong in the RED non-chlorinated bag.",
        options: [
          { label: "A", text: "Yellow bag", isCorrect: false, explanation: "Soiled cotton/anatomical/microbiology waste goes in Yellow." },
          { label: "B", text: "Red bag", isCorrect: true, explanation: "Correct: recyclable contaminated plastics go in Red for autoclaving and recycling." },
          { label: "C", text: "White translucent container", isCorrect: false, explanation: "Reserved for metallic sharps/needles." },
          { label: "D", text: "Blue puncture-proof container", isCorrect: false, explanation: "Reserved for glassware and metallic implants." },
        ],
      },
      {
        stem: "Which container is designated for broken glass vials, ampoules, and metallic body implants under BMW Rules 2016?",
        difficulty: "FOUNDATION",
        explanation: "Glassware and metallic body implants go in Blue-marked puncture-proof boxes/containers.",
        options: [
          { label: "A", text: "Yellow bag", isCorrect: false, explanation: "Incinerated waste." },
          { label: "B", text: "Red bag", isCorrect: false, explanation: "Contaminated recyclable plastics." },
          { label: "C", text: "White container", isCorrect: false, explanation: "Metallic sharps (needles/blades)." },
          { label: "D", text: "Blue container", isCorrect: true, explanation: "Correct: glassware and metallic body implants." },
        ],
      },
    ],
    saq: {
      stem: "Write the complete colour-coded segregation table of Biomedical Waste Management Rules, 2016 (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Four categories: Yellow (anatomical, soiled cotton, expired drugs, pre-treated lab waste → incineration/pyrolysis), Red (contaminated recyclable plastics: gloves, IV sets, syringes w/o needles → autoclave + shred + recycle), White translucent puncture-proof (metallic sharps: needles, blades → autoclave/dry heat + encapsulation), Blue (glassware, metallic implants → disinfection + recycle). Note non-chlorinated bags & on-site lab pre-treatment.",
    },
    flashcards: [
      { front: "BMW 2016: Where does a syringe WITH a fixed needle go?", back: "White translucent, puncture-proof, leak-proof container (sharps)." },
      { front: "BMW 2016: Where does a blood-stained cotton swab go?", back: "Yellow non-chlorinated plastic bag (incineration)." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "tuberculosis-patho-clinical-features-lab-d-mdr-tb-rntcp-bcg-vaccine",
    summary:
      "Mycobacterium tuberculosis: acid-fast morphology, Ghon complex pathogenesis, ZN stain / LJ medium / CBNAAT diagnosis, MDR-TB definitions, NTEP (formerly RNTCP), and BCG vaccine.",
    estimatedMinutes: 35,
    sections: [
      {
        sectionKey: "morphology-patho",
        heading: "1. Organism & Pathogenesis",
        contentMd:
          "- ***Mycobacterium tuberculosis***: Strictly **aerobic, non-motile, non-sporing, slender beaded acid-fast bacillus (AFB)** rich in **mycolic acids** (hydrophobic waxy cell wall).\n- **Transmission:** Airborne **droplet nuclei** (1–5 µm) → reach alveoli → ingested by alveolar macrophages → blocks **phagosome–lysosome fusion** (cord factor / LAM).\n- **Primary TB:** **Ghon focus** (subpleural lower/mid zone) + draining hilar lymph node = **Ghon complex**.\n- **Cell-mediated immunity (Type IV HS):** Forms **caseating epithelioid granuloma** with **Langhans giant cells** (cross-link to **Pathology**).",
      },
      {
        sectionKey: "lab-diagnosis",
        heading: "2. Laboratory Diagnosis",
        contentMd:
          "- **Specimen:** **Two sputum samples** (spot + early morning; deep productive cough).\n- **Microscopy:** **Ziehl-Neelsen (ZN) stain** (20% H2SO4 decolouriser → **bright pink/red beaded rods on blue background**); Auramine-Rhodamine **LED fluorescence microscopy** (more sensitive for screening).\n- **Culture:**\n  - Solid: **Löwenstein-Jensen (LJ) medium** (egg-based + **malachite green** inhibitor) → slow growth (**4–8 weeks**), **rough, tough, buff colonies**.\n  - Liquid: **MGIT (BACTEC)** → faster (1–2 weeks), automated fluorescence.\n- **Molecular (Gold rapid standard):** **CBNAAT / GeneXpert (Xpert MTB/RIF)** — detects *M. tb* DNA **AND Rifampicin resistance (`rpoB` gene)** in **<2 hours**; Line Probe Assay (LPA) for first/second-line resistance.",
      },
      {
        sectionKey: "mdr-ntep-bcg",
        heading: "3. MDR-TB, National Programme (NTEP) & BCG Vaccine",
        contentMd:
          "- **MDR-TB:** Resistance to **both Isoniazid (H) AND Rifampicin (R)**.\n- **XDR-TB (updated WHO definition):** MDR/RR-TB + resistance to **any fluoroquinolone** + **at least one additional Group A drug** (bedaquiline or linezolid).\n- **Programme Update Note:** **RNTCP** was renamed **NTEP (National TB Elimination Programme)** in **2020** (check your exam wording — mention both!). Standard drug-sensitive regimen uses **HRZE** (intensive) + **HRE** (continuation) per current NTEP guidelines.\n- **BCG Vaccine:** Live attenuated ***Mycobacterium bovis* (Danish 1331 strain)**, given **0.05 mL intradermal** at birth (0.1 mL if >1 month), **left upper arm** → protects infants against **severe disseminated TB & TB meningitis**.",
      },
    ],
    mcqs: [
      {
        stem: "Which rapid molecular test simultaneously detects Mycobacterium tuberculosis complex and Rifampicin resistance in under 2 hours?",
        difficulty: "FOUNDATION",
        explanation: "CBNAAT / GeneXpert MTB/RIF amplifies the rpoB gene region to detect both M. tuberculosis DNA and Rifampicin resistance rapidly.",
        options: [
          { label: "A", text: "Ziehl-Neelsen microscopy", isCorrect: false, explanation: "Cannot differentiate species or detect drug resistance." },
          { label: "B", text: "CBNAAT (GeneXpert MTB/RIF)", isCorrect: true, explanation: "Correct: rapid (<2 hr) detection of MTB + rpoB rifampicin resistance." },
          { label: "C", text: "Löwenstein-Jensen culture", isCorrect: false, explanation: "Requires 4–8 weeks for visible growth." },
          { label: "D", text: "Mantoux tuberculin skin test", isCorrect: false, explanation: "Detects latent/past exposure, not active drug resistance." },
        ],
      },
      {
        stem: "Multi-drug resistant Tuberculosis (MDR-TB) is defined as resistance to at least:",
        difficulty: "FOUNDATION",
        explanation: "MDR-TB specifically means resistance to both key first-line bactericidal drugs: Isoniazid and Rifampicin.",
        options: [
          { label: "A", text: "Streptomycin and Ethambutol", isCorrect: false, explanation: "Does not meet MDR-TB criteria." },
          { label: "B", text: "Isoniazid and Rifampicin", isCorrect: true, explanation: "Correct: dual resistance to H and R defines MDR-TB." },
          { label: "C", text: "Pyrazinamide alone", isCorrect: false, explanation: "Monoresistance, not MDR-TB." },
          { label: "D", text: "Rifampicin alone", isCorrect: false, explanation: "Classified as RR-TB (Rifampicin-resistant TB)." },
        ],
      },
    ],
    saq: {
      stem: "Outline the laboratory diagnosis of pulmonary tuberculosis and define MDR-TB with BCG vaccination details (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Microscopy: 2 sputum samples; ZN stain (20% H2SO4, pink beaded AFB) / fluorescence.\nCulture: LJ medium (4–8 wk, rough/tough/buff) and MGIT liquid (1–2 wk).\nMolecular: CBNAAT/GeneXpert (rpoB, <2 hr), LPA.\nMDR-TB: Resistance to both Isoniazid + Rifampicin. Mention NTEP (formerly RNTCP).\nBCG: Live attenuated M. bovis (Danish 1331), intradermal left upper arm at birth; prevents TB meningitis/miliary TB.",
    },
    flashcards: [
      { front: "Colony morphology of M. tuberculosis on LJ medium?", back: "Rough, tough, and buff (dry, wrinkled, cream-yellow eugonic colonies after 4–8 weeks)." },
      { front: "BCG vaccine strain, dose at birth, and primary protective benefit?", back: "Live attenuated M. bovis (Danish 1331) · 0.05 mL intradermal (left upper arm) · protects against TB meningitis and miliary TB." },
    ],
  },
];
