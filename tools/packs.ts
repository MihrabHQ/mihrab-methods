/**
 * Builds the method packs (src/pack.ts, docs/packs.md): for each authority
 * one file of code, a file of sample answers for an app to test it against
 * before using it, and `packs/index.json`, which names them all by hash.
 *
 *   npm run packs              build; rewrite what changed, and raise the serial if anything did
 *   npm run packs -- --check   build and compare: exit 1 if a pack is not what the source gives
 *
 * The build is the same bytes on every machine (esbuild at the version the
 * lockfile pins, no minifying, no paths but the repository's own), so the
 * index — the one file that is signed — can be checked against the source by
 * anyone: `--check` is that check, and `test/packs.test.ts` runs it.
 *
 * A pack is its authority's method and places only. The other methods the
 * shared dispatch (src/core/compute.ts) names are left out of it, and so are
 * every correction list and certification record: a revision of one method
 * changes one pack.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { build, type Plugin } from 'esbuild';
import { AUTHORITIES, METHOD_REVISION, candidateInstants, placesOf, type Authority, type Place } from '../src/index.js';
import { asrFor } from '../src/core/compute.js';

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'packs');
const CHECK = process.argv.includes('--check');
/** The name the built code leaves its pack under: an app evaluates the file and reads `<this>.default`. */
export const PACK_GLOBAL = '__mihrabPack';

/** The method files an authority's branch of the dispatch calls, where they are not named after it. */
const METHOD_FILES: Partial<Record<Authority, string[]>> = {
  sweden: ['sweden'],
  diyanet: ['sweden'],
  iggo: ['sweden'],
  indonesia: ['indonesia'],
  turkiyetakvimi: ['turkiyeTakvimi'],
};
const sha256 = (s: string | Buffer) => createHash('sha256').update(s).digest('hex');

/** The authority's own module, as its entry point (src/<authority>.ts) names it. */
function authorityModule(a: Authority): string {
  const entry = fs.readFileSync(path.join(ROOT, 'src', `${a}.ts`), 'utf8');
  const m = /export \{ places \} from '(\.\/authorities\/[A-Za-z]+)\.js'/.exec(entry);
  if (!m) throw new Error(`src/${a}.ts does not export its places from an authority module`);
  return m[1];
}

function only(a: Authority): Plugin {
  const keep = new Set(METHOD_FILES[a] ?? [a]);
  return {
    name: 'one-authority',
    setup(b) {
      // No correction list and no certification record: they change without a revision.
      b.onResolve({ filter: /data\/generated\/[A-Za-z]+(Corrections|Certification)\.js$/ }, args => ({
        path: /Certification\.js$/.test(args.path) ? 'certification' : 'corrections',
        namespace: 'left-out',
      }));
      // Its own revision, and no other's: with the whole table in every pack, one method's new
      // revision changed all of them.
      b.onResolve({ filter: /methods\/revisions\.js$/ }, () => ({ path: 'revisions', namespace: 'left-out' }));
      // The other authorities' methods, which the shared dispatch imports and this pack never calls.
      b.onResolve({ filter: /^\.\.\/methods\/[A-Za-z]+\.js$/ }, args => {
        if (!args.importer.endsWith(path.join('core', 'compute.ts'))) return null;
        const name = /methods\/([A-Za-z]+)\.js$/.exec(args.path)![1];
        return keep.has(name) ? null : { path: 'method', namespace: 'left-out' };
      });
      // The data a pack does carry (its places) as text the engine parses as JSON, not as a
      // literal it compiles: Diyanet's 8,318 places took 0.6 s to evaluate on a phone's engine
      // (Hermes) as a literal, at every start of an app that holds the pack.
      b.onLoad({ filter: /src\/data\/generated\/[A-Za-z]+\.ts$/ }, args => {
        const text = fs.readFileSync(args.path, 'utf8');
        const from = text.indexOf('const data = ');
        if (from < 0 || !/\nexport default data;\s*$/.test(text)) throw new Error(`${args.path}: not a module scripts/embed.mjs writes`);
        const body = text.slice(from + 'const data = '.length);
        // `<json> as <type>;` — the JSON ends at the last " as " before which what stands parses
        for (let end = body.lastIndexOf(' as '); end > 0; end = body.lastIndexOf(' as ', end - 1)) {
          let value: unknown;
          try {
            value = JSON.parse(body.slice(0, end));
          } catch {
            continue;
          }
          return { contents: `export default JSON.parse(${JSON.stringify(JSON.stringify(value))});`, loader: 'js' };
        }
        throw new Error(`${args.path}: its data could not be read`);
      });
      b.onLoad({ filter: /.*/, namespace: 'left-out' }, args => ({
        contents:
          args.path === 'corrections'
            ? 'export default { from: "", to: "", points: {} };'
            : args.path === 'certification'
              ? 'export default null;'
              : args.path === 'revisions'
                ? `export const METHOD_REVISION = { ${JSON.stringify(a)}: ${METHOD_REVISION[a]} };`
                : 'module.exports = {};',
        loader: 'js',
      }));
    },
  };
}

