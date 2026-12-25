export type AstInterpretation = "S" | "I" | "R";

export function classifyZoneDiameter(
  measuredMm: number,
  susceptibleMinMm: number,
  resistantMaxMm: number
): AstInterpretation {
  if (measuredMm >= susceptibleMinMm) return "S";
  if (measuredMm <= resistantMaxMm) return "R";
  return "I";
}

export interface RxDraft {
  genericName: string;
  dosageForm: string;
  strength: string;
  route: string;
  frequency: string;
  duration: string;
  precaution: string;
  counselling: string;
}

export function evaluatePrescriptionChecklist(
  draft: RxDraft,
  requiredGenericTokens: string[],
  requiredSafetyToken: string
): { score: number; maxScore: number; checks: { label: string; passed: boolean }[] } {
  const genericLower = draft.genericName.toLowerCase();
  const safetyBlob = `${draft.precaution} ${draft.counselling}`.toLowerCase();

  const checks = [
    {
      label: "Generic drug name matches recommended agent",
      passed: requiredGenericTokens.some((tok) => genericLower.includes(tok.toLowerCase())),
    },
    {
      label: "Dosage form specified (tablet/capsule/syrup)",
      passed: draft.dosageForm.trim().length >= 2,
    },
    {
      label: "Strength / dose included",
      passed: /\d/.test(draft.strength),
    },
    {
      label: "Route of administration stated",
      passed: draft.route.trim().length >= 2,
    },
    {
      label: "Frequency and duration completed",
      passed: draft.frequency.trim().length >= 2 && draft.duration.trim().length >= 2,
    },
    {
      label: `Key safety precaution or counselling noted ("${requiredSafetyToken}")`,
      passed: safetyBlob.includes(requiredSafetyToken.toLowerCase()),
    },
  ];

  const score = checks.filter((c) => c.passed).length;
  return { score, maxScore: checks.length, checks };
}
