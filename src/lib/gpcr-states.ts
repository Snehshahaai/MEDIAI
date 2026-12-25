export type LigandMode =
  | "basal"
  | "full_agonist"
  | "partial_agonist"
  | "antagonist"
  | "allosteric";

export type GpcrLayer = "membrane" | "receptor" | "gprotein";

export interface LigandStateInfo {
  id: LigandMode;
  label: string;
  badgeText: string;
  badgeColor: string;
  efficacyLabel: string;
  affinityNote: string;
  prototypicalExamples: string[];
  conformationalEffect: string;
  signalingOutcome: string;
  drcEffect: string;
  impPearl: string;
}

export interface GpcrPartInfo {
  id: string;
  name: string;
  layer: GpcrLayer;
  color: string;
  role: string;
  pharmaRelevance: string;
}

export const LIGAND_STATES: LigandStateInfo[] = [
  {
    id: "basal",
    label: "Basal (Unbound)",
    badgeText: "Inactive R State",
    badgeColor: "#64748b",
    efficacyLabel: "Constitutive (~0–10%)",
    affinityNote: "Orthosteric binding pocket empty",
    prototypicalExamples: ["Unoccupied β₁ / β₂ adrenoceptor", "Unoccupied M₂ / M₃ muscarinic receptor"],
    conformationalEffect:
      "TM6 remains tucked inward, keeping the intracellular G-protein docking cleft closed. Heterotrimeric Gαβγ sits docked with GDP bound to Gα.",
    signalingOutcome: "Minimal basal second-messenger generation (cAMP / IP₃–DAG).",
    drcEffect: "Baseline response prior to drug addition (left-most flat tail of curve).",
    impPearl: "Many receptors show low constitutive activity — inverse agonists stabilize the inactive R state to push signaling even below basal.",
  },
  {
    id: "full_agonist",
    label: "Full Agonist",
    badgeText: "Active R* State",
    badgeColor: "#0d9488",
    efficacyLabel: "Maximal (Emax = 100%)",
    affinityNote: "High affinity + High intrinsic activity (α = 1)",
    prototypicalExamples: ["Isoproterenol (β₁/β₂)", "Salbutamol (β₂)", "Acetylcholine (muscarinic)", "Morphine (µ-opioid)"],
    conformationalEffect:
      "Agonist locks into the orthosteric pocket, triggering an outward swing of TM6. Gα releases GDP, binds cytosolic GTP, and dissociates from Gβγ.",
    signalingOutcome: "Gα–GTP activates the effector enzyme (e.g., Gs → Adenylyl Cyclase → ↑cAMP → bronchodilation / ↑HR).",
    drcEffect: "Reaches the full maximal height (Emax) of the log dose-response curve.",
    impPearl: "Potency (EC₅₀) reflects affinity + efficiency, whereas Efficacy (Emax) reflects intrinsic activity — clinically, efficacy matters most for peak therapeutic effect.",
  },
  {
    id: "partial_agonist",
    label: "Partial Agonist",
    badgeText: "Submaximal R*",
    badgeColor: "#d97706",
    efficacyLabel: "Submaximal (0 < α < 1)",
    affinityNote: "High affinity + Reduced intrinsic activity",
    prototypicalExamples: ["Pindolol / Acebutolol (β-blockers with ISA)", "Buprenorphine (µ-opioid)", "Aripiprazole (D₂)"],
    conformationalEffect:
      "Occupies the same orthosteric pocket but induces only a partial outward shift of TM6, producing incomplete GDP→GTP exchange and partial Gα–GTP dissociation.",
    signalingOutcome: "Produces a submaximal effector response even at 100% receptor occupancy.",
    drcEffect: "Lower Emax ceiling than a full agonist; acts as a competitive antagonist when co-administered with a full agonist.",
    impPearl: "High-yield viva point: Partial agonists produce a ceiling effect (e.g., reduced respiratory depression ceiling with buprenorphine).",
  },
  {
    id: "antagonist",
    label: "Competitive Antagonist",
    badgeText: "Blocked Pocket",
    badgeColor: "#e11d48",
    efficacyLabel: "None (α = 0)",
    affinityNote: "Affinity present + Zero intrinsic activity",
    prototypicalExamples: ["Propranolol / Metoprolol (β)", "Atropine (M)", "Losartan (AT₁)", "Naloxone (µ-opioid)"],
    conformationalEffect:
      "Occupies the orthosteric pocket sterically without swinging TM6 outward. Gα retains GDP and stays coupled to Gβγ.",
    signalingOutcome: "Prevents endogenous ligand / agonist binding; blocks downstream second-messenger cascade.",
    drcEffect: "Reversible competitive antagonists shift the agonist DRC parallel to the RIGHT (↑EC₅₀, same Emax).",
    impPearl: "Surmountable by increasing agonist concentration (unlike irreversible / non-competitive antagonists, which depress Emax).",
  },
  {
    id: "allosteric",
    label: "Allosteric Modulator (PAM)",
    badgeText: "Dual-Site Active",
    badgeColor: "#6366f1",
    efficacyLabel: "Enhanced (↑ Affinity / Emax)",
    affinityNote: "Binds distinct allosteric pocket alongside orthosteric agonist",
    prototypicalExamples: ["Cinacalcet (CaSR PAM)", "Maraviroc (CCR5 NAM — opposite concept)", "Benzodiazepines (classic allosteric concept at GABAₐ Cl⁻ channel)"],
    conformationalEffect:
      "A positive allosteric modulator (violet) binds a side pocket distinct from the orthosteric site, stabilizing the open active TM6 conformation together with the agonist.",
    signalingOutcome: "Amplifies endogenous agonist signaling while preserving physiological spatial/temporal control.",
    drcEffect: "Shifts the agonist log DRC to the LEFT (lower EC₅₀ = higher apparent potency) and may modestly boost signaling.",
    impPearl: "Note: Benzodiazepines act on the ionotropic GABAₐ channel (not a GPCR), but are the textbook MBBS example explaining positive allosteric modulation.",
  },
];

