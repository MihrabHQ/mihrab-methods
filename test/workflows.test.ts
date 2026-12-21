// A scheduled workflow runs only in MihrabHQ/mihrab-methods, never in a copy
// of it: GitHub runs a copy's schedules too (December 2026, a copy of the app's
// repository fetched and committed under this project's name), and here they
// release to npm and deploy the API. Every job of a workflow with a schedule
// names the repository it may run in; a new one fails here until it does.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(__dirname, '..', '.github', 'workflows');
const HOME = "github.repository == 'MihrabHQ/mihrab-methods'";

/** Each job's name and its own `if:`, read from the file's text. */
function jobsOf(text: string): { job: string; cond: string | null }[] {
  const lines = text.split('\n');
  const at = lines.findIndex(l => /^jobs:\s*$/.test(l));
  const out: { job: string; cond: string | null }[] = [];
  for (let i = at + 1; i > 0 && i < lines.length; i++) {
    const head = lines[i].match(/^ {2}([A-Za-z0-9_-]+):\s*(#.*)?$/);
    if (!head) continue;
    let cond: string | null = null;
    for (let j = i + 1; j < lines.length && !/^ {2}\S/.test(lines[j]); j++) {
      const m = lines[j].match(/^ {4}if:\s*(.*)$/);
      if (m) { cond = m[1]; break; }
    }
    out.push({ job: head[1], cond });
  }
  return out;
}

const scheduled = fs
  .readdirSync(DIR)
  .filter(f => /\.ya?ml$/.test(f))
  .filter(f => /^ {2}schedule:/m.test(fs.readFileSync(path.join(DIR, f), 'utf8')));

test('the scheduled workflows are found', () => {
  for (const f of ['release.yml', 'feed.yml', 'stats.yml']) assert.ok(scheduled.includes(f), f);
});

test('every job of a scheduled workflow runs only in MihrabHQ/mihrab-methods', () => {
  for (const f of scheduled) {
    const jobs = jobsOf(fs.readFileSync(path.join(DIR, f), 'utf8'));
    assert.ok(jobs.length > 0, f);
    for (const { job, cond } of jobs) assert.ok(cond?.startsWith(HOME), `${f}: ${job} does not begin with ${HOME}`);
  }
});

test('a job without the condition is read as one', () => {
  const jobs = jobsOf(`on:\n  schedule:\n    - cron: "0 0 * * *"\njobs:\n  a:\n    if: ${HOME}\n    runs-on: x\n  b:\n    runs-on: x\n    steps:\n      - if: ${HOME}\n`);
  assert.deepEqual(jobs, [{ job: 'a', cond: HOME }, { job: 'b', cond: null }]);
});
