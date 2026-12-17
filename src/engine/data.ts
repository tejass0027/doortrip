// SAMPLE DATA ONLY. Fares, timings, flight and train numbers are made up to look
// realistic; replace with live sources before launch. Adding a city means adding
// rows here; the engine has no city-specific code.
import type { City, CityId, Coach, Flight, Hub, Place, Train } from './types';

export const CITIES: Record<CityId, City> = {
  BLR: {
    id: 'BLR',
    name: 'Bengaluru',
    speeds: { cityKmh: 20, highwayKmh: 32 },
    cabs: {
      premium: { product: 'Uber Premier', base: 80, perKm: 25, perMin: 1.5, pickupMin: 4 },
      standard: { product: 'Uber Go', base: 60, perKm: 18, perMin: 1, pickupMin: 7 },
    },
    auto: { baseFare: 36, baseKm: 2, perKm: 18, maxKm: 15, pickupMin: 5, app: 'nammayatri' },
  },
  BOM: {
    id: 'BOM',
    name: 'Mumbai',
    speeds: { cityKmh: 18, highwayKmh: 30 },
    cabs: {
      premium: { product: 'Uber Premier', base: 70, perKm: 22, perMin: 1.5, pickupMin: 4 },
      standard: { product: 'Uber Go', base: 50, perKm: 16, perMin: 1, pickupMin: 7 },
    },
    auto: { baseFare: 26, baseKm: 1.5, perKm: 17, maxKm: 12, pickupMin: 5, app: 'uber' },
  },
};

export const HUBS: Hub[] = [
  { id: 'BLR_AIR', name: 'Bengaluru Airport', short: 'Bengaluru Airport', code: 'BLR', kind: 'airport', city: 'BLR', lat: 13.1986, lng: 77.7066, airportFee: 120 },
  { id: 'SBC', name: 'KSR Bengaluru station', short: 'KSR Bengaluru', code: 'SBC', kind: 'station', city: 'BLR', lat: 12.9781, lng: 77.5697 },
  { id: 'YPR', name: 'Yesvantpur station', short: 'Yesvantpur', code: 'YPR', kind: 'station', city: 'BLR', lat: 13.0237, lng: 77.5503 },
  { id: 'BLR_BUS', name: 'Majestic bus stand', short: 'Majestic', code: 'MAJ', kind: 'busStand', city: 'BLR', lat: 12.9772, lng: 77.5724 },
  { id: 'BOM_BUS', name: 'Borivali bus stop', short: 'Borivali', code: 'BVI', kind: 'busStand', city: 'BOM', lat: 19.229, lng: 72.857 },
  { id: 'BOM_AIR', name: 'Mumbai Airport', short: 'Mumbai Airport', code: 'BOM', kind: 'airport', city: 'BOM', lat: 19.095, lng: 72.865 },
  { id: 'CSMT', name: 'CSMT station', short: 'CSMT', code: 'CSMT', kind: 'station', city: 'BOM', lat: 18.9398, lng: 72.8355 },
  { id: 'LTT', name: 'Lokmanya Tilak Terminus', short: 'LTT', code: 'LTT', kind: 'station', city: 'BOM', lat: 19.069, lng: 72.89 },
];

