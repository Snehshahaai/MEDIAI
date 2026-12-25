export interface StudioLinkItem {
  label: string;
  subtitle: string;
  href: string;
  kind: "3D Model" | "Simulator" | "Virtual Lab" | "Clinical Case";
}

/**
 * Maps MBBS Second-Year lessons deterministically to their matching 3D viewers,
 * simulators, and virtual lab benches — turning isolated tools into one study loop.
 */
export function getInteractiveLinksForTopic(
  subjectSlug: "pathology" | "pharmacology" | "microbiology",
  topicSlug: string,
  title: string
): StudioLinkItem[] {
  const hay = `${topicSlug} ${title}`.toLowerCase();
  const links: StudioLinkItem[] = [];
  const seen = new Set<string>();

  const add = (item: StudioLinkItem) => {
    if (seen.has(item.href)) return;
    seen.add(item.href);
    links.push(item);
  };

  // ── 3D Bacterial Cell Explorer (Microbiology) ──
  if (
    subjectSlug === "microbiology" &&
    /(cell wall|structure|morphology|capsule|flagel|pili|fimbria|spore|gram|staph|strep|pneumo|neisseria|bacillus|clostridium|salmonella|enteric|e\. coli|shigella|vibrio|pseudomonas|corynebact)/i.test(
      hay
    )
  ) {
    add({
      label: "3D Bacterial Cell Explorer",
      subtitle: "Compare Gram+ vs Gram− envelopes, pili, plasmids & flagellum",
      href: "/interactive?tool=cell3d",
      kind: "3D Model",
    });
  }

  // ── Gram Stain Lab (Microbiology) ──
  if (
    subjectSlug === "microbiology" &&
    /(gram|staph|strep|pneumo|neisseria|corynebact|clostridium|salmonella|enteric|shigella|vibrio|stain)/i.test(
      hay
    )
  ) {
    add({
      label: "Gram Staining Virtual Lab",
      subtitle: "Step through crystal violet → iodine → decolorizer → safranin",
      href: "/interactive?tool=gram",
      kind: "Simulator",
    });
  }

  // ── Acid-Fast / ZN Stain (Microbiology & Pathology TB) ──
  if (/(tubercul|mycobacter|lepros|leprae|acid[- ]fast|zn stain|ziehl)/i.test(hay)) {
    add({
      label: "Acid-Fast (Ziehl-Neelsen) Lab",
      subtitle: "Simulate hot carbol fuchsin & acid-alcohol decolorization",
      href: "/interactive?tool=afb",
      kind: "Simulator",
    });
  }

  // ── AST / Antimicrobial Susceptibility ──
  if (/(antimicrobial|antibiotic|resistance|susceptib|kirby|mrsa|esbl|carbapenem|penicillin|cephalosporin)/i.test(hay)) {
    add({
      label: "Kirby-Bauer AST Lab Bench",
      subtitle: "Interpret zone diameters & antimicrobial susceptibility",
      href: "/practicals?lab=ast",
      kind: "Virtual Lab",
    });
  }

  // ── 3D RBC & Anaemia Morphology (Pathology / Haematology) ──
  if (
    /(anaemi|anemi|iron deficien|megaloblast|sickle|thalassaem|thalassem|spherocyt|rbc|erythrocy|haemolyt|hemolyt|blood smear|indices|mcv|b12|folate)/i.test(
      hay
    )
  ) {
    add({
      label: "3D RBC & Anaemia Morphology",
      subtitle: "Inspect biconcave, hypochromic, target, spherocyte & sickle 3D profiles",
      href: "/interactive?tool=rbc3d",
      kind: "3D Model",
    });
    add({
      label: "Anaemia & RBC Indices Lab",
      subtitle: "Interactive MCV, MCH, MCHC, RDW & smear workbench",
      href: "/practicals?lab=anaemia",
      kind: "Virtual Lab",
    });
  }

  // ── Cell Injury, Necrosis, Apoptosis, Inflammation, Shock (Pathology) ──
  if (/(cell injur|necros|apoptos|gangrene|atrophy|hypertrophy|hyperplas|metaplas|inflammat|shock|free radical|fatty change)/i.test(hay)) {
    add({
      label: "Cell Injury & Death Explorer",
      subtitle: "Compare reversible vs irreversible injury, necrosis & apoptosis",
      href: "/interactive?tool=cell",
      kind: "Simulator",
    });
  }

  // ── 3D GPCR & Drug Binding (Pharmacology) ──
  if (
    subjectSlug === "pharmacology" &&
    /(receptor|gpcr|agonist|antagonist|allosteric|adrenerg|cholinerg|muscarin|beta[- ]?blocker|alpha[- ]?blocker|atropine|propranolol|salbutamol|opioid|morphine|naloxone|h2|histamin|losartan|angiotensin|pharmacodynam)/i.test(
      hay
    )
  ) {
    add({
      label: "3D GPCR & Drug Binding Explorer",
      subtitle: "Watch TM6 swing, GDP→GTP exchange & Gα dissociation",
      href: "/interactive?tool=gpcr3d",
      kind: "3D Model",
    });
  }

  // ── Dose-Response Curve (Pharmacology) ──
  if (
    subjectSlug === "pharmacology" &&
    /(dose[- ]?response|potenc|efficac|agonist|antagonist|therapeutic index|receptor|blocker|pharmacodynam|ec50|emax)/i.test(
      hay
    )
  ) {
    add({
      label: "Log Dose-Response Simulator",
      subtitle: "Shift EC₅₀ & Emax with competitive vs non-competitive drugs",
      href: "/interactive?tool=drc",
      kind: "Simulator",
    });
  }

  // ── PK Curve Simulator (Pharmacology) ──
  if (
    subjectSlug === "pharmacology" &&
    /(pharmacokinet|absorption|distribution|metabolism|excretion|bioavail|half[- ]?life|clearance|volume of distribution|loading dose|maintenance|first[- ]?pass|protein binding|zero order|first order)/i.test(
      hay
    )
  ) {
    add({
      label: "Pharmacokinetics (PK) Simulator",
      subtitle: "Model Vd, CL, t½, loading & maintenance concentration curves",
      href: "/interactive?tool=pk",
      kind: "Simulator",
    });
  }

  // ── Prescription Writing Lab (Pharmacology drugs) ──
  if (subjectSlug === "pharmacology" && /(prescript|rational|ace inhibitor|hypertens|diabetes|insulin|asthma|tubercular|angina|heart failure|diuretic|ulcer|ppi|nsaid)/i.test(hay)) {
    add({
      label: "Prescription Writing Lab",
      subtitle: "Practice complete educational prescriptions with generic drugs",
      href: "/practicals?lab=rx",
      kind: "Virtual Lab",
    });
  }

  // ── Clinical Cases cross-links ──
  if (/(iron deficien|myocardial|infarction|angina|hypertens|ace inhibitor|tubercul|malaria|enteric|typhoid|hiv|asthma|diabetes|pneumon|meningit|leukaem)/i.test(hay)) {
    add({
      label: "Clinical Case Study Centre",
      subtitle: "Apply this topic inside an 8-step cross-subject patient case",
      href: "/clinical-cases",
      kind: "Clinical Case",
    });
  }

  return links.slice(0, 4);
}
