/**
 * The method packs (src/pack.ts, tools/packs.ts, docs/packs.md): each is
 * what the source builds, runs with nothing of the program around it, and
 * gives the library's own answers; and the index is trusted by its
 * signature alone.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';
import { createHash, generateKeyPairSync } from 'node:crypto';
import Ajv2020 from 'ajv/dist/2020.js';
import { AUTHORITIES, METHOD_REVISION, candidateInstants, placesOf, type Authority, type Place } from '../src/index.js';
import { EXTRA_COLUMNS, REPEATS, REPEATS_BY_MONTH_DAY, asrFor, extraInstants } from '../src/core/compute.js';
import { placeClockAt } from '../src/core/clock.js';
import type { MethodPack } from '../src/pack.js';
import type { PackCase, PackIndex } from '../tools/packs.js';

const ROOT = path.join(__dirname, '..');
const read = (f: string) => fs.readFileSync(path.join(ROOT, 'packs', f), 'utf8');
const index: PackIndex = JSON.parse(read('index.json'));
const sha256 = (s: string | Buffer) => createHash('sha256').update(s).digest('hex');

/**
 * A pack as an app loads it, but with NOTHING around it: a fresh context has
 * the language's own objects (Math, Date, Intl, JSON, Map) and none of a
 * program's — no console, no fetch, no timers, no process, no require. A
 * pack that reached for one would throw here.
 */
const loaded = new Map<string, MethodPack>();
function load(a: Authority): MethodPack {
  let p = loaded.get(a);
  if (!p) {
    const context = vm.createContext(Object.create(null));
    p = vm.runInContext(`${read(index.packs[a].pack)}\n${index.global}.default;`, context) as MethodPack;
    loaded.set(a, p);
  }
  return p;
}
const six = (t: { fajr: Date; sunrise: Date; dhuhr: Date; asr: Date; maghrib: Date; isha: Date }) => [t.fajr, t.sunrise, t.dhuhr, t.asr, t.maghrib, t.isha].map(d => d.getTime());

test('the packs are what the source builds, and the index names every authority at its revision', () => {
  execFileSync(path.join(ROOT, 'node_modules', '.bin', 'tsx'), ['tools/packs.ts', '--check'], { cwd: ROOT, stdio: 'pipe' });
  assert.deepEqual(Object.keys(index.packs), [...AUTHORITIES]);
  for (const a of AUTHORITIES) {
    const e = index.packs[a];
    assert.equal(e.revision, METHOD_REVISION[a], a);
    assert.equal(e.pack, `${a}/r${e.revision}.js`);
    assert.equal(sha256(read(e.pack)), e.sha256, `${a}: the pack is not the one the index names`);
    assert.equal(Buffer.byteLength(read(e.pack)), e.bytes);
    assert.equal(sha256(read(e.vectors)), e.vectorsSha256, `${a}: the vectors are not the ones the index names`);
    // one revision's files a folder: nothing of an earlier one is left to be taken for it
    assert.deepEqual(fs.readdirSync(path.join(ROOT, 'packs', a)).sort(), [`r${e.revision}.js`, `r${e.revision}.vectors.json`]);
  }
});

test('the index fits its schema', () => {
  const validate = new Ajv2020({ allErrors: true }).compile(JSON.parse(fs.readFileSync(path.join(ROOT, 'schemas', 'packs-index.schema.json'), 'utf8')));
  assert.ok(validate(index), JSON.stringify(validate.errors, null, 1));
  assert.ok(!validate({ ...index, serial: 0 }));
});

