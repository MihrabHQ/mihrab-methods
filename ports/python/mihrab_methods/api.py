"""A place and a date in, the day's six times out: the authority's method,
then its correction list — what `timesFor` does in the TypeScript library.

A place is a dict shaped like the library's `Place` (see docs/api.md):
`authority`, `lat`, `lon`, `tz`, and where the list has them `ishaDeg`,
`clock`, `prayerPoints`, `dipDeg`, `dipMaghribDeg`, `fajrMinutes`, `highland`,
`twilightDip`, `afternoon`, `temkin`, `dipDegEarlier`, `dipDegFrom`, `dipDegUntil`.
"""
import datetime
import json
import math
import os
from decimal import ROUND_HALF_UP, Decimal
from zoneinfo import ZoneInfo

from . import methods

PRAYERS = ('fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha')
#: The method revisions this port reproduces. A correction list belongs to one revision.
REVISIONS = {'sweden': 1, 'diyanet': 2, 'morocco': 3, 'algeria': 1, 'indonesia': 2, 'turkiyetakvimi': 2, 'kazakhstan': 1, 'egypt': 1, 'brunei': 1, 'qatar': 3, 'kuwait': 1, 'jordan': 1, 'tatarstan': 2, 'cdum': 1, 'albania': 1, 'bulgaria': 2, 'banuri': 1, 'uae': 1, 'tehran': 1, 'wifaq': 2, 'tunisia': 6, 'saudi': 1, 'norway': 1, 'maldives': 1, 'oman': 1, 'srilanka': 1, 'iggo': 1, 'mjc': 1}

_UTC = datetime.timezone.utc


def _to_fixed(x):
    """A coordinate to three decimals, as JavaScript's toFixed(3) writes it:
    the binary value's exact decimal expansion, ties away from zero."""
    return str(Decimal(float(x) + 0.0).quantize(Decimal('0.001'), rounding=ROUND_HALF_UP))  # + 0.0: -0 is written 0.000


def _tunisia_twilight_dip(place, year):
    """Tunisia's allowance at Fajr and Isha in a year: the earlier one from its first year to its last."""
    if place.get('dipDegEarlier') is not None and place.get('dipDegUntil') is not None and year <= place['dipDegUntil'] and year >= place.get('dipDegFrom', year):
        return place['dipDegEarlier']
    return place.get('dipDeg') or 0


def point_key(lat, lon):
    return '%s,%s' % (_to_fixed(lat), _to_fixed(lon))


class CorrectionList:
    """data/corrections/<authority>.json, indexed: point -> date -> {prayer: minutes}."""

    def __init__(self, source):
        self.source = source
        self._index = {}
        for point, entries in source.get('points', {}).items():
            by_date = self._index.setdefault(point, {})
            for e in entries:
                date, key, step = e.split(' ')
                by_date.setdefault(date, {})[key] = int(step)

    @classmethod
    def load(cls, path):
        with open(path, encoding='utf-8') as f:
            return cls(json.load(f))

    def correction(self, lat, lon, date, repeats_year=None, month_day=False):
        """A table reprinted every year (Bulgaria): outside the list's span, the entry for the same day of the year in repeatsYear.
        `month_day` (the Maldives): the entry for the same month and day in repeatsYear instead."""
        d = date
        lo, hi = self.source.get('from', ''), self.source.get('to', '')
        if repeats_year is not None and month_day and lo and (date < lo or date > hi):
            d = '%04d%s' % (repeats_year, date[4:])
        elif repeats_year is not None and lo and (date < lo or date > hi):
            at = datetime.date.fromisoformat(date)
            d = (at + (datetime.date(repeats_year, 1, 1) - datetime.date(at.year, 1, 1))).isoformat()
        return self._index.get(point_key(lat, lon), {}).get(d)


def clock_offset_at(tz, year, month0, day):
    """Minutes east of UTC that a zone keeps at noon UTC of a date."""
    at = datetime.datetime(year, month0 + 1, 1, 12, tzinfo=_UTC) + datetime.timedelta(days=day - 1)
    return round(at.astimezone(ZoneInfo(tz)).utcoffset().total_seconds() / 60)


