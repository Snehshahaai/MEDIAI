import { PrismaClient, type DifficultyLevel, type Prisma, type SubjectSlug } from "@prisma/client";

const prisma = new PrismaClient();

interface WorkflowStepSeed {
  stepNumber: number;
  title: string;
  prompt: string;
  options?: { label: string; isCorrect: boolean }[];
  modelAnswer: string;
}

interface ClinicalCaseSeed {
  primarySubject: SubjectSlug;
  slug: string;
  title: string;
  systemName: string;
  difficulty: DifficultyLevel;
  patientProfile: { label: string; age: string; sex: string; occupation: string; note: string };
  chiefComplaints: string;
  historySummary: string;
  examinationFindings: { label: string; value: string }[];
  labInvestigations: { test: string; result: string; flag?: "HIGH" | "LOW" | "NORMAL" | "POS" }[];
  imagingFindings: string;
  workflowPrompts: WorkflowStepSeed[];
  expertExplanation: string;
  linkedTopicSlugs: { subject: SubjectSlug; slug: string }[];
}

const CASES: ClinicalCaseSeed[] = [
  {
    primarySubject: "MICROBIOLOGY",
    slug: "pulmonary-tuberculosis-case",
    title: "Chronic Productive Cough & Evening Rise of Fever",
    systemName: "Respiratory",
    difficulty: "INTERMEDIATE",
    patientProfile: {
      label: "Fictional Patient #01",
      age: "34 years",
      sex: "Male",
      occupation: "Construction worker",
      note: "Educational simulation only — not a real patient record.",
    },
    chiefComplaints: "Productive cough for 5 weeks with occasional blood-streaked sputum, evening rise of temperature, drenching night sweats, and 6 kg weight loss.",
    historySummary: "No prior TB treatment. Non-diabetic, occasional smoker. Roommate had a chronic cough 6 months ago.",
    examinationFindings: [
      { label: "Temp / Pulse", value: "37.9°C / 96 bpm" },
      { label: "BMI", value: "17.4 kg/m² (underweight)" },
      { label: "Chest Auscultation", value: "Amphoric/bronchial breath sounds & crepitations in right infraclavicular area" },
      { label: "Lymph Nodes", value: "Small non-tender right cervical node" },
    ],
    labInvestigations: [
      { test: "Sputum ZN Stain (2 samples)", result: "3+ Pink beaded acid-fast bacilli", flag: "POS" },
      { test: "CBNAAT / GeneXpert MTB/RIF", result: "M. tb complex DETECTED; Rifampicin resistance NOT detected", flag: "POS" },
      { test: "ESR", result: "78 mm/1st hr", flag: "HIGH" },
      { test: "HIV Screening", result: "Non-reactive", flag: "NORMAL" },
    ],
    imagingFindings: "Chest X-ray (PA): Patchy fibronodular infiltrates with a 2.5 cm thick-walled cavity in the right upper lobe.",
    workflowPrompts: [
      {
        stepNumber: 1,
        title: "Identify the Main Clinical Problem",
        prompt: "Which syndromic presentation best fits this patient?",
        options: [
          { label: "Subacute/chronic cavitating lower respiratory infection with constitutional B-symptoms", isCorrect: true },
          { label: "Acute viral upper respiratory tract infection", isCorrect: false },
          { label: "Acute left ventricular failure with pink frothy sputum", isCorrect: false },
        ],
        modelAnswer: "Chronic (>2 wk) cough with haemoptysis, evening fever, night sweats, weight loss, and right upper lobe cavity strongly indicates presumptive pulmonary tuberculosis.",
      },
      {
        stepNumber: 2,
        title: "Suggest Differential Diagnoses",
        prompt: "Which key differentials must be considered alongside Pulmonary TB?",
        modelAnswer: "Pulmonary tuberculosis (top), lung abscess, bronchogenic squamous cell carcinoma (cavitary!), necrotising pneumonia, endemic mycoses/aspergilloma.",
      },
      {
        stepNumber: 3,
        title: "Select Appropriate Investigations",
        prompt: "Which rapid test simultaneously confirms M. tuberculosis DNA AND Rifampicin resistance?",
        options: [
          { label: "CBNAAT / GeneXpert MTB/RIF on sputum", isCorrect: true },
          { label: "Widal tube agglutination", isCorrect: false },
          { label: "Serum amylase", isCorrect: false },
        ],
        modelAnswer: "Two sputum samples for ZN/LED microscopy + CBNAAT (rpoB gene detection in <2 hours) + chest X-ray + baseline HIV/diabetes screening.",
      },
      {
        stepNumber: 4,
        title: "Interpret Investigation Results",
        prompt: "What does 'MTB detected, Rifampicin resistance NOT detected' mean?",
        modelAnswer: "Active drug-sensitive pulmonary tuberculosis (infectious smear-positive 3+); initiate standard NTEP drug-sensitive regimen with airborne precautions.",
      },
      {
        stepNumber: 5,
        title: "Identify the Likely Pathology",
        prompt: "What classic microscopic tissue reaction occurs in the right upper lobe lesion?",
        options: [
          { label: "Caseating epithelioid granuloma with Langhans giant cells", isCorrect: true },
          { label: "Fibrinous alveolar exudate packed with RBCs (red hepatisation)", isCorrect: false },
          { label: "Minimal change podocyte effacement", isCorrect: false },
        ],
        modelAnswer: "Delayed-type (Type IV) hypersensitivity forms epithelioid granulomas with central acellular caseous necrosis, multinucleated Langhans giant cells (horseshoe nuclei), and a lymphocytic cuff.",
      },
      {
        stepNumber: 6,
        title: "Identify the Relevant Microorganism",
        prompt: "State the causative agent and why it resists standard Gram staining.",
        modelAnswer: "Mycobacterium tuberculosis — hydrophobic waxy mycolic-acid cell wall resists aqueous stains and resists 20% H₂SO₄ decolourisation (acid-fast).",
      },
      {
        stepNumber: 7,
        title: "Pharmacological Treatment Principles",
        prompt: "Name the 4 first-line drugs of the intensive phase and explain why monotherapy is forbidden.",
        modelAnswer: "HRZE (Isoniazid, Rifampicin, Pyrazinamide, Ethambutol) followed by HRE continuation per current NTEP guidelines. Combination therapy prevents rapid selection of resistant mutants (MDR-TB).",
      },
      {
        stepNumber: 8,
        title: "Follow-up Viva Question",
        prompt: "Which adverse effect requires baseline and periodic visual acuity/colour vision checks?",
        modelAnswer: "Ethambutol — retrobulbar optic neuritis (red-green colour discrimination loss).",
      },
    ],
    expertExplanation: "This case unifies all three MBBS Phase II subjects: caseating granulomatous pathology, acid-fast mycobacterial diagnosis (ZN + CBNAAT), and rational multi-drug anti-tubercular therapy (HRZE) preventing MDR-TB.",
    linkedTopicSlugs: [
      { subject: "MICROBIOLOGY", slug: "tuberculosis-patho-clinical-features-lab-d-mdr-tb-rntcp-bcg-vaccine" },
      { subject: "PATHOLOGY", slug: "tuberculosis-lab-diagnosis" },
      { subject: "PHARMACOLOGY", slug: "mdr-tb-regimen-2nd-line-anti-tb-drugs-group-a-b-c" },
    ],
  },
  {
    primarySubject: "PATHOLOGY",
    slug: "iron-deficiency-anaemia-case",
    title: "Progressive Fatigue, Spoon Nails & Microcytic Smear",
    systemName: "Haematology",
    difficulty: "FOUNDATION",
    patientProfile: {
      label: "Fictional Patient #02",
      age: "27 years",
      sex: "Female",
      occupation: "School teacher",
      note: "Educational simulation only — not a real patient record.",
    },
    chiefComplaints: "Progressive fatigue, exertional breathlessness, brittle spoon-shaped nails, and craving to chew ice (pagophagia) for 4 months.",
    historySummary: "Heavy menstrual bleeding lasting 8 days per cycle for the past 2 years. Vegetarian diet.",
    examinationFindings: [
      { label: "Conjunctiva / Tongue", value: "Marked pallor; smooth glossy tongue (atrophic glossitis)" },
      { label: "Nails", value: "Concave spoon-shaped nails (koilonychia)" },
      { label: "Vitals", value: "PR 104 bpm · BP 108/68 mmHg" },
    ],
    labInvestigations: [
      { test: "Haemoglobin", result: "7.8 g/dL", flag: "LOW" },
      { test: "MCV / MCH", result: "64 fL / 20 pg", flag: "LOW" },
      { test: "RDW", result: "19.5%", flag: "HIGH" },
      { test: "Serum Ferritin", result: "6 ng/mL", flag: "LOW" },
      { test: "TIBC", result: "490 µg/dL", flag: "HIGH" },
      { test: "Peripheral Smear", result: "Microcytic hypochromic RBCs + pencil cells", flag: "POS" },
    ],
    imagingFindings: "Pelvic ultrasound recommended to evaluate cause of menorrhagia (e.g., uterine fibroid/leiomyoma).",
    workflowPrompts: [
      {
        stepNumber: 1,
        title: "Identify the Main Clinical Problem",
        prompt: "What is the primary haematological abnormality?",
        options: [
          { label: "Severe microcytic hypochromic anaemia with epithelial iron-deficiency signs", isCorrect: true },
          { label: "Macrocytic megaloblastic anaemia", isCorrect: false },
          { label: "Acute leukaemia with blasts", isCorrect: false },
        ],
        modelAnswer: "Severe microcytic hypochromic anaemia accompanied by classic tissue iron-depletion signs (koilonychia, glossitis, pagophagia).",
      },
      {
        stepNumber: 2,
        title: "Suggest Differential Diagnoses",
        prompt: "List the four major microcytic hypochromic anaemias (`TAILS` / `CITS`).",
        modelAnswer: "Iron Deficiency Anaemia, Thalassaemia trait, Anaemia of Chronic Disease, Sideroblastic anaemia (rarely lead poisoning).",
      },
      {
        stepNumber: 3,
        title: "Select Appropriate Investigations",
        prompt: "Which single blood test best confirms depleted body iron stores?",
        options: [
          { label: "Serum Ferritin", isCorrect: true },
          { label: "Serum Methylmalonic Acid", isCorrect: false },
          { label: "Direct Coombs Test", isCorrect: false },
        ],
        modelAnswer: "Serum ferritin (<15 ng/mL is virtually diagnostic of IDA); marrow Perls' Prussian blue stain is gold standard if ambiguous.",
      },
      {
        stepNumber: 4,
        title: "Interpret Investigation Results",
        prompt: "Explain why RDW and TIBC are both elevated here (vs β-thalassaemia trait).",
        modelAnswer: "Varying iron supply creates heterogeneous RBC sizes (↑RDW), while hepatocytes upregulate transferrin synthesis (↑TIBC) to scavenge iron. Thalassaemia trait has normal RDW, normal ferritin, and elevated HbA2.",
      },
      {
        stepNumber: 5,
        title: "Identify the Likely Pathology",
        prompt: "State the likely diagnosis and underlying root cause to evaluate.",
        modelAnswer: "Iron Deficiency Anaemia secondary to chronic menstrual blood loss + low bioavailable dietary iron (always find the bleeding source!).",
      },
      {
        stepNumber: 6,
        title: "Relevant Microorganism (If Applicable)",
        prompt: "In India, which intestinal helminth must be considered when GI blood loss causes IDA?",
        modelAnswer: "Hookworm (*Ancylostoma duodenale* / *Necator americanus*) — stool microscopy for ova/parasites when GI loss is suspected.",
      },
      {
        stepNumber: 7,
        title: "Pharmacological Treatment Principles",
        prompt: "Choose preferred oral therapy, an absorption enhancer, and duration after Hb normalises.",
        modelAnswer: "Oral ferrous sulphate (Fe²⁺) with Vitamin C (avoid tea/milk/antacids within 2 h); continue **3–6 months after Hb normalises** to restore ferritin. Counsel about harmless black stools.",
      },
      {
        stepNumber: 8,
        title: "Follow-up Viva Question",
        prompt: "When should you check reticulocyte count to confirm response?",
        modelAnswer: "Days 7–10 (reticulocytosis peak); lack of response suggests non-adherence, ongoing bleeding, malabsorption, or wrong diagnosis.",
      },
    ],
    expertExplanation: "IDA illustrates the complete diagnostic-to-therapeutic loop: RBC indices & ferritin confirm store depletion, source evaluation catches chronic blood loss, and ferrous salt therapy continues beyond Hb normalisation.",
    linkedTopicSlugs: [
      { subject: "PATHOLOGY", slug: "iron-deficiency-anemia-causes-c-f-investigations" },
      { subject: "PHARMACOLOGY", slug: "drugs-for-iron-deficiency-anemia" },
    ],
  },
  {
    primarySubject: "PATHOLOGY",
    slug: "acute-myocardial-infarction-case",
    title: "Crushing Substernal Chest Pain with Diaphoresis",
    systemName: "Cardiovascular",
    difficulty: "INTERMEDIATE",
    patientProfile: {
      label: "Fictional Patient #03",
      age: "56 years",
      sex: "Male",
      occupation: "Accountant",
      note: "Educational simulation only — not a real patient record.",
    },
    chiefComplaints: "Sudden crushing central chest pain radiating to left arm and jaw for 90 minutes, associated with profuse sweating and nausea.",
    historySummary: "Hypertensive (poorly controlled), Type 2 Diabetes for 8 years, 20 pack-year smoker.",
    examinationFindings: [
      { label: "BP / PR", value: "152/94 mmHg · 108 bpm" },
      { label: "General", value: "Anxious, clammy, diaphoretic" },
      { label: "CVS", value: "S4 gallop heard; lungs clear" },
    ],
    labInvestigations: [
      { test: "ECG (12-lead)", result: "ST-segment elevation in V1–V4 (anterior leads)", flag: "POS" },
      { test: "High-sensitivity Troponin I", result: "Markedly elevated (and rising)", flag: "HIGH" },
      { test: "CK-MB", result: "Elevated", flag: "HIGH" },
      { test: "LDL Cholesterol", result: "168 mg/dL", flag: "HIGH" },
    ],
    imagingFindings: "Anterior wall ST-elevation myocardial infarction (LAD territory).",
    workflowPrompts: [
      {
        stepNumber: 1,
        title: "Identify the Main Clinical Problem",
        prompt: "What acute emergency is occurring?",
        options: [
          { label: "Acute Anterior STEMI (coronary occlusion in LAD territory)", isCorrect: true },
          { label: "Stable exertional angina relieved by rest", isCorrect: false },
          { label: "Acute viral pericarditis", isCorrect: false },
        ],
        modelAnswer: "Acute anterior wall ST-elevation myocardial infarction (V1–V4 = LAD artery).",
      },
      {
        stepNumber: 2,
        title: "Suggest Differential Diagnoses",
        prompt: "List three life-threatening mimics of acute chest pain.",
        modelAnswer: "Aortic dissection, acute pulmonary embolism, tension pneumothorax, oesophageal rupture.",
      },
      {
        stepNumber: 3,
        title: "Select Appropriate Investigations",
        prompt: "Which biomarker is best to detect a RE-INFARCTION 5 days later?",
        options: [
          { label: "CK-MB (normalises in 48–72 hr)", isCorrect: true },
          { label: "Troponin I (stays high 7–10 days)", isCorrect: false },
          { label: "Serum albumin", isCorrect: false },
        ],
        modelAnswer: "12-lead ECG within 10 min, serial Troponin I/T (gold standard acute marker), CK-MB (for re-infarction), echocardiography.",
      },
      {
        stepNumber: 4,
        title: "Interpret Investigation Results",
        prompt: "Correlate V1–V4 ST elevation with the occluded vessel.",
        modelAnswer: "V1–V4 maps to the anterior wall and anterior 2/3 of the interventricular septum — supplied by the Left Anterior Descending (LAD) artery.",
      },
      {
        stepNumber: 5,
        title: "Identify the Likely Pathology",
        prompt: "Describe the expected gross & microscopic myocardium if untreated at Days 3–7.",
        modelAnswer: "Soft, yellow-tan infarct centre with hyperaemic border, disintegrating dead fibres and dense macrophage phagocytosis — peak risk of free wall rupture and cardiac tamponade!",
      },
      {
        stepNumber: 6,
        title: "Relevant Microorganism (If Applicable)",
        prompt: "Is acute plaque-rupture MI primarily an infectious disease?",
        modelAnswer: "No — non-infectious atherothrombotic event (chronic endothelial injury, oxidised LDL foam cells, plaque rupture, occlusive fibrin thrombus).",
      },
      {
        stepNumber: 7,
        title: "Pharmacological Treatment Principles",
        prompt: "Outline acute emergency medical classes (`MONA`/antiplatelets/statin/reperfusion).",
        modelAnswer: "Urgent reperfusion (primary PCI preferred / fibrinolysis), dual antiplatelet therapy (Aspirin + P2Y12 inhibitor), anticoagulation, sublingual/IV Nitrates (confirm NO recent PDE-5 inhibitor & no RV MI!), high-intensity Statin, β-blocker & ACEI once stable.",
      },
      {
        stepNumber: 8,
        title: "Follow-up Viva Question",
        prompt: "What is the commonest cause of death in the first few hours after acute MI?",
        modelAnswer: "Fatal cardiac arrhythmias — especially ventricular fibrillation (VF).",
      },
    ],
    expertExplanation: "Connects Pathology's sequential coagulative necrosis timeline directly to ECG localisation, biomarker kinetics, and Pharmacology's antithrombotic/nitrate/ACEI/statin secondary prevention.",
    linkedTopicSlugs: [
      { subject: "PATHOLOGY", slug: "myocardial-infarction-pathogenesis-gross-microscopic-changes" },
      { subject: "PHARMACOLOGY", slug: "nitrates-classify-moa-uses-s-e-c-i-nitrate-tolerance" },
      { subject: "PHARMACOLOGY", slug: "hmg-co-a-reductase-inhibitors-statins" },
    ],
  },
  {
    primarySubject: "MICROBIOLOGY",
    slug: "enteric-fever-case",
    title: "Step-Ladder Fever, Relative Bradycardia & Rose Spots",
    systemName: "Gastrointestinal",
    difficulty: "FOUNDATION",
    patientProfile: {
      label: "Fictional Patient #04",
      age: "19 years",
      sex: "Male",
      occupation: "College hostel student",
      note: "Educational simulation only — not a real patient record.",
    },
    chiefComplaints: "High-grade fever gradually rising over 6 days, frontal headache, abdominal discomfort, and mild constipation.",
    historySummary: "Ate street food 10 days before onset. No malaria exposure reported.",
    examinationFindings: [
      { label: "Temp / Pulse", value: "39.6°C / 78 bpm (relative bradycardia — Faget sign)" },
      { label: "Abdomen", value: "Soft, mild splenomegaly, faint blanching pink macules on trunk" },
      { label: "Tongue", value: "Coated tongue with clean margins" },
    ],
    labInvestigations: [
      { test: "WBC Count", result: "3,600/µL (leukopenia)", flag: "LOW" },
      { test: "Blood Culture (Day 6)", result: "Non-lactose-fermenting Gram-negative bacilli; TSI K/A trace H2S", flag: "POS" },
      { test: "Widal Test (Day 6)", result: "Low baseline titre (1:40)", flag: "NORMAL" },
    ],
    imagingFindings: "No free air under diaphragm (rules out 3rd-week intestinal perforation).",
    workflowPrompts: [
      {
        stepNumber: 1,
        title: "Identify the Main Clinical Problem",
        prompt: "Classic combination of step-ladder fever, Faget sign, rose spots, and leukopenia indicates:",
        options: [
          { label: "Enteric Fever (Typhoid — Week 1)", isCorrect: true },
          { label: "Acute Cholera", isCorrect: false },
          { label: "Acute Bacterial Meningitis", isCorrect: false },
        ],
        modelAnswer: "Week 1 Enteric Fever (*Salmonella* Typhi / Paratyphi).",
      },
      {
        stepNumber: 2,
        title: "Suggest Differential Diagnoses",
        prompt: "List three key tropical causes of acute undifferentiated fever.",
        modelAnswer: "Malaria, Dengue, Scrub typhus, Leptospirosis, Tuberculosis.",
      },
      {
        stepNumber: 3,
        title: "Select Appropriate Investigations",
        prompt: "Which diagnostic test is the gold standard in Week 1 (`BASU`)?",
        options: [
          { label: "Blood Culture", isCorrect: true },
          { label: "Urine Culture", isCorrect: false },
          { label: "Single Widal Test on Day 3", isCorrect: false },
        ],
        modelAnswer: "Blood culture (~90% sensitive in Week 1). Widal becomes useful from Week 2 (needs 4-fold rise in paired sera!).",
      },
      {
        stepNumber: 4,
        title: "Interpret Investigation Results",
        prompt: "Why is the Widal test negative/low on Day 6 while Blood Culture is positive?",
        modelAnswer: "Antibodies take 7–10 days to reach diagnostic titres; Week 1 is dominated by macrophage-borne bacteraemia.",
      },
      {
        stepNumber: 5,
        title: "Identify the Likely Pathology",
        prompt: "Which ileal lymphoid tissue undergoes hyperplasia & longitudinal ulceration by Week 3?",
        modelAnswer: "Peyer's patches of the terminal ileum (risk of perforation/haemorrhage along long axis of bowel!).",
      },
      {
        stepNumber: 6,
        title: "Identify the Relevant Microorganism",
        prompt: "State the causative bacterium and three major antigens.",
        modelAnswer: "Salmonella enterica serovar Typhi — O (somatic, heat-stable), H (flagellar, heat-labile), Vi (capsular virulence / carrier detection).",
      },
      {
        stepNumber: 7,
        title: "Pharmacological Treatment Principles",
        prompt: "State first-line therapy for severe inpatient vs uncomplicated outpatient cases.",
        modelAnswer: "Inpatient: IV Ceftriaxone; Outpatient (FQ-resistant South Asia): Oral Azithromycin (high intracellular macrophage concentration).",
      },
      {
        stepNumber: 8,
        title: "Follow-up Viva Question",
        prompt: "Which test screens chronic gallbladder carriers among food handlers?",
        modelAnswer: "Elevated anti-Vi antibody titre + serial stool culture.",
      },
    ],
    expertExplanation: "Classic tropical fever vignette reinforcing BASU week-wise lab diagnosis, longitudinal Peyer's patch pathology, and modern Ceftriaxone/Azithromycin selection amid fluoroquinolone resistance.",
    linkedTopicSlugs: [
      { subject: "MICROBIOLOGY", slug: "enteric-fever-antigens-patho-lab-d" },
      { subject: "PHARMACOLOGY", slug: "anti-typhoid-drugs-with-doses" },
    ],
  },
  {
    primarySubject: "MICROBIOLOGY",
    slug: "severe-falciparum-malaria-case",
    title: "High Fever with Rigors, Altered Sensorium & Banana Gametocytes",
    systemName: "Bloodstream / CNS",
    difficulty: "EXAM_HARD",
    patientProfile: {
      label: "Fictional Patient #05",
      age: "29 years",
      sex: "Male",
      occupation: "Agricultural worker",
      note: "Educational simulation only — not a real patient record.",
    },
    chiefComplaints: "High-grade fever with chills/rigors for 4 days, progressing today to drowsiness, confusion, and dark urine.",
    historySummary: "Lives in a malaria-endemic rural district; recent monsoon flooding.",
    examinationFindings: [
      { label: "GCS", value: "10 / 15 (drowsy, disoriented)" },
      { label: "Temp / Spleen", value: "40.1°C · Mild splenomegaly" },
      { label: "Conjunctiva", value: "Pallor and mild icterus" },
    ],
    labInvestigations: [
      { test: "Thick Blood Smear", result: "High-density asexual ring parasitaemia", flag: "POS" },
      { test: "Thin Blood Smear", result: "Multiple delicate rings, appliqué forms & banana-shaped gametocytes", flag: "POS" },
      { test: "RDT (HRP-2 / pLDH)", result: "HRP-2 POSITIVE, pLDH POSITIVE", flag: "POS" },
      { test: "Random Blood Glucose", result: "52 mg/dL (hypoglycaemia)", flag: "LOW" },
    ],
    imagingFindings: "Non-contrast CT brain excludes acute intracranial bleed.",
    workflowPrompts: [
      {
        stepNumber: 1,
        title: "Identify the Main Clinical Problem",
        prompt: "Fever + coma + hypoglycaemia + high parasitaemia signifies:",
        options: [
          { label: "Severe / Cerebral P. falciparum Malaria", isCorrect: true },
          { label: "Uncomplicated P. vivax infection", isCorrect: false },
          { label: "Viral gastroenteritis", isCorrect: false },
        ],
        modelAnswer: "Life-threatening Severe P. falciparum (cerebral) malaria requiring immediate parenteral therapy.",
      },
      {
        stepNumber: 2,
        title: "Suggest Differential Diagnoses",
        prompt: "Name three critical CNS fever differentials.",
        modelAnswer: "Acute bacterial meningitis, Japanese encephalitis / viral encephalitis, cerebral abscess, septic encephalopathy.",
      },
      {
        stepNumber: 3,
        title: "Select Appropriate Investigations",
        prompt: "Why do you request BOTH a thick and a thin blood smear?",
        modelAnswer: "Thick smear maximises sensitivity (screening & parasite density); thin smear preserves RBC morphology to identify the exact species.",
      },
      {
        stepNumber: 4,
        title: "Interpret Investigation Results",
        prompt: "Which smear structure is pathognomonic for P. falciparum?",
        options: [
          { label: "Banana / crescent-shaped gametocytes", isCorrect: true },
          { label: "Enlarged RBCs with Schüffner's dots", isCorrect: false },
          { label: "Band-form trophozoites", isCorrect: false },
        ],
        modelAnswer: "Banana-shaped gametocytes (plus multiple delicate ring forms & appliqué forms) establish P. falciparum.",
      },
      {
        stepNumber: 5,
        title: "Identify the Likely Pathology",
        prompt: "Explain why cerebral capillaries become occluded in P. falciparum.",
        modelAnswer: "Infected RBCs express **PfEMP1** knobs mediating cytoadherence and rosetting along cerebral microvascular endothelium → hypoxia, ring haemorrhages, coma.",
      },
      {
        stepNumber: 6,
        title: "Identify the Relevant Microorganism",
        prompt: "State the definitive host, vector, and infective stage to humans.",
        modelAnswer: "Plasmodium falciparum; definitive host & vector = female *Anopheles* mosquito; infective stage to humans = sporozoite.",
      },
      {
        stepNumber: 7,
        title: "Pharmacological Treatment Principles",
        prompt: "What is the DRUG OF CHOICE for severe cerebral malaria?",
        options: [
          { label: "IV Artesunate followed by full 3-day oral ACT", isCorrect: true },
          { label: "Oral Chloroquine alone", isCorrect: false },
          { label: "Oral Primaquine alone", isCorrect: false },
        ],
        modelAnswer: "IV Artesunate (rapid endoperoxide free-radical clearance; superior survival vs IV quinine) → complete full 3-day oral ACT + correct hypoglycaemia (IV dextrose)!",
      },
      {
        stepNumber: 8,
        title: "Follow-up Viva Question",
        prompt: "Does P. falciparum require a 14-day Primaquine course for hypnozoites?",
        modelAnswer: "No — only P. vivax & P. ovale form hypnozoites. (A single low-dose primaquine may be given as gametocytocide per national guidelines to block transmission.)",
      },
    ],
    expertExplanation: "Integrates PfEMP1 microvascular pathology, paired smear/RDT diagnosis, and IV Artesunate → ACT rescue therapy.",
    linkedTopicSlugs: [
      { subject: "MICROBIOLOGY", slug: "malaria-life-cycle-lab-d" },
      { subject: "PHARMACOLOGY", slug: "artemisinin-combination-therapy-act-advantages-regimens-moa" },
      { subject: "PHARMACOLOGY", slug: "classification-of-antimalarials" },
    ],
  },
  {
    primarySubject: "MICROBIOLOGY",
    slug: "acute-bacterial-meningitis-case",
    title: "Fever, Neck Stiffness, Photophobia & Petechial Rash",
    systemName: "CNS",
    difficulty: "INTERMEDIATE",
    patientProfile: {
      label: "Fictional Patient #06",
      age: "18 years",
      sex: "Female",
      occupation: "Hostel resident",
      note: "Educational simulation only — not a real patient record.",
    },
    chiefComplaints: "Sudden severe headache, high fever, photophobia, vomiting, and rapidly spreading non-blanching petechial rash for 14 hours.",
    historySummary: "Lives in a crowded university dormitory; previously healthy.",
    examinationFindings: [
      { label: "Signs", value: "Neck rigidity, Kernig & Brudzinski signs POSITIVE" },
      { label: "Skin", value: "Non-blanching petechiae/purpura on trunk & lower limbs" },
      { label: "Vitals", value: "Temp 39.8°C · PR 122 bpm · BP 96/60 mmHg" },
    ],
    labInvestigations: [
      { test: "CSF Appearance", result: "Turbid / purulent", flag: "POS" },
      { test: "CSF WBC", result: "2,400/µL (92% neutrophils)", flag: "HIGH" },
      { test: "CSF Glucose / Protein", result: "22 mg/dL / 210 mg/dL", flag: "HIGH" },
      { test: "CSF Gram Stain", result: "Intracellular kidney-shaped Gram-negative diplococci", flag: "POS" },
    ],
    imagingFindings: "Blood cultures drawn immediately prior to empiric IV antibiotics.",
    workflowPrompts: [
      {
        stepNumber: 1,
        title: "Identify the Main Clinical Problem",
        prompt: "Classic triad + non-blanching petechial rash points to:",
        options: [
          { label: "Acute Meningococcal Meningitis & Meningococcaemia", isCorrect: true },
          { label: "Viral (aseptic) meningitis", isCorrect: false },
          { label: "Tension headache", isCorrect: false },
        ],
        modelAnswer: "Acute bacterial (meningococcal) meningitis with impending septic shock.",
      },
      {
        stepNumber: 2,
        title: "Suggest Differential Diagnoses",
        prompt: "Name two other bacterial meningitis pathogens in young adults.",
        modelAnswer: "Streptococcus pneumoniae and Haemophilus influenzae type b (rarely Listeria in immunocompromised).",
      },
      {
        stepNumber: 3,
        title: "Select Appropriate Investigations",
        prompt: "How should the CSF tube be transported to the Microbiology lab?",
        options: [
          { label: "Immediately at room temp / 37°C (NEVER refrigerate!)", isCorrect: true },
          { label: "Refrigerate at 4°C overnight", isCorrect: false },
          { label: "Freeze at −20°C", isCorrect: false },
        ],
        modelAnswer: "N. meningitidis and H. influenzae die rapidly in cold storage — process immediately at 37°C.",
      },
      {
        stepNumber: 4,
        title: "Interpret Investigation Results",
        prompt: "Interpret the CSF glucose (22) and neutrophil predominance (92%).",
        modelAnswer: "Marked neutrophilic pleocytosis, low glucose (<40), and high protein confirm acute pyogenic bacterial meningitis.",
      },
      {
        stepNumber: 5,
        title: "Identify the Likely Pathology",
        prompt: "What catastrophic adrenal complication can occur in fulminant meningococcaemia?",
        modelAnswer: "Waterhouse-Friderichsen syndrome — bilateral adrenal haemorrhage, DIC, and refractory shock.",
      },
      {
        stepNumber: 6,
        title: "Identify the Relevant Microorganism",
        prompt: "How do you distinguish N. meningitidis from N. gonorrhoeae biochemically?",
        modelAnswer: "N. meningitidis ferments BOTH Glucose and **Maltose** (N. gonorrhoeae ferments Glucose only!).",
      },
      {
        stepNumber: 7,
        title: "Pharmacological Treatment Principles",
        prompt: "State empiric IV therapy and chemoprophylaxis for close dormitory contacts.",
        modelAnswer: "Immediate IV Ceftriaxone (do not delay for LP/imaging!). Close-contact prophylaxis: **Rifampicin**, **Ciprofloxacin**, or **IM Ceftriaxone**.",
      },
      {
        stepNumber: 8,
        title: "Follow-up Viva Question",
        prompt: "Which isolation precaution is mandatory for the first 24 hours of therapy?",
        modelAnswer: "Droplet precautions (surgical mask within 1 m) until 24 hours of effective antibiotic therapy.",
      },
    ],
    expertExplanation: "Bridges pyogenic CSF interpretation, Waterhouse-Friderichsen shock pathology, fastidious CSF transport, and urgent IV Ceftriaxone + close-contact prophylaxis.",
    linkedTopicSlugs: [
      { subject: "MICROBIOLOGY", slug: "acute-bacterial-meningitis-agents-patho-signs-lab-d" },
      { subject: "PATHOLOGY", slug: "shock-types-pathogenesis-complication" },
    ],
  },
];

