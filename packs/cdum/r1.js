/* mihrab-methods — method pack: cdum, revision 1. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */
var __mihrabPack = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
  var __commonJS = (cb, mod) => function __require() {
    try {
      return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
    } catch (e) {
      throw mod = 0, e;
    }
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);
  var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);

  // left-out:method
  var require_method = __commonJS({
    "left-out:method"(exports, module) {
      module.exports = {};
    }
  });

  // src/pack-entry.ts
  var pack_entry_exports = {};
  __export(pack_entry_exports, {
    default: () => pack_entry_default
  });

  // src/data/generated/cdumCities.ts
  var data = [{ "id": 1, "name": "Moscow", "ru": "\u041C\u043E\u0441\u043A\u0432\u0430", "lat": 55.756, "lon": 37.618, "tz": "Europe/Moscow" }, { "id": 2, "name": "Saint Petersburg", "ru": "\u0421\u0430\u043D\u043A\u0442-\u041F\u0435\u0442\u0435\u0440\u0431\u0443\u0440\u0433", "lat": 59.939, "lon": 30.316, "tz": "Europe/Moscow" }, { "id": 3, "name": "Astrakhan", "ru": "\u0410\u0441\u0442\u0440\u0430\u0445\u0430\u043D\u044C", "lat": 46.348, "lon": 48.034, "tz": "Europe/Astrakhan" }, { "id": 4, "name": "Volgograd", "ru": "\u0412\u043E\u043B\u0433\u043E\u0433\u0440\u0430\u0434", "lat": 48.707, "lon": 44.517, "tz": "Europe/Volgograd" }, { "id": 5, "name": "Kirov", "ru": "\u041A\u0438\u0440\u043E\u0432", "lat": 58.603, "lon": 49.668, "tz": "Europe/Kirov" }, { "id": 6, "name": "Yekaterinburg", "ru": "\u0415\u043A\u0430\u0442\u0435\u0440\u0438\u043D\u0431\u0443\u0440\u0433", "lat": 56.839, "lon": 60.605, "tz": "Asia/Yekaterinburg" }, { "id": 7, "name": "Izhevsk", "ru": "\u0418\u0436\u0435\u0432\u0441\u043A", "lat": 56.853, "lon": 53.212, "tz": "Europe/Samara" }, { "id": 8, "name": "Yoshkar-Ola", "ru": "\u0419\u043E\u0448\u043A\u0430\u0440-\u041E\u043B\u0430", "lat": 56.634, "lon": 47.9, "tz": "Europe/Moscow" }, { "id": 9, "name": "Chelyabinsk", "ru": "\u0427\u0435\u043B\u044F\u0431\u0438\u043D\u0441\u043A", "lat": 55.16, "lon": 61.403, "tz": "Asia/Yekaterinburg" }, { "id": 10, "name": "Kurgan", "ru": "\u041A\u0443\u0440\u0433\u0430\u043D", "lat": 55.441, "lon": 65.344, "tz": "Asia/Yekaterinburg" }, { "id": 11, "name": "Orenburg", "ru": "\u041E\u0440\u0435\u043D\u0431\u0443\u0440\u0433", "lat": 51.768, "lon": 55.097, "tz": "Asia/Yekaterinburg" }, { "id": 12, "name": "Penza", "ru": "\u041F\u0435\u043D\u0437\u0430", "lat": 53.195, "lon": 45.018, "tz": "Europe/Moscow" }, { "id": 13, "name": "Perm", "ru": "\u041F\u0435\u0440\u043C\u044C", "lat": 58.01, "lon": 56.229, "tz": "Asia/Yekaterinburg" }, { "id": 14, "name": "Rostov-on-Don", "ru": "\u0420\u043E\u0441\u0442\u043E\u0432-\u043D\u0430-\u0414\u043E\u043D\u0443", "lat": 47.223, "lon": 39.719, "tz": "Europe/Moscow" }, { "id": 15, "name": "Samara", "ru": "\u0421\u0430\u043C\u0430\u0440\u0430", "lat": 53.196, "lon": 50.101, "tz": "Europe/Samara" }, { "id": 16, "name": "Ulyanovsk", "ru": "\u0423\u043B\u044C\u044F\u043D\u043E\u0432\u0441\u043A", "lat": 54.312, "lon": 48.396, "tz": "Europe/Ulyanovsk" }, { "id": 17, "name": "Khabarovsk", "ru": "\u0425\u0430\u0431\u0430\u0440\u043E\u0432\u0441\u043A", "lat": 48.481, "lon": 135.072, "tz": "Asia/Vladivostok" }, { "id": 18, "name": "Cheboksary", "ru": "\u0427\u0435\u0431\u043E\u043A\u0441\u0430\u0440\u044B", "lat": 56.139, "lon": 47.24, "tz": "Europe/Moscow" }];
  var cdumCities_default = data;

  // left-out:corrections
  var corrections_default = { from: "", to: "", points: {} };

  // left-out:certification
  var certification_default = null;

  // src/methods/revisions.ts
  var METHOD_REVISION = {
    sweden: 1,
    diyanet: 2,
    morocco: 3,
    algeria: 1,
    indonesia: 2,
    turkiyetakvimi: 2,
    kazakhstan: 1,
    egypt: 1,
    brunei: 1,
    qatar: 3,
    kuwait: 1,
    jordan: 1,
    tatarstan: 1,
    cdum: 1,
    albania: 1,
    bulgaria: 2,
    banuri: 1,
    uae: 1,
    tehran: 1,
    wifaq: 2,
    tunisia: 5,
    saudi: 1,
    norway: 1,
    maldives: 1,
    oman: 1,
    srilanka: 1,
    iggo: 1,
    mjc: 1
  };

  // src/core/correctionList.ts
  var pointKey = (lat, lon) => `${lat.toFixed(3)},${lon.toFixed(3)}`;
  var isoOf = (y, m0, d) => `${y}-${String(m0 + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  var CorrectionList = class {
    constructor(source) {
      __publicField(this, "source", source);
      __publicField(this, "index", null);
    }
    load() {
      var _a;
      if (this.index) return this.index;
      const index = /* @__PURE__ */ new Map();
      for (const [point, list] of Object.entries(this.source.points)) {
        const byDate = /* @__PURE__ */ new Map();
        for (const e of list) {
          const [date, key, step] = e.split(" ");
          const c = (_a = byDate.get(date)) != null ? _a : {};
          c[key] = Number(step);
          byDate.set(date, c);
        }
        index.set(point, byDate);
      }
      return this.index = index;
    }
    /**
     * The minutes to add to the point's printed times on a date (month 0-based), if any.
     *
     * `repeatsYear`: the authority's table is reprinted every year, day of the year for day of the
     * year, and its method takes that year's sun (Bulgaria: BULGARIA_SUN_YEAR). Outside the list's
     * span the list then answers with that year's entry for the same day of the year — the same
     * minutes the table moves, because it is the same table. Inside the span, the date's own.
     *
     * `monthDay`: the table is reprinted by the month and the day instead (the Maldives), so a date
     * outside the span is looked up as the same month and day in `repeatsYear` — a leap year, for
     * 29 February.
     */
    correction(lat, lon, year, month, day, repeatsYear, monthDay = false) {
      var _a;
      let date = isoOf(year, month, day);
      if (repeatsYear !== void 0 && monthDay && (date < this.source.from || date > this.source.to)) {
        date = `${String(repeatsYear).padStart(4, "0")}${date.slice(4)}`;
      } else if (repeatsYear !== void 0 && (date < this.source.from || date > this.source.to)) {
        const at = new Date(Date.UTC(year, month, day) + (Date.UTC(repeatsYear, 0, 1) - Date.UTC(year, 0, 1)));
        date = isoOf(at.getUTCFullYear(), at.getUTCMonth(), at.getUTCDate());
      }
      return (_a = this.load().get(pointKey(lat, lon))) == null ? void 0 : _a.get(date);
    }
    coverage() {
      return { from: this.source.from, to: this.source.to };
    }
    entries() {
      return Object.values(this.source.points).reduce((n, e) => n + e.length, 0);
    }
    file() {
      return this.source;
    }
    /** Put another list in force (a newer one for the same method revision). */
    replace(source) {
      this.source = source;
      this.index = null;
    }
  };

  // src/core/registry.ts
  var registry = /* @__PURE__ */ new Map();
  function registerAuthority(entry) {
    const have = registry.get(entry.authority);
    if (have) return have;
    for (const p of entry.places) Object.freeze(p);
    Object.freeze(entry.places);
    const data2 = {
      ...entry,
      corrections: new CorrectionList(entry.corrections),
      extraCorrections: entry.extraCorrections ? new CorrectionList(entry.extraCorrections) : void 0
    };
    registry.set(entry.authority, data2);
    return data2;
  }
  function authorityData(authority) {
    const data2 = registry.get(authority);
    if (!data2) {
      throw new Error(
        `The ${authority} method is not loaded: import 'mihrab-methods/${authority}' (or 'mihrab-methods' for all of them) first.`
      );
    }
    return data2;
  }

  // src/authorities/cdum.ts
  var AUTHORITY = "cdum";
  function buildPlaces() {
    return cdumCities_default.map((c) => {
      const key = String(c.id);
      return { authority: AUTHORITY, id: `${AUTHORITY}:${key}`, key, name: c.name, country: "RU", lat: c.lat, lon: c.lon, tz: c.tz };
    });
  }
  var cdum = registerAuthority({
    authority: AUTHORITY,
    revision: METHOD_REVISION.cdum,
    places: buildPlaces(),
    corrections: corrections_default,
    certification: certification_default,
    description: {
      name: "Russia \u2014 Central Spiritual Administration of Muslims of Russia",
      method: "Kazakhstan\u2019s sun and arithmetic (a short series for the sun, each time computed once from a fixed first guess of its hour); Fajr at 18\xB0, Isha at 17\xB0, sunrise and sunset at \u22120.833\xB0, Asr at two shadow lengths; a margin of 2 minutes on every time (Fajr and sunrise earlier, the rest later), then the nearest minute; where the sun does not reach 18\xB0 in the morning or 17\xB0 in the evening, the 45th parallel\u2019s share of the night: its Fajr-to-sunrise and Maghrib-to-Isha minutes, scaled by the place\u2019s night over the parallel\u2019s, before the printed sunrise and after the printed Maghrib, the minute cut off.",
      countries: ["RU"],
      parameters: {
        fajrAngle: 18,
        ishaAngle: 17,
        sunriseAltitude: -0.833,
        asrShadow: 2,
        marginMinutes: "2 on every time: Fajr and sunrise earlier, Dhuhr, Asr, Maghrib and Isha later",
        whiteNights: "where the twilight does not form: the share of the night the same time takes at latitude 45\xB0 on the place\u2019s meridian, on the printed minutes, cut to the minute",
        rounding: "to the nearest minute",
        sun: "low-precision series (mean elements linear in time, two terms of the equation of the centre), not iterated"
      },
      sources: [{ title: "\u0426\u0435\u043D\u0442\u0440\u0430\u043B\u044C\u043D\u043E\u0435 \u0434\u0443\u0445\u043E\u0432\u043D\u043E\u0435 \u0443\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435 \u043C\u0443\u0441\u0443\u043B\u044C\u043C\u0430\u043D \u0420\u043E\u0441\u0441\u0438\u0438 \u2014 \u0412\u0440\u0435\u043C\u044F \u043D\u0430\u043C\u0430\u0437\u0430", url: "https://cdum.ru/time-namaz/Moskva/index.php" }],
      spec: "docs/methods.md#russia-the-central-muftiate"
    }
  });
  var places = cdum.places;

  // src/core/compute.ts
  var import_sweden = __toESM(require_method());
  var import_morocco = __toESM(require_method());
  var import_algeria = __toESM(require_method());
  var import_indonesia = __toESM(require_method());
  var import_turkiyeTakvimi = __toESM(require_method());
  var import_kazakhstan2 = __toESM(require_method());
  var import_egypt = __toESM(require_method());
  var import_brunei = __toESM(require_method());
  var import_qatar = __toESM(require_method());
  var import_kuwait = __toESM(require_method());
  var import_jordan = __toESM(require_method());
  var import_tatarstan = __toESM(require_method());

  // src/methods/kazakhstan.ts
  var RAD = Math.PI / 180;
  var sin = (d) => Math.sin(d * RAD);
  var cos = (d) => Math.cos(d * RAD);
  var fix = (a, b) => a - b * Math.floor(a / b);
  function kazakhstanJulian(year, month, day) {
    if (month <= 2) {
      year -= 1;
      month += 12;
    }
    const a = Math.floor(year / 100);
    const b = 2 - a + Math.floor(a / 4);
    return Math.floor(365.25 * (year + 4716)) + Math.floor(30.6001 * (month + 1)) + day + b - 1524.5;
  }
  function kazakhstanSunAt(jd) {
    const D = jd - 2451545;
    const g = fix(357.529 + 0.98560028 * D, 360);
    const q = fix(280.459 + 0.98564736 * D, 360);
    const L = fix(q + 1.915 * sin(g) + 0.02 * sin(2 * g), 360);
    const e = 23.439 - 36e-8 * D;
    const ra = Math.atan2(cos(e) * sin(L), cos(L)) / RAD / 15;
    return { decl: Math.asin(sin(e) * sin(L)) / RAD, eqt: q / 15 - fix(ra, 24) };
  }

  // src/methods/cdum.ts
  var RAD2 = Math.PI / 180;
  var sin2 = (d) => Math.sin(d * RAD2);
  var cos2 = (d) => Math.cos(d * RAD2);
  var tan = (d) => Math.tan(d * RAD2);
  var fix2 = (a, b) => a - b * Math.floor(a / b);
  var FAJR = 18;
  var ISHA = 17;
  var HORIZON = 0.833;
  var ASR_SHADOW = 2;
  var MARGIN = 2;
  var CDUM_REFERENCE_LATITUDE = 45;
  function printed(latitude, longitude, year, month, day) {
    const jd = kazakhstanJulian(year, month + 1, day) - longitude / 360;
    const midday = (t) => fix2(12 - kazakhstanSunAt(jd + t).eqt, 24);
    const at = (angle, t, before) => {
      const { decl } = kazakhstanSunAt(jd + t);
      const x = (-sin2(angle) - sin2(decl) * sin2(latitude)) / (cos2(decl) * cos2(latitude));
      if (!(Math.abs(x) <= 1)) return NaN;
      const h = Math.acos(x) / RAD2 / 15;
      return midday(t) + (before ? -h : h);
    };
    const asrAngle = -Math.atan(1 / (ASR_SHADOW + tan(Math.abs(latitude - kazakhstanSunAt(jd + 13 / 24).decl)))) / RAD2;
    const minute = (h, margin) => Math.floor((h - longitude / 15) * 60 + margin + 0.5);
    return {
      fajr: minute(at(FAJR, 5 / 24, true), -MARGIN),
      sunrise: minute(at(HORIZON, 6 / 24, true), -MARGIN),
      dhuhr: minute(midday(12 / 24), MARGIN),
      asr: minute(at(asrAngle, 13 / 24, false), MARGIN),
      maghrib: minute(at(HORIZON, 18 / 24, false), MARGIN),
      isha: minute(at(ISHA, 18 / 24, false), MARGIN)
    };
  }
  function cdumMinutes(latitude, longitude, year, month, day) {
    const p = printed(latitude, longitude, year, month, day);
    if (![p.sunrise, p.dhuhr, p.asr, p.maghrib].every(Number.isFinite)) return null;
    if (Number.isFinite(p.fajr) && Number.isFinite(p.isha)) return p;
    const r = printed(CDUM_REFERENCE_LATITUDE, longitude, year, month, day);
    const night = 1440 - (p.maghrib - p.sunrise);
    const nightThere = 1440 - (r.maghrib - r.sunrise);
    return {
      ...p,
      // whole minutes throughout, so the cut is exact: the time's minute cut off
      fajr: Number.isFinite(p.fajr) ? p.fajr : p.sunrise - Math.ceil((r.sunrise - r.fajr) * night / nightThere),
      isha: Number.isFinite(p.isha) ? p.isha : p.maghrib + Math.floor((r.isha - r.maghrib) * night / nightThere)
    };
  }
  function cdumTimes(latitude, longitude, year, month, day) {
    const r = cdumMinutes(latitude, longitude, year, month, day);
    if (!r) return null;
    const start = Date.UTC(year, month, day);
    const at = (m) => new Date(start + m * 6e4);
    return { fajr: at(r.fajr), sunrise: at(r.sunrise), dhuhr: at(r.dhuhr), asr: at(r.asr), maghrib: at(r.maghrib), isha: at(r.isha) };
  }

  // src/core/compute.ts
  var import_albania = __toESM(require_method());
  var import_bulgaria = __toESM(require_method());
  var import_banuri = __toESM(require_method());
  var import_uae = __toESM(require_method());
  var import_tehran = __toESM(require_method());
  var import_wifaq = __toESM(require_method());
  var import_tunisia = __toESM(require_method());
  var import_saudi = __toESM(require_method());
  var import_norway = __toESM(require_method());
  var import_maldives = __toESM(require_method());
  var import_oman = __toESM(require_method());
  var import_srilanka = __toESM(require_method());
  var import_mjc = __toESM(require_method());

  // src/core/clock.ts
  var formats = /* @__PURE__ */ new Map();
  function clockOffsetAt(tz, year, month, day) {
    const at = Date.UTC(year, month, day, 12);
    let f = formats.get(tz);
    if (!f) {
      f = new Intl.DateTimeFormat("en-US", {
        timeZone: tz,
        year: "numeric",
        month: "numeric",
        day: "numeric",
        hour: "numeric",
        minute: "numeric",
        hourCycle: "h23"
      });
      formats.set(tz, f);
    }
    const parts = f.formatToParts(new Date(at));
    const n = (type) => {
      var _a;
      return Number((_a = parts.find((p) => p.type === type)) == null ? void 0 : _a.value);
    };
    const wall = Date.UTC(n("year"), n("month") - 1, n("day"), n("hour") % 24, n("minute"));
    if (!Number.isFinite(wall)) throw new RangeError(`The zone ${tz} could not be read on this runtime.`);
    return Math.round((wall - at) / 6e4);
  }
  function placeClockAt(place, year, month, day) {
    if (place.clock) {
      const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      let off = place.clock[0][1];
      for (const [from, o] of place.clock) if (from <= date) off = o;
      return off;
    }
    return clockOffsetAt(place.tz, year, month, day);
  }

  // src/core/compute.ts
  var PRINTS_HANAFI = /* @__PURE__ */ new Set(["tatarstan", "cdum", "banuri", "wifaq"]);
  var ONE_ASR = /* @__PURE__ */ new Set(["tatarstan", "cdum"]);
  function printedAsrShadow(authority) {
    return PRINTS_HANAFI.has(authority) ? 2 : 1;
  }
  function asrFor(authority, asrShadow = 1, asr) {
    const printed2 = printedAsrShadow(authority);
    const want = asr != null ? asr : asrShadow === 2 ? "hanafi" : "printed";
    const shadow = want === "printed" || ONE_ASR.has(authority) ? printed2 : want === "shafii" ? 1 : 2;
    return { shadow, printed: shadow === printed2 };
  }
  var REPEATS = { bulgaria: import_bulgaria.BULGARIA_SUN_YEAR, maldives: import_maldives.MALDIVES_LIST_YEAR, srilanka: import_srilanka.SRILANKA_LIST_YEAR };
  var REPEATS_BY_MONTH_DAY = /* @__PURE__ */ new Set(["maldives", "srilanka"]);
  var EXTRA_COLUMNS = { tehran: ["sunset", "midnight"], wifaq: ["asr"], srilanka: ["asr"] };
  function extraCorrectionAt(place, year, month, day) {
    var _a, _b;
    return (_b = (_a = authorityData(place.authority).extraCorrections) == null ? void 0 : _a.correction(place.lat, place.lon, year, month, day, REPEATS[place.authority], REPEATS_BY_MONTH_DAY.has(place.authority))) != null ? _b : void 0;
  }
  function extraInstants(place, year, month, day, opts = {}) {
    if (place.authority !== "tehran") return null;
    const r = (0, import_tehran.tehranSunsetAndMidnight)(place.lat, place.lon, year, month, day);
    if (!r) return null;
    const c = opts.corrections === false ? void 0 : extraCorrectionAt(place, year, month, day);
    const mv = (d, k) => {
      var _a;
      return new Date(d.getTime() + ((_a = c == null ? void 0 : c[k]) != null ? _a : 0) * 6e4);
    };
    return { sunset: mv(r.sunset, "sunset"), midnight: mv(r.midnight, "midnight") };
  }
  function candidateInstants(place, year, month, day, asrShadow = 1, opts = {}) {
    var _a, _b, _c, _d;
    const fix3 = opts.corrections === false ? null : authorityData(place.authority).corrections;
    const { shadow, printed: printedAsr } = asrFor(place.authority, asrShadow, opts.asr);
    switch (place.authority) {
      case "sweden":
      case "diyanet":
      // IGGÖ's unified Austrian times are Diyanet's tables: the same method, at its own nine cities' points.
      case "iggo": {
        const clock = placeClockAt(place, year, month, day);
        const t = place.prayerPoints ? perPrayer(place, place.prayerPoints, year, month, day, shadow) : (0, import_sweden.congressTimes)(place.lat, place.lon, year, month, day, shadow, place.ishaDeg, clock);
        const c = fix3 == null ? void 0 : fix3.correction(place.lat, place.lon, year, month, day);
        const min = (d, k) => {
          var _a2;
          return new Date((Math.round(d.getTime() / 6e4) + (k === "asr" && !printedAsr ? 0 : (_a2 = c == null ? void 0 : c[k]) != null ? _a2 : 0)) * 6e4);
        };
        return { fajr: min(t.fajr, "fajr"), sunrise: min(t.sunrise, "sunrise"), dhuhr: min(t.dhuhr, "dhuhr"), asr: min(t.asr, "asr"), maghrib: min(t.maghrib, "maghrib"), isha: min(t.isha, "isha") };
      }
      case "morocco":
      case "algeria":
      case "indonesia":
      case "turkiyetakvimi":
      case "kazakhstan":
      case "egypt":
      case "brunei":
      case "qatar":
      case "kuwait":
      case "jordan":
      case "tatarstan":
      case "cdum":
      case "albania":
      case "bulgaria":
      case "banuri":
      case "uae":
      case "tehran":
      case "wifaq":
      case "tunisia":
      case "saudi":
      case "norway":
      case "maldives":
      case "oman":
      case "srilanka":
      case "mjc": {
        const t = place.authority === "mjc" ? (0, import_mjc.mjcTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "srilanka" ? (0, import_srilanka.srilankaTimes)(place.lat, place.lon, year, month, day, (_a = place.prayerMinutes) != null ? _a : [0, 0, 0, 0, 0, 0, 0], shadow) : place.authority === "oman" ? (0, import_oman.omanTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "maldives" ? (0, import_maldives.maldivesTimes)(place.lat, place.lon, year, month, day, (_b = place.prayerMinutes) != null ? _b : [0, 0, 0, 0, 0, 0], shadow) : place.authority === "norway" ? (0, import_norway.norwayTimes)(place.lat, place.lon, year, month, day) : place.authority === "saudi" ? (0, import_saudi.saudiTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tunisia" ? (0, import_tunisia.tunisiaTimes)(place.lat, place.lon, year, month, day, shadow, (0, import_tunisia.tunisiaTwilightDip)(place, year), place.dipMaghribDeg) : place.authority === "morocco" ? (0, import_morocco.moroccoTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg) : place.authority === "algeria" ? (0, import_algeria.algeriaTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kazakhstan" ? (0, import_kazakhstan2.kazakhstanTimes)(place.lat, place.lon, year, month, day) : place.authority === "egypt" ? (0, import_egypt.egyptTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "brunei" ? (0, import_brunei.bruneiTimes)(place.lon, year, month, day, shadow) : place.authority === "qatar" ? (0, import_qatar.qatarTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kuwait" ? (0, import_kuwait.kuwaitTimes)(place.lon, year, month, day, shadow) : place.authority === "jordan" ? (0, import_jordan.jordanTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "tatarstan" ? (0, import_tatarstan.tatarstanTimes)(place.lat, place.lon, year, month, day, place.dipDeg) : place.authority === "cdum" ? cdumTimes(place.lat, place.lon, year, month, day) : place.authority === "albania" ? (0, import_albania.albaniaTimes)(place.lon, year, month, day, shadow) : place.authority === "bulgaria" ? (0, import_bulgaria.bulgariaTimes)(place.lon, year, month, day, shadow) : place.authority === "banuri" ? (0, import_banuri.banuriTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "wifaq" ? (0, import_wifaq.wifaqTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tehran" ? (0, import_tehran.tehranTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "uae" ? (0, import_uae.uaeTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "turkiyetakvimi" ? (0, import_turkiyeTakvimi.takvimTimes)(place.lat, place.lon, year, month, day, place.temkin, shadow) : (0, import_indonesia.kemenagTimes)(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
        const c = !t || !fix3 ? void 0 : fix3.correction(place.lat, place.lon, year, month, day, REPEATS[place.authority], REPEATS_BY_MONTH_DAY.has(place.authority));
        const ce = !t || !fix3 || printedAsr || !((_c = EXTRA_COLUMNS[place.authority]) == null ? void 0 : _c.includes("asr")) ? void 0 : (_d = extraCorrectionAt(place, year, month, day)) == null ? void 0 : _d.asr;
        if (!t || !c && !ce) return t;
        const mv = (d, k) => {
          var _a2, _b2;
          return new Date(d.getTime() + (k === "asr" ? printedAsr ? (_a2 = c == null ? void 0 : c.asr) != null ? _a2 : 0 : ce != null ? ce : 0 : (_b2 = c == null ? void 0 : c[k]) != null ? _b2 : 0) * 6e4);
        };
        return { fajr: mv(t.fajr, "fajr"), sunrise: mv(t.sunrise, "sunrise"), dhuhr: mv(t.dhuhr, "dhuhr"), asr: mv(t.asr, "asr"), maghrib: mv(t.maghrib, "maghrib"), isha: mv(t.isha, "isha") };
      }
    }
  }
  function perPrayer(place, pts, year, month, day, asrShadow) {
    const years = Object.keys(pts).map(Number).sort((a, b) => a - b);
    const y = years.reduce((b, v) => Math.abs(v - year) < Math.abs(b - year) ? v : b, years[0]);
    const p = pts[String(y)];
    const clock = placeClockAt(place, year, month, day);
    const at = (i) => (0, import_sweden.congressTimes)(p[i][0], p[i][1], year, month, day, asrShadow, place.ishaDeg, clock);
    return { fajr: at(0).fajr, sunrise: at(1).sunrise, dhuhr: at(2).dhuhr, asr: at(3).asr, maghrib: at(4).maghrib, isha: at(5).isha };
  }

  // src/pack.ts
  var PACK_FORMAT = 1;
  function makePack(authority, places2) {
    return {
      v: PACK_FORMAT,
      authority,
      revision: METHOD_REVISION[authority],
      places: places2,
      instants(place, year, month, day, asr = "printed") {
        const t = candidateInstants(place, year, month, day, 1, { corrections: false, asr });
        if (!t) return null;
        return {
          times: { fajr: t.fajr.getTime(), sunrise: t.sunrise.getTime(), dhuhr: t.dhuhr.getTime(), asr: t.asr.getTime(), maghrib: t.maghrib.getTime(), isha: t.isha.getTime() },
          printedAsr: asrFor(authority, 1, asr).printed
        };
      },
      extra(place, year, month, day) {
        const e = extraInstants(place, year, month, day, { corrections: false });
        if (!e) return null;
        const out = {};
        for (const k of Object.keys(e)) out[k] = e[k].getTime();
        return out;
      },
      clock: (place, year, month, day) => placeClockAt(place, year, month, day)
    };
  }

  // src/pack-entry.ts
  var pack_entry_default = makePack("cdum", places);
  return __toCommonJS(pack_entry_exports);
})();
