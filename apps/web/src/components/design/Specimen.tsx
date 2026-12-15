import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ThemeScope, type ThemeValue } from "@/components/theme/ThemeScope";

const themes: ThemeValue[] = ["light", "dark"];

/** One numbered section of the /design page: a label column and the specimens beside it. */
export function Section({
  id,
  number,
  title,
  note,
  children,
}: {
  id: string;
  number: string;
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-6 gap-6 border-t-[1.5px] border-ink py-10 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-10"
    >
      <header className="lg:sticky lg:top-6 lg:self-start">
        <p className="figures text-sm text-ink-2">{number}</p>
        <h2 id={`${id}-title`} className="font-headline mt-1 text-3xl">
          {title}
        </h2>
        <p className="mt-3 max-w-prose text-sm text-ink-2">{note}</p>
      </header>
      <div className="min-w-0 space-y-6">{children}</div>
    </section>
  );
}

/**
 * Shows the same thing twice, once in light and once in dark, in bordered frames.
 * `split` puts them side by side on wide screens; `stack` gives each the full width.
 */
export function Specimen({
  children,
  layout = "split",
}: {
  children: (theme: ThemeValue) => ReactNode;
  layout?: "split" | "stack";
}) {
  return (
    <div className={cn("grid gap-8", layout === "split" && "xl:grid-cols-2")}>
      {themes.map((theme) => (
        <ThemeScope
          key={theme}
          theme={theme}
          className="relative rounded-xs border-[1.5px] border-ink p-4 pt-8 sm:p-7 sm:pt-9"
        >
          <span className="label-caps absolute top-0 left-4 -translate-y-1/2 rounded-xs bg-ink px-2.5 py-1 text-paper">
            {theme}
          </span>
          {children(theme)}
        </ThemeScope>
      ))}
    </div>
  );
}

/** A small caption above a group inside a specimen. */
export function Caption({ children }: { children: ReactNode }) {
  return <p className="label-caps mb-3 text-ink-2">{children}</p>;
}
