---
description: Current certification status, coverage spans, edge cases, and known gaps for every authority method in mihrab-methods.
---

# Where each method stands

Every figure in the table and in the paragraphs below is generated from
[`certification.json`](https://github.com/MihrabHQ/mihrab-methods/blob/main/certification.json) (`node scripts/readme.mjs`),
except inside the blocks marked **Research note**: those are a dated record
of the research, kept so nothing is lost, and their counts are not part of
the certification.

## The gate: 100 % or not at all

A method may be used only once it reproduces **every** time of its
authority's timetable on the printed minute — not one minute off, anywhere.
`npm run certify` checks each method day by day and writes
`certification.json`; `timesFor` throws `UncertifiedMethodError` for any
method not certified there, and says `status: 'method-only'` for a date
beyond the span it was checked over — except where the authority prints the
same table every year (Bulgaria, the Maldives): there every year from the
first one checked is the same table, and certified. `candidateTimes` runs a method
regardless, for research and for the check itself — not for showing anyone
their prayer times.

Days the timetable itself gets wrong (another town's times under a name, a
previous year's figures for the date, a figure that differs from the
authority's own) are set aside and listed in the record, so each can be
judged.

The goal is 100 % on the printed minute, for every time of a full year, for
each method.

<!-- certification-table:start -->

| Authority | Tables matched | Places | Times checked | Off the printed minute | By the method alone | Correction entries | Checked over |
|---|---|---:|---:|---:|---:|---:|---|
| [**Sweden**](sweden-prayer-times.md) | Islamiska Förbundet’s tables | 108 | 467,922 | **0** | 99.982 % | 271 | 1 Jan 2026 → 31 Dec 2027 |
| [**Diyanet**](diyanet-prayer-time-calculation.md) | its tables worldwide | 8,318 | 71,630,078 | **0** | 99.987 % | 9,360 | 1 Jan 2024 → 31 Dec 2027 |
|  | its tables for Sweden | 159 | 1,393,794 | **0** | 99.981 % |  | 1 Jan 2024 → 31 Dec 2027 |
| [**Morocco**](morocco-habous-prayer-times.md) | Habous | 164 | 133,470 | **0** | 99.678 % | 429 | 27 Aug 2026 → 9 Jan 2027 |
| [**Algeria**](algeria-prayer-times.md) | Ministry of Religious Affairs | 68 | 101,184 | **0** | 99.365 % | 642 | 1 Oct 2026 → 5 Jun 2027 |
| [**Indonesia**](kemenag-prayer-times.md) | Kemenag | 521 | 548,874 | **0** | 99.579 % | 2,308 | 7 Oct 2026 → 31 Mar 2027 |
| [**Türkiye Takvimi**](turkiye-takvimi-prayer-times.md) | its cities’ years | 821 | 3,610,758 | **0** | 99.940 % | 2,158 | 31 Dec 2025 → 2 Jan 2028 |
| [**Kazakhstan**](kazakhstan-russia-prayer-times.md) | the Spiritual Administration’s times | 84 | 705,600 | **0** | 100.000 % | 0 | 1 Jan 2025 → 31 Dec 2028 |
| [**Egypt**](egypt-prayer-times.md) | the Survey Authority’s times | 76 | 335,064 | **0** | 98.305 % | 5,679 | 1 Jan 2026 → 31 Dec 2027 |
| **Brunei** | the Ministry’s times | 4 | 17,064 | **0** | 99.671 % | 56 | 9 Jan 2025 → 31 Dec 2026 |
| [**Qatar**](gulf-prayer-times.md) | the Calendar House’s times | 1 | 1,194 | **0** | 98.241 % | 21 | 16 Jun 2026 → 31 Dec 2026 |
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
| [**Saudi Arabia**](umm-al-qura-prayer-times.md) | the Umm al-Qura calendar’s times | 173 | 1,137,648 | **0** | 99.690 % | 3,524 | 1 Jan 2026 → 31 Dec 2028 |
| [**Norway**](norway-prayer-times.md) | Islamsk Råd Norge’s times | 358 | 1,568,040 | **0** | 99.995 % | 67 | 1 Jan 2026 → 31 Dec 2027 |
| [**Maldives**](maldives-prayer-times.md) | the Ministry of Islamic Affairs’ table | 42 | 276,144 | **0** | 90.477 % | 8,787 | 1 Jan 2026 → 31 Dec 2028 |
| [**Oman**](gulf-prayer-times.md) | the Ministry of Endowments and Religious Affairs’ times | 86 | 88,662 | **0** | 100.000 % | 0 | 1 Jan 2024 → 31 Dec 2029 |
| [**Sri Lanka**](sri-lanka-prayer-times.md) | the All Ceylon Jamiyyathul Ulama’s table | 13 | 85,488 | **0** | 87.383 % | 3,596 | 1 Jan 2026 → 31 Dec 2028 |
| [**Austria (IGGÖ)**](austria-iggo-prayer-times.md) (not certified) | IGGÖ’s unified prayer times (Diyanet’s tables) | 9 | 24,642 | **1** | 99.979 % | 4 | 1 Mar 2023 → 31 Jul 2027 |
| [**South Africa (MJC)**](cape-town-mjc-prayer-times.md) | the Muslim Judicial Council’s salaah times for Cape Town | 1 | 558 | **0** | 99.641 % | 2 | 1 Oct 2026 → 31 Jan 2027 |

27 of 28 methods certified; 1 of 84,671,369 times off the printed minute. Last checked 1 January 2027. Generated from [`certification.json`](https://github.com/MihrabHQ/mihrab-methods/blob/main/certification.json) by `scripts/readme.mjs`.

<!-- certification-table:end -->

## Sweden

Islamiska Förbundet's timetable, and only that: certified over
<!--fig:sweden.check0.span-->1 Jan 2026 → 31 Dec 2027<!--/fig--> against its published tables
(<!--fig:sweden.check0.places-->108<!--/fig--> of its towns). The places Diyanet itself lists in
Sweden are Diyanet's, below. Sweden's correction list still carries a copy
of their entries, for apps made before the two were parted. Set aside from Islamiska
Förbundet's: <!--fig:sweden.check0.sourceFaults-->853<!--/fig--> times that differ from Diyanet's own
table for the day (its next year's rows repeat this year's figures), and
<!--fig:sweden.check0.copiedRows-->0<!--/fig--> rows copied from another day. On each, the method
gives Diyanet's own table.

> **Research note, 2026-10-16** (not generated): Kiruna, printed with
> Umeå's times, is not compared; Islamiska Förbundet lists 108 towns.

## Diyanet

Certified over <!--fig:diyanet.span-->1 Jan 2024 → 31 Dec 2027<!--/fig--> for <!--fig:diyanet.check0.places-->8,318<!--/fig-->
places in Türkiye, Northern Cyprus and abroad, and over <!--fig:diyanet.check1.span-->1 Jan 2024 → 31 Dec 2027<!--/fig--> for the
<!--fig:diyanet.check1.places-->159<!--/fig--> places it lists in Sweden.
Each place is computed at a point of its own, checked to lie in the place's
country.

> **Research note, 2026-10-16** (not generated). Of the 8 528 places
> Diyanet lists, 8 291 were included, with Sweden's 159. Not yet included:
>
> - 147 places that could not be placed — seven of them Diyanet serves no
>   table for (Grozny, Gudermes, Shali and Urus-Martan, Rožaje, Monte
>   Carlo, Punta Arenas), the rest names the gazetteer does not match;
> - 75 whose tables the method does not yet follow over all four years —
>   about half of them in Mexico and Australia, whose tables keep a clock of
>   their own, the rest scattered (Kazan, Fez, Ushuaia, Svalbard among them);
> - 12 whose tables Diyanet computes at a point elsewhere — in another
>   country, at sea or in the other hemisphere (Tupiza, Ribeirão das Neves,
>   Montería, Hami, Kungälv and Galena among them);
> - Syktyvkar, whose 2024 and 2027 tables print a Fajr hours from its 2025
>   and 2026 ones;
> - Ping Tung City and Rilchingen-Hanweiler, each listed again at the same
>   point (as Pingtung and Kleinblittersdorf) with a table a minute apart on
>   two days.
>
> **Research note, 2026-11-11, the places not yet included** (not
> generated). The 237 were gone through again, blind: each table's latitude
> from its day length, its longitude and clock from its Dhuhr, then the
> gazetteer by name and zone, then the 0.001° lattice. 186 more are now
> included, 61 of them on a clock of their table's own. Still out:
>
> - 7 Diyanet serves no table for, and 22 that could not be placed;
> - 9 the method does not follow: Lugano, Mistelbach, Zemplín, Ushuaia,
>   Syktyvkar, Kløfta, Ukhta and Río Gallegos, and Le Pont-de-Claix, whose
>   Fajr is 2–23 minutes from its table's between 18 May and 20 June 2026;
> - 7 whose table is another place's than the name says (listed as Uliastay,
>   Amur, Boro Burgaasa, Karatau, Awash, Pokachi and Velikiye Luki);
> - 4 listed a second time at the same point as a place already included;
> - Brazzaville and Pointe-Noire, which Diyanet lists under no country.
>
> **Research note, 2026-11-11** (not generated). Every place with two or
> more corrections was tried one step of the 0.001° lattice away in each
> direction (2,086 places). Fifteen sit a step from where their table is
> computed, and moving them takes 256 corrections off the list: Logoysk
> 55 → 13 times off by the method alone, Alchevsk 35 → 2, Changchun 31 → 1,
> Nuuk 28 → 1, Bad Dürrheim 34 → 11, Keshan 26 → 10, Okazaki 15 → 0, Playa
> del Carmen 12 → 0, Sandgate 12 → 1, Gosnells 12 → 1, Al Fayyum 10 → 0,
> Ayr 9 → 0, Guaymas 7 → 0, Mérida 6 → 1, Ciudad Delicias 5 → 0. The other
> 2,071 are where they should be. The fifteen are for Diyanet's next
> revision: moving a point changes what the method prints there, and a
> revision raised for fifteen places would ask every reader of Diyanet's
> times to update for nothing they would see.

## Morocco

Certified over <!--fig:morocco.span-->27 Aug 2026 → 9 Jan 2027<!--/fig--> (<!--fig:morocco.check0.places-->164<!--/fig-->
cities): the method gives <!--fig:morocco.alonePct-->99.678<!--/fig--> % alone, and a list of
<!--fig:morocco.corrections-->429<!--/fig--> corrections the rest. Certification covers only the dates
in the table: each newly published month is checked against the method, and
its corrections are added in a new list.

> **Research note, 2026-11-12** (not generated). Revision 2's points were
> fitted on the autumn of 2026, and autumn is the season that says least
> about a city's latitude. The ministry's pages of July and August 2022, in
> the Internet Archive for nearly every city, are the same program in
> summer. On those days and the rest since May 2022 revision 2 gave the
> printed minute for 98.95 % (185 of 17,580 times off). Refitting each
> city's point on the 2026 tables and half of those days took the misses on
> the other half from 185 to 147, so revision 3 is the refit on all of
> them: 112 points moved, none by more than 0.014° of latitude or 0.01° of
> horizon, and on every day held the misses fell by half. Only Rabat has
> every season of this program; winter and spring are still seen through
> one city.

## Algeria

Certified over <!--fig:algeria.span-->1 Oct 2026 → 5 Jun 2027<!--/fig--> (<!--fig:algeria.check0.places-->68<!--/fig-->
cities): the method gives <!--fig:algeria.alonePct-->99.365<!--/fig--> % alone, and a list of
<!--fig:algeria.corrections-->642<!--/fig--> corrections the rest. The method is at its limit: the
angles, horizon, Maghrib margin, rounding, sun series, iterations and city
points are each sharp optima, and the corrections are independent
differences of about a second or less (no pattern by prayer, city, date or
season; refitting the points to them only fits noise, and is worse on days
held out).

## Indonesia

Certified over <!--fig:indonesia.span-->7 Oct 2026 → 31 Mar 2027<!--/fig--> (<!--fig:indonesia.check0.places-->521<!--/fig-->
regencies and cities): the method gives <!--fig:indonesia.alonePct-->99.579<!--/fig--> % alone, and a
list of <!--fig:indonesia.corrections-->2,308<!--/fig--> corrections the rest. Since revision 2 nothing
is fitted: each regency is computed at the ministry's own coordinates, with
the sun taken without ΔT as the ministry's program takes it. The corrections
are independent differences at a minute's edge.

> **Research note, 2027-01-01** (not generated). The ministry's site lists
> 514 places. Jakarta's five cities are revision 3's: none of them is one of
> the seven places the site has dropped, which are 790 to 3,200 km away and
> share no day's times with them. At the site's own point for each, the
> method alone is a minute off on a handful of times from October to March;
> Central Jakarta's list also holds the days before 21 December, which were
> printed for the one Jakarta.

> **Research note, 2026-11-11** (not generated), on revision 1. Its points
> were fitted to October–December 2026, and on those months the method
> alone was a minute off once in 3,200 times; on January 2027, which the
> fit had not seen, once in 300. The fitted points had taken up a fifth of
> a second that belongs to the sun (ΔT), which no point can carry through
> the seasons. A figure "by the method alone" over the months a method's
> points were fitted to says less than it seems: Morocco's and Algeria's
> points are fitted too (Morocco's against every season of 2014–2025;
> refitting them freely to the 2026 autumn made unseen days three times
> worse, so they stand).
>
> Revision 1 said: Karawang's Asr, Maghrib
and Isha are computed at a second point, about 2 km north-east of its first
> (its afternoon fits it, and it holds on days held out). The corrections are
> independent differences at a minute's edge, and refitting points to them
> only fits noise.

> **Research note, 2026-10-16** (not generated), on the list of 84 then:
> median 0.2 s from the minute's edge, nine in ten under 1.3 s, the largest
> 3.9 s — eight of them at Sibolga, whose mornings no point fits. Certification covers only the dates in the tables:
each newly published month is checked against the method, and its
corrections are added in a new list.

> **Research note, 2026-11-11, eleven earlier months** (not generated).
> Revision 2 was run, without its list, against the ministry's tables for
> November 2025 → September 2026, which it had never seen: 1,036,068 times,
> never more than a minute off, and month by month off 0.03–0.14 % of the
> time, as over the certified months. The exception is two days, 21 and 22
> March 2026, when a third of the ministry's own times are a minute later
> than on the days around them, in every prayer and across the country. A
> small yearly wave fitted to what is left halves it on the months it was
> fitted to and does nothing for the months after, so the method was left
> as it is.

## Türkiye Takvimi

Certified over <!--fig:turkiyetakvimi.span-->31 Dec 2025 → 2 Jan 2028<!--/fig--> (<!--fig:turkiyetakvimi.check0.places-->821<!--/fig-->
cities — Türkiye's province centres and districts): the method gives <!--fig:turkiyetakvimi.alonePct-->99.940<!--/fig--> %
alone, and a list of <!--fig:turkiyetakvimi.corrections-->2,158<!--/fig--> corrections the rest.
Fajr is the calendar's Sabâh; its İmsâk is not among the six times the
library gives. Each city is at the point and with the temkin its year
shows: the calendar's own files give the point only to the arc-minute.

> **Research note, 2026-12-08, the 2027 year** (not generated). The
> calendar's 2027 year came in a minute off revision 1 on 22–27 % of its
> times, in every column (Sabâh too, which has no temkin) and every city,
> half early and half late, with the mean unchanged: Sabâh late in spring
> and early in autumn, Dhuhr a tenth of a minute either way twice a year.
> That is the sun taken at the wrong moment. One moment for the whole day
> did not fit; each event's own moment six hours later took the misses to
> 1–2 %, with the morning's best shift a little longer than the evening's;
> and the sun of the same month and day a year earlier — a year being
> 365.24 days, about 5.8 hours along the sun's path — took them to 0.00–0.04 %,
> the 2026 year's own rate. The 2028 days the 2027 year prints (1–2
> January) take 2027's sun the same way; the 2026 year (31 December 2025
> on) takes each date's own. Where two years cover a day the later one is
> kept, so 31 December 2026 to 2 January 2027 are the 2027 year's. Erdek
> and Tekman fit 2027 only at points 9″ and 7″ from their 2026 ones (the
> calendar's own city data moved): their 34 misses stay with the
> corrections, as one point serves both years. 25 other cities were
> refitted to both years together, 1,709 → 1,649 misses.
>
> **Research note, 2026-11-11, the districts** (not generated). For each
> district Diyanet lists in Türkiye the calendar's city of the same name
> was looked for within 20 km of it: 833 of 869 have one. Each was fitted
> to its year (latitude within 0.02° of the calendar's file, then the
> longitude and the temkin) and taken in when the method alone was off at
> most six times in the year: 740 were, beside the 81 centres. The 16 left
> out are all on the northern edge, the Black Sea coast of Kastamonu and
> Sinop and three districts of Edirne and Kırklareli, off 8–39 times a
> year; Sinop itself needed a point outside its file's arc-minute, so the
> calendar does something there that is not read yet. Districts named
> alike carry their province in the name.
>
> **Research note, 2026-11-11** (not generated). The calendar lists about
> 120,000 cities; the first list was Türkiye's 81 province centres, where
> the method alone is a minute off about once in 3,400 times and never
> more. Each point and temkin was then searched within 0.03° for the
> fewest times off (71 → 52). İstanbul keeps ten corrections, all on
> sunrise and Maghrib in December 2026 with one in March, which no point
> or temkin within 0.12° removes; no other city has more than three. The rule for the nights that do not reach 19° (north of about
> 47.5°) is in the method as the calendar's northern cities show it, and no
> place of the list holds it to a table. A sample of 40 cities elsewhere in
> Türkiye and 38 in the rest of the world below 60°, fitted the same way,
> came out at about the same rate.

## Kazakhstan

Certified over <!--fig:kazakhstan.span-->1 Jan 2025 → 31 Dec 2028<!--/fig--> (<!--fig:kazakhstan.check0.places-->84<!--/fig-->
cities and towns, each at the coordinates the Administration gives it):
the method gives <!--fig:kazakhstan.alonePct-->100.000<!--/fig--> % alone, and its correction list has
<!--fig:kazakhstan.corrections-->0<!--/fig--> entries. Asr is the Hanafi one, the only Asr the Administration
prints; the library's Hanafi switch leaves it as it is, and there is no
table to hold a one-shadow Asr to.

> **Research note, 2026-11-11** (not generated). The method was read off
> ten cities' year first and then run against every place: nothing was
> fitted per place, and no point was moved. The margin steps from three
> minutes to five between 47.97° and 48.00° N in the places listed (three
> at 47.967°, five at 48.001°); 48° is taken as the step. Five more places the Administration
> lists have no year to check against and are left out.

## Egypt

Certified over <!--fig:egypt.span-->1 Jan 2026 → 31 Dec 2027<!--/fig--> (<!--fig:egypt.check0.places-->76<!--/fig-->
cities and towns): the method gives <!--fig:egypt.alonePct-->98.305<!--/fig--> % alone, and a list of
<!--fig:egypt.corrections-->5,679<!--/fig--> corrections the rest. The Authority publishes the
current year, so the span goes on a year at a time.

> **Research note, 2026-11-11** (not generated). The times off by the
> method alone are spread evenly over the six prayers, Dhuhr included
> (about 0.6 % each), and each is a single minute. No sun tried in its
> place — NOAA's series, the precise ephemeris with or without ΔT, the
> equation of time at a fixed hour — and no rounding by the second first
> removes them, so they are taken as the Authority's own program's and
> left to the list. Two things moved the fit most: Asr's noon shadow from
> the declination of local noon (about twenty times off a year per place
> down to two), and the equation of time at each time's own moment rather
> than noon's. The horizon was read as 0.845°, between 0.84° and 0.85°.
> Each place's point is fitted to its year; five more names the Authority
> lists carry no table and are left out.
>
> **Research note, 2026-12-31** (not generated). 2027 is computed by the
> same method. Some points moved with the year, by about 0.2° north at
> Berenice, Aswan and Baltim and 0.04° west at El Alamein and Saint
> Catherine: the method at 2026's points is a minute off there on 15 to 27 %
> of 2027's times, never further. Those points are left as they are and the
> list carries the minutes, so that a list for this revision serves every
> app that has it. Taba moved by half a degree of longitude (34.39° to
> 34.89° E), 2 to 3 minutes, which no list carries: its 2027 rows are set
> aside until a revision moves its point, and so is Beni Suef's row of
> 31 December, which is Fayoum's (`src/core/apart.ts`).
>
> **Research note, 2027-01-01** (not generated), revision 2. Read place by
> place, 37 of the 77 points moved for 2027, most by less than 0.02°. At
> 2026's points the method alone misses 7,011 of 2027's times, 2,190 of them
> Taba's; with the 37 moved, 1,187, as in 2026. The points are the
> ones with fewest times off over 2027. The list now carries 2026's minutes
> at those places instead, and Taba's 2026 rows are set aside in place of
> its 2027 ones.

## Brunei

Certified over <!--fig:brunei.span-->9 Jan 2025 → 31 Dec 2026<!--/fig--> (<!--fig:brunei.check0.places-->4<!--/fig-->
districts): the method gives <!--fig:brunei.alonePct-->99.671<!--/fig--> % alone, and a list of
<!--fig:brunei.corrections-->56<!--/fig--> corrections the rest. The Ministry prints one table
for the country and the districts as minutes on it, so the four districts
are one check counted four times.

> **Research note, 2026-11-11** (not generated). The Ministry's published
> list is entered by hand and carries slips: days with a figure that cannot
> be read as a time or that puts the day's times out of order, three dates
> entered twice, and a few days whose figure on one prayer stands more than
> two minutes from both the day before and the day after. Those days —
> eleven over the two years — are left out of the check and are not taught
> to the correction list: the method is held to the days the list prints
> soundly. What the sound days show: the sun is taken once for the day, at
> 0h UT (with it at each time's own moment the afternoon and evening times
> are off about one day in nine; taken once, one in three hundred); and
> Dhuhr is 1.06 minutes after the transit, not a whole minute (55 days off
> with a whole one, four with 1.06). The first eight days of January 2025
> are not in the list.

## Qatar

Certified over <!--fig:qatar.span-->16 Jun 2026 → 31 Dec 2026<!--/fig--> (<!--fig:qatar.check0.places-->1<!--/fig-->
place, Doha): the method gives <!--fig:qatar.alonePct-->98.241<!--/fig--> % alone, and a list of
<!--fig:qatar.corrections-->21<!--/fig--> corrections the rest.

> **Research note, 2026-11-12** (not generated). The span is short, and
> that is the thing to know about this method: the House changed its times
> with its 1448 calendar (Dhuhr and Asr moved a minute later, and the
> calendar carries a note about a new study), so only the months of 1448
> printed so far are this method's — 118 days, mid-June to mid-October.
> The margins were read from those days alone; winter has not been seen,
> and a margin that is slightly off would show there as more corrections
> and be refitted as a new revision. Nearly all of the days off are
> Maghrib's (and Isha's with it, being Maghrib plus ninety): its distance
> from the computed sunset drifts by about half a minute between June and
> September, which a fixed margin does not follow. Doha is the only place:
> the calendar prints Doha in full and, for Al-Shamal, Dukhan and Abu
> Samra, minutes to add at Fajr and Maghrib only.

> **Research note, 2026-11-17** (not generated). The year is now known
> ahead: the House's own app reads Doha's whole Gregorian year from its
> server, and every one of the 125 days held from the calendars and the
> home page agreed with it to the minute. That gave the first days the
> margins were not read from — 74, the unread 12 October – 10 November and
> the rest of 2026 — and on them the method alone is exact on 417 of 444
> times, never more than a minute off. Winter has now been seen, and it
> does not call for a new revision: fitting Doha's point, the horizon and
> the margins on June–September and scoring on October–December, the best
> rule cut the misses there from 22 to 18 and was worse at Fajr — no rule
> was exact. The two runs of five September days whose Maghrib is printed a
> minute later than its neighbours' (12–16 and 23–27) fit no geometry; they
> are the calendar's own, and the correction list carries them. The other
> five places the House gives (on its home page, daily) move a minute
> either way from Doha's day to day — computed at their own points, not
> Doha plus a fixed offset — and are not certified: a week of them is held.
>
> **Research note, 2026-12-08** (not generated). The House's app asks its
> server for a city's whole year by name (`getCashDataForCitiesPrayers/<city>`
> with `years`, read out of the app's compiled code), and Doha's 2025–2028
> answer settled the method: Fajr, sunrise and Maghrib are the same minute
> on the same date in all four years — a table computed once and kept —
> except Maghrib a minute later in each year's Ramadan. Revision 2 takes one
> year's sun (2007's, six hours on: the years around it fit within a few
> times of each other, the real year does not), whole minutes for every
> margin, Asr's shadow from noon's declination (27 misses of 365 Asr times
> became 4) and the Ramadan minute; the hundredths of revision 1 were whole
> minutes on a different sun. What the server holds for other years is not
> the House's word on them: 2027's Dhuhr and Asr are wrong by up to twenty
> minutes from January to May and a minute early after, 2028's a minute
> early (the program before 1448), and the five other places' years were
> written in April 2026 and differ from what the home page prints. The
> monthly calendars stay the authority; the server's Doha year is checked
> against them and against the kept table. The House's own printed
> calendars say the same back to 1445 AH: its documents page still links
> the wall calendars of 1443–1448, and the 1445 year (July 2023 – July
> 2024, read with the sheets' six clocks in any order) prints 2026's Fajr,
> sunrise and Maghrib on the same date on 301 of 342 days read, with Dhuhr
> and Asr a minute earlier (the program before 1448) — the kept table is at
> least three years old. The calendars also print, for Al-Shamal, Dukhan
> and Abu Samra, minutes to add to Doha's Fajr and Maghrib; those are set by
> hand in runs (Dukhan's Maghrib +3 for three weeks where the geometry gives
> +2.1), so those places are Doha's times plus a printed list, not a point
> of their own; the home page prints exactly that.
>
> **Research note, 2026-12-08, later** (not generated). Revision 3, on the
> House's whole 2026 year: the sun was searched over Meeus's, the
> Astronomical Almanac's approximate formula and NOAA's, every year from
> 1995 to 2030 and every hundredth of a day, the point, the horizon and
> Fajr's angle by descent. They all meet at about 26 misses of 1,825
> computed times, each a minute and within three seconds of the rounding
> edge (the Almanac's formula alone puts every Dhuhr on its minute, at 2007
> plus 0.3 day, but not the rest with it); what is left is the precision of
> a program not known, not a rule. Doha's point is 25°17′, 51°32′, as its
> degrees and minutes are usually given. The September Maghrib minutes are
> in every year the server holds and in the 1445 calendar; two Asr minutes
> on 20–21 April 2026 are in the new program's year only and are left to
> the correction list until the 1448 calendar for April prints them.

## Kuwait

Certified over <!--fig:kuwait.span-->1 Jan 2026 → 31 Dec 2027<!--/fig--> (<!--fig:kuwait.check0.places-->46<!--/fig-->
areas): the method gives <!--fig:kuwait.alonePct-->95.205<!--/fig--> % alone, and a list of
<!--fig:kuwait.corrections-->9,660<!--/fig--> corrections the rest. The Ministry prints one table
for Kuwait City and the areas as minutes on it, so the 46 areas are one
check counted 46 times — and the list is one list of 105 times a year,
written out for each area and each year.

> **Research note, 2026-11-12** (not generated). The table has no year: it
> is 366 days, the same every year, and 29 February repeats 28 February.
> Its Dhuhr is the transit of the sun of a year two after a leap year, and
> of the 1970s rather than now (1974 and 1978 give 360 of 365 days; later
> years of the same phase a few fewer, other phases far fewer), which is
> why no present-day calculation reproduces it. With 1978's sun the
> standard angles give Fajr and Maghrib on 357 days of 365, Dhuhr on 360,
> sunrise and Isha on 341, and Asr on 334 — Asr only with the noon shadow
> taken from noon's declination. The rest are a minute off with no pattern
> found, September's Asr apart, which runs half a minute early for the
> whole month. A table that never changes is certified once: the same list
> serves every year, only its dates are rewritten.

## Jordan

Certified over <!--fig:jordan.span-->1 Jan 2026 → 31 Dec 2026<!--/fig--> (<!--fig:jordan.check0.places-->17<!--/fig-->
zones): the method gives <!--fig:jordan.alonePct-->98.380<!--/fig--> % alone, and a list of
<!--fig:jordan.corrections-->603<!--/fig--> corrections the rest.

> **Research note, 2026-11-12** (not generated). A quarter of the list is
> one prayer in one zone: Aqaba's Maghrib (148 of its 365 days). Against
> the computed sunset it is 3.7 minutes later in winter and 5.1 in summer,
> which is neither a fixed angle nor fixed minutes — it follows the sun's
> bearing, the way a real skyline to the west would, and a single horizon
> allowance cannot. Aqaba's sunrise shows nothing of the kind. Without it
> the method alone is at 99.0 %. Each zone's Fajr margin is read off its
> own year (nothing in the Valley, Azraq, Ma'an, Aqaba and Ruwayshid; a
> minute at Umm al-Qutan); no rule common to the zones was found for it.
> Asr settled the family of the program: with Morocco's rule on the
> apparent sun it is off on 81 days of 6,205, with the plain shadow on
> more than 200.

## Tatarstan

Certified over <!--fig:tatarstan.span-->1 Jan 2026 → 31 Dec 2027<!--/fig--> (<!--fig:tatarstan.check0.places-->44<!--/fig-->
places): the method gives <!--fig:tatarstan.alonePct-->98.041<!--/fig--> % alone, and a list of
<!--fig:tatarstan.corrections-->3,775<!--/fig--> corrections the rest.

> **Research note, 2026-11-12** (not generated). The check is of six
> columns of the timetable's eight: the end of sahur as Fajr, sunrise, the
> zenith as Dhuhr, Asr, Maghrib and Isha. The other two are the mosques'
> own: a morning prayer 91 minutes before sunrise on all 16,060 rows, and a
> Dhuhr at a fixed clock time — 12:00 in thirty-seven districts, 11:45,
> 11:50, 12:05 or 12:15 in six, and in one 12:05 for seven weeks of winter
> and 12:00 otherwise. A reader in Tatarstan who follows the mosque wants
> those two, and an app can show them from the same sunrise; they are not
> times of the sun and are not certified here. The white-night rule is
> exact: on every row but four the dawn is the rule's when the morning's
> 18° twilight does not form and Isha is the rule's when the evening's does
> not. Asr decided the family of the program, as in Jordan: at two shadows
> on the apparent sun it is off about one day in thirty, on the true sun
> one day in four.
>
> **Research note, 2026-12-19** (not generated). The 2027 timetable had one
> day revision 1 could not reach: Bugulma on 9 May 2027, Isha printed
> 20:47 (Maghrib + 90), the method 21:47. That evening the sun grazes 18°:
> revision 1 found the 18° hour angle had a solution at the dusk's moment
> (by 0.0000005), while at its lowest, the lower transit, the sun stays
> above −18° (by 0.0001°). Across every place and day of 2026 and 2027 the
> timetable switches exactly where the sun's lowest altitude crosses −18°,
> the morning's dawn by the lower transit before noon and Isha by the one
> after; the nearest days either side of the line are 0.0029° and 0.0001°
> from it. Revision 2 asks it that way. 2026's correction list is the same
> at every place; 2027's needs only one-minute corrections.

## Russia: the Central Muftiate

Certified over <!--fig:cdum.span-->1 Jan 2026 → 31 Dec 2026<!--/fig--> (<!--fig:cdum.check0.places-->18<!--/fig-->
cities): the method gives <!--fig:cdum.alonePct-->99.877<!--/fig--> % alone, and a list of
<!--fig:cdum.corrections-->48<!--/fig--> corrections the rest.

> **Research note, 2026-11-12** (not generated). The Muftiate publishes
> twenty-one cities; eighteen are here. Kazan's page follows another rule
> (18° and 15°, no margins, fixed intervals in the white nights) and the
> city is in the Tatarstan method from its own Administration. Ufa's
> timetable is published as pictures. Salekhard, on the Arctic Circle,
> follows this method through the year — its days of midnight sun are the
> 45th parallel's own — but on five days at the edges of that season, when
> Maghrib falls after midnight, the page prints a Fajr in the evening and an
> Isha in the morning; a method should not give those, and the city is left
> out rather than certified around them. What decided the family of the
> program was sunrise: with an iterated sun one day in nine is a minute off
> at Moscow's latitude, with the sun taken once at 6h none is. The white-night
> rule was read from the ratio of the twilight to the night, which on any
> one date is the same in every northern city of the list and is the 45th
> parallel's; computed on the printed minutes and cut, it gives 2,525 of
> the 2,533 white-night times, and the other eight follow a neighbouring
> time that is itself on the other side of a minute.

## Albania

Certified over <!--fig:albania.span-->1 Jan 2026 → 31 Dec 2027<!--/fig--> (<!--fig:albania.check0.places-->22<!--/fig-->
towns): the method gives <!--fig:albania.alonePct-->97.876<!--/fig--> % alone, and a list of
<!--fig:albania.corrections-->2,046<!--/fig--> corrections the rest.

## Bulgaria

Certified over <!--fig:bulgaria.span-->1 Jan 2026 → 31 Jan 2027<!--/fig--> (<!--fig:bulgaria.check0.places-->48<!--/fig-->
towns): the method gives <!--fig:bulgaria.alonePct-->97.727<!--/fig--> % alone, and a list of
<!--fig:bulgaria.corrections-->2,448<!--/fig--> corrections the rest.

> **Research note, 2026-11-12** (not generated). Both are one town's table
> and a column of minutes, so a town's corrections are the reference town's
> own, on the same days: Tirana's 42 times and Sofia's 51 are all there is,
> each counted once a town. What the tables are not is a sun followed
> through the day. Fitted with the sun at each time's own moment, Sofia's
> mornings wanted the calendar three quarters of a day back and its evenings
> a day and a quarter; one sun for the whole day, read thirteen hours before
> the date begins, gives both. Tirana's is read at 0h UT. Neither moment is
> a round local hour, and the Bulgarian page names no year: whether its
> table is computed afresh each year or kept is not known from one year of
> it, and the next year's check will say. The margins are the old temkin:
> seven minutes at each end of the day, five on Dhuhr, four on Asr.
>
> **Research note, 2026-12-08** (not generated). The Bulgarian table is
> kept, not computed afresh: the Internet Archive holds 1,456 days of
> Sofia's page from 2019 to 2025, and every one from September 2020 on is
> 2026's row for the same day of the year (the leap year 2024 a day ahead
> from March). The odd moment of its sun is that: a table computed once,
> for some year, and reprinted. Revision 2 keeps the 2026 sun for every
> year; on the captures of 2020–2025 it is off 2.2 % alone, as 2026 is,
> where each year's own sun was off 18–61 %. Albania's calendar is not
> kept: its 2025 calendar differs from 2026's on every day (Fajr five
> minutes earlier, the other times up to two), a program changed between
> the two years, and 2027's will be read when the Community posts it.

