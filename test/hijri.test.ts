// hijri.json: the Hijri month starts the authorities print, as apps read them
// from main. The schema holds its shape (test/schemas.test.ts); this holds
// its sense (tools/hijri-check.ts) and the moon the months are checked by.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { hijriProblems, type HijriFile } from '../tools/hijri-check.js';
import { moonProblem, newMoonBefore } from '../tools/new-moon.js';

const file = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'hijri.json'), 'utf8')) as HijriFile;
const NOW = Date.now();
const one = (over: object): HijriFile => ({
  schema: 1,
  updated: '2026-12-22',
  calendars: { x: { basis: 'sighting', sources: [], before: 'mabims', names: { en: 'X' }, months: [], ...over } },
});

test('the new moon is within two minutes of four eclipses of 2026 and 2027', () => {
  // A solar eclipse is at the new moon; its greatest eclipse is within minutes of the conjunction.
  for (const instant of ['2026-02-17T12:01Z', '2026-08-12T17:37Z', '2027-02-06T15:56Z', '2027-08-02T10:05Z']) {
    const t = Date.parse(instant);
    assert.ok(Math.abs(newMoonBefore(t + 3_600_000) - t) < 120_000, `${instant}: ${new Date(newMoonBefore(t + 3_600_000)).toISOString()}`);
  }
});

test('hijri.json holds: real months, 29 or 30 days, none the moon rules out, no sighting ahead of its evening', () => {
  assert.deepEqual(hijriProblems(file, NOW), []);
});

test('every calendar has a name in each of the app’s languages, and says how it begins a month', () => {
  for (const [id, c] of Object.entries(file.calendars)) {
    for (const l of ['en', 'sv', 'ar', 'bn', 'ur', 'hi', 'fr', 'es', 'de', 'tr', 'id', 'ru', 'zh']) assert.ok(c.names[l], `${id}: no ${l} name`);
    assert.ok(c.basis === 'sighting' || c.basis === 'calculated', id);
  }
});

test('the page a month was read from is never named', () => {
  assert.ok(!/https?:|www\./.test(JSON.stringify(file)));
});

test('a month the moon rules out is refused: a day early, a week late, and sooner than a crescent can be seen', () => {
  // The new moon of Rajab 1448 was 9 December 2026, 00:52 UTC; Morocco began the month on the 11th.
  assert.equal(moonProblem('2026-12-11', 'sighting'), null);
  assert.match(moonProblem('2026-12-08', 'calculated') ?? '', /days after its new moon: a day or more late/); // the month before's moon
  assert.match(moonProblem('2026-12-09', 'calculated') ?? '', /too soon/);
  assert.match(moonProblem('2026-12-09', 'sighting') ?? '', /too soon for a calendar by sighting/);
  assert.equal(moonProblem('2026-12-10', 'calculated'), null); // Umm al-Qura's and Diyanet's
  assert.match(moonProblem('2026-12-17', 'sighting') ?? '', /late/);
  const bad = one({ months: [{ year: 1448, month: 7, start: '2026-12-17' }] });
  assert.match(hijriProblems(bad, Date.parse('2026-12-22')).join('\n'), /x: 1448-7: .*late/);
});

test('a month twice, a month of 31 days, a day that is not one, an unknown rule and no basis are refused', () => {
  const now = Date.parse('2026-12-22');
  assert.match(hijriProblems(one({ months: [{ year: 1448, month: 7, start: '2026-12-11' }, { year: 1448, month: 7, start: '2026-12-11' }] }), now).join(), /twice/);
  assert.match(hijriProblems(one({ months: [{ year: 1448, month: 6, start: '2026-11-10' }, { year: 1448, month: 7, start: '2026-12-11' }] }), now).join(), /31 days long/);
  assert.match(hijriProblems(one({ months: [{ year: 1448, month: 8, start: '2027-02-30' }] }), now).join(), /not a day/);
  assert.match(hijriProblems(one({ before: 'tabular' }), now).join(), /no such rule/);
  assert.match(hijriProblems(one({ basis: undefined }), now).join(), /no basis/);
});

test('a calendar by sighting names no month before its evening; a calculated one may print a year ahead', () => {
  const months = [{ year: 1448, month: 8, start: '2027-01-10' }];
  const now = Date.parse('2026-12-22');
  assert.match(hijriProblems(one({ months }), now).join(), /more than 3 days ahead/);
  assert.deepEqual(hijriProblems(one({ basis: 'calculated', months }), now), []);
  assert.deepEqual(hijriProblems(one({ months }), Date.parse('2027-01-08')), []);
});
