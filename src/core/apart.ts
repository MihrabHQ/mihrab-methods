/**
 * PLACES AND DAYS WHERE A TIMETABLE'S ROW IS NOT FOLLOWED.
 *
 * A certified method gives the printed minute. Not here: at these places, on
 * these days, the timetable's row is for another point than the one the
 * method computes the place at — another town's row, a point the authority
 * has moved — or of another rule than the place's. The difference is more than the minute a correction
 * may carry. The method's own times are given, `status: 'method-only'`, and
 * `apart` says why; the check sets the rows aside, counts them in the record
 * and writes no correction for them. The rest of the authority stays certified.
 *
 * A place is entered here by a person who has read its rows, never by a
 * tool: a method that no longer fits must fail the check, not land here.
 * When the rows fit again, or the place's point has followed (a new
 * revision), end the entry (`to`) or take it out, and run the corrections
 * and `certify` again.
 */
import type { Authority } from './types.js';

export type Apart = {
  /** The place's key in its authority's list (`Place.key`). */
  key: string;
  from: string;
  to: string;
  /** How the timetable's row differs, for whoever is shown the times. */
  why: string;
};

export const APART: Partial<Record<Authority, readonly Apart[]>> = {
  egypt: [
    // The Authority computed Taba at 34.39° E in 2026 and computes it at 34.89° E, where it is, from
    // 2027. The method's point is 2027's since revision 2.
    { key: '26', from: '2026-01-01', to: '2026-12-31', why: 'The 2026 timetable computed Taba half a degree further west than 2027’s does: its times were 2 to 3 minutes later than these.' },
    // One row, Fayoum's.
    { key: '8', from: '2027-12-31', to: '2027-12-31', why: 'The 2027 timetable prints Fayoum’s times for Beni Suef on this day.' },
  ],
  kazakhstan: [
    // Read on 1 January 2027: from 4 August the site gives Alatau the five minutes of margin of places from
    // 48° N, at 43.7° N; until then, and through 2028, the three of its latitude, as every place around it.
    { key: '159', from: '2027-08-04', to: '2027-12-31', why: 'The 2027 timetable gives Alatau the five-minute margin of the north from 4 August, and three minutes before and after: its sunrise is 2 minutes earlier, its Dhuhr, Asr and Maghrib 2 minutes later than these.' },
  ],
};

/** Why the timetable's row for the place and the day ('YYYY-MM-DD') is not followed, or null. */
export function apartOn(place: { authority: Authority; key: string }, iso: string): string | null {
  const list = APART[place.authority];
  if (!list) return null;
  for (const a of list) if (a.key === place.key && iso >= a.from && iso <= a.to) return a.why;
  return null;
}
