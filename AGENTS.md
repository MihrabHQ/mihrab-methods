# AGENTS.md — read this before you change anything

For everyone who works here: Claude and other AI agents, contributors and the
maintainer. Short on purpose; the depth is in [README.md](README.md),
[CONTRIBUTING.md](CONTRIBUTING.md) and `docs/`.

## 1. What comes first

1. **No method prints a time off its authority's published timetable.** A
   method is used only at **0** times off (`certification.json`). Apps,
   the Mihrab app first among them, show these times to people praying.
2. **Installed apps keep working.** The Mihrab app reads `certification.json`
   and `data/corrections/<authority>.json` from `main` at run time.
3. **What the repository says is true**, and every figure in it is generated.
4. Everything else.

## 2. Hard rules

- **Straight to `main`.** Commit and push to `main`; no pull request unless
  there is a reason to hold the change back (it waits on the maintainer's
  decision, a release is being published, it comes from outside). The
  checks pass locally before the push; CI on `main` is watched after it, and
  a red job is fixed or reverted at once.
- **Commits are authored by the maintainer alone** — no `Co-Authored-By`,
  session links or "Generated with …" lines, in commits or PR bodies.
- **No timetable is ever committed**, and nothing here says how the reference
  tables are obtained. `hijri.json` names each calendar's authority, never the
  page its months are read from.
- **`hijri.json` is written by a job** (the months, `basis`, `fit`), and its
  calendars (ids, names, `before`, `sources`) by hand. A month there is one
  the authority printed or announced, never a prediction; `basis: sighting`
  is claimed only where every month is an announcement, because apps take
  such a calendar's Ramadan as announced. `tools/hijri-check.ts` is what
  must hold of it (the moon, the month lengths, no sighting ahead of its
  evening); the tests run it on the checkout and the feed check on main.
  After a change by hand, move `updated` on: apps take only a newer file.
- **`src/hijri.ts` is the reader installed apps carry** (the app copies it),
  and it reads `main` for years after a release. So `hijri.json` only
  grows: new calendars, new optional fields; never another meaning for a
  field, never another `schema` number (a reader refuses it and stays on
  what it has) — what would break the reader goes in a new file. And the
  reader only learns: it may come to use a new optional field, never to
  need one. `test/hijri.test.ts` reads a file that has grown every allowed
  way; a better prediction for a month not printed yet goes in `predicted`,
  which every reader already lays in, and needs no app update. They stay outside (`MIHRAB_TABLES`, default `.tables`).
- **The feed's shape is a contract**: add fields to `certification.json`,
  a correction list or `hijri.json`, never rename or remove one; `schemas/` and
  `test/schemas.test.ts` hold it.
- **A change that changes what a method prints** — the formula, a point, a
  rounding — raises its revision (`src/methods/revisions.ts`), needs a new
  correction list and `npm run certify` at 0 off, `npm run vectors`, and a
  `CHANGELOG.md` line saying what changed in the output. Then copy the method
  into the Mihrab app with the same revision, and make the same change in
  every port under `ports/` (each names its revisions; `ports.yml` fails a
  port that was missed).
- **A method pack is code installed apps run** ([docs/packs.md](docs/packs.md)).
  After any change to a method, its places or its revision: `npm run packs`
  (preflight fails while the packs are behind the source). Never edit a file
  under `packs/` by hand but `packs/keys.json` and the index's list of withdrawn packs; never move the signing
  key out of the `method-packs` environment, weaken that environment's rules,
  or sign anywhere but `.github/workflows/packs.yml`. The index's shape is a
  contract like the feed's.
- **No hand-typed figures.** Write `<!--fig:<key>-->…<!--/fig-->` and run
  `npm run readme`; a figure the record lacks belongs in `tools/certify.ts`.
  Wording: "matches the published timetable of …", never "official"; no "the
  only" or "the first"; independent of every authority.
- `scripts/figures.mjs` is also the Mihrab app's (synced as
  `scripts/copy/figures.js` there): after changing it, sync the app.
- **Publishing to npm is automatic** (`.github/workflows/release.yml`):
  on every push to main and daily, `scripts/release-check.mjs` compares the
  package with npm's and releases when the content changed or npm's
  certified span is about to run out — minor for a new revision or entry
  point, patch otherwise, CHANGELOG rolled, provenance attached, then the
  commit and tag. Don't bump `version` or tag by hand; write the CHANGELOG
  line under "Unreleased" and push. A major version (an entry point
  removed) is never automatic: the job holds it and says so.
- **Scheduled workflows run only here**: every job of one begins
  `if: github.repository == 'MihrabHQ/mihrab-methods'`, as a copy of this
  repository runs its schedules too (`test/workflows.test.ts`).
- **The public API** is `src/server.ts` at the edge (`api/worker.ts`,
  Cloudflare Workers), deployed by the same workflow from main after every
  green push; `tools/serve.ts` serves the same handler on Node.

## 3. Before you say you are done

