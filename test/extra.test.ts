/**
 * The columns printed beside the six (`EXTRA_COLUMNS`): Iran's sunset and midnight on `DayTimes.extra`,
 * Wifaqul Ulama's Shafi'i Asr when asked for — each held to its table by a list of its own.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import '../src/index.js';
import { placesOf, timesFor, candidateInstants, certificationOf } from '../src/index.js';
import { extraCertifiedSpan } from '../src/core/api.js';
import { extraInstants } from '../src/core/compute.js';
import { tehranSunsetAndMidnight } from '../src/methods/tehran.js';

const ROOT = path.join(__dirname, '..');
const list = (a: string) => JSON.parse(fs.readFileSync(path.join(ROOT, 'data', 'corrections', `${a}.extra.json`), 'utf8')) as { from: string; to: string; points: Record<string, string[]> };
const placeAt = (a: 'tehran' | 'wifaq', key: string) => placesOf(a).find(p => `${p.lat.toFixed(3)},${p.lon.toFixed(3)}` === key)!;

test('the extra columns are certified on their own, beside the six', () => {
  for (const a of ['tehran', 'wifaq'] as const) {
    const e = certificationOf(a)!.extra!;
    assert.ok(e.certified && e.checks.every(c => c.times > 0 && c.off === 0), a);
    assert.deepEqual(extraCertifiedSpan(a), { from: e.checks[0].from, to: e.checks[0].to });
    assert.equal(e.corrections.entries, Object.values(list(a).points).reduce((n, x) => n + x.length, 0));
  }
  assert.deepEqual(certificationOf('tehran')!.extra!.columns, ['sunset', 'midnight']);
  assert.deepEqual(certificationOf('wifaq')!.extra!.columns, ['asr']);
});

test('Iran: sunset and midnight on the answer, on the sheets’ minute by their own list', () => {
  const tehran = placesOf('tehran').find(p => p.name === 'Tehran')!;
  const day = timesFor(tehran, '2026-06-21');
  assert.ok(day.extra?.sunset && day.extra.midnight);
  assert.match(day.extra.sunset.basis!, /^(table|corrected)$/);
  const raw = tehranSunsetAndMidnight(tehran.lat, tehran.lon, 2026, 5, 21)!;
  assert.ok(Math.abs(day.extra.sunset.instant.getTime() - raw.sunset.getTime()) <= 60_000);
  // the list moves exactly the listed times
  const [key, entries] = Object.entries(list('tehran').points)[0];
  const [date, column, step] = entries[0].split(' ');
  const place = placeAt('tehran', key);
  const [y, m, d] = date.split('-').map(Number);
  const alone = extraInstants(place, y, m - 1, d, { corrections: false })!;
  const listed = timesFor(place, date).extra!;
  const k = column as 'sunset' | 'midnight';
  assert.equal(listed[k]!.instant.getTime() - alone[k]!.getTime(), Number(step) * 60_000);
  assert.equal(listed[k]!.basis, 'corrected');
  // other authorities carry none
  assert.equal(timesFor(placesOf('oman')[0], '2026-06-21').extra, undefined);
});

test('Wifaqul Ulama: the Shafi’i Asr is the timetable’s, by its own list', () => {
  const [key, entries] = Object.entries(list('wifaq').points)[0];
  const [date, column, step] = entries[0].split(' ');
  assert.equal(column, 'asr');
  const place = placeAt('wifaq', key);
  const [y, m, d] = date.split('-').map(Number);
  const alone = candidateInstants(place, y, m - 1, d, 1, { asr: 'shafii', corrections: false })!;
  const day = timesFor(place, date, { asr: 'shafii' });
  assert.equal(day.asrShadow, 1);
  assert.equal(day.times!.asr.instant.getTime() - alone.asr.getTime(), Number(step) * 60_000);
  assert.equal(day.times!.asr.basis, 'corrected');
  // the printed (Hanafi) Asr is untouched by the extra list
  const printed = timesFor(place, date);
  assert.equal(printed.asrShadow, 2);
  assert.notEqual(printed.times!.asr.basis, 'unchecked');
  // past the extra columns' span the Shafi'i Asr is the method's
  const after = timesFor(place, '2029-06-01', { asr: 'shafii' });
  assert.notEqual(after.times!.asr.basis, 'table');
});
