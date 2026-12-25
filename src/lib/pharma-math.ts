/**
 * Pure pharmacokinetic & pharmacodynamic educational calculation helpers.
 * Strictly for MBBS conceptual learning — never for clinical dosing decisions.
 */

export interface PkParams {
  vdL: number; // Volume of distribution (L)
  clLPerHr: number; // Clearance (L/hr)
  bioavailability: number; // Fraction F in (0, 1]
  targetCssMgL: number; // Target steady-state plasma concentration (mg/L)
  tauHr: number; // Dosing interval (hours)
}

export interface PkMetrics {
  kePerHr: number;
  halfLifeHr: number;
  loadingDoseMg: number;
  maintenanceDoseMg: number;
  timeToSteadyStateHr: number;
}

export function computePkMetrics(params: PkParams): PkMetrics {
  const safeVd = Math.max(1, params.vdL);
  const safeCl = Math.max(0.1, params.clLPerHr);
  const safeF = Math.min(1, Math.max(0.05, params.bioavailability));
  const safeCss = Math.max(0.5, params.targetCssMgL);
  const safeTau = Math.max(1, params.tauHr);

  const kePerHr = safeCl / safeVd;
  const halfLifeHr = (0.693 * safeVd) / safeCl;
  const loadingDoseMg = (safeVd * safeCss) / safeF;
  const maintenanceDoseMg = (safeCl * safeCss * safeTau) / safeF;
  const timeToSteadyStateHr = 4.5 * halfLifeHr;

  return {
    kePerHr,
    halfLifeHr,
    loadingDoseMg,
    maintenanceDoseMg,
    timeToSteadyStateHr,
  };
}

/**
 * Generates first-order repetitive IV-equivalent bolus concentration-time points
 * comparing maintenance-only accumulation vs loading dose + maintenance.
 */
export function generatePkCurve(params: PkParams, totalHours = 48): {
  hour: number;
  withoutLoading: number;
  withLoading: number;
  targetCss: number;
}[] {
  const metrics = computePkMetrics(params);
  const ke = metrics.kePerHr;
  const safeTau = Math.max(1, params.tauHr);
  const stepJump = (metrics.maintenanceDoseMg * params.bioavailability) / params.vdL;
  const loadingJump = (metrics.loadingDoseMg * params.bioavailability) / params.vdL;

  const points: {
    hour: number;
    withoutLoading: number;
    withLoading: number;
    targetCss: number;
  }[] = [];

  const dt = 0.5;
  let cNoLoad = 0;
  let cLoad = 0;
  let nextDose = 0;

  for (let t = 0; t <= totalHours; t += dt) {
    if (t >= nextDose - 1e-6) {
      cNoLoad += stepJump;
      cLoad += t === 0 ? loadingJump : stepJump;
      nextDose += safeTau;
    }

    points.push({
      hour: Number(t.toFixed(1)),
      withoutLoading: Number(cNoLoad.toFixed(2)),
      withLoading: Number(cLoad.toFixed(2)),
      targetCss: Number(params.targetCssMgL.toFixed(2)),
    });

    const decay = Math.exp(-ke * dt);
    cNoLoad *= decay;
    cLoad *= decay;
  }

  return points;
}

export type DrcMode = "baseline" | "competitive" | "noncompetitive" | "partial";

export interface DrcPoint {
  logDose: number;
  doseLabel: string;
  baselineEffect: number;
  modifiedEffect: number;
}

/**
 * Computes standard Hill / Emax sigmoid response curve for educational comparison.
 */
export function generateDrcCurve(options: {
  baseEmax: number;
  baseEc50: number;
  mode: DrcMode;
  antagonistFactor: number; // >= 1 (shifts EC50 for competitive; divides Emax for non-competitive)
}): DrcPoint[] {
  const { baseEmax, baseEc50, mode, antagonistFactor } = options;
  const safeFactor = Math.max(1, antagonistFactor);
  const points: DrcPoint[] = [];

  for (let logD = -2; logD <= 4; logD += 0.2) {
    const dose = Math.pow(10, logD);
    const baselineEffect = (baseEmax * dose) / (baseEc50 + dose);

    let modifiedEffect = baselineEffect;
    if (mode === "competitive") {
      const shiftedEc50 = baseEc50 * safeFactor;
      modifiedEffect = (baseEmax * dose) / (shiftedEc50 + dose);
    } else if (mode === "noncompetitive") {
      const reducedEmax = baseEmax / (1 + (safeFactor - 1) * 0.35);
      modifiedEffect = (reducedEmax * dose) / (baseEc50 + dose);
    } else if (mode === "partial") {
      const partialEmax = baseEmax * 0.55;
      modifiedEffect = (partialEmax * dose) / (baseEc50 + dose);
    }

    points.push({
      logDose: Number(logD.toFixed(1)),
      doseLabel: `${dose >= 1 ? dose.toFixed(0) : dose.toFixed(2)}`,
      baselineEffect: Number(baselineEffect.toFixed(1)),
      modifiedEffect: Number(modifiedEffect.toFixed(1)),
    });
  }

  return points;
}
