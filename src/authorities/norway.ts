/**
 * Norway — Islamsk Råd Norge’s calendar: the places its times are published for, each at the point
 * they are computed at.
 */
import list from '../data/generated/norwayPlaces.js';
import corrections from '../data/generated/norwayCorrections.js';
import certification from '../data/generated/norwayCertification.js';
import { METHOD_REVISION } from '../methods/revisions.js';
import { registerAuthority } from '../core/registry.js';
import type { Place } from '../core/types.js';

const AUTHORITY = 'norway' as const;
const TZ = 'Europe/Oslo';

function buildPlaces(): Place[] {
  return list.map(p => {
    const key = String(p.id);
    return {
      authority: AUTHORITY,
      id: `${AUTHORITY}:${key}`,
      key,
      name: p.name,
      country: 'NO',
      lat: p.lat,
      lon: p.lon,
      tz: TZ,
    };
  });
}

export const norway = registerAuthority({
  authority: AUTHORITY,
  revision: METHOD_REVISION.norway,
  places: buildPlaces(),
  corrections,
  certification,
  description: {
    "name": "Norway — Islamsk Råd Norge’s calendar",
    "method": "NOAA’s sun, every event rounded to its second and cut to its minute. South of 63.5° N: Fajr at 16° while dawn moves no more than five minutes a day and held after that, Isha at the red twilight’s end (15°) until it passes 20:00 UT and on a line to sunset + 45 on 21 June after that. North of it: Fajr and Isha kept within three hours of midnight; Makkah’s intervals from noon through the light nights and the polar night, with straight lines into and out of them.",
    "countries": [
      "NO"
    ],
    "parameters": {
      "fajrAngle": 16,
      "ishaAngle": 15,
      "ishaTwilight": "the end of the red twilight",
      "sunsetAltitude": -0.833,
      "dhuhrMinutes": 5,
      "dhuhrMinutesSummer": 10,
      "dhuhrSummer": "21 March to 20 September",
      "maghribMinutes": 5,
      "asrSouth": "one shadow length while the clock is on summer time, two otherwise",
      "asrNorth": "half-way from noon to sunset",
      "northFromLatitude": 63.5,
      "makkahLatitude": 21.424,
      "makkahTwilightAngle": 18,
      "rounding": "each event to its second, then down to its minute",
      "sun": "NOAA’s; that of 12:00 on Norway’s clock for all but the twilights"
    },
    "sources": [
      { "title": "Bønnetid — Islamsk Råd Norge's prayer times", "url": "https://www.bonnetid.no/" },
      { "title": "Islamsk Råd Norge", "url": "https://www.irn.no/" }
    ],
    "spec": "docs/methods.md#norway-islamsk-råd-norges-calendar"
  },
});

export const places = norway.places;
