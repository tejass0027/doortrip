import { describe, expect, it } from "vitest";
import {
  addMinutes,
  clockParts,
  formatClock,
  formatDuration,
  formatINR,
  splitDuration,
} from "./format";

describe("formatINR", () => {
  it("uses Indian digit grouping", () => {
    expect(formatINR(123450)).toBe("₹1,23,450");
    expect(formatINR(1234567)).toBe("₹12,34,567");
    expect(formatINR(980)).toBe("₹980");
  });

  it("rounds to whole rupees", () => {
    expect(formatINR(1999.6)).toBe("₹2,000");
  });
});

describe("formatDuration", () => {
  it("shows hours and minutes", () => {
    expect(formatDuration(580)).toBe("9h 40m");
  });

  it("drops the empty unit", () => {
    expect(formatDuration(120)).toBe("2h");
    expect(formatDuration(45)).toBe("45m");
    expect(formatDuration(0)).toBe("0m");
  });

  it("does not wrap into days", () => {
    expect(formatDuration(30 * 60 + 15)).toBe("30h 15m");
  });

  it("clamps negatives", () => {
    expect(splitDuration(-5)).toEqual({ hours: 0, minutes: 0 });
  });
});

describe("formatClock (IST, 12-hour)", () => {
  it("converts UTC to IST", () => {
    // 00:10 UTC = 5:40 am IST
    expect(formatClock("2026-03-14T00:10:00Z")).toBe("5:40 am");
    // 09:50 UTC = 3:20 pm IST
    expect(formatClock("2026-03-14T09:50:00Z")).toBe("3:20 pm");
  });

  it("handles midnight and noon", () => {
    // 18:30 UTC = 12:00 am IST (next day)
    expect(formatClock("2026-03-14T18:30:00Z")).toBe("12:00 am");
    // 06:30 UTC = 12:00 pm IST
    expect(formatClock("2026-03-14T06:30:00Z")).toBe("12:00 pm");
  });

  it("pads minutes", () => {
    expect(clockParts("2026-03-14T00:35:00Z")).toEqual({ hour12: 6, minute: 5, period: "am" });
  });

  it("rejects garbage", () => {
    expect(() => formatClock("not a time")).toThrow(RangeError);
  });
});

describe("addMinutes", () => {
  it("adds across the hour", () => {
    const later = addMinutes("2026-03-14T00:10:00Z", 95);
    expect(formatClock(later)).toBe("7:15 am");
  });
});
