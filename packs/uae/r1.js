/* mihrab-methods — method pack: uae, revision 1. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */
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

  // src/data/generated/uaeZones.ts
  var data = [{ "id": 36, "name": "Abu Dhabi", "lat": 24.454, "lon": 54.3032, "dipEast": 0.54, "dipWest": 0.54, "morningMinutes": -1.38 }, { "id": 37, "name": "Al Ain", "lat": 24.206, "lon": 55.5298, "dipEast": 0.76, "dipWest": 0.61, "morningMinutes": -2.19 }, { "id": 39, "name": "Hameem", "lat": 23.286, "lon": 54.2276, "dipEast": 0.465, "dipWest": 0.465, "morningMinutes": 0 }, { "id": 40, "name": "Al Shahama and Ghantoot", "lat": 24.718, "lon": 54.6373, "dipEast": 0.355, "dipWest": 0.355, "morningMinutes": -0.78 }, { "id": 43, "name": "Al Dhahirah", "lat": 23.89, "lon": 55.3587, "dipEast": 0.505, "dipWest": 0.505, "morningMinutes": -1.95 }, { "id": 45, "name": "Das Island", "lat": 25.156, "lon": 52.8695, "dipEast": 0.35, "dipWest": 0.35, "morningMinutes": -0.02 }, { "id": 46, "name": "Dalma Island", "lat": 24.504, "lon": 52.311, "dipEast": 0.445, "dipWest": 0.45, "morningMinutes": -0.01 }, { "id": 47, "name": "Al Shwaib", "lat": 24.708, "lon": 55.6177, "dipEast": 0.725, "dipWest": 0.725, "morningMinutes": -0.4 }, { "id": 50, "name": "Al Sila and Ghuwaifat", "lat": 24.122, "lon": 51.6167, "dipEast": 0.35, "dipWest": 0.35, "morningMinutes": -0.61 }, { "id": 51, "name": "Al Qua\u2019a and Al Wagan", "lat": 23.402, "lon": 55.3889, "dipEast": 0.54, "dipWest": 0.54, "morningMinutes": -0.99 }, { "id": 52, "name": "Jebel Hafeet", "lat": 24.058, "lon": 55.7778, "dipEast": 1.24, "dipWest": 1.235, "morningMinutes": -0.01 }, { "id": 54, "name": "Al Khazna", "lat": 24.192, "lon": 54.9678, "dipEast": 0.59, "dipWest": 0.59, "morningMinutes": -1.95 }, { "id": 56, "name": "Liwa", "lat": 22.95, "lon": 53.8059, "dipEast": 0.57, "dipWest": 0.78, "morningMinutes": -0.02 }, { "id": 57, "name": "Madinat Zayed", "lat": 23.656, "lon": 53.6156, "dipEast": 0.505, "dipWest": 0.505, "morningMinutes": -0.99 }, { "id": 58, "name": "Al Mirfa", "lat": 24.058, "lon": 53.4522, "dipEast": 0.305, "dipWest": 0.305, "morningMinutes": -1.97 }, { "id": 61, "name": "Al Ruwais and Al Dhannah", "lat": 24.318, "lon": 52.5962, "dipEast": 0.505, "dipWest": 0.5, "morningMinutes": -0.8 }, { "id": 63, "name": "Sweihan", "lat": 24.556, "lon": 55.1869, "dipEast": 0.445, "dipWest": 0.45, "morningMinutes": -1.98 }, { "id": 65, "name": "Zirku Island", "lat": 24.88, "lon": 53.0687, "dipEast": 0.505, "dipWest": 0.505, "morningMinutes": 0 }, { "id": 66, "name": "Ajman", "lat": 25.414, "lon": 55.4358, "dipEast": 0.54, "dipWest": 0.545, "morningMinutes": -0.78 }, { "id": 67, "name": "Al Manama", "lat": 25.326, "lon": 56.0119, "dipEast": 0.56, "dipWest": 0.57, "morningMinutes": -0.01 }, { "id": 68, "name": "Masfout and Muzaira", "lat": 24.81, "lon": 56.0864, "dipEast": 0.855, "dipWest": 0.855, "morningMinutes": 0 }, { "id": 69, "name": "Dubai", "lat": 25.108, "lon": 55.0838, "dipEast": 0.54, "dipWest": 0.57, "morningMinutes": -1.85 }, { "id": 70, "name": "Lahbab and Margham", "lat": 24.698, "lon": 55.5927, "dipEast": 0.72, "dipWest": 0.735, "morningMinutes": -0.67 }, { "id": 71, "name": "Hatta", "lat": 24.804, "lon": 56.0992, "dipEast": 0.77, "dipWest": 0.785, "morningMinutes": -0.21 }, { "id": 72, "name": "Dibba", "lat": 25.5, "lon": 56.3125, "dipEast": 0.54, "dipWest": 0.545, "morningMinutes": 0 }, { "id": 73, "name": "Fujairah", "lat": 25.148, "lon": 56.2238, "dipEast": 0.57, "dipWest": 0.57, "morningMinutes": -0.54 }, { "id": 74, "name": "Al Sarm", "lat": 25.732, "lon": 55.887, "dipEast": 0.545, "dipWest": 0.545, "morningMinutes": -0.98 }, { "id": 75, "name": "Masafi (Fujairah) and Siji", "lat": 25.182, "lon": 56.0029, "dipEast": 0.77, "dipWest": 0.77, "morningMinutes": -0.58 }, { "id": 80, "name": "Jebel Jais", "lat": 25.946, "lon": 56.1686, "dipEast": 1.645, "dipWest": 1.645, "morningMinutes": 0 }, { "id": 81, "name": "Al Huwaylat", "lat": 24.944, "lon": 56.1504, "dipEast": 0.67, "dipWest": 0.68, "morningMinutes": 0 }, { "id": 82, "name": "Ras Al Khaimah", "lat": 25.732, "lon": 55.887, "dipEast": 0.545, "dipWest": 0.545, "morningMinutes": -0.98 }, { "id": 83, "name": "Ghalilah and Sha\u2019am", "lat": 26.018, "lon": 56.083, "dipEast": 0.625, "dipWest": 0.62, "morningMinutes": 0 }, { "id": 84, "name": "Masafi (Ras Al Khaimah)", "lat": 25.182, "lon": 56.0029, "dipEast": 0.77, "dipWest": 0.77, "morningMinutes": -0.58 }, { "id": 85, "name": "Greater and Lesser Tunb", "lat": 26.26, "lon": 55.2985, "dipEast": 0.425, "dipWest": 0.43, "morningMinutes": -0.04 }, { "id": 86, "name": "Abu Musa", "lat": 25.884, "lon": 55.0351, "dipEast": 0.39, "dipWest": 0.39, "morningMinutes": 0 }, { "id": 87, "name": "Al Dhaid", "lat": 25.278, "lon": 55.8623, "dipEast": 0.565, "dipWest": 0.565, "morningMinutes": -0.41 }, { "id": 88, "name": "Khor Fakkan and Kalba", "lat": 25.5, "lon": 56.3125, "dipEast": 0.54, "dipWest": 0.545, "morningMinutes": 0 }, { "id": 89, "name": "Mleiha and Al Madam", "lat": 24.996, "lon": 55.6661, "dipEast": 0.59, "dipWest": 0.59, "morningMinutes": -0.78 }, { "id": 91, "name": "Sharjah", "lat": 25.312, "lon": 55.3512, "dipEast": 0.545, "dipWest": 0.545, "morningMinutes": -1.19 }, { "id": 92, "name": "Sir Bu Nair", "lat": 25.234, "lon": 54.2149, "dipEast": 0.385, "dipWest": 0.39, "morningMinutes": 0 }, { "id": 94, "name": "Umm Al Quwain", "lat": 25.552, "lon": 55.5357, "dipEast": 0.54, "dipWest": 0.54, "morningMinutes": -1.01 }];
  var uaeZones_default = data;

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

  // src/authorities/uae.ts
  var AUTHORITY = "uae";
  var TZ = "Asia/Dubai";
  function buildPlaces() {
    return uaeZones_default.map((z) => {
      const key = String(z.id);
      return {
        authority: AUTHORITY,
        id: `${AUTHORITY}:${key}`,
        key,
        name: z.name,
        country: "AE",
        lat: z.lat,
        lon: z.lon,
        tz: TZ,
        dipDeg: z.dipEast,
        dipMaghribDeg: z.dipWest,
        // the zone's margin on its morning: Fajr and sunrise both
        fajrMinutes: z.morningMinutes
      };
    });
  }
  var uae = registerAuthority({
    authority: AUTHORITY,
    revision: METHOD_REVISION.uae,
    places: buildPlaces(),
    corrections: corrections_default,
    certification: certification_default,
    description: {
      name: "United Arab Emirates \u2014 General Authority of Islamic Affairs, Endowments and Zakat",
      method: "Meeus\u2019s apparent sun at each time\u2019s own moment; Fajr and Isha at 18\xB0; sunrise and Maghrib with the upper limb on the horizon (34\u2032 of refraction, the day\u2019s semi-diameter) lowered by the zone\u2019s horizon allowance, east and west; the zone\u2019s morning (Fajr and sunrise) earlier by its own margin; Dhuhr two minutes after the transit; Asr on the apparent sun with the noon shadow taken at Dhuhr; every time rounded to the nearest minute.",
      countries: ["AE"],
      parameters: {
        fajrAngle: 18,
        ishaAngle: 18,
        horizon: "upper limb, 34\u2032 refraction, semi-diameter for the day\u2019s distance, lowered by the zone\u2019s allowance (east for sunrise, west for Maghrib)",
        morningMargin: "per zone, nothing to 2.2 minutes earlier, on Fajr and sunrise",
        dhuhrMinutes: 2,
        asrShadow: 1,
        asr: "on the apparent sun: the refracted altitude at Dhuhr gives the noon shadow",
        imsak: "Fajr less 10 minutes",
        rounding: "to the nearest minute",
        sun: "Meeus, apparent, iterated"
      },
      sources: [{ title: "\u0627\u0644\u0647\u064A\u0626\u0629 \u0627\u0644\u0639\u0627\u0645\u0629 \u0644\u0644\u0634\u0624\u0648\u0646 \u0627\u0644\u0625\u0633\u0644\u0627\u0645\u064A\u0629 \u0648\u0627\u0644\u0623\u0648\u0642\u0627\u0641 \u0648\u0627\u0644\u0632\u0643\u0627\u0629 \u2014 \u0645\u0648\u0627\u0642\u064A\u062A \u0627\u0644\u0635\u0644\u0627\u0629", url: "https://www.awqaf.gov.ae/prayer-times" }],
      spec: "docs/methods.md#united-arab-emirates"
    }
  });
  var places = uae.places;

  // src/core/compute.ts
  var import_sweden = __toESM(require_method());
  var import_morocco2 = __toESM(require_method());
  var import_algeria = __toESM(require_method());
  var import_indonesia = __toESM(require_method());
  var import_turkiyeTakvimi = __toESM(require_method());
  var import_kazakhstan = __toESM(require_method());
  var import_egypt = __toESM(require_method());
  var import_brunei = __toESM(require_method());
  var import_qatar = __toESM(require_method());
  var import_kuwait = __toESM(require_method());
  var import_jordan = __toESM(require_method());
  var import_tatarstan = __toESM(require_method());
  var import_cdum = __toESM(require_method());
  var import_albania = __toESM(require_method());
  var import_bulgaria = __toESM(require_method());
  var import_banuri = __toESM(require_method());

  // src/methods/morocco.ts
  var RAD = Math.PI / 180;
  function meeusApparentSun(d, aberration = true) {
    const T = d / 36525;
    const L0 = ((280.46646 + T * (36000.76983 + 3032e-7 * T)) % 360 + 360) % 360;
    const M = (357.52911 + T * (35999.05029 - 1537e-7 * T)) * RAD;
    const C = (1.914602 - T * (4817e-6 + 14e-6 * T)) * Math.sin(M) + (0.019993 - 101e-6 * T) * Math.sin(2 * M) + 289e-6 * Math.sin(3 * M);
    const om = (125.04 - 1934.136 * T) * RAD;
    const eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (59e-5 - T * 1813e-6))) / 60) / 60;
    const Lm = (280.4665 + 36000.7698 * T) * RAD;
    const Lmoon = (218.3165 + 481267.8813 * T) * RAD;
    const dpsi = (-17.2 * Math.sin(om) - 1.32 * Math.sin(2 * Lm) - 0.23 * Math.sin(2 * Lmoon) + 0.21 * Math.sin(2 * om)) / 3600;
    const deps = (9.2 * Math.cos(om) + 0.57 * Math.cos(2 * Lm) + 0.1 * Math.cos(2 * Lmoon) - 0.09 * Math.cos(2 * om)) / 3600;
    const lambda = (L0 + C - (aberration ? 569e-5 : 0) + dpsi) * RAD;
    const eps = (eps0 + deps) * RAD;
    const ra = (Math.atan2(Math.cos(eps) * Math.sin(lambda), Math.cos(lambda)) / RAD % 360 + 360) % 360;
    const dec = Math.asin(Math.sin(eps) * Math.sin(lambda));
    const E = L0 - 57183e-7 - ra + dpsi * Math.cos(eps);
    const eot = (((E + 180) % 360 + 360) % 360 - 180) * 4;
    return { dec, eot };
  }
  var refractionFromTrue = (h) => 1.02 / Math.tan((h + 10.3 / (h + 5.11)) * RAD) / 60;
  var refractionFromApparent = (h) => 1 / Math.tan((h + 7.31 / (h + 4.4)) * RAD) / 60;

  // src/methods/uae.ts
  var RAD2 = Math.PI / 180;
  var DAY_MS = 864e5;
  var FAJR = 18;
  var ISHA = 18;
  var ITERATIONS = 3;
  var UAE_DHUHR_MINUTES = 2;
  function uaeRawMinutes(latitude, longitude, year, month, day, dipDeg = 0, asrShadow = 1, dipMaghribDeg = dipDeg, morningMinutes = 0) {
    const d0 = (Date.UTC(year, month, day) - Date.UTC(2e3, 0, 1)) / DAY_MS - 0.5;
    const at = (t) => meeusApparentSun(d0 + t / 1440);
    let noon = 720 - 4 * longitude;
    for (let i = 0; i < ITERATIONS; i++) noon = 720 - 4 * longitude - at(noon).eot;
    const sp = Math.sin(latitude * RAD2);
    const cp = Math.cos(latitude * RAD2);
    const T = (d0 + noon / 1440) / 36525;
    const Ma = (357.52911 + 35999.05029 * T) * RAD2;
    const horizon = -(34 / 60 + 0.26667 / (1.00014 - 0.016708 * Math.cos(Ma) - 14e-5 * Math.cos(2 * Ma)));
    const event = (altitude, sign, start) => {
      let t = start;
      for (let i = 0; i < ITERATIONS; i++) {
        const { dec, eot } = at(t);
        const c = (Math.sin(altitude * RAD2) - sp * Math.sin(dec)) / (cp * Math.cos(dec));
        if (!(Math.abs(c) <= 1)) return NaN;
        t = 720 - 4 * longitude - eot + sign * 4 * Math.acos(c) / RAD2;
      }
      return t;
    };
    const dhuhr = noon + UAE_DHUHR_MINUTES;
    const s = at(dhuhr);
    const hourAngle = (dhuhr - (720 - 4 * longitude - s.eot)) / 4 * RAD2;
    const noonTrue = Math.asin(sp * Math.sin(s.dec) + cp * Math.cos(s.dec) * Math.cos(hourAngle)) / RAD2;
    const noonApparent = noonTrue + refractionFromTrue(noonTrue);
    const asrApparent = Math.atan(1 / (asrShadow + 1 / Math.tan(noonApparent * RAD2))) / RAD2;
    const asrTrue = asrApparent - refractionFromApparent(asrApparent);
    return {
      fajr: event(-FAJR, -1, noon - 420) + morningMinutes,
      sunrise: event(horizon - dipDeg, -1, noon - 360) + morningMinutes,
      dhuhr,
      asr: event(asrTrue, 1, noon + 200),
      maghrib: event(horizon - dipMaghribDeg, 1, noon + 360),
      isha: event(-ISHA, 1, noon + 420)
    };
  }
  function uaeTimes(latitude, longitude, year, month, day, dipDeg = 0, asrShadow = 1, dipMaghribDeg = dipDeg, morningMinutes = 0) {
    const r = uaeRawMinutes(latitude, longitude, year, month, day, dipDeg, asrShadow, dipMaghribDeg, morningMinutes);
    const all = [r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha];
    if (!all.every(Number.isFinite)) return null;
    const start = Date.UTC(year, month, day);
    const at = (m) => new Date(start + Math.floor(m + 0.5) * 6e4);
    return { fajr: at(r.fajr), sunrise: at(r.sunrise), dhuhr: at(r.dhuhr), asr: at(r.asr), maghrib: at(r.maghrib), isha: at(r.isha) };
  }

  // src/core/compute.ts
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
    const printed = printedAsrShadow(authority);
    const want = asr != null ? asr : asrShadow === 2 ? "hanafi" : "printed";
    const shadow = want === "printed" || ONE_ASR.has(authority) ? printed : want === "shafii" ? 1 : 2;
    return { shadow, printed: shadow === printed };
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
    const fix = opts.corrections === false ? null : authorityData(place.authority).corrections;
    const { shadow, printed: printedAsr } = asrFor(place.authority, asrShadow, opts.asr);
    switch (place.authority) {
      case "sweden":
      case "diyanet":
      // IGGÖ's unified Austrian times are Diyanet's tables: the same method, at its own nine cities' points.
      case "iggo": {
        const clock = placeClockAt(place, year, month, day);
        const t = place.prayerPoints ? perPrayer(place, place.prayerPoints, year, month, day, shadow) : (0, import_sweden.congressTimes)(place.lat, place.lon, year, month, day, shadow, place.ishaDeg, clock);
        const c = fix == null ? void 0 : fix.correction(place.lat, place.lon, year, month, day);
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
        const t = place.authority === "mjc" ? (0, import_mjc.mjcTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "srilanka" ? (0, import_srilanka.srilankaTimes)(place.lat, place.lon, year, month, day, (_a = place.prayerMinutes) != null ? _a : [0, 0, 0, 0, 0, 0, 0], shadow) : place.authority === "oman" ? (0, import_oman.omanTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "maldives" ? (0, import_maldives.maldivesTimes)(place.lat, place.lon, year, month, day, (_b = place.prayerMinutes) != null ? _b : [0, 0, 0, 0, 0, 0], shadow) : place.authority === "norway" ? (0, import_norway.norwayTimes)(place.lat, place.lon, year, month, day) : place.authority === "saudi" ? (0, import_saudi.saudiTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tunisia" ? (0, import_tunisia.tunisiaTimes)(place.lat, place.lon, year, month, day, shadow, (0, import_tunisia.tunisiaTwilightDip)(place, year), place.dipMaghribDeg) : place.authority === "morocco" ? (0, import_morocco2.moroccoTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg) : place.authority === "algeria" ? (0, import_algeria.algeriaTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kazakhstan" ? (0, import_kazakhstan.kazakhstanTimes)(place.lat, place.lon, year, month, day) : place.authority === "egypt" ? (0, import_egypt.egyptTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "brunei" ? (0, import_brunei.bruneiTimes)(place.lon, year, month, day, shadow) : place.authority === "qatar" ? (0, import_qatar.qatarTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kuwait" ? (0, import_kuwait.kuwaitTimes)(place.lon, year, month, day, shadow) : place.authority === "jordan" ? (0, import_jordan.jordanTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "tatarstan" ? (0, import_tatarstan.tatarstanTimes)(place.lat, place.lon, year, month, day, place.dipDeg) : place.authority === "cdum" ? (0, import_cdum.cdumTimes)(place.lat, place.lon, year, month, day) : place.authority === "albania" ? (0, import_albania.albaniaTimes)(place.lon, year, month, day, shadow) : place.authority === "bulgaria" ? (0, import_bulgaria.bulgariaTimes)(place.lon, year, month, day, shadow) : place.authority === "banuri" ? (0, import_banuri.banuriTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "wifaq" ? (0, import_wifaq.wifaqTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tehran" ? (0, import_tehran.tehranTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "uae" ? uaeTimes(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "turkiyetakvimi" ? (0, import_turkiyeTakvimi.takvimTimes)(place.lat, place.lon, year, month, day, place.temkin, shadow) : (0, import_indonesia.kemenagTimes)(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
        const c = !t || !fix ? void 0 : fix.correction(place.lat, place.lon, year, month, day, REPEATS[place.authority], REPEATS_BY_MONTH_DAY.has(place.authority));
        const ce = !t || !fix || printedAsr || !((_c = EXTRA_COLUMNS[place.authority]) == null ? void 0 : _c.includes("asr")) ? void 0 : (_d = extraCorrectionAt(place, year, month, day)) == null ? void 0 : _d.asr;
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
  var pack_entry_default = makePack("uae", places);
  return __toCommonJS(pack_entry_exports);
})();
