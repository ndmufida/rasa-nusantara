import { cn } from "@/utils/cn";

export type ButtonVariant = "dark" | "light" | "outlineDark" | "outlineLight" | "beige" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const BASE =
  "inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-200 disabled:cursor-not-allowed disabled:opacity-45";

const VARIANTS: Record<ButtonVariant, string> = {
  dark: "bg-charcoal-950 text-sand-50 hover:bg-charcoal-800 active:scale-[0.985]",
  light: "bg-sand-100 text-charcoal-950 hover:bg-white active:scale-[0.985]",
  outlineDark:
    "border border-charcoal-900/25 text-charcoal-900 hover:border-charcoal-900/60 hover:bg-charcoal-950/[0.04]",
  outlineLight:
    "border border-sand-100/30 text-sand-100 hover:border-sand-100/70 hover:bg-sand-100/10",
  beige: "bg-sand-300 text-charcoal-950 hover:bg-sand-200 active:scale-[0.985]",
  ghost: "text-charcoal-700 hover:bg-charcoal-950/[0.05]",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-[0.8rem]",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3.5 text-sm sm:text-[0.95rem]",
};

/** Kelas tombol bersama agar tampilan seluruh tombol konsisten. */
export function buttonStyles(
  variant: ButtonVariant = "dark",
  size: ButtonSize = "md",
  className?: string,
): string {
  return cn(BASE, VARIANTS[variant], SIZES[size], className);
}
