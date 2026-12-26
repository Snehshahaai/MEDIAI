import type { Phase3LessonSeed } from "./types";

function makePath(
  topicSlug: string,
  summary: string,
  estimatedMinutes: number,
  sections: { key: string; heading: string; md: string }[],
  mcq1: { stem: string; explanation: string; options: [string, string, string, string]; correctIdx: 0 | 1 | 2 | 3 },
  mcq2: { stem: string; explanation: string; options: [string, string, string, string]; correctIdx: 0 | 1 | 2 | 3 },
  saqStem: string,
  saqOutline: string,
  flashcards: [string, string][]
): Phase3LessonSeed {
  const labels = ["A", "B", "C", "D"] as const;
  return {
    subject: "PATHOLOGY",
    topicSlug,
    summary,
    estimatedMinutes,
    sections: sections.map((s) => ({ sectionKey: s.key, heading: s.heading, contentMd: s.md })),
    mcqs: [
      {
        stem: mcq1.stem,
        difficulty: "FOUNDATION",
        explanation: mcq1.explanation,
        options: mcq1.options.map((text, idx) => ({
          label: labels[idx],
          text,
          isCorrect: idx === mcq1.correctIdx,
          explanation: idx === mcq1.correctIdx ? mcq1.explanation : "Incorrect — review the concept summary above.",
        })),
      },
      {
        stem: mcq2.stem,
        difficulty: "INTERMEDIATE",
        explanation: mcq2.explanation,
        options: mcq2.options.map((text, idx) => ({
          label: labels[idx],
          text,
          isCorrect: idx === mcq2.correctIdx,
          explanation: idx === mcq2.correctIdx ? mcq2.explanation : "Incorrect — compare with high-yield exam criteria.",
        })),
      },
    ],
    saq: { stem: saqStem, modelAnswerOutline: saqOutline, marks: 5 },
    flashcards: flashcards.map(([front, back]) => ({ front, back })),
  };
}

