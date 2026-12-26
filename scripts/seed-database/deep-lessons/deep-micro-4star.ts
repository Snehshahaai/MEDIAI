import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_MICROBIOLOGY_4STAR: DeepTopicUpgrade[] = [
  {
    slug: "bancroftian-filariasis",
    estimatedMinutes: 25,
    summary:
      "4★ Parasitology essay on Wuchereria bancrofti: Culex vector, nocturnal periodicity, acute/chronic pathology (elephantiasis, hydrocele, TPE), midnight smear & antigen RDT diagnosis, and DEC/MDA control.",
    sections: [
      {
        heading: "1. Life Cycle & Nocturnal Periodicity",
        contentMd:
          "Caused by ***Wuchereria bancrofti*** (90% of Indian cases; *Brugia malayi* rest). **Vector:** Female ***Culex quinquefasciatus*** mosquito. **Infective stage:** **Filariform (L3) larva** (deposited on skin, enters bite wound → matures in **lymphatics** → adults release **sheathed microfilariae**!).\n- **Nocturnal Periodicity:** Microfilariae appear in peripheral blood **10 PM – 4 AM** (matching *Culex* biting peak!) → collect night blood smear (or **DEC provocation test** in daytime!).",
      },
      {
        heading: "2. Clinical Features, Lab Diagnosis & Prevention",
        contentMd:
          "- **Pathology:** **Acute adenolymphangitis**, **chronic lymphoedema / elephantiasis**, **hydrocele**, chyluria, and **Tropical Pulmonary Eosinophilia (TPE — nocturnal asthma, marked eosinophilia, high IgE, *negative blood smear*!)**.\n- **Lab Diagnosis:** **Thick & thin nocturnal smear (Giemsa/JSB)** — **sheathed microfilariae with NO nuclei in tail tip!** (*vs B. malayi: 2 tail nuclei!*); **ICT / FTS antigen card test** (detects daytime adult antigen!); ELISA, **'filarial dance sign'** on scrotal USG.\n- **Treatment/Control:** **DEC (Diethylcarbamazine)** (Mazzotti reaction!) + Albendazole (± Ivermectin triple therapy in NVBDCP **MDA** campaigns!).",
      },
    ],
  },
  {
    slug: "systemic-candidiasis",
    estimatedMinutes: 25,
    summary:
      "4★ Mycology essay on Systemic / Invasive Candidiasis: risk factors, Germ Tube (Reynolds-Braude) test, CHROMagar, Beta-D-Glucan, and echinocandin/amphotericin B treatment principles.",
    sections: [
      {
        heading: "1. Morphology, Virulence & Risk Factors",
        contentMd:
          "***Candida albicans*** (and non-*albicans* like *C. glabrata*, *C. auris* — MDR!). **Dimorphic-like yeast** showing **budding yeast cells, pseudohyphae, and true hyphae** (forms **biofilms** on catheters!). **Risk Factors:** Neutropenia, broad-spectrum antibiotics, central venous catheters, TPN, ICU/abdominal surgery, HIV, diabetes.",
      },
      {
        heading: "2. Laboratory Diagnosis & Treatment Principles",
        contentMd:
          "- **Direct Microscopy:** Gram-positive **oval budding yeasts with pseudohyphae**.\n- **Culture (SDA):** Creamy, smooth white pasty colonies in 24–48 hrs. **CHROMagar *Candida*:** *C. albicans* = **light green**!\n- **Rapid ID (*C. albicans*):** **Germ Tube Test (Reynolds-Braude phenomenon)** in human serum at **37 °C × 2 hrs** (no constriction at origin!); **Cornmeal agar:** thick-walled **chlamydospores**.\n- **Non-Culture Marker:** Serum **1,3-β-D-Glucan** (positive in invasive *Candida* & *Aspergillus*, **negative in *Cryptococcus/Mucor*!**).\n- **Treatment:** **Echinocandins** (Caspofungin/Micafungin — **1st-line candidaemia!**) or **Fluconazole** (susceptible) / **Amphotericin B**; **remove infected central catheter!**",
      },
    ],
  },
  {
    slug: "acute-rheumatic-fever",
    estimatedMinutes: 25,
    summary:
      "4★ CVS Microbiology essay on Acute Rheumatic Fever (ARF): GAS molecular mimicry, Revised Jones Criteria (2015), ASO/Anti-DNase B serology, and secondary Benzathine Penicillin prophylaxis.",
    sections: [
      {
        heading: "1. Pathogenesis & Revised Jones Criteria",
        contentMd:
          "Non-suppurative **Type II/autoimmune** sequela **2–4 weeks after *Streptococcus pyogenes* (GAS) pharyngitis** (NOT usually skin impetigo!). **M-protein** antibodies cross-react with **cardiac myosin, valves, synovium, basal ganglia** (*molecular mimicry!*).\n- **Major Criteria ('JONES'):** **J**oints (migratory polyarthritis), **O** (Carditis — pancake/heart icon!), **N**odules (subcutaneous), **E**rythema marginatum, **S**ydenham chorea.\n- **Diagnosis:** **2 Major** OR **1 Major + 2 Minor** (fever, arthralgia, ↑ ESR/CRP, prolonged PR!) **+ Evidence of preceding GAS infection!**",
      },
      {
        heading: "2. Lab Diagnosis & Prevention",
        contentMd:
          "- **Preceding GAS Proof:** **ASO titre (>200 Todd units)**, **Anti-DNase B** (best for chorea/skin!), rapid strep test / throat culture (often negative by ARF onset!).\n- **Prevention:** Primary (treat GAS pharyngitis w/ Penicillin); **Secondary:** **IM Benzathine Penicillin G every 3–4 weeks** (prevents recurrent rheumatic heart disease!).",
      },
    ],
  },
  {
    slug: "hiv-structure-transmission-patho-stages-lab-diagnosis-opportunistic-infections-n",
    estimatedMinutes: 35,
    summary:
      "4★ Virology essay on HIV/AIDS: envelope & gag/pol/env structure, transmission, CD4 pathogenesis, WHO clinical stages, NACO 3-test Lab Diagnosis algorithm (p24, Western blot, RT-PCR), and key OIs.",
    sections: [
      {
        heading: "1. Structure & Genes (*Retroviridae — Lentivirus*)",
        contentMd:
          "Enveloped, icosahedral core with **2 identical copies of +ssRNA** + **Reverse Transcriptase, Integrase, Protease**.\n- **3 Structural Genes:** **`gag`** (**p24 capsid**, p17 matrix), **`pol`** (RT, integrase, protease), **`env`** (**gp120 surface spike** [binds **CD4 + CCR5/CXCR4!**], **gp41 transmembrane** [fusion!]).",
      },
      {
        heading: "2. Pathogenesis, Transmission & Opportunistic Infections by CD4 Count",
        contentMd:
          "- **Transmission:** Unprotected sexual contact (most common!), blood/sharps, vertical (MTCT).\n- **OIs Thresholds:** **CD4 <500:** Oral thrush, TB, Herpes zoster, Kaposi sarcoma · **CD4 <200 (AIDS-defining!):** ***Pneumocystis jirovecii* pneumonia (PJP)**, oesophageal candidiasis · **CD4 <100:** **Toxoplasma encephalitis, *Cryptococcus* meningitis** · **CD4 <50:** **CMV retinitis, MAC (Mycobacterium avium complex)**!",
      },
      {
        heading: "3. Lab Diagnosis — NACO Strategy III (3 Different Tests!) & Window Period",
        contentMd:
          "- **Screening (Window Period ~3–4 wks for 4th gen!):** **4th-Gen ELISA** detects **p24 antigen + HIV-1/2 antibodies** simultaneously (shortest serology window!).\n- **NACO Strategy III (Asymptomatic Diagnosis):** Needs **3 POSITIVE assays using DIFFERENT antigens/principles** (A1 → A2 → A3) before declaring HIV-positive!\n- **Confirmatory / Infant (<18 mo):** **HIV RNA RT-PCR / DNA PCR** (maternal IgG crosses placenta so antibody tests invalid in infants <18 mo!); **Western blot** (≥2 of p24, gp41, gp120/160).",
      },
    ],
  },
  {
    slug: "graft-versus-host-disease",
    estimatedMinutes: 20,
    summary:
      "4★ Immunology essay on Graft-versus-Host Disease (GVHD): Billingham's 3 prerequisites, Acute vs Chronic GVHD organs (skin/gut/liver), pathogenesis, and prevention via irradiation/T-cell depletion.",
    sections: [
      {
        heading: "1. Billingham's Three Prerequisites & Features",
        contentMd:
          "Occurs when **immunocompetent donor T-cells** attack an **immunocompromised host** expressing mismatched HLA:\n1. Graft contains **functional T-lymphocytes**.\n2. **Recipient is immunosuppressed** (cannot reject graft!).\n3. **HLA disparity** (recipient carries antigens foreign to donor!).\n- **Most common after:** **Allogeneic HSCT / Bone marrow transplant**, un-irradiated blood transfusion in SCID/neonates!\n- **Acute GVHD (<100 days):** **Maculopapular rash (palms/soles), watery/bloody diarrhoea, cholestatic jaundice** (skin + gut + liver!).\n- **Chronic GVHD (>100 days):** Scleroderma-like fibrosis, sicca syndrome, obliterative bronchiolitis.\n- **Prevention:** HLA matching, **γ-irradiation of blood products (25 Gy)**, calcineurin inhibitors (tacrolimus/cyclosporine), T-cell depletion.",
      },
    ],
  },
  {
    slug: "shigella-patho-lab-d",
    estimatedMinutes: 25,
    summary:
      "4★ GIT Bacteriology essay on Shigella (Bacillary Dysentery): 4 species, ultra-low infective dose, Shiga toxin, M-cell invasion, stool microscopy/XLD/DCA culture, and Shigella vs Amoebic dysentery.",
    sections: [
      {
        heading: "1. Species, Low Infective Dose & Shiga Toxin",
        contentMd:
          "**Gram-negative, NON-motile, non-lactose fermenting, H₂S-negative** rods. 4 groups: *S. dysenteriae* (most severe — produces **Shiga toxin** → inhibits **60S ribosome → HUS!**), *S. flexneri* (most common in India!), *S. boydii*, *S. sonnei* (mildest; late LF!).\n- **Ultra-low infective dose:** **10–100 organisms** (resists gastric acid!). Invades colonic **M cells** → actin-rocket cell-to-cell spread → **micro-abscesses & shallow transverse ulcers** (rarely bacteraemia!).",
      },
      {
        heading: "2. Lab Diagnosis & Bacillary vs Amoebic Dysentery",
        contentMd:
          "- **Specimen:** Fresh stool (**mucus flakes!**); transport in **Buffered Glycerol Saline**.\n- **Microscopy:** Sheets of **PMNs + RBCs + macrophages** (unlike amoebic: few PMNs, Charcot-Leyden crystals, *E. histolytica* trophozoites!).\n- **Culture:** **XLD (pink-red, NO black centre!)**, **DCA / MacConkey (pale NLF)**, TSI: **K/A, NO gas, NO H₂S!** (except *S. flexneri* 6). Confirm w/ slide agglutination.",
      },
    ],
  },
  {
    slug: "hepatitis-b-antigens-transmission-lab-d-prophylaxis",
    estimatedMinutes: 35,
    summary:
      "4★ Virology essay on Hepatitis B Virus (HBV): Dane particle & antigens (HBsAg, HBeAg, HBcAg), complete serology interpretation table (Acute / Chronic / Window / Immune / Vaccinated), and vaccine + HBIG prophylaxis.",
    sections: [
      {
        heading: "1. Morphology, Antigens & Transmission",
        contentMd:
          "**Only DNA hepatitis virus** (*Hepadnaviridae*, **partially dsDNA** + DNA polymerase w/ RT activity!). Infective virion = **Dane particle (42 nm)**. Transmitted via **parenteral, sexual, and perinatal (highest chronicity ~90%!)**.\n- **HBsAg:** Surface marker — **first to appear**, >6 mo = **chronic carrier!**\n- **HBeAg:** Correlates with **high viral replication & high infectivity!**\n- **HBcAg:** **Intracellular only** (NOT in serum! Detect **Anti-HBc** instead!).",
      },
      {
        heading: "2. Complete HBV Serology Matrix (Guaranteed 4★ Exam Table!)",
        contentMd:
          "| Scenario | HBsAg | Anti-HBs | IgM Anti-HBc | Total Anti-HBc | HBeAg |\n| :--- | :---: | :---: | :---: | :---: | :---: |\n| **Acute Infection** | **+** | − | **+** | + | **+** |\n| **Window Period** | − | − | **+ (ONLY marker!)** | + | − |\n| **Chronic Active (Infective)** | **+** | − | − | **+** | **+** |\n| **Resolved / Natural Immunity** | − | **+** | − | **+** | − |\n| **Vaccinated Immunity** | − | **+ (ONLY marker!)** | − | − | − |",
      },
      {
        heading: "3. Prophylaxis (Vaccine + HBIG)",
        contentMd:
          "- **Recombinant Subunit Vaccine (HBsAg):** **0, 1, 6 months** IM (deltoid!). Protective titre: **Anti-HBs ≥10 mIU/mL**.\n- **Newborn of HBsAg+ Mother / Unvaccinated NSI:** Give **HBIG (passive) + HBV Vaccine (active)** simultaneously at **two DIFFERENT anatomical sites** (within 12–24 hrs!)!",
      },
    ],
  },
  {
    slug: "amoebic-liver-abscess",
    estimatedMinutes: 25,
    summary:
      "4★ Hepatobiliary Parasitology essay on Amoebic Liver Abscess (E. histolytica): portal spread, right-lobe anchovy-sauce pus, USG + ELISA serology, and ALA vs Pyogenic abscess comparison.",
    sections: [
      {
        heading: "1. Pathogenesis & Pathology ('Anchovy Sauce' Pus)",
        contentMd:
          "Most common **extraintestinal complication** of ***Entamoeba histolytica*** (adult males >> females). Trophozoites breach colonic submucosa → **portal vein** → **superior-posterior RIGHT lobe** (streaming!). Liquefactive hepatocyte necrosis creates a solitary cavity containing **thick, reddish-brown, odourless 'anchovy-sauce' pus** (necrotic hepatocytes + RBCs; **few WBCs, sterile!** — trophozoites sit in the **outer necrotic wall**, NOT centre!).",
      },
      {
        heading: "2. Lab Diagnosis & ALA vs Pyogenic Liver Abscess",
        contentMd:
          "- **Diagnosis:** **USG / CT** (solitary right-lobe abscess) + **Serum Antibody ELISA (90–95% sensitive!)** + Aspirate microscopy from **abscess wall** (trophozoites rare <20%) & PCR. *(Stool cysts/trophozoites often negative!)*\n- **ALA vs Pyogenic:** ALA = solitary, right lobe, anchovy-sauce sterile odourless pus, male-predominant, Metronidazole + **luminal agent (Diloxanide / Paromomycin)**! Pyogenic = multiple, fever/rigors, foul-smelling PMN-rich pus, bacterial culture positive.",
      },
    ],
  },
  {
    slug: "hydatid-disease",
    estimatedMinutes: 25,
    summary:
      "4★ Parasitology essay on Echinococcus granulosus (Hydatid Disease): dog/sheep/human life cycle, 3-layer cyst wall, anaphylactic rupture risk, USG 'water-lily' sign, Casoni/ELISA, and PAIR/Albendazole.",
    sections: [
      {
        heading: "1. Life Cycle & Cyst Structure",
        contentMd:
          "***Echinococcus granulosus*** (dog tapeworm): **Definitive host = Dog**; **Intermediate host = Sheep**; **Human = Accidental dead-end intermediate host** (ingests eggs via dog faeces → **hexacanth oncosphere** hatches → **liver [~65–70%]** > lungs [~25%]!).\n- **3 Layers of Hydatid Cyst:** (1) Outer host **Pericyst** (fibrous), (2) Middle acellular **Ectocyst** (laminated white membrane), (3) Inner nucleated **Endocyst (germinal layer)** → makes **brood capsules, protoscoleces ('hydatid sand'), daughter cysts**!",
      },
      {
        heading: "2. Diagnosis & Management Principles",
        contentMd:
          "- **Imaging:** **USG ('water-lily sign' / rosette / double-wall)**, CT/X-ray calcification. **NEVER do diagnostic needle biopsy** → **fatal anaphylactic shock + peritoneal seeding!**\n- **Serology:** **IgG ELISA / Western Blot** (replaces obsolete **Casoni intradermal skin test!**); mild eosinophilia.\n- **Management:** **Albendazole** + **PAIR** (Puncture–Aspiration–Injection of scolicidal 20% hypertonic saline–Reaspiration) or cystectomy.",
      },
    ],
  },
  {
    slug: "hydatid-disease-case",
    estimatedMinutes: 20,
    summary:
      "4★ Clinical Case guide for Hydatid Cyst (E. granulosus): classic sheep-farmer/dog-owner RUQ mass vignette, eosinophilia, water-lily USG, and anaphylaxis-safe management.",
    sections: [
      {
        heading: "1. Case Presentation & Diagnostic Reasoning",
        contentMd:
          "**Typical Vignette:** Rural patient with dog contact presents with painless RUQ fullness, mild hepatomegaly, and peripheral eosinophilia. USG reveals a **well-defined cystic mass with floating internal detached membranes ('water-lily sign')**.\n- **Key Reasoning:** Confirm with **Anti-Echinococcus IgG ELISA** (**do NOT perform routine FNAC** — fatal anaphylaxis risk!). Treat with **Albendazole** cover + **PAIR** or surgical pericystectomy.",
      },
    ],
  },
  {
    slug: "amoebic-liver-abscess-case",
    estimatedMinutes: 20,
    summary:
      "4★ Clinical Case guide for Amoebic Liver Abscess: middle-aged male, alcohol history, RUQ pain radiating to right shoulder, intercostal tenderness, anchovy-sauce pus, and metronidazole + luminal agent.",
    sections: [
      {
        heading: "1. Case Presentation & Diagnostic Reasoning",
        contentMd:
          "**Typical Vignette:** 38-year-old male with alcohol intake presents with 10-day fever, right hypochondrial pain radiating to right shoulder tip, and **intercostal tenderness** (history of loose stools 1 mo ago!). USG shows **single right-lobe hypoechoic abscess**.\n- **Diagnostic Steps:** Order **Serum anti-amoebic IgG ELISA** + **blood culture** (rule out pyogenic!). Aspirate only if large/imminent rupture/left lobe (**anchovy-sauce, odourless, sterile!**).\n- **Treatment:** **Metronidazole** (tissue amoebicide) **FOLLOWED BY Diloxanide furoate / Paromomycin** (luminal amoebicide to clear colonic cysts!).",
      },
    ],
  },
  {
    slug: "gas-gangrene-patho-lab-d",
    estimatedMinutes: 25,
    summary:
      "4★ Skin/Soft Tissue essay on Clostridium perfringens (Gas Gangrene): α-toxin lecithinase, box-car Gram+ rods, Nagler reaction, double zone of haemolysis, Stormy clot, and surgical debridement.",
    sections: [
      {
        heading: "1. Causative Agent & Alpha-Toxin Pathogenesis",
        contentMd:
          "***Clostridium perfringens*** (Type A — **80% of gas gangrene!**): **large rectangular 'box-car' Gram-positive bacilli**, **non-motile, capsulated, subterminal spores** (rarely seen in tissue!).\n- **Key Virulence Factor — Alpha (α) Toxin (Phospholipase C / Lecithinase):** Destroys **RBC, platelet, WBC, & endothelial membranes** → rapid **myonecrosis, massive haemolysis, shock, & crepitus (CO₂/H₂ gas!)**.",
      },
      {
        heading: "2. Laboratory Diagnosis (4 Guaranteed Exam Clues!)",
        contentMd:
          "1. **Direct Gram Stain:** Box-car **Gram+ rods with NO spores and NO neutrophils** (α-toxin lyses PMNs!).\n2. **Blood Agar (Anaerobic):** **Target / Double Zone of β-Haemolysis** (inner complete [θ-toxin] + outer partial [α-toxin]!).\n3. **Nagler's Reaction (Egg-Yolk Agar):** Opalescence around streaks, **inhibited on the half painted with anti-α-toxin antitoxin!**\n4. **Litmus Milk / RCM:** **'Stormy clot'** fermentation; **pink saccharolytic meat** w/ sour odour!\n- **Treatment:** **Urgent radical surgical debridement** + **Penicillin G + Clindamycin** (blocks toxin synthesis!) + hyperbaric O₂.",
      },
    ],
  },
  {
    slug: "diphtheria-toxin-faucial-diphtheria-lab-d-prophylaxis-elek-gel-ppt-test",
    estimatedMinutes: 30,
    summary:
      "4★ Respiratory Bacteriology essay on Corynebacterium diphtheriae: EF-2 toxin mechanism, bull-neck faucial diphtheria, Albert stain, Loeffler/Potassium Tellurite media, Elek gel precipitation test, and DPT prophylaxis.",
    sections: [
      {
        heading: "1. Morphology & Diphtheria Exotoxin (β-Prophage!)",
        contentMd:
          "***Corynebacterium diphtheriae***: **pleomorphic club-shaped Gram+ rods** arranged in **'Chinese-letter' / cuneiform patterns** with **metachromatic (Babes-Ernst / volutin) granules**! *(Lysogenic conversion by **β-corynephage** encodes **tox** gene!)*\n- **MOA:** **A–B exotoxin** — **A subunit ADP-ribosylates EF-2 (Elongation Factor-2)** → **halts host protein synthesis → cell death!** (Heart, nerves, kidneys!)\n- **Faucial Diphtheria:** **Tough, greyish-white pseudomembrane** over tonsils (**bleeds on removal!**) + **'bull-neck' cervical oedema**, **myocarditis** (leading cause of death!), **palatal/oculomotor nerve palsy**.",
      },
      {
        heading: "2. Lab Diagnosis & Elek's Gel Precipitation Test",
        contentMd:
          "- **Stains:** **Albert's stain** (**green rods with bluish-black metachromatic granules!**); Neisser's stain.\n- **Culture:** **Loeffler's serum slope** (rapid **6–8 hrs** growth!) & **Potassium Tellurite Blood Agar (selective — BLACK colonies!**; *gravis* 'daisy-head', *mitis* 'poached-egg').\n- **Toxigenicity — Elek's Gel Precipitation Test (In vitro!):** Place **antitoxin-soaked filter strip** perpendicular to test/control streaks on serum agar → **white precipitin arrowhead lines** form where toxin meets antitoxin! *(Also PCR for `tox` gene.)*\n- **Treatment/Prophylaxis:** **Give Diphtheria Antitoxin (DAT) IMMEDIATELY** (neutralises *unbound* toxin!) + **Erythromycin/Penicillin**; **DPT / Pentavalent toxoid vaccine** (Universal Immunisation!).",
      },
    ],
  },
  {
    slug: "pneumococcal-pneumonia-virulence-factors-lab-d",
    estimatedMinutes: 25,
    summary:
      "4★ Respiratory Bacteriology essay on Streptococcus pneumoniae: polysaccharide capsule (Quellung!), lancet-shaped diplococci, α-haemolysis, Optochin/Bile solubility differentiation, and PCV13/PPSV23 vaccines.",
    sections: [
      {
        heading: "1. Virulence Factors & Lab Diagnosis",
        contentMd:
          "***Streptococcus pneumoniae*** (**Gram+ lancet-shaped / flame-shaped diplococci**, **capsulated**): **#1 cause of CAP, acute otitis media, adult bacterial meningitis, and post-splenectomy sepsis!**\n- **Virulence Factors:** **Polysaccharide capsule** (*most important — antiphagocytic! >95 serotypes*), **IgA₁ protease**, **pneumolysin** (creates pores), autolysin.\n- **Lab Diagnosis (vs Viridans Strep!):**\n  - **Blood Agar:** **α-haemolytic 'draughtsman' / carrom-coin colonies** (central autolysis).\n  - **Optochin Sensitivity:** **SENSITIVE** (zone ≥14 mm; Viridans = resistant!).\n  - **Bile Solubility (10% Na deoxycholate):** **SOLUBLE** (lysed!).\n  - **Inulin Fermentation:** **POSITIVE**! · **Quellung Reaction:** Capsule swelling w/ type-specific antiserum! · Urine **C-polysaccharide antigen** test.\n- **Vaccines:** **PCV13/15/20** (conjugated — **children <2 yrs**, T-cell-dependent!) vs **PPSV23** (polysaccharide — **adults ≥65 yrs / asplenia**!).",
      },
    ],
  },
  {
    slug: "acute-bacterial-meningitis-agents-patho-signs-lab-d",
    estimatedMinutes: 30,
    summary:
      "4★ CNS Microbiology essay on Acute Bacterial Meningitis: age-wise causative agents, meningeal signs, CSF collection/biochemistry/Gram stain/LA/culture, and chemoprophylaxis.",
    sections: [
      {
        heading: "1. Age-Wise Causative Agents & Clinical Signs",
        contentMd:
          "- **Neonates (<1 mo):** ***S. agalactiae* (GBS), *E. coli* (K1), *Listeria monocytogenes***.\n- **Children (2 mo–5 yrs):** ***S. pneumoniae*, *N. meningitidis*, *H. influenzae* type b (Hib)** (declined w/ vaccine!).\n- **Young Adults / Hostels:** ***N. meningitidis*** (petechial rash, **Waterhouse-Friderichsen syndrome**!) & ***S. pneumoniae***.\n- **Elderly / Immunocompromised:** *S. pneumoniae*, *Listeria*, Gram-negative bacilli.\n- **Classic Triad + Signs:** **Fever + Neck stiffness (nuchal rigidity) + Altered sensorium** + **Kernig's & Brudzinski's signs!**",
      },
      {
        heading: "2. Lab Diagnosis (Emergency CSF Workflow!)",
        contentMd:
          "- **CSF Profile:** **Turbid**, ↑ pressure, **PMNs ↑↑ (1,000–10,000/µL)**, **Protein ↑↑ (>100 mg/dL)**, **Glucose ↓↓ (<40 mg/dL or <40% blood glucose!)**.\n- **Rapid ID:** **Direct Gram stain** (Gram− kidney diplococci = *N. meningitidis*; Gram+ lancet = *S. pneumoniae*; Gram− pleomorphic coccobacilli = *Hib*!) + **Latex Agglutination** (capsular Ag — works post-antibiotics!) + **Multiplex PCR**.\n- **Culture:** **Blood agar + Chocolate agar (5–10% CO₂)** + MacConkey. *(Prophylaxis for meningococcal contacts: **Rifampicin / Ciprofloxacin / Ceftriaxone**!)*",
      },
    ],
  },
  {
    slug: "cryptococcal-meningitis",
    estimatedMinutes: 25,
    summary:
      "4★ CNS Mycology essay on Cryptococcus neoformans: pigeon-droppings habitat, AIDS CD4 <100 risk, India Ink/Mucicarmine/CRAG diagnosis, and Amphotericin B + Flucytosine → Fluconazole.",
    sections: [
      {
        heading: "1. Pathogenesis, Lab Diagnosis & Treatment",
        contentMd:
          "***Cryptococcus neoformans*** — **capsulated budding yeast** (found in **pigeon droppings**; *C. gattii* in eucalyptus!). **#1 fungal meningitis in HIV/AIDS (CD4 <100)**! **Virulence:** Thick **polysaccharide capsule**, **melanin** (phenol oxidase!), urease.\n- **Lab Diagnosis (4 High-Yield Tests!):**\n  1. **India Ink / Nigrosin Negative Stain (CSF):** Clear **unstained halo** around round budding yeast!\n  2. **Latex Agglutination / LFA for Capsular Antigen (CRAG):** **>95% sensitive & specific (Gold Standard rapid test!)**.\n  3. **Culture:** **Bird-seed / Niger-seed agar** (**brown-black pigmented colonies!**); **SDA** (no cycloheximide — inhibited!), **Urease POSITIVE**.\n  4. **Histopathology:** **Mayer's Mucicarmine** (capsule stains **bright red!**), Fontana-Masson (melanin).\n- **Treatment:** Induction (**Liposomal Amphotericin B + Flucytosine**) → Consolidation/Maintenance (**Fluconazole**!).",
      },
    ],
  },
  {
    slug: "ipv-salk-v-s-opv-sabin",
    estimatedMinutes: 25,
    summary:
      "4★ Virology comparison table of Inactivated Polio Vaccine (IPV / Salk) vs Oral Polio Vaccine (OPV / Sabin): strain type, route, mucosal IgA herd immunity, VAPP risk, cold chain, and India's polio switch.",
    sections: [
      {
        heading: "1. Complete IPV (Salk) vs OPV (Sabin) Comparison Table",
        contentMd:
          "| Parameter | IPV (Salk) | OPV (Sabin) |\n| :--- | :--- | :--- |\n| **Vaccine Type** | **Killed / Formalin-inactivated** | **Live Attenuated** |\n| **Route** | **IM / Fractional Intradermal (fIPV)** | **Oral drops** (easy mass campaigns!) |\n| **Serum IgG Immunity** | **YES** (blocks paralysis!) | YES |\n| **Gut Mucosal IgA Immunity** | **Minimal / Absent** | **YES (blocks faecal shedding!)** |\n| **Herd Immunity** | **Poor** | **EXCELLENT** (spreads to contacts!) |\n| **VAPP / cVDPV Risk** | **ZERO (Safe in immunocompromised!)** | **Rare (~1 per 2–3 million doses!)** |\n| **Heat Stability / Cold Chain** | More stable | Heat-labile (**VVM monitor!**) |\n| **India UIP Strategy** | Paired **fIPV** doses w/ bOPV (Type 2 switched out!) | **bOPV (Types 1 & 3)** at birth, 6, 10, 14 wks! |",
      },
    ],
  },
  {
    slug: "neurocysticercosis-ncc",
    estimatedMinutes: 25,
    summary:
      "4★ CNS Parasitology essay on Neurocysticercosis (Taenia solium larval cysticerci): **egg ingestion** pathogenesis (vs beef/pork tapeworm!), seizures presentation, CT/MRI 'scolex' ring lesions, and Albendazole + steroid cover.",
    sections: [
      {
        heading: "1. Critical Transmission Distinction & Clinical Features",
        contentMd:
          "Caused by **larval stage (*Cysticercus cellulosae*)** of ***Taenia solium*** — **#1 preventable cause of adult-onset epilepsy in India!**\n- **EXAM TRAP:** **Ingesting *T. solium* EGGS** (faeco-oral / unwashed vegetables / autoinfection) → **CYSTICERCOSIS (NCC!)** · Ingesting **undercooked measly pork** (cysticerci) → **intestinal *Taeniasis* (adult tapeworm)!**\n- **Diagnosis:** **Contrast MRI / CT Brain** (**ring-enhancing cystic lesion w/ eccentric mural nodule = 'scolex'**, calcified 'starry-sky' stage!), **EITB / IgG ELISA**.\n- **Management:** **Albendazole (or Praziquantel) + Corticosteroids (dexamethasone/prednisolone — ALWAYS give first to stop cerebral oedema seizures!)** + antiepileptics!",
      },
    ],
  },
  {
    slug: "uti-agents-patho-lab-d",
    estimatedMinutes: 25,
    summary:
      "4★ Urogenital Microbiology essay on Urinary Tract Infections (UTI): #1 pathogens (UPEC, Proteus, Klebsiella, Staph saprophyticus), Kass criteria (≥10⁵ CFU/mL), CLED agar, and screening tests.",
    sections: [
      {
        heading: "1. Causative Agents & Pathogenesis",
        contentMd:
          "**#1 Overall:** **Uropathogenic *E. coli* (UPEC — ~75–80%)** (uses **P-fimbriae** to bind urothelium!). Others: ***Klebsiella***, ***Proteus mirabilis*** (urease → alkaline urine → **struvite staghorn stones!**), ***Staphylococcus saprophyticus*** (honeymoon cystitis!), ***Enterococcus***, *Pseudomonas* (catheter-associated!). Ascending route predominates (short female urethra!).",
      },
      {
        heading: "2. Lab Diagnosis — Kass Criteria & CLED Agar",
        contentMd:
          "- **Specimen:** **Clean-catch Mid-Stream Urine (MSU)** (process <2 hrs or refrigerate 4 °C!).\n- **Screening:** Leukocyte esterase (pyuria), **Nitrite test** (*Enterobacteriaceae* convert nitrate → nitrite; negative in *Enterococcus/Staph*!).\n- **Semi-Quantitative Culture — CLED Agar (preferred over MacConkey!):** Supports **Gram+ AND Gram−** AND **prevents *Proteus* swarming!**\n- **Kass Criteria (Significant Bacteriuria):** **≥10⁵ CFU/mL** (symptomatic/classic MSU); **≥10³ CFU/mL** (symptomatic young women/catheter!); **ANY count** in **suprapubic aspiration!**",
      },
    ],
  },
  {
    slug: "gonococcal-urethritis-virulence-factors-c-f-lab-d",
    estimatedMinutes: 25,
    summary:
      "4★ STI essay on Neisseria gonorrhoeae: pili/IgA protease virulence, purulent urethritis/ophthalmic neonatorum/DGI, intracellular kidney-shaped Gram− diplococci, Thayer-Martin media, and Ceftriaxone + Doxycycline.",
    sections: [
      {
        heading: "1. Virulence Factors & Clinical Features",
        contentMd:
          "***Neisseria gonorrhoeae*** (**Gram− kidney-bean-shaped intracellular diplococci**, **non-capsulated**, oxidase+, **ferments GLUCOSE ONLY — NOT maltose!** *vs N. meningitidis: G+M!*).\n- **Virulence:** **Pili (antigenic variation — blocks vaccine!)**, Opa proteins, **IgA₁ protease**, LOS endotoxin.\n- **Features:** Men: profuse **yellow purulent urethral discharge + dysuria**; Women: mucopurulent cervicitis / **PID (Fitz-Hugh-Curtis!)**; Neonates: **ophthalmia neonatorum**; **Disseminated Gonococcal Infection (DGI):** tenosynovitis + dermatitis + septic arthritis.",
      },
      {
        heading: "2. Lab Diagnosis & Treatment Principle",
        contentMd:
          "- **Direct Microscopy (Men >95% sensitive!):** **Intracellular Gram− diplococci inside neutrophils**.\n- **Culture:** **Modified Thayer-Martin / New York City agar** (selective: **V-C-N / Vancomycin, Colistin, Nystatin**) in **5–10% CO₂**; **Oxidase+**, **Glucose+ / Maltose−**; **NAAT/PCR** (gold standard sensitivity — esp. women!).\n- **Treatment:** **IM Ceftriaxone** (single dose) + **Doxycycline / Azithromycin** (cover co-existing *Chlamydia trachomatis*!).",
      },
    ],
  },
  {
    slug: "trichomonas-vaginalis",
    estimatedMinutes: 20,
    summary:
      "4★ STI Parasitology essay on Trichomonas vaginalis: trophozoite-only life cycle (NO cyst!), frothy greenish foul discharge + strawberry cervix, jerky twitching wet mount, and Metronidazole (treat partner!).",
    sections: [
      {
        heading: "1. Morphology, Clinical Features & Lab Diagnosis",
        contentMd:
          "Flagellated **pear-shaped protozoan** (**4 anterior flagella + undulating membrane + axostyle**). **Exists ONLY as TROPHOZOITE (NO cyst stage!)** — direct STI transmission!\n- **Classic Features:** **Profuse, frothy, yellow-green, foul-smelling vaginal discharge**, pruritus, **'strawberry cervix' (colpitis macularis)**, **vaginal pH >4.5**.\n- **Lab Diagnosis:** **Saline wet mount (gold-standard bedside!)** → **characteristic jerky / twitching motility**!; **Whiff test** often weakly positive; culture (Diamond's/Feinberg-Whittington); NAAT.\n- **Treatment:** **Oral Metronidazole / Tinidazole** — **MUST treat sexual partner simultaneously!**",
      },
    ],
  },
  {
    slug: "syphilis-patho-1-2-latent-lab-d",
    estimatedMinutes: 35,
    summary:
      "4★ STI essay on Treponema pallidum (Syphilis): stages (1° chancre, 2° condyloma lata, Latent, 3° gummas/neuro/CVS), Dark-field microscopy, Non-treponemal (VDRL/RPR) vs Treponemal (FTA-ABS/TPHA) tests, and Benzathine Penicillin.",
    sections: [
      {
        heading: "1. Clinical Stages (*Treponema pallidum* — Non-Culturable Spirochaete!)",
        contentMd:
          "- **Primary (2–4 wks):** **Painless, clean-based, indurated 'hard chancre'** + painless rubbery lymphadenopathy (resolves spontaneously!).\n- **Secondary (6–12 wks):** **Systemic!** **Copper-coloured maculopapular rash involving PALMS & SOLES**, **condyloma lata** (flat, moist, **highly infectious!**), mucous patches, moth-eaten alopecia.\n- **Latent:** Asymptomatic seropositive (Early <1 yr; Late >1 yr).\n- **Tertiary (Years):** **Gummas** (granulomas), **Neurosyphilis** (**tabes dorsalis, Argyll Robertson pupil, GPI**), **CVS** (**thoracic aortic aneurysm / 'tree-barking'!**).\n- **Congenital:** Hutchinson's triad (notched teeth, interstitial keratitis, 8th nerve deafness), sabre shins, saddle nose.",
      },
      {
        heading: "2. Lab Diagnosis — Dark-Field + Non-Treponemal vs Treponemal Table",
        contentMd:
          "**Cannot be cultured on artificial media** or seen on Gram stain → use **Dark-Field Microscopy** (spiral corkscrew motility from 1°/2° moist lesions!).\n| Category | Tests | Key Interpretation & Exam Trap! |\n| :--- | :--- | :--- |\n| **Non-Treponemal (Screening & Monitoring!)** | **VDRL (heated serum!), RPR** (cardiolipin Ag) | **Becomes NEGATIVE after successful cure!** Measures **treatment response**! *False+:* **SLE/APS, pregnancy, malaria, leprosy**; **prozone phenomenon**! |\n| **Treponemal (Confirmatory!)** | **TPHA, FTA-ABS, TPPA, EIA** | **High specificity!** **Remains POSITIVE FOR LIFE** even after cure → *cannot monitor relapse/treatment!* |\n\n- **Treatment:** **IM Benzathine Penicillin G** (single dose 1°/2°/early latent; **3 weekly doses** late latent! Watch **Jarisch-Herxheimer reaction**!).",
      },
    ],
  },
  {
    slug: "syphilis-case",
    estimatedMinutes: 20,
    summary:
      "4★ Clinical Case guide for Syphilis: painless genital chancre or palmar-plantar rash vignette, dark-field + RPR/TPHA workflow, HIV co-testing, and Benzathine Penicillin counselling.",
    sections: [
      {
        heading: "1. Case Presentation & Diagnostic Workflow",
        contentMd:
          "**Typical Vignette:** 26-year-old male presents with a **single painless indurated genital ulcer** (or symmetric maculopapular rash on **palms and soles** + moist perianal plaques).\n- **Steps:** (1) Exudate **Dark-Field Microscopy** (corkscrew spirochaetes); (2) Screen **RPR/VDRL** (record baseline quantitative titre!) → Confirm **TPHA / FTA-ABS**; (3) Screen **HIV, HBV, HCV, Gonorrhoea/Chlamydia**; (4) Treat w/ **IM Benzathine Penicillin G** + **warn about Jarisch-Herxheimer reaction** + **treat partner** + repeat **RPR titre at 6 & 12 mo** (expect **≥4-fold drop!**).",
      },
    ],
  },
];