## Pakistan: Jamia Banuri Town

Certified over <!--fig:banuri.span-->1 Jan 2026 → 28 Feb 2027<!--/fig--> (<!--fig:banuri.check0.places-->100<!--/fig-->
cities): the method gives <!--fig:banuri.alonePct-->99.995<!--/fig--> % alone, and a list of
<!--fig:banuri.corrections-->12<!--/fig--> corrections the rest.

> **Research note, 2026-11-12** (not generated). The page computes any city
> it is asked for, in Pakistan and abroad, under several settings; what is
> certified here is the cities of Pakistan under the settings it opens
> with: its own method and the Hanafi Asr. The arithmetic is the one many
> prayer-time programs share, and what tells it from an iterated sun is a
> minute here and there at sunrise and Asr. A city's point is not printed;
> it is the point at which the method gives the city's whole year, and the
> year pins it to about a ten-thousandth of a degree, since every minute
> of 2,190 has to fall on the right side. Karachi's is 24°52′ N, 67°03′ E.

## United Arab Emirates

Certified over <!--fig:uae.span-->1 Jan 2026 → 31 Dec 2027<!--/fig--> (<!--fig:uae.check0.places-->41<!--/fig-->
zones): the method gives <!--fig:uae.alonePct-->98.221<!--/fig--> % alone, and a list of
<!--fig:uae.corrections-->3,036<!--/fig--> corrections the rest.

