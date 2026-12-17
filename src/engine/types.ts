export type CityId = 'BLR' | 'BOM';

export interface LatLng {
  lat: number;
  lng: number;
}

/** How a place reaches public transport: the stop, and how you get to it. */
export interface Access {
  stop: string;
  mode: 'walk' | 'auto';
  minutes: number;
  fare: number;
}

export type AccessKind = 'airportBus' | 'metro' | 'local';

export interface Place extends LatLng {
  id: string;
  name: string;
  city: CityId;
  access: Partial<Record<AccessKind, Access>>;
}

export interface Hub extends LatLng {
  id: string;
  name: string;
  short: string;
  code: string;
  kind: 'airport' | 'station' | 'busStand';
  city: CityId;
  /** Extra charge a cab pays to reach this hub (toll or entry fee). */
  airportFee?: number;
}

export interface CabTier {
  product: string;
  base: number;
  perKm: number;
  perMin: number;
  pickupMin: number;
}

export interface City {
  id: CityId;
  name: string;
  speeds: { cityKmh: number; highwayKmh: number };
  cabs: { premium: CabTier; standard: CabTier };
  auto: { baseFare: number; baseKm: number; perKm: number; maxKm: number; pickupMin: number; app: 'nammayatri' | 'uber' };
}

export interface Flight {
  id: string;
  carrier: string;
  code: string;
  number: string;
  from: string;
  to: string;
  dep: string;
  durationMin: number;
  fare: number;
  terminal: string;
}

/** A long-distance bus between two cities. */
export interface Coach {
  id: string;
  operator: string;
  type: string;
  from: string;
  to: string;
  dep: string;
  durationMin: number;
  fare: number;
}

export type TrainClass = 'SL' | '3A' | '2A';

export interface Train {
  number: string;
  name: string;
  from: string;
  to: string;
  dep: string;
  durationMin: number;
  fares: Partial<Record<TrainClass, number>>;
}

export type LegKind = 'cab' | 'auto' | 'walk' | 'bus' | 'metro' | 'local_train' | 'flight' | 'train' | 'buffer';

export interface BookLink {
  provider: string;
  url: string;
}

export interface LegTemplate {
  kind: LegKind;
  title: string;
  detail: string;
  durationMin: number;
  cost: number;
  costNote?: string;
  book?: BookLink;
  /** A second app that can do the same ride. */
  altBook?: BookLink;
  payNote?: string;
  isMain?: boolean;
}

export interface Leg extends LegTemplate {
  /** Minutes from midnight of the travel date; can pass 1440 on overnight trips. */
  startMin: number;
}

export interface LocalOption {
  id: string;
  legs: LegTemplate[];
}

export interface Journey {
  id: string;
  mode: 'flight' | 'train' | 'bus';
  legs: Leg[];
  leaveMin: number;
  arriveMin: number;
  totalMin: number;
  totalCost: number;
  bufferMin: number;
}

export interface PlanQuery {
  fromId: string;
  toId: string;
  /** YYYY-MM-DD */
  date: string;
  leaveAfterMin: number;
}

export type Profile = 'fast' | 'cheap' | 'bus' | 'saver' | 'middle' | 'luxury';

export interface Pick {
  profile: Profile;
  journey: Journey;
}
