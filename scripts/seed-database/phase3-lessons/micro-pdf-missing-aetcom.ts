import type { MissingMicroTopicSeed } from "./micro-pdf-missing-cases";

function makeAetcom(
  slug: string,
  title: string,
  originalImpName: string,
  summary: string,
  coreConcept: string,
  microLabApplication: string,
  mcq: { stem: string; explanation: string; options: [string, string, string, string]; correctIdx: 0 | 1 | 2 | 3 },
  saqStem: string,
  saqOutline: string,
  flashcards: [string, string][]
): MissingMicroTopicSeed {
  return {
    chapterSlug: "aetcom-module-microbiology",
    chapterTitle: "AETCOM Module (Paper I & II Syllabus)",
    unitSlug: "general-microbiology-imps",
    slug,
    title,
    originalImpName,
    impPriorityStars: null,
    summary,
    estimatedMinutes: 8,
    extractionPage: 11,
    sections: [
      { sectionKey: "core_principles", heading: "Core AETCOM Principles", contentMd: coreConcept },
      { sectionKey: "microbiology_application", heading: "Application in Clinical Microbiology & Laboratory Practice", contentMd: microLabApplication },
    ],
    mcqs: [
      {
        ...mcq,
        difficulty: "FOUNDATION",
      },
    ],
    saq: { stem: saqStem, modelAnswerOutline: saqOutline, marks: 5 },
    flashcards,
  };
}

