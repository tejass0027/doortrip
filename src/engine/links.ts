// Where each "Book" button sends the user. DoorTrip never books or takes payment.
import { AIRLINE_SITES } from './data';
import type { BookLink, LatLng } from './types';

type NamedPoint = LatLng & { name: string };

/** Uber universal link with pickup and drop-off filled in. */
export function uberLink(from: NamedPoint, to: NamedPoint): BookLink {
  // In a browser the universal link below opens with both boxes empty when
  // logged out, so the website uses Uber's web booking page instead.
  if (typeof document !== 'undefined') {
    const point = (p: NamedPoint) =>
      encodeURIComponent(JSON.stringify({ latitude: p.lat, longitude: p.lng, addressLine1: p.name }));
    return { provider: 'Uber', url: `https://m.uber.com/looking?pickup=${point(from)}&drop%5B0%5D=${point(to)}` };
  }
  const q = [
    'action=setPickup',
    `pickup[latitude]=${from.lat}`,
    `pickup[longitude]=${from.lng}`,
    `pickup[nickname]=${encodeURIComponent(from.name)}`,
    `dropoff[latitude]=${to.lat}`,
    `dropoff[longitude]=${to.lng}`,
    `dropoff[nickname]=${encodeURIComponent(to.name)}`,
  ].join('&');
  return { provider: 'Uber', url: `https://m.uber.com/ul/?${q}` };
}

export const nammaYatriLink = (): BookLink => ({ provider: 'Namma Yatri', url: 'https://nammayatri.in' });

export const airlineLink = (carrier: string): BookLink => ({
  provider: carrier,
  url: AIRLINE_SITES[carrier] ?? 'https://www.google.com/travel/flights',
});

export const irctcLink = (): BookLink => ({ provider: 'IRCTC', url: 'https://www.irctc.co.in/nget/train-search' });

export const redbusLink = (): BookLink => ({ provider: 'redBus', url: 'https://www.redbus.in' });

export const utsLink = (): BookLink => ({ provider: 'UTS app', url: 'https://www.utsonmobile.indianrail.gov.in' });

/** Ola web link with pickup and drop-off filled in. Ola's docs also require a
 * partner token in `utm_source`, which DoorTrip does not have yet. */
export function olaLink(from: NamedPoint, to: NamedPoint): BookLink {
  const q = [
    `lat=${from.lat}`,
    `lng=${from.lng}`,
    `pickup_name=${encodeURIComponent(from.name)}`,
    `drop_lat=${to.lat}`,
    `drop_lng=${to.lng}`,
    `drop_name=${encodeURIComponent(to.name)}`,
    'dsw=yes',
  ].join('&');
  return { provider: 'Ola', url: `https://book.olacabs.com/?${q}` };
}
