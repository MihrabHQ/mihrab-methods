/**
 * The methods, run for a place and a civil date (month 0-based, as the
 * methods count): the authority's own formula, then its correction list.
 * This is the computation `timesFor` and the checks share; the API around
 * it is in `api.ts`.
 */
import { congressTimes } from '../methods/sweden.js';
import { moroccoTimes } from '../methods/morocco.js';
import { algeriaTimes } from '../methods/algeria.js';
import { kemenagTimes } from '../methods/indonesia.js';
import { takvimTimes } from '../methods/turkiyeTakvimi.js';
import { kazakhstanTimes, kazakhstanMarginOn, KAZAKHSTAN_OTHER_MARGIN } from '../methods/kazakhstan.js';
import { egyptTimes } from '../methods/egypt.js';
import { bruneiTimes } from '../methods/brunei.js';
import { qatarTimes } from '../methods/qatar.js';
import { kuwaitTimes } from '../methods/kuwait.js';
import { jordanTimes } from '../methods/jordan.js';
import { tatarstanTimes } from '../methods/tatarstan.js';
import { cdumTimes } from '../methods/cdum.js';
import { albaniaTimes } from '../methods/albania.js';
import { bulgariaTimes, BULGARIA_SUN_YEAR } from '../methods/bulgaria.js';
import { banuriTimes } from '../methods/banuri.js';
import { uaeTimes } from '../methods/uae.js';
import { tehranTimes, tehranSunsetAndMidnight } from '../methods/tehran.js';
import { wifaqTimes } from '../methods/wifaq.js';
import { tunisiaTimes, tunisiaTwilightDip } from '../methods/tunisia.js';
import { saudiTimes } from '../methods/saudi.js';
import { norwayTimes } from '../methods/norway.js';
import { maldivesTimes, MALDIVES_LIST_YEAR } from '../methods/maldives.js';
import { omanTimes } from '../methods/oman.js';
import { srilankaTimes, SRILANKA_LIST_YEAR } from '../methods/srilanka.js';
import { mjcTimes } from '../methods/mjc.js';
import { authorityData } from './registry.js';
import { placeClockAt } from './clock.js';
import type { AsrChoice, Authority, ExtraKey, Instants, MarginChoice, OtherMargin, Place, PrayerKey } from './types.js';

export type ComputeOptions = {
  corrections?: boolean;
  /** Which Asr: the one the timetable prints (the default), or one by name. Overrides the `asrShadow` argument. */
  asr?: AsrChoice;
  /** 'usual' for the margin of the place's other days, on a day the timetable prints another (`otherMarginOn`). */
  margin?: MarginChoice;
};

/** The Asr an authority's timetable prints: 2 (two shadow lengths, the Hanafi one) for these, 1 for the rest. */
/**
 * The times an authority's timetable does not print at all: its method
 * gives them, and no column was ever held to them. Iran's sheets print no
 * Asr and no Isha; Tunisia's Institute gives no sunrise.
 */
export const NOT_PRINTED: Partial<Record<Authority, readonly string[]>> = { tehran: ['asr', 'isha'], tunisia: ['sunrise'] };

const PRINTS_HANAFI: ReadonlySet<Authority> = new Set<Authority>(['tatarstan', 'cdum', 'banuri', 'wifaq']);
/** Methods that have only the Asr their timetable prints. */
const ONE_ASR: ReadonlySet<Authority> = new Set<Authority>(['tatarstan', 'cdum']);

export function printedAsrShadow(authority: Authority): 1 | 2 {
  return PRINTS_HANAFI.has(authority) ? 2 : 1;
}

/**
 * The Asr a request comes to: its shadow length, and whether it is the one
 * the timetable prints (the only one a correction list holds). `asrShadow`
 * is the older way to ask: 1 for the printed Asr, 2 for the Hanafi one.
 * A method with one Asr answers with that, whatever is asked.
 */
