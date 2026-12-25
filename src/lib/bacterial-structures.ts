export type GramType = "positive" | "negative";

export type BacterialLayer = "envelope" | "appendages" | "internal";

export interface BacterialStructure {
  id: string;
  name: string;
  layer: BacterialLayer;
  color: string;
  role: string;
  composition: string;
  gramComparison: {
    positive: string;
    negative: string;
  };
  clinicalPearl: string;
}

export const BACTERIAL_STRUCTURES: BacterialStructure[] = [
  {
    id: "capsule",
    name: "Capsule (Glycocalyx)",
    layer: "envelope",
    color: "#38bdf8",
    role: "Outer gelatinous layer that prevents phagocytosis and assists tissue adherence / biofilm formation.",
    composition: "Usually polysaccharide (exception: Bacillus anthracis has a polypeptide poly-D-glutamate capsule).",
    gramComparison: {
      positive: "Found in Streptococcus pneumoniae, Bacillus anthracis, and Streptococcus pyogenes (hyaluronic acid).",
      negative: "Found in Klebsiella pneumoniae, Haemophilus influenzae type b, and Neisseria meningitidis.",
    },
    clinicalPearl: "Basis for conjugate vaccines (PCV, Hib, MenACWY) and Quellung reaction / India ink halo demonstration.",
  },
  {
    id: "outer-membrane",
    name: "Outer Membrane (LPS)",
    layer: "envelope",
    color: "#ec4899",
    role: "Permeability barrier containing lipopolysaccharide (LPS) endotoxin and porin channels for small hydrophilic solutes.",
    composition: "Asymmetric lipid bilayer with Lipid A (endotoxin), core polysaccharide, and O-antigen.",
    gramComparison: {
      positive: "Absent — Gram-positive bacteria rely on a thick peptidoglycan layer and teichoic acids instead.",
      negative: "Present — Lipid A triggers TLR4-mediated fever, hypotension, and septic shock upon lysis.",
    },
    clinicalPearl: "Porin loss or alteration contributes to carbapenem and beta-lactam resistance in Pseudomonas and Enterobacterales.",
  },
  {
    id: "cell-wall",
    name: "Peptidoglycan Cell Wall",
    layer: "envelope",
    color: "#7c3aed",
    role: "Provides structural rigidity, determines bacterial shape, and resists osmotic lysis.",
    composition: "Cross-linked NAG (N-acetylglucosamine) and NAM (N-acetylmuramic acid) chains via peptide bridges.",
    gramComparison: {
      positive: "Thick (20–80 nm) multi-layered mesh with teichoic & lipoteichoic acids; retains crystal violet-iodine complex (purple).",
      negative: "Thin (2–7 nm) layer in periplasmic space; decolorizes easily and takes up safranin counterstain (pink/red).",
    },
    clinicalPearl: "Primary target of beta-lactams (penicillins, cephalosporins, carbapenems), vancomycin, and lysozyme.",
  },
  {
    id: "plasma-membrane",
    name: "Cytoplasmic (Plasma) Membrane",
    layer: "envelope",
    color: "#f59e0b",
    role: "Selective barrier, site of oxidative phosphorylation (ETC), ATP synthesis, and cell-wall precursor transport.",
    composition: "Phospholipid bilayer lacking sterols (exception: Mycoplasma incorporates host sterols).",
    gramComparison: {
      positive: "Directly underlies the thick peptidoglycan wall; anchors lipoteichoic acid.",
      negative: "Forms the inner membrane bounding the periplasmic space (which holds beta-lactamases).",
    },
    clinicalPearl: "Target of daptomycin (Gram+ depolarization) and polymyxins / colistin (disrupts Gram- membranes).",
  },
  {
    id: "nucleoid",
    name: "Nucleoid (Chromosomal DNA)",
    layer: "internal",
    color: "#0d9488",
    role: "Stores essential bacterial genetic information for replication, transcription, and survival.",
    composition: "Single, circular, supercoiled double-stranded DNA lacking a nuclear membrane or histones.",
    gramComparison: {
      positive: "No nuclear envelope; supercoiling maintained by DNA gyrase and topoisomerase IV.",
      negative: "Same prokaryotic organization; resides freely within the cytoplasm.",
    },
    clinicalPearl: "Fluoroquinolones inhibit DNA gyrase / topoisomerase IV; rifampicin inhibits bacterial RNA polymerase.",
  },
  {
    id: "ribosomes",
    name: "70S Ribosomes",
    layer: "internal",
    color: "#1e3a5f",
    role: "Site of bacterial protein synthesis (distinct from eukaryotic 80S ribosomes).",
    composition: "Composed of a 30S small subunit and a 50S large subunit (rRNA + ribosomal proteins).",
    gramComparison: {
      positive: "Abundant throughout the cytoplasm in both Gram-positive and Gram-negative bacteria.",
      negative: "Structurally identical 70S target; intracellular access depends on outer-membrane permeability.",
    },
    clinicalPearl: "30S targets: aminoglycosides, tetracyclines. 50S targets: macrolides, chloramphenicol, clindamycin, linezolid.",
  },
  {
    id: "plasmid",
    name: "Plasmid (Extrachromosomal DNA)",
    layer: "internal",
    color: "#06b6d4",
    role: "Carries accessory genes such as antimicrobial resistance (R-plasmids), toxins, and conjugation factors.",
    composition: "Small, circular, autonomously replicating double-stranded DNA molecules.",
    gramComparison: {
      positive: "Mediates resistance (e.g., penicillinase in Staphylococcus aureus) and toxin production.",
      negative: "Frequently spreads ESBL, carbapenemase (NDM-1), and aminoglycoside resistance via conjugation.",
    },
    clinicalPearl: "Horizontal transfer via conjugation, transformation, or transduction accelerates hospital-acquired resistance.",
  },
  {
    id: "flagellum",
    name: "Flagellum (Motility Organelle)",
    layer: "appendages",
    color: "#14b8a6",
    role: "Provides directed motility (chemotaxis) toward nutrients or away from host defences.",
    composition: "Filament (flagellin protein — H antigen), hook, and basal body motor driven by proton motive force.",
    gramComparison: {
      positive: "Basal body has 2 rings (S and M) anchored in the cytoplasmic membrane and thick cell wall.",
      negative: "Basal body has 4 rings (L, P, S, M) spanning outer membrane, peptidoglycan, and inner membrane.",
    },
    clinicalPearl: "H antigen is essential for serotyping (e.g., Salmonella Typhi, E. coli O157:H7) and motility tests (hanging drop).",
  },
  {
    id: "pili",
    name: "Pili / Fimbriae",
    layer: "appendages",
    color: "#64748b",
    role: "Ordinary fimbriae mediate mucosal adherence; sex pili transfer plasmid DNA during bacterial conjugation.",
    composition: "Short, rigid, hair-like proteinaceous appendages made of pilin subunits.",
    gramComparison: {
      positive: "Some Gram+ cocci (e.g., Streptococcus, Enterococcus) express thinner, covalently linked pili.",
      negative: "Classic adherence factor in UPEC (P-fimbriae), Neisseria gonorrhoeae (antigenic variation), and ETEC.",
    },
    clinicalPearl: "Major virulence determinant in UTIs — prevents mechanical flushing of uropathogens from urothelium.",
  },
];

export const LAYER_LABELS: Record<BacterialLayer, string> = {
  envelope: "Cell Envelope",
  appendages: "Flagella & Pili",
  internal: "Internal Structures",
};
