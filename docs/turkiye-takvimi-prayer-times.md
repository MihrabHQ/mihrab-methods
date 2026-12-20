---
title: Türkiye Takvimi prayer times – namazvakti.com calculation in code
description: How Türkiye Takvimi (namazvakti.com) calculates prayer times with per-city temkin, and an open-source offline library that matches its published timetables to the printed minute.
permalink: /turkiye-takvimi-prayer-times/
---

# Türkiye Takvimi prayer times (namazvakti.com)

Türkiye Takvimi (`namazvakti.com`) is a widely followed calendar publisher
that prints yearly prayer timetables (*namaz vakitleri*) with per-city
temkin margins.

Mihrab Methods matches those published timetables by calculation:
<!--fig:turkiyetakvimi.places-->821<!--/fig--> cities,
<!--fig:turkiyetakvimi.times-->3,608,568<!--/fig--> times checked over
<!--fig:turkiyetakvimi.span-->31 Dec 2025 → 2 Jan 2028<!--/fig-->, <!--fig:turkiyetakvimi.off-->0<!--/fig--> off
the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/turkiyetakvimi';

const { place } = nearestPlace('turkiyetakvimi', 41.0082, 28.9784)!;  // Istanbul
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Sabâh (Fajr) as printed
day.times!.maghrib.printed;   // Akşam (Maghrib)
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=turkiyetakvimi&lat=41.0082&lng=28.9784&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## What makes Türkiye Takvimi's timetable specific

- **Per-city temkin `T`.** Each city carries a temkin in minutes derived
  from the summer-solstice dip for its elevation. Sunrise is computed at 0°
  (level horizon, no refraction) less `T` and two minutes; Dhuhr is transit
  plus `T`; Asr is plus `T`; Maghrib is 0° plus `T` and two minutes; Isha is
  17° below the horizon plus `T`.
- **Sabâh (Fajr).** Fajr is the calendar's Sabâh at 18° below the horizon
  with no temkin (distinct from İmsâk at 19° less `T`). Every time is
  rounded up to the minute.
- **Precise sun and 2027's year-before sun.** Computed on the precise
  apparent sun with ΔT iterated at each prayer's moment. For its 2027 year,
  the calendar computes every column, city and day using the sun of the same
  month and day a year earlier (the 2026 sun on 2027's dates).

Full formula and details: [the methods reference](methods.md#türkiye-takvimi).

## How close is close

By the formula alone, <!--fig:turkiyetakvimi.alonePct-->99.952<!--/fig--> % of the
checked times land on the printed minute. With the
<!--fig:turkiyetakvimi.corrections-->1,718<!--/fig-->-entry correction list applied,
the result is <!--fig:turkiyetakvimi.off-->0<!--/fig--> off. Outside the checked
span (<!--fig:turkiyetakvimi.span-->31 Dec 2025 → 2 Jan 2028<!--/fig-->), answers carry
`status: 'method-only'`.

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by
Türkiye Takvimi (`namazvakti.com`). It matches the published timetables;
it does not copy or redistribute them. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
