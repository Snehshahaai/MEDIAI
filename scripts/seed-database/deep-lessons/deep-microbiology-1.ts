import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_MICROBIOLOGY_BATCH1: DeepTopicUpgrade[] = [
  {
    slug: "enteric-fever-antigens-patho-lab-d",
    estimatedMinutes: 35,
    summary:
      "Full 7-mark Microbiology essay on Salmonella Typhi/Paratyphi (Enteric Fever): antigenic structure, week-wise pathogenesis & clinical features, BASU specimen timeline, Widal test interpretation, carrier detection, and prevention.",
    sections: [
      {
        heading: "1. Causative Agent, Morphology & Antigenic Structure",
        contentMd:
          "**Enteric fever (typhoid/paratyphoid fever)** is a systemic febrile illness caused by ***Salmonella enterica* serovar Typhi** (most common/severe) and **Paratyphi A, B, C** (Enterobacteriaceae, Gram-negative, motile peritrichous flagella, **non-lactose fermenting**, non-capsulated except Vi surface polysaccharide, **H₂S-producing** on TSI [K/A with H₂S] *except Paratyphi A!*).\n\n**Three Key Diagnostic Antigens (Kauffmann-White Scheme):**\n- **O (Somatic) Antigen:** LPS heat-stable cell-wall polysaccharide; **O antibodies appear earlier, rise rapidly, and disappear earlier** → indicates *recent/active infection*.\n- **H (Flagellar) Antigen:** Heat-labile protein; **H antibodies appear slightly later, reach higher titres, persist longer**, and are serotype-specific (differentiates *S. Typhi* vs *Paratyphi A/B*).\n- **Vi (Virulence) Surface Capsular Antigen:** Heat-labile polysaccharide covering O antigen (inhibits phagocytosis & makes strain O-inagglutinable until boiled!). **Persists in chronic typhoid carriers** (gallbladder colonisation — e.g., 'Typhoid Mary').",
      },
      {
        heading: "2. Pathogenesis & Clinical Course",
        contentMd:
          "Transmitted via **faeco-oral route** (contaminated water/food, 5 F's — food, fingers, flies, fomites, faeces; infective dose ~10⁵–10⁶ bacilli, lower in achlorhydria/PPI users).\n\n1. **Invasion & Primary Bacteraemia:** Survives gastric acid → invades distal **ileal Peyer's patches via M cells** → engulfed by macrophages (survives intracellularly inside *Salmonella*-containing vacuole) → mesenteric lymph nodes → thoracic duct → bloodstream → seeded into **reticuloendothelial system** (liver, spleen, bone marrow, gallbladder).\n2. **Secondary Bacteraemia & Week-Wise Features:**\n   - *Week 1:* **Stepladder rising fever**, headache, malaise, **relative bradycardia (Faget's sign)**, constipation or mild pea-soup diarrhoea.\n   - *Week 2:* Sustained high fever, **rose spots** (faint pink blanching macules on trunk), **hepatosplenomegaly**, abdominal distension, 'typhoid state' (toxic confusion).\n   - *Week 3 (Complications):* Necrosis of Peyer's patches → **longitudinal ileal ulcers** along the **antimesenteric border** → **lower GI haemorrhage** & **bowel perforation** (peritonitis — leading fatal complication!).",
      },
      {
        heading: "3. Laboratory Diagnosis — The 'B-A-S-U' Timeline (Exam Gold!)",
        contentMd:
          "| Test / Specimen | Best Week | Sensitivity / Key Diagnostic Feature |\n| :--- | :--- | :--- |\n| **Blood Culture** | **Week 1** (1st choice!) | **~90% in Week 1**; Castaneda biphasic bottle / automated BACTEC; **Gold Standard**! |\n| **Bone Marrow Culture** | Any week (especially post-antibiotics!) | Highest overall sensitivity (~90% even after prior antibiotics!) |\n| **Antibodies — Widal Test** | **Week 2 onwards** | Detects **TO, TH, AH, BH** agglutinins; look for **4-fold rising titre** in paired sera |\n| **Stool Culture** | **Week 3** (and carriers) | Enrichment: **Selenite-F / Tetrathionate broth** → XLD (red w/ black centre) or MacConkey (pale NLF) |\n| **Urine Culture** | **Week 3–4** | Less sensitive than stool; detects urinary carriers |",
      },
      {
        heading: "4. Widal Test Principle, Interpretation & Pitfalls",
        contentMd:
          "**Principle:** Tube agglutination test measuring antibodies to **TO** (O antigen, granular chalky clumps) and **TH, AH, BH** (H antigens, fluffy cotton-wool clumps). Incubated 37 °C overnight.\n\n- **Significant Baseline Cut-off (India — varies locally!):** Usually **TO ≥1:100** and **TH ≥1:200**; **best proof is a ≥4-fold rise** between acute and convalescent sera (7–10 days apart).\n- **False Positives:** Prior typhoid vaccination (raises H only — NOT O!), **anamnestic reaction** (unrelated febrile illness recalls old H antibodies transiently), cross-reacting malaria/dengue/non-typhoidal *Salmonella*.\n- **False Negatives:** Tested too early (Week 1), prior antibiotics (suppresses antibody rise), prozone phenomenon (excess antibody).\n\n*Chronic Carriers (excrete >1 year):* Screen via **Vi antibody titre (≥1:160)** and confirm by **repeated stool/bile/duodenal string cultures** (gallbladder reservoir!).",
      },
      {
        heading: "5. Treatment Principles & Vaccination",
        contentMd:
          "- **Treatment Principles:** Drug choice guided by local susceptibility (**Ceftriaxone** IV for severe/hospitalised; **Azithromycin** oral for uncomplicated MDR/fluoroquinolone-resistant strains; ciprofloxacin only if confirmed sensitive!). Note rising **XDR *S. Typhi*** — follow AST.\n- **Vaccines (Primary Prevention):**\n  1. **Typhoid Conjugate Vaccine (TCV — Vi-TT):** Most effective modern vaccine! Safe from **6 months**, single IM dose, strong T-cell-dependent long immunity.\n  2. **Vi Capsular Polysaccharide Vaccine:** Single IM dose for **≥2 years**; booster every 3 years.\n  3. **Ty21a Live Attenuated Oral:** Enteric-coated capsules (Days 1, 3, 5, 7) for ≥6 years; booster every 5 years (avoid in immunocompromised).",
      },
      {
        heading: "6. 7-Mark University Exam Blueprint",
        contentMd:
          "- Morphology + **O, H, Vi antigenic structure** (1.5 marks)\n- Pathogenesis (Peyer's patches → 1° & 2° bacteraemia → longitudinal antimesenteric ulcers) + complications (1.5 marks)\n- **B-A-S-U Lab Diagnosis timeline** + MacConkey/XLD/TSI (K/A H₂S+) (2 marks)\n- **Widal interpretation + false positives/negatives + Vi carrier detection** (1.5 marks)\n- TCV / Vi / Ty21a vaccine comparison (0.5 mark)",
      },
    ],
  },
  {
    slug: "hypersensitivity-reactions-i-ii-iii-iv-mechanism-examples",
    estimatedMinutes: 35,
    summary:
      "Full 7-mark Immunology essay covering Gell & Coombs Type I, II, III, and IV hypersensitivity reactions — antibody/cell mediators, exact pathogenesis, diagnostic tests, and classic clinical examples.",
    sections: [
      {
        heading: "1. Definition & Master Gell-Coombs Summary Table (ACID Mnemonic)",
        contentMd:
          "**Hypersensitivity** is an exaggerated, inappropriate, or injurious immune response triggered on **subsequent exposure** to an antigen in a previously **sensitised host**.\n\n| Type | Name (Mnemonic: **ACID**) | Primary Mediator | Onset | Classic Examples |\n| :--- | :--- | :--- | :--- | :--- |\n| **Type I** | **A**naphylactic / Immediate | **IgE** + Mast cells / Basophils | Seconds–30 min | Anaphylaxis, allergic asthma, allergic rhinitis, urticaria |\n| **Type II** | **C**ytotoxic | **IgG / IgM** + Complement / NK cells | Minutes–hours | Haemolytic transfusion reaction, Rh-HDN, AIHA, Goodpasture, **Myasthenia gravis, Graves' (Type V subset)** |\n| **Type III** | **I**mmune Complex | **Soluble Ag–Ab (IgG/IgM)** complexes | Hours–days | **Arthus reaction (local)**, **Serum sickness (systemic)**, PSGN, SLE nephritis, Farmer's lung |\n| **Type IV** | **D**elayed (Cell-Mediated) | **T-lymphocytes** (CD4+ Th1 / CD8+ CTL) — **NO antibody!** | **48–72 hours** | **Mantoux (tuberculin) test**, contact dermatitis, Type 1 lepra reaction, graft rejection, MS, Type 1 DM |",
      },
      {
        heading: "2. Type I Hypersensitivity (Immediate / IgE-Mediated)",
        contentMd:
          "1. **Sensitisation Phase (1st Exposure):** Allergen presented by dendritic cells → **CD4+ Th2** differentiation → **IL-4 & IL-13** drive B-cell class switching to **IgE** → IgE Fc binds high-affinity **FcεRI receptors** on tissue mast cells and blood basophils.\n2. **Effector Phase (Re-exposure — Cross-Linking):** Allergen cross-links two adjacent IgE molecules → Ca²⁺ influx → **degranulation** in two waves:\n   - *Immediate Phase (minutes):* **Pre-formed mediators** — **histamine, tryptase, heparin** → vasodilation, increased vascular permeability, bronchospasm, mucus secretion.\n   - *Late Phase (4–12 hrs):* **Newly synthesised mediators** — **Leukotrienes (LTC₄, LTD₄, LTE₄)**, **PGD₂**, PAF, and **IL-5** (recruits **eosinophils** → sustained airway inflammation).\n- **Treatment Principle (Anaphylaxis):** **IM Adrenaline (1:1000, anterolateral thigh)** immediately! (Corticosteroids/antihistamines are only adjuncts for late phase).",
      },
      {
        heading: "3. Type II Hypersensitivity (Antibody-Dependent Cytotoxic)",
        contentMd:
          "IgG or IgM binds **fixed antigens** on host cell surfaces or extracellular matrix via three mechanisms:\n\n1. **Complement-Mediated Lysis & Opsonisation:** Classical complement activation creates **MAC (C5b–9)** lysis or **C3b opsonisation** → phagocytosis in spleen (e.g., **acute ABO transfusion reaction, Rh haemolytic disease of newborn, AIHA**).\n2. **ADCC (Antibody-Dependent Cell Cytotoxicity):** IgG-coated target cells killed by NK cells, macrophages, or eosinophils via Fcγ receptors.\n3. **Anti-Receptor / Non-Cytotoxic Dysfunction (often called Type V):**\n   - *Stimulatory:* **Graves' disease** (anti-TSH receptor Ab mimics TSH).\n   - *Inhibitory:* **Myasthenia gravis** (anti-nicotinic ACh receptor Ab blocks neuromuscular transmission).\n- **Diagnostic Test:** **Coombs test (DAT / IAT)** for RBC auto/alloantibodies.",
      },
      {
        heading: "4. Type III Hypersensitivity (Immune Complex-Mediated)",
        contentMd:
          "Soluble circulating **Ag–Ab complexes** (especially in slight **antigen excess**, small–medium size!) escape splenic clearance and deposit in small-vessel walls, glomerular basement membranes, synovium, and lungs → fix **classical complement** → generate **C3a & C5a (anaphylatoxins/chemoattractants)** → recruit neutrophils → **frustrated phagocytosis** releases lysosomal enzymes & ROS → **fibrinoid necrosis of vessel walls (leukocytoclastic vasculitis)**.\n\n- **Localised Form — Arthus Reaction:** Intradermal injection of antigen into hyperimmunised host → local painful haemorrhagic necrotic plaque in 4–8 hrs (e.g., booster tetanus reaction).\n- **Systemic Form — Serum Sickness:** Follows foreign protein/antitoxin/drug (penicillin) → **fever, urticaria, arthralgia, lymphadenopathy, proteinuria** 7–14 days post-exposure (low serum C3/C4!).\n- **Other Key Examples:** SLE lupus nephritis, PSGN, Polyarteritis nodosa (HBV), Hypersensitivity pneumonitis (Farmer's lung).",
      },
      {
        heading: "5. Type IV Hypersensitivity (Delayed-Type / T-Cell Mediated)",
        contentMd:
          "Uniquely **antibody-independent** and takes **48–72 hours** to peak:\n\n- **CD4+ Th1 / Th17 Mediated (DTH):** Macrophages/Langerhans cells present antigen to sensitised Th1 cells → secrete **IFN-γ, TNF-α, IL-2** → recruit and activate macrophages → indurated swelling (or **caseating granulomas** if persistent intracellular microbe like *M. tuberculosis*!). Examples: **Tuberculin (Mantoux) skin test**, **contact dermatitis** (nickel, poison ivy), **lepromin test**, Type 1 lepra reaction.\n- **CD8+ CTL Mediated (Direct Cytotoxicity):** Perforin/granzyme & Fas–FasL apoptosis of target cells (e.g., Type 1 diabetes β-cells, viral hepatitis hepatocytes, acute cellular transplant rejection).",
      },
      {
        heading: "6. 7-Mark University Exam Blueprint",
        contentMd:
          "- Definition + **ACID master comparison table** (2 marks)\n- Type I: Sensitisation → FcεRI cross-linking → Preformed vs late-phase mediators (1.5 marks)\n- Type II: Complement lysis + ADCC + anti-receptor examples (**Graves' / MG**) (1 mark)\n- Type III: **Arthus vs Serum sickness** + fibrinoid necrosis mechanism (1.25 marks)\n- Type IV: **CD4+ Th1/IFN-γ granuloma vs CD8+ CTL** + 48–72 hr peak (**Mantoux**) (1.25 marks)",
      },
    ],
  },
  {
    slug: "biomedical-waste-management-rule-2016-full-table",
    estimatedMinutes: 25,
    summary:
      "6★ Microbiology IMP topic: Complete Biomedical Waste Management Rules 2016 (amended 2018/2019) table — Yellow, Red, White, and Blue bins, exact waste contents, bag specifications, pre-treatment, and final disposal.",
    sections: [
      {
        heading: "1. Core Principles of BMW Management Rules, 2016",
        contentMd:
          "Notified by the Ministry of Environment, Forest and Climate Change (MoEFCC), India, the **BMW Rules 2016** replaced the older 10-category 1998 rules with a simplified, enforceable **4-colour segregation system** directly at the **point of generation**.\n\n**Key Mandatory Reforms:**\n- Applies to ALL hospitals, clinics, labs, blood banks, AYUSH centres, vaccination camps, and research facilities.\n- **Phase-out of chlorinated (PVC) plastic bags** (except blood bags initially) because burning PVC emits toxic carcinogenic **dioxins and furans**.\n- **Pre-treatment on site:** Microbiology lab waste, blood bags, and live/attenuated vaccines **must be pre-treated** (autoclaved/microwaved/sterilised) per NACO/WHO guidelines BEFORE disposal.\n- **Strict storage limit:** Untreated BMW must **never be stored beyond 48 hours**.\n- **Bar-coding** system for tracking bags to Common Biomedical Waste Treatment Facility (CBWTF).",
      },
      {
        heading: "2. Complete BMW 2016 Colour-Coding Table (Guaranteed 6★ Exam Question!)",
        contentMd:
          "| Bin / Bag Colour | Container Type | Exact Waste Included | Treatment & Final Disposal |\n| :--- | :--- | :--- | :--- |\n| **YELLOW** | Non-chlorinated plastic bag / container | **(a)** Human anatomical waste (placenta, amputated limb, organs) · **(b)** Animal anatomical waste · **(c)** **Soiled waste** (cotton, gauze, dressings, plaster casts contaminated w/ blood/body fluids) · **(d)** **Expired / discarded medicines & cytotoxic drugs** (label C) · **(e)** Chemical solid & liquid waste · **(f)** Discarded linen/mattresses soaked w/ blood · **(g)** **Microbiology / biotech lab culture plates, stocks, blood bags** (pre-treated!) | **Incineration** or **plasma pyrolysis** or **deep burial** (rural remote areas only); pre-treatment before disposal for lab/blood waste |\n| **RED** | Non-chlorinated plastic bag / container | **Contaminated recyclable (plastic/rubber) waste:** IV sets, IV bottles, tubing, catheters, urine bags, vacutainers, **plastic syringes *WITHOUT* needles**, gloves, goggles (plastic) | **Autoclaving / microwaving / hydroclaving** → **shredding/mutilation** → **authorised recycling** (NEVER landfill/incinerate!) |\n| **WHITE (Translucent)** | **Puncture-proof, leak-proof, tamper-proof** container | **Waste sharps including metals:** Needles, **syringes with fixed needles**, scalpel blades, lancets, surgical blades, needles from tip cutter | **Autoclaving / dry heat sterilisation** → **shredding / mutilation / encapsulation** in concrete sharps pit / foundry |\n| **BLUE** | **Puncture-proof, leak-proof** cardboard box w/ blue marking | **Glassware** (broken/discarded/contaminated vials, **ampoules** — *except cytotoxic!*) + **metallic body implants** | **Disinfection** (1–2% NaOCl / detergent wash) or **autoclaving/microwaving/hydroclaving** → **recycling** |",
      },
      {
        heading: "3. Classic Exam Traps & High-Yield Pairs",
        contentMd:
          "- **Plastic syringe *with* fixed needle** → **WHITE** (translucent sharps).\n- **Plastic syringe *without* needle** → **RED** (recyclable plastic).\n- **Cytotoxic drug glass vials/ampoules** → **YELLOW** (with Cytotoxic symbol 'C', NOT Blue!).\n- **Ordinary medicine glass vials/ampoules** → **BLUE**.\n- **Orthopaedic metallic body implants** → **BLUE** (NOT White!).\n- **Soiled gauze/swab/pad** → **YELLOW**; **unsoiled paper/food wrappers** → **General Municipal Waste (Green/Black)**.\n- **Blood bags & lab culture plates** → **Pre-treat (autoclave) first → YELLOW**.",
      },
      {
        heading: "4. Spill Management & Needle-Stick Injury (Integrated HAI Protocol)",
        contentMd:
          "### Blood & Body-Fluid Spill Management\n- **Small spill (<10 mL):** Wear gloves → wipe with absorbent towel (dispose in Yellow) → wipe with **1% freshly prepared sodium hypochlorite** (contact time 10 min) → clean with detergent/water.\n- **Large spill (>10 mL):** Cordon area → wear full PPE → cover spill with absorbent tissue/newspaper → **pour 1% freshly prepared sodium hypochlorite** from outside in → wait **10–20 minutes** → scoop into Yellow bag → mop with soap & water.\n\n### Needle-Stick Injury (NSI) Immediate First Aid\n1. **Wash immediately** under running water with soap (NO scrubbing, **DO NOT squeeze or suck the wound**, NO bleach!).\n2. Report to HICC/nodal officer immediately.\n3. Check source & HCW baseline **HIV, HBsAg, Anti-HBs titre, Anti-HCV**.\n4. Start **HIV Post-Exposure Prophylaxis (PEP)** ideally **within 2 hours** (maximum **72 hours**) for 28 days (TDF + 3TC + DTG per NACO).",
      },
      {
        heading: "5. 7-Mark University Exam Blueprint",
        contentMd:
          "- Core rules (4 colours, non-chlorinated bags, 48-hr rule, pre-treatment of lab waste) (1 mark)\n- **Complete 4-row Yellow / Red / White / Blue table** with Container + Waste + Final Treatment (4 marks)\n- 4 classic exam traps (cytotoxic vial, fixed-needle syringe, metallic implant, blood bag pre-treatment) (1 mark)\n- Brief blood-spill concentration (**1% fresh NaOCl**) + NSI first aid (1 mark)",
      },
    ],
  },
  {
    slug: "cholera-classification-gardner-venkatraman-patho-lab-d-prevention",
    estimatedMinutes: 30,
    summary:
      "Full 7-mark Microbiology essay on Vibrio cholerae: Gardner & Venkatraman classification, Classical vs El Tor biotypes, cholera toxin cAMP pathogenesis, rice-water stool lab diagnosis (TCBS, string test), and prevention.",
    sections: [
      {
        heading: "1. Morphology & Gardner–Venkatraman Classification",
        contentMd:
          "***Vibrio cholerae*** is a **curved (comma-shaped), Gram-negative, non-sporing bacillus** exhibiting rapid **darting motility** (single polar flagellum). It is **oxidase-positive**, grows best at **alkaline pH 8.2–8.6** (tolerates pH 9!), and ferments sucrose.\n\n### Gardner & Venkatraman Classification (High-Yield!)\n- Based on **O (somatic) antigen** (~200 serogroups):\n  - **O1 Serogroup (Epidemic Cholera):** Further split by **A, B, C** antigens into 3 serotypes: **Ogawa** (AB), **Inaba** (AC), **Hikojima** (ABC). Divided into 2 biotypes: **Classical** & **El Tor**.\n  - **O139 (Bengal) Serogroup:** Emerged 1992 in India/Bangladesh; capsulated, epidemic potential, **does NOT cross-react with O1 antiserum!**\n  - **Non-O1 / Non-O139:** Sporadic mild gastroenteritis / wound infections (no epidemic cholera).\n\n| Feature | Classical Biotype | El Tor Biotype (Current Pandemic!) |\n| :--- | :--- | :--- |\n| **Beta-haemolysis on Sheep Blood Agar** | Negative | **Positive** |\n| **Polymyxin B (50 U) Sensitivity** | **Sensitive** | Resistant |\n| **Chick RBC Agglutination** | Negative | **Positive** |\n| **Voges-Proskauer (VP) Test** | Negative | **Positive** |\n| **Mukherjee Phage IV** | **Susceptible** | Resistant |",
      },
      {
        heading: "2. Pathogenesis — Cholera Toxin (A–B5 Exotoxin) & Rice-Water Stool",
        contentMd:
          "Transmission is **faeco-oral** (contaminated water; high infective dose ~10⁸ due to acid sensitivity, lower in achlorhydria). *V. cholerae* does **NOT invade the mucosa** — zero PMNs/blood in stool!\n\n1. **Adhesion:** Colonises small intestine via **Toxin-Coregulated Pili (TCP)** and mucinase.\n2. **Cholera Toxin (CT — heat-labile A–B₅ enterotoxin):**\n   - **5 B subunits** bind **GM₁ ganglioside** receptors on enterocytes.\n   - **A₁ active subunit** enters and irreversibly **ADP-ribosylates Gₛα** protein → locks **adenylyl cyclase ON**.\n   - Massive surge in **intracellular cAMP** → opens **CFTR Cl⁻ channels** (secretion of Cl⁻, HCO₃⁻, H₂O) AND **blocks Na⁺/Cl⁻ absorption**.\n3. **Clinical Effect:** Profuse, painless, effortless **'rice-water' stools** (colourless watery fluid with mucus flakes, fishy odour, up to 15–20 L/day!), severe **isotonic dehydration**, **hypokalaemia**, **metabolic acidosis (HCO₃⁻ loss)**, sunken eyes, washerwoman's hands, shock/ATN if untreated.",
      },
      {
        heading: "3. Laboratory Diagnosis",
        contentMd:
          "- **Specimen:** Fresh watery stool (NOT swab if possible) or rectal swab. **Transport media:** **Venkatraman-Ramakrishnan (VR) medium** or **Cary-Blair medium** / alkaline peptone water.\n- **Direct Microscopy:** **Darting motility** (dark-field / hanging drop — immobilised specifically by O1 antiserum!).\n- **Enrichment:** **Alkaline Peptone Water (APW, pH 8.6)** for **6–8 hrs** (forms surface pellicle).\n- **Selective Media:**\n  - **TCBS (Thiosulphate-Citrate-Bile-Sucrose) Agar:** Classic **flat, shiny YELLOW colonies** (sucrose fermentation!).\n  - **MacConkey Agar:** Pale non-lactose-fermenting colonies initially (late pink). **Monsur's GTTA medium:** Black-centred colonies.\n- **Biochemical Tests:** **Oxidase positive**, **Cholera Red Reaction positive** (indole + nitrate → pink on H₂SO₄), **String Test positive** (0.5% sodium deoxycholate → mucoid string!), slide agglutination with O1 / O139 antisera.",
      },
      {
        heading: "4. Management Principles & Prevention",
        contentMd:
          "- **Cornerstone — Fluid & Electrolyte Replacement (cuts mortality from >50% to <1%!):**\n  - Mild/moderate: **WHO low-osmolarity ORS**.\n  - Severe dehydration / shock: **IV Ringer's Lactate** (preferred over NS because it supplies **K⁺ and lactate→HCO₃⁻ buffer**!).\n- **Adjuncts:** Zinc supplementation (children) + **short-course antibiotics** (Doxycycline single dose, Azithromycin — shortens stool volume/duration).\n- **Oral Cholera Vaccines (OCV):** **Shanchol / Euvichol** (killed whole-cell O1+O139, 2 doses 14 days apart — safe & effective in outbreaks), **Dukoral** (killed O1 + rCTB subunit). Water chlorination & sanitation remain primary control.",
      },
      {
        heading: "5. 7-Mark University Exam Blueprint",
        contentMd:
          "- Morphology (comma, darting motility, oxidase+) + **Gardner-Venkatraman classification** (O1/O139, Ogawa/Inaba/Hikojima) (1.5 marks)\n- **Classical vs El Tor 5-point table** (1.5 marks)\n- **Cholera toxin A–B₅ → GM₁ → Gₛα ADP-ribosylation → ↑ cAMP → CFTR Cl⁻ secretion** (1.5 marks)\n- Lab diagnosis (**VR transport → APW → TCBS yellow → String test → O1 agglutination**) (1.5 marks)\n- **Ringer's lactate / ORS** + killed OCV prevention (1 mark)",
      },
    ],
  },
  {
    slug: "malaria-life-cycle-lab-d",
    estimatedMinutes: 35,
    summary:
      "Full 7-mark Parasitology essay on Malaria (Plasmodium falciparum, vivax, malariae, ovale): complete Anopheles/Human life cycle, pernicious falciparum complications, Peripheral Smear + RDT Lab Diagnosis, and preventive strategies.",
    sections: [
      {
        heading: "1. Causative Species & Hosts",
        contentMd:
          "Malaria is caused by intracellular protozoan ***Plasmodium*** species (**P. falciparum** — malignant tertian; **P. vivax** — benign tertian; **P. ovale** — tertian; **P. malariae** — quartan; **P. knowlesi** — quotidian).\n\n- **Definitive Host (Sexual Cycle — Sporogony):** Female ***Anopheles*** mosquito.\n- **Intermediate Host (Asexual Cycle — Schizogony):** Humans.\n- **Infective Form (to humans):** **Sporozoites** (spindle-shaped, in mosquito salivary glands). *(Transfusion/vertical malaria bypasses liver stage — no relapses!)*",
      },
      {
        heading: "2. Complete Life Cycle (Human & Mosquito Phases)",
        contentMd:
          "### A. Human Asexual Phase (Schizogony)\n1. **Pre-erythrocytic (Exo-erythrocytic) Hepatic Schizogony:** Bite injects **sporozoites** → reach hepatocytes within 30 min → form hepatic schizonts → release thousands of **merozoites**.\n   - ***P. vivax* & *P. ovale* uniquely form dormant HYPNOZOITES** in liver → cause **true relapses** months/years later (prevented only by **Primaquine / Tafenoquine**!).\n   - *P. falciparum* & *P. malariae* have **NO hypnozoites** (*recrudescence* comes from surviving blood stages).\n2. **Erythrocytic Schizogony (Causes Clinical Disease!):** Merozoites invade RBCs (*P. vivax* prefers reticulocytes via **Duffy antigen**; *P. falciparum* invades **RBCs of ALL ages** → hyperparasitaemia!) → **Ring trophozoite → Amoeboid trophozoite → Schizont → RBC rupture releases merozoites + haemozoin pigment + pyrogens** → synchronous **fever paroxysm** (Cold → Hot → Sweating stage every 48 hrs tertian / 72 hrs quartan).\n3. **Gametocytogenesis:** Some merozoites differentiate into **male (micro-) and female (macro-) gametocytes** (*banana/crescent-shaped* in *P. falciparum*!) — infective form for the mosquito!\n\n### B. Mosquito Sexual Phase (Sporogony, ~10–14 days)\nIngested gametocytes → gametes → fertilisation in midgut → **zygote → motile ookinete → oocyst** under stomach wall → bursts releasing **sporozoites** that migrate to salivary glands.",
      },
      {
        heading: "3. Pathogenesis of Severe *P. falciparum* Malaria",
        contentMd:
          "High virulence stems from **hyperparasitaemia (>5%)** AND **cytoadherence / sequestration**:\n- *P. falciparum* expresses **PfEMP-1** knobs on infected RBCs → bind endothelial **ICAM-1, CD36, and CSA** (placenta!) → RBCs stick inside deep microvascular beds (**cerebral, renal, pulmonary**) → microvascular obstruction, hypoxia, lactic acidosis, and **rosetting**.\n- **Major Complications:** **Cerebral malaria** (coma, seizures, retinal haemorrhages), **Blackwater fever** (massive intravascular haemolysis + haemoglobinuria + ATN), severe anaemia, hypoglycaemia, ARDS, placental malaria (IUGR/stillbirth).",
      },
      {
        heading: "4. Laboratory Diagnosis (Gold Standard & Rapid Tests)",
        contentMd:
          "- **Gold Standard — Peripheral Blood Smear (Giemsa / JSB Stain):**\n  - **Thick Smear:** *More sensitive* (20–40× concentrated, RBCs lysed) — detects parasitaemia & quantifies density.\n  - **Thin Smear:** *Species identification* (intact RBCs!).\n  - **Key Morphology (*P. falciparum* vs *P. vivax*):**\n    - *P. falciparum:* Normal-size RBC, **multiple delicate ring forms (accole/appliqué, double chromatin dot 'headphone')**, **Maurer's clefts**, **crescent/banana-shaped gametocytes**; schizonts rarely seen in peripheral blood (sequestered!).\n    - *P. vivax:* **Enlarged RBC**, **Schüffner's stippling dots**, amoeboid trophozoite, **round gametocytes**.\n- **Rapid Diagnostic Tests (RDT — Immunochromatography):** Detect **HRP-2** (*P. falciparum* only — stays positive 2–4 wks post-cure!) and **pLDH / Aldolase** (pan-malarial; detects live parasites, useful for follow-up!).\n- **Additional Tools:** **QBC (Quantitative Buffy Coat)** fluorescence tube (acridine orange), PCR (low-level/mixed species).",
      },
      {
        heading: "5. Prevention & National Control Principles",
        contentMd:
          "- **Prompt Treatment & Transmission Block:** **ACT** for *P. falciparum* (+ **single-dose Primaquine** gametocidal!); **Chloroquine + 14-day Primaquine** for *P. vivax* radical cure (check **G6PD status** first!).\n- **Vector Control (Integrated):** Insecticide-treated bed nets (**LLINs**), indoor residual spraying (IRS), larvicides / *Gambusia* fish, source reduction of stagnant water.\n- **Chemoprophylaxis (Travellers):** Doxycycline, Atovaquone-proguanil, or Mefloquine (region-dependent). **Vaccines:** **RTS,S/AS01** and **R21/Matrix-M** recommended by WHO in high-burden paediatric settings.",
      },
      {
        heading: "6. 7-Mark University Exam Blueprint",
        contentMd:
          "- Hosts + infective forms (Sporozoite vs Gametocyte) (1 mark)\n- Complete life cycle flow (**Pre-erythrocytic/hypnozoites → Erythrocytic → Gametocytes → Sporogony**) (2 marks)\n- *P. falciparum* **PfEMP-1 cytoadherence/sequestration** + Blackwater fever/cerebral malaria (1 mark)\n- **Thick vs Thin smear** + *P. falciparum* (banana gametocyte, appliqué rings, Maurer's) vs *P. vivax* (enlarged, Schüffner's) + **HRP-2 vs pLDH RDT** (2.5 marks)\n- Control / G6PD check before Primaquine (0.5 mark)",
      },
    ],
  },
];
