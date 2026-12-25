import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { MedLearnLogo } from "@/components/shared/medlearn-logo";
import { LoginForm } from "@/components/auth/login-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to MedLearn 2.0 to access Pathology, Pharmacology, Microbiology, 3D labs, and exams.",
};

function sanitizeCallbackUrl(raw?: string): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/dashboard";
  if (raw.startsWith("/auth/")) return "/dashboard";
  return raw;
}

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ callbackUrl?: string }>;
}) {
  const session = await auth();
  const params = await searchParams;
  const callbackUrl = sanitizeCallbackUrl(params.callbackUrl);

  if (session?.user?.id) {
    redirect(callbackUrl);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-canvas)] bg-medical-grid px-4 py-10">
      <div className="mb-7">
        <MedLearnLogo href="/auth/login" />
      </div>
      <Card className="w-full max-w-md border-[var(--color-border-strong)]">
        <CardHeader className="text-center pb-3">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--color-teal-600)]">
            Student &amp; Faculty Access
          </p>
          <CardTitle className="mt-1 font-display text-2xl font-semibold">
            Sign in to MedLearn 2.0
          </CardTitle>
          <CardDescription>
            Sign in with your account to access lessons, 3D viewers, virtual labs, exams, and saved progress.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm callbackUrl={callbackUrl} />
        </CardContent>
      </Card>
    </div>
  );
}
