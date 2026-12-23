---
title: Maldives prayer times – the Ministry of Islamic Affairs' table in code
description: How the Maldives' Ministry of Islamic Affairs table of prayer times is reproduced for every atoll and island group, in an open-source offline library that matches it to the printed minute.
permalink: /maldives-prayer-times/
---

# Maldives prayer times (Ministry of Islamic Affairs)

The Ministry of Islamic Affairs publishes the Maldives' prayer times
as one table for each island group — an atoll, part of
one, or a single island — and prints the same table again every year.

Mihrab Methods matches that published table by calculation:
<!--fig:maldives.places-->42<!--/fig--> island groups,
<!--fig:maldives.times-->276,144<!--/fig--> times checked,
<!--fig:maldives.off-->0<!--/fig--> off the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/maldives';

const { place } = nearestPlace('maldives', 4.1755, 73.5093)!;  // Malé
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Fajr as the Ministry's table prints it
day.times!.maghrib.printed;   // Maghrib
day.certifiedUntil;           // null: the table is the same every year
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=maldives&lat=4.1755&lng=73.5093&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## What makes the Maldivian table specific

- **One table, by the month and the day.** It has 366 rows, one of them
  for 29 February, and a date is looked up by its month and day whatever
  the year. The year's own sun does not enter.
- **Angles.** Fajr with the sun 19.2° below the horizon, sunrise 1.6°,
  Maghrib 1.8°, Isha 19.6°; Dhuhr at the transit; Asr at one shadow length
  beyond the noon shadow.
- **The sun of one fixed year.** The precise apparent sun of the same
  month and day in 1970, taken at noon on the islands' clock, for every
  time of the day.
- **Each group at its own point, with its own minutes** added to each of
  the six times, rounded to the nearest minute on UTC+5.

Full formula and details: [the methods reference](methods.md#maldives-the-ministry-of-islamic-affairs-table).

## How close is close

No rule found puts this table on the minute by itself: by the formula
alone, <!--fig:maldives.alonePct-->90.477<!--/fig--> % of the checked times
land on the printed minute, and none is more than a minute away. With the
<!--fig:maldives.corrections-->8,787<!--/fig-->-entry correction list
applied, the result is <!--fig:maldives.off-->0<!--/fig--> off.

Because the table is printed again every year, the correction list is one
year's and stands for the others: every year from 2026 on is answered with
`status: 'certified'`, not only the years compared
(<!--fig:maldives.span-->1 Jan 2026 → 31 Dec 2028<!--/fig-->).

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by the
Ministry of Islamic Affairs. It matches the published table; it does not
copy or redistribute it. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