async function main() {
  console.log("Seeding 6 complete 8-step Cross-Subject Clinical Cases into Mumbai Supabase...\n");

  for (const c of CASES) {
    const subj = await prisma.subject.findUnique({ where: { slug: c.primarySubject }, select: { id: true } });
    if (!subj) continue;

    const dbCase = await prisma.clinicalCase.upsert({
      where: { slug: c.slug },
      update: {
        title: c.title,
        systemName: c.systemName,
        difficulty: c.difficulty,
        patientProfile: c.patientProfile,
        chiefComplaints: c.chiefComplaints,
        historySummary: c.historySummary,
        examinationFindings: c.examinationFindings,
        labInvestigations: c.labInvestigations,
        imagingFindings: c.imagingFindings,
        workflowPrompts: c.workflowPrompts as unknown as Prisma.InputJsonValue,
        expertExplanation: c.expertExplanation,
        isEducationalSimulation: true,
        status: "PUBLISHED",
      },
      create: {
        primarySubjectId: subj.id,
        slug: c.slug,
        title: c.title,
        systemName: c.systemName,
        difficulty: c.difficulty,
        patientProfile: c.patientProfile,
        chiefComplaints: c.chiefComplaints,
        historySummary: c.historySummary,
        examinationFindings: c.examinationFindings,
        labInvestigations: c.labInvestigations,
        imagingFindings: c.imagingFindings,
        workflowPrompts: c.workflowPrompts as unknown as Prisma.InputJsonValue,
        expertExplanation: c.expertExplanation,
        isEducationalSimulation: true,
        status: "PUBLISHED",
      },
    });

    await prisma.clinicalCaseTopic.deleteMany({ where: { caseId: dbCase.id } });
    for (const link of c.linkedTopicSlugs) {
      const topic = await prisma.topic.findFirst({
        where: { slug: link.slug, chapter: { unit: { subject: { slug: link.subject } } } },
        select: { id: true },
      });
      if (topic) {
        await prisma.clinicalCaseTopic.create({
          data: { caseId: dbCase.id, topicId: topic.id },
        });
      }
    }

    console.log(`  ✓ ${c.primarySubject} · ${c.title} (8 steps)`);
  }

  console.log("\n🚀 Phase 6 clinical cases seeded cleanly!");
}

main()
  .catch((err) => {
    console.error("Phase 6 seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
