---
title: Kazakhstan, Tatarstan & Russia prayer times – DUMK, DUM RT and CDUM in code
description: Offline prayer-time calculation methods matching the published timetables of Kazakhstan (DUMK), Tatarstan (DUM RT), and Russia's Central Muftiate (CDUM) to the printed minute.
permalink: /kazakhstan-russia-prayer-times/
---

# Kazakhstan, Tatarstan and Russia prayer times

Mihrab Methods implements each body's own calculation method separately,
with its own per-authority import, city points and checked span.

## Kazakhstan (`mihrab-methods/kazakhstan`)

Spiritual Administration of Muslims of Kazakhstan:
<!--fig:kazakhstan.places-->84<!--/fig--> cities,
<!--fig:kazakhstan.times-->551,880<!--/fig--> times checked over
<!--fig:kazakhstan.span-->1 Jan 2025 → 31 Dec 2027<!--/fig-->, <!--fig:kazakhstan.off-->0<!--/fig--> off
(<!--fig:kazakhstan.alonePct-->100.000<!--/fig--> % by the method alone;
<!--fig:kazakhstan.corrections-->0<!--/fig--> correction entries).

- Short solar series computed once per prayer at fixed first-guess hours
  (not iterated), on UTC+5 nationwide.
- Fajr and Isha at 15° below the horizon (capped at a quarter of the night
  when twilight exceeds it or does not form); sunrise and sunset at 0.833°;
  Hanafi Asr (two shadow lengths beyond the noon shadow, the one Asr the
  Administration prints).
- Margin of 3 minutes (5 minutes from 48° N) on sunrise, Dhuhr, Asr and
  Maghrib, none on Fajr or Isha; rounded to the nearest minute.
- Full formula: [methods reference](methods.md#kazakhstan).

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/kazakhstan';

const { place } = nearestPlace('kazakhstan', 43.2389, 76.8897)!;  // Almaty
const day = timesFor(place, '2026-10-15');
```

## Tatarstan (`mihrab-methods/tatarstan`)

Spiritual Administration of Muslims of the Republic of Tatarstan:
<!--fig:tatarstan.places-->44<!--/fig--> places,
<!--fig:tatarstan.times-->192,720<!--/fig--> times checked over
<!--fig:tatarstan.span-->1 Jan 2026 → 31 Dec 2027<!--/fig-->, <!--fig:tatarstan.off-->0<!--/fig--> off
(<!--fig:tatarstan.alonePct-->98.041<!--/fig--> % by the method alone;
<!--fig:tatarstan.corrections-->3,775<!--/fig--> correction entries).

- Meeus's apparent sun iterated at each time's own moment.
- Fajr (end of sahur) at 18° rounded down; sunrise and Maghrib at 0.8333°
  plus each place's horizon allowance, Dhuhr at transit and Isha at 15°, all
  rounded up.
- **Hanafi Asr only:** the timetable prints only the Hanafi Asr (two shadow
  lengths on the refracted apparent sun, rounded up), and the method returns
  it whatever shadow length is asked for.
- In summer when 18° twilight does not form, Fajr is 121 minutes before the
  printed sunrise and Isha is 90 minutes after the printed Maghrib.
- Full formula: [methods reference](methods.md#tatarstan).

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/tatarstan';

const { place } = nearestPlace('tatarstan', 55.7961, 49.1064)!;  // Kazan
const day = timesFor(place, '2026-10-15');
```

## Russia: Central Muftiate (`mihrab-methods/cdum`)

Central Spiritual Administration of Muslims of Russia:
<!--fig:cdum.places-->18<!--/fig--> cities,
<!--fig:cdum.times-->39,342<!--/fig--> times checked over
<!--fig:cdum.span-->1 Jan 2026 → 31 Dec 2026<!--/fig-->, <!--fig:cdum.off-->0<!--/fig--> off
(<!--fig:cdum.alonePct-->99.877<!--/fig--> % by the method alone;
<!--fig:cdum.corrections-->48<!--/fig--> correction entries).

- Short solar series computed once per prayer at fixed first-guess hours
  (not iterated).
- Fajr at 18°, Isha at 17°, sunrise and Maghrib at 0.833°; 2-minute margin
  on every time (earlier on Fajr and sunrise, later on Dhuhr, Asr, Maghrib
  and Isha), rounded to the nearest minute.
- **Hanafi Asr only:** the timetables print only the Hanafi Asr (two shadow
  lengths), and the method returns it whatever shadow length is asked for.
- In summer when 18° or 17° twilight does not form, Fajr or Isha follows the
  45th parallel's share of the night on the place's own meridian, truncated
  to the whole minute.
- Full formula: [methods reference](methods.md#russia-the-central-muftiate).

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/cdum';

const { place } = nearestPlace('cdum', 54.7388, 55.9721)!;  // Ufa
const day = timesFor(place, '2026-10-15');
```

## In other languages

All three methods are also available over the [HTTP API](prayer-time-api.md)
and in Python (`pip install mihrab-methods`), Swift, Kotlin and Dart:
[examples](examples.md).

Mihrab Methods is independent and not affiliated with or endorsed by any
of these bodies. It matches their published timetables; it does not copy or
redistribute them. [Why this can be used freely](legal.md).

More: [verification](verification.md) · [all methods](prayer-time-calculation-methods.md) · [examples](examples.md)
