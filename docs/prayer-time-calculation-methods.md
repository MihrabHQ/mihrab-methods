---
title: Prayer time calculation methods compared – authorities and conventions
description: Which prayer time calculation method should an app use? The difference between angle conventions (MWL, ISNA, Egypt, Karachi, Umm al-Qura) and the methods Islamic authorities actually publish by, with the authorities Mihrab Methods reproduces.
permalink: /prayer-time-calculation-methods/
---

# Prayer time calculation methods

Two different things are called a "calculation method", and the difference
is why two apps disagree by a few minutes in the same city.

## A convention: two angles

The well-known named methods are **conventions**: a twilight angle for Fajr
and one for Isha (or a fixed interval), applied to the plain astronomical
calculation.

| Convention | Fajr | Isha |
|---|---|---|
| Muslim World League (`mwl`) | 18° | 17° |
| Islamic Society of North America (`isna`) | 15° | 15° |
| Egyptian General Authority of Survey (`egypt`) | 19.5° | 17.5° |
| University of Islamic Sciences, Karachi (`karachi`) | 18° | 18° |
| Umm al-Qura University, Makkah (`ummalqura`) | 18.5° | 90 minutes after Maghrib |

A convention answers anywhere on Earth, and it is the right tool where no
authority publishes a timetable. It is not what a national authority's
timetable is computed with.

## An authority's method: everything else

The timetable a country's mosques follow is produced by a specific
procedure. Besides the angles it has:

- **precautionary margins** (*temkin*, *ihtiyat*): Dhuhr a few minutes
  after transit, Maghrib a few after sunset, sunrise a few early;
- **its own sun**: which ephemeris, and at what moment of the day it is
  evaluated — once at midnight UT, at local noon, per prayer;
- **its own rounding**: to the nearest minute, always up, up for some
  prayers and down for others;
- **reference points**: the coordinates each town is computed at, sometimes
  a different point per prayer, sometimes with the horizon's dip for
  altitude;
- **high-latitude rules**: what is printed when twilight does not end in
  summer;
