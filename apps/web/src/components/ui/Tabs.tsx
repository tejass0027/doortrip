"use client";

import { Tabs as RadixTabs } from "radix-ui";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const Tabs = RadixTabs.Root;

export function TabsList({ className, ...props }: ComponentProps<typeof RadixTabs.List>) {
  return (
    <RadixTabs.List
      className={cn("flex gap-1 overflow-x-auto border-b-[1.5px] border-ink", className)}
      {...props}
    />
  );
}

export function TabsTrigger({ className, ...props }: ComponentProps<typeof RadixTabs.Trigger>) {
  return (
    <RadixTabs.Trigger
      className={cn(
        "relative min-h-11 shrink-0 px-4 font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.08em] text-ink-3 transition-colors duration-150 hover:text-ink data-[state=active]:text-ink",
        // The active tab gets a heavy ink bar that sits on the rule, like a ticket-class marker.
        "after:absolute after:inset-x-0 after:-bottom-[1.5px] after:h-[3px] after:bg-ink after:opacity-0 data-[state=active]:after:opacity-100",
        className,
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }: ComponentProps<typeof RadixTabs.Content>) {
  return <RadixTabs.Content className={cn("pt-4", className)} {...props} />;
}
