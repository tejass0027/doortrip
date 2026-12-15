import { describe, expect, it } from "vitest";
import { withFallback, type Provider } from "./index";

const live: Provider<string, number> = {
  name: "live",
  fetch: async () => ({ value: 42, approx: false, source: "live" }),
};

const broken: Provider<string, number> = {
  name: "broken",
  fetch: async () => {
    throw new Error("503");
  },
};

const estimate: Provider<string, number> = {
  name: "estimate",
  fetch: async () => ({ value: 40, approx: false, source: "estimate" }),
};

describe("withFallback", () => {
  it("uses the primary when it works", async () => {
    const result = await withFallback(live, estimate).fetch("x");
    expect(result).toEqual({ value: 42, approx: false, source: "live" });
  });

  it("falls back and labels the answer approx when the primary fails", async () => {
    const result = await withFallback(broken, estimate).fetch("x");
    expect(result).toEqual({ value: 40, approx: true, source: "estimate" });
  });
});