> **Research note, 2026-11-12** (not generated). The zones are the
> Authority's: its areas, some four hundred, fall into forty-one tables
> (three pairs of zones print the same table). What told the method from a
> plain one: Dhuhr is two minutes after the transit; sunrise and Maghrib fit no single horizon but one a zone, the
> mountains' far larger; and Asr near the Tropic was most of a minute late
> in June until the noon shadow was taken at Dhuhr rather than at the
> transit. In thirty-eight zones the method alone gives about 98.9 % of
> the times, the rest a minute away. **Dubai's three zones (Dubai, Lahbab
> and Margham, Hatta) are not read as well**: about 93 % alone, with Dhuhr
> itself spread over a little more than a minute by any series for the
> sun tried, which says those tables come from another program. They are
> served by the same method and a longer list; past the list's dates a time
> there may be a minute off. The reference is one year, read once; there
> is no scheduled renewal for this method.

## Iran: Institute of Geophysics, Tehran

Certified over <!--fig:tehran.span-->21 Mar 2025 → 20 Mar 2027<!--/fig--> (<!--fig:tehran.check0.places-->31<!--/fig-->
province capitals): the method gives <!--fig:tehran.alonePct-->99.002<!--/fig--> % alone, and a list of
<!--fig:tehran.corrections-->903<!--/fig--> corrections the rest.

