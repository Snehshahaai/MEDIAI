import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_MICROBIOLOGY_BATCH2: DeepTopicUpgrade[] = [
  {
    slug: "mechanism-of-autoimmunity",
    estimatedMinutes: 30,
    summary:
      "6★ Immunology essay on Central & Peripheral Self-Tolerance, 6 classic mechanisms of autoimmunity breakdown, HLA associations, and key organ-specific vs systemic autoimmune diseases.",
    sections: [
      {
        heading: "1. Definition & Normal Immunological Tolerance",
        contentMd:
          "**Autoimmunity** arises when the immune system loses **self-tolerance** and mounts humoral (autoantibodies) or cell-mediated (autoreactive T-cells) attacks against host antigens.\n\n- **Central Tolerance:** Occurs in **thymus** (*T-cells*: **AIRE** gene displays peripheral self-antigens → strong self-reactors undergo **negative selection / clonal deletion**) and **bone marrow** (*B-cells*: **receptor editing** or clonal deletion).\n- **Peripheral Tolerance:** Controls escapees via **Anergy** (Ag recognition without B7–CD28 co-stimulation), **Regulatory T-cells (Tregs: CD4+ CD25+ FOXP3+)** secreting **IL-10 & TGF-β**, **Activation-Induced Cell Death (Fas–FasL apoptosis)**, and **Immunological Ignorance** (sequestered sites).",
      },
      {
        heading: "2. Six Mechanisms of Autoimmunity Breakdown (Core 6★ Answer!)",
        contentMd:
          "1. **Molecular Mimicry (Cross-Reacting Antigens):** Microbial epitopes resemble self-tissues — ***Streptococcus pyogenes* M protein ↔ cardiac myosin** (Acute Rheumatic Fever!), ***Campylobacter jejuni* ↔ gangliosides** (Guillain-Barré syndrome!).\n2. **Release of Sequestered (Hidden) Antigens:** Trauma exposes normally hidden tissues → **sympathetic ophthalmia** (lens/uvea), **sperm antigens** post-vasectomy, myocardial proteins (Dressler syndrome!).\n3. **Epitope Spreading:** Initial tissue injury releases previously cryptic self-epitopes amplifying secondary autoimmune waves (SLE, MS).\n4. **Polyclonal B-Cell Activation / Superantigens:** EBV, bacterial LPS, or *S. aureus* superantigens non-specifically activate self-reactive clones.\n5. **Bypass of T-Helper Cell Tolerance / Failure of Tregs or Fas:** *FOXP3* mutation (**IPEX syndrome**), *Fas/FasL* defect (**ALPS**), cytokine dysregulation (excess IL-17/TNF/IFN-α).\n6. **Altered Self (Neo-antigen / Hapten):** Drugs or viral changes modify host proteins — e.g., **methyldopa → AIHA**, **hydralazine/procainamide → drug-induced lupus**!",
      },
      {
        heading: "3. Genetic Susceptibility (HLA) & Disease Classification",
        contentMd:
          "- **Key Exam HLA Links:** **HLA-B27** (Ankylosing spondylitis, Reactive arthritis), **HLA-DR3/DR4** (Type 1 DM), **HLA-DR4** (Rheumatoid arthritis), **HLA-DR2/DR3** (SLE), **HLA-DQ2/DQ8** (Coeliac disease).\n- **Organ-Specific Examples:** Hashimoto thyroiditis, Graves' disease, Type 1 DM, Myasthenia gravis, Goodpasture syndrome, Pernicious anaemia.\n- **Systemic (Non-Organ-Specific) Examples:** **SLE** (anti-dsDNA, anti-Sm, ANA), **Rheumatoid arthritis** (RF, **anti-CCP**), Systemic sclerosis, Sjögren syndrome, Polyarteritis nodosa.",
      },
    ],
  },
  {
    slug: "dengue-chikungunya-patho-classification-ld",
    estimatedMinutes: 30,
    summary:
      "5★ Virology essay comparing Dengue (Flavivirus, ADE pathogenesis, WHO 2009 classification, NS1/IgM/IgG timeline) vs Chikungunya (Alphavirus, crippling polyarthralgia) — including vector control.",
    sections: [
      {
        heading: "1. Causative Viruses & Vector",
        contentMd:
          "- **Dengue Virus (DENV 1–4):** *Flaviviridae* (**Flavivirus**), enveloped, **+ssRNA**. Four antigenically distinct serotypes (**DENV 1–4**). Recovery confers **lifelong homotypic immunity** but only brief heterotypic protection.\n- **Chikungunya Virus (CHIKV):** *Togaviridae* (**Alphavirus**), enveloped, **+ssRNA**.\n- **Shared Vector:** Daytime-biting female ***Aedes aegypti*** (and *Ae. albopictus*) breeding in **clean stagnant artificial water containers** (coolers, tyres, flower pots!).",
      },
      {
        heading: "2. Pathogenesis — Antibody-Dependent Enhancement (ADE) in Dengue",
        contentMd:
          "Secondary infection with a **DIFFERENT Dengue serotype** is the primary driver of **Severe Dengue**:\n- Pre-existing **non-neutralising heterotypic IgG antibodies** bind the new serotype and facilitate **Fcγ-receptor-mediated uptake into macrophages/monocytes** (**ADE!**).\n- Result: Massive **viral amplification → cytokine storm (TNF-α, IL-6, IFN-γ, VEGF) → severe endothelial dysfunction & plasma leakage** (rising **haematocrit >20%**, pleural effusion, ascites!), **thrombocytopenia** (anti-platelet Abs + bone marrow suppression), and **DIC/haemorrhage**.",
      },
      {
        heading: "3. WHO 2009 Dengue Classification & Lab Diagnosis Timeline",
        contentMd:
          "**WHO 2009 Classification:** (1) **Dengue without warning signs**, (2) **Dengue with warning signs** (abdominal pain, persistent vomiting, fluid accumulation, mucosal bleed, lethargy, liver >2 cm, **↑ Hct with rapid ↓ platelets!**), (3) **Severe Dengue** (severe plasma leakage/shock, severe haemorrhage, severe organ impairment).\n\n| Test | Best Window | Key Interpretation |\n| :--- | :--- | :--- |\n| **RT-PCR** | Days 1–5 | Gold standard; confirms serotype |\n| **NS1 Antigen (ELISA / RDT)** | **Days 1–5 (Febrile phase)** | High specificity; earliest routine antigen test! |\n| **IgM Antibody (MAC-ELISA)** | **Day 5 onwards** (peaks 2 wks) | Primary acute infection marker |\n| **IgG Antibody** | Low/late in 1°; **HIGH & EARLY in 2°!** | **IgM:IgG ratio >1.2 = Primary; <1.2 = Secondary dengue!** |",
      },
      {
        heading: "4. Dengue vs Chikungunya — Key Clinical Differentiator",
        contentMd:
          "- **Dengue ('Breakbone fever'):** Prominent retro-orbital pain, **marked thrombocytopenia + plasma leakage/haemorrhagic shock**, leukopenia.\n- **Chikungunya ('Bent over'):** Dramatic **bilateral symmetric incapacitating small-joint polyarthralgia/arthritis** (may persist months!), high fever, rash; **mild/absent thrombocytopenia & NO shock/leakage!**",
      },
    ],
  },
  {
    slug: "standard-precautions-hand-hygiene-ppe-bmw-spill-management",
    estimatedMinutes: 25,
    summary:
      "5★ HAI & Infection Control essay covering all components of Standard Precautions (WHO Hand Hygiene 5 Moments & 6 Steps, PPE donning/doffing, Respiratory Hygiene, BMW 2016, 1% NaOCl Spill Management, and NSI PEP).",
    sections: [
      {
        heading: "1. Principle & Core Components of Standard Precautions",
        contentMd:
          "**Standard Precautions** are the baseline infection-control practices applied to **EVERY patient at EVERY encounter** regardless of known infection status, assuming all blood, body fluids (except sweat), secretions, non-intact skin, and mucous membranes may harbour infectious agents.\n\n1. **Hand Hygiene** (single most effective HAI prevention measure!).\n2. **Personal Protective Equipment (PPE)** (risk-based selection).\n3. **Respiratory Hygiene / Cough Etiquette**.\n4. **Safe Injection Practices & Sharps Safety** (never recap needles!).\n5. **Biomedical Waste (BMW 2016) Segregation** at source.\n6. **Environmental Cleaning & Blood/Body-Fluid Spill Management**.\n7. **Patient Care Equipment Reprocessing** (Spaulding: Critical, Semi-critical, Non-critical) & **Safe Linen Handling**.",
      },
      {
        heading: "2. WHO 5 Moments & 6 Steps of Hand Hygiene",
        contentMd:
          "- **My 5 Moments:** (1) Before touching a patient, (2) Before clean/aseptic procedure, (3) After body-fluid exposure risk, (4) After touching a patient, (5) After touching patient surroundings.\n- **Method & Duration:** **ABHR (70–80% alcohol):** **20–30 sec** (routine clean hands). **Soap & Water:** **40–60 sec** (mandatory when visibly soiled, blood splash, restroom, or ***C. difficile* spores**!).\n- **6 Steps:** Palm-to-palm → Back of hands → Interlaced fingers → Backs of fingers → Rotational thumb rubbing → Fingertips in opposite palm.",
      },
      {
        heading: "3. PPE Sequence, Spill Management & Needle-Stick Injury (NSI)",
        contentMd:
          "- **DONNING:** Gown → Mask / **N95 respirator (fit check!)** → Goggles / Face shield → **Gloves (last, over cuffs!)**.\n- **DOFFING (most self-contamination occurs here!):** **Gloves (first!)** → Goggles/Face shield → Gown (roll inside-out) → Mask/N95 (by ties only; N95 outside room!) → **Hand Hygiene**.\n- **Blood Spill Kit:** Freshly prepared **1% sodium hypochlorite** (**10 min** contact time small spill; **10–20 min** covered w/ absorbent tissue for large spill >10 mL) → discard in **Yellow** BMW bag.\n- **NSI Protocol:** Wash immediately with running water + soap (**DO NOT squeeze/suck!**) → report to HICC → test source/HCW (HIV, HBsAg, Anti-HBs, Anti-HCV) → start **HIV PEP within 2 hrs (max 72 hrs)** for 28 days.",
      },
    ],
  },
];
