/**
 * Checks every method against its authority's tables and writes
 * certification.json: a method is certified only when every time of every
 * table it is checked against is on the printed minute (0 off). Sweden is
 * checked against Islamiska Förbundet's timetables and, when present,
 * Diyanet's own.
 *
 *   npm run certify                    # every method
 *   npm run certify -- morocco         # some: the others keep their entries
 *
 * With authorities named, only their entries are checked and rewritten; the
 * rest of the record stays as it is. That is how a scheduled check that
 * finds a method still on every printed minute moves its date forward
 * without checking every other table again. Each check's figures are
 * printed as `npm run verify` prints them.
 *
 * Needs the reference timetables (MIHRAB_TABLES); it refuses to run
 * without them rather than write a certification of nothing. Each entry
 * names the correction list it certifies (its dates and size): apps read
 * this file to tell their users when a newer list is out, or when an
 * authority's newest tables are not yet certified.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { AUTHORITIES, type Authority, type Certification, type CheckRecord } from '../src/core/types.js';
import { METHOD_REVISION } from '../src/methods/revisions.js';
import { APART, placesOf } from '../src/index.js';
import { checkAuthority, report, TABLES, type CheckRun, type Result } from './verify.js';
import { checkExtra, extraFile } from './extra.js';
import { EXTRA_COLUMNS } from '../src/core/compute.js';

const FILE = path.join(__dirname, '..', 'certification.json');

/** The correction list's dates and size (`data/corrections/<authority>.json`, or a named file). */
function correctionsOf(a: Authority, file?: string): Certification['corrections'] {
  const f = file ?? path.join(__dirname, '..', 'data', 'corrections', `${a}.json`);
  if (!fs.existsSync(f)) return undefined;
  const text = fs.readFileSync(f, 'utf8');
  const list = JSON.parse(text) as { from: string; to: string; points: Record<string, string[]> };
  // The hash is of the file as published, so an app can check what it downloads (`fetchLatestCorrections`).
  return { from: list.from, to: list.to, entries: Object.values(list.points).reduce((n, e) => n + e.length, 0), sha256: createHash('sha256').update(text).digest('hex') };
}

/** The places and days set aside in the span checked, by name. */
function apartIn(a: Authority, r: Result) {
  const name = new Map(placesOf(a).map(p => [p.key, p.name]));
  return (APART[a] ?? []).filter(x => x.from <= r.to && x.to >= r.from).map(x => ({ name: name.get(x.key)!, from: x.from, to: x.to, why: x.why }));
}

function record(a: Authority, r: Result): CheckRecord {
  return {
    tables: r.name,
    places: r.places,
    times: r.times,
    off: r.times - r.exact,
    offWithoutCorrections: r.times - r.exactAlone,
    from: r.from,
    to: r.to,
    ...(r.misplaced.length || r.sourceFaults || r.copiedRows || r.apart
      ? { setAside: { misplaced: r.misplaced, sourceFaults: r.sourceFaults, copiedRows: r.copiedRows, ...(r.apart ? { apart: { rows: r.apart, places: apartIn(a, r) } } : {}) } }
      : {}),
  };
}

// The runs named on the command line, as authorities ('diyanet-sweden' is part of Diyanet's entry).
const asked = process.argv.slice(2).filter(a => !a.startsWith('--')).map(a => (a === 'diyanet-sweden' ? 'diyanet' : a));
for (const a of asked) {
  if (!(AUTHORITIES as readonly string[]).includes(a)) {
    console.error(`Unknown authority: ${a}. Nothing written.`);
    process.exit(2);
  }
}
const only = asked.length ? new Set(asked) : null;
const previous: Record<string, Certification> =
  only && fs.existsSync(FILE) ? (JSON.parse(fs.readFileSync(FILE, 'utf8')) as Record<string, Certification>) : {};

const out: Record<string, Certification> = {};
const checkedAt = new Date().toISOString().slice(0, 10);
for (const a of AUTHORITIES as readonly Authority[]) {
  if (only && !only.has(a)) {
    if (!previous[a]) {
      console.error(`certification.json has no entry for ${a} to keep — run \`npm run certify\` for every method. Nothing written.`);
      process.exit(1);
    }
    out[a] = previous[a];
    continue;
  }
  const runs: CheckRun[] = a === 'diyanet' ? ['diyanet', 'diyanet-sweden'] : [a];
  const checks: CheckRecord[] = [];
  for (const run of runs) {
    const r = checkAuthority(run);
    if (!r || !r.times) {
      console.error(`No tables for ${run} under ${TABLES} — set MIHRAB_TABLES. Nothing written.`);
      process.exit(1);
    }
    console.log(report(r).join('\n'));
    checks.push(record(a, r));
  }
  const certified = checks.length > 0 && checks.every(c => c.times > 0 && c.off === 0);
  // `places`: how many places the library offers for the authority — what an app can show, beside what was checked.
  out[a] = { certified, checkedAt, places: placesOf(a).length, checks, corrections: correctionsOf(a), revision: METHOD_REVISION[a] };
  // the columns printed beside the six, with their own list (tools/extra.ts), where there are tables for them
  const columns = EXTRA_COLUMNS[a];
  const extra = columns ? checkExtra(a, `${checks[0].tables} — ${columns.join(', ')}`) : null;
  if (extra) {
    const ok = extra.times > 0 && extra.off === 0;
    out[a].extra = { certified: ok, columns: [...columns!], checks: [extra], corrections: correctionsOf(a, extraFile(a))! };
    console.log(`${ok ? 'CERTIFIED  ' : 'uncertified'} ${a} extra (${columns!.join(', ')}) — ${extra.off} of ${extra.times} off (${extra.offWithoutCorrections} without the list)`);
  }
  // what the released app computes with (scripts/app-release.mjs) is not this check's to lose
  if (previous[a]?.app) out[a].app = previous[a].app;
  const summary = checks.map(c => `${c.tables}: ${c.off} of ${c.times} off`).join('; ');
  console.log(`${certified ? 'CERTIFIED  ' : 'uncertified'} ${a} — ${summary}`);
}
fs.writeFileSync(FILE, JSON.stringify(out, null, 2) + '\n');
console.log(`\nWritten ${path.relative(process.cwd(), FILE)}`);
