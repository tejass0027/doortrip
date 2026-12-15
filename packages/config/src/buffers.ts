// ALL buffer rules live in this one file so they are easy to tweak.
// The engine reads these numbers; it does not hard-code any of them.
// Values are minutes. Positive adds time, negative takes it away.

export const bufferRules = {
  /** Base buffers before adjustments. */
  base: {
    /** Check-in + security, before a flight departs. */
    flightMinutes: 120,
    /** Boarding, before a train departs. */
    trainMinutes: 45,
    /** Deboarding + baggage, after a flight lands. */
    postFlightMinutes: 30,
    /** Before an intercity bus departs. */
    intercityBusMinutes: 20,
  },

  /** Airport size. Big metro airports take longer; small airports are quick. */
  airportSize: {
    bigMetroExtraMinutes: { min: 15, max: 30 },
    smallAirportDeltaMinutes: -30,
  },

  /** "Cabin bag only" toggle: no bag drop, no belt wait. */
  cabinBagOnly: {
    flightDeltaMinutes: -20,
    postFlightDeltaMinutes: -15,
  },

  /** "DigiYatra" toggle: face-recognition entry. */
  digiYatra: {
    flightDeltaMinutes: -15,
  },

  /** Big railway terminals add walking and platform-finding time. */
  bigRailwayTerminal: {
    extraMinutes: 15,
    stationCodes: ["SBC", "CSMT", "NDLS", "HWH", "MAS"],
  },
} as const;

export type BufferRules = typeof bufferRules;
