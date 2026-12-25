export type RbcMorphologyId =
  | "normal"
  | "ida"
  | "megaloblastic"
  | "sickle"
  | "spherocyte"
  | "target";

export interface RbcMorphology {
  id: RbcMorphologyId;
  name: string;
  smearTerm: string;
  color: string;
  accentColor: string;
  diameterUm: string;
  typicalIndices: {
    mcv: string;
    mch: string;
    mchc: string;
    rdw: string;
  };
  shapeMechanism: string;
  smearFeatures: string;
  majorCauses: string[];
  impPearl: string;
}

/**
 * Schematic Haematology reference profiles for MBBS Second-Year Pathology education.
 * Values represent typical textbook ranges (not individual patient lab results).
 */
export const RBC_MORPHOLOGIES: RbcMorphology[] = [
  {
    id: "normal",
    name: "Normal Erythrocyte",
    smearTerm: "Normocytic Normochromic Discocyte",
    color: "#dc2626",
    accentColor: "#ef4444",
    diameterUm: "7.0 – 7.5 µm",
    typicalIndices: {
      mcv: "80 – 100 fL",
      mch: "27 – 32 pg",
      mchc: "32 – 36 g/dL",
      rdw: "11.5 – 14.5%",
    },
    shapeMechanism:
      "Flexible biconcave disc maintained by spectrin-ankyrin-band 3 cytoskeleton. Maximizes surface-area-to-volume (SA:V) ratio for rapid O₂/CO₂ diffusion and capillary deformability.",
    smearFeatures:
      "Uniform round red cells approximating the diameter of a small lymphocyte nucleus, with central pallor spanning ~1/3 of cell diameter.",
    majorCauses: ["Healthy steady state", "Acute blood loss (early phase)", "Early anaemia of chronic disease"],
    impPearl:
      "Cutaway profile clearly explains central pallor: haemoglobin sits thickest in the outer torus and thinnest at the dimpled center.",
  },
  {
    id: "ida",
    name: "Iron Deficiency Anaemia",
    smearTerm: "Microcytic Hypochromic RBC",
    color: "#f87171",
    accentColor: "#fb7185",
    diameterUm: "< 6.5 µm",
    typicalIndices: {
      mcv: "< 80 fL",
      mch: "< 27 pg",
      mchc: "< 32 g/dL",
      rdw: "↑ > 15% (anisocytosis)",
    },
    shapeMechanism:
      "Impaired haem synthesis lowers intracellular haemoglobin content, allowing an extra mitotic division (smaller cell) and collapsing the cell center into a very thin rim.",
    smearFeatures:
      "Small pale erythrocytes with expanded central pallor (> 1/3, often > 1/2 diameter), anisopoikilocytosis, and occasional pencil/cigar cells.",
    majorCauses: ["Chronic GI or menstrual blood loss", "Nutritional deficiency / malabsorption", "Hookworm infestation", "Increased demand (pregnancy)"],
    impPearl:
      "Key exam differentiator vs Thalassaemia trait: IDA shows elevated RDW, low serum ferritin, high TIBC, and Mentzer index (MCV/RBC) usually > 13.",
  },
  {
    id: "megaloblastic",
    name: "Megaloblastic Anaemia",
    smearTerm: "Macro-ovalocyte",
    color: "#b91c1c",
    accentColor: "#dc2626",
    diameterUm: "8.5 – 11 µm",
    typicalIndices: {
      mcv: "> 100 fL (often > 110)",
      mch: "↑ (> 32 pg)",
      mchc: "Normal (32 – 36 g/dL)",
      rdw: "↑ > 15%",
    },
    shapeMechanism:
      "Vitamin B12 or folate deficiency impairs DNA synthesis while RNA/cytoplasmic protein synthesis proceeds normally — nuclear-cytoplasmic asynchrony produces large, oval erythrocytes.",
    smearFeatures:
      "Large oval macrocytes (macro-ovalocytes) lacking pronounced central pallor, accompanied by hypersegmented neutrophils (> 5 lobes).",
    majorCauses: ["Vitamin B12 deficiency (pernicious anaemia, strict vegan diet)", "Folate deficiency (diet, pregnancy, methotrexate)", "Ileal resection / Diphyllobothrium latum"],
    impPearl:
      "MCHC remains normal despite increased MCV because haemoglobin concentration per unit volume is unchanged.",
  },
  {
    id: "sickle",
    name: "Sickle Cell Anaemia",
    smearTerm: "Drepanocyte (Sickle Cell)",
    color: "#991b1b",
    accentColor: "#b91c1c",
    diameterUm: "10 – 14 µm (elongated)",
    typicalIndices: {
      mcv: "Usually 80 – 100 fL",
      mch: "Normal",
      mchc: "Normal to slightly ↑",
      rdw: "↑ (polychromasia/poikilocytosis)",
    },
    shapeMechanism:
      "Point mutation in β-globin (GAG → GTG; Glu6Val) forms HbS. Upon deoxygenation, HbS polymerizes into rigid helical tactoid fibers that distort the flexible disc into a brittle crescent.",
    smearFeatures:
      "Pointed crescent/boat-shaped rigid cells, target cells, Howell-Jolly bodies (functional asplenia), and polychromasia from reticulocytosis.",
    majorCauses: ["Homozygous HbSS disease", "HbSC disease / HbS-β-thalassaemia (milder variants)"],
    impPearl:
      "Repeated sickling-unsickling cycles damage the membrane → irreversibly sickled cells (ISCs) causing vaso-occlusive crises and autosplenectomy.",
  },
  {
    id: "spherocyte",
    name: "Hereditary Spherocytosis",
    smearTerm: "Microspherocyte",
    color: "#9f1239",
    accentColor: "#be123c",
    diameterUm: "5.5 – 6.5 µm",
    typicalIndices: {
      mcv: "Normal to slightly ↓",
      mch: "Normal",
      mchc: "↑ (> 36 g/dL) — Classic!",
      rdw: "↑",
    },
    shapeMechanism:
      "Mutations in ankyrin, band 3, or spectrin destabilize vertical membrane-cytoskeleton tethering. Microvesicle shedding loses membrane surface faster than volume, forcing a sphere.",
    smearFeatures:
      "Small, densely stained spherical cells with COMPLETE loss of central pallor. Cannot deform through splenic cords → extravascular haemolysis.",
    majorCauses: ["Hereditary spherocytosis (autosomal dominant)", "Autoimmune haemolytic anaemia (warm AIHA)", "Clostridial sepsis / severe burns (rare)"],
    impPearl:
      "Elevated MCHC + increased osmotic fragility test + NEGATIVE direct Coombs test distinguishes HS from warm AIHA (positive Coombs).",
  },
  {
    id: "target",
    name: "Thalassaemia / Target Cell",
    smearTerm: "Codocyte (Mexican Hat / Bull's-Eye)",
    color: "#e11d48",
    accentColor: "#f43f5e",
    diameterUm: "7.0 – 8.0 µm",
    typicalIndices: {
      mcv: "↓ (< 75 fL in Thal trait)",
      mch: "↓",
      mchc: "↓ to Normal",
      rdw: "Normal (Thal trait) / ↑ (IDA)",
    },
    shapeMechanism:
      "Excess surface membrane relative to intracellular haemoglobin content causes redundant membrane to buckle upward in the cell center, creating a central dome (bull's-eye).",
    smearFeatures:
      "Concentric dark rim, pale intermediate zone, and dark central haemoglobin island ('target' or 'bell' profile in 3D cutaway).",
    majorCauses: ["Thalassaemia (α/β)", "Obstructive liver disease (cholestasis)", "Post-splenectomy / hyposplenism", "HbC / HbS disease"],
    impPearl:
      "Mnemonic: 'HALT' — Haemoglobinopathies (HbC/S/Thal), Asplenia, Liver disease, Thalassaemia.",
  },
];
