/** A place and day whose printed row is not followed is answered by the method, and says so (src/core/apart.ts). */
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { APART, AUTHORITIES, UncertifiedMethodError, apartOn, candidateTimes, certifiedSpan, placesOf, timesFor } from '../src/index.js';
import { authorityData } from '../src/core/registry.js';

const at = (key: string) => placesOf('egypt').find(p => p.key === key)!;

test('Taba in 2026 is the method alone, with the reason; in 2027, and in Cairo, nothing changes', () => {
  const taba = at('26');
  const day = timesFor(taba, '2026-06-01');
  assert.equal(day.status, 'method-only');
  assert.match(day.apart!, /half a degree further west/);
  assert.equal(day.times!.fajr.basis, 'method');
  assert.throws(() => timesFor(taba, '2026-06-01', { strict: true }), UncertifiedMethodError);
  assert.equal(timesFor(taba, '2027-06-01').status, 'certified');
  assert.equal(timesFor(taba, '2027-06-01').apart, undefined);
  assert.equal(timesFor(at('1'), '2027-06-01').apart, undefined);
});

test('one day only, where only one row is wrong', () => {
  assert.ok(apartOn(at('8'), '2027-12-31'));
  assert.equal(apartOn(at('8'), '2027-12-30'), null);
});

test('every entry is a listed place, a real span, and has no correction in the list', () => {
  for (const a of AUTHORITIES) {
    for (const x of APART[a] ?? []) {
      const place = placesOf(a).find(p => p.key === x.key);
      assert.ok(place, `${a} ${x.key}`);
      assert.ok(x.from <= x.to && x.why.endsWith('.'));
      for (let t = Date.parse(x.from); t <= Date.parse(x.to); t += 864e5) {
        const d = new Date(t);
        const c = authorityData(a).corrections.correction(place!.lat, place!.lon, d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), undefined, false);
        assert.ok(!c || !Object.keys(c).length, `${a} ${x.key} ${d.toISOString().slice(0, 10)}`);
      }
    }
    void certifiedSpan(a);
  }
  assert.equal(candidateTimes(at('26'), '2026-06-01').status, 'method-only');
});
