// Standard.site (https://standard.site): i post inglesi esistono anche come
// record site.standard.document nel mio repo AT Protocol (account Bluesky).
// Nessuna dipendenza: solo crypto di Node e fetch.
//
// Usato da tre posti:
// - 11ty (eng.11tydata.js e .eleventy.js): chi ha un record, il suo AT-URI
//   per il <link> in testata, e il manifest .standard-site/manifest.json;
// - il plugin Netlify (index.js): pubblica il manifest, solo in produzione;
// - cli.js: prova a secco in locale e creazione della publication.
//
// La chiave del record (rkey) deve essere un TID (lo dice il lexicon). Non
// la facciamo scegliere al PDS: la calcoliamo dal post (data + hash del
// percorso), così l'AT-URI si conosce già in fase di build, il <link> esce
// uguale in locale e in produzione, e un nuovo putRecord sulla stessa chiave
// aggiorna il record invece di crearne un doppione. Nessun file di stato.
// Se cambiano data o slug cambia la chiave: per bloccarla c'è il campo
// `standardSiteRkey` nel frontmatter.

const crypto = require("crypto");
const path = require("path");
const config = require("../../src/_data/standardSiteConfig.json");
const categorie = require("../../src/_data/categorie.js");

const COLLECTION = "site.standard.document";
const MANIFEST = path.join(__dirname, "../../.standard-site/manifest.json");

// --- TID ------------------------------------------------------------------
// 64 bit: primo bit a zero, 53 bit di microsecondi dal 1970, 10 bit di
// "clock id". Scritto in base32 ordinabile, 13 caratteri.
const B32 = "234567abcdefghijklmnopqrstuvwxyz";
const TID_RE = /^[234567abcdefghij][234567abcdefghijklmnopqrstuvwxyz]{12}$/;

function encodeTid(n) {
  let s = "";
  for (let i = 0; i < 13; i++) {
    s = B32[Number(n & 31n)] + s;
    n >>= 5n;
  }
  return s;
}

function decodeTid(s) {
  let n = 0n;
  for (const c of s) n = (n << 5n) | BigInt(B32.indexOf(c));
  return n;
}

function isValidTid(s) {
  if (typeof s !== "string" || !TID_RE.test(s)) return false;
  return decodeTid(s) >> 63n === 0n; // primo bit a zero
}

// timestamp = istante del post + da 0 a 999.999 µs presi dall'hash del
// percorso; clock id = altri 10 bit dello stesso hash. Due post nello stesso
// giorno hanno quindi chiavi diverse (salvo una collisione su ~2^30).
function tidFor(urlPath, date) {
  const h = crypto.createHash("sha256").update(urlPath).digest();
  const micros = BigInt(date.getTime()) * 1000n + BigInt(h.readUInt32BE(0) % 1000000);
  const clockId = BigInt(h.readUInt16BE(4) & 0x3ff);
  return encodeTid((micros << 10n) | clockId);
}

// --- Chi ha un record --------------------------------------------------------
// Solo i post inglesi (stesso criterio di feed-en.xml / collection "blogeng":
// file in posts/eng/, layout posteng). Entrano da soli quelli con data da
// `activeFrom` in poi; i vecchi solo con `standardSite: true`; `false` esclude.
function isCandidate(data) {
  const input = (data.page && data.page.inputPath) || "";
  if (!input.includes("/posts/eng/") || data.layout !== "posteng") return false;
  if (!config.publicationUri || !data.page.url) return false;
  if (data.standardSite === false) return false;
  if (data.standardSite === true) return true;
  return data.page.date >= new Date(`${config.activeFrom}T00:00:00Z`);
}

// { rkey, uri } oppure null. Lancia un errore (build ferma) se la chiave
// bloccata a mano non è un TID valido: meglio saperlo subito.
function documentRef(data) {
  if (!isCandidate(data)) return null;
  let rkey = data.standardSiteRkey;
  if (rkey) {
    if (!isValidTid(rkey)) {
      throw new Error(`standardSiteRkey non valido in ${data.page.inputPath}: "${rkey}"`);
    }
  } else {
    rkey = tidFor(data.page.url, data.page.date);
  }
  return { rkey, uri: `at://${config.did}/${COLLECTION}/${rkey}` };
}

// Il record: titolo, data, percorso, più descrizione e categorie. Niente
// testo completo. updatedAt solo se il post ha `updated:`.
function buildRecord(data) {
  const record = {
    $type: COLLECTION,
    site: config.publicationUri,
    path: data.page.url,
    title: data.title,
    publishedAt: data.page.date.toISOString(),
  };
  if (data.updated) record.updatedAt = new Date(data.updated).toISOString();
  const description = data.sommario || data.subtitle;
  if (description) record.description = String(description);
  const tags = (data.tags || [])
    .filter((t) => t !== "english")
    .map((t) => categorie[t] || t);
  if (tags.length) record.tags = tags;
  return record;
}