test('a pack carries its own method and places, and no correction list, certification or other method', () => {
  for (const a of AUTHORITIES) {
    const p = load(a);
    assert.equal(p.v, 1);
    assert.equal(p.authority, a);
    assert.equal(p.revision, METHOD_REVISION[a]);
    assert.deepEqual(JSON.parse(JSON.stringify(p.places)), JSON.parse(JSON.stringify(placesOf(a))), `${a}: the places`);
    const js = read(index.packs[a].pack);
    assert.ok(!/certifiedFrom|certifiedUntil|offWithoutCorrections/.test(js), `${a}: a certification record is in the pack`);
    // a correction entry is "<date> <prayer> ±1"
    assert.ok(!/\\?"\d{4}-\d{2}-\d{2} (fajr|sunrise|dhuhr|asr|maghrib|isha) [+-]1\\?"/.test(js), `${a}: a correction list is in the pack`);
    // its own revision and no other's: one method's new revision must change one pack
    assert.deepEqual(js.match(/METHOD_REVISION = \{[^}]*\}/g), [`METHOD_REVISION = { "${a}": ${METHOD_REVISION[a]} }`], `${a}: the revisions in the pack`);
  }
  // Tatarstan's pack has none of Norway's or Diyanet's code, and is a fraction of the whole library.
  const tatarstan = read(index.packs.tatarstan.pack);
  assert.ok(!tatarstan.includes('src/methods/norway.ts') && !tatarstan.includes('src/methods/sweden.ts'));
  assert.ok(tatarstan.includes('src/methods/tatarstan.ts') && tatarstan.includes('src/methods/morocco.ts'));
});

test('every pack gives its vectors, and the vectors are the library’s answers today', () => {
  let cases = 0;
  for (const a of AUTHORITIES) {
    const p = load(a);
    const v = JSON.parse(read(index.packs[a].vectors)) as { authority: string; revision: number; cases: PackCase[] };
    assert.equal(v.authority, a);
    assert.equal(v.revision, METHOD_REVISION[a]);
    assert.equal(v.cases.length, index.packs[a].cases);
    const byKey = new Map(placesOf(a).map(pl => [pl.key, pl]));
    const packByKey = new Map(p.places.map(pl => [pl.key, pl]));
    for (const c of v.cases) {
      const [y, m, d] = c.date;
      const lib = candidateInstants(byKey.get(c.key)!, y, m, d, 1, { corrections: false, asr: c.asr });
      const got = p.instants(packByKey.get(c.key)!, y, m, d, c.asr);
      const at = `${a} ${c.key} ${y}-${m + 1}-${d} ${c.asr}`;
      assert.deepEqual(lib ? six(lib) : null, c.times, `${at}: the vectors are not the library's`);
      assert.deepEqual(got ? Object.values(got.times) : null, c.times, `${at}: the pack`);
      if (got) assert.equal(got.printedAsr, c.printedAsr, at);
      cases++;
    }
    assert.ok(v.cases.some(c => c.times), `${a}: no case with times`);
  }
  assert.ok(cases > 8000);
});

test('a pack is the library at every place, on days the vectors do not have', () => {
  // A wider net than the vectors: every place of every list (every 40th of the long ones), nine days.
  const days: [number, number, number][] = [[2026, 2, 29], [2026, 4, 9], [2026, 5, 21], [2026, 7, 8], [2026, 9, 25], [2026, 11, 21], [2027, 4, 9], [2027, 9, 31], [2029, 0, 20]];
  for (const a of AUTHORITIES) {
    const p = load(a);
    const mine = placesOf(a);
    const step = mine.length > 400 ? 40 : 1;
    for (let i = 0; i < mine.length; i += step) {
      const place: Place = mine[i];
      for (const [y, m, d] of days) {
        for (const asr of ['printed', 'hanafi'] as const) {
          const lib = candidateInstants(place, y, m, d, 1, { corrections: false, asr });
          const got = p.instants(p.places[i], y, m, d, asr);
          assert.deepEqual(got ? Object.values(got.times) : null, lib ? six(lib) : null, `${a} ${place.key} ${y}-${m + 1}-${d} ${asr}`);
          if (got) assert.equal(got.printedAsr, asrFor(a, 1, asr).printed);
        }
        assert.equal(p.clock(p.places[i], y, m, d), placeClockAt(place, y, m, d), `${a} ${place.key}: the clock`);
        const extra = extraInstants(place, y, m, d, { corrections: false });
        // through JSON: an object made in the pack's context is not one of this context's
        assert.deepEqual(JSON.parse(JSON.stringify(p.extra(p.places[i], y, m, d))), extra ? Object.fromEntries(Object.entries(extra).map(([k, v]) => [k, v!.getTime()])) : null);
      }
    }
  }
  // Iran's pack has its sunset and midnight; one without extra columns says so.
  assert.ok(load('tehran').extra(load('tehran').places[0], 2026, 5, 21)?.sunset);
  assert.equal(load('morocco').extra(load('morocco').places[0], 2026, 5, 21), null);
});

