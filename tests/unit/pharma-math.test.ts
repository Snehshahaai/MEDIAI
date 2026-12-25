import { describe, it, expect } from "vitest";
import { computePkMetrics, generateDrcCurve, generatePkCurve } from "@/lib/pharma-math";

describe("pharmacokinetics math engine", () => {
  it("computes accurate t½, loading dose, and maintenance dose", () => {
    const m = computePkMetrics({
      vdL: 40,
      clLPerHr: 4,
      bioavailability: 0.8,
      targetCssMgL: 10,
      tauHr: 8,
    });
    expect(m.kePerHr).toBeCloseTo(0.1, 4);
    expect(m.halfLifeHr).toBeCloseTo(6.93, 2);
    expect(m.loadingDoseMg).toBeCloseTo(500, 1);
    expect(m.maintenanceDoseMg).toBeCloseTo(400, 1);
    expect(m.timeToSteadyStateHr).toBeCloseTo(31.185, 2);
  });

  it("generates monotonic-length 48-hour plasma curve starting at loading dose", () => {
    const curve = generatePkCurve({
      vdL: 40,
      clLPerHr: 4,
      bioavailability: 1,
      targetCssMgL: 10,
      tauHr: 8,
    });
    expect(curve.length).toBeGreaterThan(50);
    expect(curve[0].withLoading).toBeCloseTo(10, 1);
  });
});

describe("dose-response curve math engine", () => {
  it("preserves Emax under competitive antagonism while shifting right", () => {
    const curve = generateDrcCurve({
      baseEmax: 100,
      baseEc50: 10,
      mode: "competitive",
      antagonistFactor: 10,
    });
    const highDose = curve[curve.length - 1];
    expect(highDose.modifiedEffect).toBeGreaterThan(95);
    const midDose = curve.find((p) => p.logDose === 1.0)!;
    expect(midDose.modifiedEffect).toBeLessThan(midDose.baselineEffect);
  });

  it("reduces Emax under non-competitive antagonism", () => {
    const curve = generateDrcCurve({
      baseEmax: 100,
      baseEc50: 10,
      mode: "noncompetitive",
      antagonistFactor: 6,
    });
    const highDose = curve[curve.length - 1];
    expect(highDose.modifiedEffect).toBeLessThan(60);
  });
});
