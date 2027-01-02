# Changelog

Each method has a **revision** (`src/methods/revisions.ts`), raised whenever
a change to it, or to the points it computes its places at, changes what it
prints. A correction list is written for one revision, and an app applies a
list only to the revision it computes. This file says what each revision
changed in the output. Package versions follow semver for the API; a
revision bump is at least a minor version.

## Unreleased

No method changed; no revision raised.

## 1.45.0 — 2027-01-02

- **Kazakhstan, revision 3** (`kazakhstan`): Alatau from 4 August to 31 December 2027 with three minutes of margin again, as on its other days: sunrise two minutes later, Dhuhr, Asr and Maghrib two earlier than revision 2 gave. The Administration's site had printed those days with five on 1 January 2027, and put the three back on 2 January. Nothing else changes. `margin` is still taken, and no day has an `otherMargin` now.

## 1.44.4 — 2027-01-02

No method changed; no revision raised.

- Cape Town (MJC): 7 corrections added.
- docs changed (1 file: docs/methods.md).

## 1.44.3 — 2027-01-02

No method changed; no revision raised.

- Austria (IGGÖ): 1 correction added, the list now covers 1 Mar 2023 to 31 Jul 2027.

## 1.44.2 — 2027-01-02

No method changed; no revision raised.

- Oman: the list now covers 1 Jan 2024 to 31 Dec 2029.

## 1.44.1 — 2027-01-01

No method changed; no revision raised.

- the library changed (2 files: dist/cjs/core/types.d.ts, dist/esm/core/types.d.ts).
- schemas changed (1 file: schemas/certification.schema.json).

## 1.44.0 — 2027-01-01

- **South Africa (MJC), revision 3** (`mjc`): Cape Town at −33.9204°, 18.4213°, a hundred metres from revision 2's point. Without its list the method is off on 2 of the 558 times read instead of 8: a few sunrises and one Fajr are a minute earlier. With the list nothing changes.

## 1.43.0 — 2027-01-01

- **South Africa (MJC), revision 2** (`mjc`): Asr by the rule the council's published times follow — the noon shadow from Spencer's declination for the day of the year, the hour angle from the sun at 0h — and Cape Town at −33.92°, 18.42°. Asr is a minute earlier on most days of October and a minute later on most of January than revision 1 gave without its list; the list is 8 entries instead of 53.
- **Kazakhstan, revision 2** (`kazakhstan`): Alatau from 4 August to 31 December 2027 as the Administration prints it, with five minutes of margin: sunrise two minutes earlier, Dhuhr, Asr and Maghrib two later. Nothing else changes. `margin: 'usual'` (`&margin=usual` over HTTP) gives the three minutes of its other days, and `otherMargin` says on which days there is a choice.
- **Indonesia, revision 3** (`indonesia`): Jakarta's five cities, each with its own times, as the ministry now lists them; `indonesia:195` is Central Jakarta. Seven places the ministry no longer lists (Tambelan, Pekajang, Serasan, Midai, Laut, Sofifi and the old Yapen Waropen) stay, and from 1 March 2027 answer `method-only`, with the reason in `apart`.

## 1.42.0 — 2027-01-01

- **Saudi Arabia, revision 2** (`saudi`): the nineteen dates of 2028 on which the Umm al-Qura calendar's service computes with the sun of the day before, as it does on the dates listed for 2026 and 2027. Nothing changes before 28 January 2028; on those dates the method is a minute nearer the calendar's, and the calendar is certified through 2028.
- Kazakhstan is certified through 2028. Alatau's rows from 4 August to 31 December 2027 are set aside: the site gives the town another margin for those days alone.

## 1.41.3 — 2027-01-01

No method changed; no revision raised.

- Türkiye Takvimi: 441 corrections added, 1 taken out.

## 1.41.2 — 2027-01-01

No method changed; no revision raised.

- Türkiye Takvimi: 441 corrections added, 1 taken out.

## 1.41.1 — 2027-01-01

No method changed; no revision raised.

- Hijri months, Saudi Arabia — Umm al-Qura: 12 months added, 9/1449 (from 28 Jan 2028) to 8/1450.

## 1.41.0 — 2027-01-01

- **Egypt, revision 2** (`egypt`): the points the Survey Authority computes at since 1 January 2027. It changed them for 37 of its 77 places, and the method follows; nothing else of it changed. Taba, which it now puts half a degree further east, where the town is, is 2 to 3 minutes earlier and certified for 2027 (its 2026 days are the method's own from now on, 2 to 3 minutes before 2026's table). Elsewhere a certified time is what it was: the correction list, written again for this revision, gave those minutes before and the points give them now. Past the list's last day, and in an app without the list, the 37 places are up to a minute nearer the Authority's.

## 1.40.6 — 2027-01-01

No method changed; no revision raised.

- Cape Town (MJC): 26 corrections added, the list now covers 1 Oct 2026 to 31 Jan 2027.
- docs changed (1 file: docs/methods.md).
- mjc: npm's certified span ends 2026-12-31 (past), main's reaches 2027-01-31.

## 1.40.5 — 2027-01-01

No method changed; no revision raised.

- Albania: 1,122 corrections added, the list now covers 1 Jan 2026 to 31 Dec 2027.
- Pakistan (Banuri Town): 4 corrections added, the list now covers 1 Jan 2026 to 28 Feb 2027.
- Indonesia: 2,029 corrections added, the list now covers 7 Oct 2026 to 31 Mar 2027.
- albania: npm's certified span ends 2026-12-31 (past), main's reaches 2027-12-31.
- banuri: npm's certified span ends 2026-12-31 (past), main's reaches 2027-02-28.

## 1.40.4 — 2027-01-01

No method changed; no revision raised.

- Hijri months, Albania — Muslim Community of Albania: 4 months added, 9/1448 (from 8 Feb 2027) to 1/1449.

## 1.40.3 — 2026-12-31

No method changed; no revision raised.

- **Egypt is certified through 2027**, but for Taba and for Beni Suef's 31 December. The Authority computes Taba half a degree further east from 2027, 2 to 3 minutes earlier than this revision does, and prints Fayoum's row for Beni Suef on that one day. There the answer is the method's own, `status: 'method-only'`, with the reason in the new optional `DayTimes.apart`; `apartOn` and `APART` give the same, and `certification.json` counts the rows under `setAside.apart`.
- **Morocco is certified to 9 January 2027**, the days the Ministry has published.

## 1.40.2 — 2026-12-31

No method changed; no revision raised.

- Hijri months, Malaysia — JAKIM: 13 months added, 8/1448 (from 10 Jan 2027) to 8/1449.

## 1.40.1 — 2026-12-27

No method changed; no revision raised.
- **The API answers a range of a year and a day at most.** `/v1/times` with a place took any `from` and `to`, worked out every day between them and held the whole answer before sending it; only the standard calculation's range had a limit. 1900 to 2200 was 84 MB for one request, from anyone. Both are now held to 367 days, and a date that is not `YYYY-MM-DD` is refused. The library's own `timesForRange` is unchanged.
- **The ports (Python, Swift, Kotlin, Dart):** Diyanet's method printed one time a minute late on 47 of 12.4 million place-days, where a time before midnight UTC lay within a millisecond of the half minute. Found by comparing every listed place on every certified day; two of those places are in the sample every port is held to now. The TypeScript library was right.

## 1.40.0 — 2026-12-24

- **Tunisia, revision 6** (`tunisia`): Fajr and Isha keep each place's horizon allowance in 2027. The Institut National de la Météorologie's first answers for 2027 were a plain 18° everywhere, and revisions 3 to 5 followed them; by 24 December 2026 it had changed them, and its 2027 has the allowance again at every place. From 1 January 2027 Fajr is earlier and Isha later than revision 5 gave: about a minute on the coast, four to five in the highlands, up to eight there in June. No time before 2027 changes, nor any Dhuhr, Asr or Maghrib. `Place` gains `dipDegFrom`, the first year `dipDegEarlier` applies to (twenty places around Kairouan and Sidi Bouzid, a plain 18° in 2026 alone). `REVISIONS` has `tunisia: 6` in every port.

