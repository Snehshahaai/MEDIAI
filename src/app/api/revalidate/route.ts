import { NextResponse } from "next/server";
import { revalidateTag } from "next/cache";
import { auth, isAdminOrFaculty } from "@/lib/auth";
import { ACADEMIC_CACHE_TAG } from "@/services/content-service";

export async function POST() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }
  if (!isAdminOrFaculty(session.user.role)) {
    return NextResponse.json({ error: "Admin or faculty role required" }, { status: 403 });
  }

  revalidateTag(ACADEMIC_CACHE_TAG, "max");
  return NextResponse.json({ revalidated: true, tag: ACADEMIC_CACHE_TAG });
}
