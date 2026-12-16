// First-mile and last-mile options between a place and a hub.
import { CITIES } from './data';
import { nammaYatriLink, olaLink, uberLink, utsLink } from './links';
import type { Access, AccessKind, Hub, LatLng, LegKind, LegTemplate, LocalOption, Place } from './types';

export const ROAD_FACTOR = 1.3;

export function haversineKm(a: LatLng, b: LatLng): number {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}

export const roadKm = (a: LatLng, b: LatLng) => Math.round(haversineKm(a, b) * ROAD_FACTOR * 10) / 10;

const round10 = (n: number) => Math.round(n / 10) * 10;
const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

interface TransitSpec {
  kind: LegKind;
  speedKmh: number;
  waitMin: number;
  fare: (km: number) => number;
  title: (dest: string) => string;
  payNote?: string;
  book?: boolean;
}

const TRANSIT: Record<AccessKind, TransitSpec> = {
  airportBus: {
    kind: 'bus', speedKmh: 24, waitMin: 10,
    fare: (km) => clamp(round10(150 + 4 * km), 200, 350),
    title: () => 'Vayu Vajra airport bus',
    payNote: 'Pay the conductor',
  },
  metro: {
    kind: 'metro', speedKmh: 28, waitMin: 8,
    fare: (km) => clamp(Math.round(10 + 2.6 * km), 10, 90),
    title: (dest) => `Metro to ${dest}`,
    payNote: 'Buy a QR ticket at the station',
  },
  local: {
    kind: 'local_train', speedKmh: 32, waitMin: 8,
    fare: (km) => clamp(Math.round(5 + 0.5 * km), 10, 30),
    title: (dest) => `Local train to ${dest}`,
    book: true,
  },
};

function transitKind(place: Place, hub: Hub): AccessKind {
  if (hub.kind === 'station') return place.city === 'BOM' ? 'local' : 'metro';
  return place.city === 'BLR' ? 'airportBus' : 'metro';
}

function feederLeg(access: Access, place: Place, dir: 'to' | 'from'): LegTemplate {
  const verb = access.mode === 'walk' ? 'Walk' : 'Auto';
  return {
    kind: access.mode,
    title: dir === 'to' ? `${verb} to ${access.stop}` : `${verb} to ${place.name}`,
    detail: dir === 'to' ? `About ${access.minutes} min` : `From ${access.stop} · about ${access.minutes} min`,
    durationMin: access.minutes,
    cost: access.fare,
    payNote: access.mode === 'auto' ? 'Pay the driver' : undefined,
  };
}

/** Every sensible way to get between a place and a hub, in the given direction. */
export function localOptions(place: Place, hub: Hub, dir: 'to' | 'from'): LocalOption[] {
  const city = CITIES[place.city];
  const km = roadKm(place, hub);
  const driveMin = Math.round((km / (km > 20 ? city.speeds.highwayKmh : city.speeds.cityKmh)) * 60);
  const origin = dir === 'to' ? place : hub;
  const dest = dir === 'to' ? hub : place;
  const fee = hub.airportFee ?? 0;
  const options: LocalOption[] = [];

  for (const tier of ['premium', 'standard'] as const) {
    const c = city.cabs[tier];
    const duration = c.pickupMin + driveMin;
    options.push({
      id: `cab_${tier}`,
      legs: [{
        kind: 'cab',
        title: `${c.product} to ${dest.name}`,
        detail: `${km} km · about ${duration} min`,
        durationMin: duration,
        cost: round10(c.base + c.perKm * km + c.perMin * driveMin) + fee,
        costNote: fee ? `incl. ₹${fee} toll` : undefined,
        book: uberLink(origin, dest),
        altBook: olaLink(origin, dest),
      }],
    });
  }

  const a = city.auto;
  if (km <= a.maxKm) {
    const duration = a.pickupMin + Math.round((km / (city.speeds.cityKmh * 0.9)) * 60);
    options.push({
      id: 'auto',
      legs: [{
        kind: 'auto',
        title: `Auto to ${dest.name}`,
        detail: `${km} km · about ${duration} min`,
        durationMin: duration,
        cost: round10(a.baseFare + Math.max(0, km - a.baseKm) * a.perKm),
        book: a.app === 'nammayatri' ? nammaYatriLink() : uberLink(origin, dest),
      }],
    });
  }

  const tk = transitKind(place, hub);
  const access = place.access[tk];
  if (access) {
    const spec = TRANSIT[tk];
    const ride = spec.waitMin + Math.round((km / spec.speedKmh) * 60);
    const transit: LegTemplate = {
      kind: spec.kind,
      title: spec.title(dir === 'to' ? hub.short : access.stop),
      detail: dir === 'to' ? `From ${access.stop} · about ${ride} min` : `From ${hub.short} · about ${ride} min`,
      durationMin: ride,
      cost: spec.fare(km),
      payNote: spec.payNote,
      book: spec.book ? utsLink() : undefined,
    };
    const feeder = feederLeg(access, place, dir);
    options.push({ id: `transit_${tk}`, legs: dir === 'to' ? [feeder, transit] : [transit, feeder] });
  }

  return options;
}
