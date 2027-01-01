---
title: Egypt prayer times – Egyptian General Authority of Survey in code
description: How the Egyptian General Authority of Survey calculates prayer times, and an open-source offline library that matches its published timetables to the printed minute across Egypt.
permalink: /egypt-prayer-times/
---

# Egypt prayer times (Egyptian General Authority of Survey)

The Egyptian General Authority of Survey publishes prayer times
(*مواقيت الصلاة*) for cities across Egypt.

Mihrab Methods matches those published timetables by calculation:
<!--fig:egypt.check0.places-->76<!--/fig--> places (Taba besides in 2026, [see below](#where-2027-is-not-on-the-printed-minute)),
<!--fig:egypt.times-->335,064<!--/fig--> times checked over
<!--fig:egypt.span-->1 Jan 2026 → 31 Dec 2027<!--/fig-->, <!--fig:egypt.off-->0<!--/fig--> off
the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/egypt';

const { place } = nearestPlace('egypt', 30.0444, 31.2357)!;  // Cairo
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Fajr as the Survey Authority prints it
day.times!.maghrib.printed;   // Maghrib
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=egypt&lat=30.0444&lng=31.2357&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## What makes the Egyptian timetable specific

- **Angles.** Fajr at 19.5° below the horizon, Isha at 17.5°, sunrise and
  Maghrib with the sun's centre 0.845° below the horizon, and Dhuhr at
  solar transit.
- **Solar calculation.** Meeus's apparent sun iterated at each prayer's
  own moment; Asr at one shadow length beyond the noon shadow using local
  noon's declination for the shadow and Asr's own sun for the hour angle.
- **No margins.** Every time is rounded to the nearest minute with no
  safety margin added.
- **Clock.** Egypt's single clock, summer time included.

Full formula and details: [the methods reference](methods.md#egypt).

## How close is close

By the formula alone, <!--fig:egypt.alonePct-->98.305<!--/fig--> % of the
checked times land on the printed minute. With the
<!--fig:egypt.corrections-->5,679<!--/fig-->-entry correction list applied,
the result is <!--fig:egypt.off-->0<!--/fig--> off. Outside the checked
span (<!--fig:egypt.span-->1 Jan 2026 → 31 Dec 2027<!--/fig-->), answers carry
`status: 'method-only'`.

## Where 2027 is not on the printed minute

The Authority computes Taba half a degree further east in 2027 than it did in
2026, where the town really is: its printed times are 2 to 3 minutes earlier
than the library's, which follows with the method's next revision. Beni Suef's
printed row for 31 December 2027 is Fayoum's. There the answer is
`status: 'method-only'`, with the reason in `apart`; every other place is on
the printed minute.

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by the
Egyptian General Authority of Survey. It matches the published timetables;
it does not copy or redistribute them. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
