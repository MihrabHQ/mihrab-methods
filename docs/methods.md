# The methods, in words and formulas

What each authority's program does, as read off its published tables, so
that a port in another language can do the same. The TypeScript under
`src/methods/` is the reference: where this page and the code differ, the
code is what the certification holds. `test/vectors.json` has a small sample
of places, dates and the times to expect, with the clock they print in.

Conventions throughout:

- Angles in degrees unless marked; φ the place's latitude, λ its longitude
  (east positive), δ the sun's declination, E the equation of time in
  minutes (apparent solar time less mean), T Julian centuries since J2000.0.
- The **hour angle** at which the sun's centre is at altitude *a*:
  `cos H = (sin a − sin φ · sin δ) / (cos φ · cos δ)`, H in degrees, 4 minutes per degree.
- **Transit** (local apparent noon) in minutes past 0h UT: `720 − 4λ − E`.
- A time that does not form (the sun never reaches the altitude that day)
  is null unless the method says otherwise.
- The **printed minute** is the instant on the table's clock. A table prints
  the whole day in the clock kept at noon of that day, so on the morning the
  clocks go forward a Fajr before the change is printed in the new time.
- Each method is followed by its **correction list**
  (`data/corrections/<authority>.json`): the few times the authority's own
  arithmetic puts a fraction of a second on the other side of a minute's
  rounding point. An entry moves one printed time of one point on one date by
  one minute. The lists are not part of the method; they are what remains
  after it.

## Sweden and Diyanet

`src/methods/sweden.ts`. The International Prayer Times Congress method
(Istanbul, 2021 — the Diyanet and the European Council for Fatwa and
Research) as Diyanet's program realises it. Islamiska Förbundet's Swedish
tables are Diyanet's, row for row. Diyanet's worldwide tables are the same
program with Isha's angle by country.

**Published under another name.** Austria's IGGÖ publishes Diyanet's tables
as its own unified calendar; it is an entry of its own here (`iggo`, below).

**Published rules** (awqatsalah.com, "Tespit Kriterleri"):

- Dhuhr five minutes after transit. Asr at one shadow length, four minutes
  late; where the shadow never forms, Asr is printed at Dhuhr's time.
- Sunrise seven minutes early, Maghrib seven minutes late ("temkin"), at
  the standard −0.833°.
- True Fajr at −18°, true Isha at −16° (the Congress) or −17° (Diyanet's own,
  outside the countries listed below).
- Neither the day nor the night is shorter than five hours.
- Where the 18° dawn no longer forms, the share of the night that the sharia
  night's third took on the last day it did is carried: Isha that share of
  the night after Maghrib, Fajr the same share scaled by 18/16 before sunrise.
- The move from the true times to the carried ones is gradual, starting
  twenty minutes before (Isha) or after (Fajr) the takdir.

**What the tables do with them**, read off Diyanet's own tables for 160
Swedish places and 8 000 places worldwide, 2024–2027:

- The **sun is taken once a day**, at 0h UT less 45 seconds, from Meeus's
  mean elements:
  - `L0 = 280.46646 + 36000.76983 T + 0.0003032 T²` (mean longitude)
  - `M = 357.52911 + 35999.05029 T − 0.0001537 T²` (mean anomaly)
  - `C = (1.914602 − 0.004817 T − 0.000014 T²) sin M + (0.019993 − 0.000101 T) sin 2M + 0.000289 sin 3M`
  - true longitude `λ☉ = L0 + C` (the *true*, not the apparent, longitude:
    no aberration, no nutation in longitude);
  - obliquity `ε = 23°26′21.448″ − 46.815″ T − 0.00059″ T² + 0.001813″ T³`
    plus the nutation in obliquity `9.2 cos Ω + 0.57 cos 2L☉ + 0.1 cos 2L☾ − 0.09 cos 2Ω` arc-seconds,
    with `Ω = 125.04 − 1934.136 T`, `L☉ = 280.4665 + 36000.7698 T`, `L☾ = 218.3165 + 481267.8813 T`;
  - right ascension `α = atan2(cos ε · sin λ☉, cos λ☉)`, declination `δ = asin(sin ε · sin λ☉)`;
  - equation of time `E = 4 (L0 − α)` minutes, wrapped to ±720, plus 0.00176 min;
  - and two small waves in the mean longitude the formula leaves out, read
    off the tables (`eotResidualS`, `decResidualDeg` in the code): a few
    hundredths of a second on the transit, a tenth of an arc-second on the
    declination. A port that omits them will be a minute off on a few times
    in ten thousand.
- Coordinates are kept to **three decimals** of a degree.
- The night a share is taken of is the day's own: 24 h less the printed day
  (sunrise to Maghrib, after temkin).
- The **five-hour floors** hold each end separately: 150 minutes from the
  printed Dhuhr, or from the midnight after it. Where midsummer's night is
  floored at both ends (to within a minute), that night anchors the season,
  and the floored times never step back: before midsummer no sunrise earlier
  than midsummer's and a floored Maghrib no earlier than the day before;
  after it no sunrise earlier nor Maghrib later than on any day since
  midsummer — and Fajr and Isha carried the same way.
- The **gradual transition** is a straight line across the days next to the
  gap on which the true time lies within twenty minutes of the takdir at the
  gap's edge: twenty minutes away at the far end, the takdir at the edge.
- Where the dawn forms all summer but midsummer's true Isha (at 16°) falls
  later than the share carried from that night, **midsummer is the takdir's
  day** — a gap of one day, with its ramps (from about 44.4° north).
- **Isha by country:** 16° in most of Europe, Russia, Ukraine, Belarus,
  Kazakhstan, Mongolia, China, the United States and Canada; 17° elsewhere.
  The high-latitude rules are worked at 16° either way.
- **Türkiye's districts** (and Northern Cyprus's): each prayer is computed at
  a point of its own in the district, and the points move by a few
  thousandths of a degree from one year's tables to the next
  (`Place.prayerPoints`: a point per prayer per year; the nearest year's
  beyond the tables).
- **Past local midnight:** where the first true dawn after the summer gap
  falls before local midnight on the table's clock (far east of a zone's
  meridian), there is no transition: the gap's last day is printed twenty
  minutes after the takdir and the true times follow.
- **Tables on their own clocks:** some of Diyanet's tables are printed on a
  clock other than their place's zone (Alberta keeping summer time, Xinjiang
  on Beijing time, and so on); `Place.clock` gives that clock, read off the
  table. The instants are the method's; only the labels differ.
- Every time is rounded to the nearest minute after the temkin.

The full algorithm — the search for the gap, the anchoring, the ramps — is
`CongressYear` in the code, about four hundred lines; there is no shorter
statement of it that gives the tables.

## Morocco

`src/methods/morocco.ts`. The Ministry of Habous and Islamic Affairs, read
off its tables for 164 cities: 96 days of 2026 for all of them, and — through
the Internet Archive's copies of its pages — 2014 to 2025 for Rabat, Figuig,
Tangier, Casablanca, Laayoune and a dozen more, every month of the year,
and the summer of 2022 for nearly every city. The ministry's program
changed in April or May 2022 (until then Asr was the noon shadow on the
true sun); this is the program it has used since.

