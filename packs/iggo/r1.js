/* mihrab-methods — method pack: iggo, revision 1. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */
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

  // src/data/generated/iggoCities.ts
  var data = [{ "id": "wien", "name": "Wien", "lat": 48.21, "lon": 16.344, "ishaDeg": 16 }, { "id": "bregenz", "name": "Bregenz", "lat": 47.51, "lon": 9.724, "ishaDeg": 16 }, { "id": "eisenstadt", "name": "Eisenstadt", "lat": 47.91, "lon": 16.694, "ishaDeg": 16 }, { "id": "graz", "name": "Graz", "lat": 47.08, "lon": 15.414, "ishaDeg": 16 }, { "id": "innsbruck", "name": "Innsbruck", "lat": 47.27, "lon": 11.404, "ishaDeg": 16 }, { "id": "klagenfurt", "name": "Klagenfurt", "lat": 46.624, "lon": 14.304, "ishaDeg": 16 }, { "id": "linz", "name": "Linz", "lat": 48.284, "lon": 14.242, "ishaDeg": 16 }, { "id": "salzburg", "name": "Salzburg", "lat": 47.82, "lon": 13.044, "ishaDeg": 16 }, { "id": "st-poelten", "name": "St. P\xF6lten", "lat": 48.209, "lon": 15.609, "ishaDeg": 16 }];
  var iggoCities_default = data;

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

  // src/authorities/iggo.ts
  var AUTHORITY = "iggo";
  var TZ = "Europe/Vienna";
  function buildPlaces() {
    return iggoCities_default.map((p) => {
      const key = String(p.id);
      return {
        authority: AUTHORITY,
        id: `${AUTHORITY}:${key}`,
        key,
        name: p.name,
        country: "AT",
        lat: p.lat,
        lon: p.lon,
        tz: TZ,
        ishaDeg: p.ishaDeg
      };
    });
  }
  var iggo = registerAuthority({
    authority: AUTHORITY,
    revision: METHOD_REVISION.iggo,
    places: buildPlaces(),
    corrections: corrections_default,
    certification: certification_default,
    description: {
      "name": "Austria \u2014 IGG\xD6 (Islamische Glaubensgemeinschaft in \xD6sterreich), Diyanet\u2019s tables",
      "method": "IGG\xD6\u2019s unified prayer times for its nine cities are Diyanet\u2019s tables: the Congress method as Diyanet computes it (see Sweden and Diyanet), Isha at 16\xB0, each city at the point Diyanet\u2019s program computes it at \u2014 Linz at the point of Diyanet\u2019s Leonding, not of its Linz.",
      "countries": [
        "AT"
      ],
      "parameters": {
        "method": "Diyanet\u2019s (the Congress method as Diyanet computes it)",
        "fajrAngle": 18,
        "ishaAngle": 16,
        "sunriseAltitude": -0.833,
        "asrShadow": 1,
        "temkin.sunrise": -7,
        "temkin.dhuhr": 5,
        "temkin.asr": 4,
        "temkin.maghrib": 7,
        "rounding": "to the nearest minute, after the method\u2019s own temkin"
      },
      "sources": [
        {
          "title": "IGG\xD6 \u2014 Einheitliche Gebetszeiten",
          "url": "https://www.derislam.at/service/einheitliche-gebetszeiten/"
        }
      ],
      "spec": "docs/methods.md#austria-iggo-diyanets-tables"
    }
  });
  var places = iggo.places;

  // src/methods/sweden.ts
  var RAD = Math.PI / 180;
  var DAY_MS = 864e5;
  var RISE_SET = -0.833;
  var FAJR_ANGLE = -18;
  var CONGRESS_ISHA_DEG = 16;
  var TEMKIN = { sunrise: -7, dhuhr: 5, asr: 4, maghrib: 7 };
  var FLOOR = 300;
  var BAND = 20;
  var ANCHOR_SLACK = 1;
  var SEARCH_DAYS = 200;
  var dayKeyOf = (y, m, d) => Date.UTC(y, m, d) / DAY_MS;
  var yearOf = (k) => new Date(k * DAY_MS).getUTCFullYear();
  var midsummerOf = (k) => dayKeyOf(yearOf(k), 5, 21);
  var SUN_INSTANT_S = -45;
  var EOT_ADD_MIN = 176e-5;
  function eotResidualS(L) {
    return 0.033377 * Math.sin(L) + 7721e-6 * Math.cos(L) - 229e-6 * Math.sin(2 * L) + 4198e-6 * Math.cos(2 * L) - 0.02346 * Math.sin(3 * L) - 0.026434 * Math.cos(3 * L);
  }
  function decResidualDeg(L) {
    return -11539e-9 - 36174e-9 * Math.sin(L) - 21101e-9 * Math.cos(L) + 20235e-9 * Math.sin(2 * L) - 22534e-9 * Math.cos(2 * L);
  }
  function sunAt(utcMs) {
    const T = (utcMs / DAY_MS - 10957.5) / 36525;
    const L0 = ((280.46646 + T * (36000.76983 + 3032e-7 * T)) % 360 + 360) % 360;
    const M = (357.52911 + T * (35999.05029 - 1537e-7 * T)) * RAD;
    const C = (1.914602 - T * (4817e-6 + 14e-6 * T)) * Math.sin(M) + (0.019993 - 101e-6 * T) * Math.sin(2 * M) + 289e-6 * Math.sin(3 * M);
    const om = (125.04 - 1934.136 * T) * RAD;
    const Ls = (280.4665 + 36000.7698 * T) * RAD;
    const Lm = (218.3165 + 481267.8813 * T) * RAD;
    const eps = 23 + (26 + (21.448 - T * (46.815 + T * (59e-5 - T * 1813e-6))) / 60) / 60 + (9.2 * Math.cos(om) + 0.57 * Math.cos(2 * Ls) + 0.1 * Math.cos(2 * Lm) - 0.09 * Math.cos(2 * om)) / 3600;
    const lam = (L0 + C) * RAD;
    const ra = (Math.atan2(Math.cos(eps * RAD) * Math.sin(lam), Math.cos(lam)) / RAD % 360 + 360) % 360;
    const dec = Math.asin(Math.sin(eps * RAD) * Math.sin(lam)) + decResidualDeg(L0 * RAD) * RAD;
    const eot = (((L0 - ra + 180) % 360 + 360) % 360 - 180) * 4 + EOT_ADD_MIN - eotResidualS(L0 * RAD) / 60;
    return { dec, eot };
  }
  var Solar = class {
    constructor(day, lat, lon) {
      __publicField(this, "day", day);
      __publicField(this, "lat", lat);
      __publicField(this, "lon", lon);
      __publicField(this, "dec");
      __publicField(this, "transit");
      const { dec, eot } = sunAt(day * DAY_MS + SUN_INSTANT_S * 1e3);
      this.dec = dec;
      this.transit = 720 - 4 * lon - eot;
    }
    hourAngle(alt) {
      const c = (Math.sin(alt * RAD) - Math.sin(this.lat * RAD) * Math.sin(this.dec)) / (Math.cos(this.lat * RAD) * Math.cos(this.dec));
      if (c < -1 || c > 1) return null;
      return Math.acos(c) / RAD * 4;
    }
    rising(alt) {
      const h = this.hourAngle(alt);
      return h === null ? null : this.transit - h;
    }
    setting(alt) {
      const h = this.hourAngle(alt);
      return h === null ? null : this.transit + h;
    }
    /** Asr: the shadow of a thing is its noon shadow plus `shadow` lengths. */
    asr(shadow) {
      const noonAlt = 90 - Math.abs(this.lat - this.dec / RAD);
      if (noonAlt <= 0) return null;
      const alt = Math.atan(1 / (shadow + Math.tan((90 - noonAlt) * RAD))) / RAD;
      return this.setting(alt);
    }
  };
  var CongressYear = class {
    /**
     * `clockOffset`: minutes east of UTC of the clock the table is printed in,
     * when known. Diyanet walks the gradual transition on that clock, which
     * matters only where the true time just past the gap falls on the other
     * side of local midnight from the takdir (far east of a zone's meridian,
     * as at Aihui): see `ramp`.
     */
    constructor(lat, lon, year, ishaDeg = CONGRESS_ISHA_DEG, clockOffset) {
      __publicField(this, "lat", lat);
      __publicField(this, "lon", lon);
      __publicField(this, "year", year);
      __publicField(this, "clockOffset", clockOffset);
      __publicField(this, "solars", /* @__PURE__ */ new Map());
      __publicField(this, "riseSets", /* @__PURE__ */ new Map());
      __publicField(this, "ratioValue");
      __publicField(this, "gap");
      __publicField(this, "floors");
      __publicField(this, "ramps", /* @__PURE__ */ new Map());
      __publicField(this, "extremes", /* @__PURE__ */ new Map());
      __publicField(this, "carriedCache", /* @__PURE__ */ new Map());
      __publicField(this, "ishaAngle");
      this.ishaAngle = -ishaDeg;
    }
    solar(day) {
      let s = this.solars.get(day);
      if (!s) {
        s = new Solar(day, this.lat, this.lon);
        this.solars.set(day, s);
      }
      return s;
    }
    /** Printed (temkin) sunrise and Maghrib with the five-hour floors. */
    riseSet(day) {
      const cached = this.riseSets.get(day);
      if (cached) return cached;
      const s = this.solar(day);
      const dhuhr = s.transit + TEMKIN.dhuhr;
      const half = FLOOR / 2;
      const rawSr = s.rising(RISE_SET);
      const rawSs = s.setting(RISE_SET);
      let nsr;
      let nss;
      if (this.midsummerFloors(day)) {
        const [hi, lo] = this.dhuhrExtremes(day);
        nsr = hi - 720 + half;
        nss = lo + 720 - half;
      } else {
        nsr = dhuhr - 720 + half;
        nss = dhuhr + 720 - half;
      }
      let sr;
      let ss;
      if (rawSr === null || rawSs === null) {
        const noonUp = 90 - Math.abs(this.lat - s.dec / RAD) > RISE_SET;
        [sr, ss] = noonUp ? [nsr, nss] : [dhuhr - half, dhuhr + half];
      } else {
        sr = rawSr + TEMKIN.sunrise;
        ss = rawSs + TEMKIN.maghrib;
      }
      sr = Math.max(Math.min(sr, dhuhr - half), nsr);
      ss = Math.min(Math.max(ss, dhuhr + half), nss);
      let held;
      if (this.midsummerFloors(day)) {
        const mid = midsummerOf(day);
        if (day === mid) held = true;
        else if (day > mid) {
          const prev = this.riseSet(day - 1);
          if (prev.held && ss > prev.ss) {
            ss = prev.ss;
            held = true;
          }
        }
      }
      const rs = { sr, ss, held };
      this.riseSets.set(day, rs);
      return rs;
    }
    dhuhrOf(day) {
      return this.solar(day).transit + TEMKIN.dhuhr;
    }
    /** Does the day's Maghrib fall on the night's floor (or the sun not set at all)? */
    maghribFloored(day) {
      const s = this.solar(day);
      const st = s.setting(RISE_SET);
      return st === null || st + TEMKIN.maghrib > s.transit + TEMKIN.dhuhr + 720 - FLOOR / 2;
    }
    /**
     * The Dhuhrs the anchored night floors go by: [latest, earliest]. Before
     * midsummer, sunrise is held against midsummer's Dhuhr and a floored
     * Maghrib against the latest Dhuhr since its floor began; after it, every
     * Dhuhr from midsummer on — so the floored times never step back.
     */
    dhuhrExtremes(day) {
      const cached = this.extremes.get(day);
      if (cached) return cached;
      const mid = midsummerOf(day);
      let out;
      if (day <= mid) {
        let maxRun = this.dhuhrOf(day);
        if (this.maghribFloored(day)) {
          for (let d = day - 1; d > day - 120 && this.maghribFloored(d); d -= 1) maxRun = Math.max(maxRun, this.dhuhrOf(d));
        }
        out = [Math.max(this.dhuhrOf(day), this.dhuhrOf(mid)), Math.min(maxRun, this.dhuhrOf(mid))];
      } else {
        let hi = -Infinity;
        let lo = Infinity;
        for (let d = mid; d <= day; d += 1) {
          const v = this.dhuhrOf(d);
          hi = Math.max(hi, v);
          lo = Math.min(lo, v);
        }
        out = [hi, lo];
      }
      this.extremes.set(day, out);
      return out;
    }
    /**
     * Is midsummer's night floored at both ends — the day's own floors
     * leaving it five hours, or within a minute of five (Torsby's 300.5 is
     * anchored, Fagersta's 302 is not)? Then that night anchors the season.
     */
    midsummerFloors(day) {
      if (this.floors === void 0) {
        const s = this.solar(midsummerOf(day));
        const sr = s.rising(RISE_SET);
        const ss = s.setting(RISE_SET);
        const dhuhr = s.transit + TEMKIN.dhuhr;
        const half = FLOOR / 2;
        if (sr === null || ss === null) this.floors = true;
        else {
          const psr = Math.max(sr + TEMKIN.sunrise, dhuhr - 720 + half);
          const pss = Math.min(ss + TEMKIN.maghrib, dhuhr + 720 - half);
          this.floors = 1440 - (pss - psr) <= FLOOR + ANCHOR_SLACK;
        }
      }
      return this.floors;
    }
    /** The day's night: 24 h less the printed day. */
    night(day) {
      const { sr, ss } = this.riseSet(day);
      return 1440 - (ss - sr);
    }
    fajr18(day) {
      return this.solar(day).rising(FAJR_ANGLE);
    }
    isha16(day) {
      return this.solar(day).setting(this.ishaAngle);
    }
    trueTime(key, day) {
      return key === "fajr" ? this.fajr18(day) : this.isha16(day);
    }
    /** First and last day on which the 18° dawn does not form, or null when it forms all year. */
    gapDays() {
      if (this.gap !== void 0) return this.gap;
      const mid = dayKeyOf(this.year, 5, 21);
      if (this.fajr18(mid) !== null) {
        const isha = this.solar(mid).setting(-CONGRESS_ISHA_DEG);
        this.gap = this.lat > 0 && isha !== null && this.carriedRaw(mid)[1] < isha ? [mid, mid] : null;
        return this.gap;
      }
      let a = mid;
      while (this.fajr18(a - 1) === null && mid - a < SEARCH_DAYS) a -= 1;
      let b = mid;
      while (this.fajr18(b + 1) === null && b - mid < SEARCH_DAYS) b += 1;
      this.gap = [a, b];
      return this.gap;
    }
    /**
     * The carried ratio: a third of the sharia night (this day's Maghrib to
     * the next dawn — the last one, a day on) over the day's night, on the
     * last day before midsummer on which the 18° dawn forms.
     */
    ratio() {
      if (this.ratioValue !== void 0) return this.ratioValue;
      let d = dayKeyOf(this.year, 5, 21);
      let f = this.fajr18(d);
      let steps = 0;
      while (f === null && steps < SEARCH_DAYS) {
        d -= 1;
        f = this.fajr18(d);
        steps += 1;
      }
      if (f === null) {
        this.ratioValue = null;
        return null;
      }
      const { ss } = this.riseSet(d);
      const S = f + 1440 - ss;
      this.ratioValue = S / 3 / this.night(d);
      return this.ratioValue;
    }
    /** Fajr and Isha from the carried ratio, with midsummer's as the bound where its floors are in force. */
    /** Fajr and Isha from the carried share, before any season rule. */
    carriedRaw(day) {
      var _a;
      const r = (_a = this.ratio()) != null ? _a : 0;
      const { sr, ss } = this.riseSet(day);
      const n = this.night(day);
      return [sr - r * (FAJR_ANGLE / -CONGRESS_ISHA_DEG) * n, ss + r * n];
    }
    /**
     * Fajr and Isha from the carried share. Where midsummer's night anchors
     * the season: before midsummer never an earlier Fajr nor a later Isha than
     * midsummer's; after it, than on any day since — as the floored sunrise.
     */
    carried(day) {
      const cached = this.carriedCache.get(day);
      if (cached) return cached;
      const mid = midsummerOf(day);
      let out;
      if (!this.midsummerFloors(day) || day === mid) out = this.carriedRaw(day);
      else if (day < mid) {
        const [f, i] = this.carriedRaw(day);
        const [mf, mi] = this.carried(mid);
        out = [Math.max(f, mf), Math.min(i, mi)];
      } else {
        let prev = this.carried(mid);
        for (let d = mid + 1; d < day; d += 1) {
          let c = this.carriedCache.get(d);
          if (!c) {
            const [f2, i2] = this.carriedRaw(d);
            c = [Math.max(f2, prev[0]), Math.min(i2, prev[1])];
            this.carriedCache.set(d, c);
          }
          prev = c;
        }
        const [f, i] = this.carriedRaw(day);
        out = [Math.max(f, prev[0]), Math.min(i, prev[1])];
      }
      this.carriedCache.set(day, out);
      return out;
    }
    /** The gradual transition between the true time and the takdir. */
    ramp(day, side, key) {
      const gap = this.gapDays();
      if (!gap) return this.trueTime(key, day);
      const [d1, d2] = gap;
      const idx = key === "fajr" ? 0 : 1;
      const cacheKey = side + key;
      let ramp = this.ramps.get(cacheKey);
      if (!ramp) {
        const edge2 = side === "in" ? d1 : d2;
        const T2 = this.carried(edge2)[idx];
        const step = side === "in" ? -1 : 1;
        let far2 = null;
        const first = this.trueTime(key, edge2 + step);
        const localDay = (m) => {
          var _a;
          return Math.floor((m + ((_a = this.clockOffset) != null ? _a : 0)) / 1440);
        };
        const wrapped = side === "out" && key === "fajr" && this.clockOffset !== void 0 && first !== null && localDay(first) !== localDay(T2);
        for (let d = edge2 + step; !wrapped && Math.abs(d - edge2) < SEARCH_DAYS; d += step) {
          const t = this.trueTime(key, d);
          if (t !== null && Math.abs(t - T2) <= BAND) far2 = d;
          else if (far2 !== null) break;
        }
        ramp = { edge: edge2, T: T2, far: far2, bump: wrapped };
        this.ramps.set(cacheKey, ramp);
      }
      const { edge, T, far } = ramp;
      if (far === null) return this.trueTime(key, day);
      const inside = side === "in" ? far <= day && day < edge : edge < day && day <= far;
      if (!inside) return this.trueTime(key, day);
      const sign = key === "fajr" ? 1 : -1;
      return T + sign * BAND * Math.abs(day - edge) / Math.abs(far - edge);
    }
    /** The day's six times, minutes past its 0h UT. */
    times(day, asrShadow) {
      var _a, _b;
      const s = this.solar(day);
      const { sr, ss } = this.riseSet(day);
      const dhuhr = s.transit + TEMKIN.dhuhr;
      const rawAsr = s.asr(asrShadow);
      let asr = rawAsr === null ? dhuhr : rawAsr + TEMKIN.asr;
      asr = Math.max(dhuhr, Math.min(asr, ss));
      let fajr = this.fajr18(day);
      let isha = this.isha16(day);
      const gap = this.gapDays();
      if (gap) {
        const [d1, d2] = gap;
        if (d1 <= day && day <= d2) {
          [fajr, isha] = this.carried(day);
          if (day === d1 || day === d2) {
            const side = day === d1 ? "in" : "out";
            this.ramp(day, side, "fajr");
            this.ramp(day, side, "isha");
            if (((_a = this.ramps.get(side + "fajr")) == null ? void 0 : _a.bump) && fajr !== null) fajr += BAND;
            if (((_b = this.ramps.get(side + "isha")) == null ? void 0 : _b.bump) && isha !== null) isha -= BAND;
          }
        } else if (day < d1) {
          fajr = this.ramp(day, "in", "fajr");
          isha = this.ramp(day, "in", "isha");
        } else {
          fajr = this.ramp(day, "out", "fajr");
          isha = this.ramp(day, "out", "isha");
        }
      }
      return {
        fajr: fajr != null ? fajr : sr - 60,
        sunrise: sr,
        dhuhr,
        asr,
        maghrib: ss,
        isha: isha != null ? isha : ss + 60
      };
    }
  };
  var years = /* @__PURE__ */ new Map();
  var MAX_CACHED_YEARS = 12;
  function yearFor(lat, lon, year, ishaDeg = CONGRESS_ISHA_DEG, clockOffset) {
    const key = `${lat.toFixed(5)},${lon.toFixed(5)},${year},${ishaDeg},${clockOffset != null ? clockOffset : ""}`;
    let cy = years.get(key);
    if (!cy) {
      if (years.size >= MAX_CACHED_YEARS) years.delete(years.keys().next().value);
      cy = new CongressYear(lat, lon, year, ishaDeg, clockOffset);
      years.set(key, cy);
    }
    return cy;
  }
  function congressTimes(latitude, longitude, year, month, day, asrShadow = 1, ishaDeg = CONGRESS_ISHA_DEG, clockOffset) {
    const key = dayKeyOf(year, month, day);
    const t = yearFor(latitude, longitude, year, ishaDeg, clockOffset).times(key, asrShadow);
    const start = key * DAY_MS;
    const at = (m) => new Date(start + m * 6e4);
    return { fajr: at(t.fajr), sunrise: at(t.sunrise), dhuhr: at(t.dhuhr), asr: at(t.asr), maghrib: at(t.maghrib), isha: at(t.isha) };
  }

  // src/core/compute.ts
  var import_morocco = __toESM(require_method());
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
        const t = place.prayerPoints ? perPrayer(place, place.prayerPoints, year, month, day, shadow) : congressTimes(place.lat, place.lon, year, month, day, shadow, place.ishaDeg, clock);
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
        const t = place.authority === "mjc" ? (0, import_mjc.mjcTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "srilanka" ? (0, import_srilanka.srilankaTimes)(place.lat, place.lon, year, month, day, (_a = place.prayerMinutes) != null ? _a : [0, 0, 0, 0, 0, 0, 0], shadow) : place.authority === "oman" ? (0, import_oman.omanTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "maldives" ? (0, import_maldives.maldivesTimes)(place.lat, place.lon, year, month, day, (_b = place.prayerMinutes) != null ? _b : [0, 0, 0, 0, 0, 0], shadow) : place.authority === "norway" ? (0, import_norway.norwayTimes)(place.lat, place.lon, year, month, day) : place.authority === "saudi" ? (0, import_saudi.saudiTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tunisia" ? (0, import_tunisia.tunisiaTimes)(place.lat, place.lon, year, month, day, shadow, (0, import_tunisia.tunisiaTwilightDip)(place, year), place.dipMaghribDeg) : place.authority === "morocco" ? (0, import_morocco.moroccoTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg) : place.authority === "algeria" ? (0, import_algeria.algeriaTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kazakhstan" ? (0, import_kazakhstan.kazakhstanTimes)(place.lat, place.lon, year, month, day) : place.authority === "egypt" ? (0, import_egypt.egyptTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "brunei" ? (0, import_brunei.bruneiTimes)(place.lon, year, month, day, shadow) : place.authority === "qatar" ? (0, import_qatar.qatarTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kuwait" ? (0, import_kuwait.kuwaitTimes)(place.lon, year, month, day, shadow) : place.authority === "jordan" ? (0, import_jordan.jordanTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "tatarstan" ? (0, import_tatarstan.tatarstanTimes)(place.lat, place.lon, year, month, day, place.dipDeg) : place.authority === "cdum" ? (0, import_cdum.cdumTimes)(place.lat, place.lon, year, month, day) : place.authority === "albania" ? (0, import_albania.albaniaTimes)(place.lon, year, month, day, shadow) : place.authority === "bulgaria" ? (0, import_bulgaria.bulgariaTimes)(place.lon, year, month, day, shadow) : place.authority === "banuri" ? (0, import_banuri.banuriTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "wifaq" ? (0, import_wifaq.wifaqTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tehran" ? (0, import_tehran.tehranTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "uae" ? (0, import_uae.uaeTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "turkiyetakvimi" ? (0, import_turkiyeTakvimi.takvimTimes)(place.lat, place.lon, year, month, day, place.temkin, shadow) : (0, import_indonesia.kemenagTimes)(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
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
    const years2 = Object.keys(pts).map(Number).sort((a, b) => a - b);
    const y = years2.reduce((b, v) => Math.abs(v - year) < Math.abs(b - year) ? v : b, years2[0]);
    const p = pts[String(y)];
    const clock = placeClockAt(place, year, month, day);
    const at = (i) => congressTimes(p[i][0], p[i][1], year, month, day, asrShadow, place.ishaDeg, clock);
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
  var pack_entry_default = makePack("iggo", places);
  return __toCommonJS(pack_entry_exports);
})();
