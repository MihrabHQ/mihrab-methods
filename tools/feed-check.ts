/**
 * The live feed, as an installed app reads it, and the published package.
 *
 *   npm run feed-check
 *
 * Reads certification.json and every correction list from the feed
 * (FEED_URL, default the raw files on main) and checks that each:
 * fits its schema, is the list the certification names (dates, entries,
 * SHA-256), and is taken by `fetchLatestCorrections` the way an app built
 * from this checkout would take it; and hijri.json, its shape and its sense
 * (tools/hijri-check.ts). Then compares the version on npm with
 * this checkout's. Exit 1 when the feed is wrong: an app would refuse a
 * list, or fall back to the method alone.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import Ajv2020 from 'ajv/dist/2020.js';
import { AUTHORITIES, fetchLatestCorrections } from '../src/index.js';
import { DEFAULT_FEED_URL } from '../src/core/fetchLatest.js';
import { hijriLines, hijriProblems, type HijriFile } from './hijri-check.js';

const ROOT = path.join(__dirname, '..');
const BASE = (process.env.FEED_URL ?? DEFAULT_FEED_URL).replace(/\/+$/, '');
const read = (f: string) => JSON.parse(fs.readFileSync(path.join(ROOT, f), 'utf8'));
const ajv = new Ajv2020({ allErrors: true });
const certSchema = ajv.compile(read('schemas/certification.schema.json'));
const listSchema = ajv.compile(read('schemas/corrections.schema.json'));
const packsSchema = ajv.compile(read('schemas/packs-index.schema.json'));
const hijriSchema = ajv.compile(read('schemas/hijri.schema.json'));

async function get(url: string): Promise<string> {
  for (let attempt = 1; ; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'cache-control': 'no-cache' } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (e) {
      if (attempt >= 3) throw new Error(`${url}: ${(e as Error).message}`);
      await new Promise(r => setTimeout(r, 3000 * attempt));
    }
  }
}

/** The text at a URL, or null where there is none (404). */
async function getOrNull(url: string): Promise<string | null> {
  const res = await fetch(url, { headers: { 'cache-control': 'no-cache' } });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.text();
}

