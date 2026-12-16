// A "pin" is any point the user chose on the map. It travels as a place id, so
// the URL and the planner treat it like a listed place.
import { PLACES } from './data';
import { haversineKm } from './local';
import type { CityId, LatLng, Place } from './types';

export const CITY_CENTERS: Record<CityId, LatLng> = {
  BLR: { lat: 12.9716, lng: 77.5946 },
  BOM: { lat: 19.076, lng: 72.8777 },
};

const CITY_RADIUS_KM = 45;
/** A pin this close to a listed place can use that place's bus, metro and train stops. */
const ACCESS_RADIUS_KM = 1.5;

export function cityAt(point: LatLng): CityId | null {
  const ids = Object.keys(CITY_CENTERS) as CityId[];
  return ids.find((id) => haversineKm(point, CITY_CENTERS[id]) <= CITY_RADIUS_KM) ?? null;
}

/** null when the point is outside the cities DoorTrip covers. */
export function pinId(point: LatLng, name: string): string | null {
  const city = cityAt(point);
  return city && ['pin', city, point.lat.toFixed(6), point.lng.toFixed(6), name.replace(/~/g, ' ')].join('~');
}

export function placeById(id: string): Place | undefined {
  if (!id.startsWith('pin~')) return PLACES.find((p) => p.id === id);
  const [, , latText, lngText, name] = id.split('~');
  const point = { lat: Number(latText), lng: Number(lngText) };
  const city = cityAt(point);
  if (!city || !name) return undefined;
  const near = PLACES.filter((p) => p.city === city && haversineKm(p, point) <= ACCESS_RADIUS_KM)
    .sort((a, b) => haversineKm(a, point) - haversineKm(b, point))[0];
  return { id, name, city, ...point, access: near?.access ?? {} };
}
