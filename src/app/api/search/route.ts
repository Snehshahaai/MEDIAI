import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { searchQuerySchema } from "@/lib/validation";
import { searchAcademicContent } from "@/services/content-service";
import { checkRateLimit, getClientIpKey } from "@/lib/rate-limit";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Authentication required." }, { status: 401 });
  }

  const ipKey = getClientIpKey(req);
  const rate = checkRateLimit(`search:ip:${ipKey}`, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many searches. Retry in ${rate.retryAfterSecs}s.` },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSecs) } }
    );
  }

  const { searchParams } = new URL(req.url);
  const rawQ = searchParams.get("q") ?? "";
  const rawSubject = searchParams.get("subject") || undefined;
  const rawPriority = searchParams.get("priority") || undefined;

  if (!rawQ.trim()) {
    const empty = await searchAcademicContent("", {
      subject:
        rawSubject === "PATHOLOGY" ||
        rawSubject === "PHARMACOLOGY" ||
        rawSubject === "MICROBIOLOGY"
          ? rawSubject
          : undefined,
    });
    return NextResponse.json(empty);
  }

  const parsed = searchQuerySchema.safeParse({
    q: rawQ,
    subject: rawSubject,
    priority: rawPriority,
  });

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? "Invalid search query" },
      { status: 400 }
    );
  }

  const payload = await searchAcademicContent(parsed.data.q, {
    subject: parsed.data.subject,
    priority: parsed.data.priority,
  });

  return NextResponse.json(payload, { headers: { "Cache-Control": "private, no-store" } });
}