export const GPCR_PARTS: GpcrPartInfo[] = [
  {
    id: "receptor",
    name: "7-TM GPCR Bundle (TM1–TM7)",
    layer: "receptor",
    color: "#1e3a5f",
    role: "Serpentine receptor with 7 hydrophobic α-helices spanning the membrane. Extracellular loops + pocket bind ligand; TM6 pivots outward to transmit signal.",
    pharmaRelevance: "Largest drug-target family (~35% of approved medicines target GPCRs, including β-blockers, ACE/AT₁ blockers, opioids, and antihistamines).",
  },
  {
    id: "ligand",
    name: "Orthosteric Ligand",
    layer: "receptor",
    color: "#0d9488",
    role: "Drug or endogenous messenger (e.g., adrenaline, acetylcholine) binding the primary extracellular/transmembrane pocket.",
    pharmaRelevance: "Chemical structure determines both affinity (docking fit) and intrinsic activity (ability to pivot TM6).",
  },
  {
    id: "allosteric-ligand",
    name: "Allosteric Modulator",
    layer: "receptor",
    color: "#6366f1",
    role: "Binds a topographically distinct regulatory pocket to stabilize active (PAM) or inactive (NAM) receptor states.",
    pharmaRelevance: "Cannot be directly displaced by orthosteric agonists; exhibits a physiological ceiling effect.",
  },
  {
    id: "galpha",
    name: "Gα Subunit + GDP/GTP",
    layer: "gprotein",
    color: "#f59e0b",
    role: "Molecular switch of the heterotrimeric G-protein. Inactive when bound to GDP; active after GDP→GTP exchange upon receptor activation.",
    pharmaRelevance: "Classifies GPCR families: Gs (↑cAMP), Gi (↓cAMP), and Gq (↑IP₃/DAG → ↑Ca²⁺).",
  },
  {
    id: "gbg",
    name: "Gβγ Dimer",
    layer: "gprotein",
    color: "#ec4899",
    role: "Anchors Gα at the inner leaflet in the resting state; once freed, can independently modulate K⁺ channels, Ca²⁺ channels, and kinases.",
    pharmaRelevance: "Contributes to rapid vagal bradycardia (M₂ receptor Gβγ opens GIRK K⁺ channels in SA node).",
  },
  {
    id: "effector",
    name: "Effector Enzyme (AC / PLCβ)",
    layer: "gprotein",
    color: "#10b981",
    role: "Membrane-associated enzyme activated by free Gα–GTP to generate second messengers (cAMP or IP₃/DAG).",
    pharmaRelevance: "Signal amplification step — one activated GPCR generates hundreds of second-messenger molecules.",
  },
  {
    id: "membrane",
    name: "Phospholipid Bilayer",
    layer: "membrane",
    color: "#64748b",
    role: "Amphipathic barrier (polar hydrophilic heads facing out/in; hydrophobic fatty-acyl tails inside) housing transmembrane receptors.",
    pharmaRelevance: "Lipid-soluble drugs traverse membranes readily; polar charged ligands act chiefly on cell-surface receptors like GPCRs.",
  },
];

export const GPCR_LAYER_LABELS: Record<GpcrLayer, string> = {
  membrane: "Lipid Bilayer",
  receptor: "7-TM Receptor",
  gprotein: "G-Protein & Effector",
};
