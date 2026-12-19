/* mihrab-methods — method pack: wifaq, revision 2. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */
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

  // src/data/generated/wifaqTowns.ts
  var data = [{ "id": 1, "name": "Aberdeen", "lat": 57.16, "lon": -2.101, "country": "GB" }, { "id": 2, "name": "Bangor", "lat": 53.224, "lon": -4.132, "country": "GB" }, { "id": 3, "name": "Barrow-in-Furness", "lat": 54.156, "lon": -3.18, "country": "GB" }, { "id": 4, "name": "Batley", "lat": 53.71, "lon": -1.637, "country": "GB" }, { "id": 5, "name": "Belfast", "lat": 54.582, "lon": -5.942, "country": "GB" }, { "id": 6, "name": "Birmingham (Aston)", "lat": 52.488, "lon": -1.959, "country": "GB" }, { "id": 7, "name": "Birmingham (Highgate)", "lat": 52.507, "lon": -1.901, "country": "GB" }, { "id": 8, "name": "Birmingham (Smethwick)", "lat": 52.465, "lon": -1.89, "country": "GB" }, { "id": 9, "name": "Birmingham (Stratford)", "lat": 52.434, "lon": -1.847, "country": "GB" }, { "id": 10, "name": "Birmingham (Washwood Heath)", "lat": 52.499, "lon": -1.855, "country": "GB" }, { "id": 11, "name": "Blackburn", "lat": 53.754, "lon": -2.464, "country": "GB" }, { "id": 12, "name": "Bolton", "lat": 53.569, "lon": -2.444, "country": "GB" }, { "id": 13, "name": "Bradford", "lat": 53.804, "lon": -1.773, "country": "GB" }, { "id": 14, "name": "Brighton", "lat": 50.835, "lon": -0.151, "country": "GB" }, { "id": 15, "name": "Cambridge", "lat": 52.198, "lon": 0.138, "country": "GB" }, { "id": 16, "name": "Cardiff", "lat": 51.479, "lon": -3.192, "country": "GB" }, { "id": 17, "name": "Carshalton", "lat": 51.363, "lon": -0.158, "country": "GB" }, { "id": 18, "name": "Chorley", "lat": 53.648, "lon": -2.621, "country": "GB" }, { "id": 19, "name": "Coventry", "lat": 52.419, "lon": -1.5, "country": "GB" }, { "id": 20, "name": "Dewsbury", "lat": 53.681, "lon": -1.628, "country": "GB" }, { "id": 21, "name": "Doncaster", "lat": 53.516, "lon": -1.132, "country": "GB" }, { "id": 22, "name": "Dudley", "lat": 52.512, "lon": -2.08, "country": "GB" }, { "id": 23, "name": "Glasgow", "lat": 55.851, "lon": -4.252, "country": "GB" }, { "id": 24, "name": "Gloucester", "lat": 51.858, "lon": -2.237, "country": "GB" }, { "id": 25, "name": "Grange-over-Sands", "lat": 54.194, "lon": -2.907, "country": "GB" }, { "id": 26, "name": "Gravesend", "lat": 51.433, "lon": 0.393, "country": "GB" }, { "id": 27, "name": "Halifax", "lat": 53.724, "lon": -1.873, "country": "GB" }, { "id": 28, "name": "High Wycombe", "lat": 51.633, "lon": -0.765, "country": "GB" }, { "id": 29, "name": "Huddersfield", "lat": 53.646, "lon": -1.79, "country": "GB" }, { "id": 30, "name": "Keighley", "lat": 53.87, "lon": -1.903, "country": "GB" }, { "id": 31, "name": "Lancaster", "lat": 54.051, "lon": -2.773, "country": "GB" }, { "id": 32, "name": "Leeds", "lat": 53.806, "lon": -1.567, "country": "GB" }, { "id": 33, "name": "Leicester", "lat": 52.624, "lon": -1.1, "country": "GB" }, { "id": 34, "name": "Liverpool", "lat": 53.395, "lon": -2.962, "country": "GB" }, { "id": 35, "name": "London (Balham)", "lat": 51.447, "lon": -0.15, "country": "GB" }, { "id": 36, "name": "London (Central)", "lat": 51.504, "lon": -0.101, "country": "GB" }, { "id": 37, "name": "London (Croydon)", "lat": 51.387, "lon": -0.112, "country": "GB" }, { "id": 38, "name": "London (Hackney)", "lat": 51.565, "lon": -0.068, "country": "GB" }, { "id": 39, "name": "London (Harlow)", "lat": 51.748, "lon": 0.084, "country": "GB" }, { "id": 40, "name": "London (Hayes)", "lat": 51.504, "lon": -0.412, "country": "GB" }, { "id": 41, "name": "London (Heathrow)", "lat": 51.479, "lon": -0.414, "country": "GB" }, { "id": 42, "name": "London (Newham)", "lat": 51.542, "lon": 0.039, "country": "GB" }, { "id": 43, "name": "London (Slough)", "lat": 51.51, "lon": -0.581, "country": "GB" }, { "id": 44, "name": "London (Walthamstow)", "lat": 51.58, "lon": -0.023, "country": "GB" }, { "id": 45, "name": "London (Wembley)", "lat": 51.517, "lon": -0.067, "country": "GB" }, { "id": 46, "name": "London (Whitechapel)", "lat": 51.517, "lon": -0.067, "country": "GB" }, { "id": 47, "name": "Longford (Ireland)", "lat": 53.726, "lon": -7.797, "country": "IE" }, { "id": 48, "name": "Luton", "lat": 51.894, "lon": -0.427, "country": "GB" }, { "id": 49, "name": "Manchester (Cheetham)", "lat": 53.461, "lon": -2.21, "country": "GB" }, { "id": 50, "name": "Manchester (Didsbury)", "lat": 53.461, "lon": -2.21, "country": "GB" }, { "id": 51, "name": "Manchester (Longsight)", "lat": 53.507, "lon": -2.24, "country": "GB" }, { "id": 52, "name": "Motherwell", "lat": 55.78, "lon": -3.959, "country": "GB" }, { "id": 53, "name": "Newcastle", "lat": 54.974, "lon": -1.646, "country": "GB" }, { "id": 54, "name": "Newhaven", "lat": 50.803, "lon": 0.057, "country": "GB" }, { "id": 55, "name": "Newport", "lat": 51.582, "lon": -2.991, "country": "GB" }, { "id": 56, "name": "Nottingham", "lat": 52.965, "lon": -1.177, "country": "GB" }, { "id": 57, "name": "Nuneaton", "lat": 52.515, "lon": -1.472, "country": "GB" }, { "id": 58, "name": "Oldham", "lat": 53.546, "lon": -2.128, "country": "GB" }, { "id": 59, "name": "Oxford", "lat": 51.749, "lon": -1.231, "country": "GB" }, { "id": 60, "name": "Perth", "lat": 56.399, "lon": -3.439, "country": "GB" }, { "id": 61, "name": "Peterborough", "lat": 52.582, "lon": -0.248, "country": "GB" }, { "id": 62, "name": "Plymouth", "lat": 50.381, "lon": -4.133, "country": "GB" }, { "id": 63, "name": "Preston", "lat": 53.778, "lon": -2.703, "country": "GB" }, { "id": 64, "name": "Purley", "lat": 51.33, "lon": -0.125, "country": "GB" }, { "id": 65, "name": "Reading", "lat": 51.458, "lon": -0.996, "country": "GB" }, { "id": 66, "name": "Redbridge (Seven Kings)", "lat": 51.564, "lon": 0.097, "country": "GB" }, { "id": 67, "name": "Rochdale", "lat": 53.611, "lon": -2.159, "country": "GB" }, { "id": 68, "name": "Rochester", "lat": 51.374, "lon": 0.52, "country": "GB" }, { "id": 69, "name": "Saint Helier (Jersey)", "lat": 49.188, "lon": -2.108, "country": "JE" }, { "id": 70, "name": "Southampton", "lat": 50.91, "lon": -1.4, "country": "GB" }, { "id": 71, "name": "Stevenage", "lat": 51.917, "lon": -0.181, "country": "GB" }, { "id": 72, "name": "Stoke-on-Trent", "lat": 52.699, "lon": -2.511, "country": "GB" }, { "id": 73, "name": "Swansea", "lat": 51.619, "lon": -3.953, "country": "GB" }, { "id": 74, "name": "Telford", "lat": 52.699, "lon": -2.511, "country": "GB" }, { "id": 75, "name": "Wakefield", "lat": 53.684, "lon": -1.509, "country": "GB" }, { "id": 76, "name": "Walsall", "lat": 52.576, "lon": -1.988, "country": "GB" }, { "id": 77, "name": "Warrington", "lat": 53.415, "lon": -2.66, "country": "GB" }, { "id": 78, "name": "Watford", "lat": 51.684, "lon": -0.401, "country": "GB" }, { "id": 79, "name": "Wolverhampton", "lat": 52.595, "lon": -2.13, "country": "GB" }, { "id": 80, "name": "Wrexham", "lat": 53.045, "lon": -2.997, "country": "GB" }, { "id": 81, "name": "York", "lat": 53.956, "lon": -1.063, "country": "GB" }];
  var wifaqTowns_default = data;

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

  // src/authorities/wifaq.ts
  var AUTHORITY = "wifaq";
  var TZ = "Europe/London";
  function buildPlaces() {
    return wifaqTowns_default.map((c) => {
      const key = String(c.id);
      return { authority: AUTHORITY, id: `${AUTHORITY}:${key}`, key, name: c.name, country: c.country, lat: c.lat, lon: c.lon, tz: TZ };
    });
  }
  var wifaq = registerAuthority({
    authority: AUTHORITY,
    revision: METHOD_REVISION.wifaq,
    places: buildPlaces(),
    corrections: corrections_default,
    extraCorrections: corrections_default,
    certification: certification_default,
    description: {
      name: "United Kingdom \u2014 Wifaqul Ulama (Britain)",
      method: "Meeus\u2019s apparent sun, iterated; Fajr at 18\xB0 (the middle of the night where the sun does not reach it); sunrise at \u22120.8333\xB0; Zuhr four minutes after the transit; Asr at two shadow lengths (Hanafi), the noon shadow from the declination near 0h UT; Maghrib five minutes after sunset; Isha at 15\xB0 or a seventh of the night after sunset, whichever is earlier; the nearest minute.",
      countries: ["GB", "JE", "IE"],
      parameters: {
        fajrAngle: 18,
        ishaAngle: 15,
        ishaNightShare: "one seventh of sunset to the next sunrise, where earlier than 15\xB0 or where 15\xB0 is not reached",
        sunriseAltitude: -0.8333,
        asrShadow: 2,
        dhuhr: "four minutes after the sun\u2019s transit",
        maghrib: "five minutes after sunset",
        perpetualTwilight: "Fajr at the middle of that date\u2019s sunset and the previous day\u2019s sunrise, twelve hours earlier",
        rounding: "to the nearest minute",
        sun: "Meeus\u2019s apparent sun, declination and equation of time iterated at each time"
      },
      sources: [{ title: "Wifaqul Ulama (Britain) \u2014 Salah Times and Timetables", url: "https://www.wifaqululama.co.uk/salahtimes/" }],
      spec: "docs/methods.md#united-kingdom-wifaqul-ulama"
    }
  });
  var places = wifaq.places;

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
  var import_uae = __toESM(require_method());
  var import_tehran = __toESM(require_method());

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

  // src/methods/wifaq.ts
  var RAD2 = Math.PI / 180;
  var DAY_MS = 864e5;
  var FAJR = 18;
  var ISHA = 15;
  var HORIZON = -0.8333;
  var ITERATIONS = 3;
  var WIFAQ_DHUHR_MINUTES = 4;
  var WIFAQ_MAGHRIB_MINUTES = 5;
  var SHADOW_SUN_MINUTES = -90;
  function program(latitude, longitude, year, month, day) {
    const d0 = (Date.UTC(year, month, day) - Date.UTC(2e3, 0, 1)) / DAY_MS - 0.5;
    const at = (t) => meeusApparentSun(d0 + t / 1440);
    let noon = 720 - 4 * longitude - at(720).eot;
    for (let i = 0; i < 2; i++) noon = 720 - 4 * longitude - at(noon).eot;
    const sp = Math.sin(latitude * RAD2);
    const cp = Math.cos(latitude * RAD2);
    const event = (altitude, sign, start, fixed) => {
      let t = start;
      for (let i = 0; i < ITERATIONS; i++) {
        const { dec, eot } = at(fixed != null ? fixed : t);
        const c = (Math.sin(altitude * RAD2) - sp * Math.sin(dec)) / (cp * Math.cos(dec));
        if (!(Math.abs(c) <= 1)) return NaN;
        t = 720 - 4 * longitude - eot + sign * 4 * Math.acos(c) / RAD2;
      }
      return t;
    };
    return { noon, event, at };
  }
  var shifted = (year, month, day, by) => {
    const d = new Date(Date.UTC(year, month, day) + by * DAY_MS);
    return [d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()];
  };
  function wifaqRawMinutes(latitude, longitude, year, month, day, asrShadow = 2) {
    const { noon, event, at } = program(latitude, longitude, year, month, day);
    const sunrise = event(HORIZON, -1, noon - 360);
    const sunset = event(HORIZON, 1, noon + 360);
    let fajr = event(-FAJR, -1, 0);
    if (!Number.isFinite(fajr)) fajr = event(-FAJR, -1, noon - 420, 0);
    if (!Number.isFinite(fajr)) {
      const b = shifted(year, month, day, -1);
      const before = program(latitude, longitude, b[0], b[1], b[2]);
      fajr = (sunset + before.event(HORIZON, -1, before.noon - 360)) / 2 - 720;
    }
    const asrAltitude = Math.atan(1 / (asrShadow + Math.tan(Math.abs(latitude * RAD2 - at(SHADOW_SUN_MINUTES).dec)))) / RAD2;
    const n = shifted(year, month, day, 1);
    const next = program(latitude, longitude, n[0], n[1], n[2]);
    const nextSunrise = next.event(HORIZON, -1, next.noon - 360) + 1440;
    return {
      fajr,
      sunrise,
      dhuhr: noon + WIFAQ_DHUHR_MINUTES,
      asr: event(asrAltitude, 1, noon + 200),
      maghrib: sunset + WIFAQ_MAGHRIB_MINUTES,
      isha: event(-ISHA, 1, noon + 420),
      ishaSeventh: sunset + (nextSunrise - sunset) / 7
    };
  }
  function wifaqTimes(latitude, longitude, year, month, day, asrShadow = 2) {
    const r = wifaqRawMinutes(latitude, longitude, year, month, day, asrShadow);
    const near = (m) => Math.floor(m + 0.5);
    const seventh = near(r.ishaSeventh);
    const isha = Number.isFinite(r.isha) ? Math.min(near(r.isha), seventh) : seventh;
    const asr = asrShadow === 1 ? Math.floor(r.asr) : near(r.asr);
    const all = [r.fajr, r.sunrise, r.dhuhr, asr, r.maghrib, isha];
    if (!all.every(Number.isFinite)) return null;
    const start = Date.UTC(year, month, day);
    const at = (m) => new Date(start + m * 6e4);
    return { fajr: at(near(r.fajr)), sunrise: at(near(r.sunrise)), dhuhr: at(near(r.dhuhr)), asr: at(asr), maghrib: at(near(r.maghrib)), isha: at(isha) };
  }

  // src/core/compute.ts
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
        const t = place.authority === "mjc" ? (0, import_mjc.mjcTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "srilanka" ? (0, import_srilanka.srilankaTimes)(place.lat, place.lon, year, month, day, (_a = place.prayerMinutes) != null ? _a : [0, 0, 0, 0, 0, 0, 0], shadow) : place.authority === "oman" ? (0, import_oman.omanTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "maldives" ? (0, import_maldives.maldivesTimes)(place.lat, place.lon, year, month, day, (_b = place.prayerMinutes) != null ? _b : [0, 0, 0, 0, 0, 0], shadow) : place.authority === "norway" ? (0, import_norway.norwayTimes)(place.lat, place.lon, year, month, day) : place.authority === "saudi" ? (0, import_saudi.saudiTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tunisia" ? (0, import_tunisia.tunisiaTimes)(place.lat, place.lon, year, month, day, shadow, (0, import_tunisia.tunisiaTwilightDip)(place, year), place.dipMaghribDeg) : place.authority === "morocco" ? (0, import_morocco2.moroccoTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg) : place.authority === "algeria" ? (0, import_algeria.algeriaTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kazakhstan" ? (0, import_kazakhstan.kazakhstanTimes)(place.lat, place.lon, year, month, day) : place.authority === "egypt" ? (0, import_egypt.egyptTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "brunei" ? (0, import_brunei.bruneiTimes)(place.lon, year, month, day, shadow) : place.authority === "qatar" ? (0, import_qatar.qatarTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kuwait" ? (0, import_kuwait.kuwaitTimes)(place.lon, year, month, day, shadow) : place.authority === "jordan" ? (0, import_jordan.jordanTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "tatarstan" ? (0, import_tatarstan.tatarstanTimes)(place.lat, place.lon, year, month, day, place.dipDeg) : place.authority === "cdum" ? (0, import_cdum.cdumTimes)(place.lat, place.lon, year, month, day) : place.authority === "albania" ? (0, import_albania.albaniaTimes)(place.lon, year, month, day, shadow) : place.authority === "bulgaria" ? (0, import_bulgaria.bulgariaTimes)(place.lon, year, month, day, shadow) : place.authority === "banuri" ? (0, import_banuri.banuriTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "wifaq" ? wifaqTimes(place.lat, place.lon, year, month, day, shadow) : place.authority === "tehran" ? (0, import_tehran.tehranTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "uae" ? (0, import_uae.uaeTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "turkiyetakvimi" ? (0, import_turkiyeTakvimi.takvimTimes)(place.lat, place.lon, year, month, day, place.temkin, shadow) : (0, import_indonesia.kemenagTimes)(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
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
  var pack_entry_default = makePack("wifaq", places);
  return __toCommonJS(pack_entry_exports);
})();
