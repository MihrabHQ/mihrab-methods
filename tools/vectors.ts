/**
 * Writes test/vectors.json: a small set of places and dates with the times
 * the library gives, for a port in another language to check itself against.
 * Deliberately small — a few places per authority, a few dates each — so it
 * is a sample, not a timetable. `npm run vectors`; then `npm test` holds the
 * library to it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { AUTHORITIES, certifiedSpan, methodInfo, placesOf, timesFor, type Place } from '../src/index.js';

const FILE = path.join(__dirname, '..', 'test', 'vectors.json');
/** A few places, spread through each list; Türkiye's districts and the world for Diyanet. */
const PICK: Record<string, string[]> = {
  sweden: ['sweden:stockholm', 'sweden:kiruna', 'sweden:malmo'],
  diyanet: ['diyanet:9146', 'diyanet:9541', 'diyanet:8574', 'diyanet:11186', 'diyanet:12463', 'diyanet:9305'],
  morocco: ['morocco:1', 'morocco:60', 'morocco:150'],
  algeria: ['algeria:1', 'algeria:27', 'algeria:60'],
  indonesia: ['indonesia:1', 'indonesia:200', 'indonesia:500'],
  turkiyetakvimi: ['turkiyetakvimi:16741', 'turkiyetakvimi:16709', 'turkiyetakvimi:16768'],
  kazakhstan: ['kazakhstan:3', 'kazakhstan:72', 'kazakhstan:172', 'kazakhstan:159'],
  egypt: ['egypt:1', 'egypt:11', 'egypt:26', 'egypt:40'],
  brunei: ['brunei:1', 'brunei:3', 'brunei:4'],
  qatar: ['qatar:3'],
  kuwait: ['kuwait:1', 'kuwait:37', 'kuwait:38'],
  jordan: ['jordan:1', 'jordan:6', 'jordan:13'],
  tatarstan: ['tatarstan:1', 'tatarstan:2', 'tatarstan:14'],
  cdum: ['cdum:1', 'cdum:2', 'cdum:14', 'cdum:17'],
  albania: ['albania:1', 'albania:2', 'albania:11', 'albania:20'],
  bulgaria: ['bulgaria:1', 'bulgaria:2', 'bulgaria:3'],
  banuri: ['banuri:7487', 'banuri:7488', 'banuri:7494'],
  uae: ['uae:36', 'uae:56', 'uae:80'],
  tehran: ['tehran:26', 'tehran:25', 'tehran:4'],
  wifaq: ['wifaq:13', 'wifaq:1', 'wifaq:69', 'wifaq:25'],
  tunisia: ['tunisia:1', 'tunisia:16', 'tunisia:3', 'tunisia:13'],
  saudi: ['saudi:1002', 'saudi:1001', 'saudi:74'],
  norway: ['norway:NO0301', 'norway:NO4623', 'norway:NO1804', 'norway:NO5501', 'norway:NO5634', 'norway:NO2100'],
  maldives: ['maldives:57', 'maldives:41', 'maldives:81', 'maldives:76'],
  oman: ['oman:0', 'oman:56', 'oman:73', 'oman:42'],
  srilanka: ['srilanka:1', 'srilanka:2', 'srilanka:8', 'srilanka:13'],
  iggo: ['iggo:wien', 'iggo:linz', 'iggo:innsbruck', 'iggo:bregenz'],
  mjc: ['mjc:cape-town'],
};

/**
 * Dates a port gets wrong unless it has a rule exactly: Wifaqul Ulama's last night of the summer twilight at
 * Grange-over-Sands, where 18° is reached for five minutes; and Bulgaria's reprinted table in another year (the
 * 2026 sun on 2027's dates, and a leap year's dates on either side of 29 February — and 2026's correction
 * for the same day of the year, before the list's span and after it); and Qatar's
 * kept table (before 1448, Ramadan's Maghrib, the September minutes, 29 February); and Tunisia's change of
 * sun on 1 January 2027 (the last day of the old sun, the first and a midsummer day of the new), and at Kairouan the
 * one year without the allowance at Fajr and Isha, 2026, with the days on either side of it; and Alatau on the days of 2027
 * its site printed with another margin for a day; and two of Diyanet's
 * places on days when a time before midnight UTC lies within a millisecond of the half minute, where the instant's
 * whole milliseconds are the ones before it, not the ones nearer midnight.
 */