export const PLACES: Place[] = [
  { id: 'koramangala', name: 'Koramangala', city: 'BLR', lat: 12.9352, lng: 77.6245, access: {
    airportBus: { stop: 'Silk Board', mode: 'auto', minutes: 12, fare: 70 },
    metro: { stop: 'Indiranagar', mode: 'auto', minutes: 15, fare: 90 } } },
  { id: 'indiranagar', name: 'Indiranagar', city: 'BLR', lat: 12.9784, lng: 77.6408, access: {
    airportBus: { stop: 'Domlur', mode: 'auto', minutes: 8, fare: 50 },
    metro: { stop: 'Indiranagar', mode: 'walk', minutes: 8, fare: 0 } } },
  { id: 'whitefield', name: 'Whitefield', city: 'BLR', lat: 12.9698, lng: 77.75, access: {
    airportBus: { stop: 'ITPL', mode: 'walk', minutes: 10, fare: 0 },
    metro: { stop: 'Whitefield (Kadugodi)', mode: 'auto', minutes: 8, fare: 50 } } },
  { id: 'ecity', name: 'Electronic City', city: 'BLR', lat: 12.8452, lng: 77.6602, access: {
    airportBus: { stop: 'Electronic City', mode: 'walk', minutes: 10, fare: 0 },
    metro: { stop: 'Electronic City', mode: 'walk', minutes: 12, fare: 0 } } },
  { id: 'jayanagar', name: 'Jayanagar', city: 'BLR', lat: 12.9299, lng: 77.5824, access: {
    airportBus: { stop: 'Jayanagar 4th Block', mode: 'walk', minutes: 8, fare: 0 },
    metro: { stop: 'Jayanagar', mode: 'walk', minutes: 10, fare: 0 } } },
  { id: 'hebbal', name: 'Hebbal', city: 'BLR', lat: 13.0358, lng: 77.597, access: {
    airportBus: { stop: 'Hebbal', mode: 'walk', minutes: 6, fare: 0 } } },

  { id: 'andheri_w', name: 'Andheri West', city: 'BOM', lat: 19.1364, lng: 72.8296, access: {
    metro: { stop: 'Andheri', mode: 'walk', minutes: 8, fare: 0 },
    local: { stop: 'Andheri', mode: 'walk', minutes: 8, fare: 0 } } },
  { id: 'bandra_w', name: 'Bandra West', city: 'BOM', lat: 19.0596, lng: 72.8295, access: {
    metro: { stop: 'Bandra Colony', mode: 'auto', minutes: 8, fare: 40 },
    local: { stop: 'Bandra', mode: 'auto', minutes: 7, fare: 40 } } },
  { id: 'powai', name: 'Powai', city: 'BOM', lat: 19.1176, lng: 72.906, access: {
    metro: { stop: 'Saki Naka', mode: 'auto', minutes: 12, fare: 70 },
    local: { stop: 'Kanjurmarg', mode: 'auto', minutes: 10, fare: 60 } } },
  { id: 'lower_parel', name: 'Lower Parel', city: 'BOM', lat: 18.998, lng: 72.8302, access: {
    metro: { stop: 'Worli', mode: 'auto', minutes: 8, fare: 45 },
    local: { stop: 'Lower Parel', mode: 'walk', minutes: 6, fare: 0 } } },
  { id: 'colaba', name: 'Colaba', city: 'BOM', lat: 18.9067, lng: 72.8147, access: {
    metro: { stop: 'Cuffe Parade', mode: 'walk', minutes: 10, fare: 0 },
    local: { stop: 'Churchgate', mode: 'auto', minutes: 8, fare: 45 } } },
  { id: 'thane_w', name: 'Thane West', city: 'BOM', lat: 19.1972, lng: 72.9722, access: {
    local: { stop: 'Thane', mode: 'walk', minutes: 10, fare: 0 } } },
];

