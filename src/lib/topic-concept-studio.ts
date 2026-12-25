export type InlineToolKey =
  | "cell3d"
  | "rbc3d"
  | "gpcr3d"
  | "matrix"
  | "pk"
  | "drc"
  | "cell"
  | "gram"
  | "afb";

export interface PathwayStep {
  label: string;
  keyMolecule: string;
  mechanism: string;
  clinicalLink: string;
  examTrap?: string;
}

export interface ComparisonRow {
  criterion: string;
  left: string;
  right: string;
}

export interface MicroVignette {
  title: string;
  patient: string;
  clues: string[];
  question: string;
  revealDiagnosis: string;
  mechanismLink: string;
  managementPrinciple: string;
}

export interface ExamMnemonic {
  label: string;
  cue: string;
  detail: string;
}

export interface TopicStudioModule {
  id: string;
  subject: "pathology" | "pharmacology" | "microbiology";
  inlineTool?: InlineToolKey;
  inlineToolLabel?: string;
  pathway?: {
    title: string;
    subtitle: string;
    steps: PathwayStep[];
  };
  comparison?: {
    title: string;
    leftLabel: string;
    rightLabel: string;
    rows: ComparisonRow[];
  };
  vignette?: MicroVignette;
  mnemonics?: ExamMnemonic[];
}

interface ModuleRule {
  matchSlugs: string[];
  matchPattern: RegExp;
  module: TopicStudioModule;
}

