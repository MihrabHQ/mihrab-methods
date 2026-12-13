/**
 * Austria — IGGÖ (Islamische Glaubensgemeinschaft in Österreich), Diyanet’s tables: the places its times are published for, each at the point
 * they are computed at.
 */
import list from '../data/generated/iggoCities.js';
import corrections from '../data/generated/iggoCorrections.js';
import certification from '../data/generated/iggoCertification.js';
import { METHOD_REVISION } from '../methods/revisions.js';
import { registerAuthority } from '../core/registry.js';
import type { Place } from '../core/types.js';

const AUTHORITY = 'iggo' as const;
const TZ = 'Europe/Vienna';

function buildPlaces(): Place[] {
  return list.map(p => {
    const key = String(p.id);
    return {
      authority: AUTHORITY,
      id: `${AUTHORITY}:${key}`,
      key,
      name: p.name,
      country: 'AT',
      lat: p.lat,
      lon: p.lon,
      tz: TZ,
      ishaDeg: p.ishaDeg,
    };
  });
}

export const iggo = registerAuthority({
  authority: AUTHORITY,
  revision: METHOD_REVISION.iggo,
  places: buildPlaces(),
  corrections,
  certification,
  description: {
    "name": "Austria — IGGÖ (Islamische Glaubensgemeinschaft in Österreich), Diyanet’s tables",
    "method": "IGGÖ’s unified prayer times for its nine cities are Diyanet’s tables: the Congress method as Diyanet computes it (see Sweden and Diyanet), Isha at 16°, each city at the point Diyanet’s program computes it at — Linz at the point of Diyanet’s Leonding, not of its Linz.",
    "countries": [
      "AT"
    ],
    "parameters": {
      "method": "Diyanet’s (the Congress method as Diyanet computes it)",
      "fajrAngle": 18,
      "ishaAngle": 16,
      "sunriseAltitude": -0.833,
      "asrShadow": 1,
      "temkin.sunrise": -7,
      "temkin.dhuhr": 5,
      "temkin.asr": 4,
      "temkin.maghrib": 7,
      "rounding": "to the nearest minute, after the method’s own temkin"
    },
    "sources": [
      {
        "title": "IGGÖ — Einheitliche Gebetszeiten",
        "url": "https://www.derislam.at/service/einheitliche-gebetszeiten/"
      }
    ],
    "spec": "docs/methods.md#austria-iggo-diyanets-tables"
  },
});

export const places = iggo.places;
