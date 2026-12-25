import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold tracking-[0.02em] backdrop-blur-sm transition-colors",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-[var(--color-ink)] text-[var(--color-canvas)]",
        gold:
          "border-[var(--color-gold-200)] bg-[var(--color-gold-50)] text-[var(--color-gold-700)] shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]",
        secondary:
          "border-[var(--color-border)] bg-[var(--color-canvas-alt)]/80 text-[var(--color-ink-secondary)]",
        teal:
          "border-[var(--color-micro-border)] bg-[var(--color-teal-50)] text-[var(--color-teal-700)]",
        pathology:
          "border-[var(--color-path-border)] bg-[var(--color-path-soft)] text-[var(--color-path)]",
        pharmacology:
          "border-[var(--color-pharm-border)] bg-[var(--color-pharm-soft)] text-[var(--color-pharm)]",
        microbiology:
          "border-[var(--color-micro-border)] bg-[var(--color-micro-soft)] text-[var(--color-micro)]",
        warning:
          "border-amber-400/35 bg-[var(--color-warning-soft)] text-[var(--color-warning)]",
        success:
          "border-emerald-400/35 bg-[var(--color-success-soft)] text-[var(--color-success)]",
        outline:
          "border-[var(--color-border-strong)] text-[var(--color-ink-secondary)]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
