"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  LayoutDashboard,
  BookOpen,
  Microscope,
  Pill,
  Bug,
  FlaskConical,
  Stethoscope,
  ClipboardCheck,
  Repeat2,
  BarChart3,
  Bot,
  FolderOpen,
  Search,
  Bell,
  Moon,
  Sun,
  Menu,
  X,
  LogIn,
  LogOut,
  ChevronRight,
  Bookmark,
  CalendarDays,
  Sparkles,
  UserCircle2,
} from "lucide-react";
import { MedLearnLogo } from "@/components/shared/medlearn-logo";
import { CommandPalette } from "@/components/navigation/command-palette";
import { useTheme } from "@/components/shared/theme-provider";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const MAIN_NAV: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Profile & Settings", href: "/profile", icon: UserCircle2 },
  { label: "My Learning", href: "/resources", icon: FolderOpen },
  { label: "IMP Coverage", href: "/resources#imp-coverage", icon: BookOpen },
];

const SUBJECT_NAV: NavItem[] = [
  { label: "Pathology", href: "/pathology", icon: Microscope },
  { label: "Pharmacology", href: "/pharmacology", icon: Pill },
  { label: "Microbiology", href: "/microbiology", icon: Bug },
];

const TOOL_NAV: NavItem[] = [
  { label: "Interactive Studio", href: "/interactive", icon: Sparkles },
  { label: "Virtual Lab", href: "/practicals", icon: FlaskConical },
  { label: "Clinical Cases", href: "/clinical-cases", icon: Stethoscope },
  { label: "Examinations", href: "/examinations", icon: ClipboardCheck },
  { label: "Revision Centre", href: "/revision", icon: Repeat2 },
  { label: "Study Planner", href: "/dashboard#study-plan", icon: CalendarDays },
  { label: "Bookmarks", href: "/dashboard#bookmarks", icon: Bookmark },
  { label: "Progress Analytics", href: "/analytics", icon: BarChart3 },
  { label: "AI Learning Tutor", href: "/ai-tutor", icon: Bot },
];

interface AppShellProps {
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; href?: string }[];
  fullWidth?: boolean;
  children: React.ReactNode;
}

