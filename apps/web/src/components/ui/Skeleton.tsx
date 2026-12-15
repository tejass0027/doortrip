import { cn } from "@/lib/cn";
import { TicketCard } from "@/components/signature/TicketCard";
import { Hatch } from "./Hatch";

/** A placeholder block: hatched like a buffer, breathing slowly. Never a spinner. */
export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "skeleton-pulse relative overflow-hidden rounded-xs border-[1.5px] border-ink-3 bg-paper-2 text-ink-3",
        className,
      )}
    >
      <Hatch gap={6} strokeWidth={1} />
    </div>
  );
}

/** What an option ticket looks like while its fares are still being fetched. */
export function SkeletonTicket({ className }: { className?: string }) {
  return (
    <div role="status" className={className}>
      <span className="sr-only">Loading your options</span>
      <TicketCard label="One moment" tone="paper" index="··" serial="Checking fares">
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-2">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-9 w-32" />
            </div>
            <Skeleton className="h-6 w-16" />
          </div>
          <Skeleton className="h-16 w-full max-w-64" />
          <Skeleton className="h-10 w-full" />
          <div className="flex gap-3">
            <Skeleton className="h-11 w-28" />
            <Skeleton className="h-11 w-20" />
          </div>
        </div>
      </TicketCard>
    </div>
  );
}
