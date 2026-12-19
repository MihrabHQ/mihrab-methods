/* mihrab-methods — method pack: tunisia, revision 5. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */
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

  // src/data/generated/tunisiaPlaces.ts
  var data = [{ "id": 1, "name": "Tunis", "lat": 36.8, "lon": 10.183, "dip": 0, "dipSunset": 0.09, "dipEarlier": 0.1, "dipEarlierUntil": 2026 }, { "id": 2, "name": "Ain Drahem", "lat": 36.776, "lon": 8.686, "dip": 0, "dipSunset": 0.84, "dipEarlier": 0.84, "dipEarlierUntil": 2026 }, { "id": 3, "name": "Tataouine", "lat": 32.933, "lon": 10.45, "dip": 0, "dipSunset": 0.49, "dipEarlier": 0.49, "dipEarlierUntil": 2026 }, { "id": 4, "name": "Tozeur", "lat": 33.924, "lon": 8.131, "dip": 0, "dipSunset": 0.21, "dipEarlier": 0.22, "dipEarlierUntil": 2026 }, { "id": 5, "name": "Sfax", "lat": 34.733, "lon": 10.75, "dip": 0, "dipSunset": 0.15, "dipEarlier": 0.15, "dipEarlierUntil": 2026 }, { "id": 6, "name": "Ariana", "lat": 36.891, "lon": 10.182, "dip": 0, "dipSunset": 0.08, "dipEarlier": 0.08, "dipEarlierUntil": 2026 }, { "id": 7, "name": "Beja", "lat": 36.726, "lon": 9.192, "dip": 0, "dipSunset": 0.5, "dipEarlier": 0.5, "dipEarlierUntil": 2026 }, { "id": 8, "name": "Ben Arous", "lat": 36.738, "lon": 10.281, "dip": 0, "dipSunset": 0.07, "dipEarlier": 0.07, "dipEarlierUntil": 2026 }, { "id": 9, "name": "Bizerte", "lat": 37.276, "lon": 9.873, "dip": 0, "dipSunset": 0.16, "dipEarlier": 0.17, "dipEarlierUntil": 2026 }, { "id": 10, "name": "Gabes", "lat": 33.893, "lon": 10.103, "dip": 0, "dipSunset": 0.09, "dipEarlier": 0.1, "dipEarlierUntil": 2026 }, { "id": 11, "name": "Gafsa", "lat": 34.421, "lon": 8.787, "dip": 0, "dipSunset": 0.56, "dipEarlier": 0.57, "dipEarlierUntil": 2026 }, { "id": 12, "name": "Jendouba", "lat": 36.5, "lon": 8.783, "dip": 0, "dipSunset": 0.38, "dipEarlier": 0.39, "dipEarlierUntil": 2026 }, { "id": 13, "name": "Kairouan", "lat": 35.677, "lon": 10.097, "dip": 0, "dipSunset": 0.26, "dipEarlier": 0.26, "dipEarlierUntil": 2025 }, { "id": 14, "name": "Kasserine", "lat": 35.168, "lon": 8.836, "dip": 0, "dipSunset": 0.83, "dipEarlier": 0.83, "dipEarlierUntil": 2026 }, { "id": 15, "name": "Kebili", "lat": 33.687, "lon": 8.97, "dip": 0, "dipSunset": 0.19, "dipEarlier": 0.19, "dipEarlierUntil": 2026 }, { "id": 16, "name": "Le Kef", "lat": 36.184, "lon": 8.715, "dip": 0, "dipSunset": 0.88, "dipEarlier": 0.88, "dipEarlierUntil": 2026 }, { "id": 17, "name": "Mahdia", "lat": 35.508, "lon": 11.075, "dip": 0, "dipSunset": 0.06, "dipEarlier": 0.07, "dipEarlierUntil": 2026 }, { "id": 18, "name": "Manouba", "lat": 36.824, "lon": 10.069, "dip": 0, "dipSunset": 0.2, "dipEarlier": 0.2, "dipEarlierUntil": 2026 }, { "id": 19, "name": "Medenine", "lat": 33.345, "lon": 10.494, "dip": 0, "dipSunset": 0.31, "dipEarlier": 0.32, "dipEarlierUntil": 2026 }, { "id": 20, "name": "Monastir", "lat": 35.775, "lon": 10.831, "dip": 0, "dipSunset": 0.05, "dipEarlier": 0.06, "dipEarlierUntil": 2026 }, { "id": 21, "name": "Nabeul", "lat": 36.451, "lon": 10.735, "dip": 0, "dipSunset": 0.12, "dipEarlier": 0.12, "dipEarlierUntil": 2026 }, { "id": 22, "name": "Sidi Bouzid", "lat": 35.036, "lon": 9.485, "dip": 0, "dipSunset": 0.59, "dipEarlier": 0.59, "dipEarlierUntil": 2025 }, { "id": 23, "name": "Siliana", "lat": 36.085, "lon": 9.371, "dip": 0, "dipSunset": 0.65, "dipEarlier": 0.66, "dipEarlierUntil": 2026 }, { "id": 24, "name": "Sousse", "lat": 35.833, "lon": 10.639, "dip": 0, "dipSunset": 0.12, "dipEarlier": 0.12, "dipEarlierUntil": 2026 }, { "id": 25, "name": "Zaghouan", "lat": 36.399, "lon": 10.147, "dip": 0, "dipSunset": 0.44, "dipEarlier": 0.44, "dipEarlierUntil": 2026 }, { "id": 26, "name": "Rjim Maatoug", "lat": 33.325, "lon": 8.014, "dip": 0, "dipSunset": 0.21, "dipEarlier": 0.21, "dipEarlierUntil": 2026 }, { "id": 534, "name": "Attadhamon", "lat": 36.831, "lon": 10.111, "dip": 0, "dipSunset": 0.24, "dipEarlier": 0.24, "dipEarlierUntil": 2026 }, { "id": 530, "name": "Kalaat El Andalous", "lat": 37.062, "lon": 10.118, "dip": 0, "dipSunset": 0.09, "dipEarlier": 0.09, "dipEarlierUntil": 2026 }, { "id": 533, "name": "Mnihla", "lat": 36.875, "lon": 10.113, "dip": 0, "dipSunset": 0.29, "dipEarlier": 0.3, "dipEarlierUntil": 2026 }, { "id": 531, "name": "Raoued", "lat": 36.953, "lon": 10.188, "dip": 0, "dipSunset": 0.05, "dipEarlier": 0.06, "dipEarlierUntil": 2026 }, { "id": 535, "name": "Sidi Thabet", "lat": 36.908, "lon": 10.042, "dip": 0, "dipSunset": 0.13, "dipEarlier": 0.13, "dipEarlierUntil": 2026 }, { "id": 532, "name": "Soukra", "lat": 36.868, "lon": 10.265, "dip": 0, "dipSunset": 0.06, "dipEarlier": 0.06, "dipEarlierUntil": 2026 }, { "id": 453, "name": "Boumhel Bassatine", "lat": 36.709, "lon": 10.29, "dip": 0, "dipSunset": 0.13, "dipEarlier": 0.13, "dipEarlierUntil": 2026 }, { "id": 447, "name": "El Mourouj", "lat": 36.721, "lon": 10.216, "dip": 0, "dipSunset": 0.12, "dipEarlier": 0.13, "dipEarlierUntil": 2026 }, { "id": 450, "name": "Ezzahra", "lat": 36.743, "lon": 10.308, "dip": 0, "dipSunset": 0.03, "dipEarlier": 0.03, "dipEarlierUntil": 2026 }, { "id": 446, "name": "Fouchana", "lat": 36.7, "lon": 10.169, "dip": 0, "dipSunset": 0.13, "dipEarlier": 0.14, "dipEarlierUntil": 2026 }, { "id": 452, "name": "Hammam Chatt", "lat": 36.718, "lon": 10.369, "dip": 0, "dipSunset": 0.03, "dipEarlier": 0.03, "dipEarlierUntil": 2026 }, { "id": 451, "name": "Hammam Lif", "lat": 36.733, "lon": 10.333, "dip": 0, "dipSunset": 0.05, "dipEarlier": 0.06, "dipEarlierUntil": 2026 }, { "id": 454, "name": "Medina Jedida", "lat": 36.745, "lon": 10.246, "dip": 0, "dipSunset": 0.15, "dipEarlier": 0.15, "dipEarlierUntil": 2026 }, { "id": 448, "name": "Megrine", "lat": 36.766, "lon": 10.233, "dip": 0, "dipSunset": 0.05, "dipEarlier": 0.06, "dipEarlierUntil": 2026 }, { "id": 445, "name": "Mohamedia", "lat": 36.68, "lon": 10.156, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.23, "dipEarlierUntil": 2026 }, { "id": 444, "name": "Mornag", "lat": 36.685, "lon": 10.288, "dip": 0, "dipSunset": 0.16, "dipEarlier": 0.16, "dipEarlierUntil": 2026 }, { "id": 449, "name": "Rades", "lat": 36.767, "lon": 10.283, "dip": 0, "dipSunset": 0.04, "dipEarlier": 0.04, "dipEarlierUntil": 2026 }, { "id": 572, "name": "Al Khitmin", "lat": 37.145, "lon": 9.986, "dip": 0, "dipSunset": 0.21, "dipEarlier": 0.22, "dipEarlierUntil": 2026 }, { "id": 569, "name": "Al Matlin", "lat": 37.244, "lon": 10.051, "dip": 0, "dipSunset": 0.41, "dipEarlier": 0.41, "dipEarlierUntil": 2026 }, { "id": 571, "name": "Aousja", "lat": 37.142, "lon": 10.102, "dip": 0, "dipSunset": 0.09, "dipEarlier": 0.09, "dipEarlierUntil": 2026 }, { "id": 566, "name": "El Alia", "lat": 37.167, "lon": 10.033, "dip": 0, "dipSunset": 0.26, "dipEarlier": 0.27, "dipEarlierUntil": 2026 }, { "id": 563, "name": "Ghar El Melh", "lat": 37.169, "lon": 10.187, "dip": 0, "dipSunset": 0.1, "dipEarlier": 0.1, "dipEarlierUntil": 2026 }, { "id": 560, "name": "Ghezala", "lat": 37.075, "lon": 9.537, "dip": 0, "dipSunset": 0.24, "dipEarlier": 0.24, "dipEarlierUntil": 2026 }, { "id": 558, "name": "Joumine", "lat": 36.926, "lon": 9.387, "dip": 0, "dipSunset": 0.58, "dipEarlier": 0.58, "dipEarlierUntil": 2026 }, { "id": 559, "name": "Mateur", "lat": 37.04, "lon": 9.665, "dip": 0, "dipSunset": 0.17, "dipEarlier": 0.18, "dipEarlierUntil": 2026 }, { "id": 562, "name": "Menzel Bourguiba", "lat": 37.15, "lon": 9.783, "dip": 0, "dipSunset": 0.1, "dipEarlier": 0.1, "dipEarlierUntil": 2026 }, { "id": 561, "name": "Menzel Jemil", "lat": 37.235, "lon": 9.91, "dip": 0, "dipSunset": 0.14, "dipEarlier": 0.14, "dipEarlierUntil": 2026 }, { "id": 564, "name": "Ras Jebel", "lat": 37.215, "lon": 10.12, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.22, "dipEarlierUntil": 2026 }, { "id": 557, "name": "Sejnane", "lat": 37.06, "lon": 9.24, "dip": 0, "dipSunset": 0.36, "dipEarlier": 0.37, "dipEarlierUntil": 2026 }, { "id": 565, "name": "Tinja", "lat": 37.16, "lon": 9.764, "dip": 0, "dipSunset": 0.08, "dipEarlier": 0.08, "dipEarlierUntil": 2026 }, { "id": 567, "name": "Utique", "lat": 36.978, "lon": 9.957, "dip": 0, "dipSunset": 0.11, "dipEarlier": 0.11, "dipEarlierUntil": 2026 }, { "id": 568, "name": "Zarzouna", "lat": 37.259, "lon": 9.877, "dip": 0, "dipSunset": 0.12, "dipEarlier": 0.12, "dipEarlierUntil": 2026 }, { "id": 570, "name": "Zouaouine", "lat": 37.127, "lon": 10.057, "dip": 0, "dipSunset": 0.09, "dipEarlier": 0.09, "dipEarlierUntil": 2026 }, { "id": 515, "name": "Amdoun", "lat": 36.768, "lon": 9.089, "dip": 0, "dipSunset": 0.67, "dipEarlier": 0.67, "dipEarlierUntil": 2026 }, { "id": 519, "name": "Goubellat", "lat": 36.542, "lon": 9.663, "dip": 0, "dipSunset": 0.38, "dipEarlier": 0.38, "dipEarlierUntil": 2026 }, { "id": 520, "name": "Mejez El Bab", "lat": 36.653, "lon": 9.611, "dip": 0, "dipSunset": 0.23, "dipEarlier": 0.23, "dipEarlierUntil": 2026 }, { "id": 514, "name": "Nefza", "lat": 36.976, "lon": 9.081, "dip": 0, "dipSunset": 0.19, "dipEarlier": 0.19, "dipEarlierUntil": 2026 }, { "id": 518, "name": "Teboursouk", "lat": 36.459, "lon": 9.246, "dip": 0, "dipSunset": 0.65, "dipEarlier": 0.65, "dipEarlierUntil": 2026 }, { "id": 517, "name": "Testour", "lat": 36.552, "lon": 9.443, "dip": 0, "dipSunset": 0.3, "dipEarlier": 0.3, "dipEarlierUntil": 2026 }, { "id": 516, "name": "Tibar", "lat": 36.522, "lon": 9.106, "dip": 0, "dipSunset": 0.59, "dipEarlier": 0.6, "dipEarlierUntil": 2026 }, { "id": 1024, "name": "El Hamma", "lat": 33.884, "lon": 9.972, "dip": 0, "dipSunset": 0.25, "dipEarlier": 0.25, "dipEarlierUntil": 2026 }, { "id": 1019, "name": "Ghannouch", "lat": 33.94, "lon": 10.065, "dip": 0, "dipSunset": 0.13, "dipEarlier": 0.13, "dipEarlierUntil": 2026 }, { "id": 1020, "name": "Mareth", "lat": 33.62, "lon": 10.288, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.23, "dipEarlierUntil": 2026 }, { "id": 1022, "name": "Matmata", "lat": 33.546, "lon": 9.967, "dip": 0, "dipSunset": 0.62, "dipEarlier": 0.62, "dipEarlierUntil": 2026 }, { "id": 1023, "name": "Matmata Nouvelle", "lat": 33.668, "lon": 10.015, "dip": 0, "dipSunset": 0.36, "dipEarlier": 0.37, "dipEarlierUntil": 2026 }, { "id": 1021, "name": "Menzel Habib", "lat": 34.23, "lon": 9.597, "dip": 0, "dipSunset": 0.3, "dipEarlier": 0.3, "dipEarlierUntil": 2026 }, { "id": 1025, "name": "Metouia", "lat": 33.959, "lon": 10.005, "dip": 0, "dipSunset": 0.16, "dipEarlier": 0.16, "dipEarlierUntil": 2026 }, { "id": 612, "name": "Belkhir", "lat": 34.274, "lon": 9.391, "dip": 0, "dipSunset": 0.35, "dipEarlier": 0.36, "dipEarlierUntil": 2026 }, { "id": 611, "name": "El Guettar", "lat": 34.337, "lon": 8.953, "dip": 0, "dipSunset": 0.5, "dipEarlier": 0.5, "dipEarlierUntil": 2026 }, { "id": 608, "name": "El Ksar", "lat": 34.402, "lon": 8.804, "dip": 0, "dipSunset": 0.55, "dipEarlier": 0.55, "dipEarlierUntil": 2026 }, { "id": 607, "name": "Mdhilla", "lat": 34.293, "lon": 8.751, "dip": 0, "dipSunset": 0.51, "dipEarlier": 0.52, "dipEarlierUntil": 2026 }, { "id": 606, "name": "Metlaoui", "lat": 34.316, "lon": 8.402, "dip": 0, "dipSunset": 0.47, "dipEarlier": 0.48, "dipEarlierUntil": 2026 }, { "id": 604, "name": "Moulares", "lat": 34.49, "lon": 8.266, "dip": 0, "dipSunset": 0.69, "dipEarlier": 0.69, "dipEarlierUntil": 2026 }, { "id": 605, "name": "Redyef", "lat": 34.383, "lon": 8.15, "dip": 0, "dipSunset": 0.76, "dipEarlier": 0.77, "dipEarlierUntil": 2026 }, { "id": 609, "name": "Sened", "lat": 34.462, "lon": 9.262, "dip": 0, "dipSunset": 0.78, "dipEarlier": 0.79, "dipEarlierUntil": 2026 }, { "id": 610, "name": "Sidi Aich", "lat": 34.733, "lon": 8.784, "dip": 0, "dipSunset": 0.71, "dipEarlier": 0.71, "dipEarlierUntil": 2026 }, { "id": 503, "name": "Balta Bou Aouane", "lat": 36.706, "lon": 8.944, "dip": 0, "dipSunset": 0.69, "dipEarlier": 0.69, "dipEarlierUntil": 2026 }, { "id": 499, "name": "Bou Salem", "lat": 36.609, "lon": 8.968, "dip": 0, "dipSunset": 0.36, "dipEarlier": 0.36, "dipEarlierUntil": 2026 }, { "id": 502, "name": "Fernana", "lat": 36.657, "lon": 8.693, "dip": 0, "dipSunset": 0.54, "dipEarlier": 0.55, "dipEarlierUntil": 2026 }, { "id": 501, "name": "Ghardimaou", "lat": 36.448, "lon": 8.436, "dip": 0, "dipSunset": 0.45, "dipEarlier": 0.45, "dipEarlierUntil": 2026 }, { "id": 500, "name": "Oued Mliz", "lat": 36.467, "lon": 8.552, "dip": 0, "dipSunset": 0.42, "dipEarlier": 0.42, "dipEarlierUntil": 2026 }, { "id": 497, "name": "Tabarka", "lat": 36.952, "lon": 8.758, "dip": 0, "dipSunset": 0.14, "dipEarlier": 0.14, "dipEarlierUntil": 2026 }, { "id": 528, "name": "Bou Hajla", "lat": 35.395, "lon": 10.05, "dip": 0, "dipSunset": 0.34, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 522, "name": "Chebika", "lat": 35.619, "lon": 9.926, "dip": 0, "dipSunset": 0.35, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 529, "name": "Chrarda", "lat": 35.119, "lon": 10.032, "dip": 0, "dipSunset": 0.34, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 524, "name": "El Alaa", "lat": 35.615, "lon": 9.562, "dip": 0, "dipSunset": 0.69, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 523, "name": "Haffouz", "lat": 35.637, "lon": 9.676, "dip": 0, "dipSunset": 0.55, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 526, "name": "Hajeb El Ayoun", "lat": 35.397, "lon": 9.543, "dip": 0, "dipSunset": 0.6, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 527, "name": "Nasrallah", "lat": 35.356, "lon": 9.829, "dip": 0, "dipSunset": 0.4, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 525, "name": "Oueslatia", "lat": 35.849, "lon": 9.592, "dip": 0, "dipSunset": 0.7, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 521, "name": "Sebikha", "lat": 35.933, "lon": 10.022, "dip": 0, "dipSunset": 0.26, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 579, "name": "El Ayoun", "lat": 35.541, "lon": 8.884, "dip": 0, "dipSunset": 0.98, "dipEarlier": 0.98, "dipEarlierUntil": 2026 }, { "id": 577, "name": "Feriana", "lat": 34.943, "lon": 8.555, "dip": 0, "dipSunset": 0.87, "dipEarlier": 0.87, "dipEarlierUntil": 2026 }, { "id": 578, "name": "Foussana", "lat": 35.348, "lon": 8.63, "dip": 0, "dipSunset": 0.86, "dipEarlier": 0.86, "dipEarlierUntil": 2026 }, { "id": 582, "name": "Hassi Ferid", "lat": 34.978, "lon": 8.949, "dip": 0, "dipSunset": 0.79, "dipEarlier": 0.79, "dipEarlierUntil": 2026 }, { "id": 574, "name": "Hidra", "lat": 35.568, "lon": 8.443, "dip": 0, "dipSunset": 0.93, "dipEarlier": 0.93, "dipEarlierUntil": 2026 }, { "id": 581, "name": "Jedliane", "lat": 35.593, "lon": 9.059, "dip": 0, "dipSunset": 0.8, "dipEarlier": 0.8, "dipEarlierUntil": 2026 }, { "id": 580, "name": "Majel Bel Abbes", "lat": 34.748, "lon": 8.52, "dip": 0, "dipSunset": 0.81, "dipEarlier": 0.81, "dipEarlierUntil": 2026 }, { "id": 576, "name": "Sbiba", "lat": 35.545, "lon": 9.072, "dip": 0, "dipSunset": 0.8, "dipEarlier": 0.8, "dipEarlierUntil": 2026 }, { "id": 575, "name": "Sbitla", "lat": 35.23, "lon": 9.129, "dip": 0, "dipSunset": 0.73, "dipEarlier": 0.73, "dipEarlierUntil": 2026 }, { "id": 573, "name": "Tala", "lat": 35.572, "lon": 8.67, "dip": 0, "dipSunset": 1, "dipEarlier": 1, "dipEarlierUntil": 2026 }, { "id": 484, "name": "Douz", "lat": 33.461, "lon": 9.029, "dip": 0, "dipSunset": 0.26, "dipEarlier": 0.27, "dipEarlierUntil": 2026 }, { "id": 485, "name": "El Faouar", "lat": 33.364, "lon": 8.676, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.23, "dipEarlierUntil": 2026 }, { "id": 486, "name": "Matrouha", "lat": 33.35, "lon": 7.775, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.22, "dipEarlierUntil": 2026 }, { "id": 483, "name": "Souk El Ahad", "lat": 33.776, "lon": 8.86, "dip": 0, "dipSunset": 0.21, "dipEarlier": 0.22, "dipEarlierUntil": 2026 }, { "id": 590, "name": "Dahmani", "lat": 35.944, "lon": 8.828, "dip": 0, "dipSunset": 0.8, "dipEarlier": 0.8, "dipEarlierUntil": 2026 }, { "id": 583, "name": "El Ksour", "lat": 35.899, "lon": 8.881, "dip": 0, "dipSunset": 0.85, "dipEarlier": 0.86, "dipEarlierUntil": 2026 }, { "id": 585, "name": "Jerissa", "lat": 35.843, "lon": 8.628, "dip": 0, "dipSunset": 0.81, "dipEarlier": 0.81, "dipEarlierUntil": 2026 }, { "id": 588, "name": "Kalaat Sinane", "lat": 35.768, "lon": 8.342, "dip": 0, "dipSunset": 0.82, "dipEarlier": 0.82, "dipEarlierUntil": 2026 }, { "id": 587, "name": "Kal\xE2a El Khasba", "lat": 35.666, "lon": 8.584, "dip": 0, "dipSunset": 0.83, "dipEarlier": 0.83, "dipEarlierUntil": 2026 }, { "id": 584, "name": "Le Sers", "lat": 36.078, "lon": 9.021, "dip": 0, "dipSunset": 0.71, "dipEarlier": 0.71, "dipEarlierUntil": 2026 }, { "id": 589, "name": "Nebeur", "lat": 36.298, "lon": 8.768, "dip": 0, "dipSunset": 0.62, "dipEarlier": 0.62, "dipEarlierUntil": 2026 }, { "id": 591, "name": "Sakiet Sidi Youssef", "lat": 36.224, "lon": 8.355, "dip": 0, "dipSunset": 0.91, "dipEarlier": 0.91, "dipEarlierUntil": 2026 }, { "id": 586, "name": "Tejerouine", "lat": 35.892, "lon": 8.553, "dip": 0, "dipSunset": 0.82, "dipEarlier": 0.83, "dipEarlierUntil": 2026 }, { "id": 1523, "name": "Tourief", "lat": 36.339, "lon": 8.58, "dip": 0, "dipSunset": 0.69, "dipEarlier": 0.7, "dipEarlierUntil": 2026 }, { "id": 427, "name": "Boumerdes", "lat": 35.46, "lon": 10.727, "dip": 0, "dipSunset": 0.26, "dipEarlier": 0.27, "dipEarlierUntil": 2026 }, { "id": 424, "name": "Chebba", "lat": 35.234, "lon": 11.111, "dip": 0, "dipSunset": 0.06, "dipEarlier": 0.07, "dipEarlierUntil": 2026 }, { "id": 429, "name": "Chorbane", "lat": 35.285, "lon": 10.386, "dip": 0, "dipSunset": 0.33, "dipEarlier": 0.34, "dipEarlierUntil": 2026 }, { "id": 619, "name": "El Jem", "lat": 35.301, "lon": 10.708, "dip": 0, "dipSunset": 0.32, "dipEarlier": 0.33, "dipEarlierUntil": 2026 }, { "id": 430, "name": "Hbira", "lat": 35.17, "lon": 10.23, "dip": 0, "dipSunset": 0.38, "dipEarlier": 0.39, "dipEarlierUntil": 2026 }, { "id": 423, "name": "Ksour Essef", "lat": 35.421, "lon": 10.987, "dip": 0, "dipSunset": 0.08, "dipEarlier": 0.08, "dipEarlierUntil": 2026 }, { "id": 425, "name": "Malloulech", "lat": 35.166, "lon": 11.034, "dip": 0, "dipSunset": 0.08, "dipEarlier": 0.08, "dipEarlierUntil": 2026 }, { "id": 431, "name": "Ouled Chamekh", "lat": 35.491, "lon": 10.319, "dip": 0, "dipSunset": 0.21, "dipEarlier": 0.21, "dipEarlierUntil": 2026 }, { "id": 1084, "name": "Rejiche", "lat": 35.465, "lon": 11.041, "dip": 0, "dipSunset": 0.07, "dipEarlier": 0.07, "dipEarlierUntil": 2026 }, { "id": 426, "name": "Sidi Alouane", "lat": 35.376, "lon": 10.937, "dip": 0, "dipSunset": 0.24, "dipEarlier": 0.25, "dipEarlierUntil": 2026 }, { "id": 428, "name": "Souassi", "lat": 35.341, "lon": 10.549, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.22, "dipEarlierUntil": 2026 }, { "id": 552, "name": "Borj El Amri", "lat": 36.713, "lon": 9.882, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.23, "dipEarlierUntil": 2026 }, { "id": 554, "name": "Douar Hicher", "lat": 36.828, "lon": 10.089, "dip": 0, "dipSunset": 0.25, "dipEarlier": 0.26, "dipEarlierUntil": 2026 }, { "id": 551, "name": "El Battan", "lat": 36.804, "lon": 9.844, "dip": 0, "dipSunset": 0.17, "dipEarlier": 0.18, "dipEarlierUntil": 2026 }, { "id": 550, "name": "Jedaida", "lat": 36.85, "lon": 9.935, "dip": 0, "dipSunset": 0.14, "dipEarlier": 0.14, "dipEarlierUntil": 2026 }, { "id": 555, "name": "Mornaguia", "lat": 36.761, "lon": 10.016, "dip": 0, "dipSunset": 0.21, "dipEarlier": 0.22, "dipEarlierUntil": 2026 }, { "id": 553, "name": "Oued Ellil", "lat": 36.836, "lon": 10.041, "dip": 0, "dipSunset": 0.25, "dipEarlier": 0.25, "dipEarlierUntil": 2026 }, { "id": 556, "name": "Tebourba", "lat": 36.833, "lon": 9.833, "dip": 0, "dipSunset": 0.23, "dipEarlier": 0.23, "dipEarlierUntil": 2026 }, { "id": 488, "name": "Ben Guerdene", "lat": 33.139, "lon": 11.215, "dip": 0, "dipSunset": 0.11, "dipEarlier": 0.11, "dipEarlierUntil": 2026 }, { "id": 489, "name": "Beni Khedach", "lat": 33.246, "lon": 10.204, "dip": 0, "dipSunset": 0.71, "dipEarlier": 0.71, "dipEarlierUntil": 2026 }, { "id": 493, "name": "Djerba Ajim", "lat": 33.725, "lon": 10.749, "dip": 0, "dipSunset": 0.04, "dipEarlier": 0.04, "dipEarlierUntil": 2026 }, { "id": 491, "name": "Djerba El May", "lat": 33.802, "lon": 10.882, "dip": 0, "dipSunset": 0.15, "dipEarlier": 0.15, "dipEarlierUntil": 2026 }, { "id": 494, "name": "Djerba Houmt Souk", "lat": 33.866, "lon": 10.85, "dip": 0, "dipSunset": 0.07, "dipEarlier": 0.07, "dipEarlierUntil": 2026 }, { "id": 492, "name": "Djerba Midoun", "lat": 33.821, "lon": 10.997, "dip": 0, "dipSunset": 0.07, "dipEarlier": 0.07, "dipEarlierUntil": 2026 }, { "id": 496, "name": "Sidi Makhlouf", "lat": 33.506, "lon": 10.479, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.22, "dipEarlierUntil": 2026 }, { "id": 490, "name": "Zarzis", "lat": 33.503, "lon": 11.115, "dip": 0, "dipSunset": 0.05, "dipEarlier": 0.06, "dipEarlierUntil": 2026 }, { "id": 601, "name": "Bekalta", "lat": 35.617, "lon": 11, "dip": 0, "dipSunset": 0.06, "dipEarlier": 0.07, "dipEarlierUntil": 2026 }, { "id": 603, "name": "Benbla", "lat": 35.694, "lon": 10.79, "dip": 0, "dipSunset": 0.16, "dipEarlier": 0.17, "dipEarlierUntil": 2026 }, { "id": 597, "name": "Beni Hassan", "lat": 35.569, "lon": 10.81, "dip": 0, "dipSunset": 0.21, "dipEarlier": 0.21, "dipEarlierUntil": 2026 }, { "id": 595, "name": "Jammel", "lat": 35.628, "lon": 10.759, "dip": 0, "dipSunset": 0.16, "dipEarlier": 0.16, "dipEarlierUntil": 2026 }, { "id": 602, "name": "Ksar Helal", "lat": 35.65, "lon": 10.9, "dip": 0, "dipSunset": 0.16, "dipEarlier": 0.16, "dipEarlierUntil": 2026 }, { "id": 599, "name": "Ksibet Medyouni", "lat": 35.689, "lon": 10.842, "dip": 0, "dipSunset": 0.16, "dipEarlier": 0.17, "dipEarlierUntil": 2026 }, { "id": 598, "name": "Moknine", "lat": 35.632, "lon": 10.901, "dip": 0, "dipSunset": 0.09, "dipEarlier": 0.09, "dipEarlierUntil": 2026 }, { "id": 593, "name": "Ouerdanine", "lat": 35.708, "lon": 10.675, "dip": 0, "dipSunset": 0.24, "dipEarlier": 0.24, "dipEarlierUntil": 2026 }, { "id": 592, "name": "Sahline", "lat": 35.751, "lon": 10.711, "dip": 0, "dipSunset": 0.13, "dipEarlier": 0.13, "dipEarlierUntil": 2026 }, { "id": 600, "name": "Sayada Lamta Bouhjar", "lat": 35.666, "lon": 10.888, "dip": 0, "dipSunset": 0.14, "dipEarlier": 0.14, "dipEarlierUntil": 2026 }, { "id": 594, "name": "Teboulba", "lat": 35.64, "lon": 10.965, "dip": 0, "dipSunset": 0.15, "dipEarlier": 0.15, "dipEarlierUntil": 2026 }, { "id": 596, "name": "Zeramdine", "lat": 35.577, "lon": 10.73, "dip": 0, "dipSunset": 0.27, "dipEarlier": 0.28, "dipEarlierUntil": 2026 }, { "id": 467, "name": "Beni Khalled", "lat": 36.649, "lon": 10.592, "dip": 0, "dipSunset": 0.23, "dipEarlier": 0.23, "dipEarlierUntil": 2026 }, { "id": 460, "name": "Beni Khiar", "lat": 36.467, "lon": 10.782, "dip": 0, "dipSunset": 0.12, "dipEarlier": 0.12, "dipEarlierUntil": 2026 }, { "id": 463, "name": "Bou Argoub", "lat": 36.535, "lon": 10.552, "dip": 0, "dipSunset": 0.27, "dipEarlier": 0.27, "dipEarlierUntil": 2026 }, { "id": 468, "name": "Dar Chaabane Elfehri", "lat": 36.463, "lon": 10.747, "dip": 0, "dipSunset": 0.13, "dipEarlier": 0.13, "dipEarlierUntil": 2026 }, { "id": 466, "name": "El Haouaria", "lat": 37.055, "lon": 11.013, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.23, "dipEarlierUntil": 2026 }, { "id": 457, "name": "El Mida", "lat": 36.725, "lon": 10.855, "dip": 0, "dipSunset": 0.23, "dipEarlier": 0.23, "dipEarlierUntil": 2026 }, { "id": 464, "name": "Grombalia", "lat": 36.6, "lon": 10.5, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.22, "dipEarlierUntil": 2026 }, { "id": 469, "name": "Hammam Ghezaz", "lat": 36.874, "lon": 11.108, "dip": 0, "dipSunset": 0.13, "dipEarlier": 0.14, "dipEarlierUntil": 2026 }, { "id": 461, "name": "Hammamet", "lat": 36.401, "lon": 10.615, "dip": 0, "dipSunset": 0.12, "dipEarlier": 0.13, "dipEarlierUntil": 2026 }, { "id": 455, "name": "Kelibia", "lat": 36.85, "lon": 11.1, "dip": 0, "dipSunset": 0.12, "dipEarlier": 0.12, "dipEarlierUntil": 2026 }, { "id": 459, "name": "Korba", "lat": 36.581, "lon": 10.862, "dip": 0, "dipSunset": 0.1, "dipEarlier": 0.11, "dipEarlierUntil": 2026 }, { "id": 458, "name": "Menzel Bouzelfa", "lat": 36.685, "lon": 10.585, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.22, "dipEarlierUntil": 2026 }, { "id": 456, "name": "Menzel Temime", "lat": 36.784, "lon": 10.986, "dip": 0, "dipSunset": 0.14, "dipEarlier": 0.15, "dipEarlierUntil": 2026 }, { "id": 465, "name": "Slimane", "lat": 36.699, "lon": 10.489, "dip": 0, "dipSunset": 0.1, "dipEarlier": 0.11, "dipEarlierUntil": 2026 }, { "id": 462, "name": "Takelsa", "lat": 36.792, "lon": 10.629, "dip": 0, "dipSunset": 0.32, "dipEarlier": 0.32, "dipEarlierUntil": 2026 }, { "id": 540, "name": "Agareb", "lat": 34.742, "lon": 10.527, "dip": 0, "dipSunset": 0.27, "dipEarlier": 0.28, "dipEarlierUntil": 2026 }, { "id": 538, "name": "Bir Ali Ben Khelifa", "lat": 34.735, "lon": 10.093, "dip": 0, "dipSunset": 0.41, "dipEarlier": 0.42, "dipEarlierUntil": 2026 }, { "id": 545, "name": "El Amra", "lat": 34.983, "lon": 10.898, "dip": 0, "dipSunset": 0.12, "dipEarlier": 0.12, "dipEarlierUntil": 2026 }, { "id": 541, "name": "El Hencha", "lat": 35.121, "lon": 10.742, "dip": 0, "dipSunset": 0.24, "dipEarlier": 0.24, "dipEarlierUntil": 2026 }, { "id": 539, "name": "Ghraiba", "lat": 34.5, "lon": 10.204, "dip": 0, "dipSunset": 0.19, "dipEarlier": 0.2, "dipEarlierUntil": 2026 }, { "id": 536, "name": "Jebiniana", "lat": 35.035, "lon": 10.907, "dip": 0, "dipSunset": 0.18, "dipEarlier": 0.19, "dipEarlierUntil": 2026 }, { "id": 543, "name": "Kerkennah El Attaya", "lat": 34.744, "lon": 11.294, "dip": 0, "dipSunset": 0.04, "dipEarlier": 0.04, "dipEarlierUntil": 2026 }, { "id": 544, "name": "Kerkennah Mellita", "lat": 34.65, "lon": 11.034, "dip": 0, "dipSunset": 0, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 537, "name": "Mahres", "lat": 34.526, "lon": 10.49, "dip": 0, "dipSunset": 0.05, "dipEarlier": 0.06, "dipEarlierUntil": 2026 }, { "id": 542, "name": "Menzel Chaker", "lat": 34.965, "lon": 10.369, "dip": 0, "dipSunset": 0.33, "dipEarlier": 0.33, "dipEarlierUntil": 2026 }, { "id": 548, "name": "Sakiet Eddaier", "lat": 34.793, "lon": 10.806, "dip": 0, "dipSunset": 0.09, "dipEarlier": 0.1, "dipEarlierUntil": 2026 }, { "id": 547, "name": "Sakiet Ezzit", "lat": 34.8, "lon": 10.77, "dip": 0, "dipSunset": 0.13, "dipEarlier": 0.13, "dipEarlierUntil": 2026 }, { "id": 546, "name": "Skhira", "lat": 34.298, "lon": 10.075, "dip": 0, "dipSunset": 0.17, "dipEarlier": 0.18, "dipEarlierUntil": 2026 }, { "id": 549, "name": "Tina", "lat": 34.686, "lon": 10.706, "dip": 0, "dipSunset": 0.1, "dipEarlier": 0.1, "dipEarlierUntil": 2026 }, { "id": 508, "name": "Bir El Hafey", "lat": 34.932, "lon": 9.196, "dip": 0, "dipSunset": 0.66, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 1522, "name": "Hichria", "lat": 34.829, "lon": 9.376, "dip": 0, "dipSunset": 0.61, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 506, "name": "Jelma", "lat": 35.274, "lon": 9.425, "dip": 0, "dipSunset": 0.61, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 505, "name": "Meknassi", "lat": 34.607, "lon": 9.607, "dip": 0, "dipSunset": 0.51, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 510, "name": "Menzel Bouzayane", "lat": 34.572, "lon": 9.425, "dip": 0, "dipSunset": 0.57, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 511, "name": "Mezouna", "lat": 34.581, "lon": 9.843, "dip": 0, "dipSunset": 0.4, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 512, "name": "Ouled Haffouz", "lat": 35.082, "lon": 9.872, "dip": 0, "dipSunset": 0.45, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 504, "name": "Regueb", "lat": 34.859, "lon": 9.787, "dip": 0, "dipSunset": 0.44, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 507, "name": "Sabbalet Ouled Asker", "lat": 35.177, "lon": 9.278, "dip": 0, "dipSunset": 0.64, "dipEarlier": 0, "dipEarlierUntil": 2026 }, { "id": 509, "name": "Sidi Ali Ben Aoun", "lat": 34.853, "lon": 9.145, "dip": 0, "dipSunset": 0.69, "dipEarlier": 0.69, "dipEarlierUntil": 2026 }, { "id": 513, "name": "Souk Jedid", "lat": 34.944, "lon": 9.565, "dip": 0, "dipSunset": 0.58, "dipEarlier": 0.59, "dipEarlierUntil": 2026 }, { "id": 417, "name": "Bargou", "lat": 36.091, "lon": 9.566, "dip": 0, "dipSunset": 0.77, "dipEarlier": 0.77, "dipEarlierUntil": 2026 }, { "id": 420, "name": "Bouarada", "lat": 36.351, "lon": 9.622, "dip": 0, "dipSunset": 0.5, "dipEarlier": 0.51, "dipEarlierUntil": 2026 }, { "id": 419, "name": "El Aroussa", "lat": 36.379, "lon": 9.452, "dip": 0, "dipSunset": 0.43, "dipEarlier": 0.43, "dipEarlierUntil": 2026 }, { "id": 418, "name": "Gaafour", "lat": 36.32, "lon": 9.32, "dip": 0, "dipSunset": 0.53, "dipEarlier": 0.53, "dipEarlierUntil": 2026 }, { "id": 414, "name": "Kesra", "lat": 35.814, "lon": 9.365, "dip": 0, "dipSunset": 1.01, "dipEarlier": 1.02, "dipEarlierUntil": 2026 }, { "id": 421, "name": "Le Krib", "lat": 36.328, "lon": 9.136, "dip": 0, "dipSunset": 0.7, "dipEarlier": 0.71, "dipEarlierUntil": 2026 }, { "id": 415, "name": "Makther", "lat": 35.861, "lon": 9.206, "dip": 0, "dipSunset": 0.95, "dipEarlier": 0.95, "dipEarlierUntil": 2026 }, { "id": 416, "name": "Rouhia", "lat": 35.65, "lon": 9.05, "dip": 0, "dipSunset": 0.8, "dipEarlier": 0.8, "dipEarlierUntil": 2026 }, { "id": 422, "name": "Sidi Bou Rouis", "lat": 36.177, "lon": 9.126, "dip": 0, "dipSunset": 0.65, "dipEarlier": 0.65, "dipEarlierUntil": 2026 }, { "id": 437, "name": "Akouda", "lat": 35.871, "lon": 10.569, "dip": 0, "dipSunset": 0.14, "dipEarlier": 0.15, "dipEarlierUntil": 2026 }, { "id": 433, "name": "Bouficha", "lat": 36.299, "lon": 10.454, "dip": 0, "dipSunset": 0.1, "dipEarlier": 0.1, "dipEarlierUntil": 2026 }, { "id": 434, "name": "Enfida", "lat": 36.135, "lon": 10.381, "dip": 0, "dipSunset": 0.14, "dipEarlier": 0.15, "dipEarlierUntil": 2026 }, { "id": 438, "name": "Hammam Sousse", "lat": 35.858, "lon": 10.594, "dip": 0, "dipSunset": 0.14, "dipEarlier": 0.14, "dipEarlierUntil": 2026 }, { "id": 435, "name": "Hergla", "lat": 36.029, "lon": 10.507, "dip": 0, "dipSunset": 0.13, "dipEarlier": 0.13, "dipEarlierUntil": 2026 }, { "id": 439, "name": "Kalaa Kebira", "lat": 35.867, "lon": 10.533, "dip": 0, "dipSunset": 0.23, "dipEarlier": 0.23, "dipEarlierUntil": 2026 }, { "id": 443, "name": "Kalaa Seghira", "lat": 35.824, "lon": 10.558, "dip": 0, "dipSunset": 0.21, "dipEarlier": 0.21, "dipEarlierUntil": 2026 }, { "id": 442, "name": "Koundar", "lat": 35.932, "lon": 10.3, "dip": 0, "dipSunset": 0.17, "dipEarlier": 0.17, "dipEarlierUntil": 2026 }, { "id": 440, "name": "Msaken", "lat": 35.733, "lon": 10.583, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.22, "dipEarlierUntil": 2026 }, { "id": 436, "name": "Sidi Bouali", "lat": 35.955, "lon": 10.47, "dip": 0, "dipSunset": 0.13, "dipEarlier": 0.14, "dipEarlierUntil": 2026 }, { "id": 441, "name": "Sidi Elheni", "lat": 35.681, "lon": 10.31, "dip": 0, "dipSunset": 0.28, "dipEarlier": 0.28, "dipEarlierUntil": 2026 }, { "id": 474, "name": "Bir Lahmar", "lat": 33.179, "lon": 10.442, "dip": 0, "dipSunset": 0.37, "dipEarlier": 0.37, "dipEarlierUntil": 2026 }, { "id": 1524, "name": "Bni Mhira", "lat": 32.869, "lon": 10.818, "dip": 0, "dipSunset": 0.31, "dipEarlier": 0.32, "dipEarlierUntil": 2026 }, { "id": 475, "name": "Borj El Khadra", "lat": 30.25, "lon": 9.555, "dip": 0, "dipSunset": 0.56, "dipEarlier": 0.56, "dipEarlierUntil": 2026 }, { "id": 470, "name": "Dehiba", "lat": 32.01, "lon": 10.702, "dip": 0, "dipSunset": 0.56, "dipEarlier": 0.57, "dipEarlierUntil": 2026 }, { "id": 476, "name": "El Borma", "lat": 31.69, "lon": 9.211, "dip": 0, "dipSunset": 0.52, "dipEarlier": 0.52, "dipEarlierUntil": 2026 }, { "id": 473, "name": "Ghomrassen", "lat": 33.067, "lon": 10.33, "dip": 0, "dipSunset": 0.53, "dipEarlier": 0.53, "dipEarlierUntil": 2026 }, { "id": 471, "name": "Remada", "lat": 32.316, "lon": 10.4, "dip": 0, "dipSunset": 0.54, "dipEarlier": 0.55, "dipEarlierUntil": 2026 }, { "id": 472, "name": "Smar", "lat": 32.872, "lon": 10.89, "dip": 0, "dipSunset": 0.3, "dipEarlier": 0.31, "dipEarlierUntil": 2026 }, { "id": 478, "name": "Degueche", "lat": 34.016, "lon": 8.273, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.23, "dipEarlierUntil": 2026 }, { "id": 481, "name": "Hammat Al Jarid", "lat": 33.999, "lon": 8.161, "dip": 0, "dipSunset": 0.21, "dipEarlier": 0.22, "dipEarlierUntil": 2026 }, { "id": 479, "name": "Hazoua", "lat": 33.738, "lon": 7.603, "dip": 0, "dipSunset": 0.2, "dipEarlier": 0.2, "dipEarlierUntil": 2026 }, { "id": 477, "name": "Nefta", "lat": 33.877, "lon": 7.884, "dip": 0, "dipSunset": 0.28, "dipEarlier": 0.29, "dipEarlierUntil": 2026 }, { "id": 480, "name": "Tameghza", "lat": 34.385, "lon": 7.939, "dip": 0, "dipSunset": 0.54, "dipEarlier": 0.55, "dipEarlierUntil": 2026 }, { "id": 404, "name": "Bab Bhar", "lat": 36.797, "lon": 10.177, "dip": 0, "dipSunset": 0.09, "dipEarlier": 0.1, "dipEarlierUntil": 2026 }, { "id": 395, "name": "Bab Souika", "lat": 36.809, "lon": 10.166, "dip": 0, "dipSunset": 0.1, "dipEarlier": 0.11, "dipEarlierUntil": 2026 }, { "id": 394, "name": "Bardo", "lat": 36.814, "lon": 10.141, "dip": 0, "dipSunset": 0.17, "dipEarlier": 0.17, "dipEarlierUntil": 2026 }, { "id": 387, "name": "Carthage", "lat": 36.853, "lon": 10.329, "dip": 0, "dipSunset": 0.13, "dipEarlier": 0.13, "dipEarlierUntil": 2026 }, { "id": 389, "name": "Cite El Khadhra", "lat": 36.83, "lon": 10.197, "dip": 0, "dipSunset": 0.08, "dipEarlier": 0.08, "dipEarlierUntil": 2026 }, { "id": 397, "name": "El Hrairia", "lat": 36.79, "lon": 10.107, "dip": 0, "dipSunset": 0.13, "dipEarlier": 0.13, "dipEarlierUntil": 2026 }, { "id": 400, "name": "El Kabaria", "lat": 36.76, "lon": 10.191, "dip": 0, "dipSunset": 0.2, "dipEarlier": 0.2, "dipEarlierUntil": 2026 }, { "id": 390, "name": "El Menzah", "lat": 36.847, "lon": 10.173, "dip": 0, "dipSunset": 0.21, "dipEarlier": 0.21, "dipEarlierUntil": 2026 }, { "id": 399, "name": "El Ouardia", "lat": 36.766, "lon": 10.19, "dip": 0, "dipSunset": 0.24, "dipEarlier": 0.24, "dipEarlierUntil": 2026 }, { "id": 393, "name": "Ettahrir", "lat": 36.823, "lon": 10.133, "dip": 0, "dipSunset": 0.22, "dipEarlier": 0.22, "dipEarlierUntil": 2026 }, { "id": 396, "name": "Ezzouhour", "lat": 36.799, "lon": 10.135, "dip": 0, "dipSunset": 0.12, "dipEarlier": 0.12, "dipEarlierUntil": 2026 }, { "id": 401, "name": "Jebel Jelloud", "lat": 36.767, "lon": 10.209, "dip": 0, "dipSunset": 0.06, "dipEarlier": 0.07, "dipEarlierUntil": 2026 }, { "id": 388, "name": "La Goulette", "lat": 36.818, "lon": 10.305, "dip": 0, "dipSunset": 0.04, "dipEarlier": 0.04, "dipEarlierUntil": 2026 }, { "id": 386, "name": "La Marsa", "lat": 36.876, "lon": 10.325, "dip": 0, "dipSunset": 0.12, "dipEarlier": 0.12, "dipEarlierUntil": 2026 }, { "id": 403, "name": "La Medina", "lat": 36.798, "lon": 10.172, "dip": 0, "dipSunset": 0.14, "dipEarlier": 0.15, "dipEarlierUntil": 2026 }, { "id": 406, "name": "Le Kram", "lat": 36.833, "lon": 10.317, "dip": 0, "dipSunset": 0.04, "dipEarlier": 0.04, "dipEarlierUntil": 2026 }, { "id": 391, "name": "Omrane", "lat": 36.818, "lon": 10.168, "dip": 0, "dipSunset": 0.14, "dipEarlier": 0.15, "dipEarlierUntil": 2026 }, { "id": 392, "name": "Omrane Superieur", "lat": 36.834, "lon": 10.14, "dip": 0, "dipSunset": 0.3, "dipEarlier": 0.3, "dipEarlierUntil": 2026 }, { "id": 402, "name": "Sidi El Bechir", "lat": 36.793, "lon": 10.179, "dip": 0, "dipSunset": 0.1, "dipEarlier": 0.11, "dipEarlierUntil": 2026 }, { "id": 398, "name": "Sidi Hassine", "lat": 36.77, "lon": 10.116, "dip": 0, "dipSunset": 0.1, "dipEarlier": 0.11, "dipEarlierUntil": 2026 }, { "id": 405, "name": "Sijoumi", "lat": 36.785, "lon": 10.165, "dip": 0, "dipSunset": 0.12, "dipEarlier": 0.12, "dipEarlierUntil": 2026 }, { "id": 410, "name": "Bir Mcherga", "lat": 36.517, "lon": 9.957, "dip": 0, "dipSunset": 0.39, "dipEarlier": 0.39, "dipEarlierUntil": 2026 }, { "id": 411, "name": "El Fahs", "lat": 36.377, "lon": 9.91, "dip": 0, "dipSunset": 0.45, "dipEarlier": 0.45, "dipEarlierUntil": 2026 }, { "id": 412, "name": "Nadhour", "lat": 36.12, "lon": 10.094, "dip": 0, "dipSunset": 0.34, "dipEarlier": 0.34, "dipEarlierUntil": 2026 }, { "id": 413, "name": "Saouaf", "lat": 36.227, "lon": 10.17, "dip": 0, "dipSunset": 0.39, "dipEarlier": 0.39, "dipEarlierUntil": 2026 }, { "id": 409, "name": "Zeriba", "lat": 36.353, "lon": 10.206, "dip": 0, "dipSunset": 0.4, "dipEarlier": 0.4, "dipEarlierUntil": 2026 }];
  var tunisiaPlaces_default = data;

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

  // src/authorities/tunisia.ts
  var AUTHORITY = "tunisia";
  var TZ = "Africa/Tunis";
  function buildPlaces() {
    return tunisiaPlaces_default.map((p) => {
      const key = String(p.id);
      return {
        authority: AUTHORITY,
        id: `${AUTHORITY}:${key}`,
        key,
        name: p.name,
        country: "TN",
        lat: p.lat,
        lon: p.lon,
        tz: TZ,
        dipDeg: p.dip,
        dipMaghribDeg: p.dipSunset,
        ...p.dipEarlier !== void 0 && p.dipEarlierUntil !== void 0 ? { dipDegEarlier: p.dipEarlier, dipDegUntil: p.dipEarlierUntil } : {}
      };
    });
  }
  var tunisia = registerAuthority({
    authority: AUTHORITY,
    revision: METHOD_REVISION.tunisia,
    places: buildPlaces(),
    corrections: corrections_default,
    certification: certification_default,
    description: {
      "name": "Tunisia \u2014 Institut National de la M\xE9t\xE9orologie",
      "method": "Meeus\u2019s apparent sun with the Institute\u2019s equation of time (up to three seconds from Meeus\u2019s, a curve of the sun\u2019s mean longitude). Dhuhr seven minutes after the transit and Asr (one shadow length, plain geometry) on the sun of 0 h UT; Fajr and Isha at 18\xB0 and sunset at 0.8333\xB0, the sun at each time\u2019s own moment on the place\u2019s mean-time clock, the horizon lowered by the place\u2019s allowance \u2014 at Fajr and Isha through 2026 only, a plain 18\xB0 from 2027; Maghrib two minutes after sunset; the nearest minute. No sunrise is given: the one here mirrors the sunset and is not checked.",
      "countries": [
        "TN"
      ],
      "parameters": {
        "fajrAngle": 18,
        "ishaAngle": 18,
        "sunsetAltitude": -0.8333,
        "horizon": "lowered by the place\u2019s allowance (its height\u2019s dip, 0.06\xB0 to 0.88\xB0)",
        "dhuhrMinutes": 7,
        "maghribMinutes": 2,
        "asrShadow": 1,
        "asr": "plain geometry on the sun of 0 h UT",
        "rounding": "to the nearest minute",
        "sun": "Meeus, apparent; the day\u2019s (0 h UT) for Dhuhr and Asr, iterated for the others",
        "notPrinted": "sunrise"
      },
      "sources": [
        {
          "title": "Institut National de la M\xE9t\xE9orologie \u2014 Horaires des pri\xE8res",
          "url": "https://www.meteo.tn/fr/heures-prieres"
        }
      ],
      "spec": "docs/methods.md#tunisia"
    }
  });
  var places = tunisia.places;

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
  var import_wifaq = __toESM(require_method());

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

  // src/methods/tunisia.ts
  var RAD2 = Math.PI / 180;
  var DAY_MS = 864e5;
  function tunisiaTwilightDip(place, year) {
    var _a;
    if (place.dipDegEarlier !== void 0 && place.dipDegUntil !== void 0 && year <= place.dipDegUntil) {
      return place.dipDegEarlier;
    }
    return (_a = place.dipDeg) != null ? _a : 0;
  }
  var FAJR = 18;
  var ISHA = 18;
  var HORIZON = 0.8333;
  var EOT_SERIES_SECONDS = [
    0.134,
    -0.095,
    -0.059,
    0.082,
    0.532,
    0.661,
    -0.437,
    -0.13,
    0.468,
    0.7,
    0.272,
    -0.01,
    -0.409
  ];
  var TUNISIA_SUN_FROM = 2027;
  function tunisiaSun(d, year = TUNISIA_SUN_FROM - 1) {
    if (year >= TUNISIA_SUN_FROM) return meeusApparentSun(d, false);
    const sun = meeusApparentSun(d);
    const L = (280.46646 + d / 36525 * 36000.76983) * RAD2;
    let seconds = EOT_SERIES_SECONDS[0];
    for (let k = 1; k <= 6; k++) {
      seconds += EOT_SERIES_SECONDS[2 * k - 1] * Math.cos(k * L) + EOT_SERIES_SECONDS[2 * k] * Math.sin(k * L);
    }
    return { dec: sun.dec, eot: sun.eot + seconds / 60 };
  }
  var ITERATIONS = 3;
  var TUNISIA_DHUHR_MINUTES = 7;
  var TUNISIA_MAGHRIB_MINUTES = 2;
  function tunisiaRawMinutes(latitude, longitude, year, month, day, asrShadow = 1, dipDeg = 0, dipSunsetDeg = dipDeg) {
    const d0 = (Date.UTC(year, month, day) - Date.UTC(2e3, 0, 1)) / DAY_MS - 0.5;
    const sp = Math.sin(latitude * RAD2);
    const cp = Math.cos(latitude * RAD2);
    const sun0 = tunisiaSun(d0, year);
    const ahead = 4 * longitude;
    const noon0 = 720 - 4 * longitude - sun0.eot;
    const event = (altitude, sign, start) => {
      let t = start;
      for (let i = 0; i < ITERATIONS; i++) {
        const { dec, eot } = tunisiaSun(d0 + (t + ahead) / 1440, year);
        const c = (Math.sin(altitude * RAD2) - sp * Math.sin(dec)) / (cp * Math.cos(dec));
        if (!(Math.abs(c) <= 1)) return NaN;
        t = 720 - 4 * longitude - eot + sign * 4 * Math.acos(c) / RAD2;
      }
      return t;
    };
    const asrAltitude = Math.atan(1 / (asrShadow + Math.tan(Math.abs(latitude * RAD2 - sun0.dec))));
    const cAsr = (Math.sin(asrAltitude) - sp * Math.sin(sun0.dec)) / (cp * Math.cos(sun0.dec));
    return {
      fajr: event(-FAJR - dipDeg, -1, noon0 - 400),
      sunrise: event(-HORIZON - dipSunsetDeg, -1, noon0 - 360),
      dhuhr: noon0 + TUNISIA_DHUHR_MINUTES,
      asr: Math.abs(cAsr) <= 1 ? noon0 + 4 * Math.acos(cAsr) / RAD2 : NaN,
      maghrib: event(-HORIZON - dipSunsetDeg, 1, noon0 + 360) + TUNISIA_MAGHRIB_MINUTES,
      isha: event(-ISHA - dipDeg, 1, noon0 + 400)
    };
  }
  function tunisiaTimes(latitude, longitude, year, month, day, asrShadow = 1, dipDeg = 0, dipSunsetDeg = dipDeg) {
    const r = tunisiaRawMinutes(latitude, longitude, year, month, day, asrShadow, dipDeg, dipSunsetDeg);
    const all = [r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha];
    if (!all.every(Number.isFinite)) return null;
    const start = Date.UTC(year, month, day);
    const at = (m) => new Date(start + Math.floor(m + 0.5) * 6e4);
    return { fajr: at(r.fajr), sunrise: at(r.sunrise), dhuhr: at(r.dhuhr), asr: at(r.asr), maghrib: at(r.maghrib), isha: at(r.isha) };
  }

  // src/core/compute.ts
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
        const t = place.authority === "mjc" ? (0, import_mjc.mjcTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "srilanka" ? (0, import_srilanka.srilankaTimes)(place.lat, place.lon, year, month, day, (_a = place.prayerMinutes) != null ? _a : [0, 0, 0, 0, 0, 0, 0], shadow) : place.authority === "oman" ? (0, import_oman.omanTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "maldives" ? (0, import_maldives.maldivesTimes)(place.lat, place.lon, year, month, day, (_b = place.prayerMinutes) != null ? _b : [0, 0, 0, 0, 0, 0], shadow) : place.authority === "norway" ? (0, import_norway.norwayTimes)(place.lat, place.lon, year, month, day) : place.authority === "saudi" ? (0, import_saudi.saudiTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tunisia" ? tunisiaTimes(place.lat, place.lon, year, month, day, shadow, tunisiaTwilightDip(place, year), place.dipMaghribDeg) : place.authority === "morocco" ? (0, import_morocco2.moroccoTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg) : place.authority === "algeria" ? (0, import_algeria.algeriaTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kazakhstan" ? (0, import_kazakhstan.kazakhstanTimes)(place.lat, place.lon, year, month, day) : place.authority === "egypt" ? (0, import_egypt.egyptTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "brunei" ? (0, import_brunei.bruneiTimes)(place.lon, year, month, day, shadow) : place.authority === "qatar" ? (0, import_qatar.qatarTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kuwait" ? (0, import_kuwait.kuwaitTimes)(place.lon, year, month, day, shadow) : place.authority === "jordan" ? (0, import_jordan.jordanTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "tatarstan" ? (0, import_tatarstan.tatarstanTimes)(place.lat, place.lon, year, month, day, place.dipDeg) : place.authority === "cdum" ? (0, import_cdum.cdumTimes)(place.lat, place.lon, year, month, day) : place.authority === "albania" ? (0, import_albania.albaniaTimes)(place.lon, year, month, day, shadow) : place.authority === "bulgaria" ? (0, import_bulgaria.bulgariaTimes)(place.lon, year, month, day, shadow) : place.authority === "banuri" ? (0, import_banuri.banuriTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "wifaq" ? (0, import_wifaq.wifaqTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tehran" ? (0, import_tehran.tehranTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "uae" ? (0, import_uae.uaeTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "turkiyetakvimi" ? (0, import_turkiyeTakvimi.takvimTimes)(place.lat, place.lon, year, month, day, place.temkin, shadow) : (0, import_indonesia.kemenagTimes)(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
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
  var pack_entry_default = makePack("tunisia", places);
  return __toCommonJS(pack_entry_exports);
})();