## 1.39.9 — 2026-12-23

No method changed; no revision raised.
- **Docs:** guides for the Maldives, Sri Lanka, Austria (IGGÖ) and Cape Town (MJC), linked from the tables, the site's navigation and `llms.txt`; method packs and `hijri.json` are reachable from the site, the README and the guides on staying current; the reference lists the columns beyond the six (`extra`), the certification calls, the Hijri reader and `publishedAs`; the JavaScript guide names every entry point.

## 1.39.8 — 2026-12-22

No method changed; no revision raised.

- Cape Town (MJC): 4 corrections taken out.

## 1.39.7 — 2026-12-22

No method changed; no revision raised.

- The reader of `hijri.json` that apps carry is part of the library.

## 1.39.6 — 2026-12-22

No method changed; no revision raised.

- Hijri months, Albania — Muslim Community of Albania: 1 month taken out.
- `hijri.json`'s schema: each calendar says how it begins a month.

## 1.39.5 — 2026-12-22

No method changed; no revision raised.

- **`hijri.json`: the Hijri month starts eight authorities print** — Morocco's Ministry of Habous, Umm al-Qura, Diyanet, JAKIM, Brunei's Ministry of Religious Affairs, Cape Town's Muslim Judicial Council, Jamia Banuri Town and the Muslim Community of Albania — each with the rule its unprinted months are predicted by, its name in thirteen languages, and the Mihrab sources that follow it. Kept current by a job; in the package and on `main` beside the certification record, for apps to read without an update (`schemas/hijri.schema.json`). Each calendar says how it begins a month (`basis`: by sighting, so its months are announcements, or calculated ahead) and how many of its months each prediction rule gives alone (`fit`). The reader apps use is in the library (`parseHijriFeed`, `hijriCalendarFor`, `settleHijriStarts` and the rest of `src/hijri.ts`): it ignores what it does not know and drops only a calendar it cannot honour, so the file can grow — a calendar for a country (`countries`), the authority whose announcements a calendar gives (`announces`), a better prediction (`predicted`) — without an app update. No month is served that the moon rules out, or that a calendar by sighting names before its evening (`tools/hijri-check.ts`, in the tests and the daily feed check).

## 1.39.4 — 2026-12-21

No method changed; no revision raised.

- Indonesia: 162 corrections added, 170 taken out.

## 1.39.3 — 2026-12-20

No method changed; no revision raised.

- Türkiye Takvimi: 36 corrections added, 3 taken out.

## 1.39.2 — 2026-12-20

No method changed; no revision raised.

- **Sweden's two timetables are two authorities** ([docs/status.md](docs/status.md#sweden)): `sweden` is Islamiska Förbundet's timetable and only that — its 108 towns, held to its own tables — and the 159 places Diyanet itself lists in Sweden are now among `diyanet`'s (`placesOf('diyanet')`, by Diyanet's own record numbers, Isha at 16°), held to Diyanet's tables as a check of their own (`diyanet`'s second). No time changes: it is the same method at the same points, and Diyanet's correction list gains their entries. Sweden's list keeps a copy of those entries, since apps made before the two were parted read Diyanet's Swedish places from it; `test/corrections.test.ts` holds the copy to Diyanet's list. An app can now offer a reader in Sweden either, and Diyanet's method pack computes Diyanet's Swedish places.

## 1.39.1 — 2026-12-19

No method changed; no revision raised.

- **Method packs say what is the method's to say about their lists** ([docs/packs.md](docs/packs.md)): a pack for a table printed again every year names the year whose correction entries stand for the others (`repeats`: Bulgaria's, the Maldives', Sri Lanka's), and a pack whose timetable prints columns beside the six names them (`extraColumns`: Wifaqul Ulama's and the ACJU's second Asr, Iran's sunset and midnight). With them an app can compute every authority from its pack and its lists alone; `test/packs.test.ts` does exactly that for all 28 and holds the result to the certified answer. Both are additions: no member of a pack was renamed or removed, and no time any pack gives has changed. A pack's data (its places) is now carried as text the engine parses as JSON rather than as a literal it compiles: Diyanet's pack, with 8,318 places, took 0.6 s to evaluate on a phone's engine. Every pack's file changed (the two members are in the code they share, and the data's form), so the index's serial rises.

## 1.39.0 — 2026-12-19

- **Tatarstan, revision 2** (`tatarstan`): whether the 18° twilight forms is asked of the sun at its lowest (its altitude at the lower transit after the day's noon for Isha, before it for the dawn), as the Administration's timetable does, where revision 1 asked whether the 18° hour angle had a solution at the dusk's own moment. The two part only on a day the sun grazes 18°: in 2026 and 2027 only Bugulma on 9 May 2027, whose Isha revision 1 put at 21:47 and the timetable prints at 20:47 (Maghrib + 90); revision 2 prints 20:47. No other time of 2026 or 2027 changes, and the correction list for 2026 is the same; the list now covers 2027 too, certified at 0 off. `REVISIONS` has `tatarstan: 2` in every port.

- **Method packs** ([docs/packs.md](docs/packs.md)): each authority's method and places as one file of code under `packs/`, with sample answers to test it against and an index of them all by hash, signed with Ed25519. An app that reads them can take a new revision of a method without a new version of the app; the Mihrab app does, from the version after 2.46. Built by `npm run packs`, the same bytes on every machine, and held to the library's own answers at every place. Not part of the npm package.

## 1.38.2 — 2026-12-13

No method changed; no revision raised.

- **Indonesia: three regencies that answered for a neighbour.** North Labuhanbatu (32) and North Padang Lawas (40) had their parent regency's coordinates (Labuhanbatu's, Padang Lawas's), and Nias (35) stood 30 m from Gunungsitoli (50), the city split from it; `nearestPlace` gave a reader there the other place. Each now stands at the point the Ministry computes it at, its seat (Aek Kanopan, Gunung Tua, Gido). The times computed for each place are unchanged.

## 1.38.1 — 2026-12-13

No method changed; no revision raised. The correction lists and the certification record as of 2026-12-13 (bulgaria: npm's certified span ends 2026-12-31; main's reaches 2027-01-31).

## 1.38.0 — 2026-12-13

- **South Africa: the Muslim Judicial Council (`mjc`, revision 1).** Its Cape Town salaah times: the Muslim World League's convention with the PrayTimes arithmetic, certified on October and December 2026 (372 times, 0 off; 30 corrections). `defaultAuthorityFor` answers `mjc` within 60 km of Cape Town.
No existing method changed; a new authority, so the next release is a minor version.

## 1.37.1 — 2026-12-13

- **Sri Lanka: the Hanafi Asr, certified** (no revision moves): ACJU's Hanafi Asr column is held to the table by an extra list (`data/corrections/srilanka.extra.json`, one year's, repeated by month and day like the main list; `asr: 'hanafi'`), 0 off. An extra list now repeats where its authority's main list does. **Tunisia:** the 2027 tables of all 258 delegations (no point moved).

## 1.37.0 — 2026-12-13

- **Austria: IGGÖ, an entry of its own** (`iggo`, revision 1): the Islamische Glaubensgemeinschaft in Österreich's unified prayer times for its nine cities, which are Diyanet's tables — Diyanet's method at Diyanet's points, Linz at Diyanet's Leonding (which Diyanet's own Linz is not, by up to a minute). Held to IGGÖ's published times. `defaultAuthorityFor` answers `iggo` in Austria (it answered `diyanet` in 1.36.1), and `PublishedName` gains `authority` (`publishedNameAt('diyanet', …)` in Austria names IGGÖ and `iggo`).

## 1.36.1 — 2026-12-13

No method changed; no revision raised.