const FLAGSHIP_MODULES: ModuleRule[] = [
  // ── PATHOLOGY ─────────────────────────────────────────────
  {
    matchSlugs: ["vascular-events-cellular-events-of-acute-inflammation"],
    matchPattern: /acute[- ]?inflammat|vascular[- ]?event|cellular[- ]?event/i,
    module: {
      id: "path-acute-inflammation",
      subject: "pathology",
      inlineTool: "cell",
      inlineToolLabel: "Cell Injury & Inflammation Explorer",
      pathway: {
        title: "Leukocyte Recruitment Cascade",
        subtitle: "Step through how a circulating neutrophil reaches the site of injury",
        steps: [
          {
            label: "Margination & Rolling",
            keyMolecule: "P-selectin / E-selectin ↔ Sialyl-Lewis X",
            mechanism:
              "Arteriolar vasodilation and stasis push leukocytes toward the endothelial rim. Low-affinity, reversible selectin binding causes neutrophils to tumble along the vessel wall.",
            clinicalLink:
              "In LAD-2 (fucose metabolism defect), sialyl-Lewis X is missing so neutrophils cannot roll.",
            examTrap: "P-selectin is preformed in Weibel-Palade bodies; E-selectin is induced by IL-1 & TNF-α.",
          },
          {
            label: "Firm Adhesion",
            keyMolecule: "Integrins (LFA-1 / Mac-1) ↔ ICAM-1",
            mechanism:
              "Chemokines activate neutrophil integrins to a high-affinity state. LFA-1/Mac-1 lock onto endothelial ICAM-1 (and VLA-4 onto VCAM-1), stopping the cell dead.",
            clinicalLink:
              "LAD-1 (CD18 integrin defect) presents with delayed umbilical cord separation and recurrent bacterial infections with absent pus.",
            examTrap: "Classic MCQ trap: Selectins = Rolling; Integrins = Firm adhesion.",
          },
          {
            label: "Transmigration",
            keyMolecule: "PECAM-1 (CD31)",
            mechanism:
              "Leukocytes squeeze between endothelial junctions inside post-capillary venules, then degrade basement membrane collagen with collagenases.",
            clinicalLink:
              "Explains how neutrophils migrate out of intact vessels without frank haemorrhage.",
            examTrap: "Occurs mainly in post-capillary venules (systemic circulation).",
          },
          {
            label: "Chemotaxis",
            keyMolecule: "C5a · LTB4 · IL-8 (CXCL8) · fMLP",
            mechanism:
              "Cells crawl along a concentration gradient of bacterial peptides and host mediators toward the exact focus of microbes or necrosis.",
            clinicalLink:
              "Complement deficiency or neutrophil motility disorders impair bacterial clearance.",
            examTrap: "Memorise the trio: C5a, LTB4, IL-8 are the three most tested endogenous chemoattractants.",
          },
          {
            label: "Phagocytosis & Killing",
            keyMolecule: "NADPH oxidase → MPO + Cl⁻ → HOCl",
            mechanism:
              "Opsonins (IgG Fc, C3b) coat microbes for engulfment into a phagolysosome. The respiratory burst generates O₂⁻, H₂O₂, and finally potent hypochlorous acid (HOCl).",
            clinicalLink:
              "Chronic Granulomatous Disease (CGD) lacks NADPH oxidase, causing recurrent catalase-positive infections (S. aureus, Aspergillus).",
            examTrap: "HOCl (MPO-halide system) is the single most potent bactericidal mechanism.",
          },
        ],
      },
      comparison: {
        title: "Exudate vs Transudate",
        leftLabel: "Exudate (Inflammatory)",
        rightLabel: "Transudate (Hydrostatic)",
        rows: [
          { criterion: "Protein", left: "High (> 3 g/dL)", right: "Low (< 3 g/dL)" },
          { criterion: "Specific gravity", left: "> 1.020", right: "< 1.012" },
          { criterion: "Cellular debris", left: "Abundant leukocytes / cells", right: "Very few cells" },
          { criterion: "Primary cause", left: "Increased vascular permeability", right: "Increased hydrostatic / low oncotic pressure" },
        ],
      },
      vignette: {
        title: "Infant With Absent Pus",
        patient: "A 3-week-old newborn presents with delayed umbilical cord separation and recurrent bacterial skin ulcers.",
        clues: [
          "Marked peripheral neutrophilia (WBC > 45,000/µL) despite severe infection.",
          "Skin biopsy shows bacteria in tissue with surprisingly few extravasated neutrophils.",
          "Flow cytometry shows absent CD18 expression on leukocytes.",
        ],
        question: "Which step of leukocyte recruitment has failed, and what is the diagnosis?",
        revealDiagnosis: "Leukocyte Adhesion Deficiency Type 1 (LAD-1) — failed firm adhesion.",
        mechanismLink: "CD18 forms the β-chain of β2-integrins (LFA-1, Mac-1), so neutrophils cannot bind ICAM-1.",
        managementPrinciple: "Aggressive infection control; definitive cure requires haematopoietic stem cell transplantation (educational simulation).",
      },
      mnemonics: [
        { label: "Recruitment Order", cue: "M-R-A-T-C-P", detail: "Margination → Rolling → Adhesion → Transmigration → Chemotaxis → Phagocytosis." },
        { label: "Cardinal Signs", cue: "5 R-C-T-D-F", detail: "Rubor (vasodilation), Calor (flow), Tumor (exudate), Dolor (PGE2/bradykinin), Functio laesa." },
      ],
    },
  },
  {
    matchSlugs: ["iron-deficiency-anemia-causes-c-f-investigations"],
    matchPattern: /iron[- ]?deficien/i,
    module: {
      id: "path-ida",
      subject: "pathology",
      inlineTool: "rbc3d",
      inlineToolLabel: "3D RBC & Anaemia Morphology",
      pathway: {
        title: "Progression of Iron Deficiency",
        subtitle: "Watch iron stores fall before anaemia even appears on a CBC",
        steps: [
          {
            label: "Store Depletion",
            keyMolecule: "Serum Ferritin ↓",
            mechanism:
              "Bone marrow haemosiderin drops first. Haemoglobin and MCV are still completely normal, so patients are asymptomatic.",
            clinicalLink: "Serum ferritin is the single most sensitive screening test for early iron deficiency.",
            examTrap: "Ferritin is an acute-phase reactant and can look falsely normal during infection or inflammation.",
          },
          {
            label: "Iron-Deficient Erythropoiesis",
            keyMolecule: "Serum Iron ↓ · TIBC ↑ · TSAT ↓",
            mechanism:
              "Transport iron falls; the liver increases transferrin synthesis (raised TIBC), driving transferrin saturation below 16% while red cell protoporphyrin rises.",
            clinicalLink: "Patients may report subtle fatigue and mild glossitis before frank microcytosis.",
            examTrap: "TSAT = (Serum Iron / TIBC) × 100.",
          },
          {
            label: "Microcytic Hypochromic Anaemia",
            keyMolecule: "MCV < 80 fL · RDW ↑ (> 15%)",
            mechanism:
              "Developing erythroblasts divide an extra time waiting for haemoglobin, producing small (microcytic), pale (hypochromic) red cells with variable size (anisocytosis).",
            clinicalLink: "Peripheral smear shows pencil cells and central pallor exceeding 1/3 of the RBC diameter.",
            examTrap: "High RDW separates IDA from uncomplicated thalassaemia trait (normal RDW).",
          },
          {
            label: "Epithelial & Tissue Changes",
            keyMolecule: "Cytochromes & Epithelial Iron ↓",
            mechanism:
              "Chronic depletion impairs iron-dependent enzymes causing koilonychia (spoon nails), angular cheilitis, pica, and post-cricoid webs.",
            clinicalLink: "Dysphagia + glossitis + IDA = Plummer-Vinson (Paterson-Kelly) syndrome.",
            examTrap: "Always investigate the underlying GI/menstrual bleeding source — never just prescribe iron blindly.",
          },
        ],
      },
      comparison: {
        title: "IDA vs Thalassaemia Trait",
        leftLabel: "Iron Deficiency Anaemia",
        rightLabel: "β-Thalassaemia Trait",
        rows: [
          { criterion: "RDW", left: "Increased (anisocytosis)", right: "Normal" },
          { criterion: "RBC Count", left: "Low / proportional drop", right: "Normal or mildly raised" },
          { criterion: "Serum Ferritin", left: "Low (< 15–30 µg/L)", right: "Normal or raised" },
          { criterion: "Mentzer Index (MCV/RBC)", left: "> 13", right: "< 13" },
        ],
      },
      vignette: {
        title: "Fatigue & Spoon Nails",
        patient: "A 32-year-old woman reports progressive fatigue, exertional dyspnoea, and craving ice for 4 months.",
        clues: [
          "Heavy menstrual bleeding for the past 2 years; pallor and spoon-shaped fingernails on exam.",
          "Hb 8.4 g/dL, MCV 66 fL, MCHC 27 g/dL, RDW 18.2%.",
          "Ferritin 9 ng/mL, TIBC 460 µg/dL, peripheral smear shows microcytic hypochromic cells & pencil cells.",
        ],
        question: "What is the most likely diagnosis and the Mentzer-style differentiator from thalassaemia trait?",
        revealDiagnosis: "Iron Deficiency Anaemia (microcytic hypochromic with high RDW).",
        mechanismLink: "Chronic blood loss exhausts ferritin first, elevates TIBC, and triggers variable microcytosis.",
        managementPrinciple: "Identify/treat bleeding source + oral iron replenishment; expect reticulocytosis in 5–7 days (educational simulation).",
      },
      mnemonics: [
        { label: "IDA Iron Profile", cue: "F-I-T-S", detail: "Ferritin ↓, Iron ↓, TIBC ↑, Saturation (TSAT) ↓." },
        { label: "Mentzer Rule", cue: "13 = Breakpoint", detail: "MCV ÷ RBC > 13 favours IDA; < 13 favours Thalassaemia trait." },
      ],
    },
  },
  {
    matchSlugs: ["megaloblastic-anemia-causes-c-f-investigations"],
    matchPattern: /megaloblast|vitamin[- ]?b12|folate[- ]?deficien/i,
    module: {
      id: "path-megaloblastic",
      subject: "pathology",
      inlineTool: "rbc3d",
      inlineToolLabel: "3D RBC & Anaemia Morphology",
      pathway: {
        title: "DNA Synthesis Arrest Mechanism",
        subtitle: "Why red cells become giant while neutrophils hypersegment",
        steps: [
          {
            label: "B12 or Folate Depletion",
            keyMolecule: "THF · Methylcobalamin",
            mechanism:
              "Both vitamins are essential cofactors for thymidylate synthesis. Deficiency blocks purine/pyrimidine DNA replication across rapidly dividing marrow cells.",
            clinicalLink: "Folate stores last ~3–4 months; liver B12 stores last 3–5 years.",
            examTrap: "B12 is absorbed in the terminal ileum bound to Intrinsic Factor (from parietal cells).",
          },
          {
            label: "Nuclear–Cytoplasmic Asynchrony",
            keyMolecule: "RNA intact · DNA stalled",
            mechanism:
              "RNA and protein synthesis continue normally inside the cytoplasm while nuclear division stalls, creating oversized megaloblasts with open sieve-like chromatin.",
            clinicalLink: "Ineffective erythropoiesis causes intramedullary haemolysis (raised LDH and indirect bilirubin).",
            examTrap: "Look for macro-ovalocytes (MCV > 100 fL) and hypersegmented neutrophils (≥ 5–6 lobes).",
          },
          {
            label: "Metabolic Divergence",
            keyMolecule: "MMA (B12 only) vs Homocysteine (Both)",
            mechanism:
              "Only Vitamin B12 acts as a cofactor for methylmalonyl-CoA mutase. Thus MMA rises in B12 deficiency, whereas homocysteine rises in both B12 and folate deficiency.",
            clinicalLink: "Raised MMA causes odd-chain fatty acid accumulation and demyelination.",
            examTrap: "Never treat B12 deficiency with folic acid alone — blood counts improve while neuropathy worsens.",
          },
        ],
      },
      comparison: {
        title: "Vitamin B12 vs Folate Deficiency",
        leftLabel: "Vitamin B12 Deficiency",
        rightLabel: "Folate Deficiency",
        rows: [
          { criterion: "Neurological signs", left: "Present (SACD — dorsal columns)", right: "Absent" },
          { criterion: "Methylmalonic acid (MMA)", left: "Elevated", right: "Normal" },
          { criterion: "Homocysteine", left: "Elevated", right: "Elevated" },
          { criterion: "Body store duration", left: "3–5 years", right: "3–4 months" },
        ],
      },
      vignette: {
        title: "Tingling Feet & Hypersegmented Neutrophils",
        patient: "A 56-year-old strict vegetarian reports numbness in both feet, unsteady gait in the dark, and fatigue.",
        clues: [
          "Beefy-red smooth tongue and reduced vibration sense in lower limbs.",
          "Hb 8.9 g/dL, MCV 116 fL, LDH markedly elevated.",
          "Peripheral smear reveals macro-ovalocytes and 6-lobed neutrophils.",
        ],
        question: "Why must folate monotherapy be avoided in this patient?",
        revealDiagnosis: "Vitamin B12 deficiency with subacute combined degeneration (SACD).",
        mechanismLink: "Folate corrects the haematologic defect without restoring methylmalonyl-CoA mutase, allowing irreversible cord demyelination.",
        managementPrinciple: "Parenteral Vitamin B12 replacement with monitoring for potassium shift during rapid erythropoiesis (educational simulation).",
      },
      mnemonics: [
        { label: "SACD Columns", cue: "Dorsal + Lateral", detail: "Dorsal columns (vibration/proprioception) + lateral corticospinal (weakness/Babinski)." },
        { label: "Lab Split", cue: "MMA = B12 only", detail: "Both raise homocysteine; only B12 raises methylmalonic acid." },
      ],
    },
  },
  {
    matchSlugs: ["shock-types-pathogenesis-complication"],
    matchPattern: /\bshock\b|hypovol|septic[- ]?shock/i,
    module: {
      id: "path-shock",
      subject: "pathology",
      inlineTool: "cell",
      inlineToolLabel: "Cell Injury & Hypoxia Explorer",
      pathway: {
        title: "Stages of Shock Progression",
        subtitle: "How systemic hypoperfusion shifts from reversible compensation to organ failure",
        steps: [
          {
            label: "Initial / Non-Progressive",
            keyMolecule: "Baroreceptors · RAAS · Catecholamines",
            mechanism:
              "Reflex sympathetic discharge causes tachycardia, peripheral vasoconstriction (cool clammy skin in hypovolaemic shock), and renal salt/water retention to protect brain & heart perfusion.",
            clinicalLink: "Blood pressure may initially appear near-normal while pulse rises.",
            examTrap: "Early septic shock is warm and flushed due to vasodilation, unlike hypovolaemic shock.",
          },
          {
            label: "Progressive Stage",
            keyMolecule: "Anaerobic Glycolysis → Lactic Acidosis",
            mechanism:
              "Sustained hypoxia flips cells to anaerobic metabolism. Acidosis blunts arteriolar tone, blood pools in capillary beds, and endothelial damage triggers microthrombi.",
            clinicalLink: "Urine output falls (oliguria < 0.5 mL/kg/hr) and serum lactate climbs steadily.",
            examTrap: "Metabolic acidosis + falling urine output signals entry into decompensation.",
          },
          {
            label: "Irreversible Stage",
            keyMolecule: "Lysosomal Enzymes · ATP Depletion",
            mechanism:
              "Severe cellular injury causes irreversible mitochondrial failure, bowel mucosal breakdown (bacterial translocation), and widespread organ necrosis (ATN, ARDS, hepatic centrilobular necrosis).",
            clinicalLink: "Even restoring blood volume cannot rescue established multiorgan failure.",
            examTrap: "Acute tubular necrosis (kidney) and diffuse alveolar damage (shock lung) are classic autopsy findings.",
          },
        ],
      },
      comparison: {
        title: "Hypovolaemic vs Early Septic Shock",
        leftLabel: "Hypovolaemic Shock",
        rightLabel: "Early Septic Shock",
        rows: [
          { criterion: "Skin temperature", left: "Cold & clammy", right: "Warm & flushed" },
          { criterion: "Systemic vascular resistance", left: "Markedly increased", right: "Decreased (vasodilation)" },
          { criterion: "Cardiac output", left: "Decreased", right: "Normal or high (hyperdynamic)" },
          { criterion: "Primary trigger", left: "Fluid / blood loss", right: "PAMPs (LPS) → cytokine storm" },
        ],
      },
      mnemonics: [
        { label: "Target Organs", cue: "B-H-L-K-G", detail: "Brain (watershed infarcts), Heart (subendocardial necrosis), Lung (DAD), Kidney (ATN), Gut (haemorrhagic enteropathy)." },
      ],
    },
  },

  // ── PHARMACOLOGY ──────────────────────────────────────────
  {
    matchSlugs: ["ace-inhibitors-moa-drugs-uses-s-e-c-i-ramipril-enalapril-captopril"],
    matchPattern: /ace[- ]?inhibitor|ramipril|enalapril|captopril/i,
    module: {
      id: "pharm-acei",
      subject: "pharmacology",
      inlineTool: "gpcr3d",
      inlineToolLabel: "3D GPCR & Signalling Explorer",
      pathway: {
        title: "RAAS Blockade & Bradykinin Mechanism",
        subtitle: "One enzyme inhibition explains both the benefits and the dry cough",
        steps: [
          {
            label: "ACE Inhibition",
            keyMolecule: "Ramiprilat / Enalaprilat (Active)",
            mechanism:
              "ACE inhibitors block Angiotensin-Converting Enzyme (peptidyl dipeptidase), preventing conversion of inactive Angiotensin I into potent vasoconstrictor Angiotensin II.",
            clinicalLink: "Most ACEi (except captopril and lisinopril) are oral prodrugs activated by hepatic esterases.",
            examTrap: "Captopril & Lisinopril are the two classic active (non-prodrug) ACE inhibitors.",
          },
          {
            label: "Vasodilation & ↓ Aldosterone",
            keyMolecule: "Ang II ↓ · Aldosterone ↓",
            mechanism:
              "Loss of Ang II lowers systemic arterial resistance, reduces afterload/preload in heart failure, and blunts aldosterone-mediated sodium/water retention.",
            clinicalLink: "Preferentially dilates the efferent glomerular arteriole, lowering intraglomerular pressure in diabetic nephropathy.",
            examTrap: "Because efferent tone falls, creatinine may rise modestly — dangerous in bilateral renal artery stenosis.",
          },
          {
            label: "Bradykinin Accumulation",
            keyMolecule: "Kininase II Blockade → Bradykinin ↑",
            mechanism:
              "ACE is identical to kininase II, which degrades bradykinin. Elevated bradykinin boosts vasodilatory NO & prostacyclin — but irritates airway C-fibres.",
            clinicalLink: "Explains both dry nagging cough and rare, potentially life-threatening angioedema.",
            examTrap: "Switching to an ARB eliminates dry cough because ARBs do not raise bradykinin.",
          },
          {
            label: "Key Safety Checkpoints",
            keyMolecule: "K⁺ ↑ · Teratogenicity",
            mechanism:
              "Lower aldosterone reduces distal tubular K⁺ excretion, causing hyperkalaemia (especially alongside spironolactone or NSAIDs). Fetal renal perfusion fails in pregnancy.",
            clinicalLink: "Check serum K⁺ and creatinine 1–2 weeks after starting or uptitrating.",
            examTrap: "CAPTOPRIL mnemonic: Cough, Angioedema, Potassium ↑, Teratogen, Orthostasis, Renal stenosis CI.",
          },
        ],
      },
      comparison: {
        title: "ACE Inhibitors vs ARBs",
        leftLabel: "ACE Inhibitors (Ramipril)",
        rightLabel: "ARBs (Losartan / Telmisartan)",
        rows: [
          { criterion: "Primary target", left: "Inhibit ACE enzyme", right: "Block AT1 receptor directly" },
          { criterion: "Bradykinin levels", left: "Increased (dry cough)", right: "Unchanged (minimal cough)" },
          { criterion: "Angioedema risk", left: "Low but notable", right: "Very rare" },
          { criterion: "Pregnancy & bilateral RAS", left: "Contraindicated", right: "Contraindicated" },
        ],
      },
      vignette: {
        title: "Persistent Dry Cough on Ramipril",
        patient: "A 58-year-old man with hypertension and type 2 diabetes starts ramipril 5 mg daily.",
        clues: [
          "Blood pressure improves nicely and microalbuminuria decreases.",
          "Six weeks later he develops a persistent, tickling, non-productive cough with clear chest X-ray.",
          "No fever, wheeze, or eosinophilia.",
        ],
        question: "What mediator explains the cough, and which drug class replaces ramipril while preserving renoprotection?",
        revealDiagnosis: "ACE-inhibitor-induced cough (bradykinin accumulation); switch to an ARB.",
        mechanismLink: "Inhibition of kininase II prevents breakdown of bradykinin and substance P in respiratory mucosa.",
        managementPrinciple: "Discontinue ACEi and substitute an ARB (e.g., losartan/telmisartan) while monitoring K⁺ & creatinine (educational simulation).",
      },
      mnemonics: [
        { label: "ACEi Adverse Effects", cue: "C-A-P-T-O", detail: "Cough, Angioedema, Potassium ↑, Teratogenic, Orthostatic hypotension." },
        { label: "Non-Prodrug Pair", cue: "C & L", detail: "Captopril and Lisinopril are already active (no liver conversion needed)." },
      ],
    },
  },
  {
    matchSlugs: ["competitive-v-s-non-competitive-antagonism"],
    matchPattern: /competitive.*antagon|antagonism|dose[- ]?response/i,
    module: {
      id: "pharm-antagonism",
      subject: "pharmacology",
      inlineTool: "drc",
      inlineToolLabel: "Interactive Log Dose-Response Curve",
      pathway: {
        title: "Receptor Blockade & DRC Shift",
        subtitle: "See why EC₅₀ shifts right or Emax collapses on a log dose-response curve",
        steps: [
          {
            label: "Surmountable Competition",
            keyMolecule: "Same Binding Site · Reversible",
            mechanism:
              "A competitive antagonist occupies the exact active site as the agonist but lacks intrinsic activity (IA = 0). Flooding the receptor with higher agonist dose displaces it.",
            clinicalLink: "Naloxone reversing morphine overdose; atropine reversing cholinergic toxicity.",
            examTrap: "Rightward parallel shift of DRC: EC₅₀ ↑ (apparent potency ↓), Emax UNCHANGED.",
          },
          {
            label: "Non-Competitive Blockade",
            keyMolecule: "Allosteric or Irreversible Bond",
            mechanism:
              "Binds either an allosteric site or covalently to the active site. Increasing agonist dose cannot restore maximal receptor signalling.",
            clinicalLink: "Phenoxybenzamine at α-receptors in phaeochromocytoma; aspirin on COX-1.",
            examTrap: "Emax ↓ (efficacy drops); curve flattens downward rather than shifting parallel right.",
          },
          {
            label: "Spare Receptors Nuance",
            keyMolecule: "Receptor Reserve",
            mechanism:
              "When tissues carry excess spare receptors, small amounts of irreversible antagonist initially shift the curve right before Emax finally falls.",
            clinicalLink: "Explains why partial irreversible blockade can briefly mimic competitive curves.",
            examTrap: "Always note whether the question specifies presence or absence of spare receptors.",
          },
        ],
      },
      comparison: {
        title: "Competitive vs Non-Competitive Antagonist",
        leftLabel: "Competitive (Reversible)",
        rightLabel: "Non-Competitive / Irreversible",
        rows: [
          { criterion: "DRC shape", left: "Parallel shift to RIGHT", right: "Flattening downward" },
          { criterion: "Emax (Efficacy)", left: "Unchanged", right: "Decreased" },
          { criterion: "EC₅₀ (Potency)", left: "Increased (lower potency)", right: "Usually unchanged" },
          { criterion: "Classic example", left: "Atropine vs ACh; Naloxone vs Morphine", right: "Phenoxybenzamine; Ketamine (NMDA)" },
        ],
      },
      mnemonics: [
        { label: "Curve Memory Hook", cue: "C-R-E-U", detail: "Competitive = Rightward shift, Emax Unchanged." },
      ],
    },
  },
  {
    matchSlugs: ["h2-blockers-v-s-ppi"],
    matchPattern: /h2[- ]?blocker|ppi|proton[- ]?pump|omeprazole/i,
    module: {
      id: "pharm-ppi-h2",
      subject: "pharmacology",
      inlineTool: "matrix",
      inlineToolLabel: "Drug Class Comparison Matrix",
      pathway: {
        title: "Gastric Acid Suppression",
        subtitle: "Upstream receptor blockade vs final-common-pathway irreversible inhibition",
        steps: [
          {
            label: "Upstream Activation",
            keyMolecule: "Histamine (H₂) · ACh (M₃) · Gastrin (CCK-B)",
            mechanism:
              "Three separate signals stimulate the parietal cell. H₂ blockers interrupt only histamine-mediated cAMP signalling — meal-triggered ACh and gastrin still break through.",
            clinicalLink: "Good for nocturnal basal acid secretion; tolerance develops over time.",
            examTrap: "Cimetidine causes CYP inhibition and gynaecomastia; famotidine does not.",
          },
          {
            label: "PPI Prodrug Activation",
            keyMolecule: "Acidic Canaliculi → Sulfenamide",
            mechanism:
              "Enteric-coated PPIs bypass stomach acid, absorb in the intestine, reach parietal canaliculi via blood, and get protonated into the active sulfenamide inside acid pH.",
            clinicalLink: "Always give PPIs 30–60 minutes before the first meal so active pumps are trapped.",
            examTrap: "Co-administering an H₂ blocker immediately before a PPI reduces PPI activation!",
          },
          {
            label: "Irreversible Pump Lock",
            keyMolecule: "H⁺/K⁺-ATPase Disulfide Bond",
            mechanism:
              "Sulfenamide covalently binds cysteine residues on the proton pump, silencing >90% of acid output regardless of whether ACh, gastrin, or histamine triggered it.",
            clinicalLink: "Acid returns only after new pump proteins are synthesised (~24–48 hours).",
            examTrap: "Omeprazole inhibits CYP2C19 and reduces activation of prodrug clopidogrel — prefer pantoprazole.",
          },
        ],
      },
      comparison: {
        title: "H₂ Blockers vs Proton Pump Inhibitors",
        leftLabel: "H₂ Blockers (Famotidine)",
        rightLabel: "PPIs (Pantoprazole / Omeprazole)",
        rows: [
          { criterion: "Mechanism", left: "Competitive H₂ receptor block", right: "Irreversible H⁺/K⁺-ATPase block" },
          { criterion: "Acid suppression", left: "~60–70% (tolerance develops)", right: "> 90% (no tolerance)" },
          { criterion: "Ideal timing", left: "Bedtime (nocturnal acid)", right: "30–60 min before breakfast" },
          { criterion: "Duration of effect", left: "Short (plasma half-life)", right: "24–48 h (new pump synthesis)" },
        ],
      },
      mnemonics: [
        { label: "PPI + Clopidogrel", cue: "Avoid O, Pick P", detail: "Omeprazole inhibits CYP2C19; Pantoprazole has minimal interaction." },
      ],
    },
  },
  {
    matchSlugs: ["classification-of-beta-blockers", "uses-of-beta-blockers"],
    matchPattern: /beta[- ]?blocker|propranolol|metoprolol|atenolol/i,
    module: {
      id: "pharm-beta-blockers",
      subject: "pharmacology",
      inlineTool: "gpcr3d",
      inlineToolLabel: "3D GPCR & β-Receptor Explorer",
      pathway: {
        title: "β₁ vs β₂ Receptor Blockade Effects",
        subtitle: "Why cardioselectivity changes clinical safety in asthma and diabetes",
        steps: [
          {
            label: "β₁ Cardiac Blockade",
            keyMolecule: "Gs → cAMP ↓ (SA/AV Node & Myocardium)",
            mechanism:
              "Lowers heart rate, contractility, AV conduction velocity, and juxtaglomerular renin release — cutting myocardial oxygen demand.",
            clinicalLink: "Cornerstone in angina, post-MI survival, and rate control in atrial fibrillation.",
            examTrap: "Only metoprolol succinate, bisoprolol, carvedilol, and nebivolol carry proven mortality benefit in chronic HFrEF.",
          },
          {
            label: "β₂ Off-Target Risks",
            keyMolecule: "Bronchi · Vessels · Liver Glycogenolysis",
            mechanism:
              "Non-selective blockers antagonise β₂ receptors too, risking bronchospasm in asthma, cold extremities, and masking hypoglycaemia tachycardia/tremor.",
            clinicalLink: "Sweating (cholinergic/sympathetic muscarinic) persists during hypoglycaemia.",
            examTrap: "Cardioselectivity (β₁ > β₂) is dose-dependent and lost at high doses.",
          },
          {
            label: "Special Extra Properties",
            keyMolecule: "NO (Nebivolol) · α₁ (Carvedilol/Labetalol)",
            mechanism:
              "Third-generation β-blockers add vasodilation (nitric oxide release or α₁ blockade), improving tolerability in heart failure and hypertension.",
            clinicalLink: "Esmolol is ultra-short-acting (IV) via red cell esterases for acute intraoperative control.",
            examTrap: "Never stop β-blockers abruptly — rebound upregulation triggers angina or arrhythmias.",
          },
        ],
      },
      comparison: {
        title: "Cardioselective vs Non-Selective β-Blockers",
        leftLabel: "β₁-Selective (Metoprolol, Bisoprolol)",
        rightLabel: "Non-Selective (Propranolol)",
        rows: [
          { criterion: "Asthma / COPD caution", left: "Safer at low–moderate doses", right: "Contraindicated (bronchospasm)" },
          { criterion: "Additional uses", left: "HFrEF, MI, HTN, AFib rate control", right: "Migraine, essential tremor, varices, thyroid storm" },
          { criterion: "Diabetic hypoglycaemia", left: "Less masking of recovery", right: "Masks tremor & palpitations" },
          { criterion: "CNS lipid entry", left: "Atenolol low; Metoprolol moderate", right: "High (lipophilic)" },
        ],
      },
      mnemonics: [
        { label: "Cardioselective Set", cue: "A-B-E-A-M", detail: "Atenolol, Bisoprolol, Esmolol, Acebutolol, Metoprolol." },
      ],
    },
  },

  // ── MICROBIOLOGY ──────────────────────────────────────────
  {
    matchSlugs: ["tuberculosis-patho-clinical-features-lab-d-mdr-tb-rntcp-bcg-vaccine"],
    matchPattern: /tubercul|mycobacter|mdr[- ]?tb/i,
    module: {
      id: "micro-tb",
      subject: "microbiology",
      inlineTool: "afb",
      inlineToolLabel: "Acid-Fast (Ziehl-Neelsen) Virtual Lab",
      pathway: {
        title: "M. tuberculosis Pathogenesis & Granuloma",
        subtitle: "From inhaled droplet nuclei to caseous necrosis and acid-fast diagnosis",
        steps: [
          {
            label: "Inhalation & Uptake",
            keyMolecule: "Droplet Nuclei (1–5 µm) → Alveolar Macrophage",
            mechanism:
              "Small aerosol droplets bypass mucociliary clearance and reach terminal alveoli. Macrophages phagocytose bacilli via mannose/complement receptors.",
            clinicalLink: "Primary focus typically settles in the lower part of upper lobe or upper part of lower lobe (Ghon focus).",
            examTrap: "Ghon complex = Ghon focus + draining hilar lymph nodes.",
          },
          {
            label: "Intracellular Survival",
            keyMolecule: "Mycolic Acid · Cord Factor · Sulfatides",
            mechanism:
              "Sulfatides block phagosome–lysosome fusion, letting M. tuberculosis multiply freely inside naive macrophages during the first 2–4 weeks.",
            clinicalLink: "Early bacteraemia can seed lung apices, renal cortex, spine (Pott's), and meninges.",
            examTrap: "Cord factor (trehalose dimycolate) causes serpentine cording and granuloma triggering.",
          },
          {
            label: "Th1 Cell-Mediated Immunity",
            keyMolecule: "IL-12 → IFN-γ → Epithelioid & Langhans Cells",
            mechanism:
              "Dendritic cells drive Th1 differentiation. IFN-γ activates macrophages to fuse into Langhans giant cells (horseshoe nuclei) that wall off infection inside a caseous granuloma.",
            clinicalLink: "Positive Tuberculin (Mantoux) test reflects this Type IV hypersensitivity response.",
            examTrap: "HIV/TNF-α inhibitors collapse granulomas, triggering rapid reactivation & miliary spread.",
          },
          {
            label: "Lab Diagnosis Pathway",
            keyMolecule: "ZN Stain · CBNAAT (GeneXpert) · LJ / MGIT",
            mechanism:
              "Sputum undergoes acid-fast microscopy (red beaded rods on blue background), rapid molecular CBNAAT (detects TB + rifampicin resistance in < 2 hrs), and culture confirmation.",
            clinicalLink: "MGIT liquid culture grows faster (1–2 wks) than solid Löwenstein-Jensen (4–8 wks).",
            examTrap: "ZN stain needs ≥ 10,000 bacilli/mL of sputum to read positive.",
          },
        ],
      },
      comparison: {
        title: "Solid (LJ) vs Liquid (MGIT) Culture",
        leftLabel: "Löwenstein-Jensen (LJ)",
        rightLabel: "MGIT Liquid Culture",
        rows: [
          { criterion: "Time to growth", left: "4–8 weeks (slow)", right: "1–2 weeks (faster)" },
          { criterion: "Selective agent", left: "Malachite green", right: "PANTA antibiotic mix" },
          { criterion: "Colony look", left: "Rough, tough, buff", right: "Fluorescence sensor signal" },
          { criterion: "Primary advantage", left: "Low cost, low contamination", right: "Rapid DST & high sensitivity" },
        ],
      },
      vignette: {
        title: "Chronic Cough & Upper-Lobe Cavity",
        patient: "A 41-year-old man presents with 6 weeks of low-grade evening fever, night sweats, weight loss, and blood-streaked sputum.",
        clues: [
          "Chest X-ray shows a right apical cavitary lesion.",
          "Ziehl-Neelsen smear reveals slender, slightly curved pink beaded bacilli against a blue background.",
          "CBNAAT detects M. tuberculosis complex with rpoB mutation.",
        ],
        question: "What does the rpoB mutation mean for treatment planning?",
        revealDiagnosis: "Rifampicin-resistant / presumptive MDR-TB.",
        mechanismLink: "rpoB encodes the β-subunit of bacterial RNA polymerase targeted by rifampicin.",
        managementPrinciple: "Refer for drug-susceptibility testing & second-line MDR-TB regimen under NTEP guidelines (educational simulation).",
      },
      mnemonics: [
        { label: "Acid-Fast Stain", cue: "Hot Carbol Fuchsin", detail: "Primary = Carbol fuchsin (heat); Decolourizer = 20% H₂SO₄ (5% for leprae); Counterstain = Methylene blue." },
        { label: "LJ Growth", cue: "R-T-B", detail: "Rough, Tough, Buff colonies on Löwenstein-Jensen medium." },
      ],
    },
  },
  {
    matchSlugs: ["malaria-life-cycle-lab-d"],
    matchPattern: /malaria|plasmodium|artemisinin/i,
    module: {
      id: "micro-malaria",
      subject: "microbiology",
      pathway: {
        title: "Plasmodium Life Cycle Stepper",
        subtitle: "Track the parasite from mosquito bite through liver, RBCs, and relapse",
        steps: [
          {
            label: "Sporozoite Inoculation",
            keyMolecule: "Female Anopheles → Liver Hepatocytes",
            mechanism:
              "Motile sporozoites enter the bloodstream and invade hepatocytes within 30 minutes to begin pre-erythrocytic schizogony.",
            clinicalLink: "Patient is asymptomatic during this incubation phase.",
            examTrap: "P. vivax and P. ovale leave dormant hypnozoites in the liver (cause of late relapse).",
          },
          {
            label: "Erythrocytic Cycle",
            keyMolecule: "Merozoites → Ring → Trophozoite → Schizont",
            mechanism:
              "RBC rupture releases merozoites and haemozoin pigment synchronously, triggering the classic febrile paroxysm (cold → hot → sweating stages).",
            clinicalLink: "P. falciparum invades RBCs of ALL ages, producing heavy parasitaemia & severe anaemia.",
            examTrap: "High-yield smear cue: banana-shaped gametocytes = P. falciparum; Schüffner dots = P. vivax/ovale.",
          },
          {
            label: "Sequestration (Falciparum)",
            keyMolecule: "PfEMP1 Knobs → Endothelial ICAM-1",
            mechanism:
              "Infected RBCs express sticky knobs that glue to brain, lung, and placental endothelium — obstructing capillaries and triggering cerebral malaria.",
            clinicalLink: "Only ring forms and gametocytes appear in peripheral blood in P. falciparum.",
            examTrap: "Diagnostic gold standard: thick smear (sensitivity) + thin smear (species ID).",
          },
          {
            label: "Sexual Cycle (Mosquito)",
            keyMolecule: "Gametocytes → Ookinete → Oocyst",
            mechanism:
              "A biting Anopheles ingests gametocytes. Fertilisation forms a zygote → motile ookinete → oocyst producing fresh sporozoites for the salivary glands.",
            clinicalLink: "Primaquine clears both hypnozoites (radical cure) and P. falciparum gametocytes (transmission block).",
            examTrap: "Check G6PD status before starting primaquine to avoid acute intravascular haemolysis.",
          },
        ],
      },
      comparison: {
        title: "P. falciparum vs P. vivax",
        leftLabel: "P. falciparum",
        rightLabel: "P. vivax",
        rows: [
          { criterion: "Liver hypnozoites (relapse)", left: "No", right: "Yes (requires primaquine)" },
          { criterion: "Gametocyte shape", left: "Banana / crescent-shaped", right: "Round / spherical" },
          { criterion: "RBC preference", left: "All ages (high parasitaemia)", right: "Young RBCs / reticulocytes" },
          { criterion: "Peripheral smear hallmark", left: "Multiple ring forms, appliqué forms", right: "Amoeboid trophozoite + Schüffner dots" },
        ],
      },
      mnemonics: [
        { label: "Host Roles", cue: "Definitive = Mosquito", detail: "Sexual cycle occurs in Female Anopheles (definitive host); humans host the asexual cycle (intermediate)." },
      ],
    },
  },
  {
    matchSlugs: ["hypersensitivity-reactions-i-ii-iii-iv-mechanism-examples"],
    matchPattern: /hypersensitivity|anaphylax|gell[- ]?coombs/i,
    module: {
      id: "micro-hypersensitivity",
      subject: "microbiology",
      pathway: {
        title: "Gell & Coombs Types I–IV",
        subtitle: "Compare immediate antibody-mediated vs delayed T-cell mechanisms",
        steps: [
          {
            label: "Type I — Immediate",
            keyMolecule: "IgE + Mast Cells → Histamine",
            mechanism:
              "Allergen cross-links IgE bound to FcεRI on mast cells/basophils, triggering rapid degranulation (vasodilation, bronchospasm, mucous surge) within minutes.",
            clinicalLink: "Anaphylaxis, allergic asthma, urticaria, seasonal allergic rhinitis.",
            examTrap: "First-line emergency treatment for anaphylaxis is IM Adrenaline (epinephrine).",
          },
          {
            label: "Type II — Cytotoxic",
            keyMolecule: "IgG / IgM vs Cell-Surface Antigen",
            mechanism:
              "Antibodies target fixed antigens on RBCs, platelets, or basement membranes, activating complement (MAC), ADCC, or opsonisation.",
            clinicalLink: "ABO transfusion mismatch, Goodpasture syndrome, Graves disease (stimulatory variant), myasthenia gravis.",
            examTrap: "Positive Coombs (DAT) detects bound IgG/C3 on RBCs in immune haemolysis.",
          },
          {
            label: "Type III — Immune Complex",
            keyMolecule: "Soluble Ag–Ab + Complement (C3a/C5a)",
            mechanism:
              "Small soluble immune complexes escape clearance, lodge in glomeruli/joints/vessel walls, fix complement, and recruit destructive neutrophils.",
            clinicalLink: "PSGN, SLE nephritis, serum sickness, Arthus reaction.",
            examTrap: "Key clue: serum complement (C3, C4) levels DROP as complexes consume them.",
          },
          {
            label: "Type IV — Delayed (T-Cell)",
            keyMolecule: "CD4⁺ Th1 (IFN-γ) or CD8⁺ CTLs",
            mechanism:
              "No antibodies involved. Sensitised T-cells release cytokines (48–72 hours) that recruit activated macrophages or directly lyse target cells.",
            clinicalLink: "Mantoux (tuberculin) test, contact dermatitis (nickel/poison ivy), TB granulomas, chronic graft rejection.",
            examTrap: "ACID mnemonic: Anaphylactic (I), Cytotoxic (II), Immune-complex (III), Delayed (IV).",
          },
        ],
      },
      comparison: {
        title: "Immediate (I–III) vs Delayed (IV)",
        leftLabel: "Types I, II, III",
        rightLabel: "Type IV",
        rows: [
          { criterion: "Primary mediator", left: "Antibodies (IgE, IgG, IgM)", right: "T-lymphocytes (NO antibodies)" },
          { criterion: "Onset timing", left: "Minutes to hours", right: "48–72 hours" },
          { criterion: "Transfer via serum?", left: "Yes", right: "No (requires living T-cells)" },
          { criterion: "Classic example", left: "Anaphylaxis / ABO / PSGN", right: "Mantoux test / Contact dermatitis" },
        ],
      },
      mnemonics: [
        { label: "4 Types Order", cue: "A-C-I-D", detail: "I = Anaphylactic (IgE), II = Cytotoxic (IgG/M), III = Immune complex, IV = Delayed (T-cell)." },
      ],
    },
  },
  {
    matchSlugs: ["enteric-fever-antigens-patho-lab-d"],
    matchPattern: /enteric[- ]?fever|typhoid|salmonella|widal/i,
    module: {
      id: "micro-enteric",
      subject: "microbiology",
      inlineTool: "gram",
      inlineToolLabel: "Gram Staining Virtual Lab",
      pathway: {
        title: "BASU Lab Diagnosis Timeline",
        subtitle: "Pick the right specimen for the exact week of typhoid fever",
        steps: [
          {
            label: "Week 1 — Blood Culture",
            keyMolecule: "Bacteraemia (80–90% yield)",
            mechanism:
              "Salmonella Typhi invades Peyer's patches, multiplies in mesenteric nodes, and spills into blood. Widal antibodies are NOT yet formed.",
            clinicalLink: "Gold standard early test: Blood culture (before antibiotics).",
            examTrap: "Do NOT rely on Widal in Week 1 — high false-negative rate.",
          },
          {
            label: "Week 2 — Widal Agglutination",
            keyMolecule: "Anti-O (Recent) & Anti-H (Rising)",
            mechanism:
              "IgM/IgG agglutinins rise in Week 2. O antigen (somatic LPS) signifies recent infection; H antigen (flagellar) stays elevated longer or post-vaccination.",
            clinicalLink: "Look for a 4-fold rise in paired sera, not just a single border titre.",
            examTrap: "Anamnestic reaction can falsely bump H titres during unrelated fever.",
          },
          {
            label: "Week 3 — Stool Culture",
            keyMolecule: "Bile → Gut Shedding",
            mechanism:
              "Organisms persist in gall bladder bile and shed heavily into stool, allowing isolation on MacConkey/XLD/DCA (non-lactose fermenters).",
            clinicalLink: "Also detects chronic carriers harbouring bacteria in gallstones.",
            examTrap: "S. Typhi produces tiny central black dot of H₂S on XLD/Wilson-Blair media.",
          },
          {
            label: "Week 4 — Urine Culture",
            keyMolecule: "Late Renal Excretion",
            mechanism:
              "Late shedding appears occasionally in urine when bacteraemic seeding reaches renal tubules.",
            clinicalLink: "Lower sensitivity than blood/stool; useful mainly in late presentations.",
            examTrap: "Remember B-A-S-U = Blood (Wk 1), Antibodies/Widal (Wk 2), Stool (Wk 3), Urine (Wk 4).",
          },
        ],
      },
      comparison: {
        title: "O Antigen vs H Antigen (Widal)",
        leftLabel: "O Antigen (Somatic LPS)",
        rightLabel: "H Antigen (Flagellar)",
        rows: [
          { criterion: "Agglutination pattern", left: "Granular, chalky clumps (slow)", right: "Fluffy, cotton-wool clumps (fast)" },
          { criterion: "Cross-reactivity", left: "Shared across Salmonella group", right: "Species/serovar-specific" },
          { criterion: "Appearance & persistence", left: "Rises early, disappears sooner", right: "Persists longer / post-vaccine" },
          { criterion: "Heat stability", left: "Heat-stable", right: "Heat-labile" },
        ],
      },
      mnemonics: [
        { label: "Typhoid Test Order", cue: "B-A-S-U", detail: "Week 1 Blood · Week 2 Antibodies (Widal) · Week 3 Stool · Week 4 Urine." },
      ],
    },
  },
  {
    matchSlugs: [
      "hiv-structure-transmission-patho-stages-lab-diagnosis-opportunistic-infections-n",
    ],
    matchPattern: /\bhiv\b|aids|retrovir/i,
    module: {
      id: "micro-hiv",
      subject: "microbiology",
      pathway: {
        title: "HIV Replication & CD4 Decline",
        subtitle: "Follow each step of the viral cycle directly to its antiretroviral drug target",
        steps: [
          {
            label: "Attachment & Entry",
            keyMolecule: "gp120 ↔ CD4 + CCR5/CXCR4",
            mechanism:
              "Surface gp120 locks onto host CD4 and a co-receptor, triggering gp41-mediated membrane fusion.",
            clinicalLink: "Targets: Maraviroc (CCR5 antagonist) & Enfuvirtide (gp41 fusion inhibitor).",
            examTrap: "Homozygous CCR5-Δ32 mutation confers strong resistance to macrophage-tropic HIV.",
          },
          {
            label: "Reverse Transcription",
            keyMolecule: "ssRNA → dsDNA (Error-Prone)",
            mechanism:
              "Viral Reverse Transcriptase copies RNA to DNA without proofreading, spawning constant mutations and drug resistance.",
            clinicalLink: "Targets: NRTIs (tenofovir, lamivudine) & NNRTIs (efavirenz, nevirapine).",
            examTrap: "NRTIs need intracellular phosphorylation; NNRTIs do not.",
          },
          {
            label: "Integration",
            keyMolecule: "Integrase → Host Proviral DNA",
            mechanism:
              "Integrase inserts viral dsDNA permanently into host chromosome, establishing latent reservoirs.",
            clinicalLink: "Targets: Integrase Strand Transfer Inhibitors (dolutegravir — current first-line backbone).",
            examTrap: "p24 antigen appears BEFORE antibodies, narrowing the diagnostic window period.",
          },
          {
            label: "Assembly & Protease Maturation",
            keyMolecule: "HIV Protease → Mature Virion",
            mechanism:
              "Host machinery transcribes polyproteins; viral Protease cleaves them into functional structural enzymes inside budding virions.",
            clinicalLink: "Targets: Protease Inhibitors (darunavir, lopinavir/r).",
            examTrap: "CD4 < 200/µL defines AIDS — risk jumps for PJP, cryptococcal meningitis, and toxoplasmosis.",
          },
        ],
      },
      comparison: {
        title: "HIV Diagnostic Strategy (Window vs Established)",
        leftLabel: "4th-Gen Ag/Ab (p24 + IgG/M)",
        rightLabel: "Standard Antibody ELISA (3rd Gen)",
        rows: [
          { criterion: "What it detects", left: "p24 antigen + HIV-1/2 antibodies", right: "HIV-1/2 antibodies only" },
          { criterion: "Window period", left: "Shorter (~14–21 days)", right: "Longer (~3–4 weeks+)" },
          { criterion: "Acute retroviral detection", left: "Yes (via p24)", right: "May miss very early infection" },
          { criterion: "Neonatal use (< 18 mo)", left: "Needs DNA/RNA PCR (maternal IgG)", right: "False-positive from maternal IgG" },
        ],
      },
      mnemonics: [
        { label: "CD4 Thresholds", cue: "500 · 200 · 50", detail: "< 500 Oral thrush/TB · < 200 PJP/Kaposi · < 100 Toxoplasma/Cryptococcus · < 50 CMV/MAC." },
      ],
    },
  },
  // ── WAVE 2: 6 MORE HIGH-YIELD FLAGSHIP MODULES ────────────
  {
    matchSlugs: ["sickle-cell-anemia"],
    matchPattern: /sickle[- ]?cell/i,
    module: {
      id: "path-sickle-cell",
      subject: "pathology",
      inlineTool: "rbc3d",
      inlineToolLabel: "3D RBC & Sickle Morphology",
      pathway: {
        title: "HbS Polymerization & Vaso-Occlusion",
        subtitle: "One β-globin point mutation triggers rigid polymers, haemolysis, and organ infarction",
        steps: [
          {
            label: "Point Mutation (β6)",
            keyMolecule: "Glu → Val (GTG on Chr 11)",
            mechanism:
              "Replacing hydrophilic glutamate with hydrophobic valine at position 6 of the β-globin chain produces sickle haemoglobin (HbS).",
            clinicalLink: "Homozygous (HbSS) = Sickle cell disease; Heterozygous (HbAS) = usually benign trait.",
            examTrap: "Heterozygotes gain partial protection against severe P. falciparum malaria.",
          },
          {
            label: "Deoxygenation & Polymerisation",
            keyMolecule: "Tactoids / Long Rigid Fibres",
            mechanism:
              "Under hypoxia, acidosis, or dehydration, deoxygenated HbS molecules stick together via hydrophobic valine pockets, warping RBCs into sickles.",
            clinicalLink: "High altitude, infection, cold, and dehydration precipitate painful crises.",
            examTrap: "HbF (foetal haemoglobin) blocks polymerisation — why hydroxyurea works!",
          },
          {
            label: "Haemolysis & Autosplenectomy",
            keyMolecule: "Chronic Anaemia · Howell-Jolly Bodies",
            mechanism:
              "Repeated sickling damages RBC membranes causing extravascular and intravascular haemolysis plus splenic micro-infarctions that shrink the spleen by childhood.",
            clinicalLink: "Functional asplenia raises risk for encapsulated organisms (Pneumococcus, H. influenzae, Salmonella osteomyelitis).",
            examTrap: "Howell-Jolly bodies on blood smear signal splenic dysfunction.",
          },
          {
            label: "Vaso-Occlusive Crises",
            keyMolecule: "Endothelial Adhesion · Micro-infarcts",
            mechanism:
              "Rigid sickled cells plug small vessels causing dactylitis (hand-foot syndrome), acute chest syndrome, stroke, and renal papillary necrosis.",
            clinicalLink: "Elevated LDH, indirect bilirubin, and reticulocytes reflect active haemolysis.",
            examTrap: "Diagnostic gold standard: Haemoglobin electrophoresis (HbS band migrates slower than HbA).",
          },
        ],
      },
      comparison: {
        title: "Sickle Cell Disease vs Sickle Cell Trait",
        leftLabel: "Sickle Cell Disease (HbSS)",
        rightLabel: "Sickle Cell Trait (HbAS)",
        rows: [
          { criterion: "Electrophoresis", left: "HbS ~85–95%, HbA 0%", right: "HbA ~55–65%, HbS ~35–45%" },
          { criterion: "Baseline anaemia", left: "Severe chronic haemolysis", right: "None (normal Hb)" },
          { criterion: "Vaso-occlusive crises", left: "Recurrent & painful", right: "Very rare (extreme hypoxia only)" },
          { criterion: "Splenic state", left: "Autosplenectomy in childhood", right: "Usually preserved" },
        ],
      },
      vignette: {
        title: "Severe Bone Pain & Salmonella Risk",
        patient: "A 9-year-old boy presents with excruciating knee and hip pain following a mild viral respiratory illness and poor oral hydration.",
        clues: [
          "History of recurrent painful swelling of hands and feet during infancy.",
          "Hb 7.2 g/dL, reticulocytes 11%, indirect bilirubin elevated.",
          "Peripheral smear shows crescent-shaped erythrocytes and Howell-Jolly bodies.",
        ],
        question: "What medication lowers crisis frequency by increasing HbF production?",
        revealDiagnosis: "Sickle Cell Disease (vaso-occlusive crisis) — Hydroxyurea.",
        mechanismLink: "Hydroxyurea reactivates γ-globin synthesis, raising HbF which interrupts HbS polymerisation.",
        managementPrinciple: "Hydration, analgesia, oxygen if hypoxic, infection evaluation, and prophylactic pneumococcal vaccination (educational simulation).",
      },
      mnemonics: [
        { label: "Mutation Swap", cue: "Glu → Val @ β6", detail: "Hydrophilic Glutamate replaced by hydrophobic Valine (position 6, β-globin)." },
      ],
    },
  },
  {
    matchSlugs: ["myocardial-infarction-pathogenesis-gross-microscopic-changes"],
    matchPattern: /myocardial[- ]?infarct|\bstemi\b/i,
    module: {
      id: "path-mi",
      subject: "pathology",
      pathway: {
        title: "Evolution of Myocardial Infarction",
        subtitle: "Trace gross and microscopic changes from acute plaque rupture to healed collagen scar",
        steps: [
          {
            label: "0–4 Hours (Reversible → Early Irreversible)",
            keyMolecule: "ATP ↓ · Wavy Fibres (Edge)",
            mechanism:
              "Atherosclerotic plaque rupture triggers occlusive coronary thrombus. Sarcolemmal integrity breaks within 20–40 min of severe ischaemia; light microscopy shows minimal change initially.",
            clinicalLink: "Arrhythmias (ventricular fibrillation) are the leading cause of sudden early death.",
            examTrap: "Zero gross change visible under 4 hours — TTC stain turns viable muscle brick-red, leaving infarct pale.",
          },
          {
            label: "4–24 Hours (Coagulative Necrosis)",
            keyMolecule: "Hypereosinophilic Myocytes · Neutrophils Start",
            mechanism:
              "Myocytes lose cross-striations and nuclei (pyknosis/karyolysis), becoming dark pink contraction bands (reperfusion) with early dark mottling grossly.",
            clinicalLink: "High-sensitivity Troponin I/T rises at 3–4 hrs and peaks at 24–48 hrs.",
            examTrap: "Reperfusion causes bright red haemorrhagic bands + contraction band necrosis.",
          },
          {
            label: "1–3 Days (Acute Inflammation Peak)",
            keyMolecule: "Dense Neutrophil Infiltrate",
            mechanism:
              "Gross yellow-tan soft centre appears as neutrophils invade to clear necrotic myocyte debris.",
            clinicalLink: "Post-MI fibrinous pericarditis can produce a friction rub around Days 2–3.",
            examTrap: "Early neutrophils dominate Days 1–3; macrophages take over Days 3–7.",
          },
          {
            label: "3–10 Days (Highest Rupture Window)",
            keyMolecule: "Macrophages · Soft Yellow Myocardium",
            mechanism:
              "Macrophages phagocytose dead myocardium faster than fibroblasts deposit collagen — creating maximal mechanical weakness.",
            clinicalLink: "Free-wall rupture (tamponade), septal rupture (VSD), and papillary muscle rupture (acute MR) peak Days 3–7.",
            examTrap: "Classic MCQ: Days 3–7 = maximal risk of ventricular wall rupture.",
          },
          {
            label: "2–8 Weeks (Collagen Scar)",
            keyMolecule: "Type I Collagen · Grey-White Fibrous Scar",
            mechanism:
              "Granulation tissue transitions to firm, dense collagen scar. Non-contractile scar predisposes to ventricular aneurysm.",
            clinicalLink: "Dressler syndrome (autoimmune pericarditis) may appear weeks later.",
            examTrap: "Troponin stays elevated 7–10 days; CK-MB normalises in 2–3 days (best for detecting re-infarction).",
          },
        ],
      },
      comparison: {
        title: "Cardiac Biomarkers (Troponin I vs CK-MB)",
        leftLabel: "Cardiac Troponin I / T",
        rightLabel: "CK-MB",
        rows: [
          { criterion: "Onset of rise", left: "3–4 hours", right: "4–6 hours" },
          { criterion: "Return to baseline", left: "7–10 days", right: "48–72 hours" },
          { criterion: "Sensitivity / specificity", left: "Highest (gold standard)", right: "Good (can rise with muscle injury)" },
          { criterion: "Detecting re-infarction", left: "Poor (stays high)", right: "Best (returns fast)" },
        ],
      },
      mnemonics: [
        { label: "Rupture Danger", cue: "Days 3–7 = Soft", detail: "Macrophages weaken necrotic muscle before granulation/collagen locks it." },
      ],
    },
  },
  {
    matchSlugs: ["nephrotic-syndrome-pathogenesis-lab-diagnosis", "nephritic-syndrome"],
    matchPattern: /nephrotic|nephritic/i,
    module: {
      id: "path-nephrotic-nephritic",
      subject: "pathology",
      pathway: {
        title: "Glomerular Barrier Injury",
        subtitle: "Charge-barrier podocyte loss vs inflammatory basement-membrane rupture",
        steps: [
          {
            label: "Podocyte Foot-Process Effacement",
            keyMolecule: "Heparan Sulfate Charge Lost",
            mechanism:
              "Loss of negative glomerular charge selectively leaks massive albumin (> 3.5 g/day) into urine while keeping red cells mostly inside capillaries.",
            clinicalLink: "Drives Nephrotic Syndrome: heavy proteinuria, hypoalbuminaemia, generalised oedema, hyperlipidaemia.",
            examTrap: "Minimal Change Disease shows normal light microscopy — diagnosis requires electron microscopy!",
          },
          {
            label: "Immune-Complex Inflammation",
            keyMolecule: "Complement Activation · Endothelial Injury",
            mechanism:
              "Deposition of subepithelial/subendothelial immune complexes triggers neutrophil enzymes that physically tear the basement membrane.",
            clinicalLink: "Drives Nephritic Syndrome: dysmorphic RBCs, RBC casts, mild-to-moderate proteinuria, hypertension, oliguria.",
            examTrap: "RBC casts in urine microscopy are virtually diagnostic of glomerulonephritis.",
          },
          {
            label: "Secondary Complications",
            keyMolecule: "AT-III Loss vs Volume Overload",
            mechanism:
              "Nephrotic loss of antithrombin III & immunoglobulins triggers venous thrombosis (renal vein) and encapsulated infections; Nephritic sodium retention causes hypertensive encephalopathy.",
            clinicalLink: "Measure serum C3/C4: low in PSGN, MPGN, and lupus nephritis.",
            examTrap: "Renal vein thrombosis + nephrotic syndrome = suspect Membranous Nephropathy.",
          },
        ],
      },
      comparison: {
        title: "Nephrotic vs Nephritic Syndrome",
        leftLabel: "Nephrotic Syndrome",
        rightLabel: "Nephritic Syndrome",
        rows: [
          { criterion: "24-hr Urine Protein", left: "Massive (> 3.5 g/day)", right: "Mild–moderate (< 3.5 g/day)" },
          { criterion: "Haematuria & RBC casts", left: "Absent or minimal", right: "Prominent (cola-coloured urine)" },
          { criterion: "Hypertension / Azotaemia", left: "Usually absent early", right: "Common & prominent" },
          { criterion: "Classic Lipiduria", left: "Oval fat bodies, fatty casts", right: "Absent" },
        ],
      },
      mnemonics: [
        { label: "Nephrotic Quartet", cue: "P-H-O-H", detail: "Proteinuria (> 3.5 g), Hypoalbuminaemia, Oedema, Hyperlipidaemia." },
      ],
    },
  },
  {
    matchSlugs: ["aspirin-moa-pharmacological-actions-uses-doses-adr-d-i"],
    matchPattern: /\baspirin\b|salicylat/i,
    module: {
      id: "pharm-aspirin",
      subject: "pharmacology",
      pathway: {
        title: "Aspirin Dose–Effect Ladder",
        subtitle: "One irreversible COX acetylation creates four distinct clinical effects by dose",
        steps: [
          {
            label: "Low Dose (75–150 mg/day)",
            keyMolecule: "Platelet COX-1 → TXA₂ ↓",
            mechanism:
              "Irreversibly acetylates serine on platelet COX-1. Platelets lack nuclei so they cannot resynthesise COX-1 for their full 7–10 day lifespan — blocking aggregation.",
            clinicalLink: "Cornerstone secondary prevention in MI, ACS, and ischaemic stroke.",
            examTrap: "Endothelial cells DO have nuclei and rapidly regenerate PGI₂ (prostacyclin)!",
          },
          {
            label: "Moderate Dose (300–600 mg)",
            keyMolecule: "CNS PGE₂ ↓ (Analgesic / Antipyretic)",
            mechanism:
              "Lowers hypothalamic PGE₂ setpoint to reduce fever and attenuates peripheral nociceptor sensitisation for headache and mild pain.",
            clinicalLink: "Stop aspirin 7 days before elective surgery when bleeding risk matters.",
            examTrap: "Avoid in children with viral infections (influenza/varicella) due to Reye syndrome.",
          },
          {
            label: "High Dose (3–6 g/day)",
            keyMolecule: "Anti-Inflammatory (Zero-Order Kinetics)",
            mechanism:
              "Elimination shifts from first-order to saturable zero-order kinetics, raising half-life sharply while controlling acute rheumatic fever inflammation.",
            clinicalLink: "Early toxicity presents with tinnitus, vertigo, and respiratory alkalosis.",
            examTrap: "Mixed acid-base disorder in overdose: early respiratory alkalosis + late metabolic acidosis.",
          },
        ],
      },
      comparison: {
        title: "Aspirin vs Selective COX-2 Inhibitor (Celecoxib)",
        leftLabel: "Aspirin (Irreversible COX-1/2)",
        rightLabel: "COX-2 Selective (Celecoxib)",
        rows: [
          { criterion: "Antiplatelet effect", left: "Strong (irreversible TXA₂ ↓)", right: "None (may raise CV thrombosis)" },
          { criterion: "GI ulcer risk", left: "High (loss of PGE₂ mucosa guard)", right: "Lower" },
          { criterion: "Reversibility", left: "Irreversible (covalent)", right: "Reversible" },
          { criterion: "Renal / BP effect", left: "Sodium retention possible", right: "Sodium retention possible" },
        ],
      },
      mnemonics: [
        { label: "Salicylate Toxicity", cue: "Tinnitus First", detail: "Ringing in ears (salicylism) + hyperventilation + mixed resp alkalosis / met acidosis." },
      ],
    },
  },
  {
    matchSlugs: ["hmg-co-a-reductase-inhibitors-statins"],
    matchPattern: /\bstatin|hmg[- ]?coa|atorvastatin|rosuvastatin/i,
    module: {
      id: "pharm-statins",
      subject: "pharmacology",
      pathway: {
        title: "Statin LDL-Lowering Cascade",
        subtitle: "Blocking hepatic cholesterol synthesis actually pulls LDL out of the bloodstream",
        steps: [
          {
            label: "Competitive HMG-CoA Block",
            keyMolecule: "Mevalonate Synthesis ↓",
            mechanism:
              "Statins competitively inhibit the rate-limiting enzyme HMG-CoA reductase in hepatocytes, cutting endogenous cholesterol synthesis.",
            clinicalLink: "Cholesterol synthesis peaks at night — shorter-acting statins (simvastatin) are taken at bedtime.",
            examTrap: "Atorvastatin and rosuvastatin have long half-lives so they can be taken any time of day.",
          },
          {
            label: "LDL Receptor Upregulation",
            keyMolecule: "SREBP → Surface LDL-R ↑",
            mechanism:
              "Falling intracellular cholesterol activates SREBP transcription factors, dramatically increasing hepatocyte surface LDL receptors.",
            clinicalLink: "Accelerated hepatic clearance drops plasma LDL-C by 30–55%.",
            examTrap: "Statins also show plaque-stabilising pleiotropic effects (NO ↑, inflammation ↓).",
          },
          {
            label: "Monitoring & Key ADRs",
            keyMolecule: "LFTs · CK (Myopathy / Rhabdo)",
            mechanism:
              "Rare myotoxicity ranges from mild myalgia to rhabdomyolysis — sharply increased when combined with gemfibrozil or strong CYP3A4 inhibitors.",
            clinicalLink: "Co-administer with ezetimibe or PCSK9 inhibitors when high-intensity statin alone is insufficient.",
            examTrap: "Contraindicated in active liver disease and pregnancy.",
          },
        ],
      },
      comparison: {
        title: "Statins vs Fibrates (Fenofibrate)",
        leftLabel: "Statins (Atorvastatin)",
        rightLabel: "Fibrates (Fenofibrate)",
        rows: [
          { criterion: "Primary lipid lowered", left: "LDL-C (30–55% ↓)", right: "Triglycerides (35–50% ↓)" },
          { criterion: "Molecular mechanism", left: "HMG-CoA reductase inhibitor", right: "PPAR-α agonist → LPL ↑" },
          { criterion: "Key adverse risk", left: "Myopathy, transaminitis", right: "Gallstones, myopathy" },
          { criterion: "Mortality benefit", left: "Strong (MI & stroke ↓)", right: "Limited (mainly pancreatitis risk ↓)" },
        ],
      },
      mnemonics: [
        { label: "Nighttime Rule", cue: "Short = Sleep", detail: "Simvastatin/Lovastatin/Pravastatin at night; Atorvastatin/Rosuvastatin anytime." },
      ],
    },
  },
  {
    matchSlugs: ["acute-rheumatic-fever"],
    matchPattern: /rheumatic[- ]?fever|jones[- ]?criteria/i,
    module: {
      id: "micro-arf",
      subject: "microbiology",
      pathway: {
        title: "GAS Molecular Mimicry Pathway",
        subtitle: "How an untreated sore throat triggers autoimmune damage to heart valves and joints",
        steps: [
          {
            label: "Group A Strep Pharyngitis",
            keyMolecule: "S. pyogenes · M Protein",
            mechanism:
              "Untreated throat infection stimulates antibodies and T-cells against streptococcal M-protein virulence epitopes.",
            clinicalLink: "Classic latent window: 2–3 weeks after sore throat (skin impetigo rarely causes ARF).",
            examTrap: "ARF follows pharyngitis (not impetigo); PSGN can follow either throat or skin infection!",
          },
          {
            label: "Cross-Reactive Attack",
            keyMolecule: "Type II Hypersensitivity (Autoantibodies)",
            mechanism:
              "Anti-M-protein antibodies cross-react with cardiac myosin, mitral/aortic valve endothelium, synovial tissue, and basal ganglia.",
            clinicalLink: "Pathognomonic cardiac lesion: Aschoff bodies with Anitschkow (caterpillar) cells.",
            examTrap: "Mitral valve is most commonly involved (fish-mouth stenosis chronically).",
          },
          {
            label: "Revised Jones Diagnosis",
            keyMolecule: "Evidence of GAS + 2 Major (or 1 Major + 2 Minor)",
            mechanism:
              "Requires proof of preceding GAS (ASO titre / anti-DNase B / throat culture) alongside clinical Major & Minor criteria.",
            clinicalLink: "Primary prevention: treat GAS pharyngitis with penicillin within 9 days.",
            examTrap: "Jones major = J-O-N-E-S: Joints (migratory), ♥ Carditis, Nodules (subcutaneous), Erythema marginatum, Sydenham chorea.",
          },
        ],
      },
      comparison: {
        title: "Acute Rheumatic Fever vs PSGN",
        leftLabel: "Acute Rheumatic Fever",
        rightLabel: "Post-Strep Glomerulonephritis",
        rows: [
          { criterion: "Preceding infection", left: "Pharyngitis only", right: "Pharyngitis OR skin impetigo" },
          { criterion: "Latent period", left: "2–3 weeks", right: "1–3 weeks (throat) / 3–6 weeks (skin)" },
          { criterion: "Hypersensitivity type", left: "Type II (molecular mimicry)", right: "Type III (immune complex)" },
          { criterion: "Prevented by early antibiotics?", left: "Yes", right: "No" },
        ],
      },
      mnemonics: [
        { label: "Major Criteria", cue: "J-O-N-E-S", detail: "Joints (migratory polyarthritis), ♥ (Carditis), Nodules, Erythema marginatum, Sydenham chorea." },
      ],
    },
  },
];