- **the Asr it prints**: one shadow length (Shafi'i, Maliki, Hanbali) or
  two (Hanafi);
- **the clock it prints in**, which is not always the place's time zone.

Get the angles right and the rest wrong, and the result is within a minute
or two of the timetable on most days and several minutes off on some.
"A minute or two" is the difference between a fast that is valid and one
that is not, so the mosque's timetable is what people trust.

Mihrab Methods implements each authority's **whole procedure**, and keeps a
method only when it lands on the printed minute for every time of every
day the authority has published. Each method is written out in words and
formulas in [the methods reference](methods.md).

## The authorities reproduced

<!-- certification-table:start -->

| Authority | Tables matched | Places | Times checked | Off the printed minute | By the method alone | Correction entries | Checked over |
|---|---|---:|---:|---:|---:|---:|---|
| [**Sweden**](sweden-prayer-times.md) | Islamiska Förbundet’s tables | 108 | 467,916 | **0** | 99.982 % | 271 | 1 Jan 2026 → 31 Dec 2027 |
| [**Diyanet**](diyanet-prayer-time-calculation.md) | its tables worldwide | 8,318 | 71,630,078 | **0** | 99.987 % | 9,360 | 1 Jan 2024 → 31 Dec 2027 |
|  | its tables for Sweden | 159 | 1,393,794 | **0** | 99.981 % |  | 1 Jan 2024 → 31 Dec 2027 |
| [**Morocco**](morocco-habous-prayer-times.md) | Habous | 164 | 133,470 | **0** | 99.678 % | 429 | 27 Aug 2026 → 9 Jan 2027 |
| [**Algeria**](algeria-prayer-times.md) | Ministry of Religious Affairs | 68 | 101,184 | **0** | 99.365 % | 642 | 1 Oct 2026 → 5 Jun 2027 |
| [**Indonesia**](kemenag-prayer-times.md) | Kemenag | 517 | 544,650 | **0** | 99.576 % | 2,305 | 7 Oct 2026 → 31 Mar 2027 |
| [**Türkiye Takvimi**](turkiye-takvimi-prayer-times.md) | its cities’ years | 821 | 3,608,568 | **0** | 99.952 % | 1,718 | 31 Dec 2025 → 2 Jan 2028 |
| [**Kazakhstan**](kazakhstan-russia-prayer-times.md) | the Spiritual Administration’s times | 84 | 551,880 | **0** | 100.000 % | 0 | 1 Jan 2025 → 31 Dec 2027 |
| [**Egypt**](egypt-prayer-times.md) | the Survey Authority’s times | 76 | 335,064 | **0** | 98.246 % | 5,877 | 1 Jan 2026 → 31 Dec 2027 |
| **Brunei** | the Ministry’s times | 4 | 17,064 | **0** | 99.671 % | 56 | 9 Jan 2025 → 31 Dec 2026 |
| [**Qatar**](gulf-prayer-times.md) (not certified) | the Calendar House’s times | 1 | 1,200 | **3** | 98.000 % | 21 | 16 Jun 2026 → 1 Jan 2027 |
| [**Kuwait**](gulf-prayer-times.md) | the Ministry’s table | 46 | 201,480 | **0** | 95.205 % | 9,660 | 1 Jan 2026 → 31 Dec 2027 |
| [**Jordan**](gulf-prayer-times.md) | the Ministry’s times | 17 | 37,230 | **0** | 98.380 % | 603 | 1 Jan 2026 → 31 Dec 2026 |
| [**Tatarstan**](kazakhstan-russia-prayer-times.md) | the Administration’s timetable | 44 | 192,720 | **0** | 98.041 % | 3,775 | 1 Jan 2026 → 31 Dec 2027 |
| [**Russia (Central Muftiate)**](kazakhstan-russia-prayer-times.md) | the Central Muftiate’s timetables | 18 | 39,342 | **0** | 99.877 % | 48 | 1 Jan 2026 → 31 Dec 2026 |
| **Albania** | the Community’s calendar | 22 | 96,360 | **0** | 97.876 % | 2,046 | 1 Jan 2026 → 31 Dec 2027 |
| **Bulgaria** | the Grand Mufti’s Office’s timetable | 48 | 114,048 | **0** | 97.727 % | 2,448 | 1 Jan 2026 → 31 Jan 2027 |
| [**Pakistan (Banuri Town)**](pakistan-banuri-prayer-times.md) | Jamia Banuri Town’s timetable | 100 | 254,400 | **0** | 99.995 % | 12 | 1 Jan 2026 → 28 Feb 2027 |
| [**United Arab Emirates**](gulf-prayer-times.md) | the Authority’s times | 41 | 179,580 | **0** | 98.221 % | 3,036 | 1 Jan 2026 → 31 Dec 2027 |
| [**Iran (Tehran Institute of Geophysics)**](iran-tehran-prayer-times.md) | the Institute of Geophysics’ sheets | 31 | 90,520 | **0** | 99.002 % | 903 | 21 Mar 2025 → 20 Mar 2027 |
| [**United Kingdom (Wifaqul Ulama)**](wifaqul-ulama-prayer-times.md) | Wifaqul Ulama’s timetables | 81 | 350,400 | **0** | 98.625 % | 4,641 | 1 Jan 2026 → 31 Dec 2027 |
| [**Tunisia**](tunisia-prayer-times.md) | the Institute’s times | 258 | 989,105 | **0** | 99.083 % | 9,064 | 1 Jan 2025 → 31 Dec 2027 |
| [**Saudi Arabia**](umm-al-qura-prayer-times.md) | the Umm al-Qura calendar’s times | 173 | 757,740 | **0** | 99.663 % | 2,552 | 1 Jan 2026 → 31 Dec 2027 |
| [**Norway**](norway-prayer-times.md) | Islamsk Råd Norge’s times | 358 | 1,568,040 | **0** | 99.995 % | 67 | 1 Jan 2026 → 31 Dec 2027 |
| [**Maldives**](maldives-prayer-times.md) | the Ministry of Islamic Affairs’ table | 42 | 276,144 | **0** | 90.477 % | 8,787 | 1 Jan 2026 → 31 Dec 2028 |
| [**Oman**](gulf-prayer-times.md) | the Ministry of Endowments and Religious Affairs’ times | 86 | 55,362 | **0** | 100.000 % | 0 | 1 Jan 2024 → 31 Dec 2028 |
| [**Sri Lanka**](sri-lanka-prayer-times.md) | the All Ceylon Jamiyyathul Ulama’s table | 13 | 85,488 | **0** | 87.383 % | 3,596 | 1 Jan 2026 → 31 Dec 2028 |
| [**Austria (IGGÖ)**](austria-iggo-prayer-times.md) | IGGÖ’s unified prayer times (Diyanet’s tables) | 9 | 21,348 | **0** | 99.981 % | 4 | 1 Mar 2023 → 31 May 2027 |
| [**South Africa (MJC)**](cape-town-mjc-prayer-times.md) (not certified) | the Muslim Judicial Council’s salaah times for Cape Town | 1 | 558 | **26** | 90.501 % | 27 | 1 Oct 2026 → 31 Jan 2027 |

26 of 28 methods certified; 29 of 84,094,733 times off the printed minute. Last checked 1 January 2027. Generated from [`certification.json`](https://github.com/MihrabHQ/mihrab-methods/blob/main/certification.json) by `scripts/readme.mjs`.

<!-- certification-table:end -->

"By the method alone" is the formula with nothing added. The remaining
fraction is rounding: times where the authority's own arithmetic falls a
fraction of a second on the other side of a minute. Those are listed, one
by one, in a small correction list per authority, and with it the method
is at zero off. [How this is verified, and its limits](verification.md).

## Choosing one in code

```ts
import { defaultAuthorityFor } from 'mihrab-methods/locate';
import { nearestPlace, timesFor, methodInfo } from 'mihrab-methods';
import { standardTimes } from 'mihrab-methods/standard';

const authority = defaultAuthorityFor(lat, lng);   // the authority that publishes for this point, or null
if (authority) {
  const { place } = nearestPlace(authority, lat, lng)!;
  timesFor(place, date);                            // that authority's method
  methodInfo(authority);                            // its angles, margins, rounding, sources
} else {
  standardTimes({ lat, lon: lng, date, tz, convention: 'mwl' });   // a convention, marked 'calculated'
}
```

### Asr: Shafi'i or Hanafi

Each timetable prints one Asr, and `timesFor` gives that one by default.
Ask for the other by name with `{ asr: 'hanafi' }` or `{ asr: 'shafii' }`;
`asrShadow` on the answer says which came back (1 or 2 shadow lengths).
An Asr the timetable does not print is computed by the same method but was
not checked against a printed column, and its `basis` says so
(`'unchecked'`).

### What is not here

No method for an authority is included until it reaches zero off, so some
countries are absent. Saudi Arabia's Umm al-Qura calendar, for one, is
available as a convention (above) but not as a verified authority method.
[Where each method stands](status.md) lists what is covered and what is not.

More: [Diyanet's method](diyanet-prayer-time-calculation.md) ·
[Sweden](sweden-prayer-times.md) ·
[prayer time API](prayer-time-api.md) ·
[source on GitHub](https://github.com/MihrabHQ/mihrab-methods)