def place_clock_at(place, year, month0, day):
    """The clock a place's table prints a date in: its own where it has one, else its zone's."""
    clock = place.get('clock')
    if clock:
        date = '%04d-%02d-%02d' % (year, month0 + 1, day)
        off = clock[0][1]
        for start, o in clock:
            if start <= date:
                off = o
        return off
    return clock_offset_at(place['tz'], year, month0, day)


def _congress(place, year, month0, day, asr_shadow):
    clock = place_clock_at(place, year, month0, day)
    isha_deg = place.get('ishaDeg', methods.CONGRESS_ISHA_DEG)
    pts_by_year = place.get('prayerPoints')
    if pts_by_year:
        years = sorted(int(y) for y in pts_by_year)
        best = years[0]
        for y in years:
            if abs(y - year) < abs(best - year):
                best = y
        pts = pts_by_year[str(best)]
        raw = {k: methods.congress_minutes(pts[i][0], pts[i][1], year, month0, day, asr_shadow, isha_deg, clock)[k]
               for i, k in enumerate(PRAYERS)}
    else:
        raw = methods.congress_minutes(place['lat'], place['lon'], year, month0, day, asr_shadow, isha_deg, clock)
    # the library carries an instant in whole milliseconds, then rounds it to the minute
    return {k: math.floor(math.trunc(v * 60000) / 60000 + 0.5) for k, v in raw.items()}


def minutes_for(place, date, corrections=None, asr_shadow=1):
    """Minutes past 00:00 UT of `date` ('YYYY-MM-DD') for the six times, or None where the method gives none."""
    year, month, day = (int(p) for p in date.split('-'))
    month0 = month - 1
    a = place['authority']
    if a in ('sweden', 'diyanet', 'iggo'):  # IGGÖ's times are Diyanet's tables
        t = _congress(place, year, month0, day, asr_shadow)
    elif a == 'morocco':
        t = methods.morocco_minutes(place['lat'], place['lon'], year, month0, day, place.get('dipDeg'), asr_shadow,
                                    place.get('dipMaghribDeg'))
    elif a == 'algeria':
        t = methods.algeria_minutes(place['lat'], place['lon'], year, month0, day, asr_shadow)
    elif a == 'indonesia':
        t = methods.kemenag_minutes(place['lat'], place['lon'], year, month0, day, bool(place.get('highland')),
                                    bool(place.get('twilightDip')), asr_shadow, place.get('afternoon'))
    elif a == 'kazakhstan':
        t = methods.kazakhstan_minutes(place['lat'], place['lon'], year, month0, day)
    elif a == 'egypt':
        t = methods.egypt_minutes(place['lat'], place['lon'], year, month0, day, asr_shadow)
    elif a == 'brunei':
        t = methods.brunei_minutes(place['lon'], year, month0, day, asr_shadow)
    elif a == 'qatar':
        t = methods.qatar_minutes(place['lat'], place['lon'], year, month0, day, asr_shadow)
    elif a == 'kuwait':
        t = methods.kuwait_minutes(place['lon'], year, month0, day, asr_shadow)
    elif a == 'jordan':
        t = methods.jordan_minutes(place['lat'], place['lon'], year, month0, day, place.get('dipDeg') or 0, asr_shadow,
                                   place.get('dipMaghribDeg'), place.get('fajrMinutes') or 0)
    elif a == 'tatarstan':
        t = methods.tatarstan_minutes(place['lat'], place['lon'], year, month0, day, place.get('dipDeg') or 0)
    elif a == 'cdum':
        t = methods.cdum_minutes(place['lat'], place['lon'], year, month0, day)
    elif a == 'albania':
        t = methods.albania_minutes(place['lon'], year, month0, day, asr_shadow)
    elif a == 'bulgaria':
        t = methods.bulgaria_minutes(place['lon'], year, month0, day, asr_shadow)
    elif a == 'banuri':
        t = methods.banuri_minutes(place['lat'], place['lon'], year, month0, day)
    elif a == 'mjc':
        t = methods.mjc_minutes(place['lat'], place['lon'], year, month0, day, asr_shadow)
    elif a == 'srilanka':
        t = methods.srilanka_minutes(place['lat'], place['lon'], year, month0, day, place.get('prayerMinutes') or [0] * 7, asr_shadow)
    elif a == 'oman':
        t = methods.oman_minutes(place['lat'], place['lon'], year, month0, day, asr_shadow)
    elif a == 'maldives':
        t = methods.maldives_minutes(place['lat'], place['lon'], year, month0, day, place.get('prayerMinutes') or [0] * 6, asr_shadow)
    elif a == 'norway':
        t = methods.norway_minutes(place['lat'], place['lon'], year, month0, day)
    elif a == 'saudi':
        t = methods.saudi_minutes(place['lat'], place['lon'], year, month0, day, asr_shadow)
    elif a == 'tunisia':
        t = methods.tunisia_minutes(place['lat'], place['lon'], year, month0, day, asr_shadow, _tunisia_twilight_dip(place, year), place.get('dipMaghribDeg'))
    elif a == 'wifaq':
        t = methods.wifaq_minutes(place['lat'], place['lon'], year, month0, day)
    elif a == 'tehran':
        t = methods.tehran_minutes(place['lat'], place['lon'], year, month0, day, asr_shadow)
    elif a == 'uae':
        t = methods.uae_minutes(place['lat'], place['lon'], year, month0, day, place.get('dipDeg') or 0, asr_shadow,
                                place.get('dipMaghribDeg'), place.get('fajrMinutes') or 0)
    elif a == 'turkiyetakvimi':
        t = methods.takvim_minutes(place['lat'], place['lon'], year, month0, day, place.get('temkin'), asr_shadow)
    else:
        raise ValueError('unknown authority: %r' % (a,))
    if t is None:
        return None
    repeats = methods.BULGARIA_SUN_YEAR if a == 'bulgaria' else methods.MALDIVES_LIST_YEAR if a == 'maldives' else methods.SRILANKA_LIST_YEAR if a == 'srilanka' else None
    c = corrections.correction(place['lat'], place['lon'], date, repeats, a in ('maldives', 'srilanka')) if corrections else None
    if c:
        for k, step in c.items():
            if not (k == 'asr' and asr_shadow != 1):  # the lists are of the standard Asr only
                t[k] += step
    return t


