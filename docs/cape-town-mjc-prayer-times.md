---
title: Cape Town prayer times – the Muslim Judicial Council's salaah times in code
description: How the Muslim Judicial Council (MJC) salaah times for Cape Town, South Africa are calculated, in an open-source offline library that matches them to the printed minute.
permalink: /cape-town-mjc-prayer-times/
---

# Cape Town prayer times (Muslim Judicial Council)

The Muslim Judicial Council (MJC) publishes salaah times for Cape Town,
the times the city's mosques follow.

Mihrab Methods matches those published times by calculation:
<!--fig:mjc.times-->558<!--/fig--> times checked between
<!--fig:mjc.span-->1 Oct 2026 → 31 Jan 2027<!--/fig-->, <!--fig:mjc.off-->26<!--/fig--> off
the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/mjc';
import { defaultAuthorityFor } from 'mihrab-methods/locate';

defaultAuthorityFor(-33.9249, 18.4241);                      // 'mjc'
const { place } = nearestPlace('mjc', -33.9249, 18.4241)!;  // Cape Town
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Fajr as the MJC prints it
day.times!.maghrib.printed;   // Maghrib
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=mjc&lat=-33.9249&lng=18.4241&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## What makes the MJC's times specific

- **The Muslim World League's convention.** Fajr at 18° and Isha at 17°
  below the horizon, sunrise and Maghrib with the sun 0.833° below it,
  Dhuhr at the transit, Asr at one shadow length (two for the Hanafi Asr).
- **A simple sun, taken once.** The sun's position by its low-precision
  formula, taken once for each time at a fixed first guess of the hour and
  not refined — the arithmetic of the widely copied PrayTimes calculator.
- **One place.** Cape Town at its own point, on UTC+2, each time rounded
  to the nearest minute.

Full formula and details: [the methods reference](methods.md#south-africa-the-muslim-judicial-councils-salaah-times).

## Cape Town, not South Africa

The MJC's times are calculated for Cape Town, so this entry answers for
Cape Town only: `defaultAuthorityFor` gives `mjc` within 60 km of the city
and `null` elsewhere in South Africa, where no authority here publishes.
For those places an app can fall back to a
[standard convention](prayer-time-calculation-methods.md), marked
`calculated` and held to nobody's timetable.

## How close is close

By the formula alone, <!--fig:mjc.alonePct-->90.501<!--/fig--> % of the
checked times land on the printed minute, and the rest are a minute either
side. With the <!--fig:mjc.corrections-->27<!--/fig-->-entry correction
list applied, the result is <!--fig:mjc.off-->26<!--/fig--> off.

The MJC publishes one month at a time, so the months compared grow one by
one (so far within <!--fig:mjc.span-->1 Oct 2026 → 31 Jan 2027<!--/fig-->).
An app that reads [the correction feed](feed.md) takes each new month's
list without a release; outside the span, answers carry
`status: 'method-only'`.

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by the
Muslim Judicial Council. It matches the published times; it does not copy
or redistribute them. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
