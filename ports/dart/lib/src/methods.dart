// The methods: Sweden and Diyanet (the Congress method), Morocco, Algeria,
// Indonesia, Türkiye Takvimi, Kazakhstan, Egypt, Brunei, Qatar, Kuwait, Jordan, Tatarstan, Russia's Central Muftiate, Albania, Bulgaria, Pakistan's Jamia Banuri Town, the United Arab Emirates, Iran's Institute of Geophysics, the United Kingdom's Wifaqul Ulama and Tunisia's Institut National de la Météorologie. A port of src/methods/*.ts — the TypeScript is the reference,
// docs/methods.md says what each does, and the vector check holds this to it.
//
// Every function takes a civil date with the month 0-based, as the TypeScript
// does, and gives minutes past 00:00 UT of that date.
import 'dart:math';

import 'sun.dart';

/// Whole days since 1970-01-01 of a civil date; a day past the month's end rolls over, as Date.UTC does.
int dayKey(int year, int month0, int day) => DateTime.utc(year, month0 + 1, day).millisecondsSinceEpoch ~/ 86400000;

int _yearOf(int key) => DateTime.fromMillisecondsSinceEpoch(key * 86400000, isUtc: true).year;

const int _j2000Days = 10957;

/// Days from J2000.0 (noon) of the date's 00:00 UT.
double _d0Of(int year, int month0, int day) => (dayKey(year, month0, day) - _j2000Days).toDouble() - 0.5;

class DayMinutes {
  double fajr, sunrise, dhuhr, asr, maghrib, isha;
  DayMinutes(this.fajr, this.sunrise, this.dhuhr, this.asr, this.maghrib, this.isha);

  bool get allFinite => [fajr, sunrise, dhuhr, asr, maghrib, isha].every((v) => v.isFinite);
  DayMinutes mapped(double Function(double) f) => DayMinutes(f(fajr), f(sunrise), f(dhuhr), f(asr), f(maghrib), f(isha));
}

// ---------------------------------------------------------------- Morocco

const double moroccoSunriseMargin = -1.0;
const double moroccoMaghribMargin = 1.8;

double moroccoDipEast(double heightM) => 0.32 + 0.025 * sqrt(max(heightM, 0.0));
double moroccoDipWest(double heightM) => 0.37 + 0.021 * sqrt(max(heightM, 0.0));

double _refractionFromTrue(double h) => (1.02 / tan((h + 10.3 / (h + 5.11)) * rad)) / 60;
double _refractionFromApparent(double h) => (1 / tan((h + 7.31 / (h + 4.4)) * rad)) / 60;

DayMinutes moroccoRawMinutes(double lat, double lon, int year, int month0, int day,
    {double? dipDeg, double asrShadow = 1.0, double? dipMaghribDeg}) {
  final dip = dipDeg ?? moroccoDipEast(0.0);
  final dipMaghrib = dipMaghribDeg ?? (dip + (moroccoDipWest(0.0) - moroccoDipEast(0.0)));
  final d0 = _d0Of(year, month0, day);
  SunPosition at(double t) => meeusApparentSun(d0 + t / 1440);
  var noon = 720 - 4 * lon;
  for (var i = 0; i < 3; i++) {
    noon = 720 - 4 * lon - at(noon).eot;
  }
  final sp = sin(lat * rad), cp = cos(lat * rad);
  final T = (d0 + noon / 1440) / 36525;
  final ma = (357.52911 + 35999.05029 * T) * rad;
  final horizon = -(34 / 60 + 0.26667 / (1.00014 - 0.016708 * cos(ma) - 0.00014 * cos(2 * ma)));
  double event(double alt, double sign, double start) {
    var t = start;
    for (var i = 0; i < 3; i++) {
      final s = at(t);
      final c = (sin(alt * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
      if (!(c.abs() <= 1)) return double.nan;
      t = 720 - 4 * lon - s.eot + (sign * 4 * acos(c)) / rad;
    }
    return t;
  }

  final noonDec = at(noon).dec;
  final noonTrue = 90 - (lat - noonDec / rad).abs();
  final noonApparent = noonTrue + _refractionFromTrue(noonTrue);
  final asrApparent = atan(1 / (asrShadow + 1 / tan(noonApparent * rad))) / rad;
  final asrTrue = asrApparent - _refractionFromApparent(asrApparent);
  return DayMinutes(
    event(-19.0, -1.0, noon - 420) - 0.5,
    event(horizon - dip, -1.0, noon - 360) + moroccoSunriseMargin,
    noon + 5,
    event(asrTrue, 1.0, noon + 200),
    event(horizon - dipMaghrib, 1.0, noon + 360) + moroccoMaghribMargin,
    event(-17.0, 1.0, noon + 420),
  );
}

/// On the minute; null where a time does not form.
DayMinutes? moroccoMinutes(double lat, double lon, int year, int month0, int day,
    {double? dipDeg, double asrShadow = 1.0, double? dipMaghribDeg}) {
  final r = moroccoRawMinutes(lat, lon, year, month0, day, dipDeg: dipDeg, asrShadow: asrShadow, dipMaghribDeg: dipMaghribDeg);
  return r.allFinite ? r.mapped((v) => (v + 0.5).floorToDouble()) : null;
}

// ---------------------------------------------------------------- Algeria

/// The six events before rounding; `maghrib` here is the sunset.
DayMinutes algeriaRawMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final d0 = _d0Of(year, month0, day);
  SunPosition at(double t) => noaaSun(d0 + t / 1440);
  var noon = 720 - 4 * lon;
  for (var i = 0; i < 3; i++) {
    noon = 720 - 4 * lon - at(noon).eot;
  }
  final transit = 720 - 4 * lon - at(noon).eot;
  final sp = sin(lat * rad), cp = cos(lat * rad);
  double event(double Function(double) altitudeOf, double sign, double start) {
    var t = start;
    for (var i = 0; i < 3; i++) {
      final dec = at(t).dec;
      final c = (sin(altitudeOf(dec) * rad) - sp * sin(dec)) / (cp * cos(dec));
      if (!(c.abs() <= 1)) return double.nan;
      t = transit + (sign * 4 * acos(c)) / rad;
    }
    return t;
  }

  // the signed noon shadow is a northern one: south of the equator, its length
  double asrAltitude(double dec) {
    final noonShadow = tan((lat - dec / rad) * rad);
    return atan(1 / (asrShadow + (lat >= 0 ? noonShadow : noonShadow.abs()))) / rad;
  }
  return DayMinutes(
    event((_) => -18.0, -1.0, noon - 420),
    event((_) => -0.833, -1.0, noon - 360),
    noon,
    event(asrAltitude, 1.0, noon + 200),
    event((_) => -0.833, 1.0, noon + 360),
    event((_) => -17.0, 1.0, noon + 420),
  );
}

/// Rounded up to the minute, Maghrib three minutes after sunset; null where a time does not form.
DayMinutes? algeriaMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final r = algeriaRawMinutes(lat, lon, year, month0, day, asrShadow: asrShadow);
  if (!r.allFinite) return null;
  r.maghrib += 3;
  return r.mapped((v) => (v - 1e-9).ceilToDouble());
}

// ---------------------------------------------------------------- Indonesia

DayMinutes kemenagRawMinutes(double lat, double lon, int year, int month0, int day,
    {bool highland = false, bool twilightDip = false, double asrShadow = 1.0}) {
  final d0 = _d0Of(year, month0, day);
  // the ministry's program takes Universal Time for the ephemeris' time: no ΔT
  SunPosition at(double t) => preciseApparentSun(d0 + t / 1440, 0.0);
  var noon = 720 - 4 * lon;
  for (var i = 0; i < 3; i++) {
    noon = 720 - 4 * lon - at(noon).eot;
  }
  final sp = sin(lat * rad), cp = cos(lat * rad);
  double hourAngle(double alt, double dec) {
    final c = (sin(alt * rad) - sp * sin(dec)) / (cp * cos(dec));
    return c.abs() <= 1 ? (4 * acos(c)) / rad : double.nan;
  }

  double event(double alt, double sign, double start) {
    var t = start;
    for (var i = 0; i < 3; i++) {
      final s = at(t);
      t = 720 - 4 * lon - s.eot + sign * hourAngle(alt, s.dec);
      if (!t.isFinite) return double.nan;
    }
    return t;
  }

  final twilight = twilightDip ? 1.0 : 0.0;
  final horizon = highland ? -2.0 : -1.0;
  final shadowDec = at(0.0).dec;
  final asrAlt = atan(1 / (asrShadow + tan((lat * rad - shadowDec).abs()))) / rad;
  var asr = noon + 200;
  for (var i = 0; i < 4; i++) {
    final s = at(asr);
    asr = 720 - 4 * lon - s.eot + hourAngle(asrAlt, s.dec);
  }
  return DayMinutes(
    event(-20 - twilight, -1.0, noon - 420) + 2,
    event(horizon, -1.0, noon - 360) + -3,
    noon + 3,
    asr + 2,
    event(horizon, 1.0, noon + 360) + 2,
    event(-18 - twilight, 1.0, noon + 420) + 2,
  );
}

DayMinutes? kemenagMinutes(double lat, double lon, int year, int month0, int day,
    {bool highland = false, bool twilightDip = false, double asrShadow = 1.0, List<double>? afternoon}) {
  final r = kemenagRawMinutes(lat, lon, year, month0, day, highland: highland, twilightDip: twilightDip, asrShadow: asrShadow);
  if (afternoon != null) {
    final pm = kemenagRawMinutes(afternoon[0], afternoon[1], year, month0, day,
        highland: highland, twilightDip: twilightDip, asrShadow: asrShadow);
    r.asr = pm.asr;
    r.maghrib = pm.maghrib;
    r.isha = pm.isha;
  }
  return r.allFinite ? r.mapped((v) => (v - 1e-9).ceilToDouble()) : null;
}

// ---------------------------------------------------------------- Türkiye Takvimi

const double _takvimSolsticeDeclination = 23.38;
const double _takvimHorizonMargin = 2.0;
const int _takvimHoldSearchDays = 200;

/// The calendar's temkin by its formula, minutes; a listed place carries its own.
double takvimTemkin(double lat, {double heightM = 250.0}) {
  final phi = min(lat.abs(), 62.0) * rad;
  const dec = _takvimSolsticeDeclination * rad;
  final depth = 0.8416 + 0.03924 * sqrt(max(0.0, heightM));
  double hourAngle(double alt) => acos(max(-1.0, min(1.0, (sin(alt * rad) - sin(phi) * sin(dec)) / (cos(phi) * cos(dec)))));
  return ((hourAngle(-depth) - hourAngle(0.0)) / rad) * 4;
}

/// The sun's events of a day at a point, minutes past the day's 00:00 UT; NaN where one does not happen.
class _TakvimEvents {
  final double lat, lon;
  final double _d0;
  late final double noon;
  late final double _noonDec;
  late final double _sp, _cp;

  _TakvimEvents(this.lat, this.lon, int key) : _d0 = (key - _j2000Days).toDouble() - 0.5 {
    var n = 720 - 4 * lon;
    for (var i = 0; i < 3; i++) {
      n = 720 - 4 * lon - preciseApparentSun(_d0 + n / 1440).eot;
    }
    noon = n;
    _noonDec = preciseApparentSun(_d0 + n / 1440).dec;
    _sp = sin(lat * rad);
    _cp = cos(lat * rad);
  }

  double event(double alt, double sign, double start) {
    var t = start;
    for (var i = 0; i < 3; i++) {
      final s = preciseApparentSun(_d0 + t / 1440);
      final c = (sin(alt * rad) - _sp * sin(s.dec)) / (_cp * cos(s.dec));
      if (!(c.abs() <= 1)) return double.nan;
      t = 720 - 4 * lon - s.eot + (sign * 4 * acos(c)) / rad;
    }
    return t;
  }

  double asr(double shadow) => event(atan(1 / (shadow + tan((lat * rad - _noonDec).abs()))) / rad, 1.0, noon + 200);
}

bool _takvimReaches19(double lat, double lon, int key) {
  final d0 = (key - _j2000Days).toDouble() - 0.5;
  double lowest(double d) => (lat + preciseApparentSun(d).dec / rad).abs() - 90;
  return min(lowest(d0 - lon / 360), lowest(d0 + 0.5)) <= -19;
}

/// The day whose night times stand for this one: itself, or the last before it whose night reached 19°.
int takvimHeldNight(double lat, double lon, int key) {
  for (var i = 0; i <= _takvimHoldSearchDays; i++) {
    if (_takvimReaches19(lat, lon, key - i)) return key - i;
  }
  return key;
}

