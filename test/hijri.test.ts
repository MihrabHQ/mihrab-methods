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
  calendars: { xx: { basis: 'sighting', sources: [], before: 'mabims', names: { en: 'X' }, months: [], ...over } },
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

// ── The reader apps carry (src/hijri.ts), and what the file may become ──────

import { hijriAnnouncementsOf, hijriCalendarFor, hijriCalendarName, isNewerHijriFeed, parseHijriFeed, settleHijriStarts } from '../src/hijri.js';

test('the reader keeps every calendar of hijri.json, whole', () => {
  const read = parseHijriFeed(file)!;
  assert.deepEqual(Object.keys(read.calendars), Object.keys(file.calendars));
  for (const [id, c] of Object.entries(file.calendars)) assert.equal(read.calendars[id].months.length, c.months.length, id);
});

test('the schema number never changes: a reader in the field refuses any other, and stays on what it has', () => {
  assert.equal(file.schema, 1);
  assert.equal(parseHijriFeed({ ...file, schema: 2 }), null);
});

// What main might serve in some years, read by the reader of today: every
// way the file is allowed to grow, and one calendar an old app cannot honour.
const FUTURE = {
  schema: 1,
  updated: '2031-03-01T20:00:00Z',
  notes: 'a later file',
  generator: { name: 'a field of the file this reader has never heard of' },
  calendars: {
    habous: {
      authority: 'morocco',
      basis: 'sighting',
      sources: ['habous', 'a_source_added_later'],
      announces: 'ma',
      before: 'mabims',
      names: { en: 'Morocco', sv: 'Marocko', xx: 'a language added later' },
      months: [{ year: 1448, month: 7, start: '2026-12-11', announcedAt: '2026-12-09T19:40:00Z', by: 'a field of a month added later' }],
      predicted: [{ year: 1448, month: 8, start: '2027-01-10', confidence: 0.9 }, { year: 1448, month: 7, start: '2026-12-10' }],
      fit: { mabims: { agree: 2, of: 5 }, fitted: { agree: 5, of: 5 } },
      history: { from: 1420 },
    },
    egypt: { basis: 'sighting', sources: [], countries: ['EG', 'not a country'], announces: 'eg', before: 'khgt', names: { en: 'Egypt' }, months: [] },
    newrule: { basis: 'calculated', sources: ['saudi'], before: 'a-rule-invented-later', names: { en: 'By a later rule' }, months: [] },
    newbasis: { basis: 'a-basis-invented-later', sources: [], announces: 'xx', before: 'khgt', names: { en: 'A later basis' }, months: [], predicted: 'not a list' },
  },
};

test('a file that has grown is still read: unknown fields ignored, a calendar it cannot honour dropped alone', () => {
  const read = parseHijriFeed(FUTURE)!;
  assert.deepEqual(Object.keys(read.calendars), ['habous', 'egypt', 'newbasis']);
  const h = read.calendars.habous;
  assert.deepEqual(h.months, [{ year: 1448, month: 7, start: '2026-12-11' }]);
  // a prediction never stands where the month is printed
  assert.deepEqual(h.predicted, [{ year: 1448, month: 8, start: '2027-01-10' }]);
  assert.deepEqual([h.sources, h.announces], [['habous', 'a_source_added_later'], 'ma']);
  assert.deepEqual(read.calendars.egypt.countries, ['EG']);
  // a basis it does not know is not a sighting: its months are never announcements
  assert.deepEqual([read.calendars.newbasis.basis, read.calendars.newbasis.announces, read.calendars.newbasis.predicted], ['calculated', null, []]);
});

test('whose calendar a reader follows: their source first, then their country; whose announcements a calendar gives', () => {
  const read = parseHijriFeed(FUTURE)!;
  assert.equal(hijriCalendarFor(read, { source: 'habous', country: 'EG' }), 'habous');
  assert.equal(hijriCalendarFor(read, { source: 'aladhan', country: 'eg' }), 'egypt');
  assert.equal(hijriCalendarFor(read, { source: 'aladhan', country: 'SE' }), null);
  assert.equal(hijriAnnouncementsOf(read, 'ma').length, 1);
  assert.deepEqual(hijriAnnouncementsOf(read, 'sa'), []);
  // in the file itself: Morocco's months are its announcements; Umm al-Qura's are nobody's
  const now = parseHijriFeed(file)!;
  assert.ok(hijriAnnouncementsOf(now, 'ma').length > 0);
  assert.deepEqual(hijriAnnouncementsOf(now, 'sa'), []);
  assert.equal(hijriCalendarName(read, 'habous', 'sv-SE'), 'Marocko');
  assert.equal(hijriCalendarName(read, 'habous', 'tr'), 'Morocco');
});

