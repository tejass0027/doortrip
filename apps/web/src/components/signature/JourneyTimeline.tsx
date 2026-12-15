import {
  addMinutes,
  formatClock,
  formatDuration,
  formatINR,
  layoutTimeline,
  type PlacedBlock,
  type TimeInput,
} from "@doortrip/engine";
import type { TimelineBlock } from "@doortrip/types";
import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { Badge } from "@/components/ui/Badge";
import { Hatch } from "@/components/ui/Hatch";
import { Perforation } from "@/components/ui/Perforation";
import { MODE_LABEL, ModeIcon, ModeMark, modeFill, modeOn } from "./ModeIcon";

export interface JourneyTimelineProps {
  blocks: readonly TimelineBlock[];
  /** When the journey starts (leaving home). Shown in IST. */
  departAt: TimeInput;
  /**
   * `strip` is the compact horizontal ticket strip; `detail` is the vertical, step-by-step
   * version for sheets and full pages.
   */
  variant?: "strip" | "detail";
  /** `strip` only. `none` hides the key but keeps it for screen readers. */
  legend?: "full" | "none";
  className?: string;
}

const delay = (index: number): CSSProperties => ({ "--i": index }) as CSSProperties;

function describe(block: TimelineBlock): string {
  if (block.kind === "buffer") return `${block.label}, ${formatDuration(block.minutes)}`;
  const cost = block.costInr !== undefined ? `, ${formatINR(block.costInr)}` : "";
  return `${MODE_LABEL[block.mode]}: ${block.label}, ${formatDuration(block.minutes)}${cost}`;
}

/** The little punched hole where one block hands over to the next. */
function PunchHole({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <span
      aria-hidden
      style={style}
      className={cn(
        "absolute z-10 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[1.5px] border-ink bg-paper-2",
        className,
      )}
    />
  );
}

function Bar({ placed, index }: { placed: PlacedBlock; index: number }) {
  const { block } = placed;
  // The icon is 20px and a punch hole eats ~14px of each bar, so a bar only shows its icon
  // when it is wide enough in pixels. Container queries on the track decide that, so the
  // same strip works inside a phone ticket and across a desktop page.
  const iconVisibility =
    placed.widthPct >= 22 ? "" : placed.widthPct >= 12 ? "hidden @sm:block" : "hidden @lg:block";
  return (
    <div
      aria-hidden
      className={cn(
        "draw-x absolute inset-y-0 grid place-items-center overflow-hidden border-[1.5px] border-ink",
        block.kind === "buffer" ? "bg-paper-2 text-ink-3" : "",
      )}
      style={{
        ...delay(index),
        left: `${placed.startPct}%`,
        width: `calc(${placed.widthPct}% + 1.5px)`,
        ...(block.kind === "segment"
          ? { background: modeFill(block.mode), color: modeOn(block.mode) }
          : {}),
      }}
    >
      {block.kind === "buffer" ? <Hatch gap={7} /> : null}
      {block.kind === "segment" ? (
        <ModeIcon mode={block.mode} size={20} className={iconVisibility} />
      ) : null}
    </div>
  );
}

function Legend({ placed, srOnly }: { placed: PlacedBlock[]; srOnly: boolean }) {
  return (
    <ol
      className={cn(
        srOnly
          ? "sr-only"
          : "grid gap-x-8 gap-y-2.5 border-t-[1.5px] border-ink px-4 py-4 @xl:grid-cols-2",
      )}
    >
      {placed.map(({ block }) => (
        <li key={block.id} className="flex items-center gap-3">
          {block.kind === "segment" ? (
            <ModeMark mode={block.mode} size={28} />
          ) : (
            <span
              aria-hidden
              className="relative size-7 shrink-0 overflow-hidden rounded-xs border-[1.5px] border-ink bg-paper-2 text-ink-3"
            >
              <Hatch gap={6} />
            </span>
          )}
          <span className="min-w-0 flex-1">
            <span className="block text-sm leading-tight font-medium">{block.label}</span>
            {block.kind === "segment" ? (
              <span className="block text-xs text-ink-3">{MODE_LABEL[block.mode]}</span>
            ) : block.reason ? (
              <span className="block text-xs text-ink-3">{block.reason}</span>
            ) : null}
          </span>
          <span className="figures shrink-0 text-right text-sm">
            <span className="block">{formatDuration(block.minutes)}</span>
            {block.kind === "segment" && block.costInr !== undefined ? (
              <span className="block text-xs text-ink-2">
                {block.approx ? "≈ " : ""}
                {formatINR(block.costInr)}
              </span>
            ) : null}
          </span>
        </li>
      ))}
    </ol>
  );
}

