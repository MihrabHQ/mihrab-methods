/**
 * Oman — the Ministry of Endowments and Religious Affairs' times: the places its times are published for, each at the point
 * they are computed at.
 */
import list from '../data/generated/omanPlaces.js';
import corrections from '../data/generated/omanCorrections.js';
import certification from '../data/generated/omanCertification.js';
import { METHOD_REVISION } from '../methods/revisions.js';
import { registerAuthority } from '../core/registry.js';
import type { Place } from '../core/types.js';

const AUTHORITY = 'oman' as const;
const TZ = 'Asia/Muscat';

function buildPlaces(): Place[] {
  return list.map(p => {
    const key = String(p.id);
    return {
      authority: AUTHORITY,
      id: `${AUTHORITY}:${key}`,
      key,
      name: p.name,
      country: 'OM',
      lat: p.lat,
      lon: p.lon,
      tz: TZ,
    };
  });
}

export const oman = registerAuthority({
  authority: AUTHORITY,
  revision: METHOD_REVISION.oman,
  places: buildPlaces(),
  corrections,
  certification,
  description: {
    "name": "Oman — the Ministry of Endowments and Religious Affairs’ times",
    "method": "The Ministry’s own arithmetic, as its app computes it: the sun of the day at 0h UT (one declination and one transit for the day); Fajr and Isha at 18°, sunrise and sunset at 5/6°; Dhuhr, Asr (one shadow length) and Maghrib five minutes after the computed moment; at each place’s point in whole minutes of arc, on UTC+4; each time to the nearest second, then to the minute.",
    "countries": [
      "OM"
    ],
    "parameters": {
      "fajrAngle": 18,
      "ishaAngle": 18,
      "sunriseAltitude": -0.8333,
      "sunsetAltitude": -0.8333,
      "asrShadow": 1,
      "dhuhrMinutes": 5,
      "asrMinutes": 5,
      "maghribMinutes": 5,
      "sun": "low-precision sun of the day at 0h UT",
      "clock": "UTC+4",
      "rounding": "nearest second, then up from 30 seconds"
    },
    "sources": [
      {
        "title": "Ministry of Endowments and Religious Affairs (Oman)",
        "url": "https://www.mara.gov.om/"
      }
    ],
    "spec": "docs/methods.md#oman-the-ministry-of-endowments-and-religious-affairs-times"
  },
});

export const places = oman.places;
