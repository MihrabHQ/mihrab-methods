/**
 * What the data of one state of this repository has that another had not, in
 * words: which authority's correction list grew or shrank and how far it
 * reaches, which calendar has new Hijri months, which method has a new
 * revision. The release's reasons and the changelog are written with it
 * (release-check.mjs), so a release made only of data says what the data was.
 *
 * `before` and `after` give a file's text by its path here, or undefined.
 * Pure functions; test/dataChanges.test.ts.
 */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const day = iso => `${Number(iso.slice(8, 10))} ${MONTHS[Number(iso.slice(5, 7)) - 1]} ${iso.slice(0, 4)}`;
const json = text => (text ? JSON.parse(text) : null);
const count = (n, one) => `${n.toLocaleString('en')} ${one}${n === 1 ? '' : 's'}`;

/** The authorities' names, short: "Egypt", "Türkiye Takvimi" where the country alone would not say which. */
const NAMES = {
  sweden: 'Sweden (Islamiska Förbundet)', diyanet: 'Diyanet', turkiyetakvimi: 'Türkiye Takvimi', cdum: 'Russia (Central Muftiate)',
  tatarstan: 'Tatarstan', banuri: 'Pakistan (Banuri Town)', uae: 'United Arab Emirates', tehran: 'Iran (Tehran)', wifaq: 'United Kingdom (Wifaqul Ulama)',
  saudi: 'Saudi Arabia', srilanka: 'Sri Lanka', iggo: 'Austria (IGGÖ)', mjc: 'Cape Town (MJC)',
};
export const authorityName = id => NAMES[id] ?? id[0].toUpperCase() + id.slice(1);

/** A correction list's change, or null: { added, removed, from, to, moved } — `moved` when the days it covers did. */
export function listChange(before, after) {
  const a = json(before) ?? { points: {} }, b = json(after) ?? { points: {} };
  const flat = l => new Set(Object.entries(l.points ?? {}).flatMap(([p, es]) => es.map(e => `${p} ${e}`)));
  const was = flat(a), is = flat(b);
  const added = [...is].filter(e => !was.has(e)).length;
  const removed = [...was].filter(e => !is.has(e)).length;
  const moved = a.from !== b.from || a.to !== b.to;
  return added || removed || moved ? { added, removed, moved, from: b.from, to: b.to } : null;
}

export function listSentence(id, c) {
  const parts = [];
  if (c.added) parts.push(`${count(c.added, 'correction')} added`);
  if (c.removed) parts.push(`${c.added ? c.removed.toLocaleString('en') : count(c.removed, 'correction')} taken out`);
  if (c.moved && c.to) parts.push(`the list now covers ${day(c.from)} to ${day(c.to)}`);
  return `${authorityName(id.replace(/\.extra$/, ''))}${id.endsWith('.extra') ? ' (its extra columns)' : ''}: ${parts.join(', ')}`;
}

/** hijri.json's changes, a sentence a calendar. */
export function hijriSentences(before, after) {
  const a = json(before)?.calendars ?? {}, b = json(after)?.calendars ?? {};
  const out = [];
  for (const [id, cal] of Object.entries(b)) {
    const months = c => new Map((c?.months ?? []).map(m => [m.year * 12 + m.month - 1, m.start]));
    const was = months(a[id]), is = months(cal);
    const key = k => `${(k % 12) + 1}/${Math.floor(k / 12)}`;
    const added = [...is.keys()].filter(k => !was.has(k)).sort((x, y) => x - y);
    const moved = [...is].filter(([k, s]) => was.has(k) && was.get(k) !== s);
    const gone = [...was.keys()].filter(k => !is.has(k));
    const parts = [];
    if (added.length === 1) parts.push(`month ${key(added[0])} added, from ${day(is.get(added[0]))}`);
    else if (added.length) parts.push(`${added.length} months added, ${key(added[0])} (from ${day(is.get(added[0]))}) to ${key(added.at(-1))}`);
    for (const [k, s] of moved) parts.push(`month ${key(k)} moved from ${day(was.get(k))} to ${day(s)}`);
    if (gone.length) parts.push(`${count(gone.length, 'month')} taken out`);
    if (parts.length) out.push(`Hijri months, ${cal.names?.en ?? id}: ${parts.join(', ')}`);
  }
  return out;
}

/** Everything between two states, as sentences without a full stop. `paths`: the files either has. */
export function dataChanges(before, after, paths) {
  const out = [];
  const was = json(before('certification.json')) ?? {}, is = json(after('certification.json')) ?? {};
  for (const [id, c] of Object.entries(is)) {
    if (!was[id]) out.push(`${authorityName(id)}: a new method`);
    else if (was[id].revision !== c.revision) out.push(`${authorityName(id)}: revision ${was[id].revision} → ${c.revision}`);
  }
  for (const p of [...paths].filter(f => /^data\/corrections\/[\w.]+\.json$/.test(f)).sort()) {
    const c = listChange(before(p), after(p));
    if (c) out.push(listSentence(p.replace(/^.*\/|\.json$/g, ''), c));
  }
  out.push(...hijriSentences(before('hijri.json'), after('hijri.json')));
  return out;
}
