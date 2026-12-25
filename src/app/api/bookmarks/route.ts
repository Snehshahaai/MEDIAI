import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { checkRateLimit } from "@/lib/rate-limit";

const bookmarkSchema = z.object({
  topicId: z.string().trim().min(1).max(64),
});

export async function GET(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json(
      { error: "Authentication required.", authenticated: false, bookmarked: false, bookmarks: [] },
      { status: 401, headers: { "Cache-Control": "private, no-store" } }
    );
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "Database not configured.", authenticated: true, bookmarked: false, bookmarks: [] },
      { status: 503, headers: { "Cache-Control": "private, no-store" } }
    );
  }

  const { searchParams } = new URL(req.url);
  if (searchParams.get("list") === "1") {
    try {
      const rows = await prisma.bookmark.findMany({
        where: { userId, topic: { reviewStatus: "PUBLISHED" } },
        select: {
          id: true,
          createdAt: true,
          topic: {
            select: {
              id: true,
              slug: true,
              title: true,
              impPriorityStars: true,
              chapter: {
                select: {
                  title: true,
                  unit: {
                    select: {
                      subject: { select: { slug: true, name: true } },
                    },
                  },
                },
              },
            },
          },
        },
        orderBy: { createdAt: "desc" },
        take: 25,
      });

      return NextResponse.json(
        {
          authenticated: true,
          bookmarks: rows.map((r) => {
            const subjSlug = r.topic.chapter.unit.subject.slug.toLowerCase();
            return {
              id: r.id,
              topicId: r.topic.id,
              title: r.topic.title,
              chapterTitle: r.topic.chapter.title,
              subjectSlug: subjSlug,
              subjectName: r.topic.chapter.unit.subject.name,
              impPriorityStars: r.topic.impPriorityStars,
              href: `/${subjSlug}/${r.topic.slug}`,
            };
          }),
        },
        { headers: { "Cache-Control": "private, no-store" } }
      );
    } catch (err) {
      console.error("[bookmarks GET list] failed:", err);
      return NextResponse.json(
        { error: "Unable to load bookmarks.", authenticated: true, bookmarks: [] },
        { status: 500, headers: { "Cache-Control": "private, no-store" } }
      );
    }
  }

  const topicId = searchParams.get("topicId");
  if (!topicId) {
    return NextResponse.json({ error: "topicId is required" }, { status: 400 });
  }

  try {
    const row = await prisma.bookmark.findUnique({
      where: { userId_topicId: { userId, topicId } },
      select: { id: true },
    });

    return NextResponse.json(
      { authenticated: true, bookmarked: Boolean(row) },
      { headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (err) {
    console.error("[bookmarks GET] failed:", err);
    return NextResponse.json({ error: "Unable to check bookmark." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await auth();
  const userId = session?.user?.id;
  if (!userId) {
    return NextResponse.json({ error: "Sign in to bookmark topics." }, { status: 401 });
  }
  const rate = checkRateLimit(`bookmarks:u:${userId}`, 60, 60_000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: `Too many bookmark updates. Retry in ${rate.retryAfterSecs}s.` },
      { status: 429, headers: { "Retry-After": String(rate.retryAfterSecs) } }
    );
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json({ error: "Database not configured." }, { status: 503 });
  }

  const body = await req.json().catch(() => null);
  const parsed = bookmarkSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid bookmark payload." }, { status: 400 });
  }

  try {
    const toggle = await prisma.$transaction(async (tx) => {
      const existing = await tx.bookmark.findUnique({
        where: { userId_topicId: { userId, topicId: parsed.data.topicId } },
        select: { id: true },
      });
      if (existing) {
        await tx.bookmark.delete({ where: { id: existing.id } });
        return { bookmarked: false, status: 200 };
      }

      const topic = await tx.topic.findFirst({
        where: { id: parsed.data.topicId, reviewStatus: "PUBLISHED" },
        select: { id: true },
      });
      if (!topic) {
        return { error: "Published topic not found.", status: 404 };
      }

      await tx.bookmark.create({
        data: { userId, topicId: topic.id },
      });
      return { bookmarked: true, status: 201 };
    });

    if ("error" in toggle) {
      return NextResponse.json({ error: toggle.error }, { status: toggle.status });
    }
    return NextResponse.json(
      { bookmarked: toggle.bookmarked },
      { status: toggle.status, headers: { "Cache-Control": "private, no-store" } }
    );
  } catch (err) {
    console.error("[bookmarks POST] failed:", err);
    return NextResponse.json({ error: "Unable to update bookmark." }, { status: 500 });
  }
}
