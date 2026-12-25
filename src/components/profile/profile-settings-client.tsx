"use client";

import * as React from "react";
import Link from "next/link";
import {
  CalendarClock,
  CheckCircle2,
  Loader2,
  Moon,
  Save,
  Sun,
  UserCircle2,
  AlertCircle,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useTheme } from "@/components/shared/theme-provider";

interface ProfileData {
  id: string;
  name: string | null;
  email: string;
  role: string;
  college: string | null;
  academicYear: string | null;
  dailyTargetMinutes: number;
  examTargetDate: string | null;
}

export function ProfileSettingsClient({
  initialProfile,
  isAuthenticated,
}: {
  initialProfile: ProfileData | null;
  isAuthenticated: boolean;
}) {
  const { theme, toggleTheme } = useTheme();
  const [name, setName] = React.useState(initialProfile?.name ?? "");
  const [college, setCollege] = React.useState(
    initialProfile?.college ?? "BMC Government Medical College"
  );
  const [academicYear, setAcademicYear] = React.useState(
    initialProfile?.academicYear ?? "MBBS Phase II"
  );
  const [dailyTargetMinutes, setDailyTargetMinutes] = React.useState(
    String(initialProfile?.dailyTargetMinutes ?? 90)
  );
  const [examTargetDate, setExamTargetDate] = React.useState(
    initialProfile?.examTargetDate ?? ""
  );
  const [saving, setSaving] = React.useState(false);
  const [feedback, setFeedback] = React.useState<{
    tone: "ok" | "error";
    text: string;
  } | null>(null);

  const daysRemaining = React.useMemo(() => {
    if (!examTargetDate) return null;
    const target = new Date(`${examTargetDate}T00:00:00.000Z`).getTime();
    if (Number.isNaN(target)) return null;
    const today = new Date();
    const todayUtc = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
    return Math.ceil((target - todayUtc) / 86_400_000);
  }, [examTargetDate]);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    const mins = Number(dailyTargetMinutes);
    if (!Number.isInteger(mins) || mins < 15 || mins > 720) {
      setFeedback({ tone: "error", text: "Daily study target must be between 15 and 720 minutes." });
      return;
    }

    setSaving(true);
    setFeedback(null);
    try {
      const res = await fetch("/api/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || undefined,
          college: college.trim() || undefined,
          academicYear: academicYear.trim() || undefined,
          dailyTargetMinutes: mins,
          examTargetDate: examTargetDate || null,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as { error?: string };
      if (!res.ok) {
        setFeedback({ tone: "error", text: json.error ?? "Unable to save settings." });
        return;
      }
      setFeedback({ tone: "ok", text: "Profile & study goals saved to your Supabase account." });
    } catch {
      setFeedback({ tone: "error", text: "Network error while saving profile settings." });
    } finally {
      setSaving(false);
    }
  }

  if (!isAuthenticated || !initialProfile) {
    return (
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <UserCircle2 className="h-8 w-8 text-[var(--color-gold-600)] mb-1" />
            <CardTitle className="text-lg">Sign In to Manage Your Profile</CardTitle>
            <CardDescription>
              Save your college, daily study goal, and MBBS Phase II exam countdown privately in Supabase.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <Link href="/auth/login">
              <Button variant="primary" size="sm">
                Sign in / Register
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button variant="outline" size="sm">
                Return to Dashboard
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5 h-fit">
          <CardHeader>
            <CardTitle className="text-base">Appearance</CardTitle>
            <CardDescription>
              Switch between Warm Alabaster (Light) and Midnight Obsidian (Dark).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" onClick={toggleTheme} className="w-full justify-between">
              <span>Current theme: {theme === "dark" ? "Midnight Obsidian" : "Warm Alabaster"}</span>
              {theme === "dark" ? <Sun className="h-4 w-4 text-[var(--color-gold-500)]" /> : <Moon className="h-4 w-4" />}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Main Form */}
      <Card className="lg:col-span-7">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-lg">Academic Profile &amp; Study Targets</CardTitle>
              <CardDescription>{initialProfile.email}</CardDescription>
            </div>
            <Badge variant="gold">{initialProfile.role}</Badge>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="profile-name" className="text-xs font-semibold text-[var(--color-ink)]">
                  Full Name
                </label>
                <Input
                  id="profile-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="profile-year" className="text-xs font-semibold text-[var(--color-ink)]">
                  Academic Year
                </label>
                <Input
                  id="profile-year"
                  value={academicYear}
                  onChange={(e) => setAcademicYear(e.target.value)}
                  maxLength={60}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="profile-college" className="text-xs font-semibold text-[var(--color-ink)]">
                Medical College / Institution
              </label>
              <Input
                id="profile-college"
                value={college}
                onChange={(e) => setCollege(e.target.value)}
                maxLength={120}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="profile-target" className="text-xs font-semibold text-[var(--color-ink)]">
                  Daily Study Target (minutes)
                </label>
                <Input
                  id="profile-target"
                  type="number"
                  min={15}
                  max={720}
                  step={15}
                  value={dailyTargetMinutes}
                  onChange={(e) => setDailyTargetMinutes(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor="profile-exam" className="text-xs font-semibold text-[var(--color-ink)]">
                  University Exam Target Date
                </label>
                <Input
                  id="profile-exam"
                  type="date"
                  value={examTargetDate}
                  onChange={(e) => setExamTargetDate(e.target.value)}
                />
              </div>
            </div>

            {feedback && (
              <p
                className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
                  feedback.tone === "ok"
                    ? "border-emerald-200 bg-[var(--color-success-soft)] text-[var(--color-success)]"
                    : "border-amber-200 bg-[var(--color-warning-soft)] text-[var(--color-warning)]"
                }`}
              >
                {feedback.tone === "ok" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 shrink-0" />
                )}
                {feedback.text}
              </p>
            )}

            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Profile Settings
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Right Rail: Countdown + Theme */}
      <div className="lg:col-span-5 space-y-4">
        <Card className="border-[var(--color-gold-200)] bg-[var(--color-gold-50)]/70">
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-base">
              <CalendarClock className="h-4.5 w-4.5 text-[var(--color-gold-600)]" />
              Exam Countdown
            </CardTitle>
          </CardHeader>
          <CardContent>
            {daysRemaining === null ? (
              <p className="text-xs text-[var(--color-ink-muted)] leading-relaxed">
                Set your University / Prelims Exam Target Date to track days remaining and pace your
                high-priority IMP topics.
              </p>
            ) : daysRemaining > 0 ? (
              <div>
                <p className="font-display text-4xl font-bold tracking-tight text-[var(--color-ink)] tabular-nums">
                  {daysRemaining} <span className="text-lg font-medium text-[var(--color-teal-600)]">days left</span>
                </p>
                <p className="mt-1 text-xs text-[var(--color-ink-secondary)]">
                  Target: {examTargetDate} · Daily goal: {dailyTargetMinutes} min/day
                </p>
              </div>
            ) : daysRemaining === 0 ? (
              <p className="font-editorial text-2xl font-semibold text-[var(--color-teal-700)]">
                Exam day is today — stay calm &amp; trust your prep.
              </p>
            ) : (
              <p className="text-xs text-[var(--color-ink-muted)]">
                Target date ({examTargetDate}) has passed. Update it anytime for your next exam.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Interface Theme</CardTitle>
            <CardDescription className="text-xs">
              Choose between Warm Alabaster (Light) and Midnight Obsidian (Dark).
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" onClick={toggleTheme} className="w-full justify-between">
              <span>{theme === "dark" ? "Midnight Obsidian (Dark)" : "Warm Alabaster (Light)"}</span>
              {theme === "dark" ? <Sun className="h-4 w-4 text-[var(--color-gold-500)]" /> : <Moon className="h-4 w-4" />}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
