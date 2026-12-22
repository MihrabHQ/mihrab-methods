/** The published files fit the schemas they are published with. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import Ajv2020 from 'ajv/dist/2020.js';
import { AUTHORITIES } from '../src/index.js';

const ROOT = path.join(__dirname, '..');
const read = (f: string) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const ajv = new Ajv2020({ allErrors: true });

test('certification.json fits schemas/certification.schema.json', () => {
  const validate = ajv.compile(read('schemas/certification.schema.json'));
  assert.ok(validate(read('certification.json')), JSON.stringify(validate.errors, null, 1));
});

test('every correction list fits schemas/corrections.schema.json', () => {
  const validate = ajv.compile(read('schemas/corrections.schema.json'));
  for (const a of AUTHORITIES) assert.ok(validate(read(`data/corrections/${a}.json`)), `${a}: ${JSON.stringify(validate.errors, null, 1)}`);
  assert.ok(!validate({ from: '2026-01-01', to: '2026-02-01', points: { '1.0,2.0': ['2026-01-01 fajr +2'] } }));
});

test('hijri.json fits schemas/hijri.schema.json, and every calendar shows whole', () => {
  const validate = ajv.compile(read('schemas/hijri.schema.json'));
  const file = read('hijri.json') as { calendars: Record<string, unknown> };
  assert.ok(validate(file), JSON.stringify(validate.errors, null, 1));
  const DAY = 86_400_000;
  const ms = (s: string) => Date.parse(`${s}T00:00:00Z`);
  for (const [id, c] of Object.entries(file.calendars as unknown as Record<string, { names: Record<string, string>; months: { year: number; month: number; start: string }[] }>)) {
    // a name in every language the app is in
    for (const l of ['en', 'sv', 'ar', 'bn', 'ur', 'hi', 'fr', 'es', 'de', 'tr', 'id', 'ru', 'zh']) assert.ok(c.names[l], `${id}: no ${l} name`);
    const seen = new Set<number>();
    const months = [...c.months].sort((a, b) => a.year - b.year || a.month - b.month);
    for (const [i, m] of months.entries()) {
      assert.equal(new Date(ms(m.start)).toISOString().slice(0, 10), m.start, `${id}: ${m.start} is not a day`);
      assert.ok(!seen.has(m.year * 100 + m.month), `${id}: ${m.year}-${m.month} twice`);
      seen.add(m.year * 100 + m.month);
      const next = months[i + 1];
      if (next && (next.year - m.year) * 12 + (next.month - m.month) === 1) {
        const len = (ms(next.start) - ms(m.start)) / DAY;
        assert.ok(len === 29 || len === 30, `${id}: ${m.year}-${m.month} is ${len} days long`);
      }
    }
  }
  // the shape is a contract: a calendar without its months is refused
  assert.ok(!validate({ schema: 1, updated: '2026-12-22', calendars: { x1: { sources: [], before: 'mabims', names: { en: 'X' } } } }));
});
