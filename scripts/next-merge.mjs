#!/usr/bin/env node
/**
 * Brings `next` — a method's new revision, tested and signed — onto main, whatever main
 * took in meanwhile (.github/workflows/packs.yml runs this; the tests run it on a copy).
 *
 *   node scripts/next-merge.mjs <next's commit>      in a clean checkout of main; leaves the merge in the
 *                                                    working tree, not committed. Exit 1, with the reason, where a person must look
 *
 * Main moves by itself while a revision waits for its signature: lists are renewed, releases
 * recorded, "last checked" dates moved. So the files both sides write are merged by what they mean:
 *
 *   certification.json   each authority's entry from the side that changed it; where both did,
 *                        next's when its revision is the higher (a list renewed for the old
 *                        revision is of no use to the new one)
 *   correction lists     the same, by authority
 *   package.json         main's: releases are recorded there
 *   CHANGELOG.md         both sides' lines
 *   README, docs, sample times, schemas    next's words where both changed a line; the figures are generated again after
 *   anything else        as git merges it; a conflict stops this
 */
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 1 << 28 });
const show = (ref, f) => {
  const r = spawnSync('git', ['show', `${ref}:${f}`], { encoding: 'utf8', maxBuffer: 1 << 28 });
  return r.status === 0 ? r.stdout : null;
};

/** One authority's entry: whose stands. The date of the last check alone is not a change, nor is what the released app has (`app`, main's always). */
export function entryOf(name, base, ours, theirs) {
  const same = (a, b) => JSON.stringify({ ...a, checkedAt: 0, app: 0 }) === JSON.stringify({ ...b, checkedAt: 0, app: 0 });
  if (!theirs) return ours;
  if (!ours || same(base, ours)) return same(base, theirs) ? ours ?? theirs : theirs;
  if (same(base, theirs)) return ours;
  if (theirs.revision > ours.revision) return theirs;
  throw new Error(`${name}: changed on main and on next at the same revision (${theirs.revision}): renew its list on next (npm run revise -- ${name}), then push next again`);
}

/** `app`, which a job writes on main (scripts/app-release.mjs), as main has it. */
export const withAppOf = (cert, main) => Object.fromEntries(Object.entries(cert).map(([a, { app: _, ...entry }]) => [a, main[a]?.app ? { ...entry, app: main[a].app } : entry]));
export function mergeCertification(base, ours, theirs) {
  const names = [...new Set([...Object.keys(ours), ...Object.keys(theirs)])];
  return Object.fromEntries(names.map(a => [a, entryOf(a, base[a], ours[a], theirs[a])]));
}

/** "No method changed" goes where a method did. */
export function tidyChangelog(text) {
  return text.replace(/(## Unreleased\n)([\s\S]*?)(?=\n## )/, (_, h, body) => {
    const lines = body.split('\n').filter(l => /\*\*[^*]+revision \d+\*\*/.test(body) ? l !== 'No method changed; no revision raised.' : true);
    return h + lines.join('\n').replace(/\n{3,}/g, '\n\n');
  });
}

const WORDS = /^(README\.md|docs\/|test\/vectors\.json$|schemas\/|packs\/)/;
function main(next) {
  const base = git('merge-base', 'HEAD', next).trim();
  spawnSync('git', ['merge', '--no-commit', '--no-ff', next], { stdio: 'inherit' });
  const conflicts = new Set(git('diff', '--name-only', '--diff-filter=U').split('\n').filter(Boolean));
  const json = (ref, f) => JSON.parse(show(ref, f) ?? '{}');
  const [b, o, t] = [base, 'HEAD', next].map(r => json(r, 'certification.json'));
  const cert = mergeCertification(b, o, t);
  fs.writeFileSync('certification.json', `${JSON.stringify(withAppOf(cert, o), null, show('HEAD', 'certification.json')?.startsWith('{\n ') ? 1 : 2)}\n`);
  conflicts.delete('certification.json');
  // the lists go with the entries that name them
  const side = a => (cert[a] === t[a] ? next : 'HEAD');
  for (const ref of ['HEAD', next])
    for (const f of git('ls-tree', '-r', '--name-only', ref, 'data/corrections').split('\n').filter(Boolean)) {
      const a = path.basename(f).replace(/(\.extra)?\.json$/, '');
      const text = show(side(a), f);
      if (text !== null) fs.writeFileSync(f, text);
      conflicts.delete(f);
    }
  const three = (f, how) => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'merge-'));
    const [x, y, z] = [['HEAD', 'ours'], [base, 'base'], [next, 'theirs']].map(([ref, n]) => (fs.writeFileSync(path.join(dir, n), show(ref, f) ?? ''), path.join(dir, n)));
    fs.writeFileSync(f, execFileSync('git', ['merge-file', '-p', how, x, y, z], { encoding: 'utf8', maxBuffer: 1 << 28 }));
    conflicts.delete(f);
  };
  for (const f of ['package.json', 'package-lock.json']) if (conflicts.has(f)) three(f, '--ours');
  if (conflicts.has('CHANGELOG.md')) three('CHANGELOG.md', '--union');
  fs.writeFileSync('CHANGELOG.md', tidyChangelog(fs.readFileSync('CHANGELOG.md', 'utf8')));
  for (const f of [...conflicts]) if (WORDS.test(f)) three(f, '--theirs');
  if (conflicts.size) throw new Error(`main and next both changed ${[...conflicts].join(', ')}: bring main into next by hand (git merge origin/main), then push next again`);
  console.log(`Merged: ${Object.keys(cert).filter(a => cert[a] === t[a] && JSON.stringify(t[a]) !== JSON.stringify(o[a])).map(a => `${a} ${t[a].revision}`).join(', ') || 'no entry of the certification moved'}.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main(process.argv[2]);
  } catch (e) {
    console.error(`::error::${e.message}`);
    process.exit(1);
  }
}
