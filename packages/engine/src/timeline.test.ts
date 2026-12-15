import type { TimelineBlock } from "@doortrip/types";
import { describe, expect, it } from "vitest";
import { allocateWidths, layoutTimeline, summarize } from "./timeline";

const sum = (values: readonly number[]) => values.reduce((total, value) => total + value, 0);

const blocks: TimelineBlock[] = [
  { kind: "segment", id: "a", mode: "cab", label: "Cab", minutes: 45, costInr: 600 },
  { kind: "buffer", id: "b", label: "Check-in + security", minutes: 120 },
  { kind: "segment", id: "c", mode: "flight", label: "Flight", minutes: 130, costInr: 5400 },
  { kind: "buffer", id: "d", label: "Baggage", minutes: 30 },
  { kind: "segment", id: "e", mode: "cab", label: "Cab", minutes: 55, costInr: 720, approx: true },
];

describe("allocateWidths", () => {
  it("shares 100% in proportion when nothing is tiny", () => {
    const widths = allocateWidths([50, 25, 25], 5);
    expect(widths[0]).toBeCloseTo(50);
    expect(widths[1]).toBeCloseTo(25);
    expect(sum(widths)).toBeCloseTo(100);
  });

  it("keeps small blocks visible and still totals 100%", () => {
    const widths = allocateWidths([1, 1, 600, 1], 8);
    for (const width of widths) expect(width).toBeGreaterThanOrEqual(8 - 1e-9);
    expect(sum(widths)).toBeCloseTo(100);
  });

  it("cannot promise more than an equal share", () => {
    const widths = allocateWidths([1, 1, 1], 60);
    expect(widths.every((width) => Math.abs(width - 100 / 3) < 1e-9)).toBe(true);
  });

  it("handles empty and all-zero input", () => {
    expect(allocateWidths([], 8)).toEqual([]);
    expect(allocateWidths([0, 0], 8)).toEqual([50, 50]);
  });
});

describe("layoutTimeline", () => {
  const layout = layoutTimeline(blocks);

  it("places blocks end to end", () => {
    expect(layout.totalMinutes).toBe(380);
    expect(layout.placed[0]?.startMinute).toBe(0);
    expect(layout.placed[1]?.startMinute).toBe(45);
    expect(layout.placed.at(-1)?.endMinute).toBe(380);
  });

  it("fills the strip exactly", () => {
    expect(sum(layout.placed.map((placed) => placed.widthPct))).toBeCloseTo(100);
    const last = layout.placed.at(-1);
    expect((last?.startPct ?? 0) + (last?.widthPct ?? 0)).toBeCloseTo(100);
  });
});

describe("summarize", () => {
  it("adds up time and money, and flags estimates", () => {
    expect(summarize(blocks)).toEqual({
      totalMinutes: 380,
      bufferMinutes: 150,
      movingMinutes: 230,
      costInr: 6720,
      hasApprox: true,
    });
  });
});
