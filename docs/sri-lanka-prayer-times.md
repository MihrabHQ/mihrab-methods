---
title: Sri Lanka prayer times – the All Ceylon Jamiyyathul Ulama's table in code
description: How the All Ceylon Jamiyyathul Ulama (ACJU) table of prayer times for Sri Lanka's zones is reproduced, Shafi'i and Hanafi Asr included, in an open-source offline library that matches it to the printed minute.
permalink: /sri-lanka-prayer-times/
---

# Sri Lanka prayer times (All Ceylon Jamiyyathul Ulama)

The All Ceylon Jamiyyathul Ulama (ACJU) publishes Sri Lanka's prayer times
as one table for each of its zones — Colombo, Gampaha and Kalutara
together, Kandy with Matale and Nuwara Eliya, Jaffna, Batticaloa and the
rest — and prints the same table again every year.

Mihrab Methods matches that published table by calculation:
<!--fig:srilanka.places-->13<!--/fig--> zones,
<!--fig:srilanka.times-->85,488<!--/fig--> times checked,
<!--fig:srilanka.off-->0<!--/fig--> off the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/srilanka';

const { place } = nearestPlace('srilanka', 6.9271, 79.8612)!;  // Colombo
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Fajr as the ACJU's table prints it
day.times!.asr.printed;       // Asr, the Shafi'i column

timesFor(place, '2026-10-15', { asr: 'hanafi' }).times!.asr.printed;  // the Hanafi column
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=srilanka&lat=6.9271&lng=79.8612&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## What makes the ACJU's table specific

- **One table, by the month and the day.** It has 366 rows; 29 February's
  is used only in a leap year. A date is looked up by its month and day
  whatever the year.
- **Angles.** Fajr with the sun 20.1° below the horizon, sunrise 1.55°,
  Maghrib 1.5°, Isha 18.25°; Dhuhr at the transit.
- **Two Asr columns.** The table prints the Shafi'i Asr (one shadow
  length) and the Hanafi Asr (two) side by side. The first is the default;
  `asr: 'hanafi'` gives the second, and both are held to the table.
- **The sun of one fixed year.** The precise apparent sun of the same
  month and day in 1972, for every time of the day.
- **Each zone at its own point, with its own minutes** added to each time,
  rounded to the nearest minute on UTC+5:30.

Full formula and details: [the methods reference](methods.md#sri-lanka-the-all-ceylon-jamiyyathul-ulamas-table).

## How close is close

No rule found puts this table on the minute by itself: by the formula
alone, <!--fig:srilanka.alonePct-->87.383<!--/fig--> % of the checked times
land on the printed minute, and none is more than a minute away. With the
<!--fig:srilanka.corrections-->3,596<!--/fig-->-entry correction list
applied, the result is <!--fig:srilanka.off-->0<!--/fig--> off. The Hanafi
Asr column has a correction list of its own.

Because the table is printed again every year, the correction list is one
year's and stands for the others: every year from 2026 on is answered with
`status: 'certified'`, not only the years compared
(<!--fig:srilanka.span-->1 Jan 2026 → 31 Dec 2028<!--/fig-->).

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by the
All Ceylon Jamiyyathul Ulama. It matches the published table; it does not
copy or redistribute it. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
