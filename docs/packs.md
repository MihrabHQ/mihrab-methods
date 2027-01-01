---
description: Method packs - each authority's prayer-time method as one signed file of code that an installed app can take from the feed, test on the device and use without an app update.
---

# Method packs

A method pack is one authority's method as a single file of code that an
app takes from this repository and runs, so that a new revision of a method
reaches installed apps without a new version of the app. This page is the
contract: what is published, how it is trusted, and what an app must do
before it lets a pack compute anyone's prayer times.

Correction lists are not part of this. They are renewed by themselves when
an authority publishes more days, move a time by one minute at most, and are
read from `data/corrections/` as before ([feed.md](feed.md)).

## What is published

Under `packs/` on `main`:

| File | What it is |
| --- | --- |
| `index.json` | Every pack by name, revision and SHA-256, with a `serial` that only rises, and the packs that have been withdrawn (`revoked`). [Schema](../schemas/packs-index.schema.json). |
| `index.sig.json` | An Ed25519 signature over the bytes of `index.json`, with the id of the key and the serial it signed. |
| `keys.json` | The public keys an index may be signed with. For tools; an app carries the keys in its own code. |
| `<authority>/r<revision>.js` | The pack: the method and its places. |
| `<authority>/r<revision>.vectors.json` | A few hundred answers of the method alone, for an app to test the pack against on the device. |

A pack holds its authority's method, the helpers that method uses, and the
places it computes at — each at the point the authority computes it at,
since a point that moves is a revision. It holds no correction list, no
certification record and no other authority's method. A revision of one
method changes one pack.

## The pack

The file is plain JavaScript (ES2018, not minified) that leaves one object
under the name `index.json` gives as `global`:

```js
const pack = new Function(source + '\nreturn ' + index.global + '.default;')();
```

