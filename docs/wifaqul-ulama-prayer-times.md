---
title: Wifaqul Ulama prayer times – UK timetables and summer twilight in code
description: How Wifaqul Ulama (Britain) calculates UK prayer times including summer twilight, and an open-source offline library that matches its published timetables to the printed minute.
permalink: /wifaqul-ulama-prayer-times/
---

# Wifaqul Ulama prayer times (United Kingdom)

Wifaqul Ulama (Britain) publishes yearly prayer timetables for towns across
the United Kingdom, from Aberdeen to Jersey.

Mihrab Methods matches those published timetables by calculation:
<!--fig:wifaq.places-->81<!--/fig--> towns,
<!--fig:wifaq.times-->350,400<!--/fig--> times checked over
<!--fig:wifaq.span-->1 Jan 2026 → 31 Dec 2027<!--/fig-->, <!--fig:wifaq.off-->0<!--/fig--> off
the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/wifaq';

const { place } = nearestPlace('wifaq', 51.5072, -0.1276)!;  // London
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Fajr as Wifaqul Ulama's table prints it
day.times!.isha.printed;      // Isha
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=wifaq&lat=51.5072&lng=-0.1276&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## What makes Wifaqul Ulama's timetable specific

- **Angles and margins.** Fajr at 18° below the horizon, sunrise and sunset
  at 0.8333° below the horizon, Zuhr four minutes after transit, Maghrib
  five minutes after sunset, and Isha at 15° below the horizon or a seventh
  of the night after sunset, whichever is earlier.
- **UK summer twilight.** When the sun no longer reaches 18° in summer,
  Fajr falls back to the midpoint between that date's sunset and the
  previous day's sunrise, and Isha uses a seventh of the night.
- **Asr.** Default answers use the Hanafi Asr (two shadow lengths) that the
  correction list covers. The Shafi'i Asr (`asr: 'shafii'`, rounded down
  while all other times round to the nearest minute) is held to the
  timetables by a list of its own, in TypeScript and the HTTP API.

Full formula and details: [the methods reference](methods.md#united-kingdom-wifaqul-ulama).

## How close is close

By the formula alone, <!--fig:wifaq.alonePct-->98.625<!--/fig--> % of the
checked times land on the printed minute. With the
<!--fig:wifaq.corrections-->4,641<!--/fig-->-entry correction list applied,
the result is <!--fig:wifaq.off-->0<!--/fig--> off. Outside the checked
span (<!--fig:wifaq.span-->1 Jan 2026 → 31 Dec 2027<!--/fig-->), answers carry
`status: 'method-only'`.

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by
Wifaqul Ulama. It matches the published timetables; it does not copy or
redistribute them. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
