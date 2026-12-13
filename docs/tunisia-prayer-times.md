---
title: Tunisia prayer times – Institut National de la Météorologie in code
description: How Tunisia's Institut National de la Météorologie calculates prayer times, and an open-source offline library that matches its published timetables to the printed minute.
permalink: /tunisia-prayer-times/
---

# Tunisia prayer times (Institut National de la Météorologie)

Tunisia's Institut National de la Météorologie (INM) publishes prayer times
(*أوقات الصلاة*) for places across Tunisia.

Mihrab Methods matches those published timetables by calculation:
<!--fig:tunisia.places-->258<!--/fig--> places,
<!--fig:tunisia.times-->984,165<!--/fig--> times checked over
<!--fig:tunisia.span-->1 Jan 2025 → 31 Dec 2027<!--/fig-->, <!--fig:tunisia.off-->0<!--/fig--> off
the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/tunisia';

const { place } = nearestPlace('tunisia', 36.8065, 10.1815)!;  // Tunis
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Fajr as the Institute prints it
day.times!.maghrib.printed;   // Maghrib
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=tunisia&lat=36.8065&lng=10.1815&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## What makes Tunisia's timetable specific

- **No sunrise is given by the Institute.** The sunrise returned by the
  method is the mirror of its sunset (same horizon and allowance, no margin)
  and is not checked against any table. Certification covers Fajr, Dhuhr,
  Asr, Maghrib and Isha.
- **Angles and margins.** Fajr and Isha at 18° (with each place's elevation
  horizon allowance through 2026, and plain 18° everywhere from 2027), Dhuhr
  seven minutes after transit, Asr at one shadow length without refraction,
  and Maghrib two minutes after sunset (0.8333° plus the place's sunset
  allowance). Every time is rounded to the nearest minute.
- **Solar calculation and the 2027 change.** Dhuhr and Asr use the 0 h UT sun
  while Fajr, Maghrib and Isha iterate the sun at each time's own moment.
  Through 2026 the Institute's equation-of-time series applies; from
  1 January 2027 the Institute's program switches to Meeus's apparent sun
  without aberration.

Full formula and details: [the methods reference](methods.md#tunisia).

## How close is close

By the formula alone, <!--fig:tunisia.alonePct-->99.278<!--/fig--> % of the
checked times land on the printed minute. With the
<!--fig:tunisia.corrections-->7,097<!--/fig-->-entry correction list applied,
the result is <!--fig:tunisia.off-->0<!--/fig--> off. Outside the checked
span (<!--fig:tunisia.span-->1 Jan 2025 → 31 Dec 2027<!--/fig-->), answers carry
`status: 'method-only'`.

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by the
Institut National de la Météorologie. It matches the published timetables;
it does not copy or redistribute them. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