> **Research note, 2026-11-12** (not generated). The sheets are two years,
> 1404 and 1405 of the Iranian calendar, a sheet a capital; each names its
> point to two decimals of a degree, the same in both years. The columns
> held to the sheets are Fajr, sunrise, Dhuhr and Maghrib; Asr and Isha are
> not printed and so are not certified. Sunset and midnight, which are
> printed, fit the same program as closely (midnight as halfway from sunset
> to the next day's Fajr) and are outside the six times. No time of the
> method alone is more than a minute from the sheet, and the misses are
> spread evenly over the columns and the year — the last seconds of the
> sun, not another rule. The reference is read once a year, when the
> Institute puts the new sheets up; there is no scheduled renewal.

> **The sheets' other columns, 2026-12-13** (not generated). Sunset and
> midnight, the two columns the sheets print beside the six, are certified
> on their own: 45,260 times over the same two years, 0 off with a list of
> 473 corrections (the program alone is on the minute for 99.0 %).

## United Kingdom: Wifaqul Ulama

Certified over <!--fig:wifaq.span-->1 Jan 2026 → 31 Dec 2027<!--/fig--> (<!--fig:wifaq.check0.places-->81<!--/fig-->
towns): the method gives <!--fig:wifaq.alonePct-->98.625<!--/fig--> % alone, and a list of
<!--fig:wifaq.corrections-->4,641<!--/fig--> corrections the rest.

> **Research note, 2026-11-12** (not generated). The reference is the 2027
> timetable of every town and the 2026 one of nine. What told the method
> from a plain one: every time is the nearest minute but the Shafi'i Asr,
> which is rounded down; Isha follows 15° only in winter and a seventh of
> the night the rest of the year; the two Asrs drifted through the year
> against a noon shadow taken at noon, and fit one taken from the sun of
> the day's start; and Fajr in the perpetual twilight is not the night's
> middle but the middle of the date's own sunset and the previous
> sunrise. No time of the method alone is more than a minute from the
> timetable. One district's timetable (Birmingham, Solihull) is rounded
> another way and has a month out of place in 2027; it is left out, and
> Birmingham's five other districts are in. The Shafi'i Asr is printed too
> and is not what is certified: the method alone gives it on the printed
> minute about nine days in ten. The reference is read once a year; there
> is no scheduled renewal.

> **The Shafi'i Asr, 2026-12-13** (not generated). The timetables' other
> Asr is certified on its own: 58,400 times over 2026 and 2027, 0 off with a
> list of 3,816 corrections (the method alone is on the minute for 93.5 %;
> every miss a single minute).

## Tunisia

Certified over <!--fig:tunisia.span-->1 Jan 2025 → 31 Dec 2027<!--/fig--> (<!--fig:tunisia.check0.places-->258<!--/fig-->
places): the method gives <!--fig:tunisia.alonePct-->99.083<!--/fig--> % alone, and a list of
<!--fig:tunisia.corrections-->9,064<!--/fig--> corrections the rest.

> **Research note, 2026-11-12** (not generated). The Institute answers for
> a governorate and a delegation, a day at a time; the reference here is a
> sample: the twenty-four governorates' seats, Aïn Draham and Rjim
> Maatoug, one year. What told the method from a plain one: Dhuhr and Asr
> sit on the sun of 0 h UT and not of their own hour, Dhuhr seven minutes
> after its transit; and Fajr, Isha and the sunset all move with the
> place's height — one allowance a place, which is the dip of the horizon
> from its altitude (0.0293° × √metres fits them). No time of the method
> alone is more than a minute from the Institute's, and the misses are
> spread evenly over the columns: the last seconds of another series for
> the sun, not another rule. The Institute gives no sunrise, so the
> sunrise here is not certified. The Institute's other delegations are
> not read.
>
> **Research note, 2026-12-10** (not generated). The Institute's whole
> 2027 year at the twenty-six places stands up to four seconds later than
> its 2025–2026 sun, at every prayer of a day alike: its sun changed.
> Read against the years 2023–2027 (2023 and 2024 from the Institute's
> answers kept with the reference tables), the 2027 year is Meeus's
> apparent sun with the aberration left out of its longitude, both its
> declination and its equation of time: 99.50 % of the times on the
> minute with the method alone, Dhuhr 99.98 %. The same sun on 2023–2026
> is 97.2–97.3 %; NOAA's is 99.0–99.1 % there and 97.5 % in 2027. Revision
> 4 takes it from 2027. Truncating the equation of time, or reading it
> from a table every 1–20 days, were tried and come nowhere near.
>
> **Research note, 2026-12-24** (not generated). The Institute changed its
> 2027 after it was first read: Fajr and Isha, a plain 18° everywhere in
> its answers of November and early December, have each place's allowance
> again, the one Kairouan, Sidi Bouzid and the delegations around them had
> lost in 2026 included. Dhuhr, Asr, Maghrib and the days before 2027 are
> as they were. The whole of 2027 was read again at every place, and
> revision 6 is held to that reading.

## Saudi Arabia

Certified over <!--fig:saudi.span-->1 Jan 2026 → 31 Dec 2028<!--/fig--> (<!--fig:saudi.check0.places-->173<!--/fig-->
places): the method gives <!--fig:saudi.alonePct-->99.690<!--/fig--> % alone, and a list of
<!--fig:saudi.corrections-->3,524<!--/fig--> corrections the rest.

> **Research note, 2026-12-11** (not generated). The calendar's site sends
> a point to the service for each of its 173 cities, and the service
> answers a whole Gregorian year: the reference is 2026 and 2027 at every
> city. What told the method from a plain one: the declination of 21 h UT
> for Fajr and Asr, the rounding to the safe side with a second's margin,
> Isha as a fixed interval after the printed Maghrib — and dates on which
> the whole day is the day before's sun. Before those dates were found the
> method alone was 97.45 % on the minute with 116 times two minutes off,
> all on them; rounding the sun's equation of time or declination, as a
> daily table might, made it worse (97.26 %, 97.08 %). The dates fall
> 29 or 30 days apart, two to five days after the new moon, on the second
> to fifth of the Hijri month, but no rule found fits them, so they are
> listed for the years read. The reference is to be read again each year,
> and the new year's dates added.

## Norway

Certified over <!--fig:norway.span-->1 Jan 2026 → 31 Dec 2027<!--/fig--> (<!--fig:norway.check0.places-->358<!--/fig-->
places): the method gives <!--fig:norway.alonePct-->99.995<!--/fig--> % alone, and a list of
<!--fig:norway.corrections-->67<!--/fig--> corrections the rest.

> **Research note, 2026-12-11** (not generated). bonnetid.no reads the
> Council's database a place and a month at a time, and each row carries
> more than the six times: dawn, both twilights' ends, midnight, the Asr
> shadows, the sun's height at noon and at midnight. That is what let the
> method be read exactly — the events could be told from the rules laid
> on them. The database holds 2026 and 2027 only, and one method a place.
>
> What told it from a plain 16°/15° method. The sun is one sun a day (that
> of 12:00 on the clock) for everything but the twilights. Seconds are
> rounded, then minutes cut. In the south, dawn is dropped when it moves
> more than five minutes a day, and the red end when it passes 20:00 UT.
> In the north the summer does not start when dawn is lost but a
> fortnight after a row in which it is lost *and* the seconds of midnight
> round down — the code compares a cut-off midnight with a rounded one,
> so half the lost rows do not count, and a place can start a day or two
> after its neighbour. Makkah's intervals are taken at Makkah's latitude
> but the place's own longitude. The polar night's lines are centred on
> the first and last day shorter than four hours, and are drawn only
> where 61 days are that short (Vågan has them, Flakstad next to it does
> not).
>
> Three things looked like noise and were not: six springs that began
> one to five days early (a dawn their iteration loses when its answer is
> half-way between two seconds; and, in the far east, the night before
> the clocks change, whose dawn falls on the day before), single days of
> Makkah's times in September in the far east (the last flagged date,
> where midnight is before 00:00), and a Maghrib two to four minutes
> early on one day each January (the two-hour floor ends a day before
> the short days do).
>
> A place the Council lists in Sweden (Strömstad) has no rows and is not
> here. The reference is to be read again when the Council adds 2028.

