import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-semibold tracking-[-0.005em] transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-teal-500)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 active:translate-y-[1px] active:scale-[0.99] cursor-pointer",
  {
    variants: {
      variant: {
        default:
          "bg-[var(--color-ink)] text-[var(--color-canvas)] border border-white/10 shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_12px_32px_-12px_rgba(45,212,191,0.32)] hover:opacity-92",
        primary:
          "bg-[#0f766e] text-white dark:bg-[#2dd4bf] dark:text-[#041312] font-bold border border-teal-400/20 shadow-[0_10px_24px_-10px_rgba(45,212,191,0.45)] hover:brightness-105",
        gold:
          "bg-[#0f766e]/12 text-[#0f766e] dark:bg-[#2dd4bf]/14 dark:text-[#2dd4bf] border border-[#0f766e]/25 dark:border-[#2dd4bf]/30 hover:bg-[#0f766e]/18 dark:hover:bg-[#2dd4bf]/20",
        outline:
          "border border-[var(--color-border)] bg-[var(--color-surface)]/75 backdrop-blur-md text-[var(--color-ink)] hover:border-[var(--color-border-strong)] hover:bg-[var(--color-canvas-alt)]",
        secondary:
          "bg-[var(--color-navy-50)] text-[var(--color-ink)] border border-[var(--color-border)] hover:bg-[var(--color-navy-100)]",
        ghost:
          "text-[var(--color-ink-secondary)] hover:bg-[var(--color-canvas-alt)] hover:text-[var(--color-ink)]",
        link: "text-[var(--color-teal-700)] underline-offset-4 hover:underline p-0 h-auto",
        destructive:
          "bg-gradient-to-b from-[#e11d48] to-[#be123c] text-white border border-white/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_6px_16px_-4px_rgba(190,18,60,0.45)] hover:brightness-105",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-8.5 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-xl px-6 text-sm font-semibold",
        icon: "h-9 w-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => (
    <button
      ref={ref}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
);
Button.displayName = "Button";

export { Button, buttonVariants };