export const MISSING_MICRO_AETCOM: MissingMicroTopicSeed[] = [
  makeAetcom(
    "aetcom-2-1-foundations-of-communications",
    "2.1 The foundations of Communications",
    "2.1 The foundations of Communications (AETCOM)",
    "Core principles of effective doctor–patient communication: active listening, empathy, open-ended questioning, non-verbal cues, and plain language.",
    "Effective communication builds trust, improves adherence, reduces diagnostic error, and lowers medicolegal risk.\n\n- **Verbal skills:** Open-ended questions, avoiding medical jargon, summarising & 'teach-back' checks.\n- **Non-verbal skills:** Eye contact, open posture, calm tone, unhurried silence.\n- **Active listening & empathy:** Acknowledge emotions before offering facts (e.g., **NURSE** statements: Naming, Understanding, Respecting, Supporting, Exploring).\n- **Structured breaking bad news:** **SPIKES** framework (Setting, Perception, Invitation, Knowledge, Empathy, Strategy).",
    "- Explaining proper **specimen collection** (e.g., clean-catch mid-stream urine or sputum vs saliva) clearly so samples remain valid.\n- Counselling sensitively around **HIV, STI, TB, or antibiotic stewardship** (why viral URTI does *not* need antibiotics).",
    {
      stem: "In the SPIKES protocol for breaking bad news, what does the letter 'P' represent?",
      explanation: "Perception asks what the patient already knows or suspects before delivering new information.",
      options: ["Prescription", "Perception", "Privacy only", "Prognosis first"],
      correctIdx: 1,
    },
    "Write a short note on the foundations of doctor–patient communication and apply it to counselling a patient for an HIV test.",
    "1. Verbal & non-verbal elements + active listening.\n2. Empathy & teach-back.\n3. SPIKES framework for sensitive/bad news.\n4. Application: pre-test HIV counselling (privacy, voluntary consent, plain language, confidentiality).",
    [
      ["What do the letters of SPIKES stand for?", "Setting, Perception, Invitation, Knowledge, Empathy, Strategy & Summary."],
      ["Single easiest method to verify a patient understood instructions for sputum/MSU collection?", "The 'teach-back' method (ask the patient to explain it back in their own words)."],
    ]
  ),
  makeAetcom(
    "aetcom-2-2-foundations-of-bioethics",
    "2.2 The foundations of Bioethics",
    "2.2 The foundations of Bioethics (AETCOM)",
    "Four pillars of biomedical ethics (Beauchamp & Childress): Autonomy, Beneficence, Non-maleficence, and Justice.",
    "1. **Autonomy:** Respecting a competent patient's right to make informed decisions about their own body and care (**informed consent & right to refuse**).\n2. **Beneficence:** Acting actively in the patient's best interest.\n3. **Non-maleficence (*primum non nocere*):** Avoiding unnecessary or foreseeable harm.\n4. **Justice:** Fair, equitable distribution of healthcare resources, tests, and treatments without discrimination.",
    "- Ensuring **informed consent** prior to sensitive testing (e.g., HIV).\n- Practising **antimicrobial stewardship** (balances individual beneficence with societal justice & non-maleficence against AMR!).\n- Avoiding **stigmatisation** of patients with TB, leprosy, HIV, or STIs.",
    {
      stem: "Which pillar of bioethics directly supports a patient's right to accept or refuse a diagnostic test after full disclosure?",
      explanation: "Autonomy recognises self-determination and underpins valid informed consent.",
      options: ["Justice", "Beneficence", "Autonomy", "Futility"],
      correctIdx: 2,
    },
    "Enumerate and explain the four pillars of bioethics with one example of each from infectious disease or microbiology practice.",
    "1. Autonomy (HIV test consent).\n2. Beneficence (prompt empiric antibiotics in sepsis).\n3. Non-maleficence (stopping unnecessary broad-spectrum drugs / safe needle handling).\n4. Justice (fair vaccine/antibiotic access & infection control for all).",
    [
      ["Name the four cardinal principles of biomedical ethics.", "Autonomy, Beneficence, Non-maleficence, and Justice."],
      ["Which ethical principle directly prohibits falsifying or leaking lab results?", "Non-maleficence (and respect for autonomy/confidentiality)."],
    ]
  ),
  makeAetcom(
    "aetcom-2-3-health-care-as-a-right",
    "2.3 Health care as a right",
    "2.3 Health care as a right (AETCOM)",
    "Healthcare as a fundamental human right (WHO, Article 21 India) encompassing availability, accessibility, acceptability, and quality — including essential diagnostics and vaccines.",
    "Under WHO principles and Indian constitutional jurisprudence (**Article 21 — Right to Life**), access to timely, affordable, dignified healthcare is recognised as a core human right.\n\n- **AAAQ Framework:** **A**vailability, **A**ccessibility (geographic, financial, non-discriminatory), **A**cceptability (culturally respectful), **Q**uality (evidence-based & safe).\n- **Equity vs Equality:** Prioritising marginalised/rural populations facing higher infectious disease burden.",
    "- Free public-sector diagnostics and treatment under **NTEP (TB)**, **NACO (HIV)**, **UIP (Vaccines)**, and **National Vector Borne Disease Control Programme**.\n- Right of every patient to accurate, timely, quality-controlled lab reports regardless of socioeconomic status.",
    {
      stem: "Which four components define the WHO AAAQ framework for the right to healthcare?",
      explanation: "Healthcare must be Available, Accessible, Acceptable, and of good Quality.",
      options: ["Accuracy, Autonomy, Audit, Quarantine", "Availability, Accessibility, Acceptability, Quality", "Authority, Affordability, Asepsis, Quantity", "Action, Assessment, Advocacy, Queue"],
      correctIdx: 1,
    },
    "Discuss healthcare as a human right with special reference to infectious disease control programmes in India.",
    "1. Article 21 (India) & WHO definition.\n2. AAAQ framework.\n3. Equity vs equality.\n4. Examples: free TB diagnosis/drugs (NTEP), free ART (NACO), universal childhood immunisation (UIP), quality lab diagnostics.",
    [
      ["Constitutional article in India encompassing the right to emergency healthcare?", "Article 21 (Right to Life and Personal Liberty)."],
      ["Key difference between 'equality' and 'equity' in health access?", "Equality gives identical resources to all; equity allocates resources based on need to achieve fair outcomes."],
    ]
  ),
  makeAetcom(
    "aetcom-2-4-working-in-a-health-care-team",
    "2.4 Working in a health care team",
    "2.4 Working in a health care team (AETCOM)",
    "Effective interprofessional collaboration, clear role respect, closed-loop communication, and shared accountability among clinicians, microbiologists, nurses, and lab staff.",
    "Modern patient safety depends on coordinated **interprofessional teams** rather than isolated silos:\n- Clear roles & mutual respect (physicians, nurses, pharmacists, microbiologists, lab technicians, housekeeping/BMW staff).\n- **Closed-loop communication** & **SBAR** (**S**ituation, **B**ackground, **A**ssessment, **R**ecommendation) during critical handovers.\n- Psychological safety to speak up about breaches (e.g., hand hygiene, PPE, needle-stick injuries, labelling errors).",
    "- **Hospital Infection Control Committee (HICC):** Jointly run by microbiologists, clinicians, nursing officers, and sanitation leads.\n- **Critical-value alerting:** Lab immediately calls the treating team for positive **blood cultures, CSF Gram stains, or AFB smears**.",
    {
      stem: "What does the 'R' in the SBAR clinical handover tool stand for?",
      explanation: "SBAR stands for Situation, Background, Assessment, and Recommendation.",
      options: ["Records", "Recommendation", "Requisition", "Referral only"],
      correctIdx: 1,
    },
    "Describe the elements of effective teamwork in a hospital and illustrate how clinical teams collaborate with the microbiology department.",
    "1. Principles (mutual respect, shared goals, role clarity, accountability).\n2. SBAR & closed-loop communication.\n3. Microbiology examples: HICC hand hygiene/BMW audits, critical value phone alerts (blood/CSF), antimicrobial stewardship ward rounds.",
    [
      ["What is the SBAR handover framework?", "Situation, Background, Assessment, Recommendation."],
      ["Who coordinates hospital-wide HAI surveillance and antimicrobial stewardship?", "The multidisciplinary Hospital Infection Control Committee (HICC), led with the clinical microbiologist."],
    ]
  ),
  makeAetcom(
    "aetcom-2-5-bioethics-autonomy-decision-making-1",
    "2.5 Bioethics continued: Case study on patient autonomy & decision making",
    "2.5 Bioethics continued: Case study on patient autonomy & decision making",
    "Evaluating decision-making capacity, valid informed consent, and balancing patient autonomy against beneficence in infectious disease scenarios (Module 2.5).",
    "Valid **Informed Consent** requires **4 essential elements**:\n1. **Decision-making capacity** (understand, appreciate, reason, communicate choice).\n2. **Adequate disclosure** (diagnosis, purpose, benefits, risks, alternatives).\n3. **Voluntariness** (free from coercion/manipulation).\n4. **Comprehension & explicit authorisation**.\n\nA competent adult may refuse life-saving therapy **even when doctors disagree** (autonomy > paternalism).",
    "- **Case reflection:** An adult patient with suspected pulmonary TB or HIV refuses consent for testing — explore fears/stigma empathetically, explain consequences clearly, respect autonomy while addressing public-health duty ethically (infection control/education).",
    {
      stem: "Which element is NOT a required component of valid informed consent?",
      explanation: "Valid consent requires capacity, disclosure, comprehension, and voluntariness — never coercion or physician-only authority.",
      options: ["Decision-making capacity", "Adequate disclosure of risks & benefits", "Voluntariness", "Approval by hospital billing office"],
      correctIdx: 3,
    },
    "Enumerate the essential elements of informed consent and discuss how to respond ethically if a competent patient refuses a recommended diagnostic test.",
    "1. Four elements (capacity, disclosure, understanding, voluntariness).\n2. Distinguish refusal vs lack of capacity.\n3. Empathetic dialogue: explore fears, correct misconceptions, document refusal respectfully, avoid coercion.",
    [
      ["Four abilities required to prove decision-making capacity?", "Understand, Appreciate consequences, Reason through options, and Communicate a consistent choice."],
      ["Paternalism vs Autonomy?", "Paternalism overrides a patient's wishes 'for their own good'; autonomy respects the informed patient's own choice."],
    ]
  ),
  makeAetcom(
    "aetcom-2-6-bioethics-autonomy-decision-making-2",
    "2.6 Bioethics continued: Case study on patient autonomy & decision making",
    "2.6 Bioethics continued: Case study on patient autonomy & decision making",
    "Navigating ethical dilemmas involving surrogate decision-making, advance directives, and confidentiality limits (Module 2.6).",
    "When a patient **lacks decision-making capacity** (e.g., severe meningitis, septic encephalopathy, unconsciousness):\n- **Substituted judgement standard:** Surrogate decides what the *patient themselves* would have wanted.\n- **Best-interests standard:** Used when the patient's prior wishes are unknown.\n- **Public-health balance:** Autonomy may be legally limited strictly to prevent serious imminent harm to others (e.g., mandatory isolation in certain notifiable outbreaks, following due process).",
    "- **Emergency consent exception:** Lifesaving urgent procedures (e.g., emergency LP/airway/antibiotics in unconscious patient) proceed under implied consent when delay causes death/irreversible harm.",
    {
      stem: "When an unconscious patient's prior preferences are unknown, which standard guides surrogate decision-making?",
      explanation: "The best-interests standard guides clinicians and surrogates to choose what a reasonable person would consider maximally beneficial.",
      options: ["Substituted judgement", "Best-interests standard", "Doctor's personal convenience", "Financial cost alone"],
      correctIdx: 1,
    },
    "Distinguish between the substituted judgement standard and the best-interests standard for patients who lack capacity.",
    "1. Assessing temporary vs permanent incapacity.\n2. Substituted judgement (follows known prior values/directives).\n3. Best-interests (objective benefit–burden when wishes unknown).\n4. Emergency implied consent example (acute meningitis/sepsis).",
    [
      ["What is an Advance Directive / Living Will?", "A legal document specifying a person's future healthcare wishes in case they later lose decision-making capacity."],
      ["Can a physician proceed with urgent lifesaving treatment on an unconscious unaccompanied patient?", "Yes — under the emergency/implied consent exception, acting in the patient's best interest."],
    ]
  ),
  makeAetcom(
    "aetcom-2-7-bioethics-autonomy-decision-making-3",
    "2.7 Bioethics continued: Case study on patient autonomy & decision making",
    "2.7 Bioethics continued: Case study on patient autonomy & decision making",
    "Shared decision-making, truth-telling (veracity), handling discordant family requests ('collusion'), and culturally sensitive consent (Module 2.7).",
    "**Shared Decision-Making (SDM):** Clinician supplies evidence-based options/risks; patient supplies personal values/goals → collaborative plan.\n\n- **Veracity (Truth-telling):** Patients have a moral right to truthful information about their diagnosis.\n- **Handling family collusion ('Don't tell the patient'):** Validate family's protective love; gently clarify the patient's autonomous right to know if they wish; ask the patient *how much* they want to know (**stepwise disclosure**).",
    "- **Microbiology example:** A family asks the doctor to hide a newly diagnosed **MDR-TB or HIV** result from the adult patient — ethically, the patient must be informed privately and sensitively to enable treatment, adherence, and protection of contacts.",
    {
      stem: "What is the ethically preferred first step when a family requests that a serious diagnosis be hidden from a competent adult patient?",
      explanation: "Acknowledge the family's concern, explore why they ask, explain the patient's right to know, and sensitively ask the patient how much information they wish to receive.",
      options: ["Immediately promise never to tell the patient", "Explore the family's concerns and uphold the patient's right to decide how much to know", "Blur out the diagnosis abruptly to both", "Discharge the patient immediately"],
      correctIdx: 1,
    },
    "How should a doctor ethically manage a request from family members to withhold a serious diagnosis (e.g., HIV/MDR-TB) from a competent adult patient?",
    "1. Recognise collusion conflict (autonomy/veracity vs family beneficence).\n2. Validate family intentions empathetically.\n3. Explain legal/ethical duty to respect patient's right to information.\n4. Ask patient privately about information preferences & offer stepwise supportive disclosure.",
    [
      ["Define 'collusion' in clinical communication.", "A secretive agreement between family and/or clinician to withhold a serious diagnosis or prognosis from a competent patient."],
      ["Core ethical duty requiring honesty with patients?", "Veracity (truth-telling)."],
    ]
  ),
  makeAetcom(
    "aetcom-2-8-family-member-of-a-sick-patient",
    "2.8 What does it mean to be family member of a sick patient?",
    "2.8 What does it mean to be family member of a sick patient? (AETCOM)",
    "Understanding emotional distress, caregiver burden, financial strain, uncertainty, and need for compassionate family-centred communication.",
    "Serious illness affects the **entire family ecosystem**, not only the patient:\n- **Emotional impact:** Fear, guilt, anxiety, anticipatory grief, helplessness.\n- **Practical burdens:** Lost wages, travel/lodging costs, juggling work & children, disrupted sleep.\n- **Caregiver burnout:** Physical exhaustion & depression during prolonged ICU/chronic illness (e.g., MDR-TB, HIV, meningitis).\n- **Doctor's role:** Regular honest updates, plain language, realistic timelines, respectful acknowledgment of carers' sacrifices, social-work referrals.",
    "- Explaining **isolation precautions** kindly (e.g., TB/COVID-19) so families feel **supported rather than abandoned or blamed**.\n- Teaching caregivers safe **home hygiene & medication adherence** without fear-mongering.",
    {
      stem: "Which practical action best reduces anxiety and mistrust among family members of a hospitalised critically ill patient?",
      explanation: "Scheduled, empathetic, plain-language updates give families clarity and build trust even when prognosis is guarded.",
      options: ["Avoiding eye contact in corridors", "Scheduled, honest, plain-language updates with space for questions", "Using complex Latin medical terminology", "Promising guaranteed rapid recovery"],
      correctIdx: 1,
    },
    "Write a short reflective note on the psychological, social, and financial challenges faced by family members of a seriously ill patient and how physicians can support them.",
    "1. Emotional (fear, grief, guilt), practical/financial (catastrophic costs, missed work), caregiver fatigue.\n2. Communication strategies (scheduled updates, plain language, compassion, non-judgmental listening).\n3. Connecting with financial schemes/social support & respecting cultural values.",
    [
      ["Why must isolation precautions be explained empathetically to families?", "Unexplained isolation triggers stigma, fear, and feelings of abandonment in both patient and relatives."],
      ["Key principle of family-centred care?", "Treating family members as valued partners in communication, support, and care planning (with patient consent)."],
    ]
  ),
  makeAetcom(
    "aetcom-2-9-respect-for-patient-samples",
    "2.9 Demonstration of respect for patient samples sent for laboratory investigations",
    "2.9 Demonstration of respect for patient samples sent for laboratory investigations (AETCOM)",
    "Every blood, CSF, urine, sputum, or tissue sample represents a living patient — requiring careful labelling, chain-of-custody, dignity, proper transport, and zero negligence.",
    "A clinical specimen is **an extension of the patient's body**, never 'just a tube or jar':\n- **Pre-analytical integrity:** Verify **two unique patient identifiers** at bedside; correct container/anticoagulant/volume; tight leak-proof cap.\n- **Dignity & care:** Handle respectfully without careless spills, jokes, or unnecessary repeat painful draws (e.g., precious **CSF, bone marrow, neonatal blood**!).\n- **Timely transport & biosafety:** Biohazard bag, upright rack, temperature control, **immediate delivery** to avoid degradation.\n- **Safe disposal:** Segregate residual samples strictly under **BMW Rules 2016** once reporting is complete.",
    "- Pre-analytical errors account for **60–70% of all lab errors**!\n- Losing or mislabelling a **CSF or blood culture** delays lifesaving antibiotics for sepsis/meningitis and harms the patient directly.",
    {
      stem: "Which stage accounts for the LARGEST share (60–70%) of total errors in clinical laboratory testing?",
      explanation: "Pre-analytical errors (mislabelling, wrong tube, delayed transport, haemolysis, improper collection) dominate laboratory errors.",
      options: ["Pre-analytical phase", "Analytical phase", "Post-analytical phase only", "Billing phase"],
      correctIdx: 0,
    },
    "Why must laboratory specimens be treated with professional respect? Outline five essential pre-analytical responsibilities of a clinician/student handling patient samples.",
    "1. Sample = extension of patient; dignity & trust.\n2. Pre-analytical accuracy (60–70% of errors).\n3. Five steps: bedside ID (2 identifiers), proper aseptic collection/container, leak-proof upright transport, timely delivery, documenting clinical history + BMW disposal.",
    [
      ["Why is a mislabelled CSF sample considered a critical ethical and safety failure?", "It can lead to false diagnosis, wrong treatment for two patients simultaneously, and demands a painful repeat lumbar puncture."],
      ["Minimum patient identifiers required on every specimen label?", "At least two independent identifiers (e.g., full name + unique hospital ID/UHID or date of birth)."],
    ]
  ),
  makeAetcom(
    "aetcom-2-10-confidentiality-patient-identity-lab-result",
    "2.10 Confidentiality pertaining to patient's identity in laboratory result",
    "2.10 Confidentiality pertaining to patient's identity in laboratory result (AETCOM)",
    "Strict legal and ethical obligation to protect patient identity and sensitive diagnostic reports (HIV, STIs, TB, hepatitis) — including narrow lawful exceptions.",
    "**Confidentiality** protects patient dignity, prevents stigma/discrimination, and encourages patients to seek testing honestly.\n\n- **Practical safeguards:**\n  - Sealed envelopes / password-protected LIS portals — **never shout sensitive results across a ward or corridor**!\n  - De-identify slides/reports used for **teaching, logbooks, or social media** (never post patient photos/names online!).\n  - Share results strictly on a **'need-to-know' clinical basis**.\n- **Narrow lawful/ethical exceptions (India):**\n  1. **Mandatory public-health notification** (e.g., notifiable diseases: TB, dengue, cholera, acute flaccid paralysis).\n  2. **Court order / legal subpoena**.\n  3. **Imminent serious risk of harm to an identifiable third party** (after counselling fails — e.g., spouse exposure, per Supreme Court *Mr. X v Hospital Z* principles & HIV Act 2017 safeguards).",
    "- Under **India's HIV & AIDS (Prevention and Control) Act, 2017**, disclosing a person's HIV status without informed consent (outside strict legal exceptions) is a **punishable offence** — use coded identifiers (PID numbers) at ICTCs!",
    {
      stem: "Which practice best protects patient confidentiality when using a microbiology report for MBBS student case teaching?",
      explanation: "Remove all direct and indirect identifiers (name, UHID, face, address, unique rare dates) before presenting in teaching or slides.",
      options: ["Leave the patient's name and phone number visible", "Completely de-identify the report and obtain consent if identifiable", "Post the screenshot in a public WhatsApp group", "Announce results in the waiting hall"],
      correctIdx: 1,
    },
    "Explain the importance of confidentiality in laboratory reporting, list four safeguards used in microbiology labs, and note narrow exceptions to disclosure.",
    "1. Rationale (dignity, trust, anti-stigma, HIV Act 2017).\n2. Lab safeguards: coded PIDs, sealed/password-protected reports, private counselling, de-identified teaching material, no corridor talk.\n3. Exceptions: patient consent, notifiable public-health reporting (anonymised/authorised), court order, serious imminent harm to identifiable third party.",
    [
      ["Why do ICTC centres label HIV test tubes with coded PID numbers rather than full names?", "To prevent accidental breaches of confidentiality and HIV-related stigma/discrimination inside busy hospitals."],
      ["Key legislation protecting confidentiality of HIV-positive persons in India?", "The HIV and AIDS (Prevention and Control) Act, 2017."],
    ]
  ),
];
