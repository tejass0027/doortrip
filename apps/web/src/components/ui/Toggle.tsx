"use client";

import { Switch } from "radix-ui";
import { useId } from "react";
import { cn } from "@/lib/cn";

export interface ToggleProps {
  label: string;
  /** One line on what it changes, e.g. "Saves 20 min at check-in". */
  hint?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

/** An on/off switch drawn like the slide switch on a bus panel: square, with ON/OFF stamped in. */
export function Toggle({
  label,
  hint,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled,
  className,
}: ToggleProps) {
  const id = useId();

  return (
    <div className={cn("flex min-h-11 items-start justify-between gap-4", className)}>
      <label htmlFor={id} className="flex-1 cursor-pointer py-1.5">
        <span className="block text-base font-medium text-ink">{label}</span>
        {hint ? <span className="block text-sm text-ink-3">{hint}</span> : null}
      </label>
      <Switch.Root
        id={id}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className="group relative mt-1 flex h-7 w-13 shrink-0 items-center rounded-xs border-[1.5px] border-ink bg-paper-2 transition-colors duration-150 data-[state=checked]:bg-railway disabled:opacity-40"
      >
        <span
          aria-hidden
          className="figures absolute right-1.5 text-[0.625rem] font-medium text-ink-3 group-data-[state=checked]:hidden"
        >
          OFF
        </span>
        <span
          aria-hidden
          className="figures absolute left-1.5 hidden text-[0.625rem] font-medium text-on-railway group-data-[state=checked]:block"
        >
          ON
        </span>
        <Switch.Thumb className="block size-5 translate-x-[3px] rounded-[1px] bg-ink transition-transform duration-150 ease-ticket data-[state=checked]:translate-x-[26px] data-[state=checked]:bg-on-railway" />
      </Switch.Root>
    </div>
  );
}
