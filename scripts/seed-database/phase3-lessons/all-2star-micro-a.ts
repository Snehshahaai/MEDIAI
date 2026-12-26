import type { Phase3LessonSeed } from "./types";

function makeMicro(
  topicSlug: string,
  summary: string,
  estimatedMinutes: number,
  sections: { key: string; heading: string; md: string }[],
  mcq1: { stem: string; explanation: string; options: [string, string, string, string]; correctIdx: 0 | 1 | 2 | 3 },
  mcq2: { stem: string; explanation: string; options: [string, string, string, string]; correctIdx: 0 | 1 | 2 | 3 },
  saqStem: string,
  saqOutline: string,
  flashcards: [string, string][]
): Phase3LessonSeed {
  const labels = ["A", "B", "C", "D"] as const;
  return {
    subject: "MICROBIOLOGY",
    topicSlug,
    summary,
    estimatedMinutes,
    sections: sections.map((s) => ({ sectionKey: s.key, heading: s.heading, contentMd: s.md })),
    mcqs: [
      {
        stem: mcq1.stem,
        difficulty: "FOUNDATION",
        explanation: mcq1.explanation,
        options: mcq1.options.map((text, idx) => ({
          label: labels[idx],
          text,
          isCorrect: idx === mcq1.correctIdx,
          explanation: idx === mcq1.correctIdx ? mcq1.explanation : "Incorrect — review the microbiology highlights above.",
        })),
      },
      {
        stem: mcq2.stem,
        difficulty: "INTERMEDIATE",
        explanation: mcq2.explanation,
        options: mcq2.options.map((text, idx) => ({
          label: labels[idx],
          text,
          isCorrect: idx === mcq2.correctIdx,
          explanation: idx === mcq2.correctIdx ? mcq2.explanation : "Incorrect — double-check organism/test details.",
        })),
      },
    ],
    saq: { stem: saqStem, modelAnswerOutline: saqOutline, marks: 5 },
    flashcards: flashcards.map(([front, back]) => ({ front, back })),
  };
}