- **Austria: IGGÖ, Diyanet's tables under the name Austria knows.** The Islamische Glaubensgemeinschaft in Österreich's unified calendar is Diyanet's tables for its nine cities, to the minute. `defaultAuthorityFor` now answers `diyanet` in Austria (its outline is new), and `publishedNameAt(authority, lat, lng)` with `PUBLISHED_AS` (`mihrab-methods/locate`) gives the name to show there — IGGÖ; `GET /v1/authority` answers it as `publishedAs`.

## 1.36.0 — 2026-12-13

- **Sri Lanka, revision 1** (`srilanka`): the All Ceylon Jamiyyathul Ulama's table for 13 zones, printed again every year by the month and the day — the precise sun of 1972, each zone's point and minutes; never more than a minute off, the correction list the rest.

## 1.35.0 — 2026-12-13

- **Tunisia, revision 5** (`tunisia`): all 258 delegations the Institut National de la Météorologie gives times for, each at its own point with its own allowance — 232 places added to the 26 of the earlier revisions, which keep their numbers and values. On 2026 and 2027, 99.26 % of the times are on the minute and none is more than a minute off.

## 1.34.1 — 2026-12-13

- **Extra printed columns, certified** (no method's revision moves): Iran's sunset and midnight are on `timesFor`'s answer as `extra.sunset` and `extra.midnight`, and Wifaqul Ulama's Shafi'i Asr (`asr: 'shafii'`) is held to its timetables — each by a correction list of its own (`data/corrections/tehran.extra.json`, `wifaq.extra.json`) and an `extra` entry in certification.json, 0 off: 45,260 and 58,400 times. `npm run extra -- corrections <authority>` writes the lists; `npm run certify` checks them. TypeScript and the HTTP API; the ports give the six times as before.
No method changed; no revision raised.

## 1.34.0 — 2026-12-13

- **Oman, revision 1** (`oman`): the Ministry of Endowments and Religious Affairs' times for 86 places, the Ministry's own arithmetic — every published time on the minute, no correction list.

- **Docs and README links:** linked covered authority names in the certification tables (in `README.md` and on the docs site) to their guide pages, and added guides for Algeria, Tunisia, Türkiye Takvimi, Iran (Tehran), and Kazakhstan, Tatarstan & Russia.

## 1.33.3 — 2026-12-12

No method changed; no revision raised.

- **HTTP API discovery (`GET /`):** added `site` (`https://mihrabhq.github.io/mihrab-methods/`) to the root JSON response and RFC 8631 `Link` headers (`service-desc` for `/openapi.json`, `service-doc` for the docs site).

## 1.33.2 — 2026-12-12

No method changed; no revision raised.

- **Docs, package metadata and `llms.txt`:** tightened descriptions across npm, PyPI and the documentation site, expanded npm/PyPI authority keywords, generated `docs/llms.txt`'s authority list from `certification.json` via `scripts/readme.mjs`, added Swift Package Manager setup to the README, added `docs/assets/social-preview.png` and `SoftwareSourceCode` JSON-LD, added issue templates for new authorities and bug reports, and added developer guides for Saudi Arabia (Umm al-Qura), Indonesia (Kemenag), Morocco (Habous), and the United Kingdom (Wifaqul Ulama).

## 1.33.1 — 2026-12-12

- **A table printed again every year is certified for every year.** Where the
  authority reprints one table (Bulgaria, the Maldives — `REPEATS`), a date
  past the span checked now answers `status: 'certified'` and `strict` no
  longer refuses it: the table and its correction list are the same every
  year. The answer's `certifiedUntil` is null for these; dates before the
  first one checked stay `'method-only'`. No times change.

## 1.33.0 — 2026-12-12

- **Maldives, revision 1: a twenty-fourth method.** The Ministry of Islamic
  Affairs' prayer times for its 42 island groups: `mihrab-methods/maldives`,
  authority `maldives`. The Ministry prints one table again every year, by
  the month and the day; the method takes the precise apparent sun of 1970
  on the same month and day at noon on the islands' clock, Dhuhr at the
  transit, Fajr 19.2°, sunrise 1.6°, Maghrib 1.8°, Isha 19.6°, Asr at one
  shadow, at each group's own point with the group's own minutes
  (`Place.prayerMinutes`, new), rounded to the nearest minute
  (docs/methods.md). Certified over 2026–2028, 0 of 276,144 off; the method
  alone is on 90.5 % of the times and its correction list, 2028's, stands
  for every year: a correction list can now repeat by the month and the day
  (`REPEATS_BY_MONTH_DAY`, `CorrectionList.correction`'s `monthDay`, in
  every port). `defaultAuthorityFor` answers `maldives` across the atolls.
  In every port (`maldives_minutes` / `maldivesMinutes`, `REVISIONS` with
  `maldives: 1`). No other method's output changes.

## 1.32.0 — 2026-12-12

- **Norway, revision 1: a twenty-third method.** The times Islamsk Råd
  Norge publishes at bonnetid.no, for the 358 places of the Council's own
  list (Norway's municipalities and Svalbard): `mihrab-methods/norway`,
  authority `norway`. Two methods, the south's and — north of 63.5° N —
  the north's, on NOAA's sun with every event rounded to its second and
  cut to its minute: in the south Fajr at 16° and Isha at the red
  twilight's end (15°) while they hold, a held dawn and a line to 21 June
  when they do not; in the north the times kept within three hours of
  midnight, Makkah's intervals from noon through the light nights and the
  polar night, and straight lines into and out of them
  (docs/methods.md). Certified over 2026–2027, 0 of 1,568,040 off, the
  method alone on all but 67. `certification.json` gains a `norway` entry
  and `data/corrections/norway.json` is new; `defaultAuthorityFor`
  answers `norway` in Norway and on Svalbard (its outline whole;
  Finland's and Russia's strips extended). In every port
  (`norway_minutes` / `norwayMinutes`, `REVISIONS` with `norway: 1`).
  The test vectors gain Norway’s regimes at six places. No other
  method's output changes.

## 1.31.0 — 2026-12-11

- **Saudi Arabia, revision 1: a twenty-second method.** The prayer times of
  the Umm al-Qura calendar's own service (King Abdulaziz City for Science
  and Technology) for the 173 cities the calendar's site lists:
  `mihrab-methods/saudi`, authority `saudi`. The precise apparent sun;
  Dhuhr at the transit; Fajr at 18.5° and Asr on the declination of 21 h
  UT; sunrise and Maghrib at 0.8333°; a second's margin and every time
  rounded to the safe side; Isha ninety minutes after Maghrib, 120 in
  Ramadan; and, on 38 listed dates of 2026–2027, every time on the day
  before's sun (`docs/methods.md`). With its correction list the method
  matches every printed time of 2026 and 2027 at every city.
  `certification.json` gains a `saudi` entry and
  `data/corrections/saudi.json` is new; `defaultAuthorityFor` answers
  `saudi` in Saudi Arabia (its outline whole; Yemen's, Oman's, Iraq's and
  Bahrain's strips extended). In every port (`saudi_minutes` /
  `saudiMinutes`, `REVISIONS` with `saudi: 1`). No other method's output
  changes.
- **`scripts/new-authority.py`** finds the import line of a method file
  that already imports more than one name, and puts the new authority's
  branch above whichever authority comes first in `compute.ts`.

## 1.30.0 — 2026-12-10

- **Tunisia, revision 4: the Institute's sun changes in 2027.** Its 2027
  times stand up to four seconds later than revision 3's sun gives, every
  prayer of a day alike, by an amount that follows the season. They are
  Meeus's apparent sun with the aberration left out of its longitude, for
  both its declination and its equation of time, and without the
  Institute's ripple of the years before. From 1 January 2027 revision 4
  takes that sun (`TUNISIA_SUN_FROM` in `src/methods/tunisia.ts`): the
  method alone is on the minute for 99.50 % of the 2027 times at all
  twenty-six places (Dhuhr 99.98 %), where revision 3 was 97.50 %, and the
  2027 correction list falls from 1,188 entries to 238. 2025 and 2026 are
  unchanged. Same change in every port (`meeusApparentSun` gains an
  `aberration` switch, on by default).

## 1.29.3 — 2026-12-09

No method changed; no revision raised.

- Tunisia: 882 corrections added.

## 1.29.2 — 2026-12-09

No method changed; no revision raised.

- **Bulgaria: the correction list stands for every year the table is reprinted.**
  The Office's table is 2026's, day of the year for day of the year, every year
  (the Internet Archive's captures, 2020–2025), and the method already takes
  2026's sun on that day. So outside the list's span, a Bulgarian date now takes
  2026's correction for the same day of the year: 2027 and later are the table to
  the minute instead of the method alone (97.7 %). Inside the span, nothing
  changes; no other authority is affected. `status` stays `'method-only'` past the
  span. `CorrectionList.correction` takes an optional `repeatsYear`; the Python,
  Swift, Kotlin and Dart ports do the same, held by two new vectors (Aytos,
  2025-02-24 and 2027-02-04). The vectors' Tunisia dates follow the span the
  list renewal of 1.29.1 gave it.

## 1.29.1 — 2026-12-09

No method changed; no revision raised.

- Tunisia: 274 corrections added, the list now covers 1 Jan 2025 to 31 Dec 2027.

## 1.29.0 — 2026-12-08

- **Qatar, revision 3: the kept table's sun, point and hand-set minutes.**
  Fitted on the House's whole 2026 year (its server, January to June
  included) with every margin a whole minute: Meeus's sun of the same month
  and day of 2009, 6.7 hours before the date begins (revision 2: 2007, six
  hours on — the years around fit within a few times, this one best), at
  Doha's 25°17′ N, 51°32′ E (was 25.29°, 51.53°), and Maghrib a minute later
  on 13–16 and 25–27 September every year, which the House's server for
  2025–2028 and its printed calendars of 1445 and 1448 all carry
  (`QATAR_KEPT_MAGHRIB`). The method alone on the certified days: 96.48 % →
  98.24 % (revision 1: 95.39 %); on a 2027 that is the kept table 98.45 %;
  every remaining miss a minute, within three seconds of the rounding edge
  but for two Asr times in April. Same change in every port.

## 1.28.0 — 2026-12-08

- **Qatar, revision 2: the Calendar House's times are a kept table.** Its
  own server's Doha years 2025–2028 print the same Fajr, sunrise and Maghrib
  on the same date every year, Ramadan aside. Revision 2 computes with one
  year's sun (Meeus's of the same month and day of 2007, six hours on),
  whole-minute margins (Fajr −1, sunrise 0, Dhuhr +1, Asr +1, Maghrib +2),
  Asr's shadow from noon's declination, and Maghrib a minute later in
  Ramadan as the House dates it (`QATAR_RAMADAN`, 1446–1449). On the
  certified days (16 June – 31 December 2026) the method alone goes from
  95.39 % to 96.48 %; on the House's 2026 year, January to June included, it
  is 97.6 %; on a 2027 that is the kept table, 97.4 % against revision 1's
  89.5 %. Dhuhr and Asr carry their minute from 1 Muharram 1448 (16 June
  2026) on, as the House's note says. Same change in every port; vectors gain
  Qatar's Ramadan, 1447 and 29 February dates.
