import { PrismaClient, type SubjectSlug } from "@prisma/client";

const prisma = new PrismaClient();

interface PracticalSeed {
  subject: SubjectSlug;
  slug: string;
  title: string;
  objective: string;
  introduction: string;
  principle: string;
  requirements: string[];
  precautions: string;
  interpretationGuide: string;
  steps: { title: string; instruction: string; observationNote?: string }[];
}

const PRACTICALS: PracticalSeed[] = [
  {
    subject: "PATHOLOGY",
    slug: "peripheral-blood-smear-anaemia",
    title: "Peripheral Blood Smear & Anaemia Interpretation",
    objective: "Interpret simulated CBC indices, RDW, reticulocyte counts, and peripheral smear clues to classify and diagnose common anaemias.",
    introduction: "Peripheral blood smear examination paired with RBC indices remains the cornerstone practical for haematology evaluation in MBBS Second Year.",
    principle: "RBC size (MCV), haemoglobinisation (MCH/MCHC), size variation (RDW), and marrow response (reticulocytes) distinguish iron deficiency, megaloblastic anaemia, and thalassaemia trait.",
    requirements: ["Clean grease-free glass slides", "Leishman / Giemsa stain", "Light microscope (oil immersion 100×)", "CBC analyser report & iron/vitamin panel"],
    precautions: "Handle blood samples with gloves following Standard Precautions. Interpret smear morphology alongside clinical history and RBC indices.",
    interpretationGuide: "Low MCV + high RDW + low ferritin → IDA. Low MCV + normal RDW + high RBC + high HbA2 → β-thalassaemia trait. High MCV + hypersegmented neutrophils + high MMA → Vitamin B12 deficiency.",
    steps: [
      { title: "Objective", instruction: "Review the learning goals for classifying anaemia morphologically and etiologically." },
      { title: "Introduction", instruction: "Recall normal adult reference ranges: Hb, MCV (80–100 fL), RDW (11.5–14.5%), reticulocytes (0.5–2%)." },
      { title: "Principle", instruction: "Link Mentzer index (MCV / RBC count) <13 with thalassaemia trait vs >13 with iron deficiency." },
      { title: "Requirements", instruction: "Verify staining reagents, microscope oil immersion lens, and simulated CBC report." },
      { title: "Procedure", instruction: "Prepare a tongue-shaped smear, stain with Leishman stain, and examine in the feathered thin tail." },
      { title: "Interactive Simulation", instruction: "Open the Anaemia Lab Interpreter bench and evaluate Simulated Cases A, B, and C." },
      { title: "Observation", instruction: "Record microcytosis/macrocytosis, hypochromia, pencil cells, target cells, and hypersegmented neutrophils." },
      { title: "Interpretation", instruction: "Integrate RDW, ferritin/TIBC, HbA2, and MMA to pinpoint the exact cause." },
      { title: "Result", instruction: "State both morphological class and most likely diagnosis." },
      { title: "Precautions", instruction: "Never diagnose anaemia solely from Hb without checking indices and underlying blood loss." },
      { title: "Viva Questions", instruction: "Q: Which stain confirms absent marrow iron stores? A: Perls' Prussian blue stain." },
      { title: "Assessment", instruction: "Complete all 3 fictional lab cases with 100% accuracy." },
    ],
  },
  {
    subject: "PATHOLOGY",
    slug: "urine-microscopy-interpretation",
    title: "Urine Microscopy & Urinary Cast Identification",
    objective: "Identify clinically significant urinary casts, RBCs, WBCs, and crystals correlating them with renal pathology.",
    introduction: "Microscopic urine sediment examination provides rapid non-invasive diagnostic clues for glomerular, tubular, and lower-tract disorders.",
    principle: "Casts form inside distal convoluted tubules and collecting ducts from Tamm-Horsfall protein matrix entrapping cells or debris.",
    requirements: ["Fresh mid-stream urine specimen", "Centrifuge tubes", "Glass slide & coverslip", "Light microscope (10× and 40×)"],
    precautions: "Examine within 1–2 hours of collection to prevent cellular lysis and bacterial overgrowth.",
    interpretationGuide: "RBC casts → nephritic GN. Fatty casts/Maltese cross → nephrotic syndrome. Muddy brown granular casts → ATN. WBC casts → pyelonephritis.",
    steps: [
      { title: "Objective", instruction: "Recognise 6 classic casts and major acidic/alkaline crystals." },
      { title: "Introduction", instruction: "Differentiate physical, chemical dipstick, and microscopic examination phases." },
      { title: "Principle", instruction: "Recall Tamm-Horsfall mucoprotein cast precipitation in concentrated acidic urine." },
      { title: "Requirements", instruction: "Centrifuge 10–15 mL urine at 1500–2000 rpm for 5 minutes." },
      { title: "Procedure", instruction: "Discard supernatant, resuspend sediment, mount under coverslip, scan low power then high power." },
      { title: "Interactive Simulation", instruction: "Review Urine Microscopy lesson & Pathology Cell Injury Explorer." },
      { title: "Observation", instruction: "Note dysmorphic vs isomorphic RBCs, pyuria, casts per LPF, and crystal geometry." },
      { title: "Interpretation", instruction: "Map coffin-lid struvite crystals to Proteus urease activity." },
      { title: "Result", instruction: "Report semi-quantitative cell counts and cast types clearly." },
      { title: "Precautions", instruction: "Always lower condenser slightly for transparent hyaline casts." },
      { title: "Viva Questions", instruction: "Q: What is the protein matrix of all urinary casts? A: Tamm-Horsfall protein." },
      { title: "Assessment", instruction: "Complete the Urine Microscopy MCQs inside the Pathology module." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    slug: "rational-prescription-writing",
    title: "Rational Prescription Writing Simulator",
    objective: "Draft complete generic-name educational prescriptions including dose, route, frequency, duration, precautions, and patient counselling.",
    introduction: "Clear, legible, rational prescriptions prevent medication errors and empower patients to follow safe therapy.",
    principle: "WHO P-drug principles guide selection based on efficacy, safety, suitability, and cost — always preferring generic names.",
    requirements: ["Fictional patient profile", "Standard generic formulary", "Prescription checklist rubric"],
    precautions: "All simulated prescriptions on MedLearn 2.0 are strictly educational — never real-world clinical instructions.",
    interpretationGuide: "Include all 6 elements: generic name, dosage form, strength, route, frequency/duration, and key safety counselling.",
    steps: [
      { title: "Objective", instruction: "Master the WHO components of a complete, safe prescription." },
      { title: "Introduction", instruction: "Review why generic prescribing reduces confusion and cost." },
      { title: "Principle", instruction: "Apply efficacy, safety, suitability, and cost criteria." },
      { title: "Requirements", instruction: "Read the fictional patient profile and allergy status carefully." },
      { title: "Procedure", instruction: "Fill out drug name, form, strength, route, frequency, duration, precaution, and counselling." },
      { title: "Interactive Simulation", instruction: "Use the Prescription Writing Simulator bench on /practicals." },
      { title: "Observation", instruction: "Check your checklist score immediately after submission." },
      { title: "Interpretation", instruction: "Verify critical drug interactions (e.g., GTN + Sildenafil)." },
      { title: "Result", instruction: "Compare your draft side-by-side with the Model Educational Rx." },
      { title: "Precautions", instruction: "Never abbreviate units carelessly (write 'microgram' or 'units' clearly)." },
      { title: "Viva Questions", instruction: "Q: Why must oral iron continue 3–6 months after Hb normalises? A: To replete ferritin stores." },
      { title: "Assessment", instruction: "Score 6/6 on both Acute Angina and Iron Deficiency Anaemia prescriptions." },
    ],
  },
  {
    subject: "PHARMACOLOGY",
    slug: "pk-dose-calculation-practical",
    title: "Pharmacokinetic Dose Calculation Exercises",
    objective: "Calculate half-life, loading dose, and maintenance dose using Vd, CL, bioavailability (F), and target steady-state concentration.",
    introduction: "Understanding how Volume of Distribution governs Loading Dose and Clearance governs Maintenance Dose prevents under-dosing and toxicity.",
    principle: "t½ = 0.693 × Vd / CL · LD = (Vd × Css) / F · MD = (CL × Css × τ) / F.",
    requirements: ["PK Curve Simulator (/interactive?tool=pk)", "Reference equations", "Calculator"],
    precautions: "Idealised 1-compartment first-order assumptions ignore hepatic/renal disease nonlinearities.",
    interpretationGuide: "Time to steady state depends solely on half-life (~4–5 × t½), NOT on dose size or dosing frequency.",
    steps: [
      { title: "Objective", instruction: "Relate Vd, CL, and F directly to loading and maintenance doses." },
      { title: "Introduction", instruction: "Contrast immediate target attainment (LD) with sustained plateau (MD)." },
      { title: "Principle", instruction: "Apply first-order exponential decay over 4–5 half-lives." },
      { title: "Requirements", instruction: "Launch the interactive PK Curve Simulator." },
      { title: "Procedure", instruction: "Double Vd and observe LD vs t½ vs MD." },
      { title: "Interactive Simulation", instruction: "Double CL and observe t½ vs MD." },
      { title: "Observation", instruction: "Compare the grey (no loading dose) vs blue (loading dose) curve." },
      { title: "Interpretation", instruction: "Confirm that LD relies on Vd while MD relies on CL." },
      { title: "Result", instruction: "Record calculated LD, MD, and steady-state time." },
      { title: "Precautions", instruction: "Always adjust MD in renal impairment for renally cleared drugs." },
      { title: "Viva Questions", instruction: "Q: Does doubling the dose halve the time to steady state? A: No — time to steady state depends only on t½." },
      { title: "Assessment", instruction: "Solve two simulated PK scenarios on the slider bench." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    slug: "gram-and-afb-staining-practical",
    title: "Gram Staining & Ziehl-Neelsen (AFB) Staining",
    objective: "Perform simulated sequential reagent application and troubleshoot classic staining errors.",
    introduction: "Differential staining separates Gram-positive from Gram-negative bacteria and identifies acid-fast mycobacteria in sputum smears.",
    principle: "Thick peptidoglycan retains CV–I complex in Gram+; waxy mycolic acid retains carbol fuchsin against 20% H₂SO₄ in AFB.",
    requirements: ["Heat-fixed smear", "Gram reagents (CV, Iodine, Alcohol, Safranin)", "ZN reagents (Carbol fuchsin, 20% H₂SO₄, Methylene blue)"],
    precautions: "Use biosafety measures for suspected TB sputum samples; avoid over-decolourising Gram smears.",
    interpretationGuide: "Gram+ = purple cocci/rods; Gram− = pink/red. ZN AFB+ = bright pink/red beaded rods on blue background.",
    steps: [
      { title: "Objective", instruction: "Differentiate staining physics and spot common errors." },
      { title: "Introduction", instruction: "Review bacterial cell-wall differences." },
      { title: "Principle", instruction: "Contrast CV–I mordant retention vs mycolic-acid fastness." },
      { title: "Requirements", instruction: "Open the Gram or AFB Staining Lab in /interactive." },
      { title: "Procedure", instruction: "Apply reagents strictly in order." },
      { title: "Interactive Simulation", instruction: "Deliberately skip iodine or toggle over-decolourisation to observe false Gram−." },
      { title: "Observation", instruction: "Identify colour and morphology under 100× oil immersion." },
      { title: "Interpretation", instruction: "Note 5% H₂SO₄ modification for M. leprae." },
      { title: "Result", instruction: "Report morphology, Gram/AFB reaction, and arrangement." },
      { title: "Precautions", instruction: "Dispose stained slides per BMW Rules 2016 (Blue/White safety)." },
      { title: "Viva Questions", instruction: "Q: Why does skipping iodine ruin a Gram stain? A: No CV–I complex forms, so Gram+ washes out." },
      { title: "Assessment", instruction: "Complete both Gram and ZN simulators without sequence errors." },
    ],
  },
  {
    subject: "MICROBIOLOGY",
    slug: "kirby-bauer-ast-interpretation",
    title: "Antibiotic Susceptibility Testing (Kirby-Bauer AST)",
    objective: "Measure inhibition zone diameters on Mueller-Hinton agar and classify isolates as Sensitive (S), Intermediate (I), or Resistant (R).",
    introduction: "Disk diffusion AST guides rational antimicrobial selection and flags resistance phenotypes such as MRSA.",
    principle: "Antibiotics diffuse radially from disks into standardised agar; zone diameter correlates inversely with MIC (interpreted via CLSI/EUCAST breakpoints).",
    requirements: ["Mueller-Hinton agar plate", "0.5 McFarland inoculum", "Antibiotic disks (FOX, PEN, CIP, CLI)", "Metric ruler / calliper"],
    precautions: "Always interpret cefoxitin (FOX) screen first when testing S. aureus for MRSA.",
    interpretationGuide: "Cefoxitin ≤21 mm for S. aureus predicts mecA-mediated MRSA → report all routine β-lactams resistant.",
    steps: [
      { title: "Objective", instruction: "Correctly assign S/I/R interpretations and detect MRSA." },
      { title: "Introduction", instruction: "Understand why empiric antibiotics must be de-escalated via AST." },
      { title: "Principle", instruction: "Connect diffusion zone size to CLSI breakpoints." },
      { title: "Requirements", instruction: "Prepare 0.5 McFarland turbidity standard." },
      { title: "Procedure", instruction: "Lawn culture plate, place disks, incubate 16–18 h at 35°C." },
      { title: "Interactive Simulation", instruction: "Use the AST Disk Diffusion Simulator bench on /practicals." },
      { title: "Observation", instruction: "Read measured zone diameters in millimetres." },
      { title: "Interpretation", instruction: "Select S, I, or R for each antibiotic disk." },
      { title: "Result", instruction: "Identify the isolate as MRSA when Cefoxitin is resistant." },
      { title: "Precautions", instruction: "Do NOT report cephalosporins susceptible in-vivo if MRSA screen is positive." },
      { title: "Viva Questions", instruction: "Q: Which medium is standard for Kirby-Bauer AST? A: Mueller-Hinton agar (4 mm depth, pH 7.2–7.4)." },
      { title: "Assessment", instruction: "Achieve 4/4 on the MRSA plate challenge." },
    ],
  },
];

async function main() {
  console.log("Seeding 6 complete 12-step Virtual Practicals into Mumbai Supabase...\n");

  for (let i = 0; i < PRACTICALS.length; i++) {
    const p = PRACTICALS[i];
    const subj = await prisma.subject.findUnique({ where: { slug: p.subject }, select: { id: true } });
    if (!subj) continue;

    const dbPractical = await prisma.practical.upsert({
      where: { slug: p.slug },
      update: {
        title: p.title,
        objective: p.objective,
        introduction: p.introduction,
        principle: p.principle,
        requirements: p.requirements,
        precautions: p.precautions,
        interpretationGuide: p.interpretationGuide,
        status: "PUBLISHED",
        sortOrder: i + 1,
      },
      create: {
        subjectId: subj.id,
        slug: p.slug,
        title: p.title,
        objective: p.objective,
        introduction: p.introduction,
        principle: p.principle,
        requirements: p.requirements,
        precautions: p.precautions,
        interpretationGuide: p.interpretationGuide,
        isVirtualSimulation: true,
        status: "PUBLISHED",
        sortOrder: i + 1,
      },
    });

    await prisma.practicalStep.deleteMany({ where: { practicalId: dbPractical.id } });
    await prisma.practicalStep.createMany({
      data: p.steps.map((s, idx) => ({
        practicalId: dbPractical.id,
        stepNumber: idx + 1,
        title: s.title,
        instruction: s.instruction,
        observationNote: s.observationNote ?? null,
      })),
    });

    console.log(`  ✓ ${p.subject} · ${p.title} (12 steps)`);
  }

  console.log("\n🚀 Phase 5 practicals seeded cleanly!");
}

main()
  .catch((err) => {
    console.error("Phase 5 seed failed:", err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
