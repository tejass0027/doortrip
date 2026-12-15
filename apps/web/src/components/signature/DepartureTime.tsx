"use client";

import { clockParts, type TimeInput } from "@doortrip/engine";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Size = "sm" | "md" | "lg";

const cellSizes: Record<Size, string> = {
  sm: "h-9 w-6 text-xl",
  md: "h-12 w-8 text-3xl",
  lg: "h-[4.5rem] w-12 text-5xl",
};

const colonSizes: Record<Size, string> = {
  sm: "text-xl",
  md: "text-3xl",
  lg: "text-5xl",
};

const periodSizes: Record<Size, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

/** useLayoutEffect warns on the server, so fall back to useEffect there. */
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

const STEP_MS = 70;
const STAGGER_MS = 45;

interface Cell {
  /** What is showing now. */
  char: string;
  /** What was showing before; the flap falls from this to `char`. */
  prev: string;
  /** Bumps on every change so the CSS animation restarts. */
  tick: number;
}

function randomDigit(): string {
  return String(Math.floor(Math.random() * 10));
}

/** One half of a flap: the top or bottom of a character, clipped. */
function Half({
  char,
  half,
  className,
}: {
  char: string;
  half: "top" | "bottom";
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute inset-x-0 flex justify-center overflow-hidden bg-board text-on-board",
        half === "top" ? "top-0 h-1/2 items-start" : "bottom-0 h-1/2 items-end",
        className,
      )}
    >
      <span className="flex h-[200%] items-center leading-none">{char}</span>
    </span>
  );
}

function FlapCell({ cell, size }: { cell: Cell; size: Size }) {
  const flipping = cell.prev !== cell.char;
  return (
    <span
      aria-hidden
      className={cn(
        "figures relative inline-block rounded-[2px] bg-board font-medium [perspective:300px]",
        cellSizes[size],
      )}
    >
      {/* Resting faces: new top over old bottom. */}
      <Half char={cell.char} half="top" />
      <Half char={flipping ? cell.prev : cell.char} half="bottom" />
      {flipping ? (
        <>
          {/* Old top falls away, new bottom swings up into place. */}
          <Half
            key={`d${cell.tick}`}
            char={cell.prev}
            half="top"
            className="origin-bottom [animation:flap-down_60ms_ease-in_forwards] [backface-visibility:hidden]"
          />
          <Half
            key={`u${cell.tick}`}
            char={cell.char}
            half="bottom"
            className="origin-top [animation:flap-up_60ms_ease-out_60ms_backwards] [backface-visibility:hidden]"
          />
        </>
      ) : null}
      {/* The seam where the two flaps meet. */}
      <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-on-board/25" />
    </span>
  );
}

export interface DepartureTimeProps {
  /** An instant. Shown in IST, 12-hour. */
  at: TimeInput;
  size?: Size;
  /** Turn the on-load flip off (it is also off when the visitor prefers reduced motion). */
  still?: boolean;
  className?: string;
}

/**
 * A time on a station departure board: amber digits on black cells that flip into place
 * once when the page loads. IST, 12-hour.
 */
export function DepartureTime({ at, size = "md", still = false, className }: DepartureTimeProps) {
  const { hour12, minute, period } = clockParts(at);
  const text = `${hour12}:${String(minute).padStart(2, "0")}`;
  const spoken = `${text} ${period}`;
  const chars = text.split("");

  const [cells, setCells] = useState<Cell[]>(() =>
    chars.map((char) => ({ char, prev: char, tick: 0 })),
  );
  const timers = useRef<number[]>([]);

  useIsoLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = text.split("");

    // Re-sync to the new text, then (unless motion is off) flip each digit through a few
    // random values before it lands.
    for (const id of timers.current) window.clearTimeout(id);
    timers.current = [];

    const settle = (index: number, char: string) =>
      setCells((current) =>
        targets.map((target, i) => {
          const cell = current[i] ?? { char: target, prev: target, tick: 0 };
          return i === index ? { char, prev: cell.char, tick: cell.tick + 1 } : cell;
        }),
      );

    if (reduce || still) {
      timers.current.push(
        window.setTimeout(
          () => setCells(targets.map((char) => ({ char, prev: char, tick: 0 }))),
          0,
        ),
      );
      return;
    }

    targets.forEach((target, index) => {
      if (target === ":") return;
      const flips = 2 + index;
      for (let step = 0; step <= flips; step += 1) {
        const char = step === flips ? target : randomDigit();
        timers.current.push(
          window.setTimeout(() => settle(index, char), index * STAGGER_MS + step * STEP_MS),
        );
      }
    });

    return () => {
      for (const id of timers.current) window.clearTimeout(id);
    };
  }, [text, still]);

  return (
    <span
      role="img"
      aria-label={spoken}
      className={cn("inline-flex items-center gap-1", className)}
    >
      {chars.map((char, index) =>
        char === ":" ? (
          <span
            key={index}
            aria-hidden
            className={cn("figures px-0.5 font-medium leading-none text-ink", colonSizes[size])}
          >
            :
          </span>
        ) : (
          <FlapCell key={index} cell={cells[index] ?? { char, prev: char, tick: 0 }} size={size} />
        ),
      )}
      <span
        aria-hidden
        className={cn("label-caps ml-1.5 self-end pb-1 text-ink", periodSizes[size])}
      >
        {period}
      </span>
    </span>
  );
}
