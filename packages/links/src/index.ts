// Booking links only ever point at a known external service. Uber, Ola, Rapido and
// Namma Yatri are deep links: we never call their price APIs (Uber's terms ban it).

export type BookingTarget =
  | "airline"
  | "irctc"
  | "ixigo"
  | "redbus"
  | "abhibus"
  | "uber"
  | "ola"
  | "rapido"
  | "nammayatri"
  | "metro";

/** Hosts we are willing to send a user to. Airline sites are added per airline later. */
const ALLOWED_HOSTS: Readonly<
  Record<Exclude<BookingTarget, "airline" | "metro">, readonly string[]>
> = {
  irctc: ["irctc.co.in", "www.irctc.co.in"],
  ixigo: ["ixigo.com", "www.ixigo.com"],
  redbus: ["redbus.in", "www.redbus.in"],
  abhibus: ["abhibus.com", "www.abhibus.com"],
  uber: ["m.uber.com", "uber.com", "www.uber.com"],
  ola: ["olacabs.com", "www.olacabs.com"],
  rapido: ["rapido.bike", "www.rapido.bike"],
  nammayatri: ["nammayatri.in", "www.nammayatri.in"],
};

/** True only for https links to a host on the allow-list for that service. */
export function isAllowedBookingUrl(
  target: Exclude<BookingTarget, "airline" | "metro">,
  url: string,
): boolean {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return false;
  }
  return parsed.protocol === "https:" && ALLOWED_HOSTS[target].includes(parsed.hostname);
}