| Member | |
| --- | --- |
| `v` | `1`. An app refuses a number it does not know. |
| `authority`, `revision` | Whose method, and which revision. |
| `places` | The authority's places, as `placesOf` gives them; frozen. |
| `instants(place, year, month, day, asr?)` | The method alone on a civil date (month 0-based), before any correction list: `{ times, printedAsr }` with the six as milliseconds since the epoch, or `null` where the method gives no times. `asr` is `'printed'` (the default), `'shafii'` or `'hanafi'`; `printedAsr` says whether the Asr returned is the one the timetable prints, which is the only Asr the main correction list moves. |
| `extra(place, year, month, day)` | The times a timetable prints beyond the six (Iran's sunset and midnight), or `null`. |
| `clock(place, year, month, day)` | Minutes east of UTC of the clock the place's table prints the date in. |
| `repeats` | Only for a table printed again every year (Bulgaria's, the Maldives', Sri Lanka's): `{ year, byMonthDay }`. For a date outside the correction list's own span, the entries that stand for it are those of the same day of the year in `year` — or, with `byMonthDay`, of the same month and day. Absent where a list covers only its own dates. |
| `extraColumns` | Only where the timetable prints columns beside the six, held to it by a second list (`data/corrections/<authority>.extra.json`): `'asr'` is the Asr the main table does not print (Wifaqul Ulama's Shafi'i, the ACJU's Hanafi), the rest are `extra`'s keys (Iran's `sunset` and `midnight`). Absent where there is none. |

A pack is a pure function of a place and a date. It uses the language's own
objects (`Math`, `Date`, `Intl` for a zone's clock) and nothing of the
program around it: no network, no storage, no timers, no console.
`test/packs.test.ts` runs every pack in an empty context to hold that.
Its places are carried as text the pack parses as JSON when it is
evaluated: an engine parses JSON many times faster than it compiles the
same data written as a literal, and Diyanet's pack lists more than eight
thousand places.

The correction list for the pack's revision is applied on top by the app,
exactly as it is on the method the app was built with: the entry for the
place's point and the date, one minute, on the printed Asr only. Two things
about a list are the method's to say, and the pack says them, because a
list is written for one revision:

- **which date a day's entries are under** (`repeats`): the day's own
  inside the list's span, and outside it — for a table printed again every
  year — the same day of the named year. The second list repeats the same
  way.
- **that there is a second list** (`extraColumns`): where it names `'asr'`,
  the Asr with `printedAsr` false is moved by the second list's `asr`
  entry, and an app that gives a reader that Asr uses the pack only with
  the second list of the same revision in hand.

`test/packs.test.ts` applies every pack and its lists by these rules, with
nothing of the library, and holds the result to the library's certified
answer through four years.

Both members were added after the first packs were published. An app made
before them does not know them and takes no pack for the authorities that
have them; nothing else about a pack changed.

## How a pack is trusted

By the signature on `index.json`, and by nothing else — not by where the
file was fetched from.

- **The build is reproducible.** `npm run packs -- --check` rebuilds every
  pack from `src/` and compares; anyone can check that what is signed is
  what the public source gives. CI and the signing workflow both run it.
- **The key is not a repository secret.** It is in the `method-packs`
  environment, which gives it to one job of one workflow
  (`.github/workflows/packs.yml`), on `main` only, and asks the maintainer
  to approve each signing. Nothing that can push to this repository — a
  workflow, the automation app, an agent — can put code on a phone by
  itself.
- **Two keys.** An app carries two public keys: the one in the environment,
  and a spare whose private half is kept away from GitHub and used only if
  the first is lost or leaks. Either may sign.
- **The serial only rises**, so an older signed index cannot be served
  again in place of a newer one.
- **A pack can be withdrawn.** An entry in `revoked` makes every app that
  has that pack stop using it.

## What an app must do

In this order, and a pack that fails any step is not used. The method the
app was built with is never removed: it is what the app computes with
whenever there is no pack, or a pack has been dropped.

1. Read `index.sig.json` first: it is small and names the serial, so an
   app that has already taken everything that serial offers need ask for
   nothing more. Otherwise read `index.json`. Check the signature over the
   index's bytes with a key the app carries; check the SHA-256 and the
   serial the signature names. Refuse a serial lower than the last one
   taken.
2. Drop any pack it holds that `revoked` names.
3. For an authority whose pack is a higher revision than the app computes
   with: fetch the pack and its vectors; check both SHA-256s against the
   index.
4. Evaluate the pack. Check `v`, `authority` and `revision` against the
   index.
5. **Test it on the device.** Run every case of the vectors through
   `instants` and take the pack only if every time is the vector's, to the
   millisecond. This is the one check made on the phone's own JavaScript
   engine, which is not the one the pack was certified on.
6. Check what it gives is a day, each time it computes: six finite times
   within two days of the date. Not their order — a timetable's own
   convention can put Fajr after sunrise (Islamsk Råd Norge's north,
   through the light nights), and the pack gives the timetable's.
7. Take the correction list for the pack's revision (certification.json
   names the revision its list is for), and the second list where the pack
   names `extraColumns` the app shows. Look a day's entries up under the
   date `repeats` gives. With no list for that revision yet, the pack is
   used alone, or not at all — the app's choice, and it says which.
8. Store the pack and use it from the next start. If the app fails while a
   pack is being loaded, the pack is marked bad and the app starts on the
   method it was built with.

An app that distributes through a channel which forbids downloaded code
without the user's consent asks for it, or does not take packs.

## Making one

`npm run packs` after any change to a method, its places or its revision
(`npm run preflight` fails while the packs are behind the source). It
rewrites what changed and raises the serial. Push to `main`; the `packs`
workflow checks the build and waits for the maintainer's approval to sign.
Until it is signed, apps keep the packs they have: an index newer than its
signature is refused, not half-taken.

A pack is published only for a revision that is certified. `feed-check`
fails when a pack's revision is not the one `certification.json` names.

## From a change to a phone

A revision waits on the branch `next` until its pack is signed
(`.github/workflows/next.yml`, then `packs.yml`): checked there, signed after the
maintainer's approval by the job and the scripts of `main`, and put on `main`
with its signature in one push. So `certification.json`, which phones read, names a
revision only when its pack can be had. `scripts/next-merge.mjs` says how it
meets what `main` took in meanwhile: lists renewed for the revision in use, and
releases.

## Setting up (once)

1. `node scripts/packs-sign.mjs --keygen --out <file>` twice: the signing
   key and the spare. Each prints its public entry; add both to
   `packs/keys.json`.
2. In the repository's settings, make the environment `method-packs`:
   required reviewer the maintainer, deployment branches `main` only. Add
   the signing key's file contents as the environment secret
   `METHOD_PACKS_SIGNING_KEY`, then delete the file.
3. Keep the spare's file off GitHub and off this machine.
4. Push. The workflow signs the index after approval.

## Withdrawing a pack, and changing keys

- **Withdraw:** add `{ "authority": …, "revision": … }` to `revoked` in
  `packs/index.json`, raise `serial`, push, approve.
- **The key leaked or was lost:** mark it `revoked` in `packs/keys.json`,
  sign with the spare (as the environment's secret), and ship an app
  version that carries a new pair. Apps already installed still trust the
  spare.
