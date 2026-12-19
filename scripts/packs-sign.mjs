#!/usr/bin/env node
/**
 * Signs, or checks the signature of, packs/index.json — the one file an app
 * trusts a method pack by (docs/packs.md).
 *
 *   node scripts/packs-sign.mjs            sign with METHOD_PACKS_SIGNING_KEY; writes packs/index.sig.json
 *   node scripts/packs-sign.mjs --verify   check packs/index.sig.json against packs/keys.json; exit 1 if it does not hold
 *   node scripts/packs-sign.mjs --keygen   a new key pair: the public entry for packs/keys.json on stdout,
 *                                          the private key to the file named by --out (never to the screen)
 *
 * The signature is Ed25519 over the bytes of packs/index.json as they are in
 * the file. The private key is a PKCS#8 PEM (or its base64) and lives only in
 * the `method-packs` environment of this repository, which releases it to
 * the signing job of .github/workflows/packs.yml on main, after a person's
 * approval. Nothing here prints it.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash, createPrivateKey, createPublicKey, generateKeyPairSync, sign, verify } from 'node:crypto';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const INDEX = path.join(ROOT, 'packs', 'index.json');
const SIG = path.join(ROOT, 'packs', 'index.sig.json');
const KEYS = path.join(ROOT, 'packs', 'keys.json');

/** A key's 32 raw bytes, base64: what an app carries. */
export const rawPublic = key => key.export({ format: 'der', type: 'spki' }).subarray(-32).toString('base64');
/** A key's name: the first sixteen hex digits of the SHA-256 of its raw bytes. */
export const keyId = raw => createHash('sha256').update(Buffer.from(raw, 'base64')).digest('hex').slice(0, 16);
const SPKI_HEAD = Buffer.from('302a300506032b6570032100', 'hex');
export const publicFromRaw = raw => createPublicKey({ key: Buffer.concat([SPKI_HEAD, Buffer.from(raw, 'base64')]), format: 'der', type: 'spki' });

export function privateFrom(text) {
  const t = text.trim();
  const pem = t.includes('BEGIN') ? t : Buffer.from(t, 'base64').toString('utf8');
  const key = createPrivateKey(pem);
  if (key.asymmetricKeyType !== 'ed25519') throw new Error('The signing key is not an Ed25519 key.');
  return key;
}

/** The signature file for an index's bytes. */
export function signIndex(indexBytes, privateKey) {
  const serial = JSON.parse(indexBytes.toString('utf8')).serial;
  const raw = rawPublic(createPublicKey(privateKey));
  return {
    v: 1,
    alg: 'ed25519',
    keyId: keyId(raw),
    serial,
    sha256: createHash('sha256').update(indexBytes).digest('hex'),
    signature: sign(null, indexBytes, privateKey).toString('base64'),
  };
}

/**
 * Whether a signature file holds for an index's bytes under one of the
 * keys: null when it does, else why not. What an app does, in the same order.
 */
export function checkIndex(indexBytes, sig, keys) {
  if (!sig || sig.v !== 1 || sig.alg !== 'ed25519') return 'not a signature this version reads';
  const key = (keys ?? []).find(k => k.id === sig.keyId && k.alg === 'ed25519' && k.status !== 'revoked');
  if (!key) return `signed by a key that is not trusted (${sig.keyId})`;
  if (keyId(key.publicKey) !== key.id) return `the key ${key.id} is not the key its id names`;
  if (createHash('sha256').update(indexBytes).digest('hex') !== sig.sha256) return 'the index is not the one that was signed';
  let ok = false;
  try {
    ok = verify(null, indexBytes, publicFromRaw(key.publicKey), Buffer.from(sig.signature, 'base64'));
  } catch {
    ok = false;
  }
  if (!ok) return 'the signature does not hold';
  if (JSON.parse(indexBytes.toString('utf8')).serial !== sig.serial) return 'the serial signed is not the index’s';
  return null;
}

function main() {
  const args = process.argv.slice(2);
  if (args.includes('--keygen')) {
    const out = args[args.indexOf('--out') + 1];
    if (!args.includes('--out') || !out) throw new Error('Name a file for the private key: --keygen --out <file>');
    if (fs.existsSync(out)) throw new Error(`${out} exists: a key is never written over.`);
    const { publicKey, privateKey } = generateKeyPairSync('ed25519');
    fs.writeFileSync(out, privateKey.export({ format: 'pem', type: 'pkcs8' }), { mode: 0o600 });
    const raw = rawPublic(publicKey);
    console.log(JSON.stringify({ id: keyId(raw), alg: 'ed25519', publicKey: raw, status: 'active' }, null, 1));
    return;
  }
  const bytes = fs.readFileSync(INDEX);
  if (args.includes('--verify')) {
    if (!fs.existsSync(SIG)) {
      console.error('✗ packs/index.json is not signed (no packs/index.sig.json)');
      process.exit(1);
    }
    const why = checkIndex(bytes, JSON.parse(fs.readFileSync(SIG, 'utf8')), JSON.parse(fs.readFileSync(KEYS, 'utf8')).keys);
    if (why) {
      console.error(`✗ packs/index.json: ${why}`);
      process.exit(1);
    }
    console.log(`✓ packs/index.json (serial ${JSON.parse(bytes.toString('utf8')).serial}) is signed by a trusted key`);
    return;
  }
  const secret = process.env.METHOD_PACKS_SIGNING_KEY;
  if (!secret) throw new Error('METHOD_PACKS_SIGNING_KEY is not set: the index is signed by the packs workflow, in its environment.');
  const key = privateFrom(secret);
  const sig = signIndex(bytes, key);
  const keys = JSON.parse(fs.readFileSync(KEYS, 'utf8')).keys;
  const why = checkIndex(bytes, sig, keys);
  if (why) throw new Error(`Not written: ${why}. The key in the environment must be one packs/keys.json lists.`);
  fs.writeFileSync(SIG, JSON.stringify(sig, null, 1) + '\n');
  console.log(`signed packs/index.json, serial ${sig.serial}, with key ${sig.keyId}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    main();
  } catch (e) {
    console.error(String(e.message ?? e));
    process.exit(1);
  }
}
