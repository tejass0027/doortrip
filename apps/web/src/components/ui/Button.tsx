import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "md" | "lg";

const base =
  "inline-flex select-none items-center justify-center gap-2 rounded-xs border-[1.5px] font-sans font-semibold uppercase tracking-[0.08em] whitespace-nowrap transition-[transform,box-shadow,background-color,color] duration-150 ease-ticket disabled:pointer-events-none disabled:opacity-40";

const variants: Record<ButtonVariant, string> = {
  // The one loud thing on a screen: auto-rickshaw yellow with a hard ink stamp underneath.
  primary:
    "border-on-accent bg-accent text-on-accent shadow-stamp hover:-translate-x-px hover:-translate-y-px hover:shadow-stamp-lg active:translate-x-0.5 active:translate-y-0.5 active:shadow-none",
  secondary: "border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
  ghost:
    "border-transparent bg-transparent text-ink underline decoration-1 underline-offset-4 hover:bg-paper-2",
};

const sizes: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 text-[0.8125rem]",
  lg: "min-h-14 px-7 text-sm",
};

/** Class names for anything that should look like a button, e.g. a link. */
export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
): string {
  return cn(base, variants[variant], sizes[size], variant === "ghost" && "px-3", className);
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}
