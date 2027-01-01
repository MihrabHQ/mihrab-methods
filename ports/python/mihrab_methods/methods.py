"""The methods: Sweden and Diyanet (the Congress method), Morocco, Algeria,
Indonesia, Türkiye Takvimi, Kazakhstan, Egypt, Brunei, Qatar, Kuwait, Jordan, Tatarstan, Russia's Central Muftiate, Albania, Bulgaria, Pakistan's Jamia Banuri Town, the United Arab Emirates, Iran's Institute of Geophysics, the United Kingdom's Wifaqul Ulama and Tunisia's Institut National de la Météorologie. A port of src/methods/*.ts — the TypeScript is the reference,
docs/methods.md says what each does, and test_vectors.py holds this to it.

Every function takes a civil date with the month 0-based, as the TypeScript
does, and gives minutes past 00:00 UT of that date.
"""
import datetime
import math

from .sun import RAD, _wrap360, meeus_apparent_sun, noaa_sun, precise_apparent_sun

_EPOCH = datetime.date(1970, 1, 1)
_J2000_DAYS = (datetime.date(2000, 1, 1) - _EPOCH).days


def day_key(year, month0, day):
    """Whole days since 1970-01-01 of a civil date; a day past the month's end rolls over, as Date.UTC does."""
    return (datetime.date(year, month0 + 1, 1) - _EPOCH).days + day - 1


def _d0(year, month0, day):
    """Days from J2000.0 (noon) of the date's 00:00 UT."""
    return day_key(year, month0, day) - _J2000_DAYS - 0.5


NAN = float('nan')


# ---------------------------------------------------------------- Morocco

MOROCCO_SUNRISE_MARGIN = -1.0
MOROCCO_MAGHRIB_MARGIN = 1.8


def morocco_dip_east(height_m):
    return 0.32 + 0.025 * math.sqrt(max(height_m, 0))


def morocco_dip_west(height_m):
    return 0.37 + 0.021 * math.sqrt(max(height_m, 0))


def _refraction_from_true(h):
    return (1.02 / math.tan((h + 10.3 / (h + 5.11)) * RAD)) / 60


def _refraction_from_apparent(h):
    return (1 / math.tan((h + 7.31 / (h + 4.4)) * RAD)) / 60


