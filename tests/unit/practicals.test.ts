import { describe, it, expect } from "vitest";
import { classifyZoneDiameter, evaluatePrescriptionChecklist } from "@/lib/lab-evaluators";

describe("Kirby-Bauer AST zone classification", () => {
  it("classifies sensitive, intermediate, and resistant breakpoints accurately", () => {
    expect(classifyZoneDiameter(24, 21, 14)).toBe("S");
    expect(classifyZoneDiameter(18, 21, 15)).toBe("I");
    expect(classifyZoneDiameter(14, 22, 21)).toBe("R");
  });
});

describe("prescription checklist evaluator", () => {
  it("scores complete generic prescriptions with required safety warning", () => {
    const res = evaluatePrescriptionChecklist(
      {
        genericName: "Glyceryl Trinitrate (GTN)",
        dosageForm: "Tablet",
        strength: "0.5 mg",
        route: "Sublingual",
        frequency: "PRN every 5 min",
        duration: "As needed",
        precaution: "Avoid sildenafil / PDE-5 inhibitors",
        counselling: "Sit down before taking",
      },
      ["glyceryl trinitrate", "gtn"],
      "sildenafil"
    );
    expect(res.score).toBe(6);
    expect(res.maxScore).toBe(6);
  });

  it("flags missing safety counselling and wrong drug names", () => {
    const res = evaluatePrescriptionChecklist(
      {
        genericName: "Paracetamol",
        dosageForm: "Tablet",
        strength: "500 mg",
        route: "Oral",
        frequency: "TDS",
        duration: "3 days",
        precaution: "",
        counselling: "",
      },
      ["ferrous"],
      "black"
    );
    expect(res.score).toBe(4);
  });
});
