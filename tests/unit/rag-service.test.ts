import { describe, it, expect } from "vitest";
import { extractQueryKeywords } from "@/services/rag-service";

describe("RAG query keyword extraction", () => {
  it("preserves short medical tokens (H2, TB, MI) and singularizes plurals", () => {
    expect(extractQueryKeywords("Compare H2 blockers vs PPIs")).toEqual([
      "h2",
      "blocker",
      "ppi",
    ]);
    expect(extractQueryKeywords("TB and MI complications")).toEqual([
      "tb",
      "mi",
      "complication",
    ]);
    expect(extractQueryKeywords("necrosis and sepsis and arthritis")).toEqual([
      "necrosis",
      "sepsis",
      "arthritis",
    ]);
  });

  it("deduplicates repeated words and respects the 6-token cap", () => {
    expect(extractQueryKeywords("shock shock shock hypovolemic shock")).toEqual([
      "shock",
      "hypovolemic",
    ]);
    expect(
      extractQueryKeywords("alpha beta gamma delta epsilon zeta eta theta")
    ).toHaveLength(6);
  });

  it("returns empty array when only stop words are provided", () => {
    expect(extractQueryKeywords("what is the mechanism of action")).toEqual([]);
  });
});
