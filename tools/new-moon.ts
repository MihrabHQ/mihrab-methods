/**
 * The instant of a new moon (Meeus, Astronomical Algorithms, ch. 49: the
 * mean lunation and its periodic terms; the planetary terms, under two
 * minutes together, are left out). Within a few minutes of the true
 * conjunction for this century (test/hijri.test.ts holds it to four
 * eclipses' instants). The same function keeps the months in the job that
 * writes hijri.json.
 *
 * What it is for: a Hijri month cannot begin before its new moon, nor more
 * than about three days after it. A month start that says otherwise is a
 * typo or the wrong row, whatever page it was read from.
 */
const RAD = Math.PI / 180;
const DAY = 86_400_000;
/** JD of the Unix epoch. */
const UNIX_JD = 2440587.5;

/** The new moon of lunation k (k = 0: 6 January 2000), ms since the Unix epoch. */
export function newMoon(k: number): number {
  const T = k / 1236.85;
  const E = 1 - 0.002516 * T - 0.0000074 * T * T;
  const M = (2.5534 + 29.1053567 * k - 0.0000014 * T * T) * RAD;
  const Mp = (201.5643 + 385.81693528 * k + 0.0107582 * T * T + 0.00001238 * T ** 3) * RAD;
  const F = (160.7108 + 390.67050284 * k - 0.0016118 * T * T - 0.00000227 * T ** 3) * RAD;
  const O = (124.7746 - 1.56375588 * k + 0.0020672 * T * T) * RAD;
  const s = Math.sin;
  const jde =
    2451550.09766 + 29.530588861 * k + 0.00015437 * T * T - 0.00000015 * T ** 3 +
    -0.4072 * s(Mp) + 0.17241 * E * s(M) + 0.01608 * s(2 * Mp) + 0.01039 * s(2 * F) +
    0.00739 * E * s(Mp - M) - 0.00514 * E * s(Mp + M) + 0.00208 * E * E * s(2 * M) -
    0.00111 * s(Mp - 2 * F) - 0.00057 * s(Mp + 2 * F) + 0.00056 * E * s(2 * Mp + M) -
    0.00042 * s(3 * Mp) + 0.00042 * E * s(M + 2 * F) + 0.00038 * E * s(M - 2 * F) -
    0.00024 * E * s(2 * Mp - M) - 0.00017 * s(O) - 0.00007 * s(Mp + 2 * M) +
    0.00004 * s(2 * Mp - 2 * F) + 0.00004 * s(3 * M) + 0.00003 * s(Mp + M - 2 * F) +
    0.00003 * s(2 * Mp + 2 * F) - 0.00003 * s(Mp + M + 2 * F) + 0.00003 * s(Mp - M + 2 * F) -
    0.00002 * s(Mp - M - 2 * F) - 0.00002 * s(3 * Mp + M) + 0.00002 * s(4 * Mp);
  // Dynamical time runs about 70 s ahead of UTC this decade.
  return (jde - UNIX_JD) * DAY - 70_000;
}

/** The last new moon at or before an instant (ms). */
export function newMoonBefore(ms: number): number {
  let k = Math.floor(((ms / DAY + UNIX_JD - 2451550.09766) / 29.530588861));
  while (newMoon(k + 1) <= ms) k++;
  while (newMoon(k) > ms) k--;
  return newMoon(k);
}

/**
 * How far a month may begin from its new moon: the civil day's 00:00 UTC, in
 * days after the conjunction. A calculated calendar may begin the evening of
 * the conjunction's own day (KHGT's rule reaches 0.25 in its tables, MABIMS's
 * 2.06); one by sighting needs a crescent some fourteen hours old at sunset,
 * and may wait out a cloudy evening or two.
 */
export const AFTER_NEW_MOON: Record<'calculated' | 'sighting', { min: number; max: number }> = { calculated: { min: 0.2, max: 2.2 }, sighting: { min: 0.8, max: 3.3 } };

/**
 * Why a month start cannot be right by the moon, or null. `start` is the
 * civil day (yyyy-mm-dd); its conjunction is the last one before its noon UTC.
 */
export function moonProblem(start: string, basis: 'calculated' | 'sighting' = 'calculated'): string | null {
  const day = Date.parse(`${start}T00:00:00Z`);
  const days = (day - newMoonBefore(day + DAY / 2)) / DAY;
  const { min, max } = AFTER_NEW_MOON[basis] ?? AFTER_NEW_MOON.calculated;
  if (days < min) return `${start} is ${days.toFixed(1)} days after its new moon: too soon for a calendar ${basis === 'sighting' ? 'by sighting' : 'of any kind'}`;
  if (days > max) return `${start} is ${days.toFixed(1)} days after its new moon: a day or more late`;
  return null;
}