## Maldives

Certified over <!--fig:maldives.span-->1 Jan 2026 → 31 Dec 2028<!--/fig--> (<!--fig:maldives.check0.places-->42<!--/fig-->
places): the method gives <!--fig:maldives.alonePct-->90.477<!--/fig--> % alone, and a list of
<!--fig:maldives.corrections-->8,787<!--/fig--> corrections the rest.

> **Research note, 2026-12-12** (not generated). The Ministry's table is one
> table for every year, 42 island groups by 366 rows, keyed by the month and
> the day: the Ministry's page for 24 November 2017 printed that row, and
> timetables for December 2026 print the same table. The reference is that
> table written out for 2026, 2027 and 2028 (for 29 February).
>
> The table is computed — each group's times follow its own latitude through
> the year — but not by any rule found to the minute. The sun of 1970 fits it
> best, and the 4-year cycle of the calendar shows it: years of the same
> place in the leap cycle fit alike, and the fit falls off a few seconds a
> year away from 1970. Even then Dhuhr, a pure function of the sun and the
> longitude, is off on 7 days of 366 at every group by up to three seconds,
> whichever sun (NOAA's, Meeus', the precise one), whichever hour of the day
> and whichever average of years; the other times are off on a tenth of the
> days, by small seasonal amounts no one angle or latitude removes. The
> method keeps one set of angles for all groups and fits each group a point
> and six minutes; the list, written once, covers the rest for good.
>
> Sixteen cells are slips (an hour too late, a few minutes out of line with
> every neighbour) and are not reproduced; docs/methods.md lists them.