async function main(): Promise<number> {
  const rows: string[] = [];
  const problems: string[] = [];
  const cert = JSON.parse(await get(`${BASE}/certification.json`));
  if (!certSchema(cert)) problems.push(`certification.json does not fit its schema: ${ajv.errorsText(certSchema.errors)}`);

  for (const a of AUTHORITIES) {
    const entry = cert[a];
    const issues: string[] = [];
    let line = '';
    if (!entry) issues.push('no entry in certification.json');
    else {
      if (!entry.certified) issues.push('not certified: apps fall back to the method alone');
      const named = entry.corrections;
      const text = await get(`${BASE}/data/corrections/${a}.json`);
      const list = JSON.parse(text);
      if (!listSchema(list)) issues.push(`the list does not fit its schema: ${ajv.errorsText(listSchema.errors)}`);
      const entries = Object.values(list.points as Record<string, string[]>).reduce((n, e) => n + e.length, 0);
      if (named) {
        if (named.from !== list.from || named.to !== list.to || named.entries !== entries) {
          issues.push(`the list (${list.from} → ${list.to}, ${entries}) is not the one certified (${named.from} → ${named.to}, ${named.entries})`);
        }
        const hash = createHash('sha256').update(text, 'utf8').digest('hex');
        if (named.sha256 && named.sha256.toLowerCase() !== hash) issues.push('SHA-256 differs from the certification');
      } else issues.push('the certification names no correction list');
      // What an app built from this checkout does with the feed.
      const taken = await fetchLatestCorrections({ authority: a, baseUrl: BASE, apply: false });
      if (taken.status !== 'current' && taken.status !== 'updated') {
        issues.push(`an app would get "${taken.status}"${'reason' in taken ? `: ${taken.reason}` : ''}`);
      }
      line = `revision ${entry.revision} · certified through ${entry.corrections?.to ?? '—'} · ${entries} corrections · app: ${taken.status}`;
    }
    rows.push(`| ${issues.length ? '❌' : '✅'} | ${a} | ${line} | ${issues.join('; ')} |`);
    problems.push(...issues.map(i => `${a}: ${i}`));
  }

  // The method packs (docs/packs.md): an app takes a pack only by a signed index whose hashes hold.
  let packsLine: string;
  try {
    const indexText = await getOrNull(`${BASE}/packs/index.json`);
    if (indexText === null) packsLine = 'method packs: none published yet';
    else {
      const { checkIndex } = (await import('../scripts/packs-sign.mjs' as string)) as { checkIndex(b: Buffer, sig: unknown, keys: unknown[]): string | null };
      const index = JSON.parse(indexText) as { serial: number; packs: Record<string, { revision: number; pack: string; sha256: string; vectors: string; vectorsSha256: string }> };
      const issues: string[] = [];
      if (!packsSchema(index)) issues.push(`packs/index.json does not fit its schema: ${ajv.errorsText(packsSchema.errors)}`);
      for (const [a, e] of Object.entries(index.packs)) {
        const sha = async (f: string) => createHash('sha256').update((await get(`${BASE}/packs/${f}`)), 'utf8').digest('hex');
        if ((await sha(e.pack)) !== e.sha256) issues.push(`packs/${e.pack} is not the file the index names`);
        if ((await sha(e.vectors)) !== e.vectorsSha256) issues.push(`packs/${e.vectors} is not the file the index names`);
        const certified = cert[a]?.revision;
        // A pack ahead of the certification would be taken with no list for its revision.
        if (certified !== undefined && certified !== e.revision) issues.push(`the pack of ${a} is revision ${e.revision}, the certification revision ${certified}`);
      }
      const keys = (JSON.parse((await getOrNull(`${BASE}/packs/keys.json`)) ?? '{"keys":[]}') as { keys: unknown[] }).keys;
      const sigText = await getOrNull(`${BASE}/packs/index.sig.json`);
      const sig = sigText ? (JSON.parse(sigText) as { serial: number }) : null;
      const why = sig ? checkIndex(Buffer.from(indexText, 'utf8'), sig, keys) : 'not signed';
      // An index newer than its signature waits for the maintainer's approval: apps keep the packs they have.
      const waiting = !sig || sig.serial < index.serial;
      if (why && !waiting) issues.push(`packs/index.json: ${why}`);
      packsLine = `method packs: serial ${index.serial}, ${Object.keys(index.packs).length} packs · ${why ? (waiting ? `waiting to be signed (${why}); apps keep what they have` : `✗ ${why}`) : 'signed'}`;
      problems.push(...issues);
    }
  } catch (e) {
    packsLine = `method packs: could not be read: ${(e as Error).message}`;
    problems.push(packsLine);
  }

  // The authorities' Hijri calendars (hijri.json): its shape, and its sense
  // (tools/hijri-check.ts) — a month the moon rules out, a sighting named
  // before its evening, or a calendar the reader apps carry (src/hijri.ts)
  // would drop must not stay on main, whoever wrote it.
  let hijriText: string[];
  try {
    const hijri = JSON.parse(await get(`${BASE}/hijri.json`)) as HijriFile;
    const issues = hijriSchema(hijri) ? hijriProblems(hijri, Date.now()) : [`does not fit its schema: ${ajv.errorsText(hijriSchema.errors)}`];
    problems.push(...issues.map(i => `hijri.json: ${i}`));
    hijriText = [`Hijri calendars (updated ${hijri.updated})${issues.length ? ' · ✗' : ''}`, '', ...(hijriSchema(hijri) ? hijriLines(hijri).map(l => `- ${l}`) : [])];
  } catch (e) {
    hijriText = [`Hijri calendars: could not be read: ${(e as Error).message}`];
    problems.push(hijriText[0]);
  }

  // The package: what `npm install mihrab-methods` gives, against this checkout.
  const local = read('package.json').version as string;
  let npmLine: string;
  try {
    const latest = JSON.parse(await get('https://registry.npmjs.org/mihrab-methods'))['dist-tags'].latest as string;
    npmLine = latest === local ? `npm latest is ${latest}, as on main` : `npm latest is ${latest}; main says ${local} (not yet published)`;
  } catch (e) {
    npmLine = `could not read npm: ${(e as Error).message}`;
    problems.push(npmLine);
  }

  const text = [
    '## The live feed',
    '',
    `${BASE}`,
    '',
    '| | Authority | | |',
    '|---|---|---|---|',
    ...rows,
    '',
    npmLine,
    '',
    packsLine,
    '',
    ...hijriText,
    '',
  ].join('\n');
  console.log(text);
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, text + '\n');
  if (problems.length) {
    console.error(problems.map(p => `✗ ${p}`).join('\n'));
    return 1;
  }
  return 0;
}

main().then(
  code => process.exit(code),
  e => {
    console.error((e as Error).message);
    process.exit(1);
  },
);
