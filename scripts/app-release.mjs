#!/usr/bin/env node
/**
 * Which revision the released Mihrab app computes each authority with, written beside each
 * entry of certification.json as `app`: { version, revision }.
 *
 *   node scripts/app-release.mjs            # says what would change
 *   node scripts/app-release.mjs --write
 *
 * An installed app that meets a newer revision than its own may tell its reader to update only
 * where an update brings it: between a revision going live and the app's next release there is
 * nothing to update to (Kazakhstan's 2 and Cape Town's 3, 1 January 2027, against 3.1.0).
 *
 * The release counts once it has been out for two days, about what the stores take to have it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const APP = 'MihrabHQ/Mihrab';
export const OUT_FOR_MS = 48 * 60 * 60 * 1000;

/** The revisions in the app's methodRevisions.ts. */
export function revisionsIn(text) {
  const body = /METHOD_REVISION[^{]*\{([\s\S]*?)\n\}/.exec(text)?.[1];
  if (!body) throw new Error('METHOD_REVISION was not found in the app’s methodRevisions.ts');
  return Object.fromEntries([...body.matchAll(/^\s+(\w+):\s*(\d+),/gm)].map(m => [m[1], Number(m[2])]));
}
/** Has the release been out long enough? Until it has, what is written of the one before stands. */
export const outLongEnough = (release, now = Date.now()) => /^v\d+\.\d+\.\d+$/.test(release.tag_name) && now - Date.parse(release.published_at) >= OUT_FOR_MS;
/** The certification with each entry's `app`; an authority the release does not have gets none. */
export function withApp(cert, version, revisions) {
  return Object.fromEntries(Object.entries(cert).map(([a, { app: _old, ...entry }]) => [a, revisions[a] ? { ...entry, app: { version, revision: revisions[a] } } : entry]));
}

async function main() {
  const headers = { 'user-agent': 'mihrab-methods', ...(process.env.GH_TOKEN ? { authorization: `Bearer ${process.env.GH_TOKEN}` } : {}) };
  const get = async url => {
    const r = await fetch(url, { headers, signal: AbortSignal.timeout(30_000) });
    if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`);
    return r;
  };
  const release = await (await get(`https://api.github.com/repos/${APP}/releases/latest`)).json();
  if (!outLongEnough(release)) return console.log(`${release.tag_name} has not been out for two days yet: nothing to write.`);
  const revisions = revisionsIn(await (await get(`https://raw.githubusercontent.com/${APP}/${release.tag_name}/src/providers/methodRevisions.ts`)).text());
  const file = path.join(ROOT, 'certification.json');
  const text = fs.readFileSync(file, 'utf8');
  const next = `${JSON.stringify(withApp(JSON.parse(text), release.tag_name.slice(1), revisions), null, 2)}\n`;
  const cert = JSON.parse(next);
  const behind = Object.keys(cert).filter(a => (cert[a].app?.revision ?? 0) < cert[a].revision).map(a => `${a} ${cert[a].revision}`);
  console.log(`${release.tag_name}: ${next === text ? 'as written' : 'changed'}. Not in it yet: ${behind.join(', ') || 'nothing'}.`);
  if (process.argv.includes('--write') && next !== text) fs.writeFileSync(file, next);
}
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await main();
