import Link from "next/link";
import { cn } from "@/lib/utils";

interface MedLearnLogoProps {
  href?: string;
  compact?: boolean;
  className?: string;
  invert?: boolean;
}

export function MedLearnLogo({
  href = "/",
  compact = false,
  className,
  invert = false,
}: MedLearnLogoProps) {
  return (
    <Link
      href={href}
      className={cn("inline-flex items-center gap-2.5 group shrink-0", className)}
      aria-label="MedLearn 2.0 Home"
    >
      <span
        className={cn(
          "relative flex h-8 w-8 items-center justify-center rounded-[10px] transition-transform duration-200 group-hover:scale-[1.06] border",
          invert
            ? "bg-white/[0.06] border-teal-300/35 text-teal-300 shadow-[0_0_24px_-6px_rgba(45,212,191,0.5)]"
            : "bg-[var(--color-navy-900)]/90 dark:bg-white/[0.05] border-teal-500/40 dark:border-teal-300/35 text-teal-400 dark:text-teal-300 shadow-[0_0_24px_-8px_rgba(45,212,191,0.45)]"
        )}
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M12 4v16M4 12h16"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#f4f7fb" />
        </svg>
      </span>
      {!compact && (
        <span className="flex items-baseline gap-1 leading-none">
          <span
            className={cn(
              "font-display text-[16px] font-bold tracking-[-0.025em]",
              invert ? "text-white" : "text-[var(--color-ink)]"
            )}
          >
            MedLearn
          </span>
          <span
            className={cn(
              "font-display text-[15px] font-medium tracking-[-0.02em]",
              invert ? "text-slate-400" : "text-[var(--color-ink-muted)]"
            )}
          >
            2.0
          </span>
        </span>
      )}
    </Link>
  );
}
