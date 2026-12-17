import { describe, expect, it } from 'vitest';
import { BUFFERS, paretoFront, plan, planJourneys, toMin } from './plan';
import { localOptions } from './local';
import { hubById } from './data';
import { pinId, placeById } from './pins';
import type { PlanQuery } from './types';

const q: PlanQuery = { fromId: 'koramangala', toId: 'andheri_w', date: '2026-12-19', leaveAfterMin: toMin('06:00') };

describe('planJourneys', () => {
  const js = planJourneys(q);

  it('finds both flight and train journeys', () => {
    expect(js.some((j) => j.mode === 'flight')).toBe(true);
    expect(js.some((j) => j.mode === 'train')).toBe(true);
  });

  it('never leaves home before the requested time', () => {
    for (const j of js) expect(j.leaveMin).toBeGreaterThanOrEqual(q.leaveAfterMin);
  });

  it('chains legs back to back and totals them correctly', () => {
    for (const j of js) {
      let t = j.leaveMin;
      for (const l of j.legs) {
        expect(l.startMin).toBe(t);
        t += l.durationMin;
      }
      expect(j.arriveMin).toBe(t);
      expect(j.totalMin).toBe(j.arriveMin - j.leaveMin);
      expect(j.totalCost).toBe(j.legs.reduce((s, l) => s + l.cost, 0));
    }
  });

  it('puts 120 min before and 30 min after every flight', () => {
    for (const j of js.filter((x) => x.mode === 'flight')) {
      const i = j.legs.findIndex((l) => l.kind === 'flight');
      expect(j.legs[i - 1]).toMatchObject({ kind: 'buffer', durationMin: BUFFERS.flightBefore });
      expect(j.legs[i + 1]).toMatchObject({ kind: 'buffer', durationMin: BUFFERS.flightAfter });
    }
  });

  it('puts 45 min before every train', () => {
    for (const j of js.filter((x) => x.mode === 'train')) {
      const i = j.legs.findIndex((l) => l.kind === 'train');
      expect(j.legs[i - 1]).toMatchObject({ kind: 'buffer', durationMin: BUFFERS.trainBefore });
    }
  });

  it('returns nothing for two places in the same city or unknown ids', () => {
    expect(planJourneys({ ...q, toId: 'indiranagar' })).toEqual([]);
    expect(planJourneys({ ...q, fromId: 'nowhere' })).toEqual([]);
  });

  it('works in the other direction too', () => {
    expect(planJourneys({ ...q, fromId: 'bandra_w', toId: 'whitefield' }).length).toBeGreaterThan(0);
  });

  it('drops options when leaving too late for every departure', () => {
    expect(planJourneys({ ...q, leaveAfterMin: toMin('23:30') })).toEqual([]);
  });
});

describe('plan (the four picks)', () => {
  const all = planJourneys(q);
  const plain = all.filter((j) => !j.id.includes('|cab_premium'));
  const picks = plan(q);
  const [fast, luxury, cheap, bus, saver, middle] = picks;

  it('returns fast, luxury, cheap, bus, saver and middle, all different', () => {
    expect(picks.map((p) => p.profile)).toEqual(['fast', 'luxury', 'cheap', 'bus', 'saver', 'middle']);
    expect(new Set(picks.map((p) => p.journey.id)).size).toBe(6);
  });

  it('fast is the fastest without Premier cabs and cheap the cheapest overall', () => {
    expect(fast.journey.totalMin).toBe(Math.min(...plain.map((j) => j.totalMin)));
    expect(cheap.journey.totalCost).toBe(Math.min(...all.map((j) => j.totalCost)));
  });

  it('middle sits between them on both time and cost', () => {
    expect(middle.journey.totalMin).toBeGreaterThanOrEqual(fast.journey.totalMin);
    expect(middle.journey.totalMin).toBeLessThanOrEqual(cheap.journey.totalMin);
    expect(middle.journey.totalCost).toBeLessThanOrEqual(fast.journey.totalCost);
    expect(middle.journey.totalCost).toBeGreaterThanOrEqual(cheap.journey.totalCost);
  });

  it('saver is a flight cheaper than middle and much quicker than cheap', () => {
    expect(saver.journey.mode).toBe('flight');
    expect(saver.journey.totalCost).toBeLessThan(middle.journey.totalCost);
    expect(saver.journey.totalMin).toBeLessThan(cheap.journey.totalMin);
  });

  it('offers an intercity bus', () => {
    expect(bus.journey.mode).toBe('bus');
    expect(bus.journey.legs.find((l) => l.isMain)!.book!.provider).toBe('redBus');
  });

  it('luxury is at least as fast, with Premier cabs at both ends', () => {
    expect(luxury.journey.totalMin).toBeLessThanOrEqual(fast.journey.totalMin);
    expect(luxury.journey.mode).toBe('flight');
    const cabs = luxury.journey.legs.filter((l) => l.kind === 'cab');
    expect(cabs).toHaveLength(2);
    for (const c of cabs) expect(c.title).toContain('Uber Premier');
  });

  it('among equally fast options, fast arrives earliest', () => {
    const fastest = plain.filter((j) => j.totalMin === fast.journey.totalMin);
    expect(fast.journey.arriveMin).toBe(Math.min(...fastest.map((j) => j.arriveMin)));
  });

  it('only picks journeys no other journey beats on time, cost and arrival', () => {
    const front = paretoFront(all).map((j) => j.id);
    for (const p of picks.filter((x) => x.profile !== 'luxury' && x.profile !== 'saver' && x.profile !== 'bus')) expect(front).toContain(p.journey.id);
  });
});

describe('localOptions', () => {
  const kora = placeById('koramangala')!;

  it('adds the airport toll to cabs and offers no auto for the long airport run', () => {
    const opts = localOptions(kora, hubById('BLR_AIR')!, 'to');
    const cab = opts.find((o) => o.id === 'cab_premium')!;
    expect(cab.legs[0].costNote).toContain('120');
    expect(opts.some((o) => o.id === 'auto')).toBe(false);
  });

  it('pre-fills pickup and drop-off in the Uber link', () => {
    const cab = localOptions(kora, hubById('SBC')!, 'to').find((o) => o.id === 'cab_standard')!;
    const url = cab.legs[0].book!.url;
    expect(url).toContain(`pickup[latitude]=${kora.lat}`);
    expect(url).toContain('dropoff[nickname]=KSR%20Bengaluru%20station');
  });

  it('puts the feeder walk or auto on the home side of transit', () => {
    const andheri = placeById('andheri_w')!;
    const last = localOptions(andheri, hubById('CSMT')!, 'from').find((o) => o.id.startsWith('transit'))!;
    expect(last.legs.map((l) => l.kind)).toEqual(['local_train', 'walk']);
  });
});

describe('map pins', () => {
  const home = pinId({ lat: 12.9341, lng: 77.6101 }, 'My home, 5th Block')!;
  const work = pinId({ lat: 19.1176, lng: 72.906 }, 'Office')!;

  it('plans a trip between two pins and sends the exact spot to Uber', () => {
    const picks = plan({ ...q, fromId: home, toId: work });
    expect(picks.length).toBeGreaterThan(0);
    const cab = localOptions(placeById(home)!, hubById('BLR_AIR')!, 'to')[0].legs[0];
    expect(cab.book!.url).toContain('pickup[latitude]=12.9341&pickup[longitude]=77.6101');
  });

  it('rejects a pin outside the covered cities', () => {
    expect(pinId({ lat: 28.61, lng: 77.2 }, 'Delhi')).toBeNull();
  });
});
