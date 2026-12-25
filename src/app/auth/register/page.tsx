import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { MedLearnLogo } from "@/components/shared/medlearn-logo";
import { RegisterForm } from "@/components/auth/register-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { auth } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Create Free Account",
  description: "Create your free MedLearn 2.0 MBBS Second-Year student account.",
};

export default async function RegisterPage() {
  const session = await auth();
  if (session?.user?.id) {
    redirect("/dashboard");
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[var(--color-canvas)] bg-medical-grid px-4 py-10">
      <div className="mb-7">
        <MedLearnLogo href="/auth/login" />
      </div>
      <Card className="w-full max-w-md border-[var(--color-border-strong)]">
        <CardHeader className="text-center pb-3">
          <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--color-teal-600)]">
            Free MBBS Account
          </p>
          <CardTitle className="mt-1 font-display text-2xl font-semibold">
            Create Your Free Account
          </CardTitle>
          <CardDescription>
            Always free for MBBS Second-Year students. Register to unlock the full curriculum, 3D studio, exams, and progress tracking.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <RegisterForm />
        </CardContent>
      </Card>
    </div>
  );
}