// --- XRPC ------------------------------------------------------------------
async function xrpc(base, method, { params, body, token, raw, contentType } = {}) {
  const url = new URL(`/xrpc/${method}`, base);
  for (const [k, v] of Object.entries(params || {})) if (v !== undefined) url.searchParams.set(k, v);
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  let payload;
  if (raw) {
    payload = raw;
    headers["Content-Type"] = contentType;
  } else if (body) {
    payload = JSON.stringify(body);
    headers["Content-Type"] = "application/json";
  }
  const res = await fetch(url, {
    method: payload ? "POST" : "GET",
    headers,
    body: payload,
    signal: AbortSignal.timeout(15000),
  });
  const text = await res.text();
  if (!res.ok) throw new Error(`${method}: HTTP ${res.status} ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : {};
}

// Il PDS vero dell'account, dal documento DID (plc.directory).
async function resolvePds(did) {
  const res = await fetch(`https://plc.directory/${did}`, { signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`plc.directory: HTTP ${res.status}`);
  const doc = await res.json();
  const svc = (doc.service || []).find((s) => s.id === "#atproto_pds");
  if (!svc) throw new Error("PDS non trovato nel documento DID");
  return svc.serviceEndpoint;
}

// Login con password per app. Rifiuta di andare avanti se l'account non è
// quello configurato: non si scrive mai nel repo sbagliato.
async function login(pds, identifier, password) {
  const s = await xrpc(pds, "com.atproto.server.createSession", { body: { identifier, password } });
  if (s.did !== config.did) throw new Error(`login riuscito ma su ${s.did}, non su ${config.did}`);
  return s.accessJwt;
}

async function listAll(pds, collection) {
  const out = [];
  let cursor;
  do {
    const page = await xrpc(pds, "com.atproto.repo.listRecords", {
      params: { repo: config.did, collection, limit: 100, cursor },
    });
    out.push(...(page.records || []));
    cursor = page.cursor;
  } while (cursor);
  return out;
}

// Confronto stabile (chiavi in ordine) per non riscrivere record identici.
function stable(v) {
  if (Array.isArray(v)) return `[${v.map(stable).join(",")}]`;
  if (v && typeof v === "object") {
    return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${stable(v[k])}`).join(",")}}`;
  }
  return JSON.stringify(v);
}

// Confronta il manifest con i record già sul PDS (lettura pubblica, niente
// login). Restituisce le azioni: create, update, unchanged; più gli orfani,
// cioè i record della nostra publication che il manifest non ha più.
async function plan(manifest, pds) {
  const existing = await listAll(pds, COLLECTION);
  const byRkey = new Map(existing.map((r) => [r.uri.split("/").pop(), r]));
  const actions = manifest.documents.map((doc) => {
    const cur = byRkey.get(doc.rkey);
    let action = "create";
    if (cur) action = stable(cur.value) === stable(doc.record) ? "unchanged" : "update";
    return { ...doc, action };
  });
  const wanted = new Set(manifest.documents.map((d) => d.rkey));
  const orphans = existing.filter(
    (r) => r.value && r.value.site === manifest.publicationUri && !wanted.has(r.uri.split("/").pop())
  );
  return { actions, orphans };
}

// Controlli prima di scrivere: TID valido, AT-URI coerente, campi obbligatori.
function validate(manifest) {
  const errors = [];
  if (!manifest.publicationUri) errors.push("publicationUri vuoto");
  for (const d of manifest.documents) {
    if (!isValidTid(d.rkey)) errors.push(`${d.record.path}: rkey "${d.rkey}" non è un TID valido`);
    if (d.uri !== `at://${config.did}/${COLLECTION}/${d.rkey}`) errors.push(`${d.record.path}: AT-URI incoerente`);
    for (const k of ["site", "title", "publishedAt"]) {
      if (!d.record[k]) errors.push(`${d.record.path}: manca ${k}`);
    }
    if (!d.record.path.startsWith("/")) errors.push(`${d.record.path}: path senza barra iniziale`);
  }
  return errors;
}

module.exports = {
  config,
  COLLECTION,
  MANIFEST,
  encodeTid,
  decodeTid,
  isValidTid,
  tidFor,
  documentRef,
  buildRecord,
  xrpc,
  resolvePds,
  login,
  listAll,
  plan,
  validate,
};
