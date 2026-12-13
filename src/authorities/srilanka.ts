/**
 * Sri Lanka — the All Ceylon Jamiyyathul Ulama’s table: the places its times are published for, each at the point
 * they are computed at.
 */
import list from '../data/generated/srilankaZones.js';
import corrections from '../data/generated/srilankaCorrections.js';
import extraCorrections from '../data/generated/srilankaExtraCorrections.js';
import certification from '../data/generated/srilankaCertification.js';
import { METHOD_REVISION } from '../methods/revisions.js';
import { registerAuthority } from '../core/registry.js';
import type { Place } from '../core/types.js';

const AUTHORITY = 'srilanka' as const;
const TZ = 'Asia/Colombo';

function buildPlaces(): Place[] {
  return list.map(p => {
    const key = String(p.id);
    return {
      authority: AUTHORITY,
      id: `${AUTHORITY}:${key}`,
      key,
      name: p.name,
      country: 'LK',
      lat: p.lat,
      lon: p.lon,
      tz: TZ,
      prayerMinutes: p.minutes,
    };
  });
}

export const srilanka = registerAuthority({
  authority: AUTHORITY,
  revision: METHOD_REVISION.srilanka,
  places: buildPlaces(),
  corrections,
  extraCorrections,
  certification,
  description: {
    "name": "Sri Lanka — the All Ceylon Jamiyyathul Ulama’s table",
    "method": "The table ACJU prints again every year for 13 zones, by the month and the day: the precise apparent sun of 1972 on the same month and day at 12:00 UT; Dhuhr at the transit, Fajr at 20.1°, sunrise 1.55°, Maghrib 1.5°, Isha 18.25°, Asr at one shadow length (two for the Hanafi Asr the table prints beside it); at each zone’s own point, with the zone’s own minutes added to each time; rounded to the nearest minute.",
    "countries": [
      "LK"
    ],
    "parameters": {
      "fajrAngle": 20.1,
      "ishaAngle": 18.25,
      "sunriseAltitude": -1.55,
      "sunsetAltitude": -1.5,
      "asrShadow": 1,
      "sunYear": 1972,
      "sun": "precise apparent sun, at 12:00 UT of the same month and day of 1972",
      "zoneMinutes": "per zone and prayer (Place.prayerMinutes; the seventh is the Hanafi Asr's)",
      "rounding": "nearest minute",
      "repeats": "every year, by the month and the day"
    },
    "sources": [
      {
        "title": "All Ceylon Jamiyyathul Ulama — Prayer Times",
        "url": "https://www.acju.lk/prayer-times/"
      }
    ],
    "spec": "docs/methods.md#sri-lanka-the-all-ceylon-jamiyyathul-ulamas-table"
  },
});

export const places = srilanka.places;
