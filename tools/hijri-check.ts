/**
 * What must hold of hijri.json before an app is given it — the checks the
 * tests run on the checkout (test/hijri.test.ts) and the feed check runs on
 * what main serves (tools/feed-check.ts). The schema says its shape; this
 * says its sense:
 *
 *   - every month a real day, none twice, consecutive months 29 or 30 days;
 *   - no month the moon rules out (tools/new-moon.ts): before its new moon,
 *     or later after it than a calendar of its basis can be;
 *   - a calendar by sighting names no month more than three days ahead (an
 *     announcement comes the evening before), and so every month it holds
 *     is an announcement — which is what lets an app take its Ramadan as
 *     announced. A calculated calendar's months are printed ahead and are
 *     not announcements;
 *   - `before` is a rule an app can predict by, and `fit` counts no more
 *     months than there are.
 *
 * The same checks keep the months in the job that writes the file; they are
 * here too because main is what phones read, whoever wrote it.
 */
import { moonProblem } from './new-moon.js';

export type HijriMonth = { year: number; month: number; start: string };
export type HijriCalendar = {
  authority?: string | null;
  basis?: 'sighting' | 'calculated';
  sources: string[];
  before: string;
  names: Record<string, string>;
  months: HijriMonth[];
  fit?: Record<string, { agree: number; of: number }>;
};
export type HijriFile = { schema: 1; updated: string; calendars: Record<string, HijriCalendar> };

const DAY = 86_400_000;
const ms = (s: string) => Date.parse(`${s}T00:00:00Z`);
/** How far ahead of today a calendar by sighting may name a month. */
export const SIGHTING_AHEAD_DAYS = 3;
/** The rules an app predicts an unprinted month by. */
export const RULES = ['mabims', 'khgt'];

/** Why the file must not be served, or [] when it may. `now` in ms. */
export function hijriProblems(file: HijriFile, now: number): string[] {
  const why: string[] = [];
  for (const [id, c] of Object.entries(file.calendars)) {
    const say = (s: string) => why.push(`${id}: ${s}`);
    if (!c.basis) say('no basis: an app cannot tell its months from announcements');
    if (!RULES.includes(c.before)) say(`before is "${c.before}": an app has no such rule and would drop the calendar`);
    const months = [...c.months].sort((a, b) => a.year - b.year || a.month - b.month);
    const seen = new Set<number>();
    for (const [i, m] of months.entries()) {
      const at = `${m.year}-${m.month}`;
      if (new Date(ms(m.start)).toISOString().slice(0, 10) !== m.start) {
        say(`${at}: ${m.start} is not a day`);
        continue;
      }
      if (seen.has(m.year * 100 + m.month)) say(`${at}: twice`);
      seen.add(m.year * 100 + m.month);
      const next = months[i + 1];
      if (next && (next.year - m.year) * 12 + (next.month - m.month) === 1) {
        const len = (ms(next.start) - ms(m.start)) / DAY;
        if (len !== 29 && len !== 30) say(`${at} is ${len} days long`);
      }
      const moon = moonProblem(m.start, c.basis ?? 'calculated');
      if (moon) say(`${at}: ${moon}`);
      if (c.basis === 'sighting' && ms(m.start) > now + SIGHTING_AHEAD_DAYS * DAY) say(`${at}: ${m.start} is more than ${SIGHTING_AHEAD_DAYS} days ahead, for a calendar by sighting`);
    }
    for (const [rule, f] of Object.entries(c.fit ?? {})) {
      if (f.agree > f.of || f.of > c.months.length) say(`fit.${rule} counts ${f.agree} of ${f.of}, with ${c.months.length} months`);
    }
  }
  return why;
}

/** One line a calendar, for the feed check's summary. */
export function hijriLines(file: HijriFile): string[] {
  return Object.entries(file.calendars).map(([id, c]) => {
    const last = c.months.map(m => m.start).sort().at(-1) ?? '—';
    const f = c.fit?.[c.before];
    return `${id}: ${c.basis ?? '?'} · ${c.months.length} months, the newest from ${last} · unprinted months by ${c.before}${f ? ` (alone it gives ${f.agree} of ${f.of})` : ''}`;
  });
}