const EDGES: Record<string, string[]> = { 'kazakhstan:159': ['2027-08-03', '2027-08-04', '2027-12-31', '2028-01-01'], 'mjc:cape-town': ['2028-02-29', '2028-12-31'], 'diyanet:12463': ['2024-07-10', '2024-09-22'], 'diyanet:9305': ['2024-06-13'], 'wifaq:25': ['2026-08-02'], 'bulgaria:2': ['2025-02-24', '2027-02-04', '2027-03-15', '2028-02-29', '2028-12-31'], 'qatar:3': ['2026-03-01', '2026-06-15', '2026-09-13', '2026-09-17', '2027-02-08', '2027-03-08', '2027-03-09', '2027-09-27', '2028-02-29'], 'tunisia:1': ['2026-12-31', '2027-01-01', '2027-06-21'], 'tunisia:13': ['2025-12-31', '2026-01-01', '2026-12-31', '2027-01-01', '2027-06-21'], 'norway:NO5501': ['2026-03-29', '2026-04-20', '2026-04-27', '2026-08-20', '2026-08-27', '2026-11-10', '2027-01-25'], 'norway:NO5634': ['2026-03-28', '2026-09-06', '2026-09-07'], 'norway:NO1804': ['2026-05-10', '2027-01-16', '2027-01-17'], 'norway:NO2100': ['2026-06-21'], 'norway:NO0301': ['2026-05-20', '2026-06-21', '2026-07-25'], 'norway:NO4623': ['2026-04-11', '2026-04-12', '2026-05-01'], 'maldives:57': ['2026-11-24', '2027-02-28', '2027-03-01', '2028-02-29', '2028-03-01'], 'maldives:82': ['2026-09-26', '2027-03-20'], 'oman:0': ['2026-12-31', '2027-01-01', '2028-02-29'], 'oman:73': ['2026-06-21'], 'tatarstan:14': ['2027-05-08', '2027-05-09', '2027-05-10', '2027-08-04'] };

function dates(from: string, to: string): string[] {
  const a = Date.parse(from), b = Date.parse(to);
  // four dates across the span, the ends included
  return [0, 1 / 3, 2 / 3, 1].map(f => new Date(a + Math.round(((b - a) * f) / 86_400_000) * 86_400_000).toISOString().slice(0, 10));
}

const out = {
  note: 'A sample for ports to check against, not a timetable: the times mihrab-methods gives at these places on these dates, with the clock they are printed in. Regenerate with `npm run vectors` after a method revision.',
  revisions: Object.fromEntries(AUTHORITIES.map(a => [a, methodInfo(a).revision])),
  cases: [] as object[],
};
for (const a of AUTHORITIES) {
  const span = certifiedSpan(a);
  if (!span) continue;
  const byId = new Map(placesOf(a).map(p => [p.id, p]));
  for (const id of PICK[a]) {
    const place = byId.get(id) ?? placesOf(a)[0];
    for (const date of [...dates(span.from, span.to), ...(EDGES[place.id] ?? [])]) {
      const t = timesFor(place, date);
      const p: Partial<Place> = { id: place.id, name: place.name, lat: place.lat, lon: place.lon, tz: place.tz };
      for (const k of ['dipDeg', 'dipMaghribDeg', 'fajrMinutes', 'highland', 'twilightDip', 'afternoon', 'ishaDeg', 'clock', 'temkin', 'dipDegEarlier', 'dipDegFrom', 'dipDegUntil', 'prayerMinutes'] as const) if (place[k] !== undefined) (p as Record<string, unknown>)[k] = place[k];
      if (place.prayerPoints) (p as Record<string, unknown>).prayerPoints = { [date.slice(0, 4)]: place.prayerPoints[date.slice(0, 4)] ?? Object.values(place.prayerPoints)[0] };
      out.cases.push({
        place: p,
        date,
        clock: t.clock,
        printed: t.times && Object.fromEntries(Object.entries(t.times).map(([k, v]) => [k, v.printed])),
        instants: t.times && Object.fromEntries(Object.entries(t.times).map(([k, v]) => [k, v.instant.toISOString()])),
      });
    }
  }
}
fs.writeFileSync(FILE, JSON.stringify(out, null, 1) + '\n');
console.log(`${out.cases.length} cases → ${path.relative(process.cwd(), FILE)}`);
