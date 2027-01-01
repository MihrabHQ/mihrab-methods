---
title: Pakistan prayer times – Jamia Banuri Town (Karachi) in code
description: How Jamia Uloom-ul-Islamia, Banuri Town (Karachi) calculates prayer times, and an open-source offline library that matches its published timetables to the printed minute across Pakistan.
permalink: /pakistan-banuri-prayer-times/
---

# Pakistan prayer times (Jamia Banuri Town, Karachi)

Jamia Uloom-ul-Islamia, Banuri Town (Karachi) — the university the
"Karachi" 18°/18° convention is named after — publishes prayer timetables
for cities across Pakistan.

Mihrab Methods matches those published timetables by calculation:
<!--fig:banuri.places-->100<!--/fig--> cities,
<!--fig:banuri.times-->254,400<!--/fig--> times checked over
<!--fig:banuri.span-->1 Jan 2026 → 28 Feb 2027<!--/fig-->, <!--fig:banuri.off-->0<!--/fig--> off
the printed minute.

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/banuri';

const { place } = nearestPlace('banuri', 24.8607, 67.0011)!;  // Karachi
const day = timesFor(place, '2026-10-15');
day.times!.fajr.printed;      // Fajr as Banuri Town prints it
day.times!.asr.printed;       // Hanafi Asr (two shadow lengths)
```

Over HTTP: `GET https://mihrab-api.elghamri.se/v1/times?authority=banuri&lat=24.8607&lng=67.0011&date=2026-10-15`
([prayer time API](prayer-time-api.md)).

## What makes Banuri Town's timetable specific

- **Angles and margins.** Fajr and Isha at 18°, sunrise and Maghrib at
  −0.833°, and Dhuhr at solar transit (zawal). No margin is added; every
  time is rounded to the nearest minute.
- **Asr.** Default answers use the Hanafi Asr (two shadow lengths beyond
  the noon shadow); `banuriTimes` also supports one shadow length.
- **Single-pass solar estimate.** Each prayer is computed once from a
  fixed initial hour estimate rather than iterated, matching the
  published calculation.

Full formula and details: [the methods reference](methods.md#pakistan-jamia-banuri-town).

## How close is close

By the formula alone, <!--fig:banuri.alonePct-->99.995<!--/fig--> % of the
checked times land on the printed minute. With the
<!--fig:banuri.corrections-->12<!--/fig-->-entry correction list applied,
the result is <!--fig:banuri.off-->0<!--/fig--> off. Outside the checked
span (<!--fig:banuri.span-->1 Jan 2026 → 28 Feb 2027<!--/fig-->), answers carry
`status: 'method-only'`.

## In other languages

The same method is available in Python (`pip install mihrab-methods`),
Swift, Kotlin and Dart: [examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by Jamia
Uloom-ul-Islamia, Banuri Town. It matches the published timetables; it
does not copy or redistribute them. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
