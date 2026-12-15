"use client";

import { Check, ChevronDown } from "lucide-react";
import { Select as RadixSelect } from "radix-ui";
import { useId } from "react";
import { cn } from "@/lib/cn";
import { useThemeScope } from "@/components/theme/ThemeScope";
import { fieldBox } from "./Input";

export interface SelectOption {
  value: string;
  label: string;
  /** Small mono text on the right, e.g. a station code. */
  meta?: string;
}

export interface SelectProps {
  label: string;
  options: readonly SelectOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  hint?: string;
  disabled?: boolean;
  className?: string;
}

export function Select({
  label,
  options,
  value,
  defaultValue,
  onValueChange,
  placeholder = "Pick one",
  hint,
  disabled,
  className,
}: SelectProps) {
  const id = useId();
  const scope = useThemeScope();

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="label-caps text-ink-2">
        {label}
      </label>
      <RadixSelect.Root
        value={value}
        defaultValue={defaultValue}
        onValueChange={onValueChange}
        disabled={disabled}
      >
        <RadixSelect.Trigger
          id={id}
          aria-describedby={hint ? `${id}-hint` : undefined}
          className={cn(
            fieldBox,
            "w-full items-center justify-between gap-2 border-ink px-3 text-left text-base text-ink data-[placeholder]:text-ink-3 disabled:opacity-50",
          )}
        >
          <RadixSelect.Value placeholder={placeholder} />
          <RadixSelect.Icon>
            <ChevronDown aria-hidden strokeWidth={1.75} className="size-5 text-ink" />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>
        <RadixSelect.Portal>
          <RadixSelect.Content
            data-theme={scope}
            position="popper"
            sideOffset={4}
            className="z-90 w-(--radix-select-trigger-width) min-w-48 overflow-hidden rounded-xs border-[1.5px] border-ink bg-paper text-ink shadow-stamp data-[state=open]:animate-[select-in_150ms_var(--ease-ticket)]"
          >
            <RadixSelect.Viewport className="p-1">
              {options.map((option) => (
                <RadixSelect.Item
                  key={option.value}
                  value={option.value}
                  className="relative flex min-h-11 cursor-pointer select-none items-center gap-2 rounded-xs py-2 pr-3 pl-9 text-base outline-none data-[highlighted]:bg-ink data-[highlighted]:text-paper"
                >
                  <RadixSelect.ItemIndicator className="absolute left-3 grid place-items-center">
                    <Check aria-hidden strokeWidth={2} className="size-4" />
                  </RadixSelect.ItemIndicator>
                  <RadixSelect.ItemText>{option.label}</RadixSelect.ItemText>
                  {option.meta ? (
                    <span aria-hidden className="figures ml-auto text-sm opacity-70">
                      {option.meta}
                    </span>
                  ) : null}
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
      {hint ? (
        <p id={`${id}-hint`} className="text-sm text-ink-3">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
