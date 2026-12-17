// The door-to-door route engine: combine first mile + main journey + last mile,
// inject realistic buffers, then pick Fast / Cheap / Middle / Luxury.
import { COACHES, FLIGHTS, TRAINS, hubById } from './data';
import { airlineLink, irctcLink, redbusLink } from './links';
import { localOptions } from './local';
import { placeById } from './pins';
import type { Hub, Journey, Leg, LegTemplate, Pick, PlanQuery, TrainClass } from './types';

export const BUFFERS = {
  flightBefore: 120, // check-in and security
  flightAfter: 30, // deboarding and baggage claim
  trainBefore: 45, // boarding
  trainAfter: 0,
  busBefore: 20, // reaching the boarding point
} as const;

const CLASS_LABEL: Record<TrainClass, string> = { SL: 'Sleeper', '3A': 'AC 3-tier', '2A': 'AC 2-tier' };

export const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
};

const dur = (min: number) => `${Math.floor(min / 60)}h ${String(min % 60).padStart(2, '0')}m`;

interface MainService {
  id: string;
  mode: 'flight' | 'train' | 'bus';
  from: Hub;
  to: Hub;
  depMin: number;
  leg: LegTemplate;
  before: { title: string; detail: string; min: number };
  after?: { title: string; detail: string; min: number };
}

function mainServices(fromCity: string, toCity: string): MainService[] {
  const out: MainService[] = [];
  for (const f of FLIGHTS) {
    const from = hubById(f.from);
    const to = hubById(f.to);
    if (!from || !to || from.city !== fromCity || to.city !== toCity) continue;
    out.push({
      id: f.id, mode: 'flight', from, to, depMin: toMin(f.dep),
      leg: {
        kind: 'flight', isMain: true,
        title: `${f.carrier} ${f.code} ${f.number} · ${from.code} to ${to.code}`,
        detail: `Non-stop · ${dur(f.durationMin)} · lands ${f.terminal}`,
        durationMin: f.durationMin, cost: f.fare, book: airlineLink(f.carrier),
      },
      before: { title: 'Check-in and security', detail: `${BUFFERS.flightBefore} min buffer`, min: BUFFERS.flightBefore },
      after: { title: 'Deboarding and baggage claim', detail: `${BUFFERS.flightAfter} min buffer`, min: BUFFERS.flightAfter },
    });
  }
  for (const t of TRAINS) {
    const from = hubById(t.from);
    const to = hubById(t.to);
    if (!from || !to || from.city !== fromCity || to.city !== toCity) continue;
    for (const [cls, fare] of Object.entries(t.fares) as [TrainClass, number][]) {
      out.push({
        id: `${t.number}_${cls}`, mode: 'train', from, to, depMin: toMin(t.dep),
        leg: {
          kind: 'train', isMain: true,
          title: `${t.name} ${t.number} · ${CLASS_LABEL[cls]}`,
          detail: `${from.short} to ${to.short} · ${dur(t.durationMin)}`,
          durationMin: t.durationMin, cost: fare, book: irctcLink(),
        },
        before: { title: 'Boarding buffer', detail: `${BUFFERS.trainBefore} min before departure`, min: BUFFERS.trainBefore },
        after: BUFFERS.trainAfter ? { title: 'Leaving the station', detail: `${BUFFERS.trainAfter} min buffer`, min: BUFFERS.trainAfter } : undefined,
      });
    }
  }
  for (const c of COACHES) {
    const from = hubById(c.from);
    const to = hubById(c.to);
    if (!from || !to || from.city !== fromCity || to.city !== toCity) continue;
    out.push({
      id: c.id, mode: 'bus', from, to, depMin: toMin(c.dep),
      leg: {
        kind: 'bus', isMain: true,
        title: `${c.operator} · ${c.type}`,
        detail: `${from.short} to ${to.short} · ${dur(c.durationMin)}`,
        durationMin: c.durationMin, cost: c.fare, book: redbusLink(),
      },
      before: { title: 'Boarding buffer', detail: `${BUFFERS.busBefore} min before departure`, min: BUFFERS.busBefore },
    });
  }
  return out;
}

const bufferLeg = (b: { title: string; detail: string; min: number }): LegTemplate => ({
  kind: 'buffer', title: b.title, detail: b.detail, durationMin: b.min, cost: 0,
});

