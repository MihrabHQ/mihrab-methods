---
title: Austria prayer times – IGGÖ's unified prayer times in code
description: How the unified prayer times of the Islamische Glaubensgemeinschaft in Österreich (IGGÖ) are calculated for Vienna and Austria's other cities, in an open-source offline library that matches them to the printed minute.
permalink: /austria-iggo-prayer-times/
---

# Austria prayer times (IGGÖ)

The Islamische Glaubensgemeinschaft in Österreich (IGGÖ) publishes one
unified set of prayer times (*einheitliche Gebetszeiten*) for the whole
country, for nine cities: Wien, Bregenz, Eisenstadt, Graz, Innsbruck,
Klagenfurt, Linz, Salzburg and St. Pölten.

Mihrab Methods matches those published times by calculation:
<!--fig:iggo.places-->9<!--/fig--> cities,
<!--fig:iggo.times-->21,348<!--/fig--> times checked over
<!--fig:iggo.span-->1 Mar 2023 → 31 May 2027<!--/fig-->, <!--fig:iggo.off-->0<!--/fig--> off
the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/iggo';
import { defaultAuthorityFor } from 'mihrab-methods/locate';

defaultAuthorityFor(48.2082, 16.3738);                       // 'iggo'
const { place } = nearestPlace('iggo', 48.2082, 16.3738)!;  // Wien
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Fajr as IGGÖ prints it
day.times!.isha.printed;      // Isha
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=iggo&lat=48.2082&lng=16.3738&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## IGGÖ's times are Diyanet's tables

Every time IGGÖ publishes is what Diyanet's calculation gives for the same
city, so the method is [Diyanet's](diyanet-prayer-time-calculation.md),
line for line:

- **Angles.** Fajr at 18°, Isha at 16° (Diyanet's angle for Austria),
  sunrise and sunset at 0.833°, Asr at one shadow length (two for the
  Hanafi Asr).
- **Diyanet's precautions (*temkin*).** Sunrise −7 minutes, Dhuhr +5,
  Asr +4, Maghrib +7, with Diyanet's high-latitude rule and rounding.
- **Each city at the point Diyanet computes it at.** Eight are Diyanet's
  own place of the same name. **Linz is the exception:** IGGÖ's Linz is
  Diyanet's Leonding, ten kilometres to the south-west, and Diyanet's own
  Linz is up to a minute earlier on about half the days.

What is IGGÖ's is the list of cities, their points and the name. It has an
entry of its own because IGGÖ is the name Austria's mosques print:
`defaultAuthorityFor` answers `iggo` anywhere in Austria, and
`publishedNameAt('diyanet', lat, lng)` gives IGGÖ's name and entry to an
app that computes with `diyanet` there.

Full details: [the methods reference](methods.md#austria-iggö-diyanets-tables).

## How close is close

By the formula alone, <!--fig:iggo.alonePct-->99.981<!--/fig--> % of the
checked times land on the printed minute. With the
<!--fig:iggo.corrections-->4<!--/fig-->-entry correction list applied,
the result is <!--fig:iggo.off-->0<!--/fig--> off. Outside the checked
span (<!--fig:iggo.span-->1 Mar 2023 → 31 May 2027<!--/fig-->), answers carry
`status: 'method-only'`.

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by the
Islamische Glaubensgemeinschaft in Österreich or by Diyanet. It matches
the published times; it does not copy or redistribute them.
[Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
