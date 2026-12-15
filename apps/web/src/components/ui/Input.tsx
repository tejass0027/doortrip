import { CircleAlert } from "lucide-react";
import { useId, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  hint?: string;
  error?: string;
  /** A short fixed prefix inside the box, e.g. "BLR" or "₹". */
  leading?: ReactNode;
}

/** The box every text field shares. Select reuses it so the two always match. */
export const fieldBox =
  "flex min-h-12 rounded-xs border-[1.5px] bg-paper-2 transition-colors duration-150 focus-within:bg-paper focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-focus";

export function Input({
  label,
  hint,
  error,
  leading,
  className,
  id: idProp,
  ...props
}: InputProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label htmlFor={id} className="label-caps text-ink-2">
        {label}
      </label>
      <div className={cn(fieldBox, error ? "border-alert" : "border-ink")}>
        {leading ? (
          <span
            aria-hidden
            className="figures grid place-items-center border-r-[1.5px] border-ink px-3 text-sm font-medium text-ink-2"
          >
            {leading}
          </span>
        ) : null}
        <input
          id={id}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className="min-w-0 flex-1 bg-transparent px-3 text-base text-ink outline-none placeholder:text-ink-3 disabled:opacity-50"
          {...props}
        />
      </div>
      {error ? (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm text-alert">
          <CircleAlert aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-sm text-ink-3">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