```sh
npm run preflight   # typecheck, tests, the README/docs figure check
```

With the reference tables present the tests include the full check against
them (about 25 minutes); without them those tests skip — say which you ran.
Report what you did not verify, and anything the maintainer must decide.

## 4. Where things are

| What | Where |
|---|---|
| The methods | `src/methods/` |
| The calls apps use | `src/core/api.ts` |
| Places and their points | `src/authorities/`, `data/places/` |
| The check and the record | `tools/verify.ts`, `tools/certify.ts`, `certification.json` |
| Correction lists | `tools/corrections.ts`, `data/corrections/` |
| Method packs | `src/pack.ts`, `tools/packs.ts`, `scripts/packs-sign.mjs`, `packs/`, [docs/packs.md](docs/packs.md) |
| Generated figures | `scripts/figures.mjs`, `scripts/readme.mjs` |
| The live feed, checked daily | `tools/feed-check.ts` (`npm run feed-check`), `.github/workflows/feed.yml` |
| Hijri calendars | `hijri.json`, `src/hijri.ts` (the reader), `schemas/hijri.schema.json`, `tools/hijri-check.ts`, `tools/new-moon.ts` |

## 5. When something goes wrong after a merge

The `feed` workflow reads what installed apps read — `certification.json`
and the correction lists on `main` — every day and after every change to
them, and fails when an app would refuse a list or fall back to the method
alone. A red `feed` badge in the README is the one thing here that needs
action at once: fix or revert on a branch, then check that
`npm run feed-check` passes before merging.

## 6. Adding an authority

1. **The method first, outside the registries**: `src/methods/<x>.ts`, pure
   functions of a point and a date that give the minute the timetable
   prints. Fit it against the reference tables until what is left is a
   minute here and there; a correction list only ever moves a time by one
   minute, so a difference of two is the method's (or a slip in the table,
   which is set aside and said in `docs/status.md`).
2. **Wire it**: `python3 scripts/new-authority.py <definition>.json` (its
   header says what the definition holds) writes the authority, its entry
   point and the registries. The places go in `data/places/`, each at the
   point the authority computes it at; a place may carry what the method
   needs of it (a horizon, its own minutes).
3. **The record**, in this order:
   `npm run embed && npm run corrections -- <x> && npm run certify -- <x> &&
   npm run vectors && npm run openapi && npm run readme && npm run preflight`.
   `certify` must print 0 off. `tools/vectors.ts` gets the dates that test
   the method's edges (a leap day, a clock change, a rule's first and last
   day).
4. **Where it is the default**: `src/locate.ts`, and the country's outline in
   `data/locate/countryOutlines.json` if the country is not drawn yet. Check
   that every listed place is found in its own country: small islands and
   border towns fall outside a coarse outline.
5. **The ports**: the same method in Python, Swift, Kotlin and Dart under
   `ports/`, each passing the vectors (0 off).
6. **The words**: its section in `docs/methods.md` and `docs/status.md`, a
   `CHANGELOG.md` line under Unreleased. Then push; npm and the API follow by
   themselves. The Mihrab app takes it in afterwards, by its own guide.
7. **Columns beyond the six** (optional): where a timetable prints more
   (Iran's sunset and midnight, Wifaqul Ulama's Shafi'i Asr), name them in
   `EXTRA_COLUMNS` (`src/core/compute.ts`), put their tables at
   `<tables>/<x>/v1/extra/<key>.json`, write their list with
   `npm run extra -- corrections <x>` (`data/corrections/<x>.extra.json`,
   embedded by `scripts/embed.mjs`), and `npm run certify` adds the `extra`
   entry. No revision moves; the six are untouched.

## 7. How long a method is certified, and the turn of the year

- A method is `certified` over the dates its tables were checked on
  (`certifiedFrom` to `certifiedUntil`) and `method-only` outside them: the
  same calculation, without the list, a minute off now and then. When an
  authority publishes more days the list is renewed and the span grows, with
  no release needed: installed apps read the list from `main`.
- **A table printed again every year** (Bulgaria's, the Maldives') is
  certified for every year from the first date checked, with
  `certifiedUntil` null: `REPEATS` in `src/core/compute.ts` names the year
  whose list stands for the others, by day of the year or
  (`REPEATS_BY_MONTH_DAY`) by month and day. `src/core/api.ts` and
  `test/api.test.ts` hold it; every port's correction lookup does the same.
  Claim it only for a table read as the same in more than one year.
- **A new year can be the one thing a year of tables did not show**: a
  method fitted on one year may need the year before's sun, or a parameter
  that changed in January. Before a list grows into a new year, compare the
  method alone on the new year's days with the year before; a list that
  mends a whole year a minute at a time is a method that no longer fits, and
  the answer is a new revision, not a longer list.
- Dates the method names itself (a calendar's Ramadan, days computed on the
  day before's sun) are listed in the method only as far as they were read.
  Say in the method how far, and extend them with the tables.
