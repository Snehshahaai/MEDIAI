export interface VivaSpotterCard {
  id: string;
  subjectSlug: "pathology" | "pharmacology" | "microbiology";
  subjectName: string;
  category: "Spotter" | "Viva Prompt";
  prompt: string;
  identifyAnswer: string;
  examinerChecklist: string[];
  followUpQuestion: string;
}

/**
 * MedLearn Original Practice — Timed 60-second spotter & viva drills
 * modeled on the Indian MBBS Phase II practical exam format.
 */
export const VIVA_SPOTTER_CARDS: VivaSpotterCard[] = [
  {
    id: "path-caseous",
    subjectSlug: "pathology",
    subjectName: "Pathology",
    category: "Spotter",
    prompt:
      "Gross specimen: Apical lung lobe showing soft, friable, cheese-like pale yellow necrotic focus surrounded by a greyish fibrous rim. Identify the lesion and necrosis type.",
    identifyAnswer: "Pulmonary Tuberculosis (Ghon/Ranke focus) — Caseous Necrosis.",
    examinerChecklist: [
      "Names caseous necrosis (macroscopic 'cheese-like' appearance).",
      "Microscopy: acellular eosinophilic granular debris + epithelioid histiocytes + Langhans giant cells (horseshoe nuclei).",
      "Confirms Ziehl-Neelsen stain for acid-fast bacilli.",
    ],
    followUpQuestion: "How do Langhans giant cells differ morphologically from foreign-body giant cells?",
  },
  {
    id: "path-ida-smear",
    subjectSlug: "pathology",
    subjectName: "Pathology",
    category: "Spotter",
    prompt:
      "Peripheral blood smear shows small erythrocytes with central pallor occupying > 50% of the cell diameter, marked size variation, and elongated 'pencil' cells.",
    identifyAnswer: "Microcytic Hypochromic Anaemia (classic Iron Deficiency Anaemia).",
    examinerChecklist: [
      "Notes expanded central pallor (> 1/3 diameter) & microcytosis (< 80 fL).",
      "States expected iron profile: ↓ ferritin, ↓ serum iron, ↑ TIBC, ↓ transferrin saturation.",
      "Mentions key differential: β-thalassaemia trait (normal RDW, high HbA₂).",
    ],
    followUpQuestion: "What is the earliest laboratory marker to fall in iron deficiency anaemia?",
  },
  {
    id: "path-nutmeg",
    subjectSlug: "pathology",
    subjectName: "Pathology",
    category: "Viva Prompt",
    prompt:
      "Cut surface of liver shows alternating dark red-brown central areas and pale tan peripheral zones resembling a cut nutmeg.",
    identifyAnswer: "Chronic Venous Congestion (CVC) of Liver — 'Nutmeg Liver'.",
    examinerChecklist: [
      "Mechanism: right-sided heart failure / hepatic vein obstruction → centrilobular hypoxia.",
      "Zone 3 hepatocytes around central vein undergo congestion, haemorrhage & necrosis.",
      "Long-standing cases progress to 'cardiac cirrhosis' / fibrosis.",
    ],
    followUpQuestion: "Which hepatic zone (Zone 1, 2, or 3) is most vulnerable to hypoxic injury and why?",
  },
  {
    id: "path-hs",
    subjectSlug: "pathology",
    subjectName: "Pathology",
    category: "Spotter",
    prompt:
      "Blood smear shows small, dark-staining round RBCs completely lacking central pallor. MCHC is elevated (> 36 g/dL). Direct Coombs test is negative.",
    identifyAnswer: "Hereditary Spherocytosis (extravascular haemolysis).",
    examinerChecklist: [
      "Links loss of central pallor to ankyrin / band 3 / spectrin cytoskeleton defect.",
      "Mentions increased osmotic fragility test & EMA binding test.",
      "Distinguishes negative Coombs (HS) vs positive Coombs (warm AIHA).",
    ],
    followUpQuestion: "Why does splenectomy relieve anaemia in hereditary spherocytosis despite spherocytes persisting?",
  },
  {
    id: "pharm-atropine",
    subjectSlug: "pharmacology",
    subjectName: "Pharmacology",
    category: "Spotter",
    prompt:
      "Vial label: Anticholinergic tertiary amine used as the physiological antidote in organophosphate (OP) poisoning and pre-anaesthetic medication.",
    identifyAnswer: "Atropine (competitive muscarinic antagonist).",
    examinerChecklist: [
      "Endpoint in OP poisoning: reversal of bronchorrhoea / bronchial secretions (atropinisation).",
      "Does NOT reverse nicotinic skeletal muscle paralysis (needs pralidoxime early!).",
      "Key ADRs: 'blind as a bat, dry as a bone, red as a beet, hot as a hare, mad as a hatter'.",
    ],
    followUpQuestion: "Why is atropine contraindicated in narrow-angle (angle-closure) glaucoma?",
  },
  {
    id: "pharm-enala",
    subjectSlug: "pharmacology",
    subjectName: "Pharmacology",
    category: "Viva Prompt",
    prompt:
      "A 58-year-old diabetic hypertensive patient develops a persistent dry hacking cough 3 weeks after starting a new antihypertensive drug.",
    identifyAnswer: "ACE Inhibitor-induced cough (e.g., Enalapril / Ramipril) due to bradykinin accumulation.",
    examinerChecklist: [
      "Explains ACE = kininase II; blocking it raises bradykinin & substance P.",
      "Next step: switch to an ARB (e.g., Losartan / Telmisartan) — spares bradykinin.",
      "Notes life-threatening related ADR: angioedema.",
    ],
    followUpQuestion: "Why are ACE inhibitors strictly contraindicated in pregnancy?",
  },
  {
    id: "pharm-protamine",
    subjectSlug: "pharmacology",
    subjectName: "Pharmacology",
    category: "Spotter",
    prompt:
      "Emergency bedside vial kept ready during unfractionated heparin (UFH) infusion to rapidly reverse severe bleeding.",
    identifyAnswer: "Protamine Sulfate (positively charged peptide neutralizing negatively charged heparin).",
    examinerChecklist: [
      "Mechanism: direct chemical antagonism (1 mg protamine neutralizes ~100 units UFH).",
      "Only partially reverses LMWH (enoxaparin) anti-Xa activity (~60%).",
      "Note: excess protamine itself is a weak anticoagulant.",
    ],
    followUpQuestion: "Which coagulation test monitors UFH vs Warfarin?",
  },
  {
    id: "pharm-rifampin",
    subjectSlug: "pharmacology",
    subjectName: "Pharmacology",
    category: "Viva Prompt",
    prompt:
      "Patient on first-line anti-tubercular therapy (ATT) reports harmless orange-red discoloration of urine, tears, and contact lenses.",
    identifyAnswer: "Rifampicin (inhibits bacterial DNA-dependent RNA polymerase).",
    examinerChecklist: [
      "Reassure patient — continue therapy (do not stop rifampicin for orange secretions!).",
      "Major metabolic property: potent CYP450 enzyme inducer (reduces OCP & warfarin efficacy).",
      "Key toxicities: hepatotoxicity, flu-like syndrome with intermittent dosing.",
    ],
    followUpQuestion: "Name the drug in HRZE regimen that causes optic neuritis (red-green colour blindness).",
  },
  {
    id: "micro-afb",
    subjectSlug: "microbiology",
    subjectName: "Microbiology",
    category: "Spotter",
    prompt:
      "Sputum smear stained with hot carbol fuchsin, decolorized with 20% H₂SO₄, counterstained with methylene blue shows slender beaded pink rods against a blue background.",
    identifyAnswer: "Acid-Fast Bacilli (AFB) — Mycobacterium tuberculosis (Ziehl-Neelsen stain).",
    examinerChecklist: [
      "Reason for acid-fastness: high mycolic acid lipid content in cell wall.",
      "Note 20% H₂SO₄ for M. tuberculosis vs 5% H₂SO₄ for M. leprae.",
      "Standard solid culture medium: Lowenstein–Jensen (LJ) medium (rough, tough, buff colonies).",
    ],
    followUpQuestion: "Why is LJ medium incubated for up to 6–8 weeks before reporting negative?",
  },
  {
    id: "micro-widal",
    subjectSlug: "microbiology",
    subjectName: "Microbiology",
    category: "Spotter",
    prompt:
      "Serology tube rack showing granular/chalky somatic (O) agglutination at bottom and fluffy cotton-wool flagellar (H) agglutination. Patient has step-ladder fever (2nd week).",
    identifyAnswer: "Widal Test (Enteric Fever — Salmonella Typhi / Paratyphi).",
    examinerChecklist: [
      "Week-wise diagnosis: Blood culture (Wk 1), Widal (Wk 2), Stool/Urine (Wk 3–4).",
      "O antigen = heat-stable LPS (indicates recent infection); H antigen = flagellar (serovar-specific).",
      "Needs paired rising titres (4-fold rise) to overcome baseline endemic titres.",
    ],
    followUpQuestion: "What is the significance of Vi capsular antigen in typhoid?",
  },
  {
    id: "micro-ast",
    subjectSlug: "microbiology",
    subjectName: "Microbiology",
    category: "Spotter",
    prompt:
      "Mueller–Hinton agar plate overlaid with bacterial lawn and paper antibiotic discs showing clear circular zones of growth inhibition.",
    identifyAnswer: "Kirby–Bauer Disk Diffusion Antimicrobial Susceptibility Test (AST).",
    examinerChecklist: [
      "Standard turbidity: 0.5 McFarland standard; media depth ~4 mm on Mueller–Hinton agar.",
      "Measure zone diameter (mm) including disc and compare against CLSI/EUCAST breakpoints.",
      "Reports S (Susceptible), I (Intermediate/Increased exposure), or R (Resistant).",
    ],
    followUpQuestion: "Why is Mueller–Hinton agar specifically used instead of nutrient agar for AST?",
  },
  {
    id: "micro-bmw",
    subjectSlug: "microbiology",
    subjectName: "Microbiology",
    category: "Viva Prompt",
    prompt:
      "Which colour-coded Biomedical Waste (BMW Rules 2016) container receives (a) soiled cotton dressings, (b) used plastic IV tubing/syringes without needles, and (c) needles/scalpels?",
    identifyAnswer: "Yellow (soiled anatomical/cotton), Red (contaminated plastics), White translucent puncture-proof (sharps).",
    examinerChecklist: [
      "Blue puncture-proof box is reserved for glassware & metallic body implants.",
      "Yellow waste undergoes incineration / deep burial / plasma pyrolysis.",
      "Red waste undergoes autoclaving/microwaving then shredding/recycling (never incinerate PVC).",
    ],
    followUpQuestion: "Which waste category goes into the Blue container under BMW Rules 2016?",
  },
];