## Oman

Certified over <!--fig:oman.span-->1 Jan 2024 → 31 Dec 2029<!--/fig--> (<!--fig:oman.check0.places-->86<!--/fig-->
places): the method gives <!--fig:oman.alonePct-->100.000<!--/fig--> % alone, and a list of
<!--fig:oman.corrections-->0<!--/fig--> corrections the rest.

> **Research note, 2026-12-13** (not generated). The Ministry's app computes
> the times on the phone, and its arithmetic is the method's. The Ministry's
> published months for its 86 places are on the minute it gives at a point in
> whole minutes of arc for each place, with each time rounded to the nearest
> second and then to the minute: 46,044 of 46,044. The reference is
> Muscat's months from January 2024 to January 2027, March, June, September
> and December at fourteen places across the country, and June and December
> 2026 at all 86. The published February has no 29th, in 2024 as in other
> years.

## Sri Lanka

Certified over <!--fig:srilanka.span-->1 Jan 2026 → 31 Dec 2028<!--/fig--> (<!--fig:srilanka.check0.places-->13<!--/fig-->
places): the method gives <!--fig:srilanka.alonePct-->87.383<!--/fig--> % alone, and a list of
<!--fig:srilanka.corrections-->3,596<!--/fig--> corrections the rest.

> **Research note, 2026-12-13** (not generated). ACJU's monthly timetables
> carry no year: one table of 366 rows for each of 13 zones, the same every
> year. The reference is that table written out for 2026, 2027 and 2028 (for
> 29 February). The method keeps one set of angles for all zones and fits
> each zone a point and its own minutes, like the Maldives'.

