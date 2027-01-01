---
title: Kemenag prayer times – Indonesia's jadwal sholat in code
description: How Indonesia's Ministry of Religious Affairs (Kemenag) calculates prayer times, and an open-source offline library that matches Kemenag's published jadwal sholat to the printed minute.
permalink: /kemenag-prayer-times/
---

# Kemenag prayer times (Indonesia)

Indonesia's Ministry of Religious Affairs (*Kementerian Agama*, Kemenag)
publishes prayer times (*jadwal sholat*) for every regency and city across
the archipelago, across WIB, WITA and WIT.

Mihrab Methods matches those published timetables by calculation:
<!--fig:indonesia.places-->517<!--/fig--> regencies and cities,
<!--fig:indonesia.times-->544,650<!--/fig--> times checked over
<!--fig:indonesia.span-->7 Oct 2026 → 31 Mar 2027<!--/fig-->, <!--fig:indonesia.off-->0<!--/fig--> off
the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/indonesia';

const { place } = nearestPlace('indonesia', -6.2088, 106.8456)!;  // Jakarta
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Subuh as Kemenag prints it
day.times!.maghrib.printed;   // Maghrib
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=indonesia&lat=-6.2088&lng=106.8456&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## What makes Kemenag's timetable specific

- **Angles.** Fajr at −20°, Isha at −18°; sunrise and Maghrib at −1°, and
  at −2° in regencies classed as highland (with an extra degree on Fajr and
  Isha in six highland regencies of Papua).
- **Margins (*ihtiyati*) and rounding.** Every time is rounded **up** to
  the minute after its safety margin: +2 minutes on Fajr, Asr, Maghrib and
  Isha, +3 minutes on Dhuhr, and −3 minutes on sunrise.
- **Ephemeris and ΔT.** Uses a precise apparent solar ephemeris iterated at
  each prayer's own moment without ΔT, and takes Asr's noon shadow from the
  00:00 UT solar declination.
- **Provincial clocks.** Each regency is printed on its province's time
  zone (WIB, WITA or WIT).

Full formula and details: [the methods reference](methods.md#indonesia).

## How close is close

By the formula alone, <!--fig:indonesia.alonePct-->99.576<!--/fig--> % of the
checked times land on Kemenag's printed minute. With the
<!--fig:indonesia.corrections-->2,305<!--/fig-->-entry correction list applied,
the result is <!--fig:indonesia.off-->0<!--/fig--> off. Outside the
checked span (<!--fig:indonesia.span-->7 Oct 2026 → 31 Mar 2027<!--/fig-->), answers carry
`status: 'method-only'`.

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by
Kementerian Agama Republik Indonesia. It matches the published timetables;
it does not copy or redistribute them. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