export const ALL_2STAR_PATH_B: Phase3LessonSeed[] = [
  makePath(
    "klinefelter-1-down-3-turner-syndrome",
    "High-yield chromosomal disorders: Down syndrome (trisomy 21), Klinefelter syndrome (47,XXY male hypogonadism), and Turner syndrome (45,X female ovarian dysgenesis).",
    15,
    [
      {
        key: "comparison",
        heading: "Side-by-Side Comparison",
        md: "| Syndrome | Karyotype | Classic Clinical Features | Key Associations |\n|---|---|---|---|\n| **Down Syndrome** | **47,XX/XY,+21** (~95% meiotic nondisjunction; 4% translocation; 1% mosaic) | Flat facial profile, upslanting palpebral fissures, epicanthal folds, **simian crease**, sandal gap, hypotonia, intellectual disability | **Endocardial cushion defect (AVSD)**, duodenal atresia, **ALL/AML-M7**, early **Alzheimer disease (APP on chr 21)**, Hirschsprung |\n| **Klinefelter Syndrome** | **47,XXY** (most common male sex-chromosome anomaly) | Tall eunuchoid habitus, small firm **hyalinised testes**, **gynaecomastia**, sparse body hair, infertility; **Barr body+** | **↓Testosterone, ↑↑FSH & LH**, ↑risk of male breast cancer & SLE |\n| **Turner Syndrome** | **45,X** (monosomy X; Barr body−) | Short stature, **webbed neck (cystic hygroma)**, broad **'shield' chest**, wide-spaced nipples, cubitus valgus, **streak ovaries** | **Coarctation of aorta**, bicuspid aortic valve, **primary amenorrhoea**, horseshoe kidney, ↑FSH/LH |",
      },
    ],
    {
      stem: "Which congenital heart defect is most classically associated with Down syndrome (trisomy 21)?",
      explanation: "Atrioventricular septal defect (endocardial cushion defect) is the classic cardiac malformation in Down syndrome.",
      options: ["Coarctation of aorta", "Endocardial cushion defect (AVSD)", "Transposition of great arteries", "Ebstein anomaly"],
      correctIdx: 1,
    },
    {
      stem: "A phenotypic male with tall eunuchoid stature, gynaecomastia, small firm testes, and elevated FSH/LH is Barr-body positive. Most likely karyotype?",
      explanation: "One extra X chromosome gives 47,XXY (Klinefelter syndrome) with one Barr body.",
      options: ["45,X", "47,XXY", "47,XYY", "46,XY"],
      correctIdx: 1,
    },
    "Compare Down syndrome, Klinefelter syndrome, and Turner syndrome with respect to karyotype, physical features, and major systemic associations.",
    "1. Table: Down (47,+21), Klinefelter (47,XXY), Turner (45,X).\n2. Barr body count (N_X − 1).\n3. Down: maternal age, AVSD, duodenal atresia, ALL, Alzheimer.\n4. Klinefelter: testicular hyalinisation, ↓testosterone/↑FSH-LH, gynaecomastia.\n5. Turner: streak ovaries, coarctation of aorta, cystic hygroma/webbed neck, horseshoe kidney.",
    [
      ["Why do Down syndrome patients develop early-onset Alzheimer disease?", "The Amyloid Precursor Protein (APP) gene resides on chromosome 21, causing excess Aβ42 deposition."],
      ["Most common congenital cardiac lesion in Turner syndrome (45,X)?", "Bicuspid aortic valve and coarctation of the aorta."],
    ]
  ),
  makePath(
    "leprosy",
    "Leprosy (Hansen disease) caused by M. leprae spans a polar immunologic spectrum from Tuberculoid (Th1 granulomas, paucibacillary) to Lepromatous (Th2 foam cells, multibacillary).",
    14,
    [
      {
        key: "spectrum",
        heading: "Tuberculoid (TT) vs Lepromatous (LL) Leprosy",
        md: "Chronic granulomatous infection caused by *Mycobacterium leprae* (cool sites: skin, peripheral nerves, nasal mucosa, anterior eye, testes).\n\n| Feature | Tuberculoid (TT) | Lepromatous (LL) |\n|---|---|---|\n| **Host immunity** | **Strong Th1** (IL-12, IFN-γ) | **Weak CMI / Th2** (IL-4, IL-10) |\n| **Bacterial load** | **Paucibacillary** (few/no AFB) | **Multibacillary** (**globi** of AFB in foamy macrophages) |\n| **Skin lesions** | Few, well-demarcated **hypopigmented anaesthetic plaques** | Symmetric, multiple **nodules**, **leonine facies**, madarosis |\n| **Histopathology** | **Non-caseating epithelioid granulomas** hugging dermal nerves | **Virchow / lepra foam cells**, clear **Grenz zone** below epidermis |\n| **Lepromin test** | **Strongly positive** | **Negative** |",
      },
    ],
    {
      stem: "A subepidermal acellular clear 'Grenz zone' overlying sheets of foamy Virchow macrophages packed with AFB globi defines:",
      explanation: "Lepromatous leprosy displays sheets of foamy macrophages (lepra cells) separated from the epidermis by an uninvolved Grenz zone.",
      options: ["Tuberculoid leprosy", "Lepromatous leprosy", "Lupus vulgaris", "Sarcoidosis"],
      correctIdx: 1,
    },
    {
      stem: "Which immune response drives Tuberculoid (TT) leprosy and produces a positive lepromin test?",
      explanation: "Strong Th1 cell-mediated immunity (IFN-γ) localises bacilli into epithelioid granulomas.",
      options: ["Th2 humoral response", "Strong Th1 cell-mediated immunity", "IgE mast-cell response", "Complement-only lysis"],
      correctIdx: 1,
    },
    "Compare the pathogenesis, morphology, and lepromin test results of Tuberculoid and Lepromatous leprosy.",
    "1. Organism (*M. leprae*, cooler tissues, nerve tropism).\n2. Immunologic spectrum (Ridley–Jopling: TT→BT→BB→BL→LL).\n3. Comparison table: Th1 vs Th2, skin lesions, nerve loss, histopathology (granuloma vs Grenz zone + Virchow cells), AFB count, lepromin test.",
    [
      ["What is the Grenz zone in lepromatous leprosy?", "A thin, uninvolved, acellular subepidermal band separating the flattened epidermis from deeper lepra-cell infiltrate."],
      ["Key histologic feature differentiating lepromatous skin biopsy?", "Foamy macrophages (Virchow/lepra cells) loaded with intracellular clumps (globi) of acid-fast bacilli on Fite–Faraco stain."],
    ]
  ),
  makePath(
    "metaplasia",
    "Metaplasia is the reversible replacement of one differentiated adult cell type by another better able to endure chronic stress (classic: Barrett oesophagus, smokers' bronchi).",
    10,
    [
      {
        key: "types",
        heading: "Definition, Mechanism & Major Types",
        md: "**Metaplasia:** Reversible adaptive change in which one **differentiated adult cell type** (epithelial or mesenchymal) is replaced by another **differentiated adult cell type** better suited to withstand adverse environmental stress. Arises by **reprogramming of local stem/progenitor cells** (not transdifferentiation of mature cells).\n\n1. **Squamous Metaplasia (most common):**\n   - **Smoker's respiratory epithelium:** Ciliated pseudostratified columnar → stratified squamous (loses mucociliary clearance).\n   - **Cervical transformation zone:** Columnar → squamous.\n   - **Chronic vitamin A deficiency / renal calculi.**\n2. **Columnar Metaplasia:**\n   - **Barrett oesophagus:** Lower oesophageal stratified squamous → **intestinal-type columnar epithelium with goblet cells** (due to GERD; predisposes to **adenocarcinoma**).\n3. **Mesenchymal Metaplasia:** **Myositis ossificans** (osseous metaplasia of muscle/connective tissue after trauma).",
      },
      {
        key: "risk",
        heading: "Clinical Significance",
        md: "Protective initially, but **persistent injurious stimulus** can push metaplasia → **dysplasia → carcinoma** (e.g., squamous cell carcinoma of bronchus; adenocarcinoma of oesophagus).",
      },
    ],
    {
      stem: "Which histologic finding defines Barrett oesophagus (columnar metaplasia)?",
      explanation: "Intestinal metaplasia in the distal oesophagus requires columnar epithelium containing mucin-rich goblet cells.",
      options: ["Stratified squamous hyperplasia", "Intestinal-type columnar epithelium with goblet cells", "Pseudostratified ciliated epithelium", "Bone formation in lamina propria"],
      correctIdx: 1,
    },
    {
      stem: "Metaplasia fundamentally originates from:",
      explanation: "Environmental signals alter transcription factors inside local tissue stem cells, redirecting differentiation.",
      options: ["Dedifferentiation into malignant blasts", "Reprogramming of local tissue stem cells", "Fusion of mature somatic cells", "Direct necrosis and calcification"],
      correctIdx: 1,
    },
    "Define metaplasia, explain its mechanism, and give examples of epithelial and mesenchymal metaplasia.",
    "1. Definition (reversible adult→adult cell type swap).\n2. Mechanism (stem-cell reprogramming).\n3. Epithelial: squamous (bronchus, cervix, Vit A deficiency) & columnar (Barrett oesophagus).\n4. Mesenchymal: osseous metaplasia (myositis ossificans).\n5. Double-edged sword: protective yet premalignant if chronic stress persists.",
    [
      ["Why is squamous metaplasia of the bronchus considered a 'double-edged sword'?", "Tougher against smoke irritation, yet loses cilia/mucus protection and risks progressing to dysplasia/SCC."],
      ["Classic example of mesenchymal metaplasia?", "Myositis ossificans (bone formation in striated muscle after trauma)."],
    ]
  ),
  makePath(
    "pap-smear",
    "Papanicolaou (Pap) smear is the gold-standard exfoliative cytology screening test for cervical cancer and precancerous SIL lesions, reported via the Bethesda system.",
    10,
    [
      {
        key: "principle",
        heading: "Principle, Sampling & Fixation",
        md: "Exfoliative cytology screening the **squamocolumnar junction (transformation zone)** of the cervix — where almost all HPV-driven cervical dysplasias arise.\n\n- **Collection:** **Ayre spatula** (ectocervix) + **cytobrush / endocervical broom** (endocervix), or liquid-based cytology (LBC).\n- **Immediate wet fixation:** **95% ethyl alcohol** (prevents air-drying artefact!) before **Papanicolaou stain** (haematoxylin nuclear + OG-6/EA-50 cytoplasmic counterstains).\n- **Bethesda Reporting System:** **NILM** (negative) → **ASC-US** → **LSIL** (CIN-1, **koilocytes** = perinuclear halo + raisinoid nucleus) → **HSIL** (CIN-2/3, high N:C ratio, hyperchromasia) → **SCC / Adenocarcinoma**.",
      },
    ],
    {
      stem: "Which fixative is immediately applied to a conventional Pap smear glass slide to preserve crisp chromatin detail?",
      explanation: "Immediate wet fixation in 95% ethyl alcohol (or spray fixative) prevents air-drying artefact.",
      options: ["10% neutral buffered formalin overnight", "95% ethyl alcohol wet fixation", "Air-drying alone", "Methanol for 24 hours"],
      correctIdx: 1,
    },
    {
      stem: "Koilocytosis (perinuclear cytoplasmic clearing with wrinkled hyperchromatic nucleus) on a Pap smear indicates:",
      explanation: "Koilocytes are the classic cytopathic hallmark of HPV infection and Low-grade Squamous Intraepithelial Lesion (LSIL).",
      options: ["Normal superficial cell", "HPV cytopathic effect / LSIL", "Trichomonas vaginalis only", "Candida pseudohyphae"],
      correctIdx: 1,
    },
    "Describe the procedure, staining, Bethesda classification, and diagnostic value of the Pap smear.",
    "1. Purpose (screen transformation zone for HPV/CIN).\n2. Sampling (Ayre spatula + endocervical broom) & wet fixation (95% ethanol).\n3. Pap stain components (nuclei blue, superficial pink/orange, intermediate/parabasal blue-green).\n4. Bethesda categories (NILM, ASC-US, LSIL/koilocytes, HSIL, invasive carcinoma).",
    [
      ["Why is the cervical transformation zone specifically sampled?", "It is the squamocolumnar junction where metaplastic reserve cells are most vulnerable to high-risk HPV (16/18)."],
      ["What are koilocytes?", "Squamous cells showing perinuclear halo + enlarged hyperchromatic wrinkled ('raisinoid') nucleus — hallmark of HPV."],
    ]
  ),
  makePath(
    "papillary-thyroid-carcinoma",
    "Papillary Thyroid Carcinoma is the commonest thyroid malignancy (80–85%), linked to prior radiation and BRAF/RET-PTC mutations; diagnosed by Orphan Annie-eye nuclei and psammoma bodies.",
    12,
    [
      {
        key: "morphology",
        heading: "Pathogenesis, Morphology & Spread",
        md: "Most common malignant tumour of the thyroid (**80–85%**); peaks in young/middle-aged adults (**female > male**). Key risk factor: **ionising radiation to head/neck**.\n\n- **Molecular drivers:** **BRAF V600E** mutation (~50%), **RET/PTC** rearrangements (radiation-linked), RAS.\n- **Morphology (Nuclear features are DIAGNOSTIC — even without papillae!):**\n  - **'Orphan Annie-eye' nuclei:** Optically clear, empty ground-glass nuclei.\n  - **Nuclear grooves** ('coffee-bean' appearance).\n  - **Intranuclear cytoplasmic pseudoinclusions.**\n  - Branching **papillae with fibrovascular cores** & concentric calcified **psammoma bodies**.\n- **Spread & Prognosis:** Predominantly **lymphatic** (cervical nodes — 'lateral aberrant thyroid'); **excellent prognosis (>95% 10-year survival)**.",
      },
    ],
    {
      stem: "Which microscopic feature is most diagnostic of Papillary Thyroid Carcinoma?",
      explanation: "Optically clear 'Orphan Annie-eye' nuclei with grooves and pseudoinclusions define PTC even in its follicular variant.",
      options: ["Amyloid stroma with Congo red positivity", "Orphan Annie-eye ground-glass nuclei & psammoma bodies", "Capsular invasion by uniform follicles only", "Hürthle cells throughout"],
      correctIdx: 1,
    },
    {
      stem: "Which oncogenic alteration is most commonly found in sporadic Papillary Thyroid Carcinoma?",
      explanation: "BRAF V600E activates the MAPK pathway in ~50% of PTC cases; RET/PTC is classic post-radiation.",
      options: ["RET germline mutation (MEN2)", "BRAF V600E mutation", "PAX8-PPARG fusion", "APC loss"],
      correctIdx: 1,
    },
    "Describe the risk factors, genetics, nuclear pathology, spread, and prognosis of Papillary Thyroid Carcinoma.",
    "1. Epidemiology & radiation risk.\n2. Genetics (BRAF V600E, RET/PTC).\n3. Pathognomonic nuclear features (Orphan Annie-eye, grooves, pseudoinclusions) + papillae + psammoma bodies.\n4. Lymphatic spread (cervical nodes) & >95% survival.",
    [
      ["Route of spread: Papillary vs Follicular thyroid carcinoma?", "Papillary: Lymphatic (cervical nodes). Follicular: Haematogenous (bone, lungs)."],
      ["Other classic tumours showing psammoma bodies?", "Papillary thyroid ca, Serous ovarian cystadenocarcinoma, Meningioma, Mesothelioma."],
    ]
  ),
  makePath(
    "peptic-ulcer-disease",
    "Peptic Ulcer Disease (PUD) reflects imbalance between aggressive factors (H. pylori, acid, NSAIDs) and mucosal defence, producing punched-out ulcers with 4 classic microscopic layers.",
    14,
    [
      {
        key: "pathogenesis",
        heading: "Pathogenesis & Site Contrast",
        md: "Chronic mucosal break extending through **muscularis mucosae** (vs superficial erosion). Main causes: ***H. pylori*** (90% duodenal, 70% gastric), **NSAIDs** (↓PGE₂), smoking, Zollinger–Ellison syndrome.\n\n- **Gross:** Solitary, round/oval, **sharply 'punched-out'** ulcer (<2 cm) with flat margins and radiating mucosal folds (*contrast:* malignant ulcer has raised, everted, irregular edges).\n- **4 Classic Microscopic Zones (superficial → deep):**\n  1. **Necrotic fibrinoid debris**\n  2. **Acute inflammatory exudate** (neutrophils)\n  3. **Granulation tissue** (neocapillaries + mononuclear cells)\n  4. **Fibrous collagenous scar** base (often containing endarteritis obliterans).",
      },
      {
        key: "complications",
        heading: "Complications",
        md: "- **Haemorrhage** (most common — **gastroduodenal artery** in posterior duodenal ulcer; left gastric artery in lesser-curve gastric ulcer).\n- **Perforation** (anterior duodenal ulcer → pneumoperitoneum/peritonitis).\n- **Gastric outlet obstruction** (pyloric fibrosis).\n- **Malignant transformation:** Rare in gastric ulcer (<1–2%); virtually zero in duodenal ulcer.",
      },
    ],
    {
      stem: "Which artery is most commonly eroded by a bleeding posterior duodenal ulcer?",
      explanation: "Posterior wall first-part duodenal ulcers erode directly into the gastroduodenal artery.",
      options: ["Left gastric artery", "Gastroduodenal artery", "Splenic artery", "Inferior mesenteric artery"],
      correctIdx: 1,
    },
    {
      stem: "Ordered from lumen surface down to the deep base, the four microscopic zones of a chronic peptic ulcer are:",
      explanation: "Classically: necrotic exudate → inflammatory infiltrate → granulation tissue → fibrous scar.",
      options: ["Scar → granulation → necrosis → inflammation", "Necrosis → acute inflammation → granulation tissue → fibrous scar", "Granulation → necrosis → dysplasia → scar", "Normal mucosa → muscularis → necrosis → scar"],
      correctIdx: 1,
    },
    "Describe the pathogenesis, gross differentiation from malignant ulcer, 4 microscopic zones, and complications of peptic ulcer disease.",
    "1. Imbalance model (H. pylori, NSAIDs, acid vs mucus/HCO₃/PGE₂/blood flow).\n2. Gross contrast (punched-out vs raised/everted malignant ulcer).\n3. Four histological layers (surface → base).\n4. Complications: bleeding (gastroduodenal/left gastric), perforation, obstruction.",
    [
      ["Pathological difference between gastric erosion and ulcer?", "Erosion stays superficial to muscularis mucosae; ulcer penetrates through muscularis mucosae."],
      ["Most common site for benign peptic ulcers overall?", "First part of duodenum (anterior wall perforates; posterior wall bleeds)."],
    ]
  ),
  makePath(
    "phyllodes-tumors",
    "Phyllodes tumour is an uncommon stromal-predominant breast neoplasm ('cystosarcoma phyllodes') showing leaf-like architecture; graded benign, borderline, or malignant by stromal criteria.",
    10,
    [
      {
        key: "morphology",
        heading: "Gross, Microscopic & Grading Criteria",
        md: "Uncommon biphasic fibroepithelial breast tumour (mostly women aged **40–50 years**, older than fibroadenoma) presenting as a **rapidly growing, large, painless breast mass**.\n\n- **Gross:** Large (often 5–15 cm), lobulated, grey-white fleshy mass with **clefts, haemorrhage, and necrosis**.\n- **Microscopy:** Exaggerated intracanalicular growth creating **'leaf-like' (phyllodes) epithelial-lined projections** driven by **hypercellular stroma**.\n- **Grading (Benign / Borderline / Malignant):** Based on **stromal cellularity, stromal overgrowth, nuclear atypia, mitotic count, and infiltrative borders**.\n- **Spread:** Local recurrence if excised with narrow margins; malignant subtype metastasises **haematogenously to lungs** (axillary nodes rarely involved!).",
      },
    ],
    {
      stem: "Which microscopic hallmark gives phyllodes tumour its name ('leaf-like')?",
      explanation: "Proliferating hypercellular stroma bulges into ducts creating broad, branching leaf-like fronds lined by epithelium.",
      options: ["Indian-file cords", "Leaf-like stromal projections lined by epithelium", "Comedo necrosis", "Psammoma bodies"],
      correctIdx: 1,
    },
    {
      stem: "Malignant phyllodes tumour metastasises primarily via which route?",
      explanation: "Like sarcomas, malignant phyllodes spreads haematogenously (especially to lungs); routine axillary dissection is unnecessary.",
      options: ["Axillary lymph nodes", "Haematogenous spread to lungs", "Transcoelomic seeding", "Perineural invasion"],
      correctIdx: 1,
    },
    "Describe the clinical presentation, gross and microscopic features, grading criteria, and metastatic pattern of phyllodes tumour.",
    "1. Older age (40–50 y), rapid growth, large size.\n2. Gross: fleshy, clefts, haemorrhage/necrosis.\n3. Microscopy: leaf-like fronds + stromal hypercellularity.\n4. Grading criteria (cellularity, atypia, mitoses, borders, overgrowth).\n5. Wide local excision & haematogenous lung metastasis.",
    [
      ["Key management rule to prevent recurrence of phyllodes tumour?", "Wide local excision with clear surgical margins (axillary clearance rarely needed)."],
      ["Which component drives malignancy in phyllodes tumour?", "The stromal (mesenchymal) component — not the epithelium."],
    ]
  ),
  makePath(
    "pneumoconiasis-anthracosis-asbestosis-silicosis",
    "Occupational dust lung diseases: Coal workers' pneumoconiosis (anthracosis), Silicosis (upper-lobe eggshell hilar nodes + TB risk), and Asbestosis (lower-lobe plaques + mesothelioma).",
    14,
    [
      {
        key: "comparison",
        heading: "Anthracosis vs Silicosis vs Asbestosis",
        md: "Parenchymal lung diseases caused by inhalation of mineral dusts (**1–5 µm** particles reach alveoli).\n\n| Disease | Dust | Zone | Hallmark Pathology | Major Complication |\n|---|---|---|---|---|\n| **Anthracosis / CWP** | Coal carbon dust | **Upper lobes** | Coal macules, coal nodules, PMF (Progressive Massive Fibrosis) | Caplan syndrome (with RA) |\n| **Silicosis** (commonest worldwide) | Crystalline **silica** (quartz, sandblasting) | **Upper lobes** | Concentric **whorled hyaline collagen nodules**; **'eggshell' calcification** of hilar nodes | **Marked ↑risk of Tuberculosis** (inhibits phagolysosome!) |\n| **Asbestosis** | **Asbestos** fibres (amphibole > chrysotile) | **Lower lobes / subpleural** | **Ferruginous / asbestos bodies** (golden-brown iron-coated beaded dumbbells); **parietal pleural plaques** | **Bronchogenic carcinoma (most common!)**, **Mesothelioma** (most specific!) |",
      },
    ],
    {
      stem: "Which occupational pneumoconiosis dramatically increases the risk of pulmonary tuberculosis and shows 'eggshell' hilar lymph node calcification?",
      explanation: "Silica is toxic to alveolar macrophages and impairs phagolysosomal killing of M. tuberculosis.",
      options: ["Asbestosis", "Silicosis", "Anthracosis", "Berylliosis"],
      correctIdx: 1,
    },
    {
      stem: "What is the most common malignancy associated with asbestos exposure?",
      explanation: "Bronchogenic carcinoma is far more common than mesothelioma (especially synergistic with smoking); mesothelioma is the most specific.",
      options: ["Mesothelioma", "Bronchogenic carcinoma", "Small-cell lymphoma", "Carcinoid tumour"],
      correctIdx: 1,
    },
    "Compare anthracosis/coal workers' pneumoconiosis, silicosis, and asbestosis with respect to lobe predilection, pathology, and complications.",
    "1. Particle size (1–5 µm).\n2. Table: dust, lobe (upper vs lower), pathognomonic lesion (macules, whorled silicotic nodules + eggshell nodes, asbestos bodies + pleural plaques).\n3. Key complications (PMF, TB, bronchogenic ca & mesothelioma, Caplan syndrome).",
    [
      ["Appearance of asbestos (ferruginous) bodies on Prussian blue stain?", "Golden-brown beaded dumbbell-shaped rods coated with iron-rich protein."],
      ["What is Caplan syndrome?", "Rheumatoid arthritis + pneumoconiosis presenting with large cavitating peripheral lung nodules."],
    ]
  ),
  makePath(
    "pneumonia-types-stages-complications",
    "Lobar pneumonia classically evolves through Congestion, Red Hepatisation, Grey Hepatisation, and Resolution; bronchopneumonia shows patchy multifocal consolidation.",
    14,
    [
      {
        key: "stages",
        heading: "4 Classic Stages of Lobar Pneumonia",
        md: "An acute exudative infection of alveoli (classic lobar agent: *Streptococcus pneumoniae*).\n\n1. **Congestion (Days 1–2):** Heavy, boggy, red lobe; vascular engorgement, intra-alveolar **protein-rich serous fluid**, few neutrophils, **numerous bacteria**.\n2. **Red Hepatisation (Days 2–4):** Firm, red, **liver-like** airless lobe; alveoli packed with **RBCs, fibrin, and neutrophils**.\n3. **Grey Hepatisation (Days 4–8):** Dry, firm, grey-brown lobe; **disintegrating RBCs**, abundant **fibrinosuppurative exudate** (fibrin + macrophages/neutrophils), few bacteria.\n4. **Resolution (Days 8–12+):** Enzymatic lysis of exudate; **macrophages clear debris**; normal alveolar architecture restored.",
      },
      {
        key: "contrast",
        heading: "Lobar vs Bronchopneumonia & Complications",
        md: "- **Bronchopneumonia:** Patchy, bilateral, lower-lobe consolidation centred around **bronchioles** (elderly/debilitated; *S. aureus*, *H. influenzae*, *Pseudomonas*).\n- **Complications:** **Lung abscess**, **empyema**, fibrinous **pleuritis**, **organisation** (fibrous carnification), bacteraemia (meningitis, infective endocarditis, septic arthritis).",
      },
    ],
    {
      stem: "During which stage of lobar pneumonia is the lung gross appearance firm, dry, grey-brown with disintegrating RBCs and dense fibrin exudate?",
      explanation: "Grey hepatisation (Days 4–8) follows red hepatisation as RBCs lyse and fibrinosuppurative exudate fills alveoli.",
      options: ["Congestion", "Red hepatisation", "Grey hepatisation", "Resolution"],
      correctIdx: 2,
    },
    {
      stem: "Which organism is the classic cause of community-acquired lobar pneumonia?",
      explanation: "Streptococcus pneumoniae accounts for the majority of classic acute lobar pneumonia.",
      options: ["Pneumocystis jirovecii", "Streptococcus pneumoniae", "Mycoplasma pneumoniae", "Legionella pneumophila"],
      correctIdx: 1,
    },
    "Describe the four pathological stages of lobar pneumonia, differentiate it from bronchopneumonia, and list major complications.",
    "1. Four stages: Congestion, Red Hepatisation, Grey Hepatisation, Resolution (gross + microscopy for each).\n2. Contrast with bronchopneumonia (patchy peri-bronchiolar vs confluent lobar).\n3. Complications: abscess, empyema, organisation, pleuritis, bacteraemia/meningitis/endocarditis.",
    [
      ["Why is the lung termed 'hepatised' in stages 2 and 3?", "Consolidation replaces alveolar air with exudate, giving a firm, heavy, liver-like consistency."],
      ["Key histologic difference between bacterial lobar and atypical interstitial pneumonia?", "Lobar: intra-alveolar exudate. Interstitial (viral/Mycoplasma): alveolar wall mononuclear infiltrate with clear alveolar lumina."],
    ]
  ),
  makePath(
    "risk-factors-for-carcinoma-of-breast",
    "Breast carcinoma risk is dominated by prolonged unopposed oestrogen exposure, age, family history (BRCA1/BRCA2), atypical hyperplasia, and modifiable lifestyle factors.",
    10,
    [
      {
        key: "factors",
        heading: "Major Non-Modifiable & Modifiable Risk Factors",
        md: "**Core Pathophysiological Theme:** Cumulative lifetime exposure to **unopposed oestrogen** + **inherited DNA repair defects**.\n\n- **High-impact genetic/familial:** **BRCA1** (chr 17q — triple-negative/medullary-like, ovarian risk) & **BRCA2** (chr 13q — ER+, male breast cancer), *TP53* (Li–Fraumeni), *PTEN*, first-degree relative history.\n- **Reproductive / Hormonal:** **Early menarche (<12 y)**, **late menopause (>55 y)**, **nulliparity**, first full-term pregnancy >30 y, prolonged HRT, **absence of breastfeeding**.\n- **Histologic precursors:** Atypical ductal/lobular hyperplasia (4–5×), LCIS, DCIS, high mammographic density.\n- **Modifiable:** Postmenopausal **obesity** (adipose aromatase ↑oestrogen), alcohol intake, sedentary lifestyle, prior chest wall ionising radiation.",
      },
    ],
    {
      stem: "Which hereditary mutation is most characteristically associated with 'triple-negative' (ER−, PR−, HER2−) breast carcinoma?",
      explanation: "BRCA1-associated breast carcinomas are frequently poorly differentiated, high-grade, and triple-negative.",
      options: ["BRCA1", "BRCA2", "APC", "VHL"],
      correctIdx: 0,
    },
    {
      stem: "Why does postmenopausal obesity increase the risk of ER-positive breast carcinoma?",
      explanation: "Peripheral adipose tissue aromatase converts adrenal androgens into oestrogens after ovarian failure.",
      options: ["Increased progesterone secretion", "Peripheral aromatisation of androgens to oestrogen in adipose tissue", "Direct DNA mutation from triglycerides", "Decreased prolactin"],
      correctIdx: 1,
    },
    "Enumerate and categorise the major risk factors for carcinoma of the breast.",
    "1. Genetic/familial (BRCA1/2, family history, Li–Fraumeni).\n2. Reproductive/oestrogen exposure (early menarche, late menopause, nulliparity, late first birth, HRT, lack of lactation).\n3. Pathologic/breast density (ADH/ALH, LCIS, dense breasts).\n4. Environmental/lifestyle (obesity, alcohol, chest radiation).",
    [
      ["Most common site/quadrant for breast carcinoma?", "Upper outer quadrant (~50% — contains largest volume of breast parenchyma)."],
      ["Protective reproductive factor against breast carcinoma?", "Early full-term pregnancy (<20 y) and prolonged breastfeeding."],
    ]
  ),
  makePath(
    "role-of-il-1-tnf-alpha-rolling-adhesion",
    "IL-1 and TNF-α drive endothelial activation, fever, and leukocyte recruitment via selectin-mediated rolling, chemokine-activated integrin firm adhesion, and PECAM-1 diapedesis.",
    12,
    [
      {
        key: "cascade",
        heading: "IL-1 / TNF-α & the Leukocyte Recruitment Cascade",
        md: "**Master Pro-Inflammatory Cytokines:** Produced mainly by activated macrophages/dendritic cells upon microbe/DAMPs recognition.\n\n- **Local Endothelial Activation:** Induce **E-selectin & P-selectin**, **ICAM-1 & VCAM-1**, **IL-8 (chemokines)**, procoagulant tissue factor, and vasodilation.\n- **Systemic Effects:** **Fever** (hypothalamic PGE₂), **hepatic acute-phase proteins** (CRP, SAA, fibrinogen), **leukocytosis**, and **cachexia** (TNF-α).\n\n| Step | Endothelial Molecule | Leukocyte Molecule | Key Action |\n|---|---|---|---|\n| **1. Rolling** | **E-selectin, P-selectin** | **Sialyl-Lewis X** | Loose transient tethering along wall |\n| **2. Activation** | Chemokines (IL-8) | CXCR1/2 | Switches integrins to **high-affinity** state |\n| **3. Firm Adhesion** | **ICAM-1, VCAM-1** | **LFA-1 (β2), VLA-4 (β1) integrins** | Tight arrest (lost in **LAD-1**!) |\n| **4. Diapedesis** | **PECAM-1 (CD31)** | **PECAM-1 (CD31)** | Transmigration between endothelial cells |",
      },
    ],
    {
      stem: "Which cytokine-induced endothelial adhesion molecules mediate FIRM adhesion of neutrophils via LFA-1/Mac-1 integrins?",
      explanation: "IL-1 and TNF-α upregulate ICAM-1 (ligand for β2 integrins LFA-1/Mac-1) and VCAM-1 (ligand for VLA-4).",
      options: ["E-selectin and P-selectin", "ICAM-1 and VCAM-1", "PECAM-1 only", "Sialyl-Lewis X"],
      correctIdx: 1,
    },
    {
      stem: "Deficiency of β2 integrin (CD18) impairs firm adhesion and causes delayed umbilical cord separation with recurrent bacterial infections. This is:",
      explanation: "Leukocyte Adhesion Deficiency Type 1 (LAD-1) results from β2 integrin (CD18) defects.",
      options: ["LAD-1", "LAD-2 (Sialyl-Lewis X defect)", "Chédiak–Higashi syndrome", "Chronic granulomatous disease"],
      correctIdx: 0,
    },
    "Describe the roles of IL-1 and TNF-α in acute inflammation and explain the molecular steps of leukocyte rolling, firm adhesion, and transmigration.",
    "1. Sources of IL-1 & TNF-α (macrophages).\n2. Local (endothelial activation, chemokines) & systemic effects (fever, acute-phase response, cachexia, septic shock).\n3. Four-step table: Margination/Rolling (selectins ↔ Sialyl-Lewis X), Activation (chemokines), Firm adhesion (ICAM-1/VCAM-1 ↔ integrins), Transmigration (PECAM-1/CD31).\n4. Clinical link: LAD-1/LAD-2.",
    [
      ["Which molecule mediates rolling vs transmigration?", "Rolling: Selectins (E/P) ↔ Sialyl-Lewis X. Transmigration: PECAM-1 (CD31)."],
      ["Defect in LAD-2?", "Fucosyltransferase defect preventing Sialyl-Lewis X synthesis → impaired rolling."],
    ]
  ),
  makePath(
    "scc-of-lung",
    "Squamous Cell Carcinoma of the lung is a strongly smoking-linked central hilar tumour featuring keratin pearls, intercellular bridges, cavitation, and PTHrP-mediated hypercalcaemia.",
    12,
    [
      {
        key: "morphology",
        heading: "Pathology, Markers & Paraneoplastic Syndrome",
        md: "Accounts for ~25–30% of lung cancers; **very strong link to cigarette smoking** (men > women). Often follows **squamous metaplasia → dysplasia → CIS → invasive SCC**.\n\n- **Location:** **Central / hilar** arising from major bronchi (cavitation is common!).\n- **Microscopy:** Malignant sheets/nests with **keratin pearls** (concentric eosinophilic lamellae), **individual cell keratinisation**, and **intercellular bridges (desmosomes)**.\n- **IHC:** **p40+, p63+, CK5/6+** (TTF-1 negative, distinguishing from adenocarcinoma).\n- **Classic Paraneoplastic Syndrome:** **Humoral Hypercalcaemia of Malignancy** via **PTHrP** secretion.\n- **Molecular:** *TP53*, *CDKN2A*, *FGFR1* amplification (EGFR/ALK rare).",
      },
    ],
    {
      stem: "Which paraneoplastic syndrome is most classically produced by Squamous Cell Carcinoma of the lung?",
      explanation: "Lung SCC secretes Parathyroid Hormone-related Peptide (PTHrP), causing humoral hypercalcaemia of malignancy.",
      options: ["SIADH", "Ectopic ACTH (Cushing)", "Hypercalcaemia via PTHrP", "Lambert–Eaton myasthenic syndrome"],
      correctIdx: 2,
    },
    {
      stem: "Which immunohistochemical panel best confirms pulmonary Squamous Cell Carcinoma over Adenocarcinoma?",
      explanation: "Lung SCC is p40/p63/CK5/6 positive and TTF-1 negative.",
      options: ["TTF-1+, Napsin A+", "p40+, p63+, CK5/6+", "Synaptophysin+, Chromogranin+", "S100+, HMB-45+"],
      correctIdx: 1,
    },
    "Describe the gross, microscopic, immunohistochemical, and paraneoplastic features of Squamous Cell Carcinoma of the lung.",
    "1. Smoking link & dysplasia sequence.\n2. Gross: central hilar mass, cavitation, bronchial obstruction/atelectasis.\n3. Microscopy: keratin pearls, intercellular bridges, dyskeratosis.\n4. IHC (p40+, p63+, CK5/6+, TTF-1−).\n5. Paraneoplastic: PTHrP → hypercalcaemia.",
    [
      ["Which lung cancer subtype shows cavitation most frequently?", "Squamous cell carcinoma (central necrotic cavitating mass)."],
      ["Key histologic pair confirming squamous differentiation?", "Keratin pearls and intercellular bridges (desmosomes)."],
    ]
  ),
  makePath(
    "seminoma",
    "Seminoma is the commonest pure testicular germ cell tumour (men 30–40 y), featuring uniform 'fried-egg' clear cells, lymphocytic fibrous septa, PLAP+, and exquisite radiosensitivity.",
    12,
    [
      {
        key: "morphology",
        heading: "Gross, Microscopic & Clinical Profile",
        md: "The **most common pure testicular germ cell tumour (~50%)**; peak age **30–40 years** (analogue of ovarian dysgerminoma). Risk factor: **cryptorchidism**.\n\n- **Gross:** Large, homogeneous, lobulated, **bulging grey-white fleshy mass** *without haemorrhage or necrosis* (unlike NSGCT!).\n- **Microscopy:** Sheets/nests of **large uniform polyhedral cells** with **clear glycogen-rich cytoplasm ('fried-egg' cells)**, distinct cell borders, central round nuclei with prominent nucleoli, divided by **delicate fibrous septa infiltrated by T lymphocytes** (occasionally granulomas).\n- **Markers:** **PLAP+, OCT3/4+, c-KIT (CD117)+**; **AFP normal**; mild **β-hCG** ↑ in ~15% (syncytiotrophoblastic giant cells).\n- **Prognosis:** **Extremely radiosensitive & chemosensitive** (>95% cure in Stage I).",
      },
    ],
    {
      stem: "A homogeneous fleshy testicular mass without haemorrhage shows 'fried-egg' clear cells divided by lymphocytic fibrous septa. Likely diagnosis?",
      explanation: "Clear glycogen-rich seminoma cells with T-cell-infiltrated fibrous septa are diagnostic of classical seminoma.",
      options: ["Choriocarcinoma", "Classical seminoma", "Yolk sac tumour", "Mature teratoma"],
      correctIdx: 1,
    },
    {
      stem: "An elevated serum AFP in a patient diagnosed with 'pure seminoma' on biopsy strongly implies:",
      explanation: "Pure seminoma NEVER elevates AFP; high AFP indicates an unsampled non-seminomatous component (e.g., yolk sac tumour).",
      options: ["Classic pure seminoma feature", "Presence of an occult NSGCT component (mixed GCT)", "Benign Leydig hyperplasia", "Radiation effect"],
      correctIdx: 1,
    },
    "Describe the gross, microscopic, marker profile, and prognosis of testicular seminoma.",
    "1. Epidemiology (commonest pure GCT, cryptorchidism risk, ovarian analogue dysgerminoma).\n2. Gross: homogeneous grey-white lobulated, no haemorrhage/necrosis.\n3. Microscopy: 'fried-egg' clear cells (PAS+), fibrous septa with lymphocytes.\n4. Markers: PLAP+, OCT3/4+, c-KIT+; AFP always normal.\n5. Lymphatic spread & high radiosensitivity (>95% cure early).",
    [
      ["Female ovarian counterpart of testicular seminoma?", "Dysgerminoma (histologically identical)."],
      ["Why is seminoma PAS-positive?", "Because its abundant clear cytoplasm is rich in glycogen."],
    ]
  ),
  makePath(
    "serous-mucinous-tumors-of-ovary",
    "Serous tumours are the commonest ovarian neoplasms (often bilateral, psammoma bodies, CA-125); mucinous tumours form huge multilocular cysts filled with thick mucin (pseudomyxoma peritonei).",
    12,
    [
      {
        key: "comparison",
        heading: "Serous vs Mucinous Ovarian Tumours",
        md: "| Feature | Serous Tumours (~30%) | Mucinous Tumours (~20–25%) |\n|---|---|---|\n| **Frequency & laterality** | **Most common** overall; often **bilateral** (up to 65% malignant) | Usually **unilateral** (~5% bilateral) |\n| **Size & gross** | Moderate, unilocular/thin-walled, watery straw fluid; **papillary excrescences** | **Huge** (can exceed 25 cm!), **multiloculated**, thick **gelatinous mucin** |\n| **Lining epithelium** | Tall ciliated **tubal-type** columnar epithelium | Tall **mucin-filled** gastric/intestinal-type epithelium (basal nuclei) |\n| **Hallmark** | **Psammoma bodies**, **CA-125**, *TP53* (high-grade) | **KRAS** mutation; **Pseudomyxoma peritonei** (usually from appendiceal primary!) |\n| **Borderline vs Malignant** | Stratified papillae without vs **with stromal invasion** | Same stromal invasion rule |",
      },
    ],
    {
      stem: "Which microscopic feature is classically associated with ovarian serous cystadenocarcinoma?",
      explanation: "Concentric lamellated calcifications (psammoma bodies) are classic for serous ovarian tumours.",
      options: ["Signet-ring cells", "Psammoma bodies", "Schiller–Duval bodies", "Call–Exner bodies"],
      correctIdx: 1,
    },
    {
      stem: "Large multilocular cystic ovarian tumour filled with thick jelly-like mucin lined by basal-nucleated tall columnar cells is:",
      explanation: "Mucinous cystadenoma produces massive multiloculated cysts filled with thick gelatinous mucin.",
      options: ["Serous cystadenoma", "Mucinous cystadenoma", "Brenner tumour", "Fibroma"],
      correctIdx: 1,
    },
    "Compare serous and mucinous ovarian tumours with respect to gross, microscopy, genetics, and complications.",
    "1. Table: frequency, bilaterality, size, fluid character, epithelial lining, genetic drivers (TP53/BRCA vs KRAS).\n2. Benign vs borderline vs malignant (stromal invasion criterion).\n3. Serous: psammoma bodies, CA-125. Mucinous: huge size, pseudomyxoma peritonei pearl (check appendix).",
    [
      ["What single microscopic feature separates malignant from borderline surface epithelial ovarian tumours?", "Destructive stromal invasion."],
      ["Key clinical pearl when pseudomyxoma peritonei accompanies an ovarian mucinous tumour?", "Most cases actually originate from a ruptured appendiceal mucinous neoplasm."],
    ]
  ),
  makePath(
    "serum-cardiac-markers",
    "Troponin I/T are the most sensitive and specific biomarkers for myocardial infarction (rise 2–4 h, peak 24 h, stay 7–10 days); CK-MB is ideal for detecting early re-infarction.",
    12,
    [
      {
        key: "kinetics",
        heading: "Kinetics & Clinical Use of Cardiac Biomarkers",
        md: "| Biomarker | Rises | Peaks | Returns to Normal | Key Clinical Role |\n|---|---|---|---|---|\n| **Myoglobin** | **1–3 h** | 6–9 h | 24 h | Earliest, but **non-specific** (skeletal muscle) |\n| **Cardiac Troponin I / T (cTnI/cTnT)** | **2–4 h** | **24 h** | **7–10 days** | **Gold standard** (highest sensitivity & specificity!) |\n| **CK-MB** | **3–6 h** | 18–24 h | **48–72 h** | **Best for detecting early re-infarction** (rapid normalisation) |\n| **LDH (LDH1 > LDH2 flip)** | 24 h | 3–5 days | 10–14 days | Historical late presentation marker |",
      },
      {
        key: "pearl",
        heading: "High-Yield Exam Distinctions",
        md: "- **High-sensitivity Troponin (hs-cTn):** Detects minute necrosis within **1–3 hours**; serial 0 h / 1 h or 0 h / 3 h delta confirms acute injury.\n- **Re-infarction on Day 5:** Use **CK-MB** (troponin is still elevated from the first MI!).\n- **Relative Index:** CK-MB / Total CK > 5% favours myocardial over skeletal muscle source.",
      },
    ],
    {
      stem: "Which cardiac biomarker is the gold standard for diagnosing acute myocardial infarction due to superior specificity and sensitivity?",
      explanation: "Cardiac-specific Troponin I and T (hs-cTn) are the definitive diagnostic biomarkers of acute myocardial necrosis.",
      options: ["Myoglobin", "CK-MB", "Cardiac Troponin I / T", "LDH"],
      correctIdx: 2,
    },
    {
      stem: "A patient recovers after acute MI but develops recurrent chest pain on Day 5. Which biomarker best detects re-infarction?",
      explanation: "Because CK-MB returns to baseline by 48–72 hours while troponin stays elevated 7–10 days, CK-MB reliably detects early re-infarction.",
      options: ["Troponin I alone", "CK-MB", "LDH", "Myoglobin"],
      correctIdx: 1,
    },
    "Tabulate major serum cardiac biomarkers with their rise, peak, normalisation times, and clinical utility.",
    "1. Table covering Myoglobin, cTnI/cTnT, CK-MB, LDH.\n2. Explain hs-cTn rule-in/rule-out & Day 5 re-infarction utility of CK-MB.\n3. Mention non-MI causes of mild troponin elevation (sepsis, PE, myocarditis, CKD).",
    [
      ["Why is troponin unhelpful for diagnosing re-infarction 4 days after an initial MI?", "It remains persistently elevated for 7–10 days (up to 14 d for cTnT)."],
      ["First biomarker to rise after myocardial necrosis (though non-specific)?", "Myoglobin (1–3 hours)."],
    ]
  ),
  makePath(
    "special-stains-in-histopathology",
    "Special histochemical stains identify specific tissue macromolecules: Perls (iron), Congo red (amyloid), PAS (glycogen/mucin/fungi), Masson trichrome (collagen), and ZN (AFB).",
    12,
    [
      {
        key: "table",
        heading: "High-Yield Special Stains Reference Table",
        md: "| Stain | Target Material | Positive Colour / Appearance |\n|---|---|---|\n| **Perls Prussian Blue** | Ferric iron / **haemosiderin** | **Bright blue** |\n| **Congo Red** | **Amyloid** fibrils | Pink-red (light) → **Apple-green birefringence** (polarised) |\n| **PAS** (Periodic Acid–Schiff) | **Glycogen, mucin, basement membrane, fungi** | **Magenta / deep pink** |\n| **Masson Trichrome** | **Collagen** vs smooth muscle | Collagen **blue/green**; muscle/cytoplasm **red** |\n| **Oil Red O / Sudan Black** | **Neutral lipids** (*frozen section only!*) | Red / Black |\n| **Ziehl–Neelsen (ZN) / Fite** | Acid-fast bacilli (*M. tb / M. leprae*) | Bright **red/pink** rods on blue background |\n| **Fontana–Masson** | **Melanin** | **Black** |\n| **GMS (Grocott–Gomori)** | **Fungal cell walls** | **Black** on green background |\n| **Reticulin (Silver)** | **Type III collagen** framework | **Black** fibres |",
      },
    ],
    {
      stem: "Why must Oil Red O staining for fatty change (steatosis) be performed on frozen sections rather than routine paraffin sections?",
      explanation: "Routine paraffin processing uses xylene and alcohol, which dissolve intracellular lipids leaving empty vacuoles.",
      options: ["Paraffin blocks inhibit dye binding", "Xylene/alcohol dissolve lipids during routine processing", "Oil Red O destroys formalin", "Lipids only appear after boiling"],
      correctIdx: 1,
    },
    {
      stem: "Apple-green birefringence under polarised light after Congo red staining confirms:",
      explanation: "Congo red binds amyloid β-pleated sheets and exhibits characteristic apple-green birefringence under polarised light.",
      options: ["Collagen fibrosis", "Amyloidosis", "Haemosiderosis", "Melanosis"],
      correctIdx: 1,
    },
    "Tabulate eight special stains used in histopathology with the substance demonstrated and positive colour.",
    "Include Perls Prussian blue, Congo red (polarised!), PAS, Masson trichrome, Oil Red O (frozen section rule), ZN/Fite, Fontana–Masson, GMS, and Reticulin silver stain.",
    [
      ["Which stain demonstrates glycogen in liver and distinguishes it via diastase?", "PAS with/without diastase (glycogen disappears after diastase digestion)."],
      ["Stain used for Masson trichrome: collagen vs muscle colour?", "Collagen: Blue (or green); Muscle/RBCs: Red."],
    ]
  ),
  makePath(
    "surface-epithelial-tumors",
    "Surface epithelial ovarian tumours represent ~65–70% of all ovarian neoplasms and arise mainly from Mullerian-type cortical inclusion cysts; subtyped as serous, mucinous, endometrioid, clear cell, and Brenner.",
    10,
    [
      {
        key: "subtypes",
        heading: "Major Surface Epithelial Subtypes",
        md: "Originate from **coelomic surface epithelium / fallopian fimbrial epithelium**; graded **benign, borderline (low malignant potential), or malignant**.\n\n1. **Serous (~30%):** Tubal-type ciliated cells; **psammoma bodies**, **CA-125**, *TP53/BRCA* (high-grade).\n2. **Mucinous (~20–25%):** Large multiloculated mucinous cysts; *KRAS* mutation.\n3. **Endometrioid (~15%):** Tubular endometrial-like glands; associated with **endometriosis** & concurrent endometrial carcinoma.\n4. **Clear Cell (~5%):** Glycogen-rich **'hobnail' cells**; strongly linked to **endometriosis**, poor prognosis.\n5. **Brenner Tumour (~2%):** Solid grey-white benign tumour with **Walthard-like nests of transitional (urothelial) epithelium** with coffee-bean nuclei in dense stroma.",
      },
    ],
    {
      stem: "Nests of benign transitional (urothelial) epithelium embedded in dense ovarian fibrous stroma define:",
      explanation: "Brenner tumour is a mostly benign surface epithelial neoplasm containing coffee-bean-nucleated transitional cell nests.",
      options: ["Serous cystadenoma", "Endometrioid tumour", "Brenner tumour", "Clear cell carcinoma"],
      correctIdx: 2,
    },
    {
      stem: "Which two surface epithelial ovarian carcinomas are most strongly associated with endometriosis?",
      explanation: "Endometrioid and clear cell ovarian carcinomas frequently arise within ovarian endometriomas (endometriosis).",
      options: ["Serous and Brenner", "Endometrioid and clear cell", "Mucinous and Brenner", "Yolk sac and serous"],
      correctIdx: 1,
    },
    "Classify ovarian surface epithelial tumours and describe the distinguishing histological features of each subtype.",
    "1. Origin (coelomic/fimbrial epithelium) & 3-tier behaviour (benign/borderline/malignant).\n2. Five subtypes: serous (tubal, psammoma), mucinous (giant multilocular), endometrioid (endometriosis), clear cell (hobnail, endometriosis), Brenner (urothelial nests).",
    [
      ["Which classic cellular shape defines ovarian clear cell carcinoma?", "'Hobnail' cells (apical nuclei bulging into the lumen) with clear glycogen cytoplasm."],
      ["Single most useful serum biomarker for monitoring epithelial ovarian cancer?", "CA-125."],
    ]
  ),
  makePath(
    "thalassemia",
    "Thalassaemias are quantitative inherited defects in α- or β-globin synthesis causing ineffective erythropoiesis, target cells, severe microcytic anaemia, and marrow expansion ('crew-cut' skull).",
    15,
    [
      {
        key: "genetics",
        heading: "α- vs β-Thalassaemia Genetics & Types",
        md: "Autosomal recessive **quantitative** decrease in structurally normal globin chains → excess unmatched chains precipitate → **intramarrow destruction (ineffective erythropoiesis)** + splenic haemolysis.\n\n- **β-Thalassaemia (point mutations, chr 11):**\n  - **Minor (trait):** Heterozygous (`β/β⁺`), mild anaemia, **↑HbA₂ (>3.5%)** — diagnostic!\n  - **Major (Cooley anaemia):** Homozygous (`β⁰/β⁰`), transfusion-dependent from 6 months; **↑↑HbF, ↑HbA₂, zero HbA**.\n- **α-Thalassaemia (gene deletions, chr 16 — 4 α genes):**\n  - 1 del: Silent | 2 del: Trait | 3 del: **HbH disease (β₄ tetramers)** | 4 del: **Hydrops fetalis (Hb Bart's γ₄)** — incompatible with life.",
      },
      {
        key: "morphology",
        heading: "Smear, Radiology & Iron Overload",
        md: "- **Peripheral Smear:** Severe **microcytic hypochromic**, marked anisopoikilocytosis, **target cells**, **basophilic stippling**, nucleated RBCs.\n- **Skeletal Changes:** Marrow expansion → **'chipmunk' facies**, **'hair-on-end / crew-cut' skull X-ray**.\n- **Major cause of death:** **Secondary haemochromatosis** (iron overload → cardiac failure/cirrhosis) → treat with chelation (deferasirox/deferoxamine). Mentzer index (`MCV/RBC`) **<13** favours thalassaemia trait over IDA.",
      },
    ],
    {
      stem: "Which Hb electrophoresis finding confirms β-thalassaemia minor (trait)?",
      explanation: "Elevated HbA₂ (>3.5%) is the diagnostic hallmark of β-thalassaemia minor.",
      options: ["HbS >80%", "HbA₂ >3.5%", "Hb Bart's >90%", "Zero HbA and elevated HbH"],
      correctIdx: 1,
    },
    {
      stem: "Deletion of ALL FOUR α-globin genes produces which lethal neonatal haemoglobin?",
      explanation: "Four-gene deletion leaves only γ chains, which form Hb Bart's (γ₄) tetramers with ultra-high O₂ affinity → hydrops fetalis.",
      options: ["HbH (β₄)", "Hb Bart's (γ₄)", "HbF (α₂γ₂)", "HbA₂ (α₂δ₂)"],
      correctIdx: 1,
    },
    "Compare α- and β-thalassaemia and describe the peripheral smear, skeletal findings, and Hb electrophoresis in β-thalassaemia major.",
    "1. Definition (quantitative globin defect).\n2. β-thalassaemia (point mutations, chr 11: minor ↑HbA₂ vs major ↑↑HbF/no HbA).\n3. α-thalassaemia (deletions, chr 16: 1–4 gene clinical ladder including HbH & Hb Bart's).\n4. Smear (target cells, basophilic stippling, Mentzer <13), 'crew-cut' skull, secondary haemochromatosis.",
    [
      ["Formula and interpretation of Mentzer index?", "MCV / RBC count (millions): <13 favours thalassaemia trait; >13 favours iron deficiency anaemia."],
      ["Most common cause of death in transfusion-dependent β-thalassaemia major?", "Cardiac failure due to secondary iron overload (haemochromatosis)."],
    ]
  ),
  makePath(
    "tumor-markers",
    "Tumour markers (hormones, oncofoetal antigens, enzymes, mucins) are mainly used for monitoring therapy response, detecting recurrence, and prognosis — rarely for primary screening.",
    10,
    [
      {
        key: "table",
        heading: "High-Yield Tumour Markers Reference",
        md: "| Tumour Marker | Category | Principal Malignancy |\n|---|---|---|\n| **AFP** | Oncofoetal antigen | **HCC (hepatocellular ca)**, **yolk sac tumour** |\n| **CEA** | Oncofoetal antigen | **Colorectal**, gastric, pancreatic, breast, lung ca |\n| **PSA** | Enzyme / glycoprotein | **Prostate carcinoma** (monitoring; elevated in BPH/prostatitis too) |\n| **CA-125** | Mucin/glycoprotein | **Epithelial ovarian carcinoma** |\n| **CA 19-9** | Mucin/glycoprotein | **Pancreatic adenocarcinoma**, cholangiocarcinoma |\n| **CA 15-3** | Mucin/glycoprotein | **Breast carcinoma** (recurrence) |\n| **β-hCG** | Hormone | **Choriocarcinoma**, hydatidiform mole, testicular GCT |\n| **Calcitonin** | Hormone | **Medullary thyroid carcinoma** |\n| **VMA / HVA / Metanephrines** | Metabolites | **Neuroblastoma**, **phaeochromocytoma** |",
      },
      {
        key: "principle",
        heading: "Golden Rule",
        md: "Tumour markers generally **lack specificity for population screening** (benign diseases raise them too — e.g., cirrhosis raises AFP; pregnancy/endometriosis raises CA-125). Their strongest role is **tracking treatment response and early recurrence**.",
      },
    ],
    {
      stem: "Which tumour marker is classically elevated in both Hepatocellular Carcinoma and testicular Yolk Sac Tumour?",
      explanation: "Alpha-fetoprotein (AFP) is an oncofoetal antigen secreted by HCC and yolk sac (endodermal sinus) tumours.",
      options: ["CEA", "CA 19-9", "AFP", "Calcitonin"],
      correctIdx: 2,
    },
    {
      stem: "Serum calcitonin is a specific tumour marker used to detect and monitor:",
      explanation: "Medullary thyroid carcinoma arises from parafollicular C-cells, which secrete calcitonin.",
      options: ["Papillary thyroid carcinoma", "Medullary thyroid carcinoma", "Follicular thyroid carcinoma", "Anaplastic carcinoma"],
      correctIdx: 1,
    },
    "Define tumour markers, state their primary clinical uses, and tabulate eight important markers with their associated neoplasms.",
    "1. Definition & primary role (monitoring, recurrence, prognosis — not screening).\n2. Table: AFP, CEA, PSA, CA-125, CA 19-9, CA 15-3, β-hCG, Calcitonin (plus LDH/VMA/Bence Jones if helpful).\n3. False-positive benign examples (cirrhosis→AFP, BPH→PSA, smoking→CEA).",
    [
      ["Why is CEA unsuitable for colorectal cancer screening?", "Elevated in smokers, IBD, pancreatitis, and other cancers — low sensitivity/specificity in early disease."],
      ["Single marker linked to pancreatic adenocarcinoma?", "CA 19-9."],
    ]
  ),
  makePath(
    "ulcerative-colitis",
    "Ulcerative Colitis is a continuous mucosal/submucosal IBD starting at the rectum and extending proximally, marked by bloody diarrhoea, pseudopolyps, crypt abscesses, and high CRC risk.",
    14,
    [
      {
        key: "features",
        heading: "Gross, Microscopic Features & Key Contrast",
        md: "A chronic relapsing **continuous mucosal/submucosal** inflammatory bowel disease starting in the **rectum** and extending proximally (**no skip lesions; terminal ileum spared** except mild 'backwash ileitis').\n\n- **Presentation:** Persistent **bloody diarrhoea with mucus**, tenesmus, urgency.\n- **Gross:** Continuous diffuse ulceration, friable hyperaemic mucosa, **pseudopolyps** (regenerating mucosal islands), **loss of haustra ('lead-pipe' colon on barium)**.\n- **Microscopy:** Confined to **mucosa & submucosa** (muscularis propria spared!), **crypt abscesses** (neutrophils in crypt lumen), crypt branching/distortion, **NO granulomas**.",
      },
      {
        key: "complications",
        heading: "Complications & Extraintestinal Associations",
        md: "- **Toxic megacolon** (fulminant colonic dilatation → perforation risk).\n- **High risk of colorectal carcinoma** (after 8–10 years of pancolitis → dysplasia surveillance!).\n- **Primary Sclerosing Cholangitis (PSC)** — strongly linked (**p-ANCA+**).\n- Severe bleeding, stricture (rare vs Crohn).",
      },
    ],
    {
      stem: "A barium enema shows loss of colonic haustra giving a smooth 'lead-pipe' colon starting from the rectum. Diagnosis?",
      explanation: "Chronic continuous ulcerative colitis destroys normal haustral folds, producing a featureless lead-pipe appearance.",
      options: ["Crohn disease", "Ulcerative colitis", "Amoebic colitis", "Diverticulosis"],
      correctIdx: 1,
    },
    {
      stem: "Which hepatobiliary condition is classically associated with Ulcerative Colitis and p-ANCA positivity?",
      explanation: "Primary Sclerosing Cholangitis (PSC) shows strong association with ulcerative colitis (~70–80% of PSC patients have UC).",
      options: ["Primary biliary cholangitis", "Primary sclerosing cholangitis", "Wilson disease", "Autoimmune hepatitis type 2"],
      correctIdx: 1,
    },
    "Describe the gross, microscopic features, and complications of Ulcerative Colitis, contrasting it with Crohn disease.",
    "1. Continuous rectal-based mucosal/submucosal disease (no skip lesions).\n2. Gross: pseudopolyps, friable mucosa, 'lead-pipe' colon.\n3. Microscopy: crypt abscesses, crypt distortion, mucin depletion, no granulomas.\n4. Complications: toxic megacolon, dysplasia→CRC, PSC (p-ANCA+).\n5. Brief table contrasting with Crohn (depth, skip lesions, granulomas, fistulae).",
    [
      ["What are 'pseudopolyps' in ulcerative colitis?", "Islands of surviving/regenerating mucosa protruding above surrounding deep ulcerated tissue."],
      ["Key autoantibody associated with ulcerative colitis?", "p-ANCA (perinuclear anti-neutrophil cytoplasmic antibody)."],
    ]
  ),
];