test('a pack with its lists, applied as docs/packs.md says an app does, is the library’s certified answer', () => {
  // What an app has: the pack, and the two files of data/corrections. Nothing of the library.
  type List = { from: string; to: string; points: Record<string, string[]> };
  const file = (name: string): List | null => {
    const f = path.join(ROOT, 'data', 'corrections', `${name}.json`);
    return fs.existsSync(f) ? (JSON.parse(fs.readFileSync(f, 'utf8')) as List) : null;
  };
  const dateKey = (y: number, m: number, d: number) => `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  /** The date a list holds a day under: the pack's `repeats`, outside the list's own span. */
  const listDate = (p: MethodPack, list: List, y: number, m: number, d: number): string => {
    const date = dateKey(y, m, d);
    if (!p.repeats || (date >= list.from && date <= list.to)) return date;
    if (p.repeats.byMonthDay) return `${String(p.repeats.year).padStart(4, '0')}${date.slice(4)}`;
    const at = new Date(Date.UTC(y, m, d) + (Date.UTC(p.repeats.year, 0, 1) - Date.UTC(y, 0, 1)));
    return dateKey(at.getUTCFullYear(), at.getUTCMonth(), at.getUTCDate());
  };
  const step = (list: List | null, p: MethodPack, place: Place, y: number, m: number, d: number, key: string): number => {
    if (!list) return 0;
    const want = `${listDate(p, list, y, m, d)} ${key} `;
    const e = list.points[`${place.lat.toFixed(3)},${place.lon.toFixed(3)}`]?.find(x => x.startsWith(want));
    return e ? Number(e.slice(want.length)) : 0;
  };
  // What each says, and that only the ones with such a table or column say it.
  for (const a of AUTHORITIES) {
    const p = load(a);
    assert.deepEqual(p.repeats ? { ...p.repeats } : undefined, REPEATS[a] === undefined ? undefined : { year: REPEATS[a], byMonthDay: REPEATS_BY_MONTH_DAY.has(a) }, `${a}: repeats`);
    assert.deepEqual(p.extraColumns ? [...p.extraColumns] : undefined, EXTRA_COLUMNS[a] ? [...EXTRA_COLUMNS[a]!] : undefined, `${a}: extraColumns`);
    assert.equal(!!p.extraColumns, file(`${a}.extra`) !== null, `${a}: a second list where the pack names extra columns, and only there`);
  }
  // Every 5th day of four years — inside every list's span, past it, and a leap year — at places through each list.
  const days: [number, number, number][] = [];
  for (let t = Date.UTC(2026, 0, 1); t <= Date.UTC(2029, 11, 31); t += 5 * 86_400_000) days.push([new Date(t).getUTCFullYear(), new Date(t).getUTCMonth(), new Date(t).getUTCDate()]);
  days.push([2028, 1, 29], [2032, 1, 29], [2028, 2, 1]);
  let moved = 0;
  for (const a of AUTHORITIES) {
    const p = load(a);
    const main = file(a);
    const second = file(`${a}.extra`);
    const mine = placesOf(a);
    const n = REPEATS[a] !== undefined || EXTRA_COLUMNS[a] ? Math.max(1, Math.floor(mine.length / 12)) : Math.max(1, Math.floor(mine.length / 3));
    for (let i = 0; i < mine.length; i += n) {
      const place = mine[i];
      for (const [y, m, d] of days) {
        for (const asr of ['printed', 'shafii', 'hanafi'] as const) {
          const lib = candidateInstants(place, y, m, d, 1, { asr });
          const got = p.instants(p.places[i], y, m, d, asr);
          if (!lib || !got) {
            assert.equal(got, null);
            assert.equal(lib, null);
            continue;
          }
          const t = got.times;
          const s = (k: string) => step(main, p, place, y, m, d, k);
          const asrStep = got.printedAsr ? s('asr') : p.extraColumns?.includes('asr') ? step(second, p, place, y, m, d, 'asr') : 0;
          const mine6 = [t.fajr + s('fajr') * 60_000, t.sunrise + s('sunrise') * 60_000, t.dhuhr + s('dhuhr') * 60_000, t.asr + asrStep * 60_000, t.maghrib + s('maghrib') * 60_000, t.isha + s('isha') * 60_000];
          if (mine6.some((x, j) => x !== Object.values(t)[j])) moved += 1;
          assert.deepEqual(mine6, six(lib), `${a} ${place.key} ${dateKey(y, m, d)} ${asr}`);
        }
      }
    }
  }
  assert.ok(moved > 1000, `the lists moved something (${moved})`);
});

test('a pack cannot be changed from outside, and changing what it returns does not change it', () => {
  const p = load('tatarstan');
  const place = p.places[0];
  assert.throws(() => {
    'use strict';
    (place as { lat: number }).lat = 0;
  });
  const first = p.instants(place, 2026, 5, 21)!;
  first.times.fajr = 0;
  assert.notEqual(p.instants(place, 2026, 5, 21)!.times.fajr, 0);
});

test('the index is trusted by its signature: any change to it, the wrong key, a revoked key, another serial', async () => {
  const { signIndex, checkIndex, rawPublic, keyId, privateFrom } = await import('../scripts/packs-sign.mjs' as string);
  const mine = generateKeyPairSync('ed25519');
  const other = generateKeyPairSync('ed25519');
  const raw = rawPublic(mine.publicKey);
  const keys = [{ id: keyId(raw), alg: 'ed25519', publicKey: raw, status: 'active' }];
  const bytes = Buffer.from(read('index.json'));
  const sig = signIndex(bytes, mine.privateKey);
  assert.equal(sig.serial, index.serial);
  assert.equal(checkIndex(bytes, sig, keys), null);
  // one byte of the index
  const moved = Buffer.from(bytes);
  moved[moved.length - 3] ^= 1;
  assert.match(checkIndex(moved, sig, keys), /not the one that was signed/);
  // a pack's hash swapped, hash and all re-declared, without the key
  const forged = Buffer.from(read('index.json').replace(index.packs.tatarstan.sha256, 'f'.repeat(64)));
  assert.match(checkIndex(forged, { ...sig, sha256: sha256(forged) }, keys), /signature does not hold/);
  // another key, even one that signs well
  assert.match(checkIndex(bytes, signIndex(bytes, other.privateKey), keys), /not trusted/);
  // a key listed under another's id
  assert.match(checkIndex(bytes, signIndex(bytes, other.privateKey), [{ ...keys[0], id: keyId(rawPublic(other.publicKey)) }]), /not the key its id names/);
  // the key revoked
  assert.match(checkIndex(bytes, sig, [{ ...keys[0], status: 'revoked' }]), /not trusted/);
  // a signature file of an older index put beside a newer one
  assert.match(checkIndex(bytes, { ...sig, serial: sig.serial + 1 }, keys), /serial/);
  assert.match(checkIndex(bytes, { ...sig, alg: 'none' }, keys), /not a signature/);
  assert.match(checkIndex(bytes, null, keys), /not a signature/);
  // the key as the environment holds it: the PEM, or its base64
  const pem = mine.privateKey.export({ format: 'pem', type: 'pkcs8' }) as string;
  assert.equal(checkIndex(bytes, signIndex(bytes, privateFrom(pem)), keys), null);
  assert.equal(checkIndex(bytes, signIndex(bytes, privateFrom(Buffer.from(pem).toString('base64'))), keys), null);
  assert.throws(() => privateFrom(generateKeyPairSync('rsa', { modulusLength: 2048 }).privateKey.export({ format: 'pem', type: 'pkcs8' }) as string), /Ed25519/);
});

test('what is published is signed, or says plainly that it is not yet', async () => {
  const { checkIndex } = await import('../scripts/packs-sign.mjs' as string);
  const keys = JSON.parse(read('keys.json')).keys as { id: string; alg: string; publicKey: string }[];
  const { keyId } = await import('../scripts/packs-sign.mjs' as string);
  for (const k of keys) assert.equal(keyId(k.publicKey), k.id, 'a key in packs/keys.json is not the key its id names');
  const sigFile = path.join(ROOT, 'packs', 'index.sig.json');
  // Not signed yet (the first index, before the workflow has run on main): an app takes no pack.
  if (!fs.existsSync(sigFile)) return;
  // A signature must be by a key the file lists: two, the one that signs and the spare.
  assert.equal(keys.length, 2);
  const sig = JSON.parse(fs.readFileSync(sigFile, 'utf8'));
  const why = checkIndex(Buffer.from(read('index.json')), sig, keys);
  // An index changed on a branch waits for main's signature: the one beside it is then an older serial's, and says so.
  if (why) assert.ok(sig.serial < index.serial, `packs/index.sig.json does not hold for packs/index.json: ${why}`);
});

test('the workflow signs on main only, in the environment that holds the key, after the build is checked', () => {
  const wf = fs.readFileSync(path.join(ROOT, '.github', 'workflows', 'packs.yml'), 'utf8');
  assert.match(wf, /environment: method-packs/);
  assert.match(wf, /if: github\.ref == 'refs\/heads\/main'/);
  assert.match(wf, /needs: \[?check\]?/);
  assert.match(wf, /tools\/packs\.ts --check/);
  // the key is named in the signing job's one step and nowhere else
  assert.equal(wf.match(/METHOD_PACKS_SIGNING_KEY/g)?.length, 2); // the step's name for it, and its value
  assert.equal(wf.match(/secrets\.METHOD_PACKS_SIGNING_KEY/g)?.length, 1);
  assert.match(wf, /METHOD_PACKS_SIGNING_KEY: \$\{\{ secrets\.METHOD_PACKS_SIGNING_KEY \}\}/);
  // the job that holds the key names no other secret, cannot write, and runs nothing but GitHub's own pinned actions
  const sign = wf.slice(wf.indexOf('\n  sign:\n'), wf.indexOf('\n  publish:\n'));
  assert.equal(sign.match(/secrets\./g)?.length, 1);
  assert.match(sign, /permissions:\n      contents: read\n/);
  assert.ok(!/contents: write/.test(sign));
  for (const [, action] of sign.matchAll(/uses: (\S+)/g)) assert.match(action, /^actions\/[a-z-]+@[0-9a-f]{40}$/, action);
  // the job that pushes the signature is given the app's key and never the pack key
  const publish = wf.slice(wf.indexOf('\n  publish:\n'));
  assert.ok(!/environment:/.test(publish) && !/METHOD_PACKS_SIGNING_KEY/.test(publish));
  assert.deepEqual([...new Set(publish.match(/secrets\.[A-Z_]+/g))], ['secrets.MIHRAB_APP_PRIVATE_KEY']);
  // and those two are every secret the workflow names
  assert.deepEqual([...new Set(wf.match(/secrets\.[A-Z_]+/g))].sort(), ['secrets.METHOD_PACKS_SIGNING_KEY', 'secrets.MIHRAB_APP_PRIVATE_KEY']);
  assert.ok(!/pull_request/.test(wf), 'a pull request must not reach the signing job');
});