- The sun is **Meeus's apparent sun** with the full nutation (the mean
  elements above; apparent longitude `L0 + C − 0.00569 + Δψ`, with
  `Δψ = −17.2 sin Ω − 1.32 sin 2L☉ − 0.23 sin 2L☾ + 0.21 sin 2Ω` arc-seconds)
  and his chapter-28 equation of time
  `E = L0 − 0.0057183 − α + Δψ cos ε`, taken at **each prayer's own
  moment** (iterated), declination and equation of time alike.
- Fajr −19°, Isha −17°, true altitudes.
- Dhuhr five minutes after the transit.
- Asr on the **apparent** sun, by the classical rule: with δ the noon
  declination, the noon altitude `h = 90° − |φ − δ|` is raised by
  refraction, `h' = h + R(h)`, `R(h) = 1.02′ / tan(h + 10.3/(h + 5.11))`
  (Sæmundsson, Meeus 16.4, h in degrees); the gnomon's shadow is `cot h'`,
  and Asr is when the apparent sun's shadow is one length more:
  apparent altitude `a' = arctan(1 / (1 + cot h'))`, and the true altitude
  the hour angle is solved for, `a = a' − R'(a')`,
  `R'(a') = 1′ / tan(a' + 7.31/(a' + 4.4))` (Bennett, Meeus 16.3), with the
  declination at the event. Hanafi takes two lengths.
- Sunrise one minute before, and Maghrib 1.8 minutes after, the sun on the
  altitude `−(34′ + s) − dip`, with s the sun's semi-diameter for its
  distance that day and dip the city's own horizon allowance — eastward at
  sunrise (`Place.dipDeg`), westward at Maghrib (`Place.dipMaghribDeg`),
  each fitted from the tables with the city's point. It is an angle: the
  minutes it is worth grow towards the solstices, as the ministry's do.
  It follows the city's height (92 % correlation), and a city not fitted
  gets `0.32° + 0.025°·√height(m)` east and `0.37° + 0.021°·√height(m)`
  west.
- Fajr rounded **down** to the minute, every other time to the nearest.
- The ministry's clock is GMT+1 until 17 September 2026 and GMT from then
  on (`Place.clock`); the zone databases still move Morocco's clock, so the
  table's clock is not a zone's.

## Algeria

`src/methods/algeria.ts`. The Ministry of Religious Affairs and Wakfs, read
off its 1448 AH table for 68 cities.

- The sun from **NOAA's solar-calculator formulas**: the mean elements above
  with the eccentricity `e = 0.016708634 − 0.000042037 T − 0.0000001267 T²`,
  NOAA's series for the equation of time
  `E = 4 [ y sin 2L0 − 2e sin M + 4e y sin M cos 2L0 − ½ y² sin 4L0 − 1¼ e² sin 2M ]`
  with `y = tan²(ε₀/2)` (the mean obliquity), and its declination from the
  apparent longitude `L0 + C − 0.00569 − 0.00478 sin Ω` and the obliquity
  `ε₀ + 0.00256 cos Ω`. They fit the table far better than a precise
  ephemeris, so this is what the ministry's program uses.
- Dhuhr at the sun's transit, the equation of time taken there.
- Every other time is the transit plus or minus the hour angle, with the
  declination taken at that prayer's own moment (three iterations) and the
  equation of time kept at noon's value (itself iterated three times).
- Fajr −18°, Isha −17°, sunrise and sunset at −0.833°.
- Asr from the noon shadow `tan(φ − δ)` **with its sign**, so where the sun
  culminates north of the zenith (the far south around June) Asr comes
  earlier, up to thirteen minutes.
- Maghrib three minutes after sunset.
- Every time rounded **up** to the minute.

## Indonesia

`src/methods/indonesia.ts`. Kemenag's tables for its regencies and
cities, as its site lists them, and seven places it listed until 2026.

- The **precise apparent sun** (`src/sun/preciseSun.ts`: a VSOP87 series
  after Astronomy Engine, within 0.05 s and 0.5″ of JPL's DE421), taken at
  each prayer's own moment, iterated three times. Meeus's shorter series
  drifts by a second and leaves a minute in two hundred off.
- **No ΔT**: the ministry's program takes the clock's Universal Time for
  the ephemeris' own time, so its sun stands about 70 seconds behind and
  every time of the day comes a fifth of a second early
  (`preciseApparentSun(d, 0)`). A port that adds ΔT is a minute off on
  about one time in two hundred.
- Fajr −20°, Isha −18°.
- Sunrise and Maghrib at −1°, and at −2° in the regencies the ministry
  classes as highland (`Place.highland`); in six highland regencies of Papua
  the degree is taken off Fajr and Isha too (`Place.twilightDip`).
- Asr when the shadow is its length plus the noon shadow, the noon shadow
  from the sun's declination at 00:00 UT of the day (as an almanac's daily
  entry gives it), the hour angle from the sun at Asr (four iterations).
- Every time rounded **up**, after a margin: +2 minutes on Fajr, Asr,
  Maghrib and Isha, +3 on Dhuhr, −3 on sunrise.
- Each regency at the **coordinates the ministry gives for it**, to a
  hundredth of an arc-second. Nothing is fitted. One is written with a minus
  and a hemisphere both (Pekajang, "−01° 12′ S"), and the ministry's program
  reads it as −1° + 12′ and then south of that: 0.8° north, which is where
  its table is computed.
- Each regency is printed in its province's zone (WIB, WITA or WIT).
- **Jakarta is five cities** (revision 3), as the ministry lists it since
  December 2026, each at its own point. `indonesia:195`, the one Jakarta
  before, is Central Jakarta.
- **Seven places the ministry no longer lists** — the islands of Tambelan,
  Pekajang, Serasan, Midai and Laut, the city of Sofifi, and Yapen Waropen,
  now Yapen and Waropen — are kept. From 1 March 2027, the day after the last
  one printed for them, they answer `status: 'method-only'`, and `apart` says
  why (`src/core/apart.ts`).

## Türkiye Takvimi

`src/methods/turkiyeTakvimi.ts`. The calendar's own years for its cities
(namazvakti.com), read off cities from 42°S to 60°N.

- The **precise apparent sun** of Indonesia's method — here with ΔT added
  to Universal Time, as the ephemeris asks — taken at each event's own
  moment: three iterations from the transit, itself iterated
  three times.
- A **temkin `T`** per city, in minutes with its fraction: the time the sun
  takes on the summer solstice (declination 23.38°) at the city's latitude
  `φ` to go from the level horizon to the city's own, `d` below it,
  `T = 4 [ H(−d) − H(0) ]` with `cos H(a) = (sin a − sin φ sin 23.38°) / (cos φ cos 23.38°)`
  and `d = 0.8416° + 0.03924° √h` for the height `h` the calendar gives the
  city (250 m: 1.462°; 500 m: 1.719°). A listed place carries the `T` its
  table shows (`Place.temkin`), which strays from the formula by a few
  hundredths of a minute.
- **Fajr** is the calendar's Sabâh: the sun 18° below the horizon, with no
  temkin. (Its İmsâk, which the library does not give among the six, is the
  sun at 19° less `T`, rounded down.)
- **Sunrise**: the sun's centre on the level horizon (altitude 0°, no
  refraction), less `T` and two minutes.
- **Dhuhr**: the transit plus `T`.
- **Asr**: the altitude `arccot(s + tan|φ − δ|)` with `δ` the declination
  of local noon (the hour angle from the sun at Asr itself), plus `T`.
- **Maghrib**: the sun's centre on the level horizon, plus `T` and two
  minutes.