export const FLIGHTS: Flight[] = [
  // Bengaluru → Mumbai
  { id: 'QP1356', carrier: 'Akasa Air', code: 'QP', number: '1356', from: 'BLR_AIR', to: 'BOM_AIR', dep: '06:10', durationMin: 110, fare: 5480, terminal: 'T1' },
  { id: '6E5321', carrier: 'IndiGo', code: '6E', number: '5321', from: 'BLR_AIR', to: 'BOM_AIR', dep: '09:30', durationMin: 105, fare: 6480, terminal: 'T2' },
  { id: 'QP1104', carrier: 'Akasa Air', code: 'QP', number: '1104', from: 'BLR_AIR', to: 'BOM_AIR', dep: '10:15', durationMin: 110, fare: 4950, terminal: 'T1' },
  { id: 'AI2615', carrier: 'Air India', code: 'AI', number: '2615', from: 'BLR_AIR', to: 'BOM_AIR', dep: '12:30', durationMin: 110, fare: 5620, terminal: 'T2' },
  { id: '6E6142', carrier: 'IndiGo', code: '6E', number: '6142', from: 'BLR_AIR', to: 'BOM_AIR', dep: '14:45', durationMin: 105, fare: 5340, terminal: 'T1' },
  { id: 'IX1270', carrier: 'Air India Express', code: 'IX', number: '1270', from: 'BLR_AIR', to: 'BOM_AIR', dep: '17:20', durationMin: 115, fare: 4620, terminal: 'T1' },
  { id: '6E0487', carrier: 'IndiGo', code: '6E', number: '487', from: 'BLR_AIR', to: 'BOM_AIR', dep: '20:10', durationMin: 105, fare: 7120, terminal: 'T2' },
  // Mumbai → Bengaluru
  { id: '6E5322', carrier: 'IndiGo', code: '6E', number: '5322', from: 'BOM_AIR', to: 'BLR_AIR', dep: '07:05', durationMin: 105, fare: 6210, terminal: 'T1' },
  { id: 'QP1105', carrier: 'Akasa Air', code: 'QP', number: '1105', from: 'BOM_AIR', to: 'BLR_AIR', dep: '09:50', durationMin: 110, fare: 4880, terminal: 'T1' },
  { id: 'AI2616', carrier: 'Air India', code: 'AI', number: '2616', from: 'BOM_AIR', to: 'BLR_AIR', dep: '13:15', durationMin: 110, fare: 5560, terminal: 'T2' },
  { id: 'IX1271', carrier: 'Air India Express', code: 'IX', number: '1271', from: 'BOM_AIR', to: 'BLR_AIR', dep: '16:40', durationMin: 115, fare: 4590, terminal: 'T1' },
  { id: '6E0488', carrier: 'IndiGo', code: '6E', number: '488', from: 'BOM_AIR', to: 'BLR_AIR', dep: '19:30', durationMin: 105, fare: 6890, terminal: 'T2' },
];

export const TRAINS: Train[] = [
  { number: '11302', name: 'Udyan Express', from: 'SBC', to: 'CSMT', dep: '08:10', durationMin: 1405, fares: { SL: 590, '3A': 1560, '2A': 2245 } },
  { number: '11014', name: 'Coimbatore–LTT Express', from: 'YPR', to: 'LTT', dep: '22:50', durationMin: 1480, fares: { SL: 605, '3A': 1610, '2A': 2300 } },
  { number: '11301', name: 'Udyan Express', from: 'CSMT', to: 'SBC', dep: '08:05', durationMin: 1350, fares: { SL: 590, '3A': 1560, '2A': 2245 } },
  { number: '11013', name: 'LTT–Coimbatore Express', from: 'LTT', to: 'YPR', dep: '08:35', durationMin: 1365, fares: { SL: 605, '3A': 1610, '2A': 2300 } },
];

export const COACHES: Coach[] = [
  { id: 'BUS1', operator: 'VRL Travels', type: 'AC sleeper', from: 'BLR_BUS', to: 'BOM_BUS', dep: '15:00', durationMin: 1080, fare: 1650 },
  { id: 'BUS2', operator: 'KSRTC', type: 'AC sleeper', from: 'BLR_BUS', to: 'BOM_BUS', dep: '18:30', durationMin: 1110, fare: 1480 },
  { id: 'BUS3', operator: 'SRS Travels', type: 'Non-AC sleeper', from: 'BLR_BUS', to: 'BOM_BUS', dep: '20:00', durationMin: 1140, fare: 1100 },
  { id: 'BUS4', operator: 'VRL Travels', type: 'AC sleeper', from: 'BOM_BUS', to: 'BLR_BUS', dep: '14:30', durationMin: 1080, fare: 1650 },
  { id: 'BUS5', operator: 'KSRTC', type: 'AC sleeper', from: 'BOM_BUS', to: 'BLR_BUS', dep: '17:30', durationMin: 1110, fare: 1480 },
  { id: 'BUS6', operator: 'SRS Travels', type: 'Non-AC sleeper', from: 'BOM_BUS', to: 'BLR_BUS', dep: '19:30', durationMin: 1140, fare: 1100 },
];

export const AIRLINE_SITES: Record<string, string> = {
  IndiGo: 'https://www.goindigo.in',
  'Akasa Air': 'https://www.akasaair.com',
  'Air India': 'https://www.airindia.com',
  'Air India Express': 'https://www.airindiaexpress.com',
};

export const hubById = (id: string) => HUBS.find((h) => h.id === id);