/** Every feasible door-to-door journey for the query. */
export function planJourneys(q: PlanQuery): Journey[] {
  const from = placeById(q.fromId);
  const to = placeById(q.toId);
  if (!from || !to || from.city === to.city) return [];

  const journeys: Journey[] = [];
  for (const svc of mainServices(from.city, to.city)) {
    const firsts = localOptions(from, svc.from, 'to');
    const lasts = localOptions(to, svc.to, 'from');
    for (const fm of firsts) {
      const fmMin = fm.legs.reduce((s, l) => s + l.durationMin, 0);
      const leaveMin = svc.depMin - svc.before.min - fmMin;
      if (leaveMin < q.leaveAfterMin) continue;
      for (const lm of lasts) {
        const templates: LegTemplate[] = [
          ...fm.legs, bufferLeg(svc.before), svc.leg,
          ...(svc.after ? [bufferLeg(svc.after)] : []), ...lm.legs,
        ];
        let t = leaveMin;
        const legs: Leg[] = templates.map((l) => {
          const leg = { ...l, startMin: t };
          t += l.durationMin;
          return leg;
        });
        journeys.push({
          id: `${svc.id}|${fm.id}|${lm.id}`,
          mode: svc.mode,
          legs,
          leaveMin,
          arriveMin: t,
          totalMin: t - leaveMin,
          totalCost: legs.reduce((s, l) => s + l.cost, 0),
          bufferMin: legs.filter((l) => l.kind === 'buffer').reduce((s, l) => s + l.durationMin, 0),
        });
      }
    }
  }
  return journeys;
}

/** Drop journeys that another one beats on time, cost and arrival (worse on none, better on one). */
export function paretoFront(js: Journey[]): Journey[] {
  const keys = (j: Journey) => [j.totalMin, j.totalCost, j.arriveMin];
  return js.filter((a) => !js.some((b) => {
    if (b === a) return false;
    const ka = keys(a);
    const kb = keys(b);
    return kb.every((v, i) => v <= ka[i]) && kb.some((v, i) => v < ka[i]);
  }));
}

/** Fast with luxury: the quickest flight trip with Premier cabs at both ends. */
function pickLuxury(all: Journey[]): Journey | undefined {
  return all
    .filter((j) => j.mode === 'flight' && j.id.endsWith('|cab_premium|cab_premium'))
    .sort((a, b) => a.totalMin - b.totalMin || a.arriveMin - b.arriveMin || a.totalCost - b.totalCost)[0];
}

/** Choose up to four options: fast, fast with luxury, cheap, bus, saver, middle. Only luxury uses Premier cabs. */
export function pickOptions(all: Journey[]): Pick[] {
  const front = paretoFront(all.filter((j) => !j.id.includes('|cab_premium')));
  if (!front.length) return [];

  const fastest = [...front].sort((a, b) => a.totalMin - b.totalMin || a.arriveMin - b.arriveMin || a.totalCost - b.totalCost)[0];
  const cheapest = [...front].sort((a, b) => a.totalCost - b.totalCost || a.totalMin - b.totalMin)[0];

  const tMin = Math.min(...front.map((j) => j.totalMin));
  const tMax = Math.max(...front.map((j) => j.totalMin));
  const cMin = Math.min(...front.map((j) => j.totalCost));
  const cMax = Math.max(...front.map((j) => j.totalCost));
  const aMin = Math.min(...front.map((j) => j.arriveMin));
  const aMax = Math.max(...front.map((j) => j.arriveMin));
  const norm = (v: number, lo: number, hi: number) => (hi === lo ? 0 : (v - lo) / (hi - lo));
  // Time and cost weigh equally; arriving earlier is a smaller tie-breaker.
  const score = (j: Journey) =>
    norm(j.totalMin, tMin, tMax) + norm(j.totalCost, cMin, cMax) + 0.25 * norm(j.arriveMin, aMin, aMax);
  const middle = front
    .filter((j) => j !== fastest && j !== cheapest && j.mode !== 'bus')
    .sort((a, b) => score(a) - score(b) || a.totalMin - b.totalMin)[0];

  const picks: Pick[] = [{ profile: 'fast', journey: fastest }];
  const luxury = pickLuxury(all);
  if (luxury) picks.push({ profile: 'luxury', journey: luxury });
  if (cheapest !== fastest) picks.push({ profile: 'cheap', journey: cheapest });
  // Intercity bus: the cheapest one without Premier cabs.
  const bus = all
    .filter((j) => j.mode === 'bus' && !j.id.includes('|cab_premium'))
    .sort((a, b) => a.totalCost - b.totalCost || a.totalMin - b.totalMin)[0];
  if (bus && bus !== fastest && bus !== cheapest) picks.push({ profile: 'bus', journey: bus });
  // Cheaper than the middle one and still quick: the fastest flight trip that costs less.
  const saver = middle && all
    .filter((j) => j.mode === 'flight' && !j.id.includes('|cab_premium') && j.totalCost < middle.totalCost && !picks.some((p) => p.journey === j))
    .sort((a, b) => a.totalMin - b.totalMin || a.totalCost - b.totalCost)[0];
  if (saver) picks.push({ profile: 'saver', journey: saver });
  if (middle) picks.push({ profile: 'middle', journey: middle });
  return picks;
}

export const plan = (q: PlanQuery) => pickOptions(planJourneys(q));
