export interface MissingMicroTopicSeed {
  chapterSlug: string;
  chapterTitle: string;
  unitSlug: "clinical-microbiology-imps" | "general-microbiology-imps";
  slug: string;
  title: string;
  originalImpName: string;
  impPriorityStars: number | null;
  summary: string;
  estimatedMinutes: number;
  extractionPage: number;
  sections: { sectionKey: string; heading: string; contentMd: string }[];
  mcqs: {
    stem: string;
    difficulty: "FOUNDATION" | "INTERMEDIATE";
    explanation: string;
    options: [string, string, string, string];
    correctIdx: 0 | 1 | 2 | 3;
  }[];
  saq: { stem: string; modelAnswerOutline: string; marks: number };
  flashcards: [string, string][];
}

function makeCase(
  chapterSlug: string,
  chapterTitle: string,
  slug: string,
  title: string,
  originalImpName: string,
  impPriorityStars: number | null,
  extractionPage: number,
  summary: string,
  vignette: string,
  labAndPatho: string,
  mgmtAndPrev: string,
  mcq1: { stem: string; explanation: string; options: [string, string, string, string]; correctIdx: 0 | 1 | 2 | 3 },
  mcq2: { stem: string; explanation: string; options: [string, string, string, string]; correctIdx: 0 | 1 | 2 | 3 },
  saqStem: string,
  saqOutline: string,
  flashcards: [string, string][]
): MissingMicroTopicSeed {
  return {
    chapterSlug,
    chapterTitle,
    unitSlug: "clinical-microbiology-imps",
    slug,
    title,
    originalImpName,
    impPriorityStars,
    summary,
    estimatedMinutes: 12,
    extractionPage,
    sections: [
      { sectionKey: "clinical_vignette", heading: "Educational Case Scenario", contentMd: `> *Educational simulation only — not a real patient record.*\n\n${vignette}` },
      { sectionKey: "lab_diagnosis", heading: "Pathogenesis & Laboratory Diagnosis", contentMd: labAndPatho },
      { sectionKey: "management_prevention", heading: "Treatment Principles & Prevention", contentMd: mgmtAndPrev },
    ],
    mcqs: [
      { ...mcq1, difficulty: "FOUNDATION" },
      { ...mcq2, difficulty: "INTERMEDIATE" },
    ],
    saq: { stem: saqStem, modelAnswerOutline: saqOutline, marks: 5 },
    flashcards,
  };
}