- **Isha**: the sun 17° below the horizon, plus `T`.
- Every time rounded **up** to the minute.
- **Where the sun does not get 19° below the horizon** (north of about
  47.5° in summer), İmsâk, Fajr and Isha are held at the times of the last
  night it did. A night counts as reaching 19° when the sun's lowest point,
  `|φ + δ| − 90°`, does at the declination of either the local solar
  midnight that begins the day or 12:00 UT of the day. The certified list
  has no place that far north; the rule is as the calendar's northern
  cities show it, and no table here holds it.
- The calendar's files give a city's point to the whole arc-minute and it
  computes at a finer one; each place is at the point its year shows.
- **Which year's sun** (revision 2). The calendar publishes a year at a
  time, from 31 December of the year before to 2 January of the year after;
  where two years cover a day, the later one's is kept. Its 2026 year takes
  the sun of each date; its **2027 year takes the sun of the same month and
  day a year earlier**, the 2026 sun on 2027's dates — on every column,
  city and day of that year, and on nothing else. A year not yet read is
  taken to follow the latest one read (`SUN_YEARS_BACK`), and is not
  certified until its tables are checked.

## Kazakhstan

`src/methods/kazakhstan.ts`. The Spiritual Administration of Muslims of
Kazakhstan's times, read off its cities from 40.8° to 54.9° N.

- A **short series for the sun**: the mean anomaly `g = 357.529° + 0.98560028° D`
  and the mean longitude `q = 280.459° + 0.98564736° D`, with `D` the days
  from J2000.0; the ecliptic longitude `L = q + 1.915° sin g + 0.020° sin 2g`;
  the obliquity `23.439° − 0.00000036° D`; the declination and the equation
  of time from those.
- The day is counted from **0h of the civil date at the place's own
  meridian**: the Julian day of the date less `longitude / 360`.
- Each time is computed **once**, with the sun taken at a fixed first guess
  of its hour — Fajr 5h, sunrise 6h, Dhuhr 12h, Asr 13h, sunset and Isha
  18h — and not iterated.
- **Fajr** and **Isha**: the sun 15° below the horizon.
- **Sunrise** and sunset: the sun 0.833° below the horizon.
- **Asr**: two shadow lengths beyond the noon shadow (Hanafi), the one Asr
  the Administration prints.
- **Where Fajr would fall more than a quarter of the night before sunrise,
  or Isha more than a quarter of the night after sunset** — or the sun does
  not reach 15° — the quarter of the night is taken, the night being from
  sunset to sunrise.
- A **margin** of 3 minutes, 5 minutes from 48° N: sunrise that much
  earlier, Dhuhr and Asr that much later, Maghrib that much after sunset.
  None on Fajr or Isha.
- Every time rounded to the **nearest** minute.
- The whole country is on UTC+5, and every place is printed on it.
- **Alatau, 4 August to 31 December 2027**: the site prints it with the north's
  five-minute margin for those days alone, and so does the method (revision
  2). The day's `otherMargin` says so; `margin: 'usual'` gives the three
  minutes of its other days instead, as `status: 'method-only'`.

## Egypt

`src/methods/egypt.ts`. The Egyptian General Authority of Survey's times,
read off its places from 22.2° to 31.5° N.

- **Meeus's apparent sun** (Morocco's), taken at each time's own moment:
  the declination and the equation of time both, iterated four times from
  the transit.
- **Dhuhr** at the sun's transit.
- **Fajr**: the sun 19.5° below the horizon. **Isha**: 17.5°.
- **Sunrise** and **Maghrib**: the sun's centre 0.845° below the horizon.
- **Asr**: one shadow length beyond the noon shadow — the altitude
  `arccot(s + tan|φ − δ|)` with `δ` the declination of local noon, and the
  hour angle from the sun at Asr itself.
- No margin on any time.
- Every time rounded to the **nearest** minute.
- The whole country is on one clock, summer time included.
- Each place is at the point its published year shows. **The Authority
  changed its points for 2027**, and revision 2 follows: 37 of the 77 places
  are at the point 2027 shows — Taba half a degree further east, where the
  town is; Berenice, Baltim and Aswan 0.16 to 0.2° further north; the rest by
  a few hundredths of a degree at most but Quseir (0.07°) — and the other 40,
  which did not move, where they were. Nothing else of the method changed.
- **Taba in 2026, and Beni Suef on 31 December 2027, are not on the printed
  minute.** Taba's 2026 rows are of the old point, 2 to 3 minutes later than
  the method's. Beni Suef's row of that one day is Fayoum's. Both answer
  `status: 'method-only'`, and `apart` says why (`src/core/apart.ts`); the
  rows are set aside in the check and counted in `certification.json`.

## Brunei

`src/methods/brunei.ts`. The Ministry of Religious Affairs' times, read off
its published years.

- **One table for the country**, computed at Bandar Seri Begawan
  (4.892° N, 114.9355° E). A district's times are that table's plus whole
  minutes — Tutong one, Belait three, Brunei-Muara and Temburong none: the
  minutes its seat lies west of the capital, four to a degree, rounded. A
  listed district's point carries them in its longitude.
- **Meeus's apparent sun** (Morocco's) taken **once for the day**, at 0h
  Universal Time of the civil date: that declination and equation of time
  serve every time of the day, and nothing is iterated.
- **Dhuhr**: 1.06 minutes after the sun's transit.
- **Fajr**: the sun 20° below the horizon. **Isha**: 18°.
- **Sunrise** and **Maghrib**: the sun's centre 0.833° below the horizon.
- **Asr**: one shadow length beyond the noon shadow.
- Every time rounded to the **nearest** minute.

## Qatar

`src/methods/qatar.ts`. The Qatar Calendar House's times for Doha. The House
gives Doha's times as the reference for the east coast, from Al Khor to Al
Wakra.

**The House's times are a table kept from year to year.** Its own server
holds Doha's years 2025 to 2028, and on 1,461 days their Fajr, sunrise and
Maghrib are the same minute on the same date every year, the days of
Ramadan aside. The sun they are computed with is one year's, not each
year's: Meeus's sun of the same month and day of 2009, 6.7 hours before the
date begins, fits the House's 2026 year on 98.6 % of its computed times
with whole-minute margins, every miss a minute at the rounding edge; each
year's own sun fits 89 %, which is what a method following the real year
would score on the House's 2027 (revisions 2 and 3; revision 1 followed each
year's sun).

- **The kept table's sun**: Meeus's apparent sun (Morocco's) of the same
  month and day of `QATAR_SUN_YEAR` (2009), 6.7 hours before the date
  begins by Universal Time, at each time's own moment, its declination and
  equation of time iterated.
- **Fajr**: the sun 18° below the horizon, a minute earlier.
- **Sunrise**: the sun's centre 0.8333° below the horizon.
- **Dhuhr**: a minute after the sun's transit.
- **Asr**: one shadow length beyond the noon shadow, the shadow from noon's
  declination; a minute later.
- **Maghrib**: sunset (the same 0.8333°) two minutes later; **three in
  Ramadan**, as the House's calendar dates it (`QATAR_RAMADAN`), and on
  13–16 and 25–27 September every year, a minute the kept table carries by
  hand (`QATAR_KEPT_MAGHRIB`).
- Each of those rounded to the **nearest** minute.
- **Isha**: ninety minutes after the Maghrib printed, Ramadan too.

Dhuhr's and Asr's minute begin with the year 1448 AH (16 June 2026): the
calendar says it changed its times with that year, and the House's earlier
days carry none. Computed at 25°17′ N, 51°32′ E.

The tables it is certified on are the House's own, from three of its
sources that agree to the minute: its app's timetable (Doha's whole year,
read ahead), its monthly wall calendars, and its home page (today, for six
places). The House prints five other places (Al-Shamal, Dukhan, Abu Samra,
Mesaieed, Halul) on its home page. Three of them its calendar gives as
minutes added to Doha's Fajr and Maghrib, set by hand in runs of days rather
than computed at a point; they are not methods of their own here.

