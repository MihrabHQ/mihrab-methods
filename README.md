# Mihrab Methods – accurate Islamic prayer times for developers

[![npm](https://img.shields.io/npm/v/mihrab-methods)](https://www.npmjs.com/package/mihrab-methods)
[![PyPI](https://img.shields.io/pypi/v/mihrab-methods)](https://pypi.org/project/mihrab-methods/)
[![checks](https://github.com/MihrabHQ/mihrab-methods/actions/workflows/ci.yml/badge.svg)](https://github.com/MihrabHQ/mihrab-methods/actions/workflows/ci.yml)
[![feed](https://github.com/MihrabHQ/mihrab-methods/actions/workflows/feed.yml/badge.svg)](https://github.com/MihrabHQ/mihrab-methods/actions/workflows/feed.yml)
[![downloads](https://img.shields.io/npm/dm/mihrab-methods)](#usage)
[![certification](docs/certification.svg)](#how-verification-works)

**An open-source prayer-time calculation engine for Muslim apps and
websites.** Unlike generic prayer-time calculators, Mihrab Methods
reproduces the calculation methods of recognised Islamic authorities — a
ministry's, a muftiate's, a council of scholars' — and checks every result
against the timetables they publish: <!--fig:total.off-->29<!--/fig--> of
<!--fig:total.times-->84,094,733<!--/fig--> times off the printed minute, across
<!--fig:total.methods-->28<!--/fig--> methods. Free for any app, site or
mosque to use.

[Installation](#installation) · [Documentation](https://mihrabhq.github.io/mihrab-methods/) · [Supported authorities](#what-is-certified) · [API reference](docs/openapi.json) · [Verification](https://mihrabhq.github.io/mihrab-methods/verification/) · [Examples](https://mihrabhq.github.io/mihrab-methods/examples/)

## Why Mihrab Methods?

- **Authority-specific accuracy.** Prayer times by the method a country's
  own Islamic authority publishes by — its angles, margins, rounding and
  high-latitude rules — not a generic preset that lands a few minutes away.
- **Checked against published timetables.** Each method is compared with its authority's
  published timetable, every place and every day, and is included only at
  zero times off. [What was tested, and its limits](https://mihrabhq.github.io/mihrab-methods/verification/).
- **Offline-first.** Times are computed on the device. No network, no key,
  no account, no runtime dependencies.
- **Developer-friendly.** A small typed API for TypeScript and JavaScript
  (Node, browsers, React Native), with ports in Python, Swift, Kotlin and
  Dart, and an [OpenAPI-described](docs/openapi.json) HTTP API.
- **Flexible.** Any listed place of any supported authority, either Asr
  (Shafi'i or Hanafi), and the standard conventions (MWL, ISNA, Egypt,
  Karachi, Umm al-Qura) where no authority is covered.

**Built for** Muslim prayer apps, Islamic calendar apps, mosque timetable
screens and software, adhan and prayer notification apps, and Islamic
lifestyle platforms.

[![Usage, a day: npm downloads, PyPI downloads and API requests](docs/stats.svg)](#usage)

## Installation

```sh
npm install mihrab-methods
```

```ts
import { nearestPlace, timesFor } from 'mihrab-methods/diyanet'; // one authority's data, or 'mihrab-methods' for all

const { place } = nearestPlace('diyanet', 41.01, 28.98)!;  // Istanbul's district
const day = timesFor(place, '2026-10-15');                  // or { year: 2026, month: 10, day: 15 }
day.status;          // 'certified': inside the dates the method was checked over
day.clock.label;     // 'Europe/Istanbul': the clock the table prints the day in
day.times!.fajr;     // { instant: Date, printed: 'HH:MM' } — show printed, schedule on instant
day.certifiedUntil;  // the last date checked; past it, status is 'method-only' (null: a table printed again every year, certified on)
```

### Looking for a prayer-time API?

Mihrab Methods can be built into your application, as above, or called
over HTTP with nothing to install: the times at a point, from the
authority that publishes for it.

```
GET https://mihrab-api.elghamri.se/v1/times?lat=30.04&lng=31.24&date=2026-10-15
```

Free to call, with no key and nothing logged, and run without a promise of
availability: an app people rely on should carry the library. The routes
are described in [docs/openapi.json](docs/openapi.json) and on the
[prayer time API page](https://mihrabhq.github.io/mihrab-methods/prayer-time-api/);
the full library API, the HTTP server and the per-authority imports are in
[docs/usage.md](docs/usage.md).

### Python, Swift, Kotlin, Dart

In Python the same methods and correction lists are on
[PyPI](https://pypi.org/project/mihrab-methods/), with nothing beyond the
standard library:

```sh
pip install mihrab-methods
```

```python
from mihrab_methods import load_corrections, times_for

lists = load_corrections()
stockholm = {'authority': 'sweden', 'lat': 59.33, 'lon': 18.034, 'tz': 'Europe/Stockholm'}
times_for(stockholm, '2026-11-12', lists['sweden'])['printed']   # the six times as 'HH:MM'
```

Swift, Kotlin and Dart ports are in [ports/](ports/README.md); every port
is held to the same test vectors as the library on every push. For Swift
Package Manager, add this repository directly (root [`Package.swift`](Package.swift)):

```swift
.package(url: "https://github.com/MihrabHQ/mihrab-methods", from: "1.39.0")
```

Examples for TypeScript, React Native, Flutter, Android and iOS:
[examples](https://mihrabhq.github.io/mihrab-methods/examples/) and the
[mobile integration guide](https://mihrabhq.github.io/mihrab-methods/mobile-integration/).
Coming from Adhan JS or AlAdhan?
[How they compare](https://mihrabhq.github.io/mihrab-methods/compare-adhan-js-aladhan/).

## What is certified

<!-- certification-table:start -->
| Authority | Tables matched | Places | Times checked | Off the printed minute | By the method alone | Correction entries | Checked over |
|---|---|---:|---:|---:|---:|---:|---|
| [**Sweden**](https://mihrabhq.github.io/mihrab-methods/sweden-prayer-times/) | Islamiska Förbundet’s tables | 108 | 467,916 | **0** | 99.982 % | 271 | 1 Jan 2026 → 31 Dec 2027 |
| [**Diyanet**](https://mihrabhq.github.io/mihrab-methods/diyanet-prayer-time-calculation/) | its tables worldwide | 8,318 | 71,630,078 | **0** | 99.987 % | 9,360 | 1 Jan 2024 → 31 Dec 2027 |
|  | its tables for Sweden | 159 | 1,393,794 | **0** | 99.981 % |  | 1 Jan 2024 → 31 Dec 2027 |
| [**Morocco**](https://mihrabhq.github.io/mihrab-methods/morocco-habous-prayer-times/) | Habous | 164 | 133,470 | **0** | 99.678 % | 429 | 27 Aug 2026 → 9 Jan 2027 |
| [**Algeria**](https://mihrabhq.github.io/mihrab-methods/algeria-prayer-times/) | Ministry of Religious Affairs | 68 | 101,184 | **0** | 99.365 % | 642 | 1 Oct 2026 → 5 Jun 2027 |
| [**Indonesia**](https://mihrabhq.github.io/mihrab-methods/kemenag-prayer-times/) | Kemenag | 517 | 544,650 | **0** | 99.576 % | 2,305 | 7 Oct 2026 → 31 Mar 2027 |
| [**Türkiye Takvimi**](https://mihrabhq.github.io/mihrab-methods/turkiye-takvimi-prayer-times/) | its cities’ years | 821 | 3,608,568 | **0** | 99.952 % | 1,718 | 31 Dec 2025 → 2 Jan 2028 |
| [**Kazakhstan**](https://mihrabhq.github.io/mihrab-methods/kazakhstan-russia-prayer-times/) | the Spiritual Administration’s times | 84 | 551,880 | **0** | 100.000 % | 0 | 1 Jan 2025 → 31 Dec 2027 |
| [**Egypt**](https://mihrabhq.github.io/mihrab-methods/egypt-prayer-times/) | the Survey Authority’s times | 76 | 335,064 | **0** | 98.246 % | 5,877 | 1 Jan 2026 → 31 Dec 2027 |
| **Brunei** | the Ministry’s times | 4 | 17,064 | **0** | 99.671 % | 56 | 9 Jan 2025 → 31 Dec 2026 |
| [**Qatar**](https://mihrabhq.github.io/mihrab-methods/gulf-prayer-times/) (not certified) | the Calendar House’s times | 1 | 1,200 | **3** | 98.000 % | 21 | 16 Jun 2026 → 1 Jan 2027 |
| [**Kuwait**](https://mihrabhq.github.io/mihrab-methods/gulf-prayer-times/) | the Ministry’s table | 46 | 201,480 | **0** | 95.205 % | 9,660 | 1 Jan 2026 → 31 Dec 2027 |
| [**Jordan**](https://mihrabhq.github.io/mihrab-methods/gulf-prayer-times/) | the Ministry’s times | 17 | 37,230 | **0** | 98.380 % | 603 | 1 Jan 2026 → 31 Dec 2026 |
| [**Tatarstan**](https://mihrabhq.github.io/mihrab-methods/kazakhstan-russia-prayer-times/) | the Administration’s timetable | 44 | 192,720 | **0** | 98.041 % | 3,775 | 1 Jan 2026 → 31 Dec 2027 |
| [**Russia (Central Muftiate)**](https://mihrabhq.github.io/mihrab-methods/kazakhstan-russia-prayer-times/) | the Central Muftiate’s timetables | 18 | 39,342 | **0** | 99.877 % | 48 | 1 Jan 2026 → 31 Dec 2026 |
| **Albania** | the Community’s calendar | 22 | 96,360 | **0** | 97.876 % | 2,046 | 1 Jan 2026 → 31 Dec 2027 |
| **Bulgaria** | the Grand Mufti’s Office’s timetable | 48 | 114,048 | **0** | 97.727 % | 2,448 | 1 Jan 2026 → 31 Jan 2027 |
| [**Pakistan (Banuri Town)**](https://mihrabhq.github.io/mihrab-methods/pakistan-banuri-prayer-times/) | Jamia Banuri Town’s timetable | 100 | 254,400 | **0** | 99.995 % | 12 | 1 Jan 2026 → 28 Feb 2027 |
| [**United Arab Emirates**](https://mihrabhq.github.io/mihrab-methods/gulf-prayer-times/) | the Authority’s times | 41 | 179,580 | **0** | 98.221 % | 3,036 | 1 Jan 2026 → 31 Dec 2027 |
| [**Iran (Tehran Institute of Geophysics)**](https://mihrabhq.github.io/mihrab-methods/iran-tehran-prayer-times/) | the Institute of Geophysics’ sheets | 31 | 90,520 | **0** | 99.002 % | 903 | 21 Mar 2025 → 20 Mar 2027 |
| [**United Kingdom (Wifaqul Ulama)**](https://mihrabhq.github.io/mihrab-methods/wifaqul-ulama-prayer-times/) | Wifaqul Ulama’s timetables | 81 | 350,400 | **0** | 98.625 % | 4,641 | 1 Jan 2026 → 31 Dec 2027 |
| [**Tunisia**](https://mihrabhq.github.io/mihrab-methods/tunisia-prayer-times/) | the Institute’s times | 258 | 989,105 | **0** | 99.083 % | 9,064 | 1 Jan 2025 → 31 Dec 2027 |
| [**Saudi Arabia**](https://mihrabhq.github.io/mihrab-methods/umm-al-qura-prayer-times/) | the Umm al-Qura calendar’s times | 173 | 757,740 | **0** | 99.663 % | 2,552 | 1 Jan 2026 → 31 Dec 2027 |
| [**Norway**](https://mihrabhq.github.io/mihrab-methods/norway-prayer-times/) | Islamsk Råd Norge’s times | 358 | 1,568,040 | **0** | 99.995 % | 67 | 1 Jan 2026 → 31 Dec 2027 |
| [**Maldives**](https://mihrabhq.github.io/mihrab-methods/maldives-prayer-times/) | the Ministry of Islamic Affairs’ table | 42 | 276,144 | **0** | 90.477 % | 8,787 | 1 Jan 2026 → 31 Dec 2028 |
| [**Oman**](https://mihrabhq.github.io/mihrab-methods/gulf-prayer-times/) | the Ministry of Endowments and Religious Affairs’ times | 86 | 55,362 | **0** | 100.000 % | 0 | 1 Jan 2024 → 31 Dec 2028 |
| [**Sri Lanka**](https://mihrabhq.github.io/mihrab-methods/sri-lanka-prayer-times/) | the All Ceylon Jamiyyathul Ulama’s table | 13 | 85,488 | **0** | 87.383 % | 3,596 | 1 Jan 2026 → 31 Dec 2028 |
| [**Austria (IGGÖ)**](https://mihrabhq.github.io/mihrab-methods/austria-iggo-prayer-times/) | IGGÖ’s unified prayer times (Diyanet’s tables) | 9 | 21,348 | **0** | 99.981 % | 4 | 1 Mar 2023 → 31 May 2027 |
| [**South Africa (MJC)**](https://mihrabhq.github.io/mihrab-methods/cape-town-mjc-prayer-times/) (not certified) | the Muslim Judicial Council’s salaah times for Cape Town | 1 | 558 | **26** | 90.501 % | 27 | 1 Oct 2026 → 31 Jan 2027 |

26 of 28 methods certified; 29 of 84,094,733 times off the printed minute. Last checked 1 January 2027. Generated from [`certification.json`](certification.json) by `scripts/readme.mjs`.
<!-- certification-table:end -->

"By the method alone" is the formula without its correction list. The list
holds the few times the authority's own program puts a fraction of a second
on the other side of a minute's rounding point: a point, a date, a prayer, a
minute either way. Why that can be used freely is in
[docs/legal.md](docs/legal.md); what each method still leaves out is in
[docs/status.md](docs/status.md).

## How verification works

1. **The tables.** For each authority, its own published timetables for
   every place it lists, every day it has published. They are not part of
   this repository and are not redistributed; the check reads them from
   `MIHRAB_TABLES`.
2. **The check.** [`tools/verify.ts`](tools/verify.ts) computes every place on
   every day and compares each of the six times with the printed minute, on
   the clock the table prints that day in. Days the table itself gets wrong
   (another town's times under a name, a previous year's rows) are set aside
   and listed in the record, so each can be judged.
3. **The record.** [`tools/certify.ts`](tools/certify.ts) writes
   [`certification.json`](certification.json): per authority, the tables
   checked, the times, how many are off with and without the correction
   list, the dates, the method's revision and the list's SHA-256. The
   tables are checked again whenever they change and every week, and each
   check that finds a method still at 0 off dates its entry anew.
4. **The gate.** A method is certified only at **0** off. `timesFor` refuses
   an uncertified method, and says `'method-only'` for a date past the
   checked span — unless the authority prints the same table every year,
   which is certified for every year from the first one checked. Every number on this page, on the Mihrab website and in its
   store listings is generated from that record (`scripts/readme.mjs`).

Times that differ from your mosque's?
[Open a report](https://github.com/MihrabHQ/mihrab-methods/issues/new?template=times-differ.yml)
with the city, the date, the prayer and the printed time.

## Keeping an app current

The record and the correction lists are a feed: an app that computes a
method's revision can take any newer list certified for that revision, with
no release.

```ts
import { fetchLatestCorrections } from 'mihrab-methods/morocco';
const r = await fetchLatestCorrections({ authority: 'morocco' });
// 'current' | 'updated' | 'method-moved' (update the app) | 'uncertified' | 'rejected'
```

It takes a list only for the revision the build computes, only when it is
the list the record names, and only when its SHA-256 matches. Schemas, tags
as fixed addresses and the details: [docs/feed.md](docs/feed.md).

Two more things reach an installed app without a release. A new revision of
a method is published as a signed **method pack**, code an app verifies and
tests on the device before computing with it ([docs/packs.md](docs/packs.md)).
And **`hijri.json`** carries the Hijri month starts some authorities print
or announce, never a prediction, with its reader exported by the package
([docs/feed.md](docs/feed.md#hijrijson-the-hijri-month-starts-the-authorities-print)).

## Usage

<!-- usage:start -->
| | Last 7 days | Last 30 days | Since the first release |
|---|---:|---:|---:|
| npm downloads | 2,783 | 10,163 | 18,709 |
| PyPI downloads | 981 | 4,609 | 8,455 (since 2026-11-11) |
| API requests | 11,700 | 20,300 | 28,600 (since 2026-11-04) |

Counts only, to 2026-12-27, updated weekly (`scripts/stats.mjs`, history in [docs/stats.json](docs/stats.json)): npm's public download counts — every install counts, CI and mirrors included — PyPI's for the [Python port](https://pypi.org/project/mihrab-methods/) (pypistats.org, mirrors left out), and Cloudflare's request counts for the API. No addresses, queries or places are recorded anywhere.
<!-- usage:end -->

## More

| | |
|---|---|
| [Documentation site](https://mihrabhq.github.io/mihrab-methods/) | Guides: the prayer time API, the JavaScript library, offline use, calculation methods compared, Diyanet, Sweden, verification, examples |
| [docs/usage.md](docs/usage.md) | The API, the entry points, the HTTP server, this repository's commands and layout |
| [docs/methods.md](docs/methods.md) | Each method in words and formulas, for ports to other languages; `test/vectors.json` to check one |
| [ports/](ports/README.md) | The methods in Python ([on PyPI](https://pypi.org/project/mihrab-methods/)), Swift, Kotlin and Dart, each held to `test/vectors.json` |
| [docs/status.md](docs/status.md) | Per method: what is certified, what was set aside, what is not yet covered |
| [docs/diyanet.md](docs/diyanet.md) | What Diyanet's worldwide tables add: Isha by country, midsummer, Türkiye's points, tables on their own clocks |
| [docs/feed.md](docs/feed.md) | `certification.json` and the lists as a feed: schemas, hashes, revisions, tags; `hijri.json`, the Hijri month starts authorities print |
| [docs/packs.md](docs/packs.md) | Method packs: each method as signed code an app can take without a release, and what an app must check first |
| [docs/legal.md](docs/legal.md) | Formulas and correction lists: why this can be used freely |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Adding an authority: 100 % or nothing |
| [CHANGELOG.md](CHANGELOG.md) | Each version, and what each method revision changed in the output |

The Mihrab app computes these methods on the phone; a method that improves
here goes back as the same file in Mihrab's `src/providers/`. For the
terminal and homelab, [mihrab-cli](https://github.com/MihrabHQ/mihrab-cli)
wraps this library as an offline-first CLI, status-bar widget (Waybar,
Polybar, tmux, Starship), and self-hosted Docker / Home Assistant /
Nextcloud / OpenSubsonic server (paired with
[mihrab-nextcloud](https://github.com/MihrabHQ/mihrab-nextcloud)).

News of both is posted on Instagram: [@mihrabhq](https://www.instagram.com/mihrabhq).

Mihrab and this library are independent: not affiliated with, endorsed by
or speaking for any of the authorities whose published timetables they
match.

## Licence

[MPL-2.0](LICENSE). Use the library in any app, open or closed, on a phone
or on a server; what the licence asks is that changes to *these files* — a
method fitted closer to its table, a corrected point — are published under
the same terms, so an improvement to a method reaches everyone. The Mihrab
app stays AGPL-3.0 and includes this library as the MPL allows. Versions
before 1.0.0 were AGPL-3.0-or-later.
