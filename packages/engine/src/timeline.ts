import type { TimelineBlock } from "@doortrip/types";

export interface PlacedBlock {
  block: TimelineBlock;
  /** Minutes from the start of the journey. */
  startMinute: number;
  endMinute: number;
  /** Share of the strip, 0–100. Already floored so tiny blocks stay visible. */
  widthPct: number;
  /** Where the block starts along the strip, 0–100. */
  startPct: number;
}

export interface TimelineLayout {
  placed: PlacedBlock[];
  totalMinutes: number;
}

/**
 * Split 100% between weights in proportion, but never give any block less than
 * `minPct`. Blocks that would fall under the floor are pinned to it and the rest
 * share what is left, so a 5-minute walk is still a visible sliver.
 */
export function allocateWidths(weights: readonly number[], minPct: number): number[] {
  const count = weights.length;
  if (count === 0) return [];

  // The floor can never exceed an equal share, or the total would pass 100.
  const floor = Math.min(minPct, 100 / count);
  const pinned = new Set<number>();

  for (;;) {
    const free = weights.map((_, index) => index).filter((index) => !pinned.has(index));
    const pool = 100 - pinned.size * floor;
    const freeWeight = free.reduce((sum, index) => sum + (weights[index] ?? 0), 0);
    const shareOf = (index: number): number =>
      freeWeight > 0 ? ((weights[index] ?? 0) / freeWeight) * pool : pool / free.length;

    let pinnedMore = false;
    for (const index of free) {
      if (shareOf(index) < floor) {
        pinned.add(index);
        pinnedMore = true;
      }
    }

    if (!pinnedMore) {
      return weights.map((_, index) => (pinned.has(index) ? floor : shareOf(index)));
    }
  }
}

export function layoutTimeline(
  blocks: readonly TimelineBlock[],
  options: { minWidthPct?: number } = {},
): TimelineLayout {
  const { minWidthPct = 8 } = options;
  const totalMinutes = blocks.reduce((sum, block) => sum + block.minutes, 0);
  const widths = allocateWidths(
    blocks.map((block) => block.minutes),
    minWidthPct,
  );

  let minuteCursor = 0;
  let pctCursor = 0;
  const placed = blocks.map((block, index) => {
    const widthPct = widths[index] ?? 0;
    const entry: PlacedBlock = {
      block,
      startMinute: minuteCursor,
      endMinute: minuteCursor + block.minutes,
      widthPct,
      startPct: pctCursor,
    };
    minuteCursor += block.minutes;
    pctCursor += widthPct;
    return entry;
  });

  return { placed, totalMinutes };
}

export interface JourneySummary {
  /** Door to door, buffers included. */
  totalMinutes: number;
  bufferMinutes: number;
  /** Time actually spent moving. */
  movingMinutes: number;
  costInr: number;
  /** True if any segment's figure is an estimate. */
  hasApprox: boolean;
}

export function summarize(blocks: readonly TimelineBlock[]): JourneySummary {
  let bufferMinutes = 0;
  let movingMinutes = 0;
  let costInr = 0;
  let hasApprox = false;

  for (const block of blocks) {
    if (block.kind === "buffer") {
      bufferMinutes += block.minutes;
    } else {
      movingMinutes += block.minutes;
      costInr += block.costInr ?? 0;
      hasApprox ||= block.approx === true;
    }
  }

  return {
    totalMinutes: bufferMinutes + movingMinutes,
    bufferMinutes,
    movingMinutes,
    costInr,
    hasApprox,
  };
}