No method changed; no revision raised.

## 1.27.0 — 2026-12-08

- **Bulgaria, revision 2: the table is reprinted, so the sun is always
  2026's.** The Grand Mufti's Office prints the same table every year: the
  Internet Archive's captures of its page from September 2020 to 2025 are
  the 2026 table, day of the year for day of the year (a leap year's dates
  from 1 March take the next day's row). Revision 2 takes the sun of the
  same day of the year in 2026 (`BULGARIA_SUN_YEAR` in
  `src/methods/bulgaria.ts`) whatever the year; revision 1 took each year's
  own and would have been a minute off on about a fifth of 2027's times —
  on the captured years it was off 18–61 %, revision 2 2.2 % alone (the
  same days of the year as 2026's correction list). 2026's output is
  unchanged; the output changes from 1 January 2027 on. Same change in every
  port.

## 1.26.0 — 2026-12-08

- **Türkiye Takvimi, revision 2: its 2027 year, which is computed with the
  2026 sun.** The calendar's 2027 year (31 December 2026 → 2 January 2028)
  takes the sun of the same month and day a year earlier, the 2026 sun on
  2027's dates; its 2026 year takes each date's own. Revision 1 gave 2027's
  own sun and was off the 2027 year on 22–27 % of its times (a minute, in a
  seasonal pattern: Sabâh late in spring and early in autumn); revision 2 is
  off 0.06–0.10 % of them alone, as 2026 was. The output changes from
  31 December 2026 on (`SUN_YEARS_BACK` in `src/methods/turkiyeTakvimi.ts`;
  a year not yet read follows the latest one read). 25 cities' points and
  temkins refitted to both years together. Certified over 31 December 2025
  → 2 January 2028, 0 of 3,608,568 times off; the method alone 99.953 %,
  with 1,685 corrections. The same change in the Python, Swift, Kotlin and
  Dart ports.

## 1.25.2 — 2026-12-07

No method changed; no revision raised.

- Indonesia: 50 corrections added, the list now covers 7 Oct 2026 to 28 Feb 2027.

## 1.25.1 — 2026-12-03

No method changed; no revision raised.

- Morocco: 264 corrections added, the list now covers 27 Aug 2026 to 31 Dec 2026.

## 1.25.0 — 2026-11-23

- **Sweden: checked against Islamiska Förbundet's real 2027, and all of its
  2026.** Its site's day widget answered a 2027 date with 2026's row; its
  month tables hold the year itself. Those are what is compared now, with
  the widget's rows kept as what they were — 2026's — so the check runs
  from 1 January 2026 to the end of 2027: 465,996 times at 108 towns, the
  method alone off on 83. The correction list gains one entry, sunrise at
  Munkedal on 21 September 2027, a minute earlier; nothing else in it
  changes. No revision raised: the method is unchanged.
- **Tunisia, revision 3: 2027 at a plain 18°, and the Institute's own sun.**
  The first days the Institute gave for 2027 (1–7 January, seen 23
  November 2026) drop the height allowance at Fajr and Isha at every place,
  as Kairouan and Sidi Bouzid lost theirs in 2026: Fajr up to five minutes
  later and Isha as much earlier at the high places (Le Kef, Kasserine, Aïn
  Draham), sunset unchanged. Revision 2 kept the allowance and was off on
  263 of those 364 times. Every place now carries its allowance as the
  earlier one, with 2026 as its last year (`dipDegEarlier`, `dipDegUntil`;
  `dipDeg` is 0), so **a date from 2027 on prints Fajr later and Isha
  earlier than revision 2 did, by up to five minutes**. And the calculation
  itself is closer in every year: the Institute's equation of time stands
  up to three seconds from Meeus's, the same way each year (a constant and
  six harmonics of the sun's mean longitude, `EOT_SERIES_SECONDS`), and it
  takes the sun of a time's own moment on the place's mean-time clock (four
  minutes later per degree east); seven places' allowances moved by 0.01°.
  **What changes in the output:** inside the certified dates nothing but
  the sunrise the Institute does not give (a minute, now and then) — both
  revisions print its minute there; beyond them, besides Fajr and Isha, a
  time in forty or so by one minute. The method alone was on the
  Institute's minute for 97.7 % of its times and is now on it for 98.97 %
  of 95,765, never more than a minute off, and the correction list fell
  from 2,156 entries to 986. Certified at 0 off, 1 January 2025 – 7 January
  2027, twenty-six places.
  Not explained yet: those first days of 2027 run about two seconds later
  than the two years before; the correction list carries the minutes that
  moves, and it is to be looked at again with more of 2027. In every port
  (`tunisia_eot_ripple` / `tunisiaEotRipple`), with the places' new fields
  as `placesOf('tunisia')` gives them. `data/corrections/tunisia.json` is
  the list for revision 3.

## 1.24.7 — 2026-11-17

No method changed; no revision raised. The correction lists and the certification record as of 2026-11-17 (docs changed (1 file: docs/methods.md)).

## 1.24.6 — 2026-11-17

No method changed; no revision raised.

- **Qatar: the whole year, from the Calendar House's own app.** The House's
  app reads Doha's times for the whole Gregorian year from the House's
  server, and mihrab-methods-data now takes them from there, daily, with the
  wall calendars and the home page checked against them: all 125 days held
  from those agreed to the minute. Doha's table runs 16 June – 31 December
  2026 without a gap, so the days 12 October – 10 November, until now inside
  the certified span unchecked, are checked. On the 74 days added, none of
  which the margins were read from, the method alone is exact on 417 of 444
  times (93.9 %) and never more than a minute off; the correction list puts
  them on the printed minute. A search for a rule the margins miss (Doha's
  point, the horizon, the rounding) found none exact on days it was not
  fitted on, so the method stays at revision 1.

## 1.24.4 — 2026-11-17

No method changed; no revision raised.

- Qatar: the list now covers 16 Jun 2026 to 17 Nov 2026.

## 1.24.3 — 2026-11-16

No method changed; no revision raised. The correction lists and the certification record as of 2026-11-16 (qatar: npm's certified span ends 2026-11-15 (past); main's reaches 2026-11-16).

## 1.24.2 — 2026-11-16

No method changed; no revision raised. The correction lists and the certification record as of 2026-11-16 (qatar: npm's certified span ends 2026-11-14 (past); main's reaches 2026-11-15).

## 1.24.1 — 2026-11-14

No method changed; no revision raised.

- Qatar: 1 correction added, the list now covers 16 Jun 2026 to 14 Nov 2026.

## 1.24.0 — 2026-11-13

- **Tunisia, revision 2: checked over two years.** The Institute's 2025
  times are now compared as well as its 2026 ones, and the method is
  certified over both (`docs/status.md`). They showed one change in the
  Institute's practice: through 2025 it lowered Fajr and Isha at Kairouan
  and Sidi Bouzid by the same horizon allowance as their sunset, as it does
  everywhere else; from 2026 those two places have Fajr and Isha at a
  plain 18°. A place now carries its earlier allowance and the last year it
  applies to (`Place.dipDegEarlier`, `Place.dipDegUntil`, in every port).
  What the method prints changes only for those two places, and only for
  dates up to the end of 2025; `REVISIONS` has `tunisia: 2` in every port,
  and `data/corrections/tunisia.json` is the list for revision 2.

No other method's output changes.

## 1.23.1 — 2026-11-12

- **A documentation site**, built from `docs/` at
  https://mihrabhq.github.io/mihrab-methods/ : guides for the prayer time
  API, the JavaScript library, offline use, calculation methods compared,
  Diyanet, Sweden and Islamiska Förbundet, a verification page (what was
  compared, the tolerance, the limits, adding an authority), examples for
  TypeScript, React Native, Flutter, Kotlin, Swift and Python, and an
  `llms.txt`. The README opens with what the library is for; the package
  descriptions and keywords on npm and PyPI say the same. The library and
  the API are as they were.
- **Two more guides on the site:** a mobile integration guide (React
  Native, Flutter, Swift, Kotlin: what to bundle, choosing the place,
  scheduling) and a comparison with Adhan JS and AlAdhan (what each is
  for, and what this library does not do). Two examples that passed a
  `Date` to `timesFor` are corrected: it takes a civil date.
- **Releases:** a change to the package's description, keywords or
  homepage is now a release (patch), since npm's page and search show
  only what a published version carries.

No method changed; no revision raised.

## 1.23.0 — 2026-11-12

- **`mihrab-methods/standard`: a calculated day where no authority
  answers.** `standardTimes({ lat, lon, date, tz, convention?, asr? })` gives
  the plain astronomical calculation by a named convention (`mwl`, `isna`,
  `egypt`, `karachi`, `ummalqura`) for any point, with `status:
  'calculated'` — never certified, held to no timetable. The time zone is
  the caller's to give. In the HTTP API, `/v1/times` takes
  `fallback=standard&tz=…` (and `convention=`): a point no authority here
  publishes for is then answered with that day instead of 404; every other
  answer is as it was.

No method changed; no revision raised.

## 1.22.1 — 2026-11-12

- **Qatar: the list runs to today again.** The Calendar House's monthly
  calendars after Rabi II 1448 are not posted yet, and the correction list
  had ended with the last one, on 11 October 2026. It now also takes the
  day the House's own home page gives for Doha, each day, until that
  month's calendar is read; the two days held so far are the method's own
  minutes. The days between 12 October and 10 November 2026 were never
  published in a form read here: the method's times for them are inside
  the span and were not checked. The method is unchanged.

No method changed; no revision raised.

## 1.22.0 — 2026-11-12

- **Tunisia, revision 1: a twenty-first method.** The prayer times of the
  Institut National de la Météorologie for twenty-six places — the
  governorates' seats, Aïn Draham and Rjim Maatoug: `mihrab-methods/tunisia`,
  authority `tunisia`. Dhuhr (seven minutes after the transit) and Asr on
  the sun of 0 h UT; Fajr and Isha at 18° and the sunset at 0.8333° with
  the horizon lowered by the place's allowance; Maghrib two minutes after
  sunset (`docs/methods.md`). With its correction list the method matches
  the published times of every place over the certified span. The
  Institute gives no sunrise: the method's is not checked.
  `certification.json` gains a `tunisia` entry and
  `data/corrections/tunisia.json` is new; `defaultAuthorityFor` answers
  `tunisia` in Tunisia. In every port (`tunisia_minutes` /
  `tunisiaMinutes`, `REVISIONS` with `tunisia: 1`). No other method's
  output changes.
- **`basis` says `unchecked` for a time a timetable does not print.** Iran's
  sheets print no Asr and no Isha, and Tunisia's Institute no sunrise: those
  times are the method's, held to no column, and were reported as `table`.
  They are `unchecked` now, as the Asr a timetable does not print already
  was. No time moves.
- **A scaffold for the next authority.** `scripts/new-authority.py` takes
  one small definition and writes the wiring an authority needs in every
  registry — the library's, the tools' and the four ports' — leaving the
  method, its ports and its words to be written; `test/registry.test.ts`
  fails when one registry disagrees with another (`CONTRIBUTING.md`).

No other method's output changes.

## 1.21.2 — 2026-11-12

- **United Arab Emirates: checked on two years.** The correction list now
  runs to 31 December 2027 (it ended with 2026), and the certification
  covers 2026 and 2027 for all 41 zones. The method is unchanged: the
  same revision, and no time it prints for 2026 moves.

No method changed; no revision raised.

## 1.21.1 — 2026-11-12

- **Each time says what it stands on.** A `PrayerTime` gains `basis`:
  `table` (inside the certified dates, the method gave the timetable's
  minute unaided), `corrected` (the correction list moved it a minute onto
  the timetable's minute), `method` (the method alone, the date being
  outside the certified dates) or `unchecked` (the method alone, with no
  column checked for it: the Asr the timetable does not print). The day's
  `status` is unchanged.
- **Asr by name, and the answer says which it carries.** `timesFor` takes
  `asr: 'printed' | 'shafii' | 'hanafi'` (the API: `asr=`), and `DayTimes`
  gains `asrShadow` (1 or 2). `'printed'`, the default, is the Asr the
  authority's timetable prints, as before: the Hanafi one for Tatarstan's,
  the Central Muftiate's, Jamia Banuri's and Wifaqul Ulama's. Their Shafi'i
  Asr can now be asked for (Banuri, Wifaq). `asrShadow: 2` still asks for
  the Hanafi Asr; for those four it used to return the printed Asr without
  its corrections and now returns it with them.

No method changed; no revision raised.

## 1.21.0 — 2026-11-12

- **The United Kingdom, revision 2: 2026 for nearly every town, and the
  edge of the summer twilight.** Wifaqul Ulama's 2026 timetables are now
  checked for all but two of its towns (they had been for ten), so the
  method is certified over two years. One night of them showed how the
  search for Fajr begins: from the sun of 0h UT, which on the last night
  of the twilight season, where the sun dips to 18° for a few minutes
  only, decides whether Fajr forms. With that the method needs fewer
  corrections and matches the published timetable of every town over the
  certified span (`docs/status.md`). What it prints changes only on such a
  night, by a few minutes; `REVISIONS` has `wifaq: 2` in every port, and
  `data/corrections/wifaq.json` is the list for revision 2.

No other method's output changes.

## 1.20.1 — 2026-11-12

- **Algeria south of the equator: Asr takes the noon shadow's length.** The
  Ministry's method signs the noon shadow, which is right in Algeria and
  wrong where the Sun passes north of the zenith: computed for a point
  south of the equator, Asr fell at Dhuhr or hours early. There the method
  now takes the shadow's length, as every other method does. No listed
  place is south of the equator, so nothing the method prints for Algeria
  changes and its revision stays; in every port.

No method changed; no revision raised.

## 1.20.0 — 2026-11-12

- **The API answers a point without being told the authority.**
  `/v1/times?lat=&lng=` (and `/v1/nearest`) with no `authority` use the one
  the point belongs to, and say so: `authorityFrom` (`location` or
  `request`) and `distanceKm`, the distance to the place whose times these
  are; `maxKm=` refuses beyond a distance. Where no authority here
  publishes for the point the answer is 404. `/v1/authority` gains `place`
  and `distanceKm`. Everything an answer had before is unchanged.
- **`defaultAuthorityFor` knows every authority.** It answered for Sweden,
  Morocco, Algeria, Indonesia and Türkiye only; now also Kazakhstan, Egypt,
  Brunei, Qatar, Kuwait, Jordan, Albania, Bulgaria, Pakistan, the Emirates
  and Iran by the country's outline, and Tatarstan's, the Central
  Muftiate's and Wifaqul Ulama's by the nearest place they list.
  `data/locate/countryOutlines.json` gains those countries and their
  neighbours' border strips (`scripts/outlines.py`).
- **The API is described**: OpenAPI 3.1 at `/openapi.json` and in
  `docs/openapi.json`, written from the table the handler dispatches on
  (`src/openapi.ts`), and its address and terms of use are in the README.

No method changed; no revision raised.

## 1.19.0 — 2026-11-12

- **The United Kingdom, revision 1: a twentieth method.** Wifaqul Ulama
  (Britain)'s yearly timetables for eighty-one towns: `mihrab-methods/wifaq`,
  authority `wifaq`. Fajr at 18°, Zuhr four minutes after the transit,
  Maghrib five after sunset, Isha at 15° or a seventh of the night, the
  Hanafi Asr, and its own rule for Fajr in the summer twilight
  (`docs/methods.md`). With its correction list the method matches the
  published timetable of every town over the certified span
  (`docs/status.md`). `certification.json` gains a `wifaq` entry and
  `data/corrections/wifaq.json` is new. In every port (`wifaq_minutes` /
  `wifaqMinutes`, `REVISIONS` with `wifaq: 1`). No other method's output
  changes.

## 1.18.0 — 2026-11-12

- **Iran, revision 1: a nineteenth method.** The Institute of Geophysics
  of the University of Tehran, for the thirty-one province capitals its
  Calendar Center prints a sheet for: `mihrab-methods/tehran`, authority
  `tehran`. A plain program — Fajr at 17.7°, sunrise at −0.8333°, Dhuhr at
  the transit, Maghrib at 4.5°, the nearest minute (`docs/methods.md`). With
  its correction list the method matches the published sheets of every
  capital over the certified span, in the four times they print of the
  six; Asr and Isha (one shadow length, 14°) are not printed and not
  certified (`docs/status.md`). `certification.json` gains a `tehran` entry
  and `data/corrections/tehran.json` is new. In every port
  (`tehran_minutes` / `tehranMinutes`, `REVISIONS` with `tehran: 1`).
  `tehranSunsetAndMidnight` (TypeScript) gives the sheets' sunset and
  midnight. No other method's output changes.
No method changed; no revision raised.

## 1.17.0 — 2026-11-12

- **The United Arab Emirates, revision 1: an eighteenth method.** The
  prayer times of the General Authority of Islamic Affairs, Endowments and
  Zakat for its forty-one zones: `mihrab-methods/uae`, authority `uae`.
  Jordan's kind of program with the Authority's figures — 18° and 18°, a
  horizon allowance a zone, a morning margin a zone, Dhuhr two minutes
  after the transit, Asr on the apparent sun with the noon shadow taken at
  Dhuhr (`docs/methods.md`). With its correction
  list the method matches the published timetable of every zone over the
  certified span; Dubai's three zones lean on the list more than the others
  (`docs/status.md`). `certification.json` gains a `uae` entry and
  `data/corrections/uae.json` is new. In every port (`uae_minutes` /
  `uaeMinutes`, `REVISIONS` with `uae: 1`). No other method's output
  changes.

## 1.16.0 — 2026-11-12

- **Pakistan's Jamia Banuri Town, revision 1: a seventeenth method.** The
  prayer times of Jamia Uloom-ul-Islamia, Banuri Town (Karachi) for a
  hundred cities of Pakistan: `mihrab-methods/banuri`, authority `banuri`.
  Kazakhstan's sun and arithmetic with Fajr and Isha at 18°, the zenith as
  Dhuhr, the Hanafi Asr, no margins and the nearest minute
  (`docs/methods.md`). With its correction list the method matches the
  published timetable of every city over the certified span
  (`docs/status.md`). `certification.json` gains a `banuri` entry and
  `data/corrections/banuri.json` is new. In every port (`banuri_minutes` /
  `banuriMinutes`, `REVISIONS` with `banuri: 1`). No other method's output
  changes.
No method changed; no revision raised.

## 1.15.0 — 2026-11-12

No method changed; no revision raised. The correction lists and the certification record as of 2026-11-12 (correction lists changed (2 files: data/corrections/albania.json, data/corrections/bulgaria.json); the library changed (58 files: dist/cjs/albania.d.ts, dist/cjs/albania.js, dist/cjs/authorities/albania.d.ts, dist/cjs/authorities/albania.js, …); docs changed (1 file: docs/methods.md); schemas changed (1 file: schemas/certification.schema.json); albania: a new method; bulgaria: a new method; new entry points: ./albania, ./bulgaria).

## 1.14.0 — 2026-11-12

- **Albania and Bulgaria, revision 1 each: a fifteenth and a sixteenth
  method.** The Muslim Community of Albania's calendar (Tirana and
  twenty-one towns of Albania and its neighbours: `mihrab-methods/albania`)
  and the Grand Mufti's Office of Bulgaria's timetable (Sofia and
  forty-seven towns: `mihrab-methods/bulgaria`). Each is one town's table
  with the sun taken once for the whole day — at 0h UT of the date for
  Tirana, at 11h UT of the day before for Sofia — Fajr at 18°, Isha at 17°,
  the old temkin on sunrise, Dhuhr, Asr and Maghrib, and every other town
  as whole minutes on it (`docs/methods.md`, `src/methods/townTable.ts`).
  With its correction list each matches the published timetable of every
  town over the certified span (`docs/status.md`). `certification.json`
  gains `albania` and `bulgaria`, and `data/corrections/albania.json` and
  `bulgaria.json` are new. In every port (`albania_minutes`,
  `bulgaria_minutes` / `albaniaMinutes`, `bulgariaMinutes`, `REVISIONS`
  with both at 1). No other method's output changes.

## 1.13.0 — 2026-11-11

- **Russia's Central Muftiate, revision 1: a fourteenth method.** The
  Central Spiritual Administration of Muslims of Russia's timetables for
  eighteen cities: `mihrab-methods/cdum`, authority `cdum`. Kazakhstan's
  sun and arithmetic with Fajr at 18°, Isha at 17°, Asr at two shadow
  lengths and a margin of 2 minutes on every time; and where the twilight
  does not form, the 45th parallel's share of the night
  (`docs/methods.md`). With its correction list the method matches the
  published timetable of every city over the certified span
  (`docs/status.md`). `certification.json` gains a `cdum` entry and
  `data/corrections/cdum.json` is new. In every port (`cdum_minutes` /
  `cdumMinutes`, `REVISIONS` with `cdum: 1`). No other method's output
  changes.

## 1.12.0 — 2026-11-11

- **Tatarstan, revision 1: a thirteenth method.** The Spiritual
  Administration of Muslims of the Republic of Tatarstan's timetable for
  forty-four places: `mihrab-methods/tatarstan`, authority `tatarstan`.
  The dawn at 18° rounded down; sunrise, the zenith, Asr at two shadow
  lengths on the apparent sun, Maghrib and Isha at 15°, each rounded up;
  and where the 18° twilight does not form, the dawn 121 minutes before
  sunrise and Isha 90 after Maghrib (`docs/methods.md`). With its
  correction list the method matches the published timetable of every
  place over the certified span (`docs/status.md`). `certification.json`
  gains a `tatarstan` entry and `data/corrections/tatarstan.json` is new.
  In every port (`tatarstan_minutes` / `tatarstanMinutes`, `REVISIONS` with
  `tatarstan: 1`). No other method's output changes.

## 1.11.0 — 2026-11-11

- **Jordan, revision 1: a twelfth method.** The Ministry of Awqaf, Islamic
  Affairs and Holy Places' times for its seventeen zones, Jerusalem among
  them: `mihrab-methods/jordan`, authority `jordan`. Each zone at its own
  point, from Meeus's apparent sun: Fajr and Isha at 18°, sunrise and
  Maghrib with the upper limb on the horizon lowered by the zone's horizon
  allowance east and west, Asr on the apparent sun, every time rounded to
  the nearest minute (`docs/methods.md`). With its correction list the
  method matches the published timetable of every zone over the certified
  span (`docs/status.md`). `Place` gains `fajrMinutes`, a zone's margin on
  Fajr. `certification.json` gains a `jordan` entry and
  `data/corrections/jordan.json` is new. In every port (`jordan_minutes` /
  `jordanMinutes`, `REVISIONS` with `jordan: 1`). No other method's output
  changes.

## 1.10.0 — 2026-11-11

- **Kuwait, revision 1: an eleventh method.** The Ministry of Awqaf and
  Islamic Affairs' table for Kuwait City and 45 areas:
  `mihrab-methods/kuwait`, authority `kuwait`. One table, the same every
  year — each day's times are those of that day of 1978 at Kuwait City,
  from Meeus's apparent sun: Fajr at 18°, Isha at 17.5°, Asr at one shadow
  length, every time rounded to the nearest minute — and an area adds its
  whole minutes (`docs/methods.md`). With its correction list the method
  matches the published timetable of every area over the certified span
  (`docs/status.md`). `certification.json` gains a `kuwait` entry and
  `data/corrections/kuwait.json` is new. In every port (`kuwait_minutes` /
  `kuwaitMinutes`, `REVISIONS` with `kuwait: 1`). No other method's output
  changes.

## 1.9.0 — 2026-11-11

- **Morocco, revision 3.** The points of 112 of the 164 cities move a
  little — at most 0.014° of latitude and 0.01° of horizon — refitted on
  the ministry's summer pages of 2022 together with the 2026 tables;
  revision 2's were fitted on autumn alone, the season that shows a city's
  latitude least. A time moves by a minute on the days the two points round
  differently, mostly in summer; the calculation is unchanged. On days not
  used in the fit the refit is off a fifth less often (`docs/status.md`).
  The correction list is rewritten for revision 3, and the method with its
  list matches the published timetable of every listed city over the
  certified span, as before. Ports: `REVISIONS` say `morocco: 3`.

## 1.8.0 — 2026-11-11

- **Qatar, revision 1: a tenth method.** The Qatar Calendar House's times
  for Doha: `mihrab-methods/qatar`, authority `qatar`. Meeus's apparent sun
  at each time's own moment; Fajr at 18°, sunrise and Maghrib from the
  sun's centre 0.8333° below the horizon, Asr at one shadow length, each
  with the calendar's own margin and rounded to the nearest minute; Isha
  ninety minutes after Maghrib (`docs/methods.md`). With its correction
  list the method matches the published timetable of the Qatar Calendar
  House over the certified span, which is short: the calendar's times
  changed with 1448 AH and only that year's months are this method's
  (`docs/status.md`). `certification.json` gains a `qatar` entry and
  `data/corrections/qatar.json` is new. In every port (`qatar_minutes` /
  `qatarMinutes`, `REVISIONS` with `qatar: 1`). No other method's output
  changes.

## 1.7.0 — 2026-11-11

- **Brunei, revision 1: a ninth method.** The Ministry of Religious
  Affairs' times for Brunei's four districts: `mihrab-methods/brunei`,
  authority `brunei`. One table for the country, computed at Bandar Seri
  Begawan from Meeus's apparent sun taken once for the day (0h UT): Fajr at
  20°, Isha at 18°, Dhuhr 1.06 minutes after the transit, Asr at one shadow
  length, every time rounded to the nearest minute; Tutong adds a minute
  and Belait three (`docs/methods.md`). With its correction list the method
  matches the published timetable of every district over the certified
  span, on the days the Ministry's list prints soundly (`docs/status.md`).
  `certification.json` gains a `brunei` entry and
  `data/corrections/brunei.json` is new. In every port (`brunei_minutes` /
  `bruneiMinutes`, `REVISIONS` with `brunei: 1`). No other method's output
  changes.

## 1.6.0 — 2026-11-11

- **Egypt, revision 1: an eighth method.** The Egyptian General Authority
  of Survey's times for 77 cities and towns, each at the point its
  published year shows: `mihrab-methods/egypt`, authority `egypt`. Fajr at
  19.5°, Isha at 17.5°, sunrise and Maghrib with the sun's centre 0.845°
  below the horizon, Asr from the noon shadow of local noon's declination,
  no margins, every time rounded to the nearest minute, from Meeus's
  apparent sun at each time's own moment (`docs/methods.md`). With its
  correction list the method matches the published timetable of every
  listed place over the certified span. `certification.json` gains an
  `egypt` entry and `data/corrections/egypt.json` is new. In every port
  (`egypt_minutes` / `egyptMinutes`, `REVISIONS` with `egypt: 1`). No other
  method's output changes.

## 1.5.0 — 2026-11-11

- **Kazakhstan, revision 1: a seventh method.** The Spiritual
  Administration of Muslims of Kazakhstan's times for 84 cities and towns,
  each at the coordinates the Administration gives it:
  `mihrab-methods/kazakhstan`, authority `kazakhstan`. Fajr and Isha at 15°
  with a quarter-of-the-night cap, Asr at two shadow lengths (the one Asr
  it prints), a margin of 3 minutes (5 from 48° N), every time rounded to
  the nearest minute, from a short series for the sun computed once per
  time (`docs/methods.md`). The method alone matches the published
  timetable of every listed place over the certified span; its correction
  list is empty. `certification.json` gains a `kazakhstan` entry and
  `data/corrections/kazakhstan.json` is new. In every port
  (`kazakhstan_minutes` / `kazakhstanMinutes`, `REVISIONS` with
  `kazakhstan: 1`). No other method's output changes.

## 1.4.0 — 2026-11-11

- **Diyanet, revision 2.** Fifteen places abroad are computed 0.001° (one
  of them 0.002°) from where revision 1 had them, where the table shows the
  neighbouring point is the one it is computed at. Their times move by a
  minute on the days the two points round differently; every other place
  prints what revision 1 printed. The correction list is rewritten for
  revision 2 and is shorter, and the method with its list matches the
  published timetable of every listed place over the certified span, as
  before. Ports: `REVISIONS` say `diyanet: 2`; the calculation is unchanged.

## 1.3.2 — 2026-11-11

- **Türkiye Takvimi: 740 districts.** The calendar's cities for Türkiye's
  districts join the 81 province centres, each at the point and with the
  temkin its year shows. Nothing changes for the centres; the revision
  stays 1.

## 1.3.1 — 2026-11-11

- **Diyanet's tables for Cuba keep the clock they are printed in.** Cuba
  put its return to winter time off from November 2026 to November 2027;
  the tables were printed before that. The 14 Cuban places now carry the
  table's own clock, so the printed times are the table's whichever
  edition of the time-zone database a machine has. The instants do not
  change, nor the revision.
No method changed; no revision raised.

## 1.3.0 — 2026-11-11

- **Türkiye Takvimi, revision 1: a sixth method.** The calendar's own
  method (namazvakti.com) for Türkiye's 81 province centres, each at the
  point and with the temkin its published year shows: `mihrab-methods/turkiyetakvimi`,
  authority `turkiyetakvimi`, `Place.temkin`. Fajr is the calendar's Sabâh.
  Nothing changes for the other methods; `certification.json` gains an
  entry and `data/corrections/turkiyetakvimi.json` is new. In every port
  too.

## 1.2.1 — 2026-11-11

- **Diyanet: 186 more places.** Places Diyanet lists that had not been
  placed are now in the list, each at the point its table is computed at
  (61 on a clock of their table's own), with their entries in the
  correction list. Nothing changes for the places already there, and the
  revision stays 1.
- **Ports.** The five methods in Python, Swift, Kotlin and Dart under
  `ports/`, each with no dependencies beyond its standard library and each
  held to `test/vectors.json` on every push. Nothing changes in what the
  library prints.

## 1.2.0 — 2026-11-11

- **Indonesia, revision 2.** Two things change in the output, each by a
  fraction of a second, which moves a printed minute on about one time in
  three hundred:
  - **The sun is taken without ΔT**, as the ministry's program takes it:
    Universal Time for the ephemeris' own time. Every time of the day comes
    about a fifth of a second earlier.
  - **Each regency is computed at the ministry's own coordinates** for it,
    not at a point fitted to its table. Karawang's second point for the
    afternoon is gone with its fitted point; Pekajang is where the
    ministry's program puts it (0.8° N).

  Revision 1's points were fitted to October–December 2026 and hid the
  missing ΔT inside those months: a minute off once in 3,200 times there,
  once in 300 on January 2027. Revision 2 has nothing fitted and is the
  same on every month: 234 corrections over the 362,934 times where
  revision 1 needed 405.
- `preciseApparentSun(d, deltaTSeconds?)` takes the ΔT to use (as before
  when left out).

## 1.1.0 — 2026-11-04

- **Morocco, revision 2.** The method was fitted on the ministry's autumn
  tables alone; read against its pages of 2014–2025 from the Internet
  Archive (Rabat, Figuig, Tangier, Casablanca, Laayoune and others, every
  month) it drifted a tenth of a minute by late November and more towards
  the solstices. Three things change in the output:
  - **Asr** is computed on the apparent sun — the gnomon's noon shadow from
    the refracted noon altitude, and the moment the refracted sun casts it
    plus one length — instead of the true sun at the event. Up to 0.3 min
    later in winter, a few seconds in summer.
  - **Sunrise and Maghrib**: the ministry's allowance is an angle on the
    horizon, not minutes; the fixed margins fall from −2.85/+3.7 min to
    −1/+1.8 and every city's horizon allowance rises by about 0.3°. The
    same minute in autumn; up to 0.2 min earlier sunrise and later Maghrib
    near the solstices.
  - **Every city's point** refitted on the 96 days of 2026 under the new
    rule (and on the archive's 2023–2025 pages where it has them); the
    unlisted city's allowance becomes `0.32° + 0.025°·√height` east and
    `0.37° + 0.021°·√height` west.
  The method alone now gives the ministry's printed minute for 99.88 % of
  its 2026 tables (114 off of 94,350; was 98.07 %, 1,820 off, over the
  same days) and 99.3 % of the archive's 2023–2026 pages, every month of
  the year; the rest are within a second or two of a minute's edge.
  New correction list; apps on revision 1 keep theirs and are told to
  update.

- **Diyanet, Winnipeg (9078):** the table's own clock, read off the table
  (CST in winter, CDT in summer, as Diyanet prints it). Manitoba moves to
  permanent UTC−5 from 1 November 2026 (tzdata 2026e); Diyanet's tables for
  Winnipeg still fall back that day. The place used `America/Winnipeg`, so a
  runtime with tzdata 2026e printed its winters an hour later than the
  table (1,128 times, all of them ±60 min) while one with older zone data
  matched it — the same method, certified or not by the machine it ran on.
  Like Alberta's and British Columbia's places, Winnipeg now prints on the
  clock its table keeps, on every runtime. The instants are unchanged.

## 1.0.2 — 2026-10-18

No method changed.

- `certification.json` records, for each check, how many times the method
  alone leaves off the printed minute (`offWithoutCorrections`), so that
  figure is generated rather than typed.
- Every figure in the README and docs is generated from `certification.json`
  (`scripts/readme.mjs`, checked in CI), with a certification badge drawn
  from it.
- The README is short; the depth moved to `docs/` (usage, feed, status,
  Diyanet, legal) with nothing dropped. `CONTRIBUTING.md` ("100 % or
  nothing") and a "Times differ from my mosque" issue form.

## 1.0.1 — 2026-10-18

No method changed; every time is as in 1.0.0.

- Runs in React Native and in browser bundles: `fetchLatestCorrections`
  no longer imports `node:crypto` (a bundler for a phone or a browser
  fails on the import itself); without WebCrypto (Hermes) it uses a
  built-in SHA-256.
- A zone's offset is read from its wall clock rather than from
  `timeZoneName: 'longOffset'`, which not every runtime supports — where
  it is missing the offset would have been silently wrong. Checked equal
  to the old reading for every zone the places use on every day of
  2023–2028.
- Places are frozen: a caller moving one would have moved the
  corrections looked up for it, for everyone.
- README: the Stockholm example's Fajr (05:09) and the data sizes.

## 1.0.0 — 2026-10-18

The first published package. No method changed: every revision stays at 1,
every certification and every correction list is as before, and the files
apps read from `main` (`certification.json`, `data/corrections/*.json`) keep
their shape — `certification.json` gains `corrections.sha256`.

- Installable: `npm install mihrab-methods`, CommonJS and ESM with types,
  one entry point per authority (`mihrab-methods/indonesia` carries only
  Indonesia's data), `mihrab-methods/locate` for the country at a point and
  the authority it prays by, `mihrab-methods/core` with no data.
- Dates: `timesFor(place, '2026-10-15')` or `{ year, month, day }` with
  January = 1. The old `(place, year, month0, day)` call is refused with a
  message.
- Output: each prayer as `{ instant, printed }`, with the day's `clock`
  (zone or the table's own offset), `status`, `certifiedFrom`,
  `certifiedUntil` and `revision`.
- A status instead of a throw outside the certified dates
  (`'method-only'`); `{ strict: true }` for the old behaviour. An
  uncertified method still throws.
- `timesForRange`, `methodInfo`, `placeById`, `nearestPlace`, `Place.id`
  and `Place.country`.
- `fetchLatestCorrections` and `applyCorrections`: the update check with
  the revision, the list's identity and its SHA-256; JSON Schemas for
  `certification.json` and the lists.
- Licence: MPL-2.0 (was AGPL-3.0-or-later), so any app can use the
  library while changes to its files stay public.
- `docs/methods.md` (the methods in words and formulas) and
  `test/vectors.json` for ports; `npm run serve`, a small HTTP
  server; a CI workflow; this changelog.

### Method revisions

Every method is at revision 1 since its first certification (2026-10-15 for
Sweden, Morocco, Algeria and Indonesia; Diyanet worldwide 2026-10-16). The
figures each was certified with are in `certification.json` at the tag.
