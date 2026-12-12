---
title: Norway prayer times – Islamsk Råd Norge (bonnetid.no) in code
description: How Islamsk Råd Norge calculates prayer times across southern and northern Norway including summer light nights and polar night, in an open-source offline library.
permalink: /norway-prayer-times/
---

# Norway prayer times (Islamsk Råd Norge)

Islamsk Råd Norge publishes prayer timetables (*bønnetider*) for
municipalities across Norway and Svalbard at bonnetid.no.

Mihrab Methods matches those published timetables by calculation:
<!--fig:norway.places-->358<!--/fig--> places,
<!--fig:norway.times-->1,568,040<!--/fig--> times checked over
<!--fig:norway.span-->1 Jan 2026 → 31 Dec 2027<!--/fig-->, <!--fig:norway.off-->0<!--/fig--> off
the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/norway';

const { place } = nearestPlace('norway', 59.9139, 10.7522)!;  // Oslo
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Fajr as bonnetid.no prints it
day.times!.isha.printed;      // Isha
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=norway&lat=59.9139&lng=10.7522&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## Two regimes: south and north of 63.5° N

- **Shared base.** NOAA's solar calculation on Norway's clock, events
  rounded to the second and cut to the minute; Dhuhr at transit + 10 min
  from 21 March to 20 September (+ 5 min otherwise), and Maghrib at sunset
  (0.833°) + 5 min.
- **Southern Norway (up to 63.5° N).** Fajr at 16° (held when daily dawn
  change exceeds five minutes, never later than an hour before sunrise),
  Isha at 15° (linearly interpolated to sunset + 45 min on 21 June past
  20:00 UT, never earlier than Maghrib + 40 min), and Asr at one shadow
  length during summer time and two outside it.
- **Northern Norway (north of 63.5° N) and Svalbard.** Transitions
  linearly between ordinary days, Makkah's intervals on the place's own
  meridian during summer light nights, and polar-night handling in winter
  (with Svalbard on Makkah's intervals year-round).

Full formula and edge cases: [the methods reference](methods.md#norway-islamsk-råd-norges-calendar).

## How close is close

By the formula alone, <!--fig:norway.alonePct-->99.995<!--/fig--> % of the
checked times land on the printed minute. With the
<!--fig:norway.corrections-->67<!--/fig-->-entry correction list applied,
the result is <!--fig:norway.off-->0<!--/fig--> off. Outside the checked
span (<!--fig:norway.span-->1 Jan 2026 → 31 Dec 2027<!--/fig-->), answers carry
`status: 'method-only'`.

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by
Islamsk Råd Norge. It matches the published timetables; it does not copy
or redistribute them. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
