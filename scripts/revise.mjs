#!/usr/bin/env node
/**
 * A new revision of a method, in one command (AGENTS.md, "A new revision").
 *
 *   npm run revise -- mjc                     after changing src/methods/mjc.ts (or its places) and the four ports
 *   npm run revise -- mjc kazakhstan          two together: one signature
 *   npm run revise -- mjc --push "message"    the same, then commit and push `next`
 *
 * It raises the revision by one over main's in all five places it is written, writes the
 * correction list and the certification from the reference tables (MIHRAB_TABLES, default
 * .tables), makes everything generated again, holds the four ports to the sample times and runs
 * the checks. Run it as often as you like: the revision is main's plus one however often.
 *
 * `next` is where a revision waits: pushed there it is checked, you are asked for the packs'
 * signature, and the two go live on main together (.github/workflows/packs.yml). Until then no
 * phone is told of a revision it cannot have.
 *
 * REVISE_CHECK: one more command of your own, run with each authority's name after it; a
 * failure stops this like any other.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
process.chdir(ROOT);
/** The five places a revision is written by hand, and how. The ports' package versions are not among them. */
export const WRITTEN = {
  'src/methods/revisions.ts': a => new RegExp(`^(  ${a}: )(\\d+)(,)`, 'm'),
  'ports/python/mihrab_methods/api.py': a => new RegExp(`('${a}': )(\\d+)()`),
  'ports/dart/lib/src/api.dart': a => new RegExp(`('${a}': )(\\d+)()`),
  'ports/kotlin/src/Api.kt': a => new RegExp(`("${a}" to )(\\d+)()`),
  'ports/swift/Sources/MihrabMethods/Api.swift': a => new RegExp(`("${a}": )(\\d+)()`),
};
/** The text with an authority at a revision; throws where the line is not found once. */
export function withRevision(text, line, revision) {
  if ((text.match(new RegExp(line.source, `${line.flags}g`)) ?? []).length !== 1) throw new Error(`${line} is not there once`);
  return text.replace(line, (_, a, _old, b) => `${a}${revision}${b}`);
}

const run = (cmd, args, env = {}) => {
  console.log(`\n$ ${cmd} ${args.join(' ')}`);
  const r = spawnSync(cmd, args, { stdio: 'inherit', env: { ...process.env, ...env } });
  if (r.status !== 0) throw new Error(`${cmd} ${args.join(' ')} failed`);
};
const has = cmd => spawnSync('which', [cmd]).status === 0;

async function main() {
  const args = process.argv.slice(2);
  const at = args.indexOf('--push');
  const message = at >= 0 ? args.splice(at, 2)[1] : null;
  if (at >= 0 && !message) throw new Error('--push wants the commit message');
  const tables = path.resolve(process.env.MIHRAB_TABLES ?? '.tables');
  const git = (...a) => execFileSync('git', a, { encoding: 'utf8' }).trim();
  git('fetch', '-q', 'origin', 'main');
  const live = JSON.parse(git('show', 'origin/main:certification.json'));
  if (!args.length) throw new Error(`Name the authority: npm run revise -- mjc. They are ${Object.keys(live).join(' ')}.`);
  for (const a of args) if (!live[a]) throw new Error(`No authority ${a}. They are ${Object.keys(live).join(' ')}.`);
  // another revision on its way: two that do not know of each other are not laid over one another
  const waiting = git('ls-remote', '--heads', 'origin', 'next').split('\t')[0];
  if (message && waiting) {
    git('fetch', '-q', 'origin', 'next');
    if (spawnSync('git', ['merge-base', '--is-ancestor', waiting, 'HEAD']).status !== 0)
      throw new Error(`next already holds a revision that is not in this checkout (${waiting.slice(0, 7)}: ${git('log', '-1', '--format=%s', waiting)}). Take it in, for one signature for both: git merge origin/next. Or drop it: git push origin :next`);
  }
  if (!fs.existsSync(tables)) throw new Error(`No reference tables at ${tables} (MIHRAB_TABLES): a revision is certified against them or not at all.`);

  for (const a of args) {
    for (const [f, line] of Object.entries(WRITTEN)) fs.writeFileSync(f, withRevision(fs.readFileSync(f, 'utf8'), line(a), live[a].revision + 1));
    console.log(`${a}: revision ${live[a].revision} → ${live[a].revision + 1}`);
  }
  const npm = (...a) => run('npm', ['run', '--silent', ...a]);
  npm('embed');
  for (const a of args) run('npm', ['run', '--silent', 'corrections', '--', a], { MIHRAB_TABLES: tables });
  for (const a of args) run('npm', ['run', '--silent', 'certify', '--', a], { MIHRAB_TABLES: tables });
  const now = JSON.parse(fs.readFileSync('certification.json', 'utf8'));
  for (const a of args) if (!now[a].certified) throw new Error(`${a} is not certified: a time is off its table (above).`);
  // the rest as an installed package makes it, without the tables
  delete process.env.MIHRAB_TABLES;
  for (const s of ['vectors', 'openapi', 'packs', 'readme']) npm(s);

  const skipped = [];
  const port = (name, needs, ...cmds) => (needs.every(has) ? cmds.forEach(c => run(...c)) : skipped.push(name));
  port('Python', ['python3'], ['python3', ['ports/python/test_vectors.py']]);
  port('Dart', ['dart'], ['dart', ['run', 'ports/dart/tool/vector_check.dart', '.']]);
  port('Swift', ['swift'], ['swift', ['run', '-c', 'release', '--package-path', 'ports/swift', 'mihrab-vectors', '.']]);
  port('Kotlin', ['kotlinc', 'java'], ['kotlinc', ['ports/kotlin/src', 'ports/kotlin/test', '-include-runtime', '-nowarn', '-d', path.join(process.env.TMPDIR ?? '/tmp', 'mihrab-methods.jar')]], ['java', ['-jar', path.join(process.env.TMPDIR ?? '/tmp', 'mihrab-methods.jar'), '.']]);
  if (process.env.REVISE_CHECK) for (const a of args) run('sh', ['-c', `${process.env.REVISE_CHECK} ${a}`]);
  npm('preflight');

  const unreleased = /## Unreleased\n([\s\S]*?)\n## /.exec(fs.readFileSync('CHANGELOG.md', 'utf8'))?.[1] ?? '';
  const unsaid = args.filter(a => !unreleased.includes(`(\`${a}\`)`));
  console.log('\n' + args.map(a => `✓ ${a} revision ${now[a].revision}: 0 off, ${now[a].corrections.entries} corrections (${live[a].corrections.entries} at revision ${live[a].revision}), ${now[a].corrections.from} → ${now[a].corrections.to}`).join('\n'));
  if (skipped.length) console.log(`⚠️  Not run here, the workflow will: ${skipped.join(', ')}.`);
  if (unsaid.length) throw new Error(`CHANGELOG.md, "Unreleased", does not say what changed for ${unsaid.join(', ')}: a line with (\`${unsaid[0]}\`) in it, as the others have.`);
  if (!message) return console.log('\nTo send it for your signature: npm run revise -- ' + args.join(' ') + ' --push "what changed"');
  git('add', '-A');
  git('commit', '-q', '-m', message);
  git('push', '-q', 'origin', 'HEAD:next');
  console.log('\nPushed to next. When its checks pass you are asked for the signature; then it is live.');
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main().catch(e => { console.error(`\n✗ ${e.message}`); process.exit(1); });