def printed(minutes, offset_minutes):
    """'HH:MM' of a time on a clock, as a table prints it."""
    m = (minutes + offset_minutes) % 1440
    return '%02d:%02d' % (m // 60, m % 60)


def times_for(place, date, corrections=None, asr_shadow=1):
    """The day as a table prints it: {'clock': minutes east of UTC, 'printed': {...}, 'instants': {...}} or None.

    `corrections` is the authority's CorrectionList; without it the times are the bare method's,
    which is the published table to within the list's few minutes, not on every one.
    """
    t = minutes_for(place, date, corrections, asr_shadow)
    if t is None:
        return None
    year, month, day = (int(p) for p in date.split('-'))
    off = place_clock_at(place, year, month - 1, day)
    start = datetime.datetime(year, month, day, tzinfo=_UTC)
    return {
        'clock': off,
        'printed': {k: printed(t[k], off) for k in PRAYERS},
        'instants': {k: start + datetime.timedelta(minutes=t[k]) for k in PRAYERS},
    }


#: The lists the installed package carries (those of its release); absent in a source checkout.
BUNDLED_CORRECTIONS = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data', 'corrections')


def load_corrections(directory=None):
    """Every list in a directory laid out as the repository's data/corrections;
    with no directory, the lists the installed package carries."""
    if directory is None:
        directory = BUNDLED_CORRECTIONS
    out = {}
    for a in REVISIONS:
        p = os.path.join(directory, a + '.json')
        if os.path.exists(p):
            out[a] = CorrectionList.load(p)
    return out
