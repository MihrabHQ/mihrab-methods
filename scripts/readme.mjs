#!/usr/bin/env node
/**
 * Writes the figures into the README and docs from certification.json:
 * the certification table, the badge (docs/certification.svg), and every
 * inline `<!--fig:KEY-->…<!--/fig-->`. `--check` exits 1 when a file is not
 * what the record says, so CI catches a hand edit or a stale table.
 *
 *   node scripts/readme.mjs
 *   node scripts/readme.mjs --check
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { AUTHORITY_NAMES, AUTHORITY_ORDER, badgeSvg, fillBlock, fillFigures, figures, int, longDate, namedFigures, pct, span } from './figures.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const CHECK = process.argv.includes('--check');
const cert = JSON.parse(fs.readFileSync(path.join(ROOT, 'certification.json'), 'utf8'));
const { by, total } = figures(cert);
const named = namedFigures(cert, 'en');

const SITE_URL = 'https://mihrabhq.github.io/mihrab-methods/';
const GUIDE_PAGES = {
  sweden: 'sweden-prayer-times',
  diyanet: 'diyanet-prayer-time-calculation',
  morocco: 'morocco-habous-prayer-times',
  algeria: 'algeria-prayer-times',
  indonesia: 'kemenag-prayer-times',
  turkiyetakvimi: 'turkiye-takvimi-prayer-times',
  kazakhstan: 'kazakhstan-russia-prayer-times',
  egypt: 'egypt-prayer-times',
  qatar: 'gulf-prayer-times',
  kuwait: 'gulf-prayer-times',
  jordan: 'gulf-prayer-times',
  tatarstan: 'kazakhstan-russia-prayer-times',
  cdum: 'kazakhstan-russia-prayer-times',
  banuri: 'pakistan-banuri-prayer-times',
  uae: 'gulf-prayer-times',
  tehran: 'iran-tehran-prayer-times',
  wifaq: 'wifaqul-ulama-prayer-times',
  tunisia: 'tunisia-prayer-times',
  saudi: 'umm-al-qura-prayer-times',
  norway: 'norway-prayer-times',
  oman: 'gulf-prayer-times',
  maldives: 'maldives-prayer-times',
  srilanka: 'sri-lanka-prayer-times',
  iggo: 'austria-iggo-prayer-times',
  mjc: 'cape-town-mjc-prayer-times',
};

function table(base = '', site = false) {
  const rows = [
    '| Authority | Tables matched | Places | Times checked | Off the printed minute | By the method alone | Correction entries | Checked over |',
    '|---|---|---:|---:|---:|---:|---:|---|',
  ];
  for (const id of AUTHORITY_ORDER) {
    const a = by[id];
    const slug = GUIDE_PAGES[id];
    const bold = `**${AUTHORITY_NAMES[id].short}**`;
    const name = slug ? `[${bold}](${site ? `${slug}.md` : `${SITE_URL}${slug}/`})` : bold;
    a.checks.forEach((c, i) => {
      rows.push(
        [
          i === 0 ? `${name}${a.certified ? '' : ' (not certified)'}` : '',
          c.tables.replace(/^[^—]*— /, ''),
          int(c.places),
          int(c.times),
          `**${int(c.off)}**`,
          `${pct(c.times - c.offAlone, c.times)} %`,
          i === 0 ? int(a.corrections) : '',
          span(c.from, c.to),
        ].join(' | ').replace(/^/, '| ').replace(/$/, ' |'),
      );
    });
  }
  return [
    ...rows,
    '',
    `${int(total.certified)} of ${int(total.authorities)} methods certified; ${int(total.off)} of ${int(total.times)} times off the printed minute. Last checked ${longDate(total.checkedAt)}. Generated from [\`certification.json\`](${base}certification.json) by \`scripts/readme.mjs\`.`,
  ].join('\n');
}

const outputs = new Map();
const docs = ['README.md', ...fs.readdirSync(path.join(ROOT, 'docs')).filter(f => f.endsWith('.md')).map(f => `docs/${f}`), 'docs/llms.txt', 'CONTRIBUTING.md'];
for (const rel of docs) {
  const f = path.join(ROOT, rel);
  if (!fs.existsSync(f)) continue;
  let text = fs.readFileSync(f, 'utf8');
  text = fillFigures(text, named, rel);
  if (text.includes('<!-- certification-table:start -->')) {
    // In docs/ (the site, built by Jekyll) the links are absolute, and the table stands clear of
    // its markers by a blank line: kramdown reads no table straight after an HTML comment.
    const site = rel.startsWith('docs/');
    const body = table(site ? 'https://github.com/MihrabHQ/mihrab-methods/blob/main/' : '', site);
    text = fillBlock(text, 'certification-table', site ? `\n${body.replace(/\n+$/, '')}\n` : body, rel);
  }
  if (text.includes('<!-- authorities-list:start -->')) {
    const list = AUTHORITY_ORDER.map(id => `${AUTHORITY_NAMES[id].short} (${AUTHORITY_NAMES[id].authority})`).join(', ');
    text = fillBlock(text, 'authorities-list', `- Authorities (${AUTHORITY_ORDER.length}): ${list}.`, rel);
  }
  outputs.set(rel, text);
}
outputs.set('docs/certification.svg', badgeSvg(cert));

let stale = 0;
for (const [rel, text] of outputs) {
  const f = path.join(ROOT, rel);
  const have = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
  if (have === text) continue;
  if (CHECK) {
    console.error(`${rel} is not what certification.json says — run node scripts/readme.mjs`);
    stale++;
  } else {
    fs.writeFileSync(f, text);
    console.log(`wrote ${rel}`);
  }
}
if (stale) process.exit(1);
