import { describe, it, expect } from "vitest";
import { formatMinutes, formatPercent } from "@/lib/utils";
import { registerSchema, searchQuerySchema } from "@/lib/validation";
import {
  ACADEMIC_SOURCE_DOCUMENTS,
  INITIAL_IMP_COVERAGE,
  SUBJECT_LIST,
} from "@/lib/academic-config";
import { isAdminOrFaculty } from "@/lib/permissions";

describe("MedLearn 2.0 foundation utilities", () => {
  it("formats study durations cleanly", () => {
    expect(formatMinutes(45)).toBe("45 min");
    expect(formatMinutes(60)).toBe("1 hr");
    expect(formatMinutes(95)).toBe("1 hr 35 min");
  });

  it("computes safe percentages without divide-by-zero", () => {
    expect(formatPercent(0, 0)).toBe(0);
    expect(formatPercent(3, 4)).toBe(75);
  });
});

describe("IMP-first academic configuration integrity", () => {
  it("includes exactly 3 core MBBS Phase II subjects", () => {
    expect(SUBJECT_LIST.map((s) => s.key)).toEqual([
      "pathology",
      "pharmacology",
      "microbiology",
    ]);
  });

  it("tracks all 6 expected source PDFs (3 primary IMPs + 3 textbooks)", () => {
    const imps = ACADEMIC_SOURCE_DOCUMENTS.filter((d) => d.role === "PRIMARY_IMP");
    const books = ACADEMIC_SOURCE_DOCUMENTS.filter((d) => d.role === "TEXTBOOK");
    expect(imps).toHaveLength(3);
    expect(books).toHaveLength(3);
  });

  it("starts with honest zero extracted IMP counts before PDF ingestion", () => {
    for (const row of INITIAL_IMP_COVERAGE) {
      expect(row.totalExtracted).toBe(0);
      expect(row.completedLessons).toBe(0);
    }
  });
});

describe("validation and access control helpers", () => {
  it("validates registration input and normalises email", () => {
    const ok = registerSchema.safeParse({
      name: "Asha Rao",
      email: "  ASHA@EXAMPLE.COM ",
      password: "securepassword123",
    });
    expect(ok.success).toBe(true);
    if (ok.success) {
      expect(ok.data.email).toBe("asha@example.com");
    }

    const bad = registerSchema.safeParse({
      name: "A",
      email: "invalid",
      password: "short",
    });
    expect(bad.success).toBe(false);
  });

  it("validates search query schema", () => {
    expect(searchQuerySchema.safeParse({ q: "tuberculosis", subject: "PATHOLOGY" }).success).toBe(true);
    expect(searchQuerySchema.safeParse({ q: "" }).success).toBe(false);
  });

  it("restricts admin access strictly to ADMIN or FACULTY roles", () => {
    expect(isAdminOrFaculty("ADMIN")).toBe(true);
    expect(isAdminOrFaculty("FACULTY")).toBe(true);
    expect(isAdminOrFaculty("STUDENT")).toBe(false);
    expect(isAdminOrFaculty(null)).toBe(false);
  });
});
