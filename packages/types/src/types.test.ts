import { describe, expect, it } from "vitest";
import { modeColorKey, timelineBlockSchema } from "./index";

describe("modeColorKey", () => {
  it("maps suburban trains onto the Train colour", () => {
    expect(modeColorKey("local")).toBe("train");
  });

  it("leaves every other mode alone", () => {
    expect(modeColorKey("flight")).toBe("flight");
    expect(modeColorKey("auto")).toBe("auto");
  });
});

describe("timelineBlockSchema", () => {
  it("accepts a segment and a buffer", () => {
    expect(
      timelineBlockSchema.safeParse({
        kind: "segment",
        id: "s1",
        mode: "cab",
        label: "Cab to airport",
        minutes: 42,
      }).success,
    ).toBe(true);
    expect(
      timelineBlockSchema.safeParse({
        kind: "buffer",
        id: "b1",
        label: "Check-in + security",
        minutes: 120,
      }).success,
    ).toBe(true);
  });

  it("rejects an unknown mode and a zero-length block", () => {
    expect(
      timelineBlockSchema.safeParse({
        kind: "segment",
        id: "s",
        mode: "rocket",
        label: "x",
        minutes: 5,
      }).success,
    ).toBe(false);
    expect(
      timelineBlockSchema.safeParse({ kind: "buffer", id: "b", label: "x", minutes: 0 }).success,
    ).toBe(false);
  });
});
