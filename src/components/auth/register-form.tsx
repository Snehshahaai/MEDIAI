"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function RegisterForm() {
  const router = useRouter();
  const redirectTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [college, setCollege] = React.useState("BMC Government Medical College");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    return () => {
      if (redirectTimerRef.current) clearTimeout(redirectTimerRef.current);
    };
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(false);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          college: college.trim() || undefined,
          password,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(data.error ?? "Could not create account. Please verify your details.");
      } else {
        setSuccess(true);
        redirectTimerRef.current = setTimeout(() => router.push("/auth/login"), 1200);
      }
    } catch {
      setError("Network error while creating your account.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-[var(--color-danger-soft)] p-3 text-xs text-[var(--color-danger)]">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {success && (
        <div className="flex items-start gap-2 rounded-lg border border-emerald-200 bg-[var(--color-success-soft)] p-3 text-xs text-[var(--color-success)]">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
          <span>Account created! Redirecting to sign in…</span>
        </div>
      )}

      <div className="space-y-1.5">
        <label htmlFor="name" className="text-xs font-semibold text-[var(--color-ink)]">
          Full Name
        </label>
        <Input
          id="name"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="reg-email" className="text-xs font-semibold text-[var(--color-ink)]">
          Email Address
        </label>
        <Input
          id="reg-email"
          type="email"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="student@college.edu"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="college" className="text-xs font-semibold text-[var(--color-ink)]">
          Medical College (Optional)
        </label>
        <Input
          id="college"
          value={college}
          onChange={(e) => setCollege(e.target.value)}
          placeholder="Medical college name"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="reg-password" className="text-xs font-semibold text-[var(--color-ink)]">
          Password
        </label>
        <Input
          id="reg-password"
          type="password"
          autoComplete="new-password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Minimum 8 characters"
        />
      </div>

      <Button type="submit" variant="primary" className="w-full" disabled={loading}>
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        Create Free Account
      </Button>

      <p className="text-center text-xs text-[var(--color-ink-muted)]">
        Already have an account?{" "}
        <Link href="/auth/login" className="font-semibold text-[var(--color-teal-700)] hover:underline">
          Sign in
        </Link>
      </p>
    </form>
  );
}
