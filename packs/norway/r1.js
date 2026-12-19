/* mihrab-methods — method pack: norway, revision 1. Built from src/ by tools/packs.ts; do not edit. MPL-2.0. */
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

  // src/data/generated/norwayPlaces.ts
  var data = [{ "id": "NO0301", "name": "Oslo", "lat": 59.972397, "lon": 10.775729 }, { "id": "NO1101", "name": "Eigersund", "lat": 58.403436, "lon": 5.925972 }, { "id": "NO1103", "name": "Stavanger", "lat": 59.102013, "lon": 5.71261 }, { "id": "NO1106", "name": "Haugesund", "lat": 59.468248, "lon": 5.082381 }, { "id": "NO1108", "name": "Sandnes", "lat": 58.983132, "lon": 6.394641 }, { "id": "NO1111", "name": "Sokndal", "lat": 58.217419, "lon": 6.13017 }, { "id": "NO1112", "name": "Lund", "lat": 58.46402, "lon": 6.457286 }, { "id": "NO1114", "name": "Bjerkreim", "lat": 58.654556, "lon": 6.158869 }, { "id": "NO1119", "name": "H\xE5", "lat": 58.518408, "lon": 5.567445 }, { "id": "NO1120", "name": "Klepp", "lat": 58.732667, "lon": 5.35433 }, { "id": "NO1121", "name": "Time", "lat": 58.707422, "lon": 5.751221 }, { "id": "NO1122", "name": "Gjesdal", "lat": 58.831209, "lon": 6.277084 }, { "id": "NO1124", "name": "Sola", "lat": 58.882082, "lon": 5.356253 }, { "id": "NO1127", "name": "Randaberg", "lat": 59.021067, "lon": 5.564875 }, { "id": "NO1130", "name": "Strand", "lat": 59.020314, "lon": 6.015425 }, { "id": "NO1133", "name": "Hjelmeland", "lat": 59.203514, "lon": 6.406205 }, { "id": "NO1134", "name": "Suldal", "lat": 59.543275, "lon": 6.556934 }, { "id": "NO1135", "name": "Sauda", "lat": 59.704566, "lon": 6.462093 }, { "id": "NO1144", "name": "Kvits\xF8y", "lat": 59.019046, "lon": 5.299569 }, { "id": "NO1145", "name": "Bokn", "lat": 59.192524, "lon": 5.475701 }, { "id": "NO1146", "name": "Tysv\xE6r", "lat": 59.357911, "lon": 5.648517 }, { "id": "NO1149", "name": "Karm\xF8y - Kopervik - Skudeneshavn - \xC5krehamn", "lat": 59.230289, "lon": 5.15361 }, { "id": "NO1151", "name": "Utsira", "lat": 59.253717, "lon": 4.720103 }, { "id": "NO1160", "name": "Vindafjord", "lat": 59.581121, "lon": 5.758197 }, { "id": "NO1505", "name": "Kristiansund", "lat": 63.216819, "lon": 7.545258 }, { "id": "NO1506", "name": "Molde", "lat": 62.601625, "lon": 8.13862 }, { "id": "NO1508", "name": "\xC5lesund", "lat": 62.767125, "lon": 6.168668 }, { "id": "NO1511", "name": "Vanylven", "lat": 62.087486, "lon": 5.656601 }, { "id": "NO1514", "name": "Sande", "lat": 62.293988, "lon": 5.317653 }, { "id": "NO1515", "name": "Her\xF8y (M\xF8re og Romsdal)", "lat": 62.439037, "lon": 5.293086 }, { "id": "NO1516", "name": "Ulstein", "lat": 62.36378, "lon": 5.828635 }, { "id": "NO1517", "name": "Hareid", "lat": 62.359831, "lon": 6.03051 }, { "id": "NO1520", "name": "\xD8rsta", "lat": 62.247053, "lon": 6.285936 }, { "id": "NO1525", "name": "Stranda", "lat": 62.167846, "lon": 6.930213 }, { "id": "NO1528", "name": "Sykkylven", "lat": 62.343058, "lon": 6.609036 }, { "id": "NO1531", "name": "Sula", "lat": 62.409868, "lon": 6.203593 }, { "id": "NO1532", "name": "Giske", "lat": 62.640268, "lon": 5.721031 }, { "id": "NO1535", "name": "Vestnes", "lat": 62.56819, "lon": 7.110619 }, { "id": "NO1539", "name": "Rauma", "lat": 62.445474, "lon": 7.688358 }, { "id": "NO1547", "name": "Aukra", "lat": 62.952412, "lon": 6.666688 }, { "id": "NO1554", "name": "Aver\xF8y", "lat": 63.13712, "lon": 7.432306 }, { "id": "NO1557", "name": "Gjemnes", "lat": 62.918906, "lon": 7.86926 }, { "id": "NO1560", "name": "Tingvoll", "lat": 62.953873, "lon": 8.220095 }, { "id": "NO1563", "name": "Sunndal", "lat": 62.647028, "lon": 8.65267 }, { "id": "NO1566", "name": "Surnadal", "lat": 62.922843, "lon": 8.78793 }, { "id": "NO1573", "name": "Sm\xF8la", "lat": 63.489644, "lon": 7.69984 }, { "id": "NO1576", "name": "Aure", "lat": 63.280204, "lon": 8.511171 }, { "id": "NO1577", "name": "Volda", "lat": 62.080379, "lon": 6.27441 }, { "id": "NO1578", "name": "Fjord", "lat": 62.275631, "lon": 7.359771 }, { "id": "NO1579", "name": "Hustadvika", "lat": 63.011843, "lon": 7.038937 }, { "id": "NO1580", "name": "Haram", "lat": 62.767125, "lon": 6.168668 }, { "id": "NO1804", "name": "Bod\xF8", "lat": 67.309478, "lon": 13.915441 }, { "id": "NO1806", "name": "Narvik - Ballangen", "lat": 68.289887, "lon": 17.086507 }, { "id": "NO1811", "name": "Bindal", "lat": 65.22111, "lon": 12.435752 }, { "id": "NO1812", "name": "S\xF8mna", "lat": 65.359706, "lon": 12.223679 }, { "id": "NO1813", "name": "Br\xF8nn\xF8y", "lat": 65.413635, "lon": 11.821169 }, { "id": "NO1815", "name": "Vega", "lat": 65.737734, "lon": 11.498954 }, { "id": "NO1816", "name": "Vevelstad", "lat": 65.654397, "lon": 12.613974 }, { "id": "NO1818", "name": "Her\xF8y (Nordland)", "lat": 66.132911, "lon": 11.606065 }, { "id": "NO1820", "name": "Alstahaug", "lat": 65.867422, "lon": 12.43178 }, { "id": "NO1822", "name": "Leirfjord", "lat": 66.096277, "lon": 12.977239 }, { "id": "NO1824", "name": "Vefsn", "lat": 65.821508, "lon": 13.1789 }, { "id": "NO1825", "name": "Grane", "lat": 65.442999, "lon": 13.408331 }, { "id": "NO1826", "name": "Hattfjelldal", "lat": 65.499955, "lon": 14.170606 }, { "id": "NO1827", "name": "D\xF8nna", "lat": 66.166254, "lon": 12.457392 }, { "id": "NO1828", "name": "Nesna", "lat": 66.22368, "lon": 12.965785 }, { "id": "NO1832", "name": "Hemnes (Nordland)", "lat": 66.01075, "lon": 14.142774 }, { "id": "NO1833", "name": "Rana", "lat": 66.439713, "lon": 14.394593 }, { "id": "NO1834", "name": "Lur\xF8y - Lovlund", "lat": 66.437801, "lon": 12.699737 }, { "id": "NO1835", "name": "Tr\xE6na", "lat": 66.557159, "lon": 11.919308 }, { "id": "NO1836", "name": "R\xF8d\xF8y", "lat": 66.763002, "lon": 12.576106 }, { "id": "NO1837", "name": "Mel\xF8y", "lat": 66.949068, "lon": 13.194805 }, { "id": "NO1838", "name": "Gildesk\xE5l", "lat": 67.006036, "lon": 13.943733 }, { "id": "NO1839", "name": "Beiarn", "lat": 66.891845, "lon": 14.665143 }, { "id": "NO1840", "name": "Saltdal", "lat": 66.880954, "lon": 15.492669 }, { "id": "NO1841", "name": "Fauske - Fuosko", "lat": 67.236715, "lon": 15.784421 }, { "id": "NO1845", "name": "S\xF8rfold", "lat": 67.519421, "lon": 15.663152 }, { "id": "NO1848", "name": "Steigen", "lat": 67.853583, "lon": 14.801709 }, { "id": "NO1851", "name": "L\xF8dingen", "lat": 68.394435, "lon": 15.609655 }, { "id": "NO1853", "name": "Evenes", "lat": 68.495309, "lon": 16.905718 }, { "id": "NO1856", "name": "R\xF8st", "lat": 67.397286, "lon": 12.032691 }, { "id": "NO1857", "name": "V\xE6r\xF8y", "lat": 67.585338, "lon": 12.871463 }, { "id": "NO1859", "name": "Flakstad", "lat": 68.120468, "lon": 13.049557 }, { "id": "NO1860", "name": "Vestv\xE5g\xF8y", "lat": 68.160721, "lon": 13.784106 }, { "id": "NO1865", "name": "V\xE5gan", "lat": 68.277687, "lon": 14.663057 }, { "id": "NO1866", "name": "Hadsel - Melbu - Stokmarknes", "lat": 68.50329, "lon": 14.827807 }, { "id": "NO1867", "name": "B\xF8 -", "lat": 68.740836, "lon": 14.282668 }, { "id": "NO1868", "name": "\xD8ksnes", "lat": 69.034255, "lon": 14.816677 }, { "id": "NO1870", "name": "Sortland - Suort\xE1", "lat": 68.767296, "lon": 15.367917 }, { "id": "NO1871", "name": "And\xF8y", "lat": 69.23926, "lon": 15.774258 }, { "id": "NO1874", "name": "Moskenes", "lat": 67.902755, "lon": 12.814153 }, { "id": "NO1875", "name": "Hamar\xF8y", "lat": 67.922107, "lon": 16.241954 }, { "id": "NO2100", "name": "Svalbard", "lat": 78.216667, "lon": 15.633333 }, { "id": "NO3101", "name": "Halden - Prestebakke", "lat": 59.068055, "lon": 11.537193 }, { "id": "NO3103", "name": "Moss", "lat": 59.414667, "lon": 10.659657 }, { "id": "NO3105", "name": "Sarpsborg - Skjeberg", "lat": 59.254954, "lon": 11.229781 }, { "id": "NO3107", "name": "Fredrikstad", "lat": 59.186201, "lon": 10.868024 }, { "id": "NO3110", "name": "Hvaler", "lat": 58.946972, "lon": 10.780956 }, { "id": "NO3112", "name": "R\xE5de", "lat": 59.331671, "lon": 10.842312 }, { "id": "NO3114", "name": "V\xE5ler", "lat": 59.464362, "lon": 10.922437 }, { "id": "NO3116", "name": "Skiptvet", "lat": 59.471128, "lon": 11.151797 }, { "id": "NO3118", "name": "Indre \xD8stfold - Askim - Mysen - Skj\xF8nhaug - Spydeberg - Tomter", "lat": 59.610201, "lon": 11.183294 }, { "id": "NO3120", "name": "Rakkestad", "lat": 59.360315, "lon": 11.421125 }, { "id": "NO3122", "name": "Marker", "lat": 59.487705, "lon": 11.646738 }, { "id": "NO3124", "name": "Aremark", "lat": 59.185925, "lon": 11.687334 }, { "id": "NO3201", "name": "B\xE6rum", "lat": 59.928963, "lon": 10.49971 }, { "id": "NO3203", "name": "Asker - Borgen - R\xF8yken - S\xE6tre", "lat": 59.68126, "lon": 10.474836 }, { "id": "NO3205", "name": "Lillestr\xF8m - Str\xF8mmen - S\xF8rumsand", "lat": 59.915548, "lon": 11.217032 }, { "id": "NO3207", "name": "Nordre Follo", "lat": 59.728992, "lon": 10.892904 }, { "id": "NO3209", "name": "Ullensaker - Jessheim - Kl\xF8fta", "lat": 60.154107, "lon": 11.198429 }, { "id": "NO3212", "name": "Nesodden", "lat": 59.808312, "lon": 10.637834 }, { "id": "NO3214", "name": "Frogn", "lat": 59.695745, "lon": 10.645985 }, { "id": "NO3216", "name": "Vestby", "lat": 59.559774, "lon": 10.711713 }, { "id": "NO3218", "name": "\xC5s - Vinterbro", "lat": 59.679139, "lon": 10.774211 }, { "id": "NO3220", "name": "Enebakk", "lat": 59.76926, "lon": 11.104559 }, { "id": "NO3222", "name": "L\xF8renskog", "lat": 59.897003, "lon": 10.966914 }, { "id": "NO3224", "name": "R\xE6lingen", "lat": 59.891002, "lon": 11.078983 }, { "id": "NO3226", "name": "Aurskog-H\xF8land -  Bj\xF8rkelangen - Hemnes", "lat": 59.80863, "lon": 11.595625 }, { "id": "NO3228", "name": "Nes - \xC5rnes - R\xE5n\xE5sfoss - Vormsund", "lat": 60.170503, "lon": 11.455117 }, { "id": "NO3230", "name": "Gjerdrum", "lat": 60.078776, "lon": 11.020612 }, { "id": "NO3232", "name": "Nittedal", "lat": 60.080438, "lon": 10.856626 }, { "id": "NO3234", "name": "Lunner", "lat": 60.23506, "lon": 10.666493 }, { "id": "NO3236", "name": "Jevnaker", "lat": 60.282554, "lon": 10.408457 }, { "id": "NO3238", "name": "Nannestad", "lat": 60.226703, "lon": 10.94094 }, { "id": "NO3240", "name": "Eidsvoll - R\xE5holt", "lat": 60.416296, "lon": 11.255544 }, { "id": "NO3242", "name": "Hurdal", "lat": 60.427017, "lon": 10.975961 }, { "id": "NO3301", "name": "Drammen - Mj\xF8ndalen - Svelvik", "lat": 59.696493, "lon": 10.175641 }, { "id": "NO3303", "name": "Kongsberg", "lat": 59.59455, "lon": 9.67086 }, { "id": "NO3305", "name": "Ringerike", "lat": 60.327406, "lon": 10.021763 }, { "id": "NO3310", "name": "Hole", "lat": 60.041631, "lon": 10.302043 }, { "id": "NO3312", "name": "Lier - Lierstranda - Tranby", "lat": 59.845333, "lon": 10.211546 }, { "id": "NO3314", "name": "\xD8vre Eiker", "lat": 59.74417, "lon": 9.841214 }, { "id": "NO3316", "name": "Modum", "lat": 60.010511, "lon": 10.019163 }, { "id": "NO3318", "name": "Kr\xF8dsherad", "lat": 60.192465, "lon": 9.671505 }, { "id": "NO3320", "name": "Fl\xE5", "lat": 60.434323, "lon": 9.540371 }, { "id": "NO3322", "name": "Nesbyen", "lat": 60.546824, "lon": 9.028341 }, { "id": "NO3324", "name": "Gol", "lat": 60.751339, "lon": 9.012301 }, { "id": "NO3326", "name": "Hemsedal", "lat": 60.928243, "lon": 8.383486 }, { "id": "NO3328", "name": "\xC5l", "lat": 60.697265, "lon": 8.50374 }, { "id": "NO3330", "name": "Hol", "lat": 60.603684, "lon": 8.02236 }, { "id": "NO3332", "name": "Sigdal", "lat": 60.130182, "lon": 9.409776 }, { "id": "NO3334", "name": "Flesberg", "lat": 59.857266, "lon": 9.445058 }, { "id": "NO3336", "name": "Rollag", "lat": 60.015672, "lon": 9.208074 }, { "id": "NO3338", "name": "Nore og Uvdal", "lat": 60.292079, "lon": 8.417263 }, { "id": "NO3401", "name": "Kongsvinger", "lat": 60.18991, "lon": 12.216036 }, { "id": "NO3403", "name": "Hamar", "lat": 61.001493, "lon": 11.164796 }, { "id": "NO3405", "name": "Lillehammer", "lat": 61.13334, "lon": 10.426585 }, { "id": "NO3407", "name": "Gj\xF8vik", "lat": 60.872143, "lon": 10.503929 }, { "id": "NO3411", "name": "Ringsaker", "lat": 60.985065, "lon": 10.844528 }, { "id": "NO3412", "name": "L\xF8ten", "lat": 60.865244, "lon": 11.37288 }, { "id": "NO3413", "name": "Stange", "lat": 60.625323, "lon": 11.382748 }, { "id": "NO3414", "name": "Nord-Odal", "lat": 60.439857, "lon": 11.584875 }, { "id": "NO3415", "name": "S\xF8r-Odal", "lat": 60.212296, "lon": 11.748137 }, { "id": "NO3416", "name": "Eidskog", "lat": 59.991184, "lon": 12.080845 }, { "id": "NO3417", "name": "Grue", "lat": 60.413617, "lon": 12.221327 }, { "id": "NO3418", "name": "\xC5snes", "lat": 60.681227, "lon": 12.186882 }, { "id": "NO3419", "name": "V\xE5ler (Innlandet)", "lat": 60.813431, "lon": 12.014743 }, { "id": "NO3420", "name": "Elverum", "lat": 60.972781, "lon": 11.734454 }, { "id": "NO3421", "name": "Trysil", "lat": 61.356147, "lon": 12.367022 }, { "id": "NO3422", "name": "\xC5mot", "lat": 61.261177, "lon": 11.605205 }, { "id": "NO3423", "name": "Stor-Elvdal", "lat": 61.581569, "lon": 10.90251 }, { "id": "NO3424", "name": "Rendalen", "lat": 61.806582, "lon": 11.202166 }, { "id": "NO3425", "name": "Engerdal", "lat": 61.973415, "lon": 11.940096 }, { "id": "NO3426", "name": "Tolga", "lat": 62.371877, "lon": 11.070463 }, { "id": "NO3427", "name": "Tynset", "lat": 62.360107, "lon": 10.532249 }, { "id": "NO3428", "name": "Alvdal", "lat": 62.096511, "lon": 10.502492 }, { "id": "NO3429", "name": "Folldal", "lat": 62.156249, "lon": 9.973714 }, { "id": "NO3430", "name": "Os", "lat": 62.415185, "lon": 11.409662 }, { "id": "NO3431", "name": "Dovre", "lat": 62.114626, "lon": 9.440367 }, { "id": "NO3432", "name": "Lesja", "lat": 62.18767, "lon": 8.625493 }, { "id": "NO3433", "name": "Skj\xE5k", "lat": 61.934986, "lon": 7.914536 }, { "id": "NO3434", "name": "Lom", "lat": 61.718216, "lon": 8.434693 }, { "id": "NO3435", "name": "V\xE5g\xE5", "lat": 61.701979, "lon": 8.99455 }, { "id": "NO3436", "name": "Nord-Fron", "lat": 61.601886, "lon": 9.589845 }, { "id": "NO3437", "name": "Sel", "lat": 61.760309, "lon": 9.408948 }, { "id": "NO3438", "name": "S\xF8r-Fron", "lat": 61.602978, "lon": 9.935771 }, { "id": "NO3439", "name": "Ringebu", "lat": 61.557219, "lon": 10.364927 }, { "id": "NO3440", "name": "\xD8yer", "lat": 61.327413, "lon": 10.50404 }, { "id": "NO3441", "name": "Gausdal", "lat": 61.264067, "lon": 9.853218 }, { "id": "NO3442", "name": "\xD8stre Toten", "lat": 60.622826, "lon": 10.909419 }, { "id": "NO3443", "name": "Vestre Toten", "lat": 60.6276, "lon": 10.613069 }, { "id": "NO3446", "name": "Gran - Brandbu", "lat": 60.438539, "lon": 10.429861 }, { "id": "NO3447", "name": "S\xF8ndre Land", "lat": 60.702737, "lon": 10.251874 }, { "id": "NO3448", "name": "Nordre Land", "lat": 60.946017, "lon": 9.98147 }, { "id": "NO3449", "name": "S\xF8r-Aurdal", "lat": 60.666507, "lon": 9.688619 }, { "id": "NO3450", "name": "Etnedal", "lat": 60.963547, "lon": 9.644163 }, { "id": "NO3451", "name": "Nord-Aurdal", "lat": 61.004023, "lon": 9.265918 }, { "id": "NO3452", "name": "Vestre Slidre", "lat": 61.053352, "lon": 8.925665 }, { "id": "NO3453", "name": "\xD8ystre Slidre", "lat": 61.251015, "lon": 9.116496 }, { "id": "NO3454", "name": "Vang", "lat": 61.192208, "lon": 8.469518 }, { "id": "NO3901", "name": "Horten", "lat": 59.410173, "lon": 10.443738 }, { "id": "NO3903", "name": "Holmestrand - Sande i Vestfold", "lat": 59.559125, "lon": 10.153169 }, { "id": "NO3905", "name": "T\xF8nsberg", "lat": 59.354979, "lon": 10.282049 }, { "id": "NO3907", "name": "Sandefjord", "lat": 59.0799, "lon": 10.280432 }, { "id": "NO3909", "name": "Larvik - Stavern", "lat": 59.09673, "lon": 10.021929 }, { "id": "NO3911", "name": "F\xE6rder - Hus\xF8ysund - Tj\xF8me", "lat": 59.014867, "lon": 10.501118 }, { "id": "NO4001", "name": "Porsgrunn - Brevik", "lat": 59.103734, "lon": 9.736353 }, { "id": "NO4003", "name": "Skien", "lat": 59.266244, "lon": 9.53125 }, { "id": "NO4005", "name": "Notodden", "lat": 59.687102, "lon": 9.150808 }, { "id": "NO4010", "name": "Siljan", "lat": 59.309899, "lon": 9.689415 }, { "id": "NO4012", "name": "Bamble - Langesund - Stathelle", "lat": 59.018083, "lon": 9.544321 }, { "id": "NO4014", "name": "Krager\xF8", "lat": 58.802256, "lon": 9.545753 }, { "id": "NO4016", "name": "Drangedal", "lat": 59.090893, "lon": 8.968783 }, { "id": "NO4018", "name": "Nome", "lat": 59.263944, "lon": 9.186187 }, { "id": "NO4020", "name": "Midt-Telemark", "lat": 59.429211, "lon": 9.111842 }, { "id": "NO4022", "name": "Seljord", "lat": 59.573445, "lon": 8.512253 }, { "id": "NO4024", "name": "Hjartdal", "lat": 59.693029, "lon": 8.690955 }, { "id": "NO4026", "name": "Tinn", "lat": 59.975213, "lon": 8.586019 }, { "id": "NO4028", "name": "Kviteseid", "lat": 59.409653, "lon": 8.482792 }, { "id": "NO4030", "name": "Nissedal", "lat": 59.049736, "lon": 8.528013 }, { "id": "NO4032", "name": "Fyresdal", "lat": 59.144753, "lon": 8.037083 }, { "id": "NO4034", "name": "Tokke", "lat": 59.463465, "lon": 7.946133 }, { "id": "NO4036", "name": "Vinje", "lat": 59.807135, "lon": 7.713766 }, { "id": "NO4201", "name": "Ris\xF8r - Vanningssundet", "lat": 58.676831, "lon": 9.310902 }, { "id": "NO4202", "name": "Grimstad", "lat": 58.284265, "lon": 8.712483 }, { "id": "NO4203", "name": "Arendal", "lat": 58.42673, "lon": 8.946946 }, { "id": "NO4204", "name": "Kristiansand - Sogne", "lat": 58.085627, "lon": 7.931832 }, { "id": "NO4205", "name": "Lindesnes", "lat": 58.116131, "lon": 7.383195 }, { "id": "NO4206", "name": "Farsund", "lat": 58.038733, "lon": 6.584882 }, { "id": "NO4207", "name": "Flekkefjord - Rasvag", "lat": 58.294935, "lon": 6.612962 }, { "id": "NO4211", "name": "Gjerstad", "lat": 58.878254, "lon": 8.979742 }, { "id": "NO4212", "name": "Veg\xE5rshei", "lat": 58.755368, "lon": 8.823429 }, { "id": "NO4213", "name": "Tvedestrand", "lat": 58.566226, "lon": 9.212049 }, { "id": "NO4214", "name": "Froland", "lat": 58.587284, "lon": 8.600437 }, { "id": "NO4215", "name": "Lillesand", "lat": 58.116112, "lon": 8.440262 }, { "id": "NO4216", "name": "Birkenes", "lat": 58.439463, "lon": 8.237799 }, { "id": "NO4217", "name": "\xC5mli", "lat": 58.799689, "lon": 8.32412 }, { "id": "NO4218", "name": "Iveland", "lat": 58.433026, "lon": 7.955684 }, { "id": "NO4219", "name": "Evje og Hornnes", "lat": 58.586609, "lon": 7.861522 }, { "id": "NO4220", "name": "Bygland", "lat": 58.872019, "lon": 7.73385 }, { "id": "NO4221", "name": "Valle", "lat": 59.169071, "lon": 7.424769 }, { "id": "NO4222", "name": "Bykle", "lat": 59.427312, "lon": 7.231082 }, { "id": "NO4223", "name": "Vennesla", "lat": 58.339861, "lon": 7.77079 }, { "id": "NO4224", "name": "\xC5seral", "lat": 58.684522, "lon": 7.394867 }, { "id": "NO4225", "name": "Lyngdal", "lat": 58.151699, "lon": 7.052304 }, { "id": "NO4226", "name": "H\xE6gebostad", "lat": 58.476386, "lon": 7.228917 }, { "id": "NO4227", "name": "Kvinesdal", "lat": 58.51813, "lon": 6.95396 }, { "id": "NO4228", "name": "Sirdal", "lat": 58.8454, "lon": 6.822112 }, { "id": "NO4601", "name": "Bergen", "lat": 60.356091, "lon": 5.379238 }, { "id": "NO4602", "name": "Kinn - Flora - Flor\xF8 - M\xE5l\xF8y", "lat": 61.620477, "lon": 4.89471 }, { "id": "NO4611", "name": "Etne", "lat": 59.79859, "lon": 6.294994 }, { "id": "NO4612", "name": "Sveio", "lat": 59.613706, "lon": 5.411755 }, { "id": "NO4613", "name": "B\xF8mlo", "lat": 59.703684, "lon": 5.048475 }, { "id": "NO4614", "name": "Stord - Leirvik", "lat": 59.825021, "lon": 5.488369 }, { "id": "NO4615", "name": "Fitjar", "lat": 59.902747, "lon": 5.298614 }, { "id": "NO4616", "name": "Tysnes", "lat": 59.986704, "lon": 5.533465 }, { "id": "NO4617", "name": "Kvinnherad", "lat": 59.953172, "lon": 6.032513 }, { "id": "NO4618", "name": "Ullensvang - Odda - R\xF8ldal", "lat": 60.075759, "lon": 6.934981 }, { "id": "NO4619", "name": "Eidfjord", "lat": 60.345658, "lon": 7.401214 }, { "id": "NO4620", "name": "Ulvik", "lat": 60.60499, "lon": 7.22506 }, { "id": "NO4621", "name": "Voss - Vossevangen", "lat": 60.686478, "lon": 6.409656 }, { "id": "NO4622", "name": "Kvam", "lat": 60.315731, "lon": 6.084773 }, { "id": "NO4623", "name": "Samnanger", "lat": 60.405973, "lon": 5.782025 }, { "id": "NO4624", "name": "Bj\xF8rnafjorden - Lysekloster - Os\xF8yro", "lat": 60.193616, "lon": 5.597649 }, { "id": "NO4625", "name": "Austevoll", "lat": 60.060385, "lon": 4.943294 }, { "id": "NO4626", "name": "\xD8ygarden", "lat": 60.426785, "lon": 4.726527 }, { "id": "NO4627", "name": "Ask\xF8y", "lat": 60.502303, "lon": 5.094818 }, { "id": "NO4628", "name": "Vaksdal", "lat": 60.673503, "lon": 5.767073 }, { "id": "NO4629", "name": "Modalen", "lat": 60.879673, "lon": 5.961362 }, { "id": "NO4630", "name": "Oster\xF8y", "lat": 60.570878, "lon": 5.501495 }, { "id": "NO4631", "name": "Alver", "lat": 60.671075, "lon": 5.230766 }, { "id": "NO4632", "name": "Austrheim", "lat": 60.793917, "lon": 4.872124 }, { "id": "NO4633", "name": "Fedje", "lat": 60.792887, "lon": 4.478819 }, { "id": "NO4634", "name": "Masfjorden", "lat": 60.844224, "lon": 5.402985 }, { "id": "NO4635", "name": "Gulen", "lat": 60.965772, "lon": 5.162798 }, { "id": "NO4636", "name": "Solund", "lat": 61.050756, "lon": 4.525358 }, { "id": "NO4637", "name": "Hyllestad", "lat": 61.168388, "lon": 5.249621 }, { "id": "NO4638", "name": "H\xF8yanger", "lat": 61.125482, "lon": 5.814139 }, { "id": "NO4639", "name": "Vik", "lat": 61.034966, "lon": 6.594104 }, { "id": "NO4640", "name": "Sogndal - Leikanger", "lat": 61.329791, "lon": 6.720364 }, { "id": "NO4641", "name": "Aurland", "lat": 60.870893, "lon": 7.209532 }, { "id": "NO4642", "name": "L\xE6rdal", "lat": 61.038613, "lon": 7.803286 }, { "id": "NO4643", "name": "\xC5rdal", "lat": 61.28604, "lon": 7.804934 }, { "id": "NO4644", "name": "Luster", "lat": 61.518948, "lon": 7.569214 }, { "id": "NO4645", "name": "Askvoll", "lat": 61.353743, "lon": 4.679683 }, { "id": "NO4646", "name": "Fjaler", "lat": 61.280568, "lon": 5.479255 }, { "id": "NO4647", "name": "Sunnfjord", "lat": 61.468582, "lon": 6.049171 }, { "id": "NO4648", "name": "Bremanger", "lat": 61.848103, "lon": 5.057132 }, { "id": "NO4649", "name": "Stad", "lat": 62.109787, "lon": 5.150558 }, { "id": "NO4650", "name": "Gloppen", "lat": 61.729652, "lon": 6.177926 }, { "id": "NO4651", "name": "Stryn", "lat": 61.821806, "lon": 6.802968 }, { "id": "NO5001", "name": "Trondheim - Jakobsli - Heimdal - Saupstad", "lat": 63.338124, "lon": 10.475134 }, { "id": "NO5006", "name": "Steinkjer", "lat": 64.050736, "lon": 11.481909 }, { "id": "NO5007", "name": "Namsos", "lat": 64.466637, "lon": 11.334504 }, { "id": "NO5014", "name": "Fr\xF8ya", "lat": 64.0705, "lon": 8.889507 }, { "id": "NO5020", "name": "Osen", "lat": 64.491147, "lon": 9.892445 }, { "id": "NO5021", "name": "Oppdal", "lat": 62.535178, "lon": 9.623376 }, { "id": "NO5022", "name": "Rennebu", "lat": 62.76611, "lon": 9.88757 }, { "id": "NO5025", "name": "R\xF8ros", "lat": 62.569515, "lon": 11.660441 }, { "id": "NO5026", "name": "Holt\xE5len", "lat": 62.86466, "lon": 11.359228 }, { "id": "NO5027", "name": "Midtre Gauldal", "lat": 62.894475, "lon": 10.523457 }, { "id": "NO5028", "name": "Melhus", "lat": 63.181433, "lon": 10.308134 }, { "id": "NO5029", "name": "Skaun", "lat": 63.270142, "lon": 10.052301 }, { "id": "NO5031", "name": "Malvik", "lat": 63.395188, "lon": 10.737869 }, { "id": "NO5032", "name": "Selbu", "lat": 63.175425, "lon": 11.159626 }, { "id": "NO5033", "name": "Tydal", "lat": 62.97015, "lon": 11.821143 }, { "id": "NO5034", "name": "Mer\xE5ker", "lat": 63.396921, "lon": 11.812487 }, { "id": "NO5035", "name": "Stj\xF8rdal", "lat": 63.462705, "lon": 11.134466 }, { "id": "NO5036", "name": "Frosta", "lat": 63.587676, "lon": 10.699205 }, { "id": "NO5037", "name": "Levanger", "lat": 63.696451, "lon": 11.22388 }, { "id": "NO5038", "name": "Verdal", "lat": 63.786225, "lon": 11.920334 }, { "id": "NO5041", "name": "Sn\xE5ase - Sn\xE5sa", "lat": 64.18526, "lon": 12.622783 }, { "id": "NO5042", "name": "Lierne", "lat": 64.416014, "lon": 13.601915 }, { "id": "NO5043", "name": "Raarvihke - R\xF8yrvik", "lat": 64.81528, "lon": 13.542077 }, { "id": "NO5044", "name": "Namsskogan", "lat": 64.812793, "lon": 12.881796 }, { "id": "NO5045", "name": "Grong", "lat": 64.530797, "lon": 12.637238 }, { "id": "NO5046", "name": "H\xF8ylandet", "lat": 64.756215, "lon": 12.361454 }, { "id": "NO5047", "name": "Overhalla", "lat": 64.480619, "lon": 11.853987 }, { "id": "NO5049", "name": "Flatanger", "lat": 64.529091, "lon": 10.622678 }, { "id": "NO5052", "name": "Leka", "lat": 65.211881, "lon": 11.132389 }, { "id": "NO5053", "name": "Inder\xF8y", "lat": 63.849916, "lon": 11.092644 }, { "id": "NO5054", "name": "Indre Fosen / Leksvik", "lat": 63.658193, "lon": 10.248155 }, { "id": "NO5055", "name": "Heim", "lat": 63.247049, "lon": 9.09044 }, { "id": "NO5056", "name": "Hitra", "lat": 63.565324, "lon": 8.693911 }, { "id": "NO5057", "name": "\xD8rland / Brekstad", "lat": 63.841405, "lon": 9.700365 }, { "id": "NO5058", "name": "\xC5fjord", "lat": 64.083563, "lon": 10.219907 }, { "id": "NO5059", "name": "Orkland - Orkanger - Krokstad\xF8ra", "lat": 63.281271, "lon": 9.663567 }, { "id": "NO5060", "name": "N\xE6r\xF8ysund", "lat": 64.928737, "lon": 11.18228 }, { "id": "NO5061", "name": "Rindal", "lat": 63.002878, "lon": 9.342774 }, { "id": "NO5501", "name": "Troms\xF8", "lat": 69.756929, "lon": 18.613889 }, { "id": "NO5503", "name": "Harstad", "lat": 68.929738, "lon": 16.520913 }, { "id": "NO5510", "name": "Kv\xE6fjord", "lat": 68.687555, "lon": 16.092226 }, { "id": "NO5512", "name": "Tjeldsund", "lat": 68.555081, "lon": 16.22667 }, { "id": "NO5514", "name": "Ibestad", "lat": 68.837217, "lon": 17.131591 }, { "id": "NO5516", "name": "Gratangen", "lat": 68.714406, "lon": 17.395962 }, { "id": "NO5518", "name": "Loab\xE1k - Lavangen / Tennevoll", "lat": 68.716983, "lon": 17.816274 }, { "id": "NO5520", "name": "Bardu", "lat": 68.703405, "lon": 18.679278 }, { "id": "NO5522", "name": "Salangen", "lat": 68.874879, "lon": 17.835126 }, { "id": "NO5524", "name": "M\xE5lselv - Bardufoss - Moen", "lat": 68.9691, "lon": 19.397183 }, { "id": "NO5526", "name": "S\xF8rreisa", "lat": 69.100572, "lon": 18.176841 }, { "id": "NO5528", "name": "Dyr\xF8y", "lat": 69.026703, "lon": 17.632629 }, { "id": "NO5530", "name": "Senja / Finnsnes", "lat": 69.386556, "lon": 17.514719 }, { "id": "NO5532", "name": "Balsfjord", "lat": 69.279973, "lon": 19.169932 }, { "id": "NO5534", "name": "Karls\xF8y", "lat": 70.245745, "lon": 19.190578 }, { "id": "NO5536", "name": "Lyngen", "lat": 69.729712, "lon": 20.081736 }, { "id": "NO5538", "name": "Storfjord - Omasvuotna - Omasvuono", "lat": 69.251766, "lon": 20.308456 }, { "id": "NO5540", "name": "G\xE1ivuotna - K\xE5fjord - Kaivuono / Olderdalen", "lat": 69.497321, "lon": 20.727123 }, { "id": "NO5542", "name": "Skjerv\xF8y", "lat": 70.16877, "lon": 20.698564 }, { "id": "NO5544", "name": "Nordreisa", "lat": 69.527457, "lon": 21.598863 }, { "id": "NO5546", "name": "Kv\xE6nangen", "lat": 69.859496, "lon": 22.057103 }, { "id": "NO5601", "name": "Alta", "lat": 70.049627, "lon": 23.082535 }, { "id": "NO5603", "name": "Hammerfest", "lat": 70.641339, "lon": 23.83608 }, { "id": "NO5605", "name": "S\xF8r-Varanger", "lat": 69.537566, "lon": 29.726137 }, { "id": "NO5607", "name": "Vads\xF8", "lat": 70.226719, "lon": 29.782811 }, { "id": "NO5610", "name": "K\xE1r\xE1sjohka - Karasjok", "lat": 69.3921, "lon": 25.023889 }, { "id": "NO5612", "name": "Guovdageaidnu - Kautokeino", "lat": 69.133598, "lon": 23.577632 }, { "id": "NO5614", "name": "Loppa / \xD8ksfjord", "lat": 70.399627, "lon": 21.43572 }, { "id": "NO5616", "name": "Hasvik / Breivikbotn", "lat": 70.632894, "lon": 22.115573 }, { "id": "NO5618", "name": "M\xE5s\xF8y / Hav\xF8ysund", "lat": 70.976758, "lon": 24.544246 }, { "id": "NO5620", "name": "Nordkapp / Honningsv\xE5g", "lat": 71.047128, "lon": 25.940616 }, { "id": "NO5622", "name": "Porsanger - Pors\xE1ngu - Porsanki\xA0 / Lakselv", "lat": 70.233126, "lon": 25.199383 }, { "id": "NO5624", "name": "Lebesby / Kj\xF8llefjord", "lat": 70.66573, "lon": 26.812834 }, { "id": "NO5626", "name": "Gamvik / Mehamn", "lat": 70.879168, "lon": 28.163419 }, { "id": "NO5628", "name": "Deatnu-Tana / Tana Bru", "lat": 70.282334, "lon": 27.891336 }, { "id": "NO5630", "name": "Berlev\xE5g", "lat": 70.84905, "lon": 29.240105 }, { "id": "NO5632", "name": "B\xE5tsfjord", "lat": 70.614275, "lon": 30.327419 }, { "id": "NO5634", "name": "Vard\xF8", "lat": 70.330815, "lon": 30.96182 }, { "id": "NO5636", "name": "Unj\xE1rga-Nesseby / Varangerbotn", "lat": 70.127255, "lon": 28.762825 }];
  var norwayPlaces_default = data;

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
      const index2 = /* @__PURE__ */ new Map();
      for (const [point, list] of Object.entries(this.source.points)) {
        const byDate = /* @__PURE__ */ new Map();
        for (const e of list) {
          const [date, key, step] = e.split(" ");
          const c = (_a = byDate.get(date)) != null ? _a : {};
          c[key] = Number(step);
          byDate.set(date, c);
        }
        index2.set(point, byDate);
      }
      return this.index = index2;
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

  // src/authorities/norway.ts
  var AUTHORITY = "norway";
  var TZ = "Europe/Oslo";
  function buildPlaces() {
    return norwayPlaces_default.map((p) => {
      const key = String(p.id);
      return {
        authority: AUTHORITY,
        id: `${AUTHORITY}:${key}`,
        key,
        name: p.name,
        country: "NO",
        lat: p.lat,
        lon: p.lon,
        tz: TZ
      };
    });
  }
  var norway = registerAuthority({
    authority: AUTHORITY,
    revision: METHOD_REVISION.norway,
    places: buildPlaces(),
    corrections: corrections_default,
    certification: certification_default,
    description: {
      "name": "Norway \u2014 Islamsk R\xE5d Norge\u2019s calendar",
      "method": "NOAA\u2019s sun, every event rounded to its second and cut to its minute. South of 63.5\xB0 N: Fajr at 16\xB0 while dawn moves no more than five minutes a day and held after that, Isha at the red twilight\u2019s end (15\xB0) until it passes 20:00 UT and on a line to sunset + 45 on 21 June after that. North of it: Fajr and Isha kept within three hours of midnight; Makkah\u2019s intervals from noon through the light nights and the polar night, with straight lines into and out of them.",
      "countries": [
        "NO"
      ],
      "parameters": {
        "fajrAngle": 16,
        "ishaAngle": 15,
        "ishaTwilight": "the end of the red twilight",
        "sunsetAltitude": -0.833,
        "dhuhrMinutes": 5,
        "dhuhrMinutesSummer": 10,
        "dhuhrSummer": "21 March to 20 September",
        "maghribMinutes": 5,
        "asrSouth": "one shadow length while the clock is on summer time, two otherwise",
        "asrNorth": "half-way from noon to sunset",
        "northFromLatitude": 63.5,
        "makkahLatitude": 21.424,
        "makkahTwilightAngle": 18,
        "rounding": "each event to its second, then down to its minute",
        "sun": "NOAA\u2019s; that of 12:00 on Norway\u2019s clock for all but the twilights"
      },
      "sources": [
        { "title": "B\xF8nnetid \u2014 Islamsk R\xE5d Norge's prayer times", "url": "https://www.bonnetid.no/" },
        { "title": "Islamsk R\xE5d Norge", "url": "https://www.irn.no/" }
      ],
      "spec": "docs/methods.md#norway-islamsk-r\xE5d-norges-calendar"
    }
  });
  var places = norway.places;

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

  // src/methods/norway.ts
  var RAD = Math.PI / 180;
  var DAY_MS = 864e5;
  var EPOCH = Date.UTC(2e3, 0, 1);
  var NORWAY_NORTH_FROM_LATITUDE = 63.5;
  var norwayMethodAt = (latitude) => latitude > NORWAY_NORTH_FROM_LATITUDE ? 2 : 3;
  var NORWAY_DAWN = 16;
  var NORWAY_RED_END = 15;
  var NORWAY_HORIZON = 0.833;
  var NORWAY_MAKKAH_LATITUDE = 21.424;
  var NORWAY_MAKKAH_TWILIGHT = 18;
  var NORWAY_ALL_YEAR_LATITUDE = 75;
  var NORWAY_DAWN_PRINTED_THROUGH = [
    [60.405973, 5.782025, 2026, "04-11"]
  ];
  function norwaySun(d) {
    const T = d / 36525;
    const L0 = ((280.46646 + T * (36000.76983 + 3032e-7 * T)) % 360 + 360) % 360;
    const M = 357.52911 + T * (35999.05029 - 1537e-7 * T);
    const ecc = 0.016708634 - T * (42037e-9 + 1267e-10 * T);
    const Mr = M * RAD;
    const C = (1.914602 - T * (4817e-6 + 14e-6 * T)) * Math.sin(Mr) + (0.019993 - 101e-6 * T) * Math.sin(2 * Mr) + 289e-6 * Math.sin(3 * Mr);
    const om = (125.04 - 1934.136 * T) * RAD;
    const lambda = L0 + C - 569e-5 - 478e-5 * Math.sin(om);
    const eps = 23 + (26 + (21.448 - T * (46.815 + T * (59e-5 - T * 1813e-6))) / 60) / 60 + 256e-5 * Math.cos(om);
    const dec = Math.asin(Math.sin(eps * RAD) * Math.sin(lambda * RAD));
    const y = Math.tan(eps * RAD / 2) ** 2;
    const L0r = L0 * RAD;
    const eot = 4 / RAD * (y * Math.sin(2 * L0r) - 2 * ecc * Math.sin(Mr) + 4 * ecc * y * Math.sin(Mr) * Math.cos(2 * L0r) - 0.5 * y * y * Math.sin(4 * L0r) - 1.25 * ecc * ecc * Math.sin(2 * Mr));
    return { dec, eot };
  }
  var lastSunday = (year, month) => {
    const last = new Date(Date.UTC(year, month + 1, 0));
    return last.getUTCDate() - last.getUTCDay();
  };
  function norwayOffset(year, month, day) {
    const t = Date.UTC(year, month, day);
    return t >= Date.UTC(year, 2, lastSunday(year, 2)) && t < Date.UTC(year, 9, lastSunday(year, 9)) ? 120 : 60;
  }
  var minute = (t) => Math.floor(Math.round(t * 60) / 60);
  var second = (t) => Math.round(t * 60);
  var index = (year, month, day) => Math.round((Date.UTC(year, month, day) - EPOCH) / DAY_MS);
  var dateOf = (n) => new Date(EPOCH + n * DAY_MS);
  function sunOf(lat, lon, n) {
    const date = dateOf(n);
    const off = norwayOffset(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate());
    const d0 = n - 0.5;
    const S = norwaySun(d0 + (720 - off) / 1440);
    const sp = Math.sin(lat * RAD);
    const cp = Math.cos(lat * RAD);
    const hourAngle = (altitude, dec) => {
      const c = (Math.sin(altitude * RAD) - sp * Math.sin(dec)) / (cp * Math.cos(dec));
      return Math.abs(c) <= 1 ? 4 * Math.acos(c) / RAD : NaN;
    };
    const noon = 720 - 4 * lon - S.eot;
    const shadow = (k) => noon + hourAngle(Math.atan(1 / (k + Math.tan(Math.abs(lat * RAD - S.dec)))) / RAD, S.dec);
    const h = hourAngle(-NORWAY_HORIZON, S.dec);
    return {
      off,
      dec: S.dec,
      noon,
      sunrise: noon - h,
      sunset: noon + h,
      shadow1: shadow(1),
      shadow2: shadow(2),
      up: sp * Math.sin(S.dec) + cp * Math.cos(S.dec) > 0,
      hourAngle,
      d0
    };
  }
  var summerDhuhr = (month, day) => (month > 2 || month === 2 && day >= 21) && (month < 8 || month === 8 && day <= 20);
  var cache = /* @__PURE__ */ new Map();
  var cached = (key, build) => {
    let v = cache.get(key);
    if (!v) {
      if (cache.size > 1024) cache.clear();
      v = build();
      cache.set(key, v);
    }
    return v;
  };
  function southYear(lat, lon, year) {
    const first = index(year, 0, 1);
    const count = index(year + 1, 0, 1) - first;
    const sol = index(year, 5, 21) - first;
    const days = Array.from({ length: count }, (_, i) => {
      const s = sunOf(lat, lon, first + i);
      const twilight = (altitude, sign) => {
        let dec = s.dec;
        let t = NaN;
        for (let k = 0; k < 4; k++) {
          t = s.noon + sign * s.hourAngle(altitude, dec);
          if (!Number.isFinite(t)) return NaN;
          dec = norwaySun(s.d0 + t / 1440).dec;
        }
        return t;
      };
      return { s, dawn: twilight(-NORWAY_DAWN, -1), red: twilight(-NORWAY_RED_END, 1) };
    });
    const dawnSec = (i) => second(days[i].dawn);
    const moves = (i, j) => Number.isFinite(days[i].dawn) && Math.abs(dawnSec(i) - dawnSec(j)) <= 300;
    const kept = NORWAY_DAWN_PRINTED_THROUGH.find(([a, b, y]) => a === lat && b === lon && y === year);
    const keptIndex = kept ? index(year, Number(kept[3].slice(0, 2)) - 1, Number(kept[3].slice(3))) - first : -1;
    const dawn = days.map((d) => d.dawn);
    for (let i = 1; i <= sol; i++) {
      if (moves(i, i - 1) || i === keptIndex) continue;
      for (let k = i; k <= sol; k++) dawn[k] = NaN;
      break;
    }
    for (let i = count - 2; i > sol; i--) {
      if (moves(i, i + 1)) continue;
      for (let k = i; k > sol; k--) dawn[k] = NaN;
      break;
    }
    const redSec = (i) => second(days[i].red);
    const red = days.map((d) => d.red);
    for (let i = 1; i <= sol; i++) {
      if (redSec(i - 1) <= 72e3) continue;
      for (let k = i; k <= sol; k++) red[k] = NaN;
      break;
    }
    for (let i = count - 2; i > sol; i--) {
      if (redSec(i + 1) <= 72e3) continue;
      for (let k = i; k > sol; k--) red[k] = NaN;
      break;
    }
    const out = days.map(({ s }, i) => {
      const date = dateOf(first + i);
      return {
        fajr: Number.isFinite(dawn[i]) ? minute(dawn[i]) + s.off : NaN,
        sunrise: minute(s.sunrise) + s.off,
        dhuhr: minute(s.noon) + s.off + (summerDhuhr(date.getUTCMonth(), date.getUTCDate()) ? 10 : 5),
        asr: minute(s.off === 120 ? s.shadow1 : s.shadow2) + s.off,
        maghrib: minute(s.sunset) + s.off + 5,
        isha: Number.isFinite(red[i]) ? minute(red[i]) + s.off : NaN
      };
    });
    const nearest = (i, has) => {
      let j = i;
      if (i <= sol) while (j >= 0 && !has(j)) j--;
      else while (j < count && !has(j)) j++;
      return j;
    };
    const fajr = out.map((o) => o.fajr);
    const isha = out.map((o) => o.isha);
    for (let i = 0; i < count; i++) {
      if (!Number.isFinite(fajr[i])) {
        const j = nearest(i, (k) => Number.isFinite(fajr[k]));
        out[i].fajr = Math.min(j >= 0 && j < count ? fajr[j] : NaN, out[i].sunrise - 60);
      }
      if (!Number.isFinite(isha[i])) {
        const j = nearest(i, (k) => Number.isFinite(isha[k]));
        if (j < 0 || j >= count) continue;
        const from = second(days[j].red) / 60;
        const to = second(days[sol].s.sunset) / 60 + 45;
        const line = Math.floor(from + (to - from) * (i - j) / (sol - j)) + days[i].s.off;
        out[i].isha = Math.max(out[i].maghrib + 40, line);
      }
    }
    return out;
  }
  function northDay(lat, lon, n) {
    const s = sunOf(lat, lon, n);
    const decAt = (t) => norwaySun(s.d0 + t / 1440).dec;
    const twilight = (altitude, sign) => {
      let t = s.noon + sign * 720;
      for (let k = 0; k < 8; k++) {
        const h = s.hourAngle(altitude, decAt(t));
        if (!Number.isFinite(h)) return NaN;
        t = s.noon + sign * h;
      }
      return t;
    };
    const dawn = twilight(-NORWAY_DAWN, -1);
    let dawnUnsettled = false;
    if (Number.isFinite(dawn)) {
      const step = (t2) => s.noon - s.hourAngle(-NORWAY_DAWN, decAt(Math.round(t2 * 60) / 60));
      let t = step(dawn);
      dawnUnsettled = true;
      for (let k = 0; k < 30 && Number.isFinite(t); k++) {
        const next = step(t);
        if (Math.abs(next - t) * 60 < 0.01) {
          dawnUnsettled = false;
          break;
        }
        t = next;
      }
    }
    const lowDec = decAt(s.noon - 720);
    const low = Math.asin(Math.sin(lat * RAD) * Math.sin(lowDec) - Math.cos(lat * RAD) * Math.cos(lowDec)) / RAD;
    const ms = Math.sin(NORWAY_MAKKAH_LATITUDE * RAD);
    const mc = Math.cos(NORWAY_MAKKAH_LATITUDE * RAD);
    const makkah = (altitude, dec) => 4 * Math.acos((Math.sin(altitude * RAD) - ms * Math.sin(dec)) / (mc * Math.cos(dec))) / RAD;
    const makkahTwilight = (sign) => {
      let t = s.noon + sign * makkah(-NORWAY_MAKKAH_TWILIGHT, s.dec);
      for (let k = 0; k < 6; k++) t = s.noon + sign * makkah(-NORWAY_MAKKAH_TWILIGHT, decAt(t));
      return t - s.noon;
    };
    return {
      ...s,
      dawn,
      red: twilight(-NORWAY_RED_END, 1),
      low,
      dawnUnsettled,
      makkahFajr: makkahTwilight(-1),
      makkahSunset: makkah(-NORWAY_HORIZON, s.dec),
      makkahIsha: makkahTwilight(1)
    };
  }
  function northYear(lat, lon, year) {
    var _a, _b, _c, _d;
    const first = index(year, 0, 1);
    const count = index(year + 1, 0, 1) - first;
    const days = /* @__PURE__ */ new Map();
    const at = (n) => {
      let d = days.get(n);
      if (!d) days.set(n, d = northDay(lat, lon, n));
      return d;
    };
    const cut = (d) => Math.floor(d.noon * 60) / 60;
    const ordinarySunset = (d) => Math.min(Math.max(Number.isFinite(d.sunset) ? d.sunset : -Infinity, d.noon + 120), cut(d) + 480);
    const ordinaryFajr = (d) => Math.max(Number.isFinite(d.dawn) ? d.dawn : -Infinity, cut(d) - 540);
    const ordinaryIsha = (d) => Math.min(Number.isFinite(d.red) ? d.red : Infinity, cut(d) + 540);
    const makkah = (d) => ({ sunset: d.noon + d.makkahSunset, fajr: d.noon + d.makkahFajr, isha: d.noon + d.makkahIsha });
    const line = (a, b, k, n) => {
      const from = Math.round(a * 60) / 60;
      const to = Math.round(b * 60) / 60;
      return Math.floor((from + (to - from) * k / n) * 60) / 60;
    };
    const isShort = (d) => !Number.isFinite(d.sunset) || second(d.sunset) - second(d.noon) <= 7200;
    const plan = /* @__PURE__ */ new Map();
    const put = (n, p) => {
      var _a2;
      return void plan.set(n, { ...(_a2 = plan.get(n)) != null ? _a2 : {}, ...p });
    };
    {
      const sol = index(year, 5, 21);
      const hasDawn = (d) => d.low < -NORWAY_DAWN && Number.isFinite(d.dawn) && !d.dawnUnsettled;
      const flagged = [];
      for (let n = first; n < first + count; n++) {
        const d = at(n);
        const own = hasDawn(d) && d.dawn + d.off >= 0;
        const next = at(n + 1);
        const following = hasDawn(next) && next.dawn + d.off < 0;
        if (own || following) continue;
        const seconds = d.noon * 60;
        if (!((seconds % 1 + 1) % 1 < 0.5)) continue;
        flagged.push(d.noon - 720 + d.off >= 0 ? n : n - 1);
      }
      const spring = flagged.filter((n) => n < sol);
      const autumn = flagged.filter((n) => n >= sol);
      if (spring.length && autumn.length) {
        const A = Math.min(...spring) + 14;
        const lastFlag = Math.max(...autumn);
        const F = lastFlag - 28;
        for (let n = A; n <= F + 14; n++) {
          const d = at(n);
          const m = makkah(d);
          const p = {};
          if (n <= A + 7) p.sunset = Math.min(line(at(A).sunset, makkah(at(A + 7)).sunset, n - A, 7), cut(d) + 480);
          else if (n < F + 7) p.sunset = m.sunset;
          else p.sunset = Math.min(line(makkah(at(F + 7)).sunset, at(F + 14).sunset, n - (F + 7), 7), cut(d) + 480);
          if (n >= A + 7 && n <= A + 14) {
            p.fajr = line(at(A + 7).noon - 540, makkah(at(A + 14)).fajr, n - (A + 7), 7);
            p.isha = line(at(A + 7).noon + 540, makkah(at(A + 14)).isha, n - (A + 7), 7);
          } else if (n > A + 14 && n < F - 1) {
            p.fajr = m.fajr;
            p.isha = m.isha;
          } else if (n >= F - 1 && n <= F + 6) {
            p.fajr = line(makkah(at(F - 1)).fajr, at(F + 6).noon - 540, n - (F - 1), 7);
            p.isha = line(makkah(at(F - 1)).isha, at(F + 6).noon + 540, n - (F - 1), 7);
          }
          put(n, p);
        }
        const after = at(lastFlag + 1);
        if (after.noon - 720 + after.off < 0) {
          const m = makkah(at(lastFlag));
          put(lastFlag, { sunset: m.sunset, fajr: m.fajr, isha: m.isha });
        }
      }
    }
    for (const y of [year - 1, year]) {
      const solstice = index(y, 11, 21);
      const stamps = [];
      for (let n = solstice - 80; n <= solstice + 80; n++) {
        const d = at(n);
        if (isShort(d)) stamps.push(d.noon + d.off >= 720 ? n : n - 1);
      }
      if (stamps.length < 61) continue;
      const a0 = Math.min(...stamps) - 15;
      const a1 = a0 + 30;
      const b0 = Math.max(...stamps) - 15;
      const b1 = b0 + 30;
      for (let n = Math.max(a0, first); n <= Math.min(b1, first + count - 1); n++) {
        const m = makkah(at(n));
        if (n <= a1) {
          const from = at(a0);
          const to = makkah(at(a1));
          put(n, {
            sunset: line(ordinarySunset(from), to.sunset, n - a0, 30),
            fajr: line(ordinaryFajr(from), to.fajr, n - a0, 30),
            isha: line(ordinaryIsha(from), to.isha, n - a0, 30)
          });
        } else if (n < b0) {
          put(n, { sunset: m.sunset, fajr: m.fajr, isha: m.isha });
        } else {
          const from = makkah(at(b0));
          const to = at(b1);
          put(n, {
            sunset: line(from.sunset, ordinarySunset(to), n - b0, 30),
            fajr: line(from.fajr, ordinaryFajr(to), n - b0, 30),
            isha: line(from.isha, ordinaryIsha(to), n - b0, 30)
          });
        }
      }
    }
    const out = [];
    for (let n = first; n < first + count; n++) {
      const d = at(n);
      const date = dateOf(n);
      const m = makkah(d);
      const p = lat > NORWAY_ALL_YEAR_LATITUDE ? { sunset: m.sunset, fajr: m.fajr, isha: m.isha } : (_a = plan.get(n)) != null ? _a : {};
      const floored = isShort(at(n + 1)) || !Number.isFinite(d.sunset);
      const sunset = (_b = p.sunset) != null ? _b : floored ? ordinarySunset(d) : Math.min(d.sunset, cut(d) + 480);
      const half = Math.floor((second(d.noon) + second(sunset)) / 2) / 60;
      const asr = floored || p.sunset !== void 0 ? Math.max(half, d.noon + 60) : half;
      out.push({
        fajr: minute((_c = p.fajr) != null ? _c : ordinaryFajr(d)) + d.off,
        sunrise: (Number.isFinite(d.sunrise) ? minute(d.sunrise) : d.up ? minute(d.noon - 720) : minute(d.noon)) + d.off,
        dhuhr: minute(d.noon) + d.off + (summerDhuhr(date.getUTCMonth(), date.getUTCDate()) ? 10 : 5),
        asr: minute(asr) + d.off,
        maghrib: minute(sunset) + 5 + d.off,
        isha: minute((_d = p.isha) != null ? _d : ordinaryIsha(d)) + d.off
      });
    }
    return out;
  }
  function norwayClockMinutes(latitude, longitude, year, month, day, method = norwayMethodAt(latitude)) {
    const table = cached(`${method}|${latitude}|${longitude}|${year}`, () => (method === 3 ? southYear : northYear)(latitude, longitude, year));
    return table[index(year, month, day) - index(year, 0, 1)];
  }
  function norwayRawMinutes(latitude, longitude, year, month, day, method = norwayMethodAt(latitude)) {
    const c = norwayClockMinutes(latitude, longitude, year, month, day, method);
    const off = norwayOffset(year, month, day);
    return { fajr: c.fajr - off, sunrise: c.sunrise - off, dhuhr: c.dhuhr - off, asr: c.asr - off, maghrib: c.maghrib - off, isha: c.isha - off };
  }
  function norwayTimes(latitude, longitude, year, month, day, method = norwayMethodAt(latitude)) {
    const r = norwayRawMinutes(latitude, longitude, year, month, day, method);
    if (![r.fajr, r.sunrise, r.dhuhr, r.asr, r.maghrib, r.isha].every(Number.isFinite)) return null;
    const start = Date.UTC(year, month, day);
    const at = (m) => new Date(start + m * 6e4);
    return { fajr: at(r.fajr), sunrise: at(r.sunrise), dhuhr: at(r.dhuhr), asr: at(r.asr), maghrib: at(r.maghrib), isha: at(r.isha) };
  }

  // src/core/compute.ts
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
        const t = place.authority === "mjc" ? (0, import_mjc.mjcTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "srilanka" ? (0, import_srilanka.srilankaTimes)(place.lat, place.lon, year, month, day, (_a = place.prayerMinutes) != null ? _a : [0, 0, 0, 0, 0, 0, 0], shadow) : place.authority === "oman" ? (0, import_oman.omanTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "maldives" ? (0, import_maldives.maldivesTimes)(place.lat, place.lon, year, month, day, (_b = place.prayerMinutes) != null ? _b : [0, 0, 0, 0, 0, 0], shadow) : place.authority === "norway" ? norwayTimes(place.lat, place.lon, year, month, day) : place.authority === "saudi" ? (0, import_saudi.saudiTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tunisia" ? (0, import_tunisia.tunisiaTimes)(place.lat, place.lon, year, month, day, shadow, (0, import_tunisia.tunisiaTwilightDip)(place, year), place.dipMaghribDeg) : place.authority === "morocco" ? (0, import_morocco.moroccoTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg) : place.authority === "algeria" ? (0, import_algeria.algeriaTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kazakhstan" ? (0, import_kazakhstan.kazakhstanTimes)(place.lat, place.lon, year, month, day) : place.authority === "egypt" ? (0, import_egypt.egyptTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "brunei" ? (0, import_brunei.bruneiTimes)(place.lon, year, month, day, shadow) : place.authority === "qatar" ? (0, import_qatar.qatarTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "kuwait" ? (0, import_kuwait.kuwaitTimes)(place.lon, year, month, day, shadow) : place.authority === "jordan" ? (0, import_jordan.jordanTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "tatarstan" ? (0, import_tatarstan.tatarstanTimes)(place.lat, place.lon, year, month, day, place.dipDeg) : place.authority === "cdum" ? (0, import_cdum.cdumTimes)(place.lat, place.lon, year, month, day) : place.authority === "albania" ? (0, import_albania.albaniaTimes)(place.lon, year, month, day, shadow) : place.authority === "bulgaria" ? (0, import_bulgaria.bulgariaTimes)(place.lon, year, month, day, shadow) : place.authority === "banuri" ? (0, import_banuri.banuriTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "wifaq" ? (0, import_wifaq.wifaqTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "tehran" ? (0, import_tehran.tehranTimes)(place.lat, place.lon, year, month, day, shadow) : place.authority === "uae" ? (0, import_uae.uaeTimes)(place.lat, place.lon, year, month, day, place.dipDeg, shadow, place.dipMaghribDeg, place.fajrMinutes) : place.authority === "turkiyetakvimi" ? (0, import_turkiyeTakvimi.takvimTimes)(place.lat, place.lon, year, month, day, place.temkin, shadow) : (0, import_indonesia.kemenagTimes)(place.lat, place.lon, year, month, day, { highland: place.highland, twilightDip: place.twilightDip, asrShadow: shadow, afternoon: place.afternoon });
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
  var pack_entry_default = makePack("norway", places);
  return __toCommonJS(pack_entry_exports);
})();
