---
title: Gulf & Levant prayer times – UAE, Kuwait, Qatar, Oman and Jordan in code
description: Offline prayer-time calculation methods matching the published timetables of the UAE, Kuwait, Qatar Calendar House, Oman and Jordan to the printed minute.
permalink: /gulf-prayer-times/
---

# UAE, Kuwait, Qatar, Oman and Jordan prayer times

Mihrab Methods implements each authority's own calculation method separately,
with its own per-authority import, city points and checked span.

## United Arab Emirates (`mihrab-methods/uae`)

General Authority of Islamic Affairs, Endowments and Zakat:
<!--fig:uae.places-->41<!--/fig--> zones,
<!--fig:uae.times-->179,580<!--/fig--> times checked over
<!--fig:uae.span-->1 Jan 2026 → 31 Dec 2027<!--/fig-->, <!--fig:uae.off-->0<!--/fig--> off
(<!--fig:uae.alonePct-->98.221<!--/fig--> % by the method alone;
<!--fig:uae.corrections-->3,036<!--/fig--> correction entries).

- Fajr and Isha at 18°, Dhuhr two minutes after transit, sunrise and
  Maghrib with each zone's eastward and westward horizon dip allowance,
  zone morning margin, and apparent-sun Asr taking the noon shadow at
  Dhuhr. Every time rounded to the nearest minute.
- Full formula: [methods reference](methods.md#united-arab-emirates).

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/uae';

const { place } = nearestPlace('uae', 25.2048, 55.2708)!;  // Dubai
const day = timesFor(place, '2026-10-15');
```

## Kuwait (`mihrab-methods/kuwait`)

Ministry of Awqaf and Islamic Affairs:
<!--fig:kuwait.places-->46<!--/fig--> areas,
<!--fig:kuwait.times-->201,480<!--/fig--> times checked over
<!--fig:kuwait.span-->1 Jan 2026 → 31 Dec 2027<!--/fig-->, <!--fig:kuwait.off-->0<!--/fig--> off
(<!--fig:kuwait.alonePct-->95.205<!--/fig--> % by the method alone;
<!--fig:kuwait.corrections-->9,660<!--/fig--> correction entries).

- One country table computed for Kuwait City on 1978's sun, with whole-minute
  area offsets; Fajr 18°, Isha 17.5°, sunrise and Maghrib 0.8333°, Dhuhr at
  transit, Asr at one shadow length + 0.15 min, rounded to the nearest minute.
- Full formula: [methods reference](methods.md#kuwait).

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/kuwait';

const { place } = nearestPlace('kuwait', 29.3759, 47.9774)!;  // Kuwait City
const day = timesFor(place, '2026-10-15');
```

## Qatar (`mihrab-methods/qatar`)

Qatar Calendar House (Doha):
<!--fig:qatar.places-->1<!--/fig--> reference place,
<!--fig:qatar.times-->1,194<!--/fig--> times checked over
<!--fig:qatar.span-->16 Jun 2026 → 31 Dec 2026<!--/fig-->, <!--fig:qatar.off-->0<!--/fig--> off
(<!--fig:qatar.alonePct-->98.241<!--/fig--> % by the method alone;
<!--fig:qatar.corrections-->21<!--/fig--> correction entries).

- Kept-table sun (2009), Fajr 18° (−1 min), sunrise 0.8333°, Dhuhr (+1 min),
  Asr (+1 min), Maghrib (+2 min; +3 min in Ramadan), and Isha ninety minutes
  after the printed Maghrib.
- Full formula: [methods reference](methods.md#qatar).

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/qatar';

const { place } = nearestPlace('qatar', 25.2854, 51.531)!;  // Doha
const day = timesFor(place, '2026-10-15');
```

## Oman (`mihrab-methods/oman`)

Ministry of Endowments and Religious Affairs:
<!--fig:oman.places-->86<!--/fig--> places,
<!--fig:oman.times-->55,362<!--/fig--> times checked over
<!--fig:oman.span-->1 Jan 2024 → 31 Dec 2028<!--/fig-->, <!--fig:oman.off-->0<!--/fig--> off
(<!--fig:oman.alonePct-->100.000<!--/fig--> % by the method alone;
<!--fig:oman.corrections-->0<!--/fig--> correction entries).

- The Ministry's own arithmetic: one sun for the day at 0h UT, Fajr and
  Isha at 18°, sunrise and sunset at 5/6°, Dhuhr, Asr and Maghrib five
  minutes after the computed moment, at each place's point in whole
  minutes of arc on UTC+4, each time to the nearest second and then to the
  minute.
- Full formula: [methods reference](methods.md#oman-the-ministry-of-endowments-and-religious-affairs-times).

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/oman';

const { place } = nearestPlace('oman', 23.5880, 58.3829)!;  // Muscat
const day = timesFor(place, '2026-12-13');
```

## Jordan (`mihrab-methods/jordan`)

Ministry of Awqaf, Islamic Affairs and Holy Places:
<!--fig:jordan.places-->17<!--/fig--> zones,
<!--fig:jordan.times-->37,230<!--/fig--> times checked over
<!--fig:jordan.span-->1 Jan 2026 → 31 Dec 2026<!--/fig-->, <!--fig:jordan.off-->0<!--/fig--> off
(<!--fig:jordan.alonePct-->98.380<!--/fig--> % by the method alone;
<!--fig:jordan.corrections-->603<!--/fig--> correction entries).

- Fajr and Isha at 18° (with each zone's Fajr margin), sunrise and Maghrib
  with each zone's eastward and westward horizon dip allowance, Dhuhr at
  transit, and refracted apparent-sun Asr, rounded to the nearest minute on
  Jordan's year-round UTC+3 clock.
- Full formula: [methods reference](methods.md#jordan).

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/jordan';

const { place } = nearestPlace('jordan', 31.9539, 35.9106)!;  // Amman
const day = timesFor(place, '2026-10-15');
```

## In other languages

All five methods are also available over the [HTTP API](prayer-time-api.md)
and in Python (`pip install mihrab-methods`), Swift, Kotlin and Dart:
[examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by any
of these authorities. It matches their published timetables; it does not
copy or redistribute them. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
