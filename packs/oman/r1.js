/* mihrab-methods — method pack: oman, revision 1. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */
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

  // src/data/generated/omanPlaces.ts
  var data = [{ "id": 0, "name": "Muscat", "nameAr": "\u0645\u0633\u0642\u0637", "lat": 23.583333333333332, "lon": 58.28333333333333, "point": "23\xB035\u2032 N, 58\xB017\u2032 E" }, { "id": 1, "name": "Ibra", "nameAr": "\u0627\u0628\u0631\u0627\u0621", "lat": 22.7, "lon": 58.55, "point": "22\xB042\u2032 N, 58\xB033\u2032 E" }, { "id": 2, "name": "Adam", "nameAr": "\u0627\u062F\u0645", "lat": 22.366666666666667, "lon": 57.53333333333333, "point": "22\xB022\u2032 N, 57\xB032\u2032 E" }, { "id": 3, "name": "Izki", "nameAr": "\u0627\u0632\u0643\u064A", "lat": 22.933333333333334, "lon": 57.78333333333333, "point": "22\xB056\u2032 N, 57\xB047\u2032 E" }, { "id": 4, "name": "Al Ashkharah", "nameAr": "\u0627\u0644\u0623\u0634\u062E\u0631\u0629", "lat": 21.85, "lon": 59.56666666666667, "point": "21\xB051\u2032 N, 59\xB034\u2032 E" }, { "id": 5, "name": "Al Buraimi", "nameAr": "\u0627\u0644\u0628\u0631\u064A\u0645\u064A", "lat": 24.25, "lon": 55.78333333333333, "point": "24\xB015\u2032 N, 55\xB047\u2032 E" }, { "id": 6, "name": "Al Jazir", "nameAr": "\u0627\u0644\u062C\u0627\u0632\u0631", "lat": 18.666666666666668, "lon": 56.55, "point": "18\xB040\u2032 N, 56\xB033\u2032 E" }, { "id": 7, "name": "Al Jammah", "nameAr": "\u0627\u0644\u062C\u0645\u0629", "lat": 23.566666666666666, "lon": 57.55, "point": "23\xB034\u2032 N, 57\xB033\u2032 E" }, { "id": 8, "name": "Al Hashman", "nameAr": "\u0627\u0644\u062D\u0634\u0645\u0627\u0646", "lat": 18.45, "lon": 53.083333333333336, "point": "18\xB027\u2032 N, 53\xB005\u2032 E" }, { "id": 9, "name": "Al Hallaniyat", "nameAr": "\u0627\u0644\u062D\u0644\u0627\u0646\u064A\u0627\u062A", "lat": 17.5, "lon": 56, "point": "17\xB030\u2032 N, 56\xB000\u2032 E" }, { "id": 10, "name": "Al Hamra", "nameAr": "\u0627\u0644\u062D\u0645\u0631\u0629", "lat": 23.783333333333335, "lon": 57.28333333333333, "point": "23\xB047\u2032 N, 57\xB017\u2032 E" }, { "id": 11, "name": "Al Khaburah", "nameAr": "\u0627\u0644\u062E\u0627\u0628\u0648\u0631\u0629", "lat": 24, "lon": 57.1, "point": "24\xB000\u2032 N, 57\xB006\u2032 E" }, { "id": 12, "name": "Al Khadhrafi", "nameAr": "\u0627\u0644\u062E\u0636\u0631\u0641\u064A", "lat": 16.7, "lon": 53.15, "point": "16\xB042\u2032 N, 53\xB009\u2032 E" }, { "id": 13, "name": "Al Khuwair", "nameAr": "\u0627\u0644\u062E\u0648\u064A\u0631", "lat": 22.866666666666667, "lon": 55.4, "point": "22\xB052\u2032 N, 55\xB024\u2032 E" }, { "id": 14, "name": "Duqm", "nameAr": "\u0627\u0644\u062F\u0642\u0645", "lat": 19.633333333333333, "lon": 57.63333333333333, "point": "19\xB038\u2032 N, 57\xB038\u2032 E" }, { "id": 15, "name": "Ar Rustaq", "nameAr": "\u0627\u0644\u0631\u0633\u062A\u0627\u0642", "lat": 23.433333333333334, "lon": 57.43333333333333, "point": "23\xB026\u2032 N, 57\xB026\u2032 E" }, { "id": 16, "name": "Al Awabi", "nameAr": "\u0627\u0644\u0639\u0648\u0627\u0628\u064A", "lat": 23.316666666666666, "lon": 57.55, "point": "23\xB019\u2032 N, 57\xB033\u2032 E" }, { "id": 17, "name": "Al Qabil (Ash Sharqiyah)", "nameAr": "\u0627\u0644\u0642\u0627\u0628\u0644 \u0627\u0644\u0634\u0631\u0642\u064A\u0629", "lat": 22.566666666666666, "lon": 58.68333333333333, "point": "22\xB034\u2032 N, 58\xB041\u2032 E" }, { "id": 18, "name": "Al Qabil (Adh Dhahirah)", "nameAr": "\u0627\u0644\u0642\u0627\u0628\u0644 \u0627\u0644\u0638\u0627\u0647\u0631\u0629", "lat": 23.95, "lon": 55.8, "point": "23\xB057\u2032 N, 55\xB048\u2032 E" }, { "id": 19, "name": "Al Kamil wal Wafi", "nameAr": "\u0627\u0644\u0643\u0627\u0645\u0644 \u0648 \u0627\u0644\u0648\u0627\u0641\u064A", "lat": 22.2, "lon": 59.2, "point": "22\xB012\u2032 N, 59\xB012\u2032 E" }, { "id": 20, "name": "Al Mudhaibi", "nameAr": "\u0627\u0644\u0645\u0636\u064A\u0628\u064A", "lat": 22.566666666666666, "lon": 58.11666666666667, "point": "22\xB034\u2032 N, 58\xB007\u2032 E" }, { "id": 21, "name": "Al Mamurah", "nameAr": "\u0627\u0644\u0645\u0639\u0645\u0648\u0631\u0629", "lat": 17.066666666666666, "lon": 54.233333333333334, "point": "17\xB004\u2032 N, 54\xB014\u2032 E" }, { "id": 22, "name": "Al Huwaisah", "nameAr": "\u0627\u0644\u0647\u0648\u064A\u0633\u0629", "lat": 21.883333333333333, "lon": 55.9, "point": "21\xB053\u2032 N, 55\xB054\u2032 E" }, { "id": 23, "name": "Al Wasit", "nameAr": "\u0627\u0644\u0648\u0627\u0633\u0637", "lat": 24.2, "lon": 56.266666666666666, "point": "24\xB012\u2032 N, 56\xB016\u2032 E" }, { "id": 24, "name": "Al Wasil", "nameAr": "\u0627\u0644\u0648\u0627\u0635\u0644", "lat": 22.5, "lon": 58.75, "point": "22\xB030\u2032 N, 58\xB045\u2032 E" }, { "id": 25, "name": "Bukha", "nameAr": "\u0628\u062E\u0627", "lat": 26.133333333333333, "lon": 56.166666666666664, "point": "26\xB008\u2032 N, 56\xB010\u2032 E" }, { "id": 26, "name": "Bidbid", "nameAr": "\u0628\u062F\u0628\u062F", "lat": 23.4, "lon": 58.13333333333333, "point": "23\xB024\u2032 N, 58\xB008\u2032 E" }, { "id": 27, "name": "Bidiyah", "nameAr": "\u0628\u062F\u064A\u0629", "lat": 22.433333333333334, "lon": 58.81666666666667, "point": "22\xB026\u2032 N, 58\xB049\u2032 E" }, { "id": 28, "name": "Barka", "nameAr": "\u0628\u0631\u0643\u0627\u0621", "lat": 23.683333333333334, "lon": 57.9, "point": "23\xB041\u2032 N, 57\xB054\u2032 E" }, { "id": 29, "name": "Bahla", "nameAr": "\u0628\u0647\u0644\u0627\u0621", "lat": 22.966666666666665, "lon": 57.3, "point": "22\xB058\u2032 N, 57\xB018\u2032 E" }, { "id": 30, "name": "Thumrait", "nameAr": "\u062B\u0645\u0631\u064A\u062A", "lat": 17.616666666666667, "lon": 54.05, "point": "17\xB037\u2032 N, 54\xB003\u2032 E" }, { "id": 31, "name": "Jiddat al Harasis", "nameAr": "\u062C\u062F\u0629 \u0627\u0644\u062D\u0631\u0627\u0633\u064A\u0633", "lat": 19.6, "lon": 56.25, "point": "19\xB036\u2032 N, 56\xB015\u2032 E" }, { "id": 32, "name": "Jalan Bani Bu Hassan", "nameAr": "\u062C\u0639\u0644\u0627\u0646 \u0628\u0648\u062D\u0633\u0646", "lat": 22.083333333333332, "lon": 59.28333333333333, "point": "22\xB005\u2032 N, 59\xB017\u2032 E" }, { "id": 33, "name": "Jalan Bani Bu Ali", "nameAr": "\u062C\u0639\u0644\u0627\u0646 \u0628\u0648\u0639\u0644\u064A", "lat": 21.983333333333334, "lon": 59.35, "point": "21\xB059\u2032 N, 59\xB021\u2032 E" }, { "id": 34, "name": "Habrut", "nameAr": "\u062D\u0628\u0631\u0648\u062A", "lat": 17.316666666666666, "lon": 52.75, "point": "17\xB019\u2032 N, 52\xB045\u2032 E" }, { "id": 35, "name": "Hijj", "nameAr": "\u062D\u062C", "lat": 20.766666666666666, "lon": 58.3, "point": "20\xB046\u2032 N, 58\xB018\u2032 E" }, { "id": 36, "name": "Khazzan", "nameAr": "\u062E\u0632\u0627\u0646", "lat": 22.033333333333335, "lon": 56.7, "point": "22\xB002\u2032 N, 56\xB042\u2032 E" }, { "id": 37, "name": "Dibba al Bayah", "nameAr": "\u062F\u0628\u0627 \u0627\u0644\u0628\u064A\u0639\u0629", "lat": 25.633333333333333, "lon": 56.25, "point": "25\xB038\u2032 N, 56\xB015\u2032 E" }, { "id": 38, "name": "Ras al Hadd", "nameAr": "\u0631\u0627\u0633 \u0627\u0644\u062D\u062F", "lat": 22.533333333333335, "lon": 59.78333333333333, "point": "22\xB032\u2032 N, 59\xB047\u2032 E" }, { "id": 39, "name": "Ras Madrakah", "nameAr": "\u0631\u0627\u0633 \u0645\u062F\u0631\u0643\u0629", "lat": 19, "lon": 57.833333333333336, "point": "19\xB000\u2032 N, 57\xB050\u2032 E" }, { "id": 40, "name": "Rakhyut", "nameAr": "\u0631\u062E\u064A\u0648\u062A", "lat": 16.75, "lon": 53.93333333333333, "point": "16\xB045\u2032 N, 53\xB056\u2032 E" }, { "id": 41, "name": "Ramlat al Wahibah", "nameAr": "\u0631\u0645\u0627\u0644 \u0627\u0644\u0648\u0647\u064A\u0628\u0629", "lat": 22.233333333333334, "lon": 58.78333333333333, "point": "22\xB014\u2032 N, 58\xB047\u2032 E" }, { "id": 42, "name": "Raysut", "nameAr": "\u0631\u064A\u0633\u0648\u062A", "lat": 16.95, "lon": 54, "point": "16\xB057\u2032 N, 54\xB000\u2032 E" }, { "id": 43, "name": "Sadah", "nameAr": "\u0633\u062F\u062D", "lat": 17.05, "lon": 55.05, "point": "17\xB003\u2032 N, 55\xB003\u2032 E" }, { "id": 44, "name": "Samail", "nameAr": "\u0633\u0645\u0627\u0626\u0644", "lat": 23.3, "lon": 57.96666666666667, "point": "23\xB018\u2032 N, 57\xB058\u2032 E" }, { "id": 45, "name": "Samad ash Shan", "nameAr": "\u0633\u0645\u062F \u0627\u0644\u0634\u0627\u0646", "lat": 22.733333333333334, "lon": 58.15, "point": "22\xB044\u2032 N, 58\xB009\u2032 E" }, { "id": 46, "name": "Sinaw", "nameAr": "\u0633\u0646\u0627\u0648", "lat": 22.5, "lon": 58.03333333333333, "point": "22\xB030\u2032 N, 58\xB002\u2032 E" }, { "id": 47, "name": "Suwaiq", "nameAr": "\u0633\u0648\u064A\u0642", "lat": 23.85, "lon": 57.43333333333333, "point": "23\xB051\u2032 N, 57\xB026\u2032 E" }, { "id": 48, "name": "Sayh ar Rawl", "nameAr": "\u0633\u064A\u062D \u0627\u0644\u0631\u0648\u0644", "lat": 21.266666666666666, "lon": 56.666666666666664, "point": "21\xB016\u2032 N, 56\xB040\u2032 E" }, { "id": 49, "name": "Saiq", "nameAr": "\u0633\u064A\u0642", "lat": 23.083333333333332, "lon": 57.65, "point": "23\xB005\u2032 N, 57\xB039\u2032 E" }, { "id": 50, "name": "Shalim", "nameAr": "\u0634\u0644\u064A\u0645", "lat": 18.1, "lon": 55.65, "point": "18\xB006\u2032 N, 55\xB039\u2032 E" }, { "id": 51, "name": "Shinas", "nameAr": "\u0634\u0646\u0627\u0635", "lat": 24.733333333333334, "lon": 56.46666666666667, "point": "24\xB044\u2032 N, 56\xB028\u2032 E" }, { "id": 52, "name": "Sohar", "nameAr": "\u0635\u062D\u0627\u0631", "lat": 24.35, "lon": 56.733333333333334, "point": "24\xB021\u2032 N, 56\xB044\u2032 E" }, { "id": 53, "name": "Saham", "nameAr": "\u0635\u062D\u0645", "lat": 24.166666666666668, "lon": 56.88333333333333, "point": "24\xB010\u2032 N, 56\xB053\u2032 E" }, { "id": 54, "name": "Sarab", "nameAr": "\u0635\u0631\u0627\u0628", "lat": 20.183333333333334, "lon": 57.81666666666667, "point": "20\xB011\u2032 N, 57\xB049\u2032 E" }, { "id": 55, "name": "Sarfait", "nameAr": "\u0635\u0631\u0641\u064A\u062A", "lat": 16.7, "lon": 53.1, "point": "16\xB042\u2032 N, 53\xB006\u2032 E" }, { "id": 56, "name": "Salalah", "nameAr": "\u0635\u0644\u0627\u0644\u0629", "lat": 17.033333333333335, "lon": 54.083333333333336, "point": "17\xB002\u2032 N, 54\xB005\u2032 E" }, { "id": 57, "name": "Sur", "nameAr": "\u0635\u0648\u0631", "lat": 22.566666666666666, "lon": 59.53333333333333, "point": "22\xB034\u2032 N, 59\xB032\u2032 E" }, { "id": 58, "name": "Dank", "nameAr": "\u0636\u0646\u0643", "lat": 23.55, "lon": 56.25, "point": "23\xB033\u2032 N, 56\xB015\u2032 E" }, { "id": 59, "name": "Taqah", "nameAr": "\u0637\u0627\u0642\u0629", "lat": 17.033333333333335, "lon": 54.4, "point": "17\xB002\u2032 N, 54\xB024\u2032 E" }, { "id": 60, "name": "Dhalkut", "nameAr": "\u0638\u0644\u0643\u0648\u062A", "lat": 16.716666666666665, "lon": 53.25, "point": "16\xB043\u2032 N, 53\xB015\u2032 E" }, { "id": 61, "name": "Ibri", "nameAr": "\u0639\u0628\u0631\u064A", "lat": 23.233333333333334, "lon": 56.516666666666666, "point": "23\xB014\u2032 N, 56\xB031\u2032 E" }, { "id": 62, "name": "Fahud", "nameAr": "\u0641\u0647\u0648\u062F", "lat": 22.35, "lon": 56.483333333333334, "point": "22\xB021\u2032 N, 56\xB029\u2032 E" }, { "id": 63, "name": "Qarn al Alam", "nameAr": "\u0642\u0631\u0646 \u0627\u0644\u0639\u0644\u0645", "lat": 21.1, "lon": 57.68333333333333, "point": "21\xB006\u2032 N, 57\xB041\u2032 E" }, { "id": 64, "name": "Quriyat", "nameAr": "\u0642\u0631\u064A\u0627\u062A", "lat": 23.166666666666668, "lon": 58.916666666666664, "point": "23\xB010\u2032 N, 58\xB055\u2032 E" }, { "id": 65, "name": "Kahnat", "nameAr": "\u0643\u0646\u0647\u0627\u062A", "lat": 23.55, "lon": 56.78333333333333, "point": "23\xB033\u2032 N, 56\xB047\u2032 E" }, { "id": 66, "name": "Liwa", "nameAr": "\u0644\u0648\u0649", "lat": 24.516666666666666, "lon": 56.56666666666667, "point": "24\xB031\u2032 N, 56\xB034\u2032 E" }, { "id": 67, "name": "Mahdah", "nameAr": "\u0645\u062D\u0636\u0629", "lat": 24.4, "lon": 55.96666666666667, "point": "24\xB024\u2032 N, 55\xB058\u2032 E" }, { "id": 68, "name": "Mahut", "nameAr": "\u0645\u062D\u0648\u062A", "lat": 20.566666666666666, "lon": 58.166666666666664, "point": "20\xB034\u2032 N, 58\xB010\u2032 E" }, { "id": 69, "name": "Madha", "nameAr": "\u0645\u062F\u062D\u0627", "lat": 25.266666666666666, "lon": 56.3, "point": "25\xB016\u2032 N, 56\xB018\u2032 E" }, { "id": 70, "name": "Mirbat", "nameAr": "\u0645\u0631\u0628\u0627\u0637", "lat": 16.983333333333334, "lon": 54.68333333333333, "point": "16\xB059\u2032 N, 54\xB041\u2032 E" }, { "id": 71, "name": "Marmur", "nameAr": "\u0645\u0631\u0645\u0648\u0631", "lat": 17.966666666666665, "lon": 54.483333333333334, "point": "17\xB058\u2032 N, 54\xB029\u2032 E" }, { "id": 72, "name": "Marmul", "nameAr": "\u0645\u0631\u0645\u0648\u0644", "lat": 18.133333333333333, "lon": 55.18333333333333, "point": "18\xB008\u2032 N, 55\xB011\u2032 E" }, { "id": 73, "name": "Musandam", "nameAr": "\u0645\u0633\u0646\u062F\u0645", "lat": 26.183333333333334, "lon": 56.25, "point": "26\xB011\u2032 N, 56\xB015\u2032 E" }, { "id": 74, "name": "Al Musanaah", "nameAr": "\u0645\u0635\u0646\u0639\u0629", "lat": 23.783333333333335, "lon": 57.65, "point": "23\xB047\u2032 N, 57\xB039\u2032 E" }, { "id": 75, "name": "Masirah", "nameAr": "\u0645\u0635\u064A\u0631\u0629", "lat": 20.666666666666668, "lon": 58.9, "point": "20\xB040\u2032 N, 58\xB054\u2032 E" }, { "id": 76, "name": "Muqshin", "nameAr": "\u0645\u0642\u0634\u0646", "lat": 19.55, "lon": 54.88333333333333, "point": "19\xB033\u2032 N, 54\xB053\u2032 E" }, { "id": 77, "name": "Manah", "nameAr": "\u0645\u0646\u062D", "lat": 22.783333333333335, "lon": 57.6, "point": "22\xB047\u2032 N, 57\xB036\u2032 E" }, { "id": 78, "name": "Nakhal", "nameAr": "\u0646\u062E\u0644", "lat": 23.4, "lon": 57.833333333333336, "point": "23\xB024\u2032 N, 57\xB050\u2032 E" }, { "id": 79, "name": "Nizwa", "nameAr": "\u0646\u0632\u0648\u0649", "lat": 22.933333333333334, "lon": 57.53333333333333, "point": "22\xB056\u2032 N, 57\xB032\u2032 E" }, { "id": 80, "name": "Nimr", "nameAr": "\u0646\u0645\u0631", "lat": 18.55, "lon": 55.85, "point": "18\xB033\u2032 N, 55\xB051\u2032 E" }, { "id": 81, "name": "Harweel", "nameAr": "\u0647\u0631\u0648\u064A\u0644", "lat": 18.033333333333335, "lon": 54.63333333333333, "point": "18\xB002\u2032 N, 54\xB038\u2032 E" }, { "id": 82, "name": "Haima", "nameAr": "\u0647\u064A\u0645\u0627\u0621", "lat": 20.066666666666666, "lon": 56.3, "point": "20\xB004\u2032 N, 56\xB018\u2032 E" }, { "id": 83, "name": "Wadi Bani Khalid", "nameAr": "\u0648\u0627\u062F\u064A \u0628\u0646\u064A \u062E\u0627\u0644\u062F", "lat": 22.483333333333334, "lon": 59.11666666666667, "point": "22\xB029\u2032 N, 59\xB007\u2032 E" }, { "id": 84, "name": "Wadi Hibi", "nameAr": "\u0648\u0627\u062F\u064A \u062D\u064A\u0628\u064A", "lat": 23.916666666666668, "lon": 56.55, "point": "23\xB055\u2032 N, 56\xB033\u2032 E" }, { "id": 85, "name": "Yanqul", "nameAr": "\u064A\u0646\u0642\u0644", "lat": 23.583333333333332, "lon": 56.55, "point": "23\xB035\u2032 N, 56\xB033\u2032 E" }];
  var omanPlaces_default = data;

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

  // src/authorities/oman.ts
  var AUTHORITY = "oman";
  var TZ = "Asia/Muscat";
  function buildPlaces() {
    return omanPlaces_default.map((p) => {
      const key = String(p.id);
      return {
        authority: AUTHORITY,
        id: `${AUTHORITY}:${key}`,
        key,
        name: p.name,
        country: "OM",
        lat: p.lat,
        lon: p.lon,
        tz: TZ
      };
    });
  }
  var oman = registerAuthority({
    authority: AUTHORITY,
    revision: METHOD_REVISION.oman,
    places: buildPlaces(),
    corrections: corrections_default,
    certification: certification_default,
    description: {
      "name": "Oman \u2014 the Ministry of Endowments and Religious Affairs\u2019 times",
      "method": "The Ministry\u2019s own arithmetic, as its app computes it: the sun of the day at 0h UT (one declination and one transit for the day); Fajr and Isha at 18\xB0, sunrise and sunset at 5/6\xB0; Dhuhr, Asr (one shadow length) and Maghrib five minutes after the computed moment; at each place\u2019s point in whole minutes of arc, on UTC+4; each time to the nearest second, then to the minute.",
      "countries": [
        "OM"
      ],
      "parameters": {
        "fajrAngle": 18,
        "ishaAngle": 18,
        "sunriseAltitude": -0.8333,
        "sunsetAltitude": -0.8333,
        "asrShadow": 1,
        "dhuhrMinutes": 5,
        "asrMinutes": 5,
        "maghribMinutes": 5,
        "sun": "low-precision sun of the day at 0h UT",
        "clock": "UTC+4",
        "rounding": "nearest second, then up from 30 seconds"
      },
      "sources": [
        {
          "title": "Ministry of Endowments and Religious Affairs (Oman)",
          "url": "https://www.mara.gov.om/"
        }
      ],
      "spec": "docs/methods.md#oman-the-ministry-of-endowments-and-religious-affairs-times"
    }
  });
  var places = oman.places;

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

  // src/methods/oman.ts
  var R = Math.PI / 180;
  var OMAN_CLOCK = 240;
  var OMAN_HORIZON = 5 / 6;
  var HORIZON_RAD = -0.01454441043328608;
  var TWILIGHT_RAD = -0.3141592653589793;
  var OMAN_MARGIN = 5;
  function omanRawHours(latitude, longitude, year, month, day, asrShadow = 1) {
    const it = Math.trunc;
    const fl = Math.floor;
    const n = 367 * year - it((year + it((month + 9) / 12)) * 1.75) + it(month / 9 * 275) + day - 730531.5;
    const meanLon = (0.9856474 * n + 280.461) % 360;
    const anomaly = (n * 0.9856003 + 357.528) % 360;
    const lambda = meanLon + Math.sin(anomaly * R) * 1.915 + Math.sin(anomaly * 2 * R) * 0.02;
    const obliquity = 23.439 - n * 4e-7;
    const a = Math.atan(Math.cos(obliquity * R) * Math.tan(lambda * R)) / R;
    const a360 = a - fl(a / 360) * 360;
    const alpha = a360 + (fl(lambda / 90) - fl(a360 / 90)) * 90;
    const g = n * 0.985647352 + 100.46;
    const sidereal = g - fl(g / 360) * 360;
    const dec = Math.asin(Math.sin(obliquity * R) * Math.sin(lambda * R)) / R;
    const h = alpha - sidereal - fl((alpha - sidereal) / 360) * 360;
    const transit = (h - longitude) / 15 + OMAN_CLOCK / 60;
    const noonAltitude = Math.asin(Math.sin(latitude * R) * Math.sin(dec * R) + Math.cos(latitude * R) * Math.cos(dec * R)) / R;
    const asrZenith = 90 - Math.atan(1 / (1 / Math.tan(noonAltitude * R) + asrShadow)) / R;
    const cosH = (alt) => (Math.sin(alt) - Math.sin(dec * R) * Math.sin(latitude * R)) / (Math.cos(dec * R) * Math.cos(latitude * R));
    const asr = Math.acos(cosH((90 - asrZenith) * R)) / R / 15;
    const rise = Math.acos(cosH(HORIZON_RAD)) / R / 15;
    const twilight = Math.acos(cosH(TWILIGHT_RAD)) / R / 15;
    const m = OMAN_MARGIN / 60;
    return [transit - twilight, transit - rise, transit + m, transit + m + asr, transit + rise + m, transit + twilight];
  }
  function omanMinutes(latitude, longitude, year, month, day, asrShadow = 1) {
    const h = omanRawHours(latitude, longitude, year, month + 1, day, asrShadow);
    if (!h.every(Number.isFinite)) return null;
    const minute = (x) => {
      const s = Math.round(x * 3600);
      return Math.floor(s / 60) + (s % 60 >= 30 ? 1 : 0) - OMAN_CLOCK;
    };
    const [fajr, sunrise, dhuhr, asr, maghrib, isha] = h.map(minute);
    return { fajr, sunrise, dhuhr, asr, maghrib, isha };
  }
  function omanTimes(latitude, longitude, year, month, day, asrShadow = 1) {
    const r = omanMinutes(latitude, longitude, year, month, day, asrShadow);
    if (!r) return null;
    const start = Date.UTC(year, month, day);
    const at = (mn) => new Date(start + mn * 6e4);
    return { fajr: at(r.fajr), sunrise: at(r.sunrise), dhuhr: at(r.dhuhr), asr: at(r.asr), maghrib: at(r.maghrib), isha: at(r.isha) };
  }

  // src/core/compute.ts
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
        const t = place.authority === "mjc" ? (0, import_mjc.mjcTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "srilanka" ? (0, import_srilanka.srilankaTimes)(place.lat, place.lon, year, month, day, (_a = place.prayerMinutes) != null ? _a : [0, 0, 0, 0, 0, 0, 0], shadow) : place.authority === "oman" ? omanTimes(place.lat, place.lon, year, month, day, shadow) : place.authority === "maldives" ? (0, import_maldives.maldivesTimes)(place.lat, place.lon, year, month, day, (_b = place.prayerMinutes) != null ? _b : [0, 0, 0, 0, 0, 0], shadow) : place.authority === "norway" ? (0, import_norway.norwayTimes)(place.lat, place.lon, year, month, day) : place.authority === "saudi" ? (0, import_saudi.saudiTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tunisia" ? (0, import_tunisia.tunisiaTimes)(place.lat, place.lon, year, month, day, shadow, (0, import_tunisia.tunisiaTwilightDip)(place, year), place.dipMaghribDeg) : place.authority === "morocco" ? (0, import_morocco.moroccoTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg) : place.authority === "algeria" ? (0, import_algeria.algeriaTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kazakhstan" ? (0, import_kazakhstan.kazakhstanTimes)(place.lat, place.lon, year, month, day) : place.authority === "egypt" ? (0, import_egypt.egyptTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "brunei" ? (0, import_brunei.bruneiTimes)(place.lon, year, month, day, shadow) : place.authority === "qatar" ? (0, import_qatar.qatarTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kuwait" ? (0, import_kuwait.kuwaitTimes)(place.lon, year, month, day, shadow) : place.authority === "jordan" ? (0, import_jordan.jordanTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "tatarstan" ? (0, import_tatarstan.tatarstanTimes)(place.lat, place.lon, year, month, day, place.dipDeg) : place.authority === "cdum" ? (0, import_cdum.cdumTimes)(place.lat, place.lon, year, month, day) : place.authority === "albania" ? (0, import_albania.albaniaTimes)(place.lon, year, month, day, shadow) : place.authority === "bulgaria" ? (0, import_bulgaria.bulgariaTimes)(place.lon, year, month, day, shadow) : place.authority === "banuri" ? (0, import_banuri.banuriTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "wifaq" ? (0, import_wifaq.wifaqTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tehran" ? (0, import_tehran.tehranTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "uae" ? (0, import_uae.uaeTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "turkiyetakvimi" ? (0, import_turkiyeTakvimi.takvimTimes)(place.lat, place.lon, year, month, day, place.temkin, shadow) : (0, import_indonesia.kemenagTimes)(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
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
  var pack_entry_default = makePack("oman", places);
  return __toCommonJS(pack_entry_exports);
})();