## Kuwait

`src/methods/kuwait.ts`. The Ministry of Awqaf and Islamic Affairs' table,
read off the table itself.

- **One table for the country, the same every year.** A day's times are
  those of that day of **1978** — a year in the middle of a leap cycle —
  whatever the year asked for; 29 February has 28 February's.
- Computed at **Kuwait City** (29.33° N, 48.005° E). An area's times are
  the city's plus **whole minutes**, from four before (Qaruh) to six after
  (Salmy). A listed area's point carries its minutes in its longitude, a
  quarter of a degree from the city's to the minute; areas with the same
  minutes are told apart by a thousandth of a degree of latitude, which the
  method does not read. The points are not where the areas are.
- **Meeus's apparent sun** (Morocco's) at each time's own moment, its
  declination and equation of time iterated.
- **Fajr**: the sun 18° below the horizon. **Isha**: 17.5°.
- **Sunrise** and **Maghrib**: the sun's centre 0.8333° below the horizon.
- **Dhuhr**: the sun's transit.
- **Asr**: one shadow length beyond the noon shadow, the noon shadow taken
  from the declination of local noon; plus 0.15 minutes.
- Every time rounded to the **nearest** minute.

## Jordan

`src/methods/jordan.ts`. The Ministry of Awqaf, Islamic Affairs and Holy
Places' times, read off its year for seventeen zones. It is the same kind
of program as Morocco's ministry's, with Jordan's own figures.

- Each zone is computed **at its own point**; none is another zone's times
  plus minutes. Jerusalem is one of the zones, printed like the rest on
  Jordan's clock (UTC+3 all year).
- **Meeus's apparent sun** (Morocco's) at each time's own moment, its
  declination and equation of time iterated.
- **Fajr** and **Isha**: the sun 18° below the horizon. A zone's Fajr is
  earlier by that zone's own margin, between nothing and a minute
  (`Place.fajrMinutes`).
- **Sunrise** and **Maghrib**: the sun's upper limb on the horizon — 34′ of
  refraction and the semi-diameter for the sun's distance that day —
  lowered by the zone's horizon allowance, one eastward (`Place.dipDeg`)
  and one westward (`Place.dipMaghribDeg`): about 0.15° in the Jordan
  Valley, 0.8° to 1.6° on the plateau. No minutes are added.
- **Dhuhr**: the sun's transit.
- **Asr**: on the apparent sun, as Morocco's — the noon shadow from the
  refracted noon altitude, and the moment the refracted sun casts it plus
  one length.
- Every time rounded to the **nearest** minute.

## Tatarstan

`src/methods/tatarstan.ts`. The Spiritual Administration of Muslims of the
Republic of Tatarstan's yearly timetable, read off its year for forty-four
places.

- **Meeus's apparent sun** (Morocco's) at each time's own moment, its
  declination and equation of time iterated.
- **The dawn** — the end of sahur, and the Fajr printed here: the sun 18°
  below the horizon, rounded **down**.
- **Sunrise** and **Maghrib**: the sun's centre 0.8333° below the horizon
  and the place's small horizon allowance (`Place.dipDeg`, up to 0.017°).
  **Dhuhr** here is the timetable's zenith column, the sun's transit.
  **Isha**: 15°. Each rounded **up**.
- **Asr**: two shadow lengths, on the apparent sun as Morocco's is at one —
  the noon shadow from the refracted noon altitude, and the moment the
  refracted sun casts it plus two lengths. Rounded up. The method prints
  this Asr whatever shadow length is asked for.
- **Where the 18° twilight does not form** (May to early August at these
  latitudes): the dawn is 121 minutes before the printed sunrise, and Isha
  90 minutes after the printed Maghrib. Each follows its own twilight — the
  dawn the morning's, Isha the evening's — so the two rules begin and end a
  day apart at most. Whether the twilight forms is asked of the sun at its
  lowest: its altitude at the lower transit after the day's noon (for Isha)
  or before it (for the dawn), with the declination of that moment. On a day
  the sun only grazes 18° there, the hour angle is taken at its limit
  (revision 2; revision 1 asked whether the hour angle had a solution at the
  dusk's own moment, and the two part only on such a day — Bugulma on 9 May
  2027, which the timetable prints with Maghrib + 90).
- **Not computed here:** the timetable's two times of the mosques. The
  morning prayer as it is read in the mosques is 91 minutes before the
  printed sunrise on every day of the year, and the mosques' Dhuhr is a
  fixed clock time (12:00 in most districts, 11:45 to 12:15 in a few).

## Russia: the Central Muftiate

`src/methods/cdum.ts`. The Central Spiritual Administration of Muslims of
Russia's yearly timetables, read off its year for eighteen cities from
Rostov-on-Don to Saint Petersburg and Khabarovsk.

- **Kazakhstan's sun and arithmetic**: the short series for the sun, the day
  counted from 0h of the civil date at the place's own meridian, each time
  computed once with the sun taken at a fixed first guess of its hour (Fajr
  5h, sunrise 6h, Dhuhr 12h, Asr 13h, sunset and Isha 18h), not iterated.
- **Fajr** 18°, **Isha** 17°; **sunrise** and **Maghrib** at −0.833°;
  **Asr** at two shadow lengths beyond the noon shadow. The method prints
  this Asr whatever shadow length is asked for.
- **A margin of 2 minutes on every time**: Fajr and sunrise earlier; Dhuhr,
  Asr, Maghrib and Isha later. Then the nearest minute.
- **Where the twilight does not form** — the sun does not reach 18° in the
  morning, or 17° in the evening: late April to mid-August in the north of
  the list, never in the south of it — **the 45th parallel's share of the
  night**. The same day's six times are computed, margins and rounding
  included, at latitude 45° on the place's own meridian. With the night
  taken as 1440 minutes less Maghrib-minus-sunrise, on the printed minutes
  at both places:

      Fajr = sunrise − (Fajr-to-sunrise at 45°) × night / night at 45°
      Isha = Maghrib + (Maghrib-to-Isha at 45°) × night / night at 45°

  and the time's minute is cut off, not rounded. Everything in it is a whole
  number of minutes, so the cut is exact in any arithmetic. The morning and
  the evening are judged each on its own: at the edge of the season one may
  follow its angle while the other follows the parallel.
- **Where the sun does not rise or set** the timetable prints the 45th
  parallel's own day. No place listed is that far north, and the method
  gives no times there.

## A reference town's table: Albania and Bulgaria

`src/methods/townTable.ts`, with `albania.ts` and `bulgaria.ts`. Each
authority prints one table, computed for one town, and gives every other
town as a whole number of minutes on it.

