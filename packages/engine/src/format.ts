// Indian-context formatting. Pure functions, no UI.
//
// Time is IST (UTC+5:30, no daylight saving), computed by hand rather than with
// Intl time zones so it behaves the same on Node, browsers and Hermes (React Native).

const IST_OFFSET_MINUTES = 5 * 60 + 30;

const inrFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** Rupees with Indian digit grouping: 123450 → "₹1,23,450". */
export function formatINR(amount: number): string {
  return inrFormatter.format(Math.round(amount));
}

export interface DurationParts {
  hours: number;
  minutes: number;
}

export function splitDuration(totalMinutes: number): DurationParts {
  const total = Math.max(0, Math.round(totalMinutes));
  return { hours: Math.floor(total / 60), minutes: total % 60 };
}

/** 580 → "9h 40m", 120 → "2h", 45 → "45m". */
export function formatDuration(totalMinutes: number): string {
  const { hours, minutes } = splitDuration(totalMinutes);
  if (hours === 0) return `${minutes}m`;
  if (minutes === 0) return `${hours}h`;
  return `${hours}h ${minutes}m`;
}

export type TimeInput = Date | number | string;

export interface ClockParts {
  /** 1–12 */
  hour12: number;
  /** 0–59 */
  minute: number;
  period: "am" | "pm";
}

function toEpoch(input: TimeInput): number {
  const epoch = new Date(input).getTime();
  if (Number.isNaN(epoch)) throw new RangeError(`Invalid time: ${String(input)}`);
  return epoch;
}

/** The wall-clock reading in IST for an instant. */
export function clockParts(input: TimeInput): ClockParts {
  const ist = new Date(toEpoch(input) + IST_OFFSET_MINUTES * 60_000);
  const hour24 = ist.getUTCHours();
  return {
    hour12: hour24 % 12 === 0 ? 12 : hour24 % 12,
    minute: ist.getUTCMinutes(),
    period: hour24 >= 12 ? "pm" : "am",
  };
}

/** IST, 12-hour, lowercase period: "5:40 am". */
export function formatClock(input: TimeInput): string {
  const { hour12, minute, period } = clockParts(input);
  return `${hour12}:${String(minute).padStart(2, "0")} ${period}`;
}

export function addMinutes(input: TimeInput, minutes: number): Date {
  return new Date(toEpoch(input) + minutes * 60_000);
}
