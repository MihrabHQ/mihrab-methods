/**
 * A table reprinted every year (Bulgaria): outside the correction list's span,
 * the list answers with the entry for the same day of the year in the year the
 * table is (BULGARIA_SUN_YEAR) — so another year's times are that year's table
 * to the minute, the way the Office prints it. Inside the span, a date's own
 * entries only; every other authority, never another date's.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { candidateTimes, placesOf, timesFor, type CorrectionsFile } from '../src/index.js';
import { BULGARIA_SUN_YEAR } from '../src/methods/bulgaria.js';

const list = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'corrections', 'bulgaria.json'), 'utf8')) as CorrectionsFile;
const KEYS = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'] as const;
const DAY = 86_400_000;
const iso = (t: number) => new Date(t).toISOString().slice(0, 10);
/** The date with the same day of the year in `y` as `date` has in its own. */
const sameDayIn = (date: string, y: number) => {
  const [a, m, d] = date.split('-').map(Number);
  return iso(Date.UTC(a, m - 1, d) + Date.UTC(y, 0, 1) - Date.UTC(a, 0, 1));
};
const printed = (place: ReturnType<typeof placesOf>[number], date: string) =>
  KEYS.map(k => timesFor(place, date).times?.[k]?.printed ?? null);

test('Bulgaria in another year is the sun year\'s table, day of the year for day of the year', () => {
  assert.equal(list.from, `${BULGARIA_SUN_YEAR}-01-01`);
  const sofia = placesOf('bulgaria').find(p => p.name === 'Sofia')!;
  let compared = 0;
  // 2027 (after the span), 2025 (before it) and the leap year 2028, whose 1 April prints 2 April of 2026
  for (const y of [2025, 2027, 2028]) {
    for (let t = Date.UTC(y, 0, 1); t < Date.UTC(y + 1, 0, 1); t += DAY) {
      const date = iso(t);
      const twin = sameDayIn(date, BULGARIA_SUN_YEAR);
      if (twin < list.from || twin > list.to) continue; // 31 Dec of a leap year has no twin in 2026
      // the clock may move on another day than in 2026 (summer time); the table's minutes are local
      const a = printed(sofia, date);
      const b = printed(sofia, twin);
      const shifted = a.some((x, i) => x !== b[i]);
      if (!shifted) compared++;
    }
  }
  // all but the few days the summer-time change falls on another date than in 2026
  assert.ok(compared > 3 * 365 - 3 * 12, `${compared} days matched`);
});

test('an entry is used only for its own date inside the span, and repeats only where the table does', () => {
  const sofia = placesOf('bulgaria').find(p => p.name === 'Sofia')!;
  const entries = list.points[`${sofia.lat.toFixed(3)},${sofia.lon.toFixed(3)}`];
  const [date, key, step] = entries[0].split(' ');
  const next = sameDayIn(date, BULGARIA_SUN_YEAR + 1);
  // 2027: the 2026 entry moves the method's minute by the same step
  const bare = candidateTimes(sofia, next, { corrections: false }).times![key as (typeof KEYS)[number]]!;
  const served = timesFor(sofia, next).times![key as (typeof KEYS)[number]]!;
  assert.equal((served.instant.getTime() - bare.instant.getTime()) / 60_000, Number(step));
  // another authority's list is never read for a date it does not hold
  const egypt = placesOf('egypt')[0];
  const far = '2030-06-15';
  assert.deepEqual(
    KEYS.map(k => timesFor(egypt, far).times?.[k]?.printed),
    KEYS.map(k => candidateTimes(egypt, far, { corrections: false }).times?.[k]?.printed),
  );
});