export function AppShell({ title, subtitle, breadcrumbs, fullWidth = false, children }: AppShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, status } = useSession();
  const { theme, toggleTheme } = useTheme();
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState("");

  const user = session?.user;
  const isSignedIn = status === "authenticated" && Boolean(user);
  const displayName = user?.name?.trim() || user?.email?.split("@")[0] || "Student";
  const firstName = displayName.split(/\s+/)[0];
  const initials = displayName
    .split(/\s+/)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("") || "M";

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = searchValue.trim();
    if (!q) return;
    router.push(`/resources?q=${encodeURIComponent(q)}`);
    setDrawerOpen(false);
  }

  function isActive(href: string) {
    const base = href.split("#")[0];
    if (base === "/") return pathname === "/";
    return pathname === base || pathname.startsWith(`${base}/`);
  }

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between px-4 border-b border-[var(--color-border)]">
        <MedLearnLogo />
        <button
          type="button"
          onClick={() => setDrawerOpen(false)}
          aria-label="Close navigation menu"
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[var(--color-ink-muted)] hover:bg-[var(--color-canvas-alt)] lg:hidden"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        <SidebarGroup title="Overview" items={MAIN_NAV} isActive={isActive} onNavigate={() => setDrawerOpen(false)} />
        <SidebarGroup title="IMP-First Subjects" items={SUBJECT_NAV} isActive={isActive} onNavigate={() => setDrawerOpen(false)} />
        <SidebarGroup title="Tools & Studio" items={TOOL_NAV} isActive={isActive} onNavigate={() => setDrawerOpen(false)} />
      </div>

      <div className="border-t border-[var(--color-border)] p-3">
        {status === "loading" ? (
          <div className="h-[104px] animate-pulse rounded-xl border border-[var(--color-border)] bg-[var(--color-canvas-alt)]" />
        ) : isSignedIn && user ? (
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3">
            <Link
              href="/profile"
              onClick={() => setDrawerOpen(false)}
              className="flex items-center gap-2.5 group"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--color-gold-200)] bg-[var(--color-teal-50)] text-xs font-bold text-[var(--color-teal-700)]">
                {initials}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-xs font-semibold text-[var(--color-ink)] group-hover:text-[var(--color-teal-700)]">
                  {displayName}
                </p>
                <p className="truncate font-mono text-[10px] font-medium uppercase tracking-wide text-[var(--color-ink-muted)]">
                  {user.role ?? "STUDENT"} · Profile
                </p>
              </div>
            </Link>
            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <Link href="/profile" onClick={() => setDrawerOpen(false)}>
                <Button variant="outline" size="sm" className="w-full h-7.5 px-2 text-[11px]">
                  <UserCircle2 className="h-3.5 w-3.5" />
                  Profile
                </Button>
              </Link>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => void signOut({ callbackUrl: "/" })}
                className="w-full h-7.5 px-2 text-[11px] text-[var(--color-danger)] hover:bg-[var(--color-danger-soft)]"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign out
              </Button>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3.5">
            <p className="text-xs font-semibold text-[var(--color-ink)]">
              Sign in required
            </p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-[var(--color-ink-muted)]">
              Sign in with your MedLearn 2.0 account to continue.
            </p>
            <Link href="/auth/login" className="mt-2.5 block">
              <Button variant="primary" size="sm" className="w-full rounded-xl">
                <LogIn className="h-3.5 w-3.5" />
                Sign in
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex">
      {/* Desktop Left Sidebar — Calm Obsidian Spatial Rail */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col border-r border-[var(--color-border)] bg-[var(--color-canvas)]/92 backdrop-blur-xl sticky top-0 h-screen">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[var(--color-navy-950)]/50 backdrop-blur-[1px]"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 flex w-72 max-w-[85vw] flex-col bg-[var(--color-surface)] shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar — Restraint Glass */}
        <header className="sticky top-0 z-30 flex h-[70px] items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--color-canvas)]/82 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-ink)] lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>

            <form
              onSubmit={handleSearchSubmit}
              className="relative flex-1 max-w-md"
              role="search"
            >
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]" />
              <input
                type="search"
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onFocus={() => setPaletteOpen(true)}
                placeholder="Search diseases, drugs, 3D viewers, IMP topics…"
                aria-label="Global academic search"
                className="h-9 w-full rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] pl-9 pr-14 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:border-[var(--color-teal-500)] focus:outline-none focus:ring-2 focus:ring-[var(--color-teal-500)]/20"
              />
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                aria-label="Open command search palette"
                className="hidden sm:inline-flex absolute right-2 top-1/2 -translate-y-1/2 items-center rounded border border-[var(--color-border)] bg-[var(--color-surface)] px-1.5 py-0.5 font-mono text-[10px] font-medium text-[var(--color-ink-muted)] cursor-pointer hover:border-[var(--color-gold-500)]/60"
              >
                ⌘K
              </button>
            </form>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/resources#imp-coverage"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--color-gold-200)] bg-[var(--color-gold-50)] px-3 py-1.5 text-[11px] font-semibold tracking-wide text-[var(--color-gold-700)] hover:bg-[var(--color-gold-100)] transition-colors"
              title="Academic source & IMP coverage status"
            >
              <Bell className="h-3.5 w-3.5 text-[var(--color-gold-600)]" />
              <span>MedLearn v2.0</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-ink-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-ink)] cursor-pointer"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            {isSignedIn ? (
              <Link href="/profile">
                <Button variant="outline" size="sm" className="hidden sm:inline-flex rounded-full gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-[var(--color-gold-200)] bg-[var(--color-teal-50)] text-[10px] font-bold text-[var(--color-teal-700)]">
                    {initials}
                  </span>
                  <span>{firstName}</span>
                </Button>
              </Link>
            ) : (
              <Link href="/auth/login">
                <Button variant="outline" size="sm" className="hidden sm:inline-flex rounded-full">
                  Sign in
                </Button>
              </Link>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className={cn("flex-1 py-5", fullWidth ? "px-4 sm:px-6 lg:px-8" : "px-4 py-6 sm:px-6 lg:px-8")}>
          <div className={cn("mx-auto", fullWidth ? "w-full max-w-none" : "max-w-6xl")}>
            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav
                aria-label="Breadcrumb"
                className="mb-3 flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-ink-muted)]"
              >
                {breadcrumbs.map((bc, idx) => (
                  <React.Fragment key={`${bc.label}-${idx}`}>
                    {idx > 0 && <ChevronRight className="h-3 w-3 opacity-60" />}
                    {bc.href ? (
                      <Link
                        href={bc.href}
                        className="hover:text-[var(--color-teal-700)] transition-colors"
                      >
                        {bc.label}
                      </Link>
                    ) : (
                      <span className="font-medium text-[var(--color-ink-secondary)]">
                        {bc.label}
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </nav>
            )}

            <div className="mb-6 pb-4 border-b border-[var(--color-border)]">
              <h1 className="font-display text-[30px] font-semibold tracking-[-0.02em] text-[var(--color-ink)] sm:text-[38px] leading-[1.08]">
                {title}
              </h1>
              {subtitle && (
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--color-ink-secondary)]">
                  {subtitle}
                </p>
              )}
            </div>

            {children}
          </div>
        </main>
      </div>

      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
    </div>
  );
}

function SidebarGroup({
  title,
  items,
  isActive,
  onNavigate,
}: {
  title: string;
  items: NavItem[];
  isActive: (href: string) => boolean;
  onNavigate: () => void;
}) {
  return (
    <div>
      <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-[0.07em] text-[var(--color-ink-muted)]">
        {title}
      </p>
      <nav className="space-y-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.href) && !item.href.includes("#");
          return (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors border",
                active
                  ? "border-[var(--color-gold-200)] bg-[var(--color-teal-50)] text-[var(--color-teal-700)] font-semibold"
                  : "border-transparent text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)]/70 hover:text-[var(--color-ink)]"
              )}
            >
              <Icon className={cn("h-4 w-4 shrink-0", active ? "text-[var(--color-teal-600)]" : "")} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
