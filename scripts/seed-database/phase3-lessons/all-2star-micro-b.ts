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
          explanation: idx === mcq2.correctIdx ? mcq2.explanation : "Incorrect — review organism/test distinctions.",
        })),
      },
    ],
    saq: { stem: saqStem, modelAnswerOutline: saqOutline, marks: 5 },
    flashcards: flashcards.map(([front, back]) => ({ front, back })),
  };
}

export const ALL_2STAR_MICRO_B: Phase3LessonSeed[] = [
  makeMicro(
    "innate-v-s-acquired-immunity",
    "Innate immunity is our rapid, non-specific, memory-free first line of defence; Acquired (adaptive) immunity is antigen-specific, slower initially, and generates lasting immunological memory.",
    8,
    [
      {
        key: "comparison",
        heading: "Side-by-Side Comparison",
        md: "| Feature | Innate Immunity | Acquired (Adaptive) Immunity |\n|---|---|---|\n| **Onset** | **Immediate** (minutes–hours) | **Slow** (days–weeks on 1st exposure) |\n| **Specificity** | Non-specific (**PAMPs via TLRs**) | **Highly antigen-specific** (BCR / TCR) |\n| **Memory** | **None** | **YES** (rapid strong secondary response!) |\n| **Prior exposure needed?** | No (present from birth) | Yes (infection or vaccine) |\n| **Key components** | Skin/mucosa, lysozyme, **complement**, neutrophils, macrophages, **NK cells**, acute-phase proteins | **T cells** (CD4/CD8), **B cells / plasma cells**, **Antibodies (Ig)** |",
      },
    ],
    {
      stem: "Which immune cell type serves as a classic cytotoxic effector of INNATE immunity without needing prior antigen sensitisation?",
      explanation: "Natural Killer (NK) cells destroy virus-infected and tumour cells lacking MHC-I immediately without clonal expansion.",
      options: ["Memory B cell", "Natural Killer (NK) cell", "CD8+ cytotoxic T cell", "Plasma cell"],
      correctIdx: 1,
    },
    {
      stem: "Which defining property distinguishes adaptive immunity from innate immunity?",
      explanation: "Adaptive immunity forms antigen-specific memory lymphocytes yielding a faster, stronger secondary response.",
      options: ["Present at birth", "Antigen specificity and immunological memory", "Toll-like receptor recognition", "No prior exposure required"],
      correctIdx: 1,
    },
    "Compare innate and acquired immunity with respect to onset, specificity, memory, receptors, and major cellular/humoral effectors.",
    "Structured table contrasting onset, specificity (PAMPs/TLRs vs epitopes/BCR-TCR), memory, prior exposure, skin/complement/NK/neutrophils vs B/T cells & immunoglobulins.",
    [
      ["What are PAMPs and PRRs?", "Pathogen-Associated Molecular Patterns (e.g., LPS, flagellin) recognised by innate Pattern Recognition Receptors (e.g., Toll-like receptors)."],
      ["Why are secondary immune responses stronger and faster?", "Pre-expanded antigen-specific memory B and T cells respond immediately with high-affinity IgG."],
    ]
  ),
  makeMicro(
    "japanese-encephalitis-c-f-lab-d-vaccine-prophylaxis",
    "Japanese Encephalitis (Flavivirus) spreads via Culex tritaeniorhynchus mosquitoes from pigs/water birds (amplifiers); diagnosed by CSF IgM MAC-ELISA and prevented by SA-14-14-2 vaccine.",
    10,
    [
      {
        key: "overview",
        heading: "Cycle, Clinical Features, Lab Diagnosis & Vaccine",
        md: "- **Agent:** **JE virus** (*Flaviviridae*, ssRNA). **Vector:** ***Culex tritaeniorhynchus*** (breeds in paddy fields!).\n- **Cycle:** **Pigs & wading birds = amplifier hosts**; **Humans & horses = accidental dead-end hosts**!\n- **Clinical:** Acute encephalitis syndrome (**high fever, headache, seizures, altered sensorium, basal ganglia/thalamic extrapyramidal features**; high mortality/sequelae in children).\n- **Lab Diagnosis:** **JE-specific IgM MAC-ELISA** on **CSF (preferred!)** or serum; MRI (bilateral thalamic lesions!); RT-PCR (early window).\n- **Vaccine Prophylaxis (India UIP endemic districts):** **Live attenuated SA-14-14-2 vaccine** (2 doses: 9 months & 16–24 months) or inactivated **JENVAC**.",
      },
    ],
    {
      stem: "Which mosquito vector and amplifier host sustain the endemic transmission cycle of Japanese Encephalitis in rural paddy fields?",
      explanation: "Culex tritaeniorhynchus breeds in rice paddies and transmits JE between pigs/water birds (amplifiers) and humans (dead-end).",
      options: ["Aedes aegypti + monkeys", "Culex tritaeniorhynchus + pigs/wading birds", "Anopheles + cattle", "Sandfly + dogs"],
      correctIdx: 1,
    },
    {
      stem: "Which diagnostic test is the WHO-recommended gold standard to confirm acute Japanese Encephalitis?",
      explanation: "JE-specific IgM capture ELISA (MAC-ELISA) in CSF confirms intrathecal CNS infection with high accuracy.",
      options: ["CSF India ink", "CSF IgM MAC-ELISA", "Widal test", "Dark-ground microscopy"],
      correctIdx: 1,
    },
    "Describe the epidemiology, clinical features, laboratory diagnosis, and vaccine prophylaxis of Japanese Encephalitis.",
    "1. Flavivirus + *Culex tritaeniorhynchus* + pig/bird amplifiers + human dead-end host.\n2. Acute Encephalitis Syndrome (fever, seizures, coma, thalamic/extrapyramidal signs).\n3. Lab: CSF IgM MAC-ELISA, RT-PCR, MRI bilateral thalamus.\n4. Vaccines: SA-14-14-2 (UIP 2 doses), JENVAC + vector control.",
    [
      ["Why don't humans transmit Japanese Encephalitis back to mosquitoes?", "Low, transient human viraemia makes humans dead-end hosts."],
      ["Live attenuated JE vaccine strain used in India's Universal Immunisation Programme?", "SA-14-14-2."],
    ]
  ),
  makeMicro(
    "laboratory-acquired-infections",
    "Laboratory-acquired infections (LAIs) occur mainly via aerosols, needlesticks, spills, or pipetting; high-risk agents include Brucella, M. tuberculosis, HIV/HBV/HCV, and Coxiella.",
    8,
    [
      {
        key: "overview",
        heading: "Common Routes, High-Risk Agents & Biosafety Prevention",
        md: "- **Major Exposure Routes:** **Aerosol inhalation (most common — centrifugation/vortexing!)**, percutaneous **needlesticks/cuts**, mucous-membrane splashes, accidental ingestion (NEVER mouth-pipette!).\n- **Classic High-Risk Agents:** ***Brucella* (commonest bacterial LAI!)**, ***M. tuberculosis***, **HBV, HCV, HIV**, ***Francisella tularensis***, ***Coxiella burnetii***, ***Coccidioides***, *Salmonella* Typhi.\n- **Prevention:** **Biosafety Cabinets (BSC Class II/III)**, sealed centrifuge rotors, **NO mouth pipetting**, strict **PPE + hand hygiene**, HBV vaccination for all lab workers, **spill kit protocol** (cover with absorbent paper + **1% sodium hypochlorite × 20 min!**), prompt needle-stick PEP.",
      },
    ],
    {
      stem: "Which bacterium is historically the MOST frequent cause of laboratory-acquired bacterial infections worldwide?",
      explanation: "Brucella species have an extraordinarily low infectious dose (10–100 organisms) and spread readily via routine bench aerosols.",
      options: ["E. coli", "Brucella spp.", "Staphylococcus epidermidis", "Streptococcus viridans"],
      correctIdx: 1,
    },
    {
      stem: "What is the single most common route of transmission for laboratory-acquired infections (LAIs)?",
      explanation: "Unnoticed aerosols generated during centrifugation, pipetting, vortexing, or plate opening cause most LAIs.",
      options: ["Direct ingestion", "Inhalation of infectious aerosols", "Insect bites inside labs", "Fomites only"],
      correctIdx: 1,
    },
    "Enumerate common routes, high-risk pathogens, and four essential biosafety measures to prevent laboratory-acquired infections.",
    "1. Routes (aerosols, sharps, splashes, ingestion).\n2. High-risk agents (Brucella, M. tb, HBV/HCV/HIV, Coxiella, Salmonella, dimorphic fungi).\n3. Controls: BSC Class II, no mouth pipetting, PPE, sealed rotors, HBV vaccination, hypochlorite spill management, PEP.",
    [
      ["Why is Hepatitis B vaccine mandatory for all diagnostic laboratory personnel?", "HBV carries the highest percutaneous transmission risk (~30%) among blood-borne viruses, yet is completely vaccine-preventable!"],
      ["Standard hypochlorite concentration and contact time for a large blood spill in a lab?", "1% sodium hypochlorite (or 10,000 ppm) applied for 20 minutes after covering with absorbent paper."],
    ]
  ),
  makeMicro(
    "leprosy-classification-complication-lab-d",
    "M. leprae (obligate intracellular AFB) spans Tuberculoid (TT) to Lepromatous (LL) leprosy; diagnosed by slit-skin smear (Bacteriological/Morphological Index) and skin biopsy.",
    10,
    [
      {
        key: "overview",
        heading: "Classification, Complications & Laboratory Diagnosis",
        md: "- **Ridley–Jopling Spectrum:** **TT** (strong Th1, few plaques, nerve thickening, lepromin+) ↔ BT ↔ BB ↔ BL ↔ **LL** (weak CMI, diffuse nodules, **leonine facies**, AFB globi, lepromin−).\n- **WHO Treatment Classification:** **Paucibacillary (PB — ≤5 lesions, smear−)** vs **Multibacillary (MB — ≥6 lesions or smear+)**.\n- **Complications & Lepra Reactions:** **Type 1 (reversal — Th1 flare in borderline)** & **Type 2 (ENL — Type III immune-complex in LL/BL!)**, claw hand, foot drop, lagophthalmos, trophic ulcers.\n- **Lab Diagnosis:**\n  - **Slit-skin smear (6 sites incl. earlobes!):** **5% H₂SO₄ ZN stain** → **Bacteriological Index (BI: 0–6+)** & **Morphological Index (MI: % live solid-staining rods!)**.\n  - **Histopathology (Fite–Faraco stain):** Epithelioid granulomas (TT) vs **Grenz zone + Virchow foam cells (LL)**.\n  - *Cannot be grown on artificial culture media!* (Mouse footpad / nine-banded armadillo.)",
      },
    ],
    {
      stem: "What percentage of sulphuric acid is used as the decolouriser in modified ZN staining for Mycobacterium leprae?",
      explanation: "M. leprae is LESS acid-fast than M. tuberculosis and requires weaker 5% H₂SO₄ (vs 20% H₂SO₄ for TB).",
      options: ["20% H₂SO₄", "5% H₂SO₄", "0.5% H₂SO₄", "95% ethanol alone"],
      correctIdx: 1,
    },
    {
      stem: "Erythema Nodosum Leprosum (ENL / Type 2 lepra reaction) is driven by which hypersensitivity mechanism?",
      explanation: "Type 2 reaction (ENL) in BL/LL leprosy is a classic Type III immune-complex reaction treated with thalidomide or steroids.",
      options: ["Type I IgE", "Type III immune-complex hypersensitivity", "Direct toxin lysis", "Complement deficiency"],
      correctIdx: 1,
    },
    "Outline the Ridley–Jopling and WHO classifications of leprosy, lepra reactions, and slit-skin smear diagnosis (BI & MI).",
    "1. Ridley–Jopling (TT→LL) & WHO (PB vs MB).\n2. Reactions: Type 1 (reversal, Type IV) vs Type 2 (ENL, Type III — steroids/thalidomide) + nerve deformities.\n3. Lab: slit-skin smear (5% H₂SO₄, BI & MI), Fite-Faraco biopsy, mouse footpad/armadillo (non-cultivable!).\n4. Note MDT (rifampicin, dapsone, clofazimine).",
    [
      ["Difference between Bacteriological Index (BI) and Morphological Index (MI)?", "BI = total density of ALL AFB (live + dead, 0–6+); MI = % of solid-staining viable bacilli (drops rapidly with effective MDT!)."],
      ["Why does M. leprae preferentially affect earlobes, nasal mucosa, peripheral nerves, and testes?", "It prefers cooler temperatures (~30–33 °C) below core body temperature."],
    ]
  ),
  makeMicro(
    "measles-clinical-features-complications-lab-d-prevention",
    "Measles (Morbillivirus) causes 3 Cs, Koplik spots, and descending maculopapular rash; confirm by serum IgM ELISA/RT-PCR, give Vitamin A, and prevent with live MR/MMR vaccine.",
    10,
    [
      {
        key: "overview",
        heading: "Clinical Features, Complications, Lab D. & Prevention",
        md: "- **Prodrome (Days 1–4):** High fever + **3 Cs (Cough, Coryza, Conjunctivitis)** + **Koplik spots** (white-blue specks on buccal mucosa opposite lower 2nd molars — pathognomonic!).\n- **Exanthem:** Blotchy maculopapular rash starting behind ears/hairline → spreads face → trunk → limbs.\n- **Complications:** **Otitis media** (commonest), **pneumonia** (commonest killer!), croup, corneal ulcer/Vit A deficiency, encephalitis, **SSPE (years later!)**.\n- **Lab Diagnosis:** **IgM ELISA** (gold standard serology), **RT-PCR** (NP swab/urine), **Warthin–Finkeldey giant cells**.\n- **Prevention:** **Live attenuated MR / MMR vaccine (Edmonston–Zagreb strain)** at 9 mo & 16–24 mo (UIP India) + **2 doses Vitamin A** in cases.",
      },
    ],
    {
      stem: "Where do pathognomonic Koplik spots appear in early measles?",
      explanation: "Koplik spots are tiny bluish-white grains on an erythematous base on the buccal mucosa opposite the lower 2nd molar teeth.",
      options: ["Palms and soles", "Buccal mucosa opposite lower 2nd molars", "Conjunctiva", "Soft palate uvula"],
      correctIdx: 1,
    },
    {
      stem: "Which live attenuated vaccine strain is used in India's Measles/MR vaccine programme?",
      explanation: "The Edmonston–Zagreb strain is widely used in India's UIP MR vaccine at 9 months and 16–24 months.",
      options: ["Oka strain", "Edmonston–Zagreb strain", "SA-14-14-2", "BCG Danish 1331"],
      correctIdx: 1,
    },
    "Describe the clinical features, complications, laboratory diagnosis, and prevention of Measles.",
    "1. Paramyxovirus, droplet, 1 serotype.\n2. 3 Cs + Koplik spots + descending rash.\n3. Complications (otitis media, pneumonia, Vit A blindness, SSPE).\n4. Lab: IgM ELISA, RT-PCR, Warthin–Finkeldey cells.\n5. Prevention: MR/MMR live vaccine (9 mo & 16–24 mo) + Vitamin A.",
    [
      ["Why is the measles vaccine delayed until 9 months in India?", "Transplacental maternal IgG neutralises the live vaccine virus if given too early."],
      ["Most common cause of death during acute measles outbreaks?", "Secondary bacterial or viral pneumonia."],
    ]
  ),
  makeMicro(
    "mumps",
    "Mumps (Paramyxovirus) presents with painful parotitis, orchitis (post-pubertal sterility risk), and aseptic meningitis; prevented by MMR live attenuated vaccine (Jeryl Lynn strain).",
    8,
    [
      {
        key: "overview",
        heading: "Clinical Features, Lab Diagnosis & Prevention",
        md: "- **Agent:** **Mumps virus** (*Rubulavirus*, Paramyxoviridae, enveloped ssRNA, 1 serotype; droplet spread).\n- **Clinical Features:** Prodromal fever/myalgia → painful unilateral/bilateral **parotid swelling** (lifts earlobe outward & obliterates jaw angle!).\n- **Complications (Classic POM — Parotitis, Orchitis, Meningitis/Pancreatitis!):**\n  - **Aseptic meningitis** (commonest CNS complication!).\n  - **Epididymo-orchitis** (post-pubertal males — bilateral risk of subfertility).\n  - **Pancreatitis** (↑amylase), oophoritis, sensorineural deafness.\n- **Lab Diagnosis:** Mostly clinical; **RT-PCR** (saliva/buccal swab/CSF), **serum IgM ELISA**.\n- **Prevention:** **Live attenuated MMR vaccine** (**Jeryl Lynn / L-Zagreb strain**).",
      },
    ],
    {
      stem: "Which CNS complication is most frequently caused by Mumps virus?",
      explanation: "Mumps is a classic cause of benign self-limiting lymphocytic aseptic meningitis.",
      options: ["Negri-body encephalitis", "Aseptic (viral) meningitis", "Tabes dorsalis", "Cryptococcal meningitis"],
      correctIdx: 1,
    },
    {
      stem: "Classic triad mnemonic of Mumps organ involvement is:",
      explanation: "Parotitis, Orchitis (post-pubertal males), and Meningitis / Pancreatitis.",
      options: ["Hepatitis, Rash, Arthritis", "Parotitis, Orchitis, Meningitis/Pancreatitis", "Cough, Coryza, Conjunctivitis", "Trismus, Risus, Opisthotonus"],
      correctIdx: 1,
    },
    "Write a short note on the clinical features, complications, laboratory diagnosis, and prevention of Mumps.",
    "1. Paramyxovirus, droplet.\n2. Painful parotitis (earlobe pushed up/out).\n3. Complications: aseptic meningitis, orchitis, pancreatitis, deafness.\n4. Lab: clinical + IgM ELISA / RT-PCR.\n5. Prevention: MMR live vaccine (Jeryl Lynn).",
    [
      ["Why does serum amylase rise in mumps even without abdominal pain?", "Parotid salivary glands secrete salivary amylase (differentiate pancreatitis by checking serum lipase!)."],
      ["Single serotype advantage of mumps?", "One natural infection or MMR vaccine series induces lifelong immunity."],
    ]
  ),
  makeMicro(
    "mycetoma",
    "Mycetoma ('Madura foot') is a chronic subcutaneous infection with a classic triad: painless woody swelling, multiple discharging sinuses, and pigmented granules (Eumycetoma vs Actinomycetoma).",
    10,
    [
      {
        key: "comparison",
        heading: "Classic Triad & Eumycetoma vs Actinomycetoma",
        md: "**Classic Triad:** (1) Tumefaction (painless woody swelling), (2) **Multiple draining sinuses**, (3) **Discharging granules (grains)** (microcolonies!). Acquired via **thorn-prick trauma** in barefoot farmers.\n\n| Feature | **Eumycetoma (Fungal)** | **Actinomycetoma (Bacterial)** |\n|---|---|---|\n| **Agents** | *Madurella mycetomatis*, *Scedosporium* | ***Nocardia***, *Actinomadura*, *Streptomyces* |\n| **Granule colour** | **Black** (most common!) or white | **White, yellow, or red** (never black!) |\n| **Microscopy** | Broad **septate fungal hyphae (2–5 µm)** | Delicate **filamentous bacteria (<1 µm)** (modified ZN+ for *Nocardia*!) |\n| **Treatment** | **Itraconazole + Surgical debridement** (poor response!) | **Antibiotics** (TMP–SMX + Amikacin/Rifampicin — **curable medically!**) |",
      },
    ],
    {
      stem: "A farmer with painless foot swelling and multiple sinuses discharges BLACK granules containing thick septate hyphae. Most likely diagnosis?",
      explanation: "Black granules with wide (2–5 µm) septate hyphae are characteristic of fungal Eumycetoma (e.g., Madurella mycetomatis).",
      options: ["Actinomycetoma", "Eumycetoma (fungal)", "Chromoblastomycosis", "Sporotrichosis"],
      correctIdx: 1,
    },
    {
      stem: "Why is distinguishing Actinomycetoma from Eumycetoma essential before starting therapy?",
      explanation: "Actinomycetoma responds well to antibacterial regimens (TMP-SMX + amikacin), whereas Eumycetoma requires prolonged antifungals + surgery.",
      options: ["Actinomycetoma requires surgery alone", "Actinomycetoma is bacterial (curable with antibiotics) vs Eumycetoma fungal (itraconazole + surgery)", "No difference in treatment", "Both are viral"],
      correctIdx: 1,
    },
    "Define the classic triad of mycetoma and tabulate the differences between Eumycetoma and Actinomycetoma.",
    "1. Triad (swelling, multiple sinuses, grains) + barefoot thorn-prick history.\n2. Table: organism, granule colour (black vs yellow/white/red), filament width (>2 µm vs <1 µm), Gram/modified ZN/KOH, culture (SDA vs blood agar), treatment (itraconazole+surgery vs TMP-SMX+amikacin).",
    [
      ["Why must grains from mycetoma be washed in saline and crushed before microscopy?", "To remove pus/contaminants and reveal whether filaments are fungal hyphae (>2 µm) or bacterial filaments (<1 µm)."],
      ["Which bacterial agent of actinomycetoma is partially acid-fast on 1% H₂SO₄ stain?", "Nocardia spp."],
    ]
  ),
  makeMicro(
    "opportunistic-infections-of-aids",
    "Opportunistic infections in HIV correlate predictably with declining CD4+ counts: TB/Candidiasis (<500), PJP (<200), Toxoplasma/Cryptococcus (<100), and CMV/MAC (<50).",
    10,
    [
      {
        key: "ladder",
        heading: "CD4-Count Ladder of Key Opportunistic Infections",
        md: "| CD4 Count (cells/µL) | Classic Opportunistic Infections & Tumours |\n|---|---|\n| **Any / <500** | **Tuberculosis (commonest OI in India!)**, oral thrush (*Candida*), herpes zoster, Kaposi sarcoma (HHV-8) |\n| **<200 (AIDS-defining!)** | ***Pneumocystis jirovecii* pneumonia (PJP)**, oesophageal candidiasis, *Histoplasma*, *Cryptosporidium* chronic diarrhoea |\n| **<100** | ***Toxoplasma* encephalitis**, ***Cryptococcal* meningitis**, ***JC virus* (PML)**, bacillary angiomatosis |\n| **<50** | ***Mycobacterium avium* complex (MAC)**, **Cytomegalovirus (CMV retinitis — 'pizza-pie' retina)**, Primary CNS lymphoma |",
      },
    ],
    {
      stem: "Which opportunistic infection is the single MOST common cause of morbidity and mortality among HIV/AIDS patients in India?",
      explanation: "Pulmonary and extrapulmonary Tuberculosis (*M. tuberculosis*) can strike at ANY CD4 count and leads AIDS mortality in India.",
      options: ["Pneumocystis jirovecii", "Tuberculosis (M. tuberculosis)", "CMV retinitis", "MAC"],
      correctIdx: 1,
    },
    {
      stem: "Below which CD4 threshold should daily TMP–SMX prophylaxis for Pneumocystis jirovecii pneumonia (PJP) be initiated?",
      explanation: "PJP prophylaxis with TMP-SMX is mandatory once CD4 falls below 200 cells/µL.",
      options: ["<500/µL", "<350/µL", "<200/µL", "<20/µL"],
      correctIdx: 2,
    },
    "Classify major opportunistic infections of AIDS according to CD4+ T-cell count thresholds, mentioning India's commonest OI and prophylaxis.",
    "CD4 ladder table (<500, <200, <100, <50) covering TB, Candida, PJP, Cryptosporidium, Toxoplasma, Cryptococcus, PML, MAC, CMV retinitis + prophylaxis (TMP-SMX <200, azithromycin <50) & ART restoration.",
    [
      ["Special stain showing 'crushed ping-pong ball' cysts of Pneumocystis jirovecii?", "Grocott–Gomori methenamine silver (GMS) stain on BAL fluid."],
      ["Classic fundoscopic appearance of CMV retinitis at CD4 <50?", "'Pizza-pie' or 'cottage-cheese and ketchup' haemorrhage/necrosis."],
    ]
  ),
  makeMicro(
    "point-of-care-test-rapid-tests",
    "Point-of-Care Tests (POCTs) like Lateral Flow Assays (ICT) deliver rapid, equipment-free bedside diagnosis (malaria, dengue NS1, HIV, hCG, COVID-19 RAT) in 10–20 minutes.",
    8,
    [
      {
        key: "overview",
        heading: "Principles, Examples & Advantages/Limitations",
        md: "**Definition:** Rapid diagnostic tests performed **at or near the patient bedside** with minimal equipment, yielding results in **<30 minutes** to guide immediate care.\n\n- **Core Formats:**\n  1. **Immunochromatographic Tests (ICT / Lateral Flow Assays):** Nitrocellulose strip using colloidal gold–labelled antibodies (**test line + mandatory control line!**).\n  2. **Flow-through / Dot-blot assays** (HIV Tridot), **Latex agglutination**, **Urine dipsticks**.\n- **High-Yield Examples:** **Malaria RDT (HRP-2 for *P. falciparum* + pLDH)**, **Dengue NS1/IgM**, **HIV 1/2 rapid card**, **HBsAg**, **COVID-19 RAT**, **CrAg LFA**, **Urine pregnancy (β-hCG)**.\n- **Rule:** Excellent for **screening/triage**; **confirm critical positive/symptomatic negative results** with ELISA/PCR/microscopy!",
      },
    ],
    {
      stem: "If a lateral-flow rapid diagnostic card shows a coloured TEST line but NO CONTROL line, the result must be interpreted as:",
      explanation: "The internal control line confirms proper capillary flow and reagent integrity; absence renders the entire test INVALID.",
      options: ["Strongly positive", "Invalid — must repeat with a new card", "Weakly negative", "Borderline"],
      correctIdx: 1,
    },
    {
      stem: "Which parasite antigen is targeted by rapid diagnostic tests specifically to detect Plasmodium falciparum?",
      explanation: "Histidine-Rich Protein-2 (HRP-2) is specific to P. falciparum; pLDH/aldolase detects pan-Plasmodium species.",
      options: ["NS1", "HRP-2 (Histidine-Rich Protein-2)", "gp120", "HBsAg"],
      correctIdx: 1,
    },
    "Define Point-of-Care Tests (POCTs), explain the principle of lateral-flow ICT strips, and list four microbiology examples with advantages and limitations.",
    "1. Definition & <30 min turnaround.\n2. ICT principle (sample pad → gold-conjugate pad → nitrocellulose T + C lines).\n3. Examples (Malaria HRP-2, Dengue NS1, HIV, HBsAg, COVID RAT, CrAg).\n4. Pros (rapid, field-ready, no cold chain) vs cons (lower sensitivity, prozone, needs confirmation).",
    [
      ["Why can Malaria HRP-2 RDT remain falsely positive for weeks after successful cure?", "HRP-2 antigen persists in blood for 2–4 weeks after parasites are killed — use microscopy to verify cure!"],
      ["Mandatory check before trusting any rapid ICT result?", "Presence of a distinct Control (C) line + valid expiry date."],
    ]
  ),
  makeMicro(
    "post-transplantation-infections",
    "Infections after solid-organ/HSCT follow a classic 3-phase timeline: <1 month (nosocomial/wound), 1–6 months (opportunistic CMV/PJP/BK/Aspergillus!), and >6 months (community/late viral).",
    8,
    [
      {
        key: "timeline",
        heading: "Three-Phase Post-Transplant Infection Timeline",
        md: "| Window | Immunosuppression State | Key Pathogens |\n|---|---|---|\n| **Phase 1 (<1 month)** | Surgical breach, lines, catheters (prior to peak suppression) | **Nosocomial bacterial:** *Pseudomonas*, MRSA, *Enterococcus*, *Candida*, donor-derived, HSV |\n| **Phase 2 (1–6 months)** | **PEAK immunosuppression!** | **Opportunistic infections:** **CMV (most important!)**, **EBV (PTLD)**, **BK polyomavirus** (renal nephropathy!), **PJP**, *Nocardia*, ***Aspergillus***, *Toxoplasma*, *Listeria* |\n| **Phase 3 (>6 months)** | Reduced stable maintenance | **Community-acquired** (pneumococcus, influenza, UTI), late **CMV/HBV/HCV reactivation**, VZV |",
      },
    ],
    {
      stem: "Which virus is the SINGLE most important opportunistic pathogen causing fever, colitis, pneumonitis, and graft rejection 1–6 months post-transplant?",
      explanation: "Cytomegalovirus (CMV) reactivation/primary transmission peaks during months 1–6 of maximal immunosuppression.",
      options: ["Rotavirus", "Cytomegalovirus (CMV)", "Rhinovirus", "Poliovirus"],
      correctIdx: 1,
    },
    {
      stem: "Late graft dysfunction with 'decoy cells' in urine of a kidney transplant recipient suggests reactivation of:",
      explanation: "BK polyomavirus causes tubulointerstitial nephropathy in renal allografts with viral inclusion-bearing urothelial 'decoy cells'.",
      options: ["JC virus", "BK polyomavirus", "HIV-1", "Rabies virus"],
      correctIdx: 1,
    },
    "Outline the three-phase timeline of post-transplantation infections with key pathogens in each period.",
    "Table covering <1 month (nosocomial/surgical/MRSA/Candida), 1–6 months (peak suppression: CMV, EBV/PTLD, BK virus, PJP, Aspergillus, Nocardia), and >6 months (community/late viral) + prophylaxis (valganciclovir, TMP-SMX).",
    [
      ["Why does EBV reactivation matter clinically in transplant recipients?", "Unchecked B-cell proliferation drives Post-Transplant Lymphoproliferative Disorder (PTLD)."],
      ["First-line prophylactic antiviral against CMV in high-risk transplant recipients?", "Valganciclovir (or ganciclovir)."],
    ]
  ),
  makeMicro(
    "radiation",
    "Ionising radiation (γ-rays, electron beams) achieves cold sterilisation of disposable plastics/syringes via DNA breaks; non-ionising UV light (254 nm) disinfects air/surfaces only.",
    8,
    [
      {
        key: "comparison",
        heading: "Ionising vs Non-Ionising Radiation",
        md: "| Feature | **Ionising Radiation (γ-rays, e-beam)** | **Non-Ionising Radiation (UV rays, 254 nm)** |\n|---|---|---|\n| **Mechanism** | Free radicals + **direct double-strand DNA breaks** | **Pyrimidine (thymine) dimers** blocking replication |\n| **Penetration** | **HIGH** ('**Cold sterilisation**' — penetrates sealed packages!) | **LOW** (surface/air only — stopped by glass/plastic/dust!) |\n| **Uses** | **Disposable syringes, catheters, gloves, sutures, IV sets** | **Biosafety cabinets**, operation theatres, drinking water air ducts |\n| **Biological Indicator** | ***Bacillus pumilus* spores** | — |\n| **Safety** | Requires lead/concrete bunker shielding | Eye/skin burns (cataract/erythema!) |",
      },
    ],
    {
      stem: "Which biological indicator confirms effective Gamma-ray ionising radiation sterilisation?",
      explanation: "Bacillus pumilus spores resist radiation and are the standard biological control for ionising sterilisation.",
      options: ["Bacillus pumilus spores", "Geobacillus stearothermophilus", "E. coli", "Candida albicans"],
      correctIdx: 0,
    },
    {
      stem: "How does UV-C (254 nm) non-ionising radiation kill microorganisms on biosafety cabinet surfaces?",
      explanation: "UV-C induces covalent cross-links between adjacent thymine bases (pyrimidine dimers), blocking DNA replication.",
      options: ["Double-strand oxidation", "Thymine (pyrimidine) dimer formation", "Cell-wall lysis", "Boiling water inside cells"],
      correctIdx: 1,
    },
    "Compare ionising and non-ionising radiation in sterilisation and disinfection, noting mechanisms, uses, limitations, and controls.",
    "Table comparing γ-rays/e-beam (high penetration, cold sterilisation, disposable plastics, *B. pumilus*) vs UV-C 254 nm (thymine dimers, surface/air only, BSC/OT, poor penetration, eye hazard).",
    [
      ["Why is gamma irradiation called 'cold sterilisation'?", "It sterilises heat-labile disposable items completely without any significant temperature rise."],
      ["Why can't UV light sterilise liquids inside glass bottles?", "Ordinary glass absorbs UV-C rays almost completely."],
    ]
  ),
  makeMicro(
    "rt-pcr",
    "Reverse-Transcription PCR (RT-PCR) converts viral RNA to cDNA using reverse transcriptase before amplifying target genes — gold standard for SARS-CoV-2, HIV viral load, HCV, and Influenza.",
    8,
    [
      {
        key: "steps",
        heading: "Principle, Steps & Real-Time Ct Interpretation",
        md: "**Principle:** Standard PCR amplifies **DNA** only. To detect **RNA viruses**, **RT-PCR** adds a preliminary **reverse transcription** step:\n\n1. **RNA Extraction** from sample (e.g., NP swab in VTM / plasma).\n2. **Reverse Transcription:** **Reverse transcriptase** converts single-stranded **RNA → complementary DNA (cDNA)**.\n3. **Cyclic Amplification (30–40 cycles):**\n   - **Denaturation (94–95 °C)** → **Annealing (55–60 °C)** → **Extension (72 °C, *Taq* polymerase)**.\n4. **Real-Time (rRT-PCR) Fluorescent Readout:** Measures **Cycle Threshold (Ct)** — **LOW Ct = HIGH viral load**; **HIGH Ct = LOW viral load**!\n- **Major Uses:** **SARS-CoV-2**, **Influenza A/H1N1**, **HIV RNA viral load**, **HCV RNA**, **Dengue/Chikungunya**, **Rabies (saliva)**.",
      },
    ],
    {
      stem: "What enzyme is uniquely required in the FIRST step of RT-PCR to detect RNA viruses?",
      explanation: "Reverse transcriptase synthesises complementary DNA (cDNA) from an RNA template prior to Taq polymerase amplification.",
      options: ["DNA ligase", "Reverse transcriptase", "Restriction endonuclease", "Catalase"],
      correctIdx: 1,
    },
    {
      stem: "In Real-Time RT-PCR, Sample X has Ct = 17 and Sample Y has Ct = 34. Which statement is true?",
      explanation: "Because fluorescence crosses threshold in fewer exponential cycles, lower Ct reflects a vastly higher starting viral load.",
      options: ["Sample Y has higher viral load", "Sample X has a much higher viral RNA load", "Both have equal loads", "Ct = 17 is always negative"],
      correctIdx: 1,
    },
    "Explain the principle, sequential steps, Ct-value interpretation, and four clinical applications of Real-Time RT-PCR.",
    "1. Purpose (detect/quantify RNA targets).\n2. Steps: RNA extraction → cDNA (reverse transcriptase) → denaturation/annealing/extension (Taq) → fluorescence readout.\n3. Ct value (inverse log relation to viral load).\n4. Uses: COVID-19, HIV viral load, HCV, Influenza, Dengue, Rabies.",
    [
      ["Why is Taq polymerase specifically used inside PCR thermocyclers?", "It is heat-stable (from Thermus aquaticus) and survives repeated 95 °C denaturation cycles."],
      ["Three classic temperature steps of every PCR cycle?", "Denaturation (~95 °C), Annealing (~55–60 °C), Extension (~72 °C)."],
    ]
  ),
  makeMicro(
    "structure-of-antibody-with-diagrams",
    "Basic Y-shaped immunoglobulin monomer has 2 identical Heavy (H) + 2 Light (L) chains joined by disulphide bonds into Fab (antigen-binding) and Fc (effector/complement/placental) regions.",
    10,
    [
      {
        key: "structure",
        heading: "Monomer Architecture & Functional Fragments",
        md: "```text\n     [VL]   [VL]          ← Fab (Variable Antigen-Binding)\n    [CL][VH][VH][CL]\n         \\   /            ← Hinge region (flexible!)\n          ||              ← Inter-chain disulphide bonds\n         [CH2]            ← Complement binding (C1q)\n         [CH3]            ← Fc (Macrophage/FcRn placenta/Mast cell)\n```\n- **4 Polypeptide Chains:** **2 identical Heavy (H)** (`γ, α, μ, δ, ε` — define **isotype!**) + **2 identical Light (L)** (`κ` or `λ`) held by **disulphide bonds**.\n- **Variable domains (VL + VH):** Contain **3 Hypervariable / CDR loops** forming the **paratope** (binds antigen epitope!).\n- **Enzymatic Cleavage:**\n  - **Papain:** Cuts *above* hinge → **2 Fab** (univalent) + **1 Fc** (crystallisable).\n  - **Pepsin:** Cuts *below* hinge → **1 F(ab')₂** (bivalent agglutination!) + degraded Fc peptides.",
      },
    ],
    {
      stem: "Which heavy-chain polypeptide class determines whether an antibody belongs to IgG, IgM, IgA, IgD, or IgE?",
      explanation: "The five heavy-chain constant region types (γ, μ, α, δ, ε) define the five immunoglobulin isotypes.",
      options: ["Light chain (κ or λ)", "Heavy chain constant region (γ, μ, α, δ, ε)", "J-chain", "Secretory component"],
      correctIdx: 1,
    },
    {
      stem: "Enzymatic digestion of an IgG molecule with PEPSIN yields which antigen-binding fragment?",
      explanation: "Pepsin cleaves below the hinge disulphide bonds, generating one bivalent F(ab')₂ fragment and degraded Fc fragments.",
      options: ["Two separate Fab + one Fc", "One bivalent F(ab')₂ fragment", "Pure Fc only", "Four free light chains"],
      correctIdx: 1,
    },
    "Draw/describe the basic structure of an immunoglobulin molecule, explaining Fab vs Fc regions, CDRs, and papain vs pepsin cleavage.",
    "1. Labelled schematic (2 H + 2 L chains, S-S bonds, hinge, Fab, Fc).\n2. Heavy chains define class (G/A/M/D/E); κ/λ light chains.\n3. CDRs/paratope (antigen binding) vs Fc (C1q, FcR phagocytosis, placenta).\n4. Papain (2 Fab + Fc) vs Pepsin (1 F(ab')₂).",
    [
      ["Which two immunoglobulin classes contain an extra CH4 domain instead of a hinge region?", "IgM and IgE."],
      ["Which part of the antibody molecule binds to C1q to trigger complement?", "The CH2 domain of the Fc region (CH3 in IgM)."],
    ]
  ),
  makeMicro(
    "tetanus-patho-clinical-features-lab-d-prevention",
    "Clostridium tetani (terminal drumstick spores) releases tetanospasmin blocking spinal GABA/glycine → trismus, risus sardonicus, opisthotonus; diagnosis is clinical, prevented by TT/Td toxoid.",
    10,
    [
      {
        key: "overview",
        heading: "Pathogenesis, Features, Lab D. & Prevention",
        md: "- **Agent:** ***Clostridium tetani*** (obligate anaerobe; **terminal spherical 'drumstick' spore**).\n- **Pathogenesis:** Soil spores enter deep anaerobic wound → germinate → **tetanospasmin** retrogradely enters spinal cord → cleaves **synaptobrevin** → blocks **GABA & glycine** → **spastic paralysis**!\n- **Clinical Features:** **Trismus (lockjaw)**, **risus sardonicus**, **opisthotonus**, autonomic instability, **clear sensorium**.\n- **Lab Diagnosis:** **Primarily CLINICAL!** (Wound Gram stain shows drumstick bacilli occasionally; **RCM broth** culture supportive only — never delay HTIG!)\n- **Prevention:** **Tetanus toxoid (Pentavalent/DPT/Td)** + clean wound care + **HTIG** for contaminated wounds in unimmunised patients.",
      },
    ],
    {
      stem: "Which anaerobic liquid medium is classically used for enrichment culture of Clostridium tetani from wound tissue?",
      explanation: "Robertson's Cooked Meat (RCM) medium provides a reduced anaerobic environment supporting clostridia (proteolytic blackening/gas).",
      options: ["TCBS agar", "Robertson's Cooked Meat (RCM) medium", "LJ slant", "MacConkey agar"],
      correctIdx: 1,
    },
    {
      stem: "Which prophylaxis is required for a deep dirty wound in a patient with UNKNOWN/zero prior tetanus vaccination history?",
      explanation: "Give BOTH passive protection (HTIG) AND start active vaccination (TT/Td) at separate anatomical sites.",
      options: ["No treatment needed", "Both Tetanus Toxoid (TT/Td) AND HTIG at separate sites", "Oral ampicillin alone", "TT alone after 1 month"],
      correctIdx: 1,
    },
    "Describe the pathogenesis, clinical features, laboratory limitations, and wound prophylaxis guidelines for Tetanus.",
    "1. *C. tetani* drumstick spore + tetanospasmin (synaptobrevin → ↓GABA/glycine).\n2. Trismus, risus sardonicus, opisthotonus, intact sensorium.\n3. Diagnosis is clinical (RCM/Gram stain supportive only).\n4. Prophylaxis: wound toilet + TT/Td + HTIG (table based on clean vs dirty & immunisation status).",
    [
      ["Why doesn't recovering from clinical tetanus confer natural immunity?", "The lethal dose of tetanospasmin is far too tiny to stimulate an antibody response — ALWAYS vaccinate survivors!"],
      ["Key morphological nickname for C. tetani spore?", "'Drumstick' or 'tennis-racket' terminal round spore."],
    ]
  ),
  makeMicro(
    "toxoplasma-encephalitis-life-cycle-te-lab-d",
    "Toxoplasma gondii (cat definitive host) forms latent brain bradyzoite cysts that reactivate at CD4 <100/µL → multiple ring-enhancing lesions; diagnosed by MRI + IgG + CSF PCR.",
    10,
    [
      {
        key: "overview",
        heading: "Life Cycle, Toxoplasma Encephalitis & Lab Diagnosis",
        md: "- **Life Cycle:** **Cat (definitive host)** sheds **oocysts** → ingested by humans/rodents/livestock → **tachyzoites** (rapidly dividing acute phase) → encyst into dormant **bradyzoites** inside brain/muscle (**intermediate host = human**; also undercooked meat cysts!).\n- **Toxoplasma Encephalitis (TE):** Reactivation in **AIDS (CD4 <100/µL)** → fever, headache, focal deficits, seizures; **multiple ring-enhancing basal ganglia lesions** on MRI.\n- **Lab Diagnosis:** MRI + response to empiric therapy, **serum IgG** (almost always +), **CSF PCR**, biopsy (if refractory: tachyzoites/bradyzoites, exclude primary CNS lymphoma!).\n- **Treatment:** **Pyrimethamine + Sulfadiazine + Folinic acid (leucovorin)**.",
      },
    ],
    {
      stem: "Which dormant tissue stage of Toxoplasma gondii persists inside host brain and muscle for decades and reactivates in AIDS?",
      explanation: "Slowly dividing bradyzoites survive inside tissue cysts and rupture to cause encephalitis when CD4 drops below 100/µL.",
      options: ["Oocyst", "Bradyzoite (tissue cyst)", "Sporozoite", "Microfilaria"],
      correctIdx: 1,
    },
    {
      stem: "Which laboratory finding strongly argues AGAINST Toxoplasma encephalitis in an HIV patient with brain lesions?",
      explanation: "TE is overwhelmingly a reactivation disease; a negative baseline serum anti-Toxoplasma IgG makes TE very unlikely.",
      options: ["CD4 <100/µL", "Negative serum anti-Toxoplasma IgG", "Headache and fever", "Prior cat exposure"],
      correctIdx: 1,
    },
    "Describe the life cycle of Toxoplasma gondii, clinical features and lab diagnosis of Toxoplasma encephalitis, and its treatment.",
    "1. Life cycle (cat definitive/oocysts, human intermediate, tachyzoites vs bradyzoites, modes of infection).\n2. TE in HIV (CD4 <100, focal deficits, multiple ring-enhancing basal ganglia lesions).\n3. Lab: MRI, serum IgG, CSF PCR, biopsy.\n4. Rx: pyrimethamine + sulfadiazine + leucovorin; TMP-SMX prophylaxis.",
    [
      ["Three ways humans acquire Toxoplasma gondii?", "Ingesting cat-stool oocysts, eating undercooked meat containing bradyzoite cysts, and vertical transplacental transmission."],
      ["Diagnostic triad of rapidly dividing acute form vs latent form?", "Tachyzoite (acute, crescentic) vs Bradyzoite (chronic, latent tissue cyst)."],
    ]
  ),
  makeMicro(
    "viral-cell-line-culture",
    "Viral cell lines fall into Primary (monkey kidney, limited passages), Diploid (WI-38/MRC-5, ~50 passages), and Continuous (HeLa/Vero/HEp-2, immortal) — detected by CPE or haemadsorption.",
    10,
    [
      {
        key: "types",
        heading: "3 Types of Cell Lines & Viral Growth Detection",
        md: "| Cell Line | Origin & Lifespan | Classic Examples |\n|---|---|---|\n| **Primary** | Fresh normal tissue; **5–10 passages** only | **Primary Monkey Kidney (PMK)**, Chick Embryo Fibroblast |\n| **Diploid (Semi-continuous)** | Normal human foetal; **~50 passages** (**diploid karyotype!** — safe for vaccines!) | **WI-38, MRC-5** (human embryonic lung — rabies/polio/VZV!) |\n| **Continuous (Heteroploid)** | Tumour/transformed; **infinite passages** (**immortal!** — NOT for live vaccines!) | **HeLa** (cervical ca), **HEp-2** (RSV!), **Vero** (monkey kidney), **MDCK** (influenza!), **McCoy** (*Chlamydia*) |\n\n**Detection of Viral Growth:** **Cytopathic Effect (CPE)** (rounding, syncytia, lysis), **haemadsorption** (influenza/parainfluenza), **interference**, immunofluorescence, PCR.",
      },
    ],
    {
      stem: "Which type of cell line retains a normal karyotype for ~50 passages and is therefore preferred for human viral vaccine production?",
      explanation: "Human diploid fibroblast strains (WI-38, MRC-5) are non-tumorigenic and ideal for producing safe human vaccines.",
      options: ["HeLa continuous line", "Human diploid cell line (WI-38 / MRC-5)", "HEp-2 tumour line", "Primary bacterial lawn"],
      correctIdx: 1,
    },
    {
      stem: "Syncytium (multinucleated giant cell) formation observed inside infected cell cultures is an example of:",
      explanation: "Cytopathic Effects (CPE) are visible structural degenerative changes in cultured host cells caused by replicating viruses.",
      options: ["Haemagglutination inhibition", "Cytopathic Effect (CPE)", "Satellitism", "Nagler reaction"],
      correctIdx: 1,
    },
    "Classify cell lines used for viral isolation with examples, and list four methods used to detect viral replication in cell culture.",
    "1. Table: Primary (PMK, 5–10), Diploid (WI-38/MRC-5, ~50, vaccine-safe), Continuous (HeLa, HEp-2, Vero, MDCK, McCoy, immortal).\n2. Detection: CPE (syncytia, rounding, lysis), haemadsorption, interference, immunofluorescence/ELISA, nucleic acid.",
    [
      ["Which continuous cell line is classically preferred for RSV isolation vs Influenza?", "RSV: HEp-2 (syncytia!). Influenza: MDCK (or embryonated egg amniotic cavity)."],
      ["Why are viruses unable to grow on standard nutrient agar or blood agar?", "They are obligate intracellular parasites lacking ribosomes and independent metabolic machinery."],
    ]
  ),
];