- **The sun is taken once a day.** Meeus's apparent sun (Morocco's) is read
  at one fixed moment, and that one declination and one equation of time
  serve every time of the day: Dhuhr from the transit, the others the
  transit plus or minus the hour angle of their altitude. Nothing is
  iterated to a time's own moment — which is what told these tables from
  every other here: with the sun at each time's own moment the mornings fit
  one day and the evenings another.
- **Fajr** 18°, **Isha** 17°, **sunrise** and **Maghrib** with the sun's
  centre 0.8333° below the horizon, **Asr** one shadow length beyond the
  noon shadow (two, for a reader who asks for the Hanafi Asr).
- **Margins**, the old temkin: sunrise 7 minutes earlier, Dhuhr 5 later, Asr
  4 later, Maghrib 7 later; none on Isha. Then the nearest minute.
- **A town** is the reference town's table plus its whole minutes. A listed
  town's point carries them in its longitude — a quarter of a degree from
  the reference town's to the minute, west later — and towns with the same
  minutes are told apart by a thousandth of a degree of latitude, which the
  method does not read. The points are not where the towns are.

### Albania

The Muslim Community of Albania's calendar: Tirana, at the 41°20′ N,
19°49′ E the calendar itself gives, and twenty-one towns of Albania,
Kosovo, North Macedonia, Montenegro and the Preševo valley. The sun is
taken at **0h UT of the date**; Fajr — the calendar's Imsak — has no
margin.

### Bulgaria

The Grand Mufti's Office's timetable: Sofia (42.708° N, 23.3219° E) and
forty-seven towns. The sun is taken at **11h UT of the day before**; Fajr
is a minute earlier than 18°.

**The table is made once and printed again every year.** The page names no
year, and the Internet Archive's captures of it agree: every capture from
September 2020 to 2025 is the 2026 table, day of the year for day of the
year — in the leap year 2024 the 1st of April (day 92) prints what 2026
prints on the 2nd. So the sun is always **2026's, on the same day of the
year** (`BULGARIA_SUN_YEAR`, revision 2). A year's own sun moves a quarter
of a day a year against the calendar, and on the reprinted table that is a
minute off on a fifth to a half of its times: revision 1, which took it,
was off 18–61 % of the captured times of 2020–2025, depending on the year;
revision 2 is off 2.2 % of them alone, the same days of the year the
correction list carries for 2026. (The captures of 2019 are another table.)

**And so is its correction list.** Outside the list's span, the library
looks a Bulgarian date up in the list as the same day of the year in 2026
(`REPEATS` in `src/core/compute.ts`, `CorrectionList.correction`'s
`repeatsYear`; the four ports do the same). The table is 2026's, so 2026's
correction for that day is the table's minute: in 2027, and in any year the
Office keeps reprinting it, the answer is the table to the minute, not the
method alone's 97.7 %. Inside the span a date's own entries stand. The
answer's `status` is `'certified'` past the span too, and `certifiedUntil`
is null: every year from 2026 on is the same table, so its row is as
checked as 2026's (before 2026 it stays `'method-only'`; the captures of
2019 are another table). Only the clock is the year's own: in a year
whose summer time starts or ends on another date than 2026's, those few
days are an hour apart from 2026's row, as the Office's page would print
them.

## Pakistan: Jamia Banuri Town

`src/methods/banuri.ts`. The prayer times Jamia Uloom-ul-Islamia, Banuri
Town (Karachi) gives on its own page for a hundred cities of Pakistan, read
off its year. This is the university the "Karachi" convention of 18° and
18° is named after; what follows is how its own times are computed, which
is more than the two angles.

- **Kazakhstan's sun and arithmetic**: the short series for the sun, the day
  counted from 0h of the civil date at the place's own meridian, each time
  computed once with the sun taken at a fixed first guess of its hour (Fajr
  5h, sunrise 6h, the zenith 12h, Asr 13h, sunset and Isha 18h), not
  iterated.
- **Fajr** and **Isha** at 18°; **sunrise** and **Maghrib** at −0.833°.
- **Dhuhr** is the zenith (zawal), the sun's transit: the page prints that
  moment and no Dhuhr of its own.
- **Asr** at two shadow lengths beyond the noon shadow, the Hanafi Asr the
  page gives by default; `banuriTimes` takes one shadow length as its last
  argument for the page's other setting. The library's places print the
  default.
- **No margin on any time.** Each is rounded to the nearest minute.
- Each city is computed at its own point (`data/places/banuriCities.json`),
  read off the timetable: the point at which the method prints the city's
  year.

## United Arab Emirates

`src/methods/uae.ts`. The prayer times the General Authority of Islamic
Affairs, Endowments and Zakat publishes for its forty-one zones, read off
its year. It is Jordan's and Morocco's kind of program, with the
Authority's own figures.

- **Meeus's apparent sun** at each time's own moment, the declination and
  the equation of time iterated.
- **Fajr** and **Isha** at 18°.
- **Sunrise** and **Maghrib** with the sun's upper limb on the horizon — 34′
  of refraction and the semi-diameter for the sun's distance that day —
  lowered by the zone's **horizon allowance**, one eastward and one
  westward: about 0.35° on the low islands, 0.54° in most towns, 1.2° on
  Jebel Hafeet and 1.6° on Jebel Jais.
- **The zone's morning**, Fajr and sunrise both, earlier by the zone's own
  margin: nothing in a zone of one place, up to 2.2 minutes in a wide one.
- **Dhuhr** two minutes after the sun's transit.
- **Asr** on the apparent sun, one shadow length beyond the noon shadow,
  and **the noon shadow is taken at Dhuhr**: the sun's refracted altitude
  two minutes after the transit. South of 24° N, where the midsummer sun
  passes almost overhead, those two minutes lengthen the shadow enough to
  move Asr by most of a minute.
- **Every time rounded to the nearest minute.**
- **Imsak**, which the Authority prints too, is Fajr less ten minutes.

Each zone is computed at its own point (`data/places/uaeZones.json`, with
its two allowances and its morning margin), read off the timetable.

## Iran: Institute of Geophysics, Tehran

`src/methods/tehran.ts`. The method the Institute of Geophysics of the
University of Tehran computes its Calendar Center's yearly sheets by, read
off two years of the sheets for the thirty-one province capitals. It is a
plain program with no margins.

- **Meeus's apparent sun** at each time's own moment, the declination and
  the equation of time iterated.
- **Fajr** with the sun 17.7° below the horizon.
- **Sunrise** and sunset with the sun's centre 0.8333° below it.
- **Dhuhr** at the sun's transit.
- **Maghrib** with the sun 4.5° below the horizon, after sunset.
- **Every time rounded to the nearest minute.**
- **Asr and Isha are not printed** by the Institute. The method computes
  them as it is given everywhere — Asr at one shadow length beyond the noon
  shadow, Isha with the sun 14° below the horizon — and no table holds
  them, so the certification is of Fajr, sunrise, Dhuhr and Maghrib.