export const MISSING_MICRO_CASES: MissingMicroTopicSeed[] = [
  // ── GIT Cases (Page 5) ──
  makeCase(
    "gastrointestinal-git-cases",
    "Gastrointestinal (GIT) — Cases",
    "cholera-case",
    "Cholera (Case)",
    "Cholera (Case) **",
    2,
    5,
    "Acute painless profuse 'rice-water' watery diarrhoea causing severe dehydration and hypovolaemic shock, driven by cholera toxin (↑cAMP) in Vibrio cholerae.",
    "A 28-year-old traveller presents after drinking untreated water during a monsoon outbreak with sudden, painless, profuse watery stools resembling **rice water** (fishy odour, no blood/pus), vomiting, sunken eyes, cold extremities, and feeble pulse.",
    "- **Agent:** *Vibrio cholerae* O1 (**Classical vs El Tor** biotypes; Ogawa/Inaba/Hikojima) or O139.\n- **Mechanism:** **Cholera toxin (AB₅)** ADP-ribosylates Gsα → persistent **↑cAMP** → CFTR Cl⁻/water efflux into lumen.\n- **Lab Diagnosis:**\n  - **Transport medium:** **Cary–Blair** or **VR (Venkatraman–Ramakrishnan)** medium / Alkaline Peptone Water (APW).\n  - **Wet mount / Hanging drop:** **Darting ('shooting-star') motility**, immobilised by specific O1 antiserum.\n  - **Culture:** **TCBS agar** (yellow sucrose-fermenting colonies!), **string test+**, **oxidase+**.",
    "- **Cornerstone:** Immediate aggressive **fluid & electrolyte replacement** (WHO ORS / IV Ringer lactate!).\n- **Adjunct antibiotics (shortens duration):** **Doxycycline** (single dose) or **Azithromycin**.\n- **Prevention:** Safe drinking water, sanitation, oral cholera vaccines (Shanchol/Dukoral).",
    {
      stem: "Which selective solid agar yields characteristic yellow colonies of Vibrio cholerae?",
      explanation: "Vibrio cholerae ferments sucrose on Thiosulfate-Citrate-Bile Salts-Sucrose (TCBS) agar, producing yellow colonies.",
      options: ["XLD agar", "TCBS agar", "MacConkey agar", "LJ medium"],
      correctIdx: 1,
    },
    {
      stem: "What is the single most critical life-saving first step in managing severe cholera?",
      explanation: "Rapid rehydration (IV Ringer lactate for severe shock; WHO ORS for mild–moderate) reverses fatal hypovolaemia.",
      options: ["Oral antibiotics alone", "Immediate fluid and electrolyte replacement", "Anti-motility loperamide", "Antitoxin infusion"],
      correctIdx: 1,
    },
    "A young adult presents with painless rice-water stools and shock during a flood. Outline the causative agent, pathogenesis, laboratory diagnosis, and management.",
    "1. Probable diagnosis: Cholera (*V. cholerae* O1/O139).\n2. Pathogenesis: AB5 toxin → Gsα → ↑cAMP → secretory diarrhoea.\n3. Lab diagnosis: Cary–Blair/VR transport, darting motility, APW enrichment, TCBS (yellow), string test, oxidase+, serotyping.\n4. Management: Ringer lactate / ORS first + doxycycline/azithromycin + sanitation.",
    [
      ["Characteristic motility of Vibrio cholerae on hanging drop?", "Darting ('shooting-star') motility via a single polar flagellum."],
      ["Transport media recommended for stool in suspected cholera?", "Cary–Blair medium or Venkatraman–Ramakrishnan (VR) medium."],
    ]
  ),
  makeCase(
    "gastrointestinal-git-cases",
    "Gastrointestinal (GIT) — Cases",
    "hookworm-case",
    "Hookworm (Case)",
    "Hookworm (Case) **",
    2,
    5,
    "Walking barefoot in moist soil transmits filariform larvae causing iron deficiency anaemia, eosinophilia, and non-bile-stained segmented ova in stool.",
    "A 32-year-old agricultural worker who regularly walks barefoot presents with progressive fatigue, pallor, spoon-shaped nails (koilonychia), epigastric discomfort, and microcytic hypochromic anaemia (Hb 6.8 g/dL) with **eosinophilia**.",
    "- **Agents:** *Ancylostoma duodenale* (Old World) & *Necator americanus* (New World).\n- **Infective form:** **Filariform (L3) larva** (penetrates bare skin of feet → lung migration → small intestine adults suck blood!).\n- **Lab Diagnosis:**\n  - **Stool microscopy (saline/iodine):** Oval, **colourless (non-bile-stained)** egg with **thin hyaline shell**, **clear empty space** around **4-cell (blastomere) segmented ovum**.\n  - **Concentration:** Saturated salt flotation; **Harada–Mori** filter-paper culture to differentiate species larvae.\n  - **Blood:** Microcytic hypochromic anaemia + eosinophilia.",
    "- **Treatment:** **Albendazole** (400 mg single dose) or **Mebendazole** + **oral iron** supplementation.\n- **Prevention:** Wearing **footwear**, sanitary latrines, avoiding open defaecation.",
    {
      stem: "Which infective stage of hookworm penetrates intact human skin?",
      explanation: "The third-stage filariform larva (L3) in moist soil penetrates bare skin (often between toes — 'ground itch').",
      options: ["Embryonated egg", "Rhabditiform larva (L1)", "Filariform larva (L3)", "Metacercaria"],
      correctIdx: 2,
    },
    {
      stem: "Classic stool microscopy appearance of hookworm eggs is:",
      explanation: "Hookworm eggs are non-bile-stained (colourless), thin-shelled, oval, and contain a segmented ovum (usually 4 blastomeres) with a clear space.",
      options: ["Bile-stained, thick mammillated shell", "Non-bile-stained, thin shell with 4-cell segmented embryo", "Barrel-shaped with bipolar mucus plugs", "Large operculated egg"],
      correctIdx: 1,
    },
    "A barefoot farmer presents with severe iron deficiency anaemia and eosinophilia. Identify the infection, describe its egg morphology, life cycle, and lab diagnosis.",
    "1. Diagnosis: Hookworm infection (*A. duodenale* / *N. americanus*).\n2. Life cycle: filariform larva skin penetration → circulation → lungs → swallowed → jejunum blood feeding.\n3. Stool egg morphology (non-bile-stained, thin shell, clear space, 4 blastomeres).\n4. Salt flotation, Harada–Mori culture, CBC (IDA + eosinophilia), albendazole + iron + footwear.",
    [
      ["Single-largest distinction between Ascaris and Hookworm eggs?", "Ascaris eggs are bile-stained (brown) & thick/mammillated; Hookworm eggs are non-bile-stained (colourless) & thin-shelled."],
      ["Dermatitis at entry site of hookworm filariform larvae?", "'Ground itch' (maculopapular pruritic rash on feet)."],
    ]
  ),
  makeCase(
    "gastrointestinal-git-cases",
    "Gastrointestinal (GIT) — Cases",
    "amoebiasis-case",
    "Amoebiasis (Case)",
    "Amoebiasis (Case)",
    null,
    5,
    "Intestinal amoebiasis (E. histolytica) causes flask-shaped colonic ulcers, foul blood-and-mucus dysentery with few neutrophils, and haematophagous trophozoites.",
    "A 35-year-old man presents with 10 days of cramping lower abdominal pain, tenesmus, and small-volume **bloody mucoid stools** (4–5/day, mildly febrile). Fresh stool shows **erythrophagocytic motile trophozoites** and **Charcot–Leyden crystals** with *very few pus cells*.",
    "- **Agent:** *Entamoeba histolytica* (**infective stage: quadrinucleate cyst** via faeco-oral route).\n- **Pathology:** **Flask-shaped ulcers** in caecum/rectosigmoid.\n- **Lab Diagnosis:**\n  - **Fresh warm stool wet mount (within 30 min):** Motile trophozoites with **ingested RBCs (diagnostic!)**, central small karyosome.\n  - **Iodine mount:** **1–4 nucleated cysts** with **chromatoid bars**.\n  - **Antigen detection (ELISA/ICT) & PCR:** Separates pathogenic *E. histolytica* from non-pathogenic *E. dispar*!",
    "- **Tissue amoebicide:** **Metronidazole** or **Tinidazole**.\n- **Followed by luminal amoebicide:** **Diloxanide furoate** or **Paromomycin** (eradicates cysts!).",
    {
      stem: "Which microscopic finding in fresh stool definitively distinguishes pathogenic E. histolytica trophozoites from commensal E. dispar?",
      explanation: "Ingested RBCs inside motile trophozoites (erythrophagocytosis) strongly confirm invasive E. histolytica.",
      options: ["Round nucleus", "Ingested red blood cells (erythrophagocytosis)", "Cigar-shaped chromatoid bar in cyst", "Presence of yeast cells"],
      correctIdx: 1,
    },
    {
      stem: "Why are relatively FEW neutrophils seen in amoebic dysentery compared with bacillary dysentery?",
      explanation: "E. histolytica lyses host neutrophils using amoebapores and cysteine proteases, leaving predominantly RBCs and Charcot–Leyden crystals.",
      options: ["No colonic ulceration occurs", "Trophozoites lyse leukocytes enzymatically", "It is purely a viral infection", "E. histolytica stimulates neutropenia"],
      correctIdx: 1,
    },
    "Differentiate amoebic dysentery from bacillary dysentery on stool microscopy and outline the diagnostic workup of intestinal amoebiasis.",
    "1. Probable agent (*E. histolytica*, quadrinucleate cyst).\n2. Stool contrast: amoebic (dark red, foul, acidic, few pus cells, Charcot–Leyden, RBC-containing trophozoites) vs bacillary (bright red, odourless, alkaline, sheets of pus cells).\n3. Saline/iodine/trichrome microscopy, antigen ELISA, PCR.\n4. Metronidazole + luminal cyst-killer.",
    [
      ["Infective stage of Entamoeba histolytica?", "Mature quadrinucleate (4-nucleus) cyst."],
      ["Diagnostic colonic ulcer shape in amoebic colitis?", "Flask-shaped ulcer (narrow neck, broad necrotic base in submucosa)."],
    ]
  ),
  makeCase(
    "gastrointestinal-git-cases",
    "Gastrointestinal (GIT) — Cases",
    "ascaris-case",
    "Ascaris (Case)",
    "Ascaris (Case)",
    null,
    5,
    "Ascaris lumbricoides infection presents with Löffler eosinophilic pneumonitis during larval migration, colicky abdominal pain/obstruction, and bile-stained mammillated eggs.",
    "A 7-year-old boy from a rural area presents with cough, wheeze, transient lung infiltrates (**Löffler syndrome**), and **marked eosinophilia**, followed weeks later by colicky abdominal pain and passing a long cylindrical pink-white **earthworm-like worm**.",
    "- **Agent:** *Ascaris lumbricoides* (largest intestinal nematode).\n- **Infective stage:** **Embryonated egg (containing L2 larva)**.\n- **Lab Diagnosis:**\n  - **Stool microscopy:** **Bile-stained (golden-brown)** round/oval **fertilised eggs** with thick **mammillated albuminous coat** (or narrow elongated **unfertilised eggs**; decorticated eggs lack outer coat).\n  - **CBC:** Marked eosinophilia during pulmonary migration.\n  - **Imaging:** 'Whirlpool' / tram-track sign in intestinal obstruction.",
    "- **Treatment:** **Albendazole** (400 mg single dose), **Mebendazole**, or **Pyrantel pamoate** (safe in pregnancy).\n- **Prevention:** Hand hygiene, washing raw vegetables, safe excreta disposal.",
    {
      stem: "Which larval stage inside an Ascaris lumbricoides egg is infective to humans?",
      explanation: "Ingested embryonated eggs harbouring the second-stage (L2) rhabditiform larva hatch in the small intestine.",
      options: ["Unfertilised egg", "Embryonated egg (L2 larva)", "Filariform skin-penetrating larva", "Microfilaria"],
      correctIdx: 1,
    },
    {
      stem: "Transient migratory pulmonary infiltrates with peripheral eosinophilia caused by migrating Ascaris larvae are known as:",
      explanation: "Löffler syndrome represents an eosinophilic hypersensitivity reaction to larvae traversing alveolar capillaries.",
      options: ["Meigs syndrome", "Löffler syndrome", "Katayama fever", "Ramsay Hunt syndrome"],
      correctIdx: 1,
    },
    "Describe the case presentation, egg types, complications, and lab diagnosis of Ascariasis.",
    "1. Agent & infective stage (embryonated egg).\n2. Pulmonary phase (Löffler syndrome) & intestinal phase (malnutrition, volvulus/obstruction, biliary migration).\n3. Stool egg morphology: fertilised (round, bile-stained, mammillated), unfertilised (narrow, elongated, refractile granules), decorticated.\n4. Treatment (albendazole) & hygiene prevention.",
    [
      ["Three morphological forms of Ascaris eggs seen in stool?", "Fertilised mammillated, fertilised decorticated, and unfertilised (elongated, thinner shell)."],
      ["Classic surgical emergency caused by heavy Ascaris worm burden in children?", "Mechanical small-bowel obstruction / volvulus / intussusception."],
    ]
  ),

  // ── Hepatobiliary Cases (Page 5) ──
  makeCase(
    "hepatobiliary-system-cases",
    "Hepatobiliary System — Cases",
    "amoebic-liver-abscess-case",
    "Amoebic Liver Abscess (Case)",
    "Amoebic Liver Abscess (Case) ****",
    4,
    5,
    "Right-lobe solitary liver abscess with 'anchovy-sauce' odourless chocolate-brown pus following E. histolytica haematogenous spread; diagnosed by serology + imaging.",
    "A 42-year-old man with heavy alcohol intake presents with 2 weeks of **high fever, right upper quadrant (RUQ) pain** radiating to the right shoulder, tender hepatomegaly, and intercostal tenderness. Ultrasound reveals a **single large abscess in the posterosuperior right lobe**. Aspirated pus is **thick, chocolate-brown, odourless ('anchovy-sauce')**, sterile on routine culture.",
    "- **Agent:** *Entamoeba histolytica* trophozoites carried via **portal vein** to the liver (commonest: right posterosuperior lobe).\n- **Lab Diagnosis:**\n  - **Imaging:** USG / CT shows solitary right-lobe lesion.\n  - **Aspirate microscopy:** **Anchovy-sauce pus** (necrotic hepatocytes + debris, **very few WBCs**); trophozoites seen at **abscess wall** in only ~20%!\n  - **Serology (HIGHEST sensitivity >90–95%):** **ELISA / IHA** for anti-amoebic IgG (essential when stool is negative!).\n  - **PCR** of aspirate confirms species.",
    "- **Medical therapy:** **Metronidazole** (750 mg TID × 7–10 d) or **Tinidazole** → **ALWAYS follow with luminal amoebicide** (diloxanide furoate/paromomycin).\n- **Drainage:** Reserved for impending rupture, left-lobe abscess (pericardial risk), or failure after 48–72 h.",
    {
      stem: "Which diagnostic test has the highest sensitivity (>90%) for confirming Amoebic Liver Abscess?",
      explanation: "Stool microscopy is frequently negative during ALA; serum anti-amoebic antibody ELISA/IHA is >90% sensitive in endemic settings.",
      options: ["Routine stool saline mount", "Serum anti-amoebic serology (ELISA/IHA)", "Bacterial blood culture", "Widal test"],
      correctIdx: 1,
    },
    {
      stem: "Why is a luminal amoebicide mandatory even after successful Metronidazole resolution of an Amoebic Liver Abscess?",
      explanation: "Metronidazole clears tissue trophozoites but is completely absorbed proximally and fails to clear colonic luminal cysts.",
      options: ["Prevents bacterial superinfection", "Eradicates asymptomatic colonic cysts to prevent relapse", "Neutralises alcohol interaction", "Boosts liver regeneration"],
      correctIdx: 1,
    },
    "A middle-aged man presents with tender hepatomegaly and 'anchovy-sauce' aspirated pus. Discuss the likely diagnosis, pathogenesis, laboratory diagnosis, and treatment.",
    "1. Diagnosis: Amoebic Liver Abscess (*E. histolytica*).\n2. Portal venous spread → right posterosuperior lobe liquefaction necrosis.\n3. Contrast with pyogenic abscess (single vs multiple, odourless chocolate vs foul green-yellow, sterile vs bacteria+).\n4. Lab: USG, serology (ELISA >90%), aspirate PCR/wall biopsy, stool often negative.\n5. Rx: metronidazole + luminal agent ± selective aspiration.",
    [
      ["Where are E. histolytica trophozoites most likely found in an amoebic liver abscess?", "At the advancing wall/periphery of the abscess — NOT in the central necrotic pus."],
      ["Complication specific to a LEFT-lobe amoebic liver abscess?", "Rupture into the pericardial sac → fatal cardiac tamponade."],
    ]
  ),
  makeCase(
    "hepatobiliary-system-cases",
    "Hepatobiliary System — Cases",
    "hydatid-disease-case",
    "Hydatid disease (Case)",
    "Hydatid disease (Case) ****",
    4,
    5,
    "Echinococcus granulosus larval cyst in liver/lungs forming laminated/germinal membranes & hydatid sand; accidental rupture risks severe anaphylaxis.",
    "A 38-year-old shepherd with close contact with farm dogs presents with dull RUQ fullness and mild eosinophilia. Abdominal CT demonstrates a well-defined **unilocular liver cyst with internal daughter cysts ('rosette' / 'spoke-wheel' pattern)** and peripheral eggshell calcification.",
    "- **Agent:** *Echinococcus granulosus* (**dog = definitive host; sheep = intermediate; human = accidental dead-end host**).\n- **Cyst wall (3 layers):** Outer host **pericyst** → middle acellular **ectocyst (laminated)** → inner nucleated **endocyst (germinal)** producing **brood capsules & protoscolices ('hydatid sand')**.\n- **Lab Diagnosis:**\n  - **Imaging (cornerstone):** USG **WHO Gharbi classification** ('water-lily' sign if detached!).\n  - **Serology:** **ELISA / IHA / Western blot** for hydatid antibody (Arc-5).\n  - **NEVER perform blind diagnostic aspiration** → **fatal anaphylactic shock + secondary peritoneal seeding!**\n  - *(Historical: **Casoni intradermal test** — obsolete due to poor specificity.)*",
    "- **Management:** **Albendazole** (peri-procedural/medical) + **PAIR** (Puncture–Aspiration–Injection of scolicidal hypertonic saline–Reaspiration) or **surgical pericystectomy**.",
    {
      stem: "Who acts as the accidental DEAD-END host in the life cycle of Echinococcus granulosus?",
      explanation: "Humans acquire eggs from dog faeces and develop hydatid cysts, but cannot transmit infection onward to carnivores.",
      options: ["Dog", "Sheep", "Human", "Mosquito"],
      correctIdx: 2,
    },
    {
      stem: "Why is blind diagnostic needle aspiration of a suspected hepatic hydatid cyst contraindicated?",
      explanation: "Leakage of highly antigenic hydatid fluid triggers acute anaphylaxis and seeds protoscolices throughout the peritoneum.",
      options: ["Low diagnostic yield only", "Risk of anaphylactic shock and secondary hydatidosis", "Spreads hepatitis B", "Causes instant biliary cirrhosis"],
      correctIdx: 1,
    },
    "A sheep farmer presents with a calcified liver cyst containing daughter cysts. Discuss the organism, host cycle, cyst structure, lab diagnosis, and management principles.",
    "1. Diagnosis: Cystic echinococcosis / Hydatid disease (*E. granulosus*).\n2. Hosts (dog definitive, sheep intermediate, human dead-end).\n3. 3-layered cyst wall + hydatid sand (brood capsules + protoscolices).\n4. Lab: USG ('water-lily'/rosette), ELISA/IHA serology, avoid blind aspiration; historical Casoni note.\n5. Management: albendazole + PAIR / surgery.",
    [
      ["Pathognomonic X-ray/USG sign of a detached hydatid endocyst floating in fluid?", "'Water-lily' sign."],
      ["Most common organ involved in hydatid disease?", "Liver (~65–75%, right lobe), followed by lungs (~20%)."],
    ]
  ),

  // ── Skin & Soft Tissue Cases (Page 6) ──
  makeCase(
    "skin-soft-tissue-cases",
    "Skin & Soft Tissue — Cases",
    "gas-gangrene-case",
    "Gas Gangrene (Case)",
    "Gas Gangrene (Case)",
    null,
    6,
    "Fulminant myonecrosis caused mainly by Clostridium perfringens (α-toxin lecithinase), producing foul crepitus, shock, and boxcar Gram-positive bacilli with few neutrophils.",
    "A 45-year-old man sustains a deeply soiled crush injury in a road-traffic accident. Within 36 hours he develops **excruciating pain out of proportion**, bronze-dusky swollen skin, foul-smelling thin watery discharge, **palpable crepitus**, and septic shock.",
    "- **Major Agent:** ***Clostridium perfringens*** (80–90%), plus *C. novyi, C. septicum*.\n- **Principal Virulence Factor:** **α-toxin (lecithinase / phospholipase C)** — destroys RBCs, platelets, endothelial & muscle membranes → haemolysis & shock.\n- **Lab Diagnosis:**\n  - **Direct Gram stain of deep muscle/discharge:** Large **'boxcar' Gram-positive bacilli**, **spores rarely seen**, **marked absence of pus cells (neutrophils)**!\n  - **Culture (anaerobic):** **Double zone of β-haemolysis** on blood agar, **Nagler reaction+** (egg-yolk opalescence inhibited by anti-α-toxin!), **stormy fermentation** in litmus milk.\n  - **X-ray:** Gas bubbles tracking along muscle planes.",
    "- **Emergency Surgical Debridement** (lifesaving!) + **IV Penicillin G + Clindamycin** (clindamycin shuts down α-toxin synthesis!).\n- Adjunct: **Hyperbaric oxygen** (limits toxin/anaerobe spread).",
    {
      stem: "Which special laboratory test specifically demonstrates Clostridium perfringens α-toxin (lecithinase) activity on egg-yolk agar?",
      explanation: "The Nagler reaction produces opalescence around colonies on egg-yolk medium, selectively blocked by anti-α-toxin antitoxin on half the plate.",
      options: ["Elek gel test", "Nagler reaction", "Satellitism test", "CAMP test"],
      correctIdx: 1,
    },
    {
      stem: "Why is Clindamycin added to Penicillin G in acute gas gangrene?",
      explanation: "Clindamycin binds 50S ribosomes and rapidly halts bacterial protein/α-toxin synthesis (Eagle effect resistance in penicillin).",
      options: ["Neutralises endotoxins in blood", "Directly inhibits bacterial α-toxin synthesis", "Kills MRSA spores", "Prevents renal failure"],
      correctIdx: 1,
    },
    "A crush-injury patient develops rapidly spreading crepitus, dusky skin, and shock. Identify the organism, key toxin, lab diagnosis, and emergency treatment.",
    "1. Diagnosis: Gas gangrene / Clostridial myonecrosis (*C. perfringens*).\n2. Pathogenesis: anaerobic soil contamination + α-toxin (lecithinase).\n3. Lab: Gram stain (boxcar GPB, no spores, few WBCs), anaerobic culture (double haemolysis, Nagler reaction+, stormy clot in litmus milk).\n4. Emergency debridement + Penicillin G + Clindamycin + hyperbaric O₂.",
    [
      ["Characteristic appearance of C. perfringens on Gram stain of tissue exudate?", "Thick rectangular 'boxcar' Gram-positive bacilli with absent/rare spores and strikingly few neutrophils."],
      ["Classic reaction of C. perfringens in litmus milk medium?", "'Stormy fermentation' (acid clot violently disrupted by gas)."],
    ]
  ),
  makeCase(
    "skin-soft-tissue-cases",
    "Skin & Soft Tissue — Cases",
    "chicken-pox-case",
    "Chicken pox (Case)",
    "Chicken pox (Case)",
    null,
    6,
    "Varicella-Zoster Virus (VZV) primary infection causing centripetal 'dew-drop on rose-petal' rash in multiple simultaneous crops; Tzanck smear shows multinucleated giant cells.",
    "A 6-year-old unvaccinated child presents with mild fever and intensely pruritic vesicles starting on the **trunk and face**, rapidly evolving into macules, papules, vesicles (**'dew-drop on a rose petal'**), and crusts — **all stages visible simultaneously** in the same region.",
    "- **Agent:** **Varicella-Zoster Virus (VZV / HHV-3)** (dsDNA, enveloped herpesvirus; latency in dorsal root ganglia → **shingles/herpes zoster**!).\n- **Lab Diagnosis (mostly clinical; confirmed in immunocompromised/atypical):**\n  - **Tzanck smear** (scrapings from vesicle base): **Multinucleated giant cells** with Cowdry Type A intranuclear inclusions.\n  - **PCR (gold standard)**, direct fluorescent antibody (DFA), serology.\n- **Complications:** Secondary bacterial skin infection, **pneumonia (adults!)**, cerebellar ataxia, encephalitis, **Reye syndrome (avoid aspirin!)**.",
    "- **Healthy children:** Supportive care (calamine, paracetamol — **NO aspirin!**).\n- **High-risk/adults/immunocompromised:** **Acyclovir / Valacyclovir**.\n- **Prevention:** **Live attenuated Oka strain VZV vaccine**; **VZIG** post-exposure for vulnerable neonates/pregnant/immunocompromised.",
    {
      stem: "Which hallmark distribution differentiates chickenpox rash from smallpox?",
      explanation: "Varicella (chickenpox) is centripetal (dense on trunk/face) and pleomorphic (all stages present simultaneously).",
      options: ["Centrifugal and synchronous single stage", "Centripetal and pleomorphic (all stages simultaneously)", "Palms and soles only", "Painless indurated chancre"],
      correctIdx: 1,
    },
    {
      stem: "Which medication is strictly contraindicated for fever in children with chickenpox?",
      explanation: "Aspirin during VZV or influenza infection triggers acute hepatic failure and encephalopathy (Reye syndrome).",
      options: ["Paracetamol", "Aspirin", "Calamine lotion", "Acyclovir"],
      correctIdx: 1,
    },
    "Describe the clinical presentation, Tzanck smear findings, complications, and prevention of chickenpox (varicella).",
    "1. Agent: VZV (HHV-3), droplet/vesicle spread, DRG latency.\n2. Classic rash: centripetal, 'dew-drop on rose petal', pleomorphic crops.\n3. Lab: clinical + Tzanck smear (multinucleated giant cells, Cowdry A) + PCR.\n4. Complications (secondary infection, adult pneumonia, cerebellar ataxia, Reye syndrome) + acyclovir + Oka live vaccine/VZIG.",
    [
      ["Live attenuated vaccine strain used against Varicella?", "Oka strain."],
      ["Name the classic intranuclear inclusion seen in herpesvirus/VZV infections.", "Cowdry Type A (Lipschütz) eosinophilic intranuclear inclusion."],
    ]
  ),
  makeCase(
    "skin-soft-tissue-cases",
    "Skin & Soft Tissue — Cases",
    "measles-case",
    "Measles (Case)",
    "Measles (Case)",
    null,
    6,
    "Measles (Paramyxovirus) presents with 3 Cs (cough, coryza, conjunctivitis), pathognomonic Koplik spots, descending maculopapular rash, and rare fatal late SSPE.",
    "A 4-year-old unvaccinated child presents with high fever, **cough, coryza, conjunctivitis (3 Cs)**, and tiny bluish-white specks on a red base opposite the **lower 2nd molars (Koplik spots)**, followed by a blotchy **maculopapular rash starting behind the ears** and spreading downward.",
    "- **Agent:** **Measles virus** (*Morbillivirus*, Paramyxoviridae, enveloped ssRNA, single serotype!).\n- **Lab Diagnosis:**\n  - **Clinical** (fever + rash + Koplik spots).\n  - **Serum IgM ELISA** (gold standard confirmation!).\n  - **RT-PCR** (throat/nasopharyngeal swab, urine).\n  - **Histology/cytology:** **Warthin–Finkeldey** multinucleated giant cells (lymphoid tissues/respiratory secretions).\n- **Complications:** **Otitis media** (commonest), **pneumonia** (commonest cause of death!), **Vitamin A depletion/blindness**, **SSPE (Subacute Sclerosing Panencephalitis — years later!)**.",
    "- **Supportive + High-dose Vitamin A** (reduces mortality & corneal blindness!).\n- **Prevention:** **MR / MMR live attenuated vaccine (Edmonston–Zagreb strain)** at 9 months & 15–18 months (India UIP).",
    {
      stem: "Pathognomonic bluish-white mucosal lesions opposite the lower molar teeth appearing 1–2 days before the measles rash are:",
      explanation: "Koplik spots on the buccal mucosa are virtually diagnostic of measles.",
      options: ["Forchheimer spots", "Koplik spots", "Herald patch", "Nikolsky blisters"],
      correctIdx: 1,
    },
    {
      stem: "Which fatal progressive neurodegenerative complication can occur 5–10 years after childhood measles infection?",
      explanation: "Subacute Sclerosing Panencephalitis (SSPE) results from defective persistent measles virus in the CNS.",
      options: ["Guillain–Barré syndrome", "SSPE (Subacute Sclerosing Panencephalitis)", "Tabes dorsalis", "PML"],
      correctIdx: 1,
    },
    "Outline the clinical features, diagnostic tests, major complications, and preventive vaccination strategy for measles.",
    "1. Agent (Paramyxovirus, droplet, 1 serotype).\n2. Prodrome (3 Cs + Koplik spots) → descending maculopapular rash.\n3. Lab: IgM ELISA, RT-PCR, Warthin–Finkeldey giant cells.\n4. Complications (otitis media, pneumonia, Vit A deficiency, encephalitis, SSPE).\n5. High-dose Vit A + MR/MMR live vaccine.",
    [
      ["Characteristic giant cells seen in measles lymphoid tissue?", "Warthin–Finkeldey multinucleated giant cells."],
      ["Single micronutrient routinely given to children with acute measles to cut mortality?", "Vitamin A (two age-adjusted oral doses)."],
    ]
  ),

  // ── Respiratory Tract Cases (Page 7) ──
  makeCase(
    "respiratory-tract-cases",
    "Respiratory Tract — Cases",
    "pneumonia-case",
    "Pneumonia (Case)",
    "Pneumonia (Case)",
    null,
    7,
    "Acute community-acquired lobar pneumonia (S. pneumoniae) presents with fever, pleuritic chest pain, rusty sputum, bronchial breath sounds, and optochin-sensitive lancet diplococci.",
    "A 54-year-old man presents with sudden **fever, shaking chills, right pleuritic chest pain**, and **rusty blood-tinged sputum**. Chest exam shows dullness to percussion and bronchial breath sounds over the right lower zone; CXR shows homogeneous lobar consolidation.",
    "- **Classic Agent:** ***Streptococcus pneumoniae*** (most common cause of CAP).\n- **Virulence Factor:** **Polysaccharide capsule** (prevents phagocytosis; **Quellung reaction+**!).\n- **Lab Diagnosis:**\n  - **Sputum Gram stain:** **Flame-/lancet-shaped Gram-positive diplococci** with surrounding clear halo.\n  - **Culture:** **α-haemolytic 'draughtsman / carrom-coin' colonies** on blood agar.\n  - **Key ID tests:** **Optochin sensitive** (>14 mm zone), **bile soluble**, **inulin fermenting** (*contrast Viridans: resistant/insoluble!*).",
    "- **Empiric CAP treatment:** **Amoxicillin / Beta-lactam + Macrolide** (or respiratory fluoroquinolone; IV ceftriaxone + azithromycin if hospitalised).\n- **Prevention:** **PCV (conjugate)** & **PPSV23 (polysaccharide)** vaccines.",
    {
      stem: "Which rapid bench-test combination differentiates Streptococcus pneumoniae from Viridans streptococci?",
      explanation: "Pneumococci are optochin-sensitive and bile-soluble (draughtsman colonies), whereas Viridans streptococci are resistant and insoluble.",
      options: ["Bacitracin sensitive, optochin resistant", "Optochin sensitive and bile soluble", "Catalase positive and coagulase positive", "Novobiocin resistant"],
      correctIdx: 1,
    },
    {
      stem: "Which virulence factor is the single most critical determinant of invasiveness in Streptococcus pneumoniae?",
      explanation: "The antiphagocytic polysaccharide capsule enables survival in bloodstream and alveoli (targeted by PCV/PPSV vaccines).",
      options: ["M protein", "Polysaccharide capsule", "Exotoxin A", "Lecithinase"],
      correctIdx: 1,
    },
    "Discuss the microbiological workup differentiating typical pneumococcal pneumonia from atypical pneumonia.",
    "1. Probable diagnosis: CAP (*S. pneumoniae*).\n2. Virulence factors (capsule, pneumolysin, IgA1 protease).\n3. Lab: sputum Gram stain (lancet diplococci), α-haemolytic draughtsman colonies, optochin/bile solubility/Quellung.\n4. Contrast atypical agents (*Mycoplasma, Chlamydophila, Legionella* — interstitial X-ray, no beta-lactam response).",
    [
      ["Name the capsular swelling test used historically to serotype S. pneumoniae.", "Quellung (Neufeld) reaction."],
      ["Three classic causes of atypical pneumonia?", "Mycoplasma pneumoniae, Chlamydophila pneumoniae, and Legionella pneumophila."],
    ]
  ),
  makeCase(
    "respiratory-tract-cases",
    "Respiratory Tract — Cases",
    "tb-case",
    "T.B. (Case)",
    "T.B. (Case)",
    null,
    7,
    "Pulmonary TB presents with >2 weeks cough, evening fever, weight loss, and haemoptysis; diagnosed by ZN/LED smear, CBNAAT (GeneXpert + RIF resistance), and MGIT culture.",
    "A 30-year-old woman presents with **3 weeks of productive cough, evening rise of fever, drenching night sweats**, anorexia, and **4 kg weight loss**. Chest X-ray shows a right **upper-lobe cavitary infiltrate**.",
    "- **Agent:** *Mycobacterium tuberculosis* (obligate aerobe, mycolic-acid rich wall → **acid-fast**!).\n- **Lab Diagnosis (NTEP Algorithm):**\n  - **Two sputum smears (spot + morning):** **Ziehl–Neelsen (ZN) stain** (pink/red beaded rods on blue) or **auramine–rhodamine fluorescent microscopy**.\n  - **CBNAAT / GeneXpert (preferred upfront!):** Detects *M. tb* DNA **+ Rifampicin resistance (*rpoB*)** in ~2 hours.\n  - **Culture:** **LJ medium** (rough, tough, buff colonies; 4–8 weeks) or **MGIT liquid culture** (faster: ~1–2 weeks).",
    "- **Drug-sensitive TB (NTEP):** **2 HRZE** (intensive) + **4 HRE** (continuation).\n- **MDR-TB:** Resistant to **both INH & Rifampicin** → longer/shorter bedaquiline-based regimens.\n- **Prevention:** Airborne infection control + **BCG vaccine** (protects infants against severe meningeal/miliary TB!).",
    {
      stem: "Which rapid automated molecular test simultaneously detects M. tuberculosis DNA and Rifampicin resistance (rpoB mutation) within 2 hours?",
      explanation: "CBNAAT / GeneXpert MTB/RIF is the rapid frontline NAAT recommended under NTEP.",
      options: ["Widal test", "CBNAAT / GeneXpert MTB/RIF", "LJ slant alone", "ELISA IgG"],
      correctIdx: 1,
    },
    {
      stem: "Which solid egg-based medium is classically used to isolate M. tuberculosis showing 'rough, tough, and buff' colonies?",
      explanation: "Löwenstein–Jensen (LJ) medium uses malachite green to suppress contaminants and yields buff dry colonies in 4–8 weeks.",
      options: ["Blood agar", "Löwenstein–Jensen (LJ) medium", "TCBS agar", "Sabouraud agar"],
      correctIdx: 1,
    },
    "A young adult has 3 weeks of cough, evening fever, and an apical cavity. Outline the NTEP laboratory diagnosis and treatment regimen.",
    "1. Presumptive TB definition (>2 weeks cough, fever, night sweats, weight loss).\n2. Lab: 2 sputum smears (ZN/LED-FM), CBNAAT/GeneXpert (rpoB), MGIT liquid / LJ solid culture, CXR.\n3. Standard 6-month regimen: 2 HRZE + 4 HRE; MDR-TB definition (R+H resistance).\n4. Airborne precautions & BCG role.",
    [
      ["Why does M. tuberculosis appear pink/red after Ziehl–Neelsen staining?", "High mycolic acid content resists acid-alcohol decolourisation after hot carbol fuchsin uptake."],
      ["Two drugs defining Multidrug-Resistant TB (MDR-TB)?", "Isoniazid (INH) AND Rifampicin (RIF)."],
    ]
  ),
  makeCase(
    "respiratory-tract-cases",
    "Respiratory Tract — Cases",
    "covid-19-case",
    "Covid-19 (Case)",
    "Covid-19 (Case)",
    null,
    7,
    "SARS-CoV-2 binds ACE2 via Spike (S) glycoprotein; severe cases involve cytokine storm & ARDS. Gold-standard diagnosis is RT-PCR (targeting E/RdRp/N/ORF1ab genes).",
    "A 50-year-old man presents with 5 days of fever, dry cough, **loss of smell/taste (anosmia/ageusia)**, and progressive breathlessness (**SpO₂ 90% on room air**). HRCT chest shows **bilateral peripheral ground-glass opacities (GGOs)**.",
    "- **Agent:** **SARS-CoV-2** (*Betacoronavirus*, enveloped **positive-sense ssRNA** with crown-like **Spike S-protein** binding host **ACE2** + TMPRSS2).\n- **Lab Diagnosis:**\n  - **Specimens:** **Nasopharyngeal + oropharyngeal swabs** in VTM.\n  - **Gold standard:** **Real-Time RT-PCR** (E-gene screening + RdRp/N/ORF1ab confirmatory; Ct value inversely relates to viral load).\n  - **Rapid Antigen Test (RAT):** Fast point-of-care (lower sensitivity; negative symptomatic test → confirm with RT-PCR!).\n  - **Inflammatory markers:** ↑CRP, ↑D-dimer, ↑ferritin, ↑IL-6, lymphopenia.",
    "- **Mild:** Home isolation, fluids, antipyretics, SpO₂ monitoring.\n- **Moderate–Severe (hypoxia):** **Oxygen therapy + Dexamethasone** (reduces mortality!) + LMWH prophylaxis ± remdesivir/tocilizumab (per clinical severity).\n- **Prevention:** Masks, ventilation, vaccines (mRNA, viral-vector, inactivated whole-virion).",
    {
      stem: "Which host cell receptor does the SARS-CoV-2 Spike (S) protein bind to mediate viral entry?",
      explanation: "The receptor-binding domain (RBD) of SARS-CoV-2 S-protein attaches to host Angiotensin-Converting Enzyme 2 (ACE2).",
      options: ["CD4", "ACE2", "ICAM-1", "Sialic acid only"],
      correctIdx: 1,
    },
    {
      stem: "Which diagnostic assay is the gold standard for confirming acute SARS-CoV-2 infection?",
      explanation: "Real-Time Reverse Transcription PCR (rRT-PCR) from nasopharyngeal/oropharyngeal swabs detects viral RNA with highest accuracy.",
      options: ["Rapid antibody IgG", "Real-Time RT-PCR (rRT-PCR)", "Gram stain of sputum", "Blood culture"],
      correctIdx: 1,
    },
    "Outline the structure, receptor entry, diagnostic workflow (RT-PCR vs RAT), and infection-control measures for COVID-19.",
    "1. SARS-CoV-2 structure (enveloped +ssRNA, S/E/M/N proteins, ACE2 receptor).\n2. Clinical spectrum (mild URI → anosmia → viral pneumonia/ARDS + cytokine storm).\n3. Lab: NP/OP swab in VTM, rRT-PCR (gold standard) vs RAT (PoC screen), CT GGOs & biomarkers.\n4. Supportive/O₂/dexamethasone + masks/vaccines.",
    [
      ["Meaning of a LOW Ct (Cycle threshold) value on SARS-CoV-2 rRT-PCR?", "HIGH viral RNA load in the sample (fewer amplification cycles needed to cross threshold)."],
      ["Why are dexamethasone/corticosteroids reserved for hypoxic severe COVID-19?", "They dampen the late dysregulated cytokine storm; giving early in mild viral phase can worsen viral replication."],
    ]
  ),

  // ── CNS Cases (Page 8) ──
  makeCase(
    "central-nervous-system-cns-cases",
    "Central Nervous System (CNS) — Cases",
    "meningitis-case",
    "Meningitis (Case)",
    "Meningitis (Case) *",
    1,
    8,
    "Acute bacterial meningitis presents with fever, headache, neck stiffness, and photophobia; CSF shows turbid fluid, neutrophilia, ↑↑protein, and ↓↓glucose.",
    "A 19-year-old hostel student presents with acute high fever, severe headache, vomiting, **neck stiffness (Kernig/Brudzinski+)**, photophobia, and scattered **non-blanching petechiae**. Lumbar puncture reveals **turbid CSF** with 1800 WBCs/µL (92% neutrophils), protein 220 mg/dL, glucose 22 mg/dL (blood 110 mg/dL).",
    "- **Top Adult/Hostel Agents:** ***Neisseria meningitidis*** (petechiae!), ***Streptococcus pneumoniae***; *H. influenzae b* (unvaccinated children); *GBS / E. coli / Listeria* (neonates).\n- **CSF Gram Stain Clues:**\n  - **Gram-negative kidney-bean intracellular diplococci** → *N. meningitidis*\n  - **Gram-positive lancet diplococci** → *S. pneumoniae*\n  - **Gram-negative pleomorphic coccobacilli** → *H. influenzae*\n- **Culture:** Chocolate agar (heated blood) + blood agar + latex agglutination / multiplex PCR.",
    "- **Emergency Empiric IV Antibiotics (DO NOT delay for CT!):** **Ceftriaxone + Vancomycin** (+ **Ampicillin** if neonate/elderly/immunocompromised for *Listeria*!) + **Dexamethasone**.\n- **Close-contact chemoprophylaxis (meningococcal):** **Rifampicin** / Ciprofloxacin / Ceftriaxone.",
    {
      stem: "Which CSF profile classically indicates Acute Bacterial (Pyogenic) Meningitis?",
      explanation: "Bacterial meningitis consumes CSF glucose and triggers intense neutrophilic exudate with high protein.",
      options: ["Clear, lymphocytes, normal glucose", "Turbid, neutrophils, high protein, markedly low glucose", "Clear, RBCs, normal protein", "Turbid, normal glucose, eosinophils"],
      correctIdx: 1,
    },
    {
      stem: "Gram-negative kidney-shaped intracellular diplococci inside CSF neutrophils in a college student with petechiae indicate:",
      explanation: "Neisseria meningitidis causes acute meningococcal meningitis with classic purpuric/petechial rash.",
      options: ["Streptococcus pneumoniae", "Neisseria meningitidis", "Listeria monocytogenes", "Cryptococcus neoformans"],
      correctIdx: 1,
    },
    "A student presents with fever, neck stiffness, petechiae, and turbid neutrophilic CSF. Identify the likely pathogen, list CSF findings across bacterial/viral/TB meningitis, and outline lab diagnosis.",
    "1. Probable agent: *N. meningitidis* (plus age-wise table: neonate, child, adult, elderly).\n2. CSF comparison (Bacterial vs Viral vs TB vs Fungal — appearance, cells, protein, glucose).\n3. Lab: urgent Gram stain, culture (chocolate/blood), blood culture, latex agglutination/PCR.\n4. Empiric IV therapy + rifampicin contact prophylaxis.",
    [
      ["Why should CSF NOT be refrigerated if Neisseria meningitidis is suspected?", "Meningococci are fastidious and die rapidly at cold temperatures — keep CSF warm/room temp and plate immediately."],
      ["Media required to culture Haemophilus influenzae from CSF?", "Chocolate agar (supplies both Factor X [haemin] and Factor V [NAD])."],
    ]
  ),
  makeCase(
    "central-nervous-system-cns-cases",
    "Central Nervous System (CNS) — Cases",
    "rabies-case",
    "Rabies (Case)",
    "Rabies (Case) *",
    1,
    8,
    "Almost universally fatal viral encephalitis transmitted by rabid dog bite; features hydrophobia/aerophobia and pathognomonic intracytoplasmic Negri bodies.",
    "A 36-year-old man bitten on the calf by a stray dog 6 weeks ago (received NO post-exposure prophylaxis) presents with agitation, hypersalivation, and painful throat spasms triggered by attempting to drink water (**hydrophobia**) or a breeze (**aerophobia**).",
    "- **Agent:** **Rabies virus** (*Lyssavirus*, Rhabdoviridae, **bullet-shaped enveloped ssRNA**).\n- **Pathogenesis:** Enters **nicotinic ACh receptors** at NMJ → **retrograde axoplasmic transport** along peripheral nerves → CNS limbic system/brainstem → centrifugal spread to **salivary glands**.\n- **Lab Diagnosis (ante-mortem):** **RT-PCR** (saliva, nuchal skin biopsy, CSF), **direct fluorescent antibody (DFA)** on **nuchal skin hair-follicle biopsy** / corneal smear. *(Post-mortem brain biopsy: **Negri bodies** — eosinophilic intracytoplasmic inclusions in **hippocampal pyramidal cells & cerebellar Purkinje cells**!)*",
    "- **Once symptomatic: ~100% fatal** (palliative/supportive).\n- **Life-saving Post-Exposure Prophylaxis (PEP) immediately after bite:**\n  1. **Immediate wound wash** with soap & running water for **15 minutes**!\n  2. **Category III bite:** **RIG (Rabies Immunoglobulin)** infiltrated around wound!\n  3. **Cell-culture vaccine** (IM Essen 0,3,7,14,28 or ID Updated Thai Red Cross 0,3,7,28).",
    {
      stem: "Pathognomonic eosinophilic intracytoplasmic inclusions seen in hippocampal and cerebellar Purkinje neurons in rabies are:",
      explanation: "Negri bodies (masses of viral nucleocapsid protein) confirm rabies on brain histology.",
      options: ["Lewy bodies", "Negri bodies", "Guarnieri bodies", "Owl-eye inclusions"],
      correctIdx: 1,
    },
    {
      stem: "Which anatomical site is most reliable for ANTE-MORTEM fluorescent antigen detection (DFA) in suspected human rabies?",
      explanation: "Nuchal (nape of neck) skin punch biopsy samples cutaneous nerve endings around hair follicles.",
      options: ["Blood smear", "Nuchal skin biopsy (hair follicles)", "Bone marrow aspirate", "Stool sample"],
      correctIdx: 1,
    },
    "A patient develops hydrophobia weeks after an untreated stray dog bite. Describe the pathogenesis, laboratory diagnosis, and WHO Category III PEP protocol.",
    "1. Agent (bullet-shaped Rhabdovirus) & retrograde neural spread to CNS/salivary glands.\n2. Clinical features (hydrophobia, aerophobia, furious vs dumb rabies).\n3. Lab: ante-mortem (DFA nuchal skin, saliva RT-PCR) + post-mortem (Negri bodies in hippocampus/Purkinje).\n4. PEP: 15-min soap wash + RIG + vaccine schedule.",
    [
      ["Which animal bite wound wash duration is mandatory first-aid for rabies?", "Continuous soap and running water washing for at least 15 minutes."],
      ["In which category of WHO bite exposure is Rabies Immunoglobulin (RIG) mandatory?", "Category III (single/multiple transdermal bites, scratches, licks on broken skin/mucosa)."],
    ]
  ),
  makeCase(
    "central-nervous-system-cns-cases",
    "Central Nervous System (CNS) — Cases",
    "tetanus-case",
    "Tetanus (Case)",
    "Tetanus (Case)",
    null,
    8,
    "Clostridium tetani spores produce tetanospasmin blocking inhibitory glycine/GABA release → trismus (lockjaw), risus sardonicus, and opisthotonus; diagnosis is strictly clinical.",
    "A 52-year-old gardener with unknown vaccination history steps on a rusty nail and presents 9 days later with inability to open his jaw (**trismus / lockjaw**), grimacing smile (**risus sardonicus**), rigid abdomen, and painful arching of the back (**opisthotonus**) while **fully conscious**.",
    "- **Agent:** ***Clostridium tetani*** (obligate anaerobe; **'drumstick' terminal round spore**!).\n- **Mechanism:** **Tetanospasmin** (plasmid-encoded exotoxin) travels retrogradely to spinal cord **Renshaw inhibitory interneurons** → cleaves **synaptobrevin** → blocks **GABA & glycine** release → **unopposed spastic muscle contraction**.\n- **Lab Diagnosis:** **PRIMARILY CLINICAL** (Gram stain of wound often negative; culture on **Robertson's cooked meat [RCM]** rarely relied upon to start therapy!).",
    "- **Emergency management:** **Human Tetanus Immunoglobulin (HTIG)** (neutralises *unbound* toxin!) + wound debridement + **IV Metronidazole** (preferred over penicillin) + muscle relaxants/benzodiazepines + airway protection.\n- **Prevention:** **Tetanus toxoid (TT / Td / DPT)** active immunisation.",
    {
      stem: "Tetanospasmin causes rigid spastic paralysis by blocking the presynaptic release of:",
      explanation: "By cleaving synaptobrevin in inhibitory interneurons, tetanospasmin blocks GABA and glycine release.",
      options: ["Acetylcholine at NMJ", "GABA and glycine in spinal cord inhibitory interneurons", "Dopamine in basal ganglia", "Serotonin in raphe nuclei"],
      correctIdx: 1,
    },
    {
      stem: "Characteristic morphology of Clostridium tetani on Gram stain is:",
      explanation: "Spherical terminal spores give C. tetani its classic 'drumstick' or 'tennis-racket' appearance.",
      options: ["Central oval spore", "Terminal spherical 'drumstick' spore", "Non-sporing boxcar rod", "Kidney-shaped diplococci"],
      correctIdx: 1,
    },
    "A gardener presents with lockjaw, risus sardonicus, and opisthotonus after a puncture wound. Explain the mechanism of toxin action, morphology, diagnosis, and prophylaxis.",
    "1. Organism (*C. tetani*, terminal drumstick spores).\n2. Mechanism: tetanospasmin retrograde travel → synaptobrevin cleavage → ↓GABA/glycine → spastic paralysis.\n3. Diagnosis: primarily clinical (wound culture/RCM supportive only).\n4. Rx: HTIG + metronidazole + debridement + diazepam/airway + TT/Td prevention.",
    [
      ["Why does Human Tetanus Immunoglobulin (HTIG) fail to reverse established spasms?", "HTIG only neutralises free circulating toxin; toxin already bound inside CNS neurons cannot be displaced."],
      ["Contrast paralysis in Tetanus vs Botulism.", "Tetanus: spastic paralysis (blocks GABA/glycine). Botulism: flaccid paralysis (blocks ACh at NMJ)."],
    ]
  ),
  makeCase(
    "central-nervous-system-cns-cases",
    "Central Nervous System (CNS) — Cases",
    "toxoplasma-encephalitis-case",
    "Toxoplasma Encephalitis (Case)",
    "Toxoplasma Encephalitis (Case) *",
    1,
    8,
    "Opportunistic CNS reactivation in HIV (CD4 <100/µL) showing multiple ring-enhancing basal ganglia lesions; treated with pyrimethamine + sulfadiazine.",
    "A 39-year-old man with untreated HIV (**CD4 count 55 cells/µL**) presents with headache, fever, confusion, and new-onset focal seizures. Brain MRI reveals **multiple ring-enhancing lesions in the basal ganglia** and corticomedullary junction with surrounding oedema.",
    "- **Agent:** ***Toxoplasma gondii*** (obligate intracellular coccidian; **cat = definitive host**; human acquires oocysts from cat litter or tissue cysts in undercooked meat!).\n- **Lab Diagnosis:**\n  - **MRI brain + therapeutic trial response** (classic multiple ring-enhancing lesions!).\n  - **Serum IgG** (almost always positive in reactivation; negative makes TE unlikely!).\n  - **CSF PCR** (high specificity).\n  - **Biopsy (if no response in 2 weeks):** Crescentic **tachyzoites** + tissue cysts containing **bradyzoites**.\n- **Key D/D:** Primary CNS lymphoma (EBV+ — usually *solitary* lesion!).",
    "- **Treatment (DOC):** **Pyrimethamine + Sulfadiazine + Leucovorin (folinic acid)** (alternative: TMP–SMX).\n- **Prophylaxis (CD4 <100 + IgG+):** Daily **TMP–SMX (co-trimoxazole)**.",
    {
      stem: "Multiple ring-enhancing basal ganglia lesions in an HIV patient with CD4 <100/µL are most commonly caused by:",
      explanation: "Toxoplasma encephalitis (reactivation of latent bradyzoite cysts) is the commonest cause of multiple ring-enhancing brain lesions in advanced AIDS.",
      options: ["Cryptococcus neoformans", "Toxoplasma gondii", "JC virus (PML)", "Pneumocystis jirovecii"],
      correctIdx: 1,
    },
    {
      stem: "Which animal serves as the definitive host harbouring sexual reproduction of Toxoplasma gondii?",
      explanation: "Cats (felines) shed environmentally resistant oocysts containing sporozoites in their faeces.",
      options: ["Dogs", "Domestic cats (felines)", "Pigs", "Cattle"],
      correctIdx: 1,
    },
    "An HIV patient (CD4 55/µL) presents with focal seizures and multiple ring-enhancing brain lesions. Discuss the organism, lab diagnosis, differential diagnosis, and treatment.",
    "1. Diagnosis: Toxoplasma encephalitis (*T. gondii* reactivation).\n2. Definitive host (cat) & modes of transmission (oocysts, tissue cysts, transplacental).\n3. Lab: MRI (multiple ring lesions), IgG serology, CSF PCR, brain biopsy (tachyzoites/bradyzoites).\n4. D/D: Primary CNS lymphoma (solitary, EBV).\n5. Rx: pyrimethamine + sulfadiazine + folinic acid; TMP-SMX prophylaxis.",
    [
      ["Why is leucovorin (folinic acid) co-prescribed with pyrimethamine–sulfadiazine?", "To rescue host bone marrow from pyrimethamine-induced folate deficiency/myelosuppression."],
      ["Main radiological difference between Toxoplasma encephalitis and PML (JC virus)?", "Toxoplasma: ring-enhancing lesions with mass effect. PML: non-enhancing asymmetric white-matter demyelination without mass effect."],
    ]
  ),
  makeCase(
    "central-nervous-system-cns-cases",
    "Central Nervous System (CNS) — Cases",
    "ncc-case",
    "NCC (Case)",
    "NCC (Case) **",
    2,
    8,
    "Neurocysticercosis (Taenia solium larval cyst) is the leading cause of adult-onset focal epilepsy in India; diagnosed by CT/MRI scolex & serology — note: acquired by ingesting EGGS, not pork cysts!",
    "A 24-year-old vegetarian woman presents with her first episode of **focal motor seizure** progressing to generalised tonic-clonic seizure. Contrast CT brain shows a **single small ring-enhancing parietal lesion containing a central hyperdense dot ('scolex')** with mild perilesional oedema.",
    "- **Agent:** ***Taenia solium* (*Cysticercus cellulosae* larva)**.\n- **Critical Concept:** Humans acquire NCC by **ingesting *T. solium* EGGS** (faeco-orally — contaminated vegetables/water/autoinfection — **even vegetarians get it!**). *Eating undercooked measly pork causes intestinal taeniasis, NOT NCC!*\n- **Lab Diagnosis:**\n  - **CT / MRI brain (cornerstone):** **Vesicular (cyst + central scolex)** → colloidal → granular nodular → calcified stage.\n  - **Serology:** **EITB (Western blot) — gold standard** for antibodies; CSF/serum antigen ELISA.",
    "- **Acute control:** **Antiepileptic drugs** (first priority!) + **Corticosteroids** (dexamethasone — reduces oedema *before* cysticidal therapy!).\n- **Cysticidal:** **Albendazole** (± praziquantel, per lesion number/stage).\n- **Prevention:** Clean vegetable washing, hand hygiene, sanitation.",
    {
      stem: "How does a vegetarian patient acquire Neurocysticercosis (NCC)?",
      explanation: "NCC develops after accidentally ingesting Taenia solium eggs via contaminated food/water or autoinfection — NOT from eating pork.",
      options: ["Eating undercooked beef", "Ingesting Taenia solium eggs (faeco-oral contamination)", "Mosquito bite", "Drinking unpasteurised milk"],
      correctIdx: 1,
    },
    {
      stem: "Which imaging finding inside a cystic brain lesion is pathognomonic for Neurocysticercosis?",
      explanation: "Visualising an eccentric invaginated scolex ('hole-with-dot' appearance) is diagnostic of Cysticercus cellulosae.",
      options: ["Water-lily floating membrane", "Eccentric hyperdense scolex ('hole-with-dot')", "Ground-glass opacity", "Butterfly glioma"],
      correctIdx: 1,
    },
    "Explain why NCC can affect vegetarians, outline its CT/MRI diagnostic stages, serology, and why steroids precede albendazole.",
    "1. Agent: *T. solium* larval stage (*Cysticercus cellulosae*).\n2. Transmission distinction: eggs → NCC vs pork cysticerci → intestinal taeniasis.\n3. Neuroimaging stages (vesicular/scolex → colloidal → granular → calcified).\n4. Serology (EITB/Western blot).\n5. Rx: antiepileptics + steroids BEFORE albendazole (blunts inflammatory seizure surge).",
    [
      ["Why are corticosteroids given BEFORE starting albendazole in NCC?", "Killing live cysts triggers sudden intense inflammation and cerebral oedema, risking status epilepticus."],
      ["Most specific serological assay for Neurocysticercosis?", "EITB (Enzyme-linked Immunoelectrotransfer Blot / Western blot)."],
    ]
  ),
  makeCase(
    "central-nervous-system-cns-cases",
    "Central Nervous System (CNS) — Cases",
    "cryptococcal-meningitis-case",
    "Cryptococcal meningitis (Case)",
    "Cryptococcal meningitis (Case) ***",
    3,
    8,
    "Subacute encapsulated yeast meningitis in HIV (CD4 <100/µL) from pigeon droppings; diagnosed by India ink halo, Cryptococcal antigen (CrAg LFA), and urease+ colonies.",
    "A 34-year-old man with advanced HIV (**CD4 40 cells/µL**) presents with 3 weeks of dull progressive headache, low-grade fever, nausea, and blurred vision (high opening pressure!). CSF shows **lymphocytic pleocytosis**, elevated protein, low glucose, and **India ink reveals budding yeasts with wide clear halos**.",
    "- **Agent:** ***Cryptococcus neoformans*** (encapsulated yeast found in **pigeon droppings/soil**; acquired by inhalation → CNS tropism!).\n- **Virulence Factor:** Thick **polysaccharide capsule** + **melanin** (phenol oxidase).\n- **Lab Diagnosis:**\n  - **India ink / Nigrosin wet mount:** Clear unstained **halos around round budding yeasts** (~60–75% sensitive).\n  - **Cryptococcal Antigen (CrAg) — BEST/MOST SENSITIVE (>95%)!** (LFA / latex agglutination on CSF & serum).\n  - **Culture:** **SDA** (creamy mucoid colonies; **no cycloheximide!**), **Bird-seed / Niger-seed agar** (**brown colonies** from melanin!), **Urease positive!**.",
    "- **Induction:** **Liposomal Amphotericin B + Flucytosine** (2 weeks).\n- **Consolidation & Maintenance:** **Fluconazole** (until CD4 recovery).\n- **Manage raised ICP:** Serial **therapeutic lumbar punctures**!",
    {
      stem: "Which rapid test on CSF/serum has the HIGHEST sensitivity (>95%) for diagnosing Cryptococcal meningitis?",
      explanation: "Cryptococcal capsular antigen (CrAg) lateral flow assay or latex agglutination is far more sensitive and specific than India ink.",
      options: ["India ink microscopy", "Cryptococcal antigen (CrAg) assay", "Gram stain", "Ziehl–Neelsen stain"],
      correctIdx: 1,
    },
    {
      stem: "Which special culture medium produces brown-pigmented colonies of Cryptococcus neoformans due to phenol oxidase (melanin) activity?",
      explanation: "Niger-seed (bird-seed / Staib) agar detects melanin production, turning C. neoformans colonies dark brown.",
      options: ["TCBS agar", "Niger-seed (bird-seed) agar", "MacConkey agar", "Blood agar"],
      correctIdx: 1,
    },
    "An HIV patient with subacute headache shows encapsulated yeasts on CSF India ink. Identify the organism, virulence factors, lab diagnosis, and antifungal phases.",
    "1. Organism (*C. neoformans*, pigeon droppings, polysaccharide capsule + melanin).\n2. CSF profile (high opening pressure, lymphocytes, ↑protein, ↓glucose).\n3. Lab: India ink, CrAg LFA (>95%), SDA (w/o cycloheximide), Niger-seed agar (brown), Urease+.\n4. Therapy: AmB + flucytosine → fluconazole + therapeutic LPs.",
    [
      ["Why must cycloheximide be OMITTED from SDA when culturing Cryptococcus?", "Cryptococcus neoformans is inhibited by cycloheximide (unlike dermatophytes)."],
      ["Key environmental reservoir of Cryptococcus neoformans?", "Aged pigeon droppings and eucalyptus-associated soil (*C. gattii*)."],
    ]
  ),

  // ── Urogenital Cases (Page 9) ──
  makeCase(
    "urogenital-cases",
    "Urogenital — Cases",
    "uti-case",
    "UTI (Case)",
    "UTI (Case)",
    null,
    9,
    "Acute uncomplicated/febrile UTI (most commonly UPEC E. coli) diagnosed via Kass concept of significant bacteriuria (≥10⁵ CFU/mL mid-stream clean-catch urine).",
    "A 26-year-old woman presents with 2 days of burning micturition (dysuria), urinary frequency, urgency, and suprapubic tenderness. Urine dipstick is **leukocyte esterase+** and **nitrite+**. Microscopy shows **>10 pus cells/HPF** and rod-shaped bacteria.",
    "- **Commonest Agent:** **Uropathogenic *E. coli* (UPEC, ~75–85%)** (P-fimbriae!), *Klebsiella*, *Proteus* (alkaline urine/struvite stones!), *Staph. saprophyticus* (young sexually active women), *Enterococcus*.\n- **Lab Diagnosis:**\n  - **Sample:** **Clean-catch mid-stream urine (MSU)** (process within 2 h or refrigerate 4 °C).\n  - **Kass Concept (Significant Bacteriuria):** **≥10⁵ CFU/mL** (pure single organism; lower counts in catheter/suprapubic/symptomatic cases!).\n  - **Culture:** **CLED agar** (inhibits *Proteus* swarming; lactose fermenter = yellow *E. coli*!) or MacConkey + blood agar + Kirby–Bauer AST.",
    "- **Uncomplicated cystitis:** **Nitrofurantoin** (5 d) or **Fosfomycin** (single dose) or TMP–SMX.\n- **Acute pyelonephritis:** IV/oral **Ceftriaxone / Fluoroquinolone** guided by urine culture.",
    {
      stem: "According to Kass's criterion, what colony count in a clean-catch mid-stream urine sample confirms significant bacteriuria?",
      explanation: "≥10⁵ CFU/mL of a single uropathogen indicates true infection rather than urethral contamination.",
      options: ["≥10² CFU/mL", "≥10³ CFU/mL", "≥10⁵ CFU/mL", "≥10⁷ CFU/mL"],
      correctIdx: 2,
    },
    {
      stem: "Why is CLED (Cystine Lactose Electrolyte Deficient) agar preferred over standard blood agar for routine urine culture?",
      explanation: "Electrolyte deficiency prevents Proteus species from swarming across the plate, allowing accurate colony counting.",
      options: ["Kills E. coli selectively", "Prevents swarming of Proteus while differentiating lactose fermenters", "Grows Mycobacterium tuberculosis", "Detects viruses"],
      correctIdx: 1,
    },
    "Outline the specimen collection, Kass criterion, culture media, and common causative organisms for a suspected UTI case.",
    "1. Common uropathogens (UPEC, Klebsiella, Proteus, S. saprophyticus, Enterococcus).\n2. Clean-catch MSU & <2 h processing.\n3. Screening (dipstick nitrite/leukocyte esterase, pyuria).\n4. Kass concept (≥10⁵ CFU/mL).\n5. CLED agar (anti-swarming) + identification + AST.",
    [
      ["Why is the urine nitrite test NEGATIVE in some UTIs (e.g. Enterococcus / Staph. saprophyticus)?", "Gram-positive cocci lack nitrate reductase enzyme and cannot convert urinary nitrate to nitrite."],
      ["Specific virulence adhesin of UPEC promoting ascending pyelonephritis?", "P-fimbriae (pyelonephritis-associated pili) binding P-blood group antigen on urothelium."],
    ]
  ),
  makeCase(
    "urogenital-cases",
    "Urogenital — Cases",
    "syphilis-case",
    "Syphilis (Case)",
    "Syphilis (Case) ****",
    4,
    9,
    "Treponema pallidum causes painless indurated chancre (1°), palmar-plantar rash & condylomata lata (2°), and gummas/tabes dorsalis (3°); diagnosed via DGM + VDRL/RPR + TPHA/FTA-ABS.",
    "A 29-year-old man presents with a **single, painless, clean-based, indurated ulcer (hard chancre)** on the glans penis with **painless rubbery bilateral inguinal lymphadenopathy** appearing 3 weeks after unprotected sexual contact.",
    "- **Agent:** ***Treponema pallidum*** (delicate helical spirochaete; **cannot be grown on artificial media!**).\n- **Stages:** **1°** (painless hard chancre) → **2°** (coppery maculopapular rash on **palms/soles**, **condylomata lata**, snail-track mucosal ulcers) → **Latent** → **3°** (gummas, aortitis, tabes dorsalis, general paresis).\n- **Lab Diagnosis:**\n  - **Direct (1° chancre exudate):** **Dark-Ground Microscopy (DGM)** (corkscrew motility!) or Direct Fluorescent Antibody.\n  - **Non-Treponemal (Screening & Monitoring response):** **VDRL / RPR** (cardiolipin antigen; **4-fold drop = cure**; biological false+ in SLE/pregnancy/malaria).\n  - **Treponemal (Confirmatory — stay positive lifelong!):** **TPHA / TPPA / FTA-ABS**.",
    "- **Drug of Choice (ALL stages!):** **Benzathine Penicillin G** (single IM dose for early syphilis; 3 weekly doses for late latent; aqueous Pen G IV for neurosyphilis).\n- Warn about **Jarisch–Herxheimer reaction** (acute fever/myalgia within hours!).",
    {
      stem: "Which serological test best monitors response to penicillin treatment in syphilis (falls ≥4-fold after cure)?",
      explanation: "Non-treponemal quantitative titres (RPR/VDRL) decline four-fold after effective therapy, whereas treponemal tests (TPHA/FTA-ABS) usually remain positive lifelong.",
      options: ["FTA-ABS", "TPHA", "Quantitative VDRL / RPR", "Dark-ground microscopy of healed scar"],
      correctIdx: 2,
    },
    {
      stem: "A patient with a classic chancre gives a NEGATIVE undiluted VDRL but turns strongly POSITIVE upon 1:16 serum dilution. This is the:",
      explanation: "Excess antibody blocks lattice flocculation at low dilution (prozone phenomenon) — seen in early/secondary syphilis.",
      options: ["Cross-reactivity", "Prozone phenomenon", "Biological false positive", "Zone of equivalence"],
      correctIdx: 1,
    },
    "A young man has a painless indurated genital ulcer with rubbery inguinal nodes. Identify the pathogen, stages, lab diagnosis (DGM, VDRL vs TPHA), and treatment.",
    "1. Diagnosis: Primary syphilis (*T. pallidum*).\n2. Brief stages (1° chancre, 2° palms/soles + condylomata lata, latent, 3° gumma/neuro/cardio).\n3. Lab: DGM (chancre exudate), Non-treponemal (VDRL/RPR — screen/monitor, BFP, prozone), Treponemal (TPHA/FTA-ABS — confirm).\n4. Treatment: Benzathine Penicillin G + Jarisch–Herxheimer note.",
    [
      ["Why is the VDRL CSF test specific for neurosyphilis?", "True intrathecal IgG/reagin production yields positive CSF VDRL with high specificity (low sensitivity)."],
      ["What is the Jarisch–Herxheimer reaction?", "Self-limiting acute fever, chills, and rash occurring hours after penicillin kills large numbers of spirochaetes."],
    ]
  ),
  makeCase(
    "urogenital-cases",
    "Urogenital — Cases",
    "herpes-genitalis-case",
    "Herpes Genitalis (Case)",
    "Herpes Genitalis (Case)",
    null,
    9,
    "HSV-2 (mostly; HSV-1 rising) produces painful grouped vesicles/shallow ulcers on an erythematous base with tender inguinal nodes and sacral ganglion latency.",
    "A 25-year-old woman presents with dysuria, low-grade fever, **multiple painful grouped vesicles** rapidly rupturing into **shallow, tender erythematous ulcers** on the vulva, and **tender bilateral inguinal lymphadenopathy**.",
    "- **Agent:** **Herpes Simplex Virus Type 2 (HSV-2, ~80%)** & **HSV-1 (~20%)** (enveloped dsDNA; establishes latency in **sacral dorsal root ganglia** → painful recurrences!).\n- **Lab Diagnosis:**\n  - **PCR (gold standard — most sensitive & types HSV-1 vs HSV-2!)** from ulcer base fluid.\n  - **Tzanck smear:** **Multinucleated giant cells**, nuclear moulding, **Cowdry Type A** inclusions (cannot distinguish HSV-1/2 or VZV!).\n  - **Viral culture** / DFA / type-specific gG ELISA.",
    "- **Treatment:** Oral **Acyclovir / Valacyclovir / Famciclovir** (shortens episode; daily suppressive therapy for frequent recurrences).\n- **Obstetric pearl:** Active lesions at delivery → **Caesarean section** to prevent neonatal herpes!",
    {
      stem: "Which anatomical ganglion harbours latent HSV-2 between recurrent attacks of genital herpes?",
      explanation: "HSV-1 typically sleeps in the trigeminal ganglion, whereas HSV-2 establishes latency in sacral (S2–S4) dorsal root ganglia.",
      options: ["Trigeminal ganglion", "Sacral dorsal root ganglia", "Celiac ganglion", "Anterior horn cells"],
      correctIdx: 1,
    },
    {
      stem: "What is the key clinical difference between primary genital ulcers of Syphilis and Herpes Genitalis?",
      explanation: "Syphilis forms a single painless indurated ulcer with painless nodes; HSV produces multiple painful grouped vesicles/ulcers with tender nodes.",
      options: ["Syphilis is painful and vesicular", "Herpes produces multiple painful grouped vesicles/ulcers vs single painless hard chancre in syphilis", "Both are painless", "HSV has no lymphadenopathy"],
      correctIdx: 1,
    },
    "Describe the presentation, differential diagnosis of genital ulcers, laboratory confirmation, and prevention of neonatal transmission in Herpes Genitalis.",
    "1. Agent (HSV-2 > HSV-1; sacral DRG latency).\n2. Clinical: painful grouped vesicles → shallow ulcers + tender nodes.\n3. Genital ulcer D/D (Syphilis painless hard, Chancroid painful ragged, LGV transient, Donovanosis beefy red).\n4. Lab: PCR (gold standard), Tzanck smear (giant cells + Cowdry A).\n5. Rx: Acyclovir/Valacyclovir + C-section if active at term.",
    [
      ["Limitation of the Tzanck smear in suspected genital herpes?", "Cannot differentiate HSV-1, HSV-2, or Varicella-Zoster Virus (all form identical multinucleated giant cells)."],
      ["Why is maternal primary HSV infection in late 3rd trimester especially dangerous?", "High neonatal transmission risk during vaginal delivery because maternal protective IgG has not yet crossed the placenta."],
    ]
  ),
  makeCase(
    "urogenital-cases",
    "Urogenital — Cases",
    "gonococcal-urethritis-case",
    "Gonococcal urethritis (Case)",
    "Gonococcal urethritis (Case) ***",
    3,
    9,
    "Neisseria gonorrhoeae causes acute purulent urethral discharge 2–5 days post-exposure; Gram stain shows intracellular kidney-shaped Gram-negative diplococci in neutrophils.",
    "A 27-year-old man presents 3 days after unprotected exposure with severe burning urination and **profuse thick yellow-green purulent urethral discharge**. Urethral smear Gram stain shows **numerous neutrophils packed with Gram-negative kidney-bean-shaped diplococci**.",
    "- **Agent:** ***Neisseria gonorrhoeae*** (non-capsulated, **pili** mediate attachment & antigenic variation, **Opa proteins, IgA1 protease, LOS**).\n- **Lab Diagnosis:**\n  - **Direct Gram stain (males: >95% sensitive!):** Intracellular **Gram-negative diplococci** with adjacent sides flattened.\n  - **Transport & Selective Culture:** **Amies/Stuart medium** → **Thayer–Martin / Modified New York City agar** (contains **VCN**: Vancomycin, Colistin, Nystatin to suppress flora!).\n  - **Identification:** **Oxidase+**, **ferments Glucose ONLY** (*contrast Meningococcus: Glucose + Maltose!*).\n  - **NAAT (PCR):** Preferred non-invasive gold standard (urine/swab; also co-tests ***Chlamydia trachomatis***!).",
    "- **Dual Empiric Regimen:** Single-dose **IM Ceftriaxone** (covers gonococcus) **+ Doxycycline / Azithromycin** (covers co-existing *Chlamydia trachomatis* NGU!).\n- **Treat sexual partner(s)!**",
    {
      stem: "Which carbohydrate fermentation pattern distinguishes Neisseria gonorrhoeae from Neisseria meningitidis?",
      explanation: "N. gonorrhoeae ferments glucose only; N. meningitidis ferments both glucose and maltose.",
      options: ["Glucose and maltose", "Glucose only", "Maltose and sucrose", "Lactose only"],
      correctIdx: 1,
    },
    {
      stem: "What is the function of Vancomycin, Colistin, and Nystatin (VCN) inside Thayer–Martin agar?",
      explanation: "VCN selectively suppresses contaminating Gram-positive bacteria (Vancomycin), Gram-negative rods (Colistin), and fungi (Nystatin) so gonococci grow cleanly.",
      options: ["Stimulates capsule formation", "Inhibits contaminating Gram+, Gram− rods, and fungi", "Detects penicillin resistance", "Turns colonies yellow"],
      correctIdx: 1,
    },
    "A male presents with purulent urethral discharge and intracellular Gram-negative diplococci. Discuss virulence factors, culture/biochemical diagnosis, and treatment.",
    "1. Diagnosis: Acute gonococcal urethritis (*N. gonorrhoeae*).\n2. Virulence: pili (phase/antigenic variation), Opa, IgA1 protease, LOS.\n3. Lab: Gram stain (male >95%), Amies transport, Thayer–Martin (VCN), Oxidase+, Glucose-only fermenter, NAAT.\n4. Dual therapy (Ceftriaxone + Doxycycline for *Chlamydia*) + partner treatment.",
    [
      ["Why is Ceftriaxone routinely paired with Doxycycline/Azithromycin in urethritis?", "High rate of asymptomatic co-infection with Chlamydia trachomatis (NGU)."],
      ["Mnemonic to differentiate N. gonorrhoeae vs N. meningitidis sugar fermentation?", "Gonococci = Glucose only; Meningococci = Maltose + Glucose."],
    ]
  ),
];
