/**
 * `app` in certification.json: the revision the released app computes with (scripts/app-release.mjs).
 */
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.join(__dirname, '..');
type Mod = {
  OUT_FOR_MS: number;
  revisionsIn(text: string): Record<string, number>;
  outLongEnough(release: object, now?: number): boolean;
  withApp(cert: object, version: string, revisions: Record<string, number>): Record<string, { app?: object; revision: number }>;
};
const load = () => import('../scripts/app-release.mjs' as string) as Promise<Mod>;

test('the revisions are read from the app’s own file', async () => {
  const { revisionsIn } = await load();
  assert.deepEqual(revisionsIn('/** 1 */\nexport const METHOD_REVISION: Record<A, number> = {\n  // sweden: 9,\n  sweden: 1,\n  mjc: 3, // the point\n};\nconst x = { y: 2, };'), { sweden: 1, mjc: 3 });
  assert.throws(() => revisionsIn('nothing'));
});

test('a release counts once it has been out two days; a test build never', async () => {
  const { outLongEnough, OUT_FOR_MS } = await load();
  const now = Date.parse('2027-01-10T00:00:00Z');
  const at = (tag_name: string, ago: number) => outLongEnough({ tag_name, published_at: new Date(now - ago).toISOString() }, now);
  assert.equal(at('v3.2.0', OUT_FOR_MS - 1000), false);
  assert.equal(at('v3.2.0', OUT_FOR_MS), true);
  assert.equal(at('v3.2.0-382', 5 * OUT_FOR_MS), false);
});

test('each entry gets it, an authority the release lacks loses it, and nothing else moves', async () => {
  const { withApp } = await load();
  const out = withApp({ mjc: { revision: 3, checks: [1] }, oman: { revision: 1, app: { version: '3.0.0', revision: 1 } } }, '3.1.0', { mjc: 2 });
  assert.deepEqual(out, { mjc: { revision: 3, checks: [1], app: { version: '3.1.0', revision: 2 } }, oman: { revision: 1 } });
});

test('no release is ahead of the record', () => {
  const cert = JSON.parse(fs.readFileSync(path.join(ROOT, 'certification.json'), 'utf8')) as Record<string, { revision: number; app?: { revision: number } }>;
  for (const [a, e] of Object.entries(cert)) assert.ok(!e.app || e.app.revision <= e.revision, a);
});
