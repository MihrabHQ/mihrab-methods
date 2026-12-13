---
title: Iran prayer times – Institute of Geophysics, University of Tehran in code
description: How the Institute of Geophysics, University of Tehran calculates prayer times, and an open-source offline library that matches its published sheets to the printed minute.
permalink: /iran-tehran-prayer-times/
---

# Iran prayer times (Institute of Geophysics, University of Tehran)

The Calendar Center at the Institute of Geophysics, University of Tehran
publishes yearly prayer time sheets (*اوقات شرعی*) for Iran's province
capitals.

Mihrab Methods matches those published sheets by calculation:
<!--fig:tehran.places-->31<!--/fig--> province capitals,
<!--fig:tehran.times-->90,520<!--/fig--> times checked over
<!--fig:tehran.span-->21 Mar 2025 → 20 Mar 2027<!--/fig-->, <!--fig:tehran.off-->0<!--/fig--> off
the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/tehran';

const { place } = nearestPlace('tehran', 35.6892, 51.3890)!;  // Tehran
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Fajr as the Institute prints it
day.times!.maghrib.printed;   // Maghrib (4.5° below horizon)
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=tehran&lat=35.6892&lng=51.3890&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## What makes the Tehran timetable specific

- **Asr and Isha are not printed on the Institute's sheets.** The method
  computes Asr (one shadow length beyond the noon shadow) and Isha (14°
  below the horizon) as commonly defined for the Tehran method, but those
  two times are not checked against any sheet and the HTTP API marks them
  unchecked. Certification covers Fajr, sunrise, Dhuhr and Maghrib only.
- **Angles and no margins.** Fajr at 17.7° below the horizon, sunrise and
  sunset at 0.8333°, Dhuhr at solar transit, and Maghrib at 4.5° below the
  horizon after sunset. Every time is rounded to the nearest minute with no
  safety margins.
- **Solar calculation.** Meeus's apparent sun iterated at each time's own
  moment. The sheets' sunset and midnight (halfway from sunset to the next
  day's Fajr) are on the answer too, as `extra.sunset` and `extra.midnight`,
  held to the sheets by a list of their own (TypeScript and the HTTP API).

Full formula and details: [the methods reference](methods.md#iran-institute-of-geophysics-tehran).

## How close is close

By the formula alone, <!--fig:tehran.alonePct-->99.002<!--/fig--> % of the
checked times land on the printed minute. With the
<!--fig:tehran.corrections-->903<!--/fig-->-entry correction list applied,
the result is <!--fig:tehran.off-->0<!--/fig--> off. Outside the checked
span (<!--fig:tehran.span-->21 Mar 2025 → 20 Mar 2027<!--/fig-->), answers carry
`status: 'method-only'`.

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by the
Institute of Geophysics, University of Tehran. It matches the published
sheets; it does not copy or redistribute them. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