test('only a strictly newer file is taken', () => {
  const a = parseHijriFeed({ schema: 1, updated: '2026-12-22', calendars: {} })!;
  const b = parseHijriFeed({ schema: 1, updated: '2026-12-22T15:40:00Z', calendars: {} })!;
  assert.deepEqual([isNewerHijriFeed(b, a), isNewerHijriFeed(a, b), isNewerHijriFeed(a, a), isNewerHijriFeed(a, null)], [true, false, false, true]);
});

// A rule's table from day 0: 30, 29, 30, 29, 30 days.
const RULE = [0, 30, 59, 89, 118, 148];
const lengths = (s: number[]) => s.slice(1).map((d, i) => d - s[i]);
const whole = (s: number[]) => lengths(s).every(l => l === 29 || l === 30);

test('a printed month is laid in exactly, and the predicted months around it move — before it too', () => {
  // month 3 printed a day late: the month before becomes 30 days, nothing is skipped
  assert.deepEqual(settleHijriStarts(RULE, new Map([[3, 90]])), [0, 30, 60, 90, 119, 148]);
  // month 2 printed a day early, where the rule's month before would be 28 days: the one before moves
  const early = settleHijriStarts(RULE, new Map([[2, 58]]));
  assert.equal(early[2], 58);
  assert.ok(whole(early), String(early));
  // two printed months with predicted ones between: both exact, all whole
  const two = settleHijriStarts(RULE, new Map([[1, 31], [4, 119]]));
  assert.deepEqual([two[1], two[4]], [31, 119]);
  assert.ok(whole(two), String(two));
});

test('a prediction is used where nothing is printed, and gives way to what is', () => {
  assert.equal(settleHijriStarts(RULE, new Map(), new Map([[3, 90]]))[3], 90);
  const s = settleHijriStarts(RULE, new Map([[2, 60]]), new Map([[3, 88], [2, 58]]));
  assert.equal(s[2], 60);
  assert.ok(whole(s), String(s)); // 88 would make a month of 28 days: the printed month stands, the prediction bends
});

test('what cannot be a month start is not taken: far from the rule, or not whole months from the printed month before', () => {
  assert.deepEqual(settleHijriStarts(RULE, new Map([[3, 99]])), RULE);
  const s = settleHijriStarts(RULE, new Map([[2, 60], [3, 92]]));
  assert.equal(s[2], 60);
  assert.ok(whole(s), String(s));
  assert.deepEqual(settleHijriStarts(RULE, new Map([[9, 270], [-1, 0]])), RULE);
});

test('the check holds the file to its reader: a claim made twice, an announcer not by sighting, months not whole months apart, a prediction of a printed month', () => {
  const now = Date.parse('2026-12-22');
  const two: HijriFile = {
    schema: 1,
    updated: '2026-12-22',
    calendars: {
      a: { basis: 'sighting', sources: ['habous'], announces: 'ma', before: 'mabims', names: { en: 'A' }, months: [{ year: 1448, month: 4, start: '2026-09-13' }, { year: 1448, month: 7, start: '2026-12-13' }] },
      b: { basis: 'calculated', sources: ['habous'], announces: 'ma', before: 'khgt', names: { en: 'B' }, months: [{ year: 1448, month: 7, start: '2026-12-10' }], predicted: [{ year: 1448, month: 7, start: '2026-12-10' }] },
    },
  };
  const why = hijriProblems(two, now).join('\n');
  assert.match(why, /b: the source habous is already a's/);
  assert.match(why, /b: the authority ma is already a's/);
  assert.match(why, /b: announces, without being a calendar by sighting/);
  assert.match(why, /a: 1448-4 to 1448-7: 91 days for 3 months/);
  assert.match(why, /b: predicted 1448-7: already printed/);
});
