import type { DeepTopicUpgrade } from "./deep-pathology-1";

export const DEEP_PATHOLOGY_BATCH2: DeepTopicUpgrade[] = [
  {
    slug: "sickle-cell-anemia",
    estimatedMinutes: 35,
    summary:
      "Complete 7-mark Haematology essay on Sickle Cell Anaemia (HbS): β-globin Glu6Val point mutation, polymerisation pathogenesis, acute/chronic complications, PBS & Hb electrophoresis diagnosis, and balanced polymorphism against P. falciparum.",
    sections: [
      {
        heading: "1. Definition, Genetics & Molecular Defect",
        contentMd:
          "**Sickle cell anaemia (SCA)** is an autosomal recessive hereditary haemolytic haemoglobinopathy caused by a **single point mutation** on the **β-globin gene (chromosome 11p)**: substitution of **adenine → thymine** in codon 6 (**GAG → GTG**), replacing hydrophilic **glutamic acid** with hydrophobic **valine** (**Glu6Val**) to form **Haemoglobin S (HbS, α₂βˢ₂)**.\n\n- **Homozygous (HbSS — Sickle Cell Disease):** Severe chronic haemolytic anaemia and vaso-occlusive crises.\n- **Heterozygous (HbAS — Sickle Cell Trait):** Usually asymptomatic (protects against severe ***Plasmodium falciparum*** malaria — *balanced polymorphism*); sickling occurs only under extreme hypoxia/dehydration (e.g., renal medullary infarction → painless haematuria, high-altitude aviation).\n- **Compensatory HbF:** High fetal haemoglobin (**HbF, α₂γ₂**) inhibits HbS polymerisation — hence **hydroxyurea** (raises HbF!) reduces painful crises markedly.",
      },
      {
        heading: "2. Pathogenesis — Deoxygenation, Polymerisation & Vaso-Occlusion",
        contentMd:
          "1. **HbS Polymerisation (Taut State):** On deoxygenation, hydrophobic **valine** on one βˢ chain inserts into a hydrophobic pocket on an adjacent β chain → HbS aggregates into rigid, elongated **tactoids / helical fibres** distorting the RBC into a **crescent/sickle shape**.\n2. **Precipitating Triggers:** **Hypoxia, acidosis (low pH shifts O₂ curve right), dehydration** (raises intracellular HbS concentration [MCHC]!), **cold/infection/fever**, and slow microvascular transit (spleen, bone marrow, renal medulla).\n3. **Reversible vs Irreversible Sickling:** Early cycles revert on oxygenation; repeated cycles permanently damage the RBC membrane (**Ca²⁺ influx, K⁺/water loss, dehydrated dense cells**) producing **irreversibly sickled cells (ISCs)**.\n4. **Two Parallel Disease Pathways:**\n   - **Chronic Haemolysis** (mainly *extravascular* in spleen/macrophages + minor *intravascular* component releasing free Hb that scavenges **NO** → pulmonary hypertension!).\n   - **Microvascular Vaso-Occlusion:** Rigid sickled cells + endothelial activation (**ICAM-1/VCAM-1/selectin** adhesion) plug capillaries → ischaemic necrosis, **severe bone pain crises**, and progressive organ infarction.",
      },
      {
        heading: "3. Clinical Features & Major Complications",
        contentMd:
          "- **Chronic Haemolytic Anaemia:** Pallor, mild jaundice, fatigue, pigmented **calcium bilirubinate gallstones** (cholelithiasis!), **aplastic crisis** (**Parvovirus B19** infects erythroid precursors — sudden reticulocytopenia!).\n- **Vaso-Occlusive (Painful) Crises:**\n  - **Hand-foot syndrome (dactylitis):** Often the **earliest sign in infants** (swollen painful digits).\n  - **Acute Chest Syndrome (leading cause of death in adults!):** Fever, chest pain, new pulmonary infiltrate, hypoxia.\n  - **Splenic Sequestration Crisis** (children): Sudden massive pooling → hypovolaemic shock.\n  - **Stroke, Priapism, Avascular Necrosis of femoral head**, painful **non-healing malleolar leg ulcers**.\n- **Autosplenectomy & Sepsis Risk:** Repeated splenic infarcts shrink the spleen into a tiny fibrotic nub (**functional asplenia**) → severe susceptibility to **encapsulated bacteria** (*Streptococcus pneumoniae*, *H. influenzae* type b, *Neisseria meningitidis*) and ***Salmonella* osteomyelitis**!",
      },
      {
        heading: "4. Laboratory Diagnosis",
        contentMd:
          "- **CBC & Reticulocytes:** Moderate–severe normocytic normochromic anaemia (Hb 6–9 g/dL), **high reticulocyte count (10–20%)** (drops sharply in Parvovirus B19 aplastic crisis!), ↑ indirect bilirubin, ↑ LDH, ↓ haptoglobin.\n- **Peripheral Blood Smear:** **Sickle cells (drepanocytes)**, **target cells**, polychromasia, **Howell-Jolly bodies** (nuclear remnants due to autosplenectomy!), nucleated RBCs.\n- **Sickling Test (Screening):** Add **2% sodium metabisulphite** (reducing agent) to blood under sealed coverslip → induces sickling within 15–30 min.\n- **Hb Solubility Test:** HbS precipitates in high-phosphate buffer with sodium dithionite (turbid solution — cannot distinguish HbSS from HbAS!).\n- **Confirmatory Test — Hb Electrophoresis / HPLC (Gold Standard):**\n  - **HbSS (Disease):** **HbS 80–95%**, **HbF 5–15%**, HbA₂ normal, **HbA = 0%**.\n  - **HbAS (Trait):** **HbA ~60%**, **HbS ~40%**.",
      },
      {
        heading: "5. Management Principles & 7-Mark Exam Blueprint",
        contentMd:
          "**Key Management Principles:** Hydration + O₂ + analgesia for acute crises; **Hydroxyurea** (raises HbF, reduces crises/ACS); pneumococcal/Hib/meningococcal vaccines + prophylactic penicillin in children; folic acid supplementation; **exchange transfusion** for stroke/ACS; curative **haematopoietic stem cell transplant** in selected severe cases.\n\n**7-Mark Exam Allocation:**\n- Definition + **Glu6Val (GAG→GTG) mutation** + balanced polymorphism (1.5 marks)\n- Deoxygenation → polymerisation → vaso-occlusion + haemolysis pathogenesis (1.5 marks)\n- Complications (**Acute Chest Syndrome, dactylitis, autosplenectomy, Salmonella osteomyelitis, Parvovirus B19 aplastic crisis**) (2 marks)\n- PBS (**sickle cells, target cells, Howell-Jolly bodies**) + Sickling test + **Hb Electrophoresis (HbSS vs HbAS)** (2 marks)",
      },
    ],
  },
];
