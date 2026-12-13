/**
 * The columns a timetable prints beside the six that its method gives too (`EXTRA_COLUMNS`): Iran's
 * sunset and midnight, Wifaqul Ulama's Shafi'i Asr. Each is checked against its own tables
 * (MIHRAB_TABLES/<authority>/v1/extra/<key>.json: `{ days: { date: { column: 'HH:MM' } } }`) and held to
 * them with a correction list of its own (data/corrections/<authority>.extra.json), the same way the six
 * are: a minute either way, only where the method's time sits on the other side of a minute.
 *
 *   npm run extra -- corrections tehran     # write the list
 *   npm run certify -- tehran               # checks the extra columns too, into certification.json's `extra`
 *
 * No method's revision moves for this: the six times are untouched.
 */
import fs from 'node:fs';
import path from 'node:path';
import { candidateInstants, placesOf, pointKey, type Authority, type CheckRecord, type Place } from '../src/index.js';
import { EXTRA_COLUMNS, REPEATS, REPEATS_BY_MONTH_DAY, extraInstants } from '../src/core/compute.js';
import { minutes, tableClock, TABLES } from './verify.js';

const DIR = path.join(__dirname, '..', 'data', 'corrections');
export const extraFile = (a: Authority): string => path.join(DIR, `${a}.extra.json`);
export const extraTables = (a: Authority): string => path.join(TABLES, a, 'v1', 'extra');

/** The method's extra times for a day, with the extra list or without it. */
function times(place: Place, y: number, m0: number, d: number, corrections: boolean): Record<string, Date> | null {
  if (place.authority === 'tehran') return extraInstants(place, y, m0, d, { corrections }) as Record<string, Date> | null;
  // the Asr the main table does not print: Wifaqul Ulama's Shafi'i one, the ACJU's Hanafi one
  if (place.authority === 'wifaq' || place.authority === 'srilanka') {
    const t = candidateInstants(place, y, m0, d, 1, { asr: place.authority === 'wifaq' ? 'shafii' : 'hanafi', corrections });
    return t ? { asr: t.asr } : null;
  }
  return null;
}

type Row = { place: Place; date: string; column: string; theirs: number; alone: number; listed: number };

function* rows(a: Authority): Generator<Row> {
  const dir = extraTables(a);
  if (!fs.existsSync(dir)) return;
  for (const place of placesOf(a)) {
    const f = path.join(dir, `${place.key}.json`);
    if (!fs.existsSync(f)) continue;
    const days = (JSON.parse(fs.readFileSync(f, 'utf8')) as { days: Record<string, Record<string, string>> }).days;
    for (const [date, cols] of Object.entries(days)) {
      const [y, m, d] = date.split('-').map(Number);
      const alone = times(place, y, m - 1, d, false);
      const listed = times(place, y, m - 1, d, true);
      if (!alone || !listed) continue;
      for (const column of EXTRA_COLUMNS[a] ?? []) {
        const theirs = minutes(cols[column]);
        if (!Number.isFinite(theirs) || !alone[column]) continue;
        yield { place, date, column, theirs, alone: tableClock(place, date, alone[column]), listed: tableClock(place, date, listed[column]) };
      }
    }
  }
}

const diff = (a: number, b: number): number => {
  let x = a - b;
  if (x > 720) x -= 1440;
  if (x < -720) x += 1440;
  return x;
};

/** The extra columns against their tables, with their list: a check record, or null without tables. */
export function checkExtra(a: Authority, name: string): CheckRecord | null {
  if (!EXTRA_COLUMNS[a]) return null;
  let times = 0, off = 0, offAlone = 0, from = '', to = '';
  const places = new Set<string>();
  for (const r of rows(a)) {
    times++;
    places.add(r.place.id);
    if (diff(r.listed, r.theirs) !== 0) off++;
    if (diff(r.alone, r.theirs) !== 0) offAlone++;
    if (!from || r.date < from) from = r.date;
    if (!to || r.date > to) to = r.date;
  }
  if (!times) return null;
  return { tables: name, places: places.size, times, off, offWithoutCorrections: offAlone, from, to };
}

/** Writes the extra columns' list: every time the method alone is a minute off its table. */
export function writeExtraCorrections(a: Authority): void {
  const points: Record<string, string[]> = {};
  let from = '', to = '', far = 0;
  for (const r of rows(a)) {
    if (!from || r.date < from) from = r.date;
    if (!to || r.date > to) to = r.date;
    const step = diff(r.theirs, r.alone);
    if (step === 0) continue;
    if (Math.abs(step) > 1) { far++; continue; }
    (points[pointKey(r.place.lat, r.place.lon)] ??= []).push(`${r.date} ${r.column} ${step > 0 ? '+' : ''}${step}`);
  }
  if (!from) {
    console.error(`No extra tables for ${a} under ${extraTables(a)} — set MIHRAB_TABLES. Nothing written.`);
    process.exit(1);
  }
  // A table reprinted by the month and the day: its list is one year's, standing for every other (as the main list).
  const oneYear = REPEATS_BY_MONTH_DAY.has(a) ? REPEATS[a] : undefined;
  if (oneYear !== undefined) {
    from = `${oneYear}-01-01`;
    to = `${oneYear}-12-31`;
    for (const k of Object.keys(points)) {
      points[k] = points[k].filter(e => e.startsWith(`${oneYear}-`));
      if (!points[k].length) delete points[k];
    }
  }
  for (const k of Object.keys(points)) points[k].sort();
  const sorted = Object.fromEntries(Object.entries(points).sort(([x], [y]) => (x < y ? -1 : 1)));
  fs.writeFileSync(extraFile(a), JSON.stringify({ from, to, points: sorted }, null, 1) + '\n');
  const n = Object.values(points).reduce((s, e) => s + e.length, 0);
  console.log(`${n} corrections at ${Object.keys(points).length} points, ${from} → ${to}${far ? `; ${far} times more than a minute off (not listed)` : ''}. Written ${path.relative(process.cwd(), extraFile(a))}`);
}

if (require.main === module) {
  const [cmd, a] = process.argv.slice(2);
  if (cmd !== 'corrections' || !a || !EXTRA_COLUMNS[a as Authority]) {
    console.error(`Usage: npm run extra -- corrections <${Object.keys(EXTRA_COLUMNS).join('|')}>`);
    process.exit(2);
  }
  writeExtraCorrections(a as Authority);
}
