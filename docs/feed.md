---
description: How installed apps consume certification.json and yearly correction lists as a versioned, SHA-256-checked live feed without an app update.
---

# certification.json and the lists, as a feed

`certification.json` is meant to be read by apps. For each authority it
says whether the method is certified, the method's `revision`
(`src/methods/revisions.ts`) and the correction list it certifies
(`corrections`: the dates it covers and how many times it moves):

```json
"morocco": { "certified": true, "revision": 1,
             "corrections": { "from": "YYYY-MM-DD", "to": "YYYY-MM-DD", "entries": N, "sha256": "…" },
             "checks": [ { "tables": "…", "places": N, "times": N, "off": 0, "offWithoutCorrections": N, "from": "…", "to": "…" } ], … }
```

An app that computes revision 1 can take any newer list certified for
revision 1 straight from `data/corrections/<authority>.json` — no release
needed. A higher revision means the method itself changed and its lists no
longer fit the older code: the app should ask its user to update.
`certified: false` means the authority has published tables the method is
not yet on every minute of. Past a list's `to`, the method alone applies.

The check done right is in the library:

```ts
import { fetchLatestCorrections } from 'mihrab-methods/morocco';
const r = await fetchLatestCorrections({ authority: 'morocco' });
// r.status: 'current' | 'updated' | 'method-moved' | 'uncertified' | 'rejected'
```

It reads `certification.json`, takes a list only for the revision this
build computes, only when it is the list the certification names (dates,
size, and the **SHA-256** of the file as published), and puts it in force
(`applyCorrections` restores one an app has stored). Both files have a
published schema: `schemas/certification.schema.json` and
`schemas/corrections.schema.json`; `npm test` validates them.

Addresses: `main` is the live feed (what the Mihrab app reads). Every
release is also tagged, and the same paths under a tag are fixed for good:
`https://raw.githubusercontent.com/MihrabHQ/mihrab-methods/v1.0.0/certification.json`.
Pass a tag's base URL as `baseUrl` to pin.

The revision is raised whenever a change to a method or to its places'
points changes what it prints; `npm test` fails until certification.json
names the current revision and list. `CHANGELOG.md` says what each
revision changed in the output.

A new *revision* of a method does not travel as a list: it is code, and
reaches an installed app as a signed [method pack](packs.md).

## hijri.json: the Hijri month starts the authorities print

Beside the certification record, `hijri.json` carries the Hijri calendars
of the authorities that print or announce their own month starts
(`schemas/hijri.schema.json`). For each calendar:

- `months`: the first day of each Hijri month, as the authority printed or
  announced it. Never a prediction.
- `basis`: `sighting` where the authority begins a month by seeing the moon
  and announces it the evening before, so that every month listed is an
  announcement, its Ramadan and Shawwal included; `calculated` where its
  calendar is printed ahead, and a sighting may still overrule it at
  Ramadan and the Eids.
- `before`: the rule to predict a month by until the authority prints it
  (`mabims`: the crescent 3° high and 6.4° from the sun; `khgt`: 5° and 8°,
  anywhere on Earth), and `fit`: how many of the listed months each rule
  gives alone. A low figure says plainly that the next month's date is a
  guess until it is announced.
- `names`, and `sources`: the Mihrab app's prayer sources whose readers
  follow the calendar by default.

A job keeps the months current. Before a month is written, and every day on
what `main` serves, it is checked (`tools/hijri-check.ts`): a real day,
months 29 or 30 days long, none before its new moon or later after it than
a calendar of its kind can be, and no month of a calendar by sighting named
more than three days ahead. An app takes a file only when its `updated` is
newer than the one it has, and drops a calendar that does not hold without
dropping the others.

### Reading it, now and later

`parseHijriFeed`, `hijriCalendarFor`, `hijriAnnouncementsOf`,
`settleHijriStarts` and `isNewerHijriFeed` (`src/hijri.ts`, exported by the
package) are the reader the Mihrab app carries. It is written to outlive
the file: it ignores a field it does not know, drops only a calendar it
cannot honour, and refuses the file only for another `schema` number,
which never changes. So the file only grows:

- a new calendar, with `sources` or `countries` saying whose readers follow
  it by default, reaches installed apps as it is;
- `announces` names the authority whose Ramadan and Shawwal a calendar by
  sighting gives;
- `predicted` carries months not printed yet as the feed predicts them. A
  reader lays them in where nothing is printed, so a better prediction
  rule is a change to this file, not to any app.
