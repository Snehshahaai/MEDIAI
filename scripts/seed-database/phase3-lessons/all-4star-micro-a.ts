import type { Phase3LessonSeed } from "./types";

export const REMAINING_4STAR_MICRO_A: Phase3LessonSeed[] = [
  {
    subject: "MICROBIOLOGY",
    topicSlug: "graft-versus-host-disease",
    summary:
      "Billingham's three criteria for GVHD, acute vs chronic manifestations (skin, GI, liver triad), and prevention strategies in allogeneic bone marrow/HSCT transplantation.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "criteria-types",
        heading: "1. Billingham's Criteria & Acute vs Chronic GVHD",
        contentMd:
          "**Three Prerequisites (Billingham):** (1) Graft contains **immunocompetent T cells**, (2) Host bears **foreign HLA antigens**, (3) Host is **immunocompromised** (cannot reject graft!).\n- **Classic Risk:** **Allogeneic haematopoietic stem cell transplant (HSCT)** (also liver/bowel or non-irradiated blood transfusion in SCID!).\n- **Acute GVHD (<100 days):** Classic **Triad — Maculopapular rash (palms/soles), watery/bloody diarrhoea, cholestatic jaundice** (hepatic failure).\n- **Chronic GVHD (>100 days):** Scleroderma-like skin fibrosis, **sicca syndrome**, bronchiolitis obliterans.\n- **Prevention:** HLA matching, **T-cell depletion**, **immunosuppression (tacrolimus/cyclosporine + methotrexate)**, **gamma-irradiation of blood products** in severely immunocompromised patients.",
      },
    ],
    mcqs: [
      {
        stem: "Which three target organs form the classic clinical triad of Acute Graft-versus-Host Disease (GVHD)?",
        difficulty: "FOUNDATION",
        explanation: "Donor T cells attack rapidly dividing epithelial surfaces of the Skin (rash), GI tract (diarrhoea), and Liver (biliary duct injury/jaundice).",
        options: [
          { label: "A", text: "Skin, GI tract, and Liver", isCorrect: true, explanation: "Correct: classic acute GVHD triad." },
          { label: "B", text: "Brain, Pancreas, and Thyroid", isCorrect: false, explanation: "Incorrect." },
          { label: "C", text: "Kidney, Retina, and Heart", isCorrect: false, explanation: "Incorrect." },
          { label: "D", text: "Bones, Joints, and Spleen", isCorrect: false, explanation: "Incorrect." },
        ],
      },
    ],
    saq: {
      stem: "State Billingham's criteria for GVHD, describe acute GVHD clinical triad, and list prevention methods (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Criteria: Immunocompetent graft T cells, HLA mismatch, immunocompromised host.\nAcute (<100 d): Skin rash, GI diarrhoea, liver cholestasis/jaundice. Chronic (>100 d): scleroderma-like fibrosis.\nPrevention: HLA matching, calcineurin inhibitor + methotrexate, gamma-irradiation of blood products.",
    },
    flashcards: [
      { front: "Why are blood products gamma-irradiated for SCID / HSCT patients?", back: "To inactivate viable donor lymphocytes and prevent fatal transfusion-associated GVHD." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "acute-rheumatic-fever",
    summary:
      "Non-suppurative post-streptococcal autoimmune complication (Jones Criteria): molecular mimicry, ASO/anti-DNase B diagnosis, and Benzathine Penicillin secondary prophylaxis.",
    estimatedMinutes: 20,
    sections: [
      {
        sectionKey: "jones-lab",
        heading: "1. Pathogenesis & Revised Jones Criteria (`JONES`)",
        contentMd:
          "- **Trigger:** **Group A β-haemolytic *Streptococcus* (*S. pyogenes*) PHARYNGITIS** (2–3 wk latent period; *Type II HS molecular mimicry*: M protein ↔ cardiac myosin).\n- **Major Criteria (`J♥NES`):** **J**oints (**migratory polyarthritis**), **♥** Carditis (**pancarditis**, mitral valve commonest), **N**odules (subcutaneous), **E**rythema marginatum, **S**ydenham chorea.\n- **Evidence of Preceding GAS Infection (mandatory!):** **Elevated ASO titre** (>200 Todd units), **anti-DNase B**, throat culture / rapid antigen.\n- **Diagnosis:** **2 Major** OR **1 Major + 2 Minor** (fever, arthralgia, ↑ESR/CRP, prolonged PR interval) **+ evidence of preceding GAS**.\n- **Prevention:** **IM Benzathine Penicillin G** every 3–4 weeks for secondary prophylaxis.",
      },
    ],
    mcqs: [
      {
        stem: "Which serological test rises most reliably in Acute Rheumatic Fever following Group A Streptococcal pharyngitis?",
        difficulty: "FOUNDATION",
        explanation: "Anti-Streptolysin O (ASO) titre is elevated in ~80–85% of ARF cases following pharyngitis (anti-DNase B rises reliably after skin/impetigo infections too).",
        options: [
          { label: "A", text: "ASO (Anti-Streptolysin O) titre", isCorrect: true, explanation: "Correct: primary serological marker of recent GAS pharyngitis." },
          { label: "B", text: "Widal test", isCorrect: false, explanation: "Enteric fever." },
          { label: "C", text: "VDRL test", isCorrect: false, explanation: "Syphilis screening." },
          { label: "D", text: "India ink stain", isCorrect: false, explanation: "Cryptococcal meningitis." },
        ],
      },
    ],
    saq: {
      stem: "Explain the pathogenesis, Revised Jones Criteria, and laboratory diagnosis of Acute Rheumatic Fever (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Pathogenesis: GAS pharyngitis → Type II HS molecular mimicry (M protein vs myosin).\nJones Major: Joint (migratory polyarthritis), Carditis (pancarditis), Nodules, Erythema marginatum, Sydenham chorea. Minor: fever, ↑ESR/CRP, ↑PR interval.\nLab: ASO titre, anti-DNase B, throat culture/RADT. Prophylaxis: Benzathine Penicillin G.",
    },
    flashcards: [
      { front: "Pathognomonic myocardial histology lesion in Rheumatic Heart Disease?", back: "Aschoff body (fibrinoid necrosis + Anitschkow caterpillar cells + Aschoff giant cells)." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "bancroftian-filariasis",
    summary:
      "Wuchereria bancrofti lymphatic filariasis: Culex mosquito vector, nocturnal periodicity of sheathed microfilariae, hydrocoele/elephantiasis, and DEC/ICT diagnosis.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "lifecycle-lab",
        heading: "1. Vector, Pathogenesis & Laboratory Diagnosis",
        contentMd:
          "- **Parasite & Vector:** ***Wuchereria bancrofti*** (nematode); vector = ***Culex quinquefasciatus*** (night-biting).\n- **Pathogenesis:** Adult worms obstruct **inguinal/scrotal lymphatics** → lymphangitis, **hydrocoele**, chyluria, non-pitting **elephantiasis**; **Tropical Pulmonary Eosinophilia (TPE)** (marked eosinophilia, wheeze).\n- **Lab Diagnosis:**\n  - **Midnight Peripheral Blood Smear (10 PM – 2 AM):** Demonstrates **nocturnal periodicity** of **sheathed microfilariae** (**tail tip FREE of nuclei!** — vs *Brugia malayi*, which has 2 terminal nuclei!).\n  - **DEC Provocation Test:** Daytime test after low-dose DEC.\n  - **Antigen detection (ICT / FTS):** Rapid card test — **no midnight sampling needed!**",
      },
    ],
    mcqs: [
      {
        stem: "Why is peripheral blood classically collected between 10 PM and 2 AM to detect Wuchereria bancrofti microfilariae?",
        difficulty: "FOUNDATION",
        explanation: "W. bancrofti displays nocturnal periodicity matching the night-biting peak of its Culex vector.",
        options: [
          { label: "A", text: "Microfilariae exhibit nocturnal periodicity in peripheral blood", isCorrect: true, explanation: "Correct: peak circulation coincides with Culex mosquito feeding." },
          { label: "B", text: "Worms disintegrate in daylight", isCorrect: false, explanation: "They reside in pulmonary capillaries during the day." },
          { label: "C", text: "Eosinophils vanish at midnight", isCorrect: false, explanation: "Incorrect." },
          { label: "D", text: "Giemsa stain only works at night", isCorrect: false, explanation: "Incorrect." },
        ],
      },
    ],
    saq: {
      stem: "Describe the vector, clinical manifestations, and laboratory diagnosis of Bancroftian filariasis (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Vector: Culex quinquefasciatus. Features: Hydrocoele, lymphadenitis, chyluria, non-pitting elephantiasis, TPE.\nLab: Midnight smear (sheathed microfilaria, tail tip free of nuclei vs B. malayi), DEC provocation test, ICT/FTS rapid antigen, USG ('filarial dance sign'). Treatment: DEC (+ albendazole in MDA).",
    },
    flashcards: [
      { front: "Microfilaria tail difference: W. bancrofti vs B. malayi?", back: "W. bancrofti = NO nuclei in tail tip · B. malayi = 2 distinct terminal nuclei in tail tip." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "systemic-candidiasis",
    summary:
      "Invasive opportunistic yeast infection (Candida albicans & non-albicans): risk factors, germ tube test (Reynolds-Braude phenomenon), CHROMagar, and echinocandin/amphotericin principles.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "diagnosis",
        heading: "1. Risk Factors, Morphology & Laboratory Diagnosis",
        contentMd:
          "- **Predisposing Factors:** Broad-spectrum antibiotics, **central venous catheters / TPN**, **neutropenia**, diabetes, ICU stay, corticosteroids, HIV.\n- **Manifestations:** **Candidaemia**, endocarditis, hepatosplenic candidiasis, endophthalmitis, renal abscesses.\n- **Lab Diagnosis:**\n  - **Gram stain:** **Oval Gram-positive budding yeast with pseudohyphae**.\n  - **Culture:** **SDA** (creamy white pasty colonies); **CHROMagar Candida** (species ID — *C. albicans* = **green**).\n  - **Germ Tube Test (*Reynolds-Braude phenomenon*):** Incubate in human serum at **37°C for 2–4 h** → **tube-like extension without constriction** = ***C. albicans***!\n  - **Cornmeal agar (Dalmau):** **Chlamydospores** (*C. albicans*).\n  - **Serology:** **1,3-β-D-glucan** (pan-fungal invasive marker!).",
      },
    ],
    mcqs: [
      {
        stem: "Which rapid test differentiates Candida albicans from most non-albicans Candida species in 2–4 hours?",
        difficulty: "FOUNDATION",
        explanation: "The Germ Tube Test (Reynolds-Braude phenomenon) in serum at 37°C is positive specifically for C. albicans (and C. dubliniensis).",
        options: [
          { label: "A", text: "Germ tube test (Reynolds-Braude phenomenon)", isCorrect: true, explanation: "Correct: rapid phenotypic test for C. albicans." },
          { label: "B", text: "India ink capsule stain", isCorrect: false, explanation: "Used for Cryptococcus neoformans." },
          { label: "C", text: "Elek gel precipitation", isCorrect: false, explanation: "Used for Corynebacterium diphtheriae." },
          { label: "D", text: "Catalase tube test", isCorrect: false, explanation: "Used for Staphylococcus vs Streptococcus." },
        ],
      },
    ],
    saq: {
      stem: "List risk factors and describe the laboratory diagnosis of systemic candidiasis (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Risks: ICU, CVC/TPN, neutropenia, broad-spectrum antibiotics, steroids, DM.\nLab: Blood culture, Gram stain (budding yeast + pseudohyphae), SDA/CHROMagar, Germ tube test (37°C serum, 2–4 h), chlamydospores on cornmeal agar, 1,3-β-D-glucan. Treatment: Echinocandin (1st line invasive) / Amphotericin B.",
    },
    flashcards: [
      { front: "Key distinguishing feature of Germ Tube vs Pseudohyphae?", back: "True germ tube has NO constriction at the point of origin from the mother yeast cell; pseudohyphae show a pinched constriction." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "shigella-patho-lab-d",
    summary:
      "Bacillary dysentery (S. dysenteriae, S. flexneri, S. boydii, S. sonnei): low infective dose, Shiga toxin, M-cell invasion, MacConkey/XLD culture, and non-motile TSI profile.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "patho-lab",
        heading: "1. Species, Pathogenesis & Laboratory Diagnosis",
        contentMd:
          "- **Four Species:** *S. dysenteriae* (most severe — **Shiga toxin** → **HUS**!), *S. flexneri* (commonest in India!), *S. boydii*, *S. sonnei* (mildest).\n- **Key traits:** **Non-motile**, **non-lactose-fermenting** (except late *S. sonnei*), **NO H2S**, **NO gas**, **very low infective dose (10–100 organisms!)**.\n- **Pathogenesis:** Invades **M cells** → escapes phagosome → actin-rocket cell-to-cell spread → **shallow mucosal ulcers** → **bloody mucoid dysentery with pus cells**.\n- **Lab Diagnosis:** Fresh stool/rectal swab (transport: **Sach's buffered glycerol saline**) → **Microscopy:** *sheets of RBCs + pus cells (PMNs)* → **Culture:** **MacConkey** (pale NLF), **XLD** (red/pink colonies **without black centre!**), **TSI = K/A, NO gas, NO H2S**, confirmed by slide agglutination.",
      },
    ],
    mcqs: [
      {
        stem: "How does Shigella typically differ from Salmonella on Triple Sugar Iron (TSI) agar and motility testing?",
        difficulty: "FOUNDATION",
        explanation: "Shigella is non-motile and produces K/A with NO gas and NO H2S, whereas Salmonella Typhi is motile and produces trace H2S.",
        options: [
          { label: "A", text: "Shigella is non-motile and produces NO H2S or gas (K/A)", isCorrect: true, explanation: "Correct: classic biochemical differentiation." },
          { label: "B", text: "Shigella produces abundant H2S and gas", isCorrect: false, explanation: "Characteristic of Proteus / non-typhoidal Salmonella." },
          { label: "C", text: "Shigella exhibits darting motility", isCorrect: false, explanation: "Characteristic of Vibrio cholerae." },
          { label: "D", text: "Shigella forms bright yellow colonies on TCBS", isCorrect: false, explanation: "Vibrio cholerae." },
        ],
      },
    ],
    saq: {
      stem: "Describe the pathogenesis, toxin-mediated complication, and laboratory diagnosis of Shigellosis (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Species: dysenteriae (Shiga toxin → HUS), flexneri, boydii, sonnei. Low ID (10–100).\nPatho: M-cell invasion, actin tail spread, colonic ulcers, bloody/mucoid stools with pus cells.\nLab: Sach's transport, microscopy (PMNs+RBCs), MacConkey (NLF), XLD (red, no black centre), non-motile, TSI K/A no gas/no H2S, serogrouping.",
    },
    flashcards: [
      { front: "Receptor targeted by Shiga toxin on glomerular endothelium (causing HUS)?", back: "Gb3 (globotriaosylceramide) — cleaves 60S ribosomal 28S rRNA, halting protein synthesis." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "amoebic-liver-abscess",
    summary:
      "Most common extraintestinal manifestation of Entamoeba histolytica: right-lobe 'anchovy-sauce' pus, trophozoite microscopy, serology/PCR, and metronidazole + luminal amoebicide.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "clinical-lab",
        heading: "1. Pathogenesis, Features & Laboratory Diagnosis",
        contentMd:
          "- **Organism:** ***Entamoeba histolytica*** (infective stage = **quadrinucleate cyst**; invasive stage = **trophozoite** with **erythrophagocytosis**!).\n- **Classic Presentation:** Right upper quadrant pain, fever, tender hepatomegaly; **right posterior-superior lobe** solitary abscess filled with **thick reddish-brown 'anchovy-sauce' pus** (necrotic hepatocytes — *usually sterile!*).\n- **Lab Diagnosis:**\n  - **USG / CT liver:** Solitary right-lobe lesion.\n  - **Aspirate microscopy:** Trophozoites found mainly at the **abscess wall** (last portion aspirated!).\n  - **Serology (Gold adjunct in extraintestinal):** **IgG ELISA / IHA** (**>90% sensitive!**), **PCR**.\n  - **Note:** Stool microscopy is **often NEGATIVE** in amoebic liver abscess!\n- **Treatment:** **Metronidazole** (tissue amoebicide) **+** **luminal agent (Diloxanide furoate / Paromomycin)** to eradicate cysts.",
      },
    ],
    mcqs: [
      {
        stem: "Where are Entamoeba histolytica trophozoites most likely to be recovered when aspirating an Amoebic Liver Abscess?",
        difficulty: "INTERMEDIATE",
        explanation: "The central anchovy-sauce fluid is mostly necrotic liver debris; active trophozoites invade along the inner wall (last fraction aspirated).",
        options: [
          { label: "A", text: "Near the peripheral abscess wall (last fraction aspirated)", isCorrect: true, explanation: "Correct: active trophozoites line the viable margin." },
          { label: "B", text: "In the peripheral blood smear at midnight", isCorrect: false, explanation: "Wuchereria bancrofti." },
          { label: "C", text: "Exclusively in urine sediment", isCorrect: false, explanation: "Incorrect." },
          { label: "D", text: "Only on throat swab", isCorrect: false, explanation: "Incorrect." },
        ],
      },
    ],
    saq: {
      stem: "Describe the pathogenesis, anchovy-sauce abscess features, and laboratory diagnosis of Amoebic Liver Abscess (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Route: Portal venous spread of E. histolytica trophozoites from flask-shaped colonic ulcers.\nGross: Right-lobe solitary abscess, anchovy-sauce pus.\nLab: USG/CT, IgG ELISA (>90% +), PCR, wall aspirate microscopy (stool often negative!).\nRx: Metronidazole + luminal amoebicide (paromomycin/diloxanide).",
    },
    flashcards: [
      { front: "Key microscopy hallmark confirming pathogenic E. histolytica trophozoites?", back: "Erythrophagocytosis (ingested RBCs inside the cytoplasm)." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "hydatid-disease",
    summary:
      "Cystic echinococcosis (Echinococcus granulosus): dog definitive host, sheep/human intermediate host, hydatid cyst layers, anaphylaxis caution, Casoni/ELISA/USG diagnosis.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "cyst-lab",
        heading: "1. Hosts, Cyst Structure & Diagnosis",
        contentMd:
          "- **Definitive host:** **Dog** (adult tapeworm); **Intermediate host:** **Sheep / Cattle** (**humans are accidental dead-end hosts!**).\n- **Three Hydatid Cyst Layers:** **Pericyst** (host fibrous capsule) · **Ectocyst** (acellular laminated hyaline membrane) · **Endocyst** (inner nucleated **germinal layer** producing brood capsules & **protoscolices / 'hydatid sand'**).\n- **Key Organ:** **Liver (right lobe, 60–70%)**, Lungs (20%). **CRITICAL HAZARD:** Cyst rupture spills antigenic fluid → **fatal Type I anaphylaxis** & secondary seeding!\n- **Lab Diagnosis:** **USG ('water-lily sign' / rosette / daughter cysts)**, **Serology (IgG ELISA / IHA)**, microscopic **hydatid sand (hooklets)** *(avoid blind needle biopsy due to anaphylaxis!)*. Historical skin test: **Casoni test**.",
      },
    ],
    mcqs: [
      {
        stem: "In the life cycle of Echinococcus granulosus, what role do humans play?",
        difficulty: "FOUNDATION",
        explanation: "Dogs are the definitive host harbouring adult worms; humans accidentally ingest eggs and act as dead-end intermediate hosts forming hydatid cysts.",
        options: [
          { label: "A", text: "Accidental (dead-end) intermediate host", isCorrect: true, explanation: "Correct: harbour larval hydatid cysts." },
          { label: "B", text: "Primary definitive host", isCorrect: false, explanation: "Dogs/canids are the definitive host." },
          { label: "C", text: "Insect vector", isCorrect: false, explanation: "No insect vector involved." },
          { label: "D", text: "Free-living soil stage", isCorrect: false, explanation: "Incorrect." },
        ],
      },
    ],
    saq: {
      stem: "Describe the hosts, structure of a hydatid cyst, and laboratory diagnosis of Hydatid disease (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Hosts: Dog (definitive), sheep (intermediate), human (accidental dead-end).\nLayers: Pericyst (host), Ectocyst (acellular laminated), Endocyst (germinal → brood capsules/hydatid sand).\nLab: USG (water-lily sign/daughter cysts), CT, IgG ELISA, microscopy of hooklets (NO blind aspiration — anaphylaxis!). Rx: Albendazole + PAIR/surgery.",
    },
    flashcards: [
      { front: "Why is blind percutaneous biopsy strictly avoided in suspected Hydatid cyst?", back: "Spillage of hydatid fluid can trigger fatal Type I anaphylactic shock and peritoneal dissemination." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    topicSlug: "gas-gangrene-patho-lab-d",
    summary:
      "Clostridial myonecrosis (Clostridium perfringens): α-toxin lecithinase, crepitant tissue necrosis, box-car Gram+ rods, Nagler's reaction, and stormy clot in litmus milk.",
    estimatedMinutes: 15,
    sections: [
      {
        sectionKey: "patho-lab",
        heading: "1. Pathogenesis & Classic Laboratory Diagnosis",
        contentMd:
          "- **Main Agent:** ***Clostridium perfringens*** (Type A) — anaerobic, spore-forming, **box-car shaped Gram-positive bacillus**, **non-motile**, **capsulated**.\n- **Principal Virulence Factor:** **Alpha-toxin (lecithinase / phospholipase C)** → hydrolyses cell-membrane phospholipids → massive **myonecrosis, intravascular haemolysis, shock**.\n- **Clinical:** Crush/contaminated wound → **severe pain out of proportion**, foul-smelling gas (**crepitus**!), bronze-black skin.\n- **Lab Diagnosis:**\n  - **Direct smear:** Large Gram+ box-car rods with **striking ABSENCE of pus cells** (destroyed by toxin!).\n  - **Blood agar (anaerobic):** **Double zone of haemolysis** (target haemolysis — inner θ, outer α).\n  - **Nagler's Reaction:** Egg-yolk agar with **anti-α-toxin antitoxin on half** → opalescence **inhibited on antitoxin half** = confirms *C. perfringens*!\n  - **Litmus milk:** **Stormy clot reaction**.",
      },
    ],
    mcqs: [
      {
        stem: "Which classic laboratory test uses half-plate antitoxin inhibition on egg-yolk agar to identify Clostridium perfringens α-toxin (lecithinase)?",
        difficulty: "FOUNDATION",
        explanation: "Nagler's reaction produces turbidity/opalescence on egg-yolk agar due to lecithinase activity, which is selectively inhibited on the anti-α-toxin half.",
        options: [
          { label: "A", text: "Nagler's reaction", isCorrect: true, explanation: "Correct: confirms lecithinase-producing C. perfringens." },
          { label: "B", text: "Elek's gel precipitation", isCorrect: false, explanation: "Corynebacterium diphtheriae." },
          { label: "C", text: "CAMP test", isCorrect: false, explanation: "Streptococcus agalactiae (Group B)." },
          { label: "D", text: "Optochin sensitivity", isCorrect: false, explanation: "Streptococcus pneumoniae." },
        ],
      },
    ],
    saq: {
      stem: "Explain the pathogenesis and laboratory diagnosis (including Nagler's reaction) of Gas Gangrene (5 marks).",
      marks: 5,
      modelAnswerOutline:
        "Agent: C. perfringens (box-car, non-motile, anaerobic). Toxin: α-toxin (lecithinase/PLC) → myonecrosis + crepitus + haemolysis.\nLab: Gram stain (large Gram+ rods, ABSENT neutrophils), anaerobic blood agar (double zone haemolysis), Nagler's reaction (egg-yolk opalescence inhibited by anti-α-toxin), stormy clot in litmus milk.\nRx: Urgent surgical debridement + Penicillin + Clindamycin.",
    },
    flashcards: [
      { front: "Key microscopy paradox in Gas Gangrene pus?", back: "Abundant large box-car Gram-positive rods with ABSENT/very few neutrophils (alpha/theta toxins lyse leukocytes)." },
    ],
  },
];