def morocco_raw_minutes(lat, lon, year, month0, day, dip_deg=None, asr_shadow=1, dip_maghrib_deg=None):
    if dip_deg is None:
        dip_deg = morocco_dip_east(0)
    if dip_maghrib_deg is None:
        dip_maghrib_deg = dip_deg + (morocco_dip_west(0) - morocco_dip_east(0))
    d0 = _d0(year, month0, day)

    def at(t):
        return meeus_apparent_sun(d0 + t / 1440)

    noon = 720 - 4 * lon
    for _ in range(3):
        noon = 720 - 4 * lon - at(noon)[1]
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)
    T = (d0 + noon / 1440) / 36525
    Ma = (357.52911 + 35999.05029 * T) * RAD
    horizon = -(34 / 60 + 0.26667 / (1.00014 - 0.016708 * math.cos(Ma) - 0.00014 * math.cos(2 * Ma)))

    def event(alt, sign, start):
        t = start
        for _ in range(3):
            dec, eot = at(t)
            c = (math.sin(alt * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
            if not abs(c) <= 1:
                return NAN
            t = 720 - 4 * lon - eot + (sign * 4 * math.acos(c)) / RAD
        return t

    noon_dec = at(noon)[0]
    noon_true = 90 - abs(lat - noon_dec / RAD)
    noon_apparent = noon_true + _refraction_from_true(noon_true)
    asr_apparent = math.atan(1 / (asr_shadow + 1 / math.tan(noon_apparent * RAD))) / RAD
    asr_true = asr_apparent - _refraction_from_apparent(asr_apparent)
    return {
        'fajr': event(-19, -1, noon - 420) - 0.5,
        'sunrise': event(horizon - dip_deg, -1, noon - 360) + MOROCCO_SUNRISE_MARGIN,
        'dhuhr': noon + 5,
        'asr': event(asr_true, 1, noon + 200),
        'maghrib': event(horizon - dip_maghrib_deg, 1, noon + 360) + MOROCCO_MAGHRIB_MARGIN,
        'isha': event(-17, 1, noon + 420),
    }


def morocco_minutes(lat, lon, year, month0, day, dip_deg=None, asr_shadow=1, dip_maghrib_deg=None):
    """On the minute (Fajr down, the rest to the nearest); None where a time does not form."""
    r = morocco_raw_minutes(lat, lon, year, month0, day, dip_deg, asr_shadow, dip_maghrib_deg)
    if any(math.isnan(v) for v in r.values()):
        return None
    return {k: math.floor(v + 0.5) for k, v in r.items()}


# ---------------------------------------------------------------- Algeria

def algeria_raw_minutes(lat, lon, year, month0, day, asr_shadow=1):
    d0 = _d0(year, month0, day)

    def at(t):
        return noaa_sun(d0 + t / 1440)

    noon = 720 - 4 * lon
    for _ in range(3):
        noon = 720 - 4 * lon - at(noon)[1]
    transit = 720 - 4 * lon - at(noon)[1]
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)

    def event(altitude_of, sign, start):
        t = start
        for _ in range(3):
            dec = at(t)[0]
            c = (math.sin(altitude_of(dec) * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
            if not abs(c) <= 1:
                return NAN
            t = transit + (sign * 4 * math.acos(c)) / RAD
        return t

    def asr_altitude(dec):
        # the signed noon shadow is a northern one: south of the equator, its length
        noon_shadow = math.tan((lat - dec / RAD) * RAD)
        return math.atan(1 / (asr_shadow + (noon_shadow if lat >= 0 else abs(noon_shadow)))) / RAD

    return {
        'fajr': event(lambda dec: -18, -1, noon - 420),
        'sunrise': event(lambda dec: -0.833, -1, noon - 360),
        'dhuhr': noon,
        'asr': event(asr_altitude, 1, noon + 200),
        'sunset': event(lambda dec: -0.833, 1, noon + 360),
        'isha': event(lambda dec: -17, 1, noon + 420),
    }


def algeria_minutes(lat, lon, year, month0, day, asr_shadow=1):
    """Rounded up to the minute, Maghrib three minutes after sunset; None where a time does not form."""
    r = algeria_raw_minutes(lat, lon, year, month0, day, asr_shadow)
    if any(math.isnan(v) for v in r.values()):
        return None
    up = lambda m: math.ceil(m - 1e-9)
    return {'fajr': up(r['fajr']), 'sunrise': up(r['sunrise']), 'dhuhr': up(r['dhuhr']), 'asr': up(r['asr']),
            'maghrib': up(r['sunset'] + 3), 'isha': up(r['isha'])}


# ---------------------------------------------------------------- Indonesia

_KEMENAG_MARGIN = {'fajr': 2, 'sunrise': -3, 'dhuhr': 3, 'asr': 2, 'maghrib': 2, 'isha': 2}


def kemenag_raw_minutes(lat, lon, year, month0, day, highland=False, twilight_dip=False, asr_shadow=1):
    d0 = _d0(year, month0, day)

    def at(t):  # the ministry's program takes Universal Time for the ephemeris' time: no ΔT
        return precise_apparent_sun(d0 + t / 1440, 0)

    noon = 720 - 4 * lon
    for _ in range(3):
        noon = 720 - 4 * lon - at(noon)[1]
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)

    def hour_angle(alt, dec):
        c = (math.sin(alt * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
        return (4 * math.acos(c)) / RAD if abs(c) <= 1 else NAN

    def event(alt, sign, start):
        t = start
        for _ in range(3):
            dec, eot = at(t)
            t = 720 - 4 * lon - eot + sign * hour_angle(alt, dec)
            if not math.isfinite(t):
                return NAN
        return t

    twilight = 1 if twilight_dip else 0
    horizon = -2 if highland else -1
    shadow_dec = at(0)[0]
    asr_alt = math.atan(1 / (asr_shadow + math.tan(abs(lat * RAD - shadow_dec)))) / RAD
    asr = noon + 200
    for _ in range(4):
        dec, eot = at(asr)
        asr = 720 - 4 * lon - eot + hour_angle(asr_alt, dec)
    m = _KEMENAG_MARGIN
    return {
        'fajr': event(-20 - twilight, -1, noon - 420) + m['fajr'],
        'sunrise': event(horizon, -1, noon - 360) + m['sunrise'],
        'dhuhr': noon + m['dhuhr'],
        'asr': asr + m['asr'],
        'maghrib': event(horizon, 1, noon + 360) + m['maghrib'],
        'isha': event(-18 - twilight, 1, noon + 420) + m['isha'],
    }


def kemenag_minutes(lat, lon, year, month0, day, highland=False, twilight_dip=False, asr_shadow=1, afternoon=None):
    r = kemenag_raw_minutes(lat, lon, year, month0, day, highland, twilight_dip, asr_shadow)
    if afternoon:
        pm = kemenag_raw_minutes(afternoon[0], afternoon[1], year, month0, day, highland, twilight_dip, asr_shadow)
        for k in ('asr', 'maghrib', 'isha'):
            r[k] = pm[k]
    if not all(math.isfinite(v) for v in r.values()):
        return None
    return {k: math.ceil(v - 1e-9) for k, v in r.items()}


# ---------------------------------------------------------------- Türkiye Takvimi

_SOLSTICE_DECLINATION = 23.38
_HORIZON_MARGIN = 2
_HOLD_SEARCH_DAYS = 200


def takvim_temkin(lat, height_m=250):
    """The calendar's temkin by its formula, minutes; a listed place carries its own."""
    phi = min(abs(lat), 62) * RAD
    dec = _SOLSTICE_DECLINATION * RAD
    depth = 0.8416 + 0.03924 * math.sqrt(max(0, height_m))

    def hour_angle(alt):
        return math.acos(max(-1, min(1, (math.sin(alt * RAD) - math.sin(phi) * math.sin(dec)) / (math.cos(phi) * math.cos(dec)))))

    return ((hour_angle(-depth) - hour_angle(0)) / RAD) * 4


class _TakvimEvents:
    """The sun's events of a day at a point, minutes past the day's 00:00 UT; NaN where one does not happen."""

    def __init__(self, lat, lon, key):
        self.lat, self.lon = lat, lon
        self.d0 = key - _J2000_DAYS - 0.5
        noon = 720 - 4 * lon
        for _ in range(3):
            noon = 720 - 4 * lon - self._at(noon)[1]
        self.noon = noon
        self.noon_dec = self._at(noon)[0]
        self.sp, self.cp = math.sin(lat * RAD), math.cos(lat * RAD)

    def _at(self, t):
        return precise_apparent_sun(self.d0 + t / 1440)

    def event(self, alt, sign, start):
        t = start
        for _ in range(3):
            dec, eot = self._at(t)
            c = (math.sin(alt * RAD) - self.sp * math.sin(dec)) / (self.cp * math.cos(dec))
            if not abs(c) <= 1:
                return NAN
            t = 720 - 4 * self.lon - eot + (sign * 4 * math.acos(c)) / RAD
        return t

    def asr(self, shadow):
        alt = math.atan(1 / (shadow + math.tan(abs(self.lat * RAD - self.noon_dec)))) / RAD
        return self.event(alt, 1, self.noon + 200)


def _takvim_reaches19(lat, lon, key):
    d0 = key - _J2000_DAYS - 0.5

    def lowest(d):
        return abs(lat + precise_apparent_sun(d)[0] / RAD) - 90

    return min(lowest(d0 - lon / 360), lowest(d0 + 0.5)) <= -19


def takvim_held_night(lat, lon, key):
    """The day whose night times stand for this one: itself, or the last before it whose night reached 19°."""
    for i in range(_HOLD_SEARCH_DAYS + 1):
        if _takvim_reaches19(lat, lon, key - i):
            return key - i
    return key


# How many years back each published year of the calendar takes its sun from
# (src/methods/turkiyeTakvimi.ts, WHICH YEAR'S SUN): 2027's is 2026's sun on
# 2027's dates. A year not yet read follows the latest one read.
TAKVIM_SUN_YEARS_BACK = {2026: 0, 2027: 1}
_TAKVIM_LATEST_READ = max(TAKVIM_SUN_YEARS_BACK)


def takvim_year_of(year, month0, day):
    """The calendar's year a date is printed in (31 December is the next year's, once it is out)."""
    unpublished = _TAKVIM_LATEST_READ + 1
    if month0 == 11 and day == 31:
        return year if year + 1 == unpublished else year + 1
    if month0 == 0 and day <= 2 and year == unpublished:
        return year - 1
    return year


def takvim_sun_day(year, month0, day):
    """The day whose sun the calendar computes the date with."""
    cal = takvim_year_of(year, month0, day)
    back = TAKVIM_SUN_YEARS_BACK.get(cal, TAKVIM_SUN_YEARS_BACK[_TAKVIM_LATEST_READ] if cal > _TAKVIM_LATEST_READ else 0)
    return day_key(year - back, month0, day)


def takvim_raw_minutes(lat, lon, year, month0, day, temkin=None, asr_shadow=1):
    """The calendar's times before rounding: the six the library gives, and 'imsak'."""
    if temkin is None:
        temkin = takvim_temkin(lat)
    key = takvim_sun_day(year, month0, day)
    today = _TakvimEvents(lat, lon, key)
    night = takvim_held_night(lat, lon, key)
    night_sun = today if night == key else _TakvimEvents(lat, lon, night)
    isha_night = takvim_held_night(lat, lon, key + 1)
    isha_day = key if isha_night == key + 1 else isha_night - 1
    isha_sun = today if isha_day == key else _TakvimEvents(lat, lon, isha_day)
    return {
        'imsak': night_sun.event(-19, -1, night_sun.noon - 420) - temkin,
        'fajr': night_sun.event(-18, -1, night_sun.noon - 420),
        'sunrise': today.event(0, -1, today.noon - 360) - temkin - _HORIZON_MARGIN,
        'dhuhr': today.noon + temkin,
        'asr': today.asr(asr_shadow) + temkin,
        'maghrib': today.event(0, 1, today.noon + 360) + temkin + _HORIZON_MARGIN,
        'isha': isha_sun.event(-17, 1, isha_sun.noon + 420) + temkin,
    }


def takvim_minutes(lat, lon, year, month0, day, temkin=None, asr_shadow=1):
    """Rounded up to the minute; Fajr is the calendar's Sabâh. None where a time does not form."""
    r = takvim_raw_minutes(lat, lon, year, month0, day, temkin, asr_shadow)
    del r['imsak']
    if not all(math.isfinite(v) for v in r.values()):
        return None
    return {k: math.ceil(v - 1e-9) for k, v in r.items()}


# ---------------------------------------------------------------- Kazakhstan

def _kz_fix(a, b):
    return a - b * math.floor(a / b)


def _kz_julian(year, month, day):
    if month <= 2:
        year -= 1
        month += 12
    a = math.floor(year / 100)
    b = 2 - a + math.floor(a / 4)
    return math.floor(365.25 * (year + 4716)) + math.floor(30.6001 * (month + 1)) + day + b - 1524.5


def _kz_sun(jd):
    """The method's sun: declination (degrees), equation of time (hours)."""
    D = jd - 2451545.0
    g = _kz_fix(357.529 + 0.98560028 * D, 360)
    q = _kz_fix(280.459 + 0.98564736 * D, 360)
    L = _kz_fix(q + 1.915 * math.sin(g * RAD) + 0.02 * math.sin(2 * g * RAD), 360)
    e = 23.439 - 0.00000036 * D
    ra = math.atan2(math.cos(e * RAD) * math.sin(L * RAD), math.cos(L * RAD)) / RAD / 15
    return math.asin(math.sin(e * RAD) * math.sin(L * RAD)) / RAD, q / 15 - _kz_fix(ra, 24)


def kazakhstan_margin_on(lat, lon, year, month0, day):
    """The margin the Administration prints a place's day with: Alatau has the north's five minutes from 4 August to 31 December 2027."""
    if abs(lat - 43.681261) < 1e-4 and abs(lon - 77.116046) < 1e-4 and (2027, 7, 4) <= (year, month0, day) <= (2027, 11, 31):
        return 5
    return kazakhstan_margin(lat)


def kazakhstan_margin(lat):
    return 5 if lat >= 48 else 3


def kazakhstan_raw_minutes(lat, lon, year, month0, day):
    """Before rounding; 'sunset' is the one the method prints beside Maghrib."""
    jd = _kz_julian(year, month0 + 1, day) - lon / 360

    def midday(t):
        return _kz_fix(12 - _kz_sun(jd + t)[1], 24)

    def at(angle, t, before):
        decl = _kz_sun(jd + t)[0]
        x = (-math.sin(angle * RAD) - math.sin(decl * RAD) * math.sin(lat * RAD)) / (math.cos(decl * RAD) * math.cos(lat * RAD))
        if not abs(x) <= 1:
            return NAN
        h = math.acos(x) / RAD / 15
        return midday(t) + (-h if before else h)

    def asr_angle(t):
        return -math.atan(1 / (2 + math.tan(abs(lat - _kz_sun(jd + t)[0]) * RAD))) / RAD

    fajr = at(15, 5 / 24, True)
    sunrise = at(0.833, 6 / 24, True)
    dhuhr = midday(12 / 24)
    asr = at(asr_angle(13 / 24), 13 / 24, False)
    sunset = at(0.833, 18 / 24, False)
    isha = at(15, 18 / 24, False)
    portion = (15 / 60) * _kz_fix(sunrise - sunset, 24)
    if not math.isfinite(fajr) or _kz_fix(sunrise - fajr, 24) > portion:
        fajr = sunrise - portion
    if not math.isfinite(isha) or _kz_fix(isha - sunset, 24) > portion:
        isha = sunset + portion
    margin = kazakhstan_margin_on(lat, lon, year, month0, day)

    def ut(h):
        return (h - lon / 15) * 60

    return {'fajr': ut(fajr), 'sunrise': ut(sunrise) - margin, 'dhuhr': ut(dhuhr) + margin, 'asr': ut(asr) + margin,
            'sunset': ut(sunset), 'maghrib': ut(sunset) + margin, 'isha': ut(isha)}


def kazakhstan_minutes(lat, lon, year, month0, day):
    """Rounded to the nearest minute; Asr is the Hanafi one the table carries. None where a time does not form."""
    r = kazakhstan_raw_minutes(lat, lon, year, month0, day)
    del r['sunset']
    if not all(math.isfinite(v) for v in r.values()):
        return None
    return {k: math.floor(v + 0.5) for k, v in r.items()}


# ---------------------------------------------------------------- Egypt

EGYPT_FAJR = 19.5
EGYPT_ISHA = 17.5
EGYPT_HORIZON = 0.845


def egypt_raw_minutes(lat, lon, year, month0, day, asr_shadow=1):
    """Before rounding: Meeus's sun at each time's own moment; Asr's noon shadow from the declination of local noon."""
    d0 = _d0(year, month0, day)

    def at(t):
        return meeus_apparent_sun(d0 + t / 1440)

    noon = 720 - 4 * lon
    for _ in range(3):
        noon = 720 - 4 * lon - at(noon)[1]
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)
    asr_altitude = math.atan(1 / (asr_shadow + math.tan(abs(lat * RAD - at(noon)[0])))) / RAD

    def event(altitude, sign, start):
        t = noon + start
        for _ in range(4):
            dec, eot = at(t)
            c = (math.sin(altitude * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
            if not abs(c) <= 1:
                return NAN
            t = 720 - 4 * lon - eot + (sign * 4 * math.acos(c)) / RAD
        return t

    return {
        'fajr': event(-EGYPT_FAJR, -1, -420),
        'sunrise': event(-EGYPT_HORIZON, -1, -360),
        'dhuhr': noon,
        'asr': event(asr_altitude, 1, 200),
        'maghrib': event(-EGYPT_HORIZON, 1, 360),
        'isha': event(-EGYPT_ISHA, 1, 420),
    }


def egypt_minutes(lat, lon, year, month0, day, asr_shadow=1):
    """Rounded to the nearest minute. None where a time does not form."""
    r = egypt_raw_minutes(lat, lon, year, month0, day, asr_shadow)
    if not all(math.isfinite(v) for v in r.values()):
        return None
    return {k: math.floor(v + 0.5) for k, v in r.items()}


# ---------------------------------------------------------------- Brunei

BRUNEI_LAT = 4.892
BRUNEI_LON = 114.9355
BRUNEI_DHUHR_AFTER_TRANSIT = 1.06


def brunei_district_minutes(lon):
    """The whole minutes a district adds to the capital's table: those its longitude lies west of the capital's."""
    return max(0, math.floor((BRUNEI_LON - lon) * 4 + 0.5))


def brunei_raw_minutes(lon, year, month0, day, asr_shadow=1):
    """Before rounding: the capital's table from Meeus's sun at 0h UT of the date, plus the district's minutes."""
    dec, eot = meeus_apparent_sun(_d0(year, month0, day))
    add = brunei_district_minutes(lon)
    transit = 720 - 4 * BRUNEI_LON - eot
    sp, cp = math.sin(BRUNEI_LAT * RAD), math.cos(BRUNEI_LAT * RAD)

    def event(altitude, sign):
        c = (math.sin(altitude * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
        return transit + (sign * 4 * math.acos(c)) / RAD

    asr_altitude = math.atan(1 / (asr_shadow + math.tan(abs(BRUNEI_LAT * RAD - dec)))) / RAD
    return {
        'fajr': event(-20, -1) + add,
        'sunrise': event(-0.833, -1) + add,
        'dhuhr': transit + BRUNEI_DHUHR_AFTER_TRANSIT + add,
        'asr': event(asr_altitude, 1) + add,
        'maghrib': event(-0.833, 1) + add,
        'isha': event(-18, 1) + add,
    }


def brunei_minutes(lon, year, month0, day, asr_shadow=1):
    """Rounded to the nearest minute."""
    return {k: math.floor(v + 0.5) for k, v in brunei_raw_minutes(lon, year, month0, day, asr_shadow).items()}


# ---------------------------------------------------------------- Qatar

QATAR_FAJR = 18
QATAR_HORIZON = 0.8333
QATAR_MARGIN = {'fajr': -1, 'sunrise': 0, 'dhuhr': 1, 'asr': 1, 'maghrib': 2}
QATAR_ISHA_AFTER_MAGHRIB = 90
# The year whose sun the kept table is computed with, and how far into its date (days).
QATAR_SUN_YEAR = 2009
QATAR_SUN_AT = -0.28
# 1 Muharram 1448: Dhuhr and Asr carry their minute from here.
QATAR_NEW_TIMES_FROM = (2026, 5, 16)
# Ramadan as the House's calendar dates it (month 0-based), first and last day: Maghrib a minute later.
QATAR_RAMADAN = (((2025, 2, 1), (2025, 2, 29)), ((2026, 1, 18), (2026, 2, 19)), ((2027, 1, 8), (2027, 2, 8)), ((2028, 0, 28), (2028, 1, 25)))
# Maghrib a minute later on these days every year (month 0-based, day; first and last): the kept table's own.
QATAR_KEPT_MAGHRIB = (((8, 13), (8, 16)), ((8, 25), (8, 27)))


def qatar_raw_minutes(lat, lon, year, month0, day, asr_shadow=1):
    """Before rounding: the kept table: Meeus's sun of the same month and day of 2009, 6.7 hours before the date begins, at each time's own moment; Asr from noon's declination; margins -1, 0, +1, +1, +2 (Dhuhr and Asr from 16 June 2026; Maghrib a minute more in the House's Ramadan and on the September days the table carries by hand); Isha ninety minutes on the rounded Maghrib."""
    d0 = _d0(QATAR_SUN_YEAR, month0, day) + QATAR_SUN_AT
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)
    t = 720 - 4 * lon
    noon_dec = 0.0
    for _ in range(4):
        noon_dec, eot = meeus_apparent_sun(d0 + t / 1440)
        t = 720 - 4 * lon - eot

    def event(altitude, sign, asr=False):
        t = 720 - 4 * lon
        for _ in range(4):
            dec, eot = meeus_apparent_sun(d0 + t / 1440)
            transit = 720 - 4 * lon - eot
            if sign == 0:
                t = transit
                continue
            a = math.atan(1 / (asr_shadow + math.tan(abs(lat * RAD - noon_dec)))) / RAD if asr else altitude
            c = (math.sin(a * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
            if not abs(c) <= 1:
                return NAN
            t = transit + (sign * 4 * math.acos(c)) / RAD
        return t

    key = day_key(year, month0, day)
    late = 1 if key >= day_key(*QATAR_NEW_TIMES_FROM) else 0
    ramadan = 1 if any(day_key(*a) <= key <= day_key(*b) for a, b in QATAR_RAMADAN) else 0
    kept = 1 if any(a <= (month0, day) <= b for a, b in QATAR_KEPT_MAGHRIB) else 0
    maghrib = event(-QATAR_HORIZON, 1) + QATAR_MARGIN['maghrib'] + ramadan + kept
    return {
        'fajr': event(-QATAR_FAJR, -1) + QATAR_MARGIN['fajr'],
        'sunrise': event(-QATAR_HORIZON, -1) + QATAR_MARGIN['sunrise'],
        'dhuhr': event(0, 0) + QATAR_MARGIN['dhuhr'] * late,
        'asr': event(0, 1, True) + QATAR_MARGIN['asr'] * late,
        'maghrib': maghrib,
        'isha': math.floor(maghrib + 0.5) + QATAR_ISHA_AFTER_MAGHRIB if math.isfinite(maghrib) else NAN,
    }


def qatar_minutes(lat, lon, year, month0, day, asr_shadow=1):
    """Rounded to the nearest minute. None where a time does not form."""
    r = qatar_raw_minutes(lat, lon, year, month0, day, asr_shadow)
    if not all(math.isfinite(v) for v in r.values()):
        return None
    return {k: math.floor(v + 0.5) for k, v in r.items()}


# ---------------------------------------------------------------- Kuwait

KUWAIT_LAT = 29.33
KUWAIT_LON = 48.005
KUWAIT_TABLE_YEAR = 1978


def kuwait_area_minutes(lon):
    """The whole minutes an area adds to the city's table (west later, east earlier)."""
    return math.floor((KUWAIT_LON - lon) * 4 + 0.5)


def kuwait_raw_minutes(lon, year, month0, day, asr_shadow=1):
    """Before rounding: Kuwait City's table — the day of 1978, whatever the year — plus the area's minutes."""
    d0 = _d0(KUWAIT_TABLE_YEAR, month0, 28 if month0 == 1 and day == 29 else day)
    add = kuwait_area_minutes(lon)

    def at(t):
        return meeus_apparent_sun(d0 + t / 1440)

    noon = 720 - 4 * KUWAIT_LON
    for _ in range(3):
        noon = 720 - 4 * KUWAIT_LON - at(noon)[1]
    sp, cp = math.sin(KUWAIT_LAT * RAD), math.cos(KUWAIT_LAT * RAD)
    asr_altitude = math.atan(1 / (asr_shadow + math.tan(abs(KUWAIT_LAT * RAD - at(noon)[0])))) / RAD

    def event(altitude, sign, start):
        t = noon + start
        for _ in range(4):
            dec, eot = at(t)
            c = (math.sin(altitude * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
            t = 720 - 4 * KUWAIT_LON - eot + (sign * 4 * math.acos(c)) / RAD
        return t

    return {
        'fajr': event(-18, -1, -420) + add,
        'sunrise': event(-0.8333, -1, -360) + add,
        'dhuhr': noon + add,
        'asr': event(asr_altitude, 1, 200) + 0.15 + add,
        'maghrib': event(-0.8333, 1, 360) + add,
        'isha': event(-17.5, 1, 420) + add,
    }


def kuwait_minutes(lon, year, month0, day, asr_shadow=1):
    """Rounded to the nearest minute."""
    return {k: math.floor(v + 0.5) for k, v in kuwait_raw_minutes(lon, year, month0, day, asr_shadow).items()}


# ---------------------------------------------------------------- Jordan


def jordan_raw_minutes(lat, lon, year, month0, day, dip_deg=0, asr_shadow=1, dip_maghrib_deg=None, fajr_minutes=0):
    """Before rounding: Morocco's kind of program with Jordan's figures — 18° and 18°, the zone's horizon allowances, its Fajr margin."""
    if dip_maghrib_deg is None:
        dip_maghrib_deg = dip_deg
    d0 = _d0(year, month0, day)

    def at(t):
        return meeus_apparent_sun(d0 + t / 1440)

    noon = 720 - 4 * lon
    for _ in range(3):
        noon = 720 - 4 * lon - at(noon)[1]
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)
    T = (d0 + noon / 1440) / 36525
    Ma = (357.52911 + 35999.05029 * T) * RAD
    horizon = -(34 / 60 + 0.26667 / (1.00014 - 0.016708 * math.cos(Ma) - 0.00014 * math.cos(2 * Ma)))

    def event(alt, sign, start):
        t = start
        for _ in range(3):
            dec, eot = at(t)
            c = (math.sin(alt * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
            if not abs(c) <= 1:
                return NAN
            t = 720 - 4 * lon - eot + (sign * 4 * math.acos(c)) / RAD
        return t

    noon_true = 90 - abs(lat - at(noon)[0] / RAD)
    noon_apparent = noon_true + _refraction_from_true(noon_true)
    asr_apparent = math.atan(1 / (asr_shadow + 1 / math.tan(noon_apparent * RAD))) / RAD
    asr_true = asr_apparent - _refraction_from_apparent(asr_apparent)
    return {
        'fajr': event(-18, -1, noon - 420) + fajr_minutes,
        'sunrise': event(horizon - dip_deg, -1, noon - 360),
        'dhuhr': noon,
        'asr': event(asr_true, 1, noon + 200),
        'maghrib': event(horizon - dip_maghrib_deg, 1, noon + 360),
        'isha': event(-18, 1, noon + 420),
    }


def jordan_minutes(lat, lon, year, month0, day, dip_deg=0, asr_shadow=1, dip_maghrib_deg=None, fajr_minutes=0):
    """Rounded to the nearest minute. None where a time does not form."""
    r = jordan_raw_minutes(lat, lon, year, month0, day, dip_deg, asr_shadow, dip_maghrib_deg, fajr_minutes)
    if not all(math.isfinite(v) for v in r.values()):
        return None
    return {k: math.floor(v + 0.5) for k, v in r.items()}


# ---------------------------------------------------------------- Tatarstan


def tatarstan_minutes(lat, lon, year, month0, day, dip_deg=0):
    """As printed, whole minutes: the dawn at 18° rounded down, the rest rounded up, Asr at two shadows on the apparent sun, Isha at 15°; where the 18° twilight does not form — the sun's altitude at the lower transit after (Isha) or before (the dawn) this noon, with that moment's declination (revision 2) — the dawn 121 minutes before sunrise and Isha 90 after Maghrib. None where a time does not form."""
    d0 = _d0(year, month0, day)

    def at(t):
        return meeus_apparent_sun(d0 + t / 1440)

    noon = 720 - 4 * lon
    for _ in range(3):
        noon = 720 - 4 * lon - at(noon)[1]
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)

    def event(alt, sign):
        t = noon + sign * 300
        forms = True
        for _ in range(6):
            dec, eot = at(t)
            c = (math.sin(alt * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
            forms = abs(c) <= 1
            t = 720 - 4 * lon - eot + (sign * 4 * math.acos(max(-1.0, min(1.0, c)))) / RAD
        return t if forms else NAN

    def clamped(alt, sign):
        t = noon + sign * 300
        for _ in range(6):
            dec, eot = at(t)
            c = (math.sin(alt * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
            t = 720 - 4 * lon - eot + (sign * 4 * math.acos(max(-1.0, min(1.0, c)))) / RAD
        return t

    def reaches(depression, sign):
        dec = at(noon + sign * 720)[0]
        return sp * math.sin(dec) - cp * math.cos(dec) <= math.sin(-depression * RAD)

    noon_true = 90 - abs(lat - at(noon)[0] / RAD)
    noon_apparent = noon_true + _refraction_from_true(noon_true)
    asr_apparent = math.atan(1 / (2 + 1 / math.tan(noon_apparent * RAD))) / RAD
    asr = event(asr_apparent - _refraction_from_apparent(asr_apparent), 1)
    rise, sset = event(-(0.8333 + dip_deg), -1), event(-(0.8333 + dip_deg), 1)
    if not (math.isfinite(rise) and math.isfinite(sset) and math.isfinite(asr)):
        return None
    sunrise, maghrib = math.ceil(rise), math.ceil(sset)
    dawn_forms, dusk_forms = reaches(18, -1), reaches(18, 1)
    return {
        'fajr': math.floor(clamped(-18, -1)) if dawn_forms else sunrise - 121,
        'sunrise': sunrise,
        'dhuhr': math.ceil(noon),
        'asr': math.ceil(asr),
        'maghrib': maghrib,
        'isha': math.ceil(event(-15, 1)) if dusk_forms else maghrib + 90,
    }


# ---------------------------------------------------------------- Russia: the Central Muftiate


def _cdum_printed(lat, lon, year, month0, day):
    """The six with margin and rounding, whole minutes; NAN where the sun does not reach a time's altitude."""
    jd = _kz_julian(year, month0 + 1, day) - lon / 360

    def midday(t):
        return _kz_fix(12 - _kz_sun(jd + t)[1], 24)

    def at(angle, t, before):
        decl = _kz_sun(jd + t)[0]
        x = (-math.sin(angle * RAD) - math.sin(decl * RAD) * math.sin(lat * RAD)) / (math.cos(decl * RAD) * math.cos(lat * RAD))
        if not abs(x) <= 1:
            return NAN
        h = math.acos(x) / RAD / 15
        return midday(t) + (-h if before else h)

    asr_angle = -math.atan(1 / (2 + math.tan(abs(lat - _kz_sun(jd + 13 / 24)[0]) * RAD))) / RAD

    def minute(h, margin):
        return math.floor((h - lon / 15) * 60 + margin + 0.5) if math.isfinite(h) else NAN

    return [minute(at(18, 5 / 24, True), -2), minute(at(0.833, 6 / 24, True), -2), minute(midday(12 / 24), 2),
            minute(at(asr_angle, 13 / 24, False), 2), minute(at(0.833, 18 / 24, False), 2), minute(at(17, 18 / 24, False), 2)]


def cdum_minutes(lat, lon, year, month0, day):
    """As printed, whole minutes: Kazakhstan's sun and arithmetic, Fajr at 18° and Isha at 17°, Asr at two shadows, 2 minutes' margin on every time and the nearest minute; where the twilight does not form, the 45th parallel's share of the night, on the printed minutes, cut to the minute. None where the sun does not rise or set."""
    p = _cdum_printed(lat, lon, year, month0, day)
    if not all(math.isfinite(v) for v in p[1:5]):
        return None
    fajr, isha = p[0], p[5]
    if not (math.isfinite(fajr) and math.isfinite(isha)):
        r = _cdum_printed(45, lon, year, month0, day)
        night, there = 1440 - (p[4] - p[1]), 1440 - (r[4] - r[1])
        if not math.isfinite(fajr):
            fajr = p[1] - math.ceil((r[1] - r[0]) * night / there)
        if not math.isfinite(isha):
            isha = p[4] + math.floor((r[5] - r[4]) * night / there)
    return {'fajr': fajr, 'sunrise': p[1], 'dhuhr': p[2], 'asr': p[3], 'maghrib': p[4], 'isha': isha}


# ---------------------------------------------------------------- Albania and Bulgaria: a reference town's table

# lat, lon of the town the table is computed at; when the day's sun is taken (days after 0h UT of the date);
# the margins on Fajr, sunrise, Dhuhr, Asr, Maghrib, Isha
ALBANIA_TABLE = (41.3333, 19.8167, 0.0, (0, -7, 5, 4, 7, 0))
BULGARIA_TABLE = (42.708, 23.3219, -13 / 24, (-1, -7, 5, 4, 7, 0))


def town_minutes(table, lon):
    """The whole minutes a town adds to the reference town's table (west later, east earlier)."""
    return math.floor((table[1] - lon) * 4 + 0.5)


def town_table_raw_minutes(table, lon, year, month0, day, asr_shadow=1):
    """Before rounding: the reference town's table — the sun taken once for the whole day — plus the town's minutes."""
    lat, lon0, sun_at, margins = table
    dec, eot = meeus_apparent_sun(_d0(year, month0, day) + sun_at)
    add = town_minutes(table, lon)
    noon = 720 - 4 * lon0 - eot
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)

    def event(altitude, sign):
        c = (math.sin(altitude * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
        return noon + (sign * 4 * math.acos(c)) / RAD

    asr_altitude = math.atan(1 / (asr_shadow + math.tan(abs(lat * RAD - dec)))) / RAD
    return {
        'fajr': event(-18, -1) + margins[0] + add,
        'sunrise': event(-0.8333, -1) + margins[1] + add,
        'dhuhr': noon + margins[2] + add,
        'asr': event(asr_altitude, 1) + margins[3] + add,
        'maghrib': event(-0.8333, 1) + margins[4] + add,
        'isha': event(-17, 1) + margins[5] + add,
    }


def albania_minutes(lon, year, month0, day, asr_shadow=1):
    """Tirana's table, the sun taken at 0h UT of the date; rounded to the nearest minute."""
    return {k: math.floor(v + 0.5) for k, v in town_table_raw_minutes(ALBANIA_TABLE, lon, year, month0, day, asr_shadow).items()}


# The table is made once and reprinted every year: the sun is always this year's, on the same day of the year.
BULGARIA_SUN_YEAR = 2026


def bulgaria_table_for(year):
    """Sofia's table for a date of this year: the sun of the same day of the year in BULGARIA_SUN_YEAR."""
    lat, lon0, sun_at, margins = BULGARIA_TABLE
    return (lat, lon0, sun_at + day_key(BULGARIA_SUN_YEAR, 0, 1) - day_key(year, 0, 1), margins)


def bulgaria_minutes(lon, year, month0, day, asr_shadow=1):
    """Sofia's reprinted table, the sun taken at 11h UT of the day before (of BULGARIA_SUN_YEAR); rounded to the nearest minute."""
    return {k: math.floor(v + 0.5) for k, v in town_table_raw_minutes(bulgaria_table_for(year), lon, year, month0, day, asr_shadow).items()}


# ---------------------------------------------------------------- Pakistan: Jamia Banuri Town


def banuri_minutes(lat, lon, year, month0, day, asr_shadow=2):
    """As printed, whole minutes: Kazakhstan's sun and arithmetic, Fajr and Isha at 18°, the zenith as Dhuhr, Asr at two shadows (one where asked), no margins, the nearest minute. None where a time does not form."""
    jd = _kz_julian(year, month0 + 1, day) - lon / 360

    def midday(t):
        return _kz_fix(12 - _kz_sun(jd + t)[1], 24)

    def at(angle, t, before):
        decl = _kz_sun(jd + t)[0]
        x = (-math.sin(angle * RAD) - math.sin(decl * RAD) * math.sin(lat * RAD)) / (math.cos(decl * RAD) * math.cos(lat * RAD))
        if not abs(x) <= 1:
            return NAN
        h = math.acos(x) / RAD / 15
        return midday(t) + (-h if before else h)

    asr_angle = -math.atan(1 / (asr_shadow + math.tan(abs(lat - _kz_sun(jd + 13 / 24)[0]) * RAD))) / RAD
    hours = [at(18, 5 / 24, True), at(0.833, 6 / 24, True), midday(12 / 24), at(asr_angle, 13 / 24, False), at(0.833, 18 / 24, False), at(18, 18 / 24, False)]
    if not all(math.isfinite(h) for h in hours):
        return None
    p = [math.floor((h - lon / 15) * 60 + 0.5) for h in hours]
    return {'fajr': p[0], 'sunrise': p[1], 'dhuhr': p[2], 'asr': p[3], 'maghrib': p[4], 'isha': p[5]}


# ---------------------------------------------------------------- United Arab Emirates


def uae_raw_minutes(lat, lon, year, month0, day, dip_deg=0, asr_shadow=1, dip_maghrib_deg=None, morning_minutes=0):
    """Before rounding: Jordan's kind of program with the Emirates' figures — 18° and 18°, the zone's horizon allowances, its morning margin on Fajr and sunrise, Dhuhr two minutes after the transit, the noon shadow taken at Dhuhr."""
    if dip_maghrib_deg is None:
        dip_maghrib_deg = dip_deg
    d0 = _d0(year, month0, day)

    def at(t):
        return meeus_apparent_sun(d0 + t / 1440)

    noon = 720 - 4 * lon
    for _ in range(3):
        noon = 720 - 4 * lon - at(noon)[1]
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)
    T = (d0 + noon / 1440) / 36525
    Ma = (357.52911 + 35999.05029 * T) * RAD
    horizon = -(34 / 60 + 0.26667 / (1.00014 - 0.016708 * math.cos(Ma) - 0.00014 * math.cos(2 * Ma)))

    def event(alt, sign, start):
        t = start
        for _ in range(3):
            dec, eot = at(t)
            c = (math.sin(alt * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
            if not abs(c) <= 1:
                return NAN
            t = 720 - 4 * lon - eot + (sign * 4 * math.acos(c)) / RAD
        return t

    dhuhr = noon + 2
    dec_d, eot_d = at(dhuhr)
    noon_true = math.asin(sp * math.sin(dec_d) + cp * math.cos(dec_d) * math.cos(((dhuhr - (720 - 4 * lon - eot_d)) / 4) * RAD)) / RAD
    noon_apparent = noon_true + _refraction_from_true(noon_true)
    asr_apparent = math.atan(1 / (asr_shadow + 1 / math.tan(noon_apparent * RAD))) / RAD
    asr_true = asr_apparent - _refraction_from_apparent(asr_apparent)
    return {
        'fajr': event(-18, -1, noon - 420) + morning_minutes,
        'sunrise': event(horizon - dip_deg, -1, noon - 360) + morning_minutes,
        'dhuhr': dhuhr,
        'asr': event(asr_true, 1, noon + 200),
        'maghrib': event(horizon - dip_maghrib_deg, 1, noon + 360),
        'isha': event(-18, 1, noon + 420),
    }


def uae_minutes(lat, lon, year, month0, day, dip_deg=0, asr_shadow=1, dip_maghrib_deg=None, morning_minutes=0):
    """Rounded to the nearest minute. None where a time does not form."""
    r = uae_raw_minutes(lat, lon, year, month0, day, dip_deg, asr_shadow, dip_maghrib_deg, morning_minutes)
    if not all(math.isfinite(v) for v in r.values()):
        return None
    return {k: math.floor(v + 0.5) for k, v in r.items()}


# ---------------------------------------------------------------- Iran: the Institute of Geophysics, Tehran


def tehran_raw_minutes(lat, lon, year, month0, day, asr_shadow=1):
    """Before rounding: the Institute of Geophysics' plain program — Meeus's apparent sun iterated, Fajr 17.7°, sunrise −0.8333°, Dhuhr the transit, Asr at the noon shadow plus the lengths asked, Maghrib 4.5°, Isha 14°; no margins."""
    d0 = _d0(year, month0, day)

    def at(t):
        return meeus_apparent_sun(d0 + t / 1440)

    noon = 720 - 4 * lon
    for _ in range(3):
        noon = 720 - 4 * lon - at(noon)[1]
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)

    def event(alt, sign, start):
        t = start
        for _ in range(3):
            dec, eot = at(t)
            c = (math.sin(alt * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
            if not abs(c) <= 1:
                return NAN
            t = 720 - 4 * lon - eot + (sign * 4 * math.acos(c)) / RAD
        return t

    asr_altitude = math.atan(1 / (asr_shadow + math.tan(abs(lat * RAD - at(noon)[0])))) / RAD
    return {
        'fajr': event(-17.7, -1, noon - 420),
        'sunrise': event(-0.8333, -1, noon - 360),
        'dhuhr': noon,
        'asr': event(asr_altitude, 1, noon + 200),
        'maghrib': event(-4.5, 1, noon + 380),
        'isha': event(-14, 1, noon + 420),
    }


def tehran_minutes(lat, lon, year, month0, day, asr_shadow=1):
    """Rounded to the nearest minute. None where a time does not form."""
    r = tehran_raw_minutes(lat, lon, year, month0, day, asr_shadow)
    if not all(math.isfinite(v) for v in r.values()):
        return None
    return {k: math.floor(v + 0.5) for k, v in r.items()}


# ---------------------------------------------------------------- Tunisia: the Institut National de la Météorologie


TUNISIA_EOT_SERIES_SECONDS = (0.134, -0.095, -0.059, 0.082, 0.532, 0.661, -0.437, -0.13, 0.468, 0.7, 0.272, -0.01, -0.409)


def tunisia_eot_ripple(d):
    """Minutes the Institute's equation of time stands from Meeus's at `d` days from J2000.0: harmonics of the sun's mean longitude, the constant then (cos kL, sin kL) for k = 1…6."""
    L = (280.46646 + (d / 36525) * 36000.76983) * RAD
    s = TUNISIA_EOT_SERIES_SECONDS[0]
    for k in range(1, 7):
        s += TUNISIA_EOT_SERIES_SECONDS[2 * k - 1] * math.cos(k * L) + TUNISIA_EOT_SERIES_SECONDS[2 * k] * math.sin(k * L)
    return s / 60


TUNISIA_SUN_FROM = 2027


def tunisia_sun(d, year):
    """The Institute's sun for a date in `year`: up to 2026 Meeus's with the Institute's equation-of-time ripple; from 2027 Meeus's without the aberration."""
    if year >= TUNISIA_SUN_FROM:
        return meeus_apparent_sun(d, False)
    dec, eot = meeus_apparent_sun(d)
    return dec, eot + tunisia_eot_ripple(d)


def tunisia_raw_minutes(lat, lon, year, month0, day, asr_shadow=1, dip_deg=0, dip_sunset_deg=None):
    """Before rounding. The Institut National de la Météorologie's program — Meeus's apparent sun with the Institute's equation of time (a ripple of the sun's mean longitude, up to three seconds); Dhuhr seven minutes after the transit and Asr (plain geometry) on the sun of 0 h UT; Fajr and Isha at 18° and sunset at 0.8333° with the sun iterated at each time's own moment on the place's mean-time clock read as UT (four minutes later per degree east), the horizon lowered by the place's allowance; Maghrib two minutes after sunset. The sunrise mirrors the sunset and is not checked: the Institute gives none."""
    if dip_sunset_deg is None:
        dip_sunset_deg = dip_deg
    d0 = _d0(year, month0, day)
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)
    dec0, eot0 = tunisia_sun(d0, year)
    noon0 = 720 - 4 * lon - eot0
    ahead = 4 * lon

    def event(alt, sign, start):
        t = start
        for _ in range(3):
            dm = d0 + (t + ahead) / 1440
            dec, eot = tunisia_sun(dm, year)
            c = (math.sin(alt * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
            if not abs(c) <= 1:
                return NAN
            t = 720 - 4 * lon - eot + (sign * 4 * math.acos(c)) / RAD
        return t

    asr_altitude = math.atan(1 / (asr_shadow + math.tan(abs(lat * RAD - dec0))))
    c_asr = (math.sin(asr_altitude) - sp * math.sin(dec0)) / (cp * math.cos(dec0))
    return {
        'fajr': event(-18 - dip_deg, -1, noon0 - 400),
        'sunrise': event(-0.8333 - dip_sunset_deg, -1, noon0 - 360),
        'dhuhr': noon0 + 7,
        'asr': noon0 + (4 * math.acos(c_asr)) / RAD if abs(c_asr) <= 1 else NAN,
        'maghrib': event(-0.8333 - dip_sunset_deg, 1, noon0 + 360) + 2,
        'isha': event(-18 - dip_deg, 1, noon0 + 400),
    }


def tunisia_minutes(lat, lon, year, month0, day, asr_shadow=1, dip_deg=0, dip_sunset_deg=None):
    """Rounded to the nearest minute. None where a time does not form."""
    r = tunisia_raw_minutes(lat, lon, year, month0, day, asr_shadow, dip_deg, dip_sunset_deg)
    if not all(math.isfinite(v) for v in r.values()):
        return None
    return {k: math.floor(v + 0.5) for k, v in r.items()}


# ---------------------------------------------------------------- Saudi Arabia: the Umm al-Qura calendar

SAUDI_FAJR = 18.5
SAUDI_DECLINATION_HOUR = 21
SAUDI_RAMADAN = [
    ('2026-02-18', '2026-03-19'),
    ('2027-02-08', '2027-03-08'),
    ('2028-01-28', '2028-02-25'),
    ('2029-01-16', '2029-02-13'),
    ('2030-01-05', '2030-02-03'),
    ('2030-12-26', '2031-01-23'),
    ('2031-12-16', '2032-01-13'),
    ('2032-12-04', '2033-01-01'),
    ('2033-11-23', '2033-12-22'),
    ('2034-11-12', '2034-12-11'),
    ('2035-11-01', '2035-11-30'),
    ('2036-10-21', '2036-11-18'),
    ('2037-10-10', '2037-11-07'),
    ('2038-09-30', '2038-10-28'),
]
SAUDI_PREVIOUS_DAY = frozenset([
    '2026-01-23', '2026-02-21', '2026-02-22', '2026-03-23', '2026-04-21', '2026-05-20', '2026-05-21', '2026-06-19',
    '2026-07-18', '2026-07-19', '2026-08-17', '2026-09-15', '2026-09-16', '2026-10-15', '2026-11-13', '2026-11-14',
    '2026-12-12', '2026-12-13', '2027-01-11', '2027-02-09', '2027-02-10', '2027-03-11', '2027-04-09', '2027-04-10',
    '2027-05-09', '2027-06-07', '2027-06-08', '2027-07-06', '2027-07-07', '2027-08-05', '2027-09-03', '2027-09-04',
    '2027-10-03', '2027-11-01', '2027-11-02', '2027-12-01', '2027-12-30', '2027-12-31',
    '2028-01-28', '2028-01-29', '2028-02-27', '2028-03-27', '2028-03-28', '2028-04-26',
    '2028-05-25', '2028-05-26', '2028-06-24', '2028-07-23', '2028-07-24', '2028-08-21',
    '2028-08-22', '2028-09-20', '2028-10-19', '2028-10-20', '2028-11-18', '2028-12-17',
    '2028-12-18',
])


def saudi_raw_minutes(lat, lon, year, month0, day, asr_shadow=1):
    """Before rounding. The Umm al-Qura calendar's service (Saudi Arabia): the precise apparent sun; Dhuhr the transit; Fajr 18.5° and Asr from the transit on the declination of 21 h UT; sunrise and Maghrib at −0.8333° iterated; a second's margin (two at sunrise), sunrise down and the rest up; Isha Maghrib + 90 (120 in its Ramadan); on SAUDI_PREVIOUS_DAY the day before's sun."""
    date = '%04d-%02d-%02d' % (year, month0 + 1, day)
    d0 = _d0(year, month0, day - 1 if date in SAUDI_PREVIOUS_DAY else day)

    def at(t):
        return precise_apparent_sun(d0 + t / 1440)

    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)

    def hour_angle(alt, dec):
        c = (math.sin(alt * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
        return 4 * math.acos(c) / RAD if abs(c) <= 1 else NAN

    transit = 720 - 4 * lon
    for _ in range(4):
        transit = 720 - 4 * lon - at(transit)[1]
    day_dec = at(SAUDI_DECLINATION_HOUR * 60)[0]
    asr_alt = math.atan(1 / (asr_shadow + math.tan(abs(lat * RAD - day_dec)))) / RAD

    def event(alt, sign):
        t = transit + sign * 360
        for _ in range(4):
            dec, eot = at(t)
            t = 720 - 4 * lon - eot + sign * hour_angle(alt, dec)
        return t

    ramadan = any(a <= date <= b for a, b in SAUDI_RAMADAN)
    maghrib = event(-0.8333, 1) + 1 / 60
    return {
        'fajr': transit - hour_angle(-SAUDI_FAJR, day_dec) + 1 / 60,
        'sunrise': event(-0.8333, -1) + 2 / 60,
        'dhuhr': transit + 1 / 60,
        'asr': transit + hour_angle(asr_alt, day_dec) + 1 / 60,
        'maghrib': maghrib,
        'isha': (math.ceil(maghrib) + (120 if ramadan else 90)) if math.isfinite(maghrib) else NAN,
    }


def saudi_minutes(lat, lon, year, month0, day, asr_shadow=1):
    """On the minute the calendar prints: sunrise down, the rest up. None where a time does not form."""
    r = saudi_raw_minutes(lat, lon, year, month0, day, asr_shadow)
    if not all(math.isfinite(v) for v in r.values()):
        return None
    return {k: (math.floor(v) if k == 'sunrise' else math.ceil(v)) for k, v in r.items()}


# ---------------------------------------------------------------- United Kingdom: Wifaqul Ulama


def wifaq_minutes(lat, lon, year, month0, day, asr_shadow=2):
    """Wifaqul Ulama's timetables: Fajr 18° (on the sun of 0h UT where the event's own does not reach it, else the middle of that date's sunset and the day before's sunrise), sunrise −0.8333°, Zuhr transit + 4, Asr on the noon shadow of the sun 90 minutes before 0h UT, Maghrib sunset + 5, Isha the earlier of 15° and a seventh of the night; nearest minute, the Shafi'i Asr rounded down. None where a time does not form."""
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)

    def program(d0):
        def at(t):
            return meeus_apparent_sun(d0 + t / 1440)

        noon = 720 - 4 * lon - at(720)[1]
        for _ in range(2):
            noon = 720 - 4 * lon - at(noon)[1]

        def event(alt, sign, start, fixed=None):
            t = start
            for _ in range(3):
                dec, eot = at(t if fixed is None else fixed)
                c = (math.sin(alt * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
                if not abs(c) <= 1:
                    return NAN
                t = 720 - 4 * lon - eot + (sign * 4 * math.acos(c)) / RAD
            return t

        return noon, event, at

    d0 = _d0(year, month0, day)
    noon, event, at = program(d0)
    sunrise = event(-0.8333, -1, noon - 360)
    sunset = event(-0.8333, 1, noon + 360)
    fajr = event(-18, -1, 0)  # the first pass reads the sun at 0h UT
    if not math.isfinite(fajr):
        fajr = event(-18, -1, noon - 420, 0)
    if not math.isfinite(fajr):
        noon_b, event_b, _ = program(d0 - 1)
        fajr = (sunset + event_b(-0.8333, -1, noon_b - 360)) / 2 - 720
    asr_altitude = math.atan(1 / (asr_shadow + math.tan(abs(lat * RAD - at(-90)[0])))) / RAD
    asr = event(asr_altitude, 1, noon + 200)
    noon_n, event_n, _ = program(d0 + 1)
    seventh = sunset + (event_n(-0.8333, -1, noon_n - 360) + 1440 - sunset) / 7
    isha15 = event(-15, 1, noon + 420)
    raw = [fajr, sunrise, noon + 4, asr, sunset + 5, seventh]
    if not all(math.isfinite(v) for v in raw):
        return None
    near = lambda v: math.floor(v + 0.5)
    isha = min(near(isha15), near(seventh)) if math.isfinite(isha15) else near(seventh)
    return {'fajr': near(fajr), 'sunrise': near(sunrise), 'dhuhr': near(noon + 4), 'asr': math.floor(asr) if asr_shadow == 1 else near(asr),
            'maghrib': near(sunset + 5), 'isha': isha}


# ---------------------------------------------------------------- Sweden and Diyanet: the Congress method

RISE_SET = -0.833
FAJR_ANGLE = -18
CONGRESS_ISHA_DEG = 16
DIYANET_ISHA_DEG = 17
TEMKIN = {'sunrise': -7, 'dhuhr': 5, 'asr': 4, 'maghrib': 7}
FLOOR = 300
BAND = 20
ANCHOR_SLACK = 1
SEARCH_DAYS = 200
SUN_INSTANT_S = -45
EOT_ADD_MIN = 0.00176
DAY_MS = 86_400_000


def _year_of(k):
    return (_EPOCH + datetime.timedelta(days=k)).year


def _midsummer_of(k):
    return day_key(_year_of(k), 5, 21)


def _eot_residual_s(L):
    return (0.033377 * math.sin(L) + 0.007721 * math.cos(L) - 0.000229 * math.sin(2 * L) + 0.004198 * math.cos(2 * L)
            - 0.02346 * math.sin(3 * L) - 0.026434 * math.cos(3 * L))


def _dec_residual_deg(L):
    return -1.1539e-5 - 3.6174e-5 * math.sin(L) - 2.1101e-5 * math.cos(L) + 2.0235e-5 * math.sin(2 * L) - 2.2534e-5 * math.cos(2 * L)


def _congress_sun(utc_ms):
    T = (utc_ms / DAY_MS - 10957.5) / 36525
    L0 = _wrap360(280.46646 + T * (36000.76983 + 0.0003032 * T))
    M = (357.52911 + T * (35999.05029 - 0.0001537 * T)) * RAD
    C = ((1.914602 - T * (0.004817 + 0.000014 * T)) * math.sin(M)
         + (0.019993 - 0.000101 * T) * math.sin(2 * M)
         + 0.000289 * math.sin(3 * M))
    om = (125.04 - 1934.136 * T) * RAD
    Ls = (280.4665 + 36000.7698 * T) * RAD
    Lm = (218.3165 + 481267.8813 * T) * RAD
    eps = (23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60
           + (9.2 * math.cos(om) + 0.57 * math.cos(2 * Ls) + 0.1 * math.cos(2 * Lm) - 0.09 * math.cos(2 * om)) / 3600)
    lam = (L0 + C) * RAD
    ra = _wrap360(math.atan2(math.cos(eps * RAD) * math.sin(lam), math.cos(lam)) / RAD)
    dec = math.asin(math.sin(eps * RAD) * math.sin(lam)) + _dec_residual_deg(L0 * RAD) * RAD
    eot = (_wrap360(L0 - ra + 180) - 180) * 4 + EOT_ADD_MIN - _eot_residual_s(L0 * RAD) / 60
    return dec, eot


class _Solar:
    def __init__(self, day, lat, lon):
        self.lat = lat
        self.dec, eot = _congress_sun(day * DAY_MS + SUN_INSTANT_S * 1000)
        self.transit = 720 - 4 * lon - eot

    def _hour_angle(self, alt):
        c = (math.sin(alt * RAD) - math.sin(self.lat * RAD) * math.sin(self.dec)) / (math.cos(self.lat * RAD) * math.cos(self.dec))
        if c < -1 or c > 1:
            return None
        return (math.acos(c) / RAD) * 4

    def rising(self, alt):
        h = self._hour_angle(alt)
        return None if h is None else self.transit - h

    def setting(self, alt):
        h = self._hour_angle(alt)
        return None if h is None else self.transit + h

    def asr(self, shadow):
        noon_alt = 90 - abs(self.lat - self.dec / RAD)
        if noon_alt <= 0:
            return None
        alt = math.atan(1 / (shadow + math.tan((90 - noon_alt) * RAD))) / RAD
        return self.setting(alt)


class CongressYear:
    """The method for one place and one year; what it needs of the year is worked out once."""

    def __init__(self, lat, lon, year, isha_deg=CONGRESS_ISHA_DEG, clock_offset=None):
        self.lat, self.lon, self.year, self.clock_offset = lat, lon, year, clock_offset
        self.isha_angle = -isha_deg
        self._solars, self._rise_sets, self._ramps, self._extremes, self._carried = {}, {}, {}, {}, {}
        self._ratio = 'unset'
        self._gap = 'unset'
        self._floors = None

    def solar(self, day):
        s = self._solars.get(day)
        if s is None:
            s = self._solars[day] = _Solar(day, self.lat, self.lon)
        return s

    def rise_set(self, day):
        """Printed sunrise and Maghrib with the five-hour floors: (sr, ss, held)."""
        cached = self._rise_sets.get(day)
        if cached:
            return cached
        s = self.solar(day)
        dhuhr = s.transit + TEMKIN['dhuhr']
        half = FLOOR / 2
        raw_sr, raw_ss = s.rising(RISE_SET), s.setting(RISE_SET)
        if self.midsummer_floors(day):
            hi, lo = self._dhuhr_extremes(day)
            nsr, nss = hi - 720 + half, lo + 720 - half
        else:
            nsr, nss = dhuhr - 720 + half, dhuhr + 720 - half
        if raw_sr is None or raw_ss is None:
            noon_up = 90 - abs(self.lat - s.dec / RAD) > RISE_SET
            sr, ss = (nsr, nss) if noon_up else (dhuhr - half, dhuhr + half)
        else:
            sr, ss = raw_sr + TEMKIN['sunrise'], raw_ss + TEMKIN['maghrib']
        sr = max(min(sr, dhuhr - half), nsr)
        ss = min(max(ss, dhuhr + half), nss)
        held = None
        if self.midsummer_floors(day):
            mid = _midsummer_of(day)
            if day == mid:
                held = True
            elif day > mid:
                prev = self.rise_set(day - 1)
                if prev[2] and ss > prev[1]:
                    ss = prev[1]
                    held = True
        rs = (sr, ss, held)
        self._rise_sets[day] = rs
        return rs

    def _dhuhr_of(self, day):
        return self.solar(day).transit + TEMKIN['dhuhr']

    def _maghrib_floored(self, day):
        s = self.solar(day)
        st = s.setting(RISE_SET)
        return st is None or st + TEMKIN['maghrib'] > s.transit + TEMKIN['dhuhr'] + 720 - FLOOR / 2

    def _dhuhr_extremes(self, day):
        cached = self._extremes.get(day)
        if cached:
            return cached
        mid = _midsummer_of(day)
        if day <= mid:
            max_run = self._dhuhr_of(day)
            if self._maghrib_floored(day):
                d = day - 1
                while d > day - 120 and self._maghrib_floored(d):
                    max_run = max(max_run, self._dhuhr_of(d))
                    d -= 1
            out = (max(self._dhuhr_of(day), self._dhuhr_of(mid)), min(max_run, self._dhuhr_of(mid)))
        else:
            hi, lo = -math.inf, math.inf
            for d in range(mid, day + 1):
                v = self._dhuhr_of(d)
                hi, lo = max(hi, v), min(lo, v)
            out = (hi, lo)
        self._extremes[day] = out
        return out

    def midsummer_floors(self, day):
        if self._floors is None:
            s = self.solar(_midsummer_of(day))
            sr, ss = s.rising(RISE_SET), s.setting(RISE_SET)
            dhuhr = s.transit + TEMKIN['dhuhr']
            half = FLOOR / 2
            if sr is None or ss is None:
                self._floors = True
            else:
                psr = max(sr + TEMKIN['sunrise'], dhuhr - 720 + half)
                pss = min(ss + TEMKIN['maghrib'], dhuhr + 720 - half)
                self._floors = 1440 - (pss - psr) <= FLOOR + ANCHOR_SLACK
        return self._floors

    def night(self, day):
        sr, ss, _ = self.rise_set(day)
        return 1440 - (ss - sr)

    def fajr18(self, day):
        return self.solar(day).rising(FAJR_ANGLE)

    def isha16(self, day):
        return self.solar(day).setting(self.isha_angle)

    def true_time(self, key, day):
        return self.fajr18(day) if key == 'fajr' else self.isha16(day)

    def gap_days(self):
        if self._gap != 'unset':
            return self._gap
        mid = day_key(self.year, 5, 21)
        if self.fajr18(mid) is not None:
            isha = self.solar(mid).setting(-CONGRESS_ISHA_DEG)
            self._gap = (mid, mid) if (self.lat > 0 and isha is not None and self._carried_raw(mid)[1] < isha) else None
            return self._gap
        a = mid
        while self.fajr18(a - 1) is None and mid - a < SEARCH_DAYS:
            a -= 1
        b = mid
        while self.fajr18(b + 1) is None and b - mid < SEARCH_DAYS:
            b += 1
        self._gap = (a, b)
        return self._gap

    def ratio(self):
        if self._ratio != 'unset':
            return self._ratio
        d = day_key(self.year, 5, 21)
        f = self.fajr18(d)
        steps = 0
        while f is None and steps < SEARCH_DAYS:
            d -= 1
            f = self.fajr18(d)
            steps += 1
        if f is None:
            self._ratio = None
            return None
        ss = self.rise_set(d)[1]
        S = f + 1440 - ss
        self._ratio = S / 3 / self.night(d)
        return self._ratio

    def _carried_raw(self, day):
        r = self.ratio() or 0
        sr, ss, _ = self.rise_set(day)
        n = self.night(day)
        return (sr - r * (FAJR_ANGLE / -CONGRESS_ISHA_DEG) * n, ss + r * n)

    def carried(self, day):
        cached = self._carried.get(day)
        if cached:
            return cached
        mid = _midsummer_of(day)
        if not self.midsummer_floors(day) or day == mid:
            out = self._carried_raw(day)
        elif day < mid:
            f, i = self._carried_raw(day)
            mf, mi = self.carried(mid)
            out = (max(f, mf), min(i, mi))
        else:
            prev = self.carried(mid)
            for d in range(mid + 1, day):
                c = self._carried.get(d)
                if not c:
                    f, i = self._carried_raw(d)
                    c = (max(f, prev[0]), min(i, prev[1]))
                    self._carried[d] = c
                prev = c
            f, i = self._carried_raw(day)
            out = (max(f, prev[0]), min(i, prev[1]))
        self._carried[day] = out
        return out

    def ramp(self, day, side, key):
        gap = self.gap_days()
        if not gap:
            return self.true_time(key, day)
        d1, d2 = gap
        idx = 0 if key == 'fajr' else 1
        cache_key = side + key
        ramp = self._ramps.get(cache_key)
        if ramp is None:
            edge = d1 if side == 'in' else d2
            T = self.carried(edge)[idx]
            step = -1 if side == 'in' else 1
            far = None
            first = self.true_time(key, edge + step)
            local_day = lambda m: math.floor((m + (self.clock_offset or 0)) / 1440)
            wrapped = (side == 'out' and key == 'fajr' and self.clock_offset is not None and first is not None
                       and local_day(first) != local_day(T))
            d = edge + step
            while not wrapped and abs(d - edge) < SEARCH_DAYS:
                t = self.true_time(key, d)
                if t is not None and abs(t - T) <= BAND:
                    far = d
                elif far is not None:
                    break
                d += step
            ramp = {'edge': edge, 'T': T, 'far': far, 'bump': wrapped}
            self._ramps[cache_key] = ramp
        edge, T, far = ramp['edge'], ramp['T'], ramp['far']
        if far is None:
            return self.true_time(key, day)
        inside = (far <= day < edge) if side == 'in' else (edge < day <= far)
        if not inside:
            return self.true_time(key, day)
        sign = 1 if key == 'fajr' else -1
        return T + (sign * BAND * abs(day - edge)) / abs(far - edge)

    def times(self, day, asr_shadow=1):
        s = self.solar(day)
        sr, ss, _ = self.rise_set(day)
        dhuhr = s.transit + TEMKIN['dhuhr']
        raw_asr = s.asr(asr_shadow)
        asr = dhuhr if raw_asr is None else raw_asr + TEMKIN['asr']
        asr = max(dhuhr, min(asr, ss))
        fajr, isha = self.fajr18(day), self.isha16(day)
        gap = self.gap_days()
        if gap:
            d1, d2 = gap
            if d1 <= day <= d2:
                fajr, isha = self.carried(day)
                if day == d1 or day == d2:
                    side = 'in' if day == d1 else 'out'
                    self.ramp(day, side, 'fajr')
                    self.ramp(day, side, 'isha')
                    if self._ramps[side + 'fajr']['bump'] and fajr is not None:
                        fajr += BAND
                    if self._ramps[side + 'isha']['bump'] and isha is not None:
                        isha -= BAND
            elif day < d1:
                fajr, isha = self.ramp(day, 'in', 'fajr'), self.ramp(day, 'in', 'isha')
            else:
                fajr, isha = self.ramp(day, 'out', 'fajr'), self.ramp(day, 'out', 'isha')
        return {'fajr': fajr if fajr is not None else sr - 60, 'sunrise': sr, 'dhuhr': dhuhr, 'asr': asr, 'maghrib': ss,
                'isha': isha if isha is not None else ss + 60}


_years = {}


def congress_minutes(lat, lon, year, month0, day, asr_shadow=1, isha_deg=CONGRESS_ISHA_DEG, clock_offset=None):
    """The Congress method's times, minutes past 00:00 UT of the date, unrounded."""
    key = ('%.5f' % lat, '%.5f' % lon, year, isha_deg, clock_offset)
    cy = _years.get(key)
    if cy is None:
        if len(_years) >= 12:
            _years.pop(next(iter(_years)))
        cy = _years[key] = CongressYear(lat, lon, year, isha_deg, clock_offset)
    return cy.times(day_key(year, month0, day), asr_shadow)


# ───────────────────────── Norway — Islamsk Råd Norge's calendar (src/methods/norway.ts) ─────────────────────────

NORWAY_MAKKAH_LATITUDE = 21.424
NORWAY_NORTH_FROM_LATITUDE = 63.5
NORWAY_ALL_YEAR_LATITUDE = 75
# [lat, lon, year, the last date the south's dawn is printed]: one place within a second of the 300 s edge
NORWAY_DAWN_PRINTED_THROUGH = [(60.405973, 5.782025, 2026, (4, 11))]
_NORWAY_EPOCH = datetime.date(2000, 1, 1).toordinal()
_norway_cache = {}


def _norway_sun(d):
    """NOAA's sun, the equation of time on the nutation-corrected obliquity: (declination rad, eot min)."""
    T = d / 36525
    L0 = (280.46646 + T * (36000.76983 + 0.0003032 * T)) % 360
    M = 357.52911 + T * (35999.05029 - 0.0001537 * T)
    ecc = 0.016708634 - T * (0.000042037 + 0.0000001267 * T)
    Mr = M * RAD
    C = ((1.914602 - T * (0.004817 + 0.000014 * T)) * math.sin(Mr)
         + (0.019993 - 0.000101 * T) * math.sin(2 * Mr) + 0.000289 * math.sin(3 * Mr))
    om = (125.04 - 1934.136 * T) * RAD
    lam = L0 + C - 0.00569 - 0.00478 * math.sin(om)
    eps = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60 + 0.00256 * math.cos(om)
    dec = math.asin(math.sin(eps * RAD) * math.sin(lam * RAD))
    y = math.tan((eps * RAD) / 2) ** 2
    L0r = L0 * RAD
    eot = (4 / RAD) * (y * math.sin(2 * L0r) - 2 * ecc * math.sin(Mr) + 4 * ecc * y * math.sin(Mr) * math.cos(2 * L0r)
                       - 0.5 * y * y * math.sin(4 * L0r) - 1.25 * ecc * ecc * math.sin(2 * Mr))
    return dec, eot


def _norway_index(year, month0, day):
    return datetime.date(year, month0 + 1, day).toordinal() - _NORWAY_EPOCH


def _norway_last_sunday(year, month0):
    nxt = datetime.date(year + (month0 == 11), (month0 + 1) % 12 + 1, 1)
    last = nxt - datetime.timedelta(days=1)
    return last - datetime.timedelta(days=(last.weekday() + 1) % 7)


def norway_offset(year, month0, day):
    """Norway's clock, minutes ahead of UT, for the whole of a civil date."""
    d = datetime.date(year, month0 + 1, day)
    return 120 if _norway_last_sunday(year, 2) <= d < _norway_last_sunday(year, 9) else 60


def _nround(x):
    return math.floor(x + 0.5)


def _nminute(t):
    """Rounded to the second, then down to the minute."""
    return math.floor(_nround(t * 60) / 60)


def _nsecond(t):
    return _nround(t * 60)


def _norway_summer_dhuhr(month0, day):
    return (month0 > 2 or (month0 == 2 and day >= 21)) and (month0 < 8 or (month0 == 8 and day <= 20))


class _NorwaySun:
    __slots__ = ('off', 'dec', 'noon', 'sunrise', 'sunset', 'shadow1', 'shadow2', 'up', 'd0', 'sp', 'cp',
                 'dawn', 'red', 'low', 'dawn_unsettled', 'makkah_fajr', 'makkah_sunset', 'makkah_isha')

    def hour_angle(self, altitude, dec):
        c = (math.sin(altitude * RAD) - self.sp * math.sin(dec)) / (self.cp * math.cos(dec))
        return (4 * math.acos(c)) / RAD if abs(c) <= 1 else NAN


def _norway_sun_of(lat, lon, n):
    date = datetime.date.fromordinal(n + _NORWAY_EPOCH)
    s = _NorwaySun()
    s.off = norway_offset(date.year, date.month - 1, date.day)
    s.d0 = n - 0.5
    dec, eot = _norway_sun(s.d0 + (720 - s.off) / 1440)
    s.dec = dec
    s.sp, s.cp = math.sin(lat * RAD), math.cos(lat * RAD)
    s.noon = 720 - 4 * lon - eot

    def shadow(k):
        return s.noon + s.hour_angle(math.atan(1 / (k + math.tan(abs(lat * RAD - dec)))) / RAD, dec)

    h = s.hour_angle(-0.833, dec)
    s.sunrise, s.sunset = s.noon - h, s.noon + h
    s.shadow1, s.shadow2 = shadow(1), shadow(2)
    s.up = s.sp * math.sin(dec) + s.cp * math.cos(dec) > 0
    return s


def _norway_south_year(lat, lon, year):
    first = _norway_index(year, 0, 1)
    count = _norway_index(year + 1, 0, 1) - first
    sol = _norway_index(year, 5, 21) - first
    suns, dawn, red = [], [], []
    for i in range(count):
        s = _norway_sun_of(lat, lon, first + i)

        def twilight(altitude, sign):
            dec, t = s.dec, NAN
            for _ in range(4):
                t = s.noon + sign * s.hour_angle(altitude, dec)
                if not math.isfinite(t):
                    return NAN
                dec = _norway_sun(s.d0 + t / 1440)[0]
            return t

        suns.append(s)
        dawn.append(twilight(-16, -1))
        red.append(twilight(-15, 1))
    raw_dawn, raw_red = list(dawn), list(red)

    def moves(i, j):
        return (math.isfinite(raw_dawn[i]) and math.isfinite(raw_dawn[j])
                and abs(_nsecond(raw_dawn[i]) - _nsecond(raw_dawn[j])) <= 300)

    kept = -1
    for a, b, y, (km, kd) in NORWAY_DAWN_PRINTED_THROUGH:
        if a == lat and b == lon and y == year:
            kept = _norway_index(year, km - 1, kd) - first
    for i in range(1, sol + 1):
        if moves(i, i - 1) or i == kept:
            continue
        for k in range(i, sol + 1):
            dawn[k] = NAN
        break
    for i in range(count - 2, sol, -1):
        if moves(i, i + 1):
            continue
        for k in range(i, sol, -1):
            dawn[k] = NAN
        break

    def passed(i):   # the red end is past 20:00:00 UT, or there is none
        return not (math.isfinite(raw_red[i]) and _nsecond(raw_red[i]) <= 72000)

    for i in range(1, sol + 1):
        if not passed(i - 1):
            continue
        for k in range(i, sol + 1):
            red[k] = NAN
        break
    for i in range(count - 2, sol, -1):
        if not passed(i + 1):
            continue
        for k in range(i, sol, -1):
            red[k] = NAN
        break

    out = []
    for i, s in enumerate(suns):
        date = datetime.date.fromordinal(first + i + _NORWAY_EPOCH)
        out.append({
            'fajr': _nminute(dawn[i]) + s.off if math.isfinite(dawn[i]) else NAN,
            'sunrise': _nminute(s.sunrise) + s.off,
            'dhuhr': _nminute(s.noon) + s.off + (10 if _norway_summer_dhuhr(date.month - 1, date.day) else 5),
            'asr': _nminute(s.shadow1 if s.off == 120 else s.shadow2) + s.off,
            'maghrib': _nminute(s.sunset) + s.off + 5,
            'isha': _nminute(red[i]) + s.off if math.isfinite(red[i]) else NAN,
        })
    fajr = [o['fajr'] for o in out]
    isha = [o['isha'] for o in out]

    def nearest(i, values):
        j = i
        if i <= sol:
            while j >= 0 and not math.isfinite(values[j]):
                j -= 1
        else:
            while j < count and not math.isfinite(values[j]):
                j += 1
        return j

    for i in range(count):
        if not math.isfinite(fajr[i]):
            j = nearest(i, fajr)
            held = fajr[j] if 0 <= j < count else NAN
            out[i]['fajr'] = min(held, out[i]['sunrise'] - 60) if math.isfinite(held) else NAN
        if not math.isfinite(isha[i]):
            j = nearest(i, isha)
            if j < 0 or j >= count:
                continue
            a = _nsecond(raw_red[j]) / 60
            b = _nsecond(suns[sol].sunset) / 60 + 45
            line = math.floor(a + ((b - a) * (i - j)) / (sol - j)) + suns[i].off
            out[i]['isha'] = max(out[i]['maghrib'] + 40, line)
    return out


def _norway_north_day(lat, lon, n):
    s = _norway_sun_of(lat, lon, n)

    def dec_at(t):
        return _norway_sun(s.d0 + t / 1440)[0]

    def twilight(altitude, sign):
        t = s.noon + sign * 720
        for _ in range(8):
            h = s.hour_angle(altitude, dec_at(t))
            if not math.isfinite(h):
                return NAN
            t = s.noon + sign * h
        return t

    s.dawn = twilight(-16, -1)
    s.red = twilight(-15, 1)
    # their loop: the time rounded to the second before the declination is taken, stopping within 0.01 s
    s.dawn_unsettled = False
    if math.isfinite(s.dawn):
        def step(t):
            return s.noon - s.hour_angle(-16, dec_at(_nround(t * 60) / 60))
        t = step(s.dawn)
        s.dawn_unsettled = True
        for _ in range(30):
            if not math.isfinite(t):
                break
            nxt = step(t)
            if abs(nxt - t) * 60 < 0.01:
                s.dawn_unsettled = False
                break
            t = nxt
    low_dec = dec_at(s.noon - 720)
    s.low = math.asin(s.sp * math.sin(low_dec) - s.cp * math.cos(low_dec)) / RAD
    ms, mc = math.sin(NORWAY_MAKKAH_LATITUDE * RAD), math.cos(NORWAY_MAKKAH_LATITUDE * RAD)

    def makkah(altitude, dec):
        return (4 * math.acos((math.sin(altitude * RAD) - ms * math.sin(dec)) / (mc * math.cos(dec)))) / RAD

    def makkah_twilight(sign):
        t = s.noon + sign * makkah(-18, s.dec)
        for _ in range(6):
            t = s.noon + sign * makkah(-18, dec_at(t))
        return t - s.noon

    s.makkah_fajr = makkah_twilight(-1)
    s.makkah_sunset = makkah(-0.833, s.dec)
    s.makkah_isha = makkah_twilight(1)
    return s


def _norway_north_year(lat, lon, year):
    first = _norway_index(year, 0, 1)
    count = _norway_index(year + 1, 0, 1) - first
    days = {}

    def at(n):
        d = days.get(n)
        if d is None:
            d = days[n] = _norway_north_day(lat, lon, n)
        return d

    INF = float('inf')

    def cut(d):
        return math.floor(d.noon * 60) / 60

    def ordinary_sunset(d):
        return min(max(d.sunset if math.isfinite(d.sunset) else -INF, d.noon + 120), cut(d) + 480)

    def ordinary_fajr(d):
        return max(d.dawn if math.isfinite(d.dawn) else -INF, cut(d) - 540)

    def ordinary_isha(d):
        return min(d.red if math.isfinite(d.red) else INF, cut(d) + 540)

    def makkah(d):
        return d.noon + d.makkah_sunset, d.noon + d.makkah_fajr, d.noon + d.makkah_isha   # sunset, fajr, isha

    def line(a, b, k, n):
        a, b = _nround(a * 60) / 60, _nround(b * 60) / 60
        return math.floor((a + ((b - a) * k) / n) * 60) / 60

    def is_short(d):
        return (not math.isfinite(d.sunset)) or _nsecond(d.sunset) - _nsecond(d.noon) <= 7200

    plan = {}

    def put(n, **kw):
        plan.setdefault(n, {}).update(kw)

    # the light nights
    sol = _norway_index(year, 5, 21)

    def has_dawn(d):
        return d.low < -16 and math.isfinite(d.dawn) and not d.dawn_unsettled

    flagged = []
    for n in range(first, first + count):
        d = at(n)
        own = has_dawn(d) and d.dawn + d.off >= 0
        nxt = at(n + 1)
        following = has_dawn(nxt) and nxt.dawn + d.off < 0
        if own or following:
            continue
        if not ((d.noon * 60) % 1.0 < 0.5):
            continue
        flagged.append(n if d.noon - 720 + d.off >= 0 else n - 1)
    spring = [n for n in flagged if n < sol]
    autumn = [n for n in flagged if n >= sol]
    if spring and autumn:
        A = min(spring) + 14
        last_flag = max(autumn)
        F = last_flag - 28
        for n in range(A, F + 15):
            d = at(n)
            m_sunset, m_fajr, m_isha = makkah(d)
            if n <= A + 7:
                put(n, sunset=min(line(at(A).sunset, makkah(at(A + 7))[0], n - A, 7), cut(d) + 480))
            elif n < F + 7:
                put(n, sunset=m_sunset)
            else:
                put(n, sunset=min(line(makkah(at(F + 7))[0], at(F + 14).sunset, n - (F + 7), 7), cut(d) + 480))
            if A + 7 <= n <= A + 14:
                put(n, fajr=line(at(A + 7).noon - 540, makkah(at(A + 14))[1], n - (A + 7), 7),
                    isha=line(at(A + 7).noon + 540, makkah(at(A + 14))[2], n - (A + 7), 7))
            elif A + 14 < n < F - 1:
                put(n, fajr=m_fajr, isha=m_isha)
            elif F - 1 <= n <= F + 6:
                put(n, fajr=line(makkah(at(F - 1))[1], at(F + 6).noon - 540, n - (F - 1), 7),
                    isha=line(makkah(at(F - 1))[2], at(F + 6).noon + 540, n - (F - 1), 7))
        after = at(last_flag + 1)
        if after.noon - 720 + after.off < 0:
            m = makkah(at(last_flag))
            put(last_flag, sunset=m[0], fajr=m[1], isha=m[2])

    # the polar night: the winter that ends in this year, and the one that begins in it
    for y in (year - 1, year):
        solstice = _norway_index(y, 11, 21)
        stamps = []
        for n in range(solstice - 80, solstice + 81):
            d = at(n)
            if is_short(d):
                stamps.append(n if d.noon + d.off >= 720 else n - 1)
        if len(stamps) < 61:
            continue
        a0 = min(stamps) - 15
        a1 = a0 + 30
        b0 = max(stamps) - 15
        b1 = b0 + 30
        for n in range(max(a0, first), min(b1, first + count - 1) + 1):
            m = makkah(at(n))
            if n <= a1:
                frm, to = at(a0), makkah(at(a1))
                put(n, sunset=line(ordinary_sunset(frm), to[0], n - a0, 30), fajr=line(ordinary_fajr(frm), to[1], n - a0, 30),
                    isha=line(ordinary_isha(frm), to[2], n - a0, 30))
            elif n < b0:
                put(n, sunset=m[0], fajr=m[1], isha=m[2])
            else:
                frm, to = makkah(at(b0)), at(b1)
                put(n, sunset=line(frm[0], ordinary_sunset(to), n - b0, 30), fajr=line(frm[1], ordinary_fajr(to), n - b0, 30),
                    isha=line(frm[2], ordinary_isha(to), n - b0, 30))

    out = []
    for n in range(first, first + count):
        d = at(n)
        date = datetime.date.fromordinal(n + _NORWAY_EPOCH)
        m = makkah(d)
        p = {'sunset': m[0], 'fajr': m[1], 'isha': m[2]} if lat > NORWAY_ALL_YEAR_LATITUDE else plan.get(n, {})
        floored = is_short(at(n + 1)) or not math.isfinite(d.sunset)
        sunset = p['sunset'] if 'sunset' in p else (ordinary_sunset(d) if floored else min(d.sunset, cut(d) + 480))
        half = math.floor((_nsecond(d.noon) + _nsecond(sunset)) / 2) / 60
        asr = max(half, d.noon + 60) if (floored or 'sunset' in p) else half
        sunrise = _nminute(d.sunrise) if math.isfinite(d.sunrise) else (_nminute(d.noon - 720) if d.up else _nminute(d.noon))
        out.append({
            'fajr': _nminute(p['fajr'] if 'fajr' in p else ordinary_fajr(d)) + d.off,
            'sunrise': sunrise + d.off,
            'dhuhr': _nminute(d.noon) + d.off + (10 if _norway_summer_dhuhr(date.month - 1, date.day) else 5),
            'asr': _nminute(asr) + d.off,
            'maghrib': _nminute(sunset) + 5 + d.off,
            'isha': _nminute(p['isha'] if 'isha' in p else ordinary_isha(d)) + d.off,
        })
    return out


def norway_clock_minutes(lat, lon, year, month0, day, method=None):
    """Whole minutes on Norway's clock from the date's 00:00. `method`: 3 the south, 2 the north; by latitude if None."""
    if method is None:
        method = 2 if lat > NORWAY_NORTH_FROM_LATITUDE else 3
    key = (method, lat, lon, year)
    table = _norway_cache.get(key)
    if table is None:
        if len(_norway_cache) > 1024:
            _norway_cache.clear()
        table = _norway_cache[key] = (_norway_south_year if method == 3 else _norway_north_year)(lat, lon, year)
    return table[_norway_index(year, month0, day) - _norway_index(year, 0, 1)]


def norway_minutes(lat, lon, year, month0, day, method=None):
    """Whole minutes of UT from the date's 00:00 UT. None where a time does not form."""
    c = norway_clock_minutes(lat, lon, year, month0, day, method)
    if not all(math.isfinite(v) for v in c.values()):
        return None
    off = norway_offset(year, month0, day)
    return {k: v - off for k, v in c.items()}


# ───────────────────────── Maldives — the Ministry of Islamic Affairs' table (src/methods/maldives.ts) ─────────────────────────

MALDIVES_SUN_YEAR = 1970
MALDIVES_LIST_YEAR = 2028
MALDIVES_FAJR, MALDIVES_SUNRISE, MALDIVES_MAGHRIB, MALDIVES_ISHA = 19.2, 1.6, 1.8, 19.6


def maldives_raw_minutes(lat, lon, month0, day, minutes, asr_shadow=1):
    """Before rounding, minutes of UT. The sun of 1970 on the same month and day at 07:00 UT (29 February: 1 March's);
    Dhuhr the transit, Fajr 19.2°, sunrise 1.6°, Maghrib 1.8°, Isha 19.6°, Asr one shadow; the group's own minutes added."""
    first = datetime.date(MALDIVES_SUN_YEAR, month0 + 1, 1)
    days = (first - datetime.date(2000, 1, 1)).days + day - 1
    dec, eot = precise_apparent_sun(days - 5 / 24)
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)

    def hour_angle(alt):
        c = (math.sin(alt * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
        return 4 * math.acos(c) / RAD if abs(c) <= 1 else NAN

    transit = 720 - 4 * lon - eot
    asr_alt = math.atan(1 / (asr_shadow + math.tan(abs(lat * RAD - dec)))) / RAD
    return {
        'fajr': transit - hour_angle(-MALDIVES_FAJR) + minutes[0],
        'sunrise': transit - hour_angle(-MALDIVES_SUNRISE) + minutes[1],
        'dhuhr': transit + minutes[2],
        'asr': transit + hour_angle(asr_alt) + minutes[3],
        'maghrib': transit + hour_angle(-MALDIVES_MAGHRIB) + minutes[4],
        'isha': transit + hour_angle(-MALDIVES_ISHA) + minutes[5],
    }


def maldives_minutes(lat, lon, year, month0, day, minutes, asr_shadow=1):
    """On the nearest minute, minutes of UT. The year is not used: the table is the same every year. None where a time does not form."""
    r = maldives_raw_minutes(lat, lon, month0, day, minutes, asr_shadow)
    if not all(math.isfinite(v) for v in r.values()):
        return None
    return {k: math.floor(v + 0.5) for k, v in r.items()}



# ───────────────────────── Sri Lanka — the All Ceylon Jamiyyathul Ulama's table (src/methods/srilanka.ts) ─────────────────────────

SRILANKA_SUN_YEAR = 1972
SRILANKA_LIST_YEAR = 2028
SRILANKA_FAJR, SRILANKA_SUNRISE, SRILANKA_MAGHRIB, SRILANKA_ISHA = 20.1, 1.55, 1.5, 18.25


def srilanka_raw_minutes(lat, lon, month0, day, minutes, asr_shadow=1):
    """Before rounding, minutes of UT. The sun of 1972 on the same month and day at 12:00 UT;
    Dhuhr the transit, Fajr 20.1°, sunrise 1.55°, Maghrib 1.5°, Isha 18.25°, Asr one shadow; the zone's own minutes added."""
    first = datetime.date(SRILANKA_SUN_YEAR, month0 + 1, 1)
    days = (first - datetime.date(2000, 1, 1)).days + day - 1
    dec, eot = precise_apparent_sun(days)
    sp, cp = math.sin(lat * RAD), math.cos(lat * RAD)

    def hour_angle(alt):
        c = (math.sin(alt * RAD) - sp * math.sin(dec)) / (cp * math.cos(dec))
        return 4 * math.acos(c) / RAD if abs(c) <= 1 else NAN

    transit = 720 - 4 * lon - eot
    asr_alt = math.atan(1 / (asr_shadow + math.tan(abs(lat * RAD - dec)))) / RAD
    return {
        'fajr': transit - hour_angle(-SRILANKA_FAJR) + minutes[0],
        'sunrise': transit - hour_angle(-SRILANKA_SUNRISE) + minutes[1],
        'dhuhr': transit + minutes[2],
        'asr': transit + hour_angle(asr_alt) + (minutes[6] if asr_shadow == 2 and len(minutes) > 6 else minutes[3]),
        'maghrib': transit + hour_angle(-SRILANKA_MAGHRIB) + minutes[4],
        'isha': transit + hour_angle(-SRILANKA_ISHA) + minutes[5],
    }


def srilanka_minutes(lat, lon, year, month0, day, minutes, asr_shadow=1):
    """On the nearest minute, minutes of UT. The year is not used: the table is the same every year. None where a time does not form."""
    r = srilanka_raw_minutes(lat, lon, month0, day, minutes, asr_shadow)
    if not all(math.isfinite(v) for v in r.values()):
        return None
    return {k: math.floor(v + 0.5) for k, v in r.items()}
# ---------------------------------------------------------------- Oman

OMAN_CLOCK = 240  # UTC+4, minutes


def oman_raw_hours(lat, lon, year, month, day, asr_shadow=1):
    """The six times in hours of UTC+4 (month 1-based), before rounding, as the Ministry's app computes them."""
    r = math.pi / 180.0
    it = math.trunc
    fl = math.floor
    n = 367 * year - it((year + it((month + 9) / 12)) * 1.75) + it((month / 9) * 275) + day - 730531.5
    mean_lon = math.fmod(0.9856474 * n + 280.461, 360.0)
    anomaly = math.fmod(n * 0.9856003 + 357.528, 360.0)
    lam = mean_lon + math.sin(anomaly * r) * 1.915 + math.sin(anomaly * 2 * r) * 0.02
    obl = 23.439 - n * 4e-7
    a = math.atan(math.cos(obl * r) * math.tan(lam * r)) / r
    a360 = a - fl(a / 360) * 360
    alpha = a360 + (fl(lam / 90) - fl(a360 / 90)) * 90
    g = n * 0.985647352 + 100.46
    sidereal = g - fl(g / 360) * 360
    dec = math.asin(math.sin(obl * r) * math.sin(lam * r)) / r
    h = alpha - sidereal - fl((alpha - sidereal) / 360) * 360
    transit = (h - lon) / 15 + OMAN_CLOCK / 60
    noon_alt = math.asin(math.sin(lat * r) * math.sin(dec * r) + math.cos(lat * r) * math.cos(dec * r)) / r
    asr_zenith = 90 - math.atan(1 / (1 / math.tan(noon_alt * r) + asr_shadow)) / r

    def ha(alt):
        c = (math.sin(alt) - math.sin(dec * r) * math.sin(lat * r)) / (math.cos(dec * r) * math.cos(lat * r))
        return math.acos(c) / r / 15 if -1 <= c <= 1 else float('nan')
    asr = ha((90 - asr_zenith) * r)
    rise = ha(-0.01454441043328608)
    tw = ha(-0.3141592653589793)
    m = 5 / 60
    return [transit - tw, transit - rise, transit + m, transit + m + asr, transit + rise + m, transit + tw]


def oman_minutes(lat, lon, year, month0, day, asr_shadow=1):
    """On the Ministry's minute (the nearest second, then up from 30 seconds), minutes of UT. None where a time does not form."""
    h = oman_raw_hours(lat, lon, year, month0 + 1, day, asr_shadow)
    if not all(math.isfinite(v) for v in h):
        return None

    def minute(x):
        s = math.floor(x * 3600 + 0.5)  # JavaScript's Math.round
        return s // 60 + (1 if s % 60 >= 30 else 0) - OMAN_CLOCK
    return dict(zip(('fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'), (minute(v) for v in h)))


# ---------------------------------------------------------------- South Africa: the Muslim Judicial Council (Cape Town)
MJC_CLOCK = 120


def _mjc_fix(a, b):
    x = a - b * math.floor(a / b)
    return x + b if x < 0 else x


def _mjc_julian(year, month, day):
    if month <= 2:
        year -= 1
        month += 12
    a = math.floor(year / 100)
    b = 2 - a + math.floor(a / 4)
    return math.floor(365.25 * (year + 4716)) + math.floor(30.6001 * (month + 1)) + day + b - 1524.5


def _mjc_sun(jd):
    d = jd - 2451545.0
    g = _mjc_fix(357.529 + 0.98560028 * d, 360)
    q = _mjc_fix(280.459 + 0.98564736 * d, 360)
    lam = _mjc_fix(q + 1.915 * math.sin(g * RAD) + 0.02 * math.sin(2 * g * RAD), 360)
    e = 23.439 - 0.00000036 * d
    ra = math.atan2(math.cos(e * RAD) * math.sin(lam * RAD), math.cos(lam * RAD)) / RAD / 15
    return math.asin(math.sin(e * RAD) * math.sin(lam * RAD)) / RAD, q / 15 - _mjc_fix(ra, 24)


def mjc_shadow_declination(year, month, day):
    """The declination (degrees) the MJC's noon shadow is of: Spencer's series at the day of the year, a day on, in a year of 366."""
    g = 2 * math.pi * (datetime.date(year, month, day).timetuple().tm_yday + 1) / 366
    return (0.006918 - 0.399912 * math.cos(g) + 0.070257 * math.sin(g) - 0.006758 * math.cos(2 * g) + 0.000907 * math.sin(2 * g) - 0.002697 * math.cos(3 * g) + 0.00148 * math.sin(3 * g)) / RAD


def mjc_raw_hours(lat, lon, year, month, day, asr_shadow=1):
    """The six times in hours of UTC+2 (month 1-based), before rounding: the PrayTimes arithmetic, Muslim World League."""
    jdate = _mjc_julian(year, month, day) - lon / (15 * 24)

    def mid(t):
        return _mjc_fix(12 - _mjc_sun(jdate + t)[1], 24)

    def at(angle, t, ccw, noon=None):
        dec = _mjc_sun(jdate + t)[0]
        if noon is None:
            noon = mid(t)
        c = (-math.sin(angle * RAD) - math.sin(dec * RAD) * math.sin(lat * RAD)) / (math.cos(dec * RAD) * math.cos(lat * RAD))
        if not -1 <= c <= 1:
            return float('nan')
        h = math.acos(c) / RAD / 15
        return noon - h if ccw else noon + h
    asr_angle = -math.atan(1 / (asr_shadow + math.tan(abs(lat - mjc_shadow_declination(year, month, day)) * RAD))) / RAD
    raw = [at(18, 5 / 24, True), at(0.833, 6 / 24, True), mid(12 / 24), at(asr_angle, 0, False, mid(12 / 24)), at(0.833, 18 / 24, False), at(17, 18 / 24, False)]
    return [x + MJC_CLOCK / 60 - lon / 15 for x in raw]


def mjc_minutes(lat, lon, year, month0, day, asr_shadow=1):
    """On the MJC's minute (the nearest), minutes of UT. None where a time does not form."""
    h = mjc_raw_hours(lat, lon, year, month0 + 1, day, asr_shadow)
    if not all(math.isfinite(v) for v in h):
        return None
    return dict(zip(('fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'), (math.floor(v * 60 + 0.5) - MJC_CLOCK for v in h)))