export function asrFor(authority: Authority, asrShadow: 1 | 2 = 1, asr?: AsrChoice): { shadow: 1 | 2; printed: boolean } {
  const printed = printedAsrShadow(authority);
  const want = asr ?? (asrShadow === 2 ? 'hanafi' : 'printed');
  const shadow = want === 'printed' || ONE_ASR.has(authority) ? printed : want === 'shafii' ? 1 : 2;
  return { shadow, printed: shadow === printed };
}

/**
 * The authorities whose table is reprinted every year by day of the year, with the year whose
 * correction entries stand for every other (CorrectionList.correction). Bulgaria: the Office's page
 * has been 2026's table, day for day, in every Internet Archive capture from September 2020 to 2025.
 */
export const REPEATS: Partial<Record<Authority, number>> = { bulgaria: BULGARIA_SUN_YEAR, maldives: MALDIVES_LIST_YEAR, srilanka: SRILANKA_LIST_YEAR };
/**
 * Of those, the ones reprinted by the month and the day rather than the day of the year: the
 * Maldives' table has a row for 29 February, used only in a leap year, and its list is a leap year's.
 */
export const REPEATS_BY_MONTH_DAY: ReadonlySet<Authority> = new Set<Authority>(['maldives', 'srilanka']);

/** What the correction list moves on a day at a place: minutes by prayer, or undefined. Asr is the printed one's. */
export function correctionAt(place: Place, year: number, month: number, day: number): Partial<Record<PrayerKey, number>> | undefined {
  return authorityData(place.authority).corrections.correction(place.lat, place.lon, year, month, day, REPEATS[place.authority], REPEATS_BY_MONTH_DAY.has(place.authority)) ?? undefined;
}

/**
 * The columns a timetable prints beside the six that its method gives too, each held to the table
 * with a list of its own (`Certification.extra`, `data/corrections/<authority>.extra.json`): Iran's
 * sunset and midnight (`DayTimes.extra`), Wifaqul Ulama's Shafi'i Asr (the Asr its main table
 * does not print, asked for by `asr: 'shafii'`) and the All Ceylon Jamiyyathul Ulama's Hanafi Asr
 * (`asr: 'hanafi'`).
 */
export const EXTRA_COLUMNS: Partial<Record<Authority, readonly string[]>> = { tehran: ['sunset', 'midnight'], wifaq: ['asr'], srilanka: ['asr'] };

/** What the extra columns' list moves on a day at a place, or undefined. */
export function extraCorrectionAt(place: Place, year: number, month: number, day: number): Partial<Record<string, number>> | undefined {
  // a table reprinted every year (Sri Lanka's) has an extra list of one year too, standing for every other
  return (authorityData(place.authority).extraCorrections?.correction(place.lat, place.lon, year, month, day, REPEATS[place.authority], REPEATS_BY_MONTH_DAY.has(place.authority)) as Partial<Record<string, number>> | undefined) ?? undefined;
}

/**
 * The extra printed times the method gives for a civil date (month 0-based): Iran's sunset and
 * midnight, with their own correction list unless `corrections: false`. Null for every other
 * authority, and where a time does not form.
 */
export function extraInstants(place: Place, year: number, month: number, day: number, opts: { corrections?: boolean } = {}): Partial<Record<ExtraKey, Date>> | null {
  if (place.authority !== 'tehran') return null;
  const r = tehranSunsetAndMidnight(place.lat, place.lon, year, month, day);
  if (!r) return null;
  const c = opts.corrections === false ? undefined : extraCorrectionAt(place, year, month, day);
  const mv = (d: Date, k: ExtraKey) => new Date(d.getTime() + (c?.[k] ?? 0) * 60_000);
  return { sunset: mv(r.sunset, 'sunset'), midnight: mv(r.midnight, 'midnight') };
}

/**
 * A day whose row is printed with another margin than the place's other days, where a reader may want
 * either: the printed one is given unless the usual one is asked for (`margin: 'usual'`). Alatau, in
 * Kazakhstan, from 4 August to 31 December 2027. Null on every other day and place. Month 0-based.
 */
