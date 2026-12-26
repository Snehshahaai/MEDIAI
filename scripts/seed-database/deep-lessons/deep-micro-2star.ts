import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_MICROBIOLOGY_2STAR: DeepTopicUpgrade[] = [
  {
    slug: "classification-of-fungi-morphological",
    estimatedMinutes: 20,
    summary: "2★ Mycology essay classifying Fungi morphologically into 4 groups (Yeasts, Yeast-like, Moulds, Dimorphic) with signature human examples.",
    sections: [
      {
        heading: "1. Four Morphological Groups of Fungi",
        contentMd:
          "1. **Yeasts** (round/oval unicellular, budding): ***Cryptococcus neoformans***!\n2. **Yeast-Like** (budding + **pseudohyphae**): ***Candida albicans***!\n3. **Moulds (Filamentous)** (branching hyphae/mycelium): ***Aspergillus*, *Mucor*, *Rhizopus*, Dermatophytes**!\n4. **Dimorphic Fungi** *(**Mould in the COLD [25 °C], Yeast in the BEAST [37 °C]!**)*: ***Histoplasma*, *Blastomyces*, *Coccidioides*, *Paracoccidioides*, *Sporothrix*, *Talaromyces (Penicillium) marneffei***!",
      },
    ],
  },
  {
    slug: "innate-v-s-acquired-immunity",
    estimatedMinutes: 20,
    summary: "2★ Immunology comparison table contrasting Innate (non-specific, immediate, NO memory, TLRs/PMNs/NK) vs Acquired (specific, lag, memory, B/T cells/Abs).",
    sections: [
      {
        heading: "1. Innate vs Acquired Immunity Table",
        contentMd:
          "| Feature | Innate Immunity | Acquired (Adaptive) Immunity |\n| :--- | :--- | :--- |\n| **Onset & Prior Exposure** | **Immediate (0–4 hrs)**; no prior needed | **Slow (days)** on 1°; fast on 2° |\n| **Specificity** | Broad PAMPs (**TLRs**) | **Highly antigen-specific** (BCR/TCR!) |\n| **Immunological Memory** | **ABSENT** | **YES (lifelong memory B/T cells!)** |\n| **Key Cells / Molecules** | Skin, PMNs, macrophages, **NK cells**, **Complement**, lysozyme | **B-cells (IgG/M/A/E/D)**, **CD4+/CD8+ T-cells** |",
      },
    ],
  },
  {
    slug: "point-of-care-test-rapid-tests",
    estimatedMinutes: 20,
    summary: "2★ Immunology essay on Point-of-Care / Lateral Flow Immunochromatography Tests (ICT): capillary strip principle, control/test lines, pros/cons, and MBBS examples.",
    sections: [
      {
        heading: "1. Principle & Clinical Examples",
        contentMd:
          "Bedside **Lateral Flow Assay (Immunochromatography)** delivering results in **10–20 min** without complex lab equipment! Gold-labelled antibodies bind sample Ag/Ab → migrate by capillary action across **Test (T)** & mandatory **Control (C)** lines (**invalid if C-line missing!**).\n- **Examples:** **Malaria RDT (HRP-2/pLDH)**, **Dengue NS1/IgM**, **HIV/HBsAg/HCV rapid cards**, **COVID-19 RAT**, **Urine pregnancy β-hCG**, **Cryptococcal CRAG LFA**!",
      },
    ],
  },
  {
    slug: "infective-endocarditis-agents-duke-s-criteria",
    estimatedMinutes: 25,
    summary: "2★ CVS Microbiology essay on Infective Endocarditis: #1 acute vs subacute vs prosthetic/IVDU agents, Modified Duke's Criteria, and 3-set blood culture rule.",
    sections: [
      {
        heading: "1. Agents & Modified Duke's Criteria",
        contentMd:
          "- **Acute (normal valve):** ***Staphylococcus aureus*** (**#1 overall + IVDU tricuspid!**).\n- **Subacute (damaged/RHD valve):** ***Viridans streptococci*** (*post-dental!*).\n- **Prosthetic valve:** *S. epidermidis* (<12 mo), *S. aureus*/Viridans (>12 mo). **CRC link:** ***S. gallolyticus (bovis)***! **Culture-negative:** HACEK, *Coxiella*, *Bartonella*.\n- **Modified Duke's Definite IE:** **2 Major** (positive **blood cultures** [3 sets, 3 sites, 1 hr apart **BEFORE antibiotics!**] + **echo vegetation/abscess**) OR **1 Major + 3 Minor** OR **5 Minor**!",
      },
    ],
  },
  {
    slug: "rt-pcr",
    estimatedMinutes: 20,
    summary: "2★ General Microbiology essay on Real-Time RT-PCR: RNA→cDNA reverse transcription, TaqMan/SYBR fluorescence, Ct value inverse load relationship, and key uses.",
    sections: [
      {
        heading: "1. Principle, Ct Value & Applications",
        contentMd:
          "Converts **viral RNA → complementary DNA (cDNA)** via **Reverse Transcriptase**, then amplifies exponentially (**Denaturation → Annealing → Extension**) while **TaqMan fluorescent probes** monitor product in **real time**!\n- **Ct (Cycle Threshold) Value:** **LOWER Ct = HIGHER viral load!** (e.g., Ct 16 = heavy load; Ct 34 = low load!).\n- **Key Uses:** **SARS-CoV-2**, **HIV / HCV viral load**, **Influenza H1N1**, **Dengue/Chikungunya**, **Rabies**, **CBNAAT/GeneXpert (TB + Rifampicin *rpoB*)**!",
      },
    ],
  },
  {
    slug: "classification-of-transplants",
    estimatedMinutes: 15,
    summary: "2★ Immunology short note defining Autograft, Isograft (Syngeneic), Allograft (Homograft), and Xenograft with rejection risk.",
    sections: [
      {
        heading: "1. Four Graft Types Table",
        contentMd:
          "- **Autograft:** Same individual (skin/saphenous vein!) — **NO rejection**.\n- **Isograft (Syngeneic):** Genetically **identical twin** — **NO rejection**.\n- **Allograft (Homograft):** Same species, **different donor** (*most clinical transplants!*) — **needs HLA match + immunosuppression**.\n- **Xenograft:** **Different species** (porcine heart valve!) — **hyperacute rejection** unless fixed/engineered!",
      },
    ],
  },
  {
    slug: "fluorescence-microscope",
    estimatedMinutes: 20,
    summary: "2★ General Microbiology essay on Fluorescence Microscopy: UV/blue excitation + fluorochrome principle, Auramine-Rhodamine TB screening, and FITC immunofluorescence.",
    sections: [
      {
        heading: "1. Principle & Major Diagnostic Uses",
        contentMd:
          "Shorter-wavelength **UV / blue light** excites **fluorochrome dyes**, emitting **longer-wavelength visible light** against a dark background (high contrast + sensitivity!).\n- **Uses:** **Auramine-Rhodamine (LED-FM)** for rapid **TB sputum AFB screening** (bright yellow-green bacilli!), **Acridine Orange (QBC malaria)**, **FTA-ABS / ANA / DFA (Rabies!)**!",
      },
    ],
  },
  {
    slug: "igg-igm-iga",
    estimatedMinutes: 25,
    summary: "2★ Immunology comparison table of IgG (placenta, secondary!), IgM (pentamer, primary/acute!), and IgA (dimeric secretory mucosal!).",
    sections: [
      {
        heading: "1. IgG vs IgM vs IgA Comparison Table",
        contentMd:
          "| Property | IgG | IgM | IgA |\n| :--- | :--- | :--- | :--- |\n| **Structure** | **Monomer** (4 subclasses) | **Pentamer (J-chain — 10 sites!)** | **Dimer (secretory component!)** |\n| **Serum % / Role** | **~75–80% (highest!)**, **secondary response**, **opsonin** | **First in PRIMARY / acute!** | **#1 in MUCOSAL secretions (tears, milk, gut!)** |\n| **Crosses Placenta?** | **YES (only Ig — passive fetal!)** | No (↑ in newborn = **congenital infection!**) | No (breast milk **colostrum!**) |\n| **Complement Fixation** | **Strong (IgG3>1>2)** | **STRONGEST (single pentamer!)** | Alternate pathway only |",
      },
    ],
  },
  {
    slug: "viral-cell-line-culture",
    estimatedMinutes: 20,
    summary: "2★ Virology essay classifying the 3 Tissue Cell Lines (Primary, Diploid/Semi-continuous, Continuous Malignant — HeLa/Vero/HEp-2) and Cytopathic Effects (CPE).",
    sections: [
      {
        heading: "1. Three Cell Line Types & Classic Examples",
        contentMd:
          "1. **Primary Cell Lines** (*5–10 passages only!*): **Monkey kidney**, human amnion, chick embryo (influenza, polio).\n2. **Diploid / Semi-Continuous** (*~50 passages — Hayflick limit!*): **WI-38, MRC-5** (human lung fibroblasts — **CMV, rabies vaccine!**).\n3. **Continuous (Immortal / Cancer!)** (*infinite passages!*): **HeLa** (cervical Ca), **HEp-2** (RSV), **Vero** (African green monkey — **rabies/COVID!**), **MDCK** (influenza!).\n- **Growth Detection:** **CPE** (syncytia, rounding, inclusion bodies!), **haemadsorption**, immunofluorescence!",
      },
    ],
  },
  {
    slug: "structure-of-antibody-with-diagrams",
    estimatedMinutes: 25,
    summary: "2★ Immunology essay detailing Immunoglobulin (Y-shaped H₂L₂) structure: Fab vs Fc fragments, hinge/disulfide bonds, CDR hypervariable loops, and papain vs pepsin cleavage.",
    sections: [
      {
        heading: "1. Core Structure & Enzymatic Cleavage",
        contentMd:
          "Y-shaped glycoprotein of **2 identical Heavy (H) chains** (determines **class**: γ, µ, α, ε, δ) + **2 identical Light (L) chains (κ or λ)** linked by **disulfide bonds**!\n- **Variable Regions (V_H + V_L):** Contain **3 CDR hypervariable loops** = **antigen-binding site (Paratope)**!\n- **Constant Fc Region:** Mediates **complement fixation, macrophage opsonisation, mast cell binding, placental transfer**.\n- **Papain Cleavage (above hinge):** **2 Fab + 1 Fc**! **Pepsin Cleavage (below hinge):** **1 F(ab')₂ + degraded Fc!**",
      },
    ],
  },
  {
    slug: "dengue-case",
    estimatedMinutes: 20,
    summary: "2★ Clinical Case guide for Dengue Fever: retro-orbital pain, rising Hct + falling platelets, Day 1–5 NS1 vs Day 5+ IgM, and warning-sign fluids.",
    sections: [
      {
        heading: "1. Case Presentation & Diagnostic Steps",
        contentMd:
          "**Vignette:** 22yo student with 4-day high fever, **retro-orbital pain, myalgia, petechiae, platelet 55,000, rising Hct**.\n- **Labs:** Days 1–5 → **NS1 Ag ELISA / RT-PCR**; Day 5+ → **IgM/IgG MAC-ELISA** (**IgM:IgG <1.2 = Secondary dengue → watch for DSS/plasma leakage!**). Supportive fluids; **AVOID NSAIDs/Aspirin (bleeding risk!)**.",
      },
    ],
  },
  {
    slug: "arf-case",
    estimatedMinutes: 20,
    summary: "2★ Clinical Case guide for Acute Rheumatic Fever: child 2–3 wks post-sore throat, migratory polyarthritis + murmur, Revised Jones + ASO, and Benzathine Penicillin.",
    sections: [
      {
        heading: "1. Case Workflow",
        contentMd:
          "**Vignette:** 10yo child with **flitting migratory polyarthritis + holosystolic MR murmur + fever** 3 weeks after **untreated sore throat**.\n- **Confirm:** **Revised Jones Criteria** (2 Major or 1 Major + 2 Minor) + **↑ ASO / Anti-DNase B** + **ECG (↑ PR!)** + **Echo**. Treat inflammation + **IM Benzathine Penicillin secondary prophylaxis!**",
      },
    ],
  },
  {
    slug: "hot-air-oven",
    estimatedMinutes: 20,
    summary: "2★ Sterilisation essay on Hot Air Oven (Dry Heat): oxidative denaturation, 160 °C × 2 hr cycle, items (glassware/oils/powders!), and Bacillus atrophaeus control.",
    sections: [
      {
        heading: "1. Parameters, Suitable Items & Biological Control",
        contentMd:
          "**Principle:** Dry heat destroys microbes by **protein oxidation & charring**.\n- **Cycle:** **160 °C for 2 hrs** (or **170 °C × 1 hr** / 180 °C × 30 min). **Ideal For:** **Glassware (dry), forceps/scissors, LIQUID PARAFFIN, OILS, WAXES, POWDERS (talc)** *(cannot autoclave oils/powders!)*. **Avoid:** plastics, rubber, cotton linen!\n- **Biological Control:** ***Bacillus atrophaeus (subtilis var. niger)* spores!** (Chemical: **Browne's tube green spot**).",
      },
    ],
  },
  {
    slug: "classification-of-sterilisation-disinfectants",
    estimatedMinutes: 25,
    summary: "2★ HAI essay classifying Physical vs Chemical Sterilisation and High/Intermediate/Low-Level Disinfectants (Spaulding framework).",
    sections: [
      {
        heading: "1. Physical / Chemical Methods & Disinfectant Levels",
        contentMd:
          "- **Physical Sterilisation:** Moist heat (**Autoclave 121 °C**), Dry heat (**Hot Air Oven 160 °C**), **Ionising Radiation** (γ-rays — disposable plastics!), **Filtration** (0.22 µm — heat-labile vaccines/sera!).\n- **Chemical Sterilants / Gas:** **EtO**, **H₂O₂ Plasma**, **2% Glutaraldehyde** (10 hr sterilant; **20 min HLD for endoscopes!**).\n- **Disinfectant Levels:** **High-Level (HLD):** 2% glutaraldehyde, OPA, peracetic acid. **Intermediate:** 70% alcohol, **1% NaOCl**, phenolics. **Low-Level:** Quaternary ammonium compounds (QACs)!",
      },
    ],
  },
  {
    slug: "radiation",
    estimatedMinutes: 15,
    summary: "2★ Sterilisation short essay comparing Ionising (γ-rays/X-rays — cold sterilisation, B. pumilus!) vs Non-ionising (UV 260 nm — surface/air!).",
    sections: [
      {
        heading: "1. Ionising vs Non-Ionising Radiation",
        contentMd:
          "- **Ionising (γ-rays from Cobalt-60, X-rays):** **True 'cold sterilisation'** (high penetration — **disposable syringes, catheters, sutures, bone grafts!**). **Biological control:** ***Bacillus pumilus* spores!**\n- **Non-Ionising (UV 254–260 nm):** Low penetration → forms **thymine dimers** in DNA → **surface/biosafety cabinet/air disinfection only** *(NOT true sterilisation!)*.",
      },
    ],
  },
  {
    slug: "hookworm-case",
    estimatedMinutes: 15,
    summary: "2★ Clinical Case guide for Hookworm Anaemia: barefoot farmer, pallor/koilonychia, eosinophilia, low ferritin, non-bile-stained 4-blastomere egg, Albendazole + iron.",
    sections: [
      {
        heading: "1. Case Reasoning",
        contentMd:
          "**Vignette:** Rural barefoot farmer with severe fatigue, **microcytic hypochromic anaemia (Hb 6.2, ferritin ↓↓)**, and **eosinophilia**. Stool saline mount reveals **colourless oval eggs with clear space & 4 blastomeres** → ***Ancylostoma / Necator***. Treat w/ **Albendazole + oral ferrous sulfate + footwear counselling!**",
      },
    ],
  },
  {
    slug: "cholera-case",
    estimatedMinutes: 15,
    summary: "2★ Clinical Case guide for Cholera: sudden painless profuse rice-water diarrhoea, severe dehydration, darting motility, TCBS yellow colonies, IV Ringer's Lactate!",
    sections: [
      {
        heading: "1. Case Reasoning",
        contentMd:
          "**Vignette:** Outbreak patient with **sudden effortless profuse 'rice-water' stools, vomiting, sunken eyes, absent pulse**. Lab: **darting motility**, **APW → TCBS shiny yellow colonies, string test+**. **First priority:** Immediate **IV Ringer's Lactate** (or WHO ORS) + **Doxycycline / Azithromycin**!",
      },
    ],
  },
  {
    slug: "acute-bacterial-conjunctivitis",
    estimatedMinutes: 15,
    summary: "2★ Miscellaneous essay on Acute Bacterial Conjunctivitis: S. aureus/S. pneumoniae/H. influenzae, purulent sticky discharge, conjunctival swab Gram/culture, topical antibiotic.",
    sections: [
      {
        heading: "1. Agents & Lab Diagnosis",
        contentMd:
          "Causes **'pink eye'** with **mucopurulent discharge & morning glued eyelids** (spares vision/cornea!). Commonest agents: ***S. aureus, S. pneumoniae, H. influenzae*** (*hyperacute purulent: **N. gonorrhoeae**!*). Diagnose via **conjunctival swab** → Gram stain + Blood/Chocolate agar culture. Topical broad-spectrum antibiotic drops!",
      },
    ],
  },
  {
    slug: "congenital-toxoplasmosis",
    estimatedMinutes: 20,
    summary: "2★ TORCH Parasitology essay on Congenital Toxoplasmosis: classic Sabin triad (Chorioretinitis, Hydrocephalus, Intracranial calcifications!), IgM/avidity, Spiramycin vs Pyrimethamine.",
    sections: [
      {
        heading: "1. Classic Triad & Diagnosis",
        contentMd:
          "Transplacental ***Toxoplasma gondii*** (cat faeces oocysts / undercooked meat cysts!). **Classic Sabin Triad:** (1) **Chorioretinitis**, (2) **Hydrocephalus**, (3) **Diffuse intracranial calcifications** *(vs CMV: periventricular calcifications!)*. Diagnose: **IgM / low IgG avidity** + amniotic fluid **PCR**! **Prevention:** **Spiramycin** (maternal infection); **Pyrimethamine + Sulfadiazine + Folinic acid** (fetal!).",
      },
    ],
  },
  {
    slug: "bacterial-keratitis",
    estimatedMinutes: 15,
    summary: "2★ Miscellaneous essay on Bacterial Keratitis (Corneal Ulcer): contact-lens Pseudomonas risk, hypopyon, corneal scraping, urgent fortified topical antibiotics.",
    sections: [
      {
        heading: "1. Agents & Lab Diagnosis",
        contentMd:
          "**Ophthalmic emergency** causing painful red eye, photophobia, **decreased vision, corneal opacity + hypopyon**! Agents: ***Pseudomonas aeruginosa*** (**#1 contact lens!**), ***S. pneumoniae*** (*ulcus serpens!*), ***S. aureus***. Diagnose by **slit-lamp corneal scraping** → Gram/KOH + Blood/Chocolate/SDA culture!",
      },
    ],
  },
  {
    slug: "chlamydial-conjunctivitis",
    estimatedMinutes: 15,
    summary: "2★ Miscellaneous essay on Chlamydia trachomatis eye disease: Serovars A–C (Trachoma — SAFE strategy!) vs D–K (Inclusion conjunctivitis), HP inclusion bodies, Azithromycin.",
    sections: [
      {
        heading: "1. Serovars, Bodies & SAFE Control",
        contentMd:
          "***Chlamydia trachomatis*** (**obligate intracellular**!): **Serovars A, B, C** → **Trachoma** (chronic follicular conjunctivitis, **pannus, trichiasis, blindness!** — **WHO SAFE strategy!**); **Serovars D–K** → **adult/neonatal inclusion conjunctivitis**! Giemsa shows **basophilic intracytoplasmic Halberstaedter-Prowazek (HP) inclusion bodies**; **NAAT/PCR** gold standard! **Treatment:** Single-dose **Azithromycin**!",
      },
    ],
  },
  {
    slug: "leprosy-classification-complication-lab-d",
    estimatedMinutes: 25,
    summary: "2★ Skin Bacteriology essay on Mycobacterium leprae: Ridley-Jopling + WHO PB/MB, slit-skin smear (5% H₂SO₄ ZN!), Morphological/Bacterial Index, and Lepra reactions.",
    sections: [
      {
        heading: "1. Lab Diagnosis & Lepra Reactions",
        contentMd:
          "**NON-culturable on artificial media!** *(Grow in **armadillo / mouse foot-pad**!)*.\n- **Slit-Skin Smear (Earlobe/Lesion):** **Modified ZN stain using *5% H₂SO₄*** (less acid-fast than *M. tb*!) → **pink beaded AFB in 'globi'!** Report **Bacterial Index (BI)** & **Morphological Index (MI — viability!)**.\n- **Lepra Reactions:** **Type 1 (Reversal — Type IV CMI!):** Inflamed plaques/neuritis → **Prednisolone!** · **Type 2 (ENL — Type III immune complex!):** Tender red nodules, fever, iritis → **Prednisolone / Thalidomide / Clofazimine!**",
      },
    ],
  },
  {
    slug: "laboratory-acquired-infections",
    estimatedMinutes: 15,
    summary: "2★ Annexures note listing common Laboratory-Acquired Infections (Brucella, M. tuberculosis, HBV/HIV, Salmonella, Francisella) and Biosafety Level (BSL 1–4) precautions.",
    sections: [
      {
        heading: "1. High-Risk Agents & Biosafety Levels",
        contentMd:
          "Most occur via **aerosols (centrifuges/pipetting!), sharps, or splashes**! **Top LAIs:** ***Brucella*** (#1 bacterial!), ***M. tuberculosis***, ***HBV / HIV / HCV***, ***Salmonella***, ***Shigella***, ***Coccidioides***. Prevent using **Biosafety Cabinets (Class II for BSL-2/3!)**, sealed centrifuge rotors, PPE, vaccination (HBV), and **no mouth-pipetting**!",
      },
    ],
  },
  {
    slug: "opportunistic-infections-of-aids",
    estimatedMinutes: 20,
    summary: "2★ Annexures high-yield table linking AIDS Opportunistic Infections strictly to CD4 count cut-offs (<500, <200, <100, <50).",
    sections: [
      {
        heading: "1. CD4-Stratified OI Table",
        contentMd:
          "- **CD4 <500:** Pulmonary **TB**, oral candidiasis (thrush), Herpes zoster, Kaposi sarcoma.\n- **CD4 <200:** ***Pneumocystis jirovecii* pneumonia (PJP — ground-glass, GMS!)**, oesophageal *Candida*, extrapulmonary TB.\n- **CD4 <100:** ***Toxoplasma* encephalitis (multiple ring lesions!)**, ***Cryptococcus* meningitis (India ink!)**, *Cryptosporidium*.\n- **CD4 <50:** **CMV retinitis ('pizza-pie' retina!)**, ***Mycobacterium avium* complex (MAC)**, **PML (JC virus)**!",
      },
    ],
  },
  {
    slug: "post-transplantation-infections",
    estimatedMinutes: 15,
    summary: "2★ Annexures timeline of Post-Transplant Infections: <1 mo (nosocomial/wound), 1–6 mo (opportunistic CMV/PJP/BK/Aspergillus!), >6 mo (community!).",
    sections: [
      {
        heading: "1. Three-Phase Post-Transplant Timeline",
        contentMd:
          "1. **Month 1 (Surgical / Nosocomial):** MRSA, *Pseudomonas*, *Candida*, UTI, VAP, C. difficile.\n2. **Months 1–6 (Peak Immunosuppression — Opportunistic!):** **CMV (#1 viral!)**, **EBV (PTLD)**, **BK polyomavirus** (nephropathy), **PJP, *Aspergillus*, *Toxoplasma*, *Nocardia*, *Listeria*, TB**!\n3. **>6 Months (Community):** Influenza, *S. pneumoniae*, VZV, late fungi.",
      },
    ],
  },
  {
    slug: "measles-clinical-features-complications-lab-d-prevention",
    estimatedMinutes: 25,
    summary: "2★ Virology essay on Measles (Paramyxovirus): 3 C's + Koplik spots, cephalocaudal rash, giant-cell Warthin-Finkeldey histology, SSPE late complication, and MMR/Vitamin A.",
    sections: [
      {
        heading: "1. Features, Complications & Lab Diagnosis",
        contentMd:
          "Enveloped **−ssRNA** (*Paramyxoviridae*). **Prodrome:** **3 C's (Cough, Coryza, Conjunctivitis)** + **pathognomonic KOPLIK SPOTS** (bluish-white grains opposite **upper 2nd molars!**) → **maculopapular rash behind ears spreading downwards!**\n- **Complications:** **Pneumonia (#1 fatal!)**, otitis media, **diarrhoea/Vit A blindness**, **ADEM**, and **SSPE (Subacute Sclerosing Panencephalitis — fatal 7–10 yrs later!)**.\n- **Lab ID:** **Warthin-Finkeldey multinucleated giant cells**, **Measles IgM ELISA**, RT-PCR! **Prevent:** **MR/MMR live vaccine** + **Vitamin A supplementation!**",
      },
    ],
  },
  {
    slug: "herpes-simplex-viruses-types-patho-lab-d",
    estimatedMinutes: 25,
    summary: "2★ Virology essay comparing HSV-1 (above waist, temporal lobe encephalitis!) vs HSV-2 (genital, neonatal!), latency, Tzanck smear (Cowdry A), PCR, and Acyclovir.",
    sections: [
      {
        heading: "1. HSV-1 vs HSV-2, Latency & Diagnosis",
        contentMd:
          "- **HSV-1:** **Above waist** (gingivostomatitis, cold sores, **dendritic corneal ulcer**, **#1 sporadic temporal-lobe encephalitis!**) — latent in **trigeminal ganglion**!\n- **HSV-2:** **Below waist** (**painful grouped genital vesicles/ulcers**, **neonatal herpes**, aseptic meningitis!) — latent in **sacral ganglion**!\n- **Lab ID:** **CSF/Swab PCR (GOLD STANDARD!)**; **Tzanck smear** (**multinucleated giant cells + Cowdry Type A intranuclear inclusions!**); DFA. **Drug:** **Acyclovir / Valacyclovir** (viral thymidine kinase!).",
      },
    ],
  },
  {
    slug: "mycetoma",
    estimatedMinutes: 20,
    summary: "2★ Mycology essay comparing Eumycetoma (fungi — black/pale thick hyphae, Itraconazole + surgery) vs Actinomycetoma (bacteria — delicate filaments, Cotrimoxazole/Amikacin!).",
    sections: [
      {
        heading: "1. Classic Triad & Eumycetoma vs Actinomycetoma",
        contentMd:
          "**Madura Foot Triad:** **Painless swelling + multiple draining sinuses + discharge of coloured 'GRAINS'!**\n| Feature | Eumycetoma (Fungal!) | Actinomycetoma (Bacterial!) |\n| :--- | :--- | :--- |\n| **Agents** | ***Madurella mycetomatis*** (**black grains!**) | ***Nocardia, Actinomadura, Streptomyces*** (white/yellow/red!) |\n| **Filaments** | **Broad septate hyphae** | **Thin filamentous Gram+ rods** |\n| **Treatment** | **Itraconazole + surgical excision** | **High cure w/ Cotrimoxazole + Amikacin!** |",
      },
    ],
  },
  {
    slug: "mumps",
    estimatedMinutes: 15,
    summary: "2★ Virology short essay on Mumps (Paramyxovirus): painful bilateral parotitis, complications (orchitis, meningitis, pancreatitis!), IgM/RT-PCR, and MMR prevention.",
    sections: [
      {
        heading: "1. Features, Complications & Diagnosis",
        contentMd:
          "**Enveloped −ssRNA** (*Paramyxoviridae*). **Presentation:** **Painful bilateral/unilateral parotitis** (raises earlobe, earache on chewing!). **Complications:** **Orchitis** (post-pubertal males — sterility rare!), **aseptic meningitis (#1 extrasalivary!)**, **pancreatitis** (↑ amylase!), oophoritis, sensorineural deafness. **Lab:** **Mumps IgM / buccal swab RT-PCR**! **Prevent:** **MMR vaccine!**",
      },
    ],
  },
  {
    slug: "tuberculosis-patho-clinical-features-lab-d-mdr-tb-rntcp-bcg-vaccine",
    estimatedMinutes: 35,
    summary: "2★ Respiratory Bacteriology essay on Mycobacterium tuberculosis: cord factor, Ghon complex, ZN/LED-FM, LJ culture, CBNAAT (GeneXpert rpoB), NTEP/MDR-TB, and BCG.",
    sections: [
      {
        heading: "1. Pathogenesis & Complete Lab Diagnosis",
        contentMd:
          "**Obligate aerobe, acid-fast bacillus** (mycolic acid cell wall!). **Virulence:** **Cord factor (trehalose dimycolate — serpentine cords!)**, sulfatides (stop phagolysosome fusion!). **Primary Ghon focus + hilar node = Ghon complex** → caseous granuloma!\n- **Microscopy:** **ZN stain (20% H₂SO₄ — pink beaded bacilli!)**; **Auramine-Rhodamine LED-FM** (rapid screening!).\n- **Culture:** **LJ (Lowenstein-Jensen) solid** (**rough, tough, buff** — 2–6 wks!); **MGIT liquid** (faster 1–2 wks!).\n- **Molecular (NTEP 1st-Line!):** **CBNAAT / GeneXpert** (**MTB + Rifampicin *rpoB* resistance in 2 hrs!**); Truenat; LPA (INH + R!).\n- **Vaccine:** **BCG (live attenuated *M. bovis* — birth intradermal!)** — prevents severe childhood **TB meningitis & miliary TB**!",
      },
    ],
  },
  {
    slug: "toxoplasma-encephalitis-life-cycle-te-lab-d",
    estimatedMinutes: 20,
    summary: "2★ CNS Parasitology essay on Toxoplasma gondii: cat definitive host, AIDS CD4 <100 multiple ring-enhancing lesions, IgM/PCR diagnosis, and Pyrimethamine + Sulfadiazine.",
    sections: [
      {
        heading: "1. Life Cycle, TE Presentation & Diagnosis",
        contentMd:
          "**Definitive host = Cat** (sheds **oocysts**); **Human = accidental** (ingests oocysts or **undercooked meat tissue cysts**!). In HIV **CD4 <100**, reactivation causes **multiple ring-enhancing basal ganglia lesions** (headache, focal deficit, seizures!). **Diagnose:** **IgG/IgM serology + CSF/blood PCR + MRI response to empiric therapy!** **Treat:** **Pyrimethamine + Sulfadiazine + Folinic acid!**",
      },
    ],
  },
  {
    slug: "japanese-encephalitis-c-f-lab-d-vaccine-prophylaxis",
    estimatedMinutes: 20,
    summary: "2★ CNS Virology essay on Japanese Encephalitis (Flavivirus): Culex tritaeniorhynchus/pig-bird cycle, thalamic MRI signs, CSF IgM MAC-ELISA, and SA-14-14-2 vaccine.",
    sections: [
      {
        heading: "1. Epidemiology, Diagnosis & Vaccine",
        contentMd:
          "***Flaviviridae*** (+ssRNA). **Vector:** ***Culex tritaeniorhynchus*** (rice paddies!). **Amplifying host:** **Pigs** (reservoir: ardeid birds; **human = dead-end!**). Causes **acute encephalitis syndrome (high fever, seizures, parkinsonian rigidity, bilateral thalamic MRI lesions!)** — high mortality/sequelae! **Gold Standard:** **CSF / Serum JE IgM MAC-ELISA**! **Vaccine (India UIP endemic districts):** **Live attenuated SA-14-14-2**!",
      },
    ],
  },
  {
    slug: "free-living-amoeba-infections-n-fowleri-acanthamoeba-primary-amoebic-meningoence",
    estimatedMinutes: 20,
    summary: "2★ CNS Parasitology comparison of Naegleria fowleri (PAM — warm freshwater swimming, fatal!) vs Acanthamoeba (GAE + contact-lens keratitis!).",
    sections: [
      {
        heading: "1. Naegleria vs Acanthamoeba Table",
        contentMd:
          "| Feature | *Naegleria fowleri* | *Acanthamoeba* |\n| :--- | :--- | :--- |\n| **Disease** | **PAM (Primary Amoebic Meningoencephalitis!)** | **GAE** (immunocompromised) & **contact-lens Keratitis!** |\n| **Exposure** | **Warm freshwater swimming** (cribriform plate!) | Contaminated **contact lens solution** / soil |\n| **Diagnostic Stages** | **Trophozoite + Flagellate + Cyst** | **Trophozoite + Star-shaped Cyst** |\n| **CSF Clue** | **Purulent PMNs, LOW glucose, NO bacteria!** (motile trophozoites!) | Chronic granulomatous / PCR |",
      },
    ],
  },
  {
    slug: "tetanus-patho-clinical-features-lab-d-prevention",
    estimatedMinutes: 25,
    summary: "2★ CNS Bacteriology essay on Clostridium tetani: 'drumstick' terminal spores, tetanospasmin (blocks GABA/glycine!), lockjaw/risus sardonicus, wound PEP table (TT + TIG).",
    sections: [
      {
        heading: "1. Pathogenesis, Features & Wound Prophylaxis",
        contentMd:
          "**Obligate anaerobe, Gram+ rod w/ round TERMINAL 'drumstick' spores!** **Tetanospasmin** travels **retrogradely** → blocks **GABA & glycine** release at Renshaw cells → **spastic paralysis**: **trismus (lockjaw), *risus sardonicus*, opisthotonos**, autonomic instability! *(Clinical diagnosis — culture rarely needed!)*\n- **Treatment:** **TIG (human antitoxin)** + **Metronidazole** + **wound debridement** + benzodiazepines + dark quiet ICU!\n- **Prevention:** **TT / Td / Pentavalent toxoid** — **dirty wound + <3 doses/unknown history → give BOTH TT + TIG (different sites)!**",
      },
    ],
  },
  {
    slug: "ncc-case",
    estimatedMinutes: 15,
    summary: "2★ Clinical Case guide for Neurocysticercosis: young adult new-onset focal seizures, single ring-enhancing CT/MRI lesion with eccentric scolex, steroids + Albendazole.",
    sections: [
      {
        heading: "1. Case Reasoning",
        contentMd:
          "**Vignette:** 20yo adult with **new-onset focal-to-bilateral tonic-clonic seizure** (raw/unwashed vegetable diet!). MRI reveals **single ring-enhancing parietal lesion with an eccentric dot ('scolex')**. Confirm **EITB / ELISA**! **Always start Dexamethasone/Steroid + Antiepileptic FIRST before Albendazole!**",
      },
    ],
  },
  {
    slug: "herpes-genitalis",
    estimatedMinutes: 15,
    summary: "2★ STI Virology essay on Genital Herpes (HSV-2 >> HSV-1): painful grouped vesicles/shallow ulcers, tender nodes, PCR gold standard, and Acyclovir episodic/suppressive therapy.",
    sections: [
      {
        heading: "1. Features, Diagnosis & Management",
        contentMd:
          "Caused mainly by **HSV-2** (**latent in sacral dorsal root ganglia** → recurrent!). **Hallmark:** **Multiple PAINFUL grouped vesicles on erythematous base → shallow ulcers** + **tender inguinal lymphadenopathy** + dysuria! *(Contrast: **Syphilis = painless hard chancre!**)*. **Gold Standard:** **Swab PCR** (also Tzanck smear!). **Treatment:** Oral **Acyclovir / Valacyclovir** (neonatal delivery risk → C-section if active lesions at term!).",
      },
    ],
  },
];
