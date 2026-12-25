import { describe, it, expect } from "vitest";
import { getInteractiveLinksForTopic } from "@/lib/topic-studio-links";

describe("topic interactive studio cross-links", () => {
  it("links Iron Deficiency Anaemia to 3D RBC viewer and Anaemia Lab", () => {
    const links = getInteractiveLinksForTopic(
      "pathology",
      "iron-deficiency-anaemia",
      "Iron Deficiency Anaemia"
    );
    expect(links.some((l) => l.href === "/interactive?tool=rbc3d")).toBe(true);
    expect(links.some((l) => l.href === "/practicals?lab=anaemia")).toBe(true);
  });

  it("links Beta-Blockers to 3D GPCR viewer and DRC simulator", () => {
    const links = getInteractiveLinksForTopic(
      "pharmacology",
      "beta-blockers",
      "Beta-Blockers (Propranolol, Metoprolol)"
    );
    expect(links.some((l) => l.href === "/interactive?tool=gpcr3d")).toBe(true);
    expect(links.some((l) => l.href === "/interactive?tool=drc")).toBe(true);
  });

  it("links Enteric Fever / Salmonella to 3D Bacterial Cell and Gram Stain Lab", () => {
    const links = getInteractiveLinksForTopic(
      "microbiology",
      "salmonella-enteric-fever",
      "Salmonella & Enteric Fever"
    );
    expect(links.some((l) => l.href === "/interactive?tool=cell3d")).toBe(true);
    expect(links.some((l) => l.href === "/interactive?tool=gram")).toBe(true);
  });

  it("deduplicates and caps links at 4", () => {
    const links = getInteractiveLinksForTopic(
      "microbiology",
      "mycobacterium-tuberculosis-cell-wall-resistance",
      "Mycobacterium tuberculosis cell wall resistance Gram stain"
    );
    expect(links.length).toBeLessThanOrEqual(4);
    expect(new Set(links.map((l) => l.href)).size).toBe(links.length);
  });
});