/// The calendar's İmsâk before rounding (it is rounded down), minutes past 00:00 UT of the date.
double takvimRawImsak(double lat, double lon, int year, int month0, int day, {double? temkin}) {
  final key = dayKey(year, month0, day);
  final night = takvimHeldNight(lat, lon, key);
  final sun = _TakvimEvents(lat, lon, night);
  return sun.event(-19.0, -1.0, sun.noon - 420) - (temkin ?? takvimTemkin(lat));
}

/// The calendar's six times before rounding.
/// How many years back each published year of the calendar takes its sun from
/// (src/methods/turkiyeTakvimi.ts, WHICH YEAR'S SUN): 2027's is 2026's sun on
/// 2027's dates. A year not yet read follows the latest one read.
const Map<int, int> takvimSunYearsBack = {2026: 0, 2027: 1};
final int _takvimLatestRead = takvimSunYearsBack.keys.reduce((a, b) => a > b ? a : b);

/// The calendar's year a date is printed in (31 December is the next year's, once it is out).
int takvimYearOf(int year, int month0, int day) {
  final unpublished = _takvimLatestRead + 1;
  if (month0 == 11 && day == 31) return year + 1 == unpublished ? year : year + 1;
  if (month0 == 0 && day <= 2 && year == unpublished) return year - 1;
  return year;
}

/// The day whose sun the calendar computes the date with.
int takvimSunDay(int year, int month0, int day) {
  final cal = takvimYearOf(year, month0, day);
  final back = takvimSunYearsBack[cal] ?? (cal > _takvimLatestRead ? takvimSunYearsBack[_takvimLatestRead]! : 0);
  return dayKey(year - back, month0, day);
}

DayMinutes takvimRawMinutes(double lat, double lon, int year, int month0, int day, {double? temkin, double asrShadow = 1.0}) {
  final t = temkin ?? takvimTemkin(lat);
  final key = takvimSunDay(year, month0, day);
  final today = _TakvimEvents(lat, lon, key);
  final night = takvimHeldNight(lat, lon, key);
  final nightSun = night == key ? today : _TakvimEvents(lat, lon, night);
  final ishaNight = takvimHeldNight(lat, lon, key + 1);
  final ishaDay = ishaNight == key + 1 ? key : ishaNight - 1;
  final ishaSun = ishaDay == key ? today : _TakvimEvents(lat, lon, ishaDay);
  return DayMinutes(
    nightSun.event(-18.0, -1.0, nightSun.noon - 420),
    today.event(0.0, -1.0, today.noon - 360) - t - _takvimHorizonMargin,
    today.noon + t,
    today.asr(asrShadow) + t,
    today.event(0.0, 1.0, today.noon + 360) + t + _takvimHorizonMargin,
    ishaSun.event(-17.0, 1.0, ishaSun.noon + 420) + t,
  );
}

/// Rounded up to the minute; Fajr is the calendar's Sabâh. Null where a time does not form.
DayMinutes? takvimMinutes(double lat, double lon, int year, int month0, int day, {double? temkin, double asrShadow = 1.0}) {
  final r = takvimRawMinutes(lat, lon, year, month0, day, temkin: temkin, asrShadow: asrShadow);
  return r.allFinite ? r.mapped((v) => (v - 1e-9).ceilToDouble()) : null;
}

// ---------------------------------------------------------------- Kazakhstan

double _kzFix(double a, double b) => a - b * (a / b).floorToDouble();

double _kzJulian(int year, int month, int day) {
  var y = year.toDouble(), m = month.toDouble();
  if (month <= 2) {
    y -= 1;
    m += 12;
  }
  final a = (y / 100).floorToDouble();
  final b = 2 - a + (a / 4).floorToDouble();
  return (365.25 * (y + 4716)).floorToDouble() + (30.6001 * (m + 1)).floorToDouble() + day + b - 1524.5;
}

/// The method's sun: [declination (degrees), equation of time (hours)].
List<double> _kzSun(double jd) {
  final d = jd - 2451545.0;
  final g = _kzFix(357.529 + 0.98560028 * d, 360);
  final q = _kzFix(280.459 + 0.98564736 * d, 360);
  final l = _kzFix(q + 1.915 * sin(g * rad) + 0.02 * sin(2 * g * rad), 360);
  final e = 23.439 - 0.00000036 * d;
  final ra = atan2(cos(e * rad) * sin(l * rad), cos(l * rad)) / rad / 15;
  return [asin(sin(e * rad) * sin(l * rad)) / rad, q / 15 - _kzFix(ra, 24)];
}

/// The margin the Administration prints a place's day with: Alatau has the north's five minutes from 4 August to 31 December 2027.
double kazakhstanMarginOn(double lat, double lon, int year, int month0, int day) {
  final d = (year * 100 + month0) * 100 + day;
  if ((lat - 43.681261).abs() < 1e-4 && (lon - 77.116046).abs() < 1e-4 && d >= 20270704 && d <= 20271131) return 5.0;
  return kazakhstanMargin(lat);
}

double kazakhstanMargin(double lat) => lat >= 48 ? 5.0 : 3.0;

/// The six times before rounding.
DayMinutes kazakhstanRawMinutes(double lat, double lon, int year, int month0, int day) {
  final jd = _kzJulian(year, month0 + 1, day) - lon / 360;
  double midday(double t) => _kzFix(12 - _kzSun(jd + t)[1], 24);
  double at(double angle, double t, bool before) {
    final decl = _kzSun(jd + t)[0];
    final x = (-sin(angle * rad) - sin(decl * rad) * sin(lat * rad)) / (cos(decl * rad) * cos(lat * rad));
    if (!(x.abs() <= 1)) return double.nan;
    final h = acos(x) / rad / 15;
    return midday(t) + (before ? -h : h);
  }

  double asrAngle(double t) => -atan(1 / (2 + tan((lat - _kzSun(jd + t)[0]).abs() * rad))) / rad;
  var fajr = at(15.0, 5.0 / 24, true);
  final sunrise = at(0.833, 6.0 / 24, true);
  final dhuhr = midday(12.0 / 24);
  final asr = at(asrAngle(13.0 / 24), 13.0 / 24, false);
  final sunset = at(0.833, 18.0 / 24, false);
  var isha = at(15.0, 18.0 / 24, false);
  final portion = (15.0 / 60) * _kzFix(sunrise - sunset, 24);
  if (!fajr.isFinite || _kzFix(sunrise - fajr, 24) > portion) fajr = sunrise - portion;
  if (!isha.isFinite || _kzFix(isha - sunset, 24) > portion) isha = sunset + portion;
  final margin = kazakhstanMarginOn(lat, lon, year, month0, day);
  double ut(double h) => (h - lon / 15) * 60;
  return DayMinutes(ut(fajr), ut(sunrise) - margin, ut(dhuhr) + margin, ut(asr) + margin, ut(sunset) + margin, ut(isha));
}

/// Rounded to the nearest minute; Asr is the Hanafi one the table carries. Null where a time does not form.
DayMinutes? kazakhstanMinutes(double lat, double lon, int year, int month0, int day) {
  final r = kazakhstanRawMinutes(lat, lon, year, month0, day);
  return r.allFinite ? r.mapped((v) => (v + 0.5).floorToDouble()) : null;
}

// ---------------------------------------------------------------- Egypt

/// Before rounding: Meeus's sun at each time's own moment; Asr's noon shadow from the declination of local noon.
DayMinutes egyptRawMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final d0 = _d0Of(year, month0, day);
  SunPosition at(double t) => meeusApparentSun(d0 + t / 1440);
  var noon = 720 - 4 * lon;
  for (var i = 0; i < 3; i++) {
    noon = 720 - 4 * lon - at(noon).eot;
  }
  final sp = sin(lat * rad), cp = cos(lat * rad);
  final asrAltitude = atan(1 / (asrShadow + tan((lat * rad - at(noon).dec).abs()))) / rad;
  double event(double altitude, double sign, double start) {
    var t = noon + start;
    for (var i = 0; i < 4; i++) {
      final s = at(t);
      final c = (sin(altitude * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
      if (!(c.abs() <= 1)) return double.nan;
      t = 720 - 4 * lon - s.eot + (sign * 4 * acos(c)) / rad;
    }
    return t;
  }

  return DayMinutes(
    event(-19.5, -1.0, -420.0),
    event(-0.845, -1.0, -360.0),
    noon,
    event(asrAltitude, 1.0, 200.0),
    event(-0.845, 1.0, 360.0),
    event(-17.5, 1.0, 420.0),
  );
}

/// Rounded to the nearest minute. Null where a time does not form.
DayMinutes? egyptMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final r = egyptRawMinutes(lat, lon, year, month0, day, asrShadow: asrShadow);
  return r.allFinite ? r.mapped((v) => (v + 0.5).floorToDouble()) : null;
}

// ---------------------------------------------------------------- Brunei

const double bruneiLat = 4.892;
const double bruneiLon = 114.9355;

/// The whole minutes a district adds to the capital's table: those its longitude lies west of the capital's.
double bruneiDistrictMinutes(double lon) => max(0.0, ((bruneiLon - lon) * 4 + 0.5).floorToDouble());

