"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import { Menu, X, Moon, Sun, ArrowRight } from "lucide-react";
import { MedLearnLogo } from "@/components/shared/medlearn-logo";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/shared/theme-provider";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/#subjects", label: "Subjects" },
  { href: "/interactive?tool=rbc3d", label: "3D Studio" },
  { href: "/practicals", label: "Virtual Lab" },
  { href: "/clinical-cases", label: "Cases" },
  { href: "/examinations", label: "Exams" },
];

export function PublicNavbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();
  const { status } = useSession();
  const isSignedIn = status === "authenticated";

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/#")) return false;
    const base = href.split("?")[0];
    return pathname === base || pathname.startsWith(`${base}/`);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-200",
        scrolled
          ? "border-b border-[var(--color-border)] bg-[var(--color-canvas)]/82 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-[70px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <MedLearnLogo />

        {/* Centered floating pill navigation bar (Variant A) */}
        <nav
          className="hidden lg:flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/75 p-1 backdrop-blur-md"
          aria-label="Primary"
        >
          {NAV_LINKS.map((item) => {
            const active = isLinkActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-[12.5px] font-medium transition-colors",
                  active
                    ? "bg-[var(--color-ink)] text-[var(--color-canvas)] font-semibold"
                    : "text-[var(--color-ink-secondary)] hover:text-[var(--color-ink)]"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            className="flex h-8.5 w-8.5 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)]/70 text-[var(--color-ink-secondary)] transition-colors hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)] cursor-pointer"
          >
            {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>
          <Link
            href={isSignedIn ? "/profile" : "/auth/login"}
            className="px-2.5 py-1.5 text-[12.5px] font-medium text-[var(--color-ink-secondary)] transition-colors hover:text-[var(--color-ink)]"
          >
            {isSignedIn ? "Profile" : "Sign in"}
          </Link>
          <Link href="/dashboard" prefetch={false}>
            <Button variant="primary" size="sm" className="rounded-full h-9 px-4 text-[12.5px] font-bold">
              Start free
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink)]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-canvas)]/95 backdrop-blur-xl px-4 pb-5 pt-3 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Primary">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)] hover:text-[var(--color-ink)]"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-[var(--color-border)] pt-4">
            <Link href={isSignedIn ? "/profile" : "/auth/login"} onClick={() => setMobileOpen(false)}>
              <Button variant="outline" className="w-full rounded-xl">
                {isSignedIn ? "Profile" : "Sign in"}
              </Button>
            </Link>
            <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
              <Button variant="primary" className="w-full rounded-xl">
                Start free
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
