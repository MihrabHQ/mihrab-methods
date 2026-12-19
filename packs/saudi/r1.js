/* mihrab-methods — method pack: saudi, revision 1. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */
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

  // src/data/generated/saudiCities.ts
  var data = [{ "id": 1001, "name": "Riyadh", "nameAr": "\u0627\u0644\u0631\u064A\u0627\u0636", "lat": 24.67, "lon": 46.69 }, { "id": 9, "name": "Al Aflaj", "nameAr": "\u0627\u0644\u0623\u0641\u0644\u0627\u062C", "lat": 22.22, "lon": 46.656 }, { "id": 150, "name": "Al Hayr", "nameAr": "\u0627\u0644\u062D\u0627\u0626\u0631", "lat": 24.404568, "lon": 46.839516 }, { "id": 23, "name": "Al Hariq", "nameAr": "\u0627\u0644\u062D\u0631\u064A\u0642", "lat": 23.62, "lon": 46.52 }, { "id": 28, "name": "Al Kharj", "nameAr": "\u0627\u0644\u062E\u0631\u062C", "lat": 24.15, "lon": 47.32 }, { "id": 4, "name": "Ad Diriyah", "nameAr": "\u0627\u0644\u062F\u0631\u0639\u064A\u0629", "lat": 24.74, "lon": 46.58 }, { "id": 151, "name": "Ad Dilam", "nameAr": "\u0627\u0644\u062F\u0644\u0645", "lat": 23.99649, "lon": 47.138344 }, { "id": 64, "name": "Al Duwadimi", "nameAr": "\u0627\u0644\u062F\u0648\u0627\u062F\u0645\u064A", "lat": 24.5, "lon": 44.38 }, { "id": 49, "name": "Az Zulfi", "nameAr": "\u0627\u0644\u0632\u0644\u0641\u064A", "lat": 26.3, "lon": 44.82 }, { "id": 48, "name": "As Sulayyil", "nameAr": "\u0627\u0644\u0633\u0644\u064A\u0644", "lat": 20.47, "lon": 45.57 }, { "id": 191, "name": "Al Uyaynah", "nameAr": "\u0627\u0644\u0639\u064A\u064A\u0646\u0629", "lat": 24.9018, "lon": 46.3865 }, { "id": 19, "name": "Al Ghat", "nameAr": "\u0627\u0644\u063A\u0627\u0637", "lat": 26.03, "lon": 44.95 }, { "id": 22, "name": "Al Quwaiiyah", "nameAr": "\u0627\u0644\u0642\u0648\u064A\u0639\u064A\u0629", "lat": 24.05, "lon": 45.25 }, { "id": 85, "name": "Al Majmaah", "nameAr": "\u0627\u0644\u0645\u062C\u0645\u0639\u0629", "lat": 25.9, "lon": 45.34 }, { "id": 87, "name": "Al Muzahimiyah", "nameAr": "\u0627\u0644\u0645\u0632\u0627\u062D\u0645\u064A\u0629", "lat": 24.48, "lon": 46.29 }, { "id": 185, "name": "Tumair", "nameAr": "\u062A\u0645\u064A\u0631", "lat": 25.7134, "lon": 45.8707 }, { "id": 112, "name": "Thadig", "nameAr": "\u062B\u0627\u062F\u0642", "lat": 25.28, "lon": 45.86 }, { "id": 186, "name": "Jalajil", "nameAr": "\u062C\u0644\u0627\u062C\u0644", "lat": 25.6834, "lon": 45.4592 }, { "id": 72, "name": "Huraymila", "nameAr": "\u062D\u0631\u064A\u0645\u0644\u0627\u0621", "lat": 25.11, "lon": 46.1 }, { "id": 71, "name": "Howtat Bani Tamim", "nameAr": "\u062D\u0648\u0637\u0629 \u0628\u0646\u064A \u062A\u0645\u064A\u0645", "lat": 23.49, "lon": 46.86 }, { "id": 187, "name": "Hawtat Sudayr", "nameAr": "\u062D\u0648\u0637\u0629 \u0633\u062F\u064A\u0631", "lat": 25.5947, "lon": 45.6184 }, { "id": 95, "name": "Rumah", "nameAr": "\u0631\u0645\u0627\u062D", "lat": 25.56, "lon": 47.17 }, { "id": 188, "name": "Rawdat Sudayr", "nameAr": "\u0631\u0648\u0636\u0629 \u0633\u062F\u064A\u0631", "lat": 25.6187, "lon": 45.5543 }, { "id": 193, "name": "Sudus", "nameAr": "\u0633\u062F\u0648\u0633", "lat": 24.993744, "lon": 46.207878 }, { "id": 105, "name": "Shagra", "nameAr": "\u0634\u0642\u0631\u0627\u0621", "lat": 25.26, "lon": 45.26 }, { "id": 62, "name": "Dhurma", "nameAr": "\u0636\u0631\u0645\u0627\u0621", "lat": 24.6, "lon": 46.13 }, { "id": 5, "name": "Afif", "nameAr": "\u0639\u0641\u064A\u0641", "lat": 23.91, "lon": 42.92 }, { "id": 190, "name": "Layla", "nameAr": "\u0644\u064A\u0644\u0649", "lat": 22.2899, "lon": 46.7188 }, { "id": 152, "name": "Marat", "nameAr": "\u0645\u0631\u0627\u062A", "lat": 25.0699, "lon": 45.4639 }, { "id": 192, "name": "Malham", "nameAr": "\u0645\u0644\u0647\u0645", "lat": 25.1625, "lon": 46.3337 }, { "id": 116, "name": "Wadi ad-Dawasir", "nameAr": "\u0648\u0627\u062F\u064A \u0627\u0644\u062F\u0648\u0627\u0633\u0631", "lat": 20.4722, "lon": 44.783 }, { "id": 197, "name": "Ar Rayn", "nameAr": "\u0627\u0644\u0631\u064A\u0646", "lat": 23.542, "lon": 45.5159 }, { "id": 1002, "name": "Mecca", "nameAr": "\u0645\u0643\u0629 \u0627\u0644\u0645\u0643\u0631\u0645\u0629", "lat": 21.426666, "lon": 39.831666 }, { "id": 154, "name": "Adham", "nameAr": "\u0623\u0636\u0645", "lat": 20.423, "lon": 40.8624 }, { "id": 26, "name": "Al Jumum", "nameAr": "\u0627\u0644\u062C\u0645\u0648\u0645", "lat": 21.63, "lon": 39.7 }, { "id": 29, "name": "Al Khurma", "nameAr": "\u0627\u0644\u062E\u0631\u0645\u0629", "lat": 21.91, "lon": 42.02 }, { "id": 109, "name": "Taif", "nameAr": "\u0627\u0644\u0637\u0627\u0626\u0641", "lat": 21.25, "lon": 40.4 }, { "id": 157, "name": "Al Ardhiyat", "nameAr": "\u0627\u0644\u0639\u0631\u0636\u064A\u0627\u062A", "lat": 19.41604388, "lon": 41.74531637 }, { "id": 66, "name": "Al Qunfudhah", "nameAr": "\u0627\u0644\u0642\u0646\u0641\u0630\u0629", "lat": 19.13, "lon": 41.08 }, { "id": 27, "name": "Al Kamil", "nameAr": "\u0627\u0644\u0643\u0627\u0645\u0644", "lat": 22.26, "lon": 39.79 }, { "id": 30, "name": "Al Lith", "nameAr": "\u0627\u0644\u0644\u064A\u062B", "lat": 20.15, "lon": 40.28 }, { "id": 114, "name": "Turbah", "nameAr": "\u062A\u0631\u0628\u0629", "lat": 21.23, "lon": 41.65 }, { "id": 189, "name": "Thuwal", "nameAr": "\u062B\u0648\u0644", "lat": 22.2758, "lon": 39.1132 }, { "id": 74, "name": "Jeddah", "nameAr": "\u062C\u062F\u0629", "lat": 21.5, "lon": 39.17 }, { "id": 82, "name": "Khulais", "nameAr": "\u062E\u0644\u064A\u0635", "lat": 22.11, "lon": 39.31 }, { "id": 194, "name": "Dhahban", "nameAr": "\u0630\u0647\u0628\u0627\u0646", "lat": 21.9309, "lon": 39.116 }, { "id": 93, "name": "Rabigh", "nameAr": "\u0631\u0627\u0628\u063A", "lat": 22.79, "lon": 39.03 }, { "id": 96, "name": "Ranyah", "nameAr": "\u0631\u0646\u064A\u0629", "lat": 21.28, "lon": 42.82 }, { "id": 155, "name": "Maysan", "nameAr": "\u0645\u064A\u0633\u0627\u0646", "lat": 20.74756002, "lon": 40.85031999 }, { "id": 198, "name": "Al Muwayh", "nameAr": "\u0627\u0644\u0645\u0648\u064A\u0647", "lat": 22.4341, "lon": 41.7615 }, { "id": 199, "name": "Bahrah", "nameAr": "\u0628\u062D\u0631\u0629", "lat": 21.4023, "lon": 39.4631 }, { "id": 1003, "name": "Medina", "nameAr": "\u0627\u0644\u0645\u062F\u064A\u0646\u0629 \u0627\u0644\u0645\u0646\u0648\u0631\u0629", "lat": 24.54, "lon": 39.63 }, { "id": 25, "name": "Al Henakiyah", "nameAr": "\u0627\u0644\u062D\u0646\u0627\u0643\u064A\u0629", "lat": 24.88, "lon": 40.52 }, { "id": 38, "name": "Al Ula", "nameAr": "\u0627\u0644\u0639\u0644\u0627", "lat": 26.55, "lon": 37.96 }, { "id": 158, "name": "Al 'Is", "nameAr": "\u0627\u0644\u0639\u064A\u0635", "lat": 25.0598, "lon": 38.1167 }, { "id": 50, "name": "Badr", "nameAr": "\u0628\u062F\u0631", "lat": 23.78, "lon": 38.8 }, { "id": 77, "name": "Khaybar", "nameAr": "\u062E\u064A\u0628\u0631", "lat": 25.71, "lon": 39.28 }, { "id": 31, "name": "Mahd Al Thahab", "nameAr": "\u0645\u0647\u062F \u0627\u0644\u0630\u0647\u0628", "lat": 23.52, "lon": 40.89 }, { "id": 118, "name": "Yanbu", "nameAr": "\u064A\u0646\u0628\u0639", "lat": 24.09, "lon": 38.07 }, { "id": 200, "name": "Wadi Al Fara", "nameAr": "\u0648\u0627\u062F\u064A \u0627\u0644\u0641\u0631\u0639", "lat": 23.3127, "lon": 39.7776 }, { "id": 1004, "name": "Buraydah", "nameAr": "\u0628\u0631\u064A\u062F\u0629", "lat": 26.35, "lon": 43.96 }, { "id": 14, "name": "Alasyah", "nameAr": "\u0627\u0644\u0623\u0633\u064A\u0627\u062D", "lat": 26.77, "lon": 44.22 }, { "id": 15, "name": "Al Badayea", "nameAr": "\u0627\u0644\u0628\u062F\u0627\u0626\u0639", "lat": 26, "lon": 43.73 }, { "id": 17, "name": "Al Bukayriyah", "nameAr": "\u0627\u0644\u0628\u0643\u064A\u0631\u064A\u0629", "lat": 26.15, "lon": 43.67 }, { "id": 195, "name": "Al Busur", "nameAr": "\u0627\u0644\u0628\u0635\u0631", "lat": 26.2888, "lon": 43.8612 }, { "id": 42, "name": "Ar Rass", "nameAr": "\u0627\u0644\u0631\u0633", "lat": 25.86, "lon": 43.48 }, { "id": 107, "name": "Ash Shimasiyah", "nameAr": "\u0627\u0644\u0634\u0645\u0627\u0633\u064A\u0629", "lat": 26.3189, "lon": 44.2574 }, { "id": 33, "name": "Al Mithnab", "nameAr": "\u0627\u0644\u0645\u0630\u0646\u0628", "lat": 25.87, "lon": 44.21 }, { "id": 46, "name": "An Nabhaniyah", "nameAr": "\u0627\u0644\u0646\u0628\u0647\u0627\u0646\u064A\u0629", "lat": 25.94, "lon": 42.95 }, { "id": 100, "name": "Riyadh Al Khabra", "nameAr": "\u0631\u064A\u0627\u0636 \u0627\u0644\u062E\u0628\u0631\u0627\u0621", "lat": 26.04, "lon": 43.55 }, { "id": 160, "name": "Dariyah", "nameAr": "\u0636\u0631\u064A\u0629", "lat": 24.7225, "lon": 42.9327 }, { "id": 159, "name": "Uqlat As Suqur", "nameAr": "\u0639\u0642\u0644\u0629 \u0627\u0644\u0635\u0642\u0648\u0631", "lat": 25.8311, "lon": 42.1879 }, { "id": 89, "name": "Unayzah", "nameAr": "\u0639\u0646\u064A\u0632\u0629", "lat": 26.09, "lon": 43.97 }, { "id": 90, "name": "Uyun Al Jawa", "nameAr": "\u0639\u064A\u0648\u0646 \u0627\u0644\u062C\u0648\u0627\u0621", "lat": 26.51, "lon": 43.62 }, { "id": 196, "name": "Al Quwarah", "nameAr": "\u0627\u0644\u0642\u0648\u0627\u0631\u0629", "lat": 26.7716, "lon": 43.4742 }, { "id": 201, "name": "Abanat", "nameAr": "\u0623\u0628\u0627\u0646\u0627\u062A", "lat": 25.5057, "lon": 42.8464 }, { "id": 1005, "name": "Dammam", "nameAr": "\u0627\u0644\u062F\u0645\u0627\u0645", "lat": 26.44, "lon": 50.1 }, { "id": 75, "name": "Al Jubail", "nameAr": "\u0627\u0644\u062C\u0628\u064A\u0644", "lat": 27, "lon": 49.66 }, { "id": 80, "name": "Al Khobar", "nameAr": "\u0627\u0644\u062E\u0628\u0631", "lat": 26.26, "lon": 50.21 }, { "id": 76, "name": "Khafji", "nameAr": "\u0627\u0644\u062E\u0641\u062C\u064A", "lat": 28.42, "lon": 48.49 }, { "id": 161, "name": "Dhahran", "nameAr": "\u0627\u0644\u0638\u0647\u0631\u0627\u0646", "lat": 26.239291, "lon": 50.040259 }, { "id": 91, "name": "Al Qatif", "nameAr": "\u0627\u0644\u0642\u0637\u064A\u0641", "lat": 26.56, "lon": 50 }, { "id": 165, "name": "Al Mubarraz", "nameAr": "\u0627\u0644\u0645\u0628\u0631\u0632", "lat": 25.405807, "lon": 49.548469 }, { "id": 37, "name": "Nairyah", "nameAr": "\u0627\u0644\u0646\u0639\u064A\u0631\u064A\u0629", "lat": 27.47, "lon": 48.47 }, { "id": 10, "name": "Al Hofuf", "nameAr": "\u0627\u0644\u0647\u0641\u0648\u0641", "lat": 25.408, "lon": 49.6132 }, { "id": 2, "name": "Abqaiq", "nameAr": "\u0628\u0642\u064A\u0642", "lat": 25.93, "lon": 49.66 }, { "id": 164, "name": "Tarut", "nameAr": "\u062A\u0627\u0631\u0648\u062A", "lat": 26.57110001, "lon": 50.07269982 }, { "id": 68, "name": "Hafar Al Batin", "nameAr": "\u062D\u0641\u0631 \u0627\u0644\u0628\u0627\u0637\u0646", "lat": 28.4, "lon": 45.97 }, { "id": 97, "name": "Ras Tanura", "nameAr": "\u0631\u0623\u0633 \u062A\u0646\u0648\u0631\u0629", "lat": 26.71, "lon": 50.07 }, { "id": 8, "name": "Qaryat Al Ulya", "nameAr": "\u0642\u0631\u064A\u0629 \u0627\u0644\u0639\u0644\u064A\u0627", "lat": 27.56, "lon": 47.7 }, { "id": 202, "name": "Al Ahsa", "nameAr": "\u0627\u0644\u0623\u062D\u0633\u0627\u0621", "lat": 24.1389, "lon": 49.4277 }, { "id": 203, "name": "Al Udayd", "nameAr": "\u0627\u0644\u0639\u062F\u064A\u062F", "lat": 24.147, "lon": 50.919 }, { "id": 204, "name": "Al Bayda", "nameAr": "\u0627\u0644\u0628\u064A\u0636\u0627\u0621", "lat": 26.361417, "lon": 49.969591 }, { "id": 209, "name": "Ras Tannurah", "nameAr": "\u0631\u0627\u0633 \u062A\u0646\u0648\u0631\u0629", "lat": 26.7065, "lon": 50.0528 }, { "id": 1006, "name": "Abha", "nameAr": "\u0623\u0628\u0647\u0627", "lat": 18.22, "lon": 42.51 }, { "id": 7, "name": "Ahad Rafidah", "nameAr": "\u0623\u062D\u062F \u0631\u0641\u064A\u062F\u0629", "lat": 18.17, "lon": 42.84 }, { "id": 170, "name": "Al Amwah", "nameAr": "\u0627\u0644\u0623\u0645\u0648\u0627\u0647", "lat": 18.7141, "lon": 43.6591 }, { "id": 171, "name": "Al Birk", "nameAr": "\u0627\u0644\u0628\u0631\u0643", "lat": 18.2071, "lon": 41.5363 }, { "id": 169, "name": "Al Harajah", "nameAr": "\u0627\u0644\u062D\u0631\u062C\u0629", "lat": 17.9204, "lon": 43.3729 }, { "id": 34, "name": "Almajaridah", "nameAr": "\u0627\u0644\u0645\u062C\u0627\u0631\u062F\u0629", "lat": 19.13, "lon": 41.93 }, { "id": 36, "name": "Al Namas", "nameAr": "\u0627\u0644\u0646\u0645\u0627\u0635", "lat": 19.14, "lon": 42.14 }, { "id": 166, "name": "Bariq", "nameAr": "\u0628\u0627\u0631\u0642", "lat": 18.9305, "lon": 41.9296 }, { "id": 55, "name": "Belqarn", "nameAr": "\u0628\u0644\u0642\u0631\u0646", "lat": 19.57, "lon": 41.96 }, { "id": 56, "name": "Bishah", "nameAr": "\u0628\u064A\u0634\u0629", "lat": 20, "lon": 42.6 }, { "id": 110, "name": "Tathleeth", "nameAr": "\u062A\u062B\u0644\u064A\u062B", "lat": 19.55, "lon": 43.52 }, { "id": 167, "name": "Tanumah", "nameAr": "\u062A\u0646\u0648\u0645\u0629", "lat": 18.929, "lon": 42.177 }, { "id": 78, "name": "Khamis Mushait", "nameAr": "\u062E\u0645\u064A\u0633 \u0645\u0634\u064A\u0637", "lat": 18.31, "lon": 42.73 }, { "id": 98, "name": "Rojal", "nameAr": "\u0631\u062C\u0627\u0644 \u0623\u0644\u0645\u0639", "lat": 18.23, "lon": 42.28 }, { "id": 104, "name": "Sarat Abidah", "nameAr": "\u0633\u0631\u0627\u0629 \u0639\u0628\u064A\u062F\u0629", "lat": 18.08, "lon": 43.14 }, { "id": 168, "name": "Tarib", "nameAr": "\u0637\u0631\u064A\u0628", "lat": 18.5667607, "lon": 43.20690401 }, { "id": 60, "name": "Dhahran Al Janub", "nameAr": "\u0638\u0647\u0631\u0627\u0646 \u0627\u0644\u062C\u0646\u0648\u0628", "lat": 17.69, "lon": 43.51 }, { "id": 84, "name": "Muhayil", "nameAr": "\u0645\u062D\u0627\u064A\u0644 \u0639\u0633\u064A\u0631", "lat": 18.54, "lon": 42.05 }, { "id": 205, "name": "Al Farshah", "nameAr": "\u0627\u0644\u0641\u0631\u0634\u0629", "lat": 17.7532, "lon": 43.1529 }, { "id": 1007, "name": "Tabuk", "nameAr": "\u062A\u0628\u0648\u0643", "lat": 28.4, "lon": 36.58 }, { "id": 45, "name": "Umluj", "nameAr": "\u0623\u0645\u0644\u062C", "lat": 25.03, "lon": 37.26 }, { "id": 44, "name": "Al Wajh", "nameAr": "\u0627\u0644\u0648\u062C\u0647", "lat": 26.23, "lon": 36.47 }, { "id": 111, "name": "Tayma", "nameAr": "\u062A\u064A\u0645\u0627\u0621", "lat": 28.63, "lon": 38.55 }, { "id": 70, "name": "Haql", "nameAr": "\u062D\u0642\u0644", "lat": 29.3, "lon": 34.95 }, { "id": 59, "name": "Duba", "nameAr": "\u0636\u0628\u0627\u0621", "lat": 27.35, "lon": 35.69 }, { "id": 206, "name": "Al Bada", "nameAr": "\u0627\u0644\u0628\u062F\u0639", "lat": 28.473, "lon": 35.0278 }, { "id": 1008, "name": "Hail", "nameAr": "\u062D\u0627\u0626\u0644", "lat": 27.52, "lon": 41.7 }, { "id": 173, "name": "Al Hait", "nameAr": "\u0627\u0644\u062D\u0627\u0626\u0637", "lat": 25.9933, "lon": 40.4669 }, { "id": 174, "name": "As Sulaymi", "nameAr": "\u0627\u0644\u0633\u0644\u064A\u0645\u064A", "lat": 26.2896, "lon": 41.3661 }, { "id": 177, "name": "Ash Shamli", "nameAr": "\u0627\u0644\u0634\u0645\u0644\u064A", "lat": 26.858595, "lon": 40.328537 }, { "id": 43, "name": "Ash Shinan", "nameAr": "\u0627\u0644\u0634\u0646\u0627\u0646", "lat": 27.17, "lon": 42.44 }, { "id": 20, "name": "Al Ghazalah", "nameAr": "\u0627\u0644\u063A\u0632\u0627\u0644\u0629", "lat": 26.79, "lon": 41.32 }, { "id": 54, "name": "Baqaa", "nameAr": "\u0628\u0642\u0639\u0627\u0621", "lat": 27.9, "lon": 42.4 }, { "id": 176, "name": "Simira'", "nameAr": "\u0633\u0645\u064A\u0631\u0627\u0621", "lat": 26.49941, "lon": 42.12939001 }, { "id": 175, "name": "Mawqaq", "nameAr": "\u0645\u0648\u0642\u0642", "lat": 27.378545, "lon": 41.179762 }, { "id": 1009, "name": "Arar", "nameAr": "\u0639\u0631\u0639\u0631", "lat": 30.99, "lon": 41.02 }, { "id": 178, "name": "Al 'Uwayqiliyah", "nameAr": "\u0627\u0644\u0639\u0648\u064A\u0642\u0644\u064A\u0629", "lat": 30.361771, "lon": 42.250924 }, { "id": 94, "name": "Rafha", "nameAr": "\u0631\u0641\u062D\u0627\u0621", "lat": 29.63, "lon": 43.5 }, { "id": 115, "name": "Turaif", "nameAr": "\u0637\u0631\u064A\u0641", "lat": 31.68, "lon": 38.66 }, { "id": 1010, "name": "Jazan", "nameAr": "\u062C\u0627\u0632\u0627\u0646", "lat": 16.89, "lon": 42.54 }, { "id": 3, "name": "Abu Arish", "nameAr": "\u0623\u0628\u0648 \u0639\u0631\u064A\u0634", "lat": 16.97, "lon": 42.83 }, { "id": 6, "name": "Ahad Al Masarihah", "nameAr": "\u0623\u062D\u062F \u0627\u0644\u0645\u0633\u0627\u0631\u062D\u0629", "lat": 16.7, "lon": 42.95 }, { "id": 24, "name": "Alharth", "nameAr": "\u0627\u0644\u062D\u0631\u062B", "lat": 16.78, "lon": 43.22 }, { "id": 18, "name": "Addayer", "nameAr": "\u0627\u0644\u062F\u0627\u0626\u0631", "lat": 17.34, "lon": 43.14 }, { "id": 39, "name": "Aldarb", "nameAr": "\u0627\u0644\u062F\u0631\u0628", "lat": 17.71, "lon": 42.09 }, { "id": 41, "name": "Al Reeth", "nameAr": "\u0627\u0644\u0631\u064A\u062B", "lat": 17.6, "lon": 42.86 }, { "id": 181, "name": "At Tuwal", "nameAr": "\u0627\u0644\u0637\u0648\u0627\u0644", "lat": 16.528, "lon": 42.9685 }, { "id": 13, "name": "Al Aridhah", "nameAr": "\u0627\u0644\u0639\u0627\u0631\u0636\u0629", "lat": 17.04, "lon": 43.09 }, { "id": 11, "name": "Al Edabi", "nameAr": "\u0627\u0644\u0639\u064A\u062F\u0627\u0628\u064A", "lat": 17.24, "lon": 42.95 }, { "id": 52, "name": "Baish", "nameAr": "\u0628\u064A\u0634", "lat": 17.378, "lon": 42.538 }, { "id": 65, "name": "Farasan Island", "nameAr": "\u062C\u0632\u0631 \u0641\u0631\u0633\u0627\u0646", "lat": 16.71, "lon": 42.12 }, { "id": 103, "name": "Samtah", "nameAr": "\u0635\u0627\u0645\u0637\u0629", "lat": 16.59, "lon": 42.94 }, { "id": 101, "name": "Sabya", "nameAr": "\u0635\u0628\u064A\u0627", "lat": 17.15, "lon": 42.62 }, { "id": 61, "name": "Damad", "nameAr": "\u0636\u0645\u062F", "lat": 17.1, "lon": 42.78 }, { "id": 179, "name": "Fayfa", "nameAr": "\u0641\u064A\u0641\u0627\u0621", "lat": 17.2473, "lon": 43.1069 }, { "id": 180, "name": "Harub", "nameAr": "\u0647\u0631\u0648\u0628", "lat": 17.435, "lon": 42.8857 }, { "id": 1011, "name": "Najran", "nameAr": "\u0646\u062C\u0631\u0627\u0646", "lat": 17.52, "lon": 44.2 }, { "id": 79, "name": "Al Kharkhir", "nameAr": "\u0627\u0644\u062E\u0631\u062E\u064A\u0631", "lat": 18.85, "lon": 51.819 }, { "id": 51, "name": "Badr Al Janoub", "nameAr": "\u0628\u062F\u0631 \u0627\u0644\u062C\u0646\u0648\u0628", "lat": 17.88, "lon": 43.72 }, { "id": 113, "name": "Thar", "nameAr": "\u062B\u0627\u0631", "lat": 17.97, "lon": 44.11 }, { "id": 67, "name": "Hubuna", "nameAr": "\u062D\u0628\u0648\u0646\u0627", "lat": 17.85, "lon": 43.02 }, { "id": 81, "name": "Khbash", "nameAr": "\u062E\u0628\u0627\u0634", "lat": 17.6, "lon": 45.066 }, { "id": 106, "name": "Sharorah", "nameAr": "\u0634\u0631\u0648\u0631\u0629", "lat": 17.49, "lon": 47.11 }, { "id": 117, "name": "Yadamah", "nameAr": "\u064A\u062F\u0645\u0629", "lat": 18.53, "lon": 44.21 }, { "id": 1012, "name": "Al Bahah", "nameAr": "\u0627\u0644\u0628\u0627\u062D\u0629", "lat": 20.01, "lon": 41.47 }, { "id": 182, "name": "Al Hajrah", "nameAr": "\u0627\u0644\u062D\u062C\u0631\u0629", "lat": 20.1954, "lon": 41.0722 }, { "id": 12, "name": "Al Aqiq", "nameAr": "\u0627\u0644\u0639\u0642\u064A\u0642", "lat": 20.27, "lon": 41.66 }, { "id": 40, "name": "Alqura", "nameAr": "\u0627\u0644\u0642\u0631\u0649", "lat": 20.25, "lon": 41.36 }, { "id": 32, "name": "Al Makhwah", "nameAr": "\u0627\u0644\u0645\u062E\u0648\u0627\u0629", "lat": 19.78, "lon": 41.43 }, { "id": 35, "name": "Almandaq", "nameAr": "\u0627\u0644\u0645\u0646\u062F\u0642", "lat": 20.16, "lon": 41.29 }, { "id": 53, "name": "Baljurashi", "nameAr": "\u0628\u0644\u062C\u0631\u0634\u064A", "lat": 19.86, "lon": 41.57 }, { "id": 183, "name": "Ghamid Az Zinad", "nameAr": "\u063A\u0627\u0645\u062F \u0627\u0644\u0632\u0646\u0627\u062F", "lat": 19.6033, "lon": 41.4813 }, { "id": 92, "name": "Qilwah", "nameAr": "\u0642\u0644\u0648\u0629", "lat": 19.95, "lon": 41.24 }, { "id": 207, "name": "Bani Hasan", "nameAr": "\u0628\u0646\u064A \u062D\u0633\u0646", "lat": 20.051578, "lon": 41.37405 }, { "id": 1013, "name": "Sakaka", "nameAr": "\u0633\u0643\u0627\u0643\u0627", "lat": 29.97, "lon": 40.2 }, { "id": 21, "name": "Al Qurayyat", "nameAr": "\u0627\u0644\u0642\u0631\u064A\u0627\u062A", "lat": 31.33, "lon": 37.34 }, { "id": 63, "name": "Dumah Al Jandal", "nameAr": "\u062F\u0648\u0645\u0629 \u0627\u0644\u062C\u0646\u062F\u0644", "lat": 29.81, "lon": 39.87 }, { "id": 184, "name": "Tubarjal", "nameAr": "\u0637\u0628\u0631\u062C\u0644", "lat": 30.50098005, "lon": 38.22183997 }, { "id": 208, "name": "Suwayr", "nameAr": "\u0635\u0648\u064A\u0631", "lat": 30.1147, "lon": 40.3803 }];
  var saudiCities_default = data;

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

  // src/authorities/saudi.ts
  var AUTHORITY = "saudi";
  var TZ = "Asia/Riyadh";
  function buildPlaces() {
    return saudiCities_default.map((p) => {
      const key = String(p.id);
      return {
        authority: AUTHORITY,
        id: `${AUTHORITY}:${key}`,
        key,
        name: p.name,
        country: "SA",
        lat: p.lat,
        lon: p.lon,
        tz: TZ
      };
    });
  }
  var saudi = registerAuthority({
    authority: AUTHORITY,
    revision: METHOD_REVISION.saudi,
    places: buildPlaces(),
    corrections: corrections_default,
    certification: certification_default,
    description: {
      "name": "Saudi Arabia \u2014 the Umm al-Qura calendar",
      "method": "The precise apparent sun. Dhuhr at the transit; Fajr at 18.5\xB0 and Asr (one shadow length, plain geometry) from the transit on the declination of 21 h UT; sunrise and Maghrib at 0.8333\xB0, the sun at each time\u2019s own moment; a second\u2019s margin (two at sunrise), sunrise rounded down and the rest up; Isha ninety minutes after Maghrib, 120 in Ramadan as the calendar dates it; on listed dates (once or twice a lunar month) every time on the day before\u2019s sun.",
      "countries": [
        "SA"
      ],
      "parameters": {
        "fajrAngle": 18.5,
        "ishaMinutes": 90,
        "ishaMinutesRamadan": 120,
        "sunsetAltitude": -0.8333,
        "asrShadow": 1,
        "asr": "plain geometry on the declination of 21 h UT, from the transit",
        "rounding": "sunrise down, the others up, after a second\u2019s margin (two at sunrise)",
        "sun": "precise apparent sun; iterated at the transit, sunrise and Maghrib"
      },
      "sources": [
        {
          "title": "Umm al-Qura calendar \u2014 prayer times",
          "url": "https://www.ummulqura.org.sa/"
        }
      ],
      "spec": "docs/methods.md#saudi-arabia-the-umm-al-qura-calendar"
    }
  });
  var places = saudi.places;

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

  // src/methods/saudi.ts
  var RAD = Math.PI / 180;
  var DAY_MS = 864e5;
  var SAUDI_FAJR = 18.5;
  var HORIZON = 0.8333;
  var SAUDI_DECLINATION_HOUR = 21;
  var SECOND = 1 / 60;
  var MARGIN = { fajr: SECOND, sunrise: 2 * SECOND, dhuhr: SECOND, asr: SECOND, maghrib: SECOND };
  var ISHA_AFTER_MAGHRIB = 90;
  var ISHA_AFTER_MAGHRIB_RAMADAN = 120;
  var ITERATIONS = 4;
  var SAUDI_RAMADAN = [
    ["2026-02-18", "2026-03-19"],
    ["2027-02-08", "2027-03-08"],
    ["2028-01-28", "2028-02-25"],
    ["2029-01-16", "2029-02-13"],
    ["2030-01-05", "2030-02-03"],
    ["2030-12-26", "2031-01-23"],
    ["2031-12-16", "2032-01-13"],
    ["2032-12-04", "2033-01-01"],
    ["2033-11-23", "2033-12-22"],
    ["2034-11-12", "2034-12-11"],
    ["2035-11-01", "2035-11-30"],
    ["2036-10-21", "2036-11-18"],
    ["2037-10-10", "2037-11-07"],
    ["2038-09-30", "2038-10-28"]
  ];
  var SAUDI_PREVIOUS_DAY = [
    "2026-01-23",
    "2026-02-21",
    "2026-02-22",
    "2026-03-23",
    "2026-04-21",
    "2026-05-20",
    "2026-05-21",
    "2026-06-19",
    "2026-07-18",
    "2026-07-19",
    "2026-08-17",
    "2026-09-15",
    "2026-09-16",
    "2026-10-15",
    "2026-11-13",
    "2026-11-14",
    "2026-12-12",
    "2026-12-13",
    "2027-01-11",
    "2027-02-09",
    "2027-02-10",
    "2027-03-11",
    "2027-04-09",
    "2027-04-10",
    "2027-05-09",
    "2027-06-07",
    "2027-06-08",
    "2027-07-06",
    "2027-07-07",
    "2027-08-05",
    "2027-09-03",
    "2027-09-04",
    "2027-10-03",
    "2027-11-01",
    "2027-11-02",
    "2027-12-01",
    "2027-12-30",
    "2027-12-31"
  ];
  var iso = (y, m, d) => new Date(Date.UTC(y, m, d)).toISOString().slice(0, 10);
  function saudiRawMinutes(latitude, longitude, year, month, day, asrShadow = 1) {
    const date = iso(year, month, day);
    const sunDay = SAUDI_PREVIOUS_DAY.includes(date) ? day - 1 : day;
    const d0 = (Date.UTC(year, month, sunDay) - Date.UTC(2e3, 0, 1)) / DAY_MS - 0.5;
    const at = (t) => preciseApparentSun(d0 + t / 1440);
    const sp = Math.sin(latitude * RAD);
    const cp = Math.cos(latitude * RAD);
    const hourAngle = (altitude, dec) => {
      const c = (Math.sin(altitude * RAD) - sp * Math.sin(dec)) / (cp * Math.cos(dec));
      return Math.abs(c) <= 1 ? 4 * Math.acos(c) / RAD : NaN;
    };
    let transit = 720 - 4 * longitude;
    for (let i = 0; i < ITERATIONS; i++) transit = 720 - 4 * longitude - at(transit).eot;
    const dayDec = at(SAUDI_DECLINATION_HOUR * 60).dec;
    const asrAltitude = Math.atan(1 / (asrShadow + Math.tan(Math.abs(latitude * RAD - dayDec)))) / RAD;
    const atEvent = (altitude, sign) => {
      let t = transit + sign * 360;
      for (let i = 0; i < ITERATIONS; i++) {
        const s = at(t);
        t = 720 - 4 * longitude - s.eot + sign * hourAngle(altitude, s.dec);
      }
      return t;
    };
    const ramadan = SAUDI_RAMADAN.some(([a, b]) => date >= a && date <= b);
    const maghrib = atEvent(-HORIZON, 1) + MARGIN.maghrib;
    return {
      fajr: transit - hourAngle(-SAUDI_FAJR, dayDec) + MARGIN.fajr,
      sunrise: atEvent(-HORIZON, -1) + MARGIN.sunrise,
      dhuhr: transit + MARGIN.dhuhr,
      asr: transit + hourAngle(asrAltitude, dayDec) + MARGIN.asr,
      maghrib,
      isha: Math.ceil(maghrib) + (ramadan ? ISHA_AFTER_MAGHRIB_RAMADAN : ISHA_AFTER_MAGHRIB)
    };
  }
  function saudiTimes(latitude, longitude, year, month, day, asrShadow = 1) {
    const r = saudiRawMinutes(latitude, longitude, year, month, day, asrShadow);
    if (![r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha].every(Number.isFinite)) return null;
    const start = Date.UTC(year, month, day);
    const at = (m) => new Date(start + m * 6e4);
    return {
      fajr: at(Math.ceil(r.fajr)),
      sunrise: at(Math.floor(r.sunrise)),
      dhuhr: at(Math.ceil(r.dhuhr)),
      asr: at(Math.ceil(r.asr)),
      maghrib: at(Math.ceil(r.maghrib)),
      isha: at(r.isha)
    };
  }

  // src/core/compute.ts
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
        const t = place.authority === "mjc" ? (0, import_mjc.mjcTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "srilanka" ? (0, import_srilanka.srilankaTimes)(place.lat, place.lon, year, month, day, (_a = place.prayerMinutes) != null ? _a : [0, 0, 0, 0, 0, 0, 0], shadow) : place.authority === "oman" ? (0, import_oman.omanTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "maldives" ? (0, import_maldives.maldivesTimes)(place.lat, place.lon, year, month, day, (_b = place.prayerMinutes) != null ? _b : [0, 0, 0, 0, 0, 0], shadow) : place.authority === "norway" ? (0, import_norway.norwayTimes)(place.lat, place.lon, year, month, day) : place.authority === "saudi" ? saudiTimes(place.lat, place.lon, year, month, day, shadow) : place.authority === "tunisia" ? (0, import_tunisia.tunisiaTimes)(place.lat, place.lon, year, month, day, shadow, (0, import_tunisia.tunisiaTwilightDip)(place, year), place.dipMaghribDeg) : place.authority === "morocco" ? (0, import_morocco.moroccoTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg) : place.authority === "algeria" ? (0, import_algeria.algeriaTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kazakhstan" ? (0, import_kazakhstan.kazakhstanTimes)(place.lat, place.lon, year, month, day) : place.authority === "egypt" ? (0, import_egypt.egyptTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "brunei" ? (0, import_brunei.bruneiTimes)(place.lon, year, month, day, shadow) : place.authority === "qatar" ? (0, import_qatar.qatarTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kuwait" ? (0, import_kuwait.kuwaitTimes)(place.lon, year, month, day, shadow) : place.authority === "jordan" ? (0, import_jordan.jordanTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "tatarstan" ? (0, import_tatarstan.tatarstanTimes)(place.lat, place.lon, year, month, day, place.dipDeg) : place.authority === "cdum" ? (0, import_cdum.cdumTimes)(place.lat, place.lon, year, month, day) : place.authority === "albania" ? (0, import_albania.albaniaTimes)(place.lon, year, month, day, shadow) : place.authority === "bulgaria" ? (0, import_bulgaria.bulgariaTimes)(place.lon, year, month, day, shadow) : place.authority === "banuri" ? (0, import_banuri.banuriTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "wifaq" ? (0, import_wifaq.wifaqTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tehran" ? (0, import_tehran.tehranTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "uae" ? (0, import_uae.uaeTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "turkiyetakvimi" ? (0, import_turkiyeTakvimi.takvimTimes)(place.lat, place.lon, year, month, day, place.temkin, shadow) : (0, import_indonesia.kemenagTimes)(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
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
  var pack_entry_default = makePack("saudi", places);
  return __toCommonJS(pack_entry_exports);
})();
