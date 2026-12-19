/* mihrab-methods — method pack: morocco, revision 3. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */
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

  // src/data/generated/moroccoCities.ts
  var data = [{ "id": 1, "name": "\u0627\u0644\u0631\u0628\u0627\u0637", "lat": 34.0218454, "lng": -6.8438, "source": "geocode-lat+ministry-lng", "heightM": 26 }, { "id": 2, "name": "\u0627\u0644\u062E\u0645\u064A\u0633\u0627\u062A", "lat": 33.830287, "lng": -6.0938, "source": "geocode-lat+ministry-lng", "heightM": 446 }, { "id": 3, "name": "\u062A\u064A\u0641\u0644\u062A", "lat": 33.894009, "lng": -6.3438, "source": "geocode-lat+ministry-lng", "heightM": 333 }, { "id": 4, "name": "\u0627\u0644\u0631\u0645\u0627\u0646\u064A", "lat": 33.528608, "lng": -6.5938, "source": "geocode-lat+ministry-lng", "heightM": 362 }, { "id": 5, "name": "\u0648\u0627\u0644\u0645\u0627\u0633", "lat": 33.425509, "lng": -6, "source": "geocode-lat+ministry-lng", "heightM": 1170 }, { "id": 6, "name": "\u0628\u0648\u0632\u0646\u064A\u0642\u0629", "lat": 33.781005, "lng": -7.1875, "source": "geocode-lat+ministry-lng", "heightM": 37 }, { "id": 7, "name": "\u0627\u0644\u0642\u0646\u064A\u0637\u0631\u0629", "lat": 34.26457, "lng": -6.5938, "source": "geocode-lat+ministry-lng", "heightM": 19 }, { "id": 8, "name": "\u0633\u064A\u062F\u064A \u0642\u0627\u0633\u0645", "lat": 34.226412, "lng": -5.7109, "source": "geocode-lat+ministry-lng", "heightM": 63 }, { "id": 9, "name": "\u0633\u064A\u062F\u064A \u064A\u062D\u064A\u0649 \u0627\u0644\u063A\u0631\u0628", "lat": 34.3085169, "lng": -6.3125, "source": "geocode-lat+ministry-lng", "heightM": 18 }, { "id": 10, "name": "\u0633\u064A\u062F\u064A \u0633\u0644\u064A\u0645\u0627\u0646", "lat": 34.259878, "lng": -5.9375, "source": "geocode-lat+ministry-lng", "heightM": 36 }, { "id": 11, "name": "\u0633\u0648\u0642 \u0623\u0631\u0628\u0639\u0627\u0621 \u0627\u0644\u063A\u0631\u0628", "lat": null, "lng": null }, { "id": 12, "name": "\u0639\u0631\u0628\u0627\u0648\u0629", "lat": 34.9134851, "lng": -5.9375, "source": "geocode-lat+ministry-lng", "heightM": 121 }, { "id": 13, "name": "\u0645\u0648\u0644\u0627\u064A \u0628\u0648\u0633\u0644\u0647\u0627\u0645", "lat": 34.8753224, "lng": -6.25, "source": "geocode-lat+ministry-lng", "heightM": 23 }, { "id": 14, "name": "\u0637\u0646\u062C\u0629", "lat": 35.7696302, "lng": -5.8125, "source": "geocode-lat+ministry-lng", "heightM": 21 }, { "id": 15, "name": "\u062A\u0637\u0648\u0627\u0646", "lat": 35.5697958, "lng": -5.3438, "source": "geocode-lat+ministry-lng", "heightM": 7 }, { "id": 16, "name": "\u0627\u0644\u0639\u0631\u0627\u0626\u0634", "lat": 35.1952327, "lng": -6.1875, "source": "geocode-lat+ministry-lng", "heightM": 0 }, { "id": 17, "name": "\u0623\u0635\u064A\u0644\u0629", "lat": 35.461928, "lng": -6.0469, "source": "geocode-lat+ministry-lng", "heightM": 0 }, { "id": 18, "name": "\u0634\u0641\u0634\u0627\u0648\u0646", "lat": 35.1700832, "lng": -5.25, "source": "geocode-lat+ministry-lng", "heightM": 907 }, { "id": 19, "name": "\u0645\u0631\u062A\u064A\u0644", "lat": 35.617441, "lng": -5.25, "source": "geocode-lat+ministry-lng", "heightM": 0 }, { "id": 20, "name": "\u0627\u0644\u0645\u0636\u064A\u0642", "lat": 35.6833598, "lng": -5.3438, "source": "geocode-lat+ministry-lng", "heightM": 38 }, { "id": 21, "name": "\u0627\u0644\u0642\u0635\u0631 \u0627\u0644\u0643\u0628\u064A\u0631", "lat": 34.999218, "lng": -5.9375, "source": "geocode-lat+ministry-lng", "heightM": 9 }, { "id": 22, "name": "\u0627\u0644\u0642\u0635\u0631 \u0627\u0644\u0635\u063A\u064A\u0631", "lat": 35.8006285, "lng": -5.5625, "source": "geocode-lat+ministry-lng", "heightM": 43 }, { "id": 23, "name": "\u0627\u0644\u062D\u0633\u064A\u0645\u0629", "lat": 35.245114, "lng": -3.9375, "source": "geocode-lat+ministry-lng", "heightM": 92 }, { "id": 24, "name": "\u0633\u0628\u062A\u0629", "lat": 35.8894, "lng": -5.3438, "source": "checked-by-hand+ministry-lng", "heightM": 64 }, { "id": 25, "name": "\u0627\u0644\u0641\u0646\u064A\u062F\u0642", "lat": 35.8392089, "lng": -5.3438, "source": "geocode-lat+ministry-lng", "heightM": 0 }, { "id": 26, "name": "\u0627\u0644\u062C\u0628\u0647\u0629", "lat": 35.2158, "lng": -4.6875, "source": "checked-by-hand+ministry-lng", "heightM": 0 }, { "id": 27, "name": "\u0648\u0627\u062F \u0644\u0627\u0648", "lat": 35.450492, "lng": -5.0938, "source": "geocode-lat+ministry-lng", "heightM": 7 }, { "id": 28, "name": "\u0628\u0627\u0628 \u0628\u0631\u062F", "lat": 34.998897, "lng": -4.8906, "source": "geocode-lat+ministry-lng", "heightM": 1240 }, { "id": 29, "name": "\u0648\u0632\u0627\u0646", "lat": 34.796757, "lng": -5.5938, "source": "geocode-lat+ministry-lng", "heightM": 282 }, { "id": 30, "name": "\u0628\u0648\u0633\u0643\u0648\u0631", "lat": null, "lng": null }, { "id": 31, "name": "\u0648\u062C\u062F\u0629", "lat": 34.677874, "lng": -1.9375, "source": "geocode-lat+ministry-lng", "heightM": 572 }, { "id": 32, "name": "\u0628\u0631\u0643\u0627\u0646", "lat": 34.9266755, "lng": -2.3438, "source": "geocode-lat+ministry-lng", "heightM": 126 }, { "id": 33, "name": "\u0641\u0643\u064A\u0643", "lat": 32.115048, "lng": -1.2188, "source": "geocode-lat+ministry-lng", "heightM": 896 }, { "id": 34, "name": "\u0628\u0648\u0639\u0631\u0641\u0629", "lat": 32.532903, "lng": -1.9609, "source": "geocode-lat+ministry-lng", "heightM": 1166 }, { "id": 35, "name": "\u0643\u0631\u0633\u064A\u0641", "lat": 34.2274367, "lng": -3.3438, "source": "geocode-lat+ministry-lng", "heightM": 363 }, { "id": 36, "name": "\u062C\u0631\u0627\u062F\u0629", "lat": 34.310531, "lng": -2.1875, "source": "geocode-lat+ministry-lng", "heightM": 1057 }, { "id": 37, "name": "\u0639\u064A\u0646 \u0627\u0644\u0634\u0639\u064A\u0631", "lat": 32.2202009, "lng": -2.5, "source": "geocode-lat+ministry-lng", "heightM": 998 }, { "id": 38, "name": "\u062A\u0627\u0648\u0631\u064A\u0631\u062A", "lat": 34.413438, "lng": -2.8906, "source": "geocode-lat+ministry-lng", "heightM": 390 }, { "id": 39, "name": "\u0627\u0644\u0646\u0627\u0638\u0648\u0631", "lat": 35.1739922, "lng": -2.9375, "source": "geocode-lat+ministry-lng", "heightM": 30 }, { "id": 40, "name": "\u0645\u0644\u064A\u0644\u064A\u0629", "lat": 35.2923, "lng": -2.9609, "source": "checked-by-hand+ministry-lng", "heightM": 17 }, { "id": 41, "name": "\u062F\u0628\u062F\u0648", "lat": 33.986368, "lng": -3, "source": "geocode-lat+ministry-lng", "heightM": 1577 }, { "id": 42, "name": "\u0633\u0644\u0648\u0627\u0646", "lat": 35.07284, "lng": -2.9375, "source": "geocode-lat+ministry-lng", "heightM": 68 }, { "id": 43, "name": "\u0628\u0646\u064A \u0623\u0646\u0635\u0627\u0631", "lat": 35.259687, "lng": -2.9375, "source": "geocode-lat+ministry-lng", "heightM": 24 }, { "id": 44, "name": "\u0641\u0631\u062E\u0627\u0646\u0629", "lat": 35.286107, "lng": -2.9688, "source": "geocode-lat+ministry-lng", "heightM": 46 }, { "id": 45, "name": "\u062A\u0627\u0644\u0633\u064A\u0646\u062A", "lat": 32.535512, "lng": -3.4375, "source": "geocode-lat+ministry-lng", "heightM": 1321 }, { "id": 46, "name": "\u062A\u0646\u062F\u0631\u0627\u0631\u0629", "lat": 33.049438, "lng": -2, "source": "geocode-lat+ministry-lng", "heightM": 1442 }, { "id": 47, "name": "\u0627\u0644\u0639\u064A\u0648\u0646 \u0627\u0644\u0634\u0631\u0642\u064A\u0629", "lat": 34.584, "lng": -2.5, "source": "geocode-lat+ministry-lng", "heightM": 610 }, { "id": 48, "name": "\u0628\u0646\u064A \u0627\u062F\u0631\u0627\u0631", "lat": null, "lng": null }, { "id": 49, "name": "\u0627\u0644\u0633\u0639\u064A\u062F\u064A\u0629", "lat": 35.0822208, "lng": -2.25, "source": "geocode-lat+ministry-lng", "heightM": 0 }, { "id": 50, "name": "\u0631\u0623\u0633 \u0627\u0644\u0645\u0627\u0621", "lat": 35.1372835, "lng": -2.4375, "source": "geocode-lat+ministry-lng", "heightM": 36 }, { "id": 51, "name": "\u062A\u0627\u0641\u0648\u063A\u0627\u0644\u062A", "lat": 34.8055488, "lng": -2.4375, "source": "geocode-lat+ministry-lng", "heightM": 1069 }, { "id": 52, "name": "\u0641\u0632\u0648\u0627\u0646", "lat": 34.9163284, "lng": -2.1875, "source": "geocode-lat+ministry-lng", "heightM": 302 }, { "id": 53, "name": "\u0623\u062D\u0641\u064A\u0631", "lat": 34.955281, "lng": -2.0938, "source": "geocode-lat+ministry-lng", "heightM": 228 }, { "id": 54, "name": "\u0632\u0627\u064A\u0648", "lat": 34.941906, "lng": -2.7109, "source": "geocode-lat+ministry-lng", "heightM": 175 }, { "id": 55, "name": "\u062F\u0631\u064A\u0648\u0634", "lat": 34.97694, "lng": -3.3906, "source": "geocode-lat+ministry-lng", "heightM": 295 }, { "id": 56, "name": "\u0628\u0646\u064A \u062A\u062C\u064A\u062A", "lat": null, "lng": null }, { "id": 57, "name": "\u0628\u0648\u0639\u0646\u0627\u0646", "lat": 32.039244, "lng": -3.0469, "source": "geocode-lat+ministry-lng", "heightM": 860 }, { "id": 58, "name": "\u0627\u0644\u062F\u0627\u0631 \u0627\u0644\u0628\u064A\u0636\u0627\u0621", "lat": 33.5945144, "lng": -7.6875, "source": "geocode-lat+ministry-lng", "heightM": 0 }, { "id": 59, "name": "\u0627\u0644\u0645\u062D\u0645\u062F\u064A\u0629", "lat": 33.6958383, "lng": -7.4375, "source": "geocode-lat+ministry-lng", "heightM": 0 }, { "id": 60, "name": "\u0628\u0646 \u0633\u0644\u064A\u0645\u0627\u0646", "lat": 33.6228983, "lng": -7.1406, "source": "geocode-lat+ministry-lng", "heightM": 243 }, { "id": 61, "name": "\u0633\u0637\u0627\u062A", "lat": 33.002397, "lng": -7.6406, "source": "geocode-lat+ministry-lng", "heightM": 387 }, { "id": 62, "name": "\u0627\u0644\u0643\u0627\u0631\u0629", "lat": 33.277113, "lng": -7.2344, "source": "geocode-lat+ministry-lng", "heightM": 343 }, { "id": 63, "name": "\u0627\u0644\u0628\u0631\u0648\u062C", "lat": 32.504976, "lng": -7.1875, "source": "geocode-lat+ministry-lng", "heightM": 414 }, { "id": 64, "name": "\u0627\u0628\u0646 \u0623\u062D\u0645\u062F", "lat": 33.0625, "lng": -7.25, "source": "checked-by-hand+ministry-lng", "heightM": 575 }, { "id": 65, "name": "\u0628\u0631\u0634\u064A\u062F", "lat": 33.2676746, "lng": -7.5938, "source": "geocode-lat+ministry-lng", "heightM": 210 }, { "id": 66, "name": "\u0627\u0644\u062C\u062F\u064A\u062F\u0629", "lat": 33.2293229, "lng": -8.5, "source": "geocode-lat+ministry-lng", "heightM": 37 }, { "id": 67, "name": "\u0623\u0632\u0645\u0648\u0631", "lat": 33.288141, "lng": -8.3438, "source": "geocode-lat+ministry-lng", "heightM": 29 }, { "id": 68, "name": "\u0633\u064A\u062F\u064A \u0628\u0646\u0648\u0631", "lat": 32.6507792, "lng": -8.4375, "source": "geocode-lat+ministry-lng", "heightM": 175 }, { "id": 69, "name": "\u062E\u0645\u064A\u0633 \u0627\u0644\u0632\u0645\u0627\u0645\u0631\u0629", "lat": 32.6276804, "lng": -8.7109, "source": "geocode-lat+ministry-lng", "heightM": 157 }, { "id": 70, "name": "\u062E\u0646\u064A\u0641\u0631\u0629", "lat": 32.9357718, "lng": -5.6875, "source": "geocode-lat+ministry-lng", "heightM": 958 }, { "id": 71, "name": "\u0645\u0648\u0644\u0627\u064A \u0628\u0648\u0639\u0632\u0629", "lat": 33.224507, "lng": -6.1875, "source": "geocode-lat+ministry-lng", "heightM": 978 }, { "id": 72, "name": "\u0632\u0627\u0648\u064A\u0629 \u0623\u062D\u0646\u0635\u0627\u0644", "lat": 31.8456029, "lng": -6.0938, "source": "geocode-lat+ministry-lng", "heightM": 1930 }, { "id": 73, "name": "\u0628\u0646\u064A \u0645\u0644\u0627\u0644", "lat": 32.334193, "lng": -6.3438, "source": "geocode-lat+ministry-lng", "heightM": 551 }, { "id": 74, "name": "\u0623\u0632\u064A\u0644\u0627\u0644", "lat": 31.959295, "lng": -6.5938, "source": "geocode-lat+ministry-lng", "heightM": 1311 }, { "id": 75, "name": "\u0627\u0644\u0641\u0642\u064A\u0647 \u0628\u0646\u0635\u0627\u0644\u062D", "lat": 32.49694, "lng": -6.6875, "source": "geocode-lat+ministry-lng", "heightM": 438 }, { "id": 76, "name": "\u062F\u0645\u0646\u0627\u062A", "lat": 31.732224, "lng": -7, "source": "geocode-lat+ministry-lng", "heightM": 943 }, { "id": 77, "name": "\u0627\u0644\u0642\u0635\u064A\u0628\u0629", "lat": 32.568902, "lng": -6.0469, "source": "geocode-lat+ministry-lng", "heightM": 941 }, { "id": 78, "name": "\u0642\u0635\u0628\u0629 \u062A\u0627\u062F\u0644\u0629", "lat": 32.602894, "lng": -6.25, "source": "geocode-lat+ministry-lng", "heightM": 505 }, { "id": 79, "name": "\u062E\u0631\u064A\u0628\u0643\u0629", "lat": 32.8856482, "lng": -6.9375, "source": "geocode-lat+ministry-lng", "heightM": 789 }, { "id": 80, "name": "\u0648\u0627\u062F\u064A \u0632\u0645", "lat": 32.862504, "lng": -6.5938, "source": "geocode-lat+ministry-lng", "heightM": 808 }, { "id": 81, "name": "\u0641\u0627\u0633", "lat": 34.0346534, "lng": -5, "source": "geocode-lat+ministry-lng", "heightM": 404 }, { "id": 82, "name": "\u0635\u0641\u0631\u0648", "lat": 33.824898, "lng": -4.8438, "source": "geocode-lat+ministry-lng", "heightM": 885 }, { "id": 83, "name": "\u0645\u0648\u0644\u0627\u064A \u064A\u0639\u0642\u0648\u0628", "lat": 34.087468, "lng": -5.1875, "source": "geocode-lat+ministry-lng", "heightM": 287 }, { "id": 84, "name": "\u0628\u0648\u0644\u0645\u0627\u0646", "lat": 33.3637958, "lng": -4.7344, "source": "geocode-lat+ministry-lng", "heightM": 1685 }, { "id": 85, "name": "\u0645\u064A\u0633\u0648\u0631", "lat": 33.047057, "lng": -4, "source": "geocode-lat+ministry-lng", "heightM": 893 }, { "id": 86, "name": "\u0631\u0628\u0627\u0637 \u0627\u0644\u062E\u064A\u0631", "lat": 33.8154579, "lng": -4.4375, "source": "geocode-lat+ministry-lng", "heightM": 1098 }, { "id": 87, "name": "\u0627\u0644\u0645\u0646\u0632\u0644 \u0628\u0646\u064A \u064A\u0627\u0632\u063A\u0629", "lat": null, "lng": null }, { "id": 88, "name": "\u0625\u0645\u0648\u0632\u0627\u0631 \u0643\u0646\u062F\u0631", "lat": 33.7160971, "lng": -5, "source": "geocode-lat+ministry-lng", "heightM": 1447 }, { "id": 89, "name": "\u062A\u0627\u0632\u0629", "lat": 34.230155, "lng": -4, "source": "geocode-lat+ministry-lng", "heightM": 463 }, { "id": 90, "name": "\u062A\u0627\u0648\u0646\u0627\u062A", "lat": 34.538476, "lng": -4.6875, "source": "geocode-lat+ministry-lng", "heightM": 279 }, { "id": 91, "name": "\u0623\u0643\u0646\u0648\u0644", "lat": 34.65602, "lng": -3.8906, "source": "geocode-lat+ministry-lng", "heightM": 1196 }, { "id": 92, "name": "\u062A\u064A\u0632\u064A \u0648\u0633\u0644\u064A", "lat": 34.7461941, "lng": -3.7969, "source": "geocode-lat+ministry-lng", "heightM": 1320 }, { "id": 93, "name": "\u0628\u0648\u0631\u062F", "lat": 34.7445412, "lng": -4.0938, "source": "geocode-lat+ministry-lng", "heightM": 831 }, { "id": 94, "name": "\u062A\u0627\u0647\u0644\u0629", "lat": 34.050634, "lng": -4.4375, "source": "geocode-lat+ministry-lng", "heightM": 538 }, { "id": 95, "name": "\u062A\u064A\u0633\u0629", "lat": 34.28657, "lng": -4.6875, "source": "geocode-lat+ministry-lng", "heightM": 263 }, { "id": 96, "name": "\u0642\u0631\u064A\u0629 \u0628\u0627 \u0645\u062D\u0645\u062F", "lat": 34.364056, "lng": -5.2109, "source": "geocode-lat+ministry-lng", "heightM": 163 }, { "id": 97, "name": "\u0643\u062A\u0627\u0645\u0629", "lat": 34.8763848, "lng": -4.6406, "source": "geocode-lat+ministry-lng", "heightM": 1509 }, { "id": 98, "name": "\u0648\u0627\u062F \u0623\u0645\u0644\u064A\u0644", "lat": 34.191562, "lng": -4.25, "source": "geocode-lat+ministry-lng", "heightM": 290 }, { "id": 99, "name": "\u0645\u0643\u0646\u0627\u0633", "lat": 33.8984131, "lng": -5.5938, "source": "geocode-lat+ministry-lng", "heightM": 486 }, { "id": 100, "name": "\u064A\u0641\u0631\u0646", "lat": null, "lng": null }, { "id": 101, "name": "\u0627\u0644\u062D\u0627\u062C\u0628", "lat": 33.690156, "lng": -5.3906, "source": "geocode-lat+ministry-lng", "heightM": 883 }, { "id": 102, "name": "\u0632\u0631\u0647\u0648\u0646", "lat": 34.0547, "lng": -5.5, "source": "checked-by-hand+ministry-lng", "heightM": 753 }, { "id": 103, "name": "\u0622\u0632\u0631\u0648", "lat": 33.4415843, "lng": -5.2344, "source": "geocode-lat+ministry-lng", "heightM": 1215 }, { "id": 104, "name": "\u0645\u0631\u0627\u0643\u0634", "lat": 31.6295, "lng": -8, "source": "checked-by-hand+ministry-lng", "heightM": 459 }, { "id": 105, "name": "\u0642\u0644\u0639\u0629 \u0627\u0644\u0633\u0631\u0627\u063A\u0646\u0629", "lat": 32.0538921, "lng": -7.4375, "source": "geocode-lat+ministry-lng", "heightM": 452 }, { "id": 106, "name": "\u0627\u0644\u0635\u0648\u064A\u0631\u0629", "lat": 31.5118281, "lng": -9.75, "source": "geocode-lat+ministry-lng", "heightM": 4 }, { "id": 107, "name": "\u0634\u064A\u0634\u0627\u0648\u0629", "lat": 31.5463197, "lng": -8.75, "source": "geocode-lat+ministry-lng", "heightM": 344 }, { "id": 108, "name": "\u0628\u0646\u062C\u0631\u064A\u0631", "lat": 32.235207, "lng": -7.9609, "source": "geocode-lat+ministry-lng", "heightM": 468 }, { "id": 109, "name": "\u0627\u0644\u0631\u062D\u0627\u0645\u0646\u0629", "lat": 32.2361, "lng": -7.9375, "source": "checked-by-hand+ministry-lng", "heightM": 465 }, { "id": 110, "name": "\u062A\u0645\u0646\u0627\u0631", "lat": 31.003117, "lng": -9.6875, "source": "geocode-lat+ministry-lng", "heightM": 311 }, { "id": 111, "name": "\u0622\u0633\u0641\u064A", "lat": 32.2650776, "lng": -9.25, "source": "geocode-lat+ministry-lng", "heightM": 52 }, { "id": 112, "name": "\u0627\u0644\u0648\u0644\u064A\u062F\u064A\u0629", "lat": 32.7097639, "lng": -9, "source": "geocode-lat+ministry-lng", "heightM": 103 }, { "id": 113, "name": "\u0627\u0644\u064A\u0648\u0633\u0641\u064A\u0629", "lat": 32.245801, "lng": -8.5, "source": "geocode-lat+ministry-lng", "heightM": 348 }, { "id": 114, "name": "\u062A\u0633\u0644\u0637\u0627\u0646\u062A", "lat": 31.5445753, "lng": -7.9375, "source": "geocode-lat+ministry-lng", "heightM": 547 }, { "id": 115, "name": "\u062A\u0627\u0645\u0635\u0644\u0648\u062D\u062A", "lat": 31.4833, "lng": -8.0938, "source": "checked-by-hand+ministry-lng", "heightM": 568 }, { "id": 116, "name": "\u0642\u0637\u0627\u0631\u0629", "lat": null, "lng": null }, { "id": 117, "name": "\u0623\u0643\u0627\u062F\u064A\u0631", "lat": 30.4205162, "lng": -9.5625, "source": "geocode-lat+ministry-lng", "heightM": 93 }, { "id": 118, "name": "\u062A\u0627\u0631\u0648\u062F\u0627\u0646\u062A", "lat": 30.470651, "lng": -8.7969, "source": "geocode-lat+ministry-lng", "heightM": 261 }, { "id": 119, "name": "\u062A\u0632\u0646\u064A\u062A", "lat": 29.698624, "lng": -9.7344, "source": "geocode-lat+ministry-lng", "heightM": 239 }, { "id": 120, "name": "\u0625\u063A\u0631\u0645", "lat": 30.089004, "lng": -8.4609, "source": "geocode-lat+ministry-lng", "heightM": 1717 }, { "id": 121, "name": "\u062A\u0627\u0644\u0648\u064A\u0646", "lat": 30.5314629, "lng": -7.9375, "source": "geocode-lat+ministry-lng", "heightM": 1015 }, { "id": 122, "name": "\u062A\u0627\u0641\u0631\u0627\u0648\u062A", "lat": 29.720472, "lng": -8.9844, "source": "geocode-lat+ministry-lng", "heightM": 995 }, { "id": 123, "name": "\u0637\u0627\u0637\u0627", "lat": 29.746392, "lng": -7.9844, "source": "geocode-lat+ministry-lng", "heightM": 686 }, { "id": 124, "name": "\u0623\u0642\u0627", "lat": 29.391861, "lng": -8.25, "source": "geocode-lat+ministry-lng", "heightM": 518 }, { "id": 125, "name": "\u0641\u0645 \u0644\u062D\u0635\u0646", "lat": null, "lng": null }, { "id": 126, "name": "\u0628\u0648\u064A\u0643\u0631\u0629", "lat": null, "lng": null }, { "id": 127, "name": "\u0623\u0648\u0644\u0627\u062F \u062A\u0627\u064A\u0645\u0629", "lat": 30.3927088, "lng": -9.2109, "source": "geocode-lat+ministry-lng", "heightM": 132 }, { "id": 128, "name": "\u0627\u0644\u0631\u0634\u064A\u062F\u064A\u0629", "lat": 31.929089, "lng": -4.4375, "source": "geocode-lat+ministry-lng", "heightM": 1031 }, { "id": 129, "name": "\u0627\u0644\u0631\u064A\u0635\u0627\u0646\u064A", "lat": 31.2833, "lng": -4.25, "source": "checked-by-hand+ministry-lng", "heightM": 759 }, { "id": 130, "name": "\u0623\u0631\u0641\u0648\u062F", "lat": 31.4324061, "lng": -4.2344, "source": "geocode-lat+ministry-lng", "heightM": 802 }, { "id": 131, "name": "\u062A\u0646\u062F\u064A\u062A", "lat": null, "lng": null }, { "id": 132, "name": "\u0643\u0644\u0645\u064A\u0645\u0629", "lat": 31.692627, "lng": -4.9375, "source": "geocode-lat+ministry-lng", "heightM": 1008 }, { "id": 133, "name": "\u0625\u0645\u0644\u0634\u064A\u0644", "lat": 32.156119, "lng": -5.5938, "source": "geocode-lat+ministry-lng", "heightM": 2285 }, { "id": 134, "name": "\u062A\u0646\u062C\u062F\u0627\u062F", "lat": 31.510201, "lng": -5, "source": "geocode-lat+ministry-lng", "heightM": 987 }, { "id": 135, "name": "\u0627\u0644\u0631\u064A\u0634", "lat": 32.25677, "lng": -4.4609, "source": "geocode-lat+ministry-lng", "heightM": 1284 }, { "id": 136, "name": "\u0645\u064A\u062F\u0644\u062A", "lat": 32.680347, "lng": -4.75, "source": "geocode-lat+ministry-lng", "heightM": 1478 }, { "id": 137, "name": "\u0632\u0627\u0643\u0648\u0631\u0629", "lat": 30.3279053, "lng": -5.8438, "source": "geocode-lat+ministry-lng", "heightM": 728 }, { "id": 138, "name": "\u0648\u0631\u0632\u0627\u0632\u0627\u062A", "lat": 30.920193, "lng": -6.9375, "source": "geocode-lat+ministry-lng", "heightM": 1122 }, { "id": 139, "name": "\u062A\u0646\u063A\u064A\u0631", "lat": 31.52133, "lng": -5.5, "source": "geocode-lat+ministry-lng", "heightM": 1296 }, { "id": 140, "name": "\u0647\u0633\u0643\u0648\u0631\u0629", "lat": null, "lng": null }, { "id": 141, "name": "\u0642\u0644\u0639\u0629 \u0645\u0643\u0648\u0646\u0629", "lat": 31.2378612, "lng": -6.1875, "source": "geocode-lat+ministry-lng", "heightM": 1417 }, { "id": 142, "name": "\u0623\u0643\u062F\u0632", "lat": 30.6943155, "lng": -6.4375, "source": "geocode-lat+ministry-lng", "heightM": 924 }, { "id": 143, "name": "\u0628\u0648\u0645\u0627\u0644\u0646 \u062F\u0627\u062F\u0633", "lat": 31.372661, "lng": -6, "source": "geocode-lat+ministry-lng", "heightM": 1582 }, { "id": 144, "name": "\u0627\u0644\u0646\u064A\u0641", "lat": 31.116268, "lng": -5.1875, "source": "geocode-lat+ministry-lng", "heightM": 892 }, { "id": 145, "name": "\u0623\u0633\u0648\u0644", "lat": 31.94966, "lng": -5.1875, "source": "geocode-lat+ministry-lng", "heightM": 1711, "horizonMin": 6 }, { "id": 146, "name": "\u0623\u0645\u0633\u0645\u0631\u064A\u0631", "lat": 31.696181, "lng": -5.8125, "source": "geocode-lat+ministry-lng", "heightM": 1956 }, { "id": 147, "name": "\u062A\u0627\u0632\u0627\u0631\u064A\u0646", "lat": 30.7830658, "lng": -5.5625, "source": "geocode-lat+ministry-lng", "heightM": 864 }, { "id": 148, "name": "\u0633\u064A\u062F\u064A \u0625\u0641\u0646\u064A", "lat": 29.3791253, "lng": -10.1875, "source": "geocode-lat+ministry-lng", "heightM": 0 }, { "id": 149, "name": "\u0643\u0644\u0645\u064A\u0645", "lat": 28.9863852, "lng": -10.0625, "source": "geocode-lat+ministry-lng", "heightM": 300 }, { "id": 150, "name": "\u0623\u0633\u0627", "lat": 28.6086, "lng": -9.4269, "source": "town (ministry table fits 28.57, -9.45)", "heightM": 552, "horizonMin": 0 }, { "id": 151, "name": "\u0627\u0644\u0632\u0627\u0643", "lat": 28.022026, "lng": -9.2969, "source": "geocode-lat+ministry-lng", "heightM": 402 }, { "id": 152, "name": "\u0637\u0627\u0646\u0637\u0627\u0646", "lat": 28.437553, "lng": -11.0938, "source": "geocode-lat+ministry-lng", "heightM": 43 }, { "id": 153, "name": "\u0628\u0648\u064A\u0632\u0643\u0627\u0631\u0646", "lat": 29.177425, "lng": -9.7344, "source": "geocode-lat+ministry-lng", "heightM": 661 }, { "id": 154, "name": "\u0627\u0644\u0645\u062D\u0628\u0633", "lat": 27.4137251, "lng": -9.0469, "source": "geocode-lat+ministry-lng", "heightM": 466 }, { "id": 155, "name": "\u0644\u0645\u0633\u064A\u062F", "lat": null, "lng": null }, { "id": 156, "name": "\u0627\u0644\u0639\u064A\u0648\u0646", "lat": 27.154512, "lng": -13.2344, "source": "geocode-lat+ministry-lng", "heightM": 63 }, { "id": 157, "name": "\u0627\u0644\u0633\u0645\u0627\u0631\u0629", "lat": 26.7435827, "lng": -11.6875, "source": "geocode-lat+ministry-lng", "heightM": 172 }, { "id": 158, "name": "\u0628\u0648\u062C\u062F\u0648\u0631", "lat": 26.1263378, "lng": -14.5, "source": "geocode-lat+ministry-lng", "heightM": 4 }, { "id": 159, "name": "\u0637\u0631\u0641\u0627\u064A\u0629", "lat": 27.9401204, "lng": -12.9375, "source": "geocode-lat+ministry-lng", "heightM": 0 }, { "id": 160, "name": "\u062A\u0641\u0627\u0631\u064A\u062A\u064A", "lat": null, "lng": null }, { "id": 161, "name": "\u0628\u0648\u0643\u0631\u0627\u0639", "lat": 26.3575997, "lng": -12.8438, "source": "geocode-lat+ministry-lng", "heightM": 223 }, { "id": 162, "name": "\u0643\u0644\u062A\u0629 \u0632\u0645\u0648\u0631", "lat": 25.148848, "lng": -12.3438, "source": "geocode-lat+ministry-lng", "heightM": 497 }, { "id": 163, "name": "\u0623\u0645\u0643\u0627\u0644\u0629", "lat": null, "lng": null }, { "id": 164, "name": "\u0623\u062E\u0641\u0646\u064A\u0631", "lat": 27.9330926, "lng": -12.0469, "source": "geocode-lat+ministry-lng", "heightM": 188 }, { "id": 165, "name": "\u0627\u0644\u062F\u0627\u062E\u0644\u0629", "lat": 23.6940663, "lng": -15.9844, "source": "geocode-lat+ministry-lng", "heightM": 0 }, { "id": 166, "name": "\u0627\u0644\u0643\u0648\u064A\u0631\u0629", "lat": 20.9167, "lng": -17.0938, "source": "checked-by-hand+ministry-lng", "heightM": 0 }, { "id": 167, "name": "\u0623\u0648\u0633\u0631\u062F", "lat": 22.567, "lng": -14.3047, "source": "geocode-lat+ministry-lng", "heightM": 330 }, { "id": 168, "name": "\u0628\u0626\u0631 \u0643\u0646\u062F\u0648\u0632", "lat": 21.8352819, "lng": -16.4688, "source": "geocode-lat+ministry-lng", "heightM": 52 }, { "id": 169, "name": "\u0628\u0626\u0631 \u0623\u0646\u0632\u0627\u0631\u0627\u0646", "lat": null, "lng": null }, { "id": 301, "name": "\u062E\u0645\u064A\u0633 \u0633\u064A\u062F\u064A \u0639\u0628\u062F \u0627\u0644\u062C\u0644\u064A\u0644", "lat": null, "lng": null }, { "id": 302, "name": "\u0623\u0648\u0644\u0627\u062F \u0639\u064A\u0627\u062F", "lat": 34.0839266, "lng": -4.5938, "source": "geocode-lat+ministry-lng", "heightM": 277 }, { "id": 303, "name": "\u062A\u0627\u0647\u0644\u0629", "lat": 34.050634, "lng": -4.4375, "source": "geocode-lat+ministry-lng", "heightM": 538 }, { "id": 304, "name": "\u0645\u0637\u0645\u0627\u0637\u0629", "lat": 34.0983766, "lng": -4.5469, "source": "geocode-lat+ministry-lng", "heightM": 309, "horizonMin": 0 }, { "id": 305, "name": "\u0625\u064A\u0645\u0646\u062A\u0627\u0646\u0648\u062A", "lat": 31.1735007, "lng": -8.8438, "source": "geocode-lat+ministry-lng", "heightM": 940 }, { "id": 306, "name": "\u0633\u064A\u062F\u064A \u063A\u0627\u0646\u0645", "lat": 31.2864744, "lng": -9.4375, "source": "geocode-lat+ministry-lng", "heightM": 722 }, { "id": 307, "name": "\u062A\u0641\u0646\u062A\u0627\u0646", "lat": null, "lng": null }, { "id": 308, "name": "\u0622\u064A\u062A \u0627\u0644\u0642\u0627\u0642", "lat": null, "lng": null }, { "id": 309, "name": "\u0623\u0643\u062F\u0627\u0644 \u0623\u0645\u0644\u0634\u064A\u0644", "lat": null, "lng": null }, { "id": 310, "name": "\u0627\u0643\u0648\u062F\u0627\u0644 \u0627\u0645\u0644\u0634\u064A\u0644 \u0645\u064A\u062F\u0644\u062A", "lat": null, "lng": null }, { "id": 311, "name": "\u0623\u0643\u0627\u064A\u0648\u0627\u0631", "lat": null, "lng": null }, { "id": 312, "name": "\u0639\u064A\u0646 \u0627\u0644\u0639\u0648\u062F\u0629", "lat": 33.803077, "lng": -6.75, "source": "geocode-lat+ministry-lng", "heightM": 230 }, { "id": 313, "name": "\u0623\u0633\u0643\u064A\u0646", "lat": null, "lng": null }, { "id": 314, "name": "\u0622\u064A\u062A \u0648\u0631\u064A\u0631", "lat": 31.563898, "lng": -7.6875, "source": "geocode-lat+ministry-lng", "heightM": 639 }, { "id": 315, "name": "\u0632\u0627\u0648\u064A\u0629 \u0645\u0648\u0644\u0627\u064A \u0627\u0628\u0631\u0627\u0647\u064A\u0645", "lat": 31.2858471, "lng": -7.9609, "source": "geocode-lat+ministry-lng", "heightM": 1090 }, { "id": 316, "name": "\u062A\u0648\u0644\u0643\u0648\u0644\u062A", "lat": null, "lng": null }, { "id": 317, "name": "\u0625\u064A\u0643\u0633", "lat": 30.95, "lng": -7.85, "source": "fitted-to-ministry-table" }, { "id": 318, "name": "\u0643\u0631\u0633", "lat": null, "lng": null }, { "id": 319, "name": "\u062A\u064A\u0633\u0646\u062A", "lat": null, "lng": null }, { "id": 320, "name": "\u0641\u0645 \u0632\u0643\u064A\u062F", "lat": 30.085933, "lng": -6.8438, "source": "geocode-lat+ministry-lng", "heightM": 838 }, { "id": 321, "name": "\u0642\u0635\u0631 \u0625\u064A\u0634", "lat": null, "lng": null }, { "id": 322, "name": "\u0625\u064A\u0645\u064A\u0646 \u062B\u0644\u0627\u062B", "lat": null, "lng": null }];
  var moroccoCities_default = data;

  // src/data/generated/moroccoMethodPoints.ts
  var data2 = { "1": [34.0151, -6.8508, 0.396, 0.421], "2": [33.829, -6.081, 0.729, 0.726], "3": [33.911, -6.333, 0.726, 0.724], "4": [33.5116, -6.5988, 0.758, 0.753], "5": [33.4165, -6, 1.182, 1.095], "6": [33.797, -7.166, 0.363, 0.392], "7": [34.245, -6.599, 0.495, 0.517], "8": [34.212, -5.717, 0.723, 0.716], "9": [34.311, -6.316, 0.498, 0.516], "10": [34.2649, -5.9505, 0.365, 0.393], "12": [34.916, -5.933, 0.497, 0.516], "13": [34.8788, -6.284, 0.364, 0.392], "14": [35.7586, -5.8145, 0.597, 0.61], "15": [35.5688, -5.3668, 0.775, 0.764], "16": [35.1817, -6.1527, 0.367, 0.391], "17": [35.468, -6.051, 0.395, 0.423], "18": [35.1631, -5.266, 1.13, 1.049], "19": [35.6164, -5.285, 0.366, 0.393], "20": [35.6774, -5.3318, 0.362, 0.392], "21": [34.9942, -5.9155, 0.434, 0.462], "22": [35.821, -5.566, 0.436, 0.46], "23": [35.2481, -3.9335, 0.497, 0.517], "24": [35.878, -5.352, 0.764, 0.749], "25": [35.847, -5.3666, 0.55, 0.562], "26": [35.1953, -4.6685, 0.55, 0.558], "27": [35.427, -5.099, 0.364, 0.392], "28": [34.9999, -4.8836, 1.169, 1.086], "29": [34.7948, -5.5828, 0.89, 0.861], "31": [34.678, -1.933, 0.909, 0.875], "32": [34.9105, -2.3508, 0.496, 0.518], "33": [32.113, -1.2333, 1.005, 0.954], "34": [32.53, -1.966, 1.005, 0.955], "35": [34.218, -3.366, 0.679, 0.682], "36": [34.309, -2.165, 1.091, 1.026], "37": [32.194, -2.5152, 1.006, 0.955], "38": [34.4114, -2.8826, 1.057, 0.996], "39": [35.1838, -2.9337, 0.497, 0.518], "40": [35.294, -2.966, 0.363, 0.395], "41": [33.9982, -3.0168, 1.108, 1.035], "42": [35.065, -2.933, 0.599, 0.611], "43": [35.264, -2.918, 0.499, 0.515], "44": [35.2809, -2.9826, 0.497, 0.516], "45": [32.5295, -3.4325, 1.265, 1.154], "46": [33.046, -1.999, 1.273, 1.162], "47": [34.578, -2.4997, 0.841, 0.819], "49": [35.181, -2.25, 0.364, 0.39], "50": [35.1453, -2.4155, 0.362, 0.395], "51": [34.7965, -2.3995, 0.999, 0.951], "52": [34.9153, -2.2005, 0.951, 0.909], "53": [34.95, -2.099, 0.597, 0.609], "54": [34.9289, -2.7162, 0.831, 0.811], "55": [34.9617, -3.3838, 0.825, 0.807], "57": [32.045, -3.049, 0.98, 0.937], "58": [33.5613, -7.6664, 0.503, 0.516], "59": [33.6976, -7.3987, 0.363, 0.394], "60": [33.612, -7.133, 0.599, 0.609], "61": [32.9982, -7.6324, 0.692, 0.691], "62": [33.28, -7.233, 0.701, 0.698], "63": [32.4878, -7.1993, 0.763, 0.748], "64": [33.0696, -7.251, 0.861, 0.838], "65": [33.2595, -7.581, 0.55, 0.568], "66": [33.249, -8.516, 0.364, 0.391], "67": [33.2801, -8.3498, 0.436, 0.457], "68": [32.6648, -8.4335, 0.485, 0.509], "69": [32.6105, -8.7161, 0.495, 0.512], "70": [32.9288, -5.6825, 1.056, 0.996], "71": [33.2277, -6.201, 1.005, 0.952], "72": [31.829, -6.117, 1.646, 1.429], "73": [32.33, -6.367, 1.152, 1.07], "74": [31.944, -6.584, 1.365, 1.228], "75": [32.4872, -6.6985, 0.76, 0.749], "76": [31.7262, -7.0159, 1.366, 1.233], "77": [32.5639, -6.0509, 1.201, 1.106], "78": [32.5937, -6.2852, 0.792, 0.773], "79": [32.876, -6.917, 0.969, 0.924], "80": [32.8625, -6.5841, 0.995, 0.945], "81": [34.063, -5.017, 0.719, 0.717], "82": [33.8297, -4.849, 1.057, 0.996], "83": [34.0845, -5.1835, 0.684, 0.682], "84": [33.357, -4.732, 1.644, 1.43], "85": [33.0471, -4.016, 1.004, 0.958], "86": [33.8155, -4.4185, 1.287, 1.173], "88": [33.73, -5.016, 1.294, 1.179], "89": [34.2052, -4.015, 1.001, 0.955], "90": [34.528, -4.6503, 0.95, 0.908], "91": [34.647, -3.8826, 1.221, 1.127], "92": [34.7642, -3.7989, 1.264, 1.162], "93": [34.7295, -4.0978, 1.001, 0.956], "94": [34.048, -4.4327, 0.774, 0.767], "95": [34.295, -4.683, 0.608, 0.617], "96": [34.3619, -5.2161, 0.55, 0.564], "97": [34.8762, -4.6314, 1.384, 1.256], "98": [34.179, -4.283, 0.685, 0.684], "99": [33.9, -5.583, 0.829, 0.808], "101": [33.676, -5.384, 1.137, 1.06], "102": [34.0527, -5.535, 0.985, 0.935], "103": [33.43, -5.2323, 1.254, 1.153], "104": [31.6283, -8.0332, 0.828, 0.808], "105": [32.0469, -7.4175, 0.796, 0.78], "106": [31.511, -9.784, 0.395, 0.422], "107": [31.5451, -8.7662, 0.76, 0.748], "108": [32.226, -7.966, 0.795, 0.78], "109": [32.48, -7.915, 0.921, 0.888], "110": [30.9979, -9.6837, 0.724, 0.718], "111": [32.2991, -9.25, 0.436, 0.462], "112": [32.7148, -9.033, 0.364, 0.393], "113": [32.2478, -8.533, 0.73, 0.725], "114": [31.55, -7.95, 0.828, 0.81], "115": [31.495, -8.099, 0.829, 0.809], "117": [30.377, -9.567, 0.604, 0.602], "118": [30.4847, -8.8006, 0.6, 0.605], "119": [29.6986, -9.7314, 0.597, 0.613], "120": [30.0828, -8.4669, 1.478, 1.313], "121": [30.522, -7.933, 1.266, 1.152], "122": [29.715, -8.983, 1.31, 1.19], "123": [29.7462, -7.9826, 0.903, 0.873], "124": [29.3909, -8.249, 1.285, 1.167], "127": [30.3935, -9.2171, 0.6, 0.608], "128": [31.9271, -4.4485, 1.057, 0.999], "129": [31.2583, -4.266, 1.057, 0.997], "130": [31.4154, -4.2329, 1.057, 0.997], "132": [31.7006, -4.9515, 1.058, 0.992], "133": [32.142, -5.617, 1.544, 1.365], "134": [31.5, -5.0332, 1.056, 0.997], "135": [32.267, -4.467, 1.224, 1.127], "136": [32.682, -4.752, 1.333, 1.207], "137": [30.3179, -5.8518, 0.953, 0.904], "138": [30.9082, -6.9335, 1.156, 1.069], "139": [31.491, -5.532, 1.287, 1.169], "141": [31.2299, -6.1495, 1.288, 1.178], "142": [30.695, -6.451, 1.305, 1.187], "143": [31.3665, -5.9994, 1.322, 1.201], "144": [31.1063, -5.1835, 0.991, 0.944], "145": [31.9257, -5.1835, 1.742, 1.493], "146": [31.697, -5.816, 1.512, 1.339], "147": [30.7659, -5.5657, 0.759, 0.759], "148": [29.3821, -10.1845, 0.645, 0.649], "149": [28.9824, -10.0662, 0.859, 0.834], "150": [28.564, -9.451, 0.601, 0.609], "151": [28.0148, -9.2999, 0.685, 0.685], "152": [28.4234, -11.1178, 0.601, 0.606], "153": [29.1804, -9.7324, 0.815, 0.799], "154": [27.3967, -9.0506, 0.724, 0.717], "156": [27.1455, -13.2334, 0.36, 0.395], "157": [26.7636, -11.6825, 0.598, 0.61], "158": [26.125, -14.533, 0.362, 0.397], "159": [27.9259, -12.9327, 0.364, 0.398], "161": [26.3646, -12.833, 0.597, 0.609], "162": [25.1276, -12.3678, 0.6, 0.608], "164": [28.0509, -12.0491, 0.599, 0.61], "165": [23.7011, -15.9829, 0.434, 0.464], "166": [20.834, -17.1, 0.365, 0.398], "167": [22.549, -14.2997, 0.598, 0.611], "168": [21.613, -16.466, 0.598, 0.611], "302": [34.078, -4.598, 0.599, 0.61], "303": [34.0544, -4.4185, 0.778, 0.761], "304": [34.091, -4.55, 0.437, 0.46], "305": [31.1805, -8.8495, 1.005, 0.951], "306": [31.296, -9.449, 1.056, 0.997], "312": [33.7911, -6.784, 0.498, 0.514], "314": [31.5667, -7.6517, 0.893, 0.859], "315": [31.2796, -7.9671, 1.154, 1.074], "317": [30.95, -7.85, 1.648, 1.433], "320": [30.081, -6.865, 1.284, 1.177] };
  var moroccoMethodPoints_default = data2;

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

  // src/methods/morocco.ts
  var RAD = Math.PI / 180;
  var DAY_MS = 864e5;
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
  var ITERATIONS = 3;
  var MOROCCO_SUNRISE_MARGIN = -1;
  var MOROCCO_MAGHRIB_MARGIN = 1.8;
  var moroccoDipEast = (heightM) => 0.32 + 0.025 * Math.sqrt(Math.max(heightM, 0));
  var moroccoDipWest = (heightM) => 0.37 + 0.021 * Math.sqrt(Math.max(heightM, 0));
  var refractionFromTrue = (h) => 1.02 / Math.tan((h + 10.3 / (h + 5.11)) * RAD) / 60;
  var refractionFromApparent = (h) => 1 / Math.tan((h + 7.31 / (h + 4.4)) * RAD) / 60;
  function moroccoRawMinutes(latitude, longitude, year, month, day, dipDeg = moroccoDipEast(0), asrShadow = 1, dipMaghribDeg = dipDeg + (moroccoDipWest(0) - moroccoDipEast(0))) {
    const d0 = (Date.UTC(year, month, day) - Date.UTC(2e3, 0, 1)) / DAY_MS - 0.5;
    const at = (t) => meeusApparentSun(d0 + t / 1440);
    let noon = 720 - 4 * longitude;
    for (let i = 0; i < ITERATIONS; i++) noon = 720 - 4 * longitude - at(noon).eot;
    const sp = Math.sin(latitude * RAD);
    const cp = Math.cos(latitude * RAD);
    const T = (d0 + noon / 1440) / 36525;
    const Ma = (357.52911 + 35999.05029 * T) * RAD;
    const horizon = -(34 / 60 + 0.26667 / (1.00014 - 0.016708 * Math.cos(Ma) - 14e-5 * Math.cos(2 * Ma)));
    const event = (altitudeOf, sign, start) => {
      let t = start;
      for (let i = 0; i < ITERATIONS; i++) {
        const { dec, eot } = at(t);
        const c = (Math.sin(altitudeOf(dec) * RAD) - sp * Math.sin(dec)) / (cp * Math.cos(dec));
        if (!(Math.abs(c) <= 1)) return NaN;
        t = 720 - 4 * longitude - eot + sign * 4 * Math.acos(c) / RAD;
      }
      return t;
    };
    const fixed = (a) => () => a;
    const noonDec = at(noon).dec;
    const noonTrue = 90 - Math.abs(latitude - noonDec / RAD);
    const noonApparent = noonTrue + refractionFromTrue(noonTrue);
    const asrApparent = Math.atan(1 / (asrShadow + 1 / Math.tan(noonApparent * RAD))) / RAD;
    const asrTrue = asrApparent - refractionFromApparent(asrApparent);
    return {
      fajr: event(fixed(-19), -1, noon - 420) - 0.5,
      sunrise: event(fixed(horizon - dipDeg), -1, noon - 360) + MOROCCO_SUNRISE_MARGIN,
      dhuhr: noon + 5,
      asr: event(fixed(asrTrue), 1, noon + 200),
      maghrib: event(fixed(horizon - dipMaghribDeg), 1, noon + 360) + MOROCCO_MAGHRIB_MARGIN,
      isha: event(fixed(-17), 1, noon + 420)
    };
  }
  function moroccoTimes(latitude, longitude, year, month, day, dipDeg, asrShadow = 1, dipMaghribDeg) {
    const r = moroccoRawMinutes(latitude, longitude, year, month, day, dipDeg, asrShadow, dipMaghribDeg);
    const all = [r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha];
    if (!all.every(Number.isFinite)) return null;
    const start = Date.UTC(year, month, day);
    const at = (m) => new Date(start + Math.floor(m + 0.5) * 6e4);
    return { fajr: at(r.fajr), sunrise: at(r.sunrise), dhuhr: at(r.dhuhr), asr: at(r.asr), maghrib: at(r.maghrib), isha: at(r.isha) };
  }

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
    const data3 = {
      ...entry,
      corrections: new CorrectionList(entry.corrections),
      extraCorrections: entry.extraCorrections ? new CorrectionList(entry.extraCorrections) : void 0
    };
    registry.set(entry.authority, data3);
    return data3;
  }
  function authorityData(authority) {
    const data3 = registry.get(authority);
    if (!data3) {
      throw new Error(
        `The ${authority} method is not loaded: import 'mihrab-methods/${authority}' (or 'mihrab-methods' for all of them) first.`
      );
    }
    return data3;
  }

  // src/authorities/morocco.ts
  var AUTHORITY = "morocco";
  var MOROCCO_TZ = "Etc/GMT";
  var MOROCCO_CLOCK = [["2020-01-01", 60], ["2026-09-17", 0]];
  function buildPlaces() {
    return moroccoCities_default.filter((c) => typeof c.lat === "number" && typeof c.lng === "number").map((c) => {
      var _a, _b;
      const key = String(c.id);
      const base = { authority: AUTHORITY, id: `${AUTHORITY}:${key}`, key, name: c.name, country: "MA", tz: MOROCCO_TZ, clock: MOROCCO_CLOCK };
      const p = moroccoMethodPoints_default[key];
      return p ? { ...base, lat: p[0], lon: p[1], dipDeg: p[2], ...p.length > 3 ? { dipMaghribDeg: p[3] } : {} } : { ...base, lat: c.lat, lon: c.lng, dipDeg: moroccoDipEast((_a = c.heightM) != null ? _a : 0), dipMaghribDeg: moroccoDipWest((_b = c.heightM) != null ? _b : 0) };
    });
  }
  var morocco = registerAuthority({
    authority: AUTHORITY,
    revision: METHOD_REVISION.morocco,
    places: buildPlaces(),
    corrections: corrections_default,
    certification: certification_default,
    description: {
      name: "Morocco \u2014 Ministry of Habous and Islamic Affairs",
      method: "Meeus\u2019s apparent sun taken at each prayer\u2019s own moment; Fajr 19\xB0, Isha 17\xB0; Asr on the apparent sun \u2014 the gnomon\u2019s shadow at noon plus one length, refraction on both altitudes; Dhuhr five minutes after transit; sunrise one minute before and Maghrib 1.8 minutes after the sun on \u2212(34\u2032 + s) less each city\u2019s own horizon allowance east and west (an angle, about 0.32\xB0\u20130.37\xB0 + 0.02\xB0\xB7\u221Aheight); Fajr rounded down, the rest to the nearest minute; printed on the ministry\u2019s clock (GMT+1 until 17 September 2026, then GMT).",
      countries: ["MA"],
      parameters: {
        fajrAngle: 19,
        ishaAngle: 17,
        asrShadow: 1,
        dhuhrAfterTransitMinutes: 5,
        sunriseMarginMinutes: -1,
        maghribMarginMinutes: 1.8,
        refractionArcmin: 34,
        asrRefraction: "S\xE6mundsson from the true altitude at noon, Bennett under the apparent altitude at Asr (Meeus 16.4, 16.3)",
        sunSemidiameter: "by the sun\u2019s distance that day",
        horizonDip: "per city and per side, fitted (Place.dipDeg, Place.dipMaghribDeg); else 0.32\xB0 + 0.025\xB0\xB7\u221Aheight east, 0.37\xB0 + 0.021\xB0\xB7\u221Aheight west",
        rounding: "Fajr down to the minute, the rest to the nearest",
        sun: "Meeus, apparent, with the full nutation; chapter-28 equation of time; iterated at each prayer"
      },
      sources: [{ title: "Ministry of Habous and Islamic Affairs \u2014 horaires des pri\xE8res", url: "https://www.habous.gov.ma/" }],
      spec: "docs/methods.md#morocco"
    }
  });
  var places = morocco.places;

  // src/core/compute.ts
  var import_sweden = __toESM(require_method());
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
        const t = place.authority === "mjc" ? (0, import_mjc.mjcTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "srilanka" ? (0, import_srilanka.srilankaTimes)(place.lat, place.lon, year, month, day, (_a = place.prayerMinutes) != null ? _a : [0, 0, 0, 0, 0, 0, 0], shadow) : place.authority === "oman" ? (0, import_oman.omanTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "maldives" ? (0, import_maldives.maldivesTimes)(place.lat, place.lon, year, month, day, (_b = place.prayerMinutes) != null ? _b : [0, 0, 0, 0, 0, 0], shadow) : place.authority === "norway" ? (0, import_norway.norwayTimes)(place.lat, place.lon, year, month, day) : place.authority === "saudi" ? (0, import_saudi.saudiTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tunisia" ? (0, import_tunisia.tunisiaTimes)(place.lat, place.lon, year, month, day, shadow, (0, import_tunisia.tunisiaTwilightDip)(place, year), place.dipMaghribDeg) : place.authority === "morocco" ? moroccoTimes(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg) : place.authority === "algeria" ? (0, import_algeria.algeriaTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kazakhstan" ? (0, import_kazakhstan.kazakhstanTimes)(place.lat, place.lon, year, month, day) : place.authority === "egypt" ? (0, import_egypt.egyptTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "brunei" ? (0, import_brunei.bruneiTimes)(place.lon, year, month, day, shadow) : place.authority === "qatar" ? (0, import_qatar.qatarTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kuwait" ? (0, import_kuwait.kuwaitTimes)(place.lon, year, month, day, shadow) : place.authority === "jordan" ? (0, import_jordan.jordanTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "tatarstan" ? (0, import_tatarstan.tatarstanTimes)(place.lat, place.lon, year, month, day, place.dipDeg) : place.authority === "cdum" ? (0, import_cdum.cdumTimes)(place.lat, place.lon, year, month, day) : place.authority === "albania" ? (0, import_albania.albaniaTimes)(place.lon, year, month, day, shadow) : place.authority === "bulgaria" ? (0, import_bulgaria.bulgariaTimes)(place.lon, year, month, day, shadow) : place.authority === "banuri" ? (0, import_banuri.banuriTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "wifaq" ? (0, import_wifaq.wifaqTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tehran" ? (0, import_tehran.tehranTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "uae" ? (0, import_uae.uaeTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "turkiyetakvimi" ? (0, import_turkiyeTakvimi.takvimTimes)(place.lat, place.lon, year, month, day, place.temkin, shadow) : (0, import_indonesia.kemenagTimes)(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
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
  var pack_entry_default = makePack("morocco", places);
  return __toCommonJS(pack_entry_exports);
})();
