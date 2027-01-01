/** A revision's way to main by `next`: the merge, and the one command that makes it (scripts/next-merge.mjs, scripts/revise.mjs). */
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { METHOD_REVISION } from '../src/index.js';

const ROOT = path.join(__dirname, '..');
const mod = (f: string) => import(path.join(ROOT, 'scripts', f));
const e = (revision: number, to: string, checkedAt = '2027-01-01') => ({ certified: true, revision, checkedAt, corrections: { to } });

test('an entry comes from the side that changed it, and from next where its revision is higher', async () => {
  const { mergeCertification } = await mod('next-merge.mjs');
  const base = { a: e(1, 'jan'), b: e(1, 'jan'), c: e(1, 'jan'), d: e(1, 'jan') };
  const main = { a: e(1, 'jan', '2027-01-05'), b: e(1, 'feb'), c: e(1, 'feb'), d: e(1, 'jan', '2027-01-05') };
  const next = { a: e(2, 'jan'), b: e(1, 'jan'), c: e(2, 'jan'), d: e(1, 'jan') };
  const m = mergeCertification(base, main, next);
  assert.deepEqual([m.a, m.b, m.c, m.d], [next.a, main.b, next.c, main.d]);
  // what the released app has is main's to say, and no change of an entry
  const { withAppOf } = await mod('next-merge.mjs');
  const app = { version: '3.1.0', revision: 1 };
  const withIt = { ...main, c: { ...main.c, app }, d: { ...main.d, app } };
  const n = withAppOf(mergeCertification(base, withIt, { ...next, d: { ...next.d, app: { version: '3.0.0', revision: 1 } } }), withIt);
  assert.deepEqual([n.a, n.c, n.d], [next.a, { ...next.c, app }, { ...main.d, app }]);
  assert.throws(() => mergeCertification(base, { ...main, b: e(1, 'feb') }, { ...next, b: e(1, 'mar') }), /b: changed on main and on next/);
});

test('next is merged onto a main that moved: a list renewed, a release recorded, a figure changed', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'next-'));
  const git = (...a: string[]) => execFileSync('git', ['-c', 'user.name=t', '-c', 'user.email=t@t', ...a], { cwd: dir, encoding: 'utf8' }).trim();
  const put = (f: string, s: string) => { fs.mkdirSync(path.dirname(path.join(dir, f)), { recursive: true }); fs.writeFileSync(path.join(dir, f), s); };
  const read = (f: string) => fs.readFileSync(path.join(dir, f), 'utf8');
  const cert = (x: object) => `${JSON.stringify(x, null, 2)}\n`;
  git('init', '-q', '-b', 'main');
  put('certification.json', cert({ mjc: e(1, 'jan'), morocco: e(3, 'jan') }));
  put('data/corrections/mjc.json', 'one'); put('data/corrections/morocco.json', 'one');
  put('CHANGELOG.md', '# Changelog\n\n## Unreleased\n\nNo method changed; no revision raised.\n\n## 1.0.0\n\nx\n');
  put('README.md', 'total 1\n'); put('package.json', '{ "version": "1.0.0" }\n'); put('src/mjc.ts', 'old\n');
  git('add', '-A'); git('commit', '-qm', 'base');
  git('checkout', '-qb', 'next');
  put('certification.json', cert({ mjc: e(2, 'jan'), morocco: e(3, 'jan') })); put('data/corrections/mjc.json', 'two');
  put('CHANGELOG.md', '# Changelog\n\n## Unreleased\n\n- **South Africa, revision 2** (`mjc`): x\n\n## 1.0.0\n\nx\n');
  put('README.md', 'total 2\n'); put('src/mjc.ts', 'new\n');
  git('add', '-A'); git('commit', '-qm', 'next'); const next = git('rev-parse', 'HEAD');
  git('checkout', '-q', 'main');
  put('certification.json', cert({ mjc: e(1, 'feb'), morocco: e(3, 'feb') })); put('data/corrections/mjc.json', 'one and more'); put('data/corrections/morocco.json', 'renewed');
  put('CHANGELOG.md', '# Changelog\n\n## Unreleased\n\nNo method changed; no revision raised.\n\n- Morocco: 3 corrections added.\n\n## 1.0.1\n\ny\n\n## 1.0.0\n\nx\n');
  put('README.md', 'total 3\n'); put('package.json', '{ "version": "1.0.1" }\n');
  git('add', '-A'); git('commit', '-qm', 'moved');
  const r = spawnSync('node', [path.join(ROOT, 'scripts/next-merge.mjs'), next], { cwd: dir, encoding: 'utf8', env: { ...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@t', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@t' } });
  assert.equal(r.status, 0, r.stderr);
  const c = JSON.parse(read('certification.json'));
  assert.deepEqual([c.mjc.revision, c.morocco.corrections.to], [2, 'feb']);
  assert.deepEqual([read('data/corrections/mjc.json'), read('data/corrections/morocco.json')], ['two', 'renewed']);
  assert.deepEqual([read('src/mjc.ts'), JSON.parse(read('package.json')).version, read('README.md')], ['new\n', '1.0.1', 'total 2\n']);
  const log = read('CHANGELOG.md');
  assert.ok(log.includes('South Africa, revision 2') && log.includes('Morocco: 3') && log.includes('## 1.0.1') && !log.includes('No method changed') && !log.includes('<<<<'), log);
});

test('a revision is found once in each of the five files it is written in, and is the same in all', async () => {
  const { WRITTEN, withRevision } = await mod('revise.mjs');
  for (const [f, line] of Object.entries(WRITTEN) as [string, (a: string) => RegExp][]) {
    const s = fs.readFileSync(path.join(ROOT, f), 'utf8');
    for (const [a, rev] of Object.entries(METHOD_REVISION)) {
      assert.equal(Number(line(a).exec(s)?.[2]), rev, `${f}: ${a}`);
      assert.equal(Number(line(a).exec(withRevision(s, line(a), 99))?.[2]), 99);
    }
  }
});

test('only main signs, with main\u2019s own scripts, and only what next still has', () => {
  const s = fs.readFileSync(path.join(ROOT, '.github/workflows/packs.yml'), 'utf8');
  const sign = s.slice(s.indexOf('\n  sign:\n'), s.indexOf('\n  publish:\n'));
  assert.ok(/if: github\.ref == 'refs\/heads\/main'/.test(sign) && /environment: method-packs/.test(sign));
  assert.ok(/ref: \$\{\{ github\.sha \}\}/.test(sign) || !/ref: \$\{\{ inputs\.next/.test(sign), 'the job with the key checks out main');
  assert.ok(!/npm (ci|i|install)|npx/.test(sign), 'nothing is installed beside the key');
  assert.ok(sign.includes('git show "$NEXT:packs/index.json" > packs/index.json') && !/git (checkout|merge|reset)/.test(sign));
  assert.ok(s.includes('git rev-parse -q --verify origin/next'));
});
