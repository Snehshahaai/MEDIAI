import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_MICROBIOLOGY_3STAR: DeepTopicUpgrade[] = [
  {
    slug: "anti-microbial-susceptibility-testing",
    estimatedMinutes: 25,
    summary: "3★ General Microbiology essay on Antimicrobial Susceptibility Testing (AST): Kirby-Bauer disk diffusion (Mueller-Hinton, 0.5 McFarland), MIC/MBC broth dilution, E-test, and automated systems.",
    sections: [
      {
        heading: "1. Methods of AST & Exam Details",
        contentMd:
          "1. **Kirby-Bauer Disk Diffusion (Most common!):** **Lawn culture** of **0.5 McFarland standard** inoculum (~1.5×10⁸ CFU/mL) on **Mueller-Hinton Agar (MHA, 4 mm depth, pH 7.2–7.4!)** → place antibiotic discs → incubate **35–37 °C × 16–18 hrs** → measure **zone diameter (mm)** against **CLSI/EUCAST breakpoints** (S / I / R!). *(Use blood-MHA for fastidious Strep!)*\n2. **Dilution Methods (MIC & MBC):** Broth microdilution / agar dilution → **MIC** = lowest conc. inhibiting *visible growth*; **MBC** = lowest conc. killing **≥99.9%** of bacteria.\n3. **E-Test (Epsilometer):** Plastic strip with **antibiotic gradient** → ellipse intersects strip directly at **quantitative MIC!**\n4. **Automated:** **VITEK-2**, BD Phoenix; Molecular PCR (mecA = MRSA, vanA = VRE!).",
      },
    ],
  },
  {
    slug: "mechanism-of-graft-rejection",
    estimatedMinutes: 25,
    summary: "3★ Immunology essay comparing Hyperacute, Acute (Cellular & Humoral), and Chronic Graft Rejection: timing, effector mechanism, histology, and reversibility.",
    sections: [
      {
        heading: "1. Types of Transplant Rejection Comparison Table",
        contentMd:
          "| Type | Onset | Primary Mechanism | Key Histology & Prevention |\n| :--- | :--- | :--- | :--- |\n| **Hyperacute** | **Minutes – Hours** | **Pre-formed ABO / anti-HLA antibodies** (**Type II!**) | Widespread thrombosis, **fibrinoid necrosis** — *irreversible!* Prevent by **cross-match!** |\n| **Acute Cellular / Humoral** | **Weeks – Months** | **CD8+ CTL / CD4+ Th1 (Type IV!)** ± de novo Abs (**C4d+!**) | **Tubulitis / endothelialitis**, dense T-cells — **reversible w/ steroids / ATG / tacrolimus!** |\n| **Chronic** | **Months – Years** | **Low-grade humoral + cellular + fibrosis** | **Concentric graft arteriosclerosis (obliterative intimal fibrosis!)** — *irreversible!* |",
      },
    ],
  },
  {
    slug: "transformation-transduction-conjugation",
    estimatedMinutes: 25,
    summary: "3★ Bacterial Genetics essay comparing Transformation, Transduction (Generalised vs Specialised), and Conjugation (F+ × F−, Hfr, R-plasmid AMR spread).",
    sections: [
      {
        heading: "1. Three Mechanisms of Horizontal Gene Transfer",
        contentMd:
          "| Mechanism | Vector / Mediator | DNase Sensitive? | Classic Exam Example |\n| :--- | :--- | :---: | :--- |\n| **Transformation** | **Naked free DNA** from lysed donor (**competent cells!**) | **YES (destroyed by DNase!)** | **Griffith's *S. pneumoniae* smooth/rough experiment!** |\n| **Transduction** | **Bacteriophage (virus!)** *(Generalised = lytic; Specialised = lysogenic!)* | No | **Diphtheria toxin (β-phage), Shiga toxin, Cholera toxin, Erythrogenic toxin (O-B-E-C-D)!** |\n| **Conjugation** | **Direct cell-to-cell contact via SEX PILUS** (**F-plasmid / R-plasmid!**) | No | **Spread of multi-drug AMR (ESBL/carbapenemase!)** in *Enterobacteriaceae*! |",
      },
    ],
  },
  {
    slug: "typhoid-case",
    estimatedMinutes: 20,
    summary: "3★ Clinical Case guide for Enteric Fever (Typhoid): stepladder fever, relative bradycardia, rose spots, Week 1 blood culture vs Week 2 Widal, and Ceftriaxone/Azithromycin.",
    sections: [
      {
        heading: "1. Case Presentation & Diagnostic Reasoning",
        contentMd:
          "**Typical Vignette:** Young adult with **7-day stepladder fever**, headache, abdominal discomfort, **relative bradycardia (Faget's sign)**, coated tongue, and mild hepatosplenomegaly.\n- **Workflow:** Day 1–7 → **Blood culture (1st choice — ~90%!)** · Week 2 → **Widal paired sera (≥4-fold rise!)** · Week 3 → **Stool culture (XLD/DCA)**! Treat w/ **IV Ceftriaxone** or **PO Azithromycin** (watch XDR *S. Typhi*!).",
      },
    ],
  },
  {
    slug: "ascaris",
    estimatedMinutes: 25,
    summary: "3★ Parasitology essay on Ascaris lumbricoides: life cycle (Löffler's lung migration!), intestinal obstruction/biliary complications, fertilised vs unfertilised eggs, and Albendazole.",
    sections: [
      {
        heading: "1. Life Cycle & Key Exam Egg Differences",
        contentMd:
          "Largest intestinal nematode. **Infective form:** **Embryonated egg** (faeco-oral!). Larvae hatch → penetrate wall → **portal → liver → heart → LUNGS (Löffler's eosinophilic pneumonitis!)** → swallowed → mature in jejunum!\n- **Fertilised Egg (Bile-stained!):** Round-oval, **thick wavy MAMILLATED albuminous coat**, central unsegmented ovum — **floats in saturated brine!**\n- **Unfertilised Egg:** Narrow/elongated, thin/absent coat, refractile granules — **does NOT float!**\n- **Complications:** Small bowel bolus obstruction, **biliary/pancreatic duct migration**, malnutrition. **Drug:** **Albendazole / Mebendazole**!",
      },
    ],
  },
  {
    slug: "autoclave",
    estimatedMinutes: 25,
    summary: "3★ HAI/Sterilisation essay on Autoclave (Moist Heat Under Pressure): principle, holding parameters (121 °C/15 psi/15 min), items suitable vs unsuitable, and Geobacillus stearothermophilus control.",
    sections: [
      {
        heading: "1. Parameters, Applications & Validation Controls",
        contentMd:
          "**Principle:** **Saturated steam under pressure** coagulates/denatures proteins rapidly using high **latent heat of vaporisation**.\n- **Standard Cycle:** **121 °C at 15 psi for 15 minutes** *(Flash: 134 °C at 30 psi for 3–4 min; Prions: 134 °C × 18–60 min!)*. **Used for:** Surgical instruments, culture media (most), linen/dressings, glassware, **BMW lab plates!** *(NOT powders, oils, waxes, heat-labile plastics!)*\n- **3 Controls:** (1) Physical gauges, (2) **Chemical** (**Bowie-Dick** air-removal test + autoclave tape!), (3) **Biological (GOLD STANDARD):** ***Geobacillus stearothermophilus* spores**!",
      },
    ],
  },
  {
    slug: "hookworm",
    estimatedMinutes: 25,
    summary: "3★ Parasitology essay on Hookworm (Ancylostoma duodenale & Necator americanus): skin-penetrating Filariform L3 larva, ground itch, microcytic iron deficiency anaemia, and non-bile-stained egg.",
    sections: [
      {
        heading: "1. Life Cycle, Pathogenesis & Egg Morphology",
        contentMd:
          "**Infective form:** **Filariform (L3) larva** penetrates **barefoot skin** → **'ground itch'** → lungs (**Löffler's**) → swallowed → attaches to **jejunum mucosa** via cutting teeth/plates → sucks **0.03–0.2 mL blood/worm/day** → **SEVERE Iron Deficiency Anaemia** & hypoalbuminaemia!\n- **Diagnostic Egg:** **NON-bile-stained (colourless!)**, oval, thin smooth shell, **4-blastomere segmented ovum** with **clear empty space** around it! **Treatment:** **Albendazole** + oral **iron!**",
      },
    ],
  },
  {
    slug: "entamoeba-histolytica-infections",
    estimatedMinutes: 25,
    summary: "3★ GIT Parasitology essay on E. histolytica: quadrinucleate cyst infective form, flask-shaped colonic ulcers, amoebic dysentery vs ALA, trophozoite erythrophagocytosis, and Metronidazole + Diloxanide.",
    sections: [
      {
        heading: "1. Life Cycle, Ulcer Pathology & Lab Diagnosis",
        contentMd:
          "**Infective form:** **Mature QUADRINUCLEATE cyst** (faeco-oral!). **Diagnostic hallmark:** **Trophozoite showing ERYTHROPHAGOCYTOSIS** (ingested RBCs!) + **unidirectional motility** + central dot karyosome!\n- **Colonic Pathology:** **Flask-shaped ulcers** (narrow neck, broad necrotic undermining base in submucosa!) → bloody mucus dysentery, **amoeboma**, perforation, **amoebic liver abscess**!\n- **Stool Exam:** Saline + Iodine wet mount (**3 consecutive samples**), **Charcot-Leyden crystals**, **few PMNs**, antigen ELISA / PCR. **Treatment:** **Metronidazole + Diloxanide furoate / Paromomycin**!",
      },
    ],
  },
  {
    slug: "congenital-rubella-syndrome",
    estimatedMinutes: 20,
    summary: "3★ Virology/TORCH essay on Congenital Rubella Syndrome (CRS): 1st-trimester teratogenic risk, classic triad (PDA, cataract, SNHL), blueberry-muffin rash, and MMR prevention.",
    sections: [
      {
        heading: "1. Classic Triad, Diagnosis & Prevention",
        contentMd:
          "Greatest teratogenic risk in **first 12 weeks of pregnancy (>80–90%!)**.\n- **Classic Triad:** (1) **Congenital Heart Disease — PDA (Patent Ductus Arteriosus)** / pulmonary stenosis, (2) **Eye — Bilateral Cataracts** / salt-and-pepper retinopathy, (3) **Sensorineural Hearing Loss (SNHL — most common!)** + microcephaly, **'blueberry-muffin' rash**!\n- **Diagnosis:** **Neonatal Rubella IgM**, persistent IgG >6–9 mo, **RT-PCR** (throat/urine — sheds virus >1 yr!).\n- **Prevention:** **MMR / MR live vaccine** (give **pre-conception — AVOID in pregnancy; defer conception 1–3 mo!**).",
      },
    ],
  },
  {
    slug: "transfusion-transmitted-infections",
    estimatedMinutes: 20,
    summary: "3★ Applied Microbiology essay listing the 5 mandatory screened Transfusion-Transmitted Infections (TTIs) in India, window-period NAT advantage, and bacterial/rare agents.",
    sections: [
      {
        heading: "1. Five Mandatory Screened TTIs in India (NBTC / NACO)",
        contentMd:
          "Every donated unit in India MUST be tested for **5 mandatory infections**:\n1. **HIV-1 & HIV-2** (4th-gen p24+Ab ELISA)\n2. **Hepatitis B Virus (HBsAg)**\n3. **Hepatitis C Virus (Anti-HCV)**\n4. **Syphilis (*Treponema pallidum* — VDRL/RPR)**\n5. **Malaria (*Plasmodium* smear / rapid antigen!)**\n- **Window Period Reduction:** **Nucleic Acid Testing (NAT)** dramatically shrinks the pre-seroconversion window for HIV, HBV, and HCV! *(Also monitor bacterial contamination — especially platelets at 20–24 °C!)*",
      },
    ],
  },
  {
    slug: "bio-terrorism-def-classification",
    estimatedMinutes: 20,
    summary: "3★ Annexures essay defining Bioterrorism and listing CDC Category A, B, and C biological agents with high-yield Category A prototypes.",
    sections: [
      {
        heading: "1. CDC Classification Table (Category A, B, C)",
        contentMd:
          "Deliberate release of pathogens/toxins to cause disease, panic, or disruption.\n- **Category A (Highest Priority — high mortality, easy spread!):** ***Bacillus anthracis* (Anthrax)**, ***Yersinia pestis* (Plague)**, ***Variola major* (Smallpox)**, ***Clostridium botulinum* (Botulinum toxin)**, ***Francisella tularensis* (Tularemia)**, **Viral Haemorrhagic Fevers (Ebola, Marburg, Lassa)**.\n- **Category B (Moderate):** *Brucella*, *Burkholderia*, *Coxiella burnetii*, *Salmonella/Shigella/V. cholerae*, Ricin, Staph Enterotoxin B.\n- **Category C (Emerging):** Nipah virus, Hantavirus, MDR-TB.",
      },
    ],
  },
  {
    slug: "chicken-pox-patho-complications-lab-d-vaccine",
    estimatedMinutes: 25,
    summary: "3★ Virology essay on Varicella-Zoster Virus (Chickenpox & Shingles): dewdrop-on-rose-petal asynchronous rash, dorsal root latency, complications, Tzanck smear, and live Oka vaccine.",
    sections: [
      {
        heading: "1. Clinical Features, Lab Diagnosis & Vaccine",
        contentMd:
          "**VZV (HHV-3, enveloped dsDNA):** Airborne/droplet + vesicle fluid. **Classic Rash:** **Centripetal** (trunk > face/limbs), **'dewdrop on a rose petal'**, **ALL stages present simultaneously (pleomorphic/asynchronous!)** *(vs Smallpox: centrifugal, monomorphic!)*. Reactivation from **dorsal root ganglia → Herpes Zoster (shingles)** (dermatomal painful vesicles!).\n- **Complications:** Secondary *Staph/Strep* infection, **pneumonia (adults — #1 fatal!)**, cerebellar ataxia, **Reye's syndrome (avoid aspirin!)**, congenital varicella.\n- **Lab ID:** **Tzanck smear** (**multinucleated giant cells + Cowdry Type A intranuclear inclusions!**), PCR, DFA. **Prevention:** **Live attenuated Oka strain vaccine** + **VZIG** for high-risk exposures!",
      },
    ],
  },
  {
    slug: "dermatophytoses",
    estimatedMinutes: 25,
    summary: "3★ Mycology essay on Dermatophytes (Trichophyton, Microsporum, Epidermophyton): keratin infection map, Tinea syndromes, 10% KOH mount, Wood's lamp, and Terbinafine/Griseofulvin.",
    sections: [
      {
        heading: "1. Three Genera Comparison Table",
        contentMd:
          "Superficial keratin-loving fungi causing **Tinea (ringworm)** — annular scaly plaques w/ central clearing!\n| Genus | Skin | Hair | Nails | Classic Macroconidia (LPCB) |\n| :--- | :---: | :---: | :---: | :--- |\n| ***Trichophyton*** | **YES** | **YES** | **YES** | Pencil-shaped (few) + abundant microconidia |\n| ***Microsporum*** | **YES** | **YES** | No | **Spindle-shaped, thick-walled, rough!** |\n| ***Epidermophyton*** | **YES** | No | **YES** | **Club/pear-shaped (smooth, in clusters!)** |\n- **Lab Diagnosis:** **Skin scraping / hair / nail in 10–20% KOH mount** (branching septate hyphae!), **Wood's lamp** (*Microsporum* = green fluorescence!), **SDA w/ cycloheximide + chloramphenicol** (Dermatophyte Test Medium!). **Treatment:** Topical/oral **Terbinafine, Itraconazole, Griseofulvin** (tinea capitis!).",
      },
    ],
  },
  {
    slug: "guidelines-for-influenza-a-h1n1-cases-table",
    estimatedMinutes: 25,
    summary: "3★ Virology essay detailing MoHFW India Category A, B, and C Influenza A (H1N1) triage table — testing, Oseltamivir, home isolation vs hospitalisation.",
    sections: [
      {
        heading: "1. MoHFW India H1N1 Categorisation Table (Exam Classic!)",
        contentMd:
          "| Category | Clinical Presentation | Testing? | Oseltamivir? | Care Setting |\n| :--- | :--- | :---: | :---: | :--- |\n| **Category A** | Mild fever + cough/sore throat ± headache/diarrhoea (no risk) | **NO** | **NO** | **Home care** (symptomatic, re-assess 24–48 hrs) |\n| **Category B (i / ii)** | Cat A + **high-grade fever/severe sore throat** OR **high-risk group** (pregnancy, <5 yrs, >65 yrs, DM, heart/lung/CKD, steroids!) | **NO** | **YES** | **Home isolation** + strict warning-sign monitoring |\n| **Category C** | **Red flags:** Breathlessness, chest pain, drowsiness, **SpO₂ <90%**, hypotension, worsening chronic disease, haemoptysis! | **YES (RT-PCR throat/NP swab!)** | **YES (immediately!)** | **Immediate HOSPITAL / ICU admission!** |",
      },
    ],
  },
  {
    slug: "mucormycosis",
    estimatedMinutes: 25,
    summary: "3★ Mycology essay on Mucormycosis (Mucor, Rhizopus, Lichtheimia): uncontrolled DKA/iron-overload risk, rhino-orbital-cerebral black eschar, broad aseptate 90°-branching hyphae, and Liposomal AmB + debridement.",
    sections: [
      {
        heading: "1. Pathogenesis, Classic Morphology & Treatment",
        contentMd:
          "Aggressive angioinvasive moulds (*Rhizopus, Mucor, Lichtheimia*). **Major Risks:** **Uncontrolled Diabetes / DKA** (acidosis frees Fe³⁺; ketone reductase!), **neutropenia**, **deferoxamine**, prolonged high-dose **steroids / COVID-19**!\n- **Rhino-Orbital-Cerebral Presentation:** Fever, facial pain, **BLACK necrotic nasal/palatal eschar**, proptosis, cranial nerve palsies (cavernous sinus invasion!).\n- **Lab Diagnosis (10% KOH / Biopsy — Critical Contrast vs *Aspergillus*!):** **BROAD, ribbon-like, ASEPTATE (pauciseptate) hyphae branching at RIGHT ANGLES (90°)!** *(vs Aspergillus: narrow, septate, 45° acute branching!)*. **1,3-β-D-Glucan = NEGATIVE!**\n- **Treatment:** **URGENT radical surgical debridement + Liposomal Amphotericin B** (step-down: Posaconazole/Isavuconazole — **Fluconazole & Voriconazole are INEFFECTIVE!**).",
      },
    ],
  },
  {
    slug: "aspergillosis",
    estimatedMinutes: 25,
    summary: "3★ Mycology essay on Aspergillus fumigatus: ABPA vs Aspergilloma (fungus ball) vs Invasive Aspergillosis, narrow 45°-branching septate hyphae, Galactomannan, and Voriconazole.",
    sections: [
      {
        heading: "1. Clinical Forms, Morphology & Treatment",
        contentMd:
          "Ubiquitous hyaline mould (*A. fumigatus* #1!). **Three Classic Syndromes:** (1) **ABPA** (asthma/CF, IgE ↑↑, central bronchiectasis), (2) **Aspergilloma ('fungus ball')** (inside old **TB cavity** — **'air-crescent' / Monod sign**, haemoptysis!), (3) **Invasive Aspergillosis** (**severe neutropenia** — angioinvasion, **'halo sign'** on CT!).\n- **Lab Diagnosis:** **KOH / GMS / PAS:** **Narrow, uniform, SEPTATE hyphae with dichotomous 45° ACUTE-ANGLE branching!** **Markers:** **Galactomannan ELISA** (serum/BAL — specific!), **1,3-β-D-Glucan**.\n- **Treatment:** **Voriconazole** (1st-line for Invasive Aspergillosis!); Steroids ± Itraconazole (ABPA).",
      },
    ],
  },
  {
    slug: "covid-19-structure-patho-lab-d-vaccines",
    estimatedMinutes: 25,
    summary: "3★ Virology essay on SARS-CoV-2 (COVID-19): Spike/ACE2 structure, cytokine storm/ARDS, RT-PCR (E/RdRp/N genes), RAT, and major vaccine platforms.",
    sections: [
      {
        heading: "1. Structure, Pathogenesis, Lab Diagnosis & Vaccines",
        contentMd:
          "Enveloped, **non-segmented +ssRNA** (*Coronaviridae — β-coronavirus*). **4 Structural Proteins:** **S (Spike — binds ACE2 + TMPRSS2!)**, **E**, **M**, **N (Nucleocapsid)**.\n- **Pathogenesis:** Viral replication → **hyper-inflammatory cytokine storm (IL-6, TNF-α, IL-1)** → **ARDS, endothelial injury, hypercoagulable microthrombi** (↑ D-dimer, CRP, ferritin!).\n- **Lab Diagnosis:** **Gold Standard: Real-Time RT-PCR** (nasopharyngeal/oropharyngeal swab; targets **E, RdRp, N, ORF1ab** genes; Ct value inversely tracks viral load!). **RAT** (rapid antigen — nucleocapsid), HRCT (**bilateral peripheral ground-glass opacities**).\n- **Vaccine Platforms:** **mRNA** (BNT162b2/mRNA-1273), **Adenoviral Vector** (Covishield / ChAdOx1), **Inactivated Whole-Virion** (Covaxin / BBV152), **Protein Subunit** (Corbevax/Novavax).",
      },
    ],
  },
  {
    slug: "rabies-patho-c-f-lab-d-prevention-pep",
    estimatedMinutes: 30,
    summary: "3★ CNS Virology essay on Rabies (Lyssavirus): bullet-shaped RNA virus, retrograde axonal transport, Negri bodies, Category I/II/III PEP wound wash + Vaccine + RIG!",
    sections: [
      {
        heading: "1. Pathogenesis, Negri Bodies & Lab Diagnosis",
        contentMd:
          "**Bullet-shaped, enveloped −ssRNA** (*Rhabdoviridae — Lyssavirus*). Dog/bat bite → binds **nicotinic ACh receptor** at NMJ → **retrograde axonal transport (dynein!)** to dorsal root ganglia → CNS/limbic system (**hydrophobia, aerophobia, hypersalivation, fatal encephalitis!**) → centrifugal spread to **salivary glands & cornea**.\n- **Pathognomonic Histology:** **NEGRI BODIES** (eosinophilic intracytoplasmic inclusions — **hippocampus [Ammon's horn] & cerebellar Purkinje cells!**).\n- **Ante-mortem Tests:** **RT-PCR** (saliva/CSF/nuchal skin biopsy!), **DFA** (nuchal hair-follicle biopsy / corneal impression — gold standard!).",
      },
      {
        heading: "2. WHO Post-Exposure Prophylaxis (PEP) Categories Table",
        contentMd:
          "| Category | Exposure Type | Exact Action (DO NOT SUTURE tightly!) |\n| :--- | :--- | :--- |\n| **Cat I** | Touching/licking intact skin | Wash skin — **NO vaccine/RIG** |\n| **Cat II** | Minor scratches / nibbling, **no bleeding** | **Immediate 15-min soap + running water wash** + **Full Rabies Vaccine** (Essen IM: 0,3,7,14,28 OR Updated Thai Red Cross ID: 0,3,7,28!) |\n| **Cat III** | **Transdermal bite/bleeding, licks on broken skin/mucosa, bats!** | **15-min soap wash + *INJECT RIG (HRIG/ERIG)* into/around wound + Full Rabies Vaccine!** |",
      },
    ],
  },
  {
    slug: "cryptococcal-meningitis-case",
    estimatedMinutes: 20,
    summary: "3★ Clinical Case guide for Cryptococcal Meningitis in HIV/AIDS (CD4 <100): subacute headache, India Ink halo, CRAG LFA, elevated opening pressure, and AmB + Flucytosine.",
    sections: [
      {
        heading: "1. Case Presentation & Diagnostic Reasoning",
        contentMd:
          "**Typical Vignette:** HIV-positive patient (**CD4 42/µL**, non-adherent to ART) with 2-week **progressive headache, fever, photophobia, mild neck stiffness**. CSF shows **high opening pressure (>25 cmH₂O), lymphocytic pleocytosis, mildly ↑ protein, ↓ glucose**.\n- **Confirm:** **India Ink stain (encapsulated halo!)** + **CSF CRAG (Lateral Flow Assay — >95%!)** + **Niger-seed agar**. **Manage:** **Liposomal AmB + Flucytosine → Fluconazole** + **therapeutic LP for raised ICP** (delay ART ~4–6 wks to avoid IRIS!).",
      },
    ],
  },
  {
    slug: "gonococcal-urethritis-case",
    estimatedMinutes: 20,
    summary: "3★ Clinical Case guide for Gonococcal Urethritis: dysuria + purulent yellow discharge 3–5 days post-exposure, Gram− intracellular diplococci, Thayer-Martin/NAAT, and dual therapy.",
    sections: [
      {
        heading: "1. Case Presentation & Diagnostic Reasoning",
        contentMd:
          "**Typical Vignette:** 24-year-old male with **severe dysuria and profuse yellow-green purulent urethral discharge** 4 days after unprotected sexual contact.\n- **Workflow:** Urethral swab **Gram stain** → **intracellular kidney-bean Gram− diplococci inside PMNs!**; culture on **Modified Thayer-Martin agar (CO₂)** + **NAAT** (also tests ***Chlamydia trachomatis*** co-infection!). **Treat:** **IM Ceftriaxone** (single dose) + **Doxycycline / Azithromycin** + partner notification & HIV/Syphilis screen!",
      },
    ],
  },
];