export function otherMarginOn(place: Place, year: number, month: number, day: number): Omit<OtherMargin, 'given'> | null {
  if (place.authority !== 'kazakhstan') return null;
  const { minutes, usual } = KAZAKHSTAN_OTHER_MARGIN;
  if (place.lat >= 48 || kazakhstanMarginOn(place.lat, place.lon, year, month, day) !== minutes) return null;
  return { printed: minutes, usual, why: `The timetable prints ${place.name} with a margin of ${minutes} minutes from 4 August to 31 December 2027, and of ${usual} on every other day.` };
}

/**
 * The method as it stands, certified or not, for a civil date with the
 * month 0-based. Null where the method gives no times for the day. Not for
 * showing anyone their prayer times: `timesFor` is.
 */
export function candidateInstants(place: Place, year: number, month: number, day: number, asrShadow: 1 | 2 = 1, opts: ComputeOptions = {}): Instants | null {
  const fix = opts.corrections === false ? null : authorityData(place.authority).corrections;
  const { shadow, printed: printedAsr } = asrFor(place.authority, asrShadow, opts.asr);
  switch (place.authority) {
    case 'sweden':
    case 'diyanet':
    // IGGÖ's unified Austrian times are Diyanet's tables: the same method, at its own nine cities' points.
    case 'iggo': {
      // The Congress method's own rounding is inside it; its instants land on the minute (rounded, as the app does).
      const clock = placeClockAt(place, year, month, day);
      const t = place.prayerPoints ? perPrayer(place, place.prayerPoints, year, month, day, shadow) : congressTimes(place.lat, place.lon, year, month, day, shadow, place.ishaDeg, clock);
      // then the correction list: the few times Diyanet's program rounds the other way (the standard Asr only)
      const c = fix?.correction(place.lat, place.lon, year, month, day);
      const min = (d: Date, k: PrayerKey) =>
        new Date((Math.round(d.getTime() / 60_000) + (k === 'asr' && !printedAsr ? 0 : (c?.[k] ?? 0))) * 60_000);
      return { fajr: min(t.fajr, 'fajr'), sunrise: min(t.sunrise, 'sunrise'), dhuhr: min(t.dhuhr, 'dhuhr'), asr: min(t.asr, 'asr'), maghrib: min(t.maghrib, 'maghrib'), isha: min(t.isha, 'isha') };
    }
    case 'morocco':
    case 'algeria':
    case 'indonesia':
    case 'turkiyetakvimi':
    case 'kazakhstan':
    case 'egypt':
    case 'brunei':
    case 'qatar':
    case 'kuwait':
    case 'jordan':
    case 'tatarstan':
    case 'cdum':
    case 'albania':
    case 'bulgaria':
    case 'banuri':
    case 'uae':
    case 'tehran':
    case 'wifaq':
    case 'tunisia':
    case 'saudi':
    case 'norway':
    case 'maldives':
    case 'oman':
    case 'srilanka':
    case 'mjc': {
      const t =
        place.authority === 'mjc'
          ? mjcTimes(place.lat, place.lon, year, month, day, shadow)
          : place.authority === 'srilanka'
          ? srilankaTimes(place.lat, place.lon, year, month, day, place.prayerMinutes ?? [0, 0, 0, 0, 0, 0, 0], shadow)
          : place.authority === 'oman'
          ? omanTimes(place.lat, place.lon, year, month, day, shadow)
          : place.authority === 'maldives'
          ? maldivesTimes(place.lat, place.lon, year, month, day, place.prayerMinutes ?? [0, 0, 0, 0, 0, 0], shadow)
          : place.authority === 'norway'
          ? norwayTimes(place.lat, place.lon, year, month, day)
          : place.authority === 'saudi'
          ? saudiTimes(place.lat, place.lon, year, month, day, shadow)
          : place.authority === 'tunisia'
          ? tunisiaTimes(place.lat, place.lon, year, month, day, shadow, tunisiaTwilightDip(place, year), place.dipMaghribDeg)
          : place.authority === 'morocco'
          ? moroccoTimes(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg)
          : place.authority === 'algeria'
            ? algeriaTimes(place.lat, place.lon, year, month, day, shadow)
            : place.authority === 'kazakhstan'
              ? kazakhstanTimes(place.lat, place.lon, year, month, day, { printed: opts.margin !== 'usual' })
            : place.authority === 'egypt'
              ? egyptTimes(place.lat, place.lon, year, month, day, shadow)
            : place.authority === 'brunei'
              ? bruneiTimes(place.lon, year, month, day, shadow)
            : place.authority === 'qatar'
              ? qatarTimes(place.lat, place.lon, year, month, day, shadow)
            : place.authority === 'kuwait'
              ? kuwaitTimes(place.lon, year, month, day, shadow)
            : place.authority === 'jordan'
              ? jordanTimes(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes)
            : place.authority === 'tatarstan'
              ? tatarstanTimes(place.lat, place.lon, year, month, day, place.dipDeg)
            : place.authority === 'cdum'
              ? cdumTimes(place.lat, place.lon, year, month, day)
            : place.authority === 'albania'
              ? albaniaTimes(place.lon, year, month, day, shadow)
            : place.authority === 'bulgaria'
              ? bulgariaTimes(place.lon, year, month, day, shadow)
            : place.authority === 'banuri'
              ? banuriTimes(place.lat, place.lon, year, month, day, shadow)
            : place.authority === 'wifaq'
              ? wifaqTimes(place.lat, place.lon, year, month, day, shadow)
            : place.authority === 'tehran'
              ? tehranTimes(place.lat, place.lon, year, month, day, shadow)
            : place.authority === 'uae'
              ? uaeTimes(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes)
            : place.authority === 'turkiyetakvimi'
              ? takvimTimes(place.lat, place.lon, year, month, day, place.temkin, shadow)
              : kemenagTimes(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
      // the correction list: the authority's few times on the other side of a minute (the standard Asr only)
      const c = !t || !fix ? undefined : fix.correction(place.lat, place.lon, year, month, day, REPEATS[place.authority], REPEATS_BY_MONTH_DAY.has(place.authority));
      // the Asr the main table does not print, where the timetable prints it beside (Wifaqul Ulama's Shafi'i Asr): its own list
      const ce = !t || !fix || printedAsr || !EXTRA_COLUMNS[place.authority]?.includes('asr') ? undefined : extraCorrectionAt(place, year, month, day)?.asr;
      if (!t || (!c && !ce)) return t;
      const mv = (d: Date, k: PrayerKey) => new Date(d.getTime() + (k === 'asr' ? (printedAsr ? (c?.asr ?? 0) : (ce ?? 0)) : (c?.[k] ?? 0)) * 60_000);
      return { fajr: mv(t.fajr, 'fajr'), sunrise: mv(t.sunrise, 'sunrise'), dhuhr: mv(t.dhuhr, 'dhuhr'), asr: mv(t.asr, 'asr'), maghrib: mv(t.maghrib, 'maghrib'), isha: mv(t.isha, 'isha') };
    }
  }
}

/** Türkiye's districts: each prayer at its own point for the year (the nearest year's beyond the tables). */
function perPrayer(place: Place, pts: Record<string, [number, number][]>, year: number, month: number, day: number, asrShadow: 1 | 2): Instants {
  const years = Object.keys(pts).map(Number).sort((a, b) => a - b);
  const y = years.reduce((b, v) => (Math.abs(v - year) < Math.abs(b - year) ? v : b), years[0]);
  const p = pts[String(y)];
  const clock = placeClockAt(place, year, month, day);
  const at = (i: number) => congressTimes(p[i][0], p[i][1], year, month, day, asrShadow, place.ishaDeg, clock);
  return { fajr: at(0).fajr, sunrise: at(1).sunrise, dhuhr: at(2).dhuhr, asr: at(3).asr, maghrib: at(4).maghrib, isha: at(5).isha };
}
