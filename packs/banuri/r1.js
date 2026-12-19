/* mihrab-methods — method pack: banuri, revision 1. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */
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

  // src/data/generated/banuriCities.ts
  var data = [{ "id": 7537, "name": "Ahmadpur East", "lat": 29.15, "lon": 71.2667 }, { "id": 7554, "name": "Arifwala", "lat": 30.2832, "lon": 73.0667 }, { "id": 7555, "name": "Attock City", "lat": 33.7722, "lon": 72.3683 }, { "id": 7567, "name": "Badin", "lat": 24.65, "lon": 68.8333 }, { "id": 7532, "name": "Bahawalnagar", "lat": 29.9833, "lon": 73.2667 }, { "id": 7497, "name": "Bahawalpur", "lat": 29.4, "lon": 71.6833 }, { "id": 7557, "name": "Bhakkar", "lat": 31.6331, "lon": 71.0665 }, { "id": 7565, "name": "Bhalwal", "lat": 32.2662, "lon": 72.9008 }, { "id": 7516, "name": "Burewala", "lat": 30.1667, "lon": 72.65 }, { "id": 7544, "name": "Chakwal", "lat": 32.9333, "lon": 72.8667 }, { "id": 7551, "name": "Chaman", "lat": 30.9167, "lon": 66.4598 }, { "id": 7548, "name": "Charsadda", "lat": 34.1453, "lon": 71.7315 }, { "id": 7556, "name": "Chichawatni", "lat": 30.5333, "lon": 72.7 }, { "id": 7513, "name": "Chiniot", "lat": 31.7198, "lon": 72.9789 }, { "id": 7535, "name": "Chishtian Mandi", "lat": 29.8003, "lon": 72.8664 }, { "id": 7576, "name": "Chuhar Kana", "lat": 31.75, "lon": 73.8 }, { "id": 7526, "name": "Dadu", "lat": 26.7333, "lon": 67.7833 }, { "id": 7530, "name": "Daska", "lat": 32.3333, "lon": 74.35 }, { "id": 7507, "name": "Dera Ghazi Khan", "lat": 30.0562, "lon": 70.6346 }, { "id": 7543, "name": "Dera Ismail Khan", "lat": 31.8326, "lon": 70.9024 }, { "id": 7566, "name": "Dipalpur", "lat": 30.6667, "lon": 73.65 }, { "id": 7489, "name": "Faisalabad", "lat": 31.4167, "lon": 73.0833 }, { "id": 7527, "name": "Gojra", "lat": 31.15, "lon": 72.6833 }, { "id": 7574, "name": "Gujar Khan", "lat": 33.2667, "lon": 73.3167 }, { "id": 7493, "name": "Gujranwala", "lat": 32.15, "lon": 74.1833 }, { "id": 7504, "name": "Gujrat", "lat": 32.5667, "lon": 74.0833 }, { "id": 7522, "name": "Hafizabad", "lat": 32.0667, "lon": 73.6833 }, { "id": 7571, "name": "Harunabad", "lat": 29.6129, "lon": 73.1389 }, { "id": 7553, "name": "Hasilpur", "lat": 29.7119, "lon": 72.5554 }, { "id": 7584, "name": "Haveli", "lat": 30.45, "lon": 73.7 }, { "id": 7492, "name": "Hyderabad", "lat": 25.3667, "lon": 68.3667 }, { "id": 7496, "name": "Islamabad", "lat": 33.61, "lon": 73.0591 }, { "id": 7517, "name": "Jacobabad", "lat": 28.2837, "lon": 68.436 }, { "id": 7549, "name": "Jalalpur", "lat": 32.6333, "lon": 74.2 }, { "id": 7536, "name": "Jaranwala", "lat": 31.3333, "lon": 73.4333 }, { "id": 7503, "name": "Jhang Sadr", "lat": 31.2738, "lon": 72.312 }, { "id": 7520, "name": "Jhelum", "lat": 32.9333, "lon": 73.7333 }, { "id": 7573, "name": "Kahror Pakka", "lat": 29.6167, "lon": 71.9167 }, { "id": 7539, "name": "Kamalia", "lat": 30.7333, "lon": 72.65 }, { "id": 7560, "name": "Kambar", "lat": 27.6, "lon": 68 }, { "id": 7514, "name": "Kamoke", "lat": 31.9743, "lon": 74.2245 }, { "id": 7552, "name": "Kandhkot", "lat": 28.2333, "lon": 69.1833 }, { "id": 7487, "name": "Karachi", "lat": 24.8667, "lon": 67.05 }, { "id": 7506, "name": "Kasur", "lat": 31.1158, "lon": 74.4467 }, { "id": 7534, "name": "Khairpur", "lat": 27.5333, "lon": 68.7667 }, { "id": 7524, "name": "Khanpur", "lat": 28.6511, "lon": 70.6498 }, { "id": 7558, "name": "Kharian", "lat": 32.8167, "lon": 73.8667 }, { "id": 7541, "name": "Khushab", "lat": 32.2968, "lon": 72.3524 }, { "id": 7525, "name": "Khuzdar", "lat": 27.8, "lon": 66.6167 }, { "id": 7523, "name": "Kohat", "lat": 33.5872, "lon": 71.4422 }, { "id": 7540, "name": "Kot Addu", "lat": 30.4703, "lon": 70.9644 }, { "id": 7575, "name": "Kot Malik", "lat": 30.1958, "lon": 66.9975 }, { "id": 7569, "name": "Kotri", "lat": 25.3667, "lon": 68.3 }, { "id": 7488, "name": "Lahore", "lat": 31.5496, "lon": 74.3436 }, { "id": 7585, "name": "Lala Musa", "lat": 32.7, "lon": 73.9667 }, { "id": 7501, "name": "Larkana", "lat": 27.55, "lon": 68.2167 }, { "id": 7559, "name": "Leiah", "lat": 30.9667, "lon": 70.9333 }, { "id": 7546, "name": "Lodhran", "lat": 29.5328, "lon": 71.6332 }, { "id": 7586, "name": "Mailsi", "lat": 29.7995, "lon": 72.176 }, { "id": 7528, "name": "Mandi Bahauddin", "lat": 32.5832, "lon": 73.5001 }, { "id": 7582, "name": "Mansehra", "lat": 34.3333, "lon": 73.2 }, { "id": 7505, "name": "Mardan", "lat": 34.1985, "lon": 72.0458 }, { "id": 7562, "name": "Mian Channun", "lat": 30.45, "lon": 72.3667 }, { "id": 7550, "name": "Mianwali", "lat": 32.5833, "lon": 71.55 }, { "id": 7510, "name": "Mingaora", "lat": 34.776, "lon": 72.3609 }, { "id": 7512, "name": "Mirpur Khas", "lat": 25.5333, "lon": 69 }, { "id": 7561, "name": "Moro", "lat": 26.6667, "lon": 68 }, { "id": 7491, "name": "Multan", "lat": 30.1956, "lon": 71.4753 }, { "id": 7519, "name": "Muridke", "lat": 31.8025, "lon": 74.2615 }, { "id": 7518, "name": "Muzaffargarh", "lat": 30.0666, "lon": 71.1999 }, { "id": 7578, "name": "Narowal", "lat": 32.1, "lon": 74.8833 }, { "id": 7509, "name": "Nawabshah", "lat": 26.25, "lon": 68.4167 }, { "id": 7547, "name": "Nowshera Cantonment", "lat": 33.9966, "lon": 72.013 }, { "id": 7511, "name": "Okara", "lat": 30.8076, "lon": 73.4457 }, { "id": 7531, "name": "Pakpattan", "lat": 30.35, "lon": 73.4 }, { "id": 7568, "name": "Pano Aqil", "lat": 27.8498, "lon": 69.1165 }, { "id": 7572, "name": "Pattoki", "lat": 31.0167, "lon": 73.85 }, { "id": 7494, "name": "Peshawar", "lat": 34.0075, "lon": 71.5732 }, { "id": 7495, "name": "Quetta", "lat": 30.187, "lon": 67.0124 }, { "id": 7490, "name": "Rawalpindi", "lat": 33.6, "lon": 73.0667 }, { "id": 7515, "name": "Sadiqabad", "lat": 28.3, "lon": 70.1333 }, { "id": 7508, "name": "Sahiwal", "lat": 30.6667, "lon": 73.1 }, { "id": 7498, "name": "Sargodha", "lat": 32.0841, "lon": 72.671 }, { "id": 7581, "name": "Shabqadar", "lat": 34.2155, "lon": 71.5553 }, { "id": 7564, "name": "Shahdadkot", "lat": 27.85, "lon": 67.9 }, { "id": 7580, "name": "Shahdadpur", "lat": 25.9333, "lon": 68.6167 }, { "id": 7502, "name": "Shekhupura", "lat": 31.7133, "lon": 73.9783 }, { "id": 7521, "name": "Shikarpur", "lat": 27.95, "lon": 68.6333 }, { "id": 7579, "name": "Shorko", "lat": 31.9103, "lon": 70.8777 }, { "id": 7583, "name": "Shujaabad", "lat": 29.8833, "lon": 71.3 }, { "id": 7499, "name": "Sialkot", "lat": 32.5, "lon": 74.5167 }, { "id": 7500, "name": "Sukkur", "lat": 27.7, "lon": 68.8667 }, { "id": 7545, "name": "Swabi", "lat": 34.1202, "lon": 72.4721 }, { "id": 7533, "name": "Tando Adam", "lat": 25.7667, "lon": 68.6667 }, { "id": 7529, "name": "Tando Allahyar", "lat": 25.4666, "lon": 68.7166 }, { "id": 7570, "name": "Tando Muhammad Khan", "lat": 25.1337, "lon": 68.5333 }, { "id": 7577, "name": "Toba Tek Singh", "lat": 30.967, "lon": 72.4833 }, { "id": 7563, "name": "Turbat", "lat": 26.0025, "lon": 63.0505 }, { "id": 7538, "name": "Vihari", "lat": 30.0333, "lon": 72.35 }, { "id": 7542, "name": "Wazirabad", "lat": 32.45, "lon": 74.1166 }];
  var banuriCities_default = data;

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

  // src/authorities/banuri.ts
  var AUTHORITY = "banuri";
  var TZ = "Asia/Karachi";
  function buildPlaces() {
    return banuriCities_default.map((c) => {
      const key = String(c.id);
      return { authority: AUTHORITY, id: `${AUTHORITY}:${key}`, key, name: c.name, country: "PK", lat: c.lat, lon: c.lon, tz: TZ };
    });
  }
  var banuri = registerAuthority({
    authority: AUTHORITY,
    revision: METHOD_REVISION.banuri,
    places: buildPlaces(),
    corrections: corrections_default,
    certification: certification_default,
    description: {
      name: "Pakistan \u2014 Jamia Uloom-ul-Islamia, Banuri Town (University of Islamic Sciences, Karachi)",
      method: "Kazakhstan\u2019s sun and arithmetic (a short series for the sun, each time computed once from a fixed first guess of its hour); Fajr and Isha at 18\xB0, sunrise and sunset at \u22120.833\xB0, the zenith at the transit, Asr at two shadow lengths (Hanafi); no margins; the nearest minute.",
      countries: ["PK"],
      parameters: {
        fajrAngle: 18,
        ishaAngle: 18,
        sunriseAltitude: -0.833,
        asrShadow: 2,
        dhuhr: "the zenith (zawal), the sun\u2019s transit, as the page prints it",
        marginMinutes: "none",
        rounding: "to the nearest minute",
        sun: "low-precision series (mean elements linear in time, two terms of the equation of the centre), not iterated"
      },
      sources: [{ title: "\u062C\u0627\u0645\u0639\u06C1 \u0639\u0644\u0648\u0645 \u0627\u0633\u0644\u0627\u0645\u06CC\u06C1 \u0639\u0644\u0627\u0645\u06C1 \u0628\u0646\u0648\u0631\u06CC \u0679\u0627\u0624\u0646 \u2014 \u0646\u0645\u0627\u0632 \u06A9\u06D2 \u0627\u0648\u0642\u0627\u062A", url: "https://www.banuri.edu.pk/namaz-times" }],
      spec: "docs/methods.md#pakistan-jamia-banuri-town"
    }
  });
  var places = banuri.places;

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
  var import_cdum = __toESM(require_method());
  var import_albania = __toESM(require_method());
  var import_bulgaria = __toESM(require_method());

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

  // src/methods/banuri.ts
  var RAD2 = Math.PI / 180;
  var sin2 = (d) => Math.sin(d * RAD2);
  var cos2 = (d) => Math.cos(d * RAD2);
  var tan = (d) => Math.tan(d * RAD2);
  var fix2 = (a, b) => a - b * Math.floor(a / b);
  var TWILIGHT = 18;
  var HORIZON = 0.833;
  var BANURI_ASR_SHADOW = 2;
  function banuriRawMinutes(latitude, longitude, year, month, day, asrShadow = BANURI_ASR_SHADOW) {
    const jd = kazakhstanJulian(year, month + 1, day) - longitude / 360;
    const midday = (t) => fix2(12 - kazakhstanSunAt(jd + t).eqt, 24);
    const at = (angle, t, before) => {
      const { decl } = kazakhstanSunAt(jd + t);
      const x = (-sin2(angle) - sin2(decl) * sin2(latitude)) / (cos2(decl) * cos2(latitude));
      if (!(Math.abs(x) <= 1)) return NaN;
      const h = Math.acos(x) / RAD2 / 15;
      return midday(t) + (before ? -h : h);
    };
    const asrAngle = -Math.atan(1 / (asrShadow + tan(Math.abs(latitude - kazakhstanSunAt(jd + 13 / 24).decl)))) / RAD2;
    const ut = (h) => (h - longitude / 15) * 60;
    return {
      fajr: ut(at(TWILIGHT, 5 / 24, true)),
      sunrise: ut(at(HORIZON, 6 / 24, true)),
      dhuhr: ut(midday(12 / 24)),
      asr: ut(at(asrAngle, 13 / 24, false)),
      maghrib: ut(at(HORIZON, 18 / 24, false)),
      isha: ut(at(TWILIGHT, 18 / 24, false))
    };
  }
  function banuriTimes(latitude, longitude, year, month, day, asrShadow = BANURI_ASR_SHADOW) {
    const r = banuriRawMinutes(latitude, longitude, year, month, day, asrShadow);
    const all = [r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha];
    if (!all.every(Number.isFinite)) return null;
    const start = Date.UTC(year, month, day);
    const at = (m) => new Date(start + Math.floor(m + 0.5) * 6e4);
    return { fajr: at(r.fajr), sunrise: at(r.sunrise), dhuhr: at(r.dhuhr), asr: at(r.asr), maghrib: at(r.maghrib), isha: at(r.isha) };
  }

  // src/core/compute.ts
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
        const t = place.authority === "mjc" ? (0, import_mjc.mjcTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "srilanka" ? (0, import_srilanka.srilankaTimes)(place.lat, place.lon, year, month, day, (_a = place.prayerMinutes) != null ? _a : [0, 0, 0, 0, 0, 0, 0], shadow) : place.authority === "oman" ? (0, import_oman.omanTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "maldives" ? (0, import_maldives.maldivesTimes)(place.lat, place.lon, year, month, day, (_b = place.prayerMinutes) != null ? _b : [0, 0, 0, 0, 0, 0], shadow) : place.authority === "norway" ? (0, import_norway.norwayTimes)(place.lat, place.lon, year, month, day) : place.authority === "saudi" ? (0, import_saudi.saudiTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tunisia" ? (0, import_tunisia.tunisiaTimes)(place.lat, place.lon, year, month, day, shadow, (0, import_tunisia.tunisiaTwilightDip)(place, year), place.dipMaghribDeg) : place.authority === "morocco" ? (0, import_morocco.moroccoTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg) : place.authority === "algeria" ? (0, import_algeria.algeriaTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kazakhstan" ? (0, import_kazakhstan2.kazakhstanTimes)(place.lat, place.lon, year, month, day) : place.authority === "egypt" ? (0, import_egypt.egyptTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "brunei" ? (0, import_brunei.bruneiTimes)(place.lon, year, month, day, shadow) : place.authority === "qatar" ? (0, import_qatar.qatarTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kuwait" ? (0, import_kuwait.kuwaitTimes)(place.lon, year, month, day, shadow) : place.authority === "jordan" ? (0, import_jordan.jordanTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "tatarstan" ? (0, import_tatarstan.tatarstanTimes)(place.lat, place.lon, year, month, day, place.dipDeg) : place.authority === "cdum" ? (0, import_cdum.cdumTimes)(place.lat, place.lon, year, month, day) : place.authority === "albania" ? (0, import_albania.albaniaTimes)(place.lon, year, month, day, shadow) : place.authority === "bulgaria" ? (0, import_bulgaria.bulgariaTimes)(place.lon, year, month, day, shadow) : place.authority === "banuri" ? banuriTimes(place.lat, place.lon, year, month, day, shadow) : place.authority === "wifaq" ? (0, import_wifaq.wifaqTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tehran" ? (0, import_tehran.tehranTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "uae" ? (0, import_uae.uaeTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "turkiyetakvimi" ? (0, import_turkiyeTakvimi.takvimTimes)(place.lat, place.lon, year, month, day, place.temkin, shadow) : (0, import_indonesia.kemenagTimes)(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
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
  var pack_entry_default = makePack("banuri", places);
  return __toCommonJS(pack_entry_exports);
})();
