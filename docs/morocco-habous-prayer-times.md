---
title: Morocco Habous prayer times – reproducing Morocco's published timetables
description: How Morocco's Ministry of Habous and Islamic Affairs calculates prayer times, and an open-source offline library that matches its published timetables to the printed minute.
permalink: /morocco-habous-prayer-times/
---

# Morocco prayer times (Ministry of Habous)

Morocco's Ministry of Habous and Islamic Affairs publishes prayer times
(*horaires de prière* / *مواقيت الصلاة*) for cities across the kingdom.

Mihrab Methods matches those published timetables by calculation:
<!--fig:morocco.places-->164<!--/fig--> cities,
<!--fig:morocco.times-->124,668<!--/fig--> times checked over
<!--fig:morocco.span-->27 Aug 2026 → 31 Dec 2026<!--/fig-->, <!--fig:morocco.off-->0<!--/fig--> off
the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/morocco';

const { place } = nearestPlace('morocco', 33.5731, -7.5898)!;  // Casablanca
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Fajr as the ministry's table prints it
day.times!.maghrib.printed;   // Maghrib
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=morocco&lat=33.5731&lng=-7.5898&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## What makes Habous's timetable specific

- **Angles and margins.** Fajr at −19° and Isha at −17° (true altitudes),
  Dhuhr five minutes after solar transit, sunrise one minute before and
  Maghrib 1.8 minutes after the apparent horizon with each city's eastward
  and westward horizon dip allowance.
- **Refracted Asr.** Asr is computed on the apparent sun with atmospheric
  refraction applied to the noon altitude and solved back to true altitude.
- **Rounding.** Fajr is rounded **down** to the minute; every other prayer
  is rounded to the nearest minute.
- **Clock handling.** The library reports the exact clock the ministry's
  table prints each day in, independent of stale OS time-zone rules.

Full formula and details: [the methods reference](methods.md#morocco).

## How close is close

By the formula alone, <!--fig:morocco.alonePct-->99.701<!--/fig--> % of the
checked times land on the printed minute. With the
<!--fig:morocco.corrections-->372<!--/fig-->-entry correction list applied,
the result is <!--fig:morocco.off-->0<!--/fig--> off. Outside the checked
span (<!--fig:morocco.span-->27 Aug 2026 → 31 Dec 2026<!--/fig-->), answers carry
`status: 'method-only'`.

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by
Morocco's Ministry of Habous and Islamic Affairs. It matches the published
timetables; it does not copy or redistribute them.
[Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
