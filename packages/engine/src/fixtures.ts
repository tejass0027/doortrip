import type { OptionKind, TimelineBlock } from "@doortrip/types";

// Static sample journeys for the design page and the app shells. Not real fares or schedules.

export interface SampleJourney {
  kind: OptionKind;
  index: string;
  serial: string;
  leaveAt: string;
  blocks: TimelineBlock[];
}

export const sampleRoute = {
  from: { code: "BLR", name: "Bengaluru" },
  to: { code: "BOM", name: "Mumbai" },
};

/** Cab, flight, cab. Fastest. */
const premium: TimelineBlock[] = [
  {
    kind: "segment",
    id: "p1",
    mode: "cab",
    leg: "first",
    label: "Cab to Kempegowda Airport",
    from: "HSR Layout",
    to: "BLR Terminal 1",
    minutes: 55,
    costInr: 1180,
  },
  {
    kind: "buffer",
    id: "p2",
    label: "Check-in and security",
    minutes: 120,
    reason: "Big metro airport, early morning",
  },
  {
    kind: "segment",
    id: "p3",
    mode: "flight",
    leg: "middle",
    label: "IndiGo 6E 5342",
    from: "BLR",
    to: "BOM",
    minutes: 125,
    costInr: 5640,
  },
  {
    kind: "buffer",
    id: "p4",
    label: "Deboarding and baggage",
    minutes: 30,
    reason: "Belt 4 is always the slow one",
  },
  {
    kind: "segment",
    id: "p5",
    mode: "cab",
    leg: "last",
    label: "Cab to Bandra West",
    from: "BOM Terminal 2",
    to: "Linking Road",
    minutes: 45,
    costInr: 820,
    approx: true,
  },
];

/** Auto and bus, flight, auto and a Mumbai local. Balanced. */
const hybrid: TimelineBlock[] = [
  {
    kind: "segment",
    id: "h1",
    mode: "auto",
    leg: "first",
    label: "Auto to Silk Board",
    from: "HSR Layout",
    to: "Silk Board",
    minutes: 14,
    costInr: 110,
  },
  {
    kind: "segment",
    id: "h2",
    mode: "bus",
    leg: "first",
    label: "Vayu Vajra to the airport",
    from: "Silk Board",
    to: "BLR Terminal 1",
    minutes: 85,
    costInr: 340,
  },
  {
    kind: "buffer",
    id: "h3",
    label: "Check-in and security",
    minutes: 105,
    reason: "Cabin bag only, DigiYatra on",
  },
  {
    kind: "segment",
    id: "h4",
    mode: "flight",
    leg: "middle",
    label: "Akasa QP 1306",
    from: "BLR",
    to: "BOM",
    minutes: 130,
    costInr: 4480,
  },
  {
    kind: "buffer",
    id: "h5",
    label: "Deboarding",
    minutes: 15,
    reason: "No bag to wait for",
  },
  {
    kind: "segment",
    id: "h6",
    mode: "auto",
    leg: "last",
    label: "Auto to Andheri station",
    from: "BOM Terminal 2",
    to: "Andheri",
    minutes: 22,
    costInr: 210,
    approx: true,
  },
  {
    kind: "segment",
    id: "h7",
    mode: "local",
    leg: "last",
    label: "Western Line to Bandra",
    from: "Andheri",
    to: "Bandra",
    minutes: 14,
    costInr: 10,
    approx: true,
  },
];

/** Bus, sleeper train, local, walk. Cheapest. */
const budget: TimelineBlock[] = [
  {
    kind: "segment",
    id: "b1",
    mode: "bus",
    leg: "first",
    label: "City bus to Majestic",
    from: "HSR Layout",
    to: "KSR Bengaluru (SBC)",
    minutes: 55,
    costInr: 35,
    approx: true,
  },
  {
    kind: "buffer",
    id: "b2",
    label: "Boarding",
    minutes: 60,
    reason: "Big terminal: SBC adds 15 min",
  },
  {
    kind: "segment",
    id: "b3",
    mode: "train",
    leg: "middle",
    label: "Udyan Express, Sleeper",
    from: "SBC",
    to: "CSMT",
    minutes: 1480,
    costInr: 745,
    approx: true,
  },
  {
    kind: "segment",
    id: "b4",
    mode: "walk",
    leg: "last",
    label: "Out through CSMT",
    minutes: 12,
  },
  {
    kind: "segment",
    id: "b5",
    mode: "local",
    leg: "last",
    label: "Harbour Line to Bandra",
    from: "CSMT",
    to: "Bandra",
    minutes: 38,
    costInr: 10,
    approx: true,
  },
  {
    kind: "segment",
    id: "b6",
    mode: "walk",
    leg: "last",
    label: "Walk to the door",
    minutes: 10,
  },
];

export const sampleJourneys: SampleJourney[] = [
  {
    kind: "premium-express",
    index: "01",
    serial: "No. 0412",
    leaveAt: "2026-12-18T00:10:00Z", // 5:40 am IST
    blocks: premium,
  },
  {
    kind: "smart-hybrid",
    index: "02",
    serial: "No. 0413",
    leaveAt: "2026-12-17T23:50:00Z", // 5:20 am IST
    blocks: hybrid,
  },
  {
    kind: "budget-backpacker",
    index: "03",
    serial: "No. 0414",
    leaveAt: "2026-12-18T13:15:00Z", // 6:45 pm IST
    blocks: budget,
  },
];