- The sheets print two more columns: sunset, and **midnight, halfway from
  sunset to the next day's Fajr**. `timesFor` gives them as `extra.sunset`
  and `extra.midnight`, held to the sheets by a list of their own
  (`data/corrections/tehran.extra.json`, certification.json's `extra`):
  the same program, rounded to the nearest minute, and a minute either way
  where it sits on the other side of one. TypeScript only for now; the
  ports give the six times.

Each capital is computed at its own point (`data/places/tehranCities.json`):
the point its sheet names to two decimals, read to three.

## United Kingdom: Wifaqul Ulama

`src/methods/wifaq.ts`. The method Wifaqul Ulama (Britain) computes its
yearly timetables by, for some eighty towns from Aberdeen to Jersey. Its
page states the angles and the two margins; the rest is read off the
timetables of two years.

- **Meeus's apparent sun** at each time's own moment, the declination and
  the equation of time iterated.
- **Fajr** with the sun 18° below the horizon. The search for it starts
  from the sun of 0h UT of the date: on the last night of the twilight
  season, where 18° is reached for a few minutes only, that first reading
  decides whether Fajr forms at all.
- **Fajr in the summer twilight.** Where the sun of Fajr's own moment no
  longer reaches 18°, the sun of 0h UT of the date is asked instead — a
  night or two at each edge of the season. On the nights neither reaches
  it, Fajr is **the middle between that date's sunset and the sunrise of
  the day before**, twelve hours earlier: close to the middle of the night,
  a little after it in May and a little before it in late July.
- **Sunrise** and sunset with the sun's centre 0.8333° below the horizon.
- **Zuhr** four minutes after the sun's transit.
- **Asr** at one shadow length beyond the noon shadow (Shafi'i) or two
  (Hanafi). The noon shadow is taken from the sun's declination an hour and
  a half before 0h UT of the date, not at noon; the time itself is on its
  own sun.
- **Maghrib** five minutes after sunset.
- **Isha** with the sun 15° below the horizon, or **a seventh of the
  night** — sunset to the next sunrise — after sunset, whichever is
  earlier; the seventh alone where 15° is not reached.
- **Every time rounded to the nearest minute**; the Shafi'i Asr alone is
  rounded down.

The timetables print both Asrs. The **Hanafi** one is the one asked for by
default — the one the page names where no local scholar says otherwise, and
the one the main correction list is for. The **Shafi'i** one (`asr:
'shafii'`) is held to the timetables too, by a list of its own
(`data/corrections/wifaq.extra.json`, certification.json's `extra`): its
basis says `table` or `corrected` inside the dates checked, as the six do.
The ports give it by the method alone.

Each town is computed at its own point (`data/places/wifaqTowns.json`),
read off its timetable; the timetables print none.

## Tunisia

`src/methods/tunisia.ts`. The prayer times the Institut National de la
Météorologie gives for a place and a day, read off a year of its answers at
twenty-six places, then at all 258 of the delegations it gives times for.

- **Meeus's apparent sun, with the Institute's equation of time.** Its
  sun's transit stands up to three seconds from Meeus's, the same way
  every year: a curve of the sun's mean longitude L, a constant and six
  harmonics (`EOT_SERIES_SECONDS`, seconds: the constant, then cos kL and
  sin kL for k = 1…6), added to Meeus's equation of time.
- **Dhuhr** and **Asr** on *the sun of the day*: its declination and
  equation of time at 0 h UT, held for both. Dhuhr is seven minutes after
  that sun's transit; Asr is where its shadow is one length beyond the noon
  shadow, in plain geometry (no refraction).
- **Fajr** and **Isha** at 18°, the sun taken at each time's own moment
  (iterated) — **the moment on the place's mean-time clock, read as UT**:
  the sun of `t + 4 × longitude` minutes, 36 minutes on at Tunis — and
  **the horizon lowered by the place's allowance**: the dip of its
  height, 0.06° on the coast, 0.5° at Béja and Tataouine, 0.88° at
  Le Kef.
- **Maghrib** two minutes after sunset; sunset with the sun's centre
  0.8333° below the horizon, lowered by the place's allowance at sunset
  (every year), the sun at its own moment as above.
- **Every time rounded to the nearest minute.**
- **No sunrise is given.** The one the method returns is the mirror of its
  sunset — the same horizon and allowance, no margin — and is not checked
  against anything.

Each place is computed at its own point with its own allowance
(`data/places/tunisiaPlaces.json`): `dipDeg` at Fajr and Isha,
`dipMaghribDeg` at sunset.

**The allowance at Fajr and Isha** (revision 6). It holds in every year at
every place but twenty in one year: Kairouan, Sidi Bouzid and eighteen
delegations around them were given a plain 18° through 2026, their sunset
unchanged (`Place.dipDegEarlier` 0, from `Place.dipDegFrom` to
`Place.dipDegUntil`, both 2026; the two towns had the allowance in 2025,
the only ones of the twenty read for it). The first
answers the Institute gave for 2027, in November and December 2026, were a
plain 18° everywhere, up to eight minutes from the allowance at the high
places in June, and revisions 3 to 5 followed them. By 24 December 2026 it
had changed them: its 2027 has the allowance at every place, those twenty
included.

**The sun changes in 2027** (revision 4, `TUNISIA_SUN_FROM`). The
Institute's 2027 times stand up to four seconds later than the sun above
gives, at every prayer of a day alike, by an amount that follows the
season. From 1 January 2027 the sun is **Meeus's apparent sun with the
aberration (−0.00569°, 20.5″) left out of its longitude**, for its
declination and its equation of time, and without the ripple. With it
99.50 % of the 2027 times are on the minute (Dhuhr 99.98 %), where the
sun of 2025–2026 gives 97.50 %; on 2023–2026 it is the other way round
(97.2–97.3 % against 98.9–99.0 %), so the change is a change of program
at the turn of the year, not a better fit for every year.

**Every delegation** (revision 5). The Institute gives times for each of
the country's delegations (258 of the 259 it lists; one has no times), each at a point of its own. All of them
follow the method above with an allowance of their own: read off 2026 and
2027, 99.26 % of their times are on the minute and none is more than a
minute off. The twenty-six places of the earlier revisions keep their
numbers and allowances; the other 232 carry the delegation's own number.

## Saudi Arabia: the Umm al-Qura calendar

`src/methods/saudi.ts`. The prayer times the Umm al-Qura calendar's own
service (King Abdulaziz City for Science and Technology, for the
calendar's site) gives for a point, read off two years of its answers —
2026 and 2027 — at the 173 cities the site lists, each at the point the
site sends for it (`data/places/saudiCities.json`).

- **The precise apparent sun** (`src/sun/preciseSun.ts`).
- **Dhuhr** at the transit, the equation of time iterated at it.
- **Fajr** with the sun 18.5° below the horizon and **Asr** where the
  shadow is one length beyond the noon shadow, both counted from the
  transit with the sun's **declination read at 21 h UT of the date** —
  midnight on the kingdom's clock at the date's end — and not at the
  time itself. Plain geometry, no refraction.
- **Sunrise** and **Maghrib** with the sun's centre 0.8333° below the
  horizon, the sun at each time's own moment (iterated).
- **A second's margin**, two at sunrise, and every time rounded to the
  safe side: sunrise down to its minute, the others up.
- **Isha ninety minutes after the Maghrib printed**, 120 in Ramadan as
  the calendar dates it (`SAUDI_RAMADAN`, 1447–1460 AH from the service
  itself; a later year has no Ramadan here until it is added).
- **On some dates, the day before's sun.** Once or twice a lunar month
  — 38 dates in 2026–2027, two to five days after the new moon — the
  service computes every time of the date with the sun of the day
  before: on those dates the day before's computation gives the printed
  minute for 25,677 of the 25,777 city times the date's own misses, at
  every city alike. No rule found names the dates, so they are listed
  (`SAUDI_PREVIOUS_DAY`) for the years read, 2026 to 2028 (revision 2 adds
  2028's nineteen); on a later date like them
  the method is a minute off, and the correction list of that year has
  it.

The method alone is on the printed minute for 99.66 % of the times and
never more than a minute from it; the correction list has the rest.

## Norway: Islamsk Råd Norge's calendar

`src/methods/norway.ts`. The times Islamsk Råd Norge publishes at
bonnetid.no, read off the Council's own database for 2026 and 2027 at
the 358 places it lists — Norway's municipalities and Svalbard — each at
the point it gives for it (`data/places/norwayPlaces.json`). The Council
uses two methods: one for the south, and one from Trøndelag north. Which
a place has follows its latitude: every place north of 63.5° N is on the
north's (`norwayMethodAt`).

Both stand on the same sun and the same arithmetic.

- **NOAA's sun**, the equation of time on the nutation-corrected
  obliquity (`norwaySun`).
- **Sunrise, sunset, the transit and the Asr shadows on the sun of 12:00
  on Norway's clock** that day — declination and equation of time both.
  A twilight takes the declination of its own moment (iterated) and the
  equation of time of 12:00.
- **Every event rounded to its second, then cut to its minute.** Every
  time in a day's row is on that day's own offset from UT.
- **Dhuhr** the transit + 10 minutes from 21 March to 20 September, + 5
  otherwise. **Maghrib** sunset (0.833°) + 5.

### The south

- **Fajr** is dawn with the sun 16° down — while dawn moves no more than
  five minutes (300 s, on the rounded seconds) from the day before. Past
  that the last dawn printed is held until dawn again moves that little,
  and Fajr is never later than an hour before sunrise.
- **Isha** is the end of the red twilight, 15° down — up to the first day
  it passes 20:00:00 UT. Past that Isha runs a straight line from that
  last end to sunset + 45 on 21 June (and back from it), cut to the
  minute, and is never earlier than Maghrib + 40.
- **Asr** at one shadow length while the clock is on summer time, at two
  while it is not.

One place and year sits within a second of the 300 s edge and falls on
the other side of it in the Council's own arithmetic (Samnanger, 2026):
it is listed (`NORWAY_DAWN_PRINTED_THROUGH`).

### The north

Three regimes, and straight lines between them.

- **Ordinary days.** Fajr is the later of dawn (16°) and three hours
  after midnight; Isha the earlier of the red end (15°) and three hours
  before midnight; Maghrib is sunset, never past four hours before
  midnight. The Council's midnight is the transit ± 12 h with its
  seconds cut off, not rounded, and the three limits stand on it. Asr is
  half-way from noon to that sunset.
- **Makkah's intervals.** Sunset, and Fajr and Isha at 18°, at latitude
  21.424° N *on the place's own meridian* — not Makkah's own day — each
  kept as an interval from noon and added to the place's noon.
- **The light nights.** A row is flagged when its dawn is lost and the
  seconds of its midnight round down; it counts on the date that
  midnight falls on (the date before, in the east, where midnight is
  before 00:00). With A a fortnight after the first flagged date and F
  28 days before the last: Maghrib runs a line from the sunset of A to
  Makkah's of A + 7, is Makkah's to F + 7, and runs back to the sunset
  of F + 14; Fajr and Isha run from their limits on A + 7 to Makkah's on
  A + 14, are Makkah's to F − 1, and run back to the limits on F + 6.
- **A dawn is lost** when the sun does not reach 16°; when it falls
  before 00:00 of the row's date and the next night's does not fall
  before 24:00; or when the Council's own iteration never settles — it
  rounds the time to the second before taking the declination and stops
  when two answers are within 0.01 s, so where the answer sits half-way
  between two seconds and dawn moves against the declination by 0.01 s
  or more a second, it steps between the two for ever. Seven dawns in
  two years, each of which starts that place's summer a day or more
  early.
- **The polar night.** A day is short when sunset is no more than two
  hours after noon, or the sun does not rise. Where 61 days or more are
  short, with cs and ce the first and last short dates (counted on the
  date of the midnight before): Fajr, Maghrib and Isha run a line from
  the ordinary times of cs − 15 to Makkah's of cs + 15, are Makkah's to
  ce − 15, and run back to the ordinary times of ce + 15. Where fewer
  are short, Maghrib is never earlier than Dhuhr + 2 h and Asr never
  earlier than noon + 1 h, while the next day is short as well.
- **A line** has its ends rounded to the second and is itself cut to the
  second.
- **Sunrise** where the sun does not rise is printed as noon; where it
  does not set, as midnight.
- **Svalbard** is on Makkah's intervals the whole year
  (`NORWAY_ALL_YEAR_LATITUDE`). It is the one place that far north, so
  the rule behind it cannot be told from the tables.

The method alone is on the printed minute for all but 67 of 1,568,040
times, each a single minute at a half-second's edge; the correction list
has them.

## Maldives: the Ministry of Islamic Affairs' table

`src/methods/maldives.ts`. The prayer times of the Ministry of Islamic
Affairs: one table of 366 rows for each of 42 island groups — an atoll,
part of one, or a single island — made once and printed again every year
(`data/places/maldivesGroups.json`, each group named by its islands).

**The table is keyed by the month and the day.** It has a row for
29 February, and in a year without one the next row is still 1 March's: the
Ministry's page for 24 November 2017 printed the 24 November row, not the
year's 328th. So the method takes **the same month and day in 1970**
(`MALDIVES_SUN_YEAR`), whatever the year, and the year's own sun does not
enter.

- **The precise apparent sun** (`src/sun/preciseSun.ts`) of that day at
  07:00 UT — noon on the islands' clock — for every time of the day
  (29 February takes 1 March's sun).
- **Dhuhr** at the transit; **Fajr** with the sun 19.2° below the horizon;
  **sunrise** 1.6°; **Maghrib** 1.8°; **Isha** 19.6°; **Asr** where the
  shadow is one length beyond the noon shadow.
- **At the island group's own point**, with **the group's own minutes**
  added to each of the six times (`Place.prayerMinutes`), and every time
  rounded to the nearest minute on UTC+5.

No rule found puts the table on the minute. The transit alone — Dhuhr,
which depends on nothing but the sun's equation of time and the group's
longitude — is off the nearest minute on seven days a year at every group,
by a few seconds each, whichever year's sun, whichever ephemeris and
whichever hour of the day the sun is taken at; the other five are a minute
either side on a tenth of the days. The method alone is on the printed
minute for 90.5 % of the times, never more than a minute from it, and the
correction list has the rest.

**The correction list is one year's: 2028** (`MALDIVES_LIST_YEAR`, a leap
year, so that it has 29 February). The table is the same every year, so
2028's entry for a month and a day is the table's minute in any year: the
library looks a Maldivian date up in the list as the same month and day in
2028 (`REPEATS` and `REPEATS_BY_MONTH_DAY` in `src/core/compute.ts`,
`CorrectionList.correction`'s `monthDay`; the four ports do the same).
For the same reason every year from 2026 on is `'certified'`, and the
answer's `certifiedUntil` is null.

Sixteen cells of the table are left out of the reference, each a slip of the
pen rather than a time: a sunrise printed an hour late on a few days of
August, November and December (06:59 among 06:00s, and once 07:59), two
sunrises eight minutes late in September, an Isha ten minutes early on
31 January in one group, and a Dhuhr two minutes out of its line on 5 July
in another. The method gives the time the rows around them give.

## Oman: the Ministry of Endowments and Religious Affairs' times

`src/methods/oman.ts`. The prayer times of the Ministry of Endowments and
Religious Affairs for 86 places (`data/places/omanPlaces.json`, each with its
Arabic name and its point). The Ministry's own app computes the times on the
phone, and the method is that arithmetic, line for line:

- **One sun for the day, at 0h UT.** The day count is the integer calendar
  formula `367·y − ⌊(y + ⌊(m + 9)/12⌋)·1.75⌋ + ⌊275·m/9⌋ + d − 730531.5`
  (days from 2000-01-01 12:00 UT); mean longitude 280.461° + 0.9856474°·n,
  mean anomaly 357.528° + 0.9856003°·n, ecliptic longitude
  L + 1.915° sin g + 0.02° sin 2g, obliquity 23.439° − 4·10⁻⁷°·n and sidereal
  time at 0h 100.46° + 0.985647352°·n. The declination and the transit are
  taken once and used for every time of the day.
- **Fajr and Isha** with the sun 18° below the horizon; **sunrise and
  sunset** with it 5/6° below. No margin on Fajr, sunrise or Isha.
- **Dhuhr, Asr and Maghrib five minutes after** the transit, the moment the
  shadow is one length beyond the noon shadow, and sunset.
- **At the place's own point, in whole minutes of arc** (`Place.lat`,
  `Place.lon`, and `point` in the places file), on UTC+4.
- **Each time to the nearest whole second, then to the minute**, up from 30
  seconds.

That is every time the Ministry published for its 86 places, to the minute:
the method needs no correction list. The Ministry's month for February has
28 rows in every year; the method gives 29 February as it gives any other
day.

## Sri Lanka: the All Ceylon Jamiyyathul Ulama's table

`src/methods/srilanka.ts`. The prayer times the All Ceylon Jamiyyathul Ulama
(ACJU) publishes for 13 zones (`data/places/srilankaZones.json`). Like the
Maldives' table it is one table, printed again every year by the month and
the day (366 rows, 29 February used only in a leap year), computed but not
to the minute by any rule found. What reproduces it best:

- **The precise apparent sun of 1972** on the same month and day, its
  declination and equation of time at 12:00 UT, for every time of the day.
  Dhuhr pins it: with that sun, one zone's Dhuhr plus the equation of time
  falls in one minute's window on 365 of 366 days.
- **Dhuhr** at the transit; **Fajr** with the sun 20.1° below the horizon,
  **sunrise** 1.55°, **Maghrib** 1.5°, **Isha** 18.25°; **Asr** where the
  shadow is one length beyond the noon shadow (Shafi'i). The table prints
  the Hanafi Asr (two lengths) beside it; the method gives it too.
- **At the zone's own point, with the zone's own minutes** added to each
  time (`Place.prayerMinutes`: Fajr, sunrise, Dhuhr, Shafi'i Asr, Maghrib,
  Isha, then the Hanafi Asr's), on UTC+5:30, rounded to the nearest minute.

On the minute for seven times in eight, never more than a minute off; the
correction list, written for 2028 (SRILANKA_LIST_YEAR) and repeated by
month and day, has the rest. The Hanafi Asr column is held to the table too,
by a list of its own (`data/corrections/srilanka.extra.json`, also one year's,
repeated by month and day) — except its late-March rows (26–31 March), which
stand up to three minutes later than their own neighbours and are left out
as slips.

## Austria: IGGÖ, Diyanet's tables

`iggo` (`data/places/iggoCities.json`). The Islamische Glaubensgemeinschaft in
Österreich publishes one unified set of prayer times for the whole country
(since 1 January 2023), for nine cities: Wien, Bregenz, Eisenstadt, Graz,
Innsbruck, Klagenfurt, Linz, Salzburg and St. Pölten. **It uses Diyanet's
tables**: every time IGGÖ publishes is what Diyanet's program gives — the
Congress method as Diyanet computes it (see *Sweden and Diyanet* above):

- Fajr at 18°, Isha at 16° (Diyanet's angle for Austria), sunrise and
  sunset at −0.833°, Asr at one shadow length (two for the Hanafi Asr);
- Diyanet's precautions (*temkin*): sunrise −7 min, Dhuhr +5, Asr +4,
  Maghrib +7; the high-latitude rule and the rounding as Diyanet's;
- each city at the point Diyanet's program computes it at. Eight are
  Diyanet's own place of the same name; **Linz is at the point of Diyanet's
  Leonding** (48.284° N, 14.242° E), 10 km south-west of Diyanet's Linz, which
  is up to a minute earlier on about half the days.

So the method is Diyanet's, line for line; what is IGGÖ's is the list of
cities, their points and the name. It is an entry of its own because IGGÖ is
the name Austria's mosques print and people there know; `defaultAuthorityFor`
answers `iggo` in Austria. Held to IGGÖ's own published times: June 2026 to
May 2027 at all nine cities, and Vienna's from 2023 to 2025.

## South Africa: the Muslim Judicial Council's salaah times

`mjc` (`data/places/mjcPlaces.json`). The Muslim Judicial Council publishes
salaah times for Cape Town, calculated, it says, for Cape Town. **They are the
Muslim World League's convention**, with the arithmetic of PrayTimes, the
calculator many sites copy:

- Fajr at 18° and Isha at 17° below the horizon, sunrise and Maghrib with the
  sun 0.833° below it, Dhuhr at the transit, Asr at one shadow length beyond
  the noon shadow (two for the Hanafi Asr);
- the sun by its low-precision formula, taken once for each time at a fixed
  first guess of the hour (Fajr 05:00, sunrise 06:00, Dhuhr 12:00, Maghrib and
  Isha 18:00 local mean time), not iterated;
- Asr (revision 2) by two suns: the noon shadow from Spencer's series for the
  declination, at the day of the year plus one in a year of 366 days; the hour
  angle from the formula's sun at 0h, counted from the day's Dhuhr. Read off
  the times, not known: fitted on any two of the three months, it is off on
  one Asr at most in the third;
- Cape Town at −33.9204°, 18.4213° (revision 3): the sunrises and Maghribs read
  place it to within about two hundred metres; UTC+2; each time to the nearest minute.

The method alone gives <!--fig:mjc.alonePct-->98.387<!--/fig--> % of the
<!--fig:mjc.times-->558<!--/fig--> times read to the minute; the rest, a
minute either side, are the correction list's
(<!--fig:mjc.corrections-->9<!--/fig--> entries). Held to the MJC's own
published times for October and December 2026 and January 2027 (the page
shows only the current month). It is an entry of its own because the MJC is the
body Cape Town's mosques follow; `defaultAuthorityFor` answers `mjc` within
60 km of Cape Town and nowhere else in South Africa.

## Checking a port

1. Take `test/vectors.json`. For each case, compute the six times at the
   given point (with the place's own fields: dips, highland class, Isha
   angle, per-prayer points, clock) and compare the instants and the printed
   minutes.
2. The vectors include the days the clocks change and a table on its own
   clock; a port that prints the wrong day's offset shows up there.
3. Then apply the correction list and compare against the authority's own
   published table for a place and a month. The list is small on purpose: if
   a port needs more than it, the port is not the method.
