/**
 * Sweden's correction list: a minute either way, on dates it covers, at the
 * points the method is computed at — and it is what takes the method to the
 * tables' minute, not a change to the method.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { candidateInstants, methodInfo, placesOf, pointKey, timesFor, isCertified, UncertifiedMethodError, type CorrectionsFile } from '../src/index.js';

const list = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'corrections', 'sweden.json'), 'utf8')) as CorrectionsFile;

test('every correction is one minute, one prayer, one date inside the covered span', () => {
  const re = /^(\d{4}-\d{2}-\d{2}) (fajr|sunrise|dhuhr|asr|maghrib|isha) ([+-]1)$/;
  let n = 0;
  for (const [point, entries] of Object.entries(list.points)) {
    assert.match(point, /^-?\d+\.\d{3},-?\d+\.\d{3}$/);
    assert.equal(new Set(entries.map(e => e.split(' ').slice(0, 2).join(' '))).size, entries.length, `${point}: a time corrected twice`);
    for (const e of entries) {
      const m = re.exec(e);
      assert.ok(m, `${point}: ${e}`);
      assert.ok(m![1] >= list.from && m![1] <= list.to, `${point}: ${e} outside ${list.from}..${list.to}`);
      n++;
    }
  }
  // a few hundred over four years: the list mends the rounding, it does not stand in for the method
  assert.ok(n < 600, `${n} corrections`);
  assert.deepEqual(methodInfo('sweden').corrections, { from: list.from, to: list.to, entries: n });
});

test('a correction moves exactly its time by its minute', () => {
  const [point, entries] = Object.entries(list.points)[0];
  const [date, key, step] = entries[0].split(' ');
  const [lat, lon] = point.split(',').map(Number);
  const [y, m, d] = date.split('-').map(Number);
  const place = { authority: 'sweden' as const, id: 'sweden:x', key: 'x', name: 'x', country: 'SE', lat, lon, tz: 'Europe/Stockholm' };
  const raw = candidateInstants(place, y, m - 1, d, 1, { corrections: false })!;
  const fixed = candidateInstants(place, y, m - 1, d)!;
  for (const k of ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'] as const) {
    const delta = (fixed[k].getTime() - raw[k].getTime()) / 60_000;
    assert.equal(delta, k === key ? Number(step) : 0, `${k}`);
  }
  assert.equal(pointKey(lat, lon), point);
});

test('Sweden is served only over the dates it was certified on', () => {
  if (!isCertified('sweden')) return;
  const stockholm = placesOf('sweden').find(p => p.name === 'Stockholm')!;
  assert.equal(timesFor(stockholm, '2026-10-15').status, 'certified');
  assert.equal(timesFor(stockholm, '2031-01-01').status, 'method-only');
  assert.throws(() => timesFor(stockholm, '2031-01-01', { strict: true }), (e: unknown) => e instanceof UncertifiedMethodError && e.date === '2031-01-01');
});

test('Diyanet’s places in Sweden are Diyanet’s, and Sweden’s list keeps a copy of their entries for apps made before', () => {
  const diyanet = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'corrections', 'diyanet.json'), 'utf8')) as CorrectionsFile;
  const points = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'places', 'diyanet-sweden-points.json'), 'utf8')) as Record<string, { lat: number; lon: number }>;
  const swedish = placesOf('diyanet').filter(p => p.country === 'SE');
  assert.equal(swedish.length, Object.keys(points).length);
  // each at Diyanet's own point, under Diyanet's own number, at the Congress's Isha
  for (const p of swedish) {
    assert.deepEqual([p.lat, p.lon], [points[p.key].lat, points[p.key].lon], p.name);
    assert.equal(p.ishaDeg, 16);
    assert.equal(p.tz, 'Europe/Stockholm');
  }
  // Islamiska Förbundet's towns are Sweden's, and no place of Sweden's is one of Diyanet's records
  assert.ok(placesOf('sweden').every(p => !/^\d+$/.test(p.key)));
  // The copy: at every one of those points, over the dates both lists cover, the same entries.
  const from = list.from > diyanet.from ? list.from : diyanet.from;
  const to = list.to < diyanet.to ? list.to : diyanet.to;
  const within = (e: string) => e.slice(0, 10) >= from && e.slice(0, 10) <= to;
  let entries = 0;
  for (const p of swedish) {
    const key = pointKey(p.lat, p.lon);
    const theirs = (diyanet.points[key] ?? []).filter(within).sort();
    const copy = (list.points[key] ?? []).filter(within).sort();
    assert.deepEqual(copy, theirs, `${p.name} (${key})`);
    entries += theirs.length;
  }
  assert.ok(entries > 100, `Diyanet's list holds Sweden's entries (${entries})`);
  // and with either list, a Swedish place of Diyanet's is the same printed minute as the town of Islamiska Förbundet's at its point
  const shared = placesOf('sweden').map(s => [s, swedish.find(d => pointKey(d.lat, d.lon) === pointKey(s.lat, s.lon))] as const).filter(([, d]) => d);
  assert.ok(shared.length > 100);
  for (const [s, d] of shared.filter((_, i) => i % 9 === 0)) {
    for (const [y, m, day] of [[2026, 5, 21], [2026, 11, 21], [2027, 2, 28], [2027, 6, 1]] as const) {
      const a = candidateInstants(s, y, m, day)!;
      const b = candidateInstants(d!, y, m, day)!;
      assert.deepEqual(Object.values(b).map(x => x.getTime()), Object.values(a).map(x => x.getTime()), `${s.name} ${y}-${m + 1}-${day}`);
    }
  }
});
