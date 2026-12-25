import { NextResponse } from "next/server";
import { auth, isAdminOrFaculty } from "@/lib/auth";
import { getSourceFilesStatus } from "@/services/source-status-service";

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }
  if (!isAdminOrFaculty(session.user.role)) {
    return NextResponse.json({ error: "Admin or faculty role required" }, { status: 403 });
  }

  const files = getSourceFilesStatus();
  const presentCount = files.filter((f) => f.present).length;
  return NextResponse.json(
    {
      presentCount,
      expectedCount: files.length,
      files,
    },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
