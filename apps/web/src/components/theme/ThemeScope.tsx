"use client";

import { createContext, useContext, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ThemeValue = "light" | "dark";

const ThemeScopeContext = createContext<ThemeValue | undefined>(undefined);

/**
 * Renders a subtree in a fixed theme, whatever the page is set to. Colours are CSS
 * variables, so `data-theme` alone is enough to flip every token underneath.
 * The /design page uses it to show each component in light and dark side by side.
 */
export function ThemeScope({
  theme,
  className,
  children,
}: {
  theme: ThemeValue;
  className?: string;
  children: ReactNode;
}) {
  return (
    <ThemeScopeContext value={theme}>
      <div data-theme={theme} className={cn("bg-paper text-ink", className)}>
        {children}
      </div>
    </ThemeScopeContext>
  );
}

/** The theme of the nearest ThemeScope, if any. Portalled content needs it to stay in theme. */
export function useThemeScope(): ThemeValue | undefined {
  return useContext(ThemeScopeContext);
}
