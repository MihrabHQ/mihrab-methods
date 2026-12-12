---
title: Algeria prayer times – Ministry of Religious Affairs and Wakfs in code
description: How Algeria's Ministry of Religious Affairs and Wakfs calculates prayer times, and an open-source offline library that matches its published timetables to the printed minute.
permalink: /algeria-prayer-times/
---

# Algeria prayer times (Ministry of Religious Affairs and Wakfs)

Algeria's Ministry of Religious Affairs and Wakfs publishes prayer times
(*مواقيت الصلاة*) for cities across Algeria.

Mihrab Methods matches those published timetables by calculation:
<!--fig:algeria.places-->68<!--/fig--> cities,
<!--fig:algeria.times-->101,184<!--/fig--> times checked over
<!--fig:algeria.span-->1 Oct 2026 → 5 Jun 2027<!--/fig-->, <!--fig:algeria.off-->0<!--/fig--> off
the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/algeria';

const { place } = nearestPlace('algeria', 36.7538, 3.0588)!;  // Algiers
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Fajr as the ministry prints it
day.times!.maghrib.printed;   // Maghrib
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=algeria&lat=36.7538&lng=3.0588&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## What makes Algeria's timetable specific

- **Solar calculation.** Uses NOAA's solar-calculator formulas, with the
  equation of time held at noon's value and declination iterated at each
  prayer's own moment.
- **Angles and margins.** Fajr at 18° below the horizon, Isha at 17°,
  sunrise and sunset at 0.833°, Dhuhr at solar transit, and Maghrib three
  minutes after sunset.
- **Asr in the far south.** Asr uses the signed noon shadow `tan(φ − δ)`,
  so where the sun culminates north of the zenith around June in southern
  Algeria, Asr comes earlier than an unsigned-shadow calculator produces.
- **Rounding.** Every time is rounded up to the minute.

Full formula and details: [the methods reference](methods.md#algeria).

## How close is close

By the formula alone, <!--fig:algeria.alonePct-->99.365<!--/fig--> % of the
checked times land on the printed minute. With the
<!--fig:algeria.corrections-->642<!--/fig-->-entry correction list applied,
the result is <!--fig:algeria.off-->0<!--/fig--> off. Outside the checked
span (<!--fig:algeria.span-->1 Oct 2026 → 5 Jun 2027<!--/fig-->), answers carry
`status: 'method-only'`.

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by the
Ministry of Religious Affairs and Wakfs. It matches the published timetables;
it does not copy or redistribute them. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
