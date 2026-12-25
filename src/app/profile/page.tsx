import type { Metadata } from "next";
import { AppShell } from "@/components/layout/app-shell";
import { ProfileSettingsClient } from "@/components/profile/profile-settings-client";
import { auth } from "@/lib/auth";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Profile & Settings",
  description:
    "Manage your MBBS Phase II profile, daily study target, university exam countdown, and theme preferences.",
};

export default async function ProfilePage() {
  const session = await auth();
  const userId = session?.user?.id;

  let initialProfile = null;
  if (userId && isDatabaseConfigured()) {
    try {
      const row = await prisma.user.findUnique({
        where: { id: userId },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          college: true,
          academicYear: true,
          dailyTargetMinutes: true,
          examTargetDate: true,
        },
      });
      if (row) {
        initialProfile = {
          ...row,
          examTargetDate: row.examTargetDate
            ? row.examTargetDate.toISOString().slice(0, 10)
            : null,
        };
      }
    } catch (err) {
      console.error("[profile/page] failed:", err);
    }
  }

  return (
    <AppShell
      title="Profile & Settings"
      subtitle="Personalise your daily study goal, exam countdown date, institution, and reading theme."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Profile" }]}
    >
      <ProfileSettingsClient
        initialProfile={initialProfile}
        isAuthenticated={Boolean(userId)}
      />
    </AppShell>
  );
}
