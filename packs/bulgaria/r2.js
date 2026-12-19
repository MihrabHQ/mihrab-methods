/* mihrab-methods — method pack: bulgaria, revision 2. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */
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

  // src/data/generated/bulgariaTowns.ts
  var data = [{ "id": 1, "name": "Sofia", "bg": "\u0421\u043E\u0444\u0438\u044F", "slug": "sofia", "minutes": 0, "lat": 42.708, "lon": 23.3219 }, { "id": 2, "name": "Aytos", "bg": "\u0410\u0439\u0442\u043E\u0441", "slug": "aytos", "minutes": -15, "lat": 42.708, "lon": 27.0719 }, { "id": 3, "name": "Balchik", "bg": "\u0411\u0430\u043B\u0447\u0438\u043A", "slug": "balchik", "minutes": -18, "lat": 42.708, "lon": 27.8219 }, { "id": 4, "name": "Blagoevgrad", "bg": "\u0411\u043B\u0430\u0433\u043E\u0435\u0432\u0433\u0440\u0430\u0434", "slug": "blagoevgrad", "minutes": 0, "lat": 42.709, "lon": 23.3219 }, { "id": 5, "name": "Burgas", "bg": "\u0411\u0443\u0440\u0433\u0430\u0441", "slug": "burgas", "minutes": -16, "lat": 42.708, "lon": 27.3219 }, { "id": 6, "name": "Byala", "bg": "\u0411\u044F\u043B\u0430", "slug": "byala", "minutes": -17, "lat": 42.708, "lon": 27.5719 }, { "id": 7, "name": "Varna", "bg": "\u0412\u0430\u0440\u043D\u0430", "slug": "varna", "minutes": -18, "lat": 42.709, "lon": 27.8219 }, { "id": 8, "name": "Veliki Preslav", "bg": "\u0412\u0435\u043B\u0438\u043A\u0438 \u041F\u0440\u0435\u0441\u043B\u0430\u0432", "slug": "velikipreslav", "minutes": -13, "lat": 42.708, "lon": 26.5719 }, { "id": 9, "name": "Veliko Tarnovo", "bg": "\u0412\u0435\u043B\u0438\u043A\u043E \u0422\u044A\u0440\u043D\u043E\u0432\u043E", "slug": "velikotarnovo", "minutes": -9, "lat": 42.708, "lon": 25.5719 }, { "id": 10, "name": "Velingrad", "bg": "\u0412\u0435\u043B\u0438\u043D\u0433\u0440\u0430\u0434", "slug": "velingrad", "minutes": -3, "lat": 42.708, "lon": 24.0719 }, { "id": 11, "name": "Gorna Oryahovitsa", "bg": "\u0413\u043E\u0440\u043D\u0430 \u041E\u0440\u044F\u0445\u043E\u0432\u0438\u0446\u0430", "slug": "gornaoryahovitsa", "minutes": -9, "lat": 42.709, "lon": 25.5719 }, { "id": 12, "name": "Gotse Delchev", "bg": "\u0413\u043E\u0446\u0435 \u0414\u0435\u043B\u0447\u0435\u0432", "slug": "gotzedelchev", "minutes": -1, "lat": 42.708, "lon": 23.5719 }, { "id": 13, "name": "Dobrich", "bg": "\u0414\u043E\u0431\u0440\u0438\u0447", "slug": "dobrich", "minutes": -17, "lat": 42.709, "lon": 27.5719 }, { "id": 14, "name": "Isperih", "bg": "\u0418\u0441\u043F\u0435\u0440\u0438\u0445", "slug": "isperih", "minutes": -13, "lat": 42.709, "lon": 26.5719 }, { "id": 15, "name": "Kavarna", "bg": "\u041A\u0430\u0432\u0430\u0440\u043D\u0430", "slug": "kavarna", "minutes": -19, "lat": 42.708, "lon": 28.0719 }, { "id": 16, "name": "Kaolinovo", "bg": "\u041A\u0430\u043E\u043B\u0438\u043D\u043E\u0432\u043E", "slug": "kaolinovo", "minutes": -14, "lat": 42.708, "lon": 26.8219 }, { "id": 17, "name": "Karlovo", "bg": "\u041A\u0430\u0440\u043B\u043E\u0432\u043E", "slug": "karlovo", "minutes": -6, "lat": 42.708, "lon": 24.8219 }, { "id": 18, "name": "Karnobat", "bg": "\u041A\u0430\u0440\u043D\u043E\u0431\u0430\u0442", "slug": "karnobat", "minutes": -14, "lat": 42.709, "lon": 26.8219 }, { "id": 19, "name": "Knezha", "bg": "\u041A\u043D\u0435\u0436\u0430", "slug": "kneja", "minutes": -3, "lat": 42.709, "lon": 24.0719 }, { "id": 20, "name": "Kotel", "bg": "\u041A\u043E\u0442\u0435\u043B", "slug": "kotel", "minutes": -12, "lat": 42.708, "lon": 26.3219 }, { "id": 21, "name": "Krumovgrad", "bg": "\u041A\u0440\u0443\u043C\u043E\u0432\u0433\u0440\u0430\u0434", "slug": "krumovgrad", "minutes": -9, "lat": 42.71, "lon": 25.5719 }, { "id": 22, "name": "Kubrat", "bg": "\u041A\u0443\u0431\u0440\u0430\u0442", "slug": "kubrat", "minutes": -12, "lat": 42.709, "lon": 26.3219 }, { "id": 23, "name": "Kardzhali", "bg": "\u041A\u044A\u0440\u0434\u0436\u0430\u043B\u0438", "slug": "kardjali", "minutes": -8, "lat": 42.708, "lon": 25.3219 }, { "id": 24, "name": "Lovech", "bg": "\u041B\u043E\u0432\u0435\u0447", "slug": "lovech", "minutes": -5, "lat": 42.708, "lon": 24.5719 }, { "id": 25, "name": "Madan", "bg": "\u041C\u0430\u0434\u0430\u043D", "slug": "madan", "minutes": -6, "lat": 42.709, "lon": 24.8219 }, { "id": 26, "name": "Montana", "bg": "\u041C\u043E\u043D\u0442\u0430\u043D\u0430", "slug": "montana", "minutes": 0, "lat": 42.71, "lon": 23.3219 }, { "id": 27, "name": "Nikopol", "bg": "\u041D\u0438\u043A\u043E\u043F\u043E\u043B", "slug": "nikipol", "minutes": -6, "lat": 42.71, "lon": 24.8219 }, { "id": 28, "name": "Nova Zagora", "bg": "\u041D\u043E\u0432\u0430 \u0417\u0430\u0433\u043E\u0440\u0430", "slug": "novazagora", "minutes": -10, "lat": 42.708, "lon": 25.8219 }, { "id": 29, "name": "Novi Pazar", "bg": "\u041D\u043E\u0432\u0438 \u043F\u0430\u0437\u0430\u0440", "slug": "novipazar", "minutes": -15, "lat": 42.709, "lon": 27.0719 }, { "id": 30, "name": "Pazardzhik", "bg": "\u041F\u0430\u0437\u0430\u0440\u0434\u0436\u0438\u043A", "slug": "pazardzhik", "minutes": -4, "lat": 42.708, "lon": 24.3219 }, { "id": 31, "name": "Pleven", "bg": "\u041F\u043B\u0435\u0432\u0435\u043D", "slug": "pleven", "minutes": -5, "lat": 42.709, "lon": 24.5719 }, { "id": 32, "name": "Plovdiv", "bg": "\u041F\u043B\u043E\u0432\u0434\u0438\u0432", "slug": "plovdiv", "minutes": -5, "lat": 42.71, "lon": 24.5719 }, { "id": 33, "name": "Provadia", "bg": "\u041F\u0440\u043E\u0432\u0430\u0434\u0438\u044F", "slug": "provadiya", "minutes": -16, "lat": 42.709, "lon": 27.3219 }, { "id": 34, "name": "Razgrad", "bg": "\u0420\u0430\u0437\u0433\u0440\u0430\u0434", "slug": "razgrad", "minutes": -12, "lat": 42.71, "lon": 26.3219 }, { "id": 35, "name": "Ruse", "bg": "\u0420\u0443\u0441\u0435", "slug": "ruse", "minutes": -10, "lat": 42.709, "lon": 25.8219 }, { "id": 36, "name": "Svishtov", "bg": "\u0421\u0432\u0438\u0449\u043E\u0432", "slug": "svistov", "minutes": -8, "lat": 42.709, "lon": 25.3219 }, { "id": 37, "name": "Silistra", "bg": "\u0421\u0438\u043B\u0438\u0441\u0442\u0440\u0430", "slug": "silistra", "minutes": -16, "lat": 42.71, "lon": 27.3219 }, { "id": 38, "name": "Sitovo", "bg": "\u0421\u0438\u0442\u043E\u0432\u043E", "slug": "sitovo", "minutes": -14, "lat": 42.71, "lon": 26.8219 }, { "id": 39, "name": "Sliven", "bg": "\u0421\u043B\u0438\u0432\u0435\u043D", "slug": "sliven", "minutes": -12, "lat": 42.711, "lon": 26.3219 }, { "id": 40, "name": "Smolyan", "bg": "\u0421\u043C\u043E\u043B\u044F\u043D", "slug": "smolyan", "minutes": -5, "lat": 42.711, "lon": 24.5719 }, { "id": 41, "name": "Stara Zagora", "bg": "\u0421\u0442\u0430\u0440\u0430 \u0417\u0430\u0433\u043E\u0440\u0430", "slug": "starazagora", "minutes": -9, "lat": 42.711, "lon": 25.5719 }, { "id": 42, "name": "Tvarditsa", "bg": "\u0422\u0432\u044A\u0440\u0434\u0438\u0446\u0430", "slug": "tvarditza", "minutes": -10, "lat": 42.71, "lon": 25.8219 }, { "id": 43, "name": "Targovishte", "bg": "\u0422\u044A\u0440\u0433\u043E\u0432\u0438\u0449\u0435", "slug": "targoviste", "minutes": -13, "lat": 42.71, "lon": 26.5719 }, { "id": 44, "name": "Harmanli", "bg": "\u0425\u0430\u0440\u043C\u0430\u043D\u043B\u0438", "slug": "harmanli", "minutes": -10, "lat": 42.711, "lon": 25.8219 }, { "id": 45, "name": "Haskovo", "bg": "\u0425\u0430\u0441\u043A\u043E\u0432\u043E", "slug": "haskovo", "minutes": -9, "lat": 42.712, "lon": 25.5719 }, { "id": 46, "name": "Shumen", "bg": "\u0428\u0443\u043C\u0435\u043D", "slug": "shumen", "minutes": -14, "lat": 42.711, "lon": 26.8219 }, { "id": 47, "name": "Yakoruda", "bg": "\u042F\u043A\u043E\u0440\u0443\u0434\u0430", "slug": "yakoruda", "minutes": -1, "lat": 42.709, "lon": 23.5719 }, { "id": 48, "name": "Yambol", "bg": "\u042F\u043C\u0431\u043E\u043B", "slug": "yambol", "minutes": -12, "lat": 42.712, "lon": 26.3219 }];
  var bulgariaTowns_default = data;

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

  // src/authorities/bulgaria.ts
  var AUTHORITY = "bulgaria";
  var TZ = "Europe/Sofia";
  function buildPlaces() {
    return bulgariaTowns_default.map((c) => {
      const key = String(c.id);
      return { authority: AUTHORITY, id: `${AUTHORITY}:${key}`, key, name: c.name, country: "BG", lat: c.lat, lon: c.lon, tz: TZ };
    });
  }
  var bulgaria = registerAuthority({
    authority: AUTHORITY,
    revision: METHOD_REVISION.bulgaria,
    places: buildPlaces(),
    corrections: corrections_default,
    certification: certification_default,
    description: {
      name: "Bulgaria \u2014 Grand Mufti\u2019s Office",
      method: "One table, computed for Sofia with the sun taken once a day, at 11h UT of the day before: Meeus\u2019s apparent sun, one declination and one equation of time for the day; Fajr at 18\xB0, Isha at 17\xB0, sunrise and Maghrib at \u22120.8333\xB0, Asr at one shadow length; Fajr a minute earlier, sunrise 7 earlier, Dhuhr 5 later, Asr 4 later, Maghrib 7 later; the nearest minute. Each other town is Sofia\u2019s table plus its whole minutes.",
      countries: ["BG"],
      parameters: {
        fajrAngle: 18,
        ishaAngle: 17,
        sunriseAltitude: -0.8333,
        asrShadow: 1,
        sun: "Meeus\u2019s apparent sun, taken once for the whole day at 11h UT of the day before; no time iterated to its own moment",
        marginMinutes: "Fajr 1 minute earlier; sunrise 7 earlier, Dhuhr 5 later, Asr 4 later, Maghrib 7 later; Isha none",
        towns: "the reference town\u2019s table plus the town\u2019s whole minutes",
        rounding: "to the nearest minute"
      },
      sources: [{ title: "\u0413\u043B\u0430\u0432\u043D\u043E \u043C\u044E\u0444\u0442\u0438\u0439\u0441\u0442\u0432\u043E \u2014 \u0412\u0440\u0435\u043C\u0435\u043D\u0430 \u0437\u0430 \u043D\u0430\u043C\u0430\u0437", url: "https://www.grandmufti.bg/bg/home/vremena-za-namaz.html" }],
      spec: "docs/methods.md#bulgaria"
    }
  });
  var places = bulgaria.places;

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

  // src/methods/townTable.ts
  var RAD2 = Math.PI / 180;
  var DAY_MS = 864e5;
  var FAJR = 18;
  var ISHA = 17;
  var HORIZON = 0.8333;
  function townMinutes(table, longitude) {
    return Math.floor((table.lon - longitude) * 4 + 0.5);
  }
  function townTableRawMinutes(table, longitude, year, month, day, asrShadow = 1) {
    const d0 = (Date.UTC(year, month, day) - Date.UTC(2e3, 0, 1)) / DAY_MS - 0.5;
    const { dec, eot } = meeusApparentSun(d0 + table.sunAt);
    const add = townMinutes(table, longitude);
    const noon = 720 - 4 * table.lon - eot;
    const sp = Math.sin(table.lat * RAD2);
    const cp = Math.cos(table.lat * RAD2);
    const event = (altitude, sign) => {
      const c = (Math.sin(altitude * RAD2) - sp * Math.sin(dec)) / (cp * Math.cos(dec));
      return noon + sign * 4 * Math.acos(c) / RAD2;
    };
    const asrAltitude = Math.atan(1 / (asrShadow + Math.tan(Math.abs(table.lat * RAD2 - dec)))) / RAD2;
    const m = table.margins;
    return {
      fajr: event(-FAJR, -1) + m.fajr + add,
      sunrise: event(-HORIZON, -1) + m.sunrise + add,
      dhuhr: noon + m.dhuhr + add,
      asr: event(asrAltitude, 1) + m.asr + add,
      maghrib: event(-HORIZON, 1) + m.maghrib + add,
      isha: event(-ISHA, 1) + m.isha + add
    };
  }
  function townTableTimes(table, longitude, year, month, day, asrShadow = 1) {
    const r = townTableRawMinutes(table, longitude, year, month, day, asrShadow);
    const start = Date.UTC(year, month, day);
    const at = (minutes) => new Date(start + Math.floor(minutes + 0.5) * 6e4);
    return { fajr: at(r.fajr), sunrise: at(r.sunrise), dhuhr: at(r.dhuhr), asr: at(r.asr), maghrib: at(r.maghrib), isha: at(r.isha) };
  }

  // src/methods/bulgaria.ts
  var BULGARIA_TABLE = {
    lat: 42.708,
    lon: 23.3219,
    sunAt: -13 / 24,
    margins: { fajr: -1, sunrise: -7, dhuhr: 5, asr: 4, maghrib: 7, isha: 0 }
  };
  var BULGARIA_SUN_YEAR = 2026;
  var DAY_MS2 = 864e5;
  function bulgariaTableFor(year) {
    const years = (Date.UTC(BULGARIA_SUN_YEAR, 0, 1) - Date.UTC(year, 0, 1)) / DAY_MS2;
    return { ...BULGARIA_TABLE, sunAt: BULGARIA_TABLE.sunAt + years };
  }
  function bulgariaTimes(longitude, year, month, day, asrShadow = 1) {
    return townTableTimes(bulgariaTableFor(year), longitude, year, month, day, asrShadow);
  }

  // src/core/compute.ts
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
    const printed = printedAsrShadow(authority);
    const want = asr != null ? asr : asrShadow === 2 ? "hanafi" : "printed";
    const shadow = want === "printed" || ONE_ASR.has(authority) ? printed : want === "shafii" ? 1 : 2;
    return { shadow, printed: shadow === printed };
  }
  var REPEATS = { bulgaria: BULGARIA_SUN_YEAR, maldives: import_maldives.MALDIVES_LIST_YEAR, srilanka: import_srilanka.SRILANKA_LIST_YEAR };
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
        const t = place.authority === "mjc" ? (0, import_mjc.mjcTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "srilanka" ? (0, import_srilanka.srilankaTimes)(place.lat, place.lon, year, month, day, (_a = place.prayerMinutes) != null ? _a : [0, 0, 0, 0, 0, 0, 0], shadow) : place.authority === "oman" ? (0, import_oman.omanTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "maldives" ? (0, import_maldives.maldivesTimes)(place.lat, place.lon, year, month, day, (_b = place.prayerMinutes) != null ? _b : [0, 0, 0, 0, 0, 0], shadow) : place.authority === "norway" ? (0, import_norway.norwayTimes)(place.lat, place.lon, year, month, day) : place.authority === "saudi" ? (0, import_saudi.saudiTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tunisia" ? (0, import_tunisia.tunisiaTimes)(place.lat, place.lon, year, month, day, shadow, (0, import_tunisia.tunisiaTwilightDip)(place, year), place.dipMaghribDeg) : place.authority === "morocco" ? (0, import_morocco2.moroccoTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg) : place.authority === "algeria" ? (0, import_algeria.algeriaTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kazakhstan" ? (0, import_kazakhstan.kazakhstanTimes)(place.lat, place.lon, year, month, day) : place.authority === "egypt" ? (0, import_egypt.egyptTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "brunei" ? (0, import_brunei.bruneiTimes)(place.lon, year, month, day, shadow) : place.authority === "qatar" ? (0, import_qatar.qatarTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kuwait" ? (0, import_kuwait.kuwaitTimes)(place.lon, year, month, day, shadow) : place.authority === "jordan" ? (0, import_jordan.jordanTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "tatarstan" ? (0, import_tatarstan.tatarstanTimes)(place.lat, place.lon, year, month, day, place.dipDeg) : place.authority === "cdum" ? (0, import_cdum.cdumTimes)(place.lat, place.lon, year, month, day) : place.authority === "albania" ? (0, import_albania.albaniaTimes)(place.lon, year, month, day, shadow) : place.authority === "bulgaria" ? bulgariaTimes(place.lon, year, month, day, shadow) : place.authority === "banuri" ? (0, import_banuri.banuriTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "wifaq" ? (0, import_wifaq.wifaqTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tehran" ? (0, import_tehran.tehranTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "uae" ? (0, import_uae.uaeTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "turkiyetakvimi" ? (0, import_turkiyeTakvimi.takvimTimes)(place.lat, place.lon, year, month, day, place.temkin, shadow) : (0, import_indonesia.kemenagTimes)(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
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
  var pack_entry_default = makePack("bulgaria", places);
  return __toCommonJS(pack_entry_exports);
})();
