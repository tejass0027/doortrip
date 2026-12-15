import { cn } from "@/lib/cn";

/** An arched doorway with a punched-hole knob: the whole trip starts at the door. */
export function DoorMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={cn("size-6 shrink-0", className)}>
      <path d="M4.5 22V10a7.5 7.5 0 0 1 15 0v12Z" fill="var(--dt-ink)" />
      <circle cx="15.25" cy="15.5" r="1.9" fill="var(--dt-accent)" />
    </svg>
  );
}

/** DoorTrip: always one word, capital D, capital T. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <DoorMark />
      <span className="font-headline text-[1.625rem] leading-none">DoorTrip</span>
    </span>
  );
}
