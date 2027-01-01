---
title: Umm al-Qura prayer times – Saudi Arabia's published timetable in code
description: How Saudi Arabia's Umm al-Qura prayer times are calculated, and an open-source offline library that matches its published timetables to the printed minute across Saudi cities.
permalink: /umm-al-qura-prayer-times/
---

# Umm al-Qura prayer times (Saudi Arabia)

Saudi Arabia's Umm al-Qura calendar (King Abdulaziz City for Science and
Technology) publishes prayer times for cities across the kingdom.

Mihrab Methods matches those published timetables by calculation:
<!--fig:saudi.places-->173<!--/fig--> places,
<!--fig:saudi.times-->1,137,648<!--/fig--> times checked over
<!--fig:saudi.span-->1 Jan 2026 → 31 Dec 2028<!--/fig-->, <!--fig:saudi.off-->0<!--/fig--> off
the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/saudi';

const { place } = nearestPlace('saudi', 21.4225, 39.8262)!;  // Makkah
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Fajr as the Umm al-Qura timetable prints it
day.times!.isha.printed;      // Isha (ninety minutes after Maghrib; two hours in Ramadan)
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=saudi&lat=21.4225&lng=39.8262&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## Why generic "Umm al-Qura" presets land a minute off

A standard preset sets Fajr at 18.5° and Isha ninety minutes after Maghrib,
but misses several details of the published timetable:

- **Solar declination timing.** Fajr (18.5° below the horizon) and Asr (one
  shadow length beyond the noon shadow) are counted from the transit using
  the sun's declination at 21:00 UT of the date (midnight on the kingdom's
  clock at the date's end), with plain geometry and no refraction.
- **Sunrise and Maghrib.** Computed with the sun's centre 0.8333° below the
  horizon, iterated at each time's own moment.
- **Rounding and margins.** A one-second margin (two seconds at sunrise),
  rounded to the safe side: sunrise down to the minute, the other prayers up.
- **Ramadan's Isha.** Two hours after the printed Maghrib during Ramadan,
  following the Umm al-Qura calendar's dates.
- **Listed city points.** Each city is computed at its own published point.

Full formula and edge cases: [the methods reference](methods.md#saudi-arabia-the-umm-al-qura-calendar).

## How close is close

By the formula alone, <!--fig:saudi.alonePct-->99.690<!--/fig--> % of the
checked times land on the printed minute, and none is more than a minute
away. With the <!--fig:saudi.corrections-->3,524<!--/fig-->-entry correction
list applied, the result is <!--fig:saudi.off-->0<!--/fig--> off. Outside
the checked span (<!--fig:saudi.span-->1 Jan 2026 → 31 Dec 2028<!--/fig-->), answers carry
`status: 'method-only'`.

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by King
Abdulaziz City for Science and Technology or any Saudi authority. It matches
the published timetables; it does not copy or redistribute them.
[Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