/// Before rounding: the capital's table from Meeus's sun at 0h UT of the date, plus the district's minutes.
DayMinutes bruneiRawMinutes(double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final s = meeusApparentSun(_d0Of(year, month0, day));
  final add = bruneiDistrictMinutes(lon);
  final transit = 720 - 4 * bruneiLon - s.eot;
  final sp = sin(bruneiLat * rad), cp = cos(bruneiLat * rad);
  double event(double altitude, double sign) {
    final c = (sin(altitude * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
    return transit + (sign * 4 * acos(c)) / rad;
  }

  final asrAltitude = atan(1 / (asrShadow + tan((bruneiLat * rad - s.dec).abs()))) / rad;
  return DayMinutes(
    event(-20.0, -1.0) + add,
    event(-0.833, -1.0) + add,
    transit + 1.06 + add,
    event(asrAltitude, 1.0) + add,
    event(-0.833, 1.0) + add,
    event(-18.0, 1.0) + add,
  );
}

/// Rounded to the nearest minute.
DayMinutes? bruneiMinutes(double lon, int year, int month0, int day, {double asrShadow = 1.0}) =>
    bruneiRawMinutes(lon, year, month0, day, asrShadow: asrShadow).mapped((v) => (v + 0.5).floorToDouble());

// ---------------------------------------------------------------- Qatar

/// The year whose sun the kept table is computed with, and how far into its date (days).
const qatarSunYear = 2009;
const qatarSunAt = -0.28;
/// 1 Muharram 1448: Dhuhr and Asr carry their minute from here (month 0-based).
const qatarNewTimesFrom = [2026, 5, 16];
/// Ramadan as the House's calendar dates it (month 0-based), first and last day: Maghrib a minute later.
/// Maghrib a minute later on these days every year (month 0-based, day; first and last): the kept table's own.
const qatarKeptMaghrib = [
  [[8, 13], [8, 16]],
  [[8, 25], [8, 27]],
];
const qatarRamadan = [
  [[2025, 2, 1], [2025, 2, 29]],
  [[2026, 1, 18], [2026, 2, 19]],
  [[2027, 1, 8], [2027, 2, 8]],
  [[2028, 0, 28], [2028, 1, 25]],
];

/// Before rounding: the kept table: Meeus's sun of the same month and day of 2009, 6.7 hours before the date begins, at each time's own moment; Asr from noon's declination; margins -1, 0, +1, +1, +2 (Dhuhr and Asr from 16 June 2026; Maghrib a minute more in the House's Ramadan and on the September days the table carries by hand); Isha ninety minutes on the rounded Maghrib.
DayMinutes qatarRawMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final d0 = _d0Of(qatarSunYear, month0, day) + qatarSunAt;
  final sp = sin(lat * rad), cp = cos(lat * rad);
  var noonDec = 0.0;
  {
    var t = 720 - 4 * lon;
    for (var i = 0; i < 4; i++) {
      final s = meeusApparentSun(d0 + t / 1440);
      t = 720 - 4 * lon - s.eot;
      noonDec = s.dec;
    }
  }
  double event(double altitude, double sign, {bool asr = false}) {
    var t = 720 - 4 * lon;
    for (var i = 0; i < 4; i++) {
      final s = meeusApparentSun(d0 + t / 1440);
      final transit = 720 - 4 * lon - s.eot;
      if (sign == 0) {
        t = transit;
        continue;
      }
      final a = asr ? atan(1 / (asrShadow + tan((lat * rad - noonDec).abs()))) / rad : altitude;
      final c = (sin(a * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
      if (!(c.abs() <= 1)) return double.nan;
      t = transit + (sign * 4 * acos(c)) / rad;
    }
    return t;
  }

  final key = dayKey(year, month0, day);
  int k(List<int> a) => dayKey(a[0], a[1], a[2]);
  final late = key >= k(qatarNewTimesFrom) ? 1.0 : 0.0;
  final ramadan = qatarRamadan.any((r) => k(r[0]) <= key && key <= k(r[1])) ? 1.0 : 0.0;
  final md = month0 * 100 + day;
  final kept = qatarKeptMaghrib.any((r) => r[0][0] * 100 + r[0][1] <= md && md <= r[1][0] * 100 + r[1][1]) ? 1.0 : 0.0;
  final maghrib = event(-0.8333, 1.0) + 2 + ramadan + kept;
  return DayMinutes(
    event(-18.0, -1.0) - 1,
    event(-0.8333, -1.0),
    event(0.0, 0.0) + late,
    event(0.0, 1.0, asr: true) + late,
    maghrib,
    (maghrib + 0.5).floorToDouble() + 90,
  );
}

/// Rounded to the nearest minute. Null where a time does not form.
DayMinutes? qatarMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final r = qatarRawMinutes(lat, lon, year, month0, day, asrShadow: asrShadow);
  return r.allFinite ? r.mapped((v) => (v + 0.5).floorToDouble()) : null;
}

// ---------------------------------------------------------------- Kuwait

const double kuwaitLat = 29.33;
const double kuwaitLon = 48.005;
const int kuwaitTableYear = 1978;

/// The whole minutes an area adds to the city's table (west later, east earlier).
double kuwaitAreaMinutes(double lon) => ((kuwaitLon - lon) * 4 + 0.5).floorToDouble();

/// Before rounding: Kuwait City's table — the day of 1978, whatever the year — plus the area's minutes.
DayMinutes kuwaitRawMinutes(double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final d0 = _d0Of(kuwaitTableYear, month0, (month0 == 1 && day == 29) ? 28 : day);
  final add = kuwaitAreaMinutes(lon);
  SunPosition at(double t) => meeusApparentSun(d0 + t / 1440);
  var noon = 720 - 4 * kuwaitLon;
  for (var i = 0; i < 3; i++) {
    noon = 720 - 4 * kuwaitLon - at(noon).eot;
  }
  final sp = sin(kuwaitLat * rad), cp = cos(kuwaitLat * rad);
  final asrAltitude = atan(1 / (asrShadow + tan((kuwaitLat * rad - at(noon).dec).abs()))) / rad;
  double event(double altitude, double sign, double start) {
    var t = noon + start;
    for (var i = 0; i < 4; i++) {
      final s = at(t);
      final c = (sin(altitude * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
      t = 720 - 4 * kuwaitLon - s.eot + (sign * 4 * acos(c)) / rad;
    }
    return t;
  }

  return DayMinutes(
    event(-18.0, -1.0, -420.0) + add,
    event(-0.8333, -1.0, -360.0) + add,
    noon + add,
    event(asrAltitude, 1.0, 200.0) + 0.15 + add,
    event(-0.8333, 1.0, 360.0) + add,
    event(-17.5, 1.0, 420.0) + add,
  );
}

/// Rounded to the nearest minute.
DayMinutes? kuwaitMinutes(double lon, int year, int month0, int day, {double asrShadow = 1.0}) =>
    kuwaitRawMinutes(lon, year, month0, day, asrShadow: asrShadow).mapped((v) => (v + 0.5).floorToDouble());

// ---------------------------------------------------------------- Jordan

/// Before rounding: Morocco's kind of program with Jordan's figures — 18° and 18°, the zone's horizon allowances, its Fajr margin.
DayMinutes jordanRawMinutes(double lat, double lon, int year, int month0, int day,
    {double dipDeg = 0.0, double asrShadow = 1.0, double? dipMaghribDeg, double fajrMinutes = 0.0}) {
  final dipMaghrib = dipMaghribDeg ?? dipDeg;
  final d0 = _d0Of(year, month0, day);
  SunPosition at(double t) => meeusApparentSun(d0 + t / 1440);
  var noon = 720 - 4 * lon;
  for (var i = 0; i < 3; i++) {
    noon = 720 - 4 * lon - at(noon).eot;
  }
  final sp = sin(lat * rad), cp = cos(lat * rad);
  final T = (d0 + noon / 1440) / 36525;
  final ma = (357.52911 + 35999.05029 * T) * rad;
  final horizon = -(34.0 / 60 + 0.26667 / (1.00014 - 0.016708 * cos(ma) - 0.00014 * cos(2 * ma)));
  double event(double alt, double sign, double start) {
    var t = start;
    for (var i = 0; i < 3; i++) {
      final s = at(t);
      final c = (sin(alt * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
      if (!(c.abs() <= 1)) return double.nan;
      t = 720 - 4 * lon - s.eot + (sign * 4 * acos(c)) / rad;
    }
    return t;
  }

  final noonTrue = 90 - (lat - at(noon).dec / rad).abs();
  final noonApparent = noonTrue + _refractionFromTrue(noonTrue);
  final asrApparent = atan(1 / (asrShadow + 1 / tan(noonApparent * rad))) / rad;
  final asrTrue = asrApparent - _refractionFromApparent(asrApparent);
  return DayMinutes(
    event(-18.0, -1.0, noon - 420) + fajrMinutes,
    event(horizon - dipDeg, -1.0, noon - 360),
    noon,
    event(asrTrue, 1.0, noon + 200),
    event(horizon - dipMaghrib, 1.0, noon + 360),
    event(-18.0, 1.0, noon + 420),
  );
}

/// Rounded to the nearest minute. Null where a time does not form.
DayMinutes? jordanMinutes(double lat, double lon, int year, int month0, int day,
    {double dipDeg = 0.0, double asrShadow = 1.0, double? dipMaghribDeg, double fajrMinutes = 0.0}) {
  final r = jordanRawMinutes(lat, lon, year, month0, day, dipDeg: dipDeg, asrShadow: asrShadow, dipMaghribDeg: dipMaghribDeg, fajrMinutes: fajrMinutes);
  return r.allFinite ? r.mapped((v) => (v + 0.5).floorToDouble()) : null;
}

// ---------------------------------------------------------------- Tatarstan

/// As printed, whole minutes: the dawn at 18° rounded down, the rest rounded up, Asr at two shadows on the apparent sun, Isha at 15°; where the 18° twilight does not form, the dawn 121 minutes before sunrise and Isha 90 after Maghrib. Null where a time does not form.
DayMinutes? tatarstanMinutes(double lat, double lon, int year, int month0, int day, {double dipDeg = 0.0}) {
  final d0 = _d0Of(year, month0, day);
  SunPosition at(double t) => meeusApparentSun(d0 + t / 1440);
  var noon = 720 - 4 * lon;
  for (var i = 0; i < 3; i++) {
    noon = 720 - 4 * lon - at(noon).eot;
  }
  final sp = sin(lat * rad), cp = cos(lat * rad);
  double event(double alt, double sign) {
    var t = noon + sign * 300;
    var forms = true;
    for (var i = 0; i < 6; i++) {
      final s = at(t);
      final c = (sin(alt * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
      forms = c.abs() <= 1;
      t = 720 - 4 * lon - s.eot + (sign * 4 * acos(c.clamp(-1.0, 1.0))) / rad;
    }
    return forms ? t : double.nan;
  }

  // The hour angle held at its limit where the sun only grazes the altitude.
  double clamped(double alt, double sign) {
    var t = noon + sign * 300;
    for (var i = 0; i < 6; i++) {
      final s = at(t);
      final c = (sin(alt * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
      t = 720 - 4 * lon - s.eot + (sign * 4 * acos(c.clamp(-1.0, 1.0))) / rad;
    }
    return t;
  }

  // Revision 2: the 18° twilight forms if the sun gets that low at the lower
  // transit after (Isha) or before (the dawn) this noon, that moment's declination.
  bool reaches(double depression, double sign) {
    final dec = at(noon + sign * 720).dec;
    return sp * sin(dec) - cp * cos(dec) <= sin(-depression * rad);
  }

  final noonTrue = 90 - (lat - at(noon).dec / rad).abs();
  final noonApparent = noonTrue + _refractionFromTrue(noonTrue);
  final asrApparent = atan(1 / (2 + 1 / tan(noonApparent * rad))) / rad;
  final asr = event(asrApparent - _refractionFromApparent(asrApparent), 1.0);
  final rise = event(-(0.8333 + dipDeg), -1.0), sset = event(-(0.8333 + dipDeg), 1.0);
  if (!(rise.isFinite && sset.isFinite && asr.isFinite)) return null;
  final sunrise = rise.ceilToDouble(), maghrib = sset.ceilToDouble();
  final dawnForms = reaches(18.0, -1.0), duskForms = reaches(18.0, 1.0);
  return DayMinutes(
    dawnForms ? clamped(-18.0, -1.0).floorToDouble() : sunrise - 121,
    sunrise,
    noon.ceilToDouble(),
    asr.ceilToDouble(),
    maghrib,
    duskForms ? event(-15.0, 1.0).ceilToDouble() : maghrib + 90,
  );
}

// ---------------------------------------------------------------- Russia: the Central Muftiate

/// The six with margin and rounding, whole minutes; NaN where the sun does not reach a time's altitude.
DayMinutes _cdumPrinted(double lat, double lon, int year, int month0, int day) {
  final jd = _kzJulian(year, month0 + 1, day) - lon / 360;
  double midday(double t) => _kzFix(12 - _kzSun(jd + t)[1], 24);
  double at(double angle, double t, bool before) {
    final decl = _kzSun(jd + t)[0];
    final x = (-sin(angle * rad) - sin(decl * rad) * sin(lat * rad)) / (cos(decl * rad) * cos(lat * rad));
    if (!(x.abs() <= 1)) return double.nan;
    final h = acos(x) / rad / 15;
    return midday(t) + (before ? -h : h);
  }

  final asrAngle = -atan(1 / (2 + tan((lat - _kzSun(jd + 13.0 / 24)[0]).abs() * rad))) / rad;
  double minute(double h, double margin) => h.isFinite ? ((h - lon / 15) * 60 + margin + 0.5).floorToDouble() : double.nan;
  return DayMinutes(
    minute(at(18.0, 5.0 / 24, true), -2.0),
    minute(at(0.833, 6.0 / 24, true), -2.0),
    minute(midday(12.0 / 24), 2.0),
    minute(at(asrAngle, 13.0 / 24, false), 2.0),
    minute(at(0.833, 18.0 / 24, false), 2.0),
    minute(at(17.0, 18.0 / 24, false), 2.0),
  );
}

/// As printed, whole minutes: Kazakhstan's sun and arithmetic, Fajr at 18° and Isha at 17°, Asr at two shadows, 2 minutes' margin on every time and the nearest minute; where the twilight does not form, the 45th parallel's share of the night, on the printed minutes, cut to the minute. Null where the sun does not rise or set.
DayMinutes? cdumMinutes(double lat, double lon, int year, int month0, int day) {
  final p = _cdumPrinted(lat, lon, year, month0, day);
  if (!(p.sunrise.isFinite && p.dhuhr.isFinite && p.asr.isFinite && p.maghrib.isFinite)) return null;
  if (p.fajr.isFinite && p.isha.isFinite) return p;
  final r = _cdumPrinted(45.0, lon, year, month0, day);
  final night = 1440 - (p.maghrib - p.sunrise), there = 1440 - (r.maghrib - r.sunrise);
  return DayMinutes(
    p.fajr.isFinite ? p.fajr : p.sunrise - ((r.sunrise - r.fajr) * night / there).ceilToDouble(),
    p.sunrise,
    p.dhuhr,
    p.asr,
    p.maghrib,
    p.isha.isFinite ? p.isha : p.maghrib + ((r.isha - r.maghrib) * night / there).floorToDouble(),
  );
}

// ---------------------------------------------------------------- Albania and Bulgaria: a reference town's table

/// The town a table is computed at, when the day's sun is taken (days after 0h UT of the date), and the margins.
class TownTable {
  final double lat, lon, sunAt;
  final List<double> margins;
  const TownTable(this.lat, this.lon, this.sunAt, this.margins);
}

const albaniaTable = TownTable(41.3333, 19.8167, 0.0, [0.0, -7.0, 5.0, 4.0, 7.0, 0.0]);
const bulgariaTable = TownTable(42.708, 23.3219, -13.0 / 24, [-1.0, -7.0, 5.0, 4.0, 7.0, 0.0]);

/// The whole minutes a town adds to the reference town's table (west later, east earlier).
double townMinutes(TownTable table, double lon) => ((table.lon - lon) * 4 + 0.5).floorToDouble();

/// Before rounding: the reference town's table — the sun taken once for the whole day — plus the town's minutes.
DayMinutes townTableRawMinutes(TownTable table, double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final s = meeusApparentSun(_d0Of(year, month0, day) + table.sunAt);
  final add = townMinutes(table, lon);
  final noon = 720 - 4 * table.lon - s.eot;
  final sp = sin(table.lat * rad), cp = cos(table.lat * rad);
  double event(double altitude, double sign) {
    final c = (sin(altitude * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
    return noon + (sign * 4 * acos(c)) / rad;
  }

  final asrAltitude = atan(1 / (asrShadow + tan((table.lat * rad - s.dec).abs()))) / rad;
  final m = table.margins;
  return DayMinutes(
    event(-18.0, -1.0) + m[0] + add,
    event(-0.8333, -1.0) + m[1] + add,
    noon + m[2] + add,
    event(asrAltitude, 1.0) + m[3] + add,
    event(-0.8333, 1.0) + m[4] + add,
    event(-17.0, 1.0) + m[5] + add,
  );
}

/// Tirana's table, the sun taken at 0h UT of the date; rounded to the nearest minute.
DayMinutes? albaniaMinutes(double lon, int year, int month0, int day, {double asrShadow = 1.0}) =>
    townTableRawMinutes(albaniaTable, lon, year, month0, day, asrShadow: asrShadow).mapped((v) => (v + 0.5).floorToDouble());

/// The table is made once and reprinted every year: the sun is always this year's, on the same day of the year.
const bulgariaSunYear = 2026;

/// Sofia's table for a date of this year: the sun of the same day of the year in bulgariaSunYear.
TownTable bulgariaTableFor(int year) => TownTable(bulgariaTable.lat, bulgariaTable.lon,
    bulgariaTable.sunAt + (dayKey(bulgariaSunYear, 0, 1) - dayKey(year, 0, 1)).toDouble(), bulgariaTable.margins);

/// Sofia's reprinted table, the sun taken at 11h UT of the day before (of bulgariaSunYear); rounded to the nearest minute.
DayMinutes? bulgariaMinutes(double lon, int year, int month0, int day, {double asrShadow = 1.0}) =>
    townTableRawMinutes(bulgariaTableFor(year), lon, year, month0, day, asrShadow: asrShadow).mapped((v) => (v + 0.5).floorToDouble());

// ---------------------------------------------------------------- Pakistan: Jamia Banuri Town

/// As printed, whole minutes: Kazakhstan's sun and arithmetic, Fajr and Isha at 18°, the zenith as Dhuhr, Asr at two shadows (one where asked), no margins, the nearest minute. Null where a time does not form.
DayMinutes? banuriMinutes(double lat, double lon, int year, int month0, int day, {int asrShadow = 2}) {
  final jd = _kzJulian(year, month0 + 1, day) - lon / 360;
  double midday(double t) => _kzFix(12 - _kzSun(jd + t)[1], 24);
  double at(double angle, double t, bool before) {
    final decl = _kzSun(jd + t)[0];
    final x = (-sin(angle * rad) - sin(decl * rad) * sin(lat * rad)) / (cos(decl * rad) * cos(lat * rad));
    if (!(x.abs() <= 1)) return double.nan;
    final h = acos(x) / rad / 15;
    return midday(t) + (before ? -h : h);
  }

  final asrAngle = -atan(1 / (asrShadow + tan((lat - _kzSun(jd + 13.0 / 24)[0]).abs() * rad))) / rad;
  double minute(double h) => h.isFinite ? ((h - lon / 15) * 60 + 0.5).floorToDouble() : double.nan;
  final p = DayMinutes(
    minute(at(18.0, 5.0 / 24, true)),
    minute(at(0.833, 6.0 / 24, true)),
    minute(midday(12.0 / 24)),
    minute(at(asrAngle, 13.0 / 24, false)),
    minute(at(0.833, 18.0 / 24, false)),
    minute(at(18.0, 18.0 / 24, false)),
  );
  if (!(p.fajr.isFinite && p.sunrise.isFinite && p.dhuhr.isFinite && p.asr.isFinite && p.maghrib.isFinite && p.isha.isFinite)) return null;
  return p;
}

// ---------------------------------------------------------------- United Arab Emirates

/// Before rounding: Jordan's kind of program with the Emirates' figures — 18° and 18°, the zone's horizon allowances, its morning margin on Fajr and sunrise, Dhuhr two minutes after the transit, the noon shadow taken at Dhuhr.
DayMinutes uaeRawMinutes(double lat, double lon, int year, int month0, int day,
    {double dipDeg = 0.0, double asrShadow = 1.0, double? dipMaghribDeg, double morningMinutes = 0.0}) {
  final dipMaghrib = dipMaghribDeg ?? dipDeg;
  final d0 = _d0Of(year, month0, day);
  SunPosition at(double t) => meeusApparentSun(d0 + t / 1440);
  var noon = 720 - 4 * lon;
  for (var i = 0; i < 3; i++) {
    noon = 720 - 4 * lon - at(noon).eot;
  }
  final sp = sin(lat * rad), cp = cos(lat * rad);
  final T = (d0 + noon / 1440) / 36525;
  final ma = (357.52911 + 35999.05029 * T) * rad;
  final horizon = -(34.0 / 60 + 0.26667 / (1.00014 - 0.016708 * cos(ma) - 0.00014 * cos(2 * ma)));
  double event(double alt, double sign, double start) {
    var t = start;
    for (var i = 0; i < 3; i++) {
      final s = at(t);
      final c = (sin(alt * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
      if (!(c.abs() <= 1)) return double.nan;
      t = 720 - 4 * lon - s.eot + (sign * 4 * acos(c)) / rad;
    }
    return t;
  }

  final dhuhr = noon + 2;
  final sd = at(dhuhr);
  final noonTrue = asin(sp * sin(sd.dec) + cp * cos(sd.dec) * cos(((dhuhr - (720 - 4 * lon - sd.eot)) / 4) * rad)) / rad;
  final noonApparent = noonTrue + _refractionFromTrue(noonTrue);
  final asrApparent = atan(1 / (asrShadow + 1 / tan(noonApparent * rad))) / rad;
  final asrTrue = asrApparent - _refractionFromApparent(asrApparent);
  return DayMinutes(
    event(-18.0, -1.0, noon - 420) + morningMinutes,
    event(horizon - dipDeg, -1.0, noon - 360) + morningMinutes,
    dhuhr,
    event(asrTrue, 1.0, noon + 200),
    event(horizon - dipMaghrib, 1.0, noon + 360),
    event(-18.0, 1.0, noon + 420),
  );
}

/// Rounded to the nearest minute. Null where a time does not form.
DayMinutes? uaeMinutes(double lat, double lon, int year, int month0, int day,
    {double dipDeg = 0.0, double asrShadow = 1.0, double? dipMaghribDeg, double morningMinutes = 0.0}) {
  final r = uaeRawMinutes(lat, lon, year, month0, day, dipDeg: dipDeg, asrShadow: asrShadow, dipMaghribDeg: dipMaghribDeg, morningMinutes: morningMinutes);
  return r.allFinite ? r.mapped((v) => (v + 0.5).floorToDouble()) : null;
}

// ---------------------------------------------------------------- Iran: the Institute of Geophysics, Tehran

/// Before rounding: the Institute of Geophysics' plain program — Meeus's apparent sun iterated, Fajr 17.7°, sunrise −0.8333°, Dhuhr the transit, Asr at the noon shadow plus the lengths asked, Maghrib 4.5°, Isha 14°; no margins.
DayMinutes tehranRawMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final d0 = _d0Of(year, month0, day);
  SunPosition at(double t) => meeusApparentSun(d0 + t / 1440);
  var noon = 720 - 4 * lon;
  for (var i = 0; i < 3; i++) {
    noon = 720 - 4 * lon - at(noon).eot;
  }
  final sp = sin(lat * rad), cp = cos(lat * rad);
  double event(double alt, double sign, double start) {
    var t = start;
    for (var i = 0; i < 3; i++) {
      final s = at(t);
      final c = (sin(alt * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
      if (!(c.abs() <= 1)) return double.nan;
      t = 720 - 4 * lon - s.eot + (sign * 4 * acos(c)) / rad;
    }
    return t;
  }

  final asrAltitude = atan(1 / (asrShadow + tan((lat * rad - at(noon).dec).abs()))) / rad;
  return DayMinutes(
    event(-17.7, -1.0, noon - 420),
    event(-0.8333, -1.0, noon - 360),
    noon,
    event(asrAltitude, 1.0, noon + 200),
    event(-4.5, 1.0, noon + 380),
    event(-14.0, 1.0, noon + 420),
  );
}

/// Rounded to the nearest minute. Null where a time does not form.
DayMinutes? tehranMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final r = tehranRawMinutes(lat, lon, year, month0, day, asrShadow: asrShadow);
  return r.allFinite ? r.mapped((v) => (v + 0.5).floorToDouble()) : null;
}

// ---------------------------------------------------------------- Tunisia: the Institut National de la Météorologie

const List<double> tunisiaEotSeriesSeconds = [0.134, -0.095, -0.059, 0.082, 0.532, 0.661, -0.437, -0.13, 0.468, 0.7, 0.272, -0.01, -0.409];

/// Minutes the Institute's equation of time stands from Meeus's at `d` days from J2000.0: harmonics of the sun's mean longitude, the constant then (cos kL, sin kL) for k = 1…6.
double tunisiaEotRipple(double d) {
  final l = (280.46646 + (d / 36525) * 36000.76983) * rad;
  var s = tunisiaEotSeriesSeconds[0];
  for (var k = 1; k <= 6; k++) {
    s += tunisiaEotSeriesSeconds[2 * k - 1] * cos(k * l) + tunisiaEotSeriesSeconds[2 * k] * sin(k * l);
  }
  return s / 60;
}

const int tunisiaSunFrom = 2027;

/// The Institute's sun for a date in `year`: up to 2026 Meeus's with the Institute's equation-of-time ripple; from 2027 Meeus's without the aberration.
SunPosition tunisiaSun(double d, int year) {
  if (year >= tunisiaSunFrom) return meeusApparentSun(d, aberration: false);
  final s = meeusApparentSun(d);
  return SunPosition(s.dec, s.eot + tunisiaEotRipple(d));
}

/// Before rounding. The Institut National de la Météorologie's program — Meeus's apparent sun with the Institute's equation of time (a ripple of the sun's mean longitude, up to three seconds); Dhuhr seven minutes after the transit and Asr (plain geometry) on the sun of 0 h UT; Fajr and Isha at 18° and sunset at 0.8333° with the sun iterated at each time's own moment on the place's mean-time clock read as UT (four minutes later per degree east), the horizon lowered by the place's allowance; Maghrib two minutes after sunset. The sunrise mirrors the sunset and is not checked: the Institute gives none.
DayMinutes tunisiaRawMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0, double dipDeg = 0.0, double? dipSunsetDeg}) {
  final dipSunset = dipSunsetDeg ?? dipDeg;
  final d0 = _d0Of(year, month0, day);
  final sp = sin(lat * rad), cp = cos(lat * rad);
  final sun0 = tunisiaSun(d0, year);
  final noon0 = 720 - 4 * lon - sun0.eot;
  final ahead = 4 * lon;
  double event(double alt, double sign, double start) {
    var t = start;
    for (var i = 0; i < 3; i++) {
      final dm = d0 + (t + ahead) / 1440;
      final s = tunisiaSun(dm, year);
      final c = (sin(alt * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
      if (!(c.abs() <= 1)) return double.nan;
      t = 720 - 4 * lon - s.eot + (sign * 4 * acos(c)) / rad;
    }
    return t;
  }

  final asrAltitude = atan(1 / (asrShadow + tan((lat * rad - sun0.dec).abs())));
  final cAsr = (sin(asrAltitude) - sp * sin(sun0.dec)) / (cp * cos(sun0.dec));
  return DayMinutes(
    event(-18 - dipDeg, -1.0, noon0 - 400),
    event(-0.8333 - dipSunset, -1.0, noon0 - 360),
    noon0 + 7,
    cAsr.abs() <= 1 ? noon0 + (4 * acos(cAsr)) / rad : double.nan,
    event(-0.8333 - dipSunset, 1.0, noon0 + 360) + 2,
    event(-18 - dipDeg, 1.0, noon0 + 400),
  );
}

/// Rounded to the nearest minute. Null where a time does not form.
DayMinutes? tunisiaMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0, double dipDeg = 0.0, double? dipSunsetDeg}) {
  final r = tunisiaRawMinutes(lat, lon, year, month0, day, asrShadow: asrShadow, dipDeg: dipDeg, dipSunsetDeg: dipSunsetDeg);
  return r.allFinite ? r.mapped((v) => (v + 0.5).floorToDouble()) : null;
}

// ---------------------------------------------------------------- Saudi Arabia: the Umm al-Qura calendar

const double saudiFajr = 18.5;
const double saudiDeclinationHour = 21.0;
const List<List<String>> saudiRamadan = [
  ['2026-02-18', '2026-03-19'],
  ['2027-02-08', '2027-03-08'],
  ['2028-01-28', '2028-02-25'],
  ['2029-01-16', '2029-02-13'],
  ['2030-01-05', '2030-02-03'],
  ['2030-12-26', '2031-01-23'],
  ['2031-12-16', '2032-01-13'],
  ['2032-12-04', '2033-01-01'],
  ['2033-11-23', '2033-12-22'],
  ['2034-11-12', '2034-12-11'],
  ['2035-11-01', '2035-11-30'],
  ['2036-10-21', '2036-11-18'],
  ['2037-10-10', '2037-11-07'],
  ['2038-09-30', '2038-10-28'],
];
const Set<String> saudiPreviousDay = {
  '2026-01-23', '2026-02-21', '2026-02-22', '2026-03-23', '2026-04-21', '2026-05-20', '2026-05-21', '2026-06-19',
  '2026-07-18', '2026-07-19', '2026-08-17', '2026-09-15', '2026-09-16', '2026-10-15', '2026-11-13', '2026-11-14',
  '2026-12-12', '2026-12-13', '2027-01-11', '2027-02-09', '2027-02-10', '2027-03-11', '2027-04-09', '2027-04-10',
  '2027-05-09', '2027-06-07', '2027-06-08', '2027-07-06', '2027-07-07', '2027-08-05', '2027-09-03', '2027-09-04',
  '2027-10-03', '2027-11-01', '2027-11-02', '2027-12-01', '2027-12-30', '2027-12-31',
  '2028-01-28', '2028-01-29', '2028-02-27', '2028-03-27', '2028-03-28', '2028-04-26',
  '2028-05-25', '2028-05-26', '2028-06-24', '2028-07-23', '2028-07-24', '2028-08-21',
  '2028-08-22', '2028-09-20', '2028-10-19', '2028-10-20', '2028-11-18', '2028-12-17',
  '2028-12-18',
};

/// Before rounding. The Umm al-Qura calendar's service (Saudi Arabia): the precise apparent sun; Dhuhr the transit; Fajr 18.5° and Asr from the transit on the declination of 21 h UT; sunrise and Maghrib at −0.8333° iterated; a second's margin (two at sunrise), sunrise down and the rest up; Isha Maghrib + 90 (120 in its Ramadan); on SAUDI_PREVIOUS_DAY the day before's sun.
DayMinutes saudiRawMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final date = '${year.toString().padLeft(4, '0')}-${(month0 + 1).toString().padLeft(2, '0')}-${day.toString().padLeft(2, '0')}';
  final d0 = _d0Of(year, month0, saudiPreviousDay.contains(date) ? day - 1 : day);
  SunPosition at(double t) => preciseApparentSun(d0 + t / 1440);
  final sp = sin(lat * rad), cp = cos(lat * rad);
  double hourAngle(double alt, double dec) {
    final c = (sin(alt * rad) - sp * sin(dec)) / (cp * cos(dec));
    return c.abs() <= 1 ? 4 * acos(c) / rad : double.nan;
  }
  var transit = 720 - 4 * lon;
  for (var i = 0; i < 4; i++) {
    transit = 720 - 4 * lon - at(transit).eot;
  }
  final dayDec = at(saudiDeclinationHour * 60).dec;
  final asrAlt = atan(1 / (asrShadow + tan((lat * rad - dayDec).abs()))) / rad;
  double event(double alt, double sign) {
    var t = transit + sign * 360;
    for (var i = 0; i < 4; i++) {
      final s = at(t);
      t = 720 - 4 * lon - s.eot + sign * hourAngle(alt, s.dec);
    }
    return t;
  }
  final ramadan = saudiRamadan.any((r) => date.compareTo(r[0]) >= 0 && date.compareTo(r[1]) <= 0);
  final maghrib = event(-0.8333, 1) + 1.0 / 60;
  return DayMinutes(
    transit - hourAngle(-saudiFajr, dayDec) + 1.0 / 60,
    event(-0.8333, -1) + 2.0 / 60,
    transit + 1.0 / 60,
    transit + hourAngle(asrAlt, dayDec) + 1.0 / 60,
    maghrib,
    maghrib.isFinite ? maghrib.ceilToDouble() + (ramadan ? 120 : 90) : double.nan,
  );
}

/// On the minute the calendar prints: sunrise down, the rest up. Null where a time does not form.
DayMinutes? saudiMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final r = saudiRawMinutes(lat, lon, year, month0, day, asrShadow: asrShadow);
  if (!r.allFinite) return null;
  final out = r.mapped((v) => v.ceilToDouble());
  out.sunrise = r.sunrise.floorToDouble();
  return out;
}

// ---------------------------------------------------------------- United Kingdom: Wifaqul Ulama

/// Wifaqul Ulama's timetables: Fajr 18° (on the sun of 0h UT where the event's own does not reach it, else the middle of that date's sunset and the day before's sunrise), sunrise −0.8333°, Zuhr transit + 4, Asr on the noon shadow of the sun 90 minutes before 0h UT, Maghrib sunset + 5, Isha the earlier of 15° and a seventh of the night; nearest minute, the Shafi'i Asr rounded down. Null where a time does not form.
DayMinutes? wifaqMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 2.0}) {
  final sp = sin(lat * rad), cp = cos(lat * rad);
  double noonOf(double d0) {
    var noon = 720 - 4 * lon - meeusApparentSun(d0 + 720.0 / 1440).eot;
    for (var i = 0; i < 2; i++) {
      noon = 720 - 4 * lon - meeusApparentSun(d0 + noon / 1440).eot;
    }
    return noon;
  }

  double event(double d0, double alt, double sign, double start, [double? fixed]) {
    var t = start;
    for (var i = 0; i < 3; i++) {
      final s = meeusApparentSun(d0 + (fixed ?? t) / 1440);
      final c = (sin(alt * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
      if (!(c.abs() <= 1)) return double.nan;
      t = 720 - 4 * lon - s.eot + (sign * 4 * acos(c)) / rad;
    }
    return t;
  }

  final d0 = _d0Of(year, month0, day);
  final noon = noonOf(d0);
  final sunrise = event(d0, -0.8333, -1.0, noon - 360);
  final sunset = event(d0, -0.8333, 1.0, noon + 360);
  var fajr = event(d0, -18.0, -1.0, 0.0); // the first pass reads the sun at 0h UT
  if (!fajr.isFinite) fajr = event(d0, -18.0, -1.0, noon - 420, 0.0);
  if (!fajr.isFinite) fajr = (sunset + event(d0 - 1, -0.8333, -1.0, noonOf(d0 - 1) - 360)) / 2 - 720;
  final asrAltitude = atan(1 / (asrShadow + tan((lat * rad - meeusApparentSun(d0 - 90.0 / 1440).dec).abs()))) / rad;
  final asr = event(d0, asrAltitude, 1.0, noon + 200);
  final seventh = sunset + (event(d0 + 1, -0.8333, -1.0, noonOf(d0 + 1) - 360) + 1440 - sunset) / 7;
  final isha15 = event(d0, -15.0, 1.0, noon + 420);
  if (![fajr, sunrise, noon + 4, asr, sunset + 5, seventh].every((v) => v.isFinite)) return null;
  double near(double v) => (v + 0.5).floorToDouble();
  final isha = isha15.isFinite ? min(near(isha15), near(seventh)) : near(seventh);
  return DayMinutes(near(fajr), near(sunrise), near(noon + 4), asrShadow == 1.0 ? asr.floorToDouble() : near(asr), near(sunset + 5), isha);
}

// ---------------------------------------------------------------- Sweden and Diyanet: the Congress method

const double _riseSet = -0.833;
const double _fajrAngle = -18.0;
const double congressIshaDeg = 16.0;
const double diyanetIshaDeg = 17.0;
const double _temkinSunrise = -7.0, _temkinDhuhr = 5.0, _temkinAsr = 4.0, _temkinMaghrib = 7.0;
const double _floor = 300.0;
const double _band = 20.0;
const double _anchorSlack = 1.0;
const int _searchDays = 200;
const double _sunInstantS = -45.0;
const double _eotAddMin = 0.00176;
const double _dayMs = 86400000.0;

int _midsummerOf(int k) => dayKey(_yearOf(k), 5, 21);

double _eotResidualS(double l) =>
    0.033377 * sin(l) + 0.007721 * cos(l) - 0.000229 * sin(2 * l) + 0.004198 * cos(2 * l) - 0.02346 * sin(3 * l) - 0.026434 * cos(3 * l);

double _decResidualDeg(double l) =>
    -1.1539e-5 - 3.6174e-5 * sin(l) - 2.1101e-5 * cos(l) + 2.0235e-5 * sin(2 * l) - 2.2534e-5 * cos(2 * l);

SunPosition _congressSun(double utcMs) {
  final T = (utcMs / _dayMs - 10957.5) / 36525;
  final l0 = wrap360(280.46646 + T * (36000.76983 + 0.0003032 * T));
  final m = (357.52911 + T * (35999.05029 - 0.0001537 * T)) * rad;
  final c = (1.914602 - T * (0.004817 + 0.000014 * T)) * sin(m) +
      (0.019993 - 0.000101 * T) * sin(2 * m) +
      0.000289 * sin(3 * m);
  final om = (125.04 - 1934.136 * T) * rad;
  final ls = (280.4665 + 36000.7698 * T) * rad;
  final lm = (218.3165 + 481267.8813 * T) * rad;
  final nut = (9.2 * cos(om) + 0.57 * cos(2 * ls) + 0.1 * cos(2 * lm) - 0.09 * cos(2 * om)) / 3600;
  final eps = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60 + nut;
  final lam = (l0 + c) * rad;
  final ra = wrap360(atan2(cos(eps * rad) * sin(lam), cos(lam)) / rad);
  final dec = asin(sin(eps * rad) * sin(lam)) + _decResidualDeg(l0 * rad) * rad;
  final eot = (wrap360(l0 - ra + 180) - 180) * 4 + _eotAddMin - _eotResidualS(l0 * rad) / 60;
  return SunPosition(dec, eot);
}

class _Solar {
  final double lat;
  late final double dec;
  late final double transit;

  _Solar(int day, this.lat, double lon) {
    final s = _congressSun(day * _dayMs + _sunInstantS * 1000);
    dec = s.dec;
    transit = 720 - 4 * lon - s.eot;
  }

  double? _hourAngle(double alt) {
    final c = (sin(alt * rad) - sin(lat * rad) * sin(dec)) / (cos(lat * rad) * cos(dec));
    if (c < -1 || c > 1) return null;
    return (acos(c) / rad) * 4;
  }

  double? rising(double alt) {
    final h = _hourAngle(alt);
    return h == null ? null : transit - h;
  }

  double? setting(double alt) {
    final h = _hourAngle(alt);
    return h == null ? null : transit + h;
  }

  double? asr(double shadow) {
    final noonAlt = 90 - (lat - dec / rad).abs();
    if (noonAlt <= 0) return null;
    final alt = atan(1 / (shadow + tan((90 - noonAlt) * rad))) / rad;
    return setting(alt);
  }
}

class _RiseSet {
  final double sr, ss;
  final bool held;
  const _RiseSet(this.sr, this.ss, this.held);
}

class _Ramp {
  final int edge;
  final double t;
  final int? far;
  final bool bump;
  const _Ramp(this.edge, this.t, this.far, this.bump);
}

/// The method for one place and one year; what it needs of the year is worked out once.
class CongressYear {
  final double lat, lon;
  final int year;
  final int? clockOffset;
  final double _ishaAngle;
  final Map<int, _Solar> _solars = {};
  final Map<int, _RiseSet> _riseSets = {};
  final Map<String, _Ramp> _ramps = {};
  final Map<int, List<double>> _extremes = {};
  final Map<int, List<double>> _carried = {};
  bool _ratioDone = false;
  double? _ratio;
  bool _gapDone = false;
  List<int>? _gap;
  bool? _floors;

  CongressYear(this.lat, this.lon, this.year, {double ishaDeg = congressIshaDeg, this.clockOffset}) : _ishaAngle = -ishaDeg;

  _Solar _solarOf(int day) => _solars.putIfAbsent(day, () => _Solar(day, lat, lon));

  /// Printed sunrise and Maghrib with the five-hour floors.
  _RiseSet _riseSetOf(int day) {
    final cached = _riseSets[day];
    if (cached != null) return cached;
    final s = _solarOf(day);
    final dhuhr = s.transit + _temkinDhuhr;
    const half = _floor / 2;
    final rawSr = s.rising(_riseSet), rawSs = s.setting(_riseSet);
    double nsr, nss;
    if (_midsummerFloors(day)) {
      final e = _dhuhrExtremes(day);
      nsr = e[0] - 720 + half;
      nss = e[1] + 720 - half;
    } else {
      nsr = dhuhr - 720 + half;
      nss = dhuhr + 720 - half;
    }
    double sr, ss;
    if (rawSr == null || rawSs == null) {
      final noonUp = 90 - (lat - s.dec / rad).abs() > _riseSet;
      sr = noonUp ? nsr : dhuhr - half;
      ss = noonUp ? nss : dhuhr + half;
    } else {
      sr = rawSr + _temkinSunrise;
      ss = rawSs + _temkinMaghrib;
    }
    sr = max(min(sr, dhuhr - half), nsr);
    ss = min(max(ss, dhuhr + half), nss);
    var held = false;
    if (_midsummerFloors(day)) {
      final mid = _midsummerOf(day);
      if (day == mid) {
        held = true;
      } else if (day > mid) {
        final prev = _riseSetOf(day - 1);
        if (prev.held && ss > prev.ss) {
          ss = prev.ss;
          held = true;
        }
      }
    }
    final rs = _RiseSet(sr, ss, held);
    _riseSets[day] = rs;
    return rs;
  }

  double _dhuhrOf(int day) => _solarOf(day).transit + _temkinDhuhr;

  bool _maghribFloored(int day) {
    final s = _solarOf(day);
    final st = s.setting(_riseSet);
    if (st == null) return true;
    return st + _temkinMaghrib > s.transit + _temkinDhuhr + 720 - _floor / 2;
  }

  List<double> _dhuhrExtremes(int day) {
    final cached = _extremes[day];
    if (cached != null) return cached;
    final mid = _midsummerOf(day);
    List<double> out;
    if (day <= mid) {
      var maxRun = _dhuhrOf(day);
      if (_maghribFloored(day)) {
        var d = day - 1;
        while (d > day - 120 && _maghribFloored(d)) {
          maxRun = max(maxRun, _dhuhrOf(d));
          d -= 1;
        }
      }
      out = [max(_dhuhrOf(day), _dhuhrOf(mid)), min(maxRun, _dhuhrOf(mid))];
    } else {
      var hi = double.negativeInfinity, lo = double.infinity;
      for (var d = mid; d <= day; d++) {
        final v = _dhuhrOf(d);
        hi = max(hi, v);
        lo = min(lo, v);
      }
      out = [hi, lo];
    }
    _extremes[day] = out;
    return out;
  }

  bool _midsummerFloors(int day) {
    final cached = _floors;
    if (cached != null) return cached;
    final s = _solarOf(_midsummerOf(day));
    final sr = s.rising(_riseSet), ss = s.setting(_riseSet);
    final dhuhr = s.transit + _temkinDhuhr;
    const half = _floor / 2;
    bool result;
    if (sr == null || ss == null) {
      result = true;
    } else {
      final psr = max(sr + _temkinSunrise, dhuhr - 720 + half);
      final pss = min(ss + _temkinMaghrib, dhuhr + 720 - half);
      result = 1440 - (pss - psr) <= _floor + _anchorSlack;
    }
    _floors = result;
    return result;
  }

  double _night(int day) {
    final rs = _riseSetOf(day);
    return 1440 - (rs.ss - rs.sr);
  }

  double? _fajr18(int day) => _solarOf(day).rising(_fajrAngle);
  double? _isha16(int day) => _solarOf(day).setting(_ishaAngle);
  double? _trueTime(bool fajr, int day) => fajr ? _fajr18(day) : _isha16(day);

  List<int>? _gapDays() {
    if (_gapDone) return _gap;
    final mid = dayKey(year, 5, 21);
    List<int>? g;
    if (_fajr18(mid) != null) {
      final isha = _solarOf(mid).setting(-congressIshaDeg);
      g = (lat > 0 && isha != null && _carriedRaw(mid)[1] < isha) ? [mid, mid] : null;
    } else {
      var a = mid;
      while (_fajr18(a - 1) == null && mid - a < _searchDays) {
        a -= 1;
      }
      var b = mid;
      while (_fajr18(b + 1) == null && b - mid < _searchDays) {
        b += 1;
      }
      g = [a, b];
    }
    _gap = g;
    _gapDone = true;
    return g;
  }

  double? _ratioOf() {
    if (_ratioDone) return _ratio;
    var d = dayKey(year, 5, 21);
    var f = _fajr18(d);
    var steps = 0;
    while (f == null && steps < _searchDays) {
      d -= 1;
      f = _fajr18(d);
      steps += 1;
    }
    double? r;
    if (f != null) {
      final ss = _riseSetOf(d).ss;
      final s = f + 1440 - ss;
      r = s / 3 / _night(d);
    }
    _ratio = r;
    _ratioDone = true;
    return r;
  }

  List<double> _carriedRaw(int day) {
    final r = _ratioOf() ?? 0.0;
    final rs = _riseSetOf(day);
    final n = _night(day);
    return [rs.sr - r * (_fajrAngle / -congressIshaDeg) * n, rs.ss + r * n];
  }

  List<double> _carriedOf(int day) {
    final cached = _carried[day];
    if (cached != null) return cached;
    final mid = _midsummerOf(day);
    List<double> out;
    if (!_midsummerFloors(day) || day == mid) {
      out = _carriedRaw(day);
    } else if (day < mid) {
      final c = _carriedRaw(day);
      final m = _carriedOf(mid);
      out = [max(c[0], m[0]), min(c[1], m[1])];
    } else {
      var prev = _carriedOf(mid);
      for (var d = mid + 1; d < day; d++) {
        var c = _carried[d];
        if (c == null) {
          final raw = _carriedRaw(d);
          c = [max(raw[0], prev[0]), min(raw[1], prev[1])];
          _carried[d] = c;
        }
        prev = c;
      }
      final raw = _carriedRaw(day);
      out = [max(raw[0], prev[0]), min(raw[1], prev[1])];
    }
    _carried[day] = out;
    return out;
  }

  _Ramp? _rampOf(bool sideIn, bool fajr) {
    final gap = _gapDays();
    if (gap == null) return null;
    final cacheKey = (sideIn ? 'in' : 'out') + (fajr ? 'fajr' : 'isha');
    final cached = _ramps[cacheKey];
    if (cached != null) return cached;
    final edge = sideIn ? gap[0] : gap[1];
    final t0 = _carriedOf(edge)[fajr ? 0 : 1];
    final step = sideIn ? -1 : 1;
    int? far;
    final first = _trueTime(fajr, edge + step);
    var wrapped = false;
    final off = clockOffset;
    if (!sideIn && fajr && off != null && first != null) {
      wrapped = ((first + off) / 1440).floorToDouble() != ((t0 + off) / 1440).floorToDouble();
    }
    var d = edge + step;
    while (!wrapped && (d - edge).abs() < _searchDays) {
      final t = _trueTime(fajr, d);
      if (t != null && (t - t0).abs() <= _band) {
        far = d;
      } else if (far != null) {
        break;
      }
      d += step;
    }
    final r = _Ramp(edge, t0, far, wrapped);
    _ramps[cacheKey] = r;
    return r;
  }

  double? _rampAt(int day, bool sideIn, bool fajr) {
    final r = _rampOf(sideIn, fajr);
    if (r == null) return _trueTime(fajr, day);
    final far = r.far;
    if (far == null) return _trueTime(fajr, day);
    final inside = sideIn ? (far <= day && day < r.edge) : (r.edge < day && day <= far);
    if (!inside) return _trueTime(fajr, day);
    final sign = fajr ? 1.0 : -1.0;
    return r.t + (sign * _band * (day - r.edge).abs()) / (far - r.edge).abs();
  }

  DayMinutes times(int day, {double asrShadow = 1.0}) {
    final s = _solarOf(day);
    final rs = _riseSetOf(day);
    final dhuhr = s.transit + _temkinDhuhr;
    final rawAsr = s.asr(asrShadow);
    var asr = rawAsr == null ? dhuhr : rawAsr + _temkinAsr;
    asr = max(dhuhr, min(asr, rs.ss));
    var fajr = _fajr18(day), isha = _isha16(day);
    final gap = _gapDays();
    if (gap != null) {
      if (gap[0] <= day && day <= gap[1]) {
        final c = _carriedOf(day);
        fajr = c[0];
        isha = c[1];
        if (day == gap[0] || day == gap[1]) {
          final sideIn = day == gap[0];
          if (_rampOf(sideIn, true)?.bump == true) fajr = c[0] + _band;
          if (_rampOf(sideIn, false)?.bump == true) isha = c[1] - _band;
        }
      } else if (day < gap[0]) {
        fajr = _rampAt(day, true, true);
        isha = _rampAt(day, true, false);
      } else {
        fajr = _rampAt(day, false, true);
        isha = _rampAt(day, false, false);
      }
    }
    return DayMinutes(fajr ?? rs.sr - 60, rs.sr, dhuhr, asr, rs.ss, isha ?? rs.ss + 60);
  }
}

final Map<String, CongressYear> _years = {};

/// The Congress method's times, minutes past 00:00 UT of the date, unrounded.
DayMinutes congressMinutes(double lat, double lon, int year, int month0, int day,
    {double asrShadow = 1.0, double ishaDeg = congressIshaDeg, int? clockOffset}) {
  final key = '$lat|$lon|$year|$ishaDeg|$clockOffset';
  var cy = _years[key];
  if (cy == null) {
    if (_years.length >= 12) _years.remove(_years.keys.first);
    cy = CongressYear(lat, lon, year, ishaDeg: ishaDeg, clockOffset: clockOffset);
    _years[key] = cy;
  }
  return cy.times(dayKey(year, month0, day), asrShadow: asrShadow);
}

// ---------------------------------------------------------------- Norway: Islamsk Råd Norge (src/methods/norway.ts)

const double norwayMakkahLatitude = 21.424;
const double norwayNorthFromLatitude = 63.5;
const double norwayAllYearLatitude = 75.0;

/// lat, lon, year, month0, day: the last date the south's dawn is printed at one place within a second of the 300 s edge.
const List<List<num>> _norwayDawnPrintedThrough = [
  [60.405973, 5.782025, 2026, 3, 11],
];

/// NOAA's sun, the equation of time on the nutation-corrected obliquity.
SunPosition _nwSun(double d) {
  final t = d / 36525.0;
  final l0 = wrap360(280.46646 + t * (36000.76983 + 0.0003032 * t));
  final m = 357.52911 + t * (35999.05029 - 0.0001537 * t);
  final ecc = 0.016708634 - t * (0.000042037 + 0.0000001267 * t);
  final mr = m * rad;
  final c = (1.914602 - t * (0.004817 + 0.000014 * t)) * sin(mr) + (0.019993 - 0.000101 * t) * sin(2 * mr) + 0.000289 * sin(3 * mr);
  final om = (125.04 - 1934.136 * t) * rad;
  final lambda = l0 + c - 0.00569 - 0.00478 * sin(om);
  final eps = 23 + (26 + (21.448 - t * (46.815 + t * (0.00059 - t * 0.001813))) / 60) / 60 + 0.00256 * cos(om);
  final dec = asin(sin(eps * rad) * sin(lambda * rad));
  final ty = tan((eps * rad) / 2);
  final y = ty * ty;
  final l0r = l0 * rad;
  final eot = (4 / rad) *
      (y * sin(2 * l0r) - 2 * ecc * sin(mr) + 4 * ecc * y * sin(mr) * cos(2 * l0r) - 0.5 * y * y * sin(4 * l0r) - 1.25 * ecc * ecc * sin(2 * mr));
  return SunPosition(dec, eot);
}

double _nwRound(double x) => (x + 0.5).floorToDouble();

/// Rounded to the second, then down to the minute.
double _nwMinute(double t) => (_nwRound(t * 60) / 60).floorToDouble();
double _nwSecond(double t) => _nwRound(t * 60);
int _nwLastSunday(int year, int month0) {
  final last = dayKey(year, month0 + 1, 1) - 1;
  return last - (last + 4) % 7;
}

/// Norway's clock, minutes ahead of UT, for the whole of a civil date.
double norwayOffset(int key) {
  final y = _yearOf(key);
  return key >= _nwLastSunday(y, 2) && key < _nwLastSunday(y, 9) ? 120.0 : 60.0;
}

bool _nwSummerDhuhr(int key) {
  final y = _yearOf(key);
  return key >= dayKey(y, 2, 21) && key <= dayKey(y, 8, 20);
}

class _NwDay {
  final double lat, lon;
  final int key;
  late final double off, d0, sp, cp, dec, noon, sunrise, sunset, shadow1, shadow2;
  late final bool up;

  _NwDay(this.lat, this.lon, this.key) {
    off = norwayOffset(key);
    d0 = (key - _j2000Days).toDouble() - 0.5;
    sp = sin(lat * rad);
    cp = cos(lat * rad);
    final s = _nwSun(d0 + (720 - off) / 1440);
    dec = s.dec;
    noon = 720 - 4 * lon - s.eot;
    final h = hourAngle(-0.833, dec);
    sunrise = noon - h;
    sunset = noon + h;
    shadow1 = _shadow(1.0);
    shadow2 = _shadow(2.0);
    up = sp * sin(dec) + cp * cos(dec) > 0;
  }

  double hourAngle(double altitude, double dec) {
    final c = (sin(altitude * rad) - sp * sin(dec)) / (cp * cos(dec));
    return c.abs() <= 1 ? (4 * acos(c)) / rad : double.nan;
  }

  double _shadow(double k) => noon + hourAngle(atan(1 / (k + tan((lat * rad - dec).abs()))) / rad, dec);
  double decAt(double t) => _nwSun(d0 + t / 1440).dec;

  /// The south's twilight: from the day's declination, taken again at the moment found.
  double twilightSouth(double altitude, double sign) {
    var dc = dec;
    var t = double.nan;
    for (var k = 0; k < 4; k++) {
      t = noon + sign * hourAngle(altitude, dc);
      if (!t.isFinite) return double.nan;
      dc = decAt(t);
    }
    return t;
  }

  double _twilightNorth(double altitude, double sign) {
    var t = noon + sign * 720;
    for (var k = 0; k < 8; k++) {
      final h = hourAngle(altitude, decAt(t));
      if (!h.isFinite) return double.nan;
      t = noon + sign * h;
    }
    return t;
  }

  late final double dawn = _twilightNorth(-16.0, -1.0);
  late final double red = _twilightNorth(-15.0, 1.0);

  /// Their loop: the time rounded to the second before the declination is taken, stopping within 0.01 s.
  late final bool dawnUnsettled = _unsettled();
  bool _unsettled() {
    if (!dawn.isFinite) return false;
    double step(double t) => noon - hourAngle(-16.0, decAt(_nwRound(t * 60) / 60));
    var t = step(dawn);
    for (var k = 0; k < 30 && t.isFinite; k++) {
      final next = step(t);
      if ((next - t).abs() * 60 < 0.01) return false;
      t = next;
    }
    return true;
  }

  late final double low = _low();
  double _low() {
    final ld = decAt(noon - 720);
    return asin(sp * sin(ld) - cp * cos(ld)) / rad;
  }

  double _makkah(double altitude, double dec) {
    final ms = sin(norwayMakkahLatitude * rad), mc = cos(norwayMakkahLatitude * rad);
    return (4 * acos((sin(altitude * rad) - ms * sin(dec)) / (mc * cos(dec)))) / rad;
  }

  double _makkahTwilight(double sign) {
    var t = noon + sign * _makkah(-18.0, dec);
    for (var k = 0; k < 6; k++) {
      t = noon + sign * _makkah(-18.0, decAt(t));
    }
    return t - noon;
  }

  late final double makkahFajr = _makkahTwilight(-1.0);
  late final double makkahSunset = _makkah(-0.833, dec);
  late final double makkahIsha = _makkahTwilight(1.0);
}

/// A year of the south's times, minutes on Norway's clock: [fajr, sunrise, dhuhr, asr, maghrib, isha] per day.
List<List<double>> _nwSouthYear(double lat, double lon, int year) {
  final first = dayKey(year, 0, 1);
  final count = dayKey(year + 1, 0, 1) - first;
  final sol = dayKey(year, 5, 21) - first;
  final days = List.generate(count, (i) => _NwDay(lat, lon, first + i));
  final rawDawn = [for (final d in days) d.twilightSouth(-16.0, -1.0)];
  final rawRed = [for (final d in days) d.twilightSouth(-15.0, 1.0)];
  final dawn = List<double>.of(rawDawn);
  final red = List<double>.of(rawRed);
  bool moves(int i, int j) => rawDawn[i].isFinite && (_nwSecond(rawDawn[i]) - _nwSecond(rawDawn[j])).abs() <= 300;
  var kept = -1;
  for (final e in _norwayDawnPrintedThrough) {
    if (e[0] == lat && e[1] == lon && e[2] == year) kept = dayKey(year, e[3].toInt(), e[4].toInt()) - first;
  }
  for (var i = 1; i <= sol; i++) {
    if (moves(i, i - 1) || i == kept) continue;
    for (var k = i; k <= sol; k++) {
      dawn[k] = double.nan;
    }
    break;
  }
  for (var i = count - 2; i > sol; i--) {
    if (moves(i, i + 1)) continue;
    for (var k = i; k > sol; k--) {
      dawn[k] = double.nan;
    }
    break;
  }
  bool within(int i) => _nwSecond(rawRed[i]) <= 72000; // the red end has not passed 20:00:00 UT
  for (var i = 1; i <= sol; i++) {
    if (within(i - 1)) continue;
    for (var k = i; k <= sol; k++) {
      red[k] = double.nan;
    }
    break;
  }
  for (var i = count - 2; i > sol; i--) {
    if (within(i + 1)) continue;
    for (var k = i; k > sol; k--) {
      red[k] = double.nan;
    }
    break;
  }
  final out = List.generate(count, (i) {
    final s = days[i];
    return <double>[
      dawn[i].isFinite ? _nwMinute(dawn[i]) + s.off : double.nan,
      _nwMinute(s.sunrise) + s.off,
      _nwMinute(s.noon) + s.off + (_nwSummerDhuhr(first + i) ? 10 : 5),
      _nwMinute(s.off == 120 ? s.shadow1 : s.shadow2) + s.off,
      _nwMinute(s.sunset) + s.off + 5,
      red[i].isFinite ? _nwMinute(red[i]) + s.off : double.nan,
    ];
  });
  final fajr = [for (final o in out) o[0]];
  final isha = [for (final o in out) o[5]];
  int nearest(int i, List<double> values) {
    var j = i;
    if (i <= sol) {
      while (j >= 0 && !values[j].isFinite) {
        j--;
      }
    } else {
      while (j < count && !values[j].isFinite) {
        j++;
      }
    }
    return j;
  }

  for (var i = 0; i < count; i++) {
    if (!fajr[i].isFinite) {
      final j = nearest(i, fajr);
      out[i][0] = j >= 0 && j < count ? min(fajr[j], out[i][1] - 60) : double.nan;
    }
    if (!isha[i].isFinite) {
      final j = nearest(i, isha);
      if (j < 0 || j >= count) continue;
      final a = _nwSecond(rawRed[j]) / 60;
      final b = _nwSecond(days[sol].sunset) / 60 + 45;
      final line = (a + ((b - a) * (i - j)) / (sol - j)).floorToDouble() + days[i].off;
      out[i][5] = max(out[i][4] + 40, line);
    }
  }
  return out;
}

/// A year of the north's times, minutes on Norway's clock.
List<List<double>> _nwNorthYear(double lat, double lon, int year) {
  final first = dayKey(year, 0, 1);
  final count = dayKey(year + 1, 0, 1) - first;
  final days = <int, _NwDay>{};
  _NwDay at(int n) => days.putIfAbsent(n, () => _NwDay(lat, lon, n));
  double cut(_NwDay d) => (d.noon * 60).floorToDouble() / 60;
  double ordinarySunset(_NwDay d) => min(max(d.sunset.isFinite ? d.sunset : double.negativeInfinity, d.noon + 120), cut(d) + 480);
  double ordinaryFajr(_NwDay d) => max(d.dawn.isFinite ? d.dawn : double.negativeInfinity, cut(d) - 540);
  double ordinaryIsha(_NwDay d) => min(d.red.isFinite ? d.red : double.infinity, cut(d) + 540);
  double mSunset(_NwDay d) => d.noon + d.makkahSunset;
  double mFajr(_NwDay d) => d.noon + d.makkahFajr;
  double mIsha(_NwDay d) => d.noon + d.makkahIsha;
  double line(double a, double b, int k, int n) {
    final from = _nwRound(a * 60) / 60;
    final to = _nwRound(b * 60) / 60;
    return ((from + ((to - from) * k) / n) * 60).floorToDouble() / 60;
  }

  bool isShort(_NwDay d) => !d.sunset.isFinite || _nwSecond(d.sunset) - _nwSecond(d.noon) <= 7200;
  // the plan: [sunset, fajr, isha], NaN where the ordinary rule stands
  final plan = <int, List<double>>{};
  List<double> slot(int n) => plan.putIfAbsent(n, () => [double.nan, double.nan, double.nan]);

  // the light nights
  final sol = dayKey(year, 5, 21);
  bool hasDawn(_NwDay d) => d.low < -16 && d.dawn.isFinite && !d.dawnUnsettled;
  final flagged = <int>[];
  for (var n = first; n < first + count; n++) {
    final d = at(n);
    final own = hasDawn(d) && d.dawn + d.off >= 0;
    final next = at(n + 1);
    final following = hasDawn(next) && next.dawn + d.off < 0;
    if (own || following) continue;
    final seconds = d.noon * 60;
    if (!(seconds - seconds.floorToDouble() < 0.5)) continue;
    flagged.add(d.noon - 720 + d.off >= 0 ? n : n - 1);
  }
  final spring = flagged.where((n) => n < sol).toList();
  final autumn = flagged.where((n) => n >= sol).toList();
  if (spring.isNotEmpty && autumn.isNotEmpty) {
    final a = spring.reduce(min) + 14;
    final lastFlag = autumn.reduce(max);
    final f = lastFlag - 28;
    for (var n = a; n <= f + 14; n++) {
      final d = at(n);
      final p = slot(n);
      if (n <= a + 7) {
        p[0] = min(line(at(a).sunset, mSunset(at(a + 7)), n - a, 7), cut(d) + 480);
      } else if (n < f + 7) {
        p[0] = mSunset(d);
      } else {
        p[0] = min(line(mSunset(at(f + 7)), at(f + 14).sunset, n - (f + 7), 7), cut(d) + 480);
      }
      if (n >= a + 7 && n <= a + 14) {
        p[1] = line(at(a + 7).noon - 540, mFajr(at(a + 14)), n - (a + 7), 7);
        p[2] = line(at(a + 7).noon + 540, mIsha(at(a + 14)), n - (a + 7), 7);
      } else if (n > a + 14 && n < f - 1) {
        p[1] = mFajr(d);
        p[2] = mIsha(d);
      } else if (n >= f - 1 && n <= f + 6) {
        p[1] = line(mFajr(at(f - 1)), at(f + 6).noon - 540, n - (f - 1), 7);
        p[2] = line(mIsha(at(f - 1)), at(f + 6).noon + 540, n - (f - 1), 7);
      }
    }
    final after = at(lastFlag + 1);
    if (after.noon - 720 + after.off < 0) {
      final d = at(lastFlag);
      final p = slot(lastFlag);
      p[0] = mSunset(d);
      p[1] = mFajr(d);
      p[2] = mIsha(d);
    }
  }

  // the polar night: the winter that ends in this year, and the one that begins in it
  for (final y in [year - 1, year]) {
    final solstice = dayKey(y, 11, 21);
    final stamps = <int>[];
    for (var n = solstice - 80; n <= solstice + 80; n++) {
      final d = at(n);
      if (isShort(d)) stamps.add(d.noon + d.off >= 720 ? n : n - 1);
    }
    if (stamps.length < 61) continue;
    final a0 = stamps.reduce(min) - 15;
    final a1 = a0 + 30;
    final b0 = stamps.reduce(max) - 15;
    final b1 = b0 + 30;
    for (var n = max(a0, first); n <= min(b1, first + count - 1); n++) {
      final d = at(n);
      final p = slot(n);
      if (n <= a1) {
        final from = at(a0), to = at(a1);
        p[0] = line(ordinarySunset(from), mSunset(to), n - a0, 30);
        p[1] = line(ordinaryFajr(from), mFajr(to), n - a0, 30);
        p[2] = line(ordinaryIsha(from), mIsha(to), n - a0, 30);
      } else if (n < b0) {
        p[0] = mSunset(d);
        p[1] = mFajr(d);
        p[2] = mIsha(d);
      } else {
        final from = at(b0), to = at(b1);
        p[0] = line(mSunset(from), ordinarySunset(to), n - b0, 30);
        p[1] = line(mFajr(from), ordinaryFajr(to), n - b0, 30);
        p[2] = line(mIsha(from), ordinaryIsha(to), n - b0, 30);
      }
    }
  }

  return List.generate(count, (i) {
    final n = first + i;
    final d = at(n);
    final p = lat > norwayAllYearLatitude ? [mSunset(d), mFajr(d), mIsha(d)] : (plan[n] ?? [double.nan, double.nan, double.nan]);
    final planned = !p[0].isNaN;
    final floored = isShort(at(n + 1)) || !d.sunset.isFinite;
    final sunset = planned ? p[0] : (floored ? ordinarySunset(d) : min(d.sunset, cut(d) + 480));
    final half = ((_nwSecond(d.noon) + _nwSecond(sunset)) / 2).floorToDouble() / 60;
    final asr = floored || planned ? max(half, d.noon + 60) : half;
    final sunrise = d.sunrise.isFinite ? _nwMinute(d.sunrise) : (d.up ? _nwMinute(d.noon - 720) : _nwMinute(d.noon));
    return <double>[
      _nwMinute(p[1].isNaN ? ordinaryFajr(d) : p[1]) + d.off,
      sunrise + d.off,
      _nwMinute(d.noon) + d.off + (_nwSummerDhuhr(n) ? 10 : 5),
      _nwMinute(asr) + d.off,
      _nwMinute(sunset) + 5 + d.off,
      _nwMinute(p[2].isNaN ? ordinaryIsha(d) : p[2]) + d.off,
    ];
  });
}

final Map<String, List<List<double>>> _norwayYears = {};

/// Whole minutes of UT from the date's 00:00 UT. [method]: 3 the south, 2 the north; by latitude when null.
DayMinutes? norwayMinutes(double lat, double lon, int year, int month0, int day, {int? method}) {
  final m = method ?? (lat > norwayNorthFromLatitude ? 2 : 3);
  if (_norwayYears.length > 1024) _norwayYears.clear();
  final table = _norwayYears.putIfAbsent('$m|$lat|$lon|$year', () => m == 3 ? _nwSouthYear(lat, lon, year) : _nwNorthYear(lat, lon, year));
  final key = dayKey(year, month0, day);
  final c = table[key - dayKey(year, 0, 1)];
  if (!c.every((v) => v.isFinite)) return null;
  final off = norwayOffset(key);
  return DayMinutes(c[0] - off, c[1] - off, c[2] - off, c[3] - off, c[4] - off, c[5] - off);
}

// ---------------------------------------------------------------- Maldives: the Ministry of Islamic Affairs' table (src/methods/maldives.ts)

const int maldivesSunYear = 1970;
const int maldivesListYear = 2028;
const double _maldivesFajr = 19.2, _maldivesSunrise = 1.6, _maldivesMaghrib = 1.8, _maldivesIsha = 19.6;

/// Before rounding, minutes of UT: the sun of 1970 on the same month and day at 07:00 UT; the group's own minutes added.
DayMinutes maldivesRawMinutes(double lat, double lon, int month0, int day, List<double> minutes, {double asrShadow = 1.0}) {
  final days = (dayKey(maldivesSunYear, month0, day) - _j2000Days).toDouble();
  final s = preciseApparentSun(days - 5.0 / 24);
  final sp = sin(lat * rad), cp = cos(lat * rad);
  double hourAngle(double alt) {
    final c = (sin(alt * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
    return c.abs() <= 1 ? 4 * acos(c) / rad : double.nan;
  }

  final transit = 720 - 4 * lon - s.eot;
  final asrAlt = atan(1 / (asrShadow + tan((lat * rad - s.dec).abs()))) / rad;
  return DayMinutes(
    transit - hourAngle(-_maldivesFajr) + minutes[0],
    transit - hourAngle(-_maldivesSunrise) + minutes[1],
    transit + minutes[2],
    transit + hourAngle(asrAlt) + minutes[3],
    transit + hourAngle(-_maldivesMaghrib) + minutes[4],
    transit + hourAngle(-_maldivesIsha) + minutes[5],
  );
}

/// On the nearest minute, minutes of UT. The year is not used: the table is the same every year.
DayMinutes? maldivesMinutes(double lat, double lon, int year, int month0, int day, List<double> minutes, {double asrShadow = 1.0}) {
  final r = maldivesRawMinutes(lat, lon, month0, day, minutes, asrShadow: asrShadow);
  if (!r.allFinite) return null;
  return r.mapped((v) => (v + 0.5).floorToDouble());
}


// ---------------------------------------------------------------- Sri Lanka: the All Ceylon Jamiyyathul Ulama's table (src/methods/srilanka.ts)

const int srilankaSunYear = 1972;
const int srilankaListYear = 2028;
const double _srilankaFajr = 20.1, _srilankaSunrise = 1.55, _srilankaMaghrib = 1.5, _srilankaIsha = 18.25;

/// Before rounding, minutes of UT: the sun of 1972 on the same month and day at 12:00 UT; the zone's own minutes added.
DayMinutes srilankaRawMinutes(double lat, double lon, int month0, int day, List<double> minutes, {double asrShadow = 1.0}) {
  final days = (dayKey(srilankaSunYear, month0, day) - _j2000Days).toDouble();
  final s = preciseApparentSun(days);
  final sp = sin(lat * rad), cp = cos(lat * rad);
  double hourAngle(double alt) {
    final c = (sin(alt * rad) - sp * sin(s.dec)) / (cp * cos(s.dec));
    return c.abs() <= 1 ? 4 * acos(c) / rad : double.nan;
  }

  final transit = 720 - 4 * lon - s.eot;
  final asrAlt = atan(1 / (asrShadow + tan((lat * rad - s.dec).abs()))) / rad;
  return DayMinutes(
    transit - hourAngle(-_srilankaFajr) + minutes[0],
    transit - hourAngle(-_srilankaSunrise) + minutes[1],
    transit + minutes[2],
    transit + hourAngle(asrAlt) + (asrShadow == 2 && minutes.length > 6 ? minutes[6] : minutes[3]),
    transit + hourAngle(-_srilankaMaghrib) + minutes[4],
    transit + hourAngle(-_srilankaIsha) + minutes[5],
  );
}

/// On the nearest minute, minutes of UT. The year is not used: the table is the same every year.
DayMinutes? srilankaMinutes(double lat, double lon, int year, int month0, int day, List<double> minutes, {double asrShadow = 1.0}) {
  final r = srilankaRawMinutes(lat, lon, month0, day, minutes, asrShadow: asrShadow);
  if (!r.allFinite) return null;
  return r.mapped((v) => (v + 0.5).floorToDouble());
}
// ---------------------------------------------------------------- Oman

const double omanClock = 240; // UTC+4, minutes

/// The six times in hours of UTC+4 (month 1-based), before rounding, as the Ministry's app computes them.
List<double> omanRawHours(double lat, double lon, int year, int month, int day, {double asrShadow = 1.0}) {
  const r = pi / 180;
  double tr(double x) => x.truncateToDouble();
  double fl(double x) => x.floorToDouble();
  final y = year.toDouble(), m = month.toDouble(), d = day.toDouble();
  final n = 367 * y - tr((y + tr((m + 9) / 12)) * 1.75) + tr((m / 9) * 275) + d - 730531.5;
  final meanLon = (0.9856474 * n + 280.461).remainder(360);
  final anomaly = (n * 0.9856003 + 357.528).remainder(360);
  final lam = meanLon + sin(anomaly * r) * 1.915 + sin(anomaly * 2 * r) * 0.02;
  final obl = 23.439 - n * 4e-7;
  final a = atan(cos(obl * r) * tan(lam * r)) / r;
  final a360 = a - fl(a / 360) * 360;
  final alpha = a360 + (fl(lam / 90) - fl(a360 / 90)) * 90;
  final g = n * 0.985647352 + 100.46;
  final sidereal = g - fl(g / 360) * 360;
  final dec = asin(sin(obl * r) * sin(lam * r)) / r;
  final h = alpha - sidereal - fl((alpha - sidereal) / 360) * 360;
  final transit = (h - lon) / 15 + omanClock / 60;
  final noonAlt = asin(sin(lat * r) * sin(dec * r) + cos(lat * r) * cos(dec * r)) / r;
  final asrZenith = 90 - atan(1 / (1 / tan(noonAlt * r) + asrShadow)) / r;
  double ha(double alt) {
    final c = (sin(alt) - sin(dec * r) * sin(lat * r)) / (cos(dec * r) * cos(lat * r));
    return acos(c) / r / 15;
  }
  final asr = ha((90 - asrZenith) * r), rise = ha(-0.01454441043328608), tw = ha(-0.3141592653589793);
  const mm = 5.0 / 60;
  return [transit - tw, transit - rise, transit + mm, transit + mm + asr, transit + rise + mm, transit + tw];
}

/// On the Ministry's minute (the nearest second, then up from 30 seconds), minutes of UT. Null where a time does not form.
DayMinutes? omanMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final h = omanRawHours(lat, lon, year, month0 + 1, day, asrShadow: asrShadow);
  if (h.any((v) => !v.isFinite)) return null;
  double minute(double x) {
    final s = (x * 3600 + 0.5).floorToDouble();
    final sec = s - (s / 60).floorToDouble() * 60;
    return (s / 60).floorToDouble() + (sec >= 30 ? 1 : 0) - omanClock;
  }
  return DayMinutes(minute(h[0]), minute(h[1]), minute(h[2]), minute(h[3]), minute(h[4]), minute(h[5]));
}

// ---------------------------------------------------------------- South Africa: the Muslim Judicial Council (Cape Town)
const double mjcClock = 120;

double _mjcFix(double a, double b) {
  final x = a - b * (a / b).floorToDouble();
  return x < 0 ? x + b : x;
}

double _mjcJulian(int year, int month, int day) {
  var y = year.toDouble(), m = month.toDouble();
  if (month <= 2) {
    y -= 1;
    m += 12;
  }
  final a = (y / 100).floorToDouble();
  final b = 2 - a + (a / 4).floorToDouble();
  return (365.25 * (y + 4716)).floorToDouble() + (30.6001 * (m + 1)).floorToDouble() + day + b - 1524.5;
}

List<double> _mjcSun(double jd) {
  const r = pi / 180;
  final d = jd - 2451545.0;
  final g = _mjcFix(357.529 + 0.98560028 * d, 360);
  final q = _mjcFix(280.459 + 0.98564736 * d, 360);
  final l = _mjcFix(q + 1.915 * sin(g * r) + 0.02 * sin(2 * g * r), 360);
  final e = 23.439 - 0.00000036 * d;
  final ra = atan2(cos(e * r) * sin(l * r), cos(l * r)) / r / 15;
  return [asin(sin(e * r) * sin(l * r)) / r, q / 15 - _mjcFix(ra, 24)];
}

/// The declination (degrees) the MJC's noon shadow is of: Spencer's series at the day of the year, a day on, in a year of 366.
double mjcShadowDeclination(int year, int month, int day) {
  final g = 2 * pi * (_mjcJulian(year, month, day) - _mjcJulian(year, 1, 1) + 2) / 366;
  return (0.006918 - 0.399912 * cos(g) + 0.070257 * sin(g) - 0.006758 * cos(2 * g) + 0.000907 * sin(2 * g) - 0.002697 * cos(3 * g) + 0.00148 * sin(3 * g)) / (pi / 180);
}

/// The six times in hours of UTC+2 (month 1-based), before rounding: the PrayTimes arithmetic, Muslim World League.
List<double> mjcRawHours(double lat, double lon, int year, int month, int day, {double asrShadow = 1.0}) {
  const r = pi / 180;
  final jdate = _mjcJulian(year, month, day) - lon / (15 * 24);
  double mid(double t) => _mjcFix(12 - _mjcSun(jdate + t)[1], 24);
  double at(double angle, double t, bool ccw, [double? given]) {
    final dec = _mjcSun(jdate + t)[0];
    final noon = given ?? mid(t);
    final c = (-sin(angle * r) - sin(dec * r) * sin(lat * r)) / (cos(dec * r) * cos(lat * r));
    if (!(c >= -1 && c <= 1)) return double.nan;
    final h = acos(c) / r / 15;
    return ccw ? noon - h : noon + h;
  }
  final asrAngle = -atan(1 / (asrShadow + tan((lat - mjcShadowDeclination(year, month, day)).abs() * r))) / r;
  final raw = [at(18, 5 / 24, true), at(0.833, 6 / 24, true), mid(12 / 24), at(asrAngle, 0, false, mid(12 / 24)), at(0.833, 18 / 24, false), at(17, 18 / 24, false)];
  return [for (final x in raw) x + mjcClock / 60 - lon / 15];
}

/// On the MJC's minute (the nearest), minutes of UT. Null where a time does not form.
DayMinutes? mjcMinutes(double lat, double lon, int year, int month0, int day, {double asrShadow = 1.0}) {
  final h = mjcRawHours(lat, lon, year, month0 + 1, day, asrShadow: asrShadow);
  if (h.any((v) => !v.isFinite)) return null;
  double minute(double x) => (x * 60 + 0.5).floorToDouble() - mjcClock;
  return DayMinutes(minute(h[0]), minute(h[1]), minute(h[2]), minute(h[3]), minute(h[4]), minute(h[5]));
}