async function code(a: Authority): Promise<string> {
  const r = await build({
    stdin: {
      contents: `import { places } from '${authorityModule(a)}.js';\nimport { makePack } from './pack.js';\nexport default makePack('${a}', places);\n`,
      resolveDir: path.join(ROOT, 'src'),
      sourcefile: 'pack-entry.ts',
      loader: 'ts',
    },
    absWorkingDir: ROOT,
    bundle: true,
    write: false,
    format: 'iife',
    globalName: PACK_GLOBAL,
    platform: 'neutral',
    target: 'es2018',
    legalComments: 'none',
    logLevel: 'silent',
    banner: { js: `/* mihrab-methods — method pack: ${a}, revision ${METHOD_REVISION[a]}. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */` },
    plugins: [only(a)],
  });
  return r.outputFiles[0].text;
}

/** Up to `n` of a list, spread through it, the ends included. */
function spread<T>(list: readonly T[], n: number): T[] {
  if (list.length <= n) return [...list];
  return Array.from({ length: n }, (_, i) => list[Math.round((i * (list.length - 1)) / (n - 1))]);
}

/** The 1st and 16th of every month of three years, and a leap day. */
const DATES: [number, number, number][] = [];
for (const y of [2026, 2027, 2028]) for (let m = 0; m < 12; m++) for (const d of [1, 16]) DATES.push([y, m, d]);
DATES.push([2028, 1, 29]);

export type PackCase = { key: string; date: [number, number, number]; asr: 'printed' | 'shafii' | 'hanafi'; times: number[] | null; printedAsr?: boolean };

/**
 * What the library gives, the method alone, at a few places through the
 * list on dates through three years: what an app runs a pack against before
 * it uses it. From the library, never from the pack — the pack is held to it.
 */
function sample(a: Authority): PackCase[] {
  const out: PackCase[] = [];
  spread(placesOf(a), 5).forEach((place: Place) => {
    DATES.forEach((date, i) => {
      for (const asr of i % 6 === 0 ? (['printed', 'shafii', 'hanafi'] as const) : (['printed'] as const)) {
        const t = candidateInstants(place, date[0], date[1], date[2], 1, { corrections: false, asr });
        out.push(
          t
            ? { key: place.key, date, asr, times: [t.fajr, t.sunrise, t.dhuhr, t.asr, t.maghrib, t.isha].map(d => d.getTime()), printedAsr: asrFor(a, 1, asr).printed }
            : { key: place.key, date, asr, times: null },
        );
      }
    });
  });
  return out;
}

const vectorsText = (a: Authority, cases: PackCase[]) =>
  `{"v":1,"authority":"${a}","revision":${METHOD_REVISION[a]},"cases":[\n${cases.map(c => JSON.stringify(c)).join(',\n')}\n]}\n`;

type Entry = { revision: number; pack: string; sha256: string; bytes: number; vectors: string; vectorsSha256: string; cases: number };
export type PackIndex = { v: 1; serial: number; global: string; packs: Record<string, Entry>; revoked: { authority: string; revision: number }[] };

async function main() {
  const indexFile = path.join(OUT, 'index.json');
  const before: PackIndex | null = fs.existsSync(indexFile) ? JSON.parse(fs.readFileSync(indexFile, 'utf8')) : null;
  const packs: Record<string, Entry> = {};
  const files = new Map<string, string>();
  for (const a of AUTHORITIES) {
    const js = await code(a);
    const cases = sample(a);
    const vec = vectorsText(a, cases);
    const rev = METHOD_REVISION[a];
    const pack = `${a}/r${rev}.js`;
    const vectors = `${a}/r${rev}.vectors.json`;
    files.set(pack, js);
    files.set(vectors, vec);
    packs[a] = { revision: rev, pack, sha256: sha256(js), bytes: Buffer.byteLength(js), vectors, vectorsSha256: sha256(vec), cases: cases.length };
  }
  const same = before && JSON.stringify(before.packs) === JSON.stringify(packs);
  const stale = [...files].filter(([f, text]) => !fs.existsSync(path.join(OUT, f)) || fs.readFileSync(path.join(OUT, f), 'utf8') !== text).map(([f]) => f);
  if (CHECK) {
    if (same && stale.length === 0) return console.log(`✓ ${AUTHORITIES.length} packs are what the source gives (serial ${before!.serial})`);
    console.error(`✗ the packs are not what the source gives: ${!same ? 'packs/index.json' : ''} ${stale.join(' ')}\n  Run: npm run packs`);
    process.exit(1);
  }
  // A revision's files replace the one before's: the index names one pack an authority.
  for (const a of AUTHORITIES) {
    const dir = path.join(OUT, a);
    fs.mkdirSync(dir, { recursive: true });
    for (const f of fs.readdirSync(dir)) if (!files.has(`${a}/${f}`)) fs.rmSync(path.join(dir, f));
  }
  for (const f of stale) fs.writeFileSync(path.join(OUT, f), files.get(f)!);
  if (same) return console.log(`${AUTHORITIES.length} packs, nothing changed (serial ${before!.serial})`);
  // The serial only ever rises: an app refuses an index older than the one it has.
  const index: PackIndex = { v: 1, serial: (before?.serial ?? 0) + 1, global: PACK_GLOBAL, packs, revoked: before?.revoked ?? [] };
  fs.writeFileSync(indexFile, JSON.stringify(index, null, 1) + '\n');
  const changed = AUTHORITIES.filter(a => JSON.stringify(before?.packs[a]) !== JSON.stringify(packs[a]));
  console.log(`${AUTHORITIES.length} packs → packs/ (serial ${index.serial}; changed: ${changed.join(' ')})\n  The index is signed on main by the packs workflow; until then apps keep the packs they have.`);
}

if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
