import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  /** On when the filter is applied. */
  selected?: boolean;
  /** A leading mark, e.g. a ModeIcon. */
  icon?: ReactNode;
  children: ReactNode;
}

/** A filter you can switch on and off: "Cabin bag only", "Leave after 6 am". */
export function Chip({
  selected = false,
  icon,
  className,
  children,
  type = "button",
  ...props
}: ChipProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={cn(
        "inline-flex min-h-11 items-center gap-2 rounded-xs border-[1.5px] border-ink px-3.5 font-sans text-sm font-medium whitespace-nowrap transition-colors duration-150",
        selected ? "bg-ink text-paper" : "bg-transparent text-ink hover:bg-paper-2",
        className,
      )}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
