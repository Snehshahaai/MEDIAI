import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { aiTutorRequestSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { retrieveGroundedChunks } from "@/services/rag-service";

const DISCLAIMER =
  "*Educational notice: MedLearn AI Tutor is strictly for MBBS study support. It does not invent citations and must never be used as an autonomous clinical decision-maker.*";

export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const rate = checkRateLimit(`ai:user:${userId}`, 20, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many requests. Please wait ${rate.retryAfterSecs}s and try again.` },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSecs) } }
    );
  }

  const body = await req.json().catch(() => null);
  const parsed = aiTutorRequestSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid question" },
      { status: 400 }
    );
  }

  const { prompt, mode, topicId } = parsed.data;
  const { chunks, dbError } = await retrieveGroundedChunks(prompt, 4, { topicId });

  if (dbError) {
    return NextResponse.json(
      { error: "Unable to query the lesson database right now. Please try again shortly." },
      { status: 503 }
    );
  }

  const apiKey = process.env.LLM_API_KEY?.trim();
  const model = process.env.LLM_MODEL?.trim() || "gemini-2.0-flash";
  let llmFallback = false;
  let authRequiredForLlm = false;

  // Paid server-side LLM synthesis requires authentication to prevent anonymous quota abuse
  if (apiKey && userId) {
    try {
      const contextBlock = chunks
        .map((c, i) => {
          const outdated = c.isOutdatedFlag
            ? `\n[OUTDATED NOTE: ${c.outdatedNote ?? "Verify against latest guidelines"}]`
            : "";
          return `[Source ${i + 1}] ${c.subjectName} — ${c.title} (${c.sectionHeading})\nRef: ${c.sourceNote}${outdated}\n${c.excerpt}`;
        })
        .join("\n\n");

      const systemText =
        "You are MedLearn 2.0's MBBS Second-Year educational tutor. Answer clearly using ONLY the provided academic context when referencing course material. Distinguish textbook/IMP-derived facts from general explanatory notes. Never invent page numbers or citations. Always state uncertainty and remind students you are NOT an autonomous clinical decision-maker.";

      const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
      const llmRes = await fetch(geminiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        signal: AbortSignal.timeout(15_000),
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemText }] },
          contents: [
            {
              role: "user",
              parts: [
                {
                  text: `Study Mode: ${mode}\n\n<student_question>\n${prompt}\n</student_question>\n\n<retrieved_context>\n${contextBlock || "No matching published database lessons retrieved."}\n</retrieved_context>`,
                },
              ],
            },
          ],
        }),
      });

      if (llmRes.ok) {
        const json = (await llmRes.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          return NextResponse.json({
            engine: "LLM_RAG",
            llmFallback: false,
            answer: text.includes("Educational notice") ? text : `${text}\n\n${DISCLAIMER}`,
            sources: chunks,
          });
        }
        llmFallback = true;
        console.warn("[ai-tutor] Gemini returned OK without candidate text");
      } else {
        llmFallback = true;
        console.warn(`[ai-tutor] Gemini upstream returned HTTP ${llmRes.status}`);
      }
    } catch (err) {
      llmFallback = true;
      console.warn("[ai-tutor] Gemini request failed:", err instanceof Error ? err.message : "unknown");
    }
  } else if (apiKey && !userId) {
    authRequiredForLlm = true;
  }

  const modeNote =
    mode !== "EXPLAIN"
      ? ` *(Mode \`${mode}\` synthesis requires AI generation; showing matched published excerpts below.)*`
      : "";

  const fallbackNote = llmFallback
    ? "\n\n*Live AI synthesis was temporarily unavailable, so grounded lesson excerpts are shown below.*"
    : authRequiredForLlm
      ? "\n\n*Sign in to unlock AI synthesis.*"
      : "";

  if (chunks.length === 0) {
    return NextResponse.json({
      engine: "RETRIEVAL_ONLY",
      llmFallback,
      answer: `No published lesson matched your keywords yet.${modeNote}${fallbackNote}\n\nTry asking about a published high-priority IMP topic such as **ACE Inhibitors**, **Nitrates**, **Shock**, **Acute Inflammation**, **Iron Deficiency Anaemia**, **Enteric Fever**, **Malaria**, **HIV**, **Hepatitis B**, or **BMW Rules 2016**.\n\n${DISCLAIMER}`,
      sources: [],
    });
  }

  const formatted = chunks
    .map((c, i) => {
      const flag = c.isOutdatedFlag
        ? `\n> *Outdated guidance note: ${c.outdatedNote ?? "Verify with current guidelines."}*`
        : "";
      return `**${i + 1}. ${c.title}** *(${c.subjectName}${c.impPriorityStars ? ` · ${c.impPriorityStars}★` : ""})*\n${c.sectionHeading}\n${c.excerpt.slice(0, 340)}${c.excerpt.length > 340 ? "…" : ""}${flag}`;
    })
    .join("\n\n");

  return NextResponse.json({
    engine: "RETRIEVAL_ONLY",
    llmFallback,
    answer: `Here are the closest matching **published lesson excerpts** retrieved from MedLearn 2.0:${modeNote}${fallbackNote}\n\n${formatted}\n\n${DISCLAIMER}`,
    sources: chunks,
  });
}
