/**
 * mihrab-methods — the prayer-time authorities' own methods, each
 * reproducing its published timetable to the minute: Sweden (Diyanet's
 * method, as Islamiska Förbundet prints it), Diyanet worldwide, Morocco
 * (Habous), Algeria (the Ministry of Religious Affairs) and Indonesia
 * (Kemenag). This entry loads all five; `mihrab-methods/<authority>` loads
 * one, with only its data.
 *
 *   import { placesOf, nearestPlace, timesFor } from 'mihrab-methods';
 *   const { place } = nearestPlace('algeria', 36.75, 3.06)!;
 *   timesFor(place, '2026-10-15');
 */
import './authorities/sweden.js';
import './authorities/diyanet.js';
import './authorities/morocco.js';
import './authorities/algeria.js';
import './authorities/indonesia.js';
import './authorities/turkiyeTakvimi.js';
import './authorities/kazakhstan.js';
import './authorities/egypt.js';
import './authorities/brunei.js';
import './authorities/qatar.js';
import './authorities/kuwait.js';
import './authorities/jordan.js';
import './authorities/tatarstan.js';
import './authorities/cdum.js';
import './authorities/albania.js';
import './authorities/bulgaria.js';
import './authorities/banuri.js';
import './authorities/uae.js';
import './authorities/tehran.js';
import './authorities/wifaq.js';
import './authorities/tunisia.js';
import './authorities/saudi.js';
import './authorities/norway.js';
import './authorities/maldives.js';
import './authorities/oman.js';
import './authorities/srilanka.js';
import './authorities/iggo.js';
import './authorities/mjc.js';

export * from './core/index.js';
export { diyanetCountry } from './authorities/diyanet.js';
export * from './hijri.js';
