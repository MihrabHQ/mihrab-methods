/* mihrab-methods — method pack: srilanka, revision 1. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */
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

  // src/data/generated/srilankaZones.ts
  var data = [{ "id": 1, "name": "Colombo, Gampaha, Kalutara", "lat": 6.95, "lon": 79.86, "minutes": [1.407, 3.284, 1.417, 1.384, -1.301, -0.174, 1.387] }, { "id": 2, "name": "Jaffna, Nallur", "lat": 9.58, "lon": 80.01, "minutes": [2.119, 4.065, 2.08, 2.039, -0.704, 0.442, 2.062] }, { "id": 3, "name": "Mullaitivu (except Nallur), Kilinochchi, Vavuniya", "lat": 9.34, "lon": 80.6, "minutes": [2.142, 4.136, 2.109, 2.113, -0.635, 0.437, 2.065] }, { "id": 4, "name": "Mannar, Puttalam", "lat": 8.14, "lon": 79.9, "minutes": [2.096, 4.015, 2.11, 2.099, -0.649, 0.533, 2.05] }, { "id": 5, "name": "Anuradhapura, Polonnaruwa", "lat": 8.35, "lon": 80.4, "minutes": [1.383, 3.342, 1.309, 1.357, -1.408, -0.308, 1.258] }, { "id": 6, "name": "Kurunegala", "lat": 7.47, "lon": 80.36, "minutes": [1.399, 3.339, 1.349, 1.329, -1.368, -0.306, 1.334] }, { "id": 7, "name": "Kandy, Matale, Nuwara Eliya", "lat": 7.29, "lon": 80.63, "minutes": [1.385, 3.36, 1.364, 1.372, -1.435, -0.298, 1.367] }, { "id": 8, "name": "Batticaloa, Ampara", "lat": 7.77, "lon": 81.69, "minutes": [1.338, 3.244, 1.338, 1.255, -1.391, -0.362, 1.329] }, { "id": 9, "name": "Trincomalee", "lat": 8.95, "lon": 81.23, "minutes": [2.338, 4.268, 2.294, 2.286, -0.493, 0.625, 2.244] }, { "id": 10, "name": "Badulla, Monaragala, Padiyatalawa, Dehiattakandiya", "lat": 6.97, "lon": 81.06, "minutes": [1.333, 3.336, 1.347, 1.279, -1.257, -0.314, 1.324] }, { "id": 11, "name": "Ratnapura, Kegalle", "lat": 6.7, "lon": 80.4, "minutes": [1.427, 3.301, 1.375, 1.367, -1.339, -0.256, 1.338] }, { "id": 12, "name": "Galle, Matara", "lat": 6.07, "lon": 80.22, "minutes": [1.597, 3.314, 1.458, 1.414, -1.282, -0.24, 1.46] }, { "id": 13, "name": "Hambantota", "lat": 6.04, "lon": 81.12, "minutes": [2.677, 4.628, 2.723, 2.686, 0.048, 1.061, 2.75] }];
  var srilankaZones_default = data;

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

  // src/authorities/srilanka.ts
  var AUTHORITY = "srilanka";
  var TZ = "Asia/Colombo";
  function buildPlaces() {
    return srilankaZones_default.map((p) => {
      const key = String(p.id);
      return {
        authority: AUTHORITY,
        id: `${AUTHORITY}:${key}`,
        key,
        name: p.name,
        country: "LK",
        lat: p.lat,
        lon: p.lon,
        tz: TZ,
        prayerMinutes: p.minutes
      };
    });
  }
  var srilanka = registerAuthority({
    authority: AUTHORITY,
    revision: METHOD_REVISION.srilanka,
    places: buildPlaces(),
    corrections: corrections_default,
    extraCorrections: corrections_default,
    certification: certification_default,
    description: {
      "name": "Sri Lanka \u2014 the All Ceylon Jamiyyathul Ulama\u2019s table",
      "method": "The table ACJU prints again every year for 13 zones, by the month and the day: the precise apparent sun of 1972 on the same month and day at 12:00 UT; Dhuhr at the transit, Fajr at 20.1\xB0, sunrise 1.55\xB0, Maghrib 1.5\xB0, Isha 18.25\xB0, Asr at one shadow length (two for the Hanafi Asr the table prints beside it); at each zone\u2019s own point, with the zone\u2019s own minutes added to each time; rounded to the nearest minute.",
      "countries": [
        "LK"
      ],
      "parameters": {
        "fajrAngle": 20.1,
        "ishaAngle": 18.25,
        "sunriseAltitude": -1.55,
        "sunsetAltitude": -1.5,
        "asrShadow": 1,
        "sunYear": 1972,
        "sun": "precise apparent sun, at 12:00 UT of the same month and day of 1972",
        "zoneMinutes": "per zone and prayer (Place.prayerMinutes; the seventh is the Hanafi Asr's)",
        "rounding": "nearest minute",
        "repeats": "every year, by the month and the day"
      },
      "sources": [
        {
          "title": "All Ceylon Jamiyyathul Ulama \u2014 Prayer Times",
          "url": "https://www.acju.lk/prayer-times/"
        }
      ],
      "spec": "docs/methods.md#sri-lanka-the-all-ceylon-jamiyyathul-ulamas-table"
    }
  });
  var places = srilanka.places;

  // src/core/compute.ts
  var import_sweden = __toESM(require_method());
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

  // src/sun/preciseSun.ts
  var ASEC2RAD = 484813681109536e-20;
  var ASEC360 = 1296e3;
  var DEG = Math.PI / 180;
  var C_AUDAY = 173.1446326846693;
  var DAYS_PER_MILLENNIUM = 365250;
  var EARTH = [
    [
      [
        [1.75347045673, 0, 0],
        [0.03341656453, 4.66925680415, 6283.0758499914],
        [34894275e-11, 4.62610242189, 12566.1516999828],
        [3417572e-11, 2.82886579754, 3.523118349],
        [3497056e-11, 2.74411783405, 5753.3848848968],
        [3135899e-11, 3.62767041756, 77713.7714681205],
        [2676218e-11, 4.41808345438, 7860.4193924392],
        [2342691e-11, 6.13516214446, 3930.2096962196],
        [1273165e-11, 2.03709657878, 529.6909650946],
        [1324294e-11, 0.74246341673, 11506.7697697936],
        [901854e-11, 2.04505446477, 26.2983197998],
        [1199167e-11, 1.10962946234, 1577.3435424478],
        [857223e-11, 3.50849152283, 398.1490034082],
        [779786e-11, 1.17882681962, 5223.6939198022],
        [99025e-10, 5.23268072088, 5884.9268465832],
        [753141e-11, 2.53339052847, 5507.5532386674],
        [505267e-11, 4.58292599973, 18849.2275499742],
        [492392e-11, 4.20505711826, 775.522611324],
        [356672e-11, 2.91954114478, 0.0673103028],
        [284125e-11, 1.89869240932, 796.2980068164],
        [242879e-11, 0.34481445893, 5486.777843175],
        [317087e-11, 5.84901948512, 11790.6290886588],
        [271112e-11, 0.31486255375, 10977.078804699],
        [206217e-11, 4.80646631478, 2544.3144198834],
        [205478e-11, 1.86953770281, 5573.1428014331],
        [202318e-11, 2.45767790232, 6069.7767545534],
        [126225e-11, 1.08295459501, 20.7753954924],
        [155516e-11, 0.83306084617, 213.299095438]
      ],
      [[6283.0758499914, 0, 0], [0.00206058863, 2.67823455808, 6283.0758499914], [4303419e-11, 2.63512233481, 12566.1516999828]],
      [[8721859e-11, 1.07253635559, 6283.0758499914]]
    ],
    [[], [[0.00227777722, 3.4137662053, 6283.0758499914], [3805678e-11, 3.37063423795, 12566.1516999828]]],
    [
      [
        [1.00013988784, 0, 0],
        [0.01670699632, 3.09846350258, 6283.0758499914],
        [13956024e-11, 3.05524609456, 12566.1516999828],
        [308372e-10, 5.19846674381, 77713.7714681205],
        [1628463e-11, 1.17387558054, 5753.3848848968],
        [1575572e-11, 2.84685214877, 7860.4193924392],
        [924799e-11, 5.45292236722, 11506.7697697936],
        [542439e-11, 4.56409151453, 3930.2096962196],
        [47211e-10, 3.66100022149, 5884.9268465832],
        [85831e-11, 1.27079125277, 161000.6857376741],
        [57056e-11, 2.01374292245, 83996.84731811189],
        [55736e-11, 5.2415979917, 71430.69561812909],
        [174844e-11, 3.01193636733, 18849.2275499742],
        [243181e-11, 4.2734953079, 11790.6290886588]
      ],
      [[0.00103018607, 1.10748968172, 6283.0758499914], [1721238e-11, 1.06442300386, 12566.1516999828]],
      [[4359385e-11, 5.78455133808, 6283.0758499914]]
    ]
  ];
  function vsop(formula, t, clamp) {
    let tp = 1;
    let out = 0;
    for (const series of formula) {
      let sum = 0;
      for (const [a, p, f] of series) sum += a * Math.cos(p + t * f);
      let incr = tp * sum;
      if (clamp) incr %= 2 * Math.PI;
      out += incr;
      tp *= t;
    }
    return out;
  }
  function earthJ2000(tt) {
    const t = tt / DAYS_PER_MILLENNIUM;
    const lon = vsop(EARTH[0], t, true);
    const lat = vsop(EARTH[1], t, false);
    const r = vsop(EARTH[2], t, false);
    const x = r * Math.cos(lat) * Math.cos(lon);
    const y = r * Math.cos(lat) * Math.sin(lon);
    const z = r * Math.sin(lat);
    return [
      x + 44036e-11 * y - 190919e-12 * z,
      -479966e-12 * x + 0.917482137087 * y - 0.397776982902 * z,
      0.397776982902 * y + 0.917482137087 * z
    ];
  }
  function deltaT(ut) {
    const y = 2e3 + (Math.min(ut, 17 * 365.24217) - 14) / 365.24217;
    if (y >= 2005 && y < 2050) {
      const u2 = y - 2e3;
      return 62.92 + 0.32217 * u2 + 5589e-6 * u2 * u2;
    }
    if (y >= 2050 && y < 2150) {
      const u2 = (y - 1820) / 100;
      return -20 + 32 * u2 * u2 - 0.5628 * (2150 - y);
    }
    if (y >= 1986 && y < 2005) {
      const u2 = y - 2e3;
      return 63.86 + 0.3345 * u2 - 0.060374 * u2 ** 2 + 17275e-7 * u2 ** 3 + 651814e-9 * u2 ** 4 + 2373599e-11 * u2 ** 5;
    }
    const u = (y - 1820) / 100;
    return -20 + 32 * u * u;
  }
  function nutation(tt) {
    const mod = (x) => x % ASEC360 * ASEC2RAD;
    const t = tt / 36525;
    const elp = mod(128710479305e-5 + t * 1295965810481e-4);
    const f = mod(335779.526232 + t * 17395272628478e-4);
    const d = mod(107226070369e-5 + t * 1602961601209e-3);
    const om = mod(450160.398036 - t * 69628905431e-4);
    let dp = (-172064161 - 174666 * t) * Math.sin(om) + 33386 * Math.cos(om);
    let de = (92052331 + 9086 * t) * Math.cos(om) + 15377 * Math.sin(om);
    let a = 2 * (f - d + om);
    dp += (-13170906 - 1675 * t) * Math.sin(a) - 13696 * Math.cos(a);
    de += (5730336 - 3015 * t) * Math.cos(a) - 4587 * Math.sin(a);
    a = 2 * (f + om);
    dp += (-2276413 - 234 * t) * Math.sin(a) + 2796 * Math.cos(a);
    de += (978459 - 485 * t) * Math.cos(a) + 1374 * Math.sin(a);
    a = 2 * om;
    dp += (2074554 + 207 * t) * Math.sin(a) - 698 * Math.cos(a);
    de += (-897492 + 470 * t) * Math.cos(a) - 291 * Math.sin(a);
    dp += (1475877 - 3633 * t) * Math.sin(elp) + 11817 * Math.cos(elp);
    de += (73871 - 184 * t) * Math.cos(elp) - 1924 * Math.sin(elp);
    return { dpsi: -135e-6 + dp * 1e-7, deps: 388e-6 + de * 1e-7 };
  }
  function meanObliquity(tt) {
    const t = tt / 36525;
    return ((((-434e-10 * t - 576e-9) * t + 20034e-7) * t - 1831e-7) * t - 46.836769) * t + 84381.406;
  }
  function precess(v, tt) {
    const t = tt / 36525;
    const eps0 = 84381.406 * ASEC2RAD;
    const psia = ((((-951e-10 * t + 132851e-9) * t - 114045e-8) * t - 1.0790069) * t + 5038.481507) * t * ASEC2RAD;
    const omegaa = (((((3337e-10 * t - 467e-9) * t - 772503e-8) * t + 0.0512623) * t - 0.025754) * t + 84381.406) * ASEC2RAD;
    const chia = ((((-56e-9 * t + 170663e-9) * t - 121197e-8) * t - 2.3814292) * t + 10.556403) * t * ASEC2RAD;
    const sa = Math.sin(eps0), ca = Math.cos(eps0);
    const sb = Math.sin(-psia), cb = Math.cos(-psia);
    const sc = Math.sin(-omegaa), cc = Math.cos(-omegaa);
    const sd = Math.sin(chia), cd = Math.cos(chia);
    const xx = cd * cb - sb * sd * cc;
    const yx = cd * sb * ca + sd * cc * cb * ca - sa * sd * sc;
    const zx = cd * sb * sa + sd * cc * cb * sa + ca * sd * sc;
    const xy = -sd * cb - sb * cd * cc;
    const yy = -sd * sb * ca + cd * cc * cb * ca - sa * cd * sc;
    const zy = -sd * sb * sa + cd * cc * cb * sa + ca * cd * sc;
    const xz = sb * sc;
    const yz = -sc * cb * ca - sa * cc;
    const zz = -sc * cb * sa + cc * ca;
    return [xx * v[0] + yx * v[1] + zx * v[2], xy * v[0] + yy * v[1] + zy * v[2], xz * v[0] + yz * v[1] + zz * v[2]];
  }
  function nutate(v, oblm, oblt, psi) {
    const cobm = Math.cos(oblm), sobm = Math.sin(oblm);
    const cobt = Math.cos(oblt), sobt = Math.sin(oblt);
    const cpsi = Math.cos(psi), spsi = Math.sin(psi);
    const xx = cpsi;
    const yx = -spsi * cobm;
    const zx = -spsi * sobm;
    const xy = spsi * cobt;
    const yy = cpsi * cobm * cobt + sobm * sobt;
    const zy = cpsi * sobm * cobt - cobm * sobt;
    const xz = spsi * sobt;
    const yz = cpsi * cobm * sobt - sobm * cobt;
    const zz = cpsi * sobm * sobt + cobm * cobt;
    return [xx * v[0] + yx * v[1] + zx * v[2], xy * v[0] + yy * v[1] + zy * v[2], xz * v[0] + yz * v[1] + zz * v[2]];
  }
  function preciseApparentSun(d, deltaTSeconds = deltaT(d)) {
    const tt = d + deltaTSeconds / 86400;
    const e = earthJ2000(tt - 1 / C_AUDAY);
    const nut = nutation(tt);
    const mobl = meanObliquity(tt);
    const oblm = mobl / 3600 * DEG;
    const oblt = (mobl + nut.deps) / 3600 * DEG;
    const v = nutate(precess([-e[0], -e[1], -e[2]], tt), oblm, oblt, nut.dpsi * ASEC2RAD);
    const ra = Math.atan2(v[1], v[0]) / DEG;
    const dec = Math.atan2(v[2], Math.hypot(v[0], v[1]));
    const t = tt / 36525;
    const era = 360 * ((0.779057273264 + 0.00273781191135448 * d + d % 1) % 1 + 1);
    const eqeq = nut.dpsi * Math.cos(oblm);
    const st = eqeq + 0.014506 + ((((-368e-10 * t - 29956e-9) * t - 44e-8) * t + 1.3915817) * t + 4612.156534) * t;
    const gast = era + st / 3600;
    const tmin = (d - Math.floor(d + 0.5) + 0.5) * 1440;
    const eotDeg = ((gast - ra - (tmin - 720) / 4 + 180) % 360 + 360) % 360 - 180;
    return { dec, eot: 4 * eotDeg };
  }

  // src/methods/srilanka.ts
  var RAD = Math.PI / 180;
  var DAY_MS = 864e5;
  var SRILANKA_SUN_YEAR = 1972;
  var SRILANKA_LIST_YEAR = 2028;
  var SRILANKA_FAJR = 20.1;
  var SRILANKA_SUNRISE = 1.55;
  var SRILANKA_MAGHRIB = 1.5;
  var SRILANKA_ISHA = 18.25;
  function srilankaRawMinutes(latitude, longitude, month, day, minutes, asrShadow = 1) {
    var _a;
    const days = (Date.UTC(SRILANKA_SUN_YEAR, month, day) - Date.UTC(2e3, 0, 1)) / DAY_MS;
    const { dec, eot } = preciseApparentSun(days);
    const sp = Math.sin(latitude * RAD);
    const cp = Math.cos(latitude * RAD);
    const hourAngle = (altitude) => {
      const c = (Math.sin(altitude * RAD) - sp * Math.sin(dec)) / (cp * Math.cos(dec));
      return Math.abs(c) <= 1 ? 4 * Math.acos(c) / RAD : NaN;
    };
    const transit = 720 - 4 * longitude - eot;
    const asrAltitude = Math.atan(1 / (asrShadow + Math.tan(Math.abs(latitude * RAD - dec)))) / RAD;
    const asrMinute = asrShadow === 2 ? (_a = minutes[6]) != null ? _a : minutes[3] : minutes[3];
    return {
      fajr: transit - hourAngle(-SRILANKA_FAJR) + minutes[0],
      sunrise: transit - hourAngle(-SRILANKA_SUNRISE) + minutes[1],
      dhuhr: transit + minutes[2],
      asr: transit + hourAngle(asrAltitude) + asrMinute,
      maghrib: transit + hourAngle(-SRILANKA_MAGHRIB) + minutes[4],
      isha: transit + hourAngle(-SRILANKA_ISHA) + minutes[5]
    };
  }
  function srilankaMinutes(latitude, longitude, month, day, minutes, asrShadow = 1) {
    const r = srilankaRawMinutes(latitude, longitude, month, day, minutes, asrShadow);
    if (![r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha].every(Number.isFinite)) return null;
    const near = (m) => Math.floor(m + 0.5);
    return { fajr: near(r.fajr), sunrise: near(r.sunrise), dhuhr: near(r.dhuhr), asr: near(r.asr), maghrib: near(r.maghrib), isha: near(r.isha) };
  }
  function srilankaTimes(latitude, longitude, year, month, day, minutes, asrShadow = 1) {
    const r = srilankaMinutes(latitude, longitude, month, day, minutes, asrShadow);
    if (!r) return null;
    const start = Date.UTC(year, month, day);
    const at = (m) => new Date(start + m * 6e4);
    return { fajr: at(r.fajr), sunrise: at(r.sunrise), dhuhr: at(r.dhuhr), asr: at(r.asr), maghrib: at(r.maghrib), isha: at(r.isha) };
  }

  // src/core/compute.ts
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
  var REPEATS = { bulgaria: import_bulgaria.BULGARIA_SUN_YEAR, maldives: import_maldives.MALDIVES_LIST_YEAR, srilanka: SRILANKA_LIST_YEAR };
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
        const t = place.authority === "mjc" ? (0, import_mjc.mjcTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "srilanka" ? srilankaTimes(place.lat, place.lon, year, month, day, (_a = place.prayerMinutes) != null ? _a : [0, 0, 0, 0, 0, 0, 0], shadow) : place.authority === "oman" ? (0, import_oman.omanTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "maldives" ? (0, import_maldives.maldivesTimes)(place.lat, place.lon, year, month, day, (_b = place.prayerMinutes) != null ? _b : [0, 0, 0, 0, 0, 0], shadow) : place.authority === "norway" ? (0, import_norway.norwayTimes)(place.lat, place.lon, year, month, day) : place.authority === "saudi" ? (0, import_saudi.saudiTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tunisia" ? (0, import_tunisia.tunisiaTimes)(place.lat, place.lon, year, month, day, shadow, (0, import_tunisia.tunisiaTwilightDip)(place, year), place.dipMaghribDeg) : place.authority === "morocco" ? (0, import_morocco.moroccoTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg) : place.authority === "algeria" ? (0, import_algeria.algeriaTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kazakhstan" ? (0, import_kazakhstan.kazakhstanTimes)(place.lat, place.lon, year, month, day) : place.authority === "egypt" ? (0, import_egypt.egyptTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "brunei" ? (0, import_brunei.bruneiTimes)(place.lon, year, month, day, shadow) : place.authority === "qatar" ? (0, import_qatar.qatarTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kuwait" ? (0, import_kuwait.kuwaitTimes)(place.lon, year, month, day, shadow) : place.authority === "jordan" ? (0, import_jordan.jordanTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "tatarstan" ? (0, import_tatarstan.tatarstanTimes)(place.lat, place.lon, year, month, day, place.dipDeg) : place.authority === "cdum" ? (0, import_cdum.cdumTimes)(place.lat, place.lon, year, month, day) : place.authority === "albania" ? (0, import_albania.albaniaTimes)(place.lon, year, month, day, shadow) : place.authority === "bulgaria" ? (0, import_bulgaria.bulgariaTimes)(place.lon, year, month, day, shadow) : place.authority === "banuri" ? (0, import_banuri.banuriTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "wifaq" ? (0, import_wifaq.wifaqTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tehran" ? (0, import_tehran.tehranTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "uae" ? (0, import_uae.uaeTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "turkiyetakvimi" ? (0, import_turkiyeTakvimi.takvimTimes)(place.lat, place.lon, year, month, day, place.temkin, shadow) : (0, import_indonesia.kemenagTimes)(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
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
  var pack_entry_default = makePack("srilanka", places);
  return __toCommonJS(pack_entry_exports);
})();
