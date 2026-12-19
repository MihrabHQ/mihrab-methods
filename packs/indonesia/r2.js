/* mihrab-methods — method pack: indonesia, revision 2. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */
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

  // src/data/generated/kemenagPlaces.ts
  var data = [{ "id": 1, "name": "KAB. ACEH BARAT", "nameEn": "KAB. ACEH BARAT (Aceh)", "lat": 4.4423, "lon": 96.193, "heightM": 42 }, { "id": 2, "name": "KAB. ACEH BARAT DAYA", "nameEn": "KAB. ACEH BARAT DAYA (Aceh)", "lat": 3.8336, "lon": 96.8516, "heightM": 629 }, { "id": 3, "name": "KAB. ACEH BESAR", "nameEn": "KAB. ACEH BESAR (Aceh)", "lat": 5.3542, "lon": 95.4962, "heightM": 54 }, { "id": 4, "name": "KAB. ACEH JAYA", "nameEn": "KAB. ACEH JAYA (Aceh)", "lat": 4.8115, "lon": 95.7002, "heightM": 326 }, { "id": 5, "name": "KAB. ACEH SELATAN", "nameEn": "KAB. ACEH SELATAN (Aceh)", "lat": 3.068, "lon": 97.4688, "heightM": 543 }, { "id": 6, "name": "KAB. ACEH SINGKIL", "nameEn": "KAB. ACEH SINGKIL (Aceh)", "lat": 2.3759, "lon": 97.9244, "heightM": 22 }, { "id": 7, "name": "KAB. ACEH TAMIANG", "nameEn": "KAB. ACEH TAMIANG (Aceh)", "lat": 4.2123, "lon": 97.9147, "heightM": 48 }, { "id": 8, "name": "KAB. ACEH TENGAH", "nameEn": "KAB. ACEH TENGAH (Aceh)", "lat": 4.5643, "lon": 96.9619, "heightM": 1682, "horizonMin": 4.5 }, { "id": 9, "name": "KAB. ACEH TENGGARA", "nameEn": "KAB. ACEH TENGGARA (Aceh)", "lat": 3.3389, "lon": 97.7456, "heightM": 1323 }, { "id": 10, "name": "KAB. ACEH TIMUR", "nameEn": "KAB. ACEH TIMUR (Aceh)", "lat": 4.7017, "lon": 97.645, "heightM": 229 }, { "id": 11, "name": "KAB. ACEH UTARA", "nameEn": "KAB. ACEH UTARA (Aceh)", "lat": 4.9912, "lon": 97.1587, "heightM": 49 }, { "id": 12, "name": "KAB. BENER MERIAH", "nameEn": "KAB. BENER MERIAH (Aceh)", "lat": 4.7739, "lon": 96.978, "heightM": 1400, "horizonMin": 4.5 }, { "id": 13, "name": "KAB. BIREUEN", "nameEn": "KAB. BIREUEN (Aceh)", "lat": 5.0827, "lon": 96.5921, "heightM": 257 }, { "id": 14, "name": "KAB. GAYO LUES", "nameEn": "KAB. GAYO LUES (Aceh)", "lat": 3.9776, "lon": 97.3321, "heightM": 981, "horizonMin": 4.5 }, { "id": 15, "name": "KAB. NAGAN RAYA", "nameEn": "KAB. NAGAN RAYA (Aceh)", "lat": 4.1812, "lon": 96.5258, "heightM": 173 }, { "id": 16, "name": "KAB. PIDIE", "nameEn": "KAB. PIDIE (Aceh)", "lat": 5.1143, "lon": 95.9413, "heightM": 479 }, { "id": 17, "name": "KAB. PIDIE JAYA", "nameEn": "KAB. PIDIE JAYA (Aceh)", "lat": 5.1048, "lon": 96.2117, "heightM": 294 }, { "id": 18, "name": "KAB. SIMEULUE", "nameEn": "KAB. SIMEULUE (Aceh)", "lat": 2.629, "lon": 96.0221, "heightM": 202 }, { "id": 19, "name": "KOTA BANDA ACEH", "nameEn": "KOTA BANDA ACEH (Aceh)", "lat": 5.5528, "lon": 95.3193, "heightM": 10 }, { "id": 20, "name": "KOTA LANGSA", "nameEn": "KOTA LANGSA (Aceh)", "lat": 4.4731, "lon": 97.9682, "heightM": 9 }, { "id": 21, "name": "KOTA LHOKSEUMAWE", "nameEn": "KOTA LHOKSEUMAWE (Aceh)", "lat": 5.179, "lon": 97.1481, "heightM": 5 }, { "id": 22, "name": "KOTA SABANG", "nameEn": "KOTA SABANG (Aceh)", "lat": 5.8927, "lon": 95.3226, "heightM": 39 }, { "id": 23, "name": "KOTA SUBULUSSALAM", "nameEn": "KOTA SUBULUSSALAM (Aceh)", "lat": 2.6403, "lon": 98.0052, "heightM": 83 }, { "id": 24, "name": "KAB. ASAHAN", "nameEn": "KAB. ASAHAN (Sumatera Utara)", "lat": 2.8518, "lon": 99.6233, "heightM": 42 }, { "id": 25, "name": "KAB. BATU BARA", "nameEn": "KAB. BATU BARA (Sumatera Utara)", "lat": 3.2241, "lon": 99.5036, "heightM": 9 }, { "id": 26, "name": "KAB. DAIRI", "nameEn": "KAB. DAIRI (Sumatera Utara)", "lat": 2.829, "lon": 98.3123, "heightM": 732, "horizonMin": 4.5 }, { "id": 27, "name": "KAB. DELI SERDANG", "nameEn": "KAB. DELI SERDANG (Sumatera Utara)", "lat": 3.4745, "lon": 98.7159, "heightM": 77 }, { "id": 28, "name": "KAB. HUMBANG HASUNDUTAN", "nameEn": "KAB. HUMBANG HASUNDUTAN (Sumatera Utara)", "lat": 2.2681, "lon": 98.7681, "heightM": 1443, "horizonMin": 4.5 }, { "id": 29, "name": "KAB. KARO", "nameEn": "KAB. KARO (Sumatera Utara)", "lat": 3.0804, "lon": 98.3328, "heightM": 806, "horizonMin": 4.5 }, { "id": 30, "name": "KAB. LABUHANBATU", "nameEn": "KAB. LABUHANBATU (Sumatera Utara)", "lat": 2.4259, "lon": 99.7678, "heightM": 8 }, { "id": 31, "name": "KAB. LABUHANBATU SELATAN", "nameEn": "KAB. LABUHANBATU SELATAN (Sumatera Utara)", "lat": 1.8933, "lon": 100.0921, "heightM": 21 }, { "id": 32, "name": "KAB. LABUHANBATU UTARA", "nameEn": "KAB. LABUHANBATU UTARA (Sumatera Utara)", "lat": 2.5686, "lon": 99.6427, "heightM": 8 }, { "id": 33, "name": "KAB. LANGKAT", "nameEn": "KAB. LANGKAT (Sumatera Utara)", "lat": 3.7617, "lon": 98.1769, "heightM": 97 }, { "id": 34, "name": "KAB. MANDAILING NATAL", "nameEn": "KAB. MANDAILING NATAL (Sumatera Utara)", "lat": 0.7537, "lon": 99.2164, "heightM": 638 }, { "id": 35, "name": "KAB. NIAS", "nameEn": "KAB. NIAS (Sumatera Utara)", "lat": 1.2299, "lon": 97.652, "heightM": 15 }, { "id": 36, "name": "KAB. NIAS BARAT", "nameEn": "KAB. NIAS BARAT (Sumatera Utara)", "lat": 0.8965, "lon": 97.3433, "heightM": 0 }, { "id": 37, "name": "KAB. NIAS SELATAN", "nameEn": "KAB. NIAS SELATAN (Sumatera Utara)", "lat": 0.0681, "lon": 97.7622, "heightM": 0 }, { "id": 38, "name": "KAB. NIAS UTARA", "nameEn": "KAB. NIAS UTARA (Sumatera Utara)", "lat": 1.3748, "lon": 97.1446, "heightM": 56 }, { "id": 39, "name": "KAB. PADANG LAWAS", "nameEn": "KAB. PADANG LAWAS (Sumatera Utara)", "lat": 1.6292, "lon": 99.6926, "heightM": 143 }, { "id": 40, "name": "KAB. PADANG LAWAS UTARA", "nameEn": "KAB. PADANG LAWAS UTARA (Sumatera Utara)", "lat": 1.5073, "lon": 99.6244, "heightM": 143 }, { "id": 41, "name": "KAB. PAKPAK BHARAT", "nameEn": "KAB. PAKPAK BHARAT (Sumatera Utara)", "lat": 2.5396, "lon": 98.3205, "heightM": 1008, "horizonMin": 4.5 }, { "id": 42, "name": "KAB. SAMOSIR", "nameEn": "KAB. SAMOSIR (Sumatera Utara)", "lat": 2.5936, "lon": 98.8011, "heightM": 1519, "horizonMin": 4.5 }, { "id": 43, "name": "KAB. SERDANG BEDAGAI", "nameEn": "KAB. SERDANG BEDAGAI (Sumatera Utara)", "lat": 3.3486, "lon": 99.0001, "heightM": 57 }, { "id": 44, "name": "KAB. SIMALUNGUN", "nameEn": "KAB. SIMALUNGUN (Sumatera Utara)", "lat": 2.9507, "lon": 98.7843, "heightM": 1083, "horizonMin": 4.5 }, { "id": 45, "name": "KAB. TAPANULI SELATAN", "nameEn": "KAB. TAPANULI SELATAN (Sumatera Utara)", "lat": 1.5506, "lon": 99.2104, "heightM": 903 }, { "id": 46, "name": "KAB. TAPANULI TENGAH", "nameEn": "KAB. TAPANULI TENGAH (Sumatera Utara)", "lat": 1.8241, "lon": 98.7768, "heightM": 0 }, { "id": 47, "name": "KAB. TAPANULI UTARA", "nameEn": "KAB. TAPANULI UTARA (Sumatera Utara)", "lat": 1.9983, "lon": 99.0605, "heightM": 1400, "horizonMin": 4.5 }, { "id": 48, "name": "KAB. TOBA SAMOSIR", "nameEn": "KAB. TOBA SAMOSIR (Sumatera Utara)", "lat": 2.33, "lon": 99.07, "heightM": 936, "horizonMin": 4.5 }, { "id": 49, "name": "KOTA BINJAI", "nameEn": "KOTA BINJAI (Sumatera Utara)", "lat": 3.6064, "lon": 98.49, "heightM": 35 }, { "id": 50, "name": "KOTA GUNUNGSITOLI", "nameEn": "KOTA GUNUNGSITOLI (Sumatera Utara)", "lat": 1.2896, "lon": 97.6131, "heightM": 15 }, { "id": 51, "name": "KOTA MEDAN", "nameEn": "KOTA MEDAN (Sumatera Utara)", "lat": 3.5895, "lon": 98.6742, "heightM": 28 }, { "id": 52, "name": "KOTA PADANGSIDEMPUAN", "nameEn": "KOTA PADANGSIDEMPUAN (Sumatera Utara)", "lat": 1.3354, "lon": 99.3032, "heightM": 275 }, { "id": 53, "name": "KOTA PEMATANGSIANTAR", "nameEn": "KOTA PEMATANGSIANTAR (Sumatera Utara)", "lat": 2.9589, "lon": 99.0654, "heightM": 394 }, { "id": 54, "name": "KOTA SIBOLGA", "nameEn": "KOTA SIBOLGA (Sumatera Utara)", "lat": 1.7341, "lon": 98.7897, "heightM": 8 }, { "id": 55, "name": "KOTA TANJUNGBALAI", "nameEn": "KOTA TANJUNGBALAI (Sumatera Utara)", "lat": 2.9703, "lon": 99.8021, "heightM": 2 }, { "id": 56, "name": "KOTA TEBING TINGGI", "nameEn": "KOTA TEBING TINGGI (Sumatera Utara)", "lat": 3.3274, "lon": 99.1623, "heightM": 25 }, { "id": 57, "name": "KAB. AGAM", "nameEn": "KAB. AGAM (Sumatera Barat)", "lat": -0.2547, "lon": 100.17, "heightM": 463 }, { "id": 58, "name": "KAB. DHARMASRAYA", "nameEn": "KAB. DHARMASRAYA (Sumatera Barat)", "lat": -1.2586, "lon": 101.5799, "heightM": 154 }, { "id": 59, "name": "KAB. KEPULAUAN MENTAWAI", "nameEn": "KAB. KEPULAUAN MENTAWAI (Sumatera Barat)", "lat": -1.3588, "lon": 99.645, "heightM": 186 }, { "id": 60, "name": "KAB. LIMA PULUH KOTA", "nameEn": "KAB. LIMA PULUH KOTA (Sumatera Barat)", "lat": 0.0279, "lon": 100.5913, "heightM": 1018 }, { "id": 61, "name": "KAB. PADANG PARIAMAN", "nameEn": "KAB. PADANG PARIAMAN (Sumatera Barat)", "lat": -0.5691, "lon": 100.277, "heightM": 92 }, { "id": 62, "name": "KAB. PASAMAN", "nameEn": "KAB. PASAMAN (Sumatera Barat)", "lat": 0.3974, "lon": 100.025, "heightM": 501 }, { "id": 63, "name": "KAB. PASAMAN BARAT", "nameEn": "KAB. PASAMAN BARAT (Sumatera Barat)", "lat": 0.1875, "lon": 99.6935, "heightM": 11 }, { "id": 64, "name": "KAB. PESISIR SELATAN", "nameEn": "KAB. PESISIR SELATAN (Sumatera Barat)", "lat": -1.7186, "lon": 100.927, "heightM": 592 }, { "id": 65, "name": "KAB. SIJUNJUNG", "nameEn": "KAB. SIJUNJUNG (Sumatera Barat)", "lat": -0.6513, "lon": 101.0708, "heightM": 726 }, { "id": 66, "name": "KAB. SOLOK", "nameEn": "KAB. SOLOK (Sumatera Barat)", "lat": -0.931, "lon": 100.8043, "heightM": 1055, "horizonMin": 4.5 }, { "id": 67, "name": "KAB. SOLOK SELATAN", "nameEn": "KAB. SOLOK SELATAN (Sumatera Barat)", "lat": -1.5573, "lon": 101.2395, "heightM": 567, "horizonMin": 4.5 }, { "id": 68, "name": "KAB. TANAH DATAR", "nameEn": "KAB. TANAH DATAR (Sumatera Barat)", "lat": -0.469, "lon": 100.6362, "heightM": 357 }, { "id": 69, "name": "KOTA BUKITTINGGI", "nameEn": "KOTA BUKITTINGGI (Sumatera Barat)", "lat": -0.3052, "lon": 100.3695, "heightM": 936, "horizonMin": 4.5 }, { "id": 70, "name": "KOTA PADANG", "nameEn": "KOTA PADANG (Sumatera Barat)", "lat": -0.9248, "lon": 100.3633, "heightM": 8 }, { "id": 71, "name": "KOTA PADANGPANJANG", "nameEn": "KOTA PADANGPANJANG (Sumatera Barat)", "lat": -0.4641, "lon": 100.4024, "heightM": 785, "horizonMin": 4.5 }, { "id": 72, "name": "KOTA PARIAMAN", "nameEn": "KOTA PARIAMAN (Sumatera Barat)", "lat": -0.6264, "lon": 100.1178, "heightM": 5 }, { "id": 73, "name": "KOTA PAYAKUMBUH", "nameEn": "KOTA PAYAKUMBUH (Sumatera Barat)", "lat": -0.2243, "lon": 100.6319, "heightM": 516 }, { "id": 74, "name": "KOTA SAWAHLUNTO", "nameEn": "KOTA SAWAHLUNTO (Sumatera Barat)", "lat": -0.6818, "lon": 100.7786, "heightM": 250 }, { "id": 75, "name": "KOTA SOLOK", "nameEn": "KOTA SOLOK (Sumatera Barat)", "lat": -0.7991, "lon": 100.653, "heightM": 387 }, { "id": 76, "name": "KAB. BENGKALIS", "nameEn": "KAB. BENGKALIS (Riau)", "lat": 1.7697, "lon": 101.9124, "heightM": 0 }, { "id": 77, "name": "KAB. INDRAGIRI HILIR", "nameEn": "KAB. INDRAGIRI HILIR (Riau)", "lat": -0.2709, "lon": 103.3321, "heightM": 4 }, { "id": 78, "name": "KAB. INDRAGIRI HULU", "nameEn": "KAB. INDRAGIRI HULU (Riau)", "lat": -0.4979, "lon": 102.3008, "heightM": 22 }, { "id": 79, "name": "KAB. KAMPAR", "nameEn": "KAB. KAMPAR (Riau)", "lat": 0.32, "lon": 101.0617, "heightM": 63 }, { "id": 80, "name": "KAB. KEPULAUAN MERANTI", "nameEn": "KAB. KEPULAUAN MERANTI (Riau)", "lat": 1.0613, "lon": 102.7019, "heightM": 7 }, { "id": 81, "name": "KAB. KUANTAN SINGINGI", "nameEn": "KAB. KUANTAN SINGINGI (Riau)", "lat": -0.4938, "lon": 101.4897, "heightM": 147 }, { "id": 82, "name": "KAB. PELALAWAN", "nameEn": "KAB. PELALAWAN (Riau)", "lat": 0.2384, "lon": 101.7619, "heightM": 30 }, { "id": 83, "name": "KAB. ROKAN HILIR", "nameEn": "KAB. ROKAN HILIR (Riau)", "lat": 2.2243, "lon": 100.6968, "heightM": 0 }, { "id": 84, "name": "KAB. ROKAN HULU", "nameEn": "KAB. ROKAN HULU (Riau)", "lat": 0.9043, "lon": 100.4574, "heightM": 57 }, { "id": 85, "name": "KAB. SIAK", "nameEn": "KAB. SIAK (Riau)", "lat": 0.8275, "lon": 101.8462, "heightM": 33 }, { "id": 86, "name": "KOTA DUMAI", "nameEn": "KOTA DUMAI (Riau)", "lat": 1.6632, "lon": 101.447, "heightM": 0 }, { "id": 87, "name": "KOTA PEKANBARU", "nameEn": "KOTA PEKANBARU (Riau)", "lat": 0.5262, "lon": 101.4516, "heightM": 21 }, { "id": 88, "name": "KAB. BINTAN", "nameEn": "KAB. BINTAN (Kepulauan Riau)", "lat": 1.0197, "lon": 104.5698, "heightM": 22 }, { "id": 89, "name": "KAB. KARIMUN", "nameEn": "KAB. KARIMUN (Kepulauan Riau)", "lat": 0.7654, "lon": 103.4287, "heightM": 25 }, { "id": 90, "name": "KAB. KEPULAUAN ANAMBAS", "nameEn": "KAB. KEPULAUAN ANAMBAS (Kepulauan Riau)", "lat": 2.9389, "lon": 106.2603, "heightM": 229 }, { "id": 91, "name": "KAB. LINGGA", "nameEn": "KAB. LINGGA (Kepulauan Riau)", "lat": -0.5095, "lon": 104.4142, "heightM": 47 }, { "id": 92, "name": "KAB. NATUNA", "nameEn": "KAB. NATUNA (Kepulauan Riau)", "lat": 3.9305, "lon": 108.1902, "heightM": 35 }, { "id": 93, "name": "KOTA BATAM", "nameEn": "KOTA BATAM (Kepulauan Riau)", "lat": 1.1031, "lon": 104.0384, "heightM": 12 }, { "id": 94, "name": "KOTA TANJUNG PINANG", "nameEn": "KOTA TANJUNG PINANG (Kepulauan Riau)", "lat": 0.9237, "lon": 104.4461, "heightM": 28 }, { "id": 95, "name": "PULAU TAMBELAN KAB. BINTAN", "nameEn": "PULAU TAMBELAN KAB. BINTAN (Kepulauan Riau)", "lat": 0.9869, "lon": 107.5803, "heightM": 47 }, { "id": 96, "name": "PEKAJANG KAB. LINGGA", "nameEn": "PEKAJANG KAB. LINGGA (Kepulauan Riau)", "lat": 0.8005, "lon": 105.2653, "heightM": 0 }, { "id": 97, "name": "PULAU SERASAN KAB. NATUNA", "nameEn": "PULAU SERASAN KAB. NATUNA (Kepulauan Riau)", "lat": 2.5207, "lon": 109.0696, "heightM": 3 }, { "id": 98, "name": "PULAU MIDAI KAB. NATUNA", "nameEn": "PULAU MIDAI KAB. NATUNA (Kepulauan Riau)", "lat": 2.996, "lon": 107.7796, "heightM": 106 }, { "id": 99, "name": "PULAU LAUT KAB. NATUNA", "nameEn": "PULAU LAUT KAB. NATUNA (Kepulauan Riau)", "lat": 4.7221, "lon": 107.9797, "heightM": 48 }, { "id": 100, "name": "KAB. BATANGHARI", "nameEn": "KAB. BATANGHARI (Jambi)", "lat": -1.7126, "lon": 103.2614, "heightM": 22 }, { "id": 101, "name": "KAB. BUNGO", "nameEn": "KAB. BUNGO (Jambi)", "lat": -1.5161, "lon": 101.9848, "heightM": 106 }, { "id": 102, "name": "KAB. KERINCI", "nameEn": "KAB. KERINCI (Jambi)", "lat": -2.0633, "lon": 101.6001, "heightM": 1484, "horizonMin": 4.5 }, { "id": 103, "name": "KAB. MERANGIN", "nameEn": "KAB. MERANGIN (Jambi)", "lat": -2.2084, "lon": 102.1171, "heightM": 192 }, { "id": 104, "name": "KAB. MUARO JAMBI", "nameEn": "KAB. MUARO JAMBI (Jambi)", "lat": -1.707, "lon": 103.7875, "heightM": 18 }, { "id": 105, "name": "KAB. SAROLANGUN", "nameEn": "KAB. SAROLANGUN (Jambi)", "lat": -2.3312, "lon": 102.6248, "heightM": 59 }, { "id": 106, "name": "KAB. TANJUNG JABUNG BARAT", "nameEn": "KAB. TANJUNG JABUNG BARAT (Jambi)", "lat": -1.0491, "lon": 103.1097, "heightM": 33 }, { "id": 107, "name": "KAB. TANJUNG JABUNG TIMUR", "nameEn": "KAB. TANJUNG JABUNG TIMUR (Jambi)", "lat": -1.2097, "lon": 104.2199, "heightM": 27 }, { "id": 108, "name": "KAB. TEBO", "nameEn": "KAB. TEBO (Jambi)", "lat": -1.3878, "lon": 102.4174, "heightM": 44 }, { "id": 109, "name": "KOTA JAMBI", "nameEn": "KOTA JAMBI (Jambi)", "lat": -1.6297, "lon": 103.6078, "heightM": 15 }, { "id": 110, "name": "KOTA SUNGAI PENUH", "nameEn": "KOTA SUNGAI PENUH (Jambi)", "lat": -2.0707, "lon": 101.3961, "heightM": 855, "horizonMin": 4.5 }, { "id": 111, "name": "KAB. BENGKULU SELATAN", "nameEn": "KAB. BENGKULU SELATAN (Bengkulu)", "lat": -4.359, "lon": 103.002, "heightM": 181 }, { "id": 112, "name": "KAB. BENGKULU TENGAH", "nameEn": "KAB. BENGKULU TENGAH (Bengkulu)", "lat": -3.6712, "lon": 102.3876, "heightM": 42 }, { "id": 113, "name": "KAB. BENGKULU UTARA", "nameEn": "KAB. BENGKULU UTARA (Bengkulu)", "lat": -3.1891, "lon": 101.8576, "heightM": 36 }, { "id": 114, "name": "KAB. KAUR", "nameEn": "KAB. KAUR (Bengkulu)", "lat": -4.5905, "lon": 103.3653, "heightM": 340 }, { "id": 115, "name": "KAB. KEPAHIANG", "nameEn": "KAB. KEPAHIANG (Bengkulu)", "lat": -3.6479, "lon": 102.6661, "heightM": 632, "horizonMin": 4.5 }, { "id": 116, "name": "KAB. LEBONG", "nameEn": "KAB. LEBONG (Bengkulu)", "lat": -3.0534, "lon": 102.209, "heightM": 806 }, { "id": 117, "name": "KAB. MUKOMUKO", "nameEn": "KAB. MUKOMUKO (Bengkulu)", "lat": -2.7084, "lon": 101.0548, "heightM": 356 }, { "id": 118, "name": "KAB. REJANG LEBONG", "nameEn": "KAB. REJANG LEBONG (Bengkulu)", "lat": -3.4389, "lon": 102.6985, "heightM": 818, "horizonMin": 4.5 }, { "id": 119, "name": "KAB. SELUMA", "nameEn": "KAB. SELUMA (Bengkulu)", "lat": -4.0768, "lon": 102.6718, "heightM": 166 }, { "id": 120, "name": "KOTA BENGKULU", "nameEn": "KOTA BENGKULU (Bengkulu)", "lat": -3.7923, "lon": 102.2624, "heightM": 19 }, { "id": 121, "name": "KAB. BANYUASIN", "nameEn": "KAB. BANYUASIN (Sumatera Selatan)", "lat": -2.3939, "lon": 104.7548, "heightM": 0 }, { "id": 122, "name": "KAB. EMPAT LAWANG", "nameEn": "KAB. EMPAT LAWANG (Sumatera Selatan)", "lat": -3.7155, "lon": 102.9325, "heightM": 440 }, { "id": 123, "name": "KAB. LAHAT", "nameEn": "KAB. LAHAT (Sumatera Selatan)", "lat": -3.7854, "lon": 103.5392, "heightM": 114 }, { "id": 124, "name": "KAB. MUARA ENIM", "nameEn": "KAB. MUARA ENIM (Sumatera Selatan)", "lat": -3.8467, "lon": 103.9616, "heightM": 134 }, { "id": 125, "name": "KAB. MUSI BANYUASIN", "nameEn": "KAB. MUSI BANYUASIN (Sumatera Selatan)", "lat": -2.4909, "lon": 103.7048, "heightM": 60 }, { "id": 126, "name": "KAB. MUSI RAWAS", "nameEn": "KAB. MUSI RAWAS (Sumatera Selatan)", "lat": -3.1758, "lon": 103.25, "heightM": 49 }, { "id": 127, "name": "KAB. MUSI RAWAS UTARA", "nameEn": "KAB. MUSI RAWAS UTARA (Sumatera Selatan)", "lat": -2.7129, "lon": 102.7456, "heightM": 87 }, { "id": 128, "name": "KAB. OGAN ILIR", "nameEn": "KAB. OGAN ILIR (Sumatera Selatan)", "lat": -3.4077, "lon": 104.6508, "heightM": 25 }, { "id": 129, "name": "KAB. OGAN KOMERING ILIR", "nameEn": "KAB. OGAN KOMERING ILIR (Sumatera Selatan)", "lat": -3.3289, "lon": 104.8998, "heightM": 3 }, { "id": 130, "name": "KAB. OGAN KOMERING ULU", "nameEn": "KAB. OGAN KOMERING ULU (Sumatera Selatan)", "lat": -4.1101, "lon": 104.0083, "heightM": 86 }, { "id": 131, "name": "KAB. OGAN KOMERING ULU SELATAN", "nameEn": "KAB. OGAN KOMERING ULU SELATAN (Sumatera Selatan)", "lat": -4.5702, "lon": 103.925, "heightM": 206 }, { "id": 132, "name": "KAB. OGAN KOMERING ULU TIMUR", "nameEn": "KAB. OGAN KOMERING ULU TIMUR (Sumatera Selatan)", "lat": -4.116, "lon": 104.5585, "heightM": 76 }, { "id": 133, "name": "KAB. PENUKAL ABAB LEMATANG ILIR", "nameEn": "KAB. PENUKAL ABAB LEMATANG ILIR (Sumatera Selatan)", "lat": -3.214, "lon": 104.0077, "heightM": 38 }, { "id": 134, "name": "KOTA LUBUKLINGGAU", "nameEn": "KOTA LUBUKLINGGAU (Sumatera Selatan)", "lat": -3.2917, "lon": 102.8702, "heightM": 134 }, { "id": 135, "name": "KOTA PAGAR ALAM", "nameEn": "KOTA PAGAR ALAM (Sumatera Selatan)", "lat": -4.0212, "lon": 103.2517, "heightM": 712, "horizonMin": 4.5 }, { "id": 136, "name": "KOTA PALEMBANG", "nameEn": "KOTA PALEMBANG (Sumatera Selatan)", "lat": -2.9888, "lon": 104.7569, "heightM": 6 }, { "id": 137, "name": "KOTA PRABUMULIH", "nameEn": "KOTA PRABUMULIH (Sumatera Selatan)", "lat": -3.4383, "lon": 104.231, "heightM": 50 }, { "id": 138, "name": "KAB. BANGKA", "nameEn": "KAB. BANGKA (Kepulauan Bangka Belitung)", "lat": -1.9251, "lon": 105.9365, "heightM": 22 }, { "id": 139, "name": "KAB. BANGKA BARAT", "nameEn": "KAB. BANGKA BARAT (Kepulauan Bangka Belitung)", "lat": -1.8412, "lon": 105.5519, "heightM": 37 }, { "id": 140, "name": "KAB. BANGKA SELATAN", "nameEn": "KAB. BANGKA SELATAN (Kepulauan Bangka Belitung)", "lat": -2.7769, "lon": 106.294, "heightM": 15 }, { "id": 141, "name": "KAB. BANGKA TENGAH", "nameEn": "KAB. BANGKA TENGAH (Kepulauan Bangka Belitung)", "lat": -2.4305, "lon": 106.1002, "heightM": 24 }, { "id": 142, "name": "KAB. BELITUNG", "nameEn": "KAB. BELITUNG (Kepulauan Bangka Belitung)", "lat": -2.8843, "lon": 107.6632, "heightM": 20 }, { "id": 143, "name": "KAB. BELITUNG TIMUR", "nameEn": "KAB. BELITUNG TIMUR (Kepulauan Bangka Belitung)", "lat": -2.9165, "lon": 108.0037, "heightM": 32 }, { "id": 144, "name": "KOTA PANGKAL PINANG", "nameEn": "KOTA PANGKAL PINANG (Kepulauan Bangka Belitung)", "lat": -2.1207, "lon": 106.1135, "heightM": 11 }, { "id": 145, "name": "KAB. LAMPUNG TENGAH", "nameEn": "KAB. LAMPUNG TENGAH (Lampung)", "lat": -4.8728, "lon": 105.326, "heightM": 17 }, { "id": 146, "name": "KAB. LAMPUNG UTARA", "nameEn": "KAB. LAMPUNG UTARA (Lampung)", "lat": -4.8086, "lon": 104.8629, "heightM": 37 }, { "id": 147, "name": "KAB. LAMPUNG SELATAN", "nameEn": "KAB. LAMPUNG SELATAN (Lampung)", "lat": -5.5415, "lon": 105.511, "heightM": 56 }, { "id": 148, "name": "KAB. LAMPUNG BARAT", "nameEn": "KAB. LAMPUNG BARAT (Lampung)", "lat": -5.1117, "lon": 104.3058, "heightM": 1437, "horizonMin": 4.5 }, { "id": 149, "name": "KAB. LAMPUNG TIMUR", "nameEn": "KAB. LAMPUNG TIMUR (Lampung)", "lat": -5.1197, "lon": 105.5952, "heightM": 49 }, { "id": 150, "name": "KAB. MESUJI", "nameEn": "KAB. MESUJI (Lampung)", "lat": -3.9754, "lon": 105.3749, "heightM": 18 }, { "id": 151, "name": "KAB. PESAWARAN", "nameEn": "KAB. PESAWARAN (Lampung)", "lat": -5.456, "lon": 105.0847, "heightM": 437 }, { "id": 152, "name": "KAB. PESISIR BARAT", "nameEn": "KAB. PESISIR BARAT (Lampung)", "lat": -5.3669, "lon": 104.1866, "heightM": 266 }, { "id": 153, "name": "KAB. PRINGSEWU", "nameEn": "KAB. PRINGSEWU (Lampung)", "lat": -5.3667, "lon": 104.9722, "heightM": 101 }, { "id": 154, "name": "KAB. TULANG BAWANG", "nameEn": "KAB. TULANG BAWANG (Lampung)", "lat": -4.398, "lon": 105.5543, "heightM": 12 }, { "id": 155, "name": "KAB. TULANG BAWANG BARAT", "nameEn": "KAB. TULANG BAWANG BARAT (Lampung)", "lat": -4.4323, "lon": 105.1425, "heightM": 7 }, { "id": 156, "name": "KAB. TANGGAMUS", "nameEn": "KAB. TANGGAMUS (Lampung)", "lat": -5.5141, "lon": 104.7771, "heightM": 503 }, { "id": 157, "name": "KAB. WAY KANAN", "nameEn": "KAB. WAY KANAN (Lampung)", "lat": -4.5669, "lon": 104.5162, "heightM": 65 }, { "id": 158, "name": "KOTA BANDAR LAMPUNG", "nameEn": "KOTA BANDAR LAMPUNG (Lampung)", "lat": -5.4294, "lon": 105.2626, "heightM": 93 }, { "id": 159, "name": "KOTA METRO", "nameEn": "KOTA METRO (Lampung)", "lat": -5.1147, "lon": 105.3082, "heightM": 62 }, { "id": 160, "name": "KAB. LEBAK", "nameEn": "KAB. LEBAK (Banten)", "lat": -6.6432, "lon": 106.1869, "heightM": 504 }, { "id": 161, "name": "KAB. PANDEGLANG", "nameEn": "KAB. PANDEGLANG (Banten)", "lat": -6.5474, "lon": 105.7995, "heightM": 6 }, { "id": 162, "name": "KAB. SERANG", "nameEn": "KAB. SERANG (Banten)", "lat": -6.1057, "lon": 105.9884, "heightM": 160 }, { "id": 163, "name": "KAB. TANGERANG", "nameEn": "KAB. TANGERANG (Banten)", "lat": -6.1644, "lon": 106.4679, "heightM": 9 }, { "id": 164, "name": "KOTA CILEGON", "nameEn": "KOTA CILEGON (Banten)", "lat": -6.0174, "lon": 106.0538, "heightM": 22 }, { "id": 165, "name": "KOTA SERANG", "nameEn": "KOTA SERANG (Banten)", "lat": -6.117, "lon": 106.1518, "heightM": 28 }, { "id": 166, "name": "KOTA TANGERANG", "nameEn": "KOTA TANGERANG (Banten)", "lat": -6.1762, "lon": 106.6382, "heightM": 15 }, { "id": 167, "name": "KOTA TANGERANG SELATAN", "nameEn": "KOTA TANGERANG SELATAN (Banten)", "lat": -6.3227, "lon": 106.7086, "heightM": 51 }, { "id": 168, "name": "KAB. BANDUNG", "nameEn": "KAB. BANDUNG (Jawa Barat)", "lat": -7.0613, "lon": 107.6343, "heightM": 927, "horizonMin": 4.5 }, { "id": 169, "name": "KAB. BANDUNG BARAT", "nameEn": "KAB. BANDUNG BARAT (Jawa Barat)", "lat": -6.8978, "lon": 107.4124, "heightM": 638, "horizonMin": 4.5 }, { "id": 170, "name": "KAB. BEKASI", "nameEn": "KAB. BEKASI (Jawa Barat)", "lat": -6.2028, "lon": 107.1649, "heightM": 8 }, { "id": 171, "name": "KAB. BOGOR", "nameEn": "KAB. BOGOR (Jawa Barat)", "lat": -6.5454, "lon": 107.0018, "heightM": 317 }, { "id": 172, "name": "KAB. CIAMIS", "nameEn": "KAB. CIAMIS (Jawa Barat)", "lat": -7.3132, "lon": 108.4049, "heightM": 156 }, { "id": 173, "name": "KAB. CIANJUR", "nameEn": "KAB. CIANJUR (Jawa Barat)", "lat": -7.054, "lon": 107.0692, "heightM": 1186 }, { "id": 174, "name": "KAB. CIREBON", "nameEn": "KAB. CIREBON (Jawa Barat)", "lat": -6.7612, "lon": 108.4564, "heightM": 77 }, { "id": 175, "name": "KAB. GARUT", "nameEn": "KAB. GARUT (Jawa Barat)", "lat": -7.2163, "lon": 107.9015, "heightM": 727, "horizonMin": 4.5 }, { "id": 176, "name": "KAB. INDRAMAYU", "nameEn": "KAB. INDRAMAYU (Jawa Barat)", "lat": -6.4418, "lon": 108.1765, "heightM": 5 }, { "id": 177, "name": "KAB. KARAWANG", "nameEn": "KAB. KARAWANG (Jawa Barat)", "lat": -6.3022, "lon": 107.3046, "heightM": 24 }, { "id": 178, "name": "KAB. KUNINGAN", "nameEn": "KAB. KUNINGAN (Jawa Barat)", "lat": -6.987, "lon": 108.5538, "heightM": 255, "horizonMin": 4.5 }, { "id": 179, "name": "KAB. MAJALENGKA", "nameEn": "KAB. MAJALENGKA (Jawa Barat)", "lat": -6.8074, "lon": 108.2788, "heightM": 112 }, { "id": 180, "name": "KAB. PANGANDARAN", "nameEn": "KAB. PANGANDARAN (Jawa Barat)", "lat": -7.6408, "lon": 108.5567, "heightM": 53 }, { "id": 181, "name": "KAB. PURWAKARTA", "nameEn": "KAB. PURWAKARTA (Jawa Barat)", "lat": -6.5607, "lon": 107.444, "heightM": 88 }, { "id": 182, "name": "KAB. SUBANG", "nameEn": "KAB. SUBANG (Jawa Barat)", "lat": -6.569, "lon": 107.7587, "heightM": 95 }, { "id": 183, "name": "KAB. SUKABUMI", "nameEn": "KAB. SUKABUMI (Jawa Barat)", "lat": -7.0765, "lon": 106.7347, "heightM": 696 }, { "id": 184, "name": "KAB. SUMEDANG", "nameEn": "KAB. SUMEDANG (Jawa Barat)", "lat": -6.8597, "lon": 107.9207, "heightM": 463 }, { "id": 185, "name": "KAB. TASIKMALAYA", "nameEn": "KAB. TASIKMALAYA (Jawa Barat)", "lat": -7.4272, "lon": 108.0684, "heightM": 453 }, { "id": 186, "name": "KOTA BANDUNG", "nameEn": "KOTA BANDUNG (Jawa Barat)", "lat": -6.9218, "lon": 107.6071, "heightM": 708, "horizonMin": 4.5 }, { "id": 187, "name": "KOTA BANJAR", "nameEn": "KOTA BANJAR (Jawa Barat)", "lat": -7.3696, "lon": 108.5415, "heightM": 30 }, { "id": 188, "name": "KOTA BEKASI", "nameEn": "KOTA BEKASI (Jawa Barat)", "lat": -6.235, "lon": 106.9945, "heightM": 20 }, { "id": 189, "name": "KOTA BOGOR", "nameEn": "KOTA BOGOR (Jawa Barat)", "lat": -6.5964, "lon": 106.7973, "heightM": 266, "horizonMin": 4.5 }, { "id": 190, "name": "KOTA CIMAHI", "nameEn": "KOTA CIMAHI (Jawa Barat)", "lat": -6.8732, "lon": 107.5423, "heightM": 764, "horizonMin": 4.5 }, { "id": 191, "name": "KOTA CIREBON", "nameEn": "KOTA CIREBON (Jawa Barat)", "lat": -6.7137, "lon": 108.5608, "heightM": 6 }, { "id": 192, "name": "KOTA DEPOK", "nameEn": "KOTA DEPOK (Jawa Barat)", "lat": -6.4072, "lon": 106.8158, "heightM": 94 }, { "id": 193, "name": "KOTA SUKABUMI", "nameEn": "KOTA SUKABUMI (Jawa Barat)", "lat": -6.9199, "lon": 106.9265, "heightM": 607, "horizonMin": 4.5 }, { "id": 194, "name": "KOTA TASIKMALAYA", "nameEn": "KOTA TASIKMALAYA (Jawa Barat)", "lat": -7.3262, "lon": 108.2201, "heightM": 357 }, { "id": 195, "name": "KOTA JAKARTA", "nameEn": "KOTA JAKARTA (DKI Jakarta)", "lat": -6.2088, "lon": 106.8456, "heightM": 7 }, { "id": 196, "name": "KAB. KEPULAUAN SERIBU", "nameEn": "KAB. KEPULAUAN SERIBU (DKI Jakarta)", "lat": -5.635, "lon": 106.5804, "heightM": 12 }, { "id": 197, "name": "KAB. BANJARNEGARA", "nameEn": "KAB. BANJARNEGARA (Jawa Tengah)", "lat": -7.3559, "lon": 109.6601, "heightM": 274 }, { "id": 198, "name": "KAB. BANYUMAS", "nameEn": "KAB. BANYUMAS (Jawa Tengah)", "lat": -7.4551, "lon": 109.1167, "heightM": 105 }, { "id": 199, "name": "KAB. BATANG", "nameEn": "KAB. BATANG (Jawa Tengah)", "lat": -6.9105, "lon": 109.7192, "heightM": 8 }, { "id": 200, "name": "KAB. BLORA", "nameEn": "KAB. BLORA (Jawa Tengah)", "lat": -7.1106, "lon": 111.4204, "heightM": 116 }, { "id": 201, "name": "KAB. BOYOLALI", "nameEn": "KAB. BOYOLALI (Jawa Tengah)", "lat": -7.3872, "lon": 110.7039, "heightM": 307 }, { "id": 202, "name": "KAB. BREBES", "nameEn": "KAB. BREBES (Jawa Tengah)", "lat": -7.0521, "lon": 108.8881, "heightM": 51 }, { "id": 203, "name": "KAB. CILACAP", "nameEn": "KAB. CILACAP (Jawa Tengah)", "lat": -7.4617, "lon": 108.8046, "heightM": 16 }, { "id": 204, "name": "KAB. DEMAK", "nameEn": "KAB. DEMAK (Jawa Tengah)", "lat": -6.9231, "lon": 110.6277, "heightM": 7 }, { "id": 205, "name": "KAB. GROBOGAN", "nameEn": "KAB. GROBOGAN (Jawa Tengah)", "lat": -7.0965, "lon": 110.8949, "heightM": 25 }, { "id": 206, "name": "KAB. JEPARA", "nameEn": "KAB. JEPARA (Jawa Tengah)", "lat": -6.5995, "lon": 110.7832, "heightM": 248 }, { "id": 207, "name": "KAB. KARANGANYAR", "nameEn": "KAB. KARANGANYAR (Jawa Tengah)", "lat": -7.6197, "lon": 111.0698, "heightM": 566 }, { "id": 208, "name": "KAB. KEBUMEN", "nameEn": "KAB. KEBUMEN (Jawa Tengah)", "lat": -7.644, "lon": 109.6078, "heightM": 24 }, { "id": 209, "name": "KAB. KENDAL", "nameEn": "KAB. KENDAL (Jawa Tengah)", "lat": -7.0191, "lon": 110.1375, "heightM": 41 }, { "id": 210, "name": "KAB. KLATEN", "nameEn": "KAB. KLATEN (Jawa Tengah)", "lat": -7.6732, "lon": 110.6285, "heightM": 183 }, { "id": 211, "name": "KAB. KUDUS", "nameEn": "KAB. KUDUS (Jawa Tengah)", "lat": -6.7978, "lon": 110.8679, "heightM": 24 }, { "id": 212, "name": "KAB. MAGELANG", "nameEn": "KAB. MAGELANG (Jawa Tengah)", "lat": -7.5136, "lon": 110.2145, "heightM": 355 }, { "id": 213, "name": "KAB. PATI", "nameEn": "KAB. PATI (Jawa Tengah)", "lat": -6.7534, "lon": 111.04, "heightM": 12 }, { "id": 214, "name": "KAB. PEKALONGAN", "nameEn": "KAB. PEKALONGAN (Jawa Tengah)", "lat": -7.0418, "lon": 109.6199, "heightM": 114 }, { "id": 215, "name": "KAB. PEMALANG", "nameEn": "KAB. PEMALANG (Jawa Tengah)", "lat": -7.0111, "lon": 109.3914, "heightM": 76 }, { "id": 216, "name": "KAB. PURBALINGGA", "nameEn": "KAB. PURBALINGGA (Jawa Tengah)", "lat": -7.3273, "lon": 109.3999, "heightM": 144 }, { "id": 217, "name": "KAB. PURWOREJO", "nameEn": "KAB. PURWOREJO (Jawa Tengah)", "lat": -7.7075, "lon": 109.9665, "heightM": 31 }, { "id": 218, "name": "KAB. REMBANG", "nameEn": "KAB. REMBANG (Jawa Tengah)", "lat": -6.7699, "lon": 111.4557, "heightM": 49 }, { "id": 219, "name": "KAB. SEMARANG", "nameEn": "KAB. SEMARANG (Jawa Tengah)", "lat": -7.2877, "lon": 110.4019, "heightM": 470 }, { "id": 220, "name": "KAB. SRAGEN", "nameEn": "KAB. SRAGEN (Jawa Tengah)", "lat": -7.3925, "lon": 110.953, "heightM": 78 }, { "id": 221, "name": "KAB. SUKOHARJO", "nameEn": "KAB. SUKOHARJO (Jawa Tengah)", "lat": -7.6815, "lon": 110.87, "heightM": 108 }, { "id": 222, "name": "KAB. TEGAL", "nameEn": "KAB. TEGAL (Jawa Tengah)", "lat": -7.0564, "lon": 109.1316, "heightM": 179 }, { "id": 223, "name": "KAB. TEMANGGUNG", "nameEn": "KAB. TEMANGGUNG (Jawa Tengah)", "lat": -7.2398, "lon": 110.1217, "heightM": 700, "horizonMin": 4.5 }, { "id": 224, "name": "KAB. WONOGIRI", "nameEn": "KAB. WONOGIRI (Jawa Tengah)", "lat": -7.9621, "lon": 110.9576, "heightM": 186 }, { "id": 225, "name": "KAB. WONOSOBO", "nameEn": "KAB. WONOSOBO (Jawa Tengah)", "lat": -7.3998, "lon": 109.921, "heightM": 675, "horizonMin": 4.5 }, { "id": 226, "name": "KOTA MAGELANG", "nameEn": "KOTA MAGELANG (Jawa Tengah)", "lat": -7.4771, "lon": 110.2182, "heightM": 387 }, { "id": 227, "name": "KOTA PEKALONGAN", "nameEn": "KOTA PEKALONGAN (Jawa Tengah)", "lat": -6.8905, "lon": 109.6761, "heightM": 8 }, { "id": 228, "name": "KOTA SALATIGA", "nameEn": "KOTA SALATIGA (Jawa Tengah)", "lat": -7.3303, "lon": 110.4995, "heightM": 578, "horizonMin": 4.5 }, { "id": 229, "name": "KOTA SEMARANG", "nameEn": "KOTA SEMARANG (Jawa Tengah)", "lat": -6.9904, "lon": 110.4229, "heightM": 12 }, { "id": 230, "name": "KOTA SURAKARTA", "nameEn": "KOTA SURAKARTA (Jawa Tengah)", "lat": -7.5692, "lon": 110.8284, "heightM": 99 }, { "id": 231, "name": "KOTA TEGAL", "nameEn": "KOTA TEGAL (Jawa Tengah)", "lat": -6.8674, "lon": 109.1378, "heightM": 1 }, { "id": 232, "name": "KAB. BANTUL", "nameEn": "KAB. BANTUL (DI Yogyakarta)", "lat": -7.8983, "lon": 110.3856, "heightM": 44 }, { "id": 233, "name": "KAB. GUNUNGKIDUL", "nameEn": "KAB. GUNUNGKIDUL (DI Yogyakarta)", "lat": -7.993, "lon": 110.5579, "heightM": 164 }, { "id": 234, "name": "KAB. KULON PROGO", "nameEn": "KAB. KULON PROGO (DI Yogyakarta)", "lat": -7.8123, "lon": 110.148, "heightM": 88 }, { "id": 235, "name": "KAB. SLEMAN", "nameEn": "KAB. SLEMAN (DI Yogyakarta)", "lat": -7.6894, "lon": 110.3813, "heightM": 300 }, { "id": 236, "name": "KOTA YOGYAKARTA", "nameEn": "KOTA YOGYAKARTA (DI Yogyakarta)", "lat": -7.8013, "lon": 110.3647, "heightM": 110 }, { "id": 237, "name": "KAB. BANGKALAN", "nameEn": "KAB. BANGKALAN (Jawa Timur)", "lat": -7.0464, "lon": 112.8962, "heightM": 97 }, { "id": 238, "name": "KAB. BANYUWANGI", "nameEn": "KAB. BANYUWANGI (Jawa Timur)", "lat": -8.3326, "lon": 114.1416, "heightM": 221 }, { "id": 239, "name": "KAB. BLITAR", "nameEn": "KAB. BLITAR (Jawa Timur)", "lat": -8.1312, "lon": 112.3116, "heightM": 214 }, { "id": 240, "name": "KAB. BOJONEGORO", "nameEn": "KAB. BOJONEGORO (Jawa Timur)", "lat": -7.2279, "lon": 111.8146, "heightM": 47 }, { "id": 241, "name": "KAB. BONDOWOSO", "nameEn": "KAB. BONDOWOSO (Jawa Timur)", "lat": -7.9451, "lon": 113.8821, "heightM": 315 }, { "id": 242, "name": "KAB. GRESIK", "nameEn": "KAB. GRESIK (Jawa Timur)", "lat": -7.167, "lon": 112.614, "heightM": 483 }, { "id": 243, "name": "KAB. JEMBER", "nameEn": "KAB. JEMBER (Jawa Timur)", "lat": -8.2633, "lon": 113.6279, "heightM": 54 }, { "id": 244, "name": "KAB. JOMBANG", "nameEn": "KAB. JOMBANG (Jawa Timur)", "lat": -7.5615, "lon": 112.2413, "heightM": 46 }, { "id": 245, "name": "KAB. KEDIRI", "nameEn": "KAB. KEDIRI (Jawa Timur)", "lat": -7.8026, "lon": 112.1686, "heightM": 159 }, { "id": 246, "name": "KAB. LAMONGAN", "nameEn": "KAB. LAMONGAN (Jawa Timur)", "lat": -7.1229, "lon": 112.3282, "heightM": 15 }, { "id": 247, "name": "KAB. LUMAJANG", "nameEn": "KAB. LUMAJANG (Jawa Timur)", "lat": -8.1238, "lon": 113.1437, "heightM": 192 }, { "id": 248, "name": "KAB. MADIUN", "nameEn": "KAB. MADIUN (Jawa Timur)", "lat": -7.6119, "lon": 111.6732, "heightM": 158 }, { "id": 249, "name": "KAB. MAGETAN", "nameEn": "KAB. MAGETAN (Jawa Timur)", "lat": -7.6542, "lon": 111.3361, "heightM": 339 }, { "id": 250, "name": "KAB. MALANG", "nameEn": "KAB. MALANG (Jawa Timur)", "lat": -8.1048, "lon": 112.688, "heightM": 455 }, { "id": 251, "name": "KAB. MOJOKERTO", "nameEn": "KAB. MOJOKERTO (Jawa Timur)", "lat": -7.5413, "lon": 112.5095, "heightM": 66 }, { "id": 252, "name": "KAB. NGANJUK", "nameEn": "KAB. NGANJUK (Jawa Timur)", "lat": -7.615, "lon": 111.9465, "heightM": 49 }, { "id": 253, "name": "KAB. NGAWI", "nameEn": "KAB. NGAWI (Jawa Timur)", "lat": -7.4223, "lon": 111.4229, "heightM": 49 }, { "id": 254, "name": "KAB. PACITAN", "nameEn": "KAB. PACITAN (Jawa Timur)", "lat": -8.1017, "lon": 111.1447, "heightM": 95 }, { "id": 255, "name": "KAB. PAMEKASAN", "nameEn": "KAB. PAMEKASAN (Jawa Timur)", "lat": -7.0708, "lon": 113.5004, "heightM": 184 }, { "id": 256, "name": "KAB. PASURUAN", "nameEn": "KAB. PASURUAN (Jawa Timur)", "lat": -7.7508, "lon": 112.8185, "heightM": 91 }, { "id": 257, "name": "KAB. PONOROGO", "nameEn": "KAB. PONOROGO (Jawa Timur)", "lat": -7.9712, "lon": 111.4989, "heightM": 142 }, { "id": 258, "name": "KAB. PROBOLINGGO", "nameEn": "KAB. PROBOLINGGO (Jawa Timur)", "lat": -7.8632, "lon": 113.3051, "heightM": 102 }, { "id": 259, "name": "KAB. SAMPANG", "nameEn": "KAB. SAMPANG (Jawa Timur)", "lat": -7.0578, "lon": 113.2541, "heightM": 61 }, { "id": 260, "name": "KAB. SIDOARJO", "nameEn": "KAB. SIDOARJO (Jawa Timur)", "lat": -7.454, "lon": 112.6594, "heightM": 5 }, { "id": 261, "name": "KAB. SITUBONDO", "nameEn": "KAB. SITUBONDO (Jawa Timur)", "lat": -7.7986, "lon": 114.2647, "heightM": 85 }, { "id": 262, "name": "KAB. SUMENEP", "nameEn": "KAB. SUMENEP (Jawa Timur)", "lat": -6.9992, "lon": 113.8377, "heightM": 70 }, { "id": 263, "name": "KAB. TRENGGALEK", "nameEn": "KAB. TRENGGALEK (Jawa Timur)", "lat": -8.1359, "lon": 111.6402, "heightM": 376 }, { "id": 264, "name": "KAB. TUBAN", "nameEn": "KAB. TUBAN (Jawa Timur)", "lat": -6.9596, "lon": 111.8932, "heightM": 181 }, { "id": 265, "name": "KAB. TULUNGAGUNG", "nameEn": "KAB. TULUNGAGUNG (Jawa Timur)", "lat": -8.0729, "lon": 111.8996, "heightM": 92 }, { "id": 266, "name": "KOTA BATU", "nameEn": "KOTA BATU (Jawa Timur)", "lat": -7.8712, "lon": 112.5269, "heightM": 889, "horizonMin": 4.5 }, { "id": 267, "name": "KOTA BLITAR", "nameEn": "KOTA BLITAR (Jawa Timur)", "lat": -8.0982, "lon": 112.1651, "heightM": 176 }, { "id": 268, "name": "KOTA KEDIRI", "nameEn": "KOTA KEDIRI (Jawa Timur)", "lat": -7.8111, "lon": 112.0046, "heightM": 69 }, { "id": 269, "name": "KOTA MADIUN", "nameEn": "KOTA MADIUN (Jawa Timur)", "lat": -7.6291, "lon": 111.5169, "heightM": 66 }, { "id": 270, "name": "KOTA MALANG", "nameEn": "KOTA MALANG (Jawa Timur)", "lat": -7.9771, "lon": 112.634, "heightM": 451 }, { "id": 271, "name": "KOTA MOJOKERTO", "nameEn": "KOTA MOJOKERTO (Jawa Timur)", "lat": -7.4632, "lon": 112.432, "heightM": 21 }, { "id": 272, "name": "KOTA PASURUAN", "nameEn": "KOTA PASURUAN (Jawa Timur)", "lat": -7.64, "lon": 112.9071, "heightM": 9 }, { "id": 273, "name": "KOTA PROBOLINGGO", "nameEn": "KOTA PROBOLINGGO (Jawa Timur)", "lat": -7.7441, "lon": 113.2158, "heightM": 4 }, { "id": 274, "name": "KOTA SURABAYA", "nameEn": "KOTA SURABAYA (Jawa Timur)", "lat": -7.2463, "lon": 112.7378, "heightM": 2 }, { "id": 275, "name": "KAB. BADUNG", "nameEn": "KAB. BADUNG (Bali)", "lat": -8.5446, "lon": 115.1985, "heightM": 141 }, { "id": 276, "name": "KAB. BANGLI", "nameEn": "KAB. BANGLI (Bali)", "lat": -8.3336, "lon": 115.368, "heightM": 993 }, { "id": 277, "name": "KAB. BULELENG", "nameEn": "KAB. BULELENG (Bali)", "lat": -8.2222, "lon": 114.995, "heightM": 447 }, { "id": 278, "name": "KAB. GIANYAR", "nameEn": "KAB. GIANYAR (Bali)", "lat": -8.4821, "lon": 115.2856, "heightM": 298 }, { "id": 279, "name": "KAB. JEMBRANA", "nameEn": "KAB. JEMBRANA (Bali)", "lat": -8.314, "lon": 114.6685, "heightM": 191 }, { "id": 280, "name": "KAB. KARANGASEM", "nameEn": "KAB. KARANGASEM (Bali)", "lat": -8.3588, "lon": 115.5473, "heightM": 1080 }, { "id": 281, "name": "KAB. KLUNGKUNG", "nameEn": "KAB. KLUNGKUNG (Bali)", "lat": -8.7455, "lon": 115.5348, "heightM": 396 }, { "id": 282, "name": "KAB. TABANAN", "nameEn": "KAB. TABANAN (Bali)", "lat": -8.4403, "lon": 115.0716, "heightM": 368 }, { "id": 283, "name": "KOTA DENPASAR", "nameEn": "KOTA DENPASAR (Bali)", "lat": -8.6653, "lon": 115.2176, "heightM": 21 }, { "id": 284, "name": "KAB. BIMA", "nameEn": "KAB. BIMA (Nusa Tenggara Barat)", "lat": -8.5648, "lon": 118.7625, "heightM": 395 }, { "id": 285, "name": "KAB. DOMPU", "nameEn": "KAB. DOMPU (Nusa Tenggara Barat)", "lat": -8.5165, "lon": 118.3312, "heightM": 97 }, { "id": 286, "name": "KAB. LOMBOK BARAT", "nameEn": "KAB. LOMBOK BARAT (Nusa Tenggara Barat)", "lat": -8.6719, "lon": 116.122, "heightM": 20 }, { "id": 287, "name": "KAB. LOMBOK TENGAH", "nameEn": "KAB. LOMBOK TENGAH (Nusa Tenggara Barat)", "lat": -8.7031, "lon": 116.2899, "heightM": 118 }, { "id": 288, "name": "KAB. LOMBOK TIMUR", "nameEn": "KAB. LOMBOK TIMUR (Nusa Tenggara Barat)", "lat": -8.6331, "lon": 116.5588, "heightM": 130 }, { "id": 289, "name": "KAB. LOMBOK UTARA", "nameEn": "KAB. LOMBOK UTARA (Nusa Tenggara Barat)", "lat": -8.3572, "lon": 116.1609, "heightM": 11 }, { "id": 290, "name": "KAB. SUMBAWA", "nameEn": "KAB. SUMBAWA (Nusa Tenggara Barat)", "lat": -8.7341, "lon": 117.496, "heightM": 356 }, { "id": 291, "name": "KAB. SUMBAWA BARAT", "nameEn": "KAB. SUMBAWA BARAT (Nusa Tenggara Barat)", "lat": -8.6585, "lon": 116.9162, "heightM": 455 }, { "id": 292, "name": "KOTA BIMA", "nameEn": "KOTA BIMA (Nusa Tenggara Barat)", "lat": -8.4534, "lon": 118.7277, "heightM": 12 }, { "id": 293, "name": "KOTA MATARAM", "nameEn": "KOTA MATARAM (Nusa Tenggara Barat)", "lat": -8.5838, "lon": 116.1068, "heightM": 20 }, { "id": 294, "name": "KAB. ALOR", "nameEn": "KAB. ALOR (Nusa Tenggara Timur)", "lat": -8.2911, "lon": 124.7777, "heightM": 1240 }, { "id": 295, "name": "KAB. BELU", "nameEn": "KAB. BELU (Nusa Tenggara Timur)", "lat": -9.176, "lon": 124.9164, "heightM": 425 }, { "id": 296, "name": "KAB. ENDE", "nameEn": "KAB. ENDE (Nusa Tenggara Timur)", "lat": -8.6729, "lon": 121.6929, "heightM": 297 }, { "id": 297, "name": "KAB. FLORES TIMUR", "nameEn": "KAB. FLORES TIMUR (Nusa Tenggara Timur)", "lat": -8.3185, "lon": 123.1658, "heightM": 591 }, { "id": 298, "name": "KAB. KUPANG", "nameEn": "KAB. KUPANG (Nusa Tenggara Timur)", "lat": -9.8476, "lon": 123.8781, "heightM": 281 }, { "id": 299, "name": "KAB. LEMBATA", "nameEn": "KAB. LEMBATA (Nusa Tenggara Timur)", "lat": -8.3781, "lon": 123.5446, "heightM": 75, "horizonMin": 4.5 }, { "id": 300, "name": "KAB. MALAKA", "nameEn": "KAB. MALAKA (Nusa Tenggara Timur)", "lat": -9.546, "lon": 124.8764, "heightM": 267 }, { "id": 301, "name": "KAB. MANGGARAI", "nameEn": "KAB. MANGGARAI (Nusa Tenggara Timur)", "lat": -8.548, "lon": 120.439, "heightM": 623, "horizonMin": 4.5 }, { "id": 302, "name": "KAB. MANGGARAI BARAT", "nameEn": "KAB. MANGGARAI BARAT (Nusa Tenggara Timur)", "lat": -8.5741, "lon": 120.0611, "heightM": 577 }, { "id": 303, "name": "KAB. MANGGARAI TIMUR", "nameEn": "KAB. MANGGARAI TIMUR (Nusa Tenggara Timur)", "lat": -8.5738, "lon": 120.6864, "heightM": 1340 }, { "id": 304, "name": "KAB. NGADA", "nameEn": "KAB. NGADA (Nusa Tenggara Timur)", "lat": -8.6499, "lon": 120.9867, "heightM": 834, "horizonMin": 4.5 }, { "id": 305, "name": "KAB. NAGEKEO", "nameEn": "KAB. NAGEKEO (Nusa Tenggara Timur)", "lat": -8.6759, "lon": 121.2708, "heightM": 436 }, { "id": 306, "name": "KAB. ROTE NDAO", "nameEn": "KAB. ROTE NDAO (Nusa Tenggara Timur)", "lat": -10.687, "lon": 123.2084, "heightM": 183 }, { "id": 307, "name": "KAB. SABU RAIJUA", "nameEn": "KAB. SABU RAIJUA (Nusa Tenggara Timur)", "lat": -10.5222, "lon": 121.8885, "heightM": 163 }, { "id": 308, "name": "KAB. SIKKA", "nameEn": "KAB. SIKKA (Nusa Tenggara Timur)", "lat": -8.5946, "lon": 122.0896, "heightM": 365 }, { "id": 309, "name": "KAB. SUMBA BARAT", "nameEn": "KAB. SUMBA BARAT (Nusa Tenggara Timur)", "lat": -9.5857, "lon": 119.4439, "heightM": 522 }, { "id": 310, "name": "KAB. SUMBA BARAT DAYA", "nameEn": "KAB. SUMBA BARAT DAYA (Nusa Tenggara Timur)", "lat": -9.5378, "lon": 119.1623, "heightM": 383 }, { "id": 311, "name": "KAB. SUMBA TENGAH", "nameEn": "KAB. SUMBA TENGAH (Nusa Tenggara Timur)", "lat": -9.5936, "lon": 119.6663, "heightM": 459 }, { "id": 312, "name": "KAB. SUMBA TIMUR", "nameEn": "KAB. SUMBA TIMUR (Nusa Tenggara Timur)", "lat": -9.8343, "lon": 120.2094, "heightM": 90 }, { "id": 313, "name": "KAB. TIMOR TENGAH SELATAN", "nameEn": "KAB. TIMOR TENGAH SELATAN (Nusa Tenggara Timur)", "lat": -9.8231, "lon": 124.4356, "heightM": 820, "horizonMin": 4.5 }, { "id": 314, "name": "KAB. TIMOR TENGAH UTARA", "nameEn": "KAB. TIMOR TENGAH UTARA (Nusa Tenggara Timur)", "lat": -9.3406, "lon": 124.6103, "heightM": 465 }, { "id": 315, "name": "KOTA KUPANG", "nameEn": "KOTA KUPANG (Nusa Tenggara Timur)", "lat": -10.1632, "lon": 123.6018, "heightM": 73 }, { "id": 316, "name": "KAB. BENGKAYANG", "nameEn": "KAB. BENGKAYANG (Kalimantan Barat)", "lat": 1.0158, "lon": 109.708, "heightM": 122 }, { "id": 317, "name": "KAB. KAPUAS HULU", "nameEn": "KAB. KAPUAS HULU (Kalimantan Barat)", "lat": 0.8274, "lon": 112.7965, "heightM": 61 }, { "id": 318, "name": "KAB. KAYONG UTARA", "nameEn": "KAB. KAYONG UTARA (Kalimantan Barat)", "lat": -1.0435, "lon": 110.0589, "heightM": 17 }, { "id": 319, "name": "KAB. KETAPANG", "nameEn": "KAB. KETAPANG (Kalimantan Barat)", "lat": -1.8447, "lon": 109.9784, "heightM": 5 }, { "id": 320, "name": "KAB. KUBU RAYA", "nameEn": "KAB. KUBU RAYA (Kalimantan Barat)", "lat": -0.3695, "lon": 109.5124, "heightM": 6 }, { "id": 321, "name": "KAB. LANDAK", "nameEn": "KAB. LANDAK (Kalimantan Barat)", "lat": 0.5046, "lon": 109.707, "heightM": 74 }, { "id": 322, "name": "KAB. MELAWI", "nameEn": "KAB. MELAWI (Kalimantan Barat)", "lat": -0.7239, "lon": 111.656, "heightM": 142 }, { "id": 323, "name": "KAB. MEMPAWAH", "nameEn": "KAB. MEMPAWAH (Kalimantan Barat)", "lat": 0.344, "lon": 109.102, "heightM": 19 }, { "id": 324, "name": "KAB. SAMBAS", "nameEn": "KAB. SAMBAS (Kalimantan Barat)", "lat": 1.5219, "lon": 109.4138, "heightM": 27 }, { "id": 325, "name": "KAB. SANGGAU", "nameEn": "KAB. SANGGAU (Kalimantan Barat)", "lat": 0.3502, "lon": 110.547, "heightM": 34 }, { "id": 326, "name": "KAB. SEKADAU", "nameEn": "KAB. SEKADAU (Kalimantan Barat)", "lat": 0.0219, "lon": 110.8883, "heightM": 20 }, { "id": 327, "name": "KAB. SINTANG", "nameEn": "KAB. SINTANG (Kalimantan Barat)", "lat": 0.0636, "lon": 111.4866, "heightM": 22 }, { "id": 328, "name": "KOTA PONTIANAK", "nameEn": "KOTA PONTIANAK (Kalimantan Barat)", "lat": -0.0227, "lon": 109.3447, "heightM": 0 }, { "id": 329, "name": "KOTA SINGKAWANG", "nameEn": "KOTA SINGKAWANG (Kalimantan Barat)", "lat": 0.907, "lon": 108.989, "heightM": 5 }, { "id": 330, "name": "KAB. BALANGAN", "nameEn": "KAB. BALANGAN (Kalimantan Selatan)", "lat": -2.2879, "lon": 115.6205, "heightM": 44 }, { "id": 331, "name": "KAB. BANJAR", "nameEn": "KAB. BANJAR (Kalimantan Selatan)", "lat": -3.2776, "lon": 115.0284, "heightM": 40 }, { "id": 332, "name": "KAB. BARITO KUALA", "nameEn": "KAB. BARITO KUALA (Kalimantan Selatan)", "lat": -3.0193, "lon": 114.6779, "heightM": 9 }, { "id": 333, "name": "KAB. HULU SUNGAI SELATAN", "nameEn": "KAB. HULU SUNGAI SELATAN (Kalimantan Selatan)", "lat": -2.7126, "lon": 115.1588, "heightM": 4 }, { "id": 334, "name": "KAB. HULU SUNGAI TENGAH", "nameEn": "KAB. HULU SUNGAI TENGAH (Kalimantan Selatan)", "lat": -2.6188, "lon": 115.4293, "heightM": 20 }, { "id": 335, "name": "KAB. HULU SUNGAI UTARA", "nameEn": "KAB. HULU SUNGAI UTARA (Kalimantan Selatan)", "lat": -2.4242, "lon": 115.1597, "heightM": 7 }, { "id": 336, "name": "KAB. KOTABARU", "nameEn": "KAB. KOTABARU (Kalimantan Selatan)", "lat": -2.7951, "lon": 115.9713, "heightM": 67 }, { "id": 337, "name": "KAB. TABALONG", "nameEn": "KAB. TABALONG (Kalimantan Selatan)", "lat": -1.8363, "lon": 115.5155, "heightM": 83 }, { "id": 338, "name": "KAB. TANAH BUMBU", "nameEn": "KAB. TANAH BUMBU (Kalimantan Selatan)", "lat": -3.4473, "lon": 115.7064, "heightM": 15 }, { "id": 339, "name": "KAB. TANAH LAUT", "nameEn": "KAB. TANAH LAUT (Kalimantan Selatan)", "lat": -3.844, "lon": 114.9889, "heightM": 45 }, { "id": 340, "name": "KAB. TAPIN", "nameEn": "KAB. TAPIN (Kalimantan Selatan)", "lat": -2.8623, "lon": 115.011, "heightM": 5 }, { "id": 341, "name": "KOTA BANJARBARU", "nameEn": "KOTA BANJARBARU (Kalimantan Selatan)", "lat": -3.4431, "lon": 114.8308, "heightM": 31 }, { "id": 342, "name": "KOTA BANJARMASIN", "nameEn": "KOTA BANJARMASIN (Kalimantan Selatan)", "lat": -3.3187, "lon": 114.5926, "heightM": 7 }, { "id": 343, "name": "KAB. BARITO SELATAN", "nameEn": "KAB. BARITO SELATAN (Kalimantan Tengah)", "lat": -1.9229, "lon": 114.7889, "heightM": 28 }, { "id": 344, "name": "KAB. BARITO TIMUR", "nameEn": "KAB. BARITO TIMUR (Kalimantan Tengah)", "lat": -1.9819, "lon": 115.1804, "heightM": 34 }, { "id": 345, "name": "KAB. BARITO UTARA", "nameEn": "KAB. BARITO UTARA (Kalimantan Tengah)", "lat": -0.7542, "lon": 115.0451, "heightM": 35 }, { "id": 346, "name": "KAB. GUNUNG MAS", "nameEn": "KAB. GUNUNG MAS (Kalimantan Tengah)", "lat": -0.9678, "lon": 113.5357, "heightM": 96 }, { "id": 347, "name": "KAB. KAPUAS", "nameEn": "KAB. KAPUAS (Kalimantan Tengah)", "lat": -1.9229, "lon": 114.3364, "heightM": 30 }, { "id": 348, "name": "KAB. KATINGAN", "nameEn": "KAB. KATINGAN (Kalimantan Tengah)", "lat": -1.8596, "lon": 113.3369, "heightM": 24 }, { "id": 349, "name": "KAB. KOTAWARINGIN BARAT", "nameEn": "KAB. KOTAWARINGIN BARAT (Kalimantan Tengah)", "lat": -2.5042, "lon": 111.6468, "heightM": 18 }, { "id": 350, "name": "KAB. KOTAWARINGIN TIMUR", "nameEn": "KAB. KOTAWARINGIN TIMUR (Kalimantan Tengah)", "lat": -2.2515, "lon": 112.7855, "heightM": 12 }, { "id": 351, "name": "KAB. LAMANDAU", "nameEn": "KAB. LAMANDAU (Kalimantan Tengah)", "lat": -1.7789, "lon": 111.4173, "heightM": 39 }, { "id": 352, "name": "KAB. MURUNG RAYA", "nameEn": "KAB. MURUNG RAYA (Kalimantan Tengah)", "lat": -0.0685, "lon": 114.6732, "heightM": 144 }, { "id": 353, "name": "KAB. PULANG PISAU", "nameEn": "KAB. PULANG PISAU (Kalimantan Tengah)", "lat": -2.4932, "lon": 114.0405, "heightM": 8 }, { "id": 354, "name": "KAB. SUKAMARA", "nameEn": "KAB. SUKAMARA (Kalimantan Tengah)", "lat": -2.5602, "lon": 111.1838, "heightM": 13 }, { "id": 355, "name": "KAB. SERUYAN", "nameEn": "KAB. SERUYAN (Kalimantan Tengah)", "lat": -3.3775, "lon": 112.5528, "heightM": 48 }, { "id": 356, "name": "KOTA PALANGKARAYA", "nameEn": "KOTA PALANGKARAYA (Kalimantan Tengah)", "lat": -2.2073, "lon": 113.9164, "heightM": 12 }, { "id": 357, "name": "KAB. BERAU", "nameEn": "KAB. BERAU (Kalimantan Timur)", "lat": 1.7768, "lon": 117.2692, "heightM": 97 }, { "id": 358, "name": "KAB. KUTAI BARAT", "nameEn": "KAB. KUTAI BARAT (Kalimantan Timur)", "lat": -0.4209, "lon": 115.7652, "heightM": 34 }, { "id": 359, "name": "KAB. KUTAI KARTANEGARA", "nameEn": "KAB. KUTAI KARTANEGARA (Kalimantan Timur)", "lat": 0.1956, "lon": 116.9504, "heightM": 45 }, { "id": 360, "name": "KAB. KUTAI TIMUR", "nameEn": "KAB. KUTAI TIMUR (Kalimantan Timur)", "lat": 0.9454, "lon": 117.5111, "heightM": 115 }, { "id": 361, "name": "KAB. MAHAKAM ULU", "nameEn": "KAB. MAHAKAM ULU (Kalimantan Timur)", "lat": 0.6226, "lon": 115.3131, "heightM": 444 }, { "id": 362, "name": "KAB. PASER", "nameEn": "KAB. PASER (Kalimantan Timur)", "lat": -1.6897, "lon": 116.0158, "heightM": 325 }, { "id": 363, "name": "KAB. PENAJAM PASER UTARA", "nameEn": "KAB. PENAJAM PASER UTARA (Kalimantan Timur)", "lat": -1.1974, "lon": 116.5673, "heightM": 36 }, { "id": 364, "name": "KOTA BALIKPAPAN", "nameEn": "KOTA BALIKPAPAN (Kalimantan Timur)", "lat": -1.2399, "lon": 116.8593, "heightM": 9 }, { "id": 365, "name": "KOTA BONTANG", "nameEn": "KOTA BONTANG (Kalimantan Timur)", "lat": 0.1237, "lon": 117.4717, "heightM": 18 }, { "id": 366, "name": "KOTA SAMARINDA", "nameEn": "KOTA SAMARINDA (Kalimantan Timur)", "lat": -0.5018, "lon": 117.1393, "heightM": 2 }, { "id": 367, "name": "KAB. BULUNGAN", "nameEn": "KAB. BULUNGAN (Kalimantan Utara)", "lat": 2.762, "lon": 117.0743, "heightM": 154 }, { "id": 368, "name": "KAB. MALINAU", "nameEn": "KAB. MALINAU (Kalimantan Utara)", "lat": 2.6186, "lon": 116.6905, "heightM": 457 }, { "id": 369, "name": "KAB. NUNUKAN", "nameEn": "KAB. NUNUKAN (Kalimantan Utara)", "lat": 4.1333, "lon": 117.6667, "heightM": 24 }, { "id": 370, "name": "KAB. TANA TIDUNG", "nameEn": "KAB. TANA TIDUNG (Kalimantan Utara)", "lat": 3.5553, "lon": 117.0447, "heightM": 33 }, { "id": 371, "name": "KOTA TARAKAN", "nameEn": "KOTA TARAKAN (Kalimantan Utara)", "lat": 3.3, "lon": 117.633, "heightM": 48 }, { "id": 372, "name": "KAB. BOALEMO", "nameEn": "KAB. BOALEMO (Gorontalo)", "lat": 0.6876, "lon": 122.3357, "heightM": 246 }, { "id": 373, "name": "KAB. BONE BOLANGO", "nameEn": "KAB. BONE BOLANGO (Gorontalo)", "lat": 0.5564, "lon": 123.31, "heightM": 384 }, { "id": 374, "name": "KAB. GORONTALO", "nameEn": "KAB. GORONTALO (Gorontalo)", "lat": 0.7012, "lon": 122.7233, "heightM": 312 }, { "id": 375, "name": "KAB. GORONTALO UTARA", "nameEn": "KAB. GORONTALO UTARA (Gorontalo)", "lat": 0.8662, "lon": 123.0495, "heightM": 256 }, { "id": 376, "name": "KAB. PAHUWATO", "nameEn": "KAB. PAHUWATO (Gorontalo)", "lat": 0.46, "lon": 121.94, "heightM": 14 }, { "id": 377, "name": "KOTA GORONTALO", "nameEn": "KOTA GORONTALO (Gorontalo)", "lat": 0.5384, "lon": 123.0595, "heightM": 9 }, { "id": 378, "name": "KAB. BANTAENG", "nameEn": "KAB. BANTAENG (Sulawesi Selatan)", "lat": -5.4709, "lon": 119.9872, "heightM": 482 }, { "id": 379, "name": "KAB. BARRU", "nameEn": "KAB. BARRU (Sulawesi Selatan)", "lat": -4.4337, "lon": 119.6778, "heightM": 156 }, { "id": 380, "name": "KAB. BONE", "nameEn": "KAB. BONE (Sulawesi Selatan)", "lat": -4.6801, "lon": 120.0947, "heightM": 459 }, { "id": 381, "name": "KAB. BULUKUMBA", "nameEn": "KAB. BULUKUMBA (Sulawesi Selatan)", "lat": -5.5592, "lon": 120.1929, "heightM": 9 }, { "id": 382, "name": "KAB. ENREKANG", "nameEn": "KAB. ENREKANG (Sulawesi Selatan)", "lat": -3.488, "lon": 119.8658, "heightM": 997 }, { "id": 383, "name": "KAB. GOWA", "nameEn": "KAB. GOWA (Sulawesi Selatan)", "lat": -5.3291, "lon": 119.766, "heightM": 668 }, { "id": 384, "name": "KAB. JENEPONTO", "nameEn": "KAB. JENEPONTO (Sulawesi Selatan)", "lat": -5.6797, "lon": 119.7475, "heightM": 27 }, { "id": 385, "name": "KAB. KEPULAUAN SELAYAR", "nameEn": "KAB. KEPULAUAN SELAYAR (Sulawesi Selatan)", "lat": -6.12, "lon": 120.4605, "heightM": 141 }, { "id": 386, "name": "KAB. LUWU", "nameEn": "KAB. LUWU (Sulawesi Selatan)", "lat": -3.348, "lon": 120.2214, "heightM": 203 }, { "id": 387, "name": "KAB. LUWU TIMUR", "nameEn": "KAB. LUWU TIMUR (Sulawesi Selatan)", "lat": -2.5305, "lon": 121.1224, "heightM": 241 }, { "id": 388, "name": "KAB. LUWU UTARA", "nameEn": "KAB. LUWU UTARA (Sulawesi Selatan)", "lat": -2.4038, "lon": 120.1301, "heightM": 1308 }, { "id": 389, "name": "KAB. MAROS", "nameEn": "KAB. MAROS (Sulawesi Selatan)", "lat": -4.9655, "lon": 119.6928, "heightM": 41 }, { "id": 390, "name": "KAB. PANGKAJENE DAN KEPULAUAN", "nameEn": "KAB. PANGKAJENE DAN KEPULAUAN (Sulawesi Selatan)", "lat": -4.7544, "lon": 119.5893, "heightM": 12 }, { "id": 391, "name": "KAB. PINRANG", "nameEn": "KAB. PINRANG (Sulawesi Selatan)", "lat": -3.7933, "lon": 119.6529, "heightM": 19 }, { "id": 392, "name": "KAB. SIDENRENG RAPPANG", "nameEn": "KAB. SIDENRENG RAPPANG (Sulawesi Selatan)", "lat": -3.8079, "lon": 120.045, "heightM": 50 }, { "id": 393, "name": "KAB. SINJAI", "nameEn": "KAB. SINJAI (Sulawesi Selatan)", "lat": -5.2007, "lon": 120.1442, "heightM": 314 }, { "id": 394, "name": "KAB. SOPPENG", "nameEn": "KAB. SOPPENG (Sulawesi Selatan)", "lat": -4.3189, "lon": 119.9185, "heightM": 37 }, { "id": 395, "name": "KAB. TAKALAR", "nameEn": "KAB. TAKALAR (Sulawesi Selatan)", "lat": -5.4067, "lon": 119.5375, "heightM": 36 }, { "id": 396, "name": "KAB. TANA TORAJA", "nameEn": "KAB. TANA TORAJA (Sulawesi Selatan)", "lat": -3.1169, "lon": 119.6938, "heightM": 1641, "horizonMin": 4.5 }, { "id": 397, "name": "KAB. TORAJA UTARA", "nameEn": "KAB. TORAJA UTARA (Sulawesi Selatan)", "lat": -2.8612, "lon": 119.842, "heightM": 1614, "horizonMin": 4.5 }, { "id": 398, "name": "KAB. WAJO", "nameEn": "KAB. WAJO (Sulawesi Selatan)", "lat": -3.9656, "lon": 120.1279, "heightM": 57 }, { "id": 399, "name": "KOTA MAKASSAR", "nameEn": "KOTA MAKASSAR (Sulawesi Selatan)", "lat": -5.1343, "lon": 119.4124, "heightM": 8 }, { "id": 400, "name": "KOTA PALOPO", "nameEn": "KOTA PALOPO (Sulawesi Selatan)", "lat": -2.9996, "lon": 120.1921, "heightM": 13 }, { "id": 401, "name": "KOTA PAREPARE", "nameEn": "KOTA PAREPARE (Sulawesi Selatan)", "lat": -4.0057, "lon": 119.6236, "heightM": 9 }, { "id": 402, "name": "KAB. BOMBANA", "nameEn": "KAB. BOMBANA (Sulawesi Tenggara)", "lat": -4.6393, "lon": 121.7572, "heightM": 51 }, { "id": 403, "name": "KAB. BUTON", "nameEn": "KAB. BUTON (Sulawesi Tenggara)", "lat": -5.3543, "lon": 122.9507, "heightM": 229 }, { "id": 404, "name": "KAB. BUTON SELATAN", "nameEn": "KAB. BUTON SELATAN (Sulawesi Tenggara)", "lat": -5.5914, "lon": 122.7019, "heightM": 195 }, { "id": 405, "name": "KAB. BUTON TENGAH", "nameEn": "KAB. BUTON TENGAH (Sulawesi Tenggara)", "lat": -5.2918, "lon": 122.3883, "heightM": 95 }, { "id": 406, "name": "KAB. BUTON UTARA", "nameEn": "KAB. BUTON UTARA (Sulawesi Tenggara)", "lat": -4.7565, "lon": 122.9489, "heightM": 60 }, { "id": 407, "name": "KAB. KOLAKA", "nameEn": "KAB. KOLAKA (Sulawesi Tenggara)", "lat": -4.1214, "lon": 121.6929, "heightM": 51 }, { "id": 408, "name": "KAB. KOLAKA TIMUR", "nameEn": "KAB. KOLAKA TIMUR (Sulawesi Tenggara)", "lat": -3.8207, "lon": 121.7542, "heightM": 253 }, { "id": 409, "name": "KAB. KOLAKA UTARA", "nameEn": "KAB. KOLAKA UTARA (Sulawesi Tenggara)", "lat": -3.2605, "lon": 121.0934, "heightM": 887 }, { "id": 410, "name": "KAB. KONAWE", "nameEn": "KAB. KONAWE (Sulawesi Tenggara)", "lat": -3.5117, "lon": 122.1523, "heightM": 459 }, { "id": 411, "name": "KAB. KONAWE KEPULAUAN", "nameEn": "KAB. KONAWE KEPULAUAN (Sulawesi Tenggara)", "lat": -4.1195, "lon": 124.0986, "heightM": 492 }, { "id": 412, "name": "KAB. KONAWE SELATAN", "nameEn": "KAB. KONAWE SELATAN (Sulawesi Tenggara)", "lat": -4.2599, "lon": 122.4499, "heightM": 240 }, { "id": 413, "name": "KAB. KONAWE UTARA", "nameEn": "KAB. KONAWE UTARA (Sulawesi Tenggara)", "lat": -3.455, "lon": 121.9763, "heightM": 480 }, { "id": 414, "name": "KAB. MUNA", "nameEn": "KAB. MUNA (Sulawesi Tenggara)", "lat": -4.9191, "lon": 122.6918, "heightM": 185 }, { "id": 415, "name": "KAB. MUNA BARAT", "nameEn": "KAB. MUNA BARAT (Sulawesi Tenggara)", "lat": -4.8037, "lon": 122.4515, "heightM": 17 }, { "id": 416, "name": "KAB. WAKATOBI", "nameEn": "KAB. WAKATOBI (Sulawesi Tenggara)", "lat": -5.3157, "lon": 123.585, "heightM": 115 }, { "id": 417, "name": "KOTA BAU-BAU", "nameEn": "KOTA BAU-BAU (Sulawesi Tenggara)", "lat": -5.462, "lon": 122.6058, "heightM": 6 }, { "id": 418, "name": "KOTA KENDARI", "nameEn": "KOTA KENDARI (Sulawesi Tenggara)", "lat": -3.9918, "lon": 122.518, "heightM": 0 }, { "id": 419, "name": "KAB. BANGGAI", "nameEn": "KAB. BANGGAI (Sulawesi Tengah)", "lat": -0.921, "lon": 122.6975, "heightM": 1252 }, { "id": 420, "name": "KAB. BANGGAI KEPULAUAN", "nameEn": "KAB. BANGGAI KEPULAUAN (Sulawesi Tengah)", "lat": -1.3518, "lon": 123.1809, "heightM": 132 }, { "id": 421, "name": "KAB. BANGGAI LAUT", "nameEn": "KAB. BANGGAI LAUT (Sulawesi Tengah)", "lat": -1.8428, "lon": 123.6026, "heightM": 451 }, { "id": 422, "name": "KAB. BUOL", "nameEn": "KAB. BUOL (Sulawesi Tengah)", "lat": 1.0124, "lon": 121.3121, "heightM": 211 }, { "id": 423, "name": "KAB. DONGGALA", "nameEn": "KAB. DONGGALA (Sulawesi Tengah)", "lat": -1.0478, "lon": 119.6758, "heightM": 417 }, { "id": 424, "name": "KAB. MOROWALI", "nameEn": "KAB. MOROWALI (Sulawesi Tengah)", "lat": -2.7151, "lon": 121.8824, "heightM": 864 }, { "id": 425, "name": "KAB. MOROWALI UTARA", "nameEn": "KAB. MOROWALI UTARA (Sulawesi Tengah)", "lat": -1.8419, "lon": 121.0772, "heightM": 442 }, { "id": 426, "name": "KAB. PARIGI MOUTONG", "nameEn": "KAB. PARIGI MOUTONG (Sulawesi Tengah)", "lat": -0.2384, "lon": 119.9599, "heightM": 392 }, { "id": 427, "name": "KAB. POSO", "nameEn": "KAB. POSO (Sulawesi Tengah)", "lat": -1.6569, "lon": 120.5422, "heightM": 857 }, { "id": 428, "name": "KAB. SIGI", "nameEn": "KAB. SIGI (Sulawesi Tengah)", "lat": -1.3212, "lon": 119.9987, "heightM": 1085 }, { "id": 429, "name": "KAB. TOJO UNA-UNA", "nameEn": "KAB. TOJO UNA-UNA (Sulawesi Tengah)", "lat": -1.2131, "lon": 121.6196, "heightM": 125 }, { "id": 430, "name": "KAB. TOLI-TOLI", "nameEn": "KAB. TOLI-TOLI (Sulawesi Tengah)", "lat": 1.0389, "lon": 120.8145, "heightM": 4 }, { "id": 431, "name": "KOTA PALU", "nameEn": "KOTA PALU (Sulawesi Tengah)", "lat": -0.9052, "lon": 119.8722, "heightM": 17 }, { "id": 432, "name": "KAB. BOLAANG MONGONDOW", "nameEn": "KAB. BOLAANG MONGONDOW (Sulawesi Utara)", "lat": 0.7208, "lon": 123.987, "heightM": 1549 }, { "id": 433, "name": "KAB. BOLAANG MONGONDOW SELATAN", "nameEn": "KAB. BOLAANG MONGONDOW SELATAN (Sulawesi Utara)", "lat": 0.4533, "lon": 124.1796, "heightM": 280 }, { "id": 434, "name": "KAB. BOLAANG MONGONDOW TIMUR", "nameEn": "KAB. BOLAANG MONGONDOW TIMUR (Sulawesi Utara)", "lat": 0.7116, "lon": 124.4895, "heightM": 948 }, { "id": 435, "name": "KAB. BOLAANG MONGONDOW UTARA", "nameEn": "KAB. BOLAANG MONGONDOW UTARA (Sulawesi Utara)", "lat": 0.7599, "lon": 123.4849, "heightM": 304 }, { "id": 436, "name": "KAB. KEPULAUAN SANGIHE", "nameEn": "KAB. KEPULAUAN SANGIHE (Sulawesi Utara)", "lat": 3.5527, "lon": 125.5466, "heightM": 317 }, { "id": 437, "name": "KAB. KEPULAUAN SIAU TAGULANDANG BIARO", "nameEn": "KAB. KEPULAUAN SIAU TAGULANDANG BIARO (Sulawesi Utara)", "lat": 2.3495, "lon": 125.4203, "heightM": 391 }, { "id": 438, "name": "KAB. KEPULAUAN TALAUD", "nameEn": "KAB. KEPULAUAN TALAUD (Sulawesi Utara)", "lat": 4.2695, "lon": 126.8135, "heightM": 282 }, { "id": 439, "name": "KAB. MINAHASA", "nameEn": "KAB. MINAHASA (Sulawesi Utara)", "lat": 1.2152, "lon": 124.7979, "heightM": 813, "horizonMin": 4.5 }, { "id": 440, "name": "KAB. MINAHASA SELATAN", "nameEn": "KAB. MINAHASA SELATAN (Sulawesi Utara)", "lat": 1.0703, "lon": 124.4362, "heightM": 1294 }, { "id": 441, "name": "KAB. MINAHASA TENGGARA", "nameEn": "KAB. MINAHASA TENGGARA (Sulawesi Utara)", "lat": 0.9883, "lon": 124.7307, "heightM": 370 }, { "id": 442, "name": "KAB. MINAHASA UTARA", "nameEn": "KAB. MINAHASA UTARA (Sulawesi Utara)", "lat": 1.5333, "lon": 124.9999, "heightM": 222 }, { "id": 443, "name": "KOTA BITUNG", "nameEn": "KOTA BITUNG (Sulawesi Utara)", "lat": 1.4434, "lon": 125.1941, "heightM": 9 }, { "id": 444, "name": "KOTA KOTAMOBAGU", "nameEn": "KOTA KOTAMOBAGU (Sulawesi Utara)", "lat": 0.7352, "lon": 124.3154, "heightM": 237 }, { "id": 445, "name": "KOTA MANADO", "nameEn": "KOTA MANADO (Sulawesi Utara)", "lat": 1.49, "lon": 124.8408, "heightM": 10 }, { "id": 446, "name": "KOTA TOMOHON", "nameEn": "KOTA TOMOHON (Sulawesi Utara)", "lat": 1.3256, "lon": 124.8386, "heightM": 770, "horizonMin": 4.5 }, { "id": 447, "name": "KAB. MAJENE", "nameEn": "KAB. MAJENE (Sulawesi Barat)", "lat": -3.243, "lon": 118.8733, "heightM": 240 }, { "id": 448, "name": "KAB. MAMASA", "nameEn": "KAB. MAMASA (Sulawesi Barat)", "lat": -3.0004, "lon": 119.3209, "heightM": 1073, "horizonMin": 4.5 }, { "id": 449, "name": "KAB. MAMUJU", "nameEn": "KAB. MAMUJU (Sulawesi Barat)", "lat": -2.5394, "lon": 118.8889, "heightM": 294 }, { "id": 450, "name": "KAB. MAMUJU TENGAH", "nameEn": "KAB. MAMUJU TENGAH (Sulawesi Barat)", "lat": -2.0214, "lon": 119.5405, "heightM": 179 }, { "id": 451, "name": "KAB. MAMUJU UTARA", "nameEn": "KAB. MAMUJU UTARA (Sulawesi Barat)", "lat": -1.18, "lon": 119.37, "heightM": 11 }, { "id": 452, "name": "KAB. POLEWALI MANDAR", "nameEn": "KAB. POLEWALI MANDAR (Sulawesi Barat)", "lat": -3.3032, "lon": 119.1451, "heightM": 234 }, { "id": 453, "name": "KAB. BURU", "nameEn": "KAB. BURU (Maluku)", "lat": -3.3539, "lon": 127.1489, "heightM": 841 }, { "id": 454, "name": "KAB. BURU SELATAN", "nameEn": "KAB. BURU SELATAN (Maluku)", "lat": -3.4867, "lon": 126.8502, "heightM": 861 }, { "id": 455, "name": "KAB. KEPULAUAN ARU", "nameEn": "KAB. KEPULAUAN ARU (Maluku)", "lat": -6.2279, "lon": 134.4978, "heightM": 32 }, { "id": 456, "name": "KAB. MALUKU BARAT DAYA", "nameEn": "KAB. MALUKU BARAT DAYA (Maluku)", "lat": -7.7867, "lon": 127.7428, "heightM": 769 }, { "id": 457, "name": "KAB. MALUKU TENGAH", "nameEn": "KAB. MALUKU TENGAH (Maluku)", "lat": -3.1214, "lon": 128.96, "heightM": 1070 }, { "id": 458, "name": "KAB. MALUKU TENGGARA", "nameEn": "KAB. MALUKU TENGGARA (Maluku)", "lat": -5.7715, "lon": 132.7378, "heightM": 67 }, { "id": 459, "name": "KAB. MALUKU TENGGARA BARAT", "nameEn": "KAB. MALUKU TENGGARA BARAT (Maluku)", "lat": -7.97, "lon": 131.3, "heightM": 0 }, { "id": 460, "name": "KAB. SERAM BAGIAN BARAT", "nameEn": "KAB. SERAM BAGIAN BARAT (Maluku)", "lat": -3.1642, "lon": 128.4837, "heightM": 552 }, { "id": 461, "name": "KAB. SERAM BAGIAN TIMUR", "nameEn": "KAB. SERAM BAGIAN TIMUR (Maluku)", "lat": -3.4232, "lon": 130.3911, "heightM": 211 }, { "id": 462, "name": "KOTA AMBON", "nameEn": "KOTA AMBON (Maluku)", "lat": -3.6959, "lon": 128.1788, "heightM": 10 }, { "id": 463, "name": "KOTA TUAL", "nameEn": "KOTA TUAL (Maluku)", "lat": -5.5411, "lon": 132.7188, "heightM": 31 }, { "id": 464, "name": "KAB. HALMAHERA BARAT", "nameEn": "KAB. HALMAHERA BARAT (Maluku Utara)", "lat": 1.3631, "lon": 127.5738, "heightM": 324 }, { "id": 465, "name": "KAB. HALMAHERA TENGAH", "nameEn": "KAB. HALMAHERA TENGAH (Maluku Utara)", "lat": 0.3889, "lon": 127.8332, "heightM": 425 }, { "id": 466, "name": "KAB. HALMAHERA UTARA", "nameEn": "KAB. HALMAHERA UTARA (Maluku Utara)", "lat": 1.6179, "lon": 127.8585, "heightM": 402 }, { "id": 467, "name": "KAB. HALMAHERA SELATAN", "nameEn": "KAB. HALMAHERA SELATAN (Maluku Utara)", "lat": -1.5344, "lon": 127.7166, "heightM": 750 }, { "id": 468, "name": "KAB. KEPULAUAN SULA", "nameEn": "KAB. KEPULAUAN SULA (Maluku Utara)", "lat": -1.8625, "lon": 125.8306, "heightM": 224 }, { "id": 469, "name": "KAB. HALMAHERA TIMUR", "nameEn": "KAB. HALMAHERA TIMUR (Maluku Utara)", "lat": 1.0028, "lon": 128.2488, "heightM": 483 }, { "id": 470, "name": "KAB. PULAU MOROTAI", "nameEn": "KAB. PULAU MOROTAI (Maluku Utara)", "lat": 2.3129, "lon": 128.4419, "heightM": 371 }, { "id": 471, "name": "KAB. PULAU TALIABU", "nameEn": "KAB. PULAU TALIABU (Maluku Utara)", "lat": -1.8315, "lon": 124.33, "heightM": 231 }, { "id": 472, "name": "KOTA TERNATE", "nameEn": "KOTA TERNATE (Maluku Utara)", "lat": 0.7852, "lon": 127.3832, "heightM": 24 }, { "id": 473, "name": "KOTA TIDORE KEPULAUAN", "nameEn": "KOTA TIDORE KEPULAUAN (Maluku Utara)", "lat": 0.6787, "lon": 127.4483, "heightM": 28 }, { "id": 474, "name": "KOTA SOFIFI", "nameEn": "KOTA SOFIFI (Maluku Utara)", "lat": 0.73, "lon": 127.57, "heightM": 24 }, { "id": 475, "name": "KAB. ASMAT", "nameEn": "KAB. ASMAT (Papua)", "lat": -5.5314, "lon": 138.0397, "heightM": 24 }, { "id": 476, "name": "KAB. BIAK NUMFOR", "nameEn": "KAB. BIAK NUMFOR (Papua)", "lat": -1.1592, "lon": 136.0785, "heightM": 44 }, { "id": 477, "name": "KAB. BOVEN DIGOEL", "nameEn": "KAB. BOVEN DIGOEL (Papua)", "lat": -6.0392, "lon": 140.4299, "heightM": 36 }, { "id": 478, "name": "KAB. DEIYAI", "nameEn": "KAB. DEIYAI (Papua)", "lat": -4.1879, "lon": 136.4453, "heightM": 790, "horizonMin": 4.5 }, { "id": 479, "name": "KAB. DOGIYAI", "nameEn": "KAB. DOGIYAI (Papua)", "lat": -4.0048, "lon": 135.7167, "heightM": 2323, "horizonMin": 4.5 }, { "id": 480, "name": "KAB. INTAN JAYA", "nameEn": "KAB. INTAN JAYA (Papua)", "lat": -3.523, "lon": 136.7185, "heightM": 2881, "horizonMin": 4.5 }, { "id": 481, "name": "KAB. JAYAPURA", "nameEn": "KAB. JAYAPURA (Papua)", "lat": -3.0371, "lon": 140.447, "heightM": 263 }, { "id": 482, "name": "KAB. JAYAWIJAYA", "nameEn": "KAB. JAYAWIJAYA (Papua)", "lat": -4.1153, "lon": 138.965, "heightM": 1645, "horizonMin": 4.5 }, { "id": 483, "name": "KAB. KEEROM", "nameEn": "KAB. KEEROM (Papua)", "lat": -3.3336, "lon": 140.6727, "heightM": 288 }, { "id": 484, "name": "KAB. KEPULAUAN YAPEN", "nameEn": "KAB. KEPULAUAN YAPEN (Papua)", "lat": -1.7558, "lon": 136.3665, "heightM": 435 }, { "id": 485, "name": "KAB. LANNY JAYA", "nameEn": "KAB. LANNY JAYA (Papua)", "lat": -3.9977, "lon": 138.3731, "heightM": 2707, "horizonMin": 4.5 }, { "id": 486, "name": "KAB. MAMBERAMO RAYA", "nameEn": "KAB. MAMBERAMO RAYA (Papua)", "lat": -2.3957, "lon": 137.8169, "heightM": 400 }, { "id": 487, "name": "KAB. MAMBERAMO TENGAH", "nameEn": "KAB. MAMBERAMO TENGAH (Papua)", "lat": -3.5335, "lon": 139.0177, "heightM": 1293, "horizonMin": 4.5 }, { "id": 488, "name": "KAB. MAPPI", "nameEn": "KAB. MAPPI (Papua)", "lat": -6.3296, "lon": 139.2877, "heightM": 30 }, { "id": 489, "name": "KAB. MERAUKE", "nameEn": "KAB. MERAUKE (Papua)", "lat": -8.4903, "lon": 140.3956, "heightM": 5 }, { "id": 490, "name": "KAB. MIMIKA", "nameEn": "KAB. MIMIKA (Papua)", "lat": -4.5875, "lon": 136.9478, "heightM": 43 }, { "id": 491, "name": "KAB. NABIRE", "nameEn": "KAB. NABIRE (Papua)", "lat": -3.3468, "lon": 135.4503, "heightM": 48 }, { "id": 492, "name": "KAB. NDUGA", "nameEn": "KAB. NDUGA (Papua)", "lat": -4.4431, "lon": 138.2248, "heightM": 826 }, { "id": 493, "name": "KAB. PANIAI", "nameEn": "KAB. PANIAI (Papua)", "lat": -3.7426, "lon": 136.3778, "heightM": 1917, "horizonMin": 4.5 }, { "id": 494, "name": "KAB. PEGUNUNGAN BINTANG", "nameEn": "KAB. PEGUNUNGAN BINTANG (Papua)", "lat": -4.4755, "lon": 140.5577, "heightM": 1576, "horizonMin": 4.5 }, { "id": 495, "name": "KAB. PUNCAK", "nameEn": "KAB. PUNCAK (Papua)", "lat": -3.6256, "lon": 137.4892, "heightM": 2194, "horizonMin": 4.5 }, { "id": 496, "name": "KAB. PUNCAK JAYA", "nameEn": "KAB. PUNCAK JAYA (Papua)", "lat": -3.7009, "lon": 137.9649, "heightM": 1839, "horizonMin": 4.5 }, { "id": 497, "name": "KAB. SARMI", "nameEn": "KAB. SARMI (Papua)", "lat": -2.5563, "lon": 139.1077, "heightM": 993 }, { "id": 498, "name": "KAB. SUPIORI", "nameEn": "KAB. SUPIORI (Papua)", "lat": -0.7536, "lon": 135.635, "heightM": 39 }, { "id": 499, "name": "KAB. TOLIKARA", "nameEn": "KAB. TOLIKARA (Papua)", "lat": -3.4497, "lon": 138.3491, "heightM": 1203, "horizonMin": 4.5 }, { "id": 500, "name": "KAB. WAROPEN", "nameEn": "KAB. WAROPEN (Papua)", "lat": -2.7188, "lon": 136.6504, "heightM": 241 }, { "id": 501, "name": "KAB. YAHUKIMO", "nameEn": "KAB. YAHUKIMO (Papua)", "lat": -4.3739, "lon": 139.4648, "heightM": 3548, "horizonMin": 4.5 }, { "id": 502, "name": "KAB. YALIMO", "nameEn": "KAB. YALIMO (Papua)", "lat": -3.7353, "lon": 139.5506, "heightM": 1011, "horizonMin": 4.5 }, { "id": 503, "name": "KOTA JAYAPURA", "nameEn": "KOTA JAYAPURA (Papua)", "lat": -2.5388, "lon": 140.7037, "heightM": 80 }, { "id": 504, "name": "KAB. YAPEN WAROPEN", "nameEn": "KAB. YAPEN WAROPEN (Papua)", "lat": -1.89, "lon": 135.24, "heightM": 9 }, { "id": 505, "name": "KAB. FAKFAK", "nameEn": "KAB. FAKFAK (Papua Barat)", "lat": -3.2704, "lon": 132.3388, "heightM": 79 }, { "id": 506, "name": "KAB. KAIMANA", "nameEn": "KAB. KAIMANA (Papua Barat)", "lat": -3.5158, "lon": 133.8166, "heightM": 735 }, { "id": 507, "name": "KAB. MANOKWARI", "nameEn": "KAB. MANOKWARI (Papua Barat)", "lat": -0.9777, "lon": 133.7538, "heightM": 1218 }, { "id": 508, "name": "KAB. MANOKWARI SELATAN", "nameEn": "KAB. MANOKWARI SELATAN (Papua Barat)", "lat": -1.525, "lon": 134.071, "heightM": 666 }, { "id": 509, "name": "KAB. MAYBRAT", "nameEn": "KAB. MAYBRAT (Papua Barat)", "lat": -1.4039, "lon": 132.5871, "heightM": 131 }, { "id": 510, "name": "KAB. PEGUNUNGAN ARFAK", "nameEn": "KAB. PEGUNUNGAN ARFAK (Papua Barat)", "lat": -1.2612, "lon": 133.6492, "heightM": 1681, "horizonMin": 4.5 }, { "id": 511, "name": "KAB. RAJA AMPAT", "nameEn": "KAB. RAJA AMPAT (Papua Barat)", "lat": -0.7126, "lon": 130.8034, "heightM": 0 }, { "id": 512, "name": "KAB. SORONG", "nameEn": "KAB. SORONG (Papua Barat)", "lat": -1.1548, "lon": 131.5336, "heightM": 27 }, { "id": 513, "name": "KAB. SORONG SELATAN", "nameEn": "KAB. SORONG SELATAN (Papua Barat)", "lat": -1.6431, "lon": 132.255, "heightM": 61 }, { "id": 514, "name": "KAB. TAMBRAUW", "nameEn": "KAB. TAMBRAUW (Papua Barat)", "lat": -0.8501, "lon": 131.9744, "heightM": 1190 }, { "id": 515, "name": "KAB. TELUK BINTUNI", "nameEn": "KAB. TELUK BINTUNI (Papua Barat)", "lat": -2.1139, "lon": 133.5288, "heightM": 13 }, { "id": 516, "name": "KAB. TELUK WONDAMA", "nameEn": "KAB. TELUK WONDAMA (Papua Barat)", "lat": -2.6325, "lon": 134.5661, "heightM": 557 }, { "id": 517, "name": "KOTA SORONG", "nameEn": "KOTA SORONG (Papua Barat)", "lat": -0.8634, "lon": 131.2545, "heightM": 28 }];
  var kemenagPlaces_default = data;

  // src/data/generated/kemenagMethodPoints.ts
  var data2 = { "1": [4.158822, 96.124683, 0], "2": [3.737425, 96.834181, 0], "3": [5.300844, 95.601436, 0], "4": [4.634453, 95.580897, 0], "5": [3.257978, 97.179186, 0], "6": [2.284147, 97.787708, 0], "7": [4.260842, 98.060619, 0], "8": [4.632892, 96.842653, 1], "9": [3.484767, 97.810861, 0], "10": [4.949017, 97.772819, 0], "11": [5.041786, 97.322519, 0], "12": [4.725286, 96.870489, 1], "13": [5.197861, 96.702253, 0], "14": [3.997133, 97.338553, 1], "15": [4.175856, 96.306564, 0], "16": [5.380947, 95.957911, 0], "17": [5.232939, 96.261397, 0], "18": [2.479533, 96.380492, 0], "19": [5.553589, 95.317153, 0], "20": [4.469861, 97.971247, 0], "21": [5.179994, 97.141953, 0], "22": [5.893831, 95.324039, 0], "23": [2.653925, 98.001914, 0], "24": [2.978603, 99.629789, 0], "25": [3.1687, 99.417481, 0], "26": [2.747125, 98.314314, 1], "27": [3.558225, 98.880161, 0], "28": [2.261206, 98.747381, 1], "29": [3.104703, 98.497922, 1], "30": [2.094742, 99.833947, 0], "31": [1.895253, 100.083703, 0], "32": [2.568611, 99.642711, 0], "33": [3.762728, 98.449833, 0], "34": [0.860797, 99.562897, 0], "35": [1.229908, 97.652003, 0], "36": [0.999253, 97.494894, 0], "37": [0.568639, 97.819956, 0], "38": [1.397169, 98.354644, 0], "39": [1.054025, 99.732461, 0], "40": [1.507336, 99.624444, 0], "41": [2.541672, 98.323686, 1], "42": [2.606658, 98.695369, 1], "43": [3.505692, 99.112097, 0], "44": [2.667269, 98.938253, 1], "45": [1.60125, 99.273408, 0], "46": [1.6825, 98.832778, 0], "47": [2.020978, 98.964744, 1], "48": [2.331622, 99.051281, 1], "49": [3.608075, 98.497386, 0], "50": [1.293719, 97.609681, 0], "51": [3.575219, 98.687261, 0], "52": [1.373733, 99.270508, 0], "53": [2.954056, 99.057267, 0], "54": [1.737978, 98.778486, 0], "55": [2.965128, 99.800419, 0], "56": [3.329433, 99.159997, 0], "57": [-0.314994, 100.030672, 0], "58": [-0.955692, 101.5014, 0], "59": [-2.042092, 99.582489, 0], "60": [-0.150794, 100.663861, 0], "61": [-0.632678, 100.278378, 0], "62": [0.138778, 100.165589, 0], "63": [0.107381, 99.823317, 0], "64": [-1.345306, 100.579028, 0], "65": [-0.660803, 100.931114, 0], "66": [-0.95215, 100.621067, 1], "67": [-1.550528, 101.249608, 1], "68": [-0.465408, 100.592119, 0], "69": [-0.304883, 100.372511, 1], "70": [-0.924178, 100.362067, 0], "71": [-0.465408, 100.401786, 1], "72": [-0.628631, 100.119672, 0], "73": [-0.224383, 100.634933, 0], "74": [-0.677189, 100.774469, 0], "75": [-0.796106, 100.663303, 0], "76": [1.470703, 102.106217, 0], "77": [-0.329242, 103.156422, 0], "78": [-0.390817, 102.440158, 0], "79": [0.34675, 101.027475, 0], "80": [1.014375, 102.712981, 0], "81": [-0.521325, 101.534456, 0], "82": [0.401592, 101.857536, 0], "83": [2.161464, 100.802856, 0], "84": [0.895894, 100.308294, 0], "85": [0.812025, 102.028864, 0], "86": [1.580994, 101.386047, 0], "87": [0.526444, 101.450622, 0], "88": [1.086897, 104.503594, 0], "89": [1.025586, 103.390542, 0], "90": [3.216881, 106.215886, 0], "91": [-0.229836, 104.608583, 0], "92": [3.952633, 108.383442, 0], "93": [1.126472, 104.052956, 0], "94": [0.927883, 104.442842, 0], "95": [0.983333, 107.55, 0], "96": [0.8, 105.266667, 0], "97": [2.5, 109.016667, 0], "98": [3, 107.783333, 0], "99": [4.683333, 107.933333, 0], "100": [-1.711572, 103.254767, 0], "101": [-1.483028, 102.115139, 0], "102": [-1.967922, 101.356194, 1], "103": [-2.068672, 102.272053, 0], "104": [-1.454342, 103.510728, 0], "105": [-2.302811, 102.724225, 0], "106": [-0.819328, 103.463925, 0], "107": [-1.127439, 103.854494, 0], "108": [-1.488803, 102.442583, 0], "109": [-1.594103, 103.608219, 0], "110": [-2.066189, 101.393747, 1], "111": [-4.455819, 102.906203, 0], "112": [-3.746419, 102.424928, 0], "113": [-3.44005, 102.197158, 0], "114": [-4.784736, 103.344983, 0], "115": [-3.641372, 102.574283, 1], "116": [-3.119861, 102.199772, 0], "117": [-2.57795, 101.117383, 0], "118": [-3.479042, 102.525761, 1], "119": [-4.074806, 102.585561, 0], "120": [-3.800139, 102.259069, 0], "121": [-2.913886, 104.406908, 0], "122": [-3.594175, 103.936414, 0], "123": [-3.788739, 103.539489, 0], "124": [-3.654603, 103.776589, 0], "125": [-2.885594, 103.836003, 0], "126": [-3.241861, 103.011133, 0], "127": [-2.708525, 102.909769, 0], "128": [-3.190642, 104.682131, 0], "129": [-3.393231, 104.8337, 0], "130": [-4.121428, 104.170986, 0], "131": [-4.533492, 104.073839, 0], "132": [-4.315858, 104.346142, 0], "133": [-3.272786, 103.824094, 0], "134": [-3.297061, 102.861031, 0], "135": [-4.021325, 103.250314, 1], "136": [-2.987903, 104.760353, 0], "137": [-3.423136, 104.241656, 0], "138": [-1.881214, 106.103844, 0], "139": [-2.055197, 105.180892, 0], "140": [-3.019775, 106.5085, 0], "141": [-2.490061, 106.409147, 0], "142": [-2.741544, 107.637911, 0], "143": [-2.8532, 108.294708, 0], "144": [-2.129667, 106.111869, 0], "145": [-4.980283, 105.211522, 0], "146": [-4.819006, 104.879611, 0], "147": [-5.7169, 105.587033, 0], "148": [-5.036339, 104.082622, 1], "149": [-5.066431, 105.550794, 0], "150": [-3.873097, 105.427803, 0], "151": [-5.400539, 105.087161, 0], "152": [-5.186858, 103.933419, 0], "153": [-5.348033, 104.971894, 0], "154": [-4.494647, 105.220203, 0], "155": [-4.502331, 105.090758, 0], "156": [-5.475847, 104.623053, 0], "157": [-4.533767, 104.480886, 0], "158": [-5.429342, 105.259908, 0], "159": [-5.114656, 105.306697, 0], "160": [-6.35985, 106.245331, 0], "161": [-6.308789, 106.104303, 0], "162": [-6.120214, 106.173244, 0], "163": [-6.278092, 106.485283, 0], "164": [-6.015103, 106.048811, 0], "165": [-6.116767, 106.15635, 0], "166": [-6.169758, 106.638886, 0], "167": [-6.283825, 106.713994, 0], "168": [-7.020611, 107.528658, 1], "169": [-6.848839, 107.517878, 1], "170": [-6.364439, 107.172344, 0], "171": [-6.480247, 106.82325, 0], "172": [-7.326619, 108.350964, 0], "173": [-6.820839, 107.139322, 0], "174": [-6.763697, 108.478189, 0], "175": [-7.216172, 107.900806, 1], "176": [-6.326908, 108.321944, 0], "177": [-6.310433, 107.292294, 0], "178": [-6.9818, 108.476306, 1], "179": [-6.83545, 108.219856, 0], "180": [-7.701536, 108.494097, 0], "181": [-6.555756, 107.440983, 0], "182": [-6.570533, 107.760797, 0], "183": [-6.988192, 106.55045, 0], "184": [-6.859681, 107.91975, 0], "185": [-7.349869, 108.109647, 0], "186": [-6.921583, 107.605997, 1], "187": [-7.369569, 108.540939, 0], "188": [-6.240728, 106.999644, 0], "189": [-6.6073, 106.771953, 1], "190": [-6.872781, 107.541642, 1], "191": [-6.709975, 108.558319, 0], "192": [-6.383983, 106.771953, 0], "193": [-6.921133, 106.925247, 1], "194": [-7.325903, 108.219856, 0], "195": [-6.170089, 106.83105, 0], "196": [-5.745378, 106.613197, 0], "197": [-7.396008, 109.693942, 0], "198": [-7.424397, 109.229156, 0], "199": [-6.907708, 109.729333, 0], "200": [-6.968892, 111.412247, 0], "201": [-7.531683, 110.596922, 0], "202": [-6.870658, 109.036069, 0], "203": [-7.727242, 109.008625, 0], "204": [-6.894492, 110.637247, 0], "205": [-7.081033, 110.916183, 0], "206": [-6.591058, 110.666625, 0], "207": [-7.594261, 110.938569, 0], "208": [-7.668714, 109.650117, 0], "209": [-6.922667, 110.202794, 0], "210": [-7.689836, 110.616592, 0], "211": [-6.804136, 110.832528, 0], "212": [-7.560331, 110.220228, 0], "213": [-6.753642, 111.039119, 0], "214": [-7.026558, 109.590094, 0], "215": [-6.890581, 109.379614, 0], "216": [-7.388947, 109.362072, 0], "217": [-7.711961, 110.007653, 0], "218": [-6.705708, 111.347869, 0], "219": [-7.13505, 110.408764, 0], "220": [-7.428658, 111.017278, 0], "221": [-7.686197, 110.843603, 0], "222": [-6.974644, 109.138753, 0], "223": [-7.316414, 110.174489, 1], "224": [-7.81455, 110.924903, 0], "225": [-7.359225, 109.900936, 1], "226": [-7.477133, 110.216839, 0], "227": [-6.890161, 109.675128, 0], "228": [-7.329656, 110.498686, 1], "229": [-6.983531, 110.445283, 0], "230": [-7.574542, 110.826714, 0], "231": [-6.8674, 109.137061, 0], "232": [-7.879486, 110.331803, 0], "233": [-7.964164, 110.599736, 0], "234": [-7.867225, 110.148422, 0], "235": [-7.71445, 110.355253, 0], "236": [-7.786258, 110.36915, 0], "237": [-7.029114, 112.746303, 0], "238": [-8.209547, 114.372633, 0], "239": [-8.129847, 112.217844, 0], "240": [-7.149406, 111.880753, 0], "241": [-7.912678, 113.820881, 0], "242": [-7.166475, 112.613897, 0], "243": [-8.168456, 113.700539, 0], "244": [-7.5568, 112.232217, 0], "245": [-7.819372, 112.041536, 0], "246": [-7.12015, 112.414414, 0], "247": [-8.134594, 113.223261, 0], "248": [-7.548297, 111.660725, 0], "249": [-7.656061, 111.327086, 0], "250": [-8.140072, 112.561792, 0], "251": [-7.520306, 112.559089, 0], "252": [-7.602567, 111.900061, 0], "253": [-7.402833, 111.443153, 0], "254": [-8.194481, 111.101372, 0], "255": [-7.160364, 113.481431, 0], "256": [-7.597558, 112.783392, 0], "257": [-7.871289, 111.460167, 0], "258": [-7.760319, 113.415389, 0], "259": [-7.194803, 113.251803, 0], "260": [-7.445817, 112.716381, 0], "261": [-7.706944, 114.004392, 0], "262": [-7.007933, 113.858794, 0], "263": [-8.049419, 111.709381, 0], "264": [-6.895022, 112.064008, 0], "265": [-8.064631, 111.899781, 0], "266": [-7.870147, 112.526344, 1], "267": [-8.098008, 112.164031, 0], "268": [-7.826931, 112.010019, 0], "269": [-7.629217, 111.515294, 0], "270": [-7.9824, 112.629719, 0], "271": [-7.463244, 112.430911, 0], "272": [-7.641303, 112.905689, 0], "273": [-7.743997, 113.214781, 0], "274": [-7.336486, 112.714983, 0], "275": [-8.60215, 115.178789, 0], "276": [-8.463131, 115.354231, 0], "277": [-8.105836, 115.089069, 0], "278": [-8.542981, 115.324956, 0], "279": [-8.343717, 114.569494, 0], "280": [-8.455186, 115.598239, 0], "281": [-8.53695, 115.402972, 0], "282": [-8.540869, 115.124553, 0], "283": [-8.658361, 115.213506, 0], "284": [-8.5062, 118.619586, 0], "285": [-8.539728, 118.457756, 0], "286": [-8.668533, 116.135183, 0], "287": [-8.7026, 116.267583, 0], "288": [-8.650731, 116.538267, 0], "289": [-8.354353, 116.158556, 0], "290": [-8.502778, 117.425225, 0], "291": [-8.753417, 116.850989, 0], "292": [-8.4531, 118.729531, 0], "293": [-8.579892, 116.100719, 0], "294": [-8.217303, 124.515722, 0], "295": [-9.105256, 124.895686, 0], "296": [-8.854108, 121.654553, 0], "297": [-8.344117, 122.981789, 0], "298": [-10.091525, 123.855453, 0], "299": [-8.372281, 123.416858, 1], "300": [-9.563769, 124.908475, 0], "301": [-8.619669, 120.462208, 1], "302": [-8.492908, 119.883894, 0], "303": [-8.818658, 120.613278, 0], "304": [-8.788364, 120.971733, 1], "305": [-8.51975, 121.295714, 0], "306": [-10.7271, 123.048006, 0], "307": [-10.456053, 121.876794, 0], "308": [-8.619111, 122.21675, 0], "309": [-9.633714, 119.410425, 0], "310": [-9.393892, 119.221394, 0], "311": [-9.590553, 119.576928, 0], "312": [-9.645014, 120.257689, 0], "313": [-9.861703, 124.271275, 1], "314": [-9.496464, 124.477303, 0], "315": [-10.164628, 123.579492, 0], "316": [0.826297, 109.483086, 0], "317": [0.87115, 112.923472, 0], "318": [-1.241325, 109.949217, 0], "319": [-1.838361, 109.974275, 0], "320": [-0.130575, 109.407578, 0], "321": [0.380658, 109.953361, 0], "322": [-0.331411, 111.736608, 0], "323": [0.333333, 109.1, 0], "324": [1.361431, 109.307006, 0], "325": [0.124511, 110.602264, 0], "326": [6711e-6, 110.954794, 0], "327": [-0.075769, 111.495356, 0], "328": [0.041372, 109.336361, 0], "329": [0.910725, 108.983333, 0], "330": [-2.353572, 115.468331, 0], "331": [-3.392931, 114.842347, 0], "332": [-2.98455, 114.774856, 0], "333": [-2.785292, 115.268303, 0], "334": [-2.581575, 115.38275, 0], "335": [-2.420458, 115.254697, 0], "336": [-3.241669, 116.2265, 0], "337": [-2.181444, 115.43955, 0], "338": [-3.450806, 116.001892, 0], "339": [-3.799403, 114.764328, 0], "340": [-2.930711, 115.161336, 0], "341": [-3.461231, 114.824431, 0], "342": [-3.318894, 114.591278, 0], "343": [-1.719683, 114.845036, 0], "344": [-2.117917, 115.171394, 0], "345": [-0.959503, 114.893219, 0], "346": [-1.10055, 113.867022, 0], "347": [-2.964758, 114.4159, 0], "348": [-1.913344, 113.391289, 0], "349": [-2.671253, 111.636872, 0], "350": [-2.545267, 112.963453, 0], "351": [-2.140594, 111.370394, 0], "352": [-0.64075, 114.568686, 0], "353": [-2.750453, 114.261808, 0], "354": [-2.735872, 111.166511, 0], "355": [-3.381833, 112.550578, 0], "356": [-2.230647, 113.890061, 0], "357": [2.150967, 117.504122, 0], "358": [-0.233256, 115.686208, 0], "359": [-0.413042, 116.986703, 0], "360": [0.521731, 117.610244, 0], "361": [0.501661, 115.270442, 0], "362": [-1.910453, 116.198958, 0], "363": [-1.301, 116.736944, 0], "364": [-1.276833, 116.829181, 0], "365": [0.119297, 117.485983, 0], "366": [-0.502328, 117.120286, 0], "367": [2.843894, 117.364947, 0], "368": [3.586633, 116.604114, 0], "369": [4.141833, 117.648475, 0], "370": [3.608878, 116.907794, 0], "371": [3.298542, 117.619881, 0], "372": [0.528375, 122.343978, 0], "373": [0.551422, 123.138411, 0], "374": [0.626439, 122.98015, 0], "375": [0.835725, 122.915669, 0], "376": [0.4687, 121.931436, 0], "377": [0.537794, 123.060314, 0], "378": [-5.545839, 119.946047, 0], "379": [-4.407042, 119.619578, 0], "380": [-4.534258, 120.328956, 0], "381": [-5.553472, 120.193039, 0], "382": [-3.562847, 119.77355, 0], "383": [-5.202192, 119.450625, 0], "384": [-5.676169, 119.739575, 0], "385": [-6.117672, 120.459944, 0], "386": [-3.392308, 120.367239, 0], "387": [-2.638686, 121.085361, 0], "388": [-2.553378, 120.327597, 0], "389": [-5.0065, 119.573636, 0], "390": [-4.837197, 119.545103, 0], "391": [-3.810158, 119.651075, 0], "392": [-3.921406, 119.786356, 0], "393": [-5.124306, 120.255558, 0], "394": [-4.349814, 119.886317, 0], "395": [-5.420642, 119.441536, 0], "396": [-3.106583, 119.852694, 1], "397": [-2.968553, 119.898622, 1], "398": [-4.140114, 120.031289, 0], "399": [-5.130419, 119.419731, 0], "400": [-2.99455, 120.191964, 0], "401": [-4.009689, 119.636308, 0], "402": [-4.74745, 122.010039, 0], "403": [-5.499797, 122.845553, 0], "404": [-5.58985, 122.596472, 0], "405": [-5.291686, 122.496133, 0], "406": [-4.784164, 123.180317, 0], "407": [-4.059517, 121.591728, 0], "408": [-4.026081, 121.921417, 0], "409": [-3.498592, 120.874111, 0], "410": [-3.854381, 122.049825, 0], "411": [-4.027353, 123.989036, 0], "412": [-4.345006, 122.197167, 0], "413": [-3.514778, 122.108358, 0], "414": [-4.837686, 122.728567, 0], "415": [-4.790064, 122.492744, 0], "416": [-5.324697, 123.535956, 0], "417": [-5.456975, 122.605608, 0], "418": [-3.966047, 122.516603, 0], "419": [-0.941914, 122.790722, 0], "420": [-1.308625, 123.292233, 0], "421": [-1.589664, 123.50135, 0], "422": [1.156564, 121.438128, 0], "423": [-0.667594, 119.742033, 0], "424": [-2.543975, 121.971439, 0], "425": [-1.993306, 121.338686, 0], "426": [-0.805378, 120.175547, 0], "427": [-1.390053, 120.755531, 0], "428": [-0.901408, 119.874558, 0], "429": [-0.867942, 121.585778, 0], "430": [1.039539, 120.818211, 0], "431": [-0.893969, 119.852544, 0], "432": [0.875817, 124.011083, 0], "433": [0.381911, 123.984253, 0], "434": [0.764167, 124.614528, 0], "435": [0.906561, 123.265108, 0], "436": [3.608819, 125.487878, 0], "437": [2.741994, 125.360328, 0], "438": [4.005619, 126.677083, 0], "439": [1.296289, 124.913261, 1], "440": [1.183689, 124.569039, 0], "441": [1.054689, 124.801581, 0], "442": [1.429306, 124.976322, 0], "443": [1.434714, 125.129719, 0], "444": [0.737333, 124.316653, 0], "445": [1.487767, 124.843094, 0], "446": [1.318958, 124.837653, 1], "447": [-3.549058, 118.958464, 0], "448": [-2.941875, 119.376408, 1], "449": [-2.674944, 118.888372, 0], "450": [-2.092411, 119.488786, 0], "451": [-1.174264, 119.362272, 0], "452": [-3.413956, 119.317097, 0], "453": [-3.257797, 127.099028, 0], "454": [-3.792356, 126.841225, 0], "455": [-5.760944, 134.232183, 0], "456": [-8.170483, 127.78875, 0], "457": [-3.304642, 128.9592, 0], "458": [-5.649264, 132.733517, 0], "459": [-7.974636, 131.303894, 0], "460": [-3.063167, 128.188583, 0], "461": [-3.102439, 130.485975, 0], "462": [-3.696583, 128.177411, 0], "463": [-5.650456, 132.736797, 0], "464": [1.0656, 127.467208, 0], "465": [0.330928, 127.877897, 0], "466": [1.725839, 128.009983, 0], "467": [-0.624456, 127.476958, 0], "468": [-2.062692, 125.980042, 0], "469": [0.694217, 128.294839, 0], "470": [2.045469, 128.362392, 0], "471": [-1.948825, 124.383914, 0], "472": [0.798533, 127.385392, 0], "473": [0.651733, 127.444842, 0], "474": [0.739617, 127.570833, 0], "475": [-5.531769, 138.100164, 0], "476": [-1.185733, 136.087214, 0], "477": [-6.098031, 140.296892, 0], "478": [-4.040994, 136.278642, 1], "479": [-4.039189, 136.025492, 1], "480": [-3.739444, 137.039211, 3], "481": [-2.534256, 140.458503, 0], "482": [-4.09945, 138.941811, 1], "483": [-2.906408, 140.750031, 0], "484": [-1.885267, 136.24155, 0], "485": [-3.92675, 138.463819, 3], "486": [-2.329503, 138.044394, 0], "487": [-3.666381, 139.060814, 1], "488": [-6.528558, 139.320031, 0], "489": [-8.493883, 140.400625, 0], "490": [-4.547119, 136.891503, 0], "491": [-3.365878, 135.493917, 0], "492": [-4.606072, 138.382561, 0], "493": [-3.931442, 136.373286, 3], "494": [-4.904053, 140.632986, 1], "495": [-4.001281, 137.628653, 3], "496": [-3.729436, 137.966694, 3], "497": [-1.878783, 138.754436, 0], "498": [-0.734256, 135.736661, 0], "499": [-3.688753, 138.4809, 1], "500": [-2.245225, 136.376722, 0], "501": [-4.494558, 139.495653, 1], "502": [-3.818219, 139.406989, 1], "503": [-2.544719, 140.699122, 0], "504": [-1.566667, 135.35, 0], "505": [-2.9321, 132.295903, 0], "506": [-3.624094, 133.705206, 0], "507": [-0.862633, 134.072569, 0], "508": [-1.511319, 134.193072, 0], "509": [-1.158608, 132.465525, 0], "510": [-1.393364, 133.873875, 3], "511": [-0.423972, 130.820092, 0], "512": [-1.006853, 131.335983, 0], "513": [-1.442967, 132.012031, 0], "514": [-0.501803, 132.084889, 0], "515": [-2.110956, 133.523636, 0], "516": [-2.813244, 134.532119, 0], "517": [-0.882028, 131.282006, 0] };
  var kemenagMethodPoints_default = data2;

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

  // src/authorities/indonesia.ts
  var AUTHORITY = "indonesia";
  var WITA = /* @__PURE__ */ new Set([
    "Kalimantan Selatan",
    "Kalimantan Timur",
    "Kalimantan Utara",
    "Bali",
    "Nusa Tenggara Barat",
    "Nusa Tenggara Timur",
    "Sulawesi Barat",
    "Sulawesi Selatan",
    "Sulawesi Tengah",
    "Sulawesi Tenggara",
    "Sulawesi Utara",
    "Gorontalo"
  ]);
  var WIT = /* @__PURE__ */ new Set(["Maluku", "Maluku Utara", "Papua", "Papua Barat"]);
  function indonesiaZone(province) {
    if (WIT.has(province)) return "Asia/Jayapura";
    if (WITA.has(province)) return "Asia/Makassar";
    return "Asia/Jakarta";
  }
  function buildPlaces() {
    return kemenagPlaces_default.map((c) => {
      var _a, _b, _c, _d, _e, _f;
      const key = String(c.id);
      const province = (_c = (_b = /\(([^)]*)\)\s*$/.exec((_a = c.nameEn) != null ? _a : "")) == null ? void 0 : _b[1]) != null ? _c : "";
      const p = kemenagMethodPoints_default[key];
      return {
        authority: AUTHORITY,
        id: `${AUTHORITY}:${key}`,
        key,
        name: (_d = c.nameEn) != null ? _d : c.name,
        country: "ID",
        lat: (_e = p == null ? void 0 : p[0]) != null ? _e : c.lat,
        lon: (_f = p == null ? void 0 : p[1]) != null ? _f : c.lon,
        tz: indonesiaZone(province),
        highland: p ? (p[2] & 1) !== 0 : false,
        twilightDip: p ? (p[2] & 2) !== 0 : false,
        ...p && p.length >= 5 ? { afternoon: [p[3], p[4]] } : {}
      };
    });
  }
  var indonesia = registerAuthority({
    authority: AUTHORITY,
    revision: METHOD_REVISION.indonesia,
    places: buildPlaces(),
    corrections: corrections_default,
    certification: certification_default,
    description: {
      name: "Indonesia \u2014 Kemenag (Ministry of Religious Affairs)",
      method: "The precise apparent sun (VSOP87, as JPL\u2019s to a tenth of a second) taken at each prayer\u2019s own moment, without \u0394T; each regency at the ministry\u2019s own coordinates; Fajr 20\xB0, Isha 18\xB0; sunrise and Maghrib at \u22121\xB0 (\u22122\xB0 in the highland class); Asr when the shadow is its length plus the noon shadow, the noon shadow from the declination at 00:00 UT; every time rounded up after a margin of two minutes (three for Dhuhr, minus three for sunrise).",
      countries: ["ID"],
      parameters: {
        fajrAngle: 20,
        ishaAngle: 18,
        sunriseAltitude: "\u22121\xB0, or \u22122\xB0 in the highland class (Place.highland); the highland degree on Fajr and Isha too where Place.twilightDip",
        asrShadow: 1,
        asrNoonShadow: "from the declination at 00:00 UT of the day",
        "margin.fajr": 2,
        "margin.sunrise": -3,
        "margin.dhuhr": 3,
        "margin.asr": 2,
        "margin.maghrib": 2,
        "margin.isha": 2,
        rounding: "up to the minute, after the margin",
        sun: "VSOP87 apparent sun (src/sun/preciseSun.ts), iterated at each prayer, Universal Time taken for the ephemeris\u2019 time (no \u0394T)"
      },
      sources: [{ title: "Kemenag \u2014 Jadwal Shalat", url: "https://bimasislam.kemenag.go.id/jadwalshalat" }],
      spec: "docs/methods.md#indonesia"
    }
  });
  var places = indonesia.places;

  // src/core/compute.ts
  var import_sweden = __toESM(require_method());
  var import_morocco = __toESM(require_method());
  var import_algeria = __toESM(require_method());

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

  // src/methods/indonesia.ts
  var RAD = Math.PI / 180;
  var DAY_MS = 864e5;
  var ITERATIONS = 3;
  var MARGIN = { fajr: 2, sunrise: -3, dhuhr: 3, asr: 2, maghrib: 2, isha: 2 };
  var ASR_ITERATIONS = 4;
  function kemenagRawMinutes(latitude, longitude, year, month, day, opts = {}) {
    var _a;
    const d0 = (Date.UTC(year, month, day) - Date.UTC(2e3, 0, 1)) / DAY_MS - 0.5;
    const at = (t) => preciseApparentSun(d0 + t / 1440, 0);
    let noon = 720 - 4 * longitude;
    for (let i = 0; i < ITERATIONS; i++) noon = 720 - 4 * longitude - at(noon).eot;
    const sp = Math.sin(latitude * RAD);
    const cp = Math.cos(latitude * RAD);
    const hourAngle = (alt, dec) => {
      const c = (Math.sin(alt * RAD) - sp * Math.sin(dec)) / (cp * Math.cos(dec));
      return Math.abs(c) <= 1 ? 4 * Math.acos(c) / RAD : NaN;
    };
    const event = (alt, sign, start) => {
      let t = start;
      for (let i = 0; i < ITERATIONS; i++) {
        const { dec, eot } = at(t);
        t = 720 - 4 * longitude - eot + sign * hourAngle(alt, dec);
        if (!Number.isFinite(t)) return NaN;
      }
      return t;
    };
    const twilight = opts.twilightDip ? 1 : 0;
    const horizon = opts.highland ? -2 : -1;
    const shadowDec = at(0).dec;
    const asrAlt = Math.atan(1 / (((_a = opts.asrShadow) != null ? _a : 1) + Math.tan(Math.abs(latitude * RAD - shadowDec)))) / RAD;
    let asr = noon + 200;
    for (let i = 0; i < ASR_ITERATIONS; i++) {
      const { dec, eot } = at(asr);
      asr = 720 - 4 * longitude - eot + hourAngle(asrAlt, dec);
    }
    return {
      fajr: event(-20 - twilight, -1, noon - 420) + MARGIN.fajr,
      sunrise: event(horizon, -1, noon - 360) + MARGIN.sunrise,
      dhuhr: noon + MARGIN.dhuhr,
      asr: asr + MARGIN.asr,
      maghrib: event(horizon, 1, noon + 360) + MARGIN.maghrib,
      isha: event(-18 - twilight, 1, noon + 420) + MARGIN.isha
    };
  }
  function kemenagTimes(latitude, longitude, year, month, day, opts = {}) {
    const r = kemenagRawMinutes(latitude, longitude, year, month, day, opts);
    if (opts.afternoon) {
      const pm = kemenagRawMinutes(opts.afternoon[0], opts.afternoon[1], year, month, day, opts);
      r.asr = pm.asr;
      r.maghrib = pm.maghrib;
      r.isha = pm.isha;
    }
    const all = [r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha];
    if (!all.every(Number.isFinite)) return null;
    const start = Date.UTC(year, month, day);
    const at = (m) => new Date(start + Math.ceil(m - 1e-9) * 6e4);
    return { fajr: at(r.fajr), sunrise: at(r.sunrise), dhuhr: at(r.dhuhr), asr: at(r.asr), maghrib: at(r.maghrib), isha: at(r.isha) };
  }

  // src/core/compute.ts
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
        const t = place.authority === "mjc" ? (0, import_mjc.mjcTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "srilanka" ? (0, import_srilanka.srilankaTimes)(place.lat, place.lon, year, month, day, (_a = place.prayerMinutes) != null ? _a : [0, 0, 0, 0, 0, 0, 0], shadow) : place.authority === "oman" ? (0, import_oman.omanTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "maldives" ? (0, import_maldives.maldivesTimes)(place.lat, place.lon, year, month, day, (_b = place.prayerMinutes) != null ? _b : [0, 0, 0, 0, 0, 0], shadow) : place.authority === "norway" ? (0, import_norway.norwayTimes)(place.lat, place.lon, year, month, day) : place.authority === "saudi" ? (0, import_saudi.saudiTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tunisia" ? (0, import_tunisia.tunisiaTimes)(place.lat, place.lon, year, month, day, shadow, (0, import_tunisia.tunisiaTwilightDip)(place, year), place.dipMaghribDeg) : place.authority === "morocco" ? (0, import_morocco.moroccoTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg) : place.authority === "algeria" ? (0, import_algeria.algeriaTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kazakhstan" ? (0, import_kazakhstan.kazakhstanTimes)(place.lat, place.lon, year, month, day) : place.authority === "egypt" ? (0, import_egypt.egyptTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "brunei" ? (0, import_brunei.bruneiTimes)(place.lon, year, month, day, shadow) : place.authority === "qatar" ? (0, import_qatar.qatarTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kuwait" ? (0, import_kuwait.kuwaitTimes)(place.lon, year, month, day, shadow) : place.authority === "jordan" ? (0, import_jordan.jordanTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "tatarstan" ? (0, import_tatarstan.tatarstanTimes)(place.lat, place.lon, year, month, day, place.dipDeg) : place.authority === "cdum" ? (0, import_cdum.cdumTimes)(place.lat, place.lon, year, month, day) : place.authority === "albania" ? (0, import_albania.albaniaTimes)(place.lon, year, month, day, shadow) : place.authority === "bulgaria" ? (0, import_bulgaria.bulgariaTimes)(place.lon, year, month, day, shadow) : place.authority === "banuri" ? (0, import_banuri.banuriTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "wifaq" ? (0, import_wifaq.wifaqTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tehran" ? (0, import_tehran.tehranTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "uae" ? (0, import_uae.uaeTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "turkiyetakvimi" ? (0, import_turkiyeTakvimi.takvimTimes)(place.lat, place.lon, year, month, day, place.temkin, shadow) : kemenagTimes(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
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
  var pack_entry_default = makePack("indonesia", places);
  return __toCommonJS(pack_entry_exports);
})();
