/**
 * Maldives — the Ministry of Islamic Affairs’ table: the places its times are published for, each at the point
 * they are computed at.
 */
import list from '../data/generated/maldivesGroups.js';
import corrections from '../data/generated/maldivesCorrections.js';
import certification from '../data/generated/maldivesCertification.js';
import { METHOD_REVISION } from '../methods/revisions.js';
import { registerAuthority } from '../core/registry.js';
import type { Place } from '../core/types.js';

const AUTHORITY = 'maldives' as const;
const TZ = 'Indian/Maldives';

function buildPlaces(): Place[] {
  return list.map(p => {
    const key = String(p.id);
    return {
      authority: AUTHORITY,
      id: `${AUTHORITY}:${key}`,
      key,
      name: p.name,
      country: 'MV',
      lat: p.lat,
      lon: p.lon,
      tz: TZ,
      prayerMinutes: p.minutes,
    };
  });
}

export const maldives = registerAuthority({
  authority: AUTHORITY,
  revision: METHOD_REVISION.maldives,
  places: buildPlaces(),
  corrections,
  certification,
  description: {
    "name": "Maldives — the Ministry of Islamic Affairs’ table",
    "method": "The table the Ministry prints again every year for 42 island groups, by the month and the day: the precise apparent sun of 1970 on the same month and day at noon on the islands’ clock; Dhuhr at the transit, Fajr at 19.2°, sunrise 1.6°, Maghrib 1.8°, Isha 19.6°, Asr at one shadow length; at each group’s own point, with the group’s own minutes added to each time; rounded to the nearest minute.",
    "countries": [
      "MV"
    ],
    "parameters": {
      "fajrAngle": 19.2,
      "ishaAngle": 19.6,
      "sunriseAltitude": -1.6,
      "sunsetAltitude": -1.8,
      "asrShadow": 1,
      "sunYear": 1970,
      "sun": "precise apparent sun, at 07:00 UT of the same month and day of 1970",
      "groupMinutes": "per island group and prayer (Place.prayerMinutes)",
      "rounding": "nearest minute",
      "repeats": "every year, by the month and the day"
    },
    "sources": [
      {
        "title": "Ministry of Islamic Affairs (Maldives)",
        "url": "https://islamicaffairs.gov.mv/"
      }
    ],
    "spec": "docs/methods.md#maldives-the-ministry-of-islamic-affairs-table"
  },
});

export const places = maldives.places;
