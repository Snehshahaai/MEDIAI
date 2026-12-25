import { NextResponse } from "next/server";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export const dynamic = "force-dynamic";

/**
 * Minimal readiness probe for uptime monitors (runs SELECT 1 against Postgres).
 * Does not leak internal env or LLM configuration flags publicly.
 */
export async function GET() {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { status: "degraded", db: "unconfigured", app: "MedLearn 2.0" },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json(
      {
        status: "ok",
        db: "connected",
        app: "MedLearn 2.0",
        version: "2.0.0",
        timestamp: new Date().toISOString(),
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (err) {
    console.error("[health] DB ping failed:", err);
    return NextResponse.json(
      { status: "error", db: "unreachable", app: "MedLearn 2.0" },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}