export const ALL_2STAR_MICRO_A: Phase3LessonSeed[] = [
  makeMicro(
    "acute-bacterial-conjunctivitis",
    "Acute mucopurulent conjunctivitis ('pink eye') causes bilateral sticky eyelids on waking; commonest bacterial agents are S. aureus, S. pneumoniae, and H. influenzae (Neisseria = hyperacute!).",
    10,
    [
      {
        key: "overview",
        heading: "Agents, Features & Laboratory Diagnosis",
        md: "- **Major Agents:** ***Staphylococcus aureus*** (adults), ***Streptococcus pneumoniae***, ***Haemophilus influenzae*** (children), *Moraxella catarrhalis*.\n- **Hyperacute Purulent (Emergency — corneal perforation risk!):** ***Neisseria gonorrhoeae*** (copious yellow-green pus, **ophthalmia neonatorum** day 2–5!).\n- **Clinical Features:** Conjunctival injection, gritty sensation, **mucopurulent discharge gluing eyelids shut on waking**, normal vision & pupil (unlike uveitis/keratitis!).\n- **Lab Diagnosis:** Conjunctival swab → **Gram stain** + **Blood & Chocolate agar** (AST if severe/neonatal/hyperacute).\n- **Treatment:** Topical broad-spectrum drops (**moxifloxacin/tobramycin/chloramphenicol**); **IM/IV Ceftriaxone** for gonococcal.",
      },
    ],
    {
      stem: "Hyperacute copious purulent conjunctivitis presenting in a 3-day-old neonate (ophthalmia neonatorum) is most critically caused by:",
      explanation: "Neisseria gonorrhoeae penetrates intact corneal epithelium rapidly and causes blinding perforation if untreated.",
      options: ["Chlamydia trachomatis (day 7–14)", "Neisseria gonorrhoeae", "Staphylococcus epidermidis", "Adenovirus"],
      correctIdx: 1,
    },
    {
      stem: "Which clinical feature distinguishes simple bacterial conjunctivitis from serious acute keratitis or acute angle-closure glaucoma?",
      explanation: "Simple conjunctivitis preserves normal visual acuity, clear cornea, and reactive pupils.",
      options: ["Marked vision loss", "Preserved visual acuity and clear cornea", "Fixed dilated pupil", "Severe deep ocular pain"],
      correctIdx: 1,
    },
    "Enumerate the causative agents, clinical features, laboratory diagnosis, and treatment of acute bacterial conjunctivitis.",
    "1. Common agents (S. aureus, S. pneumoniae, H. influenzae) + hyperacute (N. gonorrhoeae).\n2. Mucopurulent sticky eyes vs normal vision/pupil.\n3. Swab Gram stain, blood/chocolate agar.\n4. Topical antibiotics + IM ceftriaxone if gonococcal + hygiene.",
    [
      ["Key timing difference: Gonococcal vs Chlamydial ophthalmia neonatorum?", "Gonococcal: Days 2–5 (copious pus). Chlamydial: Days 5–14 (mucopurulent)."],
      ["Why is handwashing vital in bacterial conjunctivitis?", "Extremely contagious by direct hand–eye or fomite contact."],
    ]
  ),
  makeMicro(
    "arf-case",
    "Educational case of Acute Rheumatic Fever following untreated Group A Streptococcal pharyngitis — autoimmune molecular mimicry (M protein) diagnosed by Revised Jones Criteria.",
    10,
    [
      {
        key: "case",
        heading: "Educational Vignette, Jones Criteria & Lab Diagnosis",
        md: "> *Educational simulation only — not a real patient record.*\n\nAn 11-year-old boy presents 3 weeks after an untreated sore throat with **migratory large-joint arthritis**, fever, new **apical pansystolic murmur (MR)**, and pink ring-like rash on trunk (**erythema marginatum**).\n\n- **Mechanism:** **Type II hypersensitivity / Molecular mimicry** — antibodies against ***S. pyogenes* M protein** cross-react with cardiac myosin/valve proteins (**Aschoff bodies**!).\n- **Revised Jones Criteria (2 Major OR 1 Major + 2 Minor + evidence of preceding GAS infection):**\n  - **Major (JONES):** **J**oints (polyarthritis), **O** heart (carditis), **N**odules (subcutaneous), **E**rythema marginatum, **S**ydenham chorea.\n  - **Minor:** Fever, arthralgia, ↑ESR/CRP, prolonged PR interval.\n- **Lab Evidence of GAS:** **Elevated ASO titre** (primary proof!), anti-DNase B, rapid antigen/throat culture.",
      },
    ],
    {
      stem: "Which serological test best confirms a RECENT antecedent Streptococcus pyogenes pharyngitis in suspected Acute Rheumatic Fever?",
      explanation: "Elevated or rising Anti-Streptolysin O (ASO) titre provides primary evidence of preceding GAS throat infection.",
      options: ["Widal test", "Anti-Streptolysin O (ASO) titre", "VDRL", "Cold agglutinins"],
      correctIdx: 1,
    },
    {
      stem: "By which immunological mechanism does S. pyogenes trigger Acute Rheumatic Fever?",
      explanation: "Cross-reactive antibodies and T cells targeting streptococcal M protein attack host myocardium and valves (Type II molecular mimicry).",
      options: ["Direct bacterial invasion of valves", "Molecular mimicry (Type II hypersensitivity)", "Type I IgE anaphylaxis", "Endotoxin shock"],
      correctIdx: 1,
    },
    "An 11-year-old presents with migratory arthritis and a new systolic murmur 3 weeks after pharyngitis. State the diagnosis, pathogenesis, Jones Criteria, and lab confirmation.",
    "1. ARF (*S. pyogenes* sequel).\n2. Molecular mimicry (M protein ↔ cardiac myosin).\n3. Revised Jones Criteria (JONES major + minor + proof of GAS).\n4. Lab: ASO titre, anti-DNase B, ESR/CRP, ECG PR prolongation, echo.\n5. Secondary prophylaxis: IM Benzathine Penicillin G every 3–4 weeks.",
    [
      ["Why is throat culture often negative by the time ARF symptoms appear?", "ARF occurs 2–4 weeks post-pharyngitis after active bacteria have usually cleared — rely on ASO/anti-DNase B serology."],
      ["Drug of choice for long-term secondary prophylaxis against recurrent ARF?", "IM Benzathine Penicillin G every 3–4 weeks."],
    ]
  ),
  makeMicro(
    "bacterial-keratitis",
    "Sight-threatening corneal ulceration causing severe pain, photophobia, and hypopyon; Pseudomonas (contact lenses!) and S. aureus/S. pneumoniae are leading causes.",
    10,
    [
      {
        key: "overview",
        heading: "Agents, Risk Factors & Microbiological Workup",
        md: "**Risk Factors:** **Contact lens wear (*Pseudomonas aeruginosa*!)**, corneal trauma (vegetative matter → *fungal!*), dry eye, topical steroids.\n\n- **Major Bacteria:** ***Pseudomonas aeruginosa*** (rapidly perforating ring abscess!), ***S. aureus***, ***S. pneumoniae*** (*ulcus serpens*).\n- **Presentation:** Severe eye pain, photophobia, lacrimation, **decreased vision**, **corneal infiltrate/ulcer + hypopyon** (pus in anterior chamber).\n- **Lab Diagnosis (before drops!):** **Corneal scraping** (under topical anaesthetic with Kimura spatula) → **Gram stain + KOH mount** (exclude fungi!) → direct bedside inoculation (**'C-streaks'**) on Blood/Chocolate/SDA agar + AST.\n- **Treatment:** Intensive **fortified topical antibiotics** (e.g., tobramycin + cefazolin, or fluoroquinolone q1h!).",
      },
    ],
    {
      stem: "Which rapidly destructive bacterium is the classic cause of acute corneal ulceration (bacterial keratitis) in soft contact lens wearers?",
      explanation: "Pseudomonas aeruginosa adheres to contact lens biofilms and secretes proteases that can melt/perforate the cornea within 24–48 hours.",
      options: ["Neisseria meningitidis", "Pseudomonas aeruginosa", "Streptococcus viridans", "Borrelia burgdorferi"],
      correctIdx: 1,
    },
    {
      stem: "What is the gold-standard specimen inoculated in 'C-streaks' onto agar plates to diagnose microbial keratitis?",
      explanation: "Direct corneal scraping from the ulcer base/margin (not superficial conjunctival swab) gives true pathogen recovery.",
      options: ["Conjunctival tear drop", "Corneal ulcer scraping", "Nasal swab", "Venous blood"],
      correctIdx: 1,
    },
    "Describe the risk factors, causative organisms, specimen collection, and laboratory diagnosis of bacterial keratitis.",
    "1. Risk factors (contact lenses, trauma, steroids).\n2. Agents (*Pseudomonas*, *S. aureus*, *S. pneumoniae*).\n3. Clinical (pain, photophobia, ↓vision, hypopyon).\n4. Lab: corneal scraping → Gram + KOH (exclude fungi) + C-streaks on blood/chocolate/SDA + AST.\n5. Intensive topical fortified antibiotic drops.",
    [
      ["Why is a KOH mount ALWAYS ordered alongside Gram stain in corneal scrapings?", "Because vegetative trauma causes fungal keratitis (Fusarium/Aspergillus), which worsens catastrophically if treated with steroids."],
      ["Define hypopyon.", "A horizontal layer of sterile or infected pus (WBCs) pooled at the bottom of the anterior chamber."],
    ]
  ),
  makeMicro(
    "chlamydial-conjunctivitis",
    "Chlamydia trachomatis causes Trachoma (serovars A–C, blinding follicular scarring) and Inclusion Conjunctivitis (serovars D–K, neonatal day 5–14 / adult swimming pool).",
    10,
    [
      {
        key: "overview",
        heading: "Serovars, Inclusion Bodies & Lab Diagnosis",
        md: "Obligate intracellular bacterium (**elementary body = infective; reticulate body = replicative**).\n\n- **Serovars A, B, Ba, C → Trachoma:** Chronic follicular keratoconjunctivitis → **Herbert's pits**, **Arlt's line**, trichiasis, corneal opacity (**WHO SAFE strategy**: Surgery, **Azithromycin**, Facial cleanliness, Environmental sanitation!).\n- **Serovars D–K → Inclusion Conjunctivitis:**\n  - **Neonatal (*ophthalmia neonatorum*):** Presents **5–14 days** post-delivery (later than gonococcal!).\n  - **Adult:** Unilateral/bilateral follicular conjunctivitis from genital secretions.\n- **Lab Diagnosis:** Conjunctival scraping → **Giemsa stain** shows **intracytoplasmic Halberstaedter–Prowazek (HP) inclusion bodies**; **NAAT/PCR (gold standard!)**; McCoy cell culture.",
      },
    ],
    {
      stem: "Which serovars of Chlamydia trachomatis are responsible for chronic blinding Trachoma?",
      explanation: "Serovars A, B, Ba, and C cause trachoma; D–K cause genital infections and inclusion conjunctivitis; L1–L3 cause LGV.",
      options: ["A, B, Ba, C", "D–K", "L1, L2, L3", "O1 and O139"],
      correctIdx: 0,
    },
    {
      stem: "Basophilic intracytoplasmic inclusions seen in Giemsa-stained conjunctival epithelial cells in trachoma are called:",
      explanation: "Halberstaedter–Prowazek (HP) bodies are classic intracytoplasmic chlamydial inclusions capping the host nucleus.",
      options: ["Negri bodies", "Halberstaedter–Prowazek (HP) bodies", "Cowdry A bodies", "Guarnieri bodies"],
      correctIdx: 1,
    },
    "Differentiate trachoma from inclusion conjunctivitis, describe chlamydial lab diagnosis, and explain the WHO SAFE strategy.",
    "1. Serovars (A–C trachoma vs D–K inclusion).\n2. Trachoma signs (follicles, Herbert pits, trichiasis, pannus) vs inclusion (day 5–14 neonate).\n3. Lab: Giemsa (HP inclusion bodies), NAAT/PCR (gold standard), DFA, McCoy cell line.\n4. WHO SAFE strategy + oral/topical azithromycin.",
    [
      ["What do the four letters of WHO's SAFE strategy for trachoma stand for?", "Surgery (trichiasis), Antibiotics (azithromycin), Facial cleanliness, Environmental improvement."],
      ["Which form of Chlamydia is metabolically inert and extracellularly infective?", "Elementary Body (EB) — reticulate body (RB) replicates inside host cells."],
    ]
  ),
  makeMicro(
    "classification-of-fungi-morphological",
    "Morphological classification divides medically important fungi into Yeasts, Yeast-like fungi, Moulds (hyphae), and Dimorphic fungi ('Mould in the cold, Yeast in the heat').",
    10,
    [
      {
        key: "classification",
        heading: "4 Morphological Classes of Fungi",
        md: "| Class | Structure | Classic Medical Examples |\n|---|---|---|\n| **1. Yeasts** | Unicellular round/oval cells dividing by **budding** | ***Cryptococcus neoformans*** (encapsulated!) |\n| **2. Yeast-like fungi** | Budding yeast + **pseudohyphae** (elongated chains) | ***Candida albicans*** (germ tube+) |\n| **3. Moulds (Filamentous)** | Multicellular branching **hyphae** (septate vs **aseptate/pauciseptate!**) forming mycelium | *Aspergillus* (45° septate), *Mucor/Rhizopus* (90° ribbon aseptate), Dermatophytes |\n| **4. Dimorphic Fungi** | **Mould at 25 °C (soil)** ↔ **Yeast at 37 °C (tissue)** | ***Histoplasma, Blastomyces, Coccidioides, Paracoccidioides, Sporothrix, Talaromyces*** |",
      },
    ],
    {
      stem: "Which fungus is classically classified as a true YEAST showing a wide mucopolysaccharide capsule on India ink stain?",
      explanation: "Cryptococcus neoformans grows as an encapsulated unicellular budding yeast at both 25 °C and 37 °C.",
      options: ["Aspergillus fumigatus", "Cryptococcus neoformans", "Rhizopus arrhizus", "Trichophyton rubrum"],
      correctIdx: 1,
    },
    {
      stem: "Which classic temperature-dependent rule describes medically important DIMORPHIC fungi?",
      explanation: "Dimorphic fungi grow as filamentous moulds in the environment (25 °C) and transform into yeasts inside human tissue (37 °C).",
      options: ["Yeast in cold (25 °C), mould in heat (37 °C)", "Mould in cold (25 °C), yeast in heat (37 °C)", "Always aseptate hyphae", "Always encapsulated"],
      correctIdx: 1,
    },
    "Classify fungi morphologically with defining features and two medical examples for each class.",
    "Table covering Yeasts (Cryptococcus), Yeast-like (Candida — pseudohyphae), Moulds (Aspergillus septate vs Mucor aseptate, dermatophytes), and Dimorphic fungi (Histoplasma, Blastomyces, Sporothrix, Coccidioides — 25 °C vs 37 °C).",
    [
      ["Single hyphal difference separating Aspergillus from Mucorales (Rhizopus/Mucor)?", "Aspergillus: narrow, septate, 45° acute-angle branching. Mucorales: broad, ribbon-like, aseptate, 90° branching."],
      ["Classic mnemonic for the dimorphic fungi?", "'Mould in the cold, Yeast in the heat' (25 °C vs 37 °C)."],
    ]
  ),
  makeMicro(
    "classification-of-sterilisation-disinfectants",
    "Sterilisation kills ALL microbes including spores (autoclave, hot air oven, EtO, plasma); Disinfection spares most spores (HLD/ILD/LLD) — mapped via Spaulding's device classification.",
    12,
    [
      {
        key: "classification",
        heading: "Physical vs Chemical Agents & Spaulding's Criteria",
        md: "- **Physical Sterilisation:**\n  - **Heat:** Moist heat (**Autoclave 121 °C/15 psi/15 min**), Dry heat (**Hot air oven 160 °C/2 h**), Pasteurisation (not sterilising!).\n  - **Radiation:** Ionising (γ-rays — **cold sterilisation** of plastics/syringes!) vs Non-ionising (**UV rays** — surface/air).\n  - **Filtration:** **0.22 µm** membrane filters (heat-labile vaccines/serum/antibiotics).\n- **Chemical Sterilants / High-Level Disinfectants (HLD):** **Glutaraldehyde (2% Cidex)**, **OPA**, **Ethylene Oxide (EtO)**, **H₂O₂ gas plasma**, **Peracetic acid**.\n- **Intermediate-Level (ILD):** **70% alcohol, sodium hypochlorite (bleach), iodophors (povidone-iodine), phenolics**.\n- **Low-Level (LLD):** Quaternary ammonium compounds (QACs), chlorhexidine.\n- **Spaulding Classification:** **Critical** (sterile body → *Sterilisation*) | **Semi-critical** (mucosa → *HLD*) | **Non-critical** (intact skin → *ILD/LLD*).",
      },
    ],
    {
      stem: "According to Spaulding's classification, flexible endoscopes touching intact mucous membranes are categorised as:",
      explanation: "Semi-critical items contact mucous membranes/non-intact skin and require High-Level Disinfection (e.g., 2% glutaraldehyde / OPA).",
      options: ["Critical — autoclave mandatory", "Semi-critical — High-Level Disinfection (HLD)", "Non-critical — soap and water only", "Single-use discard only"],
      correctIdx: 1,
    },
    {
      stem: "Which membrane filter pore size removes bacteria from heat-labile injectable solutions?",
      explanation: "0.22 µm membrane filters retain virtually all bacteria (though not viruses/prions).",
      options: ["5.0 µm", "0.22 µm", "10 µm", "100 µm"],
      correctIdx: 1,
    },
    "Classify sterilisation and disinfection methods into physical and chemical groups, and explain Spaulding's classification with examples.",
    "1. Definitions (sterilisation vs disinfection vs antisepsis).\n2. Physical (moist/dry heat, radiation, filtration) & Chemical (HLD/sterilants, ILD, LLD).\n3. Spaulding table: critical (surgical tools), semi-critical (endoscopes), non-critical (BP cuffs/stethoscopes).",
    [
      ["Why is 70% ethanol MORE effective as a disinfectant than 100% absolute alcohol?", "Water is required for protein denaturation; absolute alcohol rapidly coagulates surface protein forming a protective shell."],
      ["Biological spore indicator for Autoclave vs Hot Air Oven?", "Autoclave: Geobacillus stearothermophilus. Hot Air Oven: Bacillus atrophaeus (subtilis)."],
    ]
  ),
  makeMicro(
    "classification-of-transplants",
    "Transplants are classified by genetic relationship into Autograft (self), Isograft (identical twin), Allograft (same species, different genes), and Xenograft (different species).",
    8,
    [
      {
        key: "table",
        heading: "4 Types of Transplants (Grafts)",
        md: "| Type | Donor → Recipient | Rejection Risk | Clinical Example |\n|---|---|---|---|\n| **Autograft** | **Same individual** (site A → B) | **NONE** (self!) | Skin graft for burns, CABG saphenous vein |\n| **Isograft (Syngeneic)** | **Genetically identical twin** | **NONE** | Kidney/marrow between identical twins |\n| **Allograft (Homograft)** | **Same species, genetically different** | **HIGH** (MHC mismatch — needs immunosuppressants!) | Standard kidney, liver, heart, corneal transplant |\n| **Xenograft (Heterograft)** | **Different species** | **SEVERE (hyperacute)** | Porcine heart valve (bioprosthetic) |",
      },
      {
        key: "sites",
        heading: "Immunologically Privileged Sites",
        md: "Tissues with minimal lymphatic drainage/HLA expression tolerate allografts with low rejection: **cornea** (avascular), **anterior chamber of eye**, **brain**, **testes**, **placenta/foetus**.",
      },
    ],
    {
      stem: "A kidney transplant performed between two genetically identical (monozygotic) twins is classified as:",
      explanation: "Isografts (syngeneic grafts) occur between genetically identical individuals and do not trigger MHC-mediated rejection.",
      options: ["Autograft", "Isograft (syngeneic)", "Allograft", "Xenograft"],
      correctIdx: 1,
    },
    {
      stem: "Which tissue is classically an immunologically privileged site allowing high allograft survival without heavy systemic immunosuppression?",
      explanation: "The cornea is avascular and lacks lymphatic drainage, markedly lowering risk of host T-cell sensitization.",
      options: ["Liver", "Cornea", "Kidney", "Skin"],
      correctIdx: 1,
    },
    "Classify transplants based on donor–recipient genetic relationship and briefly explain immunologically privileged sites.",
    "1. Table: Autograft, Isograft, Allograft, Xenograft (definition, rejection risk, example).\n2. Note orthotopic vs heterotopic grafts.\n3. Privileged sites (cornea, brain, testis, placenta).",
    [
      ["Difference between orthotopic and heterotopic transplantation?", "Orthotopic places the organ in its normal anatomical site (liver/heart); heterotopic places it elsewhere (kidney in iliac fossa)."],
      ["Which molecules are the primary barrier driving allograft rejection?", "ABO blood group antigens and Major Histocompatibility Complex (HLA) molecules."],
    ]
  ),
  makeMicro(
    "congenital-toxoplasmosis",
    "Transplacental T. gondii infection (highest risk in 3rd trimester, severest disease in 1st!) produces the classic triad: Hydrocephalus, Chorioretinitis, and Intracranial calcifications.",
    10,
    [
      {
        key: "overview",
        heading: "Transmission, Classic Triad & Diagnosis",
        md: "**Agent:** *Toxoplasma gondii* (primary maternal infection from **cat-litter oocysts** or **undercooked meat** tissue cysts).\n- **Critical Inverse Rule:**\n  - **1st Trimester:** Lowest transmission rate (~15%), **MOST SEVERE** foetal damage!\n  - **3rd Trimester:** Highest transmission rate (~60%), mildest/subclinical at birth.\n- **Classic Congenital Triad:**\n  1. **Chorioretinitis** (most common!)\n  2. **Hydrocephalus** (aqueductal stenosis)\n  3. **Diffuse intracranial calcifications** (*compare CMV: **periventricular**!*)\n- **Lab Diagnosis:** Maternal **IgM/IgG + IgG avidity** (low avidity = recent acute infection!), **amniotic fluid PCR**, infant **IgM/IgA** (note: maternal IgG crosses placenta!).",
      },
    ],
    {
      stem: "Which classic triad defines Congenital Toxoplasmosis?",
      explanation: "Chorioretinitis, hydrocephalus, and diffuse (scattered) intracranial calcifications characterise congenital toxoplasmosis.",
      options: ["Cataract, deafness, PDA", "Chorioretinitis, hydrocephalus, diffuse intracranial calcifications", "Hepatosplenomegaly, blueberry muffin rash, deafness", "Microcephaly, limb hypoplasia, cataract"],
      correctIdx: 1,
    },
    {
      stem: "Which drug is given to a pregnant woman with acute primary toxoplasmosis BEFORE foetal infection is confirmed to reduce transplacental transmission?",
      explanation: "Spiramycin concentrates inside the placenta to block parasite transmission to the foetus (avoiding teratogenic pyrimethamine early).",
      options: ["Spiramycin", "Doxycycline", "Chloramphenicol", "Ciprofloxacin"],
      correctIdx: 0,
    },
    "Describe the transmission, classic triad, diagnostic approach (including IgG avidity), and prophylaxis of congenital toxoplasmosis.",
    "1. Source (cat oocysts, undercooked meat) & inverse trimester severity rule.\n2. Triad (chorioretinitis, hydrocephalus, diffuse calcifications — contrast CMV).\n3. Lab: maternal IgM/IgG + avidity, amniotic fluid PCR, infant IgM/IgA.\n4. Rx: Spiramycin (prevention) vs pyrimethamine + sulfadiazine (confirmed foetal infection >18 wk).",
    [
      ["Brain calcification pattern: Congenital Toxoplasmosis vs Congenital CMV?", "Toxoplasmosis: diffuse scattered parenchymal. CMV: periventricular."],
      ["Meaning of HIGH maternal Toxoplasma IgG avidity in the 1st trimester?", "Suggests older past infection (>4 months ago) — reassuring, low congenital transmission risk."],
    ]
  ),
  makeMicro(
    "dengue-case",
    "Educational case of Dengue fever (Aedes aegypti, Flavivirus) — fever, retro-orbital pain, thrombocytopenia, haemoconcentration; NS1 Ag early (days 1–5) vs IgM ELISA (≥day 5).",
    10,
    [
      {
        key: "case",
        heading: "Educational Vignette & Timing of Lab Diagnosis",
        md: "> *Educational simulation only — not a real patient record.*\n\nA 22-year-old student presents during monsoon with 4 days of high fever, **retro-orbital pain**, severe myalgia (**'break-bone fever'**), petechiae, **platelets 48,000/µL**, and rising **haematocrit (+22%)** (**plasma leakage!**).\n\n- **Agent:** **Dengue virus (DENV-1 to 4)**, Flaviviridae, transmitted by day-biting ***Aedes aegypti***.\n- **Warning for DHF/DSS:** **Secondary infection with a DIFFERENT serotype** triggers **Antibody-Dependent Enhancement (ADE)** → severe plasma leakage & shock!\n- **Time-Dependent Lab Diagnosis:**\n  - **Days 1–5 (Viraemic):** **NS1 Antigen ELISA/ICT** & **RT-PCR** (gold standard!).\n  - **≥ Day 5:** **IgM MAC-ELISA** (primary: IgM > IgG; **secondary: rapid IgG > IgM!**).\n- **Supportive care:** Judicious **IV crystalloids**, paracetamol (**STRICTLY AVOID NSAIDs/Aspirin!**).",
      },
    ],
    {
      stem: "Which test is most appropriate on Day 3 of suspected acute Dengue fever?",
      explanation: "Dengue NS1 antigen (and RT-PCR) peaks during the first 5 days of illness before IgM antibodies rise.",
      options: ["Dengue IgG alone", "NS1 Antigen ELISA (or RT-PCR)", "Widal test", "Paul–Bunnell test"],
      correctIdx: 1,
    },
    {
      stem: "Which immunological mechanism explains the increased severity of secondary Dengue infection with a heterologous serotype?",
      explanation: "Sub-neutralising cross-reactive IgG binds the new serotype and facilitates Fc-receptor uptake into macrophages — Antibody-Dependent Enhancement (ADE).",
      options: ["Molecular mimicry", "Antibody-Dependent Enhancement (ADE)", "Type IV granuloma", "Serum sickness"],
      correctIdx: 1,
    },
    "Outline the vector, pathogenesis of severe dengue (ADE), day-wise laboratory diagnosis, and warning signs in a Dengue case.",
    "1. Agent (DENV 1–4, Flavivirus, *Aedes aegypti*).\n2. ADE mechanism in secondary heterologous infection.\n3. Day 1–5 (NS1 Ag, RT-PCR) vs ≥Day 5 (IgM MAC-ELISA, primary vs secondary IgM:IgG ratio).\n4. CBC (↓Plt, ↑Hct haemoconcentration), warning signs, fluids, avoid NSAIDs/aspirin.",
    [
      ["Why are Aspirin and NSAIDs strictly avoided in Dengue fever?", "They impair platelet function and irritate gastric mucosa, dramatically worsening haemorrhage risk."],
      ["Classic positive bedside screening test for capillary fragility in Dengue?", "Hess / Tourniquet test (≥10–20 petechiae per square inch)."],
    ]
  ),
  makeMicro(
    "fluorescence-microscope",
    "Fluorescence microscopy excites fluorochrome-stained microbes with UV/blue light to emit bright visible fluorescence against a dark background (Auramine–Rhodamine for AFB, DFA, FISH).",
    8,
    [
      {
        key: "principle",
        heading: "Principle, Optics & Microbiology Applications",
        md: "**Principle:** Fluorochrome dyes (e.g., **auramine–rhodamine, acridine orange, FITC**) absorb short-wavelength **UV / blue excitation light** and emit longer-wavelength **visible light** (**Stokes shift**), glowing brightly against a dark background.\n\n- **Key Optical Parts:** Mercury/LED UV lamp → **Excitation filter** → **Dichroic mirror** (reflects UV down, passes visible up!) → **Barrier/Emission filter** (protects observer's eyes from UV!).\n- **Major Applications:**\n  - **Auramine–Rhodamine / LED-FM:** **Rapid TB smear screening** (NTEP — faster/more sensitive than ZN!).\n  - **Acridine orange:** Malaria (*Quantitative Buffy Coat — QBC*). \n  - **Immunofluorescence (DFA/IFA):** Rabies (nuchal skin), *T. pallidum*, ANA/autoantibodies, *Legionella*.",
      },
    ],
    {
      stem: "Which optical component in a fluorescence microscope specifically shields the observer's eyes by blocking harmful UV excitation light?",
      explanation: "The barrier (emission) filter transmits only longer-wavelength emitted fluorescence while blocking UV excitation rays.",
      options: ["Condenser lens", "Barrier (emission) filter", "Iris diaphragm", "Oil immersion lens"],
      correctIdx: 1,
    },
    {
      stem: "Which fluorochrome dye is routinely used in NTEP LED fluorescence microscopy to screen sputum for Mycobacterium tuberculosis?",
      explanation: "Auramine–rhodamine stains mycolic acids, making TB bacilli glow bright yellow-green against a dark background.",
      options: ["Methylene blue", "Auramine–rhodamine", "India ink", "Eosin"],
      correctIdx: 1,
    },
    "Explain the working principle, key optical components, and four diagnostic applications of fluorescence microscopy.",
    "1. Principle (fluorochrome + Stokes shift).\n2. Components (UV/LED source, excitation filter, dichroic mirror, barrier filter).\n3. Applications: Auramine TB screening, QBC malaria (acridine orange), DFA/IFA (rabies, ANA, *Legionella*), FISH.",
    [
      ["Single biggest advantage of LED fluorescence microscopy over conventional ZN microscopy for TB?", "Can scan smears under lower magnification (20×/40×) much faster with higher sensitivity."],
      ["Name the physical wavelength shift underlying fluorescence.", "Stokes shift (emitted light has longer wavelength / lower energy than absorbed excitation light)."],
    ]
  ),
  makeMicro(
    "free-living-amoeba-infections-n-fowleri-acanthamoeba-primary-amoebic-meningoence",
    "Free-living amoebae cause fatal CNS/ocular disease: Naegleria fowleri (acute fulminant PAM after warm freshwater swimming) and Acanthamoeba (chronic GAE & contact-lens keratitis).",
    10,
    [
      {
        key: "comparison",
        heading: "Naegleria fowleri vs Acanthamoeba",
        md: "| Feature | *Naegleria fowleri* | *Acanthamoeba* spp. |\n|---|---|---|\n| **Disease** | **PAM (Primary Amoebic Meningoencephalitis)** — **rapidly fatal (~98%)!** | **GAE (Granulomatous Amoebic Encephalitis)** + **contact-lens keratitis** |\n| **Risk factor** | Healthy young people **swimming/diving in warm fresh water** (enters cribriform plate!) | **Immunocompromised** (GAE); **contact lens** washed in tap water (keratitis) |\n| **Infective forms** | **Trophozoite** (amoeboid & biflagellate) + cyst | Trophozoite (**acanthopodia** spines!) + **double-walled cyst** |\n| **CSF / Lab** | Purulent/haemorrhagic CSF, **low glucose, motile trophozoites** (no bacteria!) | **Ring-like corneal infiltrate**; non-nutrient agar + *E. coli* lawn culture |\n| **Drug note** | **Amphotericin B + miltefosine** (rare survivors) | **PHMB / chlorhexidine** (keratitis) |",
      },
    ],
    {
      stem: "A healthy teenager develops fulminant haemorrhagic meningoencephalitis 5 days after swimming in a warm freshwater lake; CSF shows motile trophozoites and no bacteria. Agent?",
      explanation: "Naegleria fowleri penetrates the nasal cribriform plate to reach the brain, causing rapidly fatal PAM.",
      options: ["Acanthamoeba", "Naegleria fowleri", "Entamoeba histolytica", "Toxoplasma gondii"],
      correctIdx: 1,
    },
    {
      stem: "Which anatomical route does Naegleria fowleri use to invade the central nervous system?",
      explanation: "Motile trophozoites climb olfactory neuroepithelium directly across the cribriform plate into the frontal lobes.",
      options: ["Bloodstream from liver", "Olfactory nerve via cribriform plate", "Lymphatics from skin", "Optic nerve from retina"],
      correctIdx: 1,
    },
    "Compare Naegleria fowleri and Acanthamoeba with respect to disease syndromes, risk factors, morphology, and laboratory diagnosis.",
    "Comparison table: PAM (acute swimmers, cribriform plate, motile trophozoites/flagellate form, AmB/miltefosine) vs GAE/keratitis (immunocompromised/contact lens, acanthopodia + double-walled cyst, non-nutrient agar + E. coli).",
    [
      ["Special agar medium used to isolate free-living amoebae from CSF or corneal scrapings?", "Non-nutrient agar overlaid with live or killed E. coli (amoebae leave visible grazing tracks!)."],
      ["Classic ocular presentation of Acanthamoeba keratitis?", "Severe pain out of proportion to signs + radial keratoneuritis / ring corneal infiltrate in a contact-lens user."],
    ]
  ),
  makeMicro(
    "herpes-genitalis",
    "Herpes Genitalis (HSV-2 > HSV-1) causes painful grouped vesicles and shallow ulcers with tender inguinal nodes; diagnosed by PCR/Tzanck smear and managed with acyclovir.",
    8,
    [
      {
        key: "overview",
        heading: "Key Features, Lab Diagnosis & Prevention",
        md: "- **Agent:** **HSV-2 (~80%)**, **HSV-1 (~20%)** (dsDNA enveloped; latency in **sacral S2–S4 dorsal root ganglia**).\n- **Presentation:** Multiple **painful grouped vesicles** on erythematous base → shallow **tender ulcers**, dysuria, **tender bilateral inguinal nodes**.\n- **Lab Diagnosis:** **PCR** (gold standard — sensitive & types HSV-1/2), **Tzanck smear** (multinucleated giant cells + Cowdry Type A intranuclear inclusions — non-specific!), culture/DFA.\n- **Treatment:** **Acyclovir / Valacyclovir** (reduces shedding & recurrences); **Caesarean delivery** if active genital lesions at labour.",
      },
    ],
    {
      stem: "Which virus is the most frequent cause of recurrent painful grouped genital vesicles and ulcers?",
      explanation: "HSV-2 establishes latency in sacral dorsal root ganglia and reactivates periodically as painful genital lesions.",
      options: ["Treponema pallidum", "Herpes Simplex Virus Type 2 (HSV-2)", "HPV-6", "Haemophilus ducreyi"],
      correctIdx: 1,
    },
    {
      stem: "Best diagnostic test to confirm AND differentiate HSV-1 from HSV-2 from a genital ulcer swab?",
      explanation: "Type-specific PCR offers highest sensitivity and reliably distinguishes HSV-1 from HSV-2.",
      options: ["Tzanck smear", "Type-specific PCR", "VDRL", "India ink"],
      correctIdx: 1,
    },
    "Write a short note on Herpes Genitalis covering causative agent, clinical features, laboratory diagnosis, and obstetric importance.",
    "1. HSV-2 > HSV-1, sacral DRG latency.\n2. Multiple painful grouped vesicles → shallow ulcers + tender nodes (vs syphilitic chancre).\n3. PCR (gold standard), Tzanck smear (giant cells, Cowdry A).\n4. Acyclovir/Valacyclovir + C-section if active at delivery.",
    [
      ["Tzanck smear positive finding?", "Multinucleated giant cells with nuclear moulding and Cowdry A eosinophilic intranuclear inclusions."],
      ["Main severe neonatal risk if primary genital herpes occurs during delivery?", "Disseminated neonatal HSV / encephalitis."],
    ]
  ),
  makeMicro(
    "herpes-simplex-viruses-types-patho-lab-d",
    "HSV-1 (above waist, trigeminal latency, temporal-lobe encephalitis) and HSV-2 (below waist, sacral latency, neonatal herpes) share dsDNA envelopes and Cowdry A inclusions.",
    10,
    [
      {
        key: "comparison",
        heading: "HSV-1 vs HSV-2 Comparison & Lab Diagnosis",
        md: "| Feature | HSV-1 | HSV-2 |\n|---|---|---|\n| **Primary site** | **Above the waist** (oral herpes, herpes labialis, **herpetic keratitis — dendritic ulcer**) | **Below the waist** (genital herpes, **neonatal herpes**) |\n| **Latency ganglion** | **Trigeminal (CN V)** ganglion | **Sacral (S2–S4) DRG** |\n| **Major CNS lesion** | **Temporal lobe haemorrhagic encephalitis** (commonest sporadic viral encephalitis!) | **Aseptic / Mollaret recurrent meningitis** |\n| **Lab Diagnosis** | **PCR** (gold standard — CSF for encephalitis!), **Tzanck smear** (giant cells + Cowdry A), cell culture (ballooning CPE), gG type-specific ELISA | Same |\n| **Treatment** | **IV Acyclovir** (immediate for encephalitis!) | Oral **Acyclovir / Valacyclovir** |",
      },
    ],
    {
      stem: "Which brain lobe is classically destroyed in HSV-1 haemorrhagic viral encephalitis?",
      explanation: "HSV-1 reactivates along the trigeminal pathway causing necrotising haemorrhagic inflammation of the temporal lobes.",
      options: ["Occipital lobe", "Temporal lobe", "Cerebellum only", "Pons only"],
      correctIdx: 1,
    },
    {
      stem: "Classic fluorescein-staining corneal lesion of HSV-1 keratitis is:",
      explanation: "HSV-1 epithelial keratitis creates a branching 'dendritic' ulcer; topical steroids worsen it severely!",
      options: ["Pseudomembrane", "Branching dendritic ulcer", "Bitot spot", "Kayser–Fleischer ring"],
      correctIdx: 1,
    },
    "Compare HSV-1 and HSV-2 with respect to transmission, site of latency, major clinical syndromes, and laboratory diagnosis.",
    "Comparison table (above vs below waist, trigeminal vs sacral ganglia, dendritic keratitis/temporal encephalitis vs genital/neonatal/aseptic meningitis) + lab diagnosis (PCR gold standard, Tzanck smear, cell culture, serology) + acyclovir.",
    [
      ["Why are topical corticosteroids contraindicated in HSV-1 dendritic corneal ulcer?", "They suppress local immunity, triggering deep geographic ulceration and corneal perforation."],
      ["Single-best rapid test for HSV-1 encephalitis?", "CSF PCR for HSV-1 DNA (paired with immediate IV acyclovir!)."],
    ]
  ),
  makeMicro(
    "hot-air-oven",
    "Hot Air Oven achieves dry-heat sterilisation (160 °C × 2 hours) by protein oxidation; ideal for glassware, anhydrous oils, powders, and sharp metal instruments.",
    8,
    [
      {
        key: "details",
        heading: "Parameters, Uses & Sterilisation Controls",
        md: "**Principle:** **Dry heat** sterilises by **oxidative damage and protein denaturation** (less penetrative than moist heat, so requires higher temp/longer time!).\n\n- **Standard Holding Cycle:** **160 °C for 2 hours** *(alternatives: 170 °C × 1 h, 180 °C × 30 min — count only after thermometer reaches target!)*.\n- **Items Sterilised (moisture-sensitive / heat-stable):** **Glassware** (syringes, Petri dishes, flasks), **surgical forceps/scalpels**, **anhydrous oils/liquid paraffin, glycerol, powders**.\n- **Never place inside:** Plastics, rubber, culture media, surgical dressings (burn/melt!).\n- **Controls:** **Biological:** ***Bacillus atrophaeus* (*B. subtilis* var. *niger*) spores** | **Chemical:** **Browne's tube (green spot)** | **Physical:** Thermocouple.",
      },
    ],
    {
      stem: "Which biological indicator verifies successful sterilisation inside a Hot Air Oven?",
      explanation: "Non-toxigenic spores of Bacillus atrophaeus (B. subtilis var. niger) resist dry heat and validate hot air ovens.",
      options: ["Geobacillus stearothermophilus", "Bacillus atrophaeus (subtilis) spores", "E. coli", "Staphylococcus aureus"],
      correctIdx: 1,
    },
    {
      stem: "Which material is best sterilised by a Hot Air Oven rather than an Autoclave?",
      explanation: "Anhydrous oils, Vaseline, and powders are impermeable to steam and must be sterilised by dry heat.",
      options: ["Culture media broths", "Liquid paraffin and anhydrous powders", "Rubber gloves", "Plastic syringes"],
      correctIdx: 1,
    },
    "Describe the principle, holding parameters, materials sterilised, precautions, and controls of a Hot Air Oven.",
    "1. Principle (dry heat oxidation).\n2. Cycle (160 °C × 2 h; cool slowly before opening to prevent cracking glass!).\n3. Items (glassware, oils, powders, sharp tools) vs contraindicated (rubber/plastics/media).\n4. Controls: thermocouple, Browne's green spot, *B. atrophaeus* spores.",
    [
      ["Why must a hot air oven cool down to ~40 °C BEFORE opening the door?", "Sudden cold air cracks hot glassware and can allow unsterile air rush inside."],
      ["Standard temperature and holding time for a Hot Air Oven?", "160 °C for 2 hours (120 minutes)."],
    ]
  ),
  makeMicro(
    "igg-igm-iga",
    "Core immunoglobulin trio: IgG (monomer, crosses placenta, secondary response), IgM (pentamer, first responder, complement king), and IgA (dimer, mucosal sIgA defence).",
    10,
    [
      {
        key: "comparison",
        heading: "IgG vs IgM vs IgA Comparison Table",
        md: "| Feature | **IgG** | **IgM** | **IgA** |\n|---|---|---|---|\n| **Structure** | **Monomer** (75–80% serum!) | **Pentamer** (+ J-chain; largest!) | **Dimer** (+ J-chain + **secretory component** in secretions) |\n| **Crosses placenta?** | **YES (ONLY Ig!)** | NO | NO |\n| **Complement fixation** | Good (IgG3 > IgG1) | **BEST (most potent!)** | **Alternate pathway** only |\n| **Primary role** | **Secondary response**, opsonisation, neutralisation, newborn immunity | **Primary / acute infection** marker, ABO isoagglutinins | **Mucosal immunity** (tears, saliva, gut, **colostrum/breast milk!**) |\n| **Half-life** | **Longest (~21–23 days)** | ~5 days | ~6 days |",
      },
    ],
    {
      stem: "Which immunoglobulin is the ONLY class capable of crossing the human placenta to protect the newborn?",
      explanation: "IgG binds neonatal FcRn receptors on syncytiotrophoblasts to cross the placenta actively.",
      options: ["IgM", "IgG", "IgA", "IgE"],
      correctIdx: 1,
    },
    {
      stem: "Which immunoglobulin provides secretory mucosal immunity in breast milk (colostrum), tears, and intestinal secretions?",
      explanation: "Dimeric secretory IgA (sIgA) with its protease-resistant secretory component coats mucosal epithelia.",
      options: ["IgD", "IgM", "Secretory IgA", "IgE"],
      correctIdx: 2,
    },
    "Compare IgG, IgM, and IgA in a tabular format covering structure, serum share, placental transfer, complement activation, and major functions.",
    "Table comparing monomer/pentamer/dimer + J-chain/secretory piece, placental transfer (IgG only), complement potency (IgM >> IgG), acute vs chronic/secondary vs mucosal roles, plus half-life.",
    [
      ["Why is IgM the single most potent activator of the classical complement pathway?", "As a pentamer, one single IgM molecule displays enough closely spaced Fc regions to bind C1q immediately."],
      ["Diagnostic meaning of positive IgM in newborn cord blood?", "Confirms TRUE congenital foetal infection (maternal IgM cannot cross placenta!)."],
    ]
  ),
  makeMicro(
    "infective-endocarditis-agents-duke-s-criteria",
    "Infective endocarditis divides into subacute (Viridans streptococci on damaged valves) and acute (S. aureus on normal valves); diagnosed by Modified Duke Criteria.",
    10,
    [
      {
        key: "agents",
        heading: "Causative Agents & Modified Duke Criteria",
        md: "- **Subacute (SABE — damaged/rheumatic valves):** ***Viridans streptococci*** (*S. sanguinis, S. mitis* — dental procedures!), *Enterococcus*, **HACEK** (*Haemophilus, Aggregatibacter, Cardiobacterium, Eikenella, Kingella*).\n- **Acute (ABE — normal valves, rapid):** ***Staphylococcus aureus*** (commonest overall; tricuspid in **IV drug users!**).\n- **Prosthetic valves / GI malignancy:** *S. epidermidis* (biofilm!) | ***Streptococcus gallolyticus (bovis)*** (**screen for colon cancer!**).\n\n**Modified Duke Criteria (Definite = 2 Major OR 1 Major + 3 Minor OR 5 Minor):**\n- **Major:** (1) **≥2 positive blood cultures** (typical organism, 3 sets before antibiotics!), (2) **Echo evidence** (oscillating vegetation, abscess, new regurgitation).\n- **Minor:** Predisposing heart/IVDU, fever ≥38 °C, vascular (Janeway, emboli, mycotic aneurysm), immunologic (Osler nodes, Roth spots, RF+), microbiologic.",
      },
    ],
    {
      stem: "Bacteraemia and infective endocarditis caused by Streptococcus gallolyticus (bovis) strongly mandates screening for:",
      explanation: "S. gallolyticus endocarditis is classically associated with underlying colorectal carcinoma or colonic polyps.",
      options: ["Lung carcinoma", "Colorectal carcinoma", "Prostate carcinoma", "Melanoma"],
      correctIdx: 1,
    },
    {
      stem: "How many blood culture sets should ideally be collected from separate venepuncture sites BEFORE starting empiric antibiotics in suspected IE?",
      explanation: "Collecting 3 separate sets (aerobic + anaerobic, spaced apart) detects continuous bacteraemia and rules out skin contaminants.",
      options: ["1 single swab", "3 separate blood culture sets", "Sputum culture only", "Urine dipstick"],
      correctIdx: 1,
    },
    "Enumerate the causative agents of infective endocarditis and describe the Modified Duke Criteria for diagnosis.",
    "1. Acute (*S. aureus*, IVDU tricuspid) vs Subacute (Viridans, Enterococcus, HACEK) vs Prosthetic (*S. epidermidis*) vs *S. bovis*/colon cancer.\n2. Modified Duke: 2 Major (3 blood culture sets + echo vegetation) + 5 Minor (fever, predisposing, vascular [Janeway], immune [Osler/Roth/RF], micro).\n3. Definite rule: 2M / 1M+3m / 5m.",
    [
      ["Mnemonic distinguishing Osler nodes from Janeway lesions?", "Osler = Ouch! (painful immunologic nodules on finger pads); Janeway = painless erythematous macular lesions on palms/soles (septic emboli)."],
      ["Why is timing between blood draws less critical when endocarditis bacteraemia is suspected?", "Endocarditis produces continuous low-level bacteraemia regardless of fever spikes."],
    ]
  ),
];
