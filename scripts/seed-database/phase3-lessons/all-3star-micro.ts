import type { Phase3LessonSeed } from "./types";

function m(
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
    subject: "MICROBIOLOGY",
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

export const ALL_3STAR_MICRO: Phase3LessonSeed[] = [
  m(
    "anti-microbial-susceptibility-testing",
    "Core AST methods (Kirby-Bauer disc diffusion, E-test, broth dilution MIC/MBC) and CLSI/EUCAST interpretation guiding targeted therapy.",
    20,
    [
      { key: "methods", heading: "1. AST Methods Table", md: "| Method | Medium / Standard | Output |\n| --- | --- | --- |\n| **Kirby-Bauer Disc Diffusion** | **Mueller-Hinton Agar (MHA)**, **0.5 McFarland** inoculum | Zone diameter → **S / I / R** (qualitative) |\n| **Broth Microdilution** | Serial 2-fold dilutions | **MIC** (lowest inhibits) & **MBC** (kills 99.9%) |\n| **Epsilometer (E-test)** | Antibiotic gradient strip on MHA | Direct **MIC** at ellipse intersection |" },
    ],
    { stem: "Which standard medium and inoculum turbidity are used for routine Kirby-Bauer disc diffusion?", explanation: "CLSI standardises Kirby-Bauer AST on Mueller-Hinton Agar at 0.5 McFarland turbidity (~1.5 × 10⁸ CFU/mL).", options: ["Blood agar, 2.0 McFarland", "Mueller-Hinton agar, 0.5 McFarland", "MacConkey agar, 1.0 McFarland", "LJ medium, 0.5 McFarland"], correctIdx: 1 },
    { stem: "The lowest antibiotic concentration that visibly inhibits bacterial growth after overnight incubation is the:", explanation: "MIC = Minimum Inhibitory Concentration; MBC = Minimum Bactericidal Concentration.", options: ["MBC", "MIC", "Zone edge", "Breakpoint"], correctIdx: 1 },
    "Compare Kirby-Bauer disc diffusion, broth dilution, and E-test for antimicrobial susceptibility testing.",
    "1. Kirby-Bauer (MHA, 0.5 McFarland, S/I/R)\n2. Broth dilution (MIC vs MBC)\n3. E-test gradient strip & automated Vitek/molecular resistance genes (mecA).",
    [["Standard AST agar", "Mueller-Hinton Agar (4 mm depth, pH 7.2–7.4)."]]
  ),
  m(
    "ascaris",
    "Ascaris lumbricoides (largest human intestinal roundworm) — faeco-oral embryonated egg, lung migration (Loeffler syndrome), and biliary obstruction.",
    20,
    [
      { key: "core", heading: "1. Life Cycle, Clinical Features & Lab Diagnosis", md: "- **Infective form:** **Embryonated egg** (faeco-oral ingestion).\n- **Lung migration:** Larvae break into alveoli → cough/swallow → **Loeffler syndrome** (transient eosinophilic pneumonitis).\n- **Intestinal:** Malnutrition, **bolus intestinal obstruction** (tangled worms), biliary colic/pancreatitis.\n- **Lab diagnosis:** **Stool microscopy** for **mammillated (corticated) bile-stained oval eggs** (fertilised & unfertilised decorticated).\n- **Treatment:** **Albendazole** (400 mg single dose) or Mebendazole." },
    ],
    { stem: "What is the infective form of Ascaris lumbricoides to humans?", explanation: "Humans acquire ascariasis by ingesting embryonated eggs containing L2/L3 larvae.", options: ["Filariform larva", "Embryonated egg", "Cysticercus", "Rhabditiform larva"], correctIdx: 1 },
    { stem: "Transient eosinophilic pneumonitis during larval migration of Ascaris through the lungs is known as:", explanation: "Loeffler syndrome features cough, patchy transient lung infiltrates, and marked eosinophilia.", options: ["Tropical pulmonary eosinophilia", "Loeffler syndrome", "Kartagener syndrome", "Pott disease"], correctIdx: 1 },
    "Describe the life cycle, clinical features, and laboratory diagnosis of Ascaris lumbricoides.",
    "1. Infective embryonated egg → gut → portal → lung (Loeffler) → swallowed → jejunum\n2. Intestinal obstruction & malnutrition\n3. Bile-stained mammillated stool eggs & albendazole therapy.",
    [["Ascaris egg hallmark", "Bile-stained, thick brown outer mammillated (bumpy) coat."]]
  ),
  m(
    "aspergillosis",
    "Opportunistic hyaline mould (*Aspergillus fumigatus*) with acute-angle (45°) septate dichotomous branching — ABPA, aspergilloma, and invasive disease.",
    20,
    [
      { key: "core", heading: "1. Morphology & Clinical Spectrum", md: "- **Microscopy:** **Septate hyphae** branching dichotomously at **acute 45° angles** (compare with *Mucor* 90° non-septate!).\n- **Three key syndromes:**\n  1. **ABPA** (Allergic Bronchopulmonary Aspergillosis): asthma + ↑↑ IgE + central bronchiectasis.\n  2. **Aspergilloma (Fungus ball):** colonises pre-existing **TB cavity** → **air-crescent sign** (Monad sign).\n  3. **Invasive Aspergillosis:** neutropenic/immunocompromised → angioinvasion, **halo sign** on CT.\n- **Lab:** **Galactomannan antigen** (serum/BAL) + SDA culture (greenish velvety colony). **DOC:** **Voriconazole**." },
    ],
    { stem: "On Gomori methenamine silver stain, Aspergillus characteristically displays:", explanation: "Aspergillus shows uniform septate hyphae branching at acute (~45°) angles.", options: ["Broad non-septate 90° hyphae", "Uniform septate hyphae with 45° dichotomous branching", "Budding yeast with thick capsule", "Pseudohyphae only"], correctIdx: 1 },
    { stem: "The first-line antifungal drug of choice for invasive aspergillosis is:", explanation: "Voriconazole demonstrates superior survival and CNS penetration over amphotericin B in invasive aspergillosis.", options: ["Fluconazole", "Voriconazole", "Griseofulvin", "Nystatin"], correctIdx: 1 },
    "Outline the morphology, major clinical forms, and lab diagnosis of Aspergillosis.",
    "1. 45° septate hyphae\n2. ABPA, aspergilloma (air-crescent in TB cavity), invasive (halo sign)\n3. Galactomannan, β-D-glucan, SDA, voriconazole DOC.",
    [["Aspergillus vs Mucor", "Aspergillus = Septate 45° (Voriconazole); Mucor = Non-septate 90° (Amphotericin B)."]]
  ),
  m(
    "autoclave",
    "Gold-standard moist-heat sterilisation using saturated steam under pressure (121°C, 15 psi, 15 min) monitored by Geobacillus stearothermophilus spores.",
    15,
    [
      { key: "core", heading: "1. Principle, Parameters & Biological Control", md: "- **Mechanism:** Saturated steam releases latent heat on contact → **coagulates & denatures microbial proteins** (kills all vegetative microbes **and spores**).\n- **Standard cycle:** **121°C at 15 psi for 15 minutes** (holding time).\n- **Uses:** Surgical instruments, culture media, linen, glassware, biohazard waste (never oily/heat-labile plastic items).\n- **Biological indicator (Gold Standard):** Spores of ***Geobacillus stearothermophilus***.\n- **Chemical indicator:** **Browne's tube** (red → green), autoclave tape (diagonal black stripes)." },
    ],
    { stem: "Which organism's spores serve as the gold-standard biological indicator for autoclave efficacy?", explanation: "Geobacillus (Bacillus) stearothermophilus produces highly heat-resistant spores killed only at 121°C/15 min saturated steam.", options: ["Bacillus atrophaeus", "Geobacillus stearothermophilus", "E. coli", "Staphylococcus aureus"], correctIdx: 1 },
    { stem: "The standard holding temperature, pressure, and time of a laboratory autoclave are:", explanation: "121°C at 15 psi above atmospheric pressure for 15 minutes kills bacterial endospores.", options: ["100°C, 0 psi, 30 min", "121°C, 15 psi, 15 min", "160°C, 0 psi, 2 h", "72°C, 5 psi, 15 sec"], correctIdx: 1 },
    "Write a short note on the autoclave: principle, standard parameters, uses, and sterilisation controls.",
    "1. Saturated steam under pressure → protein coagulation\n2. 121°C, 15 psi, 15 min\n3. Uses & contraindications (oils/powders/heat-labile)\n4. Biological (G. stearothermophilus) + chemical (Browne's tube/tape).",
    [["Autoclave parameters", "121°C · 15 psi · 15 min (moist heat)."], ["Autoclave bio-indicator", "Geobacillus stearothermophilus spores."]]
  ),
  m(
    "bio-terrorism-def-classification",
    "Intentional release of biological agents (CDC Categories A, B, C) causing mass panic, morbidity, or mortality — Anthrax, Plague, Smallpox, Botulism.",
    15,
    [
      { key: "tbl", heading: "1. CDC Bioterrorism Categories", md: "| Category | Priority / Threat | Key Agents |\n| --- | --- | --- |\n| **Category A** | **Highest** (easy spread, high mortality, public panic) | **Anthrax** (*B. anthracis*), **Smallpox**, **Plague** (*Y. pestis*), **Botulism**, Tularemia, Ebola/Marburg |\n| **Category B** | Moderate (food/water safety, lower mortality) | *Brucella*, *Salmonella*, *Shigella*, *Coxiella burnetii*, Ricin toxin, *Burkholderia* |\n| **Category C** | Emerging pathogens (future potential) | Nipah, Hantavirus, SARS-related coronaviruses |" },
    ],
    { stem: "Which organism belongs to CDC Category A (highest-priority) bioterrorism agents?", explanation: "Bacillus anthracis, Yersinia pestis, Variola (smallpox), Clostridium botulinum, Francisella tularensis, and viral haemorrhagic fevers are Category A.", options: ["Brucella abortus", "Bacillus anthracis", "Salmonella Typhi", "Hantavirus"], correctIdx: 1 },
    { stem: "Ricin toxin and Brucella species are classified under which CDC bioterrorism category?", explanation: "Category B includes moderately easy-to-disseminate food/waterborne agents and toxins like ricin.", options: ["Category A", "Category B", "Category C", "Unclassified"], correctIdx: 1 },
    "Define bioterrorism and classify biological agents according to CDC categories with examples.",
    "1. Definition (deliberate dissemination of microbes/toxins)\n2. Category A, B, C criteria & key pathogens\n3. Brief biosafety & rapid notification role.",
    [["Category A mnemonic", "A-S-P-B-T-V: Anthrax, Smallpox, Plague, Botulism, Tularemia, Viral HF."]]
  ),
  m(
    "chicken-pox-patho-complications-lab-d-vaccine",
    "Varicella-Zoster Virus (HHV-3): airborne primary varicella ('dewdrop on rose petal', centripetal rash) and latent dorsal-root reactivation (shingles).",
    20,
    [
      { key: "core", heading: "1. Key Features, Complications & Prevention", md: "- **Rash:** **Centripetal** (trunk > face/limbs), **pleomorphic** (all stages — macule, papule, vesicle, crust — seen **simultaneously**!), **'dewdrop on a rose petal'**.\n- **Latency:** Dorsal root / cranial ganglia → **Herpes Zoster (Shingles)** in **unilateral dermatomal** distribution.\n- **Complications:** Secondary bacterial skin infection, **varicella pneumonia** (adults), cerebellar ataxia, **Reye syndrome** (if aspirin given!).\n- **Lab:** **Tzanck smear** (multinucleated giant cells + Cowdry Type A intranuclear inclusions), PCR, IgM ELISA.\n- **Vaccine:** **Live attenuated Oka strain** (2 doses; contraindicated in pregnancy/severe immunodeficiency)." },
    ],
    { stem: "The rash of chickenpox (varicella) is classically described as:", explanation: "Varicella crops appear in waves, so macules, papules, vesicles, and crusts coexist centrally ('dewdrop on rose petal').", options: ["Centrifugal and monomorphic", "Centripetal and pleomorphic", "Palmar-plantar only", "Strictly dermatomal"], correctIdx: 1 },
    { stem: "Which live attenuated vaccine strain protects against varicella (chickenpox)?", explanation: "The live attenuated Oka strain is used worldwide for varicella immunisation.", options: ["Sabin strain", "Oka strain", "BCG strain", "17D strain"], correctIdx: 1 },
    "Describe the pathogenesis, clinical features, complications, lab diagnosis, and vaccine for chickenpox.",
    "1. VZV (HHV-3) aerosol transmission & latent DRG persistence\n2. Centripetal pleomorphic rash\n3. Complications (pneumonia, Reye syndrome, zoster)\n4. Tzanck smear/PCR & live attenuated Oka vaccine.",
    [["Tzanck smear finding", "Multinucleated giant cells (cannot differentiate HSV vs VZV alone)."]]
  ),
  m(
    "congenital-rubella-syndrome",
    "Transplacental Rubella (Togavirus) infection in the first trimester producing the classic triad: Cataract, Sensorineural Deafness, and PDA.",
    15,
    [
      { key: "core", heading: "1. Classic Triad & Prevention", md: "- **Highest risk:** Maternal infection in **first trimester (< 12 weeks)** (~80–90% foetal risk).\n- **Classic Triad:** **(1) Sensorineural deafness** (most common), **(2) Congenital cataracts** (salt-and-pepper retinopathy), **(3) Cardiac defect — Patent Ductus Arteriosus (PDA)**.\n- **Extra:** 'Blueberry muffin' rash (extramedullary haematopoiesis), microcephaly, hepatosplenomegaly.\n- **Lab:** Foetal/neonatal **anti-rubella IgM** or persistent IgG > 6 months, RT-PCR.\n- **Prevention:** **Live attenuated MMR vaccine** (avoid pregnancy for **28 days** after vaccination; contraindicated in pregnancy)." },
    ],
    { stem: "Which congenital heart defect is MOST classically linked to Congenital Rubella Syndrome?", explanation: "Patent ductus arteriosus (PDA) is the hallmark cardiac lesion alongside cataract and sensorineural deafness.", options: ["Tetralogy of Fallot", "Patent ductus arteriosus (PDA)", "Ebstein anomaly", "Coarctation only"], correctIdx: 1 },
    { stem: "Which trimester of maternal rubella infection carries the HIGHEST risk of severe congenital anomalies?", explanation: "Organogenesis occurs in the first trimester (<12 weeks), yielding the highest teratogenic risk.", options: ["First trimester", "Second trimester", "Third trimester", "Post-partum"], correctIdx: 0 },
    "Describe the classic triad, additional features, lab diagnosis, and prevention of Congenital Rubella Syndrome.",
    "1. First-trimester risk & transplacental spread\n2. Classic triad (cataract, sensorineural deafness, PDA) + blueberry muffin rash\n3. Neonatal IgM / PCR diagnosis & MMR vaccine prevention.",
    [["CRS Triad", "Cataract + Sensorineural Deafness (most common) + PDA."]]
  ),
  m(
    "covid-19-structure-patho-lab-d-vaccines",
    "SARS-CoV-2 (enveloped +ssRNA Betacoronavirus): Spike–ACE2 entry, cytokine storm, RT-PCR gold standard, and major vaccine platforms.",
    20,
    [
      { key: "core", heading: "1. Structure, Pathogenesis, Diagnosis & Vaccines", md: "- **Structure:** Enveloped, **non-segmented positive-sense ssRNA** virus; **Spike (S) protein** binds host **ACE2** (primed by TMPRSS2).\n- **Pathogenesis:** Upper airway replication → severe cases trigger dysregulated **cytokine storm (IL-6, TNF-α)** → ARDS, endothelial thrombosis (↑ D-dimer).\n- **Lab Diagnosis:** **RT-PCR** (nasopharyngeal/oropharyngeal swab — **gold standard** targeting *E, RdRp, N, ORF1ab*); Rapid Antigen Test (RAT) for fast triage.\n- **Vaccine Platforms:** **mRNA** (BNT162b2/mRNA-1273), **Viral vector** (ChAdOx1/Covishield), **Whole inactivated** (Covaxin), **Protein subunit** (Novavax/Corbevax)." },
    ],
    { stem: "Which host cellular receptor mediates SARS-CoV-2 Spike protein entry?", explanation: "SARS-CoV-2 binds ACE2 receptor via its receptor-binding domain (RBD) on the Spike glycoprotein.", options: ["CD4", "ACE2", "Sialic acid only", "CXCR4"], correctIdx: 1 },
    { stem: "Which laboratory assay is the gold standard for confirming acute SARS-CoV-2 infection?", explanation: "Real-time RT-PCR from nasopharyngeal swabs detects viral RNA with the highest sensitivity and specificity.", options: ["Gram stain", "Real-time RT-PCR", "Widal test", "Antibody IgG alone"], correctIdx: 1 },
    "Describe the structure, pathogenesis, laboratory diagnosis, and vaccine platforms for COVID-19.",
    "1. Enveloped +ssRNA Betacoronavirus (S, E, M, N proteins)\n2. ACE2 entry & cytokine storm/hypercoagulability\n3. RT-PCR gold standard vs RAT vs serology\n4. mRNA, vector, inactivated, and subunit vaccines.",
    [["SARS-CoV-2 entry receptor", "ACE2 (primed by host protease TMPRSS2)."]]
  ),
  m(
    "dermatophytoses",
    "Superficial keratinophilic fungi (*Trichophyton, Microsporum, Epidermophyton*) causing tinea infections — KOH mount & Sabouraud dextrose agar.",
    15,
    [
      { key: "core", heading: "1. Three Genera & Lab Diagnosis", md: "| Genus | Skin | Hair | Nails | Macroconidia Shape |\n| --- | --- | --- | --- | --- |\n| ***Trichophyton*** | ✅ | ✅ | ✅ | Pencil-shaped (few) |\n| ***Microsporum*** | ✅ | ✅ | ❌ | Spindle-shaped (thick rough) |\n| ***Epidermophyton*** | ✅ | ❌ | ✅ | Club/beaver-tail (clusters) |\n- **Lab:** Skin scraping/hair/nail → **10%–20% KOH wet mount** (hyaline septate hyphae + arthrospores) + **SDA** with cycloheximide/chloramphenicol.\n- **Treatment:** Topical azoles/terbinafine; **oral terbinafine / itraconazole / griseofulvin** for tinea capitis & nails." },
    ],
    { stem: "Which dermatophyte genus does NOT infect nails?", explanation: "Microsporum affects skin and hair (never nails); Epidermophyton affects skin and nails (never hair).", options: ["Trichophyton", "Microsporum", "Epidermophyton", "Candida"], correctIdx: 1 },
    { stem: "What rapid bedside microscopic mount is used to detect dermatophytes in skin scrapings?", explanation: "10%–20% potassium hydroxide (KOH) dissolves keratin, revealing clear septate hyphae and arthroconidia.", options: ["Gram stain", "10%–20% KOH wet mount", "Ziehl-Neelsen stain", "India ink"], correctIdx: 1 },
    "Classify dermatophytes by tissue involvement and outline their laboratory diagnosis.",
    "1. Tinea naming by site (capitis, corporis, pedis, cruris, unguium)\n2. Trichophyton / Microsporum / Epidermophyton table\n3. KOH mount, Wood's lamp, SDA culture, antifungal overview.",
    [["T-M-E rule", "Trichophyton = All 3; Microsporum = Skin+Hair; Epidermophyton = Skin+Nails."]]
  ),
  m(
    "entamoeba-histolytica-infections",
    "Anaerobic protozoan causing flask-shaped colonic ulcers, amoebic dysentery (trophozoites with ingested RBCs), and 'anchovy-sauce' liver abscess.",
    20,
    [
      { key: "core", heading: "1. Life Cycle, Ulcers & Diagnosis", md: "- **Infective stage:** **Quadrinucleate mature cyst** (faeco-oral contaminated water/food).\n- **Pathology:** Colon → **flask-shaped ulcers** (narrow neck, broad base) in caecum/sigmoid → bloody mucous dysentery; haematogenous spread → **anchovy-sauce pus liver abscess** (right lobe).\n- **Diagnostic hallmark:** Fresh stool wet mount showing **motile trophozoites with ingested RBCs (erythrophagocytosis)**.\n- **Treatment:** **Metronidazole** (invasive/tissue) + **luminal agent** (Diloxanide furoate / Paromomycin) to clear cysts!" },
    ],
    { stem: "Finding trophozoites containing ingested red blood cells (erythrophagocytosis) confirms:", explanation: "Only pathogenic E. histolytica (not commensal E. dispar) ingests RBCs.", options: ["Giardia lamblia", "Entamoeba histolytica", "Cryptosporidium", "Balantidium coli"], correctIdx: 1 },
    { stem: "What is the infective form of Entamoeba histolytica transmitted via contaminated water?", explanation: "The acid-resistant quadrinucleate (4-nuclei) cyst survives stomach acid to excyst in the intestine.", options: ["Trophozoite", "Quadrinucleate mature cyst", "Oocyst", "Sporozoite"], correctIdx: 1 },
    "Describe the pathogenesis, intestinal vs extraintestinal lesions, and lab diagnosis of E. histolytica.",
    "1. Quadrinucleate cyst ingestion → trophozoite invasion\n2. Flask-shaped colonic ulcers vs right-lobe anchovy-sauce liver abscess\n3. Stool microscopy (erythrophagocytosis), antigen ELISA, PCR + Metronidazole + luminal cysticide.",
    [["Amoebic ulcer shape", "Flask-shaped ulcers (narrow neck, undermined broad base)."]]
  ),
  m(
    "guidelines-for-influenza-a-h1n1-cases-table",
    "MoHFW India clinical triage categories (A, B, C) for Influenza A (H1N1) deciding home care, oseltamivir, testing, and hospitalisation.",
    15,
    [
      { key: "tbl", heading: "1. Category A, B, C Triage Table", md: "| Category | Clinical Presentation | Testing | Oseltamivir | Setting |\n| --- | --- | --- | --- | --- |\n| **Category A** | Mild fever + cough/sore throat, NO breathlessness/high risk | **Not required** | **Not required** | Home isolation (symptomatic) |\n| **Category B** | Mild illness + **high fever/severe sore throat** OR **high-risk group** (pregnancy, <5y, >65y, DM/asthma) | **Not required** | **YES (Start!)** | Home isolation |\n| **Category C** | **Red flags:** dyspnoea, chest pain, SpO₂ drop, haemoptysis, hypotension, altered sensorium | **YES (RT-PCR)** | **YES (Immediate)** | **Hospitalise (Isolation)** |" },
    ],
    { stem: "Under MoHFW H1N1 guidelines, a pregnant woman with mild fever and cough falls under which category?", explanation: "High-risk patients (pregnancy, <5y, >65y, chronic cardiac/lung/renal/DM) with mild symptoms belong to Category B — start Oseltamivir.", options: ["Category A", "Category B", "Category C", "Category D"], correctIdx: 1 },
    { stem: "Which antiviral neuraminidase inhibitor is used first-line for Category B and C H1N1 influenza?", explanation: "Oseltamivir blocks viral neuraminidase, preventing release of newly formed virions.", options: ["Acyclovir", "Oseltamivir", "Remdesivir", "Ribavirin"], correctIdx: 1 },
    "Tabulate Categories A, B, and C for Influenza A (H1N1) management and testing.",
    "1. Category A (mild, symptomatic home care)\n2. Category B (high fever or high-risk → home + Oseltamivir)\n3. Category C (red-flag distress → RT-PCR + Oseltamivir + hospitalisation).",
    [["H1N1 Category rule", "A = Supportive · B = High-risk/High-fever (+Oseltamivir) · C = Red flags (Hospital + RT-PCR)."]]
  ),
  m(
    "hookworm",
    "Ancylostoma duodenale & Necator americanus — skin-penetrating filariform larva causing ground itch, lung migration, and microcytic iron-deficiency anaemia.",
    20,
    [
      { key: "core", heading: "1. Transmission, Pathogenesis & Lab Diagnosis", md: "- **Infective form:** **Filariform larva (L3)** penetrating **intact skin** (barefoot walking).\n- **Clinical:** 'Ground itch' (entry site) → Loeffler-like cough → **chronic occult GI blood loss** (each worm draws blood + secretes anticoagulants!) → severe **iron-deficiency anaemia** & hypoalbuminaemia.\n- **Lab Diagnosis:** Stool microscopy → **non-bile-stained, colourless oval egg** with **segmented 4-blastomere ovum** and clear space.\n- **Treatment:** **Albendazole** + iron supplementation." },
    ],
    { stem: "What is the infective stage and route of entry for hookworm (Ancylostoma duodenale)?", explanation: "Barefoot contact with soil allows infective L3 filariform larvae to penetrate intact skin.", options: ["Egg via contaminated water", "Filariform larva (L3) via skin penetration", "Rhabditiform larva via inhalation", "Cyst via pork"], correctIdx: 1 },
    { stem: "The characteristic microscopic stool egg of hookworm is:", explanation: "Hookworm eggs are non-bile-stained (colourless), thin-shelled, oval, and typically contain 4 segmented blastomeres.", options: ["Bile-stained with mammillated coat", "Non-bile-stained oval egg with segmented 4-cell ovum", "Barrel-shaped with bipolar plugs", "Operculated egg"], correctIdx: 1 },
    "Describe the life cycle, mechanism of anaemia, and lab diagnosis of hookworm infection.",
    "1. Skin penetration by filariform larva → lung → swallowed → small intestine\n2. Blood sucking + anticoagulant → microcytic iron-deficiency anaemia\n3. Non-bile-stained segmented egg in stool + Albendazole.",
    [["Hookworm vs Ascaris egg", "Hookworm = Non-bile-stained, colourless, 4-blastomere; Ascaris = Bile-stained, brown, bumpy."]]
  ),
  m(
    "mechanism-of-graft-rejection",
    "Allograft rejection mechanisms spanning Hyperacute (preformed Ab), Acute (T-cell / Ab), Chronic (obliterative vasculopathy), and GVHD.",
    20,
    [
      { key: "tbl", heading: "1. Four Graft Rejection Patterns", md: "| Type | Timing | Immune Mechanism | Histology Hallmark |\n| --- | --- | --- | --- |\n| **Hyperacute** | **Minutes–hours** | **Preformed antibodies** (ABO/HLA) → Type II | Fibrinoid necrosis, widespread **thrombosis** |\n| **Acute** | **Weeks–months** | **CD4⁺/CD8⁺ T-cells** (cellular) ± donor-specific Ab | Dense interstitial lymphocytes, **endotheliitis** |\n| **Chronic** | **Months–years** | Persistent T-cell + cytokine smooth muscle growth | **Obliterative intimal fibrosis** / vascular narrowing |\n| **GVHD** | Variable | **Donor T-cells attack host** (bone marrow/liver) | Rash, diarrhoea, hepatitis |" },
    ],
    { stem: "Hyperacute renal transplant rejection occurring minutes after vascular anastomosis is caused by:", explanation: "Preformed recipient anti-ABO or anti-HLA antibodies trigger immediate complement activation and thrombosis.", options: ["CD8+ cytotoxic T-cells", "Preformed recipient antibodies (Type II)", "Delayed fibrosis", "Donor macrophages"], correctIdx: 1 },
    { stem: "Which histological finding is characteristic of chronic allograft rejection?", explanation: "Chronic vascular rejection produces concentric intimal smooth-muscle proliferation and interstitial fibrosis.", options: ["Immediate thrombosis only", "Obliterative intimal fibrosis / atherosclerosis", "Eosinophilic abscess", "Caseous granuloma"], correctIdx: 1 },
    "Classify graft rejection and explain the timing, immune mechanism, and histology of each type.",
    "1. Hyperacute (preformed Ab, minutes)\n2. Acute (cellular/humoral, weeks–months)\n3. Chronic (intimal fibrosis, months–years)\n4. GVHD & HLA/ABO cross-matching prevention.",
    [["Preventing hyperacute rejection", "ABO blood grouping + pre-transplant HLA cross-matching."]]
  ),
  m(
    "mucormycosis",
    "Fulminant angioinvasive fungal infection (*Rhizopus/Mucor*) featuring broad, ribbon-like, **non-septate hyphae with 90° branching** in DKA.",
    15,
    [
      { key: "core", heading: "1. Risk Factors, Morphology & Management", md: "- **Classic host:** **Uncontrolled Diabetic Ketoacidosis (DKA)** (acidosis releases free iron favouring fungal ketone-reductase growth!), neutropenia, high-dose steroids.\n- **Clinical:** **Rhino-orbito-cerebral** (black necrotic nasal/palatal **eschar**, orbital swelling, ophthalmoplegia, cavernous sinus thrombosis).\n- **Microscopy:** **Broad, ribbon-like, aseptate (pauciseptate) hyphae branching at ~90° (right angles)**.\n- **Treatment:** **Emergency surgical debridement** + **Liposomal Amphotericin B** + reverse DKA/steroids (**Voriconazole is INEFFECTIVE**!)." },
    ],
    { stem: "Which microscopic feature differentiates Mucorales from Aspergillus on tissue biopsy?", explanation: "Mucor/Rhizopus shows broad aseptate ribbon-like hyphae with right-angle (90°) branching.", options: ["45° narrow septate hyphae", "Broad aseptate hyphae with 90° branching", "Encapsulated budding yeasts", "Intracellular spherules"], correctIdx: 1 },
    { stem: "Which antifungal agent is the first-line medical therapy for rhino-orbito-cerebral mucormycosis?", explanation: "Liposomal Amphotericin B (followed by step-down posaconazole/isavuconazole); Mucorales are intrinsically resistant to voriconazole.", options: ["Fluconazole", "Voriconazole", "Liposomal Amphotericin B", "Caspofungin"], correctIdx: 2 },
    "Describe the risk factors, classic presentation, microscopy, and management principles of mucormycosis.",
    "1. DKA, neutropenia, steroid risk factors\n2. Black palatal/nasal eschar & orbital invasion\n3. Broad aseptate 90° hyphae (vs Aspergillus 45°)\n4. Urgent debridement + Liposomal Amphotericin B + metabolic control.",
    [["Mucorales classic triad", "DKA + Black nasal eschar + Broad 90° non-septate hyphae."]]
  ),
  m(
    "rabies-patho-c-f-lab-d-prevention-pep",
    "Bullet-shaped ssRNA Lyssavirus transmitted by saliva bite — retrograde axonal transport, Negri bodies (hippocampus), hydrophobia, and PEP categories.",
    25,
    [
      { key: "core", heading: "1. Pathogenesis, Lab & Post-Exposure Prophylaxis", md: "- **Virus:** **Bullet-shaped** enveloped negative-sense ssRNA *Rhabdovirus*.\n- **Route:** Dog/animal bite → **binds nAChR at NMJ** → retrograde axonal transport (**dynein**) to CNS → encephalitis (**hydrophobia, aerophobia**, near 100% fatal once symptomatic!).\n- **Histopathology hallmark:** **Negri bodies** (intracytoplasmic eosinophilic inclusions in **hippocampal pyramidal cells & cerebellar Purkinje cells**).\n- **PEP (Immediate wound wash 15 min with soap + water!):**\n  - **Cat I** (lick intact skin): Wash only.\n  - **Cat II** (minor scratch, no bleeding): Wash + **Vaccine**.\n  - **Cat III** (transdermal bite / blood / mucous lick): Wash + **Vaccine + Rabies Immunoglobulin (RIG)** infiltrated around wound!" },
    ],
    { stem: "Negri bodies are intracytoplasmic eosinophilic inclusions found predominantly in:", explanation: "Negri bodies concentrate in pyramidal neurons of the hippocampus (Ammon's horn) and Purkinje cells of the cerebellum.", options: ["Liver hepatocytes", "Hippocampus & cerebellar Purkinje cells", "Alveolar macrophages", "Renal tubules"], correctIdx: 1 },
    { stem: "What is the correct management for a WHO Category III bleeding dog bite in an unvaccinated person?", explanation: "Category III requires immediate soap-water washing (15 min), full vaccine schedule, AND local RIG infiltration.", options: ["Wash only", "Vaccine only", "Soap wash + Vaccine + RIG infiltration", "Antibiotics only"], correctIdx: 2 },
    "Outline the pathogenesis, Negri body diagnosis, and WHO Category I–III post-exposure prophylaxis for rabies.",
    "1. Bullet-shaped virus → NMJ → retrograde dynein transport → CNS encephalitis\n2. Hydrophobia & Negri bodies (hippocampus/Purkinje)\n3. Immediate 15-min soap wash + Category I, II, III PEP table.",
    [["WHO Cat III PEP", "15-min soap wash + Rabies Vaccine + Local RIG (never suture tightly immediately)."]]
  ),
  m(
    "transformation-transduction-conjugation",
    "Three horizontal gene-transfer mechanisms driving bacterial evolution and antibiotic resistance: Transformation, Transduction, and Conjugation.",
    20,
    [
      { key: "tbl", heading: "1. Horizontal Gene Transfer Comparison", md: "| Mechanism | Vector / Carrier | Key Requirement | Classic Example |\n| --- | --- | --- | --- |\n| **Transformation** | **Naked DNA** from environment | **Competent** recipient cell (killed by DNase!) | Griffith's *Pneumococcus* capsule switch |\n| **Transduction** | **Bacteriophage (virus)** | Phage transfer (resistant to DNase) | **Diphtheria, Cholera, Botulinum** toxins (lysogenic!) |\n| **Conjugation** | **Sex pilus (direct cell contact)** | **F-plasmid / R-plasmid** | Multi-drug resistance spread (ESBL, carbapenemase) |" },
    ],
    { stem: "Which horizontal gene transfer mechanism is completely abolished by adding DNase to the culture?", explanation: "Transformation transfers naked free DNA across the medium, so DNase destroys it before uptake.", options: ["Conjugation", "Transduction", "Transformation", "Binary fission"], correctIdx: 2 },
    { stem: "Diphtheria toxin and cholera toxin genes are famously acquired via:", explanation: "Lysogenic conversion (specialised transduction) transfers phage-encoded toxin genes into the bacterium.", options: ["Transformation", "Conjugation", "Lysogenic bacteriophage (transduction)", "Spontaneous deletion"], correctIdx: 2 },
    "Compare transformation, transduction, and conjugation with one classic example of each.",
    "1. Definitions + vector (naked DNA, phage, sex pilus)\n2. DNase sensitivity comparison\n3. Examples (Griffith pneumococcus, phage toxins, R-plasmid MDR).",
    [["Phage-encoded toxins", "Diphtheria, Cholera, Botulinum, Shiga, Erythrogenic (Streptococcus)."]]
  ),
  m(
    "transfusion-transmitted-infections",
    "Mandatory blood-bank screening pathogens preventing transfusion-transmitted infection (TTI): HIV, HBV, HCV, Syphilis, and Malaria.",
    15,
    [
      { key: "core", heading: "1. Five Mandatory Screened Infections (India)", md: "Every donated blood unit MUST be screened before release for:\n1. **HIV-1 & HIV-2** (4th-gen Ag/Ab ELISA ± NAT)\n2. **Hepatitis B (HBsAg)** (NAT shortens window period)\n3. **Hepatitis C (anti-HCV)**\n4. **Syphilis** (*T. pallidum* — VDRL / RPR / rapid test)\n5. **Malaria** (*Plasmodium* smear / RDT antigen)\n*(Also watch bacterial contamination of **platelets** stored at 20–24°C!)*" },
    ],
    { stem: "Which blood component carries the HIGHEST risk of bacterial contamination due to room-temperature storage?", explanation: "Platelet concentrates are stored at 20–24°C with constant agitation, allowing rapid bacterial growth if contaminated.", options: ["Frozen plasma", "Cryoprecipitate", "Platelet concentrates (20–24°C)", "Packed RBCs (4°C)"], correctIdx: 2 },
    { stem: "Which diagnostic method best narrows the window period for HIV, HBV, and HCV in blood banks?", explanation: "Nucleic Acid Amplification Testing (NAT) directly detects viral RNA/DNA weeks before antibodies or HBsAg appear.", options: ["Gram stain", "Nucleic Acid Testing (NAT)", "Widal test", "ESR"], correctIdx: 1 },
    "List the five mandatory transfusion-transmitted infections screened in India and explain window-period mitigation.",
    "1. Five mandatory tests (HIV 1/2, HBsAg, anti-HCV, Syphilis, Malaria)\n2. Window period & NAT benefit\n3. Donor deferral + platelet bacterial risk.",
    [["5 Mandatory Blood Tests", "HIV · HBV (HBsAg) · HCV · Syphilis · Malaria."]]
  ),
  m(
    "typhoid-case",
    "Integrated clinical reasoning case: step-ladder fever, relative bradycardia, rose spots, BASU weekly diagnostics, and first-line ceftriaxone/azithromycin.",
    20,
    [
      { key: "case", heading: "1. Classic Case Walkthrough (Educational Simulation)", md: "- **Presentation:** 22-year-old with 10 days of **step-ladder fever**, frontal headache, abdominal discomfort, **relative bradycardia (Faget sign)**, mild splenomegaly, and faint **rose spots** on trunk.\n- **Weekly Diagnostics (B-A-S-U):** **Wk 1 Blood culture** (best early!) · **Wk 2 Antibodies (Widal — O & H ≥ 4-fold rise)** · **Wk 3 Stool culture** · **Wk 4 Urine**.\n- **Treatment Principles:** **Ceftriaxone** (severe/inpatient) or **Azithromycin** (uncomplicated MDR *S. Typhi* — fluoroquinolone resistance is widespread in India!)." },
    ],
    { stem: "Pulse rate remaining lower than expected for the degree of high fever in typhoid is called:", explanation: "Faget sign (temperature-pulse dissociation / relative bradycardia) is classically seen in enteric fever.", options: ["Kussmaul sign", "Faget sign (relative bradycardia)", "Trousseau sign", "Murphy sign"], correctIdx: 1 },
    { stem: "A patient presenting on Day 4 of suspected enteric fever is BEST diagnosed by:", explanation: "Blood culture offers 80–90% sensitivity in Week 1; Widal antibodies have not risen reliably yet.", options: ["Stool culture", "Blood culture", "Widal test alone", "Urine culture"], correctIdx: 1 },
    "Analyse a typical case of enteric fever outlining clinical clues, week-wise lab diagnosis, and treatment principles.",
    "1. Step-ladder fever, Faget sign, rose spots, splenomegaly\n2. BASU weekly diagnostic table\n3. Complications (ileal perforation Wk 3, GI bleed, chronic carrier)\n4. Ceftriaxone / Azithromycin principles.",
    [["Typhoid Week 3 complication", "Peyer's patch necrosis → Ileal perforation & GI haemorrhage."]]
  ),
];
