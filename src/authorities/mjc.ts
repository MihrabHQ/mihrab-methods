/**
 * South Africa — the Muslim Judicial Council’s salaah times (Muslim World League): the places its times are published for, each at the point
 * they are computed at.
 */
import list from '../data/generated/mjcPlaces.js';
import corrections from '../data/generated/mjcCorrections.js';
import certification from '../data/generated/mjcCertification.js';
import { METHOD_REVISION } from '../methods/revisions.js';
import { registerAuthority } from '../core/registry.js';
import type { Place } from '../core/types.js';

const AUTHORITY = 'mjc' as const;
const TZ = 'Africa/Johannesburg';

function buildPlaces(): Place[] {
  return list.map(p => {
    const key = String(p.id);
    return {
      authority: AUTHORITY,
      id: `${AUTHORITY}:${key}`,
      key,
      name: p.name,
      country: 'ZA',
      lat: p.lat,
      lon: p.lon,
      tz: TZ,
    };
  });
}

export const mjc = registerAuthority({
  authority: AUTHORITY,
  revision: METHOD_REVISION.mjc,
  places: buildPlaces(),
  corrections,
  certification,
  description: {
    "name": "South Africa — the Muslim Judicial Council’s salaah times (Muslim World League)",
    "method": "The MJC calculates its Cape Town times by the Muslim World League’s convention: Fajr 18° and Isha 17° below the horizon, sunrise and Maghrib with the sun 0.833° below it, Dhuhr at the transit, Asr at one shadow length, the noon shadow by Spencer’s declination for the day of the year, a day on; with the PrayTimes arithmetic (its low-precision sun, one pass from fixed first guesses), on UTC+2, to the nearest minute.",
    "countries": [
      "ZA"
    ],
    "parameters": {
      "convention": "Muslim World League",
      "fajrAngle": 18,
      "ishaAngle": 17,
      "sunriseAltitude": -0.833,
      "asrShadow": 1,
      "sun": "low-precision (PrayTimes), one pass from first guesses of 05:00, 06:00, 12:00 and 18:00 local mean time; Asr’s hour angle at 0h, its noon shadow by Spencer’s series",
      "rounding": "nearest minute"
    },
    "sources": [
      {
        "title": "Muslim Judicial Council — Salaah Times",
        "url": "https://mjc.org.za/salaah-times/"
      }
    ],
    "spec": "docs/methods.md#south-africa-the-muslim-judicial-councils-salaah-times"
  },
});

export const places = mjc.places;
