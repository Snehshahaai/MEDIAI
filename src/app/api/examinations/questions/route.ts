import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { getFilteredQuestions } from "@/services/exam-service";
import { checkRateLimit, getClientIpKey } from "@/lib/rate-limit";

const querySchema = z.object({
  subject: z
    .enum(["ALL", "PATHOLOGY", "PHARMACOLOGY", "MICROBIOLOGY"])
    .default("ALL"),
  type: z
    .enum(["ALL", "MCQ", "SAQ", "LAQ", "CLINICAL_SCENARIO", "VIVA", "PRACTICAL_SPOTTER"])
    .default("ALL"),
  difficulty: z
    .enum(["ALL", "FOUNDATION", "INTERMEDIATE", "ADVANCED"])
    .default("ALL"),
  q: z.string().max(120).default(""),
  limit: z.coerce.number().int().min(1).max(100).default(40),
  shuffle: z.enum(["0", "1"]).optional(),
  mode: z.enum(["practice", "exam"]).default("practice"),
});

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }
  const ipKey = getClientIpKey(req);
  const rate = checkRateLimit(`qbank:ip:${ipKey}`, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Retry in ${rate.retryAfterSecs}s.` },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSecs) } }
    );
  }

  const { searchParams } = new URL(req.url);
  const parsed = querySchema.safeParse({
    subject: (searchParams.get("subject") ?? "ALL").toUpperCase(),
    type: (searchParams.get("type") ?? "ALL").toUpperCase(),
    difficulty: (searchParams.get("difficulty") ?? "ALL").toUpperCase(),
    q: searchParams.get("q") ?? "",
    limit: searchParams.get("limit") ?? "40",
    shuffle: searchParams.get("shuffle") ?? undefined,
    mode: searchParams.get("mode") ?? "practice",
  });
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid question filter parameters." },
      { status: 400 }
    );
  }

  const { subject, type, difficulty, limit, shuffle, mode } = parsed.data;
  const q = parsed.data.q.trim().toLowerCase();

  const items = await getFilteredQuestions(
    subject,
    type,
    difficulty,
    q,
    limit
  );

  let output = items;
  if (shuffle === "1" && output.length > 1) {
    output = [...output];
    for (let i = output.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [output[i], output[j]] = [output[j], output[i]];
    }
  }

  // Strip answer keys & explanations in timed mock-exam mode so they cannot be read in DevTools
  if (mode === "exam") {
    return NextResponse.json(
      {
        questions: output.map((item) => ({
          id: item.id,
          type: item.type,
          difficulty: item.difficulty,
          stem: item.stem,
          marks: item.marks,
          provenanceLabel: item.provenanceLabel,
          provenanceVerified: item.provenanceVerified,
          subjectSlug: item.subjectSlug,
          subjectName: item.subjectName,
          topicSlug: item.topicSlug,
          topicTitle: item.topicTitle,
          impPriorityStars: item.impPriorityStars,
          options: item.options.map((o) => ({
            id: o.id,
            label: o.label,
            text: o.text,
          })),
        })),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  return NextResponse.json({ questions: output });
}