function Strip({
  blocks,
  departAt,
  legend,
  className,
}: Required<Pick<JourneyTimelineProps, "blocks" | "departAt" | "legend">> & {
  className?: string;
}) {
  const { placed, totalMinutes } = layoutTimeline(blocks, { minWidthPct: 9 });
  const arriveAt = addMinutes(departAt, totalMinutes);

  return (
    <figure
      className={cn("@container rounded-xs border-[1.5px] border-ink bg-paper-2", className)}
      aria-label={`Journey: ${formatClock(departAt)} to ${formatClock(arriveAt)}, ${formatDuration(totalMinutes)}`}
    >
      <Perforation className="mt-1 px-1" />
      <div aria-hidden className="px-4 pt-2 pb-5">
        <div className="figures flex items-baseline justify-between gap-2 text-sm whitespace-nowrap">
          <span>{formatClock(departAt)}</span>
          <span className="hidden text-ink-3 @xs:inline">{formatDuration(totalMinutes)}</span>
          <span>{formatClock(arriveAt)}</span>
        </div>
        <div className="@container relative mt-2 h-11">
          {placed.map((entry, index) => (
            <Bar key={entry.block.id} placed={entry} index={index} />
          ))}
          {placed.slice(1).map((entry) => (
            <PunchHole
              key={entry.block.id}
              className="top-1/2"
              style={{ left: `${entry.startPct}%` }}
            />
          ))}
        </div>
      </div>
      <Perforation className="mb-1 px-1" />
      <Legend placed={placed} srOnly={legend === "none"} />
    </figure>
  );
}

function Detail({
  blocks,
  departAt,
  className,
}: Required<Pick<JourneyTimelineProps, "blocks" | "departAt">> & { className?: string }) {
  const { placed, totalMinutes } = layoutTimeline(blocks);
  const arriveAt = addMinutes(departAt, totalMinutes);

  return (
    <ol className={cn("relative", className)}>
      {placed.map((entry, index) => {
        const { block } = entry;
        return (
          <li
            key={block.id}
            className={cn(
              "grid grid-cols-[4.75rem_1.25rem_1fr] gap-x-3",
              index > 0 && "-mt-[1.5px]",
            )}
          >
            <time
              dateTime={addMinutes(departAt, entry.startMinute).toISOString()}
              className="figures pt-3.5 text-sm text-ink-2"
            >
              {formatClock(addMinutes(departAt, entry.startMinute))}
            </time>
            <div aria-hidden className="relative">
              <span
                className={cn(
                  "draw-y absolute inset-0 border-[1.5px] border-ink",
                  block.kind === "buffer" ? "overflow-hidden bg-paper-2 text-ink-3" : "",
                )}
                style={{
                  ...delay(index),
                  ...(block.kind === "segment" ? { background: modeFill(block.mode) } : {}),
                }}
              >
                {block.kind === "buffer" ? <Hatch gap={7} /> : null}
              </span>
              {index > 0 ? <PunchHole className="top-0 left-1/2 bg-paper" /> : null}
            </div>
            <div
              className={cn(
                "flex flex-col justify-center gap-1 py-3.5",
                block.kind === "segment" ? "min-h-24" : "min-h-16",
              )}
            >
              {block.kind === "segment" ? (
                <>
                  <p className="flex items-center gap-2 text-base font-medium">
                    <ModeIcon mode={block.mode} size={20} label={MODE_LABEL[block.mode]} />
                    {block.label}
                  </p>
                  {block.from && block.to ? (
                    <p className="text-sm text-ink-2">
                      {block.from} <span aria-hidden>→</span>
                      <span className="sr-only">to</span> {block.to}
                    </p>
                  ) : null}
                  <p className="figures flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
                    <span>{formatDuration(block.minutes)}</span>
                    {block.costInr !== undefined ? (
                      <span>
                        {block.approx ? "≈ " : ""}
                        {formatINR(block.costInr)}
                      </span>
                    ) : null}
                    {block.approx ? <Badge tone="approx">approx</Badge> : null}
                  </p>
                </>
              ) : (
                <>
                  <p className="text-base text-ink-2 italic">{block.label}</p>
                  <p className="text-sm text-ink-3">
                    <span className="figures">{formatDuration(block.minutes)}</span>
                    {block.reason ? ` · ${block.reason}` : null}
                  </p>
                </>
              )}
              <span className="sr-only">{describe(block)}</span>
            </div>
          </li>
        );
      })}
      <li className="grid grid-cols-[4.75rem_1.25rem_1fr] gap-x-3">
        <time dateTime={arriveAt.toISOString()} className="figures pt-2 text-sm font-medium">
          {formatClock(arriveAt)}
        </time>
        <span aria-hidden className="relative">
          <span className="absolute top-2.5 left-1/2 size-3.5 -translate-x-1/2 border-[1.5px] border-ink bg-ink" />
        </span>
        <p className="label-caps pt-2.5 text-ink-2">
          At the door. {formatDuration(totalMinutes)} total.
        </p>
      </li>
    </ol>
  );
}

/**
 * A journey drawn like a ticket strip. Segments are bars in their mode colour; buffers
 * (check-in, baggage, boarding) are hatched blocks of their own; a punched hole marks
 * each hand-over. Bars draw in left to right (top to bottom in `detail`).
 */
export function JourneyTimeline({
  blocks,
  departAt,
  variant = "strip",
  legend = "full",
  className,
}: JourneyTimelineProps) {
  return variant === "detail" ? (
    <Detail blocks={blocks} departAt={departAt} className={className} />
  ) : (
    <Strip blocks={blocks} departAt={departAt} legend={legend} className={className} />
  );
}
