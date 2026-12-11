/**
 * Saudi Arabia — the Umm al-Qura calendar: the places its times are published for, each at the point
 * they are computed at.
 */
import list from '../data/generated/saudiCities.js';
import corrections from '../data/generated/saudiCorrections.js';
import certification from '../data/generated/saudiCertification.js';
import { METHOD_REVISION } from '../methods/revisions.js';
import { registerAuthority } from '../core/registry.js';
import type { Place } from '../core/types.js';

const AUTHORITY = 'saudi' as const;
const TZ = 'Asia/Riyadh';

function buildPlaces(): Place[] {
  return list.map(p => {
    const key = String(p.id);
    return {
      authority: AUTHORITY,
      id: `${AUTHORITY}:${key}`,
      key,
      name: p.name,
      country: 'SA',
      lat: p.lat,
      lon: p.lon,
      tz: TZ,
    };
  });
}

export const saudi = registerAuthority({
  authority: AUTHORITY,
  revision: METHOD_REVISION.saudi,
  places: buildPlaces(),
  corrections,
  certification,
  description: {
    "name": "Saudi Arabia — the Umm al-Qura calendar",
    "method": "The precise apparent sun. Dhuhr at the transit; Fajr at 18.5° and Asr (one shadow length, plain geometry) from the transit on the declination of 21 h UT; sunrise and Maghrib at 0.8333°, the sun at each time’s own moment; a second’s margin (two at sunrise), sunrise rounded down and the rest up; Isha ninety minutes after Maghrib, 120 in Ramadan as the calendar dates it; on listed dates (once or twice a lunar month) every time on the day before’s sun.",
    "countries": [
      "SA"
    ],
    "parameters": {
      "fajrAngle": 18.5,
      "ishaMinutes": 90,
      "ishaMinutesRamadan": 120,
      "sunsetAltitude": -0.8333,
      "asrShadow": 1,
      "asr": "plain geometry on the declination of 21 h UT, from the transit",
      "rounding": "sunrise down, the others up, after a second’s margin (two at sunrise)",
      "sun": "precise apparent sun; iterated at the transit, sunrise and Maghrib"
    },
    "sources": [
      {
        "title": "Umm al-Qura calendar — prayer times",
        "url": "https://www.ummulqura.org.sa/"
      }
    ],
    "spec": "docs/methods.md#saudi-arabia-the-umm-al-qura-calendar"
  },
});

export const places = saudi.places;