export function getTopicStudioModule(
  subject: "pathology" | "pharmacology" | "microbiology",
  slug: string,
  title: string
): TopicStudioModule | null {
  const lowerSlug = slug.toLowerCase();
  const haystack = `${slug} ${title}`.toLowerCase();

  const exact = FLAGSHIP_MODULES.find(
    (rule) =>
      rule.module.subject === subject &&
      rule.matchSlugs.includes(lowerSlug)
  );
  if (exact) return exact.module;

  const byPattern = FLAGSHIP_MODULES.find(
    (rule) =>
      rule.module.subject === subject &&
      rule.matchPattern.test(haystack)
  );
  return byPattern ? byPattern.module : null;
}

/**
 * Fallback helper: parses the first Markdown table from lesson sections into an
 * interactive Comparison matrix when no bespoke comparison module exists yet.
 */
export function extractFirstMarkdownTable(
  sections: { heading: string; contentMd: string }[]
): { title: string; leftLabel: string; rightLabel: string; rows: ComparisonRow[] } | null {
  for (const sec of sections) {
    const lines = sec.contentMd.split(/\r?\n/);
    for (let i = 0; i < lines.length - 2; i++) {
      const header = lines[i].trim();
      const divider = lines[i + 1].trim();
      if (!header.startsWith("|") || !/^\|[\s:|-]+\|/.test(divider)) continue;

      const cols = header
        .split("|")
        .map((c) => c.trim())
        .filter(Boolean);
      if (cols.length < 3) continue;

      const rows: ComparisonRow[] = [];
      for (let j = i + 2; j < lines.length; j++) {
        const line = lines[j].trim();
        if (!line.startsWith("|")) break;
        const cells = line
          .split("|")
          .map((c) => c.trim().replace(/\*\*/g, ""))
          .filter(Boolean);
        if (cells.length >= 3) {
          rows.push({ criterion: cells[0], left: cells[1], right: cells[2] });
        }
      }
      if (rows.length >= 2) {
        return {
          title: sec.heading.replace(/^\d+\.\s*/, ""),
          leftLabel: cols[1].replace(/\*\*/g, ""),
          rightLabel: cols[2].replace(/\*\*/g, ""),
          rows,
        };
      }
    }
  }
  return null;
}
