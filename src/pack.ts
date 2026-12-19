/**
 * A METHOD PACK — one authority's method as a single piece of code an app
 * can take from the feed and run, so a new revision does not wait for a new
 * version of the app (docs/packs.md).
 *
 * What a pack is: the method, with the places it computes at, and nothing
 * that changes without a revision. Not in it: the correction list (it is
 * renewed every time an authority publishes more days, by itself; the app
 * reads it from `data/corrections/` as it always has and applies it on top),
 * the certification record, or anything that reads a file or the network.
 *
 * A pack is a pure function of a place and a date. It needs nothing of the
 * program it runs in but the language's own objects (Math, Date, Intl for a
 * zone's clock): `test/packs.test.ts` runs every pack in an empty context to
 * hold that, and holds each to the library's own answers.
 *
 * `tools/packs.ts` builds one for each authority from this file and the
 * authority's own module.
 */
import { EXTRA_COLUMNS, REPEATS, REPEATS_BY_MONTH_DAY, asrFor, candidateInstants, extraInstants } from './core/compute.js';
import { placeClockAt } from './core/clock.js';
import { METHOD_REVISION } from './methods/revisions.js';
import type { AsrChoice, Authority, ExtraKey, Place, PrayerKey } from './core/types.js';

export const PACK_FORMAT = 1;

/** The six, as milliseconds since the epoch. */
export type PackTimes = Record<PrayerKey, number>;

export type MethodPack = {
  /** The shape of this object; an app refuses one it does not know. */
  v: typeof PACK_FORMAT;
  authority: Authority;
  /** The method's revision: the correction list an app applies must be this revision's. */
  revision: number;
  /** The authority's places, each at the point the method computes it at. */
  places: readonly Place[];
  /**
   * The method alone at a place on a civil date (month 0-based), before any
   * correction list: null where it gives no times for the day. `printedAsr`
   * says whether the Asr is the one the timetable prints — the main list's
   * Asr corrections are for that one only.
   */
  instants(place: Place, year: number, month: number, day: number, asr?: AsrChoice): { times: PackTimes; printedAsr: boolean } | null;
  /** The times a timetable prints beyond the six (Iran's sunset and midnight), the method alone; null where there are none. */
  extra(place: Place, year: number, month: number, day: number): Partial<Record<ExtraKey, number>> | null;
  /** Minutes east of UTC of the clock the place's table prints the date in. */
  clock(place: Place, year: number, month: number, day: number): number;
  /**
   * A table printed again every year: the year whose correction entries
   * stand for every date outside the list's own span, by the same day of
   * the year or (`byMonthDay`) the same month and day. Absent where a list
   * covers only its own dates. The extra columns' list repeats the same way.
   */
  repeats?: { year: number; byMonthDay: boolean };
  /**
   * The columns the timetable prints beside the six, each held to it by the
   * list `data/corrections/<authority>.extra.json`: 'asr' is the Asr the
   * main table does not print (what `instants` gives with `printedAsr`
   * false), moved by that list's `asr`; the rest are `extra`'s keys.
   * Absent where there is none.
   */
  extraColumns?: readonly string[];
};

export function makePack(authority: Authority, places: readonly Place[]): MethodPack {
  return {
    v: PACK_FORMAT,
    authority,
    revision: METHOD_REVISION[authority],
    places,
    instants(place, year, month, day, asr = 'printed') {
      const t = candidateInstants(place, year, month, day, 1, { corrections: false, asr });
      if (!t) return null;
      return {
        times: { fajr: t.fajr.getTime(), sunrise: t.sunrise.getTime(), dhuhr: t.dhuhr.getTime(), asr: t.asr.getTime(), maghrib: t.maghrib.getTime(), isha: t.isha.getTime() },
        printedAsr: asrFor(authority, 1, asr).printed,
      };
    },
    extra(place, year, month, day) {
      const e = extraInstants(place, year, month, day, { corrections: false });
      if (!e) return null;
      const out: Partial<Record<ExtraKey, number>> = {};
      for (const k of Object.keys(e) as ExtraKey[]) out[k] = e[k]!.getTime();
      return out;
    },
    clock: (place, year, month, day) => placeClockAt(place, year, month, day),
    ...(REPEATS[authority] !== undefined ? { repeats: { year: REPEATS[authority]!, byMonthDay: REPEATS_BY_MONTH_DAY.has(authority) } } : {}),
    ...(EXTRA_COLUMNS[authority] ? { extraColumns: EXTRA_COLUMNS[authority] } : {}),
  };
}