## Austria (IGGÖ)

Certified over <!--fig:iggo.span-->1 Mar 2023 → 31 Jul 2027<!--/fig--> (<!--fig:iggo.check0.places-->9<!--/fig-->
places): the method gives <!--fig:iggo.alonePct-->99.979<!--/fig--> % alone, and a list of
<!--fig:iggo.corrections-->4<!--/fig--> corrections the rest.

> **Research note, 2026-12-13** (not generated). IGGÖ's unified times are
> Diyanet's tables: its nine cities' times, June 2026 to May 2027, are what
> Diyanet's program gives at Diyanet's points (Linz at Diyanet's Leonding),
> and Vienna's from 2023 to 2025 as well. The method is Diyanet's.

## South Africa (MJC)

Certified over <!--fig:mjc.span-->1 Oct 2026 → 31 Jan 2027<!--/fig--> (<!--fig:mjc.check0.places-->1<!--/fig-->
places): the method gives <!--fig:mjc.alonePct-->99.641<!--/fig--> % alone, and a list of
<!--fig:mjc.corrections-->2<!--/fig--> corrections the rest.

> **Research note, 2026-12-13** (not generated). The MJC's page shows the
> current month only: December 2026 was read there, October 2026 from the
> Internet Archive. Asr is a minute early on 20 of October's days, which no
> variant of the convention tried explains; the list holds them.

> **Research note, 2027-01-01** (not generated). January 2027 showed Asr late
> on 19 days where October's was early, so it was not rounding but the sun.
> Revision 2 takes the noon shadow from Spencer's series at the day of the
> year plus one and the hour angle from the sun at 0h: 2 of the 93 Asrs are
> off instead of 43, and 1 at most in a month left out of the fit. The place's
> point moved by half a kilometre with it, and in revision 3 by another
> hundred metres, to where none of the 465 other times is off: the six left
> in revision 2 were all within a quarter of a second of the minute's edge. The page's own code is not read,
> so this is the rule its times follow, not its source.

## Not here, and why

> **Research note, 2026-11-11** (not generated).
>
> - **MUIS (Singapore)** is not a method of this library and is not planned
>   as one. Its table cannot be put on the minute by a formula: what is left
>   after the best one is not a fraction of a second at a minute's edge but a
>   pattern (Dhuhr drifts by up to about 0.4 minutes over half a year, the
>   other way round the next year), so a correction list for it would cover
>   about one time in twenty and grow with every year published. MUIS
>   publishes its timetable itself, free to use; that is where to take it
>   from.
> - **JAKIM (Malaysia)**: the zone method stands at about 95 % on the
>   minute, with whole columns in some states that no formula tried
>   reproduces. Not added until that changes.
