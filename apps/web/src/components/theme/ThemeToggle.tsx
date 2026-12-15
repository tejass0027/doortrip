"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { THEME_STORAGE_KEY } from "./theme-script";

type Choice = "system" | "light" | "dark";

const CHANGE_EVENT = "doortrip-theme-change";

const options: { value: Choice; label: string; Icon: typeof Sun }[] = [
  { value: "system", label: "Match my device", Icon: Monitor },
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
];

function subscribe(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function readChoice(): Choice {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    return saved === "light" || saved === "dark" ? saved : "system";
  } catch {
    return "system";
  }
}

function applyChoice(choice: Choice): void {
  const root = document.documentElement;
  if (choice === "system") {
    root.removeAttribute("data-theme");
  } else {
    root.setAttribute("data-theme", choice);
  }
  try {
    if (choice === "system") localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, choice);
  } catch {
    // Private mode: the choice just will not persist.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function ThemeToggle({ className }: { className?: string }) {
  const choice = useSyncExternalStore(subscribe, readChoice, () => "system" as Choice);

  return (
    <div
      role="group"
      aria-label="Colour theme"
      className={cn("inline-flex border-[1.5px] border-ink rounded-xs", className)}
    >
      {options.map(({ value, label, Icon }, index) => (
        <button
          key={value}
          type="button"
          aria-pressed={choice === value}
          aria-label={label}
          title={label}
          onClick={() => applyChoice(value)}
          className={cn(
            "grid size-11 place-items-center transition-colors duration-150",
            index > 0 && "border-l-[1.5px] border-ink",
            choice === value ? "bg-ink text-paper" : "text-ink hover:bg-paper-2",
          )}
        >
          <Icon aria-hidden strokeWidth={1.5} className="size-5" />
        </button>
      ))}
    </div>
  );
}
