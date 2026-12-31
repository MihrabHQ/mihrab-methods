/** What a release made only of data says it was made of (scripts/data-changes.mjs). */
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { test } from 'node:test';

type Mod = {
  dataChanges(b: (p: string) => string | undefined, a: (p: string) => string | undefined, paths: Iterable<string>): string[];
};
const load = () => import(pathToFileURL(path.join(__dirname, '..', 'scripts', 'data-changes.mjs')).href) as Promise<Mod>;

const cert = (revision: number) => JSON.stringify({ egypt: { revision }, mjc: { revision: 1 } });
const list = (points: Record<string, string[]>, to: string) => JSON.stringify({ from: '2026-01-01', to, points });
const hijri = (months: { year: number; month: number; start: string }[]) => JSON.stringify({ calendars: { jakim: { names: { en: 'Malaysia — JAKIM' }, months } } });

test('lists, revisions and Hijri months are said by name', async () => {
  const { dataChanges } = await load();
  const before: Record<string, string> = {
    'certification.json': cert(1),
    'data/corrections/egypt.json': list({ a: ['2026-01-01 fajr +1', '2026-01-02 asr -1'] }, '2026-12-31'),
    'data/corrections/mjc.json': list({ a: ['2026-10-01 asr -1'] }, '2026-12-31'),
    'hijri.json': hijri([{ year: 1448, month: 7, start: '2026-12-11' }]),
  };
  const after: Record<string, string> = {
    'certification.json': cert(2),
    'data/corrections/egypt.json': list({ a: ['2026-01-01 fajr +1', '2027-01-02 asr -1'], b: ['2027-01-03 isha +1'] }, '2027-12-31'),
    'data/corrections/mjc.json': before['data/corrections/mjc.json'],
    'hijri.json': hijri([{ year: 1448, month: 7, start: '2026-12-12' }, { year: 1448, month: 12, start: '2027-05-08' }, { year: 1449, month: 1, start: '2027-06-06' }]),
  };
  assert.deepEqual(dataChanges(p => before[p], p => after[p], Object.keys(after)), [
    'Egypt: revision 1 → 2',
    'Egypt: 2 corrections added, 1 taken out, the list now covers 1 Jan 2026 to 31 Dec 2027',
    'Hijri months, Malaysia — JAKIM: 2 months added, 12/1448 (from 8 May 2027) to 1/1449, month 7/1448 moved from 11 Dec 2026 to 12 Dec 2026',
  ]);
  assert.deepEqual(dataChanges(p => after[p], p => after[p], Object.keys(after)), []);
});
