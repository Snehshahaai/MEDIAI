import { describe, expect, it } from "vitest";
import {
  getTopicStudioModule,
  extractFirstMarkdownTable,
} from "@/lib/topic-concept-studio";

describe("topic-concept-studio", () => {
  it("resolves flagship Pathology Acute Inflammation module with 5-step pathway", () => {
    const mod = getTopicStudioModule(
      "pathology",
      "vascular-events-cellular-events-of-acute-inflammation",
      "Vascular & Cellular Events of Acute Inflammation"
    );
    expect(mod).not.toBeNull();
    expect(mod?.pathway?.steps.length).toBe(5);
    expect(mod?.comparison?.rows.length).toBeGreaterThanOrEqual(3);
    expect(mod?.vignette).toBeDefined();
    expect(mod?.inlineTool).toBe("cell");
  });

  it("resolves Iron Deficiency Anaemia to inline 3D RBC viewer", () => {
    const mod = getTopicStudioModule(
      "pathology",
      "iron-deficiency-anemia-causes-c-f-investigations",
      "Iron Deficiency Anemia"
    );
    expect(mod?.inlineTool).toBe("rbc3d");
    expect(mod?.pathway?.steps.length).toBeGreaterThanOrEqual(3);
  });

  it("resolves Pharmacology ACE Inhibitors and Competitive Antagonism", () => {
    const acei = getTopicStudioModule(
      "pharmacology",
      "ace-inhibitors-moa-drugs-uses-s-e-c-i-ramipril-enalapril-captopril",
      "ACE Inhibitors"
    );
    expect(acei?.id).toBe("pharm-acei");
    expect(acei?.inlineTool).toBe("gpcr3d");

    const ant = getTopicStudioModule(
      "pharmacology",
      "competitive-v-s-non-competitive-antagonism",
      "Competitive vs Non-Competitive Antagonism"
    );
    expect(ant?.inlineTool).toBe("drc");
  });

  it("resolves Microbiology Tuberculosis and Enteric Fever", () => {
    const tb = getTopicStudioModule(
      "microbiology",
      "tuberculosis-patho-clinical-features-lab-d-mdr-tb-rntcp-bcg-vaccine",
      "Tuberculosis"
    );
    expect(tb?.inlineTool).toBe("afb");
    expect(tb?.vignette?.revealDiagnosis).toMatch(/MDR-TB/i);

    const typhoid = getTopicStudioModule(
      "microbiology",
      "enteric-fever-antigens-patho-lab-d",
      "Enteric Fever"
    );
    expect(typhoid?.inlineTool).toBe("gram");
    expect(typhoid?.pathway?.title).toMatch(/BASU/i);
  });

  it("returns null cleanly for unmapped topics so fallback renders", () => {
    const mod = getTopicStudioModule(
      "pathology",
      "some-obscure-unmapped-topic",
      "Obscure Topic"
    );
    expect(mod).toBeNull();
  });

  it("resolves Wave 2 flagship modules across all three subjects", () => {
    expect(getTopicStudioModule("pathology", "sickle-cell-anemia", "Sickle Cell Anemia")?.inlineTool).toBe("rbc3d");
    expect(getTopicStudioModule("pathology", "myocardial-infarction-pathogenesis-gross-microscopic-changes", "MI")?.pathway?.steps.length).toBe(5);
    expect(getTopicStudioModule("pathology", "nephrotic-syndrome-pathogenesis-lab-diagnosis", "Nephrotic Syndrome")?.comparison?.rows.length).toBe(4);
    expect(getTopicStudioModule("pharmacology", "aspirin-moa-pharmacological-actions-uses-doses-adr-d-i", "Aspirin")?.pathway?.steps.length).toBe(3);
    expect(getTopicStudioModule("pharmacology", "hmg-co-a-reductase-inhibitors-statins", "Statins")?.id).toBe("pharm-statins");
    expect(getTopicStudioModule("microbiology", "acute-rheumatic-fever", "Acute Rheumatic Fever")?.mnemonics?.[0].cue).toBe("J-O-N-E-S");
  });

  it("extracts the first markdown table as an interactive comparison fallback", () => {
    const parsed = extractFirstMarkdownTable([
      {
        heading: "2. Feature Table",
        contentMd:
          "Intro\n| Feature | Gram+ | Gram- |\n| --- | --- | --- |\n| Wall | Thick | Thin |\n| LPS | Absent | Present |",
      },
    ]);
    expect(parsed).not.toBeNull();
    expect(parsed?.leftLabel).toBe("Gram+");
    expect(parsed?.rightLabel).toBe("Gram-");
    expect(parsed?.rows).toHaveLength(2);
    expect(parsed?.rows[0].criterion).toBe("Wall");
  });
});
