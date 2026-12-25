import { test, expect } from "@playwright/test";

const PUBLIC_ROUTES = [
  "/",
  "/dashboard",
  "/pathology",
  "/pharmacology",
  "/microbiology",
  "/interactive?tool=cell3d",
  "/interactive?tool=rbc3d",
  "/interactive?tool=gpcr3d",
  "/interactive?tool=matrix",
  "/practicals",
  "/clinical-cases",
  "/examinations",
  "/revision",
  "/ai-tutor",
  "/analytics",
  "/profile",
  "/resources",
  "/about",
];

test.describe("MedLearn 2.0 smoke suite", () => {
  for (const route of PUBLIC_ROUTES) {
    test(`loads ${route} cleanly`, async ({ page }) => {
      const res = await page.goto(route);
      expect(res?.status()).toBe(200);
      await expect(page.locator("body")).not.toBeEmpty();
    });
  }

  test("command palette opens via Cmd/Ctrl+K and closes on Escape", async ({ page }) => {
    await page.goto("/dashboard");
    await page.keyboard.press("Control+k");
    const dialog = page.getByRole("dialog", { name: /global medlearn search/i });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });

  test("private API routes enforce authentication", async ({ request }) => {
    const profilePatch = await request.patch("/api/profile", {
      data: { dailyTargetMinutes: 120 },
    });
    expect(profilePatch.status()).toBe(401);

    const sourcesRes = await request.get("/api/sources/status");
    expect(sourcesRes.status()).toBe(401);

    const revPost = await request.post("/api/revision/review", {
      data: { topicId: "fake", rating: "GOOD" },
    });
    expect(revPost.status()).toBe(401);

    // Mock-exam question endpoint must NOT leak answer keys
    const examQs = await request.get("/api/examinations/questions?mode=exam&limit=2");
    expect(examQs.status()).toBe(200);
    const body = await examQs.json();
    for (const q of body.questions ?? []) {
      expect(q.explanation).toBeUndefined();
      for (const o of q.options ?? []) {
        expect(o.isCorrect).toBeUndefined();
      }
    }
  });
});
