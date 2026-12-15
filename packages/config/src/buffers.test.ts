import { describe, expect, it } from "vitest";
import { bufferRules } from "./buffers";

describe("bufferRules", () => {
  it("matches the base values in the spec", () => {
    expect(bufferRules.base).toEqual({
      flightMinutes: 120,
      trainMinutes: 45,
      postFlightMinutes: 30,
      intercityBusMinutes: 20,
    });
  });

  it("never lets a toggle cancel a whole buffer", () => {
    const { base, cabinBagOnly, digiYatra, airportSize } = bufferRules;
    const bestCaseFlight =
      base.flightMinutes +
      airportSize.smallAirportDeltaMinutes +
      cabinBagOnly.flightDeltaMinutes +
      digiYatra.flightDeltaMinutes;
    expect(bestCaseFlight).toBeGreaterThan(0);
    expect(base.postFlightMinutes + cabinBagOnly.postFlightDeltaMinutes).toBeGreaterThan(0);
  });

  it("lists the big terminals named in the spec", () => {
    expect(bufferRules.bigRailwayTerminal.stationCodes).toEqual([
      "SBC",
      "CSMT",
      "NDLS",
      "HWH",
      "MAS",
    ]);
  });
});
